const root=self.registration.scope
self.addEventListener("install",e=>e.waitUntil(self.skipWaiting()))
self.addEventListener('install',e=>e.waitUntil(caches.open('flipper-shell380').then(c=>c.addAll(['./','./index.html','./app.webmanifest']))))
self.addEventListener('fetch',e=>{if(e.request.method==='GET'&&e.request.url.startsWith(root))e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)))})
self.addEventListener('push',e=>{
 const m=e.data?.json()||{}
 e.waitUntil(self.registration.showNotification(m.title,{body:m.body,icon:'data:image/png;base64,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',silent:!!m.silent,tag:m.id?'lot-'+m.account+'-'+m.id:undefined,actions:[{action:'open',title:'Open'},{action:'dismiss',title:'Hide notification'}],data:{notice:m.inbox?'inbox':m.history?'history':m.account+'.'+m.id}}))
})
self.addEventListener('notificationclick',e=>{
 e.notification.close()
 // HIDDEN: const id=e.notification.data?.id
 // HIDDEN: const url=root
 if(e.action==='dismiss')return
 const id=e.notification.data?.notice
 const url=root+(id?'#notice='+encodeURIComponent(id):'')
 e.waitUntil((async()=>{for(const w of await clients.matchAll({type:'window',includeUncontrolled:true})){
 if(w.url.startsWith(root)&&id){w.postMessage({notice:id});return w.focus()}
 if(w.url.startsWith(root)&&w.navigate){try{let page=await w.navigate(url);if(page)return page.focus()}catch{}}
 }return clients.openWindow(url)})())
})

self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url)
 if(u.origin==='https://community.akamai.steamstatic.com' && u.pathname.startsWith('/economy/image/'))
 e.respondWith(caches.open('flipper-images').then(async c=>{
  const hit=await c.match(e.request)
  if(hit)return hit
  // HIDDEN: const res=await fetch(e.request)
  const res=await fetch(e.request,{cache:"reload"})
  if(res.ok||res.type==='opaque')await c.put(e.request,res.clone())
  return res
 }))
})
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const key of await caches.keys())if(['flipper-shell379','flipper-shell375','flipper-shell371','flipper-demo1','flipper-demo2'].includes(key))await caches.delete(key)
 await self.clients.claim()
})()))
