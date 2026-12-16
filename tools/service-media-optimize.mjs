import fs from 'node:fs';import {createRequire}from'node:module';import{spawnSync}from'node:child_process';
const require=createRequire(import.meta.url),sharp=require('./media-processing/node_modules/sharp');
const ff='tools/media-processing/node_modules/@ffmpeg-installer/win32-x64/ffmpeg.exe';
const root='public/assets/service-media/';fs.mkdirSync(root,{recursive:true});
const records=[];
for(const id of ['exhibition-hall','wedding-mandap','participation']){
const input='source-assets/service-media/'+id+'.jpg',m=await sharp(input).metadata(),variants={};
for(const width of[480,768,1280,1920]){const file=root+id+'-'+width+'w.webp';const info=await sharp(input).rotate().resize({width}).webp({quality:79,effort:5}).toFile(file);variants[width]={url:file.replace('public/',''),width:info.width,height:info.height,bytes:info.size};}
records.push({id,type:'photo',original:input,width:m.width,height:m.height,variants});}
for(const id of['press-briefing','business-meeting','participation']){
const input='source-assets/service-media/'+id+'.mp4',out=root+id+'.mp4',poster=root+id+'-poster.webp';
for(const args of[['-i',input,'-t','12','-an','-vf','scale=1280:-2','-c:v','libx264','-preset','slow','-crf','26','-pix_fmt','yuv420p','-movflags','+faststart',out],['-ss','1','-i',input,'-frames:v','1','-vf','scale=1280:-2',poster]]){const r=spawnSync(ff,['-y','-hide_banner','-loglevel','error',...args],{encoding:'utf8',windowsHide:true});if(r.status!==0)throw Error(r.stderr);}
records.push({id,type:'video',original:input,url:out.replace('public/',''),poster:poster.replace('public/',''),bytes:fs.statSync(out).size});}
fs.writeFileSync('docs/service-media-and-content/verification/optimized.json',JSON.stringify(records,null,2));
const tiles=[];let i=0;for(const r of records){tiles.push({input:await sharp(r.type==='photo'?r.original:'public/'+r.poster).resize(400,260,{fit:'inside',background:'#eee'}).extend({top:0,bottom:0,left:0,right:0}).png().toBuffer(),left:(i%3)*420,top:Math.floor(i/3)*290});i++;}
await sharp({create:{width:1260,height:580,channels:3,background:'#f4ede3'}}).composite(tiles).png().toFile('docs/service-media-and-content/verification/new-media-proof.png');
console.log(records.map(r=>({id:r.id,bytes:r.bytes}))); 
