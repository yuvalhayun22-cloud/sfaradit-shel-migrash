const CACHE='sfaradit-v1';
const FILES=['./','index.html','manifest.webmanifest','img/crest.png','img/icon-192.png','img/icon-512.png','img/apple-touch-icon.png','fonts/TheBasics-Regular.woff2','fonts/TheBasics-Medium.woff2','fonts/TheBasics-Bold.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
