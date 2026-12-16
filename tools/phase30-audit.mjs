import fs from 'node:fs';
import {browser,wait} from './phase213-browser.mjs';
export const routes=['/','/about','/services','/work',...JSON.parse(fs.readFileSync('docs/service-media-and-content/verification/page-configs.json')).map(c=>'/services/'+c.slug)];
const phase=process.env.AUDIT_STAGE||'before',root='docs/phase-30/verification/';
for(const dir of ['before','after','desktop','tablet','mobile','animations','carousels','performance','regressions'])fs.mkdirSync(root+dir,{recursive:true});
const b=await browser('http://127.0.0.1:4181/?audit30');await b.send('Page.bringToFront');await b.send('Runtime.enable');
const rows=[];
for(const route of routes){const name=route==='/'?'home':route.split('/').at(-1);for(const [w,h] of [[1440,900],[768,1024],[390,844]]){await b.size(w,h);await b.send('Page.navigate',{url:'http://127.0.0.1:4181'+route});await wait(300);await b.until('!!document.querySelector("footer")&&!document.querySelector(".hype-preloader")');await wait(400);
const sections=await b.js(`[...document.querySelectorAll('main section')].map(e=>({class:e.className,top:Math.round(e.getBoundingClientRect().top+scrollY),height:Math.round(e.getBoundingClientRect().height)}))`);
for(let y=0;y<await b.js('document.documentElement.scrollHeight');y+=h*.75){await b.js(`scrollTo(0,${y});true`);await wait(100);}await wait(900);await b.js('scrollTo(0,0);true');await wait(300);
const metrics=await b.js(`({width:innerWidth,height:document.documentElement.scrollHeight,overflow:document.documentElement.scrollWidth-innerWidth,headings:[...document.querySelectorAll('h1,h2,h3')].map(e=>{const r=e.getBoundingClientRect();return {text:e.textContent,class:e.className,x:r.x,width:r.width,scroll:e.scrollWidth,client:e.clientWidth,font:getComputedStyle(e).fontSize}}),outside:[...document.querySelectorAll('main p,main h1,main h2,main button')].filter(e=>{const r=e.getBoundingClientRect();return r.width&& (r.left < -2||r.right>innerWidth+2)}).map(e=>({text:e.textContent?.slice(0,100),class:e.className,x:e.getBoundingClientRect().x,width:e.getBoundingClientRect().width})),broken:[...document.images].filter(e=>e.complete&&e.currentSrc&&!e.naturalWidth).map(e=>e.currentSrc)})`);
await b.send('Emulation.setDeviceMetricsOverride',{width:w,height:h,deviceScaleFactor:1,mobile:w<768});const capture=await b.send('Page.captureScreenshot',{format:'png',captureBeyondViewport:true,clip:{x:0,y:0,width:w,height:Math.min(metrics.height,30000),scale:1}});fs.writeFileSync(root+phase+`/${name}-${w}.png`,Buffer.from(capture.data,'base64'));rows.push({route,w,h,sections,...metrics});console.log(phase,name,w,metrics.height,metrics.outside.length);
}}
fs.writeFileSync(root+`regressions/${phase}-audit.json`,JSON.stringify(rows,null,2));b.ws.close();
