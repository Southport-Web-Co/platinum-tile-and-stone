#!/usr/bin/env node
// ---------------------------------------------------------------------------
// Makes src/og-default.jpg, the 1200x630 image shown when a link to the site
// is texted or shared on Facebook. Business details come from site.js.
//
//   node build.js && node tools/make-og-image.js
//
// Needs Google Chrome (macOS path below) and the dev server on :4173
// (python3 -m http.server 4173 --directory dist). It writes a temporary page
// into dist/, screenshots it with headless Chrome, and converts it to JPEG
// with macOS `sips`. Swap PHOTO or add the real logo here when it arrives.
// ---------------------------------------------------------------------------
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const site = require('../site.js');

const ROOT = path.join(__dirname, '..');
const PHOTO = 'pebble-floor-walk-in-shower-racine-1200w.webp';
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

const html = `<!doctype html><html><head><meta charset="utf-8">
<link rel="stylesheet" href="/css/base.css">
<style>
  html, body { margin: 0; width: 1200px; height: 630px; overflow: hidden; background: #F7F5F1; }
  .card { display: grid; grid-template-columns: 500px 1fr; width: 1200px; height: 630px; }
  .photo { background: url('/img/${PHOTO}') center 58% / cover no-repeat; }
  .panel { position: relative; display: flex; flex-direction: column; justify-content: center; padding: 0 72px; border-left: 6px solid #B8954A; }
  .mark { display: grid; place-items: center; width: 84px; height: 84px; border: 2px solid #16181D; border-radius: 50%;
          font: 700 54px/1 'Playfair Display', Georgia, serif; color: #16181D; padding-top: 2px; margin-bottom: 30px; }
  h1 { font: 500 76px/1.02 'Playfair Display', Georgia, serif; letter-spacing: -0.01em; color: #16181D; margin: 0; }
  h1 span { display: block; }
  .rule { width: 150px; height: 9px; margin: 30px 0 26px;
          background: linear-gradient(#B8954A, #B8954A) left center / calc(100% - 7px) 2px no-repeat,
                      radial-gradient(circle, #B8954A 4px, transparent 4.5px) right center / 9px 9px no-repeat; }
  .tag { font: 500 27px/1.35 'Montserrat', sans-serif; color: #3B3F46; margin: 0; max-width: none; }
  .meta { font: 600 19px/1 'Montserrat', sans-serif; letter-spacing: 0.16em; text-transform: uppercase; color: #7E6326; margin: 34px 0 0; max-width: none; }
  .phone { font: 600 30px/1 'Montserrat', sans-serif; color: #16181D; margin: 14px 0 0; max-width: none; white-space: nowrap; }
</style></head><body>
<div class="card">
  <div class="photo"></div>
  <div class="panel">
    <div class="mark">P</div>
    <h1><span>Platinum</span><span>Tile &amp; Stone</span></h1>
    <div class="rule"></div>
    <p class="tag">Custom tile, showers &amp; bathroom remodels</p>
    <p class="meta">Kenosha &amp; Racine County</p>
    <p class="phone">${esc(site.phone)}</p>
  </div>
</div></body></html>`;

const tmpDir = path.join(ROOT, 'dist', '_og');
fs.mkdirSync(tmpDir, { recursive: true });
fs.writeFileSync(path.join(tmpDir, 'index.html'), html);
const png = path.join(ROOT, 'dist', '_og', 'og.png');
execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1',
  '--virtual-time-budget=4000', '--window-size=1200,630', `--screenshot=${png}`, 'http://localhost:4173/_og/'], { stdio: 'ignore' });
execFileSync('sips', ['-s', 'format', 'jpeg', '-s', 'formatOptions', '82', png, '--out', path.join(ROOT, 'src', 'og-default.jpg')], { stdio: 'ignore' });
fs.rmSync(tmpDir, { recursive: true, force: true });
console.log('Wrote src/og-default.jpg (' + fs.statSync(path.join(ROOT, 'src', 'og-default.jpg')).size + ' bytes)');
