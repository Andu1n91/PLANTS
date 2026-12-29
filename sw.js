const cacheName='plants-v2-'+self.registration.scope
self.oninstall=e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(['./','./index.html','./app.webmanifest','./180.png','./192.png','./512.png'])))
self.onfetch=e=>{
 if(e.request.method==='GET'&&e.request.url.startsWith(self.registration.scope))
 e.respondWith(caches.open(cacheName).then(c=>c.match(e.request)).then(hit=>hit||fetch(e.request)))
}

self.onactivate=e=>e.waitUntil(self.clients.claim())