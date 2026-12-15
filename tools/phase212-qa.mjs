import fs from 'node:fs';
import {browser,wait} from './phase14-browser.mjs';
const root='docs/phase-21-content-integration/verification/';
const b=await browser('http://127.0.0.1:4179/');const {js,send}=b;
await send('Runtime.enable');await send('Network.enable');
const routes=['/','/about','/services','/services/events-live-experiences','/services/exhibitions-trade-shows-conferences','/services/experiential-marketing-brand-activations'];
const load=async p=>{await send('Page.navigate',{url:'http://127.0.0.1:4179'+p});await b.until('!!document.querySelector("footer") && !!document.querySelector("h1")');await wait(700)};
const sizes=[[1920,1080],[1440,900],[1280,800],[1024,768],[992,800],[991,800],[768,1024],[767,844],[480,844],[479,844],[430,932],[390,844],[375,812],[320,568],[568,320]];
const metrics=()=>js(`({path:location.pathname,width:innerWidth,scrollWidth:document.documentElement.scrollWidth,h1:document.querySelectorAll('h1').length,footer:document.querySelectorAll('footer').length,open:document.querySelectorAll('dialog[open]').length,locked:document.documentElement.classList.contains('hype-scroll-locked'),playing:[...document.querySelectorAll('video')].filter(v=>!v.paused).length,robots:document.querySelector('meta[name="robots"]')?.content,broken:[...document.images].filter(i=>i.complete&&!i.naturalWidth).map(i=>i.src)})`);
const snap=async(name,full=false)=>{const m=await send('Page.getLayoutMetrics');fs.writeFileSync(root+name+'.png',Buffer.from((await send('Page.captureScreenshot',{format:'png',captureBeyondViewport:true,...(full?{clip:{x:0,y:0,width:m.cssContentSize.width,height:m.cssContentSize.height,scale:1}}:{})})).data,'base64'))};
let responsive=[];
for(const path of routes){for(const [w,h] of (routes.indexOf(path)<2?sizes:[[1440,900],[390,844]])){
 await b.size(w,h);await load(path);
 const points=await js(`[...document.querySelectorAll('main section')].map(e=>Math.max(0,e.getBoundingClientRect().top+scrollY-100))`);
 for(const y of points){await js(`window.scrollTo(0,${y})`);await wait(110);const m=await metrics();if(m.scrollWidth>m.width)responsive.push({...m,at:y,defect:true});}
 await js('window.scrollTo(0,0)');await wait(300);responsive.push({...await metrics(),height:h});
 if(routes.indexOf(path)<2&&[1440,390].includes(w)){
 // Scroll in smaller increments to activate actual reveal states before full capture.
 const height=await js('document.body.scrollHeight');for(let y=0;y<height;y+=h*0.7){await js(`window.scrollTo(0,${y})`);await wait(70)}
 await js('window.scrollTo(0,0)');await wait(400);await snap((w===1440?'desktop/':'mobile/')+(path==='/'?'home':'about')+'-full',true);
 }
 console.log(path,w,h);
}}
fs.writeFileSync(root+'regressions/responsive.json',JSON.stringify(responsive,null,2));
await b.size(1440,900);await load('/');
const click=async s=>js('document.querySelector('+JSON.stringify(s)+')?.click();true');
let interactions=[];
await click('.home-hero-playback');await wait(100);interactions.push({test:'explicit-pause',...await js('({paused:document.querySelector("video")?.paused,pressed:document.querySelector(".home-hero-playback")?.getAttribute("aria-pressed")})')});
await click('.hype-header button[aria-controls="global-contact"]');await wait(600);interactions.push({test:'contact-overlay',...await metrics()});await click('.contact-close');await wait(600);
await js('window.scrollTo(0,1300)');await wait(400);await js('window.scrollTo(0,0)');await wait(400);interactions.push({test:'pause-survives-return',...await js('({paused:document.querySelector("video")?.paused,pressed:document.querySelector(".home-hero-playback")?.getAttribute("aria-pressed")})')});
await click('.home-hero-playback');await wait(600);await js('window.scrollTo(0,1300)');await wait(400);interactions.push({test:'offscreen-pause',...await js('({paused:document.querySelector("video")?.paused})')});
await load('/about');await click('.about-audience-card');await wait(400);interactions.push({test:'audience-open',...await metrics()});await send('Input.dispatchKeyEvent',{type:'keyDown',key:'Escape',code:'Escape'});await send('Input.dispatchKeyEvent',{type:'keyUp',key:'Escape',code:'Escape'});await wait(200);interactions.push({test:'audience-escape',...await metrics()});
for(const p of ['/','/about']){await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});await load(p);interactions.push({test:'reduced-motion',...await metrics(),...await js('({videos:document.querySelectorAll("video").length,panels:[...document.querySelectorAll("[data-company-panel]")].map(e=>getComputedStyle(e).opacity)})')});}await send('Emulation.setEmulatedMedia',{features:[]});
fs.writeFileSync(root+'regressions/interactions.json',JSON.stringify(interactions,null,2));
// Same-document router navigation; exposes cleanup problems that hard reloads would conceal.
let lifecycle=[];
await load('/');
for(let cycle=0;cycle<10;cycle++)for(const p of routes){await js(`history.pushState({}, "", ${JSON.stringify(p)});window.dispatchEvent(new PopStateEvent("popstate"));true`);await wait(350);
 const current=await js('location.pathname');if(current!==p)throw Error('route mismatch');
 lifecycle.push({cycle,...await metrics()});}
fs.writeFileSync(root+'regressions/lifecycle.json',JSON.stringify(lifecycle,null,2));
fs.writeFileSync(root+'regressions/errors.json',JSON.stringify(b.events.filter(e=>e.method==='Runtime.exceptionThrown'||e.method==='Network.loadingFailed'),null,2));
b.ws.close();

