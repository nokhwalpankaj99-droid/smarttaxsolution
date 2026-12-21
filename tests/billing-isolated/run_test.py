from playwright.sync_api import sync_playwright, expect
from pathlib import Path
import fitz, json, re, xml.etree.ElementTree as ET
import zxingcpp
from urllib.parse import urlsplit, parse_qs
from PIL import Image
from datetime import date, timedelta
ROOT=Path(__file__).resolve().parent
SOURCE=ROOT.parents[1]
OUTPUT=ROOT/'output'
OUTPUT.mkdir(exist_ok=True)
mock=(ROOT/'mock-supabase.js').read_text()
results=[]
def check(name, detail=''):
    results.append({'test':name,'result':'PASS','detail':detail})
    print('PASS',name,detail,flush=True)
def enter(page,email,pw):
    page.locator('#loginForm input[name=email]').fill(email)
    page.locator('#loginForm input[name=pass]').fill(pw)
    page.get_by_role('button',name='Sign in',exact=True).click()
def tab(page,name):
    page.locator('#nav').get_by_role('button',name=name,exact=True).click()
def fill(page,selector,val):
    page.locator(selector).fill(str(val))
def status(page,text):
    expect(page.locator('#status')).to_contain_text(text,timeout=10000)
def save_pdf(page,name,text,expected_amount=None):
    expect(page.locator('#document')).to_contain_text(text)
    with page.expect_download(timeout=45000) as d:
        page.locator('#download').click()
    path=OUTPUT/(name+'.pdf');d.value.save_as(path)
    assert path.stat().st_size < 2*1024*1024, f'{name} PDF too large: {path.stat().st_size} bytes'
    with fitz.open(path) as doc:
        assert len(doc)>=1
        page0=doc[0]
        assert page0.get_images(),name+' no raster document'
        pix=page0.get_pixmap(matrix=fitz.Matrix(1.25,1.25),alpha=False)
        img=Image.frombytes("RGB",(pix.width,pix.height),pix.samples)
        assert len(img.getcolors(maxcolors=1000000) or [])>50, name+' blank PDF'
        img.save(OUTPUT/(name+'.png'))
        if expected_amount is not None:
            qr_pix=page0.get_pixmap(matrix=fitz.Matrix(3,3),alpha=False)
            qr_img=Image.frombytes('RGB',(qr_pix.width,qr_pix.height),qr_pix.samples)
            codes=zxingcpp.read_barcodes(qr_img)
            decoded=[v.text for v in codes if v.text.startswith('upi://pay?')]
            assert len(decoded)==1, f'{name}: payment QR not decoded'
            params=parse_qs(urlsplit(decoded[0]).query)
            assert params.get('pa')==['demo-payment@invalid'] and params.get('am')==[expected_amount] and params.get('cu')==['INR'], f'{name}: wrong QR payment fields'
            check('PDF QR independently decoded: '+name, 'Synthetic UPI ID and INR '+expected_amount)
        return {'pages':len(doc),'dimensions_mm':[round(page0.rect.width*25.4/72,1),round(page0.rect.height*25.4/72,1)],'bytes':path.stat().st_size}
with sync_playwright() as p:
    browser=p.chromium.launch(args=['--no-sandbox','--disable-dev-shm-usage'])
    ctx=browser.new_context(accept_downloads=True,viewport={'width':1280,'height':1024})
    attempts=[];errors=[]
    def route(r):
        url=r.request.url
        if 'supabase-js@2.49.4' in url:
            r.fulfill(content_type='application/javascript',body=mock)
        elif 'html2canvas/1.4.1/' in url:
            r.fulfill(content_type='application/javascript',path=ROOT/'vendor'/'html2canvas.min.js')
        elif 'jspdf/2.5.1/' in url:
            r.fulfill(content_type='application/javascript',path=ROOT/'vendor'/'jspdf.umd.min.js')
        elif url.startswith(('file:','data:','blob:')):
            r.continue_()
        else:
            attempts.append(url.split('?')[0]);r.abort()
    ctx.route('**/*',route)
    page=ctx.new_page();page.on('pageerror',lambda e:errors.append(str(e)))
    page.goto((SOURCE/'billing.html').as_uri())
    expect(page.locator('#loginForm')).to_be_visible();expect(page.locator('#app')).to_be_hidden()
    assert page.evaluate('window.__test.stats.reads')==0
    check('Login required before dashboard')
    enter(page,'demo-admin@example.invalid','WRONG-DEMO')
    status(page,'Invalid login credentials');expect(page.locator('#app')).to_be_hidden()
    check('Incorrect password does not unlock')
    enter(page,'demo-viewer@example.invalid','TEST-DEMO-SECRET')
    status(page,'not authorized for billing');expect(page.locator('#app')).to_be_hidden()
    check('Non-admin is denied')
    enter(page,'demo-admin@example.invalid','TEST-DEMO-SECRET')
    expect(page.locator('#mfaForm')).to_be_visible();expect(page.locator('#app')).to_be_hidden()
    fill(page,'#mfaForm input[name=code]','111111');page.locator('#mfaForm').get_by_role('button',name='Verify',exact=True).click()
    status(page,'Code incorrect or expired');expect(page.locator('#app')).to_be_hidden()
    check('Incorrect MFA code does not unlock')
    fill(page,'#mfaForm input[name=code]','246810');page.locator('#mfaForm').get_by_role('button',name='Verify',exact=True).click()
    expect(page.get_by_text('Accounts workspace')).to_be_visible();assert page.evaluate('window.__test.stats.verified')
    check('Demo admin MFA success', 'mock authentication, no production login')
    tab(page,'Clients');fill(page,'#clientForm [name=name]','QA DEMO CLIENT');fill(page,'#clientForm [name=phone]','0000000000');fill(page,'#clientForm [name=email]','qa@example.invalid');fill(page,'#clientForm [name=address]','TEST FIXTURE ONLY');page.locator('#clientForm').get_by_role('button',name='Save').click();status(page,'Client saved.')
    cid=page.evaluate('window.__test.rows.clients[0].id');check('Create client in test data')
    tab(page,'Services');fill(page,'#serviceForm [name=name]','QA GST filing - demo');fill(page,'#serviceForm [name=fee]',3000);page.locator('#serviceForm [name=kind]').select_option('Annual');page.locator('#serviceForm').get_by_role('button',name='Save').click();status(page,'Service saved.')
    sid=page.evaluate('window.__test.rows.services[0].id');check('Create service in test data')
    tab(page,'New invoice');page.locator('[name=client_id]').select_option(cid);page.locator('[name=kind]').select_option('Annual');fill(page,'[name=period_start]','2026-04-01');fill(page,'[name=period_end]','2027-03-31');page.locator('[name=service]').select_option(sid);page.get_by_role('button',name='Add selected item').click()
    expect(page.locator('#estimate')).to_contain_text('3,000.00');page.get_by_role('button',name='Save & create invoice').click();status(page,'Invoice saved.')
    expect(page.locator('#document')).to_contain_text('No GST has been charged');expect(page.locator('#document')).to_contain_text('3,000.00')
    expect(page.locator('.doc-logo')).to_be_visible();assert page.locator('.doc-watermark').count()==1
    expect(page.locator('#invoiceUpiQr')).to_be_visible();page.locator('#invoiceUpiQr').evaluate('(e)=>e.decode()')
    assert page.locator('#invoiceUpiQr').evaluate('e=>e.naturalWidth>0')
    check('Annual non-GST invoice, logo, watermark and QR')
    info=save_pdf(page,'invoice-unpaid','SERVICE INVOICE','3000.00')
    assert info['dimensions_mm']==[210.0,148.0] and info['pages']==1,info
    check('Invoice direct PDF download',str(info))
    page.locator('#close').click();iid=page.evaluate('window.__test.rows.invoices[0].id')
    tab(page,'Payments');page.locator('[name=invoice_id]').select_option(str(iid));fill(page,'[name=amount]',3500);page.get_by_role('button',name='Save & create receipt').click();status(page,'Payment exceeds outstanding amount');assert page.evaluate('window.__test.rows.payments.length')==0
    check('Overpayment is rejected by test backend')
    fill(page,'[name=amount]',1000);page.locator('[name=mode]').select_option('Cash');fill(page,'[name=reference]','QA-DEMO-UTR');page.get_by_role('button',name='Save & create receipt').click();status(page,'Payment recorded.')
    expect(page.locator('#document')).to_contain_text('1,000.00')
    info=save_pdf(page,'receipt','PAYMENT RECEIPT');assert info['pages']==1
    check('Partial payment receipt and direct PDF',str(info))
    page.locator('#close').click();tab(page,'Invoices');expect(page.locator('#view')).to_contain_text('Part paid');expect(page.locator('#view')).to_contain_text('2,000.00')
    page.locator('#view').get_by_role('button',name='PDF',exact=True).first.click();expect(page.locator('#document')).to_contain_text('Balance ₹2,000.00');expect(page.locator('#document')).to_contain_text('Amount: ₹2,000.00')
    info=save_pdf(page,'invoice-partpaid','SERVICE INVOICE','2000.00');check('Partial payment reduces invoice and QR balance',str(info))
    page.locator('#close').click();page.locator('#view').get_by_role('button',name='Payment link',exact=True).first.click();expect(page.locator('#payLinkDialog')).to_be_visible();expect(page.locator('#payLinkSummary')).to_contain_text('2,000.00');assert re.search('#[a-f0-9-]{36}$',page.locator('#payLinkUrl').input_value())
    link=page.locator('#payLinkUrl').input_value();token=link.split('#')[1];page.locator('#closePayLink').click();check('Invoice-linked payment share')
    pub=ctx.new_page();pub.add_init_script(script='window.__paymentFixture='+json.dumps({'token':token,'invoice_no':page.evaluate('window.__test.rows.invoices[0].invoice_no'),'firm_name':'Smart Tax Solution','balance':2000,'payment_status':'Outstanding','upi_id':'demo-payment@invalid'}))
    pub.goto((SOURCE/'pay.html').as_uri()+'#'+token);expect(pub.locator('#amount')).to_contain_text('2,000.00');expect(pub.locator('#qr')).to_be_visible();assert 'am=2000.00' in pub.locator('#pay').get_attribute('href');pub.close();check('Public payment link opens correct test balance and UPI QR; no payment sent')
    tab(page,'Ledger');page.locator('[name=ledgerClient]').select_option(cid);expect(page.locator('#view')).to_contain_text('2,000.00');page.get_by_role('button',name='Ledger PDF').click();expect(page.locator('#document')).to_contain_text('Closing balance');expect(page.locator('#document')).to_contain_text('2,000.00')
    info=save_pdf(page,'ledger','CLIENT LEDGER');assert info['dimensions_mm']==[210.0,297.0]
    check('Client ledger running balance and PDF',str(info))
    page.locator('#close').click()
    with page.expect_download() as d:page.get_by_role('button',name='Export Excel').click()
    target=OUTPUT/'ledger.xml';d.value.save_as(target);tree=ET.parse(target);assert 'TEST-INV' in target.read_text() and 'TEST-REC' in target.read_text()
    check('Excel-compatible ledger export')
    tab(page,'New invoice');page.locator('[name=client_id]').select_option(cid);fill(page,'#lines [name=description]','QA one-time test');fill(page,'#lines [name=rate]',500);page.get_by_role('button',name='Save & create invoice').click();status(page,'Invoice saved.')
    page.locator('#close').click();page.once('dialog',lambda d:d.accept('QA test cancellation only'));page.locator('#view').get_by_role('button',name='Remove',exact=True).first.click();status(page,'cancellation audit kept');page.get_by_role('button',name='Show removed invoices').click();expect(page.locator('#view')).to_contain_text('Cancelled');expect(page.locator('#view')).to_contain_text('QA test cancellation only')
    assert page.evaluate('window.__test.rows.invoices.filter(x=>x.status==="Cancelled").length')==1
    check('One-time invoice and cancellation audit (test only)')
    tab(page,'Create Payment Link');fill(page,'#requestForm [name=client_name]','QA STANDALONE');fill(page,'#requestForm [name=purpose]','QA no invoice');fill(page,'#requestForm [name=amount]',750);page.locator('#requestForm').get_by_role('button',name='Create Payment Link').click();status(page,'No invoice was generated');expect(page.locator('#payLinkDialog')).to_be_visible();expect(page.locator('#payLinkSummary')).to_contain_text('750.00');assert page.evaluate('window.__test.rows.invoices.length')==2
    page.locator('#closePayLink').click();page.once('dialog',lambda d:d.accept('QA cancel link'));page.get_by_role('button',name='Cancel link').click();status(page,'Payment link cancelled.')
    check('Standalone payment request and cancellation; no invoice')
    tab(page,'Cash book');expect(page.locator('#view')).to_contain_text('1,000.00');tab(page,'Reports');expect(page.locator('#view')).to_contain_text('2,000.00');tab(page,'Renewals');expect(page.locator('#view')).to_contain_text('Annual');tab(page,'Settings');expect(page.locator('#view')).to_contain_text('Non-GST mode is active')
    check('Cash book, FY reports, renewals and settings render')
    assert not errors,errors
    assert not any('supabase.co' in u for u in attempts),attempts
    check('No JavaScript errors or production database traffic',str(page.evaluate('window.__test.stats')))
    browser.close()
(OUTPUT/'results.json').write_text(json.dumps(results,indent=2))
