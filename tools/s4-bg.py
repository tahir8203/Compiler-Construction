# Makes the two background pictures of the Session 4 PowerPoint (soft gradients with glowing shapes).
# Run: python tools/s4-bg.py   -> tools/s4-bg/dark.jpg and tools/s4-bg/light.jpg
import os
from PIL import Image, ImageDraw, ImageFilter

W, H = 1920, 1080
out = os.path.join(os.path.dirname(os.path.abspath(__file__)), 's4-bg')
os.makedirs(out, exist_ok=True)


def rgb(h):
    return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))


def gradient(c1, c2):
    a, b = rgb(c1), rgb(c2)
    img = Image.new('RGB', (W, H))
    px = img.load()
    for y in range(H):
        for x in range(W):
            t = (x / W * 0.55 + y / H * 0.45)
            px[x, y] = tuple(int(a[i] + (b[i] - a[i]) * t) for i in range(3))
    return img


def glow(img, blobs, blur):
    layer = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)
    for cx, cy, r, col, alpha in blobs:
        d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=rgb(col) + (alpha,))
    layer = layer.filter(ImageFilter.GaussianBlur(blur))
    return Image.alpha_composite(img.convert('RGBA'), layer).convert('RGB')


dark = gradient('0B4352', '081C33')
dark = glow(dark, [(1650, 140, 420, '1FA6A0', 110), (1500, 980, 380, 'F2A541', 60), (150, 1000, 360, '14808F', 90)], 150)
dark.save(os.path.join(out, 'dark.jpg'), quality=90)

light = gradient('FAFDFD', 'E3F0F3')
light = glow(light, [(1800, 60, 360, '1FA6A0', 70), (1700, 1050, 300, 'F2A541', 55), (60, 1040, 300, '1FA6A0', 40)], 140)
light.save(os.path.join(out, 'light.jpg'), quality=90)
print('backgrounds written to', out)
