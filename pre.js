/* প্রাক-প্রাথমিক ৫+ : শিশুর বছরব্যাপী শিখন অগ্রগতির পরিমাপক ছক + মেধা তালিকা */
(function () {
  'use strict';
  const IND = [
    'নিয়মিত বিদ্যালয়ে উপস্থিতি',
    'শরীরের বিভিন্ন অঙ্গ ব্যবহার করে ব্যায়াম, খেলাধুলা ও দৈনন্দিন বিভিন্ন কর্মকাণ্ডে সাবলীল অংশগ্রহণ করে',
    'দৈনন্দিন জীবনে স্বাস্থ্যবিধি অনুশীলন করে',
    'বিপদের উৎসসমূহ চিহ্নিত করে নিরাপদ ও ঝুঁকিমুক্ত থাকার অনুশীলন করে',
    'পারিবারিক ও সামাজিক রীতিনীতি ও জাতীয় ঐতিহ্যের প্রতি শ্রদ্ধাশীল আচরণ প্রদর্শন করে',
    'বিভিন্ন উপায়ে ভাব গ্রহণ ও প্রকাশ করে',
    'তুলনা, অবস্থান, আকার-আকৃতি ও পরিমাপের ধারণা অর্জন করে তা ব্যবহার করতে পারে',
    'দৈনন্দিন জীবনে বিভিন্ন প্রাকৃতিক ঘটনাসমূহ পর্যবেক্ষণ করে সে অনুযায়ী কাজ বা সাড়া প্রদান করতে পারে',
    'দৈনন্দিন ব্যবহার্য প্রযুক্তির নাম ও এদের ব্যবহার সম্পর্কে জেনে তা নিরাপদভাবে ব্যবহার করতে পারে',
    'নিকট পরিবেশের বিভিন্ন উপাদানের প্রতি যত্নশীল আচরণ করতে পারে',
    'পরিস্থিতি অনুযায়ী পরিবারের সদস্য ও বন্ধুদের সাথে আবেগ প্রকাশ ও সাড়া প্রদান করে',
    'সহজলভ্য বিভিন্ন উপাদান দিয়ে বিভিন্ন খেলনা তৈরি করে'
  ];
  const COLS = ['জানুয়ারি', 'ফেব্রুয়ারি', 'মার্চ', 'এপ্রিল', '১ম প্রান্তিক', 'মে', 'জুন', 'জুলাই', 'আগস্ট', '২য় প্রান্তিক', 'সেপ্টেম্বর', 'অক্টোবর', 'নভেম্বর', 'ডিসেম্বর', '৩য় প্রান্তিক'];
  const TERMC = [4, 9, 14];
  const MONTHS = { 1: [0, 1, 2, 3], 2: [5, 6, 7, 8], 3: [0, 1, 2, 3, 5, 6, 7, 8, 10, 11, 12, 13] };
  const KA = 'ক', KHA = 'খ';
  const st = { id: null };
  const $ = id => document.getElementById(id);
  const bn = v => (typeof bnDigits === 'function' ? bnDigits(v) : String(v));
  const esc = s => (typeof escH === 'function' ? escH(s) : String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])));

  function students() {
    return (data.students || []).filter(s => parseInt(s.class) === 0 && s.preAge === '5+' && isActiveStudent(s))
      .sort((a, b) => (parseInt(a.roll) || 0) - (parseInt(b.roll) || 0));
  }
  function sheetOf(id) { return (data.preSheet && data.preSheet[id]) || {}; }
  function setVal(id, r, c, v) {
    if (!data.preSheet) data.preSheet = {};
    const o = data.preSheet[id] || (data.preSheet[id] = {});
    if (v) o[r + '_' + c] = v; else delete o[r + '_' + c];
    if (!Object.keys(o).length) delete data.preSheet[id];
    saveData();
  }

  /* ---------- এন্ট্রি UI ---------- */
  window.preRender = function (root) {
    if (!root) return;
    const list = students();
    if (!list.length) {
      root.innerHTML = '<div class="pre-empty">প্রাক-প্রাথমিক ৫+ -এ কোনো সক্রিয় শিক্ষার্থী নেই। প্রথমে শিক্ষার্থী ব্যবস্থাপনা থেকে শিক্ষার্থী যুক্ত করুন।</div>';
      return;
    }
    if (!list.some(s => s.id === st.id)) st.id = list[0].id;
    const idx = list.findIndex(s => s.id === st.id);
    const s = list[idx], sh = sheetOf(s.id);
    const opt = v => `<option value="${v}"${v === '' ? '' : ''}>${v || '—'}</option>`;
    let rows = '';
    IND.forEach((t, r) => {
      rows += `<tr><td class="pre-sl">${bn(r + 1)}</td><td class="pre-ind">${esc(t)}</td>`;
      COLS.forEach((_, c) => {
        const v = sh[r + '_' + c] || '';
        rows += `<td class="${TERMC.includes(c) ? 'pre-term' : ''}"><select class="pre-sel ${v === KA ? 'ka' : v === KHA ? 'kha' : ''}" data-r="${r}" data-c="${c}">${['', KA, KHA].map(x => `<option value="${x}"${x === v ? ' selected' : ''}>${x || '—'}</option>`).join('')}</select></td>`;
      });
      rows += '</tr>';
    });
    root.innerHTML = `
      <div class="pre-bar">
        <button class="btn btn-secondary btn-sm" id="preP">◀</button>
        <select id="preStu" class="form-select pre-stu">${list.map(x => `<option value="${x.id}"${x.id === st.id ? ' selected' : ''}>রোল ${bn(x.roll)} — ${esc(x.name)}</option>`).join('')}</select>
        <button class="btn btn-secondary btn-sm" id="preN">▶</button>
        <button class="btn btn-primary btn-sm" id="preOne">⬇ এই শিশুর ছক (PDF)</button>
        <button class="btn btn-secondary btn-sm" id="preAll">⬇ সবার ছক (PDF)</button>
      </div>
      <div class="pre-info"><b>শিশুর বছরব্যাপী শিখন অগ্রগতির পরিমাপক ছক</b> — ক = ভালো, খ = উন্নতির প্রয়োজন · মোট ${bn(list.length)} জন (${bn(idx + 1)}/${bn(list.length)})</div>
      <div class="pre-wrap"><table class="pre-tbl"><thead><tr><th>ক্র.</th><th>অগ্রগতি পরিমাপক সূচক</th>${COLS.map((c, i) => `<th class="${TERMC.includes(i) ? 'pre-term' : ''}"><span>${c}</span></th>`).join('')}</tr></thead><tbody>${rows}</tbody></table></div>`;
    const go = d => { st.id = list[(idx + d + list.length) % list.length].id; window.preRender(root); };
    $('preP').onclick = () => go(-1); $('preN').onclick = () => go(1);
    $('preStu').onchange = e => { st.id = e.target.value; window.preRender(root); };
    $('preOne').onclick = () => printSheets([s]);
    $('preAll').onclick = () => printSheets(list);
    root.querySelectorAll('.pre-sel').forEach(el => el.addEventListener('change', () => {
      setVal(st.id, +el.dataset.r, +el.dataset.c, el.value);
      el.className = 'pre-sel ' + (el.value === KA ? 'ka' : el.value === KHA ? 'kha' : '');
    }));
  };

  /* ---------- ছাপা ---------- */
  function schoolHead() {
    const si = (typeof schoolInfo !== 'undefined' && schoolInfo) || {};
    return { name: si.name || '', addr: si.address || '' };
  }
  function cleanup() { setTimeout(() => { const s = $('tempPrintStyle'); if (s) s.remove(); const a = $('printArea'); if (a) a.innerHTML = ''; }, 1000); }
  async function runPrint(html, css, fitSel) {
    if (typeof whenAnnualFontReady === 'function') await whenAnnualFontReady();
    const area = $('printArea'); area.innerHTML = html;
    let style = $('tempPrintStyle'); if (style) style.remove();
    style = document.createElement('style'); style.id = 'tempPrintStyle'; style.textContent = css;
    document.head.appendChild(style);
    area.querySelectorAll(fitSel).forEach(el => {
      let k = 1; el.style.setProperty('--k', '1');
      while ((el.scrollWidth > el.clientWidth + 0.5 || el.scrollHeight > el.clientHeight + 0.5) && k > 0.45) { k -= 0.04; el.style.setProperty('--k', k.toFixed(2)); }
    });
    window.print(); cleanup();
  }
  const FONT = "'AcKalpurush','Kalpurush','Nikosh','Noto Sans Bengali',sans-serif";
  const BASE = (P) => `
    @page { size: A4 portrait; margin: 8mm; }
    html, body { height: auto !important; min-height: 0 !important; overflow: visible !important; margin: 0 !important; background: #fff !important; }
    body > *:not(#printArea) { display: none !important; }
    ${P} { display: block !important; position: static !important; width: 194mm !important; margin: 0 !important; padding: 0 !important; }
    -webkit-print-color-adjust: exact;`;

  function sheetHtml(s) {
    const sh = sheetOf(s.id), h = schoolHead();
    let rows = '';
    IND.forEach((t, r) => {
      rows += `<tr><td class="sl">${bn(r + 1)}</td><td class="ind"><div class="c fit">${esc(t)}</div></td>` +
        COLS.map((_, c) => `<td class="${TERMC.includes(c) ? 'tm' : ''}"><div class="v">${sh[r + '_' + c] || ''}</div></td>`).join('') + '</tr>';
    });
    return `<div class="ps">
      ${h.name ? `<div class="ps-sch"><b>${esc(h.name)}</b>${h.addr ? ' · ' + esc(h.addr) : ''}</div>` : ''}
      <div class="ps-title">শিশুর বছরব্যাপী শিখন অগ্রগতির পরিমাপক ছক</div>
      <div class="ps-line"><span>শিশুর নাম <i>${esc(s.name)}</i></span><span class="rl">রোল <i>${bn(s.roll)}</i></span></div>
      <div class="ps-ins">(নিচের প্রতিটি সূচকের ক্ষেত্রে <b>ক</b> অথবা <b>খ</b> লিখুন। এক্ষেত্রে <b>ক = ভালো</b>, <b>খ = উন্নতির প্রয়োজন</b>)</div>
      <table><colgroup><col style="width:8mm"><col style="width:62mm">${COLS.map(() => '<col>').join('')}</colgroup>
        <thead><tr><th class="sl">ক্র.</th><th class="ihd">অগ্রগতি পরিমাপক সূচক</th>${COLS.map((c, i) => `<th class="${TERMC.includes(i) ? 'tm' : ''}"><div class="rot">${c}</div></th>`).join('')}</tr></thead>
        <tbody>${rows}</tbody></table>
      <div class="ps-note">বি. দ্র: পরের পৃষ্ঠায় ছকে দেওয়া সূচক পরিমাপকের ব্যাখ্যা অনুসরণ করে প্রতিটি সূচকের ক্ষেত্রে 'ক' বা 'খ' লিখতে হবে।</div>
    </div>`;
  }
  function printSheets(list) {
    const P = '#printArea';
    const css = BASE(P) + `
    ${P} .ps { width: 100% !important; font-family: ${FONT} !important; color: #000 !important; }
    ${P} .ps + .ps { page-break-before: always !important; break-before: page !important; }
    ${P} .ps * { font-family: inherit !important; box-sizing: border-box !important; }
    ${P} .ps-sch { text-align: center !important; font-size: 10.5pt !important; margin-bottom: 3px !important; }
    ${P} .ps-title { background: #0e7c86 !important; color: #fff !important; text-align: center !important; font-size: 17pt !important; font-weight: 700 !important; padding: 5px 4px !important; border-radius: 3px !important; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
    ${P} .ps-line { display: flex !important; justify-content: space-between !important; font-size: 13pt !important; margin: 9px 0 5px !important; }
    ${P} .ps-line span { flex: 1 !important; } ${P} .ps-line .rl { flex: 0 0 52mm !important; }
    ${P} .ps-line i { font-style: normal !important; font-weight: 700 !important; display: inline-block !important; border-bottom: 1.3px dotted #000 !important; min-width: 40mm !important; padding: 0 6px !important; }
    ${P} .ps-line .rl i { min-width: 24mm !important; }
    ${P} .ps-ins { font-size: 10.5pt !important; margin-bottom: 6px !important; }
    ${P} .ps table { width: 100% !important; table-layout: fixed !important; border-collapse: collapse !important; }
    ${P} .ps th, ${P} .ps td { border: 1.1px solid #222 !important; padding: 0 !important; text-align: center !important; }
    ${P} .ps th { background: #d9eef0 !important; font-size: 10.5pt !important; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
    ${P} .ps th.ihd { height: 30mm !important; }
    ${P} .ps .tm { background: #8fb3b6 !important; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
    ${P} .ps .rot { writing-mode: vertical-rl !important; transform: rotate(180deg) !important; margin: 0 auto !important; white-space: nowrap !important; font-size: 10pt !important; height: 28mm !important; display: flex !important; align-items: center !important; justify-content: flex-start !important; }
    ${P} .ps td { height: 15mm !important; font-size: 11pt !important; }
    ${P} .ps td.ind { text-align: left !important; }
    ${P} .ps td .c { display: flex !important; align-items: center !important; height: 15mm !important; padding: 1px 4px !important; overflow: hidden !important; font-size: calc(10.5pt * var(--k, 1)) !important; line-height: 1.25 !important; }
    ${P} .ps td .v { font-size: 13pt !important; font-weight: 700 !important; }
    ${P} .ps-note { font-size: 10pt !important; margin-top: 6px !important; }
    `;
    runPrint(list.map(sheetHtml).join(''), css, '.c.fit');
  }

  /* ---------- মেধা তালিকা ---------- */
  function buildMerit(term) {
    const cols = MONTHS[term] || MONTHS[1];
    const peers = students();
    if (!peers.length) { showToast('প্রাক-প্রাথমিক ৫+ -এ কোনো সক্রিয় শিক্ষার্থী নেই', 'warning'); return null; }
    const rows = peers.map(s => {
      const sh = sheetOf(s.id); let ka = 0, kha = 0;
      IND.forEach((_, r) => cols.forEach(c => { const v = sh[r + '_' + c]; if (v === KA) ka++; else if (v === KHA) kha++; }));
      return { s, ka, kha, has: ka + kha > 0, pct: ka + kha ? ka * 100 / (ka + kha) : null };
    });
    const byRoll = (a, b) => (parseInt(a.s.roll) || 0) - (parseInt(b.s.roll) || 0);
    const scored = rows.filter(r => r.has).sort((a, b) => (b.ka - a.ka) || (a.kha - b.kha) || byRoll(a, b));
    let rank = 1;
    scored.forEach((r, i) => { if (i > 0 && (r.ka !== scored[i - 1].ka || r.kha !== scored[i - 1].kha)) rank = i + 1; r.rank = rank; });
    if (!scored.length) { showToast('এই প্রান্তিকে কোনো শিক্ষার্থীর ক/খ এন্ট্রি হয়নি', 'warning'); return null; }
    return { term, peers, list: scored.concat(rows.filter(r => !r.has).sort(byRoll)), total: IND.length * cols.length };
  }
  const cells = r => ({
    rank: r.rank != null ? bn(r.rank) : '—', roll: bn(r.s.roll), name: esc(r.s.name),
    ka: r.has ? bn(r.ka) : '—', kha: r.has ? bn(r.kha) : '—', pct: r.pct == null ? '—' : bn(+r.pct.toFixed(1)) + '%'
  });
  const HEAD = ['মেধাক্রম', 'রোল', 'শিশুর নাম', 'ক সংখ্যা', 'খ সংখ্যা', 'ক-এর হার'];
  const termName = t => (typeof TERM_NAMES !== 'undefined' && TERM_NAMES[t]) || '';

  window.preShowMerit = function (term) {
    const m = buildMerit(term); if (!m) return;
    const body = m.list.map(r => { const c = cells(r); return `<tr class="${r.rank === 1 ? 'top1' : r.rank === 2 ? 'top2' : r.rank === 3 ? 'top3' : ''}"><td class="rk">${c.rank}</td><td>${c.roll}</td><td class="nm">${c.name}</td><td>${c.ka}</td><td>${c.kha}</td><td>${c.pct}</td></tr>`; }).join('');
    $('reportContainer').innerHTML = `<div class="ml-screen">
      <div class="ml-s-head"><b>🏆 মেধা তালিকা — প্রাক-প্রাথমিক (৫+)</b><span>${termName(term)} · মোট সক্রিয় শিশু ${bn(m.peers.length)} জন · সর্বোচ্চ ${bn(m.total)}টি সূচক-ঘর</span></div>
      <div class="ml-s-wrap"><table><thead><tr>${HEAD.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${body}</tbody></table></div></div>`;
  };
  window.prePrintMerit = function (term) {
    const m = buildMerit(term); if (!m) return;
    const h = schoolHead(), ROWS = 22, pages = [];
    for (let i = 0; i < m.list.length; i += ROWS) pages.push(m.list.slice(i, i + ROWS));
    const rowHtml = r => { const c = cells(r); return `<tr><td><b>${c.rank}</b></td><td>${c.roll}</td><td class="l"><div class="c fit">${c.name}</div></td><td>${c.ka}</td><td>${c.kha}</td><td>${c.pct}</td></tr>`; };
    const html = pages.map((pg, pi) => `<div class="pm">
      <div class="pm-h"><h1>${esc(h.name)}</h1><p>${esc(h.addr)}</p></div>
      <div class="pm-t"><span>🏆 মেধাতালিকা — প্রাক-প্রাথমিক (৫+)</span><span>${termName(term)}</span></div>
      <table><colgroup><col style="width:13%"><col style="width:10%"><col style="width:35%"><col style="width:14%"><col style="width:14%"><col style="width:14%"></colgroup>
      <thead><tr>${HEAD.map(x => `<th>${x}</th>`).join('')}</tr></thead><tbody>${pg.map(rowHtml).join('')}</tbody></table>
      ${pi === pages.length - 1 ? `<div class="pm-n">ক = ভালো, খ = উন্নতির প্রয়োজন। নির্বাচিত প্রান্তিকের মাসগুলোর ক সংখ্যা বেশি হলে ও খ সংখ্যা কম হলে মেধাক্রম উপরে থাকে। মোট সক্রিয় শিশু ${bn(m.peers.length)} জন।</div>
      <div class="pm-f"><div class="sg"><div class="ln"></div>শ্রেণি শিক্ষক</div><div class="sg"><div class="ln"></div>প্রধান শিক্ষক</div></div>` : ''}
    </div>`).join('');
    const P = '#printArea';
    const css = BASE(P) + `
    ${P} .pm { width: 100% !important; font-family: ${FONT} !important; color: #000 !important; }
    ${P} .pm + .pm { page-break-before: always !important; break-before: page !important; }
    ${P} .pm * { font-family: inherit !important; box-sizing: border-box !important; }
    ${P} .pm-h { text-align: center !important; } ${P} .pm-h h1 { font-size: 19pt !important; margin: 0 !important; } ${P} .pm-h p { font-size: 10.5pt !important; margin: 0 0 4px !important; }
    ${P} .pm-t { display: flex !important; justify-content: space-between !important; background: #e4e7f5 !important; border: 1.2px solid #222 !important; padding: 4px 8px !important; font-weight: 700 !important; font-size: 12.5pt !important; margin-bottom: 4px !important; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
    ${P} .pm table { width: 100% !important; table-layout: fixed !important; border-collapse: collapse !important; }
    ${P} .pm th, ${P} .pm td { border: 1.2px solid #222 !important; padding: 0 !important; text-align: center !important; height: 9.2mm !important; font-size: 12pt !important; }
    ${P} .pm th { background: #e4e7f5 !important; font-size: 11pt !important; height: 10mm !important; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
    ${P} .pm td.l { text-align: left !important; } ${P} .pm td .c { height: 9.2mm !important; display: flex !important; align-items: center !important; padding: 0 6px !important; overflow: hidden !important; white-space: nowrap !important; font-size: calc(12pt * var(--k, 1)) !important; }
    ${P} .pm-n { font-size: 9.5pt !important; margin-top: 5px !important; }
    ${P} .pm-f { display: flex !important; justify-content: space-between !important; padding: 0 22px !important; margin-top: 10px !important; }
    ${P} .pm-f .sg { width: 160px !important; text-align: center !important; padding-top: 18px !important; } ${P} .pm-f .ln { border-top: 1px solid #000 !important; margin-bottom: 2px !important; }
    `;
    runPrint(html, css, '.c.fit');
  };


  /* ---------- অগ্রগতি প্রতিবেদন (দুই লোগো + হেডিং + ছক + স্বাক্ষর + নিচের নকশা) ---------- */
  function reportCss(P) {
    const PR = '-webkit-print-color-adjust: exact !important; print-color-adjust: exact !important;';
    return `
    ${P} .pr { position: relative !important; width: 297mm !important; height: 209.4mm !important; overflow: hidden !important; background: #fff !important; color: #000 !important; font-family: ${FONT} !important; padding: 4mm 9mm 0 !important; box-sizing: border-box !important; }
    ${P} .pr * { font-family: inherit !important; box-sizing: border-box !important; }
    ${P} .pr-top { display: flex !important; align-items: center !important; justify-content: space-between !important; height: 17mm !important; }
    ${P} .pr-top img { height: 16mm !important; width: auto !important; max-width: 24mm !important; object-fit: contain !important; }
    ${P} .pr-sch { flex: 1 !important; text-align: center !important; padding: 0 4mm !important; }
    ${P} .pr-sch h1 { font-size: 19pt !important; font-weight: 800 !important; margin: 0 !important; line-height: 1.12 !important; }
    ${P} .pr-sch p { font-size: 10.5pt !important; margin: 0 !important; }
    ${P} .pr-title { background: #14b0ae !important; color: #fff !important; text-align: center !important; font-size: 16pt !important; font-weight: 700 !important; padding: 1.2mm 4px !important; margin-top: 1.5mm !important; ${PR} }
    ${P} .pr-line { display: flex !important; font-size: 12pt !important; margin: 2mm 0 1mm !important; gap: 6mm !important; }
    ${P} .pr-line span { flex: 1 !important; white-space: nowrap !important; } ${P} .pr-line .rl { flex: 0 0 34mm !important; } ${P} .pr-line .cl { flex: 0 0 58mm !important; } ${P} .pr-line .ag { flex: 0 0 40mm !important; }
    ${P} .pr-line i { font-style: normal !important; font-weight: 700 !important; display: inline-block !important; border-bottom: 1.3px dotted #000 !important; min-width: 62mm !important; padding: 0 6px !important; }
    ${P} .pr-line .rl i { min-width: 18mm !important; } ${P} .pr-line .cl i { min-width: 36mm !important; } ${P} .pr-line .ag i { min-width: 22mm !important; }
    ${P} .pr-ins { font-size: 9.5pt !important; margin-bottom: 1mm !important; }
    ${P} .pr table { width: 100% !important; table-layout: fixed !important; border-collapse: collapse !important; }
    ${P} .pr th, ${P} .pr td { border: 1px solid #222 !important; padding: 0 !important; text-align: center !important; }
    ${P} .pr th { background: #14b0ae !important; color: #fff !important; font-size: 10pt !important; ${PR} }
    ${P} .pr th.ihd { height: 19mm !important; }
    ${P} .pr th.tm { background: #0b7f80 !important; }
    ${P} .pr td.tm { background: #c9d3d3 !important; ${PR} }
    ${P} .pr td.sl { background: #f2f2f2 !important; font-size: 10pt !important; ${PR} }
    ${P} .pr .rot { writing-mode: vertical-rl !important; transform: rotate(180deg) !important; margin: 0 auto !important; white-space: nowrap !important; font-size: 9.5pt !important; height: 17mm !important; display: flex !important; align-items: center !important; justify-content: flex-start !important; }
    ${P} .pr td { height: 6.6mm !important; }
    ${P} .pr td.ind { text-align: left !important; background: #f6f6f6 !important; ${PR} }
    ${P} .pr td .c { display: flex !important; align-items: center !important; height: 6.6mm !important; padding: 0 4px !important; overflow: hidden !important; font-size: calc(9.5pt * var(--k, 1)) !important; line-height: 1.15 !important; }
    ${P} .pr td .v { font-size: 11pt !important; font-weight: 700 !important; }
    ${P} .pr-note { font-size: 9pt !important; margin-top: 1mm !important; }
    ${P} .pr-sig { position: absolute !important; left: 24mm !important; right: 24mm !important; bottom: 33mm !important; display: flex !important; justify-content: space-between !important; }
    ${P} .pr-sig div { width: 62mm !important; text-align: center !important; border-top: 1.2px solid #000 !important; padding-top: 0.5mm !important; font-size: 11pt !important; }
    ${P} .pr-ft { position: absolute !important; left: 0 !important; bottom: 0 !important; width: 297mm !important; height: 27.5mm !important; }
    ${P} .pr-ft img { width: 100% !important; height: 100% !important; display: block !important; }
    `;
  }
  function reportHtml(sid) {
    const s = (data.students || []).find(x => x.id === sid); if (!s) return '';
    const sh = sheetOf(sid), h = schoolHead();
    let rows = '';
    IND.forEach((t, r) => {
      rows += `<tr><td class="sl">${bn(r + 1)}</td><td class="ind"><div class="c fit">${esc(t)}</div></td>` +
        COLS.map((_, c) => `<td class="${TERMC.includes(c) ? 'tm' : ''}"><div class="v">${sh[r + '_' + c] || ''}</div></td>`).join('') + '</tr>';
    });
    return `<div class="pr">
      <div class="pr-top"><img src="bd-emblem.png" alt=""><div class="pr-sch"><h1>${esc(h.name)}</h1><p>${esc(h.addr)}</p></div><img src="dpe-logo.png" alt=""></div>
      <div class="pr-title">শিখন অগ্রগতি প্রতিবেদন</div>
      <div class="pr-line"><span>শিশুর নাম <i>${esc(s.name)}</i></span><span class="rl">রোল <i>${bn(s.roll)}</i></span><span class="cl">শ্রেণি <i>প্রাক-প্রাথমিক</i></span><span class="ag">বয়স <i>${bn(s.preAge || '৫+')} বছর</i></span></div>
      <div class="pr-ins">(প্রতিটি সূচকের ক্ষেত্রে <b>ক</b> অথবা <b>খ</b> লেখা হয়েছে। এক্ষেত্রে <b>ক = ভালো</b>, <b>খ = উন্নতির প্রয়োজন</b>)</div>
      <table><colgroup><col style="width:9mm"><col style="width:104mm">${COLS.map(() => '<col>').join('')}</colgroup>
        <thead><tr><th>ক্র.</th><th class="ihd">অগ্রগতি পরিমাপক সূচক</th>${COLS.map((c, i) => `<th class="${TERMC.includes(i) ? 'tm' : ''}"><div class="rot">${c}</div></th>`).join('')}</tr></thead>
        <tbody>${rows}</tbody></table>
      <div class="pr-note">বি. দ্র: প্রতিটি সূচকের ক্ষেত্রে 'ক' = ভালো, 'খ' = উন্নতির প্রয়োজন।</div>
      <div class="pr-sig"><div>প্রধান শিক্ষক</div><div>শ্রেণি শিক্ষক</div></div>
      <div class="pr-ft"><img src="pre-footer.png" alt=""></div>
    </div>`;
  }
  function fitIn(root) {
    root.querySelectorAll('.c.fit').forEach(el => {
      let k = 1; el.style.setProperty('--k', '1');
      while ((el.scrollWidth > el.clientWidth + 0.5 || el.scrollHeight > el.clientHeight + 0.5) && k > 0.45) { k -= 0.04; el.style.setProperty('--k', k.toFixed(2)); }
    });
  }
  window.preStudents = students;
  window.preReportPreview = function (sid, box) {
    let st0 = $('preRepCss'); if (!st0) { st0 = document.createElement('style'); st0.id = 'preRepCss'; document.head.appendChild(st0); }
    st0.textContent = reportCss('.pr-prev');
    box.innerHTML = `<div id="preScaleWrap" style="overflow:hidden;margin:0 auto;box-shadow:0 4px 18px rgba(0,0,0,.18);border-radius:4px"><div class="ac-root pr-prev" id="preScaleInner" style="background:#fff;transform-origin:top left">${reportHtml(sid)}</div></div>`;
    const go = () => {
      fitIn(box);
      const w = 1123, h = 794, inner = $('preScaleInner'), wrap = $('preScaleWrap'); if (!inner || !wrap) return;
      const sc = Math.min(1, (box.clientWidth || w) / w);
      inner.style.width = w + 'px'; inner.style.transform = `scale(${sc})`; wrap.style.width = (w * sc) + 'px'; wrap.style.height = (h * sc) + 'px';
    };
    go(); if (typeof whenAnnualFontReady === 'function') whenAnnualFontReady().then(go);
  };
  window.prePrintReports = async function (ids) {
    const P = '#printArea';
    const css = `@page { size: A4 landscape; margin: 0; }
    html, body { height: auto !important; min-height: 0 !important; overflow: visible !important; margin: 0 !important; background: #fff !important; }
    body > *:not(#printArea) { display: none !important; }
    ${P} { display: block !important; position: static !important; width: 297mm !important; margin: 0 !important; padding: 0 !important; }
    ${P} .pr { page-break-after: always !important; break-after: page !important; } ${P} .pr:last-child { page-break-after: auto !important; break-after: auto !important; }
    ` + reportCss(P);
    const imgs = [];
    await runPrintImgs(ids.map(reportHtml).join(''), css);
  };
  async function runPrintImgs(html, css) {
    if (typeof whenAnnualFontReady === 'function') await whenAnnualFontReady();
    const area = $('printArea'); area.innerHTML = html;
    let style = $('tempPrintStyle'); if (style) style.remove();
    style = document.createElement('style'); style.id = 'tempPrintStyle'; style.textContent = css; document.head.appendChild(style);
    await Promise.all([...area.querySelectorAll('img')].map(im => im.complete ? 0 : new Promise(r => { im.onload = im.onerror = r; })));
    fitIn(area); window.print(); cleanup();
  }

  /* ---------- UI স্টাইল ---------- */
  const css = document.createElement('style');
  css.textContent = `
  .pre-bar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:8px 0}
  .pre-stu{flex:1;min-width:190px;max-width:360px}
  .pre-info{font-size:.9rem;margin:4px 0 8px;opacity:.9}
  .pre-empty{padding:18px;text-align:center;opacity:.8}
  .pre-wrap{overflow-x:auto;border:1px solid #cfd8e6;border-radius:8px}
  .pre-tbl{border-collapse:collapse;min-width:980px;width:100%;font-size:.85rem}
  .pre-tbl th,.pre-tbl td{border:1px solid #d6dcea;padding:3px;text-align:center}
  .pre-tbl th{background:#e3f1f3;color:#0b5961;vertical-align:bottom}
  .pre-tbl th span{writing-mode:vertical-rl;transform:rotate(180deg);display:inline-block;white-space:nowrap;padding:4px 0}
  .pre-tbl .pre-ind{text-align:left;min-width:260px;position:sticky;left:0;background:var(--card-bg,#fff);z-index:1}
  .pre-tbl td.pre-term,.pre-tbl th.pre-term{background:#cfe3e5}
  .pre-sel{width:46px;padding:3px 0;text-align:center;font-weight:700;border:1px solid #c5cde0;border-radius:6px;background:#fff;color:#111}
  .pre-sel.ka{background:#dcfce7;color:#166534}.pre-sel.kha{background:#fee2e2;color:#991b1b}
  `;
  document.head.appendChild(css);
})();
