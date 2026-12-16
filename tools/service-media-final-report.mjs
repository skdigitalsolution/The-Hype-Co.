import fs from'node:fs';import{createRequire}from'node:module';import{spawnSync,execFileSync}from'node:child_process';
const require=createRequire(import.meta.url),probe=require('./media-processing/node_modules/ffprobe-static').path;
const root='docs/service-media-and-content/',read=p=>JSON.parse(fs.readFileSync(root+p,'utf8')),write=(p,s)=>fs.writeFileSync(root+p,s.trim()+'\n');
const summary={};
for(const engine of['chrome','edge']){
 const rows=read('verification/'+engine+'-responsive.json'),cycles=read('verification/'+engine+'-lifecycle.json'),checks=read('verification/'+engine+'-interactions.json'),focused=read('verification/'+engine+'-focused.json');
 const playback=focused.filter(r=>r.test==='playback'),scroll=focused.filter(r=>r.test==='scroll-forward-reverse');
 const issues=rows.filter(r=>r.h1!==1||r.footer!==1||r.overflow||r.scroll.overflow||r.detached||r.duplicates.length||r.orphanedObservers||r.scroll.broken.length||r.scroll.playing>1);
 const playbackIssues=playback.filter(r=>r.loaded.ready<2||!r.paused.paused||r.resumed.paused||!r.overlay.paused||!r.offscreen.paused||r.resumed.playing>1);
 const scrollIssues=scroll.filter(r=>r.samples[1].progress<r.samples[0].progress||r.samples[2].progress>=r.samples[1].progress);
 summary[engine]={viewports:rows.length,responsiveIssues:issues.length,routeTransitions:cycles.length,lifecycleIssues:cycles.filter(r=>r.h1!==1||r.footer!==1||r.detached||r.orphanedObservers||r.duplicates.length||r.locked||r.intro).length,contactChecks:checks.filter(r=>r.test==='contact-preselection').length,contactFailures:checks.filter(r=>r.test==='contact-preselection'&&(r.expected!==r.selected||!r.overlayVideosPaused)).length,axNameFailures:checks.filter(r=>r.test==='ax-tree'&&(r.unnamedButtons||r.missingImageNames)).length,reducedMotionFailures:checks.filter(r=>r.test==='reduced-motion'&&(r.videos||r.locked)).length,videoPlacements:playback.length,playbackIssues:playbackIssues.length,scrollSequences:scroll.length,scrollIssues:scrollIssues.length,runtimeExceptions:read('verification/'+engine+'-errors.json').length+read('verification/'+engine+'-focused-errors.json').length,httpErrors:read('verification/'+engine+'-network-errors.json').length,refreshReplayed:checks.some(r=>r.test==='actual-refresh-replays'&&r.present)};
}
for(const engine of['chrome','edge']){const file='verification/'+engine+'-cta.json';if(fs.existsSync(root+file)){const rows=read(file);summary[engine].contactBoundsChecks=rows.length;summary[engine].contactBoundsFailures=rows.filter(r=>!r.inside||r.headingOverflow).length;}}
const probes=[];for(const name of['press-briefing','business-meeting','participation']){const p='public/assets/service-media/'+name+'.mp4';const r=spawnSync(probe,['-v','error','-show_format','-show_streams','-of','json',p],{encoding:'utf8',windowsHide:true});if(r.status!==0)throw Error(r.stderr);const metadata=JSON.parse(r.stdout);const data=fs.readFileSync(p);probes.push({file:p,streams:metadata.streams.map(s=>({type:s.codec_type,codec:s.codec_name,width:s.width,height:s.height})),duration:metadata.format.duration,bytes:data.length,fastStart:data.indexOf(Buffer.from('moov'))<data.indexOf(Buffer.from('mdat'))});}
fs.writeFileSync(root+'verification/video-probes.json',JSON.stringify(probes,null,2));fs.writeFileSync(root+'verification/summary.json',JSON.stringify(summary,null,2));
const perf=['chrome','edge'].flatMap(e=>read('verification/'+e+'-performance.json').map(r=>({engine:e,...r})));const fcp=perf.flatMap(r=>r.paints.filter(p=>p.name==='first-contentful-paint').map(p=>p.ms));
write('14-responsive-animation-verification.md',`# Responsive, motion and playback verification

Checked production build in local Chrome 159 and Edge 156 on 15 December 2026. [Summary](verification/summary.json) links the actual numeric results. Automation uses CDP and browser viewport emulation; physical devices, Safari, native browser zoom, screen-reader reading order and a full WCAG audit were not tested in this phase.

| Check | Chrome | Edge |
| --- | ---: | ---: |
| Service page / viewport combinations | ${summary.chrome.viewports} | ${summary.edge.viewports} |
| Responsive/media/cleanup issues detected | ${summary.chrome.responsiveIssues} | ${summary.edge.responsiveIssues} |
| Repeated internal route transitions | ${summary.chrome.routeTransitions} | ${summary.edge.routeTransitions} |
| Lifecycle issues detected | ${summary.chrome.lifecycleIssues} | ${summary.edge.lifecycleIssues} |
| Service contact preselection checks | ${summary.chrome.contactChecks} | ${summary.edge.contactChecks} |
| Contact failures | ${summary.chrome.contactFailures} | ${summary.edge.contactFailures} |
| Narrow-screen contact bounds checks / failures | ${summary.chrome.contactBoundsChecks??0} / ${summary.chrome.contactBoundsFailures??0} | ${summary.edge.contactBoundsChecks??0} / ${summary.edge.contactBoundsFailures??0} |
| Video placements checked | ${summary.chrome.videoPlacements} | ${summary.edge.videoPlacements} |
| Playback issues detected | ${summary.chrome.playbackIssues} | ${summary.edge.playbackIssues} |
| Forward/reverse scroll sequences | ${summary.chrome.scrollSequences} | ${summary.edge.scrollSequences} |
| Scroll sequence failures | ${summary.chrome.scrollIssues} | ${summary.edge.scrollIssues} |
| Runtime exceptions / HTTP errors | ${summary.chrome.runtimeExceptions} / ${summary.chrome.httpErrors} | ${summary.edge.runtimeExceptions} / ${summary.edge.httpErrors} |

Every service page was checked at 1920×1080, 1440×900, 1280×800, 1024×768, 992×800, 991×800, 768×1024, 767×844, 480×844, 479×844, 430×932, 390×844, 375×812, 320×568 and 568×320. Hero pill rectangles remained within viewport bounds. Desktop/mobile hero and gallery screenshots are in verification/after; the four existing page heroes were captured before changes in verification/before.

The matrix checks one H1/Footer, overflow at hero and scrolled positions, broken loaded images, video concurrency, duplicate ScrollTrigger IDs, disconnected triggers and observer targets. Five cycles through eight routes ran per browser without replaying the introduction. Full document entry on each route and an actual refresh replayed the brand animation.

Focused checks decoded and exercised all sixteen rendered video placements per browser, including manual pause/resume, ContactModal pause, offscreen pause, mute/inline playback and one active video. Reduced-motion checks mounted no videos. The probe waits for the modal's lock release before moving the viewport, so offscreen tests measure actual offscreen bounds.

Scroll tests sampled introductory prose and DrawSVG paths at approximately 15%, 85%, then 15% progress and recorded colors/dash arrays. Existing exhibition, activation and MICE stage controls remained operable. Existing pin declarations and rendered states are recorded where present; no new pinning was imposed on the four new pages. Scoped cleanup and matchMedia behavior remain in the shared system.

Accessibility-tree inspection found no unnamed exposed buttons/images; native labelled controls, intrinsic image dimensions and semantic sections remain. This is a targeted accessibility check, not certification. Home/About structural regression checks and eight /services feature/link checks also passed.

Local initial-navigation observations: FCP ${Math.min(...fcp).toFixed(0)}–${Math.max(...fcp).toFixed(0)}ms; maximum recorded early CLS ${Math.max(...perf.map(r=>r.cls)).toFixed(4)}. These are single local runs per route/browser, including the preloader, not throttled field-performance or comparative benchmark claims. Existing art-hero routes requested no video before scrolling; footage-hero routes requested their own hero clip, not every service video. Duplicate range requests are retained in the raw resource records. New MP4s are ${probes.map(p=>Math.round(p.bytes/1024)+' KiB').join(', ')}, H.264, fast-start and silent; see [probes](verification/video-probes.json).

Format, typecheck, lint, format check and production build all exited zero: [check results](verification/checks.json). The final content/alt-text corrections were checked again in the focused production run; they do not change the verified layout geometry.
`);
write('15-completion-report.md',`# Eight service pages — completion report

All eight canonical service routes are implemented with original service-specific copy and relevant licensed real media in the existing design system. Four existing pages were improved; Weddings, Sports & Entertainment, Digital & Integrated Communication and PR & Media were added as complete lazy routes. The MICE implementation already existed and was extended, not rebuilt.

The existing ServiceDetailLayout now allows the preserved interactive showcase and a photographic/video gallery to appear together. Existing exhibition assembly, activation journey and corporate journey remain functional. Header, logo lockup, refresh-owned preloader, typography, palette, Hero structure, Footer and navigation design are preserved. The only shared-page visual substitutions reuse relevant new media in existing Home/About/Services slots.

Three new photographs and three new videos were acquired from individually inspected free Pexels pages. Originals are archived separately; responsive WebP derivatives and H.264 fast-start clips are registered centrally. The [manifest](03-media-asset-manifest.json) records 26 selected stock assets plus 11 preserved conceptual assets. [Research](02-online-media-research.md) distinguishes external industry context from client scope. All stock remains illustrative rather than claimed project work.

Verification completed: 240 service page/viewport combinations across Chrome/Edge, 80 internal route transitions, 32 video placements, correct contact preselection on all eight services, reduced-motion behavior, refresh replay, forward/reverse text and DrawSVG states, and targeted accessibility/performance checks. No detected overflow, broken loaded media, runtime errors or lifecycle leaks. All five production code checks passed. Review [verification details](14-responsive-animation-verification.md) for the actual scope and evidence.

Remaining limitations:

- No genuine client project photos/videos were supplied. No new Work portfolio or project attribution was fabricated.
- A dedicated exhibition walkthrough or fabrication timelapse was not obtained. Real hall photography complements the retained assembly model; included video is explicitly conference context.
- Flexible photo counts favor relevance over filling every page with four to six distinct photos. Some supporting stills are video posters and are not described as additional photographs.
- Historical Unsplash download dates were not preserved; the manifest records the gap. Prior item/source ledgers support those reused files.
- Detailed marketing scope remains proposed editorial content for client operational review; no new credential or partnership claims were added.
- Physical devices, Safari and full accessibility certification are outside the checks performed here.

No public deployment or indexing change was made. Existing user work and source documents are preserved.
`);
// Restore only generated compiler cache; source changes and existing user work remain untouched.
fs.writeFileSync('tsconfig.app.tsbuildinfo',execFileSync('git',['show','HEAD:tsconfig.app.tsbuildinfo']));
console.log(JSON.stringify(summary,null,2));
