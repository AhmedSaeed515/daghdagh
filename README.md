<p align="center"><img src="assets/logo-master.jpg" alt="Daghdagh logo" width="420"></p>

# دغدغ (Daghdagh)

Arabic-first (Egyptian dialect) party game for friends: «العب، اتحدّى، دغدغ». Eight online mini-games, one player per phone, rooms joined by code, link or QR. Shipped as an installable, offline-capable Progressive Web App. Single page, no build step, no backend of our own.

**Live app:** https://daghdagh.pages.dev/

## How it plays

One phone per player. The host creates a room on their phone and shares the code, the link or the QR; everyone else joins from their own phone. The host's phone runs the room, so the host keeps the tab open for the whole game. Every player needs a name and an avatar; a guest can play without an account, and an account only exists to keep the name, avatar and score history across devices.

The eight games, in the order they appear in the picker:

| Game | What it is |
| --- | --- |
| سباق إجابات | Four answers, 20 seconds, fastest correct answer scores most |
| قرّب | Guess the number; the closest guess wins the round |
| رتّب القايمة | Players take turns naming items; each item scores by its real rank in the list |
| كذّاب الزهر | Secret dice and rising bids; call the bluff to knock a die off |
| حروف الدول | Build a country name letter by letter, then name its capital; four hearts each |
| كولدر | One secret country, and every guess comes back as near or far |
| أتوبيس كومبليت | One letter, eight boxes, five rounds; first to shout stops everyone, host grades 5/10 |
| مين أنا | Guess the name from the one-word hints the other players give |

## Features

- 9,100+ questions across 51 categories, all in Egyptian Arabic, with a live count on the home screen
- Rooms by code, link or QR; host controls for starting, skipping and closing the room
- Optional accounts (email or Google) to carry your name, avatar and score history between devices; guest play needs nothing
- Player profile with a pixel avatar set; scores are kept per account, never shared without it
- Installable (Add to Home Screen) and offline after the first load
- Settings for sound, four themes (lime, cyber, blaze, light) and the animated background, saved on the device
- Arabic (Egyptian dialect), right-to-left layout, built for a 360px-wide phone and checked down to 320x568

## Look

Dark arcade look by default (ink `#0B1405`, greens `#8FD728`/`#C7F45B`/`#4A7C0E`, mint `#EAFED6`), with cyber, blaze and light themes. Type is Alexandria. Illustrated game emblems, mascot avatars, tickers, sparkles and a floating pill nav.

## Quick start

No dependencies. Serve the folder with any static server (the service worker needs `http://localhost` or HTTPS):

```bash
git clone https://github.com/AhmedSaeed515/daghdagh.git
cd daghdagh
python3 -m http.server 8080
# open http://localhost:8080
```

## Project structure

| Path | Purpose |
| --- | --- |
| `index.html` | The shell: loads the styles and scripts and mounts the app |
| `manifest.json` | PWA manifest (name, RTL, theme colour, icons) |
| `sw.js` | Service worker: precaches the shell, precaches the full shell and question banks for offline play; navigations are network-first so a deploy lands on the next load |
| `js/app/` | Views and the screen shell (home, profile, settings, game screens) |
| `js/online/` | Rooms, the host loop, and the eight mini-games |
| `js/auth/` | Optional accounts (email or Google) and the guest path |
| `js/data/` | Question banks (`questions/`), categories, countries, flags, avatars, word filters |
| `js/lib/` | Storage, sound and small utilities |
| `css/base.css`, `css/theme.css` | Base styles and the original theme tokens |
| `css/drb.css` | Current palette tokens (`--drb-*`) and the shell's component rules |
| `css/next.css` | The current mint-and-ink design, loaded last and layered over the shell |
| `css/art-shell.css`, `css/arcade.css`, `css/anim.css` | Shell geometry, the pixel background canvas and motion |
| `assets/` | Logo, icons and the mascot artwork |
| `docs/ARCHITECTURE.md` | How the app is built and how rooms work |
| `docs/DEPLOYMENT.md` | Hosting and release steps |

## Deployment

The app is hosted on Cloudflare Pages and deploys from the `main` branch of this repository. Every push to `main` updates the live site within a minute or two; the service worker is network-first for HTML, JS and CSS, so a returning player picks up the new build on their next load. See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).

## Documentation

- [Architecture](docs/ARCHITECTURE.md)
- [Deployment](docs/DEPLOYMENT.md)
