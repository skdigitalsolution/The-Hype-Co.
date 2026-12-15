import fs from 'node:fs';import {browser,wait} from './phase14-browser.mjs';
const root='docs/phase-21-content-integration/verification/design-lock/';fs.mkdirSync(root,{recursive:true});
const b=await browser('http://127.0.0.1:4179/?designlock');await b.send('Page.bringToFront');
const results=[];
for(const [w,h] of [[1440,900],[390,844],[320,568]]){await b.size(w,h);await b.send('Page.reload');await wait(2600);results.push(await b.js(`({width:innerWidth,scrollWidth:document.documentElement.scrollWidth,headingColor:getComputedStyle(document.querySelector('.home-hero-heading')).color,videoCount:document.querySelectorAll('.home-hero video').length,mediaPosition:getComputedStyle(document.querySelector('.home-hero-media')).position,heroChildren:[...document.querySelector('.home-hero').children].map(e=>e.className),h1:document.querySelectorAll('h1').length})`));fs.writeFileSync(root+w+'.png',Buffer.from((await b.send('Page.captureScreenshot',{format:'png'})).data,'base64'));}
fs.writeFileSync(root+'results.json',JSON.stringify(results,null,2));console.log(results);b.ws.close();
