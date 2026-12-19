(() => {
'use strict';
const form=document.getElementById('verifyForm'),input=document.getElementById('number'),out=document.getElementById('result'),button=form.querySelector('button');
const db=window.supabase?.createClient('https://jbjergbqjokxxcvntimk.supabase.co','sb_publishable_wOwWiLuundz06ABsksvrbQ_2oXiV_5k');
function heading(message,kind){out.replaceChildren();const h=document.createElement('h2');h.className=kind;h.textContent=message;out.append(h);}
function line(label,value){const p=document.createElement('p'),strong=document.createElement('strong');strong.textContent=label+': ';p.append(strong,document.createTextNode(String(value??'—')));out.append(p);}
input.value=(new URLSearchParams(location.search).get('number')||'').trim().slice(0,80);
form.addEventListener('submit',async e=>{
 e.preventDefault();if(button.disabled)return;
 const number=input.value.trim();if(!number){out.textContent='Please enter a certificate number.';return;}
 if(!db){out.textContent='Verification service could not load. Refresh and try again.';return;}
 button.disabled=true;out.textContent='Checking certificate…';
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),15000);
 try{
  const {data,error}=await db.rpc('verify_sts_certificate',{p_certificate_number:number}).abortSignal(controller.signal);
  if(error)throw error;
  const cert=Array.isArray(data)?data[0]:data;
  if(!cert||String(cert.status||'').toUpperCase()!=='VALID'){heading('Certificate not found or revoked','invalid');line('Status','No valid certificate matches this number.');return;}
  heading('Valid certificate','valid');line('Certificate number',cert.certificate_number);line('Student',cert.student_name);line('Course',cert.course_title);
  const date=new Date(cert.issued_at);line('Issued',Number.isNaN(date.getTime())?'—':date.toLocaleDateString('en-IN'));
  const link=document.createElement('a');link.className='button primary';link.href='student.html?certificate='+encodeURIComponent(cert.certificate_number);link.textContent='Sign in to download your certificate';out.append(link);
 }catch(err){console.error('Certificate verification unavailable',err);heading('Verification temporarily unavailable','invalid');out.append(document.createTextNode('Please check your internet connection and retry. If the issue persists, contact Smart Tax Solution.'));}
 finally{clearTimeout(timer);button.disabled=false;}
});
if(input.value)form.requestSubmit();
})();
