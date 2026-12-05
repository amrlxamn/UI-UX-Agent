import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { createHash, randomInt } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import { compareCase } from '../src/comparison-adapter.js';
import { chat } from '../src/codex-client.js';

const root = new URL('../.planning/sprint-2/', import.meta.url);
const read = async (path) => JSON.parse(await readFile(new URL(path, root), 'utf8'));
const hash = (value) => createHash('sha256').update(JSON.stringify(value)).digest('hex');

export async function runBenchmark({ chatImpl = chat, compare = compareCase, outputRoot = new URL('results/', root) } = {}) {
  const pilotSettings = await read('frozen/settings.json');
  const settings = await read('frozen/benchmark-settings.json');
  const briefs = await read('frozen/briefs.json');
  const baseline = await read('frozen/baseline.json');
  const stamp = new Date().toISOString().replaceAll(':', '-');
  const directory = new URL(`${stamp}/`, outputRoot);
  await mkdir(directory, { recursive: false });
  const cases = briefs.flatMap((brief) => settings.arms.map((arm) => ({ brief, arm, status: 'pending' })));
  for (let i = cases.length - 1; i > 0; i--) {
    const j = randomInt(i + 1);
    [cases[i], cases[j]] = [cases[j], cases[i]];
  }
  const run = {
    startedAt: new Date().toISOString(),
    revision: execFileSync('git', ['rev-parse', 'HEAD'], { encoding: 'utf8' }).trim(),
    dirty: execFileSync('git', ['status', '--porcelain'], { encoding: 'utf8' }).trim().length > 0,
    settings, pilotSettings, baseline, cases,
    inputHashes: { briefs: hash(briefs), baseline: hash(baseline), settings: hash(settings), pilotSettings: hash(pilotSettings) },
    sourceHashes: {},
  };
  for (const path of ['scripts/codex-pilot.mjs', 'src/codex-client.js', 'src/model-decisions.js', 'src/comparison-adapter.js', 'src/pipeline.js', 'src/design-decisions.js']) {
    run.sourceHashes[path] = createHash('sha256').update(await readFile(new URL(`../${path}`, import.meta.url))).digest('hex');
  }
  const save = () => writeFile(new URL('run.json', directory), JSON.stringify(run, null, 2) + '\n');
  await save();
  for (const item of cases) {
    item.status = 'running';
    item.startedAt = new Date().toISOString();
    item.calls = [];
    await save();
    const recordedChat = async (input) => {
      const call = { startedAt: new Date().toISOString(), model: input.model, messages: input.messages };
      item.calls.push(call);
      await save();
      const start = Date.now();
      try {
        const result = await chatImpl(input);
        Object.assign(call, { durationMs: Date.now() - start, result });
        await save();
        return result;
      } catch (error) {
        Object.assign(call, { durationMs: Date.now() - start, error: { code: error.code, message: error.message, events: error.events, stderr: error.stderr } });
        await save();
        throw error;
      }
    };
    try {
      const [result] = await compare({ brief: item.brief, baseline, references: settings.references, settings: { model: settings.model, timeoutMs: settings.timeoutMs, chatImpl: recordedChat }, selectedArms: [item.arm] });
      item.result = result;
      item.status = result.status;
    } catch (error) {
      item.status = 'failed';
      item.error = { code: error.code || null, message: error.message };
    }
    item.finishedAt = new Date().toISOString();
    await save();
  }
  run.finishedAt = new Date().toISOString();
  await save();
  return directory.pathname;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  console.log(await runBenchmark());
}
