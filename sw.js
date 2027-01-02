// Keeps a copy of the app so it opens without internet. Saved data is handled by the app itself.
const CACHE='spool-shelf-v1';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 const ours=u.origin==location.origin||['cdn.jsdelivr.net','fonts.googleapis.com','fonts.gstatic.com'].includes(u.hostname);
 if(e.request.method!='GET'||!ours)return;
 const key=e.request.mode=='navigate'?u.origin+u.pathname:e.request;
 e.respondWith(fetch(e.request).then(r=>{const copy=r.clone();if(r.ok||r.type=='opaque')caches.open(CACHE).then(c=>c.put(key,copy));return r}).catch(()=>caches.match(key).then(r=>r||Response.error())));
});
