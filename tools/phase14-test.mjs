import assert from 'node:assert/strict';
import {browser,wait} from './phase14-browser.mjs';

const desktop='document.querySelector(".hype-header-desktop-grid [aria-controls=global-contact]")';
const mobile='document.querySelector("#mobile-navigation-drawer [aria-controls=global-contact]")';
const toggle='document.querySelector(".hype-mobile-toggle")';
const footer='document.querySelector(".site-footer [aria-controls=global-contact]")';
const close='document.querySelector(".contact-close")';
const faq='document.querySelector(".faq-contact [aria-controls=global-contact]")';
const d='document.querySelector("#global-contact")';
const scroll='document.querySelector(".contact-scroll")';
const lock='document.documentElement.classList.contains("hype-scroll-locked")';
const positions=[[1920,1080],[1440,900],[1280,800],[1024,768],[992,800],[768,1024],[767,844],[430,932],[390,844],[375,812],[320,568],[568,320]];
const comparisons=new Set([1920,1440,768,390,375]);
const results={};
const targets=process.argv.slice(2).length?process.argv.slice(2):['5173','4173'];

for(const port of targets){
 const url='http://localhost:'+port+'/';
 const b=await browser(url);
 const row=results[port]={sizes:[],cycles:[],verification:{}};
 const reduce=value=>b.send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value}]});
 const touch=enabled=>b.send('Emulation.setTouchEmulationEnabled',{enabled});
 const level=(expr,block='center')=>b.js(expr+'.scrollIntoView({block:'+JSON.stringify(block)+',behavior:"instant"})');
 const pressed=async(key,k,code=key,modifiers=0)=>{
   await b.send('Input.dispatchKeyEvent',{type:'keyDown',key,code,windowsVirtualKeyCode:k,modifiers});
   await b.send('Input.dispatchKeyEvent',{type:'keyUp',key,code,windowsVirtualKeyCode:k,modifiers});
 };
 const open=()=>b.until(d+'.dataset.phase==="open"');
 const closed=()=>b.until('!'+d+'.open && !'+lock);
 const click=expr=>b.js(expr+'.click()');
 const modalBox=()=>b.js(`(()=>{const d=${d},s=${scroll},f=d.querySelector('form'),h=d.querySelector('h2');return {modal:[d.clientWidth,d.clientHeight],scroll:[s.clientWidth,s.scrollWidth,s.clientHeight,s.scrollHeight],form:[f.clientWidth,f.scrollWidth],heading:[h.clientWidth,h.scrollWidth],close:d.querySelector('.contact-close').getBoundingClientRect().toJSON()};})()`);
 const state=()=>b.js(`({y:scrollY,w:document.querySelector("main").clientWidth,lock:${lock},dialog:${d}.open,count:document.querySelectorAll("dialog[open]").length,focus:document.activeElement.className})`);
 try{
   await b.send('Page.bringToFront');await b.send('Emulation.setFocusEmulationEnabled',{enabled:true});
   await b.send('Network.enable');await b.send('Runtime.enable');
   await b.send('Page.addScriptToEvaluateOnNewDocument',{source:`window.phase14Performance={long:[]};new PerformanceObserver(o=>window.phase14Performance.long.push(...o.getEntries().map(e=>[e.startTime,e.duration]))).observe({type:'longtask',buffered:true});`});
   await b.size(1440,900);await touch(false);
   await b.until('location.href==='+JSON.stringify(url)+' && !!document.querySelector(".site-footer")');
   const origin=await b.js('performance.timeOrigin');
   await b.send('Page.reload');
   await b.until('performance.timeOrigin!=='+origin+' && !!document.querySelector(".site-footer") && !document.querySelector(".hype-preloader")');
   await b.js('document.fonts.ready.then(()=>true)');await wait(500);
   row.initialRequests=b.events.filter(e=>e.method==='Network.requestWillBeSent').length;
   row.firstReady=true;

   // Use reduced motion to collect stable geometry without adding transition delay at every size.
   await reduce('reduce');await wait(200);
   for(const [w,h] of positions){
     await b.size(w,h);await wait(560);
     const foot=await b.js(`(()=>{const f=document.querySelector('.site-footer');return {section:[f.clientWidth,f.scrollWidth,f.offsetHeight],doc:[document.documentElement.clientWidth,document.documentElement.scrollWidth],previous:f.previousElementSibling.id,brand:f.querySelector('.site-footer-brand').offsetHeight};})()`);
     assert.equal(foot.doc[0],foot.doc[1]);
     assert.ok(foot.section[1]<=foot.section[0]+1);
     assert.equal(foot.previous,'home-faq');
     if(port==='4173'&&comparisons.has(w)){
       await level('document.querySelector(".site-footer")','end');await wait(260);
       const group=w>=992?'desktop':w>=768?'tablet':'mobile';
       await b.snap(group+'/'+w+'x'+h+'-footer');
     }
     if(!(port==='4173'&&comparisons.has(w))){await b.js('window.scrollTo({top:0,behavior:"instant"})');await wait(290);}
     const before=await state();
     await click(footer);await open();
     const geometry=await modalBox();
     assert.equal(geometry.scroll[0],geometry.scroll[1]);
     assert.equal(geometry.form[0],geometry.form[1]);
     assert.ok(geometry.heading[1]<=geometry.heading[0]+1);
     assert.ok(geometry.close.y>=0&&geometry.close.bottom<=h);
     assert.ok((await state()).lock);
     if(port==='4173'&&comparisons.has(w)){
       const group=w>=992?'desktop':w>=768?'tablet':'mobile';
       await b.snap(group+'/'+w+'x'+h+'-modal');
     }
     await click(close);await closed();
     const after=await state();
     assert.equal(after.w,before.w);
     assert.ok(Math.abs(after.y-before.y)<=1, JSON.stringify({w,h,before,after}));
     row.sizes.push({w,h,foot,geometry});
   }
   await reduce('no-preference');await wait(300);

   for(const [w,h] of [[1440,900],[390,844]]){
     await b.size(w,h);await touch(w<768);await wait(450);
     const source=w<768?footer:desktop;
     if(w<768){await level(footer);await wait(350);}
     const began=await b.js('performance.now()');
     const durations=[];
     for(let i=0;i<(process.env.PHASE14_FAST?2:20);i++){
       const before=await state();
       const stamp=performance.now();
       await b.tap(source,w<768);await open();
       const shown=await state();
       assert.deepEqual([shown.lock,shown.count],[true,1]);
       assert.ok(Math.abs(shown.y-before.y)<=1);
       assert.equal(shown.w,before.w);
       if(i%2===0)await pressed('Escape',27);
       else await b.tap(close,w<768);
       await closed();
       const after=await state();
       assert.ok(Math.abs(after.y-before.y)<=1, JSON.stringify({w,h,before,after}));
       assert.equal(await b.js('document.activeElement==='+source),true);
       durations.push(performance.now()-stamp);
     }
     row.cycles.push({w,h,n:durations.length,maxMs:Math.max(...durations),began,ended:await b.js('performance.now()')});
     await b.save('interactions/browser-'+port+'.json',JSON.stringify(row,null,2));
   }

   // Mobile menu handoff retains the lock and restores focus to the visible toggle.
   await b.tap(toggle,true);await b.until(toggle+'.getAttribute("aria-expanded")==="true"');await wait(550);
   await b.js(`window.phase14LockDrops=0;window.lockObserver=new MutationObserver(()=>{if(!document.documentElement.classList.contains('hype-scroll-locked'))window.phase14LockDrops++});window.lockObserver.observe(document.documentElement,{attributes:true,attributeFilter:['class']});true`);
   await b.tap(mobile,true);await open();
   assert.equal(await b.js(toggle+'.getAttribute("aria-expanded")'),'false');
   assert.equal(await b.js('window.lockObserver.disconnect();window.phase14LockDrops'),0);
   if(port==='4173')await b.snap('mobile/390x844-drawer-handoff');
   await b.tap(close,true);await closed();
   assert.equal(await b.js('document.activeElement==='+toggle),true);
   row.verification.mobileHandoff=true;

   await b.size(1440,900);await touch(false);await wait(450);
   await click(desktop);await wait(150);
   await pressed('Escape',27);await wait(120);
   assert.equal(await b.js(d+'.dataset.phase'),'closing');
   await click(desktop);await open();
   assert.equal(await b.js(d+'.dataset.phase'),'open');
   const nativeInert=await b.js(desktop+'.focus();document.activeElement!=='+desktop);
   assert.ok(nativeInert);
   await pressed('Tab',9,'Tab',8);
   assert.equal(await b.js('document.activeElement.matches(".contact-submit")'),true);
   await pressed('Tab',9);
   assert.equal(await b.js('document.activeElement.matches(".contact-close:focus-visible")'),true);
   if(port==='4173')await b.snap('accessibility/1440x900-focus');
   row.verification.interruptionAndFocus=true;

   await click('document.querySelector(".contact-submit")');
   await b.until('document.activeElement.id==="contact-name"');
   assert.equal(await b.js('document.querySelectorAll(".contact-form [aria-invalid=true]").length'),4);
   assert.equal(await b.js('document.getElementById("contact-name-error").textContent'),'Enter your full name.');
   if(port==='4173')await b.snap('forms/1440x900-required');
   const values={name:' '+"Ana María O’Connor 王 "+'A'.repeat(68)+' ',email:'not-an-email',phone:'abc',service:'SRV-02',brief:'Layout & production? '+('#'.repeat(1000))};
   const fill=payload=>b.js(`Object.entries(${JSON.stringify(payload)}).forEach(([name,value])=>{const field=document.getElementById('contact-'+name);Object.getOwnPropertyDescriptor(Object.getPrototypeOf(field),'value').set.call(field,value);field.dispatchEvent(new Event('input',{bubbles:true}));field.dispatchEvent(new Event('change',{bubbles:true}));});true`);
   await fill(values);await click('document.querySelector(".contact-submit")');
   await b.until('document.activeElement.id==="contact-email"');
   assert.equal(await b.js('document.querySelectorAll(".contact-form [aria-invalid=true]").length'),2);
   await fill({email:'ana+events@example.test',phone:'+44 (20) 7123-4567'});
   await click('document.querySelector(".contact-submit")');
   await b.until('!!document.querySelector(".contact-draft a")');
   const parse=await b.js(`(()=>{const href=document.querySelector('.contact-draft a').getAttribute('href');const q=new URLSearchParams(href.split('?')[1]);return {prefix:href.slice(0,href.indexOf('?')),subject:q.get('subject'),body:q.get('body'),encoded:href.includes('%26')&&href.includes('%2B')&&href.includes('%0D%0A')};})()`);
   assert.match(parse.prefix,/^mailto:connectjavedkshaikh@gmail\.com$/);
   assert.ok(parse.encoded);
   assert.ok(parse.subject.includes('THE HYPE CO.'));
   assert.ok(parse.body.includes('Ana María O’Connor 王')&&parse.body.includes('ana+events@example.test')&&parse.body.includes('+44 (20) 7123-4567')&&parse.body.includes('Exhibitions, Trade Shows & Conferences')&&parse.body.includes('Layout & production?'));
   await b.js(`Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async text=>{window.testClipboard=text}}});true`);
   await click('document.querySelector(".contact-draft button")');
   await b.until('document.querySelector(".contact-form").textContent.includes("Enquiry copied.")');
   assert.ok(await b.js('window.testClipboard.includes("ana+events@example.test")'));
   if(port==='4173')await b.snap('forms/1440x900-draft');
   await click(close);await closed();
   await click(desktop);await open();
   assert.equal(await b.js('document.getElementById("contact-email").value'),'ana+events@example.test');
   assert.ok(await b.js('!!document.querySelector(".contact-draft a")'));
   await fill({phone:'',service:'other'});
   assert.equal(await b.js('!!document.querySelector(".contact-draft a")'),false);
   await click('document.querySelector(".contact-submit")');
   await b.until('!!document.querySelector(".contact-draft a")');
   assert.ok(await b.js('decodeURIComponent(document.querySelector(".contact-draft a").getAttribute("href")).includes("Other / Not Sure")&&!decodeURIComponent(document.querySelector(".contact-draft a").getAttribute("href")).includes("Phone:")'));
   row.verification.form={empty:true,invalidEmailAndPhone:true,internationalPhone:true,required:true,other:true,optionalPhone:true,encoding:true,copyMock:true,retention:true};
   await b.size(390,844);await touch(true);await wait(350);
   await b.js(scroll+'.scrollTo(0,9999)');
   assert.ok(await b.js(scroll+'.scrollTop>0'));
   assert.equal(await b.js('document.elementFromPoint(...(()=>{const r=document.querySelector(".contact-close").getBoundingClientRect();return [r.x+20,r.y+15]})()).closest(".contact-close")!==null'),true);
   const beforeReduced=await state();
   await reduce('reduce');await wait(350);await open();
   assert.ok((await state()).lock);
   await reduce('no-preference');await wait(850);await open();
   assert.ok((await state()).lock);
   row.preferenceScroll = [beforeReduced.y,(await state()).y];
   const beforeClose=await state();
   await click(close);await closed();
   assert.ok(Math.abs((await state()).y-beforeClose.y)<=1);
   row.verification.resizeScrollAndPreference=true;

   await b.size(1440,900);await touch(false);await wait(450);
   await click('document.querySelectorAll(".faq-question")[7]');await wait(550);
   await click(faq);await open();
   await click(close);await closed();
   assert.equal(await b.js('document.activeElement==='+faq),true);
   row.performance=await b.js('window.phase14Performance');
   await click('document.querySelector(".site-footer a[href=\\"/work\\"]")');
   await b.until('location.pathname==="/work" && !document.querySelector(".site-footer")');
   await click(desktop);await open();
   await b.js('history.back()');
   await b.until('location.pathname==="/" && !'+d+'.open && !'+lock);
   await b.js('history.forward()');
   await b.until('location.pathname==="/work" && !'+d+'.open && !'+lock);
   await click(desktop);await open();
   await b.send('Page.reload');
   await b.until('location.pathname==="/work" && !!'+d+' && !'+d+'.open && !'+lock);
   await b.until('!document.querySelector(".hype-preloader")');
   row.verification.faqRouteAndReload=true;

   row.performance ??=await b.js('window.phase14Performance');
   row.console=b.events.filter(e=>e.method==='Runtime.exceptionThrown'||['error','warning'].includes(e.params?.type)).map(e=>e.params.args?.map(a=>a.value??a.description)??e.params.exceptionDetails?.text);
   row.network=b.events.filter(e=>e.method==='Network.responseReceived'&&e.params.response.status>=400||e.method==='Network.loadingFailed'&&!e.params.canceled).map(e=>e.params.response?.url??e.params.errorText);
   console.log(port,JSON.stringify({sizes:row.sizes.length,cycles:row.cycles,verification:row.verification,initialRequests:row.initialRequests,console:row.console,network:row.network}));
 }finally{await b.save('interactions/browser-'+port+'.json',JSON.stringify(row,null,2));b.ws.close();}
}






