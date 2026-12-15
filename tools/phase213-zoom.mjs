import fs from 'node:fs';
import {browser,wait} from './phase213-browser.mjs';
const settings=await browser('chrome://settings/appearance');
const site=await browser('http://localhost:4179/');
const query=`(function find(root){const direct=root.querySelector('#zoomLevel');if(direct)return direct;for(const el of root.querySelectorAll('*')){if(el.shadowRoot){const hit=find(el.shadowRoot);if(hit)return hit;}}})(document)`;
await settings.until('!!'+query);
await site.send('Emulation.clearDeviceMetricsOverride');
const results=[];
const setZoom=z=>settings.js(`(()=>{const field=${query};const opt=[...field.options].find(x=>parseFloat(x.value)===${z});field.value=opt.value;field.dispatchEvent(new Event('change',{bubbles:true,composed:true}));return opt.textContent.trim();})()`);
try{
for(const p of ['/','/about','/services','/services/events-live-experiences','/services/exhibitions-trade-shows-conferences','/services/experiential-marketing-brand-activations']){
 await site.send('Page.navigate',{url:'http://localhost:4179'+p});await wait(1200);
 for(const zoom of [1,1.25,1.5,2]){const label=await setZoom(zoom);await wait(400);results.push({path:p,target:zoom,label,...await site.js('({dpr:devicePixelRatio,innerWidth,outerWidth,visualScale:visualViewport.scale,scrollWidth:document.documentElement.scrollWidth,clientWidth:document.documentElement.clientWidth})')});}
}
}finally{await setZoom(1);fs.writeFileSync('docs/phase-21-animation-fixes/verification/regressions/native-zoom.json',JSON.stringify({method:'Chrome settings native default page zoom; device metrics cleared. Success requires DPR ratio and CSS width change, never selected label alone.',results},null,2));settings.ws.close();site.ws.close();}
