const C='ghinhanh-v18';
const F=['./','index.html','style.css','app.js','sync.js','firebase-config.js','manifest.json','icon-192.png','icon-512.png','apple-touch-icon.png','apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url),same=u.origin===location.origin;
  /* không lưu đệm các yêu cầu dữ liệu của Firebase */
  if(!same&&!/^(fonts\.(googleapis|gstatic)|www\.gstatic)\.com$/.test(u.hostname))return;
  e.respondWith(caches.match(r).then(hit=>{
    /* file của app: trả bản đã lưu ngay, đồng thời tải bản mới ngầm. Font ngoài: lưu lần đầu rồi dùng mãi */
    if(hit&&!same)return hit;
    const net=fetch(r).then(res=>{
      if(res&&(res.ok||res.type==='opaque')){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}
      return res;
    }).catch(()=>hit||caches.match('index.html'));
    return hit||net;
  }));
});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window'}).then(l=>l[0]?l[0].focus():clients.openWindow('./')))});
