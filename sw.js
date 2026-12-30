const scope=self.registration.scope
const cacheName='plants-v14-'+scope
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
const prefs='plants-alerts-'+scope
const setting=scope+'alert-settings'
const tag='plants-water'
async function plantsDue(now){
 const db=await new Promise((resolve,reject)=>{
  const req=indexedDB.open('plants-collection-v1')
  req.onsuccess=()=>resolve(req.result)
  req.onupgradeneeded=()=>req.transaction.abort()
  req.onerror=()=>reject(req.error)
 })
 try{
  return await new Promise((resolve,reject)=>{
   const rows=db.transaction('plants').objectStore('plants').openCursor()
   const names=[]
   rows.onerror=()=>reject(rows.error)
   rows.onsuccess=()=>{
    const cursor=rows.result
    if(!cursor)return resolve(names)
    const p=cursor.value
    if(!p.deleted&&p.last&&p.days&&Date.parse(p.last)+Number(p.days)*86400000<=Date.parse(now))names.push(p.plant)
    cursor.continue()
   }
  })
 }finally{db.close()}
}
async function checkWater(){
 const cache=await caches.open(prefs)
 const saved=await cache.match(setting)
 if(!saved||Notification.permission!=='granted')return
 const d=new Date()
 const date=new Date(+d-d.getTimezoneOffset()*60000).toISOString().slice(0,10)
 const names=await plantsDue(date)
 if(!names.length){
  for(const n of await self.registration.getNotifications({tag}))n.close()
  return
 }
 if(d.getHours()<8||d.getHours()>=21||await saved.text()===date)return
 const body=names.slice(0,3).join(', ')+(names.length>3?' og '+(names.length-3)+' til':'')
 await self.registration.showNotification('PLANTS · Tid for vanning',{body,tag,icon:scope+'192.png',data:{water:true}})
 await cache.put(setting,new Response(date))
}
let queue=Promise.resolve()
function scheduleCheck(event,task){
 queue=queue.catch(()=>{}).then(task)
 event.waitUntil(queue)
}
self.addEventListener('periodicsync',e=>{
 if(e.tag===tag)scheduleCheck(e,checkWater)
})
self.addEventListener('message',e=>{
 if(e.data?.type==='check-water')scheduleCheck(e,checkWater)
})
self.addEventListener('notificationclick',e=>{
 e.notification.close()
 e.waitUntil((async()=>{
  const tabs=await self.clients.matchAll({type:'window'})
  const tab=tabs.find(t=>t.url.startsWith(scope))
  if(tab){
   if(e.notification.data?.water)tab.postMessage({type:'show-water'})
   return tab.focus()
  }
  return self.clients.openWindow(scope+(e.notification.data?.water?'?water=1':''))
 })())
})