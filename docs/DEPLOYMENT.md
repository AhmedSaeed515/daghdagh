# Deployment

## Hosting

The site is served by GitHub Pages from the `main` branch, root folder (`Settings > Pages`). URL: https://ahmedsaeed515.github.io/daghdagh/

## Release steps

1. Make and test changes locally (`python3 -m http.server 8080`).
2. If any cached file changed, bump `CACHE` in `sw.js` (for example `daghdagh-v31`).
3. Add an entry to `CHANGELOG.md`.
4. Commit and push to `main`.
5. Wait for the Pages build (usually under two minutes) and open the live URL. Reload twice so the new service worker takes over.

## Verifying a release

- Open the live URL on a phone-sized viewport and start an online room with two tabs or devices.
- In browser dev tools, `Application > Service Workers` should show the worker active, and `Manifest` should show no errors.
- Check that the app loads in airplane mode after the first visit.

## Renaming the repository

Renaming the repository changes the Pages URL. All paths in the app and `manifest.json` are relative (`start_url` and `scope` are `./`), so nothing in the code needs to change. Players should open the new URL and reinstall the app if they installed the old one.

## Custom domain (optional)

Add a `CNAME` file with the domain and set it under `Settings > Pages`. Update `start_url` and `scope` in `manifest.json` only if the app moves to a sub-path.

## Pushing from an agent (fine-grained PAT)

GitHub's "New fine-grained personal access token" form does not always give the token
what you ask for. Choosing Contents and picking "Read and write" from its menu can land
on the wrong permission: the token comes out with **Codespaces secrets: read and write**
and **Contents: read-only**, and `git push` then fails with
`403 Permission to <owner>/<repo>.git denied`.

What works: create the token, then open it from the token list, press **Edit**, find the
**Contents** row, set its access to **Read and write** through that row's own dropdown,
and press **Update**. The token value does not change, so a copy taken before the edit
stays valid. Check with `git ls-remote` before pushing.
