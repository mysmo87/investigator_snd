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

test('SAS Learning courses are free, verified and link to the official course page', () => {
  const sas = catalog.courses.filter(c => c.provider === 'SAS Learning');
  assert.ok(sas.length >= 1);
  sas.forEach(c => {
    assert.equal(c.cost, 'free', c.id);
    assert.match(c.url, /^https:\/\/learn\.sas\.com\/course\/view\.php\?id=\d+$/, c.id);
    assert.match(c.verifiedOn, /^\d{4}-\d{2}-\d{2}$/, c.id);
    assert.ok('providerLevel' in c, c.id);
    assert.ok(c.hours > 0, c.id);
  });
});

test('journeys stay vendor-neutral: never more than two courses from one provider', () => {
  for (const p of allProfiles()) {
    const plan = rules.buildRulesPlan(p, { content, catalog, sessions: [] });
    const count = {};
    plan.stages.flatMap(s => s.courseIds).forEach(id => { const k = rules.providerKey(catalog.courses.find(c => c.id === id)); count[k] = (count[k] || 0) + 1; });
    assert.ok(Math.max(...Object.values(count)) <= rules.MAX_PER_PROVIDER, JSON.stringify(p));
  }
});

test('provider families group co-branded courses', () => {
  assert.equal(rules.providerKey({ provider: 'DeepLearning.AI on Coursera' }), rules.providerKey({ provider: 'DeepLearning.AI × crewAI' }));
  assert.notEqual(rules.providerKey({ provider: 'SAS Learning' }), rules.providerKey({ provider: 'Kaggle Learn' }));
});
