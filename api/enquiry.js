// Public website forms: contact, quote request and driver interest.
// Saved into Supabase (public.tms_enquiries via tms_submit_enquiry) and shown on the TMS Enquiries page.
// If RESEND_API_KEY is set in Vercel, an email alert is also sent to ENQUIRY_NOTIFY_TO (default support@alfemaatlas.com).
const {supa,sameOrigin,rateLimit}=require('./_auth');

const t=(v,n)=>typeof v==='string'?v.replace(/\s+/g,' ').trim().slice(0,n):'';
const long=(v,n)=>typeof v==='string'?v.replace(/\r\n/g,'\n').trim().slice(0,n):'';
const validEmail=e=>e.length<=254&&/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e);
const validPhone=p=>!p||/^[+()\d\s-]{7,20}$/.test(p);

function clean(kind,b){
  const base={name:t(b.name,80),email:t(b.email,254).toLowerCase(),phone:t(b.phone,20),company:t(b.company,120),consent:b.consent===true};
  if(kind==='contact')return {...base,topic:t(b.topic,40),message:long(b.message,3000)};
  if(kind==='quote')return {...base,collection:t(b.collection??b.from,120),delivery:t(b.delivery??b.to,120),date:t(b.date??b.when,40),van:t(b.van,30),miles:t(String(b.miles??''),10),estimate:t(String(b.estimate??b.guidePrice??''),20),stops:t(String(b.stops??b.extraDrops??''),5),details:long(b.details??b.goods,2000)};
  if(kind==='driver')return {...base,area:t(b.area,80),licence:t(b.licence,20),experience:t(b.experience,40),rightToWork:t(b.rightToWork,10),message:long(b.message??b.notes,2000)};
  return null;
}
const label={contact:'Contact enquiry',quote:'Quote request',driver:'Driver interest'};

async function notify(kind,d,id){
  const key=process.env.RESEND_API_KEY;if(!key)return;
  const to=process.env.ENQUIRY_NOTIFY_TO||'support@alfemaatlas.com';
  const lines=Object.entries(d).filter(([k,v])=>v!==''&&v!==false&&k!=='consent').map(([k,v])=>`${k}: ${v}`).join('\n');
  try{await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:`Bearer ${key}`,'Content-Type':'application/json'},body:JSON.stringify({from:'Alfema Atlas Website <noreply@alfemaatlas.com>',to:[to],reply_to:d.email||undefined,subject:`${label[kind]} #${id} from ${d.name}`,text:`New ${label[kind].toLowerCase()} on alfemaatlas.com (#${id}).\n\n${lines}\n\nOpen the Smart TMS → Enquiries to reply and mark it handled.`})})}catch(e){console.error('Notify failed',e.message)}
}

module.exports=async(req,res)=>{
  res.setHeader('Cache-Control','no-store');
  if(req.method!=='POST'||!sameOrigin(req))return res.status(403).json({error:'Request denied'});
  const b=req.body||{};
  // Honeypot: real people never fill the hidden "website" field. Pretend success to bots.
  if(typeof b.website==='string'&&b.website.trim())return res.status(200).json({ok:true});
  const kind=b.kind;const d=clean(kind,b);
  if(!d)return res.status(400).json({error:'Unknown form'});
  if(!d.name)return res.status(400).json({error:'Please enter your name.'});
  if(!validEmail(d.email))return res.status(400).json({error:'Please enter a valid email address.'});
  if(!validPhone(d.phone))return res.status(400).json({error:'Please check the phone number.'});
  if(!d.consent)return res.status(400).json({error:'Please tick the box to agree to the privacy notice.'});
  if(kind==='contact'&&d.message.length<5)return res.status(400).json({error:'Please add a short message.'});
  if(kind==='quote'&&(!d.collection||!d.delivery))return res.status(400).json({error:'Please enter the collection and delivery locations.'});
  const rl=await rateLimit(req,'enq',null,{perIp:6,perUser:0});
  if(rl.blocked)return res.status(429).json({error:'Too many messages from your connection. Please try again in 15 minutes, or email support@alfemaatlas.com.'});
  await rl.fail(); // every submission counts towards the limit
  try{
    const {url,key}=supa();
    const r=await fetch(`${url}/rest/v1/rpc/tms_submit_enquiry`,{method:'POST',headers:{apikey:key,Authorization:`Bearer ${key}`,'Content-Type':'application/json'},body:JSON.stringify({p_kind:kind,p_data:{...d,page:t(b.page,60),userAgent:t(req.headers['user-agent'],160)}})});
    if(!r.ok){console.error('Enquiry insert failed',r.status,await r.text());return res.status(502).json({error:'Sorry, we could not send that. Please email support@alfemaatlas.com.'})}
    const id=await r.json();
    await notify(kind,d,id);
    return res.status(200).json({ok:true,id});
  }catch(e){console.error('Enquiry error',e.message);return res.status(502).json({error:'Sorry, we could not send that. Please email support@alfemaatlas.com.'})}
};
