# Online save: setup guide

This guide sets up the free Supabase project that **Save my progress online** will use. It's for the person who runs Tunas (the maintainer), not for players.

Online save is **optional for players**. Tunas always works fully without an account, never asks for one at first launch, and keeps everything on the phone unless the player turns Save online on. Sign-in is by **email link** or **Google** only, so there are no passwords to look after.

Nothing in the app changes until you finish step 7 (commit `cloud-config.js`). After that, the sign-in screen can be built on top of it.

**Time needed:** about 30 minutes. **Cost:** free.

## What you'll end up with

| Thing | Where it lives | Secret? |
|---|---|---|
| Project URL (`https://<project-ref>.supabase.co`) | `cloud-config.js` in the repo | No, it's public |
| Publishable key (`sb_publishable_…`) or legacy **anon** key | `cloud-config.js` in the repo | No, it's safe in the app (see [Keys: which are safe](#keys-which-are-safe)) |
| **Secret** key (`sb_secret_…`) or legacy **service_role** key | Only in the Supabase dashboard | **Yes. Never commit or share it** |
| Database password | Your password manager | **Yes** |
| Google OAuth **client secret** | Only in Supabase (Google provider settings) | **Yes** |

---

## 1. Create the Supabase project

1. Go to [supabase.com](https://supabase.com) and sign up (signing in with GitHub is easiest).
2. Press **New project**.
3. Fill in:
   - **Name:** `tunas-routine`
   - **Database password:** press **Generate a password** and save it in your password manager. The app never needs it, but you might one day.
   - **Region:** **Southeast Asia (Singapore)**, the closest to Malaysia.
   - **Plan:** Free.
4. Leave the Data API **on** (the default). Press **Create new project** and wait a minute or two.

Good to know about the free plan:

- A free project **pauses after about a week with no activity**. Once players are syncing it stays awake. If it does pause, open the project in the dashboard and press **Restore**; nothing is lost. Tunas keeps working offline while it's paused, because the phone is always the main copy.
- Each player's save is the same as **Download backup**, usually well under 1 MB, so the free database (500 MB) holds a lot of players.

## 2. Turn on email link sign-in

1. In the project, open **Authentication → Sign In / Providers** (on older dashboards: **Authentication → Providers**).
2. Check that **Email** is **enabled**. That's all an email link needs: Tunas will ask Supabase to send a one-tap sign-in link, and no password is ever set.
3. Leave **Confirm email** on.

The built-in email sender is only for testing: it sends **a few emails per hour**, and only to email addresses of people in your Supabase organization (you). So email links will work for you, but your friends won't get them. Google sign-in works for everyone without this. Before friends use email links, add your own email service (for example the free plan of Resend or Brevo) under **Authentication → Emails → SMTP Settings**.

## 3. Set the site address and allowed return addresses

After a player taps the email link or finishes Google sign-in, Supabase sends them back to Tunas. It only sends people to addresses on this list.

1. Open **Authentication → URL Configuration**.
2. **Site URL:** `https://tunas.amkaz.dev/`
3. Under **Redirect URLs**, press **Add URL** and add both:
   - `https://tunas.amkaz.dev/`
   - `https://giyuuln.github.io/tunas-routine/`
4. Optional, only if you test sign-in on your computer: also add `http://localhost:8000/`.
5. Press **Save**.

## 4. Turn on Google sign-in

This has two halves: make a sign-in "client" in Google Cloud, then paste its ID and secret into Supabase.

### 4a. Copy the callback URL from Supabase

1. In Supabase, open **Authentication → Sign In / Providers → Google**.
2. Copy the **Callback URL (for OAuth)**. It looks like `https://<project-ref>.supabase.co/auth/v1/callback`. Keep this tab open.

### 4b. Make the Google OAuth client

1. Go to [console.cloud.google.com](https://console.cloud.google.com) and sign in with your Google account.
2. At the top, open the project picker and press **New project**. Name it `Tunas Routine` and press **Create**. Make sure it's selected afterwards.
3. Open the menu **☰ → APIs & Services → OAuth consent screen**. (Google now calls this area **Google Auth Platform**.) Press **Get started** and fill in:
   - **App name:** `Tunas Routine`
   - **User support email:** your email
   - **Audience:** **External**
   - **Contact information:** your email
   - Agree to the policy and press **Create**.
4. Open **Branding** (in the left menu of Google Auth Platform):
   - **App logo:** leave it empty. Adding a logo makes Google review the app first.
   - **Application home page:** `https://tunas.amkaz.dev/`
   - **Application privacy policy link:** `https://tunas.amkaz.dev/privacy.html` (Google needs this before you can publish the app; merge the PR that adds `privacy.html` first so the page is live). Leave **Terms of Service** empty.
   - **Authorized domains:** add `<project-ref>.supabase.co` and `amkaz.dev`. Type the bare domain only: no `https://` at the front and no `/auth/v1/callback` at the end (for example `abcdefghijklmnop.supabase.co`), or Google says "Invalid domain". The full callback URL goes in step 5 instead.
   - Press **Save**.
5. Open **Clients → Create client**:
   - **Application type:** **Web application**
   - **Name:** `Tunas web`
   - **Authorized JavaScript origins:** add `https://tunas.amkaz.dev` and `https://giyuuln.github.io` (no slash at the end, no path). Add `http://localhost:8000` too if you added it in step 3.
   - **Authorized redirect URIs:** paste the **Callback URL** from step 4a.
   - Press **Create**.
6. Google shows the **Client ID** and **Client secret**. Copy both. The client secret is a secret: it only goes into Supabase in the next step, never into the repo or a chat.
7. Open **Audience** and press **Publish app**, then confirm, so the status says **In production**. While it says **Testing**, only Google accounts you add as test users can sign in. Tunas only asks Google for the player's name and email, so Google doesn't need to review the app.

### 4c. Paste them into Supabase

1. Back in Supabase (**Authentication → Sign In / Providers → Google**), switch **Enable Sign in with Google** on.
2. Paste the **Client ID** into **Client IDs** and the **Client secret** into **Client Secret (for OAuth)**.
3. Press **Save**.

## 5. Make the `saves` table

1. In Supabase, open **SQL Editor → New query**.
2. Open [`supabase/schema.sql`](../supabase/schema.sql) in this repo, copy all of it, and paste it in.
3. Press **Run**. You should see **Success. No rows returned**. Running it again later is safe.

What it makes:

- A table **`saves`** with one row per player: `user_id` (their account), `data` (the same backup **Download backup** makes) and `updated_at` (set by the server on every change). When an account is deleted, its row goes with it.
- **Row Level Security** with four rules, so a signed-in player can only read, add, change and delete **their own** row, and someone who isn't signed in can't touch the table at all.
- A size limit of about 5 MB per save, the most a phone can hold anyway.
- A function **`delete_my_account`** that the app's future **Delete my online data and account** button will call. It can only delete the account of the player who is signed in.

To check it worked: open **Table Editor → saves**. It should be empty and must **not** show a red **RLS disabled** / **Unrestricted** label. Then open **Advisors → Security Advisor** and press **Refresh**: nothing should be listed for `saves`.

## 6. Copy the project URL and public key

1. Press **Connect** at the top of the project page (or open **Project Settings → API Keys**).
2. Copy the **Project URL**, like `https://abcdefghijklmnop.supabase.co`.
3. Copy the **Publishable key** (starts with `sb_publishable_`). If your project only shows **Legacy API keys**, copy the **anon** `public` key instead (a long text starting with `eyJ`). Either works.
4. **Don't** copy the **Secret** key or the **service_role** key. Tunas never needs them.

## 7. Commit `cloud-config.js`

Make a file called `cloud-config.js` in the top folder of the repo (next to `app.js`) with your two values:

```js
/* Tunas online save: public settings. Safe to share.
   The key below only lets a signed-in player reach their own save (Row Level Security).
   NEVER put the service_role key or a secret key (sb_secret_...) in this file. */
window.TUNAS_CLOUD = {
  url: "https://YOUR-PROJECT-REF.supabase.co",
  key: "YOUR-PUBLISHABLE-OR-ANON-KEY"
};
```

The easy way on GitHub: open the repo, press **Add file → Create new file**, name it `cloud-config.js`, paste the code with your values, and press **Commit changes…**. Before you press it, read the key once more: it must start with `sb_publishable_` or be the **anon** key, never `sb_secret_` or the service_role key.

Once this file is on `main`, the next step (sign-in inside the app) can be built. Until the app code for it is merged, players see no difference.

---

## Keys: which are safe

- **Publishable / anon key: safe inside the app.** Every web app that uses Supabase ships this key to the browser; anyone can see it. On its own it can't read anything in Tunas, because Row Level Security only lets a signed-in player reach their own `saves` row.
- **Secret / service_role key: never share it.** It skips Row Level Security and can read, change or delete **every** player's data. Never put it in the repo, the app, a GitHub issue, a chat or a screenshot. Tunas will never ask for it.
- **If a secret key ever leaks:** open **Project Settings → API Keys** right away and delete or roll that key (for legacy keys, follow the dashboard's steps to rotate the JWT secret), then check **Authentication → Users** and the `saves` table.
- The **Google client secret** and the **database password** also stay private. They live only in Supabase and your password manager.

## What will be stored online

Only for players who turn on Save online:

- **In Supabase Auth:** their email address (and name and picture, if they sign in with Google), plus when they signed in.
- **In the `saves` table:** one copy of their backup, the same file **Download backup** makes: routine, ticks, XP, streak, finds and other rewards, workout logs, habit notes and money notes.
- **Where:** your Supabase project, in the region you picked (Singapore).

Players who never turn it on send nothing anywhere, just like today. Because you'll be holding other people's data, the in-app privacy text, README and CONTRIBUTING will be updated to say exactly this when Save online ships (Malaysia's PDPA expects people to be told what is kept and why). Players will be able to delete their online data and account from the app at any time.

## Quick checklist

- [ ] Supabase project made in Singapore, database password saved in a password manager
- [ ] Email provider on
- [ ] Site URL and both redirect URLs saved
- [ ] Google client made, app published to **In production**, ID and secret pasted into Supabase
- [ ] `supabase/schema.sql` run, `saves` shows RLS on
- [ ] `cloud-config.js` committed with the Project URL and the publishable (or anon) key, and **no** secret key
