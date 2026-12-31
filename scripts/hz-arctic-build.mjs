/* Writes the Arctic Madness track in the simulator's own format from the hand-over's data:
 *   node scripts/hz-arctic-build.mjs <arctic-madness-track.json> <map-source.html>
 * out: hobizone/arctic-madness/track.json (the link's payload, the drawn line) and marks.json (the logos on the turf).
 * Part of WebFPVSimulator (HOBIzone's copy), GPLv3 or later. See LICENSE. */
import { readFileSync, writeFileSync } from 'node:fs';
import { encodeTrack } from '../src/trackbuilder/sharelink.js';
import { FRAME_TUBE_OD } from '../src/trackbuilder/elements.js';
import { GATE_SCALE } from '../src/game/track.js';
import { ARCTIC_SERIES, VENUE } from '../src/hobizone/arctic.js';

const [, , file, map] = process.argv;
const src = JSON.parse(readFileSync(file, 'utf8'));
const r = (v) => Math.round(v * 1e6) / 1e6;
const rad = (d) => (d * Math.PI) / 180;
/* The document's field is the hall, its corner the document's zero. */
const X0 = VENUE.fx[0];
const Y0 = VENUE.fy[0];
const at = (fx, fy, z = 0) => ({ x: r(fx - X0), y: r(fy - Y0), z: r(z) });
/* The game builds every five inch gate GATE_SCALE larger than its document says. These sizes are the real
 * ones, so they are written that much smaller and stand at the size Janno gave. */
const g = (m) => r(m / GATE_SCALE);

const elements = [];
const sequence = [];
const add = (el) => { elements.push({ name: '', yaw: 0, pitch: 0, yawOverridden: true, ...el }); return el.id; };
const pass = (elementId, o) => sequence.push({
  id: `sq-${sequence.length + 1}`, elementId, apertureIndex: null, entry: null, passSide: null, clearance: null, overridden: true, ...o,
});

/* Which of Janno's numbers a gate wears: G2 is flown over at 3 and through at 5. */
for (const p of src.pieces.gates) {
  add({
    id: p.id, type: p.openings_stacked > 1 ? 'doubleStack' : 'gate', name: `Gate ${p.elements[p.elements.length - 1]}`,
    position: at(...p.centre_on_ground), yaw: p.flown_along === 'fx' ? 0 : r(Math.PI / 2),
    dims: {
      levels: p.openings_stacked, sillH: 0, clearW: g(p.opening_w_m), clearH: g(p.opening_h_m),
      levelPitch: r(p.opening_h_m / GATE_SCALE + FRAME_TUBE_OD),
    },
  });
}
/* The cube's open top, flown down through. Its sides are drawn and made solid with the hall (src/render/hobizone/arctic.js). */
const cube = src.pieces.cube;
add({
  id: 'CUBE', type: 'gate', name: 'Gate 11', position: at(...cube.centre_on_ground), pitch: r(Math.PI / 2), unbuilt: true,
  dims: { levels: 1, sillH: g(cube.size_m[2] - cube.size_m[1] / 2), clearW: g(cube.size_m[0]), clearH: g(cube.size_m[1]), levelPitch: g(cube.size_m[1]) },
});
/* A flag is passed on the side the drawn line passes it (the middle of the two for the flag rounded twice). */
const steps = src.lap.sequence;
for (const f of src.pieces.flags) {
  let dx = 0;
  let dy = 0;
  for (const s of steps.filter((q) => q.piece === f.id)) {
    const l = Math.hypot(s.point[0] - f.pole_on_ground[0], s.point[1] - f.pole_on_ground[1]);
    dx += (s.point[0] - f.pole_on_ground[0]) / l;
    dy += (s.point[1] - f.pole_on_ground[1]) / l;
  }
  add({
    id: f.id, type: 'flag', name: `Flag ${f.element}`, position: at(...f.pole_on_ground), yaw: r(Math.atan2(dy, dx)),
    dims: { height: f.height_m, poleRadius: 0.025, clearance: 1.5 },
  });
}
const pad = src.pieces.start_pad;
add({
  id: 'PAD', type: 'startPads', position: at(...pad.centre_on_ground), yaw: 0,
  dims: { pads: pad.quads, spacing: r(pad.slots_on_ground[0][1] - pad.slots_on_ground[1][1]), padSize: 0.5 },
});

/* The order: every opening and every flag, and points of the drawn line between them that only hold its shape. */
const line = src.racing_line.points;
const step = src.lap.length_m / line.length;
const scored = steps.filter((s) => s.counts_as_a_gate_pass || s.action === 'round the flag');
let ways = 0;
scored.forEach((s, i) => {
  if (s.action === 'round the flag') {
    pass(s.piece, { passSide: s.pole_is_on_the === 'left' ? 'right' : 'left', clearance: s.line_to_pole_m });
  } else {
    const p = src.pieces.gates.find((q) => q.id === s.piece);
    const along = p && p.flown_along === 'fy' ? Math.sin(rad(s.heading_deg)) : Math.cos(rad(s.heading_deg));
    pass(s.piece, { apertureIndex: /upper/.test(s.action) ? 1 : 0, entry: s.piece === 'CUBE' ? -1 : Math.sign(along) });
  }
  const from = s.at_lap_m;
  const to = i + 1 < scored.length ? scored[i + 1].at_lap_m : src.lap.length_m;
  const n = Math.max(0, Math.round((to - from) / 3.5) - 1);
  for (let k = 1; k <= n; k += 1) {
    const j = Math.round((from + ((to - from) * k) / (n + 1)) / step) % line.length;
    const a = line[(j + line.length - 1) % line.length];
    const b = line[(j + 1) % line.length];
    ways += 1;
    const id = `w${ways}`;
    add({
      id, type: 'waypoint', name: 'Line', position: at(...line[j]), yaw: r(Math.atan2(b[1] - a[1], b[0] - a[0])),
      pitch: r(Math.atan2(b[2] - a[2], Math.hypot(b[0] - a[0], b[1] - a[1]))),
      dims: { height: 0.35, poleRadius: 0.008, clearance: 0 },
    });
    pass(id, { passSide: 'left', clearance: 0 });
  }
});

const doc = {
  schemaVersion: 3, id: 'trk-arcticmadness', name: src.name, createdUtc: '2026-12-31T00:00:00Z', modifiedUtc: '2026-12-31T00:00:00Z',
  trackClass: 'full', field: { width: r(VENUE.fx[1] - X0), depth: r(VENUE.fy[1] - Y0), gridSize: 1 },
  settings: { tangentScale: 1.1, minCurveRadius: 2.5, samplesPerSegment: 16 }, branding: { logos: [] },
  credit: { designer: src.designer, series: ARCTIC_SERIES, sponsor: '', source: 'Arctic Madness', broughtOverBy: '', note: `Track draft ${src.track_draft}` },
  elements, sequence,
};
const out = new URL('../hobizone/arctic-madness/', import.meta.url);
writeFileSync(new URL('track.json', out), `${JSON.stringify({ name: src.name, draft: src.track_draft, lapM: src.lap.length_m, payload: await encodeTrack(doc), line })}\n`);
const html = readFileSync(map, 'utf8');
const mask = (n) => new RegExp(`const ${n}_MASK='([0-9a-z:.]+)'`).exec(html)[1];
writeFileSync(new URL('marks.json', out), `${JSON.stringify({ vci: mask('VCI'), nordrc: mask('NORD'), hobizone: mask('HOBI'), mly: mask('MLY') })}\n`);
console.log(`arctic: ${elements.length} pieces, ${scored.length} scored passes, ${ways} line points`);
