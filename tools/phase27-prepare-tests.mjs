import fs from'node:fs';
for(const name of ['regressions','targeted-regressions','zoom','environment','stop']){let text=fs.readFileSync(`tools/phase26-${name}.mjs`,'utf8').replaceAll('phase-26','phase-27').replaceAll('phase26','phase27').replaceAll('targeted26','targeted27');
 if(name==='regressions')text=text.replace("routes=['/','/about','/services',","routes=['/','/about','/services','/work',");
 if(name==='zoom')text=text.replace('services/pr-media-engagement?phase27zoom','work?phase27zoom');
 fs.writeFileSync(`tools/phase27-${name}.mjs`,text);
}
