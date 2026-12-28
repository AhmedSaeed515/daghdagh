// Friends (real accounts, anonymous sign-in) on Supabase. Public URL + publishable key only; access is enforced by row level security.
(function(){
const URL_='https://lfvsfrfpevrjmspjaycc.supabase.co',KEY='sb_publishable_opPmE74Sx_Mk23SyFGjz6g__Epa7UKo',SK='lo3ba_sb';
let sent={},SES=null,ME=null,FR=[],INV=[],busy=false,msg='',poll=null,seen={};
try{SES=JSON.parse(localStorage.getItem(SK)||'null')}catch(e){}
const E=s=>(typeof esc==='function'?esc(s):String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])));
const sv=()=>{try{localStorage.setItem(SK,JSON.stringify(SES))}catch(e){}};
async function raw(path,o={}){const h={apikey:KEY,'Content-Type':'application/json'};if(o.tok)h.Authorization='Bearer '+o.tok;if(o.prefer)h.Prefer=o.prefer;
 const r=await fetch(URL_+path,{method:o.method||'GET',headers:h,body:o.body?JSON.stringify(o.body):undefined});const t=await r.text();let j=null;try{j=t?JSON.parse(t):null}catch(e){}
 if(!r.ok){const er=new Error((j&&(j.message||j.msg||j.error_description))||('HTTP '+r.status));er.status=r.status;throw er;}return j;}
let sp=null;
function session(){if(!sp)sp=session1().finally(()=>{sp=null});return sp;}
async function session1(){
 if(SES&&SES.expires_at&&SES.expires_at-60>Date.now()/1000)return SES;
 if(SES&&SES.refresh_token){
  try{const j=await raw('/auth/v1/token?grant_type=refresh_token',{method:'POST',body:{refresh_token:SES.refresh_token}});SES=j;sv();return SES;}
  catch(e){
   try{const o=JSON.parse(localStorage.getItem(SK)||'null');if(o&&o.refresh_token&&o.refresh_token!==SES.refresh_token){SES=o;if(SES.expires_at-60>Date.now()/1000)return SES;}}catch(x){}
   throw e;}}
 const j=await raw('/auth/v1/signup',{method:'POST',body:{}});SES=j;sv();return SES;}
async function api(path,o={}){const s=await session();return raw('/rest/v1'+path,Object.assign({tok:s.access_token},o));}
async function myProfile(){
 const s=await session(),uid=s.user.id;const nm=String((localStorage.getItem('lo3ba_myname')||'').replace(/^"|"$/g,'')||'لاعب').slice(0,24);
 let av='';try{av=JSON.parse(localStorage.getItem('lo3ba_myav')||'""')}catch(e){}
 let nm2=nm;try{nm2=String(JSON.parse(localStorage.getItem('lo3ba_myname')||'""')||'لاعب').slice(0,24)}catch(e){}
 const rows=await api('/profiles?id=eq.'+uid+'&select=*');
 if(!rows.length){const r=await api('/profiles',{method:'POST',prefer:'return=representation',body:{id:uid,name:nm2,avatar:av||'😀'}});return r[0];}
 const p=rows[0];if(p.name!==nm2||(av&&p.avatar!==av)){const r=await api('/profiles?id=eq.'+uid,{method:'PATCH',prefer:'return=representation',body:{name:nm2,avatar:av||p.avatar}});return r[0]||p;}
 return p;}
async function load(){
 ME=await myProfile();
 const fs=await api('/friendships?select=*&order=created_at.desc');
 const ids=[...new Set(fs.map(f=>f.a===ME.id?f.b:f.a))];
 let ps={};if(ids.length){const rows=await api('/profiles?id=in.('+ids.join(',')+')&select=id,name,avatar,code');rows.forEach(p=>ps[p.id]=p);}
 FR=fs.map(f=>{const o=f.a===ME.id?f.b:f.a;return {id:f.id,status:f.status,mine:f.a===ME.id,other:ps[o]||null,oid:o};});
 INV=await api('/invites?select=*&to_id=eq.'+ME.id+'&order=created_at.desc&limit=5');
 INV=INV.filter(i=>Date.now()-new Date(i.created_at).getTime()<30*60000);}
function av(a,c){try{if(window.avh&&window.AVSVG)return window.avh(a,c||'avl');}catch(e){}return '<span class="av avl" style="display:inline-block;width:46px;height:46px"></span>';}
function curRoom(){try{const m=window.__ONL.meta();return m&&m.code?m.code:''}catch(e){return ''}}
function view(){
 const reqs=FR.filter(f=>f.status==='pending'&&!f.mine),out=FR.filter(f=>f.status==='pending'&&f.mine),fl=FR.filter(f=>f.status==='accepted');
 const rm=curRoom();
 const tile=f=>`<div class="fc">${av(f.other?f.other.avatar:'')}<b>${f.other?E(f.other.name):'صاحب'}</b>${rm?`<button class="fcta" data-fr="inv" data-v="${f.oid}">${sent[f.oid]?'اتبعتت':'ادعيه'}</button>`:''}<button class="fx" data-fr="del" data-v="${f.id}" aria-label="حذف صاحب">×</button></div>`;
 shell(`<div class="f2">
  <div class="fcode">
    <div class="fct"><small>كودك</small>${ME?`<button type="button" class="fcc" id="mycode" data-fr="copy">${E(ME.code)}</button>`:'<b class="fcc">—</b>'}</div>
    <span class="fhint">${ME?'ادي الكود ده لصاحبك يضيفك':'بحمّل...'}</span>
  </div>
  <div class="fadd">
    <input id="frcode" maxlength="6" placeholder="كود صاحبك" aria-label="كود صاحبك" autocomplete="off" autocapitalize="characters" spellcheck="false" inputmode="text">
    <button class="btn big" data-fr="add">ضيف صاحب</button>
  </div>
  ${msg?`<p class="fmsg" role="alert">${E(msg)}</p>`:''}
  ${INV.length?`<div class="fstrip">${INV.map(i=>{const f=FR.find(x=>x.oid===i.from_id);return `<div class="fi"><span>${f&&f.other?E(f.other.name):'صاحب'} داعيك للعب</span><span class="fb"><button class="btn sm" data-fr="joinr" data-v="${E(i.room)}" data-i="${i.id}">ادخل</button><button class="btn sm ghost" data-fr="dismiss" data-i="${i.id}" aria-label="رفض الدعوة">×</button></span></div>`}).join('')}</div>`:''}
  ${reqs.length?`<div class="freq"><div class="fhd">طلبات <i>${reqs.length}</i></div>${reqs.map(f=>`<div class="fr2"><span class="who">${f.other?av(f.other.avatar):''}<b>${f.other?E(f.other.name):'صاحب'}</b></span><span class="fb"><button class="btn sm" data-fr="acc" data-v="${f.id}">قبول</button><button class="btn sm ghost" data-fr="rej" data-v="${f.id}">رفض</button></span></div>`).join('')}</div>`:''}
  <div class="fhd">أصحابي <i>${fl.length}</i></div>
  ${fl.length?`<div class="fgrid">${fl.map(tile).join('')}</div>`:`<div class="fempty"><b>لسه مفيش أصحاب</b><span>ابعت كودك لصاحبك أو اكتب كوده فوق.</span></div>`}
  ${rm?'':`<p class="fnote">افتح غرفة أونلاين الأول عشان تدعي أصحابك لها.</p>`}
  ${out.length?`<p class="fnote">${out.length} طلب مبعوت مستني.</p>`:''}
 </div>`,{title:'صحابي',nav:true,back:false});}
async function open(){
 msg='';if(typeof clearTimer==='function')clearTimer();try{window.setTabK&&setTabK('friends')}catch(e){}view();
 try{await load();}catch(e){msg='حصلت مشكلة في الاتصال: '+e.message;}
 view();startPoll();}
async function act(t){
 const k=t.dataset.fr,v=t.dataset.v;if(busy)return;busy=true;msg='';
 try{
  if(k==='add'){const c=(document.getElementById('frcode')||{}).value||'';if(c.trim().length<4){msg='اكتب كود صاحبك';busy=false;const fe=document.getElementById('frcode');if(fe&&window.ddFieldError)return ddFieldError(fe,'اكتب كود صاحبك كامل الأول.');if(window.ddToast)ddToast(msg);return;}else{const r=await api('/rpc/add_friend',{method:'POST',body:{c:c.trim()}});msg={sent:'اتبعت الطلب',notfound:'الكود ده مش موجود',self:'ده كودك انت',exists:'انتو أصحاب أو فيه طلب قبل كده'}[r]||r;if(window.ddToast)ddToast(msg,r==='sent'?'success':'info');}}
  else if(k==='acc'||k==='rej')await api('/rpc/respond_friend',{method:'POST',body:{fid:+v,accept:k==='acc'}});
  else if(k==='del')await api('/friendships?id=eq.'+v,{method:'DELETE'});
  else if(k==='inv'){const rc=curRoom();if(rc){await api('/invites',{method:'POST',body:{from_id:ME.id,to_id:v,room:rc}});msg='اتبعتله الدعوة';if(window.ddToast)ddToast(msg,'success');sent[v]=1;t.textContent='اتبعتت';t.disabled=true;busy=false;if(document.getElementById('frinv'))return;}}
  else if(k==='copy'){const c=ME?ME.code:'';const el=document.getElementById('mycode');const done=()=>{if(!el)return;const t=el.textContent;el.textContent='\u0627\u062a\u0646\u0633\u062e \u2713';setTimeout(()=>{el.textContent=t},1300)};if(c&&navigator.clipboard)navigator.clipboard.writeText(c).then(done).catch(done);busy=false;return;}
  else if(k==='dismiss'){await api('/invites?id=eq.'+t.dataset.i,{method:'DELETE'});}
  else if(k==='joinr'){await api('/invites?id=eq.'+t.dataset.i,{method:'DELETE'}).catch(()=>{});busy=false;return window.__ONL.joinCode(v);}
  await load();
 }catch(e){msg='حصلت مشكلة: '+e.message;}
 busy=false;view();}
function banner(){
 let b=document.getElementById('invbn');
 const i=INV.find(x=>!seen[x.id]);
 if(!i){if(b)b.remove();return;}
 const f=FR.find(x=>x.oid===i.from_id);
 if(!b){b=document.createElement('div');b.id='invbn';b.setAttribute('role','status');b.style.cssText='position:fixed;top:8px;left:8px;right:8px;z-index:var(--dd-z-banner,800);background:var(--ink,#222);color:#fff;border-radius:12px;padding:10px 12px;display:flex;gap:8px;align-items:center;justify-content:space-between;font-size:14px';document.body.appendChild(b);}
 b.innerHTML=`<span>${E(f&&f.other?f.other.name:'صاحب')} داعيك للعب</span><span><button class="btn" id="invgo">ادخل</button> <button class="btn ghost" id="invno" aria-label="رفض الدعوة">×</button></span>`;
 b.querySelector('#invgo').onclick=()=>{seen[i.id]=1;b.remove();api('/invites?id=eq.'+i.id,{method:'DELETE'}).catch(()=>{});window.__ONL.joinCode(i.room);};
 b.querySelector('#invno').onclick=()=>{seen[i.id]=1;b.remove();};}
function startPoll(){if(poll)return;poll=setInterval(async()=>{if(busy||document.hidden)return;try{await load();banner();if(document.getElementById('mycode')&&document.getElementById('frcode')&&document.activeElement!==document.getElementById('frcode'))view();}catch(e){}},6000);}
async function sync(){try{await load();banner();startPoll();}catch(e){}}
function fill(){const b=document.getElementById('frinv');if(!b)return;
 const go=()=>{const fl=FR.filter(f=>f.status==='accepted'&&f.other);b.innerHTML=fl.length?fl.map(f=>`<div class="rk"><span class="who" style="display:flex;align-items:center;gap:10px;font-weight:800">${av(f.other.avatar)}${E(f.other.name)}</span><button class="btn sm" data-fr="inv" data-v="${f.oid}" ${sent[f.oid]?'disabled':''}>${sent[f.oid]?'اتبعتت':'ادعيه'}</button></div>`).join(''):'<p style="color:var(--mut);font-size:13px">لسه مفيش أصحاب. ضيفهم من تاب صحابي.</p>';};
 if(ME)go();else{b.textContent='بحمّل...';load().then(go).catch(()=>{b.textContent='مش قادر أحمّل الأصحاب';});}}
function box(){return '<h3>ادعي من أصحابك</h3><div class="rank" id="frinv"></div>';}
window.SBX={session:()=>session(),raw};
window.FR={open,act,sync,fill,box,list:()=>FR.filter(f=>f.status==='accepted'&&f.other).map(f=>({oid:f.oid,name:f.other.name,av:f.other.avatar})),invite:async(oid)=>{const rc=curRoom();if(!rc)return false;await api('/invites',{method:'POST',body:{from_id:ME.id,to_id:oid,room:rc}});return true;},boot:()=>{let n='';try{n=JSON.parse(localStorage.getItem('lo3ba_myname')||'""')}catch(e){}if(SES||n){sync();}}};
})();
setTimeout(()=>window.FR&&FR.boot(),2000);
