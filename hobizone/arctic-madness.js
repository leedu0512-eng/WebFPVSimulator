/* The Arctic Madness page: the plan from the pilots' side and the way in.
 * Part of WebFPVSimulator (HOBIzone's copy), GPLv3 or later. See LICENSE. */
import { hzLang } from '../src/hobizone/i18n.js';
import { arcticNumber } from '../src/hobizone/arctic.js';
import { decodeTrack } from '../src/trackbuilder/sharelink.js';
import { courseFromDocument } from '../src/game/trackdoc.js';

const WORDS = {
  et: {
    intro: (m) => `Sellel rajal lennatakse 16. jaanuaril 2027 Rakvere jalgpallihallis. Lendad 5″ rallidrooniga ja ring on ${m} m pikk. Väravatel on samad numbrid mis raja kaardil.`,
    fly: 'Lenda', plan: 'Raja plaan', failed: 'Raja laadimine ebaõnnestus. Värskenda lehte.',
  },
  en: {
    intro: (m) => `The track for 16 January 2027 in the Rakvere football hall. You fly a 5″ racing drone and a lap is ${m} m long. The gates wear the same numbers as on the track map.`,
    fly: 'Fly', plan: 'Plan of the track', failed: 'The track did not load. Refresh the page.',
  },
};
const $ = (id) => document.getElementById(id);
let lang = hzLang() === 'en' ? 'en' : 'et';
let track = null;
let failed = false;

function paint() {
  const w = WORDS[lang];
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
  $('intro').textContent = failed ? w.failed : (track ? w.intro(Math.round(track.lapM)) : '');
  $('plan').setAttribute('aria-label', w.plan);
  $('fly').textContent = w.fly;
  if (track) {
    $('fly').href = `/index.html?map=custom&craft=5inch&fly=1&lang=${lang}#hz=${track.payload}`;
    $('fly').hidden = false;
  }
}

function plan(c) {
  const seen = new Set();
  const marks = c.stations.map((s) => {
    const x = s.structure.x + 50;
    const y = s.structure.z + 32;
    const key = `${s.elementId}`;
    if (seen.has(key)) {
      return '';
    }
    seen.add(key);
    const n = arcticNumber(s.name);
    /* 3 stands right under 5: its number goes to the other side. */
    const label = `<text x="${x + (n === 3 ? -3 : 2.4)}" y="${y + (n === 3 ? 1 : -1.2)}">${n}</text>`;
    if (s.virtual) {
      return `<circle cx="${x}" cy="${y}" r=".6"/>${label}`;
    }
    if (s.elementId === 'CUBE') {
      return `<rect x="${x - 1}" y="${y - 1}" width="2" height="2" style="stroke:#fff;stroke-width:.5"/>`;
    }
    const dx = Math.cos(s.yaw);
    const dy = -Math.sin(s.yaw);
    /* A flag beside its gate has the same number: one of the two says it. */
    return `<line x1="${x - dx}" y1="${y - dy}" x2="${x + dx}" y2="${y + dy}"/>${c.stations.some((q) => q.virtual && q.name.endsWith(` ${n}`)) ? '' : label}`;
  }).join('');
  const line = track.line.map((p, i) => `${i ? 'L' : 'M'}${p[0]} ${64 - p[1]}`).join('');
  $('plan').innerHTML = `<rect x="0" y="0" width="100" height="64"/><path d="${line}Z"/>${marks}`;
}

document.querySelectorAll('[data-lang]').forEach((b) => b.addEventListener('click', () => {
  lang = b.dataset.lang;
  try { localStorage.setItem('hzsim.lang', lang); } catch (e) { /* this visit only */ }
  paint();
}));
paint();
try {
  const r = await fetch('/hobizone/arctic-madness/track.json', { cache: 'no-cache' });
  if (!r.ok) {
    throw new Error(String(r.status));
  }
  track = await r.json();
  plan(courseFromDocument(await decodeTrack(track.payload)));
} catch (e) {
  track = null;
  failed = true;
}
paint();
