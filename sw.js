// ambil versi terbaru dari internet; pakai simpanan hanya kalau offline
const C='v1';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','d3.min.js','apple-touch-icon.png','icon.svg','ea5.html','ea5-icon.png'])));});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
 e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const s=r.clone();caches.open(C).then(c=>c.put(e.request,s));}return r;}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))));});
