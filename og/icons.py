"""Makes app/apple-icon.png (180px, opaque) and app/favicon.ico (16/32/48) from the renders in og/render.mjs.
Usage: python3 og/icons.py   (needs Pillow)"""
from pathlib import Path
from PIL import Image

here = Path(__file__).resolve().parent
app = here.parent / "app"

# iOS ignores transparency and adds its own rounded corners, so use the square, opaque render.
square = Image.open(here / "apple-icon-512.png").convert("RGB")
square.resize((180, 180), Image.LANCZOS).save(app / "apple-icon.png", optimize=True)

icon = Image.open(app / "icon.png").convert("RGBA")
icon.save(app / "favicon.ico", sizes=[(16, 16), (32, 32), (48, 48)])
print("wrote app/apple-icon.png, app/favicon.ico")
