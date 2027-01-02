const cacheName='cham-hoc-18'
self.addEventListener('install',e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(['./','index.html','cat.svg','scene.svg','icon.png','app.webmanifest','school.js','adventure.js','adventure.css','games.js','app.js','grading.js','gemini.js','classroom.json','access.js','jsQR.js','scan.js','accounts.js','wires.js'])).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(names=>Promise.all(names.filter(n=>n.startsWith('cham-hoc-')&&n!==cacheName).map(n=>caches.delete(n)))).then(()=>self.clients.claim())))
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url)
 if(u.origin!==location.origin||e.request.method!=='GET'||!/^\/(?:parts\/[0-9x-]+\.png|index.html|cat.svg|scene.svg|icon.png|app.webmanifest|adventure.js|adventure.css|games.js|school.js|app.js|grading.js|gemini.js|classroom.json|accounts.js|access.js|jsQR.js|scan.js|wires.js|[0-9_-]+\.(?:webp|pdf))?$/.test(u.pathname))return
 e.respondWith((async()=>{let c=await caches.open(cacheName),hit=await c.match(u.pathname)
 if(hit&&/\.(webp|pdf|png)$/.test(u.pathname))return hit
 try{let r=await fetch(e.request);if(r.status===200&&!r.redirected)await c.put(u.pathname,r.clone());return r}catch{return hit||Response.error()}})())
})
