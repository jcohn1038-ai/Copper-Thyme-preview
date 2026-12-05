/* Public shell only. Never cache private profile data or arbitrary requests. Bump cache version for every release that changes shell assets. */
const CACHE='ct-shell-v1.3-01';
const root=new URL('./',self.location.href);
const shell=['index.html','style.css','recipes.js','app.js'].map(p=>new URL(p,root).href);
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(shell))));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('ct-shell-')&&k!==CACHE)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==root.origin)return;const nav=e.request.mode==='navigate'&&(u.pathname===root.pathname||u.pathname===new URL('index.html',root).pathname);const key=nav?shell[0]:u.href;if(!shell.includes(key))return;e.respondWith((async()=>{const cache=await caches.open(CACHE);return (await cache.match(key))||fetch(e.request)})())});
