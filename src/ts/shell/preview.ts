export function installPreview(WIDE: number) {
    // ---- Cursor-following preview ---------------------------------------

    let float: HTMLElement | null = null;
    let floatImg: HTMLImageElement | null = null;
    let floatHost: Element | null = null;
    let loadToken = 0;

    function canFloat(event: PointerEvent) {
        return event.pointerType === 'mouse' && window.innerWidth >= WIDE;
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

    function imageReady(img: HTMLImageElement, src: string) {
        return img.getAttribute('src') === src && img.complete && img.naturalWidth > 0;
    }

    function showIfCurrent(token: number, src: string) {
        if (token !== loadToken || !float || !floatHost || !floatImg) return;
        if ((floatHost.getAttribute('data-float') || '') !== src) return;
        if (!imageReady(floatImg, src)) return;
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
            el.classList.add('on');
            return;
        }
        // A changed src can keep painting the previous bitmap until the new
        // image finishes loading. Hide the preview until this source is ready.
        el.classList.remove('on');
        img.onload = () => showIfCurrent(token, src);
        img.onerror = () => {
            if (token !== loadToken) return;
            el.classList.remove('on');
        };
        if (img.getAttribute('src') !== src) {
            img.removeAttribute('src');
            img.src = src;
        }
        if (imageReady(img, src)) showIfCurrent(token, src);
    }

    document.addEventListener('pointerover', (event) => {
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
        if (float && event.pointerType === 'mouse') {
            float.style.transform = `translate3d(${event.clientX + 28}px, ${event.clientY - 130}px, 0)`;
        }
    }, { passive: true });
}
