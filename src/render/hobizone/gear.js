/*
 * HOBIzone's own gear in place of the stock frames (Janno 28.11.2026, photos): a ring, a cube face or a
 * stage of the hexagon ladder that tgiFlyDay exported (by its element name) keeps its colliders, its lit
 * target and its scoring, but its tubes, joints and posts give way to the club's own models (gear3d.js).
 * A cube is four hoops in the document; it is drawn once, from its first face, and the fabric between the
 * holes gets colliders here, since the hoops only make the holes' rims solid.
 *
 * This file is part of WebFPVSimulator (HOBIzone's copy). WebFPVSimulator is free software:
 * you can redistribute it and/or modify it under the terms of the GNU General Public License
 * as published by the Free Software Foundation, either version 3 of the License, or (at your
 * option) any later version. It is distributed WITHOUT ANY WARRANTY. See the GNU General
 * Public License for more details.
 */
import { cubeObject, ringObject, hexObject, CUBE } from './gear3d.js';
import { HALL } from './hall3d.js';

/** Which of the club's pieces an element is, from the name tgiFlyDay gives it; null for anything else. */
export function gearOf(name) {
  if (name === 'Ring') return 'ring';
  if (name === 'Cube') return 'cube';
  if (typeof name === 'string' && /^Ladder ×5 \d/.test(name)) return 'hex';
  return null;
}

/** The cubes' middles, from their faces: face placement -> { x, z, first }. */
export function cubeCentres(placements, K) {
  const groups = [];
  for (const p of placements) {
    if (p.gear !== 'cube') continue;
    /* Four faces a cube, 0.71 or 1 edge from its first face (opposite faces are exactly one edge apart, so the old
       "under one edge from the running middle" put the far face in a cube of its own: two cubes drawn, Janno
       28.11.2026 "the cubes show double"). */
    let c = groups.find((q) => q.faces.length < 4 && Math.hypot(q.faces[0].x - p.x, q.faces[0].z - p.z) < CUBE.edge * K * 1.1);
    if (!c) groups.push((c = { sx: 0, sz: 0, n: 0, faces: [] }));
    c.sx += p.x; c.sz += p.z; c.n += 1; c.faces.push(p);
  }
  const out = new Map();
  for (const c of groups) c.faces.forEach((f, k) => out.set(f, { x: c.sx / c.n, z: c.sz / c.n, first: k === 0 }));
  return out;
}

/** Swap the stock frame of placement st (built as `made`) for the club's model. K: metres to scene units. */
export function dressGear(st, made, K, centres) {
  const g = made.group, pivot = made.animate && made.animate[0];
  for (const c of [...g.children]) if (c !== pivot) g.remove(c);   // the stock tubes, joints, posts and feet
  const cy = made.aperture ? made.aperture.centreY : 0;
  if (st.gear === 'ring' || st.gear === 'hex') {
    const o = st.gear === 'ring' ? ringObject(HALL.h - cy / K) : hexObject();
    o.scale.setScalar(K);
    o.position.y = cy;
    g.add(o);
    return;
  }
  const at = centres.get(st);
  if (!at || !at.first) return;
  // the cube's middle in this face's own frame (x across, z through), its faces square to this one
  const cs = Math.cos(st.yaw), sn = Math.sin(st.yaw), dx = at.x - st.x, dz = at.z - st.z;
  const ox = dx * cs - dz * sn, oz = dx * sn + dz * cs;
  const cube = cubeObject();
  cube.scale.setScalar(K);
  cube.position.set(ox, 0, oz);
  g.add(cube);
  // the fabric: a bar across each corner of every face outside the hole, and the frame along the edges
  const E = CUBE.edge * K, h = E / 2, r = 0.05 * K;
  const cap = (a, b, rr = r) => made.colliders.push({ kind: 'gate', ax: ox + a[0], ay: a[1], az: oz + a[2], bx: ox + b[0], by: b[1], bz: oz + b[2], r: rr });
  const faces = [
    { c: [0, h, h], u: [1, 0, 0], v: [0, 1, 0] }, { c: [0, h, -h], u: [1, 0, 0], v: [0, 1, 0] },
    { c: [h, h, 0], u: [0, 0, 1], v: [0, 1, 0] }, { c: [-h, h, 0], u: [0, 0, 1], v: [0, 1, 0] },
    { c: [0, E, 0], u: [1, 0, 0], v: [0, 0, 1] },
  ];
  const pt = (f, a, b) => [0, 1, 2].map((i) => f.c[i] + f.u[i] * a + f.v[i] * b);
  for (const f of faces) for (const su of [-1, 1]) for (const sv of [-1, 1]) cap(pt(f, su * 0.5 * E, sv * 0.2 * E), pt(f, su * 0.2 * E, sv * 0.5 * E));
  for (const y of [0, E]) for (const s of [-1, 1]) { cap([-h, y, s * h], [h, y, s * h], 0.02 * K); cap([s * h, y, -h], [s * h, y, h], 0.02 * K); }
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) cap([sx * h, 0, sz * h], [sx * h, E, sz * h], 0.02 * K);
}
