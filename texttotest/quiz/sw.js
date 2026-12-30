// the quiz lives on abdul4rehman215.tech now: remove the offline copy of the old one
self.addEventListener('install',()=>self.skipWaiting())
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.map(x=>caches.delete(x)))).then(()=>self.registration.unregister()).then(()=>self.clients.matchAll({type:'window'})).then(c=>c.forEach(w=>w.navigate(w.url)))))
