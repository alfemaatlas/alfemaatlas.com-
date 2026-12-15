const crypto=require('crypto');
const supa=()=>{const url=process.env.SUPABASE_URL, key=process.env.SUPABASE_ANON_KEY;if(!url||!key)throw Error('Authentication not configured');return {url:url.replace(/\/$/,''),key}};
const cookies=req=>Object.fromEntries((req.headers.cookie||'').split(';').map(x=>x.trim().split(/=(.*)/s).slice(0,2)).filter(x=>x.length===2));
const secure=req=>process.env.VERCEL||req.headers['x-forwarded-proto']==='https';
const setCookie=(res,req,token,maxAge)=>{const flags=`HttpOnly; SameSite=Strict; Path=/; Max-Age=${maxAge}${secure(req)?'; Secure':''}`;res.setHeader('Set-Cookie',`tms_session=${encodeURIComponent(token||'')}; ${flags}`)};
async function verify(req){const token=decodeURIComponent(cookies(req).tms_session||'');if(!token)return null;const {url,key}=supa();const response=await fetch(`${url}/auth/v1/user`,{headers:{apikey:key,Authorization:`Bearer ${token}`}});if(!response.ok)return null;const user=await response.json();return user?.id?user:null}
function sameOrigin(req){const origin=req.headers.origin;if(!origin)return true;try{const url=new URL(origin);return url.host===req.headers.host&&['https:','http:'].includes(url.protocol)}catch{return false}}
function rateLimit(){/* TODO: enforce durable per-IP rate limits before public production use */}
module.exports={supa,verify,setCookie,sameOrigin,rateLimit};
