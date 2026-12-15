import {mkdir,writeFile} from 'node:fs/promises';
export const wait=ms=>new Promise(r=>setTimeout(r,ms));
export async function browser(url){
 const api='http://127.0.0.1:'+(process.env.PHASE213_CDP_PORT||9227)+'/json/';
 const page=(await (await fetch(api+'list')).json()).find(t=>t.url===url)??await(await fetch(api+'new?about:blank',{method:'PUT'})).json();
 const ws=new WebSocket(page.webSocketDebuggerUrl); await new Promise((r,j)=>{ws.onopen=r;ws.onerror=j});
 let n=0; const pending=new Map(),events=[];
 ws.onmessage=({data})=>{const m=JSON.parse(data);if(!m.id){events.push(m);return;}const p=pending.get(m.id);if(!p)return;pending.delete(m.id);clearTimeout(p.timer);m.error?p.j(Error(JSON.stringify(m.error))):p.r(m.result);};
 const send=(method,params={})=>new Promise((r,j)=>{const id=++n;pending.set(id,{r,j,timer:setTimeout(()=>{pending.delete(id);j(Error(method+' timed out'));},25000)});ws.send(JSON.stringify({id,method,params}));});
 const js=async expression=>{const v=await send('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(v.exceptionDetails)throw Error(v.exceptionDetails.exception?.description??v.exceptionDetails.text);return v.result.value;};
 const until=async expr=>{for(let i=0;i<140;i++){if(await js(expr))return;await wait(80);}throw Error('Timeout '+expr);};
 const size=(width,height)=>send('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:width<768});
 const save=async(file,data)=>{const root='docs/phase-14/verification/';await mkdir(root+file.split('/').slice(0,-1).join('/'),{recursive:true});await writeFile(root+file,data);};
 const snap=async name=>{const {data}=await send('Page.captureScreenshot',{format:'png'});await save(name+'.png',Buffer.from(data,'base64'));};
 const point=expr=>js('(()=>{const r=('+expr+').getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height/2}})()');
 const hover=async expr=>send('Input.dispatchMouseEvent',{type:'mouseMoved',...await point(expr)});
 const tap=async(expr,touch=false)=>{const pt=await point(expr);if(touch){await send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[pt]});await send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});}else{await send('Input.dispatchMouseEvent',{type:'mouseMoved',...pt});await send('Input.dispatchMouseEvent',{type:'mousePressed',...pt,button:'left',clickCount:1});await send('Input.dispatchMouseEvent',{type:'mouseReleased',...pt,button:'left',clickCount:1});}};
 await send('Page.enable');if(page.url!==url)await send('Page.navigate',{url});
 return {ws,send,js,size,save,snap,events,until,point,hover,tap};
}
