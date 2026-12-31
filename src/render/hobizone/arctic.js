/*
 * The Rakvere football hall round the Arctic Madness track, in place of WebFPV's paddock: the walls, the roof, the
 * turf with its lines and the logos, the pit and pilots' nets, the chairs, and the two pieces that are not
 * gates or flags (the cube's sides, the blue obstacle). Everything drawn as solid is solid.
 *
 * Positions are the hand-over's (metres, fx along the pitch, fy across it from the pilots' side) and become the
 * scene's as trackdoc.js places the gates: x = fx - 50, z = 32 - fy.
 *
 * This file is part of WebFPVSimulator (HOBIzone's copy). WebFPVSimulator is free software:
 * you can redistribute it and/or modify it under the terms of the GNU General Public License
 * as published by the Free Software Foundation, either version 3 of the License, or (at your
 * option) any later version. It is distributed WITHOUT ANY WARRANTY. See the GNU General
 * Public License for more details.
 */
import * as THREE from 'three';
import { VENUE } from '../../hobizone/arctic.js';

const X = (fx) => fx - 50;
const Z = (fy) => 32 - fy;
const PIXELS = 27;   // per metre of floor
const BLUE = 0x153cc8;
/* The colours of the track chat's 3D map (Janno 31.12.2026: the hall "more like the one in the 3d thing, a bit darker"):
 * navy all round, pale lines. The floor stays a little lighter than the map's, so a pilot can read his height off it. */
const NAVY = { wall: 0x22364f, band: 0x122033, roof: 0x131f30, steel: 0xa9bccf };

const lambert = (color, o = {}) => new THREE.MeshLambertMaterial({ color, ...o });

function canvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return [c, c.getContext('2d')];
}

function texture(c, renderer) {
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = Math.min(8, renderer?.capabilities?.getMaxAnisotropy?.() ?? 1);
  return t;
}

/* A logo from its one-bit mask: "WxH:off.on.off...", run lengths in base 36, painted white. */
function mark(mask) {
  const [size, runs] = mask.split(':');
  const [w, h] = size.split('x').map(Number);
  const [c, g] = canvas(w, h);
  const im = g.createImageData(w, h);
  let at = 0;
  let on = false;
  for (const r of runs.split('.')) {
    const n = parseInt(r, 36);
    if (on) {
      im.data.fill(255, at * 4, (at + n) * 4);
    }
    at += n;
    on = !on;
  }
  g.putImageData(im, 0, 0);
  return c;
}

/* The whole floor as one picture: turf, the football lines, the pit, the logos. */
function paintFloor(renderer, marks) {
  const w = VENUE.fx[1] - VENUE.fx[0];
  const d = VENUE.fy[1] - VENUE.fy[0];
  const [c, g] = canvas(Math.round(w * PIXELS), Math.round(d * PIXELS));
  const px = (fx) => (fx - VENUE.fx[0]) * PIXELS;
  const py = (fy) => (VENUE.fy[1] - fy) * PIXELS;
  g.fillStyle = '#34505f';
  g.fillRect(0, 0, c.width, c.height);
  for (let i = 0; i < 20; i += 1) {
    g.fillStyle = i % 2 ? '#233b55' : '#182c43';
    g.fillRect(px(i * 5), py(64), 5 * PIXELS + 1, 64 * PIXELS);
  }
  const glow = g.createRadialGradient(px(50), py(32), 10 * PIXELS, px(50), py(32), 58 * PIXELS);
  glow.addColorStop(0, 'rgba(15, 82, 255, 0.13)');
  glow.addColorStop(1, 'rgba(0, 0, 0, 0.25)');
  g.fillStyle = glow;
  g.fillRect(px(0), py(64), 100 * PIXELS, 64 * PIXELS);
  g.fillStyle = 'rgba(5, 12, 22, 0.35)';
  g.fillRect(px(0), py(64), 16.5 * PIXELS, 64 * PIXELS);
  g.strokeStyle = '#b9c9d8';
  g.lineWidth = 0.12 * PIXELS;
  const box = (x0, x1, y0, y1) => g.strokeRect(px(x0), py(y1), (x1 - x0) * PIXELS, (y1 - y0) * PIXELS);
  box(0, 100, 0, 64);
  box(0, 16.5, 11.84, 52.16);
  box(83.5, 100, 11.84, 52.16);
  box(0, 5.5, 22.84, 41.16);
  box(94.5, 100, 22.84, 41.16);
  g.beginPath();
  g.moveTo(px(50), py(0));
  g.lineTo(px(50), py(64));
  g.stroke();
  g.beginPath();
  g.arc(px(50), py(32), 9.15 * PIXELS, 0, Math.PI * 2);
  g.stroke();
  g.globalAlpha = 0.6;
  box(82.4, 87.4, 9.81, 14.81);   // the landing spot, 4 m to the right of flag 2
  for (const [m, fx, fy, wide] of [[marks.vci, 50, 32, 12.5], [marks.nordrc, 39, 18.5, 11], [marks.hobizone, 72, 58.5, 11.5], [marks.mly, 29, 54, 11]]) {
    const logo = mark(m);
    const high = (wide * logo.height) / logo.width;
    g.drawImage(logo, px(fx - wide / 2), py(fy + high / 2), wide * PIXELS, high * PIXELS);
  }
  g.globalAlpha = 1;
  return texture(c, renderer);
}

function netTexture(renderer) {
  const [c, g] = canvas(64, 64);
  g.strokeStyle = '#ffffff';
  g.lineWidth = 5;
  g.strokeRect(0, 0, 64, 64);
  const t = texture(c, renderer);
  t.wrapS = THREE.RepeatWrapping;
  t.wrapT = THREE.RepeatWrapping;
  return t;
}

function words(renderer) {
  const [c, g] = canvas(1280, 256);
  g.fillStyle = '#153cc8';
  g.fillRect(0, 0, 1280, 256);
  g.fillStyle = '#ffffff';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.font = '700 132px Archivo, Arial, sans-serif';
  g.fillText('ARCTIC MADNESS', 640, 136, 1200);
  return texture(c, renderer);
}

/* Unit boxes, each under its own matrix, as one geometry. Not instanced: the ink pass draws an instanced mesh once. */
function boxes(list) {
  const pos = [];
  const nor = [];
  const idx = [];
  for (const m of list) {
    const b = new THREE.BoxGeometry(1, 1, 1).applyMatrix4(m);
    idx.push(...Array.from(b.index.array, (i) => i + pos.length / 3));
    pos.push(...b.attributes.position.array);
    nor.push(...b.attributes.normal.array);
    b.dispose();
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setIndex(idx);
  return g;
}

/* What the gates are made of, once for the course: the map's white frame and blue glow, the start gate's orange. */
let GEAR = null;
/* noInk (scene.js makeBaker): the ink line would eat a 10 cm white bar from 20 m away. */
function plain(options) {
  const m = new THREE.MeshBasicMaterial(options);
  m.userData.noInk = true;
  return m;
}
function gear(renderer) {
  if (!GEAR) {
    const light = (color, opacity) => plain({ color, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false });
    const [c, g] = canvas(1024, 192);
    g.fillStyle = '#f26a00';
    g.fillRect(0, 0, 1024, 192);
    g.fillStyle = '#ffffff';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.font = '700 104px Archivo, Arial, sans-serif';
    g.fillText('START · FINISH', 512, 102, 960);
    GEAR = {
      white: plain({ color: 0xffffff }),
      whiteGlow: light(0x2f6bff, 0.34),
      orange: plain({ color: 0xff7a1a }),
      orangeGlow: light(0xff6a00, 0.45),
      board: plain({ map: texture(c, renderer) }),
      discs: new Map(),
    };
  }
  return GEAR;
}

/* Janno's number, white in a dark disc with a white ring, as on the map. */
function disc(n, renderer) {
  const { discs } = gear(renderer);
  if (!discs.has(n)) {
    const [c, g] = canvas(128, 128);
    g.beginPath();
    g.arc(64, 64, 58, 0, Math.PI * 2);
    g.fillStyle = '#0a1520';
    g.fill();
    g.lineWidth = 9;
    g.strokeStyle = '#ffffff';
    g.stroke();
    g.fillStyle = '#ffffff';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.font = '700 66px Archivo, Arial, sans-serif';
    g.fillText(String(n), 64, 69);
    discs.set(n, plain({ map: texture(c, renderer), alphaTest: 0.5 }));
  }
  return discs.get(n);
}

/* A stock gate (scene.js obstacle()) in the map's look: the openings, the lit target and the scoring stay as built,
 * the tubes, sleeves and header go, and so do their colliders. What stands instead is solid as drawn. */
export function dressArcticGate(made, number, isStart, renderer) {
  const g = made.group;
  const live = new Set(made.animate);
  for (const c of [...g.children]) {
    if (!live.has(c)) {
      g.remove(c);
    }
  }
  const m = gear(renderer);
  const [solid, glow] = isStart ? [m.orange, m.orangeGlow] : [m.white, m.whiteGlow];
  const T = 0.1;
  const HALO = 0.26;
  made.colliders.length = 0;
  const bar = (w, h, x, y) => {
    for (const [grow, mat] of [[0, solid], [HALO, glow]]) {
      const b = new THREE.Mesh(new THREE.BoxGeometry(w + grow, h + grow, T + grow), mat);
      b.position.set(x, y, 0);
      g.add(b);
    }
    const r = Math.min(w, h) / 2;
    const [dx, dy] = w > h ? [w / 2 - r, 0] : [0, h / 2 - r];
    made.colliders.push({ kind: 'gate', ax: x - dx, ay: y - dy, az: 0, bx: x + dx, by: y + dy, bz: 0, r });
  };
  const holes = made.apertures;
  const last = holes[holes.length - 1];
  const wide = last.clearW + 2 * T;
  const top = last.sillH + last.clearH + T;
  for (const s of [-1, 1]) {
    bar(T, top, s * (last.clearW + T) / 2, top / 2);
  }
  holes.forEach((hole, k) => {
    const y = hole.sillH + hole.clearH;
    if (k === holes.length - 1) {
      bar(wide, T, 0, y + T / 2);
    } else {
      const gap = holes[k + 1].sillH - y;   // the tube between two openings, as thick as the room for it
      bar(wide, gap, 0, y + gap / 2);
    }
  });
  const [w, h, face] = isStart ? [2.4, 0.45, m.board] : [0.5, 0.5, disc(number, renderer)];
  const y = top + h / 2 + 0.03;
  for (const s of [0, 1]) {   // one each way, so it reads from both sides
    const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), face);
    p.position.set(0, y, s ? -0.012 : 0.012);
    p.rotation.y = s * Math.PI;
    g.add(p);
  }
  const r = h / 2;
  made.colliders.push({ kind: 'obstacle', ax: r - w / 2, ay: y, az: 0, bx: w / 2 - r, by: y, bz: 0, r });
  made.top = y + r;
}

/* The flags' cloth: blue, black and white. The far edge (u 0.5, flagSailGeometry) is pale, so the black shows in the dark. */
export function arcticSail(renderer) {
  const [c, g] = canvas(256, 256);
  ['#1d7fe6', '#0b0f14', '#f4fbff'].forEach((colour, i) => {
    g.fillStyle = colour;
    g.fillRect(0, (i * 256) / 3, 256, 256 / 3 + 1);
  });
  g.fillStyle = '#c5d5dc';
  g.fillRect(122, 0, 12, 256);
  return texture(c, renderer);
}

export async function buildArcticHall(scene, colliders, y0, renderer) {
  const marks = await fetch('/hobizone/arctic-madness/marks.json').then((r) => {
    if (!r.ok) {
      throw new Error(`The hall's logos did not load (${r.status}).`);
    }
    return r.json();
  });
  const group = new THREE.Group();
  group.name = 'arctic-hall';
  group.position.y = y0;
  scene.add(group);
  /* The hall's own light: the paddock's evening sun alone leaves the gates dark. */
  group.add(new THREE.HemisphereLight(0xe6eeff, 0x8fa3c0, 1.3));
  const put = (geo, mat, x, y, z) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    group.add(m);
    return m;
  };
  /* A box between two corners [fx, fy, up]; solid unless told not to be. */
  const block = (a, b, mat, solid = 'obstacle') => {
    const x0 = X(Math.min(a[0], b[0]));
    const x1 = X(Math.max(a[0], b[0]));
    const z0 = Z(Math.max(a[1], b[1]));
    const z1 = Z(Math.min(a[1], b[1]));
    if (solid) {
      colliders.addBox(solid, x0, y0 + a[2], z0, x1, y0 + b[2], z1);
    }
    return mat ? put(new THREE.BoxGeometry(x1 - x0, b[2] - a[2], z1 - z0), mat, (x0 + x1) / 2, (a[2] + b[2]) / 2, (z0 + z1) / 2) : null;
  };

  const [fx0, fx1] = VENUE.fx;
  const [fy0, fy1] = VENUE.fy;
  const { eaves, ridge } = VENUE;
  const halfL = (fx1 - fx0) / 2;
  const halfW = (fy1 - fy0) / 2;

  const floor = put(new THREE.PlaneGeometry(halfL * 2, halfW * 2), lambert(0xffffff, { map: paintFloor(renderer, marks) }), 0, 0.02, 0);
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;

  /* The walls, solid a metre thick outwards and up past the ridge, with a darker band below for a horizon. */
  const wall = lambert(NAVY.wall);
  const band = lambert(NAVY.band);
  const T = 1;
  for (const [a, b] of [
    [[fx0 - T, fy0 - T], [fx1 + T, fy0]], [[fx0 - T, fy1], [fx1 + T, fy1 + T]],
    [[fx0 - T, fy0], [fx0, fy1]], [[fx1, fy0], [fx1 + T, fy1]],
  ]) {
    block([...a, 0], [...b, 3], band, null);
    block([...a, 3], [...b, eaves], wall, null);
    block([...a, 0], [...b, ridge + T], null, 'wall');
  }
  for (const s of [-1, 1]) {
    const gable = new THREE.Shape([new THREE.Vector2(-halfW, eaves), new THREE.Vector2(halfW, eaves), new THREE.Vector2(0, ridge)]);
    put(new THREE.ShapeGeometry(gable), lambert(NAVY.wall, { side: THREE.DoubleSide }), s * halfL, 0, 0).rotation.y = Math.PI / 2;
  }
  /* The FAI banner on the long wall opposite the pilots, 36 x 7 m. The hand-over has it 0.15 m off the wall; here it
   * hangs on the hall's columns, which stand 0.4 m out, so they do not cut through it. */
  const picture = await new THREE.TextureLoader().loadAsync('/hobizone/arctic-madness/back-wall-banner.png');
  picture.colorSpace = THREE.SRGBColorSpace;
  picture.anisotropy = Math.min(8, renderer?.capabilities?.getMaxAnisotropy?.() ?? 1);
  put(new THREE.PlaneGeometry(36, 7), new THREE.MeshBasicMaterial({ map: picture }), X(50), 6.2, Z(fy1 - 0.45));

  /* The roof: two slopes, its solid parts in steps just above what is drawn. Nothing of it casts a shadow. */
  const rise = ridge - eaves;
  const slope = Math.hypot(halfW, rise);
  const roof = new THREE.MeshBasicMaterial({ color: NAVY.roof, side: THREE.DoubleSide });
  const steel = lambert(NAVY.steel);
  const lamp = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const beams = [];
  const lamps = [];
  const M = new THREE.Matrix4();
  for (const s of [-1, 1]) {
    const tilt = s * Math.atan2(rise, halfW);
    const sheet = put(new THREE.PlaneGeometry(halfL * 2, slope), roof, 0, (eaves + ridge) / 2, (s * halfW) / 2);
    sheet.rotation.x = Math.PI / 2 + tilt;
    const turn = new THREE.Matrix4().makeRotationX(tilt);
    for (let i = 0; i <= 14; i += 1) {
      const x = -halfL + 0.3 + ((halfL * 2 - 0.6) * i) / 14;
      beams.push(M.clone().makeTranslation(x, (eaves + ridge) / 2 - 0.35, (s * halfW) / 2).multiply(turn).multiply(new THREE.Matrix4().makeScale(0.16, 0.3, slope)));
      beams.push(M.clone().makeTranslation(x, eaves / 2, s * (halfW - 0.2)).multiply(new THREE.Matrix4().makeScale(0.16, eaves, 0.4)));
      if (i < 14) {
        for (const u of [0.25, 0.7]) {
          lamps.push(M.clone().makeTranslation(x + halfL / 14, eaves + rise * (1 - u) - 0.5, s * halfW * u).multiply(turn).multiply(new THREE.Matrix4().makeScale(2.4, 0.12, 0.7)));
        }
      }
    }
    const steps = 12;
    for (let k = 0; k < steps; k += 1) {
      const z0 = (s * halfW * k) / steps;
      const z1 = (s * halfW * (k + 1)) / steps;
      colliders.addBox('wall', -halfL, y0 + ridge - (rise * (k + 0.5)) / steps, Math.min(z0, z1), halfL, y0 + ridge + T, Math.max(z0, z1));
    }
  }
  for (const [list, mat] of [[beams, steel], [lamps, lamp]]) {
    put(boxes(list), mat, 0, 0, 0);
  }

  /* The nets, 3 m: along the pit, and in front of the pilots. */
  const net = netTexture(renderer);
  const post = lambert(0xdde3e8);
  const netWall = (a, b) => {
    const long = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const t = net.clone();
    t.repeat.set(long * 4, 12);
    const m = put(new THREE.PlaneGeometry(long, 3), new THREE.MeshBasicMaterial({
      map: t, transparent: true, opacity: 0.55, side: THREE.DoubleSide, depthWrite: false,
    }), X((a[0] + b[0]) / 2), 1.5, Z((a[1] + b[1]) / 2));
    m.rotation.y = Math.atan2(b[1] - a[1], b[0] - a[0]);
    m.layers.set(1);   // the ink pass would draw round the whole sheet
    const n = Math.round(long / 6);
    for (let i = 0; i <= n; i += 1) {
      const fx = a[0] + ((b[0] - a[0]) * i) / n;
      const fy = a[1] + ((b[1] - a[1]) * i) / n;
      block([fx - 0.04, fy - 0.04, 0], [fx + 0.04, fy + 0.04, 3], post);
    }
    block([Math.min(a[0], b[0]) - 0.03, Math.min(a[1], b[1]) - 0.03, 2.94], [Math.max(a[0], b[0]) + 0.03, Math.max(a[1], b[1]) + 0.03, 3], post, null);
    block([Math.min(a[0], b[0]) - 0.03, Math.min(a[1], b[1]) - 0.03, 0], [Math.max(a[0], b[0]) + 0.03, Math.max(a[1], b[1]) + 0.03, 3], null, 'wall');
  };
  netWall([16.5, 0], [16.5, 64]);
  netWall([35.88, -0.4], [53.88, -0.4]);

  const dark = lambert(0x26313c);
  for (let i = 0; i < 6; i += 1) {
    const fx = 40.88 + i * 1.6;
    block([fx - 0.25, -2.85, 0], [fx + 0.25, -2.35, 0.45], dark);
    block([fx - 0.25, -2.9, 0.45], [fx + 0.25, -2.85, 0.95], dark);
  }
  block([51.58, -3, 0], [53.18, -2.2, 0.74], lambert(0xe9edf0));

  /* 17, the blue obstacle: 5 m long, 1 m high, 0.3 m thick, its name on both long faces. */
  const blue = lambert(BLUE);
  const named = lambert(0xffffff, { map: words(renderer) });
  const board = block([48.19, 6.78, 0], [48.49, 11.78, 1], [named, named, blue, blue, blue, blue]);
  board.castShadow = true;
  board.receiveShadow = true;

  /* 11, the cube: 2 m, open on top and towards the pit, the other three sides closed. */
  const c0 = [80.12, 50.11];
  const c1 = [82.12, 52.11];
  const cloth = new THREE.MeshBasicMaterial({ color: 0x3f6fe0, transparent: true, opacity: 0.45, depthWrite: false });
  const pipe = gear(renderer).white;
  const p = 0.04;
  block([c1[0], c0[1], 0], [c1[0] + p, c1[1], 2], cloth).castShadow = true;
  block([c0[0], c0[1] - p, 0], [c1[0], c0[1], 2], cloth).castShadow = true;
  block([c0[0], c1[1], 0], [c1[0], c1[1] + p, 2], cloth).castShadow = true;
  for (const fx of [c0[0] - p, c1[0]]) {
    for (const fy of [c0[1] - p, c1[1]]) {
      block([fx, fy, 0], [fx + p, fy + p, 2 + p], pipe);
    }
    block([fx, c0[1] - p, 2], [fx + p, c1[1] + p, 2 + p], pipe);
  }
  for (const fy of [c0[1] - p, c1[1]]) {
    block([c0[0] - p, fy, 2], [c1[0] + p, fy + p, 2 + p], pipe);
  }
  return group;
}
