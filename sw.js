// MyGym: быстрый запуск и работа без интернета. Всё берётся из кэша сразу, обновление приходит вместе с новой версией sw.js.
const CACHE='mygym-10.23';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./exinfo.js','./fooddata.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>Promise.all(FILES.map(u=>fetch(new Request(u,{cache:'reload'})).then(r=>{if(!r.ok)throw new Error(u);return c.put(u,r)})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('mygym-')&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 e.respondWith(caches.open(CACHE).then(async c=>{
  const m=await c.match(r,{ignoreSearch:true});
  const net=fetch(r).then(res=>{if(res.ok)c.put(r,res.clone());return res});
  if(m){if(r.mode==='navigate')e.waitUntil(net.catch(()=>{}));return m}
  try{return await net}catch(_){return r.mode==='navigate'?(await c.match('./index.html'))||Response.error():Response.error()}
 }));
});
