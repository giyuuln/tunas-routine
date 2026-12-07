# Android app: build an APK friends can install

This guide turns Tunas into a real Android app (an **APK** file) that you can send to friends on WhatsApp or Telegram. They tap it, install it, and Tunas appears in their app drawer like any other app. It's for the person who runs Tunas (the maintainer), not for players.

The APK is a **Trusted Web Activity (TWA)**: a thin Android shell that opens **https://tunas.amkaz.dev** full screen in Chrome, with no address bar. That means:

- **It updates itself.** Every change merged into `main` reaches APK users the same way it reaches everyone else. You only build a new APK if you change the app's name, icon, colours or package name.
- **Nothing about privacy changes.** It's the same web app with the same code and the same Content-Security-Policy. Data stays on the phone unless the player turns on Save online.
- **It shares Chrome's storage for tunas.amkaz.dev.** On a phone where Chrome runs the APK, the APK and Tunas in Chrome see the same progress.

Nothing in the app changes for this. The repo already has the one web file Android needs, [`.well-known/assetlinks.json`](../.well-known/assetlinks.json), with a placeholder you fill in at step 4.

**Time needed:** about 45 minutes the first time. **Cost:** free (Google Play later costs a one-time USD 25).

## What you'll end up with

| Thing | Where it lives | Secret? |
|---|---|---|
| `app-release-signed.apk` | Your computer, then shared with friends | No |
| `app-release-bundle.aab` | Your computer (only needed for Google Play) | No |
| Signing key (`android.keystore` or `signing.keystore`) | Your computer **and** a safe backup (see step 3) | **Yes. Never commit or share it** |
| Keystore and key passwords | Your password manager | **Yes** |
| SHA-256 fingerprint (`AB:CD:…`) | `.well-known/assetlinks.json` in the repo | No, it's public |
| Package name (`dev.amkaz.tunas`) | Inside the APK and in `assetlinks.json` | No |

> **Build the Android project outside this repo** (for example in a folder called `tunas-android` next to it). `.gitignore` blocks keystores, APKs and AABs as a safety net, but keeping them in a separate folder is safer still.

---

## 1. Pick the package name

The package name is the app's permanent ID on Android. Once friends install the APK, **it can never change** (a different name is a different app, and they'd have to start again).

This guide uses **`dev.amkaz.tunas`**, built from your domain backwards, which is the usual style. If you pick something else, use it everywhere below and change `package_name` in `.well-known/assetlinks.json` to match.

## 2. Build the APK

Pick **one** of the two ways. Bubblewrap keeps your signing key on your own computer. PWABuilder is easier (all in the browser) but makes the key on its website and hands it to you in a zip.

### Way A: Bubblewrap (on your computer)

You need [Node.js](https://nodejs.org) 14.15 or newer. Bubblewrap downloads the right Java (JDK 17) and Android tools for you the first time.

1. Install it:

   ```bash
   npm install -g @bubblewrap/cli
   ```

2. Make an empty folder **outside** the Tunas repo and go into it:

   ```bash
   mkdir tunas-android
   cd tunas-android
   ```

3. Start the project from the live app's manifest:

   ```bash
   bubblewrap init --manifest=https://tunas.amkaz.dev/manifest.webmanifest
   ```

   - When it asks to install the JDK and Android SDK, answer **Yes** and accept the Android licence.
   - **Domain:** `tunas.amkaz.dev`. **Start URL:** `/` (keep what it suggests).
   - **Application name:** `Tunas Routine`. **Short name:** `Tunas`.
   - **Application ID (package name):** `dev.amkaz.tunas`
   - **Display mode:** `standalone`. **Orientation:** `portrait`. Keep the suggested colours and icons (they come from the manifest).
   - **Signing key:** let it **create a new key**. Keep the default file `android.keystore` and alias `android`. Choose strong passwords and save both in your password manager right away. For the name fields you can type `Tunas Routine`.

4. Build it:

   ```bash
   bubblewrap build
   ```

   Type the two passwords when asked. You get `app-release-signed.apk` (to share) and `app-release-bundle.aab` (for Google Play later).

### Way B: PWABuilder (in the browser)

1. Open [pwabuilder.com](https://www.pwabuilder.com), type `https://tunas.amkaz.dev` and press **Start**.
2. Press **Package for stores**, then **Android** → **Generate package**.
3. Set **Package ID** to `dev.amkaz.tunas`, **App name** to `Tunas Routine`, **Launcher name** to `Tunas`. Keep **Signing key: New** (fill in your name fields). Leave the rest as suggested.
4. Download the zip. It has the APK, the AAB, the signing key (`signing.keystore`), `signing-key-info.txt` (the key's passwords) and a ready `assetlinks.json`.
5. Move the keystore's passwords from `signing-key-info.txt` into your password manager, then delete that text file.

## 3. Keep the signing key safe

Every future APK must be signed with **the same key**, or Android refuses to install it over the old one. If the key is lost, friends would have to uninstall and install a brand new app.

- Copy the keystore file to a safe place you'll still have in years (an encrypted USB stick, or your password manager if it holds files).
- **Never** commit it, email it, or put it in a public folder. `.gitignore` blocks `*.keystore`, `*.jks`, `*.apk`, `*.aab`, `signing-key-info.txt` and `twa-manifest.json` in case one lands in the repo folder by mistake.

## 4. Put the fingerprint in `assetlinks.json`

This is how Android checks that the APK really belongs to tunas.amkaz.dev. Without it the app still works, but shows a browser address bar at the top.

1. Get the key's **SHA-256 fingerprint** (a long line like `AB:CD:12:…`, 32 pairs). Any of these works:
   - **PWABuilder:** open the `assetlinks.json` from the zip and copy the text inside `sha256_cert_fingerprints`.
   - **Bubblewrap:** run `bubblewrap fingerprint generateAssetLinks` in the `tunas-android` folder and copy the fingerprint from the `assetlinks.json` it writes.
   - **Any APK:** `keytool -printcert -jarfile app-release-signed.apk | grep SHA256`. If `keytool` isn't found, it's in the `bin` folder of the JDK Bubblewrap installed (its path is `jdkPath` in `~/.bubblewrap/config.json`).
2. In this repo, open `.well-known/assetlinks.json` and replace `REPLACE_WITH_YOUR_SHA256_FINGERPRINT_SEE_DOCS_ANDROID_MD` with your fingerprint (keep the quotes). If your package name isn't `dev.amkaz.tunas`, change `package_name` too.
3. Commit it on a branch, open a pull request and merge it. Only the fingerprint goes in, never the keystore or passwords.
4. A minute after GitHub Pages deploys, check it:
   - Open https://tunas.amkaz.dev/.well-known/assetlinks.json. You should see your fingerprint, not the placeholder.
   - Open [Google's checker](https://digitalassetlinks.googleapis.com/v1/statements:list?source.web.site=https://tunas.amkaz.dev&relation=delegate_permission/common.handle_all_urls). It should list your package name and fingerprint. An empty `{}` means the file isn't live yet, or the JSON has a typo.

> **Why it must be tunas.amkaz.dev:** Android only looks for this file at the very top of a domain (`/.well-known/assetlinks.json`). On the old address that would be `giyuuln.github.io/.well-known/…`, which this repo can't serve. The custom domain serves this repo at its top, so the file works there. The empty `.nojekyll` file in the repo tells GitHub Pages to publish folders that start with a dot, like `.well-known`.

## 5. Try it on your own phone first

1. Send `app-release-signed.apk` to yourself (Telegram "Saved Messages", WhatsApp to yourself, Google Drive or a USB cable).
2. Tap it and install it (see step 6 if Android blocks it).
3. Open **Tunas**. Check that:
   - There is **no address bar** at the top. If there is, step 4 isn't live yet or the fingerprint doesn't match. Wait a few minutes, then close and reopen the app.
   - Your progress is there if you already used Tunas in Chrome on this phone.
   - **Settings → Save online** works with Google and with an email link, and you come back to Tunas signed in.
   - It opens with Wi-Fi and data turned off.

## 6. Share it with friends

Send them the APK file plus this short note (edit as you like):

> Tap the file and press **Install**. If your phone says it can't install apps from this source, tap **Settings**, turn on **Allow from this source**, then press back and **Install**. If Play Protect warns about an unknown app, tap **More details → Install anyway**. If you've used Tunas in Chrome before, your progress is already there.

Good to know:

- The "Allow from this source" switch is for the app they opened the file from (WhatsApp, Files, Chrome…). They can turn it off again after installing: **Settings → Apps → Special app access → Install unknown apps** (on Samsung: **Settings → Apps → ⋮ → Special access → Install unknown apps**).
- The APK uses Chrome to run Tunas. Nearly every Android phone has Chrome. If a phone doesn't, the app still opens, but in a simpler view.
- Friends who already installed Tunas from Chrome can keep both icons. Before removing one, tap **Download backup** (or turn on Save online) just to be safe.

### Google's new developer check

Google is rolling out **Android developer verification**: apps installed outside Google Play must come from a registered developer on certified Android phones. It started on 30 September 2026 in Indonesia, Singapore and Thailand, and Google says it goes worldwide, Malaysia included, in **2027**. Until then, nothing changes for friends in Malaysia.

To be ready before it reaches Malaysia, register the app in the **Android Developer Console** ([Google's guide](https://support.google.com/android-developer-console/answer/16561738)):

- A free **limited distribution account** is made for students, hobbyists and sharing with a small group: no fee, no government ID, any number of apps, but each app installs on **up to 20 phones**.
- A full **Android Developer Console** account (one-time USD 25) has no device limit.
- Either way you register the package name (`dev.amkaz.tunas`) with your signing key, so keep the key from step 3.

Players who want to install an unregistered app anyway will have an **advanced flow** in Android settings (developer mode, a restart, a one-day wait), but it's much easier for friends if the app is registered. Check Google's guide for the latest dates before sending the APK to a big group.

## 7. Building a new APK later

You **don't** need a new APK for normal updates: the app loads the live site, and **Settings → About → Check for updates** works in the APK too.

Build a new one only when you change the app name, icon, colours, shortcuts or splash screen in `manifest.webmanifest`:

- **Bubblewrap:** in `tunas-android`, run `bubblewrap update` (it raises the version number for you), then `bubblewrap build`.
- **PWABuilder:** generate again with the **same package ID**, choose **Signing key: Use mine**, upload your keystore, and raise the **version code** by 1.

Always use the same keystore. Friends install the new APK over the old one and keep everything.

## 8. Google Play later (optional)

When you want Tunas on Google Play:

1. Make a [Google Play Console](https://play.google.com/console) developer account (one-time USD 25). New personal accounts must run a **closed test with a group of testers for 14 days** before the app can go public, so line up a few friends.
2. Create the app with the same package name, `dev.amkaz.tunas`, and upload `app-release-bundle.aab` (the AAB, not the APK).
3. Google Play re-signs apps with its own key (**Play App Signing**). In Play Console, open **Test and release → App integrity → App signing** and copy the **App signing key certificate** SHA-256.
4. Add it to `.well-known/assetlinks.json` as a **second** line in `sha256_cert_fingerprints` (keep yours, so the shared APK keeps working):

   ```json
   "sha256_cert_fingerprints": [
     "AB:CD:…your key…",
     "12:34:…Google Play's key…"
   ]
   ```

5. Fill in the store listing. Use `https://tunas.amkaz.dev/privacy.html` as the privacy policy, and answer the **Data safety** form honestly: nothing is collected unless the player turns on Save online, which stores their account email and their backup in your Supabase project (see [online-save.md](online-save.md#what-will-be-stored-online)).

## Quick checklist

- [ ] Picked the package name (`dev.amkaz.tunas`)
- [ ] Built the APK with Bubblewrap or PWABuilder
- [ ] Keystore backed up, passwords in the password manager, nothing secret in the repo
- [ ] Fingerprint in `.well-known/assetlinks.json`, merged, and Google's checker lists it
- [ ] Installed on your own phone: no address bar, progress there, sign-in works, works offline
- [ ] Shared the APK and the install note with friends
- [ ] (Before 2027) Registered the app in the Android Developer Console
