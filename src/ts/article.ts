// Article: reading progress, the contents list that follows the reader,
// smooth jumps, footnote highlighting, image lightbox and back-to-top button.
(function () {
    // "← Articles" returns to the list as the reader left it: the search
    // and topic live in the list's address (?q=, #topic-…), which is the
    // referrer when the article was opened from it. A referrer has no
    // #topic-…, so the list also leaves its whole address in sessionStorage.
    const backToList = document.querySelector<HTMLAnchorElement>('[data-back-to-list]');
    if (backToList && document.referrer) {
        try {
            const from = new URL(document.referrer);
            const list = new URL(backToList.href);
            const page = (url: URL) => url.pathname.replace(/\.html$/, '');
            if (from.origin === list.origin && page(from) === page(list)) {
                let saved: string | null = null;
                try {
                    saved = sessionStorage.getItem('articles-list');
                } catch (_error) {
                    // Storage blocked: the referrer still has the search.
                }
                backToList.href = saved && saved.split('#')[0] === from.href ? saved : from.href;
                // Tells the list to return to where the reader left it.
                backToList.addEventListener('click', () => {
                    try {
                        sessionStorage.setItem('articles-back', backToList.href);
                    } catch (_error) {
                        // The list opens at the top.
                    }
                });
            }
        } catch (_error) {
            // Keep the plain link.
        }
    }

    const shell = window.SITE_SHELL;
    const reduced = !!(shell && shell.reduced);
    const behavior: ScrollBehavior = reduced ? 'auto' : 'smooth';

    const bar = document.querySelector<HTMLElement>('[data-progress]');
    const toTop = document.querySelector<HTMLButtonElement>('[data-to-top]');
    const tocBox = document.querySelector<HTMLDetailsElement>('.toc-box');
    const tocLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('.toc-link'));

    // Headings in document order, each with the contents links pointing at it.
    const heads: { el: HTMLElement; links: HTMLAnchorElement[] }[] = [];
    tocLinks.forEach((link) => {
        const id = decodeURIComponent((link.getAttribute('href') || '').slice(1));
        const elCandidate = id ? document.getElementById(id) : null;
        if (!elCandidate) return;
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
        if (bar) bar.style.width = `${progress.toFixed(1)}%`;

        let next = heads.length ? 0 : -1;
        heads.forEach((head, i) => {
            if (head.el.getBoundingClientRect().top < activeLine) next = i;
        });
        if (next !== active) {
            active = next;
            heads.forEach((head, i) => head.links.forEach((link) => {
                link.classList.toggle('is-active', i === active);
                if (i === active) link.setAttribute('aria-current', 'location');
                else link.removeAttribute('aria-current');
            }));
        }

        if (toTop) toTop.classList.toggle('is-on', window.scrollY > 600);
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
    const hdr = document.querySelector<HTMLElement>('.hdr');
    const tocSummary = tocBox ? tocBox.querySelector<HTMLElement>('summary') : null;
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

    function holds(el: HTMLElement) {
        return !!el.querySelector(':focus-visible');
    }

    function setAway(away: boolean) {
        if (tocBox) tocBox.classList.toggle('is-away', away && !tocBox.open && !holds(tocBox));
        // The open list reaches the bottom of the screen, where the button
        // would sit on it.
        const listOpen = !!tocBox && tocBox.open && narrow.matches;
        if (toTop) toTop.classList.toggle('is-away', (away || listOpen) && !toTop.matches(':focus-visible'));
        if (away) window.clearTimeout(idleTimer);
        else idle();
    }

    function idle() {
        window.clearTimeout(idleTimer);
        if (!narrow.matches || !past() || (tocBox && tocBox.open)) return;
        idleTimer = window.setTimeout(() => {
            if (narrow.matches && past() && !(tocBox && tocBox.open)) setAway(true);
        }, idleMs);
    }

    function follow() {
        // Frozen while open: the class decides whether the list drops over
        // the text or pushes it down, and switching mid-way would move the
        // page under the reader.
        if (tocBox && !tocBox.open) tocBox.classList.toggle('is-stuck', stuck());
        const y = window.scrollY;
        if (!narrow.matches) {
            lastY = y;
            setAway(false);
            return;
        }
        const delta = y - lastY;
        if (Math.abs(delta) < minDelta) return;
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
            } else {
                tocBox.classList.toggle('is-stuck', stuck());
                setAway(false);
            }
        });

        document.addEventListener('click', (event) => {
            if (!tocBox.open || !narrow.matches) return;
            if (event.target instanceof Node && tocBox.contains(event.target)) return;
            tocBox.open = false;
        });

        tocBox.addEventListener('keydown', (event) => {
            if (event.key !== 'Escape' || !tocBox.open) return;
            tocBox.open = false;
            if (tocSummary) tocSummary.focus();
        });

        // Keyboard focus arriving in a hidden box brings it back.
        tocBox.addEventListener('focusin', () => {
            if (tocBox.classList.contains('is-away')) setAway(false);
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

    function jump(el: HTMLElement, hash: string) {
        el.scrollIntoView({ behavior, block: 'start' });
        // Move focus with the view, so the next Tab continues from the
        // target rather than the link, and a closed contents box does not
        // drop focus to the page.
        if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1');
        el.focus({ preventScroll: true });
        try {
            history.pushState(null, '', `#${hash}`);
        } catch (_error) {
            // The jump already happened; the address simply stays.
        }
    }

    tocLinks.forEach((link) => {
        link.addEventListener('click', (event) => {
            const id = decodeURIComponent((link.getAttribute('href') || '').slice(1));
            const elCandidate = id ? document.getElementById(id) : null;
            if (!elCandidate) return;
            const el = elCandidate;
            event.preventDefault();
            // Close the box first: closing it after the jump pulls the
            // article up by the box's height and leaves the heading
            // above the screen.
            if (tocBox) tocBox.open = false;
            jump(el, id);
        });
    });

    // ---- Footnotes --------------------------------------------------------

    let hlTimer = 0;
    let lit: HTMLElement | null = null;

    // The light fades 1.8 s after the page stops moving, so a long smooth
    // jump still arrives to it.
    function fadeLater() {
        window.clearTimeout(hlTimer);
        hlTimer = window.setTimeout(() => {
            if (lit) lit.classList.remove('is-hl');
            lit = null;
        }, 1800);
    }

    // Lights up a note, or on the way back the number in the text it
    // belongs to.
    function highlight(id: string) {
        const el = document.getElementById(id);
        if (!el || !(el.tagName === 'LI' || (el.tagName === 'SUP' && id.startsWith('fnref')))) return;
        document.querySelectorAll('.post-content .is-hl').forEach((other) => other.classList.remove('is-hl'));
        el.classList.add('is-hl');
        lit = el;
        fadeLater();
    }

    window.addEventListener('scroll', () => {
        if (lit) fadeLater();
    }, { passive: true });

    document.querySelectorAll<HTMLAnchorElement>('a.footnote-ref, a.footnote-backref').forEach((link) => {
        link.addEventListener('click', (event) => {
            const id = decodeURIComponent((link.getAttribute('href') || '').slice(1));
            const targetCandidate = id ? document.getElementById(id) : null;
            if (!targetCandidate) return;
            const target = targetCandidate;
            event.preventDefault();
            jump(target, id);
            highlight(id);
        });
    });

    if (window.location.hash) highlight(decodeURIComponent(window.location.hash.slice(1)));
    window.addEventListener('hashchange', () => highlight(decodeURIComponent(window.location.hash.slice(1))));

    // ---- Looping clips ----------------------------------------------------

    // Clips stand in for animated GIFs: silent, looping, no controls. A
    // reader who prefers reduced motion keeps the controls and the poster.
    // Click, Enter or Space pauses and resumes.
    document.querySelectorAll<HTMLVideoElement>('video.post-loop').forEach((video) => {
        if (reduced) return;
        video.muted = true;
        video.controls = false;
        video.tabIndex = 0;
        const toggle = () => {
            if (video.paused) void video.play().catch(() => undefined);
            else video.pause();
        };
        video.addEventListener('click', toggle);
        video.addEventListener('keydown', (event) => {
            if (event.key !== 'Enter' && event.key !== ' ') return;
            event.preventDefault();
            toggle();
        });
        const start = () => {
            video.play().catch((error: DOMException) => {
                // A refused autoplay (iOS Low Power Mode) brings the controls
                // back so the clip can still be started. Other failures, such
                // as Chrome pausing video in a background tab, are not refusals.
                if (error && error.name === 'NotAllowedError') video.controls = true;
            });
        };
        // A page opened in a background tab starts its clips when it is shown.
        if (document.hidden) document.addEventListener('visibilitychange', start, { once: true });
        else start();
    });

    if (toTop) {
        toTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior });
            const main = document.getElementById('main');
            if (main) main.focus({ preventScroll: true });
        });
    }

    measure();
    update();
})();

// ---- Image lightbox ------------------------------------------------------

(function () {
    const images = Array.from(document.querySelectorAll<HTMLImageElement>('.post-content img[src], .post-content img[srcset]'))
        .filter((image) => !image.closest('a, button, label, [role="button"]'));
    if (!images.length) return;

    const dialog = document.createElement('dialog');
    if (typeof dialog.showModal !== 'function') return;

    const root = document.documentElement;
    const chinese = (root.dataset.pageLang || root.lang).startsWith('zh');
    const labels = chinese ? {
        viewer: '图片查看器', enlarge: '放大图片', viewport: '图片查看区域',
        zoom: '放大', actual: '原始尺寸', fit: '适屏', close: '关闭',
        loading: '正在加载图片…', error: '无法加载图片。',
    } : {
        viewer: 'Image viewer', enlarge: 'Enlarge image', viewport: 'Image viewport',
        zoom: 'Zoom in', actual: 'Actual size', fit: 'Fit', close: 'Close',
        loading: 'Loading image…', error: 'Image could not be loaded.',
    };

    dialog.className = 'article-lightbox';
    dialog.lang = chinese ? 'zh-Hans' : 'en';
    dialog.setAttribute('aria-label', labels.viewer);
    const toolbar = document.createElement('div');
    toolbar.className = 'article-lightbox-toolbar';
    function makeButton(text: string, className: string) {
        const button = document.createElement('button');
        button.className = `pill ${className}`;
        button.type = 'button';
        button.textContent = text;
        return button;
    }
    const zoom = makeButton('+', 'article-lightbox-zoom');
    zoom.setAttribute('aria-label', labels.zoom);
    const fit = makeButton(labels.fit, 'article-lightbox-fit');
    const actual = makeButton(labels.actual, 'article-lightbox-actual');
    const close = makeButton(labels.close, 'article-lightbox-close');
    close.autofocus = true;
    const buttons = [zoom, fit, actual, close];
    toolbar.append(...buttons);

    const stage = document.createElement('div');
    stage.className = 'article-lightbox-stage';
    stage.setAttribute('role', 'region');
    stage.setAttribute('aria-label', labels.viewport);
    const image = document.createElement('img');
    image.draggable = false;
    const status = document.createElement('p');
    status.setAttribute('role', 'status');
    stage.append(image, status);
    dialog.append(toolbar, stage);
    document.body.append(dialog);

    type Point = { x: number; y: number };
    const center = { x: 0, y: 0 };
    const pointers = new Map<number, Point>();
    let tapStart: Point | null = null;
    let lastTap: { point: Point; time: number } | null = null;
    let trigger: HTMLImageElement | null = null;
    let actualWidth = 0;
    let fitWidth = 0;
    let fitHeight = 0;
    let viewportWidth = 0;
    let viewportHeight = 0;
    let scale = 1;
    let maxScale = 1;
    let offset = center;

    function clamp(value: number, min: number, max: number) {
        return Math.min(max, Math.max(min, value));
    }

    function draw() {
        const limitX = Math.max(0, (fitWidth * scale - viewportWidth) / 2);
        const limitY = Math.max(0, (fitHeight * scale - viewportHeight) / 2);
        offset = { x: clamp(offset.x, -limitX, limitX), y: clamp(offset.y, -limitY, limitY) };
        image.style.transform = `translate(${offset.x}px, ${offset.y}px) scale(${scale})`;
    }

    function updateControls() {
        const zoomed = scale > 1;
        const atLimit = !fitWidth || scale >= maxScale - 0.001;
        // Keep the control focused when a keyboard user reaches either limit.
        zoom.setAttribute('aria-disabled', String(atLimit));
        actual.setAttribute('aria-disabled', String(atLimit));
        fit.setAttribute('aria-disabled', String(!zoomed));
        stage.tabIndex = zoomed ? 0 : -1;
        stage.classList.toggle('is-zoomed', zoomed);
    }

    function zoomAt(nextScale: number, from = center, to = from) {
        if (!fitWidth) return;
        const next = clamp(nextScale, 1, maxScale);
        const ratio = next / scale;
        offset = { x: to.x - (from.x - offset.x) * ratio, y: to.y - (from.y - offset.y) * ratio };
        scale = next;
        draw();
        updateControls();
    }

    function measure() {
        if (!dialog.open || image.hidden) return;
        const aspect = image.naturalWidth / image.naturalHeight;
        viewportWidth = stage.clientWidth;
        viewportHeight = stage.clientHeight;
        const nextWidth = Math.min(actualWidth, viewportWidth, viewportHeight * aspect);
        if (!nextWidth) return;
        const oldWidth = fitWidth * scale;
        const atActualSize = maxScale > 1 && scale === maxScale;
        fitWidth = nextWidth;
        fitHeight = fitWidth / aspect;
        maxScale = actualWidth / fitWidth;
        scale = atActualSize ? maxScale : Math.min(scale, maxScale);
        const ratio = oldWidth ? fitWidth * scale / oldWidth : 1;
        offset = { x: offset.x * ratio, y: offset.y * ratio };
        image.style.width = `${fitWidth}px`;
        image.style.marginLeft = `${-fitWidth / 2}px`;
        image.style.marginTop = `${-fitHeight / 2}px`;
        draw();
        updateControls();
    }

    function open(from: HTMLImageElement) {
        if (dialog.open) return;
        const source = from.getAttribute('src')?.trim() ? from.src : from.currentSrc;
        if (!source) return;
        trigger = from;
        scale = maxScale = 1;
        fitWidth = 0;
        offset = center;
        updateControls();
        image.hidden = true;
        image.alt = from.alt;
        status.textContent = labels.loading;
        status.hidden = false;
        dialog.showModal();
        image.src = source;
    }

    image.addEventListener('load', () => {
        if (!dialog.open) return;
        // ViewBox-only SVGs use the width recorded in the article.
        const vector = /\.svg(?:[?#]|$)/i.test(image.src) || image.src.startsWith('data:image/svg+xml');
        const declaredWidth = Number(trigger?.getAttribute('width')) || 0;
        actualWidth = vector ? Math.max(image.naturalWidth, declaredWidth) : image.naturalWidth;
        image.hidden = false;
        status.hidden = true;
        measure();
    });
    image.addEventListener('error', () => { status.textContent = labels.error; });
    new ResizeObserver(measure).observe(stage);
    zoom.addEventListener('click', () => zoomAt(scale === 1 ? 2 : scale * 1.5));
    fit.addEventListener('click', () => zoomAt(1));
    actual.addEventListener('click', () => zoomAt(maxScale));
    close.addEventListener('click', () => dialog.close());

    function pointAt(event: PointerEvent): Point {
        const rect = stage.getBoundingClientRect();
        return { x: event.clientX - rect.left - rect.width / 2, y: event.clientY - rect.top - rect.height / 2 };
    }
    const distance = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.y - b.y);
    const midpoint = (a: Point, b: Point) => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 });

    function pan(x: number, y: number) {
        offset = { x: offset.x + x, y: offset.y + y };
        draw();
    }

    stage.addEventListener('pointerdown', (event) => {
        if (event.button !== 0 || !fitWidth || pointers.size >= 2) return;
        if (event.target !== image && !pointers.size) return;
        const point = pointAt(event);
        tapStart = pointers.size ? null : point;
        if (pointers.size) lastTap = null;
        pointers.set(event.pointerId, point);
        stage.setPointerCapture(event.pointerId);
    });
    stage.addEventListener('pointermove', (event) => {
        const previous = pointers.get(event.pointerId);
        if (!previous) return;
        const point = pointAt(event);
        const other = Array.from(pointers.values()).find((candidate) => candidate !== previous);
        pointers.set(event.pointerId, point);
        if (other) {
            const before = distance(previous, other);
            if (before > 0) zoomAt(scale * distance(point, other) / before, midpoint(previous, other), midpoint(point, other));
        } else {
            if (tapStart && distance(point, tapStart) > 8) {
                tapStart = null;
                lastTap = null;
            }
            if (scale > 1 && !tapStart) {
                stage.classList.add('is-dragging');
                pan(point.x - previous.x, point.y - previous.y);
            }
        }
    });
    function endPointer(event: PointerEvent) {
        if (!pointers.delete(event.pointerId)) return;
        const start = tapStart;
        tapStart = null;
        if (!pointers.size) stage.classList.remove('is-dragging');
        if (event.type !== 'pointerup' || !start) return;
        const point = pointAt(event);
        if (distance(point, start) > 8) return;
        if (lastTap && event.timeStamp - lastTap.time < 330 && distance(point, lastTap.point) < 32) {
            lastTap = null;
            zoomAt(scale === 1 ? 2 : 1, point);
        } else {
            lastTap = { point, time: event.timeStamp };
        }
    }
    stage.addEventListener('pointerup', endPointer);
    stage.addEventListener('pointercancel', endPointer);
    stage.addEventListener('lostpointercapture', endPointer);

    stage.addEventListener('wheel', (event) => {
        if (scale <= 1 || event.ctrlKey || event.metaKey) return;
        event.preventDefault();
        const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? viewportHeight : 1;
        const horizontal = event.shiftKey && !event.deltaX;
        pan(-(horizontal ? event.deltaY : event.deltaX) * unit, horizontal ? 0 : -event.deltaY * unit);
    }, { passive: false });
    stage.addEventListener('keydown', (event) => {
        const steps: Record<string, Point> = {
            ArrowLeft: { x: 48, y: 0 }, ArrowRight: { x: -48, y: 0 },
            ArrowUp: { x: 0, y: 48 }, ArrowDown: { x: 0, y: -48 },
        };
        const step = steps[event.key];
        if (scale <= 1 || !step) return;
        event.preventDefault();
        pan(step.x, step.y);
    });

    const isBackdrop = (target: EventTarget | null) => target === dialog || target === stage;
    let pressedBackdrop = false;
    dialog.addEventListener('pointerdown', (event) => { pressedBackdrop = !pointers.size && isBackdrop(event.target); });
    dialog.addEventListener('click', (event) => {
        if (pressedBackdrop && isBackdrop(event.target)) dialog.close();
        pressedBackdrop = false;
    });
    dialog.addEventListener('close', () => {
        if (dialog.open) return;
        pointers.clear();
        tapStart = lastTap = null;
        pressedBackdrop = false;
        stage.classList.remove('is-dragging');
        image.removeAttribute('src');
        trigger?.focus({ preventScroll: true });
        trigger = null;
    });

    dialog.addEventListener('keydown', (event) => {
        if (event.key !== 'Tab') return;
        const controls: HTMLElement[] = stage.tabIndex === 0 ? [...buttons, stage] : buttons;
        const index = controls.indexOf(document.activeElement as HTMLElement);
        const next = event.shiftKey ? (index <= 0 ? controls.length - 1 : index - 1) : (index + 1) % controls.length;
        event.preventDefault();
        controls[next].focus();
    });

    images.forEach((from) => {
        if (from.parentElement?.tagName === 'FIGURE') {
            const frame = document.createElement('span');
            frame.className = 'article-image-frame';
            const badge = document.createElement('span');
            badge.className = 'article-image-zoom-badge';
            badge.setAttribute('aria-hidden', 'true');
            from.before(frame);
            frame.append(from, badge);
        }
        from.classList.add('article-image-trigger');
        from.tabIndex = 0;
        from.setAttribute('role', 'button');
        from.setAttribute('aria-haspopup', 'dialog');
        from.setAttribute('aria-label', from.alt ? `${labels.enlarge}: ${from.alt}` : labels.enlarge);
        from.addEventListener('click', () => open(from));
        from.addEventListener('keydown', (event) => {
            if (event.key !== 'Enter' && event.key !== ' ') return;
            event.preventDefault();
            if (!event.repeat) open(from);
        });
    });
})();
