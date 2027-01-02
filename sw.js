const root=self.registration.scope
self.addEventListener("install",e=>e.waitUntil(self.skipWaiting()))
// HIDDEN: self.addEventListener('install',e=>e.waitUntil(caches.open('flipper-shell383').then(c=>c.addAll(['./','./index.html','./app.webmanifest']))))
// HIDDEN: self.addEventListener('install',e=>e.waitUntil(caches.open('flipper-shell386').then(c=>c.addAll(['./','./index.html','./app.webmanifest']))))
// HIDDEN: self.addEventListener('install',e=>e.waitUntil(caches.open('flipper-shell387').then(c=>c.addAll(['./','./index.html','./app.webmanifest']))))
// HIDDEN: self.addEventListener('install',e=>e.waitUntil(caches.open('flipper-shell405').then(c=>c.addAll(['./','./index.html','./app.webmanifest']))))
// HIDDEN: self.addEventListener('install',e=>e.waitUntil(caches.open('flipper-shell423').then(c=>c.addAll(['./','./index.html','./app.webmanifest','./push-editor.html'].map(path=>new Request(new URL(path,root),{cache:'reload'}))))))
// HIDDEN: self.addEventListener('install',e=>e.waitUntil(caches.open('flipper-shell424').then(c=>c.addAll(['./','./index.html','./app.webmanifest','./push-editor.html'].map(path=>new Request(new URL(path,root),{cache:'reload'}))))))
// HIDDEN: self.addEventListener('install',e=>e.waitUntil(caches.open('flipper-shell425').then(c=>c.addAll(['./','./index.html','./app.webmanifest','./push-editor.html'].map(path=>new Request(new URL(path,root),{cache:'reload'}))))))
self.addEventListener('install',e=>e.waitUntil(caches.open('flipper-shell426').then(c=>c.addAll(['./','./index.html','./app.webmanifest','./push-editor.html'].map(path=>new Request(new URL(path,root),{cache:'reload'}))))))
self.addEventListener('fetch',e=>{if(e.request.method==='GET'&&e.request.url.startsWith(root))e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)))})
// HIDDEN: self.addEventListener('push',e=>{
// Keep quantities and bulk sizes separate from a gem's counter.
function counterDescription(m){
 const category=[m.category,m.kind,m.feed,m.type].some(k=>/^counters?$/i.test(k))
 const title=String(m.title||''),body=String(m.body||'')
 const titleCount=/(?:^|\s)(?:counter|сч[её]тчик)\s*[:/#=]?\s*(\d+(?:[ ,\u00a0\u202f]\d{3})*)(?![\d.,]|[ \u00a0\u202f]\d{3}|\s*₽)/i
 const match=title.match(titleCount)
 const hasLabel=/(?:^|\s)(?:counters?|сч[её]тчик)(?=$|[\s:/#=])/i
 const numeric=v=>typeof v==='number'&&Number.isSafeInteger(v)&&v>=0||typeof v==='string'&&/^\d+(?:[ ,\u00a0\u202f]\d{3})*$/.test(v)
 const value=[m.counter,m.counterValue,m.counter_value,match?.[1],...(category||hasLabel.test(title)?[m.value,...(m.bulk?[]:[m.count])]:[])].find(numeric)
 if(value==null&&!category&&!hasLabel.test(title))return
 const line=value==null?'Counter':'Counter: '+value
 if(match||hasLabel.test(title)){
  const rest=title.replace(match?.[0]||hasLabel.exec(title)[0],' ').replace(/^[\s/:-]+|[\s/:-]+$/g,'').trim()
  m.title=rest||m.item||m.name||'Steam Flipper'
 }
 if(titleCount.test(body))return
 if(hasLabel.test(body)){
  if(value!=null)m.body=body.replace(/(?:counters?|сч[её]тчик)[ \t]*[:=]?[ \t]*/i,line+' ').trim()
  return
 }
 m.body=line+(body?'\n'+body:'')
}
self.addEventListener('push',e=>{
 const m=e.data?.json()||{}
 if(typeof m.title==='string'){
  m.title=m.title.replace(/^\[([^\]]+)\]\s+(.+)$/,'$2 $1').replace(/\s*[|·]\s*/g,' ')
  m.body=String(m.body||'').replace(/[ \t]*[|·][ \t]*/g,' ')
 }
// HIDDEN:  if(m.trade==='sold'||/^SOLD[ |]/.test(m.title||''))return
 if(m.trade==='sold'||/^SOLD[ |]/.test(m.title||''))return
 counterDescription(m)
 const notice=m.notice||(m.inbox?'inbox':m.history?'history':m.id?m.account+'.'+m.id:'inbox')
 // HIDDEN: purchase acknowledgement was Cheers
 // HIDDEN: MARK AS READ
 const actions=m.trade==='purchased'?[{action:'read',title:'Mark As Read'}]:[
  ...(m.canBuy?[{action:'review',title:'Buy'}]:m.editable&&m.notice?[{action:m.bulk?'bulk':'relist',title:m.bulk?'Relist × '+m.bulk:'Relist'}]:[]),
// HIDDEN:   ...(notice!=='inbox'?[{action:'card',title:'Details'}]:[])
  ...(!m.canBuy&&!m.editable&&notice!=='inbox'?[{action:'card',title:'Details'}]:[]),
  {action:'read',title:'Mark As Read'}
 ]
 // HIDDEN: showNotification without checking retired offers
 e.waitUntil((async()=>{
 const expired=new Set(m.retired||[])
 // HIDDEN: if(expired.size && self.registration.getNotifications){
 if((expired.size||m.liveTags) && self.registration.getNotifications){
  try{for(const n of await self.registration.getNotifications()){
   // HIDDEN: if(expired.has(n.data?.notice))n.close()
   if(expired.has(n.data?.notice)||n.tag?.startsWith('offers-')&&Array.isArray(m.liveTags)&&!m.liveTags.includes(n.tag))n.close()
  }}catch{}
 }
 return self.registration.showNotification(m.title,{body:m.body,icon:'data:image/png;base64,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',silent:!!m.silent,tag:m.tag||(m.canBuy?notice:undefined),/* HIDDEN: Open / Hide notification */
// HIDDEN:  actions:m.editable?[{action:'edit',title:'Set price'}]:m.trade?[{action:m.trade==='sold'?'sold':'bought',title:m.trade==='sold'?'Sales history':'Purchase history'}]:[],data:{notice:m.inbox?'inbox':m.history?'history':m.account+'.'+m.id}}))
// HIDDEN: actions:m.canBuy?[{action:'review',title:'Buy'}]:m.trade==='purchased'?[{action:'read',title:'MARK AS READ'}]:m.editable?[{action:'edit',title:'Set price'}]:m.trade==='sold'?[{action:'sold',title:'Sales history'}]:[],data:{notice:m.notice||(m.inbox?'inbox':m.history?'history':m.id?m.account+'.'+m.id:'inbox')}}))
 actions,data:{notice}})
 })())
})
self.addEventListener('notificationclick',e=>{
 e.notification.close()
 // HIDDEN: const id=e.notification.data?.id
 // HIDDEN: const url=root
 if(['dismiss','cheers','read'].includes(e.action))return
 const target=e.notification.data?.notice
 // HIDDEN: notification body used to go straight to the item.
 const id=e.action==='relist'||e.action==='bulk'?e.action+'.'+target:e.action==='card'||e.action==='review'||target?.startsWith('purchase.')?target:'inbox'
 const url=root+(id?'#notice='+encodeURIComponent(id):'')
 e.waitUntil((async()=>{for(const w of await clients.matchAll({type:'window',includeUncontrolled:true})){
// HIDDEN:  if(w.url.startsWith(root)&&id){w.postMessage({notice:id,execute:e.action==='relist'||e.action==='bulk'});return w.focus()}
 if(w.url.split(/[?#]/)[0]===root+'push-editor.html')continue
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
// HIDDEN:  for(const key of await caches.keys())if(['flipper-shell382','flipper-shell381','flipper-shell380','flipper-shell379','flipper-shell375','flipper-shell371','flipper-demo1','flipper-demo2'].includes(key))await caches.delete(key)
// HIDDEN:  for(const key of await caches.keys())if(['flipper-shell405','flipper-shell382','flipper-shell381','flipper-shell380','flipper-shell379','flipper-shell375','flipper-shell371','flipper-demo1','flipper-demo2'].includes(key))await caches.delete(key)
// HIDDEN:  for(const key of await caches.keys())if(['flipper-shell423','flipper-shell405','flipper-shell382','flipper-shell381','flipper-shell380','flipper-shell379','flipper-shell375','flipper-shell371','flipper-demo1','flipper-demo2'].includes(key))await caches.delete(key)
// HIDDEN:  for(const key of await caches.keys())if(['flipper-shell424','flipper-shell423','flipper-shell405','flipper-shell382','flipper-shell381','flipper-shell380','flipper-shell379','flipper-shell375','flipper-shell371','flipper-demo1','flipper-demo2'].includes(key))await caches.delete(key)
 for(const key of await caches.keys())if(['flipper-shell425','flipper-shell424','flipper-shell423','flipper-shell405','flipper-shell382','flipper-shell381','flipper-shell380','flipper-shell379','flipper-shell375','flipper-shell371','flipper-demo1','flipper-demo2'].includes(key))await caches.delete(key)
 for(const n of await self.registration.getNotifications())if(/^SOLD\b/.test(n.title)||n.data?.notice==='history')n.close()
 await self.clients.claim()
})()))
