import fs from 'node:fs';
import {spawnSync} from 'node:child_process';
const root='docs/phase-21-content-integration/verification/regressions/';
const checks=[];
for(const name of ['format','typecheck','lint','format:check','build']){
 const r=spawnSync('cmd.exe',['/d','/s','/c','npm.cmd run '+name],{encoding:'utf8',windowsHide:true});
 fs.writeFileSync(root+name.replace(':','-')+'.log',r.stdout+r.stderr);checks.push({script:name,exit:r.status});console.log(name,r.status);
}
fs.writeFileSync(root+'checks.json',JSON.stringify(checks,null,2));
