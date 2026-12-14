export function installPreview(WIDE: number) {
    // ---- Cursor-following preview ---------------------------------------

    let float: HTMLElement | null = null;
    let floatImg: HTMLImageElement | null = null;
    let floatHost: Element | null = null;
    let loadToken = 0;
    let penActive = false;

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
        if (token !== loadToken || !float || !floatHost) return;
        if ((floatHost.getAttribute('data-float') || '') !== src) return;
        if (!floatImg || !imageReady(floatImg, src)) return;
        floatImg!.style.visibility = '';
        float.classList.add('on');
    }

    function setPreview(src: string) {
        const el = floatEl();
        const img = floatImg;
        if (!img) return;
        const token = ++loadToken;
        if (src && imageReady(img, src)) {
            floatImg!.style.visibility = '';
            el.classList.add('on');
            return;
        }
        el.classList.remove('on');
        if (!src) return;
        img.style.visibility = 'hidden';
        img.onload = () => showIfCurrent(token, src);
        if (img.getAttribute('src') !== src) {
            img.removeAttribute('src');
            img.src = src;
        }
        if (imageReady(img, src)) showIfCurrent(token, src);
    }

    function enter(target: Element | null) {
        const host = target?.closest?.('[data-float]');
        if (!host || host === floatHost) return;
        floatHost = host;
        setPreview(host.getAttribute('data-float') || '');
    }

    document.addEventListener('pointerover', (event) => {
        if (event.pointerType !== 'mouse') {
            penActive = true;
            return;
        }
        if (penActive || window.innerWidth < WIDE) return;
        enter(event.target as Element | null);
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
            penActive = true;
            return;
        }
        if (penActive) {
            penActive = false;
            if (window.innerWidth >= WIDE) enter(event.target as Element | null);
        }
        if (float) {
            float.style.transform = `translate3d(${event.clientX + 28}px, ${event.clientY - 130}px, 0)`;
        }
    }, { passive: true });

    window.addEventListener('resize', () => {
        if (window.innerWidth < WIDE && float) {
            floatHost = null;
            loadToken++;
            float.classList.remove('on');
        }
    });
}
