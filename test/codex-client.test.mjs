import { tmpdir } from 'node:os';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { EventEmitter } from 'node:events';
import { PassThrough } from 'node:stream';
import { chat } from '../src/codex-client.js';

function fakeSpawn(events, exit = 0) {
  return (command, args, options) => {
    assert.equal(command, 'codex');
    assert.ok(args.includes('--ephemeral'));
    assert.ok(args.includes('read-only'));
    assert.ok(args.includes('--ignore-user-config'));
    assert.equal(options.cwd, tmpdir());
    const child = new EventEmitter();
    child.stdout = new PassThrough();
    child.stderr = new PassThrough();
    child.stdin = new PassThrough();
    child.kill = () => {};
    child.stdin.resume();
    process.nextTick(() => {
      child.stdout.end(events.map((event) => JSON.stringify(event)).join('\n'));
      child.emit('close', exit);
    });
    return child;
  };
}

test('Codex adapter returns final message and usage from JSON events', async () => {
  const result = await chat({ model: 'fixed', messages: [{ role: 'user', content: 'test' }], spawnImpl: fakeSpawn([{ type: 'item.completed', item: { type: 'agent_message', text: 'result' } }, { type: 'turn.completed', usage: { input_tokens: 3 } }]) });
  assert.equal(result.content, 'result');
  assert.equal(result.usage.input_tokens, 3);
  assert.equal(result.model, 'fixed');
});

test('Codex adapter surfaces unsuccessful calls', async () => {
  await assert.rejects(chat({ model: 'fixed', messages: [{ role: 'user', content: 'test' }], spawnImpl: fakeSpawn([], 1) }), (error) => error.code === 'codex.request.failed');
});

test('forwards an optional schema file and cleans it up', async () => {
  const { readFileSync, existsSync } = await import('node:fs');
  const schema = { type: 'object', additionalProperties: false };
  let schemaPath;
  const spawnImpl = (command, args, options) => {
    schemaPath = args[args.indexOf('--output-schema') + 1];
    assert.deepEqual(JSON.parse(readFileSync(schemaPath, 'utf8')), schema);
    return fakeSpawn([{ type: 'item.completed', item: { type: 'agent_message', text: 'intermediate' } }, { type: 'item.completed', item: { type: 'agent_message', text: 'final' } }])(command, args, options);
  };
  const result = await chat({ model: 'fixed', messages: [{ role: 'user', content: 'test' }], outputSchema: schema, spawnImpl });
  assert.equal(result.content, 'final');
  assert.equal(existsSync(schemaPath), false);
});

test('cleans the schema on failure and omits the flag when absent', async () => {
  const { existsSync } = await import('node:fs');
  let schemaPath;
  const failing = (command, args, options) => {
    schemaPath = args[args.indexOf('--output-schema') + 1];
    return fakeSpawn([], 1)(command, args, options);
  };
  await assert.rejects(chat({ model: 'fixed', messages: [{ role: 'user', content: 'test' }], outputSchema: {}, spawnImpl: failing }));
  assert.equal(existsSync(schemaPath), false);
  await chat({ model: 'fixed', messages: [{ role: 'user', content: 'test' }], spawnImpl: (command, args, options) => {
    assert.equal(args.includes('--output-schema'), false);
    return fakeSpawn([{ type: 'item.completed', item: { type: 'agent_message', text: 'ok' } }])(command, args, options);
  } });
});
