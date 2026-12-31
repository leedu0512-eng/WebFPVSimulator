/*
 * The Arctic Madness page's 3D map: `node scripts/hz-arctic-map.mjs <map-source.html>` writes
 * hobizone/arctic-madness/map.html from the track chat's own map page (three.js r128). The track, the line and the
 * logos are not touched. Changed here: our fonts and scripts, Estonian and English words (?lang=), no guide panel,
 * the wheel left to the page, and no captions on what the track chat marked as not confirmed (the service building).
 * Part of WebFPVSimulator (HOBIzone's copy), GPLv3 or later. See LICENSE.
 */
import { readFileSync, writeFileSync } from 'node:fs';

let s = readFileSync(process.argv[2], 'utf8').replace(/\r\n/g, '\n');
function swap(from, to, n = 1) {
  const found = s.split(from).length - 1;
  if (found !== n) throw new Error(`${found} times, not ${n}: ${from.slice(0, 80)}`);
  s = s.split(from).join(to);
}
function cut(re) {
  if (!re.test(s)) throw new Error(`not found: ${re}`);
  s = s.replace(re, '');
}

cut(/<meta name="claude:search"[^>]*>\n/);
cut(/<link rel="preconnect"[^>]*>\n<link rel="preconnect"[^>]*>\n<link href="https:\/\/fonts[^>]*>\n/);
swap('<html lang="en">\n', "<!-- Written by scripts/hz-arctic-map.mjs from the Arctic Madness track chat's 3D map. Part of WebFPVSimulator (HOBIzone's copy), GNU GPL v3 or later: see LICENSE and /hobizone/SOURCE.html. three.js r128: MIT. -->\n<html lang=\"et\">\n");
swap('<style>\n/* Layout:', `<style>
@font-face{font-family:'Archivo';font-weight:100 900;font-display:swap;src:url(/hobizone/fonts/archivo-latin-standard-normal.woff2) format('woff2');unicode-range:U+0000-00FF,U+2000-206F}
@font-face{font-family:'Archivo';font-weight:100 900;font-display:swap;src:url(/hobizone/fonts/archivo-latin-ext-standard-normal.woff2) format('woff2');unicode-range:U+0100-02FF}
/* Layout:`);
swap('"Source Sans 3",', '"Archivo",');
swap('https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js', '/hobizone/track/assets/vendor/three.min.js');
swap('https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/controls/OrbitControls.js', '/hobizone/track/assets/vendor/three-orbitcontrols.js');
swap('<aside id="sheet"', '<aside id="sheet" hidden');
swap("{const saved=store('am-guide-shut');setShut(saved===null?matchMedia('(max-width:760px)').matches:saved==='1');}", 'setShut(true);');
/* The first view: nearer and steeper, so the line fills the frame. */
swap('HOME=new THREE.Vector3(30,50,100), HOMET=new THREE.Vector3(-6,1,2)', 'HOME=new THREE.Vector3(8,64,66), HOMET=new THREE.Vector3(3,0,1)');
swap('new THREE.Vector3(-8,158,.1)', 'new THREE.Vector3(0,104,.1)');
swap('a1:new THREE.Vector3(-8,0,0)', 'a1:new THREE.Vector3(0,0,0)');
/* The page scrolls over the map; there is no zoom to steal its wheel. */
swap("controls.minDistance=8;", 'controls.enableZoom=false;controls.enablePan=false;controls.minDistance=8;');
swap('touch-action:none', 'touch-action:pan-y');
/* The map has a page of its own only inside ours, so the legend is short and small. */
cut(/ <p>The light curtain[^\n]*\n/);
swap("function start(){\n'use strict';", `const EN=new URLSearchParams(location.search).get('lang')==='en';
const W=EN?{orbit:'Orbit',fpv:'Onboard',top:'Top',play:'Play',pause:'Pause',height:'Flying height',pilots:'PILOTS',pit:'PIT · SPECTATORS',nogl:'This map needs WebGL, which this browser has switched off.'}
 :{orbit:'3D',fpv:'Droonilt',top:'Ülalt',play:'Käivita',pause:'Paus',height:'Lennukõrgus',pilots:'PILOODID',pit:'BOKSID · PEALTVAATAJAD',nogl:'Kaardi nägemiseks on vaja WebGL-i, aga selles brauseris on see välja lülitatud.'};
document.documentElement.lang=EN?'en':'et';
document.querySelectorAll('#views [data-view]').forEach(b=>{b.textContent=W[b.dataset.view];});
document.querySelector('#legend .eyebrow').textContent=W.height;document.getElementById('nogl').textContent=W.nogl;
function start(){
'use strict';`);
swap("p?'Pause':'Play'", 'p?W.pause:W.play');
swap("groundText('PILOTS'", 'groundText(W.pilots');
swap("groundText('PIT · SPECTATORS'", 'groundText(W.pit');
cut(/ groundText\('SERVICE BUILDING'[^\n]*\n/);
cut(/ groundText\('ENTRANCE[^\n]*\n/);
cut(/ groundText\('DOORS TO[^\n]*\n/);
/* The live map of 31.12.2026 11:00 has a sign on each side of the start gate, so it is never read mirrored. */
const oneSign = "const b=new THREE.Mesh(new THREE.PlaneGeometry(2.4,.45),new THREE.MeshBasicMaterial({map:tx,side:THREE.DoubleSide}));b.position.set(0,H+.36,0);g.add(b);}";
if (s.includes(oneSign)) {
  swap(oneSign, 'const bm=new THREE.MeshBasicMaterial({map:tx});[0,Math.PI].forEach(function(r){const b=new THREE.Mesh(new THREE.PlaneGeometry(2.4,.45),bm);b.position.set(0,H+.36,r?-.012:.012);b.rotation.y=r;g.add(b);});}');
}
if (/https?:\/\//.test(s)) throw new Error('something is still loaded from outside');
writeFileSync(new URL('../hobizone/arctic-madness/map.html', import.meta.url), s);
console.log('map.html', s.length);
