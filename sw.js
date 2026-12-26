/* Garde l'application sur l'appareil. Internet d'abord (3 s au plus), sinon la copie enregistrée. */
const V='cartonnage-82f6b1dcb1',F=['./','manifest.webmanifest','capybara-180.png','capybara-192.png','capybara-512.png','capybara-rond-192.png','capybara-rond-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('cartonnage-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||!q.url.startsWith(self.registration.scope)||q.url.includes('version.json'))return;const nav=q.mode==='navigate',key=nav?'./':q;
  e.respondWith((async()=>{const c=await caches.open(V),old=await c.match(key,{ignoreSearch:true}),net=(nav?fetch(q.url,{cache:'no-cache',credentials:'same-origin'}):fetch(q)).then(r=>{if(r.ok)c.put(key,r.clone());return r});
    if(!old)return net;net.catch(()=>{});return Promise.race([net.catch(()=>old),new Promise(r=>setTimeout(()=>r(old),3000))])})())});
