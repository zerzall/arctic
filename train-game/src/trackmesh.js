// Geometry for the permanent way: ballast, sleepers, rails, poles and wires, built in 100 m segments.
import * as THREE from 'three';
import { GeoBuilder, MAT, mulberry32, hash2, mod, lerp, col } from './util.js';
import { makeFrame, GAUGE } from './track.js';
import { groundDetail, BUMP_GLSL } from './detail.js';

export const SEG = 100;
const SLEEPER_STEP = 0.72;
const POLE_STEP = 48;

const _f = makeFrame();
const _f2 = makeFrame();

// colours (converted to linear by THREE.Color)
const C_BALLAST_TOP = new THREE.Color(0x8a8478);
const C_BALLAST_SIDE = new THREE.Color(0x6a655c);
const C_RAIL_TOP = new THREE.Color(0xd2d6dc);
const C_RAIL_SIDE = new THREE.Color(0x6a6e76);
const C_WOOD = new THREE.Color(0x5b4332);
const C_POLE = new THREE.Color(0x6d4f36);
const C_ARM = new THREE.Color(0x5a4230);
const C_INS = new THREE.Color(0x9fd6e8);
const C_SNOW = new THREE.Color(0xf4f8ff);
const C_WIRE = new THREE.Color(0x20232a);
const tmp = new THREE.Color();

// Ballast gets a gravel texture: its vertices are flagged in the aBal attribute (see buildTrackSegment).
const trackMaterial = new THREE.MeshLambertMaterial({ vertexColors: true });
trackMaterial.onBeforeCompile = (sh) => {
  sh.uniforms.uDetail = { value: groundDetail() };
  sh.vertexShader = sh.vertexShader
    .replace('#include <common>', '#include <common>\nattribute float aBal;\nvarying vec3 vTP;\nvarying vec3 vTN;\nvarying float vBal;')
    .replace('#include <begin_vertex>', '#include <begin_vertex>\nvTP = position;\nvTN = normal;\nvBal = aBal;');
  sh.fragmentShader = sh.fragmentShader
    .replace('#include <common>', `#include <common>
      uniform sampler2D uDetail;
      varying vec3 vTP;
      varying vec3 vTN;
      varying float vBal;
      ${BUMP_GLSL}`)
    .replace('#include <color_fragment>', `#include <color_fragment>
      // 1 = ballast stones, 2 = sleepers (wood mottling). Sampled unconditionally so the derivatives stay valid.
      vec3 aw = pow(abs(vTN), vec3(3.0));
      aw /= aw.x + aw.y + aw.z + 1e-4;
      float sc = vBal > 1.5 ? 2.5 : 2.0;
      vec4 tt = texture2D(uDetail, vTP.zy * sc) * aw.x + texture2D(uDetail, vTP.xz * sc) * aw.y + texture2D(uDetail, vTP.xy * sc) * aw.z;
      float gBal = vBal > 1.5 ? tt.w : tt.y;
      float isB = step(0.5, vBal);
      float fpx = max(length(dFdx(vTP)), length(dFdy(vTP)));
      float fBal = smoothstep(3.0, 9.0, 0.03 / max(fpx, 1e-5)) * (1.0 - step(1.5, vBal));
      diffuseColor.rgb *= 1.0 + (gBal - 0.5) * (vBal > 1.5 ? 1.1 : 1.6) * isB;`)
    .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
      normal = bumpN(-vViewPosition, normal, (gBal - 0.5) * 0.032 * fBal, 1.0);`);
};
trackMaterial.customProgramCacheKey = () => 'track-ballast';

function pushV(b, p, n, c) {
  b.p.push(p[0], p[1], p[2]);
  b.n.push(n[0], n[1], n[2]);
  b.c.push(c.r, c.g, c.b);
}

/** quad a,b,c,d (ccw seen from outside) with a given normal */
function quadN(b, a, bb, c, d, n, color) {
  pushV(b, a, n, color); pushV(b, bb, n, color); pushV(b, c, n, color);
  pushV(b, a, n, color); pushV(b, c, n, color); pushV(b, d, n, color);
}

/**
 * Same quad with the opposite winding. The track frame's right, up and forward axes form a left-handed set, so quads
 * written for a right-handed one come out facing the wrong way and would be culled: ballast and rail tops were missing.
 */
function quadR(b, a, bb, c, d, n, color) {
  quadN(b, d, c, bb, a, n, color);
}

/** Oriented box: centre, axes r,u,f (unit), half sizes. Skips the bottom face. */
function obox(b, c, r, u, f, hx, hy, hz, color, skipBottom = true) {
  const P = (sx, sy, sz) => [
    c[0] + r[0] * hx * sx + u[0] * hy * sy + f[0] * hz * sz,
    c[1] + r[1] * hx * sx + u[1] * hy * sy + f[1] * hz * sz,
    c[2] + r[2] * hx * sx + u[2] * hy * sy + f[2] * hz * sz,
  ];
  const v = {
    a: P(-1, -1, -1), bq: P(1, -1, -1), c: P(1, 1, -1), d: P(-1, 1, -1),
    e: P(-1, -1, 1), f: P(1, -1, 1), g: P(1, 1, 1), h: P(-1, 1, 1),
  };
  quadN(b, v.d, v.h, v.g, v.c, u, color);           // top
  quadN(b, v.bq, v.f, v.g, v.c, r, color);          // +x
  quadN(b, v.e, v.a, v.d, v.h, [-r[0], -r[1], -r[2]], color); // -x
  quadN(b, v.f, v.e, v.h, v.g, f, color);           // +z (forward)
  quadN(b, v.a, v.bq, v.c, v.d, [-f[0], -f[1], -f[2]], color); // -z
  if (!skipBottom) quadN(b, v.a, v.e, v.f, v.bq, [-u[0], -u[1], -u[2]], color);
}

/** Zone index -> pole style */
function poleStyleFor(zone) {
  switch (zone) {
    case 5: return 'cane';
    case 6: return 'none';
    case 2: return 'snow';
    default: return 'wood';
  }
}

/**
 * Build one segment of track. Returns a Group with a lit mesh and optional wire lines.
 */
export function buildTrackSegment(track, segIndex) {
  const s0 = segIndex * SEG;
  const s1 = s0 + SEG;
  const b = new GeoBuilder();
  const ds = track.ds;
  const n = track.n;
  const iStart = Math.floor(s0 / ds);
  const iEnd = Math.ceil(s1 / ds);
  const get = (i) => {
    const k = mod(i, n);
    return {
      p: [track.px[k], track.py[k], track.pz[k]],
      r: [track.rx[k], track.ry[k], track.rz[k]],
      u: [track.ux[k], track.uy[k], track.uz[k]],
      t: [track.tx[k], track.ty[k], track.tz[k]],
    };
  };
  const at = (F, x, y) => [F.p[0] + F.r[0] * x + F.u[0] * y, F.p[1] + F.r[1] * x + F.u[1] * y, F.p[2] + F.r[2] * x + F.u[2] * y];

  const ballast = [];
  let prev = get(iStart);
  for (let i = iStart + 1; i <= iEnd; i++) {
    const cur = get(i);
    const jit = 0.94 + hash2(i, 7) * 0.12;
    const top = tmp.copy(C_BALLAST_TOP).multiplyScalar(jit);
    const topC = new THREE.Color().copy(top);
    // ballast
    const vb0 = b.p.length / 3;
    const A0 = at(prev, -2.95, -0.8), B0 = at(prev, -1.75, -0.22), C0 = at(prev, 1.75, -0.22), D0 = at(prev, 2.95, -0.8);
    const A1 = at(cur, -2.95, -0.8), B1 = at(cur, -1.75, -0.22), C1 = at(cur, 1.75, -0.22), D1 = at(cur, 2.95, -0.8);
    quadR(b, B0, B1, C1, C0, prev.u, topC);
    quadR(b, A0, A1, B1, B0, [-prev.r[0] + prev.u[0], -prev.r[1] + prev.u[1], -prev.r[2] + prev.u[2]], C_BALLAST_SIDE);
    quadR(b, C0, C1, D1, D0, [prev.r[0] + prev.u[0], prev.r[1] + prev.u[1], prev.r[2] + prev.u[2]], C_BALLAST_SIDE);
    ballast.push(vb0, b.p.length / 3);
    // rails
    for (const sx of [-1, 1]) {
      const cx = sx * GAUGE / 2;
      const o0 = at(prev, cx - 0.045, 0), o1 = at(cur, cx - 0.045, 0), i0 = at(prev, cx + 0.045, 0), i1 = at(cur, cx + 0.045, 0);
      quadR(b, o0, o1, i1, i0, prev.u, C_RAIL_TOP);
      const bo0 = at(prev, cx - 0.045, -0.17), bo1 = at(cur, cx - 0.045, -0.17), bi0 = at(prev, cx + 0.045, -0.17), bi1 = at(cur, cx + 0.045, -0.17);
      quadR(b, bo0, bo1, o1, o0, [-prev.r[0], -prev.r[1], -prev.r[2]], C_RAIL_SIDE);
      quadR(b, i0, i1, bi1, bi0, prev.r, C_RAIL_SIDE);
    }
    prev = cur;
  }

  // sleepers
  const sleepers0 = b.p.length / 3;
  const first = Math.ceil(s0 / SLEEPER_STEP);
  const last = Math.floor((s1 - 0.0001) / SLEEPER_STEP);
  for (let k = first; k <= last; k++) {
    track.frameAt(k * SLEEPER_STEP, _f);
    const c = [_f.pos.x + _f.up.x * -0.25, _f.pos.y + _f.up.y * -0.25, _f.pos.z + _f.up.z * -0.25];
    const wc = tmp.copy(C_WOOD).multiplyScalar(0.85 + hash2(k, 3) * 0.3);
    obox(b, c, [_f.right.x, _f.right.y, _f.right.z], [_f.up.x, _f.up.y, _f.up.z], [-_f.tan.x, -_f.tan.y, -_f.tan.z], 1.3, 0.085, 0.125, new THREE.Color().copy(wc));
  }

  const sleepers1 = b.p.length / 3;

  // poles and wires
  const zone = track.zoneAt(s0 + SEG / 2);
  const style = poleStyleFor(zone);
  const wireVerts = [];
  if (style !== 'none') {
    const pk0 = Math.ceil(s0 / POLE_STEP), pk1 = Math.floor((s1 - 0.0001) / POLE_STEP);
    for (let k = pk0; k <= pk1; k++) {
      const sp = k * POLE_STEP;
      if (track.tunnelInfo(sp) || track.bridgeInfo(sp)) continue;
      const nearStation = track.stationMask(sp) > 0.5;
      if (nearStation) continue;
      const tops = poleGeometry(b, track, sp, style, k);
      const nextS = sp + POLE_STEP;
      if (style !== 'cane' && !(track.tunnelInfo(nextS) || track.bridgeInfo(nextS) || track.stationMask(nextS) > 0.5)) {
        const nt = poleTops(track, nextS, style, k + 1);
        for (let w = 0; w < tops.length; w++) wireSpan(wireVerts, tops[w], nt[w]);
      }
    }
  }

  const geo = b.build();
  const flags = new Float32Array(b.p.length / 3);
  for (let k = 0; k < ballast.length; k += 2) flags.fill(1, ballast[k], ballast[k + 1]);
  flags.fill(2, sleepers0, sleepers1);
  geo.setAttribute('aBal', new THREE.BufferAttribute(flags, 1));
  const group = new THREE.Group();
  const mesh = new THREE.Mesh(geo, trackMaterial);
  mesh.receiveShadow = true;
  mesh.castShadow = true;
  group.add(mesh);
  if (wireVerts.length) {
    const lg = new THREE.BufferGeometry();
    lg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(wireVerts), 3));
    const lines = new THREE.LineSegments(lg, new THREE.LineBasicMaterial({ color: 0x1a1d24 }));
    lines.frustumCulled = true;
    group.add(lines);
  }
  group.userData.segIndex = segIndex;
  group.userData.mid = [track.px[mod(Math.round((s0 + SEG / 2) / ds), n)], track.pz[mod(Math.round((s0 + SEG / 2) / ds), n)]];
  return group;
}

const _pf = makeFrame();
function poleBasis(track, sp, k) {
  track.frameAt(sp, _pf);
  const lean = (hash2(k, 11) - 0.5) * 0.05;
  const side = -1;
  const off = 3.9;
  const px = _pf.pos.x + _pf.right.x * off * side;
  const pz = _pf.pos.z + _pf.right.z * off * side;
  const py = _pf.pos.y - 0.66;
  return { px, py, pz, rx: _pf.right.x, rz: _pf.right.z, lean };
}

function poleTops(track, sp, style, k) {
  const p = poleBasis(track, sp, k);
  const h = 7.0;
  const arm = 0.85;
  const y = p.py + h - 0.5;
  return [
    [p.px + p.rx * arm, y, p.pz + p.rz * arm],
    [p.px - p.rx * arm, y, p.pz - p.rz * arm],
    [p.px, p.py + h + 0.05, p.pz],
  ];
}

function poleGeometry(b, track, sp, style, k) {
  const p = poleBasis(track, sp, k);
  const h = 7.0;
  const up = [0, 1, 0], right = [p.rx, 0, p.rz], fwd = [-p.rz, 0, p.rx];
  const rl = Math.hypot(right[0], right[2]);
  right[0] /= rl; right[2] /= rl; fwd[0] /= rl; fwd[2] /= rl;
  if (style === 'cane') {
    // candy cane pole: stripes + gumball on top
    const segs = 14;
    for (let i = 0; i < segs; i++) {
      const y0 = p.py + (i / segs) * h, y1 = p.py + ((i + 1) / segs) * h;
      const c = i % 2 ? new THREE.Color(0xff3b5c) : new THREE.Color(0xfff6f6);
      obox(b, [p.px, (y0 + y1) / 2, p.pz], right, up, fwd, 0.13, (y1 - y0) / 2, 0.13, c);
    }
    obox(b, [p.px, p.py + h + 0.25, p.pz], right, up, fwd, 0.28, 0.28, 0.28, new THREE.Color(0xffe066));
    return [];
  }
  obox(b, [p.px, p.py + h / 2, p.pz], right, up, fwd, 0.1, h / 2, 0.1, C_POLE);
  const y = p.py + h - 0.5;
  obox(b, [p.px, y, p.pz], right, up, fwd, 0.95, 0.045, 0.045, C_ARM);
  obox(b, [p.px, y - 0.7, p.pz], right, up, fwd, 0.6, 0.04, 0.04, C_ARM);
  const tops = [];
  for (const sx of [-1, 1]) {
    obox(b, [p.px + right[0] * 0.85 * sx, y + 0.1, p.pz + right[2] * 0.85 * sx], right, up, fwd, 0.04, 0.07, 0.04, C_INS);
  }
  obox(b, [p.px, p.py + h + 0.05, p.pz], right, up, fwd, 0.04, 0.07, 0.04, C_INS);
  if (style === 'snow') {
    obox(b, [p.px, y + 0.06, p.pz], right, up, fwd, 0.97, 0.03, 0.065, C_SNOW);
    obox(b, [p.px, p.py + h + 0.12, p.pz], right, up, fwd, 0.1, 0.05, 0.1, C_SNOW);
  }
  return poleTops(track, sp, style, k);
}

function wireSpan(out, a, bb) {
  const N = 6;
  let px = a[0], py = a[1], pz = a[2];
  for (let i = 1; i <= N; i++) {
    const t = i / N;
    const x = lerp(a[0], bb[0], t), z = lerp(a[2], bb[2], t);
    const y = lerp(a[1], bb[1], t) - 0.9 * 4 * t * (1 - t);
    out.push(px, py, pz, x, y, z);
    px = x; py = y; pz = z;
  }
}
