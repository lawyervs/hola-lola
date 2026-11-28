const CACHE='hola-lola-online-v4';
const FILES=["./", "./index.html", "./manifest.webmanifest", "./icon.svg", "./icon-192.png", "./icon-512.png", "./audio/pack-00.js?v=sharvard-male1", "./audio/pack-01.js?v=sharvard-male1", "./audio/pack-02.js?v=sharvard-male1", "./audio/pack-03.js?v=sharvard-male1", "./audio/pack-04.js?v=sharvard-male1", "./audio/pack-05.js?v=sharvard-male1", "./audio/pack-06.js?v=sharvard-male1", "./audio/pack-07.js?v=sharvard-male1", "./audio/pack-08.js?v=sharvard-male1", "./audio/pack-09.js?v=sharvard-male1", "./audio/pack-10.js?v=sharvard-male1", "./audio/pack-11.js?v=sharvard-male1", "./audio/pack-12.js?v=sharvard-male1"];
self.addEventListener('install',event=>{
  event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES.map(path=>new Request(path,{cache:'reload'})))).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',event=>{
  event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('hola-lola-online-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',event=>{
  const req=event.request;
  if(req.method!=='GET'||!req.url.startsWith(self.registration.scope))return;
  event.respondWith((async()=>{
    const cache=await caches.open(CACHE);
    const cached=await cache.match(req);
    if(cached&&req.url.includes('/audio/'))return cached;
    try{
      const response=await fetch(req);
      if(response.ok)await cache.put(req,response.clone());
      return response;
    }catch{
      return cached||(req.mode==='navigate'&&await cache.match('./index.html'))||Response.error();
    }
  })());
});
