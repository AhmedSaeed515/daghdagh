// Entry point.
boot();

// Deep links, behind the normal boot: ?new=1 opens straight into a new room, and
// ?game=<key> opens a new room already set to that game (keys are the ones in
// MODE_TILES). A normal visit, an unknown game, or a device with no profile yet
// leaves the home screen exactly as it is - nothing here runs for them.
// Build the games grid's markup while the browser is idle, so the first tap on
// «الألعاب» paints instead of assembling ~200KB of card markup on the spot.
(function(){
  var go=function(){try{if(window.__ddWarmGrid)window.__ddWarmGrid()}catch(e){}};
  if('requestIdleCallback' in window)requestIdleCallback(go,{timeout:2500});else setTimeout(go,1200);
})();

(function(){
  try{
    var q=new URLSearchParams(location.search);
    var game=(q.get('game')||'').toLowerCase();
    var fresh=q.get('new')==='1'||q.get('new')==='true';
    if(!game&&!fresh)return;
    var tiles=window.MODE_TILES||{};
    if(game&&!Object.prototype.hasOwnProperty.call(tiles,game))game='';
    if(!game&&!fresh)return;
    if(!localStorage.getItem('lo3ba_myname'))return;
    setTimeout(function(){
      try{
        var onl=window.__ONL;
        if(!onl||!onl.open)return;
        onl.open();
        if(game&&onl.createGame)onl.createGame(game);else onl.create();
        try{history.replaceState(null,'',location.pathname);}catch(e){}
      }catch(e){}
    },80);
  }catch(e){}
})();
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
  navigator.serviceWorker.register("sw.js",{updateViaCache:'none'}).then(reg=>{
      const chk=()=>reg.update().catch(()=>{});
      document.addEventListener('visibilitychange',()=>{if(!document.hidden)chk();});
      setInterval(chk,300000);
    }).catch(()=>{});
}
