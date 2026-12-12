import {browser,wait} from './phase14-browser.mjs';

const b=await browser('http://localhost:4173/');
const footer='document.querySelector(".site-footer")';
const cta='document.querySelector(".site-footer [aria-controls=global-contact]")';
const dialog='document.querySelector("#global-contact")';
const scroll='document.querySelector(".contact-scroll")';
const details={};
try{
 await b.send('Page.bringToFront');await b.size(1440,900);
 await b.until('!!'+footer+'&&!document.querySelector(".hype-preloader")');
 await b.js(footer+'.scrollIntoView({block:"end",behavior:"instant"})');await wait(350);
 await b.js('window.scrollBy({top:-560,behavior:"instant"})');await wait(450);
 await b.snap('desktop/1440x900-faq-to-footer');
 await b.js(cta+'.scrollIntoView({block:"center",behavior:"instant"})');await wait(350);
 await b.hover(cta);await wait(490);await b.snap('desktop/1440x900-footer-hover');
 await b.tap(cta);await b.until(dialog+'.dataset.phase==="open"');
 await b.hover('document.querySelector(".contact-close")');await wait(180);await b.snap('desktop/1440x900-close-hover');
 await b.js('document.querySelector(".contact-close").click()');await b.until('!'+dialog+'.open');

 await b.size(390,844);await b.send('Emulation.setTouchEmulationEnabled',{enabled:true});
 await b.js(cta+'.scrollIntoView({block:"center",behavior:"instant"})');await wait(520);
 await b.tap(cta,true);await b.until(dialog+'.dataset.phase==="open"');
 const page=await b.js('scrollY');
 const x=379;
 await b.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y:749}]});
 for(let y=719;y>=349;y-=22){
   await b.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x,y}]});await wait(18);
 }
 await b.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await wait(380);
 const touch=await b.js(scroll+'.scrollTop');
 details.touch={inside:touch,background:[page,await b.js('scrollY')]};
 if(touch===0){
   await b.send('Input.dispatchMouseEvent',{type:'mouseWheel',x:355,y:680,deltaX:0,deltaY:450});await wait(300);
   details.wheel=await b.js(scroll+'.scrollTop');
 }
 await b.js('document.querySelector(".contact-submit").focus()');await wait(150);
 await b.snap('forms/390x844-scroll-bottom');
 await b.js('document.querySelector(".contact-close").click()');await b.until('!'+dialog+'.open');
 console.log(JSON.stringify(details));
}finally{await b.save('interactions/internal-scroll.json',JSON.stringify(details,null,2));b.ws.close();}
