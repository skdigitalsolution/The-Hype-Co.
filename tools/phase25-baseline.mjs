import fs from 'node:fs';
import { browser, wait } from './phase213-browser.mjs';
const b = await browser('http://127.0.0.1:4179/services/digital-integrated-communication');
for (const [w,h] of [[1440,900],[390,844]]) {
  await b.size(w,h); await b.send('Page.reload');
  await b.until('!!document.querySelector(".sdetail-page")&&!document.querySelector(".hype-preloader")');
  await wait(1200);
  fs.writeFileSync(`docs/phase-25/verification/comparisons/before-${w}.png`, Buffer.from((await b.send('Page.captureScreenshot',{format:'png'})).data,'base64'));
}
b.ws.close();
