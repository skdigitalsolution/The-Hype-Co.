import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const root = 'C:/Users/Home/Desktop/the-hype-co';
const ffmpeg = path.join(root, 'tools/media-processing/node_modules/@ffmpeg-installer/win32-x64/ffmpeg.exe');
const ffprobe = path.join(root, 'tools/media-processing/node_modules/ffprobe-static/bin/win32/x64/ffprobe.exe');
const vSrc = path.join(root, 'source-assets/media-originals/videos');
const vOut = path.join(root, 'public/assets/videos');
const pOut = path.join(root, 'public/assets/posters');

function checkFastStart(filePath) {
  const fd = fs.openSync(filePath, 'r');
  const buf = Buffer.alloc(Math.min(4096, fs.statSync(filePath).size));
  fs.readSync(fd, buf, 0, buf.length, 0);
  fs.closeSync(fd);
  let pos = 0;
  while (pos + 8 <= buf.length) {
    let size = buf.readUInt32BE(pos);
    const type = buf.slice(pos + 4, pos + 8).toString('ascii');
    if (type === 'moov') return true;
    if (type === 'mdat') return false;
    if (size < 8) break;
    pos += size;
  }
  return false;
}

function probeFile(filePath) {
  const raw = execFileSync(ffprobe, [
    '-v', 'quiet',
    '-print_format', 'json',
    '-show_format',
    '-show_streams',
    filePath,
  ]).toString();
  const data = JSON.parse(raw);
  const v = (data.streams || []).find(s => s.codec_type === 'video') || {};
  const a = (data.streams || []).find(s => s.codec_type === 'audio') || null;
  return {
    bytes: fs.statSync(filePath).size,
    duration: +Number(data.format?.duration || v.duration || 0).toFixed(2),
    codec: v.codec_name,
    width: v.width,
    height: v.height,
    pixFmt: v.pix_fmt,
    fps: v.avg_frame_rate,
    hasAudio: Boolean(a),
    fastStart: checkFastStart(filePath),
  };
}

function encodeVideo(srcFile, outRel, opts) {
  const inPath = path.join(vSrc, srcFile);
  const outPath = path.join(root, outRel);
  const args = ['-y'];
  if (opts.ss !== undefined) args.push('-ss', String(opts.ss));
  args.push('-i', inPath);
  if (opts.t !== undefined) args.push('-t', String(opts.t));
  if (opts.vf) args.push('-vf', opts.vf);
  args.push(
    '-c:v', 'libx264',
    '-preset', 'slow',
    '-profile:v', 'high',
    '-level', '4.1',
    '-pix_fmt', 'yuv420p',
    '-crf', String(opts.crf ?? 26)
  );
  if (opts.maxrate) {
    args.push('-maxrate', opts.maxrate, '-bufsize', opts.bufsize || opts.maxrate);
  }
  args.push('-an', '-movflags', '+faststart', outPath);

  execFileSync(ffmpeg, args, { stdio: 'ignore' });
  const info = probeFile(outPath);
  return { outRel, ...info };
}

function makePoster(srcFile, posterRel, ts, scaleFilter) {
  const inPath = path.join(vSrc, srcFile);
  const outPath = path.join(root, posterRel);
  const args = ['-y', '-ss', String(ts), '-i', inPath, '-vframes', '1'];
  if (scaleFilter) args.push('-vf', scaleFilter);
  args.push('-c:v', 'libwebp', '-quality', '84', outPath);
  execFileSync(ffmpeg, args, { stdio: 'ignore' });
  const raw = execFileSync(ffprobe, [
    '-v', 'quiet', '-print_format', 'json', '-show_streams', outPath
  ]).toString();
  const s = (JSON.parse(raw).streams || [])[0] || {};
  return { posterRel, width: s.width, height: s.height, bytes: fs.statSync(outPath).size };
}

const jobs = [
  // VID-02 Desktop Hero (continuous 10s segment 8s->18s)
  { id: 'VID-02', src: 'pixabay-video-197621.mp4', out: 'public/assets/videos/hero/hero-desktop-1080p.mp4', primary: true, ss: 8, t: 10, vf: 'scale=1920:1080:flags=lanczos', crf: 26, maxrate: '3200k', bufsize: '6400k' },
  { id: 'VID-02', src: 'pixabay-video-197621.mp4', out: 'public/assets/videos/hero/hero-desktop-720p.mp4', primary: false, ss: 8, t: 10, vf: 'scale=1280:720:flags=lanczos', crf: 27, maxrate: '1800k', bufsize: '3600k' },

  // VID-01 Mobile Hero (full 11.63s vertical loop)
  { id: 'VID-01', src: 'pixabay-video-236095.mp4', out: 'public/assets/videos/hero/hero-mobile-720p.mp4', primary: true, vf: 'scale=720:1280:flags=lanczos', crf: 27, maxrate: '1500k', bufsize: '3000k' },
  { id: 'VID-01', src: 'pixabay-video-236095.mp4', out: 'public/assets/videos/hero/hero-mobile-1080p.mp4', primary: false, vf: 'scale=1080:1920:flags=lanczos', crf: 26, maxrate: '3000k', bufsize: '6000k' },

  // VID-03..05 Mixkit Events (720p source - never upscale)
  { id: 'VID-03', src: 'mixkit-5227-gala-party.mp4', out: 'public/assets/videos/events/gala-party-720p.mp4', primary: true, crf: 25, maxrate: '2000k', bufsize: '4000k' },
  { id: 'VID-04', src: 'mixkit-4026-dj-stage.mp4', out: 'public/assets/videos/events/dj-stage-720p.mp4', primary: true, crf: 25, maxrate: '2200k', bufsize: '4400k' },
  { id: 'VID-05', src: 'mixkit-4269-concert-audience.mp4', out: 'public/assets/videos/events/concert-audience-720p.mp4', primary: true, crf: 25, maxrate: '2200k', bufsize: '4400k' },

  // VID-06..08 Mixkit Festivals (720p source - never upscale)
  { id: 'VID-06', src: 'mixkit-4139-festival-hyperlapse.mp4', out: 'public/assets/videos/festivals/festival-hyperlapse-720p.mp4', primary: true, crf: 25, maxrate: '2200k', bufsize: '4400k' },
  { id: 'VID-07', src: 'mixkit-4187-dj-led-stage.mp4', out: 'public/assets/videos/festivals/dj-led-stage-720p.mp4', primary: true, crf: 25, maxrate: '2200k', bufsize: '4400k' },
  { id: 'VID-08', src: 'mixkit-4185-festival-audience.mp4', out: 'public/assets/videos/festivals/festival-audience-720p.mp4', primary: true, crf: 25, maxrate: '2200k', bufsize: '4400k' },

  // VID-09..11 Pexels Concerts
  { id: 'VID-09', src: 'pexels-video-35323943-cultural-night.mp4', out: 'public/assets/videos/concerts/cultural-night-event-720p.mp4', primary: true, vf: 'scale=720:1280:flags=lanczos', crf: 26, maxrate: '1500k', bufsize: '3000k' },
  { id: 'VID-10', src: 'pexels-video-3941285-overhead-concert.mp4', out: 'public/assets/videos/concerts/overhead-outdoor-concert-1080p.mp4', primary: true, ss: 4, t: 12, vf: 'scale=1920:1080:flags=lanczos', crf: 26, maxrate: '2800k', bufsize: '5600k' },
  { id: 'VID-11', src: 'pexels-video-34636825-concert-confetti.mp4', out: 'public/assets/videos/concerts/concert-confetti-720p.mp4', primary: true, vf: 'scale=720:1280:flags=lanczos', crf: 26, maxrate: '2200k', bufsize: '4400k' },

  // VID-12..14 Pexels Weddings
  { id: 'VID-12', src: 'pexels-video-29277601-wedding-gold.mp4', out: 'public/assets/videos/weddings/indian-wedding-gold-1080p.mp4', primary: true, vf: 'scale=1920:1080:flags=lanczos', crf: 26, maxrate: '2400k', bufsize: '4800k' },
  { id: 'VID-13', src: 'pexels-video-4317192-illuminated-stage.mp4', out: 'public/assets/videos/weddings/illuminated-event-stage-1080p.mp4', primary: true, ss: 2, t: 12, vf: 'scale=1920:1080:flags=lanczos', crf: 26, maxrate: '2200k', bufsize: '4400k' },
  { id: 'VID-14', src: 'pexels-video-34975090-ornate-venue.mp4', out: 'public/assets/videos/weddings/ornate-event-venue-720p.mp4', primary: true, ss: 2, t: 12, vf: 'scale=720:1280:flags=lanczos', crf: 26, maxrate: '1800k', bufsize: '3600k' },
];

const posterJobs = [
  { id: 'VID-01', src: 'pixabay-video-236095.mp4', out: 'public/assets/posters/hero-mobile-poster.webp', ts: 2.5, scale: 'scale=1080:-1' },
  { id: 'VID-02', src: 'pixabay-video-197621.mp4', out: 'public/assets/posters/hero-desktop-poster.webp', ts: 12, scale: 'scale=1920:-1' },
  { id: 'VID-03', src: 'mixkit-5227-gala-party.mp4', out: 'public/assets/posters/gala-party-poster.webp', ts: 4, scale: 'scale=1280:-1' },
  { id: 'VID-04', src: 'mixkit-4026-dj-stage.mp4', out: 'public/assets/posters/dj-stage-poster.webp', ts: 3, scale: 'scale=1280:-1' },
  { id: 'VID-05', src: 'mixkit-4269-concert-audience.mp4', out: 'public/assets/posters/concert-audience-poster.webp', ts: 3, scale: 'scale=1280:-1' },
  { id: 'VID-06', src: 'mixkit-4139-festival-hyperlapse.mp4', out: 'public/assets/posters/festival-hyperlapse-poster.webp', ts: 4, scale: 'scale=1280:-1' },
  { id: 'VID-07', src: 'mixkit-4187-dj-led-stage.mp4', out: 'public/assets/posters/dj-led-stage-poster.webp', ts: 4, scale: 'scale=1280:-1' },
  { id: 'VID-08', src: 'mixkit-4185-festival-audience.mp4', out: 'public/assets/posters/festival-audience-poster.webp', ts: 2, scale: 'scale=1280:-1' },
  { id: 'VID-09', src: 'pexels-video-35323943-cultural-night.mp4', out: 'public/assets/posters/cultural-night-event-poster.webp', ts: 4, scale: 'scale=720:-1' },
  { id: 'VID-10', src: 'pexels-video-3941285-overhead-concert.mp4', out: 'public/assets/posters/overhead-outdoor-concert-poster.webp', ts: 8, scale: 'scale=1280:-1' },
  { id: 'VID-11', src: 'pexels-video-34636825-concert-confetti.mp4', out: 'public/assets/posters/concert-confetti-poster.webp', ts: 3, scale: 'scale=720:-1' },
  { id: 'VID-12', src: 'pexels-video-29277601-wedding-gold.mp4', out: 'public/assets/posters/indian-wedding-gold-poster.webp', ts: 4, scale: 'scale=1280:-1' },
  { id: 'VID-13', src: 'pexels-video-4317192-illuminated-stage.mp4', out: 'public/assets/posters/illuminated-event-stage-poster.webp', ts: 5, scale: 'scale=1280:-1' },
  { id: 'VID-14', src: 'pexels-video-34975090-ornate-venue.mp4', out: 'public/assets/posters/ornate-event-venue-poster.webp', ts: 5, scale: 'scale=720:-1' },
];

const videoResults = [];
for (const j of jobs) {
  const res = encodeVideo(j.src, j.out, j);
  videoResults.push({ id: j.id, src: j.src, primary: j.primary, ss: j.ss ?? 0, t: j.t ?? null, ...res });
  console.log(`ENCODED ${j.id} -> ${j.out} | ${res.width}x${res.height} | ${res.duration}s | ${(res.bytes/1048576).toFixed(2)} MB | fastStart=${res.fastStart}`);
}

const posterResults = [];
for (const p of posterJobs) {
  const res = makePoster(p.src, p.out, p.ts, p.scale);
  posterResults.push({ id: p.id, ts: p.ts, ...res });
  console.log(`POSTER ${p.id} -> ${p.out} | ${res.width}x${res.height} | ${(res.bytes/1024).toFixed(1)} KB`);
}

fs.writeFileSync(
  path.join(root, 'tools/media-processing/video_results.json'),
  JSON.stringify({ videoResults, posterResults }, null, 2)
);
