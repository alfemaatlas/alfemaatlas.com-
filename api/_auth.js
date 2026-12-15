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

async function userFor(token){const {url,key}=supa();const r=await fetch(`${url}/auth/v1/user`,{headers:{apikey:key,Authorization:`Bearer ${token}`}});if(!r.ok)return null;const u=await r.json();return u?.id?u:null}

// Returns the signed-in user, or null. When `res` is given and the access token has expired,
// the session is renewed with the refresh token and new cookies are set on the response.
async function verify(req,res){
  const c=cookies(req);
  const token=decodeURIComponent(c.tms_session||'');
  if(token){const u=await userFor(token);if(u){u._token=token;return u}}
  const refresh=decodeURIComponent(c.tms_refresh||'');
  if(!refresh||!res)return null;
  const {url,key}=supa();
  const r=await fetch(`${url}/auth/v1/token?grant_type=refresh_token`,{method:'POST',headers:{apikey:key,'Content-Type':'application/json'},body:JSON.stringify({refresh_token:refresh})});
  const data=await r.json().catch(()=>({}));
  if(!r.ok||!data.access_token){clearSession(res,req);return null}
  setSession(res,req,data.access_token,data.refresh_token,data.expires_in);
  const u=data.user?.id?data.user:await userFor(data.access_token);if(u)u._token=data.access_token;return u;
}
function sameOrigin(req){const origin=req.headers.origin;if(!origin)return true;try{const url=new URL(origin);return url.host===req.headers.host&&['https:','http:'].includes(url.protocol)}catch{return false}}
function rateLimit(){/* TODO: enforce durable per-IP rate limits before public production use */}
module.exports={supa,verify,setSession,clearSession,sameOrigin,rateLimit};
