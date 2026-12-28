const dpill=d=>`<span class="dp d${d}">${['','سهل','متوسط','صعب'][d]||''} <i>+${(window.PTS||{})[d]||10}</i></span>`;
// Game shell: views, classic and bluff modes, navigation, events.
let booted=false;
function boot(){
if(booted){home();return;}
booted=true;



// ---------- state ----------
const CFG={mode:'classic',players:['لاعب 1'],cats:(store.get('cats',[])||[]).filter(k=>CATS[k]).slice(0,6),diff:0,rounds:10};const MINCATS=1,MAXCATS=6;
let G=null,timer=null;
function clearTimer(){if(timer){clearInterval(timer);timer=null}}

// ---------- question picking ----------
const picker=new QuestionPicker({Q,store,norm,shuffle});
function pickQuestions(n){return picker.pick(CFG.cats,CFG.diff,n);}
// ---------- views ----------
let TAB='home';
function tabsHtml(){
  const I={home:'<path d="M3 11.5 12 4l9 7.5"/><path d="M5 10v10h14V10"/>',cats:'<rect x="3.5" y="3.5" width="7" height="7" rx="2"/><rect x="13.5" y="3.5" width="7" height="7" rx="2"/><rect x="3.5" y="13.5" width="7" height="7" rx="2"/><rect x="13.5" y="13.5" width="7" height="7" rx="2"/>',online:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/>',friends:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-4 3.2-5.8 6.5-5.8s5.7 1.8 6.5 5.8"/><circle cx="17" cy="9" r="2.6"/><path d="M17 14.5c2.6 0 4.2 1.5 4.7 4.5"/>',me:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4.5 4-6.5 8-6.5s7 2 8 6.5"/>'};
  const t=(k,l)=>`<button class="tab ${TAB===k?'on':''}" data-tab="${k}"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${I[k]}</svg><span>${l}</span></button>`;
  return `<div class="tabs">${t('home','الرئيسية')}${t('friends','صحابي')}${t('me','حسابي')}</div>`;
}

let LASTSCR=null,LASTENTRY=null;
/* one chrome for every screen: the marquee strips, the header, the scrolling screen area, the nav */
let NXDIR='fwd',NXLAST='';
function nxEnter(a){
  const sec=a.querySelector('.screens-wrap>section');if(!sec)return;
  sec.classList.add('nx-done');
  const box=sec.querySelector('.scin')||sec;
  const fc=(box.firstElementChild?box.firstElementChild.className:'').replace(/\ban(?:in|join)\b/g,'').replace(/\s+/g,' ').trim();
  const key=(sec.id||'')+'|'+sec.className+'|'+fc;
  const prev=NXLAST;NXLAST=key;
  if(!prev||prev===key)return;
  const prevFc=prev.split('|')[2];
  let cls=NXDIR==='back'?'nx-back':'nx-fwd';
  if(prevFc===fc||NXDIR==='fade')cls='nx-fade';
  sec.classList.remove('nx-fwd','nx-back','nx-fade');
  sec.classList.add(cls);
  sec.addEventListener('animationend',function(){sec.classList.remove(cls)},{once:true});
  NXDIR='fwd';
}
function shell(inner,{back=true,nav=false,title='',scrollKey=''}={}){
  const _a=app();_a.className='lg-app app-shell';
  const snd=store.get('sound',true);
  const head=back
    ? '<button class="toggle-btn" data-act="back" aria-label="رجوع">→</button><div class="brand-badge">'+(title||'دغدغ')+'</div><div class="topbar-gap"></div>'
    : '<div class="brand-badge">'+(title||'دغدغ')+'</div><div class="top-actions"><button class="toggle-btn active" data-act="themecycle" type="button" aria-label="غيّر ثيم اللعبة"><i class="theme-wheel" aria-hidden="true"></i><span>ثيم</span></button><button class="toggle-btn active" data-act="arcade" type="button" aria-label="تشغيل أو إيقاف الحركة"><span>حركة</span></button><button class="toggle-btn'+(snd?' active':'')+'" data-act="sound" type="button" aria-label="تشغيل أو إيقاف الصوت"><span>صوت</span></button></div>';
  _a.innerHTML='<div class="bg-sparkles" aria-hidden="true"></div>'
    +'<div class="ticker-wrap" aria-hidden="true">'+v3track('ticker-track',V3_TOP)+'</div>'
    +'<header class="top-bar">'+head+'</header>'
    +'<main class="screens-wrap"><section class="screen active"><div class="scr"><div class="scin">'+inner+'</div></div></section></main>'
    +'<div class="ticker-bottom'+(nav?'':' nobar')+'" aria-hidden="true">'+v3track('ticker-track-rev',V3_BOT)+'</div>'
    +(nav?v3nav((TAB==='me'||TAB==='profile')?'me':TAB==='home'?'home':'games'):'');
  sparkle();
  nxEnter(_a);
  const _st=(scrollKey&&scrollKey===LASTSCR)?LASTSCR:null;LASTSCR=scrollKey;
}
function fitScr(){const s=document.getElementById('scr'),n=document.getElementById('scin');if(!s||!n)return;n.style.zoom='';s.classList.remove('fit');if(n.querySelector('.search,.catsec,.avgrid,.sbox,.f2')){s.classList.add('free');return;}s.classList.remove('free');const cs=getComputedStyle(s),av=s.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom),h=n.getBoundingClientRect().height;if(h>av+1){const z=av/h;if(z<(n.querySelector('.hero,.rgrid,.jgrid,.jlls,.mdp')?.55:.78)){s.classList.add('free');return;}s.classList.add('fit');n.style.zoom=z.toFixed(3);}}
function fitQ(){const q=document.querySelector('.art-round .q');if(!q)return;q.style.removeProperty('font-size');const cs=getComputedStyle(q);const fs=parseFloat(cs.fontSize);let lh=parseFloat(cs.lineHeight);if(!lh||lh<fs*0.8)lh=fs*1.15;const maxH=lh*2+2;let s=fs,g=0;while(q.getBoundingClientRect().height>maxH+1&&s>16&&g++<30){s-=1;q.style.setProperty('font-size',s+'px','important')}}
addEventListener('resize',()=>requestAnimationFrame(fitScr));
const AVS=(window.DD_AV20_IDS||[]).slice();
const AVBY=window.DD_AV20_BY_ID||{};
const AVMAP=window.DD_AV_MAP||{};
const avOK=a=>{const m=AVMAP[a]||a;return AVS.includes(m)?m:AVS[[...String(a||'x')].reduce((q,c)=>q+c.codePointAt(0),0)%AVS.length];};
const avh=(a,c)=>{const k=avOK(a),o=AVBY[k];return `<span class="av ${c||''} av-anim av-${k}" role="img" aria-label="${o?o.name:''}"><img class="avimg" alt="" src="${o?o.src:''}" decoding="async"></span>`;};
const avSrc=a=>{const k=avOK(a);const o=AVBY[k];return o?o.src:'';};
window.avSrc=avSrc;
window.avh=avh;window.setTabK=k=>{TAB=k};
/* give each rendered avatar its own timing so a screen full of them is not in lockstep */
(()=>{if(!window.DD_AV25_PACE||!window.MutationObserver)return;let t=0;const pace=()=>{const n=document.querySelectorAll('.av');for(let i=0;i<n.length;i++)try{window.DD_AV25_PACE(n[i],i)}catch(e){}};const obs=new MutationObserver(()=>{clearTimeout(t);t=setTimeout(pace,50)});try{obs.observe(document.documentElement,{childList:true,subtree:true})}catch(e){}pace();})();
(()=>{const a=store.get('myav','');if(a&&!AVS.includes(a))store.set('myav',avOK(a));})();
let PF=null;
const pfValid=()=>!!(PF&&PF.name&&PF.av);
function profileOk(){return !!(store.get('myname','')&&store.get('myav',''));}
const DD_THEMES=['green','blue','light'];
function ddTheme(){try{return document.documentElement.getAttribute('data-theme')||'lime'}catch(e){return 'lime'}}
function setTheme(v){if(DD_THEMES.indexOf(v)<0)v='green';try{document.documentElement.setAttribute('data-theme',v);if(document.body)document.body.setAttribute('data-theme',v);localStorage.setItem('dd_theme',v)}catch(e){}document.querySelectorAll('.theme-sw').forEach(function(b){b.classList.toggle('on',b.dataset.v===v)});document.querySelectorAll('.phone').forEach(function(p){p.classList.toggle('dark',v!=='light');p.setAttribute('data-theme',v)});}
function statsBox(){const st=store.get('stats',{gp:0,w:0,l:0,d:0,vs:{}});const vs=Object.entries(st.vs||{}).sort((x,y)=>(y[1].w+y[1].l+y[1].d)-(x[1].w+x[1].l+x[1].d)).slice(0,30);
return `<div class="sbox"><h3>📊 سجل نتايجي</h3><div class="sg"><div><b>${st.gp}</b><small>لعبت</small></div><div class="w"><b>${st.w}</b><small>فزت</small></div><div class="l"><b>${st.l}</b><small>خسرت</small></div><div><b>${st.d||0}</b><small>تعادل</small></div></div>${vs.length?`<div class="svs">${vs.map(([n,v])=>`<div class="rk"><span class="who">${esc(n)}</span><span>فزت ${v.w} • خسرت ${v.l}${v.d?' • تعادل '+v.d:''}</span></div>`).join('')}</div>`:'<p style="color:var(--mut);font-size:13px">العب أونلاين مع صحابك وهتظهر هنا نتايجك ضد كل واحد. بتتحفظ على جهازك بس.</p>'}</div>`;}
function welcome(){
  TAB='';clearTimer();
  shell(`<div class="panel pf center wl art-welcome"><div class="art-hero">${artPixel}<div><small>دغدغ</small><h1>أهلاً بيك!</h1></div></div><p>سجّل دخول عشان اسمك وأفاتارك وكرسيك في اللعب يتحفظوا على حسابك.</p>
  <button class="btn big" data-lga="google">ادخل بحساب جوجل</button><div id="lgaMsg" class="lga-msg"></div>
  <button class="btn ghost" data-lga="open">ادخل بالإيميل</button>
  <button class="link" data-act="guest">كمّل من غير حساب</button></div>`);
}
const IC={rocket:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.5c3.5 2.5 5 6 4.5 10l-2 2.5h-5l-2-2.5c-.5-4 1-7.5 4.5-10zM9.5 15l-3.5 3.5M14.5 15l3.5 3.5M12 15v6"/><circle cx="12" cy="9.5" r="1.6"/></svg>',"phone": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"7\" y=\"2.5\" width=\"10\" height=\"19\" rx=\"2.5\"/><path d=\"M10.5 18.5h3\"/></svg>", "q": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"9.5\"/><path d=\"M9.2 9.3a3 3 0 1 1 4.3 2.7c-1 .6-1.5 1.1-1.5 2.3M12 17.3v.2\"/></svg>", "moon": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z\"/></svg>", "sun": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8\"/></svg>", "on": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z\"/><path d=\"M15.5 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12\"/></svg>", "off": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z\"/><path d=\"M16 9.5l5 5M21 9.5l-5 5\"/></svg>", "target": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"9.5\"/><circle cx=\"12\" cy=\"12\" r=\"5.5\"/><circle cx=\"12\" cy=\"12\" r=\"1.5\"/></svg>", "list": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 6h12M9 12h12M9 18h12M3.5 6h.5M3.5 12h.5M3.5 18h.5\"/></svg>", "grid": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3.5\" y=\"3.5\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"13.5\" y=\"3.5\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"3.5\" y=\"13.5\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"13.5\" y=\"13.5\" width=\"7\" height=\"7\" rx=\"1.5\"/></svg>","plus":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 5v14M5 12h14\"/></svg>","hash":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"7\" width=\"18\" height=\"10\" rx=\"2.5\"/><circle cx=\"8\" cy=\"12\" r=\"1.4\"/><circle cx=\"12\" cy=\"12\" r=\"1.4\"/><circle cx=\"16\" cy=\"12\" r=\"1.4\"/></svg>"};
const FRI='<svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6"/><circle cx="17" cy="9" r="2.6"/><path d="M17 14c2.8 0 4.5 1.9 4.5 5"/></svg>';

const ICL={half:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="6.5" cy="17.5" r="2.4"/><circle cx="17.5" cy="17.5" r="2.4"/><path d="M8.1 15.8 18 4M15.9 15.8 6 4"/></svg>',skip:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5.5 5.5v13l9-6.5z"/><path d="M18 5v14"/></svg>',time:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>'};function profileForm(first){
  clearTimer();if(typeof ONL!=='undefined'&&ONL)ONL.leave();
  if(!PF||PF.first!==first)PF={first,name:String(store.get('myname','')),av:store.get('myav','')};
  TAB=first?'':'me';
  const inp=document.getElementById('pfname');if(inp)PF.name=inp.value.trim().slice(0,14);
  const extra=first?'':`${window.LGAuth?LGAuth.card():''}<div class="cards">
   <button class="mode" data-act="friends"><span class="ic">${FRI}</span><span class="tx"><b>صحابي</b><small>ضيف أصحابك بالكود وادعيهم للعب.</small></span><span class="ch">‹</span></button>
   <button class="mode" data-act="install"><span class="ic">${IC.phone}</span><span class="tx"><b>ثبّت اللعبة</b><small>ضيفها على الشاشة الرئيسية زي أي تطبيق.</small></span><span class="ch">‹</span></button>
   ${QuestionReport.card()}
   <button class="mode" data-act="arcade"><span class="ic">${IC.rocket}</span><span class="tx"><b>${store.get('arcade',true)?'وقّف الخلفية المتحركة':'شغّل الخلفية المتحركة'}</b><small>صواريخ بكسل في الخلفية.</small></span><span class="ch">‹</span></button>
   <button class="mode" data-act="howto"><span class="ic">${IC.q}</span><span class="tx"><b>إزاي ألعب؟</b><small>قواعد اللعب.</small></span><span class="ch">‹</span></button>
   <button class="mode" data-act="sound"><span class="ic">${store.get('sound',true)?IC.on:IC.off}</span><span class="tx"><b>الصوت</b><small>${store.get('sound',true)?'شغال - دوس للكتم':'مكتوم - دوس للتشغيل'}</small></span><span class="ch">‹</span></button></div>`;
  shell(`<div class="panel pf center">${first?`<h2>أهلاً بيك في دغدغ!</h2><p>${localStorage.getItem("lo3ba_acct")?"اكتب اسمك واختار أفاتار. بيتحفظوا على حسابك.":"اعمل بروفايلك الأول. بيتحفظ على موبايلك بس."}</p>`:`<div class="pfhero"><div class="big-av">${avh(PF.av,'avxl')}</div><div class="pfi"><small>بروفايلي</small><h2>${esc(PF.name||'لاعب')}</h2></div></div>`}
  <h3>اسمك</h3><input id="pfname" maxlength="14" value="${esc(PF.name)}" placeholder="اكتب اسمك" autocomplete="off">
  <h3>اختار أفاتار</h3><div class="avgrid">${AVS.map(a=>`<button class="avb ${PF.av===a?'on':''}" data-pf="av" data-v="${a}" aria-label="${(AVBY[a]||{}).name||''}">${(AVBY[a]||{}).svg||''}</button>`).join('')}</div>
  <button class="btn big" id="pfsave" data-pf="save" ${pfValid()?'':'disabled'}>${first?'يلا نبدأ':'حفظ'}</button>
  ${first?'':statsBox()}${first?'':'<p style="color:var(--mut);font-size:12px">بعض الأسئلة مقتبسة ومترجمة من قاعدة <a href="https://opentdb.com" target="_blank" rel="noopener">Open Trivia DB</a>. الترخيص: <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a>. البيانات: data/opentdb-derived.json</p>'}${first?'':'<div style="color:var(--mut);font-size:12px;margin:8px 0"><a href="https://www.themoviedb.org" target="_blank" rel="noopener"><img src="assets/tmdb.svg" alt="TMDB" style="height:12px;display:block;margin-bottom:4px"></a>صور وبيانات الأفلام من TMDB. This product uses the TMDB API but is not endorsed or certified by TMDB.</div>'}<p style="color:var(--mut);font-size:13px">من غير حساب ولا جوجل. الاسم والأفاتار بس بيتحفظوا، والنقط بتخلص بمجرد ما اللعبة تخلص.</p></div>${extra}${first?'':'<div class="navgap" aria-hidden="true"></div>'}`,first?{back:false,title:'بروفايل'}:{title:'حسابي',nav:true,back:false});
}
function pfClick(t){
  const inp=document.getElementById('pfname');if(inp)PF.name=inp.value.trim().slice(0,14);
  const k=t.dataset.pf,v=t.dataset.v;
  if(k==='g'){PF.g=v;return profileForm(PF.first);}
  if(k==='av'){PF.av=v;
    const box=t.closest('.avgrid,.avatar-grid')||document;
    box.querySelectorAll('[data-pf="av"]').forEach(b=>{b.classList.toggle('on',b.dataset.v===v);b.classList.toggle('selected',b.dataset.v===v);});
    const pv=document.querySelector('.profile-preview .preview-avatar');
    if(pv&&typeof avh==='function')pv.innerHTML=avh(v,'avt');
    const sv=document.getElementById('pfsave');if(sv)sv.disabled=!(PF.name&&PF.av);
    return;}
  if(k==='save'&&pfValid()){store.set('myname',PF.name);store.set('myav',PF.av);PF=null;if(window.LGAuth)LGAuth.push();if(window.FR&&FR.sync)FR.sync();return pickView();}
}
window.__qcount=function(){return (typeof Q!=='undefined'&&Q.length)||0};
window.__qcountRefresh=function(){var c=document.getElementById('qcount');if(c){var n=window.__qcount(),k=Object.keys(CATS||{}).length;c.innerHTML='<span class="qfig">'+n+' سؤال</span><i class="qsep">•</i><span class="qfig">'+k+' فئة</span>'}};
const INST_OFF=(()=>{try{return (matchMedia&&matchMedia('(display-mode: standalone)').matches)||(matchMedia&&matchMedia('(display-mode: fullscreen)').matches)||window.navigator.standalone===true||/;\s*wv\)/.test(navigator.userAgent||'')||!!window.Capacitor||!!window.AndroidBridge;}catch(e){return false}})();
const SLOGAN='العب، اتحدّى، دغدغ';
const artPixel=`<svg class="art-pixel" aria-hidden="true" viewBox="0 0 160 128" shape-rendering="crispEdges"><path fill="#080808" d="M38 25h82v8h15v12h12v19h9v18h-8v14h-17v-8h-20v-8H52v8H31v8H14V82H6V64h9V45h12V33h11z"/><path fill="#fff" d="M40 36h80v8h12v11h10v18h-15l-7-8H44l-8 8H20V55h10V44h10z"/><path fill="#c6371a" d="M45 49h9v8h8v9h-8v8h-9v-8h-8v-9h8zM110 50h8v8h-8zm11 11h8v8h-8z"/><path fill="#080808" d="M70 52h6v5h-6zm14 0h6v5h-6z"/><path fill="#080808" d="M15 12h7v7h-7zm114 3h7v7h-7zM67 104h8v8h-8zM37 113h7v7h-7zM147 32h7v7h-7z"/><path fill="#fff" d="M58 16h6v6h-6zM108 103h6v6h-6z"/></svg>`;
const JR=(()=>{const m=/[?&#]r=([1-4][A-Za-z2-9]{4})(?![A-Za-z0-9])/.exec(location.search+location.hash);return m?m[1].toUpperCase():''})();
function linkJoin(){
  try{history.replaceState(null,'',location.pathname)}catch(e){}
  if(profileOk()){enterRoomNav(()=>ONL.joinCode(JR));return;}
  shell(`<div class="panel center"><div class="big-emoji">🎮</div><h2>اتدعيت للعب!</h2><p>اكتب اسمك بس وادخل الغرفة ${esc(JR)}.</p><input id="ljname" maxlength="14" placeholder="اسمك" autocomplete="off"><button class="btn big" data-act="lj">ادخل الغرفة</button><button class="btn ghost" data-act="back2home">لأ، رجوع</button></div>`,{back:false,title:'دعوة'});
}
function games(){
  clearTimer();G=null;if(typeof ONL!=='undefined'&&ONL)ONL.leave();TAB='games';
  const T=window.MODE_TILES||{},order=['classic','qr','rk','ld','cl','kd','ab'];
  const tiles=order.filter(k=>T[k]).map(k=>`<button class="gcard" data-act="pickmode" data-v="${k}"><span class="gpv">${T[k].svg}</span><b>${T[k].name}</b><small>${T[k].tag}</small></button>`).join('');
  setTimeout(()=>{const sc=document.getElementById('scr');if(sc)sc.scrollTop=0;try{window.scrollTo(0,0)}catch(e){}},0);
  shell(`<div class="ghead art-games-head"><small>دغدغ مع صحابك</small><h1>اختار لعبتك</h1><p class="gsub">كل لعبة ليها كود غرفة تبعته لصحابك.</p></div><div class="ggrid">${tiles}</div><div class="navgap"></div><p class="ghint">دوس على اللعبة وهتفتحلك الغرفة على طول.</p>`,{title:'الألعاب',nav:true});
}
function home(){
  clearTimer();G=null;if(typeof ONL!=='undefined'&&ONL)ONL.leave();
  TAB='home';
  const nc=Object.keys(CATS).length;
  shell(`<div class="art-hero art-home">${artPixel}<div><small>أهلاً ${esc(store.get('myname',''))}</small><h1>العب مع صحابك</h1><p>${SLOGAN}</p></div></div>
  <div class="hometabs"><button class="ht on" data-act="games" data-v="room">${IC.plus}اعمل غرفة</button><button class="ht" data-act="htab" data-v="code">${IC.hash}ادخل الكود</button></div>
  <div class="htp on" id="htp-room"><p class="hthint">الغرفة بتتفتح على طول، وابعت الكود لأصحابك عشان يدخلوا معاك.</p></div>
  <div class="htp" id="htp-code"><div class="coderow"><span class="cic">${IC.hash}</span><input id="ocode" maxlength="5" placeholder="اكتب كود الغرفة" autocomplete="off" spellcheck="false"></div><button class="cta" data-act="joincode">ادخل الغرفة</button></div>
  <div id="frstrip"></div>
  <p class="slg hstat" style="text-align:center;color:var(--mut);font-size:13px">${Q.length} سؤال • ${nc} فئة • سباق إجابات ورتّب القايمة مع صحابك أونلاين</p>
  <div class="foot"><button class="link" data-act="howto">إزاي ألعب؟</button>${INST_OFF?'':' · <button class="link" data-act="install">ثبّتها كتطبيق</button>'}</div>`,{back:false,nav:true});
  frStrip();
}
function frStrip(){
  const el=document.getElementById('frstrip');if(!el)return;
  let list=[];try{list=(window.FR&&FR.list)?FR.list():[]}catch(e){list=[]}
  if(!list.length){el.innerHTML='';if(!window.__frTried){window.__frTried=1;setTimeout(()=>{try{frStrip()}catch(e){}},3000);}return;}
  el.innerHTML=`<div class="frsec"><div class="frhead"><b>تحدي أصدقاءك</b><button class="link" data-act="friends">صحابي ‹</button></div><div class="frrow">${list.slice(0,8).map(f=>`<button class="frc" data-act="chalfr" data-v="${esc(f.oid||'')}">${avh(f.av,'fav')}<b>${esc(f.name||'')}</b><small>تحدي</small></button>`).join('')}</div></div>`;
}
function htab(k){
  document.querySelectorAll('.hometabs .ht').forEach(b=>b.classList.toggle('on',b.dataset.v===k));
  const r=document.getElementById('htp-room'),c=document.getElementById('htp-code');
  if(r)r.classList.toggle('on',k==='room');if(c)c.classList.toggle('on',k==='code');
  fitScr();
}
function howto(){shell(`<div class="panel"><h2>إزاي ألعب؟</h2>
<p><b>🌐 فردي:</b> واحد يعمل غرفة ويبعت الكود لصحابه، وكل واحد يدخل بموبايله. صاحب الغرفة يختار نوع اللعب (سباق إجابات أو رتّب القايمة) والفئات (من فئة لـ 6) وعدد الأسئلة من 10 لـ 30. صاحب الغرفة لازم يسيب شاشته مفتوحة.</p>
<p><b>🏆 تحدي الفرق:</b> فريقين على نفس الجهاز، لوحة فئات 6×6 وكل خلية بنقط من 100 لـ 600.</p>
<p><b>🎯 سباق إجابات:</b> كل سؤال ليه 4 اختيارات و20 ثانية. الأسئلة سهلة ومتوسطة وصعبة بالعشوائي: سهل 5 نقط، متوسط 10، صعب 20.</p>
<p>النقط بتفضل طول اللعبة بس. أول ما تقفل اللعبة بتتمسح، ومفيش حاجة بتتحفظ غير اسمك وأفاتارك.</p><button class="btn" data-act="home">تمام</button></div>`)}
function installView(){
  const ua=navigator.userAgent||'';const ios=/iPhone|iPad|iPod/.test(ua);
  shell(`<div class="panel"><h2>ثبّت اللعبة على موبايلك</h2>
  <p>اللعبة موقع شغال من غير تحميل ولا مساحة، وتقدر تضيفها للشاشة الرئيسية فتفتح بضغطة واحدة زي أي تطبيق:</p>
  ${ios?`<p><b>على الآيفون:</b><br>1. افتح اللينك في متصفح <b>سفاري</b><br>2. دوس على زرار المشاركة (المربع اللي فيه سهم فوق)<br>3. اختار <b>"إضافة إلى الشاشة الرئيسية"</b><br>4. دوس "إضافة" وهتلاقي أيقونة اللعبة على الشاشة.</p>
  <p><b>على أندرويد:</b><br>1. افتح اللينك في <b>كروم</b><br>2. دوس على قائمة ⋮ فوق<br>3. اختار <b>"إضافة إلى الشاشة الرئيسية"</b>.</p>`
  :`<p><b>على أندرويد (كروم):</b><br>1. افتح اللينك في <b>كروم</b><br>2. دوس على قائمة ⋮ فوق<br>3. اختار <b>"إضافة إلى الشاشة الرئيسية"</b> أو "تثبيت التطبيق"، وهتلاقي الأيقونة على الشاشة.</p>
  <p><b>على الآيفون (سفاري):</b><br>1. افتح اللينك في <b>سفاري</b><br>2. زرار المشاركة (مربع فيه سهم)<br>3. <b>"إضافة إلى الشاشة الرئيسية"</b> ثم "إضافة".</p>`}
  <p>⚠️ اللعبة محتاجة نت عشان تفتح، ومفيش نسخة على متاجر التطبيقات لسه.</p>
  <button class="btn big" data-act="home">تمام</button></div>`);
}
function setup(){return openOnline();}

// ---------- category browser ----------
const arNum=n=>String(n).replace(/\d/g,d=>'0123456789'[d]);
let catBr=null,catQ='',catF='all',catG='';
function catsBrowser(o){catBr=o;catQ='';catF='all';catG='';catsView();}
function catGroupsList(){const used=new Set();const g=CAT_GROUPS.map(x=>({...x,keys:x.keys.filter(k=>CATS[k]&&!used.has(k)&&used.add(k))}));const rest=Object.keys(CATS).filter(k=>!used.has(k));if(rest.length)g.push({id:'ot',name:'أخرى',keys:rest});return g.filter(x=>x.keys.length);}
function catsSync(){if(!catBr)return;const sel=catBr.get();const all=Object.keys(CATS);const allOn=sel.length>=all.length;
document.querySelectorAll('.catc').forEach(c=>{const on=sel.includes(c.dataset.catt);c.classList.toggle('on',on);c.style.animation='none';if(catF==='sel'&&!on)c.remove();});
document.querySelectorAll('.catsec').forEach(s=>{if(!s.querySelector('.catc')){s.remove();return;}const g=catGroupsList().find(x=>x.name===s.querySelector('h3').textContent);const n=s.querySelector('.cathd span');if(g&&n)n.textContent=g.keys.filter(k=>sel.includes(k)).length+'/'+g.keys.length;});
const cs=document.querySelector('[data-catf="sel"]');if(cs)cs.textContent='المختارة ('+sel.length+')';
const an=document.querySelector('[data-act="catsall2"]');if(an)an.textContent=sel.length?'إلغاء الكل':'🎲 اختار 6 عشوائي';
const sc=document.getElementById('catcount');if(sc)sc.textContent=arNum(sel.length)+' من '+arNum(MAXCATS)+' مختارة';
const d=document.querySelector('[data-act="catsdone"]');if(d){d.disabled=sel.length<MINCATS;d.textContent=sel.length<MINCATS?'اختار فئة واحدة على الأقل':`اعتمد ${arNum(sel.length)} فئة`;}}
function catsView(){
  if(!catBr)return;TAB=catBr.tab||'';
  const sel=catBr.get();const allOn=sel.length>=Object.keys(CATS).length;
  const counts={};Q.forEach(q=>{counts[q[0]]=(counts[q[0]]||0)+1});
  const normq=norm(catQ);const groups=catGroupsList();
  const card=k=>`<button class="catc ${sel.includes(k)?'on':''}" data-catt="${k}"><span class="ck">✓</span><span class="em">${(window.CATI||{})[k]||''}</span><b>${CATS[k]}</b><small>${counts[k]||0} سؤال</small></button>`;
  const secs=groups.filter(g=>!catG||g.id===catG).map(g=>{
    let ks=g.keys;
    if(catF==='sel')ks=ks.filter(k=>sel.includes(k));
    if(normq)ks=ks.filter(k=>norm(CATS[k]).includes(normq)||norm(g.name).includes(normq));
    if(!ks.length)return '';
    const n=g.keys.filter(k=>sel.includes(k)).length;
    return `<section class="catsec"><div class="cathd"><h3>${g.name}</h3><span>${n}/${g.keys.length}</span></div><div class="catgrid">${ks.map(card).join('')}</div></section>`;}).join('');
  const opts=`<option value="">كل المجموعات</option>`+groups.map(g=>`<option value="${g.id}"${catG===g.id?' selected':''}>${g.name}</option>`).join('');
  shell(`<div class="search"><input id="catq" placeholder="ابحث عن فئة..." value="${esc(catQ)}" autocomplete="off"></div>
  <div class="chips"><button class="chip ${catF==='all'?'on':''}" data-catf="all">تصفح (${Object.keys(CATS).length})</button><button class="chip ${catF==='sel'?'on':''}" data-catf="sel">المختارة (${sel.length})</button><select id="catg" class="catsel" aria-label="المجموعة">${opts}</select><button class="chip alln" data-act="catsall2">${sel.length?'إلغاء الكل':'🎲 اختار 6 عشوائي'}</button></div>
  <div class="catlist">${secs||'<p class="center" style="color:var(--mut);margin-top:24px">مفيش فئات مطابقة</p>'}</div>
  <div class="footbar catbar"${catBr.tab?' style="bottom:66px"':''}><div class="catinfo"><b id="catcount">${arNum(sel.length)} من ${arNum(MAXCATS)} مختارة</b><button class="catrev" data-catf="sel">راجع اختياراتك</button></div><button class="btn big" data-act="catsdone" ${sel.length<MINCATS?'disabled':''}>${sel.length<MINCATS?'اختار فئة واحدة على الأقل':`اعتمد ${sel.length} فئة`}</button></div>`,{title:'الفئات',nav:!!catBr.tab});
}

// ---------- profile ----------
function profileView(){PF=null;profileForm(false);}
function startGame(){return openOnline();}
function scoreboard(){return `<div class="sb">${G.players.map((p,i)=>`<div class="sp ${i===G.turn&&G.mode!=='bluff'?'cur':''}"><span class="who">${avh(store.get('myav',''))}${esc(p.name)}</span><b>${p.score}</b></div>`).join('')}</div>`;}
function next(){
  if(G.i>=G.n)return finish();
  G.turn=G.i%G.players.length;
  const p=G.players[G.turn];
  if(G.players.length>1){
    shell(`<div class="panel center"><div class="big-emoji">📱</div><h2>دور ${esc(p.name)}</h2><p>ادّي الموبايل لـ ${esc(p.name)} واضغط جاهز.</p><button class="btn big" data-act="ready">جاهز</button></div>${scoreboard()}`);
  } else ready();
}
function ready(){classicView();}

// ---- classic ----
function classicView(){
  const it=G.items[G.i],p=G.players[G.turn];
  it.opts=shuffle([it.right,...it.wrong]);it.locked=false;it.removed=[];
  it.t0=Date.now();it.limit=20;
  renderClassic();
  clearTimer();timer=setInterval(tickClassic,100);
}
function renderClassic(res){
  const it=G.items[G.i],p=G.players[G.turn];
  const L=p.lifes;
  const opts=it.opts.map((o,k)=>{let cls='opt';if(it.removed.includes(k))cls+=' gone';if(res){if(o===it.right)cls+=' right';else if(k===res.pick)cls+=' wrong';}return `<button class="${cls}" data-pick="${k}" ${res||it.removed.includes(k)?'disabled':''}>${esc(o)}</button>`}).join('');
  shell(`<section class="art-round">${scoreboard()}<div class="qmeta"><span>${window.catHtml(it.cat)}</span>${dpill(it.diff)}<span>${G.i+1}/${G.n}</span></div><div class="barw"><div class="bar"><i id="bar"></i></div><span class="spdl" id="spdl">سرعة +${PTS[it.diff]||10}</span></div>
  ${qbox(it.text)}<div class="opts">${opts}</div>
  ${res?`<div class="res ${res.ok?'good':'bad'}">${res.msg}</div>${res.ok?`<div class="sbrk"><span>أساسي <b>${an(res.base)}</b></span><span>سرعة <b>${an(res.spd)}</b></span><span class="tot">النقط <b>${an(res.base+res.spd)}</b></span></div>`:''}<button class="btn big" data-act="nextq">${G.i+1>=G.n?'النتيجة':'السؤال الجاي'}</button>`:`<div class="llbox"><div class="llt">🛟 وسائل مساعدة</div><div class="llr"><button class="ll" data-life="half" ${L.half?'':'disabled'}><b class="llc">${L.half?1:0}</b>${ICL.half}<span>50/50</span></button><button class="ll" data-life="skip" ${L.skip?'':'disabled'}><b class="llc">${L.skip?1:0}</b>${ICL.skip}<span>تخطي</span></button><button class="ll" data-life="time" ${L.time?'':'disabled'}><b class="llc">${L.time?1:0}</b>${ICL.time}<span>+10ث</span></button></div></div><button class="btn ghost big idk" data-act="idk">مش عارف</button>`}</section>`);
  updateBar();
}
function remaining(){const it=G.items[G.i];return Math.max(0,it.limit-(Date.now()-it.t0)/1000);}
function updateBar(){const b=$('#bar');if(!b)return;const it=G.items[G.i];const r=remaining();b.style.width=(r/it.limit*100)+'%';b.className=r<6?'low':'';b.setAttribute('data-s',Math.ceil(r));const sp=$('#spdl');if(sp)sp.textContent='سرعة +'+Math.round((PTS[it.diff]||10)*Math.max(0,r)/it.limit);}
function tickClassic(){const it=G.items[G.i];if(!it||it.locked){clearTimer();return;}updateBar();const r=remaining();if(r<=5&&Math.abs(r-Math.round(r))<0.06&&r>0.2)sfx.tick();if(r<=0){answerClassic(-1,'time');}}
function answerClassic(k,why){
  const it=G.items[G.i];if(it.locked)return;it.locked=true;clearTimer();
  const p=G.players[G.turn];const ok=k>=0&&it.opts[k]===it.right;let msg;
  const base=PTS[it.diff]||10;let spd=0;
  if(ok){const left=remaining();p.streak++;p.best=Math.max(p.best,p.streak);p.right++;spd=Math.round(base*Math.max(0,left)/it.limit);p.score+=base+spd;msg=`صح! +${base+spd} نقطة`;sfx.ok();}
  else{p.streak=0;msg=why==='skip'?`مش عارف. الإجابة: ${esc(it.right)}`:k<0?`الوقت خلص. الإجابة: ${esc(it.right)}`:`غلط. الإجابة الصح: ${esc(it.right)}`;sfx.bad();}
  G.log.push({q:it.text,ok});
  renderClassic({pick:k,ok,msg,base,spd});
}
function useLife(l){
  const it=G.items[G.i],p=G.players[G.turn];if(it.locked||!p.lifes[l])return;
  if(l==='half'){const wrongIdx=it.opts.map((o,k)=>k).filter(k=>it.opts[k]!==it.right&&!it.removed.includes(k));it.removed=it.removed.concat(shuffle(wrongIdx).slice(0,2));}
  if(l==='time'){it.limit+=10;}
  p.lifes[l]--;
  if(l==='skip'){it.locked=true;clearTimer();G.i++;return next();}
  renderClassic();
}

// ---- bluff ----
function bluffRound(){
  if(G.i>=G.n)return finish();
  const it=G.items[G.i];it.fakes=[];it.votes=[];it.who=0;
  bluffPass();
}
function bluffPass(){
  const it=G.items[G.i],p=G.players[it.who];
  shell(`<div class="panel center"><div class="big-emoji">🤫</div><h2>${esc(p.name)}</h2><p>جولة ${G.i+1}/${G.n}. ادّي الموبايل لـ ${esc(p.name)} من غير ما حد يبص.</p><button class="btn big" data-act="bwrite">جاهز</button></div>${scoreboard()}`);
}
function bluffWrite(msg){
  const it=G.items[G.i],p=G.players[it.who];
  shell(`${scoreboard()}<div class="qmeta"><span>${window.catHtml(it.cat)}</span><span>جولة ${G.i+1}/${G.n}</span></div>${qbox(it.text)}<p class="center">اكتب إجابة مزيفة تخلّي غيرك يصدّقها، يا ${esc(p.name)}</p>
  <div class="ans"><input id="fake" maxlength="40" placeholder="إجابتك المزيفة" autocomplete="off" aria-label="إجابة مزيفة"><button class="btn" data-act="bsend">تمام</button></div><div id="msg" class="warn">${msg||''}</div>`);
  $('#fake').focus();
}
function bluffSend(){
  const it=G.items[G.i],v=$('#fake').value.trim();if(!v)return;
  if(norm(v)===norm(it.right))return bluffWrite('😅 دي الإجابة الصح فعلًا! اكتب حاجة تانية.');
  if(it.fakes.some(f=>norm(f.text)===norm(v)))return bluffWrite('حد كتب نفس الإجابة دي. غيّرها شوية.');
  it.fakes.push({text:v,by:it.who});it.who++;
  if(it.who>=G.players.length){it.who=0;it.options=shuffle([{text:it.right,by:-1},...it.fakes,...shuffle(it.wrong).slice(0,2).map(t=>({text:t,by:-2}))]);return bluffVotePass();}
  bluffPass();
}
function bluffVotePass(){
  const it=G.items[G.i],p=G.players[it.who];
  shell(`<div class="panel center"><div class="big-emoji">🗳️</div><h2>التصويت: ${esc(p.name)}</h2><p>اختار الإجابة اللي شايفها صح.</p><button class="btn big" data-act="bvote">جاهز</button></div>${scoreboard()}`);
}
function bluffVote(){
  const it=G.items[G.i],p=G.players[it.who];
  shell(`${scoreboard()}${qbox(it.text)}<p class="center">${esc(p.name)}، أي إجابة هي الصح؟ (إجابتك المزيفة متقفلة)</p><div class="opts">${it.options.map((o,k)=>`<button class="opt" data-bv="${k}" ${o.by===it.who?'disabled':''}>${esc(o.text)}</button>`).join('')}</div>`);
}
function bluffPick(k){
  const it=G.items[G.i];it.votes.push({voter:it.who,opt:k});it.who++;
  if(it.who>=G.players.length)return bluffReveal();
  bluffVotePass();
}
function bluffReveal(){
  const it=G.items[G.i];const gains=G.players.map(()=>0);
  it.votes.forEach(v=>{const o=it.options[v.opt];if(o.by===-1){gains[v.voter]+=2;G.players[v.voter].right++;}else if(o.by>=0){gains[o.by]+=1;}});
  G.players.forEach((p,i)=>p.score+=gains[i]);
  const rows=it.options.map((o,k)=>{const voters=it.votes.filter(v=>v.opt===k).map(v=>esc(G.players[v.voter].name));const author=o.by===-1?'✅ الإجابة الصح':o.by===-2?'🏠 إجابة البيت':'✍️ '+esc(G.players[o.by].name);return `<div class="opt ${o.by===-1?'right':''}" style="cursor:default"><b>${esc(o.text)}</b><small>${author}${voters.length?' | اختارها: '+voters.join('، '):''}</small></div>`}).join('');
  shell(`${scoreboard()}${qbox(it.text)}<div class="opts">${rows}</div><div class="res good">${G.players.map((p,i)=>`${esc(p.name)} +${gains[i]}`).join(' • ')}</div><button class="btn big" data-act="bnext">${G.i+1>=G.n?'النتيجة':'الجولة الجاية'}</button>`);
  sfx.ok();
}

// ---- results ----
function finish(){
  clearTimer();
  const sorted=G.players.map((p,i)=>({...p,i})).sort((a,b)=>b.score-a.score);
  const top=sorted[0];const tie=sorted.length>1&&sorted[1].score===top.score;
  const maxPts=G.mode==='bluff'?'':'';
  sfx.win();shell(`<div class="art-result-page">${artPixel}<h1>${tie?'تعادل':'فوز!'}</h1>${tie?'':`<h2>الفائز: ${esc(top.name)}</h2>`}
  <div class="rank">${sorted.map((p,k)=>`<div class="rk"><span class="who">${k+1}. ${avh(store.get('myav',''))}${esc(p.name)}</span><span>${p.score} نقطة • ${p.right} صح${G.mode==='classic'?` • أطول ستريك ${p.best}`:''}</span></div>`).join('')}</div>
  <button class="btn big" data-act="again">العب تاني</button><button class="btn ghost" data-act="home">القائمة</button></div>`);
  window.__last={mode:G.mode,scores:G.players.map(p=>p.score)};
}

// ---------- navigation history ----------
var openOnline=function(){return openOnline();};let VH=[],CURV=null,NAVING=false,SKIP=0,HD=0;
window.__catsClose=function(){catBr=null;catQ='';catF='all';catG='';};
function goBack(){catBr=null;const p=VH.pop();if(!p)return home();NAVING=true;CURV=p;try{p.f();}finally{NAVING=false;}}
function inPlay(){try{const d=ONL&&ONL.meta&&ONL.meta();if(d&&d.ph&&!['lobby','fin'].includes(d.ph))return true;}catch(e){}
 const s=document.getElementById('scr');if(!s)return false;
 if(G&&s.querySelector('.qmeta,.opts'))return true;
 return !!s.querySelector('.jgrid,.rgrid')&&!s.querySelector('.res.good');}
function tryBack(fromPop){
  if(inPlay()&&!confirm('تخرج من اللعبة؟ اللي لعبته هيضيع.')){if(fromPop){try{history.pushState({v:1},'');HD++;}catch(e){}}return;}
  if(VH.length)return goBack();
  if(CURV&&CURV.n!=='home')return home();
}
function doBack(){if(window.__roomBack&&window.__roomBack())return;if(HD>0){try{history.back();return;}catch(e){}}tryBack(false);}
// A room is not a tracked view: it draws itself. Register one history entry so both the in-app
// back arrow and the phone's own back return home instead of leaving the document or doing nothing.
function enterRoomNav(fn){
  if(!NAVING&&(!CURV||CURV.n!=='room')){CURV={n:'room',f:()=>home()};try{history.pushState({v:1},'');HD++;}catch(e){}}
  return fn();
}
function trk(n,fn,reset){return function(...a){if(n!=='cats')catBr=null;if(reset){VH=[];CURV=null;if(HD>0){const k=HD;HD=0;SKIP++;try{history.go(-k);}catch(e){SKIP--;}}}else if(!NAVING){if(CURV&&CURV.n!==n){VH.push(CURV);try{history.pushState({v:1},'');HD++;}catch(e){}}}CURV={n,f:()=>fn.apply(null,a)};return fn.apply(this,a);}}
home=trk('home',home,true);setup=trk('setup',setup);pickView=trk('pick',pickView,true);catsBrowser=trk('cats',catsBrowser);profileView=trk('me',profileView);installView=trk('inst',installView);howto=trk('how',howto);
CURV={n:'home',f:()=>home()};const _ool=()=>ONL.open();openOnline=trk('onl',_ool);
window.__trk=trk;window.__back=doBack;window.__nd=()=>({VH:VH.map(v=>v.n),HD,CURV:CURV&&CURV.n});
window.__navPopSilent=function(){VH.pop();CURV=null;if(HD>0){HD--;SKIP++;try{history.back();}catch(e){SKIP--;}}};
window.addEventListener('popstate',()=>{if(SKIP>0){SKIP--;return;}NXDIR='back';HD=Math.max(0,HD-1);tryBack(true);});

// ---------- events ----------
document.addEventListener('click',e=>{
  const t=e.target.closest('button');if(!t)return;
  NXDIR=t.dataset.tab?'fade':(t.dataset.act==='back'?'back':'fwd');
  if(!t.dataset.pick&&!t.dataset.bv&&!t.dataset.o)sfx.tap();
  if(t.dataset.pf)return pfClick(t);
  if(t.dataset.squad!==undefined)return squadSay(t);
  if(t.dataset.tab){const k=t.dataset.tab;if(k==='home')return home();if(k==='cats')return catsBrowser({get:()=>CFG.cats,set:c=>{CFG.cats=c;store.set('cats',c);},onDone:()=>home(),tab:'cats'});if(k==='online')return openOnline();if(k==='friends')return FR.open();if(k==='me')return profileView();return;}
  if(t.dataset.catf!==undefined){catF=t.dataset.catf;return catsView();}
  if(t.dataset.catt){const c=t.dataset.catt,sel=catBr.get();const i=sel.indexOf(c);if(i>=0){sel.splice(i,1);}else{if(sel.length>=MAXCATS){const sc=document.getElementById('catcount');if(sc){sc.textContent='الحد الأقصى '+MAXCATS+' فئات';setTimeout(()=>catsSync(),1400);}return;}sel.push(c);}catBr.set(sel);return catsSync();}
  if(t.dataset.mode)return setup(t.dataset.mode);
  if(t.dataset.cat){const c=t.dataset.cat;const i=CFG.cats.indexOf(c);if(i>=0){if(CFG.cats.length>1)CFG.cats.splice(i,1);}else CFG.cats.push(c);return setup(CFG.mode);}
  if(t.dataset.diff!==undefined){CFG.diff=+t.dataset.diff;return setup(CFG.mode);}
  if(t.dataset.rounds){CFG.rounds=+t.dataset.rounds;return setup(CFG.mode);}
  if(t.dataset.pick!==undefined)return answerClassic(+t.dataset.pick);
  if(t.dataset.life)return useLife(t.dataset.life);
  if(t.dataset.fr&&window.FR)return FR.act(t);
  if(t.dataset.bv!==undefined)return bluffPick(+t.dataset.bv);
  switch(t.dataset.act){
    case 'online':return openOnline();
    case 'htab':return htab(t.dataset.v);
    case 'games':return games();
    case 'pickmode':return enterRoomNav(()=>ONL.createGame(t.dataset.v));
    case 'pick':{const gm=t.dataset.val;if(!(window.MODE_TILES||{})[gm])return;return enterRoomNav(()=>ONL.createGame(gm));}
    case 'newroom':return enterRoomNav(()=>ONL.create());
    case 'joincode':{const cv=document.getElementById('ocode');if(!cv||String(cv.value||'').trim().length!==5)return;return enterRoomNav(()=>ONL.join());}
    case 'gotsolo':return enterRoomNav(()=>ONL.create());
    case 'chalfr':{const oid=t.dataset.v;enterRoomNav(()=>ONL.create().then(()=>{try{window.FR&&FR.invite&&FR.invite(oid)}catch(e){}}).catch(()=>{}));return;}
    case 'friends':return FR.open();
    case 'catsopen':return catsBrowser({get:()=>CFG.cats,set:c=>{CFG.cats=c;store.set('cats',c);},onDone:()=>home(),tab:'home'});
    case 'guest':try{localStorage.setItem('lo3ba_guest','1');}catch(e){}return profileForm(true);
    case 'me':return profileView();
    case 'install':return installView();
    case 'catsall2':{const sel=catBr.get();const had=sel.length>0;sel.length=0;if(!had)shuffle(Object.keys(CATS)).slice(0,MAXCATS).forEach(k=>sel.push(k));catBr.set(sel);return catsSync();}
    case 'catsall':CFG.cats=Object.keys(CATS);return setup(CFG.mode);
    case 'catsnone':CFG.cats=[];return setup(CFG.mode);
    case 'catsedit':return catsBrowser({get:()=>CFG.cats,set:c=>{CFG.cats=c;store.set('cats',c);},onDone:()=>setup(CFG.mode)});
    case 'catsdone':{const o=catBr;catBr=null;if(o&&o.onDone)return o.onDone();return home();}
    case 'rminus':case 'rplus':{const st=RSTEP[CFG.mode];let i=st.indexOf(CFG.rounds);i+=t.dataset.act==='rplus'?1:-1;i=Math.max(0,Math.min(st.length-1,i));CFG.rounds=st[i];return setup(CFG.mode);}
    case 'back':return doBack();case 'home':return home();case 'howto':return howto();
    case 'lj':{const el=document.getElementById('ljname');const nm=el?el.value.trim().slice(0,14):'';if(!nm){if(el)el.focus();return;}store.set('myname',nm);if(!store.get('myav',''))store.set('myav',AVS[Math.floor(Math.random()*AVS.length)]);return enterRoomNav(()=>ONL.joinCode(JR));}
    case 'back2home':return home();
    case 'arcade':{const on=!store.get('arcade',true);store.set('arcade',on);if(window.ARC)ARC.set(on);return profileView();}
    case 'theme':return setTheme(t.dataset.v);
    case 'themecycle':{const _i=DD_THEMES.indexOf(ddTheme());return setTheme(DD_THEMES[(_i+1)%DD_THEMES.length]);}
    case 'sound':store.set('sound',!store.get('sound',true));if(TAB==='me')return profileView();t.textContent=store.get('sound',true)?'🔊':'🔇';return;
    case 'padd':CFG.players.push('لاعب '+(CFG.players.length+1));return setup(CFG.mode);
    case 'pdel':CFG.players.pop();return setup(CFG.mode);
    case 'start':return startGame();
    case 'again':return startGame();
    case 'ready':return ready();
    case 'nextq':G.i++;return next();
    case 'idk':return answerClassic(-1,'skip');
    case 'bwrite':return bluffWrite();
    case 'bsend':return bluffSend();
    case 'bvote':return bluffVote();
    case 'bnext':G.i++;return bluffRound();
  }
});
document.addEventListener('change',e=>{if(e.target.id==='catg'){catG=e.target.value;catsView();}});
document.addEventListener('input',e=>{
  if(e.target.classList.contains('pn'))CFG.players[+e.target.dataset.i]=e.target.value;
  if(e.target.id==='catq'){catQ=e.target.value;catsView();const el=document.getElementById('catq');if(el){el.focus();el.setSelectionRange(el.value.length,el.value.length);}}
  if(e.target.id==='rng'){CFG.rounds=+e.target.value;const r=document.getElementById('rv');if(r)r.textContent=CFG.rounds;}
  if(e.target.id==='orng'){const r=document.getElementById('orv');if(r)r.textContent=e.target.value;}
  if(e.target.id==='pfname'&&PF){PF.name=e.target.value.trim().slice(0,14);const b=document.getElementById('pfsave');if(b)b.disabled=!pfValid();}
});
document.addEventListener('keydown',e=>{if(e.key!=='Enter')return;if(e.target.id==='fake')bluffSend();});

const ONL=initOnline({picker,app,esc,shuffle,norm,Q,CATS,shell,sfx,home,store,catsBrowser,avh,avOK,setTab:k=>{TAB=k},catsOpen:()=>!!catBr,games:()=>games()});
window.__picker=picker;window.__catsBrowser=catsBrowser;window.__CFG=CFG;window.__sfx=sfx;window.__ONL=ONL;window.__lgHome=home;window.shell=shell;window.CATS=CATS;
/* initial screen painted at the end of boot, after the ported screens are defined */


/* ===== four screens rebuilt on the daghdagh-arcade-v3 base (inside boot scope) ===== */
const V3GAMES = [
      {
        id: 'speed-quiz',
        k: 'classic',
        title: 'سباق إجابات',
        desc: 'سرعة + أدرينالين',
        badge: 'مولّعة',
        players: '2-16',
        lime: true,
        svg: (onLime = true) => `
          <svg viewBox="0 0 120 96" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="14" y="66" width="92" height="16" rx="4" fill="#0B1405" stroke="${onLime ? '#3D5F1A' : '#73B824'}" stroke-width="3"/>
            <rect class="anim-tick-1" x="22" y="71" width="16" height="6" rx="1" fill="#A6F03B"/>
            <rect class="anim-tick-2" x="44" y="71" width="16" height="6" rx="1" fill="#73B824"/>
            <rect class="anim-tick-3" x="66" y="71" width="16" height="6" rx="1" fill="#EAFED6"/>
            <path class="anim-bolt" d="M68 8L34 44H56L50 62L88 28H64L68 8Z" fill="${onLime ? '#0B1405' : '#A6F03B'}" stroke="${onLime ? '#EAFED6' : '#0B1405'}" stroke-width="3"/>
          </svg>`
      },
{
        id: 'qarrab',
        k: 'qr',
        title: 'قرّب',
        desc: 'خمّنها بالحبّ',
        badge: 'بالـ vibes',
        players: '2-8',
        lime: false,
        svg: () => `
          <svg viewBox="0 0 120 96" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M18 68 A42 42 0 0 1 102 68" stroke="#3D5F1A" stroke-width="14"/>
            <path d="M18 68 A42 42 0 0 1 46 28" stroke="#73B824" stroke-width="14"/>
            <path d="M52 26 A42 42 0 0 1 82 32" stroke="#A6F03B" stroke-width="14"/>
            <g class="anim-needle">
              <polygon points="60,68 55,68 60,22 65,68" fill="#EAFED6" stroke="#0B1405" stroke-width="2"/>
            </g>
            <rect x="52" y="60" width="16" height="16" rx="4" fill="#A6F03B" stroke="#0B1405" stroke-width="3"/>
          </svg>`
      },
      {
        id: 'rank-list',
        k: 'rk',
        title: 'رتّب القايمة',
        desc: 'مخّك صاحي؟',
        badge: 'تحدّي',
        players: '2-8',
        lime: false,
        svg: () => `
          <svg viewBox="0 0 120 96" fill="none" xmlns="http://www.w3.org/2000/svg">
            <g class="anim-rank-a">
              <rect x="16" y="14" width="88" height="20" rx="6" fill="#A6F03B" stroke="#0B1405" stroke-width="3"/>
              <rect x="24" y="20" width="12" height="8" rx="2" fill="#0B1405"/>
              <rect x="44" y="21" width="48" height="6" rx="2" fill="#1A2B11"/>
            </g>
            <g class="anim-rank-b">
              <rect x="16" y="38" width="88" height="20" rx="6" fill="#73B824" stroke="#0B1405" stroke-width="3"/>
              <rect x="24" y="44" width="12" height="8" rx="2" fill="#EAFED6"/>
              <rect x="44" y="45" width="38" height="6" rx="2" fill="#0B1405"/>
            </g>
            <rect x="16" y="62" width="88" height="20" rx="6" fill="#3D5F1A" stroke="#A6F03B" stroke-width="2.5"/>
            <rect x="24" y="68" width="12" height="8" rx="2" fill="#A6F03B"/>
            <rect x="44" y="69" width="42" height="6" rx="2" fill="#EAFED6"/>
          </svg>`
      },
      {
        id: 'dice-liar',
        k: 'ld',
        title: 'كذّاب الزهر',
        desc: 'بلاش حوارات',
        badge: 'شكوك',
        players: '2-8',
        lime: false,
        svg: () => `
          <svg viewBox="0 0 120 96" fill="none" xmlns="http://www.w3.org/2000/svg">
            <g class="anim-die-1">
              <rect x="18" y="30" width="44" height="44" rx="9" fill="#EAFED6" stroke="#0B1405" stroke-width="4"/>
              <circle cx="31" cy="43" r="4.5" fill="#0B1405"/>
              <circle cx="49" cy="61" r="4.5" fill="#0B1405"/>
              <circle cx="40" cy="52" r="4.5" fill="#0B1405"/>
            </g>
            <g class="anim-die-2">
              <rect x="58" y="18" width="44" height="44" rx="9" fill="#A6F03B" stroke="#0B1405" stroke-width="4"/>
              <circle cx="71" cy="31" r="4" fill="#0B1405"/>
              <circle cx="89" cy="31" r="4" fill="#0B1405"/>
              <circle cx="71" cy="49" r="4" fill="#0B1405"/>
              <circle cx="89" cy="49" r="4" fill="#0B1405"/>
            </g>
          </svg>`
      },
      {
        id: 'letters',
        k: 'cl',
        title: 'حروف الدول',
        desc: 'حرف واحد ويقلب',
        badge: 'كلاسيك',
        players: '3-8',
        lime: true,
        svg: (onLime = true) => `
          <svg viewBox="0 0 120 96" fill="none" xmlns="http://www.w3.org/2000/svg">
            <g class="anim-tile-1">
              <rect x="10" y="30" width="30" height="38" rx="7" fill="${onLime ? '#0B1405' : '#A6F03B'}" stroke="${onLime ? '#EAFED6' : '#0B1405'}" stroke-width="3"/>
              <text x="25" y="57" text-anchor="middle" fill="${onLime ? '#A6F03B' : '#0B1405'}" font-weight="900" font-size="22">م</text>
            </g>
            <g class="anim-tile-2">
              <rect x="45" y="22" width="30" height="38" rx="7" fill="${onLime ? '#1A2B11' : '#EAFED6'}" stroke="#0B1405" stroke-width="3"/>
              <text x="60" y="49" text-anchor="middle" fill="${onLime ? '#EAFED6' : '#0B1405'}" font-weight="900" font-size="22">ب</text>
            </g>
            <g class="anim-tile-3">
              <rect x="80" y="30" width="30" height="38" rx="7" fill="${onLime ? '#0B1405' : '#73B824'}" stroke="${onLime ? '#EAFED6' : '#0B1405'}" stroke-width="3"/>
              <text x="95" y="57" text-anchor="middle" fill="${onLime ? '#A6F03B' : '#EAFED6'}" font-weight="900" font-size="22">أ</text>
            </g>
          </svg>`
      },
      {
        id: 'kolder',
        k: 'kd',
        title: 'كولدر',
        desc: 'ساقع ولا مولّع؟ قرّب تكسب',
        badge: 'الشلّة كلها',
        players: '2-8',
        svg: () => `
          <svg viewBox="0 0 120 108" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle class="anim-globe-pulse" cx="60" cy="54" r="36" stroke="#A6F03B" stroke-width="3"/>
            <circle cx="60" cy="54" r="34" fill="#0B1405" stroke="#A6F03B" stroke-width="3.5"/>
            <ellipse cx="60" cy="54" rx="16" ry="34" stroke="#73B824" stroke-width="2.5"/>
            <line x1="26" y1="54" x2="94" y2="54" stroke="#73B824" stroke-width="2.5"/>
            <g class="anim-globe-ring">
              <circle cx="60" cy="54" r="42" stroke="#3D5F1A" stroke-width="2.5" stroke-dasharray="10 8"/>
            </g>
            <rect x="54" y="48" width="12" height="12" rx="2" fill="#A6F03B" stroke="#0B1405" stroke-width="2.5"/>
          </svg>`
      },
      {
        id: 'atobis',
        k: 'ab',
        title: 'اتوبيس كومبليت',
        desc: 'حرف واحد و6 خانات',
        badge: 'الشلّة كلها',
        players: '2-16',
        svg: () => `
          <svg viewBox="2 12 116 82" class="ab-art" fill="none" xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges">
            <g class="ab-smoke"><rect x="10" y="30" width="7" height="7" fill="#A6F03B" opacity="0.85"/></g>
            <g class="ab-smoke b"><rect x="5" y="21" width="6" height="6" fill="#73B824" opacity="0.9"/></g>
            <g class="ab-bus">
              <rect x="14" y="36" width="92" height="40" rx="7" fill="#0B1405" stroke="#A6F03B" stroke-width="3.5"/>
              <rect x="22" y="44" width="34" height="12" fill="#3D5F1A"/>
              <rect x="62" y="44" width="34" height="12" fill="#3D5F1A"/>
              <rect x="96" y="60" width="8" height="6" fill="#A6F03B"/>
              <rect x="20" y="62" width="10" height="6" fill="#73B824"/>
              <g class="ab-wheel" style="transform-origin:34px 80px">
                <circle cx="34" cy="80" r="9" fill="#0B1405" stroke="#A6F03B" stroke-width="3"/>
                <rect x="32" y="76" width="4" height="8" fill="#A6F03B"/>
              </g>
              <g class="ab-wheel" style="transform-origin:86px 80px">
                <circle cx="86" cy="80" r="9" fill="#0B1405" stroke="#A6F03B" stroke-width="3"/>
                <rect x="84" y="76" width="4" height="8" fill="#A6F03B"/>
              </g>
              <rect x="46" y="19" width="28" height="17" rx="3" fill="#A6F03B" stroke="#0B1405" stroke-width="3"/>
              <text x="60" y="33" text-anchor="middle" fill="#0B1405" font-weight="900" font-size="13" font-family="Cairo,sans-serif">ب</text>
            </g>
          </svg>`
      }
    ];

const V3_TOP=['مين هيصيح الأول؟','كله بالـ 5 أرقام','بلاش غش يا نجم','الجو نار في دغدغ','مين هيعرفها؟','شد حيلك يا بطل','الوقت بيجري','كل نقطة بتحسب'];
const V3_BOT=['GG','كله تمام','مين الغدار؟','دغدغها','يلا بينا','شغل مخك','مفيش وقت','حلو كده'];
function v3track(cls,list){let o='';for(let r=0;r<4;r++)for(const p of list)o+='<span class="tk">'+p+'<b aria-hidden="true">•</b></span>';return '<div class="'+cls+'">'+o+'</div>';}
function v3nav(active){
  if(active==='profile'||active==='login')active='me';
  let items=[['home','الرئيسية','<path d="M12 3l9 8h-3v10h-5v-6h-2v6H6V11H3l9-8z"/>'],
               ['games','الألعاب','<path d="M6 8h12a4 4 0 014 4v4a3 3 0 01-5.2 2l-2-2H9.2l-2 2A3 3 0 012 16v-4a4 4 0 014-4zm2 3v2H6v2h2v2h2v-2h2v-2h-2v-2H8zm8 1a1.25 1.25 0 100 2.5A1.25 1.25 0 0016 12zm2 2.5a1.25 1.25 0 100 2.5 1.25 1.25 0 000-2.5z"/>'],
               ['me','حسابي','<path d="M12 12a4.5 4.5 0 100-9 4.5 4.5 0 000 9zm-8 9c0-3.9 3.6-7 8-7s8 3.1 8 7H4z"/>']];
  var _inRoom=false;try{_inRoom=!!(typeof ONL!=='undefined'&&ONL&&ONL.meta&&ONL.meta().code)}catch(e){}
  if(active!=='games'&&!_inRoom)items=items.filter(function(it){return it[0]!=='games'});
  return '<div class="bottom-nav-wrap" data-n="'+items.length+'"><nav class="bottom-nav" aria-label="التنقل الرئيسي">'+items.map(([k,label,p])=>
    '<button class="nav-item'+(k===active?' active':'')+'" data-tab="'+k+'" type="button"><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">'+p+'</svg><span>'+label+'</span></button>').join('')+'</nav></div>';
}
function refShell(inner,{screen='home'}={}){
  const _a=app();_a.className='lg-app app-shell';
  const snd=store.get('sound',true);
  _a.innerHTML='<div class="bg-sparkles" aria-hidden="true"></div>'
   +'<div class="ticker-wrap" aria-hidden="true">'+v3track('ticker-track',V3_TOP)+'</div>'
   +'<header class="top-bar"><div class="brand-badge">دغدغ</div><div class="top-actions">'
   +'<button class="toggle-btn active" data-act="themecycle" type="button" aria-label="غيّر ثيم اللعبة"><i class="theme-wheel" aria-hidden="true"></i><span>ثيم</span></button>'
   +'<button class="toggle-btn active" data-act="arcade" type="button" aria-label="تشغيل أو إيقاف الحركة"><span>حركة</span></button>'
   +'<button class="toggle-btn'+(snd?' active':'')+'" data-act="sound" type="button" aria-label="تشغيل أو إيقاف الصوت"><span>صوت</span></button>'
   +'</div></header>'
   +'<main class="screens-wrap"><section class="screen active" id="screen-'+screen+'">'+inner+'</section></main>'
   +'<div class="ticker-bottom" aria-hidden="true">'+v3track('ticker-track-rev',V3_BOT)+'</div>'
   +v3nav(screen);
  sparkle();
  nxEnter(_a);
  _a.classList.toggle('motion-off',!store.get('arcade',true));
  const _arc=_a.querySelector('[data-act=arcade]');
  if(_arc&&!_arc.__wired){_arc.__wired=1;_arc.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();const on=!store.get('arcade',true);store.set('arcade',on);_a.classList.toggle('motion-off',!on);_arc.classList.toggle('active',on);});}
}
function sparkle(){
  const el=document.querySelector('.bg-sparkles');if(!el||el.childElementCount)return;
  const spots=[[1.2,6,0],[95.6,10,1],[1.6,26,1],[95.9,34,0],[1.3,48,0],[95.7,56,1],[1.8,70,1],[95.5,76,0],[1.1,88,1],[95.8,92,0]];
  el.innerHTML=spots.map(([x,y,k],i)=>'<svg class="bg-spark" style="left:'+x+'%;top:'+y+'%;animation-delay:'+((i*0.7)%7).toFixed(1)+'s" width="'+(k?12:10)+'" height="'+(k?12:10)+'" viewBox="0 0 '+(k?12:10)+' '+(k?12:10)+'">'+(k?'<path d="M5 0h2v5h5v2H7v5H5V7H0V5h5z" fill="#A6F03B"/>':'<rect width="10" height="10" fill="#73B824"/>')+'</svg>').join('');
}
function welcome(){
  TAB='';clearTimer();
  refShell(`<div class="login-card"><span class="sticker login-sticker-pos">يلا ندخل</span>
  <div class="login-art" aria-hidden="true">
            <svg viewBox="0 0 130 100" fill="none" xmlns="http://www.w3.org/2000/svg" class="anim-key-pulse">
              <rect x="20" y="28" width="44" height="44" rx="12" fill="#A6F03B" stroke="#0B1405" stroke-width="4"/>
              <circle cx="42" cy="50" r="10" fill="#0B1405"/>
              <rect x="64" y="42" width="48" height="16" rx="4" fill="#EAFED6" stroke="#0B1405" stroke-width="4"/>
              <rect x="88" y="58" width="10" height="14" fill="#A6F03B" stroke="#0B1405" stroke-width="3"/>
              <rect x="102" y="58" width="8" height="10" fill="#73B824" stroke="#0B1405" stroke-width="3"/>
            </svg>
          </div>
  <h2 class="login-title">أهلاً بيك في دغدغ!</h2>
  <p class="login-sub">سجّل دخول عشان اسمك وأفاتارك يفضلوا محفوظين وسط الشلّة.</p>
  <div class="login-stack">
    <button class="arcade-btn shimmer-fx" data-lga="google" type="button">ادخل بحساب جوجل</button>
    <div id="lgaMsg" class="lga-msg"></div>
    <button class="arcade-btn secondary" data-lga="open" type="button">ادخل بالإيميل</button>
    <button class="guest-link" data-act="guest" type="button">كمّل من غير حساب</button>
  </div></div>`,{screen:'login'});
}
function games(){
  TAB='';
  refShell(`<div class="section-head"><h2 class="section-title">اختار <span>لعبتك</span></h2>
  <p class="section-sub">كل لعبة ليها كود.. ابعته للشلّة وخلي الضحك يضرب في السقف.</p></div>
  <div class="games-grid">${V3GAMES.map(g=>{
    const cls='game-card'+(g.lime?' lime-card':'')+(g.fullWidth?' full-width shimmer-fx':'');
    const top='<div class="card-top"><span class="sticker-sm">'+g.badge+'</span><span class="player-badge">'+g.players+'</span></div>';
    if(g.fullWidth)return '<button type="button" class="'+cls+'" data-act="pickmode" data-v="'+g.k+'"><div class="card-meta">'+top+'<h3 class="card-title">'+g.title+'</h3><p class="card-desc">'+g.desc+'</p></div><div class="card-art">'+g.svg()+'</div></button>';
    return '<button type="button" class="'+cls+'" data-act="pickmode" data-v="'+g.k+'"><div>'+top+'<h3 class="card-title">'+g.title+'</h3><p class="card-desc">'+g.desc+'</p></div><div class="card-art">'+g.svg(!g.lime)+'</div></button>';
  }).join('')}</div>`,{screen:'games'});
}
const SQUAD=[['king','الملك','يلا بينا!'],['detective','المحقق','مين هيصيح؟'],['astro','رائد الفضاء','جاهزين؟'],['pirate','القرصان','مين هناك؟'],['chef','الشيف','بلاش غش!']];
let squadRot=null,squadIdx=0;
const SQUAD_PAIRS=[[0,3],[1,4],[2,0],[3,1]];
function squadShow(i,j){
  document.querySelectorAll('#ddSquadRow .dd-av-slot').forEach((sl,idx)=>sl.classList.toggle('talk',idx===i||idx===j));
}
function squadTick(){
  squadIdx=(squadIdx+1)%SQUAD_PAIRS.length;
  const q=SQUAD_PAIRS[squadIdx];
  squadShow(q[0],q[1]);
}
function squadCycle(){
  clearInterval(squadRot);
  const slots=document.querySelectorAll('#ddSquadRow .dd-av-slot');
  if(!slots.length)return;
  const pair=SQUAD_PAIRS[squadIdx%SQUAD_PAIRS.length];
  squadShow(pair[0],pair[1]);
  squadRot=setInterval(squadTick,3200);
}
function squadSay(btn){
  clearInterval(squadRot);
  const slots=[...document.querySelectorAll('#ddSquadRow .dd-av-slot')];
  slots.forEach(sl=>sl.classList.remove('talk','hop'));
  btn.classList.add('talk','hop');
  setTimeout(()=>btn.classList.remove('hop'),360);
  squadRot=setInterval(squadTick,3200);
}

function home(){
  clearTimer();G=null;if(typeof ONL!=='undefined'&&ONL)ONL.leave();
  TAB='home';
  const nc=Object.keys(CATS).length;
  refShell(`<div class="home-hero">
          <!-- [NEW] Rotating dashed radar aura -->
          <svg class="hero-aura" viewBox="0 0 200 200" fill="none" aria-hidden="true">
            <circle cx="100" cy="100" r="88" stroke="#A6F03B" stroke-width="3" stroke-dasharray="10 8"/>
            <circle cx="100" cy="100" r="62" stroke="#73B824" stroke-width="2" stroke-dasharray="6 10"/>
          </svg>
          <!-- [NEW] Orbiting Micro-Stickers -->
          <span class="sticker dark orbit-sticker" style="bottom: 4px; left: 10px; font-size: 9px; padding: 1.5px 6px;">NO CAP</span>
          <span class="sticker alt orbit-sticker delay" style="bottom: 4px; left: 124px; font-size: 9px; padding: 1.5px 6px;">GG</span>

          <div>
            <div class="home-greet" id="homeGreet">أهلاً ${esc(store.get('myname',''))}</div>
            <h1 class="home-title">العب مع <span>صحابك</span></h1>
            <span class="sticker" id="qcount"><span class="qfig">${Q.length} سؤال</span><i class="qsep">•</i><span class="qfig">${nc} فئة</span></span>
          </div>
          <!-- Animated Pixel SVG: Cracked Game Controller wearing a Pixel Tarboush (Fez) -->
          <div class="home-hero-art" aria-hidden="true">
            <svg viewBox="0 0 140 120" fill="none" xmlns="http://www.w3.org/2000/svg" class="anim-float">
              <rect x="48" y="16" width="44" height="24" rx="4" fill="#3D5F1A" stroke="#0B1405" stroke-width="4"/>
              <rect x="52" y="20" width="36" height="8" fill="#73B824"/>
              <path d="M92 22 L106 26 L104 42" stroke="#A6F03B" stroke-width="4" stroke-linecap="square"/>
              <rect x="100" y="38" width="8" height="8" fill="#A6F03B" stroke="#0B1405" stroke-width="2"/>
              <g transform="rotate(-8 45 76)">
                <rect x="12" y="54" width="54" height="38" rx="12" fill="#EAFED6" stroke="#0B1405" stroke-width="4"/>
                <rect x="24" y="69" width="20" height="8" fill="#0B1405"/>
                <rect x="30" y="63" width="8" height="20" fill="#0B1405"/>
                <path d="M62 54 L56 66 L64 76 L58 92" stroke="#0B1405" stroke-width="4" stroke-linejoin="miter"/>
              </g>
              <g transform="rotate(8 95 76)">
                <rect x="74" y="54" width="54" height="38" rx="12" fill="#A6F03B" stroke="#0B1405" stroke-width="4"/>
                <circle cx="102" cy="66" r="4.5" fill="#0B1405"/>
                <circle cx="112" cy="74" r="4.5" fill="#0B1405"/>
                <circle cx="92" cy="74" r="4.5" fill="#0B1405"/>
                <circle cx="102" cy="82" r="4.5" fill="#0B1405"/>
                <path d="M78 54 L84 66 L76 76 L82 92" stroke="#0B1405" stroke-width="4" stroke-linejoin="miter"/>
              </g>
              <path class="anim-spark" d="M70 40 L74 49 L83 45 L77 54 L85 60 L75 60 L70 69 L65 60 L55 60 L63 54 L57 45 L66 49 Z" fill="#A6F03B" stroke="#0B1405" stroke-width="2.5"/>
            </svg>
          </div>
        </div>
  <button class="arcade-btn shimmer-fx" data-act="games" type="button">+ اعمل غرفة</button>
  <div class="join-card">
    <div class="join-label"><span>ادخل بكود الغرفة</span><span class="sticker alt" style="font-size:10px;">5 خانات</span></div>
    <div class="code-inputs" id="homeCodeInputs">
      <input class="code-box" type="text" maxlength="1" data-code="0" aria-label="الخانة الأولى" />
      <input class="code-box" type="text" maxlength="1" data-code="1" aria-label="الخانة الثانية" />
      <input class="code-box" type="text" maxlength="1" data-code="2" aria-label="الخانة الثالثة" />
      <input class="code-box" type="text" maxlength="1" data-code="3" aria-label="الخانة الرابعة" />
      <input class="code-box" type="text" maxlength="1" data-code="4" aria-label="الخانة الخامسة" />
    </div>
    <input id="ocode" type="hidden" maxlength="5" />
    <button class="arcade-btn secondary" data-act="joincode" type="button" disabled>ادخل الغرفة</button>
  </div>
  <div id="frstrip"></div>
  <div class="home-pills">
    <button class="pill-sticker" data-act="howto" type="button">إزاي ألعب؟</button>
    ${INST_OFF?'':'<button class="pill-sticker" data-act="install" type="button">ثبّتها كتطبيق</button>'}
    <a class="pill-sticker" href="/about">عن اللعبة</a>
  </div>
  <div class="dd-squad-wrap"><section class="dd-squad-stage" aria-label="الشلّة جاهزة">
    <div class="dd-squad-pill">الشلّة جاهزة...</div>
    <span class="dd-stage-sticker left">100% EGY</span>
    <span class="dd-stage-sticker right">GG!</span>
    <svg class="dd-deco s1" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z"/></svg>
    <svg class="dd-deco s2" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z"/></svg>
    <svg class="dd-deco s3" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l2 7h7l-5.5 4 2 7L12 16l-5.5 4 2-7L3 9h7z"/></svg>
    <svg class="dd-deco s4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l2 7h7l-5.5 4 2 7L12 16l-5.5 4 2-7L3 9h7z"/></svg>
    <div class="dd-squad-row" id="ddSquadRow">${SQUAD.map(([id,nm,say],i)=>`<button class="dd-av-slot${i===0||i===3?' talk':''}" type="button" data-squad="${i}" data-say="${say}" aria-label="${nm}"><span class="dd-bubble" role="status">${say}</span><img class="avimg dd-av av-anim av-${id}" alt="${nm}" width="66" height="66" decoding="async" src="${avSrc(id)}"><span class="dd-av-shadow"></span></button>`).join('')}</div>
    <div class="dd-stage-floor" aria-hidden="true"></div>
  </section></div>`,{screen:'home'});
  frStrip();squadCycle();
}
function profileForm(first){
  clearTimer();if(typeof ONL!=='undefined'&&ONL)ONL.leave();
  if(!PF||PF.first!==first)PF={first,name:String(store.get('myname','')),av:store.get('myav','')};
  TAB=first?'':'me';
  const av=PF.av||AVS[0];if(!PF.av)PF.av=av;
  const tiles=AVS.map(a=>'<button type="button" class="avatar-tile'+(a===av?' selected':'')+'" data-pf="av" data-v="'+a+'" aria-label="'+((AVBY[a]||{}).name||'أفاتار')+'"><img class="avimg av-anim av-'+a+'" alt="" width="56" height="56" decoding="sync" src="'+avSrc(a)+'"></button>').join('');
  const _th=ddTheme();
  const extra=first?'':`<div class="theme-row"><div class="terminal-label">لونك في اللعبة</div><div class="theme-swatches">${DD_THEMES.map(k=>`<button class="theme-sw sw-${k}${_th===k?' on':''}" data-act="theme" data-v="${k}" type="button" aria-label="${k==='green'?'أخضر':k==='blue'?'أزرق':'فاتح'}"></button>`).join('')}</div></div>
  <div class="mode-switch" style="margin-top:18px">
    <button class="mode-btn" data-act="friends" type="button">صحابي</button>
    ${INST_OFF?'':'<button class="mode-btn" data-act="install" type="button">ثبّت التطبيق</button>'}
    <button class="mode-btn" data-act="howto" type="button">إزاي ألعب؟</button>
    <button class="mode-btn" data-act="arcade" type="button">الخلفية المتحركة</button>
    <button class="mode-btn" data-act="sound" type="button">الصوت</button>
  </div>${window.LGAuth?LGAuth.card():''}`;
  refShell(`<div class="section-head"><h2 class="section-title">اختار <span>شخصيتك</span></h2>
  <p class="section-sub">${first?'اعمل بروفايلك السريع.. بيتحفظ على موبايلك بس.':'بروفايلك.. اسمك وأفاتارك في اللعب.'}</p></div>
  <div class="pf-wrap">
    <div class="pf-col">
      <div class="profile-preview shimmer-fx"><div class="preview-avatar">${avh(av,'avt')}</div><div>
        <div class="preview-name" id="v3pname">${esc(PF.name||'نجم دغدغ')}</div>
        <div class="preview-tag">جاهز يخش أوضة ويصيح</div></div></div>
      <div class="terminal-input-wrap"><label class="terminal-label" for="pfname">اسمك في اللعب</label>
        <input class="terminal-input" id="pfname" type="text" maxlength="14" placeholder="اكتب اسمك..." value="${esc(PF.name||'')}" /></div>
    </div>
    <div class="pf-col">
      <div class="terminal-label" style="margin-bottom:8px;">اختار أفاتار (${AVS.length} شخصية)</div>
      <div class="avatar-grid">${tiles}</div>
      <button class="arcade-btn shimmer-fx" id="pfsave" data-pf="save" type="button" ${PF.name&&PF.av?'':'disabled'}>${first?'يلا نبدأ!':'حفظ'}</button>
    </div>
  </div>
  ${extra}`,{screen:first?'login':'profile'});
  const nm=document.getElementById('pfname');
  if(nm)nm.addEventListener('input',()=>{PF.name=nm.value.trim().slice(0,14);const pv=document.getElementById('v3pname');if(pv)pv.textContent=PF.name||'نجم دغدغ';const sv=document.getElementById('pfsave');if(sv)sv.disabled=!(PF.name&&PF.av);});
}
/* backspace walks back one box: clear the current letter and step to the previous box */
document.addEventListener('keydown',e=>{
  if(e.key!=='Backspace')return;
  const b=e.target.closest&&e.target.closest('[data-code]');if(!b)return;
  const box=b.closest('.code-inputs');if(!box)return;
  e.preventDefault();
  const i=+b.dataset.code;
  const prev=i>0?box.querySelector('[data-code="'+(i-1)+'"]'):null;
  if(b.value)b.value='';
  else if(prev)prev.value='';
  if(prev)prev.focus();else b.focus();
  const v=[...box.querySelectorAll('[data-code]')].map(x=>x.value.toUpperCase()).join('');
  const hid=document.getElementById('ocode');if(hid)hid.value=v;
  const jb=box.parentElement&&box.parentElement.querySelector('[data-act="joincode"]');if(jb)jb.disabled=(v.length!==5);
});
document.addEventListener('input',e=>{const b=e.target.closest&&e.target.closest('[data-code]');if(!b)return;
  const box=b.closest('.code-inputs');const v=[...box.querySelectorAll('[data-code]')].map(i=>i.value.toUpperCase()).join('');
  const hid=document.getElementById('ocode');if(hid)hid.value=v;const jb=box.parentElement&&box.parentElement.querySelector('[data-act="joincode"]');if(jb)jb.disabled=(v.length!==5);
  if(b.value){const nx=b.nextElementSibling;if(nx&&nx.dataset&&nx.dataset.code!==undefined)nx.focus();}});
try{document.body.setAttribute('data-theme',document.documentElement.getAttribute('data-theme')||'green');}catch(e){}
/* ===== اختار لعبتك: his picker, markup and values copied verbatim from his reference ===== */
var PICK_ORDER=["classic","qr","rk","ld","cl","kd","ab","mn"];
var DD_HIDE_CARDS=["mn"];   /* his call: مين أنا has no mode yet, so its card is left out at render; PICK_ORDER stays as he wrote it */
var FILLED={classic:1,cl:1};
var PICK_GAMES=[
{id:"classic",name:"سباق إجابات",desc:"سرعة + أدرينالين",badge:"مولّعة",min:2,max:16},
{id:"rk",name:"رتّب القايمة",desc:"مخّك صاحي؟",badge:"تحدّي",min:2,max:8},
{id:"ld",name:"كذّاب الزهر",desc:"بلاش حوارات",badge:"شكوك",min:2,max:8},
{id:"cl",name:"حروف الدول",desc:"حرف واحد ويقلب",badge:"كلاسيك",min:3,max:8},
{id:"kd",name:"كولدر",desc:"ساقع ولا مولّع؟ قرّب تكسب",badge:"الشلّة كلها",min:2,max:8},
{id:"qr",name:"قرّب",desc:"خمّنها بالحبّ",badge:"بالـ vibes",min:2,max:8},
{id:"mn",name:"مين أنا",desc:"مين اللي برا السرب؟",badge:"شكوك",min:5,max:16},
{id:"ab",name:"أتوبيس كومبليت",desc:"حرف واحد و8 خانات",badge:"الشلّة كلها",min:2,max:16}
];
function logoSVG(id){
  return '<img class="emblem-img" src="assets/emblem-'+id+'.png" alt="شعار اللعبة">';
}
function pickerHTML(){
  var cards=PICK_ORDER.filter(function(id){return DD_HIDE_CARDS.indexOf(id)<0;}).map(function(id){
    var g=PICK_GAMES.filter(function(x){return x.id===id;})[0];
    var badge=id==="mn"?"برا السرب":g.badge;
    return '<button class="pick-card'+(FILLED[g.id]?" filled":"")+'" data-act="pick" data-val="'+g.id+'"'
      +' aria-label="العب '+g.name+" — من "+g.min+" لـ "+g.max+' لاعب">'
      +'<span class="pick-top"><span class="badge">'+badge+'</span>'
      +'<span class="range">'+g.min+"-"+g.max+'</span></span>'
      +'<span class="pick-name">'+g.name+'</span><span class="desc">'+g.desc+"</span>"
      +'<span class="pick-art">'+logoSVG(g.id)+"</span></button>";
  }).join("");
  return '<section class="pick-head"><span class="sticker gold">يلا بينا!</span>'
    +"<h1>اختار <span>لعبتك</span></h1>"
    +"<p>كل لعبة ليها كود.. ابعته للشلّة وخلي الضحك يضرب في السقف.</p></section>"
    +'<section class="pick-grid">'+cards+"</section>";
}
function pickView(){
  clearTimer();G=null;if(typeof ONL!=='undefined'&&ONL)ONL.leave();TAB='games';
  const _th=ddTheme(),_mot=store.get('arcade',true)?'':' motion-off';
  shell('<div class="phone'+(_th==='light'?'':' dark')+_mot+'" data-theme="'+_th+'"><div class="stack anim">'+pickerHTML()+'</div></div>',{title:'دغدغ',nav:true,back:false});
  setTimeout(()=>{const sc=document.getElementById('scr');if(sc)sc.scrollTop=0;try{window.scrollTo(0,0)}catch(e){}},0);
}

/* app.js boots before this file loads, so paint the first screen again on the new base */


JR?linkJoin():(profileOk()?pickView():((window.LGAuth&&!localStorage.getItem('lo3ba_guest')&&!localStorage.getItem('lo3ba_acct'))?welcome():profileForm(true)));

}

/* tap pixel burst and win confetti, ported from the file */
(function(){
  var motionOn=function(){try{return store.get('arcade',true)}catch(e){return true}};
  document.addEventListener('pointerdown',function(e){
    if(!motionOn())return;
    var colors=['#A6F03B','#73B824','#EAFED6'];
    for(let i=0;i<7;i++){
      const b=document.createElement('div');b.className='px-burst';
      b.style.left=e.clientX+'px';b.style.top=e.clientY+'px';b.style.background=colors[i%colors.length];
      const a=(Math.PI*2/7)*i+Math.random()*0.4,d=24+Math.random()*36;
      b.style.setProperty('--tx',Math.cos(a)*d+'px');b.style.setProperty('--ty',Math.sin(a)*d+'px');
      document.body.appendChild(b);setTimeout(()=>b.remove(),550);
    }
  });
  window.__confetti=function(){
    if(!motionOn())return;
    var sh=document.querySelector('.app-shell');
    if(sh){sh.classList.remove('micro-shake');void sh.offsetWidth;sh.classList.add('micro-shake');setTimeout(function(){sh.classList.remove('micro-shake')},400);}
    var colors=['#A6F03B','#73B824','#EAFED6','#3D5F1A'];
    for(let i=0;i<18;i++){
      const c=document.createElement('div');c.className='px-confetti';
      c.style.left=(Math.random()*100)+'vw';c.style.background=colors[i%colors.length];
      c.style.setProperty('--dx',(Math.random()*90-45)+'px');c.style.setProperty('--rot',(Math.random()*540-270)+'deg');c.style.setProperty('--dur',(0.9+Math.random()*0.8)+'s');
      document.body.appendChild(c);setTimeout(()=>c.remove(),1800);
    }
  };
})();
