import fs from'node:fs';
for(const name of ['qa','motion','performance','process-states','regressions','zoom','contact-draft','checks','sheets']){
 let s=fs.readFileSync(`tools/phase25-${name}.mjs`,'utf8').replaceAll('phase-25','phase-26').replaceAll('phase25','phase26').replaceAll('qa25','qa26').replaceAll('perf25','perf26').replaceAll('states25','states26').replaceAll('draft25','draft26').replaceAll('digital-integrated-communication','pr-media-engagement').replaceAll('digital-detail','pr-media-detail').replaceAll('digital-','pr-media-').replaceAll('DigitalVisual','PrMedia').replaceAll('SRV-07','SRV-08');
 if(name==='qa')s=s.replace("await b.send('Page.reload');","await b.send('Page.bringToFront');await b.send('Page.reload');await wait(350);").replace("document.querySelector(${JSON.stringify(selector)}).scrollIntoView({block:'start'});true","(()=>{const e=document.querySelector(${JSON.stringify(selector)});scrollTo(0,scrollY+e.getBoundingClientRect().top-100);return true})()");
 if(name==='zoom')s=s.replace("root+'native-zoom", "root+(process.env.PHASE213_CDP_PORT==='9228'?'edge-':'chrome-')+'native-zoom");
 fs.writeFileSync(`tools/phase26-${name}.mjs`,s);
}
