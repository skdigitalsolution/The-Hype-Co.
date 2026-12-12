import {browser,wait} from './phase14-browser.mjs';
const b=await browser('https://two26.studio/');
const rows=[];
const footer='document.querySelector("footer")';
const cta='document.querySelector("footer .cta-btn")';
const details=`(sels)=>Object.fromEntries(sels.map(sel=>{const e=document.querySelector(sel);if(!e)return [sel,null];const r=e.getBoundingClientRect(),s=getComputedStyle(e);return [sel,{width:r.width,height:r.height,x:r.x,y:r.y,bg:s.backgroundColor,color:s.color,font:s.fontSize,line:s.lineHeight,overflow:s.overflow,position:s.position,transform:s.transform,clip:s.clipPath}]}))`;
try{
 await b.send('Page.bringToFront');
 for(const [w,h] of [[1920,1080],[1440,900],[768,1024],[390,844],[375,812]]){
  await b.size(w,h);await b.send('Emulation.setTouchEmulationEnabled',{enabled:w<768});
  await b.until('!!'+footer);await wait(450);
  await b.js(footer+'.scrollIntoView({block:"end",behavior:"instant"})');await wait(550);
  if(w===1920){await b.js('window.scrollBy(0,-650)');await wait(400);await b.snap('reference/footer-entry');await b.js(footer+'.scrollIntoView({block:"end",behavior:"instant"})');await wait(450);}
  await b.snap('reference/'+w+'x'+h+'-footer');
  const foot=await b.js('('+details+')(["footer","footer h2","footer .cta-btn"])');
  await b.js(cta+'.scrollIntoView({block:"center",behavior:"instant"})');await wait(350);
  if(w>=768){await b.hover(cta);await wait(450);await b.snap('reference/'+w+'x'+h+'-footer-hover');}
  const trace=`window.phase14Trace=[];const t=performance.now();(function draw(now){const a=document.querySelector('.contact-page');const s=getComputedStyle(a);window.phase14Trace.push([now-t,a.getBoundingClientRect().y,s.display,s.transform,s.clipPath,s.opacity,getComputedStyle(a.querySelector('.contact-heading-char')).transform]);if(now-t<1000)requestAnimationFrame(draw)})(t);true`;
  await b.js(trace.replace('const t=','{const t=')+'}');
  await b.tap(cta,w<768);
  if(w===1440||w===390){await wait(130);await b.snap('reference/'+w+'x'+h+'-opening');}
  await b.until('document.querySelector(".contact-page").offsetHeight>0');await wait(1000);
  const opening=await b.js('window.phase14Trace');
  await b.snap('reference/'+w+'x'+h+'-modal');
  const modal=await b.js('('+details+')([".contact-page",".contact-heading",".contact-left",".contact-right",".close-btn","body","html"])');
  const form=await b.js('document.querySelectorAll(".contact-page form").length');
  const close='document.querySelector(".contact-page .close-btn")';
  if(w===1440){await b.hover(close);await wait(350);await b.snap('reference/1440x900-close-hover');}
  await b.js(trace.replace('const t=','{const t=')+'}');await b.tap(close,w<768);
  if(w===1440){await wait(130);await b.snap('reference/1440x900-closing');}
  await b.until('document.querySelector(".contact-page").offsetHeight===0');await wait(520);
  const closing=await b.js('window.phase14Trace');
  rows.push({w,h,foot,modal,form,opening,closing});
  await b.save('reference/measurements.json',JSON.stringify(rows,null,2));
  console.log(w,JSON.stringify({foot,modal,form}));
 }
}finally{b.ws.close();}


