const supa=()=>{const url=process.env.SUPABASE_URL, key=process.env.SUPABASE_ANON_KEY;if(!url||!key)throw Error('Authentication not configured');return {url:url.replace(/\/$/,''),key}};
const cookies=req=>Object.fromEntries((req.headers.cookie||'').split(';').map(x=>x.trim().split(/=(.*)/s).slice(0,2)).filter(x=>x.length===2));
const secure=req=>process.env.VERCEL||req.headers['x-forwarded-proto']==='https';

// Staff stay signed in while they keep using the TMS: the access token lasts 1 hour and is
// renewed automatically with the refresh token, which expires after 12 hours without use.
const ACCESS_MAX_AGE=3600;
const REFRESH_MAX_AGE=12*3600;
const cookie=(req,name,value,maxAge)=>`${name}=${encodeURIComponent(value||'')}; HttpOnly; SameSite=Strict; Path=/; Max-Age=${maxAge}${secure(req)?'; Secure':''}`;
const setSession=(res,req,access,refresh,expiresIn)=>res.setHeader('Set-Cookie',[
  cookie(req,'tms_session',access,access?Math.min(expiresIn||ACCESS_MAX_AGE,ACCESS_MAX_AGE):0),
  cookie(req,'tms_refresh',refresh,refresh?REFRESH_MAX_AGE:0)
]);
const clearSession=(res,req)=>setSession(res,req,'','',0);

async function userFor(token){const {url,key}=supa();const r=await fetch(`${url}/auth/v1/user`,{headers:{apikey:key,Authorization:`Bearer ${token}`}});if(!r.ok)return null;const u=await r.json();return u?.id?mark(u,token):null}
// Two-step sign-in: a user with a verified authenticator app must reach AAL2 before using the TMS.
const aalOf=token=>{try{return JSON.parse(Buffer.from(String(token).split('.')[1],'base64url').toString()).aal||'aal1'}catch{return 'aal1'}};
function mark(u,token){u._token=token;u._aal=aalOf(token);u._factors=(u.factors||[]).filter(f=>f.status==='verified'&&f.factor_type==='totp');u._needsMfa=u._factors.length>0&&u._aal!=='aal2';return u}

// Returns the signed-in user, or null. When `res` is given and the access token has expired,
// the session is renewed with the refresh token and new cookies are set on the response.
async function verify(req,res,opts={}){const ok=u=>u&&(!u._needsMfa||opts.allowAal1)?u:null;
  const c=cookies(req);
  const token=decodeURIComponent(c.tms_session||'');
  if(token){const u=await userFor(token);if(u)return ok(u)}
  const refresh=decodeURIComponent(c.tms_refresh||'');
  if(!refresh||!res)return null;
  const {url,key}=supa();
  const r=await fetch(`${url}/auth/v1/token?grant_type=refresh_token`,{method:'POST',headers:{apikey:key,'Content-Type':'application/json'},body:JSON.stringify({refresh_token:refresh})});
  const data=await r.json().catch(()=>({}));
  if(!r.ok||!data.access_token){clearSession(res,req);return null}
  setSession(res,req,data.access_token,data.refresh_token,data.expires_in);
  const u=data.user?.id?mark(data.user,data.access_token):await userFor(data.access_token);return ok(u);
}
function sameOrigin(req){const origin=req.headers.origin;if(!origin)return true;try{const url=new URL(origin);return url.host===req.headers.host&&['https:','http:'].includes(url.protocol)}catch{return false}}
// Durable rate limiting for sign-in, password reset and two-step codes. Failed attempts are counted in
// Supabase (public.tms_login_guard) per hashed IP and per hashed IP+email, over a rolling 15 minutes.
const crypto=require('crypto');
const clientIp=req=>String(req.headers['x-real-ip']||String(req.headers['x-forwarded-for']||'').split(',')[0]||req.socket?.remoteAddress||'unknown').trim();
const hashKey=(kind,...parts)=>kind+':'+crypto.createHash('sha256').update((process.env.SUPABASE_URL||'')+'|'+parts.join('|').toLowerCase()).digest('hex').slice(0,40);
async function guard(key,record){try{const {url,key:anon}=supa();const r=await fetch(`${url}/rest/v1/rpc/tms_login_guard`,{method:'POST',headers:{apikey:anon,Authorization:`Bearer ${anon}`,'Content-Type':'application/json'},body:JSON.stringify({p_key:key,p_record:!!record})});if(!r.ok)return 0;return Number(await r.json())||0}catch{return 0}}
async function rateLimit(req,kind,email,limits={perIp:20,perUser:5}){const ip=clientIp(req);const kIp=hashKey(kind+'ip',ip),kUser=email?hashKey(kind+'u',ip,email):null;
  const [a,b]=await Promise.all([guard(kIp,false),kUser?guard(kUser,false):0]);
  return {blocked:a>=limits.perIp||!!kUser&&b>=limits.perUser,fail:()=>Promise.all([guard(kIp,true),kUser?guard(kUser,true):null])}}
module.exports={supa,verify,setSession,clearSession,sameOrigin,rateLimit};
