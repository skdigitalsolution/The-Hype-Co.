import fs from 'node:fs';
const root='docs/service-media-and-content/verification/research/';
fs.mkdirSync(root,{recursive:true});
const pages=[
['exhibition-photo','https://www.pexels.com/photo/modern-trade-show-exhibition-with-busy-attendees-35138560/'],
['samples-photo','https://www.pexels.com/photo/a-person-presenting-product-samples-7490893/'],
['press-video','https://www.pexels.com/video/woman-talking-to-the-press-6952253/'],
['exhibition-search','https://www.pexels.com/search/videos/trade%20exhibition/'],
['exhibition-photos','https://www.pexels.com/search/exhibition%20booths/'],
['activation-search','https://www.pexels.com/search/videos/product%20demonstration/'],
];
for(const [id,url] of pages){try{const r=await fetch(url);const html=await r.text();fs.writeFileSync(root+id+'.html',html);console.log(id,r.status,html.length);const urls=[...new Set(html.match(/https[^"<>\s]+(?:\.mp4|\.jpeg|\.jpg)[^"<>\s]*/g))];fs.writeFileSync(root+id+'-urls.json',JSON.stringify(urls,null,2));}catch(e){console.log(id,e.message)}}
