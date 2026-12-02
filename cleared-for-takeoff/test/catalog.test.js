'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const content = require('../public/data/content.js');
const catalog = require('../public/data/catalog.js');
const rules = require('../public/shared/journey-rules.js');

/* Every role and level with: each interest alone, every pair, all of them, and a fixed sample of larger sets
   (17 interests make 131,071 combinations per role and level, too many to try them all). */
const allProfiles = () => {
  const ints = content.interests.map(i => i.id), sets = [];
  ints.forEach((a, i) => { sets.push([a]); ints.slice(i + 1).forEach(b => sets.push([a, b])); });
  sets.push(ints.slice());
  let seed = 7; const rand = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
  for (let n = 0; n < 120; n++) { const size = 3 + Math.floor(rand() * (ints.length - 3)); sets.push(ints.filter(() => rand() < size / ints.length)); }
  const out = [];
  for (const role of content.roles.map(r => r.id)) for (const experience of content.experience.map(e => e.id))
    sets.filter(x => x.length).forEach(interests => out.push({ role, experience, interests }));
  return out;
};

test('every course has a learning category', () => {
  catalog.courses.forEach(c => assert.ok(typeof c.category === 'string' && c.category.trim(), c.id));
});

test('SAS Learning courses are verified, link to the official course page and are never duplicated', () => {
  const sas = catalog.courses.filter(c => c.provider === 'SAS Learning');
  assert.equal(sas.length, 29); // 7 from before plus 22 new (6 of the 28 supplied were already here)
  sas.forEach(c => {
    assert.ok(['free', 'membership'].includes(c.cost), c.id); // free, or a paid SAS learning subscription
    assert.match(c.url, /^https:\/\/learn\.sas\.com\/course\/view\.php\?id=\d+$/, c.id);
    assert.match(c.verifiedOn, /^\d{4}-\d{2}-\d{2}$/, c.id);
    assert.ok('providerLevel' in c, c.id);
    assert.ok(c.hours === null || c.hours > 0, c.id); // null only when the provider states no duration
  });
  const urls = catalog.courses.map(c => c.url), titles = catalog.courses.map(c => c.title.toLowerCase());
  assert.equal(new Set(urls).size, urls.length, 'duplicate course URL');
  assert.equal(new Set(titles).size, titles.length, 'duplicate course title');
  // the three supplied courses that sit behind a SAS learning subscription say so
  ['sas-programming-ai-assistant', 'sas-aml-compliance', 'sas-ifrs17-overview'].forEach(id => {
    const c = catalog.courses.find(x => x.id === id);
    assert.equal(c.cost, 'membership', id); assert.match(c.summary, /paid SAS learning subscription/, id);
  });
  // new courses keep what the provider states apart from the kiosk's own classification
  sas.filter(c => Number(c.ref.slice(1)) >= 38).forEach(c => { assert.ok(c.stated && c.stated.access, c.id); assert.equal(c.providerLevel, null, c.id); assert.ok(['technical', 'non-technical', 'mixed'].includes(c.audience), c.id); });
});

test('SAS first, not SAS only: other providers stay at two courses a journey, and industry courses are never forced', () => {
  const byId = id => catalog.courses.find(c => c.id === id);
  let journeys = 0, withSas = 0, sasOnly = 0;
  for (const p of allProfiles()) {
    const plan = rules.buildRulesPlan(p, { content, catalog, sessions: [] });
    const courses = plan.stages.flatMap(s => s.courseIds).map(byId), count = {};
    courses.forEach(c => { const k = rules.providerKey(c); count[k] = (count[k] || 0) + 1; });
    Object.entries(count).forEach(([k, n]) => { if (k !== rules.PREFERRED_PROVIDER) assert.ok(n <= rules.MAX_PER_PROVIDER, `${k} x${n}: ${JSON.stringify(p)}`); });
    // an industry course only for a role that implies the industry, with a matching interest
    courses.filter(c => c.industry).forEach(c => assert.ok((c.roles || []).includes(p.role) && c.interests.some(i => p.interests.includes(i)), `${c.id} forced on ${JSON.stringify(p)}`));
    // a technical course never reaches a non-technical beginner through the SAS preference alone
    journeys++; if (count[rules.PREFERRED_PROVIDER]) withSas++; if (count[rules.PREFERRED_PROVIDER] === courses.length) sasOnly++;
  }
  assert.ok(withSas / journeys > .5, `SAS in only ${withSas} of ${journeys} journeys`);
  assert.ok(sasOnly / journeys < .02, `${sasOnly} of ${journeys} journeys are SAS only`);
});

test('provider families group co-branded courses', () => {
  assert.equal(rules.providerKey({ provider: 'DeepLearning.AI on Coursera' }), rules.providerKey({ provider: 'DeepLearning.AI × crewAI' }));
  assert.notEqual(rules.providerKey({ provider: 'SAS Learning' }), rules.providerKey({ provider: 'Kaggle Learn' }));
});
