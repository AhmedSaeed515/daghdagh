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

let LASTSCR=null,LASTENTRY=null;function shell(inner,{back=true,nav=false,title='',scrollKey=''}={}){const _a=app();_a.classList.toggle('art-result-screen',inner.includes('class="art-result-page"'));const _entry=title+'|'+nav,_k=_entry+'|'+scrollKey;const _o=document.getElementById('scr'),_st=(_k===LASTSCR&&_o)?_o.scrollTop:0;LASTSCR=_k;if(_entry!==LASTENTRY){LASTENTRY=_entry;_a.classList.remove('enter');void _a.offsetWidth;_a.classList.add('enter');}_a.innerHTML=`<div class="top">${back?'<button class="icon" data-act="back" aria-label="رجوع">→</button>':'<span></span>'}${title?`<div class="tlt">${title}</div>`:`<div class="logo"><img src="assets/logo.svg" alt="" width="34" height="34" style="vertical-align:middle;margin-inline-end:8px"><b>دغدغ</b></div>`}<button class="icon" data-act="sound">${store.get('sound',true)?IC.on:IC.off}</button></div><div class="scr${nav?' hasnav':''}" id="scr"><div class="scin" id="scin">${inner}</div></div>${nav?tabsHtml():''}`;if(_st){const _n=document.getElementById('scr');if(_n)_n.scrollTop=_st;}requestAnimationFrame(()=>{fitScr();fitQ();try{document.fonts&&document.fonts.ready&&document.fonts.ready.then(()=>fitQ())}catch(e){}if(_st){const _n=document.getElementById('scr');if(_n)_n.scrollTop=_st;}});}
function fitScr(){const s=document.getElementById('scr'),n=document.getElementById('scin');if(!s||!n)return;n.style.zoom='';s.classList.remove('fit');if(n.querySelector('.search,.catsec,.avgrid,.sbox,.f2')){s.classList.add('free');return;}s.classList.remove('free');const cs=getComputedStyle(s),av=s.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom),h=n.getBoundingClientRect().height;if(h>av+1){const z=av/h;if(z<(n.querySelector('.hero,.rgrid,.jgrid,.jlls,.mdp')?.55:.78)){s.classList.add('free');return;}s.classList.add('fit');n.style.zoom=z.toFixed(3);}}
function fitQ(){const q=document.querySelector('.art-round .q');if(!q)return;q.style.removeProperty('font-size');const cs=getComputedStyle(q);const fs=parseFloat(cs.fontSize);let lh=parseFloat(cs.lineHeight);if(!lh||lh<fs*0.8)lh=fs*1.15;const maxH=lh*2+2;let s=fs,g=0;while(q.getBoundingClientRect().height>maxH+1&&s>16&&g++<30){s-=1;q.style.setProperty('font-size',s+'px','important')}}
addEventListener('resize',()=>requestAnimationFrame(fitScr));
const AVS=(window.DD_AV25_IDS||[]).slice();
const AVBY=window.DD_AV25_BY_ID||{};
if(window.DD_AV25_MOUNT)window.DD_AV25_MOUNT();
const avOK=a=>AVS.includes(a)?a:AVS[[...String(a||'x')].reduce((q,c)=>q+c.codePointAt(0),0)%AVS.length];
const avh=(a,c)=>{const k=avOK(a),o=AVBY[k];return `<span class="av ${c||''}" role="img" aria-label="${o?o.name:''}">${o?o.svg:''}</span>`;};
window.avh=avh;window.setTabK=k=>{TAB=k};
/* give each rendered avatar its own timing so a screen full of them is not in lockstep */
(()=>{if(!window.DD_AV25_PACE||!window.MutationObserver)return;let t=0;const pace=()=>{const n=document.querySelectorAll('.av');for(let i=0;i<n.length;i++)try{window.DD_AV25_PACE(n[i],i)}catch(e){}};const obs=new MutationObserver(()=>{clearTimeout(t);t=setTimeout(pace,50)});try{obs.observe(document.documentElement,{childList:true,subtree:true})}catch(e){}pace();})();
(()=>{const a=store.get('myav','');if(a&&!AVS.includes(a))store.set('myav',avOK(a));})();
let PF=null;
const pfValid=()=>!!(PF&&PF.name&&PF.av);
function profileOk(){return !!(store.get('myname','')&&store.get('myav',''));}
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
   <button class="mode" data-act="theme"><span class="ic">${store.get('dark',false)?IC.sun:IC.moon}</span><span class="tx"><b>${store.get('dark',false)?'الوضع الفاتح':'الوضع الداكن'}</b><small>بدّل بين الفاتح والداكن.</small></span><span class="ch">‹</span></button>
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
  if(k==='av'){PF.av=v;return profileForm(PF.first);}
  if(k==='save'&&pfValid()){store.set('myname',PF.name);store.set('myav',PF.av);PF=null;if(window.LGAuth)LGAuth.push();if(window.FR&&FR.sync)FR.sync();return home();}
}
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
  const T=window.MODE_TILES||{},order=['classic','qr','mia','rk','ld','cl','kd']; // المافيا is off the grid for now; its mode code stays in js/online/online.js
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
  <div class="foot"><button class="link" data-act="howto">إزاي ألعب؟</button> · <button class="link" data-act="install">ثبّتها كتطبيق</button></div>`,{back:false,nav:true});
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
function goBack(){catBr=null;const p=VH.pop();if(!p)return home();NAVING=true;CURV=p;try{p.f();}finally{NAVING=false;}}
function inPlay(){try{const d=ONL&&ONL.debug&&ONL.debug();if(d&&d.S&&d.S.ph&&!['lobby','fin'].includes(d.S.ph))return true;}catch(e){}
 const s=document.getElementById('scr');if(!s)return false;
 if(G&&s.querySelector('.qmeta,.opts'))return true;
 return !!s.querySelector('.jgrid,.rgrid')&&!s.querySelector('.res.good');}
function tryBack(fromPop){
  if(inPlay()&&!confirm('تخرج من اللعبة؟ اللي لعبته هيضيع.')){if(fromPop){try{history.pushState({v:1},'');HD++;}catch(e){}}return;}
  if(VH.length)return goBack();
  if(CURV&&CURV.n!=='home')return home();
}
function doBack(){if(HD>0){try{history.back();return;}catch(e){}}tryBack(false);}
// A room is not a tracked view: it draws itself. Register one history entry so both the in-app
// back arrow and the phone's own back return home instead of leaving the document or doing nothing.
function enterRoomNav(fn){
  if(!NAVING&&(!CURV||CURV.n!=='room')){CURV={n:'room',f:()=>home()};try{history.pushState({v:1},'');HD++;}catch(e){}}
  return fn();
}
function trk(n,fn,reset){return function(...a){if(n!=='cats')catBr=null;if(reset){VH=[];CURV=null;if(HD>0){const k=HD;HD=0;SKIP++;try{history.go(-k);}catch(e){SKIP--;}}}else if(!NAVING){if(CURV&&CURV.n!==n){VH.push(CURV);try{history.pushState({v:1},'');HD++;}catch(e){}}}CURV={n,f:()=>fn.apply(null,a)};return fn.apply(this,a);}}
home=trk('home',home,true);setup=trk('setup',setup);catsBrowser=trk('cats',catsBrowser);profileView=trk('me',profileView);installView=trk('inst',installView);howto=trk('how',howto);
CURV={n:'home',f:()=>home()};const _ool=()=>ONL.open();openOnline=trk('onl',_ool);
window.__trk=trk;window.__back=doBack;window.__nd=()=>({VH:VH.map(v=>v.n),HD,CURV:CURV&&CURV.n});
window.__navPopSilent=function(){VH.pop();CURV=null;if(HD>0){HD--;SKIP++;try{history.back();}catch(e){SKIP--;}}};
window.addEventListener('popstate',()=>{if(SKIP>0){SKIP--;return;}HD=Math.max(0,HD-1);tryBack(true);});

// ---------- events ----------
document.addEventListener('click',e=>{
  const t=e.target.closest('button');if(!t)return;
  if(!t.dataset.pick&&!t.dataset.bv&&!t.dataset.o)sfx.tap();
  if(t.dataset.pf)return pfClick(t);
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
    case 'newroom':return enterRoomNav(()=>ONL.create());
    case 'joincode':return enterRoomNav(()=>ONL.join());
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
    case 'theme':{const d=!store.get('dark',false);store.set('dark',d);document.documentElement.classList.toggle('dk',d);const m=document.querySelector('meta[name=theme-color]');if(m)m.content=d?'#14141a':'#efece3';return profileView();}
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
JR?linkJoin():(profileOk()?home():((window.LGAuth&&!localStorage.getItem('lo3ba_guest')&&!localStorage.getItem('lo3ba_acct'))?welcome():profileForm(true)));
}
