(function () {
  const BOOK = window.GRC_BOOK;
  const CONCEPTS = window.GRC_CONCEPTS || [];
  const MARGINALIA = window.GRC_MARGINALIA || {};
  if (!BOOK) return;

  const STORAGE_KEY = 'grc-journal-v2';
  const isEmbed = new URLSearchParams(location.search).get('embed') === '1';

  // Esc-to-close bridge when embedded in Rizet House
  if (isEmbed) {
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !document.querySelector('dialog[open]') && document.activeElement?.tagName !== 'TEXTAREA') {
        try { window.parent.postMessage({ type: 'rizet-demo-close' }, '*'); } catch (_) {}
      }
    });
  }

  const allPassages = [];
  BOOK.chapters.forEach((ch, ci) => {
    ch.passages.forEach((p, pi) => {
      allPassages.push({ ...p, chapterId: ch.id, chapterTitle: ch.title, chapterIndex: ci, localIndex: pi, globalIndex: allPassages.length });
    });
  });

  function loadSaved() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    } catch (_) {
      return {};
    }
  }
  function persistSaved(data) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); } catch (_) {}
  }

  const saved = loadSaved();
  const state = {
    lang: document.documentElement.lang.startsWith('en') ? 'en' : 'zh',
    passageId: allPassages.some((p) => p.id === saved.passageId) ? saved.passageId : allPassages[0].id,
    visited: new Set(saved.visited || [allPassages[0].id]),
    lineFocus: false,
    selectedParaIdx: null,
    activeMode: null, // 'clarify' | 'unpack' | 'question'
    pulseParaIdx: null,
    rightTab: 'margin', // 'margin' | 'echo' | 'journal'
    activeConceptId: CONCEPTS[0]?.id || null,
    socraticPicked: {}, // { [passageId]: optionIdx }
    socraticRevealed: {}, // { [passageId]: true }
    notes: saved.notes || {}, // { [passageId]: string }
    savedExcerpts: saved.savedExcerpts || [], // [{ passageId, mode, text }]
    drawer: null,
    toast: '',
  };

  let toastTimer = 0;
  function showToast(msg) {
    state.toast = msg;
    document.getElementById('grcStatus').textContent = msg;
    if (document.querySelector('dialog[open]')) document.querySelector('dialog[open] .grc-drawer-status').textContent = msg;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      state.toast = '';
      document.getElementById('grcStatus').textContent = '';
      const drawerStatus = document.querySelector('.grc-drawer-status');
      if (drawerStatus) drawerStatus.textContent = '';
    }, 2200);
  }

  function saveState() {
    persistSaved({
      passageId: state.passageId,
      visited: Array.from(state.visited),
      notes: state.notes,
      savedExcerpts: state.savedExcerpts,
    });
  }

  const L = (obj) => (typeof obj === 'string' ? obj : (obj?.[state.lang] || obj?.zh || ''));
  const UI = {
    zh: {
      edition: 'READING EDITION · 01',
      toc: '目录 · 9 段精读',
      lineFocus: '焦点行',
      contents: '目录',
      close: '关闭',
      source: '本段导读',
      paragraph: '自然段',
      revealNote: '打开第{n}段的导读',
      langSwitch: 'EN',
      interactHint: '点击正文任意段落可唤起「释义 / 拆解 / 追问」；点击绿色虚线词可追踪跨段概念回声',
      clarify: '释义',
      unpack: '拆解',
      question: '追问',
      socraticKicker: 'SOCRATIC PAUSE · 苏格拉底停顿',
      clueTag: 'LAYER 01 · 思考线索',
      clueSource: '回到第{n}自然段',
      revealBtn: '揭示作者论证 →',
      argTag: 'LAYER 02 · 作者论证',
      jumpNext: '顺着这条线索读下一段 →',
      prev: '← 上一段',
      next: '下一段 →',
      tabMargin: '页边注',
      tabEcho: '概念回声',
      tabJournal: '阅读手记',
      marginEmptyTitle: '安静留白区',
      marginEmptyBody: '点击正文的一段，选择释义、拆解或追问。导读会在原文下展开。',
      marginTag: 'MARGIN NOTE',
      backToText: '定位回原文',
      saveToJournal: '记入手记',
      savedToast: '已收录至阅读手记',
      echoIntro: '点击概念节点，查看它在全篇的 3 处回声并直接跳转高亮：',
      journalPrompt: '写下这段阅读里让你停顿的一句话、一个反例，或还没想明白的问题：',
      journalPlaceholder: '例如：我刚才把对方的“语气急”当成了事实，其实只是我的解释……',
      exportMd: '导出手记 (.md)',
      exportedToast: '已导出 Markdown 阅读手记',
      savedHeader: '已收录的边注摘录',
    },
    en: {
      edition: 'READING EDITION · 01',
      toc: 'CONTENTS · 9 PASSAGES',
      lineFocus: 'Line Focus',
      contents: 'Contents',
      close: 'Close',
      source: 'Passage guide',
      paragraph: 'Paragraph',
      revealNote: 'Open guidance for paragraph {n}',
      langSwitch: '中文',
      interactHint: 'Click any paragraph for Clarify / Unpack / Question; click dotted olive terms for Concept Echoes.',
      clarify: 'Clarify',
      unpack: 'Unpack',
      question: 'Question',
      socraticKicker: 'SOCRATIC PAUSE',
      clueTag: 'LAYER 01 · GUIDING CLUE',
      clueSource: 'Return to paragraph {n}',
      revealBtn: "Reveal Author's Argument →",
      argTag: "LAYER 02 · AUTHOR'S ARGUMENT",
      jumpNext: 'Follow this thread →',
      prev: '← Previous',
      next: 'Next →',
      tabMargin: 'Marginalia',
      tabEcho: 'Concept Echo',
      tabJournal: 'Journal',
      marginEmptyTitle: 'QUIET MARGIN',
      marginEmptyBody: 'Choose a paragraph, then Clarify, Unpack, or Question. Guidance opens beside the source text.',
      marginTag: 'MARGIN NOTE',
      backToText: 'Locate in text',
      saveToJournal: 'Save to journal',
      savedToast: 'Saved to Reading Journal',
      echoIntro: 'Select a concept to trace how it echoes across chapters and jump back to the source:',
      journalPrompt: 'Capture one thought, counterexample, or open question from this passage:',
      journalPlaceholder: 'e.g., I treated someone’s rushed tone as a fact when it was only my interpretation…',
      exportMd: 'Export Journal (.md)',
      exportedToast: 'Exported Markdown reading journal',
      savedHeader: 'Collected Marginalia',
    },
  };

  const t = (key) => UI[state.lang][key];

  function escHtml(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function highlightConcepts(rawText) {
    // Select concept ranges in the original text, never within already-emitted markup.
    const matches = [];
    const text = state.lang === 'en' ? rawText.toLowerCase() : rawText;
    for (const c of CONCEPTS) {
      for (const term of (c.terms[state.lang] || [])) {
        const start = text.indexOf(state.lang === 'en' ? term.toLowerCase() : term);
        if (start < 0) continue;
        const end = start + term.length;
        if (matches.some((m) => start < m.end && end > m.start)) continue;
        matches.push({ start, end, id: c.id });
        break;
      }
    }
    let cursor = 0;
    const html = matches.sort((a, b) => a.start - b.start).map(({ start, end, id }) => {
      const active = state.rightTab === 'echo' && state.activeConceptId === id;
      const segment = escHtml(rawText.slice(cursor, start));
      cursor = end;
      return `${segment}<button type="button" class="grc-concept-term${active ? ' is-active' : ''}" data-concept="${id}">${escHtml(rawText.slice(start, end))}</button>`;
    }).join('');
    return html + escHtml(rawText.slice(cursor));
  }

  function getPassage(id) {
    return allPassages.find((p) => p.id === id) || allPassages[0];
  }

  const wide = window.matchMedia('(min-width: 1081px)');
  const motion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';
  let drawerTrigger = null;

  function goToPassage(id, anchor = null) {
    const target = getPassage(id);
    state.passageId = target.id;
    state.visited.add(target.id);
    state.drawer = null;
    state.selectedParaIdx = anchor;
    state.activeMode = null;
    state.pulseParaIdx = anchor;
    saveState();
    render(null);
    if (anchor !== null) locateParagraph(anchor);
    else {
      document.querySelector('.grc-heading')?.focus({ preventScroll: true });
      window.scrollTo({ top: 0, behavior: motion() });
    }
  }

  function locateParagraph(idx) {
    const target = document.querySelector(`[data-para-toggle="${idx}"]`);
    target?.focus({ preventScroll: true });
    target?.closest('.grc-para-wrap')?.scrollIntoView({ behavior: motion(), block: 'center' });
  }

  function openDrawer(kind, trigger) {
    drawerTrigger = trigger;
    state.drawer = kind;
  }

  function closeDrawer() {
    const trigger = drawerTrigger;
    state.drawer = drawerTrigger = null;
    render(null);
    if (trigger) document.querySelector(trigger)?.focus({ preventScroll: true });
  }

  function savedItemTitle(item) {
    const sp = getPassage(item.passageId);
    const suffix = Number.isInteger(item.paraIdx) ? ` · §${String(item.paraIdx + 1).padStart(2, '0')}` : '';
    return `${String(sp.globalIndex + 1).padStart(2, '0')} · ${L(sp.title)} · ${item.mode}${suffix}`;
  }

  function marginNote(p, idx, marg) {
    if (state.selectedParaIdx !== idx || !state.activeMode || !marg[state.activeMode]) return '';
    const modeLabel = t(state.activeMode);
    const pid = String(idx + 1).padStart(2, '0');
    const bodyText = L(marg[state.activeMode]);
    const alreadySaved = state.savedExcerpts.some((x) => x.passageId === p.id && x.paraIdx === idx && x.text === bodyText);
    return `
      <section class="grc-note-card grc-inline-note" id="grcInlineNote" aria-labelledby="grcInlineNoteTitle">
        <div class="grc-note-head" id="grcInlineNoteTitle">
          <span>${t('source')} · ${modeLabel}</span>
          <span>§${pid}</span>
        </div>
        <p class="grc-note-body" role="status">${escHtml(bodyText)}</p>
        <div class="grc-note-actions">
          <button type="button" class="grc-link-btn" data-act="save-margin" aria-disabled="${alreadySaved}">${alreadySaved ? t('savedToast') : t('saveToJournal')}</button>
        </div>
      </section>`;
  }

  function exportMarkdown() {
    const lines = [`# ${L(BOOK.title)} — ${t('tabJournal')}`, ''];
    for (const p of allPassages) {
      const note = (state.notes[p.id] || '').trim();
      const clips = state.savedExcerpts.filter((x) => x.passageId === p.id);
      if (!note && !clips.length) continue;
      lines.push(`## ${String(p.globalIndex + 1).padStart(2, '0')} · ${L(p.title)}`);
      if (note) lines.push('', note);
      for (const c of clips) {
        const anchor = Number.isInteger(c.paraIdx) ? ` · §${String(c.paraIdx + 1).padStart(2, '0')}` : '';
        lines.push('', `> [${c.mode.toUpperCase()}${anchor}] ${c.text}`);
      }
      lines.push('');
    }
    if (lines.length <= 2) {
      lines.push(state.lang === 'zh' ? '（尚未记录手记，点击正文边注或填写阅读手记后再导出。）' : '(No reflections captured yet.)');
    }
    const blob = new Blob([lines.join('\n')], { type: 'text/markdown;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'guided-reading-journal.md';
    a.click();
    URL.revokeObjectURL(a.href);
    showToast(t('exportedToast'));
  }

  function describeFocus(el) {
    if (!el?.closest('#app')) return null;
    if (el.id) return `#${CSS.escape(el.id)}`;
    const attr = Array.from(el.attributes).find(({ name }) => name.startsWith('data-'));
    if (!attr) return null;
    const zone = el.closest('.grc-drawer, .grc-topbar, .grc-mobile-nav, .grc-sheet, .grc-toc, .grc-margin');
    const parent = zone ? `.${CSS.escape(zone.classList[0])} ` : '';
    return `${parent}[${attr.name}="${CSS.escape(attr.value)}"]`;
  }

  function render(focusSelector = describeFocus(document.activeElement)) {
    const p = getPassage(state.passageId);
    const marg = MARGINALIA[p.id] || {};
    const pct = Math.round((state.visited.size / allPassages.length) * 100);
    const pickedIdx = state.socraticPicked[p.id];
    const hasPicked = pickedIdx !== undefined;
    const isRevealed = Boolean(state.socraticRevealed[p.id]);
    const pickedOpt = hasPicked ? p.node.options[pickedIdx] : null;
    const prevP = allPassages[p.globalIndex - 1] || null;
    const nextP = allPassages[p.globalIndex + 1] || null;

    // Right rail body
    let rightHtml = '';
    if (state.rightTab === 'margin') {
      rightHtml = `
        <div class="grc-margin-empty">
          ${state.selectedParaIdx !== null ? `
            <strong>${t('tabMargin')} · §${String(state.selectedParaIdx + 1).padStart(2, '0')}</strong>
            <p>“${escHtml(L(p.paragraphs[state.selectedParaIdx]).slice(0, 68))}…”</p>
            <button type="button" class="grc-link-btn" data-act="locate-para">${t('backToText')}</button>` : `
            <strong>${t('marginEmptyTitle')}</strong>
            <p>${t('marginEmptyBody')}</p>`}
        </div>`;
    } else if (state.rightTab === 'echo') {
      const curConcept = CONCEPTS.find((c) => c.id === state.activeConceptId) || CONCEPTS[0];
      rightHtml = `
        <div class="grc-echo-list">
          <div class="grc-echo-chip-row">
            ${CONCEPTS.map((c) => `<button type="button" class="grc-echo-chip${c.id === curConcept.id ? ' is-active' : ''}" data-pick-concept="${c.id}">${escHtml(L(c.label))}</button>`).join('')}
          </div>
          <div class="grc-note-card" style="border-left-color:var(--olive);">
            <div class="grc-note-head" style="color:var(--olive);">
              <span>CONCEPT ECHO</span>
              <span>${curConcept.echoes.length} NODES</span>
            </div>
            <p class="grc-note-body">${escHtml(L(curConcept.summary))}</p>
          </div>
          ${curConcept.echoes.map((e) => {
            const ep = getPassage(e.passageId);
            return `
              <button type="button" class="grc-echo-node${e.passageId === p.id ? ' is-current' : ''}" data-jump-passage="${e.passageId}">
                <div class="grc-echo-stage">${escHtml(L(e.stage))} · ${String(ep.globalIndex + 1).padStart(2, '0')} ${escHtml(L(ep.title))}</div>
                <div class="grc-echo-text">${escHtml(L(e.note))}</div>
              </button>`;
          }).join('')}
        </div>`;
    } else {
      const curNote = state.notes[p.id] || '';
      rightHtml = `
        <div class="grc-journal-box">
          <label class="grc-journal-label" for="grcJournalInput">${t('journalPrompt')}</label>
          <textarea class="grc-journal-textarea" id="grcJournalInput" placeholder="${escHtml(t('journalPlaceholder'))}">${escHtml(curNote)}</textarea>
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span style="font:500 10.5px/1 var(--font-mono);color:var(--ink-muted);">LOCAL AUTO-SAVE</span>
            <button type="button" class="grc-pill" data-act="export-md">${t('exportMd')}</button>
          </div>
          ${state.savedExcerpts.length ? `
            <div style="margin-top:8px;font:600 10.5px/1 var(--font-mono);letter-spacing:0.12em;color:var(--brass);">${t('savedHeader')} (${state.savedExcerpts.length})</div>
            <div class="grc-saved-list">
              ${state.savedExcerpts.map((item) => {
                const meta = escHtml(savedItemTitle(item));
                return `<div class="grc-saved-item">
                  ${Number.isInteger(item.paraIdx) ? `<button type="button" class="grc-link-btn grc-saved-meta" data-saved-source="${item.passageId}:${item.paraIdx}">${meta}</button>` : `<div class="grc-saved-meta">${meta}</div>`}
                  ${escHtml(item.text)}
                </div>`;
              }).join('')}
            </div>` : ''}
        </div>`;
    }

    const navHtml = `
      <nav class="grc-toc${state.drawer === 'toc' ? ' in-drawer' : ''}" aria-label="${t('contents')}">
        <div class="grc-toc-head">${t('toc')}</div>
        ${BOOK.chapters.map((ch, ci) => `
          <div class="grc-ch-group">
            <div class="grc-ch-title">0${ci + 1} · ${escHtml(L(ch.title))}</div>
            ${ch.passages.map((item) => {
              const full = getPassage(item.id);
              const active = item.id === p.id;
              const visited = state.visited.has(item.id);
              return `<button type="button" class="grc-p-link${active ? ' is-active' : ''}${visited ? ' is-visited' : ''}" ${active ? 'aria-current="location"' : ''} data-nav-passage="${item.id}"><span class="grc-p-num">${String(full.globalIndex + 1).padStart(2, '0')}</span><span>${escHtml(L(item.title))}</span></button>`;
            }).join('')}
          </div>`).join('')}
      </nav>`;

    const count = Object.values(state.notes).filter((v) => v.trim()).length + state.savedExcerpts.length;
    const auxiliaryHtml = `
      <aside class="grc-margin${state.drawer === 'notes' ? ' in-drawer' : ''}" aria-label="${t('tabMargin')}">
        <div class="grc-margin-tabs">
          ${['margin', 'echo', 'journal'].map((tab) => `<button type="button" aria-pressed="${state.rightTab === tab}" class="grc-mtab${state.rightTab === tab ? ' is-active' : ''}" data-tab="${tab}">${t('tab' + tab[0].toUpperCase() + tab.slice(1))}</button>`).join('')}
        </div>
        ${rightHtml}
      </aside>`;
    const app = document.getElementById('app');
    const drawerScroll = app.querySelector('.grc-drawer')?.scrollTop;
    app.innerHTML = `
      <div class="grc-shell">
        <header class="grc-topbar">
          <div class="grc-topbar-inner">
            <div class="grc-brand">
              <span class="grc-kicker">${t('edition')}</span>
              <span class="grc-book-title">${escHtml(L(BOOK.title))}</span>
            </div>
            <div class="grc-tools">
              <button type="button" class="grc-pill${state.lineFocus ? ' is-active' : ''}" aria-pressed="${state.lineFocus}" data-act="toggle-focus">${t('lineFocus')}</button>
              <button type="button" class="grc-pill" data-act="toggle-lang">${t('langSwitch')}</button>
            </div>
          </div>
          <div class="grc-progress-bar" role="progressbar" aria-label="${t('toc')}" aria-valuemin="0" aria-valuemax="${allPassages.length}" aria-valuenow="${state.visited.size}"><div class="grc-progress-fill" style="width:${pct}%"></div></div>
        </header>
        <div class="grc-mobile-nav">
          <button type="button" class="grc-pill" data-act="toc" aria-haspopup="dialog" aria-expanded="${state.drawer === 'toc'}">${t('contents')} <span class="grc-pill-count">${String(p.globalIndex + 1).padStart(2, '0')} / 09</span></button>
          <button type="button" class="grc-pill" data-act="notes" aria-haspopup="dialog" aria-expanded="${state.drawer === 'notes'}">${t('tabJournal')} <span class="grc-pill-count">${count}</span></button>
        </div>

        <main class="grc-stage">
          ${state.drawer !== 'toc' ? navHtml : ''}

          <article class="grc-sheet${state.lineFocus ? ' is-line-focus' : ''}">
            <div class="grc-meta-row">
              <span class="grc-meta-accent">CHAPTER 0${p.chapterIndex + 1} · ${escHtml(L(p.chapterTitle))}</span>
              <span>${String(p.globalIndex + 1).padStart(2, '0')} / ${String(allPassages.length).padStart(2, '0')}</span>
            </div>
            <h1 class="grc-heading" tabindex="-1">${escHtml(L(p.title))}</h1>
            <p class="grc-lead">${escHtml(L(p.lead))}</p>
            <p class="grc-interact-hint">${t('interactHint')}</p>

            <div class="grc-body">
              ${p.paragraphs.map((para, idx) => {
                const isSel = state.selectedParaIdx === idx;
                const isPulse = state.pulseParaIdx === idx;
                return `
                  <div class="grc-para-wrap${isSel ? ' is-selected' : ''}${isPulse ? ' is-pulsing' : ''}" data-para-wrap="${idx}">
                    <button type="button" class="grc-para-toggle" data-para-toggle="${idx}" aria-expanded="${isSel}" aria-label="${t('revealNote').replace('{n}', idx + 1)}"><span aria-hidden="true">${String(idx + 1).padStart(2, '0')}</span></button>
                    <p class="grc-para" data-para-idx="${idx}">${highlightConcepts(L(para))}</p>
                    ${isSel ? `
                      <div class="grc-action-bar" role="group" aria-label="${t('paragraph')} ${idx + 1}">
                        ${['clarify', 'unpack', 'question'].map((mode) => `<button type="button" aria-pressed="${state.activeMode === mode}" class="grc-action-btn${state.activeMode === mode ? ' is-active' : ''}" data-margin-mode="${mode}">${t(mode)}</button>`).join('')}
                      </div>
                      ${marginNote(p, idx, marg)}` : ''}
                  </div>`;
              }).join('')}
            </div>

            <blockquote class="grc-quote">${escHtml(L(p.quote))}</blockquote>

            <section class="grc-socratic" aria-label="Socratic Pause">
              <div class="grc-socratic-kicker">${t('socraticKicker')}</div>
              <p class="grc-socratic-q">${escHtml(L(p.node.question))}</p>
              <div class="grc-options">
                ${p.node.options.map((opt, oi) => `
                  <button type="button" class="grc-opt${pickedIdx === oi ? ' is-picked' : ''}" aria-pressed="${pickedIdx === oi}" data-socratic-opt="${oi}">
                    <span class="grc-opt-key">${String.fromCharCode(65 + oi)}</span>
                    <span>${escHtml(L(opt.label))}</span>
                  </button>`).join('')}
              </div>
              ${hasPicked ? `
                <div class="grc-socratic-layer">
                  <div class="grc-layer-tag">${t('clueTag')}</div>
                  <div>${escHtml(L(marg.clue || pickedOpt.feedback))}</div>
                  ${Number.isInteger(marg.clueParaIdx) ? `<div><button type="button" class="grc-link-btn grc-clue-source" data-clue-source="${marg.clueParaIdx}">${t('clueSource').replace('{n}', marg.clueParaIdx + 1)}</button></div>` : ''}
                  ${!isRevealed ? `<button type="button" class="grc-reveal-btn" data-act="reveal-socratic">${t('revealBtn')}</button>` : ''}
                </div>` : ''}
              ${hasPicked && isRevealed ? `
                <div class="grc-socratic-layer">
                  <div class="grc-layer-tag" style="color:var(--brass);">${t('argTag')}</div>
                  <div>${escHtml(L(pickedOpt.feedback))}</div>
                  ${pickedOpt.next && pickedOpt.next !== p.id ? `<button type="button" class="grc-next-btn" data-jump-passage="${pickedOpt.next}">${t('jumpNext')}</button>` : ''}
                </div>` : ''}
            </section>

            <footer class="grc-sheet-foot">
              <button type="button" class="grc-nav-btn" ${prevP ? `data-nav-passage="${prevP.id}"` : 'disabled'}>${t('prev')}</button>
              <button type="button" class="grc-nav-btn" ${nextP ? `data-nav-passage="${nextP.id}"` : 'disabled'}>${t('next')}</button>
            </footer>
          </article>

          ${state.drawer !== 'notes' ? auxiliaryHtml : ''}
        </main>
      </div>
      ${state.drawer ? `
        <dialog class="grc-drawer" aria-labelledby="grcDrawerHeading">
          <div class="grc-drawer-head">
            <h2 id="grcDrawerHeading">${state.drawer === 'toc' ? t('contents') : t('tabMargin') + ' / ' + t('tabJournal')}</h2>
            <button type="button" class="grc-pill" data-act="close-drawer" autofocus>${t('close')}</button>
          </div>
          ${state.drawer === 'toc' ? navHtml : auxiliaryHtml}
          <div class="grc-drawer-status grc-toast" role="status">${escHtml(state.toast)}</div>
        </dialog>` : ''}
      <div class="grc-toast" role="status" id="grcStatus">${escHtml(state.toast)}</div>`;

    bindEvents();
    const drawer = app.querySelector('.grc-drawer');
    if (drawer) {
      drawer.showModal();
      if (drawerScroll != null) drawer.scrollTop = drawerScroll;
    }
    if (focusSelector) app.querySelector(focusSelector)?.focus({ preventScroll: true });
  }

  function bindEvents() {
    const app = document.getElementById('app');

    app.querySelectorAll('[data-nav-passage]').forEach((el) => {
      el.addEventListener('click', () => goToPassage(el.dataset.navPassage));
    });
    app.querySelectorAll('[data-jump-passage]').forEach((el) => {
      el.addEventListener('click', () => goToPassage(el.dataset.jumpPassage, 0));
    });
    app.querySelectorAll('[data-tab]').forEach((el) => {
      el.addEventListener('click', () => {
        state.rightTab = el.dataset.tab;
        render();
      });
    });
    app.querySelectorAll('[data-concept]').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        state.activeConceptId = el.dataset.concept;
        state.rightTab = 'echo';
        if (!wide.matches) openDrawer('notes', describeFocus(el));
        render(wide.matches ? undefined : '.grc-drawer [data-act=close-drawer]');
      });
    });
    app.querySelectorAll('[data-pick-concept]').forEach((el) => {
      el.addEventListener('click', () => {
        state.activeConceptId = el.dataset.pickConcept;
        render();
      });
    });
    function selectPara(idx, canClose) {
      state.selectedParaIdx = canClose && state.selectedParaIdx === idx ? null : idx;
      state.activeMode = null;
      state.pulseParaIdx = null;
      state.rightTab = 'margin';
      render(`[data-para-toggle="${idx}"]`);
    }
    app.querySelectorAll('[data-para-toggle]').forEach((el) => {
      el.addEventListener('click', () => selectPara(Number(el.dataset.paraToggle), true));
    });
    app.querySelectorAll('[data-para-idx]').forEach((el) => {
      el.addEventListener('click', () => {
        const idx = Number(el.dataset.paraIdx);
        if (!window.getSelection()?.isCollapsed || state.selectedParaIdx === idx) return;
        selectPara(idx, false);
      });
    });
    app.querySelectorAll('[data-margin-mode]').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        state.activeMode = el.dataset.marginMode;
        state.rightTab = 'margin';
        render();
      });
    });
    app.querySelectorAll('[data-socratic-opt]').forEach((el) => {
      el.addEventListener('click', () => {
        const oi = Number(el.dataset.socraticOpt);
        state.socraticPicked[state.passageId] = oi;
        render();
      });
    });

    app.querySelector('[data-act="toggle-focus"]')?.addEventListener('click', () => {
      state.lineFocus = !state.lineFocus;
      render();
    });
    app.querySelector('[data-act="toggle-lang"]')?.addEventListener('click', () => {
      state.lang = state.lang === 'zh' ? 'en' : 'zh';
      document.documentElement.lang = state.lang === 'zh' ? 'zh-CN' : 'en';
      render();
    });
    app.querySelector('[data-clue-source]')?.addEventListener('click', (event) => {
      const idx = Number(event.currentTarget.dataset.clueSource);
      state.selectedParaIdx = state.pulseParaIdx = idx;
      state.activeMode = null;
      state.rightTab = 'margin';
      render(null);
      locateParagraph(idx);
    });
    app.querySelector('[data-act="reveal-socratic"]')?.addEventListener('click', () => {
      state.socraticRevealed[state.passageId] = true;
      render();
    });
    app.querySelector('[data-act="locate-para"]')?.addEventListener('click', () => {
      state.pulseParaIdx = state.selectedParaIdx;
      state.drawer = drawerTrigger = null;
      render(null);
      locateParagraph(state.selectedParaIdx);
    });
    app.querySelectorAll('[data-saved-source]').forEach((el) => {
      el.addEventListener('click', () => {
        const [id, index] = el.dataset.savedSource.split(':');
        goToPassage(id, Number(index));
      });
    });
    app.querySelector('[data-act="save-margin"]')?.addEventListener('click', (event) => {
      if (event.currentTarget.getAttribute('aria-disabled') === 'true') return;
      const marg = MARGINALIA[state.passageId] || {};
      const body = L(marg[state.activeMode] || '');
      if (body) {
        state.savedExcerpts.unshift({ passageId: state.passageId, paraIdx: state.selectedParaIdx, mode: t(state.activeMode), text: body });
        saveState();
        render();
        showToast(t('savedToast'));
      }
    });
    app.querySelector('[data-act="toc"]')?.addEventListener('click', () => {
      openDrawer('toc', '[data-act="toc"]');
      render('.grc-drawer [aria-current="location"]');
    });
    app.querySelector('[data-act="notes"]')?.addEventListener('click', () => {
      openDrawer('notes', '[data-act="notes"]');
      state.rightTab = 'journal';
      render('.grc-drawer [data-act="close-drawer"]');
    });
    app.querySelector('[data-act="close-drawer"]')?.addEventListener('click', closeDrawer);
    const drawer = app.querySelector('.grc-drawer');
    drawer?.addEventListener('cancel', (event) => {
      event.preventDefault();
      closeDrawer();
    });
    drawer?.addEventListener('click', (event) => {
      if (event.target === drawer && event.clientY < drawer.getBoundingClientRect().top) closeDrawer();
    });
    app.querySelector('[data-act="export-md"]')?.addEventListener('click', exportMarkdown);

    const textarea = document.getElementById('grcJournalInput');
    if (textarea) {
      textarea.addEventListener('input', () => {
        state.notes[state.passageId] = textarea.value;
        saveState();
      });
    }
  }

  wide.addEventListener('change', () => {
    if (wide.matches && state.drawer) closeDrawer();
  });
  render();
})();
