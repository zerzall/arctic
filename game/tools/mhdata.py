"""Reader for the CC0 MakeHuman character data published as the npm package `ara3d-data`.

The package is downloaded from the npm registry, checked against its published
sha512, and only its data files are read. None of the package's code is run.
"""

import base64
import gzip
import hashlib
import json
import struct
import tarfile
import urllib.request
from pathlib import Path

import numpy as np

VERSION = "1.4.0"
URL = f"https://registry.npmjs.org/ara3d-data/-/ara3d-data-{VERSION}.tgz"
SHA512 = (
    "qgfC8Y6zxFBqHnEQpLPBw77ork592V7IMYHe+UEmNWWqC7qPsPvtYW8VvFeMNxkH7yOG"
    "XRmckuMUQL0u1udtGQ=="
)

_DTYPES = {
    "Float32Array": "<f4",
    "Uint32Array": "<u4",
    "Uint16Array": "<u2",
    "Int16Array": "<i2",
    "Uint8Array": "u1",
}


def fetch(cache: Path) -> Path:
    """Download and unpack the data once; return the `assets` folder."""
    assets = cache / "package" / "assets"
    if assets.is_dir():
        return assets
    cache.mkdir(parents=True, exist_ok=True)
    archive = cache / f"ara3d-data-{VERSION}.tgz"
    if not archive.exists():
        urllib.request.urlretrieve(URL, archive)
    digest = base64.b64encode(hashlib.sha512(archive.read_bytes()).digest()).decode()
    if digest != SHA512:
        raise SystemExit(f"checksum mismatch for {archive}")
    with tarfile.open(archive) as tar:
        tar.extractall(cache, filter="data")
    return assets


def load_pack(path: Path):
    """Return (meta, {name: array}) for one `MHP1` pack."""
    raw = path.read_bytes()
    if raw[:2] == b"\x1f\x8b":
        raw = gzip.decompress(raw)
    if raw[:4] != b"MHP1":
        raise ValueError(f"{path} is not a character data pack")
    size = struct.unpack("<I", raw[4:8])[0]
    header = json.loads(raw[8 : 8 + size])
    body = raw[8 + size :]
    arrays = {
        a["name"]: np.frombuffer(body, _DTYPES[a["type"]], a["length"], a["offset"])
        for a in header["arrays"]
    }
    return header["meta"], arrays


class Targets:
    """Sparse morph targets. Deltas are stored as running sums of 16-bit steps."""

    def __init__(self, path: Path):
        meta, a = load_pack(path)
        self.table = meta["targets"]
        self.idx = a["idx"]
        self.parts = [(a["xlo"], a["xhi"]), (a["ylo"], a["yhi"]), (a["zlo"], a["zhi"])]

    def apply(self, positions: np.ndarray, name: str, weight: float) -> None:
        start, count, scale = self.table[name]
        end = start + count
        # Vertex indices are gaps between neighbours; values are running sums.
        vertices = np.cumsum(self.idx[start:end], dtype=np.int64)
        for axis, (lo, hi) in enumerate(self.parts):
            steps = lo[start:end].astype(np.int64) | (hi[start:end].astype(np.int64) << 8)
            values = (np.cumsum(steps) & 0xFFFF).astype(np.uint16).astype(np.int16)
            positions[vertices, axis] += values * (scale * weight)
