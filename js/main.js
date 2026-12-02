// Entry point.
boot();
if("serviceWorker" in navigator){
  const born=Date.now();let pending=false,reloaded=false;
  // Reload only where nothing can be lost: a home/tab screen, no online room, no typing.
  const safe=()=>{const a=document.activeElement;if(a&&/INPUT|TEXTAREA/.test(a.tagName)&&a.value)return false;
    try{if(window.__ONL&&__ONL.debug().room)return false;}catch(e){}
    return !!document.querySelector('.tabs');};
  const go=()=>{if(reloaded)return;if(safe()){reloaded=true;location.reload();}else pending=true;};
  const had=!!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener('controllerchange',()=>{if(had)go();});
  setInterval(()=>{if(pending)go();},3000);
  window.addEventListener("load",()=>{
    navigator.serviceWorker.register("sw.js",{updateViaCache:'none'}).then(reg=>{
      const chk=()=>reg.update().catch(()=>{});
      document.addEventListener('visibilitychange',()=>{if(!document.hidden)chk();});
      setInterval(chk,300000);
    }).catch(()=>{});
  });
}
