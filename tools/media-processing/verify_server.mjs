import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';

const publicDir = path.resolve('C:/Users/Home/Desktop/the-hype-co/public');

const videos = [
  'assets/videos/hero/hero-desktop-1080p.mp4',
  'assets/videos/hero/hero-desktop-720p.mp4',
  'assets/videos/hero/hero-mobile-720p.mp4',
  'assets/videos/hero/hero-mobile-1080p.mp4',
  'assets/videos/events/gala-party-720p.mp4',
  'assets/videos/events/dj-stage-720p.mp4',
  'assets/videos/events/concert-audience-720p.mp4',
  'assets/videos/festivals/festival-hyperlapse-720p.mp4',
  'assets/videos/festivals/dj-led-stage-720p.mp4',
  'assets/videos/festivals/festival-audience-720p.mp4',
  'assets/videos/concerts/cultural-night-event-720p.mp4',
  'assets/videos/concerts/overhead-outdoor-concert-1080p.mp4',
  'assets/videos/concerts/concert-confetti-720p.mp4',
  'assets/videos/weddings/indian-wedding-gold-1080p.mp4',
  'assets/videos/weddings/illuminated-event-stage-1080p.mp4',
  'assets/videos/weddings/ornate-event-venue-720p.mp4',
];

const posters = [
  'assets/posters/hero-desktop-poster.webp',
  'assets/posters/hero-mobile-poster.webp',
  'assets/posters/gala-party-poster.webp',
  'assets/posters/dj-stage-poster.webp',
  'assets/posters/concert-audience-poster.webp',
  'assets/posters/festival-hyperlapse-poster.webp',
  'assets/posters/dj-led-stage-poster.webp',
  'assets/posters/festival-audience-poster.webp',
  'assets/posters/cultural-night-event-poster.webp',
  'assets/posters/overhead-outdoor-concert-poster.webp',
  'assets/posters/concert-confetti-poster.webp',
  'assets/posters/indian-wedding-gold-poster.webp',
  'assets/posters/illuminated-event-stage-poster.webp',
  'assets/posters/ornate-event-venue-poster.webp',
];

const images = [
  'assets/brand/image.webp',
  'assets/brand/optimized/the-hype-co-logo-400w.webp',
  'assets/brand/optimized/the-hype-co-logo-800w.webp',
  'assets/images/events/corporate-event-auditorium-1280w.webp',
  'assets/images/exhibitions/indian-event-booth-1280w.webp',
  'assets/images/weddings/indian-wedding-stage-1280w.webp',
  'assets/images/sports-entertainment/hyderabad-cricket-stadium-1280w.webp',
  'assets/images/pr-media/media-press-coverage-1280w.webp',
];

const html = `<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<title>Phase 03 Media Playback Verification</title>
<style>
  body { font-family: system-ui, sans-serif; background: #111; color: #eee; margin: 20px; }
  .grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; }
  .card { background: #1d1d1d; padding: 8px; border-radius: 8px; }
  video, img { width: 100%; height: 150px; object-fit: cover; border-radius: 4px; background: #000; }
  .label { font-size: 11px; margin-top: 4px; word-break: break-all; }
  #summary { padding: 12px; background: #222; border-radius: 8px; margin-bottom: 16px; font-family: monospace; white-space: pre-wrap; }
</style>
</head>
<body>
<h2>Phase 03 Playback & Decode Verification</h2>
<div id="summary">Verifying...</div>
<div class="grid" id="grid"></div>
<script>
const videos = ${JSON.stringify(videos)};
const imgs = ${JSON.stringify([...posters, ...images])};
const grid = document.getElementById('grid');

async function run() {
  const videoResults = [];
  const vPromises = videos.map(src => new Promise(resolve => {
    const card = document.createElement('div');
    card.className = 'card';
    const v = document.createElement('video');
    v.src = '/' + src;
    v.muted = true;
    v.playsInline = true;
    v.loop = true;
    v.preload = 'auto';
    const lbl = document.createElement('div');
    lbl.className = 'label';
    lbl.textContent = src;
    card.appendChild(v);
    card.appendChild(lbl);
    grid.appendChild(card);

    let done = false;
    const finish = (ok, reason) => {
      if (done) return;
      done = true;
      videoResults.push({
        src, ok, reason,
        width: v.videoWidth,
        height: v.videoHeight,
        duration: +v.duration.toFixed(2) || 0,
        readyState: v.readyState,
        currentTime: +v.currentTime.toFixed(3),
        error: v.error ? v.error.code : null
      });
      resolve();
    };
    v.addEventListener('canplay', async () => {
      try {
        await v.play();
        setTimeout(() => finish(v.currentTime > 0 && v.videoWidth > 0, 'played'), 450);
      } catch (e) {
        finish(false, 'play error: ' + e.message);
      }
    }, { once: true });
    v.addEventListener('error', () => finish(false, 'media error'), { once: true });
    setTimeout(() => finish(v.readyState >= 2 && v.videoWidth > 0, 'timeout readyState=' + v.readyState), 12000);
  }));

  const imgResults = [];
  const iPromises = imgs.map(src => new Promise(resolve => {
    const card = document.createElement('div');
    card.className = 'card';
    const im = document.createElement('img');
    im.src = '/' + src;
    const lbl = document.createElement('div');
    lbl.className = 'label';
    lbl.textContent = src;
    card.appendChild(im);
    card.appendChild(lbl);
    grid.appendChild(card);

    im.onload = () => {
      imgResults.push({ src, ok: im.naturalWidth > 0, width: im.naturalWidth, height: im.naturalHeight });
      resolve();
    };
    im.onerror = () => {
      imgResults.push({ src, ok: false, width: 0, height: 0 });
      resolve();
    };
  }));

  await Promise.all([...vPromises, ...iPromises]);
  const passedV = videoResults.filter(r => r.ok).length;
  const passedI = imgResults.filter(r => r.ok).length;
  window.__verifyReport = { passedVideos: passedV, totalVideos: videoResults.length, passedImages: passedI, totalImages: imgResults.length, videoResults, imgResults };
  document.getElementById('summary').textContent =
    'VIDEOS: ' + passedV + '/' + videoResults.length + ' passed | IMAGES/POSTERS: ' + passedI + '/' + imgResults.length + ' passed\\n' +
    videoResults.map(r => (r.ok ? 'PASS' : 'FAIL') + ' | ' + r.src + ' | ' + r.width + 'x' + r.height + ' | ' + r.duration + 's | t=' + r.currentTime).join('\\n');
}
run();
</script>
</body>
</html>`;

const mime = { '.mp4': 'video/mp4', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.html': 'text/html' };

const server = http.createServer((req, res) => {
  const urlPath = (req.url || '/').split('?')[0];
  if (urlPath === '/favicon.ico') {
    res.writeHead(204);
    res.end();
    return;
  }
  if (urlPath === '/verify.html') {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(html);
    return;
  }
  const rel = urlPath.replace(/^\/+/, '');
  const full = path.resolve(publicDir, rel);
  if (!full.startsWith(publicDir) || !fs.existsSync(full) || fs.statSync(full).isDirectory()) {
    res.writeHead(404);
    res.end('Not found');
    return;
  }
  const stat = fs.statSync(full);
  const ext = path.extname(full).toLowerCase();
  const ctype = mime[ext] || 'application/octet-stream';
  const range = req.headers.range;
  if (range) {
    const parts = range.replace(/bytes=/, '').split('-');
    const start = parseInt(parts[0], 10);
    const end = parts[1] ? parseInt(parts[1], 10) : stat.size - 1;
    res.writeHead(206, {
      'Content-Range': `bytes ${start}-${end}/${stat.size}`,
      'Accept-Ranges': 'bytes',
      'Content-Length': end - start + 1,
      'Content-Type': ctype,
    });
    fs.createReadStream(full, { start, end }).pipe(res);
  } else {
    res.writeHead(200, { 'Content-Length': stat.size, 'Content-Type': ctype, 'Accept-Ranges': 'bytes' });
    fs.createReadStream(full).pipe(res);
  }
});

server.listen(4173, '127.0.0.1', () => {
  console.log('Verification server listening on http://127.0.0.1:4173/verify.html');
});
