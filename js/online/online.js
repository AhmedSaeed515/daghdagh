const dpO=d=>`<span class="dp d${d|0}">${['','سهل','متوسط','صعب'][d]||''} <i>+${(window.PTS||{})[d]||10}</i></span>`;
// @ts-nocheck
// Online rooms: each player on their own phone. The room owner's phone runs the game and
// relays messages through authenticated Supabase room functions; there is no public relay.
const MODE_TILES={
 classic:{name:'سباق إجابات',tag:'4 اختيارات و20 ثانية',svg:'<svg viewBox="0 0 32 32" class="pvQuiz" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 7h20a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3H14l-6 4v-4H6a3 3 0 0 1-3-3v-9a3 3 0 0 1 3-3z"/><path d="M10 13h9M10 17h5"/></svg>'},
 rk:{name:'رتّب القايمة',tag:'رتّب 10 عناصر بالدور',svg:'<svg viewBox="0 0 32 32" class="pvRank" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M8 9h16M11 16h10M14 23h4"/></svg>'},
 ld:{name:'كذّاب الزهر',tag:'زهر سري وزايدات',svg:'<svg viewBox="0 0 32 32" class="pvDice" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"><rect x="4" y="6" width="15" height="15" rx="4"/><circle cx="9" cy="11" r="1.6" fill="currentColor" stroke="none"/><circle cx="14" cy="16" r="1.6" fill="currentColor" stroke="none"/><rect x="15" y="15" width="13" height="13" rx="3.5"/><circle cx="21.5" cy="21.5" r="1.6" fill="currentColor" stroke="none"/></svg>'},
 kd:{name:'كولدر',tag:'دولة سرية وقريب وبعيد',svg:'<svg viewBox="0 0 32 32" class="pvKd" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="16" cy="16" r="11"/><path d="M5 16h22M16 5c4.2 4.2 4.2 17.6 0 22M16 5c-4.2 4.2-4.2 17.6 0 22"/></svg>'},
 qr:{name:'قرّب',tag:'خمّن الرقم، الأقرب يكسب',svg:'<svg viewBox="0 0 32 32" class="pvQr" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M5 22a11 11 0 1 1 22 0"/><path d="M16 22l6-7"/><circle cx="16" cy="22" r="2"/></svg>'},
 mia:{name:'مين أنا',tag:'خمّن الاسم من تلميحاتهم',svg:'<svg viewBox="0 0 32 32" class="pvMia" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="16" cy="12" r="7"/><path d="M9 27c1.6-4.2 4-6.2 7-6.2s5.4 2 7 6.2"/><path d="M12.5 11.5c.6-.9 1.5-1.4 2.4-1.4M20.6 8.4l1.2-1.2M21.2 12h1.7"/></svg>'},
 cl:{name:'حروف الدول',tag:'حرف بحرف وعواصم',svg:'<svg viewBox="0 0 32 32" class="pvLet"><text x="16" y="25" font-size="24" font-weight="900" fill="currentColor" text-anchor="middle" font-family="Cairo,sans-serif">أ</text></svg>'},
  ab:{name:'أتوبيس كومبليت',tag:'حرف واحد و8 خانات',svg:'<svg viewBox="0 0 32 32" class="pvBus" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"><rect x="4" y="7" width="24" height="15" rx="3"/><path d="M4 14h24M9 7V5M23 7V5"/><circle cx="10" cy="25" r="2.2"/><circle cx="22" cy="25" r="2.2"/></svg>'},
 };
window.MODE_TILES=MODE_TILES;
const DD_META={classic:{badge:'مولّعة',range:'2-16',desc:'سرعة + أدرينالين',filled:1},qr:{badge:'بالـ vibes',range:'2-8',desc:'خمّنها بالحبّ'},rk:{badge:'تحدّي',range:'2-8',desc:'مخّك صاحي؟'},ld:{badge:'شكوك',range:'2-8',desc:'بلاش حوارات'},cl:{badge:'كلاسيك',range:'3-8',desc:'حرف واحد ويقلب',filled:1},kd:{badge:'الشلّة كلها',range:'2-8',desc:'ساقع ولا مولّع؟ قرّب تكسب'},ab:{badge:'الشلّة كلها',range:'2-16',desc:'حرف واحد و8 خانات'},mia:{badge:'برا السرب',range:'2-8',desc:'اسأل واكشفهم'}};
const DD_STICKER={classic:'GG!',qr:'قرّيب!',rk:'يلا!',ld:'بلاش غش',cl:'100% EGY',kd:'ساقع؟',ab:'يلا بينا',mia:'مين؟'};
function ddHero(mode){
  const t=MODE_TILES[mode]||{},m=DD_META[mode]||{};
  const art=(window.ddEmblem&&ddEmblem(mode))||'';
  return '<section class="dd-hero'+(m.filled?' filled':'')+'"><span class="dd-hero-sticker">'+(DD_STICKER[mode]||'GG!')+'</span>'
    +'<div class="dd-hero-meta"><span class="dd-chip">'+(m.badge||'')+'</span><span class="dd-range" dir="ltr">'+(m.range||'')+'</span></div>'
    +'<div class="dd-hero-main"><div class="dd-hero-txt"><h1>'+(t.name||'')+'</h1><p class="desc">'+(m.desc||t.tag||'')+'</p></div>'
    +'<div class="dd-hero-art"><span class="dd-radar" aria-hidden="true"></span>'+art+'<span class="dd-hero-nocap">NO CAP</span></div></div></section>';
}
function ddGameHead(mode,sub,roundLbl,roundVal){
  const t=MODE_TILES[mode]||{},m=DD_META[mode]||{};
  const art=(window.ddEmblem&&ddEmblem(mode))||'';
  return '<section class="dd-game-head'+(m.filled?' filled':'')+'"><span class="dd-hero-sticker">'+(DD_STICKER[mode]||'GG!')+'</span>'
    +'<div class="dd-gh-art"><span class="dd-radar" aria-hidden="true"></span>'+art+'</div>'
    +'<div class="dd-gh-txt"><h1>'+(t.name||'')+'</h1><div class="dd-gh-sub">'+(sub||m.desc||t.tag||'')+'</div></div>'
    +(roundVal!==undefined&&roundVal!==''?'<div class="dd-gh-round">'+(roundLbl||'الجولة')+'<b>'+roundVal+'</b></div>':'')+'</section>';
}
function ddCrew(){
  const ids=['king','ninja','chef','dj','astro'];
  const say=['مين هيصيح؟','يلا بينا!','بلاش غش!','شد حيلك','كله تمام'];
  return '<section class="dd-crew" aria-hidden="true"><div class="dd-crew-row">'
    +ids.map((id,i)=>'<span class="dd-crew-slot'+(i===1?' talk':'')+'"><span class="dd-bubble">'+say[i]+'</span>'
      +(window.avSrc?'<img class="dd-crew-av" alt="" width="54" height="54" decoding="async" src="'+avSrc(id)+'">':'')
      +'</span>').join('')
    +'</div><div class="dd-crew-floor"></div></section>';
}
/* audit2: one waiting / result / timer component for every mode */
const ddWait=txt=>'<div class="dd-wait res wait" role="status"><span class="dd-wait-dots" aria-hidden="true"><i></i><i></i><i></i></span><span>'+txt+'</span></div>';
const ddResult=(kind,html)=>'<div class="dd-result res '+kind+'" role="status">'+html+'</div>';
const ddTimerBar=()=>'<div class="bar dd-timer" aria-hidden="true"><i id="obar"></i></div>';
const ddIc=(path,size)=>'<span class="dd-ic" aria-hidden="true"><svg viewBox="0 0 24 24" width="'+(size||18)+'" height="'+(size||18)+'" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">'+path+'</svg></span>';
const DD_IC={
  globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/>',
  pad:'<path d="M6 8h12a4 4 0 0 1 4 4v3a3 3 0 0 1-5.2 2L15 15H9l-1.8 2A3 3 0 0 1 2 15v-3a4 4 0 0 1 4-4z"/><path d="M8 11v4M6 13h4"/><circle cx="16" cy="11.5" r=".6" fill="currentColor"/><circle cx="18" cy="13.5" r=".6" fill="currentColor"/>',
  tv:'<rect x="3" y="7" width="18" height="12" rx="2.5"/><path d="M8 3.5 12 7l4-3.5M9 21.5h6"/>',
  trophy:'<path d="M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M7 5H4a3 3 0 0 0 3.2 5M17 5h3a3 3 0 0 1-3.2 5M12 14v3M8.5 20.5h7M10 17h4l.7 3.5H9.3z"/>',
  target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/>',
  skip:'<path d="M5.5 5.5v13l9-6.5z"/><path d="M18 5v14"/>',
  x:'<path d="M6 6l12 12M18 6L6 18"/>',
  eye:'<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>'
};
function initOnline(X){
const {esc,shuffle,norm,Q,CATS,shell:shellRaw,sfx,app,avh,avOK}=X;
// Re-render guard: the host heartbeat and every state tick call view(). Skip the DOM swap when the markup is
// identical, and when it did change keep what the player was typing (value, focus, caret) and don't replay entry animations.
function shell(inner,o){
  const a=app();const same=a.__on&&a.firstElementChild===a.__on;
  if(same&&a.__oh===inner)return;
  let keep=null;const ae=document.activeElement;
  if(same&&ae&&ae.id&&(ae.tagName==='INPUT'||ae.tagName==='TEXTAREA')&&a.contains(ae))keep={id:ae.id,v:ae.value,s:ae.selectionStart,e:ae.selectionEnd};
  a.classList.toggle('rr',!!same);
  const scrollKey=o?.scrollKey||'',keepLayout=same&&a.__osk===scrollKey;
  const so=document.getElementById('scr'),st0=(keepLayout&&so)?so.scrollTop:0,sc0=(keepLayout&&so)?so.className:'',sz0=(keepLayout&&so&&so.firstElementChild)?so.firstElementChild.style.zoom:'';
  shellRaw(inner,Object.assign({toggles:true,nav:true},o||{}));
  try{if(document.getElementById('frinv')&&window.FR&&FR.fill)FR.fill();}catch(e){}
  if(same&&sc0){const n=document.getElementById('scr');if(n){['free','fit'].forEach(c=>{if(sc0.split(' ').indexOf(c)>=0)n.classList.add(c);});if(sz0&&n.firstElementChild)n.firstElementChild.style.zoom=sz0;if(st0)n.scrollTop=st0;}}
  if(st0){const fix=()=>{const n=document.getElementById('scr');if(n&&Math.abs(n.scrollTop-st0)>0&&a.__oh===inner)n.scrollTop=st0;};fix();requestAnimationFrame(()=>{fix();requestAnimationFrame(fix);});setTimeout(fix,120);}
  a.__oh=inner;a.__on=a.firstElementChild;a.__osk=scrollKey;
  if(keep){const n=document.getElementById(keep.id);if(n&&n.tagName===ae.tagName){if(!n.value)n.value=keep.v;if(n.value===keep.v){try{n.focus();n.setSelectionRange(keep.s,keep.e)}catch(e){}}}}
}
const ALPH='ABCDEFGHJKMNPQRSTUVWXYZ23456789';
const rid=n=>Array.from({length:n},()=>ALPH[Math.floor(Math.random()*ALPH.length)]).join('');
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const ME={id:(()=>{try{let v=localStorage.getItem('lo3ba_pid');if(!/^[A-Z2-9]{8}$/.test(v||'')){v=rid(8);localStorage.setItem('lo3ba_pid',v);}return v;}catch(e){return rid(8);}})(),name:'',av:'',g:''};
const LIM={q:20,wr:45,vt:30,rv:7};
let hpOpen=false;let roomCatsOpen=false,roomGen=0;let NET=null,S=null,H=null,room=null,off=0,uiTimer=null,hostTimer=null,mine={},msg='',lobbyCfg={mode:'classic',rcs:[],cats:(()=>{let c=[];try{c=X.store.get('cats',[])||[]}catch(e){}if(!c.length){try{c=JSON.parse(localStorage.getItem('lo3ba_cats')||'[]')||[]}catch(e){}}c=c.filter(k=>CATS[k]).slice(0,6);return c.length?c:['eg','hist','geo','sci','tech','art'].filter(k=>CATS[k])})(),diff:0,n:10,qn:5,maxP:8,lt:30,dt:60,appr:false,abPlant:false};
let IW=null;let joinTries=0,joinT=null,lastSt=0,qrOn=false;let lastSig='';

// ---------- transport ----------
// Rooms run only on the authenticated Supabase backend. There is deliberately no public-relay
// fallback: a room on a public topic can be read and written by anyone who knows or guesses the
// room code, which would leak the imposter's word and let a stranger inject messages.
// The player never sits on a dead button: say plainly that the room could not open and offer a retry.
function relayDown(){
  ddStyle();
  const old=document.getElementById('ddrelay');if(old)old.remove();
  const d=document.createElement('dialog');d.className='ddc';d.id='ddrelay';d.setAttribute('role','alertdialog');
  d.innerHTML='<div><h3>الغرفة مش راضية تفتح</h3><p>مقدرتش أوصل لخدمة الاتصال. اتأكد من النت وجرّب تاني بعد دقيقة.</p><button type="button" class="y">جرّب تاني</button><button type="button" class="n">رجوع</button></div>';
  document.body.appendChild(d);
  const close=window.ddDialog?ddDialog(d,{initial:d.querySelector('.y'),onEsc:c=>{c();if(X.games)X.games();}}):()=>d.remove();
  d.querySelector('.n').onclick=()=>{close();if(X.games)X.games();};
  d.querySelector('.y').onclick=()=>{close();create();};
}
function ddStyle(){if(document.getElementById('ddcs'))return;const st=document.createElement('style');st.id='ddcs';st.textContent='.ddc{position:fixed;inset:0;z-index:var(--dd-z-dialog,1100);background:rgba(0,0,0,.72);display:flex;align-items:center;justify-content:center;padding:18px}.ddc>div{max-width:300px;width:100%;background:var(--forest);color:var(--mint);border:4px solid var(--olive);box-shadow:6px 6px 0 var(--ink);padding:20px 16px;text-align:center;font-family:Cairo,sans-serif}.ddc h3{margin:0 0 8px;font-size:22px;font-weight:900;color:var(--lime)}.ddc p{margin:0 0 14px;font-size:14px}.ddc button{font:inherit;font-weight:900;background:var(--lime);color:var(--ink);border:3px solid var(--ink);box-shadow:3px 3px 0 var(--ink);padding:9px 22px;margin:0 4px;cursor:pointer}.ddc button.n{background:var(--olive);color:var(--mint)}.ddc input{font:inherit;width:100%;box-sizing:border-box;padding:8px;border:3px solid var(--olive);background:var(--ink);color:var(--mint);margin:0 0 8px;text-align:center;font-weight:700}.ddc .epg{grid-template-columns:repeat(6,1fr);gap:4px;margin:0 0 6px}.ddc .epg .avb{padding:3px;border-radius:10px;border:3px solid transparent;box-shadow:none;margin:0;background:var(--ink)}.ddc .epg .avb.on{border-color:var(--lime);background:var(--forest)}.ddc .epg .avb .av,.ddc .epg .avb .avimg,.ddc .epg .avb svg{width:100%;height:auto;display:block;border-radius:7px}.ddc .epm{color:var(--lime);min-height:16px;font-size:12px;margin:0 0 6px;font-weight:800}';document.head.appendChild(st);}
function ddAsk(t,p,yes){ddStyle();const d=document.createElement('dialog');d.className='ddc';d.setAttribute('role','alertdialog');d.innerHTML='<div><h3>'+t+'</h3><p>'+p+'</p><button type="button" class="y">أيوه</button><button type="button" class="n">لأ</button></div>';document.body.appendChild(d);const close=window.ddDialog?ddDialog(d,{initial:d.querySelector('.n')}):()=>d.remove();d.querySelector('.n').onclick=()=>close();d.querySelector('.y').onclick=()=>{close();yes()};}

function hostPf(id,name,av){
  const h=H;if(!h||h.ph!=='lobby')return;const p=h.players.find(x=>x.id===id&&!x.bot);if(!p)return;
  let nm=String(name||'').trim().slice(0,14);if(!nm||(window.lgzBad&&window.lgzBad(nm)))nm=p.name;
  let b=nm,k=2;while(h.players.some(x=>x!==p&&x.name===b))b=nm.slice(0,12)+' '+k++;
  p.name=b;p.av=avOK(av);hostBroadcast();
}
function editMe(){
  if(!room||!S||S.ph!=='lobby')return;ddStyle();
  const AV=(window.DD_AV20_IDS||window.DD_AV25_IDS||[]).slice();let cur=avOK(ME.av);
  const d=document.createElement('dialog');d.className='ddc';d.setAttribute('role','dialog');
  const draw=()=>{d.innerHTML='<div class="epf"><h3>تعديل بروفايلي</h3><input id="epn" maxlength="14" autocomplete="nickname" placeholder="اسمك" aria-label="اسمك" value="'+esc(ME.name)+'"><div class="avgrid epg">'+AV.map(a=>'<button type="button" class="avb '+(a===cur?'on':'')+'" data-a="'+esc(a)+'" aria-label="'+esc(((window.DD_AV20_BY_ID||{})[a]||{}).name||(window.AVNAME||{})[a]||'')+'" aria-pressed="'+(a===cur)+'"><img class="avimg" alt="" src="'+window.avSrc(a)+'"></button>').join('')+'</div><p class="epm" id="epm" role="alert"></p><button type="button" class="y">حفظ</button><button type="button" class="n">إلغاء</button></div>';};
  draw();
  d.addEventListener('click',e=>{
    const b=e.target.closest('button');if(!b)return;
    if(b.classList.contains('avb')){const v=d.querySelector('#epn').value;cur=b.dataset.a;draw();d.querySelector('#epn').value=v;const nb=d.querySelector('.avb[data-a="'+cur+'"]');if(nb)nb.focus();return;}
    if(b.classList.contains('n'))return closeEdit();
    if(b.classList.contains('y')){
      const nm=d.querySelector('#epn').value.trim().slice(0,14),m=d.querySelector('#epm');
      if(!nm){m.textContent='اكتب اسمك الأول';if(window.ddFieldError)ddFieldError(d.querySelector('#epn'),'اكتب اسمك الأول');return;}
      if(window.lgzBad&&window.lgzBad(nm)){m.textContent='الاسم ده مش مناسب، غيّره.';if(window.ddFieldError)ddFieldError(d.querySelector('#epn'),'الاسم ده مش مناسب، غيّره.');return;}
      X.store.set('myname',nm);X.store.set('myav',cur);ME.name=nm;ME.av=cur;
      try{if(window.LGAuth&&LGAuth.push)LGAuth.push();if(window.FR&&FR.sync)FR.sync();}catch(x){}
      closeEdit();
      if(room.host)hostPf(ME.id,nm,cur);else NET.send({t:'pf',id:ME.id,name:nm,av:cur});
    }
  });
  document.body.appendChild(d);
  const closeEdit=window.ddDialog?ddDialog(d,{initial:d.querySelector('#epn')}):()=>d.remove();
}
function hostClosedLocal(){hostClosed('host');}
function hostPid(){if(room&&room.host)return ME.id;if(room&&room.hid)return room.hid;return S&&S.pl&&S.pl[0]?S.pl[0].i:''}
function hostClosed(why){
  const few=why==='few'||why==='gone';leave(true);msg='';
  try{if(!document.getElementById('ddcs')){const st=document.createElement('style');st.id='ddcs';st.textContent='.ddc{position:fixed;inset:0;z-index:var(--dd-z-dialog,1100);background:rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center;padding:18px}.ddc>div{max-width:300px;width:100%;background:#fff3cf;color:#1b1b1b;border:4px solid #1b1b1b;box-shadow:6px 6px 0 #1b1b1b;padding:20px 16px;text-align:center;font-family:Cairo,sans-serif}.ddc h3{margin:0 0 8px;font-size:22px;font-weight:900}.ddc p{margin:0 0 14px;font-size:14px}.ddc button{font:inherit;font-weight:900;background:#ffd23f;color:#1b1b1b;border:3px solid #1b1b1b;box-shadow:3px 3px 0 #1b1b1b;padding:9px 26px;cursor:pointer}';document.head.appendChild(st);}}catch(e){}
  const d=document.createElement('dialog');d.className='ddc';d.setAttribute('role','alertdialog');d.innerHTML='<div><h3>'+(few?'الغرفة اتقفلت':'صاحب الغرفة قفلها')+'</h3><p>'+(few?'لأن مفيش لاعبين كفاية. هنرجعك للرئيسية.':'اللعبة خلصت. هنرجعك للرئيسية.')+'</p><button type="button">تمام</button></div>';
  document.body.appendChild(d);
  const close=window.ddDialog?ddDialog(d,{}):()=>d.remove();
  d.querySelector('button').onclick=()=>close();
  try{X.home()}catch(e){}
}
// ---------- Supabase transport (authenticated, server-stamped senders, host migration) ----------
function sbRpc(fn,args){return window.SBX.session().then(se=>window.SBX.raw('/rest/v1/rpc/'+fn,{method:'POST',tok:se.access_token,body:args}));}
function snap(){try{return JSON.parse(JSON.stringify(H))}catch(e){return null}}
function demote(){if(!room||!room.host)return;room.host=false;clearInterval(hostTimer);hostTimer=null;H=null;if(NET&&NET.reset)NET.reset();}
let freeClaim=0,reclaimAt=0,gtClaim=0,gaveAway=0;
// Take the host role. 'back' is the room's creator asking for it back after it moved.
// The host hands the room to another player: say who, stop broadcasting so the room goes quiet,
// and the chosen player claims it. If they never do, the host takes it back after half a minute.
function handover(id){
  const h=H;if(!h||!room||!room.host)return false;
  if(!id||id===ME.id||!h.players.some(p=>p.id===id))return false;
  h.giveTo=id;h.holdUntil=Date.now()+28000;gaveAway=1;
  warn('بسلّم الغرفة...','info');hostBroadcast(1);view();
  setTimeout(()=>{if(room&&room.host&&H&&H.giveTo){H.giveTo='';H.holdUntil=0;msg='';hostBroadcast();}},32000);
  return true;
}
function takeGiven(){
  if(!room||room.host)return;
  let tries=0;
  const attempt=()=>{
    if(!room||room.host)return;
    const fail=()=>{if(++tries<10)setTimeout(attempt,2500);};
    sbRpc('claim_host',{c:room.code}).then(x=>{
      if(x&&x.hs&&room&&!room.host){becomeHost(x.hs);}else fail();
    }).catch(fail);
  };
  setTimeout(attempt,800);
}
function givePicker(){
  if(!room||!room.host||!H||!S)return;
  ddStyle();
  const others=(S.pl||[]).filter(p=>p.i!==ME.id);
  if(!others.length){warn('مفيش لاعب تاني في الغرفة');return;}
  const old=document.getElementById('gpick');if(old)old.remove();
  if(!document.getElementById('mpickcss')){
    const st=document.createElement('style');st.id='mpickcss';
    st.textContent='.mpg{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:10px 0 12px}.mpb{display:flex;flex-direction:column;gap:2px;align-items:flex-start;text-align:right;background:#fff;color:#151515;border:2px solid #151515;border-radius:12px;padding:8px 10px;font:inherit;box-shadow:2px 2px 0 #151515}.mpb b{font-size:13.5px;font-weight:900}.mpb small{font-size:10.5px;opacity:.65;font-weight:700}.mpb.on{background:#A6F03B}';
    document.head.appendChild(st);
  }
  const d=document.createElement('dialog');d.className='ddc';d.id='gpick';d.setAttribute('role','dialog');
  d.innerHTML='<div><h3>سلّم الغرفة لمين؟</h3><p>هيبقى هو اللي بيبدأ اللعبة وبيغيّر الإعدادات، وانت تبقى لاعب عادي.</p><div class="mpg">'+
    others.map(p=>`<button type="button" class="mpb" data-gid="${esc(p.i)}"><b>${esc(p.n)}</b><small>لاعب</small></button>`).join('')+
    '</div><button type="button" class="n">رجوع</button></div>';
  document.body.appendChild(d);
  const close=window.ddDialog?ddDialog(d,{}):()=>d.remove();
  d.querySelector('.n').onclick=()=>close();
  d.addEventListener('click',e=>{const b=e.target.closest('.mpb');if(!b)return;const id=b.dataset.gid;close();handover(id);});
}
function reclaim(why){
  if(!room||room.host)return;
  if(Date.now()-reclaimAt<6000)return;reclaimAt=Date.now();
  // Ask whoever holds the room to stand down for a moment: the server only hands a room over
  // once its state has gone quiet, so the claim is retried until it takes.
  if(why==='back'){const ids=(S&&S.pl?S.pl:[]).map(p=>p.i).filter(id=>id!==ME.id);ids.forEach(id=>{try{NET.send({t:'givehost',id:ME.id,to:id})}catch(e){}});}
  let tries=0;
  const attempt=()=>{
    if(!room||room.host)return;
    const fail=()=>{if(++tries<8)setTimeout(attempt,3000);else if(why==='back')warn('مقدرتش أرجّع الغرفة دلوقتي، جرّب تاني.');};
    sbRpc('claim_host',{c:room.code}).then(x=>{
      if(x&&x.hs&&room&&!room.host){freeClaim=0;becomeHost(x.hs);}else fail();
    }).catch(fail);
  };
  setTimeout(attempt,1500);
}
function becomeHost(hs){
  if(!hs||!hs.players||!hs.players.some(p=>p.id===ME.id))return false;
  H=hs;H.pending=H.pending||[];H.holdUntil=0;H.hostFree=0;H.giveTo='';
  if(H.kd&&H.kd.secret)KD.secret=H.kd.secret; // كولدر: الدولة السرية بتسافر في snapshot الـ host بس، مش في حالة الغرفة
  room.host=true;clearInterval(hostTimer);hostTimer=setInterval(hostTick,300);hostBroadcast();return true;}
function openSB(code){
  const gen=++roomGen;const alive=()=>gen===roomGen&&room&&room.code===code;
  let stop=false,after=0,sq=0,fails=0,claiming=0;
  const api={
    send(m){
      if(!alive())return Promise.resolve(false);
      if(room&&room.host){
        if(m.t==='st')return sbRpc('host_state',{c:code,st:m,sq:m.seq,hs:snap()}).then(ok=>{if(ok===false&&alive())demote();return true}).catch(()=>false);
        if(m.t==='close')return sbRpc('host_close',{c:code,why:m.why||'host'}).catch(()=>false);
        if(m.to)return sbRpc('host_send',{c:code,to_pid:m.to,b:m}).catch(()=>false);
        return Promise.resolve(false);}
      return sbRpc('send_host',{c:code,b:m}).then(r=>{if(r==='gone'&&alive())sbClosed('gone');return r==='ok'}).catch(()=>false);},
    close(){stop=true},
    reset(){sq=0}
  };
  async function loop(){
    while(!stop){
      try{
        if(room&&room.host){
          const r=await sbRpc('host_poll',{c:code,after});
          if(stop||!alive())return;
          if(r===null){demote();}else{r.ms.forEach(x=>{after=Math.max(after,x.id);if(x.b&&x.b.t&&room&&room.host)try{onNet(Object.assign({},x.b,{id:x.f}))}catch(e){console.error(e)}});if(H)H.pr=r.pr;}
          await sleep(600);
        }else{
          const r=await sbRpc('client_poll',{c:code,sq,after});
          if(stop||!alive())return;
          if(r.gone||r.closed){sbClosed(r.closed?(r.why||'host'):'gone');return;}
          if(room&&r.hid)room.hid=r.hid;
          r.ms.forEach(x=>{after=Math.max(after,x.id);try{onNet(x.b)}catch(e){console.error(e)}});
          if(r.st){sq=r.seq;try{onNet(r.st)}catch(e){console.error(e)}}
          if(r.age>180000&&S&&room&&!room.tv&&Date.now()-claiming>6000){claiming=Date.now();sbRpc('claim_host',{c:code}).then(x=>{if(x&&x.hs&&room&&!room.host)becomeHost(x.hs)}).catch(()=>{});}
          // The host left on purpose: the room is free now, take it without waiting out the long absence window.
          if(S&&S.hf&&room&&!room.host&&!freeClaim){freeClaim=1;setTimeout(()=>{if(room&&!room.host)reclaim('take');},700+Math.random()*1200);}
          if(S&&S.gt&&S.gt===ME.id&&room&&!room.host&&!gtClaim){gtClaim=1;takeGiven();}
          await sleep(room&&room.tv?1500:800);
        }
        fails=0;
      }catch(e){fails++;await sleep(Math.min(5000,700*fails));}
    }
  }
  loop();return api;
}
function sbClosed(why){if(!room)return;if(why==='gone'&&!S&&!room.host){leave();warn('مفيش غرفة بالكود ده. اتأكد من الكود.');return lobbyView();}hostClosed(why);}
function connect(code){room.sb=true;return openSB(code);}

// ---------- entry ----------
function open(){leave(true);msg='';lobbyView();}
function leave(quiet){
  roomGen++;roomCatsOpen=false;
  if(room&&room.sb&&NET&&!room.tv){try{sbRpc('leave_room',{c:room.code})}catch(e){}}
  if(NET){NET.close();NET=null}
  clearInterval(uiTimer);clearInterval(hostTimer);clearTimeout(joinT);uiTimer=hostTimer=joinT=null;
  S=null;H=null;room=null;mine={};mfLobbySeen=null;mfLobbyPanel='';qrOn=false;document.getElementById('mfl-dialog')?.remove();['hpb','hpp'].forEach(i=>{const e=document.getElementById(i);if(e)e.remove();});
}
function lobbyView(){
  X.setTab&&X.setTab('online');
  shell(`<div class="panel center"><div class="dd-big-icon">${ddIc(DD_IC.globe,36)}</div><h2>لعب أونلاين</h2><p>كل واحد بموبايله. واحد يعمل غرفة ويدّي الكود لصحابه، وهما يدخلوا بنفس الكود.</p>
  <div id="omsg" class="warn" role="alert">${esc(msg)}</div>
  <button class="btn big" data-o="create">${ddIc(DD_IC.pad,20)} اعمل غرفة جديدة</button>
  <h3>أو ادخل غرفة صاحبك</h3><input id="ocode" maxlength="5" placeholder="كود الغرفة" aria-label="كود الغرفة" autocomplete="off" autocapitalize="characters" spellcheck="false" style="text-align:center;letter-spacing:6px;text-transform:uppercase">
  <button class="btn ghost" data-o="join">ادخل الغرفة</button></div>`,{title:'أونلاين',nav:true});
}
function joinUrl(){return location.origin+location.pathname+'?r='+S.code;}
function readName(){try{const pv=localStorage.getItem('lo3ba_pid');if(/^[A-Z2-9]{8}$/.test(pv||''))ME.id=pv;}catch(e){}ME.name=String(X.store.get('myname','')).trim().slice(0,14);ME.av=avOK(X.store.get('myav',''));ME.g=X.store.get('mygender','');return ME.name;}
function warn(t,kind){msg=t;const e=document.getElementById('omsg');if(e&&t){e.textContent=t;return;}
  if(t&&window.ddToast)ddToast(t,kind||(/^(بجهّز|اتنسخ)/.test(t)?'info':'error'));}

async function create(){
  if(!readName())return warn('اكتب اسمك الأول');if(window.lgzBad&&window.lgzBad(ME.name))return warn('الاسم ده مش مناسب، غيّره.');
  warn('بجهّز الغرفة...','info');
  let code=null;
  for(let a=0;a<3&&!code;a++){const c='4'+rid(4);try{const r=await sbRpc('create_room',{c,p:ME.id});if(r==='ok')code=c;}catch(e){}}
  if(!code)return relayDown();
  room={code,host:true,sb:true};
  H={players:[{id:ME.id,name:ME.name,av:ME.av,score:0,right:0}],pending:[],cfg:{...lobbyCfg,cats:lobbyCfg.cats.slice()},r:0,ph:'lobby',seq:0,items:[],ans:{},fakes:{},votes:{},opts:[],owners:[],right:-1,ends:0,hid:ME.id};
  NET=connect(code);
  hostTimer=setInterval(hostTick,300);
  hostBroadcast();
}
function join(){
  const code=((document.getElementById('ocode')||{}).value||'').trim().toUpperCase();
  return joinCode(code);
}
// A pixel-font code is easy to misread, so accept the obvious misreadings of the same code:
// S/5, B/8, D/0/O, I/1, L/1, in either direction, and try every reading until a room answers.
const CODE_FOLD={'S':'5','B':'8','D':'0','O':'D','0':'D','I':'1','L':'1'};
const CODE_OK=c=>/^[1-4][A-Z2-9]{4}$/.test(c);
function codeCands(raw){
  const up=String(raw||'').trim().replace(/\s+/g,'').toUpperCase();
  const subs=[];
  for(let i=0;i<up.length;i++){
    const ch=up[i],alts=[];
    if(CODE_FOLD[ch])alts.push(CODE_FOLD[ch]);
    if(ch==='5')alts.push('S');
    if(ch==='8')alts.push('B');
    if(ch==='1'&&i>0)alts.push('L');
    if(alts.length)subs.push([i,alts]);
  }
  const out=[];const gen=(i,cur)=>{
    if(out.length>=24)return;
    if(i===subs.length){if(CODE_OK(cur)&&out.indexOf(cur)<0)out.push(cur);return}
    gen(i+1,cur);
    for(const a of subs[i][1])gen(i+1,cur.slice(0,subs[i][0])+a+cur.slice(subs[i][0]+1));
  };
  gen(0,up);
  return out;
}
function joinCode(code){
  const _want=String(code||'').trim().toUpperCase();
  if(room&&S&&room.code===_want){view();return;}
  if(!readName())return warn('اكتب اسمك الأول');if(window.lgzBad&&window.lgzBad(ME.name))return warn('الاسم ده مش مناسب، غيّره.');
  const cands=codeCands(code);
  if(!cands.length){const ci=document.getElementById('ocode');if(ci&&window.ddFieldError)return ddFieldError(ci,'الكود شكله مش صح: 5 خانات وأول خانة رقم، زي 4K7Q2. اتأكد منه وحاول تاني.');return warn('الكود شكله مش صح: 5 خانات وأول خانة رقم، زي 4K7Q2. اتأكد منه وحاول تاني.');}
  if(cands[0][0]!=='4'){const ci=document.getElementById('ocode');if(ci&&window.ddFieldError)return ddFieldError(ci,'الكود ده قديم ومش شغال. خلي صاحب الغرفة يعمل غرفة جديدة ويديك الكود.');return warn('الكود ده قديم ومش شغال. خلي صاحب الغرفة يعمل غرفة جديدة ويديك الكود.');}
  code=cands[0];
  leave(true);room={code,cands,candI:0,host:false,t0:Date.now()};NET=connect(code);joinTries=0;lastSt=0;
  shell(`<div class="panel center"><div class="dd-wait-dots" aria-hidden="true"><i></i><i></i><i></i></div><h2>بدخّلك الغرفة ${esc(code)}...</h2><p>لو اتأخر، يمكن صاحب الغرفة بيراجع طلبات الانضمام، أو اتأكد من الكود وإنه فاتح اللعبة.</p><button class="btn ghost" data-o="leave">رجوع</button></div>`);
  sendJoin();
}
function sendJoin(){
  if(!room||room.host||S)return;
  if(joinTries===1&&room.cands&&room.candI+1<room.cands.length){
    room.candI++;room.code=room.cands[room.candI];room.t0=Date.now();joinTries=0;
    try{NET.close()}catch(e){} NET=connect(room.code);
    const h=document.querySelector('.panel.center h2');if(h)h.textContent='بدخّلك الغرفة '+room.code+'...';
    NET.send({t:'join',id:ME.id,name:ME.name,av:ME.av});joinT=setTimeout(sendJoin,4000);return;
  }
  if(joinTries++>=40){leave();warn('الغرفة مردتش. اتأكد من الكود وإن صاحبها لسه فاتح اللعبة.');return lobbyView();}
  NET.send({t:'join',id:ME.id,name:ME.name,av:ME.av});
  joinT=setTimeout(sendJoin,4000);
}

// ---------- incoming ----------
function onNet(m){
  if(!m||!m.t)return;
  if(m.t==='close'&&room&&!room.host){if(room.hid&&m.id===room.hid&&m.now>=room.t0-30000)hostClosed();return;}
  if(room.host){
    try{if(m.id&&H&&H.players){const _sp=H.players.find(x=>x.id===m.id);if(_sp)_sp.seen=Date.now();}}catch(e){}
    if(m.t==='join')return hostJoin(m);
    if(m.t==='ans')return hostAns(m.id,m.r,m.k);
    if(m.t==='fk')return hostFake(m.id,m.r,m.x);
    if(m.t==='vt')return hostVote(m.id,m.r,m.k);
    if(m.t==='bye')return hostBye(m.id);
    if(m.t==='pf')return hostPf(m.id,m.name,m.av);
    if(m.t==='bot')return hostAddBot(m.id);
    if(m.t==='botx')return hostDelBot(m.v,m.id);
    if(m.t==='rp')return hostRep(m.r);
    if(m.t==='iv')return impVote(m.id,m.r,m.k);
    if(m.t==='ra')return rkAns(m.id,m.r,m.x,m.sk);
    if(m.t==='rv')return rkVoteStart(m.id);
    if(m.t==='rvv')return rkVote(m.id,m.k);
    if(m.t==='rh')return rkHintReq(m.id);
    if(m.t==='tv')return hostBroadcast();
    if(m.t==='hp')return hostHelp(m.id,m.r,m.k);
    if(m.t==='lb')return ldBid(m.id,m.r,m.n,m.f);
    if(m.t==='lc')return ldChallenge(m.id,m.r);
    if(m.t==='ldr')return ldResend(m.id);
                if(m.t==='cll')return clLetter(m.id,m.ch);
    if(m.t==='clc')return clChallenge(m.id);
    if(m.t==='clk')return clCapital(m.id,m.x);
    if(m.t==='qrg'){if(H&&H.ph==='qr')qrGuess(m.id,m.v);return;}
    if(m.t==='miac'){if(H&&H.ph==='mia')miaClue(m.id,m.v);return;}
    if(m.t==='miag'){if(H&&H.ph==='mia')miaGuess(m.id,m.v);return;}
    if(m.t==='kdg'){if(KD.secret)kdHandleGuess(m.id,m.c);return;}
    if(m.t==='givehost'){const h=H;if(!h||!h.hid||m.id!==h.hid)return;h.holdUntil=Date.now()+20000;warn('صاحب الغرفة طلب يرجعها، بسلّمهاله.','info');view();return;}
    if(m.t==='aba'){abAns(m.id,m.k,m.v);return;}
    if(m.t==='abx'){const _ai=H&&H.players?H.players.findIndex(x=>x.id===m.id):-1;if(_ai>=0){const _a=m.ans||{};Object.keys(_a).forEach(k=>abAns(m.id,k,_a[k]));abStop(_ai);}return;}
    if(m.t==='kdw'){if(H&&H.ph==='kd')kdHintVoteStart(m.id);return;}
    if(m.t==='kdv'){if(H&&H.ph==='kd')kdHintVote(m.id,m.k);return;}
    if(m.t==='kdauto'&&m.to===ME.id){kdAutoPick();return;}
    if(m.t==='kdpicked'){if(H&&H.ph==='kd')kdBegin('guess');return;}
    if(m.t==='kdr'){if(H&&H.ph==='kd')kdAddGuess(m.c,m.by,m.band,m.right,m.km);return;}
    if(m.t==='kdh2'){if(H&&H.ph==='kd')kdAddHint(m.w,m.t);return;}
    if(m.t==='kdrev'){if(H&&H.ph==='kd'&&H.kd){H.kd.rev=String(m.c||'').slice(0,40);hostBroadcast();}return;}
    return;
  }
  if(m.t==='tick'){if(m.now)off=m.now-Date.now();lastSt=Date.now();return;}
  if(m.t==='st'){if(S&&m.seq<=S.seq)return;applyState(m.s,m.now,m.seq);}
  if(m.t==='iw'&&m.to===ME.id){IW={r:m.r,th:m.th,w:m.w};view();}
  if(m.t==='ld'&&m.to===ME.id){LD={r:m.r,d:m.d||[]};if(S&&S.mode==='ld')view();}
  if(m.t==='mian'&&m.to===ME.id){MIA={r:m.r,nm:m.nm};if(S&&S.mode==='mia')view();}
      if(m.t==='fh'&&m.to===ME.id&&S&&m.r===S.r){mine.hide=m.hide;view();}
  if(m.t==='rj'&&m.to===ME.id&&S&&m.r===S.r){mine.rej=true;if(S.ph==='wr'){mine.fk=null;view();}}
  if(m.t==='kick'&&m.to===ME.id){leave();warn(m.why||'خرجت من الغرفة');lobbyView();}
}
function applyState(s,now,seq){
  if(room&&!room.sb&&!room.hid&&s.pl&&s.pl[0])room.hid=s.pl[0].i;
  const prev=S;
  if(prev){
    const strip=o=>JSON.stringify(o,(k,v)=>k==='seq'?undefined:v);
    if(strip(prev)===JSON.stringify(s)){S=s;S.seq=seq;off=now-Date.now();lastSt=Date.now();clearTimeout(joinT);return;}
  }
  S=s;S.seq=seq;off=now-Date.now();lastSt=Date.now();clearTimeout(joinT);
  if(!prev||prev.r!==s.r||(prev.q&&s.q&&prev.q.t!==s.q.t))mine={};else if(prev.ph!==s.ph)mine={fk:mine.fk};
  if(!s.rk||!s.rk.v)mine.vv=0;
  if(room&&room.tv){clearInterval(tvT);view();startUi();return;}
  if(!s.pl.some(p=>p.i===ME.id)){ // not a member: game running, wait for the host to approve
    if(s.ph!=='lobby'){S=null;clearTimeout(joinT);joinTries=0;joinT=setTimeout(sendJoin,3000);shell(`<div class="panel center"><div class="dd-wait-dots" aria-hidden="true"><i></i><i></i><i></i></div><h2>اللعبة شغالة</h2><p>مستني صاحب الغرفة يوافق على دخولك...</p><button class="btn ghost" data-o="leave">رجوع</button></div>`);return;}
  }
  if(prev&&s.ph==='rv'&&prev.ph!=='rv'){setTimeout(()=>sfx.round(),900);const k=s.pl.findIndex(p=>p.i===ME.id);if(s.pt&&s.pt[k]>0)sfx.ok();else sfx.bad();}
  view();startUi();
}

// ---------- host engine ----------
function pubState(extra){
  const h=H;
  const s={code:room.code,mp:h.cfg.maxP,ph:h.ph,r:h.r,n:(h.ph!=='lobby'&&h.items&&h.items.length?h.items.length:h.cfg.n),mode:h.cfg.mode,cats:h.cfg.cats,diff:h.cfg.diff,tn:h.cfg.teams|0,pl:h.players.map(p=>({i:p.id,b:p.bot?1:0,o:p.own||'',n:p.name,s:p.score,a:p.av||'',h:hpMask(p),tm:p.tm})),ends:h.ends,lim:h.lim||0,hid:h.hid||'',hf:h.hostFree||0,gt:h.giveTo||'',rt:h.cfg.rt||30,rcs:(h.cfg.rcs||[]).slice(),kdh:h.cfg.kdh||5,lt:h.cfg.lt||30,jk:h.cfg.joker!==false,ldp:h.cfg.ld===3?3:5,qn:h.cfg.qn||5,crowd:!!h.cfg.crowd,appr:!!h.cfg.appr,dt:h.cfg.dt||60};
  if(h.cfg.mode==='imp'){s.th=h.iw?h.iw.theme:'';s.rn=h.rounds;if(h.ph==='ir'){s.imp=h.players.findIndex(p=>p.id===h.iw.imp);s.word=h.iw.word;s.iv=h.players.map(p=>{const k=h.iv[p.id];return k===undefined?-1:k});s.gain=h.gain;}return Object.assign(s,extra||{});}
  if(h.cfg.mode==='rk'&&h.rk){const k=h.rk,L=rkL();s.rt=h.cfg.rt||30;s.rcs=(h.cfg.rcs||[]).slice();
    s.rk={id:L.id,t:L.t,n:L.items.length,f:L.items.map((_,i)=>(k.found[i]||k.over)?L.disp[i]:''),x:k.found.slice(),o:k.own.slice(),tu:k.turn,m:k.msg,mk:k.mk,mo:k.mo||-1,ov:k.over?1:0,h:k.hint||'',hp:k.hp||0,hu:k.hu||0,hb:(!k.over&&k.fail>=2*h.players.length)?1:0,v:k.vote?{by:(h.players[k.vote.by]||{}).name||'',y:Object.values(k.vote.v).filter(x=>x).length}:null};return Object.assign(s,extra||{});}
  if(h.cfg.mode==='qr'&&h.qr){const k=h.qr;s.qr={st:k.step,rd:k.round,n:k.n,q:k.q?{t:k.q.t,u:k.q.u}:null,a:(k.step==='res'&&k.last)?k.last.a:null,gs:(k.last?k.last.rows:[]).map(r=>({i:r.i,g:r.g,pt:r.pt})),ans:h.players.map(p=>k.g[p.id]!==undefined?1:0)};return Object.assign(s,extra||{});}
  if(h.cfg.mode==='mia'&&h.mia){const k=h.mia;s.mia={st:k.step,rd:k.round,n:k.n,gs:k.guesser,cl:k.clues.map(c=>{const p=h.players.find(x=>x.id===c.i)||{};return {n:p.name||'',a:p.av||'',w:c.w}}),last:k.last?{g:k.last.g,r:k.last.right,by:k.last.by}:null,reveal:(k.step==='res')?(k.name||''):''};return Object.assign(s,extra||{});}
  if(h.cfg.mode==='kd'&&h.kd){const k=h.kd;
    s.kd={st:k.step,t:k.turn,p:k.picker,rd:k.round,hat:(k.g0||k.t0||0)+kdWaitMs(h),
      gs:k.guesses.map(g=>({n:g.name,b:g.band||'',r:g.right?1:0,by:g.by,km:g.km||0})),
      hs:k.hints.map(x=>({w:x.w,t:x.t})),
      hinted:k.hints.map(x=>x.w),
      last:k.last?{by:k.last.by,n:k.last.name,r:k.last.right?1:0,b:k.last.band||'',km:k.last.km||0}:null,
      hv:k.hv?{by:(h.players[k.hv.by]||{}).name||'',y:Object.values(k.hv.v).filter(x=>x).length,id:k.hv.id,vl:Object.keys(k.hv.v)}:null,
      hvm:k.hvm||'',
      rev:(k.step==='res'&&k.rev)?k.rev:null};
    return Object.assign(s,extra||{});}
  if(h.cfg.mode==='ab'&&h.ab){const k=h.ab;
    // Nobody's answers travel in the shared state. Each phone keeps its own in ABME and sends
    // them to the host; the room only sees them when the round is stopped and the host grades.
    s.ab={rd:k.rd|0,st:k.step,l:k.letter,by:k.by|0,cap:k.cap||0,
      sent:h.players.filter(p=>k.ans[p.id]&&Object.keys(k.ans[p.id]).some(x=>(k.ans[p.id][x]||'').trim())).length,
      res:(k.step==='res'&&k.res)?{groups:k.res.groups,pts:k.res.pts}:null,
      mk:(k.step==='res'&&k.mark)?k.mark:null};
    return Object.assign(s,extra||{});}
  if(h.cfg.mode==='cl'&&h.cl){const k=h.cl;s.cl={px:k.prefix||'',t:k.turn,st:k.step,hp:h.players.map(p=>p.hp4|0),al:h.players.map(p=>p.alive?1:0),last:k.last||null,capName:k.cap?k.cap.raw:''};return Object.assign(s,extra||{});}
    if(h.cfg.mode==='ld'){s.lt=h.cfg.lt||30;s.jk=h.cfg.joker!==false;s.ldp=h.cfg.ld===3?3:5;if(h.ld){const k=h.ld;s.ld={t:k.turn,st:k.starter,b:k.bid?{n:k.bid.n,f:k.bid.f,by:k.bid.by}:null,d:h.players.map(p=>p.dl|0),rv:k.rev?{f:k.rev.face,n:k.rev.need,a:k.rev.actual,g:k.rev.good,l:k.rev.loser,bd:k.rev.bidder,ch:k.rev.challenger,dc:k.rev.dice}:null};}return Object.assign(s,extra||{});}
  if(h.ph==='q'||h.ph==='rv'||h.ph==='wr'||h.ph==='vt'){const it=h.items[h.r];s.q={c:it.cat,d:it.diff,t:it.text};}
  if(h.ph==='q'||h.ph==='vt'||h.ph==='rv')s.o=h.opts;
  if(h.ph==='rv'){s.right=h.right;s.pk=h.picks;s.pt=h.pts;s.pb=h.pbase;s.ps=h.pspd;s.rs=h.rscore;s.sk=h.sk;s.dx=h.players.map(p=>!!(h.hel[p.id]||{}).x);if(h.mode==='bluff'||h.cfg.mode==='bluff')s.by=h.owners.map(a=>a.map(pid=>h.players.findIndex(p=>p.id===pid)));}
  return Object.assign(s,extra||{});
}
const TM=[['الأحمر','#d9442e'],['الأزرق','#2f6fd0'],['الأخضر','#2e9b5a'],['الأصفر','#d9a21f']];
function tmAssign(){const h=H,n=h.cfg.teams|0;h.players.forEach((p,i)=>{p.tm=n?i%n:undefined});}
function tmPlace(p){const h=H,n=h.cfg.teams|0;if(!n){p.tm=undefined;return;}const c=Array(n).fill(0);h.players.forEach(x=>{if(x!==p&&x.tm!==undefined)c[x.tm]++});p.tm=c.indexOf(Math.min(...c));}
function tmTotals(pl,n){const t=Array(n).fill(0);pl.forEach(p=>{if(p.tm!==undefined&&p.tm<n)t[p.tm]+=(p.s!==undefined?p.s:p.score)|0});return t;}
function hpMask(p){const x=p.hp||{f:1,s:1,x:1};return (x.f?1:0)|(x.s?2:0)|(x.x?4:0);}
function hpReset(){H.players.forEach(p=>p.hp={f:1,s:1,x:1});}
function hostHelp(id,r,k){
  const h=H;if(h.ph!=='q'||r!==h.r||h.ans[id])return;
  if(h.ends&&Date.now()>h.ends+800)return;const p=h.players.find(x=>x.id===id);if(!p)return;
  p.hp=p.hp||{f:1,s:1,x:1};if(k!=='k'&&!p.hp[k])return;
  h.hel=h.hel||{};h.hel[id]=h.hel[id]||{};if(k!=='k'&&h.hel[id][k])return;
  if(k==='f'){const bad=h.opts.map((o,i)=>i).filter(i=>i!==h.right);const hide=shuffle(bad).slice(0,2);p.hp.f=0;h.hel[id].f=1;if(id===ME.id){mine.hide=hide;}else NET.send({t:'fh',to:id,r:h.r,hide});}
  else if(k==='x'){p.hp.x=0;h.hel[id].x=1;}
  else if(k==='s'){p.hp.s=0;h.hel[id].s=1;h.ans[id]={k:-1,left:0,skip:true};if(h.players.every(q=>h.ans[q.id])){hostReveal();return;}}
  else if(k==='k'){h.ans[id]={k:-1,left:0,skip:true};if(h.players.every(q=>h.ans[q.id])){hostReveal();return;}}
  hostBroadcast();
}
function hostBroadcast(skipView){
  const h=H;h.seq++;try{botPlan()}catch(e){}const s=pubState();if(h.cfg.mode==='imp'&&h.ph==='id')impSendWords();
  const now=Date.now();
  // nothing changed: resync the clock only, never make every phone rebuild its board
  const sig=JSON.stringify(s);
  if(!skipView&&sig===lastSig){lastSt=now;if(NET)NET.send({t:'tick',now});return;}
  lastSig=sig;
  if(NET)NET.send({t:'st',seq:h.seq,s,now});
  const prev=S;S=s;S.seq=h.seq;off=0;lastSt=now;
  if(!prev||prev.r!==s.r||(prev.q&&s.q&&prev.q.t!==s.q.t))mine={};else if(prev.ph!==s.ph)mine={fk:mine.fk};
  if(!s.rk||!s.rk.v)mine.vv=0;
  if(prev&&s.ph==='rv'&&prev.ph!=='rv'){setTimeout(()=>sfx.round(),900);const k=0;if(s.pt&&s.pt[k]>0)sfx.ok();else sfx.bad();}
  if(!skipView)view();startUi();
}
function hostJoin(m){
  const h=H;if(!m.id||!m.name)return;
  let p=h.players.find(x=>x.id===m.id);
  if(p){hostBroadcast();return;}
  if(h.ph!=='lobby'){if(h.cfg.mode==='imp'||h.cfg.mode==='ld'||h.cfg.mode==='cl'||h.cfg.mode==='kd'||h.cfg.mode==='ab'||h.ph==='fin'){NET.send({t:'kick',to:m.id,why:'اللعبة بدأت بالفعل في الغرفة دي.'});return;}if(h.players.length>=h.cfg.maxP){NET.send({t:'kick',to:m.id,why:'الغرفة مليانة.'});return;}if(!h.pending.some(x=>x.id===m.id)){h.pending.push({id:m.id,name:(window.lgzBad&&window.lgzBad(String(m.name))?'لاعب جديد':String(m.name).slice(0,14)),av:avOK(m.av)});view();}return;}
  const cap=(h.cfg.mode==='ld'?Math.min(LDMAX,h.cfg.maxP):h.cfg.maxP);
  if(h.players.length>=cap){NET.send({t:'kick',to:m.id,why:'الغرفة مليانة ('+cap+' لاعبين).'});return;}
  if(h.cfg.appr){if(!h.pending.some(x=>x.id===m.id)){h.pending.push({id:m.id,name:(window.lgzBad&&window.lgzBad(String(m.name))?'لاعب '+(h.players.length+h.pending.length+1):String(m.name).slice(0,14)),av:avOK(m.av)});view();}return;}
  let nm=String(m.name).slice(0,14);if(window.lgzBad&&window.lgzBad(nm))nm='لاعب '+(h.players.length+1);let k=2;while(h.players.some(x=>x.name===nm))nm=String(m.name).slice(0,12)+' '+k++;
  const np={id:m.id,name:nm,av:avOK(m.av),score:0,right:0};h.players.push(np);tmPlace(np);
  hostBroadcast();
}

// ---------- bots (host only): added from the lobby, play like players ----------
const BOTN=['بوت حودة','بوت زيزو','بوت سمسم','بوت فهمي','بوت نونو','بوت كوكو','بوت ميمي','بوت بيبو'];
let botKey='';










function hostAddBot(own){
  const h=H;if(!h||h.ph!=='lobby'||h.cfg.mode==='imp'||h.cfg.mode==='rk'||h.cfg.mode==='ld'||h.cfg.mode==='cl'||h.cfg.mode==='kd'||h.players.length>=h.cfg.maxP)return;
  if(h.players.filter(p=>p.bot&&p.own===own).length>=2)return;
  const nm=BOTN.find(n=>!h.players.some(p=>p.name===n))||'بوت '+rid(2);
  const np={id:'bot-'+rid(6),name:nm,av:'',score:0,right:0,bot:true,own:own};h.players.push(np);tmPlace(np);hostBroadcast();
}
function hostDelBot(id,by){
  const h=H;if(!h||h.ph!=='lobby')return;const i=h.players.findIndex(p=>p.id===id&&p.bot);if(i<0)return;
  if(by!==ME.id&&h.players[i].own!==by)return;h.players.splice(i,1);hostBroadcast();
}
function botPlan(){
  const h=H;if(!h||h.cfg.mode==='imp'||h.cfg.mode==='rk'||h.cfg.mode==='ld'||h.cfg.mode==='cl'||h.cfg.mode==='kd')return;const key=h.ph+'|'+h.r;if(key===botKey)return;botKey=key;
  if(!['q','wr','vt'].includes(h.ph))return;const bots=h.players.filter(p=>p.bot);if(!bots.length)return;
  const r=h.r,ph=h.ph,lim=h.lim||15;
  bots.forEach(b=>{
    const d=(1.6+Math.random()*Math.max(1,lim*0.6-1.6))*1000;
    setTimeout(()=>{
      if(!H||H!==h||h.r!==r||h.ph!==ph||!h.players.includes(b))return;const it=h.items[r];if(!it)return;
      if(ph==='q'){const sk=({1:.8,2:.6,3:.4})[it.diff]||.6;let k=h.right;if(Math.random()>=sk){const o=[0,1,2,3].filter(x=>x!==h.right);k=o[Math.floor(Math.random()*o.length)];}hostAns(b.id,r,k);}
      else if(ph==='wr'){const w=it.wrong[Math.floor(Math.random()*it.wrong.length)];hostFake(b.id,r,w);}
      else{const c=h.opts.map((_,i)=>i).filter(i=>!h.owners[i].includes(b.id));if(!c.length)return;const k=(Math.random()<.5&&c.includes(h.right))?h.right:c[Math.floor(Math.random()*c.length)];hostVote(b.id,r,k);}
    },d);
  });
}
function hostBye(id){const h=H;if(h.ph!=='lobby')return;const i=h.players.findIndex(p=>p.id===id);if(i>=0&&id!==ME.id){h.players.splice(i,1);hostBroadcast();}}
function pickItems(cfg){return X.picker.pick(cfg.cats,cfg.diff,cfg.n);}
function hostStart(){
  const h=H;if(!h||h.ph!=='lobby')return;if(h.cfg.mode==='qr'){if(h.players.length<2){hostBroadcast();return;}return qrStart();}
  if(h.cfg.mode==='mia'){if(h.players.length<2){hostBroadcast();return;}return miaStart();}
  if(h.cfg.mode==='kd'){if(h.players.filter(p=>!p.bot).length<2){hostBroadcast();return;}return kdStart();}
  if(h.cfg.mode==='ab'){if(h.players.filter(p=>!p.bot).length<2){hostBroadcast();return;}return abStart();}
  if(h.cfg.mode==='cl'){if(h.players.filter(p=>!p.bot).length<3){hostBroadcast();return;}return clStart();}
  if(h.cfg.mode==='ld'){h.players=h.players.filter(p=>!p.bot);if(h.players.length<2){hostBroadcast();return;}return ldStart();}
  if(h.cfg.mode==='rk'){h.players=h.players.filter(p=>!p.bot);if(h.players.length<2){hostBroadcast();return;}return rkStart();}
  if(h.cfg.mode==='imp'){h.players=h.players.filter(p=>!p.bot);if(h.players.length<3){hostBroadcast();return;}return impStart();}
  if(h.players.length<2||h.cfg.cats.length<1){return;}if((h.cfg.teams|0)&&new Set(h.players.map(p=>p.tm)).size<2){return;}
  h.items=pickItems(h.cfg);h.r=-1;h.players.forEach(p=>{p.score=0;p.right=0});hpReset();
  hostNext();
}
function hostNext(){
  const h=H;h.r++;
  if(h.r>=h.items.length){h.ph='fin';h.ends=0;return hostBroadcast();}
  const it=h.items[h.r];h.ans={};h.fakes={};h.votes={};h.picks=null;h.pts=null;h.owners=[];h.hel={};
  if(h.cfg.mode==='classic'){
    h.opts=shuffle([it.right,...it.wrong]);h.right=h.opts.indexOf(it.right);h.ph='q';h.lim=LIM.q;
  }else{h.ph='wr';h.opts=[];h.lim=LIM.wr;}
  h.ends=Date.now()+h.lim*1000;hostBroadcast();
}
// A player starred the current question: swap it for a fresh one in the same round (before answers are revealed).
function hostRep(r){
  const h=H;if(!h||r!==h.r||(h.ph!=='q'&&h.ph!=='wr'))return;
  const used=new Set(h.items.map(i=>i.text));
  let pool=Q.filter(q=>!QuestionReport.isHidden(q)&&h.cfg.cats.includes(q[0])&&!used.has(q[2]));
  if(!pool.length)return;
  const q=shuffle(pool)[0];h.items[h.r]={cat:q[0],diff:q[1],text:q[2],right:q[3],wrong:q.slice(4)};
  h.r--;hostNext();
}
document.addEventListener('qreport',e=>{
  if(typeof room==='undefined'||!room||!S||!S.q||S.q.t!==e.detail||(S.ph!=='q'&&S.ph!=='wr'))return;
  if(room.host)hostRep(S.r);else NET.send({t:'rp',id:ME.id,r:S.r});
});
function hostAns(id,r,k){
  const h=H;if(h.ph!=='q'||r!==h.r||h.ans[id]||!h.players.some(p=>p.id===id)||!(k>=0&&k<4))return;
  if(h.ends&&Date.now()>h.ends+800)return;
  h.ans[id]={k,left:Math.max(0,(h.ends-Date.now())/1000)};
  if(h.players.every(p=>h.ans[p.id]))hostReveal();
}
function hostFake(id,r,x){
  const h=H;if(h.ph!=='wr'||r!==h.r||!h.players.some(p=>p.id===id))return;
  if(h.ends&&Date.now()>h.ends+800)return;
  x=String(x||'').trim().slice(0,40);const it=h.items[h.r];
  if(!x||norm(x)===norm(it.right)||(window.lgzBad&&window.lgzBad(x))){NET.send({t:'rj',to:id,r:h.r});if(id===ME.id){mine.rej=true;mine.fk=null;view();}return;}
  h.fakes[id]=x;
  if(h.players.every(p=>h.fakes[p.id]))hostVoteStart();
}
function hostVoteStart(){
  const h=H;if(h.ph!=='wr')return;const it=h.items[h.r];
  const list=[{t:it.right,o:[],real:true}];
  for(const p of h.players){const x=h.fakes[p.id];if(!x)continue;const e=list.find(l=>norm(l.t)===norm(x));if(e)e.o.push(p.id);else list.push({t:x,o:[p.id],real:false});}
  const need=Math.max(0,4-list.length);const houses=shuffle(it.wrong).filter(w=>!list.some(l=>norm(l.t)===norm(w)));
  houses.slice(0,Math.max(need,1)).forEach(w=>list.push({t:w,o:[],real:false}));
  const sh=shuffle(list);h.opts=sh.map(l=>l.t);h.owners=sh.map(l=>l.o);h.right=sh.findIndex(l=>l.real);
  h.ph='vt';h.lim=LIM.vt;h.ends=Date.now()+h.lim*1000;hostBroadcast();
}
function hostVote(id,r,k){
  const h=H;if(h.ph!=='vt'||r!==h.r||h.votes[id]!==undefined||!h.players.some(p=>p.id===id))return;
  if(h.ends&&Date.now()>h.ends+800)return;
  if(!(k>=0&&k<h.opts.length)||h.owners[k].includes(id))return;
  h.votes[id]=k;
  if(h.players.every(p=>h.votes[p.id]!==undefined))hostReveal();
}
function hostReveal(){
  const h=H;if(h.ph!=='q'&&h.ph!=='vt')return;const n=h.players.length;h.picks=new Array(n).fill(-1);h.pts=new Array(n).fill(0);
  if(h.cfg.mode==='classic'){
    h.pbase=new Array(n).fill(0);h.pspd=new Array(n).fill(0);
    h.players.forEach((p,i)=>{const a=h.ans[p.id];if(!a)return;h.picks[i]=a.k;if(a.k===h.right){const base=(PTS[(h.items[h.r]||{}).diff]||10);const spd=Math.round(base*Math.max(0,a.left||0)/(h.lim||LIM.q));h.pbase[i]=base;h.pspd[i]=spd;h.pts[i]=(base+spd)*((h.hel[p.id]||{}).x?2:1);p.right++;}});
  }else{
    h.players.forEach((p,i)=>{const k=h.votes[p.id];if(k===undefined)return;h.picks[i]=k;if(k===h.right){h.pts[i]+=200;p.right++;}else h.owners[k].forEach(pid=>{const j=h.players.findIndex(x=>x.id===pid);if(j>=0)h.pts[j]+=100;});});
  }
  h.players.forEach((p,i)=>p.score+=h.pts[i]);
  h.sk=h.players.map(p=>!!(h.ans[p.id]&&h.ans[p.id].skip));h.rscore=null;h.ph='rv';h.lim=LIM.rv+(h.cfg.mode==='bluff'?3:0);h.ends=Date.now()+h.lim*1000;hostBroadcast();
}
function hostPresence(h,now){
  const pr=h.pr;const ok=p=>p.bot||p.id===ME.id||pr.indexOf(p.id)>=0||(p.seen&&now-p.seen<90000);
  if(h.ph==='lobby'){h.lowSince=0;const n=h.players.length;if(now-(h.prT||0)>3000){h.prT=now;const keep=h.players.filter(ok);if(keep.length<n&&(h.gone=(h.gone||0)+1)>=40){h.gone=0;h.players=keep;hostBroadcast();}else if(keep.length===n)h.gone=0;}return;}
  const cnt=h.players.filter(ok).length;
  if(cnt<2){if(!h.lowSince)h.lowSince=now;else if(now-h.lowSince>60000){H.lowSince=0;NET.send({t:'close',why:'few'});hostClosed('few');}}else h.lowSince=0;
}
function hostTick(){
  const h=H;if(!h)return;const now=Date.now();
  if(h.holdUntil&&now<h.holdUntil)return;
  if(now-lastSt>4000)hostBroadcast();
  if(room&&room.sb&&h.pr)hostPresence(h,now);
  if(h.ph==='q'&&now>=h.ends+800)hostReveal();
  else if(h.ph==='wr'&&now>=h.ends+800){if(Object.keys(h.fakes).length)hostVoteStart();else{h.ph='vt';h.fakes={};hostVoteStart();}}
  else if(h.ph==='vt'&&now>=h.ends+800)hostReveal();
  else if(h.ph==='rv'&&now>=h.ends)hostNext();
  else if(h.ph==='rk'&&h.rk&&h.rk.vote&&now>=h.rk.vote.end)rkVoteEnd(1);
  else if(h.ph==='kd'&&h.kd&&h.kd.hv&&now>=h.kd.hv.end)kdHintVoteEnd(1);
  else if(h.ph==='ab'&&h.ab&&h.ab.step==='play'&&now>=h.ab.cap)abStop(-1);
  else if(h.ph==='mia'&&h.mia&&h.mia.step==='clue'&&h.ends&&now>=h.ends)miaReveal('');
  else if(h.ph==='qr'&&h.qr&&h.qr.step==='guess'&&h.ends&&now>=h.ends+600)qrReveal();
  else if(h.ph==='ld'&&h.ld&&now>=h.ends){const k=h.ld;if(k.bid)ldChallenge((h.players[k.turn]||{}).id,h.r);else ldBid((h.players[k.turn]||{}).id,h.r,1,2);}
  else if(h.ph==='lr'&&h.ld&&now>=h.ends)ldNextRound();
  else if(h.ph==='kd'&&h.kd&&now>=h.ends){const k=h.kd;
    if(k.step==='guess'){k.last={by:-1,name:'',right:0,band:'محدش خمّن'};k.round++;kdBegin('res');}
    else if(k.step==='res'){kdNext();}
  }
  else if(h.ph==='cl'&&h.cl&&now>=h.ends){const k=h.cl;
    if(k.step==='letter'&&k.turn>=0){const n=h.players.length;let pv=k.turn;for(let s=1;s<=n;s++){const j=(k.turn-s+n)%n;if(h.players[j].alive){pv=j;break;}}
      if(k.prefix&&!clMatches(k.prefix).length)clLose(pv,'الحروف دي مش بداية أي دولة');else clLose(k.turn,'خلص الوقت');}
    else if(k.step==='capital')clLose(k.turn,'مكتبش العاصمة في الوقت');
    else if(k.step==='res'){clBegin('letter');}
  }
  else if(h.ph==='rk'&&h.rk&&!h.rk.over&&now>=h.ends+600)rkAns(h.players[h.rk.turn].id,h.r,'',1,1);
  else if(h.ph==='id'&&now>=h.ends)impVoteStart();
  else if(h.ph==='iv'&&now>=h.ends+800)impReveal();
  else if(h.ph==='ir'&&now>=h.ends)impNext();
}

// ---------- rank-the-list mode ----------
const RKC=['#2f5486','#b8562a','#2c7a4b','#a8324e','#2a7d86','#8a6d1f','#546b2f','#6b4a2a'];
const RKSEEN='lo3ba_rkseen';let rkLast='';try{rkLast=localStorage.getItem('lo3ba_rklast')||''}catch(e){}
function rkL(){const id=H?H.rk.li:S.rk.id;return (window.RANK_LISTS||[]).find(l=>l.id===id);}
function rkCatOk(id,rcs){if(!rcs||!rcs.length)return true;const RK=window.__rk;return !RK||rcs.indexOf(RK.RC[id])>=0;}
function rkStart(){
  const h=H,all=window.RANK_LISTS||[];if(!all.length)return;
  h.usedL=h.usedL||[];const rcs=h.cfg.rcs||[];
  let cand=all.filter(l=>rkCatOk(l.id,rcs));if(!cand.length)cand=all.slice();
  let seen=[];try{seen=JSON.parse(localStorage.getItem(RKSEEN)||'[]')}catch(e){}
  let free=cand.filter(l=>!h.usedL.includes(l.id)&&!seen.includes(l.id)&&l.id!==rkLast);
  if(!free.length)free=cand.filter(l=>!h.usedL.includes(l.id)&&l.id!==rkLast);
  if(!free.length)free=cand.filter(l=>l.id!==rkLast);
  if(!free.length){h.usedL=[];free=cand.slice();}
  const L=shuffle(free)[0];h.usedL.push(L.id);rkLast=L.id;
  try{const s2=JSON.parse(localStorage.getItem(RKSEEN)||'[]');s2.push(L.id);while(s2.length>Math.max(5,all.length-5))s2.shift();localStorage.setItem(RKSEEN,JSON.stringify(s2));localStorage.setItem('lo3ba_rklast',L.id)}catch(e){}
  h.players.forEach(p=>{p.score=0;p.right=0});
  h.rk={li:L.id,found:Array(L.items.length).fill(0),own:Array(L.items.length).fill(-1),turn:0,msg:'',mk:0,mo:-1,over:false,fail:0,hint:'',hinted:[],vote:null};h.r=0;h.ph='rk';
  h.lim=h.cfg.rt||30;h.ends=Date.now()+h.lim*1000;hostBroadcast();
}
function rkAns(id,r,x,sk,timeout){
  const h=H;if(!h||h.ph!=='rk'||!h.rk||h.rk.over||r!==h.r)return;const k=h.rk,pl=h.players[k.turn];if(!pl||pl.id!==id)return;
  if(!timeout&&h.ends&&Date.now()>h.ends+800)return;
  const R=window.__rk,L=rkL(),a=R.N(String(x||'').slice(0,40));if(!sk&&!a)return;let hit=-1;
  if(!sk){L.items.forEach((al,i)=>{if(hit<0&&al.some(y=>R.N(y)===a))hit=i;});if(hit<0&&a.length>=6)L.items.forEach((al,i)=>{if(hit>=0)return;if(al.some(y=>{const z=R.N(y);return z.length>=6&&R.lev(a,z)<=1;}))hit=i;});}
  const nm=pl.name;k.vote=null;k.mo=-1;
  if(hit>=0&&!k.found[hit]){k.found[hit]=1;k.own[hit]=k.turn;pl.score+=hit+1;k.msg=nm+' لقى '+L.disp[hit]+' ترتيبه '+mfLobbyNum(hit+1)+'، +'+mfLobbyNum(hit+1);k.mk=1;k.mo=k.turn;k.fail=0;k.hint='';k.hu=0;}
  else{k.fail++;k.mk=0;k.msg=nm+': '+(timeout?'خلص الوقت':hit>=0?'اتقالت قبل كده':sk?'تخطّى':'مش في القايمة');}
  if(k.found.every(v=>v)){k.over=true;h.ends=0;h.lim=0;h.r++;return hostBroadcast();}
  k.turn=(k.turn+1)%h.players.length;h.r++;h.lim=h.cfg.rt||30;h.ends=Date.now()+h.lim*1000;hostBroadcast();
}
function rkVoteStart(id){
  const h=H;if(!h||h.ph!=='rk'||!h.rk||h.rk.over||h.rk.vote)return;
  const i=h.players.findIndex(p=>p.id===id);if(i<0)return;
  h.rk.vote={by:i,v:{[id]:1},end:Date.now()+25000};h.rk.msg='';hostBroadcast();
}
function rkVote(id,k){
  const h=H;if(!h||!h.rk||!h.rk.vote||h.rk.vote.v[id]!==undefined)return;
  if(!h.players.some(p=>p.id===id))return;
  h.rk.vote.v[id]=k?1:0;
  if(h.players.every(p=>h.rk.vote.v[p.id]!==undefined))rkVoteEnd(1);else hostBroadcast();
}
function rkVoteEnd(force){
  const h=H,k=h.rk;if(!k||!k.vote)return;
  const total=h.players.length,y=Object.values(k.vote.v).filter(x=>x).length;
  if(!force&&Object.keys(k.vote.v).length<total)return hostBroadcast();
  k.vote=null;
  if(y>total/2){rkSwap();k.msg='الأغلبية وافقت، السؤال اتغير';return hostBroadcast();}
  k.msg='الاقتراح ماوافقش عليهش أغلبية';hostBroadcast();
}
function rkSwap(){
  const h=H,k=h.rk;const all=window.RANK_LISTS||[];const rcs=h.cfg.rcs||[];
  h.usedL=h.usedL||[];if(!h.usedL.includes(k.li))h.usedL.push(k.li);
  let seen=[];try{seen=JSON.parse(localStorage.getItem(RKSEEN)||'[]')}catch(e){}
  const inCat=l=>l.id!==k.li&&rkCatOk(l.id,rcs);
  let cand=all.filter(l=>inCat(l)&&!h.usedL.includes(l.id)&&!seen.includes(l.id));
  if(!cand.length)cand=all.filter(l=>inCat(l)&&!h.usedL.includes(l.id));
  if(!cand.length)cand=all.filter(l=>inCat(l)&&!h.usedL.slice(-3).includes(l.id));
  if(!cand.length)cand=all.filter(l=>inCat(l));
  if(!cand.length)cand=all.filter(l=>l.id!==k.li);
  const L=(cand.length?shuffle(cand):all)[0]||rkL();
  // changing the question starts a new game: everyone's score goes back to zero
  h.players.forEach(p=>{p.score=0;p.right=0});
  h.usedL=h.usedL||[];h.usedL.push(L.id);rkLast=L.id;
  try{const s2=JSON.parse(localStorage.getItem(RKSEEN)||'[]');s2.push(L.id);localStorage.setItem(RKSEEN,JSON.stringify(s2))}catch(e){}
  k.li=L.id;k.found=Array(L.items.length).fill(0);k.own=Array(L.items.length).fill(-1);k.turn=0;k.fail=0;k.hint='';k.hu=0;k.hinted=[];k.mk=0;k.mo=-1;
  h.r++;h.lim=h.cfg.rt||30;h.ends=Date.now()+h.lim*1000;
}
function rkHintReq(id){
  const h=H,k=h.rk;if(!h||h.ph!=='rk'||!k||k.over)return;
  if(k.fail<2*h.players.length)return;if(!h.players.some(p=>p.id===id))return;
  const L=rkL();const miss=[];L.items.forEach((al,i)=>{if(!k.found[i])miss.push(i)});if(!miss.length)return;
  const CL=(window.RANK_CLUES&&window.RANK_CLUES[L.id])||[];
  const fresh=miss.filter(i=>!k.hinted.includes(i)),withC=fresh.filter(i=>CL[i]);
  const pool=withC.length?withC:(fresh.length?fresh:miss);
  const p=pool[Math.floor(Math.random()*pool.length)];k.hinted.push(p);
  const wc=String(L.disp[p]).trim().split(/\s+/).length;
  k.hint=CL[p]||('اسمه '+(wc>1?mfLobbyNum(wc)+' كلمات':'كلمة واحدة'));k.hp=p+1;
  const HMS=8000;k.hu=Date.now()+HMS;if(h.ends)h.ends+=HMS;
  k.fail=0;hostBroadcast();
}
function rkSend(x,sk){
  if(!S||S.ph!=='rk'||!S.rk||S.rk.ov||myIndex()!==S.rk.tu||mine.sent===S.r)return;
  if(!sk&&!String(x).trim()){const el=document.getElementById('orans');if(el&&window.ddFieldError)return ddFieldError(el,'اكتب اسم عنصر الأول، أو دوس تخطي.');return;}
  mine.sent=S.r;if(room.host)rkAns(ME.id,S.r,x,sk?1:0);else NET.send({t:'ra',id:ME.id,r:S.r,x,sk:sk?1:0});
}
function rkSug(){
  const el=document.getElementById('orans'),bx=document.getElementById('orsg');if(!el||!bx||!S||!S.rk)return;
  const a=window.__rk.sug(S.rk.id,el.value,S.rk.f.filter((v,i)=>v&&S.rk.x[i]));
  bx.innerHTML=a.map(d=>`<button class="rsgb" data-o="rsug" data-t="${esc(d)}">${esc(d)}</button>`).join('');
}
let rkHT=0;
function hintPop(k){
  const rem=k.hu?k.hu-(Date.now()+off):0;if(!(rem>0)||k.ov)return '';
  const bulb='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/></svg>';
  return `<div class="hntp" role="status" aria-live="polite" style="position:fixed;inset:0;background:rgba(21,21,21,.62);display:flex;align-items:center;justify-content:center;padding:14px"><style>.hntp .hc{width:100%;max-width:330px;background:#fff;color:#151515;border:3px solid #151515;border-radius:16px;box-shadow:5px 5px 0 #151515;overflow:hidden;text-align:center}html.dk .hntp .hc{background:#25252d;color:#f1ede2;border-color:#f1ede2;box-shadow:5px 5px 0 #f1ede2}.hntp .hh{background:#ffd23f;color:#151515;display:flex;align-items:center;justify-content:center;gap:8px;font-weight:900;font-size:18px;padding:8px;border-bottom:3px solid #151515}.hntp .hn{display:inline-block;margin:12px 0 6px;background:#151515;color:#fff;border-radius:10px;padding:2px 12px;font-weight:800;font-size:14px}.hntp .ht{font-weight:900;font-size:21px;line-height:1.45;padding:4px 14px 14px}</style><div class="hc"><div class="hh">${bulb}<span>تلميح للكل</span></div>${k.hp?`<span class="hn">العنصر رقم ${k.hp|0}</span>`:''}<div class="ht">${esc(k.h)}</div></div></div>`;
}
const rkT=t=>String(t||'').replace(/^[\p{Extended_Pictographic}\uFE0F\u200D\s]+/u,'');
function rkFit(){
  try{
    document.querySelectorAll('.rkbd .rs span').forEach(sp=>{
      sp.style.fontSize='';
      let fs=parseFloat(getComputedStyle(sp).fontSize)||14,guard=0;
      while(sp.scrollWidth>sp.clientWidth&&fs>7.5&&guard++<40){fs-=0.5;sp.style.fontSize=fs+'px';}
    });
  }catch(e){}
}
function rkView(host,tv){
  const k=S.rk,my=myIndex(),meT=!tv&&k.tu===my,over=!!k.ov,n=k.n,nf=k.x.filter(Boolean).length;
  const pc=i=>RKC[i%RKC.length];
  const cards=S.pl.map((p,i)=>`<div class="rp ${i===k.tu&&!over?'on':''}" style="--tc:${pc(i)}"><span>${esc(p.n)}</span><b>${p.s}</b></div>`).join('');
  const cnt=S.pl.length;const cls=cnt>4?'many':'n'+cnt;
  const slots=k.f.map((f,i)=>{const ow=k.o&&k.o[i]>=0?k.o[i]:-1;const nm=f||'؟';const on=ow>=0&&S.pl[ow];
    return `<div class="rs ${k.x[i]?'f ow':''} ${over&&!k.x[i]?'miss':''} ${nm.length>9?'ln':''}" style="--tc:${on?pc(ow):'#1fa34a'}"><em>${i+1}</em><span class="${nm.length>12?'l3':nm.length>9?'l2':nm.length>6?'l1':''}">${esc(nm)}</span><b class="rsw">${on?esc(S.pl[ow].n):''}</b></div>`}).join('');
  const links=`<div class="rlk">${k.hb&&!over?'<button class="link" data-o="rh">تلميح</button>':''}<button class="link" data-o="rvq">غيّر السؤال</button>${meT?'<button class="link" data-o="rsk">تخطي</button>':''}</div>`;
  let foot='';
  if(over)foot=`${ddResult('good','خلصت القايمة')}${host?'<button class="btn big" data-o="rkfin">شوف النتيجة</button>':ddWait('مستني صاحب الغرفة...')}`;
  else if(k.v)foot=`<div class="rvcard"><b>${esc(k.v.by)} عايز يغيّر السؤال</b><span>${k.v.y} من ${cnt} موافقين، ولازم أكتر من النص</span>${mine.vv?'<span>صوتك اتسجل، مستنيين الباقي</span>':'<div class="rvb"><button class="btn" data-o="rvy" data-v="1">موافق ✓</button><button class="btn ghost" data-o="rvy" data-v="0">لا ✗</button></div>'}</div>`;
  else if(meT)foot=`${k.h?`<div class="rhint">${esc(k.h)}</div>`:''}<div class="rmsg"${k.mo>=0?` style="background:${pc(k.mo)};color:#fff"`:''}>${esc(k.m||'دورك!')}</div><div class="rin"><input class="mdin" id="orans" autocomplete="off" placeholder="اكتب اسم عنصر" aria-label="اسم العنصر"><button class="btn" data-o="rans">تمام</button></div><div class="rsg" id="orsg"></div>${links}`;
  else foot=`${k.h?`<div class="rhint">${esc(k.h)}</div>`:''}<div class="rmsg"${k.mo>=0?` style="background:${pc(k.mo)};color:#fff"`:''}>${esc(k.m||'')}</div>${ddWait('دور '+esc(S.pl[k.tu].n)+'...')}${links}`;
  shell(`${ddGameHead('rk','رتّب العناصر بالدور','اتوجد',nf+'/'+n)}<div class="art-board tight rkbd">${over?'':ddTimerBar()}<div class="rsb ${cls}">${cards}</div><div class="rhd"><div class="rt">${esc(rkT(k.t))}</div><div class="rc"><span class="rbar" aria-hidden="true"><i style="transform:scaleX(${n?nf/n:0})"></i></span><b>${nf}/${n}</b></div></div><div class="rgrid ${n>12?'dense':n>8?'mid':''}">${slots}</div>${foot}${hintPop(k)}</div>`);
  if(k.hu&&k.hu>Date.now()+off){clearTimeout(rkHT);rkHT=setTimeout(()=>{try{view()}catch(e){}},k.hu-(Date.now()+off)+80);}
  if(!over&&typeof turnWatch==='function')turnWatch(k.tu);
  rkFit();
  const on=document.querySelector('.rsb .rp.on');if(on&&cnt>4&&on.scrollIntoView)try{on.scrollIntoView({inline:'center',block:'nearest'})}catch(e){}
}
// ---------- أتوبيس كومبليت ----------
const AB_CATS=[['boy','اسم ولد'],['girl','اسم بنت'],['thing','جماد'],['plant','نبات'],['food','أكلة'],['animal','حيوان'],['place','دولة'],['job','وظيفة']];
const AB_LET=[...'ابتثجحخدذرزسشصعغفقكلمنهوي'].filter(c=>'ءذضظث'.indexOf(c)<0);
const AB_ROUNDS=5,AB_CAP=90000;
function abN(t){
  let x=String(t||'').toLowerCase().trim();
  x=x.replace(/[\u064B-\u0652\u0640]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/[^\p{L}\p{N}]/gu,'');
  if(x.length>2&&x.startsWith('ال'))x=x.slice(2);
  return x;
}
function abStart(){
  const h=H;h.players=h.players.filter(p=>!p.bot);
  if(h.players.length<2)return;
  h.players.forEach(p=>{p.score=0;p.right=0});
  h.ab={rd:-1,step:'play',letter:'',ans:{},by:-1,cap:0,res:null};
  h.ph='ab';abRound();
}
function abRound(){
  const h=H,k=h.ab;if(!k)return;
  k.rd++;
  if(k.rd>=AB_ROUNDS){k.step='end';h.ph='fin';h.ends=0;k.cap=0;return hostBroadcast();}
  let L=AB_LET[Math.floor(Math.random()*AB_LET.length)];
  for(let i=0;i<10&&L===k.letter;i++)L=AB_LET[Math.floor(Math.random()*AB_LET.length)];
  k.letter=L;k.step='play';k.ans={};k.by=-1;k.res=null;k.cap=Date.now()+AB_CAP;
  h.ends=k.cap;hostBroadcast();
}
function abAns(id,key,val){
  const h=H,k=h.ab;if(!h||h.ph!=='ab'||!k||k.step!=='play')return;
  if(k.cap&&Date.now()>k.cap+800)return;
  if(!h.players.some(p=>p.id===id))return;
  if(!AB_CATS.some(c=>c[0]===key))return;
  k.ans[id]=k.ans[id]||{};
  k.ans[id][key]=String(val||'').slice(0,28);
}
function abGroups(){
  const h=H,k=h.ab,groups={};
  const first=abN(k.letter).slice(0,1);
  AB_CATS.forEach(([key])=>{
    const m={};
    h.players.forEach(p=>{
      const raw=((k.ans[p.id]||{})[key]||'').trim();
      const n=abN(raw);
      if(!n)return;
      (m[n]=m[n]||[]).push(p.id);
    });
    groups[key]={m,first};
  });
  return {groups,pts:{}};
}
function abScore(){
  const h=H,k=h.ab,groups={},pts={};
  h.players.forEach(p=>{pts[p.id]=0});
  AB_CATS.forEach(([key])=>{
    const m={};
    h.players.forEach(p=>{
      const n=abN((k.ans[p.id]||{})[key]||'');
      if(!n)return;
      const st=((k.mark||{})[key]||{})[n];
      if(st!==5&&st!==10)return;
      (m[n]=m[n]||[]).push(p.id);
    });
    Object.keys(m).forEach(n=>{
      const ids=m[n],v=((k.mark[key]||{})[n]===10)?10:5;
      ids.forEach(id=>{pts[id]+=v});
    });
    groups[key]=m;
  });
  return {groups,pts};
}
function abApply(){
  const h=H,k=h.ab;if(!k||!k.res)return;
  h.players.forEach(p=>{p.score=(k.base&&k.base[p.id]!==undefined?k.base[p.id]:0)+((k.pts||{})[p.id]||0)});
}
function abStop(byIdx){
  const h=H,k=h.ab;if(!h||h.ph!=='ab'||!k||k.step!=='play')return;
  k.base={};h.players.forEach(p=>{k.base[p.id]=p.score|0});
  k.mark={};k.pts={};k.res=abGroups();k.step='res';k.by=byIdx|0;k.cap=0;h.ends=0;
  abApply();hostBroadcast();
}
function abMark(key,norm,val){
  const h=H,k=h.ab;if(!h||!k||k.step!=='res')return;
  if(!AB_CATS.some(c=>c[0]===key))return;
  k.mark=k.mark||{};k.mark[key]=k.mark[key]||{};
  const raw=+val,v=(raw===0||raw===5||raw===10)?raw:0;
  if(k.mark[key][norm]===v)delete k.mark[key][norm];else k.mark[key][norm]=v;
  k.res=abGroups();k.pts=abScore().pts;abApply();hostBroadcast();
}
function abCountText(k){
  const n=k.sent|0;
  return n?' · '+mfLobbyNum(n)+'/'+mfLobbyNum((S&&S.pl?S.pl.length:0))+' كتبوا':'';
}
let abTk=null;
function abClockOnce(el){
  const k=S&&S.ab;
  if(!k){if(abTk){clearInterval(abTk);abTk=null;}return;}
  const left=Math.max(0,Math.round(((k.cap||0)-(Date.now()+off))/1000));
  const txt=Math.floor(left/60)+':'+String(left%60).padStart(2,'0');
  if(el.textContent!==txt)el.textContent=txt;
}
function abClock(el){
  abClockOnce(el);
  if(abTk)clearInterval(abTk);
  abTk=setInterval(()=>{
    const e=document.getElementById('abt');
    if(!e){clearInterval(abTk);abTk=null;return;}
    abClockOnce(e);
  },500);
}
function abView(host,tv){
  const k=S.ab||{rd:0,st:'play',l:'',res:null},my=myIndex();
  if(ABME.rd!==(k.rd|0))ABME={rd:k.rd|0,v:{}};
  // The play card stays in the DOM while it is on screen: the heartbeat re-renders every few
  // seconds and swapping the inputs under a finger closes the phone keyboard mid-word. Only the
  // clock and the "n/m كتبوا" count change during play, so they are patched in place.
  const sig=[k.st,k.rd|0,k.l,host?1:0,S.pl.length].join('|');
  const clk=document.getElementById('abt');
  if(k.st==='play'&&clk&&clk.dataset.sig===sig&&document.getElementById('ab_'+AB_CATS[0][0])){
    abClock(clk);
    const c=document.getElementById('abs');
    if(c){const txt=abCountText(k);if(c.textContent!==txt)c.textContent=txt;}
    return;
  }
  const cats=AB_CATS;
  const pc=i=>RKC[i%RKC.length];
  const pills=S.pl.map((p,i)=>`<div class="ldp ${k.st==='play'&&k.by<0?'':''}" style="--tc:${pc(i)}"><span>${esc(p.n)}</span><b>${(p.s|0)}</b></div>`).join('');
  const left=Math.max(0,Math.round(((k.cap||0)-(Date.now()+off))/1000));
  const head=`<div class="ldpills">${S.pl.length===2?S.pl.map((p,i)=>`<div class="ldp"><span>${esc(p.n)}</span><b>${(p.s|0)}</b></div>`).join('<span class="dd-vs">VS</span>'):pills}</div>`;
  let body='';
  if(k.st==='play'){
    const stk={girl:'GG!',plant:'قرّيب!',thing:'100% EGY',animal:'يلا!'};
    const rows=cats.map(([key,lab])=>`<div class="abrow">${stk[key]?'<span class="dd-sticker">'+stk[key]+'</span>':''}<span class="ablab">${(window.ddCatIcon&&ddCatIcon(key))||''}${lab}</span><input class="mdin abin" id="ab_${key}" data-abk="${key}" autocomplete="off" aria-label="${lab} بحرف ${esc(k.l)}" value="${esc((ABME.v||{})[key]||'')}" placeholder="اكتب هنا..."></div>`).join('');
    body=`<div class="ldcard abcard">
      <div class="abtop"><span class="ablt">الحرف</span><span class="abbig">${esc(k.l)}</span><span class="abrd">الجولة ${mfLobbyNum((k.rd|0)+1)} من ${mfLobbyNum(AB_ROUNDS)} · <b id="abt" data-sig="${esc(sig)}">${Math.floor(left/60)}:${String(left%60).padStart(2,'0')}</b><span id="abs">${abCountText(k)}</span></span></div>
      <div class="abrows">${rows}</div>
      <p class="dd-field-hint ab-live-hint" id="ab-live-hint" role="alert"></p>
      <button class="dd-ticket abb" data-o="abgo"><span class="dd-ticket-stub">${(window.ddEmblem&&ddEmblem('ab','dd-ticket-bus'))||''}</span><span>أتوبيس كومبليت!</span></button>
      ${host?`<button class="btn ghost abb abhold dd-stop" data-o="abstop">وقّف واعرض الإجابات</button>`:''}
    </div>`;
  }else if(k.st==='res'){
    const res=k.res||{groups:{}};
    const mk=k.mk||{};
    const lines=cats.map(([key,lab])=>{
      const g=res.groups[key]||{m:{},first:abN(k.l).slice(0,1)};
      const m=g.m||{},first=g.first||'';
      const names=Object.keys(m);
      const inner=names.length?names.map(n=>{
        const ids=m[n];
        const who=ids.map(id=>{const p=S.pl.find(x=>x.i===id);return p?p.n:''}).filter(Boolean).join(' · ');
        const st=(mk[key]||{})[n];
        const bad=first&&n.slice(0,1)!==first;
        const pts=(st===5||st===10)?('+'+st):(st===0?'0':'—');
        const cls=(st===5||st===10)?(st===10?'p10':'p5'):(st===0?'p0':'pwait');
        const mkB=(y,lab,cls2,aria)=>`<button class="abmkb ${cls2}${st===y?' on':''}" data-o="abmk" data-k="${key}" data-v="${esc(n)}" data-y="${y}" aria-pressed="${st===y}" aria-label="${aria} لإجابة ${esc(n)}">${lab}</button>`;
        return `<div class="abans${st===0?' rej':''}">
          <b>${esc(n)}</b>${bad?'<span class="abwarn" title="مش بادئة بالحرف">!</span>':''}
          <span class="pts ${cls}">${pts}</span><small>${esc(who)}</small>
          ${host?`<span class="abmk">${mkB(5,'5','ok','خمسة')}${mkB(10,'10','ok','عشرة')}${mkB(0,'✕','no','غلط')}</span>`:''}
        </div>`;
      }).join(''):'<div class="abans"><b class="dim">محدش كتب</b><span class="pts p0">0</span></div>';
      return `<div class="abline"><div class="abh">${lab}</div>${inner}</div>`;
    }).join('');
    const tot=S.pl.map(p=>`<div class="ldp" style="--tc:${pc(S.pl.indexOf(p))}"><span>${esc(p.n)}</span><b>${(p.s|0)}</b></div>`).join('');
    body=`<div class="ldcard abcard"><div class="abtop"><span class="ablt">الحرف</span><span class="abbig">${esc(k.l)}</span><span class="abrd">${k.by>=0?'وقّفها '+esc((S.pl[k.by]||{}).n||''):'خلص الوقت'}</span></div>
      ${host?'<div class="abhint">علّم كل إجابة: 5 ولا 10، و✕ تتصفّر. اللي مش متعلّم مش بيتحسب.</div>':''}
      <div class="abscore">${lines}</div><div class="ldpills abtot">${tot}</div>
      ${host?`<button class="btn big abb" data-o="abnext">${(k.rd|0)+1>=AB_ROUNDS?'النتيجة':'الجولة الجاية'}</button>`:ddWait('مستنيين صاحب الغرفة يعلّم الإجابات...')}</div>`;
  }
  shell(`<style>
    .abcard{display:flex;flex-direction:column;gap:8px;padding:10px}
    .abtop{display:flex;align-items:center;gap:9px;border-radius:14px;padding:6px 10px;box-shadow:0 0 0 1.5px rgba(11,20,5,.12)}
    .ablt{font-size:12px;font-weight:800;color:var(--drb-mut)}
    .abbig{width:46px;height:46px;border-radius:14px;background:var(--drb-ink,#0B1405);color:var(--drb-accent,#A6F03B);display:grid;place-items:center;font-size:26px;font-weight:900;line-height:1}
    .abrd{margin-inline-start:auto;font-weight:900;font-size:12.5px;color:var(--drb-mut);font-variant-numeric:tabular-nums}
    .abrows{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
    .abrow{border-radius:11px;padding:3px 9px;box-shadow:0 0 0 1.5px rgba(11,20,5,.12)}
    .ablab{width:62px;flex:0 0 auto;font-weight:900;font-size:12px;line-height:1.15;color:var(--drb-ink,#0B1405)}
    .lg .abcard .abin{padding:6px 8px;font-size:14.5px;border-width:1.5px;border-radius:10px}
    html.art .lg .abcard .btn.abb{min-height:42px!important;height:42px;font-size:15px;margin-top:0;display:flex;align-items:center;justify-content:center;line-height:1.15;padding:0 10px}
    html.art .lg .abcard .btn.abb.abhold{min-height:34px!important;height:34px;font-size:12.5px;padding:0 10px}
    .abin{flex:1;border:0;background:transparent;font:inherit;font-weight:800;font-size:15px;color:var(--drb-ink,#0B1405);min-width:0}
    .abin:focus{outline:none}
    .abplant{align-self:flex-start;font-size:12px}
    .abb{margin-top:2px}
    .abscore{display:flex;flex-direction:column;gap:7px;overflow:auto;max-height:38vh}
    .abline{border-radius:13px;padding:7px 10px;box-shadow:0 0 0 1.5px rgba(11,20,5,.12)}
    .abh{font-weight:900;font-size:12px;color:var(--drb-mut);margin-bottom:3px}
    .abans{display:flex;align-items:center;gap:6px;font-weight:900;font-size:13.5px}
    .abans small{margin-inline-start:auto;font-size:11px;font-weight:800;color:var(--drb-mut)}
    .pts{border-radius:999px;padding:1px 8px;font-size:11.5px;font-weight:900}
    .p10{background:#A6F03B;color:#0B1405}.p5{background:#FFD23F;color:#0B1405}.p0{background:#E4EFD5;color:#5D6B4E}
    .dim{color:var(--drb-mut)}
    .abans.rej b{text-decoration:line-through;color:var(--drb-mut)}
    .pwait{background:#EDF3E3;color:#6B7A5C}
    .abwarn{width:16px;height:16px;border-radius:50%;background:#FFD23F;color:#0B1405;font-size:11px;font-weight:900;display:grid;place-items:center}
    .abmk{margin-inline-start:6px;display:flex;gap:4px}
    .abmkb{width:26px;height:26px;border-radius:9px;border:0;font-weight:900;font-size:12px;line-height:1;display:grid;place-items:center;background:#EDF3E3;color:#5D6B4E}
    .abmkb.ok.on{background:#A6F03B;color:#0B1405}
    .abmkb.no.on{background:#F3C9C0;color:#8C2B1B}
    .abhint{font-size:11.5px;font-weight:800;color:var(--drb-mut);text-align:center}
    .abtot{margin:0}
    html.art .lg .abcard .btn.ghost.abhold{background:#1A2B11!important;color:#EAFED6!important;opacity:1!important;font-weight:900;font-size:14px}
  </style><div class="art-board tight">${head}${body}</div>`);
  if(k.st==='play'){
    document.querySelectorAll('.abin').forEach(el=>{el.addEventListener('input',()=>abSend(el))});
    const clkEl=document.getElementById('abt');if(clkEl)abClock(clkEl);
    const ae=document.activeElement;
    if(ae&&ae.id&&ae.id.indexOf('ab_')===0){try{const el=document.getElementById(ae.id);if(el){el.focus();const n=el.value.length;el.setSelectionRange(n,n)}}catch(e){}}
  }
}
const abT={};
let ABME={rd:-1,v:{}};
function abSend(el){
  if(!el||!el.dataset)return;
  if(!S||S.mode!=='ab'||!S.ab||S.ab.st!=='play')return;
  const key=el.dataset.abk,v=el.value;
  if(ABME.rd!==(S.ab.rd|0))ABME={rd:S.ab.rd|0,v:{}};
  ABME.v[key]=v;
  try{const L=abN(S.ab.l).slice(0,1),nv=abN(v),bad=!!nv&&!!L&&nv.slice(0,1)!==L;
    el.classList.toggle('dd-invalid',bad);el.setAttribute('aria-invalid',bad?'true':'false');
    const hint=document.getElementById('ab-live-hint');
    if(hint)hint.textContent=bad?'خلي بالك: في إجابة مش بادئة بحرف '+S.ab.l+' — صاحب الغرفة ممكن يصفّرها.':'';}catch(e){}
  clearTimeout(abT[key]);
  abT[key]=setTimeout(()=>{
    delete abT[key];
    if(room&&room.host)abAns(ME.id,key,v);
    else NET.send({t:'aba',id:ME.id,k:key,v});
  },400);
}
// Stop the round from my own screen: flush anything still waiting on the debounce, then stop.
function abStopMine(){
  if(!S||S.ph!=='ab'||!S.ab||S.ab.st!=='play')return;
  const filled=AB_CATS.filter(([key])=>String((ABME.v||{})[key]||'').trim()).length;
  if(!filled){const first=document.querySelector('.abin');
    if(first&&window.ddFieldError)return ddFieldError(first,'اكتب إجابة واحدة على الأقل قبل ما تصيح أتوبيس كومبليت!');
    if(window.ddToast)ddToast('اكتب إجابة واحدة على الأقل قبل ما تصيح أتوبيس كومبليت!');return;}
  if(filled<AB_CATS.length&&window.ddToast)ddToast('لسه في '+(AB_CATS.length-filled)+' خانات فاضية — هتقف الجولة على كده.','info');
  Object.keys(abT).forEach(k=>clearTimeout(abT[k]));
  Object.keys(abT).forEach(k=>delete abT[k]);
  const ans=Object.assign({},ABME.v||{});
  if(room&&room.host){Object.keys(ans).forEach(k=>abAns(ME.id,k,ans[k]));abStop(myIndex());}
  else NET.send({t:'abx',id:ME.id,ans});
}
// ---------- imposter mode ----------
function impSendWords(){const h=H;if(!h.iw)return;h.players.forEach(p=>{const w=p.id===h.iw.imp?null:h.iw.word;if(p.id===ME.id)IW={r:h.r,th:h.iw.theme,w};else NET.send({t:'iw',to:p.id,r:h.r,th:h.iw.theme,w});});}
function impStart(){
  const h=H;h.rounds=Math.min(8,Math.max(3,Math.round(h.cfg.n/3)));h.r=-1;h.usedW=[];
  h.players.forEach(p=>{p.score=0;p.right=0});hpReset();impNext();
}
function impNext(){
  const h=H;h.r++;
  if(h.r>=h.rounds){h.ph='fin';h.ends=0;h.iw=null;return hostBroadcast();}
  const T=window.IMPW||[];const pool=[];T.forEach(t=>t.w.forEach(w=>{if(!h.usedW.includes(w))pool.push({theme:t.n,word:w})}));
  const pick=shuffle(pool)[0]||{theme:T[0].n,word:T[0].w[0]};h.usedW.push(pick.word);
  h.iw={theme:pick.theme,word:pick.word,imp:shuffle(h.players)[0].id};h.iv={};h.gain=h.players.map(()=>0);
  h.ph='id';h.lim=90;h.ends=Date.now()+h.lim*1000;hostBroadcast();
}
function impVoteStart(){const h=H;h.ph='iv';h.lim=40;h.ends=Date.now()+h.lim*1000;hostBroadcast();}
function impVote(id,r,k){
  const h=H;if(!h||h.ph!=='iv'||r!==h.r||h.iv[id]!==undefined)return;
  if(h.ends&&Date.now()>h.ends+800)return;
  const me=h.players.findIndex(p=>p.id===id);if(me<0||k<0||k>=h.players.length||k===me)return;
  h.iv[id]=k;if(h.players.every(p=>h.iv[p.id]!==undefined))impReveal();else hostBroadcast();
}
function impReveal(){
  const h=H;if(h.ph!=='iv')return;
  const imp=h.players.findIndex(p=>p.id===h.iw.imp);const cnt=h.players.map(()=>0);
  h.players.forEach(p=>{const k=h.iv[p.id];if(k!==undefined)cnt[k]++;});
  const top=Math.max(...cnt);const caught=cnt[imp]===top&&top>0&&cnt.filter(c=>c===top).length===1;
  h.gain=h.players.map(()=>0);
  if(caught)h.players.forEach((p,i)=>{if(h.iv[p.id]===imp){h.gain[i]=2;}});else h.gain[imp]=3;
  h.players.forEach((p,i)=>p.score+=h.gain[i]);h.caught=caught;
  h.ph='ir';h.lim=9;h.ends=Date.now()+h.lim*1000;hostBroadcast();
}


// ---------- actions from my own screen ----------
function myIndex(){return S?S.pl.findIndex(p=>p.i===ME.id):-1;}
function doAnswer(k){if(mine.k!==undefined)return;mine.k=k;if(room.host)hostAns(ME.id,S.r,k);else NET.send({t:'ans',id:ME.id,r:S.r,k});view();}
function doHelp(k){if(!S||S.ph!=='q'||mine.k!==undefined)return;const i=myIndex();if(i<0||!((S.pl[i].h||0)&({f:1,s:2,x:4}[k])))return;if(mine.used&&mine.used[k])return;mine.used=Object.assign(mine.used||{},{[k]:1});if(k==='x')mine.x=true;if(k==='s')mine.k=-1;if(room.host)hostHelp(ME.id,S.r,k);else NET.send({t:'hp',id:ME.id,r:S.r,k});view();}
function doIdk(){if(!S||S.ph!=='q'||mine.k!==undefined)return;mine.k=-1;if(room.host)hostHelp(ME.id,S.r,'k');else NET.send({t:'hp',id:ME.id,r:S.r,k:'k'});view();}
function doFake(){const el=document.getElementById('ofake');const x=el?el.value.trim():'';
  if(!x){if(el&&window.ddFieldError)return ddFieldError(el,'اكتب إجابة مزيفة الأول.');return;}mine.fk=x;mine.rej=false;if(room.host)hostFake(ME.id,S.r,x);else NET.send({t:'fk',id:ME.id,r:S.r,x});view();}
function doVote(k){if(mine.k!==undefined)return;mine.k=k;if(room.host)hostVote(ME.id,S.r,k);else NET.send({t:'vt',id:ME.id,r:S.r,k});view();}

// ---------- كذّاب الزهر (liar's dice): each phone holds its own secret dice ----------
const LDF=5,LDMAX=8;
const LDCNT={1:'واحدة',2:'اتنين',3:'تلات',4:'أربع',5:'خمس',6:'ست',7:'سبع',8:'تمان',9:'تسع',10:'عشر'};
const LDPL={1:'واحات',2:'اتنينات',3:'تلاتات',4:'ربعات',5:'خمسات',6:'ستات'};
const LDFN={1:'واحدة',2:'اتنين',3:'تلاتة',4:'أربعة',5:'خمسة',6:'ستة'};
const LDPIPS={1:[[2,2]],2:[[1,1],[3,3]],3:[[1,1],[2,2],[3,3]],4:[[1,1],[1,3],[3,1],[3,3]],5:[[1,1],[1,3],[2,2],[3,1],[3,3]],6:[[1,1],[1,3],[2,1],[2,3],[3,1],[3,3]]};
let LD={r:-1,d:[]},LDSEL={sig:'',n:1,f:2};
function ldCss(){
  if(document.getElementById('ldcss'))return;const s=document.createElement('style');s.id='ldcss';
  s.textContent=[
   '.lg .ldpills{display:flex;gap:5px;overflow-x:auto;padding:0 44px 2px 0;margin:2px 0 6px;scrollbar-width:none}',
   '.lg .ldpills::-webkit-scrollbar{display:none}',
   '.lg .ldp{flex:0 0 auto;min-width:54px;background:var(--tc);color:#fff;border-radius:12px;padding:4px 7px;text-align:center;opacity:.5;font-size:12px;line-height:1.15;font-weight:800}',
   '.lg .ldp.on{opacity:1;box-shadow:0 0 0 2.5px #ffd23f}',
   '.lg .ldp.out{opacity:.26}',
   '.lg .ldp b{display:block;font-size:17px;line-height:1.1}',
   '.lg .ldp span{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:76px}',
   '.lg .ldcard{background:var(--card2);border:2.5px solid var(--y2);border-radius:14px;padding:7px 9px;margin:0 0 6px}',
   '.lg .ldlast{font-size:13px;text-align:center;color:var(--mut);margin-bottom:5px;font-weight:700}',
   '.lg .ldlast b{color:var(--tx);font-size:16px}',
   '.lg .ldrow{display:flex;align-items:center;gap:6px;justify-content:center;margin:4px 0}',
   '.lg .ldrow .stp{display:flex;align-items:center;gap:8px;background:var(--card3);border-radius:12px;padding:3px 8px}',
   '.lg .ldrow .stp button{width:30px;height:30px;border-radius:9px;border:2px solid var(--line);background:var(--card2);color:var(--tx);font:900 18px/1 inherit;padding:0}',
   '.lg .ldrow .stp button:disabled{opacity:.3}',
   '.lg .ldrow .stp b{font-size:22px;min-width:26px;text-align:center}',
   '.lg .ldrow .lb2{font-size:12px;color:var(--mut);font-weight:800}',
   '.lg .ldfaces{display:flex;gap:5px;justify-content:center;margin:5px 0}',
   '.lg .ldf{border:2.5px solid #151515;background:transparent;border-radius:10px;padding:2px;display:flex;align-items:center;justify-content:center}',
   '.lg .ldf.on{background:#ffd23f;box-shadow:2px 2px 0 #151515}',
   '.lg .ldf:disabled{opacity:.22}',
   '.lg .ldbtns{display:flex;gap:6px;margin-top:5px}',
   '.lg .ldbtns .btn{flex:1;min-height:0;padding:10px 6px;font-size:15px}',
   '.lg .ldbtns .btn.ch{background:#151515;color:#fff;border:2.5px solid #151515;box-shadow:2px 2px 0 #e8402c}html.dk .lg .ldbtns .btn.ch{background:#f1ede2;color:#151515;box-shadow:2px 2px 0 #e8402c}',
   '.lg .ldmine{background:var(--card2);border-radius:12px;padding:5px 8px;margin:6px 0 0;text-align:center}',
   '.lg .ldmine .cap{font-size:12px;color:var(--mut);font-weight:800;margin-bottom:3px}',
   '.lg .ldmine .dd{display:flex;gap:5px;justify-content:center;align-items:center;min-height:34px}',
   '.lg .ldie{width:34px;height:34px;border-radius:8px;background:#fff;border:2.5px solid #151515;box-shadow:2px 2px 0 #151515;display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(3,1fr);padding:4px;box-sizing:border-box}',
   'html.dk .lg .ldie{background:#f1ede2;border-color:#0d0d10;box-shadow:2px 2px 0 #0d0d10}',
   '.lg .ldie i{width:6px;height:6px;border-radius:50%;background:#151515;align-self:center;justify-self:center}',
   '.lg .ldie.sm{width:26px;height:26px;padding:3px;border-width:2px;box-shadow:1px 1px 0 #151515}',
   '.lg .ldie.sm i{width:4.5px;height:4.5px}',
   '.lg .ldie.hot{background:#ffd23f}',
   '.lg .ldrev .rr{display:flex;align-items:center;gap:6px;padding:3px 4px;border-top:1.5px dashed rgba(128,128,128,.35);font-size:13px;font-weight:800}',
   '.lg .ldrev .rr:first-child{border-top:0}',
   '.lg .ldrev .rr .nm{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
   '.lg .ldrev .rr .dd{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}',
   '.lg .ldrev .rr.lose{background:rgba(232,64,44,.16);border-radius:8px}',
   '.lg .ldsum{text-align:center;font-size:13px;font-weight:800;margin:5px 0}',
   '.lg .ldsum b{font-size:19px}',
   '@media (max-height:620px){.lg .ldie{width:29px;height:29px;padding:3px}.lg .ldie i{width:5px;height:5px}.lg .ldcard{padding:5px 7px}.lg .ldlast{font-size:12px;margin-bottom:3px}.lg .ldmine .dd{min-height:29px}}'
  ].join('\n');
  document.head.appendChild(s);
}
function ldDie(n,cls){return `<div class="ldie ${cls||''}">${(LDPIPS[n]||[]).map(p=>`<i style="grid-area:${p[0]}/${p[1]}"></i>`).join('')}</div>`;}
function ldTxt(n,f){if(n===0)return 'ولا حاجة';if(n===1)return 'واحدة '+(LDFN[f]||'');return (LDCNT[n|0]||(n|0))+' '+(LDPL[f]||LDFN[f]||'');}
function ldTotal(){const h=H;return h.players.reduce((a,p)=>a+(p.dl|0),0);}
function ldNextSeat(from){const h=H,n=h.players.length;for(let k=1;k<=n;k++){const i=(from+k)%n;if((h.players[i].dl|0)>0)return i;}return from;}
function ldSendDice(){
  const h=H,k=h.ld;if(!k)return;
  h.players.forEach(p=>{const d=k.dice[p.id];if(!d)return;
    if(p.id===ME.id)LD={r:h.r,d:d.slice()};
    else if(!p.bot&&NET)NET.send({t:'ld',to:p.id,r:h.r,d:d.slice()});});
}
function ldResend(id){
  const h=H,k=h.ld;if(!h||!k||h.ph!=='ld')return;const p=h.players.find(x=>x.id===id);if(!p)return;
  const d=k.dice[id];if(!d)return;
  if(id===ME.id)LD={r:h.r,d:d.slice()};else NET.send({t:'ld',to:id,r:h.r,d:d.slice()});
}
function ldStart(){
  const h=H;if(!h)return;
  const per=(h.cfg&&h.cfg.ld===3)?3:5;h.players.forEach(p=>{p.dl=per;p.score=per;p.right=0;});
  h.ld={dice:{},turn:0,starter:0,bid:null,rev:null};h.r=0;h.ph='ld';
  ldNewRound(0);
}
function ldNewRound(starter){
  const h=H,k=h.ld;if(!k)return;
  h.r++;k.dice={};k.bid=null;k.rev=null;
  h.players.forEach(p=>{if((p.dl|0)>0)k.dice[p.id]=Array.from({length:p.dl|0},()=>1+Math.floor(Math.random()*6));});
  let st=starter|0;
  if(!(h.players[st]&&(h.players[st].dl|0)>0))st=ldNextSeat(st);
  k.turn=st;k.starter=st;
  h.ph='ld';h.lim=h.cfg.lt||30;h.ends=Date.now()+h.lim*1000;
  ldSendDice();hostBroadcast();
}
function ldBid(id,r,n,f){
  const h=H,k=h.ld;if(!h||h.ph!=='ld'||!k||r!==h.r)return;
  if(h.ends&&Date.now()>h.ends+800)return;
  const i=h.players.findIndex(p=>p.id===id);if(i<0||i!==k.turn)return;
  const tot=ldTotal();n=n|0;f=f|0;
  const jk=h.cfg.joker!==false;if(!(n>=1&&n<=tot)||!(f>=(jk?2:1)&&f<=6))return;
  if(k.bid){const b=k.bid;if(!(n>b.n||(n===b.n&&f>b.f)))return;}
  k.bid={n,f,by:i};k.turn=ldNextSeat(i);
  h.lim=h.cfg.lt||30;h.ends=Date.now()+h.lim*1000;hostBroadcast();
}
function ldChallenge(id,r){
  const h=H,k=h.ld;if(!h||h.ph!=='ld'||!k||r!==h.r||!k.bid)return;
  if(h.ends&&Date.now()>h.ends+800)return;
  const i=h.players.findIndex(p=>p.id===id);if(i<0||i!==k.turn)return;
  const b=k.bid;let actual=0;
  const jk=h.cfg.joker!==false;h.players.forEach(p=>{(k.dice[p.id]||[]).forEach(v=>{if(v===b.f||(jk&&v===1))actual++;});});
  const good=actual>=b.n,loserI=good?i:b.by,loser=h.players[loserI];
  if(loser){loser.dl=Math.max(0,(loser.dl|0)-1);loser.score=loser.dl;}
  k.rev={face:b.f,need:b.n,actual,good:good?1:0,loser:loserI,bidder:b.by,challenger:i,dice:h.players.map(p=>k.dice[p.id]||null)};
  k.bid=null;
  h.ph='lr';h.lim=14;h.ends=Date.now()+h.lim*1000;hostBroadcast();
}
function ldNextRound(){
  const h=H,k=h.ld;if(!h||h.ph!=='lr'||!k||!k.rev)return;
  const alive=h.players.filter(p=>(p.dl|0)>0);
  if(alive.length<=1){h.ph='fin';h.ends=0;h.lim=0;h.players.forEach(p=>p.score=p.dl|0);return hostBroadcast();}
  ldNewRound(k.rev.loser);
}
function ldDefault(tot){const b=S.ld.b;if(!b)return{n:1,f:2};if(b.f>=6)return{n:Math.min(tot,b.n+1),f:2};return{n:b.n,f:b.f+1};}
function ldSel(def,tot){
  const b=S.ld.b,sig=S.r+'|'+S.ld.t+'|'+(b?b.n+'/'+b.f:'-');
  if(LDSEL.sig!==sig)LDSEL={sig,n:def.n,f:def.f};
  const minN=b?b.n:1;
  if(LDSEL.n<minN)LDSEL.n=minN;
  if(LDSEL.n>tot)LDSEL.n=tot;
  if(b&&LDSEL.n===b.n&&LDSEL.f<=b.f)LDSEL.f=Math.min(6,b.f+1);
  return LDSEL;
}
function ldSync(){
  if(!S||S.mode!=='ld'||S.ph!=='ld'||!S.ld)return;
  const k=S.ld,b=k.b,tot=(k.d||[]).reduce((a,x)=>a+x,0);
  const cn=document.getElementById('ldcn');if(!cn)return;
  const sel=ldSel(ldDefault(tot),tot),minN=b?b.n:1;
  if(String(sel.n)!==cn.textContent)cn.textContent=mfLobbyNum(sel.n);
  const m=document.getElementById('ldm'),p=document.getElementById('ldp');
  if(m)m.disabled=!(sel.n>minN);
  if(p)p.disabled=!(sel.n<tot);
  (S.jk===false?[1,2,3,4,5,6]:[2,3,4,5,6]).forEach(f=>{const el=document.getElementById('ldf'+f);if(!el)return;
    const ok=!b||sel.n>b.n||f>b.f;el.disabled=!ok;el.classList.toggle('on',sel.f===f);el.setAttribute('aria-pressed',sel.f===f?'true':'false');});
  const bb=document.getElementById('ldb');
  if(bb){bb.disabled=!!(b&&b.n>=tot&&b.f>=6);bb.textContent='زايدة '+ldTxt(sel.n,sel.f);}
}
function ldBidSend(n,f){if(!S||S.mode!=='ld'||S.ph!=='ld'||!S.ld||myIndex()!==S.ld.t)return;if(room.host)ldBid(ME.id,S.r,n,f);else NET.send({t:'lb',id:ME.id,r:S.r,n:n,f:f});}
function ldChalSend(){if(!S||S.mode!=='ld'||S.ph!=='ld'||!S.ld||!S.ld.b||myIndex()!==S.ld.t)return;if(room.host)ldChallenge(ME.id,S.r);else NET.send({t:'lc',id:ME.id,r:S.r});}
function ldDiceAsk(){
  if(!S||!room||room.host||S.mode!=='ld')return;if(S.ph!=='ld'&&S.ph!=='lr')return;
  if(LD.r===S.r)return;const now=Date.now();if(now-(ldDiceAsk.t||0)<2500)return;
  ldDiceAsk.t=now;NET.send({t:'ldr'});
}
function ldView(host,tv){
  ldCss();
  const k=S.ld,my=myIndex(),dl=k.d||[],tot=dl.reduce((a,b)=>a+b,0),pc=i=>RKC[i%RKC.length];
  const maxD=S.ldp||5;
  const dz=i=>{const n=Math.max(0,Math.min(maxD,dl[i]|0));let h='';for(let j=0;j<maxD;j++)h+=`<i class="dd${j<n?'':' off'}"></i>`;return `<span class="dz">${h}</span>`};
  const pills=S.pl.map((p,i)=>`<div class="ldp ${i===k.t&&dl[i]>0?'on':''} ${dl[i]<=0?'out':''}" style="--tc:${pc(i)}"><span class="nm">${esc(p.n)}</span>${dz(i)}</div>`).join('');
  const head=`<div class="ldpills">${S.pl.length===2?S.pl.map((p,i)=>`<div class="ldp"><span>${esc(p.n)}</span><b>${(p.s|0)}</b></div>`).join('<span class="dd-vs">VS</span>'):pills}</div>`;
  const bar=S.ph==='ld'?ddTimerBar():'';
  if(tv){
    let body;
    if(k.rv)body=`<div class="qbox big">الزايدة كانت ${esc(ldTxt(k.rv.n,k.rv.f))}</div><div class="dd-result res ${k.rv.g?'good':'bad'}" role="status">${k.rv.a|0} ${LDFN[k.rv.f]} على الترابيزة — ${k.rv.g?'الزايدة صح':'الزايدة غلط'}<br>${esc((S.pl[k.rv.l]||{}).n||'')} خسر زهرة</div>`;
    else body=`<div class="qbox big">${k.b?esc(ldTxt(k.b.n,k.b.f)):'لسه مفيش زايدة'}</div><p class="center">دور ${esc((S.pl[k.t]||{}).n||'')}...</p>`;
    return shell(`${bar}${head}${body}`,);
  }
  let body='';
  if(S.ph==='ld'){
    const b=k.b,meOut=dl[my]<=0,meT=k.t===my;
    const last=b?`آخر زايدة: <b>${esc(ldTxt(b.n,b.f))}</b> من ${esc((S.pl[b.by]||{}).n||'')}`:'لسه مفيش زايدة';
    if(meT){
      ldSel(ldDefault(tot),tot);
      const noBid=!!(b&&b.n>=tot&&b.f>=6);
      const faces=(S.jk===false?[1,2,3,4,5,6]:[2,3,4,5,6]).map(f=>`<button class="ldf" id="ldf${f}" data-o="ldf" data-v="${f}" aria-label="وش ${f}" aria-pressed="false">${ldDie(f,'sm')}</button>`).join('');
      body=`<div class="ldhead">الجولة ${mfLobbyNum(S.r)} · دورك</div>
      <div class="ldbid">${b?`<span class="ldchip">${ldDie(b.f,'sm')}<i>×</i><b>${mfLobbyNum(b.n)}</b><em>على الترابيزة ${mfLobbyNum(tot)}</em></span><span class="ldwho">${esc((S.pl[b.by]||{}).n||'')}</span>`:'<span class="ldchip none">لسه مفيش زايدة<em>على الترابيزة '+mfLobbyNum(tot)+'</em></span>'}</div>
      <div class="ldfaces">${faces}</div>
      <div class="ldacts"><button class="ldstep" id="ldm" data-o="ldcnt" data-v="-1" aria-label="قلّل عدد الزهر في الزايدة">−</button><button class="btn big" id="ldb" data-o="ldb">زايدة</button><button class="ldstep" id="ldp" data-o="ldcnt" data-v="1" aria-label="زوّد عدد الزهر في الزايدة">+</button><b id="ldcn" hidden></b></div>
      ${noBid?'<div class="ldhint">مفيش زايدة ممكنة، لازم تقول كذّاب</div>':''}
      ${b?'<button class="ldchal" data-o="ldc">كذّاب!</button>':''}`;
    }else{
      body=`<div class="ldhead">الجولة ${mfLobbyNum(S.r)} · ${meOut?'إنت خارج الجولة':'دور '+esc((S.pl[k.t]||{}).n||'')}</div>
      <div class="ldbid">${b?`<span class="ldchip">${ldDie(b.f,'sm')}<i>×</i><b>${mfLobbyNum(b.n)}</b><em>على الترابيزة ${mfLobbyNum(tot)}</em></span><span class="ldwho">${esc((S.pl[b.by]||{}).n||'')}</span>`:'<span class="ldchip none">لسه مفيش زايدة<em>على الترابيزة '+mfLobbyNum(tot)+'</em></span>'}</div>`;
    }
    const fresh=LD.r===S.r&&LD.shown!==LD.r;
    if(fresh)LD.shown=LD.r;
    const mineRow=dl[my]>0?`<div class="ldtray"><div class="cap">زهرك</div><div class="dd">${LD.r===S.r&&LD.d.length?LD.d.map(v=>ldDie(v,fresh?'roll':'')).join(''):'<span class="lb2">بستلم زهرك...</span>'}</div></div>`:'';
    body+=mineRow;
  }else if(S.ph==='lr'){
    const r=k.rv;
    const rows=S.pl.map((p,i)=>{const dc=r.dc?r.dc[i]:null;const lose=i===r.l;
      return `<div class="rr ${lose?'lose':''}"><span class="nm">${esc(p.n)}</span><span class="dd">${dc&&dc.length?dc.map(v=>ldDie(v,(v===r.f||(S.jk!==false&&v===1))?'sm hot':'sm')).join(''):'<span class="lb2">خرج</span>'}</span></div>`;}).join('');
    body=`<div class="ldhead">الجولة ${mfLobbyNum(S.r)} · ${esc((S.pl[r.ch]||{}).n||'')} شكّك في ${esc((S.pl[r.bd]||{}).n||'')}</div>
    <div class="ldrev">${rows}</div>
    <div class="ldsum">على الترابيزة <b>${esc(ldTxt(r.a,r.f))}</b>، والزايدة كانت <b>${esc(ldTxt(r.n,r.f))}</b></div>
    <div class="dd-result ldres ${r.g?'good':'bad'}" role="status">${r.g?'الزايدة كانت صح':'الزايدة كانت غلط'} — <b>${esc((S.pl[r.l]||{}).n||'')}</b> خسر زهرة</div>
    ${host?'<button class="btn big ldnx" data-o="ldnx">الجولة الجاية</button>':ddWait('مستني صاحب الغرفة...')}`;
  }
  shell(`${ddGameHead('ld','زايد أو اكشف الكذّاب')}<div class="art-board ldb">${bar}${head}${body}</div>`);
  if(S.ph==='ld'&&my>=0&&dl[my]>0&&k.t===my)ldSync();
  ldDiceAsk();
}





















// ---------- حروف الدول: كل واحد بيضيف حرف، وأي حد يقول «مش دولة» ----------
const CL_HEARTS=4;
const CL_LET='ابتثجحخدذرزسشصضطظعغفقكلمنهوي';
const CL_NORM=s=>String(s||'').replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g,'').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/\s+/g,' ').trim();
function clList(){return (window.COUNTRIES_AR||[]).map(c=>({n:CL_NORM(c[0]),cap:CL_NORM(c[1]),raw:c[0],rawCap:c[1]}));}
function clMatches(prefix){const p=CL_NORM(prefix);if(!p)return clList();return clList().filter(c=>c.n.startsWith(p));}
function clExact(prefix){const p=CL_NORM(prefix);return clList().find(c=>c.n===p)||null;}
function clAlive(){return H.players.filter(p=>p.alive);}
function clHp(hp,max){
  const HX='<svg viewBox="0 0 12 12" class="hx"><path d="M6 10.6C3 8.1 1 6.4 1 4.2 1 2.7 2.2 1.6 3.6 1.6c1 0 1.9.5 2.4 1.3.5-.8 1.4-1.3 2.4-1.3C9.8 1.6 11 2.7 11 4.2c0 2.2-2 3.9-5 6.4z" fill="currentColor"/></svg>';
  const HL='<svg viewBox="0 0 12 12" class="hx off"><path d="M6 10.6C3 8.1 1 6.4 1 4.2 1 2.7 2.2 1.6 3.6 1.6c1 0 1.9.5 2.4 1.3.5-.8 1.4-1.3 2.4-1.3C9.8 1.6 11 2.7 11 4.2c0 2.2-2 3.9-5 6.4z" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';
  let o='';for(let i=0;i<(max||4);i++)o+=i<(hp|0)?HX:HL;return '<i class="hpk">'+o+'</i>';
}
function clStart(){
  const h=H;h.players=h.players.filter(p=>!p.bot);
  if(h.players.length<3)return;
  h.players.forEach(p=>{p.hp4=CL_HEARTS;p.alive=1;p.score=0;p.right=0;});
  h.cl={prefix:'',turn:0,step:'letter',last:null,round:0,cap:null,by:0};
  h.ph='cl';clBegin('letter');
}
function clBegin(step){
  const h=H,k=h.cl;if(!k)return;
  k.step=step;
  h.lim=step==='capital'?30:step==='res'?10:35;
  h.ends=Date.now()+h.lim*1000;hostBroadcast();
}
function clNextSeat(from){const h=H,n=h.players.length;for(let i=1;i<=n;i++){const j=(from+i)%n;if(h.players[j].alive)return j;}return from;}
function clLose(i,why,extra){
  const h=H,k=h.cl,p=h.players[i];if(!p)return;
  p.hp4=Math.max(0,(p.hp4|0)-1);p.score=p.hp4;
  if(p.hp4<=0)p.alive=0;
  k.last=Object.assign({i,why,hp:p.hp4,out:p.hp4<=0?1:0},extra||{});
  const alive=clAlive();
  if(alive.length<=1){h.ph='fin';h.ends=0;h.lim=0;h.players.forEach(x=>x.score=x.hp4|0);return hostBroadcast();}
  k.prefix='';k.cap=null;k.round++;
  let st=clNextSeat(i);
  if(!h.players[st].alive)st=clNextSeat(st);
  k.turn=st;
  return clBegin('res');
}
function clLetter(id,ch){
  const h=H,k=h.cl;if(!h||h.ph!=='cl'||!k||k.step!=='letter')return;
  if(h.ends&&Date.now()>h.ends+800)return;
  const i=h.players.findIndex(p=>p.id===id);if(i<0||i!==k.turn||!h.players[i].alive)return;
  const L=String(ch||'').slice(0,8).trim();
  if(!L||CL_NORM(L).length!==1||CL_LET.indexOf(CL_NORM(L))<0)return;
  const next=k.prefix+CL_NORM(L);
  k.prefix=next;
  const ex=clExact(next);
  if(ex){k.cap={name:ex.n,raw:ex.raw,cap:ex.cap,rawCap:ex.rawCap,by:i};k.turn=clNextSeat(i);return clBegin('capital');}
  k.turn=clNextSeat(i);
  h.lim=35;h.ends=Date.now()+35000;hostBroadcast();
}
function clChallenge(id){
  const h=H,k=h.cl;if(!h||h.ph!=='cl'||!k||k.step!=='letter')return;
  if(h.ends&&Date.now()>h.ends+800)return;
  const i=h.players.findIndex(p=>p.id===id);if(i<0||!h.players[i].alive)return;
  if(i!==k.turn)return;
  if(!k.prefix)return;
  const m=clMatches(k.prefix);
  const prev=(()=>{for(let s=1;s<=h.players.length;s++){const j=(i-s+h.players.length)%h.players.length;if(h.players[j].alive)return j;}return i;})();
  if(!m.length)return clLose(prev,'الحروف مش بداية أي دولة');
  return clLose(i,'الحروف دي ليها دول فعلا',{ex:m.slice(0,4).map(c=>c.raw)});
}
function clCapital(id,txt){
  txt=String(txt||'').slice(0,40);
  const h=H,k=h.cl;if(!h||h.ph!=='cl'||!k||k.step!=='capital'||!k.cap)return;
  if(h.ends&&Date.now()>h.ends+800)return;
  const i=h.players.findIndex(p=>p.id===id);if(i<0||i!==k.turn||!h.players[i].alive)return;
  const tn=CL_NORM(txt);
  // اسم الدولة نفسه مش عاصمة: بيترفض حتى لو العاصمة بنفس الاسم (تونس/الكويت...)، وساعتها «مدينة تونس» بتتقبل
  const ok=tn!==k.cap.name&&(tn===k.cap.cap||tn===CL_NORM(k.cap.rawCap)||(k.cap.cap===k.cap.name&&tn===CL_NORM('مدينة '+k.cap.rawCap)));
  k.last={i,why:ok?'عاصمة صح':'عاصمة غلط',ans:txt,cap:k.cap.rawCap,hp:h.players[i].hp4|0,out:0};
  if(ok){k.prefix='';k.cap=null;k.round++;k.turn=clNextSeat(i);return clBegin('res');}
  return clLose(i,'عاصمة غلط',{cap:k.cap.rawCap});
}
function clSend(ch){if(!S||S.mode!=='cl'||S.ph!=='cl'||!S.cl)return;if(room.host)clLetter(ME.id,ch);else NET.send({t:'cll',id:ME.id,ch});}
function clChal(){if(!S||S.mode!=='cl'||S.ph!=='cl'||!S.cl)return;if(room.host)clChallenge(ME.id);else NET.send({t:'clc',id:ME.id});}
function clCapSend(txt){if(!S||S.mode!=='cl'||S.ph!=='cl'||!S.cl)return;const x=String(txt||'').trim();
  if(!x){const el=document.getElementById('clcap');if(el&&window.ddFieldError)return ddFieldError(el,'اكتب العاصمة الأول.');return;}mine.cap=x;if(room.host)clCapital(ME.id,x);else NET.send({t:'clk',id:ME.id,x});view();}
function clView(host,tv){
  ldCss();
  const k=S.cl,my=myIndex(),pc=i=>RKC[i%RKC.length];
  const pills=S.pl.map((p,i)=>`<div class="ldp ${k.t===i&&k.al[i]?'on':''} ${k.al?'' :''}" style="--tc:${pc(i)}"><span>${esc(p.n)}</span><b>${clHp(k.hp[i],4)}</b></div>`).join('');
  const head=`<div class="ldpills">${S.pl.length===2?S.pl.map((p,i)=>`<div class="ldp"><span>${esc(p.n)}</span><b>${(p.s|0)}</b></div>`).join('<span class="dd-vs">VS</span>'):pills}</div>`;
  const bar=k.st==='res'?'':ddTimerBar();
  if(tv){
    const body=k.st==='letter'?`<div class="qbox big">${esc(k.px||'')||'—'}</div><p class="center">دور ${esc((S.pl[k.t]||{}).n||'')}</p>`:`<div class="qbox big">${esc((k.last||{}).why||'')}</div>`;
    return shell(`${bar}${head}${body}`,);
  }
  let body='';
  if(k.st==='letter'){
    const meT=k.t===my&&k.al[my];
    body=`<div class="ldcard clcard"><div class="ldlast">الحروف اللي اتكتبت</div>
      <div class="clword dd-letter-chain">${k.px?[...k.px].map(c=>'<span class="dd-letter-tile">'+esc(c)+'</span>').join('')+'<span class="dd-letter-tile empty">؟</span>':'<span class="ph">ابدأ بحرف</span>'}</div>
      ${meT?`<div class="ldlast">دورك: ضيف حرف، أو قول «مش دولة» لو الحروف مش بداية دولة</div>`:(k.al[my]?`${ddWait('مستني '+esc((S.pl[k.t]||{}).n||'')+' يكتب حرف')}`:`${ddWait('إنت خرجت من اللعبة — بتتفرج على الباقي')}`)}
      ${meT?`<div class="clgrid">${CL_LET.split('').map(c=>`<button class="clk" data-o="clk" data-v="${c}" aria-label="ضيف حرف ${c}">${c}</button>`).join('')}</div>
      <button class="btn ch" data-o="clc" ${k.px?'':'disabled'}>مش دولة</button>`:''}
      ${k.last?`<div class="ldlast">${esc(k.last.why)}</div>`:''}</div>`;
  }else if(k.st==='capital'){
    const meT=k.t===my&&k.al[my];
    body=`<div class="ldcard clcard"><div class="ldlast">الدولة اتكملت</div><div class="clword"><span class="cflw">${cflag(k.capName)}${esc(k.capName||'')}</span></div>
      ${meT?`<div class="ldlast">اكتب عاصمتها (مش اسم الدولة نفسه)</div>`:(k.al[my]?`${ddWait('مستني '+esc((S.pl[k.t]||{}).n||'')+' يكتب العاصمة')}`:`${ddWait('إنت خرجت من اللعبة — بتتفرج على الباقي')}`)}
      ${meT?`<div class="rin"><input class="mdin" id="clcap" maxlength="24" placeholder="العاصمة" aria-label="عاصمة الدولة" autocomplete="off"><button class="btn" data-o="clsend">ابعت</button></div>`:''}</div>`;
  }else if(k.st==='res'){
    const L=k.last||{};
    body=`<div class="ldcard clcard"><div class="dd-result res ${L.why==='عاصمة صح'?'good':'bad'}" role="status">${esc((S.pl[L.i]||{}).n||'')} ${esc(L.why||'')}${L.cap?' — العاصمة: '+esc(L.cap):''}</div>
      ${L.ex?`<div class="ldlast">دول بالحروف دي: ${L.ex.map(esc).join('، ')}</div>`:''}
      ${L.out?'<div class="ldlast">وخرج من اللعبة</div>':''}
      ${host?'<button class="btn big" data-o="cln">الجولة الجاية</button>':ddWait('مستني صاحب الغرفة يبدأ الجولة الجاية')}</div>`;
  }
  shell(`${ddGameHead('cl','حرف بحرف وعواصم')}<div class="art-board clbd">${bar}${head}${body}</div>`);
}

// ---------- كولدر: واحد بيسأل عن دولة، والباقي بيخمنوا، والرد بيقولهم قريب ولا بعيد ----------
// الدولة السرية مش في حالة الغرفة اللي بتتبعت للكل (pubState بيختار حقولها بنفسه)،
// فاللي يفتح حالة الغرفة مش هيلاقي الإجابة. هي بتتسجل بس في snapshot الـ host (H.kd.secret)
// عشان لو الغرفة اتسلّمت لحد تاني اللعبة تكمّل بدل ما تموت.
const KD_HINTS=['الموقع','القارة','كأس العالم','جغرافيا'];
const KD_WC={'البرازيل':5,'المانيا':4,'ايطاليا':4,'ارجنتين':3,'اوروغواي':2,'فرنسا':2,'انجلترا':1,'اسبانيا':1};
const KD_HOSTW={'قطر':1,'روسيا':1,'جنوب افريقيا':1,'البرازيل':1,'المانيا':1,'فرنسا':1,'المكسيك':1,'امريكا':1,'ايطاليا':1,'اسبانيا':1,'كوريا الجنوبية':1,'اليابان':1,'سويسرا':1,'السويد':1,'تشيلي':1,'انجلترا':1,'الارجنتين':1,'اوروغواي':1};
const KD_REG={Africa:'افريقيا',Asia:'اسيا',Europe:'اوروبا',Americas:'الامريكتين',Oceania:'اوقيانوسيا'};
// ---- «قرّب»: سؤال جوابه رقم، كل واحد يخمّن، والنقط بتتقسم على حسب القرب ----
function qrPickQ(){const L=window.NUMQ||[];if(!L.length)return null;return L[Math.floor(Math.random()*L.length)];}
function qrStart(){
  const h=H;h.players.forEach(p=>{p.score=0;});
  h.qr={round:0,n:Math.max(3,Math.min(8,(h.cfg.qn|0)||5)),g:{},pts:{},q:null,last:null,step:'guess'};
  h.ph='qr';qrBegin();
}
function qrBegin(){
  const h=H,k=h.qr;if(!k)return;
  if(k.round>=k.n)return qrFinish();
  k.q=qrPickQ();k.step='guess';k.g={};k.pts={};k.last=null;k.t0=Date.now();
  h.lim=45;h.ends=Date.now()+45000;hostBroadcast();
}
function qrGuess(id,v){
  const h=H,k=h.qr;if(!h||h.ph!=='qr'||!k||k.step!=='guess')return;
  if(h.ends&&Date.now()>h.ends+800)return;
  if(k.g[id]!==undefined)return; // التخمين بيتلقفل أول ما يتبعت
  const val=Number(String(v).slice(0,32).replace(/[^\d.-]/g,''));if(!isFinite(val))return;
  k.g[id]=val;
  const humans=h.players.filter(p=>!p.bot);
  if(humans.length&&humans.every(p=>k.g[p.id]!==undefined))return qrReveal();
  hostBroadcast();
}
function qrReveal(){
  const h=H,k=h.qr;if(!k||k.step!=='guess'||!k.q)return;
  const a=k.q.a;
  const rows=h.players.map(p=>({i:p.id,g:k.g[p.id],d:(k.g[p.id]===undefined?null:Math.abs(k.g[p.id]-a))}));
  const ds=rows.filter(r=>r.d!==null).map(r=>r.d);
  const maxD=ds.length?Math.max.apply(null,ds):1,minD=ds.length?Math.min.apply(null,ds):0,span=Math.max(1,maxD);
  rows.forEach(r=>{
    let pt=0;
    if(r.d!==null){pt=Math.round(10*(1-(r.d/span)));if(r.d===minD&&pt<1)pt=1;}
    r.pt=pt;const p=h.players.find(x=>x.id===r.i);if(p)p.score=(p.score|0)+pt;k.pts[r.i]=pt;
  });
  k.step='res';k.last={a,rows:rows.map(r=>({i:r.i,g:r.g,pt:r.pt,d:r.d}))};
  h.ends=0;h.lim=0;hostBroadcast();
}
function qrNext(){const h=H,k=h.qr;if(!k||k.step!=='res')return;k.round++;qrBegin();}
function qrFinish(){const h=H;if(!h.qr)return;h.qr.step='done';h.ph='fin';hostBroadcast();}
function qrSend(v){
  if(!S||S.mode!=='qr'||S.ph!=='qr'||!S.qr||S.qr.st!=='guess')return;
  if(mine.qg&&mine.qg.rd===S.qr.rd)return;
  const x=String(v==null?'':v).trim().replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/٫/g,'.');
  if(!x||!/^-?\d+(\.\d+)?$/.test(x)){const el=document.getElementById('qrg');
    if(el&&window.ddFieldError)return ddFieldError(el,'اكتب رقم صحيح، زي 50 أو 12.5');return;}
  if(room.host)qrGuess(ME.id,x);else NET.send({t:'qrg',id:ME.id,v:x});
  mine.qg={rd:S.qr.rd,v:x};view();
}
function qrView(host){
  const k=S.qr||{st:'guess',rd:0,n:5,q:null,gs:[]};
  const my=myIndex();
  const answered=k.st==='guess'&&!!mine.qg&&mine.qg.rd===k.rd;
  const hd=ddGameHead('qr','خمّن الرقم، الأقرب يكسب','السؤال',(k.rd+1)+' / '+k.n)+(k.st==='guess'&&S.ends?'<div class="dd-timer-num" role="timer" aria-label="الثواني المتبقية"><i id="qrt">—</i></div>':'');
  const qq=`<div class="qq">${esc(k.q?k.q.t:'')}</div>`;
  if(k.st==='res'){
    const rows=(k.gs||[]).slice().sort((a,b)=>b.pt-a.pt);
    const list=rows.map(r=>{const p=S.pl.find(x=>x.i===r.i)||{};const isMe=r.i===ME.id;return `<div class="qrow${isMe?' cur':''}"><span class="who">${avh(p.a||'')}${esc(p.n||(isMe?'انت':''))}</span><b>${r.g===null?'—':mfLobbyNum(r.g)}</b><i class="pt">+${r.pt}</i></div>`}).join('');
    shell(`<section class="qrs">${hd}${qq}
      <div class="qans"><small>الإجابة</small><b>${mfLobbyNum(k.a!=null?k.a:((k.last&&k.last.a)||0))}</b><span>${esc(k.q?k.q.u:'')}</span></div>
      <div class="qlist">${list||'<div class="qrow"><span class="who">محدش خمّن</span></div>'}</div>
      ${host?'<button class="btn big" data-o="qrn">السؤال الجاي</button>':ddWait('مستني صاحب الغرفة...')}</section>`);
    return;
  }
  shell(`<section class="qrs">${hd}${qq}
    <div class="qunit">اكتب رقم بـ${esc(k.q?k.q.u:'')}</div>
    ${answered?`<div class="qdone">تخمينك <b>${esc(mine.qg.v)}</b><span>مستني الباقي...</span></div>`
    :`<div class="qin"><input id="qrg" inputmode="decimal" autocomplete="off" placeholder="0" aria-label="تخمينك الرقمي"><button class="btn" data-o="qrs">ابعت</button></div>`}
  </section>`);
  qrTick();
}
let qrT=null;
function qrTick(){
  if(qrT)clearInterval(qrT);
  const el=()=>document.getElementById('qrt');
  const draw=()=>{const e=el();if(!e){clearInterval(qrT);qrT=null;return;}const s=Math.max(0,Math.ceil((((S&&S.ends)||0)-(Date.now()+off))/1000));e.textContent=s+' ث';};
  draw();qrT=setInterval(draw,500);
}

// ---- «مين أنا»: تخمين اسم من تلميحات مكتوبة ----
let MIA={};
function miaPool(){const all=(window.MIA_NAMES||['نجيب محفوظ']);return all.slice();}
function miaStart(){
  const h=H;h.players.forEach(p=>{p.score=0;});
  h.mia={round:0,n:Math.max(3,Math.min(8,(h.cfg.n|0)||5)),guesser:0,name:'',clues:[],step:'clue',last:null,used:[]};
  h.ph='mia';miaBegin();
}
function miaBegin(){
  const h=H,k=h.mia;if(!k)return;
  if(k.round>=k.n)return miaFinish();
  const P=h.players;if(P.length<2)return miaFinish();
  k.guesser=k.round%P.length;
  const pool=miaPool().filter(n=>k.used.indexOf(n)<0);
  const nm=(pool.length?pool:miaPool())[Math.floor(Math.random()*((pool.length?pool:miaPool()).length))];
  k.name=nm;k.used.push(nm);
  k.clues=[];k.step='clue';k.last=null;k.t0=Date.now();
  h.lim=60;h.ends=Date.now()+60000;
  P.forEach((p,i)=>{if(i!==k.guesser)NET.send({t:'mian',to:p.id,r:k.round,nm:nm});});
  hostBroadcast();
}
function miaClue(id,w){
  const h=H,k=h.mia;if(!h||h.ph!=='mia'||!k||k.step!=='clue')return;
  if(h.ends&&Date.now()>h.ends+800)return;
  const x=String(w==null?'':w).trim();if(!x||/\s/.test(x))return; // تلميح من كلمة واحدة بس
  if(h.players[k.guesser]&&h.players[k.guesser].id===id)return;
  const i=h.players.findIndex(p=>p.id===id);if(i<0)return;
  k.clues=k.clues.filter(c=>c.i!==id);
  k.clues.push({i:id,w:x.slice(0,80)});
  hostBroadcast();
}
function miaGuess(id,v){
  const h=H,k=h.mia;if(!h||h.ph!=='mia'||!k||k.step!=='clue')return;
  if(h.ends&&Date.now()>h.ends+800)return;
  if(!h.players[k.guesser]||h.players[k.guesser].id!==id)return;
  miaReveal(String(v==null?'':v).trim());
}
function miaReveal(g){
  const h=H,k=h.mia;if(!k||k.step!=='clue')return;
  const right=!!g&&norm(g)===norm(k.name||'');
  if(right){const p=h.players[k.guesser];if(p)p.score=(p.score|0)+10;}
  k.step='res';k.last={g:g||'',right:right?1:0,by:k.guesser};
  h.ends=0;h.lim=0;hostBroadcast();
}
function miaNext(){const h=H,k=h.mia;if(!k||k.step!=='res')return;k.round++;miaBegin();}
function miaFinish(){const h=H;if(!h.mia)return;h.mia.step='done';h.ph='fin';hostBroadcast();}
function miaSendClue(v){
  if(!S||S.mode!=='mia'||S.ph!=='mia'||!S.mia||S.mia.st!=='clue')return;
  const x=String(v==null?'':v).trim();
  if(!x){const el=document.getElementById('miain');if(el&&window.ddFieldError)return ddFieldError(el,'اكتب تلميح الأول.');return;}
  if(/\s/.test(x)){const el=document.getElementById('miain');if(el&&window.ddFieldError)return ddFieldError(el,'التلميح كلمة واحدة بس، من غير مسافات.');if(window.ddToast)ddToast('التلميح كلمة واحدة بس، من غير مسافات.');return;}
  if(room.host)miaClue(ME.id,x);else NET.send({t:'miac',id:ME.id,v:x});
  mine.clue={rd:S.mia.rd,w:x};view();
}
function miaSendGuess(v){
  if(!S||S.mode!=='mia'||S.ph!=='mia'||!S.mia||S.mia.st!=='clue')return;
  const x=String(v==null?'':v).trim();
  if(!x){const el=document.getElementById('miain');if(el&&window.ddFieldError)return ddFieldError(el,'اكتب الاسم اللي بتخمّنه الأول.');return;}
  if(room.host)miaGuess(ME.id,x);else NET.send({t:'miag',id:ME.id,v:x});
  mine.guess={rd:S.mia.rd,v:x};view();
}
function miaView(host){
  const k=S.mia||{st:'clue',rd:0,n:5,cl:[],gs:0};
  const isG=myIndex()===(k.gs|0);
  const nm=(MIA&&MIA.r===k.rd)?MIA.nm:'';
  const hd=ddGameHead('mia',isG&&k.st==='clue'?'انت بتخمّن':'اسأل واكشف اللي برا السرب','الجولة',(k.rd+1)+' / '+k.n);
  const clues=(k.cl||[]).map(c=>`<div class="qrow"><span class="who">${avh(c.a||'')}${esc(c.n||'')}</span><span class="clw">${esc(c.w)}</span></div>`).join('');
  if(k.st==='res'){
    const L=k.last||{};const by=(S.pl[L.by|0]||{}).n||'';
    shell(`<section class="qrs mia">${hd}
      <div class="mname"><small>الاسم كان</small><b>${esc(k.reveal||'')}</b></div>
      <div class="dd-result mres ${L.r?'ok':'no'}" role="status">${L.r?'<b>صح ✓</b>':'<b>مش هو ✗</b>'}<span>${esc(by)}${L.g?' خمّن '+esc(L.g):' ما خمّنش'}</span></div>
      <div class="qlist">${clues||'<div class="qrow"><span class="who">مفيش تلميحات</span></div>'}</div>
      ${host?'<button class="btn big" data-o="mian">الدور الجاي</button>':ddWait('مستني صاحب الغرفة...')}</section>`);
    return;
  }
  if(isG){
    const sent=!!mine.guess&&mine.guess.rd===k.rd;
    shell(`<section class="qrs mia">${hd}
      <div class="qlist big">${clues||'<div class="qrow"><span class="who">مستني التلميحات...</span></div>'}</div>
      ${sent?`<div class="qdone">تخمينك <b>${esc(mine.guess.v)}</b><span>مستني الباقي...</span></div>`
      :`<div class="qin"><input id="miain" autocomplete="off" placeholder="الاسم؟" aria-label="الاسم اللي بتخمّنه"><button class="btn" data-o="miag">خمّن</button></div>`}
    </section>`);
    return;
  }
  const sentC=!!mine.clue&&mine.clue.rd===k.rd;
  shell(`<section class="qrs mia">${hd}
    <div class="mname"><small>الاسم اللي بتوصفه</small><b>${esc(nm||'...')}</b></div>
    ${sentC?`<div class="qdone">تلميحك <b>${esc(mine.clue.w)}</b><span>مستني التخمين...</span></div>`
    :`<div class="qin"><input id="miain" autocomplete="off" placeholder="تلميح من كلمة واحدة" aria-label="تلميحك من كلمة واحدة"><button class="btn" data-o="miac">ابعت</button></div>`}
    <div class="qlist">${clues||''}</div>
  </section>`);
}

function cflag(name){try{const r=(window.COUNTRY_BY_NAME&&name)?window.COUNTRY_BY_NAME(String(name).trim()):null;if(!r)return '';return '<img class="cfl" src="https://flagcdn.com/w40/'+r[1]+'.png" alt="" loading="lazy" decoding="async">'}catch(e){return ''}}
function kdGeo(){ if(window.__kdGeo)return window.__kdGeo; const m={}; (window.COUNTRIES_GEO||[]).forEach(r=>{m[CL_NORM(r[0])]={n:r[0],lat:r[1],lon:r[2],reg:r[3]}}); window.__kdGeo=m; return m; }
function kdCaps(){ if(window.__kdCap)return window.__kdCap; const m={}; (window.COUNTRIES_AR||[]).forEach(c=>{m[CL_NORM(c[0])]=c[1]}); window.__kdCap=m; return m; }
function kdDist(a,b){
  const R=6371,d=Math.PI/180;
  const dLat=(b.lat-a.lat)*d,dLon=(b.lon-a.lon)*d;
  const s=Math.sin(dLat/2)*Math.sin(dLat/2)+Math.cos(a.lat*d)*Math.cos(b.lat*d)*Math.sin(dLon/2)*Math.sin(dLon/2);
  return Math.round(2*R*Math.asin(Math.sqrt(s))/10)*10;
}
function kdNear(km){ return km<=1200?'قريب جدا':km<=3200?'قريب':km<=6000?'بعيد':'بعيد خالص'; }
function kdFarTxt(km){ const r=Math.round((km|0)/100)*100; return String(r).replace(/\B(?=(\d{3})+(?!\d))/g,','); }
function kdBandHtml(band,km){ if(!band)return ''; const far=(band==='بعيد'||band==='بعيد خالص'); return esc(band)+(far&&km?` — ${kdFarTxt(km)} كم`:''); }
function kdList(){ const g=kdGeo(); return Object.keys(g).map(k=>g[k]); }
function kdHintText(secret,which){
  const g=kdGeo(),s=g[CL_NORM(secret)];if(!s)return '';
  const cap=kdCaps()[CL_NORM(secret)]||'';
  if(which==='الموقع'){
    const ns=s.lat>=0?'شمال خط الاستواء':'جنوب خط الاستواء';
    const ew=s.lon>=0?'شرق جرينتش':'غرب جرينتش';
    return ns+'، وخط عرضها حوالي '+Math.abs(Math.round(s.lat))+'، وخط طولها حوالي '+Math.abs(Math.round(s.lon))+' '+ew;
  }
  if(which==='القارة')return s.reg?('قارة '+KD_REG[s.reg]):'';
  if(which==='كأس العالم'){
    const w=KD_WC[CL_NORM(secret)]||0,h=KD_HOSTW[CL_NORM(secret)]||0;
    if(w&&h)return 'كسبت كأس العالم '+w+' مرة، واستضافتها '+h+' مرة';
    if(w)return 'كسبت كأس العالم '+w+' مرة';
    if(h)return 'استضافت كأس العالم '+h+' مرة ومكسبتهاش';
    return 'عمرها ما كسبت كأس العالم ولا استضافته';
  }
  if(which==='جغرافيا'){
    const near=kdList().filter(o=>o.n!==s.n).map(o=>({o,km:kdDist(s,o)})).sort((a,b)=>a.km-b.km);
    return 'أقرب دول ليها '+near[0].o.n+' ('+mfLobbyNum(near[0].km)+' كم) و'+near[1].o.n+' ('+mfLobbyNum(near[1].km)+' كم)';
  }
  return '';
}
let KD={secret:null};
// ---- صاحب الغرفة: الحالة والتوقيت (مبشوفش الإجابة) ----
function kdStart(){
  const h=H;h.players=h.players.filter(p=>!p.bot);
  if(h.players.length<2)return;
  h.players.forEach(p=>{p.score=0;p.right=0;p.tries=0;});
  h.kd={picker:-1,step:'guess',turn:0,round:0,guesses:[],hints:[],last:null,rev:null,g0:Date.now()};
  h.ph='kd';kdNewCountry();
}
function kdNewCountry(){
  const h=H,k=h.kd;if(!k)return;
  const g=kdList();KD.secret=g[Math.floor(Math.random()*g.length)].n;k.secret=KD.secret;
  k.step='guess';k.turn=0;k.guesses=[];k.hints=[];k.last=null;k.rev=null;k.hv=null;k.hvm='';k.t0=Date.now();k.g0=Date.now();
  h.lim=60;h.ends=Date.now()+60000;hostBroadcast();
}
function kdNext(){const h=H,k=h.kd;if(!k||k.step!=='res')return;kdNewCountry();}
function kdNextSeat(from){const h=H,n=h.players.length;for(let s=1;s<=n;s++){const j=(from+s)%n;if(j!==from)return j;}return from;}
function kdBegin(step){
  const h=H,k=h.kd;if(!k)return;
  k.step=step;
  h.lim=step==='guess'?60:10;
  h.ends=Date.now()+h.lim*1000;
  if(step==='guess'){k.guesses=[];k.hints=[];k.last=null;k.rev=null;k.turn=0;}
  hostBroadcast();
}
function kdAddGuess(name,byId,band,right,km){
  name=String(name||'').slice(0,40);band=String(band||'').slice(0,20);
  const h=H,k=h.kd;if(!h||h.ph!=='kd'||!k||k.step!=='guess')return;
  if(h.ends&&Date.now()>h.ends+800)return;
  const gi=h.players.findIndex(x=>x.id===byId);if(gi<0)return;
  if(gi!==(k.turn|0))return;
  if(k.guesses.some(g=>CL_NORM(g.name)===CL_NORM(name)))return;
  k.guesses.push({name,by:gi,band,right:right?1:0,km:km|0});
  const p=h.players[gi];
  if(right){
    if(p){p.score=(p.score|0)+Math.max(1,10-k.guesses.length);p.right=(p.right|0)+1;}
    k.last={by:gi,name,right:1,band:'',km:km|0};k.round++;
    return kdBegin('res');
  }
  if(p)p.tries=(p.tries|0)+1;
  k.last={by:gi,name,right:0,band:band||'',km:km|0};
  k.turn=kdNextSeat(gi);
  h.ends=Date.now()+60000;hostBroadcast();
}
const KD_HINT_WAIT=5*60*1000;
function kdWaitMs(h){const m=(h&&h.cfg&&h.cfg.kdh)||5;return Math.min(15,Math.max(5,m))*60*1000;}
function kdOpenHint(){
  const h=H,k=h.kd;if(!h||h.ph!=='kd'||!k||k.step!=='guess')return;
  if(Date.now()<(k.g0||k.t0||0)+kdWaitMs(h))return;
  const used=(k.hints||[]).map(x=>x.w);
  const next=KD_HINTS.filter(w=>used.indexOf(w)<0)[0];
  if(!next)return;
  const t=kdHintText(KD.secret,next);if(!t)return;
  kdAddHint(next,t);
}
function kdHintVoteStart(id){
  const h=H,k=h.kd;if(!h||h.ph!=='kd'||!k||k.step!=='guess'||k.hv)return;
  if(Date.now()<(k.g0||k.t0||0)+kdWaitMs(h))return;
  const used=(k.hints||[]).map(x=>x.w);
  if(used.length>=KD_HINTS.length)return;
  if(!kdHintText(KD.secret,KD_HINTS.filter(w=>used.indexOf(w)<0)[0]))return;
  const i=h.players.findIndex(p=>p.id===id);if(i<0)return;
  k.hvm='';k.hv={by:i,id:Date.now(),v:{[id]:1},end:Date.now()+25000};hostBroadcast();
}
function kdHintVote(id,yn){
  const h=H,k=h.kd;if(!h||!k||!k.hv)return;if(k.hv.v[id]!==undefined)return;
  if(!h.players.some(p=>p.id===id))return;
  k.hv.v[id]=yn?1:0;
  if(h.players.every(p=>k.hv.v[p.id]!==undefined))kdHintVoteEnd(1);else hostBroadcast();
}
function kdHintVoteEnd(force){
  const h=H,k=h.kd;if(!k||!k.hv)return;
  const total=h.players.length,y=Object.values(k.hv.v).filter(x=>x).length;
  if(!force&&Object.keys(k.hv.v).length<total)return hostBroadcast();
  k.hv=null;
  if(y>total/2){k.hvm='';kdOpenHint();}
  else{k.hvm='الأغلبية ماوافقتش على التلميح، تقدروا تطلبوه تاني';hostBroadcast();}
}
function kdAddHint(w,t){
  w=String(w||'').slice(0,40);t=String(t||'').slice(0,120);
  const h=H,k=h.kd;if(!h||h.ph!=='kd'||!k||k.step!=='guess')return;
  if(!t||k.hints.some(x=>x.w===w))return;
  k.hints.push({w,t});hostBroadcast();
}
// ---- تليفون اللي اختار الدولة: هو الوحيد اللي عنده الإجابة ----
function kdPickedLocal(){
  if(room.host){if(H&&H.kd){H.kd.secret=KD.secret;kdBegin('guess');}}
  else NET.send({t:'kdpicked',id:ME.id});
  view();
}
function kdPickLocal(c){
  if(!S||S.mode!=='kd'||S.ph!=='kd'||!S.kd)return;
  if(S.kd.p!==myIndex())return;
  const g=kdGeo()[CL_NORM(c)];if(!g)return;
  KD.secret=g.n;kdPickedLocal();
}
function kdAutoPick(){
  if(!S||S.mode!=='kd'||S.ph!=='kd'||!S.kd||S.kd.p!==myIndex())return;
  const g=kdList();KD.secret=g[Math.floor(Math.random()*g.length)].n;kdPickedLocal();
}
function kdHandleGuess(fromId,country){
  country=String(country||'').slice(0,40);
  if(!KD.secret)return;
  const g=kdGeo(),s=g[CL_NORM(KD.secret)],o=g[CL_NORM(country)];if(!s||!o)return;
  const km=kdDist(s,o),right=CL_NORM(o.n)===CL_NORM(s.n),band=kdNear(km);
  if(room.host){kdAddGuess(o.n,fromId,band,right,km);if(right){H.kd.rev=KD.secret;hostBroadcast();}return;}
  NET.send({t:'kdr',c:o.n,by:fromId,band,right:right?1:0,km});
  if(right)NET.send({t:'kdrev',c:KD.secret});
}
function kdHandleHint(which){
  if(!KD.secret)return;const t=kdHintText(KD.secret,which);if(!t)return;
  if(room.host){kdAddHint(which,t);return;}
  NET.send({t:'kdh2',w:which,t});
}
function kdSendGuess(c){if(!S||S.mode!=='kd'||S.ph!=='kd'||!S.kd)return;const x=String(c||'').trim();
  const el=document.getElementById('kdq');
  if(!x){if(el&&window.ddFieldError)return ddFieldError(el,'اكتب اسم دولة الأول.');return;}
  if(!kdGeo()[CL_NORM(x)]){if(el&&window.ddFieldError)return ddFieldError(el,'الدولة دي مش في القايمة، اختار اسم من الاقتراحات.');return;}
  if((S.kd.gs||[]).some(g=>CL_NORM(g.n)===CL_NORM(x))){if(el&&window.ddFieldError)return ddFieldError(el,'الدولة دي اتقالت قبل كده في الجولة دي.');return;}
  if(room.host){kdHandleGuess(ME.id,x);return;}NET.send({t:'kdg',id:ME.id,c:x});}
function kdSendHint(){if(!S||S.mode!=='kd'||S.ph!=='kd'||!S.kd)return;if(room.host){kdOpenHint();return;}NET.send({t:'kdw',id:ME.id});}
function kdView(host,tv){
  ldCss();
  const k=S.kd,my=myIndex(),pc=i=>RKC[i%RKC.length];
  const isPicker=false;
  const pills=S.pl.map((p,i)=>`<div class="ldp ${k.t===i?'on':''}" style="--tc:${pc(i)}"><span>${esc(p.n)}</span><b>${(p.s|0)}</b></div>`).join('');
  const head=`<div class="ldpills">${S.pl.length===2?S.pl.map((p,i)=>`<div class="ldp"><span>${esc(p.n)}</span><b>${(p.s|0)}</b></div>`).join('<span class="dd-vs">VS</span>'):pills}</div>`;
  const bar=k.st==='res'?'':ddTimerBar();
  const hintsHtml=(k.hs&&k.hs.length)?`<div class="kdhints">${k.hs.map(x=>`<div class="kdh"><b>${esc(x.w)}</b> ${esc(x.t)}</div>`).join('')}</div>`:'';
  const guesses=(k.gs||[]).slice(-4).map(g=>`<div class="kdg ${g.r?'good':''}"><span class="cflw">${cflag(g.n)}${esc(g.n)}</span><b>${g.r?'صح':kdBandHtml(g.b,g.km)}</b></div>`).join('');
  if(tv){
    const body=`<div class="qbox big">${esc(k.last?k.last.n:'')}${k.last&&!k.last.r&&k.last.b?` — ${kdBandHtml(k.last.b,k.last.km)}`:''}</div>`;
    return shell(`${bar}${head}${body}`);
  }
  let body='';
  if(k.st==='guess'){
    body=`<div class="ldcard clcard"><div class="ldlast">الجولة ${mfLobbyNum((k.rd|0)+1)} · خمّن الدولة</div>
      <div class="clword" style="font-size:20px">؟</div>
      ${guesses?`<div class="kdgs">${guesses}</div>`:''}
      <div class="dd-helpers">${KD_HINTS.map((h,i)=>{const used=(k.hinted||[]).length;const st=i<used?'used':i===used?'next':'locked';return '<div class="dd-helper '+st+'"><b>'+esc(h.w||h[0]||('تلميح '+(i+1)))+'</b><small>'+(st==='used'?'اتفتح':st==='next'?'اللي جاي':'مقفول')+'</small></div>';}).join('')}</div>
      ${hintsHtml}
      ${my===k.t?`<div class="kdrow"><input class="mdin" id="kdq" placeholder="اسم الدولة" aria-label="اسم الدولة اللي بتخمّنها" autocomplete="off" list="kdls"><datalist id="kdls">${(window.COUNTRIES_AR||[]).map(c=>`<option value="${esc(c[0])}">`).join('')}</datalist><button class="btn" data-o="kdgo">خمّن</button></div>`:ddWait('دور '+esc((S.pl[k.t]||{}).n||'')+'... مستنيين تخمينه')}
      ${(()=>{const left=Math.max(0,Math.round(((k.hat||0)-(Date.now()+off))/1000));
        if(k.hv)return `<div class="kdhvote"><b>${esc(k.hv.by)} طلب تلميح</b><span>${k.hv.y} من ${S.pl.length} موافقين، ولازم أكتر من النص</span>${(k.hv.vl||[]).indexOf(ME.id)>=0?'<span>صوتك اتسجل، مستنيين الباقي</span>':'<div class="rvb"><button class="btn" data-o="kdhy" data-v="1">موافق ✓</button><button class="btn ghost" data-o="kdhy" data-v="0">لا ✗</button></div>'}</div>`;
        if(left>0)return `<div class="kdhlock">التلميح بيتفتح بعد <b id="kdhl"></b></div>`;
        const used=(k.hinted||[]).length;
        if(used>=KD_HINTS.length)return '<div class="kdhn">التلميحات خلصت</div>';
        return `${k.hvm?`<div class="kdhn">${esc(k.hvm)}</div>`:''}<div class="kdhb"><button class="btn ghost kdhbtn" data-o="kdhint">اطلب تلميح</button><small class="kdhn">${KD_HINTS.length-used} متاحين</small></div>`;})()}</div>`;
  }else if(k.st==='res'){
    const L=k.last||{};
    body=`<div class="ldcard clcard"><div class="dd-result res ${L.r?'good':'bad'}" role="status">${L.r?`${esc((S.pl[L.by]||{}).n||'')} خمّن صح: ${esc(L.n)}`:`<span class="cflw">${cflag(L.n)}${esc(L.n||'محدش خمّن')}</span>${L.b?(' — '+kdBandHtml(L.b,L.km)):''}`}</div>
      ${L.r?`<div class="ldlast">الدولة كانت <span class="cflw">${cflag(k.rev)}${esc(k.rev||'')}</span></div>`:''}
      ${host?'<div class="kdend"><button class="btn big" data-o="kdn">الجولة الجاية</button><button class="btn ghost" data-o="kdfin">نهاية اللعبة</button></div>':ddWait('مستني صاحب الغرفة يبدأ الجولة الجاية')}</div>`;
  }
  shell(`${ddGameHead('kd','خمّن الدولة السرية','الجولة',(k.rd|0)+1)}<div class="art-board">${bar}${head}${body}</div>`);
}

// ---------- views ----------
function remain(){if(!S||!S.ends)return 0;return Math.max(0,(S.ends-(Date.now()+off))/1000);}
function tmBar(){if(!S.tn)return '';const t=tmTotals(S.pl,S.tn);return `<div class="tmbar">${t.map((v,k)=>`<span class="tmc" style="background:${TM[k][1]}">${TM[k][0]} <b>${v}</b></span>`).join('')}</div>`;}
function sbHtml(){const my=myIndex();const all=S.pl.map((p,i)=>({p,i}));const top=S.pl.length>8?all.slice().sort((a,b)=>b.p.s-a.p.s).slice(0,5):all;const extra=S.pl.length>8&&my>=0&&!top.some(x=>x.i===my)?`<div class="sp cur"><span class="who">إنت: المركز ${all.slice().sort((a,b)=>b.p.s-a.p.s).findIndex(x=>x.i===my)+1} من ${S.pl.length}</span><b>${S.pl[my].s|0}</b></div>`:'';return tmBar()+`<div class="sb">${top.map(x=>x.p).map(p=>`<div class="sp ${p.i===ME.id?'cur':''}"><span class="who">${avh(p.a)}${esc(p.n)}</span><b>${p.s|0}</b></div>`).join('')}${extra}</div>`;}
function view(){
  const _sw=document.querySelector('.screens-wrap');const _sy=_sw?_sw.scrollTop:0;const _wy=window.scrollY||0;const _ph=H&&H.ph;
  view0();
  const h=H;const old=document.getElementById('jreq');if(old)old.remove();
  if(room&&room.host&&h&&h.ph!=='lobby'&&h.pending&&h.pending.length){
    const p=h.pending[0];const d=document.createElement('div');d.id='jreq';
    d.setAttribute('role','status');d.style.cssText='position:fixed;left:8px;right:8px;bottom:8px;z-index:var(--dd-z-banner,800);background:#fff;color:#151515;border:3px solid #151515;border-radius:12px;padding:8px;display:flex;gap:8px;align-items:center;font-weight:800;font-size:14px;box-shadow:3px 3px 0 #151515';
    d.innerHTML=`<span style="flex:1">${esc(p.name)} عايز يدخل اللعبة</span><button class="btn sm" data-o="ok" data-v="${esc(p.id)}">قبول</button><button class="btn sm ghost" data-o="no" data-v="${esc(p.id)}">رفض</button>`;
    document.body.appendChild(d);
  }
  if((H&&H.ph)===_ph){const _sw2=document.querySelector('.screens-wrap');if(_sw2&&_sy)_sw2.scrollTop=_sy;if(_wy)window.scrollTo(0,_wy);}else{const _sw3=document.querySelector('.screens-wrap');if(_sw3)_sw3.scrollTop=0;if(_wy)window.scrollTo(0,0);}
  hostPop();
  const rb=document.getElementById('reclaim');if(rb)rb.remove();
  if(room&&!room.host&&!gaveAway&&S&&S.hid&&S.hid===ME.id&&room.hid&&room.hid!==ME.id){
    const d=document.createElement('div');d.id='reclaim';
    d.setAttribute('role','status');d.style.cssText='position:fixed;top:8px;left:8px;right:8px;z-index:var(--dd-z-banner,800);display:flex;gap:8px;align-items:center;background:#fff3cf;color:#151515;border:3px solid #151515;border-radius:12px;padding:7px 9px;font-weight:800;font-size:13px;box-shadow:3px 3px 0 #151515';
    d.innerHTML='<span style="flex:1">الغرفة دي بتاعتك، بس صاحب الغرفة اتنقل. ترجّعها؟</span><button class="btn sm" data-o="reclaim">رجّعلي الغرفة</button>';
    document.body.appendChild(d);
  }
}
// ---------- changing the game without leaving the room ----------
function switchMode(m){
  const h=H;if(!h||!room||!room.host)return false;
  h.cfg.mode=m||'classic';
  h.ph='lobby';h.r=0;h.items=[];h.ans={};h.fakes={};h.votes={};h.opts=[];h.owners=[];h.right=-1;h.ends=0;h.lim=0;h.pending=[];
  h.rk=null;h.ld=null;h.kd=null;h.cl=null;h.qr=null;h.mia=null;h.ab=null;h.iw=null;h.iv=null;h.hel=null;h.gain=null;h.rounds=0;h.hostFree=0;
  h.players.forEach(p=>{p.score=0;p.right=0;p.hp={f:1,s:1,x:1};p.tm=undefined;});
  lobbyCfg.mode=h.cfg.mode;
  mine={};
  hostBroadcast();
  return true;
}
function modePicker(){
  if(!room||!room.host||!H)return;
  ddStyle();
  const T=window.MODE_TILES||{},order=['classic','qr','mia','rk','ld','cl','kd','ab'];
  const cur=(H.cfg&&H.cfg.mode)||'classic';
  const old=document.getElementById('mpick');if(old)old.remove();
  if(!document.getElementById('mpickcss')){
    const st=document.createElement('style');st.id='mpickcss';
    st.textContent='.mpg{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:10px 0 12px}.mpb{display:flex;flex-direction:column;gap:2px;align-items:flex-start;text-align:right;background:#fff;color:#151515;border:2px solid #151515;border-radius:12px;padding:8px 10px;font:inherit;box-shadow:2px 2px 0 #151515}.mpb b{font-size:13.5px;font-weight:900}.mpb small{font-size:10.5px;opacity:.65;font-weight:700}.mpb.on{background:#A6F03B}';
    document.head.appendChild(st);
  }
  const d=document.createElement('dialog');d.className='ddc';d.id='mpick';d.setAttribute('role','dialog');
  d.innerHTML='<div><h3>غيّر اللعبة</h3><p>نفس الغرفة ونفس الكود ونفس اللاعبين.</p><div class="mpg">'+
    order.filter(k=>T[k]).map(k=>`<button type="button" class="mpb${k===cur?' on':''}" data-m="${k}" aria-pressed="${k===cur}">${(window.ddEmblem&&ddEmblem(k,'dd-mp-emblem'))||''}<b>${esc(T[k].name)}</b><small>${esc(T[k].tag)}</small></button>`).join('')+
    '</div><button type="button" class="n">رجوع</button></div>';
  document.body.appendChild(d);
  const close=window.ddDialog?ddDialog(d,{initial:d.querySelector('.mpb.on')||d.querySelector('.mpb')}):()=>d.remove();
  d.querySelector('.n').onclick=()=>close();
  d.addEventListener('click',e=>{const b=e.target.closest('.mpb');if(!b)return;const m=b.dataset.m;close();switchMode(m);});
}
function view0(){
  if(!S||!room)return;
  const host=room.host;
  if(room.tv)return (S.mode==='rk'&&S.ph==='rk')?rkView(false,true):(S.mode==='ld'&&S.ph!=='lobby'&&S.ph!=='fin')?ldView(false,true):(S.mode==='cl'&&S.ph!=='lobby'&&S.ph!=='fin')?clView(false,true):(S.mode==='kd'&&S.ph!=='lobby'&&S.ph!=='fin')?kdView(false,true):tvView();
  if(S.ph!=='lobby')lobbySig='';
  if(X.catsOpen&&X.catsOpen())return;
  if(S.ph!=='lobby'||!S.mode==='ld'){document.getElementById('mfl-dialog')?.remove();mfLobbySeen=null;mfLobbyPanel='';}
  if(S.ph==='lobby')return S.mode==='ld'?mfLobby(host):lobbyRoom(host);
  if(S.ph==='fin')return finView();
  if(S.mode==='imp')return impView(host);
  if(S.mode==='qr')return qrView(host);
  if(S.mode==='mia')return miaView(host);
  if(S.mode==='kd')return kdView(host);
  if(S.mode==='ab')return abView(host);
  if(S.mode==='cl')return clView(host);
  if(S.mode==='ld')return ldView(host);
  if(S.mode==='rk')return rkView(host);
  const q=S.q,cat=window.catHtml?catHtml(q.c):String(CATS[q.c]||'').replace(/^[^\p{L}\p{N}]+/u,'');
  const meta=`<div class="qmeta"><span>${cat}</span>${dpO(q.d)}<bdi dir="ltr">${S.r+1}/${S.n}</bdi></div>`;
  const bar=(S.ph==='rv')?'':`<div class="art-time" role="timer" aria-label="الثواني المتبقية"><svg aria-hidden="true" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="8"/><path d="M12 7v5l3 2"/></svg><b id="art-time-value"></b><span>ث</span></div>${ddTimerBar()}`;
  let body='';
  if(S.ph==='q'){
    const my0=myIndex(),hm=my0>=0?(S.pl[my0].h||0):0,hd=mine.hide||[],U=mine.used||{};
    const hbar=mine.k===undefined?`<div class="llbox"><div class="llt">وسائل مساعدة</div><div class="llr"><button class="ll" data-o="help" data-v="f" aria-label="مساعدة 50/50: احذف اختيارين غلط" ${(hm&1)&&!U.f?'':'disabled'}><b class="llc">${(hm&1)&&!U.f?1:0}</b>${ddIc(DD_IC.target,18)} 50/50</button><button class="ll" data-o="help" data-v="s" aria-label="مساعدة تخطي السؤال" ${(hm&2)&&!U.s?'':'disabled'}><b class="llc">${(hm&2)&&!U.s?1:0}</b>${ddIc(DD_IC.skip,18)} تخطي</button><button class="ll" data-o="help" data-v="x" aria-label="مساعدة نقط مضاعفة" ${(hm&4)&&!U.x?'':'disabled'}><b class="llc">×2</b><span class="dd-chip-tag">×2</span> نقط مضاعفة</button></div></div>`:'';
    body=`${qbox(q.t)}<div class="opts">${S.o.map((o,k)=>`<button class="opt ${mine.k===k?'picked':''} ${hd.includes(k)?'gone':''}" data-o="ans" data-k="${k}" aria-pressed="${mine.k===k}" ${mine.k!==undefined||hd.includes(k)?'disabled':''}><span class="dd-ltr">${'أبجد'[k]||''}</span>${esc(o)}</button>`).join('')}</div>${hbar}${mine.k!==undefined?ddWait('اتسجلت إجابتك. مستني الباقي...'):'<button class="btn ghost big" data-o="idk" style="margin-top:10px">مش عارف</button>'}`;
  }else if(S.ph==='wr'){
    body=`${qbox(q.t)}${mine.fk?ddWait('إجابتك المضروبة: <b>'+esc(mine.fk)+'</b> — مستني الباقي...'):`<div class="panel center"><p>اكتب إجابة مزيفة مقنعة. الباقي هيشوفوها وسط الإجابة الصح.</p><div class="ans"><input id="ofake" maxlength="40" placeholder="إجابتك المضروبة" aria-label="إجابتك المضروبة" autocomplete="off"><button class="btn" data-o="fake">ابعت</button></div><div class="warn" role="alert">${mine.rej?'دي قريبة أوي من الإجابة الصح أو فاضية. اكتب حاجة تانية.':''}</div></div>`}`;
  }else if(S.ph==='vt'){
    const own=mine.fk||'';
    body=`${qbox(q.t)}<p class="center" style="color:var(--mut)">اختار الإجابة اللي شايفها صح</p><div class="opts">${S.o.map((o,k)=>{const isMine=own&&norm(o)===norm(own);return `<button class="opt ${mine.k===k?'picked':''}" data-o="vote" data-k="${k}" aria-pressed="${mine.k===k}" ${(mine.k!==undefined||isMine)?'disabled':''}><span class="dd-ltr">${'أبجد'[k]||''}</span>${esc(o)}${isMine?'<small>(إجابتك)</small>':''}</button>`}).join('')}</div>${mine.k!==undefined?ddWait('اتسجل اختيارك. مستني الباقي...'):''}`;
  }else if(S.ph==='rv'){
    const my=myIndex();
    const rows=S.pl.map((p,i)=>({p,i,pt:S.pt[i],pk:S.pk[i]})).sort((a,b)=>b.pt-a.pt);
    const opts=S.o.map((o,k)=>{let cls='opt';if(k===S.right)cls+=' right';else if(S.pk[my]===k)cls+=' wrong';const by=S.by&&S.by[k]&&S.by[k].length?`<small>كتبها: ${S.by[k].map(j=>esc(S.pl[j].n)).join('، ')}</small>`:(S.by&&k!==S.right?'<small>إجابة جاهزة من اللعبة</small>':'');const vs=S.pl.filter((p,i)=>S.pk[i]===k).map(p=>esc(p.n));return `<div class="${cls}" style="cursor:default">${esc(o)}${k===S.right?'<small class="art-reveal-icon">الإجابة الصح</small>':S.pk[my]===k?'<small class="art-reveal-icon">إجابتك</small>':''}${by}${vs.length?`<small>اختارها: ${vs.join('، ')}</small>`:''}</div>`}).join('');
    const ok=S.pt[my]>0;
    body=`${qbox(q.t)}<div class="opts">${opts}</div><div class="dd-result res ${ok?'good':'bad'}" role="status">${S.pk[my]<0?(S.sk&&S.sk[my]?'استخدمت تخطي. ':'ملحقتش تجاوب. '):''}${ok?`صح! +${mfLobbyNum(S.pt[my])} نقطة${S.ps&&S.ps[my]?` (أساسي ${mfLobbyNum(S.pb[my])} + سرعة ${mfLobbyNum(S.ps[my])})`:''}${S.dx&&S.dx[my]?' (×2)':''}`:'مفيش نقط الجولة دي'}</div>
    <div class="rank" ${rows.length>2?'tabindex="0" role="region" aria-label="ترتيب الجولة"':''}>${rows.map(x=>`<div class="rk"><span class="who">${avh(x.p.a)}${esc(x.p.n)}</span><span>+${x.pt|0}</span></div>`).join('')}</div>${room.host?'<button class="btn big" data-o="skip">التالي</button>':'<div class="center" style="color:var(--mut)">الجولة الجاية بعد ثواني...</div>'}`;
  }
  const hb=host?hostBoard():'';
  shell(`${ddGameHead('classic','سرعة + أدرينالين','السؤال',((S.r|0)+1)+' / '+(S.n|0))}<section class="art-round${S.ph==='rv'?' art-reveal':''}">${sbHtml()}${meta}${bar}${body}${hb}</section>`,{scrollKey:`round:${S.r}:${S.ph}`});
  updateBar();
}
function hostBoard(){
  if(!mine.hb)return `<div class="hbw"><button class="btn sm ghost" data-o="hb" aria-expanded="false">لوحة المضيف</button></div>`;
  return `<div class="hbw hbo"><button class="btn sm ghost" data-o="hb" aria-expanded="true">إخفاء اللوحة ▲</button><div class="hbr"><button class="btn sm" data-o="hskip">تخطي السؤال</button><button class="btn sm ghost" data-o="hend">إنهاء اللعبة</button><button class="btn sm ghost" data-o="closeall">اقفل الغرفة</button></div>${S.pl.filter(p=>p.i!==ME.id).map(p=>`<div class="rk"><span class="who">${avh(p.a)}${esc(p.n)}</span><button class="btn sm ghost" data-o="kick" data-v="${esc(p.i)}" aria-label="طرد ${esc(p.n)}">طرد ${ddIc(DD_IC.x,14)}</button></div>`).join('')||'<small>مفيش لاعبين تانيين</small>'}</div>`;
}
function hostKick(id){const h=H,i=h.players.findIndex(p=>p.id===id);if(i<=0)return;h.players.splice(i,1);delete h.ans[id];if(h.fakes)delete h.fakes[id];if(h.votes)delete h.votes[id];
  if(h.rk){const r=h.rk;if(r.own)r.own=r.own.map(o=>o===i?-1:(o>i?o-1:o));if(r.turn>i)r.turn--;if(r.turn>=h.players.length)r.turn=0;}
  if(h.ld){const r=h.ld;if(r.turn>i)r.turn--;if(r.starter>i)r.starter--;if(r.turn>=h.players.length)r.turn=0;if(r.starter>=h.players.length)r.starter=0;if(r.rev&&r.rev.dice)r.rev.dice.splice(i,1);}
NET.send({t:'kick',to:id,why:'صاحب الغرفة طردك.'});
  if(h.ph==='q'&&h.players.length&&h.players.every(p=>h.ans[p.id]))return hostReveal();
  if(h.ph==='wr'&&h.players.length&&h.players.every(p=>h.fakes[p.id]))return hostVoteStart();
  if(h.ph==='vt'&&h.players.length&&h.players.every(p=>h.votes[p.id]!==undefined))return hostReveal();
  hostBroadcast();}
function hostAbsent(){const h=H;if(!h||!h.pr)return [];return h.players.filter(p=>!p.bot&&p.id!==ME.id&&h.pr.indexOf(p.id)<0);}
function hostTakeover(oldId,newId){const h=H;if(!h||h.ph==='lobby'||h.ph==='fin')return;const pi=h.pending.findIndex(x=>x.id===newId);const p=h.players.find(x=>x.id===oldId);if(pi<0||!p||oldId===ME.id)return;
  h.pending.splice(pi,1);p.id=newId;
  ['ans','fakes','votes','hel'].forEach(k=>{if(h[k]&&Object.prototype.hasOwnProperty.call(h[k],oldId)){h[k][newId]=h[k][oldId];delete h[k][oldId];}});
  if(Array.isArray(h.owners))h.owners=h.owners.map(a=>Array.isArray(a)?a.map(x=>x===oldId?newId:x):a);
  if(h.ld&&h.ld.dice&&h.ld.dice[oldId]){h.ld.dice[newId]=h.ld.dice[oldId];delete h.ld.dice[oldId];}
  NET.send({t:'kick',to:oldId,why:'اللاعب ده دخل من جهاز تاني.'});hostBroadcast();}
function hostPop(){
  const h=H;if(!room||!room.host||!h||h.ph==='lobby'||h.ph==='fin'||room.tv||(X.catsOpen&&X.catsOpen())){['hpb','hpp'].forEach(i=>{const e=document.getElementById(i);if(e)e.remove();});return;}
  const ab=hostAbsent(),abIds=ab.map(p=>p.id);
  const ic='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5"/><path d="M16 5.2a3 3 0 0 1 0 5.6M18 14.8c1.7.7 3 2.4 3 5.2"/></svg>';
  const b=document.createElement('button');b.id='hpb';b.setAttribute('data-o','hp');b.setAttribute('aria-label','اللاعبين');
  b.setAttribute('aria-expanded',hpOpen?'true':'false');b.style.cssText='position:fixed;top:66px;right:6px;z-index:var(--dd-z-banner,800);width:36px;height:36px;border:3px solid #151515;border-radius:10px;background:#fff;color:#151515;display:flex;align-items:center;justify-content:center;padding:0;box-shadow:2px 2px 0 #151515';
  b.innerHTML=ic+((h.pending.length||ab.length)?`<i style="position:absolute;top:-7px;left:-7px;min-width:16px;height:16px;border-radius:8px;background:${h.pending.length?'#e8402c':'#ffd23f'};color:${h.pending.length?'#fff':'#151515'};border:2px solid #151515;font:800 10px/12px inherit;font-style:normal;text-align:center">${h.pending.length||ab.length}</i>`:'');
  let d=null;
  if(hpOpen){
  const x='<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  const pend=h.pending.map(q=>`<div class="hpr hpq"><span class="hpn">${esc(q.name)} <small>عايز يدخل</small></span><span class="hpa"><button class="btn sm" data-o="ok" data-v="${esc(q.id)}">قبول</button><button class="btn sm ghost" data-o="no" data-v="${esc(q.id)}">رفض</button></span>${ab.map(a=>`<button class="btn sm ghost hps" data-o="same" data-v="${esc(q.id)}" data-w="${esc(a.id)}">نفس ${esc(a.name)} (${a.score|0} نقطة)</button>`).join('')}</div>`).join('');
  const rows=h.players.map(p=>{const away=abIds.indexOf(p.id)>=0;return `<div class="hpr"><span class="hpn">${avh(p.av||'','avl')}<b>${esc(p.name)}</b>${p.id===ME.id?' <small>(انت)</small>':''}${away?' <em>مش متصل</em>':''}</span>${p.id===ME.id||p.bot&&false?'':`<button class="btn sm ghost hpk" data-o="kick" data-v="${esc(p.id)}" aria-label="طرد ${esc(p.name)}">${x}</button>`}</div>`}).join('');
  d=document.createElement('div');d.id='hpp';d.onclick=e=>{if(e.target===d){hpOpen=false;view();const b=document.getElementById('hpb');if(b)b.focus();}};
  d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.setAttribute('aria-label','اللاعبين');d.style.cssText='position:fixed;inset:0;z-index:var(--dd-z-dialog,1100);background:rgba(21,21,21,.55);display:flex;align-items:center;justify-content:center;padding:12px';
  d.innerHTML=`<style>#hpp .hpc{background:#fff;color:#151515;border:3px solid #151515;border-radius:14px;box-shadow:4px 4px 0 #151515;width:100%;max-width:340px;max-height:78vh;overflow:auto;padding:10px}html.dk #hpp .hpc{background:#25252d;color:#f1ede2;border-color:#f1ede2;box-shadow:4px 4px 0 #f1ede2}#hpp h3{margin:0 0 6px;font-size:16px;display:flex;justify-content:space-between;align-items:center}#hpp .hpr{display:flex;flex-wrap:wrap;gap:6px;align-items:center;justify-content:space-between;padding:6px 0;border-top:2px dashed rgba(128,128,128,.4)}#hpp .hpn{display:flex;align-items:center;gap:6px;font-weight:800;font-size:14px;min-width:0}#hpp .hpn b{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:120px}#hpp .hpn em{font-style:normal;font-size:11px;background:#ffd23f;color:#151515;border:2px solid #151515;border-radius:8px;padding:0 5px}#hpp .hpa{display:flex;gap:6px}#hpp .hps{flex:1 1 100%;font-size:12px}#hpp .hpn .avl{width:28px;height:28px}#hpp .hpk{padding:4px 8px}</style><div class="hpc" data-o="hpin"><h3><span>اللاعبين</span><button class="btn sm ghost" data-o="hp0" aria-label="قفل">${x}</button></h3>${pend}${rows}</div>`;
  }
  const sig=b.outerHTML+(d?d.innerHTML:'');
  if(window.__hpsig===sig&&document.getElementById('hpb')&&!!document.getElementById('hpp')===!!d)return;
  window.__hpsig=sig;
  const ae=document.activeElement,oldPanel=document.getElementById('hpp');
  const focusKey=(hpOpen&&oldPanel&&ae&&oldPanel.contains(ae)&&ae.dataset&&ae.dataset.o)
    ?ae.dataset.o+'|'+(ae.dataset.v||''):'';
  ['hpb','hpp'].forEach(i=>{const e=document.getElementById(i);if(e)e.remove();});
  const hostBar=document.querySelector('html.art .art-round .hbw');
  if(hostBar)hostBar.appendChild(b);else document.body.appendChild(b);
  if(d)document.body.appendChild(d);
  if(focusKey&&d){const [fo,fv]=focusKey.split('|');
    const n=d.querySelector('[data-o="'+fo+'"]'+(fv?'[data-v="'+fv+'"]':''));
    if(n)try{n.focus({preventScroll:true});}catch(e){}}
}
// The night-city scene is the Mafia lobby only. Room controls reuse the existing actions.
const mfLobbySvg=(path,size=16)=>`<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6">${path}</svg>`;
const mfLobbyGear=mfLobbySvg('<path d="M2 4h12M2 8h12M2 12h12"/><path d="M5 2v4m6 0v4m-5 0v4" stroke-width="2.4"/>');
const mfLobbyPlus=mfLobbySvg('<path d="M3 8h10M8 3v10"/>');
const mfLobbyPlay=mfLobbySvg('<path fill="currentColor" stroke="none" d="M3 8l9-5v10z"/>');
const mfLobbySky=`<svg class="mfl-sky" aria-hidden="true" viewBox="0 0 320 146" preserveAspectRatio="xMidYMid slice" shape-rendering="crispEdges"><path fill="#29374b" d="M20 26h9v-8h24v8h9v9h8v25h-8v9h-9v8H29v-8h-9v-9h-8V35h8z"/><path fill="#fff0aa" d="M28 29h8v-8h16v8h8v8h8v19h-8v8h-8v8H35v-8h-8v-8h-8V37h9z"/><path fill="#edb766" d="M20 46h16v8h8v10h-9v-8H20zm26-17h13v9H46z"/><path fill="#203244" d="M0 116h10v-15h13v-19h14v19h18v17h11v-13h28v12h12V93h20v-9h19v15h23v15h15V87h9v-8h20v8h14v36h20V91h13V73h7V62h4v11h12v33h13v-7h15v20h10v27H0z"/><path fill="#ab8351" d="M8 113h5v5H8zm18-14h5v5h-5zm90 4h6v4h-6zm14-12h4v5h-4zm64-2h5v4h-5zm19 11h5v5h-5zm46-17h6v5h-6zm14 14h5v5h-5zm31 13h5v5h-5z"/><path fill="#efbd7d" d="M94 22h3v3h-3zm99 3h4v4h-4zm98 17h4v4h-4zM82 56h4v3h-4zm244 1h3v3h-3z"/></svg>`;
let mfLobbySeen=null,mfLobbyPanel='';
const mfLobbyNum=n=>String(isFinite(Number(n))?Number(n):0).replace(/\d/g,d=>'0123456789'[d]);
function mfLobby(host){
  const dice=S.mode==='ld',min=dice?2:5,max=dice?LDMAX:16,modeTitle='كذّاب الزهر';
  const n=S.pl.length,cap=Math.min(S.mp||max,max),ready=S.pl.filter(p=>!p.b).length>=min,dt=dice?(S.lt||30):60;
  const owner=hostPid(),players=new Map(S.pl.map(p=>[p.i,p]));
  const prev=mfLobbySeen?.code===S.code&&mfLobbySeen.mode===S.mode?mfLobbySeen.slots:null;
  const slots=Array.from({length:cap},(_,i)=>players.has(prev?.[i])?prev[i]:null);
  const placed=new Set(slots.filter(Boolean));
  for(const id of players.keys()){if(!placed.has(id)){const i=slots.indexOf(null);if(i<0)slots.push(id);else slots[i]=id;}}
  const cols=cap<=6?3:cap<=12?4:6;
  // Every window for the configured max stays on screen at once, so the panel never scrolls.
  const visible=cap;
  const cfg=host&&H?H.cfg:null,requests=host&&H?H.pending:[];
  // Bottom row sits on one line at every capacity: the seat nearest the camera used to hang lower than its neighbours.
  const diceSeats=[[],[],[[50,13],[50,85]],[[72,13],[28,13],[50,85]],[[73,13],[27,13],[27,85],[73,85]],[[77,13],[50,9],[23,13],[29,86],[50,86],[71,86]],[[79,13],[50,9],[21,13],[21,86],[50,86],[79,86]],[[78,13],[50,9],[22,13],[9,49],[22,86],[50,86],[78,86]],[[78,13],[50,9],[22,13],[9,49],[22,86],[50,86],[78,86],[91,49]]];
  const seats=slots.slice(0,visible).map((id,i)=>{
    const pos=dice?`style="--seat-x:${diceSeats[cap][i][0]}%;--seat-y:${diceSeats[cap][i][1]}%"`:'';
    const player=players.get(id);
    return player?`<div class="mfl-seat" role="listitem" ${pos} data-mfl-slot="${i}" data-mfl-player="${esc(id)}"><div class="mfl-portrait">${avh(player.a)}${id===owner?'<i class="mfl-host-mark" aria-label="المضيف"></i>':''}</div><b title="${esc(player.n)}">${esc(player.n)}</b></div>`:`<div class="mfl-seat mfl-empty" role="listitem" ${pos} data-mfl-slot="${i}" aria-label="${dice?'كرسي فاضي':'شباك فاضي'}"><div class="mfl-portrait" aria-hidden="true"><span></span></div><b>فاضي</b></div>`;
  }).join('');
  const panel=mfLobbyPanel==='settings'&&cfg?`<div class="mfl-sheet"><strong>وقت الدور</strong><div class="mfl-picks">${(dice?[20,30,45]:[45,60,90]).map(t=>`<button data-o="ldt" data-v="${t}" aria-pressed="${dt===t}">${mfLobbyNum(t)} ثانية</button>`).join('')}</div>${dice?`<div class="mfl-setting"><b>زهر لكل لاعب</b><span class="mfl-picks"><button data-o="lddice" data-v="3" aria-pressed="${cfg.ld===3}">${mfLobbyNum(3)}</button><button data-o="lddice" data-v="5" aria-pressed="${cfg.ld!==3}">${mfLobbyNum(5)}</button></span></div><div class="mfl-setting"><b>الواحد جوكر</b><span class="mfl-picks"><button data-o="ldjk" data-v="1" aria-pressed="${cfg.joker!==false}">نعم</button><button data-o="ldjk" data-v="0" aria-pressed="${cfg.joker===false}">لا</button></span></div><p class="center" style="color:var(--mut);font-size:12px;margin:2px 0 0">${cfg.joker===false?'الواحد وش عادي، والزايدة عليه مسموحة.':'الواحد بيحسب مع أي وش، ومينفعش تزايد على الواحات.'}</p>`:''}<div class="mfl-setting"><b>الحد الأقصى للاعبين</b><span class="mfl-picks"><button data-o="mp" data-v="-1" aria-label="قلّل الحد" ${cap<=Math.max(min,n)?'disabled':''}>−</button><b>${mfLobbyNum(cap)}</b><button data-o="mp" data-v="1" aria-label="زوّد الحد" ${cap>=max?'disabled':''}>+</button></span></div><strong>مين يقدر ينضم؟</strong><div class="mfl-picks"><button data-o="appr" data-v="0" aria-pressed="${!cfg.appr}">أي حد معاه الكود</button><button data-o="appr" data-v="1" aria-pressed="${!!cfg.appr}">بموافقتي</button></div><div class="mfl-picks"><button data-o="chgame">تغيير اللعبة</button><button data-o="closeall">اقفل الغرفة</button></div></div>`:mfLobbyPanel==='players'?`<div class="mfl-sheet"><strong>إدارة اللاعبين</strong>${requests.map(p=>`<div class="mfl-setting"><span>${esc(p.name)} عايز يدخل</span><span class="mfl-picks"><button data-o="ok" data-v="${esc(p.id)}">قبول</button><button data-o="no" data-v="${esc(p.id)}">رفض</button></span></div>`).join('')}${S.pl.map(p=>`<div class="mfl-setting"><b>${esc(p.n)}</b>${p.i===ME.id?'<button data-o="editme">تعديل اسمي وصورتي</button>':host&&p.i!==owner?`<button data-o="kick" data-v="${esc(p.i)}">شيل من الغرفة</button>`:''}</div>`).join('')}</div>`:mfLobbyPanel==='invite'?`<div class="mfl-sheet"><div class="mfl-picks"><button data-o="invite">شارك اللينك</button><button data-o="qr" aria-expanded="${qrOn}">${qrOn?'إخفاء QR':'إظهار QR'}</button></div>${qrOn?`<div class="mfl-qr">${qrHtml(joinUrl(),140)}<small>صوّر الكود عشان تدخل</small></div>`:''}${window.FR&&FR.box?FR.box():''}</div>`:'';
  const mflTools=`<div class="mfl-tools"><button data-o="mflpanel" data-v="players" aria-expanded="${mfLobbyPanel==='players'}">${host?'إدارة اللاعبين':'اللاعبين وتعديل اسمي'}${requests.length?` (${mfLobbyNum(requests.length)})`:''}</button><button data-o="leave">خروج</button></div>`;
  shell(`<section class="mfl ${dice?'ddl':''}">
    <div class="ddl-heading dd-hero">${(window.ddEmblem&&ddEmblem('ld'))||''}<small>غرفة لعب أونلاين</small><h1>كذّاب الزهر</h1></div><div class="ddl-meta"><span><b>${mfLobbyNum(n)} من ${mfLobbyNum(cap)}</b> لاعبين</span><b class="ddl-status ${n>=cap?'is-full':ready?'is-ready':''}"><i></i>${n>=cap?'الغرفة كاملة':ready?'جاهزين نبدأ':'مستنيين لاعبين'}</b></div><div class="ddl-stage" data-capacity="${cap}"><img class="ddl-model" src="assets/dice-poker-table.svg?v=1" alt="" draggable="false"><div class="mfl-strip" role="list" aria-label="كراسي اللاعبين">${seats}</div></div>
    <div class="mfl-code"><button type="button" class="mfl-code-copy" data-o="copycode" aria-label="كود الغرفة ${esc(S.code)}، دوس للنسخ"><small>كود الغرفة — دوس للنسخ</small><b class="code" dir="ltr">${esc(S.code)}</b></button><button data-o="mflpanel" data-v="invite" aria-expanded="${mfLobbyPanel==='invite'}">${mfLobbyPlus} دعوة</button></div>
    ${dice?'':`<div class="mfl-roster"><div class="mfl-roster-head"><h2>أهل الحارة</h2><span aria-live="polite" aria-atomic="true"><b>${mfLobbyNum(n)}</b> في الغرفة · الحد ${mfLobbyNum(cap)}</span></div><div class="mfl-strip" role="list" aria-label="شبابيك اللاعبين" data-cols="${cols}">${seats}</div><div class="mfl-street" aria-hidden="true"></div></div>`}
    ${dice?'':`<div class="mfl-note"><span class="mfl-signal ${ready?'':'mfl-hold'}"><i></i>${ready?'جاهزين نبدأ':'اللعبة محتاجة 5 لاعبين'}</span><span>${esc((S.pl.find(p=>p.i===owner)||{}).n||'')} <small>المضيف</small></span></div>`}
    ${host?`<button class="mfl-config" data-o="mflpanel" data-v="settings" aria-expanded="${mfLobbyPanel==='settings'}"><span>${mfLobbyGear} الإعدادات</span><b>${dice?'الدور':'النقاش'}: ${mfLobbyNum(dt)} ثانية</b></button>`:`<div class="mfl-guestconfig">${dice?'وقت الدور':'وقت النقاش'} <b>${mfLobbyNum(dt)} ثانية</b></div>`}
    ${dice?mflTools:''}
    ${host?`<button class="mfl-start" data-o="start" ${ready?'':'disabled'}>${mfLobbyPlay} ابدأ اللعبة</button>${ready?'':`<p class="mfl-start-why">محتاجين ${mfLobbyNum(min)} لاعبين على الأقل عشان نبدأ — دلوقتي ${mfLobbyNum(n)}.</p>`}<button class="btn ghost mfl-chgame" data-o="chgame">تغيير اللعبة</button>`:'<div class="mfl-wait">مستني صاحب الغرفة يبدأ</div>'}
    ${dice?'':mflTools}
  </section>`);
  mfLobbySeen={code:S.code,mode:S.mode,slots};
  const strip=app().querySelector('.mfl-strip');
  if(strip&&prev){
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
      strip.querySelectorAll('[data-mfl-slot]').forEach(el=>{
        const i=Number(el.dataset.mflSlot),before=prev[i],after=slots[i];
        if(before===after)return;
        if(after){el.firstElementChild.animate([{filter:'brightness(.38)',boxShadow:'none'},{filter:'brightness(1.35)',boxShadow:'0 0 15px 4px #ffc46c95',offset:.4},{filter:'brightness(1)',boxShadow:'0 0 10px #ffad5050'}],{duration:620,easing:'ease-out'});}
        else if(before){el.firstElementChild.animate([{backgroundColor:'#e4a757',boxShadow:'0 0 12px #ffc46c80'},{backgroundColor:'#17222b',boxShadow:'none'}],{duration:360,easing:'ease-out'});}
      });
    }
  }
  const sheet=document.getElementById('mfl-dialog');
  if(!panel){if(sheet){const back=sheet.__ddReturn;sheet.close();sheet.remove();
    const target=(back&&back.isConnected)?back:document.querySelector('[data-o="mflpanel"]');
    if(target)try{target.focus({preventScroll:true});}catch(e){}}return;}
  if(sheet&&sheet.dataset.content===panel)return;
  const dlg=sheet||document.createElement('dialog');dlg.id='mfl-dialog';dlg.className='mfl-dialog';dlg.dataset.content=panel;
  const ae=document.activeElement;
  const focusKey=(sheet&&ae&&sheet.contains(ae)&&ae.dataset&&ae.dataset.o)
    ?ae.dataset.o+'|'+(ae.dataset.v||''):'';
  dlg.innerHTML=`<div class="mfl-dialog-head"><b>${mfLobbyPanel==='settings'?'إعدادات '+modeTitle:mfLobbyPanel==='players'?'اللاعبين':'دعوة للغرفة'}</b><button data-o="mflpanel" data-v="${mfLobbyPanel}" aria-label="قفل">×</button></div>${panel}`;
  if(!sheet){dlg.__ddReturn=document.activeElement;document.body.appendChild(dlg);
    dlg.addEventListener('cancel',e=>{e.preventDefault();mfLobbyPanel='';qrOn=false;view();});dlg.showModal();
    const first=dlg.querySelector('.mfl-dialog-head button');if(first)first.focus();}
  else if(focusKey){const [fo,fv]=focusKey.split('|');
    const n=dlg.querySelector('[data-o="'+fo+'"]'+(fv?'[data-v="'+fv+'"]':''));
    if(n)try{n.focus({preventScroll:true});}catch(e){}}
  if(mfLobbyPanel==='invite'&&window.FR&&FR.fill)FR.fill();
}
let lobbySig='';
function lobbyRoom(host){
  const c=lobbyCfg,hc=H?H.cfg:c;
  const sig=S.pl.map(p=>p.i).join(',');
  let animCls='';
  if(sig!==lobbySig){animCls=lobbySig?' anjoin':' anin';lobbySig=sig;}
  const cfgHtml=host?`<h3 id="rsettings">اللعبة</h3><div class="mlabel"><b>${((window.MODE_TILES||{})[hc.mode]||{}).name||''}</b>${host?'<button class="link" data-o="chgame">تغيير اللعبة</button>':''}</div>
  ${host?`<div class="mlabel" style="margin-top:6px"><b>صاحب الغرفة</b><button class="link" data-o="givelist">سلّم الغرفة</button></div>`:''}
  ${hc.mode==='ab'?`<h3>الفورمات ثابت</h3><div class="dd-fixed"><span>5 جولات</span><span>90 ثانية</span><span>8 خانات</span><span>تعليم 5 / 10</span></div><p class="center" style="color:var(--mut);font-size:13px">حرف واحد و8 خانات: ولد، بنت، جماد، نبات، أكلة، حيوان، دولة، وظيفة. اللي يخلّص يدوس «أتوبيس كومبليت!» والكل يقف، وصاحب الغرفة يعلّم كل إجابة 5 ولا 10.</p>`:hc.mode==='qr'?`<h3>عدد الأسئلة</h3><div class="srow slider"><span class="lb"><span class="e"></span>عدد الأسئلة</span><span class="stepper"><button data-o="orngstep" data-v="-1" aria-label="قلّل عدد الأسئلة">−</button><b id="orv" role="status">${mfLobbyNum(Math.max(3,Math.min(8,(hc.qn|0)||5)))}</b><button data-o="orngstep" data-v="1" aria-label="زوّد عدد الأسئلة">+</button></span></div><input type="range" id="orng" data-cfg="qn" min="3" max="8" step="1" value="${Math.max(3,Math.min(8,(hc.qn|0)||5))}" aria-hidden="true" tabindex="-1" style="display:none"><p class="center" style="color:var(--mut);font-size:13px">من 3 لـ 8 أسئلة، كل سؤال 45 ثانية. سؤال برقم، وكل واحد يخمّن، والأقرب للرقم الصح يكسب نقط أكتر.</p>`:hc.mode==='mia'?`<h3>إزاي بتتلعب</h3><p class="center" style="color:var(--mut);font-size:13px">واحد فيكم مش عارف الاسم، والباقي شايفينه ويلمّحوا بكلمة واحدة بالدور لحد ما يخمّنه. كل جولة حد تاني بيبقى هو اللي بيخمّن.</p>`:hc.mode==='rk'?`<h3>الفئات <small style="font-weight:700">(من فئة لـ ${((window.__rk||{}).RCATS||[]).filter(c=>c[0]!=='all').length})</small></h3><div class="chips"><button class="chip ${(hc.rcs||[]).length?'':'on'}" data-o="rkc" data-v="all" aria-pressed="${!(hc.rcs||[]).length}">عشوائي</button>${((window.__rk||{}).RCATS||[]).filter(c=>c[0]!=='all').map(([k,n])=>`<button class="chip ${(hc.rcs||[]).indexOf(k)>=0?'on':''}" data-o="rkc" data-v="${k}" aria-pressed="${(hc.rcs||[]).indexOf(k)>=0}">${window.catLabel?catLabel(n):n}</button>`).join('')}</div><p class="center" style="color:var(--mut);font-size:13px">${(hc.rcs||[]).length?(hc.rcs||[]).length+' فئة مختارة، والقايمة بتطلع من الفئات دي':'عشوائي من كل الفئات'}</p><h3>وقت دور كل لاعب</h3><div class="chips">${[15,30,45,60,90].map(t=>`<button class="chip ${(hc.rt||30)===t?'on':''}" data-o="rkt" data-v="${t}" aria-pressed="${(hc.rt||30)===t}">${t} ثانية</button>`).join('')}</div><p class="center" style="color:var(--mut);font-size:13px">قايمة عشوائية، كل لاعب بالدور يكتب عنصر. الترتيب الأبعد بياخد نقط أكتر. مفيش قلوب، واللعبة بتخلص لما القايمة تتكمل.</p>`:hc.mode==='kd'?`<h3>التلميح بيتفتح بعد</h3><div class="chips">${[5,10,15].map(t=>`<button class="chip ${(hc.kdh||5)===t?'on':''}" data-o="kdh" data-v="${t}" aria-pressed="${(hc.kdh||5)===t}">${t} دقايق</button>`).join('')}</div><p class="center" style="color:var(--mut);font-size:13px">التلميح مش بيبان في الأول. العدّاد بيبدأ من أول كل جولة، وبعد الوقت ده أي حد في الروم يطلب تلميح، والروم كلها بتصوّت موافق ولا لا، والأغلبية اللي بتقرر، والتلميح بيبان للكل.</p><h3>إزاي بتتلعب</h3><p class="center" style="color:var(--mut);font-size:13px">اللعبة بتختار دولة سرية، وكل اللاعبين بيخمنوا أسماء دول عليها. كل تخمين بيرجع بمسافة: قريب جدا، قريب، بعيد، بعيد خالص. في 4 مساعدات تقدر تطلبها (الموقع، القارة، كأس العالم، جغرافيا) وكل واحدة مرة واحدة في الجولة. أول واحد يخمن صح بياخد نقط أكتر كل ما خمن قبل كده أقل. الدولة مبتظهرش على تليفونات حد غير في آخر الجولة. من 2 لـ 8 لاعبين.</p>`:hc.mode==='cl'?`<h3>إزاي بتتلعب</h3><p class="center" style="color:var(--mut);font-size:13px">بالدور كل لاعب بيضيف حرف على اسم دولة. أي حد في دوره يقدر يقول «مش دولة» لو شايف إن الحروف دي مش بداية أي دولة: لو معاه حق اللي قبله بيخسر قلب، ولو الحروف ليها دول هو بيخسر قلب. لما اسم الدولة يكتمل، اللي بعده لازم يكتب عاصمتها. كل واحد معاه 4 قلوب، واللي قلوبه تخلص يخرج، وآخر واحد بيفضل هو اللي يكسب. من 3 لـ 8 لاعبين.</p>`:hc.mode==='ld'?`<div class="srow"><span class="lb">وقت الدور</span></div><div class="chips">${[20,30,45].map(t=>`<button class="chip ${(hc.lt||30)===t?'on':''}" data-o="ldt" data-v="${t}" aria-pressed="${(hc.lt||30)===t}">${t} ثانية</button>`).join('')}</div><div class="srow"><span class="lb">زهر لكل لاعب</span></div><div class="chips">${[3,5].map(v=>`<button class="chip ${((hc.ld===3)?3:5)===v?'on':''}" data-o="lddice" data-v="${v}" aria-pressed="${((hc.ld===3)?3:5)===v}">${v} زهر</button>`).join('')}</div><div class="srow"><span class="lb">الواحد جوكر</span></div><div class="chips"><button class="chip ${hc.joker!==false?'on':''}" data-o="ldjk" data-v="1" aria-pressed="${hc.joker!==false}">شغال</button><button class="chip ${hc.joker===false?'on':''}" data-o="ldjk" data-v="0" aria-pressed="${hc.joker===false}">مقفول</button></div><p class="center" style="color:var(--mut);font-size:13px">كل لاعب معاه 3 أو 5 زهر سري على تليفونه، حسب إعداد الغرفة. بالدور كل واحد يزايد على عدد وش معيّن على الترابيزة كلها، أو يقول «كذّاب!». اللي يخسر بيشيل زهرة، واللي يخلص زهره يخرج. لو «الواحد جوكر» شغال، الواحات بتحسب أي وش ومينفعش تزايد عليها؛ ولو مقفول، الواحد وش عادي والزايدة عليه مسموحة. من 2 لـ 8 لاعبين.</p>`:`<h3>وضع الجمهور </h3><div class="seg" style="width:100%"><button class="${hc.crowd?'':'on'}" data-o="crowd" data-v="0" aria-pressed="${!hc.crowd}" style="flex:1">عادي (16)</button><button class="${hc.crowd?'on':''}" data-o="crowd" data-v="1" aria-pressed="${!!hc.crowd}" style="flex:1">جمهور (20)</button></div>
  <h3>الفئات</h3><div class="srow"><span class="lb"><span class="e"></span>${hc.cats.length?mfLobbyNum(hc.cats.length)+' من 6 فئات مختارة':'ماختارتش فئات لسه'}</span><button class="btn sm ghost" data-o="cats">${hc.cats.length?'تعديل':'اختار'}</button></div>
  <h3>عدد الأسئلة</h3><div class="srow slider"><span class="lb"><span class="e"></span>عدد الأسئلة</span><span class="stepper"><button data-o="orngstep" data-v="-1" aria-label="قلّل عدد الأسئلة">−</button><b id="orv" role="status">${mfLobbyNum(hc.n)}</b><button data-o="orngstep" data-v="1" aria-label="زوّد عدد الأسئلة">+</button></span></div><input type="range" id="orng" min="10" max="30" step="1" value="${hc.n|0}" aria-hidden="true" tabindex="-1" style="display:none">
  `}<div class="srow"><span class="lb"><span class="e"></span>الحد الأقصى للاعبين</span><span class="stepper"><button data-o="mp" data-v="-1" aria-label="قلّل الحد الأقصى للاعبين">−</button><b role="status">${hc.maxP|0}</b><button data-o="mp" data-v="1" aria-label="زوّد الحد الأقصى للاعبين">+</button></span></div>
  <h3>مين يقدر ينضم؟</h3><div class="seg" style="width:100%"><button class="${hc.appr?'':'on'}" data-o="appr" data-v="0" aria-pressed="${!hc.appr}" style="flex:1">أي حد معاه الكود</button><button class="${hc.appr?'on':''}" data-o="appr" data-v="1" aria-pressed="${!!hc.appr}" style="flex:1">بموافقتي</button></div>`
  :`<p class="center">${S.mode==='kd'?'كولدر • '+mfLobbyNum(S.pl.length)+' لاعبين • أول جولة':S.mode==='cl'?'حروف الدول • '+mfLobbyNum(S.pl.length)+' لاعبين • 4 قلوب':S.mode==='ld'?'كذّاب الزهر • '+mfLobbyNum(S.lt||30)+' ثانية للدور • 5 زهر لكل لاعب':S.mode==='rk'?'رتّب القايمة • '+((S.rcs||[]).map(k=>{const n=(((window.__rk||{}).RCATS||[]).find(c=>c[0]===k)||[0,''])[1];return window.catLabel?catLabel(n):n;}).filter(Boolean).join(' • ')||'عشوائي')+' • '+mfLobbyNum(S.rt||30)+' ثانية للدور':S.mode==='ab'?'أتوبيس كومبليت • 5 جولات • 8 خانات':S.mode==='mia'?'مين أنا • '+mfLobbyNum(S.pl.length)+' لاعبين':(S.mode==='imp'?'برا السرب':S.mode==='bluff'?'بلوف':'سباق إجابات')+' • '+mfLobbyNum(S.n)+' سؤال • '+mfLobbyNum(S.cats.length)+' فئة'+(S.tn?' • '+mfLobbyNum(S.tn)+' فرق':'')}</p>`;
  const mp=S.mp||16;const seats=Math.max(0,mp-S.pl.length);
  shell(`${ddHero(S.mode)}<section class="dd-sec dd-code-card"><div class="roomc${animCls}"><div class="rc-label">كود الغرفة — ابعته للشلّة</div><button type="button" class="rc-code" data-o="copycode" aria-label="كود الغرفة ${esc(S.code)}، دوس للنسخ">${esc(S.code)}</button><div class="rb3"><button class="rbb lime" data-o="invite"><span class="ic"></span><b>دعوة</b></button><button class="rbb" data-o="qr" aria-expanded="${qrOn}"><span class="ic"></span><b>QR</b></button></div>${qrOn?`<div class="qr">${qrHtml(joinUrl(),168)}<small>صوّر الكود بالكاميرا عشان تدخل</small></div>`:''}</div>
  </section><section class="dd-sec dd-players-sec"><h3 class="hrow">اللاعيبة <i>${mfLobbyNum(S.pl.length)} من ${mfLobbyNum(mp)}</i></h3><div class="plist">${S.pl.map((p,i)=>`<div class="pl" style="--i:${i}">${avh(p.a,'avl')}<b>${esc(p.n)}</b>${S.tn&&p.tm!==undefined?`<button class="tmb" style="background:${TM[p.tm][1]}" ${host?`data-o="tm" data-v="${esc(p.i)}" aria-label="غيّر فريق ${esc(p.n)}، حاليا ${TM[p.tm][0]}"`:`disabled aria-label="فريق ${esc(p.n)}: ${TM[p.tm][0]}"`}>${TM[p.tm][0]}</button>`:''}${p.i===hostPid()?'<em>صاحب الغرفة</em>':p.b?'<em class="rd">بوت</em>':p.i===ME.id?'<em class="you">إنت</em>':'<em class="rd">جاهز</em>'}${p.i===ME.id?'<button class="kx pe" data-o="editme" aria-label="تعديل اسمي وصورتي"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4L19 9l-4-4L4 16z"/></svg></button>':''}${host&&i>0?`<button class="kx" data-o="kick" data-v="${esc(p.i)}" aria-label="طرد ${esc(p.n)}">${ddIc(DD_IC.x,14)}</button>`:(p.b&&p.o===ME.id?`<button class="kx" data-o="botx" data-v="${esc(p.i)}" aria-label="شيل ${esc(p.n)}">${ddIc(DD_IC.x,14)}</button>`:'')}</div>`).join('')}${seats>0?`<div class="empty">+ ${seats} أماكن فاضية</div>`:''}</div>
  ${host&&H.pending.length?`<h3>طلبات انضمام </h3><div class="rank">${H.pending.map(p=>`<div class="rk pend"><span class="who">${avh(p.av)}${esc(p.name)}</span><span style="display:flex;gap:6px"><button class="btn sm" data-o="ok" data-v="${esc(p.id)}">قبول</button><button class="btn sm ghost" data-o="no" data-v="${esc(p.id)}">رفض</button></span></div>`).join('')}</div>`:''}
  ${window.FR&&FR.box?FR.box():''}
  </section>${ddCrew()}${host?`<section class="dd-sec dd-settings-sec"><h3 class="hrow">إعدادات اللعبة والغرفة</h3>${cfgHtml}</section>`:`<section class="dd-sec dd-waiting"><div class="dd-wait-dots"><span></span><span></span><span></span></div><h3>مستني صاحب الغرفة يبدأ...</h3>${cfgHtml}</section>`}
  ${host?`<section class="dd-sec dd-start-sec"><div class="warn">${S.mode==='cl'&&S.pl.length<3?'حروف الدول محتاجة 3 لاعبين على الأقل':S.mode==='imp'&&S.pl.length<3?'اللعبة دي محتاجة 3 لاعبين على الأقل':S.pl.length<2?'استنى لاعب واحد على الأقل يدخل':S.tn&&new Set(S.pl.map(p=>p.tm)).size<2?'لازم فريقين فيهم لاعبين':!['imp','rk','ld','qr','mia','ab'].includes(S.mode)&&S.cats.length<1?'اختار فئة واحدة على الأقل':''}</div><button class="btn big" data-o="start" ${S.pl.length<2||(S.mode==='imp'&&S.pl.length<3)||(S.mode==='cl'&&S.pl.length<3)||(!['imp','rk','ld','cl','kd','qr','mia','ab'].includes(S.mode)&&S.cats.length<1)||(S.tn&&new Set(S.pl.map(p=>p.tm)).size<2)?'disabled':''}>ابدأ اللعبة</button><p style="color:var(--mut);font-size:13px">خلّي شاشتك مفتوحة طول اللعبة، لأن موبايلك هو اللي بيدير الغرفة.</p>`:ddWait('مستني صاحب الغرفة يبدأ...')}
  ${host?'</section>':''}<section class="dd-sec dd-secondary">${host?'<button class="btn ghost" data-o="closeall">اقفل الغرفة</button>':''}<button class="btn ghost" data-o="leave">خروج</button></section>`);
  if(window.FR&&FR.fill)setTimeout(FR.fill,0);
}
let tvT=null;
function tvCode(code){
  code=String(code||'').trim().toUpperCase();if(!/^[1-4][A-Z2-9]{4}$/.test(code))return false;
  leave(true);room={code,host:false,tv:true,t0:Date.now()};S=null;NET=connect(code);
  shell(`<div class="panel center"><div class="dd-big-icon">${ddIc(DD_IC.tv,36)}</div><h2>شاشة التلفزيون</h2><p>بدور على الغرفة ${esc(code)}...</p></div>`,);
  const ask=()=>{if(S||!room||!room.tv||room.sb)return;NET.send({t:'tv'});};ask();clearInterval(tvT);tvT=setInterval(ask,3000);return true;
}
function tvView(){
  const sb=`<div class="sb">${S.pl.slice().sort((a,b)=>b.s-a.s).slice(0,8).map(p=>`<div class="sp"><span class="who">${avh(p.a)}${esc(p.n)}</span><b>${p.s|0}</b></div>`).join('')}</div>`;
  const tmb=S.tn?tmBar():'';
  if(S.ph==='lobby'){return shell(`<div class="panel center tv"><h2>ادخل من موبايلك</h2><div class="roomc"><small>كود الغرفة</small><div class="code">${esc(S.code)}</div><div class="qr">${qrHtml(location.origin+location.pathname+'?r='+S.code,220)}</div></div><div class="plist">${S.pl.map((p,i)=>`<div class="pl">${avh(p.a,'avl')}<b>${esc(p.n)}</b></div>`).join('')}</div></div>`,);}
  if(S.ph==='fin'){const rows=S.pl.map(p=>p).sort((a,b)=>b.s-a.s);return shell(`<div class="panel center tv"><div class="dd-big-icon">${ddIc(DD_IC.trophy,36)}</div><h2>الفائز: ${esc(rows[0].n)}</h2><div class="rank">${rows.map((p,k)=>`<div class="rk"><span class="who">${k+1}. ${avh(p.a)}${esc(p.n)}</span><span>${p.s|0} نقطة</span></div>`).join('')}</div></div>`,);}
  const bar=ddTimerBar();
  if(S.mode==='imp'){
    const inner=S.ph==='id'?`<div class="qbox big">الموضوع: ${esc(S.th)}</div><p class="center">كل واحد يلمّح بكلمة واحدة بالدور... وبعدين التصويت</p>`:S.ph==='iv'?`<div class="qbox big">صوّتوا من موبايلاتكم: مين برا السرب؟</div>`:`<div class="qbox big">الكلمة كانت: <b>${esc(S.word)}</b></div><div class="dd-result res" role="status">${esc(S.pl[S.imp].n)} كان برا السرب! <span class="dd-chip-tag">برا السرب</span></div>`;
    return shell(`${S.ph==='ir'?'':bar}${tmb}${sb}${inner}`,);
  }
  const q=S.q;if(!q)return;
  const meta=`<div class="qmeta"><span>${window.catHtml?catHtml(q.c):String(CATS[q.c]||'').replace(/^[^\p{L}\p{N}]+/u,'')}</span>${dpO(q.d)}<span>${(S.r|0)+1}/${S.n|0}</span></div>`;
  let opts='';
  if(S.o&&S.ph!=='wr')opts=`<div class="opts">${S.o.map((o,k)=>`<div class="opt ${S.ph==='rv'&&k===S.right?'right':''}" style="cursor:default">${esc(o)}</div>`).join('')}</div>`;
  else opts='<p class="center">اللاعبين بيكتبوا إجابات مزيفة...</p>';
  shell(`<div class="tvboard">${S.ph==='rv'?'':bar}${tmb}${sb}${meta}${qbox(q.t)}${opts}</div>`,);
}
function impView(host){
  const my=myIndex(),isI=IW&&IW.r===S.r;const bar=ddTimerBar();
  const meta=`<div class="qmeta"><span>برا السرب</span><span>${esc(S.th||'')}</span><span>${(S.r|0)+1}/${S.rn|0}</span></div>`;
  let body='';
  if(S.ph==='id'){
    const w=isI?(IW.w?`<div class="qbox big">الكلمة السرية: <b>${esc(IW.w)}</b></div><p class="center">قول كلمة تلمّح بيها من غير ما تقولها صريح. خلّي بالك لا حد برا السرب يعرفها.</p>`:`<div class="qbox big">إنت اللي برا السرب! <span class="dd-chip-tag">برا السرب</span></div><p class="center">مش عارف الكلمة. اعرف الموضوع (${esc(IW.th||S.th)}) وحاول تتخفى بينهم.</p>`):'<p class="center">بيوصلك دورك...</p>';
    body=`${w}<p class="center" style="color:var(--mut)">كل واحد يلمّح بكلمة واحدة بالدور (بصوت عالي)، وبعدين صوّتوا مين برا السرب.</p>${host?'<button class="btn big" data-o="ivs">ابدأ التصويت</button>':''}`;
  }else if(S.ph==='iv'){
    const done=S.iv?S.iv:[];const mine1=mine.k;
    body=`<p class="center">مين برا السرب في رأيك؟</p><div class="opts">${S.pl.map((p,k)=>`<button class="opt ${mine1===k?'picked':''}" data-o="ivote" data-k="${k}" aria-pressed="${mine1===k}" ${mine1!==undefined||k===my?'disabled':''}>${avh(p.a)}${esc(p.n)}</button>`).join('')}</div>${mine1!==undefined?ddWait('مستني الباقي...'):''}`;
  }else{
    const imp=S.pl[S.imp];const caught=S.iv.filter(k=>k===S.imp).length;
    body=`<div class="qbox big">الكلمة كانت: <b>${esc(S.word)}</b></div><div class="dd-result res ${S.gain[S.imp]>0?'bad':'good'}" role="status">${esc(imp.n)} كان برا السرب! ${S.gain[S.imp]>0?'ونجح يتخفى':'واتكشف'}</div><div class="rank">${S.pl.map((p,i)=>`<div class="rk"><span class="who">${avh(p.a)}${esc(p.n)}${i===S.imp?' <span class="dd-chip-tag">برا السرب</span>':''}${S.iv[i]>=0?' ← '+esc(S.pl[S.iv[i]].n):''}</span><span>+${S.gain[i]|0}</span></div>`).join('')}</div>${host?'<button class="btn big" data-o="inx">التالي</button>':''}`;
  }
  shell(`${S.ph==='ir'?'':bar}${sbHtml()}${meta}${body}`);
}
function recStats(){try{if(!S||S.ph!=='fin'||S.__rec===S.rid+'|'+S.n)return;const key=(room&&room.code||'')+'|'+(S.pl.map(p=>p.s).join(','));if(window.__recKey===key)return;window.__recKey=key;
const me=S.pl.find(p=>p.i===ME.id);if(!me||S.pl.length<2)return;const st=X.store.get('stats',{gp:0,w:0,l:0,d:0,vs:{}});st.gp++;const best=Math.max(...S.pl.map(p=>p.s));const uniq=S.pl.filter(p=>p.s===best).length===1;
if(me.s===best&&uniq)st.w++;else if(me.s<best)st.l++;else st.d++;
S.pl.forEach(p=>{if(p.i===ME.id)return;const v=st.vs[p.n]||(st.vs[p.n]={w:0,l:0,d:0});if(me.s>p.s)v.w++;else if(me.s<p.s)v.l++;else v.d++;});X.store.set('stats',st);}catch(e){}}

function finArtPage(title,sub,rankRows){
  return `<div class="art-result-page"><svg aria-hidden="true" class="art-pixel" viewBox="0 0 96 77" shape-rendering="crispEdges"><path fill="#080808" d="M21 5h55v10h15v25H77v8H60v13h12v11H26V61h12V48H20v-8H7V15h14z"/><path fill="#fff" d="M26 10h44v22H59v11H37V32H26zM12 21h10v13H12zm64 0h10v13H76zM43 48h12v17h12v3H31v-3h12z"/><path fill="#080808" d="M47 12h4v8h8v5h-8v8h-4v-8h-8v-5h8z"/></svg><h1>${title}</h1>${sub?`<h2>${sub}</h2>`:''}<div class="rank">${rankRows}</div>${room.host?'<button class="btn big" data-o="again">العب تاني بنفس الغرفة</button>':ddWait('صاحب الغرفة ممكن يبدأ جولة جديدة...')}<button class="btn ghost" data-o="leave">خروج</button></div>`;
}

function finView(){
  recStats();
  if(S.mode==='kd'){const rows=S.pl.map((p,i)=>({p,i,s:p.s|0})).sort((a,b)=>b.s-a.s);
    return shell(finArtPage(rows.length>1&&rows[0].s===rows[1].s?'تعادل':'فوز!',
      (rows.length>1&&rows[0].s===rows[1].s)?'':'الفائز: '+esc(rows[0].p.n),
      rows.map((x,k)=>`<div class="rk"><span class="who">${k+1}. ${avh(x.p.a)}${esc(x.p.n)}${x.i===ME.id?' (أنت)':''}</span><span>${x.s} نقطة</span></div>`).join('')),);
  }
  if(S.mode==='cl'){const k=S.cl||{},rows=S.pl.map((p,i)=>({p,i,hp:(k.hp||[])[i]||0})).sort((a,b)=>b.hp-a.hp);
    return shell(finArtPage(rows.length>1&&rows[0].hp===rows[1].hp?'تعادل':'فوز!',
      (rows.length>1&&rows[0].hp===rows[1].hp)?'':'الفائز: '+esc(rows[0].p.n),
      rows.map((x,k)=>`<div class="rk"><span class="who">${k+1}. ${avh(x.p.a)}${esc(x.p.n)}${x.i===ME.id?' (أنت)':''}</span><span>${x.hp|0} قلب</span></div>`).join('')),);
  }
  const rows=S.pl.map((p,i)=>({p,i})).sort((a,b)=>b.p.s-a.p.s);const tie=rows.length>1&&rows[0].p.s===rows[1].p.s;
  const top=rows.slice(0,3),rest=rows.slice(3);
  const rankOf=x=>rows.indexOf(x)+1;
  const podOrder=[top[1],top[0],top[2]].filter(Boolean);
  const unit=S.mode==='cl'?'قلب':'نقطة';
  const pods=podOrder.map(x=>`<div class="pod r${rankOf(x)}" style="--i:${rankOf(x)-1}"><span class="pn">${rankOf(x)}</span><span class="av">${avh(x.p.a)}</span><b>${esc(x.p.n)}</b><em>${x.p.s|0}<small>${unit}</small></em><i class="pbar"></i></div>`).join('');
  const restHtml=rest.length?`<div class="frest">${rest.map(x=>`<div class="fr"><span>${rankOf(x)}. ${avh(x.p.a)}${esc(x.p.n)}</span><b>${x.p.s|0} <small>${unit}</small></b></div>`).join('')}</div>`:'';
  const teamHtml=S.tn?(()=>{const t=tmTotals(S.pl,S.tn).map((v,k)=>({v,k})).sort((a,b)=>b.v-a.v);return `<div class="ftm">${t.map((x,j)=>`<div class="ft" style="--t:${TM[x.k][1]}"><i>${TM[x.k][0]}</i><b>${x.v|0}</b></div>`).join('')}</div>`;})():'';
  sfx.win();
  try{if(window.__confetti)window.__confetti()}catch(e){}
  shell(`<div class="art-result-page fin2">
  <div class="fhero">
    <svg aria-hidden="true" class="art-pixel" viewBox="0 0 96 77" shape-rendering="crispEdges"><path fill="#080808" d="M21 5h55v10h15v25H77v8H60v13h12v11H26V61h12V48H20v-8H7V15h14z"/><path fill="#fff" d="M26 10h44v22H59v11H37V32H26zM12 21h10v13H12zm64 0h10v13H76zM43 48h12v17h12v3H31v-3h12z"/><path fill="#080808" d="M47 12h4v8h8v5h-8v8h-4v-8h-8v-5h8z"/></svg>
    <div class="ftitle"><h1>${tie?'تعادل':'فوز!'}</h1><p>${tie?'محدش كسب لوحده':esc(rows[0].p.n)+' خد المركز الأول'}</p></div>
  </div>
  ${teamHtml}
  <div class="pod3">${pods}</div>
  ${restHtml}
  ${room.host?'<button class="btn big" data-o="again">العب تاني بنفس الغرفة</button>':ddWait('صاحب الغرفة ممكن يبدأ جولة جديدة...')}<button class="btn ghost" data-o="leave">خروج</button></div>`);
}
function updateBar(){
  const b=document.getElementById('obar');if(!b||!S)return;
  const r=remain(),tot=S.lim||20;b.style.transform='scaleX('+Math.max(0,Math.min(1,r/tot))+')';b.className=r<6?'low':'';const seconds=Math.ceil(r),value=document.getElementById('art-time-value');if(value){if(value.textContent!==String(seconds))value.textContent=seconds;value.parentNode.classList.toggle('low',r<6);}else b.setAttribute('data-s',seconds);
}
function startUi(){
  if(uiTimer)return;
  uiTimer=setInterval(()=>{if(!S)return;updateBar();
    if(S.mode==='kd'&&S.ph==='kd'&&S.kd&&S.kd.hat){const e=document.getElementById('kdhl');
      if(e){const left=Math.max(0,Math.round((S.kd.hat-(Date.now()+off))/1000));const txt=Math.floor(left/60)+':'+String(left%60).padStart(2,'0');if(e.textContent!==txt)e.textContent=txt;if(left<=0)view();}}const r=remain();if(['q','wr','vt','ld'].includes(S.ph)&&r<=5&&r>0.2&&Math.abs(r-Math.round(r))<0.12)sfx.tick();},200);
}


// capture the back arrow before the app's own handler: inside a room it must return to the room
document.addEventListener('click',e=>{
  const b=e.target&&e.target.closest&&e.target.closest('[data-act="back"],[data-o="back"]');
  if(!b)return;
  if(!room||!S||!roomCatsOpen)return;
  e.preventDefault();e.stopPropagation();
  roomCatsOpen=false;
  try{if(window.__catsClose)window.__catsClose();}catch(_){}
  view();startUi();
},true);

// the back arrow while a room view is open must land back in the room, never on the home screen
window.__ddRoomGuard=function(cb){if(room&&S&&room.host&&S.ph==='lobby'&&S.pl.length>1){ddAsk('تسيب الغرفة؟','إنت صاحب الغرفة، ولو خرجت دلوقتي الغرفة هتتقفل على الكل.',cb);return;}cb();};
window.__roomBack=function(){
  if(!room||!S||!roomCatsOpen)return false;
  roomCatsOpen=false;
  try{if(window.__catsClose)window.__catsClose();}catch(_){}
  view();startUi();
  return true;
};

// ---------- events ----------
document.addEventListener('click',e=>{
  const t=e.target.closest('button');if(!t||!t.dataset.o)return;
  const a=t.dataset.o,v=t.dataset.v;
  switch(a){
    case 'editme':return editMe();
    case 'create':return create();
    case 'join':return join();
    case 'closeall':{if(!room||!room.host)return;const _cc=room.code;ddAsk('تقفل الغرفة للكل؟','كل اللاعبين هيرجعوا للرئيسية.',()=>{if(!room||room.code!==_cc)return;NET.send({t:'close',why:'host'});setTimeout(()=>{if(room&&room.code===_cc)hostClosedLocal()},300);});return;}
    case 'leave':{
      if(room&&room.host&&H&&NET){H.hostFree=Date.now();try{hostBroadcast(1)}catch(e){}setTimeout(()=>{leave();X.home()},300);return;}
      if(room&&!room.host&&NET)NET.send({t:'bye',id:ME.id});
      leave();return X.home();}
    case 'reclaim':{reclaim('back');return;}
    case 'ans':return doAnswer(+t.dataset.k);
    case 'help':return doHelp(v);
    case 'idk':return doIdk();
    case 'vote':return doVote(+t.dataset.k);
    case 'fake':return doFake();
    case 'copycode':{const sm=document.querySelector('.roomc .rc-label')||document.querySelector('.roomc small');const done=()=>{if(window.ddToast)ddToast('اتنسخ كود الغرفة','success');const bt=t.querySelector('b')||t;const ot=bt.textContent;bt.textContent='اتنسخ ✓';setTimeout(()=>{bt.textContent=ot},1300);if(sm){const lt=sm.textContent;sm.textContent='اتنسخ';setTimeout(()=>{sm.textContent=lt},1300)}};if(navigator.clipboard)navigator.clipboard.writeText(S.code).then(done).catch(done);else prompt('الكود',S.code);return;}
    case 'tvlink':{const u=location.origin+location.pathname+'?tv='+S.code;if(navigator.clipboard)navigator.clipboard.writeText(u).then(()=>warn('اتنسخ لينك شاشة التلفزيون. افتحه على الشاشة.')).catch(()=>prompt('افتح اللينك ده على التلفزيون',u));else prompt('افتح اللينك ده على التلفزيون',u);return;}
    case 'qrs':{const el=document.getElementById('qrg');qrSend(el?el.value:'');return;}
    case 'qrn':if(H&&H.ph==='qr')qrNext();return;
    case 'miac':{const el=document.getElementById('miain');miaSendClue(el?el.value:'');return;}
    case 'miag':{const el=document.getElementById('miain');miaSendGuess(el?el.value:'');return;}
    case 'mian':if(H&&H.ph==='mia')miaNext();return;
    case 'skip':if(H&&H.ph==='rv')hostNext();return;
    case 'ivs':if(H&&H.ph==='id')impVoteStart();return;
    case 'inx':if(H&&H.ph==='ir')impNext();return;
    case 'ivote':{if(mine.k!==undefined||!S||S.ph!=='iv')return;const k=+t.dataset.k;mine.k=k;if(room.host)impVote(ME.id,S.r,k);else NET.send({t:'iv',id:ME.id,r:S.r,k});return view();}
    case 'rans':{const el=document.getElementById('orans');return rkSend(el?el.value:'');}
    case 'rsk':return rkSend('',true);
    case 'rvq':if(room.host)rkVoteStart(ME.id);else NET.send({t:'rv',id:ME.id});return;
    case 'rvy':{if(!S||!S.rk||!S.rk.v||mine.vv)return;const kk=v==='1'?1:0;mine.vv=1;if(room.host)rkVote(ME.id,kk);else NET.send({t:'rvv',id:ME.id,k:kk});return view();}
    case 'rh':if(room.host)rkHintReq(ME.id);else NET.send({t:'rh',id:ME.id});return;
    case 'rsug':{const el=document.getElementById('orans');if(el){el.value=t.dataset.t;rkSug();try{el.focus()}catch(e){}}return;}
    case 'rkfin':if(H&&H.ph==='rk'&&H.rk&&H.rk.over){H.ph='fin';H.ends=0;hostBroadcast();}return;
    case 'rkc':{const c=H.cfg;c.rcs=c.rcs||[];if(v==='all')c.rcs=[];else{const i=c.rcs.indexOf(v);if(i>=0)c.rcs.splice(i,1);else{const mx=((window.__rk||{}).RCATS||[]).filter(c=>c[0]!=='all').length;if(c.rcs.length>=mx){warn('دي كل الفئات المتاحة، شيل فئة الأول لو عايز تبدّل.','info');return;}c.rcs.push(v)}}return hostBroadcast();}
    case 'rkt':H.cfg.rt=+v;return hostBroadcast();
    case 'ldt':H.cfg.lt=+v;return hostBroadcast();
    case 'lddice':H.cfg.ld=(+v===3?3:5);return hostBroadcast();
    case 'ldjk':H.cfg.joker=(v==='1');return hostBroadcast();
    case 'kdh':H.cfg.kdh=Math.min(15,Math.max(5,+v||5));return hostBroadcast();
    case 'ldcnt':{LDSEL.n=Math.max(1,LDSEL.n+(+v));return ldSync();}
    case 'ldf':{LDSEL.f=+v;return ldSync();}
    case 'ldb':return ldBidSend(LDSEL.n,LDSEL.f);
    case 'ldc':return ldChalSend();
    case 'ldnx':if(H&&H.ph==='lr')ldNextRound();return;
    case 'clk':return clSend(v);
    case 'clc':return clChal();
    case 'clsend':{const el=document.getElementById('clcap');return clCapSend(el?el.value:'');}
    case 'cln':if(H&&H.ph==='cl'&&H.cl&&H.cl.step==='res'){clBegin('letter');}return;
    case 'kdpicksend':{const el=document.getElementById('kdpick');return kdPickLocal(el?el.value:'');}
    case 'kdgo':{const el=document.getElementById('kdq');return kdSendGuess(el?el.value:'');}
    case 'abgo':{abStopMine();return;}
    case 'abstop':{if(!room.host||!H||H.ph!=='ab')return;abStop(myIndex());return;}
    case 'abnext':{if(!room.host||!H||H.ph!=='ab'||!H.ab||H.ab.step!=='res')return;abRound();return;}
    case 'abmk':{if(!room.host)return;abMark(t.dataset.k,t.dataset.v,+(t.dataset.y||0));return;}
    case 'kdhint':{if(!S||S.mode!=='kd'||S.ph!=='kd'||!S.kd||S.kd.hv)return;if(room.host)kdHintVoteStart(ME.id);else NET.send({t:'kdw',id:ME.id});return view();}
    case 'kdhy':{if(!S||!S.kd||!S.kd.hv||(S.kd.hv.vl||[]).indexOf(ME.id)>=0)return;if(room.host)kdHintVote(ME.id,v==='1');else NET.send({t:'kdv',id:ME.id,k:v==='1'});return view();}
    case 'kdn':if(H&&H.ph==='kd'){kdNext();}return;
    case 'kdfin':if(H&&H.ph==='kd'&&H.kd&&H.kd.step==='res'){H.ph='fin';H.ends=0;hostBroadcast();view();}return;
    case 'mflpanel':if(!S||S.ph!=='lobby'||!S.mode==='ld')return;mfLobbyPanel=mfLobbyPanel===v?'':v;qrOn=false;return view();
    case 'mft':H.cfg.dt=+v;return hostBroadcast();
    case 'chgame':{if(!room||!room.host||!H)return;return modePicker();}
    case 'givelist':{if(!room||!room.host||!H)return;return givePicker();}
    case 'start':{const needBanks=H&&H.cfg.mode==='classic'&&window.__qxLoaded===false;const needRank=H&&H.cfg.mode==='rk'&&window.__lazyHeavy===false;if(needBanks||needRank){warn('بجهّز الأسئلة... ثانية واحدة','info');let tries=0;const iv=setInterval(()=>{if(++tries>40||(window.__qxLoaded!==false&&window.__lazyHeavy!==false)){clearInterval(iv);try{hostStart()}catch(e){}}},250);return;}return hostStart();}
    case 'again':{const h=H;if(!h||h.ph!=='fin')return;h.rk=null;h.ld=null;h.mf=null;h.cl=null;h.kd=null;KD={secret:null};h.ph='lobby';h.r=0;h.items=[];h.ends=0;h.players.forEach(p=>{p.score=0;p.right=0});hpReset();return hostBroadcast();}
    case 'mode':H.cfg.mode=v;H.cfg.maxP=(v==='classic'||v==='ab')?Math.max(H.cfg.maxP,16):Math.min(H.cfg.maxP,8);if(v==='ld'){if(H.cfg.maxP>LDMAX)H.cfg.maxP=LDMAX;if(!H.cfg.lt)H.cfg.lt=30;if(H.cfg.ld!==3&&H.cfg.ld!==5)H.cfg.ld=5;if(H.cfg.joker===undefined)H.cfg.joker=true;}return hostBroadcast();
    case 'crowd':H.cfg.crowd=v==='1';if(!H.cfg.crowd&&H.cfg.maxP>16)H.cfg.maxP=16;else if(H.cfg.crowd&&H.cfg.maxP<20)H.cfg.maxP=20;return hostBroadcast();
    case 'teams':H.cfg.teams=+v;tmAssign();return hostBroadcast();
    case 'tm':{const p=H.players.find(x=>x.id===v),n=H.cfg.teams|0;if(!p||!n)return;p.tm=((p.tm|0)+1)%n;return hostBroadcast();}
    case 'rminus':case 'rplus':{const st=[5,10,15,20];let i=st.indexOf(H.cfg.n);i+=a==='rplus'?1:-1;i=Math.max(0,Math.min(st.length-1,i));H.cfg.n=st[i];return hostBroadcast();}
    case 'invite':{const txt='تعالى العب دغدغ معايا! ادخل من اللينك واكتب اسمك بس: '+joinUrl()+' (الكود: '+S.code+')';if(navigator.share){navigator.share({text:txt}).catch(()=>{});}else if(navigator.clipboard){navigator.clipboard.writeText(txt).then(()=>{msg='';if(window.ddToast)ddToast('اتنسخ لينك الدعوة','success');const o=t.innerHTML;t.innerHTML='<b>اتنسخ</b>';setTimeout(()=>{t.innerHTML=o},1500);}).catch(()=>warn('مقدرتش أنسخ اللينك، انسخ الكود بنفسك: '+S.code));}return;}
    case 'hb':mine.hb=!mine.hb;return view();
    case 'kick':{const kp=(S&&S.pl||[]).find(x=>x.i===v)||(H&&H.players||[]).find(x=>x.id===v);
      const kn=kp?(kp.n||kp.name||'اللاعب ده'):'اللاعب ده';
      ddAsk('تطرد '+esc(kn)+'؟','هيخرج من الغرفة على طول، ومش هيرجع إلا لو دخل من جديد بالكود.',()=>hostKick(v));return;}
    case 'addbot':if(room.host)return hostAddBot(ME.id);NET.send({t:'bot',id:ME.id});return;
    case 'botx':if(room.host)return hostDelBot(v,ME.id);NET.send({t:'botx',id:ME.id,v:v});return;
    case 'hskip':if(H&&['q','wr','vt'].includes(H.ph)){if(H.ph==='q')hostReveal();else if(H.ph==='wr')hostVoteStart();else hostReveal();}return;
    case 'hend':if(H&&H.ph!=='lobby'&&H.ph!=='fin'){H.ph='fin';H.ends=0;hostBroadcast();}return;
    case 'qr':qrOn=!qrOn;return view();
    case 'tosettings':{const e=document.getElementById('rsettings');if(e)e.scrollIntoView({behavior:'smooth',block:'start'});return;}
    case 'mp':{H.cfg.maxP=Math.min(H.cfg.maxP,H.cfg.mode==='ld'?LDMAX:(H.cfg.mode==='classic'||H.cfg.mode==='ab')?20:8);H.cfg.maxP=Math.max(H.cfg.mode==='ld'?Math.max(2,H.players.length):2,Math.min(H.cfg.mode==='ld'?LDMAX:(H.cfg.mode==='classic'||H.cfg.mode==='ab')?(H.cfg.crowd?20:16):8,H.cfg.maxP+(+v)));const _s=t&&t.closest?t.closest('.stepper'):null;const _b=_s?_s.querySelector('b'):null;if(_b)_b.textContent=H.cfg.maxP;return hostBroadcast()}
    case 'appr':{H.cfg.appr=v==='1';const _seg=t.closest('.seg,.mfl-picks');if(_seg)_seg.querySelectorAll('[data-o="appr"]').forEach(b=>{const on=(b.dataset.v==='1')===H.cfg.appr;b.classList.toggle('on',on);b.setAttribute('aria-pressed',String(on))});warn(H.cfg.appr?'الانضمام بموافقتك بس':'أي حد معاه الكود يقدر ينضم','info');return hostBroadcast();}
    case 'cats':{roomCatsOpen=true;const _rc=room&&room.code;return X.catsBrowser({get:()=>H.cfg.cats,set:c=>{H.cfg.cats=c;try{localStorage.setItem('lo3ba_cats',JSON.stringify(c));X.store.set('cats',c)}catch(e){}},onDone:()=>{roomCatsOpen=false;if(!room||room.code!==_rc||!H)return;lastSig='';hostBroadcast();view();startUi();}});}
    case 'hp':{hpOpen=true;view();const c=document.querySelector('#hpp [data-o="hp0"]');if(c)c.focus();return;}
    case 'hp0':{hpOpen=false;view();const b2=document.getElementById('hpb');if(b2)b2.focus();return;}
    case 'hpin':return;
    case 'same':return hostTakeover(t.dataset.w,v);
    case 'ok':{const i=H.pending.findIndex(x=>x.id===v);if(i<0)return;const pj=H.pending.splice(i,1)[0];let nm=pj.name,k=2;while(H.players.some(x=>x.name===nm))nm=pj.name.slice(0,12)+' '+k++;{const np={id:pj.id,name:nm,av:pj.av,score:0,right:0};H.players.push(np);tmPlace(np);}return hostBroadcast();}
    case 'no':{const i=H.pending.findIndex(x=>x.id===v);if(i<0)return;const pj=H.pending.splice(i,1)[0];NET.send({t:'kick',to:pj.id,why:'صاحب الغرفة رفض طلبك.'});return view();}
    case 'diff':H.cfg.diff=+v;return hostBroadcast();
    case 'rounds':H.cfg.n=+v;return hostBroadcast();
    case 'catall':H.cfg.cats=shuffle(Object.keys(CATS)).slice(0,6);return hostBroadcast();
    case 'cat':{const c=H.cfg.cats,i=c.indexOf(v);if(i>=0){if(c.length>1)c.splice(i,1);}else if(c.length<6)c.push(v);return hostBroadcast();}
  }
});
document.addEventListener('input',e=>{if(e.target.id==='orans')rkSug();});
document.addEventListener('keydown',e=>{
  if(!hpOpen)return;const panel=document.getElementById('hpp');if(!panel)return;
  if(e.key==='Escape'){e.preventDefault();hpOpen=false;view();const b=document.getElementById('hpb');if(b)b.focus();return;}
  if(e.key!=='Tab')return;
  const f=Array.prototype.slice.call(panel.querySelectorAll('button:not([disabled])'));
  if(!f.length)return;const first=f[0],last=f[f.length-1];
  if(e.shiftKey&&(document.activeElement===first||!panel.contains(document.activeElement))){e.preventDefault();last.focus();}
  else if(!e.shiftKey&&(document.activeElement===last||!panel.contains(document.activeElement))){e.preventDefault();first.focus();}
},true);
document.addEventListener('keydown',e=>{
  if((e.key==='Enter'||e.key===' ')&&e.target&&e.target.dataset&&e.target.dataset.o==='copycode'){e.preventDefault();e.target.click();return;}
  if(e.key!=='Enter')return;if(e.target.id==='orans'){e.preventDefault();rkSend(e.target.value);return;}if(e.target.id==='ofake')doFake();if(e.target.id==='clcap'){e.preventDefault();clCapSend(e.target.value);}if(e.target.id==='kdq'){e.preventDefault();kdSendGuess(e.target.value);}if(e.target.id==='kdpick'){e.preventDefault();kdPickLocal(e.target.value);}if(e.target.id==='oname'||e.target.id==='ocode'){const c=(document.getElementById('ocode')||{}).value;c?join():create();}});
document.addEventListener('input',e=>{if(e.target.id==='orng'){const mn=+e.target.min||10,mx=+e.target.max||30;e.target.style.setProperty('--p',Math.max(0,Math.min(100,((+e.target.value-mn)/Math.max(1,mx-mn))*100))+'%')}});
document.addEventListener('change',e=>{if(e.target.id==='orng'&&H&&H.ph==='lobby'){const mn=+e.target.min||10,mx=+e.target.max||30,key=e.target.dataset.cfg||'n';H.cfg[key]=Math.max(mn,Math.min(mx,+e.target.value||mn));hostBroadcast(1);}});
(function(){const m=/[?&]tv=([A-Za-z0-9]{5})/.exec(location.search);if(m)setTimeout(()=>tvCode(m[1]),400);})();
return {open,leave,joinCode,create,join,hostClosed,hostStart:()=>hostStart(),meta:()=>({code:(room&&room.code)||'',ph:(S&&S.ph)||''}),createGame:(m)=>{lobbyCfg.mode=m||'classic';lobbyCfg.maxP=(lobbyCfg.mode==='classic'||lobbyCfg.mode==='ab')?16:8;return create();}};
}

;
// @ts-nocheck

/* question count uses the same stepper as the player cap; the range stays in the DOM for the existing handlers */
document.addEventListener('click',function(e){var b=e.target&&e.target.closest?e.target.closest('[data-o=orngstep]'):null;if(!b)return;
  var r=document.getElementById('orng');if(!r)return;
  var mn=+r.min||10,mx=+r.max||30;var v=Math.max(mn,Math.min(mx,(+r.value||mn)+(+b.dataset.v)));r.value=v;
  r.dispatchEvent(new Event('input',{bubbles:true}));r.dispatchEvent(new Event('change',{bubbles:true}));
  var o=document.getElementById('orv');if(o)o.textContent=v;});
