import {createHmac,randomBytes,timingSafeEqual} from 'node:crypto';
import {redisStore,MetricError,fail} from './store.mjs';
export const SECTIONS=['galeria','introducao','planos','garantia','faq','demonstracoes','conteudo','historias','diferenciais','beneficios','rotina','extras','resumo','rodape'];
export const CTAS=['base','completo','fixo','checkout','galeria','faq'];
export const SOURCES=['direto','facebook','instagram','google','tiktok','outro'];
const devices=['mobile','tablet','desktop'];
const sign=(s,c)=>createHmac('sha256',c.secret).update(s).digest('hex');
const equal=(a,b)=>{const x=Buffer.from(a||''),y=Buffer.from(b||'');return x.length>0&&x.length===y.length&&timingSafeEqual(x,y);};
export const dayOf=at=>new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Sao_Paulo'}).format(at);
export function response(body,status=200,headers={}){return new Response(JSON.stringify(body),{status,headers:{'Content-Type':'application/json; charset=utf-8','Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff',...headers}});}
export function config(env=process.env){
 const origin=env.MENTES_ORIGIN,secret=env.MENTES_ANALYTICS_SECRET,password=env.MENTES_ADMIN_PASSWORD;
 if(!/^https:\/\/[^/]+$/.test(origin||'')||secret?.length<48||!secret||password?.length<32||!password)fail(503,'CONFIGURATION');
 return {origin,secret,password,local:false,store:redisStore(env)};
}
function originCheck(req,c,required=false){const o=req.headers.get('origin');if(req.headers.get('sec-fetch-site')==='cross-site'||(o&&o!==c.origin)||(required&&o!==c.origin))fail(403,'ORIGIN');}
async function body(req){if(!req.headers.get('content-type')?.startsWith('application/json'))fail(415,'FORMAT');const text=await req.text();if(Buffer.byteLength(text)>12000)fail(413,'TOO_LARGE');try{return JSON.parse(text);}catch{fail(400,'INVALID_INPUT');}}
function cookie(req){return (req.headers.get('cookie')||'').split(';').map(s=>s.trim()).find(s=>s.startsWith('mentes-admin='))?.slice(13)||'';}
function isAdmin(req,c,now){const value=cookie(req),[nonce,expiry,sig]=value.split('.');return /^[a-f0-9]{48}$/.test(nonce||'')&&Number(expiry)>now&&Number(expiry)<=now+8*3600000&&equal(sig,sign('admin:'+nonce+'.'+expiry+':'+c.password,c));}
function adminCookie(c,now){const value=randomBytes(24).toString('hex')+'.'+(now+8*3600000);return 'mentes-admin='+value+'.'+sign('admin:'+value+':'+c.password,c)+'; Path=/; HttpOnly; SameSite=Strict; Max-Age=28800'+(c.local?'':'; Secure');}
export function issue(c,now){const value=randomBytes(24).toString('hex')+'.'+now;return value+'.'+sign('visit:'+value,c);}
function identity(token,c,now){const [id,t,sig,...extra]=String(token||'').split('.');if(extra.length||!/^[a-f0-9]{48}$/.test(id||'')||!/^\d{13}$/.test(t||'')||Number(t)>now+60000||Number(t)<now-86400000||!equal(sig,sign('visit:'+id+'.'+t,c)))fail(401,'INVALID_TOKEN');return {id:sign('record:'+id+'.'+t,c),startedAt:Number(t),day:dayOf(Number(t))};}
const integer=(v,min,max)=>Number.isInteger(v)&&v>=min&&v<=max;
export function sanitize(r,who,now){
 if(!r||typeof r!=='object'||Array.isArray(r)||Object.keys(r).some(k=>!['seq','variant','device','source','pageViews','sections','lastSection','ctas','ctaViews','closed','engagedMs','depth'].includes(k)))fail(400,'INVALID_INPUT');
 const unique=(a,allowed)=>{if(!Array.isArray(a)||a.length>allowed.length||a.some(x=>!allowed.includes(x)))fail(400,'INVALID_INPUT');return [...new Set(a)];};
 if(!integer(r.seq,1,10000)||!['principal','2'].includes(r.variant)||!devices.includes(r.device)||!SOURCES.includes(r.source)||!integer(r.pageViews,1,100)||!integer(r.engagedMs,0,86400000)||!integer(r.depth,0,100)||typeof r.closed!=='boolean'||(r.lastSection!==null&&!SECTIONS.includes(r.lastSection)))fail(400,'INVALID_INPUT');
 if(!r.ctas||typeof r.ctas!=='object'||Array.isArray(r.ctas)||Object.entries(r.ctas).some(([k,v])=>!CTAS.includes(k)||!integer(v,0,100)))fail(400,'INVALID_INPUT');
 return {...r,sections:unique(r.sections,SECTIONS),ctaViews:unique(r.ctaViews,CTAS),startedAt:who.startedAt,updatedAt:now};
}
export function aggregate(records,{from,to,variant='all',device='all',source='all',now=Date.now()}={}){
 const rows=records.filter(r=>(!from||dayOf(r.startedAt)>=from)&&(!to||dayOf(r.startedAt)<=to)&&(variant==='all'||r.variant===variant)&&(device==='all'||r.device===device)&&(source==='all'||r.source===source));
 const checkout=r=>r.ctas.checkout>0,clicked=r=>['base','completo','fixo'].some(k=>r.ctas[k]>0),settled=r=>r.closed||r.updatedAt<now-5*60000;
 const count=fn=>rows.filter(fn).length,rate=(n,d)=>d?Math.round(n/d*1000)/10:null;
 const days=[];if(from&&to)for(let t=Date.parse(from+'T12:00:00Z');t<=Date.parse(to+'T12:00:00Z');t+=86400000)days.push(new Date(t).toISOString().slice(0,10));
 const sections=SECTIONS.map(id=>({id,seen:count(r=>r.sections.includes(id)),exits:count(r=>settled(r)&&r.lastSection===id&&!checkout(r))}));
 const ctas=CTAS.map(id=>({id,views:count(r=>r.ctaViews.includes(id)),sessions:count(r=>r.ctas[id]>0),clicks:rows.reduce((n,r)=>n+(r.ctas[id]||0),0)}));
 return {generatedAt:now,storage:'persistent',sessions:rows.length,pageViews:rows.reduce((n,r)=>n+r.pageViews,0),active:count(r=>!settled(r)),clicked:count(clicked),checkout:count(checkout),checkoutRate:rate(count(checkout),rows.length),averageSeconds:rows.length?Math.round(rows.reduce((n,r)=>n+r.engagedMs,0)/rows.length/1000):0,averageDepth:rows.length?Math.round(rows.reduce((n,r)=>n+r.depth,0)/rows.length):0,sections,ctas,daily:days.map(day=>({day,sessions:count(r=>dayOf(r.startedAt)===day),checkout:count(r=>dayOf(r.startedAt)===day&&checkout(r))})),sources:SOURCES.map(id=>({id,sessions:count(r=>r.source===id)})),devices:devices.map(id=>({id,sessions:count(r=>r.device===id)})),variants:['principal','2'].map(id=>({id,sessions:count(r=>r.variant===id),checkout:count(r=>r.variant===id&&checkout(r))})),checkoutConfirmed:null,purchases:null};
}
export async function handle(req,{c,now=Date.now()}={}){
 try{
  c||=config();originCheck(req,c);const url=new URL(req.url),action=url.searchParams.get('action'),admin=url.pathname==='/api/admin';
  if(admin){
   if(action==='login'){
    if(req.method!=='POST')fail(405,'METHOD');originCheck(req,c,true);await c.store.limit('login',8,900);const data=await body(req);
    if(!equal(data.password,c.password))fail(401,'AUTH_REQUIRED');return response({authenticated:true},200,{'Set-Cookie':adminCookie(c,now)});
   }
   if(c.local&&!isAdmin(req,c,now)&&action==='session')return response({authenticated:true,local:true,csrf:null},200,{'Set-Cookie':adminCookie(c,now)});
   if(!isAdmin(req,c,now))fail(401,'AUTH_REQUIRED');
   const csrf=sign('csrf:'+cookie(req),c);
   if(action==='logout'){
    if(req.method!=='POST')fail(405,'METHOD');originCheck(req,c,true);if(!equal(req.headers.get('x-mentes-csrf'),csrf))fail(403,'CSRF');return response({authenticated:false},200,{'Set-Cookie':'mentes-admin=; Path=/; HttpOnly; SameSite=Strict; Max-Age=0'+(c.local?'':'; Secure')});
   }
   if(req.method!=='GET')fail(405,'METHOD');if(action==='session')return response({authenticated:true,local:c.local,csrf});if(action!=='stats')fail(404,'NOT_FOUND');
   const from=url.searchParams.get('from')||dayOf(now),to=url.searchParams.get('to')||dayOf(now);
   if(![from,to].every(v=>/^\d{4}-\d{2}-\d{2}$/.test(v)&&new Date(v+'T12:00:00Z').toISOString().slice(0,10)===v)||from>to||to>dayOf(now)||Date.parse(to)-Date.parse(from)>29*86400000)fail(400,'DATE_RANGE');
   const filters={variant:url.searchParams.get('variant')||'all',device:url.searchParams.get('device')||'all',source:url.searchParams.get('source')||'all'};
   if(!['all','principal','2'].includes(filters.variant)||!['all',...devices].includes(filters.device)||!['all',...SOURCES].includes(filters.source))fail(400,'FILTER');
   const days=[];for(let t=Date.parse(from+'T12:00:00Z');t<=Date.parse(to+'T12:00:00Z');t+=86400000)days.push(new Date(t).toISOString().slice(0,10));
   const result=await c.store.read(days);return response({...aggregate(result.records,{...filters,from,to,now}),limited:result.limited,local:c.local});
  }
  if(req.method!=='POST')fail(405,'METHOD');originCheck(req,c,true);
  if(isAdmin(req,c,now)||req.headers.get('dnt')==='1'||req.headers.get('sec-gpc')==='1'||/bot|crawler|spider|headless/i.test(req.headers.get('user-agent')||''))return response({disabled:true});
  if(action==='session'){await c.store.limit('sessions',5000,3600);return response({token:issue(c,now),expiresAt:now+86400000});}
  const data=await body(req),who=identity(data.token,c,now),record=sanitize(data.record,who,now);
  await c.store.limit('collect:'+who.id,700,3600);await c.store.write(who,record);return response({received:true});
 }catch(e){return response({error:e instanceof MetricError?e.code:'UNAVAILABLE'},e instanceof MetricError?e.status:503);}
}
