import fs from'node:fs';
const rows=[];
for(const port of [9227,9228]){try{const version=await(await fetch(`http://127.0.0.1:${port}/json/version`)).json();const ws=new WebSocket(version.webSocketDebuggerUrl);await new Promise((resolve,reject)=>{ws.onopen=resolve;ws.onerror=reject});ws.send(JSON.stringify({id:1,method:'Browser.close'}));await new Promise(resolve=>{ws.onclose=resolve;setTimeout(resolve,1500)});rows.push({port,closeRequested:true});}catch(e){rows.push({port,error:e.message})}}
fs.writeFileSync('docs/phase-25/verification/regressions/browser-cleanup.json',JSON.stringify(rows,null,2));
