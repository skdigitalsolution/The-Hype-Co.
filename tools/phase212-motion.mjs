import fs from 'node:fs';
import {browser,wait} from './phase14-browser.mjs';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';
const root='docs/phase-21-content-integration/verification/';
const b=await browser('http://127.0.0.1:4179/?phase212motion');const {js,send}=b;
for(const path of ['/','/about'])for(const [w,h] of [[1440,900],[390,844]]){
 await b.size(w,h);await send('Page.navigate',{url:'http://127.0.0.1:4179'+path});await wait(1200);
 const height=await js('document.body.scrollHeight');for(let y=0;y<height;y+=h*.7){await js(`window.scrollTo(0,${y})`);await wait(65)}
 await js('window.scrollTo(0,0)');await wait(500);const m=await send('Page.getLayoutMetrics');
 fs.writeFileSync(root+(w===1440?'desktop/':'mobile/')+(path==='/'?'home':'about')+'-full.png',Buffer.from((await send('Page.captureScreenshot',{format:'png',captureBeyondViewport:true,clip:{x:0,y:0,width:m.cssContentSize.width,height:m.cssContentSize.height,scale:1}})).data,'base64'));
}
// Actual screen frames while scrolling down and back through the modified compositions.
for(const [path,w,h] of [['/',1440,900],['/about',1440,900],['/about',390,844]]){
 await b.size(w,h);await send('Page.navigate',{url:'http://127.0.0.1:4179'+path});await wait(1200);
 const frames=[];let cursor=b.events.length;
 const ack=setInterval(()=>{for(;cursor<b.events.length;cursor++){const e=b.events[cursor];if(e.method==='Page.screencastFrame'){frames.push([e.params.data,e.params.metadata.timestamp]);void send('Page.screencastFrameAck',{sessionId:e.params.sessionId}).catch(()=>{});}}},10);
 await send('Page.startScreencast',{format:'jpeg',quality:70,maxWidth:w,maxHeight:h,everyNthFrame:2});
 const stop=path==='/'?Math.min(1600,await js('document.body.scrollHeight')):await js('document.querySelector(".about-audience").getBoundingClientRect().top+scrollY');
 for(let y=0;y<stop;y+=220){await js(`window.scrollTo(0,${y})`);await wait(90)}
 for(let y=stop;y>=0;y-=440){await js(`window.scrollTo(0,${y})`);await wait(90)}
 await wait(300);await send('Page.stopScreencast');clearInterval(ack);
 const name=(path==='/'?'home':'about')+'-'+w;const dir=root+'animations/'+name;fs.mkdirSync(dir,{recursive:true});
 frames.forEach(([data],i)=>fs.writeFileSync(dir+'/'+String(i).padStart(5,'0')+'.jpg',Buffer.from(data,'base64')));
 const list=frames.map(([,t],i)=>`file '${String(i).padStart(5,'0')}.jpg'\nduration ${i===frames.length-1?0.2:Math.max(.01,frames[i+1][1]-t)}`).join('\n');fs.writeFileSync(dir+'/frames.txt',list);
 const ffmpeg=fileURLToPath(new URL('./media-processing/node_modules/@ffmpeg-installer/win32-x64/ffmpeg.exe',import.meta.url));
 const r=spawnSync(ffmpeg,['-y','-f','concat','-safe','0','-i',dir+'/frames.txt','-vf','pad=ceil(iw/2)*2:ceil(ih/2)*2','-c:v','libx264','-pix_fmt','yuv420p',root+'animations/'+name+'.mp4'],{encoding:'utf8',windowsHide:true});
 console.log(name,frames.length,'frames',r.status);fs.writeFileSync(root+'animations/'+name+'-capture.json',JSON.stringify({frames:frames.length,timestamps:frames.map(x=>x[1]),encoderExit:r.status},null,2));
 // Raw frame directories are temporary; keep timing evidence and the actual encoded recording.
 if(r.status===0){for(const file of fs.readdirSync(dir))fs.unlinkSync(dir+'/'+file);fs.rmdirSync(dir);}
}
b.ws.close();
