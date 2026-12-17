// Shared Smart TMS data (pricing settings and saved jobs) stored in Supabase.
// Requests run as the signed-in staff member, so Supabase row-level security applies.
const {supa,verify,sameOrigin}=require('./_auth');
const MAX_JOB_BYTES=50000, MAX_SETTINGS_BYTES=50000, MAX_IMPORT=500;

async function rest(user,path,options={}){
  const {url,key}=supa();
  const r=await fetch(`${url}/rest/v1/${path}`,{...options,headers:{apikey:key,Authorization:`Bearer ${user._token}`,'Content-Type':'application/json',Prefer:'return=representation',...(options.headers||{})}});
  const text=await r.text();let body=null;try{body=text?JSON.parse(text):null}catch{body=text}
  if(!r.ok){const err=Error((body&&(body.message||body.hint))||`Database error ${r.status}`);err.status=r.status;throw err}
  return body;
}
const jobOut=row=>({...(row.data||{}),id:row.id,created:row.data?.created||row.created_at,savedBy:row.created_by_email||''});
const size=o=>Buffer.byteLength(JSON.stringify(o));
// Fleet rows: a driver + van with their current location, home base and status.
const VANS=['Small Van','Midi','SWB','MWB','LWB'],STATUS=['available','busy','off'];
const fleetOut=row=>({...(row.data||{}),id:row.id,updatedAt:row.updated_at,updatedBy:row.updated_by||''});
const cleanVan=v=>{if(!v||typeof v!=='object')return null;const t=(x,n)=>typeof x==='string'?x.trim().slice(0,n):'';const out={driver:t(v.driver,60),van:VANS.includes(v.van)?v.van:'',reg:t(v.reg,12).toUpperCase(),location:t(v.location,80),home:t(v.home,80),status:STATUS.includes(v.status)?v.status:'available',notes:t(v.notes,200),phone:t(v.phone,30)};return out.driver&&out.van?out:null};
const validSettings=s=>s&&typeof s==='object'&&!Array.isArray(s)&&s.rates&&typeof s.rates==='object';

module.exports=async(req,res)=>{
  res.setHeader('Cache-Control','no-store');
  try{
    if(!sameOrigin(req))return res.status(403).json({error:'Forbidden'});
    const user=await verify(req,res);
    if(!user)return res.status(401).json({error:'Please sign in'});
    if(req.method==='GET'){
      const opt=p=>p.catch(()=>null); // newer tables are optional so the TMS still loads without them
      const [settings,jobs,isAdmin,log,fleet,customers,enquiries]=await Promise.all([
        rest(user,'tms_settings?id=eq.1&select=data,updated_at,updated_by'),
        rest(user,'tms_jobs?select=id,created_at,created_by_email,data&order=created_at.desc&limit=1000'),
        opt(rest(user,'rpc/tms_is_admin',{method:'POST',body:'{}'})),
        opt(rest(user,'tms_settings_log?select=id,changed_at,changed_by,changes&order=changed_at.desc&limit=40')),
        opt(rest(user,'tms_fleet?select=id,data,updated_at,updated_by&order=id.asc&limit=200')),
        opt(rest(user,'tms_customers?select=key,data,updated_at,updated_by&limit=1000')),
        opt(rest(user,'tms_enquiries?select=id,created_at,kind,data,status,handled_by,handled_at&order=created_at.desc&limit=300'))
      ]);
      const backups=isAdmin===true?await opt(rest(user,'tms_backups?select=id,taken_at,job_count&order=taken_at.desc&limit=12')):null;
      const s=settings&&settings[0];
      return res.status(200).json({settings:s?s.data:null,settingsUpdated:s?{at:s.updated_at,by:s.updated_by}:null,jobs:(jobs||[]).map(jobOut),isAdmin:isAdmin===true,email:user.email||'',settingsLog:log||[],backups:backups||[],fleet:(fleet||[]).map(fleetOut),enquiries:enquiries||[],customers:(customers||[]).map(c=>({...(c.data||{}),key:c.key,updatedAt:c.updated_at,updatedBy:c.updated_by||''}))});
    }
    if(req.method!=='POST')return res.status(405).json({error:'Method not allowed'});
    const {action}=req.body||{};
    if(action==='saveSettings'){
      const {settings}=req.body;
      if(!validSettings(settings)||size(settings)>MAX_SETTINGS_BYTES)return res.status(400).json({error:'Invalid settings'});
      if(await rest(user,'rpc/tms_is_admin',{method:'POST',body:'{}'}).catch(()=>false)!==true)return res.status(403).json({error:'Only admins can change settings'});
      const rows=await rest(user,'tms_settings?on_conflict=id',{method:'POST',headers:{Prefer:'resolution=merge-duplicates,return=representation'},body:JSON.stringify({id:1,data:settings,updated_at:new Date().toISOString(),updated_by:user.email||''})});
      return res.status(200).json({ok:true,settings:rows[0].data});
    }
    if(action==='addJob'||action==='importJobs'){
      const list=action==='addJob'?[req.body.job]:req.body.jobs;
      if(!Array.isArray(list)||!list.length||list.length>MAX_IMPORT||list.some(j=>!j||typeof j!=='object'||Array.isArray(j)||size(j)>MAX_JOB_BYTES))return res.status(400).json({error:'Invalid job data'});
      const rows=await rest(user,'tms_jobs?select=id,created_at,created_by_email,data',{method:'POST',body:JSON.stringify(list.map(j=>{const {id,savedBy,...data}=j;return {data,...(data.created&&!isNaN(Date.parse(data.created))?{created_at:new Date(data.created).toISOString()}:{})}}))});
      return res.status(200).json({ok:true,jobs:rows.map(jobOut)});
    }
    if(action==='setOutcome'){
      // Record what happened to a quote: won / lost / no reply, with prices. Merges into the saved job.
      const id=Number(req.body.id),o=req.body.outcome;
      const okNum=v=>v===null||v===undefined||v===''||Number.isFinite(Number(v))&&Number(v)>=0&&Number(v)<1e6;
      if(!Number.isInteger(id)||id<=0||!o||typeof o!=='object'||!['won','lost','noreply',''].includes(o.status)||!okNum(o.bid)||!okNum(o.agreed)||!okNum(o.winning)||(o.note!=null&&(typeof o.note!=='string'||o.note.length>300)))return res.status(400).json({error:'Invalid outcome'});
      const rows=await rest(user,`tms_jobs?id=eq.${id}&select=id,created_at,created_by_email,data`);
      if(!rows||!rows[0])return res.status(404).json({error:'Saved job not found'});
      const num=v=>v===null||v===undefined||v===''?null:Math.round(Number(v)*100)/100;
      const outcome=o.status?{status:o.status,bid:num(o.bid),agreed:num(o.agreed),winning:num(o.winning),note:(o.note||'').trim(),at:new Date().toISOString(),by:user.email||''}:null;
      const data={...(rows[0].data||{}),outcome};
      const out=await rest(user,`tms_jobs?id=eq.${id}&select=id,created_at,created_by_email,data`,{method:'PATCH',body:JSON.stringify({data})});
      if(!out||!out[0])return res.status(403).json({error:'Not allowed to update this job'});
      return res.status(200).json({ok:true,job:jobOut(out[0])});
    }
    if(action==='enquiryStatus'){
      const id=Number(req.body.id),status=req.body.status;
      if(!Number.isInteger(id)||id<=0||!['new','replied','closed'].includes(status))return res.status(400).json({error:'Invalid request'});
      const out=await rest(user,`tms_enquiries?id=eq.${id}&select=id,created_at,kind,data,status,handled_by,handled_at`,{method:'PATCH',body:JSON.stringify({status,handled_by:status==='new'?null:(user.email||''),handled_at:status==='new'?null:new Date().toISOString()})});
      if(!out||!out[0])return res.status(404).json({error:'Enquiry not found'});
      return res.status(200).json({ok:true,enquiry:out[0]});
    }
    if(action==='customerSave'){
      const c=req.body.customer||{},t=(x,n)=>typeof x==='string'?x.trim().slice(0,n):'';
      const key=t(req.body.key,120).toUpperCase();
      if(!key)return res.status(400).json({error:'Invalid customer'});
      const data={name:t(c.name,120),cxMember:t(c.cxMember,20).toUpperCase(),contact:t(c.contact,80),phone:t(c.phone,30),email:t(c.email,120),notes:t(c.notes,500),hold:!!c.hold};
      const rows=await rest(user,'tms_customers?on_conflict=key&select=key,data,updated_at,updated_by',{method:'POST',headers:{Prefer:'resolution=merge-duplicates,return=representation'},body:JSON.stringify({key,data,updated_at:new Date().toISOString(),updated_by:user.email||''})});
      return res.status(200).json({ok:true,customer:{...rows[0].data,key:rows[0].key,updatedAt:rows[0].updated_at,updatedBy:rows[0].updated_by}});
    }
    if(action==='setPayment'){
      // Payment tracking on a won job: date done, due date, date paid, invoice number, amount.
      const id=Number(req.body.id),pm=req.body.payment||{};
      const okDate=d=>d===''||d==null||/^\d{4}-\d{2}-\d{2}$/.test(d);
      if(!Number.isInteger(id)||id<=0||!okDate(pm.done)||!okDate(pm.due)||!okDate(pm.paid)||(pm.invoice!=null&&(typeof pm.invoice!=='string'||pm.invoice.length>40))||(pm.amount!=null&&pm.amount!==''&&!(Number(pm.amount)>=0&&Number(pm.amount)<1e6)))return res.status(400).json({error:'Invalid payment details'});
      const rows=await rest(user,`tms_jobs?id=eq.${id}&select=id,created_at,created_by_email,data`);
      if(!rows||!rows[0])return res.status(404).json({error:'Saved job not found'});
      const payment={done:pm.done||null,due:pm.due||null,paid:pm.paid||null,invoice:(pm.invoice||'').trim(),amount:pm.amount===''||pm.amount==null?null:Math.round(Number(pm.amount)*100)/100,by:user.email||'',at:new Date().toISOString()};
      const out=await rest(user,`tms_jobs?id=eq.${id}&select=id,created_at,created_by_email,data`,{method:'PATCH',body:JSON.stringify({data:{...(rows[0].data||{}),payment}})});
      if(!out||!out[0])return res.status(403).json({error:'Not allowed to update this job'});
      return res.status(200).json({ok:true,job:jobOut(out[0])});
    }
    if(action==='fleetSave'){
      const v=cleanVan(req.body.van);
      if(!v)return res.status(400).json({error:'Enter a driver name and van type.'});
      const id=req.body.id==null?null:Number(req.body.id);
      if(id!==null&&(!Number.isInteger(id)||id<=0))return res.status(400).json({error:'Invalid van'});
      const row={data:v,updated_at:new Date().toISOString(),updated_by:user.email||''};
      const out=id===null?await rest(user,'tms_fleet?select=id,data,updated_at,updated_by',{method:'POST',body:JSON.stringify(row)}):await rest(user,`tms_fleet?id=eq.${id}&select=id,data,updated_at,updated_by`,{method:'PATCH',body:JSON.stringify(row)});
      if(!out||!out[0])return res.status(404).json({error:'Van not found'});
      return res.status(200).json({ok:true,van:fleetOut(out[0])});
    }
    if(action==='fleetDelete'){
      const id=Number(req.body.id);
      if(!Number.isInteger(id)||id<=0)return res.status(400).json({error:'Invalid van'});
      const out=await rest(user,`tms_fleet?id=eq.${id}`,{method:'DELETE'});
      if(!out||!out.length)return res.status(403).json({error:'Only admins can remove vans'});
      return res.status(200).json({ok:true});
    }
    if(action==='takeBackup'){
      const id=await rest(user,'rpc/tms_take_backup',{method:'POST',body:'{}'}).catch(e=>{if(/admin/i.test(e.message))return null;throw e});
      if(id==null)return res.status(403).json({error:'Only admins can take backups'});
      const backups=await rest(user,'tms_backups?select=id,taken_at,job_count&order=taken_at.desc&limit=12');
      return res.status(200).json({ok:true,backups});
    }
    if(action==='getBackup'){
      const id=Number(req.body.id);
      if(!Number.isInteger(id)||id<=0)return res.status(400).json({error:'Invalid backup'});
      const rows=await rest(user,`tms_backups?id=eq.${id}&select=id,taken_at,job_count,settings,jobs`);
      if(!rows||!rows[0])return res.status(404).json({error:'Backup not found (admins only)'});
      return res.status(200).json({ok:true,backup:rows[0]});
    }
    if(action==='deleteJob'){
      const id=Number(req.body.id);
      if(!Number.isInteger(id)||id<=0)return res.status(400).json({error:'Invalid job'});
      await rest(user,`tms_jobs?id=eq.${id}`,{method:'DELETE'});
      return res.status(200).json({ok:true});
    }
    return res.status(400).json({error:'Unknown action'});
  }catch(e){
    console.error('Data error',e.status||'',e.message);
    if(e.message==='Authentication not configured')return res.status(503).json({error:'Service unavailable'});
    return res.status(502).json({error:'Could not reach the shared database. Your work is kept in this browser.'});
  }
};
