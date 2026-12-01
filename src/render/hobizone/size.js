/*
 * The size of HOBIzone's hall as the room a tgiFlyDay course flies in, in true metres: the
 * carpet (9.5 by 25.6) and its 50 cm strips to the long walls, from the pilots' rail to the
 * black end wall (kept symmetric about the carpet's middle), up to the ceiling's ribs
 * (2.92 m). Pure data, so src/game/trackdoc.js can read it without three.js.
 *
 * This file is part of WebFPVSimulator (HOBIzone's copy), GPLv3 or later. See LICENSE.
 */
/* Behind the pilots' rail the sim has the pit, the build room and the lobby to fly round in too (Janno
 * 1.12.2026: "extend the model when flying in the sim, so kids can play around"), 14.4 m past the rail. The
 * room stays centred on the hall's middle (where the course's gates are placed), so it reaches as far past the
 * black end wall, behind it; room.js puts a solid end wall where the hall's is. */
export const HOBIZONE_BEHIND_RAIL = 14.4;
export const HOBIZONE_ROOM = { width: 9.5 + 2 * 0.5, depth: 2 * (25.6 / 2 + HOBIZONE_BEHIND_RAIL), height: 2.92 };
