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
const tomtomOnce=async(pts,avoidFerries,departMs)=>{const key=process.env.TOMTOM_API_KEY;if(!key)throw Error('TomTom not configured');const path=pts.map(p=>`${p.lat},${p.lon}`).join(':');const query=new URLSearchParams({key,traffic:'true',travelMode:'car',routeType:'fastest',sectionType:'ferry'});if(avoidFerries)query.set('avoid','ferries');if(departMs)query.set('departAt',tomtomTime(departMs));const data=await fetchJson(`https://api.tomtom.com/routing/1/calculateRoute/${path}/json?${query}`);const r=data.routes?.[0];const s=r?.summary;if(!s)throw Error('TomTom returned no route');
  const legs=(r.legs||[]).map(l=>({miles:l.summary.lengthInMeters/1609.344,minutes:l.summary.travelTimeInSeconds/60,trafficDelayMinutes:(l.summary.trafficDelayInSeconds||0)/60,departAt:l.summary.departureTime||null,arriveAt:l.summary.arrivalTime||null}));
  return {miles:s.lengthInMeters/1609.344,minutes:s.travelTimeInSeconds/60,trafficDelayMinutes:(s.trafficDelayInSeconds||0)/60,provider:'TomTom',departAt:s.departureTime||null,arriveAt:s.arrivalTime||null,legs,usesFerry:(r.sections||[]).some(x=>x.sectionType==='FERRY')}};
// If the fastest route uses a ferry, ask again avoiding ferries:
// success = a road/bridge/tunnel alternative exists ('avoided'); failure = the ferry is unavoidable.
const tomtom=async(pts,departMs)=>{const first=await tomtomOnce(pts,false,departMs);if(!first.usesFerry){delete first.usesFerry;return {...first,ferry:'none'}}try{const alt=await tomtomOnce(pts,true,departMs);if(alt.usesFerry)throw Error('still ferry');delete alt.usesFerry;return {...alt,ferry:'avoided',ferryRouteMiles:first.miles}}catch{delete first.usesFerry;return {...first,ferry:'unavoidable'}}};
const geoapify=async(pts,departMs)=>{const key=process.env.GEOAPIFY_API_KEY;if(!key)throw Error('Geoapify routing not configured');const query=new URLSearchParams({waypoints:pts.map(p=>`${p.lat},${p.lon}`).join('|'),mode:'drive',apiKey:key});const data=await fetchJson('https://api.geoapify.com/v1/routing?'+query);const p=data.features?.[0]?.properties;if(!p)throw Error('Geoapify returned no route');
  let t=departMs;const legs=(p.legs&&p.legs.length?p.legs:[{distance:p.distance,time:p.time}]).map(l=>{const dep=t;t+=l.time*1000;return {miles:l.distance/1609.344,minutes:l.time/60,trafficDelayMinutes:null,departAt:new Date(dep).toISOString(),arriveAt:new Date(t).toISOString()}});
  return {miles:p.distance/1609.344,minutes:p.time/60,trafficDelayMinutes:null,provider:'Geoapify (no live traffic)',ferry:'unchecked',legs}};
module.exports=async(req,res)=>{res.setHeader('Cache-Control','no-store');if(req.method!=='POST')return res.status(405).json({error:'POST required'});if(!sameOrigin(req))return res.status(403).json({error:'Forbidden'});try{const user=await verify(req,res);if(!user)return res.status(401).json({error:'Please sign in'});const body=req.body||{};const {driver,pickup,delivery}=body;const okText=s=>typeof s==='string'&&s.trim().length>=2&&s.length<=160;
let allowance=Number(body.allowanceMinutes);if(!Number.isFinite(allowance)||allowance<0||allowance>240)allowance=15;
const stops=Array.isArray(body.stops)?body.stops.filter(x=>typeof x==='string'&&x.trim()):[];
if(![pickup,delivery,...stops].every(okText)||stops.length>10||driver!=null&&(typeof driver!=='string'||driver.length>160))return res.status(400).json({error:'Valid collection, stops (up to 10) and delivery required'});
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
const labels=chain.map(p=>p.label);
route.legs=(route.legs||[]).map((l,i)=>({...l,from:chainText[i],to:chainText[i+1],fromLabel:labels[i],toLabel:labels[i+1]}));
const timing={now:new Date(now).toISOString(),allowanceMinutes:allowance,collectionOpens:earliest?new Date(earliest).toISOString():null,collectionArrive:collectionArrive?new Date(collectionArrive).toISOString():null,jobDepart:route.departAt,deliveryArrive:route.arriveAt,totalMinutes:(Date.parse(route.arriveAt)-now)/60000,trafficDelayMinutes:[dead,route].filter(Boolean).reduce((t,l)=>t+(l.trafficDelayMinutes||0),0)};
return res.status(200).json({route,dead,timing,locations:[labels[0],labels[labels.length-1],...(driverPt?[driverPt.label]:[])],stopLocations:labels.slice(1,-1),note:route.provider.startsWith('Geoapify')?'Fallback route does not include live traffic':'Traffic-aware routing enabled'});}catch(err){console.error('Route error:',err.message);return res.status(502).json({error:'Routing unavailable. Check postcodes and provider configuration.'})}};