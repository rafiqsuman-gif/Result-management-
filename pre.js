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
  const FOOT = 'data:image/jpeg;base64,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';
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
      <div class="pr-ft"><img src="${FOOT}" alt=""></div>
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

/* ---------- শিক্ষার্থী ফরম: জন্ম তারিখ → বয়স/ক্যাটাগরি, ছবি ক্রপ ---------- */
(function () {
  'use strict';
  const $ = id => document.getElementById(id);
  const B = '০১২৩৪৫৬৭৮৯';
  const bnN = n => String(n).replace(/\d/g, d => B[d]);
  const toAscii = s => String(s || '').replace(/[০-৯]/g, d => B.indexOf(d));
  const MON = ['জানুয়ারি', 'ফেব্রুয়ারি', 'মার্চ', 'এপ্রিল', 'মে', 'জুন', 'জুলাই', 'আগস্ট', 'সেপ্টেম্বর', 'অক্টোবর', 'নভেম্বর', 'ডিসেম্বর'];

  function parseDob(v) {
    const t = toAscii(v).trim(); let m;
    let y, mo, d;
    if ((m = t.match(/^(\d{4})[\/\-.](\d{1,2})[\/\-.](\d{1,2})$/))) { y = +m[1]; mo = +m[2]; d = +m[3]; }
    else if ((m = t.match(/^(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{4})$/))) { d = +m[1]; mo = +m[2]; y = +m[3]; }
    else return null;
    const dt = new Date(y, mo - 1, d);
    if (dt.getFullYear() !== y || dt.getMonth() !== mo - 1 || dt.getDate() !== d) return null;
    return dt;
  }
  // বয়স গণনা: ১ জানুয়ারি (চলতি বছর) তারিখ অনুযায়ী
  function ageOn(dob, ref) {
    let y = ref.getFullYear() - dob.getFullYear(), m = ref.getMonth() - dob.getMonth(), d = ref.getDate() - dob.getDate();
    if (d < 0) { m--; d += new Date(ref.getFullYear(), ref.getMonth(), 0).getDate(); }
    if (m < 0) { y--; m += 12; }
    return { y, m, d };
  }
  function ageBox() {
    let b = $('stuDobAge');
    if (!b) {
      const inp = $('stuDob'); if (!inp) return null;
      b = document.createElement('div'); b.id = 'stuDobAge';
      b.style.cssText = 'margin-top:5px;font-size:.84rem;font-weight:600;color:#3730a3;min-height:1.1em';
      inp.parentNode.appendChild(b);
    }
    return b;
  }
  function updateAge(autoSelect) {
    const b = ageBox(); if (!b) return;
    const dob = parseDob($('stuDob').value);
    if (!dob) { b.textContent = ''; return; }
    let yr = 0;
    try { const m = toAscii((typeof schoolInfo !== 'undefined' && schoolInfo && schoolInfo.year) || '').match(/\d{4}/); if (m) yr = +m[0]; } catch (e) {}
    const ref = new Date(yr || new Date().getFullYear(), 0, 1);
    if (dob > ref) { b.textContent = 'বয়স: ' + bnN(ref.getFullYear()) + ' সালের ১ জানুয়ারির পরে জন্ম'; return; }
    const a = ageOn(dob, ref);
    b.textContent = `বয়স: ${bnN(a.y)} বছর ${bnN(a.m)} মাস ${bnN(a.d)} দিন (১ জানুয়ারি ${bnN(ref.getFullYear())} অনুযায়ী)`;
    if (autoSelect && $('stuClass') && $('stuClass').value === '0' && $('stuPreAge')) {
      $('stuPreAge').value = a.y >= 5 ? '5+' : '4+';
    }
  }
  function wire() {
    const dob = $('stuDob'); if (!dob || dob.dataset.ageWired) return;
    dob.dataset.ageWired = '1';
    ['input', 'change', 'blur'].forEach(e => dob.addEventListener(e, () => updateAge(true)));
    const cl = $('stuClass'); if (cl) cl.addEventListener('change', () => updateAge(true));
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', wire); else wire();
  const _open = window.openStudentModal;
  if (typeof _open === 'function') window.openStudentModal = function () { const r = _open.apply(this, arguments); wire(); updateAge(false); return r; };

  /* ---- ছবি ক্রপ ---- */
  window.onStuPhotoPick = function (inp) {
    const f = inp.files && inp.files[0]; if (!f) return;
    const url = URL.createObjectURL(f); const img = new Image();
    img.onload = () => { inp.value = ''; openCrop(img, url); };
    img.onerror = () => { URL.revokeObjectURL(url); inp.value = ''; if (typeof showToast === 'function') showToast('ছবিটি পড়া যায়নি', 'error'); };
    img.src = url;
  };
  function openCrop(img, url) {
    const FW = Math.min(260, Math.floor(window.innerWidth * 0.75)), FH = Math.round(FW * 4 / 3);
    const ov = document.createElement('div');
    ov.style.cssText = 'position:fixed;inset:0;z-index:100000;background:rgba(10,12,30,.82);display:flex;align-items:center;justify-content:center;padding:12px';
    ov.innerHTML = `<div style="background:#fff;color:#1e1b4b;border-radius:18px;padding:14px;max-width:96vw;text-align:center;font-family:inherit">
      <div style="font-weight:700;margin-bottom:8px">✂️ ছবি ক্রপ করুন</div>
      <div id="cpFrame" style="width:${FW}px;height:${FH}px;margin:0 auto;overflow:hidden;position:relative;border-radius:10px;background:#000;touch-action:none;cursor:grab;outline:2px solid #6366f1"></div>
      <div style="font-size:.78rem;margin:8px 0 2px;opacity:.75">ছবি টেনে সরান, নিচের স্লাইডার দিয়ে ছোট-বড় করুন</div>
      <input id="cpZoom" type="range" min="1" max="4" step="0.01" value="1" style="width:${FW}px">
      <div style="display:flex;gap:8px;justify-content:center;margin-top:8px">
        <button type="button" id="cpCancel" class="btn btn-secondary">বাতিল</button>
        <button type="button" id="cpOk" class="btn btn-primary">✂️ ক্রপ করুন</button></div></div>`;
    document.body.appendChild(ov);
    const fr = ov.querySelector('#cpFrame'), zm = ov.querySelector('#cpZoom');
    img.style.cssText = 'position:absolute;left:0;top:0;max-width:none;transform-origin:0 0;user-select:none;-webkit-user-drag:none;pointer-events:none';
    fr.appendChild(img);
    const s0 = Math.max(FW / img.naturalWidth, FH / img.naturalHeight);
    let z = 1, ox = (FW - img.naturalWidth * s0) / 2, oy = (FH - img.naturalHeight * s0) / 2;
    const clamp = () => {
      const s = s0 * z, w = img.naturalWidth * s, h = img.naturalHeight * s;
      ox = Math.min(0, Math.max(FW - w, ox)); oy = Math.min(0, Math.max(FH - h, oy));
    };
    const draw = () => { clamp(); img.style.transform = `translate(${ox}px,${oy}px) scale(${s0 * z})`; };
    const setZoom = nz => { // ফ্রেমের কেন্দ্র ধরে জুম
      const cx = FW / 2, cy = FH / 2, k = nz / z; ox = cx - (cx - ox) * k; oy = cy - (cy - oy) * k; z = nz; zm.value = z; draw();
    };
    zm.addEventListener('input', () => setZoom(+zm.value));
    fr.addEventListener('wheel', e => { e.preventDefault(); setZoom(Math.min(4, Math.max(1, z + (e.deltaY < 0 ? 0.1 : -0.1)))); }, { passive: false });
    let drag = null;
    fr.addEventListener('pointerdown', e => { drag = { x: e.clientX, y: e.clientY, ox, oy }; fr.setPointerCapture(e.pointerId); fr.style.cursor = 'grabbing'; });
    fr.addEventListener('pointermove', e => { if (!drag) return; ox = drag.ox + e.clientX - drag.x; oy = drag.oy + e.clientY - drag.y; draw(); });
    const end = () => { drag = null; fr.style.cursor = 'grab'; };
    fr.addEventListener('pointerup', end); fr.addEventListener('pointercancel', end);
    draw();
    const close = () => { URL.revokeObjectURL(url); ov.remove(); };
    ov.querySelector('#cpCancel').onclick = close;
    ov.querySelector('#cpOk').onclick = () => {
      const W = 180, H = 240, c = document.createElement('canvas'); c.width = W; c.height = H;
      const x = c.getContext('2d'), s = s0 * z;
      x.fillStyle = '#fff'; x.fillRect(0, 0, W, H);
      x.drawImage(img, -ox / s, -oy / s, FW / s, FH / s, 0, 0, W, H);
      stuPhotoData = c.toDataURL('image/jpeg', 0.82);
      close(); if (typeof renderStuPhoto === 'function') renderStuPhoto();
    };
  }
})();
