import fs from 'node:fs';
const root='docs/phase-25/';
const summary=JSON.parse(fs.readFileSync(root+'verification/regressions/summary.json'));
const sections=['Primary objective','Workspace','Previous development review','Global design lock','Client Word research','Existing media inventory','Online media research','Media quantity targets','Service content research','Hero content','Hero visual','Hero animation','Editorial introduction','Service categories','Category media','Cinematic gallery','Gallery animations','Media authenticity','Capabilities','Capabilities composition','Optional conceptual 3D','Five-stage process','Process media','Process animation','Service enquiry','Related services','Footer','Shared architecture','Route integration','Services overview','Image optimization','Video optimization','Asset manifest','Typography and labels','Scroll text animation','Brand transformation','GSAP and Lenis','Responsive matrix','Native zoom and browsers','Animation verification','Accessibility','Performance','Existing-page regressions','Navigation lifecycle','SEO','Code/build checks','Documentation','Acceptance criteria','Restrictions','Completion report'];
const partial=new Map([[1,'Implemented page; remaining evidence/media/scope qualifications below.'],[3,'Reports/routes inspected; generic smoke does not retest every prior bespoke interaction.'],[4,'Design preserved; pristine original-stub before capture unavailable.'],[8,'Two new photographs, existing contextual stills and one reused LED video; additional genuine digital footage remains unavailable.'],[9,'Broad scope confirmed; individual digital offerings require client confirmation.'],[14,'Four conservative proposed formats; no detailed client deliverable list exists.'],[19,'Broad coordination disciplines only; specialist digital capabilities unverified.'],[22,'Proposed explanatory workflow, subject to approval.'],[33,'Existing source proofs plus verified new source-page review; no new screenshot/PDF licensing proof captured.'],[38,'All 15 hero screenshots and geometry checks; full sections at representative desktop/mobile, not every section at every size.'],[39,'Chrome and Edge headless native zoom/smoke; physical devices, Firefox and Safari unavailable.'],[40,'Actual recordings and process progress captures; no exhaustive visual analysis of every motion frame.'],[41,'AX names, keyboard/CTA/reduced-motion tests; live screen-reader/complete contrast audit unavailable.'],[42,'Controlled local synthetic viewport runs; no Lighthouse, RUM, network or CPU throttling.'],[43,'110 main/service transitions plus Work/contact fallback smoke; not exhaustive exhibition/activation/sports interaction replay.'],[47,'Required documents present; original before and new licence screenshot evidence incomplete.'],[48,'Functional page/build complete with media, approval and verification limitations stated.']]);
const status=(n)=>n===21?'Not Applicable':partial.has(n)?'Partially Completed':'Completed';
const evidence=n=>partial.get(n)??(n===21?'Optional render unnecessary; real photographs retained.':'Implemented or verified; see topic report and raw verification evidence.');
const perf=summary.performance.map(r=>`| ${r.w===1440?'Desktop':'Mobile viewport'} | ${r.lcp?`${r.lcp.min}–${r.lcp.max}`:'Unavailable'} | ${r.fcp?`${r.fcp.min}–${r.fcp.max}`:'Unavailable'} | ${r.cls.min}–${r.cls.max} | ${r.bytes.min}–${r.bytes.max} | ${r.requests.min}–${r.requests.max} |`).join('\n');
const text=`# Phase 25 completion report

**Implementation delivered; overall status: Partially Completed against the full evidence brief.**

Canonical route: \`/services/digital-integrated-communication\` (SRV-07). Existing lazy route/stub refined; no duplicate route. SRV-08 module and Work untouched. No public deployment, indexing or Phase 26 work.

## Delivered page

1. Editorial hero and separate cinematic LED video frame.
2. Sticky introduction with responsive multimedia photography.
3. Four expandable communication formats and distinct thumbnails.
4. Asymmetric stock photo/video gallery.
5. Six coordination capabilities with real photography and animated SVG paths.
6. Five-stage illustrated process with reversible milestone activation.
7. Magnetic enquiry CTA preselecting SRV-07 in the global ContactModal.
8. Related SRV-03/SRV-02 services and shared Footer.

Services Overview SRV-07 uses the new workspace photo plus existing LED video, keeping its composition. Route availability and completion are now explicitly distinguished for related-service handling: SRV-08 remains an available baseline with overview/enquiry fallback rather than a completed-guide promise.

## Scope, media and licensing

Both source DOCX packages were inspected. Neither contains embedded project media/video. Company-specific evidence supports concept, design, event/brand production and on-ground execution; the guide names Digital & Integrated Communication but does not establish specialist deliverables. Four categories and the process are proposed copy requiring client approval.

Two full-resolution Pexels photographs downloaded: Amar Preciado 11063289 and Ron Lach 8100060, individually verified Free under the [Pexels licence](https://www.pexels.com/license/), visually inspected and optimized into eight responsive WebPs. Existing IMG-01 and relevant room/exhibition/planning imagery reused. Existing [Mixkit 4187](https://mixkit.co/free-stock-video/dj-playing-on-a-stage-with-led-screens-4187/) was verified Stock Video Free License; reused VID-07 and its H.264/poster without duplicate downloads. **New videos: zero. Client project media extracted: zero.** Flexible additional-photo/video targets remain partially met. All media is disclosed illustrative stock; no owned studio/equipment, specialist digital marketing or campaign-results claim.

## Verification results

- Required format, typecheck, lint, format:check and production build logs are in verification/regressions/checks.json and adjacent logs.
- Fifteen specified viewport sizes; ${summary.overflow.length} measured horizontal-overflow samples. Screenshots in desktop/tablet/mobile. Labels use desktop anchors separated from animation transforms and existing mobile relative flow.
- SRV-07 enquiry selection, Escape, focus restoration after animation, category controls, reduced-motion playback and overlay pause recorded. No unnamed button/image AX nodes in this limited snapshot. See interactions/contact-draft evidence.
- Chrome and Edge headless installed browsers checked. Native zoom 100/125/150/200% used browser settings API with metrics override cleared; actual DPR and CSS viewport changes recorded, no overflow. Edge smoke has no recorded console/HTTP errors.
- ${summary.lifecycle.transitions} route transitions across ten cycles: no duplicate trigger IDs, detached ScrollTriggers, preloader replay, unexpected locks or broken loaded images. One Footer per main/service route. A few in-transition observer samples showed detached targets; follow-up settled checks returned zero on Digital, About and Sports. Work/contact fallback pages retain their pre-existing zero-Footer baseline.
- Actual desktop/mobile motion recordings, six-stage brand traces, process progress/reverse-scroll captures and SPA no-replay evidence in verification/animations. Shared Header, Footer, preloader and contact sources preserved.
- Production artifact private-source scan: ${summary.distPrivate.length} DOCX/source archives/credentials-path matches. noindex,nofollow and robots protection remain.

## Local production performance

Cold cache-disabled production-preview runs, five desktop and five mobile-viewport runs. No CPU/network throttling. Includes actual reload preloader; timings are local synthetic observations, not Lighthouse or RUM.

| Environment | LCP ms | FCP ms | CLS | Transferred bytes | Requests |
| --- | --- | --- | --- | --- | --- |
${perf}

Route-only bundle files: ${summary.routeChunks.map(r=>`${r.p.split('/').pop()} (${r.bytes} bytes)`).join(', ')}. Phase 24 reported 13.35 kB JS/2.33 kB CSS; Digital is smaller. Local timings differ from Phase 24's measurement conditions and should not be treated as a controlled causal comparison. Maximum observed playing videos: ${Math.max(...summary.performance.map(r=>r.maxPlaying))}.

## Remaining limitations and approvals

Client approval is still required for proposed copy/detailed digital scope and stock publication, including third-party software/interface imagery. Genuine client LED/digital-project media would improve authenticity. No additional unrelated footage was downloaded to satisfy a count. New licensing screenshot/PDF proof and pristine original-stub before screenshots are incomplete; comparison captures are explicitly intermediate. Physical mobile, Safari, Firefox and live screen readers were unavailable. Existing specialised galleries/assembly/journey interactions were not all exhaustively rerun. These limits do not authorize public release or Phase 26.

## Requirement-by-requirement status

| Brief § | Requirement | Status | Evidence / qualification |
| --- | --- | --- | --- |
${sections.map((s,i)=>`| ${i+1} | ${s} | ${status(i+1)} | ${evidence(i+1)} |`).join('\n')}
`;
fs.writeFileSync(root+'15-phase-25-completion-report.md',text);
