/* Daghdagh avatar set: the owner's 20 characters, cut from his sheet.
   Classic script (not a module) so it loads before app.js.
   Ids are permanent: a saved avatar is validated against DD_AV20_IDS. */
(function(){
var AVATARS = [
  { id: "base",      name: "الأساسي",      src: "assets/avatars/base.png",      cls: "av-base" },
  { id: "warrior",   name: "المحارب",      src: "assets/avatars/warrior.png",   cls: "av-warrior" },
  { id: "detective", name: "المحقق",       src: "assets/avatars/detective.png", cls: "av-detective" },
  { id: "champ",     name: "البطل",        src: "assets/avatars/champ.png",     cls: "av-champ" },
  { id: "king",      name: "الملك",        src: "assets/avatars/king.png",      cls: "av-king" },
  { id: "wizard",    name: "الساحر",       src: "assets/avatars/wizard.png",    cls: "av-wizard" },
  { id: "astro",     name: "رائد الفضاء",  src: "assets/avatars/astro.png",     cls: "av-astro" },
  { id: "pirate",    name: "القرصان",      src: "assets/avatars/pirate.png",    cls: "av-pirate" },
  { id: "chef",      name: "الشيف",        src: "assets/avatars/chef.png",      cls: "av-chef" },
  { id: "doctor",    name: "الطبيب",       src: "assets/avatars/doctor.png",    cls: "av-doctor" },
  { id: "ninja",     name: "النينجا",      src: "assets/avatars/ninja.png",     cls: "av-ninja" },
  { id: "dj",        name: "الدي جي",      src: "assets/avatars/dj.png",        cls: "av-dj" },
  { id: "cowboy",    name: "الكاوبوي",     src: "assets/avatars/cowboy.png",    cls: "av-cowboy" },
  { id: "hero",      name: "البطل الخارق", src: "assets/avatars/hero.png",      cls: "av-hero" },
  { id: "biz",       name: "المستثمر",     src: "assets/avatars/biz.png",       cls: "av-biz" },
  { id: "artist",    name: "الرسام",       src: "assets/avatars/artist.png",    cls: "av-artist" },
  { id: "rock",      name: "الروك ستار",   src: "assets/avatars/rock.png",      cls: "av-rock" },
  { id: "pilot",     name: "الطيار",       src: "assets/avatars/pilot.png",     cls: "av-pilot" },
  { id: "clown",     name: "المهرج",       src: "assets/avatars/clown.png",     cls: "av-clown" },
  { id: "athlete",   name: "الرياضي",      src: "assets/avatars/athlete.png",   cls: "av-athlete" }
];
/* every id a player may already have saved maps onto one of the 20 */
var MAP = {
  m_salma:"base", m_maryam:"artist", m_noor:"detective", m_heba:"hero", m_yasmin:"king",
  m_layla:"pilot", m_dina:"chef", m_samurai:"warrior", m_viking:"pirate", m_bean:"biz",
  m_knight:"champ", m_astro:"astro", m_robot:"dj", m_ninja:"ninja", m_pirate:"pirate",
  m_wizard:"wizard", m_king:"king", m_angel:"hero", m_ghost:"ninja", m_cat:"chef",
  m_dog:"cowboy", m_rabbit:"athlete", m_owl:"doctor", m_frog:"clown", m_bee:"rock"
};
var BY = {};
for (var i = 0; i < AVATARS.length; i++) BY[AVATARS[i].id] = AVATARS[i];
window.DD_AV20 = AVATARS;
window.DD_AV20_BY_ID = BY;
window.DD_AV20_IDS = AVATARS.map(function (a) { return a.id; });
window.DD_AV_MAP = MAP;
window.renderAvatar = function (id, state) {
  var av = BY[MAP[id] || id] || AVATARS[0];
  var stateCls = state === "select" ? " is-select" : state === "win" ? " is-win" : "";
  return '<img class="av-anim ' + av.cls + stateCls + '" src="' + av.src + '" alt="' + av.name + '" />';
};
})();
