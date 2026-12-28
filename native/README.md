# Daghdagh native shell (Capacitor)

This folder is the groundwork for a bundled APK: the whole site is copied into the app, so the
Chrome bar and the daghdagh.pages.dev URL disappear. **No APK has been built from here** - this is
the project scaffolding and the steps, nothing more.

`appId` is `com.daghdagh.app`, the same package name that `.well-known/assetlinks.json` already
declares, so the TWA route and this native route stay consistent.

## Build

```bash
cd native
npm install
# 1. copy the web build into native/www (exclude the native folder itself)
mkdir -p www
rsync -a --exclude native --exclude .git ../ ./www/
# 2. add the Android project once
npx cap add android
# 3. sync and build
npm run build:debug      # -> native/android/app/build/outputs/apk/debug/app-debug.apk
```

For a release build, open `native/android` in Android Studio (or run `./gradlew assembleRelease`)
and sign with the keystore whose SHA-256 fingerprint is already in `.well-known/assetlinks.json`.

## Notes

- `www/` is generated, not committed: it is a copy of the site at build time. Re-copy it before
  every build so the APK carries the current `?v=` versions of the CSS and JS.
- The service worker is harmless inside the bundled app, but it is not needed: Capacitor serves
  `www/` from the device. If a stale shell ever shows up in the APK, drop `sw.js` from `www/`.
- `INST_OFF` in `js/app/app.js` already hides the «ثبّتها كتطبيق» button when the app runs inside
  Capacitor, so the bundled build will not offer to install itself.
