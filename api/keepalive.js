// Daily keep-alive, run by Vercel Cron (see vercel.json). Supabase free projects pause after
// 7 days without activity; this makes one small database request a day so the TMS never pauses.
// It only reads with the public anon key. Anonymous access to the TMS tables is revoked, so Postgres
// answers "permission denied" (401): the request still reaches the database, which counts as activity.
module.exports=async(req,res)=>{
  res.setHeader('Cache-Control','no-store');
  const url=(process.env.SUPABASE_URL||'').replace(/\/$/,''),key=process.env.SUPABASE_ANON_KEY;
  if(!url||!key)return res.status(500).json({ok:false,error:'Supabase not configured'});
  try{
    const r=await fetch(`${url}/rest/v1/tms_settings?select=id&limit=1`,{headers:{apikey:key,Authorization:`Bearer ${key}`}});
    res.status(r.status<500?200:502).json({ok:r.status<500,databaseReached:r.status<500,status:r.status,at:new Date().toISOString()});
  }catch(e){res.status(502).json({ok:false,error:String(e.message||e)})}
};
