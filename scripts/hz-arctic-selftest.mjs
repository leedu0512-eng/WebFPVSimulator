/* Arctic Madness: the sizes are the real ones and a lap along the drawn line counts, the other way round does not.
 * `node scripts/hz-arctic-selftest.mjs`. GPLv3 or later. */
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { decodeTrack } from '../src/trackbuilder/sharelink.js';
import { courseFromDocument } from '../src/game/trackdoc.js';
import { gatesOf } from '../src/game/raceline.js';
import { Race } from '../src/game/race.js';
import { isArctic, arcticNumber } from '../src/hobizone/arctic.js';

const { payload, line } = JSON.parse(readFileSync(new URL('../hobizone/arctic-madness/track.json', import.meta.url)));
const c = courseFromDocument(await decodeTrack(payload));
assert.ok(isArctic(c));
assert.deepEqual(c.warnings, []);
const near = (a, b, what) => assert.ok(Math.abs(a - b) < 0.02, `${what}: ${a}, wanted ${b}`);
const numbers = c.stations.map((s) => arcticNumber(s.name));
assert.deepEqual(numbers, [1, 2, 3, 4, 4, 4, 5, 7, 7, 8, 9, 10, 10, 11, 11, 12, 13, 14, 14, 15, 15, 16]);
for (const s of c.stations.filter((q) => !q.virtual)) {
  const size = [1, 11].includes(arcticNumber(s.name)) ? 2 : 1.8;
  near(s.clearW, size, `${s.name} width`);
  near(s.clearH, size, `${s.name} height`);
}
near(c.stations[0].x, 65.62 - 50, 'start gate x');
near(c.stations[0].z, 32 - 9.28, 'start gate z');
near(c.stations.find((s) => s.elementId === 'CUBE').centreY, 2, 'cube top');

/* Flies the drawn line, each point moved by `off` metres [fx, fy, up]. Returns the laps and the station it waits at. */
function fly(points, laps = 3, off = [0, 0, 0]) {
  const race = new Race(gatesOf(c), c.trackClass);
  race.setRecordKey('arctic.selftest');
  race.reset();
  let prev = null;
  let ms = 0;
  for (let i = 0; i < points.length * laps + 5; i += 1) {
    const p = points[(i + points.length - 4) % points.length];
    const cur = { x: p[0] + off[0] - 50, y: p[2] + off[2], z: 32 - p[1] - off[1] };
    if (prev) {
      ms += Math.hypot(cur.x - prev.x, cur.y - prev.y, cur.z - prev.z) * 80;
      race.update(prev, cur, ms, ms, true);
    }
    prev = cur;
  }
  return race;
}
const flown = fly(line);
if (process.argv.includes('--show')) {
  console.log('laps', flown.lap, 'next', flown.nextIdx ?? flown.next, Object.keys(flown).join(' '));
  c.stations.forEach((s, i) => console.log(i, s.elementId, s.x.toFixed(2), s.z.toFixed(2), 'yaw', (s.yaw * 180 / Math.PI).toFixed(0), 'pitch', s.pitch.toFixed(2), s.clearW.toFixed(2)));
}
assert.ok(flown.lap >= 3, `the drawn line: ${flown.lap} laps`);
for (const off of [[0.4, 0, 0], [-0.4, 0, 0], [0, 0.4, 0], [0, -0.4, 0], [0, 0, 0.4], [0, 0, -0.4]]) {
  assert.ok(fly(line, 3, off).lap >= 3, `the drawn line moved by ${off}`);
}
assert.equal(fly([...line].reverse()).lap, 0, 'flown backwards');
console.log(`arctic: ok, ${c.stations.length} passes, ${flown.lap} laps along the drawn line`);
