import fs from 'node:fs';
import {browser,wait} from './phase14-browser.mjs';
const phase=process.argv[2]||'before';
const root='docs/phase-21-content-integration/verification/';
for(const d of ['before','after','comparisons','desktop','mobile','animations','performance','regressions'])fs.mkdirSync(root+d,{recursive:true});
const b=await browser('http://127.0.0.1:4179/');const {send,js}=b;
await send('Page.bringToFront');
await send('Runtime.enable'); await send('Network.enable');
await send('Page.addScriptToEvaluateOnNewDocument',{source:`window.qa={lcp:[],cls:0};new PerformanceObserver(l=>l.getEntries().forEach(e=>qa.lcp.push({time:e.startTime,element:e.element?.outerHTML.slice(0,200)}))).observe({type:'largest-contentful-paint',buffered:true});new PerformanceObserver(l=>l.getEntries().forEach(e=>{if(!e.hadRecentInput)qa.cls+=e.value})).observe({type:'layout-shift',buffered:true});`});
await js("sessionStorage.setItem('the-hype-co-preloader-seen','true')");
const navigate=async p=>{await send('Page.navigate',{url:'http://127.0.0.1:4179'+p});await b.until('!!document.querySelector("footer") && !!document.querySelector("h1")');await wait(1100)};
const snap=async name=>fs.writeFileSync(root+phase+'/'+name+'.png',Buffer.from((await send('Page.captureScreenshot',{format:'png'})).data,'base64'));
let perf=[];
for(const path of ['/','/about'])for(const [w,h] of [[1440,900],[390,844]]){
 await b.size(w,h);await navigate(path);const name=(path==='/'?'home':'about')+'-'+w;
 await snap(name+'-hero');await js('window.scrollTo(0,0)');
 const header=await js('(()=>{const e=document.querySelector("header");return {html:e.outerHTML,rect:e.getBoundingClientRect().toJSON()}})()');fs.writeFileSync(root+phase+'/'+name+'-navbar.json',JSON.stringify(header,null,2));
 const selectors=path==='/'?['.execution']:['.about-stories','.about-purpose','.about-company-process','.about-gallery'];
 for(const sel of selectors){if(!await js('!!document.querySelector('+JSON.stringify(sel)+')'))continue;await js('document.querySelector('+JSON.stringify(sel)+').scrollIntoView()');await wait(800);await snap(name+'-'+sel.slice(1));}
 await js('window.scrollTo(0,0)');await wait(200);
 for(let run=0;run<3;run++){
 await send('Network.clearBrowserCache');await send('Page.reload');await wait(2600);
 perf.push(await js(`({path:${JSON.stringify(path)},w:${w},run:${run},...qa,fcp:performance.getEntriesByName('first-contentful-paint')[0]?.startTime,requests:performance.getEntriesByType('resource').length,bytes:performance.getEntriesByType('resource').reduce((s,e)=>s+e.transferSize,0),playing:[...document.querySelectorAll('video')].filter(v=>!v.paused).length})`));
 }
}
fs.writeFileSync(root+'performance/'+phase+'.json',JSON.stringify(perf,null,2));
b.ws.close();

