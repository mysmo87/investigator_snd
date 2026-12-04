'use strict';
/* SAS-first recommendations: SAS Learning courses win when they genuinely fit a stage, and the existing providers fill
   the rest (scenarios A to D), in English and Arabic, for the rules engine and in the AI recommender's instructions. */
const test = require('node:test');
const assert = require('node:assert/strict');
const content = require('../public/data/content.js');
const catalog = require('../public/data/catalog.js');
const contentAr = require('../public/data/content-ar.js');
const { localizeContent, localizeCatalog } = require('../public/shared/localize.js');
const rules = require('../public/shared/journey-rules.js');
const { buildSystemPrompt } = require('../server/recommender');

const ctx = { content, catalog, sessions: [] };
const ctxAr = { content: localizeContent(content, contentAr), catalog: localizeCatalog(catalog, contentAr), sessions: [], lang: 'ar' };
const plan = (p, c = ctx) => rules.buildRulesPlan(p, c);
const byId = id => catalog.courses.find(c => c.id === id);
const ids = pl => pl.stages.flatMap(s => s.courseIds);
const isSas = id => byId(id).provider === 'SAS Learning';

test('A: a relevant SAS course comes first (Agentic AI, beginner, non-technical)', () => {
  for (const role of ['business', 'gov', 'leader', 'other']) {
    const pl = plan({ role, experience: 'beginner', interests: ['agentic'] });
    assert.equal(pl.stages[0].courseIds[0], 'sas-agentic-ai-governance', role);
  }
});

test('B: a topic SAS does not cover well is served by the existing providers', () => {
  const pl = plan({ role: 'dataai', experience: 'advanced', interests: ['ml'] });
  const others = ids(pl).filter(id => !isSas(id));
  assert.ok(others.length >= 5, `only ${others.length} non-SAS courses`);
  ['kaggle-ml-explainability', 'dlai-ml-specialization'].forEach(id => assert.ok(ids(pl).includes(id), id));
  // the SAS courses it does include actually cover machine learning or the visitor's track
  ids(pl).filter(isSas).forEach(id => assert.ok(byId(id).interests.includes('ml') || byId(id).tracks.includes(pl.primaryTrack), id));
});

test('C: partial SAS coverage gives a mixed journey', () => {
  const pl = plan({ role: 'tech', experience: 'intermediate', interests: ['agentic', 'cyber'] });
  const sas = ids(pl).filter(isSas), others = ids(pl).filter(id => !isSas(id));
  assert.ok(sas.length >= 1 && others.length >= 3, `${sas.length} SAS, ${others.length} other`);
  assert.ok(others.some(id => byId(id).interests.includes('cyber')), 'a security course from the existing providers');
  assert.ok(sas.some(id => byId(id).interests.includes('agentic')), 'a SAS agentic course');
});

test('D: a SAS course at the wrong level or too technical is not recommended', () => {
  // beginners never get the advanced "Agentic AI – How to with SAS Viya"
  for (const role of content.roles.map(r => r.id)) assert.ok(!ids(plan({ role, experience: 'beginner', interests: ['agentic', 'automation'] })).includes('sas-agentic-ai-viya'), role);
  // a non-technical beginner does not get the technical "Programming with an AI Assistant" or SAS programming
  for (const role of ['gov', 'business', 'leader', 'other']) {
    const got = ids(plan({ role, experience: 'beginner', interests: ['productivity', 'genai', 'data', 'dataeng'] }));
    ['sas-programming-ai-assistant', 'sas-programming-1-essentials', 'sas-viya-data-engineering-getting-started'].forEach(id => assert.ok(!got.includes(id), `${id} for ${role}`));
  }
  // but a technical visitor can get them
  assert.ok(ids(plan({ role: 'tech', experience: 'intermediate', interests: ['productivity', 'genai'] })).includes('sas-programming-ai-assistant'));
});

test('industry courses follow the role: financial crime for law enforcement, finance for business professionals, none forced on others', () => {
  const sec = ids(plan({ role: 'security', experience: 'beginner', interests: ['safety'] }));
  assert.ok(sec.includes('sas-financial-fraud-prevention') || sec.includes('sas-aml-compliance'), 'financial crime for law enforcement');
  const fin = ids(plan({ role: 'business', experience: 'beginner', interests: ['decision', 'responsible'] }));
  assert.ok(fin.some(id => byId(id).industry), 'a finance or insurance course for a business professional');
  for (const role of ['tech', 'dataai', 'student', 'educator', 'gov', 'leader', 'other']) for (const interests of [['ml'], ['data', 'decision'], ['cx', 'dataeng'], ['safety', 'responsible']]) {
    ids(plan({ role, experience: 'intermediate', interests })).forEach(id => assert.ok(!byId(id).industry || byId(id).roles.includes(role), `${id} for ${role}`));
  }
});

test('the same courses are chosen in English and Arabic', () => {
  for (const p of [{ role: 'business', experience: 'beginner', interests: ['agentic'] }, { role: 'security', experience: 'intermediate', interests: ['safety', 'vision'] }, { role: 'dataai', experience: 'advanced', interests: ['ml', 'dataeng'] }]) {
    assert.deepEqual(ids(plan(p, ctxAr)), ids(plan(p)), JSON.stringify(p));
  }
  catalog.courses.forEach(c => assert.ok(contentAr.courses[c.id], `${c.id} has no Arabic description`));
});

test('the AI recommender is told: SAS first, not SAS only, with audience, industry and roles', () => {
  const prompt = buildSystemPrompt(content, catalog, localizeContent(content, contentAr));
  assert.match(prompt, /SAS first but not SAS only/); assert.match(prompt, /Never pick a SAS course only because it is from SAS/);
  assert.match(prompt, /no minimum number/); assert.match(prompt, /Apart from SAS Learning, use at most two courses from any one provider/);
  assert.doesNotMatch(prompt, /never for the provider/);
  assert.match(prompt, /"audience":"technical"/); assert.match(prompt, /"industry":"financial services"/); assert.match(prompt, /"forRoles":\["security","business"\]/);
  catalog.courses.forEach(c => assert.ok(prompt.includes(c.id), c.id));
});

test('existing journeys and links keep working: no course id or ref changed', () => {
  const before = ['anthropic-ai-fluency:c1', 'dlai-agentic-ai:c4', 'kaggle-intro-ml:c22', 'sas-ai-literacy-genai-agentic:c31', 'sas-modern-data-science-workbench:c37'];
  before.forEach(x => { const [id, ref] = x.split(':'); assert.equal(byId(id).ref, ref, id); });
  assert.equal(catalog.courses.length, 57);
  // removed on request, so competing platforms are not promoted
  ['mslearn-copilot-studio', 'ibm-quantum-basics'].forEach(id => assert.ok(!byId(id), id));
  assert.ok(!catalog.courses.some(c => /Microsoft|IBM/i.test(c.provider)), 'no Microsoft or IBM course');
  const old = plan({ role: 'gov', experience: 'intermediate', interests: ['agentic', 'gov'] }, ctx);
  const repaired = rules.sanitizePlan(old, { role: 'gov', experience: 'intermediate', interests: ['agentic', 'gov'] }, ctx);
  assert.equal(repaired.repairs, 0);
});
