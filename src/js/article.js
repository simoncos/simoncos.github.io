"use strict";
// Article: reading progress, the contents list that follows the reader,
// smooth jumps, footnote highlighting, image lightbox and back-to-top button.
(function () {
    // "← Articles" returns to the list as the reader left it: the search
    // and topic live in the list's address (?q=, #topic-…), which is the
    // referrer when the article was opened from it. A referrer has no
    // #topic-…, so the list also leaves its whole address in sessionStorage.
    const backToList = document.querySelector('[data-back-to-list]');
    if (backToList && document.referrer) {
        try {
            const from = new URL(document.referrer);
            const list = new URL(backToList.href);
            const page = (url) => url.pathname.replace(/\.html$/, '');
            if (from.origin === list.origin && page(from) === page(list)) {
                let saved = null;
                try {
                    saved = sessionStorage.getItem('articles-list');
                }
                catch (_error) {
                    // Storage blocked: the referrer still has the search.
                }
                backToList.href = saved && saved.split('#')[0] === from.href ? saved : from.href;
                // Tells the list to return to where the reader left it.
                backToList.addEventListener('click', () => {
                    try {
                        sessionStorage.setItem('articles-back', backToList.href);
                    }
                    catch (_error) {
                        // The list opens at the top.
                    }
                });
            }
        }
        catch (_error) {
            // Keep the plain link.
        }
    }
    const shell = window.SITE_SHELL;
    const reduced = !!(shell && shell.reduced);
    const behavior = reduced ? 'auto' : 'smooth';
    const bar = document.querySelector('[data-progress]');
    const toTop = document.querySelector('[data-to-top]');
    const tocBox = document.querySelector('.toc-box');
    const tocLinks = Array.from(document.querySelectorAll('.toc-link'));
    // Headings in document order, each with the contents links pointing at it.
    const heads = [];
    tocLinks.forEach((link) => {
        const id = decodeURIComponent((link.getAttribute('href') || '').slice(1));
        const elCandidate = id ? document.getElementById(id) : null;
        if (!elCandidate)
            return;
        const el = elCandidate;
        let entry = heads.find((head) => head.el === el);
        if (!entry) {
            entry = { el, links: [] };
            heads.push(entry);
        }
        entry.links.push(link);
    });
    heads.sort((a, b) => (a.el.compareDocumentPosition(b.el) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));
    let active = -1;
    let ticking = false;
    // A heading becomes current a little below where a jump lands it.
    let activeLine = 140;
    function update() {
        ticking = false;
        const doc = document.documentElement;
        const max = Math.max(1, doc.scrollHeight - window.innerHeight);
        const progress = Math.min(100, Math.max(0, (window.scrollY / max) * 100));
        if (bar)
            bar.style.width = `${progress.toFixed(1)}%`;
        let next = heads.length ? 0 : -1;
        heads.forEach((head, i) => {
            if (head.el.getBoundingClientRect().top < activeLine)
                next = i;
        });
        if (next !== active) {
            active = next;
            heads.forEach((head, i) => head.links.forEach((link) => {
                link.classList.toggle('is-active', i === active);
                if (i === active)
                    link.setAttribute('aria-current', 'location');
                else
                    link.removeAttribute('aria-current');
            }));
        }
        if (toTop)
            toTop.classList.toggle('is-on', window.scrollY > 600);
        follow();
    }
    // ---- Contents on narrow screens ---------------------------------------
    // Below 860px the contents box sticks under the header once the reader
    // is past it. It steps aside while they scroll down, comes back as soon
    // as they scroll up, and steps aside again after 5 s without scrolling
    // or touching. It never hides while open or holding keyboard focus, and
    // a tap outside closes it. The back-to-top button follows it. This is
    // what mobile-scroll-ui.ts did before the v3 redesign.
    const narrow = window.matchMedia('(max-width: 859.98px)');
    const hdr = document.querySelector('.hdr');
    const tocSummary = tocBox ? tocBox.querySelector('summary') : null;
    const minDelta = 8;
    const idleMs = 5000;
    let stickTop = 84;
    let lastY = window.scrollY;
    let idleTimer = 0;
    function measure() {
        const h = hdr ? Math.round(hdr.getBoundingClientRect().height) : 76;
        document.documentElement.style.setProperty('--hdr-h', `${h}px`);
        stickTop = h + 8;
        const margin = heads.length ? parseFloat(getComputedStyle(heads[0].el).scrollMarginTop) : NaN;
        activeLine = (Number.isFinite(margin) ? margin : 96) + 44;
    }
    function stuck() {
        return !!tocBox && narrow.matches && tocBox.getBoundingClientRect().top <= stickTop + 1;
    }
    // Past the point where hiding makes sense: the box has reached the
    // header. An article without contents keeps the old threshold for the
    // back-to-top button.
    function past() {
        return tocBox ? stuck() : window.scrollY > Math.max(200, window.innerHeight * 0.6);
    }
    function holds(el) {
        return !!el.querySelector(':focus-visible');
    }
    function setAway(away) {
        if (tocBox)
            tocBox.classList.toggle('is-away', away && !tocBox.open && !holds(tocBox));
        // The open list reaches the bottom of the screen, where the button
        // would sit on it.
        const listOpen = !!tocBox && tocBox.open && narrow.matches;
        if (toTop)
            toTop.classList.toggle('is-away', (away || listOpen) && !toTop.matches(':focus-visible'));
        if (away)
            window.clearTimeout(idleTimer);
        else
            idle();
    }
    function idle() {
        window.clearTimeout(idleTimer);
        if (!narrow.matches || !past() || (tocBox && tocBox.open))
            return;
        idleTimer = window.setTimeout(() => {
            if (narrow.matches && past() && !(tocBox && tocBox.open))
                setAway(true);
        }, idleMs);
    }
    function follow() {
        // Frozen while open: the class decides whether the list drops over
        // the text or pushes it down, and switching mid-way would move the
        // page under the reader.
        if (tocBox && !tocBox.open)
            tocBox.classList.toggle('is-stuck', stuck());
        const y = window.scrollY;
        if (!narrow.matches) {
            lastY = y;
            setAway(false);
            return;
        }
        const delta = y - lastY;
        if (Math.abs(delta) < minDelta)
            return;
        lastY = y;
        setAway(delta > 0 && past());
    }
    window.addEventListener('scroll', idle, { passive: true });
    window.addEventListener('touchstart', idle, { passive: true });
    window.addEventListener('click', idle, { passive: true });
    if (tocBox) {
        tocBox.addEventListener('toggle', () => {
            if (tocBox.open) {
                // Shown, and no idle timer while open (idle() checks).
                setAway(false);
                lastY = window.scrollY;
            }
            else {
                tocBox.classList.toggle('is-stuck', stuck());
                setAway(false);
            }
        });
        document.addEventListener('click', (event) => {
            if (!tocBox.open || !narrow.matches)
                return;
            if (event.target instanceof Node && tocBox.contains(event.target))
                return;
            tocBox.open = false;
        });
        tocBox.addEventListener('keydown', (event) => {
            if (event.key !== 'Escape' || !tocBox.open)
                return;
            tocBox.open = false;
            if (tocSummary)
                tocSummary.focus();
        });
        // Keyboard focus arriving in a hidden box brings it back.
        tocBox.addEventListener('focusin', () => {
            if (tocBox.classList.contains('is-away'))
                setAway(false);
        });
    }
    window.addEventListener('scroll', () => {
        if (!ticking) {
            ticking = true;
            window.requestAnimationFrame(update);
        }
    }, { passive: true });
    window.addEventListener('resize', () => {
        measure();
        lastY = window.scrollY;
        update();
    });
    function jump(el, hash) {
        el.scrollIntoView({ behavior, block: 'start' });
        // Move focus with the view, so the next Tab continues from the
        // target rather than the link, and a closed contents box does not
        // drop focus to the page.
        if (!el.hasAttribute('tabindex'))
            el.setAttribute('tabindex', '-1');
        el.focus({ preventScroll: true });
        try {
            history.pushState(null, '', `#${hash}`);
        }
        catch (_error) {
            // The jump already happened; the address simply stays.
        }
    }
    tocLinks.forEach((link) => {
        link.addEventListener('click', (event) => {
            const id = decodeURIComponent((link.getAttribute('href') || '').slice(1));
            const elCandidate = id ? document.getElementById(id) : null;
            if (!elCandidate)
                return;
            const el = elCandidate;
            event.preventDefault();
            // Close the box first: closing it after the jump pulls the
            // article up by the box's height and leaves the heading
            // above the screen.
            if (tocBox)
                tocBox.open = false;
            jump(el, id);
        });
    });
    // ---- Footnotes --------------------------------------------------------
    let hlTimer = 0;
    let lit = null;
    // The light fades 1.8 s after the page stops moving, so a long smooth
    // jump still arrives to it.
    function fadeLater() {
        window.clearTimeout(hlTimer);
        hlTimer = window.setTimeout(() => {
            if (lit)
                lit.classList.remove('is-hl');
            lit = null;
        }, 1800);
    }
    // Lights up a note, or on the way back the number in the text it
    // belongs to.
    function highlight(id) {
        const el = document.getElementById(id);
        if (!el || !(el.tagName === 'LI' || (el.tagName === 'SUP' && id.startsWith('fnref'))))
            return;
        document.querySelectorAll('.post-content .is-hl').forEach((other) => other.classList.remove('is-hl'));
        el.classList.add('is-hl');
        lit = el;
        fadeLater();
    }
    window.addEventListener('scroll', () => {
        if (lit)
            fadeLater();
    }, { passive: true });
    document.querySelectorAll('a.footnote-ref, a.footnote-backref').forEach((link) => {
        link.addEventListener('click', (event) => {
            const id = decodeURIComponent((link.getAttribute('href') || '').slice(1));
            const targetCandidate = id ? document.getElementById(id) : null;
            if (!targetCandidate)
                return;
            const target = targetCandidate;
            event.preventDefault();
            jump(target, id);
            highlight(id);
        });
    });
    if (window.location.hash)
        highlight(decodeURIComponent(window.location.hash.slice(1)));
    window.addEventListener('hashchange', () => highlight(decodeURIComponent(window.location.hash.slice(1))));
    // ---- Looping clips ----------------------------------------------------
    // Clips stand in for animated GIFs: silent, looping, no controls. A
    // reader who prefers reduced motion keeps the controls and the poster.
    // Click, Enter or Space pauses and resumes.
    document.querySelectorAll('video.post-loop').forEach((video) => {
        if (reduced)
            return;
        video.muted = true;
        video.controls = false;
        video.tabIndex = 0;
        const toggle = () => {
            if (video.paused)
                void video.play().catch(() => undefined);
            else
                video.pause();
        };
        video.addEventListener('click', toggle);
        video.addEventListener('keydown', (event) => {
            if (event.key !== 'Enter' && event.key !== ' ')
                return;
            event.preventDefault();
            toggle();
        });
        const start = () => {
            video.play().catch((error) => {
                // A refused autoplay (iOS Low Power Mode) brings the controls
                // back so the clip can still be started. Other failures, such
                // as Chrome pausing video in a background tab, are not refusals.
                if (error && error.name === 'NotAllowedError')
                    video.controls = true;
            });
        };
        // A page opened in a background tab starts its clips when it is shown.
        if (document.hidden)
            document.addEventListener('visibilitychange', start, { once: true });
        else
            start();
    });
    if (toTop) {
        toTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior });
            const main = document.getElementById('main');
            if (main)
                main.focus({ preventScroll: true });
        });
    }
    measure();
    update();
})();
// ---- Image lightbox ------------------------------------------------------
(function () {
    const images = Array.from(document.querySelectorAll('.post-content img[src], .post-content img[srcset]'))
        .filter((image) => !image.closest('a, button, label, [role="button"]'));
    if (!images.length)
        return;
    const dialog = document.createElement('dialog');
    if (typeof dialog.showModal !== 'function')
        return;
    const root = document.documentElement;
    const chinese = (root.dataset.pageLang || root.lang).startsWith('zh');
    const labels = chinese ? {
        viewer: '图片查看器', enlarge: '放大图片', viewport: '图片查看区域',
        actual: '原始尺寸', fit: '适合屏幕', close: '关闭',
        loading: '正在加载图片…', error: '无法加载图片。',
    } : {
        viewer: 'Image viewer', enlarge: 'Enlarge image', viewport: 'Image viewport',
        actual: 'Actual size', fit: 'Fit to screen', close: 'Close',
        loading: 'Loading image…', error: 'Image could not be loaded.',
    };
    dialog.className = 'article-lightbox';
    dialog.lang = chinese ? 'zh-Hans' : 'en';
    dialog.setAttribute('aria-label', labels.viewer);
    const toolbar = document.createElement('div');
    toolbar.className = 'article-lightbox-toolbar';
    const zoom = document.createElement('button');
    zoom.className = 'pill';
    zoom.type = 'button';
    const close = document.createElement('button');
    close.className = 'pill';
    close.type = 'button';
    close.textContent = labels.close;
    close.autofocus = true;
    toolbar.append(zoom, close);
    const stage = document.createElement('div');
    stage.className = 'article-lightbox-stage';
    stage.setAttribute('role', 'region');
    stage.setAttribute('aria-label', labels.viewport);
    const image = document.createElement('img');
    const status = document.createElement('p');
    status.setAttribute('role', 'status');
    stage.append(image, status);
    dialog.append(toolbar, stage);
    document.body.append(dialog);
    let trigger = null;
    let actualWidth = 0;
    function setActualSize(actual) {
        stage.classList.toggle('is-actual-size', actual);
        image.style.width = actual ? `${actualWidth}px` : '';
        zoom.textContent = actual ? labels.fit : labels.actual;
        stage.tabIndex = actual ? 0 : -1;
        stage.scrollTo(0, 0);
    }
    function updateZoom() {
        if (!dialog.open || image.hidden)
            return;
        const height = actualWidth * image.naturalHeight / image.naturalWidth;
        zoom.disabled = stage.tabIndex < 0 && actualWidth <= stage.clientWidth && height <= stage.clientHeight;
        if (zoom.disabled && document.activeElement === zoom)
            close.focus();
    }
    function open(from) {
        if (dialog.open)
            return;
        const source = from.getAttribute('src')?.trim() ? from.src : from.currentSrc;
        if (!source)
            return;
        trigger = from;
        setActualSize(false);
        zoom.disabled = true;
        image.hidden = true;
        image.alt = from.alt;
        status.textContent = labels.loading;
        status.hidden = false;
        dialog.showModal();
        image.src = source;
    }
    image.addEventListener('load', () => {
        if (!dialog.open)
            return;
        // ViewBox-only SVGs use the width recorded in the article.
        const vector = /\.svg(?:[?#]|$)/i.test(image.src) || image.src.startsWith('data:image/svg+xml');
        const declaredWidth = Number(trigger?.getAttribute('width')) || 0;
        actualWidth = vector ? Math.max(image.naturalWidth, declaredWidth) : image.naturalWidth;
        image.hidden = false;
        status.hidden = true;
        updateZoom();
    });
    image.addEventListener('error', () => { status.textContent = labels.error; });
    window.addEventListener('resize', updateZoom);
    zoom.addEventListener('click', () => {
        setActualSize(stage.tabIndex !== 0);
        updateZoom();
    });
    close.addEventListener('click', () => dialog.close());
    const isBackdrop = (target) => target === dialog || target === stage;
    let pressedBackdrop = false;
    dialog.addEventListener('pointerdown', (event) => { pressedBackdrop = isBackdrop(event.target); });
    dialog.addEventListener('click', (event) => {
        if (pressedBackdrop && isBackdrop(event.target))
            dialog.close();
        pressedBackdrop = false;
    });
    dialog.addEventListener('close', () => {
        if (dialog.open)
            return;
        image.removeAttribute('src');
        trigger?.focus({ preventScroll: true });
        trigger = null;
    });
    dialog.addEventListener('keydown', (event) => {
        if (event.key !== 'Tab')
            return;
        const controls = zoom.disabled ? [close] : stage.tabIndex === 0 ? [zoom, close, stage] : [zoom, close];
        const index = controls.indexOf(document.activeElement);
        const next = event.shiftKey ? (index <= 0 ? controls.length - 1 : index - 1) : (index + 1) % controls.length;
        event.preventDefault();
        controls[next].focus();
    });
    images.forEach((from) => {
        from.classList.add('article-image-trigger');
        from.tabIndex = 0;
        from.setAttribute('role', 'button');
        from.setAttribute('aria-haspopup', 'dialog');
        from.setAttribute('aria-label', from.alt ? `${labels.enlarge}: ${from.alt}` : labels.enlarge);
        from.addEventListener('click', () => open(from));
        from.addEventListener('keydown', (event) => {
            if (event.key !== 'Enter' && event.key !== ' ')
                return;
            event.preventDefault();
            if (!event.repeat)
                open(from);
        });
    });
})();
