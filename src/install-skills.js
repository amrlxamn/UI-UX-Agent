import { mkdir, readFile, lstat, writeFile, readdir } from 'node:fs/promises';
import { join } from 'node:path';

export async function installSkills(projectDir) {
  const content = await readFile(new URL('../skills/uiux-design/SKILL.md', import.meta.url));
  let directory = projectDir;
  for (const part of ['.codex', 'skills']) {
    directory = join(directory, part);
    try {
      await mkdir(directory);
    } catch (error) {
      if (error.code !== 'EEXIST') throw error;
      if (!(await lstat(directory)).isDirectory()) throw new Error(`refusing to use non-directory: ${directory}`);
    }
  }
  directory = join(directory, 'uiux-design');
  try {
    await mkdir(directory);
  } catch (error) {
    if (error.code !== 'EEXIST') throw error;
    if (!(await lstat(directory)).isDirectory()) throw new Error(`refusing to overwrite existing skill: ${directory}`);
    const entries = await readdir(directory);
    const destination = join(directory, 'SKILL.md');
    if (entries.length !== 1 || entries[0] !== 'SKILL.md' || !(await lstat(destination)).isFile() || !(await readFile(destination)).equals(content)) {
      throw new Error(`refusing to overwrite existing skill: ${directory}`);
    }
    return 'already installed';
  }
  await writeFile(join(directory, 'SKILL.md'), content, { flag: 'wx' });
  return 'installed';
}
