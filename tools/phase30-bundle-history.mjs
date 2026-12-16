import fs from 'node:fs';
const rows = [];
for (const port of [9227,9228]) {
  const tabs = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
  for (const tab of tabs.filter(t => t.url.startsWith('http://127.0.0.1:4181'))) {
    const ws = new WebSocket(tab.webSocketDebuggerUrl);
    await new Promise((resolve,reject) => {ws.onopen=resolve;ws.onerror=reject;});
    if(process.env.ACTIVATE_TABS){ws.send(JSON.stringify({id:99,method:'Page.bringToFront'}));await new Promise(r=>setTimeout(r,150));}
    const data = await new Promise((resolve,reject) => {
      const timer=setTimeout(()=>reject(Error('timeout')),1000);
      ws.onmessage=({data})=>{const m=JSON.parse(data);if(m.id===1){clearTimeout(timer);resolve(m.result?.result?.value);}};
      ws.send(JSON.stringify({id:1,method:'Runtime.evaluate',params:{expression:`({time:performance.timeOrigin,entries:performance.getEntriesByType('resource').filter(e=>e.name.split('?')[0].endsWith('.js')||e.name.split('?')[0].endsWith('.css')).map(e=>({file:e.name.split('/').at(-1),bytes:e.decodedBodySize,encoded:e.encodedBodySize,transfer:e.transferSize}))})`,returnByValue:true}}));
    }).catch(error=>({error:error.message}));
    ws.close();
    rows.push({port,url:tab.url,...data});
  }
}
const valid=rows.filter(r=>r.time&&r.entries?.length);
valid.sort((a,b)=>a.time-b.time);
fs.writeFileSync('docs/phase-30/verification/performance/tab-bundle-history.json',JSON.stringify(rows,null,2));
console.log(valid.map(r=>({port:r.port,time:new Date(r.time).toISOString(),main:r.entries?.find(e=>e.file.startsWith('index-')&&e.file.endsWith('.js'))?.file})));
if(valid[0]?.entries?.length){fs.writeFileSync('docs/phase-30/verification/performance/earliest-tab-bundles.json',JSON.stringify(valid[0].entries,null,2));console.log('Earliest preserved document',valid[0].time);}
