// Applies the values Capacitor does not read from capacitor.config.json.
// Run after `npx cap add android` and after every `npx cap sync android`.
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const android = path.resolve(import.meta.dirname, '../android');

const vars = path.join(android, 'variables.gradle');
let v = await readFile(vars, 'utf8');
v = v.replace(/minSdkVersion\s*=\s*\d+/, 'minSdkVersion = 24');
await writeFile(vars, v);

const gradle = path.join(android, 'app/build.gradle');
let g = await readFile(gradle, 'utf8');
g = g.replace(/versionCode\s+\d+/, 'versionCode 2');
g = g.replace(/versionName\s+"[^"]*"/, 'versionName "1.1.0"');
await writeFile(gradle, g);
console.log('android configured: minSdk 24, versionCode 2, versionName 1.1.0');
