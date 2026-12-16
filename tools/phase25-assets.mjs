import fs from 'node:fs';
import { createRequire } from 'node:module';
const sharp = createRequire(import.meta.url)('./media-processing/node_modules/sharp');
const root='source-assets/phase-25';
fs.mkdirSync(root,{recursive:true});
fs.mkdirSync('public/assets/digital',{recursive:true});
for(const [id,name] of [[11063289,'multimedia-workspace'],[8100060,'visual-editor']]) {
 const res=await fetch(`https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg`);
 if(!res.ok)throw Error(`${id}: ${res.status}`);
 const bytes=Buffer.from(await res.arrayBuffer()); fs.writeFileSync(`${root}/${name}.jpg`,bytes);
 for(const w of [480,768,1280,1920])await sharp(bytes).resize({width:w}).webp({quality:79}).toFile(`public/assets/digital/${name}-${w}w.webp`);
 console.log(name,await sharp(bytes).metadata());
}
