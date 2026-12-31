"""Makes the phone's own, smaller copies of every picture: assets/phone/ mirrors assets/.
Shapes are left exactly as they are; only the pictures get fewer dots, for a phone's page may hold little memory.
    python3 game/tools/phone_assets.py            (after anything in assets/ has changed)
"""
import io, json, os, struct
from concurrent.futures import ProcessPoolExecutor
from PIL import Image

HERE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'assets')
HER = dict(face=2048, hair=1536, arm=1536, neck=1024, shoe=1024, eyes=1024, lashes=1024)
FRIEND = dict(face=1536, hair=1024, arm=1024)


def most(path, name):
    """The longest side a picture may have."""
    if path in ('heroine.glb', 'liv.glb'): return HER.get(name, 512)
    if path in ('aurelia.glb', 'elio.glb'): return FRIEND.get(name, 512)
    if path.startswith('people/'): return 512
    if path.startswith('models/'): return 512 if '_diff' in name else 256
    return 1024 if not name.endswith('_n') or name == 'leaves_n' else 512


def smaller(data, side):
    im = Image.open(io.BytesIO(data))
    if max(im.size) <= side: return data
    k = side / max(im.size)
    im = im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS)
    out = io.BytesIO()
    im.save(out, 'WEBP', quality=88, method=6, exact=True)
    return out.getvalue()


def model(data, path):
    n = struct.unpack('<I', data[12:16])[0]
    j, start = json.loads(data[20:20 + n]), 28 + n
    pictures = {im['bufferView']: im.get('name', '') for im in j.get('images', [])}
    views, out = j['bufferViews'], bytearray()
    # Packed views name their bytes in the extension; `buffer` itself is only a stand-in there.
    for i, v in enumerate(views):
        packed = v.get('extensions', {}).get('EXT_meshopt_compression')
        where = packed or v
        if where['buffer'] != 0: continue
        o = where.get('byteOffset', 0)
        part = data[start + o:start + o + where['byteLength']]
        if i in pictures:
            was, part = part, smaller(part, most(path, pictures[i]))
            if part is not was: j['images'][[im['bufferView'] for im in j['images']].index(i)]['mimeType'] = 'image/webp'
        while len(out) % 16: out.append(0)
        where['byteOffset'], where['byteLength'] = len(out), len(part)
        out += part
    while len(out) % 4: out.append(0)
    j['buffers'][0]['byteLength'] = len(out)
    text = json.dumps(j, separators=(',', ':')).encode()
    text += b' ' * (-len(text) % 4)
    return struct.pack('<4sIIII', b'glTF', 2, 28 + len(text) + len(out), len(text), 0x4E4F534A) + text + struct.pack('<II', len(out), 0x004E4942) + bytes(out)


def make(path):
    data = open(os.path.join(HERE, path), 'rb').read()
    name = os.path.splitext(os.path.basename(path))[0]
    new = model(data, path) if path.endswith('.glb') else smaller(data, most(path, name))
    to = os.path.join(HERE, 'phone', path)
    os.makedirs(os.path.dirname(to), exist_ok=True)
    open(to, 'wb').write(new)
    return len(data), len(new)


if __name__ == '__main__':
    todo = ['heroine.glb', 'aurelia.glb', 'elio.glb', 'liv.glb'] + [f'{d}/{f}' for d in ('models', 'people', 'textures') for f in sorted(os.listdir(os.path.join(HERE, d)))]
    with ProcessPoolExecutor() as pool: done = list(pool.map(make, todo))
    print(len(todo), 'files', *(round(sum(d[k] for d in done) / 1e6, 1) for k in (0, 1)), 'MB')
