/* Aero-One Training Portal — keeps the app working offline (with offline practice switched on). */
const C="aero-app-v1";
self.addEventListener("install",e=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{
  const r=e.request;if(r.method!=="GET")return;
  const u=new URL(r.url),same=u.origin===self.location.origin;
  const lib=u.hostname==="www.gstatic.com"||u.hostname==="fonts.googleapis.com"||u.hostname==="fonts.gstatic.com";
  if(same&&(r.mode==="navigate"||/\.(html|js)$/.test(u.pathname)||u.pathname.endsWith("/"))){
    if(u.pathname.endsWith("/sw.js"))return;
    const key=u.origin+u.pathname;
    e.respondWith(fetch(r).then(res=>{if(res.ok&&(!u.search||r.mode==="navigate")){const cp=res.clone();caches.open(C).then(c=>c.put(key,cp));}return res;})
      .catch(()=>caches.open(C).then(c=>c.match(key)).then(m=>m||caches.match(r,{ignoreSearch:true}))));return;}
  if(lib){e.respondWith(caches.open(C).then(c=>c.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok||res.type==="opaque")c.put(r,res.clone());return res;}))));}
});
