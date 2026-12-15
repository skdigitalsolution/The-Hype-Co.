import fs from 'node:fs';
const root = 'docs/phase-21-logo-preloader/';
const read = p => JSON.parse(fs.readFileSync(root + p, 'utf8'));
const responsive = read('verification/regressions/responsive.json');
const before = read('verification/before/header.json');
const docking = responsive.map(({w,h}) => {
  const trace = read(`verification/regressions/trace-${w}x${h}.json`);
  const last = trace.filter(t => t.stage === 'site-reveal' && t.actor && t.target).at(-1);
  return {w,h,maxError:Math.max(...['x','y','width','height'].map(k => Math.abs(last.actor.rect[k]-last.target.rect[k]))),completeNavigationMs:trace.at(-1).t};
});
const parity = before.map(b => {
  const a = responsive.find(r => r.w === b.width);
  return {width:b.width,headerUnchanged:JSON.stringify(a.header) === JSON.stringify(b.header),badgeUnchanged:JSON.stringify(a.logo[0].rect) === JSON.stringify(b.logos.find(l=>l.rect.width>0).rect)};
});
fs.writeFileSync(root+'verification/regressions/geometry-summary.json',JSON.stringify({docking,parity},null,2));
const write = (name,body) => fs.writeFileSync(root+name,body.trim()+'\n');
write('01-logo-assets-and-usage.md', `# Logo assets and usage audit

Source: source-assets/image.webp, 1600 × 1600 RGB, SHA-256 8acbf8804819e4149e2056d684720f58d2ea93b4ed55106a63f3cbe91191e170. Source and legacy public originals are preserved. See [asset manifest](asset-manifest.json) and reproducible tools/phase214-assets.mjs.

Region-aware raster alpha extraction removes the exterior black field and de-mattes antialiased edges. The enclosed emblem retains 53,862 opaque black detail pixels, including the H and grooves. Retained pixels composite onto black with maximum channel error zero. This metric does not independently prove every source-region classification; the [background proof](verification/assets/background-proof.png) provides visual review on cream, blush, gray and black.

Original PNG/WebP masters preserve original artwork colors; the dark-background output uses the same original light wordmark. The light-background output changes only wordmark color to dark, retaining source alpha and shapes. **This proposed variant requires client approval.** It is used in the local preloader preview on blush; it has not been published. Header uses the original emblem.

Circle and H animation layers partition actual source raster pixels. They are not newly drawn geometry or an approximate vector trace. The complete source emblem replaces both partitions at 0.80 seconds. Supporting curved energy paths are original decorative motion graphics. No generative AI was used.

| Surface | Result |
| --- | --- |
| Desktop/mobile Header | Original transparent emblem, 160px asset; transparent wrapper; existing badge geometry, padding, focus, hover and link retained |
| Mobile navigation | Existing Header identity retained; no second logo introduced |
| Preloader | Five cropped transparent raster layers, approximately 85KB total |
| ContactModal | Original transparent emblem; existing 52px presentation retained |
| Footer | Existing typographic brand presentation retained |
| Favicons | Reviewed transparent emblem at 16/32px and rebuilt ICO; previous icons archived under verification/before |
| Apple touch icon / Open Graph | Existing intentional opaque brand panels preserved |

Runtime does not request 1600px masters. Header asset is 7,918 bytes versus previous 10,618 bytes. The optional 800px emblem is a modest upscale from the native 720px crop and is not used at runtime. Source crop coordinates describe artwork extraction, never screen docking positions.
`);
write('02-motion-and-lifecycle.md', `# HYPE — FROM MOTION TO IDENTITY

The existing Preloader owns one GSAP timeline. DrawSVG supplies the supporting stroke draw; source raster masks and transforms form the identity. No animation library was added. MotionPath and Flip were unnecessary for this measured translation and scale.

| Timeline seconds | Motion |
| --- | --- |
| 0–0.35 | Three purposeful orange curves converge on blush |
| 0.35–0.80 | Masked source circle/H assembly |
| 0.80–1.25 | Exact emblem settles into source-proportioned lockup; wordmark mask reveals |
| 1.25–1.65 | Original tagline reveals; brief signature hold |
| 1.65–2.10 | Wordmark/tagline recede; emblem moves to measured Header image bounds |
| 2.10–2.60 | Blush curtain wipes upward; emblem holds at Header target |

The actual Header image remains measurable at opacity zero. Docking derives center translation and independent scales from rendered target bounds and subpixel computed actor dimensions. ResizeObserver and a coalesced resize frame retarget the remaining flight, including breakpoint changes. At completion the actor disappears and actual Header image becomes visible in the same state update. No fixed desktop coordinates are used.

The existing provider, RootLayout, session key and Hero readiness contract remain intact. Hero text and pills begin their existing entrance when the preloader completes at the end of the wipe. Existing poster/content sit behind the curtain, avoiding an empty screen. Internal navigation and completed-session reload do not replay or request animation layers.

Fonts, the five logo images and optional Home poster are awaited with a 900ms ceiling, alongside the initial energy stage. Image failure exits safely. Normal hard deadline is 4.5 seconds; reduced-motion deadline is 1.4 seconds. Reduced motion uses a static signature and short opacity exit, without draw, flight or wipe. Hidden documents complete gracefully. Missing target fades the actor and completes the curtain exit. Storage errors use the existing caught-storage policy.

The preloader acquires/releases only its existing owner-keyed lock. Provider-driven Lenis pause/resume, inert content, ContactModal and mobile-menu ownership remain unchanged. Cleanup kills owned timelines/tweens, disconnects the observer, cancels the frame/timers and removes listeners and the Header visibility flag. Async readiness callbacks are guarded after cancellation.
`);
write('03-verification.md', `# Verification

Production-build browser checks ran in local desktop Chrome and Edge through CDP. Browser viewport emulation is not physical-device testing; Safari and native device behavior were not tested in this phase.

- Fifteen first-session viewport sizes, 1920×1080 through 320×568 plus 568×320 landscape: no final overflow, retained lock, visibility flag or duplicate H1. See [responsive results](verification/regressions/responsive.json).
- Maximum final docking coordinate/dimension error across those sizes: ${Math.max(...docking.map(d=>d.maxError)).toFixed(4)} CSS px. See [geometry results](verification/regressions/geometry-summary.json).
- Before/after Header and visible badge dimensions match exactly at 1440px and 390px: ${parity.every(p=>p.headerUnchanged&&p.badgeUnchanged)}.
- Chrome and Edge each passed ten six-route navigation cycles, six direct first-entry routes, completed-session reload, contact open/close and mobile menu/Escape checks. Reload requested zero animation layers. Runtime exception logs are empty.
- Reduced motion, failed image, missing Header target, resize during docking, blocked storage and stalled decoding all released the preloader and inert state. [Fallback results](verification/regressions/fallbacks.json) contain observation times, not exact completion durations. The early reduced-motion sample catches the existing Header entrance at opacity zero; the intro visibility flag has already cleared.
- Captured [desktop motion](verification/motion/signature-1440.mp4), [mobile motion](verification/motion/signature-390.mp4), before/after screenshots and background proof. MP4 files are browser screencast recordings, not performance benchmarks.

Nominal timeline is 2.6 seconds. Recorded navigation-to-completion samples span ${Math.min(...docking.map(d=>d.completeNavigationMs)).toFixed(0)}–${Math.max(...docking.map(d=>d.completeNavigationMs)).toFixed(0)}ms including startup/readiness overhead. Bounded readiness can extend the nominal sequence under slower conditions.

Final script exit codes and logs are stored in [checks.json](verification/regressions/checks.json). Format, typecheck, lint, format check and production build must all exit zero.
`);
write('04-phase-21-4-completion-report.md', `# Phase 21.4 completion report

Implemented transparent original-brand assets, removed the Header's image and wrapper black squares, updated ContactModal/favicons and extended the existing session preloader with the six-stage signature animation and measured responsive docking. Existing website composition, typography, navigation, Hero, Footer, GSAP scroll behavior and Lenis architecture are preserved.

Review [asset provenance and usage](01-logo-assets-and-usage.md), [motion/lifecycle implementation](02-motion-and-lifecycle.md), [verification](03-verification.md), [desktop recording](verification/motion/signature-1440.mp4) and [mobile recording](verification/motion/signature-390.mp4).

**Pending brand approval:** the dark wordmark on cream/blush is the requested proposed background-specific variant. Original colors and artwork remain available. This proposal is shown in the local preloader preview only; no public deployment occurred.

The supplied Phase 21.4 attachment stops mid-list in section 16. Work covers all requirements actually supplied. No missing continuation is assumed. No indexing changes or later-phase work were performed.
`);
console.log(JSON.stringify({maxDockError:Math.max(...docking.map(d=>d.maxError)),parity}));
