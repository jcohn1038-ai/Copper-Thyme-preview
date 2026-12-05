/* Cache only the public application shell and explicitly scoped public assets. */
const root=new URL('./',self.location.href);
// New prefix deliberately avoids legacy workers' origin-wide ct-shell-* cleanup.
const PREFIX='ct-scope:'+encodeURIComponent(root.pathname)+':';
const CACHE=PREFIX+'v1.8-italian-03';
const shell=['index.html','style.css','recipes.js','app.js','manifest.webmanifest','icon.svg'].map(p=>new URL(p,root).href);
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll(shell.map(url=>new Request(url,{cache:'reload'})));await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith(PREFIX)&&k!==CACHE)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('message',e=>{if(e.data?.type!=='CT_CACHE_STATUS')return;e.waitUntil((async()=>{const c=await caches.open(CACHE);const matches=await Promise.all(shell.map(p=>c.match(p)));e.ports[0]?.postMessage({ready:matches.every(Boolean),version:CACHE})})())});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==root.origin)return;
const nav=e.request.mode==='navigate'&&(u.pathname===root.pathname||u.pathname===new URL('index.html',root).pathname);const key=nav?shell[0]:u.origin+u.pathname;
if(shell.includes(key)){e.respondWith((async()=>{const c=await caches.open(CACHE);const cached=await c.match(key);return cached||fetch(e.request)})());return}
const rel=u.pathname.startsWith(root.pathname)?u.pathname.slice(root.pathname.length):'';if(!/^(pdfs\/[a-z0-9-]+\.pdf|media\/[a-z0-9/_-]+\.(webp|jpg|jpeg|png))$/i.test(rel))return;
e.respondWith((async()=>{const c=await caches.open(CACHE);const cached=await c.match(key);if(cached)return cached;const response=await fetch(e.request);if(response.ok&&(!rel.endsWith('.pdf')||response.headers.get('content-type')?.includes('pdf')))await c.put(key,response.clone());return response})())});
