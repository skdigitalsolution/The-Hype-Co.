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
b.ws.close();