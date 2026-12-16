import fs from'node:fs';import{createRequire}from'node:module';
const sharp=createRequire(import.meta.url)('./media-processing/node_modules/sharp');
const root='source-assets/phase-26';fs.mkdirSync(root,{recursive:true});fs.mkdirSync('public/assets/pr-media',{recursive:true});
const rows=[];
for(const [id,name]of[[8456858,'outdoor-interview'],[13812424,'camera-production']]){
 const file=`${root}/${name}.jpg`;if(!fs.existsSync(file)){const r=await fetch(`https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg`);if(!r.ok)throw Error(`${id} ${r.status}`);fs.writeFileSync(file,Buffer.from(await r.arrayBuffer()));}
 const meta=await sharp(file).metadata();const variants={};for(const width of [480,768,1280,1920]){const path=`public/assets/pr-media/${name}-${width}w.webp`;const info=await sharp(file).resize({width}).webp({quality:79}).toFile(path);variants[width]={path,width:info.width,height:info.height,bytes:info.size};}
 rows.push({id,name,original:file,width:meta.width,height:meta.height,variants});
}
fs.writeFileSync('docs/phase-26/verification/regressions/new-photos.json',JSON.stringify(rows,null,2));
const page='https://www.pexels.com/video/professional-studio-interview-behind-the-scenes-40923830/';
const r=await fetch(page);const html=await r.text();fs.writeFileSync(`${root}/interview-source.html`,html);const links=[...new Set((html.replaceAll('\\u002F','/').replaceAll('\\/','/').match(/https:\/\/[^\s"<>]+\.mp4[^\s"<>]*/g)||[]))];
fs.writeFileSync('docs/phase-26/verification/regressions/video-candidates.json',JSON.stringify({page,status:r.status,links},null,2));console.log('photos optimized; video source status',r.status,'links',links.slice(0,6));
