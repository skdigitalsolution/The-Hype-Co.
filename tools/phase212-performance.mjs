import fs from 'node:fs';
const root='docs/phase-21-content-integration/verification/';
const median=a=>a.sort((a,b)=>a-b)[Math.floor(a.length/2)];
const rows=[];
for(const phase of ['before','after']){
 const runs=JSON.parse(fs.readFileSync(root+'performance/'+phase+'.json','utf8').replace(/^\uFEFF/,''));
 for(const path of ['/','/about'])for(const w of [1440,390]){const r=runs.filter(x=>x.path===path&&x.w===w);rows.push({phase,path,width:w,runs:r.length,lcp:median(r.map(x=>x.lcp.at(-1)?.time||0)),fcp:median(r.map(x=>x.fcp)),cls:median(r.map(x=>x.cls)),requests:median(r.map(x=>x.requests)),bytes:median(r.map(x=>x.bytes)),playing:Math.max(...r.map(x=>x.playing)),elements:r.map(x=>x.lcp.at(-1)?.element)});}
}
fs.writeFileSync(root+'performance/summary.json',JSON.stringify(rows,null,2));console.log(JSON.stringify(rows.map(({elements,...row})=>row),null,2));
