const cacheName='print-club-20261231.23';
self.addEventListener('install',event=>event.waitUntil((async()=>{let c=await caches.open(cacheName);await c.addAll(['./','./workshop.js?v=20261231.23','./clients.js?v=20261231.23','./drawing.js?v=20261231.23','./audio.js?v=20261231.23','./play.js?v=20261231.23','./career.js?v=20261231.23','./design.js?v=20261231.23','./challenge.js?v=20261231.23','./boot.js?v=20261231.23','./intro.jpg','./cast.jpg','./prints.jpg','./manifest.webmanifest','./icon-180.png','./icon-192.png','./icon-512.png'].map(p=>new Request(p,{cache:'reload'})));await self.skipWaiting()})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const n of await caches.keys())if(n.startsWith('print-club-')&&n!==cacheName)await caches.delete(n);await self.clients.claim()})()));
self.addEventListener('fetch',event=>{const r=event.request,u=new URL(r.url);if(r.method!=='GET'||!r.url.startsWith(self.registration.scope)||u.pathname.endsWith('version.json'))return;
event.respondWith((async()=>{const c=await caches.open(cacheName),key=r.mode==='navigate'?self.registration.scope:r.url;
if(r.mode!=='navigate'){const v=await c.match(key);if(v)return v}
try{const v=await fetch(r,{cache:'no-store'});if(v.ok)await c.put(key,v.clone());else return (await c.match(key))||v;return v}catch{return (await c.match(key))||Response.error()}})())});
