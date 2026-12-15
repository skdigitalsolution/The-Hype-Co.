import fs from 'node:fs';import {browser,wait} from './phase213-browser.mjs';
const root='docs/phase-21-animation-fixes/verification/regressions/';const results=[];
for(const phase of ['before','after']){
 const port=phase==='before'?4181:4179;const b=await browser(`http://127.0.0.1:${port}/?performance213`);const {send,js}=b;await send('Page.bringToFront');await send('Network.enable');await js("sessionStorage.setItem('the-hype-co-preloader-seen','true')");
 await send('Page.addScriptToEvaluateOnNewDocument',{source:`window.qa={lcp:[],cls:0,long:[]};new PerformanceObserver(l=>l.getEntries().forEach(e=>qa.lcp.push({time:e.startTime,element:e.element?.tagName+'.'+e.element?.className}))).observe({type:'largest-contentful-paint',buffered:true});new PerformanceObserver(l=>l.getEntries().forEach(e=>{if(!e.hadRecentInput)qa.cls+=e.value})).observe({type:'layout-shift',buffered:true});new PerformanceObserver(l=>l.getEntries().forEach(e=>qa.long.push(e.duration))).observe({type:'longtask',buffered:true});`});
 for(const p of ['/','/about','/services','/services/events-live-experiences','/services/exhibitions-trade-shows-conferences','/services/experiential-marketing-brand-activations'])for(const [w,h] of [[1440,900],[390,844]]){
 await b.size(w,h);for(let run=0;run<3;run++){await send('Network.clearBrowserCache');await send('Page.navigate',{url:`http://127.0.0.1:${port}`+p});await wait(1800);results.push(await js(`({phase:${JSON.stringify(phase)},path:${JSON.stringify(p)},w:${w},run:${run},...qa,fcp:performance.getEntriesByName('first-contentful-paint')[0]?.startTime,requests:performance.getEntriesByType('resource').length,bytes:performance.getEntriesByType('resource').reduce((s,e)=>s+e.transferSize,0),mediaRequests:performance.getEntriesByType('resource').filter(e=>/\\.(mp4|webm)(\\?|$)/.test(e.name)).map(e=>e.name),playing:[...document.querySelectorAll('video')].filter(v=>!v.paused).length})`));}console.log(phase,p,w);
 }
 b.ws.close();
}
fs.writeFileSync(root+'performance.json',JSON.stringify(results,null,2));
