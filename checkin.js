/* Tunas Routine — Workout check-in: can't train today? Tell Tunas why (rain, home late, tired) and get a plan B.
   - Home late: a 10-minute mini version of today's workout. Tired: 10 minutes of stretching, then rest.
   - Rain: an indoor plan B. With the rain check on, Tunas checks the weather near you, and only real rain at your
     workout time keeps the skipped workout from counting against your streak (see woExcused in app.js). No rain? Tunas
     says so kindly and offers the indoor plan instead. Nothing is taken away either way.
   - Doing a plan B ticks the workout (XP.planB instead of XP.workout, since it's shorter).
   - Sick: the workout rests in one tap. Tired: the stretch plan B, or rest instead up to TIRED_RESTS times a week.
     A rested workout gives no XP and doesn't count against the day's 80% or the streak (see woExcused in app.js).
   Rain check (opt-in, off by default): the only time Tunas talks to a server. On your tap, the phone's location is
   rounded to about 10 km and sent to Open-Meteo (free, no account, no key) to read today's rain. The location is never
   saved; only the answer (rain yes/no) is kept with that day. Allowed by connect-src in index.html.
   State lives in store.wo / store.wxOn (see woState in app.js), so backups carry it. */

const WX_URL = "https://api.open-meteo.com/v1/forecast";
const WO_UI = { open: false, busy: false, err: "", hideNudge: "" }; // per-session UI state, not saved

// Today's workout, if today has one and it isn't done yet.
function woToday() {
  const d = routineDate(), W = WORKOUTS[d.getDay()];
  if (!W || CFG.showWorkouts === false) return null;
  return { d, k: dkey(d), W, done: !!(store.days[dkey(d)] || {})["wo-done"], w: woOf(d) };
}
// The plan B for a reason: [title, minutes, moves].
function woPlan(why, W) {
  if (why === "late") {
    const ex = (W && W.ex || []).slice(0, 3).map(e => `${esc(e.name)} · 1 × ${esc(e.reps)}`);
    return [T("pbLateT"), 10, [T("pbWarm"), ...(ex.length ? ex : T("pbLateMoves")), T("pbCool")]];
  }
  if (why === "tired") return [T("pbTiredT"), 10, T("pbTiredMoves")];
  if (why === "sick") return [T("pbSickT"), 0, []];
  return [T("pbRainT"), 15, T("pbRainMoves")];
}
const WHY_ICO = { rain: "rain", late: "moon", tired: "sleep", sick: "therm" };
const whyIcons = () => `<span class="chip-icos" aria-hidden="true">${["rain", "late", "tired", "sick"].map(k => I[WHY_ICO[k]]).join("")}</span>`;
const whyChips = () => `<div class="wo-why" role="group" aria-label="${T("woWhyQ")}">${WO_WHY.map(k =>
  `<button type="button" class="wo-chip" data-wowhy="${k}"><span class="chip-ico" aria-hidden="true">${I[WHY_ICO[k]]}</span>${T("why_" + k)}</button>`).join("")}</div>`;

// The card at the top of the workout sheet.
function woCheckHTML(d) {
  const t = woToday(); if (!t || dkey(d) !== t.k) return "";
  if (t.done) return t.w && t.w.b ? `<div class="wo-ci done">${I.check}<span>${T("pbDoneLine", T("why_" + t.w.why))}</span></div>` : "";
  const w = t.w;
  if (!w) return WO_UI.open
    ? `<div class="wo-ci"><b>${T("woWhyQ")}</b>${whyChips()}<button class="linkish" type="button" data-wo="close">${T("woNever")}</button></div>`
    : `<button class="wo-ci-open" type="button" data-wo="open">${whyIcons()}<span><b>${T("woCant")}</b><small>${T("woCantSub")}</small></span><span class="chev" aria-hidden="true"></span></button>`;
  if (w.rest) return `<div class="wo-ci wo-rested"><p class="wo-say ok" role="status"><b>${T("woRestedT_" + w.why)}</b> ${T("woRestedSub")}
    <button class="linkish" type="button" data-wo="reset">${T("woWhyChange")}</button></p></div>`;
  return `<div class="wo-ci">${woStatusHTML(t)}${woPlanHTML(t)}${woRestHTML(t)}</div>`;
}
// What Tunas says about the reason, including the rain check.
function woStatusHTML(t) {
  const w = t.w, change = `<button class="linkish" type="button" data-wo="reset">${T("woWhyChange")}</button>`;
  if (w.why !== "rain") return `<p class="wo-say"><b>${T("say_" + w.why)}</b> ${change}</p>`;
  if (WO_UI.busy) return `<p class="wo-say" role="status"><span class="wo-spin" aria-hidden="true"></span>${T("wxChecking")}</p>`;
  if (w.rain === true) return `<p class="wo-say ok" role="status"><b>${T("wxYes")}</b> ${T("wxYesSub")} ${change}</p>`;
  if (w.rain === false) return `<p class="wo-say" role="status"><b>${T("wxNo")}</b> ${T("wxNoSub")} ${change}</p>`;
  const err = WO_UI.err ? `<p class="wo-err" role="alert">${WO_UI.err}</p>` : "";
  if (!store.wxOn) return `<div class="wo-say"><b>${T("wxAsk")}</b><p>${T("wxAskSub")}</p>${err}
    <div class="row"><button class="btn small" type="button" data-wo="wxon">${I.rain}${T("wxOnCheck")}</button><button class="btn ghost small" type="button" data-wo="reset">${T("woWhyChange")}</button></div></div>`;
  return `<div class="wo-say">${err}<div class="row"><button class="btn small" type="button" data-wo="check">${I.rain}${T("wxCheck")}</button>${change}</div></div>`;
}
// Tired: rest instead of the stretch, while this week still has a tired rest left.
function woRestHTML(t) {
  if (WO_UI.busy || t.w.why !== "tired") return "";
  const left = Math.max(0, TIRED_RESTS - tiredRestsUsed(t.d));
  return left ? `<button class="btn ghost small wo-rest" type="button" data-wo="rest">${I.moon}${T("woRestBtn", left)}</button>`
    : `<p class="wo-rest-none">${T("woRestNone", TIRED_RESTS)}</p>`;
}
function woPlanHTML(t) {
  if (WO_UI.busy) return "";
  const [title, min, moves] = woPlan(t.w.why, t.W);
  return `<div class="pb"><div class="pb-h"><b>${T("pbTitle")}: ${title}</b><span>${T("pbMin", min)} · +${XP.planB} XP</span></div>
    <ol class="pb-list">${moves.map(m => `<li>${m}</li>`).join("")}</ol>
    <button class="btn small" type="button" data-wo="done">${I.check}${T("pbDone")}</button></div>`;
}

// The home card, once the workout's time has passed (or from 8pm) and it isn't done.
function woNudgeHTML() {
  const t = woToday(); if (!t || t.done || WO_UI.hideNudge === t.k) return "";
  const mins = nowMins(), late = t.W.to != null ? mins >= t.W.to : mins >= 20 * 60; if (!late) return "";
  const w = t.w;
  if (w && ((w.why === "rain" && w.rain === true) || w.rest)) return ""; // rain confirmed or resting: nothing more to ask today
  const top = `<div class="nd-top"><div class="nd-ico wo">${I.dumb}</div><div><b id="nudgeT">${w ? T("pbReady", woPlan(w.why, t.W)[0]) : T("woNudgeT", esc(t.W.name))}</b><span>${w ? T("pbReadySub", T("pbMin", woPlan(w.why, t.W)[1])) : T("woNudgeSub")}</span></div></div>`;
  return top + (w ? `<div class="row"><button class="btn small" type="button" data-wo="go">${T("pbOpen")}</button><button class="btn ghost small" type="button" data-wo="later">${T("nudgeLater")}</button></div>`
    : `${whyChips()}<div class="row"><button class="btn ghost small" type="button" data-wo="go">${T("woDoIt")}</button><button class="btn ghost small" type="button" data-wo="later">${T("nudgeLater")}</button></div>`);
}

function wxSettingsHTML() {
  return `<div class="set-group"><div class="sw-row"><div><h3>${T("wxTitle")}</h3><p>${T("wxHelp")}</p></div>
    <button class="toggle" type="button" role="switch" aria-checked="${!!store.wxOn}" data-wo="wxtoggle" aria-label="${T("wxTitle")}"><i></i></button></div>
    <p>${T("wxPrivacy")}</p></div>`;
}

/* ---- Weather ---- */
function wxPosition() {
  return new Promise((res, rej) => {
    if (!navigator.geolocation) return rej(new Error("nogeo"));
    navigator.geolocation.getCurrentPosition(p => res(p.coords), rej, { enableHighAccuracy: false, maximumAge: 3600000, timeout: 20000 });
  });
}
// true when rain fell near you between an hour before the workout's start and now (or in the last 3 hours).
async function wxRained(W) {
  const c = await wxPosition(), r1 = n => (Math.round(n * 10) / 10).toFixed(1);
  const q = `latitude=${r1(c.latitude)}&longitude=${r1(c.longitude)}&current=precipitation,rain,showers,weather_code&hourly=precipitation&past_days=1&forecast_days=1&timezone=auto`;
  const res = await fetch(`${WX_URL}?${q}`, { cache: "no-store", credentials: "omit", referrerPolicy: "no-referrer" });
  if (!res.ok) throw new Error("weather " + res.status);
  const j = await res.json(), cur = j.current || {}, code = Math.round(+cur.weather_code);
  if (+cur.precipitation > 0 || +cur.rain > 0 || +cur.showers > 0 || (code >= 51 && code <= 67) || (code >= 80 && code <= 82) || code >= 95) return true;
  // Hourly times are local to the place ("2026-11-10T18:00"); compare by minutes since the routine day began.
  const now = nowMins(), from = W.from != null ? Math.max(0, W.from - 60) : now - 180, day = dkey(routineDate()), next = (() => { const x = keyToDate(day); x.setDate(x.getDate() + 1); return dkey(x); })();
  const H = j.hourly || {}, times = H.time || [], mm = H.precipitation || [];
  return times.some((t, i) => { const [dd, hm] = String(t).split("T"); if (!hm) return false; let m = +hm.slice(0, 2) * 60 + +hm.slice(3, 5);
    if (dd === next && m < 240) m += 1440; else if (dd !== day) return false;
    return m >= from && m <= now && +mm[i] >= 0.1; });
}
async function woCheckRain() {
  const t = woToday(); if (!t || !t.w || t.w.why !== "rain" || WO_UI.busy) return;
  WO_UI.busy = true; WO_UI.err = ""; woRender();
  try {
    const wet = await wxRained(t.W), w = woState()[t.k]; if (!w || w.why !== "rain") return;
    w.rain = wet; save(); sfx(wet ? "ding" : "pop");
    if (wet) { say(T("wxYesSay"), T("wxYesSub"), "happy", 4000); toast(T("wxYesToast"), "shield", 3500); }
  } catch (e) {
    WO_UI.err = e && e.code === 1 ? T("wxNoLoc") : e && e.code ? T("wxNoFix") : T("wxOffline");
  } finally { WO_UI.busy = false; lastS = null; prevCleared = null; refresh(true); woRender(); }
}

/* ---- Actions ---- */
function woRender() { if (sheetId === "workout") renderSheet(true); renderNudge(); }
function woSetWhy(why) {
  const t = woToday(); if (!t || t.done || !WO_WHY.includes(why)) return;
  woState()[t.k] = { why, ...(why === "sick" ? { rest: 1 } : {}) }; WO_UI.open = false; WO_UI.err = ""; save(); sfx("pop"); buzz(10);
  say(T("say_" + why), why === "sick" ? T("woRestToast") : "", why === "tired" || why === "sick" ? "sleepy" : "think", 3500);
  if (why === "sick") { lastS = null; prevCleared = null; refresh(true); return woRender(); }
  if (why === "rain" && store.wxOn) { woRender(); return woCheckRain(); }
  woRender();
}
function woRest() {
  const t = woToday(); if (!t || t.done || !t.w || t.w.why !== "tired" || tiredRestsUsed(t.d) >= TIRED_RESTS) return;
  t.w.rest = 1; save(); sfx("ding"); buzz(10);
  say(T("woRestedT_tired"), T("woRestToast"), "sleepy", 3500); toast(T("woRestToast"), "shield", 3500);
  lastS = null; prevCleared = null; refresh(true); woRender();
}
function woDonePlanB() {
  const t = woToday(); if (!t || t.done || !t.w) return;
  const box = (store.days[t.k] ||= {}); box["wo-done"] = true; t.w.b = 1; save();
  sfx("ding"); buzz(); const b = document.querySelector('[data-wo="done"]');
  if (b) { const r = b.getBoundingClientRect(); floatXP(r.right - 90, r.top, `+${XP.planB} XP`); flyXP(r); }
  say(T("pbDoneSay"), `+${XP.planB} XP`, "cheer", 3500); jump($("mascot"));
  offerUndo(T("pbDoneUndo"), () => { delete box["wo-done"]; delete t.w.b; save(); sfx("undo"); lastS = null; prevCleared = null; refresh(true); });
  refresh(true);
}
function woClick(e) {
  const c = e.target.closest("[data-wowhy]"); if (c) { audio(); return woSetWhy(c.dataset.wowhy); }
  const b = e.target.closest("[data-wo]"); if (!b) return;
  audio(); const a = b.dataset.wo, t = woToday();
  if (a === "open") { WO_UI.open = true; return woRender(); }
  if (a === "close") { WO_UI.open = false; return woRender(); }
  if (a === "reset") { if (t && t.w && !t.done) { delete woState()[t.k]; save(); } WO_UI.err = ""; WO_UI.open = true; lastS = null; prevCleared = null; return refresh(true); }
  if (a === "wxon") { store.wxOn = true; save(); return woCheckRain(); }
  if (a === "check") return woCheckRain();
  if (a === "done") return woDonePlanB();
  if (a === "rest") return woRest();
  if (a === "later") { if (t) WO_UI.hideNudge = t.k; return renderNudge(); }
  if (a === "go") { const n = nodesFor(routineDate()).find(x => x.kind === "workout"); if (n) openSheet(n.id); return; }
  if (a === "wxtoggle") { store.wxOn = !store.wxOn; save(); toast(store.wxOn ? T("wxOnToast") : T("wxOffToast"), "check"); return renderSheet(true); }
}
$("shBody").addEventListener("click", woClick);
/* ---- Exercise habits: the same check-in for habits like "30 min walk" (see Exercise habits in app.js) ----
   Same reasons and rules as the workout: sick rests it, tired gets a stretch or a rest (TIRED_RESTS a week, shared with
   the workout and counted in days), rain gets an indoor version (real rain from the rain check excuses it), home late
   gets a 10-minute version. A plan B ticks the habit for EX_PLANB of its XP. State: store.ex[day][habitId]. */
const EX_UI = { open: "", busy: "", err: "" }; // per-session UI state, not saved
function exPlan(why) {
  if (why === "late") return [T("pbExLateT"), 10, T("pbExLateMoves")];
  if (why === "tired") return [T("pbTiredT"), 10, T("pbTiredMoves")];
  if (why === "rain") return [T("pbExRainT"), 12, T("pbExRainMoves")];
  return [T("pbSickT"), 0, []];
}
const exXP = (i, d) => Math.round((keyIds(d).includes(i.id) ? XP.key : XP.item) * EX_PLANB);
const exChips = id => `<div class="wo-why" role="group" aria-label="${T("woWhyQ")}">${WO_WHY.map(k =>
  `<button type="button" class="wo-chip" data-hxwhy="${k}" data-hx-id="${esc(id)}"><span class="chip-ico" aria-hidden="true">${I[WHY_ICO[k]]}</span>${T("why_" + k)}</button>`).join("")}</div>`;
// Under an exercise habit that isn't ticked yet (today only): a small "Can't do it today?" that opens the reasons.
function exCheckHTML(i, d) {
  if (dkey(d) !== dkey(routineDate())) return "";
  const id = esc(i.id), e = exOf(d, i.id), change = `<button class="linkish" type="button" data-hx="reset" data-hx-id="${id}">${T("woWhyChange")}</button>`;
  if (!e) return EX_UI.open === i.id
    ? `<div class="wo-ci ex-ci"><b>${T("woWhyQ")}</b>${exChips(i.id)}<button class="linkish" type="button" data-hx="close" data-hx-id="${id}">${T("exNever")}</button></div>`
    : `<button class="ex-cant" type="button" data-hx="open" data-hx-id="${id}" aria-label="${esc(T("exCantA", i.t))}">${whyIcons()}${T("exCant")}</button>`;
  let say;
  if (e.why !== "rain") say = `<p class="wo-say"><b>${T("say_" + e.why)}</b> ${change}</p>`;
  else if (EX_UI.busy === i.id) say = `<p class="wo-say" role="status"><span class="wo-spin" aria-hidden="true"></span>${T("wxChecking")}</p>`;
  else if (e.rain === false) say = `<p class="wo-say" role="status"><b>${T("wxNo")}</b> ${T("wxNoSub")} ${change}</p>`;
  else { const err = EX_UI.err && EX_UI.open === i.id ? `<p class="wo-err" role="alert">${EX_UI.err}</p>` : "";
    say = !store.wxOn ? `<div class="wo-say"><b>${T("wxAsk")}</b><p>${T("exWxAskSub")}</p>${err}
      <div class="row"><button class="btn small" type="button" data-hx="wxon" data-hx-id="${id}">${I.rain}${T("wxOnCheck")}</button>${change}</div></div>`
      : `<div class="wo-say">${err}<div class="row"><button class="btn small" type="button" data-hx="check" data-hx-id="${id}">${I.rain}${T("wxCheck")}</button>${change}</div></div>`; }
  if (EX_UI.busy === i.id) return `<div class="wo-ci ex-ci">${say}</div>`;
  const [title, min, moves] = exPlan(e.why), left = Math.max(0, TIRED_RESTS - tiredRestsUsed(d));
  const rest = e.why !== "tired" ? "" : left ? `<button class="btn ghost small wo-rest" type="button" data-hx="rest" data-hx-id="${id}">${I.moon}${T("woRestBtn", left)}</button>`
    : `<p class="wo-rest-none">${T("exRestNone", TIRED_RESTS)}</p>`;
  return `<div class="wo-ci ex-ci">${say}<div class="pb"><div class="pb-h"><b>${T("pbTitle")}: ${title}</b><span>${T("pbMin", min)} · +${exXP(i, d)} XP</span></div>
    <ol class="pb-list">${moves.map(m => `<li>${m}</li>`).join("")}</ol>
    <button class="btn small" type="button" data-hx="done" data-hx-id="${id}">${I.check}${T("pbDone")}</button></div>${rest}</div>`;
}
// A rested exercise habit (or one real rain excused) shows in its section as resting, with a way to change the reason.
function exRestedHTML(i, d) {
  const e = exOf(d, i.id), today = dkey(d) === dkey(routineDate());
  const head = e.why === "rain" ? T("exRainT", esc(i.t)) : T("exRestedT", esc(i.t), T("why_" + e.why));
  return `<div class="wo-ci wo-rested ex-rested"><p class="wo-say ok" role="status"><b>${I.moon}${head}</b> ${T("woRestedSub")}
    ${today ? `<button class="linkish" type="button" data-hx="reset" data-hx-id="${esc(i.id)}">${T("woWhyChange")}</button>` : ""}</p></div>`;
}
// A reason or a rest is not a tick, so it never plays a "cleared" celebration (the baseline is reset first).
function exRedraw(tick) { if (!tick) { lastS = null; prevCleared = null; } refresh(true); }
function exFocus(id, sel) { const b = $("shBody").querySelector(`${sel}[data-hx-id="${CSS.escape(id)}"]`); if (b) b.focus({ preventScroll: true }); }
function exSetWhy(id, why) {
  const d = routineDate(), h = habitById(id); if (!h || !isExercise(h.i) || (store.days[dkey(d)] || {})[id] || !WO_WHY.includes(why)) return;
  (exState()[dkey(d)] ||= {})[id] = { why, ...(why === "sick" ? { rest: 1 } : {}) }; EX_UI.err = ""; save(); sfx("pop"); buzz(10);
  say(T("say_" + why), why === "sick" ? T("exRestToast") : "", why === "tired" || why === "sick" ? "sleepy" : "think", 3500);
  exRedraw();
  if (why === "rain" && store.wxOn) return exCheckRain(id);
  exFocus(id, why === "sick" ? '[data-hx="reset"]' : '[data-hx="done"]');
}
function exRest(id) {
  const d = routineDate(), e = exOf(d, id); if (!e || e.why !== "tired" || (store.days[dkey(d)] || {})[id] || tiredRestsUsed(d) >= TIRED_RESTS) return;
  e.rest = 1; save(); sfx("ding"); buzz(10);
  say(T("exRestedT", esc(habitById(id).i.t), T("why_tired")), T("exRestToast"), "sleepy", 3500); toast(T("exRestToast"), "shield", 3500);
  exRedraw(); exFocus(id, '[data-hx="reset"]');
}
function exDonePlanB(id) {
  const d = routineDate(), k = dkey(d), e = exOf(d, id), h = habitById(id); if (!e || !h || (store.days[k] || {})[id]) return;
  const box = (store.days[k] ||= {}); box[id] = true; e.b = 1; save();
  const xp = xpFor(id, d), b = $("shBody").querySelector(`[data-hx="done"][data-hx-id="${CSS.escape(id)}"]`);
  sfx("ding"); buzz(); if (b) { const r = b.getBoundingClientRect(); floatXP(r.right - 90, r.top, `+${xp} XP`); flyXP(r); }
  say(T("pbDoneSay"), `+${xp} XP`, "cheer", 3500); jump($("mascot"));
  offerUndo(T("pbDoneUndo"), () => { delete box[id]; delete e.b; save(); sfx("undo"); exRedraw(); });
  exRedraw(true); const t = $("shBody").querySelector(`[data-task="${CSS.escape(id)}"]`); if (t) t.focus({ preventScroll: true });
}
async function exCheckRain(id) {
  const d = routineDate(), e = exOf(d, id), h = habitById(id); if (!e || e.why !== "rain" || EX_UI.busy) return;
  EX_UI.busy = id; EX_UI.open = id; EX_UI.err = ""; if (sheetId) renderSheet(true);
  try {
    const wet = await wxRained({ from: h ? h.b.from : null }), cur = exOf(routineDate(), id); if (!cur || cur.why !== "rain") return;
    cur.rain = wet; save(); sfx(wet ? "ding" : "pop");
    if (wet) { say(T("wxYesSay"), T("exWxYesToast"), "happy", 4000); toast(T("exWxYesToast"), "shield", 3500); }
  } catch (err) {
    EX_UI.err = err && err.code === 1 ? T("wxNoLoc") : err && err.code ? T("wxNoFix") : T("wxOffline");
  } finally { EX_UI.busy = ""; exRedraw(); }
}
function exClick(e) {
  const c = e.target.closest("[data-hxwhy]"); if (c) { audio(); return exSetWhy(c.dataset.hxId, c.dataset.hxwhy); }
  const b = e.target.closest("[data-hx]"); if (!b) return;
  audio(); const a = b.dataset.hx, id = b.dataset.hxId, d = routineDate();
  if (a === "open") { EX_UI.open = id; renderSheet(true); return exFocus(id, "[data-hxwhy]"); }
  if (a === "close") { EX_UI.open = ""; renderSheet(true); return exFocus(id, '[data-hx="open"]'); }
  if (a === "reset") { const day = (store.ex || {})[dkey(d)]; if (day && day[id] && !(store.days[dkey(d)] || {})[id]) { delete day[id]; if (!Object.keys(day).length) delete store.ex[dkey(d)]; save(); }
    EX_UI.err = ""; EX_UI.open = id; exRedraw(); return exFocus(id, "[data-hxwhy]"); }
  if (a === "wxon") { store.wxOn = true; save(); return exCheckRain(id); }
  if (a === "check") return exCheckRain(id);
  if (a === "done") return exDonePlanB(id);
  if (a === "rest") return exRest(id);
}
$("shBody").addEventListener("click", exClick);

$("nudge").addEventListener("click", woClick);
woState();
if (typeof booted !== "undefined" && booted) { renderNudge(); if (sheetId) renderSheet(true); }
