import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve('C:/Users/Home/Desktop/the-hype-co');
const fontBase = path.join(root, 'tools/font-eval/node_modules/@fontsource');
const refBase = path.join(root, 'docs/phase-01/references/desktop');

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Phase 05 Typography Visual Comparison</title>
<style>
  @font-face { font-family: 'Barlow Condensed'; font-weight: 700; font-display: swap; src: url('/fonts/barlow-condensed/files/barlow-condensed-latin-700-normal.woff2') format('woff2'); }
  @font-face { font-family: 'Barlow Condensed'; font-weight: 800; font-display: swap; src: url('/fonts/barlow-condensed/files/barlow-condensed-latin-800-normal.woff2') format('woff2'); }
  @font-face { font-family: 'Big Shoulders Display'; font-weight: 700; font-display: swap; src: url('/fonts/big-shoulders-display/files/big-shoulders-display-latin-700-normal.woff2') format('woff2'); }
  @font-face { font-family: 'Big Shoulders Display'; font-weight: 800; font-display: swap; src: url('/fonts/big-shoulders-display/files/big-shoulders-display-latin-800-normal.woff2') format('woff2'); }
  @font-face { font-family: 'Antonio'; font-weight: 700; font-display: swap; src: url('/fonts/antonio/files/antonio-latin-700-normal.woff2') format('woff2'); }
  @font-face { font-family: 'Archivo Narrow'; font-weight: 700; font-display: swap; src: url('/fonts/archivo-narrow/files/archivo-narrow-latin-700-normal.woff2') format('woff2'); }
  @font-face { font-family: 'DM Sans'; font-weight: 400; font-display: swap; src: url('/fonts/dm-sans/files/dm-sans-latin-400-normal.woff2') format('woff2'); }
  @font-face { font-family: 'DM Sans'; font-weight: 500; font-display: swap; src: url('/fonts/dm-sans/files/dm-sans-latin-500-normal.woff2') format('woff2'); }
  @font-face { font-family: 'Plus Jakarta Sans'; font-weight: 400; font-display: swap; src: url('/fonts/plus-jakarta-sans/files/plus-jakarta-sans-latin-400-normal.woff2') format('woff2'); }
  @font-face { font-family: 'Plus Jakarta Sans'; font-weight: 500; font-display: swap; src: url('/fonts/plus-jakarta-sans/files/plus-jakarta-sans-latin-500-normal.woff2') format('woff2'); }
  @font-face { font-family: 'Instrument Sans'; font-weight: 400; font-display: swap; src: url('/fonts/instrument-sans/files/instrument-sans-latin-400-normal.woff2') format('woff2'); }
  @font-face { font-family: 'Instrument Sans'; font-weight: 500; font-display: swap; src: url('/fonts/instrument-sans/files/instrument-sans-latin-500-normal.woff2') format('woff2'); }

  * { box-sizing: border-box; }
  body { margin: 0; background: #FDF8F5; color: #000; font-family: 'DM Sans', sans-serif; padding: 24px; }
  h1, h2, h3 { margin: 0; }
  .section-title { font-size: 13px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: #FF5400; margin: 24px 0 12px; }
  .grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
  .grid-3 { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; }
  @media (max-width: 767px) { .grid, .grid-3 { grid-template-columns: 1fr; } body { padding: 12px; } }
  .card { border: 1px solid rgba(0,0,0,0.12); border-radius: 16px; overflow: hidden; background: #fff; }
  .card-head { padding: 10px 14px; background: #000; color: #FDF8F5; font-size: 12px; display: flex; justify-content: space-between; }
  .hero-box { background: #F9E2E1; padding: 28px 18px; text-align: center; }
  .display-h1 { color: #FF5400; text-transform: uppercase; line-height: 0.8; font-size: clamp(44px, 6.2vw, 96px); margin-bottom: 14px; }
  .display-sub { color: #000; text-transform: uppercase; line-height: 0.85; font-size: clamp(28px, 3.8vw, 54px); }
  .manifesto-box { background: #FDF8F5; padding: 20px; text-align: center; }
  .manifesto { font-size: clamp(24px, 2.8vw, 42px); line-height: 1.05; letter-spacing: -0.02em; color: #000; }
  .body-box { background: #FDF8F5; padding: 20px; }
  .pill { display: inline-block; background: #000; color: #F9E2E1; border-radius: 999px; padding: 6px 14px; font-size: 14px; font-weight: 500; margin-right: 8px; }
  .pill-white { display: inline-block; background: #fff; color: #000; border: 1px solid #FF5400; border-radius: 999px; padding: 8px 16px; font-size: 16px; font-weight: 500; margin-top: 10px; }
  .ref-img { width: 100%; height: auto; display: block; border-radius: 8px; }
</style>
</head>
<body>
  <div class="section-title">Reference Screenshots (MD Nichrome Bold/Dark + Neue Montreal Regular/Medium)</div>
  <div class="grid-3">
    <div class="card"><div class="card-head"><span>Ref Hero (MD Nichrome Bold)</span></div><img class="ref-img" src="/refs/01_home_1920x1080_hero.png" /></div>
    <div class="card"><div class="card-head"><span>Ref Manifesto (MD Nichrome Dark)</span></div><img class="ref-img" src="/refs/04_home_1920x1080_about_pills.png" /></div>
    <div class="card"><div class="card-head"><span>Ref FAQ (Neue Montreal Medium/Regular)</span></div><img class="ref-img" src="/refs/15_home_1920x1080_faq.png" /></div>
  </div>

  <div class="section-title">Display Font Candidates (SIL OFL-1.1)</div>
  <div class="grid">
    <div class="card">
      <div class="card-head"><strong>1. Barlow Condensed (700 / 800)</strong><span>Medium-Condensed Geometric</span></div>
      <div class="hero-box" style="font-family: 'Barlow Condensed', sans-serif;">
        <div class="display-h1" style="font-weight: 800;">WE CREATE<br/>HYPE.</div>
        <div class="display-sub" style="font-weight: 700;">THE HYPE CO. — WHAT WE DO.</div>
      </div>
      <div class="manifesto-box" style="font-family: 'Barlow Condensed', sans-serif;">
        <div class="manifesto" style="font-weight: 700;">From concept to execution, experiences that make an impact. Events. Exhibitions. Experiences.</div>
      </div>
    </div>

    <div class="card">
      <div class="card-head"><strong>2. Big Shoulders Display (700 / 800)</strong><span>Narrow Tall Condensed</span></div>
      <div class="hero-box" style="font-family: 'Big Shoulders Display', sans-serif;">
        <div class="display-h1" style="font-weight: 800;">WE CREATE<br/>HYPE.</div>
        <div class="display-sub" style="font-weight: 700;">THE HYPE CO. — WHAT WE DO.</div>
      </div>
      <div class="manifesto-box" style="font-family: 'Big Shoulders Display', sans-serif;">
        <div class="manifesto" style="font-weight: 700;">From concept to execution, experiences that make an impact. Events. Exhibitions. Experiences.</div>
      </div>
    </div>

    <div class="card">
      <div class="card-head"><strong>3. Antonio (700)</strong><span>Clean Retro-Condensed</span></div>
      <div class="hero-box" style="font-family: 'Antonio', sans-serif;">
        <div class="display-h1" style="font-weight: 700;">WE CREATE<br/>HYPE.</div>
        <div class="display-sub" style="font-weight: 700;">THE HYPE CO. — WHAT WE DO.</div>
      </div>
      <div class="manifesto-box" style="font-family: 'Antonio', sans-serif;">
        <div class="manifesto" style="font-weight: 700;">From concept to execution, experiences that make an impact. Events. Exhibitions. Experiences.</div>
      </div>
    </div>

    <div class="card">
      <div class="card-head"><strong>4. Archivo Narrow (700)</strong><span>Grotesque Condensed</span></div>
      <div class="hero-box" style="font-family: 'Archivo Narrow', sans-serif;">
        <div class="display-h1" style="font-weight: 700;">WE CREATE<br/>HYPE.</div>
        <div class="display-sub" style="font-weight: 700;">THE HYPE CO. — WHAT WE DO.</div>
      </div>
      <div class="manifesto-box" style="font-family: 'Archivo Narrow', sans-serif;">
        <div class="manifesto" style="font-weight: 700;">From concept to execution, experiences that make an impact. Events. Exhibitions. Experiences.</div>
      </div>
    </div>
  </div>

  <div class="section-title">Body Font Candidates (SIL OFL-1.1) — vs Neue Montreal</div>
  <div class="grid-3">
    <div class="card">
      <div class="card-head"><strong>A. DM Sans (400 / 500)</strong></div>
      <div class="body-box" style="font-family: 'DM Sans', sans-serif;">
        <div><span class="pill">Events &amp; Exhibitions</span><span class="pill">Let's Talk.</span></div>
        <div class="pill-white">What kind of projects do you take on?</div>
        <p style="font-size: 15px; line-height: 1.45; margin-top: 12px;">THE HYPE CO. delivers end-to-end solutions from concept and design to final on-ground execution across Maharashtra and the Mumbai Metropolitan Region.</p>
      </div>
    </div>

    <div class="card">
      <div class="card-head"><strong>B. Plus Jakarta Sans (400 / 500)</strong></div>
      <div class="body-box" style="font-family: 'Plus Jakarta Sans', sans-serif;">
        <div><span class="pill">Events &amp; Exhibitions</span><span class="pill">Let's Talk.</span></div>
        <div class="pill-white">What kind of projects do you take on?</div>
        <p style="font-size: 15px; line-height: 1.45; margin-top: 12px;">THE HYPE CO. delivers end-to-end solutions from concept and design to final on-ground execution across Maharashtra and the Mumbai Metropolitan Region.</p>
      </div>
    </div>

    <div class="card">
      <div class="card-head"><strong>C. Instrument Sans (400 / 500)</strong></div>
      <div class="body-box" style="font-family: 'Instrument Sans', sans-serif;">
        <div><span class="pill">Events &amp; Exhibitions</span><span class="pill">Let's Talk.</span></div>
        <div class="pill-white">What kind of projects do you take on?</div>
        <p style="font-size: 15px; line-height: 1.45; margin-top: 12px;">THE HYPE CO. delivers end-to-end solutions from concept and design to final on-ground execution across Maharashtra and the Mumbai Metropolitan Region.</p>
      </div>
    </div>
  </div>
</body>
</html>`;

const mime = { '.woff2': 'font/woff2', '.png': 'image/png', '.html': 'text/html' };

http.createServer((req, res) => {
  const urlPath = (req.url || '/').split('?')[0];
  if (urlPath === '/' || urlPath === '/compare.html') {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(html);
    return;
  }
  let full = null;
  if (urlPath.startsWith('/fonts/')) {
    full = path.resolve(fontBase, urlPath.slice('/fonts/'.length));
    if (!full.startsWith(fontBase)) full = null;
  } else if (urlPath.startsWith('/refs/')) {
    full = path.resolve(refBase, urlPath.slice('/refs/'.length));
    if (!full.startsWith(refBase)) full = null;
  }
  if (!full || !fs.existsSync(full)) {
    res.writeHead(404);
    res.end('Not found');
    return;
  }
  const ext = path.extname(full);
  res.writeHead(200, { 'Content-Type': mime[ext] || 'application/octet-stream' });
  fs.createReadStream(full).pipe(res);
}).listen(4174, '127.0.0.1', () => {
  console.log('Typography comparison server listening on http://127.0.0.1:4174/compare.html');
});
