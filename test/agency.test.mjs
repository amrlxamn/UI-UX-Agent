import { test } from 'node:test';
import assert from 'node:assert/strict';
import { runAgency } from '../src/agency.js';

const fields = ['userFlows', 'informationArchitecture', 'artDirection', 'typography', 'layout', 'interaction'];
const brief = { id: 'demo', brief: 'A studio site', constraints: ['Keyboard navigation'] };
const proposal = { specifications: Object.fromEntries(fields.map((field) => [field, [{ detail: 'Choice', rationale: 'Reason', evidenceIds: [] }]])), constraints: brief.constraints, unknowns: ['Needs research'], conflicts: [] };

test('agency passes exact brief and validated decisions to generation and returns source without execution', async () => {
  let calls = 0;
  const chatImpl = async (request) => {
    calls++;
    if (calls === 1) return { content: JSON.stringify(proposal), model: 'local' };
    const context = JSON.parse(request.messages[1].content);
    assert.deepEqual(context.brief, brief);
    assert.deepEqual(context.decisions.constraints, brief.constraints);
    assert.equal(context.decisions.specifications.layout[0].detail, 'Choice');
    return { content: JSON.stringify({ html: '<script>throw new Error("executed")</script>', notes: 'Review required' }), model: 'local' };
  };
  const result = await runAgency({ brief }, { chatImpl, model: 'local' });
  assert.equal(calls, 2);
  assert.match(result.implementation.html, /executed/);
  assert.deepEqual(result.constraints, brief.constraints);
});

test('agency rejects invalid generation and does not generate after invalid decisions', async () => {
  let calls = 0;
  await assert.rejects(runAgency({ brief }, { chatImpl: async () => { calls++; return { content: '{}' }; } }), { code: 'design-decisions.model.invalid' });
  assert.equal(calls, 1);
  await assert.rejects(runAgency({ brief }, { chatImpl: async () => ({ content: JSON.stringify(++calls === 2 ? proposal : { html: '', notes: '' }) }) }), { code: 'agency.generation.invalid' });
});
