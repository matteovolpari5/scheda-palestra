// Rete prima, copia salvata quando non c'è segnale
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open('palestra').then(c=>c.addAll(['./','index.html','icon.png'])))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET'||!r.url.startsWith(location.origin))return;e.respondWith(fetch(r).then(x=>{if(x.ok){const y=x.clone();caches.open('palestra').then(c=>c.put(r,y))}return x}).catch(()=>caches.match(r,{ignoreSearch:true})))});
