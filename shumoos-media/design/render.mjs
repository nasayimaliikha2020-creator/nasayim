// Renders every social-media asset of Al-Shumoos Umbrella to PNG.
// Usage: node shumoos-media/design/render.mjs   (needs Playwright + Chromium)
// Edit text in content.mjs, colors in tokens below; then run again.

import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createRequire } from 'node:module';
import { content, pillars } from './content.mjs';

const require = createRequire(import.meta.url);
const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '..');
const brand = join(root, 'brand');
const out = join(root, 'exports');
const build = join(here, 'build');
mkdirSync(out, { recursive: true });
mkdirSync(build, { recursive: true });

const url = (p) => pathToFileURL(join(brand, p)).href;
const icon = (name, size, color = 'currentColor', stroke = 2) =>
  readFileSync(join(brand, 'icons', `${name}.svg`), 'utf8')
    .replace(/<!--.*?-->/s, '')
    .replace(/width="24"/, `width="${size}"`)
    .replace(/height="24"/, `height="${size}"`)
    .replace(/stroke="currentColor"/, `stroke="${color}"`)
    .replace(/stroke-width="2"/, `stroke-width="${stroke}"`);

// ---------- shared styles ----------
const css = `
@font-face{font-family:Baloo;src:url(${url('fonts/baloo-bhaijaan-2-arabic-500-normal.woff2')});font-weight:500}
@font-face{font-family:Baloo;src:url(${url('fonts/baloo-bhaijaan-2-arabic-700-normal.woff2')});font-weight:700}
@font-face{font-family:Baloo;src:url(${url('fonts/baloo-bhaijaan-2-arabic-800-normal.woff2')});font-weight:800}
@font-face{font-family:Plex;src:url(${url('fonts/ibm-plex-sans-arabic-arabic-400-normal.woff2')});font-weight:400}
@font-face{font-family:Plex;src:url(${url('fonts/ibm-plex-sans-arabic-arabic-600-normal.woff2')});font-weight:600}
@font-face{font-family:Plex;src:url(${url('fonts/ibm-plex-sans-arabic-arabic-700-normal.woff2')});font-weight:700}
@font-face{font-family:Plex;src:url(${url('fonts/ibm-plex-sans-arabic-latin-400-normal.woff2')});font-weight:400}
@font-face{font-family:Plex;src:url(${url('fonts/ibm-plex-sans-arabic-latin-600-normal.woff2')});font-weight:600}
:root{
  --ink:#0B2A42; --muted:#4A6478;
  --blue-deep:#0B5C96; --blue:#0E7BC2; --sky:#1A9FE6; --sky-50:#EEF7FD; --sky-100:#D9EEFB;
  --sun-red:#E52421; --sun-orange:#F08A1C; --sun-yellow:#F6B417;
  --green:#2E8B3E; --orange:#F08A1C;
  --sun: linear-gradient(90deg,#E52421 0%,#F08A1C 55%,#F6B417 100%);
}
*{margin:0;padding:0;box-sizing:border-box}
html,body{direction:rtl;font-family:Plex,sans-serif;color:var(--ink);-webkit-font-smoothing:antialiased}
.canvas{position:relative;overflow:hidden;background:#fff}
.sky{background:radial-gradient(120% 90% at 50% 0%,#fff 0%,#F5FAFE 45%,var(--sky-100) 100%)}
.display{font-family:Baloo;font-weight:800;line-height:1.05}
.logo{display:block;object-fit:contain}
.sunText{background:var(--sun);-webkit-background-clip:text;background-clip:text;color:transparent}
.dot{display:inline-block;border-radius:50%;background:var(--sun-orange)}
`;

// Decorative arcs that echo the umbrella logo's dome + swoosh.
const arcs = (w, h, { cx = w / 2, cy = h * 1.55, r0 = h * 0.9, n = 4, gap = h * 0.11, op = 0.16, swoosh = true } = {}) => {
  let s = `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="position:absolute;inset:0">
  <defs>
    <linearGradient id="bl" x1="0" x2="1"><stop offset="0" stop-color="#0E7BC2"/><stop offset=".5" stop-color="#1AA3EF"/><stop offset="1" stop-color="#0E7BC2"/></linearGradient>
    <linearGradient id="sn" x1="0" x2="1"><stop offset="0" stop-color="#E52421"/><stop offset=".55" stop-color="#F08A1C"/><stop offset="1" stop-color="#F6B417"/></linearGradient>
  </defs>`;
  for (let i = 0; i < n; i++) {
    s += `<circle cx="${cx}" cy="${cy}" r="${r0 + i * gap}" fill="none" stroke="#1A9FE6" stroke-opacity="${op - i * 0.03}" stroke-width="${Math.max(2, h * 0.004)}"/>`;
  }
  if (swoosh) {
    // logo-style swoosh along the bottom
    s += `<path d="M ${-w * 0.05} ${h * 1.02} Q ${w / 2} ${h * 0.74} ${w * 1.05} ${h * 1.02} L ${w * 1.05} ${h * 1.1} L ${-w * 0.05} ${h * 1.1} Z" fill="url(#bl)"/>
          <path d="M ${-w * 0.05} ${h * 0.985} Q ${w / 2} ${h * 0.7} ${w * 1.05} ${h * 0.985}" fill="none" stroke="url(#sn)" stroke-width="${h * 0.012}" stroke-linecap="round"/>`;
  }
  return s + '</svg>';
};

const pillarRow = (size, { gap = size * 0.9, showIcon = true, sep = true } = {}) =>
  `<div style="display:flex;align-items:center;gap:${gap * 0.45}px;justify-content:center;flex-wrap:nowrap">` +
  pillars.map((p, i) => `
    ${i && sep ? `<span class="dot" style="width:${size * 0.16}px;height:${size * 0.16}px;background:var(--sun-orange)"></span>` : ''}
    <span style="display:inline-flex;align-items:center;gap:${size * 0.22}px">
      ${showIcon ? `<span style="display:inline-grid;place-items:center;width:${size * 0.95}px;height:${size * 0.95}px;border-radius:50%;background:${p.color}">${icon(p.icon, size * 0.55, '#fff', 2)}</span>` : ''}
      <span class="display" style="font-size:${size}px;color:${p.color}">${p.ar}</span>
    </span>`).join('') + '</div>';

const members = (size, color = 'var(--muted)') =>
  `<div style="font-family:Plex;font-weight:600;font-size:${size}px;color:${color};display:flex;gap:${size * 0.9}px;justify-content:center;align-items:center;white-space:nowrap">
    <span>${content.academy.ar}</span>
    <span style="width:${size * 0.12}px;height:${size * 1.1}px;background:var(--sky-100);border-radius:9px"></span>
    <span>${content.nasaem.ar}</span>
  </div>`;

// ---------- assets ----------
const assets = [];
const add = (name, w, h, body, extraCss = '') => assets.push({ name, w, h, body, extraCss });

// 1) Profile picture — one square master works for Facebook, Instagram and YouTube.
//    Everything important sits inside the circle crop.
add('profile-1080', 1080, 1080, `
  <div class="canvas" style="width:1080px;height:1080px;background:#fff;display:grid;place-items:center">
    <img class="logo" src="${url('logos/shumoos-umbrella-logo.png')}" style="width:900px;margin-top:20px">
  </div>`);

// Profile variant with a soft sky ring (useful on dark mode).
add('profile-1080-ring', 1080, 1080, `
  <div class="canvas" style="width:1080px;height:1080px;background:conic-gradient(from 180deg,#0E7BC2,#1AA3EF 25%,#F6B417 45%,#F08A1C 55%,#E52421 65%,#1AA3EF 82%,#0E7BC2);display:grid;place-items:center;border-radius:0">
    <div style="width:1000px;height:1000px;border-radius:50%;background:#fff;display:grid;place-items:center">
      <img class="logo" src="${url('logos/shumoos-umbrella-logo.png')}" style="width:820px;margin-top:20px">
    </div>
  </div>`);

// 2) Facebook cover — 1640×924 upload. Desktop shows the middle band (~1640×624),
//    mobile shows the whole image. Profile photo overlaps the lower right corner in RTL pages.
add('facebook-cover-1640x924', 1640, 924, `
  <div class="canvas sky" style="width:1640px;height:924px">
    ${arcs(1640, 924, { cy: 924 * 1.7, r0: 924 * 0.95, gap: 95, n: 5, op: 0.18 })}
    <div style="position:absolute;inset:160px 120px 210px 90px;display:flex;align-items:center;gap:56px">
      <img class="logo" src="${url('logos/shumoos-umbrella-logo.png')}" style="height:430px">
      <div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:30px">
        <div class="display" style="font-size:42px;color:var(--blue-deep);font-weight:700">${content.tagline.ar}</div>
        ${pillarRow(60, { gap: 40 })}
        ${members(25)}
      </div>
    </div>
  </div>`);

// 3) YouTube banner — 2560×1440. Text and logo stay inside the 1546×423 safe area
//    (visible on every device); the rest is background for TV.
add('youtube-banner-2560x1440', 2560, 1440, `
  <div class="canvas sky" style="width:2560px;height:1440px">
    ${arcs(2560, 1440, { cy: 1440 * 1.25, r0: 1440 * 0.62, gap: 120, n: 6, op: 0.2 })}
    <div style="position:absolute;left:507px;top:508px;width:1546px;height:423px;display:flex;align-items:center;gap:60px">
      <img class="logo" src="${url('logos/shumoos-umbrella-logo.png')}" style="height:400px">
      <div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:26px">
        <div class="display" style="font-size:44px;color:var(--blue-deep);font-weight:700">${content.tagline.ar}</div>
        ${pillarRow(70)}
        ${members(28)}
      </div>
    </div>
  </div>`);

// 4) Instagram story-highlight covers — 1080×1920; only the centre circle shows.
for (const h of content.highlights) {
  add(`ig-highlight-${h.slug}`, 1080, 1920, `
    <div class="canvas" style="width:1080px;height:1920px;background:${h.bg};display:grid;place-items:center">
      <div style="width:640px;height:640px;border-radius:50%;background:#fff;display:grid;place-items:center;box-shadow:0 0 0 22px rgba(255,255,255,.28)">
        <div style="display:flex;flex-direction:column;align-items:center;gap:14px">
          ${icon(h.icon, 250, h.fg, 1.7)}
          <div class="display" style="font-size:86px;color:${h.fg}">${h.ar}</div>
        </div>
      </div>
    </div>`);
}

// 5) Welcome / launch post — 1080×1350 (Instagram portrait, also fine on Facebook).
add('post-welcome-1080x1350', 1080, 1350, `
  <div class="canvas sky" style="width:1080px;height:1350px">
    ${arcs(1080, 1350, { cy: 1350 * 1.45, r0: 1350 * 0.72, gap: 70, n: 5, op: 0.2 })}
    <div style="position:absolute;inset:90px 70px 220px;display:flex;flex-direction:column;align-items:center;text-align:center">
      <div class="display" style="font-size:52px;color:var(--blue-deep);font-weight:700">${content.welcome.kicker}</div>
      <img class="logo" src="${url('logos/shumoos-umbrella-logo.png')}" style="width:560px;margin:34px 0 26px">
      <div style="font-size:33px;line-height:1.75;color:var(--ink);font-weight:600;max-width:880px">${content.welcome.body}</div>
      <div style="margin-top:46px">${pillarRow(56, { gap: 46 })}</div>
      <div style="margin-top:42px">${members(24)}</div>
    </div>
  </div>`);

// 6) YouTube thumbnail template — 1280×720, for films and episodes.
add('youtube-thumbnail-template-1280x720', 1280, 720, `
  <div class="canvas" style="width:1280px;height:720px;background:#0B2A42">
    <div style="position:absolute;inset:0;background:
      linear-gradient(90deg, rgba(11,42,66,.1) 0%, rgba(11,42,66,.85) 55%, #0B2A42 75%),
      url(${pathToFileURL(resolve(root, '..', 'public/images/dev-education.webp')).href}) left center/auto 100% no-repeat"></div>
    <div style="position:absolute;top:0;right:0;width:100%;height:12px;background:var(--sun)"></div>
    <div style="position:absolute;right:60px;top:70px;width:640px;display:flex;flex-direction:column;gap:22px">
      <span style="align-self:flex-start;background:var(--green);color:#fff;font-family:Baloo;font-weight:700;font-size:34px;padding:6px 26px;border-radius:40px">${content.thumb.tag}</span>
      <div class="display" style="font-size:96px;color:#fff">${content.thumb.title}</div>
      <div class="display sunText" style="font-size:64px">${content.thumb.episode}</div>
    </div>
    <div style="position:absolute;right:60px;bottom:44px;background:#fff;border-radius:22px;padding:10px 18px">
      <img class="logo" src="${url('logos/shumoos-umbrella-logo.png')}" style="height:110px">
    </div>
  </div>`);

// ---------- render ----------
const { chromium } = require('playwright');
const browser = await chromium.launch();
const page = await browser.newPage();
for (const a of assets) {
  const html = `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><style>${css}${a.extraCss}</style></head><body style="width:${a.w}px;height:${a.h}px">${a.body}</body></html>`;
  const file = join(build, `${a.name}.html`);
  writeFileSync(file, html);
  await page.setViewportSize({ width: a.w, height: a.h });
  await page.goto(pathToFileURL(file).href);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(150);
  await page.screenshot({ path: join(out, `${a.name}.png`), clip: { x: 0, y: 0, width: a.w, height: a.h } });
  console.log('✓', a.name);
}
await browser.close();
