// PhysioLike offline cache: app shell and content, network first so updates show up, cache as fallback.
const C='physiolike-v18';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','cards-physiology.json','cards-histology.json','cards-pharmacology.json','summaries-physiology.json','summaries-histology.json','summaries-pharmacology.json','atlas-histology.json','class-physiology.json','class-physiology-curs.json','class-histology.json','class-pharmacology.json','manifest.webmanifest','icon-192.png']).catch(()=>{})))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(/\.mp3$/.test(u.pathname))return;
 if(u.origin===location.origin&&/\.(jpg|png)$/.test(u.pathname)){e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{const cp=res.clone();caches.open(C).then(c=>c.put(r,cp));return res})));return}
 if(u.origin!==location.origin&&!/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))return;
 e.respondWith(fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('index.html'))))});
