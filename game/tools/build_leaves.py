#!/usr/bin/env python3
"""Paint the canopy's leaf sprays from photographs of real leaves (CC0, Poly Haven).

    python3 game/tools/build_leaves.py [--cache DIR]

Makes one picture of four: broad leaves and fine fronds for shrubs near the eye
above, and below them a whole leafy branch for the crowns of the giants and a
curtain of hanging vines. Each grows upward from its lower edge.
"""

import argparse
import json
import math
import urllib.request
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage

OUT = Path(__file__).resolve().parents[1] / "assets" / "textures" / "leaves.webp"
RNG = np.random.default_rng(21)
SIZE = 1024


def fetch(cache, name, part):
    folder = cache / name
    folder.mkdir(parents=True, exist_ok=True)

    def get(url, path):
        if not path.exists():
            request = urllib.request.Request(url, headers={"User-Agent": "game-asset-fetch/1.0"})
            path.write_bytes(urllib.request.urlopen(request, timeout=60).read())
        return path

    listing = json.loads(get(f"https://api.polyhaven.com/files/{name}", folder / "files.json").read_text())
    files = listing[part]["2k"]
    kind = "png" if part.endswith("alpha") else "jpg"
    return Image.open(get(files[kind]["url"], folder / f"{part}_2k.{kind}"))


def cutouts(cache, name, smallest):
    """Every separate leaf in a sheet, as its own picture with its stalk at the bottom."""
    colour = np.asarray(fetch(cache, name, "leaves_diff").convert("RGB"))
    alpha = np.asarray(fetch(cache, name, "leaves_alpha").convert("L"))
    label, count = ndimage.label(alpha > 90)
    out = []
    for k, box in enumerate(ndimage.find_objects(label), 1):
        mask = label[box] == k
        if mask.sum() < smallest:
            continue
        rgba = np.dstack([colour[box], np.where(mask, alpha[box], 0)]).astype("u1")
        out.append(Image.fromarray(rgba, "RGBA"))
    return out


def upright(leaf):
    """Turn a leaf so that its long axis runs up the picture."""
    a = np.asarray(leaf)[..., 3] > 90
    y, x = np.nonzero(a)
    points = np.stack([x - x.mean(), y - y.mean()])
    values, vectors = np.linalg.eigh(np.cov(points))
    axis = vectors[:, 1]
    if axis[1] > 0:
        axis = -axis
    turned = leaf.rotate(math.degrees(math.atan2(-axis[0], -axis[1])) * -1, Image.BICUBIC, expand=True)
    return turned.crop(turned.getbbox())


def stalk_down(frond):
    """The bare stalk is the thin end; turn the frond over if that end is on top."""
    a = np.asarray(frond)[..., 3] > 90
    end = max(1, a.shape[0] // 7)
    return frond.rotate(180) if a[:end].sum() < a[-end:].sum() * 0.8 else frond


def lay(canvas, leaf, x, y, angle, length, shade):
    """Put a leaf down with its foot at x, y; angle 0 points up, clockwise positive."""
    scale = length / leaf.height
    small = leaf.resize((max(2, round(leaf.width * scale)), max(2, round(length))), Image.LANCZOS)
    data = np.asarray(small, dtype=np.float32).copy()
    data[..., :3] = np.clip(data[..., :3] * np.array(shade), 0, 255)
    small = Image.fromarray(data.astype("u1"), "RGBA")
    pad = Image.new("RGBA", (small.height * 2 + 4, small.height * 2 + 4))
    pad.alpha_composite(small, (pad.width // 2 - small.width // 2, pad.height // 2 - small.height))
    pad = pad.rotate(-math.degrees(angle), Image.BICUBIC)
    at = (round(x - pad.width / 2), round(y - pad.height / 2))
    # A soft shadow under each leaf keeps the layers apart. Only the part of the canvas under it is touched.
    box = (max(0, at[0]), max(0, at[1]), min(canvas.width, at[0] + pad.width + 3), min(canvas.height, at[1] + pad.height + 6))
    if box[0] >= box[2] or box[1] >= box[3]:
        return
    here = (at[0] - box[0], at[1] - box[1])
    under_all = canvas.crop(box)
    shadow = Image.new("RGBA", pad.size, (18, 26, 10, 0))
    shadow.putalpha(pad.getchannel("A").filter(ImageFilter.GaussianBlur(max(1.5, length / 20))).point(lambda v: int(v * 0.4)))
    under = Image.new("RGBA", under_all.size)
    under.paste(shadow, (here[0] + 3, here[1] + 6))
    under.putalpha(Image.fromarray(np.minimum(np.asarray(under.getchannel("A")), np.asarray(under_all.getchannel("A")))))
    under_all.alpha_composite(under)
    layer = Image.new("RGBA", under_all.size)
    layer.paste(pad, here)
    under_all.alpha_composite(layer)
    canvas.paste(under_all, box)


def twig(draw, points, wide, colour):
    for i in range(len(points) - 1):
        draw.line([tuple(points[i]), tuple(points[i + 1])], fill=colour, width=max(2, round(wide * (1 - 0.75 * i / len(points)))))


def limb(x, y, angle, length, curl, steps=10):
    points = [(x, y)]
    for _ in range(steps):
        x += math.sin(angle) * length / steps
        y -= math.cos(angle) * length / steps
        angle += curl / steps
        points.append((x, y))
    return points


def broad(leaves):
    canvas = Image.new("RGBA", (SIZE, SIZE))
    draw = ImageDraw.Draw(canvas)
    shoots = [limb(SIZE / 2, SIZE - 14, a * 0.30, 860 - abs(a) * 110, a * 0.32) for a in (-1, 1, 0)]
    side = []
    for points in shoots:
        twig(draw, points, 13, (74, 62, 44, 255))
        for i in range(2, 10):
            way = 1 if i % 2 else -1
            x, y = points[i]
            heading = math.atan2(points[i][0] - points[i - 1][0], points[i - 1][1] - points[i][1])
            branch = limb(x, y, heading + way * (0.75 + RNG.random() * 0.35), 250 - i * 12 + RNG.random() * 60, -way * 0.4, 6)
            twig(draw, branch, 6, (84, 78, 48, 255))
            side.append(branch)
        side.append(points[-4:])
    laid = []
    for branch in side:
        for i, (x, y) in enumerate(branch[1:], 1):
            heading = math.atan2(branch[i][0] - branch[i - 1][0], branch[i - 1][1] - branch[i][1])
            for way in (-1, 1):
                laid.append((x, y, heading + way * (0.65 + RNG.random() * 0.5)))
        x, y = branch[-1]
        laid.append((x, y, heading))
    RNG.shuffle(laid)
    for n, (x, y, angle) in enumerate(laid):
        length = 84 + RNG.random() * 44
        tip = (x + math.sin(angle) * length, y - math.cos(angle) * length)
        if not (8 < tip[0] < SIZE - 8 and 8 < tip[1] < SIZE - 8):
            length *= 0.55
        light = 0.62 + 0.62 * (n / len(laid)) + RNG.random() * 0.12
        lay(canvas, leaves[int(RNG.integers(len(leaves)))], x, y, angle, length, (light * 0.94, light * 1.02, light * 0.9))
    return canvas


def fine(fronds):
    canvas = Image.new("RGBA", (SIZE, SIZE))
    draw = ImageDraw.Draw(canvas)
    twig(draw, limb(SIZE / 2, SIZE - 10, 0, 480, 0.1), 12, (82, 74, 52, 255))
    order = [(-1.25, 520, 0.36), (1.25, 520, 0.34), (-0.95, 560, 0.24), (0.98, 560, 0.22), (-0.62, 640, 0.18), (0.6, 640, 0.16),
             (-0.3, 700, 0.12), (0.32, 700, 0.1), (0.02, 740, 0.06), (-0.75, 420, 0.42), (0.78, 420, 0.42), (-0.12, 520, 0.44), (0.2, 480, 0.46)]
    for n, (angle, length, up) in enumerate(order):
        light = 0.7 + 0.5 * n / len(order)
        lay(canvas, fronds[n % len(fronds)], SIZE / 2 + angle * 14, SIZE - 20 - up * SIZE * 0.55, angle + (RNG.random() - 0.5) * 0.14,
            length, (light * 0.95, light * 1.0, light * 0.85))
    return canvas


def shoot(leaves):
    """One slender twig with leaves either side."""
    canvas = Image.new("RGBA", (400, 640))
    points = limb(200, 636, 0, 520, (RNG.random() - 0.5) * 0.7, 10)
    twig(ImageDraw.Draw(canvas), points, 9, (70, 62, 38, 255))
    order = [(i, way) for i in range(1, 11) for way in (-1, 1)] + [(10, 0)]
    for i, way in order:
        x, y = points[i]
        heading = math.atan2(x - points[i - 1][0], points[i - 1][1] - y)
        light = 0.7 + 0.45 * RNG.random()
        lay(canvas, leaves[int(RNG.integers(len(leaves)))], x, y, heading + way * (0.7 + RNG.random() * 0.4), 150 - i * 5 + RNG.random() * 30, (light * 0.96, light * 1.02, light * 0.88))
    return canvas.crop(canvas.getbbox())


def branch(sprays):
    """A branch as wide as a room: small sprays along forking shoots, dark at the back and light in front."""
    canvas = Image.new("RGBA", (SIZE, SIZE))
    draw = ImageDraw.Draw(canvas)
    shoots, spots = [limb(SIZE / 2, SIZE - 6, 0.06, 800, -0.2, 12)], []
    for i in range(1, 12):
        for way in (-1, 1):
            x, y = shoots[0][i]
            heading = way * (1.18 - i * 0.055) + (RNG.random() - 0.5) * 0.3
            shoots.append(limb(x, y, heading, (470 - i * 27) * (0.62 + RNG.random() * 0.45), -way * 0.35, 7))
    for n, points in enumerate(shoots):
        twig(draw, points, 9 if n else 15, (62, 52, 38, 255))
        for i in range(2 if n else 6, len(points)):
            x, y = points[i]
            heading = math.atan2(x - points[i - 1][0], points[i - 1][1] - y)
            for way in (-1, 1, -1, 1):
                spots.append((x + RNG.normal() * 9, y + RNG.normal() * 9, heading + way * (0.25 + RNG.random() * 0.85)))
    RNG.shuffle(spots)
    for n, (x, y, angle) in enumerate(spots):
        length = 86 + RNG.random() * 60
        for _ in range(6):
            tip = (x + math.sin(angle) * length, y - math.cos(angle) * length)
            if 24 < tip[0] < SIZE - 24 and 24 < tip[1] < SIZE - 10:
                break
            length *= 0.75
        light = 0.42 + 0.78 * (n / len(spots)) ** 1.3 + RNG.random() * 0.1
        warm = RNG.random() * 0.14
        lay(canvas, sprays[int(RNG.integers(len(sprays)))], x, y, angle, length, (light * (0.95 + warm), light * 1.03, light * 0.86))
    return canvas


def curtain(leaves):
    """Vines that hang; the picture is upside down, so they too grow up from the lower edge."""
    canvas = Image.new("RGBA", (SIZE, SIZE))
    draw = ImageDraw.Draw(canvas)
    laid = []
    for k in range(13):
        x = SIZE * (0.07 + 0.86 * (k + 0.5) / 13) + RNG.normal() * 14
        long = SIZE * min(0.97, 0.42 + RNG.random() * 0.6) * (0.75 + 0.25 * math.sin((k + 0.5) / 13 * math.pi))
        points = limb(x, SIZE, RNG.normal() * 0.03, long, RNG.normal() * 0.09, 40)
        twig(draw, points, 6, (70, 64, 40, 255))
        bare = RNG.random() * 0.35
        for i in range(1, 41):
            if RNG.random() < bare * 0.6:
                continue
            for way in (-1, 1):
                laid.append((points[i][0], points[i][1] + RNG.normal() * 9, way * (0.35 + RNG.random() * 0.9), (28 + RNG.random() * 34) * (1.1 - 0.5 * i / 40)))
    RNG.shuffle(laid)
    for n, (x, y, angle, length) in enumerate(laid):
        light = 0.55 + 0.6 * n / len(laid) + RNG.random() * 0.12
        if 40 < x < SIZE - 40:
            lay(canvas, leaves[int(RNG.integers(len(leaves)))], x, y, angle, length, (light * 0.95, light * 1.04, light * 0.8))
    return canvas


def bleed(image):
    """Carry leaf colour out under the clear parts, so edges never go dark."""
    data = np.asarray(image).astype(np.float32)
    colour, alpha = data[..., :3], data[..., 3:] / 255
    total, weight = colour * alpha, alpha.copy()
    for radius in (3, 12, 50):
        spread = np.dstack([ndimage.gaussian_filter(total[..., i], radius) for i in range(3)])
        amount = ndimage.gaussian_filter(weight[..., 0], radius)[..., None]
        fill = spread / np.maximum(amount, 1e-4)
        empty = np.clip(1 - weight * 4, 0, 1)
        total += fill * empty * np.clip(amount * 6, 0, 1)
        weight += empty * np.clip(amount * 6, 0, 1)
    rgb = np.where(alpha > 0.5, colour, total / np.maximum(weight, 1e-4))
    return Image.fromarray(np.clip(np.dstack([rgb, alpha * 255]), 0, 255).astype("u1"), "RGBA")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--cache", type=Path, default=Path.home() / ".cache" / "starbough" / "polyhaven")
    cache = parser.parse_args().cache
    leaves = [upright(leaf) for leaf in cutouts(cache, "island_tree_01", 9000)]
    fronds = [stalk_down(upright(leaf)) for leaf in cutouts(cache, "jacaranda_tree", 40000)]
    print(len(leaves), "leaves,", len(fronds), "fronds")
    sheet = Image.new("RGBA", (SIZE * 2, SIZE * 2))
    whole = broad(leaves)
    sheet.paste(whole, (0, 0))
    sheet.paste(fine(fronds), (SIZE, 0))
    sprays = [shoot(leaves) for _ in range(7)]
    sheet.paste(branch(sprays), (0, SIZE))
    sheet.paste(curtain([leaf.resize((leaf.width // 4, leaf.height // 4), Image.LANCZOS) for leaf in leaves]), (SIZE, SIZE))
    parts = [bleed(sheet.crop((x, y, x + SIZE, y + SIZE))) for y in (0, SIZE) for x in (0, SIZE)]
    for k, part in enumerate(parts):
        sheet.paste(part, (k % 2 * SIZE, k // 2 * SIZE))
    sheet.save(OUT, "WEBP", quality=76, alpha_quality=80, method=6, exact=True)
    print(OUT, OUT.stat().st_size // 1024, "KB")
