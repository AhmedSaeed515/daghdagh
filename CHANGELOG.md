# Changelog

All notable changes to this project are documented here. Format based on [Keep a Changelog](https://keepachangelog.com/).

## [3.3.41] - 2026-12-31

### Changed
- The art inside a game card grows with the card, as he asked after the grid went wide: the framed art panel is no longer a fixed `clamp(76px,26cqw,130px)` strip but takes every pixel of height the title and description above it leave, and the emblem is drawn to the panel's height instead of a fixed 66px. Nothing inside the panel is clipped and nothing is stretched: the panel is a flex box with the emblem at `height:min(100%,60cqw)` and `object-fit:contain`, and the panel keeps a 52px floor so a very short window cannot collapse it. At his window (measured at 2133x1200: cards 366.7x411.8) the panel goes from 84px to 284px tall and the emblem from 76px to 199px; at a literal 1280x720 window the card is only 190px tall, so the same rule gives 81px / 71px (it was 73px / 63px) - the card's own height is the only limit there.
- The two dashed rings behind the art keep their phone ratio to the emblem at every size (1.53x and 1.04x of it), so the bigger emblem can never swallow them: each ring takes the smaller of a fraction of the panel's height and the same fraction of its width, exactly the emblem's own rule. Centring moved to the `translate` property so the existing rotation keyframes still turn each ring around its own middle.
- The rings now read the same on all six cards. They were already animating on every card, but on the four dark cards they were drawn in lime at 55% / 34% opacity on a dark panel while the two lime cards showed them at full strength, so the motion only registered on the gold ones. The dark cards now draw their rings in their own accent at 1 / 0.8 opacity; the lime cards are unchanged.
- Every rule here lives inside `@media (min-width:701px)`: measured at 390 and 430, card, panel, emblem, ring, title and description boxes are identical to 3.3.40 and neither width scrolls.
- `css/daghdagh-ui.css` ?v=20 and service worker cache `dd-cache-v35`.

## [3.3.40] - 2026-12-31

### Changed
- The games grid («اختار لعبتك») uses a wide screen, as he asked on a laptop: six equal cards, three to a row and two even rows, filling the width and the height the screen has instead of four-plus-two small cards in the corner.
- Three columns from 701px up (`repeat(3,minmax(0,1fr))`), so six cards are always two full rows whatever the window width. The phone rule is untouched: every rule added is inside `@media (min-width:701px)`, and a phone renders exactly the grid it renders today (measured at 390 and 430: same card widths, heights, type sizes and art sizes as before, and neither scrolls).
- Each card is its own `container-type:inline-size` container and everything inside it is a fraction of the card's width, the same approach as the squad stage: title `clamp(18px,7.4cqw,30px)`, description `clamp(12px,4cqw,16px)`, the badge and player count `clamp(10.5px,3.2cqw,16px)`, the art panel `clamp(76px,26cqw,130px)` tall, its two radar rings `clamp(112px,40cqw,240px)` and `clamp(76px,27cqw,160px)`, and the emblem `clamp(66px,23cqw,124px)`. Nothing about the cards is redesigned: same markup, same badges, same player counts, same descriptions, same art, same pop-in animation and the same hover/press.
- On a landscape screen (`min-aspect-ratio:5/4`) `#screen-games` is a flex column at `height:100%` and the grid takes the leftover height with `grid-template-rows:repeat(2,minmax(190px,1fr))`, so the second row ends where the bottom bar starts instead of leaving a dead band under the cards. A portrait screen (a tablet held upright) keeps width-driven card heights, because filling a 1024px column with two rows would make the cards tall and thin.
- A short landscape window (`max-height:760px`) shrinks the same fractions one notch and keeps the art panel's floor, so the cards stay inside their row and nothing is clipped.
- `css/daghdagh-ui.css` ?v=19 and service worker cache `dd-cache-v34`.

## [3.3.39] - 2026-12-31

### Changed
- The «الشلّة جاهزة» squad stage scales with the screen, as he asked: on a laptop or a wide browser window it fills the width it is given, with the avatars, the speech bubbles, the «100% EGY» and «GG!» stickers, the sparkles, the checkered floor and the gaps all growing together, and on a phone it stays exactly the size it was.
- One unit, `--u`, drives every length inside the stage: `--u:440px` is the width the stage was drawn at and every value in the block is now a fraction of it (`66px` avatar = `calc(var(--u)*0.15)`), so nothing can stretch out of proportion. `.dd-squad-wrap` is a `container-type:inline-size` container and the stage sets `--u:clamp(440px,100cqw,1000px)`: below 440px of room the clamp holds the old size, so a phone is untouched, and above it the stage grows with the room up to 2.27× at 1000px. A browser without container queries keeps `--u:440px` and sees the old stage.
- The wrap's own top padding moved onto the stage as a margin, because the wrap is the container and cannot measure itself; the pill above the stage is spaced from the same `--u` and stays fully visible at every width.
- The stage's width cap (`max-width:440px`) is gone, so it spans the same column as the cards above it. Phone geometry is unchanged (measured: 390 and 430 give the same stage, avatar and bubble sizes as before, and neither scrolls); 768 gives 108px avatars in a 719px stage, 1280 and 1600 give 150px avatars in a ~1155px stage.
- `css/ref.css` ?v=67 and service worker cache `dd-cache-v33`.

## [3.3.38] - 2026-12-31

### Changed
- The move effects are his v4 file, landed exactly as he sent it. The `dd-moves` script at the end of `index.html` and one new rule in `css/themes.css` (`.fx-ready`) are copied byte for byte from `daghdagh-v4-ahmed.html`; nothing in the script was tidied or renamed.
- De-duplication is a `WeakMap` of each element's key plus the previous pass's keys instead of a `WeakSet`, so an effect can fire again when the same element's content changes rather than once ever: the question wipe replays when the question text changes mid-round, and the crown is prepended to the winner's emoji only when it is missing, animating only on a fresh result.
- A «جاهز!» stamp pops over a player's row when they appear in the lobby, and the «ريمونتادا!» lead is cleared when the room or the player list changes instead of carrying over.
- `css/themes.css` ?v=4 and service worker cache `dd-cache-v32` so installed clients pick up the new rule.

## [3.3.37] - 2026-12-31

### Removed
- Light mode is gone. The four themes stay (فريش بلاي default, نيون جيمر, ريترو بيكسل, أناقة داكنة) and each now has exactly one palette: the dark one. Deleted: the four `[data-mode="light"]` palette blocks and their picker previews in `css/themes.css`; the `data-mode` attribute itself (nothing sets it, nothing keys off it); `ddMode()`, the light/dark switch and the eight light/dark preview buttons in the picker (`js/app/app.js`); the boot script no longer reads or writes `dd_mode` and removes the old key; 137 light-only rules plus the light sections' comments in `css/daghdagh-ui.css` (the §7 light theme block, §8.7 light completeness, §9.4 light contrast, the pale-text fixes); the legacy `[data-theme="light"]` colour block, the `.theme-sw.sw-light` swatch, and the `:not([data-theme="light"])` guards, which were always true once no theme is named light; `color-scheme:light` on `html.art`.
- A player who had light mode stored lands on the dark version of his theme: old `dd_theme` keys (lime, daghdagh, cyber, blaze, light) still map to the four themes, and `dd_mode` is deleted on boot.
- The theme picker is four cards, one preview each, marked «مختار» on the active theme and «جرّب» on the others. The mode row is gone.
- `fresh-play`'s palette is now also the `:root` default, so an unknown or hand-set theme name still paints the green dark palette instead of a blank one.
- Service worker cache `dd-cache-v31`, and `?v=` bumps for `themes.css` (3), `daghdagh-ui.css` (14), `app.js` (203) and `art-shell.css` (68) so installed clients pick up the new build.

## [3.3.35] - 2026-12-29

### Changed
- The room lobby shows the same squad stage as the home screen: full height, the checkered floor, the «100% EGY» and «GG!» stickers, and one speech bubble at a time. The lobby drew its own smaller copy (`.dd-crew`), which is why it came out squeezed between two cards, clipped at the bottom, with no floor and a bubble stuck open. Both screens now render one builder (`ddSquadStage` in `js/app/app.js`), so the two cannot drift apart again; the old `.dd-crew` styles stay in `css/daghdagh-ui.css` untouched.
- The lobby's last card now clears the bottom ticker: with the taller stage the settings and start cards scroll fully clear of it instead of running under it.

## [3.3.36] - 2026-12-29

### Changed
- The tap burst and the win confetti take their colour from the theme accent instead of a fixed green. One helper (`ddFxPalette` in `js/app/app.js`) reads `--dd-accent`, `--dd-accent2`, `--dd-text` and `--dd-deep` from the live theme at tap time and caches them until the theme changes, so green gives green, blue gives blue, orange gives orange, and a theme added later needs no change here. The celebration burst in `js/data/qx.js` uses the same palette. Toast accents already used the theme variables; the arcade background keeps its own retro palette on purpose.


## [3.3.34] - 2026-12-29

### Fixed
- Creating a room left the screen on home and the room never opened: the lobby render threw `ReferenceError: lobbySig is not defined` on every pass, so the host's lobby never painted even though the room itself was created. `let lobbySig=''` went missing in 3.3.29 when the two removed games took their state block with them; it is back beside the other lobby state.

## [3.3.33] - 2026-12-29

### Fixed
- Kicking a player mid-game only repaired the turn index in رتّب القايمة. A kick in حروف الدول, كولدر or أتوبيس could leave the turn on the seat that no longer existed, skip the next player, or keep the kicked player's guess attached to whoever took his seat. One helper now repairs every per-seat index in those modes (turn, starter, picker, guesser, the by-index guesses and the last guess) and drops the kicked player's answers and clues. The host check is also "is this me" now instead of "is this seat 0", so a host who is not the first seat can still not be kicked.
- Leaving a room and opening another kept the previous room's per-mode scratch. أتوبيس inputs came back with the last room's answers because both rooms count rounds from 0, so the new-round guard never fired. The scratch (أتوبيس answers and hints) is cleared when a room is left.
- A host who closed his own room got the guest wording about himself: «صاحب الغرفة قفلها». He now gets «قفلت الغرفة» and a line saying the room is closed for everyone.
- `_headers` set Cache-Control only on /sw.js, so the versioned css/, js/ and assets/ files were revalidated on every load. They are now cached as immutable, since their ?v= changes with the file; pages and the shell stay no-cache.

## [3.3.32] - 2026-12-29

### Removed
- The old single-phone bluff mode is gone from `js/app/app.js`: `bluffRound`, `bluffPass`, `bluffWrite`, `bluffSend`, `bluffVotePass`, `bluffVote`, `bluffPick`, `bluffReveal`, the `bwrite` / `bsend` / `bvote` / `bnext` actions, the `data-bv` vote buttons and the Enter handler on the `#fake` input. It was unreachable: its only entry points were buttons that only the bluff screens themselves rendered, and nothing outside those functions called them. `scoreboard()` and `finish()` lost their `G.mode === 'bluff'` branches, and the auto-reload selector in `js/main.js` no longer looks for a `bnext` button.

## [3.3.31] - 2026-12-29

### Fixed
- A toast raised while a dialog was open stayed on screen after the dialog closed, so the message and the dialog could disagree about what had just happened. Opening a dialog now clears the toast stack (and its timers); the toast itself is unchanged otherwise - same place, same dismiss button, same Esc handling - and a toast raised after the dialog closes shows normally.

## [3.3.30] - 2026-12-29

### Fixed
- The bottom bar is two tabs again: الرئيسية and حسابي. الألعاب is in the bar only while a room exists - it appears when he creates one and is gone outside a room, which is the rule he set on Dec 19.
- The games grid no longer pops in and then snaps back. `.dd-pop` was `animation-fill-mode: backwards` while the resting card style is `opacity:0; transform:translateY(16px) scale(.96)`, so the moment the 0.45s pop-in ended every card dropped 16px and shrank 4%. The fill mode is `both` now and the resting transform is explicit, so the end of the animation is the state it keeps.
- The games screen paints sooner. The six cards' artwork was 268KB of base64 inside `js/ui/emblems.js` and about 200KB of card markup rebuilt on every visit: the emblems are real PNGs in `assets/emblems/` now (emblems.js 338KB -> 64KB), the grid markup is built once and warmed in an idle callback at boot, the card images are pre-decoded there, and the tap tone plays after the frame instead of inside it - the first gesture also builds the WebAudio context, which was the biggest JS cost on that tap.
- The question-bank loader yields between files (`requestIdleCallback`) instead of queueing 45 scripts back to back, so a tap during the first seconds is not stuck behind the whole queue.

## [3.3.29] - 2026-12-29

### Removed
- كذّاب الزهر (liar's dice) and مين أنا (who am I) are gone entirely, at his request («شيلهم خالص»). Six games remain: سباق إجابات، قرّب، رتّب القايمة، حروف الدول، كولدر، أتوبيس كومبليت.
- What went: both entries in `MODE_TILES`, `DD_META` and `DD_STICKER`; both tiles and their art in `js/app/app.js` and both entries in the «إزاي ألعب؟» list; both cards on `about.html`; the whole كذّاب block in `js/online/online.js` (dice, bids, challenges, the `ld`/`lr` phases, `ldView`, `mfLobby`, `LD`/`LDSEL`/`LDF`/`LDMAX`, and its lobby settings panel) and the whole مين أنا block (`mia*` functions, `MIA`, `miaView`, its messages); the `lb`/`lc`/`ldr`/`miac`/`miag`/`ld`/`mian` messages; the `ldt`/`lddice`/`ldjk`/`ldcnt`/`ldf`/`ldb`/`ldc`/`ldnx`/`mian` actions; the `ld`/`mia` branches in the join guard, the bot guards, the host tick, `pubState`, `switchMode`, `again`, the game picker order, the lobby subtitle, the start guard and the max-players clamps; `js/data/names.js`; the كذّاب shortcut in `manifest.json`; and both rows in `README.md`.
- Kept because it is shared: the CSS injector the dice view used also styles the حروف الدول and كولدر boards (`.ldcard`, `.ldlast`, `.ldpills`), so it stays as `boardCss()` with the dice-only rules dropped. The stylesheets in `css/` were not touched.

## [3.3.28] - 2026-12-28

### Added
- Two deep links, so the install shortcuts have somewhere to land: `/?new=1` opens straight into a new room, and `/?game=<key>` opens a new room already set to that game (`ld` كذّاب الزهر, `ab` أتوبيس كومبليت, and the rest of the keys in `MODE_TILES`). Both sit behind the normal boot: a plain visit, an unknown game key, or a device with no profile saved yet leaves the home screen exactly as it is, and the query is dropped from the URL once the room starts so a refresh does not open a second one.
- `manifest.json` now carries install shortcuts (غرفة جديدة, كذّاب الزهر, أتوبيس كومبليت) and a phone screenshot taken from the build itself, in the lime theme, at 1236x2745.

## [3.3.24] - 2026-12-28

### Added
- The host can hand the room to another player: «سلّم الغرفة» in the lobby settings lists the other players and gives the room to the one he picks. The code and everyone in it stay put; the new host gets the start button, the game picker and the settings, and the old host becomes a normal player. If the chosen player never picks it up, the room comes back to him after half a minute.

### Fixed
- The اتوبيس tile in «اختار لعبتك» said «حرف واحد و6 خانات» while the game has eight fields; it now says eight.
- مين أنا: a round had a 60-second clock but nothing closed it, so if the guesser never guessed the round stayed open for ever. When the minute runs out the round now reveals like a wrong guess - no points for the guesser, the name shown to everyone, and the host's «الدور الجاي» button.

## [3.3.23] - 2026-12-28

### Changed
- Changing the game inside a room no longer leaves it. «تغيير اللعبة» opens a picker over the lobby and switches the mode in place: same code, same players, same room, scores reset for the new game.
- The host role no longer moves on a brief absence. A room is taken over only after three minutes without the host (it was 15 seconds), so backgrounding the app for a moment no longer costs the host his room. A host who leaves on purpose frees the room at once so another player takes over immediately instead of waiting.
- A room remembers who created it. If the host role does move and the creator comes back, he gets a «رجّعلي الغرفة» button: it asks whoever holds the room to stand down for a few seconds and takes the host role back.

## [3.3.22] - 2026-12-28

### Changed
- اتوبيس كومبليت: the fields are now his eight, in this order — اسم ولد، اسم بنت، جماد، نبات، أكلة، حيوان، دولة، وظيفة. اسم splits into a boy's name and a girl's name, بلد becomes دولة, وظيفة is new, and نبات is always in, so the host's «نبات: مقفول» switch is gone.
- The eight fields fit one phone screen without scrolling: shorter answer rows and buttons. On the grading screen the answer list scrolls inside the card so the totals and «الجولة الجاية» stay on screen with eight groups.

## [3.3.21] - 2026-12-28

### Changed
- اتوبيس كومبليت: the host sets each answer's value himself while grading, 5 or 10, instead of the old rule that gave 10 to a unique answer and 5 to one two players shared. ✕ still scores nothing, an answer left unmarked still counts for nothing, and everyone who wrote the same answer gets the value he picked. Both phones' scoreboards follow the chosen values.

## [3.3.20] - 2026-12-28

### Fixed
- اتوبيس كومبليت: the phone keyboard no longer closes by itself while typing. The room heartbeat re-rendered the whole round every few seconds, which replaced the answer boxes under the player's finger; a box that already had text was not given focus back, so the keyboard dropped mid-word. The play card now stays in the DOM and only its clock and the «n/m كتبوا» count are updated in place, and any other re-render keeps focus on the field the player was in.

## [3.3.19] - 2026-12-28

### Fixed
- اتوبيس كومبليت: what a player types no longer reaches the other phones. The shared room state carried one `me` field holding the host's own answers, and every phone read it as its own, so the host's typing appeared on the opponent's screen mid-round (and the opponent's boxes were overwritten with it). Each phone now keeps its own answers locally, sends them to the host privately, and the room only sees them when the round stops for grading.

### Added
- اتوبيس كومبليت: a host control «وقّف واعرض الإجابات» stops the round without waiting for a player to press «اتوبيس!», so the host can grade the answers himself. The round header also shows how many players have written so far, without revealing what they wrote.

## [3.3.18] - 2026-12-24

### Security
- Rooms run only on the authenticated Supabase backend. The public-relay fallback (a room on a plain `ntfy` topic named after its code) is gone: anyone who knew or guessed a code could read the whole room state there, including the imposter's word, and could post into it. If a room cannot be created the player now gets the «الغرفة مش راضية تفتح» card instead of a room on a public topic. Codes that are not the current `4`-prefixed kind are refused with a plain message.
- Player text is escaped with the single quote as well (`Util.esc`), so a name or an answer can no longer break out of an attribute written with `'` in a future edit.
- Security headers for Cloudflare Pages in `_headers`: HSTS, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy` (popups allowed, so Firebase sign-in keeps working) and a CSP that pins `frame-ancestors`, `object-src`, `base-uri` and `form-action`. The service worker is served `no-cache`. GitHub Pages ignores the file; the two CSP `<meta>` tags stay for that copy, and `about.html` now carries the same one as the home page.
- `.gitignore` now refuses `.env` files, certificates and key stores, so a local secret cannot be committed by accident.
- Removed the `__FRDBG` hook that let any script on the page paint a fake friends list.

### Removed
- `preview-arcade.html` and `css/arcade-preview.css`: an old design preview nothing linked to.

## [3.3.17] - 2026-12-18

### Changed
- Preview theme (`?theme=drb`): the game tiles size to their content instead of a fixed height, so the name pill and the subtitle stay inside the tile at 320 as well as 360; the five tile glyphs are redrawn as one clear mark each (speech bubble, three bars, two dice, a single أ, a globe); the home puts the room-code entry in its own card with the join action in teal, and «اعمل غرفة» is the single black primary action; the greeting line under the headline has room to breathe.

## [3.3.16] - 2026-12-18

### Added
- A second visual theme, off by default: open the game with `?theme=drb` and it renders in the paper-and-yellow language from the reference Ahmed sent (cream ground with faint doodles, Alexandria headings, coloured game tiles, black pill actions, teal for continue). The live default is unchanged unless the parameter is there; nothing else loads the fonts or the stylesheet rules.
- Arabic type for that theme: Alexandria for headings and Rubik for text, both open-licensed from Google Fonts, since neither Unbounded nor Space Grotesk carries Arabic.

## [3.3.15] - 2026-12-18

### Fixed
- A room that cannot open now says so. If the relays that carry a room are rate-limited or unreachable, the player gets a card: «الغرفة مش راضية تفتح» with a plain line («خدمة الاتصال مشغولة دلوقتي. استنى دقيقة وجرّب تاني، والغرفة هتفتح عادي.») and two buttons, «جرّب تاني» and «رجوع», instead of a dead create button.
- A relay that answers 429, 403 or a 5xx, or times out, is put on hold for a minute and skipped when the next room is created, so a short throttle is not turned into a long one by re-probing it. Joining a room on a held relay now says the connection service is busy rather than making the player wait out the whole retry loop.

## [3.3.14] - 2026-12-18

### Removed
- المافيا is off the game grid and out of the flow. The tile is gone from «اختار لعبتك» (the grid now lists سباق إجابات, رتّب القايمة, كذّاب الزهر, حروف الدول and كولدر) and `createGame('mf')` sends you back to the grid instead of opening a mafia room, so no link, button or invite can land in one. The mode code, its lobby, its rounds and its settings are all still in `js/online/online.js`; `MF_OPEN` at the top of that file turns it back on.

## [3.3.13] - 2026-12-18

### Fixed
- كولدر: the hint countdown now runs on the game clock, not the round clock. It starts when the match starts, keeps counting across rounds, and does not reset when a new country begins; once it has elapsed the hint stays openable for whichever country is current. Measured on a two-player room: 4:59 at the first second of round 1, 4:09 fifty seconds in, 3:49 in round 2 after the round break. The 5/10/15 minute setting is unchanged.

## [3.3.12] - 2026-12-18

### Changed
- كولدر: the game picks the country now. The picker step is gone from the flow, the country is chosen on the host phone and never enters the shared state, and guesses are scored there, so no guessing phone ever holds the answer. Every player gets the same guess screen.
- كولدر: a far guess now carries a distance. «بعيد» and «بعيد خالص» print the kilometres alongside the word, rounded to the nearest 100; close and very close keep their word alone.
- كولدر: hints are locked when the round starts. The room setting «التلميح بيتفتح بعد» is 5, 10 or 15 minutes, and after it elapses any player can open the next hint, which then shows for everyone. The capital hint is gone; the first hint is now the country's position (hemisphere and latitude/longitude) instead of its capital.

## [3.3.11] - 2026-12-14

### Changed
- Every number the app renders is now in Latin digits, on every screen, as Ahmed asked. The two digit-mapping helpers (arNum in js/app/app.js and mfLobbyNum in js/online/online.js) now return the digit unchanged, and the literal Arabic-Indic digits in the UI strings were converted. Question and answer content was not touched, and the reveal sum keeps its word form for small counts.

### Verified
- A sweep of the whole source for U+0660-U+0669 outside the content folders returns three hits: two lines of CHANGELOG prose and one rank-list item title that is content. Nothing in the UI layer.

## [3.3.10] - 2026-12-14

### Fixed
- The flat in-round rules added in 3.3.9 were scoped to any board containing a player strip, which also matched the مافيا, حروف الدول and the other in-round screens. They are now scoped to the كذّاب الزهر board only, so those screens are back to their previous behaviour. Caught by checking a مافيا board after the push.

## [3.3.9] - 2026-12-14

### Changed
- كذّاب الزهر in-round is flat: no cards. One header line carries the round and whose turn it is; the bid is a single chip with the face, the count and the ceiling inside it behind a hairline divider; the player strip is names only; the bid is made with the ink pill flanked by two round buttons at the pill's own height; the secret hand renders at 54px a die and is the largest thing on the board. The reveal matches: a header line, eight rows on the paper with hairline dividers and the challenger's row tinted, a plain sum, a plain result line and one ink pill for the next round.
- A player at zero dice is marked on the strip with a struck-through name, a small cross and reduced opacity, since the counts that used to carry that state are gone from the strip.

### Verified
- Eight players: bid and reveal at 360 and 320 with five dice and with three; reveal board 399/399 at 320 with five dice and 423/423 with three; 360x520 board 399/399, page 447/447. Zero-dice state driven through the game's own dice count: the ceiling drops from 40 to 35 and the player's pill strikes through.

## [3.3.8] - 2026-12-14

### Added
- Search basics: canonical link, Open Graph and Twitter card tags in the head, a robots.txt that allows everything, and a sitemap.xml with the single URL. No analytics, no third-party scripts, no change to how the game behaves.

## [3.3.7] - 2026-12-14

### Added
- كذّاب الزهر has two room settings, in the same sheet as turn time. «زهر لكل لاعب» is three or five, default five. «الواحد جوكر» is on or off, default on, which is the rule the game already played.
- With the joker on, a one counts toward any bid face and face 1 is not offered, so there is no claim on ones. With it off, ones are an ordinary face: the picker gains a face-1 die, a bid on ones is legal, and a one counts only for ones.
- The challenge count and the reveal highlight read the same flag, so they cannot disagree. Verified with eight players: 3 dice + joker off gives a ceiling of ٢٤, a face-1 picker, a three-die hand and a ones bid accepted; 3 dice + joker on gives ٢٤, five faces and no face-1 picker; 5 dice + joker off gives ٤٠, six faces and a ones bid accepted.

### Fixed
- كذّاب الزهر reveal at 320x568 no longer runs past the screen: the card's bottom margin was the last four pixels, not the rows. All three sizes now report scroll equal to client.

## [3.3.6] - 2026-12-14

### Fixed
- كذّاب الزهر: the reveal strip now wraps exactly like the bid strip, so both screens of the same round show every player's name in full at the same width instead of clipping to «أ..». The reveal fits 360x640 and 360x520 exactly (scroll equals client); at 320x568 it is four pixels over and scrolls inside the board with the next-round button pinned.

## [3.3.5] - 2026-12-14

### Changed
- كذّاب الزهر now sits inside the art shell: the bid card and the reveal card are hairline paper cards at the 24px card radius with no hard shadow, the bid and reveal buttons are ink pills, the result box is a hairline panel that turns red only when the bid was wrong, and the player strip wraps to two rows so every name is readable while bidding. The dice themselves keep their pixel frames and pip layout.

### Fixed
- The reveal screen (eight players, five dice each) overflowed the frame at 360x640, 320x568 and 360x520. Rows, the sum line and the strip spacing now compact under 620px of height, and the next-round button stays pinned so it is reachable without scrolling. Measured scroll height equals client height on all three sizes.

## [3.3.4] - 2026-12-13

### Changed
- The حروف الدول letter grid now takes its columns, gap, margin and tile metrics from the art layer instead of the shared animation sheet, so a change there cannot move the board silently. Verified pixel-identical in the grid region before and after.

## [3.3.3] - 2026-12-13

### Fixed
- حروف الدول: the مش دولة button in its disabled state was showing as a grey bar because the new primary rule beat the disabled rule. It now uses the standard disabled treatment (paper fill, ink text, half opacity) and turns into the ink pill once a letter is typed.

## [3.3.2] - 2026-12-13

### Changed
- كولدر and حروف الدول: one card per board. The inner panel flattens into the board frame instead of drawing a second border inside it.
- The اختار button is a black pill like every other primary, not a square block.
- Hearts on the active red player pill are white instead of red-on-red, and the yellow arcade turn pulse is gone; the red fill carries the turn.

## [3.3.1] - 2026-12-13

### Changed
- كولدر and حروف الدول boards: the content card and the letter tiles lose their 2px frames and hard offset shadows for a hairline, a paper fill and the card radius the rest of the app uses.

## [3.3.0] - 2026-12-13

### Changed
- The avatar set is the 25 new characters (`m_` ids). The picker, the profile editor, the player pills and the Mafia portraits all draw from `DD_AV25_IDS` / `DD_AV25_BY_ID`, and the animation CSS is mounted once at boot. Each avatar on a screen gets its own timing, so sixteen of them are not in lockstep.
- Reduced motion freezes them: with `prefers-reduced-motion: reduce` no element inside an avatar animates.
- Mafia portraits match the art sheet: 35px avatar inside the 46x44 tile, 32px inside the 43x41 tile for nine or more seats. The old 86% shrink of the avatar is gone, since the new art fills its tile.
- A saved avatar id the build no longer knows falls back to a valid one at boot, as before. All 24 ids from the previous set map to 24 distinct new faces, so a returning player keeps a face of their own.

## [3.2.1] - 2026-12-13

### Changed
- رتّب القايمة board: the question strip and the slot cards lose the 2px frames and the hard offset shadows for a hairline and a paper fill, the slot numbers become ink badges, and the list reflows with its length: rows tighten from seven slots up, and from nine the slots go to three columns. Measured with a forced twelve-slot list and a two-line question, nothing clips at 360x640 or 320x568.
- The avatar wrapper's old purple-to-pink gradient is gone. It was showing as a magenta ring around the circular avatar art in every player pill, which broke the no-purple rule; the wrapper is ink now, like the portrait tiles.

## [3.2.0] - 2026-12-13

### Changed
- Category names no longer carry an emoji. Each category has a pixel SVG glyph drawn inline next to its label, so no handset font can turn it into a box: مصر، تاريخ، جغرافيا، علوم، تكنولوجيا، فن وأدب، ثقافة عامة. The label text is unchanged.
- Option keys are Latin pixel digits (1 2 3 4) instead of Arabic-Indic, matching the 1/10 counter beside them. Numbers sitting inside an Arabic sentence are untouched.
- The TV scoreboard score reads in ink at a legible size instead of the old 12px yellow.

### Fixed
- GitHub Pages mirror: added `.nojekyll` so the mirror serves the built files directly instead of running them through Jekyll.

## [3.1.9] - 2026-12-13

### Changed
- شاشة التلفزيون, in-round: the board a room reads together. The question is one card with one edge and no hard shadow (the doubled edge came from `.lg .q` at theme.css:356, not the box around it). Category, difficulty and question number are one quiet chip each, so nothing on the screen is louder than the question. Answer rows are paper cards, with the ink kept only for the number badge and the correct answer. The report line moved off the path between question and answers to the bottom of the screen. The question card takes the same 16px radius as the answer cards, so the screen is one shape. The score in each player pill was drawing in the old yellow at 12px, which read as a red dot from across a room; it is ink now and a size up.

## [3.1.8] - 2026-12-13

### Changed
- شاشة التلفزيون, lobby state: one rounded card instead of a framed box inside a framed box, the room code in pixel digits inside it, the QR sitting on the card with padding and no second frame, the screen name as an ink chip so the arcade layer never runs through it, and the joined player as a paper pill. The QR keeps no frame of its own and gives up size on short screens (184px under 640 tall, 160px under 560) so the player pill still fits above the fold.

## [3.1.7] - 2026-12-13

### Fixed
- The chosen avatar no longer scales out of its slot: the selected tile is marked with an inset outline and keeps the same box, so the row keeps its baseline and the last tile keeps its margin.
- The question-source line is split into two clauses so the English name and the licence each end their own sentence.

## [3.1.6] - 2026-12-13

### Changed
- حسابي: field labels use the app's label style, the four stat cells are paper cells with a hairline inside the results card, and the attribution line is muted. The avatar tiles themselves are untouched.

## [3.1.5] - 2026-12-13

### Fixed
- Tab screens no longer put content under the fixed bottom nav: the screen body keeps a nav-height bottom pad, and on short phones the profile and friends cards tighten so their last card ends above the nav instead of behind it (measured at 320: cards end at 455, nav starts at 482).

## [3.1.4] - 2026-12-13

### Changed
- صحابي uses the app's card language: the sections are cards with a hairline, friend rows are paper rows inside them, the icon is the red mark, and the duplicate title inside the panel is gone (the header already names the screen). On short phones the cards tighten so the screen still fits above the tab bar.

## [3.1.3] - 2026-12-13

### Changed
- رتّب القايمة and the dice board now use the same ink player pills as the other boards: ink fill, the player's colour as a bar on the inline-start edge, the active player in red, out players white and faded.

### Fixed
- Out players were drawn as ink text on an ink fill, which made them unreadable on the Mafia and dice boards.

## [3.1.2] - 2026-12-13

### Changed
- The same board treatment the Mafia round got now covers حروف الدول, كولدر, the كذّاب الزهر dice round and رتّب القايمة: one paper card per board, the player row as pills in a single row, and prompts that fit their pill at 360 and 320.
- The رتّب board uses a tighter card so a 15-item list still fits without scrolling at 360.

## [3.1.1] - 2026-12-13

### Fixed
- The Mafia in-round board now sits on one paper card, so the arcade layer no longer runs behind the player names or the prompts.
- The player row renders as pills again: the pills styles were only injected on the other boards, so Mafia showed loose names in a column.
- The prompt pill ("وقت الكلام", "صوّت: مين تخرّجه؟") is padded and wide enough for its text at 360 and 320.

## [3.1.0] - 2026-12-13

### Changed
- One visual language across the app: red, off-white and ink, one type family, 24px cards, full-width black pill buttons. Covers the welcome screen, home, game picker, settings, the classic round (question, reveal, final) and the Mafia and dice lobbies.
- The old arcade layer now sits behind that structure: pixel rockets, stars and the paper texture, with the rocket layer kept behind every control so nothing draws over a button.
- Lobby player counts read as Arabic numbers inside a sentence (١ من ٨) instead of the slash form; the category count follows the same rule.

## [3.0.0] - 2026-11-25

### Changed
- The game is now called Daghdagh (دغدغ). Earlier entries below use the names it had at the time (Logz+, ZAKA ARENA, BOOM, Falta).
- Repository renamed to `daghdagh`; the live site moved to https://ahmedsaeed515.github.io/daghdagh/.
- Retro paper-and-ink look with a red accent; new animated controller logo (a fist breaks a controller in two).
- Riddles mode removed.
- Question banks expanded (Egypt governorates, science, capitals, flags and more).

### Added
- Slogan: العب، اتحدّى، دغدغ.
- Join by invite link or QR code with a nickname only.
- Helpers in online classic games: 50/50, skip, double points.
- Host board: skip the current question, end the game, remove a player.

## [2.1.0] - 2026-11-25

### Changed
- Question count is a free choice from 10 to 30.
- Difficulty picker removed. Every game mixes easy, medium and hard questions at random.
- Points by difficulty: easy 5, medium 10, hard 20.
- Category picker starts empty with a select-all button. A game needs at least 6 categories.
- Flags category now covers 225 countries and territories, embedded so it works offline.
- Docs updated to the new name.

## [2.0.0] - 2026-11-25

### Changed
- Renamed the game to Falta (فلتة) with a new logo.
- New playful pop redesign.

### Added
- Picture categories: flags, landmark photos, date cards, emoji movies.

## [1.2.1] - 2026-11-25

### Changed
- Renamed the game to BOOM (بوم).
- New owl mascot logo and app icon.

## [1.2.0] - 2026-11-25

### Added
- Bottom tab bar with Home, Categories, Online and Profile sections.
- Category browser with live search, all/selected filters and per-category question counts.
- Game setup with steppers for players and rounds.
- Room settings for online hosts: rounds, max players (2-8), and join mode (anyone with the code or host approval with accept/reject).
- Profile screen: saved display name (used in online rooms), best score, games played, sound toggle.
- Join requests wait up to 60 seconds while a host reviews them.

### Changed
- New "midnight arcade" visual theme: deep violet surfaces, lime accents, row-style mode cards.
- Logo and app icon recolored to lime and violet.
- Service worker cache bumped to `logz-plus-v6`.

## [1.1.0] - 2026-11-25

### Changed
- Renamed the game from Logz+ to ZAKA ARENA (ذكاء أرينا).
- New dark neon gaming theme (`theme.css`) and new logo and app icon.
- Service worker cache bumped to `logz-plus-v5` and now caches the theme and logo.
- Added project documentation, MIT license, and contributing guide.

## [1.0.0] - 2026-11-25

### Added
- First public release as an installable PWA on GitHub Pages.
- 698 questions in 32 categories, 35 riddles.
- Classic, riddles and bluff modes; lifelines and timer.
- Online rooms for playing with friends from separate devices.
- Offline support through a service worker (`logz-plus-v2` cache).
- SVG app icon and web app manifest (RTL, Arabic).

