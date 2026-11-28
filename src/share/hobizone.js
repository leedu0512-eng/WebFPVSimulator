/*
 * hobizone.js: a HOBIzone track from tgiFlyDay, opened from a link and flown here only.
 *
 * sim.hobizone.org is HOBIzone's copy of this simulator: it flies the club's own tracks,
 * made in tgiFlyDay's track editor for the club's hall. A track arrives in the FRAGMENT of
 * the link (a browser never sends the fragment to a server):
 *
 *   https://sim.hobizone.org/?map=custom&craft=whoop65&fly=1#hz=<payload>
 *
 * The payload is the one a #track= link carries (sharelink.js): `z.` and the raw deflate of
 * the document's text, base64url. The document is in this simulator's own track format
 * (tgiFlyDay writes it, its toWebFPV). Unlike a TinyLaps track it is NOT published to the
 * board: it is seated as a stock track (not on the board, takes no board time), so the
 * club's tracks stay the club's.
 *
 * READING ONE IS HOSTILE INPUT: decodeTrack caps what inflates and readDocument checks
 * the document like any other.
 *
 * This file is part of WebFPVSimulator (HOBIzone's copy).
 *
 * WebFPVSimulator is free software: you can redistribute it and/or modify it under the
 * terms of the GNU General Public License as published by the Free Software Foundation,
 * either version 3 of the License, or (at your option) any later version. It is
 * distributed WITHOUT ANY WARRANTY. See the GNU General Public License for more details.
 */

import { decodeTrack } from '../trackbuilder/sharelink.js';
import { writeShareImport } from './session.js';
import { rememberCurrent } from '../hobizone/board.js';

export const HOBIZONE_KEY = 'hz';
const MAX_HASH = 1024 * 1024;

/* The payload a fragment carries, or null. `hash` is what location.hash gives. */
export function hobizoneFromHash(hash) {
  if (typeof hash !== 'string' || !hash || hash.length > MAX_HASH) {
    return null;
  }
  return new URLSearchParams(hash.replace(/^#/, '')).get(HOBIZONE_KEY) || null;
}

/* FNV-1a over the payload: the same track is the same seat id. A name, not security. */
function hashText(text) {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i += 1) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h.toString(16).padStart(8, '0');
}

/*
 * A HOBIzone track in this page's address becomes the course it will fly. Returns
 * { share } with the seat that was written, null when the address carries none, and
 * throws with a sentence for the banner when it carries one that cannot be flown.
 */
export async function adoptHobizoneFromLocation() {
  const payload = hobizoneFromHash(window.location.hash);
  if (!payload) {
    return null;
  }
  rememberCurrent(window.location.hash);
  const doc = await decodeTrack(payload);
  if (!doc) {
    throw new Error('That HOBIzone track link was cut short or damaged. Open it again from sim.hobizone.org.');
  }
  const id = `hobizone-${hashText(payload)}`;
  doc.id = `trk-hz-${hashText(payload)}`;
  const share = {
    id,
    name: doc.name || 'HOBIzone track',
    author: 'HOBIzone',
    board: '',
    document: doc,
    stock: true,
  };
  if (!writeShareImport(share)) {
    throw new Error('This browser would not store that track, so it cannot be flown here.');
  }
  try {
    const url = new URL(window.location.href);
    url.hash = '';
    history.replaceState(history.state, '', url);
  } catch (e) {
    /* No address to tidy. The seat is written either way. */
  }
  return { share };
}
