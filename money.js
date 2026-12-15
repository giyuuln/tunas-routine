/* Tunas Routine — Money: a simple monthly money tracker inside the Me tab.
   Money in for the month, spends by category, a monthly report and kind tips from Tunas.
   It lives in the normal progress data (store.money in tunas-data-v1), so backups and restores carry it.
   Nothing is sent anywhere. Amounts are kept in one currency the person picks; nothing is converted.
   Shape: store.money = { cur: "IDR", m: { "2026-11": { inc: 5000000, x: [{ id, a: 25000, c: "food", n: "Nasi padang", d: 7 }] } } } */

const MONEY_CATS = [
  { id: "food", i: "noodles", c: "--orange" }, { id: "transport", i: "moped", c: "--sky" }, { id: "bills", i: "bulb", c: "--gold" },
  { id: "shopping", i: "bag", c: "--pink" }, { id: "fun", i: "party", c: "--epic" }, { id: "health", i: "pill", c: "--green" },
  { id: "family", i: "handheart", c: "--info" }, { id: "other", i: "box", c: "--control" }
];
const MONEY_MAX = 1e13, MONEY_ITEMS = 500, MONEY_NOTE = 40;
// Shown first in the currency list. Every other currency the phone knows comes after.
const MONEY_POPULAR = ["IDR", "MYR", "SGD", "BND", "THB", "PHP", "VND", "USD", "EUR", "GBP", "AUD", "JPY", "KRW", "CNY", "HKD", "INR", "SAR", "AED"];
const MONEY_FALLBACK = [...MONEY_POPULAR, "CAD", "CHF", "NZD", "TWD", "PKR", "BDT", "LKR", "NPR", "MMK", "KHR", "LAK", "QAR", "KWD", "OMR", "BHD", "EGP", "TRY", "ZAR", "NGN", "KES", "BRL", "MXN", "SEK", "NOK", "DKK", "PLN", "RUB"];
// Currencies that read better in their home number style (Rp 1.500.000 rather than IDR 1,500,000).
const MONEY_LOC = { IDR: "id-ID", MYR: "ms-MY", SGD: "en-SG", BND: "ms-BN", THB: "th-TH-u-nu-latn", PHP: "en-PH", VND: "vi-VN", JPY: "ja-JP" };
const MONEY_ICO = `<svg class="ico" viewBox="0 0 24 24"><path d="M4 6.5A2.5 2.5 0 0 1 6.5 4H18v3H6.5a.5.5 0 0 0 0 1H20a1 1 0 0 1 1 1v9.5a1.5 1.5 0 0 1-1.5 1.5h-13A2.5 2.5 0 0 1 4 17.5zm12 7.5a1.5 1.5 0 1 0 3 0 1.5 1.5 0 0 0-3 0z"/></svg>`;
const MN = { month: null, cat: "food", picking: false, top: 0, editInc: false, toast: null };

let moneyCurList = null;
const moneyCurAll = () => { if (!moneyCurList) { moneyCurList = MONEY_FALLBACK; try { if (Intl.supportedValuesOf) moneyCurList = Intl.supportedValuesOf("currency").filter(c => c !== "XXX"); } catch (e) {} } return moneyCurList; };
const moneyCurOK = c => { if (typeof c !== "string" || !/^[A-Z]{3}$/.test(c) || (!moneyCurAll().includes(c) && !MONEY_FALLBACK.includes(c))) return false;
  try { new Intl.NumberFormat("en", { style: "currency", currency: c }); return true; } catch (e) { return false; } };
// A first guess from the phone's language and region. The person can change it at the bottom of Money.
function moneyGuessCur() {
  const langs = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ""]).map(l => String(l));
  if (langs.some(l => /^(id|in)\b/i.test(l) || /-ID$/i.test(l))) return "IDR";
  const reg = { MY: "MYR", SG: "SGD", BN: "BND", TH: "THB", PH: "PHP", VN: "VND", US: "USD", GB: "GBP", AU: "AUD", JP: "JPY", KR: "KRW", IN: "INR", CN: "CNY", HK: "HKD", AE: "AED", SA: "SAR",
    DE: "EUR", FR: "EUR", NL: "EUR", ES: "EUR", IT: "EUR", IE: "EUR", BE: "EUR", AT: "EUR", PT: "EUR", FI: "EUR" };
  for (const l of langs) { const r = (l.split("-")[1] || "").toUpperCase(); if (reg[r]) return reg[r]; }
  return "MYR";
}
const moneyKey = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}`;
const moneyKeyDate = k => { const [y, m] = k.split("-").map(Number); return new Date(y, m - 1, 1); };
const moneyShift = (k, n) => { const d = moneyKeyDate(k); d.setMonth(d.getMonth() + n); return moneyKey(d); };
const moneyDays = k => { const d = moneyKeyDate(k); return new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate(); };
const moneyNum = v => { const n = +v; return Number.isFinite(n) && n > 0 ? Math.min(n, MONEY_MAX) : 0; };
const moneyId = () => Date.now().toString(36).slice(-6) + Math.random().toString(36).slice(2, 6);

// Checks the saved money data every time it is read, so old data, restores and hand-edited backups are all safe.
function moneyState() {
  let m = store.money;
  if (!m || typeof m !== "object" || Array.isArray(m)) m = store.money = {};
  if (m.cur != null && !moneyCurOK(m.cur)) delete m.cur;
  if (!m.m || typeof m.m !== "object" || Array.isArray(m.m)) m.m = {};
  for (const k of Object.keys(m.m)) {
    const v = m.m[k];
    if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(k) || !v || typeof v !== "object" || Array.isArray(v)) { delete m.m[k]; continue; }
    const inc = moneyNum(v.inc); if (inc) v.inc = inc; else delete v.inc;
    v.x = (Array.isArray(v.x) ? v.x : []).filter(x => x && typeof x === "object" && moneyNum(x.a)).slice(-MONEY_ITEMS).map(x => ({
      id: String(x.id || "").slice(0, 16) || moneyId(), a: moneyNum(x.a), c: MONEY_CATS.some(c => c.id === x.c) ? x.c : "other",
      n: String(x.n || "").slice(0, MONEY_NOTE), d: Math.min(moneyDays(k), Math.max(1, Math.floor(+x.d) || 1)) }));
    if (!v.inc && !v.x.length) delete m.m[k];
  }
  return m;
}
const moneyCur = () => store.money && store.money.cur || moneyGuessCur();
function moneyDigits(cur) {
  if (cur === "IDR") return 0; // Rupiah is never written with cents
  try { return new Intl.NumberFormat("en", { style: "currency", currency: cur }).resolvedOptions().maximumFractionDigits; } catch (e) { return 2; }
}
function moneyFmt(n, cur) {
  cur = cur || moneyCur(); const dg = moneyDigits(cur), loc = MONEY_LOC[cur] || locale();
  const o = { style: "currency", currency: cur, minimumFractionDigits: dg && n % 1 ? dg : 0, maximumFractionDigits: dg };
  try { return new Intl.NumberFormat(loc, { ...o, currencyDisplay: "narrowSymbol" }).format(n); }
  catch (e) { try { return new Intl.NumberFormat(loc, o).format(n); } catch (_) { return `${cur} ${(+n).toFixed(dg)}`; } }
}
// The number alone, grouped the local way, for putting back in an input box (5.000.000 for Rupiah).
function moneyPlain(n, cur) {
  cur = cur || moneyCur(); const dg = moneyDigits(cur);
  try { return new Intl.NumberFormat(MONEY_LOC[cur] || locale(), { maximumFractionDigits: dg }).format(n); } catch (e) { return String(n); }
}
const moneySym = cur => { try { const p = new Intl.NumberFormat(MONEY_LOC[cur] || locale(), { style: "currency", currency: cur, currencyDisplay: "narrowSymbol" }).formatToParts(0).find(x => x.type === "currency"); return p ? p.value : cur; } catch (e) { return cur; } };
// Reads what people actually type: 25000, 25.000, 25,000, 25,50, 2.5k, 25rb, 1.5jt, 1,5 juta, 2m.
function moneyParse(s, cur) {
  let t = String(s == null ? "" : s).toLowerCase().replace(/[\s\u00a0\u202f']/g, "");
  if (/[-\u2212]/.test(t)) return NaN; // spends and money in are always positive
  let mul = 1; const suf = t.match(/(ribu|rb|k|juta|jt|j|m)$/);
  if (suf) { mul = /^(ribu|rb|k)$/.test(suf[1]) ? 1e3 : 1e6; t = t.slice(0, -suf[1].length); }
  t = t.replace(/[^\d.,]/g, ""); if (!/\d/.test(t)) return NaN;
  const dg = moneyDigits(cur || moneyCur()), dot = t.lastIndexOf("."), com = t.lastIndexOf(",");
  let dec = -1;
  if (dot >= 0 && com >= 0) dec = Math.max(dot, com);
  else if (dot >= 0 || com >= 0) {
    const sep = dot >= 0 ? "." : ",", parts = t.split(sep), tail = parts[parts.length - 1];
    // One separator with 1-2 digits after it is a decimal (2.5, 25,50); groups of 3 are thousands (1.500.000).
    // With a short word (2.5jt) it's always a decimal. Rupiah-style currencies with no cents treat it as thousands.
    if (parts.length === 2 && (mul > 1 || (tail.length !== 3 && dg > 0))) dec = t.lastIndexOf(sep);
  }
  const num = dec >= 0 ? t.slice(0, dec).replace(/[.,]/g, "") + "." + t.slice(dec + 1).replace(/[.,]/g, "") : t.replace(/[.,]/g, "");
  const n = parseFloat(num) * mul, f = Math.pow(10, dg);
  return Number.isFinite(n) ? Math.round(n * f) / f : NaN;
}
const moneyCatName = id => (T("mnCats") || {})[id] || id;
const moneyMonthName = k => moneyKeyDate(k).toLocaleDateString(locale(), { month: "long", year: "numeric" });
const moneyMonthShort = k => moneyKeyDate(k).toLocaleDateString(locale(), { month: "long" });

// Everything the report and the tips need for one month.
function moneyReport(k) {
  const m = moneyState(), mo = m.m[k] || {}, items = mo.x || [], inc = mo.inc || 0;
  const spent = items.reduce((s, x) => s + x.a, 0), by = {};
  items.forEach(x => { by[x.c] = (by[x.c] || 0) + x.a; });
  const cats = Object.keys(by).map(id => ({ id, a: by[id], p: spent ? by[id] / spent : 0 })).sort((a, b) => b.a - a.a);
  const now = new Date(), nowK = moneyKey(now), isNow = k === nowK, days = moneyDays(k), day = isNow ? now.getDate() : days;
  // Bills like rent often land early in the month, so they're counted once instead of stretched over the month.
  // So is any one big spend (a phone, a trip, a yearly fee): it won't happen again every day, and stretching it made the
  // month-end guess roughly double. "Big" means at least 5x a typical spend and at least a fifth of the non-bill spending.
  const bills = by.bills || 0, rest = items.filter(x => x.c !== "bills").map(x => x.a).sort((a, b) => a - b);
  const mid = rest.length ? rest[rest.length >> 1] : 0, restSum = spent - bills;
  const once = rest.length >= 4 ? rest.filter(a => a >= mid * 5 && a >= restSum * 0.2).reduce((s, a) => s + a, 0) : 0;
  const proj = isNow && day >= 10 ? bills + once + (restSum - once) / day * days : spent;
  const prev = m.m[moneyShift(k, -1)], prevSpent = prev ? (prev.x || []).reduce((s, x) => s + x.a, 0) : 0;
  return { k, inc, spent, left: inc - spent, pct: inc ? spent / inc : 0, cats, items, isNow, day, days, proj, prevSpent };
}
// Tunas's advice: up to 3 short, kind lines. Never scolds; an over-budget month gets a plan, not a lecture.
function moneyTips(R) {
  const f = n => `<b>${esc(moneyFmt(n))}</b>`, tips = [];
  if (!R.inc && !R.items.length) return [T("mnTipStart")];
  if (!R.inc) tips.push(T("mnTipNoInc"));
  else if (!R.items.length) tips.push(T("mnTipFirst"));
  else if (R.spent > R.inc) tips.push(T("mnTipOver", f(R.spent - R.inc)));
  else if (R.isNow && R.proj > R.inc * 1.1 && R.day < R.days - 2) tips.push(T("mnTipPace", f(R.spent), f(R.proj)));
  else if (R.pct >= 0.9) tips.push(T("mnTipTight", f(R.left)));
  else if (R.isNow && R.day < R.days) tips.push(T("mnTipTrack", f(R.left), R.days - R.day));
  else tips.push(T("mnTipSave", f(R.left)));
  // Rent and bills are mostly fixed, so the "biggest spend" tip looks at the spends that can actually change.
  const top = R.cats.find(c => c.id !== "bills");
  if (top && R.items.length >= 3 && top.p >= 0.35) tips.push(`${T("mnTipTop", esc(moneyCatName(top.id)), Math.round(top.p * 100))} ${(T("mnCatTip") || {})[top.id] || ""}`.trim());
  const treats = R.cats.filter(c => c.id === "fun" || c.id === "shopping").reduce((s, c) => s + c.a, 0);
  if (R.inc && treats / R.inc >= 0.3 && !(top && ["fun", "shopping"].includes(top.id) && tips.length > 1)) tips.push(T("mnTipTreats"));
  // Comparing a half-done month with a whole one isn't fair, so this month only compares once it's already higher.
  if (R.prevSpent && R.spent) {
    if (!R.isNow && R.spent < R.prevSpent) tips.push(T("mnTipLess", f(R.prevSpent - R.spent)));
    else if (R.spent > R.prevSpent * 1.15) tips.push(T("mnTipMore", f(R.spent - R.prevSpent)));
  }
  if (tips.length < 2 && R.items.length) tips.push(T("mnTipNice"));
  return tips.slice(0, 3);
}

// The card in the Me tab that opens Money.
function moneyCardHTML() {
  const k = moneyKey(new Date()), R = moneyReport(k), mon = moneyMonthShort(k);
  const line = R.inc ? (R.left >= 0 ? T("mnMeLeft", mon, esc(moneyFmt(R.left))) : T("mnMeOver", mon, esc(moneyFmt(-R.left))))
    : R.spent ? T("mnMeSpent", mon, esc(moneyFmt(R.spent))) : T("mnMeEmpty");
  return `<button class="card mn-entry" type="button" data-mnopen><span class="mn-entry-ico" aria-hidden="true">${MONEY_ICO}</span>
    <span class="mn-entry-t"><b>${T("mnTitle")}</b><span>${line}</span></span><span class="chev" aria-hidden="true"></span></button>`;
}
/* ---------- Currency picker ----------
   A full list people can scan and search (by name, code or country: "rupiah", "IDR", "Indonesia"), with a flag, the name in
   their language and a sample amount, so they can see straight away how money will look. Opened from the currency pill or
   the symbol box next to any amount, and offered once at the top of Money until a currency is picked. */
// A round badge with the currency's symbol (RM, Rp, $, €) stands in for a flag: flag emoji look different on every phone
// and some show as empty boxes. A long symbol falls back to the code's first letters.
const moneyFlag = c => { const s = moneySym(c); return esc(s && s.length <= 3 ? s : c.slice(0, 3)); };
let moneyDN = {};
function moneyDNof(type, lang) { const key = type + lang; if (!(key in moneyDN)) { try { moneyDN[key] = new Intl.DisplayNames([lang], { type }); } catch (e) { moneyDN[key] = null; } } return moneyDN[key]; }
const moneyRegionName = (r, lang) => { const d = moneyDNof("region", lang || locale()); try { const n = d && d.of(r); return n && n !== r ? n : ""; } catch (e) { return ""; } };
const moneyCurName = (c, lang) => { const d = moneyDNof("currency", lang || locale()); try { const n = d && d.of(c); return n && n !== c ? n : c; } catch (e) { return c; } };
// The few currencies to show as big buttons: the phone's guess first, then the region's neighbours.
const moneyQuick = () => [...new Set([moneyGuessCur(), "IDR", "MYR", "SGD", "USD"])].filter(moneyCurOK).slice(0, 4);
function moneyCurRow(c, cur) {
  const name = moneyCurName(c), country = c === "EUR" ? "" : moneyRegionName(c.slice(0, 2));
  // Search words: code, the name in the app's language and in English, and the country, so "rupiah", "Indonesia" or "idr" all find IDR.
  const words = [c, name, moneyCurName(c, "en"), country, moneyRegionName(c.slice(0, 2), "en"), moneySym(c)].join(" ").toLowerCase();
  return `<li data-q="${esc(words)}"><button type="button" class="mn-cur-row" data-mncur="${c}" aria-pressed="${c === cur}">
    <span class="mn-flag" aria-hidden="true">${moneyFlag(c)}</span><span class="mn-cur-t"><b>${esc(name)}</b><small>${c} · ${esc(moneyFmt(1500, c))}</small></span>
    ${c === cur ? `<span class="mn-cur-on" aria-hidden="true">${I.check}</span>` : ""}</button></li>`;
}
function renderMoneyCur() {
  const cur = moneyCur(), body = $("shBody"), guess = moneyGuessCur();
  $("shHead").innerHTML = sheetHead("star", T("mnCurPick"), T("mnCurPickSub", esc(moneyFmt(1500, cur))), null, "--gold");
  $("shHead").querySelector(".sh-ico").innerHTML = MONEY_ICO;
  $("shClose").onclick = () => moneyCurClose();
  const sug = [...new Set([cur, guess])].filter(moneyCurOK);
  const pop = MONEY_POPULAR.filter(c => moneyCurOK(c) && !sug.includes(c));
  const rest = moneyCurAll().filter(c => moneyCurOK(c) && !sug.includes(c) && !pop.includes(c)).sort((a, b) => moneyCurName(a).localeCompare(moneyCurName(b), locale()));
  const group = (t, list) => list.length ? `<section class="mn-cur-g"><h4>${t}</h4><ul>${list.map(c => moneyCurRow(c, cur)).join("")}</ul></section>` : "";
  body.innerHTML = `<div class="mn mn-picker">
    <button class="linkish mn-back" type="button" data-mn="curBack"><span class="chev l" aria-hidden="true"></span>${T("mnCurBack")}</button>
    <label class="sr" for="mnCurQ">${T("mnCurSearch")}</label>
    <input class="field mn-cur-q" id="mnCurQ" type="search" enterkeyhint="search" autocomplete="off" placeholder="${T("mnCurSearch")}">
    ${group(T("mnCurSuggest"), sug)}${group(T("mnCurPop"), pop)}${group(T("mnCurAll"), rest)}
    <p class="mn-help mn-cur-none" hidden>${T("mnCurNone")}</p>
    <p class="mn-help">${T("mnCurHelp")}</p></div>`;
  body.scrollTop = 0;
}
function moneyCurFilter(q) {
  const body = $("shBody"), w = q.trim().toLowerCase().split(/\s+/).filter(Boolean); let any = false;
  body.querySelectorAll(".mn-cur-g").forEach(g => { let n = 0;
    g.querySelectorAll("li").forEach(li => { const ok = w.every(x => li.dataset.q.includes(x)); li.hidden = !ok; if (ok) n++; });
    g.hidden = !n; if (n) any = true; });
  body.querySelector(".mn-cur-none").hidden = any;
}
function moneyCurClose() { MN.picking = false; renderMoney(false); $("shBody").scrollTop = MN.top || 0; }
function moneyCurSet(c) {
  if (!moneyCurOK(c)) return;
  const m = moneyState(), was = m.cur; m.cur = c;
  if (!save()) { m.cur = was; return; }
  sfx("ding"); buzz(10); toast(T("mnCurSaved", esc(moneyCurName(c))), "check");
  if (MN.picking) moneyCurClose(); else renderMoney(true);
}
// Big buttons for the first-use card. Two "$" side by side don't help anyone, so a symbol that repeats shows its code instead.
function moneyQuickHTML(cur) {
  const list = moneyQuick(), syms = list.map(moneySym);
  return list.map((c, i) => `<button type="button" class="mn-q" data-mnset="${c}" aria-pressed="${c === cur}">
    <b>${esc(syms.indexOf(syms[i]) !== syms.lastIndexOf(syms[i]) ? c : syms[i])}</b><small>${esc(moneyCurName(c))}</small></button>`).join("");
}
const moneyCurBtn = (cur, cls) => `<button type="button" class="${cls}" data-mn="cur" aria-label="${esc(T("mnCurChange", moneyCurName(cur)))}">`;

function renderMoney(keep) {
  if (MN.picking && keep) return renderMoneyCur();
  if (typeof ST !== "undefined" && ST.step) return renderStatement(); // checking a bank statement (statement.js)
  MN.picking = false;
  const m = moneyState(), cur = moneyCur(), body = $("shBody"), top = keep ? body.scrollTop : 0, nowK = moneyKey(new Date());
  if (!MN.month || MN.month > nowK) MN.month = nowK;
  const k = MN.month, R = moneyReport(k), f = n => esc(moneyFmt(n));
  $("shHead").innerHTML = sheetHead("star", T("mnTitle"), T("mnSub"), null, "--gold");
  $("shHead").querySelector(".sh-ico").innerHTML = MONEY_ICO;
  $("shClose").onclick = closeSheet;
  const over = R.inc && R.left < 0, mon = esc(moneyMonthShort(k)), sym = `<span class="mn-sym" aria-hidden="true">${esc(moneySym(cur))}</span>`;
  // The hero is the answer people open Money for: what's left this month (or how far over, or what's spent before any
  // money in is added). Money in is a small line under it; tap Edit to change it. It's only a field when it's empty.
  const incEdit = `<div class="mn-in"><div class="mn-in-h"><label for="mnInc">${T("mnIn")}</label>${moneyCurBtn(cur, "mn-cur-pill")}${cur}<span class="mn-caret" aria-hidden="true"></span></button></div>
        <div class="mn-amt">${sym}<input class="field" id="mnInc" inputmode="decimal" enterkeyhint="done" autocomplete="off" value="${R.inc ? esc(moneyPlain(R.inc)) : ""}" placeholder="${T("mnAmtPh")}"></div>
        <p class="mn-help">${R.inc ? T("mnInHelp") : T("mnNoInc")}</p></div>`;
  const sum = `<section class="card mn-hero${over ? " over" : R.inc && R.pct >= 0.9 ? " tight" : ""}" aria-labelledby="mnMonthT">
      <p class="mn-big"><b>${f(R.inc ? Math.abs(R.left) : R.spent)}</b><span>${T(R.inc ? (over ? "mnHeroOver" : "mnHeroLeft") : "mnHeroSpent", mon)}</span></p>
      ${R.inc ? `<p class="mn-of">${T("mnSpentOf", f(R.spent), f(R.inc))}</p>
      <div class="bar mn-bar${over ? " over" : R.pct >= 0.9 ? " tight" : ""}"><i style="${fillPct(100 * Math.min(1, R.pct))}"></i><b>${T("mnPct", Math.round(R.pct * 100))}</b></div>` : ""}
      ${R.inc && !MN.editInc ? `<p class="mn-inc-line"><span>${T("mnIn")}: <b>${f(R.inc)}</b></span><button class="linkish" type="button" data-mn="editInc">${T("mnEdit")}</button></p>` : incEdit}
    </section>`;
  // Adding a spend lives in a quick sheet (see Add a spend sheet below); the page keeps one big button for it.
  const add = `<button class="btn mn-add-btn" type="button" data-mn="addOpen">${I.plus}${T("mnAddT")}</button>
    <button class="btn ghost mn-st-btn" type="button" data-mn="stOpen">${I.file}<span><b>${T("stTitle")}</b><small>${T("stRow")}</small></span></button>`;
  const tips = moneyTips(R).map(t => `<li>${t}</li>`).join("");
  const bars = R.cats.map(c => { const C = MONEY_CATS.find(x => x.id === c.id);
    return `<li style="--c:var(${C.c})"><span class="mn-ce" aria-hidden="true">${I[C.i]}</span><span class="mn-ct"><span class="mn-cl"><b>${esc(moneyCatName(c.id))}</b><small>${Math.round(c.p * 100)}%</small><b class="mn-ca">${f(c.a)}</b></span>
      <span class="bar"><i style="${fillPct(100 * c.p)}"></i></span></span></li>`; }).join("");
  const report = `<section class="mn-report" aria-labelledby="mnRepT"><div class="me-th"><h3 id="mnRepT">${T("mnReport")}</h3><span>${esc(moneyMonthShort(k))}</span></div>
      <div class="mn-tunas"><div class="mascot mn-av happy" aria-hidden="true">${mascotSVG()}</div><div class="bubble"><b>${T("mnTunasSays")}</b><ul>${tips}</ul></div></div>
      ${bars ? `<h4>${T("mnWhere")}</h4><ul class="mn-cbars">${bars}</ul>` : ""}</section>`;
  // Spends grouped by day (newest first), each day with its own total, so a busy day reads at a glance.
  const base = moneyKeyDate(k), todayD = new Date(), days = {};
  R.items.forEach((x, i) => (days[x.d] ||= []).push({ x, i }));
  const dayName = n => { const d = new Date(base.getFullYear(), base.getMonth(), n), y = new Date(todayD); y.setDate(y.getDate() - 1);
    return d.toDateString() === todayD.toDateString() ? T("mnToday") : d.toDateString() === y.toDateString() ? T("mnYesterday") : d.toLocaleDateString(locale(), { weekday: "short", day: "numeric", month: "short" }); };
  const rows = Object.keys(days).map(Number).sort((a, b) => b - a).map(n => { const list = days[n].sort((a, b) => b.i - a.i), tot = list.reduce((s2, y) => s2 + y.x.a, 0);
    return `<li class="mn-day"><div class="mn-day-h"><b>${esc(dayName(n))}</b><span>${f(tot)}</span></div><ul>${list.map(({ x }) => {
      const C = MONEY_CATS.find(c => c.id === x.c), t = x.n || moneyCatName(x.c);
      // Tap a spend to fix it (amount, category, day, note) or delete it, in the same sheet as adding.
      return `<li style="--c:var(${C.c})"><button class="mn-row" type="button" data-mnedit="${esc(x.id)}" aria-label="${esc(T("mnEditA", t, moneyFmt(x.a)))}"><span class="mn-ce" aria-hidden="true">${I[C.i]}</span><span class="mn-lt"><b>${esc(t)}</b>${x.n ? `<small>${esc(moneyCatName(x.c))}</small>` : ""}</span>
        <b class="mn-la">${f(x.a)}</b><span class="chev" aria-hidden="true"></span></button></li>`; }).join("")}</ul></li>`; }).join("");
  const list = `<section class="mn-list" aria-labelledby="mnListT"><div class="me-th"><h3 id="mnListT">${T("mnSpends")}</h3><span>${R.items.length}</span></div>
      ${rows ? `<ul class="mn-days">${rows}</ul>` : `<p class="mn-help">${T("mnNoSpends")}</p>`}</section>`;
  const past = Object.keys(m.m).filter(x => x !== k).sort().reverse().slice(0, 12).map(x => { const P = moneyReport(x);
    return `<li><button type="button" class="mn-past-b" data-mnmonth="${x}"><b>${esc(moneyMonthName(x))}</b><span>${T("mnPastLine", f(P.spent), P.inc ? f(P.inc) : "")}</span><span class="chev" aria-hidden="true"></span></button></li>`; }).join("");
  body.innerHTML = `<div class="mn">
    <div class="mn-month"><button class="mn-arrow" type="button" data-mn="prev" aria-label="${T("mnPrev")}"><span class="chev l" aria-hidden="true"></span></button>
      <h3 id="mnMonthT">${esc(moneyMonthName(k))}</h3>
      <button class="mn-arrow" type="button" data-mn="next" aria-label="${T("mnNext")}" ${k >= nowK ? "disabled" : ""}><span class="chev" aria-hidden="true"></span></button></div>
    ${k !== nowK ? `<button class="linkish mn-now" type="button" data-mn="now">${T("mnBackNow")}</button>` : ""}
    ${m.cur ? "" : `<section class="card mn-first" aria-labelledby="mnFirstT"><h3 id="mnFirstT">${T("mnCurQ")}</h3><p class="mn-help">${T("mnCurQSub")}</p>
      <div class="mn-quick">${moneyQuickHTML(cur)}</div>
      <button class="btn ghost small" type="button" data-mn="cur">${T("mnCurOther")}</button></section>`}
    ${sum}${add}${report}${list}
    ${past ? `<section class="mn-past" aria-labelledby="mnPastT"><div class="me-th"><h3 id="mnPastT">${T("mnPast")}</h3></div><ul>${past}</ul></section>` : ""}
    <p class="mn-priv">${T("mnPriv")}</p></div>`;
  if (keep) body.scrollTop = top;
}

/* ---------- Add a spend sheet ----------
   A small sheet over Money: the amount first with the keypad open, a 4 x 2 grid of categories (most-used first; picking
   one keeps the amount), then one line for the day and an optional note. Amount, category, Save = 3 taps. */
const mnSheet = () => $("mnSheet");
function moneyCatOrder() {
  const n = {}; Object.values(moneyState().m).forEach(mo => (mo.x || []).forEach(x => { n[x.c] = (n[x.c] || 0) + 1; }));
  return [...MONEY_CATS].sort((a, b) => (n[b.id] || 0) - (n[a.id] || 0) || MONEY_CATS.indexOf(a) - MONEY_CATS.indexOf(b));
}
function moneyDefaultDay(k) { const now = new Date(); return k === moneyKey(now) ? now.getDate() : moneyDays(k); }
function moneyDayLabel(k, n) {
  const base = moneyKeyDate(k), d = new Date(base.getFullYear(), base.getMonth(), n), now = new Date(), y = new Date(now); y.setDate(y.getDate() - 1);
  return d.toDateString() === now.toDateString() ? T("mnToday") : d.toDateString() === y.toDateString() ? T("mnYesterday") : d.toLocaleDateString(locale(), { weekday: "short", day: "numeric", month: "short" });
}
function moneySheetOpen(editId) {
  const k = MN.month, cur = moneyCur(), cats = moneyCatOrder();
  const ed = editId ? ((moneyState().m[k] || {}).x || []).find(x => x.id === editId) : null; if (editId && !ed) return;
  MN.adding = ed ? { day: ed.d, more: false, id: ed.id, note: ed.n, fresh: true } : { day: moneyDefaultDay(k), more: false };
  if (ed) MN.cat = ed.c;
  if (!cats.some(c => c.id === MN.cat)) MN.cat = cats[0].id;
  let el = mnSheet(); if (!el) { el = document.createElement("div"); el.id = "mnSheet"; el.className = "mn-sheet-wrap"; document.body.appendChild(el); }
  el.innerHTML = `<div class="mn-sheet-scrim" data-mns="close"></div>
    <div class="mn-sheet" role="dialog" aria-modal="true" aria-labelledby="mnsT">
      <div class="mn-sheet-h"><h3 id="mnsT">${T(ed ? "mnEditT" : "mnAddT")}</h3><button class="x" type="button" data-mns="close" aria-label="${T("close")}">${I.x}</button></div>
      <div class="mn-amt big"><span class="mn-sym" aria-hidden="true">${esc(moneySym(cur))}</span><label class="sr" for="mnAmt">${T("mnAmt")}</label>
        <input class="field" id="mnAmt" inputmode="none" enterkeyhint="done" autocomplete="off" placeholder="${moneyDigits(cur) ? "0.00" : "0"}" value="${ed ? esc(moneyPlain(ed.a)) : ""}"></div>
      <div class="mn-grid" role="group" aria-label="${T("mnCat")}">${cats.map(c => `<button type="button" class="mn-tile" data-mncat="${c.id}" aria-pressed="${MN.cat === c.id}" style="--c:var(${c.c})"><span aria-hidden="true">${I[c.i]}</span><b>${esc(moneyCatName(c.id))}</b><i class="mn-tick" aria-hidden="true">${I.check}</i></button>`).join("")}</div>
      <div class="mn-more" id="mnMore">${moneyMoreHTML(k)}</div>
      ${moneyPadHTML(cur)}
      <button class="btn mn-save" type="button" data-mns="save"${ed ? "" : " disabled"}>${T("mnSave")}</button>
      ${ed ? `<button class="linkish mn-sheet-del" type="button" data-mns="del">${I.x}${T("mnDelBtn")}</button>` : ""}
    </div>`;
  el.hidden = false; document.body.classList.add("mn-open");
  requestAnimationFrame(() => { el.classList.add("show"); const f = $("mnAmt"); if (f) { f.focus({ preventScroll: true }); if (ed) f.select(); } });
}
function moneyMoreHTML(k) {
  const A = MN.adding; if (!A) return "";
  // Folded to one line until tapped (also when fixing a spend), so the sheet and its Save fit on small phones.
  if (!A.more) return `<button class="linkish mn-more-b" type="button" data-mns="more">${esc(moneyDayLabel(k, A.day))} · ${A.note ? esc(A.note) : T("mnAddNote")}</button>`;
  const days = Array.from({ length: k === moneyKey(new Date()) ? new Date().getDate() : moneyDays(k) }, (_, i) => i + 1).reverse();
  return `<label class="mn-lab" for="mnDay">${T("mnDay")}</label><select class="field" id="mnDay">${days.map(n => `<option value="${n}"${n === A.day ? " selected" : ""}>${esc(moneyDayLabel(k, n))}</option>`).join("")}</select>
    <label class="sr" for="mnNote">${T("mnNotePh")}</label><input class="field" id="mnNote" maxlength="${MONEY_NOTE}" enterkeyhint="done" autocomplete="off" placeholder="${T("mnNotePh")}" value="${esc(A.note || "")}">`;
}
// The sheet's own number pad: the phone keyboard stays closed for the amount (the field uses inputmode="none"), so the
// whole sheet stays on screen. A physical keyboard still types into the field. Currencies without cents get 000 instead of a dot.
function moneyPadHTML(cur) {
  const last = moneyDigits(cur) ? "." : "000", keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", last, "0", "back"];
  return `<div class="mn-pad" role="group" aria-label="${T("mnAmt")}">${keys.map(k => `<button type="button" class="mn-key${k === "back" ? " back" : ""}" data-mnk="${k}"${k === "back" ? ` aria-label="${T("mnBack")}"` : ""}>${k === "back" ? I.backspace : k}</button>`).join("")}</div>`;
}
function moneyPadKey(k) {
  const f = $("mnAmt"); if (!f) return; const cur = moneyCur(), dg = moneyDigits(cur);
  let v = MN.adding && MN.adding.fresh ? "" : f.value; if (MN.adding) MN.adding.fresh = false; // editing: the first key replaces the old amount
  if (k === "back") v = v.slice(0, -1);
  else if (k === ".") { if (!v.includes(".") && dg) v = (v || "0") + "."; }
  else { const dec = v.split(".")[1]; if (dec != null && dec.length >= dg) return; if (v.replace(/\D/g, "").length + k.length > 12) return; v = v === "0" && k !== "000" ? k : v + k; if (/^0+$/.test(v)) v = "0"; }
  f.value = v; buzz(5); moneySheetSync();
}
function moneySheetClose() {
  const el = mnSheet(); if (!el || !MN.adding) return; MN.adding = null;
  el.classList.remove("show"); document.body.classList.remove("mn-open");
  setTimeout(() => { if (!MN.adding) { el.hidden = true; el.innerHTML = ""; } }, 220);
  const b = $("shBody").querySelector(MN.from ? `[data-mnedit="${MN.from}"]` : '[data-mn="addOpen"]') || $("shBody").querySelector('[data-mn="addOpen"]'); MN.from = null; b && b.focus({ preventScroll: true });
}
function moneySheetSync() { const s = mnSheet() && mnSheet().querySelector(".mn-save"), f = $("mnAmt"); if (s && f) s.disabled = !f.value.trim(); }

function moneyAdd() {
  const m = moneyState(), cur = moneyCur(), a = moneyParse($("mnAmt").value, cur);
  if (!(a > 0) || a > MONEY_MAX) { toast(T("mnBadAmt"), "x"); $("mnAmt").focus(); return; }
  const k = MN.month, mo = (m.m[k] ||= { x: [] }); mo.x ||= [];
  if (mo.x.length >= MONEY_ITEMS) return void toast(T("mnFull", MONEY_ITEMS), "x");
  const dayEl = $("mnDay"), noteEl = $("mnNote");
  const d = Math.min(moneyDays(k), Math.max(1, dayEl ? +dayEl.value || 1 : MN.adding ? MN.adding.day : moneyDefaultDay(k)));
  const n = noteEl ? noteEl.value.trim().slice(0, MONEY_NOTE) : (MN.adding && MN.adding.note) || "", editId = MN.adding && MN.adding.id;
  if (editId) { // fixing a spend: change it in place, keep its id
    const x = mo.x.find(y => y.id === editId); if (!x) return moneySheetClose();
    const was = { ...x }; Object.assign(x, { a, c: MN.cat, n, d });
    if (!save()) { Object.assign(x, was); return; }
    MN.from = editId; moneySheetClose(); sfx("ding"); buzz(10); renderMoney(true);
    if (MN.toast) { MN.toast.dataset.gone = 1; clearTimeout(MN.toast._out); MN.toast.remove(); }
    MN.toast = toast(T("mnFixed"), "check"); return;
  }
  const x = { id: moneyId(), a, c: MN.cat, n, d };
  mo.x.push(x); if (!m.cur) m.cur = cur;
  if (!save()) { mo.x.pop(); return; }
  moneySheetClose(); sfx("pop"); buzz(10); renderMoney(true);
  // One "Added" toast at a time: logging several spends in a row replaces it instead of stacking toasts over the page.
  if (MN.toast) { MN.toast.dataset.gone = 1; clearTimeout(MN.toast._out); MN.toast.remove(); }
  MN.toast = toast(T("mnAdded", esc(moneyFmt(a)), esc(moneyCatName(x.c))), "check");
}
function moneyDelete(id) {
  const m = moneyState(), k = MN.month, mo = m.m[k]; if (!mo || !mo.x) return;
  const i = mo.x.findIndex(x => x.id === id); if (i < 0) return;
  const [x] = mo.x.splice(i, 1); save(); sfx("undo"); renderMoney(true);
  offerUndo(T("mnDeleted"), () => { const s = moneyState(), o = (s.m[k] ||= { x: [] }); o.x ||= []; o.x.splice(Math.min(i, o.x.length), 0, x); save(); if (sheetId === "money") renderMoney(true); });
}
function moneySetInc(v) {
  const m = moneyState(), cur = moneyCur(), k = MN.month, raw = String(v || "").trim();
  const a = raw ? moneyParse(raw, cur) : 0;
  if (raw && (!(a > 0) || a > MONEY_MAX)) { toast(T("mnBadAmt"), "x"); return renderMoney(true); }
  const mo = (m.m[k] ||= { x: [] }); if (a) mo.inc = a; else delete mo.inc;
  if (!m.cur) m.cur = cur;
  if (save()) { sfx("ding"); toast(T("mnIncSaved"), "check"); MN.editInc = false; }
  moneyState(); renderMoney(true);
}

$("shBody").addEventListener("click", e => {
  if (e.target.closest("[data-mnopen]")) { audio(); return openSheet("money"); }
  if (sheetId !== "money") return;
  const pick = e.target.closest("[data-mncur],[data-mnset]"); if (pick) return moneyCurSet(pick.dataset.mncur || pick.dataset.mnset);
  const ed = e.target.closest("[data-mnedit]"); if (ed) { audio(); return moneySheetOpen(ed.dataset.mnedit); }
  const mo = e.target.closest("[data-mnmonth]"); if (mo) { MN.month = mo.dataset.mnmonth; renderMoney(false); $("shBody").scrollTop = 0; return; }
  const b = e.target.closest("[data-mn]"); if (!b) return;
  const a = b.dataset.mn;
  if (a === "addOpen") { audio(); sfx("pop"); return moneySheetOpen(); }
  if (a === "editInc") { MN.editInc = true; renderMoney(true); const f = $("mnInc"); if (f) { f.focus(); f.select(); } return; }
  if (a === "cur") { MN.top = $("shBody").scrollTop; MN.picking = true; audio(); sfx("pop"); renderMoneyCur(); const q = $("mnCurQ"); if (q && matchMedia("(pointer:fine)").matches) q.focus({ preventScroll: true }); return; }
  if (a === "curBack") return moneyCurClose();
  if (a === "prev" || a === "next" || a === "now") {
    const nowK = moneyKey(new Date());
    MN.month = a === "now" ? nowK : moneyShift(MN.month || nowK, a === "prev" ? -1 : 1);
    if (MN.month > nowK) MN.month = nowK; if (MN.month < "2000-01") MN.month = "2000-01";
    sfx("pop"); renderMoney(true);
  }
});
$("shBody").addEventListener("change", e => {
  if (sheetId !== "money") return;
  if (e.target.id === "mnInc") return moneySetInc(e.target.value);
});
$("shBody").addEventListener("input", e => { if (sheetId === "money" && e.target.id === "mnCurQ") moneyCurFilter(e.target.value); });
// The add sheet sits outside the page (on body), so it has its own listeners.
document.addEventListener("click", e => {
  const el = mnSheet(); if (!el || !MN.adding || !el.contains(e.target)) return;
  const kp = e.target.closest("[data-mnk]"); if (kp) return moneyPadKey(kp.dataset.mnk);
  const c = e.target.closest("[data-mncat]");
  if (c) { MN.cat = c.dataset.mncat; buzz(8); el.querySelectorAll("[data-mncat]").forEach(b => b.setAttribute("aria-pressed", b === c)); const f = $("mnAmt"); if (f && !f.value) f.focus({ preventScroll: true }); return; }
  const b = e.target.closest("[data-mns]"); if (!b) return;
  const a = b.dataset.mns;
  if (a === "close") return moneySheetClose();
  if (a === "save") return moneyAdd();
  if (a === "del") { const id = MN.adding && MN.adding.id; moneySheetClose(); if (id) moneyDelete(id); return; }
  if (a === "more") { MN.adding.more = true; $("mnMore").innerHTML = moneyMoreHTML(MN.month); const n = $("mnNote"); n && n.focus({ preventScroll: true }); }
});
document.addEventListener("input", e => { if (MN.adding && e.target.id === "mnAmt") { MN.adding.fresh = false; moneySheetSync(); } });
// When the phone keyboard is open for the note, lift the sheet above it (phones that overlay the keyboard instead of
// shrinking the page, like iPhone). Chrome on Android shrinks the page itself (interactive-widget=resizes-content).
if (window.visualViewport) { const kb = () => { const el = mnSheet(); if (!el) return; const v = visualViewport, gap = Math.max(0, window.innerHeight - v.height - v.offsetTop);
  el.style.setProperty("--kb", gap + "px"); }; visualViewport.addEventListener("resize", kb); visualViewport.addEventListener("scroll", kb); }
document.addEventListener("change", e => { if (MN.adding && e.target.id === "mnDay") MN.adding.day = +e.target.value || MN.adding.day; });
document.addEventListener("keydown", e => {
  if (!MN.adding) return;
  if (e.key === "Escape") { e.stopPropagation(); e.preventDefault(); return moneySheetClose(); }
  if (e.key === "Enter" && (e.target.id === "mnAmt" || e.target.id === "mnNote")) { e.preventDefault(); if ($("mnAmt").value.trim()) moneyAdd(); }
}, true);
$("shBody").addEventListener("keydown", e => {
  if (sheetId !== "money" || e.key !== "Enter") return;
  if (e.target.id === "mnInc") { e.preventDefault(); e.target.blur(); }
});
