import fs from 'node:fs';import{createRequire}from'node:module';const sharp=createRequire(import.meta.url)('./media-processing/node_modules/sharp');
const root='docs/phase-25/verification/';const widths=[1920,1440,1280,1024,992,991,768,767,480,479,430,390,375,320,568];
const tiles=[];for(const [i,w]of widths.entries()){const folder=w>=992?'desktop':w>=768?'tablet':'mobile';const img=await sharp(`${root}${folder}/hero-${w}.png`).resize(240,320,{fit:'contain',background:'#e5e5e5'}).png().toBuffer();tiles.push({input:img,left:(i%5)*240,top:Math.floor(i/5)*320});}
await sharp({create:{width:1200,height:960,channels:3,background:'#e5e5e5'}}).composite(tiles).png().toFile(root+'comparisons/final-15-viewports.png');
