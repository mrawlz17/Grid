const VERSION='1.6.2', CACHE='grid-v'+VERSION;
const FILES=['./','./index.html','./style.css','./engine.js','./connect.js','./snake.js','./snake-ui.js','./merge.js','./merge-ui.js','./hockey.js','./hockey-ui.js','./app.js','./manifest.json','./icon-192.png','./icon-512.png'];
async function refresh(){
 const responses=await Promise.all(FILES.map(async f=>{const r=await fetch(new Request(f,{cache:'reload'}));if(!r.ok)throw Error('Download failed');return [f,r]}));
 const app=responses.find(([f])=>f==='./app.js')[1];
 if(!(await app.clone().text()).includes("const VERSION='"+VERSION+"'"))throw Error('Release mismatch');
 const c=await caches.open(CACHE);await Promise.all(responses.map(([f,r])=>c.put(f,r)));
}
self.addEventListener('install',e=>e.waitUntil(refresh()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{await self.clients.claim();await Promise.all((await caches.keys()).filter(k=>k.startsWith('grid-v')&&k!==CACHE).map(k=>caches.delete(k)))})()));
self.addEventListener('message',e=>{if(e.data?.type==='REFRESH')e.waitUntil((async()=>{try{await refresh();await self.skipWaiting();e.ports[0]?.postMessage({ok:true,version:VERSION})}catch{e.ports[0]?.postMessage({ok:false})}})())});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;const u=new URL(e.request.url);if(u.pathname.endsWith('/version.json')){e.respondWith(fetch(e.request,{cache:'no-store'}));return}e.respondWith((async()=>{const c=await caches.open(CACHE);if(e.request.mode==='navigate')return await c.match('./')||fetch(e.request);return await c.match(e.request)||fetch(e.request)})())});
