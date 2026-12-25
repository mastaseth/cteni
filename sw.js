// nejdriv zkusi novou verzi z Macu, bez spojeni (nebo po 3 s) otevre ulozenou
const C='cteni',F=['./','obsah.bin','manifest.webmanifest','ikona.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||e.request.url.includes('?nova='))return;e.respondWith((async()=>{const c=await caches.open(C),old=await c.match(e.request,{ignoreSearch:true});
if(old&&/\/h\/[^/]+$/.test(new URL(e.request.url).pathname))return old; // hlas se nemeni, stahnout jen jednou
const net=fetch(e.request,{cache:'no-cache'}).then(async r=>{if(r.ok)await c.put(e.request,r.clone());return r.ok||!old?r:old});if(!old)return net;
e.waitUntil(net.catch(()=>{}));return Promise.race([net.catch(()=>old),new Promise(r=>setTimeout(()=>r(old),3000))])})())});
