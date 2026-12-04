#!/usr/bin/env python3
"""
Generates PLACEHOLDER transparent PNG layer assets for the Character
Creator prototype (Phase 2.2). These are NOT final art — every image is
clearly watermarked "PLACEHOLDER" and uses flat shapes only, so nobody
can mistake them for finished character illustrations.

Canvas standard (per the approved Asset Specification):
  - Canvas: 800x1200 px, transparent background
  - Head anchor point: (400, 180) — every hair/accessory layer aligns here
  - Shoulder guide: width 260px at y=340

Run: python3 scripts/gen_character_placeholders.py
Output: images/character/{body,hair,accessory}/*.png
"""
import os
from PIL import Image, ImageDraw, ImageFont

W, H = 800, 1200
HEAD_ANCHOR = (400, 180)
SHOULDER_Y = 340
SHOULDER_W = 260

OUT_DIR = os.path.join(os.path.dirname(__file__), "..", "images", "character")

GENDER_COLORS = {
    "male": (70, 95, 70),      # dark green-ish, boys' uniform accent
    "female": (120, 80, 60),   # warm brown-ish, girls' uniform accent
}

OUTFIT_COLORS = {
    "uniform": (176, 157, 110),   # khaki
    "raincoat": (200, 170, 40),   # yellow raincoat, matches established art direction
}

HAIR_BASE_COLOR = (40, 28, 20)  # near-black base (hair colors derived via CSS filter at runtime)

ACCESSORY_SPECS = {
    "flashlight": (90, 80, 70),
    "backpack": (80, 60, 45),
}


def get_font(size):
    try:
        return ImageFont.truetype(
            "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", size
        )
    except Exception:
        return ImageFont.load_default()


def watermark(draw, text, cx, cy, size=22, color=(255, 60, 60, 230)):
    font = get_font(size)
    bbox = draw.textbbox((0, 0), text, font=font)
    tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
    draw.text((cx - tw / 2, cy - th / 2), text, font=font, fill=color)


def draw_guides(draw):
    """Faint non-exported guide marks — only used while eyeballing output, not baked into final PNGs."""
    pass


def make_body(gender, outfit, out_path):
    img = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)

    outfit_color = OUTFIT_COLORS[outfit]
    accent = GENDER_COLORS[gender]

    # Head (circle centered on the head anchor point)
    head_r = 85
    hx, hy = HEAD_ANCHOR
    d.ellipse([hx - head_r, hy - head_r, hx + head_r, hy + head_r],
              fill=(230, 195, 160, 255), outline=(120, 90, 70, 255), width=3)

    # Neck
    d.rectangle([hx - 30, hy + head_r - 10, hx + 30, hy + head_r + 50], fill=(220, 185, 150, 255))

    # Torso (shoulders at SHOULDER_Y, width SHOULDER_W)
    torso_top = SHOULDER_Y
    torso_bottom = 680
    sw = SHOULDER_W
    d.polygon([
        (hx - sw / 2, torso_top), (hx + sw / 2, torso_top),
        (hx + sw / 2 - 20, torso_bottom), (hx - sw / 2 + 20, torso_bottom),
    ], fill=outfit_color + (255,), outline=(60, 50, 30, 255))

    # Neckerchief (yellow triangle) — uniform detail kept even under raincoat per spec ("fixed uniform underneath")
    d.polygon([(hx - 55, torso_top + 5), (hx + 55, torso_top + 5), (hx, torso_top + 90)],
               fill=(235, 200, 40, 255))

    # Epaulette accents (gender-tinted, matches established art direction)
    d.rectangle([hx - sw / 2 + 10, torso_top, hx - sw / 2 + 55, torso_top + 18], fill=accent + (255,))
    d.rectangle([hx + sw / 2 - 55, torso_top, hx + sw / 2 - 10, torso_top + 18], fill=accent + (255,))

    # Belt
    d.rectangle([hx - sw / 2 + 20, torso_bottom - 15, hx + sw / 2 - 20, torso_bottom + 10],
                fill=(90, 60, 30, 255))

    # Lower body (legs — shorts/skirt silhouette, same block for both so the
    # placeholder stays simple; real art differentiates per spec)
    legs_bottom = 1000
    d.polygon([
        (hx - sw / 2 + 20, torso_bottom), (hx + sw / 2 - 20, torso_bottom),
        (hx + sw / 2 - 30, legs_bottom), (hx - sw / 2 + 30, legs_bottom),
    ], fill=(130, 115, 85, 255))

    # Shoes
    d.ellipse([hx - 90, legs_bottom - 10, hx - 20, legs_bottom + 40], fill=(90, 60, 40, 255))
    d.ellipse([hx + 20, legs_bottom - 10, hx + 90, legs_bottom + 40], fill=(90, 60, 40, 255))

    # Gender tag chip (small, corner) so the placeholder is identifiable at a glance
    d.rectangle([20, H - 60, 220, H - 20], fill=(0, 0, 0, 160))
    watermark(d, f"{gender.upper()} / {outfit.upper()}", 120, H - 40, size=20, color=(255, 255, 255, 255))

    # Big diagonal PLACEHOLDER watermark
    wm = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    wmd = ImageDraw.Draw(wm)
    watermark(wmd, "PLACEHOLDER", W // 2, H // 2, size=46, color=(255, 50, 50, 160))
    wm = wm.rotate(25, center=(W // 2, H // 2))
    img = Image.alpha_composite(img, wm)

    img.save(out_path)
    print("wrote", out_path)


def make_hair(gender, style, out_path):
    img = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    hx, hy = HEAD_ANCHOR

    # Hair drawn in a near-black base color — hairColor is applied at
    # runtime via a CSS filter (hue-rotate/brightness), per the approved
    # design, so the PNG itself always ships in this one base shade.
    if style == "style01":
        # shorter / cropped silhouette
        d.pieslice([hx - 95, hy - 110, hx + 95, hy + 70], 180, 360, fill=HAIR_BASE_COLOR + (255,))
    else:
        # longer silhouette (covers more of the sides, slightly lower)
        d.pieslice([hx - 100, hy - 115, hx + 100, hy + 110], 170, 370, fill=HAIR_BASE_COLOR + (255,))
        d.rectangle([hx - 100, hy - 20, hx - 70, hy + 130], fill=HAIR_BASE_COLOR + (255,))
        d.rectangle([hx + 70, hy - 20, hx + 100, hy + 130], fill=HAIR_BASE_COLOR + (255,))

    d.rectangle([20, 20, 300, 60], fill=(0, 0, 0, 160))
    watermark(d, f"HAIR {gender}/{style}", 160, 40, size=18, color=(255, 255, 255, 255))
    # (accessory labels sit lower so stacked layers don't overlap each other's tag)

    wm = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    wmd = ImageDraw.Draw(wm)
    watermark(wmd, "PLACEHOLDER", hx, hy, size=20, color=(255, 50, 50, 200))
    img = Image.alpha_composite(img, wm)

    img.save(out_path)
    print("wrote", out_path)


def make_accessory(name, out_path):
    img = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    color = ACCESSORY_SPECS[name]

    if name == "flashlight":
        # held near the right hand, roughly at torso height
        x, y = 560, 560
        d.rounded_rectangle([x, y, x + 50, y + 140], radius=10, fill=color + (255,))
        d.ellipse([x + 5, y - 20, x + 45, y + 20], fill=(255, 240, 150, 255))
    else:  # backpack
        x, y = 400 - 110, 360
        d.rounded_rectangle([x, y, x + 220, y + 260], radius=24, fill=color + (255,))
        d.rounded_rectangle([x + 30, y + 20, x + 190, y + 90], radius=12, fill=(60, 45, 35, 255))

    d.rectangle([20, 80, 260, 120], fill=(0, 0, 0, 160))
    watermark(d, f"ACC {name}", 140, 100, size=18, color=(255, 255, 255, 255))

    wm = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    wmd = ImageDraw.Draw(wm)
    watermark(wmd, "PLACEHOLDER", W // 2, H // 2, size=30, color=(255, 50, 50, 140))
    img = Image.alpha_composite(img, wm)

    img.save(out_path)
    print("wrote", out_path)


def main():
    body_dir = os.path.join(OUT_DIR, "body")
    hair_dir = os.path.join(OUT_DIR, "hair")
    acc_dir = os.path.join(OUT_DIR, "accessory")
    for d in (body_dir, hair_dir, acc_dir):
        os.makedirs(d, exist_ok=True)

    for gender in ("male", "female"):
        for outfit in ("uniform", "raincoat"):
            make_body(gender, outfit, os.path.join(body_dir, f"{gender}_{outfit}.png"))
        for style in ("style01", "style02"):
            make_hair(gender, style, os.path.join(hair_dir, f"{gender}_{style}.png"))

    for name in ACCESSORY_SPECS:
        make_accessory(name, os.path.join(acc_dir, f"{name}.png"))


if __name__ == "__main__":
    main()
