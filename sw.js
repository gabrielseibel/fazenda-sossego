/* Roça & Roll sem internet.
   - Página: com internet vem sempre a versão nova. A cópia guardada só entra se a rede falhar ou passar de ESPERA.
   - Fontes: guardadas uma vez. Se uma fonte mudar, mude o nome do arquivo.
   - Músicas: cada faixa é guardada na primeira vez que toca.
   O progresso do jogador fica no localStorage e não passa por aqui. */
const PAG='roca-pagina-1',MUS='roca-musica-1',ESPERA=3000;
const RAIZ=new URL('./',self.location).href;
const FONTES=['pixelify-sans-latin','pixelify-sans-latin-ext','pixelify-sans-cyrillic','silkscreen-400','silkscreen-700'].map(f=>RAIZ+'fonts/'+f+'.woff2');

self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(PAG);await c.addAll([RAIZ,...FONTES]);await self.skipWaiting()})()));
// o endereço github.io é dividido com outros projetos: apaga só caches antigos deste jogo
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('roca-')&&k!==PAG&&k!==MUS)await caches.delete(k);await self.clients.claim()})()));

self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET')return;const u=q.url.split(/[?#]/)[0];
 if(u===RAIZ||u===RAIZ+'index.html')e.respondWith(pagina(e));
 else if(u.startsWith(RAIZ+'fonts/')&&u.endsWith('.woff2'))e.respondWith(fonte(u));
 else if(u.startsWith(RAIZ+'music/'))e.respondWith(musica(e,u))});

async function pagina(e){const c=await caches.open(PAG),old=await c.match(RAIZ);
 const get=()=>fetch(RAIZ,{cache:'no-cache'}),ok=r=>r.ok&&!r.redirected&&(r.headers.get('content-type')||'').includes('text/html');
 if(!old){const r=await get();if(ok(r))e.waitUntil(c.put(RAIZ,r.clone()).catch(()=>{}));return r}
 // só troca a cópia depois que a página nova chegou inteira
 const nova=get().then(async r=>{if(!ok(r))return null;await c.put(RAIZ,r);return c.match(RAIZ)}).catch(()=>null);e.waitUntil(nova);
 return await Promise.race([nova,new Promise(r=>setTimeout(r,ESPERA,null))])||old}

async function fonte(u){const c=await caches.open(PAG),h=await c.match(u);if(h)return h;const r=await fetch(u);if(r.status===200)await c.put(u,r.clone());return r}

const baixando=new Map();
function faixa(u){if(!baixando.has(u))baixando.set(u,(async()=>{const c=await caches.open(MUS),h=await c.match(u);if(h)return h.blob();const r=await fetch(u);if(r.status!==200)throw new Error('música '+r.status);const b=await r.blob();
 await c.put(u,new Response(b,{headers:{'content-type':b.type}})).catch(()=>{});return b})().finally(()=>baixando.delete(u)));return baixando.get(u)}
// o tocador pede trechos do arquivo (o Safari exige): responde o trecho a partir da faixa inteira
async function musica(e,u){let b;try{const p=faixa(u);e.waitUntil(p.catch(()=>{}));b=await p}catch(_){return Response.error()}
 const h={'content-type':b.type||'audio/ogg','accept-ranges':'bytes'},m=/^bytes=(\d*)-(\d*)$/.exec(e.request.headers.get('range')||'');
 if(!m||(!m[1]&&!m[2]))return new Response(b,{headers:{...h,'content-length':b.size}});
 const n=b.size,a=m[1]?+m[1]:Math.max(0,n-m[2]),z=m[1]&&m[2]?Math.min(+m[2],n-1):n-1;
 if(a>z)return new Response(null,{status:416,headers:{'content-range':'bytes */'+n}});
 return new Response(b.slice(a,z+1),{status:206,headers:{...h,'content-length':z-a+1,'content-range':'bytes '+a+'-'+z+'/'+n}})}
