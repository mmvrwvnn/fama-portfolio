#!/usr/bin/env python3
"""
Generates the placeholder imagery in public/images.

These are stand-ins, not photographs: light, geometry and grain built in the
temporary palette. Re-run after changing the palette, or delete the files and
drop real photography in with the same names.
"""
import os, random
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "public", "images")
os.makedirs(OUT, exist_ok=True)

# Navy + black identity: black base, navy structure, cool ice accent.
BONE = (242, 240, 235)
ACID = (169, 198, 234)
COOL = (143, 166, 196)
AMBER = (74, 108, 158)
TEAL = (110, 140, 175)
WARM = (200, 216, 236)


def blank(w, h):
    return Image.new("L", (w, h), 0)


def soft(layer, radius):
    return layer.filter(ImageFilter.GaussianBlur(radius))


def rect_layer(w, h, cx, cy, rw, rh, angle, value=255, feather=0.012):
    layer = blank(w, h)
    d = ImageDraw.Draw(layer)
    x0, y0 = cx * w - rw * w / 2, cy * h - rh * h / 2
    d.rectangle([x0, y0, x0 + rw * w, y0 + rh * h], fill=value)
    layer = layer.rotate(angle, resample=Image.BICUBIC, center=(cx * w, cy * h))
    return soft(layer, max(1.0, min(w, h) * feather))


def wedge_layer(w, h, x, spread, angle, value=255, feather=0.05):
    layer = blank(w, h)
    d = ImageDraw.Draw(layer)
    d.polygon(
        [
            (x * w - spread * w * 0.35, -h * 0.3),
            (x * w + spread * w * 0.35, -h * 0.3),
            (x * w + spread * w * 1.9, h * 1.3),
            (x * w + spread * w * 0.6, h * 1.3),
        ],
        fill=value,
    )
    layer = layer.rotate(angle, resample=Image.BICUBIC, center=(x * w, h * 0.5))
    return soft(layer, max(2.0, min(w, h) * feather))


def disc_layer(w, h, cx, cy, r, value=255, feather=0.02, ring=False):
    layer = blank(w, h)
    d = ImageDraw.Draw(layer)
    box = [cx * w - r * w, cy * h - r * w, cx * w + r * w, cy * h + r * w]
    if ring:
        d.ellipse(box, outline=value, width=max(2, int(min(w, h) * 0.004)))
    else:
        d.ellipse(box, fill=value)
    return soft(layer, max(1.0, min(w, h) * feather))


def line_layer(w, h, cx, cy, length, angle, thickness, value=255, feather=0.004):
    layer = blank(w, h)
    d = ImageDraw.Draw(layer)
    d.rectangle(
        [cx * w - length * w / 2, cy * h - thickness * h / 2, cx * w + length * w / 2, cy * h + thickness * h / 2],
        fill=value,
    )
    layer = layer.rotate(angle, resample=Image.BICUBIC, center=(cx * w, cy * h))
    return soft(layer, max(1.0, min(w, h) * feather))


def mask_arr(layer):
    return np.asarray(layer, dtype=np.float32) / 255.0



def split_mask(w, h, pos, angle):
    """Mask for one side of a straight edge: the shadow side of a wall."""
    layer = blank(w, h)
    d = ImageDraw.Draw(layer)
    d.polygon([(pos * w, -h), (pos * w + w * 2.2, -h), (pos * w + w * 2.2, h * 2), (pos * w, h * 2)], fill=255)
    layer = layer.rotate(angle, resample=Image.BICUBIC, center=(pos * w, h * 0.5))
    return mask_arr(layer)


def edge_rim(w, h, pos, angle, feather=0.0035):
    layer = blank(w, h)
    d = ImageDraw.Draw(layer)
    d.rectangle([pos * w - min(w, h) * 0.0016, -h, pos * w + min(w, h) * 0.0016, h * 2], fill=255)
    layer = layer.rotate(angle, resample=Image.BICUBIC, center=(pos * w, h * 0.5))
    return mask_arr(soft(layer, max(1.0, min(w, h) * feather)))


def add_architecture(img, w, h, rng, key, accent):
    """A wall corner: one side falls into shadow, the edge catches the light."""
    pos = rng.uniform(0.28, 0.72)
    angle = rng.uniform(-14, 14)
    shadow = split_mask(w, h, pos, angle)
    img = img * (1 - shadow * rng.uniform(0.45, 0.72))[:, :, None]
    img = add(img, edge_rim(w, h, pos, angle), key, rng.uniform(0.35, 0.75))
    if rng.random() < 0.5:
        img = add(img, mask_arr(disc_layer(w, h, pos + rng.uniform(-0.12, 0.12), rng.uniform(0.15, 0.55), rng.uniform(0.03, 0.07), feather=0.05)), accent, 0.4)
    return img

def base_field(w, h, rng):
    y, x = np.mgrid[0:h, 0:w].astype(np.float32)
    xn, yn = x / w, y / h
    tilt = rng.uniform(-0.6, 0.6)
    v = np.clip(yn * 0.9 + (xn - 0.5) * tilt + 0.05, 0, 1)
    top = np.array([6, 7, 10], np.float32)
    bottom = np.array([14, 20, 32], np.float32)
    if rng.random() < 0.5:
        bottom = np.array([11, 18, 30], np.float32)
    if rng.random() < 0.3:
        bottom = np.array([16, 23, 37], np.float32)
    return top[None, None, :] + (bottom - top)[None, None, :] * v[:, :, None]


def add(img, mask, color, strength):
    return img + mask[:, :, None] * np.array(color, np.float32)[None, None, :] * strength


def grade(img, rng):
    """Film-ish curve: deep but not dead blacks, generous midtones."""
    x = np.clip(img / 255.0, 0, 1)
    x = np.power(x, 1.02) * 1.3
    lift = np.array([3.0, 4.0, 6.0], np.float32)
    img = x * 255.0 + lift[None, None, :]
    return img


def vignette(img, w, h, strength):
    y, x = np.mgrid[0:h, 0:w].astype(np.float32)
    d = np.sqrt(((x / w) - 0.5) ** 2 + ((y / h) - 0.5) ** 2 * 0.85)
    v = np.clip(1 - strength * np.clip((d - 0.22) / 0.6, 0, 1) ** 1.4, 0, 1)
    return img * v[:, :, None]


def duotone(img, key):
    lum = (img[..., 0] * 0.2126 + img[..., 1] * 0.7152 + img[..., 2] * 0.0722) / 255.0
    lum = np.clip(lum, 0, 1)[..., None]
    shadow = np.array([7, 9, 15], np.float32)
    mid = np.array(key, np.float32) * 0.42 + shadow * 0.58
    high = np.array([242, 245, 250], np.float32)
    low = shadow + (mid - shadow) * (lum / 0.5)
    hi = mid + (high - mid) * ((lum - 0.5) / 0.5)
    return np.where(lum < 0.5, low, hi)


def grain(img, rng, amount):
    h, w = img.shape[:2]
    fine = rng.normal(0, amount, (h, w, 1)).repeat(3, axis=2)
    coarse = rng.normal(0, amount * 0.9, (h // 3 + 1, w // 3 + 1, 3))
    coarse = np.repeat(np.repeat(coarse, 3, axis=0), 3, axis=1)[:h, :w]
    return img + fine * 0.55 + coarse * 0.75


SCENES = ["beam", "blocks", "horizon", "slats", "orb", "bokeh", "window", "dusk"]


def render(w, h, seed, scene=None):
    rng = random.Random(seed)
    nprng = np.random.default_rng(seed)
    scene = scene or SCENES[seed % len(SCENES)]
    key = rng.choice([BONE, BONE, WARM, ACID, COOL, TEAL])
    accent = rng.choice([ACID, BONE, COOL, TEAL])
    img = base_field(w, h, rng)
    px = min(w, h)

    if scene == "beam":
        img = add(img, mask_arr(wedge_layer(w, h, rng.uniform(0.25, 0.75), rng.uniform(0.05, 0.16), rng.uniform(-22, 22), feather=0.05)), key, 0.42)
        img = add(img, mask_arr(wedge_layer(w, h, rng.uniform(0.2, 0.8), rng.uniform(0.02, 0.05), rng.uniform(-22, 22), feather=0.02)), BONE, 0.3)
        img = add(img, mask_arr(disc_layer(w, h, rng.uniform(0.3, 0.7), rng.uniform(0.2, 0.5), rng.uniform(0.02, 0.05), feather=0.06)), accent, 0.85)

    elif scene == "blocks":
        # silhouetted forms against a lit wall
        img = add(img, mask_arr(rect_layer(w, h, 0.5, 0.5, 1.6, 1.6, 0, feather=0.2)), key, 0.1)
        img = add(img, mask_arr(disc_layer(w, h, rng.uniform(0.55, 0.85), rng.uniform(0.15, 0.4), rng.uniform(0.18, 0.3), feather=0.09)), key, 0.5)
        for _ in range(rng.randint(2, 3)):
            img = add(
                img,
                mask_arr(rect_layer(w, h, rng.uniform(-0.1, 1.1), rng.uniform(0.35, 1.1), rng.uniform(0.18, 0.42), rng.uniform(0.5, 1.4), rng.uniform(-4, 4), feather=0.004)),
                (4, 4, 5),
                1.0,
            )
        img = add(img, mask_arr(line_layer(w, h, 0.5, rng.uniform(0.25, 0.6), 1.6, rng.uniform(-2, 2), 0.0016, feather=0.002)), accent, 0.7)

    elif scene == "horizon":
        y = rng.uniform(0.52, 0.72)
        yy = np.mgrid[0:h, 0:w][0].astype(np.float32) / h
        band = np.clip(1 - np.abs(yy - y) / 0.035, 0, 1) ** 1.6
        img = add(img, band, key, 0.55)
        img = add(img, mask_arr(disc_layer(w, h, rng.uniform(0.35, 0.65), y - 0.01, rng.uniform(0.03, 0.07), feather=0.03)), key, 0.7)
        img = add(img, mask_arr(rect_layer(w, h, 0.5, y + 0.5, 2.0, 1.0, 0, feather=0.15)), (2, 2, 3), 1.0)

    elif scene == "slats":
        for i in range(rng.randint(4, 8)):
            cx = rng.uniform(-0.1, 1.1)
            img = add(img, mask_arr(rect_layer(w, h, cx, 0.5, rng.uniform(0.02, 0.07), 2.2, rng.uniform(-14, 14), feather=0.012)), key, rng.uniform(0.18, 0.5))
        img = add(img, mask_arr(rect_layer(w, h, rng.uniform(0.2, 0.8), rng.uniform(0.2, 0.8), 0.5, 0.9, 0, feather=0.05)), (3, 3, 4), 0.8)

    elif scene == "orb":
        img = add(img, mask_arr(disc_layer(w, h, 0.5, 0.45, rng.uniform(0.14, 0.22), feather=0.05)), key, 0.85)
        img = add(img, mask_arr(disc_layer(w, h, 0.5, 0.45, rng.uniform(0.3, 0.42), feather=0.18)), accent, 0.18)
        img = add(img, mask_arr(disc_layer(w, h, rng.uniform(0.1, 0.9), rng.uniform(0.1, 0.9), rng.uniform(0.005, 0.015), feather=0.02)), BONE, 0.9)

    elif scene == "bokeh":
        for _ in range(rng.randint(5, 9)):
            img = add(img, mask_arr(disc_layer(w, h, rng.random(), rng.random(), rng.uniform(0.05, 0.14), feather=0.03)), key, rng.uniform(0.12, 0.3))
            img = add(img, mask_arr(disc_layer(w, h, rng.random(), rng.random(), rng.uniform(0.07, 0.16), feather=0.09)), accent, 0.1)
        img = add(img, mask_arr(disc_layer(w, h, rng.uniform(0.3, 0.7), rng.uniform(0.3, 0.7), 0.02, feather=0.02)), BONE, 0.8)

    elif scene == "window":
        cx, cy = rng.uniform(0.3, 0.7), rng.uniform(0.3, 0.6)
        img = add(img, mask_arr(rect_layer(w, h, cx, cy, rng.uniform(0.3, 0.6), rng.uniform(0.3, 0.6), rng.uniform(-6, 6), feather=0.05)), key, 0.3)
        for i in range(rng.randint(2, 4)):
            img = add(img, mask_arr(line_layer(w, h, cx, cy + (i - 1) * 0.1, 0.9, rng.uniform(-6, 6), 0.0018, feather=0.0015)), (0, 0, 0), 1.0)
        img = add(img, mask_arr(line_layer(w, h, cx, cy, 0.9, 90 + rng.uniform(-6, 6), 0.0018, feather=0.0015)), (0, 0, 0), 1.0)
        img = add(img, mask_arr(disc_layer(w, h, cx, cy, 0.012, feather=0.02)), accent, 0.9)

    else:  # dusk
        img = add(img, mask_arr(rect_layer(w, h, 0.5, 1.05, 2.4, 0.9, 0, feather=0.12)), (2, 2, 3), 1.0)
        img = add(img, mask_arr(disc_layer(w, h, rng.uniform(0.2, 0.8), rng.uniform(0.6, 0.8), rng.uniform(0.25, 0.4), feather=0.12)), key, 0.35)
        img = add(img, mask_arr(line_layer(w, h, 0.5, rng.uniform(0.3, 0.5), 1.4, rng.uniform(-1, 1), 0.0012, feather=0.001)), accent, 0.55)

    if scene in ("blocks", "dusk", "window", "horizon", "slats") or rng.random() < 0.4:
        img = add_architecture(img, w, h, rng, key, accent)

    img = add(img, mask_arr(disc_layer(w, h, rng.uniform(0.1, 0.9), rng.uniform(0.1, 0.9), rng.uniform(0.003, 0.009), feather=0.008)), BONE, 0.7)

    img = add(img, mask_arr(disc_layer(w, h, rng.uniform(0.1, 0.9), rng.uniform(0.1, 0.9), rng.uniform(0.5, 0.95), feather=0.3)), key, rng.uniform(0.05, 0.11))
    img = vignette(img, w, h, strength=rng.uniform(0.45, 0.7))
    img = grade(img, rng)
    img = np.clip(img, 0, 255)
    img = img * 0.78 + duotone(img, key) * 0.22
    img = grain(img, nprng, amount=rng.uniform(6, 10))
    img = np.clip(img, 0, 255)

    out = Image.fromarray(img.astype(np.uint8))
    bloom = out.filter(ImageFilter.GaussianBlur(max(3, px // 90)))
    out = Image.blend(out, bloom, 0.14)
    return out


JOBS = []
for i in range(1, 10):
    JOBS.append((f"work-0{i}-cover-placeholder.jpg", 1600, 1000, 100 + i))
    JOBS.append((f"work-0{i}-portrait-placeholder.jpg", 1200, 1500, 200 + i))
    JOBS.append((f"work-0{i}-detail-placeholder.jpg", 1600, 900, 300 + i))

for i in range(1, 5):
    JOBS.append((f"category-0{i}-placeholder.jpg", 1600, 1000, 400 + i))

JOBS.append(("work-10-cover-placeholder.jpg", 1600, 1000, 110))
JOBS.append(("work-10-portrait-placeholder.jpg", 1200, 1500, 210))
JOBS.append(("work-10-detail-placeholder.jpg", 1600, 900, 310))

JOBS += [
    ("hero-poster.jpg", 1920, 1080, 11, "beam"),
    ("studio-01-placeholder.jpg", 1200, 1500, 41),
    ("studio-02-placeholder.jpg", 1600, 900, 42),
    ("service-01-placeholder.jpg", 1000, 1333, 51),
    ("service-02-placeholder.jpg", 1000, 1333, 52),
    ("service-03-placeholder.jpg", 1000, 1333, 53),
    ("service-04-placeholder.jpg", 1000, 1333, 54),
    ("behind-01-placeholder.jpg", 1600, 1000, 61),
    ("behind-02-placeholder.jpg", 1200, 1500, 62),
    ("behind-03-placeholder.jpg", 1200, 1500, 63),
    ("behind-04-placeholder.jpg", 1600, 1000, 64),
    ("behind-05-placeholder.jpg", 1200, 1500, 65),
    ("behind-06-placeholder.jpg", 1600, 1000, 66),
]

if __name__ == "__main__":
    import sys
    only = sys.argv[1] if len(sys.argv) > 1 else None
    total = 0
    for job in JOBS:
        name, w, h, seed = job[0], job[1], job[2], job[3]
        scene = job[4] if len(job) > 4 else None
        if only and only not in name:
            continue
        image = render(w, h, seed, scene)
        path = os.path.join(OUT, name)
        image.save(path, "JPEG", quality=80, optimize=True, progressive=True)
        total += os.path.getsize(path)
        print(f"{name}  {w}x{h}  {os.path.getsize(path)//1024}KB")
    print(f"total {total//1024}KB")
