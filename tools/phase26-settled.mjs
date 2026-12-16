import fs from'node:fs';import{browser,wait}from'./phase213-browser.mjs';
const port=process.env.PHASE213_CDP_PORT||'9227';const engine=port==='9228'?'edge':'chrome';const url=`http://127.0.0.1:4181/services/pr-media-engagement?settled26-${engine}`;let found=false;
for(const target of await(await fetch(`http://127.0.0.1:${port}/json/list`)).json()){
 if(!target.url.startsWith('http://127.0.0.1:4181'))continue;
 const ws=new WebSocket(target.webSocketDebuggerUrl);await new Promise((r,j)=>{ws.onopen=r;ws.onerror=j});
 const value=await new Promise(resolve=>{ws.onmessage=({data})=>{const m=JSON.parse(data);if(m.id===1)resolve(m.result?.result?.value)};ws.send(JSON.stringify({id:1,method:'Runtime.evaluate',params:{expression:`typeof __observers!=='undefined'&&typeof __st!=='undefined'`,returnByValue:true}}));});
 if(value){await new Promise(resolve=>{ws.onmessage=({data})=>{if(JSON.parse(data).id===2)resolve()};ws.send(JSON.stringify({id:2,method:'Runtime.evaluate',params:{expression:`history.replaceState({},'',${JSON.stringify(url)});true`}}));});found=true;ws.close();break;}ws.close();
}
if(!found)throw Error('No lifecycle observer instrumented tab found');
const b=await browser(url);const rows=[];for(const path of ['/services/pr-media-engagement','/about','/services/sports-entertainment','/services/digital-integrated-communication','/services/pr-media-engagement']){await b.js(`history.pushState({},'',${JSON.stringify(path)});dispatchEvent(new PopStateEvent('popstate'));true`);await wait(1800);rows.push({path,...await b.js(`({orphanedObservers:__observers.reduce((n,o)=>n+[...o.targets].filter(t=>!t.isConnected).length,0),detached:__st.getAll().filter(t=>t.trigger&&!t.trigger.isConnected).length,duplicateIds:__st.getAll().map(t=>t.vars.id).filter(Boolean).filter((v,i,a)=>a.indexOf(v)!==i),lenisRoots:document.querySelectorAll('.lenis').length})`)});}
fs.writeFileSync(`docs/phase-26/verification/regressions/${engine}-settled.json`,JSON.stringify(rows,null,2));b.ws.close();
