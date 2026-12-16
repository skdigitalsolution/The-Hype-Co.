import fs from'node:fs';import{spawnSync}from'node:child_process';
fs.writeFileSync('tools/phase30-home-matrix.mjs',fs.readFileSync('tools/phase30-matrix.mjs','utf8').replace('for(const route of routes)','for(const route of [\'/\'])'));
const edge=process.env.PHASE213_CDP_PORT==='9228',names=edge?['home-matrix','final-perf']:['home-matrix','targeted','pin-states','contact-depth'];
for(const name of names){const r=spawnSync(process.execPath,['tools/phase30-'+name+'.mjs'],{encoding:'utf8',windowsHide:true,env:{...process.env,AUDIT_STAGE:name==='home-matrix'?'home-final':'after'}});fs.writeFileSync('docs/phase-30/verification/regressions/'+(edge?'edge':'chrome')+'-final-'+name+'.log',r.stdout+r.stderr);console.log(name,r.status);}
