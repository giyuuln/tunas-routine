/* Tunas Routine — Save online, part 1: sign in (optional, off until the player signs in).
   - Settings > Save online lets the player sign in with an email link or with Google, through Supabase Auth's plain HTTP
     API (fetch only: no SDK, no CDN). Signed in, it shows the account email and a Sign out button.
   - Nothing is uploaded yet: this part only remembers the account. Saving the backup online comes in part 2.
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
const CL_UI = { busy: false, sent: "", err: "" }; // per-visit screen state, not saved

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
  setTimeout(() => { toast(T("clSignedIn", esc(s.email || T("clYourAccount"))), "check", 5000); sfx("ding"); }, 600);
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
  const s = clSession(); clKeep(null); CL_UI.sent = ""; CL_UI.err = "";
  toast(T("clSignedOut"), "check"); renderSheet(true);
  // Also end the session on the server. If that fails (offline), the phone has forgotten it anyway.
  if (s) { try { const tok = s.exp - 60 > Date.now() / 1000 ? s.at : null; if (tok) await clFetch("/auth/v1/logout?scope=local", { method: "POST", token: tok }); } catch (e) {} }
}

/* ---- Settings page ---- */
function cloudRowText() { const s = clSession(); return s ? T("clRowOn", esc(s.email || T("clYourAccount"))) : T("clRowOff"); }
function cloudSettingsHTML() {
  if (!CLOUD) return `<div class="set-group"><p>${T("clNotSet")}</p></div>`;
  const s = clSession(), privacy = `<p class="cl-note">${T("clPrivacy")} <a href="privacy.html" target="_blank" rel="noopener">${T("clPrivacyLink")}</a></p>`;
  const art = `<div class="cl-art" aria-hidden="true"><svg viewBox="0 0 96 64"><path d="M26 54a16 16 0 0 1-2-31.9A22 22 0 0 1 66 16a17 17 0 0 1 4 38z" fill="var(--soft)" stroke="var(--line)" stroke-width="3"/>
    <path d="M48 44V28m-8 8 8-8 8 8" fill="none" stroke="var(--green)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg></div>`;
  if (s) return `<div class="set-group cl-box">${art}<p class="cl-label">${T("clAccount")}</p><p class="cl-email">${esc(s.email || T("clYourAccount"))}</p>
      <p class="cl-soon">${T("clSoon")}</p>
      <div class="row"><button class="btn ghost small" type="button" data-cl="out">${T("clSignOut")}</button></div></div>${privacy}`;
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
  if (a === "again") { CL_UI.sent = ""; CL_UI.err = ""; renderSheet(true); const x = $("clEmail"); if (x) x.focus(); }
});
$("shBody").addEventListener("keydown", e => { if (e.key === "Enter" && e.target && e.target.id === "clEmail") { e.preventDefault(); clSendLink(); } });
// Coming back to the tab from Google without finishing: let the buttons work again.
window.addEventListener("pageshow", () => { if (CL_UI.busy) { CL_UI.busy = false; if (sheetId === "settings") renderSheet(true); } });
