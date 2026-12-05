import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, readFile, writeFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { spawnSync } from 'node:child_process';
import { installSkills } from '../src/install-skills.js';

const cli = resolve('bin/uiux.mjs');

test('skill installation is idempotent and protects existing content', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'uiux-skills-'));
  try {
    assert.equal(await installSkills(dir), 'installed');
    assert.equal(await installSkills(dir), 'already installed');
    const file = join(dir, '.codex/skills/uiux-design/SKILL.md');
    await writeFile(file, 'unrelated');
    await assert.rejects(installSkills(dir), /refusing to overwrite/);
    assert.equal(await readFile(file, 'utf8'), 'unrelated');
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

test('design command calls model adapter and returns validated decisions', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'uiux-command-'));
  try {
    const fields = ['userFlows', 'informationArchitecture', 'artDirection', 'typography', 'layout', 'interaction'];
    const response = { specifications: Object.fromEntries(fields.map((field) => [field, [{ detail: 'Proposal', rationale: 'Reason', evidenceIds: [] }]])), constraints: ['Accessible'], unknowns: ['Research'], conflicts: [] };
    await mkdir(join(dir, 'bin'));
    await writeFile(join(dir, 'bin/codex'), `#!/usr/bin/env node\nprocess.stdin.resume();\nprocess.stdin.on('end', () => console.log(JSON.stringify({type:'item.completed',item:{type:'agent_message',text:${JSON.stringify(JSON.stringify(response))}}})));\n`, { mode: 0o755 });
    await writeFile(join(dir, 'brief.json'), JSON.stringify({ brief: { id: 'example', brief: 'A website', constraints: ['Accessible'] } }));
    const run = spawnSync(process.execPath, [cli, 'design', '--input', 'brief.json'], { cwd: dir, env: { ...process.env, PATH: `${join(dir, 'bin')}:${process.env.PATH}` }, encoding: 'utf8' });
    assert.equal(run.status, 0, run.stderr);
    assert.equal(JSON.parse(run.stdout).specifications.layout[0].detail, 'Proposal');
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

test('agency CLI loads an explicit custom provider', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'uiux-provider-'));
  try {
    const fields = ['userFlows', 'informationArchitecture', 'artDirection', 'typography', 'layout', 'interaction'];
    const proposal = { specifications: Object.fromEntries(fields.map((field) => [field, [{ detail: 'Choice', rationale: 'Reason', evidenceIds: [] }]])), constraints: ['Accessible'], unknowns: ['Research'], conflicts: [] };
    await writeFile(join(dir, 'provider.mjs'), `let calls = 0; export async function chat() { return { content: JSON.stringify(++calls === 1 ? ${JSON.stringify(proposal)} : {html: '<h1>Site</h1>', notes: 'Review'}), model: 'example' }; }`);
    await writeFile(join(dir, 'brief.json'), JSON.stringify({ brief: { id: 'example', brief: 'A website', constraints: ['Accessible'] } }));
    const run = spawnSync(process.execPath, [cli, 'agency', '--input', 'brief.json', '--provider', './provider.mjs', '--model', 'example'], { cwd: dir, encoding: 'utf8' });
    assert.equal(run.status, 0, run.stderr);
    assert.equal(JSON.parse(run.stdout).implementation.html, '<h1>Site</h1>');
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});
