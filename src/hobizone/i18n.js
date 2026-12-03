/*
 * Estonian for HOBIzone's copy (Janno 28.11.2026: "what about the estonian version?"). The shell stays
 * written in English; in Estonian every text node, and every title, placeholder and aria-label, that
 * matches a key here exactly (trimmed, line by line) or one of the patterns is swapped as it appears
 * (a MutationObserver), the way tgiFlyDay does it. A text with no key stays English. The language is the
 * front page's choice (localStorage hzsim.lang, ?lang=et|en overrides; first visit: the browser's).
 *
 * This file is part of WebFPVSimulator (HOBIzone's copy). WebFPVSimulator is free software:
 * you can redistribute it and/or modify it under the terms of the GNU General Public License
 * as published by the Free Software Foundation, either version 3 of the License, or (at your
 * option) any later version. It is distributed WITHOUT ANY WARRANTY. See the GNU General
 * Public License for more details.
 */

export function hzLang() {
  let lang = 'et';
  try { lang = localStorage.getItem('hzsim.lang') || (/^et\b/i.test(navigator.language || '') ? 'et' : 'en'); } catch (e) { /* no storage */ }
  const q = new URLSearchParams(location.search).get('lang');
  if (q === 'et' || q === 'en') {
    lang = q;
    try { localStorage.setItem('hzsim.lang', q); } catch (e) { /* no storage */ }
  }
  return lang;
}

// reviewed by an Estonian speaker (Janno 28.11.2026: sim-estonian-translations-revised.md)
const ET = {
  "Lap": "Ring",
  "No record yet": "Rekordit veel pole",
  "Pack": "Aku",
  "Acro": "Acro",
  "above the ground": "maapinnast",
  "Throttle": "Gaas",
  "Yaw, throttle": "Yaw, gaas",
  "Roll, pitch": "Roll, Pitch",
  "Floaty": "Hõljuv",
  "Sinky": "Vajuv",
  "Flat": "Lauge",
  "Steep": "Järsk",
  "Pause": "Paus",
  "Paused": "Pausil",
  "Throttle up to take off": "Anna gaasi ja tõuse õhku",
  "The green gate starts your lap": "Ring algab rohelisest väravast",
  "Non stop: best three in a row kept. The green gate starts your lap": "Lenda järjest. Kirja läheb parim 3C. Ring algab rohelisest väravast",
  "Practice: no lap limit. The green gate starts your lap": "Trenn: lenda nii palju ringe, kui tahad. Ring algab rohelisest väravast",
  "Music muted": "Muusika vaigistatud",
  "Move": "Liigu",
  "Choose": "Vali",
  "Back": "Tagasi",
  "Adjust": "Muuda",
  "Resume": "Jätka",
  "Restart run": "Alusta sõitu uuesti",
  "Ghost": "Ghost",
  "Your best lap": "Sinu parim ring",
  "Your previous lap": "Sinu eelmine ring",
  "Does it feel wrong?": "Lendab kuidagi imelikult?",
  "Tune": "Häälestus",
  "Betaflight default": "Betaflighti algseaded",
  "Rates": "Pöördekiirused",
  "Weight": "Kaal",
  "Elsewhere": "Mujale",
  "Settings": "Seaded",
  "Back to the HOBIzone tracks": "Tagasi HOBIzone'i radadele",
  "No lap on record this session yet. Finish one and it flies beside you as a translucent pacer.": "Lenda kõigepealt üks ring lõpuni. Siis saad oma ghost'iga mõõtu võtta: poolläbipaistev droon kordab sinu lendu.",
  "How hard the flight controller works. Kept for each tune.": "Kui jõuliselt lennukontroller drooni juhib. Igal häälestusel on oma väärtused.",
  "Betaflight default, as it ships. Read back from the module; the notch is stock 4.5.1.": "Betaflighti algseaded, otse moodulist. Märgitud algväärtus vastab versioonile 4.5.1.",
  "Roll": "Roll",
  "Pitch": "Pitch",
  "Yaw": "Yaw",
  "Set PIDs directly": "Sisesta PID-id käsitsi",
  "Off": "Väljas",
  "On": "Sees",
  "Betaflight's tuning sliders": "Betaflighti häälestusliugurid",
  "Master multiplier": "Üldkordaja",
  "Tracking, P and I": "Juhtkäskude järgimine, P ja I",
  "Drift and wobble, I": "Triiv ja kõikumine, I",
  "Damping, D": "Summutus, D",
  "Dynamic damping, D max": "Dünaamiline summutus, D max",
  "Stick response, FF": "Reaktsioon kangile, FF",
  "Pitch tracking": "Pitch'i järgimine",
  "Pitch damping": "Pitch'i summutus",
  "Firmware bench": "Püsivara töökoda",
  "Back to the tune's own values": "Taasta selle häälestuse algväärtused",
  "Your edits": "Sinu muudatused",
  "Stock": "Algne",
  "Everything below belongs to this one, and each tune keeps its own adjustment. Stock is the only tune shipped. Edit one on Firmware bench and save it, and it joins this row as Your edits. Changing it during a run puts the quad back on the start line.": "Allolevad seaded kuuluvad valitud häälestusele. Iga häälestuse muudatused jäävad eraldi meelde. Alguses on valikus ainult „Algne“. Ava „Püsivara töökoda“, muuda seadeid ja salvesta. Sinu versioon lisandub siia nimega „Sinu muudatused“. Kui vahetad häälestust sõidu ajal, läheb droon tagasi starti.",
  "Off. The sliders below drive the PIDs through the firmware's own simplified tuning. Turn this on to type every value yourself, starting from exactly what is flying now.": "Väljas. Allolevad liugurid muudavad PID-e püsivara lihtsustatud häälestuse kaudu. Lülita sisse, kui tahad iga väärtuse ise sisestada. Alustad samadest väärtustest, millega praegu lendad.",
  "How far the sticks turn the quad. They stay when you switch tunes.": "Kui kiiresti droon kangi liigutades pöörab. Häälestust vahetades jäävad need seaded samaks.",
  "deg/s": "°/s",
  "Full stick": "Kang põhjas",
  "Hover sits at": "Hõljumiseks gaasi",
  "Stick path": "Kangi sisend",
  "Keyboard": "Klaviatuur",
  "Preset": "Profiil",
  "None saved": "Salvestatud profiile pole",
  "Rates type": "Pöördekiiruste tüüp",
  "Separate pitch": "Pitch eraldi",
  "Roll and pitch": "Roll ja Pitch",
  "Centre sensitivity": "Tundlikkus keskasendi ümber",
  "Max rate": "Suurim pöördekiirus",
  "Expo": "Expo",
  "Camera angle": "Kaamera nurk",
  "Field of view": "Vaateväli",
  "Wide": "Lai",
  "Throttle limit": "Gaasipiirang",
  "Throttle mid": "Gaasi keskpunkt",
  "Throttle expo": "Gaasi expo",
  "Presets": "Profiilid",
  "Save as preset": "Salvesta profiilina",
  "Delete preset": "Kustuta profiil",
  "Revert to defaults": "Taasta algseaded",
  "A key is not a stick. Holding one ramps the stick to 34 percent and stays there until about three quarters of a second, then stretches to full at one and a quarter. So the rates below are the rates a RADIO would fly: a tap reaches roughly a third of them, which is why keyboard flight feels firmer and slower to bite than the numbers say. A gamepad or a radio in USB joystick mode gets the whole curve. And a key race starts in Angle, which ignores this curve: Keyboard races under Quad, or M in flight, makes it Acro.": "Klahvi all hoides kasvab sisend algul 34%-ni kangi täisliikumisest. Seal püsib see umbes 0,75 sekundini ja jõuab 1,25 sekundi juures 100%-ni. Aega loetakse vajutuse algusest. Allolevad pöördekiirused kehtivad puldiga lennates. Lühikese klahvivajutusega saad neist kätte umbes kolmandiku. Seepärast tundub juhtimine klaviatuuriga jäigem ja droon reageerib aeglasemalt, kui numbrite järgi eeldaks. Mängupuldi või USB-juhtkangi režiimis raadiopuldiga saad kasutada kogu kõverat.",
  "How heavy the quad feels. Right is heavier: it drops when you chop the throttle and stops hanging at the top of a jump. Left is lighter, and it floats. 100 is the quad as it ships; changing it mid lap voids the lap, and a lap flown off 100 goes on the public board with its weight beside your name.": "Siit saad muuta, kui raske droon lennates tundub. Liugurit paremale lükates muutub droon raskemaks: gaasi maha võttes vajub kiiremini alla ega jää tõusu tipus hõljuma. Vasakule lükates muutub droon kergemaks ja hõljub kauem. 100% on algne kaal. Kui muudad kaalu ringi ajal, see ring ei loe. Muu kaaluga lennates on kasutatud kaal avalikus edetabelis sinu nime kõrval näha.",
  "You, your radio and your rates, the picture and the sound.": "Sina, sinu pult, pöördekiirused, pilt ja heli.",
  "Your name, your radio, graphics and sound.": "Sinu nimi, pult, graafika ja heli.",
  "Flying": "Lendamine",
  "3D mode": "3D-režiim",
  "Realistic physics": "Realistlik füüsika",
  "Camera": "Kaamera",
  "Fisheye": "Kalasilm",
  "Slight": "Kerge",
  "Medium": "Keskmine",
  "Strong": "Tugev",
  "You": "Sina",
  "Your name": "Sinu nimi",
  "Not set": "Määramata",
  "Sticks": "Juhtkangid",
  "Choose joystick": "Vali pult",
  "Calibrate sticks": "Kalibreeri juhtkangid",
  "Check sticks": "Kontrolli juhtkange",
  "Stick help": "Juhtkangide juhend",
  "Stick mode": "Juhtkangide paigutus",
  "Keyboard throttle": "Gaas klaviatuuriga",
  "Springs back": "Naaseb algasendisse",
  "Stays put": "Jääb paigale",
  "Stick deadzone": "Juhtkangi surnud ala",
  "Auto": "Automaatne",
  "Small": "Väike",
  "Large": "Suur",
  "Gamepad throttle": "Gaas mängupuldiga",
  "Upper half": "Ülemine pool",
  "Prop wash": "Propwash",
  "Radio link": "Raadioside",
  "Perfect (no radio)": "Ideaalne (ilma raadiota)",
  "Flight feel": "Lennutunnetus",
  "Advanced flight feel tuning": "Täpsemad lennuseaded",
  "Screen": "Ekraan",
  "Graphics": "Graafika",
  "Low": "Madal",
  "High": "Kõrge",
  "Shadows": "Varjud",
  "Race time": "Kellaaeg",
  "Track": "Rada",
  "Day": "Päev",
  "Night": "Öö",
  "Advanced": "Täpsemad seaded",
  "Fullscreen in flight": "Täisekraan lennu ajal",
  "Manga and scoring": "Manga ja punktiarvestus",
  "Clean FPV": "Puhas FPV-vaade",
  "Crosshairs": "Sihik",
  "Wings": "Tiivad",
  "Cross": "Rist",
  "Dot": "Punkt",
  "Show FPS": "Näita FPS-i",
  "Stick overlay": "Juhtkangide näidik",
  "Next gate cue": "Järgmise värava tähis",
  "Race line": "Lennujoon",
  "Sound": "Heli",
  "Volume": "Helitugevus",
  "Motors": "Mootorid",
  "Wind": "Tuul",
  "Music": "Muusika",
  "Effects": "Efektid",
  "Callouts": "Teadustused",
  "Music track": "Muusikalugu",
  "Rotation": "Lood vaheldumisi",
  "Off: normal flying, the motors spin one way and the bottom of the throttle is idle. Turn it on for reversible motors, the way 3D pilots fly: throttle in the middle is no thrust and below it flies you upside down. It takes two presses to turn on. Changing it during a run puts the quad back on the start line.": "Väljas: tavalend. Mootorid pöörlevad ühtpidi ja gaasikangi alumises asendis töötavad tühikäigul. 3D-režiimis saavad mootorid pöörlemissuunda vahetada. Gaasikangi keskasendis tõukejõudu pole. Sellest allpool saad lennata selili. Sisselülitamiseks vajuta kaks korda. Kui muudad režiimi sõidu ajal, läheb droon tagasi starti.",
  "Best lap": "Parim ring",
  "Best three consecutive": "Parim 3C",
  "Best three laps": "Parimad kolm ringi",
  "Clean laps total": "Puhtaid ringe kokku",
  "Clean": "Puhas",
  "First record on this track": "Selle raja esimene rekord",
  "First record": "Esimene rekord",
  "Lap time": "Ringiaeg",
  "Matched the record": "Kordasid rekordit",
  "Matched": "Sama aeg",
  "New best": "Uus parim aeg",
  "New track record": "Uus rajarekord",
  "No void": "Ring loeb",
  "No voids": "Tühistatud ringe pole",
  "Run complete": "Sõit läbi",
  "Run ended": "Sõit lõppes",
  "This track": "Sellel rajal",
  "Total": "Kokku",
  "Fly again": "Lenda veel",
  "Back to title": "Avalehele",
  "Next track": "Järgmine rada",
  // the first-flight guide (src/ui/firstflight.js), 03.12.2026
  "Ease the throttle up to take off": "Õhkutõusuks anna tasa gaasi",
  "Low and slow, the room is small": "Madalalt ja aeglaselt, ruum on väike",
  "Through. The next gate turns green": "Läbi! Järgmine värav läheb roheliseks",
  "Red is the same gate, wrong side": "Punane on sama värav, aga vale pool",
  "No gates here. Fly where you like": "Siin väravaid pole. Lenda, kuhu tahad",
  "Angle levels itself. M for Acro": "Angle loodib end ise. M vahetab Acro peale",
  "Acro holds its attitude. M for Angle": "Acro hoiab asendit. M vahetab Angle peale",
  "Angle levels itself when you let go": "Angle loodib end, kui kangi lahti lased",
  "Acro holds its attitude when you let go": "Acro hoiab asendit, kui kangi lahti lased",
  "R puts you back on the line. Escape pauses": "R viib tagasi stardijoonele, Esc paneb pausile",
  "R puts you back on the start. Escape pauses": "R viib tagasi starti, Esc paneb pausile",
  "Pause, then Restart puts you back on the line": "Peata sõit ja „Alusta sõitu uuesti“ viib tagasi stardijoonele",
  "Pause, then Restart puts you back on the start": "Peata sõit ja „Alusta sõitu uuesti“ viib tagasi starti",
};
// titles and aria-labels that differ from the same words as text (the music player's "Next track" is a song)
const ET_ATTR = {
  "Weight, how heavy the quad feels": "Kaal: kui raske droon lennates tundub",
  "Camera angle, how far the camera tilts up": "Kaamera nurk: kui palju on kaamera üles kallutatud",
  "Escape also pauses.": "Pausile saad ka Esc-klahviga.",
  "Previous track": "Eelmine lugu",
  "Next track": "Järgmine lugu",
  "HOBIzone tracks": "HOBIzone'i rajad",
  "Weight value": "Kaalu väärtus",
};
const tx = (s) => ET[s] ?? null;
const SIDE = { left: 'vasak', right: 'parem' };
const SIDE_G = { left: 'vasaku', right: 'parema' };
const KEY_P = { W: 'W-d', 'the up arrow': 'üles-nooleklahvi' };   // what you hold down (partitive)
const KEY_C = { W: 'W-ga', 'the up arrow': 'üles-nooleklahviga' }; // what you tip with
const PATTERNS = [
  // two results texts that came after the review (28.11.2026): to check with the reviewer
  [/^Best lap (.+), a track record$/, (m) => `Parim ring ${m[1]}, rajarekord`],
  [/^Fastest$/i, () => 'Kiireim'],
  [/^Gate (\d+) of (\d+)$/, (m) => `Värav ${m[1]}/${m[2]}`],
  [/^(\d+(?:\.\d+)?) volts$/, (m) => `${m[1].replace('.', ',')} V`],
  [/^Weight (\d+)%$/, (m) => `Kaal ${m[1]}%`],
  [/^Camera angle (-?\d+)°$/, (m) => `Kaamera nurk ${m[1]}°`],
  [/^Hold (.+) to take off$/, (m) => `Hoia õhkutõusuks ${KEY_P[m[1]] ?? m[1]} all`],
  // the first-flight guide (src/ui/firstflight.js), 03.12.2026
  [/^Push the (left|right) plate up to take off$/, (m) => `Õhkutõusuks lükka ${SIDE[m[1]]} plaat üles`],
  [/^Push the (left|right) plate up, then throttle on the (left|right)$/, (m) => `Lükka ${SIDE[m[1]]} plaat üles ja anna ${SIDE_G[m[2]]} plaadiga gaasi`],
  [/^Ease the (left|right) stick forward, then throttle$/, (m) => `Lükka ${SIDE[m[1]]} kang tasa ette ja anna gaasi`],
  [/^Tip forward with (.+), then throttle$/, (m) => `Kalluta ${KEY_C[m[1]] ?? m[1]} ette ja anna gaasi`],
  [/^Gate by gate\. (.+)$/, (m) => `Värav värava järel. ${line(m[1]).trim()}`],
  [/^(\d+(?:\.\d+)?)% stick$/, (m) => `${m[1].replace('.', ',')}% kangi käigust`],
  [/^(\d+) deg\/s$/, (m) => `${m[1]} °/s`],
  [/^Mode (\d)$/, (m) => `Režiim ${m[1]}`],
  [/^Lap (\d+)$/, (m) => `${m[1]}. ring`],
  [/^Equals the record\s+(.+)$/, (m) => `Kordasid rekordit: ${m[1]}`],
  [/^(.+)\. Click to mute\.$/, (m) => `${m[1]}. Klõpsa heli vaigistamiseks.`],
  [/^(.+)\. Click to unmute\.$/, (m) => `${m[1]}. Klõpsa heli taastamiseks.`],
  [/^Increase (.+)$/, (m) => `Suurenda: ${tx(m[1]) ?? m[1]}`],
  [/^Decrease (.+)$/, (m) => `Vähenda: ${tx(m[1]) ?? m[1]}`],
  [/^(.+) value$/, (m) => (tx(m[1]) ? `${tx(m[1])}: väärtus` : null)],
];

function line(s, attr) {
  const t = s.trim();
  if (!t) return s;
  const hit = (attr ? ET_ATTR[t] : undefined) ?? ET[t];
  let out = hit ?? null;
  if (out == null) for (const [re, f] of PATTERNS) { const m = t.match(re); if (m) { out = f(m); if (out != null) break; } }
  if (out == null) return s;
  return s.replace(t, out);
}
export function translate(s, attr = false) {
  return s.includes('\n') ? s.split('\n').map((l) => line(l, attr)).join('\n') : line(s, attr);
}

const ATTRS = ['title', 'placeholder', 'aria-label'];
/** Start swapping in Estonian, if that is the language. */
export function startHzI18n() {
  const lang = hzLang();
  document.documentElement.lang = lang;
  document.documentElement.setAttribute('translate', 'no');
  if (lang !== 'et') return;
  const written = new WeakMap();   // node -> the text we put there, so our own change is left alone
  const doText = (n) => {
    const v = n.nodeValue;
    if (!v || written.get(n) === v) return;
    const p = n.parentElement;
    if (!p || p.closest('script,style,[data-no-i18n]')) return;
    const t = translate(v);
    if (t !== v) { written.set(n, t); n.nodeValue = t; }
  };
  const doAttrs = (el) => {
    if (el.closest('[data-no-i18n]')) return;
    for (const a of ATTRS) {
      const v = el.getAttribute(a);
      if (!v) continue;
      const t = translate(v, true);
      if (t !== v) el.setAttribute(a, t);
    }
  };
  const walk = (root) => {
    if (root.nodeType === 3) { doText(root); return; }
    if (root.nodeType !== 1) return;
    doAttrs(root);
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
    for (let n; (n = w.nextNode());) { if (n.nodeType === 3) doText(n); else doAttrs(n); }
  };
  walk(document.body);
  new MutationObserver((list) => {
    for (const m of list) {
      if (m.type === 'characterData') doText(m.target);
      else if (m.type === 'attributes') doAttrs(m.target);
      else for (const n of m.addedNodes) walk(n);
    }
  }).observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS });
}
