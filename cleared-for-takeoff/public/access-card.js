'use strict';
/* =====================================================================
   AI GENERATION — ACCESS CARD: the visitor's keepsake card (PASS_STYLE=access, the default).
   One canvas, so the preview, the downloaded PNG and the saved image are the same picture: a dark navy card in the
   ID-1 proportion (85.6 × 54 mm), the official GDRFA logo (light version), the photo or AI avatar, the name,
   "AI Generation Member", the track (the level chosen at registration: AI Explorer, Practitioner or Innovator) and the
   visitor's own QR code. No chip, NFC or travel elements. The card follows the kiosk language: in Arabic the text is
   Arabic and the layout mirrors.
   Loaded before app.js; it only uses app.js helpers (rrect, fitText, spacing, FB/FA, isArabic, drawAvatar, QR, ICONS,
   ppSkylineShapes, rng, hashStr, DATA_EN) when a card is drawn.
   ===================================================================== */
const AC = { W: 1712, H: 1080, S: 1.5, R: 60, M: 96 };
const AC_LOGO = Object.assign(new Image(), { src: 'assets/gdrfa-logo-light.png' }); // the authority's own light logo, for dark backgrounds
window.AC_LOGO = AC_LOGO;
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
/* The falcon watermark ("Falcon Blend"): a large falcon head in profile, inspired by the falcon of the GDRFA
   identity, drawn tone on tone in the card's own navy so it reads as depth rather than as a picture. It is drawn
   on its own layer and faded towards the bottom, then laid behind the content. Coordinates are in a local
   1000-unit box with the falcon facing left (towards the name); acFalconLayer places, scales and mirrors it. */
const AC_FALCON = {
  // head and neck in one outline: hooked beak, brow, flat crown, ruffled nape, neck and the front of the throat
  body: 'M300 300 C310 250 350 215 410 200 C500 180 600 185 680 215 C740 240 780 290 790 340 L812 378 L798 386 L838 414 L822 422 L866 456 L848 462 C880 560 905 720 935 900 C955 1040 975 1200 990 1360 L340 1360 C372 1160 392 960 392 800 C392 700 386 630 372 578 C358 530 344 490 330 452 C306 446 282 442 262 440 C246 438 236 430 230 420 C222 428 210 440 196 446 C178 420 176 384 186 356 C206 318 250 296 300 300 Z',
  hood: 'M300 300 C310 250 350 215 410 200 C500 180 600 185 680 215 C740 240 780 290 790 340 L812 378 L798 386 L838 414 C760 432 680 430 600 404 C530 382 480 340 452 296 C430 270 392 262 356 272 C334 280 316 292 300 300 Z',
  malar: 'M372 318 C350 362 352 424 382 488 C394 512 404 528 414 536 C424 486 428 420 418 362 C412 334 398 316 372 318 Z',
  beak: 'M300 300 C250 296 206 318 186 356 C176 384 178 420 196 446 C210 440 222 428 230 420 C236 430 246 438 262 440 C286 442 306 446 330 452 C318 420 312 392 314 360 C316 336 310 314 300 300 Z',
  ridge: 'M296 304 C252 302 214 324 196 358 C188 376 186 398 190 418',
  gape: 'M200 436 C214 424 226 414 240 410 C268 404 296 404 322 410',
  cere: 'M300 300 C312 322 316 344 314 362 C312 380 316 400 324 416',
  brow: 'M344 268 C380 252 430 254 470 274',
  eye: [402, 300, 24]
};
function acFalconLayer(W, H, S, rtl) {
  const off = document.createElement('canvas'); off.width = W * S; off.height = H * S;
  const f = off.getContext('2d'); f.setTransform(S, 0, 0, S, 0, 0);
  if (rtl) { f.translate(W, 0); f.scale(-1, 1); }
  const s = .7, ox = 846 - 180 * s, oy = 284 - 182 * s; // beak just past the name, crown under the title, nape clear of the QR code
  f.translate(ox, oy); f.scale(s, s);
  const P = d => new Path2D(d), body = P(AC_FALCON.body);
  // the falcon is light on the navy: a soft fill, brighter on the head where the light falls
  const fill = f.createLinearGradient(200, 180, 760, 1300); fill.addColorStop(0, 'rgba(120,168,236,.32)'); fill.addColorStop(.4, 'rgba(84,130,206,.2)'); fill.addColorStop(1, 'rgba(60,100,180,0)');
  f.fillStyle = fill; f.fill(body);
  f.save(); f.clip(body);
  const lit = f.createRadialGradient(520, 300, 20, 520, 300, 430); lit.addColorStop(0, 'rgba(176,208,255,.16)'); lit.addColorStop(1, 'rgba(176,208,255,0)');
  f.fillStyle = lit; f.fillRect(0, 0, 1100, 1400);
  // darker hood and moustache stripe, as on a falcon, in the card's deepest navy
  f.fillStyle = 'rgba(6,14,34,.36)'; f.fill(P(AC_FALCON.hood));
  f.fillStyle = 'rgba(5,12,30,.44)'; f.fill(P(AC_FALCON.malar));
  // feathers: rows of fine scallops down the neck, fading as they go
  f.lineCap = 'round'; f.lineWidth = 2.6;
  const jit = rng(7);
  for (let r = 0; r < 11; r++) for (let c = 0; c < 8; c++) {
    const cx = 380 + c * 74 + (r % 2) * 37 + r * 14 + (jit() - .5) * 18, cy = 470 + r * 70 + (jit() - .5) * 14, a = .13 - r * .01, rr = 24 + jit() * 12;
    if (a <= 0) continue;
    f.strokeStyle = `rgba(170,205,255,${a.toFixed(3)})`; f.beginPath(); f.arc(cx, cy, rr, (.16 + jit() * .06) * Math.PI, (.8 + jit() * .06) * Math.PI); f.stroke();
  }
  f.restore();
  // beak: a little lighter, with its ridge, cere and gape
  const bk = f.createLinearGradient(180, 300, 320, 450); bk.addColorStop(0, 'rgba(196,220,255,.3)'); bk.addColorStop(1, 'rgba(120,160,225,.12)');
  f.fillStyle = bk; f.fill(P(AC_FALCON.beak));
  f.lineCap = 'round';
  f.strokeStyle = 'rgba(214,232,255,.34)'; f.lineWidth = 3; f.stroke(P(AC_FALCON.ridge));
  f.strokeStyle = 'rgba(8,18,42,.55)'; f.lineWidth = 4; f.stroke(P(AC_FALCON.gape));
  f.strokeStyle = 'rgba(190,215,255,.2)'; f.lineWidth = 2.5; f.stroke(P(AC_FALCON.cere));
  f.strokeStyle = 'rgba(190,215,255,.26)'; f.lineWidth = 4; f.stroke(P(AC_FALCON.brow));
  // the eye: dark, with a pale ring and a small catchlight
  const [ex, ey, er] = AC_FALCON.eye;
  f.fillStyle = 'rgba(4,10,26,.72)'; f.beginPath(); f.arc(ex, ey, er, 0, Math.PI * 2); f.fill();
  f.strokeStyle = 'rgba(176,208,255,.3)'; f.lineWidth = 5; f.beginPath(); f.arc(ex, ey, er + 5, 0, Math.PI * 2); f.stroke();
  f.fillStyle = 'rgba(220,235,255,.45)'; f.beginPath(); f.arc(ex - 8, ey - 8, 6, 0, Math.PI * 2); f.fill();
  // a fine light edge along the profile: beak, brow, crown and nape
  const edge = f.createLinearGradient(180, 0, 880, 0); edge.addColorStop(0, 'rgba(190,218,255,.34)'); edge.addColorStop(1, 'rgba(190,218,255,.05)');
  f.strokeStyle = edge; f.lineWidth = 3; f.stroke(P('M186 356 C206 318 250 296 300 300 C310 250 350 215 410 200 C500 180 600 185 680 215 C740 240 780 290 790 340 L812 378 L798 386 L838 414 L822 422 L866 456 L848 462 C880 560 905 720 935 900'));
  // fade the neck away towards the bottom of the card
  f.setTransform(S, 0, 0, S, 0, 0); f.globalCompositeOperation = 'destination-in';
  const fade = f.createLinearGradient(0, 260, 0, H); fade.addColorStop(0, '#000'); fade.addColorStop(.4, 'rgba(0,0,0,.85)'); fade.addColorStop(1, 'rgba(0,0,0,0)');
  f.fillStyle = fade; f.fillRect(0, 0, W, H);
  return off;
}
function drawAccessCard(cv, p) {
  const { W, H, S, R, M } = AC, j = p.journey, rnd = rng(hashStr(p.number || 'card'));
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
    x.fillText(s, X(at) + shift, y); const w = x.measureText(s).width; spacing(x, '0px'); x.direction = 'ltr'; x.textAlign = 'left';
    return w;
  };

  x.save(); rrect(x, 0, 0, W, H, R); x.clip();
  // one dark navy surface: a soft diagonal gradient, two faint glows and a fine print grain
  const base = x.createLinearGradient(0, 0, W, H); base.addColorStop(0, '#14264A'); base.addColorStop(.5, '#0C1833'); base.addColorStop(1, '#071024');
  x.fillStyle = base; x.fillRect(0, 0, W, H);
  [[W * .86, H * .08, 760, 'rgba(70,140,235,.17)'], [W * .06, H * .98, 700, 'rgba(45,105,215,.13)']].forEach(([cx, cy, r, c]) => {
    const g = x.createRadialGradient(cx, cy, 0, cx, cy, r); g.addColorStop(0, c); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, W, H);
  });
  for (let i = 0; i < 7000; i++) { x.fillStyle = rnd() < .5 ? 'rgba(255,255,255,.022)' : 'rgba(0,0,0,.05)'; x.fillRect(rnd() * W, rnd() * H, 1, 1); }
  // a few fine light lines sweeping across two corners
  const sweep = (pts, alpha) => { const g = x.createLinearGradient(pts[0][0], pts[0][1], pts[3][0], pts[3][1]); g.addColorStop(0, 'rgba(120,180,255,0)'); g.addColorStop(.45, `rgba(120,180,255,${alpha})`); g.addColorStop(1, 'rgba(120,180,255,0)');
    x.strokeStyle = g; x.lineWidth = 1.4; x.beginPath(); x.moveTo(...pts[0]); x.bezierCurveTo(...pts[1], ...pts[2], ...pts[3]); x.stroke(); };
  for (let k = 0; k < 4; k++) sweep([[980, -30], [1260, 120 + k * 22], [1500, 230 + k * 24], [W + 40, 300 + k * 30]], .16 - k * .03);
  // depth: a faint diagonal sheen across the card and darker edges, like a lacquered card under light
  const sheen = x.createLinearGradient(0, 0, W, H); sheen.addColorStop(0, 'rgba(255,255,255,0)'); sheen.addColorStop(.3, 'rgba(190,215,255,.045)'); sheen.addColorStop(.42, 'rgba(255,255,255,0)'); x.fillStyle = sheen; x.fillRect(0, 0, W, H);
  const vig = x.createRadialGradient(W * .5, H * .45, H * .35, W * .5, H * .5, W * .68); vig.addColorStop(0, 'rgba(2,6,18,0)'); vig.addColorStop(1, 'rgba(2,6,18,.42)'); x.fillStyle = vig; x.fillRect(0, 0, W, H);
  // the falcon watermark, tone on tone, behind everything that carries information
  x.drawImage(acFalconLayer(W, H, S, rtl), 0, 0, W, H);
  // the Dubai skyline, faint, along the bottom under the QR code
  const sky = ppSkylineShapes(), s = .5, x0 = W - M - 420, by = H - 34;
  x.save(); if (rtl) { x.translate(W, 0); x.scale(-1, 1); }
  const sg = x.createLinearGradient(0, by - 260, 0, by); sg.addColorStop(0, 'rgba(110,165,240,.03)'); sg.addColorStop(1, 'rgba(110,165,240,.2)');
  x.fillStyle = sg; sky.polys.forEach(poly => { x.beginPath(); poly.forEach(([a, b], i) => (i ? x.lineTo(x0 + a * s, by + b * s) : x.moveTo(x0 + a * s, by + b * s))); x.closePath(); x.fill(); });
  const hz = x.createLinearGradient(x0 - 60, 0, x0 + 460, 0); hz.addColorStop(0, 'rgba(120,180,255,0)'); hz.addColorStop(.5, 'rgba(120,180,255,.35)'); hz.addColorStop(1, 'rgba(120,180,255,0)');
  x.fillStyle = hz; x.fillRect(x0 - 60, by, 520, 1.5);
  x.restore();
  // a refined gold accent: one thin line sweeping up from the bottom edge, and a hairline along the edge itself
  x.save(); if (rtl) { x.translate(W, 0); x.scale(-1, 1); }
  const goldLine = (dy, a, wdt) => {
    const gg = x.createLinearGradient(0, 0, W * .86, 0); gg.addColorStop(0, 'rgba(216,177,91,0)'); gg.addColorStop(.22, `rgba(244,216,143,${a})`); gg.addColorStop(.5, `rgba(216,177,91,${a * .7})`); gg.addColorStop(1, 'rgba(216,177,91,0)');
    x.strokeStyle = gg; x.lineWidth = wdt; x.beginPath(); x.moveTo(-30, H - 150 + dy); x.bezierCurveTo(W * .22, H - 40 + dy * .5, W * .5, H - 14, W * .86, H - 10); x.stroke();
  };
  goldLine(0, .16, 12); goldLine(0, 1, 3); goldLine(18, .34, 1.3);
  const ge = x.createLinearGradient(R, 0, W - R, 0); ge.addColorStop(0, 'rgba(216,177,91,0)'); ge.addColorStop(.3, 'rgba(244,216,143,.75)'); ge.addColorStop(.7, 'rgba(216,177,91,.45)'); ge.addColorStop(1, 'rgba(216,177,91,0)');
  x.fillStyle = ge; x.fillRect(R, H - 4, W - 2 * R, 2);
  x.restore();

  // header: logo, a thin divider, then AI GENERATION / ACCESS CARD
  const LH = 132, LW = LH * 600 / 163;
  if (AC_LOGO.complete && AC_LOGO.naturalWidth) x.drawImage(AC_LOGO, BOX(M, LW), 92, LW, LH);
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
  const bev = x.createLinearGradient(0, 0, 0, H); bev.addColorStop(0, 'rgba(175,208,255,.46)'); bev.addColorStop(.55, 'rgba(150,190,255,.18)'); bev.addColorStop(1, 'rgba(150,190,255,.1)');
  x.save(); rrect(x, 1, 1, W - 2, H - 2, R - 1); x.strokeStyle = bev; x.lineWidth = 2; x.stroke();
  rrect(x, 12, 12, W - 24, H - 24, R - 10); x.strokeStyle = 'rgba(150,190,255,.07)'; x.lineWidth = 1.5; x.stroke(); x.restore();
  const hl = x.createLinearGradient(R, 0, W - R, 0); hl.addColorStop(0, 'rgba(200,225,255,0)'); hl.addColorStop(.5, 'rgba(200,225,255,.35)'); hl.addColorStop(1, 'rgba(200,225,255,0)');
  x.fillStyle = hl; x.fillRect(R, 2, W - 2 * R, 1.5);
}
window.drawAccessCard = drawAccessCard;
window.accessCardText = accessCardText;
window.ACCESS_CARD_SIZE = { w: AC.W, h: AC.H };
