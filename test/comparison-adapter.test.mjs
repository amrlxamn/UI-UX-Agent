import { test } from 'node:test';
import assert from 'node:assert/strict';
import { compareCase } from '../src/comparison-adapter.js';

const brief = { id: 'case', brief: 'Design a responsive application form.', constraints: ['Keep every field.'] };
const baseline = { version: 1, palette: [], fonts: [], components: [], motion: {} };

test('comparison arms preserve shared inputs and isolate decision payloads', async () => {
  const calls = [];
  const generate = async (input, options) => { calls.push({ input, options }); return { ok: true, files: [], raw: 'output' }; };
  const decideModel = async (input, options) => ({ specifications: { layout: ['model'] }, constraints: input.brief.constraints, model: options.model });
  const result = await compareCase({ brief, baseline, references: [], settings: { model: 'fixed', temperature: 0.4 }, generate, decideModel });
  assert.deepEqual(result.map((item) => item.arm), ['baseline', 'rules', 'contextual', 'impeccable', 'emil']);
  assert.deepEqual(calls[0].input.brief, brief);
  for (const call of calls) {
    assert.deepEqual(call.input.baseline, baseline);
    assert.equal(call.input.targetStack, 'react-vite');
    assert.equal(call.options.model, 'fixed');
    assert.equal(call.options.temperature, 0.4);
  }
  for (const call of calls.slice(1)) {
    assert.equal(call.input.brief.brief, brief.brief);
    assert.deepEqual(call.input.brief.constraints, brief.constraints);
    assert.ok(call.input.brief.guidance);
  }
  assert.deepEqual(calls[2].input.brief.guidance.specifications, { layout: ['model'] });
});

test('records failures without substituting a result or stopping later arms', async () => {
  const result = await compareCase({ brief, baseline, settings: { model: 'fixed' }, generate: async () => { throw new Error('offline'); }, decideModel: async () => { throw new Error('decision failed'); } });
  assert.equal(result.length, 5);
  assert.ok(result.every((item) => item.status === 'failed'));
  assert.equal(result[2].stage, 'decision');
  assert.equal(result[0].stage, 'generation');
});
