#!/usr/bin/env python3
"""
Generate the static social-share (Open Graph) image and the brand-mark logo.

Outputs:
  public/images/og-default.jpg   1200x630  — shared card on social/WhatsApp
  public/images/brand-mark.png    512x512   — Organization logo (JSON-LD)

Fonts: the variable TTFs are the same files vendored into app/fonts/ (as
woff2). They come from github.com/google/fonts (OFL licence). Download to a
temp dir if not present:
  raw.githubusercontent.com/google/fonts/main/ofl/playfairdisplay/PlayfairDisplay[wght].ttf
  raw.githubusercontent.com/google/fonts/main/ofl/inter/Inter[opsz,wght].ttf

Usage: python3 scripts/generate-og.py [font_dir]
"""
import os
import sys

from PIL import Image, ImageDraw, ImageFont

NAVY = (11, 31, 58, 255)
NAVY_DEEP = (7, 21, 39, 255)
IVORY = (247, 243, 232, 255)
GOLD = (184, 147, 90, 255)
GOLD_BRIGHT = (201, 162, 75, 255)
GOLD_SOFT = (201, 162, 75, 96)  # ~0.38 alpha frame

FONT_DIR = sys.argv[1] if len(sys.argv) > 1 else "/tmp/fontsrc"


def font(path: str, size: int, weight: int | None = None, opsz: int | None = None) -> ImageFont.FreeTypeFont:
    f = ImageFont.truetype(os.path.join(FONT_DIR, path), size)
    try:
        axes = []
        # Playfair has [wght]; Inter has [opsz, wght] — pass values in axis
        # order; fonttools exposes the axes the file declares.
        if opsz is not None:
            axes.append(opsz)
        if weight is not None:
            axes.append(weight)
        if axes:
            f.set_variation_by_axes(axes)
    except Exception:
        pass  # variation not supported → default instance is still fine
    return f


def draw_gold_rule(draw, x0, x1, y, width=2, color=GOLD_BRIGHT):
    draw.rectangle([x0, y, x1, y + width], fill=color)


def generate_og(out_path: str):
    W, H = 1200, 630
    img = Image.new("RGB", (W, H), NAVY)
    draw = ImageDraw.Draw(img)

    # subtle radial-ish wash at the top (a soft gold glow, like .cta::before)
    glow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    gdraw = ImageDraw.Draw(glow)
    for i in range(80):
        alpha = int(10 * (1 - i / 80))
        gdraw.ellipse(
            [W / 2 - (260 + i * 7), -180 - i * 5, W / 2 + (260 + i * 7), 120 + i * 5],
            fill=(201, 162, 75, alpha),
        )
    img = Image.alpha_composite(img.convert("RGBA"), glow).convert("RGB")
    draw = ImageDraw.Draw(img)

    # archival inset frame
    frame = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    fdraw = ImageDraw.Draw(frame)
    fdraw.rectangle([26, 26, W - 26, H - 26], outline=GOLD_SOFT, width=1)
    img = Image.alpha_composite(img.convert("RGBA"), frame).convert("RGB")
    draw = ImageDraw.Draw(img)

    # kicker
    kicker = font("Inter.ttf", 21, weight=600)
    draw.text((84, 104), "A N   I N D E P E N D E N T   E D U C A T I O N A L   P L A T F O R M", font=kicker, fill=GOLD_BRIGHT)

    draw_gold_rule(draw, 84, 214, 148)

    # title — the site tagline, set in the brand serif
    serif = font("PlayfairDisplay.ttf", 76, weight=600)
    draw.text((78, 196), "Knowledge builds", font=serif, fill=IVORY)
    draw.text((78, 290), "understanding.", font=serif, fill=IVORY)
    serif_it = font("PlayfairDisplay-Italic.ttf", 76, weight=500)
    draw.text((78, 384), "Discipline builds legacy.", font=serif_it, fill=GOLD_BRIGHT)

    # bottom lock-up
    name = font("PlayfairDisplay.ttf", 34, weight=600)
    draw.text((84, H - 118), "Rothschild Brotherhood", font=name, fill=IVORY)
    sub = font("Inter.ttf", 17, weight=400)
    draw.text(
        (84, H - 66),
        "Historical research  ·  Financial literacy  ·  Entrepreneurship  ·  Leadership",
        font=sub,
        fill=(247, 243, 232, 190),
    )

    img.save(out_path, "JPEG", quality=88, optimize=True)
    print(f"og-default.jpg: {img.size}")


def generate_mark(out_path: str):
    S = 512
    img = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)
    cx = cy = S // 2

    draw.ellipse([10, 10, S - 10, S - 10], fill=NAVY)
    # outer ring
    draw.ellipse([28, 28, S - 28, S - 28], outline=GOLD_BRIGHT, width=6)
    # inner ring
    draw.ellipse([58, 58, S - 58, S - 58], outline=(201, 162, 75, 140), width=3)

    monogram = font("PlayfairDisplay.ttf", 176, weight=600)
    bbox = draw.textbbox((0, 0), "RB", font=monogram)
    w, h = bbox[2] - bbox[0], bbox[3] - bbox[1]
    draw.text((cx - w / 2 - bbox[0], cy - h / 2 - bbox[1]), "RB", font=monogram, fill=IVORY)

    img.save(out_path, "PNG", optimize=True)
    print(f"brand-mark.png: {img.size}")


if __name__ == "__main__":
    generate_og(os.path.join(os.path.dirname(__file__), "..", "public", "images", "og-default.jpg"))
    generate_mark(os.path.join(os.path.dirname(__file__), "..", "public", "images", "brand-mark.png"))
