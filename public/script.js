// Supabase invite and password-reset links arrive on the home page; send them to the set-password page.
(function(){var h=location.hash;if(/(^#|&)(access_token|error_code)=/.test(h)&&/type=(invite|recovery)|error_code=/.test(h)){location.replace('/tms-set-password.html'+h)}})();
(()=>{'use strict';
const $=id=>document.getElementById(id);
const y=$('year');if(y)y.textContent=new Date().getFullYear();

// Mobile menu
const btn=document.querySelector('.menu-btn'),nav=$('mainnav');
if(btn&&nav){btn.addEventListener('click',()=>{const open=!nav.classList.contains('open');nav.classList.toggle('open',open);btn.setAttribute('aria-expanded',String(open))});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){nav.classList.remove('open');btn.setAttribute('aria-expanded','false');btn.focus()}})}

// Guide price: same standard rates and minimums as the Smart TMS (£/mile, minimum £), £20 per extra drop.
const RATES={small:['Small van',.99,50],midi:['Midi van',1.00,50],swb:['SWB van',1.05,50],mwb:['MWB van',1.10,50],lwb:['LWB van',1.15,50]},STOP=20;
const money=n=>n.toLocaleString('en-GB',{style:'currency',currency:'GBP'});
function calc(e){if(e)e.preventDefault();const m=Number($('miles').value),s=Number($('stops').value||0),r=RATES[$('vehicle').value];
 if(!Number.isFinite(m)||m<1||m>1500||!Number.isInteger(s)||s<0||s>20){$('price').textContent='Check the figures';$('breakdown').textContent='Use 1–1,500 miles and 0–20 extra drops.';return}
 const transport=Math.max(r[2],m*r[1]),total=Math.ceil((transport+s*STOP)/5)*5;
 $('price').textContent='About '+money(total);
 $('breakdown').textContent=`${m} miles × ${money(r[1])} per mile (${r[0]}, minimum ${money(r[2])})`+(s?` + ${s} extra drop${s>1?'s':''} × ${money(STOP)}`:'')+', rounded up to the nearest £5.';
 if($('qVan')){$('qVan').value=r[0];$('qMiles').value=m;$('qStops').value=s;$('qEstimate').value=total}}
if($('calcForm')){$('calcForm').addEventListener('submit',calc);['miles','vehicle','stops'].forEach(id=>$(id).addEventListener('change',()=>calc()));calc()}

// Contact page: preselect the topic from ?topic=
const tp=new URLSearchParams(location.search).get('topic');if(tp&&$('cTopic')&&[...$('cTopic').options].some(o=>o.value===tp))$('cTopic').value=tp;

// Real forms: saved to the Smart TMS Enquiries page via /api/enquiry
document.querySelectorAll('form[data-kind]').forEach(form=>{const status=form.querySelector('.formstatus'),submit=form.querySelector('button[type=submit]');
 form.addEventListener('submit',async e=>{e.preventDefault();status.className='formstatus';
  const bad=[...form.querySelectorAll('[required]')].find(el=>el.type==='checkbox'?!el.checked:!el.value.trim()||(el.type==='email'&&!el.checkValidity()));
  if(bad){status.classList.add('err');status.textContent=bad.type==='checkbox'?'Please tick the box to agree to the privacy notice.':'Please fill in: '+(form.querySelector(`label[for="${bad.id}"]`)?.textContent||'the required fields')+'.';bad.focus();return}
  const data={kind:form.dataset.kind,page:location.pathname};new FormData(form).forEach((v,k)=>{data[k]=typeof v==='string'?v:''});data.consent=!!form.querySelector('[name=consent]')?.checked;
  submit.disabled=true;status.textContent='Sending…';
  try{const r=await fetch('/api/enquiry',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});const d=await r.json().catch(()=>({}));
   if(!r.ok)throw Error(d.error||'Sorry, that did not send. Please email support@alfemaatlas.com.');
   form.reset();if($('calcForm'))calc();status.classList.add('ok');
   status.textContent=data.kind==='driver'?'Thank you. We have your details and will be in touch when a suitable role comes up.':'Thank you. Your message has been sent and we will reply by email'+(data.kind==='quote'?' with a confirmed price.':'.')}
  catch(err){status.classList.add('err');status.textContent=err.message}finally{submit.disabled=false}})});
})();
