import fs from'node:fs';
const root='docs/service-media-and-content/',read=p=>JSON.parse(fs.readFileSync(root+p,'utf8')),write=(p,s)=>fs.writeFileSync(root+p,s.trim()+'\n');
const configs=read('verification/page-configs.json'),manifest=read('03-media-asset-manifest.json');
write('01-client-document-media-audit.md',`# Client document media audit

Reviewed the actual OOXML packages on 15 December 2026. [Machine-readable audit](verification/document-audit.json) records file hashes, package media and external relationships. Extracted paragraph text is archived in verification beside it. Neither source document was changed.

| Source | Bytes | Embedded photographs/videos | External links |
| --- | ---: | ---: | ---: |
| THE HYPE CO..docx | 14,052 | 0 | 0 |
| The_Hype_Co_Stock_Visual_Asset_Guide (1).docx | 39,711 | 0 | 15 |

The unnumbered stock-guide filename is absent; the numbered version is the available source. Its package thumbnail was already extracted during the earlier media audit; it is a document preview, not project photography.

The introduction letter establishes Maharashtra/MMR, a young firm, corporate/brand/individual audiences and end-to-end concept, design, production and on-ground execution. It does not contain a completed-project portfolio or detailed operational credentials. The stock guide names the eight service categories and recommends illustrative stock. Its own exhibition recommendation explicitly describes a street booth rather than a trade-show stand.

The eight canonical categories therefore remain the service taxonomy. Detailed marketing copy is original editorial development within those categories and the general coordination scope, subject to the client's final operational review. Industry research supplies terminology and planning context; it is not evidence of additional company capabilities. No airline/hotel partnerships, travel accreditation, software development, paid advertising service, press guarantee, celebrity relationship or invented project history was added.

Reviewed prior downloads in source-assets/client-media/linked-downloads, source-assets/media-originals and source-assets/visual-upgrade, plus their existing licensing ledgers and optimized derivatives. No client project imagery was found in these documents. All stock stays labelled as illustrative.
`);
write('02-online-media-research.md',`# Online research and selection

Research date: 15 December 2026. Original asset pages were opened with the web tool and their individual Free labels checked. Six new files were downloaded from the public Pexels media CDN after inspecting those pages. No search thumbnails, paid assets or competitor portfolio images were used.

| Selection | Creator | Reason |
| --- | --- | --- |
| [Exhibition hall, 35138560](https://www.pexels.com/photo/modern-trade-show-exhibition-with-busy-attendees-35138560/) | Tahir Xəlfəquliyev | Actual hall, modular displays and visitors replace the street-kiosk proxy |
| [Indian mandap, 39797465](https://www.pexels.com/photo/elegant-outdoor-indian-wedding-mandap-decor-39797465/) | Uday Ahir | Authentic Indian ceremony setting and floral detail |
| [Interactive participants, 7562280](https://www.pexels.com/photo/two-people-using-virtual-reality-headsets-7562280/) | SHVETS production | Real audience participation; no proprietary technology claim |
| [Press briefing, 6952253](https://www.pexels.com/video/woman-talking-to-the-press-6952253/) | Werner Pfennig | Spokesperson, cameras and unbranded microphones |
| [Corporate meeting, 6951400](https://www.pexels.com/video/business-people-talking-in-the-conference-room-6951400/) | Werner Pfennig | Business discussion replaces unrelated travel/gala emphasis |
| [Interactive experience, 7547010](https://www.pexels.com/video/people-wearing-virtual-reality-headsets-7547010/) | SHVETS production | Genuine filmed participation supports activation context |

[New-media visual review](verification/new-media-proof.png) and [existing-photo review](verification/existing-photo-proof.png) were inspected. Captions for the existing empty meeting room and seated conference audience were corrected to match their subjects.

Direct automated requests for Pexels HTML returned 403; the public pages were read with the web tool. Public media-file downloads succeeded without circumventing a login, purchase or download restriction. The [art installation clip](https://www.pexels.com/video/vibrant-art-exhibit-with-diverse-installations-38973697/) was not integrated because the attempted HD media URL returned 404. [Office material samples](https://www.pexels.com/photo/a-person-presenting-product-samples-7490893/) were rejected as unrelated to an activation. A genuine exhibition-specific moving clip remains a documented media gap; conference footage is captioned only as conference footage.

Industry context reviewed:

- Events/activation audience journey: [PCMA experience workbook](https://www.pcma.org/wp-content/uploads/2020/04/Fast-Track-Lesson-2-Workbook-2020.pdf), focusing on audience needs and format; no virtual-platform capability inferred.
- Exhibitions: [UFI education outline](https://member.ufi.org/medias/pdf/ufiactivities/education/UFI_brochure_education.pdf), participation planning and stand visitors.
- MICE: [Cvent category guide](https://www.cvent.com/en/blog/hospitality/what-is-mice), distinguishing meetings, incentives, conferences and exhibitions.
- Weddings: [The Knot guest-experience guide](https://www.theknot.com/content/wedding-details-guests-care-about-most), communication, seating and hospitality considerations.
- Sports/concerts: [HSE crowd-management context](https://www.hse.gov.uk/event-safety/crowd-management-ASSESS.htm), considering arrival, movement and departure; not a claim of UK regulatory compliance or a substitute for local event requirements.
- Digital/visual and event production: [AVIXA planner guide](https://www.avixa.org/explore/articles/a-meeting-planner-s-21-step-guide-to-audiovisual-awesomeness), aligning AV with event planning.
- PR: [PRSA media-relations outline](https://www.prsa.org/professional-development/on-demand/media-relations-certificate-program), message, goals and interaction; no training credential or affiliation claimed.

All website prose is original. No source paragraphs or reference-site assets were copied. The named Two26 Home, About, Work and three case-study URLs were reviewed for editorial hierarchy; existing local reference archives and service compositions supply the implementation geometry.
`);
const files=['04-events-live.md','05-exhibitions.md','06-brand-activations.md','07-mice-travel.md','08-weddings-social.md','09-sports-concerts.md','10-digital-visual.md','11-pr-media.md'];
const details=[
'Existing Events page retained. Replaced the loosely mixed gallery with corporate audience, production, notes and podium photography plus two live-audience clips. Corrected a town-hall copy typo. Existing hero, production artwork and motion remain.',
'Existing architectural hero and six-stage assembly retained. Added a real exhibition hall and conference-context gallery. The gallery complements the original conceptual model. A dedicated exhibition walkthrough/build timelapse remains unavailable; the included corporate meeting clip is explicitly conference context.',
'Existing five-stage interactive journey and conceptual renders retained. Added real interactive-participant photography/video plus event audience and exhibition context. These show engagement rather than asserting delivery of VR hardware or a named brand activation.',
'Phase 22 was already implemented. Preserved the corporate journey, four-format controls and conceptual business travel art. Added real conference and meeting environments plus meeting/gala footage. Travel remains coordination language without partner/accreditation claims.',
'Phase 23 added as a complete lazy route in the established layout. Ceremony, sangeet, reception and family-milestone copy is specific to celebrations. Indian floral/gold decor, mandap photography, reception detail and venue footage create a warmer visual sequence. The DrawSVG process uses the existing ribbon variation.',
'Phase 24 added as a complete lazy route. Sports occasions, concerts, cultural programmes and audience experiences have distinct copy. Stadium, stage production, crowd footage and confetti build the live-event atmosphere. Stadium signage is disclosed without implying a team relationship.',
'Phase 25 added as a complete lazy route. Screen content, multimedia presentation, visual brand communication and event experiences stay within the documented category. LED-stage footage and presentation/production photography support the message. No software development or digital-ad buying service was introduced.',
'Phase 26 added as a complete lazy route. Press conferences, briefings, interviews and announcements receive original communication-focused copy. New press-interaction video pairs with microphone, podium and preparation photography. No guaranteed editorial coverage or media partnership is claimed.'
];
for(const[cIndex,c]of configs.entries()){const uses=manifest.assets.filter(a=>a.serviceAssignments.some(s=>s.service===c.serviceId));write(files[cIndex],`# ${c.hero.canonicalTitle}

Route: /services/${c.slug}. Canonical registry ID: ${c.serviceId}.

${details[cIndex]}

Headline: **${c.hero.headlineLines.join(' ')}**

All nine parts are present: editorial hero, introduction, service formats, photographic/video gallery, capabilities, execution process, preselected contact CTA, related services and shared Footer. The same ServiceDetailLayout owns the typography, containers and scoped GSAP cleanup. Page variation comes from the subject matter, selected media, headline, category structure, process and retained service-specific interactions.

Formats: ${c.categories.items.map(i=>i.title).join('; ')}.

Process: ${c.process.stages.map(i=>i.title).join(' → ')}.

Selected media IDs: ${uses.map(a=>a.assetId).join(', ')}. Full sources, creators, licensing, subjects, sections and derivative paths are in [the manifest](03-media-asset-manifest.json). Photo counts vary deliberately; source-video posters are not counted as new photographs. Quality targets were treated as flexible rather than filled with unrelated assets.

Contact action requests ${c.serviceId} in the existing modal. Full canonical name is retained in page content and metadata. Route activation followed implementation of the page.

Verification: all fifteen viewports in both Chrome and Edge, contact preselection, reduced motion, accessibility-tree inspection and five route cycles per browser. See [verification](14-responsive-animation-verification.md) and the page-specific records under verification. Existing studio renders remain labelled conceptual; stock remains illustrative. No real project attribution was fabricated.
`);}
write('12-services-overview-integration.md',`# Overview and shared-page integration

All eight /services features keep the existing alternating media layout, sticky navigator, short labels and canonical titles. Each uses a distinct subject thumbnail. Exhibitions now uses a real hall; activations uses participants; MICE uses a meeting setting; weddings uses an Indian mandap; sports uses live concert footage; digital uses stage production; PR uses press equipment. The eight detail links are enabled only alongside their completed modules.

The Home service medallions use the new exhibition/participation photography in the existing shapes. Home showcase replaces its booth mockup with the real hall. About's existing atmosphere gallery reuses one exhibition image. Existing Home Hero media and composition are preserved. The stronger licensed footage already used in the Hero did not need replacement.

Future Work selection: exhibition hall, Indian wedding decor, stage production and press footage may be reused only as labelled illustrative media. No verified client projects were supplied, so no new portfolio attribution or Work route was invented. Navigation remains Home, About, Services, Work and Let's Talk; no Gallery route was added.

Footer, Header, transparent emblem/wordmark and refresh-owned brand introduction are preserved. /services uses one active-video owner. A manual-play flag now requests playback without overriding that owner, preventing simultaneous uncontrolled video across slots.
`);
write('13-licensing-and-content-verification.md',`# Licensing and content verification

The [asset manifest](03-media-asset-manifest.json) records every selected stock asset's source, creator, license, original URL, download date where known, subject, service assignment, section and optimized path. Original new downloads remain in source-assets/service-media, separately from runtime assets/service-media. SHA-256 and byte counts identify derivatives.

New selections: individual Pexels Free labels inspected on 15 December 2026 and [Pexels terms](https://www.pexels.com/license/) checked. Prior canonical media use the Phase 02 item-level records and saved license screenshots. Mixkit footage retained here is the previously verified Free License selection; the earlier Restricted candidate remains rejected. Existing Unsplash images use their prior creator/ID ledger and the [Unsplash License](https://unsplash.com/license/), rechecked this phase. Two Unsplash individual-page opens were unavailable; this phase does not claim fresh independent inspection of every historical asset page. Historical Unsplash download dates were not recorded and are null in the manifest, rather than invented.

No paid downloads were purchased. Real photographs and video are the primary added material. No new generated imagery was created. Existing original conceptual 3D assets remain distinct from photography. Stock images are not offered as completed company work, and people, venues, teams and brands shown are not presented as endorsers.

New photos have 480/768/1280/1920 WebP derivatives with intrinsic dimensions and responsive srcSet/sizes. New videos use 1280px H.264 MP4, yuv420p, fast-start, no audio and matching first-second WebP posters. Decorative clips retain mute, looping and inline playback, pause controls, offscreen/overlay/document visibility rules and reduced-motion posters. Offscreen gallery video is mounted on demand rather than loading every service video at startup.

Source documents establish category and broad concept/design/execution scope; copy is proposed original editorial expansion within that remit. Client operational review remains appropriate for detailed formats and delivery arrangements. No invented client names, project history, scale statistics, awards, travel credentials or coverage guarantees were added.
`);
console.log('Wrote document audit, research and eight service reports');
