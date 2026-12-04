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
    socraticPicked: saved.socraticPicked || {}, // { [passageId]: optionIdx }
    socraticRevealed: saved.socraticRevealed || {}, // { [passageId]: true }
    notes: saved.notes || {}, // { [passageId]: string }
    savedExcerpts: saved.savedExcerpts || [], // [{ passageId, mode, text }]
    drawer: null,
    bookmarks: new Set(saved.bookmarks || []),
    folioNotes: saved.folioNotes || {},
    folioDrafts: saved.folioDrafts || {},
    sourceReturn: null,
    notePaths: saved.notePaths || {},
    trail: Array.isArray(saved.trail) ? saved.trail : [],
    leafKey: saved.guidePath?.open&&saved.passageId==='p1'?'p0':typeof saved.leafKey==='string'?saved.leafKey:null,
    folio: { resume:saved.guidePath?.resume, first:saved.guidePath?.first || null, second:saved.guidePath?.second || null, intent:['example','text'].includes(saved.guidePath?.intent)?saved.guidePath.intent:null, pendingFirst:null, pendingSecond:null, edit:false, draft:'' },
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
      bookmarks: [...state.bookmarks],
      folioNotes: state.folioNotes,
      folioDrafts:state.folioDrafts,
      socraticPicked:state.socraticPicked,
      socraticRevealed:state.socraticRevealed,
      notePaths: state.notePaths,
      trail: state.trail,
      leafKey:state.leafKey,
      guidePath: {resume:state.folio.resume,first:state.folio.first, second:state.folio.second,intent:state.folio.intent},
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
      source: '原文出处',
      paragraph: '自然段',
      paragraphTools: '段落探索',
      paraActions: '围绕这段文字',
      openPara: '展开段落探索',
      revealNote: '展开第{n}段的探索',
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
      tabMargin: '段落探索',
      tabEcho: '概念回声',
      tabJournal: '阅读手记',
      marginEmptyTitle: '选择一段原文',
      marginEmptyBody: '查看释义、拆解或追问。',
      marginTag: 'MARGIN NOTE',
      backToText: '定位回原文',
      saveToJournal: '记入手记',
      savedToast: '已收录至阅读手记',
      echoIntro: '点击概念节点，查看它在全篇的 3 处回声并直接跳转高亮：',
      journalPrompt: '写下这段阅读里让你停顿的一句话、一个反例，或还没想明白的问题：',
      journalPlaceholder: '例如：我刚才把对方的“语气急”当成了事实，其实只是我的解释……',
      exportMd: '导出手记 (.md)',
      exportedToast: '已导出 Markdown 阅读手记',
      savedHeader: '已收录的段落摘录',
    },
    en: {
      edition: 'READING EDITION · 01',
      toc: 'CONTENTS · 9 PASSAGES',
      lineFocus: 'Line Focus',
      contents: 'Contents',
      close: 'Close',
      source: 'Original source',
      paragraph: 'Paragraph',
      paragraphTools: 'Passage tools',
      paraActions: 'Explore this passage',
      openPara: 'Open passage tools',
      revealNote: 'Explore paragraph {n}',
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
      tabMargin: 'Passage tools',
      tabEcho: 'Concept Echo',
      tabJournal: 'Journal',
      marginEmptyTitle: 'Choose a passage',
      marginEmptyBody: 'Clarify, unpack, or question the source text.',
      marginTag: 'MARGIN NOTE',
      backToText: 'Locate in text',
      saveToJournal: 'Save to journal',
      savedToast: 'Saved to Reading Journal',
      echoIntro: 'Select a concept to trace how it echoes across chapters and jump back to the source:',
      journalPrompt: 'Capture one thought, counterexample, or open question from this passage:',
      journalPlaceholder: 'e.g., I treated someone’s rushed tone as a fact when it was only my interpretation…',
      exportMd: 'Export Journal (.md)',
      exportedToast: 'Exported Markdown reading journal',
      savedHeader: 'Saved passage excerpts',
    },
  };

  const t = (key) => UI[state.lang][key];

  const words={
    app:['引导式阅读','Guided Reading'], open:['展开这句话的探索','Explore this sentence'], close:['收起探索，继续阅读','Close exploration and keep reading'],
    title:['亲手试试：哪部分能被观察？','Try it: what can you observe?'],
    sub:['把句子拆开，试着判断：哪些是可以直接观察到的，哪些是我们的推测？','Separate the two phrases. What can you verify directly, and what are you inferring?'],
    fact:['观察到的','Observed'], guess:['推测的','Inferred'], a:['迟到了十分钟','They arrived ten minutes late'], b:['他不重视约定','They do not value the meeting'],
    choose:['先选一句，再选择它属于哪一类。当前：','Select a phrase, then choose its category. Current: '],
    need:['还缺什么信息？','What information is missing?'], why:['我们还不知道他为什么迟到，可能有其他原因。','We do not yet know why they arrived late. There may be another reason.'],
    revise:['十分钟可以看时间确认；“不重视”是在推测动机。我们还不知道迟到的原因。','Ten minutes can be checked against the clock; not valuing the meeting is a guess about motive. The reason remains unknown.'],
    traffic:['如果路上堵车呢？','What if they were stuck in traffic?'], hide:['收起这个情境','Hide this situation'],
    altAsk:['假设对方说路上堵车了。还有哪一项可以确认？','Suppose they say traffic held them up. What can you still confirm?'],
    altA:['他晚到了十分钟','They arrived ten minutes late'], altB:['他一定不重视约定','They must not value the meeting'],
    altWhy:['晚到的时间仍可核对。“路上堵车”是新增的解释；要确认迟到原因，还需要更多信息。','The delay is still observable. Traffic is a new explanation. More information is needed to confirm the reason.'],
    note:['手记','Notebook'], write:['写一条手记','Write a note'], edit:['编辑手记','Edit note'], prompt:['从这句话出发，写一个例子、判断或问题。','Capture an example, a judgment, or a question from this sentence.'],
    save:['保存手记','Save note'], cancel:['取消','Cancel'], source:['出处：','Source: '],
    bookmark:['添加书签','Add bookmark'], unbookmark:['移除书签','Remove bookmark'], bookmarks:['书签','Bookmarks'], more:['更多阅读选项','More reading options']
  };
  const F=k=>words[k][state.lang==='zh'?0:1];
  const chapter=p=>(state.lang==='zh'?['第一章','第二章','第三章']:['Chapter I','Chapter II','Chapter III'])[p.chapterIndex];
  const source=p=>F('source')+(state.lang==='zh'?`${chapter(p)}《${L(p.chapterTitle)}》 · ${L(p.title)} §1`:`${chapter(p)} · ${L(p.chapterTitle)} / ${L(p.title)} §1`);
  const marks={down:'m6 9 6 6 6-6',up:'m6 15 6-6 6 6',bookmark:'M6 4h12v17l-6-4-6 4z',dots:'M5 12h.01m6.99 0h.01m6.99 0h.01',eye:'M2 12s4-6 10-6 10 6 10 6-4 6-10 6S2 12 2 12zM15 12a3 3 0 11-6 0 3 3 0 016 0z',bubble:'M5 17a8 8 0 1 1 4 2l-5 2z',nib:'m12 4 6 6-3 7-9 3 3-9zm0 8-6 8M3 21h17',note:'M5 3h14v18H5zM8 7h8m-8 4h8m-8 4h5',twig:'M5 21 18 6M9 17c-1-4-4-5-4-5 0 4 1 6 4 5Zm4-5c-1-4 0-6 1-7 2 2 1 5-1 7Zm2 1c3-1 5-1 7-4-4 0-7 1-7 4Z',arrow:'M3 12h17m-6-6 6 6-6 6',plus:'M6 12h12m-6-6v12',minus:'M6 12h12',x:'M18 6 6 18M6 6l12 12'};
  const icon=k=>`<svg class="folio-icon" aria-hidden="true" viewBox="0 0 24 24"><path d="${marks[k]}"/></svg>`;
  const copy = {
    zh:{
      start:'开始引导阅读',resume:'继续上次探索', pick1:'你想先从哪个角度进入这段原文？', pick2:'接下来想沿着哪条线索读？',
      round1:'第一轮 · 选择观察角度',round2:'第二轮 · 顺着线索读', original:'书中原文', guide:'引导阅读', example:'假设情境',
      continue:'继续下一步', change1:'改选第一轮',change2:'改选第二轮',back:'回到原文', finish:'结束本次探索', toSource:'查看这段原文',
      complete:'这次，你读到了这里。', trail:'本次阅读路径', savedTrail:'已完成的阅读路径', source:'出处：', note:'把这次阅读记入手记', changeConfirm:'改选后将重新展开两轮阅读，已经保存的手记不会删除。'
    },
    en:{
      start:'Begin guided reading',resume:'Resume exploration', pick1:'Which angle would you like to use to enter this passage?',pick2:'Which thread would you like to follow next?',
      round1:'Round one · Choose a reading lens',round2:'Round two · Follow a thread',original:'Original text',guide:'Guided reading',example:'Hypothetical example',
      continue:'Continue to the next step',change1:'Change first choice',change2:'Change second choice',back:'Return to the text',finish:'Finish this exploration',toSource:'Read this passage at its source',
      complete:'Here is where this reading took you.',trail:'Your reading path',savedTrail:'Completed reading paths',source:'Source: ',note:'Add this reading to the journal',changeConfirm:'Change the direction to start these two rounds again. Saved notes will stay.'
    }
  };
  const R = k => copy[state.lang][k];
  const T = (zh,en) => ({zh,en});
  const routes = {
    fact: {
      label:T('观察事实','Observe the facts'), prompt:T('「迟到了十分钟」能告诉我们什么？','What does “ten minutes late” tell us?'),
      head:T('先把发生的事情看清楚。','First, see what happened.'),
      text:T('「迟到了十分钟」描述的是发生的事。对照约定的时间和实际到达的时间，就能核对这个说法。仅凭这十分钟，还不能知道迟到的原因。','Ten minutes late describes what happened. Compare the agreed time with the actual arrival time to verify it. Those ten minutes alone do not tell us the reason for the delay.'),
      refs:[['p1',1,0]],
      next:{
        verify:{
          label:T('怎样把事实说得更具体？','How can I make the observation more precise?'),prompt:T('在假设情境里，分清可核对的信息和未确认的判断。','Separate checkable information from an unconfirmed judgment in a hypothetical situation.'),
          head:T('把一句判断写成别人也能核对的话。','Phrase the observation so someone else can check it.'),
          text:T('「他来晚了」只是一个大概印象。说出约定时间和实际到达时间，就能让对方核对同一件事。如果还没核对过，先问时间，不急着给行为加上原因。','“They were late” is a broad impression. Naming the agreed and actual times gives the other person the same information to check. If the timing is uncertain, ask about it before assigning a motive.'),
          example:T('假如约好九点碰面，实际到达是九点十分，可以先说「我们约的九点，你九点十分到」，再问原因。','If you agreed on 9:00 and they arrived at 9:10, start with those two times. Then ask what happened.'),
          refs:[['p1',0],['p1',1,0]]
        },
        meaning:{
          label:T('确认事实后，为什么仍需要解释？','Why does interpretation still matter after checking the facts?'),prompt:T('区分两者解决的问题。','Read what each kind of statement does.'),
          head:T('事实找共同起点，解释帮助提出下一问。','Facts give us common ground; interpretations can guide the next question.'),
          text:T('知道迟到十分钟，双方就有了可以对照的起点。若要理解此事意味着什么，可以提出一种解释，但同时把它说成有待确认的推测，留出修正它的空间。','Knowing there was a ten-minute delay gives both people a shared starting point. An interpretation can suggest what it means, as long as it remains open to revision.'),
          refs:[['p1',1],['p1',2]]
        },
      }
    },
    meaning:{
      label:T('理解解释','Understand interpretation'),prompt:T('为什么我们会把一个行为理解成某种态度？','Why do we read an attitude into an action?'),
      head:T('我们常会给一个行为补上原因。','We often supply a reason for what someone did.'),
      text:T('「他不重视这次约定」已经涉及一个人的态度。迟到让这种推断看起来合理，却不能替我们验证它。一旦把推测当成事实，对话就容易从迟到这件事转向对这个人的评价。','“They do not value this meeting” makes a claim about the person’s attitude. Being late can make that explanation feel plausible, but cannot verify it. Treating the guess as fact shifts the conversation from the event to the person.'),
      refs:[['p1',1,1]],
      next:{
        first:{
          label:T('为什么第一种解释容易先出现？','Why is one explanation the first to come to mind?'),prompt:T('去下一节读经验怎样填补空白。','Read how experience fills gaps in the next passage.'),
          head:T('当细节不够，经验会先补一个故事。','When details are missing, experience supplies a story.'),
          text:T('如果以前有人因不重视而迟到，相似情境会让这个解释更快浮现。但过去的情境不一定和今天一样。先看清它来自哪里，就不必把速度当成可靠性。','If someone once arrived late because they did not care, a similar situation can bring that explanation to mind quickly. But today’s situation may be different. Noticing where the explanation comes from helps us avoid mistaking speed for reliability.'),
          refs:[['p2',0]]
        },
        space:{
          label:T('怎样为其他可能留出空间？','How can I leave room for other explanations?'),prompt:T('试着比较可能原因，再找能区分它们的信息。','Consider alternatives, then look for information that can distinguish them.'),
          head:T('先多想一个可能，再问一句具体的话。','Consider another possibility, then ask a specific question.'),
          text:T('可以把「他不重视」留作一个还未验证的解释，再想一种同样合理的情境。与其问「你是不是不重视」，可以先问「后来遇到什么情况？」把问题交还给发生的事。','Keep “they did not care” as an unverified explanation and consider another plausible one. Rather than asking “Did you not care?”, try “What happened on the way?” Bring the conversation back to the event.'),
          example:T('堵车只是另一个待核对的解释，不是书中证实的事实。','Traffic is another explanation to check, not a confirmed fact from the book.'),
          refs:[['p2',1]]
        },
      }
    },
  };

  if (!Object.hasOwn(routes,state.folio.first)) state.folio.first=state.folio.second=null;
  else if (!Object.hasOwn(routes[state.folio.first].next,state.folio.second)) state.folio.second=null;
  function guideResume(f){
    if(!f.first)return 'choice1';
    if(f.resume==='choice1'||f.resume==='choice2'||f.resume==='guide1')return f.resume;
    return f.second?'guide2':'guide1';
  }
  function stepNames(path){
    const first=Object.hasOwn(routes,path.first)?routes[path.first]:null;
    const second=first&&Object.hasOwn(first.next,path.second)?first.next[path.second]:null;
    return [first,second].filter(Boolean).map(x=>L(x.label)).join(' → ');
  }
  function trailId(path){return path.first+':'+path.second;}
  function refText(id,idx,focus){
    const p = getPassage(id), whole = L(p.paragraphs[idx]);
    // For the paired first routes we emphasize different sentences of the same passage.
    if(focus===undefined)return escHtml(whole);
    const endPattern = state.lang==='zh'?/^[^。！？]*[。！？]/:/^.*?[.!?](?= |$)/;
    const first = whole.match(endPattern)?.[0] || whole;
    const rest = whole.slice(first.length);
    return focus===0?`<mark>${escHtml(first)}</mark>${escHtml(rest)}`:`${escHtml(first)}<mark>${escHtml(rest)}</mark>`;
  }
  function evidence(node){
    return node.refs.map(([id,idx,focus])=>{
      const p=getPassage(id);
      return `<figure class="route-source" data-source-key="${id}:${idx}">
        <figcaption>
          <span class="route-evidence-title">${icon('note')} ${simName('原文依据','Original text evidence')}</span>
          <small>${escHtml(chapter(p))}《${escHtml(L(p.chapterTitle))}》 · ${escHtml(L(p.title))} §${idx+1}</small>
        </figcaption>
        <blockquote>${refText(id,idx,focus)}</blockquote>
        <button type="button" class="folio-link" data-jump-passage="${id}" data-route-source="${idx}">${R('toSource')} ${icon('arrow')}</button>
      </figure>`;
    }).join('');
  }

  const simGuide = {
    fact:{
      default:{k:'verify',why:T('你先选了观察事实。先练习怎样说得可核对，再回头看解释的作用。','You chose to observe the facts. First try making a statement that can be checked; then consider what an interpretation adds.')},
      example:{k:'verify',why:T('你想看例子。这个方向会用一个明确是假设的时间对照，看看事实怎样核对。','You want an example. This route uses a hypothetical comparison of times to show how to check an observation.')},
      text:{k:'meaning',why:T('你想多读原文。这个方向并排读第二、第三自然段，看作者怎样区分事实与解释。','You want more of the original text. This route pairs paragraphs two and three to show how the author distinguishes fact and interpretation.')},
    },
    meaning:{
      default:{k:'first',why:T('你先选了理解解释。先读下一节，看看为什么我们很快就会补上一个原因。','You chose to understand interpretation. The next passage explores why we supply an explanation so quickly.')},
      example:{k:'space',why:T('你想看例子。这个方向会比较另一个可能原因，再把推测改成一句可以问出口的话。','You want an example. This route compares another possible cause and turns a guess into a question you can ask.')},
      text:{k:'first',why:T('你想多读原文。下一节的第一自然段直接讨论过往经验怎样填补空白。','You want more of the original text. The first paragraph of the next passage discusses how experience fills gaps.')},
    },
  };
  const simName=(zh,en)=>state.lang==='zh'?zh:en;
  function recommend(first,intent){return simGuide[first][intent||'default'];}
  function renderSimulation(f){
    const rec=recommend(f.first,f.intent);
    return `<aside class="route-ai" aria-labelledby="route-ai-label">
      <strong id="route-ai-label">${simName('AI 模拟推荐','Simulated AI recommendation')}</strong>
      <div class="route-ai-prefs" role="group" aria-label="${simName('调整阅读侧重','Adjust what to focus on')}">
        <button type="button" data-guide-intent="example" aria-pressed="${f.intent==='example'}">${simName('更想看例子','More examples')}</button>
        <button type="button" data-guide-intent="text" aria-pressed="${f.intent==='text'}">${simName('想多读原文','More original text')}</button>
      </div>
      <div role="status"><b>${simName('建议方向：','Suggested route: ')}${escHtml(L(routes[f.first].next[rec.k].label))}</b><p>${escHtml(L(rec.why))}</p></div>
    </aside>`;
  }
  function choiceSheet(round){
    const p=getPassage('p1'), f=state.folio;
    const items=round===1?routes:routes[f.first].next;
    const selected=round===1?f.pendingFirst:f.pendingSecond;
    const choiceIcon=(key)=>key==='fact'?'eye':key==='meaning'?'bubble':key==='verify'?'note':key==='first'?'twig':'bubble';
    const intro=round===1?simName('先选一个阅读角度，再沿着原文展开。','Choose a reading lens, then follow it through the original text.'):'';
    return `<div class="route-sheet">
      <p class="route-kicker">${round===1?R('round1'):R('round2')}</p>
      <h2 id="routeQuestion" tabindex="-1">${R(round===1?'pick1':'pick2')}</h2>
      ${intro?`<p class="route-intro">${intro}</p>`:''}
      <figure class="route-source route-source-origin">
        <figcaption><b>${R('original')}</b> · ${escHtml(chapter(p))}《${escHtml(L(p.chapterTitle))}》 · ${escHtml(L(p.title))} §01</figcaption>
        <blockquote>${escHtml(L(p.paragraphs[0]))}</blockquote>
      </figure>
      ${round===2?`<p class="route-current route-path-chip">${R('trail')} · ${escHtml(L(routes[f.first].label))}</p>`:''}
      <div class="route-choices" role="group" aria-label="${round===1?simName('阅读角度','Reading lens'):simName('深入方向','Next reading thread')}">
        ${Object.entries(items).map(([k,x])=>`<button type="button" class="route-choice${selected===k?' is-selected':''}" data-guide-choice="${k}" aria-pressed="${selected===k}">
          <span class="route-choice-icon">${icon(choiceIcon(k))}</span>
          <span class="route-choice-copy"><b>${escHtml(L(x.label))}</b><small>${escHtml(L(x.prompt))}</small></span>
          <span class="route-choice-radio" aria-hidden="true"></span>
        </button>`).join('')}
      </div>
      ${round===2?renderSimulation(f):''}
      <footer class="paper-actions route-choice-actions">
        <button type="button" class="folio-secondary route-primary" data-guide-confirm="${round}" ${selected?'':'disabled'}>${round===1?simName('确定选择并继续','Confirm and continue'):simName('确定方向并继续','Confirm direction and continue')} ${icon('arrow')}</button>
        ${f.first?`<button type="button" class="folio-link" data-guide-view="${f.second?'guide2':'guide1'}">${simName('返回导读','Back to the guide')}</button>`:''}
      </footer>
    </div>`;
  }

  function folioNoteForm(f){
    return `<form class="folio-edit" id="folioEdit"><label for="folioDraft">${F('prompt')}</label><textarea id="folioDraft" maxlength="1000" required>${escHtml(f.draft)}</textarea><button type="submit" class="folio-secondary">${F('save')}</button><button type="button" class="folio-link" data-act="folio-cancel">${F('cancel')}</button></form>`;
  }
  function exploration(round){
    const f=state.folio, first=routes[f.first], second=first?.next[f.second];
    if(!first)return '';
    const section=(node,n)=>`<section class="route-reading" id="guideReading${n}" tabindex="-1" aria-labelledby="guideHeading${n}">
      <div class="route-lead">
        <p class="route-kicker">${simName(n===1?'第一轮导读':'第二轮导读',n===1?'Round-one guide':'Round-two guide')} · ${escHtml(L(node.label))}</p>
        <h2 id="guideHeading${n}" tabindex="-1">${escHtml(L(node.head))}</h2>
        <p>${escHtml(L(node.text))}</p>
      </div>
      ${node.example?`<aside class="route-example"><b>${R('example')}</b> · ${escHtml(L(node.example))}</aside>`:''}
      ${evidence(node)}
    </section>`;
    const final=round===2&&second;
    return `<div id="folioExperiment" class="paper-guide">
      ${final?section(second,2):section(first,1)}
      <footer class="paper-actions">
        <button type="button" class="folio-link" data-guide-view="${final?'choice2':'choice1'}">${final?R('change2'):R('change1')}</button>
        ${final?`<button type="button" class="folio-link" data-act="folio-edit">${R('note')}</button>`:''}
        <button type="button" class="folio-secondary route-primary" ${final?'data-act="close-drawer"':'data-guide-view="choice2"'}>${final?simName('返回书页','Back to the book'):R('continue')} ${icon('arrow')}</button>
      </footer>
    </div>`;
  }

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
      return `${segment}<button type="button" class="grc-concept-term${active ? ' is-active' : ''}" aria-haspopup="dialog" data-concept="${id}">${escHtml(rawText.slice(start, end))}</button>`;
    }).join('');
    return html + escHtml(rawText.slice(cursor));
  }

  function getPassage(id) {
    return allPassages.find((p) => p.id === id) || allPassages[0];
  }

  let drawerTrigger = null;

  function goToPassage(id, anchor = null, last = false) {
    const target = getPassage(id);
    state.passageId = target.id;
    state.visited.add(target.id);
    state.drawer = null;
    state.folio.edit = false;
    state.selectedParaIdx = anchor;
    state.activeMode = null;
    state.leafKey = anchor != null ? 'p'+anchor : last ? '$last' : null;
    state.pulseParaIdx = anchor;
    saveState();
    render(null);
    if (anchor !== null) locateParagraph(anchor);
    else {
      document.querySelector('.grc-heading')?.focus({ preventScroll: true });
    }
  }

  function locateParagraph(idx) {
    const i=leaves.findIndex(nodes=>nodes.some(n=>n.dataset.leafKey==='p'+idx));
    if(i>=0)showLeaf(i);
    const target = document.querySelector(`[data-para-toggle="${idx}"]`);
    target?.focus({ preventScroll: true });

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
    if (document.activeElement===document.body) document.querySelector('#leafPrimary')?.focus({preventScroll:true});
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
          <span>${modeLabel}</span>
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
      const anchorNote = state.folioNotes[p.id];
      if (!note && !clips.length && !anchorNote && !(p.id==='p1'&&state.trail.length)) continue;
      lines.push(`## ${String(p.globalIndex + 1).padStart(2, '0')} · ${L(p.title)}`);
      if (note) lines.push('', note);
      if (anchorNote) lines.push('', `> ${anchorNote.replace(/\n/g, '\n> ')}`, `> ${source(p)}`);
      if (anchorNote && state.notePaths[p.id]) lines.push('> ' + R('trail') + ' · ' + stepNames(state.notePaths[p.id]));
      if (p.id==='p1' && state.trail.length) lines.push('', R('savedTrail'), ...state.trail.map(x=>'- '+stepNames(x)));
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

  let leaves=[], leafIndex=0, pageHost, unitHost, blocks=[], layoutObserver, originals=new Map();
  const pageStrings=(zh,en)=>state.lang==='zh'?zh:en;

  function prepareLeaves(){
    pageHost=document.getElementById('leafWindow');
    const body=pageHost.querySelector('.grc-body');
    unitHost=pageHost;
    if(body)body.replaceWith(...body.children);
    const unitChildren=(node)=>[...node.children];
    originals=new Map();
    blocks=unitChildren(unitHost);
    blocks.forEach((node,i)=>{node.dataset.leafKey ||= 'u'+i;});
    layoutLeaves();
    layoutObserver?.disconnect();
    layoutObserver=new ResizeObserver(()=>scheduleLayout());
    layoutObserver.observe(pageHost);
  }

  let waitingLayout=0;
  function scheduleLayout(){
    if(waitingLayout)return;
    waitingLayout=requestAnimationFrame(()=>{
      waitingLayout=0;
      if(pageHost?.isConnected)layoutLeaves();
    });
  }

  function layoutLeaves(){
    if(!pageHost?.isConnected)return;
    const anchor=state.leafKey;
    const focused=document.activeElement;
    // Reinsert the original elements on resize. Their links and listeners survive repagination.
    for(const [target,nodes] of originals)target.replaceChildren(...nodes);
    unitHost.replaceChildren(...blocks);
    const limit=pageHost.clientHeight;
    // Choice dialogs and notes may scroll independently; the bound reading surface never does.
    const splitOversize=(block)=>{
      let target=block.matches('p,blockquote')?block:block.querySelector('.grc-para,.grc-lead,blockquote');
      if(!target)return [block];
      if(target.id==='folioAnchor'&&target.querySelector('mark'))target=target.querySelector('mark');
      // Split at rendered line boundaries. Range preserves the original inline text and concept controls.
      const childNodes=[...target.childNodes];
      if(!originals.has(target))originals.set(target,childNodes);
      const textNodes=childNodes.filter(n=>n.nodeType===Node.TEXT_NODE);
      if(!textNodes.length)return [block];
      const result=[];
      let current=block, line=target;
      const continuation=()=>{
        const copy=document.createElement(target.matches('mark')?'p':target.tagName.toLowerCase());
        copy.className=(target.matches('mark')?'grc-para leaf-mark-tail':target.className)+' leaf-continuation';
        copy.removeAttribute('id');
        copy.dataset.leafKey=block.dataset.leafKey+'-'+String(result.length);
        copy.hidden=true;
        unitHost.append(copy);
        return copy;
      };
      target.replaceChildren();
      for(const node of childNodes){
        if(node.nodeType!==Node.TEXT_NODE){
          line.append(node);
          if(current.getBoundingClientRect().bottom-unitHost.getBoundingClientRect().top>limit+1 && line.childNodes.length>1){
            result.push(current); current.hidden=true;
            current=line=continuation(); current.hidden=false; line.append(node);
          }
          continue;
        }
        const units=node.textContent.match(state.lang==='zh'?/[^。！？；]+[。！？；]*|[。！？；]+/gu:/\S+\s*|\s+/gu)||[];
        for(const segment of units){
          let span=document.createTextNode(segment);
          line.append(span);
          if(current.getBoundingClientRect().bottom-unitHost.getBoundingClientRect().top<=limit+1)continue;
          span.remove();
          if(line.textContent.trim()){
            result.push(current);current.hidden=true;
            current=line=continuation();current.hidden=false;
          }
          line.append(span);
          // An unusually long sentence may itself exceed a tiny or zoomed viewport.
          if(current.getBoundingClientRect().bottom-unitHost.getBoundingClientRect().top>limit+1){
            span.remove();
            for(const glyph of Array.from(segment)){
              span=document.createTextNode(glyph);line.append(span);
              if(current.getBoundingClientRect().bottom-unitHost.getBoundingClientRect().top>limit+1 && line.childNodes.length>1){
                span.remove();result.push(current);current.hidden=true;
                current=line=continuation();current.hidden=false;line.append(span);
              }
            }
          }
        }
      }
      current.hidden=true;
      return [...result,current];
    };
    // Build pages from measured semantic blocks, without measuring a hidden fallback or shrinking type.
    blocks.forEach(n=>n.hidden=true);
    leaves=[];let page=[];
    const pack=()=>{if(page.length){leaves.push(page);page.forEach(n=>n.hidden=true);page=[];}};
    const ceiling=()=>[...page,...unitHost.children].filter(n=>!n.hidden).at(-1);
    const fits=()=>{
      const last=ceiling();
      return !last||last.getBoundingClientRect().bottom-unitHost.getBoundingClientRect().top<=limit+1;
    };
    for(const block of blocks){
      block.hidden=false;
      if(!fits() && page.length){
        block.hidden=true;pack();block.hidden=false;
      }
      if(!fits()){
        // Pagination can split prose even if its original paragraph is taller than the reading stage.
        const parts=splitOversize(block);
        if(parts.length>1){
          for(const part of parts){part.hidden=false;page=[part];pack();}
          continue;
        }
      }
      page.push(block);
      // Let the opening quote breathe, like the first leaf of a printed book.
      if(state.passageId==='p1' && block.dataset.leafKey==='p0')pack();
    }
    pack();
    const exact=anchor==='$last'?leaves.length-1:leaves.findIndex(nodes=>nodes.some(n=>n.dataset.leafKey===anchor));
    const original=anchor?.split('-')[0];
    showLeaf(Math.max(0,exact<0?leaves.findIndex(nodes=>nodes.some(n=>n.dataset.leafKey===original)):exact));
    if(focused?.isConnected&&focused.closest('#leafWindow')&&!focused.closest('[hidden]'))focused.focus({preventScroll:true});
  }

  function showLeaf(index){
    if(!leaves.length)return;
    leafIndex=index;
    leaves.forEach((nodes,i)=>nodes.forEach(n=>{n.hidden=i!==index;}));
    const p=getPassage(state.passageId), last=index===leaves.length-1;
    const key=leaves[index][0].dataset.leafKey;
    // Keep stable content anchors when the window changes size.
    if(!leaves[index].some(n=>n.dataset.leafKey===state.leafKey))state.leafKey=key;
    const prev=document.getElementById('leafPrev'), next=document.getElementById('leafPrimary');
    prev.disabled=!index&&!p.globalIndex;
    next.disabled=last&&p.globalIndex===allPassages.length-1;
    next.textContent=!last?pageStrings('下一页 ›','Next ›'):pageStrings('下一节 ›','Next passage ›');
    prev.textContent=pageStrings('‹ 上一页','‹ Previous');
    document.querySelector('.leaf-count').textContent=String(index+1).padStart(2,'0')+' / '+String(leaves.length).padStart(2,'0');
    const watch=document.querySelector('.leaf-watch');
    if(watch){
      const bottom=leaves[index].at(-1).getBoundingClientRect().bottom;
      const box=pageHost.getBoundingClientRect();
      watch.hidden=!leaves[index].some(n=>n.dataset.leafKey==='p0')||box.bottom-bottom<94;
      if(!watch.hidden)watch.style.top=(bottom-box.top+12)+'px';
    }
  }

  function turnLeaf(step){
    if(state.drawer)return;
    const next=leafIndex+step;
    if(next>=0&&next<leaves.length){
      state.leafKey=leaves[next][0].dataset.leafKey;
      showLeaf(next);saveState();
      pageHost.animate([{opacity:.65,transform:'translateX('+(step*5)+'px)'},{opacity:1,transform:'none'}],{duration:window.matchMedia('(prefers-reduced-motion: reduce)').matches?0:165,easing:'ease-out'});
      if(document.activeElement?.closest('[hidden]')||document.activeElement?.disabled)document.querySelector('#leafPrimary:not(:disabled), #leafPrev:not(:disabled)')?.focus({preventScroll:true});
      return;
    }
    const pass=allPassages[getPassage(state.passageId).globalIndex+step];
    if(pass)goToPassage(pass.id,null,step<0);
  }

  document.addEventListener('keydown',e=>{
    if(state.drawer||e.defaultPrevented||e.altKey||e.metaKey||e.ctrlKey||e.shiftKey||e.target.closest('input,textarea,select,[contenteditable]'))return;
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
      e.preventDefault();turnLeaf(e.key==='ArrowLeft'?-1:1);
    }
  });
  window.visualViewport?.addEventListener('resize',scheduleLayout);
  document.fonts?.ready.then(scheduleLayout);

  function render(focusSelector = describeFocus(document.activeElement)) {
    const p = getPassage(state.passageId);
    const marg = MARGINALIA[p.id] || {};
    const pct = Math.round((state.visited.size / allPassages.length) * 100);
    const pickedIdx = state.socraticPicked[p.id];
    const hasPicked = pickedIdx !== undefined;
    const isRevealed = Boolean(state.socraticRevealed[p.id]);
    const pickedOpt = hasPicked ? p.node.options[pickedIdx] : null;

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
          ${Object.entries(state.folioNotes).map(([id,note])=>`<div class="grc-saved-item"><button type="button" class="grc-link-btn grc-saved-meta" data-saved-source="${id}:0">${escHtml(source(getPassage(id)))}</button>${escHtml(note)}${state.notePaths[id]?`<div class="route-kicker">${escHtml(stepNames(state.notePaths[id]))}</div>`:''}</div>`).join('')}
          ${state.trail.length?`<section class="route-journal-paths"><b>${R('savedTrail')}</b><ul>${state.trail.map(x=>`<li>${escHtml(stepNames(x))}</li>`).join('')}</ul></section>`:''}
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

    const inquiryHtml=`<section class="grc-socratic paper-inquiry" aria-labelledby="paperInquiry">
              <div class="grc-socratic-kicker">${t('socraticKicker')}</div>
              <h3 class="grc-socratic-q" id="paperInquiry" tabindex="-1">${escHtml(L(p.node.question))}</h3>
              <div class="grc-options">
                ${p.node.options.map((opt, oi) => `
                  <button type="button" class="grc-opt${pickedIdx === oi ? ' is-picked' : ''}" aria-pressed="${pickedIdx === oi}" data-socratic-opt="${oi}">
                    <span class="grc-opt-key">${String.fromCharCode(65 + oi)}</span>
                    <span>${escHtml(L(opt.label))}</span>
                  </button>`).join('')}
              </div>
              ${hasPicked && !isRevealed ? `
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
            </section>`;
    const navHtml = `
      <nav class="grc-toc${state.drawer === 'toc' ? ' in-drawer' : ''}" aria-label="${t('contents')}">
        <div class="grc-toc-head">${t('toc')}</div>
        ${state.bookmarks.size?`<div class="grc-ch-group"><div class="grc-ch-title">${F('bookmarks')}</div>
        ${allPassages.filter(x=>state.bookmarks.has(x.id)).map(x=>`<button type="button" class="grc-p-link" data-nav-passage="${x.id}">${icon('bookmark')}${escHtml(L(x.title))}</button>`).join('')}</div>`:''}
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
    const menuHtml=`<div class="folio-menu">
      ${p.id==='p1'?`<button type="button" class="grc-pill" data-act="folio-edit">${R('note')}</button>`:''}
      ${p.id==='p1'&&state.folio.first?`<button type="button" class="grc-pill" data-act="folio-first">${R('change1')}</button>
        ${state.folio.second?`<button type="button" class="grc-pill" data-act="folio-next">${R('change2')}</button>`:''}
        ${state.folio.second?`<button type="button" class="grc-pill" data-act="folio-finish">${R('finish')}</button>`:''}`:''}
      <button type="button" class="grc-pill" data-act="show-journal" >${t('tabJournal')} · ${count+Object.keys(state.folioNotes).length}</button>
      <button type="button" class="grc-pill" data-act="show-echo">${t('tabEcho')}</button>
      <button type="button" class="grc-pill" aria-pressed="${state.lineFocus}" data-act="toggle-focus">${t('lineFocus')}</button>
      <button type="button" class="grc-pill" data-act="toggle-lang">${t('langSwitch')}</button>
    </div>`;
    const app = document.getElementById('app');
    const oldDrawer=app.querySelector('.grc-drawer');
    const drawerScroll = oldDrawer?.dataset.kind===state.drawer?oldDrawer.scrollTop:0;
    const guideDrawer=/^(choice|guide)[12]$/.test(state.drawer||'');
    const dialogTitle=state.drawer?.startsWith('choice')?'routeQuestion':state.drawer?.startsWith('guide')?'guideHeading'+state.drawer.at(-1):state.drawer==='socratic'?'paperInquiry':'grcDrawerHeading';
    const html = `
      <div class="grc-shell">
        <header class="grc-topbar"><div class="grc-topbar-inner">
          <div class="grc-brand"><img src="assets/engraving/mark.webp" width="45" height="35" alt=""><b>${F('app')}</b>${state.lang==='zh'?'<span>Guided Reading Companion</span>':''}</div>
          <div class="folio-context">
            <button data-act="toc" type="button" aria-haspopup="dialog">${state.lang==='zh'?'《'+escHtml(L(BOOK.title))+'》':escHtml(L(BOOK.title))} ${icon('down')}</button>
            <button data-act="chapters" type="button" aria-haspopup="dialog">${chapter(p)} <span>${escHtml(L(p.chapterTitle))}</span> ${icon('down')}</button>
          </div>
          <div class="grc-tools">
            <button type="button" class="folio-icon-btn" data-act="bookmark" data-tip="${F(state.bookmarks.has(p.id)?'unbookmark':'bookmark')}" aria-pressed="${state.bookmarks.has(p.id)}" aria-label="${F(state.bookmarks.has(p.id)?'unbookmark':'bookmark')}">${icon('bookmark')}</button>
            <button type="button" class="folio-icon-btn folio-menu-icon" data-act="menu" data-tip="${F('more')}" aria-haspopup="dialog" aria-label="${F('more')}">${icon('dots')}</button>
          </div>
        </div></header>
        <main class="grc-stage">
          <div class="folio-arch" aria-hidden="true"></div>
          <aside class="folio-side" aria-hidden="true">
            <span>${chapter(p)}</span><h2>${escHtml(L(p.chapterTitle))}</h2><p>${escHtml(L(p.title))}</p>
            <div class="folio-progress">${String(p.globalIndex+1).padStart(2,'0')} / ${String(allPassages.length).padStart(2,'0')}<i style="--visited:${Math.max(10,pct)}%"></i></div>
          </aside>

          <article class="grc-sheet${state.lineFocus ? ' is-line-focus' : ''}">
            <div class="leaf-window" id="leafWindow">
            <header class="leaf-intro" data-leaf-key="title">
              <div class="grc-meta-row">${p.id==='p1'?'1.2':(p.chapterIndex+1)+'.'+(p.localIndex+1)}</div>
              <h1 class="grc-heading" tabindex="-1">${escHtml(L(p.title))}</h1>
              <p class="grc-lead">${escHtml(L(p.lead))}</p>
            </header>
            <div class="grc-body">
              ${p.paragraphs.map((para, idx) => {
                const isFolio = p.id==='p1'&&idx===0;
                const isSel = state.selectedParaIdx === idx;
                const isPulse = state.pulseParaIdx === idx;
                return `
                  <div class="grc-para-wrap${isFolio ? ' folio-para-wrap' : ''}${isSel ? ' is-selected' : ''}${isPulse ? ' is-pulsing' : ''}" data-para-wrap="${idx}" data-leaf-key="p${idx}">
                    ${isFolio?`<button type="button" class="grc-para-toggle folio-sr-para" data-para-toggle="${idx}" aria-haspopup="dialog" aria-label="${t('revealNote').replace('{n}', idx + 1)}"><span aria-hidden="true">${icon('plus')}</span></button>`:`<button type="button" class="grc-para-toggle" data-para-toggle="${idx}" aria-haspopup="dialog" aria-label="${t('revealNote').replace('{n}', idx + 1)}" data-tip="${t('openPara')}"><span aria-hidden="true">${icon('plus')}</span></button>`}
                    ${isFolio?`<div class="folio-anchor-card">
                      <p class="grc-para folio-anchor" id="folioAnchor">${escHtml(L(para))}</p>
                      <button type="button" class="folio-anchor-action" data-act="folio-open" aria-haspopup="dialog" aria-label="${state.folio.first?simName('继续这段引导阅读','Resume guided reading for this passage'):simName('从这段开始引导阅读','Start guided reading from this passage')}">
                        <span class="folio-anchor-action-label">${icon('note')} ${state.folio.first?simName('继续这段引导阅读','Resume guided reading'):simName('从这段开始引导阅读','Start guided reading')}</span>${icon('arrow')}
                      </button>
                    </div>`:`<p class="grc-para" data-para-idx="${idx}">${highlightConcepts(L(para))}</p>`}
                    ${state.sourceReturn?.target===p.id&&state.sourceReturn.idx===idx?`<button type="button" class="folio-link source-back" data-act="guide-back" aria-haspopup="dialog">${simName('↶ 返回刚才的导读','↶ Back to the guide')}</button>`:''}
                  </div>`;
              }).join('')}
            </div>

            <blockquote class="grc-quote">${escHtml(L(p.quote))}</blockquote>

            ${p.id==='p1'?'':`<button type="button" class="folio-link leaf-inquiry" data-act="socratic" aria-haspopup="dialog">${icon('plus')} ${simName('想一想','Reflect on this')}</button>`}
            </div>
            ${p.id==='p1'?`<figure class="leaf-watch" aria-hidden="true"><img src="assets/engraving/watch.webp" width="138" height="120" alt=""></figure>`:''}
            <footer class="grc-sheet-foot leaf-footer">
              <button type="button" class="grc-nav-btn" id="leafPrev">${simName('‹ 上一页','‹ Previous')}</button>
              <span class="leaf-count" aria-live="polite"></span>
              <button type="button" class="grc-nav-btn" id="leafPrimary"></button>
            </footer>
          </article>

          <div class="folio-hill" aria-hidden="true"></div>
        </main>
      </div>
      ${state.drawer ? `
        <dialog class="grc-drawer paper-dialog${guideDrawer?' route-dialog':''}" data-kind="${state.drawer}" aria-labelledby="${dialogTitle}">
          <div class="grc-drawer-head">
            <h2 id="grcDrawerHeading">${guideDrawer?`${R('guide')} ${state.drawer.endsWith('1')?'01':'02'} / 02`:state.drawer==='socratic'?simName('想一想','Reflect on this'):state.drawer==='toc'?t('contents'):state.drawer==='menu'?F('more'):state.drawer==='folio-note'?F('note'):state.drawer==='para'?t('paragraphTools'):state.rightTab==='journal'?t('tabJournal'):t('tabEcho')}</h2>
            <button type="button" class="grc-pill dialog-close" data-act="close-drawer" aria-label="${t('close')}" title="${t('close')}" autofocus>${icon('x')}</button>
          </div>
          ${state.drawer==='choice1'?choiceSheet(1):state.drawer==='choice2'?choiceSheet(2):state.drawer==='guide1'?exploration(1):state.drawer==='guide2'?exploration(2):state.drawer==='socratic'?inquiryHtml:state.drawer==='toc'?navHtml:state.drawer==='menu'?menuHtml:state.drawer==='folio-note'?folioNoteForm(state.folio):state.drawer==='para'?`<section class="paper-source" aria-label="${R('original')}">
      <div class="paper-section-label"><span>${R('original')}</span><span>§${String(state.selectedParaIdx+1).padStart(2,'0')}</span></div>
      <blockquote class="paper-excerpt">${escHtml(L(p.paragraphs[state.selectedParaIdx]))}</blockquote>
    </section>
    <section class="paper-tool-group" aria-label="${t('paragraphTools')}">
      <div class="paper-section-label">${t('paraActions')}</div>
      <div class="grc-action-bar" role="group" aria-label="${t('paragraphTools')}">
        ${['clarify','unpack','question'].map(mode=>`<button type="button" aria-pressed="${state.activeMode===mode}" class="grc-action-btn" data-margin-mode="${mode}">${t(mode)}</button>`).join('')}
      </div>
    </section>${marginNote(p,state.selectedParaIdx,marg)}`:auxiliaryHtml}
          <div class="grc-drawer-status grc-toast" role="status">${escHtml(state.toast)}</div>
        </dialog>` : ''}
      <div class="grc-toast" role="status" id="grcStatus">${escHtml(state.toast)}</div>`;

    if(oldDrawer?.open&&state.drawer){
      // Keep the same open native dialog while swapping panels. The paper backdrop never flashes.
      const view=document.createElement('template');view.innerHTML=html;
      const current=view.content.querySelector('.paper-dialog');
      const keeper=oldDrawer;
      keeper.dataset.kind=current.dataset.kind;
      keeper.className=current.className;
      keeper.setAttribute('aria-labelledby',current.getAttribute('aria-labelledby'));
      keeper.replaceChildren(...current.childNodes);
      app.querySelector('.grc-shell').replaceWith(view.content.querySelector('.grc-shell'));
      app.querySelector('#grcStatus').replaceWith(view.content.querySelector('#grcStatus'));
    }else app.innerHTML=html;
    prepareLeaves();
    bindEvents();
    document.getElementById('leafPrev').onclick=()=>turnLeaf(-1);
    document.getElementById('leafPrimary').onclick=()=>turnLeaf(1);
    const drawer = app.querySelector('.grc-drawer');
    if (drawer) {
      if(!drawer.open)drawer.showModal();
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
      el.addEventListener('click', () => {
        const target=el.dataset.jumpPassage,idx=Number(el.dataset.routeSource||0);
        state.sourceReturn=state.drawer?.startsWith('guide')?{target,idx,kind:state.drawer}:null;
        goToPassage(target,idx);
      });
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
        openDrawer('notes', describeFocus(el));
        render('.grc-drawer [data-act=close-drawer]');
      });
    });
    app.querySelectorAll('[data-pick-concept]').forEach((el) => {
      el.addEventListener('click', () => {
        state.activeConceptId = el.dataset.pickConcept;
        render();
      });
    });
    app.querySelectorAll('[data-para-toggle]').forEach((button) => button.addEventListener('click', () => {
      const idx=Number(button.dataset.paraToggle);
      state.selectedParaIdx=idx;state.activeMode=null;state.pulseParaIdx=null;
      openDrawer('para',describeFocus(button));
      render('.grc-drawer [data-margin-mode]');
    }));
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
        if(state.socraticPicked[state.passageId]!==oi)delete state.socraticRevealed[state.passageId];
        state.socraticPicked[state.passageId] = oi;
        saveState();render();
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
      saveState();render();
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
        if(id==='p1'&&Number(index)===0)document.querySelector('[data-act=folio-open]')?.focus({preventScroll:true});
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
    const el=s=>app.querySelector(s);
    const bind=(act,cb)=>app.querySelectorAll(`[data-act="${act}"]`).forEach(x=>x.addEventListener('click',cb));
    for(const act of ['toc','chapters','menu'])bind(act,e=>{openDrawer(act==='menu'?'menu':'toc',describeFocus(e.currentTarget));render(act==='menu'?'.grc-drawer [data-act=close-drawer]':'.grc-drawer [aria-current="location"]');});
    bind('bookmark',()=>{state.bookmarks.has(state.passageId)?state.bookmarks.delete(state.passageId):state.bookmarks.add(state.passageId);saveState();render();});
    for(const act of ['show-journal','show-echo'])bind(act,()=>{state.drawer='notes';state.rightTab=act==='show-journal'?'journal':'echo';render('.grc-drawer [data-act=close-drawer]');});
    const f=state.folio;
    const focusFor=kind=>kind.startsWith('choice')?'#routeQuestion':'#guideHeading'+kind.at(-1);
    const viewGuide=(kind,button)=>{
      if(kind==='choice1')f.pendingFirst=f.first||null;
      if(kind==='choice2')f.pendingSecond=f.second||null;
      if(!state.drawer)openDrawer(kind,describeFocus(button));
      else state.drawer=kind;
      f.resume=kind;saveState();
      render(focusFor(kind));
    };
    const rememberTrail=()=>{
      if(!f.second)return;
      const next={first:f.first,second:f.second};
      if(!state.trail.some(x=>trailId(x)===trailId(next)))state.trail.push(next);
    };
    bind('folio-open',e=>viewGuide(guideResume(f),e.currentTarget));
    bind('guide-back',e=>viewGuide(state.sourceReturn.kind,e.currentTarget));
    bind('socratic',e=>{openDrawer('socratic',describeFocus(e.currentTarget));render('#paperInquiry');});
    bind('folio-first',e=>viewGuide('choice1',e.currentTarget));
    bind('folio-next',e=>viewGuide('choice2',e.currentTarget));
    app.querySelectorAll('[data-guide-view]').forEach(x=>x.addEventListener('click',()=>viewGuide(x.dataset.guideView,x)));
    app.querySelectorAll('[data-guide-intent]').forEach(x=>x.addEventListener('click',()=>{
      f.intent=x.dataset.guideIntent;
      saveState();
      render();
    }));
    app.querySelectorAll('[data-guide-choice]').forEach(x=>x.addEventListener('click',()=>{
      const round=state.drawer==='choice1'?1:2,key=x.dataset.guideChoice;
      if(round===1)f.pendingFirst=key;
      else f.pendingSecond=key;
      render('[data-guide-confirm]');
    }));
    app.querySelectorAll('[data-guide-confirm]').forEach(x=>x.addEventListener('click',()=>{
      const round=Number(x.dataset.guideConfirm);
      const key=round===1?f.pendingFirst:f.pendingSecond;
      if(!key)return;
      if(round===1){
        if(f.first!==key){f.first=key;f.second=null;f.intent=null;f.pendingSecond=null;}
        f.pendingFirst=null;
      }else{
        f.second=key;f.pendingSecond=null;rememberTrail();
      }
      f.edit=false;
      saveState();
      viewGuide('guide'+round,x);
    }));
    bind('folio-finish',()=>{rememberTrail();f.first=f.second=f.intent=f.resume=null;state.sourceReturn=null;saveState();closeDrawer();});
    bind('folio-echo',e=>{state.rightTab='echo';openDrawer('notes',describeFocus(e.currentTarget));render('.grc-drawer [data-act=close-drawer]');});
    bind('para-inspect',e=>{openDrawer('para',describeFocus(e.currentTarget));render('.grc-drawer [data-margin-mode]');});
    bind('folio-edit',e=>{
      f.edit=true;f.draft=state.folioDrafts[state.passageId]??state.folioNotes[state.passageId]??'';
      if(state.drawer) state.drawer='folio-note';
      else openDrawer('folio-note',describeFocus(e.currentTarget));
      render('#folioDraft');
    });
    el('#folioDraft')?.addEventListener('input',e=>{state.folioDrafts[state.passageId]=f.draft=e.target.value;saveState();});
    bind('folio-cancel',()=>{f.edit=false;closeDrawer();});
    el('#folioEdit')?.addEventListener('submit',e=>{
      e.preventDefault();
      if(!f.draft.trim())return;
      state.folioNotes[state.passageId]=f.draft.trim();delete state.folioDrafts[state.passageId];
      if(f.first)state.notePaths[state.passageId]={first:f.first,second:f.second};
      saveState();f.edit=false;closeDrawer();showToast(t('savedToast'));
    });
    bind('close-drawer',closeDrawer);
    const drawer = app.querySelector('.grc-drawer');
    if(drawer)drawer.oncancel=event=>{event.preventDefault();closeDrawer();};
    const outside=e=>{
      const r=drawer.getBoundingClientRect();
      return e.target===drawer&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom);
    };
    let backdropPress=false;
    if(drawer){
      drawer.onpointerdown=e=>{backdropPress=outside(e);};
      drawer.onclick=e=>{if(backdropPress&&outside(e))closeDrawer();};
    }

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
