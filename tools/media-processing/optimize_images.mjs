import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const root = 'C:/Users/Home/Desktop/the-hype-co';
const srcImages = path.join(root, 'source-assets/media-originals/images');
const pubImages = path.join(root, 'public/assets/images');

const imageJobs = [
  {
    id: 'IMG-01',
    src: 'pexels-photo-22669860.jpg',
    folder: 'events',
    slug: 'corporate-event-auditorium',
    qualityByWidth: { 480: 82, 768: 82, 1280: 82, 1920: 82 },
  },
  {
    id: 'IMG-02',
    src: 'pexels-photo-14471096.jpg',
    folder: 'exhibitions',
    slug: 'indian-event-booth',
    qualityByWidth: { 480: 80, 768: 80, 1280: 80, 1920: 80 },
  },
  {
    id: 'IMG-03',
    src: 'pexels-photo-14395559.jpg',
    folder: 'weddings',
    slug: 'indian-wedding-stage',
    qualityByWidth: { 480: 80, 768: 80, 1280: 80, 1920: 80 },
  },
  {
    id: 'IMG-04',
    src: 'pexels-photo-36950379.jpg',
    folder: 'sports-entertainment',
    slug: 'hyderabad-cricket-stadium',
    qualityByWidth: { 480: 80, 768: 80, 1280: 80, 1920: 80 },
  },
  {
    id: 'IMG-05',
    src: 'pexels-photo-35743103.jpg',
    folder: 'pr-media',
    slug: 'media-press-coverage',
    qualityByWidth: { 480: 80, 768: 80, 1280: 80, 1920: 80 },
  },
];

const results = [];

for (const job of imageJobs) {
  const inputPath = path.join(srcImages, job.src);
  const srcStat = fs.statSync(inputPath);
  const meta = await sharp(inputPath).metadata();

  for (const width of [480, 768, 1280, 1920]) {
    if (width > meta.width) continue; // never upscale
    const quality = job.qualityByWidth[width];
    const outName = `${job.slug}-${width}w.webp`;
    const outRel = `public/assets/images/${job.folder}/${outName}`;
    const outPath = path.join(root, outRel);

    const info = await sharp(inputPath)
      .rotate()
      .resize({ width, withoutEnlargement: true, kernel: sharp.kernel.lanczos3 })
      .webp({ quality, effort: 6, smartSubsample: true })
      .toFile(outPath);

    results.push({
      originalId: job.id,
      srcBytes: srcStat.size,
      srcWidth: meta.width,
      srcHeight: meta.height,
      outRel,
      width: info.width,
      height: info.height,
      bytes: info.size,
      kb: +(info.size / 1024).toFixed(1),
      quality,
    });
  }
}

// Brand logo smaller copies (400x400 and 800x800) - exact original composition & #000000 background preserved
const brandSrc = path.join(root, 'source-assets/image.webp');
const brandSrcBytes = fs.statSync(brandSrc).size;
for (const size of [400, 800]) {
  const outRel = `public/assets/brand/optimized/the-hype-co-logo-${size}w.webp`;
  const outPath = path.join(root, outRel);
  const info = await sharp(brandSrc)
    .resize({ width: size, height: size, kernel: sharp.kernel.lanczos3 })
    .webp({ quality: 92, effort: 6, nearLossless: false })
    .toFile(outPath);

  results.push({
    originalId: 'BRAND-01',
    srcBytes: brandSrcBytes,
    srcWidth: 1600,
    srcHeight: 1600,
    outRel,
    width: info.width,
    height: info.height,
    bytes: info.size,
    kb: +(info.size / 1024).toFixed(1),
    quality: 92,
  });
}

console.log(JSON.stringify(results, null, 2));
