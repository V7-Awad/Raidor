"""Generate the monochrome bitmap brand assets from public/brand/identity-original.jpg.

Requires Pillow (python -m pip install pillow). Pass the Syne and Newsreader TTF paths to render the social card.
"""
from argparse import ArgumentParser
from pathlib import Path
import random

from PIL import Image, ImageDraw, ImageFont, ImageOps

parser = ArgumentParser()
parser.add_argument("--syne", type=Path, required=True)
parser.add_argument("--newsreader", type=Path, required=True)
args = parser.parse_args()

ROOT = Path(__file__).resolve().parents[1]
BRAND = ROOT / "public" / "brand"
BRAND.mkdir(parents=True, exist_ok=True)


def eye_icon(size: int) -> Image.Image:
    image = Image.new("RGBA", (size, size), "black")
    draw = ImageDraw.Draw(image)
    radius_x, radius_y = size * 0.14, size * 0.18
    for center_x in (size * 0.34, size * 0.66):
        box = (center_x - radius_x, size * .5 - radius_y, center_x + radius_x, size * .5 + radius_y)
        draw.ellipse(box, fill="white")
        draw.ellipse((box[0] - 1, box[1] - 1, box[2] + 1, box[3] + 1), outline="#d8d8d8", width=max(1, size // 64))
    return image


for size, filename in ((180, "apple-touch-icon.png"), (192, "icon-192.png"), (512, "icon-512.png")):
    eye_icon(size).save(BRAND / filename, optimize=True)

eye_icon(64).save(BRAND / "favicon.ico", sizes=[(16, 16), (32, 32), (48, 48), (64, 64)])

wordmark = ImageFont.truetype(str(args.syne), 140)
wordmark.set_variation_by_axes([700])
tagline = ImageFont.truetype(str(args.newsreader), 36)

cover = Image.new("RGB", (1200, 630), "#0b130e")
source = Image.open(BRAND / "identity-original.jpg").convert("RGB")
portrait = ImageOps.fit(source, (620, 630), method=Image.Resampling.LANCZOS)
portrait = ImageOps.colorize(ImageOps.grayscale(portrait), "#0b130e", "#cbd8c2")
mask = Image.linear_gradient("L").rotate(90, expand=True).resize(portrait.size)
cover.paste(portrait, (580, 0), mask)
draw = ImageDraw.Draw(cover)
draw.rectangle((44, 44, 1156, 586), outline="#51634d", width=1)
draw.text((81, 242), "Raidor", font=wordmark, fill="#e9efdf", anchor="lm")
draw.multiline_text(
    (86, 330),
    "Security research, CTF write-ups,\nand notes from the edge.",
    font=tagline,
    fill="#c3d0b9",
    spacing=12,
)
cover.save(BRAND / "og-default.png", optimize=True)

# Seeded grayscale noise tile for a reproducible subtle film-grain layer.
rng = random.Random(713)
noise = Image.new("L", (256, 256))
noise.putdata([rng.randrange(256) for _ in range(256 * 256)])
noise.save(BRAND / "grain.png", optimize=True)
noise.save(BRAND / "grain-v2.webp", quality=68)

print("Generated favicon.ico, apple/icon PNGs, og-default.png, grain.png, and grain-v2.webp")
