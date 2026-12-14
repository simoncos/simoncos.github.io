export function installPreview(WIDE: number) {
    // ---- Cursor-following preview ---------------------------------------

    let float: HTMLElement | null = null;
    let floatImg: HTMLImageElement | null = null;
    let floatHost: Element | null = null;
    let loadToken = 0;
    // A pen or touch that starts a hover can be followed by a compatibility
    // pointerover whose pointerType is "mouse". Track the device that is
    // actually pointing so that event does not open a mouse-only preview.
    let activePointerType = 'mouse';

    function wide() {
        return window.innerWidth >= WIDE;
    }

    function canFloat(event: PointerEvent) {
        return event.pointerType === 'mouse' && activePointerType === 'mouse' && wide();
    }

    function floatEl() {
        if (!float) {
            float = document.createElement('div');
            float.className = 'float';
            float.setAttribute('aria-hidden', 'true');
            floatImg = document.createElement('img');
            floatImg.alt = '';
            float.appendChild(floatImg);
            document.body.appendChild(float);
        }
        return float;
    }

    // While the preview fades out, its image must not paint a broken-image
    // icon or a stale bitmap, so the image itself is hidden until it is ready.
    function setImageShown(shown: boolean) {
        if (floatImg) floatImg.style.visibility = shown ? '' : 'hidden';
    }

    function hidePreview() {
        floatHost = null;
        loadToken++;
        if (float) float.classList.remove('on');
    }

    function imageReady(img: HTMLImageElement, src: string) {
        return img.getAttribute('src') === src && img.complete && img.naturalWidth > 0;
    }

    function showIfCurrent(token: number, src: string) {
        if (token !== loadToken || !float || !floatHost || !floatImg) return;
        if (!wide()) return;
        if ((floatHost.getAttribute('data-float') || '') !== src) return;
        if (!imageReady(floatImg, src)) return;
        setImageShown(true);
        float.classList.add('on');
    }

    function setPreview(src: string) {
        const el = floatEl();
        const img = floatImg;
        if (!img) return;
        const token = ++loadToken;
        if (!src) {
            el.classList.remove('on');
            return;
        }
        if (imageReady(img, src)) {
            setImageShown(true);
            el.classList.add('on');
            return;
        }
        // A changed src can keep painting the previous bitmap until the new
        // image finishes loading. Hide the preview until this source is ready.
        el.classList.remove('on');
        setImageShown(false);
        img.onload = () => showIfCurrent(token, src);
        img.onerror = () => {
            if (token !== loadToken) return;
            el.classList.remove('on');
            setImageShown(false);
        };
        if (img.getAttribute('src') !== src) {
            img.removeAttribute('src');
            img.src = src;
        }
        if (imageReady(img, src)) showIfCurrent(token, src);
    }

    document.addEventListener('pointerover', (event) => {
        if (event.pointerType !== 'mouse') {
            activePointerType = event.pointerType;
            return;
        }
        if (!canFloat(event)) return;
        const host = (event.target as Element | null)?.closest?.('[data-float]');
        if (!host || host === floatHost) return;
        floatHost = host;
        setPreview(host.getAttribute('data-float') || '');
    });

    document.addEventListener('pointerout', (event) => {
        if (!floatHost || !float) return;
        const next = event.relatedTarget as Node | null;
        if (next && floatHost.contains(next)) return;
        floatHost = null;
        float.classList.remove('on');
    });

    window.addEventListener('pointermove', (event) => {
        if (event.pointerType !== 'mouse') {
            activePointerType = event.pointerType;
            return;
        }
        if (activePointerType !== 'mouse') {
            // The mouse itself moved, so later mouse events are real again.
            activePointerType = 'mouse';
            const host = wide() ? (event.target as Element | null)?.closest?.('[data-float]') : null;
            if (host && host !== floatHost) {
                floatHost = host;
                setPreview(host.getAttribute('data-float') || '');
            }
        }
        if (float) {
            float.style.transform = `translate3d(${event.clientX + 28}px, ${event.clientY - 130}px, 0)`;
        }
    }, { passive: true });

    // Narrow layouts do not use the preview. Hide it if the window shrinks
    // while it is showing, and do not let a pending load show it afterwards.
    window.addEventListener('resize', () => {
        if (!wide() && float) hidePreview();
    });
}
