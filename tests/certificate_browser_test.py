from playwright.sync_api import sync_playwright, expect
from pathlib import Path
import fitz, threading, http.server, functools, os, urllib.request
root=Path(__file__).resolve().parents[1]
output=root/'browser-test-results';output.mkdir(exist_ok=True)
pdf_library=output/'jspdf.umd.min.js'
if not pdf_library.exists(): urllib.request.urlretrieve('https://cdn.jsdelivr.net/npm/jspdf@2.5.1/dist/jspdf.umd.min.js',pdf_library)
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(http.server.SimpleHTTPRequestHandler,directory=root))
threading.Thread(target=server.serve_forever,daemon=True).start()
base=f'http://127.0.0.1:{server.server_port}'
mock=r"""
const record={id:'test-certificate',certificate_number:'STS-TEST-BROWSER-20261219',issued_at:'2026-12-19T00:00:00Z',revoked_at:null,attempt_id:'test-attempt',exam_attempts:{question_count:50,score:45,percentage:90,passed:true,subject_results:[{subject:'GST fundamentals & supply',max_marks:10,marks:9},{subject:'Registration & compliance',max_marks:10,marks:9},{subject:'Invoicing & movement of goods',max_marks:10,marks:9},{subject:'Input tax credit & reconciliation',max_marks:10,marks:9},{subject:'Returns, refunds & exports',max_marks:10,marks:9}],courses:{title:'GST Course',slug:'gst'}}};
const user={id:'fixture-student',email:'example@example.invalid'};
window.supabase={createClient:()=>({auth:{getSession:async()=>({data:{session:{user}}}),onAuthStateChange:()=>{},getUser:async()=>({data:{user}})},from(table){
 let filters={};
 function get(){if(table==='profiles')return {data:{id:user.id,full_name:'Browser Test Fixture',phone:'',role:'student'},error:null};
 if(table==='certificates')return {data:filters.certificate_number?(filters.certificate_number===record.certificate_number&&filters.student_id===user.id?record:filters.certificate_number==='REVOKED'?{...record,revoked_at:'2026-12-19'}:filters.certificate_number==='FAILED'?{...record,exam_attempts:{...record.exam_attempts,passed:false}}:null):[record],error:null};
 return {data:[],error:null};}
 const q={select:()=>q,eq:(k,v)=>{filters[k]=v;return q;},order:()=>q,limit:()=>q,maybeSingle:async()=>get(),then:(resolve)=>resolve(get())};
 return q;
},rpc(name,params){let response=params.p_certificate_number===record.certificate_number?{data:[{...record,student_name:'Browser Test Fixture',course_title:'GST Course',status:'VALID'}],error:null}:params.p_certificate_number==='SERVICE-ERROR'?{data:null,error:{message:'test error'}}:{data:[],error:null};return {abortSignal:async()=>response};}})};
"""
with sync_playwright() as p:
 browser=p.chromium.launch(headless=True,args=['--no-sandbox'])
 ctx=browser.new_context(accept_downloads=True)
 def route(r):
  url=r.request.url
  if url.startswith(base):r.continue_()
  elif '@supabase/supabase-js' in url:r.fulfill(status=200,content_type='application/javascript',body=mock)
  elif 'jspdf@' in url:r.fulfill(status=200,content_type='application/javascript',body=pdf_library.read_text())
  else:r.abort()
 ctx.route('**/*',route)
 page=ctx.new_page()
 errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.goto(base+'/student.html?certificate=STS-TEST-BROWSER-20261219')
 page.locator('#certificateLookupButton').wait_for(state='visible')
 with page.expect_download(timeout=20000) as d:page.locator('#certificateLookupButton').click()
 download=d.value
 target=output/'test-certificate.pdf';download.save_as(target)
 assert download.suggested_filename=='Certificate_STS-TEST-BROWSER-20261219.pdf',download.suggested_filename
 doc=fitz.open(target);txt=doc[0].get_text()
 for expected in ('Browser Test Fixture','STS-TEST-BROWSER-20261219','90.00%','45 / 50','PASSED','Certificate of Completion','UDYAM-RJ-15-0042566','Private training certificate'):assert expected in txt, expected
 assert len(doc)==1, len(doc)
 # New certificate deliberately uses only issuer brand, verification QR and authorized stamp.
 images=doc[0].get_images(); assert len(images)==3, len(images)
 rects=[rect for im in images for rect in doc[0].get_image_rects(im[0])]
 assert any(r.y0<100 and r.width>r.height for r in rects), 'Issuer logo missing'
 assert any(abs((r.x0+r.x1)/2-doc[0].rect.width/2)<10 and r.y0>400 and abs(r.width-r.height)<5 for r in rects), 'QR missing or misplaced'
 assert any(r.x0>600 and r.y0>400 for r in rects), 'Authorized stamp missing'
 assert doc[0].rect.width>doc[0].rect.height
 doc[0].get_pixmap(matrix=fitz.Matrix(1.25,1.25)).save(output/'certificate-render.png')
 print('PASS: actual PDF browser download, expected filename, one-page landscape, correct student/number/score/disclaimer, embedded QR, issuer brand and stamp images, registration and actual marks')
 with page.expect_download(timeout=20000) as d:page.get_by_role('button',name='Download Marksheet PDF').click()
 marks=output/'test-marksheet.pdf';d.value.save_as(marks);mdoc=fitz.open(marks);mtxt=' '.join(mdoc[i].get_text() for i in range(len(mdoc)))
 for expected in ('STATEMENT OF MARKS','GST fundamentals & supply','Registration & compliance','Invoicing & movement of goods','Input tax credit & reconciliation','Returns, refunds & exports','TOTAL','90.00%','Overall result: PASS'):assert expected in mtxt,expected
 assert len(mdoc)==1, len(mdoc)
 assert len(mdoc[0].get_images())==3, 'Marksheet logo, QR or stamp missing'
 mdoc[0].get_pixmap(matrix=fitz.Matrix(1.1,1.1)).save(output/'marksheet-render.png')
 print('PASS: actual subject-wise marksheet download, total, QR, and percentage')
 for value in ('UNKNOWN','REVOKED','FAILED'):
  page.locator('#certificateLookup').fill(value);page.locator('#certificateLookupButton').click()
  expect(page.locator('#certificateLookupStatus')).to_have_text('No valid certificate with this number belongs to your account.')
  print('PASS: denied',value)
 page.goto(base+'/verify-certificate.html?number=STS-TEST-BROWSER-20261219')
 page.get_by_role('heading',name='Valid certificate',exact=True).wait_for()
 assert page.get_by_text('Browser Test Fixture').is_visible()
 assert 'certificate=STS-TEST-BROWSER-20261219' in page.get_by_role('link',name='Sign in to download your certificate').get_attribute('href')
 page.locator('#number').fill('UNKNOWN');page.get_by_role('button',name='Verify certificate').click()
 page.get_by_role('heading',name='Certificate not found or revoked').wait_for()
 page.locator('#number').fill('SERVICE-ERROR');page.get_by_role('button',name='Verify certificate').click()
 page.get_by_role('heading',name='Verification temporarily unavailable').wait_for()
 print('PASS: QR deep-link, valid, invalid, service-error browser paths')
 print('Browser page errors:',errors)
 assert not errors
 browser.close()
server.shutdown()

