/* Tunas Routine — Money: check a bank statement.
   The player picks their bank's PDF e-statement (Maybank, CIMB, Bank Islam / BSN and most others that print one line per
   transaction) or a CSV export from online banking. A PDF is read on the phone with pdf.js (vendor/pdfjs, loaded only
   here), a CSV with the small reader below. Neither is uploaded or stored.
   Tunas finds the money going out, matches it against the spends already in Money (same amount, within 3 days) and lists
   the ones that are missing, each ticked, with a guessed category. Nothing is added until the player taps Add.
   Only the spends they add are saved, the same way as typing them in (store.money). */

const ST = { step: "", file: null, csv: null, pass: "", rows: null, month: "", inc: 0, busy: false, wrong: false };
const ST_MAX_BYTES = 20e6, ST_DAYS = 3;

/* ---------- Reading the PDF ---------- */
let stPdf = null;
async function stLoadPdf() {
  if (stPdf) return stPdf;
  const lib = await import("./vendor/pdfjs/pdf.min.js");
  lib.GlobalWorkerOptions.workerSrc = new URL("vendor/pdfjs/pdf.worker.min.js", location.href).href;
  return (stPdf = lib);
}
// Every text item with its position, grouped into lines (same page, about the same height), left to right.
async function stLines(data, password) {
  const lib = await stLoadPdf();
  const doc = await lib.getDocument({ data, password, isEvalSupported: false, disableFontFace: true, useSystemFonts: false, stopAtErrors: false }).promise;
  const lines = [];
  for (let p = 1; p <= Math.min(doc.numPages, 40); p++) {
    const page = await doc.getPage(p), tc = await page.getTextContent(), rows = [];
    tc.items.forEach(it => { const str = (it.str || "").trim(); if (!str) return;
      const x = it.transform[4], y = it.transform[5], w = it.width || 0;
      let r = rows.find(r => Math.abs(r.y - y) < 3); if (!r) rows.push(r = { y, items: [] });
      // One text run can hold several words ("02/12/2026 09:12:44"): split it, placing each word by its share of the width.
      let at = 0; str.split(/\s+/).forEach(s => { const i = str.indexOf(s, at); at = i + s.length;
        r.items.push({ s, x: x + w * (i / str.length), w: w * (s.length / str.length) }); }); });
    rows.sort((a, b) => b.y - a.y).forEach(r => { r.items.sort((a, b) => a.x - b.x); lines.push({ page: p, y: r.y, items: r.items, text: r.items.map(i => i.s).join(" ") }); });
  }
  doc.destroy();
  return lines;
}

/* ---------- Finding the transactions ---------- */
const ST_MON = { jan: 1, feb: 2, mar: 3, apr: 4, may: 5, mei: 5, jun: 6, jul: 7, aug: 8, ogo: 8, sep: 9, oct: 10, okt: 10, nov: 11, dec: 12, dis: 12 };
const ST_AMT = /^(?:RM|MYR)?\s?(\d{1,3}(?:,\d{3})*|\d+)\.(\d{2})\s?([+-]|CR|DR)?$/i;
const ST_SKIP = /(beginning|opening|ending|closing|brought forward|carried forward|b\/f|c\/f|total|jumlah|baki (awal|akhir|bawa)|balance b|balance c|page \d|muka surat)/i;
// A date at the start of a line: 01/12/26, 01/12/2026, 01-12-2026, 01/12, 01 Dec 2026, 01DEC, 2026-12-01.
function stDate(tokens, ctx) {
  const a = tokens[0] || "", b = tokens[1] || "", c = tokens[2] || "";
  let m = a.match(/^(\d{4})[\/.-](\d{1,2})[\/.-](\d{1,2})$/); // 2026-12-01 (CSV exports)
  if (m) return stMk(+m[3], +m[2], m[1], ctx, 1);
  m = a.match(/^(\d{1,2})[\/.-](\d{1,2})(?:[\/.-](\d{2,4}))?$/);
  if (m) return stMk(+m[1], +m[2], m[3], ctx, 1);
  m = a.match(/^(\d{1,2})([A-Za-z]{3})(\d{2,4})?$/);
  if (m && ST_MON[m[2].toLowerCase()]) return stMk(+m[1], ST_MON[m[2].toLowerCase()], m[3], ctx, 1);
  if (/^\d{1,2}$/.test(a) && ST_MON[b.slice(0, 3).toLowerCase()] && /^[A-Za-z]{3,}$/.test(b)) {
    const y = /^\d{4}$/.test(c) ? c : null; return stMk(+a, ST_MON[b.slice(0, 3).toLowerCase()], y, ctx, y ? 3 : 2); }
  return null;
}
function stMk(d, mo, y, ctx, used) {
  if (!(d >= 1 && d <= 31 && mo >= 1 && mo <= 12)) return null;
  let yr = y ? +y : ctx.year; if (yr < 100) yr += 2000;
  if (!y && ctx.month && mo > ctx.month + 1) yr -= 1; // a December line on a January statement
  return { y: yr, m: mo, d, used };
}
const stNum = t => { const m = t.match(ST_AMT); return m ? +(m[1].replace(/,/g, "") + "." + m[2]) : null; };
// The statement's year and month, from its header (Statement Date / Tarikh Penyata), else the month on screen.
function stContext(lines, fallbackKey) {
  const [fy, fm] = fallbackKey.split("-").map(Number), ctx = { year: fy, month: fm };
  for (const l of lines.slice(0, 40)) {
    if (!/(statement|penyata|tarikh|date|period|tempoh)/i.test(l.text)) continue;
    const m = l.text.match(/(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{2,4})/) || l.text.match(/(\d{1,2})\s+([A-Za-z]{3,})\s+(\d{4})/);
    if (!m) continue;
    const mo = /^\d+$/.test(m[2]) ? +m[2] : ST_MON[m[2].slice(0, 3).toLowerCase()];
    if (mo) { ctx.year = +m[3] < 100 ? 2000 + +m[3] : +m[3]; ctx.month = mo; break; }
  }
  return ctx;
}
// Column headings for banks that print money out and money in in separate columns (CIMB, Bank Islam, BSN).
function stColumns(lines) {
  for (const l of lines.slice(0, 80)) {
    const out = l.items.find(i => /^(debit|withdrawals?|keluar|pengeluaran|debit\s*\(rm\))$/i.test(i.s)), inn = l.items.find(i => /^(credit|deposits?|masuk|kredit|simpanan|credit\s*\(rm\))$/i.test(i.s));
    if (out && inn) return { out: out.x + out.w / 2, inn: inn.x + inn.w / 2 };
  }
  return null;
}
function stParse(lines, fallbackKey) {
  const ctx = stContext(lines, fallbackKey), cols = stColumns(lines), out = [];
  let bal = null, cur = null;
  const openM = lines.find(l => /(beginning|opening) balance|baki (awal|bawa)/i.test(l.text));
  if (openM) { const n = openM.items.map(i => stNum(i.s)).filter(v => v != null); if (n.length) bal = n[n.length - 1]; }
  for (const l of lines) {
    const toks = l.items.map(i => i.s), dt = stDate(toks, ctx);
    const amts = l.items.map((i, k) => ({ k, v: stNum(i.s), raw: i.s, x: i.x + i.w / 2 })).filter(a => a.v != null);
    if (dt && amts.length && !ST_SKIP.test(l.text)) {
      // Skip a second (value) date, then the words up to the first amount are the description.
      let from = dt.used; if (toks[from] && stDate([toks[from]], ctx)) from++;
      const desc = toks.slice(from, amts[0].k).filter(t => !/^\d{2}:\d{2}(:\d{2})?$/.test(t)).join(" ");
      const last = amts[amts.length - 1], hasBal = amts.length >= 2, amt = hasBal ? amts[amts.length - 2] : amts[0];
      const nextBal = hasBal ? last.v : null;
      let dir = null; const sign = (amt.raw.match(/([+-]|CR|DR)$/i) || [])[1] || (toks[amt.k + 1] || "").match(/^(CR|DR)$/i)?.[1];
      if (sign) dir = /^(-|DR)$/i.test(sign) ? "out" : "in";
      else if (cols) dir = Math.abs(amt.x - cols.out) < Math.abs(amt.x - cols.inn) ? "out" : "in";
      if (bal != null && nextBal != null) { const delta = +(nextBal - bal).toFixed(2); // the running balance settles it when it adds up
        if (Math.abs(Math.abs(delta) - amt.v) < 0.005) dir = delta < 0 ? "out" : "in"; }
      if (nextBal != null) bal = nextBal;
      cur = { y: dt.y, m: dt.m, d: dt.d, a: amt.v, dir: dir || "out", desc };
      out.push(cur); continue;
    }
    // A line with no date and no amount right under a transaction continues its description (Maybank prints the shop there).
    if (cur && !dt && !amts.length && cur.more !== 2 && !ST_SKIP.test(l.text) && l.text.length < 80 && !/(date|tarikh|description|keterangan|balance|baki)/i.test(l.text)) {
      cur.desc = (cur.desc + " " + l.text).trim(); cur.more = (cur.more || 0) + 1;
    } else if (dt || amts.length) cur = null;
  }
  return out.filter(r => r.a > 0).map(r => ({ ...r, raw: r.desc, desc: stClean(r.desc) }));
}
// Bank words that don't help ("SALE DEBIT", "DEBIT CARD", reference numbers) are dropped so the shop's name is left.
// DuitNow QR and FPX labels (Bank Islam, Maybank) go too: "GERAI MAK TEH DuitNow QR POS" keeps just "GERAI MAK TEH".
function stClean(s) {
  return s.replace(/\(debit\)|\s-\s?sa\b/gi, " ")
    .replace(/\b(sale debit|debit card|pos debit|card purchase|fpx payment|ib fpx|fpx|duitnow qr|duitnow|qr pos|qr p2p|p2p|mydebit sa purchase|sa purchase|bidc rtl post non us|rtl post|non us|purchase|pembelian|transaksi|trx|pos|mydebit|visa|mastercard)\b/gi, " ")
    .replace(/\b[A-Z0-9]*\d{6,}[A-Z0-9]*\b/g, " ").replace(/\*/g, " ").replace(/\s{2,}/g, " ").trim().slice(0, 60);
}

/* ---------- Reading a CSV export ---------- */
// Comma, semicolon or tab separated, with quotes. The header row names the columns (English or Malay); money out is a
// Debit / Withdrawal column, or a single Amount column where out is negative or marked DR.
function stCsvRows(text) {
  const first = text.split(/\r?\n/).find(l => l.trim()) || "", sep = [",", ";", "\t"].sort((a, b) => first.split(b).length - first.split(a).length)[0];
  const rows = []; let row = [], cell = "", q = false;
  for (let i = 0; i < text.length; i++) { const ch = text[i];
    if (q) { if (ch === '"') { if (text[i + 1] === '"') { cell += '"'; i++; } else q = false; } else cell += ch; continue; }
    if (ch === '"') q = true; else if (ch === sep) { row.push(cell.trim()); cell = ""; }
    else if (ch === "\n" || ch === "\r") { if (ch === "\r" && text[i + 1] === "\n") i++; row.push(cell.trim()); if (row.some(Boolean)) rows.push(row); row = []; cell = ""; }
    else cell += ch; }
  row.push(cell.trim()); if (row.some(Boolean)) rows.push(row);
  return rows;
}
function stCsv(text, fallbackKey) {
  const rows = stCsvRows(text.replace(/^\uFEFF/, "")), find = (h, re) => h.findIndex(c => re.test(c));
  const hi = rows.findIndex(r => r.some(c => /date|tarikh/i.test(c)) && r.some(c => /debit|withdraw|amount|amaun|jumlah|keluar|credit|kredit/i.test(c)));
  if (hi < 0) return [];
  // Money columns: "Debit" / "Withdrawal" and "Credit" / "Deposit", or one signed amount ("Amount", "Transaction Amount").
  const money = /debit|withdraw|keluar|pengeluaran|money out|credit|kredit|deposit|masuk|simpanan|money in|amount|amaun|jumlah|balance|baki/i;
  const h = rows[hi], isCol = (c, re) => re.test(c) && !/desc|keterangan|butiran/i.test(c);
  // Words: the shop or person (Merchant, Payee, or the first Reference column, which Bank Islam fills with the shop) and
  // the description. Only the first Reference column is used: a second one holds numbers or the card holder's name.
  const firstRef = h.findIndex(c => /ref/i.test(c) && !money.test(c));
  const desc = h.map((c, i) => i).filter(i => !money.test(h[i]) && !/date|tarikh|time|masa/i.test(h[i])
    && (i === firstRef || (!/ref/i.test(h[i]) && /desc|detail|particular|keterangan|butiran|merchant|payee|remark|transaction/i.test(h[i]))));
  const ix = { date: find(h, /date|tarikh/i), desc: [...desc.filter(i => i === firstRef || /merchant|payee/i.test(h[i])), ...desc.filter(i => i !== firstRef && !/merchant|payee/i.test(h[i]))],
    out: h.findIndex(c => isCol(c, /debit|withdraw|keluar|pengeluaran|money out/i)), inn: h.findIndex(c => isCol(c, /credit|kredit|deposit|masuk|simpanan|money in/i)),
    amt: h.findIndex(c => isCol(c, /amount|amaun|jumlah/i) && !/balance|baki/i.test(c)) };
  const [fy, fm] = fallbackKey.split("-").map(Number), ctx = { year: fy, month: fm };
  const num = v => { if (!v) return null; const t = v.replace(/rm|myr|\s/gi, ""), neg = /^-|^\(|DR$|-$/i.test(t), m = t.replace(/[^\d.,]/g, "").replace(/,(?=\d{3}(\D|$))/g, "").replace(",", ".");
    const n = parseFloat(m); return Number.isFinite(n) && n > 0 ? { v: Math.round(n * 100) / 100, neg } : null; };
  const out = [];
  for (const r of rows.slice(hi + 1)) {
    const dcell = (r[ix.date] || "").split(/[ T]/), dt = stDate(dcell[0] && /[A-Za-z]/.test(dcell[1] || "") ? dcell : [dcell[0]], ctx); if (!dt) continue;
    const desc = ix.desc.map(i => r[i]).filter(Boolean).join(" ");
    let a = null, dir = "out";
    if (ix.out >= 0 || ix.inn >= 0) { const o = num(r[ix.out]), n = num(r[ix.inn]); if (o) a = o.v; else if (n) { a = n.v; dir = "in"; } }
    if (a == null && ix.amt >= 0) { const v = num(r[ix.amt]); if (v) { a = v.v; dir = v.neg || /\bDR\b/i.test(r.join(" ")) ? "out" : /^\+/.test((r[ix.amt] || "").trim()) || /\bCR\b/i.test(r.join(" ")) ? "in" : "out"; } }
    if (a == null || ST_SKIP.test(desc)) continue;
    out.push({ y: dt.y, m: dt.m, d: dt.d, a, dir, raw: desc, desc: stClean(desc) });
  }
  return out;
}

/* ---------- Guessing a category ---------- */
const ST_CAT = [
  ["food", /grab ?food|foodpanda|shopee ?food|\bmcd\b|mcdonald|\bkfc\b|starbucks|tealive|\bzus\b|restoran|restaurant|gerai|warung|kedai makan|medan selera|\bnasi\b|mamak|\bcafe\b|\bkopi\b|bakery|marrybrown|pizza|subway|sushi|lotus|mydin|jaya grocer|speedmart|7-eleven|7 eleven|familymart|kk mart|village grocer|giant|econsave|tesco|nsk|grocer/i],
  ["transport", /\bgrab\b|petron|shell|petronas|caltex|\bbhp\b|rapid|\bmrt\b|\blrt\b|\bktm\b|airasia|parking|toll|plus\b|smart ?tag|bolt|maxim|indrive|touch ?n ?go reload/i],
  ["bills", /\btnb\b|tenaga|syabas|air selangor|indah water|unifi|\btm\b|time dotcom|maxis|celcom|digi|u mobile|\byes\b|astro|\brent\b|sewa|insuran|takaful|ptptn|loan|pinjaman|cukai|lhdn|jompay|\bbills?\b/i],
  ["shopping", /shopee|lazada|tiktok|pipo|\bshopping\b|zalora|uniqlo|h&m|ikea|mr\.? ?diy|aeon|parkson|decathlon|tiktok shop/i],
  ["fun", /netflix|spotify|youtube|disney|steam|\bgsc\b|\btgv\b|cinema|playstation|apple\.com|google ?play/i],
  ["health", /guardian|watsons|caring|big pharmacy|farmasi|pharmacy|klinik|clinic|hospital|dental|optical/i],
  ["family", /zakat|sedekah|derma|wakaf|masjid|surau|donation|infaq/i]];
const stCat = s => (ST_CAT.find(([, re]) => re.test(s)) || ["other"])[0];
// Money sent to a person or another account (DuitNow P2P, IBG, transfers): tagged "transfer?" so it's easy to untick.
// A DuitNow QR payment at a shop (POS) is a normal spend.
const stTransfer = s => /transfer|\bibg\b|\bp2p\b|duitnow to|pindahan|fund trf|trf to|giro|\bwise\b/i.test(s);

/* ---------- Matching against Money ---------- */
// A statement line counts as already in Money when a spend has the same amount within 3 days. Each spend matches once.
function stMatch(rows) {
  const m = moneyState(), used = new Set(), keyOf = r => `${r.y}-${pad(r.m)}`;
  return rows.map(r => {
    const near = [-1, 0, 1].map(n => { const d = new Date(r.y, r.m - 1 + n, 1); return moneyKey(d); });
    let hit = null;
    for (const k of near) { const mo = m.m[k]; if (!mo) continue; const base = moneyKeyDate(k);
      for (const x of mo.x || []) { if (used.has(x.id) || Math.abs(x.a - r.a) > 0.005) continue;
        const gap = Math.abs((new Date(base.getFullYear(), base.getMonth(), x.d) - new Date(r.y, r.m - 1, r.d)) / 864e5);
        if (gap <= ST_DAYS) { hit = x; break; } }
      if (hit) break; }
    if (hit) used.add(hit.id);
    return { ...r, k: keyOf(r), have: !!hit, pick: !hit, c: stCat(r.desc), tr: stTransfer(r.raw || r.desc) };
  });
}

/* ---------- Screens (inside Money) ---------- */
function stOpen() { Object.assign(ST, { step: "pick", file: null, pass: "", rows: null, busy: false, wrong: false }); renderStatement(); }
function stClose() { ST.step = ""; ST.file = null; ST.pass = ""; ST.rows = null; renderMoney(false); }
function renderStatement() {
  const body = $("shBody"), f = n => esc(moneyFmt(n));
  $("shHead").innerHTML = sheetHead("star", T("stTitle"), T("stSub"), null, "--gold");
  $("shHead").querySelector(".sh-ico").innerHTML = I.file; $("shClose").onclick = stClose;
  $("shHead").querySelector("#shClose").hidden = false;
  let h = "";
  if (ST.step === "pick" || ST.step === "pass") {
    h = `<section class="card st-card"><h3>${T("stPickT")}</h3><p class="mn-help">${T("stPickHelp")}</p>
      ${ST.step === "pass" ? `<label class="mn-lab" for="stPass">${T(ST.wrong ? "stPassWrong" : "stPassQ")}</label>
        <input class="field" id="stPass" type="password" autocomplete="off" enterkeyhint="go" placeholder="${T("stPassPh")}">
        <button class="btn" type="button" data-st="unlock"${ST.busy ? " disabled" : ""}>${ST.busy ? T("stReading") : T("stOpenBtn")}</button>`
      : `<button class="btn" type="button" data-st="file"${ST.busy ? " disabled" : ""}>${ST.busy ? T("stReading") : T("stPickBtn")}</button>`}
      <p class="st-priv">${I.shield}<span>${T("stPriv")}</span></p></section>`;
  } else if (ST.step === "review") {
    const rows = ST.rows, outs = rows.filter(r => r.dir === "out"), miss = outs.filter(r => !r.have), have = outs.filter(r => r.have);
    const picked = miss.filter(r => r.pick), sum = picked.reduce((s, r) => s + r.a, 0);
    const catSel = (r, i) => `<select class="st-cat" data-stcat="${i}" aria-label="${T("mnCat")}">${MONEY_CATS.map(c => `<option value="${c.id}"${c.id === r.c ? " selected" : ""}>${esc(moneyCatName(c.id))}</option>`).join("")}</select>`;
    const day = r => new Date(r.y, r.m - 1, r.d).toLocaleDateString(locale(), { day: "numeric", month: "short" });
    h = `<section class="card st-card"><h3>${T("stFoundT", outs.length)}</h3>
        <p class="st-sum"><span class="st-pill ok">${I.check}${T("stHave", have.length)}</span><span class="st-pill miss">${T("stMiss", miss.length)}</span></p>
        ${ST.inc && Math.abs(ST.inc - (((moneyState().m[ST.month] || {}).inc) || 0)) > 0.005 ? `<p class="mn-help">${T("stIncLine", f(ST.inc))} <button class="linkish" type="button" data-st="inc">${T("stUseInc")}</button></p>` : ""}</section>`;
    if (!outs.length) h += `<p class="mn-help st-none">${T("stNone")}</p>`;
    else if (!miss.length) h += `<p class="q-alldone">${I.check}<span>${T("stAllIn")}</span></p>`;
    else h += `<section class="st-list" aria-labelledby="stMissT"><div class="me-th"><h3 id="stMissT">${T("stMissH")}</h3><button class="linkish" type="button" data-st="all">${T(picked.length === miss.length ? "stNoneBtn" : "stAllBtn")}</button></div>
      <ul>${rows.map((r, i) => r.dir !== "out" || r.have ? "" : `<li class="${r.pick ? "on" : ""}"><label class="st-row"><input type="checkbox" data-stpick="${i}"${r.pick ? " checked" : ""}>
        <span class="st-t"><b>${esc(r.desc || T("stNoDesc"))}</b><small>${esc(day(r))}${r.tr ? ` · <i class="st-tag">${T("stTransfer")}</i>` : ""}</small></span><b class="st-a">${f(r.a)}</b></label>${catSel(r, i)}</li>`).join("")}</ul></section>
      <button class="btn st-add" type="button" data-st="add"${picked.length ? "" : " disabled"}>${T("stAddBtn", picked.length, f(sum))}</button>`;
    if (have.length) h += `<details class="st-have"><summary>${T("stHaveH", have.length)}</summary><ul>${have.map(r => `<li><span>${esc(r.desc || T("stNoDesc"))} · ${esc(day(r))}</span><b>${f(r.a)}</b></li>`).join("")}</ul></details>`;
  }
  body.innerHTML = `<div class="mn st">${h}<button class="linkish mn-back" type="button" data-st="back"><span class="chev l" aria-hidden="true"></span>${T("mnCurBack")}</button></div>`;
}
async function stRead() {
  if (!ST.file && ST.csv == null) return;
  ST.busy = true; renderStatement();
  try {
    const fk = MN.month || moneyKey(new Date());
    const rows = ST.csv != null ? stCsv(ST.csv, fk) : stParse(await stLines(ST.file.slice(0), ST.pass || undefined), fk);
    if (!rows.length) { ST.busy = false; ST.step = "pick"; renderStatement(); return void toast(T("stNoRows"), "x", 6000); }
    // Open the month most of the statement is in, and show only that month's lines.
    const n = {}; rows.forEach(r => { const k = `${r.y}-${pad(r.m)}`; n[k] = (n[k] || 0) + 1; });
    const k = Object.keys(n).sort((a, b) => n[b] - n[a])[0];
    ST.month = k; MN.month = k > moneyKey(new Date()) ? moneyKey(new Date()) : k;
    const inMonth = rows.filter(r => `${r.y}-${pad(r.m)}` === k);
    ST.inc = inMonth.filter(r => r.dir === "in").reduce((s, r) => s + r.a, 0);
    ST.rows = stMatch(inMonth); ST.step = "review"; ST.file = null; ST.csv = null; ST.pass = "";
  } catch (e) {
    if (e && e.name === "PasswordException") { ST.wrong = ST.step === "pass"; ST.step = "pass"; }
    else { ST.step = "pick"; ST.file = null; ST.csv = null; toast(T("stBad"), "x", 6000); if (typeof reportError === "function") try { reportError("statement", e); } catch (x) {} }
  }
  ST.busy = false; renderStatement();
  const p = $("stPass"); if (p) p.focus();
}
function stAdd() {
  const m = moneyState(), cur = moneyCur(), pick = ST.rows.filter(r => r.dir === "out" && !r.have && r.pick); if (!pick.length) return;
  const added = [];
  for (const r of pick) { const mo = (m.m[r.k] ||= { x: [] }); mo.x ||= []; if (mo.x.length >= MONEY_ITEMS) break;
    const x = { id: moneyId(), a: Math.min(r.a, MONEY_MAX), c: r.c, n: (r.desc || "").slice(0, MONEY_NOTE), d: Math.min(moneyDays(r.k), r.d) };
    mo.x.push(x); added.push([r.k, x.id]); }
  if (!m.cur) m.cur = cur;
  if (!save()) { added.forEach(([k, id]) => { const mo = m.m[k]; mo.x = mo.x.filter(y => y.id !== id); }); return; }
  sfx("level"); buzz([15, 30, 15]); stClose();
  offerUndo(T("stAdded", added.length), () => { const s = moneyState(); added.forEach(([k, id]) => { const mo = s.m[k]; if (mo) mo.x = (mo.x || []).filter(y => y.id !== id); }); save(); if (sheetId === "money") renderMoney(true); });
}

$("shBody").addEventListener("click", e => {
  if (sheetId !== "money") return;
  if (e.target.closest("[data-mn='stOpen']")) { audio(); return stOpen(); }
  if (!ST.step) return;
  const b = e.target.closest("[data-st]"); if (!b) return;
  const a = b.dataset.st;
  if (a === "back") return stClose();
  if (a === "file") return stPickFile();
  if (a === "unlock") { const p = $("stPass"); ST.pass = p ? p.value : ""; return stRead(); }
  if (a === "add") return stAdd();
  if (a === "all") { const miss = ST.rows.filter(r => r.dir === "out" && !r.have), on = !miss.every(r => r.pick); miss.forEach(r => r.pick = on); return renderStatement(); }
  if (a === "inc") { moneySetInc(String(Math.round(ST.inc * 100) / 100)); ST.inc = 0; return renderStatement(); }
});
$("shBody").addEventListener("change", e => {
  if (sheetId !== "money" || ST.step !== "review") return;
  const pk = e.target.closest("[data-stpick]"); if (pk) { ST.rows[+pk.dataset.stpick].pick = pk.checked; const top = $("shBody").scrollTop; renderStatement(); $("shBody").scrollTop = top; return; }
  const ct = e.target.closest("[data-stcat]"); if (ct) ST.rows[+ct.dataset.stcat].c = ct.value;
});
$("shBody").addEventListener("keydown", e => { if (sheetId === "money" && ST.step === "pass" && e.key === "Enter" && e.target.id === "stPass") { e.preventDefault(); ST.pass = e.target.value; stRead(); } });
function stPickFile() {
  let inp = $("fileStatement");
  if (!inp) { inp = document.createElement("input"); inp.type = "file"; inp.id = "fileStatement"; inp.accept = "application/pdf,.pdf,text/csv,.csv"; inp.className = "vis-hidden"; inp.tabIndex = -1; inp.setAttribute("aria-hidden", "true"); document.body.appendChild(inp);
    inp.addEventListener("change", () => { const fl = inp.files && inp.files[0]; inp.value = ""; if (!fl) return;
      if (fl.size > ST_MAX_BYTES) return void toast(T("errFileTooBig", ST_MAX_BYTES / 1e6), "x");
      ST.wrong = false;
      if (/\.csv$/i.test(fl.name) || /csv/.test(fl.type)) fl.text().then(t => { ST.csv = t; ST.file = null; stRead(); });
      else fl.arrayBuffer().then(buf => { ST.file = new Uint8Array(buf); ST.csv = null; stRead(); }); }); }
  inp.click();
}
