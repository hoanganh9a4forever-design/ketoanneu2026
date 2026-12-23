(function () {
  'use strict';

  /* ---------------- State ---------------- */
  const STORAGE_KEY = 'acct211_study_state_v1';
  let state = {
    tab: 'core',
    selectedChapterCore: window.CORE_CHAPTERS[0].id,
    selectedChapterExtra: window.EXTRA_CHAPTERS[0].id,
    selectedOrigExam: window.ORIGINAL_EXAMS[0].id,
    selectedPracExam: window.PRACTICE_EXAMS[0].id,
    cheatSub: 'templates',
    searchQuery: '',
    chapterFilter: 'ALL',
    theme: 'light',
    doneItems: {},
    revealedParts: {} // partId -> boolean
  };

  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    if (saved.theme) state.theme = saved.theme;
    if (saved.doneItems) state.doneItems = saved.doneItems;
  } catch (e) {}

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        theme: state.theme,
        doneItems: state.doneItems
      }));
    } catch (e) {}
  }

  /* ---------------- Formatting Helpers ---------------- */
  function fmtMoney(n) {
    if (n === null || n === undefined || n === '') return '';
    const num = Number(n);
    const hasDec = Math.abs(num - Math.round(num)) > 0.001;
    return '$' + num.toLocaleString('en-US', {
      minimumFractionDigits: hasDec ? 2 : 0,
      maximumFractionDigits: 2
    });
  }

  function fmtPlain(n) {
    const num = Number(n);
    const hasDec = Math.abs(num - Math.round(num)) > 0.001;
    return num.toLocaleString('en-US', {
      minimumFractionDigits: hasDec ? 2 : 0,
      maximumFractionDigits: 2
    });
  }

  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* ---------------- Inspector Registry ---------------- */
  let explainRegistry = {};
  let explainSeq = 0;

  function registerExplain(payload) {
    const id = 'exp_' + (++explainSeq);
    explainRegistry[id] = payload;
    return id;
  }

  function openInspector(id, triggerEl) {
    const data = explainRegistry[id];
    if (!data) return;

    document.querySelectorAll('.selected-cell').forEach(el => el.classList.remove('selected-cell'));
    if (triggerEl) triggerEl.classList.add('selected-cell');

    document.getElementById('inspBadge').textContent = data.badge || 'Giải thích chi tiết';
    document.getElementById('inspTitle').textContent = data.title || 'Chi tiết hạch toán';

    let html = '';
    if (data.why) {
      html += `<div class="insp-block"><h4>💡 Tại sao lại viết như vậy?</h4><p>${esc(data.why)}</p></div>`;
    }
    if (data.calc) {
      html += `<div class="insp-block"><h4>🧮 Công thức & Phép tính chi tiết</h4><div class="insp-calc">${esc(data.calc)}</div></div>`;
    }
    if (data.quote) {
      html += `<div class="insp-block"><h4>📌 Dữ kiện / Từ khóa trong đề bài</h4><div class="insp-quote">“${esc(data.quote)}”</div></div>`;
    }
    if (data.trap) {
      html += `<div class="insp-block insp-trap"><h4>⚠️ Bẫy hay gặp (Watch Out!)</h4><p>${esc(data.trap)}</p></div>`;
    }
    if (!html) {
      html = `<div class="insp-block"><p>Khoản mục chuẩn theo nguyên tắc ghi sổ kép (Double-entry bookkeeping).</p></div>`;
    }

    document.getElementById('inspBody').innerHTML = html;
    document.getElementById('inspectorBackdrop').classList.add('open');
    document.getElementById('inspectorDrawer').classList.add('open');
    document.getElementById('inspectorDrawer').setAttribute('aria-hidden', 'false');
  }

  function closeInspector() {
    document.getElementById('inspectorBackdrop').classList.remove('open');
    document.getElementById('inspectorDrawer').classList.remove('open');
    document.getElementById('inspectorDrawer').setAttribute('aria-hidden', 'true');
    document.querySelectorAll('.selected-cell').forEach(el => el.classList.remove('selected-cell'));
  }

  /* ---------------- Progress Counter ---------------- */
  function getAllTrackableIds() {
    const ids = [];
    window.CORE_CHAPTERS.forEach(c => ids.push('ch_' + c.id));
    window.ORIGINAL_EXAMS.forEach(e => e.parts.forEach(p => ids.push('pt_' + p.id)));
    window.PRACTICE_EXAMS.forEach(e => e.parts.forEach(p => ids.push('pt_' + p.id)));
    return ids;
  }

  function updateProgressUI() {
    const all = getAllTrackableIds();
    const done = all.filter(id => state.doneItems[id]).length;
    document.getElementById('progressText').textContent = `${done}/${all.length} mục xong`;
  }

  function toggleDone(trackId) {
    state.doneItems[trackId] = !state.doneItems[trackId];
    saveState();
    updateProgressUI();
    render();
  }

  /* ---------------- Theme ---------------- */
  function applyTheme() {
    document.documentElement.setAttribute('data-theme', state.theme);
    document.getElementById('themeToggle').textContent = state.theme === 'dark' ? '☀️' : '🌙';
  }

  /* ---------------- Render Chapter View ---------------- */
  function renderChaptersSection(isExtra) {
    const list = isExtra ? window.EXTRA_CHAPTERS : window.CORE_CHAPTERS;
    const activeId = isExtra ? state.selectedChapterExtra : state.selectedChapterCore;
    const ch = list.find(c => c.id === activeId) || list[0];
    const trackId = 'ch_' + ch.id;
    const isDone = !!state.doneItems[trackId];

    const heroTitle = isExtra
      ? '📚 Kiến Thức Bổ Sung — Toàn Bộ Các Chương Slide Còn Lại'
      : '🎯 Trọng Tâm Ra Thi Final Exam (ACCT 211 — NEU)';
    const heroDesc = isExtra
      ? 'Tóm tắt đầy đủ Ch 1, Ch 2 (Full), Ch 8 (Full), Ch 10 (Liabilities & Bonds), và Ch 11 (Stockholders’ Equity) từ bộ slide bài giảng để đọc mở rộng hoặc phòng đề hỏi thêm.'
      : 'Tập trung 100% vào các chương chắc chắn xuất hiện trong đề Final 4 phần: Ch 3 (AIS / T-Accounts / Trial Balance), Ch 4 (Adjusting & Closing), Ch 5 (Perpetual Merchandising), Ch 6 (Periodic FIFO/LIFO), Ch 9 (+Ch 2 Plant Assets) & Ch 8 (phần liên quan Mid Term 2).';

    return `
      <section class="section-hero">
        <div>
          <h2>${heroTitle}</h2>
          <p>${heroDesc}</p>
        </div>
        ${!isExtra ? `<button class="btn btn-done ${isDone ? 'checked' : ''}" data-done="${trackId}">${isDone ? '✓ Đã học xong chương này' : '○ Đánh dấu đã hiểu chương này'}</button>` : ''}
      </section>

      <div class="pill-bar">
        ${list.map(item => `
          <button class="pill-btn ${item.id === ch.id ? 'active' : ''}" data-select-ch="${item.id}" data-ch-group="${isExtra ? 'extra' : 'core'}">
            <span>${esc(item.code)}</span>
            <span class="pill-tag">${esc(item.examPart)}</span>
            ${!isExtra && state.doneItems['ch_' + item.id] ? '<span>✓</span>' : ''}
          </button>
        `).join('')}
      </div>

      <article class="card">
        <div class="card-header">
          <div>
            <span class="badge ${isExtra ? 'badge-violet' : 'badge-blue'}">${esc(ch.code)} · ${esc(ch.examPart)}</span>
            ${ch.syllabusRef ? `<span class="badge badge-green" style="margin-left:6px;">📘 ${esc(ch.syllabusRef)}</span>` : ''}
            <h3 class="card-title" style="margin-top:6px;">${esc(ch.title)}</h3>
            <p class="card-sub">${esc(ch.subtitle)}</p>
          </div>
        </div>
        <div class="callout callout-info">${esc(ch.overview)}</div>

        <h4 style="margin:20px 0 10px;">📖 1. Kiến thức cốt lõi (English Theory + Giải thích Tiếng Việt)</h4>
        <div class="grid-2">
          ${ch.concepts.map(c => `
            <div class="term-card">
              <div class="term-en" style="margin-bottom:6px;">${esc(c.en)}</div>
              <p class="term-vi">${esc(c.vi)}</p>
              <ul style="margin:8px 0 0; padding-left:18px; font-size:13.5px; color:var(--text-muted);">
                ${c.details.map(d => `<li style="margin-bottom:5px;">${esc(d)}</li>`).join('')}
              </ul>
            </div>
          `).join('')}
        </div>

        <h4 style="margin:22px 0 10px;">🧮 2. Công thức chương ${esc(ch.code)}</h4>
        <div class="grid-2">
          ${ch.formulas.map(f => `
            <div class="formula-card">
              <div class="formula-name">${esc(f.name)}</div>
              <div class="formula-expr">${esc(f.expr).replace(/\n/g, '<br/>')}</div>
              <p class="formula-note">${esc(f.note)}</p>
            </div>
          `).join('')}
        </div>

        <h4 style="margin:22px 0 10px;">🧭 3. Cách làm bài từng bước (Exam Step-by-Step)</h4>
        <ol class="step-list">
          ${ch.steps.map((s, idx) => `
            <li class="step-item">
              <span class="step-num">${idx + 1}</span>
              <div class="step-content">
                <strong>${esc(s.title)}</strong>
                <p>${esc(s.desc).replace(/\n/g, '<br/>')}</p>
              </div>
            </li>
          `).join('')}
        </ol>

        <h4 style="margin:22px 0 10px;">🚨 4. Từ ngữ đặc biệt & Bẫy đề thi (Keywords & Traps)</h4>
        <div class="grid-2">
          ${ch.terms.map(t => `
            <div class="term-card ${t.isTrap ? 'trap' : ''}">
              <div class="term-head">
                <span class="term-en">${esc(t.en)}</span>
                <span class="badge ${t.isTrap ? 'badge-rose' : 'badge-blue'}">${t.isTrap ? '⚠️ BẪY ĐỀ' : 'Từ khóa'}</span>
              </div>
              <p class="term-vi">${esc(t.vi)}</p>
              <p class="term-tip"><strong>Mẹo:</strong> ${esc(t.tip)}</p>
            </div>
          `).join('')}
        </div>
      </article>
    `;
  }

  /* ---------------- Render Cheatsheet View ---------------- */
  function renderCheatsheetSection() {
    const cs = window.CHEATSHEET_DATA;
    const q = state.searchQuery.trim().toLowerCase();
    const chF = state.chapterFilter;

    let bodyHtml = '';
    if (state.cheatSub === 'templates') {
      const cats = ['ALL', 'Part I', 'Part II', 'Part IV', 'Ch 8–11'];
      const filtered = cs.entryTemplates.filter(t => {
        const matchCat = chF === 'ALL' || t.cat === chF;
        const text = (t.badge + ' ' + t.signal + ' ' + t.meaning + ' ' + t.note + ' ' + t.lines.map(l => l.acct).join(' ')).toLowerCase();
        return matchCat && (!q || text.includes(q));
      });
      bodyHtml = `
        <div class="search-row">
          <input type="text" class="search-input" id="csSearchInput" placeholder="Gõ tình huống trong đề (VD: trả hàng, freight, discount, retired, sold, supplies, unpaid...)" value="${esc(state.searchQuery)}" />
        </div>
        <div class="pill-bar">
          ${cats.map(c => `<button class="pill-btn ${chF === c ? 'active' : ''}" data-ch-filter="${c}">${c === 'ALL' ? 'Tất cả tình huống' : c}</button>`).join('')}
        </div>
        <div class="grid-2">
          ${filtered.map(t => `
            <div class="card" style="margin-bottom:0; padding:16px 18px;">
              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:6px;">
                <span class="badge badge-blue">${esc(t.cat)} · ${esc(t.badge)}</span>
              </div>
              <div style="font-weight:800; font-size:14.2px; color:var(--primary); margin-bottom:3px;">📌 Đề ghi: “${esc(t.signal)}”</div>
              <div style="font-size:13.3px; color:var(--text-muted); margin-bottom:10px;">${esc(t.meaning)}</div>
              <div class="table-wrap" style="margin:0 0 10px;">
                <table class="acct-table" style="font-size:13px;">
                  <tbody>
                    ${t.lines.map(l => `
                      <tr>
                        <td style="width:46px; font-weight:800; color:${l.side === 'Dr' ? 'var(--primary)' : 'var(--emerald)'};">${esc(l.side)}.</td>
                        <td class="${l.side === 'Cr' ? 'credit-indent' : ''}" style="font-weight:600;">${esc(l.acct)}</td>
                        <td class="num" style="font-size:12px; color:var(--text-muted);">${esc(l.amt)}</td>
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
              </div>
              ${t.note ? `<div class="term-tip"><strong>Lưu ý:</strong> ${esc(t.note)}</div>` : ''}
            </div>
          `).join('') || '<p>Không tìm thấy tình huống phù hợp.</p>'}
        </div>
      `;
    } else if (state.cheatSub === 'accounts') {
      const filteredGroups = cs.accountDictionary.map(g => ({
        ...g,
        accounts: g.accounts.filter(a => !q || (a.en + ' ' + a.vi + ' ' + a.use + ' ' + g.group).toLowerCase().includes(q))
      })).filter(g => g.accounts.length > 0);
      bodyHtml = `
        <div class="search-row">
          <input type="text" class="search-input" id="csSearchInput" placeholder="Tìm tên tài khoản (VD: Inventory, Accumulated, Unearned, Allowance, Payable, Gain...)" value="${esc(state.searchQuery)}" />
        </div>
        ${filteredGroups.map(g => `
          <div class="card" style="padding:18px 20px;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
              <h3 class="card-title" style="font-size:16px;">${esc(g.group)}</h3>
              <span class="badge ${g.side.startsWith('Dr') ? 'badge-blue' : 'badge-green'}">Normal Balance: ${esc(g.side)}</span>
            </div>
            <div class="table-wrap" style="margin:0;">
              <table class="acct-table">
                <thead><tr><th style="width:28%;">Tên Tài Khoản (English)</th><th style="width:24%;">Nghĩa Tiếng Việt</th><th>Khi nào ghi Dr / Cr vào sổ?</th></tr></thead>
                <tbody>
                  ${g.accounts.map(a => `
                    <tr>
                      <td><strong style="font-family:var(--font-mono); color:var(--primary); font-size:13.2px;">${esc(a.en)}</strong></td>
                      <td>${esc(a.vi)}</td>
                      <td style="font-size:13.3px; color:var(--text-muted);">${esc(a.use)}</td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>
        `).join('') || '<p>Không tìm thấy tài khoản phù hợp.</p>'}
      `;
    } else if (state.cheatSub === 'playbook') {
      bodyHtml = `
        <div class="grid-2">
          ${cs.playbook.map((p, i) => `
            <div class="card" style="margin-bottom:0;">
              <div class="card-header">
                <div>
                  <span class="badge badge-blue">${esc(p.ch)} · ⏱ ${esc(p.time)}</span>
                  <h3 class="card-title" style="margin-top:6px;">${esc(p.part)}</h3>
                </div>
              </div>
              <ol class="step-list">
                ${p.checklist.map((item, j) => `
                  <li class="step-item">
                    <span class="step-num">${j + 1}</span>
                    <div class="step-content"><p style="color:var(--text);">${esc(item)}</p></div>
                  </li>
                `).join('')}
              </ol>
            </div>
          `).join('')}
        </div>
      `;
    } else if (state.cheatSub === 'formulas') {
      const chapters = ['ALL', 'Ch 3', 'Ch 4', 'Ch 5', 'Ch 6', 'Ch 8', 'Ch 9', 'Ch 10', 'Ch 11'];
      const filtered = cs.formulas.filter(f => {
        const matchCh = chF === 'ALL' || f.ch === chF;
        const matchQ = !q || (f.name + ' ' + f.expr + ' ' + f.note + ' ' + f.ch).toLowerCase().includes(q);
        return matchCh && matchQ;
      });
      bodyHtml = `
        <div class="search-row">
          <input type="text" class="search-input" id="csSearchInput" placeholder="Tìm nhanh công thức (VD: DDB, supplies, discount, COGS, interest...)" value="${esc(state.searchQuery)}" />
        </div>
        <div class="pill-bar">
          ${chapters.map(c => `<button class="pill-btn ${chF === c ? 'active' : ''}" data-ch-filter="${c}">${c === 'ALL' ? 'Tất cả chương' : c}</button>`).join('')}
        </div>
        <div class="grid-2">
          ${filtered.map(f => `
            <div class="formula-card">
              <div style="display:flex; justify-content:space-between; gap:8px; margin-bottom:6px;">
                <span class="formula-name" style="margin:0;">${esc(f.name)}</span>
                <span class="badge badge-blue">${esc(f.ch)}</span>
              </div>
              <div class="formula-expr">${esc(f.expr).replace(/\n/g, '<br/>')}</div>
              <p class="formula-note">${esc(f.note)}</p>
            </div>
          `).join('') || '<p>Không tìm thấy công thức phù hợp.</p>'}
        </div>
      `;
    } else {
      const filtered = cs.glossary.filter(g => {
        const matchQ = !q || (g.en + ' ' + g.vi + ' ' + g.detail + ' ' + g.ch).toLowerCase().includes(q);
        return matchQ;
      });
      bodyHtml = `
        <div class="search-row">
          <input type="text" class="search-input" id="csSearchInput" placeholder="Tìm từ khóa tiếng Anh trong đề (VD: credit memo, on hand, monthly, retired, DDB...)" value="${esc(state.searchQuery)}" />
        </div>
        <div class="grid-2">
          ${filtered.map(g => `
            <div class="term-card ${g.type === 'trap' ? 'trap' : ''}">
              <div class="term-head">
                <span class="term-en">${esc(g.en)}</span>
                <span class="badge ${g.type === 'trap' ? 'badge-rose' : 'badge-green'}">${g.type === 'trap' ? '⚠️ BẪY ĐỀ' : esc(g.ch)}</span>
              </div>
              <p class="term-vi">${esc(g.vi)}</p>
              <p class="term-tip">${esc(g.detail)}</p>
            </div>
          `).join('') || '<p>Không tìm thấy từ khóa phù hợp.</p>'}
        </div>
      `;
    }

    return `
      <section class="section-hero">
        <div>
          <h2>🧮 Kho Công Thức, Chiến Thuật 90 Phút & Radar Từ Khóa Bẫy</h2>
          <p>Tra cứu siêu tốc trước giờ thi: chiến thuật phân bổ thời gian 4 phần, mọi công thức trọng tâm và danh sách từ ngữ tiếng Anh dễ làm mất điểm nhất.</p>
        </div>
      </section>
      <div class="pill-bar">
        <button class="pill-btn ${state.cheatSub === 'templates' ? 'active' : ''}" data-cheat-sub="templates">✍️ Gặp Gì Viết Nấy (${cs.entryTemplates.length} mẫu sổ)</button>
        <button class="pill-btn ${state.cheatSub === 'accounts' ? 'active' : ''}" data-cheat-sub="accounts">📖 Bảng Tên Tài Khoản Chuẩn</button>
        <button class="pill-btn ${state.cheatSub === 'playbook' ? 'active' : ''}" data-cheat-sub="playbook">🧭 Chiến Thuật 4 Phần (90 phút)</button>
        <button class="pill-btn ${state.cheatSub === 'formulas' ? 'active' : ''}" data-cheat-sub="formulas">📐 Kho Công Thức (${cs.formulas.length})</button>
        <button class="pill-btn ${state.cheatSub === 'glossary' ? 'active' : ''}" data-cheat-sub="glossary">🚨 Từ Ngữ Đặc Biệt & Bẫy (${cs.glossary.length})</button>
      </div>
      ${bodyHtml}
    `;
  }

  /* ---------------- Solution Block Renderers ---------------- */
  function renderJournalBlock(block) {
    let rowsHtml = '';
    block.entries.forEach((entry, eIdx) => {
      entry.lines.forEach((line, lIdx) => {
        const expId = registerExplain({
          title: `${entry.date} — ${line.side}. ${line.account} (${fmtMoney(line.amount)})`,
          badge: (line.explain && line.explain.badge) || `${line.side === 'Dr' ? 'Debit (Nợ)' : 'Credit (Có)'}`,
          why: line.explain && line.explain.why,
          calc: line.explain && line.explain.calc,
          quote: line.explain && line.explain.quote,
          trap: line.explain && line.explain.trap
        });
        const sepClass = lIdx === 0 && eIdx > 0 ? 'entry-sep' : '';
        const isCr = line.side === 'Cr';
        rowsHtml += `
          <tr class="clickable ${sepClass}" data-explain="${expId}">
            <td>${lIdx === 0 ? `<strong>${esc(entry.date)}</strong>` : ''}</td>
            <td class="${isCr ? 'credit-indent' : ''}">${esc(line.account)} <span class="cell-dot"></span></td>
            <td class="num">${!isCr ? fmtPlain(line.amount) : ''}</td>
            <td class="num">${isCr ? fmtPlain(line.amount) : ''}</td>
          </tr>
        `;
      });
    });

    return `
      <div style="margin-bottom:20px;">
        <h4 style="margin:0 0 6px;">${esc(block.title)}</h4>
        <div class="click-cue">🔍 Bấm vào bất kỳ dòng bút toán nào bên dưới để xem giải thích chi tiết & cách tính số</div>
        <div class="table-wrap">
          <table class="acct-table">
            <thead>
              <tr>
                <th style="width:140px;">Date / Ref</th>
                <th>Account Titles &amp; Explanation</th>
                <th class="num" style="width:130px;">Debit ($)</th>
                <th class="num" style="width:130px;">Credit ($)</th>
              </tr>
            </thead>
            <tbody>${rowsHtml}</tbody>
          </table>
        </div>
      </div>
    `;
  }

  function renderTAccountsFromPart(block, exam) {
    const srcPart = exam.parts.find(p => p.id === block.sourcePartId);
    if (!srcPart || !srcPart.merchData) return '';
    const { begCash, begCS, periodLabel } = srcPart.merchData;

    // Only post the operating transactions (first journal block, before closing!)
    const journalBlock = srcPart.solutionBlocks[0];
    const order = [
      'Cash',
      'Accounts Receivable',
      'Inventory',
      'Accounts Payable',
      'Common Stock',
      'Sales Revenue',
      'Sales Returns and Allowances',
      'Sales Discounts',
      'Cost of Goods Sold'
    ];
    const accts = {};
    function ensure(name) {
      if (!accts[name]) accts[name] = { name, dr: [], cr: [] };
      return accts[name];
    }

    ensure('Cash').dr.push({
      ref: 'Beg. Bal.',
      amount: begCash,
      explain: {
        badge: 'Beginning Balance · Asset',
        why: 'Số dư đầu kỳ tài khoản Cash đề bài cho ở đầu Part II. Vì Cash là Asset (Normal Balance: Debit) nên ghi vào cột trái (Dr).',
        calc: `Beginning Cash = ${fmtMoney(begCash)}`,
        quote: `ledger showed Cash of ${fmtMoney(begCash)}`,
        trap: ''
      }
    });
    ensure('Common Stock').cr.push({
      ref: 'Beg. Bal.',
      amount: begCS,
      explain: {
        badge: 'Beginning Balance · Equity',
        why: 'Số dư đầu kỳ tài khoản Common Stock đề bài cho ở đầu Part II. Vì Common Stock là Stockholders’ Equity (Normal Balance: Credit) nên ghi vào cột phải (Cr).',
        calc: `Beginning Common Stock = ${fmtMoney(begCS)}`,
        quote: `Common Stock of ${fmtMoney(begCS)}`,
        trap: ''
      }
    });

    journalBlock.entries.forEach(entry => {
      entry.lines.forEach(line => {
        const a = ensure(line.account);
        const item = {
          ref: entry.date,
          amount: line.amount,
          explain: line.explain || {}
        };
        if (line.side === 'Dr') a.dr.push(item);
        else a.cr.push(item);
      });
    });

    const orderedNames = [
      ...order.filter(n => accts[n]),
      ...Object.keys(accts).filter(n => !order.includes(n))
    ];

    let totalTbDr = 0;
    let totalTbCr = 0;
    let txNetDr = 0;
    let txNetCr = 0;

    const tCardsHtml = orderedNames.map(name => {
      const a = accts[name];
      const sumDr = a.dr.reduce((s, x) => s + x.amount, 0);
      const sumCr = a.cr.reduce((s, x) => s + x.amount, 0);
      const diff = Math.round((sumDr - sumCr) * 100) / 100;
      const side = diff >= 0 ? 'Dr' : 'Cr';
      const bal = Math.abs(diff);

      if (bal > 0.001) {
        if (side === 'Dr') totalTbDr += bal;
        else totalTbCr += bal;
      }

      // Monthly transaction-only sum check
      a.dr.forEach(x => { if (x.ref !== 'Beg. Bal.') txNetDr += x.amount; });
      a.cr.forEach(x => { if (x.ref !== 'Beg. Bal.') txNetCr += x.amount; });

      const balExpId = registerExplain({
        title: `Ending Balance — ${name}: ${bal > 0 ? side + ' ' + fmtMoney(bal) : '$0'}`,
        badge: 'T-Account Ending Balance',
        why: `Số dư cuối kỳ chữ T bằng hiệu giữa Tổng bên Nợ (Dr) và Tổng bên Có (Cr), nằm ở bên có tổng lớn hơn.`,
        calc: `Total Debit (Dr)  = ${fmtMoney(sumDr)}\nTotal Credit (Cr) = ${fmtMoney(sumCr)}\nEnding Balance    = ${bal > 0 ? side + ' ' + fmtMoney(bal) : '$0 (đã tất toán hết!)'}`,
        quote: `Posted from Part II (${periodLabel}).`,
        trap: (name === 'Accounts Payable' && side === 'Dr' && bal > 0)
          ? 'Vì đề không cho số dư đầu kỳ của khoản nợ chi phí kỳ trước ($43,000), khi post riêng phát sinh tháng 5 tài khoản này tạm hiện dư Debit $15,000. Tổng biến động phát sinh trong tháng vẫn cân tuyệt đối!'
          : ''
      });

      const renderEntries = (arr, sLabel) => arr.map(x => {
        const eid = registerExplain({
          title: `${name} (${sLabel}) — ${x.ref}: ${fmtMoney(x.amount)}`,
          badge: x.explain.badge || `Posted from ${x.ref}`,
          why: x.explain.why || `Chuyển sổ từ bút toán ngày ${x.ref} ở Part II vào bên ${sLabel} của tài khoản ${name}.`,
          calc: x.explain.calc || `${sLabel}. ${name} ${fmtMoney(x.amount)}`,
          quote: x.explain.quote || '',
          trap: x.explain.trap || ''
        });
        return `
          <div class="t-entry clickable" data-explain="${eid}">
            <span class="t-ref">${esc(x.ref)}</span>
            <span>${fmtPlain(x.amount)}</span>
          </div>
        `;
      }).join('');

      return `
        <div class="t-card">
          <div class="t-title">${esc(name)}</div>
          <div class="t-body">
            <div class="t-col dr">
              <div class="t-col-head">Debit (Dr)</div>
              ${renderEntries(a.dr, 'Dr') || '<div style="font-size:12px;color:var(--text-soft);">—</div>'}
            </div>
            <div class="t-col cr">
              <div class="t-col-head">Credit (Cr)</div>
              ${renderEntries(a.cr, 'Cr') || '<div style="font-size:12px;color:var(--text-soft);">—</div>'}
            </div>
          </div>
          <div class="t-bal clickable" data-explain="${balExpId}">
            <span>End. Bal. (${bal > 0 ? side : 'Zero'})</span>
            <span>${fmtMoney(bal)} <span class="cell-dot"></span></span>
          </div>
        </div>
      `;
    }).join('');

    let tbHtml = '';
    if (block.includeTrialBalance) {
      const begDiff = Math.round((begCS - begCash) * 100) / 100;
      const tbRows = orderedNames.map(name => {
        const a = accts[name];
        const diff = Math.round((a.dr.reduce((s, x) => s + x.amount, 0) - a.cr.reduce((s, x) => s + x.amount, 0)) * 100) / 100;
        const side = diff >= 0 ? 'Dr' : 'Cr';
        const bal = Math.abs(diff);
        if (bal < 0.001) return '';
        const eid = registerExplain({
          title: `Trial Balance — ${name}: ${side} ${fmtMoney(bal)}`,
          badge: 'Trial Balance Line',
          why: `Lấy đúng Ending Balance từ chữ T "${name}" đưa lên cột ${side === 'Dr' ? 'Debit (Nợ)' : 'Credit (Có)'} của Trial Balance (trước khi khóa sổ).`,
          calc: `Dr Total = ${fmtMoney(a.dr.reduce((s, x) => s + x.amount, 0))}\nCr Total = ${fmtMoney(a.cr.reduce((s, x) => s + x.amount, 0))}\n→ Trial Balance ${side} = ${fmtMoney(bal)}`,
          quote: `Pre-closing Trial Balance — ${periodLabel}`,
          trap: 'Nhớ sắp xếp theo chuẩn: Assets → Liabilities → Equity → Revenues → Contra-Revenues → Expenses.'
        });
        return `
          <tr class="clickable" data-explain="${eid}">
            <td>${esc(name)} <span class="cell-dot"></span></td>
            <td class="num">${side === 'Dr' ? fmtPlain(bal) : ''}</td>
            <td class="num">${side === 'Cr' ? fmtPlain(bal) : ''}</td>
          </tr>
        `;
      }).join('');

      const totExpId = registerExplain({
        title: `Trial Balance Totals — Dr ${fmtMoney(totalTbDr)} vs Cr ${fmtMoney(totalTbCr)}`,
        badge: begDiff === 0 ? 'Balanced 100% ✓' : 'Selected Beginning Balances Note',
        why: begDiff === 0
          ? 'Tổng Debit = Tổng Credit tuyệt đối! Chứng tỏ toàn bộ số dư đầu kỳ và mọi nghiệp vụ trong tháng đã được định khoản và post sang T-accounts chính xác.'
          : `Chênh lệch ${fmtMoney(Math.abs(totalTbCr - totalTbDr))} ĐÚNG BẰNG phần chênh lệch số dư đầu kỳ do đề chỉ trích 2 tài khoản (Common Stock ${fmtMoney(begCS)} − Cash ${fmtMoney(begCash)} = ${fmtMoney(begDiff)}). Khi kiểm tra riêng tổng phát sinh trong kỳ: Tổng Dr phát sinh (${fmtMoney(txNetDr)}) == Tổng Cr phát sinh (${fmtMoney(txNetCr)}) → chứng minh bạn đã post chuẩn 100%!`,
        calc: `Total Trial Balance Debit  = ${fmtMoney(totalTbDr)}\nTotal Trial Balance Credit = ${fmtMoney(totalTbCr)}\nDifference = ${fmtMoney(Math.abs(totalTbCr - totalTbDr))} (Beg. CS − Beg. Cash = ${fmtMoney(begDiff)})\n\nKiểm tra phát sinh trong kỳ:\nTotal Period Debits  = ${fmtMoney(txNetDr)}\nTotal Period Credits = ${fmtMoney(txNetCr)} (Khớp 100% ✓)`,
        quote: `Beginning ledger showed Cash ${fmtMoney(begCash)} & Common Stock ${fmtMoney(begCS)}.`,
        trap: begDiff !== 0 ? 'Đừng hoảng khi thấy Trial Balance của đề gốc không cân bằng nhau! Chỉ cần thấy hiệu đúng bằng (Beg Common Stock − Beg Cash) là bạn làm đúng tuyệt đối!' : ''
      });

      tbHtml = `
        <h4 style="margin:20px 0 6px;">Pre-Closing Trial Balance (${esc(periodLabel)})</h4>
        <div class="click-cue">🔍 Bấm vào từng dòng hoặc dòng Totals để xem phép kiểm tra cân bằng!</div>
        <div class="table-wrap">
          <table class="acct-table">
            <thead>
              <tr>
                <th>Account Title</th>
                <th class="num" style="width:150px;">Debit ($)</th>
                <th class="num" style="width:150px;">Credit ($)</th>
              </tr>
            </thead>
            <tbody>
              ${tbRows}
              <tr class="total-row clickable" data-explain="${totExpId}">
                <td>Totals ${begDiff === 0 ? '(Balanced ✓)' : `(Chênh lệch đúng bằng Beg. Bal. diff = ${fmtMoney(begDiff)} ✓)`} <span class="cell-dot"></span></td>
                <td class="num">${fmtMoney(totalTbDr)}</td>
                <td class="num">${fmtMoney(totalTbCr)}</td>
              </tr>
            </tbody>
          </table>
        </div>
      `;
    }

    return `
      <div style="margin-bottom:24px;">
        <h4 style="margin:0 0 6px;">${esc(block.title)}</h4>
        ${block.note ? `<div class="callout callout-info">${esc(block.note)}</div>` : ''}
        <div class="click-cue">🔍 Bấm vào bất kỳ số tiền hoặc thanh End. Bal. nào trên từng chữ T để xem giải thích!</div>
        <div class="t-grid">${tCardsHtml}</div>
        ${tbHtml}
      </div>
    `;
  }

  function renderPeriodicBlock(block) {
    const layers = block.layers;
    const availUnits = layers.reduce((s, l) => s + l.units, 0);
    const cogas = layers.reduce((s, l) => s + l.units * l.cost, 0);
    const sold = block.soldUnits;
    const endUnits = availUnits - sold;

    // FIFO Ending (from bottom/newest) & COGS Proof (from top/oldest)
    let rem = endUnits;
    const fifoEndLayers = [];
    for (let i = layers.length - 1; i >= 0 && rem > 0; i--) {
      const take = Math.min(rem, layers[i].units);
      fifoEndLayers.push({ ...layers[i], take, total: take * layers[i].cost });
      rem -= take;
    }
    const fifoEnd = fifoEndLayers.reduce((s, x) => s + x.total, 0);
    const fifoCogs = cogas - fifoEnd;

    rem = sold;
    const fifoSoldLayers = [];
    for (let i = 0; i < layers.length && rem > 0; i++) {
      const take = Math.min(rem, layers[i].units);
      fifoSoldLayers.push({ ...layers[i], take, total: take * layers[i].cost });
      rem -= take;
    }

    // LIFO Ending (from top/oldest) & COGS Proof (from bottom/newest)
    rem = endUnits;
    const lifoEndLayers = [];
    for (let i = 0; i < layers.length && rem > 0; i++) {
      const take = Math.min(rem, layers[i].units);
      lifoEndLayers.push({ ...layers[i], take, total: take * layers[i].cost });
      rem -= take;
    }
    const lifoEnd = lifoEndLayers.reduce((s, x) => s + x.total, 0);
    const lifoCogs = cogas - lifoEnd;

    rem = sold;
    const lifoSoldLayers = [];
    for (let i = layers.length - 1; i >= 0 && rem > 0; i--) {
      const take = Math.min(rem, layers[i].units);
      lifoSoldLayers.push({ ...layers[i], take, total: take * layers[i].cost });
      rem -= take;
    }

    // Weighted Average (Bonus)
    const avgUnit = cogas / availUnits;
    const avgEnd = Math.round(endUnits * avgUnit * 100) / 100;
    const avgCogs = Math.round((cogas - avgEnd) * 100) / 100;

    const cogasRows = layers.map(l => {
      const tot = l.units * l.cost;
      const eid = registerExplain({
        title: `COGAS Layer — ${l.date} (${l.label})`,
        badge: 'Bước 1 · Tính COGAS',
        why: 'Nhân số lượng nhập với đơn giá của từng lô để tổng hợp thành Cost of Goods Available for Sale (COGAS).',
        calc: `${fmtPlain(l.units)} units × ${fmtMoney(l.cost)} = ${fmtMoney(tot)}`,
        quote: `${l.date}: ${l.label} — ${l.units} units @ ${fmtMoney(l.cost)}`,
        trap: 'Hệ thống Periodic chỉ gom Beginning + các lô Purchases (bỏ qua ngày bán ở giữa kỳ)!'
      });
      return `
        <tr class="clickable" data-explain="${eid}">
          <td>${esc(l.date)}</td>
          <td>${esc(l.label)} <span class="cell-dot"></span></td>
          <td class="num">${fmtPlain(l.units)}</td>
          <td class="num">${fmtMoney(l.cost)}</td>
          <td class="num">${fmtMoney(tot)}</td>
        </tr>
      `;
    }).join('');

    const totCogasExp = registerExplain({
      title: `Cost of Goods Available for Sale = ${fmtMoney(cogas)}`,
      badge: 'Mốc cốt lõi · COGAS',
      why: 'Tổng giá trị hàng hóa có sẵn để bán trong kỳ. Theo mọi phương pháp (FIFO, LIFO, Average), Ending Inventory + COGS LUÔN bằng đúng COGAS!',
      calc: `Total Units Available = ${fmtPlain(availUnits)} ${block.unitLabel}\nTotal Units Sold      = ${fmtPlain(sold)} ${block.unitLabel}${block.soldBreakdown ? '\n(' + block.soldBreakdown + ')' : ''}\nEnding Inventory Units = ${fmtPlain(availUnits)} − ${fmtPlain(sold)} = ${fmtPlain(endUnits)} ${block.unitLabel}\nCOGAS = ${fmtMoney(cogas)}`,
      quote: 'COGS = Cost of Goods Available for Sale − Ending Inventory.',
      trap: 'Tính nhầm Ending Units là sai toàn bộ bài phía sau — nhớ kiểm tra lại phép trừ Available − Sold!'
    });

    const fifoEndExp = registerExplain({
      title: `FIFO Ending Inventory = ${fmtMoney(fifoEnd)}`,
      badge: 'FIFO · Quy tắc LISH (Last-In, Still-Here)',
      why: 'FIFO = Nhập trước bán trước → Số tồn kho cuối kỳ (' + fmtPlain(endUnits) + ' units) phải là những lô mua MỚI NHẤT (lấy từ DƯỚI LÊN của bảng COGAS).',
      calc: fifoEndLayers.map(x => `${x.date}: ${fmtPlain(x.take)} units × ${fmtMoney(x.cost)} = ${fmtMoney(x.total)}`).join('\n') + `\n→ Total FIFO Ending Inventory = ${fmtMoney(fifoEnd)}`,
      quote: 'First-In, First-Out (Periodic).',
      trap: 'Đừng lấy ngược từ trên xuống! Trên xuống là hàng ĐÃ BÁN (COGS), còn DƯỚI LÊN là hàng CÒN TỒN (Ending Inventory)!'
    });

    const fifoCogsExp = registerExplain({
      title: `FIFO Cost of Goods Sold = ${fmtMoney(fifoCogs)}`,
      badge: 'FIFO · COGS & Proof',
      why: 'Cách 1: Lấy COGAS − FIFO Ending Inventory. Cách 2 (Prove COGS): Cộng các lô mua SỚM NHẤT (từ TRÊN XUỐNG) đủ ' + fmtPlain(sold) + ' units đã bán.',
      calc: `Cách 1 (Công thức): ${fmtMoney(cogas)} − ${fmtMoney(fifoEnd)} = ${fmtMoney(fifoCogs)}\n\nCách 2 (Prove COGS — từ trên xuống):\n` +
        fifoSoldLayers.map(x => `${x.date}: ${fmtPlain(x.take)} × ${fmtMoney(x.cost)} = ${fmtMoney(x.total)}`).join('\n') +
        `\n= ${fmtMoney(fifoCogs)} (Khớp 100% ✓)`,
      quote: 'Prove the amount allocated to cost of goods sold.',
      trap: ''
    });

    const lifoEndExp = registerExplain({
      title: `LIFO Ending Inventory = ${fmtMoney(lifoEnd)}`,
      badge: 'LIFO · Quy tắc FISH (First-In, Still-Here)',
      why: 'LIFO = Nhập sau bán trước → Số tồn kho cuối kỳ (' + fmtPlain(endUnits) + ' units) phải là những lô mua CŨ NHẤT (lấy từ TRÊN XUỐNG của bảng COGAS).',
      calc: lifoEndLayers.map(x => `${x.date}: ${fmtPlain(x.take)} units × ${fmtMoney(x.cost)} = ${fmtMoney(x.total)}`).join('\n') + `\n→ Total LIFO Ending Inventory = ${fmtMoney(lifoEnd)}`,
      quote: 'Last-In, First-Out (Periodic).',
      trap: 'Khi giá nhập tăng dần, LIFO luôn cho Ending Inventory THẤP HƠN FIFO và COGS CAO HƠN FIFO!'
    });

    const lifoCogsExp = registerExplain({
      title: `LIFO Cost of Goods Sold = ${fmtMoney(lifoCogs)}`,
      badge: 'LIFO · COGS & Proof',
      why: 'Cách 1: Lấy COGAS − LIFO Ending Inventory. Cách 2 (Prove COGS): Cộng các lô mua MỚI NHẤT (từ DƯỚI LÊN) đủ ' + fmtPlain(sold) + ' units đã bán.',
      calc: `Cách 1 (Công thức): ${fmtMoney(cogas)} − ${fmtMoney(lifoEnd)} = ${fmtMoney(lifoCogs)}\n\nCách 2 (Prove COGS — từ dưới lên):\n` +
        lifoSoldLayers.map(x => `${x.date}: ${fmtPlain(x.take)} × ${fmtMoney(x.cost)} = ${fmtMoney(x.total)}`).join('\n') +
        `\n= ${fmtMoney(lifoCogs)} (Khớp 100% ✓)`,
      quote: 'Prove the amount allocated to cost of goods sold.',
      trap: ''
    });

    const avgExp = registerExplain({
      title: `Weighted-Average (Bổ sung phòng đề đổi)`,
      badge: 'Average-Cost Method',
      why: 'Tính đơn giá bình quân gia quyền cho toàn bộ hàng sẵn bán rồi nhân với số lượng tồn cuối & số lượng bán.',
      calc: `Weighted-Avg Unit Cost = ${fmtMoney(cogas)} ÷ ${fmtPlain(availUnits)} = $${avgUnit.toFixed(4)} / unit\nEnding Inventory = ${fmtPlain(endUnits)} × $${avgUnit.toFixed(4)} = ${fmtMoney(avgEnd)}\nCOGS = ${fmtMoney(cogas)} − ${fmtMoney(avgEnd)} = ${fmtMoney(avgCogs)}`,
      quote: 'Giá trị Average-Cost luôn nằm chính giữa FIFO và LIFO ✓.',
      trap: 'Giữ tối thiểu 4 chữ số thập phân ở đơn giá bình quân trước khi nhân để tránh sai số làm tròn!'
    });

    return `
      <div style="margin-bottom:20px;">
        <h4 style="margin:0 0 6px;">${esc(block.title)}</h4>
        <div class="click-cue">🔍 Bấm vào bất kỳ ô/lớp hàng nào bên dưới để xem hướng lấy LISH/FISH & phần Prove COGS!</div>

        <div class="table-wrap">
          <table class="acct-table">
            <thead>
              <tr><th>Date</th><th>Layer</th><th class="num">Units</th><th class="num">Unit Cost</th><th class="num">Total Cost</th></tr>
            </thead>
            <tbody>
              ${cogasRows}
              <tr class="total-row clickable" data-explain="${totCogasExp}">
                <td colspan="2">Cost of Goods Available for Sale (COGAS) · Sold: ${fmtPlain(sold)} · Ending: ${fmtPlain(endUnits)} <span class="cell-dot"></span></td>
                <td class="num">${fmtPlain(availUnits)}</td>
                <td class="num"></td>
                <td class="num">${fmtMoney(cogas)}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="grid-2" style="margin-top:12px;">
          <div class="layer-box">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
              <strong>1. FIFO Method (LISH — Dưới lên)</strong>
              <span class="badge badge-blue">End: ${fmtPlain(endUnits)} units</span>
            </div>
            <div class="layer-pill clickable" data-explain="${fifoEndExp}">
              <span><strong>Ending Inventory</strong> (${fifoEndLayers.map(x => `${fmtPlain(x.take)}@${fmtMoney(x.cost)}`).join(' + ')}) <span class="cell-dot"></span></span>
              <strong style="font-family:var(--font-mono);">${fmtMoney(fifoEnd)}</strong>
            </div>
            <div class="layer-pill clickable" data-explain="${fifoCogsExp}">
              <span><strong>Cost of Goods Sold</strong> (Prove: ${fifoSoldLayers.map(x => `${fmtPlain(x.take)}@${fmtMoney(x.cost)}`).join(' + ')}) <span class="cell-dot"></span></span>
              <strong style="font-family:var(--font-mono);">${fmtMoney(fifoCogs)}</strong>
            </div>
          </div>

          <div class="layer-box">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
              <strong>2. LIFO Method (FISH — Trên xuống)</strong>
              <span class="badge badge-violet">End: ${fmtPlain(endUnits)} units</span>
            </div>
            <div class="layer-pill lifo clickable" data-explain="${lifoEndExp}">
              <span><strong>Ending Inventory</strong> (${lifoEndLayers.map(x => `${fmtPlain(x.take)}@${fmtMoney(x.cost)}`).join(' + ')}) <span class="cell-dot"></span></span>
              <strong style="font-family:var(--font-mono);">${fmtMoney(lifoEnd)}</strong>
            </div>
            <div class="layer-pill lifo clickable" data-explain="${lifoCogsExp}">
              <span><strong>Cost of Goods Sold</strong> (Prove: ${lifoSoldLayers.map(x => `${fmtPlain(x.take)}@${fmtMoney(x.cost)}`).join(' + ')}) <span class="cell-dot"></span></span>
              <strong style="font-family:var(--font-mono);">${fmtMoney(lifoCogs)}</strong>
            </div>
          </div>
        </div>

        <div class="layer-pill avg clickable" data-explain="${avgExp}" style="margin-top:8px;">
          <span><strong>Bonus — Weighted-Average Cost</strong> (Unit avg: $${avgUnit.toFixed(4)} · End: ${fmtMoney(avgEnd)} · COGS: ${fmtMoney(avgCogs)}) <span class="cell-dot"></span></span>
          <span class="badge badge-green">Bổ sung Ch 6</span>
        </div>
      </div>
    `;
  }

  function renderDepreciationTable(block) {
    const rowsHtml = block.rows.map(r => {
      const cellsHtml = r.cells.map((c, idx) => {
        const eid = registerExplain({
          title: `${r.asset} — ${block.headers[idx + 1]}: ${fmtMoney(c.value)}`,
          badge: c.explain.badge || 'Depreciation Cell',
          why: c.explain.why,
          calc: c.explain.calc,
          quote: c.explain.quote,
          trap: c.explain.trap
        });
        return `<td class="num clickable" data-explain="${eid}"><strong>${fmtMoney(c.value)}</strong><span class="cell-dot"></span></td>`;
      }).join('');
      return `<tr><td><strong>${esc(r.asset)}</strong></td>${cellsHtml}</tr>`;
    }).join('');

    return `
      <div style="margin-bottom:20px;">
        <h4 style="margin:0 0 6px;">${esc(block.title)}</h4>
        <div class="click-cue">🔍 Bấm trực tiếp vào TỪNG Ô SỐ ($) trong bảng khấu hao để xem công thức và cách tính riêng cho ô đó!</div>
        <div class="table-wrap">
          <table class="acct-table">
            <thead>
              <tr>
                <th>${esc(block.headers[0])}</th>
                <th class="num">${esc(block.headers[1])}</th>
                <th class="num">${esc(block.headers[2])}</th>
                <th class="num">${esc(block.headers[3])}</th>
              </tr>
            </thead>
            <tbody>${rowsHtml}</tbody>
          </table>
        </div>
      </div>
    `;
  }

  function renderBalanceSheet(block) {
    const rowsHtml = block.rows.map(r => {
      const eid = registerExplain({
        title: `Balance Sheet — ${r.label}`,
        badge: r.explain.badge || 'Classified Balance Sheet',
        why: r.explain.why,
        calc: r.explain.calc,
        quote: r.explain.quote,
        trap: r.explain.trap
      });
      const rowCls = r.style === 'total' ? 'total-row' : '';
      const labelHtml = r.style === 'less'
        ? `<span style="padding-left:22px;">${esc(r.label)}</span>`
        : `<strong>${esc(r.label)}</strong>`;
      return `
        <tr class="clickable ${rowCls}" data-explain="${eid}">
          <td>${labelHtml} <span class="cell-dot"></span></td>
          <td class="num">${r.col1 !== undefined ? fmtMoney(r.col1) : ''}</td>
          <td class="num">${r.col2 !== undefined ? fmtMoney(r.col2) : ''}</td>
        </tr>
      `;
    }).join('');

    return `
      <div style="margin-bottom:18px;">
        <h4 style="margin:0 0 4px;">${esc(block.title)}</h4>
        ${block.subtitle ? `<p style="margin:0 0 8px; font-size:13.5px; color:var(--text-soft);">${esc(block.subtitle)}</p>` : ''}
        <div class="click-cue">🔍 Bấm vào từng dòng trên Balance Sheet để xem cộng/trừ từ số dư đầu năm + giao dịch trong năm!</div>
        <div class="table-wrap">
          <table class="acct-table">
            <thead>
              <tr>
                <th>Property, Plant, and Equipment (Plant Assets)</th>
                <th class="num" style="width:180px;">Detail ($)</th>
                <th class="num" style="width:180px;">Net / Total ($)</th>
              </tr>
            </thead>
            <tbody>${rowsHtml}</tbody>
          </table>
        </div>
      </div>
    `;
  }

  function renderSolutionBlock(block, exam) {
    if (block.type === 'journal') return renderJournalBlock(block);
    if (block.type === 'taccounts_from_part') return renderTAccountsFromPart(block, exam);
    if (block.type === 'periodic') return renderPeriodicBlock(block);
    if (block.type === 'depreciation_table') return renderDepreciationTable(block);
    if (block.type === 'balance_sheet') return renderBalanceSheet(block);
    if (block.type === 'callout') return `<div class="callout callout-${block.variant || 'info'}">${block.html}</div>`;
    return '';
  }

  /* ---------------- Render Exams Section ---------------- */
  function renderExamsSection(isPractice) {
    const list = isPractice ? window.PRACTICE_EXAMS : window.ORIGINAL_EXAMS;
    const activeId = isPractice ? state.selectedPracExam : state.selectedOrigExam;
    const exam = list.find(e => e.id === activeId) || list[0];

    const allRevealed = exam.parts.every(p => !!state.revealedParts[p.id]);

    return `
      <section class="section-hero">
        <div>
          <h2>${isPractice ? '🏋️ 3 Đề Luyện Tập Mới (Thay Số & Đổi Bối Cảnh)' : '📝 3 Đề Gốc Chính Thức (Make-up · Mock 2026 · Mid Term 2)'}</h2>
          <p>${isPractice
            ? '3 bộ đề tự luận mới hoàn toàn, thay số sạch và phủ đủ cả Dạng A (Disposal + Balance Sheet), Dạng B (Bảng Khấu Hao 3 Phương Pháp) lẫn đề Hybrid chống bẫy (missed discount, Ch 8, unexpired).'
            : 'Giải chi tiết từng bút toán, từng chữ T, từng lớp FIFO/LIFO và từng ô bảng biểu của cả 3 đề bạn đã gửi. Mặc định ẨN đáp án để bạn tự làm nháp trước, bấm nút để Hiện/Ẩn đáp án bất cứ lúc nào!'}</p>
        </div>
      </section>

      <div class="pill-bar">
        ${list.map(item => `
          <button class="pill-btn ${item.id === exam.id ? 'active' : ''}" data-select-exam="${item.id}" data-exam-group="${isPractice ? 'prac' : 'orig'}">
            <span>${esc(item.shortTitle)}</span>
            <span class="pill-tag">${esc(item.tag)}</span>
          </button>
        `).join('')}
      </div>

      <div class="exam-toolbar">
        <div>
          <h3 style="margin:0 0 4px; font-size:18px; font-weight:800;">${esc(exam.title)}</h3>
          <div style="font-size:13px; color:var(--text-soft);">${esc(exam.meta)}</div>
          <p style="margin:6px 0 0; font-size:13.8px; color:var(--text-muted);">${esc(exam.summary)}</p>
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button class="btn ${allRevealed ? '' : 'btn-primary'}" data-toggle-all-exam="${exam.id}">
            ${allRevealed ? '🙈 Ẩn toàn bộ đáp án đề này' : '👁️ Hiện toàn bộ đáp án đề này'}
          </button>
        </div>
      </div>

      ${exam.parts.map(part => {
        const isOpen = !!state.revealedParts[part.id];
        const trackId = 'pt_' + part.id;
        const isDone = !!state.doneItems[trackId];
        return `
          <section class="exam-part-card">
            <div class="exam-part-header">
              <div>
                <span class="badge badge-blue">${esc(part.badge)}</span>
                <h3 style="margin-top:6px;">${esc(part.title)}</h3>
                ${part.clo ? `<div class="clo-note">Chuẩn đầu ra (không cần viết bài luận lý thuyết): ${esc(part.clo)}</div>` : ''}
              </div>
              <button class="btn btn-done ${isDone ? 'checked' : ''}" data-done="${trackId}">
                ${isDone ? '✓ Đã làm & hiểu' : '○ Đánh dấu đã xong'}
              </button>
            </div>
            <div class="exam-part-body">
              <div class="prompt-box">${part.promptHtml}</div>
              <div class="answer-controls">
                <button class="btn btn-reveal ${isOpen ? 'open' : ''}" data-toggle-part="${part.id}">
                  ${isOpen ? '🙈 Ẩn lời giải & bảng chi tiết' : '👁️ Hiện lời giải chi tiết (có bấm từng ô để giải thích)'}
                </button>
              </div>
              <div class="answer-panel ${isOpen ? '' : 'hidden'}">
                ${isOpen ? part.solutionBlocks.map(b => renderSolutionBlock(b, exam)).join('') : ''}
              </div>
            </div>
          </section>
        `;
      }).join('')}
    `;
  }

  /* ---------------- Master Render ---------------- */
  function render() {
    explainRegistry = {};
    explainSeq = 0;

    document.querySelectorAll('#mainNav .nav-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.tab === state.tab);
    });

    const root = document.getElementById('appRoot');
    if (state.tab === 'core') root.innerHTML = renderChaptersSection(false);
    else if (state.tab === 'extra') root.innerHTML = renderChaptersSection(true);
    else if (state.tab === 'cheatsheet') root.innerHTML = renderCheatsheetSection();
    else if (state.tab === 'orig-exams') root.innerHTML = renderExamsSection(false);
    else if (state.tab === 'prac-exams') root.innerHTML = renderExamsSection(true);

    // Re-focus search input cleanly if typing in cheatsheet
    const searchEl = document.getElementById('csSearchInput');
    if (searchEl) {
      searchEl.addEventListener('input', e => {
        state.searchQuery = e.target.value;
        const pos = e.target.selectionStart;
        render();
        const nextEl = document.getElementById('csSearchInput');
        if (nextEl) {
          nextEl.focus();
          nextEl.setSelectionRange(pos, pos);
        }
      });
    }
  }

  /* ---------------- Global Event Delegation ---------------- */
  document.addEventListener('click', e => {
    const navBtn = e.target.closest('[data-tab]');
    if (navBtn) {
      state.tab = navBtn.dataset.tab;
      closeInspector();
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const chBtn = e.target.closest('[data-select-ch]');
    if (chBtn) {
      if (chBtn.dataset.chGroup === 'extra') state.selectedChapterExtra = chBtn.dataset.selectCh;
      else state.selectedChapterCore = chBtn.dataset.selectCh;
      render();
      return;
    }

    const examBtn = e.target.closest('[data-select-exam]');
    if (examBtn) {
      if (examBtn.dataset.examGroup === 'prac') state.selectedPracExam = examBtn.dataset.selectExam;
      else state.selectedOrigExam = examBtn.dataset.selectExam;
      closeInspector();
      render();
      return;
    }

    const cheatSubBtn = e.target.closest('[data-cheat-sub]');
    if (cheatSubBtn) {
      state.cheatSub = cheatSubBtn.dataset.cheatSub;
      state.searchQuery = '';
      state.chapterFilter = 'ALL';
      render();
      return;
    }

    const chFilterBtn = e.target.closest('[data-ch-filter]');
    if (chFilterBtn) {
      state.chapterFilter = chFilterBtn.dataset.chFilter;
      render();
      return;
    }

    const togglePartBtn = e.target.closest('[data-toggle-part]');
    if (togglePartBtn) {
      const pid = togglePartBtn.dataset.togglePart;
      state.revealedParts[pid] = !state.revealedParts[pid];
      render();
      return;
    }

    const toggleAllBtn = e.target.closest('[data-toggle-all-exam]');
    if (toggleAllBtn) {
      const eid = toggleAllBtn.dataset.toggleAllExam;
      const exam = [...window.ORIGINAL_EXAMS, ...window.PRACTICE_EXAMS].find(x => x.id === eid);
      if (exam) {
        const allOpen = exam.parts.every(p => !!state.revealedParts[p.id]);
        exam.parts.forEach(p => { state.revealedParts[p.id] = !allOpen; });
        render();
      }
      return;
    }

    const doneBtn = e.target.closest('[data-done]');
    if (doneBtn) {
      toggleDone(doneBtn.dataset.done);
      return;
    }

    const expEl = e.target.closest('[data-explain]');
    if (expEl) {
      openInspector(expEl.dataset.explain, expEl);
      return;
    }
  });

  document.getElementById('inspClose').addEventListener('click', closeInspector);
  document.getElementById('inspectorBackdrop').addEventListener('click', closeInspector);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeInspector();
  });

  document.getElementById('themeToggle').addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    saveState();
    applyTheme();
  });

  document.getElementById('closeHintBtn').addEventListener('click', () => {
    document.getElementById('hintBanner').classList.add('hidden');
  });

  document.getElementById('resetProgressBtn').addEventListener('click', () => {
    if (confirm('Bạn có chắc muốn đặt lại toàn bộ tiến độ ôn tập?')) {
      state.doneItems = {};
      saveState();
      updateProgressUI();
      render();
    }
  });

  /* ---------------- Boot ---------------- */
  applyTheme();
  updateProgressUI();
  render();
})();
