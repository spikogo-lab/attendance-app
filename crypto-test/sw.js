'use strict';
const CACHE='attendance-app-crypto-device-trial-shell-v1';
const urls=['index.html','manifest.webmanifest','icon-192.png','icon-512.png'].map(p=>new URL(p,self.registration.scope).href);
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll(urls);await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url), root=new URL(self.registration.scope);
 if(e.request.method!=='GET'||u.origin!==root.origin)return;
 if(e.request.mode==='navigate'&&(u.href===root.href||u.href===urls[0])){e.respondWith(caches.open(CACHE).then(c=>c.match(urls[0])).then(r=>r||Response.error()));return;}
 if(urls.includes(u.href))e.respondWith(caches.open(CACHE).then(c=>c.match(u.href)).then(r=>r||Response.error()));
});
