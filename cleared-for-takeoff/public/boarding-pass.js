'use strict';
/* =====================================================================
   BOARDING PASS — the optional design for the visitor's keepsake (PASS_STYLE=boarding, or ?pass=boarding to preview).
   Same data as the passport, drawn as an airline boarding pass on one canvas, so the preview, the downloaded PNG and the
   saved image are the same picture: a navy header, the route from Dubai (GITEX) to the visitor's learning track, flight
   details, the four journey stages as the itinerary, and a tear-off stub with the real QR code.
   Labels are bilingual (English / Arabic); data fields are printed in English, as on the passport.
   Loaded before app.js (so the wording is set before the kiosk starts); it only uses the drawing helpers in app.js
   (rrect, fitText, spacing, FB/FA, ppFalcon, ppSkyline, ppSessionStamp, drawAvatar, QR) when a pass is drawn.
   ===================================================================== */
const BP = { W: 1800, H: 720, S: 1.5, SX: 1340, paper: '#F4F9FF', wave: '#D3E6FA', ink: '#0F2A52', label: 'rgba(15,42,82,.62)', accent: '#2E7DD7', gold: '#C9A04A', navy: '#0B2D63', navy2: '#17519C' };
const BP_TRACK_CODE = { agentic: 'AGT', gov: 'GOV', cyber: 'CYB', cx: 'CXP', data: 'DAT', emerging: 'EMG' };
const BP_STOPS = [['Discover', 'اكتشف'], ['Learn', 'تعلّم'], ['Practice', 'طبّق'], ['Innovate', 'ابتكر']];
const BP_CLASS_AR = { Explorer: 'مستكشف', Practitioner: 'ممارس', Innovator: 'مبتكر' };

/* the flight details are derived from the passport data, so the same visitor always gets the same seat */
function bpDetails(p) {
  const j = p.journey, h = hashStr(p.number || 'pass'), lvl = Math.max(0, Math.min(2, j.level | 0));
  const rows = [[21, 18], [7, 14], [1, 6]][lvl]; // Explorer at the back, Innovator up front
  const seat = (rows[0] + (h % rows[1])) + 'ABCDEF'[(h >>> 8) % 6];
  // gate: the zone of the session attended, else of the first stop on the journey
  const zoneOf = id => { const d = byId(DATA_EN.demos, id) || byId(DATA_EN.sessions, id); return d && d.zone; };
  const att = state.attended ? byId(DATA_EN.sessions, state.attended) : null;
  const z = (att && att.zone) || (j.stages[0] && j.stages[0].experience && zoneOf(j.stages[0].experience.id)) || 'c';
  const gate = z === 'main' ? 'MAIN' : String(z).toUpperCase();
  const tz = (typeof CONFIG === 'object' && CONFIG.eventTimezone) || undefined;
  const date = p.date.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', timeZone: tz }).toUpperCase();
  const time = p.date.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', hourCycle: 'h23', timeZone: tz });
  const track = byId(DATA_EN.tracks, j.primary.id);
  return { seat, gate, date, time, att, cls: DATA_EN.levels[lvl], code: BP_TRACK_CODE[j.primary.id] || String(j.primary.id).slice(0, 3).toUpperCase(), track: track ? track.title : j.primary.title };
}
function bpWaves(x, a, b, w, h, color, step = 12) {
  x.save(); x.beginPath(); x.rect(a, b, w, h); x.clip(); x.strokeStyle = color; x.lineWidth = .7;
  for (let i = -2; i < h / step + 2; i++) {
    x.beginPath();
    for (let px = a; px <= a + w; px += 6) { const py = b + i * step + 5 * Math.sin(px / 46 + i * .5) + 3 * Math.sin(px / 190 + i * .13); px === a ? x.moveTo(px, py) : x.lineTo(px, py); }
    x.stroke();
  }
  x.restore();
}
/* an airliner seen from above, pointing along +x, centred on (cx, cy) */
function bpPlane(x, cx, cy, len, ang, color) {
  const P = [[.5, 0], [.44, -.045], [.1, -.05], [-.06, -.46], [-.16, -.46], [-.06, -.05], [-.3, -.05], [-.39, -.19], [-.46, -.19], [-.41, -.04], [-.47, 0]];
  const pts = [...P, ...P.slice(1, -1).reverse().map(([u, v]) => [u, -v])];
  x.save(); x.translate(cx, cy); x.rotate(ang); x.scale(len, len); x.fillStyle = color;
  x.beginPath(); pts.forEach(([u, v], i) => (i ? x.lineTo(u, v) : x.moveTo(u, v))); x.closePath(); x.fill(); x.restore();
}
function drawBoardingPass(cv, p) {
  const { W, H, S, SX } = BP, j = p.journey, R = rng(hashStr(p.number || 'pass')), d = bpDetails(p), HB = 150, NR = 24;
  cv.width = W * S; cv.height = H * S;
  const x = cv.getContext('2d'); x.setTransform(S, 0, 0, S, 0, 0); x.clearRect(0, 0, W, H);
  // card outline with the two tear-off notches cut out of the top and bottom edges
  const outline = () => { rrect(x, 0, 0, W, H, 28); x.moveTo(SX + NR, 0); x.arc(SX, 0, NR, 0, Math.PI * 2); x.moveTo(SX + NR, H); x.arc(SX, H, NR, 0, Math.PI * 2); };
  x.save(); outline(); x.clip('evenodd');
  // paper
  x.fillStyle = BP.paper; x.fillRect(0, 0, W, H);
  for (let i = 0; i < 9000; i++) { x.fillStyle = R() < .55 ? 'rgba(15,42,82,.028)' : 'rgba(255,255,255,.6)'; x.fillRect(R() * W, R() * H, .9, .9); }
  bpWaves(x, 0, HB, W, H - HB, BP.wave);
  ppFalcon(x, 980, 470, 360, .09);
  ppSkyline(x, 610, 700, .8, .16);
  // header band: navy, with a faint globe grid behind and a gold rule under it
  const g = x.createLinearGradient(0, 0, W, 0); g.addColorStop(0, BP.navy); g.addColorStop(1, BP.navy2);
  x.fillStyle = g; x.fillRect(0, 0, W, HB);
  bpWaves(x, 0, 0, W, HB, 'rgba(255,255,255,.05)', 14);
  x.save(); x.beginPath(); x.rect(0, 0, SX, HB); x.clip();
  const gx = SX - 250, gy = HB + 150, gr = 330; x.strokeStyle = 'rgba(255,255,255,.09)'; x.lineWidth = 1.2;
  x.beginPath(); x.arc(gx, gy, gr, 0, 7); x.stroke();
  for (let k = 1; k <= 5; k++) { x.beginPath(); x.ellipse(gx, gy, gr * k / 6, gr, 0, 0, 7); x.stroke(); } // meridians
  for (let k = 1; k <= 5; k++) { const yy = gy - gr * k / 6, hw = Math.sqrt(gr * gr - (gy - yy) ** 2); x.beginPath(); x.moveTo(gx - hw, yy); x.lineTo(gx + hw, yy); x.stroke(); } // parallels
  x.restore();
  x.fillStyle = BP.gold; x.fillRect(0, HB, W, 3);
  // authority logo on a white plate
  const logo = ORG_LOGO;
  x.fillStyle = '#fff'; rrect(x, 34, 30, 336, 90, 14); x.fill();
  if (logo && logo.complete && logo.naturalWidth) { const lh = 70, lw = lh * logo.naturalWidth / logo.naturalHeight; x.drawImage(logo, 34 + (336 - lw) / 2, 40, lw, lh); }
  // a plane climbing away from the logo on a dashed contrail
  const c0 = [404, 112], c1 = [600, 112], c2 = [790, 64];
  x.strokeStyle = 'rgba(255,255,255,.45)'; x.lineWidth = 2; x.setLineDash([2, 9]); x.lineCap = 'round';
  x.beginPath(); x.moveTo(...c0); x.quadraticCurveTo(...c1, ...c2); x.stroke(); x.setLineDash([]); x.lineCap = 'butt';
  bpPlane(x, c2[0] + 30, c2[1] - 10, 66, Math.atan2(c2[1] - c1[1], c2[0] - c1[0]), '#fff');
  // the event, in both languages, set off by a gold rule
  const ev = String(DATA_EN.meta.event || 'GITEX 2026').toUpperCase(), evAr = ev.replace('GITEX', 'جيتكس');
  x.textAlign = 'right'; x.fillStyle = 'rgba(255,255,255,.82)'; x.direction = 'rtl'; x.font = `600 23px ${FA}`; x.fillText(`${evAr} · دبي`, SX - 44, 70); const wa = x.measureText(`${evAr} · دبي`).width; x.direction = 'ltr';
  x.fillStyle = '#fff'; x.font = `700 25px ${FB}`; spacing(x, '4px'); x.fillText(`${ev} · DUBAI`, SX - 44, 111); const we = x.measureText(`${ev} · DUBAI`).width; spacing(x, '0px'); x.textAlign = 'left';
  x.fillStyle = BP.gold; x.fillRect(SX - 44 - Math.max(wa, we) - 26, 44, 3, 74);
  // stub header
  x.textAlign = 'center'; x.fillStyle = '#fff'; x.direction = 'rtl'; x.font = `600 22px ${FA}`; x.fillText('بطاقة الصعود', SX + (W - SX) / 2, 68); x.direction = 'ltr';
  x.font = `700 24px ${FB}`; spacing(x, '4px'); x.fillText('BOARDING PASS', SX + (W - SX) / 2, 110); spacing(x, '0px'); x.textAlign = 'left';

  // text helpers: an English label with its Arabic beside or under it, and values in navy
  const label = (en, ar, a, b, stack, align = 'left') => {
    x.fillStyle = BP.label; x.textAlign = align; x.direction = 'ltr'; x.font = `700 13px ${FB}`; spacing(x, '1.6px'); x.fillText(en, a, b); const w = x.measureText(en).width; spacing(x, '0px');
    x.font = `500 14px ${FA}`;
    if (stack) { x.direction = 'rtl'; x.textAlign = align === 'right' ? 'left' : 'right'; const aw = x.measureText(ar).width; x.fillText(ar, align === 'right' ? a - aw : a + aw, b + 21); }
    else if (align === 'right') { x.textAlign = 'right'; x.fillText('/', a - w - 8, b); const sl = x.measureText('/').width; x.direction = 'rtl'; x.fillText(ar, a - w - 16 - sl, b); } // reads «إلى / TO»
    else { x.fillText(' /  ', a + w, b); const s = x.measureText(' /  ').width; x.direction = 'rtl'; x.textAlign = 'right'; x.fillText(ar, a + w + s + x.measureText(ar).width, b); }
    x.direction = 'ltr'; x.textAlign = 'left';
  };
  const value = (t, a, b, size, maxW, weight = 700, track = 1, color = BP.ink, align = 'left', fam) => {
    const ar = isArabic(t), f = fam || (ar ? FA : FB); x.fillStyle = color; x.textAlign = align; x.direction = ar ? 'rtl' : 'ltr'; spacing(x, ar ? '0px' : track + 'px');
    if (ar && align === 'left') { x.textAlign = 'right'; const s = fitText(x, t, maxW, size, weight, f, 14); x.fillText(s, a + Math.min(maxW, x.measureText(s).width), b); }
    else x.fillText(fitText(x, t, maxW, size, weight, f, 14), a, b);
    spacing(x, '0px'); x.direction = 'ltr'; x.textAlign = 'left';
  };
  const upper = t => (t ? (isArabic(t) ? t : t.toUpperCase()) : '—');

  // portrait
  const px = 44, py = 186, pw = 250, ph = 318;
  x.save(); rrect(x, px, py, pw, ph, 18); x.clip(); drawAvatar(x, p.avatar, px, py, pw, ph); bpWaves(x, px, py, pw, ph, 'rgba(211,230,250,.16)'); x.restore();
  x.strokeStyle = 'rgba(46,125,215,.45)'; x.lineWidth = 2; rrect(x, px, py, pw, ph, 18); x.stroke();

  // passenger
  const X0 = 336, X1 = SX - 44;
  label('PASSENGER', 'المسافر', X0, 196);
  value(upper(p.name), X0, 242, 40, X1 - X0, 800, 1);
  // route: Dubai (GITEX) to the learning track
  label('FROM', 'من', X0, 286);
  value('DXB', X0, 366, 82, 260, 800, 3);
  value('DUBAI · ' + String(DATA_EN.meta.event || 'GITEX').toUpperCase(), X0, 398, 16, 300, 700, 2, BP.accent);
  label('TO', 'إلى', X1, 286, false, 'right');
  value(d.code, X1, 366, 82, 260, 800, 3, BP.ink, 'right');
  value(d.track.toUpperCase(), X1, 398, 16, 400, 700, 2, BP.accent, 'right');
  const ax = X0 + 250, bx = X1 - 250, ay = 336, top = 300;
  x.strokeStyle = 'rgba(46,125,215,.55)'; x.lineWidth = 2.2; x.setLineDash([2, 10]); x.lineCap = 'round';
  x.beginPath(); x.moveTo(ax, ay); x.quadraticCurveTo((ax + bx) / 2, top - (ay - top), bx, ay); x.stroke(); x.setLineDash([]); x.lineCap = 'butt';
  [[ax, ay], [bx, ay]].forEach(([a, b]) => { x.fillStyle = BP.paper; x.beginPath(); x.arc(a, b, 7, 0, 7); x.fill(); x.strokeStyle = BP.accent; x.lineWidth = 2.5; x.stroke(); });
  bpPlane(x, (ax + bx) / 2, top, 64, 0, BP.gold);

  // flight details
  const cols = [['FLIGHT', 'الرحلة', p.number, 190], ['DATE', 'التاريخ', d.date, 186], ['BOARDS', 'الصعود', d.time, 116], ['GATE', 'البوابة', d.gate, 110], ['SEAT', 'المقعد', d.seat, 104], ['CLASS', 'الدرجة', d.cls.toUpperCase(), 0]];
  let cx = X0;
  cols.forEach(([en, ar, v, w], i) => {
    const mw = w || X1 - cx; label(en, ar, cx, 436, true);
    value(v, cx, 496, i === 5 ? 28 : 30, mw - 14, 800, i === 0 ? 2 : 1.5, i === 5 ? BP.accent : BP.ink);
    if (i < cols.length - 1) { x.fillStyle = 'rgba(46,125,215,.22)'; x.fillRect(cx + w - 16, 424, 1.2, 82); }
    cx += w;
  });
  // organization and the session attended (as an ink stamp)
  label('ORGANIZATION', 'الجهة', X0, 540);
  value(upper(p.org), X0, 574, 24, 560, 700, .8);
  if (d.att) { x.save(); x.translate(X1 - 150, 580); x.scale(.82, .82); ppSessionStamp(x, 0, 0, d.att, d.date, R); x.restore(); }

  // itinerary: the four stages of the learning journey as stops on the route
  const iy = 640, i0 = px, i1 = X1;
  label('ITINERARY', 'خط الرحلة', i0, 608);
  x.strokeStyle = 'rgba(46,125,215,.4)'; x.lineWidth = 2; x.beginPath(); x.moveTo(i0 + 10, iy); x.lineTo(i1 - 10, iy); x.stroke();
  BP_STOPS.forEach(([en, ar], i) => {
    const sx = i0 + 10 + (i1 - i0 - 20) * (i + .5) / BP_STOPS.length;
    x.fillStyle = i === 0 ? BP.gold : BP.accent; x.beginPath(); x.arc(sx, iy, 9, 0, 7); x.fill();
    x.fillStyle = '#fff'; x.font = `800 11px ${FB}`; x.textAlign = 'center'; x.fillText(String(i + 1), sx, iy + 4);
    x.fillStyle = BP.ink; x.font = `800 17px ${FB}`; spacing(x, '2px'); x.fillText(en.toUpperCase(), sx, iy + 36); spacing(x, '0px');
    x.fillStyle = BP.label; x.font = `500 15px ${FA}`; x.direction = 'rtl'; x.fillText(ar, sx, iy + 60); x.direction = 'ltr'; x.textAlign = 'left';
  });

  // stub: passenger, flight details and the QR code
  const s0 = SX + 40, s1 = W - 40, sw = s1 - s0;
  label('PASSENGER', 'المسافر', s0, 190);
  value(upper(p.name), s0, 224, 24, sw, 800, .8);
  [['FLIGHT', 'الرحلة', p.number, 0], ['GATE', 'البوابة', d.gate, 190], ['SEAT', 'المقعد', d.seat, 300]].forEach(([en, ar, v, off], i) => {
    label(en, ar, s0 + off, 262, true); value(v, s0 + off, 318, 24, i ? 100 : 180, 800, 1.2);
  });
  const qs = 220, qx = s0 + (sw - qs) / 2, qy = 340;
  x.fillStyle = '#fff'; rrect(x, qx - 8, qy - 8, qs + 16, qs + 16, 14); x.fill();
  x.strokeStyle = 'rgba(46,125,215,.35)'; x.lineWidth = 1.5; rrect(x, qx - 8, qy - 8, qs + 16, qs + 16, 14); x.stroke();
  try { if (p.qrText) QR.draw(x, QR.encode(p.qrText), qx, qy, qs, BP.ink); } catch (e) { /* too long to encode: the QR beside the card still works */ }
  x.textAlign = 'center'; x.fillStyle = BP.ink; x.font = `800 14px ${FB}`; spacing(x, '2px'); x.fillText('SCAN FOR YOUR COURSES', s0 + sw / 2, qy + qs + 38); spacing(x, '0px');
  x.fillStyle = BP.label; x.font = `500 15px ${FA}`; x.direction = 'rtl'; x.fillText('امسح الرمز لفتح دوراتك', s0 + sw / 2, qy + qs + 62); x.direction = 'ltr';
  x.fillStyle = BP.accent; x.font = `700 10.5px ${FB}`; spacing(x, '1.4px'); x.fillText('KEEPSAKE · NOT A TRAVEL OR IDENTITY DOCUMENT', s0 + sw / 2, H - 24); spacing(x, '0px'); x.textAlign = 'left';

  // perforation between the pass and the stub
  x.strokeStyle = 'rgba(15,42,82,.28)'; x.lineWidth = 2; x.setLineDash([3, 9]); x.lineCap = 'round';
  x.beginPath(); x.moveTo(SX, NR + 10); x.lineTo(SX, H - NR - 10); x.stroke(); x.setLineDash([]); x.lineCap = 'butt';
  x.restore();
  // card edge, notches included (clipped, so only the inner half of the line shows)
  x.save(); outline(); x.clip('evenodd'); outline(); x.strokeStyle = 'rgba(46,125,215,.4)'; x.lineWidth = 3; x.stroke(); x.restore();
}
window.drawBoardingPass = drawBoardingPass;
window.BOARDING_PASS_SIZE = { w: BP.W, h: BP.H };
