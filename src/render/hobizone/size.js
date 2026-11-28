/*
 * The size of HOBIzone's hall as the room a tgiFlyDay course flies in, in true metres: the
 * carpet (9.5 by 25.6) and its 50 cm strips to the long walls, from the pilots' rail to the
 * black end wall (kept symmetric about the carpet's middle), up to the ceiling's ribs
 * (2.92 m). Pure data, so src/game/trackdoc.js can read it without three.js.
 *
 * This file is part of WebFPVSimulator (HOBIzone's copy), GPLv3 or later. See LICENSE.
 */
export const HOBIZONE_ROOM = { width: 9.5 + 2 * 0.5, depth: 25.6 + 2 * 0.35, height: 2.92 };
