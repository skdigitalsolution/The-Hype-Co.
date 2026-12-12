import {browser} from './phase14-browser.mjs';const b=await browser('http://localhost:5173/');
try{await b.size(1440,900);console.log(await b.js(`(()=>{const d=document.querySelector('dialog');return ['100%','100vw','100dvw','calc(100% + (100vw - 100%))'].map(w=>{d.style.width=w;return [w,d.getBoundingClientRect().width]});})()`));await b.js('document.querySelector("dialog").style.removeProperty("width")');}finally{b.ws.close();}

