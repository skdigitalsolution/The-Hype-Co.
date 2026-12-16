import {browser} from './phase213-browser.mjs';
const b=await browser('http://127.0.0.1:4179/services/digital-integrated-communication?qa25');
console.log(await b.js('({url:location.href,text:document.body.innerText.slice(0,2500)})'));b.ws.close();
