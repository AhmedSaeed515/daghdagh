// Turn-change alert: a quick colour flash on the whole screen, a short haptic buzz,
// and a quiet two-note cue. iOS Safari has no vibration API, so the flash and the tone carry it.
function turnAlert(color) {
  try { if (navigator.vibrate) navigator.vibrate(40); } catch (e) {}
  try { if (window.sfx && sfx.turn) sfx.turn(); } catch (e) {}
  try {
    var el = document.createElement('div');
    el.className = 'turnflash';
    if (color) el.style.background = color;
    document.body.appendChild(el);
    requestAnimationFrame(function () { el.classList.add('go'); });
    setTimeout(function () { try { el.remove(); } catch (e) {} }, 620);
  } catch (e) {}
}
window.turnAlert = turnAlert;
