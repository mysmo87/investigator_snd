'use strict';
/* AI Journey, About You and Interests: the nine personas, three experience levels and seventeen interests in two groups
   are known to the journey engine (rules and AI recommender), shape the roadmap, have Arabic, and the original ids
   keep working. */
const test = require('node:test');
const assert = require('node:assert/strict');
const content = require('../public/data/content.js');
const catalog = require('../public/data/catalog.js');
const contentAr = require('../public/data/content-ar.js');
const { localizeContent, localizeCatalog } = require('../public/shared/localize.js');
const rules = require('../public/shared/journey-rules.js');
const { validateContent } = require('../server/validate-content');
const { createRecommender } = require('../server/recommender');
const { loadConfig } = require('../server/config');
const { silentLogger } = require('../server/log');

const ROLES = ['gov', 'tech', 'student', 'leader', 'security', 'dataai', 'business', 'educator', 'other'];
const TECH = ['agentic', 'genai', 'ml', 'data', 'vision', 'language', 'automation', 'dataeng', 'future'];
const BUSINESS = ['gov', 'cyber', 'safety', 'cx', 'responsible', 'strategy', 'decision', 'productivity'];
const ORIGINAL_INTERESTS = ['agentic', 'genai', 'gov', 'cyber', 'cx', 'data', 'automation', 'future'];
const ctx = { content, catalog, sessions: [] };
const ar = localizeContent(content, contentAr);
const ctxAr = { content: ar, catalog: localizeCatalog(catalog, contentAr), sessions: [], lang: 'ar' };
const served = (plan, interest) => plan.stages.some(s => s.courseIds.some(id => catalog.courses.find(c => c.id === id).interests.includes(interest))
  || [...content.demos, ...content.sessions].some(x => x.id === s.experienceId && x.tags.includes(interest)));

test('nine roles, three levels and seventeen interests in two groups, in the order shown', () => {
  assert.deepEqual(content.roles.map(r => r.id), ROLES);
  assert.deepEqual(content.experience.map(e => e.desc), ['I want to understand AI', 'I already use AI tools', 'I build, implement or lead AI solutions']);
  assert.deepEqual(content.interestGroups.map(g => g.label), ['AI Technologies & Capabilities', 'Business Applications & Impact']);
  assert.deepEqual(content.interests.filter(i => i.group === 'tech').map(i => i.id), TECH);
  assert.deepEqual(content.interests.filter(i => i.group === 'business').map(i => i.id), BUSINESS);
  // every original id is still there, so saved journeys, links and logs keep working
  ORIGINAL_INTERESTS.forEach(id => assert.ok(content.interests.some(i => i.id === id), id));
  ['gov', 'tech', 'student', 'leader', 'other'].forEach(id => assert.ok(content.roles.some(r => r.id === id), id));
  assert.deepEqual(validateContent(content, catalog), []);
});

test('everything new has Arabic', () => {
  for (const list of ['roles', 'experience', 'interests', 'interestGroups']) {
    ar[list].forEach(x => assert.match(x.label, /[؀-ۿ]/, `${list}.${x.id}`));
    ar[list].filter(x => x.desc).forEach(x => assert.match(x.desc, /[؀-ۿ]/, `${list}.${x.id}.desc`));
  }
  ROLES.forEach(r => rules.STAGES.forEach(s => assert.match(ar.rules.nextSteps[r][s], /[؀-ۿ]/, `nextSteps.${r}.${s}`)));
  assert.equal(ar.interests.find(i => i.id === 'ml').group, 'tech'); // behaviour fields stay from the English content
});

test('every persona, level and interest is accepted and gives a full journey in both languages', () => {
  for (const role of ROLES) for (const experience of content.experience.map(e => e.id)) for (const interest of [...TECH, ...BUSINESS]) {
    const profile = { role, experience, interests: [interest] };
    assert.deepEqual(rules.validateProfile(profile, content), { profile });
    for (const c of [ctx, ctxAr]) {
      const plan = rules.buildRulesPlan(profile, c);
      assert.equal(plan.stages.length, 4);
      plan.stages.forEach(s => { assert.ok(s.courseIds.length >= 1, `${role}/${experience}/${interest}/${s.stage}`); assert.ok(s.experienceId); assert.ok(!/undefined|\{\w+\}/.test(s.nextStep + s.why), s.nextStep); });
      assert.ok(!/undefined/.test(plan.summary), plan.summary);
    }
  }
  // the Education & Research card (role id 'educator') also covers students
  assert.match(rules.buildRulesPlan({ role: 'educator', experience: 'beginner', interests: ['ml'] }, ctx).summary, /^As a student, educator or researcher/);
  assert.match(rules.buildRulesPlan({ role: 'security', experience: 'beginner', interests: ['ml'] }, ctxAr).summary, /^بصفتك متخصصاً في إنفاذ القانون والأمن/);
});

test('each new interest leads to a fitting learning track', () => {
  const primary = (interests, role = 'other') => rules.rankTracks({ role, experience: 'intermediate', interests }, content)[0].id;
  assert.equal(primary(['safety']), 'cyber');
  assert.equal(primary(['ml']), 'data');
  assert.equal(primary(['dataeng']), 'data');
  assert.equal(primary(['decision']), 'data');
  assert.equal(primary(['vision']), 'emerging');
  assert.equal(primary(['strategy']), 'emerging');
  assert.equal(primary(['productivity']), 'agentic');
  assert.ok(['cx', 'agentic'].includes(primary(['language'])));
  assert.ok(['gov', 'cyber'].includes(primary(['responsible'])));
});

test('interests with few tagged courses are still served, through their related tags', () => {
  for (const interest of ['vision', 'safety']) {
    const plan = rules.buildRulesPlan({ role: 'other', experience: 'intermediate', interests: [interest] }, ctx);
    const tags = content.rules.interestRelated[interest];
    const courses = plan.stages.flatMap(s => s.courseIds).map(id => catalog.courses.find(c => c.id === id));
    assert.ok(courses.some(c => c.interests.some(t => tags.includes(t))), interest);
    assert.ok(served(plan, interest), `${interest}: a demo or session tagged with it`); // the border demo and identity session
  }
});

test('several interests spread across the roadmap', () => {
  const profiles = [
    { role: 'educator', experience: 'beginner', interests: ['responsible', 'strategy', 'productivity', 'language'] },
    { role: 'dataai', experience: 'advanced', interests: ['ml', 'dataeng', 'decision'] },
    { role: 'security', experience: 'intermediate', interests: ['safety', 'vision', 'cyber', 'responsible'] },
    { role: 'business', experience: 'intermediate', interests: ['productivity', 'cx', 'automation', 'decision'] }
  ];
  for (const p of profiles) {
    const plan = rules.buildRulesPlan(p, ctx);
    const n = p.interests.filter(i => served(plan, i)).length;
    assert.ok(n >= p.interests.length - 1, `${JSON.stringify(p)}: only ${n} of ${p.interests.length} interests served`);
  }
  // the summary names up to four interests, then counts the rest; a merged card (e.g. Agentic AI & Automation) is named
  // once, so all 17 categories read as 13 topics: three named and ten more
  const many = rules.buildRulesPlan({ role: 'student', experience: 'beginner', interests: [...TECH, ...BUSINESS] }, ctx).summary;
  assert.match(many, /and 10 more topics/);
  assert.ok(!/Intelligent Automation/.test(many), 'a merged category is not named twice');
});

test('the persona and the level change the journey', () => {
  const plan = (role, experience = 'intermediate', interests = ['data', 'cyber']) => rules.buildRulesPlan({ role, experience, interests }, ctx);
  assert.equal(plan('security').primaryTrack, 'cyber');
  assert.equal(plan('dataai').primaryTrack, 'data');
  ROLES.filter(r => r !== 'other').forEach(r => assert.notEqual(plan(r).stages[0].nextStep, plan('other').stages[0].nextStep, r));
  const levels = ['beginner', 'intermediate', 'advanced'].map(e => plan('tech', e).stages.flatMap(s => s.courseIds).map(id => catalog.courses.find(c => c.id === id).level));
  assert.ok(!levels[0].includes('advanced')); assert.ok(!levels[2].includes('beginner'));
});

test('the AI recommender is told about personas, interest groups and related tags', async () => {
  let request;
  const create = async body => { request = body; throw Object.assign(new Error('offline'), { status: 500 }); };
  const client = { messages: { create }, beta: { messages: { create } } };
  const config = loadConfig({ ANTHROPIC_API_KEY: 'test-key', AI_MAX_RETRIES: '0' });
  const rec = createRecommender({ config, content, catalog, contentAr: ar, rules, logger: silentLogger, client });
  const out = await rec.recommend({ role: 'security', experience: 'beginner', interests: ['safety', 'vision'] }, []);
  assert.equal(out.source, 'rules'); // falls back when the AI fails
  const system = JSON.stringify(request.system), user = request.messages.map(m => (typeof m.content === 'string' ? m.content : JSON.stringify(m.content))).join('\n');
  assert.match(system, /Law Enforcement & Security/); assert.match(system, /Policing, investigation & safety/);
  assert.match(system, /Business Applications & Impact/); assert.match(system, /relatedTags/);
  assert.match(system, /spread them across the four stages/);
  assert.match(user, /"group":"business"/); assert.match(user, /Computer Vision/);
});
