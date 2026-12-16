import fs from 'node:fs';
const root='source-assets/service-media/';fs.mkdirSync(root,{recursive:true});
const items=[
['wedding-mandap.jpg','https://images.pexels.com/photos/39797465/pexels-photo-39797465.jpeg'],
['participation.jpg','https://images.pexels.com/photos/7562280/pexels-photo-7562280.jpeg'],
['participation.mp4','https://videos.pexels.com/video-files/7547010/7547010-hd_1920_1080_25fps.mp4'],
['exhibition-hall.jpg','https://images.pexels.com/photos/35138560/pexels-photo-35138560.jpeg'],
['press-briefing.mp4','https://videos.pexels.com/video-files/6952253/6952253-hd_1920_1080_25fps.mp4'],
['business-meeting.mp4','https://videos.pexels.com/video-files/6951400/6951400-hd_1920_1080_25fps.mp4'],
['exhibition-installations.mp4','https://videos.pexels.com/video-files/38973697/38973697-hd_1920_1080_25fps.mp4'],
];
for(const [name,url]of items){try{if(fs.existsSync(root+name))continue;const r=await fetch(url);if(!r.ok){console.log(name,r.status);continue}const data=Buffer.from(await r.arrayBuffer());fs.writeFileSync(root+name,data);console.log(name,data.length)}catch(e){console.log(name,e.message)}}
