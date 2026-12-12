import {browser,wait} from './phase14-browser.mjs';

const b=await browser('http://localhost:5181/');
const results={};
const ui=selector=>'document.querySelector('+JSON.stringify(selector)+')';
const show=async selector=>{await b.js(ui(selector)+'.scrollIntoView({block:"center",behavior:"instant"})');await wait(440);};
const setY=async y=>{await b.js('window.scrollTo({top:'+y+',behavior:"instant"})');await wait(530);};
const readTriggers='import("/src/animations/core/gsap.ts").then(m=>m.ScrollTrigger.getAll().map(s=>({id:s.vars.id,pin:!!s.pin,start:s.start,end:s.end,progress:s.progress})))';
const check=async (key,fn)=>{try{results[key]=await fn();}catch(e){results[key]={error:e.message};}console.log(key,JSON.stringify(results[key]));};
const contact='#global-contact';
try{
 await b.send('Page.bringToFront');await b.size(1440,900);
 await b.send('Emulation.setTouchEmulationEnabled',{enabled:false});
 await b.send('Page.addScriptToEvaluateOnNewDocument',{source:'window.sawPreloader=false;new MutationObserver(()=>{if(document.querySelector(".hype-preloader"))window.sawPreloader=true}).observe(document,{subtree:true,childList:true})'});
 await b.until('!!'+ui('.site-footer'));
 const reload=async()=>{
   const t=await b.js('performance.timeOrigin');await b.send('Page.reload');
   await b.until('performance.timeOrigin!=='+t+' && !!'+ui('.site-footer'));
   await b.until('!'+ui('.hype-preloader'));
   await wait(500);
 };
 await check('preloader',async()=>{
   await b.js('sessionStorage.removeItem("the-hype-co-preloader-seen")');await reload();const first=await b.js('window.sawPreloader');
   await reload();return {first,sessionReload:await b.js('window.sawPreloader')};
 });
 await check('navigation',async()=>{
   const item='.hype-nav-pill[href="/work"]';
   const dash=()=>b.js(ui(item+' path')+'.style.strokeDasharray');
   const before=await dash();await b.hover(ui(item));await wait(610);const after=await dash();
   const button='.hype-header-desktop-grid [aria-controls=global-contact]';
   const transforms=()=>b.js(`[...${ui(button)}.querySelectorAll('span')].map(e=>e.style.transform)`);
   const idle=await transforms();const p=await b.point(ui(button));
   await b.send('Input.dispatchMouseEvent',{type:'mouseMoved',x:p.x+20,y:p.y+6});await wait(310);const moving=await transforms();
   return {hoverChanged:before!==after,magneticChanged:JSON.stringify(idle)!==JSON.stringify(moving)};
 });
 await check('hero',async()=>{
   await setY(0);
   return await b.js(`(()=>{const v=document.querySelector('.home-hero video'),p=document.querySelector('.home-hero-media-image');return {words:document.querySelectorAll('.home-hero-word').length,pills:document.querySelectorAll('.home-hero-pill').length,playing:!!v&&!v.paused,source:v?.getAttribute('src'),poster:p.naturalWidth};})()`);
 });
 await check('media fallback',async()=>{
   await b.send('Network.enable');await b.send('Network.setBlockedURLs',{urls:['*hero-desktop-720p.mp4*','*cultural-night-event-720p.mp4*']});
   try{
     await reload();await b.until('document.querySelector(".home-hero-media-image")?.naturalWidth>0&&!document.querySelector(".home-hero-media-video")');
     await show('.home-showcase-card-poster-bg');
     await b.until('document.querySelector(".home-showcase-card-poster-bg")?.naturalWidth>0&&!document.querySelector(".home-showcase-card-video")');
     return await b.js('({hero:document.querySelector(".home-hero-media-image").naturalWidth,showcase:document.querySelector(".home-showcase-card-poster-bg").naturalWidth})');
   }finally{await b.send('Network.setBlockedURLs',{urls:[]});await reload();}
 });
 await check('marquee',async()=>{
   await show('.home-marquee');
   const read=()=>b.js(ui('.home-marquee textPath')+'.getAttribute("startOffset")');
   const a=await read();await wait(230);const z=await read();
   await b.js(ui('.home-marquee-toggle')+'.click()');await wait(150);
   const p=await read();await wait(220);
   const paused=p===await read();
   await b.js(ui('.home-marquee-toggle')+'.click()');
   return {moving:a!==z,paused};
 });
 await check('About',async()=>{
   const about=(await b.js(readTriggers)).find(t=>t.id==='home-about-reveal');
   const progress=[];
   for(const p of [0,.5,1,.2,0]){await setY(about.start+(about.end-about.start)*p);progress.push((await b.js(readTriggers)).find(t=>t.id===about.id).progress);}
   return {pin:about.pin,progress};
 });
 await check('Showcase',async()=>{
   await show('.home-showcase-marquee-band');
   const expr=ui('.home-showcase-marquee-track')+'.style.transform';const a=await b.js(expr);await wait(220);const z=await b.js(expr);
   const scales=await b.js('[...document.querySelectorAll(".home-showcase-slide")].slice(0,6).map(x=>x.style.transform)');
   await show('[data-showcase-card]');
   const mask=ui('[data-showcase-card] mask path')+'.style.strokeDasharray';
   const before=await b.js(mask);await b.hover(ui('[data-showcase-card]'));await wait(500);
   const after=await b.js(mask);
   const perspective=await b.js('getComputedStyle('+ui('[data-showcase-card]')+').transform');
   await show('.home-showcase-card:has(video)');await wait(550);
   const playing=await b.js('!'+ui('.home-showcase-card video')+'.paused');
   await show('.site-footer');
   return {moving:a!==z,scales,brush:before!==after,perspective,playing,offscreenPaused:await b.js(ui('.home-showcase-card video')+'.paused')};
 });
 await check('Services',async()=>{
   const all=await b.js(readTriggers),service=all.find(t=>t.id==='home-services-path');
   const length=()=>b.js('[...document.querySelectorAll("#home-services svg>path")].slice(0,2).map(p=>p.getTotalLength())');
   const active=()=>b.js('[...document.querySelectorAll("[data-service-badge]")].map(p=>+getComputedStyle(p).opacity)');
   await setY(service.end+40);await wait(320);const end=await active(),desktop=await length();
   await setY(service.start-25);await wait(320);const reverse=await active();
   await b.size(390,844);await wait(420);const mobile=await length();
   const labels=all.map(x=>x.id);
   return {desktop,mobile,end,reverse,labels,unique:new Set(labels).size};
 });
 await check('Execution and FAQ',async()=>{
   await show('.execution-stage');
   const s=ui('.execution-hit-area');
   const current=()=>b.js('[...document.querySelectorAll(".execution-progress span")].findIndex(e=>e.dataset.current==="true")');
   const order=[await current()];
   for(let i=0;i<5;i++){await b.js(s+'.click()');await wait(800);order.push(await current());}
   await show('#home-faq');
   await b.js('document.querySelectorAll(".faq-question")[4].click()');await wait(630);
   return {order,faq:await b.js('[...document.querySelectorAll(".faq-question[aria-expanded=true]")].map(x=>x.id)')};
 });
 await check('Mobile overlay scrolling and reduced motion',async()=>{
   await b.size(390,844);await b.send('Emulation.setTouchEmulationEnabled',{enabled:true});await wait(400);
   await show('.site-footer');
   await b.js(ui('.site-footer [aria-controls=global-contact]')+'.click()');
   await b.until(ui(contact)+'.dataset.phase==="open"');
   const before=await b.js('scrollY');
   await b.send('Input.synthesizeScrollGesture',{x:195,y:650,yDistance:-470,speed:520,gestureSourceType:'touch'});
   const after=await b.js('scrollY');
   const inside=await b.js(ui('.contact-scroll')+'.scrollTop');
   await b.send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});await wait(420);
   const reduced=await b.js(`({modal:document.querySelector('#global-contact').open,lock:document.documentElement.classList.contains('hype-scroll-locked'),heroVideo:!!document.querySelector('.home-hero video'),marqueeControl:!!document.querySelector('.home-marquee-toggle')})`);
   await b.js(ui('.contact-close')+'.click()');await b.until('!'+ui(contact)+'.open');
   await b.send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'no-preference'}]});
   return {before,after,inside,reduced};
 });
 await check('Route lifecycle',async()=>{
   await b.size(1440,900);await b.send('Emulation.setTouchEmulationEnabled',{enabled:false});await wait(500);
   await b.js(ui('.hype-nav-pill[href="/work"]')+'.click()');
   await b.until('location.pathname==="/work"');await wait(300);
   const away=(await b.js(readTriggers)).length;
   await b.js('history.back()');
   await b.until('location.pathname==="/" && !!'+ui('.site-footer'));await wait(520);
   const back=await b.js(readTriggers);return {away,back:back.length,unique:new Set(back.map(x=>x.id)).size};
 });
}finally{await b.save('interactions/regression.json',JSON.stringify(results,null,2));b.ws.close();}

