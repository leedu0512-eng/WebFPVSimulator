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

`/tracks.json` is not in the repository: Flyday writes it from what tgiFlyDay sends.
Shape: `{ updated, tracks: [{ code, name, savedAt, pieces, lap, pro, beginner, trk? }] }`,
newest first; `pro` / `beginner` are `#hz=` payloads.
