import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { pathToFileURL } from 'node:url';
import { runBenchmark } from '../scripts/codex-pilot.mjs';

test('benchmark records all cases, calls and failures without retrying', async () => {
  const dir = await mkdtemp(`${tmpdir()}/uiux-benchmark-`);
  try {
    let count = 0;
    const outputRoot = pathToFileURL(`${dir}/`);
    const path = await runBenchmark({ outputRoot, chatImpl: async () => ({ content: 'stub' }), compare: async ({ brief, selectedArms, settings }) => {
      count++;
      await settings.chatImpl({ model: settings.model, messages: [{ role: 'user', content: brief.id }] });
      return [{ arm: selectedArms[0], status: brief.id === 'form' ? 'failed' : 'completed' }];
    } });
    const run = JSON.parse(await readFile(`${path}/run.json`, 'utf8'));
    assert.equal(count, 30);
    assert.equal(new Set(run.cases.map((c) => `${c.brief.id}/${c.arm}`)).size, 30);
    assert.equal(run.cases.filter((c) => c.status === 'failed').length, 5);
    assert.ok(run.cases.every((c) => c.calls.length === 1 && c.calls[0].result.content === 'stub'));
    assert.equal(run.pilotSettings.status, 'frozen-for-one-brief-live-pilot');
    assert.ok(run.finishedAt && run.inputHashes.settings && run.sourceHashes['scripts/codex-pilot.mjs']);
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});
