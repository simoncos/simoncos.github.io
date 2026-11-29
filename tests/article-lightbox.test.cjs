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
            scrollTo() {},
            addEventListener: (name, callback) => listeners.set(name, callback),
            dispatch(name, init = {}) {
                const event = { target: this, preventDefault() { this.defaultPrevented = true; }, ...init };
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
    vm.runInNewContext(code, { document, window });
    return { document, photo, linkedPhoto, dialog: document.body.children[0] };
}

test('article images open the full source on demand and restore focus on dismissal', () => {
    const { document, photo, linkedPhoto, dialog } = loadArticle();
    const [toolbar, stage] = dialog.children;
    const [zoom, close] = toolbar.children;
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
    assert.equal(zoom.disabled, true);

    Object.assign(stage, { clientWidth: 390, clientHeight: 690 });
    Object.assign(image, { naturalWidth: 300, naturalHeight: 239 });
    image.dispatch('load');
    assert.equal(status.hidden, true);
    assert.equal(zoom.disabled, false);
    zoom.dispatch('click');
    assert.equal(stage.classes.has('is-actual-size'), true);
    assert.equal(image.style.width, '1520px');
    assert.equal(zoom.textContent, 'Fit to screen');
    close.focus();
    dialog.dispatch('keydown', { key: 'Tab' });
    assert.equal(document.activeElement, stage);
    dialog.dispatch('keydown', { key: 'Tab' });
    assert.equal(document.activeElement, zoom);
    dialog.dispatch('keydown', { key: 'Tab', shiftKey: true });
    assert.equal(document.activeElement, stage);

    dialog.dispatch('pointerdown', { target: image });
    dialog.dispatch('click', { target: stage });
    assert.equal(dialog.open, true);
    dialog.dispatch('pointerdown', { target: stage });
    dialog.dispatch('click', { target: stage });
    assert.equal(dialog.open, false);
    assert.equal(document.activeElement, photo);

    photo.dispatch('click');
    assert.equal(stage.classes.has('is-actual-size'), false);
    close.dispatch('click');
    assert.equal(dialog.open, false);
});

test('the Chinese viewer uses localized labels and unsupported dialogs leave images alone', () => {
    const { dialog, photo } = loadArticle({ lang: 'zh' });
    assert.equal(dialog.getAttribute('aria-label'), '图片查看器');
    assert.match(photo.getAttribute('aria-label'), /^放大图片/);
    const fallback = loadArticle({ supportsDialog: false });
    assert.equal(fallback.dialog, undefined);
    assert.equal(fallback.photo.getAttribute('role'), null);
});
