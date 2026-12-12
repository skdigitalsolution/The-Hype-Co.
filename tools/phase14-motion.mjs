import {browser,wait} from './phase14-browser.mjs';
const local=process.argv.includes('local');
const b=await browser(local?'http://localhost:4173/':'https://two26.studio/');
const name=local?'implementation':'reference';
const cta=local?'document.querySelector(".site-footer [aria-controls=global-contact]")':'document.querySelector("footer .cta-btn")';
const close=local?'document.querySelector(".contact-close")':'document.querySelector(".contact-page .close-btn")';
try{
 await b.send('Page.bringToFront');
 await b.until('!!'+cta);await wait(900);
 for(const [w,h] of [[1440,900],[390,844]]){
   await b.size(w,h);await b.send('Emulation.setTouchEmulationEnabled',{enabled:w<768});
   await b.js(cta+'.scrollIntoView({block:"center",behavior:"instant"})');await wait(550);
   const frames=[];
   let cursor=b.events.length;
   const ack=setInterval(()=>{
     for(;cursor<b.events.length;cursor++){
       const e=b.events[cursor];
       if(e.method!=='Page.screencastFrame')continue;
       frames.push([e.params.data,e.params.metadata.timestamp]);
       void b.send('Page.screencastFrameAck',{sessionId:e.params.sessionId}).catch(()=>{});
     }
   },12);
   try{
     await b.send('Page.startScreencast',{format:'jpeg',quality:76,maxWidth:940,maxHeight:900,everyNthFrame:1});
     await wait(250);await b.tap(cta,w<768);
     await wait(1300);await b.tap(close,w<768);
     await wait(820);await b.send('Page.stopScreencast');
   }finally{clearInterval(ack);}
   const enc=await b.js(`(async()=>{
     const frames=${JSON.stringify(frames)};
     if(frames.length<2)return '';
     const images=await Promise.all(frames.map(([jpg])=>createImageBitmap(new Blob([Uint8Array.from(atob(jpg),c=>c.charCodeAt(0))],{type:'image/jpeg'}))));
     const canvas=document.createElement('canvas');canvas.width=images[0].width;canvas.height=images[0].height;
     const ctx=canvas.getContext('2d');const stream=canvas.captureStream(0);const track=stream.getVideoTracks()[0];
     const recorder=new MediaRecorder(stream,{mimeType:'video/webm'});const chunks=[];recorder.ondataavailable=e=>chunks.push(e.data);
     const done=new Promise(r=>recorder.onstop=r);recorder.start();
     for(let i=0;i<images.length;i++){ctx.drawImage(images[i],0,0);track.requestFrame();await new Promise(r=>setTimeout(r,i===images.length-1?300:Math.min(900,Math.max(10,(frames[i+1][1]-frames[i][1])*1000))));}
     recorder.stop();await done;track.stop();
     return new Promise(r=>{const reader=new FileReader();reader.onload=()=>r(reader.result.split(',')[1]);reader.readAsDataURL(new Blob(chunks,{type:'video/webm'}));});
   })()`);
   if(enc)await b.save('animations/'+name+'-'+w+'x'+h+'.webm',Buffer.from(enc,'base64'));
   console.log(name,w,frames.length);
 }
}finally{b.ws.close();}
