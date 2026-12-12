import {browser,wait} from './phase14-browser.mjs';
const b=await browser('http://localhost:5173/');
try{
await b.send('Page.bringToFront');await b.size(1440,900);
const get=`(()=>{const h=document.documentElement,d=document.body,f=document.querySelector('.hype-header'),m=document.querySelector('main');return [innerWidth,h.clientWidth,d.clientWidth,m?.clientWidth,f?.getBoundingClientRect().width,getComputedStyle(h).scrollbarGutter,h.className,scrollY];})()`;
console.log('now',await b.js(get));
if(await b.js('document.querySelector("dialog").open')){await b.js('document.querySelector(".contact-close").click()');await wait(650);}
console.log('before',await b.js(get));
await b.js('document.querySelector(".hype-header-desktop-grid [aria-controls=global-contact]").click()');await wait(850);
console.log('open',await b.js(get));
await b.snap('desktop/debug-modal');
}finally{b.ws.close();}
