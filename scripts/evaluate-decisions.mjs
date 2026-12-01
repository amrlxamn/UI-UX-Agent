import { readFile } from 'node:fs/promises';
import { evaluate } from '../src/evaluate-decisions.js';

const briefs = JSON.parse(await readFile(new URL('../scraper/test/fixtures/sprint-1-briefs.json', import.meta.url), 'utf8'));
const fingerprint = {
  sourceUrl: 'https://example.com/', palette: [{ hex: '#111111', count: 1 }],
  fonts: [{ family: 'Inter', count: 1 }], radius: [],
  motion: { durations: [], easings: [] }, grid: { columns: [] },
  components: ['header'], extractedAt: '2026-10-07T20:00:00.000Z', schemaVersion: 1,
};
process.stdout.write(`${JSON.stringify(await evaluate(briefs, fingerprint), null, 2)}\n`);
