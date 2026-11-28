/*
 * HOBIzone's copy (sim.hobizone.org): the club's tracks only. The simulator flies what its
 * front page (/, hobizone.html) links to; WebFPV's other worlds, its public board, its rooms,
 * its mini games and its builder are switched off here rather than deleted, so upstream
 * merges stay small. The full WebFPV is one link away on the front page.
 *
 * This file is part of WebFPVSimulator (HOBIzone's copy). WebFPVSimulator is free software:
 * you can redistribute it and/or modify it under the terms of the GNU General Public License
 * as published by the Free Software Foundation, either version 3 of the License, or (at your
 * option) any later version. It is distributed WITHOUT ANY WARRANTY. See the GNU General
 * Public License for more details.
 */

export const HOBIZONE = true;
/* The front page: where the title screen would have been. */
export const HZ_HOME = '/';

/* Menu rows that lead out of the club's tracks: other tracks and maps, the board, rooms,
 * mini games, the builder, sharing, WebFPV's own support and social links. */
const OFF = new Set([
  'courses', 'freestyle', 'next-track', 'week-fly', 'mode-gate',
  'trackbuilder', 'trackbuilder-new', 'mapbuilder', 'editown', 'remix', 'publishcourse',
  'posttime', 'postrun', 'leaderboard', 'standings', 'standings-fly', 'standings-ghost', 'seat-board', 'map-rate',
  'card-board', 'card-back', 'savecard', 'sharetune', 'tune-share',
  'rooms', 'room-roster', 'room-sheet', 'room-title', 'room-quad', 'room-leave',
  'wishlist', 'wiki', 'support', 'paypal', 'partners', 'instagram', 'tip', 'reportbug',
  'goats-out', 'quad', 'feel',
]);

/* The rows a menu shows in HOBIzone's copy: the ones that lead elsewhere go, a section heading
 * left with nothing under it goes, and the way out goes back to the front page. */
export function hzItems(screen, items) {
  if (!HOBIZONE || !Array.isArray(items)) {
    return items;
  }
  const kept = items.filter((it) => !(it && ((typeof it.action === 'string' && (OFF.has(it.action) || it.action.startsWith('fight-')))
    /* Acro only (Janno 28.11.2026: "no angle mode in the sim"): no Flight mode row anywhere. */
    || it.label === 'Flight mode')));
  const out = [];
  for (let i = 0; i < kept.length; i += 1) {
    const it = kept[i];
    if (it && it.section) {
      const next = kept[i + 1];
      if (!next || next.section) {
        continue;
      }
    }
    out.push(it && it.action === 'title' ? { ...it, label: 'Back to the HOBIzone tracks', note: 'The club\'s tracks: this week\'s and the earlier ones.' } : it);
  }
  return out;
}

/* Boot: the simulator only opens on a track link. Anything else goes to the front page. */
export function hzBootRedirect() {
  if (!HOBIZONE) {
    return false;
  }
  const q = new URLSearchParams(window.location.search);
  const linked = /(^|[#&])hz=/.test(window.location.hash) || (q.get('map') === 'custom' && q.get('fly') === '1');
  const harness = q.has('harness') || q.has('test') || window.__simTest === true;
  if (!linked && !harness) {
    window.location.replace(HZ_HOME);
    return true;
  }
  return false;
}

/* The HOBIzone mark in the corner, a way home from anywhere in the simulator. */
export function hzMark() {
  if (!HOBIZONE || document.querySelector('.hz-mark')) {
    return;
  }
  const a = document.createElement('a');
  a.className = 'hz-mark';
  a.href = HZ_HOME;
  a.title = 'HOBIzone tracks';
  a.setAttribute('aria-label', 'HOBIzone tracks');
  /* The club's own logo (the website's file, hobizone/img), never the name typed out (Janno 28.11.2026). */
  const img = document.createElement('img');
  img.src = '/hobizone/img/logo-on-dark.svg';
  img.alt = 'HOBIzone';
  a.appendChild(img);
  document.body.appendChild(a);
}
