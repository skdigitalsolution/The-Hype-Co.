import fs from 'node:fs';
import { browser, wait } from './phase213-browser.mjs';
const root='docs/phase-26/verification/';
for(const dir of ['desktop','tablet','mobile','animations','comparisons','performance','regressions'])fs.mkdirSync(root+dir,{recursive:true});
const b=await browser('http://127.0.0.1:4181/services/pr-media-engagement?qa26');
await b.send('Runtime.enable');await b.send('Network.enable');
await b.send('Page.bringToFront');await b.send('Page.reload');await wait(350);
await b.until('!!document.querySelector("footer")&&!document.querySelector(".hype-preloader")');
const snap=async name=>fs.writeFileSync(root+name+'.png',Buffer.from((await b.send('Page.captureScreenshot',{format:'png'})).data,'base64'));
const scroll=async selector=>{await b.js(`(()=>{const e=document.querySelector(${JSON.stringify(selector)});scrollTo(0,scrollY+e.getBoundingClientRect().top-100);return true})()`);await wait(850)};
const matrix=[];
for(const [w,h]of [[1920,1080],[1440,900],[1280,800],[1024,768],[992,800],[991,800],[768,1024],[767,844],[480,844],[479,844],[430,932],[390,844],[375,812],[320,568],[568,320]]){
 await b.size(w,h);await b.until('!!document.querySelector("h1")');await b.js('window.scrollTo(0,0);true');await wait(900);
 await snap(`${w>=992?'desktop':w>=768?'tablet':'mobile'}/hero-${w}`);
 matrix.push({w,h,...await b.js(`({overflow:document.documentElement.scrollWidth>innerWidth,h1:document.querySelectorAll('h1').length,footer:document.querySelectorAll('footer').length,pills:[...document.querySelectorAll('.sdetail-hero-pill')].map(e=>e.getBoundingClientRect().toJSON()),heading:document.querySelector('h1').getBoundingClientRect().toJSON()})`)});
 for(const selector of ['.sdetail-intro','.sdetail-categories','.sdetail-gallery','.sdetail-capabilities','.sdetail-process','.sdetail-contact','.sdetail-related','footer']){
  await scroll(selector);
  const folder=w>=992?'desktop':w>=768?'tablet':'mobile';
  await snap(`${folder}/${selector.replace(/[^a-z-]/g,'')}-${w}`);
  matrix.push({w,selector,...await b.js('({overflow:document.documentElement.scrollWidth>innerWidth,playing:[...document.querySelectorAll("video")].filter(v=>!v.paused).length,broken:[...document.images].filter(i=>i.complete&&i.currentSrc&&!i.naturalWidth).map(i=>i.currentSrc)})')});
 }
}
fs.writeFileSync(root+'regressions/viewports.json',JSON.stringify(matrix,null,2));
for(const w of [1440,390]){await b.size(w,w===1440?900:844);for(const [name,sel]of Object.entries({intro:'.sdetail-intro',categories:'.sdetail-categories',gallery:'.sdetail-gallery',capabilities:'.sdetail-capabilities',process:'.sdetail-process',contact:'.sdetail-contact',footer:'footer'})){await scroll(sel);await snap(`${w===1440?'desktop':'mobile'}/${name}-${w}`);}}
const interactions=[];
await b.size(1440,900);await scroll('.sdetail-categories');
for(let i=0;i<4;i++){await b.js(`document.querySelectorAll('.sdetail-category-trigger')[${i}].click();true`);interactions.push({category:i,expanded:await b.js(`document.querySelectorAll('.sdetail-category-trigger')[${i}].getAttribute('aria-expanded')`)});}
await scroll('.sdetail-contact');await b.send('Page.bringToFront');await b.js(`document.querySelector('.sdetail-contact button').focus();document.querySelector('.sdetail-contact button').click();true`);await wait(1400);
interactions.push({contactService:await b.js('document.querySelector("select").value')});
await b.send('Input.dispatchKeyEvent',{type:'keyDown',key:'Escape',code:'Escape'});await b.send('Input.dispatchKeyEvent',{type:'keyUp',key:'Escape',code:'Escape'});await b.until(`!document.documentElement.classList.contains('hype-scroll-locked')`);await wait(250);
interactions.push({focusRestored:await b.js(`document.activeElement===document.querySelector('.sdetail-contact button')`),locked:await b.js(`document.documentElement.classList.contains('hype-scroll-locked')`)});
await scroll('.sdetail-gallery');await wait(800);interactions.push({playing:await b.js('[...document.querySelectorAll("video")].filter(v=>!v.paused).length')});
await b.js(`document.querySelector('header [aria-controls="global-contact"]').click();true`);await wait(400);interactions.push({overlayPlaying:await b.js('[...document.querySelectorAll("video")].filter(v=>!v.paused).length')});await b.js(`document.querySelector('.contact-close').click();true`);await wait(400);
await b.send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});await wait(400);interactions.push({reducedPlaying:await b.js('[...document.querySelectorAll("video")].filter(v=>!v.paused).length')});await snap('mobile/reduced-motion');await b.send('Emulation.setEmulatedMedia',{features:[]});
const ax=await b.send('Accessibility.getFullAXTree');interactions.push({unnamed:ax.nodes.filter(n=>!n.ignored&&['button','image'].includes(n.role?.value)&&!n.name?.value).length});
fs.writeFileSync(root+'regressions/interactions.json',JSON.stringify(interactions,null,2));
fs.writeFileSync(root+'regressions/errors.json',JSON.stringify(b.events.filter(e=>e.method==='Runtime.exceptionThrown'||e.method==='Network.responseReceived'&&e.params.response.status>=400),null,2));b.ws.close();
