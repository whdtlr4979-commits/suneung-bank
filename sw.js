/* 기출각 서비스 워커: 앱 설치(홈 화면에 추가)와 한 번 본 화면 · 문항을 인터넷 없이도 열 수 있게 해요.
   - 화면 · 스크립트 · 데이터: 항상 새로 받아 오고, 인터넷이 끊겼을 때만 저장본을 써요 (업데이트가 바로 보여요)
   - 문항 · 해설 이미지 · 글꼴: 저장본을 먼저 보여 주고 뒤에서 새로 받아 둬요 */
const V = 'v2';
const CORE = 'qb-core-' + V, MEDIA = 'qb-media-' + V, MAX_MEDIA = 2500;

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CORE).then(c => c.addAll(['./', 'student.html', 'css/style.css', 'img/logo.svg'])).catch(() => {}));
  self.skipWaiting();
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('qb-') && k !== CORE && k !== MEDIA).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

async function networkFirst(req){
  const c = await caches.open(CORE);
  try {
    const res = await fetch(req);
    if (res.ok) c.put(req, res.clone());
    return res;
  } catch (err) {
    const hit = await c.match(req) || await c.match(req, {ignoreSearch: true});
    if (hit) return hit;
    if (req.mode === 'navigate') return (await c.match(new URL(req.url).pathname.endsWith('student.html') ? 'student.html' : './')) || Response.error();
    throw err;
  }
}
let puts = 0;
async function trim(c){
  const ks = await c.keys();
  for (let i = 0; i < ks.length - MAX_MEDIA; i++) await c.delete(ks[i]);
}
async function staleWhileRevalidate(e){
  const c = await caches.open(MEDIA), hit = await c.match(e.request);
  const net = fetch(e.request).then(res => {
    if (res.ok) { c.put(e.request, res.clone()); if (++puts % 50 === 0) trim(c); }
    return res;
  });
  if (hit) { e.waitUntil(net.catch(() => {})); return hit; }
  return net;
}

self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin) return;
  if (/\/(img|fonts)\//.test(url.pathname) && !url.pathname.endsWith('.svg')) e.respondWith(staleWhileRevalidate(e));
  else e.respondWith(networkFirst(req));
});
