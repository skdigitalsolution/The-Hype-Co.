import {browser,wait} from './phase14-browser.mjs';
import fs from 'node:fs';
import {createRequire} from 'node:module';
const sharp=createRequire(import.meta.url)('./media-processing/node_modules/sharp');
const root='docs/phase-17/verification/';
for(let d of ['desktop','tablet','mobile','landscape','sections','animations','interactions','comparisons','accessibility','performance','seo','regressions'])fs.mkdirSync(root+d,{recursive:true});
let b=await browser('http://127.0.0.1:4175/about'),{js,send,size}=b;
await send('Runtime.enable');await send('Network.enable');await send('Page.bringToFront');
await send('Page.addScriptToEvaluateOnNewDocument',{source:`window.qa={lcp:[],cls:0,long:[],};new PerformanceObserver(l=>l.getEntries().forEach(e=>qa.lcp.push({time:e.startTime,element:e.element?.outerHTML.slice(0,160)}))).observe({type:'largest-contentful-paint',buffered:true});new PerformanceObserver(l=>l.getEntries().forEach(e=>{if(!e.hadRecentInput)qa.cls+=e.value})).observe({type:'layout-shift',buffered:true});new PerformanceObserver(l=>l.getEntries().forEach(e=>qa.long.push(e.duration))).observe({type:'longtask',buffered:true});`});
const snap=async p=>{fs.writeFileSync(root+p+'.jpg',Buffer.from((await send('Page.captureScreenshot',{format:'jpeg',quality:82})).data,'base64'));};
const click=async s=>js('!!document.querySelector('+JSON.stringify(s)+').click()');
const scroll=async y=>{await js('window.scrollTo(0,'+y+')');await wait(450)};
await js("sessionStorage.setItem('the-hype-co-preloader-seen','true')");
let results=[];
for(let [w,h] of [[1920,1080],[1440,900],[1280,800],[1024,768],[992,800],[991,800],[768,1024],[767,844],[480,844],[479,844],[430,932],[390,844],[375,812],[320,568],[568,320]]){
 await size(w,h);await send('Page.reload');await b.until('!!document.querySelector(".about-page")');await wait(1300);
 let id=w+'x'+h,folder=w>1024?'desktop':w>=768?'tablet':w>h?'landscape':'mobile';
 await snap(folder+'/'+id);
 const boxes=await js(`[...document.querySelectorAll('.about-page>section,.about-story,.site-footer')].map(e=>({name:e.className,y:Math.round(e.getBoundingClientRect().top+scrollY),height:Math.round(e.getBoundingClientRect().height)}))`);
 for(let i=0;i<boxes.length;i++){await scroll(boxes[i].y-90);await snap('sections/'+id+'-'+i);}
 results.push(await js(`({id:'${id}',height:document.body.scrollHeight,width:document.documentElement.scrollWidth,h1:document.querySelectorAll('h1').length,footer:document.querySelectorAll('footer').length,boxes:${JSON.stringify(boxes)}})`));
 await scroll(0);
 if([1920,1440,768,390,375,320].includes(w)){
 let ref='docs/phase-17/phase-17a/references/'+(w>1024?'desktop':w>=768?'tablet':'mobile')+'/'+id+'-settled.jpg';
 await sharp({create:{width:1000,height:520,channels:3,background:'#ddd'}}).composite([{input:await sharp(ref).resize(500,520,{fit:'contain'}).toBuffer(),left:0,top:0},{input:await sharp(root+folder+'/'+id+'.jpg').resize(500,520,{fit:'contain'}).toBuffer(),left:500,top:0}]).jpeg().toFile(root+'comparisons/'+id+'-hero.jpg');
 }
 console.log(id);
}
fs.writeFileSync(root+'responsive.json',JSON.stringify(results,null,2));
await size(1440,900);await send('Page.reload');await wait(1600);
let interactions=[];
for(let i=0;i<3;i++){
 await click('.about-audience-card:nth-child('+(i+1)+')');await wait(500);await snap('interactions/audience-'+i);
 interactions.push(await js('({dialog:!!document.querySelector(".about-audience-dialog[open]"),focus:document.activeElement.className,locked:document.documentElement.classList.contains("hype-scroll-locked")})'));
 await send('Input.dispatchKeyEvent',{type:'keyDown',key:'Escape',code:'Escape'});await send('Input.dispatchKeyEvent',{type:'keyUp',key:'Escape',code:'Escape'});await wait(200);
 interactions.push(await js('({closed:!document.querySelector(".about-audience-dialog[open]"),focus:document.activeElement.className,locked:document.documentElement.classList.contains("hype-scroll-locked")})'));
}
await click('.about-capabilities button');await wait(1200);await snap('interactions/contact');interactions.push(await js('({contact:!!document.querySelector("#global-contact[open]")})'));await click('.contact-close');await wait(800);
await click('.about-pause');interactions.push(await js('({pause:document.querySelector(".about-pause").getAttribute("aria-pressed")})'));
await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});await wait(800);await scroll(0);await snap('accessibility/reduced-motion');
interactions.push(await js('({reduced:matchMedia("(prefers-reduced-motion: reduce)").matches,sticky:getComputedStyle(document.querySelector(".about-rule")).position})'));
await send('Emulation.setEmulatedMedia',{features:[]});await wait(500);
await scroll(0);
const nav=async path=>{await click('a[href="'+path+'"]');await b.until(path==='/'?'!!document.querySelector(".home-hero")':'!!document.querySelector(".about-page")');await wait(120)};
for(let i=0;i<10;i++){await nav('/');await nav('/about');}
interactions.push(await js('({cycles:10,h1:document.querySelectorAll("h1").length,footer:document.querySelectorAll("footer").length,dialogs:document.querySelectorAll("dialog[open]").length,locked:document.documentElement.classList.contains("hype-scroll-locked")})'));
await send('Page.navigateToHistoryEntry',{entryId:(await send('Page.getNavigationHistory')).entries.at(-2).id});await wait(500);interactions.push(await js('({back:location.pathname})'));
await send('Page.navigateToHistoryEntry',{entryId:(await send('Page.getNavigationHistory')).entries.at(-1).id});await wait(500);interactions.push(await js('({forward:location.pathname})'));
fs.writeFileSync(root+'interactions/results.json',JSON.stringify(interactions,null,2));
let perf=[];
for(let [label,w,h] of [['desktop',1440,900],['mobile',390,844]])for(let i=0;i<5;i++){
 await size(w,h);await send('Network.clearBrowserCache');await send('Page.reload');await wait(2600);
 perf.push(await js(`({label:'${label}',run:${i},...window.qa,fcp:performance.getEntriesByName('first-contentful-paint')[0]?.startTime,ttfb:performance.getEntriesByType('navigation')[0]?.responseStart,bytes:performance.getEntriesByType('resource').reduce((s,e)=>s+e.transferSize,0),requests:performance.getEntriesByType('resource').length,media:[...document.querySelectorAll('video')].filter(v=>!v.paused).length})`));
}
fs.writeFileSync(root+'performance/runs.json',JSON.stringify(perf,null,2));
fs.writeFileSync(root+'errors.json',JSON.stringify(b.events.filter(e=>e.method==='Runtime.exceptionThrown'||e.method==='Network.loadingFailed'),null,2));
await nav('/');await wait(1500);await snap('regressions/home-390');
fs.writeFileSync(root+'regressions/home-network.json',JSON.stringify(await js('performance.getEntriesByType("resource").filter(e=>/AboutPage|posters/.test(e.name)).map(e=>e.name)'),null,2));
b.ws.close();
