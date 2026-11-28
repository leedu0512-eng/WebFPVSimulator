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

const ET = {
  // flight
  'Lap': 'Ring', 'No record yet': 'Rekordit veel pole', 'Pack': 'Aku', 'Acro': 'Acro', 'above the ground': 'maast',
  'Throttle': 'Gaas', 'Yaw, throttle': 'Pööre, gaas', 'Roll, pitch': 'Külgkalle, pikikalle', 'Floaty': 'Hõljuv', 'Sinky': 'Vajuv',
  'Flat': 'Madal', 'Steep': 'Järsk', 'Pause': 'Paus', 'Paused': 'Paus',
  'Throttle up to take off': 'Õhku tõusmiseks anna gaasi', 'The green gate starts your lap': 'Roheline värav alustab ringi',
  'Non stop: best three in a row kept. The green gate starts your lap': 'Vahetpidamata: parim 3C jääb kirja. Roheline värav alustab ringi',
  'Practice: no lap limit. The green gate starts your lap': 'Trenn: ringe piiramata. Roheline värav alustab ringi',
  'Music muted': 'Muusika vaigistatud',
  // pause menu
  'Move': 'Liigu', 'Choose': 'Vali', 'Back': 'Tagasi', 'Adjust': 'Muuda', 'Resume': 'Jätka', 'Restart run': 'Alusta uuesti',
  'Ghost': 'Kummitus', 'Your best lap': 'Sinu parim ring', 'Your previous lap': 'Sinu eelmine ring', 'Does it feel wrong?': 'Kas lend tundub vale?',
  'Tune': 'Häälestus', 'Betaflight default': 'Betaflighti vaikesätted', 'Rates': 'Pöördekiirused', 'Weight': 'Kaal', 'Elsewhere': 'Muu',
  'Settings': 'Seaded', 'Back to the HOBIzone tracks': 'Tagasi HOBIzone\'i radade juurde',
  'No lap on record this session yet. Finish one and it flies beside you as a translucent pacer.': 'Selles sessioonis pole veel ühtegi ringi. Lõpeta üks ja see lendab sinu kõrval poolläbipaistva tempotegijana.',
  // tune
  'How hard the flight controller works. Kept for each tune.': 'Kui jõuliselt lennukontroller töötab. Iga häälestus hoiab oma väärtused.',
  'Betaflight default, as it ships. Read back from the module; the notch is stock 4.5.1.': 'Betaflighti vaikesätted, nagu need tulevad. Loetud moodulist; sälkfilter on algne 4.5.1.',
  'Roll': 'Külgkalle', 'Pitch': 'Pikikalle', 'Yaw': 'Pööre', 'Set PIDs directly': 'Määra PID-id otse', 'Off': 'Väljas', 'On': 'Sees',
  'Betaflight\'s tuning sliders': 'Betaflighti häälestusliugurid', 'Master multiplier': 'Üldkordaja', 'Tracking, P and I': 'Järgimine, P ja I',
  'Drift and wobble, I': 'Triiv ja vappumine, I', 'Damping, D': 'Summutus, D', 'Dynamic damping, D max': 'Dünaamiline summutus, D max',
  'Stick response, FF': 'Kangi reaktsioon, FF', 'Pitch tracking': 'Pikikalde järgimine', 'Pitch damping': 'Pikikalde summutus',
  'Firmware bench': 'Püsivara töölaud', 'Back to the tune\'s own values': 'Tagasi häälestuse enda väärtuste juurde', 'Your edits': 'Sinu muudatused', 'Stock': 'Algne',
  'Everything below belongs to this one, and each tune keeps its own adjustment. Stock is the only tune shipped. Edit one on Firmware bench and save it, and it joins this row as Your edits. Changing it during a run puts the quad back on the start line.':
    'Kõik allpool kuulub sellele häälestusele ja iga häälestus hoiab oma muudatused. Kaasas on ainult algne häälestus. Muuda seda püsivara töölaual ja salvesta, siis lisandub see siia nimega „Sinu muudatused“. Muutmine sõidu ajal viib drooni stardijoonele tagasi.',
  'Off. The sliders below drive the PIDs through the firmware\'s own simplified tuning. Turn this on to type every value yourself, starting from exactly what is flying now.':
    'Väljas. Allolevad liugurid juhivad PID-e püsivara enda lihtsustatud häälestuse kaudu. Lülita sisse, et iga väärtus ise sisestada, alustades täpselt sellest, millega praegu lennatakse.',
  // rates
  'How far the sticks turn the quad. They stay when you switch tunes.': 'Kui palju kangid drooni pööravad. Häälestust vahetades need jäävad.',
  'deg/s': '°/s', 'Full stick': 'Kang põhjas', 'Hover sits at': 'Hõljumine on', 'Stick path': 'Sisend', 'Keyboard': 'Klaviatuur',
  'Preset': 'Eelseade', 'None saved': 'Pole salvestatud', 'Rates type': 'Kiiruste tüüp', 'Separate pitch': 'Eraldi pikikalle',
  'Roll and pitch': 'Külg- ja pikikalle', 'Centre sensitivity': 'Keskkoha tundlikkus', 'Max rate': 'Suurim kiirus', 'Expo': 'Expo',
  'Camera angle': 'Kaamera nurk', 'Field of view': 'Vaateväli', 'Wide': 'Lai', 'Throttle limit': 'Gaasi piir', 'Throttle mid': 'Gaasi keskkoht',
  'Throttle expo': 'Gaasi expo', 'Presets': 'Eelseaded', 'Save as preset': 'Salvesta eelseadena', 'Delete preset': 'Kustuta eelseade',
  'Revert to defaults': 'Taasta vaikesätted',
  // the last sentence of the original (keyboard races start in Angle) is not true here: this copy flies Acro only
  'A key is not a stick. Holding one ramps the stick to 34 percent and stays there until about three quarters of a second, then stretches to full at one and a quarter. So the rates below are the rates a RADIO would fly: a tap reaches roughly a third of them, which is why keyboard flight feels firmer and slower to bite than the numbers say. A gamepad or a radio in USB joystick mode gets the whole curve. And a key race starts in Angle, which ignores this curve: Keyboard races under Quad, or M in flight, makes it Acro.':
    'Klahv ei ole kang. Klahvi all hoides tõuseb kang 34 protsendini ja püsib seal umbes kolmveerand sekundit, siis jõuab 1,25 sekundiga lõpuni. Allolevad kiirused on need, millega lendaks PULT: lühike vajutus jõuab umbes kolmandikuni, seepärast tundub klaviatuuriga lend jäigem ja aeglasem, kui numbrid lubavad. Mängupult või USB-juhtkangi režiimis raadiopult saab kogu kõvera.',
  // weight
  'How heavy the quad feels. Right is heavier: it drops when you chop the throttle and stops hanging at the top of a jump. Left is lighter, and it floats. 100 is the quad as it ships; changing it mid lap voids the lap, and a lap flown off 100 goes on the public board with its weight beside your name.':
    'Kui raske droon tundub. Paremale on raskem: gaasi maha võttes langeb droon kiiremini ega jää hüppe tipus rippuma. Vasakule on kergem ja droon hõljub. 100 on droon tehaseseadetes. Ringi ajal muutmine tühistab ringi ja muu kaaluga lennatud ring läheb edetabelisse kaaluga sinu nime kõrval.',
  // settings
  'You, your radio and your rates, the picture and the sound.': 'Sina, sinu pult ja kiirused, pilt ja heli.',
  'Your name, your radio, graphics and sound.': 'Sinu nimi, pult, graafika ja heli.',
  'Flying': 'Lendamine', '3D mode': '3D-režiim', 'Realistic physics': 'Realistlik füüsika', 'Camera': 'Kaamera', 'Fisheye': 'Kalasilm',
  'Slight': 'Kerge', 'Medium': 'Keskmine', 'Strong': 'Tugev', 'You': 'Sina', 'Your name': 'Sinu nimi', 'Not set': 'Määramata',
  'Sticks': 'Kangid', 'Choose joystick': 'Vali juhtkang', 'Calibrate sticks': 'Kalibreeri kangid', 'Check sticks': 'Kontrolli kange',
  'Stick help': 'Abi kangidega', 'Stick mode': 'Kangide režiim', 'Keyboard throttle': 'Klaviatuuri gaas', 'Springs back': 'Vetrub tagasi',
  'Stays put': 'Jääb paigale', 'Stick deadzone': 'Kangi surnud tsoon', 'Auto': 'Automaatne', 'Small': 'Väike', 'Large': 'Suur',
  'Gamepad throttle': 'Mängupuldi gaas', 'Upper half': 'Ülemine pool', 'Prop wash': 'Propellerikeeris', 'Radio link': 'Raadioside',
  'Perfect (no radio)': 'Täiuslik (ilma raadiota)', 'Flight feel': 'Lennutunne', 'Advanced flight feel tuning': 'Lennutunde täpsem häälestus',
  'Screen': 'Ekraan', 'Graphics': 'Graafika', 'Low': 'Madal', 'High': 'Kõrge', 'Shadows': 'Varjud', 'Race time': 'Kellaaeg', 'Track': 'Rada',
  'Day': 'Päev', 'Night': 'Öö', 'Advanced': 'Täpsem', 'Fullscreen in flight': 'Lennu ajal täisekraan', 'Manga and scoring': 'Manga ja punktid',
  'Clean FPV': 'Puhas FPV', 'Crosshairs': 'Sihik', 'Wings': 'Tiivad', 'Cross': 'Rist', 'Dot': 'Punkt', 'Show FPS': 'Näita FPS-i',
  'Stick overlay': 'Kangide näidik', 'Next gate cue': 'Järgmise värava vihje', 'Race line': 'Sõidujoon', 'Sound': 'Heli', 'Volume': 'Helitugevus',
  'Motors': 'Mootorid', 'Wind': 'Tuul', 'Music': 'Muusika', 'Effects': 'Efektid', 'Callouts': 'Teadaanded', 'Music track': 'Muusikalugu',
  'Rotation': 'Vaheldumine',
  'Off: normal flying, the motors spin one way and the bottom of the throttle is idle. Turn it on for reversible motors, the way 3D pilots fly: throttle in the middle is no thrust and below it flies you upside down. It takes two presses to turn on. Changing it during a run puts the quad back on the start line.':
    'Väljas: tavaline lend, mootorid pöörlevad ühes suunas ja gaasi põhi on tühikäik. Lülita sisse pööratavate mootorite jaoks, nagu lendavad 3D-piloodid: gaas keskel ei anna tõukejõudu ja sellest allpool lendad tagurpidi. Sisselülitamiseks vajuta kaks korda. Muutmine sõidu ajal viib drooni stardijoonele tagasi.',
  // results
  'Best lap': 'Parim ring', 'Best three consecutive': 'Parim 3C', 'Best three laps': 'Parimad kolm ringi', 'Clean laps total': 'Puhtad ringid kokku',
  'Clean': 'Puhas', 'First record on this track': 'Esimene rekord sellel rajal', 'First record': 'Esimene rekord', 'Lap time': 'Ringiaeg',
  'Matched the record': 'Rekord kordus', 'Matched': 'Võrdne', 'New best': 'Uus parim', 'New track record': 'Uus raja rekord',
  'No void': 'Tühistamata', 'No voids': 'Tühistusi pole', 'Run complete': 'Sõit läbi', 'Run ended': 'Sõit lõppes', 'This track': 'See rada',
  'Total': 'Kokku', 'Fly again': 'Lenda uuesti', 'Back to title': 'Avalehele', 'Next track': 'Järgmine rada',
};
// titles and aria-labels that differ from the same words as text (the music player's "Next track" is a song)
const ET_ATTR = {
  'Weight, how heavy the quad feels': 'Kaal: kui raske droon tundub', 'Camera angle, how far the camera tilts up': 'Kaamera nurk: kui palju kaamera üles on kallutatud',
  'Escape also pauses.': 'Ka Esc paneb pausile.', 'Previous track': 'Eelmine lugu', 'Next track': 'Järgmine lugu', 'HOBIzone tracks': 'HOBIzone\'i rajad',
  'Weight value': 'Kaalu väärtus',
};
const tx = (s) => ET[s] ?? null;
const PATTERNS = [
  [/^Gate (\d+) of (\d+)$/, (m) => `Värav ${m[1]}/${m[2]}`],
  [/^(\d+(?:\.\d+)?) volts$/, (m) => `${m[1]} V`],
  [/^Weight (\d+)%$/, (m) => `Kaal ${m[1]}%`],
  [/^Camera angle (-?\d+)°$/, (m) => `Kaamera nurk ${m[1]}°`],
  [/^Hold (.+) to take off$/, (m) => `Õhku tõusmiseks hoia all ${m[1]}`],
  [/^(\d+(?:\.\d+)?)% stick$/, (m) => `kang ${m[1]}%`],
  [/^(\d+) deg\/s$/, (m) => `${m[1]} °/s`],
  [/^Mode (\d)$/, (m) => `Režiim ${m[1]}`],
  [/^Lap (\d+)$/, (m) => `${m[1]}. ring`],
  [/^Equals the record\s+(.+)$/, (m) => `Võrdub rekordiga  ${m[1]}`],
  [/^(.+)\. Click to mute\.$/, (m) => `${m[1]}. Klõpsa vaigistamiseks.`],
  [/^(.+)\. Click to unmute\.$/, (m) => `${m[1]}. Klõpsa heli sisselülitamiseks.`],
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
