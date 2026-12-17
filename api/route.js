// Vercel serverless routing proxy. Secrets remain server-side.
const {verify,sameOrigin}=require('./_auth');
const fetchJson=async(url,options={})=>{const controller=new AbortController();const timer=setTimeout(()=>controller.abort(),12000);try{const r=await fetch(url,{...options,signal:controller.signal});if(!r.ok)throw Error('Provider HTTP '+r.status);return await r.json()}finally{clearTimeout(timer)}};
// Locate a UK place. Postcodes (full or district, e.g. "DERBY, DE23") are looked up on postcodes.io,
// which is exact for UK postcodes; plain town names fall back to postcodes.io places, then Geoapify.
const PIO='https://api.postcodes.io';
const tryJson=async url=>{try{return await fetchJson(url)}catch{return null}};
const geoapifyCoords=async(text)=>{const key=process.env.GEOAPIFY_API_KEY;if(!key)throw Error('Geoapify geocoding not configured');const q=new URLSearchParams({text:text+', United Kingdom',filter:'countrycode:gb',limit:'1',apiKey:key});const data=await fetchJson('https://api.geoapify.com/v1/geocode/search?'+q);const p=data.features?.[0]?.properties;if(!p||!Number.isFinite(p.lat)||!Number.isFinite(p.lon))throw Error('Could not locate '+text);return {lat:p.lat,lon:p.lon,label:p.formatted}};
const coords=async(text)=>{const t=String(text).toUpperCase();
  const full=t.match(/\b([A-Z]{1,2}\d[A-Z\d]?)\s*(\d[A-Z]{2})\b/);
  if(full){const d=await tryJson(`${PIO}/postcodes/${encodeURIComponent(full[1]+full[2])}`);const r=d?.result;if(r&&Number.isFinite(r.latitude))return {lat:r.latitude,lon:r.longitude,label:`${r.postcode} (${r.admin_district||r.region||'UK'})`}}
  for(const m of t.matchAll(/\b([A-Z]{1,2}\d[A-Z\d]?)\b/g)){const d=await tryJson(`${PIO}/outcodes/${m[1]}`);const r=d?.result;if(r&&Number.isFinite(r.latitude))return {lat:r.latitude,lon:r.longitude,label:`${r.outcode} (${[...new Set(r.admin_district||[])].slice(0,2).join('/')||'UK'})`}}
  const name=String(text).replace(/,.*$/,'').trim();
  if(/^[A-Za-z][A-Za-z' .-]{1,40}$/.test(name)){const d=await tryJson(`${PIO}/places?q=${encodeURIComponent(name)}&limit=10`);const list=(d?.result||[]).filter(p=>p.name_1&&p.name_1.toLowerCase()===name.toLowerCase());const rank={City:0,Town:1,'Suburban Area':2,Village:3};list.sort((a,b)=>(rank[a.local_type]??9)-(rank[b.local_type]??9));const p=list[0];if(p&&(p.local_type in rank))return {lat:p.latitude,lon:p.longitude,label:`${p.name_1} (${p.local_type})`}}
  return geoapifyCoords(text)};
// TomTom route with ferry detection. If the fastest route uses a ferry, ask again avoiding ferries:
// success = a road/bridge/tunnel alternative exists ('avoided'); failure = the ferry is unavoidable.
// TomTom wants a future time with an explicit offset, e.g. 2026-12-16T09:30:00+00:00.
const tomtomTime=ms=>new Date(Math.max(ms,Date.now()+60000)).toISOString().slice(0,19)+'+00:00';
// One request for the whole chain of points (collection, stops..., delivery). TomTom times every
// leg from the previous arrival, so traffic is predicted for when each leg is actually driven.
const tomtomOnce=async(pts,avoidFerries,departMs)=>{const key=process.env.TOMTOM_API_KEY;if(!key)throw Error('TomTom not configured');const path=pts.map(p=>`${p.lat},${p.lon}`).join(':');const query=new URLSearchParams({key,traffic:'true',travelMode:'car',routeType:'fastest'});for(const t of ['ferry','tollRoad','tunnel'])query.append('sectionType',t);if(avoidFerries)query.set('avoid','ferries');if(departMs)query.set('departAt',tomtomTime(departMs));const data=await fetchJson(`https://api.tomtom.com/routing/1/calculateRoute/${path}/json?${query}`);const r=data.routes?.[0];const s=r?.summary;if(!s)throw Error('TomTom returned no route');
  const legs=(r.legs||[]).map(l=>({miles:l.summary.lengthInMeters/1609.344,minutes:l.summary.travelTimeInSeconds/60,trafficDelayMinutes:(l.summary.trafficDelayInSeconds||0)/60,departAt:l.summary.departureTime||null,arriveAt:l.summary.arrivalTime||null}));
  return {miles:s.lengthInMeters/1609.344,minutes:s.travelTimeInSeconds/60,trafficDelayMinutes:(s.trafficDelayInSeconds||0)/60,provider:'TomTom',departAt:s.departureTime||null,arriveAt:s.arrivalTime||null,legs,sections:r.sections||[],legPoints:(r.legs||[]).map(l=>(l.points||[]).map(p=>[p.latitude,p.longitude])),usesFerry:(r.sections||[]).some(x=>x.sectionType==='FERRY')}};
// If the fastest route uses a ferry, ask again avoiding ferries:
// success = a road/bridge/tunnel alternative exists ('avoided'); failure = the ferry is unavoidable.
const tomtom=async(pts,departMs)=>{const first=await tomtomOnce(pts,false,departMs);if(!first.usesFerry){delete first.usesFerry;return {...first,ferry:'none'}}try{const alt=await tomtomOnce(pts,true,departMs);if(alt.usesFerry)throw Error('still ferry');delete alt.usesFerry;return {...alt,ferry:'avoided',ferryRouteMiles:first.miles}}catch{delete first.usesFerry;return {...first,ferry:'unavoidable'}}};
const geoapify=async(pts,departMs)=>{const key=process.env.GEOAPIFY_API_KEY;if(!key)throw Error('Geoapify routing not configured');const query=new URLSearchParams({waypoints:pts.map(p=>`${p.lat},${p.lon}`).join('|'),mode:'drive',apiKey:key});const data=await fetchJson('https://api.geoapify.com/v1/routing?'+query);const p=data.features?.[0]?.properties;if(!p)throw Error('Geoapify returned no route');
  let t=departMs;const legs=(p.legs&&p.legs.length?p.legs:[{distance:p.distance,time:p.time}]).map(l=>{const dep=t;t+=l.time*1000;return {miles:l.distance/1609.344,minutes:l.time/60,trafficDelayMinutes:null,departAt:new Date(dep).toISOString(),arriveAt:new Date(t).toISOString()}});
  const geom=data.features[0].geometry;const lines=geom&&geom.type==='MultiLineString'?geom.coordinates:geom&&geom.type==='LineString'?[geom.coordinates]:[];
  return {miles:p.distance/1609.344,minutes:p.time/60,trafficDelayMinutes:null,provider:'Geoapify (no live traffic)',ferry:'unchecked',legs,legPoints:lines.map(l=>l.map(c=>[c[1],c[0]]))}};

// ---- Road charges on the route ----
// Known charging points (anchor + radius in metres). Detection uses the actual route geometry,
// and the time each point is reached so charging hours can be applied.
const CROSSINGS=[
  {id:'dartford',name:'Dartford Crossing',anchors:[[51.4645,0.2600],[51.4673,0.2577]],r:600},
  {id:'blackwall',name:'Blackwall / Silvertown Tunnel',anchors:[[51.5025,-0.0010],[51.5065,0.0110]],r:450},
  {id:'tyne',name:'Tyne Tunnels',anchors:[[54.9917,-1.4664]],r:500},
];
// Toll roads TomTom marks as toll sections; identified by area. TomTom marks the Tamar Bridge as a
// toll only in the charged (eastbound) direction.
const TOLL_AREAS=[{id:'m6toll',name:'M6 Toll',lat:[52.50,52.74],lon:[-2.12,-1.62]},{id:'tamar',name:'Tamar Bridge',lat:[50.39,50.43],lon:[-4.27,-4.18]}];
// Approximate London Congestion Charge zone boundary (inner ring road), [lat,lon].
const CC_ZONE=[[51.5205,-0.1700],[51.5245,-0.1560],[51.5300,-0.1230],[51.5320,-0.1060],[51.5260,-0.0880],[51.5240,-0.0770],[51.5130,-0.0710],[51.5055,-0.0750],[51.4945,-0.0850],[51.4950,-0.1000],[51.4880,-0.1270],[51.4950,-0.1430],[51.5025,-0.1520],[51.5130,-0.1590]];
const distM=(a,b)=>{const R=6371000,t=Math.PI/180,dl=(b[0]-a[0])*t,dn=(b[1]-a[1])*t,x=Math.sin(dl/2)**2+Math.cos(a[0]*t)*Math.cos(b[0]*t)*Math.sin(dn/2)**2;return 2*R*Math.asin(Math.sqrt(x))};
// distance (m) from point p to the segment a-b, using a local flat projection (fine for short segments)
const segM=(p,a,b)=>{const k=Math.cos(p[0]*Math.PI/180),ax=(a[1]-p[1])*k,ay=a[0]-p[0],bx=(b[1]-p[1])*k,by=b[0]-p[0],dx=bx-ax,dy=by-ay,L=dx*dx+dy*dy;let t=L?-(ax*dx+ay*dy)/L:0;t=Math.max(0,Math.min(1,t));return Math.hypot(ax+t*dx,ay+t*dy)*111320};
const inPoly=(p,poly)=>{let inside=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){const [yi,xi]=poly[i],[yj,xj]=poly[j];if(((yi>p[0])!==(yj>p[0]))&&(p[1]<(xj-xi)*(p[0]-yi)/(yj-yi)+xi))inside=!inside}return inside};
function roadCharges(route,debug){
  if(!route.provider||!route.provider.startsWith('TomTom')||!route.legPoints||!route.legPoints.length)return {checked:false,charges:[]};
  // time at every point: within each leg, proportional to distance travelled
  const pts=[],times=[];
  route.legPoints.forEach((lp,li)=>{const leg=route.legs[li]||{};const dep=Date.parse(leg.departAt),arr=Date.parse(leg.arriveAt);const cum=[0];for(let i=1;i<lp.length;i++)cum.push(cum[i-1]+distM(lp[i-1],lp[i]));const tot=cum[cum.length-1]||1;lp.forEach((p,i)=>{pts.push(p);times.push(Number.isFinite(dep)&&Number.isFinite(arr)?new Date(dep+(arr-dep)*cum[i]/tot).toISOString():null)})});
  const charges=[],near={};
  for(const c of CROSSINGS){let best=Infinity,hit=-1;const sd=i=>Math.min(...c.anchors.map(a=>i+1<pts.length?segM(a,pts[i],pts[i+1]):distM(pts[i],a)));for(let i=0;i<pts.length;i++){const d=sd(i);if(d<best)best=d;if(d<=c.r&&hit<0)hit=i}near[c.id]=Math.round(best);
    if(hit>=0&&c.eastboundOnly){
      // charged only when crossing eastbound: compare positions ~1 km before and after each pass
      const near=i=>sd(i)<=c.r;let east=false,i=hit;
      while(i<pts.length){if(!near(i)){i++;continue}let j=i;while(j+1<pts.length&&near(j+1))j++;
        let b=i;while(b>0&&distM(pts[b],pts[i])<1000)b--;let f=j;while(f<pts.length-1&&distM(pts[f],pts[j])<1000)f++;
        if(pts[f][1]-pts[b][1]>0.003){east=true;hit=i;break}i=j+1}
      if(!east)continue}
    if(hit>=0)charges.push({id:c.id,name:c.name,at:times[hit]})}
  // M6 Toll: a TomTom toll-road section inside the M6 Toll area
  const tolls=(route.sections||[]).filter(x=>x.sectionType==='TOLL_ROAD');
  const known=new Set();for(const area of TOLL_AREAS)for(const t of tolls){const seg=pts.slice(t.startPointIndex,t.endPointIndex+1);if(seg.some(p=>p[0]>=area.lat[0]&&p[0]<=area.lat[1]&&p[1]>=area.lon[0]&&p[1]<=area.lon[1])){charges.push({id:area.id,name:area.name,at:times[t.startPointIndex]});known.add(t);break}}
  // toll sections at the anchored crossings are expected too
  for(const t of tolls){const seg=pts.slice(t.startPointIndex,t.endPointIndex+1);if(CROSSINGS.some(c=>charges.some(x=>x.id===c.id)&&seg.some(p=>c.anchors.some(a=>distM(p,a)<3000))))known.add(t)}
  // Congestion Charge zone: every stretch of the route inside the zone, with entry/exit times
  const spans=[];let cur=null;for(let i=0;i<pts.length;i++){const inside=inPoly(pts[i],CC_ZONE);if(inside&&!cur)cur={from:times[i],to:times[i]};else if(inside)cur.to=times[i];else if(cur){spans.push(cur);cur=null}}if(cur)spans.push(cur);
  if(spans.length)charges.push({id:'cc',name:'London Congestion Charge',at:spans[0].from,spans});
  const otherTolls=tolls.some(t=>!known.has(t));
  return {checked:true,charges,unknownToll:!!otherTolls,...(debug?{nearestMetres:near,tollSections:tolls.length}:{})};
}
// Thin a polyline to at most n points (keeps first and last) for the map.
const thin=(pts,n=250)=>{if(!pts||pts.length<=n)return (pts||[]).map(p=>[+p[0].toFixed(5),+p[1].toFixed(5)]);const out=[];const step=(pts.length-1)/(n-1);for(let i=0;i<n;i++){const p=pts[Math.round(i*step)];out.push([+p[0].toFixed(5),+p[1].toFixed(5)])}return out};
module.exports=async(req,res)=>{res.setHeader('Cache-Control','no-store');if(req.method!=='POST')return res.status(405).json({error:'POST required'});if(!sameOrigin(req))return res.status(403).json({error:'Forbidden'});try{const user=await verify(req,res);if(!user)return res.status(401).json({error:'Please sign in'});const body=req.body||{};const {driver,pickup,delivery,home}=body;const okText=s=>typeof s==='string'&&s.trim().length>=2&&s.length<=160;
// Rank the fleet: route every available van to the collection in parallel (dead leg only).
if(body.action==='rank'){const vans=Array.isArray(body.vans)?body.vans.slice(0,20):[];if(!okText(pickup)||!vans.length||!vans.every(v=>v&&okText(v.location)&&(typeof v.id==='number'||typeof v.id==='string')))return res.status(400).json({error:'Collection and van locations required'});
  const pick=await coords(pickup);if(!pick)return res.status(400).json({error:'Collection could not be located'});const now=Date.now();
  const legs=await Promise.all(vans.map(async v=>{try{const p=await coords(v.location);if(!p)return {id:v.id,error:'Location not found'};let r;try{r=await tomtom([p,pick],now)}catch{r=await geoapify([p,pick],now)}const arr=r.arriveAt?Date.parse(r.arriveAt):now+r.minutes*60000;return {id:v.id,miles:r.miles,minutes:r.minutes,arriveAt:new Date(arr).toISOString(),ferry:r.ferry||'unchecked',label:p.label,provider:r.provider}}catch(e){return {id:v.id,error:'Could not route'}}}));
  return res.status(200).json({collection:pick.label,vans:legs})}
let allowance=Number(body.allowanceMinutes);if(!Number.isFinite(allowance)||allowance<0||allowance>240)allowance=15;
const stops=Array.isArray(body.stops)?body.stops.filter(x=>typeof x==='string'&&x.trim()):[];
if(![pickup,delivery,...stops].every(okText)||stops.length>10||driver!=null&&(typeof driver!=='string'||driver.length>160)||home!=null&&(typeof home!=='string'||home.length>160))return res.status(400).json({error:'Valid collection, stops (up to 10) and delivery required'});
const chainText=[pickup,...stops,delivery];
const [chain,driverPt]=await Promise.all([Promise.all(chainText.map(coords)),driver?.trim()?coords(driver):null]);
// Driver leaves now; the job leaves collection after arrival (or when the pickup window opens) plus the allowance.
const run=async(pts,departMs)=>{let r;try{r=await tomtom(pts,departMs)}catch(err){r=await geoapify(pts,departMs)}const dep=r.departAt?Date.parse(r.departAt):departMs;const arr=r.arriveAt?Date.parse(r.arriveAt):dep+r.minutes*60000;return {...r,departAt:new Date(dep).toISOString(),arriveAt:new Date(arr).toISOString()}};
const now=Date.now();
const dead=driverPt?await run([driverPt,chain[0]],now):null;
if(dead)delete dead.legs;
const collectionArrive=dead?Date.parse(dead.arriveAt):null;
const opens=Date.parse(body.collectionOpens||'');const earliest=Number.isFinite(opens)&&opens>now&&opens<now+14*86400000?opens:null;
const jobDepart=Math.max(collectionArrive??now,earliest??0)+allowance*60000;
const route=await run(chain,jobDepart);
// Empty trip back to the driver's home base after delivery (optional; never blocks the quote).
let homeTrip=null;if(typeof home==='string'&&home.trim().length>=2){try{const hp=await coords(home);if(hp){const h=await run([chain[chain.length-1],hp],Date.parse(route.arriveAt));homeTrip={miles:h.miles,minutes:h.minutes,departAt:h.departAt,arriveAt:h.arriveAt,label:hp.label,lat:hp.lat,lon:hp.lon,provider:h.provider}}}catch(e){homeTrip={error:'Home base could not be routed'}}}
const labels=chain.map(p=>p.label);
const rc=roadCharges(route,!!body.debug);route.roadCharges=rc;
const geometry={job:thin((route.legPoints||[]).flat()),dead:dead?thin((dead.legPoints||[]).flat(),120):[],points:[...(driverPt?[{role:'van',label:driverPt.label,lat:driverPt.lat,lon:driverPt.lon}]:[]),...chain.map((p,i)=>({role:i===0?'collection':i===chain.length-1?'delivery':'stop',label:p.label,lat:p.lat,lon:p.lon}))]};
delete route.legPoints;delete route.sections;if(dead){delete dead.legPoints;delete dead.sections}
route.legs=(route.legs||[]).map((l,i)=>({...l,from:chainText[i],to:chainText[i+1],fromLabel:labels[i],toLabel:labels[i+1]}));
const timing={now:new Date(now).toISOString(),allowanceMinutes:allowance,collectionOpens:earliest?new Date(earliest).toISOString():null,collectionArrive:collectionArrive?new Date(collectionArrive).toISOString():null,jobDepart:route.departAt,deliveryArrive:route.arriveAt,totalMinutes:(Date.parse(route.arriveAt)-now)/60000,trafficDelayMinutes:[dead,route].filter(Boolean).reduce((t,l)=>t+(l.trafficDelayMinutes||0),0)};
return res.status(200).json({route,dead,home:homeTrip,timing,geometry,locations:[labels[0],labels[labels.length-1],...(driverPt?[driverPt.label]:[])],stopLocations:labels.slice(1,-1),note:route.provider.startsWith('Geoapify')?'Fallback route does not include live traffic':'Traffic-aware routing enabled'});}catch(err){console.error('Route error:',err.message);return res.status(502).json({error:'Routing unavailable. Check postcodes and provider configuration.'})}};