/* 인터넷이 되면 늘 새 파일을 받고, 안 되면 저장해 둔 파일로 열어요 */
const BOX='math-quest';
const FILES=['./','qr.js','manifest.webmanifest','icon-192.png','icon-512.png'];
/* 게임 화면(./)을 꼭 받아야 설치가 끝나요. 그림이나 QR은 나중에 받아도 돼요 */
self.addEventListener('install',e=>{e.waitUntil((async()=>{const box=await caches.open(BOX),add=f=>box.add(new Request(f,{cache:'no-cache'}));await add('./');await Promise.allSettled(FILES.slice(1).map(add));await self.skipWaiting()})())});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
 const mine=u.origin===location.origin,font=/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);if(!mine&&!font)return;
 const key=mine?u.origin+u.pathname.replace(/index\.html$/,''):q;
 e.respondWith((async()=>{const box=await caches.open(BOX),old=await box.match(key);
  const net=(mine?fetch(u.href,{cache:'no-cache'}):fetch(q)).then(r=>{if(r.ok||r.type==='opaque'){const p=box.put(key,r.clone()).catch(()=>{});try{e.waitUntil(p)}catch(x){}}return r});
  if(!old)return net;if(font){net.catch(()=>{});return old}
  const slow=new Promise(r=>setTimeout(r,5000,null));
  try{const r=await Promise.race([net,slow]);if(r&&r.ok)return r;net.catch(()=>{});return old}catch(x){return old}})())});
