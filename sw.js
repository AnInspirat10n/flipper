const root=self.registration.scope
self.addEventListener("install",e=>e.waitUntil(self.skipWaiting()))
self.addEventListener('install',e=>e.waitUntil(caches.open('flipper-shell382').then(c=>c.addAll(['./','./index.html','./app.webmanifest']))))
self.addEventListener('fetch',e=>{if(e.request.method==='GET'&&e.request.url.startsWith(root))e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)))})
self.addEventListener('push',e=>{
 const m=e.data?.json()||{}
 if(m.trade==='sold'||/^SOLD[ |]/.test(m.title||''))return
 const notice=m.notice||(m.inbox?'inbox':m.history?'history':m.id?m.account+'.'+m.id:'inbox')
 const actions=m.trade==='purchased'?[{action:'cheers',title:'Cheers'}]:[
  ...(m.canBuy?[{action:'review',title:'Buy'}]:m.editable&&m.notice?[{action:m.bulk?'bulk':'relist',title:m.bulk?'Relist × '+m.bulk:'Relist'}]:[]),
  ...(notice!=='inbox'?[{action:'card',title:'Details'}]:[])
 ]
 e.waitUntil(self.registration.showNotification(m.title,{body:m.body,icon:'data:image/png;base64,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',silent:!!m.silent,tag:m.tag||(m.canBuy?notice:undefined),/* HIDDEN: Open / Hide notification */
// HIDDEN:  actions:m.editable?[{action:'edit',title:'Set price'}]:m.trade?[{action:m.trade==='sold'?'sold':'bought',title:m.trade==='sold'?'Sales history':'Purchase history'}]:[],data:{notice:m.inbox?'inbox':m.history?'history':m.account+'.'+m.id}}))
// HIDDEN: actions:m.canBuy?[{action:'review',title:'Buy'}]:m.trade==='purchased'?[{action:'cheers',title:'Cheers'}]:m.editable?[{action:'edit',title:'Set price'}]:m.trade==='sold'?[{action:'sold',title:'Sales history'}]:[],data:{notice:m.notice||(m.inbox?'inbox':m.history?'history':m.id?m.account+'.'+m.id:'inbox')}}))
 actions,data:{notice}}))
})
self.addEventListener('notificationclick',e=>{
 e.notification.close()
 // HIDDEN: const id=e.notification.data?.id
 // HIDDEN: const url=root
 if(['dismiss','cheers'].includes(e.action))return
 const target=e.notification.data?.notice
 // HIDDEN: notification body used to go straight to the item.
 const id=e.action==='relist'||e.action==='bulk'?e.action+'.'+target:e.action==='card'||e.action==='review'||target?.startsWith('purchase.')?target:'inbox'
 const url=root+(id?'#notice='+encodeURIComponent(id):'')
 e.waitUntil((async()=>{for(const w of await clients.matchAll({type:'window',includeUncontrolled:true})){
 if(w.url.startsWith(root)&&id){w.postMessage({notice:id,execute:e.action==='relist'||e.action==='bulk'});return w.focus()}
 if(w.url.startsWith(root)&&w.navigate){try{let page=await w.navigate(url);if(page)return page.focus()}catch{}}
 }
 const win=await clients.openWindow(url)
 if(win&&(e.action==='relist'||e.action==='bulk'))win.postMessage({notice:id,execute:true})
 return win})())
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
 for(const key of await caches.keys())if(['flipper-shell381','flipper-shell380','flipper-shell379','flipper-shell375','flipper-shell371','flipper-demo1','flipper-demo2'].includes(key))await caches.delete(key)
 for(const n of await self.registration.getNotifications())if(/^SOLD\b/.test(n.title)||n.data?.notice==='history')n.close()
 await self.clients.claim()
})()))
