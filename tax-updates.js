'use strict';
(function(){
const container=document.getElementById('tax-update-list'),status=document.getElementById('update-status');if(!container||!status)return;
const categories=['GST','Income Tax','TDS/TCS','E-Invoice','E-Way Bill','EPF','ESIC','MSME','Labour','TallyPrime','BUSY'];
const roots=['gst.gov.in','cbic.gov.in','cbic-gst.gov.in','gstcouncil.gov.in','incometax.gov.in','incometaxindia.gov.in','pib.gov.in','tdscpc.gov.in','report.insight.gov.in','ewaybillgst.gov.in','einvoice.gst.gov.in','epfindia.gov.in','esic.gov.in','msme.gov.in','udyamregistration.gov.in','labour.gov.in','shramsuvidha.gov.in','egazette.gov.in','tallysolutions.com','busy.in'];
function safeUrl(raw){try{const u=new URL(raw);return u.protocol==='https:'&&!u.username&&!u.password&&roots.some(x=>u.hostname===x||u.hostname.endsWith('.'+x))?u.href:null}catch{return null}}
function node(tag,txt){const n=document.createElement(tag);n.textContent=txt;return n}
function validDate(v){return typeof v==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(v)&&!Number.isNaN(Date.parse(v))}
function card(item){const n=document.createElement('article');n.className='sts-update-card';n.append(node('small',item.category+' · '+item.date),node('h3',item.title),node('p',item.summary));const a=node('a',item.source+' ↗');a.href=item.safe;a.target='_blank';a.rel='noopener noreferrer';n.append(a);return n}
fetch('tax-updates.json?v='+Math.floor(Date.now()/900000),{cache:'no-store'}).then(r=>{if(!r.ok)throw Error();return r.json()}).then(data=>{
if(!Array.isArray(data.items)||!validDate(data.checkedDate))throw Error();
const items=data.items.map(item=>({...item,safe:safeUrl(item.url)})).filter(item=>item.safe&&categories.includes(item.category)&&validDate(item.date)&&['title','summary','source'].every(k=>typeof item[k]==='string'&&item[k].trim())).sort((a,b)=>b.date.localeCompare(a.date));
if(!items.length)throw Error();
const filter=document.getElementById('update-category'), q=document.getElementById('update-search');let limit=Number(container.dataset.limit)||80;
function render(){const needle=(q?.value||'').trim().toLowerCase();const found=items.filter(i=>(!filter?.value||i.category===filter.value)&&(!needle||(i.title+' '+i.summary+' '+i.category).toLowerCase().includes(needle))).slice(0,limit);container.replaceChildren(...(found.length?found.map(card):[node('p','इस श्रेणी / खोज के लिए अभी कोई सत्यापित अपडेट उपलब्ध नहीं है।')]));}
if(filter){for(const c of categories){const o=node('option',c);o.value=c;filter.append(o)}filter.addEventListener('change',render)}if(q)q.addEventListener('input',render);render();
status.textContent='अंतिम सफल समीक्षा: '+data.checkedDate+' • केवल सत्यापित चयनित सूचनाएँ। सभी स्रोत एक साथ उपलब्ध हों, यह जरूरी नहीं। मूल स्रोत से लागू नियम और तिथि जाँचें।';
const checks=document.getElementById('update-source-checks');if(checks&&data.sourceChecks&&typeof data.sourceChecks==='object'){const records=Object.entries(data.sourceChecks).filter(([k,v])=>categories.includes(k)&&validDate(v));checks.replaceChildren(...records.map(([k,v])=>node('li',k+' — '+v)))}
}).catch(()=>{status.textContent='नवीनतम फीड अभी लोड नहीं हो सकी। पहले प्रकाशित जानकारी या आधिकारिक स्रोत की जाँच करें।'});
})();