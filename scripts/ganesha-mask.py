"""Turns public/ganesha.png (black Ganesha on transparent) into a crisp,
cropped shape mask: public/hero/ganesha-mask.png.

The cover fills that shape with the site's gold-foil gradient in CSS
(.lx-ganesha in globals.css), so the colour always matches the names.

    python scripts/ganesha-mask.py
"""
from pathlib import Path

from PIL import Image, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "public" / "ganesha.png"
OUT = ROOT / "public" / "hero" / "ganesha-mask.png"
SCALE = 3      # upscale so edges stay sharp on high-density phone screens
PAD = 4        # transparent margin (source pixels) around the figure

alpha = Image.open(SRC).convert("RGBA").getchannel("A")
left, top, right, bottom = alpha.getbbox()
alpha = alpha.crop((left - PAD, top - PAD, right + PAD, bottom + PAD))

# smooth upscale, then steepen the edge ramp so the outline is crisp, not blurry
big = alpha.resize((alpha.width * SCALE, alpha.height * SCALE), Image.LANCZOS)
big = big.filter(ImageFilter.GaussianBlur(SCALE * 0.35))
big = big.point(lambda a: max(0, min(255, round((a - 128) * 2.2 + 128))))

mask = Image.new("LA", big.size, (0, 0))  # only the alpha matters to a CSS mask
mask.putalpha(big)
mask.save(OUT, optimize=True)
print(f"{OUT.relative_to(ROOT)}  {big.width}x{big.height}  {OUT.stat().st_size / 1024:.1f} KB")
