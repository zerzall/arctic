"""Cuts the mosque's inscription, "In the name of God, the Most Gracious, the Most Merciful": takes the whole phrase as a scribe drew it
for the typeface Scheherazade New (one sign, U+FDFD) and writes its outlines to js/letters.js.

  uv run --with uharfbuzz --with skia-pathops python tools/letters.py WORK js/letters.js
WORK holds the unpacked npm package @expo-google-fonts/scheherazade-new (SIL Open Font License).
"""
import glob, sys
import pathops
import uharfbuzz as hb

WORK, OUT = sys.argv[1:3]
find = lambda p: glob.glob(f"{WORK}/{p}")[0]
FONT = {"name": find("*scheherazade-new*/package/700Bold/ScheherazadeNew_700Bold.ttf")}

def cut(text, font):
    """[(first letter's x, last x, contours)] for every word, right to left as they are read; a thousand units to the em."""
    face = hb.Face(hb.Blob.from_file_path(FONT[font]))
    f, b = hb.Font(face), hb.Buffer()
    b.add_str(text)
    b.guess_segment_properties()
    hb.shape(f, b, {})
    k, x, words = 1000 / face.upem, 0, {}
    for info, pos in zip(b.glyph_infos, b.glyph_positions):
        if info.codepoint == 0:
            sys.exit(f"no sign for U+{ord(text[info.cluster]):04X} in {text}")
        word = text[:info.cluster].count(" ")
        pen = words.setdefault(word, pathops.Path()).getPen()
        ox, oy = x + pos.x_offset, pos.y_offset
        P = lambda *q: [((ox + a) * k, (oy + c) * k) for a, c in zip(q[::2], q[1::2])]
        d = hb.DrawFuncs()
        d.set_move_to_func(lambda a, c, u, v=None: pen.moveTo(*P(a, c)))
        d.set_line_to_func(lambda a, c, u, v=None: pen.lineTo(*P(a, c)))
        d.set_quadratic_to_func(lambda a, c, e, g, u, v=None: pen.qCurveTo(*P(a, c, e, g)))
        d.set_cubic_to_func(lambda a, c, e, g, m, n, u, v=None: pen.curveTo(*P(a, c, e, g, m, n)))
        d.set_close_path_func(lambda u, v=None: pen.closePath())
        if text[info.cluster] != " ":
            f.draw_glyph(info.codepoint, d)
        x += pos.x_advance
    out = []
    for w in sorted(words):
        path = words[w]
        path.simplify(fix_winding=True, keep_starting_points=False)
        path.convertConicsToQuads()
        out.append(path)
    return out

def lines(path, fine=2.4):
    """Its outlines as chains of points, outer ones anticlockwise with their holes behind them."""
    loops, now = [], None
    for verb, pts in path.segments:
        if verb == "moveTo":
            now = [pts[0]]; loops.append(now)
        elif verb == "lineTo":
            now.append(pts[0])
        elif verb == "qCurveTo":
            on = []
            for i, q in enumerate(pts[:-1]):
                on.append((q, pts[-1] if i == len(pts) - 2 else ((q[0] + pts[i + 1][0]) / 2, (q[1] + pts[i + 1][1]) / 2)))
            for q, e in on:
                a = now[-1]
                bend = abs((q[0] - a[0]) * (e[1] - a[1]) - (q[1] - a[1]) * (e[0] - a[0])) / (max(1, ((e[0] - a[0]) ** 2 + (e[1] - a[1]) ** 2) ** 0.5)) / 2
                n = max(1, min(7, round((bend / fine) ** 0.5 + 0.35)))
                now += [tuple((1 - t) ** 2 * a[m] + 2 * (1 - t) * t * q[m] + t * t * e[m] for m in (0, 1)) for t in (i / n for i in range(1, n + 1))]
        elif verb == "curveTo":
            a, (b, c, e) = now[-1], pts
            now += [tuple((1 - t) ** 3 * a[m] + 3 * (1 - t) ** 2 * t * b[m] + 3 * (1 - t) * t * t * c[m] + t ** 3 * e[m] for m in (0, 1)) for t in (i / 6 for i in range(1, 7))]
    tidy = []
    for loop in loops:
        q = []
        for p in loop:
            p = (round(p[0]), round(p[1]))
            if not q or abs(p[0] - q[-1][0]) + abs(p[1] - q[-1][1]) > 3:
                q.append(p)
        while len(q) > 2 and abs(q[0][0] - q[-1][0]) + abs(q[0][1] - q[-1][1]) <= 3:
            q.pop()
        area = sum(q[i - 1][0] * q[i][1] - q[i][0] * q[i - 1][1] for i in range(len(q))) / 2
        if len(q) > 2 and abs(area) > 60:
            tidy.append((area, q))
    inside = lambda p, q: sum((a[1] > p[1]) != (b[1] > p[1]) and p[0] < (b[0] - a[0]) * (p[1] - a[1]) / (b[1] - a[1]) + a[0] for a, b in zip(q, q[1:] + q[:1])) % 2
    outer = [[q if a > 0 else q[::-1]] for a, q in sorted(tidy, key=lambda o: -abs(o[0])) if sum(inside(q[0], r) for _, r in tidy if r is not q) % 2 == 0]
    for a, q in tidy:
        holders = [o for o in outer if o[0][0] is not q[0] and inside(q[0], o[0]) and set(map(tuple, o[0])) != set(q)]
        if sum(inside(q[0], r) for _, r in tidy if r is not q) % 2:
            min(holders, key=lambda o: abs(sum(o[0][i - 1][0] * o[0][i][1] - o[0][i][0] * o[0][i - 1][1] for i in range(len(o[0]))))).append(q if a < 0 else q[::-1])
    return outer

def pack(shapes):
    """Shapes split by `;`, contours by `,`: each a start and then the steps from point to point."""
    line = lambda q: " ".join(f"{a} {b}" for a, b in [q[0]] + [(q[i][0] - q[i - 1][0], q[i][1] - q[i - 1][1]) for i in range(1, len(q))]).replace(" -", "-")
    return ";".join(",".join(map(line, s)) for s in shapes)

rows, points = [], 0
for key, text in [("name", "\ufdfd")]:
    words = []
    for path in cut(text, "name"):
        shapes = lines(path)
        points += sum(len(q) for s in shapes for q in s)
        words.append(pack(shapes))
    rows.append(f"  {key}: {words},")
    print(f"{key:10} {len(words):3} words  {text}")
open(OUT, "w").write("// Made by tools/letters.py: the outlines of the mosque's inscription, word by word in the order they are read, a thousand units to the em.\n"
                     "// Do not edit by hand. How they are set and cut in relief is in calligraphy.js.\nexport const LETTERS = {\n" + "\n".join(rows) + "\n};\n")
print(points, "points")
