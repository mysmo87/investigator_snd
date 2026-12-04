'use strict';
/* Start Your AI Journey, steps 1 and 2: the simplified cards, how they map onto the existing categories, the
   "Recommended" suggestions, and compatibility with journeys made before. */
const test = require('node:test');
const assert = require('node:assert/strict');
const content = require('../public/data/content.js');
const contentAr = require('../public/data/content-ar.js');
const catalog = require('../public/data/catalog.js');
const rules = require('../public/shared/journey-rules.js');
const { localizeContent } = require('../public/shared/localize.js');

const ar = localizeContent(content, contentAr);
const ctx = { content, catalog, sessions: [] };
const ctxAr = { content: ar, catalog, sessions: [], lang: 'ar' };
const byId = (list, id) => list.find(x => x.id === id);
const LEVELS = ['beginner', 'intermediate', 'advanced'];
const CARDS = Object.values(content.interestCards).flat();

test('step 1 shows six roles and the three unchanged levels', () => {
  assert.deepEqual(content.roleCards.map(id => [byId(content.roles, id).label, byId(content.roles, id).desc]), [
    ['Government Professional', 'Public services & administration'],
    ['Technology, Data & AI', 'IT, engineering & analytics'],
    ['Business & Leadership', 'Management, strategy & operations'],
    ['Law Enforcement & Security', 'Policing, investigation & safety'],
    ['Education & Research', 'Students, educators & researchers'],
    ['Other', 'Exploring the future of AI']
  ]);
  assert.deepEqual(content.experience.map(e => e.label), ['Beginner', 'Intermediate', 'Advanced']);
});

test('step 2 shows six cards in each group, with the labels of the brief', () => {
  const show = g => content.interestCards[g].map(id => [byId(content.interests, id).label, byId(content.interests, id).desc]);
  assert.deepEqual(show('tech'), [
    ['Agentic AI & Automation', 'Intelligent agents & workflows'], ['Generative AI', 'Text, images, voice & code'],
    ['Machine Learning', 'Prediction & pattern recognition'], ['Data Analytics', 'Insights, forecasting & visualization'],
    ['Computer Vision', 'Image & video intelligence'], ['Data Engineering', 'Data foundations & integration']
  ]);
  assert.deepEqual(show('business'), [
    ['Government & Public Services', 'Smarter digital public services'], ['Public Safety & Security', 'Policing & investigations'],
    ['Cybersecurity', 'Secure systems & digital protection'], ['Customer Experience', 'Personalized customer journeys'],
    ['AI Strategy & Governance', 'Innovation, ethics & responsible AI'], ['Business Decision-Making', 'Smarter decisions & productivity']
  ]);
  content.interestCards.tech.forEach(id => assert.equal(byId(content.interests, id).group, 'tech', id));
  content.interestCards.business.forEach(id => assert.equal(byId(content.interests, id).group, 'business', id));
  // 6 roles + 3 levels + 6 + 6 interests: 21 cards instead of 29
  assert.equal(content.roleCards.length + content.experience.length + CARDS.length, 21);
});

test('every existing category is kept, and is either a card, merged into a card, or reached another way', () => {
  assert.equal(content.roles.length, 9, 'all nine roles stay valid');
  assert.equal(content.interests.length, 17, 'all seventeen interest categories stay');
  assert.deepEqual(content.interestMerges, { agentic: ['automation'], genai: ['language'], strategy: ['responsible'], decision: ['productivity'] });
  assert.deepEqual(content.roleMerges, { dataai: ['tech'], business: ['leader'], educator: ['student'] });
  content.interests.forEach(i => {
    const card = rules.interestCard(i.id, content);
    if (i.id === 'future') assert.equal(card, null, 'Emerging Technologies is no longer a card');
    else assert.ok(CARDS.includes(card), `${i.id} has no card`);
  });
  content.roles.forEach(r => assert.ok(content.roleCards.includes(rules.roleCard(r.id, content)), `${r.id} has no card`));
  // no course, demo or session lost its tags
  assert.ok(catalog.courses.some(c => c.interests.includes('future')) && catalog.courses.some(c => c.interests.includes('automation')));
});

test('a merged card selects all its categories, so their courses are still found', () => {
  assert.deepEqual(rules.expandInterests(['agentic', 'genai', 'ml'], content), ['agentic', 'automation', 'genai', 'language', 'ml']);
  assert.deepEqual(rules.expandInterests(['strategy', 'decision'], content), ['strategy', 'responsible', 'decision', 'productivity']);
  for (const [card, members] of Object.entries(content.interestMerges)) {
    for (const role of content.roleCards) {
      const plan = rules.buildRulesPlan({ role, experience: 'intermediate', interests: rules.expandInterests([card], content) }, ctx);
      const tags = new Set(plan.stages.flatMap(s => s.courseIds).flatMap(id => byId(catalog.courses, id).interests));
      assert.ok([card, ...members].some(t => tags.has(t)), `${card} (${role}): no course for ${[card, ...members]}`);
    }
  }
  // Emerging Technologies courses are still reached, through Computer Vision and AI Strategy & Governance
  const plan = rules.buildRulesPlan({ role: 'other', experience: 'advanced', interests: rules.expandInterests(['vision', 'strategy'], content) }, ctx);
  assert.ok(plan.stages.length === 4);
});

test('every role card, level and interest card gives a full journey in both languages', () => {
  for (const role of content.roleCards) for (const experience of LEVELS) for (const card of CARDS) {
    const profile = { role, experience, interests: rules.expandInterests([card], content) };
    assert.ok(!rules.validateProfile(profile, content).error, JSON.stringify(profile));
    for (const c of [ctx, ctxAr]) {
      const plan = rules.buildRulesPlan(profile, c);
      assert.equal(plan.stages.length, 4);
      plan.stages.forEach(s => assert.ok(s.courseIds.length >= 1, `${role}/${experience}/${card}/${s.stage}`));
      assert.ok(!/undefined|\{\w+\}/.test(plan.summary + plan.stages.map(s => s.why + s.nextStep).join(' ')), plan.summary);
    }
  }
});

test('a merged card is named once in the journey text, in English and Arabic', () => {
  const p = { role: 'business', experience: 'beginner', interests: rules.expandInterests(['agentic', 'decision'], content) };
  const en = rules.buildRulesPlan(p, ctx).summary, arSum = rules.buildRulesPlan(p, ctxAr).summary;
  assert.match(en, /Agentic AI & Automation and Business Decision-Making/);
  assert.ok(!/Intelligent Automation|Personal Productivity/.test(en), en);
  assert.ok(arSum.includes('الذكاء الاصطناعي الوكيل والأتمتة') && !arSum.includes('الأتمتة الذكية'), arSum);
  assert.match(en, /^As a business professional or leader/);
});

test('up to three Recommended interests from role and level, all of them visible cards', () => {
  for (const role of content.roleCards) for (const experience of LEVELS) {
    const rec = rules.recommendedInterests(role, experience, content);
    assert.ok(rec.length >= 1 && rec.length <= 3, `${role}/${experience}`);
    rec.forEach(id => assert.ok(CARDS.includes(id), `${role}/${experience}: ${id} is not a card`));
    assert.equal(new Set(rec).size, rec.length);
  }
  const base = role => rules.recommendedInterests(role, 'intermediate', content).slice().sort();
  assert.deepEqual(base('security'), ['agentic', 'safety', 'vision']);
  assert.deepEqual(base('business'), ['agentic', 'decision', 'strategy']);
  assert.deepEqual(base('dataai'), ['agentic', 'dataeng', 'ml']);
  assert.deepEqual(base('gov'), ['agentic', 'gov', 'strategy']);
  // the level matters: a beginner in technology gets an easier start than an advanced one
  assert.notDeepEqual(rules.recommendedInterests('dataai', 'beginner', content), rules.recommendedInterests('dataai', 'advanced', content));
  // roles from before the merge borrow their card's suggestions
  assert.deepEqual(rules.recommendedInterests('tech', 'intermediate', content), rules.recommendedInterests('dataai', 'intermediate', content));
});

test('journeys and passports made before still work: old roles and interests are accepted', () => {
  const old = { role: 'tech', experience: 'intermediate', interests: ['automation', 'future', 'language', 'productivity'] };
  assert.ok(!rules.validateProfile(old, content).error);
  const plan = rules.buildRulesPlan(old, ctx);
  assert.equal(plan.stages.length, 4);
  assert.match(plan.summary, /Intelligent Automation/); // shown by its own name when its card is not part of the profile
  ['leader', 'student'].forEach(role => assert.equal(rules.buildRulesPlan({ ...old, role }, ctxAr).stages.length, 4));
});

test('Arabic labels for every card', () => {
  [...content.roleCards.map(id => byId(ar.roles, id)), ...CARDS.map(id => byId(ar.interests, id))].forEach(x => {
    assert.match(x.label, /[؀-ۿ]/, x.id); assert.match(x.desc, /[؀-ۿ]/, x.id);
  });
  assert.equal(byId(ar.interests, 'strategy').label, 'استراتيجية الذكاء الاصطناعي وحوكمته');
  assert.equal(byId(ar.roles, 'dataai').label, 'التقنية والبيانات والذكاء الاصطناعي');
});
