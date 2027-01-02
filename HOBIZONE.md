# HOBIzone's copy

This branch (`hobizone`) is HOBIzone's copy of WebFPVSimulator, served at sim.hobizone.org
from Flyday, HOBIzone's own server. Upstream: https://github.com/Mathew-Harvey/WebFPVSimulator
(remote `upstream`). Licence unchanged: GPLv3 or later.

What is different from upstream, all of it kept small so upstream merges stay easy:

- `hobizone.html`: the front page (nginx serves it at `/`). Lists the club's tracks from
  `/tracks.json` (this week's first, Pro and Beginner, a .trk download), and links out to the
  full WebFPV at https://webfpv.org/sim/. Estonian and English.
- `src/share/hobizone.js` + a few lines in `src/main.js`: a track in the link's fragment as
  `#hz=<z.payload>` (the same payload a builder `#track=` link carries) is seated as a stock
  track and flown at once. Never published to WebFPV's board.
- `src/render/hobizone/`: the club's hall (walls, ceiling, the RC track's jumps and tubes,
  benches, the pilots' rail) drawn in place of the whoop room for a course whose document's
  `credit.series` is `HOBIzone`, plus solid boxes for the jumps and benches. `hall.js` and
  `hall3d.js` are copies of tgiFlyDay's `web/assets/hall.js` and `hall3d.js` (Janno Siimar's
  code, given here under the GPL): copy them again when the hall changes there.
  Hooks: three lines in `src/render/scene.js` (`hobizoneHall`), a branch in `roomOf` in
  `src/game/trackdoc.js` (the room is the hall's size, `size.js`).
- `vendor/three@0.160.0/`: three.js served from this site instead of jsdelivr (the paths in
  `src/fresh.js` and the HTML import maps point at `/vendor/three@0.160.0/`).
- `hobizone/`: the front page's fonts (OFL) and icons, and `SOURCE.html` (where the source is).
- `src/hobizone/mode.js` (Janno 28.11.2026: "make the sim our own"): the simulator opens only on a club
  track link (anything else goes to `/`, the front page); menus drop every row that leads out of the
  club's tracks (other maps and tracks, the board, rooms, mini games, the builder, sharing, WebFPV's
  feedback and support links), and "Quit to title" is "Back to the HOBIzone tracks" (goes to `/`).
  Acro only (Janno 28.11.2026: "no angle mode in the sim"): `wantAngleMode` in main.js always says no,
  M does nothing, settings are normalised to Acro, and no Flight mode row shows.
  Hooks: `items()` and `act()` in `src/ui/ui.js`, the boot in `src/main.js`. A HOBIzone mark in the
  corner links home. WebFPV's code for all of it is still there, switched off.
- Visit counting: HOBIzone's own Umami on Flyday (website ID eb2984a3-..., no cookies, `data-domains="sim.hobizone.org"`) on `hobizone.html` and `index.html`; the site's CSP must allow https://hobizone.org in script-src and connect-src.
- Leaderboard (Janno 28.11.2026: "let them type in their names"): the front page has a pilot name field
  (stored as the simulator's own `webfpv.pilot.name`; Estonian letters allowed, `src/share/pilot.js`)
  and this week's board (Pro / Beginner, best lap and best 3C) from `GET /api/hz/tgiflyday/sim-board`.
  Track links carry `&code=HZ-...&lv=pro|beginner`; `src/hobizone/board.js` keeps them and posts every
  finished lap with the 3C so far to `POST /api/hz/tgiflyday/sim-lap` (hook in `ghostOnRaceStep`,
  src/main.js). Both doors are the portal's, proxied on the sim's host. No name, no post.
- `hobizone/sim.css`: HOBIzone's look over the simulator (black, orange, white; Archivo and Big
  Shoulders), Report bug hidden (it reports to WebFPV). index.html's hard-coded pink is now
  `var(--sakura)` (which sim.css makes orange); its title, description, icons and share card say
  HOBIzone sim.

`/tracks.json` is not in the repository: Flyday writes it from what tgiFlyDay sends.
Shape: `{ updated, tracks: [{ code, name, savedAt, pieces, lap, pro, beginner, trk? }] }`,
newest first; `pro` / `beginner` are `#hz=` payloads.

Arctic Madness / FAI World Cup Rakvere (Janno 31.12.2026), a five inch track in its own hall, public since he said so the same day:

- `hobizone/arctic-madness.html` (+ `.js`): the way in, linked from the front page (`hobizone.html`). The track and the logos on the turf are
  `hobizone/arctic-madness/*.json`, written by `scripts/hz-arctic-build.mjs` from the hand-over's data. Gate sizes are written
  smaller by GATE_SCALE, so they stand at their real size. No track code, so nothing goes to the leaderboard.
- `hobizone/arctic-madness/map.html`: the 3D map on that page, in an iframe. It is the track chat's own map, written by
  `node scripts/hz-arctic-map.mjs <map-source.html>`: our fonts and three.js r128, Estonian and English, no guide panel.
- `src/render/hobizone/arctic.js`: the hall, the nets, the cube's sides and the blue obstacle, in place of the paddock for a course
  whose `credit.series` is `Arctic Madness` (`src/hobizone/arctic.js`). Hooks: `arctic` and `noPaddock` in `src/render/scene.js`
  (gates wear Janno's own numbers there too), one test in `nearbyApertureTravel` (`src/trackbuilder/faces.js`).
- The hall wears the 3D map's colours (Janno 31.12.2026): navy turf, walls and roof, pale beams and lines. `NAVY` and
  `paintFloor` in `src/render/hobizone/arctic.js`. The gates are the map's too: slim white
  frames with a blue glow and Janno's number, the start gate orange (`dressArcticGate`), flags blue, black and white (`arcticSail`).
- Its own songs (Janno 31.12.2026), the album A Minute A Day by RageQuit & L'Aditif, in the album's order, round and round, in
  place of the flight crate: `assets/music/arctic-madness.mp3`, `ard-aint-nothin-like-ice-original.mp3`,
  `ard-aint-nothin-like-ice-3.mp3` (the Stadium Remix), `thought-i-knew-the-rules-original.mp3`,
  `thought-i-knew-the-rules.mp3` (the L'Aditif Remix), `champ-in-the-snow.mp3`, `a-minute-a-day.mp3`.
  `ARCTIC_RECORD` in `src/hobizone/arctic.js`, `record` on the view, `setHouse` in `src/render/music.js`. The menus and the
  Music track setting are as before. The way-in page links to the album on Spotify (Janno 02.01.2027).
- The FAI banner on the back wall is the track chat's picture, `hobizone/arctic-madness/back-wall-banner.png`.
- The disclaimer that this is a plan (Janno 31.12.2026): `PLAN_NOTE` in `src/hobizone/arctic.js`, on the page under the map and in
  the simulator for the first 15 seconds of a flight and while paused (`showPlanNote`, two calls in `src/main.js`).
- Test: `node scripts/hz-arctic-selftest.mjs` flies the drawn line and counts the laps.
