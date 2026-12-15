import fs from 'node:fs';
const root='docs/phase-21-content-integration/verification/';
import {createRequire} from 'node:module';
const sharp=createRequire(import.meta.url)('./media-processing/node_modules/sharp');
for(const route of ['home','about'])for(const w of [1440,390]){
 const a=root+'before/'+route+'-'+w+'-hero.png',b=root+'after/'+route+'-'+w+'-hero.png';
 const width=w===1440?720:390,height=w===1440?450:844;
 const inputs=await Promise.all([a,b].map(p=>sharp(p).resize(width,height,{fit:'contain',background:'#fdf8f5'}).toBuffer()));
 await sharp({create:{width:width*2,height,channels:3,background:'#fdf8f5'}}).composite(inputs.map((input,i)=>({input,left:i*width,top:0}))).png().toFile(root+'comparisons/'+route+'-'+w+'-hero.png');
 const before=JSON.parse(fs.readFileSync(root+'before/'+route+'-'+w+'-navbar.json','utf8'));
 const after=JSON.parse(fs.readFileSync(root+'after/'+route+'-'+w+'-navbar.json','utf8'));
 console.log(route,w,'header HTML same:',before.html===after.html,'geometry same:',JSON.stringify(before.rect)===JSON.stringify(after.rect));
}

