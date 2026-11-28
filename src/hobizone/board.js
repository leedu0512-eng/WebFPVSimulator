/*
 * The HOBIzone leaderboard (Janno 28.11.2026: "let them type in their names"). Every lap the
 * pilot finishes on a club track goes to HOBIzone's portal under the name they typed on the
 * front page, with their best three consecutive laps (3C) so far. The front page shows the board.
 * Nothing is posted without a name, or on a track that didn't come from the club's list.
 *
 * Which track and level is flying comes with the link (#hz=...&code=HZ-...&lv=pro), kept in this
 * browser so a reload still knows. The doors are the portal's (hub contracts), reached on the
 * sim's own host: POST /api/hz/tgiflyday/sim-lap.
 *
 * This file is part of WebFPVSimulator (HOBIzone's copy). WebFPVSimulator is free software:
 * you can redistribute it and/or modify it under the terms of the GNU General Public License
 * as published by the Free Software Foundation, either version 3 of the License, or (at your
 * option) any later version. It is distributed WITHOUT ANY WARRANTY. See the GNU General
 * Public License for more details.
 */
import { readPilotName } from '../share/pilot.js';

const CURRENT_KEY = 'hz.current';
const CLIENT_KEY = 'hz.client';
const CODE_RE = /^HZ-[0-9A-Z]{6}$/;

/* The track and level a #hz= link names, kept for this browser. Called when the link is read. */
export function rememberCurrent(hash) {
  try {
    const p = new URLSearchParams(String(hash || '').replace(/^#/, ''));
    const code = (p.get('code') || '').toUpperCase();
    const level = p.get('lv') === 'beginner' ? 'beginner' : 'pro';
    if (CODE_RE.test(code)) {
      localStorage.setItem(CURRENT_KEY, JSON.stringify({ code, level }));
    } else {
      localStorage.removeItem(CURRENT_KEY);
    }
  } catch (e) {
    /* No storage: nothing is posted, the flight goes on. */
  }
}

export function currentTrack() {
  try {
    const c = JSON.parse(localStorage.getItem(CURRENT_KEY) || 'null');
    return c && CODE_RE.test(c.code) ? c : null;
  } catch (e) {
    return null;
  }
}

function clientId() {
  try {
    let id = localStorage.getItem(CLIENT_KEY);
    if (!id || !/^[0-9a-f]{16}$/.test(id)) {
      const b = new Uint8Array(8);
      crypto.getRandomValues(b);
      id = [...b].map((x) => x.toString(16).padStart(2, '0')).join('');
      localStorage.setItem(CLIENT_KEY, id);
    }
    return id;
  } catch (e) {
    return null;
  }
}

let lastPostAt = 0;
/* A lap just finished. Fire and forget: a board that is down costs nothing in flight. */
export function postLap(lapMs, threeMs = null, { post = fetch, now = Date.now() } = {}) {
  const cur = currentTrack();
  const name = readPilotName();
  if (!cur || !name || !Number.isFinite(lapMs) || lapMs < 4000 || lapMs > 300000 || now - lastPostAt < 3000) {
    return null;
  }
  lastPostAt = now;
  const body = {
    schema: 1,
    track: cur.code,
    level: cur.level,
    name,
    lap_ms: Math.round(lapMs),
    /* Never a 3C the portal would refuse the whole lap for (below three times the lap sent). */
    three_ms: Number.isFinite(threeMs) && threeMs >= 3 * lapMs && threeMs <= 900000 ? Math.round(threeMs) : null,
    client: clientId(),
    at: new Date(now).toISOString(),
  };
  try {
    const p = post('/api/hz/tgiflyday/sim-lap', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(body),
      keepalive: true,
    });
    if (p && typeof p.catch === 'function') {
      p.catch(() => {});
    }
  } catch (e) {
    /* Offline: the lap is just not on the board. */
  }
  return body;
}
