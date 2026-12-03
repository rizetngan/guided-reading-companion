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
      if (e.key === 'Escape' && document.activeElement?.tagName !== 'TEXTAREA') {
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
    passageId: allPassages[0].id,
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
    toast: '',
  };

  let toastTimer = 0;
  function showToast(msg) {
    state.toast = msg;
    render();
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { state.toast = ''; render(); }, 2200);
  }

  function saveState() {
    persistSaved({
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
      langSwitch: 'EN',
      interactHint: '点击正文任意段落可唤起「释义 / 拆解 / 追问」；点击绿色虚线词可追踪跨段概念回声',
      clarify: '释义',
      unpack: '拆解',
      question: '追问',
      socraticKicker: 'SOCRATIC PAUSE · 苏格拉底停顿',
      clueTag: 'LAYER 01 · 思考线索',
      revealBtn: '揭示作者论证 →',
      argTag: 'LAYER 02 · 作者论证',
      jumpNext: '顺着这条线索读下一段 →',
      prev: '← 上一段',
      next: '下一段 →',
      tabMargin: '页边注',
      tabEcho: '概念回声',
      tabJournal: '阅读手记',
      marginEmptyTitle: '安静留白区',
      marginEmptyBody: '默认不打扰正文。点击左侧任意一段文字，选择「释义 / 拆解 / 追问」，边注会锚定在这里展开。',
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
      langSwitch: '中文',
      interactHint: 'Click any paragraph for Clarify / Unpack / Question; click dotted olive terms for Concept Echoes.',
      clarify: 'Clarify',
      unpack: 'Unpack',
      question: 'Question',
      socraticKicker: 'SOCRATIC PAUSE',
      clueTag: 'LAYER 01 · GUIDING CLUE',
      revealBtn: "Reveal Author's Argument →",
      argTag: "LAYER 02 · AUTHOR'S ARGUMENT",
      jumpNext: 'Follow this thread →',
      prev: '← Previous',
      next: 'Next →',
      tabMargin: 'Marginalia',
      tabEcho: 'Concept Echo',
      tabJournal: 'Journal',
      marginEmptyTitle: 'QUIET MARGIN',
      marginEmptyBody: 'The margin stays calm by default. Click any paragraph on the page and choose Clarify, Unpack, or Question to anchor a note here.',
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
    let html = escHtml(rawText);
    const used = new Set();
    for (const c of CONCEPTS) {
      const terms = c.terms[state.lang] || [];
      for (const term of terms) {
        if (used.has(c.id)) break;
        const safe = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const re = new RegExp(`(${safe})`, state.lang === 'en' ? 'i' : '');
        if (re.test(html)) {
          const activeCls = state.rightTab === 'echo' && state.activeConceptId === c.id ? ' is-active' : '';
          html = html.replace(re, `<span class="grc-concept-term${activeCls}" data-concept="${c.id}">$1</span>`);
          used.add(c.id);
        }
      }
    }
    return html;
  }

  function getPassage(id) {
    return allPassages.find((p) => p.id === id) || allPassages[0];
  }

  function goToPassage(id, pulseFirst = false) {
    const target = getPassage(id);
    state.passageId = target.id;
    state.visited.add(target.id);
    state.selectedParaIdx = pulseFirst ? 0 : null;
    state.activeMode = null;
    state.pulseParaIdx = pulseFirst ? 0 : null;
    saveState();
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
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
        lines.push('', `> [${c.mode.toUpperCase()}] ${c.text}`);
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

  function render() {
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
      if (state.selectedParaIdx !== null && state.activeMode && marg[state.activeMode]) {
        const modeLabel = t(state.activeMode);
        const excerpt = L(p.paragraphs[state.selectedParaIdx] || p.paragraphs[0]);
        const bodyText = L(marg[state.activeMode]);
        rightHtml = `
          <div class="grc-note-card">
            <div class="grc-note-head">
              <span>${t('marginTag')} · ${modeLabel}</span>
              <span>§0${state.selectedParaIdx + 1}</span>
            </div>
            <p class="grc-note-excerpt">“${escHtml(excerpt.slice(0, 68))}${excerpt.length > 68 ? '…' : ''}”</p>
            <p class="grc-note-body">${escHtml(bodyText)}</p>
            <div class="grc-note-actions">
              <button type="button" class="grc-link-btn" data-act="locate-para">${t('backToText')}</button>
              <button type="button" class="grc-link-btn" data-act="save-margin">${t('saveToJournal')}</button>
            </div>
          </div>`;
      } else {
        rightHtml = `
          <div class="grc-margin-empty">
            <strong>${t('marginEmptyTitle')}</strong>
            ${t('marginEmptyBody')}
          </div>`;
      }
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
          <div style="font-size:12.5px;color:var(--ink-muted);line-height:1.6;">${t('journalPrompt')}</div>
          <textarea class="grc-journal-textarea" id="grcJournalInput" placeholder="${escHtml(t('journalPlaceholder'))}">${escHtml(curNote)}</textarea>
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span style="font:500 10.5px/1 var(--font-mono);color:var(--ink-muted);">LOCAL AUTO-SAVE</span>
            <button type="button" class="grc-pill" data-act="export-md">${t('exportMd')}</button>
          </div>
          ${state.savedExcerpts.length ? `
            <div style="margin-top:8px;font:600 10.5px/1 var(--font-mono);letter-spacing:0.12em;color:var(--brass);">${t('savedHeader')} (${state.savedExcerpts.length})</div>
            <div class="grc-saved-list">
              ${state.savedExcerpts.map((item) => {
                const sp = getPassage(item.passageId);
                return `<div class="grc-saved-item"><div class="grc-saved-meta">${String(sp.globalIndex + 1).padStart(2, '0')} · ${escHtml(L(sp.title))} · ${escHtml(item.mode)}</div>${escHtml(item.text)}</div>`;
              }).join('')}
            </div>` : ''}
        </div>`;
    }

    const app = document.getElementById('app');
    app.innerHTML = `
      <div class="grc-shell">
        <header class="grc-topbar">
          <div class="grc-brand">
            <span class="grc-kicker">${t('edition')}</span>
            <span class="grc-book-title">${escHtml(L(BOOK.title))}</span>
          </div>
          <div class="grc-tools">
            <button type="button" class="grc-pill${state.lineFocus ? ' is-active' : ''}" data-act="toggle-focus">${t('lineFocus')}</button>
            <button type="button" class="grc-pill${state.rightTab === 'echo' ? ' is-active' : ''}" data-tab="echo">${t('tabEcho')}</button>
            <button type="button" class="grc-pill${state.rightTab === 'journal' ? ' is-active' : ''}" data-tab="journal">${t('tabJournal')} <span class="grc-pill-count">${Object.values(state.notes).filter((v) => v.trim()).length + state.savedExcerpts.length}</span></button>
            <button type="button" class="grc-pill" data-act="toggle-lang">${t('langSwitch')}</button>
          </div>
        </header>
        <div class="grc-progress-bar"><div class="grc-progress-fill" style="width:${pct}%"></div></div>

        <main class="grc-stage">
          <nav class="grc-toc" aria-label="Chapters">
            <div class="grc-toc-head">${t('toc')}</div>
            ${BOOK.chapters.map((ch, ci) => `
              <div class="grc-ch-group">
                <div class="grc-ch-title">0${ci + 1} · ${escHtml(L(ch.title))}</div>
                ${ch.passages.map((item) => {
                  const full = getPassage(item.id);
                  const active = item.id === p.id;
                  const visited = state.visited.has(item.id);
                  return `<button type="button" class="grc-p-link${active ? ' is-active' : ''}${visited ? ' is-visited' : ''}" data-nav-passage="${item.id}"><span class="grc-p-num">${String(full.globalIndex + 1).padStart(2, '0')}</span><span>${escHtml(L(item.title))}</span></button>`;
                }).join('')}
              </div>`).join('')}
          </nav>

          <article class="grc-sheet${state.lineFocus ? ' is-line-focus' : ''}">
            <div class="grc-meta-row">
              <span class="grc-meta-accent">CHAPTER 0${p.chapterIndex + 1} · ${escHtml(L(p.chapterTitle))}</span>
              <span>${String(p.globalIndex + 1).padStart(2, '0')} / ${String(allPassages.length).padStart(2, '0')}</span>
            </div>
            <h1 class="grc-heading">${escHtml(L(p.title))}</h1>
            <p class="grc-lead">${escHtml(L(p.lead))}</p>
            <p class="grc-interact-hint">${t('interactHint')}</p>

            <div class="grc-body">
              ${p.paragraphs.map((para, idx) => {
                const isSel = state.selectedParaIdx === idx;
                const isPulse = state.pulseParaIdx === idx;
                return `
                  <div class="grc-para-wrap${isSel ? ' is-selected' : ''}${isPulse ? ' is-pulsing' : ''}" data-para-wrap="${idx}">
                    <p class="grc-para" data-para-idx="${idx}">${highlightConcepts(L(para))}</p>
                    ${isSel ? `
                      <div class="grc-action-bar" role="toolbar">
                        <button type="button" class="grc-action-btn${state.activeMode === 'clarify' ? ' is-active' : ''}" data-margin-mode="clarify">${t('clarify')}</button>
                        <button type="button" class="grc-action-btn${state.activeMode === 'unpack' ? ' is-active' : ''}" data-margin-mode="unpack">${t('unpack')}</button>
                        <button type="button" class="grc-action-btn${state.activeMode === 'question' ? ' is-active' : ''}" data-margin-mode="question">${t('question')}</button>
                      </div>` : ''}
                  </div>`;
              }).join('')}
            </div>

            <blockquote class="grc-quote">${escHtml(L(p.quote))}</blockquote>

            <section class="grc-socratic" aria-label="Socratic Pause">
              <div class="grc-socratic-kicker">${t('socraticKicker')}</div>
              <p class="grc-socratic-q">${escHtml(L(p.node.question))}</p>
              <div class="grc-options">
                ${p.node.options.map((opt, oi) => `
                  <button type="button" class="grc-opt${pickedIdx === oi ? ' is-picked' : ''}" data-socratic-opt="${oi}">
                    <span class="grc-opt-key">${String.fromCharCode(65 + oi)}</span>
                    <span>${escHtml(L(opt.label))}</span>
                  </button>`).join('')}
              </div>
              ${hasPicked ? `
                <div class="grc-socratic-layer">
                  <div class="grc-layer-tag">${t('clueTag')}</div>
                  <div>${escHtml(L(marg.clue || pickedOpt.feedback))}</div>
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

          <aside class="grc-margin" aria-label="Marginalia">
            <div class="grc-margin-tabs">
              <button type="button" class="grc-mtab${state.rightTab === 'margin' ? ' is-active' : ''}" data-tab="margin">${t('tabMargin')}</button>
              <button type="button" class="grc-mtab${state.rightTab === 'echo' ? ' is-active' : ''}" data-tab="echo">${t('tabEcho')}</button>
              <button type="button" class="grc-mtab${state.rightTab === 'journal' ? ' is-active' : ''}" data-tab="journal">${t('tabJournal')}</button>
            </div>
            ${rightHtml}
          </aside>
        </main>
      </div>
      ${state.toast ? `<div class="grc-toast">${escHtml(state.toast)}</div>` : ''}`;

    bindEvents();
  }

  function bindEvents() {
    const app = document.getElementById('app');

    app.querySelectorAll('[data-nav-passage]').forEach((el) => {
      el.addEventListener('click', () => goToPassage(el.dataset.navPassage, false));
    });
    app.querySelectorAll('[data-jump-passage]').forEach((el) => {
      el.addEventListener('click', () => goToPassage(el.dataset.jumpPassage, true));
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
        render();
      });
    });
    app.querySelectorAll('[data-pick-concept]').forEach((el) => {
      el.addEventListener('click', () => {
        state.activeConceptId = el.dataset.pickConcept;
        render();
      });
    });
    app.querySelectorAll('[data-para-idx]').forEach((el) => {
      el.addEventListener('click', () => {
        const idx = Number(el.dataset.paraIdx);
        state.selectedParaIdx = idx;
        state.pulseParaIdx = null;
        if (!state.activeMode) state.activeMode = 'clarify';
        state.rightTab = 'margin';
        render();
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
    app.querySelector('[data-act="reveal-socratic"]')?.addEventListener('click', () => {
      state.socraticRevealed[state.passageId] = true;
      render();
    });
    app.querySelector('[data-act="locate-para"]')?.addEventListener('click', () => {
      state.pulseParaIdx = state.selectedParaIdx;
      render();
      const target = document.querySelector(`[data-para-wrap="${state.selectedParaIdx}"]`);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
    app.querySelector('[data-act="save-margin"]')?.addEventListener('click', () => {
      const marg = MARGINALIA[state.passageId] || {};
      const body = L(marg[state.activeMode] || '');
      if (body) {
        state.savedExcerpts.unshift({ passageId: state.passageId, mode: t(state.activeMode), text: body });
        saveState();
        showToast(t('savedToast'));
      }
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

  render();
})();
