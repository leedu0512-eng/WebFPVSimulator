/* The Arctic Madness page: the 3D map (arctic-madness/map.html) and the way in.
 * Part of WebFPVSimulator (HOBIzone's copy), GPLv3 or later. See LICENSE. */
import { hzLang } from '../src/hobizone/i18n.js';
import { PLAN_NOTE } from '../src/hobizone/arctic.js';

const WORDS = {
  et: {
    intro: (m) => `Sellel rajal lennatakse 16. jaanuaril 2027 Rakvere jalgpallihallis. Lendad 5″ rallidrooniga ja ring on ${m} m pikk. Väravatel on samad numbrid mis raja kaardil.`,
    fly: 'Lenda', plan: 'Raja 3D-kaart', failed: 'Raja laadimine ebaõnnestus. Värskenda lehte.',
    album: 'Kuula albumit „A Minute A Day“ Spotifys',
  },
  en: {
    intro: (m) => `The track for 16 January 2027 in the Rakvere football hall. You fly a 5″ racing drone and a lap is ${m} m long. The gates wear the same numbers as on the track map.`,
    fly: 'Fly', plan: '3D map of the track', failed: 'The track did not load. Refresh the page.',
    album: 'Listen to the album “A Minute A Day” on Spotify',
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
  $('plan').textContent = PLAN_NOTE[lang];
  $('map').title = w.plan;
  const src = `/hobizone/arctic-madness/map.html?lang=${lang}`;
  if ($('map').getAttribute('src') !== src) {
    $('map').src = src;
  }
  $('fly').textContent = w.fly;
  $('album').textContent = w.album;
  if (track) {
    $('fly').href = `/index.html?map=custom&craft=5inch&fly=1&lang=${lang}#hz=${track.payload}`;
    $('fly').hidden = false;
  }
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
} catch (e) {
  track = null;
  failed = true;
}
paint();
