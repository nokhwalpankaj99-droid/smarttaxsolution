(() => {
'use strict';
const $=id=>document.getElementById(id);
const url=window.STS_SUPABASE_URL,key=window.STS_SUPABASE_PUBLISHABLE_KEY;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
if(!window.supabase||!url||!key){$('auth-status').textContent='Portal service is unavailable. Please try again later.';return;}
const returnToStudent=location.origin+location.pathname;
 const incomingAuthParams=new URLSearchParams(location.hash.replace(/^#/,''));
 const incomingAuthCode=incomingAuthParams.get('error_code')||new URLSearchParams(location.search).get('error_code');
 const expiredVerification=incomingAuthCode==='otp_expired'||incomingAuthCode==='email_link_expired';
 const db=window.supabase.createClient(url,key);
let currentUser=null,profile=null,attempts=[],certificates=[];
// Absolute, per-auth-session deadline: activity and token refresh do not extend it.
const PORTAL_DURATION=10*60*1000,PORTAL_WARNING=2*60*1000;
let portalDeadline=0,portalTickTimer=null,portalWarningOpen=false,portalSessionKey='',portalSigningOut=false,portalPreviousFocus=null;
function formatSessionTime(seconds){const s=Math.max(0,Math.ceil(seconds));return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0');}
function sessionKey(session){
 let id='';
 try{const part=session.access_token.split('.')[1].replace(/-/g,'+').replace(/_/g,'/');id=JSON.parse(atob(part.padEnd(Math.ceil(part.length/4)*4,'='))).session_id||'';}catch(_){}
 return 'sts.student.deadline.v2:'+session.user.id+':'+(id||'session');
}
function readPortalDeadline(){try{const raw=localStorage.getItem(portalSessionKey);if(raw===null)return null;const n=Number(raw);return Number.isFinite(n)&&n>=0?n:0;}catch(_){return null;}}
function writePortalDeadline(value){portalDeadline=value;try{localStorage.setItem(portalSessionKey,String(value));}catch(_){} }
function hideSessionWarning(){
 if(!portalWarningOpen)return;
 portalWarningOpen=false;$('sessionWarning').classList.remove('show');$('sessionWarning').setAttribute('aria-hidden','true');
 $('dashboardView').inert=false;$('portalHeader').inert=false;$('portalSupport').inert=false;
 if(portalPreviousFocus?.isConnected)portalPreviousFocus.focus({preventScroll:true});
 portalPreviousFocus=null;
}
function stopPortalClock(){clearInterval(portalTickTimer);portalTickTimer=null;hideSessionWarning();$('sessionTimer').classList.add('hide');portalDeadline=0;portalSessionKey='';}
function finishPortalLogout(reason='You have been signed out securely.'){
 if(portalSigningOut)return;
 portalSigningOut=true;
 if(typeof reason!=='string')reason='You have been signed out securely.';
 if(portalSessionKey)writePortalDeadline(0);
 stopPortalClock();currentUser=null;profile=null;attempts=[];certificates=[];
 $('dashboardView').classList.add('hide');$('authView').classList.add('hide');$('logoutPending').classList.remove('hide');
 // Local scope avoids revoking sessions on other devices. The expired marker
 // also blocks this dashboard on reload if sign-out could not reach the server.
 let timer;
 Promise.race([Promise.resolve().then(()=>db.auth.signOut({scope:'local'})),new Promise(resolve=>{timer=setTimeout(()=>resolve({error:true}),5000);})])
 .then(r=>{if(r?.error)reason='Your portal session ended. Please sign in again.';},()=>{reason='Your portal session ended. Please sign in again.';})
 .finally(()=>{clearTimeout(timer);location.replace('student.html?message='+encodeURIComponent(reason));});
}
function showSessionWarning(){
 if(portalWarningOpen)return;
 portalPreviousFocus=document.activeElement;portalWarningOpen=true;
 $('sessionWarning').classList.add('show');$('sessionWarning').setAttribute('aria-hidden','false');
 $('dashboardView').inert=true;$('portalHeader').inert=true;$('portalSupport').inert=true;
 $('sessionContinueBtn').focus({preventScroll:true});
}
function updateSessionTimer(){
 if(!currentUser||!portalSessionKey||portalSigningOut)return;
 const saved=readPortalDeadline();
 if(saved!==null)portalDeadline=saved;
 const left=Math.max(0,portalDeadline-Date.now()),remaining=formatSessionTime(left/1000);
 $('sessionRemaining').textContent=remaining;
 $('sessionTimer').classList.toggle('urgent',left<=PORTAL_WARNING);
 $('sessionTimer').style.setProperty('--remaining',Math.min(100,left/PORTAL_DURATION*100)+'%');
 $('sessionCountdown').textContent=remaining;
 if(left<=0){finishPortalLogout('Your 10-minute session has expired. Please sign in again.');return;}
 if(left<=PORTAL_WARNING)showSessionWarning();else hideSessionWarning();
}
function startPortalSession(session){
 if(portalSigningOut||!session?.user)return false;
 const nextKey=sessionKey(session);
 if(nextKey!==portalSessionKey){
  stopPortalClock();portalSessionKey=nextKey;
  const saved=readPortalDeadline();
  if(saved===null)writePortalDeadline(Date.now()+PORTAL_DURATION);else portalDeadline=saved;
 }
 currentUser=session.user;$('sessionTimer').classList.remove('hide');updateSessionTimer();
 if(portalSigningOut)return false;
 if(!portalTickTimer)portalTickTimer=setInterval(updateSessionTimer,250);
 return true;
}
function continuePortalSession(){
 if(!currentUser||portalSigningOut||!portalSessionKey)return;
 // Do not revive a session which already expired in a background tab.
 updateSessionTimer();if(portalSigningOut)return;
 writePortalDeadline(Date.now()+PORTAL_DURATION);updateSessionTimer();
}
window.addEventListener('storage',e=>{if(e.key===portalSessionKey)updateSessionTimer();});
window.addEventListener('focus',updateSessionTimer);
window.addEventListener('pageshow',updateSessionTimer);
document.addEventListener('visibilitychange',updateSessionTimer);
document.addEventListener('keydown',e=>{
 if(!portalWarningOpen||e.key!=='Tab')return;
 const first=$('sessionLogoutBtn'),last=$('sessionContinueBtn');
 if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}
 else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}
});
function status(msg){$('auth-status').textContent=msg||'';}
 function authErrorText(e,action){
  const code=String(e?.code||'').toLowerCase(),message=String(e?.message||'').toLowerCase();
  if(code==='email_not_confirmed'||message.includes('email not confirmed'))return 'Email verified नहीं है। Spam/Junk में सबसे नया verification email देखें, या Resend Verification Email दबाएँ।';
  if(code==='over_email_send_rate_limit'||message.includes('email rate limit'))return 'Email भेजने की सेवा की सीमा पूरी हो गई है। कृपया लगभग एक घंटे बाद फिर प्रयास करें। यदि पहले registration किया है, तो Login पर Resend Verification Email चुनें।';
  if(code==='over_request_rate_limit'||e?.status===429)return 'बहुत अधिक अनुरोध हुए हैं। कुछ समय रुककर फिर प्रयास करें।';
  if(code==='email_address_not_authorized'||message.includes('email address not authorized'))return 'इस email पर verification भेजना संभव नहीं हुआ। कृपया WhatsApp Support से संपर्क करें।';
  if(code==='otp_expired'||code==='email_link_expired')return 'पुराना verification link समाप्त हो गया है। नया verification email माँगें।';
  if(code==='invalid_credentials')return 'Email या password सही नहीं है। यदि आवश्यक हो तो Forgot Password का उपयोग करें।';
  if(code==='weak_password')return 'कृपया अधिक मजबूत password बनाएँ।';
  if(code==='email_exists'||code==='user_already_exists')return 'यदि account पहले से बना है, Login / Resend Verification Email का उपयोग करें।';
  if(code==='validation_failed'||code==='email_address_invalid')return 'कृपया email और सभी आवश्यक विवरण जाँचें।';
  if(message.includes('failed to fetch')||message.includes('network'))return 'Network connection में समस्या है। इंटरनेट जाँचकर फिर कोशिश करें।';
  return action==='login'?'Login नहीं हो सका। विवरण जाँचें या support से संपर्क करें।':'Email या account अनुरोध पूरा नहीं हुआ। कृपया थोड़ी देर बाद प्रयास करें या WhatsApp Support से संपर्क करें।';
 }
 let emailRequestUntil=0;
 function restrictEmailRequest(seconds=60){emailRequestUntil=Math.max(emailRequestUntil,Date.now()+seconds*1000);}
 function emailRequestReady(){if(Date.now()<emailRequestUntil){status('कृपया नया email अनुरोध भेजने से पहले '+Math.ceil((emailRequestUntil-Date.now())/1000)+' सेकंड रुकें।');return false;}return true;}
 function validEmail(input){return !!input.value.trim()&&input.checkValidity();}
 function showConfirmationGuidance(email){showAuth('login');$('auth-email').value=email;$('auth-password').value='';status('यदि registration स्वीकार हुआ है, सबसे नया verification email खोलें। Spam/Junk भी देखें। Email न मिले तो 60 सेकंड रुककर Resend Verification Email चुनें।');}
function showAuth(mode='login'){ $('authView').classList.remove('hide');$('dashboardView').classList.add('hide');$('sessionTimer').classList.add('hide');$('loginFields').classList.toggle('hide',mode!=='login');$('registerFields').classList.toggle('hide',mode!=='register');$('resetFields').classList.toggle('hide',mode!=='reset');$('authTitle').textContent=mode==='register'?'Create Student Account':mode==='reset'?'Reset Password':'Student Login';$('authSubtitle').textContent=mode==='register'?'Create your secure account to access courses and exams.':mode==='reset'?'We will email you a secure password reset link.':'Enter your registered email and password.';status('');}
function view(name){['overview','profile','exams','certificates'].forEach(v=>$('view-'+v).classList.toggle('hide',v!==name));document.querySelectorAll('[data-view]').forEach(b=>{const active=b.dataset.view===name;b.classList.toggle('active',active);if(active)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');});}
function setExamLinks(){const g=$('gstCount').value,t=$('itCount').value,a=$('accountingCount')?.value||'50';$('gstExam').href='exam.html?course=gst&count='+g;$('itExam').href='exam.html?course=income-tax&count='+t;if($('accountingExam'))$('accountingExam').href='exam.html?course=complete-accounting&count='+a;}
// Only display server-recorded breakdowns whose sums match the assessment record.
// Historical attempts with no breakdown retain their actual total marks.
function subjectRows(a) {
 const raw=a?.subject_results;
 if(!Array.isArray(raw)||!raw.length)return null;
 const seen=new Set();let max=0,obtained=0;
 for(const r of raw){
  if(!r||typeof r.subject!=='string'||!r.subject.trim()||seen.has(r.subject)||
   !Number.isInteger(r.max_marks)||r.max_marks<=0||!Number.isInteger(r.marks)||r.marks<0||r.marks>r.max_marks)return null;
  seen.add(r.subject);max+=r.max_marks;obtained+=r.marks;
 }
 return max===Number(a.question_count)&&obtained===Number(a.score)?raw:null;
}
function subjectSummary(a){
 const rows=subjectRows(a);
 return rows?'<details style="margin-top:6px"><summary>Subject-wise marks</summary><ul style="padding-left:18px">'+rows.map(r=>'<li>'+esc(r.subject)+': '+esc(r.marks)+' / '+esc(r.max_marks)+'</li>').join('')+'</ul></details>':'<small class="muted">Subject detail not recorded</small>';
}
async function loadDashboard(user){
 if(portalSigningOut||currentUser?.id!==user.id)return;$('authView').classList.add('hide');$('dashboardView').classList.remove('hide');$('studentEmail').textContent=user.email||'';view('overview');
 let p=await db.from('profiles').select('id,full_name,phone,father_name,mother_name,address,role,created_at').eq('id',user.id).maybeSingle();
 if(portalSigningOut||currentUser?.id!==user.id)return;
 profile=p.data||{id:user.id,full_name:user.user_metadata?.full_name||'',phone:user.user_metadata?.phone||'',father_name:'',mother_name:'',address:'',role:'student'};
 $('welcomeName').textContent='Welcome, '+(profile.full_name||'Student');$('profileName').value=profile.full_name||'';$('profilePhone').value=profile.phone||'';$('profileFather').value=profile.father_name||'';$('profileMother').value=profile.mother_name||'';$('profileAddress').value=profile.address||'';$('profileEmail').value=user.email||'';
 const a=await db.from('exam_attempts').select('id,course_id,question_count,score,percentage,passed,subject_results,submitted_at,courses(title,slug)').eq('student_id',user.id).order('submitted_at',{ascending:false}).limit(100);
 if(portalSigningOut||currentUser?.id!==user.id)return;
 attempts=a.data||[];const c=await db.from('certificates').select('id,certificate_number,issued_at,revoked_at,attempt_id,exam_attempts(question_count,score,percentage,passed,subject_results,courses(title,slug))').eq('student_id',user.id).order('issued_at',{ascending:false});
 if(portalSigningOut||currentUser?.id!==user.id)return;
 certificates=c.data||[];
 $('attemptCount').textContent=a.error?'—':String(attempts.length);$('certCount').textContent=c.error?'—':String(certificates.filter(x=>!x.revoked_at).length);
 $('averageScore').textContent=attempts.length?Math.round(attempts.reduce((n,x)=>n+Number(x.percentage||0),0)/attempts.length)+'%':'—';
 $('attemptsTable').innerHTML=a.error?'<p>Results could not be loaded. Please check database policies.</p>':attempts.length?'<table><thead><tr><th>Course</th><th>Questions</th><th>Score</th><th>Result</th><th>Date</th></tr></thead><tbody>'+attempts.map(x=>'<tr><td>'+esc(x.courses?.title||x.courses?.slug||'Course')+subjectSummary(x)+'</td><td>'+esc(x.question_count)+'</td><td>'+esc(x.percentage)+'%</td><td><span class="pill" style="'+(x.passed?'':'background:#fff0ee;color:#a33')+'">'+(x.passed?'PASS':'NOT PASSED')+'</span></td><td>'+esc(new Date(x.submitted_at).toLocaleDateString())+'</td></tr>').join('')+'</tbody></table>':'<p>No exam attempts found yet. Choose a course on Overview to begin.</p>';
 $('certificatesList').innerHTML=c.error?'<p>Certificates could not be loaded. Please check database policies.</p>':certificates.filter(x=>!x.revoked_at).length?certificates.filter(x=>!x.revoked_at).map((x,i)=>'<article class="tile" style="margin:12px 0"><div class="row"><div><h3>'+esc(x.exam_attempts?.courses?.title||'Course Certificate')+'</h3><p class="muted">Certificate No: '+esc(x.certificate_number)+'</p><small>Issued '+esc(new Date(x.issued_at).toLocaleDateString())+' · Score '+esc(x.exam_attempts?.percentage??'—')+'%</small></div><div class="actions"><a class="btn" href="verify-certificate.html?number='+encodeURIComponent(x.certificate_number)+'" target="_blank" rel="noopener">View / Verify</a><button class="btn" type="button" data-pdf="certificate" data-cert-index="'+i+'">Download Certificate PDF</button><button class="btn secondary" type="button" data-pdf="marksheet" data-cert-index="'+i+'">Download Marksheet PDF</button></div></div></article>').join(''):'<p>No certificates have been issued to your account yet.</p>';
 $('certificatesList').querySelectorAll('[data-pdf]').forEach(b=>b.addEventListener('click',async()=>{
   b.disabled=true;const out=$('certificateLookupStatus');out.textContent='Preparing PDF…';
   try{await downloadDocument(certificates.filter(x=>!x.revoked_at)[Number(b.dataset.certIndex)],b.dataset.pdf);out.textContent='PDF download started.';}
   catch(e){console.error('PDF download failed',e);out.textContent=e.message||'Unable to download PDF. Please retry.';}
   finally{b.disabled=false;}
 }))
 const requested=new URLSearchParams(location.search).get('certificate');
 if(requested){$('certificateLookup').value=requested.slice(0,80);view('certificates');}
 if(a.error||c.error) console.warn('Student records could not be fully loaded',a.error||c.error);
}
$('certificateLookupForm').addEventListener('submit',async e=>{e.preventDefault();const out=$('certificateLookupStatus'),button=$('certificateLookupButton');if(!currentUser)return;button.disabled=true;out.textContent='Checking certificate…';try{const number=$('certificateLookup').value.trim();if(!number){out.textContent='Please enter a certificate number.';return;}const {data,error}=await db.from('certificates').select('id,certificate_number,issued_at,revoked_at,attempt_id,exam_attempts(question_count,score,percentage,passed,subject_results,courses(title,slug))').eq('student_id',currentUser.id).eq('certificate_number',number).maybeSingle();if(error)throw error;if(!data||data.revoked_at||!data.exam_attempts?.passed){out.textContent='No valid certificate with this number belongs to your account.';return;}await downloadDocument(data,'certificate');out.textContent='Certificate PDF download started.';}catch(e){console.error('Certificate download failed',e);out.textContent=e.message||'Unable to download. Please try again or contact support.';}finally{button.disabled=false;}});
 $('loginBtn').addEventListener('click',async()=>{const email=$('auth-email').value.trim(),password=$('auth-password').value;if(!validEmail($('auth-email'))||!password){status('Enter your registered email and password.');return;}const b=$('loginBtn');if(b.disabled)return;b.disabled=true;status('Signing in…');try{const r=await db.auth.signInWithPassword({email,password});if(r.error)throw r.error;await adoptSession(r.data.session);}catch(e){status(authErrorText(e,'login'));}finally{b.disabled=false;}});
 $('resendConfirmationBtn').addEventListener('click',async()=>{const input=$('auth-email'),email=input.value.trim(),b=$('resendConfirmationBtn');if(!validEmail(input)){status('ऊपर अपना सही registered email भरें।');input.focus();return;}if(b.disabled||!emailRequestReady())return;b.disabled=true;restrictEmailRequest();status('Verification email request भेज रहे हैं…');try{const r=await db.auth.resend({type:'signup',email,options:{emailRedirectTo:returnToStudent}});if(r.error)throw r.error;status('यदि यह account verification के लिए पात्र है, नया email भेजा जाएगा। Inbox और Spam/Junk देखें; केवल सबसे नया link खोलें।');}catch(e){status(authErrorText(e,'resend'));}finally{b.disabled=false;}});
 $('registerBtn').addEventListener('click',async()=>{const name=$('auth-name').value.trim(),father=$('auth-father').value.trim(),mother=$('auth-mother').value.trim(),address=$('auth-address').value.trim(),phone=$('auth-phone').value.trim(),email=$('reg-email').value.trim(),password=$('reg-password').value;if(!name||!father||!mother||!address||!phone||!validEmail($('reg-email'))||password.length<8){status('सभी व्यक्तिगत विवरण, सही email और कम से कम 8 अक्षरों का password भरें।');return;}const b=$('registerBtn');if(b.disabled||!emailRequestReady())return; b.disabled=true;restrictEmailRequest();status('Creating account…');try{const r=await db.auth.signUp({email,password,options:{emailRedirectTo:returnToStudent,data:{full_name:name,phone,father_name:father,mother_name:mother,address}}});if(r.error)throw r.error;$('reg-password').value='';if(r.data.session){await adoptSession(r.data.session);}else{showConfirmationGuidance(email);}}catch(e){$('auth-email').value=email;status(authErrorText(e,'signup'));}finally{b.disabled=false;}});
$('showRegister').addEventListener('click',()=>showAuth('register'));$('showLogin').addEventListener('click',()=>showAuth('login'));$('forgotPassword').addEventListener('click',e=>{e.preventDefault();showAuth('reset');});$('resetBack').addEventListener('click',()=>{passwordRecoveryActive=false;$('resetRequestFields').classList.remove('hide');$('newPasswordFields').classList.add('hide');showAuth('login');});
let passwordRecoveryActive=false;
 $('resetBtn').addEventListener('click',async()=>{const input=$('reset-email'),email=input.value.trim(),b=$('resetBtn');if(!validEmail(input)){status('Enter your registered email address.');return;}if(b.disabled||!emailRequestReady())return;b.disabled=true;restrictEmailRequest();status('Sending recovery email…');try{const r=await db.auth.resetPasswordForEmail(email,{redirectTo:returnToStudent+'?reset=1'});if(r.error)throw r.error;status('Password reset link sent if this email is registered. Open the latest email on this same browser/device, then set a new password here. Also check Spam/Junk.');}catch(e){status(authErrorText(e,'reset'));}finally{b.disabled=false;}});
$('saveNewPassword').addEventListener('click',async()=>{const password=$('new-password').value,confirm=$('confirm-password').value;if(password.length<8){status('New password must be at least 8 characters.');return;}if(password!==confirm){status('New password and confirmation do not match.');return;}const b=$('saveNewPassword');b.disabled=true;status('Updating password…');try{const r=await db.auth.updateUser({password});if(r.error)throw r.error;passwordRecoveryActive=false;$('new-password').value='';$('confirm-password').value='';showAuth('login');status('Password updated successfully. Please sign in using your new password.');await db.auth.signOut();}catch(e){status(e.message||'Password could not be updated. Open the latest recovery email link again and retry.');}finally{b.disabled=false;}});
function showPasswordUpdate(){showAuth('reset');$('resetRequestFields').classList.add('hide');$('newPasswordFields').classList.remove('hide');status('Recovery link verified. Enter and confirm your new password below.');}
$('forgotUsername').addEventListener('click',e=>{e.preventDefault();status('Your username is your registered email address. If you cannot remember it, contact support using the account recovery link below. For privacy, the portal cannot display account emails here.');});

async function loadImage(src,timeout=8000){
 const img=new Image();
 await new Promise((resolve,reject)=>{
   const timer=setTimeout(()=>{img.onload=img.onerror=null;reject(new Error('Image request timed out'));},timeout);
   img.onload=()=>{clearTimeout(timer);resolve();};
   img.onerror=()=>{clearTimeout(timer);reject(new Error('Image could not be loaded'));};
   img.src=src;
 });
 return img;
}
function imageToPng(img,width=img.naturalWidth){
 const canvas=document.createElement('canvas');canvas.width=width;canvas.height=Math.round(width*img.naturalHeight/img.naturalWidth);
 const ctx=canvas.getContext('2d');ctx.drawImage(img,0,0,canvas.width,canvas.height);
 return {data:canvas.toDataURL('image/png'),width:canvas.width,height:canvas.height};
}
async function makeQRDataURL(text){
 if(typeof window.stsQrDataUrl!=='function')throw new Error('Offline QR encoder did not load. Please refresh.');
 return imageToPng(await loadImage(window.stsQrDataUrl(text)),840).data;
}
async function optionalPdfAsset(path,width=700){
 try{return imageToPng(await loadImage(new URL(path,document.baseURI).href),width);}
 catch(err){console.warn('Optional PDF asset unavailable:',path);return null;}
}
function placeAsset(doc,asset,x,y,w,h,alias){
 if(!asset)return false;
 const scale=Math.min(w/asset.width,h/asset.height),aw=asset.width*scale,ah=asset.height*scale;
 doc.addImage(asset.data,'PNG',x+(w-aw)/2,y+(h-ah)/2,aw,ah,alias,'FAST');return true;
}
async function downloadDocument(cert,kind){
 if(!currentUser||!cert||cert.revoked_at||!cert.exam_attempts?.passed)throw new Error('No valid certificate is available for this account.');
 const a=cert.exam_attempts,course=a.courses?.title||'Training Course',pct=Number(a.percentage||0),passed=!!a.passed;
 if(!window.jspdf?.jsPDF)throw new Error('PDF library did not load. Please refresh and try again.');
 const isCert=kind==='certificate';
 const {jsPDF}=window.jspdf,doc=new jsPDF({orientation:isCert?'landscape':'portrait',unit:'mm',format:'a4'}),w=isCert?297:210,h=isCert?210:297;
 const qrUrl='https://smarttaxsolution.site/verify-certificate.html?number='+encodeURIComponent(cert.certificate_number);
 const [logo,stamp,qr]=await Promise.all([
   optionalPdfAsset('assets/smart-tax-solution-logo.svg',1200),
   optionalPdfAsset('assets/stamp-exact.png').then(asset=>asset||optionalPdfAsset('assets/smart-tax-stamp.svg')),
   makeQRDataURL(qrUrl)
 ]);
 const logoData=logo?.data,stampData=stamp?.data;
 const navy=[20,43,74],gold=[190,145,54],muted=[95,108,124];
 doc.setFillColor(255,255,255);doc.rect(0,0,w,h,'F');
 doc.setDrawColor(...navy);doc.setLineWidth(1.1);doc.rect(7,7,w-14,h-14);
 doc.setDrawColor(...gold);doc.setLineWidth(.35);doc.rect(10,10,w-20,h-20);
 if(logoData){doc.addImage(logoData,'PNG',w/2-25,14,50,9.5,'STSLOGO','FAST');}
 doc.setTextColor(...navy);doc.setFont('helvetica','bold');
 if(isCert){
   // Landscape, print-ready award. Use only the issuer's own branding.
   const blue=[15,40,67],gold=[180,139,60],ink=[38,53,70],soft=[104,117,130],cream=[252,250,244],white=[255,255,255];
   const center=148.5;
   doc.setFillColor(...cream);doc.rect(0,0,w,h,'F');
   doc.setFillColor(...white);doc.roundedRect(9,9,279,192,2,2,'F');
   doc.setDrawColor(...blue);doc.setLineWidth(.7);doc.rect(5.5,5.5,286,199);
   doc.setDrawColor(...gold);doc.setLineWidth(.35);doc.rect(8,8,281,194);
   // Original, restrained navy-and-gold geometric frame.
   for(const [x,y,sx,sy] of [[9,9,1,1],[288,9,-1,1],[9,201,1,-1],[288,201,-1,-1]]){
     doc.setFillColor(...blue);doc.triangle(x,y,x+sx*32,y,x,y+sy*32,'F');
     doc.setFillColor(...gold);doc.triangle(x+sx*5,y,x+sx*36,y,x+sx*5,y+sy*5,'F');
     doc.setDrawColor(...gold);doc.setLineWidth(.7);doc.line(x+sx*2,y+sy*35,x+sx*2,y+sy*45);doc.line(x+sx*35,y+sy*2,x+sx*45,y+sy*2);
   }
   if(logoData)placeAsset(doc,logo,center-39,15,78,15,'STSLOGO');else{doc.setFont('helvetica','bold');doc.setFontSize(20);doc.setTextColor(...blue);doc.text('SMART TAX SOLUTION',center,25,{align:'center'});}
   doc.setFont('helvetica','normal');doc.setFontSize(8.5);doc.setTextColor(...soft);
   doc.text('Sri Ganganagar, Rajasthan  |  smarttaxsolution.site',center,34,{align:'center'});
   doc.setDrawColor(...gold);doc.setLineWidth(.45);doc.line(47,39,250,39);
   doc.setFont('helvetica','bold');doc.setFontSize(8);doc.setTextColor(...gold);
   doc.text('PROFESSIONAL TRAINING CREDENTIAL',center,46,{align:'center'});
   doc.setFont('times','bold');doc.setFontSize(30);doc.setTextColor(...blue);
   doc.text('Certificate of Completion',center,59,{align:'center'});
   doc.setFont('times','italic');doc.setFontSize(13);doc.setTextColor(...ink);
   doc.text('Proudly presented to',center,70,{align:'center'});
   // Bounded text keeps even long names/course titles inside their own slots.
   function title(value,y,maxSize,width,minSize){
     doc.setFont('times','bold');let sz=maxSize;doc.setFontSize(sz);
     while(doc.getTextWidth(String(value))>width&&sz>minSize){doc.setFontSize(--sz);}
     let lines=doc.splitTextToSize(String(value),width);
     while(lines.length>2&&sz>7){doc.setFontSize(--sz);lines=doc.splitTextToSize(String(value),width);}
     if(lines.length>2)throw new Error('Student name or course title is too long for this certificate. Contact support.');
     doc.text(lines,center,lines.length===2?y-3:y,{align:'center',lineHeightFactor:1.08});
   }
   doc.setTextColor(...blue);title(profile?.full_name||'Student Name',84,31,240,18);
   doc.setDrawColor(...gold);doc.setLineWidth(.3);doc.line(73,91,224,91);
   doc.setFont('times','italic');doc.setFontSize(13);doc.setTextColor(...ink);
   doc.text('has successfully completed the training course and passed the assessment in',center,99,{align:'center'});
   doc.setTextColor(...blue);title(course,112,23,244,15);
   // Actual recorded exam results, not invented grades or claims.
   doc.setFillColor(239,244,248);doc.roundedRect(36,124,225,21,2,2,'F');
   doc.setDrawColor(201,213,225);doc.setLineWidth(.3);doc.line(111,128,111,141);doc.line(186,128,186,141);
   const assessed=Number(a.question_count)>0&&a.score!=null?String(a.score)+' / '+String(a.question_count):'Recorded';
   for(const [x,label,value] of [[73.5,'ASSESSMENT SCORE',pct.toFixed(2)+'%'],[148.5,'MARKS OBTAINED',assessed],[223.5,'ASSESSMENT RESULT','PASSED']]){
     doc.setFont('helvetica','bold');doc.setFontSize(8);doc.setTextColor(...soft);doc.text(label,x,131,{align:'center'});
     doc.setTextColor(...blue);doc.setFontSize(16);doc.text(value,x,140,{align:'center'});
   }
   doc.setDrawColor(...gold);doc.setLineWidth(.35);doc.line(23,150,274,150);
   doc.setFont('helvetica','bold');doc.setFontSize(7.3);doc.setTextColor(...soft);doc.text('CREDENTIAL ID',32,157);doc.text('ISSUED ON',32,171);
   doc.setFont('helvetica','bold');doc.setFontSize(10);doc.setTextColor(...blue);
   const id=String(cert.certificate_number);while(doc.getTextWidth(id)>92&&doc.getFontSize()>7)doc.setFontSize(doc.getFontSize()-1);
   doc.text(id,32,162,{maxWidth:92});
   doc.setFontSize(10);doc.text(new Date(cert.issued_at).toLocaleDateString('en-IN',{day:'2-digit',month:'short',year:'numeric'}),32,176);
   doc.setFont('helvetica','normal');doc.setFontSize(7.5);doc.setTextColor(...soft);doc.text('Verify at smarttaxsolution.site',32,183);
   if(qr&&qr.startsWith('data:image/png;base64,')){doc.addImage(qr,'PNG',135.5,152,26,26,'CERTQR','FAST');doc.setFont('helvetica','bold');doc.setFontSize(7.5);doc.setTextColor(...blue);doc.text('SCAN TO VERIFY',center,183,{align:'center'});}
   else{doc.setFontSize(8);doc.text('Verify with credential ID',center,174,{align:'center'});}
   if(stampData)placeAsset(doc,stamp,231,151,28,28,'STSSTAMP');
   doc.setDrawColor(...gold);doc.line(222,179,268,179);
   doc.setFont('helvetica','bold');doc.setFontSize(8);doc.setTextColor(...blue);doc.text('Authorized Signatory',245,183,{align:'center'});
   doc.setDrawColor(...gold);doc.line(23,187,274,187);
   doc.setFont('helvetica','normal');doc.setFontSize(7.3);doc.setTextColor(...ink);
   doc.text('Issuer registrations: UDYAM-RJ-15-0042566  |  QMS ISO 9001:2015 record: GCS/QMS/11666',center,193,{align:'center'});
   doc.setFontSize(6.7);doc.setTextColor(...soft);
   doc.text('Private training certificate. Issuer registrations do not constitute government accreditation of the course.',center,197,{align:'center'});

 }else{
   // Print-ready statement of marks, using only actual server-scored results.
   const ink=[24,46,67],light=[239,245,248],green=[18,103,79];
   const recorded=subjectRows(a);
   const rows=recorded||[{subject:'Overall assessment (historical)',max_marks:Number(a.question_count),marks:Number(a.score)}];
   function markHeader(isContinuation=false){
    doc.setFillColor(255,255,255);doc.rect(0,0,w,h,'F');
    doc.setDrawColor(...navy);doc.setLineWidth(.65);doc.rect(8,8,w-16,h-16);
    doc.setDrawColor(...gold);doc.setLineWidth(.25);doc.rect(10,10,w-20,h-20);
    if(logoData)placeAsset(doc,logo,63,13,84,16,'STSLOGO');
    else{doc.setFont('helvetica','bold');doc.setFontSize(14);doc.setTextColor(...navy);doc.text('SMART TAX SOLUTION',w/2,23,{align:'center'});}
    doc.setFont('helvetica','bold');doc.setTextColor(...navy);doc.setFontSize(19);doc.text('STATEMENT OF MARKS',w/2,39,{align:'center'});
    doc.setFont('helvetica','normal');doc.setFontSize(9);doc.setTextColor(...muted);doc.text(isContinuation?'Subject breakdown - continued':'Student assessment record | Sri Ganganagar, Rajasthan',w/2,45,{align:'center'});
    doc.setDrawColor(...gold);doc.line(18,50,w-18,50);
   }
   markHeader();let y=58;
   const details=[['Student',profile?.full_name||'Student'],['Father',profile?.father_name||'-'],['Mother',profile?.mother_name||'-'],['Course',course],['Certificate No.',String(cert.certificate_number)],['Issued',new Date(cert.issued_at).toLocaleDateString('en-IN',{day:'2-digit',month:'short',year:'numeric'})]];
   for(const [label,value] of details){
    doc.setTextColor(...ink);doc.setFont('helvetica','bold');doc.setFontSize(9);doc.text(label,19,y);
    doc.setFont('helvetica','normal');const lines=doc.splitTextToSize(String(value),138);
    if(lines.length>3)throw new Error('Student details are too long for the marksheet. Please contact support.');
    doc.text(lines,54,y);y+=Math.max(7,lines.length*4.3+2);
   }
   y+=3;
   const widths=[83,29,30,30],x0=19;
   function tableHead(){
    doc.setFillColor(...navy);doc.rect(x0,y,172,10,'F');
    doc.setTextColor(255,255,255);doc.setFont('helvetica','bold');doc.setFontSize(8.5);
    let x=x0;['Subject / assessment','Maximum','Obtained','Percentage'].forEach((label,i)=>{doc.text(label,i===0?x+3:x+widths[i]/2,y+6.5,{align:i===0?'left':'center'});x+=widths[i];});y+=10;
   }
   function tableRow(r,i,total=false){
    doc.setFont('helvetica',total?'bold':'normal');doc.setFontSize(9);
    const lines=doc.splitTextToSize(String(r.subject),widths[0]-6),rh=Math.max(10,lines.length*4.5+5);
    if(y+rh>224){doc.addPage();markHeader(true);y=58;tableHead();}
    doc.setFillColor(...(total?[222,235,229]:i%2?light:[255,255,255]));doc.rect(x0,y,172,rh,'F');
    doc.setDrawColor(208,220,225);doc.setLineWidth(.18);doc.rect(x0,y,172,rh);
    doc.setTextColor(...ink);doc.text(lines,x0+3,y+5.2);
    const vals=[String(r.max_marks),String(r.marks),r.max_marks>0?(Math.round(10000*r.marks/r.max_marks)/100).toFixed(2)+'%':'-'];
    let xx=x0+widths[0];vals.forEach((v,j)=>{doc.text(v,xx+widths[j+1]/2,y+rh/2+1.3,{align:'center'});xx+=widths[j+1];});
    y+=rh;
   }
   tableHead();rows.forEach((r,i)=>tableRow(r,i));tableRow({subject:'TOTAL',max_marks:Number(a.question_count),marks:Number(a.score)},rows.length,true);
   if(y+16>230){doc.addPage();markHeader(true);y=58;}
   doc.setFont('helvetica','bold');doc.setFontSize(10);doc.setTextColor(...green);doc.text('Overall result: '+(passed?'PASS':'NOT PASSED')+'  |  '+pct.toFixed(2)+'%',19,y+8);
   if(!recorded){doc.setFont('helvetica','normal');doc.setFontSize(8);doc.setTextColor(...muted);doc.text('Subject-wise marks were not stored for this historical assessment.',19,y+14);}
   if(stampData)placeAsset(doc,stamp,22,237,33,30,'STSMARKSTAMP');
   doc.setFont('helvetica','bold');doc.setTextColor(...navy);doc.setFontSize(8);doc.text('Authorized Signatory',38.5,272,{align:'center'});
   if(qr&&qr.startsWith('data:image/png;base64,')){doc.addImage(qr,'PNG',160,236,28,28,'MARKQR','FAST');doc.setFontSize(7.5);doc.text('SCAN TO VERIFY',174,269,{align:'center'});}
   doc.setDrawColor(...gold);doc.line(19,276,w-19,276);doc.setFont('helvetica','normal');doc.setFontSize(7.5);doc.setTextColor(...muted);doc.text('Private training record | Verify at smarttaxsolution.site',w/2,281,{align:'center'});

 }
 await doc.save((isCert?'Certificate_':'Marksheet_')+String(cert.certificate_number).replace(/[^a-zA-Z0-9_-]/g,'_')+'.pdf',{returnPromise:true});
}

$('logoutBtn').addEventListener('click',finishPortalLogout);
$('sessionLogoutBtn').addEventListener('click',finishPortalLogout);
$('sessionContinueBtn').addEventListener('click',continuePortalSession);
$('backWebsiteLink').addEventListener('click',e=>{if(currentUser){e.preventDefault();alert('Please click Sign Out / Logout before opening the main website.');}});
document.querySelectorAll('[data-view]').forEach(b=>b.addEventListener('click',()=>view(b.dataset.view)));
$('gstCount').addEventListener('change',setExamLinks);$('itCount').addEventListener('change',setExamLinks);$('accountingCount')?.addEventListener('change',setExamLinks);
$('saveProfile').addEventListener('click',async()=>{if(!currentUser)return;const full_name=$('profileName').value.trim(),phone=$('profilePhone').value.trim(),father_name=$('profileFather').value.trim(),mother_name=$('profileMother').value.trim(),address=$('profileAddress').value.trim();if(!full_name||!father_name||!mother_name||!address||!phone){$('profileStatus').textContent='Please complete all profile details.';return;}const b=$('saveProfile');b.disabled=true;$('profileStatus').textContent='Saving…';try{const r=await db.from('profiles').update({full_name,phone,father_name,mother_name,address}).eq('id',currentUser.id);if(r.error)throw r.error;profile={...profile,full_name,phone,father_name,mother_name,address};$('welcomeName').textContent='Welcome, '+full_name;$('profileStatus').textContent='Profile updated successfully.';}catch(e){$('profileStatus').textContent='Could not save profile: '+(e.message||'Please try again.');}finally{b.disabled=false;}});
$('changePassword').addEventListener('click',async()=>{if(!currentUser?.email)return;try{const r=await db.auth.resetPasswordForEmail(currentUser.email,{redirectTo:location.origin+location.pathname+'?reset=1'});if(r.error)throw r.error;$('profileStatus').textContent='If eligible, a password reset link has been emailed to your registered address.';}catch(e){$('profileStatus').textContent=e.message||'Unable to request password reset.';}});
async function adoptSession(session){
 if(!session?.user||portalSigningOut||passwordRecoveryActive)return;
 const wasActive=currentUser?.id===session.user.id&&portalSessionKey===sessionKey(session)&&!$('dashboardView').classList.contains('hide');
 if(!startPortalSession(session))return;
 if(!wasActive)await loadDashboard(session.user);
}
function showLoginMessage(){
 const msg=new URLSearchParams(location.search).get('message');
 if(msg)status(msg.slice(0,200));
 else if(expiredVerification)status('Verification link की अवधि समाप्त हो गई है। अपना registered email भरें और Resend Verification Email दबाएँ।');
}
db.auth.onAuthStateChange((event,session)=>{setTimeout(async()=>{
 if(portalSigningOut)return;
 if(event==='PASSWORD_RECOVERY'){passwordRecoveryActive=true;stopPortalClock();currentUser=null;showPasswordUpdate();return;}
 if(event==='SIGNED_IN'&&passwordRecoveryActive){showPasswordUpdate();return;}
 if(session?.user){await adoptSession(session);}
 else if(event!=='INITIAL_SESSION'){stopPortalClock();currentUser=null;profile=null;attempts=[];certificates=[];showAuth('login');showLoginMessage();}
},0);});
(async()=>{
 setExamLinks();const {data}=await db.auth.getSession();
 if(passwordRecoveryActive)return;
 if(new URLSearchParams(location.search).get('reset')==='1'){showAuth('reset');status('Checking your password recovery link… If the link is valid, the new password form will appear.');return;}
 if(data?.session?.user)await adoptSession(data.session);
 else if(!currentUser){showAuth('login');showLoginMessage();}
})();
})();
