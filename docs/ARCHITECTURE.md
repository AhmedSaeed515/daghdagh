# Architecture

دغدغ (Daghdagh) is a static, dependency-free PWA. No build step. Scripts load in order from `index.html`.

```
index.html          HTML shell only
manifest.json       PWA manifest
sw.js               service worker (full-shell precache, cache dd-cache-v15+)
assets/             icon.svg, logo.svg
css/base.css        layout and components
css/theme.css       palette B (paper, ink, red) and the animated logo
js/data/            question banks, categories, flags, avatars (plain data)
js/lib/             Util, Store, Sound (small helper classes)
js/online/online.js online rooms (Supabase), host and guest logic
js/app/app.js       views, picker, profile, events
js/main.js          boot and service worker registration
```

## Load order
data files, then `js/lib/*`, then `online.js`, then `app.js`, then `main.js`.

## Classes
- `Util`: DOM and text helpers (`$`, `app`, `esc`, `shuffle`, `norm`).
- `Store`: localStorage wrapper. Key prefix `lo3ba_` (kept so saved profiles keep working).
- `Sound`: small WebAudio sound effects.

Online rooms run only on the authenticated Supabase room functions (`create_room`, `send_host`, `host_poll`, `client_poll`, `host_state`, `claim_host`, `host_close`, `leave_room`). There is no public-relay path: a room on a public topic could be read and written by anyone holding the code.

## Rules baked into the game
Points: easy 5, medium 10, hard 20. Classic: 1-6 categories, 10-30 questions. Eight online modes: classic, qr, rk, ld, cl, kd, ab, mia. Player caps: classic/ab 16 (20 crowd), others 8.

## Next
`app.js` and `online.js` are still closures. They will be split into classes (router, game engine, room client, views) with no behavior change.

## Question banks and media

- Banks live in `js/data/questions/qb*.js`; each pushes rows `[cat, difficulty, text, right, wrong1, wrong2, wrong3]` into `window.QX`. New batches are added as new files and wired in `index.html` and `sw.js` (bump `?v=` and the cache name). Old banks are never removed.
- Photo rows embed `§P:url|credit§`; portraits (text contains «صاحب») use a contain-fit box (`.pt`). Audio rows use short wav/mp3 clips.

## Online modes (js/online/online.js)

The host's phone is authoritative (state `H`) and broadcasts `pubState()` through Supabase; clients render `S`. Phases: lobby, q/wr/vt/rv (classic), plus per-mode phases for rk/ld/cl/kd/qr/mia/ab, fin. Lobby config (rt/rcs/kdh/lt/appr/qn/crowd) travels in pubState so chip changes re-render and guests stay in sync.
- Teams: `cfg.teams` (0, 2-4) and `p.tm`; `tmTotals` sums member scores. Default off.
- Imposter: the host picks theme, word and imposter from `js/data/imposter-words.js`, then sends the word privately to each non-imposter (`iw` messages, resent while discussing). Votes (`iv`) are tallied at reveal.
- Filter: `lgzBad` in `js/data/badwords.js` checks names (host replaces a bad name with "لاعب N") and bluff answers (rejected).
