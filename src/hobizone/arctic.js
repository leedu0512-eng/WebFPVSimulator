/*
 * Arctic Madness / FAI World Cup Rakvere (Janno 31.12.2026): a five inch track in its own hall, not the club's.
 * What the simulator has to know about it, no three.js: which course it is, and the hall's size in the frame of the
 * hand-over (metres; fx along the pitch from the pit end, fy across it from the pilots' side).
 *
 * This file is part of WebFPVSimulator (HOBIzone's copy), GPLv3 or later. See LICENSE.
 */
import { hzLang } from './i18n.js';

export const ARCTIC_SERIES = 'Arctic Madness';
export const isArctic = (course) => Boolean(course && course.trackClass === 'full' && course.series === ARCTIC_SERIES);

/* Its own songs, Janno's (31.12.2026), one after the other in place of the flight crate: assets/music/<id>.mp3, mp3 only. */
export const ARCTIC_RECORD = [
  { id: 'arctic-madness', name: 'Arctic Madness', ext: 'mp3' },
  { id: 'ard-aint-nothin-like-ice-original', name: 'Ard Ain\'t Nothin\' Like Ice (Original)', ext: 'mp3' },
  { id: 'ard-aint-nothin-like-ice-3', name: 'Ard Ain\'t Nothin\' Like Ice (Stadium Remix)', ext: 'mp3' },
  { id: 'thought-i-knew-the-rules-original', name: 'Thought I Knew The Rules', ext: 'mp3' },
  { id: 'thought-i-knew-the-rules', name: 'Thought I Knew The Rules (L\'Aditif Remix)', ext: 'mp3' },
  { id: 'champ-in-the-snow', name: 'Champ in the Snow', ext: 'mp3' },
  { id: 'a-minute-a-day', name: 'A Minute A Day', ext: 'mp3' },
];

/* The hall about the pitch's middle (50, 32), which is the scene's middle. Eaves are an estimate from photos. */
export const VENUE = { fx: [-6.2, 106.2], fy: [-5.1, 69.1], eaves: 11, ridge: 20 };

/* Janno, 31.12.2026: "in the sim, please add a little disclaimer". The page says the same (hobizone/arctic-madness.js). */
export const PLAN_NOTE = {
  et: 'See on raja plaan. Võistluspäeval võib rada sellest veidi erineda, aga mitte oluliselt.',
  en: 'This is a plan. The actual track on race day may differ slightly, but not significantly.',
};
const NOTE_MS = 15000;
let note = null;
let noteUntil = 0;

/* The disclaimer in the simulator: the first seconds of a flight and whenever it is paused. */
export function showPlanNote(on, screen) {
  if (!on) {
    if (note) {
      note.hidden = true;
    }
    return;
  }
  if (!note) {
    note = document.createElement('p');
    note.className = 'hz-plan-note';
    note.textContent = PLAN_NOTE[hzLang() === 'en' ? 'en' : 'et'];
    document.body.appendChild(note);
  }
  if (screen === 'flight' && !noteUntil) {
    noteUntil = performance.now() + NOTE_MS;
    setTimeout(() => note.classList.add('is-over'), NOTE_MS);
  }
  note.classList.toggle('is-paused', screen === 'paused');
  note.hidden = screen !== 'flight' && screen !== 'paused';
}

/* Janno's own number for a piece ("Gate 14"), the one on his map; he talks in these. */
export const arcticNumber = (name) => Number(/ (\d+)$/.exec(name || '')?.[1]) || null;
