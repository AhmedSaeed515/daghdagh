# Bundled Android build (Capacitor)

The live site is unchanged by this folder. It builds an APK that carries the game's own
files inside the package instead of opening a shell onto https://daghdagh.pages.dev.

## Toolchain used (verified working)

- JDK 21 (Capacitor 7 compiles with `sourceCompatibility 21`; JDK 17 fails with
  `invalid source release: 21`).
- Android SDK: `platforms;android-35`, `build-tools;35.0.0`, `platform-tools`.
- Gradle comes from the Capacitor project's wrapper (8.11.1). AGP 8.7.2.
- Node 22, Capacitor 7.6.11.

## Build

```bash
export JAVA_HOME=/path/to/jdk-21
export ANDROID_HOME=/path/to/android-sdk
npm install
npx cap add android          # once; the android/ folder is generated and gitignored
npm run sync-web             # repo files -> www/
npx cap sync android         # www/ -> android/app/src/main/assets/public
npm run configure            # minSdk 24, versionCode 2, versionName 1.1.0
cd android && ./gradlew assembleDebug
```

Output: `android/app/build/outputs/apk/debug/app-debug.apk`.

## Identity

- Package: `com.daghdagh.app` (same as the v1.0.0 TWA, and what
  `.well-known/assetlinks.json` declares).
- versionCode 2, versionName 1.1.0, minSdk 24, targetSdk 35.
- A debug build is signed with the Android debug key, so it is not an upgrade over
  v1.0.0 and not for release. A release build needs the v1.0.0 keystore to install as an
  update; without that keystore, a new key means old installs must be uninstalled first.

## Known walls inside a WebView (not solved here)

1. The Firebase API key is restricted to the production origin. From any other origin,
   including the app's own `https://localhost`, `identitytoolkit` answers
   `403 Permission denied on the service.` The app shows its generic
   «حصلت مشكلة، جرّب تاني». The key's restrictions need the Android app (package name +
   signing SHA-1) added before sign-in can work from inside the package.
2. Google blocks OAuth in embedded webviews with `403 disallowed_useragent`, so the
   popup and redirect flows cannot complete inside the WebView. Google's own guidance is
   the system browser or a native flow; for this app that means native Google Sign-In
   (Credential Manager) plus `signInWithCredential`, which is a plugin and a code change,
   not a packaging change.

## Native Google sign-in

Google's OAuth cannot run in a WebView, so the app uses Credential Manager instead:
`native/GoogleSignInPlugin.java` opens the Credential Manager sheet, returns a Google ID
token, and `js/auth/auth.js` hands that token to the Firebase JS SDK with
`signInWithCredential`. Firebase state stays in the web layer, so everything else behaves
as it does on the web.

The native path is gated on `window.Capacitor.isNativePlatform()`; the web build keeps its
popup and redirect path untouched.

`server.hostname` is set to `daghdagh.pages.dev` on purpose: the WebView's origin then
matches production, so the existing Firebase API key restriction and the project's
authorized domains already cover the app's Firebase calls. With the default `localhost`
hostname every Firebase call is answered with `403 Permission denied on the service.`

Required in the console (values only, no code):

- Firebase console → Project settings → General → Your apps → Add app → Android.
  Package name `com.daghdagh.app`, then add the signing SHA-1 fingerprint. That creates
the Android OAuth client Credential Manager needs.
- The server client ID is the project's existing web client ID:
  `959964818874-nre19sh0qt222osmn69oci1j3j2s88ii.apps.googleusercontent.com`
  (already in `js/auth/auth.js` as `GCID`).
