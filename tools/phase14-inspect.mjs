import {browser} from './phase14-browser.mjs';
const b=await browser('https://two26.studio/');
try{console.log(await b.js(`[...document.querySelectorAll('[class*="cta"], [class*="close"]')].filter(e=>e.children.length).slice(0,35).map(e=>[e.localName,e.className,e.innerText?.slice(0,35)])`));console.log(await b.js(`[...document.querySelectorAll('footer,footer h2')].map(e=>[e.className,e.offsetHeight,e.offsetWidth])`));}finally{b.ws.close();}
