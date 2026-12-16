import fs from 'node:fs';import crypto from 'node:crypto';import{browser,wait}from'./phase213-browser.mjs';
const root='docs/phase-26/verification/';for(const d of['desktop','tablet','mobile','animations','comparisons','performance','regressions'])fs.mkdirSync(root+d,{recursive:true});
const paths=['src/pages/service-detail/pr-media-engagement/content.ts','src/pages/service-detail/pr-media-engagement/PrMediaPage.tsx','src/config/routes.ts','src/components/layout/Preloader/Preloader.tsx','src/components/contact/ContactModal.tsx','src/pages/service-detail/digital-integrated-communication/content.ts','src/pages/service-detail/digital-integrated-communication/DigitalVisualPage.tsx'];
fs.writeFileSync(root+'regressions/source-before.json',JSON.stringify(paths.map(path=>({path,sha256:crypto.createHash('sha256').update(fs.readFileSync(path)).digest('hex')})),null,2));
fs.copyFileSync(paths[0],root+'regressions/original-pr-content.txt');
const b=await browser('http://127.0.0.1:4181/services/pr-media-engagement?before26');await b.send('Page.bringToFront');await wait(300);await b.until('!!document.querySelector("footer")&&!document.querySelector(".hype-preloader")');
for(const [w,h]of[[1440,900],[390,844]]){await b.size(w,h);await b.js('scrollTo(0,0);true');await wait(800);fs.writeFileSync(root+`comparisons/before-${w}.png`,Buffer.from((await b.send('Page.captureScreenshot',{format:'png'})).data,'base64'));}
b.ws.close();
