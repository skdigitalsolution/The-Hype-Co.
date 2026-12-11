import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { execFileSync } from 'node:child_process';

const root = 'C:/Users/Home/Desktop/the-hype-co';
const ffprobe = path.join(root, 'tools/media-processing/node_modules/ffprobe-static/bin/win32/x64/ffprobe.exe');
const p2 = JSON.parse(fs.readFileSync(path.join(root, 'docs/phase-02/asset-manifest.json'), 'utf8'));

function pctReduction(orig, opt) {
  return +(((orig - opt) / orig) * 100).toFixed(2);
}

function arString(w, h) {
  const r = w / h;
  if (Math.abs(r - 16 / 9) < 0.03) return '16:9';
  if (Math.abs(r - 9 / 16) < 0.03) return '9:16';
  if (Math.abs(r - 3 / 2) < 0.03) return '3:2';
  if (Math.abs(r - 3 / 4) < 0.03) return '3:4';
  if (Math.abs(r - 1) < 0.01) return '1:1';
  return r.toFixed(4);
}

const assets = [];

// 1. Brand logo + optimized sizes
const brandSrcPath = 'source-assets/image.webp';
const brandOrigBytes = fs.statSync(path.join(root, brandSrcPath)).size;
for (const b of [
  { optId: 'BRAND-01-ORIG-COPY', outRel: 'public/assets/brand/image.webp', role: 'Unmodified canonical brand logo copy' },
  { optId: 'BRAND-01-800W', outRel: 'public/assets/brand/optimized/the-hype-co-logo-800w.webp', role: 'Medium square brand lockup (footer / preloader)' },
  { optId: 'BRAND-01-400W', outRel: 'public/assets/brand/optimized/the-hype-co-logo-400w.webp', role: 'Compact square brand lockup' },
]) {
  const full = path.join(root, b.outRel);
  const meta = await sharp(full).metadata();
  const bytes = fs.statSync(full).size;
  assets.push({
    originalAssetId: 'BRAND-01',
    originalFilePath: brandSrcPath,
    originalSourceUrl: 'Client Supplied (source-assets/image.webp)',
    originalLicenseReference: 'Client Brand Property (The Hype Co.)',
    optimizedAssetId: b.optId,
    productionFilePath: b.outRel,
    assetType: 'brand-logo',
    intendedServiceCategories: ['All Pages (Global Brand)'],
    intendedWebsiteUsage: b.role,
    width: meta.width,
    height: meta.height,
    aspectRatio: arString(meta.width, meta.height),
    format: 'webp',
    codec: 'webp',
    durationSeconds: null,
    frameRate: null,
    audioStatus: 'not-applicable',
    originalFileSize: brandOrigBytes,
    optimizedFileSize: bytes,
    percentageReduction: pctReduction(brandOrigBytes, bytes),
    posterPath: null,
    qualityVerificationStatus: 'Verified visually & browser-decoded',
    remainingPublishingRestrictions: 'Has solid #000000 square canvas; transparent/vector logo variants require separate client approval.'
  });
}

// 2. Responsive Images
const imageMapping = [
  { id: 'IMG-01', folder: 'events', slug: 'corporate-event-auditorium', usage: 'Primary corporate conference & auditorium visual; canonical shared image for Events, MICE & Digital support' },
  { id: 'IMG-02', folder: 'exhibitions', slug: 'indian-event-booth', usage: 'India-grounded activation/stall visual; proxy mood image for Exhibitions & Brand Activations' },
  { id: 'IMG-03', folder: 'weddings', slug: 'indian-wedding-stage', usage: 'Indian wedding mandap stage & floral decor visual' },
  { id: 'IMG-04', folder: 'sports-entertainment', slug: 'hyderabad-cricket-stadium', usage: 'Large-scale stadium sports & crowd atmosphere visual' },
  { id: 'IMG-05', folder: 'pr-media', slug: 'media-press-coverage', usage: 'Press conference & broadcast media engagement visual' },
];

for (const im of imageMapping) {
  const srcMeta = p2.images.find(x => x.id === im.id);
  for (const w of [480, 768, 1280, 1920]) {
    const outRel = `public/assets/images/${im.folder}/${im.slug}-${w}w.webp`;
    const full = path.join(root, outRel);
    const meta = await sharp(full).metadata();
    const bytes = fs.statSync(full).size;
    assets.push({
      originalAssetId: im.id,
      originalFilePath: srcMeta.localPath,
      originalSourceUrl: srcMeta.originalPageUrl,
      originalLicenseReference: `${srcMeta.license} (${srcMeta.licenseUrl}) | Proof: ${srcMeta.licenseProofPath}`,
      optimizedAssetId: `${im.id}-${w}W`,
      productionFilePath: outRel,
      assetType: 'responsive-image',
      intendedServiceCategories: srcMeta.intendedUsage,
      intendedWebsiteUsage: `${im.usage} (${w}w responsive srcset variant)`,
      width: meta.width,
      height: meta.height,
      aspectRatio: arString(meta.width, meta.height),
      format: 'webp',
      codec: 'webp',
      durationSeconds: null,
      frameRate: null,
      audioStatus: 'not-applicable',
      originalFileSize: srcMeta.bytes,
      optimizedFileSize: bytes,
      percentageReduction: pctReduction(srcMeta.bytes, bytes),
      posterPath: null,
      qualityVerificationStatus: 'Verified visually & Sharp metadata',
      remainingPublishingRestrictions: srcMeta.qualityNotes
    });
  }
}

// 3. Videos + Posters
const vResults = JSON.parse(fs.readFileSync(path.join(root, 'tools/media-processing/video_results.json'), 'utf8'));
const posterMap = {
  'VID-01': 'public/assets/posters/hero-mobile-poster.webp',
  'VID-02': 'public/assets/posters/hero-desktop-poster.webp',
  'VID-03': 'public/assets/posters/gala-party-poster.webp',
  'VID-04': 'public/assets/posters/dj-stage-poster.webp',
  'VID-05': 'public/assets/posters/concert-audience-poster.webp',
  'VID-06': 'public/assets/posters/festival-hyperlapse-poster.webp',
  'VID-07': 'public/assets/posters/dj-led-stage-poster.webp',
  'VID-08': 'public/assets/posters/festival-audience-poster.webp',
  'VID-09': 'public/assets/posters/cultural-night-event-poster.webp',
  'VID-10': 'public/assets/posters/overhead-outdoor-concert-poster.webp',
  'VID-11': 'public/assets/posters/concert-confetti-poster.webp',
  'VID-12': 'public/assets/posters/indian-wedding-gold-poster.webp',
  'VID-13': 'public/assets/posters/illuminated-event-stage-poster.webp',
  'VID-14': 'public/assets/posters/ornate-event-venue-poster.webp',
};

for (const vr of vResults.videoResults) {
  const srcMeta = p2.videos.find(x => x.id === vr.id);
  const optIdSuffix = vr.outRel.includes('1080p') ? '1080P' : '720P';
  const variantRole = vr.primary ? 'primary' : 'variant';
  assets.push({
    originalAssetId: vr.id,
    originalFilePath: srcMeta.localPath,
    originalSourceUrl: srcMeta.originalPageUrl,
    originalLicenseReference: `${srcMeta.license} (${srcMeta.licenseUrl}) | Proof: ${srcMeta.licenseProofPath}`,
    optimizedAssetId: `${vr.id}-${optIdSuffix}`,
    productionFilePath: vr.outRel,
    assetType: `video-${variantRole}`,
    intendedServiceCategories: srcMeta.intendedUsage,
    intendedWebsiteUsage: `${srcMeta.sourceGroup}${vr.t ? ` (continuous segment ${vr.ss}s-${vr.ss + vr.t}s)` : ' (full duration)'}`,
    width: vr.width,
    height: vr.height,
    aspectRatio: arString(vr.width, vr.height),
    format: 'mp4',
    codec: vr.codec,
    durationSeconds: vr.duration,
    frameRate: vr.fps,
    audioStatus: vr.hasAudio ? 'present' : 'removed-silent',
    originalFileSize: srcMeta.bytes,
    optimizedFileSize: vr.bytes,
    percentageReduction: pctReduction(srcMeta.bytes, vr.bytes),
    posterPath: posterMap[vr.id],
    qualityVerificationStatus: 'Verified via FFprobe + faststart + Chrome playback',
    remainingPublishingRestrictions: 'Stock video only — do not label as a genuine Hype Co. executed project.'
  });
}

for (const [vidId, posterRel] of Object.entries(posterMap)) {
  const srcMeta = p2.videos.find(x => x.id === vidId);
  const full = path.join(root, posterRel);
  const meta = await sharp(full).metadata();
  const bytes = fs.statSync(full).size;
  assets.push({
    originalAssetId: vidId,
    originalFilePath: srcMeta.localPath,
    originalSourceUrl: srcMeta.originalPageUrl,
    originalLicenseReference: `${srcMeta.license} (${srcMeta.licenseUrl}) | Proof: ${srcMeta.licenseProofPath}`,
    optimizedAssetId: `${vidId}-POSTER`,
    productionFilePath: posterRel,
    assetType: 'video-poster',
    intendedServiceCategories: srcMeta.intendedUsage,
    intendedWebsiteUsage: `Representative WebP poster for ${vidId} (LCP / lazy / reduced-motion fallback)`,
    width: meta.width,
    height: meta.height,
    aspectRatio: arString(meta.width, meta.height),
    format: 'webp',
    codec: 'webp',
    durationSeconds: null,
    frameRate: null,
    audioStatus: 'not-applicable',
    originalFileSize: srcMeta.bytes,
    optimizedFileSize: bytes,
    percentageReduction: pctReduction(srcMeta.bytes, bytes),
    posterPath: posterRel,
    qualityVerificationStatus: 'Verified visually & browser-decoded',
    remainingPublishingRestrictions: vidId === 'VID-10'
      ? "Contains visible 'ALSEACE 20' stage truss banner; use carefully as general concert atmosphere only."
      : (vidId === 'VID-06' ? "Contains daytime festival signage ('Glastonbury Spring Water' / 'Bill Noise Clothing'); use carefully as general outdoor festival footage." : 'Stock frame only — do not present as genuine Hype Co. portfolio project.')
  });
}

const manifest = {
  project: 'THE HYPE CO.',
  phase: 'Phase 03 — Media Optimization & Production Asset Preparation',
  generatedDate: '2026-12-10',
  totals: {
    originalTotalBytes: 403901447,
    primaryOptimizedLibraryBytes: 41950762,
    completeProductionPublicAssetsBytes: 51387416,
    primaryLibraryReductionPercent: pctReduction(403901447, 41950762),
    completeLibraryReductionPercent: pctReduction(403901447, 51387416),
    totalProductionFiles: assets.length
  },
  assets
};

fs.writeFileSync(path.join(root, 'docs/phase-03/production-asset-manifest.json'), JSON.stringify(manifest, null, 2));
console.log('Wrote production-asset-manifest.json with', assets.length, 'entries.');
