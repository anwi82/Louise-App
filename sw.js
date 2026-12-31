// Name der Seitenablage wird bei jedem Bau neu vergeben, ältere Ablagen werden gelöscht.
const C='louise-9a6b0ad8',DATEIEN=['./','index.html','manifest.webmanifest','icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(DATEIEN.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('louise-')&&n!==C).map(n=>caches.delete(n)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith((async()=>{
    const c=await caches.open(C),alt=()=>c.match(e.request,{ignoreSearch:true});
    try{const r=await fetch(e.request,{cache:'no-cache',signal:AbortSignal.timeout(4000)});if(!r.ok)throw 0;await c.put(e.request,r.clone());return r}
    catch(_){return (await alt())||fetch(e.request)}
  })());
});
