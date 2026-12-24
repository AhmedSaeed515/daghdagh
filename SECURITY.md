# Security policy

دغدغ is a static web app. There is no server of ours in the request path, so the security
surface is small and it is worth being precise about where it actually is.

## Where the app runs

| Layer | What it is | Who secures it |
| --- | --- | --- |
| Front end | Plain HTML/CSS/JS, no build step, served by Cloudflare Pages (`daghdagh.pages.dev`) and GitHub Pages | This repo: no secrets in the code, escaping on every player-supplied string, security headers in `_headers` |
| Accounts | Firebase Authentication (Google sign-in and email/password) | Google. Passwords are hashed and stored by Firebase; this project never sees or stores them |
| Data | Supabase: `profiles`, `friendships`, `invites`, and the room tables behind `SECURITY DEFINER` functions | Supabase row level security (RLS) plus the room functions; the publishable key in the client is public by design |

The Firebase web config (`js/auth/auth.js`) and the Supabase publishable key
(`js/online/friends.js`) are public identifiers, not secrets: they identify the project and are
safe to ship in a browser. They are only harmless as long as the rules behind them hold, which is
why RLS and the Firebase authorized-domains list are part of this policy.

## Reporting a vulnerability

Please do not open a public issue for a security problem. Use GitHub's private reporting on this
repository: **Security → Report a vulnerability**. That opens a private thread with the maintainer.

Include what you did, what you expected, and what happened. A room code, a request and its
response, or a short screen recording is enough. You will get an answer as soon as the report is
read; there is no bounty programme and the game takes no money.

## Scope

In scope:

- Anything that lets one player read or change another player's account data (profile, friend
  code, friend list, invites).
- Anything that lets someone read or write a room they are not in, or learn the imposter's word.
- Script injection through a player name, a typed answer, a clue or a chat string.
- Secrets in the repository or its history.

Out of scope:

- Cheating inside a room you are already in (the host's phone is the authority; a player who can
  run developer tools can lie about their own answers). It is a party game, not a ranked one.
- Guessing a room code you were not given, unless it also exposes data of rooms you are not in.
- Reports that only work with a rooted device or a modified client.

## What this project will never ask for

No password, no one-time code, no card number, no API key, in a chat, an issue or a pull request.
If someone asks you for one while claiming to be the maintainer, it is not the maintainer.
