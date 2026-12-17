#!/usr/bin/env node
/**
 * ErgoAtlas — Brand Icons & 55 Bespoke 1200x630 OG Cover Generator
 * Design language: 06-quiet-luxury (Warm Limestone #F5F5F3, Matte Charcoal #111111, Leica Vermilion-Bronze #C85A32)
 *
 * Generates:
 *   - public/brand-icon-512.png  (512x512, pure geometric emblem, zero text)
 *   - public/favicon.ico         (32x32 PNG-in-ICO from public/favicon.svg)
 *   - public/og-cover.png        (1200x630 flagship studio OG cover)
 *   - public/og/gear-<slug>.png  (36 bespoke 1200x630 hardware spec plates)
 *   - public/og/compare-<slug>.png (18 bespoke 1200x630 split-screen VS verdict plates)
 *
 * Reuses ONE headless Chromium browser and ONE page for fast, deterministic output.
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import {
  ERGO_ITEMS,
  COMPARISONS,
  getItem,
  cmToInches,
  formatHeightImperial,
} from '../src/data/ergoData.ts';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PROJECT_ROOT = path.resolve(__dirname, '..');
const PUBLIC_DIR = path.join(PROJECT_ROOT, 'public');
const OG_DIR = path.join(PUBLIC_DIR, 'og');
fs.mkdirSync(OG_DIR, { recursive: true });

const require = createRequire(import.meta.url);

function resolvePlaywright() {
  for (const mod of ['playwright', 'playwright-core']) {
    try {
      return require(mod);
    } catch {}
  }
  const npxRoot = path.join(os.homedir(), '.npm', '_npx');
  if (fs.existsSync(npxRoot)) {
    for (const hash of fs.readdirSync(npxRoot)) {
      for (const mod of ['playwright-core', 'playwright']) {
        const cand = path.join(npxRoot, hash, 'node_modules', mod);
        if (fs.existsSync(cand)) {
          try {
            return require(cand);
          } catch {}
        }
      }
    }
  }
  throw new Error(
    'Playwright not found. Install playwright-core or run `npx playwright-core --version` once.'
  );
}

function resolveChromeExecutable() {
  if (process.env.CHROME_PATH && fs.existsSync(process.env.CHROME_PATH)) {
    return process.env.CHROME_PATH;
  }
  const candidates = [
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Chromium.app/Contents/MacOS/Chromium',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
  ];
  return candidates.find((c) => fs.existsSync(c));
}

function pngToIco(pngBuf, size = 32) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // icon type
  header.writeUInt16LE(1, 4); // 1 image
  const dir = Buffer.alloc(16);
  dir.writeUInt8(size === 256 ? 0 : size, 0);
  dir.writeUInt8(size === 256 ? 0 : size, 1);
  dir.writeUInt8(0, 2); // palette
  dir.writeUInt8(0, 3); // reserved
  dir.writeUInt16LE(1, 4); // color planes
  dir.writeUInt16LE(32, 6); // bpp
  dir.writeUInt32LE(pngBuf.length, 8);
  dir.writeUInt32LE(22, 12); // offset
  return Buffer.concat([header, dir, pngBuf]);
}

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function fmtUsd(price) {
  return `$${Number(price).toLocaleString('en-US')}`;
}

function computeDeskFitRange(item) {
  const minCm = Math.max(145, Math.min(208, Math.round(((item.deskHeightMinCm ?? 62) - 2.5) / 0.381)));
  const maxCm = Math.max(145, Math.min(208, Math.round(((item.deskHeightMaxCm ?? 125) - 2.5) / 0.625)));
  return { minCm, maxCm };
}

function shortModelTitle(item) {
  // Keep full readable model name without losing variant code
  return item.name;
}

function titleFontSize(text, basePx = 54) {
  const len = String(text || '').length;
  if (len > 36) return Math.round(basePx * 0.78);
  if (len > 28) return Math.round(basePx * 0.86);
  if (len > 22) return Math.round(basePx * 0.92);
  return basePx;
}

// =========================================================================
// 1. PURE GEOMETRIC BRAND ICON (512x512, ZERO TEXT)
// =========================================================================
function buildBrandIconHtml() {
  return `<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body {
    width: 512px;
    height: 512px;
    overflow: hidden;
    background: radial-gradient(circle at 30% 24%, #FAF9F6 0%, #F5F5F3 58%, #EAE9E3 100%);
  }
</style>
</head>
<body>
<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
  <defs>
    <pattern id="microGrid" width="32" height="32" patternUnits="userSpaceOnUse">
      <path d="M 32 0 L 0 0 0 32" fill="none" stroke="#111111" stroke-opacity="0.045" stroke-width="1" />
    </pattern>
    <linearGradient id="stageGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#F8F8F6" />
      <stop offset="100%" stop-color="#ECECE8" />
    </linearGradient>
    <radialGradient id="focalGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#C85A32" stop-opacity="0.24" />
      <stop offset="100%" stop-color="#C85A32" stop-opacity="0" />
    </radialGradient>
  </defs>

  <!-- Drafting grid on limestone -->
  <rect width="512" height="512" fill="url(#microGrid)" />

  <!-- Outer architectural exhibition plate -->
  <rect x="28" y="28" width="456" height="456" rx="44" fill="url(#stageGrad)" stroke="#D5D4CC" stroke-width="2" />
  <rect x="44" y="44" width="424" height="424" rx="32" fill="none" stroke="#111111" stroke-opacity="0.08" stroke-width="1" />

  <!-- Corner precision drafting crosshairs (zero text) -->
  <g stroke="#111111" stroke-opacity="0.32" stroke-width="1.5">
    <path d="M62 72 H82 M72 62 V82" />
    <path d="M430 72 H450 M440 62 V82" />
    <path d="M62 440 H82 M72 430 V450" />
    <path d="M430 440 H450 M440 430 V450" />
  </g>

  <!-- Subtle architectural proportion arcs & datum lines -->
  <circle cx="272" cy="236" r="144" fill="none" stroke="#111111" stroke-opacity="0.07" stroke-width="1.5" stroke-dasharray="4 6" />
  <line x1="76" y1="236" x2="436" y2="236" stroke="#C85A32" stroke-opacity="0.32" stroke-width="1.75" stroke-dasharray="6 6" />
  <line x1="76" y1="308" x2="296" y2="308" stroke="#111111" stroke-opacity="0.16" stroke-width="1.5" stroke-dasharray="4 5" />
  <line x1="88" y1="402" x2="424" y2="402" stroke="#111111" stroke-opacity="0.22" stroke-width="2" />

  <!-- Vertical scale ticks along left rail (pure graphic, no numbers) -->
  <g stroke="#111111" stroke-opacity="0.24" stroke-width="1.5">
    <line x1="84" y1="128" x2="84" y2="402" />
    <line x1="76" y1="128" x2="92" y2="128" />
    <line x1="78" y1="182" x2="90" y2="182" />
    <line x1="76" y1="236" x2="92" y2="236" stroke="#C85A32" stroke-opacity="0.7" />
    <line x1="76" y1="308" x2="92" y2="308" />
    <line x1="78" y1="355" x2="90" y2="355" />
  </g>

  <!-- Ergonomic Chair Geometric Orthographic Profile -->
  <g fill="none" stroke="#111111" stroke-linecap="round" stroke-linejoin="round">
    <!-- Lumbar S-curve backrest -->
    <path d="M132 138 C124 186, 144 242, 152 308" stroke-width="16" />
    <!-- Seat pan -->
    <path d="M152 308 H252" stroke-width="16" />
    <!-- Armrest T-support -->
    <path d="M196 308 V248" stroke-width="10" />
    <path d="M174 248 H226" stroke-width="11" />
    <!-- Pneumatic cylinder & 5-star architectural base bar -->
    <path d="M202 308 V402" stroke-width="14" />
    <path d="M136 402 H268" stroke-width="14" />
    <!-- Subtle inner seat tension hairline -->
    <path d="M158 294 H244" stroke-width="2.5" stroke-opacity="0.25" />
  </g>

  <!-- Cantilevered Architectural Standing Desk & Monitor Mast -->
  <g fill="none" stroke="#111111" stroke-linecap="round" stroke-linejoin="round">
    <!-- Work surface plane -->
    <path d="M272 236 H408" stroke-width="16" />
    <!-- 3-stage telescopic C-column -->
    <path d="M366 236 V402" stroke-width="15" />
    <path d="M320 402 H414" stroke-width="14" />
    <!-- Column stage joints -->
    <line x1="354" y1="292" x2="378" y2="292" stroke="#F5F5F3" stroke-width="3" />
    <line x1="354" y1="346" x2="378" y2="346" stroke="#F5F5F3" stroke-width="3" />
    <!-- Display elevation mast & slim studio panel -->
    <path d="M388 128 V194" stroke-width="14" />
    <path d="M388 194 L374 214 V236" stroke-width="9" />
    <!-- Subtle sightline wedge -->
    <line x1="272" y1="146" x2="372" y2="160" stroke="#111111" stroke-opacity="0.18" stroke-width="2" stroke-dasharray="5 5" />
  </g>

  <!-- Single Leica Vermilion-Bronze Focal Calibration Dot at 90-deg Elbow Datum -->
  <circle cx="272" cy="236" r="46" fill="url(#focalGlow)" />
  <circle cx="272" cy="236" r="28" fill="none" stroke="#C85A32" stroke-opacity="0.45" stroke-width="2" />
  <circle cx="272" cy="236" r="16" fill="#C85A32" stroke="#F5F5F3" stroke-width="4" />
</svg>
</body>
</html>`;
}

// =========================================================================
// 2. SHARED 1200x630 QUIET-LUXURY SHELL + CARD TEMPLATES
// =========================================================================
const SHARED_SHELL_HTML = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
<style>
  :root {
    --bg: #F5F5F3;
    --surface: #ECECE8;
    --white: #FFFFFF;
    --border: #D9D8D1;
    --border-strong: #C4C2B8;
    --ink: #111111;
    --muted: #5C5B56;
    --subtle: #7A7870;
    --accent: #C85A32;
    --accent-soft: rgba(200, 90, 50, 0.11);
    --serif: 'Instrument Serif', Georgia, 'Times New Roman', serif;
    --sans: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Helvetica Neue', sans-serif;
    --mono: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace;
  }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body {
    width: 1200px;
    height: 630px;
    overflow: hidden;
    background: var(--bg);
    color: var(--ink);
    font-family: var(--sans);
    -webkit-font-smoothing: antialiased;
    text-rendering: geometricPrecision;
  }
  #stage {
    width: 1200px;
    height: 630px;
    position: relative;
    overflow: hidden;
    background:
      radial-gradient(circle at 12% 10%, rgba(255,255,255,0.68) 0%, rgba(245,245,243,0) 48%),
      linear-gradient(180deg, #F7F7F4 0%, #F4F4F1 100%);
  }
  .plate {
    position: relative;
    width: 1200px;
    height: 630px;
    padding: 36px 52px 34px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
  /* Subtle architectural border frame */
  .plate::before {
    content: '';
    position: absolute;
    inset: 16px;
    border: 1px solid var(--border);
    pointer-events: none;
  }
  /* Top hairline vermilion registration bar */
  .top-bar-accent {
    position: absolute;
    top: 16px;
    left: 16px;
    width: 168px;
    height: 3px;
    background: var(--accent);
  }
  .masthead {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-bottom: 18px;
    border-bottom: 1px solid var(--border);
  }
  .brand-lockup {
    display: flex;
    align-items: center;
    gap: 12px;
  }
  .brand-word {
    font-family: var(--sans);
    font-size: 16px;
    font-weight: 800;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--ink);
  }
  .brand-sep {
    width: 1px;
    height: 16px;
    background: var(--border-strong);
  }
  .mono-meta {
    font-family: var(--mono);
    font-size: 12px;
    font-weight: 500;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--muted);
  }
  .focal-pill {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-family: var(--mono);
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--ink);
  }
  .focal-dot {
    width: 8px;
    height: 8px;
    border-radius: 999px;
    background: var(--accent);
    display: inline-block;
    flex-shrink: 0;
  }
  .footer-rail {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-top: 16px;
    border-top: 1px solid var(--border);
  }
  .footer-url {
    font-family: var(--mono);
    font-size: 13px;
    font-weight: 600;
    letter-spacing: 0.04em;
    color: var(--ink);
  }
  .footer-url span {
    color: var(--accent);
  }
  .footer-note {
    font-family: var(--mono);
    font-size: 12px;
    color: var(--muted);
    letter-spacing: 0.04em;
  }

  /* HERO OG COVER */
  .hero-body {
    flex: 1;
    display: grid;
    grid-template-columns: 1.24fr 0.96fr;
    gap: 42px;
    align-items: center;
    padding: 20px 0 18px;
  }
  .eyebrow {
    font-family: var(--mono);
    font-size: 12.5px;
    font-weight: 600;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--accent);
    margin-bottom: 16px;
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .hero-title {
    font-family: var(--serif);
    font-size: 70px;
    font-weight: 400;
    line-height: 0.96;
    letter-spacing: -0.02em;
    color: var(--ink);
    margin-bottom: 18px;
  }
  .hero-title em {
    font-style: italic;
    color: var(--accent);
  }
  .hero-sub {
    font-size: 19px;
    line-height: 1.48;
    color: var(--muted);
    max-width: 560px;
    margin-bottom: 26px;
  }
  .spec-strip {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    border-top: 1px solid var(--border-strong);
    padding-top: 16px;
    gap: 16px;
  }
  .spec-k {
    font-family: var(--mono);
    font-size: 11px;
    letter-spacing: 0.09em;
    text-transform: uppercase;
    color: var(--subtle);
    margin-bottom: 4px;
  }
  .spec-v {
    font-family: var(--mono);
    font-size: 16px;
    font-weight: 600;
    color: var(--ink);
  }
  .diagram-stage {
    height: 416px;
    background: var(--surface);
    border: 1px solid var(--border);
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
  }

  /* GEAR OG PLATE */
  .gear-body {
    flex: 1;
    display: grid;
    grid-template-columns: 1.32fr 0.88fr;
    gap: 38px;
    align-items: stretch;
    padding: 20px 0 18px;
  }
  .gear-left {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
  .cat-row {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 12px;
  }
  .cat-tag {
    font-family: var(--mono);
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--accent);
  }
  .cat-chip {
    font-family: var(--mono);
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    padding: 3px 9px;
    border: 1px solid var(--border-strong);
    color: var(--ink);
    background: var(--white);
  }
  .cat-chip.bifma {
    border-color: var(--accent);
    color: var(--accent);
    background: var(--accent-soft);
  }
  .gear-brand {
    font-family: var(--mono);
    font-size: 14px;
    font-weight: 600;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--muted);
    margin-bottom: 6px;
  }
  .gear-title {
    font-family: var(--serif);
    font-weight: 400;
    line-height: 1.02;
    letter-spacing: -0.015em;
    color: var(--ink);
    margin-bottom: 12px;
  }
  .gear-tagline {
    font-size: 16.5px;
    line-height: 1.42;
    color: var(--muted);
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
    max-width: 610px;
  }
  .gear-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 14px 26px;
    border-top: 1px solid var(--border-strong);
    padding-top: 18px;
    margin-top: 18px;
  }
  .metric-box {
    display: flex;
    flex-direction: column;
    gap: 3px;
  }
  .metric-label {
    font-family: var(--mono);
    font-size: 11px;
    letter-spacing: 0.09em;
    text-transform: uppercase;
    color: var(--subtle);
  }
  .metric-val {
    font-family: var(--mono);
    font-size: 19px;
    font-weight: 700;
    color: var(--ink);
    letter-spacing: -0.01em;
  }
  .metric-val.accent {
    color: var(--accent);
  }
  .metric-sub {
    font-family: var(--mono);
    font-size: 12px;
    color: var(--muted);
  }
  .gear-right {
    background: var(--surface);
    border: 1px solid var(--border);
    padding: 20px 22px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    position: relative;
  }

  /* COMPARE VS PLATE */
  .cmp-body {
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    padding: 18px 0 14px;
    gap: 16px;
  }
  .cmp-split {
    flex: 1;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 24px;
    position: relative;
  }
  .vs-badge {
    position: absolute;
    left: 50%;
    top: 48%;
    transform: translate(-50%, -50%);
    width: 52px;
    height: 52px;
    border-radius: 999px;
    background: var(--ink);
    color: var(--bg);
    border: 4px solid var(--bg);
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: var(--mono);
    font-size: 15px;
    font-weight: 700;
    letter-spacing: 0.08em;
    z-index: 4;
  }
  .cmp-card {
    background: var(--surface);
    border: 1px solid var(--border);
    padding: 24px 28px 20px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    position: relative;
  }
  .cmp-card.winner {
    background: var(--white);
    border-color: var(--border-strong);
    border-top: 3px solid var(--accent);
  }
  .cmp-card-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 10px;
  }
  .cmp-role {
    font-family: var(--mono);
    font-size: 11.5px;
    font-weight: 700;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    padding: 4px 10px;
  }
  .cmp-role.win {
    background: var(--accent);
    color: #FFFFFF;
  }
  .cmp-role.alt {
    background: transparent;
    border: 1px solid var(--border-strong);
    color: var(--muted);
  }
  .cmp-price {
    font-family: var(--mono);
    font-size: 20px;
    font-weight: 700;
    color: var(--ink);
  }
  .cmp-brand {
    font-family: var(--mono);
    font-size: 12px;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--subtle);
    margin-bottom: 4px;
  }
  .cmp-name {
    font-family: var(--serif);
    font-weight: 400;
    line-height: 1.05;
    color: var(--ink);
    margin-bottom: 10px;
  }
  .cmp-tagline {
    font-size: 14.5px;
    line-height: 1.42;
    color: var(--muted);
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
  .cmp-specs {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 10px 16px;
    border-top: 1px solid var(--border);
    padding-top: 12px;
  }
  .cmp-spec-k {
    font-family: var(--mono);
    font-size: 10.5px;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--subtle);
  }
  .cmp-spec-v {
    font-family: var(--mono);
    font-size: 14.5px;
    font-weight: 600;
    color: var(--ink);
    margin-top: 2px;
  }
  .cmp-verdict-bar {
    background: var(--white);
    border: 1px solid var(--border);
    border-left: 4px solid var(--accent);
    padding: 13px 18px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 20px;
  }
  .cmp-verdict-text {
    font-size: 15px;
    font-weight: 600;
    color: var(--ink);
    line-height: 1.35;
    flex: 1;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
  .cmp-delta-pill {
    font-family: var(--mono);
    font-size: 12px;
    font-weight: 600;
    color: var(--accent);
    background: var(--accent-soft);
    padding: 7px 12px;
    white-space: nowrap;
    flex-shrink: 0;
  }
</style>
</head>
<body>
<div id="font-probe" style="position:absolute;left:-9999px;top:-9999px;opacity:0;pointer-events:none">
  <span style="font-family:'Instrument Serif'">ErgoAtlas</span>
  <span style="font-family:'Instrument Serif';font-style:italic">Fit</span>
  <span style="font-family:'Plus Jakarta Sans';font-weight:400">a</span>
  <span style="font-family:'Plus Jakarta Sans';font-weight:600">a</span>
  <span style="font-family:'Plus Jakarta Sans';font-weight:800">a</span>
  <span style="font-family:'JetBrains Mono';font-weight:500">0</span>
  <span style="font-family:'JetBrains Mono';font-weight:700">0</span>
</div>
<div id="stage"></div>
</body>
</html>`;

function miniLogoSvg() {
  return `<svg width="26" height="26" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="2" y="2" width="60" height="60" rx="10" fill="#ECECE8" stroke="#C4C2B8" stroke-width="2.5"/>
    <path d="M16 16 C15 23, 17 29, 18.5 36.5 H31.5" stroke="#111111" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    <line x1="25" y1="36.5" x2="25" y2="49" stroke="#111111" stroke-width="3.6" stroke-linecap="round"/>
    <line x1="16.5" y1="49" x2="33.5" y2="49" stroke="#111111" stroke-width="3.6" stroke-linecap="round"/>
    <line x1="35" y1="28" x2="50.5" y2="28" stroke="#111111" stroke-width="4" stroke-linecap="round"/>
    <line x1="46" y1="28" x2="46" y2="49" stroke="#111111" stroke-width="3.6" stroke-linecap="round"/>
    <line x1="40.5" y1="49" x2="51.5" y2="49" stroke="#111111" stroke-width="3.6" stroke-linecap="round"/>
    <circle cx="35" cy="28" r="4.5" fill="#C85A32"/>
  </svg>`;
}

function buildHeroOgHtml() {
  const diagramSvg = `<svg width="450" height="404" viewBox="0 0 450 404" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <pattern id="g20" width="24" height="24" patternUnits="userSpaceOnUse">
        <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#111111" stroke-opacity="0.05" stroke-width="1"/>
      </pattern>
    </defs>
    <rect width="450" height="404" fill="url(#g20)"/>

    <!-- Corner registration marks -->
    <g stroke="#111111" stroke-opacity="0.3" stroke-width="1">
      <path d="M16 24 H28 M22 18 V30"/>
      <path d="M422 24 H434 M428 18 V30"/>
      <path d="M16 380 H28 M22 374 V386"/>
      <path d="M422 380 H434 M428 374 V386"/>
    </g>

    <!-- Floor baseline -->
    <line x1="34" y1="354" x2="416" y2="354" stroke="#111111" stroke-width="2"/>

    <!-- Ghosted standing elevation line -->
    <line x1="184" y1="132" x2="346" y2="132" stroke="#111111" stroke-opacity="0.24" stroke-width="1.25" stroke-dasharray="5 5"/>
    <text x="184" y="150" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="600" fill="#5C5B56">STAND 111.9 CM (44.1")</text>

    <!-- Seated Eye & 15 deg gaze cone -->
    <line x1="174" y1="88" x2="366" y2="88" stroke="#111111" stroke-opacity="0.22" stroke-width="1.2" stroke-dasharray="4 4"/>
    <line x1="172" y1="90" x2="352" y2="118" stroke="#C85A32" stroke-opacity="0.6" stroke-width="1.5" stroke-dasharray="4 4"/>
    <text x="54" y="54" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="600" fill="#5C5B56">EYE LINE · 125.2 CM · −15° GAZE</text>

    <!-- Seated Desk Elbow Datum (Vermilion highlight) -->
    <line x1="42" y1="210" x2="410" y2="210" stroke="#C85A32" stroke-opacity="0.5" stroke-width="1.4" stroke-dasharray="5 4"/>

    <!-- Seat Pan Datum -->
    <line x1="42" y1="268" x2="246" y2="268" stroke="#111111" stroke-opacity="0.25" stroke-width="1.2" stroke-dasharray="4 4"/>

    <!-- Minimalist Architectural Seated Figure -->
    <g fill="none" stroke="#111111" stroke-linecap="round" stroke-linejoin="round">
      <!-- Head -->
      <circle cx="152" cy="92" r="18" stroke-width="2.6" fill="#F5F5F3"/>
      <!-- Spine / Torso -->
      <path d="M150 112 C146 150, 144 196, 146 254" stroke-width="3.2"/>
      <!-- Upper Arm + 90 deg Forearm to keyboard -->
      <path d="M148 134 L158 206 L246 206" stroke-width="3.2"/>
      <!-- Thigh + 90 deg Calf + Foot on floor -->
      <path d="M146 254 H228 L230 348 H254" stroke-width="3.2"/>
    </g>

    <!-- Ergonomic Chair Silhouette -->
    <g fill="none" stroke="#111111" stroke-linecap="round" stroke-linejoin="round">
      <path d="M122 132 C116 184, 126 226, 132 268 H222" stroke-width="4.5"/>
      <line x1="176" y1="268" x2="176" y2="354" stroke-width="4"/>
      <line x1="128" y1="354" x2="224" y2="354" stroke-width="4"/>
    </g>

    <!-- Standing Desk + Display Mast -->
    <g fill="none" stroke="#111111" stroke-linecap="round" stroke-linejoin="round">
      <!-- Ghosted standing desk outline -->
      <line x1="256" y1="132" x2="394" y2="132" stroke="#111111" stroke-opacity="0.16" stroke-width="4"/>
      <!-- Active seated desktop -->
      <line x1="244" y1="210" x2="396" y2="210" stroke-width="5"/>
      <!-- 3-stage column -->
      <line x1="356" y1="210" x2="356" y2="354" stroke-width="5"/>
      <line x1="316" y1="354" x2="398" y2="354" stroke-width="4.5"/>
      <!-- Monitor panel & stand -->
      <line x1="356" y1="86" x2="356" y2="162" stroke-width="5"/>
      <path d="M356 162 L370 182 V210" stroke-width="3"/>
      <!-- Keyboard wedge -->
      <line x1="258" y1="205" x2="294" y2="205" stroke-width="3"/>
    </g>

    <!-- Dimension Calipers -->
    <g font-family="JetBrains Mono, monospace" font-size="11" font-weight="600">
      <!-- Seat caliper -->
      <line x1="60" y1="268" x2="60" y2="354" stroke="#111111" stroke-width="1.2"/>
      <line x1="54" y1="268" x2="66" y2="268" stroke="#111111" stroke-width="1.2"/>
      <line x1="54" y1="354" x2="66" y2="354" stroke="#111111" stroke-width="1.2"/>
      <rect x="34" y="298" width="90" height="22" fill="#ECECE8"/>
      <text x="38" y="313" fill="#111111">SEAT 45.6 cm</text>

      <!-- Active Desk Datum Callout -->
      <rect x="260" y="224" width="154" height="24" fill="#111111"/>
      <text x="270" y="240" fill="#F5F5F3">DESK 69.2 cm (27.2")</text>

      <!-- Reference scale footer -->
      <text x="34" y="380" font-size="10.5" fill="#5C5B56">REF: 175 CM (5'9") · SNEAKERS +2.5 CM · 27" DISPLAY</text>
    </g>

    <!-- Single Leica Vermilion-Bronze Focal Calibration Dot -->
    <circle cx="244" cy="210" r="14" fill="#C85A32" fill-opacity="0.18"/>
    <circle cx="244" cy="210" r="6.5" fill="#C85A32" stroke="#ECECE8" stroke-width="2"/>
  </svg>`;

  return `<div class="plate">
    <div class="top-bar-accent"></div>
    <div class="masthead">
      <div class="brand-lockup">
        ${miniLogoSvg()}
        <span class="brand-word">ErgoAtlas</span>
        <span class="brand-sep"></span>
        <span class="mono-meta">Architectural Ergonomics Reference</span>
      </div>
      <div class="focal-pill">
        <span class="focal-dot"></span>
        <span>36 Chairs &amp; Desks · BIFMA G1-2013</span>
      </div>
    </div>

    <div class="hero-body">
      <div>
        <div class="eyebrow">
          <span>BIFMA G1-2013 &amp; ISO 9241-5</span>
          <span>·</span>
          <span>1:1 SCALE</span>
        </div>
        <h1 class="hero-title">ErgoAtlas —<br/>1:1 <em>Ergonomic Fit</em> Studio</h1>
        <p class="hero-sub">
          Calibrate exact seat height, seat depth, sit-stand desk elevation, and display sightlines against 22 flagship chairs and 14 standing desks.
        </p>
        <div class="spec-strip">
          <div>
            <div class="spec-k">Ergonomic Chairs</div>
            <div class="spec-v">22 Models</div>
          </div>
          <div>
            <div class="spec-k">Standing Desks</div>
            <div class="spec-v">14 Models</div>
          </div>
          <div>
            <div class="spec-k">Stature Envelope</div>
            <div class="spec-v">145–208 cm</div>
          </div>
        </div>
      </div>
      <div class="diagram-stage">
        ${diagramSvg}
      </div>
    </div>

    <div class="footer-rail">
      <div class="footer-url">ergoatlas<span>.com</span></div>
      <div class="footer-note">Zero-Signup Biomechanics Workbench · US / DE / FR / JP Verified Specs</div>
    </div>
  </div>`;
}

function buildChairDiagramSvg(item) {
  const shMin = item.seatHeightMinCm ?? 40;
  const shMax = item.seatHeightMaxCm ?? 52;
  const sdMin = item.seatDepthMinCm ?? 41;
  const sdMax = item.seatDepthMaxCm ?? 46;

  // Map 36..58 cm onto y=250..64 (inverted: higher cm = higher on chart)
  const scaleMin = 36;
  const scaleMax = 58;
  const yOf = (cm) => 248 - ((cm - scaleMin) / (scaleMax - scaleMin)) * 184;
  const yTop = yOf(shMax);
  const yBot = yOf(shMin);

  // Seat depth scale 36..52 cm onto x=36..366
  const xOf = (cm) => 36 + ((cm - 36) / (52 - 36)) * 330;
  const xL = xOf(sdMin);
  const xR = Math.max(xL + 8, xOf(sdMax));

  return `<svg width="398" height="330" viewBox="0 0 398 330" xmlns="http://www.w3.org/2000/svg">
    <!-- Top label -->
    <text x="0" y="16" font-family="JetBrains Mono, monospace" font-size="11" font-weight="600" fill="#5C5B56" letter-spacing="1">SEAT ELEVATION ENVELOPE (CM)</text>

    <!-- Elevation scale track -->
    <line x1="48" y1="64" x2="48" y2="248" stroke="#C4C2B8" stroke-width="2"/>
    <line x1="42" y1="64" x2="152" y2="64" stroke="#D5D4CC" stroke-width="1" stroke-dasharray="3 3"/>
    <line x1="42" y1="156" x2="152" y2="156" stroke="#D5D4CC" stroke-width="1" stroke-dasharray="3 3"/>
    <line x1="42" y1="248" x2="152" y2="248" stroke="#D5D4CC" stroke-width="1" stroke-dasharray="3 3"/>
    <text x="0" y="68" font-family="JetBrains Mono, monospace" font-size="10.5" fill="#7A7870">58 cm</text>
    <text x="0" y="160" font-family="JetBrains Mono, monospace" font-size="10.5" fill="#7A7870">47 cm</text>
    <text x="0" y="252" font-family="JetBrains Mono, monospace" font-size="10.5" fill="#7A7870">36 cm</text>

    <!-- Active travel bar -->
    <rect x="66" y="${yTop.toFixed(1)}" width="22" height="${Math.max(10, yBot - yTop).toFixed(1)}" fill="#C85A32" fill-opacity="0.18" stroke="#C85A32" stroke-width="2"/>
    <circle cx="77" cy="${yTop.toFixed(1)}" r="4.5" fill="#C85A32"/>
    <circle cx="77" cy="${yBot.toFixed(1)}" r="4.5" fill="#111111"/>
    <text x="98" y="${(yTop + 4).toFixed(1)}" font-family="JetBrains Mono, monospace" font-size="11.5" font-weight="700" fill="#C85A32">${shMax.toFixed(1)} cm</text>
    <text x="98" y="${(yBot + 4).toFixed(1)}" font-family="JetBrains Mono, monospace" font-size="11.5" font-weight="700" fill="#111111">${shMin.toFixed(1)} cm</text>

    <!-- Minimalist Chair Drafting Silhouette on Right -->
    <g transform="translate(182, 42)" fill="none" stroke="#111111" stroke-linecap="round" stroke-linejoin="round">
      <line x1="10" y1="206" x2="196" y2="206" stroke="#111111" stroke-opacity="0.22" stroke-width="1.5"/>
      <path d="M56 26 C46 72, 62 108, 68 144 H146" stroke-width="6"/>
      <path d="M106 144 V206" stroke-width="5.5"/>
      <path d="M62 206 H150" stroke-width="5.5"/>
      <path d="M104 144 V102 M86 102 H126" stroke-width="4"/>
      <circle cx="146" cy="144" r="6" fill="#C85A32" stroke="#ECECE8" stroke-width="2"/>
    </g>

    <!-- Bottom Seat Depth Horizontal Caliper -->
    <line x1="0" y1="274" x2="398" y2="274" stroke="#D5D4CC" stroke-width="1"/>
    <text x="0" y="294" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="600" fill="#5C5B56">SEAT DEPTH: ${sdMin === sdMax ? `${sdMin.toFixed(1)} CM FIXED` : `${sdMin.toFixed(1)}–${sdMax.toFixed(1)} CM SLIDE`}</text>
    <line x1="36" y1="312" x2="366" y2="312" stroke="#C4C2B8" stroke-width="3" stroke-linecap="round"/>
    <line x1="${xL.toFixed(1)}" y1="312" x2="${xR.toFixed(1)}" y2="312" stroke="#C85A32" stroke-width="7" stroke-linecap="round"/>
    <text x="0" y="316" font-family="JetBrains Mono, monospace" font-size="10" fill="#7A7870">36</text>
    <text x="374" y="316" font-family="JetBrains Mono, monospace" font-size="10" fill="#7A7870">52</text>
  </svg>`;
}

function buildDeskDiagramSvg(item) {
  const dMin = item.deskHeightMinCm ?? 60;
  const dMax = item.deskHeightMaxCm ?? 125;
  const depth = item.desktopDepthCm ?? 76;
  const cols = item.frameColumns ?? 2;
  const stages = item.stageCount ?? 3;

  // Map 54..136 cm onto y=250..62
  const yOf = (cm) => 248 - ((cm - 54) / (136 - 54)) * 186;
  const yTop = yOf(dMax);
  const yBot = yOf(dMin);
  const yBifmaLow = yOf(58.0);
  const yBifmaHigh = yOf(122.0);

  return `<svg width="398" height="330" viewBox="0 0 398 330" xmlns="http://www.w3.org/2000/svg">
    <text x="0" y="16" font-family="JetBrains Mono, monospace" font-size="11" font-weight="600" fill="#5C5B56" letter-spacing="1">SIT–STAND TRAVEL VS BIFMA G1 (CM)</text>

    <!-- BIFMA G1 reference dashed bands -->
    <line x1="48" y1="62" x2="48" y2="248" stroke="#C4C2B8" stroke-width="2"/>
    <line x1="44" y1="${yBifmaHigh.toFixed(1)}" x2="94" y2="${yBifmaHigh.toFixed(1)}" stroke="#111111" stroke-opacity="0.22" stroke-width="1" stroke-dasharray="3 3"/>
    <line x1="44" y1="${yBifmaLow.toFixed(1)}" x2="94" y2="${yBifmaLow.toFixed(1)}" stroke="#111111" stroke-opacity="0.22" stroke-width="1" stroke-dasharray="3 3"/>
    <text x="0" y="66" font-family="JetBrains Mono, monospace" font-size="10" fill="#7A7870">136</text>
    <text x="0" y="158" font-family="JetBrains Mono, monospace" font-size="10" fill="#7A7870">95</text>
    <text x="0" y="252" font-family="JetBrains Mono, monospace" font-size="10" fill="#7A7870">54</text>

    <!-- Active Desk Travel Envelope -->
    <rect x="64" y="${yTop.toFixed(1)}" width="24" height="${Math.max(12, yBot - yTop).toFixed(1)}" fill="#C85A32" fill-opacity="0.18" stroke="#C85A32" stroke-width="2"/>
    <circle cx="76" cy="${yTop.toFixed(1)}" r="4.5" fill="#C85A32"/>
    <circle cx="76" cy="${yBot.toFixed(1)}" r="4.5" fill="#111111"/>
    <text x="98" y="${(yTop + 4).toFixed(1)}" font-family="JetBrains Mono, monospace" font-size="11.5" font-weight="700" fill="#C85A32">${dMax.toFixed(1)} cm</text>
    <text x="98" y="${(yBot + 4).toFixed(1)}" font-family="JetBrains Mono, monospace" font-size="11.5" font-weight="700" fill="#111111">${dMin.toFixed(1)} cm</text>

    <!-- Minimalist Architectural Standing Desk Elevation -->
    <g transform="translate(194, 42)" fill="none" stroke="#111111" stroke-linecap="round" stroke-linejoin="round">
      <line x1="6" y1="206" x2="196" y2="206" stroke="#111111" stroke-opacity="0.22" stroke-width="1.5"/>
      <!-- Standing plane ghost -->
      <line x1="22" y1="42" x2="180" y2="42" stroke="#111111" stroke-opacity="0.24" stroke-width="4" stroke-dasharray="5 5"/>
      <!-- Seated plane -->
      <line x1="22" y1="118" x2="180" y2="118" stroke-width="6"/>
      ${
        cols === 4
          ? `<line x1="40" y1="118" x2="40" y2="206" stroke-width="5"/>
             <line x1="62" y1="118" x2="62" y2="206" stroke-width="4" stroke-opacity="0.45"/>
             <line x1="162" y1="118" x2="162" y2="206" stroke-width="5"/>
             <line x1="140" y1="118" x2="140" y2="206" stroke-width="4" stroke-opacity="0.45"/>`
          : `<line x1="50" y1="118" x2="50" y2="206" stroke-width="5.5"/>
             <line x1="152" y1="118" x2="152" y2="206" stroke-width="5.5"/>`
      }
      <line x1="34" y1="206" x2="68" y2="206" stroke-width="5"/>
      <line x1="136" y1="206" x2="170" y2="206" stroke-width="5"/>
      <!-- Vertical lift arrows -->
      <line x1="101" y1="54" x2="101" y2="104" stroke="#C85A32" stroke-width="2"/>
      <path d="M95 62 L101 52 L107 62" stroke="#C85A32" stroke-width="2"/>
      <circle cx="22" cy="118" r="6" fill="#C85A32" stroke="#ECECE8" stroke-width="2"/>
    </g>

    <!-- Bottom Architecture Bar -->
    <line x1="0" y1="274" x2="398" y2="274" stroke="#D5D4CC" stroke-width="1"/>
    <text x="0" y="296" font-family="JetBrains Mono, monospace" font-size="11" font-weight="600" fill="#111111">${stages}-STAGE · ${cols}-COLUMN · ${depth} CM (${cmToInches(depth)}") DEPTH</text>
    <text x="0" y="317" font-family="JetBrains Mono, monospace" font-size="10.5" fill="#5C5B56">STROKE DELTA: ${(dMax - dMin).toFixed(1)} CM (${cmToInches(dMax - dMin)}") · LOAD ${item.maxLoadKg} KG</text>
  </svg>`;
}

function buildGearOgHtml(item) {
  const isChair = item.category === 'chair';
  const name = shortModelTitle(item);
  const fSize = titleFontSize(name, 54);

  let travelLabel, travelMain, travelSub;
  let fitRangeMain, fitRangeSub;
  let secondaryBadge;

  if (isChair) {
    const shMin = item.seatHeightMinCm ?? 40;
    const shMax = item.seatHeightMaxCm ?? 52;
    const sdMin = item.seatDepthMinCm ?? 41;
    const sdMax = item.seatDepthMaxCm ?? 46;
    const fhMin = item.fitHeightMinCm ?? 155;
    const fhMax = item.fitHeightMaxCm ?? 195;

    travelLabel = 'Seat Height Travel';
    travelMain = `${shMin.toFixed(1)}–${shMax.toFixed(1)} cm`;
    travelSub = `${cmToInches(shMin)}"–${cmToInches(shMax)}" · Depth ${
      sdMin === sdMax ? `${sdMin.toFixed(1)} cm` : `${sdMin.toFixed(1)}–${sdMax.toFixed(1)} cm`
    }`;

    fitRangeMain = `${fhMin}–${fhMax} cm`;
    fitRangeSub = `${formatHeightImperial(fhMin)} – ${formatHeightImperial(fhMax)} stature fit`;
    secondaryBadge = item.sizeCode && item.sizeCode !== 'Std' ? `SIZE ${item.sizeCode}` : `${item.maxLoadKg} KG RATED`;
  } else {
    const dMin = item.deskHeightMinCm ?? 60;
    const dMax = item.deskHeightMaxCm ?? 125;
    const fit = computeDeskFitRange(item);

    travelLabel = 'Desk Height Travel';
    travelMain = `${dMin.toFixed(1)}–${dMax.toFixed(1)} cm`;
    travelSub = `${cmToInches(dMin)}"–${cmToInches(dMax)}" · ${item.stageCount}-Stage ${item.frameColumns}-Leg`;

    fitRangeMain = `${fit.minCm}–${fit.maxCm} cm`;
    fitRangeSub = `${formatHeightImperial(fit.minCm)} – ${formatHeightImperial(fit.maxCm)} ergonomic band`;
    secondaryBadge = item.bifmaCompliant ? 'BIFMA G1-2013' : `${item.stageCount}-STAGE FRAME`;
  }

  const diagramSvg = isChair ? buildChairDiagramSvg(item) : buildDeskDiagramSvg(item);

  return `<div class="plate">
    <div class="top-bar-accent"></div>
    <div class="masthead">
      <div class="brand-lockup">
        ${miniLogoSvg()}
        <span class="brand-word">ErgoAtlas</span>
        <span class="brand-sep"></span>
        <span class="mono-meta">Verified Hardware Spec Plate</span>
      </div>
      <div class="focal-pill">
        <span class="focal-dot"></span>
        <span>${isChair ? 'Ergonomic Chair' : 'Standing Desk'} · 2026 Ledger</span>
      </div>
    </div>

    <div class="gear-body">
      <div class="gear-left">
        <div>
          <div class="cat-row">
            <span class="cat-tag">${isChair ? 'CHAIR SPECIFICATION' : 'STANDING DESK SPEC'}</span>
            <span class="cat-chip ${!isChair && item.bifmaCompliant ? 'bifma' : ''}">${esc(secondaryBadge)}</span>
          </div>
          <div class="gear-brand">${esc(item.brand)}</div>
          <h1 class="gear-title" style="font-size:${fSize}px">${esc(name)}</h1>
          <p class="gear-tagline">${esc(item.tagline)}</p>
        </div>

        <div class="gear-grid">
          <div class="metric-box">
            <div class="metric-label">${esc(travelLabel)}</div>
            <div class="metric-val accent">${esc(travelMain)}</div>
            <div class="metric-sub">${esc(travelSub)}</div>
          </div>
          <div class="metric-box">
            <div class="metric-label">Verified Fit Height</div>
            <div class="metric-val">${esc(fitRangeMain)}</div>
            <div class="metric-sub">${esc(fitRangeSub)}</div>
          </div>
          <div class="metric-box">
            <div class="metric-label">Warranty &amp; Load</div>
            <div class="metric-val">${item.warrantyYears} Years</div>
            <div class="metric-sub">Max Load ${item.maxLoadKg} kg (${Math.round(item.maxLoadKg * 2.20462)} lb)</div>
          </div>
          <div class="metric-box">
            <div class="metric-label">Street Price (US / EU)</div>
            <div class="metric-val">${fmtUsd(item.priceUsd)}</div>
            <div class="metric-sub">€${item.priceEur.toLocaleString('en-US')} · ¥${item.priceJpy.toLocaleString('en-US')}</div>
          </div>
        </div>
      </div>

      <div class="gear-right">
        ${diagramSvg}
      </div>
    </div>

    <div class="footer-rail">
      <div class="footer-url">ergoatlas<span>.com</span>/gear/${esc(item.slug)}/</div>
      <div class="footer-note">Test 1:1 Biomechanical Fit at Your Height · BIFMA G1-2013</div>
    </div>
  </div>`;
}

function buildCompareDeltaPill(left, right) {
  const priceDiff = Math.abs(left.priceUsd - right.priceUsd);
  if (left.category === 'chair' && right.category === 'chair') {
    const lowDiff = Math.abs((left.seatHeightMinCm ?? 40) - (right.seatHeightMinCm ?? 40));
    const depthDiff = Math.abs((left.seatDepthMaxCm ?? 45) - (right.seatDepthMaxCm ?? 45));
    if (lowDiff >= 1.0) {
      return `SEAT LOW Δ ${lowDiff.toFixed(1)} CM · PRICE Δ ${fmtUsd(priceDiff)}`;
    }
    if (depthDiff >= 1.0) {
      return `MAX DEPTH Δ ${depthDiff.toFixed(1)} CM · PRICE Δ ${fmtUsd(priceDiff)}`;
    }
    return `LOAD ${left.maxLoadKg} VS ${right.maxLoadKg} KG · PRICE Δ ${fmtUsd(priceDiff)}`;
  }
  const lowDiff = Math.abs((left.deskHeightMinCm ?? 60) - (right.deskHeightMinCm ?? 60));
  const highDiff = Math.abs((left.deskHeightMaxCm ?? 125) - (right.deskHeightMaxCm ?? 125));
  if (lowDiff >= 2.0) {
    return `MIN DROP Δ ${lowDiff.toFixed(1)} CM · PRICE Δ ${fmtUsd(priceDiff)}`;
  }
  return `MAX LIFT Δ ${highDiff.toFixed(1)} CM · PRICE Δ ${fmtUsd(priceDiff)}`;
}

function buildCompareSideCard(item, isWinner) {
  const isChair = item.category === 'chair';
  const fSize = titleFontSize(item.name, 36);

  const spec1Label = isChair ? 'Seat Height' : 'Height Travel';
  const spec1Val = isChair
    ? `${item.seatHeightMinCm?.toFixed(1)}–${item.seatHeightMaxCm?.toFixed(1)} cm`
    : `${item.deskHeightMinCm?.toFixed(1)}–${item.deskHeightMaxCm?.toFixed(1)} cm`;

  const spec2Label = isChair ? 'Seat Depth' : 'Desktop & Frame';
  const spec2Val = isChair
    ? item.seatDepthMinCm === item.seatDepthMaxCm
      ? `${item.seatDepthMinCm?.toFixed(1)} cm fixed`
      : `${item.seatDepthMinCm?.toFixed(1)}–${item.seatDepthMaxCm?.toFixed(1)} cm`
    : `${item.desktopDepthCm} cm · ${item.stageCount}-Stg ${item.frameColumns}-Leg`;

  const spec3Label = isChair ? 'Fit Stature' : 'BIFMA G1-2013';
  const spec3Val = isChair
    ? `${item.fitHeightMinCm}–${item.fitHeightMaxCm} cm`
    : item.bifmaCompliant
      ? 'Compliant ✓'
      : 'Non-BIFMA Low';

  const spec4Label = 'Warranty / Load';
  const spec4Val = `${item.warrantyYears} Yr · ${item.maxLoadKg} kg`;

  return `<div class="cmp-card ${isWinner ? 'winner' : ''}">
    <div>
      <div class="cmp-card-top">
        <span class="cmp-role ${isWinner ? 'win' : 'alt'}">${isWinner ? '★ DECISIVE WINNER' : 'CHALLENGER'}</span>
        <span class="cmp-price">${fmtUsd(item.priceUsd)}</span>
      </div>
      <div class="cmp-brand">${esc(item.brand)}</div>
      <h2 class="cmp-name" style="font-size:${fSize}px">${esc(item.name)}</h2>
      <p class="cmp-tagline">${esc(item.tagline)}</p>
    </div>
    <div class="cmp-specs">
      <div>
        <div class="cmp-spec-k">${esc(spec1Label)}</div>
        <div class="cmp-spec-v">${esc(spec1Val)}</div>
      </div>
      <div>
        <div class="cmp-spec-k">${esc(spec2Label)}</div>
        <div class="cmp-spec-v">${esc(spec2Val)}</div>
      </div>
      <div>
        <div class="cmp-spec-k">${esc(spec3Label)}</div>
        <div class="cmp-spec-v">${esc(spec3Val)}</div>
      </div>
      <div>
        <div class="cmp-spec-k">${esc(spec4Label)}</div>
        <div class="cmp-spec-v">${esc(spec4Val)}</div>
      </div>
    </div>
  </div>`;
}

function buildCompareOgHtml(comp) {
  const left = getItem(comp.leftSlug);
  const right = getItem(comp.rightSlug);
  if (!left || !right) {
    throw new Error(`Missing items for comparison ${comp.slug}`);
  }
  const leftWins = comp.winnerSlug === left.slug;
  const rightWins = comp.winnerSlug === right.slug;
  const deltaPill = buildCompareDeltaPill(left, right);

  return `<div class="plate">
    <div class="top-bar-accent"></div>
    <div class="masthead">
      <div class="brand-lockup">
        ${miniLogoSvg()}
        <span class="brand-word">ErgoAtlas</span>
        <span class="brand-sep"></span>
        <span class="mono-meta">Head-to-Head Mechanical Verdict</span>
      </div>
      <div class="focal-pill">
        <span class="focal-dot"></span>
        <span>Calibrated at ${comp.testHeightCm} cm (${formatHeightImperial(comp.testHeightCm)})</span>
      </div>
    </div>

    <div class="cmp-body">
      <div class="cmp-split">
        <div class="vs-badge">VS</div>
        ${buildCompareSideCard(left, leftWins)}
        ${buildCompareSideCard(right, rightWins)}
      </div>
      <div class="cmp-verdict-bar">
        <div class="cmp-verdict-text">${esc(comp.verdictHeadline)}</div>
        <div class="cmp-delta-pill">${esc(deltaPill)}</div>
      </div>
    </div>

    <div class="footer-rail">
      <div class="footer-url">ergoatlas<span>.com</span>/compare/${esc(comp.slug)}/</div>
      <div class="footer-note">Zero-Hedging Spec Audit · Walk-Away Cutoffs Included</div>
    </div>
  </div>`;
}

async function main() {
  const t0 = Date.now();
  const pw = resolvePlaywright();
  const executablePath = resolveChromeExecutable();
  if (!executablePath) {
    throw new Error('Headless Chrome/Chromium executable not found.');
  }

  const browser = await pw.chromium.launch({
    executablePath,
    headless: true,
    args: ['--no-sandbox', '--disable-gpu', '--font-render-hinting=none'],
  });

  try {
    // 1. Render 512x512 Brand Icon (pure geometric, zero text)
    const iconPage = await browser.newPage({
      viewport: { width: 512, height: 512 },
      deviceScaleFactor: 1,
    });
    await iconPage.setContent(buildBrandIconHtml(), { waitUntil: 'load' });
    const brandIconPath = path.join(PUBLIC_DIR, 'brand-icon-512.png');
    await iconPage.screenshot({ path: brandIconPath, type: 'png' });
    const brandStat = fs.statSync(brandIconPath);
    console.log(`✓ public/brand-icon-512.png (${(brandStat.size / 1024).toFixed(1)} KB)`);

    // 2. Render 32x32 favicon.ico from public/favicon.svg
    const favSvg = fs.readFileSync(path.join(PUBLIC_DIR, 'favicon.svg'), 'utf8');
    await iconPage.setViewportSize({ width: 32, height: 32 });
    await iconPage.setContent(
      `<!doctype html><html><body style="margin:0;width:32px;height:32px;overflow:hidden;background:transparent">${favSvg.replace('<svg ', '<svg style="width:32px;height:32px;display:block" ')}</body></html>`,
      { waitUntil: 'load' }
    );
    const favPng = await iconPage.screenshot({ type: 'png', omitBackground: true });
    const icoPath = path.join(PUBLIC_DIR, 'favicon.ico');
    fs.writeFileSync(icoPath, pngToIco(favPng, 32));
    const icoStat = fs.statSync(icoPath);
    console.log(`✓ public/favicon.ico (${icoStat.size} B)`);
    await iconPage.close();

    // 3. Reuse ONE 1200x630 page for og-cover.png + 36 gear + 18 compare = 55 PNGs
    const page = await browser.newPage({
      viewport: { width: 1200, height: 630 },
      deviceScaleFactor: 1,
    });
    await page.setContent(SHARED_SHELL_HTML, { waitUntil: 'networkidle' });
    await page.evaluate(async () => {
      if (document.fonts && document.fonts.ready) {
        await document.fonts.ready;
      }
    });

    const loadedFonts = await page.evaluate(() =>
      Array.from(document.fonts)
        .filter((f) => f.status === 'loaded')
        .map((f) => f.family)
    );
    console.log(`✓ Fonts loaded: ${[...new Set(loadedFonts)].join(', ') || 'system fallback'}`);

    async function renderStage(html, outPath) {
      await page.evaluate((markup) => {
        const el = document.getElementById('stage');
        if (el) el.innerHTML = markup;
      }, html);
      await page.evaluate(
        () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))
      );
      await page.screenshot({ path: outPath, type: 'png' });
    }

    // Hero OG cover
    const heroPath = path.join(PUBLIC_DIR, 'og-cover.png');
    await renderStage(buildHeroOgHtml(), heroPath);
    console.log(`✓ public/og-cover.png (${(fs.statSync(heroPath).size / 1024).toFixed(1)} KB)`);

    // 36 Gear OG plates
    let gearCount = 0;
    for (const item of ERGO_ITEMS) {
      const outPath = path.join(OG_DIR, `gear-${item.slug}.png`);
      await renderStage(buildGearOgHtml(item), outPath);
      gearCount++;
    }
    console.log(`✓ Generated ${gearCount} gear OG covers in public/og/gear-*.png`);

    // 18 Comparison OG plates
    let cmpCount = 0;
    for (const comp of COMPARISONS) {
      const outPath = path.join(OG_DIR, `compare-${comp.slug}.png`);
      await renderStage(buildCompareOgHtml(comp), outPath);
      cmpCount++;
    }
    console.log(`✓ Generated ${cmpCount} comparison OG covers in public/og/compare-*.png`);

    await page.close();
    const elapsed = ((Date.now() - t0) / 1000).toFixed(1);
    console.log(`✓ Completed all ${2 + 1 + gearCount + cmpCount} visual assets in ${elapsed}s`);
  } finally {
    await browser.close();
  }
}

main().catch((err) => {
  console.error('gen-og-covers failed:', err);
  process.exit(1);
});
