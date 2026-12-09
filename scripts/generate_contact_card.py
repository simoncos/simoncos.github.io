"""Regenerate the About page's downloadable PNG with Pillow and qrcode on macOS.

Run python3 scripts/generate_contact_card.py, then python3 scripts/build_pages.py
to refresh the About pages' image fingerprint.
"""

from urllib.parse import urlsplit

import qrcode
from PIL import Image, ImageDraw, ImageFont

from generate_og_images import wrap
from site_entities import load_site
from site_languages import section_path
from site_shell import ROOT, load_config

SANS = "/System/Library/Fonts/HelveticaNeue.ttc"
CHINESE = "/System/Library/Fonts/Hiragino Sans GB.ttc"

PAPER = "#f6f5f2"
INK = "#141414"
MUTED = "#5b5b56"
RULE = "#d9d8d2"


def render_contact_card() -> None:
    about = load_site()["about"]
    identity = about["identity"]
    card = about["contact_card"]
    site_url = load_config()["site_url"].rstrip("/")
    profile_url = f'{site_url}/{section_path("about.html", "zh")}'

    image = Image.new("RGB", (card["width"], card["height"]), PAPER)
    draw = ImageDraw.Draw(image)
    left, right = 76, 1004
    draw.ellipse((left, 73, left + 18, 91), fill=INK)
    draw.text((left + 36, 82), identity["handle"], font=ImageFont.truetype(SANS, 32), fill=INK, anchor="lm")
    location = f'{identity["location"]["zh"]} · {identity["location"]["en"]}'
    draw.text((right, 82), location, font=ImageFont.truetype(CHINESE, 32), fill=MUTED, anchor="rm")
    draw.line((left, 136, right, 136), fill=RULE, width=2)

    # The two faces have different glyph heights at the same nominal size.
    name_font = ImageFont.truetype(SANS, 63)
    native_font = ImageFont.truetype(CHINESE, 50)
    draw.text((left, 198), identity["name"], font=name_font, fill=INK, anchor="lt")
    native_x = left + draw.textlength(identity["name"], font=name_font) + 30
    draw.text((native_x, 198), about["native_name"]["text"], font=native_font, fill=INK, anchor="lt")
    draw.text((left, 278), about["motto"], font=ImageFont.truetype(SANS, 39), fill=MUTED, anchor="lt")

    y = 338
    for language, font, line_height, color in (
        ("zh", ImageFont.truetype(CHINESE, 44), 52, INK),
        ("en", ImageFont.truetype(SANS, 36), 43, MUTED),
    ):
        for paragraph in about["paragraphs"]:
            text = "".join(segment[0] for segment in paragraph[language])
            if draw.textlength(text, font=font) > right - left:
                text = text.replace("，", "，\n") if language == "zh" else text.replace(". ", ".\n", 1)
            for line in wrap(draw, text, font, right - left):
                draw.text((left, y), line, font=font, fill=color, anchor="lt")
                y += line_height
            y += 8
        y += 18

    draw.line((left, 780, right, 780), fill=RULE, width=2)
    draw.text((left, 818), about["email"], font=ImageFont.truetype(SANS, 42), fill=INK, anchor="lt")

    site_qr = qrcode.make(profile_url, box_size=8, border=4).convert("RGB")
    with Image.open(ROOT / about["wechat_qr"]) as source:
        wechat_qr = source.convert("RGB")

    for center, qr, label, detail in (
        (306, site_qr, "个人网站", urlsplit(site_url).netloc),
        (774, wechat_qr, "微信公众号", "WeChat official account"),
    ):
        draw.rounded_rectangle((center - 222, 904, center + 222, 1356), radius=30, fill="white")
        image.paste(qr, (center - qr.width // 2, 1082 - qr.height // 2))
        draw.text((center, 1254), label, font=ImageFont.truetype(CHINESE, 35), fill=INK, anchor="mt")
        draw.text((center, 1302), detail, font=ImageFont.truetype(SANS, 31), fill=INK, anchor="mt")

    output = ROOT / card["img"]
    image.save(output, "PNG", optimize=True)
    print(f"Generated {output.relative_to(ROOT)} ({image.width} × {image.height})")


if __name__ == "__main__":
    render_contact_card()
