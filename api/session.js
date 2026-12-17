// Staff sign-in for the Smart TMS: password login, password reset, and two-step sign-in (authenticator app).
const {supa,verify,setSession,clearSession,sameOrigin,rateLimit}=require('./_auth');

const auth=async(path,{method='GET',token,body}={})=>{
  const {url,key}=supa();
  const r=await fetch(`${url}/auth/v1/${path}`,{method,headers:{apikey:key,Authorization:`Bearer ${token||key}`,'Content-Type':'application/json'},body:body?JSON.stringify(body):undefined});
  const data=await r.json().catch(()=>({}));
  return {ok:r.ok,status:r.status,data};
};
const validEmail=e=>typeof e==='string'&&e.length<=254&&/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e);
const validCode=c=>typeof c==='string'&&/^\d{6}$/.test(c.trim());
const TOO_MANY='Too many attempts. Please wait 15 minutes and try again.';

// Challenge + verify a TOTP factor; on success returns a new AAL2 session.
async function verifyFactor(token,factorId,code){
  const ch=await auth(`factors/${encodeURIComponent(factorId)}/challenge`,{method:'POST',token});
  if(!ch.ok||!ch.data.id)return null;
  const v=await auth(`factors/${encodeURIComponent(factorId)}/verify`,{method:'POST',token,body:{challenge_id:ch.data.id,code:code.trim()}});
  return v.ok&&v.data.access_token?v.data:null;
}

module.exports=async(req,res)=>{
  res.setHeader('Cache-Control','no-store');
  try{
    if(req.method==='GET'){
      const u=await verify(req,res,{allowAal1:true});
      if(!u)return res.status(401).json({authenticated:false});
      if(u._needsMfa)return res.status(401).json({authenticated:false,mfaRequired:true,email:u.email});
      return res.status(200).json({authenticated:true,email:u.email,mfa:{enabled:u._factors.length>0,factors:u._factors.map(f=>({id:f.id,name:f.friendly_name||'Authenticator app',created:f.created_at}))}});
    }
    if(req.method!=='POST'||!sameOrigin(req))return res.status(403).json({error:'Request denied'});
    const {action,email,password,code}=req.body||{};
    if(action==='logout'){clearSession(res,req);return res.status(200).json({ok:true})}
    const origin=`https://${req.headers['x-forwarded-host']||req.headers.host}`;

    if(action==='recover'){
      if(!validEmail(email))return res.status(400).json({error:'Enter a valid email address'});
      const rl=await rateLimit(req,'rec',null,{perIp:5,perUser:0});
      if(rl.blocked)return res.status(429).json({error:'Too many reset requests. Please wait 15 minutes and try again.'});
      await rl.fail(); // every reset request counts towards the limit
      const r=await auth(`recover?redirect_to=${encodeURIComponent(origin+'/tms-set-password.html')}`,{method:'POST',body:{email}});
      if(r.status===429)return res.status(429).json({error:'Too many reset requests. Please wait a while and try again.'});
      if(!r.ok)console.error('Recover error',r.status);
      return res.status(200).json({ok:true});
    }

    if(action==='set_password'){
      const {access_token,refresh_token}=req.body||{};
      if(typeof access_token!=='string'||typeof refresh_token!=='string'||access_token.length>4096||refresh_token.length>512)return res.status(400).json({error:'This link is not valid. Request a new one.'});
      if(typeof password!=='string'||password.length<8||password.length>72)return res.status(400).json({error:'Password must be 8 to 72 characters.'});
      const r=await auth('user',{method:'PUT',token:access_token,body:{password}});
      if(r.status===401||r.status===403)return res.status(401).json({error:'This link has expired. Request a new one.'});
      if(!r.ok)return res.status(400).json({error:r.data.msg||r.data.error_description||'Could not save this password. Try a different one.'});
      setSession(res,req,access_token,refresh_token,3600);
      return res.status(200).json({ok:true});
    }

    if(action==='login'){
      if(!validEmail(email)||typeof password!=='string'||password.length>256)return res.status(400).json({error:'Invalid login request'});
      const rl=await rateLimit(req,'login',email,{perIp:20,perUser:5});
      if(rl.blocked)return res.status(429).json({error:TOO_MANY});
      const r=await auth('token?grant_type=password',{method:'POST',body:{email,password}});
      if(!r.ok||!r.data.access_token){await rl.fail();return res.status(401).json({error:'Invalid email or password'})}
      setSession(res,req,r.data.access_token,r.data.refresh_token,r.data.expires_in);
      const factors=(r.data.user?.factors||[]).filter(f=>f.status==='verified'&&f.factor_type==='totp');
      return res.status(200).json({ok:true,email:r.data.user?.email,mfaRequired:factors.length>0});
    }

    // ---- Two-step sign-in (TOTP authenticator app) ----
    const u=await verify(req,res,{allowAal1:true});
    if(!u)return res.status(401).json({error:'Your session has expired. Please sign in again.'});

    if(action==='mfa_verify'){ // second step of sign-in
      if(!validCode(code))return res.status(400).json({error:'Enter the 6-digit code from your authenticator app.'});
      const rl=await rateLimit(req,'mfa',u.id,{perIp:20,perUser:5});
      if(rl.blocked)return res.status(429).json({error:TOO_MANY});
      for(const f of u._factors){const s=await verifyFactor(u._token,f.id,code);if(s){setSession(res,req,s.access_token,s.refresh_token,s.expires_in);return res.status(200).json({ok:true})}}
      await rl.fail();
      return res.status(401).json({error:'That code is not right. Check your app and try again.'});
    }

    // Everything below needs a fully signed-in session.
    if(u._needsMfa)return res.status(401).json({error:'Enter your two-step code first.'});

    if(action==='mfa_enroll'){
      // Clear any half-finished set-ups first, then start a new one.
      const me=await auth('user',{token:u._token});
      for(const f of (me.data.factors||[]).filter(f=>f.status!=='verified'))await auth(`factors/${encodeURIComponent(f.id)}`,{method:'DELETE',token:u._token});
      const r=await auth('factors',{method:'POST',token:u._token,body:{factor_type:'totp',friendly_name:'Smart TMS '+new Date().toISOString().slice(0,16).replace('T',' '),issuer:'Alfema Atlas Smart TMS'}});
      if(!r.ok||!r.data.totp)return res.status(400).json({error:r.data.msg||'Could not start two-step set-up.'});
      return res.status(200).json({ok:true,factorId:r.data.id,qr:r.data.totp.qr_code,secret:r.data.totp.secret});
    }

    if(action==='mfa_confirm'){
      const {factorId}=req.body||{};
      if(typeof factorId!=='string'||factorId.length>80||!validCode(code))return res.status(400).json({error:'Enter the 6-digit code from your authenticator app.'});
      const rl=await rateLimit(req,'mfa',u.id,{perIp:20,perUser:5});
      if(rl.blocked)return res.status(429).json({error:TOO_MANY});
      const s=await verifyFactor(u._token,factorId,code);
      if(!s){await rl.fail();return res.status(401).json({error:'That code is not right. Check the time on your phone and try again.'})}
      setSession(res,req,s.access_token,s.refresh_token,s.expires_in);
      return res.status(200).json({ok:true});
    }

    if(action==='mfa_remove'){
      const {factorId}=req.body||{};
      if(typeof factorId!=='string'||!u._factors.some(f=>f.id===factorId))return res.status(400).json({error:'Unknown authenticator.'});
      const r=await auth(`factors/${encodeURIComponent(factorId)}`,{method:'DELETE',token:u._token});
      if(!r.ok)return res.status(400).json({error:r.data.msg||'Could not remove two-step sign-in.'});
      return res.status(200).json({ok:true});
    }

    return res.status(400).json({error:'Unknown request'});
  }catch(e){console.error('Session error',e.message);return res.status(503).json({error:'Login service unavailable'})}
};
