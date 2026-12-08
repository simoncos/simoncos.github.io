"""About and 404 pages."""

from __future__ import annotations

import re
import sys
from pathlib import Path
from typing import Any

sys.path.insert(0, str(Path(__file__).resolve().parent))

from site_entities import about_name, profile_graph, render_json_ld
from site_languages import section_path

from site_shell import bi, esc, i18n_attrs, page_config, render_document, render_meta, versioned_asset


from page_common import href_attrs, pick


def native_name(html: str, name: dict[str, str] | None) -> str:
    """Tag a name written in another script (趙澈 is traditional Chinese)."""
    if not name:
        return html
    text = esc(name["text"])
    return html.replace(text, f'<span lang="{esc(name["lang"])}">{text}</span>')


def render_about(config: dict[str, Any], site: dict[str, Any], language: str = "en") -> str:
    page = page_config(config, section_path("about.html", language))
    about = site["about"]
    card = about["contact_card"]
    card_image = versioned_asset(card["img"])

    def paragraph(segments: list[list[str]], lang: str) -> str:
        parts = []
        for segment in segments:
            if len(segment) == 1:
                parts.append(esc(segment[0]))
                continue
            link = about["links"][segment[1]]
            parts.append(
                f'<a href="{esc(pick(link["href"], lang))}" data-float="{esc(link["img"])}">{esc(segment[0])}</a>'
            )
        return "".join(parts)

    paragraphs = []
    for para in about["paragraphs"]:
        en = paragraph(para["en"], "en")
        zh = paragraph(para["zh"], "zh")
        if en != zh:
            body = f'<span data-l="en">{en}</span><span data-l="zh" lang="zh-Hans">{zh}</span>'
        elif re.search(r"[\u3400-\u9fff]", en):
            body = en
        else:
            # One English line for both languages ("connecting the dots.").
            body = f'<span lang="en">{en}</span>'
        paragraphs.append(f'        <p class="about-p">{body}</p>')

    contacts = "".join(
        f'<a class="contact"{href_attrs(contact["href"])}>'
        f'{esc(pick(contact.get("label", contact["k"]), language))}'
        '<span class="contact-arrow" aria-hidden="true">↗</span></a>'
        for contact in about["contacts"]
    )
    main = "\n".join([
        '<main id="main" class="about enter" tabindex="-1">',
        '    <section class="about-prose">',
        f'        <h1 class="visually-hidden">{bi("About", "关于")}</h1>',
        # The motto leads the page, set largest: Che's own line, in English in both languages.
        f'        <p class="about-motto" lang="en">{esc(about["motto"])}</p>',
        f'        <p class="about-who" id="person">{native_name(bi(about_name(site, "en"), about_name(site, "zh")), about.get("native_name"))}</p>',
        *paragraphs,
        "    </section>",
        '    <section class="contacts">',
        f'        <button class="copy-btn" type="button" data-copy="{esc(about["email"])}">'
        f'<span>{esc(about["email"])}</span><span class="copy-state">'
        f'<span class="copy-idle">{bi("Copy", "复制")}</span><span class="copy-done">{bi("Copied", "已复制")}</span>'
        f'<span class="copy-fail">{bi("Copy failed", "复制失败")}</span></span></button>',
        f"        {contacts}",
        "    </section>",
        '    <details class="about-card">',
        f'        <summary class="about-card-toggle contact">{bi("Export contact card", "导出名片")}'
        '<span class="contact-arrow" aria-hidden="true">↓</span></summary>',
        '        <div class="about-card-preview">',
        f'            <p>{bi("In WeChat, press and hold the image to save it.", "在微信里长按图片即可保存。")}</p>',
        f'            <img src="{card_image}" width="{card["width"]}" height="{card["height"]}" '
        f'alt="{esc(pick({"en": "Contact card with website and WeChat QR codes", "zh": "含个人网站和微信公众号二维码的名片"}, language))}" '
        'loading="lazy" decoding="async">',
        f'            <a class="contact" href="{card_image}" download="simoncos-contact-card.png">'
        f'{bi("Download PNG", "下载 PNG")}<span class="contact-arrow" aria-hidden="true">↓</span></a>',
        "        </div>",
        "    </details>",
        *([
            # Che's WeChat official account, the same code as on the talk's last slide.
            '    <figure class="about-wechat">'
            f'<img src="{esc(about["wechat_qr"])}" width="320" height="320" alt="" decoding="async" loading="lazy">'
            f'<figcaption>{bi("WeChat official account (in Chinese)", "微信公众号")}'
            f'<span class="about-wechat-hint">{bi("Scan in WeChat", "微信扫一扫，或长按识别")}</span></figcaption></figure>',
        ] if about.get("wechat_qr") else []),
        "</main>",
    ])
    head = render_meta(
        config,
        title=("About · simoncos", "关于 · simoncos"),
        description=(
            "About simoncos: a full-stack builder working on AI and data in Hong Kong and Shenzhen.",
            "关于 simoncos：在香港和深圳从事 AI 与数据方向的全栈开发。",
        ),
        canonical="about.html",
    )
    head += "\n" + render_json_ld(profile_graph(config, site, language=language, path=page["canonical"]))
    head += f'\n    <link rel="stylesheet" href="{versioned_asset("src/css/about-card.css")}">'
    return render_document(config, page, head=head, main=main)


def render_not_found(config: dict[str, Any]) -> str:
    page = page_config(config, "404.html")
    links = "".join(
        f'<a class="pill"{i18n_attrs(href=("/" + href, "/" + section_path(href, "zh")))}>{bi(en, zh)}</a>'
        for href, en, zh in (
            ("blogs.html", "Articles", "文章"),
            ("gallery.html", "Work", "作品"),
            ("favorites.html", "Favorites", "收藏"),
            ("about.html", "About", "关于"),
        )
    )
    main = "\n".join([
        '<main id="main" class="nf enter" tabindex="-1">',
        '    <span class="nf-path">404<span data-bad-path></span></span>',
        f'    <h1>{bi("Nothing here.", "这里什么都没有。")}</h1>',
        f'    <p class="nf-lede">{bi("The page you’re looking for doesn’t exist, or may have moved. Try one of these instead.", "你要找的页面不存在，或者已经搬走了。可以从这几个地方重新开始。")}</p>',
        '    <div class="nf-links">',
        f'        <a class="pill pill-ink"{i18n_attrs(href=("/index.html", "/index.zh.html"))}>{bi("Back to home", "回到首页")} <span aria-hidden="true">→</span></a>{links}',
        "    </div>",
        "</main>",
    ])
    head = render_meta(
        config,
        title=("404 · simoncos", "404 · simoncos"),
        description=("The requested page was not found.", "你要找的页面不存在。"),
        canonical=None,
        robots="noindex",
    )
    return render_document(config, page, head=head, main=main, html_attrs=' data-page="notfound"')
