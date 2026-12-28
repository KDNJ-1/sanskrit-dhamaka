// Offline + auto-update. Only same-origin GET requests are handled; Firebase/Google calls are never cached.
const V='dhamaka-v7',SHELL=['./','index.html','css/style.css','js/app.js','js/data.js','js/net.js','js/firebase-config.js','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 e.respondWith(caches.open(V).then(async c=>{const hit=await c.match(r);
  const net=fetch(r).then(res=>{if(res.ok){const o=hit&&(hit.headers.get('etag')||hit.headers.get('last-modified')),n=res.headers.get('etag')||res.headers.get('last-modified');c.put(r,res.clone());if(hit&&o&&n&&o!==n)self.clients.matchAll().then(cs=>cs.forEach(x=>x.postMessage('upd')))}return res}).catch(()=>hit);
  if(hit){e.waitUntil(net);return hit}return net}))});

