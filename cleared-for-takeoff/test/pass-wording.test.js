'use strict';
/* The keepsake's other designs change the wording, in English and Arabic: the boarding pass (PASS_STYLE=boarding) says
   "boarding pass" for "passport", and the AI Generation Access Card (PASS_STYLE=access, the default) says "AI Access Card"
   and drops the travel words. The passport design keeps the passport wording. */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const I18N = require('../public/i18n.js');
const W = require('../public/shared/pass-wording.js');
const { loadConfig } = require('../server/config');

const journeySrc = fs.readFileSync(path.join(__dirname, '..', 'public', 'journey.js'), 'utf8');
const TEXT_BLOCK = journeySrc.slice(journeySrc.indexOf('const TEXT = {'), journeySrc.indexOf('};', journeySrc.indexOf('const TEXT = {')));
const PHONE_TEXT = Object.fromEntries([...TEXT_BLOCK.matchAll(/'((?:[^'\\]|\\.)+)': '((?:[^'\\]|\\.)+)'/g)].map(m => [m[1], m[2]]));
const ALL_AR = { ...I18N.AR, ...PHONE_TEXT };

test('every Arabic string that says جواز has a boarding-pass version, and none of those says جواز', () => {
  const missing = Object.keys(ALL_AR).filter(k => /جواز/.test(ALL_AR[k]) && !W.AR[k]);
  assert.deepEqual(missing, []);
  for (const [k, v] of Object.entries(W.AR)) {
    assert.ok(!/جواز/.test(v), `still says جواز: ${k}`);
    assert.ok(Object.prototype.hasOwnProperty.call(ALL_AR, k), `not a kiosk or phone-page string: ${k}`);
    // the same placeholders as the English
    assert.deepEqual((v.match(/\{\w+\}/g) || []).sort(), (k.match(/\{\w+\}/g) || []).sort(), `placeholders differ: ${k}`);
  }
});

test('the English wording follows the rule, with no "passport" left', () => {
  for (const k of Object.keys(ALL_AR)) assert.ok(!/passport/i.test(W.en(k)), `still says passport: ${W.en(k)}`);
  assert.equal(W.en('Download Passport'), 'Download Boarding Pass');
  assert.equal(W.en('Passport ready'), 'Boarding pass ready');
  assert.equal(W.en('Your Agentic AI Passport for {t} at {l} level.'), 'Your Agentic AI Boarding Pass for {t} at {l} level.');
  assert.equal(W.en('PASSPORT TIP'), 'BOARDING PASS TIP');
  assert.equal(W.en('Session removed from your passport.'), 'Session removed from your boarding pass.');
  // the boarding() lookup: Arabic from the table, else the ordinary translation
  assert.equal(W.boarding('Passport ready', 'ar', I18N.AR['Passport ready']), 'بطاقة الصعود جاهزة');
  assert.equal(W.boarding('Learn', 'ar', 'تعلّم'), 'تعلّم');
});

test('booth content changes only the keepsake strings; the border demo keeps its real passports', () => {
  const en = W.patchContent(JSON.parse(JSON.stringify(require('../public/data/content.js'))), 'en');
  const ar = W.patchContent(JSON.parse(JSON.stringify(require('../public/data/content-ar.js'))), 'ar');
  const strings = (o, key = '') => (typeof o === 'string' ? [[key, o]] : o && typeof o === 'object' ? Object.entries(o).flatMap(([k, v]) => strings(v, Array.isArray(o) ? key : k)) : []);
  // left alone: icon names, and the chat questions (asked in English; their labels go through the wording switch)
  const left = strings(en).filter(([k, s]) => /passport/i.test(s) && k !== 'icon' && !/^What is the Agentic AI Passport\?$/.test(s));
  assert.deepEqual(left, []);
  assert.deepEqual(strings(ar).filter(([, s]) => /جواز/.test(s)), []);
  assert.equal(en.demos.find(d => d.id === 'border').icon, 'passport');
  for (const s of W.CONTENT_EN) assert.ok(strings(require('../public/data/content.js')).some(([, v]) => v === s), `content string not found: ${s}`);
  for (const s of Object.keys(W.CONTENT_AR)) assert.ok(strings(require('../public/data/content-ar.js')).some(([, v]) => v === s), `Arabic content string not found: ${s}`);
});

test('PASS_STYLE picks the design: the access card by default, boarding pass or passport on request, anything else refused', () => {
  assert.equal(loadConfig({}).kiosk.passStyle, 'access');
  assert.equal(loadConfig({ PASS_STYLE: 'boarding' }).kiosk.passStyle, 'boarding');
  assert.equal(loadConfig({ PASS_STYLE: 'passport' }).kiosk.passStyle, 'passport');
  assert.throws(() => loadConfig({ PASS_STYLE: 'ticket' }), /PASS_STYLE/);
});

/* the AI Generation Access Card: "AI Access Card" for passport and boarding pass, and no travel words in this experience */
const TRAVEL_EN = /passport|boarding|traveler|traveller|smart gate|\btrip\b|flight/i;
const TRAVEL_AR = /جواز|صعود|مسافر|البوابة الذكية|رحلتي الوكيلة/;
const accessKeys = Object.keys(ALL_AR).filter(k => /passport|traveler|Traveler|smart gate|Agentic Trip/.test(k));

test('access card: every keepsake and travel string has access wording in English and Arabic', () => {
  assert.ok(accessKeys.length >= 60, `only ${accessKeys.length} strings`);
  for (const k of accessKeys) {
    const en = W.word('access', k, 'en', k), ar = W.word('access', k, 'ar', ALL_AR[k]);
    assert.ok(!TRAVEL_EN.test(en), `English still says it: ${en}`);
    assert.ok(!TRAVEL_AR.test(ar), `Arabic still says it: ${k} => ${ar}`);
    assert.deepEqual((ar.match(/\{\w+\}/g) || []).sort(), (k.match(/\{\w+\}/g) || []).sort(), `placeholders differ: ${k}`);
  }
  assert.equal(W.word('access', 'Create My Agentic AI Passport', 'en'), 'Create My AI Access Card');
  assert.equal(W.word('access', 'Passport', 'en'), 'Access Card');
  assert.equal(W.word('access', 'Proudly Signed for My Agentic Trip with GDRFA', 'en'), 'Proudly an AI Generation Member with GDRFA');
  assert.equal(W.word('access', 'Passport ready', 'ar', ''), 'بطاقة الدخول جاهزة');
  // keys of the access table are all real kiosk or phone-page strings
  Object.keys(W.AR_ACCESS).forEach(k => assert.ok(Object.prototype.hasOwnProperty.call(ALL_AR, k), `not a kiosk or phone-page string: ${k}`));
  // the boarding pass keeps its own wording
  assert.equal(W.word('boarding', 'Passport', 'en'), 'Boarding Pass');
});

test('access card: booth content and the AI avatar style carry no travel words', () => {
  const en = W.patchContent(JSON.parse(JSON.stringify(require('../public/data/content.js'))), 'en', 'access');
  const ar = W.patchContent(JSON.parse(JSON.stringify(require('../public/data/content-ar.js'))), 'ar', 'access');
  W.CONTENT_EN.forEach(s => assert.ok(JSON.stringify(en).includes(W.enAccess(s)), s));
  Object.values(W.CONTENT_AR_ACCESS).forEach(s => { assert.ok(JSON.stringify(ar).includes(s), s); assert.ok(!TRAVEL_AR.test(s), s); });
  const { STYLES } = require('../server/avatar');
  assert.ok(STYLES['ai-generation'], 'the access card has its own avatar style');
  assert.ok(!/passport|travel|airport|boarding|gate/i.test(STYLES['ai-generation']), STYLES['ai-generation']);
  assert.ok(STYLES['digital-traveler'], 'the passport and boarding-pass style stays');
});
