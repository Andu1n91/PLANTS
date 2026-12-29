const scope=self.registration.scope
const cacheName='plants-v3-'+scope
self.oninstall=e=>e.waitUntil((async()=>{
 const cache=await caches.open(cacheName)
 await cache.addAll(['./','./index.html','./app.webmanifest','./180.png','./192.png','./512.png'].map(path=>new Request(new URL(path,scope),{cache:'reload'})))
 await self.skipWaiting()
})())
self.onactivate=e=>e.waitUntil(self.clients.claim())
self.onfetch=e=>{
 const r=e.request
 if(r.method!=='GET'||!r.url.startsWith(scope))return
 if(r.mode==='navigate'){
  e.respondWith((async()=>{
   try{
    const result=await fetch(r,{cache:'no-cache'})
    if(result.ok||result.status<500)return result
   }catch{}
   const cache=await caches.open(cacheName)
   return (await cache.match('./index.html'))||Response.error()
  })())
 }else e.respondWith(caches.open(cacheName).then(cache=>cache.match(r)).then(hit=>hit||fetch(r)))
}