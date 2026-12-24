/* Smart Tax Solution — website help + opt-in, server-protected OpenAI mode. */
(() => {
  'use strict';
  const TOPICS = [
  [
    "gst",
    "GST basics",
    "GST की जानकारी",
    "gst|जीएसटी|goods and services tax|cgst|sgst|igst|जी एस टी|gst kya|gst kya hai",
    "GST is a goods and services tax. The free learning materials explain CGST, SGST, IGST, input tax credit and sample invoice calculations. The applicable rate and place-of-supply rules must be confirmed for each transaction.",
    "GST वस्तु एवं सेवा कर है। मुफ्त अध्ययन सामग्री में CGST, SGST, IGST और ITC के साथ बिल के उदाहरण समझाए गए हैं। हर लेनदेन पर लागू दर व Place of Supply के नियम जाँचें।",
    [
      [
        "GST services",
        "/gst-services.html"
      ],
      [
        "Free GST lessons",
        "/learning.html"
      ],
      [
        "Official GST portal",
        "https://www.gst.gov.in/"
      ]
    ]
  ],
  [
    "gst-registration",
    "GST registration",
    "GST रजिस्ट्रेशन",
    "gst registration|gst number|gst no|gstin registration|gst apply|new gst|gst banwana|gst banana|gst kaise|जीएसटी रजिस्ट्रेशन|पंजीकरण|gst documents|registration documents|trn|arn|reg-06",
    "For a GST registration enquiry, prepare business constitution, activity, business address proof, identity and authorised-signatory details. The official registration portal has a new registration workflow and application tracking. Check the applicable registration conditions before submitting.",
    "GST रजिस्ट्रेशन के लिए फर्म का प्रकार, व्यवसाय की गतिविधि, पते का प्रमाण, पहचान और अधिकृत हस्ताक्षरकर्ता की जानकारी तैयार रखें। ऑनलाइन आवेदन और ARN स्थिति GST पोर्टल पर देख सकते हैं। पहले लागू पात्रता जाँचें।",
    [
      [
        "GST registration help",
        "/gst-services.html"
      ],
      [
        "Document checklist",
        "/client-resources.html"
      ],
      [
        "Registration lesson",
        "/learning.html#gst-video-02"
      ],
      [
        "Official GST portal",
        "https://www.gst.gov.in/"
      ]
    ]
  ],
  [
    "gst-return",
    "GST returns",
    "GST रिटर्न",
    "gstr 1|gstr1|gstr 3b|gstr3b|gst return|return filing gst|gst return filing|nil return|gst filing|जीएसटी रिटर्न|जीएसटी रिटर्न फाइल|sale return|purchase register|annual return|gstr 9|gstr9",
    "Smart Tax Solution offers assistance with GSTR-1, GSTR-3B and applicable annual returns. Gather sales and purchase registers, invoices, credit/debit notes and portal records for the return period. The due date depends on applicable rules and filing profile.",
    "Smart Tax Solution GSTR-1, GSTR-3B और लागू वार्षिक रिटर्न की सहायता देता है। संबंधित अवधि की बिक्री-खरीद रजिस्टर, बिल, क्रेडिट/डेबिट नोट और पोर्टल रिकॉर्ड तैयार रखें। अंतिम तिथि लागू नियमों और फाइलिंग प्रोफाइल पर निर्भर है।",
    [
      [
        "GST services",
        "/gst-services.html"
      ],
      [
        "GST record checklist",
        "/tax-guides.html#gst"
      ],
      [
        "Official portal",
        "https://www.gst.gov.in/"
      ]
    ]
  ],
  [
    "itc",
    "ITC & reconciliation",
    "ITC और मिलान",
    "itc|gstr 2b|gstr2b|2b|input tax credit|gst reconciliation|gst mismatch|purchase mismatch|gst credit|आईटीसी|मिलान|इनपुट टैक्स",
    "Compare purchase register entries with available GSTR-2B by supplier, invoice number/date and tax amount. List missing, amended and mismatched entries separately; a difference does not automatically establish eligible or ineligible credit.",
    "खरीद रजिस्टर और GSTR-2B में सप्लायर, इनवॉइस नंबर/दिनांक और GST राशि का मिलान करें। मिसिंग और गलत रिकॉर्ड अलग रखें। सिर्फ अंतर से ITC की पात्रता तय नहीं होती।",
    [
      [
        "ITC mismatch guide",
        "/tax-guides.html#gst-mismatch"
      ],
      [
        "Download working templates",
        "/client-resources.html"
      ],
      [
        "GST assistance",
        "/gst-services.html"
      ]
    ]
  ],
  [
    "gst-change",
    "GST changes, cancellation & notices",
    "GST में संशोधन, कैंसिलेशन और नोटिस",
    "gst cancellation|gst cancel|revocation|gst amendment|gst notice|gst restore|gst unblock|gst band|gst number band|जीएसटी कैंसिल|जीएसटी नोटिस|बहाली|gst surrender",
    "GST amendment, cancellation, revocation or notice responses depend on the application history and relevant notice. Keep the application reference and notice date, and confirm the current portal procedure and time limit with the team.",
    "GST में संशोधन, कैंसिलेशन, बहाली या नोटिस का जवाब संबंधित आवेदन और नोटिस पर निर्भर है। आवेदन संदर्भ व नोटिस की तारीख तैयार रखें और लागू प्रक्रिया तथा समय सीमा की पुष्टि करें।",
    [
      [
        "GST assistance",
        "/gst-services.html"
      ],
      [
        "Contact team",
        "/contact.html"
      ],
      [
        "Official portal",
        "https://www.gst.gov.in/"
      ]
    ]
  ],
  [
    "invoice",
    "GST invoice & e-invoicing",
    "GST इनवॉइस और ई-इनवॉइस",
    "gst invoice|invoice|tax invoice|e invoice|einvoice|eway bill|e way bill|bill banana|bill format|invoice format|इनवॉइस|चालान|ई वे बिल",
    "Keep invoice numbering, transaction dates, item details, taxable value and applicable tax records consistent. Registration, invoice particulars and e-invoice/e-way bill applicability depend on current rules and the transaction. The accounting resources provide practice formats, not statutory forms.",
    "बिल नंबर, तारीख, वस्तु/सेवा का विवरण, कर योग्य राशि और लागू GST का रिकॉर्ड व्यवस्थित रखें। ई-इनवॉइस/ई-वे बिल के नियम कारोबार एवं लेनदेन के अनुसार जाँचें। अभ्यास के लिए खाली रजिस्टर वेबसाइट पर उपलब्ध हैं।",
    [
      [
        "GST service guidance",
        "/gst-services.html"
      ],
      [
        "Free registers",
        "/client-resources.html"
      ],
      [
        "Official GST portal",
        "https://www.gst.gov.in/"
      ]
    ]
  ],
  [
    "itr",
    "Income tax & ITR filing",
    "Income Tax और ITR",
    "itr|income tax|income tax return|itr filing|itr file|itr bharna|return of income|आयकर|इनकम टैक्स|आईटीआर|form 16|salary return",
    "For income-tax return assistance, list income sources and the relevant year. Prepare salary records/Form 16 (if applicable), bank interest, business books, AIS and Form 26AS. The correct form, tax and filing deadline depend on the case.",
    "ITR के लिए आय के स्रोत और संबंधित वर्ष बताएं। लागू होने पर Form 16, बैंक ब्याज रिकॉर्ड, व्यापार की बही, AIS और Form 26AS तैयार रखें। सही ITR फॉर्म, कर और अंतिम तिथि व्यक्तिगत परिस्थिति के अनुसार तय होती है।",
    [
      [
        "Income tax services",
        "/income-tax-services.html"
      ],
      [
        "ITR checklist",
        "/client-resources.html"
      ],
      [
        "Official income tax portal",
        "https://www.incometax.gov.in/"
      ]
    ]
  ],
  [
    "tds",
    "TDS, TCS, AIS & Form 26AS",
    "TDS, TCS, AIS और Form 26AS",
    "tds|tcs|ais|26as|form 26as|traces|tax credit|tds certificate|form 16a|tds mismatch|टीडीएस|टीसीएस",
    "Compare tax-credit entries with actual records and the relevant AIS/Form 26AS period. Keep statements, underlying transactions and correction details. A mismatch is an item to review, not proof of liability.",
    "AIS/Form 26AS और अपने दस्तावेजों का संबंधित अवधि के लिए मिलान करें। TDS/TCS रिकॉर्ड और सुधार के दस्तावेज तैयार रखें। अंतर का कारण जाँचें; इसे अपने-आप कर देनदारी न मानें।",
    [
      [
        "Income tax assistance",
        "/income-tax-services.html"
      ],
      [
        "Tax guides",
        "/tax-guides.html"
      ],
      [
        "Official income tax portal",
        "https://www.incometax.gov.in/"
      ]
    ]
  ],
  [
    "tax-notice",
    "Income-tax notice assistance",
    "आयकर नोटिस सहायता",
    "income tax notice|itr notice|tax notice|demand notice|notice reply|income tax demand|आयकर नोटिस|नोटिस जवाब",
    "Identify the notice type, relevant tax year and response date from the official account. Organise supporting records and obtain case-specific advice. Do not send notice IDs, PAN numbers or credentials in this chat.",
    "आधिकारिक खाते में नोटिस का प्रकार, संबंधित वर्ष और जवाब की तारीख देखें। दस्तावेज तैयार कर व्यक्तिगत सलाह लें। इस चैट में PAN, नोटिस आईडी या लॉगिन जानकारी न भेजें।",
    [
      [
        "Income tax services",
        "/income-tax-services.html"
      ],
      [
        "Contact team",
        "/contact.html"
      ],
      [
        "Official e-filing portal",
        "https://www.incometax.gov.in/"
      ]
    ]
  ],
  [
    "accounting",
    "Accounting & bookkeeping",
    "अकाउंटिंग और बहीखाता",
    "accounting|bookkeeping|tally|busy|ledger|journal|trial balance|balance sheet|profit loss|p&l|voucher|bank reconciliation|अकाउंटिंग|बहीखाता|लेजर",
    "The website offers learning materials on GST, income tax and practical accounting, including ledger entries, sales/purchase records and bank reconciliation. Keep separate monthly registers, record vouchers consistently and review discrepancies.",
    "वेबसाइट पर GST, आयकर और व्यावहारिक अकाउंटिंग की अध्ययन सामग्री है। लेजर, बिक्री-खरीद, वाउचर और बैंक मिलान का अभ्यास करें। महीने के रिकॉर्ड अलग रखें और अंतर की समीक्षा करें।",
    [
      [
        "Free Learning Academy",
        "/learning.html"
      ],
      [
        "Accounting guides",
        "/tax-guides.html"
      ],
      [
        "Blank templates",
        "/client-resources.html"
      ]
    ]
  ],
  [
    "course",
    "Courses & admissions",
    "कोर्स और एडमिशन",
    "course|courses|admission|class|classes|training|learn|learning|study|gst course|income tax course|accounting course|tally course|कोर्स|क्लास|प्रशिक्षण|पढ़ाई|एडमिशन|sikhna|seekhna",
    "Smart Tax Solution offers GST, Income Tax and Complete Accounting learning paths. The Learning Academy includes introductory Hindi notes and practice; registered students can use the Student Portal for assessments and certificate-related processes.",
    "Smart Tax Solution में GST, Income Tax और Complete Accounting के कोर्स हैं। Learning Academy में शुरुआती हिंदी नोट्स और अभ्यास उपलब्ध हैं। पंजीकृत विद्यार्थी परीक्षा और सर्टिफिकेट के लिए Student Portal का उपयोग कर सकते हैं।",
    [
      [
        "Free learning",
        "/learning.html"
      ],
      [
        "Student portal / registration",
        "/student.html"
      ],
      [
        "YouTube classes",
        "https://www.youtube.com/@smarttaxsolution"
      ]
    ]
  ],
  [
    "fees",
    "Course fees & payment",
    "कोर्स फीस और भुगतान",
    "course fee|course fees|student fee|gst course fee|accounting course fee|income tax course fee|combo fee|course price|course payment|fees kitni|फीस|कोर्स फीस|payment utr|student payment",
    "The website lists GST ₹999, Income Tax ₹999 and Complete Accounting ₹1,999. For the GST + Income Tax combo, the homepage shows ₹1,999 while the Student Portal shows ₹1,499. Please confirm the correct current fee with the team before payment. Student payments are subject to administrator verification; this assistant cannot confirm or collect payments.",
    "वेबसाइट पर GST ₹999, Income Tax ₹999 और Complete Accounting ₹1,999 दिख रहे हैं। GST + Income Tax कॉम्बो की फीस होमपेज पर ₹1,999 और Student Portal में ₹1,499 है। भुगतान से पहले टीम से सही वर्तमान फीस की पुष्टि करें। विद्यार्थी का भुगतान एडमिन सत्यापन के बाद ही मंजूर होता है। यह चैट भुगतान नहीं लेती।",
    [
      [
        "Current course fees",
        "/student.html"
      ],
      [
        "Enquire about course fees",
        "/contact.html"
      ]
    ]
  ],
  [
    "student",
    "Student login & account help",
    "स्टूडेंट लॉगिन और अकाउंट सहायता",
    "student portal|student login|login|password reset|forgot password|forgot username|register student|student registration|student account|स्टूडेंट लॉगिन|पासवर्ड भूल|छात्र पंजीकरण",
    "Open the Student Portal to register or sign in with your registered email. Use the password-reset option on that page if needed. For account-specific problems, contact support without sharing passwords or OTPs.",
    "Student Portal पर पंजीकरण करें या अपने रजिस्टर्ड ईमेल से लॉगिन करें। पासवर्ड भूल गए हैं तो वहीं reset विकल्प इस्तेमाल करें। सहायता के लिए संपर्क करें, पासवर्ड या OTP साझा न करें।",
    [
      [
        "Student portal",
        "/student.html"
      ],
      [
        "Contact support",
        "/contact.html"
      ]
    ]
  ],
  [
    "exam",
    "Assessments & results",
    "परीक्षा और रिजल्ट",
    "student exam|course exam|accounting exam|gst exam|test|assessment|result|marksheet|passing|marks|score|परीक्षा|एग्जाम|रिजल्ट|मार्कशीट",
    "Sign in to the Student Portal to choose an eligible assessment and view submitted attempts/results. Certificate generation requires applicable payment approval and a passing result; practice notes do not count as the certification exam.",
    "Student Portal में लॉगिन कर उपलब्ध परीक्षा चुनें और अपना रिजल्ट देखें। प्रमाणपत्र के लिए लागू भुगतान स्वीकृति और पास परिणाम जरूरी हैं। मुफ्त अभ्यास का परिणाम प्रमाणपत्र परीक्षा में नहीं जुड़ता।",
    [
      [
        "Student portal",
        "/student.html"
      ],
      [
        "Practice material",
        "/learning.html"
      ]
    ]
  ],
  [
    "certificate",
    "Certificate download & verification",
    "सर्टिफिकेट डाउनलोड और वेरिफिकेशन",
    "certificate|certification|certificate download|certificate verify|certificate verification|certificate number|certificate validity|marksheet download|सर्टिफिकेट|प्रमाणपत्र|सर्टिफिकेट डाउनलोड|सत्यापन",
    "Download issued certificates through the My Certificates section of the Student Portal. To verify, enter the certificate number on the public verification page. Smart Tax Solution certificates are private training certificates unless separately accredited; government recognition is not implied.",
    "जारी सर्टिफिकेट Student Portal के My Certificates सेक्शन से डाउनलोड करें। सार्वजनिक सत्यापन पेज पर सर्टिफिकेट नंबर भरें। ये निजी प्रशिक्षण प्रमाणपत्र हैं, अलग मान्यता के बिना सरकारी मान्यता का दावा नहीं है।",
    [
      [
        "Verify certificate",
        "/verify-certificate.html"
      ],
      [
        "Student portal",
        "/student.html"
      ]
    ]
  ],
  [
    "gst-calc",
    "GST calculator",
    "GST कैलकुलेटर",
    "gst calculator|gst calculation|calculate gst|gst amount|gst kitna|gst kaise nikale|tax inclusive|tax exclusive|जीएसटी कैलकुलेटर|जीएसटी गणना",
    "The GST calculator supports inclusive and exclusive amounts and intra-/inter-state display. Enter the applicable GST rate yourself. For exclusive GST, tax = amount × rate ÷ 100. For inclusive GST, taxable value = gross ÷ (1 + rate ÷ 100).",
    "GST कैलकुलेटर में अपनी सही लागू दर भरें और inclusive/exclusive विकल्प चुनें। अलग GST = राशि × दर ÷ 100; शामिल GST में कर योग्य राशि = कुल ÷ (1 + दर ÷ 100)।",
    [
      [
        "Calculate GST",
        "/calculators.html#gst-calculator"
      ],
      [
        "GST guidance",
        "/gst-services.html"
      ]
    ]
  ],
  [
    "emi",
    "Loan EMI calculator",
    "लोन EMI कैलकुलेटर",
    "emi|loan calculator|loan emi|interest calculation|installment|loan interest|ईएमआई|लोन की किस्त",
    "Use the loan EMI calculator with principal, annual interest rate and number of months. It gives an estimate for a fixed-rate reducing-balance loan; lender fees, insurance and other charges are not included.",
    "लोन की मूल राशि, वार्षिक ब्याज दर और महीनों की संख्या भरकर अनुमानित EMI निकालें। वास्तविक बैंक शुल्क, बीमा और ब्याज में बदलाव इसमें शामिल नहीं हैं।",
    [
      [
        "Calculate EMI",
        "/calculators.html#loan-emi"
      ]
    ]
  ],
  [
    "updates",
    "Tax updates & official notices",
    "नवीनतम टैक्स अपडेट",
    "latest|updates|update|notification|circular|advisory|news|new rule|tax update|gst news|income tax news|निर्देश|नोटिफिकेशन|नया नियम|ताजा|अपडेट|अधिसूचना",
    "View the website's selected official notice summaries and check their stated verification date. The original official notice is authoritative; the site may not contain every update.",
    "वेबसाइट पर उपलब्ध चुनिंदा आधिकारिक नोटिस के सारांश और जाँच की तारीख देखें। मूल सरकारी दस्तावेज अंतिम स्रोत है; वेबसाइट की सूची संपूर्ण नहीं है।",
    [
      [
        "Tax updates",
        "/tax-updates.html"
      ],
      [
        "CBIC official notices",
        "https://taxinformation.cbic.gov.in/"
      ],
      [
        "Income Tax official news",
        "https://www.incometax.gov.in/iec/foportal/latest-news"
      ]
    ]
  ],
  [
    "deadline",
    "Tax deadlines, rates & eligibility",
    "टैक्स की तारीख, दर और पात्रता",
    "due date|last date|deadline|tax rate|gst rate|tax slab|income tax slab|threshold|limit|eligibility|hsn rate|sac rate|last date kya|aakhri date|दर|स्लैब|अंतिम तिथि|लिमिट",
    "Deadlines, GST rates, slabs and eligibility can change and depend on the period, goods/services and taxpayer profile. I cannot verify a live official rate or deadline from this chat; use the official source and confirm your specific case.",
    "अंतिम तिथि, GST दर, टैक्स स्लैब व पात्रता समय और परिस्थितियों के अनुसार बदल सकते हैं। इस चैट से लाइव आधिकारिक दर या तारीख सत्यापित नहीं होती। मूल सरकारी वेबसाइट और अपनी स्थिति के अनुसार पुष्टि करें।",
    [
      [
        "Tax updates",
        "/tax-updates.html"
      ],
      [
        "GST portal",
        "https://www.gst.gov.in/"
      ],
      [
        "Income tax portal",
        "https://www.incometax.gov.in/"
      ],
      [
        "Ask team",
        "/contact.html"
      ]
    ]
  ],
  [
    "job",
    "Job vacancies",
    "नौकरी और भर्ती",
    "job|vacancy|vacancies|recruitment|government job|ssc|bank job|railway job|sarkari naukri|naukri|भर्ती|नौकरी|वैकेंसी|सरकारी नौकरी",
    "Browse the website's job-vacancies sections for recruitment listings and open the linked official notice before applying. Confirm requirements, fee, eligibility and closing date in the original notification.",
    "वेबसाइट के Job Vacancies सेक्शन में भर्ती की जानकारी देखें। आवेदन से पहले मूल आधिकारिक नोटिफिकेशन में पात्रता, फीस और अंतिम तारीख जरूर जाँचें।",
    [
      [
        "Job vacancies",
        "/job-vacancies.html"
      ],
      [
        "State vacancies",
        "/state-vacancies.html"
      ],
      [
        "Exam updates",
        "/exam-updates.html"
      ]
    ]
  ],
  [
    "resources",
    "Free resources & templates",
    "मुफ्त रिकॉर्ड टेम्पलेट और गाइड",
    "template|format|excel|csv|checklist|document list|resource|download format|free notes|study notes|reminder|calendar|टेम्पलेट|एक्सेल|चेकलिस्ट|नोट्स",
    "The resource centre contains document checklists, blank CSV registers and a calendar reminder tool for dates you verify yourself. There are also free tax and accounting guides and Hindi study notes.",
    "Resource Centre में दस्तावेज चेकलिस्ट, खाली CSV रजिस्टर और आपकी सत्यापित तारीख के लिए कैलेंडर रिमाइंडर उपलब्ध हैं। मुफ्त टैक्स गाइड और हिंदी अध्ययन नोट्स भी हैं।",
    [
      [
        "Resource library",
        "/client-resources.html"
      ],
      [
        "Tax guides",
        "/tax-guides.html"
      ],
      [
        "Learning Academy",
        "/learning.html"
      ]
    ]
  ],
  [
    "firm",
    "About Smart Tax Solution",
    "Smart Tax Solution के बारे में",
    "smart tax solution|firm|company|msme|udyam|iso|registration certificate|about us|founder|office|address|फर्म|कंपनी|एमएसएमई|आईएसओ|उद्यम",
    "Smart Tax Solution is an independent proprietorship in Sri Ganganagar, Rajasthan that provides tax assistance, practical accounting education and learning resources. The About Us page lists business-supplied registration and certification information, with verification guidance.",
    "Smart Tax Solution श्रीगंगानगर, राजस्थान की स्वतंत्र प्रोप्राइटरशिप फर्म है जो टैक्स सहायता, व्यावहारिक अकाउंटिंग शिक्षा और अध्ययन सामग्री देती है। About Us पेज पर फर्म द्वारा प्रदान की गई रजिस्ट्रेशन/सर्टिफिकेशन जानकारी व सत्यापन निर्देश हैं।",
    [
      [
        "About Smart Tax Solution",
        "/about-us.html"
      ],
      [
        "Contact us",
        "/contact.html"
      ],
      [
        "Official Udyam portal",
        "https://udyamregistration.gov.in/"
      ]
    ]
  ],
  [
    "contact",
    "Contact & service charges",
    "संपर्क और सेवा शुल्क",
    "contact|whatsapp|mobile|phone|call|email|support|service fee|service charges|fee|fees|charge|office location|address|help number|संपर्क|फोन|मोबाइल|व्हाट्सएप|कितना चार्ज",
    "Contact Smart Tax Solution at 96640-29638 or smarttaxsolutionsgnr@gmail.com. The office address listed is 58 LNP, Ridmalsar Road, Sri Ganganagar, Rajasthan – 335061. Tax-service scope, professional fees and timelines are confirmed before engagement.",
    "Smart Tax Solution से 96640-29638 या smarttaxsolutionsgnr@gmail.com पर संपर्क करें। वेबसाइट पर कार्यालय का पता 58 LNP, Ridmalsar Road, Sri Ganganagar, Rajasthan – 335061 है। टैक्स सेवा की फीस, काम का दायरा और समय पहले तय होंगे।",
    [
      [
        "Enquiry form",
        "/contact.html"
      ],
      [
        "WhatsApp support",
        "https://wa.me/919664029638"
      ]
    ]
  ],
  [
    "portals",
    "Official government portals",
    "सरकारी पोर्टल",
    "government portal|official portal|gst portal|income tax portal|epfo|esic|mca|udyam|icegate|dgft|traces|सरकारी पोर्टल|सरकारी वेबसाइट",
    "Use the official portal directory for government links. Smart Tax Solution is independent and does not replace an official government website.",
    "सरकारी वेबसाइट के लिंक Official Portal Directory से खोलें। Smart Tax Solution स्वतंत्र सेवा वेबसाइट है, सरकारी पोर्टल नहीं है।",
    [
      [
        "Official portal directory",
        "/#government-portals"
      ],
      [
        "GST",
        "https://www.gst.gov.in/"
      ],
      [
        "Income Tax",
        "https://www.incometax.gov.in/"
      ]
    ]
  ]
];
  const normalize = value => String(value).normalize('NFKC').toLowerCase().replace(/[\p{P}\p{S}]+/gu,' ').replace(/\s+/g,' ').trim();
  function score(topic, question) {
    const q = ' ' + normalize(question) + ' ';
    let best = 0;
    for (const alias of topic[3].split('|')) {
      const a = normalize(alias);
      if (a && q.includes(' ' + a + ' ')) best = Math.max(best, a.split(' ').length * 12 + Math.min(a.length, 36) / 10);
    }
    if (topic[0] === 'updates' && /\b(latest|new|recent|today|news|notification|circular|updates?)\b|नया|ताजा|अधिसूचना|अपडेट/u.test(q)) best += 24;
    if (topic[0] === 'deadline' && /\b(due date|last date|deadline|gst rate|tax rate|tax slab|threshold)\b|अंतिम तिथि|स्लैब/u.test(q)) best += 22;
    if (topic[0] === 'fees' && /\b(course|student|combo|class)\b/.test(q) && /\b(fees?|charges?|price|cost)\b|फीस/u.test(q)) best += 30;
    if (topic[0] === 'contact' && /\b(service|filing|registration|itr|gst)\b/.test(q) && /\b(fees?|charges?|price|cost)\b|फीस/u.test(q) && !/\b(course|student|combo|class)\b/.test(q)) best += 28;
    if (topic[0] === 'certificate' && /\b(certificate|certification)\b|सर्टिफिकेट|प्रमाणपत्र/u.test(q) && /\b(verify|validation|download|number|verification)\b|डाउनलोड|सत्यापन/u.test(q)) best += 25;
    return best;
  }
  function match(question) {
    return TOPICS.map(t => ({t,score:score(t,question)})).filter(x=>x.score>0).sort((a,b)=>b.score-a.score);
  }
  function sensitive(q) {
    return /\b(?:\d[\s-]?){12}\b|\b[A-Z]{5}\d{4}[A-Z]\b|\b\d{2}[A-Z]{5}\d{4}[A-Z][A-Z0-9]{3}\b/i.test(q);
  }
  if (typeof module !== 'undefined' && module.exports) { module.exports = {match, normalize, sensitive, TOPICS}; return; }
  if (!document.body || document.querySelector('sts-smart-assistant')) return;
  const full = document.getElementById('sts-assistant-page');
  const host = document.createElement('sts-smart-assistant');
  (full || document.body).append(host);
  const root = host.attachShadow({mode:'open'});
  const style = document.createElement('style');
  style.textContent = ':host{all:initial;display:block;font:15px/1.5 system-ui,-apple-system,"Noto Sans Devanagari",sans-serif;color:#182e44;--navy:#0b315e;--green:#13703b;--line:#dce6ed;--muted:#526579}*{box-sizing:border-box}button,input,select{font:inherit}button{cursor:pointer}button:focus-visible,input:focus-visible,select:focus-visible,a:focus-visible{outline:3px solid #159b45;outline-offset:2px}a{color:#0b4b91;text-decoration:underline;text-underline-offset:2px}button[hidden],section[hidden]{display:none!important}.launch{position:fixed;z-index:2147483000;right:18px;bottom:88px;display:flex;align-items:center;gap:9px;border:0;border-radius:40px;padding:12px 17px;box-shadow:0 6px 25px #0b315e40;background:var(--navy);color:#fff;font-weight:750}.launch span{display:grid;place-items:center;width:28px;height:28px;border-radius:50%;background:#e7f7e9;color:var(--green);font-size:18px}.panel{position:fixed;z-index:2147483001;right:18px;bottom:18px;width:min(430px,calc(100vw - 36px));height:min(670px,calc(100dvh - 36px));overflow:hidden;border:1px solid var(--line);border-radius:21px;background:#fff;box-shadow:0 14px 55px #0b315e36;display:flex;flex-direction:column}.panel.full{position:relative;right:auto;bottom:auto;width:100%;height:min(730px,calc(100dvh - 80px));min-height:480px;border-radius:18px;z-index:auto;box-shadow:0 10px 30px #0b315e12}.head{background:var(--navy);color:#fff;display:flex;align-items:center;gap:12px;padding:15px 16px}.mark{width:39px;height:39px;display:grid;place-items:center;background:white;color:var(--green);border-radius:11px;font-size:22px}.headtext{min-width:0;flex:1}.head strong{font-size:16px;display:block}.head small{display:block;color:#bcd5e8;font-size:12px}.close{background:transparent;border:1px solid #ffffff65;color:white;border-radius:8px;width:36px;height:36px;font-size:23px;line-height:1}.toolbar{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 15px;border-bottom:1px solid var(--line);background:#f9fbfd}.toolbar select,.toolbar button{background:white;color:var(--navy);padding:6px 9px;border-radius:7px;border:1px solid #c7d5df;font-size:12px}.toolbar a{font-size:12px}.messages{flex:1;min-height:0;overflow-y:auto;padding:15px;background:#f4f8fa;scroll-behavior:smooth}.message{margin:0 0 13px;color:#182e44;max-width:100%;overflow-wrap:anywhere}.message.user{display:flex;justify-content:flex-end}.bubble{border:1px solid var(--line);border-radius:13px 13px 13px 3px;background:#fff;padding:12px 13px;white-space:pre-line;font-size:14px}.user .bubble{background:var(--navy);color:#fff;border:0;border-radius:13px 13px 3px 13px;max-width:90%}.bubble strong{display:block;color:var(--navy);margin-bottom:6px}.links{display:grid;gap:5px;margin:9px 0 0}.links a{font-weight:650;font-size:13px}.suggestions{display:flex;flex-wrap:wrap;gap:7px;margin-top:11px}.suggestions button{border:1px solid #b9d3c3;background:#eff8f1;color:#16643a;border-radius:20px;padding:7px 10px;font-size:12px;font-weight:650}.privacy{margin:0;padding:7px 13px;background:#fff9e9;color:#6c4c12;border-top:1px solid #efdfbb;font-size:11px}.compose{display:flex;gap:8px;padding:12px;background:#fff;border-top:1px solid var(--line)}.compose input{flex:1;min-width:0;border:1px solid #a9bdcd;background:white;color:#182e44;border-radius:9px;padding:10px;font-size:16px}.compose button{background:var(--green);border:none;color:#fff;border-radius:9px;padding:0 15px;font-weight:750}.compose button:disabled{opacity:.5;cursor:not-allowed}.footer{padding:0 14px 10px;background:white;color:var(--muted);font-size:11px}.footer a{font-size:11px}.note{font-size:11px;color:var(--muted);margin-top:8px}.updates{display:grid;gap:8px;margin-top:8px}.update{border:1px solid var(--line);border-radius:8px;padding:8px;font-size:12px}.update b{display:block;color:var(--navy)}.update a{display:block;margin-top:4px}@media(max-width:480px){.panel:not(.full){inset:auto 6px 6px;width:calc(100vw - 12px);height:min(700px,calc(100dvh - 12px));border-radius:15px}.launch{right:12px;bottom:84px;padding:10px 13px}.panel.full{height:75dvh;min-height:460px}.toolbar{padding:8px 10px}.head{padding:12px}.messages{padding:11px}}@media(prefers-reduced-motion:reduce){.messages{scroll-behavior:auto}}';
  style.textContent += '.ai-mode{padding:10px 13px;border-bottom:1px solid var(--line);background:#eef6f8;display:flex;gap:9px;align-items:center;justify-content:space-between}.ai-mode button{border:1px solid #9cb5c5;background:white;color:var(--navy);border-radius:8px;padding:7px 10px;font-weight:700;font-size:12px;flex:none}.ai-mode button[aria-pressed=true]{background:var(--green);color:white;border-color:var(--green)}.ai-mode button:disabled{opacity:.65;cursor:not-allowed}.ai-mode p{margin:0;font-size:11px;line-height:1.35;color:var(--muted);flex:1}.ai-mode button:focus-visible{outline:3px solid #159b45;outline-offset:2px}';
  root.append(style);
  const make = (tag, cls, text) => {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    if (text !== undefined) el.textContent = text;
    return el;
  };
  const launch = make('button','launch');
  launch.type = 'button'; launch.setAttribute('aria-expanded','false'); launch.setAttribute('aria-controls','sts-chat-panel');
  launch.append(make('span','','✦'),document.createTextNode('Smart Tax AI'));
  const panel = make('section','panel'+(full?' full':''));
  panel.id='sts-chat-panel'; panel.setAttribute('role','region'); panel.setAttribute('aria-label','Smart Tax Solution help chat');
  panel.hidden = !full;
  const header = make('header','head'), mark=make('div','mark','✦'), ht=make('div','headtext');
  const subtitle=make('small','','Website guidance • Hindi / English');
  ht.append(make('strong','','Smart Tax AI'),subtitle);
  header.append(mark,ht);
  const close = make('button','close','×'); close.type='button'; close.setAttribute('aria-label','Close assistant');
  if(!full) header.append(close);
  const toolbar=make('div','toolbar');
  const lang=make('select'); lang.setAttribute('aria-label','Answer language');
  for(const [val,label] of [['hi','हिंदी'],['en','English'],['auto','Auto']]) { const op=make('option','',label);op.value=val;lang.append(op); }
  lang.value='hi';
  const reset=make('button','','New chat'); reset.type='button';
  toolbar.append(lang,reset);
  if(!full){const a=make('a','','Full screen');a.href='/smart-assistant.html';toolbar.append(a);}
  const modebar=make('div','ai-mode'), modeButton=make('button','','Use OpenAI');
  modeButton.type='button';modeButton.disabled=true;modeButton.setAttribute('aria-pressed','false');
  const modeStatus=make('p','','AI connection will be checked when opened.');modeStatus.setAttribute('role','status');
  modebar.append(modeStatus,modeButton);
  const messages=make('div','messages');messages.setAttribute('role','log');messages.setAttribute('aria-live','polite');messages.setAttribute('aria-relevant','additions');
  const privacy=make('p','privacy','कृपया PAN, Aadhaar, OTP, passwords या निजी दस्तावेज न भेजें। इस हेल्प चैट का प्रश्न आपके ब्राउज़र में ही रहता है।');
  const form=make('form','compose'); const input=make('input');input.type='text';input.maxLength=350;input.placeholder='अपना सवाल पूछें…';input.autocomplete='off';input.setAttribute('aria-label','Ask a question');input.required=true;
  const send=make('button','','Send');send.type='submit';form.append(input,send);
  const foot=make('div','footer');const footText=document.createTextNode('Website guidance, not personal tax advice. ');foot.append(footText);
  const support=make('a','','Contact our team');support.href='/contact.html';foot.append(support);
  panel.append(header,toolbar,modebar,messages,privacy,form,foot);
  if(!full) root.append(launch);root.append(panel);
  let version=0,busy=false,lastTopic=null,aiMode=false,aiReady=false,checked=false,checking=false,aiHistory=[],controller=null;
  const gateway='https://jbjergbqjokxxcvntimk.supabase.co/functions/v1/smart-tax-ai';
  const publishable='sb_publishable_wOwWiLuundz06ABsksvrbQ_2oXiV_5k';
  const strictPrivate=q=>sensitive(q)||/\b(?:\d[\s-]?){10,19}\b|[\w.+-]+@[\w.-]+\.[a-z]{2,}|\b(?:otp|password|passcode|pin|api[_ ]?key)\s*[:=]\s*\S+/i.test(q);
  async function checkAi(){
    if(checking||checked)return;checking=true;modeStatus.textContent='Checking OpenAI connection…';
    try{const r=await fetch(gateway,{method:'GET',headers:{apikey:publishable},credentials:'omit',cache:'no-store',signal:AbortSignal.timeout(7000)});
      if(!r.ok)throw Error();const d=await r.json();aiReady=d.ready===true;checked=aiReady;
      modeStatus.textContent=aiReady?'AI available. Clicking Use OpenAI sends your questions and recent AI replies to OpenAI.':'OpenAI setup pending • Free website help is available.';
    }catch{aiReady=false;modeStatus.textContent='AI connection unavailable • Free website help is available.';}
    finally{modeButton.disabled=!aiReady;checking=false;}
  }
  function setAi(on){
    aiMode=on;modeButton.setAttribute('aria-pressed',String(on));modeButton.textContent=on?'Website help':'Use OpenAI';
    subtitle.textContent=on?'Powered by OpenAI • Hindi / English':'Website guidance • Hindi / English';
    modeStatus.textContent=on?'AI mode active. Your question and recent AI replies are sent to OpenAI.':'AI available. Clicking Use OpenAI sends your questions and recent AI replies to OpenAI.';
    input.maxLength=on?600:350;
    privacy.textContent=on?'AI mode: अपना PAN, Aadhaar, phone, email, OTP, passwords या निजी दस्तावेज न भेजें। सवाल और सीमित पिछली चैट OpenAI API को भेजे जाते हैं।':'कृपया PAN, Aadhaar, OTP, passwords या निजी दस्तावेज न भेजें। वेबसाइट हेल्प चैट का प्रश्न आपके ब्राउज़र में ही रहता है।';
    footText.textContent=on?'AI may make mistakes. Verify tax and legal details from official sources. ':'Website guidance, not personal tax advice. ';
  }
  modeButton.addEventListener('click',()=>{if(!busy&&aiReady){setAi(!aiMode);if(!aiMode)aiHistory=[];input.focus();}});
  const safeAIlinks=links=>Array.isArray(links)?links.filter(x=>Array.isArray(x)&&typeof x[0]==='string'&&typeof x[1]==='string'&&((x[1].startsWith('/')&&!x[1].startsWith('//'))||sourceUrl(x[1])||/^https:\/\/(?:www\.)?(?:youtube\.com|wa\.me|udyamregistration\.gov\.in)\//i.test(x[1]))).slice(0,4):[];
  async function generated(q,l,current) {
    busy=true;send.disabled=true;modeButton.disabled=true;
    const waiting=output(l==='hi'?'Smart Tax AI सोच रहा है…':'Smart Tax AI is thinking…','');
    const active=new AbortController();controller=active;
    const timer=setTimeout(()=>active.abort(),52000);
    try{
      const r=await fetch(gateway,{method:'POST',headers:{'Content-Type':'application/json',apikey:publishable},credentials:'omit',cache:'no-store',signal:active.signal,
        body:JSON.stringify({question:q,language:l,consent:true,history:aiHistory.slice(-4).map(h=>({role:h.role,content:h.content.slice(0,500)}))})});
      const data=await r.json();
      if(current!==version)return;
      waiting.parentElement.remove();
      if(!r.ok||typeof data.answer!=='string'){
        const quota=data.error==='quota',privateError=data.error==='privacy';
        output(l==='hi'?'AI जवाब उपलब्ध नहीं':'AI answer unavailable',privateError?(l==='hi'?'पहचान या निजी जानकारी हटाकर नया सवाल पूछें।':'Remove personal information and try again.'):quota?(l==='hi'?'AI की उपयोग सीमा पूरी हो गई है। Website help पर वापस जा सकते हैं।':'AI usage limit reached. Switch to website help.'):l==='hi'?'AI अभी उपलब्ध नहीं है। Website help पर वापस जाकर जानकारी प्राप्त करें।':'AI is temporarily unavailable. Switch to website help for public guidance.',[['Contact team','/contact.html']]);return;
      }
      output('Smart Tax AI',data.answer,safeAIlinks(data.links));
      aiHistory.push({role:'user',content:q},{role:'assistant',content:data.answer.slice(0,500)});
      aiHistory=aiHistory.slice(-4);
    }catch{if(current===version){waiting.parentElement.remove();output(l==='hi'?'AI कनेक्शन उपलब्ध नहीं':'AI connection unavailable',l==='hi'?'कुछ देर बाद फिर कोशिश करें या Website help चुनें।':'Please try again later or choose website help.');}}
    finally{clearTimeout(timer);if(current===version){busy=false;send.disabled=false;modeButton.disabled=!aiReady;controller=null;}}
  }
  function language(q='') {if(lang.value!=='auto')return lang.value;return /[\u0900-\u097f]|\b(kya|kaise|kitna|karo|batao|hai|chahiye|karna|ka|ki|ke|mein|mai|mera|mujhe)\b/i.test(q)?'hi':'en';}
  function scroll(){messages.scrollTop=messages.scrollHeight;}
  function addUser(q){const row=make('div','message user');row.append(make('div','bubble',q));messages.append(row);scroll();}
  function output(title,body,links=[],extra=null){
    const row=make('div','message'),bubble=make('div','bubble');
    if(title)bubble.append(make('strong','',title));bubble.append(document.createTextNode(body));
    if(links.length){const nav=make('div','links');for(const [label,url] of links){const a=make('a','',label+' ↗');a.href=url;if(url.startsWith('https://')){a.target='_blank';a.rel='noopener noreferrer';}nav.append(a);}bubble.append(nav);}
    if(extra)bubble.append(extra);row.append(bubble);messages.append(row);scroll();return bubble;
  }
  const suggestionsData=[['GST registration','GST रजिस्ट्रेशन'],['ITR filing','ITR फाइलिंग'],['Course fee','कोर्स फीस'],['Certificate verification','सर्टिफिकेट वेरिफिकेशन'],['Latest tax updates','नवीनतम टैक्स अपडेट'],['GST calculator','GST कैलकुलेटर'],['Job vacancies','नौकरी और भर्ती'],['Contact','संपर्क']];
  function suggestions(l){const box=make('div','suggestions');for(const [en,hi] of suggestionsData){const b=make('button','',l==='hi'?hi:en);b.type='button';b.addEventListener('click',()=>ask(en,l==='hi'?hi:en));box.append(b);}return box;}
  function greet(){const l=language();output(l==='hi'?'नमस्कार! मैं आपकी कैसे मदद कर सकता हूँ?':'Hello! How can I help?',l==='hi'?'GST, ITR, अकाउंटिंग, कोर्स, सर्टिफिकेट या वेबसाइट की किसी सुविधा के बारे में पूछें। मैं वेबसाइट की उपलब्ध जानकारी और सही लिंक दिखाऊँगा।':'Ask about GST, ITR, accounting, courses, certificates or website services. I will look up available website guidance and show useful links.',[],suggestions(l));}
  function sourceUrl(url){try{const u=new URL(url);return u.protocol==='https:'&&['gst.gov.in','cbic.gov.in','cbic-gst.gov.in','gstcouncil.gov.in','incometax.gov.in','incometaxindia.gov.in','pib.gov.in'].some(d=>u.hostname===d||u.hostname.endsWith('.'+d));}catch{return false;}}
  async function updateCards(q,l,id) {
    const block=make('div','updates');block.append(make('div','note',l==='hi'?'वेबसाइट की प्रकाशित सूची पढ़ रहा हूँ…':'Reading website’s published list…'));
    try{
      const res=await fetch('/tax-updates.json',{cache:'no-store',credentials:'omit',signal:AbortSignal.timeout(8000)});
      if(!res.ok)throw Error('unavailable');const data=await res.json();
      if(id!==version)return null;
      const date=/^\d{4}-\d{2}-\d{2}$/.test(data.checkedDate)?data.checkedDate:'—';
      const category=/\bgst\b|जीएसटी/i.test(q)&&!/\bincome tax\b|आयकर/i.test(q)?'GST':/\bincome tax\b|\bitr\b|आयकर/i.test(q)&&!/\bgst\b|जीएसटी/i.test(q)?'Income Tax':'';
      const items=(Array.isArray(data.items)?data.items:[]).filter(x=>x&&sourceUrl(x.url)&&(!category||x.category===category)).sort((a,b)=>String(b.date).localeCompare(String(a.date))).slice(0,4);
      block.replaceChildren(make('div','note',(l==='hi'?'वेबसाइट की अंतिम दर्ज जाँच: ':'Last recorded site check: ')+date));
      for(const item of items){const card=make('div','update');card.append(make('b','',String(item.title).slice(0,200)),make('div','',String(item.category)+' · '+String(item.date)),make('div','',String(item.summary).slice(0,450)));const a=make('a','',String(item.source||'Official source')+' ↗');a.href=item.url;a.target='_blank';a.rel='noopener noreferrer';card.append(a);block.append(card);}
      if(!items.length)block.append(make('div','note',l==='hi'?'इस श्रेणी में कोई प्रकाशित प्रविष्टि नहीं मिली।':'No published entries found for this category.'));
    }catch{block.replaceChildren(make('div','note',l==='hi'?'वर्तमान प्रकाशित सूची उपलब्ध नहीं है। आधिकारिक स्रोत खोलें।':'Published list unavailable. Check the official sources.'));}
    return block;
  }
  async function ask(raw,shown=raw){
    if(busy)return;const q=String(raw).trim().slice(0,aiMode?600:350);if(!q)return;const l=language(shown);input.value='';
    if(aiMode?strictPrivate(q):sensitive(q)){output(l==='hi'?'निजी जानकारी हटाएँ':'Remove private identifiers',l==='hi'?'कृपया PAN, GSTIN या Aadhaar जैसी निजी पहचान संख्या हटाकर सवाल पूछें।':'Please remove PAN, GSTIN or Aadhaar-like identifiers and ask again.');return;}
    addUser(String(shown).slice(0,aiMode?600:350));const current=version;if(aiMode){await generated(q,l,current);return;}const ranked=match(q);let chosen=ranked[0]?.t;
    if(!chosen && lastTopic && /^(documents?|process|how|kaise|details|more|fees?|kitna|दस्तावेज|कैसे|फीस|और बताओ)$/i.test(q)) chosen=lastTopic;
    if(!chosen){output(l==='hi'?'मैं इस सवाल को ठीक से नहीं पहचान पाया।':'I could not match this question.',l==='hi'?'GST, ITR, कोर्स, एडमिशन, प्रमाणपत्र, EMI या भर्ती जैसा विषय लिखें। जटिल या व्यक्तिगत सवाल के लिए हमारी टीम से संपर्क करें।':'Try naming a topic such as GST, ITR, courses, certificates, EMI or recruitment. For complex or case-specific questions, contact our team.',[['Contact / WhatsApp','/contact.html']],suggestions(l));return;}
    lastTopic=chosen;
    if(chosen[0]==='updates'){
      busy=true; send.disabled=true;const bubble=output(l==='hi'?chosen[2]:chosen[1],l==='hi'?chosen[5]:chosen[4],chosen[6],make('div','note',l==='hi'?'सूची लोड हो रही है…':'Loading notices…'));
      const cards=await updateCards(q,l,current);
      if(current===version&&cards){bubble.lastElementChild.replaceWith(cards);scroll();}
      if(current===version){busy=false;send.disabled=false;}return;
    }
    output(l==='hi'?chosen[2]:chosen[1],l==='hi'?chosen[5]:chosen[4],chosen[6]);
  }
  form.addEventListener('submit',e=>{e.preventDefault();ask(input.value);});
  reset.addEventListener('click',()=>{version++;if(controller)controller.abort();controller=null;busy=false;send.disabled=false;modeButton.disabled=!aiReady;lastTopic=null;aiHistory=[];messages.replaceChildren();greet();input.focus();});
  lang.addEventListener('change',()=>{input.placeholder=language()==='hi'?'अपना सवाल पूछें…':'Ask a question…';});
  function open(){launch.hidden=true;launch.setAttribute('aria-expanded','true');panel.hidden=false;checkAi();input.focus();}
  function hide(){panel.hidden=true;launch.hidden=false;launch.setAttribute('aria-expanded','false');launch.focus();}
  launch.addEventListener('click',open);close.addEventListener('click',hide);
  root.addEventListener('keydown',e=>{if(e.key==='Escape'&&!full&&!panel.hidden)hide();});
  greet();if(full)checkAi();
})();