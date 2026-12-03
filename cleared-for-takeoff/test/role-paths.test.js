'use strict';
/* AI Learning Paths by role: the content layer (public/data/role-paths.js) and how the page is wired in. */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const D = require('../public/data/role-paths.js');

const PUB = path.join(__dirname, '..', 'public');
const AR = /[\u0600-\u06FF]/;

function pairs(o, at = 'data', out = []) {
  if (Array.isArray(o)) o.forEach((x, i) => pairs(x, `${at}[${i}]`, out));
  else if (o && typeof o === 'object') {
    if ('en' in o && typeof o.en === 'string') out.push({ at, v: o });
    Object.entries(o).forEach(([k, v]) => { if (k !== 'en' && k !== 'ar') pairs(v, `${at}.${k}`, out); });
  }
  return out;
}

test('the six roles of the SAS role page, in its order', () => {
  assert.deepEqual(D.roles.map(r => r.title.en), ['Programmer / Clinical Trials Programmer', 'Data Scientist', 'Machine Learning Engineer', 'Administrator', 'Business Analyst', 'Data Engineer']);
  assert.equal(new Set(D.roles.map(r => r.id)).size, 6);
});

test('every text is in English and Arabic', () => {
  const all = pairs(D);
  assert.ok(all.length > 60, `only ${all.length} bilingual texts`);
  all.forEach(({ at, v }) => {
    assert.ok(v.en.trim(), `${at}: English missing`);
    assert.ok(typeof v.ar === 'string' && v.ar.trim(), `${at}: Arabic missing`);
    if (/[A-Za-z]{3}/.test(v.en) && !/^SAS Learning$/.test(v.en)) assert.match(v.ar, AR, `${at}: no Arabic letters`);
  });
});

test('each role has its figures, description and three or four learning resources with working-looking links', () => {
  D.roles.forEach(r => {
    ['lead', 'text'].forEach(k => assert.ok(r[k].en && r[k].ar, `${r.id}.${k}`));
    assert.ok(Number.isInteger(r.stats.salary) && r.stats.salary > 10000, `${r.id} salary`);
    assert.ok(r.stats.growth > 0 && r.stats.growth < 100, `${r.id} growth`);
    assert.ok(Number.isInteger(r.stats.jobs) && r.stats.jobs > 0, `${r.id} jobs`);
    assert.ok(r.items.length >= 3 && r.items.length <= 4, `${r.id} items`);
    r.items.forEach(it => {
      assert.ok(['path', 'course', 'video'].includes(it.type), `${r.id}: type ${it.type}`);
      assert.ok(D.ui.costs[it.cost], `${r.id}: cost ${it.cost}`);
      assert.match(it.url, /^https:\/\/(learn\.sas\.com|www\.youtube\.com)\//, `${r.id}: ${it.url}`);
      assert.ok(it.title && it.text.en && it.text.ar, `${r.id}: ${it.title}`);
      if (it.type === 'path') assert.equal(it.cost, 'subscription', `${it.title}: learning paths are SAS learning subscriptions`);
    });
    if (r.more) assert.match(r.more.url, /^https:\/\/learn\.sas\.com\//, `${r.id} more`);
  });
  // the figures are SAS's own (Lightcast, 2023, US): spot-check two roles against the source page
  assert.deepEqual(D.roles[1].stats, { salary: 127900, growth: 78.8, jobs: 76523 });
  assert.deepEqual(D.roles[4].stats, { salary: 92600, growth: 27.6, jobs: 242051 });
  assert.match(D.ui.statsNote.en, /Lightcast, 2023/);
  assert.match(D.source.url, /^https:\/\/www\.sas\.com\/en_us\/training\/overview\.html$/);
});

test('the page is loaded before app.js and replaces the old tracks grid; the curated tracks stay reachable', () => {
  const html = fs.readFileSync(path.join(PUB, 'index.html'), 'utf8');
  const a = html.indexOf('data/role-paths.js'), b = html.indexOf('role-paths-ui.js'), c = html.indexOf('src="app.js"');
  assert.ok(a > 0 && a < b && b < c, 'script order');
  const app = fs.readFileSync(path.join(PUB, 'app.js'), 'utf8');
  assert.ok(app.includes('ROLE_UI.render('), 'renderTracks uses the role page');
  const ui = fs.readFileSync(path.join(PUB, 'role-paths-ui.js'), 'utf8');
  assert.ok(ui.includes('data-action="open-track"'), 'curated tracks still open their details');
  assert.ok(ui.includes('data-action="start-journey"'), 'the journey is one tap away');
  new Function(ui); // parses
});
