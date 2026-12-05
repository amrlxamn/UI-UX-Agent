import { spawn } from 'node:child_process';
import { mkdtemp, writeFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

export async function chat({ model, messages, timeoutMs = 180000, outputSchema, spawnImpl = spawn } = {}) {
  if (!model || !Array.isArray(messages) || !messages.length) {
    const error = new Error('model and messages are required');
    error.code = 'codex.input.invalid';
    throw error;
  }
  const prompt = messages.map(({ role, content }) => `${role.toUpperCase()}:\n${content}`).join('\n\n');
  const directory = outputSchema === undefined ? null : await mkdtemp(join(tmpdir(), 'uiux-schema-'));
  try {
    if (directory) await writeFile(join(directory, 'schema.json'), JSON.stringify(outputSchema));
    return await new Promise((resolve, reject) => {
    const args = ['exec', '--ignore-user-config', '--ephemeral', '--sandbox', 'read-only', '--skip-git-repo-check', '--json', '--model', model, ...(directory ? ['--output-schema', join(directory, 'schema.json')] : []), '-'];
    const child = spawnImpl('codex', args, { cwd: '/private/tmp', stdio: ['pipe', 'pipe', 'pipe'] });
    let stdout = '';
    let stderr = '';
    let timedOut = false;
    const timer = setTimeout(() => { timedOut = true; child.kill('SIGTERM'); }, timeoutMs);
    child.stdout.on('data', (chunk) => { stdout += chunk; });
    child.stderr.on('data', (chunk) => { stderr += chunk; });
    child.on('error', (cause) => {
      clearTimeout(timer);
      const error = new Error(`Codex could not start: ${cause.message}`);
      error.code = 'codex.spawn.failed';
      reject(error);
    });
    child.on('close', (code) => {
      clearTimeout(timer);
      const events = stdout.split('\n').filter(Boolean).flatMap((line) => {
        try { return [JSON.parse(line)]; } catch { return []; }
      });
      const content = events.filter((event) => event.type === 'item.completed' && event.item?.type === 'agent_message').map((event) => event.item.text).at(-1);
      const usage = events.findLast((event) => event.type === 'turn.completed')?.usage || null;
      if (code !== 0 || timedOut || !content) {
        const error = new Error(timedOut ? 'Codex timed out' : `Codex failed (exit ${code}): ${stderr.slice(-2000)}`);
        error.code = timedOut ? 'codex.timeout' : 'codex.request.failed';
        error.events = events;
        error.stderr = stderr;
        reject(error);
        return;
      }
      resolve({ content, usage, model, events, stderr });
    });
    child.stdin.on('error', () => {});
    child.stdin.end(prompt);
    });
  } finally {
    if (directory) await rm(directory, { recursive: true, force: true });
  }
}
