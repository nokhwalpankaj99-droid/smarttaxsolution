/* TEST ONLY: isolated in-memory fixtures. Never contacts any backend. */
(() => {
  const clone = x => JSON.parse(JSON.stringify(x));
  const uuid = n => '00000000-0000-4000-8000-'+String(n).padStart(12,'0');
  const admin = uuid(1), nonAdmin=uuid(2), factor=uuid(8), fixtureStart=100;
  let seq=fixtureStart, session=null, aal='aal1';
  const rows = {admins:[{user_id:admin}],clients:[],services:[],invoices:[],payments:[],payment_requests:[],paylinks:[],settings:[{id:1,firm_name:'Smart Tax Solution',address:'DEMO ONLY, Rajasthan',contact:'Demo contact',payment_details:'TEST ONLY – no real payment',gst_enabled:false,upi_id:'demo-payment@invalid',gstin:''}]};
  const stats={writes:0,denials:0,reads:0,authAttempts:0,verified:false,openUrls:[]};
  const ok=data=>({data:clone(data),error:null}), err=message=>({data:null,error:{message}});
  const allowed=()=>session?.id===admin&&aal==='aal2';
  function query(t){
    let op='select',payload=null,filters=[],single=false,maybe=false,offset=0,end=Infinity;
    const self={select(){return self},eq(k,v){filters.push(x=>x[k]===v);return self},order(){return self},range(a,b){offset=a;end=b;return self},single(){single=true;return self},maybeSingle(){maybe=true;return self},insert(v){op='insert';payload=clone(v);return self},update(v){op='update';payload=clone(v);return self},then(resolve,reject){return Promise.resolve().then(()=>{
      if(t==='admins'){return op==='select'?ok(rows.admins.filter(x=>session?.id===x.user_id&&filters.every(f=>f(x)))):err('Not permitted')}
      if(!allowed()){stats.denials++;return err('Not permitted: two-step authenticated admin required')}
      let out;
      if(op==='select'){stats.reads++;out=rows[t].filter(x=>filters.every(f=>f(x))).slice(offset,end+1)}
      else if(op==='insert'){
        const o=payload; const id=++seq;
        if(t==='clients'||t==='services')out={...o,id:uuid(id)};
        else if(t==='invoices'){
          const c=rows.clients.find(x=>x.id===o.client_id);if(!c||!o.items.length||o.items.some(x=>!x.description||x.qty<=0||x.rate<0)||o.gst_rate!==0)return err('Invalid invoice');
          const subtotal=o.items.reduce((a,b)=>a+Math.round(b.qty*b.rate*100),0)/100;
          out={...o,id,invoice_no:'TEST-INV-'+id,client_snapshot:clone(c),firm_snapshot:clone(rows.settings[0]),subtotal,gst_rate:0,gst_amount:0,total:subtotal,status:'Issued'};
        }else if(t==='payments'){
          const i=rows.invoices.find(x=>x.id===o.invoice_id), paid=rows.payments.filter(p=>p.invoice_id===o.invoice_id).reduce((s,p)=>s+p.amount,0);
          if(!i||i.status!=='Issued'||o.amount<=0||o.amount>i.total-paid)return err('Payment exceeds outstanding amount');
          out={...o,id,receipt_no:'TEST-REC-'+id};
        }else if(t==='payment_requests')out={...o,id:uuid(id),status:'Outstanding',created_at:new Date().toISOString(),reference:'',created_by:admin};
        else if(t==='paylinks')out={...o,id,token:uuid(id)};
        else return err('Unexpected mocked insert');
        rows[t].push(out);stats.writes++;out=[out];
      }else{
        const matches=rows[t].filter(x=>filters.every(f=>f(x)));
        for(const v of matches){
          if(t==='invoices'&&payload.status==='Cancelled'){
            if(rows.payments.some(p=>p.invoice_id===v.id))return err('Invoice with receipts cannot be cancelled');
            Object.assign(v,{...payload,cancelled_at:new Date().toISOString(),cancelled_by:admin});
          }else if(t==='payment_requests'){Object.assign(v,{...payload,closed_by:admin,closed_at:new Date().toISOString()})}
          else Object.assign(v,payload);
        }stats.writes+=matches.length;out=matches;
      }
      if(single||maybe){if(out.length!==1)return maybe&&out.length===0?{data:null,error:null}:err('Expected one result');return ok(out[0])}
      return ok(out);
    }).then(resolve,reject)}};
    return self;
  }
  window.__test = {stats, rows, admin, factor};
  window.open=(url)=>{stats.openUrls.push(String(url));return null};
  window.supabase={createClient(){return {
    auth:{
      getSession:async()=>ok({session:session?{user:session}:null}),
      getUser:async()=>ok({user:session}),
      signInWithPassword:async({email,password})=>{stats.authAttempts++;if(password!=='TEST-DEMO-SECRET')return err('Invalid login credentials');session={id:email==='demo-admin@example.invalid'?admin:nonAdmin,email};aal='aal1';return ok({user:session})},
      signOut:async()=>{session=null;aal='aal1';return ok({})},
      resetPasswordForEmail:async()=>ok({}),
      mfa:{getAuthenticatorAssuranceLevel:async()=>ok({currentLevel:aal,nextLevel:'aal2'}),
        listFactors:async()=>ok({all:[{id:factor,status:'verified',factor_type:'totp'}],totp:[{id:factor,status:'verified',factor_type:'totp'}]}),
        challengeAndVerify:async({factorId,code})=>{if(factorId!==factor||code!=='246810')return err('Invalid TOTP code');aal='aal2';stats.verified=true;return ok({})}
      }
    },
    rpc:async(name,args)=>name==='sts_billing_allowed'?ok(allowed()):name==='sts_billing_lookup_paylink'?ok(window.__paymentFixture?.token===args?.p_token?[window.__paymentFixture]:[]):err('Unexpected test RPC'),
    from(name){const t=name.replace('sts_billing_','');if(!Object.hasOwn(rows,t))throw Error('Unknown fixture table '+t);return query(t)}
  }}};
})();
