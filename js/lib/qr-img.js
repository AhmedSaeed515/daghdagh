// QR code rendering for room invites, drawn inside the game (no third-party image service).
// Uses the vendored MIT QR encoder in js/lib/qr.js. If anything fails, we return a short
// message instead of a broken image, so the room code above stays the way in.
function qrHtml(text, px) {
  var size = px || 168;
  try {
    if (typeof qrcode !== 'function') throw new Error('no encoder');
    var q = qrcode(0, 'M');
    q.addData(String(text));
    q.make();
    var svg = q.createSvgTag({ cellSize: 4, margin: 8, scalable: true });
    return '<div class="qrimg" style="width:' + size + 'px;height:' + size + 'px">' + svg + '</div>';
  } catch (e) {
    return '<div class="qrimg qrfallback" style="width:' + size + 'px;height:' + size + 'px">' +
      '<small>مش قادر أطلع الـ QR دلوقتي — اكتب الكود اللي فوق</small></div>';
  }
}
