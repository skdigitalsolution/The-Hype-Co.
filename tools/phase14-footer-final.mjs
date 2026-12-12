import assert from 'node:assert/strict';
import {browser,wait} from './phase14-browser.mjs';
const b=await browser('http://localhost:4173/');
try{
 await b.send('Page.bringToFront');
 const origin=await b.js('performance.timeOrigin');await b.send('Page.reload');
 await b.until('performance.timeOrigin!=='+origin+' && !!document.querySelector(".site-footer") && !document.querySelector(".hype-preloader")');
 const results=[];
 for(const [w,h] of [[1920,1080],[1440,900],[1280,800],[1024,768],[992,800],[768,1024],[767,844],[430,932],[390,844],[375,812],[320,568],[568,320]]){
   await b.size(w,h);await wait(650);
   const geometry=await b.js(`(()=>{const f=document.querySelector('.site-footer'),e=f.querySelector('.site-footer-email'),h=f.querySelector('h2');return {height:f.clientHeight,width:f.clientWidth,scroll:f.scrollWidth,headingFont:getComputedStyle(h).fontSize,email:[e.clientWidth,e.scrollWidth,e.clientHeight],doc:[document.documentElement.clientWidth,document.documentElement.scrollWidth]};})()`);
   assert.equal(geometry.doc[0],geometry.doc[1]);assert.equal(geometry.width,geometry.scroll);assert.equal(geometry.email[0],geometry.email[1]);
   if([1920,1440,768,390,375].includes(w)){
     await b.js('document.activeElement?.blur();document.querySelector(".site-footer").scrollIntoView({block:"end",behavior:"instant"})');await wait(400);
     const group=w>=992?'desktop':w>=768?'tablet':'mobile';
     await b.snap(group+'/'+w+'x'+h+'-footer');
   }
   results.push({w,h,...geometry});
 }
 await b.save('interactions/footer-geometry.json',JSON.stringify(results,null,2));
 console.log('footer',results.map(x=>[x.w,x.height]));
}finally{b.ws.close();}
