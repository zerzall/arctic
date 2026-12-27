"""What is painted on Tamsin's face: her skin, her lids and her brows, each laid where it was found in the pictures she was made after.

Places are millimetres on her as seen from in front: sideways from the middle (both sides alike), and height above 1.4 m.
Nothing here is light or shade, only what her skin is like: the light comes from the world she stands in.
"""
import numpy as np
from PIL import Image, ImageDraw

from ears import beside, curve, smooth
from features import FOLD
from fine import lay, read

SIZE = 4096  # her whole head, evenly spread
FRONT = (0.37, 0.86, 0.27, 0.73)  # the part of it that is painted here: from her hairline to her chin, from ear to ear

# Where her skin is redder, paler or yellower than elsewhere: the middle, how far it reaches each way, how much of red, green and blue is left.
ZONES = (
    ((44, 88), (20, 17), (1.0, 0.95, 0.95)),        # her cheeks
    ((0, 87), (10, 9), (1.045, 1.02, 1.035)),       # the tip of her nose
    ((13, 79), (5, 7), (0.99, 0.95, 0.95)),         # its wings
    ((0, 168), (62, 30), (1.0, 1.016, 1.045)),      # her brow
    ((0, 134), (9, 12), (1.0, 1.012, 1.03)),        # between her brows
    ((0, 30), (24, 14), (1.0, 1.0, 0.98)),          # her chin
    ((0, 72), (18, 6), (1.0, 1.0, 0.985)),          # above her lip
    ((27, 105.5), (13, 4.6), (0.95, 0.925, 0.94)),  # the thin skin under her eyes
    ((13.5, 114), (4, 9), (0.965, 0.94, 0.935)),    # beside the root of her nose
)
BASE = (233, 199, 185)  # fair skin

# Her brows, lower edge and upper edge, from beside her nose outwards: thick, low and nearly straight.
BROW_LOW = ((10.4, 130.4), (12, 129.5), (14, 128.9), (17, 128.4), (20, 128.3), (23, 128.5), (26, 129.0), (29, 129.7), (32, 130.3), (35, 130.8), (38, 131.0), (41, 130.9), (44, 130.3), (47, 129.1), (50, 127.3), (53, 125.2))
BROW_TOP = ((10.4, 132.8), (12, 133.4), (14, 133.8), (17, 134.1), (20, 134.5), (23, 135.0), (26, 135.5), (29, 135.9), (32, 136.2), (35, 136.4), (38, 136.4), (41, 136.0), (44, 135.1), (47, 133.5), (50, 130.9), (53, 127.0))
# The edge of her lower lids.
RIM_BELOW = ((15.7, 114.0), (19, 112.9), (24, 112.1), (29, 111.8), (34, 111.9), (38, 112.4), (42, 113.6), (46, 115.6))
# The bone beneath them turns back towards her temples (sideways, forwards): along it their hairs are laid.
BONE = ((4, 138.8), (8, 138.8), (12, 138.3), (16, 137.7), (20, 136.8), (24, 135.6), (28, 134.0), (32, 132.2), (36, 130.1), (40, 127.2), (44, 123.2), (48, 114.8), (52, 104.8), (56, 97.0))
FINE = 30  # dots a millimetre in the drawing of a brow


def bow(x):
    """How far one has gone along the bone of her brow at `x` millimetres from the middle."""
    a = np.array(BONE)
    return np.interp(x, a[:, 0], np.concatenate([[0], np.cumsum(np.hypot(*np.diff(a, axis=0).T))]))


def brow(rng, look):
    """One brow as the picture of its hairs: how much of each dot is hair and of what colour; and how much shade lies on the skin beneath."""
    low, top = (np.column_stack([bow(np.array(e)[:, 0]), np.array(e)[:, 1]]) for e in (BROW_LOW, BROW_TOP))
    low, top = (np.column_stack([np.linspace(e[0, 0], e[-1, 0], 90), np.interp(np.linspace(e[0, 0], e[-1, 0], 90), *curve(e, 12).T)]) for e in (low, top))
    start, end = low[0, 0], low[-1, 0]
    left, foot = start - 6, 116.0
    w, h = int((end + 8 - left) * FINE), int((146 - foot) * FINE)
    at = lambda s, y: ((s - left) * FINE, h - (y - foot) * FINE)
    lower, upper = (lambda s, e=e: np.interp(s, e[:, 0], e[:, 1]) for e in (low, top))
    middle = (low[:, 1] + top[:, 1]) / 2
    slope = np.degrees(np.arctan(np.gradient(middle, low[:, 0])))
    body = Image.new("L", (w, h), 0)
    ImageDraw.Draw(body).polygon([at(*p) for p in low] + [at(*p) for p in top[::-1]], fill=255)
    ink, dye = Image.new("L", (w, h), 0), Image.new("RGB", (w, h), tuple(look["brows"]))
    pen, colour = ImageDraw.Draw(ink), ImageDraw.Draw(dye)
    dark, pale = np.array(look["brows"], dtype=float), np.array(look["pale"], dtype=float)
    # The body of the brow; finer, paler hairs all over it and a little past its edges; a few long dark ones.
    for many, long_, wide_, inks, hue, past in ((360, 1.0, 0.1, (0.5, 0.95), (0.0, 0.8), 0.0), (330, 0.62, 0.07, (0.3, 0.65), (0.4, 1.0), 0.09), (54, 1.12, 0.11, (0.8, 1.0), (0.0, 0.3), -0.06)):
        for _ in range(many):
            t = rng.random()
            t = t if rng.random() < np.interp(t, [0, 0.1, 0.26, 0.8, 1], [0.34, 0.6, 1, 1, 0.7]) else rng.uniform(0.2, 0.9)
            s = start + (end - start) * t
            high = rng.uniform(-past, 1 + past * 0.4) if rng.random() < 0.8 else rng.uniform(-past, 0.45)  # 0 at the lower edge, 1 at the upper
            y = lower(s) + (upper(s) - lower(s)) * high * np.interp(t, [0, 0.12, 1], [0.7, 0.84, 0.86])
            # They stand up beside her nose; farther out the lower ones climb and the upper ones bow down to meet them.
            lies = np.interp(t, [0, 0.07, 0.2, 0.42, 0.7, 1], [86, 74, 48, 30, 12, 2]) - high * np.interp(t, [0, 0.07, 0.2, 0.42, 0.7, 1], [2, 10, 26, 32, 24, 6])
            lies += np.interp(s, low[:, 0], slope) * smooth(t, 0.05, 0.3) + rng.normal(0, 7)
            long = long_ * np.interp(t, [0, 0.1, 0.35, 0.8, 1], [4.6, 5.6, 7.4, 6.6, 4.6]) * rng.uniform(0.55, 1.12)
            bend, wide = rng.uniform(-22, 4) * smooth(t, 0.04, 0.2), wide_ * rng.uniform(0.75, 1.3)
            much, own = 255 * look["ink"] * rng.uniform(*inks) * np.interp(t, [0, 0.12, 0.3], [0.72, 0.9, 1]), dark + (pale - dark) * rng.uniform(*hue)
            steps = 12
            for k in range(steps):
                a, f = np.radians(lies + bend * k / steps), (k + 0.5) / steps
                s1, y1 = s + np.cos(a) * long / steps, y + np.sin(a) * long / steps
                line = [at(s, y), at(s1, y1)]
                thick = max(1, int(round(wide * FINE * (1 - 0.72 * f ** 1.4))))
                pen.line(line, fill=int(min(much, 250) * min(1, 0.4 + 2.5 * f) * (1 - 0.7 * smooth(f, 0.5, 1.0))), width=thick)  # soft where it leaves the skin, and fine at its end
                colour.line(line, fill=tuple(int(c) for c in own), width=thick + 3)
                s, y = s1, y1
    half = (w // 2, h // 2)
    ink, dye = (np.asarray(p.resize(half, Image.LANCZOS), dtype=np.float32) for p in (ink, dye))
    # The skin between them is darker for all the roots in it: softly at the edges, and hardly where the brow begins.
    from build_heroine import soften
    under = soften(np.asarray(body.resize(half, Image.BOX), dtype=np.float32) / 255, FINE / 2 * 0.95)
    under *= np.interp(np.arange(half[0]) / FINE * 2 + left, [start - 1, start + 3, start + 11, end - 8, end + 1], [0.05, 0.3, 1, 1, 0.55])[None]
    picture = np.concatenate([dye, ink[..., None], under[..., None] * 255], axis=-1)
    return lambda x, y: read(picture, np.column_stack([(bow(x) - left) * FINE / 2, half[1] - (y - foot) * FINE / 2]))


def lid_edge(hero, front):
    """The edge of her upper lids as it runs from the inner corner outwards: sideways, height, forwards."""
    line = hero.proxy("proxies/eyelashes_eyelashes01.pack")["pos"][front] * 1000 - [0, 1400, 0]
    line[:, 0] = np.abs(line[:, 0])
    return line[np.argsort(line[:, 0])]


def paint(hero, look, rng, box, front):
    """Her bare face with lids and brows, evenly spread; the rest of her head has the plain colour of her skin. `box`: where her head sits in the picture of her whole body."""
    b = hero.body
    skin = np.broadcast_to(np.array(BASE, dtype=np.float32) * look["tone"], (SIZE, SIZE, 3)).copy()
    left, right, top, bottom = box
    at = np.column_stack([(b.uvs[:, 0] - left) / (right - left), (bottom - b.uvs[:, 1]) / (bottom - top)])[b.face_uvs]
    u0, u1, v0, v1 = (int(f * SIZE) for f in FRONT)
    here = ((at > -0.01) & (at < 1.01)).all(axis=(1, 2)) & (b.share("head")[b.faces] > 0.5).all(axis=1)
    laid, got = lay(at[here] * SIZE - [u0, v0], b.faces[here], b.pos, (u1 - u0, v1 - v0))
    part = skin[v0:v1, u0:u1]
    p = laid[got].astype(np.float64) * 1000 - [0, 1400, 0]
    side, x, y, z = p[:, 0], np.abs(p[:, 0]), p[:, 1], p[:, 2]
    own = part[got].astype(np.float64)
    for (mx, my), (wx, wy), much in ZONES:
        k = np.exp(-((x - mx) / wx) ** 2 - ((y - my) / wy) ** 2) * smooth(z, 40, 80)
        own *= 1 + k[:, None] * (np.array(much) - 1)
    # Her lids: a cool, quiet band along their edge, the fold above it, a soft dark line where the lashes grow, none of it beside her nose, dusk towards the temples.
    edge = lid_edge(hero, front)
    near = np.flatnonzero((x > 10) & (x < 60) & (y > 98) & (y < 134) & (z > 85))
    q, lid = p[near], np.ones((len(near), 3))
    qx, qy, high = x[near], y[near], np.interp(x[near], edge[:, 0], edge[:, 1])
    fold = np.interp(qx, *np.transpose(curve(FOLD)))
    inner, outer = edge[0, 0], edge[-1, 0]
    band = smooth(qy - high, -0.4, 0.8) * smooth(fold - qy, -0.4, 0.8) * smooth(qx, 14, 22) * smooth(qx, 50, 42)
    lid *= 1 + band[:, None] * (np.array([0.78, 0.835, 0.885]) - 1) * look["band"]
    above = smooth(qy - fold, 0.2, 2.2) * smooth(qy, 133, 127) * smooth(qx, 15, 23) * smooth(qx, 50, 40)
    lid *= 1 + above[:, None] * (np.array([1.06, 1.085, 1.095]) - 1)
    line = np.exp(-((qy - fold) / 0.5) ** 2) * smooth(qx, 15.5, 21) * smooth(qx, 46, 38) * look["crease"]
    lid *= 1 - line[:, None] * [0.2, 0.26, 0.26]
    far, along = beside(np.column_stack([np.abs(q[:, 0]), q[:, 1], q[:, 2]]), np.stack([np.interp(np.linspace(0, 1, 60), np.linspace(0, 1, len(edge)), c) for c in edge.T], axis=1))
    dusk = np.exp(-((qx - outer + 1.5) / 6.5) ** 2 - ((qy - np.interp(outer - 2, edge[:, 0], edge[:, 1]) - 1.6 - 0.35 * (qx - outer)) / 3.2) ** 2) * smooth(qy - high, -1.2, 0.4) * look["dusk"]
    lid *= 1 - dusk[:, None] * [0.36, 0.45, 0.48]
    soft = np.exp(-(far / (2.0 + 1.6 * along)) ** 2) * smooth(along, 0.05, 0.6) * smooth(qy - high, -0.8, 0.3) * look["dusk"]
    lid *= 1 - soft[:, None] * [0.4, 0.48, 0.5]
    line = (1 - smooth(far, 0.3 + 0.5 * along, 1.0 + 1.7 * along)) * (0.05 + 0.95 * smooth(along, 0.12, 0.66)) * look["line"]
    own[near] = own[near] * lid * (1 - line[:, None]) + np.array([70.0, 47, 40]) * line[:, None]
    # The rim below: a little darker where the lower lashes grow, and rosy in the corner beside her nose.
    below = np.interp(qx, *np.transpose(curve(RIM_BELOW))) - qy
    smudge = np.exp(-((below - 0.7) / np.where(below < 0.7, 0.9, 1.7)) ** 2) * smooth(qx, 17, 34) * smooth(qx, 49, 43)
    own[near] *= 1 - smudge[:, None] * [0.2, 0.25, 0.25]
    k = np.exp(-(((qx - inner + 0.5) / 2.6) ** 2) - ((qy - edge[0, 1] + 0.5) / 2.2) ** 2)[:, None] * 0.4
    own[near] = own[near] * (1 - k) + np.array([198.0, 132, 120]) * k
    # Her brows. The right one lies a trifle higher.
    for sign in (1, -1):
        hers = np.flatnonzero((side * sign > 0) & (x > 5) & (x < 55) & (y > 118) & (y < 144) & (z > 70))
        got_ = brow(rng, look)(x[hers], y[hers] - (0.5 if sign < 0 else -0.1))
        under, ink = got_[:, 4:5] / 255 * look["under"], got_[:, 3:4] / 255
        own[hers] = own[hers] * (1 - under * [0.45, 0.465, 0.455]) * (1 - ink) + got_[:, :3] * ink
    part[got] = own
    return np.clip(skin, 0, 255)
