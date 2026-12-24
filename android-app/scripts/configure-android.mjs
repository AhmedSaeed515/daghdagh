// Applies what Capacitor does not read from capacitor.config.json.
// Run after `npx cap add android` and after every `npx cap sync android`.
import { readFile, writeFile, copyFile, mkdir } from 'node:fs/promises';
import path from 'node:path';

const android = path.resolve(import.meta.dirname, '../android');
const here = path.resolve(import.meta.dirname, '..');

// minSdk 24 (Android 7+, same floor as the v1.0.0 TWA)
const vars = path.join(android, 'variables.gradle');
let v = await readFile(vars, 'utf8');
v = v.replace(/minSdkVersion\s*=\s*\d+/, 'minSdkVersion = 24');
await writeFile(vars, v);

// version + native sign-in dependencies
const gradle = path.join(android, 'app/build.gradle');
let g = await readFile(gradle, 'utf8');
g = g.replace(/versionCode\s+\d+/, 'versionCode 2');
g = g.replace(/versionName\s+"[^"]*"/, 'versionName "1.1.0"');
if (!g.includes('androidx.credentials:credentials')) {
  g = g.replace(
    /dependencies\s*\{/,
    `dependencies {
    implementation "androidx.credentials:credentials:1.3.0"
    implementation "androidx.credentials:credentials-play-services-auth:1.3.0"
    implementation "com.google.android.libraries.identity.googleid:googleid:1.1.1"`
  );
}
await writeFile(gradle, g);

// the plugin itself
const javaDir = path.join(android, 'app/src/main/java/com/daghdagh/app');
await mkdir(javaDir, { recursive: true });
await copyFile(
  path.join(here, 'native/GoogleSignInPlugin.java'),
  path.join(javaDir, 'GoogleSignInPlugin.java')
);

// MainActivity registers it before the bridge starts
await writeFile(
  path.join(javaDir, 'MainActivity.java'),
  `package com.daghdagh.app;

import android.os.Bundle;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        registerPlugin(GoogleSignInPlugin.class);
        super.onCreate(savedInstanceState);
    }
}
`
);

console.log('android configured: minSdk 24, versionCode 2, versionName 1.1.0, GoogleSignIn plugin');
