'use strict';
/* =====================================================================
   AI GENERATION — ACCESS CARD: the visitor's keepsake card (PASS_STYLE=access, the default).
   One canvas, so the preview, the downloaded PNG and the saved image are the same picture: a dark navy card in the
   ID-1 proportion (85.6 × 54 mm), the official GDRFA logo (light version), the photo or AI avatar, the name,
   "AI Generation Member", the track (the level chosen at registration: AI Explorer, Practitioner or Innovator) and the
   visitor's own QR code. No chip, NFC or travel elements. The card follows the kiosk language: in Arabic the text is
   Arabic and the layout mirrors.
   Loaded before app.js; it only uses app.js helpers (rrect, fitText, spacing, FB/FA, isArabic, drawAvatar, QR, ICONS,
   DATA_EN) when a card is drawn. Its background is the supplied artwork in assets/access-card-bg.jpg.
   ===================================================================== */
const AC = { W: 1712, H: 1080, S: 1.5, R: 60, M: 96 };
const AC_LOGO = Object.assign(new Image(), { src: 'assets/gdrfa-logo-light.png' }); // the authority's own light logo, for dark backgrounds
window.AC_LOGO = AC_LOGO;
/* the approved Falcon Blend background (supplied artwork, used as is): it covers the whole card under the content */
const AC_BG = Object.assign(new Image(), { src: 'assets/access-card-bg.jpg' });
window.AC_BG = AC_BG;
const AC_TEXT = {
  en: { title: 'AI GENERATION', sub: 'ACCESS CARD', member: 'AI Generation Member', track: 'Track', id: 'ID', level: l => `AI ${l}` },
  ar: { title: 'جيل الذكاء الاصطناعي', sub: 'بطاقة الدخول', member: 'عضو جيل الذكاء الاصطناعي', track: 'المسار', id: 'الرقم',
    level: l => ({ Explorer: 'مستكشف الذكاء الاصطناعي', Practitioner: 'ممارس الذكاء الاصطناعي', Innovator: 'مبتكر الذكاء الاصطناعي' })[l] || l }
};
/* the card's wording, also used for the image's description */
function accessCardText(p, lang) {
  const T = AC_TEXT[lang === 'ar' ? 'ar' : 'en'], level = DATA_EN.levels[Math.max(0, Math.min(2, p.journey.level | 0))];
  return { ...T, trackValue: T.level(level) };
}
/* an icon from the app's icon library, stroked on the canvas */
function acIcon(x, name, cx, cy, size, color) {
  const svg = (typeof ICONS === 'object' && ICONS[name]) || '';
  x.save(); x.translate(cx - size / 2, cy - size / 2); x.scale(size / 24, size / 24);
  x.strokeStyle = color; x.lineWidth = 1.7; x.lineCap = 'round'; x.lineJoin = 'round';
  [...svg.matchAll(/ d="([^"]+)"/g)].forEach(m => x.stroke(new Path2D(m[1])));
  x.restore();
}
function drawAccessCard(cv, p) {
  const { W, H, S, R, M } = AC, j = p.journey;
  const lang = typeof I18N === 'object' && I18N.lang === 'ar' ? 'ar' : 'en', rtl = lang === 'ar', T = accessCardText(p, lang);
  cv.width = W * S; cv.height = H * S;
  const x = cv.getContext('2d'); x.setTransform(S, 0, 0, S, 0, 0); x.clearRect(0, 0, W, H);
  // layout is written left to right; in Arabic every position mirrors
  const X = v => (rtl ? W - v : v), BOX = (v, w) => (rtl ? W - v - w : v), AL = a => (!rtl ? a : a === 'left' ? 'right' : a === 'right' ? 'left' : a);
  const text = (t, at, y, o) => {
    const ar = isArabic(t), fam = o.fam || (ar ? FA : FB);
    x.fillStyle = o.color; x.direction = ar ? 'rtl' : 'ltr'; x.textAlign = AL(o.align || 'left'); spacing(x, ar ? '0px' : (o.track || 0) + 'px');
    const s = o.maxW ? fitText(x, t, o.maxW, o.size, o.weight, fam, o.min || 18) : (x.font = `${o.weight} ${o.size}px ${fam}`, t);
    // letter-spacing adds space after the last letter: move centred text back by half of it
    const shift = !ar && o.align === 'center' && o.track ? o.track / 2 : 0;
    // a soft dark halo keeps every line readable wherever the background picture is light
    x.save(); x.shadowColor = 'rgba(2,8,24,.6)'; x.shadowBlur = 16; x.fillText(s, X(at) + shift, y); x.restore();
    const w = x.measureText(s).width; spacing(x, '0px'); x.direction = 'ltr'; x.textAlign = 'left';
    return w;
  };

  x.save(); rrect(x, 0, 0, W, H, R); x.clip();
  // the supplied Falcon Blend background, scaled to cover the whole card with its proportions kept (centred, so a
  // little of each side is trimmed); in Arabic it mirrors with the layout, so the falcon still faces the name
  x.fillStyle = '#0A1A3F'; x.fillRect(0, 0, W, H); // only seen until the picture has loaded
  if (AC_BG.complete && AC_BG.naturalWidth) {
    const k = Math.max(W / AC_BG.naturalWidth, H / AC_BG.naturalHeight), bw = AC_BG.naturalWidth * k, bh = AC_BG.naturalHeight * k;
    x.save(); if (rtl) { x.translate(W, 0); x.scale(-1, 1); }
    x.drawImage(AC_BG, (W - bw) / 2, (H - bh) / 2, bw, bh); x.restore();
  }

  // header: logo, a thin divider, then AI GENERATION / ACCESS CARD
  const LH = 132, LW = LH * 600 / 163;
  if (AC_LOGO.complete && AC_LOGO.naturalWidth) { x.save(); x.shadowColor = 'rgba(2,8,24,.7)'; x.shadowBlur = 14; x.drawImage(AC_LOGO, BOX(M, LW), 92, LW, LH); x.restore(); }
  const dv = M + LW + 56, dg = x.createLinearGradient(0, 84, 0, 232); dg.addColorStop(0, 'rgba(150,195,255,0)'); dg.addColorStop(.5, 'rgba(150,195,255,.5)'); dg.addColorStop(1, 'rgba(150,195,255,0)');
  x.fillStyle = dg; x.fillRect(X(dv) - 1, 84, 2, 148);
  const tc = (dv + W - M) / 2, tw = W - M - dv - 70;
  const tg = x.createLinearGradient(0, 100, 0, 190); tg.addColorStop(0, '#FFFFFF'); tg.addColorStop(1, '#C5D2E6');
  text(T.title, tc, 186, rtl ? { size: 84, weight: 700, color: tg, align: 'center', maxW: tw } : { size: 98, weight: 700, color: tg, align: 'center', track: 5, maxW: tw });
  text(T.sub, tc, 262, rtl ? { size: 46, weight: 600, color: '#6CC4FF', align: 'center' } : { size: 46, weight: 600, color: '#6CC4FF', align: 'center', track: 22, maxW: tw });

  // photo or avatar
  const px = M, py = 352, pw = 392, ph = 456, pr = 40;
  x.save(); x.shadowColor = 'rgba(60,140,255,.32)'; x.shadowBlur = 40; x.fillStyle = '#0D1A35'; rrect(x, BOX(px, pw), py, pw, ph, pr); x.fill(); x.restore();
  x.save(); rrect(x, BOX(px, pw), py, pw, ph, pr); x.clip(); drawAvatar(x, p.avatar, BOX(px, pw), py, pw, ph); x.restore();
  x.strokeStyle = 'rgba(175,208,255,.6)'; x.lineWidth = 2.5; rrect(x, BOX(px, pw), py, pw, ph, pr); x.stroke();

  // name, membership and track
  const tx = px + pw + 72, qs = 330, qx = W - M - qs, maxW = qx - 64 - tx;
  const name = p.name || '';
  const nameFits = (() => { const ar = isArabic(name); spacing(x, '0px'); for (let sz = 78; sz >= 58; sz -= 4) { x.font = `700 ${sz}px ${ar ? FA : FB}`; if (x.measureText(name).width <= maxW) return sz; } return 0; })();
  if (nameFits) text(name, tx, 470, { size: nameFits, weight: 700, color: '#FFFFFF' });
  else { // long names: two balanced lines in one size
    const words = name.split(/\s+/).filter(Boolean), fam = isArabic(name) ? FA : FB;
    let best = null;
    for (let sz = 60; sz >= 40 && !best; sz -= 4) {
      x.font = `700 ${sz}px ${fam}`;
      for (let k = 1; k < words.length; k++) {
        const a = words.slice(0, k).join(' '), b = words.slice(k).join(' '), wide = Math.max(x.measureText(a).width, x.measureText(b).width);
        if (wide <= maxW && (!best || wide < best.wide)) best = { a, b, wide, sz };
      }
    }
    if (!best) best = { a: name, b: '', sz: 40 };
    text(best.a, tx, 430, { size: best.sz, weight: 700, color: '#FFFFFF', maxW }); if (best.b) text(best.b, tx, 430 + best.sz * 1.12, { size: best.sz, weight: 700, color: '#FFFFFF', maxW });
  }
  text(T.member, tx, 552, { size: 48, weight: 400, color: '#A3B5D2', maxW });
  const lg = x.createLinearGradient(X(tx), 0, X(tx + maxW), 0); lg.addColorStop(0, 'rgba(125,180,255,.55)'); lg.addColorStop(1, 'rgba(125,180,255,0)');
  x.fillStyle = lg; x.fillRect(BOX(tx, maxW), 606, maxW, 2);
  acIcon(x, 'layers', X(tx + 24), 674, 50, '#8FB8EA');
  text(T.track, tx + 70, 690, { size: 46, weight: 500, color: '#C6D2E5' });
  x.font = `600 54px ${rtl ? FA : FB}`; const vw = Math.min(maxW - 70, x.measureText(T.trackValue).width + 92), bx = tx + 62, byp = 728, bh = 96;
  const pg = x.createLinearGradient(0, byp, 0, byp + bh); pg.addColorStop(0, 'rgba(70,140,235,.22)'); pg.addColorStop(1, 'rgba(40,95,190,.12)');
  x.fillStyle = pg; rrect(x, BOX(bx, vw), byp, vw, bh, 24); x.fill();
  x.strokeStyle = 'rgba(125,188,255,.5)'; x.lineWidth = 2; rrect(x, BOX(bx, vw), byp, vw, bh, 24); x.stroke();
  text(T.trackValue, bx + 46, byp + 66, { size: 54, weight: 600, color: '#80CCFF', maxW: vw - 92 });

  // the visitor's own QR code, on white so any phone reads it
  const qy = 372;
  x.save(); x.shadowColor = 'rgba(80,150,255,.28)'; x.shadowBlur = 34; x.fillStyle = '#FFFFFF'; rrect(x, BOX(qx, qs), qy, qs, qs, 30); x.fill(); x.restore();
  try { if (p.qrText) QR.draw(x, QR.encode(p.qrText), BOX(qx, qs) + 8, qy + 8, qs - 16, '#0B1733'); } catch (e) { /* too long to encode: the QR beside the card still works */ }
  text(`${T.id}  ${p.number || ''}`, qx + qs / 2, qy + qs + 54, { size: 28, weight: 600, color: '#8EA5C8', align: 'center', track: rtl ? 0 : 3 });

  x.restore();
  // edge: a fine light border and a soft top highlight
  x.save(); rrect(x, 1, 1, W - 2, H - 2, R - 1); x.strokeStyle = 'rgba(150,190,255,.3)'; x.lineWidth = 2; x.stroke(); x.restore();
  const hl = x.createLinearGradient(R, 0, W - R, 0); hl.addColorStop(0, 'rgba(200,225,255,0)'); hl.addColorStop(.5, 'rgba(200,225,255,.35)'); hl.addColorStop(1, 'rgba(200,225,255,0)');
  x.fillStyle = hl; x.fillRect(R, 2, W - 2 * R, 1.5);
}
window.drawAccessCard = drawAccessCard;
window.accessCardText = accessCardText;
window.ACCESS_CARD_SIZE = { w: AC.W, h: AC.H };
