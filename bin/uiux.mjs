#!/usr/bin/env node
import { parseArgs } from 'node:util';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const [command, ...args] = process.argv.slice(2);
const help = `Usage:
  uiux install-skills
  uiux design|agency --input brief.json [--provider ./provider.mjs] [--model MODEL]
  uiux --brief TEXT --url URL (legacy generator)

install-skills installs the UI/UX skill in .codex/skills of the current project.
design reads {"brief":{"id":"...","brief":"...","constraints":[]},"baseline":null,"references":[]} and prints JSON.
Without --provider, design and agency use an authenticated Codex CLI.
A provider module exports an async chat function; see the walkthrough.
`;

try {
  if (!command || command === '--help' || command === '-h') {
    process.stdout.write(help);
  } else if (command === 'install-skills') {
    if (args.length) throw new Error('install-skills takes no arguments');
    const { installSkills } = await import('../src/install-skills.js');
    const result = await installSkills(process.cwd());
    console.log(`${result} .codex/skills/uiux-design`);
  } else if (command === 'design' || command === 'agency') {
    const { values } = parseArgs({ args, options: { input: { type: 'string' }, model: { type: 'string' }, provider: { type: 'string' }, help: { type: 'boolean' } }, strict: true });
    if (values.help) process.stdout.write(help);
    else {
      if (!values.input) throw new Error(`${command} requires --input`);
      const input = JSON.parse(await readFile(values.input, 'utf8'));
      const options = values.model ? { model: values.model } : {};
      if (values.provider) {
        const provider = await import(pathToFileURL(resolve(values.provider)).href);
        if (typeof provider.chat !== 'function') throw new Error('provider must export an async chat function');
        options.chatImpl = provider.chat;
      }
      const run = command === 'agency' ? (await import('../src/agency.js')).runAgency : (await import('../src/model-decisions.js')).decideWithModel;
      const result = await run(input, options);
      process.stdout.write(JSON.stringify(result, null, 2) + '\n');
    }
  } else if (command.startsWith('-')) {
    await import('./legacy.mjs');
  } else {
    throw new Error(`unknown command: ${command}`);
  }
} catch (error) {
  console.error(`error: ${error.message}`);
  if (error.code) console.error(`code: ${error.code}`);
  process.exitCode = 1;
}
