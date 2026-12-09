/* Roop Studio service worker: offline cache + cross-origin isolation (lets the AI use every CPU core) */
const V='roop-v29';
const SHELL=['./','./index.html','./manifest.json','./vendor/bgremove.js','./vendor/jpegstream.js','./icons/icon-192.png','./icons/icon-180.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).catch(()=>{}))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V&&!k.startsWith('roop-ai')).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
function isolate(res){
  if(!res||res.status===0||res.type==='opaque')return res;
  const h=new Headers(res.headers);
  h.set('Cross-Origin-Embedder-Policy','require-corp');
  h.set('Cross-Origin-Opener-Policy','same-origin');
  h.set('Cross-Origin-Resource-Policy','cross-origin');
  return new Response(res.body,{status:res.status,statusText:res.statusText,headers:h});
}
/* big AI files (models, runtimes) live in their own cache that survives app updates */
const AI=/\/(vendor\/ort|vendor\/models|bg)\//;
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
  if(r.mode==='navigate'){e.respondWith(fetch(r).then(res=>{const c=res.clone();caches.open(V).then(x=>x.put('./index.html',c));return isolate(res)}).catch(()=>caches.match('./index.html').then(isolate)));return}
  const same=u.origin===location.origin,ok=same||['images.unsplash.com','fonts.gstatic.com','fonts.googleapis.com'].includes(u.hostname);
  if(!ok)return;
  /* lists like bg/resources.json change between versions: always fetch them fresh (cached copy only when offline) */
  if(same&&/\.json$/.test(u.pathname)){e.respondWith(fetch(r,{cache:'no-cache'}).then(res=>{if(res.ok){const c=res.clone();caches.open(V).then(x=>x.put(r,c))}return isolate(res)}).catch(()=>caches.match(r).then(isolate)));return}
  const store=same&&AI.test(u.pathname)?'roop-ai-1':V;
  e.respondWith(caches.open(store).then(c=>c.match(r).then(hit=>hit||fetch(r).then(res=>{if(res.ok)c.put(r,res.clone());return res}))).then(isolate));
});
