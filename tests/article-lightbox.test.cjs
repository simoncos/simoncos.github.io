const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const code = fs.readFileSync(require.resolve('../src/js/article.js'), 'utf8');

function loadArticle({ lang = 'en', supportsDialog = true } = {}) {
    const document = { activeElement: null, referrer: '' };
    const element = (tag) => {
        const children = [];
        const attributes = new Map();
        const classes = new Set();
        const listeners = new Map();
        return {
            children, classes, style: {},
            classList: {
                add: (name) => classes.add(name),
                remove: (name) => classes.delete(name),
                toggle: (name, on) => on ? classes.add(name) : classes.delete(name),
            },
            append: (...nodes) => children.push(...nodes),
            getAttribute: (name) => attributes.get(name) ?? null,
            setAttribute: (name, value) => attributes.set(name, value),
            removeAttribute(name) { attributes.delete(name); delete this[name]; },
            focus() { document.activeElement = this; },
            setPointerCapture() {},
            getBoundingClientRect() { return { left: 0, top: 0, width: this.clientWidth, height: this.clientHeight }; },
            addEventListener: (name, callback) => listeners.set(name, callback),
            dispatch(name, init = {}) {
                const event = { type: name, target: this, preventDefault() { this.defaultPrevented = true; }, ...init };
                listeners.get(name)?.(event);
                return event;
            },
        };
    };
    const photo = Object.assign(element('img'), {
        alt: 'Joy-Con diagram', src: '/diagram.svg', currentSrc: '/diagram-small.webp', closest: () => null,
    });
    photo.setAttribute('src', photo.src);
    photo.setAttribute('width', '1520');
    const linkedPhoto = { ...element('img'), closest: () => element('a') };
    Object.assign(document, {
        documentElement: { ...element('html'), lang, dataset: { pageLang: lang }, style: { setProperty() {} } },
        body: element('body'),
        querySelector: () => null,
        querySelectorAll: (selector) => selector.startsWith('.post-content img') ? [photo, linkedPhoto] : [],
        createElement(tag) {
            const node = element(tag);
            if (tag === 'dialog' && supportsDialog) {
                node.showModal = () => { node.open = true; };
                node.close = () => { node.open = false; node.dispatch('close'); };
            }
            return node;
        },
    });
    const window = { location: { hash: '' }, scrollY: 0, addEventListener() {}, clearTimeout() {},
        matchMedia: () => ({ matches: false }) };
    class ResizeObserver {
        observe() {}
    }
    vm.runInNewContext(code, { document, window, ResizeObserver });
    return { document, photo, linkedPhoto, dialog: document.body.children[0] };
}

test('article images open the full source on demand and restore focus on dismissal', () => {
    const { document, photo, linkedPhoto, dialog } = loadArticle();
    const [toolbar, stage] = dialog.children;
    const [zoom, fit, actual, close] = toolbar.children;
    const [image, status] = stage.children;
    assert.equal(photo.getAttribute('aria-haspopup'), 'dialog');
    assert.match(photo.getAttribute('aria-label'), /Enlarge image.*Joy-Con diagram/);
    assert.equal(linkedPhoto.getAttribute('role'), null);
    assert.equal(image.src, undefined);

    assert.equal(photo.dispatch('keydown', { key: ' ' }).defaultPrevented, true);
    assert.equal(dialog.open, true);
    assert.equal(close.autofocus, true);
    assert.equal(image.src, photo.src);
    assert.equal(image.alt, photo.alt);
    assert.equal(zoom.getAttribute('aria-disabled'), 'true');

    Object.assign(stage, { clientWidth: 380, clientHeight: 690 });
    Object.assign(image, { naturalWidth: 300, naturalHeight: 239 });
    image.dispatch('load');
    assert.equal(status.hidden, true);
    assert.equal(zoom.getAttribute('aria-disabled'), 'false');
    zoom.dispatch('click');
    assert.equal(stage.classes.has('is-zoomed'), true);
    assert.equal(image.style.transform, 'translate(0px, 0px) scale(2)');
    actual.dispatch('click');
    assert.equal(image.style.transform, 'translate(0px, 0px) scale(4)');
    assert.equal(zoom.getAttribute('aria-disabled'), 'true');
    close.focus();
    dialog.dispatch('keydown', { key: 'Tab' });
    assert.equal(document.activeElement, stage);
    dialog.dispatch('keydown', { key: 'Tab' });
    assert.equal(document.activeElement, zoom);
    dialog.dispatch('keydown', { key: 'Tab', shiftKey: true });
    assert.equal(document.activeElement, stage);
    fit.dispatch('click');
    assert.equal(image.style.transform, 'translate(0px, 0px) scale(1)');

    dialog.dispatch('pointerdown', { target: image });
    dialog.dispatch('click', { target: stage });
    assert.equal(dialog.open, true);
    dialog.dispatch('pointerdown', { target: stage });
    dialog.dispatch('click', { target: stage });
    assert.equal(dialog.open, false);
    assert.equal(document.activeElement, photo);

    photo.dispatch('click');
    assert.equal(stage.classes.has('is-zoomed'), false);
    close.dispatch('click');
    assert.equal(dialog.open, false);
});

test('pinch and double-tap zoom around the fingers, and dragging stays inside the image', () => {
    const { photo, dialog } = loadArticle();
    const [toolbar, stage] = dialog.children;
    const [, fit] = toolbar.children;
    const [image] = stage.children;
    photo.dispatch('click');
    Object.assign(stage, { clientWidth: 360, clientHeight: 600 });
    Object.assign(image, { naturalWidth: 1000, naturalHeight: 1000 });
    image.dispatch('load');
    const point = (action, pointerId, x, y, timeStamp = 0) => stage.dispatch(`pointer${action}`, {
        target: image, button: 0, pointerId, clientX: x, clientY: y, timeStamp,
    });

    point('down', 1, 240, 320);
    point('up', 1, 240, 320, 50);
    point('down', 1, 240, 320);
    point('up', 1, 240, 320, 150);
    assert.equal(image.style.transform, 'translate(-60px, -20px) scale(2)');

    point('down', 1, 200, 300);
    point('move', 1, 700, 800);
    point('up', 1, 700, 800, 200);
    assert.equal(image.style.transform, 'translate(180px, 60px) scale(2)');

    fit.dispatch('click');
    point('down', 1, 130, 300);
    point('down', 2, 230, 300);
    point('move', 1, 30, 300);
    assert.equal(image.style.transform, 'translate(-50px, 0px) scale(2)');
    point('up', 1, 30, 300, 300);
    point('up', 2, 230, 300, 350);
    assert.equal(image.style.transform, 'translate(-50px, 0px) scale(2)');
});

test('the Chinese viewer uses localized labels and unsupported dialogs leave images alone', () => {
    const { dialog, photo } = loadArticle({ lang: 'zh' });
    assert.equal(dialog.getAttribute('aria-label'), '图片查看器');
    assert.match(photo.getAttribute('aria-label'), /^放大图片/);
    const fallback = loadArticle({ supportsDialog: false });
    assert.equal(fallback.dialog, undefined);
    assert.equal(fallback.photo.getAttribute('role'), null);
});
