/*
 * Arctic Madness / FAI World Cup Rakvere (Janno 31.12.2026): a five inch track in its own hall, not the club's.
 * What the simulator has to know about it, no three.js: which course it is, and the hall's size in the frame of the
 * hand-over (metres; fx along the pitch from the pit end, fy across it from the pilots' side).
 *
 * This file is part of WebFPVSimulator (HOBIzone's copy), GPLv3 or later. See LICENSE.
 */
export const ARCTIC_SERIES = 'Arctic Madness';
export const isArctic = (course) => Boolean(course && course.trackClass === 'full' && course.series === ARCTIC_SERIES);

/* Its own song, Janno's (31.12.2026), in place of the flight crate: assets/music/arctic-madness.mp3, mp3 only. */
export const ARCTIC_RECORD = { id: 'arctic-madness', name: 'Arctic Madness', ext: 'mp3' };

/* The hall about the pitch's middle (50, 32), which is the scene's middle. Eaves are an estimate from photos. */
export const VENUE = { fx: [-6.2, 106.2], fy: [-5.1, 69.1], eaves: 11, ridge: 20 };

/* Janno's own number for a piece ("Gate 14"), the one on his map; he talks in these. */
export const arcticNumber = (name) => Number(/ (\d+)$/.exec(name || '')?.[1]) || null;
