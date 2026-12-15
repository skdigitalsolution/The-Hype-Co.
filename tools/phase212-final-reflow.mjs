import fs from 'node:fs';
import {browser,wait} from './phase14-browser.mjs';
const b=await browser('http://127.0.0.1:4179/');const {js,send}=b;
const root='docs/phase-21-content-integration/verification/regressions/';
const nav=async p=>{await js(`history.pushState({},'',${JSON.stringify(p)});dispatchEvent(new PopStateEvent('popstate'));true`);await wait(600)};
const click=async s=>js('document.querySelector('+JSON.stringify(s)+').click();true');
await b.size(1440,900);await send('Page.navigate',{url:'http://127.0.0.1:4179/services/events-live-experiences'});await wait(1100);
await click('.sdetail-contact button');await wait(650);
await js(`(()=>{const e=document.querySelector('#contact-name');e.value='Local QA draft';e.dispatchEvent(new Event('input',{bubbles:true}));return true})()`);
await click('.contact-close');await wait(650);await nav('/services/experiential-marketing-brand-activations');await click('.sdetail-contact button');await wait(650);
let result={draftConflict:await js('({name:document.querySelector("#contact-name").value,service:document.querySelector("#contact-service").value,conflict:!!document.querySelector(".contact-preselect-banner")})')};
await click('.contact-preselect-actions button');await wait(100);result.afterSwitch=await js('({name:document.querySelector("#contact-name").value,service:document.querySelector("#contact-service").value})');
await click('.contact-close');await wait(650);
result.finalReflow=[];
for(const [w,h] of [[1920,1080],[1440,900],[1280,800],[1024,768],[992,800],[991,800],[768,1024],[767,844],[480,844],[479,844],[430,932],[390,844],[375,812],[320,568],[568,320]]){
 await b.size(w,h);await nav('/');await js('document.querySelector(".home-about").scrollIntoView()');await wait(200);result.finalReflow.push(await js('({width:innerWidth,scrollWidth:document.documentElement.scrollWidth,linkFont:getComputedStyle(document.querySelector(".home-about-editorial>a")).fontSize})'));
}
fs.writeFileSync(root+'draft-and-final-reflow.json',JSON.stringify(result,null,2));b.ws.close();
