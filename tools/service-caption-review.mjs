import fs from'node:fs';
const files=['src/pages/service-detail/exhibitions-trade-shows-conferences/exhibitionsContent.ts','src/pages/service-detail/experiential-marketing-brand-activations/experientialContent.ts','src/pages/service-detail/mice-corporate-travel/miceContent.ts','src/pages/services/data/servicesPageContent.ts'];
const replacements={
'Attendees in conversation at a business gathering.':'Delegates seated in a bright conference hall.',
'People exchanging ideas in a shared event environment.':'An audience gathered for a conference presentation.',
'Participants gathered around a meeting table.':'An empty meeting room with chairs arranged in a circle.',
'Professional conversations between sessions.':'Delegates listening to a conference presentation.',
'Participants gathered for a business meeting':'Chairs arranged for a focused meeting',
};
for(const p of files){let s=fs.readFileSync(p,'utf8');for(const[a,b]of Object.entries(replacements))s=s.replaceAll(a,b);fs.writeFileSync(p,s);}
