const root=self.registration.scope
self.addEventListener('install',e=>e.waitUntil(caches.open('flipper-shell371').then(c=>c.addAll(['./','./index.html','./app.webmanifest']))))
self.addEventListener('fetch',e=>{if(e.request.method==='GET'&&e.request.url.startsWith(root))e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)))})
self.addEventListener('push',e=>{
 const m=e.data?.json()||{}
 e.waitUntil(self.registration.showNotification(m.title,{body:m.body,icon:'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMAAAADACAIAAADdvvtQAAADB0lEQVR4nO3csW0cMRiEUcpwAQoERW7JHbg8d+CWXIgThwQEaPaO82vfq4DBh2Fwt3x5fXtf8FnfTh+A2QREREBEBEREQEQERERARAREREBEBEREQEQERERARAREREBEBEREQEQERERARAREREBEBEREQEQERERARAREREBEBEREQEQERERARAREREBEBEREQEQERERARAREREBEBEREQEQERERARAREREBEBEREQEQEROT76QN84PffP6eP0OjXj5+nj/CfBSJSHZD52eqZn1UeEP16AzI/W1Xzs5oDYoTSgMzPVtv8rNqAmKIxIPOzVTg/qzMgBhEQkbqA3F9bnffXKgyIWboCMj9btfOz2gJinKKAzM9W8/ysqoCYSEBEWgJyf22V31+rJyCGqgjI/Gz1z88qCYi5zgdkfrZGzM9qCIjRDgdkframzM86HhDTvby+vZ8+A4NZICICIiIgIgIiIiAiAiIiICICIiIgIgIiIiAiAiLimd+HG/TfjE+wQESqAzI//aoDol9vQOZnhN6AGKE0IPMzRWlATNEYkPkZpDEgBhHQ9e4zP6swoC9wf91KXUDT3Wp+VltA5mecroCmu9v8rKqAzM9ERQFNd8P5WQIi1BLQ9PvrnvOzegJiqIqAzM9cFQEx1/mAzM9o5wNiNM/8Rm4+P+t4QEznmV8iFoiIgIgIiIiAiAiIiICICIiIgIgIiIiAiAiIiFda1/KjesACEakOyPz0qw6Ifr0BmZ8RegNihNKAzM8UpQExRWNA5meQxoAY5KYBmZ+r1AU0/VPDu6kL6AnMz4W6AjI/43QF9ATm51pFAZmfiYoCegLzc7l7BcTlWgJ6wv1lfh6hJSCGqgjI/MxVERBznQ/I/Ix2PiBG+/qvtJqfh7JARLzSSsQCEREQEQERERARAREREBEBEREQEQERERARAREREBEBEREQEQERERARAREREBEBEREQEQERERARAREREBEBEREQEQERERARAREREBEBEREQEQERERARAREREBEBEREQEQER+QeqnW/1eqsZowAAAABJRU5ErkJggg==',data:{id:m.id}}))
})
self.addEventListener('notificationclick',e=>{
 e.notification.close()
 const id=e.notification.data?.id
 const url=root
 e.waitUntil((async()=>{for(const w of await clients.matchAll({type:'window',includeUncontrolled:true})){
 if(w.url.startsWith(root)&&w.navigate){try{let page=await w.navigate(url);if(page)return page.focus()}catch{}}
 }return clients.openWindow(url)})())
})

self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url)
 if(u.origin==='https://community.akamai.steamstatic.com' && u.pathname.startsWith('/economy/image/'))
 e.respondWith(caches.open('flipper-images').then(async c=>{
  const hit=await c.match(e.request)
  if(hit)return hit
  const res=await fetch(e.request)
  if(res.ok||res.type==='opaque')await c.put(e.request,res.clone())
  return res
 }))
})
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const key of await caches.keys())if(['flipper-demo1','flipper-demo2'].includes(key))await caches.delete(key)
 await self.clients.claim()
})()))
