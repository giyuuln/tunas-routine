/* Tunas Routine — Save online (optional, off until the player signs in).
   - Settings > Save online lets the player sign in with an email link or with Google, through Supabase Auth's plain HTTP
     API (fetch only: no SDK, no CDN). Signed in, it shows the account email, when progress was last saved, Sign out and
     Delete my online data and account.
   - Sync is local-first: the phone is always the working copy. A few seconds after any save (and when the app goes to the
     background, comes back online or opens), the whole backup (backupData() plus a small meta: level and days) goes to the
     player's one row in the saves table (see supabase/schema.sql). Every upload is conditional on the row not having
     changed since this phone last saw it, so two phones can never silently overwrite each other.
   - Reading the row: no row yet -> upload this phone. Row unchanged since last sync -> upload if the phone changed.
     Row changed elsewhere: phone has no progress -> restore it; phone unchanged since last sync -> take the newer save;
     both changed (or first sign-in on a phone with progress) -> ask which to keep, showing dates, levels and days.
     Whatever is replaced is kept as a safety copy (see SAFE_KEY in app.js), so either answer can be undone.
   - Sync bookkeeping lives in SYNC_KEY (account id, the row's updated_at, a hash of what was last synced). Like the
     session, it never goes into backups. Offline, nothing is lost: the hash shows the phone changed, and it catches up.
   - One kind card on Today suggests Save online after 3 days with ticks; "No thanks" hides it for good (store.clNudgeOff).
   - The project URL and public key come from cloud-config.js (window.TUNAS_CLOUD). Without it, the row is hidden.
   - The sign-in session (tokens and email) is kept in its own key, CLOUD_KEY, on this phone only. It is never put in
     backups or shared, because a backup file can be handed around and the tokens would let someone into the account.
   - Both sign-in ways come back to this page with the session in the "#", which is read once here and removed at once.
   The only server this file talks to is the Supabase project in cloud-config.js (allowed by connect-src in index.html). */

const CLOUD_KEY = "tunas-cloud-session";
const CLOUD = (() => {
  const c = window.TUNAS_CLOUD || {}, url = String(c.url || "").replace(/\/+$/, ""), key = String(c.key || "");
  if (!/^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(url) || !key || /^sb_secret_/.test(key)) return null;
  return { url, key };
})();
const SYNC_KEY = "tunas-cloud-sync";
const CL_UI = { busy: false, sent: "", err: "", del: false }; // per-visit screen state, not saved
const CL_SYNC = { busy: false, again: false, timer: 0, choice: null, err: "", lastTry: 0 };

const cloudReady = () => !!CLOUD;
function clSession() { try { const s = JSON.parse(storeGet(CLOUD_KEY) || "null"); return s && s.rt && s.at ? s : null; } catch (e) { return null; } }
function clKeep(s) { try { if (s) localStorage.setItem(CLOUD_KEY, JSON.stringify(s)); else localStorage.removeItem(CLOUD_KEY); } catch (e) {} }
const clHome = () => location.origin + location.pathname; // must be one of the project's allowed redirect URLs
const clEmailOK = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) && v.length <= 254;
// The account's email and id straight from the access token (it's a JWT), so they show even offline.
function clClaims(at) {
  try { const p = at.split(".")[1]; return JSON.parse(unb64url(p)); } catch (e) { return {}; }
}
function clFromTokens(at, rt, expIn, expAt) {
  const c = clClaims(at), exp = +expAt || (c.exp ? +c.exp : Math.floor(Date.now() / 1000) + (+expIn || 3600));
  return { at, rt, exp, email: String(c.email || ""), uid: String(c.sub || "") };
}

async function clFetch(path, opt) {
  const o = opt || {}, h = { apikey: CLOUD.key, "Content-Type": "application/json" };
  if (o.token) h.Authorization = "Bearer " + o.token;
  if (o.prefer) h.Prefer = o.prefer;
  return fetch(CLOUD.url + path, { method: o.method || "GET", headers: h, body: o.body ? JSON.stringify(o.body) : undefined,
    cache: "no-store", credentials: "omit", referrerPolicy: "no-referrer" });
}
// A fresh access token, swapping the refresh token when the old one is (nearly) expired. null = signed out or offline.
async function clToken() {
  const s = clSession(); if (!s) return null;
  if (s.exp - 60 > Date.now() / 1000) return s.at;
  const res = await clFetch("/auth/v1/token?grant_type=refresh_token", { method: "POST", body: { refresh_token: s.rt } });
  if (res.status === 400 || res.status === 401) { clKeep(null); return null; } // the account was signed out elsewhere or deleted
  if (!res.ok) throw new Error("refresh " + res.status);
  const j = await res.json(), n = clFromTokens(j.access_token, j.refresh_token, j.expires_in, j.expires_at);
  clKeep({ ...n, email: n.email || s.email }); return n.at;
}

/* ---- Coming back from a sign-in link or Google ---- */
function clReturn() {
  const h = location.hash || "", q = location.search || "";
  if (!/(^#|&)(access_token|error)=/.test(h) && !/[?&]error_description=/.test(q)) return;
  const p = new URLSearchParams(h.slice(1)), qp = new URLSearchParams(q.slice(1));
  history.replaceState(null, "", location.pathname); // the tokens never stay in the address bar or history
  if (!CLOUD) return;
  const err = p.get("error") || qp.get("error"), code = p.get("error_code") || qp.get("error_code") || "";
  if (err) { logError("cloud:return", (code || err) + " " + (p.get("error_description") || qp.get("error_description") || ""));
    return setTimeout(() => toast(T(/expired|invalid|otp/i.test(code + err) ? "clLinkOld" : "clFail"), "x", 6500), 600); }
  const at = p.get("access_token"), rt = p.get("refresh_token");
  if (!at || !rt) return;
  const s = clFromTokens(at, rt, p.get("expires_in"), p.get("expires_at"));
  clKeep(s); CL_UI.sent = ""; CL_UI.err = "";
  setTimeout(() => { toast(T("clSignedIn", esc(s.email || T("clYourAccount"))), "check", 5000); sfx("ding"); clSync("signin"); }, 600);
  // Check the session with the server once (and pick up the email if the token didn't carry it).
  clToken().then(tok => tok && clFetch("/auth/v1/user", { token: tok })).then(r => r && r.ok ? r.json() : null).then(u => {
    const cur = clSession(); if (u && u.email && cur && cur.email !== u.email) { clKeep({ ...cur, email: u.email }); if (sheetId === "settings") renderSheet(true); }
  }).catch(e => logError("cloud:user", e));
}
clReturn();
window.addEventListener("hashchange", clReturn); // a link opened while Tunas is already open in this tab

/* ---- Actions ---- */
function clErr(res) {
  if (!navigator.onLine) return "clOffline";
  if (!res) return "clFail";
  if (res.status === 429) return "clTooMany";
  if (res.status === 400 || res.status === 422) return "clBadEmail";
  return "clFail";
}
async function clSendLink() {
  const box = $("clEmail"), email = (box && box.value || "").trim().toLowerCase();
  if (!clEmailOK(email)) { CL_UI.err = "clBadEmail"; renderSheet(true); const b = $("clEmail"); if (b) { b.value = email; b.focus(); } return; }
  if (CL_UI.busy) return;
  CL_UI.busy = true; CL_UI.err = ""; renderSheet(true);
  let res = null;
  try { res = await clFetch("/auth/v1/otp?redirect_to=" + encodeURIComponent(clHome()), { method: "POST", body: { email, create_user: true } }); }
  catch (e) { logError("cloud:otp", e); }
  CL_UI.busy = false;
  if (res && res.ok) { CL_UI.sent = email; sfx("ding"); }
  else { CL_UI.err = clErr(res); if (res) logError("cloud:otp", "status " + res.status); }
  renderSheet(true);
  if (!CL_UI.sent) { const b = $("clEmail"); if (b) b.value = email; }
}
function clGoogle() {
  if (!navigator.onLine) { CL_UI.err = "clOffline"; return renderSheet(true); }
  CL_UI.busy = true; renderSheet(true);
  location.assign(`${CLOUD.url}/auth/v1/authorize?provider=google&redirect_to=${encodeURIComponent(clHome())}`);
}
async function clSignOut() {
  const s = clSession(); clKeep(null); clForget(); CL_UI.sent = ""; CL_UI.err = "";
  toast(T("clSignedOut"), "check"); renderSheet(true);
  // Also end the session on the server. If that fails (offline), the phone has forgotten it anyway.
  if (s) { try { const tok = s.exp - 60 > Date.now() / 1000 ? s.at : null; if (tok) await clFetch("/auth/v1/logout?scope=local", { method: "POST", token: tok }); } catch (e) {} }
}

/* ---- Sync ---- */
function clState() { try { return JSON.parse(storeGet(SYNC_KEY) || "null") || {}; } catch (e) { return {}; } }
function clSetState(st) { try { localStorage.setItem(SYNC_KEY, JSON.stringify(st)); } catch (e) {} }
function clForget() { try { localStorage.removeItem(SYNC_KEY); } catch (e) {} clearTimeout(CL_SYNC.timer); CL_SYNC.timer = 0; CL_SYNC.choice = null; CL_SYNC.err = ""; CL_UI.del = false; }
// A short fingerprint of everything a backup holds, to tell whether the phone changed since the last sync.
function clFp(v) { const t = JSON.stringify(v); let h = 5381; for (let i = 0; i < t.length; i++) h = (h * 33 + t.charCodeAt(i)) | 0; return (h >>> 0).toString(36) + ":" + t.length; }
const clHash = () => clFp([store, RAW_IS_DEFAULT ? null : RAW]); // anything at all changed: worth uploading
// Real progress only (ticks, counts, workout logs, the routine). Opening the app also touches small bookkeeping (badges
// seen, snoozes), which must not turn "take the newer save from your other phone" into a "which one?" question.
const clPHash = () => clFp([store.days, store.counts, store.logs, RAW_IS_DEFAULT ? null : RAW]);
const clDays = st => Object.values((st && st.days) || {}).filter(d => d && Object.keys(d).length).length;
function clLocal() { const S = lastS || computeAll(); return { ...backupData(), meta: { level: S.L.n, days: clDays(store) } }; }
const clUrlRow = uid => `/rest/v1/saves?user_id=eq.${encodeURIComponent(uid)}`;
let clDropTold = false;
function clDropped() { // the server no longer knows this session (signed out elsewhere, or the account was deleted)
  clKeep(null); clForget(); if (!clDropTold) { clDropTold = true; toast(T("clDropped"), "x", 6500); } clUI(); }
function clUI() { if (sheetId === "settings") renderSheet(true); renderNudge(); }

async function clSync(why) {
  if (!CLOUD || !clSession() || CL_SYNC.choice) return;
  if (CL_SYNC.busy) { CL_SYNC.again = true; return; }
  clearTimeout(CL_SYNC.timer); CL_SYNC.timer = 0; // no save waiting any more: this sync covers it
  if (!navigator.onLine) { CL_SYNC.err = "clSyncOffline"; return clUI(); }
  CL_SYNC.busy = true; CL_SYNC.lastTry = Date.now(); clUI();
  try {
    const tok = await clToken(); if (!tok) return clDropped();
    const sess = clSession(), uid = (sess && sess.uid) || clClaims(tok).sub;
    const res = await clFetch(clUrlRow(uid) + "&select=data,updated_at", { token: tok });
    if (res.status === 401) return clDropped();
    if (!res.ok) throw new Error("read " + res.status);
    const row = (await res.json())[0] || null;
    let st = clState(); if (st.uid !== uid) st = { uid };
    const hash = clHash(), changed = st.hash !== hash, progressed = st.phash !== clPHash();
    if (!row) { if (clDays(store)) await clPush(tok, uid, null); else clSetState({ uid, last: null, hash, phash: clPHash() }); }
    else if (st.last && st.last === row.updated_at) { if (changed) await clPush(tok, uid, row.updated_at); }
    else if (!clDays(store)) clTake(row, uid, "clRestoredNew");
    else if (st.last && st.last !== "?" && !progressed) clTake(row, uid, "clPulled");
    else { CL_SYNC.choice = row; sfx("ding");
      if (why === "signin") { openSheet("settings"); openSub("cloud"); }
      else if (!(sheetId === "settings" && subPane === "cloud")) toast(T("clTwoToast"), "cloud", 9000, { label: T("clChoose"), fn: () => { openSheet("settings"); openSub("cloud"); } }); }
    CL_SYNC.err = "";
  } catch (e) { CL_SYNC.err = navigator.onLine ? "clSyncFail" : "clSyncOffline"; logError("cloud:sync", e); }
  finally { CL_SYNC.busy = false; clUI(); if (CL_SYNC.again) { CL_SYNC.again = false; clSoon(1500); } }
}
// Upload this phone's progress. last = the row's updated_at this phone knows (null = no row yet). If the row changed in
// the meantime the upload matches nothing, and the next sync asks which to keep instead of overwriting.
async function clPush(tok, uid, last) {
  const hash = clHash(), phash = clPHash(), data = clLocal();
  const res = last == null
    ? await clFetch("/rest/v1/saves", { method: "POST", token: tok, prefer: "return=representation", body: { user_id: uid, data } })
    : await clFetch(clUrlRow(uid) + "&updated_at=eq." + encodeURIComponent(last), { method: "PATCH", token: tok, prefer: "return=representation", body: { data } });
  if (res.status === 409) { clSetState({ uid, last: "?", hash: "?", phash: "?" }); CL_SYNC.again = true; return; } // a row appeared meanwhile
  if (res.status === 401) return clDropped();
  if (!res.ok) throw new Error("save " + res.status);
  const rows = await res.json();
  if (!rows.length) { clSetState({ uid, last: "?", hash: "?", phash: "?" }); CL_SYNC.again = true; return; }
  clSetState({ uid, last: rows[0].updated_at, hash, phash });
}
// Put an online save on this phone. restoreBackupText keeps what it replaces as the safety copy first.
function clTake(row, uid, msg) {
  CL_SYNC.choice = null;
  if (restoreBackupText(JSON.stringify(row.data), { why: "cloud", toast: msg })) clSetState({ uid, last: row.updated_at, hash: clHash(), phash: clPHash() });
}
// CL_SYNC.timer is set only while a save is waiting, so going to the background syncs only when there is something to send.
function clSoon(ms) { clearTimeout(CL_SYNC.timer); CL_SYNC.timer = setTimeout(() => { CL_SYNC.timer = 0; clSync("auto"); }, ms); }
// Called by save() and saveRoutine() in app.js.
function clOnSaved() { if (CLOUD && clSession() && !CL_SYNC.choice) clSoon(4000); }
async function clKeepPhone() {
  const row = CL_SYNC.choice; if (!row) return;
  // Keep the online save on this phone as the safety copy before it's replaced online.
  const m = (row.data && row.data.meta) || {};
  try { localStorage.setItem(SAFE_KEY, JSON.stringify({ savedAt: new Date().toISOString(), why: "cloud", level: +m.level || 1, days: +m.days || clDays(row.data && row.data.data), backup: row.data })); } catch (e) { logError("cloud:keep", e); }
  CL_SYNC.choice = null; CL_SYNC.busy = true; clUI();
  try { const tok = await clToken(); if (!tok) return clDropped(); const sess = clSession(), uid = (sess && sess.uid) || clClaims(tok).sub;
    await clPush(tok, uid, row.updated_at); toast(T("clKeptPhone"), "check", 6500); sfx("ding"); }
  catch (e) { CL_SYNC.err = "clSyncFail"; logError("cloud:keep", e); }
  finally { CL_SYNC.busy = false; clUI(); if (CL_SYNC.again) { CL_SYNC.again = false; clSoon(1500); } }
}
function clUseOnline() { const row = CL_SYNC.choice; if (!row) return; const sess = clSession(); clTake(row, (sess && sess.uid) || "", "clUsedOnline"); clUI(); }
async function clDelete() {
  CL_UI.busy = true; clUI();
  let ok = false;
  try { const tok = await clToken(); if (!tok) return clDropped();
    const res = await clFetch("/rest/v1/rpc/delete_my_account", { method: "POST", token: tok, body: {} }); ok = res.ok;
    if (!ok) logError("cloud:delete", "status " + res.status); }
  catch (e) { logError("cloud:delete", e); }
  finally { CL_UI.busy = false; }
  if (!ok) { toast(T(navigator.onLine ? "clDelFail" : "clOffline"), "x", 6500); return clUI(); }
  clKeep(null); clForget(); toast(T("clDeleted"), "check", 6500); clUI();
}
// Keep up: on open, when the app goes to the background (save now), when it's back online, and when it comes back to the
// front after a while (another phone may have saved).
if (CLOUD) {
  if (clSession()) setTimeout(() => clSync("open"), 1500);
  document.addEventListener("visibilitychange", () => {
    if (!clSession() || CL_SYNC.choice) return;
    if (document.hidden) { if (CL_SYNC.timer || clState().hash !== clHash()) clSync("hide"); }
    else if (Date.now() - CL_SYNC.lastTry > 300000) clSync("show");
  });
  window.addEventListener("online", () => { if (clSession()) clSync("online"); });
}

/* ---- Gentle nudge (Today) ---- */
function cloudNudgeHTML() {
  if (!CLOUD || clSession() || store.clNudgeOff || clDays(store) < 3) return "";
  return `<div class="nd-top"><div class="nd-ico">${I.cloud}</div><div><b id="nudgeT">${T("clNudgeTitle")}</b><span>${T("clNudgeSub")}</span></div></div>
    <div class="row"><button class="btn small" type="button" data-cl="nudgeGo">${T("clNudgeGo")}</button><button class="btn ghost small" type="button" data-cl="nudgeNo">${T("clNudgeNo")}</button></div>`;
}
$("nudge").addEventListener("click", e => {
  const b = e.target.closest("[data-cl]"); if (!b) return; audio();
  if (b.dataset.cl === "nudgeGo") { openSheet("settings"); return openSub("cloud"); }
  if (b.dataset.cl === "nudgeNo") { store.clNudgeOff = 1; save(); sfx("undo"); renderNudge(); }
});

/* ---- Settings page ---- */
function cloudRowText() { const s = clSession(); return s ? T("clRowOn", esc(s.email || T("clYourAccount"))) : T("clRowOff"); }
const cloudRowTag = () => CL_SYNC.choice ? T("clChoose") : "";
const clWhen = t => { const d = new Date(t); return isNaN(d) ? "" : d.toLocaleString(locale(), { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" }); };
function clStatus() {
  const st = clState();
  if (CL_SYNC.busy) return `<p class="cl-stat busy">${T("clSaving")}</p>`;
  if (CL_SYNC.err) return `<p class="cl-stat warn">${T(CL_SYNC.err)}</p>`;
  if (st.last && st.last !== "?") return `<p class="cl-stat ok">${I.check}${T(st.hash === clHash() ? "clSavedAt" : "clSavedSoon", esc(clWhen(st.last)))}</p>`;
  return `<p class="cl-stat">${T("clNotYet")}</p>`;
}
function clChoiceHTML(row) {
  const m = (row.data && row.data.meta) || {}, S = lastS || computeAll(), keys = Object.keys(store.days).sort(), last = keys[keys.length - 1];
  const phoneWhen = last ? keyToDate(last).toLocaleDateString(locale(), { day: "numeric", month: "short", year: "numeric" }) : "";
  const opt = (act, title, lv, days, when) => `<button class="cl-opt" type="button" data-cl="${act}"><b>${title}</b><span>${T("clMeta", lv, days)}</span><span>${when}</span></button>`;
  return `<div class="set-group cl-box cl-choice" role="group" aria-labelledby="clTwoT"><h3 id="clTwoT">${T("clTwoTitle")}</h3><p>${T("clTwoHelp")}</p>
    ${opt("keepPhone", T("clThisPhone"), S.L.n, clDays(store), phoneWhen ? T("clPhoneWhen", esc(phoneWhen)) : "")}
    ${opt("useOnline", T("clOnlineSave"), +m.level || "?", m.days != null ? +m.days : clDays(row.data && row.data.data), T("clOnlineWhen", esc(clWhen(row.updated_at))))}
    <p class="cl-note">${T("clTwoSafe")}</p></div>`;
}
function cloudSettingsHTML() {
  if (!CLOUD) return `<div class="set-group"><p>${T("clNotSet")}</p></div>`;
  const s = clSession(), privacy = `<p class="cl-note">${T("clPrivacy")} <a href="privacy.html" target="_blank" rel="noopener">${T("clPrivacyLink")}</a></p>`;
  const art = `<div class="cl-art" aria-hidden="true"><svg viewBox="0 0 96 64"><path d="M26 54a16 16 0 0 1-2-31.9A22 22 0 0 1 66 16a17 17 0 0 1 4 38z" fill="var(--soft)" stroke="var(--line)" stroke-width="3"/>
    <path d="M48 44V28m-8 8 8-8 8 8" fill="none" stroke="var(--green)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg></div>`;
  if (s) return (CL_SYNC.choice ? clChoiceHTML(CL_SYNC.choice) : "") + `<div class="set-group cl-box">${art}<p class="cl-label">${T("clAccount")}</p><p class="cl-email">${esc(s.email || T("clYourAccount"))}</p>
      ${CL_SYNC.choice ? "" : clStatus()}
      <div class="row">${CL_SYNC.choice ? "" : `<button class="btn small" type="button" data-cl="now"${CL_SYNC.busy ? " disabled" : ""}>${T("clSaveNow")}</button>`}<button class="btn ghost small" type="button" data-cl="out">${T("clSignOut")}</button></div></div>
    <div class="set-group cl-danger"><h3>${T("clDelTitle")}</h3><p>${T("clDelHelp")}</p>
      ${CL_UI.del ? `<div class="confirm" role="group"><span>${T("clDelQ")}</span><button class="btn small danger" type="button" data-cl="delYes"${CL_UI.busy ? " disabled" : ""}>${T("clDelBtn")}</button><button class="btn ghost small" type="button" data-cl="delNo">${T("keep")}</button></div>`
        : `<div class="row"><button class="btn ghost small danger-ghost" type="button" data-cl="del">${T("clDelTitle")}</button></div>`}</div>${privacy}`;
  if (CL_UI.sent) return `<div class="set-group cl-box">${art}<h3>${T("clSentTitle")}</h3><p>${T("clSent", esc(CL_UI.sent))}</p>
      <p class="cl-note">${T("clSentHelp")}</p>
      <div class="row"><button class="btn ghost small" type="button" data-cl="again">${T("clAgain")}</button></div></div>${privacy}`;
  const dis = CL_UI.busy ? " disabled" : "";
  return `<div class="set-group cl-box">${art}<p>${T("clHelp")}</p>
      <button class="btn cl-google" type="button" data-cl="google"${dis}>${GOOGLE_G}${T("clGoogle")}</button>
      <p class="cl-or"><span>${T("clOr")}</span></p>
      <label class="cl-label" for="clEmail">${T("clEmailLabel")}</label>
      <input class="field" id="clEmail" type="email" inputmode="email" autocomplete="email" autocapitalize="off" spellcheck="false" maxlength="254" placeholder="${T("clEmailPh")}"${CL_UI.err === "clBadEmail" ? ' aria-invalid="true" aria-describedby="clErr"' : ""}>
      ${CL_UI.err ? `<p class="cl-err" id="clErr" role="alert">${T(CL_UI.err)}</p>` : ""}
      <button class="btn" type="button" data-cl="send"${dis}>${CL_UI.busy ? T("clBusy") : T("clSendLink")}</button>
      <p class="cl-note">${T("clOptional")}</p></div>${privacy}`;
}
const GOOGLE_G = `<svg class="cl-g" viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M22.5 12.3c0-.8-.1-1.5-.2-2.2H12v4.2h5.9a5 5 0 0 1-2.2 3.3v2.7h3.5c2.1-1.9 3.3-4.7 3.3-8z"/><path fill="#34A853" d="M12 23c3 0 5.5-1 7.2-2.7l-3.5-2.7c-1 .7-2.2 1-3.7 1-2.9 0-5.3-1.9-6.2-4.5H2.2v2.8A11 11 0 0 0 12 23z"/><path fill="#FBBC05" d="M5.8 14.1a6.6 6.6 0 0 1 0-4.2V7.1H2.2a11 11 0 0 0 0 9.8z"/><path fill="#EA4335" d="M12 5.4c1.6 0 3.1.6 4.2 1.6l3.1-3.1A11 11 0 0 0 2.2 7.1l3.6 2.8C6.7 7.3 9.1 5.4 12 5.4z"/></svg>`;

$("shBody").addEventListener("click", e => {
  const b = e.target.closest("[data-cl]"); if (!b || b.disabled) return;
  audio(); const a = b.dataset.cl;
  if (a === "send") return clSendLink();
  if (a === "google") return clGoogle();
  if (a === "out") return clSignOut();
  if (a === "now") return clSync("now");
  if (a === "keepPhone") return clKeepPhone();
  if (a === "useOnline") return clUseOnline();
  if (a === "del") { CL_UI.del = true; return renderSheet(true); }
  if (a === "delNo") { CL_UI.del = false; return renderSheet(true); }
  if (a === "delYes") return clDelete();
  if (a === "again") { CL_UI.sent = ""; CL_UI.err = ""; renderSheet(true); const x = $("clEmail"); if (x) x.focus(); }
});
$("shBody").addEventListener("keydown", e => { if (e.key === "Enter" && e.target && e.target.id === "clEmail") { e.preventDefault(); clSendLink(); } });
// Coming back to the tab from Google without finishing: let the buttons work again.
window.addEventListener("pageshow", () => { if (CL_UI.busy) { CL_UI.busy = false; if (sheetId === "settings") renderSheet(true); } });

renderNudge(); // the nudge may already be due when the app opens
