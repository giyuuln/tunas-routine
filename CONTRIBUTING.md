# Contributing to Tunas Routine

Thanks for wanting to make Tunas better! Bug fixes, new templates, translations and small features are all welcome.

## How to suggest a change

1. **Fork** this repo and create a branch, e.g. `fix-history-calendar`.
2. Make your change and test it (see below).
3. Open a **pull request** that explains what you changed and why. Screenshots help for anything visual.
4. The maintainer reviews it. Nothing goes live until it's merged into `main`.

Found a bug or have an idea but don't want to code? Open an **issue** instead.

## Run it locally

There's no build step. From the repo folder:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`. Use your browser's phone view (about 400px wide) to check the layout.

## Rules that keep Tunas safe

Tunas promises users that **their data never leaves their phone**. Pull requests that break this promise will not be merged.

- **No network requests with user data.** No analytics, tracking, crash reporting, ads or `fetch()` calls to outside servers. The one approved exception is the opt-in rain check in `checkin.js`: it only runs on the user's tap, sends a location rounded to about 10 km to `api.open-meteo.com`, and saves nothing but the yes/no answer. The second is optional Save online in `cloud.js`: only after the player signs in (email link or Google), it talks to the project's Supabase URL from `cloud-config.js`. `connect-src` allows those two hosts and nothing else. It uploads only the player's own backup (the same shape as `backupData()`) to their own `saves` row, and only while they're signed in. Sign-in tokens and sync bookkeeping stay in their own keys (`tunas-cloud-session`, `tunas-cloud-sync`) and never go into backups. Any change that replaces a player's progress must call `keepSafetyCopy()` first (or go through `restoreBackupText`, which does).
- **No new third-party scripts or CDNs.** The app is plain HTML, CSS and JavaScript with no dependencies apart from the one below. The only outside resource is Google Fonts.
- **The one bundled library is pdf.js** (`vendor/pdfjs`, Mozilla, Apache 2.0), copied into the repo (no CDN) and loaded only when a player opens Money > Check a bank statement. It reads the PDF on the phone; nothing is uploaded and the file isn't kept. Update it by copying the legacy build files from the `pdfjs-dist` npm package and renaming `.mjs` to `.js`.
- **Don't loosen the Content-Security-Policy** in `index.html`. It's there so the browser blocks data from being sent anywhere, even if bad code slips in.
- **No accounts or sign-in** without a discussion in an issue first. Storing user data on a server brings legal duties under privacy laws such as Malaysia's PDPA.
- **No personal data in commits.** Never commit your own routine file (`*-routine.json`), backups (`tunas-backup-*.json`), names, emails, API keys or passwords. `.gitignore` blocks the common ones.

## Code guidelines

- **Keep both languages.** Any new text on screen goes in `i18n.js` under both `en` and `ms`. If you don't speak Bahasa Melayu, add the English text in both and say so in your pull request.
- **New templates** go in `templates.js` using `{ en, ms }` pairs.
- **Don't break saved data.** Users' routines and progress live in `localStorage` (`tunas-config`, `tunas-data-v1`). If you change their shape, make sure old data still loads.
- **Bump `VERSION` in `sw.js`** whenever you change app files, so installed phones get the update.
- **Check it on a phone-sized screen** in light and dark mode.
- **No emoji in the app.** Use the SVG icons in `I` (top of `app.js`) so pictures look the same on every phone and follow the theme colours. Need a new one? Add a small filled 24×24 path; Material Design Icons (Apache 2.0) match the style. Plain text symbols like ★ are fine.

## Pull request checklist

- [ ] Tested on a phone-sized screen
- [ ] New text added to both `en` and `ms` in `i18n.js`
- [ ] No outside network requests, trackers or new scripts
- [ ] No personal data, keys or backup files committed
- [ ] `VERSION` bumped in `sw.js`

By contributing, you agree your contribution is released under the [MIT License](LICENSE).
