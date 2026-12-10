const PREFIXO="vpro-1.9.1";const ARQ=["./","index.html","app.js?v=1.9.1","libs.js?v=1.9.1","manifest.json","imagens.js?v=38202429"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(PREFIXO).then(c=>c.addAll(ARQ.map(u=>new Request(u,{cache:"reload"})))))});
self.addEventListener("message",e=>{if(e.data==="pular")self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith("vpro-")&&k!==PREFIXO).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET"||u.origin!==location.origin||u.pathname.endsWith("/c.html")||u.pathname.endsWith("/a.html"))return;
 e.respondWith(caches.match(e.request,{ignoreSearch:u.pathname.endsWith("/")||u.pathname.endsWith("index.html")}).then(r=>r||fetch(e.request).then(res=>{if(res.ok){const c=res.clone();caches.open(PREFIXO).then(ca=>ca.put(e.request,c))}return res}).catch(()=>caches.match("index.html"))))});
