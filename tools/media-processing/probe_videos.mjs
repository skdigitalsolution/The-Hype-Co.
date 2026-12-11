import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const root = 'C:/Users/Home/Desktop/the-hype-co';
const ffprobe = path.join(root, 'tools/media-processing/node_modules/ffprobe-static/bin/win32/x64/ffprobe.exe');
const ffmpeg = path.join(root, 'tools/media-processing/node_modules/@ffmpeg-installer/win32-x64/ffmpeg.exe');
const vdir = path.join(root, 'source-assets/media-originals/videos');
const previews = path.join(root, 'docs/phase-03/previews');

const files = fs.readdirSync(vdir).sort();
const probed = [];

for (const f of files) {
  const full = path.join(vdir, f);
  const raw = execFileSync(ffprobe, [
    '-v', 'quiet',
    '-print_format', 'json',
    '-show_format',
    '-show_streams',
    full,
  ]).toString();
  const data = JSON.parse(raw);
  const vStream = (data.streams || []).find(s => s.codec_type === 'video') || {};
  const aStream = (data.streams || []).find(s => s.codec_type === 'audio') || null;
  probed.push({
    file: f,
    bytes: Number(data.format?.size || fs.statSync(full).size),
    duration: Number(data.format?.duration || vStream.duration || 0),
    bitrate: Number(data.format?.bit_rate || 0),
    codec: vStream.codec_name,
    width: vStream.width,
    height: vStream.height,
    pixFmt: vStream.pix_fmt,
    rFrameRate: vStream.r_frame_rate,
    avgFrameRate: vStream.avg_frame_rate,
    hasAudio: Boolean(aStream),
    audioCodec: aStream ? aStream.codec_name : null,
  });
}

console.log(JSON.stringify(probed, null, 2));

// Extract segment audit frames for VID-02 (desktop hero) and VID-01 (mobile hero)
for (const t of [2, 6, 10, 14, 18, 22]) {
  execFileSync(ffmpeg, [
    '-y', '-ss', String(t),
    '-i', path.join(vdir, 'pixabay-video-197621.mp4'),
    '-vframes', '1',
    '-vf', 'scale=960:-1',
    path.join(previews, `vid02_t${String(t).padStart(2, '0')}s.jpg`)
  ], { stdio: 'ignore' });
}

for (const t of [2, 5, 8]) {
  execFileSync(ffmpeg, [
    '-y', '-ss', String(t),
    '-i', path.join(vdir, 'pixabay-video-236095.mp4'),
    '-vframes', '1',
    '-vf', 'scale=540:-1',
    path.join(previews, `vid01_t${String(t).padStart(2, '0')}s.jpg`)
  ], { stdio: 'ignore' });
}
console.log('Extracted hero audit frames.');
