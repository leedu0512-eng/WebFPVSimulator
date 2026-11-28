/*
 * The HOBIzone hall in place of the whoop room, for a course tgiFlyDay made (its document's
 * credit.series is 'HOBIzone'). scene.js builds the room as usual, sized to the hall by
 * roomOf in src/game/trackdoc.js, so the walls and the ceiling keep their colliders; this
 * hides the room's own paint and puts the hall's look in, and gives the jumps and benches
 * solid boxes so a whoop can't fly through the hump.
 *
 * The world is MICRO_SCALE times life size (see src/render/scene.js), so the hall is drawn
 * in metres inside a group scaled by that factor, its middle on the course's middle, as
 * trackdoc.js places the gates: x = (hall x - width / 2), z = -(hall y - depth / 2).
 *
 * This file is part of WebFPVSimulator (HOBIzone's copy). WebFPVSimulator is free software:
 * you can redistribute it and/or modify it under the terms of the GNU General Public License
 * as published by the Free Software Foundation, either version 3 of the License, or (at your
 * option) any later version. It is distributed WITHOUT ANY WARRANTY. See the GNU General
 * Public License for more details.
 */
import * as THREE from 'three';
import { buildHall, HALL } from './hall3d.js';
import { PROPS } from './hall.js';

export const isHobizone = (course) => Boolean(course && course.trackClass === 'micro' && course.series === 'HOBIzone');

export { HOBIZONE_ROOM } from './size.js';

/* Hide what the room painted (everything added to the scene since `from`, lights kept), then
 * add the hall. Returns the group. */
export function dressHobizoneRoom(scene, from, { y0, K, colliders, course = null }) {
  for (const o of scene.children.slice(from)) {
    if (!o.isLight) {
      o.visible = false;
    }
  }
  const group = new THREE.Group();
  group.name = 'hobizone-hall';
  const V = (x, y, z) => new THREE.Vector3(x - HALL.w / 2, z, -(y - HALL.l / 2));
  /* This week's thank-you names on the orange wall (Janno 28.11.2026), from the portal's public list through
   * this host; no list, no names. */
  buildHall(group, V, { names: fetch('/api/hz/tgiflyday/wall-names', { cache: 'no-store' }).then((r) => (r.ok ? r.json() : null)).then((d) => (Array.isArray(d && d.names) ? d.names : [])).catch(() => []) });
  group.scale.setScalar(K);
  group.position.y = y0;
  scene.add(group);
  /* The rope each hanging piece hangs by (rings, the hexagon ladder: `floating` in the document), from its
   * top up to the ceiling cable. A stack hangs by its top stage only; a stack standing on the floor (its
   * lowest opening at the floor) hangs by nothing. Paint only, too thin to hit. */
  if (course && Array.isArray(course.structures)) {
    const stacks = new Map();
    for (const st of course.structures) {
      if (!st || !st.floating || !st.dims || st.type !== 'hexGate') continue;   // a ring hangs by its own loops (gear.js)
      const key = `${Math.round(st.x * 10)},${Math.round(st.z * 10)}`;
      const top = (st.dims.sillH || 0) + (st.dims.clearH || 0);
      const s0 = stacks.get(key) || { x: st.x, z: st.z, top: 0, low: Infinity };
      s0.top = Math.max(s0.top, top); s0.low = Math.min(s0.low, st.dims.sillH || 0);
      stacks.set(key, s0);
    }
    const ropeMat = new THREE.MeshBasicMaterial({ color: 0x8a8a8a });
    for (const st of stacks.values()) {
      if (st.low < 0.15 * K) continue;   // it stands on the floor
      const from = y0 + st.top + 0.03 * K, to = y0 + HALL.h * K, len = to - from;
      if (len <= 0.01) continue;
      const rope = new THREE.Mesh(new THREE.CylinderGeometry(0.006 * K, 0.006 * K, len, 6), ropeMat);
      rope.position.set(st.x, from + len / 2, st.z);
      scene.add(rope);
    }
  }
  /* The jumps, mats and benches as boxes, a ramp as a few slices of its profile. */
  if (colliders) {
    const box = (x0, x1, ya, yb, h) => {
      if (h < 0.03) {
        return;
      }
      const a = V(x0, ya, 0), b = V(x1, yb, h);
      colliders.addBox('obstacle', a.x * K, y0, a.z * K, b.x * K, y0 + h * K, b.z * K);
    };
    for (const pr of PROPS) {
      if (pr.kind === 'quarter') {
        /* As hall3d.js draws it: flat on the floor at x0 + r, curving up to r high at the wall (x0, 1.5 cm
           off it), then upright to 2.2 m. It used to be one 40 cm box over x0 to x1, so the half metre of
           floor in front of the curve was an invisible step and the curve above 40 cm was air (Janno
           28.11.2026: "bumping into something invisible near the blue ramp"). Now eight slices, each as high
           as the curve at its wall side, and the upright part. */
        const r = pr.r || 1.6, xw = pr.x0 + 0.015, n = 8;
        for (let i = 0; i < n; i++) {
          const xa = xw + (r * i) / n, xb = xw + (r * (i + 1)) / n;
          const d = r - (xa - xw);                       // distance in from the flat end, at the slice's wall side
          box(xa, xb, pr.y0, pr.y1, r - Math.sqrt(Math.max(0, r * r - d * d)));
        }
        box(pr.x0, xw + 0.02, pr.y0, pr.y1, 2.2);
      } else if (pr.kind === 'stairs') {
        /* Step by step, as drawn, not one box as high as the top step. */
        for (let i = 0; i < pr.steps; i++) {
          box(pr.x0, pr.x1, pr.y0 + ((pr.y1 - pr.y0) * i) / pr.steps, pr.y1, (pr.h * (i + 1)) / pr.steps);
        }
      } else if (pr.profile) {
        const n = 10, L = pr.y1 - pr.y0;
        for (let i = 0; i < n; i++) {
          const u0 = i / n, u1 = (i + 1) / n;
          let h = 0;
          for (const u of [u0, (u0 + u1) / 2, u1]) {
            const p = pr.profile;
            for (let j = 1; j < p.length; j++) {
              if (u <= p[j][0]) {
                const t = (u - p[j - 1][0]) / ((p[j][0] - p[j - 1][0]) || 1);
                h = Math.max(h, p[j - 1][1] + t * (p[j][1] - p[j - 1][1]));
                break;
              }
            }
          }
          box(pr.x0, pr.x1, pr.y0 + u0 * L, pr.y0 + u1 * L, h);
        }
      } else if (pr.h) {
        box(pr.x0, pr.x1, pr.y0, pr.y1, pr.h);
      }
    }
  }
  return group;
}
