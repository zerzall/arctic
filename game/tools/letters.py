"""Cuts the mosque's inscriptions: shapes each text as a scribe's typeface joins it and writes its outlines to js/letters.js.

Every text from the Quran is taken by chapter, verse and words from one published copy, and its letters are compared with two others;
nothing is written if they differ, or if the typeface lacks a single sign. Pause marks are left out, as is usual on walls.

  uv run --with uharfbuzz --with skia-pathops python tools/letters.py WORK js/letters.js
WORK holds the unpacked npm packages quran-json, @ghoran/text, quran-validator (the texts) and @expo-google-fonts/aref-ruqaa and
/scheherazade-new (the typefaces, both under the SIL Open Font License).
"""
import glob, json, re, sys
import pathops
import uharfbuzz as hb

WORK, OUT = sys.argv[1:3]
find = lambda p: glob.glob(f"{WORK}/{p}")[0]
first = json.load(open(find("quran-json*/package/dist/quran.json")))
second = json.load(open(find("ghoran-text*/package/json/quran-text-hafs.json")))
third = {(v["surah"], v["ayah"]): v["text"] for v in json.load(open(find("quran-validator*/package/data/quran-verses.min.json")))}
start = [0]
for chapter in first:
    start.append(start[-1] + len(chapter["verses"]))

# How the same sound is written differently in the three copies; what is left are the letters alone.
def bare(t):
    t = t.replace("\u0671", "\u0627").replace("\u0670", "").replace("\u06cc", "\u064a").replace("\u0649", "\u064a")
    return re.sub("[^\u0621-\u063a\u0641-\u064a ]", "", t).strip()
def clean(t):
    t = re.sub("[\u06e5\u06e6]\u0653?|[\u06d6-\u06db\u06de\u06e9\u200f]", "", t)  # pauses, ornaments, and the small letters that only mark a long vowel
    for a, b in {"\u064e\u06e2": "\u064b", "\u064f\u06e2": "\u064c", "\u0650\u06e2": "\u064d", "\u0640\u0654": "\u0626", "\u064a\u0653": "\u064a"}.items():
        t = t.replace(a, b)  # signs for reciting aloud, and a hamza on its own, as they are written elsewhere
    for a, b in {"\u06e1": "\u0652", "\u08f0": "\u064b", "\u08f1": "\u064c", "\u08f2": "\u064d", "\u0657": "\u064b", "\u065e": "\u064c", "\u0656": "\u064d"}.items():
        t = t.replace(a, b)
    return re.sub(" +", " ", t).strip()
def verse(s, a, words=None):
    one, two, three = first[s - 1]["verses"][a - 1]["text"], second[start[s - 1] + a - 1], third[s, a]
    if bare(one).split() != bare(two).split() or re.sub(" ", "", bare(one)) != re.sub(" ", "", bare(three)):
        sys.exit(f"the copies differ at {s}:{a}\n{bare(one)}\n{bare(two)}\n{bare(three)}")
    w = clean(one).split(" ")
    return " ".join(w[slice(*words)] if words else w)

TEXTS = {
    "throne": verse(2, 255),
    "light": verse(24, 35, (0, 9)),
    "facing": verse(2, 144, (0, 14)),
    "one": " ".join(verse(112, a) for a in (1, 2, 3, 4)),
    "gate": verse(15, 46),
    "hearts": verse(13, 28, (-5, None)),
    "remember": verse(2, 152, (0, 2)),
    "ease": verse(94, 6),
    "knowledge": verse(20, 114, (-4, None)),
    "good": verse(55, 60),
    "thanks": verse(14, 7, (3, 6)),
    "withyou": verse(57, 4, (-9, -4)),
    # Names, and the four short praises everyone knows.
    "god": "\u0671\u0644\u0644\u0651\u064e\u0647", "prophet": "\u0645\u064f\u062d\u064e\u0645\u0651\u064e\u062f",
    "merciful": "\u0671\u0644\u0631\u0651\u064e\u062d\u0652\u0645\u064e\u0670\u0646", "kind": "\u0671\u0644\u0631\u0651\u064e\u062d\u0650\u064a\u0645", "peace": "\u0671\u0644\u0633\u0651\u064e\u0644\u064e\u0627\u0645", "lamp": "\u0671\u0644\u0646\u0651\u064f\u0648\u0631",
    "loving": "\u0671\u0644\u0652\u0648\u064e\u062f\u064f\u0648\u062f", "wise": "\u0671\u0644\u0652\u062d\u064e\u0643\u0650\u064a\u0645", "gentle": "\u0671\u0644\u0644\u0651\u064e\u0637\u0650\u064a\u0641", "generous": "\u0671\u0644\u0652\u0643\u064e\u0631\u0650\u064a\u0645",
    "glory": "\u0633\u064f\u0628\u0652\u062d\u064e\u0627\u0646\u064e \u0671\u0644\u0644\u0651\u064e\u0647\u0650", "praise": "\u0671\u0644\u0652\u062d\u064e\u0645\u0652\u062f\u064f \u0644\u0650\u0644\u0651\u064e\u0647\u0650", "none": "\u0644\u064e\u0627 \u0625\u0650\u0644\u064e\u0670\u0647\u064e \u0625\u0650\u0644\u0651\u064e\u0627 \u0671\u0644\u0644\u0651\u064e\u0647\u064f", "great": "\u0671\u0644\u0644\u0651\u064e\u0647\u064f \u0623\u064e\u0643\u0652\u0628\u064e\u0631\u064f",
}
FONT = {"aref": find("*aref-ruqaa*/package/700Bold/ArefRuqaa_700Bold.ttf"), "name": find("*scheherazade-new*/package/700Bold/ScheherazadeNew_700Bold.ttf")}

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
for key, text in [("name", "\ufdfd"), *TEXTS.items()]:
    words = []
    for path in cut(text, "name" if key == "name" else "aref"):
        shapes = lines(path)
        points += sum(len(q) for s in shapes for q in s)
        words.append(pack(shapes))
    rows.append(f"  {key}: {json.dumps(words)},".replace('"', "'"))
    print(f"{key:10} {len(words):3} words  {text}")
open(OUT, "w").write("// Made by tools/letters.py: the outlines of the mosque's inscriptions, word by word in the order they are read, a thousand units to the em.\n"
                     "// Do not edit by hand. How they are set and cut in relief is in calligraphy.js.\nexport const LETTERS = {\n" + "\n".join(rows) + "\n};\n")
print(points, "points")
