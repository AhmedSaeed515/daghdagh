// Copies the game's own files from the repo root into www/, so the APK carries the
// real build instead of pointing a shell at the live site.
import { cp, rm, mkdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '../..');   // repo root
const out = path.resolve(import.meta.dirname, '../www');
const skip = new Set(['.git', '.github', 'docs', 'node_modules', 'android-app', 'android']);

await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });

const { readdir } = await import('node:fs/promises');
for (const name of await readdir(root)) {
  if (skip.has(name)) continue;
  const from = path.join(root, name);
  if (!existsSync(from)) continue;
  await cp(from, path.join(out, name), { recursive: true });
}
console.log('synced web assets to', out);
