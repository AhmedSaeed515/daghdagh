/* The question bank is about 1.3 MB of data. It loads after the app has booted and is
   interactive, so the home screen never waits for it. Until it lands, starting a game
   is held back with one small note instead of opening a room with an empty pool. */
(function(){
var FILES=["js/data/audit-fix.js?v=133","js/data/questions/qb2a.js?v=132","js/data/questions/qb3a.js?v=132","js/data/questions/qb4a.js?v=132","js/data/questions/qb5a.js?v=132","js/data/questions/qb6a.js?v=132","js/data/questions/qb7a.js?v=132","js/data/questions/qb8a.js?v=132","js/data/questions/qb9a.js?v=132","js/data/questions/qb10a.js?v=132","js/data/questions/qb11a.js?v=132","js/data/questions/qb12a.js?v=132","js/data/questions/qb13a.js?v=132","js/data/questions/qb14a.js?v=132","js/data/questions/qb15a.js?v=132","js/data/questions/qb16a.js?v=132","js/data/questions/qb17a.js?v=132","js/data/questions/qb18a.js?v=132","js/data/questions/qb19a.js?v=132","js/data/questions/qb20a.js?v=132","js/data/questions/qb21a.js?v=132","js/data/questions/qb22a.js?v=132","js/data/questions/qb23a.js?v=132","js/data/questions/qb24a.js?v=132","js/data/questions/qb25a.js?v=132","js/data/questions/qb25b.js?v=132","js/data/questions/qb26a.js?v=132","js/data/questions/qb27a.js?v=132","js/data/questions/qb28a.js?v=132","js/data/questions/qb29a.js?v=132","js/data/questions/qb30a.js?v=132","js/data/questions/qb31a.js?v=132","js/data/questions/qb32a.js?v=132","js/data/questions/qb33a.js?v=132","js/data/questions/qb34a.js?v=132","js/data/questions/qb35a.js?v=132","js/data/questions/qb36a.js?v=132","js/data/questions/qb37a.js?v=132","js/data/questions/qb38a.js?v=132","js/data/questions/qb39a.js?v=132","js/data/questions/qb40a.js?v=132","js/data/questions/qb41a.js?v=132","js/data/questions/qb42a.js?v=132","js/data/questions/qb43a.js?v=132","js/data/questions/qtmdb.js?v=132","js/data/questions/qfb1.js?v=132","js/data/questions/qfb2.js?v=132","js/data/questions/qfb3.js?v=132","js/data/questions/qb1a.js?v=132","js/data/questions/qb1b.js?v=132","js/data/questions/qb1c.js?v=132"];
var pending=null,ready=false,toast=null,started=false;
function note(on){
  if(on&&!toast){toast=document.createElement('div');toast.id='ddbn';
    toast.textContent='بنجهّز الأسئلة…';
    toast.style.cssText='position:fixed;left:50%;bottom:96px;transform:translateX(-50%);z-index:99998;background:#A6F03B;color:#0B1405;font:900 13px/1 Alexandria,Rubik,Cairo,system-ui,sans-serif;padding:11px 18px;border-radius:999px;box-shadow:0 6px 18px rgba(0,0,0,.45);pointer-events:none';
    document.body.appendChild(toast);}
  if(!on&&toast){try{toast.remove()}catch(e){}toast=null;}
}
function merge(){
  try{if(window.QX&&QX.rows&&QX.rows.length){Q.push.apply(Q,QX.rows);Object.assign(CATS,QX.cats);}}catch(e){}
  try{if(window.__ddAuditFix)window.__ddAuditFix();}catch(e){}
  ready=true;window.__bankReady=true;note(false);
  /* the home screen painted before the banks landed: refresh its question count */
  try{var sp=document.querySelectorAll('.home-hero .sticker');for(var i=0;i<sp.length;i++){if(/سؤال/.test(sp[i].textContent))sp[i].textContent=Q.length+' سؤال • '+Object.keys(CATS).length+' فئة';}}catch(e){}

  var el=pending;pending=null;
  if(el){try{el.click();}catch(e){}}
}
function load(i){
  if(i>=FILES.length){merge();return;}
  var s=document.createElement('script');s.src=FILES[i];
  s.onload=function(){load(i+1);};
  s.onerror=function(){load(i+1);};
  document.head.appendChild(s);
}
function start(){if(started)return;started=true;load(0);}
function kick(){if(window.requestIdleCallback)requestIdleCallback(start,{timeout:1200});else setTimeout(start,600);}
document.addEventListener('click',function(e){
  if(ready)return;
  var t=e.target&&e.target.closest?e.target.closest('[data-act="pickmode"]'):null;
  if(!t)return;
  e.preventDefault();e.stopPropagation();
  pending=t;note(true);kick();
},true);
if(document.readyState==='complete')kick();else window.addEventListener('load',kick,{once:true});
})();
