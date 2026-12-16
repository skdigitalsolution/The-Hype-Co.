import fs from 'node:fs';
const read=p=>fs.readFileSync(p,'utf8');
const write=(p,s)=>fs.writeFileSync(p,s);
const types='src/types/media.ts';write(types,read(types).replace('export type UpgradedPhotoId =',"export type UpgradedPhotoId =\n  | 'PHOTO-DIGITAL-WORKSPACE'\n  | 'PHOTO-VISUAL-EDITOR'"));
const assets='src/data/assets.ts';
const additions=[['PHOTO-DIGITAL-WORKSPACE','multimedia-workspace','Multimedia editing workspace','A desk with monitors, microphone and keyboard used for multimedia editing',5568,3712,'Amar Preciado',11063289],['PHOTO-VISUAL-EDITOR','visual-editor','Visual editing in progress','An editor reviewing imagery across two monitors in a production workspace',4160,6240,'Ron Lach',8100060]].map(([id,name,title,alt,w,h,creator,num])=>`'${id}': {id:'${id}',title:${JSON.stringify(title)},alt:${JSON.stringify(alt)},aspectRatio:'${w}:${h}',naturalWidth:${w},naturalHeight:${h},variants:{${[480,768,1280,1920].map(width=>`'${width}':{url:getPublicAssetUrl('assets/digital/${name}-${width}w.webp'),width:${width},height:${Math.round(width*h/w)}}`).join(',')}},category:'stock-photo',sourceNote:'Pexels Free License, ${creator}, ${num}. Illustrative stock; not an owned studio or client project. docs/phase-25/asset-manifest.json'},`).join('\n');
write(assets,read(assets).replace('export const UPGRADED_PHOTO_REGISTRY: Record<UpgradedPhotoId, ResponsiveMediaAsset> = {',`export const UPGRADED_PHOTO_REGISTRY: Record<UpgradedPhotoId, ResponsiveMediaAsset> = {\n${additions}`));
const file='src/pages/service-detail/digital-integrated-communication/content.ts';let s=read(file);
s=s.replace("motionNamespace: 'digital-integrated-communication'","motionNamespace: 'digital-detail'")
.replace("(SERVICE 07 — DIGITAL & VISUAL)","(07 — DIGITAL & INTEGRATED COMMUNICATION)")
.replace("pills: ['Event Visuals', 'Integrated Communication']","pills: ['Digital', 'Visual', 'Communication']")
.replace("headingLines: ['ONE MESSAGE.', 'CONNECTED VISUALS.']","headingLines: ['IDEAS BEYOND', 'THE SCREEN.']")
.replace("upgradedPhotoId: 'PHOTO-PODIUM'","upgradedPhotoId: 'PHOTO-DIGITAL-WORKSPACE'")
.replace("headingLines: ['WAYS TO', 'COMMUNICATE.']","headingLines: ['A MESSAGE.', 'MANY FORMATS.']")
.replace("headingLines: ['VISUALS WITH', 'A LIVE PURPOSE.']","headingLines: ['VISUALS', 'IN MOTION.']")
.replace("lead: 'Screen-led stages, presentation spaces and lighting that frame a message for the audience.'","lead: 'A study of screen presentation, visual preparation and the spaces where messages meet an audience.'")
.replace("imageId: 'IMG-01'","imageId: 'IMG-01'")
.replace("upgradedPhotoId: 'PHOTO-STAGE-RIG'","upgradedPhotoId: 'PHOTO-VISUAL-EDITOR'")
.replace("alt: 'A microphone and presentation space before a programme.'","alt: 'Monitors, microphone and keyboard in a multimedia editing workspace.'")
.replace('A microphone and presentation space before a programme.','Multimedia workspace; illustrative stock, not an owned facility.')
.replace("alt: 'Event lighting and the production environment.'","alt: 'An editor reviewing visual content on two monitors.'")
.replace('Event lighting and the production environment.','Visual preparation in progress; illustrative stock, not our team or studio.')
.replace("headingLines: ['CONNECT THE', 'VISUAL DETAILS.']","headingLines: ['CREATIVE IDEAS.', 'CONNECTED DETAILS.']")
.replace("headingLines: ['FROM MESSAGE', 'TO MOMENT.']","headingLines: ['FROM MESSAGE', 'TO EXPERIENCE.']")
.replace("headingLines: ['WHAT DOES', 'YOUR BRAND SAY?']","headingLines: [\"LET’S MAKE YOUR\", 'MESSAGE MOVE.']")
.replace("ctaLabel: 'Discuss Your Visuals'","ctaLabel: 'Discuss Your Digital Experience'");
// The company letter supports broad concept/design/execution, not these specific technical deliverables.
s=s.replace(/title: 'Event Screen Content'/g,"title: 'Digital Communication'").replace(/title: 'Multimedia Presentation'/g,"title: 'Visual Communication'").replace(/title: 'Brand Communication'/g,"title: 'Integrated Brand Presentation'").replace(/title: 'Digital Experiences'/g,"title: 'Creative Direction'");
s=s.replace("scopeTags: [\n      'Event Screen Content',\n      'Multimedia Presentation',\n      'Brand Communication',\n      'Digital Experiences',\n    ]","scopeTags: ['Digital Communication', 'Visual Direction', 'Brand Presentation', 'Creative Execution']");
s=s.replace("Plan presentation sequences and screen requirements alongside the event running order.","Discuss how your message should appear within the agreed event and production brief.")
.replace("examples: ['Event visuals', 'Presentation sequences', 'Screen content coordination']","examples: ['Communication brief', 'Audience context', 'Agreed visual requirements']")
.replace("Align multimedia requirements with the space and production plan.","Develop a visual direction around the concept, audience and agreed setting.")
.replace("examples: ['Visual storytelling', 'Multimedia coordination', 'Programme transitions']","examples: ['Creative concept', 'Visual direction', 'Presentation context']")
.replace("examples: ['Stage graphics', 'Visual consistency', 'Brand presentation']","examples: ['Brand context', 'Visual consistency', 'Agreed presentation']")
.replace("examples: ['Digital communication', 'Audience experiences', 'Integrated presentation']","examples: ['Concept development', 'Design coordination', 'On-ground execution']");
s=s.replace("title: 'Playback Readiness'","title: 'Presentation Review'").replace('Review the presentation order and visual transitions before the programme.','Review the agreed presentation details with the project team before delivery.');
s=s.replace("title: 'Production Integration'","title: 'Production Coordination'").replace('Coordinate display requirements with the venue and technical teams.','Connect the agreed creative direction with the wider production brief.');
s=s.replace("title: 'Live Coordination'","title: 'On-Ground Execution'").replace('Keep event communication and production cues aligned on ground.','Bring the agreed concept and design together within the event environment.');
s=s.replace("title: 'Align the Environment'","title: 'Prepare the Experience'").replace('Review screen placement and technical readiness with production teams.','Review agreed presentation details and preparation with the project team.');
const photos=['PHOTO-SEMINAR','PHOTO-DIGITAL-WORKSPACE','PHOTO-VISUAL-EDITOR','PHOTO-MEETING-CIRCLE','PHOTO-CONF-HALL'];let index=0;s=s.replace(/step: '0[1-5]',/g,m=>`${m}\n        photoId: '${photos[index++]}',`);
s=s.replace("id: 'SRV-08',\n        slug: 'pr-media-engagement',\n        title: 'PR & Media Engagement',\n        reason: 'Build a setting for media interaction.'","id: 'SRV-02',\n        slug: 'exhibitions-trade-shows-conferences',\n        title: 'Exhibitions, Trade Shows & Conferences',\n        reason: 'Carry your message into a considered exhibition environment.',\n        photoId: 'PHOTO-CLEAN-BOOTH'");
s=s.replace("reason: 'Bring the audience into the experience.',","reason: 'Bring the audience into the experience.',\n        photoId: 'PHOTO-NETWORKING',");
write(file,s);
const overview='src/pages/services/data/servicesPageContent.ts';s=read(overview);const start=s.indexOf("  'SRV-07': {");const end=s.indexOf("  'SRV-08': {",start);s=s.slice(0,start)+s.slice(start,end).replace("upgradedPhotoId: 'PHOTO-STAGE-RIG'","upgradedPhotoId: 'PHOTO-DIGITAL-WORKSPACE'").replaceAll('Lighting and display production in a live event environment','Multimedia editing workspace and illustrative live display footage')+s.slice(end);write(overview,s);
const seo='src/config/seo.ts';s=read(seo);const pos=s.indexOf('  const service =');s=s.slice(0,pos)+`  if (pathname === '/services/digital-integrated-communication') {\n    return { title: 'Digital & Integrated Communication | The Hype Co.', description: 'Explore digital and integrated communication with The Hype Co.: creative concepts, visual direction and coordinated brand presentation shaped around your event brief.', robots: 'noindex, nofollow' };\n  }\n\n`+s.slice(pos);write(seo,s);
