// Só trata a abertura de páginas sem internet; tudo o resto vai directo à rede.
const C='pacons-offline-1',F=['/offline.html','/assets/logo-pacons.webp','/assets/logo-pacons-escuro.webp'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request,p=new URL(r.url).pathname;
if(r.mode==='navigate')e.respondWith(fetch(r).catch(()=>caches.match('/offline.html')));
else if(F.includes(p))e.respondWith(fetch(r).catch(()=>caches.match(p)))});
