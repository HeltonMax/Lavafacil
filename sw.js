const CACHE='lavafacil-051';
const HOME=new URL('index.html',self.registration.scope).href;
const FILES=['index.html','cloud.js','features.js','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(CACHE);
 await cache.addAll(FILES.map(f=>new Request(new URL(f,self.registration.scope),{cache:'reload'})));
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith('lavafacil-')&&key!==CACHE)await caches.delete(key);
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 const req=event.request; const url=new URL(req.url);
 if(req.method!=='GET'||!url.href.startsWith(self.registration.scope))return;
 const navigation=req.mode==='navigate';
 event.respondWith((async()=>{
 const cache=await caches.open(CACHE);
 try{
 const response=await fetch(req,{cache:'no-store'});
 if(response.ok){const key=navigation?HOME:req;try{await cache.put(key,response.clone())}catch{}}
 return response;
 }catch(error){return (await cache.match(navigation?HOME:req))||Response.error();}
 })());
});
