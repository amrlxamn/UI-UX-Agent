import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createBriefState } from '../../src/brief-state.js';
import { buildBaseline } from '../../src/pipeline.js';
import { createReferenceIntelligence } from '../src/reference-intelligence.js';

const briefs = JSON.parse(await readFile(new URL('./fixtures/sprint-1-briefs.json', import.meta.url)));
const fingerprint = {
  sourceUrl: 'https://example.com/', palette: [{ hex: '#111111', count: 1 }],
  fonts: [{ family: 'Inter', count: 1 }], radius: [],
  motion: { durations: [], easings: [] }, grid: { columns: [] },
  components: ['header'], extractedAt: '2026-10-07T20:00:00.000Z', schemaVersion: 1,
};

test('six frozen briefs retain their exact inputs and distinct decisions against V1 baseline', async () => {
  assert.equal(briefs.length, 6);
  const baseline = await buildBaseline(fingerprint);
  const reference = createReferenceIntelligence({ fingerprint, library: 'rejection', platform: 'unknown' });
  const original = structuredClone(reference);
  for (const brief of briefs) {
    const decision = { stage: 'direction', rationale: `Address ${brief.id}`, constraints: brief.constraints };
    const state = createBriefState({ brief, baseline, references: [reference], decisions: [decision] });
    assert.deepEqual(state.brief, brief);
    assert.deepEqual(state.baseline, baseline);
    assert.deepEqual(state.references, [original]);
    assert.deepEqual(state.decisions, [decision]);
    assert.equal(state.references[0].analysis.quality.status, 'unrated');
    assert.equal(state.references[0].library, 'rejection');
    state.references[0].analysis.taste.copyingRisks.push('changed');
    assert.deepEqual(reference, original);
  }
});

test('rejects invalid references and decisions that change a constraint', () => {
  const reference = createReferenceIntelligence({ fingerprint, library: 'trend', platform: 'unknown' });
  assert.throws(() => createBriefState({ brief: briefs[0], references: [{}] }), { code: 'brief-state.invalid' });
  assert.throws(() => createBriefState({ brief: briefs[0], references: [reference], decisions: [{ stage: 'direction', rationale: 'x', constraints: ['No logo.'] }] }), { code: 'brief-state.invalid' });
});

test('selects traceable rules for brief-specific decisions and preserves evidence', async () => {
  const { decideBrief, principles } = await import('../../src/design-decisions.js');
  const reference = createReferenceIntelligence({ fingerprint, library: 'rejection', platform: 'unknown' });
  const baseline = await buildBaseline(fingerprint);
  const form = decideBrief({ brief: briefs[3], baseline, references: [reference] });
  const motion = decideBrief({ brief: briefs[5], baseline, references: [reference] });
  assert.deepEqual(form.brief, briefs[3]);
  assert.deepEqual(form.baseline, baseline);
  assert.deepEqual(form.references, [reference]);
  assert(form.decisions.some((d) => d.principleId === 'feedback'));
  assert(!form.decisions.some((d) => d.principleId === 'motion'));
  assert(motion.decisions.some((d) => d.principleId === 'motion'));
  for (const decision of form.decisions) {
    assert(principles.some((p) => p.id === decision.principleId && p.reviewStatus === 'agent-reviewed' && p.source.url && p.source.locator));
    assert.deepEqual(decision.constraints, briefs[3].constraints);
  }
});

test('reports unknowns and potential conflicting constraints without silently resolving them', async () => {
  const { decideBrief } = await import('../../src/design-decisions.js');
  const state = decideBrief({ brief: { id: 'unknown', brief: 'Design something.', constraints: ['Use animation.', 'Do not use animation.'] } });
  assert(state.unknowns.length > 0);
  assert(state.conflicts.length > 0);
  assert.deepEqual(state.brief.constraints, ['Use animation.', 'Do not use animation.']);
});

test('offline evaluation is deterministic and compares both conditions on six fixtures', async () => {
  const { evaluate } = await import('../../src/evaluate-decisions.js');
  const first = await evaluate(briefs, fingerprint);
  assert.deepEqual(first, await evaluate(briefs, fingerprint));
  assert.equal(first.cases.length, 6);
  for (const item of first.cases) {
    assert.deepEqual(item.baseline.brief, item.proposed.brief);
    assert.deepEqual(item.baseline.baseline, item.proposed.baseline);
    assert(item.proposed.decisions.length > 0);
  }
});

test('decision state can be supplied to the existing generator without losing inputs', async () => {
  const { decideBrief } = await import('../../src/design-decisions.js');
  const { generate } = await import('../../src/pipeline.js');
  const baseline = await buildBaseline(fingerprint);
  const reference = createReferenceIntelligence({ fingerprint, library: 'rejection', platform: 'unknown' });
  const state = decideBrief({ brief: briefs[3], baseline, references: [reference] });
  let request;
  const result = await generate({ brief: state, baseline, fingerprint }, {
    model: 'offline-test',
    fetchImpl: async (_url, options) => {
      request = JSON.parse(options.body);
      return { ok: true, json: async () => ({ choices: [{ message: { content: JSON.stringify({ files: [{ path: 'index.html', content: 'ok' }] }) } }] }) };
    },
  });
  assert(result.ok);
  const payload = JSON.parse(request.messages[1].content);
  assert.deepEqual(payload.brief, state);
  assert.deepEqual(payload.baseline, baseline);
});
