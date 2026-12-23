"""A small writer for skinned binary glTF: exactly what the heroine needs."""

import json
import struct

import numpy as np

_COMPONENT = {np.dtype("<f4"): 5126, np.dtype("<u4"): 5125, np.dtype("<u2"): 5123, np.dtype("u1"): 5121}
_TYPE = {1: "SCALAR", 2: "VEC2", 3: "VEC3", 4: "VEC4", 16: "MAT4"}


class Glb:
    def __init__(self):
        self.blob = bytearray()
        self.doc = {
            "asset": {"version": "2.0", "generator": "starbough build_heroine.py"},
            "scene": 0,
            "scenes": [{"nodes": []}],
            "nodes": [],
            "meshes": [],
            "materials": [],
            "textures": [],
            "images": [],
            "samplers": [{"magFilter": 9729, "minFilter": 9987, "wrapS": 10497, "wrapT": 10497}],
            "accessors": [],
            "bufferViews": [],
            "skins": [],
        }

    def _view(self, data: bytes, target=None) -> int:
        while len(self.blob) % 4:
            self.blob.append(0)
        view = {"buffer": 0, "byteOffset": len(self.blob), "byteLength": len(data)}
        if target:
            view["target"] = target
        self.blob += data
        self.doc["bufferViews"].append(view)
        return len(self.doc["bufferViews"]) - 1

    def accessor(self, array: np.ndarray, target=None, bounds=False) -> int:
        array = np.ascontiguousarray(array)
        if array.ndim == 1:
            array = array[:, None]
        width = array.shape[1]
        item = {
            "bufferView": self._view(array.tobytes(), target),
            "componentType": _COMPONENT[array.dtype],
            "count": int(array.shape[0]),
            "type": _TYPE[width],
        }
        if bounds:
            item["min"] = array.min(axis=0).tolist()
            item["max"] = array.max(axis=0).tolist()
        self.doc["accessors"].append(item)
        return len(self.doc["accessors"]) - 1

    def _sparse(self, moves: np.ndarray) -> int:
        """An accessor that is zero except where something moves."""
        moved = np.flatnonzero(np.abs(moves).max(axis=1) > 1e-6)
        self.doc["accessors"].append({
            "componentType": 5126, "count": len(moves), "type": "VEC3",
            "min": np.minimum(moves.min(axis=0), 0).tolist(), "max": np.maximum(moves.max(axis=0), 0).tolist(),
            "sparse": {
                "count": len(moved),
                "indices": {"bufferView": self._view(moved.astype("<u4").tobytes()), "componentType": 5125},
                "values": {"bufferView": self._view(moves[moved].astype("<f4").tobytes())},
            },
        })
        return len(self.doc["accessors"]) - 1

    def texture(self, data: bytes, mime: str, name: str) -> int:
        self.doc["images"].append({"bufferView": self._view(data), "mimeType": mime, "name": name})
        self.doc["textures"].append({"sampler": 0, "source": len(self.doc["images"]) - 1})
        return len(self.doc["textures"]) - 1

    def material(self, name, base=None, normal=None, color=(1, 1, 1, 1), roughness=0.8,
                 metalness=0.0, alpha=None, cutoff=0.5, double=False) -> int:
        pbr = {"baseColorFactor": list(color), "roughnessFactor": roughness, "metallicFactor": metalness}
        if base is not None:
            pbr["baseColorTexture"] = {"index": base}
        item = {"name": name, "pbrMetallicRoughness": pbr, "doubleSided": double}
        if normal is not None:
            item["normalTexture"] = {"index": normal}
        if alpha:
            item["alphaMode"] = alpha
            if alpha == "MASK":
                item["alphaCutoff"] = cutoff
        self.doc["materials"].append(item)
        return len(self.doc["materials"]) - 1

    def skeleton(self, names, parents, positions):
        """Joints with identity rotation, so every bone's rest axes are world axes."""
        first = len(self.doc["nodes"])
        for i, name in enumerate(names):
            origin = positions[parents[i]] if parents[i] >= 0 else np.zeros(3)
            self.doc["nodes"].append({"name": name, "translation": (positions[i] - origin).tolist()})
        for i, parent in enumerate(parents):
            if parent >= 0:
                self.doc["nodes"][first + parent].setdefault("children", []).append(first + i)
            else:
                self.doc["scenes"][0]["nodes"].append(first + i)
        inverse = np.tile(np.eye(4, dtype="<f4"), (len(names), 1, 1))
        inverse[:, 3, :3] = -positions  # column-major translation
        self.doc["skins"].append({
            "joints": [first + i for i in range(len(names))],
            "inverseBindMatrices": self.accessor(inverse.reshape(len(names), 16)),
        })

    def skinned_mesh(self, name, positions, normals, uvs, indices, joints, weights, material, colours=None, morphs=None, along=None):
        """`morphs` maps a name to how far each point moves when that shape is fully on."""
        attributes = {
            "POSITION": self.accessor(positions.astype("<f4"), 34962, bounds=True),
            "NORMAL": self.accessor(normals.astype("<f4"), 34962),
            "TEXCOORD_0": self.accessor(uvs.astype("<f4"), 34962),
            "JOINTS_0": self.accessor(joints.astype("u1"), 34962),
            "WEIGHTS_0": self.accessor(weights.astype("<f4"), 34962),
        }
        if colours is not None:
            attributes["COLOR_0"] = self.accessor(colours.astype("<f4"), 34962)
        if along is not None:  # which way each hair runs
            attributes["_ALONG"] = self.accessor(along.astype("<f4"), 34962)
        primitive = {
            "attributes": attributes,
            "indices": self.accessor(indices.astype("<u4").ravel(), 34963),
            "material": material,
        }
        mesh = {"name": name, "primitives": [primitive]}
        morphs = {name: moves for name, moves in (morphs or {}).items() if np.abs(moves).max() > 1e-6}
        if morphs:
            primitive["targets"] = [{"POSITION": self._sparse(moves)} for moves in morphs.values()]
            mesh["weights"] = [0] * len(morphs)
            mesh["extras"] = {"targetNames": list(morphs)}
        self.doc["meshes"].append(mesh)
        self.doc["nodes"].append({"name": name, "mesh": len(self.doc["meshes"]) - 1, "skin": 0})
        self.doc["scenes"][0]["nodes"].append(len(self.doc["nodes"]) - 1)

    def save(self, path):
        while len(self.blob) % 4:
            self.blob.append(0)
        self.doc["buffers"] = [{"byteLength": len(self.blob)}]
        text = json.dumps(self.doc, separators=(",", ":")).encode()
        text += b" " * (-len(text) % 4)
        with open(path, "wb") as out:
            out.write(struct.pack("<4sII", b"glTF", 2, 12 + 8 + len(text) + 8 + len(self.blob)))
            out.write(struct.pack("<I4s", len(text), b"JSON") + text)
            out.write(struct.pack("<I4s", len(self.blob), b"BIN\0") + bytes(self.blob))
