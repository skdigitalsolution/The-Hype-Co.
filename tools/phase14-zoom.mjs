import assert from 'node:assert/strict';
import {browser,wait} from './phase14-browser.mjs';

const settings=await browser('chrome://settings/appearance');
const site=await browser('http://localhost:4173/');
const query=`(function find(root){const direct=root.querySelector('#zoomLevel');if(direct)return direct;for(const el of root.querySelectorAll('*')){if(el.shadowRoot){const hit=find(el.shadowRoot);if(hit)return hit;}}})(document)`;
const results=[];
const setZoom=z=>settings.js(`(()=>{const field=${query};const opt=[...field.options].find(x=>parseFloat(x.value)===${z});field.value=opt.value;field.dispatchEvent(new Event('change',{bubbles:true,composed:true}));return opt.textContent.trim();})()`);
try{
 await settings.until('!!'+query);
 await site.send('Emulation.clearDeviceMetricsOverride');await site.send('Emulation.setTouchEmulationEnabled',{enabled:false});await site.send('Page.bringToFront');
 await site.until('!!document.querySelector(".site-footer")&&!document.querySelector(".hype-preloader")');
 for(const zoom of [1,1.25,1.5,2]){
   const selected=await setZoom(zoom);await site.until('Math.abs(devicePixelRatio-'+zoom+')<0.04');
   await site.js('document.querySelector(".site-footer").scrollIntoView({block:"end",behavior:"instant"})');await wait(220);
   const foot=await site.js(`({doc:document.documentElement.scrollWidth,width:document.documentElement.clientWidth,footer:document.querySelector('.site-footer').scrollWidth})`);
   assert.equal(foot.doc,foot.width);
   await site.js('document.querySelector(".site-footer [aria-controls=global-contact]").click()');
   await site.until('document.querySelector("#global-contact").dataset.phase==="open"');
   const snapshot=await site.js(`(()=>{const d=document.querySelector('#global-contact'),s=d.querySelector('.contact-scroll'),a=d.querySelector('.contact-submit'),c=d.querySelector('.contact-close');a.focus();const r=a.getBoundingClientRect(),k=c.getBoundingClientRect();return {dpr:devicePixelRatio,visualViewport:visualViewport.scale,modal:[s.clientWidth,s.scrollWidth],scroll:[s.clientHeight,s.scrollHeight,s.scrollTop],actionVisible:r.bottom<=s.clientHeight+1,closeVisible:k.top>=0&&k.bottom<=s.clientHeight};})()`);
   assert.equal(snapshot.modal[0],snapshot.modal[1]);assert.equal(snapshot.actionVisible,true);assert.equal(snapshot.closeVisible,true);
   await site.snap('accessibility/native-zoom-'+Math.round(zoom*100));
   await site.js('document.querySelector(".contact-close").click()');
   await site.until('!document.querySelector("#global-contact").open');
   results.push({zoom,selected,foot,...snapshot});console.log(selected,JSON.stringify(snapshot));
 }
 await setZoom(1);
 await site.size(320,568);await wait(220);
 const enlarged=await site.js(`(()=>{document.documentElement.style.fontSize='32px';document.querySelector('.site-footer [aria-controls=global-contact]').click();return true;})()`);
 await site.until('document.querySelector("#global-contact").dataset.phase==="open"');
 const extra=await site.js(`(()=>{const s=document.querySelector('.contact-scroll'),a=document.querySelector('.contact-submit');a.focus();const r=a.getBoundingClientRect();return {enabled:${enlarged},modal:[s.clientWidth,s.scrollWidth],actionVisible:r.bottom<=s.clientHeight+1&&r.top>=0};})()`);
 assert.equal(extra.modal[0],extra.modal[1]);assert.ok(extra.actionVisible);
 await site.snap('accessibility/320x568-enlarged');
 results.push({enlarged:extra});console.log('enlarged',JSON.stringify(extra));
 await site.js('document.documentElement.style.removeProperty("font-size");document.querySelector(".contact-close").click()');
 await site.until('!document.querySelector("#global-contact").open');
}finally{
 await setZoom(1).catch(()=>{});
 await site.save('accessibility/native-zoom.json',JSON.stringify(results,null,2));
 settings.ws.close();site.ws.close();
}
