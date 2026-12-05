import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { decideWithModel } from '../src/model-decisions.js';
import { chat } from '../src/codex-client.js';

const root = new URL('../.planning/sprint-2/', import.meta.url);
const read = async (path) => JSON.parse(await readFile(new URL(path, root), 'utf8'));

export async function runDecisionValidation({ chatImpl = chat, outputRoot = new URL('decision-validation/', root) } = {}) {
  const briefs = await read('frozen/briefs.json');
  const baseline = await read('frozen/baseline.json');
  const settings = await read('frozen/benchmark-settings.json');
  if (briefs.length !== 6) throw new Error('Expected exactly six frozen briefs');
  await mkdir(outputRoot, { recursive: true });
  const directory = new URL(`${new Date().toISOString().replaceAll(':', '-')}/`, outputRoot);
  await mkdir(directory);
  const run = { kind: 'decision-only-validation', startedAt: new Date().toISOString(), model: settings.model, timeoutMs: settings.timeoutMs, cases: briefs.map((brief) => ({ brief, status: 'pending' })) };
  const save = () => writeFile(new URL('run.json', directory), JSON.stringify(run, null, 2) + '\n');
  await save();
  for (const item of run.cases) {
    item.status = 'running';
    item.startedAt = new Date().toISOString();
    await save();
    try {
      item.result = await decideWithModel({ brief: item.brief, baseline, references: settings.references }, { model: settings.model, timeoutMs: settings.timeoutMs, chatImpl: async (input) => {
        item.call = { messages: input.messages, outputSchema: input.outputSchema };
        await save();
        try {
          const result = await chatImpl(input);
          item.call.result = result;
          return result;
        } catch (error) {
          item.call.error = { code: error.code, message: error.message, events: error.events, stderr: error.stderr };
          throw error;
        }
      } });
      item.status = 'completed';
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
  console.log(await runDecisionValidation());
}
