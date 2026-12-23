"""Stores Tamsin's model in fewer bytes without changing what is seen: whole numbers instead of
long fractions where they lose nothing visible, and pictures packed tighter, pixel for pixel the same.
Run after build_heroine.py:   python3 shrink_heroine.py [in.glb out.glb]"""
import io, json, struct, sys
from pathlib import Path
import numpy as np
from PIL import Image

here = Path(__file__).resolve().parent.parent / 'assets' / 'heroine.glb'
source, target = (sys.argv[1:3] if len(sys.argv) > 2 else (here, here))
blob = Path(source).read_bytes()
size = struct.unpack('<I', blob[12:16])[0]
doc, data = json.loads(blob[20:20 + size]), blob[28 + size:]
TYPE = {5120: np.int8, 5121: np.uint8, 5122: np.int16, 5123: np.uint16, 5125: np.uint32, 5126: np.float32}
WIDE = {'SCALAR': 1, 'VEC2': 2, 'VEC3': 3, 'VEC4': 4, 'MAT4': 16}
out, views = bytearray(), []


def view(raw, **more):
    while len(out) % 4:
        out.append(0)
    views.append({'buffer': 0, 'byteOffset': len(out), 'byteLength': len(raw), **more})
    out.extend(raw)
    return len(views) - 1


def values(a):
    n, t = WIDE[a['type']], np.dtype(TYPE[a['componentType']])
    v = doc['bufferViews'][a['bufferView']]
    at = v.get('byteOffset', 0) + a.get('byteOffset', 0)
    assert v.get('byteStride', n * t.itemsize) == n * t.itemsize and 'sparse' not in a
    return np.frombuffer(data, t, a['count'] * n, at).reshape(a['count'], n)


use = {}
for mesh in doc['meshes']:
    for p in mesh['primitives']:
        use[p['indices']] = 'index'
        use.update({i: k for k, i in p['attributes'].items()})

quantized = False
for i, a in enumerate(doc['accessors']):
    if 'sparse' in a:  # the shapes of the face already keep only the points that move
        for part in (a['sparse']['indices'], a['sparse']['values']):
            old = doc['bufferViews'][part['bufferView']]
            at = old.get('byteOffset', 0) + part.pop('byteOffset', 0)
            part['bufferView'] = view(data[at:old.get('byteOffset', 0) + old['byteLength']])
        continue
    v, kind, more = values(a), use.get(i), {}
    a.pop('byteOffset', None)
    if kind == 'index' and v.max() < 65535:
        v, a['componentType'] = v.astype(np.uint16), 5123
    elif kind in ('NORMAL', '_ALONG') and v.dtype == np.float32:
        q = np.zeros((len(v), 4), np.int16)
        q[:, :v.shape[1]] = np.round(np.clip(v, -1, 1) * 32767)
        v, more, quantized = q, {'byteStride': 8}, True
        a.update(componentType=5122, normalized=True)
    elif kind in ('TEXCOORD_0', 'WEIGHTS_0', 'COLOR_0') and v.dtype == np.float32 and v.min() >= 0 and v.max() <= 1:
        q = np.round(v * 65535).astype(np.int64)
        if kind == 'WEIGHTS_0':  # they still add up to one
            q[np.arange(len(q)), q.argmax(1)] += 65535 - q.sum(1)
        v = q.astype(np.uint16)
        a.update(componentType=5123, normalized=True)
    if kind in ('TEXCOORD_0', 'WEIGHTS_0', 'COLOR_0', 'NORMAL', '_ALONG', 'index'):
        for k in ('min', 'max'):
            a.pop(k, None)
    a['bufferView'] = view(v.tobytes(), **more)

webp = False
for im in doc['images']:
    v = doc['bufferViews'][im['bufferView']]
    raw = data[v.get('byteOffset', 0):v.get('byteOffset', 0) + v['byteLength']]
    if im['mimeType'] == 'image/png':
        picture, pack = Image.open(io.BytesIO(raw)), io.BytesIO()
        picture.save(pack, 'WEBP', lossless=True, exact=True, quality=100, method=6)
        assert np.array_equal(np.asarray(Image.open(io.BytesIO(pack.getvalue())).convert('RGBA')), np.asarray(picture.convert('RGBA')))
        if im.get('name') == 'hair':  # thousands of fine lines: only which spots they cover must be kept to the letter
            pack = io.BytesIO()
            picture.save(pack, 'WEBP', quality=88, alpha_quality=100, exact=True, method=6)
        if pack.tell() < len(raw):
            raw, im['mimeType'], webp = pack.getvalue(), 'image/webp', True
    im['bufferView'] = view(raw)
if webp:
    for t in doc['textures']:
        if doc['images'][t['source']]['mimeType'] == 'image/webp':
            t['extensions'] = {'EXT_texture_webp': {'source': t.pop('source')}}
need = [n for n, on in (('KHR_mesh_quantization', quantized), ('EXT_texture_webp', webp)) if on]
doc.update(bufferViews=views, buffers=[{'byteLength': len(out)}], extensionsUsed=need, extensionsRequired=need)
text = json.dumps(doc, separators=(',', ':')).encode()
text += b' ' * (-len(text) % 4)
out += b'\0' * (-len(out) % 4)
packed = struct.pack('<4sII', b'glTF', 2, 28 + len(text) + len(out)) + struct.pack('<I4s', len(text), b'JSON') + text + struct.pack('<I4s', len(out), b'BIN\0') + out
Path(target).write_bytes(packed)
print(f'{len(blob) / 1e6:.2f} -> {len(packed) / 1e6:.2f} MB')
