import fs from'node:fs';
const p='tools/phase27-qa.mjs';let s=fs.readFileSync(p,'utf8');
s=s.replace("{type:'rawKeyDown',key:'Enter',code:'Enter',windowsVirtualKeyCode:13}","{type:'keyDown',key:'Enter',code:'Enter',windowsVirtualKeyCode:13,text:'\\r',unmodifiedText:'\\r'}");
s=s.replace('for(const[w,h]of[[1920,1080]',"for(const[w,h]of(process.env.WORK_INTERACTIONS_ONLY?[]:[[1920,1080]");
s=s.replace('[568,320]]){await b.size','[568,320]])){await b.size');
s=s.replace('fs.writeFileSync(root+`regressions/${engine}-viewports.json`','if(matrix.length)fs.writeFileSync(root+`regressions/${engine}-viewports.json`');
fs.writeFileSync(p,s);
for(const engine of ['chrome','edge'])fs.copyFileSync(`docs/phase-27/verification/regressions/${engine}-work-interactions.json`,`docs/phase-27/verification/regressions/${engine}-work-interactions-initial.json`);
