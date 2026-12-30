'use strict';
const content = {
'gst':{name:'GST की पढ़ाई',label:'GST',lessons:[
{title:'GST और Supply की बुनियाद',intro:'GST एक अप्रत्यक्ष कर है। किसी लेनदेन में कर तय करने से पहले उसकी प्रकृति, taxable value, classification और place of supply समझना जरूरी है।',points:['Taxable, exempt और zero-rated supply अलग अवधारणाएँ हैं।','आम intra-state taxable supply में CGST और SGST/UTGST; inter-state में IGST देखा जाता है।','वास्तविक दर और अपवाद हमेशा अधिसूचना से जाँचें।'],example:'उदाहरण: किसी वस्तु का कर से पहले मूल्य ₹2,500 और शिक्षण हेतु मान ली गई दर 12% है।\nGST = ₹2,500 × 12% = ₹300।\nकुल = ₹2,800। यह केवल गणना का उदाहरण है, वस्तु की वास्तविक दर नहीं।',source:'https://www.gst.gov.in/',question:'₹3,000 पर उदाहरण के लिए मान ली गई 10% कर दर से कर कितना होगा?',options:['₹30','₹300','₹3,300'],answer:1,why:'₹3,000 × 10 ÷ 100 = ₹300।'},
{title:'Registration और Compliance',intro:'पंजीकरण तय करने में व्यवसाय की गतिविधि, राज्य, turnover और लागू अपवादों को साथ में देखना होता है।',points:['GSTIN और registration status आधिकारिक पोर्टल से सत्यापित करें।','पता, व्यवसाय और अधिकृत हस्ताक्षरकर्ता में परिवर्तन की स्थिति में amendment नियम जाँचें।','सक्रिय registration के लिए लागू return और payment obligations का कैलेंडर रखें।'],example:'एक व्यवसाय नया कार्यालय खोल रहा है। पहले राज्य और supply model जाँचें। उसके बाद तय करें कि amendment चाहिए या नया registration। आवेदन और acknowledgement सुरक्षित रखें।',source:'https://www.gst.gov.in/',question:'ऑफिस का पंजीकृत पता बदलने पर पहले क्या जाँचेंगे?',options:['केवल लोगो बदलना','Registration amendment की आवश्यकता','सभी पुराने रिकॉर्ड खत्म करना'],answer:1,why:'सही registration details बनाए रखने के लिए लागू amendment प्रक्रिया जाँचें।'},
{title:'Invoice, Credit Note और E-way Bill',intro:'अच्छी billing का आधार है हर लेनदेन को सही विवरण और reference के साथ दर्ज करना। हर लेनदेन पर GST समान ढंग से नहीं लगता।',points:['Invoice में सही दिनांक, क्रमांक, पक्ष, वस्तु या सेवा, मूल्य और लागू tax details रखें।','वस्तुओं और सेवाओं का classification HSN/SAC के आधार पर जाँचें।','E-invoice तथा e-way bill की applicability अलग से जाँचें।'],example:'₹1,500 की बिक्री पर उदाहरण मात्र के लिए ₹180 GST है। कुल ₹1,680। बाद में माल वापस होने पर पहले मूल invoice से मिलान करें; applicable credit note और reporting नियम देखें।',source:'https://www.gst.gov.in/',question:'किसी बिक्री-वापसी में सबसे उपयोगी पहला दस्तावेज क्या है?',options:['मूल invoice','किसी और फर्म का PAN','बिना reference का नोट'],answer:0,why:'मूल invoice से बिक्री-वापसी और आवश्यक correction का सही संबंध बनता है।'},
{title:'ITC और GSTR-2B मिलान',intro:'Input Tax Credit का उद्देश्य पात्र खरीद पर दिए गए tax का अनुमत उपयोग है। केवल GSTR-2B में दिखाई देना पात्रता की अंतिम पुष्टि नहीं है।',points:['Purchase register एवं 2B को GSTIN, invoice number, date और amount के आधार पर मिलाएँ।','Missing invoice, credit note, duplicate और timing difference अलग रखें।','पात्रता, blocked credit और reversal की लागू शर्तें जाँचें।'],example:'खरीद register में GST ₹2,400 है। 2B से ₹2,000 match है। ₹400 difference को अलग working sheet में रखें। कारण और supporting invoice देखें; बिना जाँच ITC न लें।',source:'https://tutorial.gst.gov.in/userguide/returns/FAQ_gstr2b.htm',question:'Books में ₹4,100 tax और matching portal data ₹3,600 है। अंतर कितना है?',options:['₹7,700','₹500','₹3,600'],answer:1,why:'₹4,100 − ₹3,600 = ₹500; इसकी वजह अलग से जांचनी है।'},
{title:'GSTR-1, GSTR-3B और Return Process',intro:'Return तैयारी का काम books से शुरू होता है: outward supply details, tax liability और पात्र ITC के आधार पर reconciliation करें।',points:['GSTR-1/1A, जहाँ लागू हों, outward supply details के लिए उपयोग होते हैं।','GSTR-3B में applicable liability व ITC का सार और payment प्रक्रिया रहती है।','Preview, filing status, acknowledgement और actual payments सुरक्षित रखें।'],example:'महीने की illustrative output GST ₹3,200 है; eligible utilisable credit ₹1,700 मानें। अन्य adjustments या utilisation restrictions न हों तो simplified balance ₹1,500 है। वास्तविक return में लागू नियम जोड़ना आवश्यक है।',source:'https://tutorial.gst.gov.in/userguide/returns/Create_and_Submit_GSTR3B.htm',question:'Return को saved देखना क्या filing पूरा होने का प्रमाण है?',options:['हाँ, हर स्थिति में','नहीं, filed status और acknowledgement जाँचें','केवल print करने पर'],answer:1,why:'Draft या saved status और actual filed status एक नहीं हैं।'}
]},
'income-tax':{name:'Income Tax की पढ़ाई',label:'Income Tax',lessons:[
{title:'Income की पहचान और वर्गीकरण',intro:'Income Tax computation में सभी प्राप्तियों को सही श्रेणी में पहचानना पहला कदम है। हर bank credit income नहीं होता।',points:['Salary, business/profession, house property, capital gains और other sources के लिए लागू treatment समझें।','Loan और स्वयं के खातों के transfers को बिना जाँच income न मानें।','Income, supporting documents और reporting period का मिलान रखें।'],example:'एक व्यक्ति को ₹35,000 वेतन और ₹4,000 bank interest मिला। उदाहरण में income amounts ₹39,000 हैं। अपने खाते से ₹10,000 transfer केवल इसलिए न जोड़ें कि वह bank में credit हुआ।',source:'https://www.incometax.gov.in/iec/foportal/',question:'अपने एक खाते से दूसरे खाते में transfer अपने आप क्या बनता है?',options:['नई income नहीं','हमेशा salary','TDS credit'],answer:0,why:'स्वयं के खाते का transfer अपने आप नई आय स्थापित नहीं करता।'},
{title:'Deductions, Regimes और Computation',intro:'कर की सही working केवल rate से नहीं बनती। कर अवधि, tax regime, income और eligible deductions/relief का संयुक्त प्रभाव देखना पड़ता है।',points:['हर deduction या exemption की लागू eligibility और limit जाँचें।','Old/new regime की उपलब्धता और नियम taxpayer की स्थिति पर निर्भर हो सकते हैं।','एक ही expense का अनुचित दोहरा दावा न करें।'],example:'केवल गणना सीखने के लिए: eligible income base ₹95,000 और eligible deduction ₹15,000 मानें। simplified balance ₹80,000। यह किसी वास्तविक taxpayer की taxable income की घोषणा नहीं है।',source:'https://www.incometax.gov.in/iec/foportal/',question:'मान लें पात्र base ₹65,000 और अनुमत deduction ₹5,000। शेष कितना?',options:['₹70,000','₹60,000','₹5,000'],answer:1,why:'उदाहरण के दिए गए assumptions में ₹65,000 − ₹5,000 = ₹60,000।'},
{title:'ITR Preparation और E-verification',intro:'ITR बनाते समय सही taxpayer, अवधि, income sources और applicable form पहचानें। Prefilled data भी verify करना जरूरी है।',points:['Salary slips, interest statements, books और अन्य relevant records से मिलान करें।','Form validation और return preview देखें; applicable payment liability का निपटारा करें।','Submission के बाद verification तथा acknowledgement status जाँचें।'],example:'Prefill में interest ₹2,500 है लेकिन bank statement में ₹3,000 है। ₹500 difference का कारण जाँचें। reliable supporting record के अनुसार applicable correction करें; blindly submit न करें।',source:'https://www.incometax.gov.in/iec/foportal/help/identification-and-generation-of-applicable-itr-individual',question:'ITR prefill और supporting record में difference हो तो क्या करें?',options:['बिना देखे submit','Difference reconcile और सही विवरण verify करें','किसी और का record use करें'],answer:1,why:'Prefilled information जरूरी है लेकिन उसे सही source records से जाँचना आवश्यक है।'},
{title:'TDS, AIS और Tax Credit',intro:'TDS reconciliation में income amounts और verified tax credits को अलग-अलग रखें। AIS में अधिक व्यापक transaction information दिख सकती है।',points:['Form 16/16A, Form 26AS और AIS की applicable entries जाँचें।','PAN, reporting period और amount का मिलान करें।','Mismatch में supporting documents तथा applicable feedback/correction प्रक्रिया रखें।'],example:'Invoice ₹8,000, bank receipt ₹7,200 और प्रमाणित TDS ₹800 है। सरल accounting में ग्राहक का ₹8,000 settlement बनता है। Portal credit एवं eligibility अलग से verify करें।',source:'https://www.incometax.gov.in/iec/foportal/help/all-topics/e-filing-services/ais-annual-information-statement',question:'Fee ₹6,000, प्राप्ति ₹5,400 और verified TDS ₹600। कुल settlement?',options:['₹5,400','₹600','₹6,000'],answer:2,why:'₹5,400 cash/bank और ₹600 verified tax deducted का योग ₹6,000 है।'},
{title:'Notice, Processing और Refund',intro:'Return submission, verification, processing और refund status अलग चरण हैं। विभागीय संदेश मिलने पर official portal से authenticity जाँचें।',points:['Notice reference, period, issue और response deadline का record बनाएँ।','Intimation से filed return और supporting records का मिलान करें।','Login password या OTP किसी अज्ञात sender को न दें।'],example:'Processing intimation में tax credit कम दिखता है। return और verified challan/TDS records compare करें; difference की वजह निकालें और permitted official response route चुनें।',source:'https://www.incometax.gov.in/iec/foportal/help/how-to-know-the-itr-status',question:'Return file कर दिया है। Refund की पुष्टि कहाँ देखें?',options:['केवल social media','Official portal के status में','किसी अनजान payment link में'],answer:1,why:'Official status और official processing/refund information से पुष्टि करें।'}
]},
'complete-accounting':{name:'Accounting की पढ़ाई',label:'Accounting',lessons:[
{title:'Accounting Equation और Debit/Credit',intro:'हर accounting transaction का कम से कम दो खातों पर असर होता है। Assets = Liabilities + Equity accounting की मूल संरचना है।',points:['Asset और expense में increase सामान्यतः debit होता है।','Liability, equity और income में increase सामान्यतः credit होता है।','हर entry में total debit और credit बराबर होने चाहिए।'],example:'मालिक ने ₹25,000 cash business में लगाया।\nCash A/c Dr ₹25,000\nTo Capital A/c ₹25,000\nCash asset और owner equity दोनों बढ़े।',source:'https://www.icai.org/',question:'Assets ₹90,000 और liabilities ₹35,000 होने पर equity?',options:['₹1,25,000','₹55,000','₹35,000'],answer:1,why:'Assets − Liabilities = Equity; ₹90,000 − ₹35,000 = ₹55,000।'},
{title:'Voucher, Journal और Ledger',intro:'Voucher किसी लेनदेन का source record है। Journal entry account effect दर्ज करती है; ledger एक खाते की गतिविधियाँ और balance दिखाता है।',points:['Cash payment, receipt, purchase, sales और contra के लिए सही voucher context चुनें।','Original document number, party और date सही दर्ज करें।','गलत entry को traceable correction के साथ सुधारें।'],example:'Office stationery ₹450 नकद खरीदी।\nStationery Expense A/c Dr ₹450\nTo Cash A/c ₹450\nExpense बढ़ा और cash कम हुआ।',source:'https://www.icai.org/',question:'ग्राहक ने ₹900 बकाया bank में जमा किए। कौन सी entry सही है?',options:['Bank Dr; Customer Cr','Customer Dr; Bank Cr','Rent Dr; Bank Cr'],answer:0,why:'Bank asset बढ़ा और ग्राहक का receivable कम हुआ।'},
{title:'Inventory और Cost Accounting',intro:'Inventory records बताते हैं कि कितना stock उपलब्ध है, उसकी लागत क्या है और कौन सी वस्तु slow-moving है।',points:['Opening stock + purchases − closing stock से सरल periodic cost of goods sold निकाला जाता है।','FIFO एवं weighted average जैसी methods को लागू accounting framework के अनुसार चुनें।','Physical count और system quantity से मिलान करें।'],example:'Opening stock ₹7,000 + purchases ₹23,000 − closing stock ₹6,000 = ₹24,000 simplified cost of goods sold। कोई अन्य direct cost या adjustment नहीं माना गया।',source:'https://www.icai.org/',question:'Opening 40 pieces, purchase 20, sale 35। Closing stock?',options:['95','25','35'],answer:1,why:'40 + 20 − 35 = 25 pieces।'},
{title:'P&L, Balance Sheet और Bank Reconciliation',intro:'P&L अवधि का performance बताता है; Balance Sheet किसी तारीख की वित्तीय स्थिति। Bank reconciliation timing एवं posting differences पहचानता है।',points:['Gross profit = sales − cost of goods sold (सरल मॉडल)।','Operating expenses घटाकर operating result निकालें।','Bank statement को book bank ledger से मिलाएँ; unmatched items की वजह देखें।'],example:'Sales ₹45,000, cost of goods sold ₹29,000, operating expenses ₹10,000।\nGross profit ₹16,000।\nSimplified operating profit ₹6,000।',source:'https://www.icai.org/',question:'Current assets ₹48,000 और current liabilities ₹18,000। Working capital?',options:['₹30,000','₹66,000','₹18,000'],answer:0,why:'Working capital = current assets − current liabilities = ₹30,000।'},
{title:'GST/TDS Accounting और Month-end Review',intro:'Tax records में tax liability, eligible credit, deduction और actual payments को अलग समझना चाहिए। Compliance और accounting total के बीच reconciliation जरूरी है।',points:['GST invoice में taxable value और tax अलग रिकॉर्ड करें जहाँ लागू हो।','Customer payment में वास्तविक receipt और verified TDS अलग दर्ज रखें।','Month-end में sales, purchase, bank, receivables, payables और tax records मिलाएँ।'],example:'Taxable sale ₹2,000 और सिर्फ उदाहरण हेतु GST ₹200।\nCustomer Dr ₹2,200\nTo Sales ₹2,000; To Output GST ₹200।\nयह illustrative rate है, वास्तविक rate classification से जाँचें।',source:'https://www.gst.gov.in/',question:'Illustrative taxable sale ₹900 और tax ₹90। कुल customer receivable?',options:['₹900','₹810','₹990'],answer:2,why:'Taxable value और GST जोड़कर gross receivable ₹990 बनता है।'}
]}};

// Additional public lessons; append only to preserve saved chapter indexes.
const extraLessons={
  "gst": [
    {
      "title": "GST Payment, Challan और Ledgers",
      "intro": "Cash ledger, credit ledger और liability register अलग-अलग हैं। भुगतान और देय कर के समायोजन का रिकॉर्ड रखें।",
      "points": [
        "सही अवधि और tax head चुनें।",
        "Challan और भुगतान का प्रमाण सुरक्षित रखें।",
        "Credit utilisation तथा cash payment के लागू नियम आधिकारिक पोर्टल से जाँचें।"
      ],
      "example": "उदाहरण: पात्र credit ₹600 और उदाहरण की tax liability ₹900 है। दोनों एक ही head में उपयोग योग्य हों तो cash requirement ₹300।",
      "source": "https://www.gst.gov.in/",
      "question": "उदाहरण में नकद आवश्यकता कितनी है?",
      "options": [
        "₹300",
        "₹600",
        "₹900"
      ],
      "answer": 0,
      "why": "₹900 − ₹600 = ₹300; वास्तविक utilisation नियम जाँचें।"
    },
    {
      "title": "GSTR-1 और Sales Reconciliation",
      "intro": "Books की बिक्री को return डेटा से मिलाकर अंतर की वजह पहचानें।",
      "points": [
        "B2B/B2C और credit notes अलग रखें।",
        "Invoice number, GSTIN, taxable value और tax head मिलाएँ।",
        "भरी हुई अवधि के सुधार के लिए लागू तरीका और समयसीमा जाँचें।"
      ],
      "example": "Books में taxable sales ₹1,20,000 और return summary ₹1,15,000 है। ₹5,000 की missing या गलत classification वाली entry खोजें।",
      "source": "https://www.gst.gov.in/",
      "question": "मिलान का अंतर कितना है?",
      "options": [
        "₹1,15,000",
        "₹5,000",
        "₹2,35,000"
      ],
      "answer": 1,
      "why": "₹1,20,000 − ₹1,15,000 = ₹5,000।"
    },
    {
      "title": "E-Invoice, IRN और QR Code",
      "intro": "E-invoicing में पात्र लेनदेन की सूचना IRP को भेजी जाती है। वर्तमान threshold, exemptions और reporting limits की जाँच करें।",
      "points": [
        "Invoice master data तैयार रखें।",
        "IRN और signed QR को original invoice से मिलाएँ।",
        "गलती या cancellation की प्रक्रिया और समयसीमा आधिकारिक स्रोत से देखें।"
      ],
      "example": "किसी invoice में GSTIN और amount गलत है। उसे सिर्फ PDF संपादित कर सही न मानें; portal record और वैध सुधार की प्रक्रिया भी जाँचें।",
      "source": "https://www.gst.gov.in/",
      "question": "IRN approval के बाद क्या मिलाना चाहिए?",
      "options": [
        "केवल PDF रंग",
        "केवल ग्राहक का नाम",
        "Invoice, IRN और QR"
      ],
      "answer": 2,
      "why": "Portal record और invoice के identifiers का मिलान करें।"
    },
    {
      "title": "E-Way Bill और माल का परिवहन",
      "intro": "माल भेजने से पहले लागू e-way bill नियम, exemptions, validity और दस्तावेज जाँचें।",
      "points": [
        "Invoice या delivery challan की सही जानकारी लें।",
        "Transporter और vehicle details की जरूरत पहचानें।",
        "Validity और परिवर्तन की प्रक्रिया आधिकारिक पोर्टल से जाँचें।"
      ],
      "example": "उदाहरण: Dispatch team को माल भेजना है। पहले invoice, destination, वाहन विवरण और लागू e-way bill स्थिति मिलाएँ।",
      "source": "https://ewaybillgst.gov.in/",
      "question": "Dispatch से पहले क्या जाँचें?",
      "options": [
        "केवल वाहन का रंग",
        "Invoice, परिवहन और लागू e-way bill",
        "केवल प्राप्तकर्ता का नाम"
      ],
      "answer": 1,
      "why": "माल और movement से जुड़ी सभी लागू आवश्यकताओं की जाँच करें।"
    },
    {
      "title": "Annual Return और Year-end GST Review",
      "intro": "वर्ष समाप्ति पर books, returns और ledgers का मिलान करें। Annual return तथा reconciliation statement की लागू पात्रता जाँचें।",
      "points": [
        "Financial year के सभी महीने शामिल करें।",
        "Revisions, credit notes, ITC reversals और reclaims का रिकॉर्ड रखें।",
        "अंतर स्पष्ट करें; शून्य दिखाने के लिए काल्पनिक entries न लगाएँ।"
      ],
      "example": "Books sales ₹10 लाख और reconciled returns ₹9.8 लाख। ₹20,000 का वास्तविक कारण पहचानकर supporting documents रखें।",
      "source": "https://www.gst.gov.in/",
      "question": "अंतर मिलने पर सही कदम?",
      "options": [
        "वास्तविक कारण और दस्तावेज खोजें",
        "बिना आधार entry बनाएं",
        "अंतर छिपाएँ"
      ],
      "answer": 0,
      "why": "Reconciliation को प्रमाणित करें; adjustment वास्तविक आधार पर हो।"
    }
  ],
  "income-tax": [
    {
      "title": "Advance Tax और Tax Payment Records",
      "intro": "लागू वर्ष में tax payment की जरूरत, due dates और exemptions आधिकारिक नियमों से जाँचें।",
      "points": [
        "अनुमानित आय और tax credits का रिकॉर्ड रखें।",
        "Challan विवरण, PAN और tax period जाँचें।",
        "Return से पहले payments का मिलान करें।"
      ],
      "example": "उदाहरण: अनुमानित tax ₹40,000 और मान्य credits ₹25,000 है। शेष गणना ₹15,000 है; वास्तविक payment schedule नियमों से तय होगा।",
      "source": "https://www.incometax.gov.in/",
      "question": "उदाहरण का शेष कर?",
      "options": [
        "₹65,000",
        "₹15,000",
        "₹25,000"
      ],
      "answer": 1,
      "why": "₹40,000 − ₹25,000 = ₹15,000।"
    },
    {
      "title": "AIS, TIS और Form 26AS Reconciliation",
      "intro": "अलग-अलग records में दिखाई दे रही income और credits का दस्तावेजों के साथ मिलान करें।",
      "points": [
        "सही अवधि चुनें।",
        "Salary, interest, tax credit और duplicate entries जाँचें।",
        "Mismatch पर लागू feedback या correction प्रक्रिया का उपयोग करें।"
      ],
      "example": "Bank statement में interest ₹4,000 और AIS में ₹5,000 है। ₹1,000 अंतर के कारण का प्रमाण से मिलान करें।",
      "source": "https://www.incometax.gov.in/",
      "question": "अंतर कितना है?",
      "options": [
        "₹9,000",
        "₹1,000",
        "₹4,000"
      ],
      "answer": 1,
      "why": "₹5,000 − ₹4,000 = ₹1,000।"
    },
    {
      "title": "ITR Documents और Compliance Checklist",
      "intro": "ITR भरने से पहले आय, deductions, कर भुगतान और बैंक संबंधी विवरण व्यवस्थित करें।",
      "points": [
        "Salary, business तथा अन्य आय के रिकॉर्ड रखें।",
        "Financial year तथा assessment/tax year की सही पहचान करें।",
        "Submission और verification acknowledgement सुरक्षित रखें।"
      ],
      "example": "अलग बैंक में interest होने पर हर bank statement की summary तैयार करें और AIS से मिलाएँ।",
      "source": "https://www.incometax.gov.in/",
      "question": "Return filing के बाद क्या सुरक्षित रखें?",
      "options": [
        "सिर्फ स्क्रीन का रंग",
        "Acknowledgement और verification रिकॉर्ड",
        "किसी और का PAN"
      ],
      "answer": 1,
      "why": "Acknowledgement और verification रिकॉर्ड रखें।"
    }
  ],
  "complete-accounting": [
    {
      "title": "Excel में Account Reconciliation",
      "intro": "Spreadsheet से books और statement का मिलान आसान होता है।",
      "points": [
        "Unique invoice number और date रखें।",
        "SUMIFS, XLOOKUP या equivalent lookup का उपयोग करें।",
        "Duplicate और mismatch अलग दिखाएँ; source records सुरक्षित रखें।"
      ],
      "example": "Books ₹12,500 और statement ₹12,000। Difference column में ₹500 दिखेगा।",
      "source": "https://support.microsoft.com/office",
      "question": "अंतर कितना है?",
      "options": [
        "₹500",
        "₹24,500",
        "₹12,000"
      ],
      "answer": 0,
      "why": "₹12,500 − ₹12,000 = ₹500।"
    },
    {
      "title": "TallyPrime और BUSY: Voucher Workflow",
      "intro": "Accounting software में सही master, voucher और supporting document का उपयोग करें।",
      "points": [
        "Ledger master और GST classification की जाँच करें।",
        "Sales, purchase, payment और receipt voucher का सही प्रकार चुनें।",
        "Update से पहले backup रखें और official release notes पढ़ें।"
      ],
      "example": "ग्राहक से ₹2,000 मिले। Receipt voucher में सही customer ledger और bank/cash चुनें, reference सुरक्षित रखें।",
      "source": "https://help.tallysolutions.com/",
      "question": "ग्राहक से भुगतान मिलने पर कौन-सा voucher?",
      "options": [
        "Purchase",
        "Receipt",
        "Sales return"
      ],
      "answer": 1,
      "why": "Receipt voucher भुगतान प्राप्ति दर्ज करता है।"
    },
    {
      "title": "Payroll, EPF और ESIC Records",
      "intro": "Employee pay records, statutory deductions और employer contribution का मिलान रखें।",
      "points": [
        "Wage register और attendance की जाँच करें।",
        "लागू EPF/ESIC पात्रता और दरें आधिकारिक स्रोत से जाँचें।",
        "Challan, returns और कर्मचारी record सुरक्षित रखें।"
      ],
      "example": "Gross wage ₹15,000 है। उदाहरण में कुल authorised deductions ₹1,200 होने पर net pay ₹13,800 है। यह कोई वैधानिक दर नहीं है।",
      "source": "https://www.epfindia.gov.in/",
      "question": "उदाहरण की net pay?",
      "options": [
        "₹16,200",
        "₹13,800",
        "₹1,200"
      ],
      "answer": 1,
      "why": "₹15,000 − ₹1,200 = ₹13,800।"
    }
  ]
};
Object.entries(extraLessons).forEach(([key,lessons])=>content[key].lessons.push(...lessons));
const $=id=>document.getElementById(id);
let course='gst',chapter=0,progress={};
try{const p=JSON.parse(localStorage.getItem('sts-learning-progress-v1')||'{}');if(p&&typeof p==='object'&&!Array.isArray(p))progress=p;}catch(e){}
const done=(c)=>Array.isArray(progress[c])?progress[c].filter(n=>Number.isInteger(n)&&n>=0&&n<content[c].lessons.length):[];
const params=new URLSearchParams(location.search);if(Object.hasOwn(content,params.get('course')))course=params.get('course');
function render(){
const track=content[course],l=track.lessons[chapter],completed=[...new Set(done(course))];
document.querySelectorAll('[data-course]').forEach(b=>{b.setAttribute('aria-pressed',String(b.dataset.course===course));const small=b.querySelector('small');if(small)small.textContent=content[b.dataset.course].lessons.length+' विषय';});
$('track-title').textContent=track.name;$('progress-fill').style.width=(completed.length/track.lessons.length*100)+'%';$('progress-fill').parentElement.setAttribute('aria-valuemax',String(track.lessons.length));$('progress-fill').parentElement.setAttribute('aria-valuenow',String(completed.length));$('progress-text').textContent=completed.length+' / '+track.lessons.length+' अध्याय पूरे';
$('chapter-list').replaceChildren();track.lessons.forEach((lesson,i)=>{const b=document.createElement('button');b.type='button';b.className='chapter';b.setAttribute('aria-current',i===chapter?'step':'false');b.textContent=(i+1)+'. '+lesson.title;if(completed.includes(i)){const s=document.createElement('span');s.className='done';s.textContent=' ✓';s.setAttribute('aria-label','पूरा');b.appendChild(s);}b.addEventListener('click',()=>{chapter=i;render();});$('chapter-list').appendChild(b);});
$('lesson-tag').textContent=track.label+' • अध्याय '+(chapter+1)+' / '+track.lessons.length;$('lesson-title').textContent=l.title;$('lesson-intro').textContent=l.intro;$('lesson-points').replaceChildren(...l.points.map(t=>{const li=document.createElement('li');li.textContent=t;return li;}));$('lesson-example').textContent=l.example;
const a=document.createElement('a');a.textContent='आधिकारिक संदर्भ';a.href=l.source;a.target='_blank';a.rel='noopener noreferrer';$('lesson-source').replaceChildren(a);
$('previous').disabled=chapter===0;$('next').disabled=chapter===track.lessons.length-1;$('complete').textContent=completed.includes(chapter)?'पूरा हो चुका है ✓':'अध्याय पूरा करें';$('complete').disabled=completed.includes(chapter);
$('quiz-question').textContent=l.question;$('quiz-options').replaceChildren(...l.options.map((o,i)=>{const lab=document.createElement('label');const input=document.createElement('input');input.type='radio';input.name='answer';input.value=String(i);input.required=true;lab.append(input,document.createTextNode(o));return lab;}));$('feedback').textContent='';
}
document.querySelectorAll('[data-course]').forEach(b=>b.addEventListener('click',()=>{course=b.dataset.course;chapter=0;render();}));$('previous').addEventListener('click',()=>{if(chapter>0){chapter--;render();}});$('next').addEventListener('click',()=>{if(chapter<content[course].lessons.length-1){chapter++;render();}});$('complete').addEventListener('click',()=>{progress[course]=[...new Set([...done(course),chapter])];try{localStorage.setItem('sts-learning-progress-v1',JSON.stringify(progress));}catch(e){}render();});
$('practice').addEventListener('submit',e=>{e.preventDefault();const sel=new FormData(e.target).get('answer');if(sel===null)return;const l=content[course].lessons[chapter];$('feedback').textContent=(Number(sel)===l.answer?'सही उत्तर! ':'फिर सोचिए। ')+l.why;});
render();
