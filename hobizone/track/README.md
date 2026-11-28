# Track viewer (copied from tgiFlyDay)

The 3D hall and floor plan of a HOBIzone track, as on the club's kiosk, without the editor. Copied as is from
the tgiFlyDay repository (web/trackview.html and web/assets/) by `node tools/copy-viewer.mjs <this folder>`.
Don't edit it here: change it in tgiFlyDay and copy it again.

- `index.html#t=<packed track>`: that track. Without it: the newest track in /tracks.json that carries its `doc`.
- `?plan=1`: only the floor plan (turned to fill a landscape box). `?back=1`: a Close button. `?lang=et|en`.
- three.js r128 (MIT, assets/vendor/LICENSE-three.txt); fonts under the SIL Open Font License (assets/fonts).
