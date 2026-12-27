/* Keeps the tool working offline. Tries the network first, so a new upload is picked up on the next online open. */
const C='ailments-1fa4d51887',F=['./','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('ailments-')&&x!=C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin)return;
 const k=e.request.mode=='navigate'?'./':e.request;
 const net=fetch(e.request,{signal:AbortSignal.timeout(4000)}).then(r=>{if(r.ok){const q=r.clone();caches.open(C).then(c=>c.put(k,q))}return r});
 e.respondWith(net.then(async r=>r.ok?r:await caches.match(k)||r).catch(()=>caches.match(k)))});
