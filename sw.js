// opens from the copy on the phone first; a new version is fetched in the background and used next time
const V='daka-35882f1874',F=['./','index.html','manifest.webmanifest','outfit.woff2','icon-180.png','icon-192.png','icon-512.png'];
addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>Promise.all(F.map(async u=>{const r=await fetch(u+'?'+V,{cache:'reload'});if(!r.ok)throw r.status;await c.put(u,r)}))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('daka-')&&k!==V).map(k=>caches.delete(k)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  e.respondWith(caches.open(V).then(c=>c.match(e.request.mode==='navigate'?'./':e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
