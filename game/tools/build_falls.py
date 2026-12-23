"""Draws falling water for the waterfalls: assets/textures/falls.webp, a curtain that repeats both ways, and spray.webp, single
bursts and puffs; foam.webp, what floats on the pool. Nothing is photographed: water that falls breaks into clumps with a heavy, rounded front below and a
torn veil behind, and these pictures are painted from thousands of such clumps, big to tiny, the near ones over the far ones.
Red: how much water there is. Green: how light it is. Blue: loose drops.      python3 build_falls.py [folder]"""
import sys
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter, map_coordinates
from scipy.spatial import cKDTree

rng = np.random.default_rng(39)


def smooth(a, b, x):
    t = np.clip((x - a) / (b - a), 0, 1)
    return t * t * (3 - 2 * t)


def cloth(h, w, cells_y, cells_x):
    """Soft noise, 0 to 1, of so many cells each way."""
    g = rng.random((int(cells_y) + 4, int(cells_x) + 4))
    y, x = np.meshgrid(np.linspace(1, cells_y + 1, h), np.linspace(1, cells_x + 1, w), indexing='ij')
    return np.clip(map_coordinates(g, [y, x], order=3), 0, 1)


def clump(L, B, torn=1.0):
    """One clump: its cover and its light. Below the heavy front, above the veil it trails."""
    h, w = int(L * 1.05) + 3, int(B * 2.5) + 3
    y, x = np.mgrid[0:h, 0:w].astype(float)
    u = (h - 1.5 - y) / L
    lean, bend, phase = rng.normal(0, .16), rng.normal(0, .13), rng.random() * 6.3
    q = (x - w / 2) / B - lean * u - bend * np.sin(u * 5 + phase) * u
    v = np.clip(u, 0, 1)
    wide = (np.sqrt(v) * (1.05 - .35 * v) + .015) * .92
    t = q / wide
    fan = map_coordinates(rng.random((9, 46)), [np.clip(v * 2.6 + 2, 0, 8), np.clip((t * .5 + .5) * 20 + 10 + np.sin(v * 7 + phase) * .6, 0, 45)], order=3)
    hair = map_coordinates(rng.random((14, 120)), [np.clip(v * 7 + 2, 0, 13), np.clip((t * .5 + .5) * 64 + 20, 0, 119)], order=3)
    strand = np.clip(fan * .62 + hair * .42, 0, 1.1)
    body = np.clip(1 - np.abs(t) ** 2.2, 0, 1) ** .8
    a = body * smooth(0, .035, u) * np.clip(1 - v, 0, 1) ** 1.25 * smooth(.16 * torn + .3 * v * torn, .7, strand + .22 * (1 - v))
    s = .56 + .4 * np.exp(-v * 2.4) + .34 * (strand - .5) - .17 * t
    return np.clip(a, 0, 1), np.clip(s, 0, 1)


def paint(D, S, cy, cx, a, s, wrap=True):
    """Lay a clump over the picture, its front at (cy, cx)."""
    h, w = a.shape
    ys, xs = np.arange(h) + int(cy) - h, np.arange(w) + int(cx) - w // 2
    if wrap:
        at = np.ix_(ys % D.shape[0], xs % D.shape[1])
        if h > D.shape[0] or w > D.shape[1]:
            raise ValueError('too big')
    else:
        ky, kx = (ys >= 0) & (ys < D.shape[0]), (xs >= 0) & (xs < D.shape[1])
        at, a, s = np.ix_(ys[ky], xs[kx]), a[np.ix_(ky, kx)], s[np.ix_(ky, kx)]
    S[at] = S[at] * (1 - a) + s * a
    D[at] = 1 - (1 - D[at]) * (1 - a)


def drops(P, n, where=None, long=(1.5, 6), wrap=True):
    H, W = P.shape
    for _ in range(n):
        y, x = rng.integers(H), rng.integers(W)
        if where is not None and rng.random() > where[y, x]:
            continue
        r, l = rng.uniform(.55, 1.5) ** 1.3, rng.uniform(*long)
        k, m = int(l) + 3, int(r * 2) + 2
        yy, xx = np.mgrid[-k:k + 1, -m:m + 1]
        a = np.exp(-(xx / r) ** 2 - (yy / l) ** 2) * rng.uniform(.4, 1)
        ys, xs = np.arange(-k, k + 1) + y, np.arange(-m, m + 1) + x
        if wrap:
            at = np.ix_(ys % H, xs % W)
        else:
            if ys[0] < 0 or xs[0] < 0 or ys[-1] >= H or xs[-1] >= W:
                continue
            at = np.ix_(ys, xs)
        P[at] = np.maximum(P[at], a)


def curtain(N=1024):
    D, S = np.zeros((N, N)), np.full((N, N), .3)
    # Far to near, and in each depth all sizes, so that small ones lie behind big ones as well.
    kinds = [(520, 74, 34, .85), (300, 46, 110, .9), (170, 27, 330, .95), (92, 15, 1100, 1.), (48, 8.5, 2700, 1.), (24, 5, 5200, 1.)]
    for depth in range(5):
        batch = [(L * rng.uniform(.7, 1.3), B * rng.uniform(.65, 1.45), f) for L, B, n, f in kinds for _ in range(n // 5)]
        rng.shuffle(batch)
        near = depth / 4
        for L, B, f in batch:
            a, s = clump(L, B)
            paint(D, S, rng.integers(N), rng.integers(N), a * f * rng.uniform(.35, 1), np.clip(s * (.52 + .48 * near) + rng.normal(0, .07), 0, 1))
        if depth < 4:  # what lies behind sinks into shade, except where it is thin
            D *= .86
            S *= .93
    P = np.zeros((N, N))
    edge = np.clip(np.hypot(*np.gradient(gaussian_filter(D, 2, mode='wrap'))) * 22, 0, 1)
    drops(P, 11000, .06 + .94 * edge ** 1.5)
    return D, S, P


def burst(n=256):
    """Water thrown up where it strikes: jets that thin into drops, over a low cloud."""
    D, S, P = np.zeros((n, n)), np.full((n, n), .7), np.zeros((n, n))
    y, x = np.mgrid[0:n, 0:n].astype(float)
    base = np.exp(-(((x - n / 2) / (n * .3)) ** 2 + ((y - n * .72) / (n * .13)) ** 2)) * (.3 + .9 * cloth(n, n, 12, 12))
    D = np.clip(base * .8, 0, 1)
    for _ in range(170):
        a = rng.normal(0, .5)
        v = rng.uniform(.3, 1) * n * .92
        t = np.linspace(0, 1, 90)
        px, py = n / 2 + rng.normal(0, n * .14) + np.sin(a) * v * t * .75, n * .74 - np.cos(a) * v * t * 1.6 + v * t * t * 1.0
        for j in range(90):
            if rng.random() < t[j] * .55:
                continue
            r = rng.uniform(.6, 3.2) * (1.35 - t[j])
            cy, cx = py[j] + rng.normal(0, 1.4 + 3 * t[j]), px[j] + rng.normal(0, 1.2 + 4 * t[j])
            k = int(r * 2.5) + 1
            iy, ix = int(cy), int(cx)
            if iy < k + 2 or ix < k + 2 or iy > n - k - 3 or ix > n - k - 3:
                continue
            yy, xx = np.mgrid[iy - k:iy + k + 1, ix - k:ix + k + 1]
            q = np.exp(-((yy - cy) ** 2 + (xx - cx) ** 2) / (r * r)) * rng.uniform(.1, .55)
            at = np.s_[iy - k:iy + k + 1, ix - k:ix + k + 1]
            D[at] = 1 - (1 - D[at]) * (1 - q)
            P[at] = np.maximum(P[at], q * (t[j] > .5))
    D = gaussian_filter(D, .8) * .7 + gaussian_filter(D, 5) * .5
    S = np.clip(.62 + .3 * smooth(n, n * .3, y) + .2 * (gaussian_filter(D, 3) - gaussian_filter(np.roll(D, 7, 0), 3)), 0, 1)
    rim = smooth(0, 30, np.minimum(np.minimum(x, n - 1 - x), np.minimum(y, n - 1 - y)))
    return D * rim, S, P * rim


def puff(n=256):
    """Spray that hangs in the air: heaped like a cloud, lit from above, frayed at the rim."""
    y, x = np.mgrid[0:n, 0:n].astype(float) / n - .5
    h = np.zeros((n, n))
    for _ in range(46):
        a, d = rng.random() * 6.3, rng.random() ** .7 * .25
        cx, cy, r = np.cos(a) * d, np.sin(a) * d * .85, rng.uniform(.07, .17)
        h = np.maximum(h, np.sqrt(np.clip(1 - ((x - cx) ** 2 + (y - cy) ** 2) / r ** 2, 0, 1)) * r / .17 * (1 - d))
    h = gaussian_filter(h, 5)
    fine = cloth(n, n, 9, 9) * .5 + cloth(n, n, 21, 21) * .3 + cloth(n, n, 46, 46) * .2
    gy, gx = np.gradient(gaussian_filter(h + fine * .5, 3))
    d = np.clip((h * 1.1 + fine * .75 - .42) * 1.25, 0, 1) * smooth(.49, .2, np.hypot(x, y))
    s = np.clip(.62 + gy * 16 + gx * 7 + (fine - .5) * .3 - y * .3, 0, 1)
    return d, s, np.zeros((n, n))


def films(n, count, warp):
    """The skins between bubbles: 1 on a skin, 0 in the middle of a bubble. Repeats both ways."""
    at = rng.random((count, 2))
    keep = np.concatenate([at + (i, j) for i in (-1, 0, 1) for j in (-1, 0, 1)])
    y, x = np.meshgrid(np.arange(n) / n, np.arange(n) / n, indexing='ij')
    d, _ = cKDTree(keep).query(np.stack([y + warp[0], x + warp[1]], -1).reshape(-1, 2), k=2)
    return np.clip(1 - (d[:, 1] - d[:, 0]) * np.sqrt(count) * 1.15, 0, 1).reshape(n, n)


def waves(n, size, power):
    f = gaussian_filter(rng.normal(size=(n, n)), size, mode='wrap')
    return f / f.std() * power


def foam(n=512):
    """Old foam on water, five metres of it. Red: how long each spot lasts as the foam wears thin; green: its light."""
    warp = [waves(n, 26, .014) + waves(n, 9, .004) for _ in 'yx']
    wide, mid, small = films(n, 70, warp), films(n, 420, [w * .6 for w in warp]), films(n, 3200, [w * .4 for w in warp])
    patch_ = np.clip(.5 + waves(n, 34, .2), 0, 1)
    v = wide ** 1.7 * .5 + mid ** 1.8 * .27 + small ** 1.5 * .15 + patch_ * .34
    # As evenly spread as the shader that wears it down expects.
    a, b = (np.clip(1 - np.abs(2 * np.clip(rng.normal(.5, .19, n * n), 0, 1) - 1), 0, 1) for _ in 'ab')
    out = np.empty(n * n)
    out[np.argsort(v, axis=None)] = np.sort(a * a * .62 + b * b * .38)
    out = out.reshape(n, n)
    gy, gx = np.gradient(gaussian_filter(out, 1, mode='wrap'))
    return out, np.clip(.62 + gy * 2.6 + gx * 1.6 + (small - .4) * .22, 0, 1), small


def save(channels, path):
    im = Image.fromarray((np.clip(np.stack(channels, -1), 0, 1) * 255 + .5).astype(np.uint8))
    im.save(path, quality=88, method=6)
    print(path, im.size)


if __name__ == '__main__':
    folder = sys.argv[1] if len(sys.argv) > 1 else '../assets/textures'
    save(curtain(), f'{folder}/falls.webp')
    sheet = [np.zeros((512, 1024)) for _ in range(3)]
    for k in range(4):
        for part, q in zip(sheet, burst()):
            part[:256, k * 256:k * 256 + 256] = q
        for part, q in zip(sheet, puff()):
            part[256:, k * 256:k * 256 + 256] = q
    save(sheet, f'{folder}/spray.webp')
    save(foam(), f'{folder}/foam.webp')
