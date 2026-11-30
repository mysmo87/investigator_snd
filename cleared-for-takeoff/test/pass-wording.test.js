'use strict';
/* The boarding-pass design (PASS_STYLE=boarding) says "boarding pass" wherever the kiosk and the phone page say "passport"
   about the visitor's keepsake, in English and Arabic; the default design keeps the passport wording. */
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

test('PASS_STYLE picks the design: boarding pass by default, passport on request, anything else refused', () => {
  assert.equal(loadConfig({}).kiosk.passStyle, 'boarding');
  assert.equal(loadConfig({ PASS_STYLE: 'passport' }).kiosk.passStyle, 'passport');
  assert.throws(() => loadConfig({ PASS_STYLE: 'ticket' }), /PASS_STYLE/);
});
