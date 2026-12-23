// Entry point.
boot();
try{document.documentElement.setAttribute("data-booted","1")}catch(e){}
if("serviceWorker" in navigator){
  const born=Date.now();let pending=false,reloaded=false;
  // Auto-reload only at breaks: home/tabs, or a standalone reveal/final screen. In an online room (a reload would leave it)
  // or mid-question, show a small non-blocking banner instead.
  const inRoom=()=>{try{return !!(window.__ONL&&__ONL.meta&&__ONL.meta().code);}catch(e){return false;}};
  const typing=()=>{const a=document.activeElement;return !!(a&&/INPUT|TEXTAREA/.test(a.tagName)&&a.value);};
  const safe=()=>{if(inRoom()||typing())return false;
    return !!document.querySelector('.tabs,[data-act="nextq"],[data-act="again"],[data-act="bnext"]');};
  const banner=()=>{if(document.getElementById('updbn'))return;const d=document.createElement('button');d.id='updbn';
    d.textContent='تحديث جديد، دوس للتحديث';
    d.style.cssText='position:fixed;top:6px;left:50%;transform:translateX(-50%);z-index:99;background:#ffd23f;color:#151515;border:3px solid #151515;border-radius:12px;padding:4px 10px;font:800 12px inherit;font-family:inherit;white-space:nowrap;box-shadow:2px 2px 0 #151515;max-width:92vw';
    d.onclick=()=>{reloaded=true;location.reload();};document.body.appendChild(d);};
  const go=()=>{if(reloaded)return;if(safe()){reloaded=true;location.reload();}else{pending=true;banner();}};
  const had=!!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener('controllerchange',()=>{if(had)go();});
  setInterval(()=>{if(pending&&!reloaded)go();},2000);
  window.addEventListener("load",()=>{
    navigator.serviceWorker.register("sw.js",{updateViaCache:'none'}).then(reg=>{
      const chk=()=>reg.update().catch(()=>{});
      document.addEventListener('visibilitychange',()=>{if(!document.hidden)chk();});
      setInterval(chk,300000);
    }).catch(()=>{});
  });
}
