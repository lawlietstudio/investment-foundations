/*
  投資基礎學堂 — app core.
  Plain JavaScript with no build step, so index.html opens straight from disk.
  Two programmes share the site: Investment Foundations (content/courses.js,
  courses c1–c5) and CFA Level I (content/l1/topics.js, topics with prog: 'l1').
  Module content files call IF.addModule({...}). Progress is kept in this
  browser's localStorage.
*/
(function () {
  'use strict';

  const IF = (window.IF = window.IF || {});
  IF.mods = {};
  IF.widgets = IF.widgets || {};
  IF.addModule = (m) => { IF.mods[m.id] = m; };

  const COURSES = window.IF_COURSES || [];
  const KEY = 'if-study-v1';
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));

  /* ---------- bilingual helpers (content strings are our own and may hold simple inline HTML) ---------- */
  const L = (p) => (!p ? '' : p[0] === p[1] ? p[0] : `<span class="z">${p[0]}</span><span class="e">${p[1]}</span>`);
  const B = (z, e) => `<div class="bi"><p class="z">${z}</p><p class="e">${e}</p></div>`;
  const T = (p) => { const l = document.body.dataset.l; return l === 'en' ? p[1] : (l === 'both' && p[0] !== p[1] ? p[0] + ' / ' + p[1] : p[0]); };
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const tag = (root) => $$('.e:not([lang])', root).forEach((x) => { x.lang = 'en'; });
  let langCbs = [];
  IF.h = { L, B, T, esc, tag, onLang: (f) => langCbs.push(f) };

  /* ---------- saved state (this browser only) ---------- */
  const S = { lang: 'zh', done: {}, quiz: {}, last: '' };
  try {
    const s = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (s && typeof s === 'object') {
      if (['zh', 'en', 'both'].includes(s.lang)) S.lang = s.lang;
      if (s.done && typeof s.done === 'object') S.done = s.done;
      if (s.quiz && typeof s.quiz === 'object') S.quiz = s.quiz;
      if (typeof s.last === 'string') S.last = s.last;
    }
  } catch (err) { /* storage unavailable: start fresh */ }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (err) { /* ignore */ } };

  /* ---------- programmes and labels ---------- */
  const PROGS = [
    { id: 'if', name: ['Investment Foundations', 'Investment Foundations'], unit: ['課程', 'course'] },
    { id: 'l1', name: ['CFA Level I', 'CFA Level I'], unit: ['科目', 'topic'] }
  ];
  const progOf = (c) => c.prog || 'if';
  const isL1 = (c) => progOf(c) === 'l1';
  const coursesOf = (p) => COURSES.filter((c) => progOf(c) === p);
  const cLabel = (c) => (isL1(c) ? c.code : `Course ${c.n}`);
  const mLabel = (c, m) => (isL1(c) ? `${c.code} · LM ${m.n}` : `Course ${c.n} · Module ${m.n}`);
  const mShort = (c, m) => (isL1(c) ? `LM ${m.n}` : `Module ${m.n}`);
  const mBadge = (c, m) => (isL1(c) ? `LM${m.n}` : `M${m.n}`);
  const wtext = (c) => (c.weight ? L([`考試比重 ${c.weight[0]}–${c.weight[1]}%`, `exam weight ${c.weight[0]}–${c.weight[1]}%`]) : '');

  /* ---------- lookups and counts ---------- */
  const courseById = (id) => COURSES.find((c) => c.id === id);
  const modMeta = (cid, mn) => { const c = courseById(cid); const m = c && c.modules.find((x) => 'm' + x.n === mn); return m ? { c, m } : null; };
  const lk = (mid, lid) => mid + '.' + lid;
  const base = (c, m) => `#/${c.id}/m${m.n}`;
  const flat = () => { const out = []; COURSES.forEach((c) => c.modules.forEach((m) => out.push({ c, m }))); return out; };
  const nextModule = (m) => { const all = flat(); const i = all.findIndex((x) => x.m.id === m.id); const nx = all[i + 1]; return nx && progOf(nx.c) === progOf(all[i].c) ? nx : null; };
  function modCount(m) {
    const mod = IF.mods[m.id];
    if (!mod) return [0, m.lessons || 0];
    return [mod.lessons.filter((l) => S.done[lk(m.id, l.id)]).length, mod.lessons.length];
  }
  const sum = (list, f) => list.reduce((a, x) => { const [d, n] = f(x); return [a[0] + d, a[1] + n]; }, [0, 0]);
  const courseCount = (c) => sum(c.modules, modCount);
  const progCount = (p) => sum(coursesOf(p), courseCount);
  const pct = (d, n) => (n ? Math.round((d / n) * 100) : 0);
  const bar = (d, n) => `<span class="pb" role="progressbar" aria-valuemin="0" aria-valuemax="${n}" aria-valuenow="${d}"><i style="width:${pct(d, n)}%"></i></span>`;

  /* ---------- lesson blocks ---------- */
  let W = []; // widget blocks on the current page
  const box = (cls, label, z, e) => `<aside class="box ${cls}"><b class="bl">${L(label)}</b>${B(z, e)}</aside>`;
  const cell = (x) => (Array.isArray(x) ? L(x) : x);
  const table = (t) => `<div class="tw"><table><thead><tr>${t.head.map((x) => `<th>${cell(x)}</th>`).join('')}</tr></thead><tbody>${t.rows.map((r) => `<tr>${r.map((x) => `<td>${cell(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  const list = (tagName, z, e) => `<div class="bi"><${tagName} class="z">${z.map((x) => `<li>${x}</li>`).join('')}</${tagName}><${tagName} class="e">${e.map((x) => `<li>${x}</li>`).join('')}</${tagName}></div>`;
  function block(b) {
    switch (b[0]) {
      case 'h': return `<h2>${L([b[1], b[2]])}</h2>`;
      case 'h3': return `<h3>${L([b[1], b[2]])}</h3>`;
      case 'p': return B(b[1], b[2]);
      case 'ul': case 'ol': return list(b[0], b[1], b[2]);
      case 'key': return box('key', ['重點', 'Key point'], b[1], b[2]);
      case 'warn': return box('warn', ['常見誤解', 'Common mistake'], b[1], b[2]);
      case 'ca': return box('ca', ['加拿大情況', 'In Canada'], b[1], b[2]);
      case 'dev': return box('dev', ['開發者角度', 'Developer’s angle'], b[1], b[2]);
      case 'ex': return box('ex', [b[1], b[2]], b[3], b[4]);
      case 'f': return `<div class="fm"><code>${Array.isArray(b[1]) ? L(b[1]) : b[1]}</code>${b[2] ? `<span class="fl">${L([b[2], b[3]])}</span>` : ''}</div>`;
      case 'tbl': return table(b[1]);
      case 'w': W.push(b); return `<div class="w" data-wi="${W.length - 1}"></div>`;
      default: return '';
    }
  }

  /* ---------- pages ---------- */
  const crumbs = (items) => `<nav class="crumb" aria-label="路徑 Breadcrumb"><a href="#/">${L(['首頁', 'Home'])}</a>${items.map(([href, p]) => ' <span aria-hidden="true">›</span> ' + (href ? `<a href="${href}">${L(p)}</a>` : `<span>${L(p)}</span>`)).join('')}</nav>`;
  const soon = (m) => (m.lessons ? B(`這個單元共有 ${m.lessons} 課，內容正在撰寫中，完成後會在這裏出現。`, `This module has ${m.lessons} lessons. Its content is being written and will appear here when ready.`) : B('這個 learning module 的內容正在撰寫中，完成後會在這裏出現。', 'This learning module is being written and will appear here when ready.'));
  const notFound = () => `<h1>${L(['找不到這一頁', 'Page not found'])}</h1><p><a class="btn" href="#/">${L(['回到首頁', 'Back to home'])}</a></p>`;
  const term = (t, ref) => `<div class="gi"><dt><b>${t[0]}</b>${t[1] !== t[0] ? `<span class="en2">${t[1]}</span>` : ''}</dt><dd>${B(t[2], t[3])}${ref ? `<a class="src" href="${base(ref.c, ref.m)}">${mLabel(ref.c, ref.m)}</a>` : ''}</dd></div>`;

  function courseRow(c) {
    const [d, n] = courseCount(c);
    const ready = c.modules.filter((m) => IF.mods[m.id]).length;
    const status = ready === c.modules.length ? '' : ' · ' + (ready ? L([`已有 ${ready} 個${isL1(c) ? ' LM' : '單元'}`, `${ready} ${isL1(c) ? 'LMs' : 'modules'} ready`]) : L(['即將推出', 'Coming soon']));
    const size = isL1(c)
      ? L([`${c.modules.length} 個 LM`, `${c.modules.length} LMs`]) + ' · ' + wtext(c) + (n ? ' · ' + L([`${n} 課`, `${n} lessons`]) : '')
      : L([`${c.modules.length} 個單元 · ${n} 課`, `${c.modules.length} modules · ${n} lessons`]);
    const prog = n ? `${bar(d, n)}<small>${L([`已完成 ${d} / ${n}`, `${d} of ${n} done`])}</small>` : `<small class="muted">${L(['撰寫中', 'Being written'])}</small>`;
    return `<a class="crow" href="#/${c.id}"><span class="big${isL1(c) ? ' code' : ''}">${isL1(c) ? c.code : c.n}</span><span><b>${L(c.title)}</b><small>${size}${status}</small></span><span class="cp">${prog}</span></a>`;
  }

  function home() {
    const [d, n] = progCount('if');
    const [d1, n1] = progCount('l1');
    const l1 = coursesOf('l1');
    const l1Ready = l1.reduce((a, c) => a + c.modules.filter((m) => IF.mods[m.id]).length, 0);
    const l1All = l1.reduce((a, c) => a + c.modules.length, 0);
    const cont = S.last && courseById((S.last.split('/')[1] || '')) ? S.last : '#/c1/m1/l1';
    return `<section class="hero">
      <p class="eyebrow">${L(['非官方溫習網站 · 繁體中文／English', 'Unofficial study site · Chinese / English'])}</p>
      <h1>${L(['投資基礎，由淺入深', 'Investment basics, step by step'])}</h1>
      ${B(`兩個課程：按 CFA Institute Investment Foundations® 證書公開大綱編排的 5 個課程（23 個單元、118 課），以及按 CFA® Program Level I 2027 年課程大綱編排的 10 個科目（${l1All} 個 learning modules${l1Ready < l1All ? '，正在撰寫中' : ''}）。所有講解、例子和題目都是原創內容，與 CFA Institute 沒有關係，也不能代替官方教材。`,
        `Two programmes: the 5 courses of the CFA Institute Investment Foundations® Certificate (23 modules, 118 lessons), following its public syllabus, and the 10 topics of the CFA® Program Level I 2027 curriculum (${l1All} learning modules${l1Ready < l1All ? ', being written' : ''}). All explanations, examples and questions are original, unaffiliated with CFA Institute, and no substitute for the official material.`)}
      <div class="hp">${bar(d, n)}<span>${L([`Investment Foundations：已完成 ${d} / ${n} 課`, `Investment Foundations: ${d} of ${n} lessons done`])}</span></div>
      ${n1 ? `<div class="hp">${bar(d1, n1)}<span>${L([`CFA Level I：已完成 ${d1} / ${n1} 課`, `CFA Level I: ${d1} of ${n1} lessons done`])}</span></div>` : ''}
      <a class="btn inv" href="${cont}">${d + d1 ? L(['繼續上次進度', 'Continue where you left off']) : L(['由第一課開始', 'Start with lesson 1'])} →</a>
    </section>
    <h2>${L(['Investment Foundations：五個課程', 'Investment Foundations: the five courses'])}</h2>
    <div class="courses">${coursesOf('if').map(courseRow).join('')}</div>
    <h2>${L(['CFA Level I：十個科目', 'CFA Level I: the ten topics'])}</h2>
    ${B('按 2027 年課程大綱（適用於 2027 年 2 月起的考試）。正式考試有 180 條選擇題，分兩節，每節 90 題、約 135 分鐘。', 'Follows the 2027 curriculum, for exams from February 2027. The exam has 180 multiple-choice questions in two sessions of 90 questions, about 135 minutes each.')}
    <div class="courses">${l1.map(courseRow).join('')}</div>
    <h2>${L(['其他', 'Also here'])}</h2>
    <div class="more">
      <a href="#/exam"><b>${L(['模擬考', 'Mock exam'])}</b><span>${L(['Investment Foundations 或 CFA Level I 的計時練習，交卷後有成績分析。', 'Timed practice for Investment Foundations or CFA Level I, with a breakdown of your results.'])}</span></a>
      <a href="#/glossary"><b>${L(['詞彙表', 'Glossary'])}</b><span>${L(['所有單元的關鍵詞，可以用中文或英文搜尋。', 'Key terms from every module, searchable in Chinese or English.'])}</span></a>
      <a href="extras/trs.html"><b>${L(['延伸專題：TRS 由淺入深', 'Extra: total return swaps'])}</b><span>${L(['衍生工具的深入專題，附現金流計算器。', 'A derivatives deep dive with a cash-flow calculator.'])}</span></a>
      <a href="#/about"><b>${L(['關於本網站', 'About this site'])}</b><span>${L(['內容來源、使用方法和免責聲明。', 'Sources, how to use it, and the disclaimer.'])}</span></a>
    </div>`;
  }

  function coursePage(c) {
    const [d, n] = courseCount(c);
    return crumbs([[null, c.title]]) +
      `<p class="tag">${isL1(c) ? 'CFA Level I · ' + wtext(c) : `Course ${c.n}`}</p><h1>${L(c.title)}</h1>${c.blurb ? B(c.blurb[0], c.blurb[1]) : ''}
      ${n ? `<div class="hp">${bar(d, n)}<span>${L([`已完成 ${d} / ${n} 課`, `${d} of ${n} lessons done`])}</span></div>` : ''}
      <div class="mods">${c.modules.map((m) => modRow(c, m)).join('')}</div>`;
  }

  function modRow(c, m) {
    const mod = IF.mods[m.id];
    const [d, n] = modCount(m);
    const q = S.quiz[m.id];
    const info = mod
      ? L([`${d} / ${n} 課`, `${d} / ${n} lessons`]) + (q != null ? ' · ' + L([`測驗最佳 ${q} / ${mod.quiz.length}`, `best quiz ${q} / ${mod.quiz.length}`]) : '')
      : (n ? L([`${n} 課 · 即將推出`, `${n} lessons · coming soon`]) : L(['即將推出', 'Coming soon']));
    return `<a class="mrow${mod ? '' : ' off'}" href="${base(c, m)}"><span class="mn">${mBadge(c, m)}</span><span><b>${L(m.title)}</b><small>${info}</small></span>${mod ? bar(d, n) : ''}</a>`;
  }

  function modulePage({ c, m }) {
    const mod = IF.mods[m.id];
    let h = crumbs([[`#/${c.id}`, c.title], [null, m.title]]) + `<p class="tag">${mLabel(c, m)}</p><h1>${L(m.title)}</h1>`;
    if (!mod) return h + soon(m);
    const q = S.quiz[m.id];
    const start = (mod.lessons.find((l) => !S.done[lk(m.id, l.id)]) || mod.lessons[0]).id;
    h += mod.intro ? B(mod.intro[0], mod.intro[1]) : '';
    h += `<h2>${L(['本單元內容', 'In this module'])}</h2><ol class="llist">${mod.lessons.map((l) => `<li><a href="${base(c, m)}/${l.id}"><i class="dot${S.done[lk(m.id, l.id)] ? ' on' : ''}"></i><span>${L(l.title)}</span></a></li>`).join('')}<li><a href="${base(c, m)}/quiz"><i class="dot${q != null ? ' on' : ''}"></i><span>${L(['單元測驗', 'Module quiz'])}${q != null ? ` <small>(${q} / ${mod.quiz.length})</small>` : ''}</span></a></li></ol>`;
    h += `<p class="acts"><a class="btn" href="${base(c, m)}/${start}">${L(['開始', 'Start'])} →</a></p>`;
    if (mod.terms && mod.terms.length) h += `<h2>${L(['本單元詞彙', 'Key terms'])}</h2><dl class="gl">${mod.terms.map((t) => term(t)).join('')}</dl>`;
    return h;
  }

  function lessonPage({ c, m }, lid) {
    const mod = IF.mods[m.id];
    if (!mod) return modulePage({ c, m });
    const i = mod.lessons.findIndex((l) => l.id === lid);
    if (i < 0) return notFound();
    const l = mod.lessons[i];
    const key = lk(m.id, l.id);
    const b = base(c, m);
    const last = i === mod.lessons.length - 1;
    const prev = i > 0 ? `${b}/${mod.lessons[i - 1].id}` : b;
    const next = last ? `${b}/quiz` : `${b}/${mod.lessons[i + 1].id}`;
    const body = l.blocks.map(block).join('');
    return crumbs([[`#/${c.id}`, c.title], [b, m.title], [null, l.title]]) +
      `<p class="tag">${L([`${mShort(c, m)} · 第 ${i + 1} / ${mod.lessons.length} 課`, `${mShort(c, m)} · Lesson ${i + 1} of ${mod.lessons.length}`])}</p>
      <h1>${L(l.title)}</h1><div class="lesson">${body}</div>
      <div class="lnav"><a class="btn ghost" href="${prev}">← ${L(['上一頁', 'Back'])}</a>
      <button type="button" class="btn ghost mark" data-mark="${key}" aria-pressed="${!!S.done[key]}"><span class="off">${L(['標記為完成', 'Mark complete'])}</span><span class="on">${L(['已完成', 'Completed'])}</span></button>
      <a class="btn" href="${next}" data-adv="${key}">${last ? L(['單元測驗', 'Module quiz']) : L(['下一課', 'Next lesson'])} →</a></div>`;
  }

  /* Quiz options are shown in a fixed, seeded order per module: the right answers are
     spread evenly over the positions, never the same position three times running.
     data-o keeps each option's original index, so scoring is unchanged. */
  function rng(seed) {
    let s = 2166136261;
    for (const ch of seed) s = Math.imul(s ^ ch.charCodeAt(0), 16777619);
    return () => {
      s = Math.imul(s ^ (s >>> 16), 2246822507);
      s = Math.imul(s ^ (s >>> 13), 3266489909);
      s ^= s >>> 16;
      return (s >>> 0) / 4294967296;
    };
  }
  function shuffle(a, r) {
    for (let k = a.length - 1; k > 0; k--) { const j = Math.floor(r() * (k + 1)); [a[k], a[j]] = [a[j], a[k]]; }
    return a;
  }
  function optionOrders(mid, quiz) {
    const r = rng('quiz:' + mid);
    let want;
    for (let t = 0; t < 30; t++) {
      const slots = shuffle(quiz.map((_, i) => i), r);
      want = quiz.map((q, i) => slots[i] % q[2].length);
      if (!want.some((w, i) => i > 1 && w === want[i - 1] && w === want[i - 2])) break;
    }
    return quiz.map((q, i) => {
      const rest = shuffle([...q[2].keys()].filter((j) => j !== q[3]), r);
      rest.splice(want[i], 0, q[3]);
      return rest;
    });
  }

  /* quiz state for the page on screen */
  let QS = null;
  function quizPage({ c, m }) {
    const mod = IF.mods[m.id];
    if (!mod) return modulePage({ c, m });
    QS = { mid: m.id, quiz: mod.quiz, ans: {} };
    const ord = optionOrders(m.id, mod.quiz);
    const b = base(c, m);
    const nx = nextModule(m);
    return crumbs([[`#/${c.id}`, c.title], [b, m.title], [null, ['單元測驗', 'Module quiz']]]) +
      `<p class="tag">${mLabel(c, m)}</p><h1>${L([m.title[0] + '：測驗', m.title[1] + ': quiz'])}</h1>` +
      B(`共 ${mod.quiz.length} 題。每題選一個答案，選了會即時看到解釋；全部答完後會記下你的最佳成績。`, `${mod.quiz.length} questions. Pick one answer for each and the explanation appears straight away; your best score is saved when you finish.`) +
      `<ol class="qz">${mod.quiz.map((q, i) => `<li><h3>${L([q[0], q[1]])}</h3><div class="opts">${ord[i].map((j) => `<button type="button" class="opt" data-q="${i}" data-o="${j}">${L(q[2][j])}</button>`).join('')}</div><div class="fb" id="fb${i}" hidden></div></li>`).join('')}</ol>
      <div class="qs"><span id="qs"></span><button type="button" class="btn ghost" id="qzReset">${L(['重新再做', 'Start over'])}</button></div>
      <div class="lnav"><a class="btn ghost" href="${b}">← ${L(['回到單元', 'Back to module'])}</a>${nx ? `<a class="btn" href="${base(nx.c, nx.m)}">${L(['下一個單元', 'Next module'])} →</a>` : ''}</div>`;
  }
  function quizScore() {
    if (!QS) return;
    const keys = Object.keys(QS.ans);
    const ok = keys.filter((i) => QS.ans[i] === QS.quiz[i][3]).length;
    const all = keys.length === QS.quiz.length;
    $('#qs').innerHTML = L([`得分：${ok} / ${QS.quiz.length}`, `Score: ${ok} / ${QS.quiz.length}`]) + (all ? L(['（全部完成）', ' (all done)']) : '');
    if (all) { S.quiz[QS.mid] = Math.max(S.quiz[QS.mid] || 0, ok); save(); renderSide(); }
    tag($('#main'));
  }
  function answer(i, j) {
    if (!QS || QS.ans[i] !== undefined) return;
    QS.ans[i] = j;
    const q = QS.quiz[i];
    const ok = j === q[3];
    $$(`.opt[data-q="${i}"]`).forEach((b) => {
      const k = +b.dataset.o;
      b.setAttribute('aria-disabled', 'true');
      if (k === q[3]) b.classList.add('ok');
      else if (k === j) b.classList.add('no');
    });
    const fb = $('#fb' + i);
    fb.hidden = false;
    fb.innerHTML = `<b class="${ok ? 'pos' : 'neg'}">${ok ? L(['答對了。', 'Correct.']) : L(['不是這個。', 'Not quite.'])}</b>${B(q[4], q[5])}`;
    quizScore();
  }

  function allTerms() {
    const out = [];
    flat().forEach(({ c, m }) => { const mod = IF.mods[m.id]; if (mod && mod.terms) mod.terms.forEach((t) => out.push({ t, c, m })); });
    return out;
  }
  let GP = 'all'; // glossary programme filter
  function glossaryPage() {
    const progs = PROGS.filter((p) => allTerms().some((x) => progOf(x.c) === p.id));
    const seg = progs.length > 1 ? `<div class="seg gp" role="group" aria-label="課程 Programme">${[['all', ['全部', 'All']]].concat(progs.map((p) => [p.id, p.name])).map(([v, t]) => `<button type="button" data-gp="${v}" aria-pressed="${GP === v}">${L(t)}</button>`).join('')}</div>` : '';
    return crumbs([[null, ['詞彙表', 'Glossary']]]) + `<h1>${L(['詞彙表', 'Glossary'])}</h1>${seg}
      <div class="gs"><label for="gq"><span>${L(['搜尋中文或英文', 'Search in Chinese or English'])}</span><input id="gq" type="search" autocomplete="off" placeholder="例如 liquidity、流動性"></label><span id="gn" class="muted" aria-live="polite"></span></div>
      <dl class="gl" id="gl"></dl>`;
  }
  function glossaryFill() {
    const q = $('#gq').value.trim().toLowerCase();
    const all = allTerms().filter((x) => GP === 'all' || progOf(x.c) === GP);
    const rows = all.filter((x) => !q || x.t.join(' ').toLowerCase().includes(q));
    $('#gl').innerHTML = rows.map((x) => term(x.t, x)).join('');
    $('#gn').innerHTML = rows.length ? L([`顯示 ${rows.length} / ${all.length} 個詞彙`, `Showing ${rows.length} of ${all.length} terms`]) : L(['找不到相關詞彙。', 'No matching terms.']);
    tag($('#main'));
  }

  function aboutPage() {
    const ready = flat().filter(({ c, m }) => !isL1(c) && IF.mods[m.id]).length;
    const l1 = flat().filter(({ c }) => isL1(c));
    const l1Ready = l1.filter(({ m }) => IF.mods[m.id]).length;
    return crumbs([[null, ['關於本網站', 'About this site']]]) + `<h1>${L(['關於本網站', 'About this site'])}</h1>
      <h2>${L(['這是甚麼', 'What this is'])}</h2>
      ${B('一個非官方的雙語溫習網站，包括兩個課程：按 CFA Institute Investment Foundations® 證書公開的課程大綱（5 個課程、23 個單元、118 課）編排的內容，以及按 CFA® Program Level I 2027 年課程大綱（10 個科目、102 個 learning modules）編排的內容。所有講解、例子、互動練習和測驗題目都是原創內容，並非 CFA Institute 的教材，與 CFA Institute 沒有任何關係。想取得證書或報考 CFA Program，請使用官方課程和教材。', 'An unofficial bilingual study site with two programmes: content organised along the public syllabus of the CFA Institute Investment Foundations® Certificate (5 courses, 23 modules, 118 lessons), and content organised along the CFA® Program Level I 2027 curriculum outline (10 topics, 102 learning modules). All explanations, examples, exercises and quiz questions are original; none of it is CFA Institute material, and the site has no connection with CFA Institute. To earn the certificate or sit the CFA Program exams, use the official courses and curriculum.')}
      ${B('CFA® 和 Chartered Financial Analyst® 是 CFA Institute 擁有的商標。', 'CFA® and Chartered Financial Analyst® are trademarks owned by CFA Institute.')}
      <p><a href="https://www.cfainstitute.org/programs/investment-foundations-certificate">CFA Institute · Investment Foundations Certificate</a><br><a href="https://www.cfainstitute.org/programs/cfa-program">CFA Institute · CFA Program</a></p>
      <h2>${L(['怎樣使用', 'How to use it'])}</h2>
      ${list('ul', ['右上角切換「中」「EN」或「中英」對照。', '每課讀完按「下一課」，或按「標記為完成」記錄進度。', '每個單元最後有測驗，答完會記下最佳成績。', '「模擬考」仿照正式評估出題，可選 20、50 或 100 題和是否計時，交卷後按課程和單元分析表現。', '進度只儲存在這部電腦的這個瀏覽器內；清除瀏覽器資料會一併清除進度。'], ['Switch between 中, EN and 中英 (side by side) at the top right.', 'Press "Next lesson" when you finish a lesson, or "Mark complete" to record progress.', 'Each module ends with a quiz, and your best score is saved.', 'The mock exam follows the format of the final assessment: choose 20, 50 or 100 questions, timed or not, and see how you did by course and module.', 'Progress is stored only in this browser on this computer; clearing browser data clears it too.'])}
      <h2>${L(['例子和數字', 'Examples and figures'])}</h2>
      ${B('所有例子和數字都是教學用的示例，並非投資建議。涉及真實事件的例子以公開報道為基礎，細節日後可能有更新。', 'All examples and figures are for teaching only and are not investment advice. Examples about real events are based on public reporting, and details may have changed since.')}
      <h2>${L(['進度', 'Status'])}</h2>
      ${ready >= 23 ? B('Investment Foundations：全部 5 個課程、23 個單元、118 課已經完成，另有延伸專題「TRS 由淺入深」。', 'Investment Foundations: all 5 courses, 23 modules and 118 lessons are written, plus the extra topic on total return swaps.') : B(`Investment Foundations：現已完成 ${ready} / 23 個單元。`, `Investment Foundations: ${ready} of 23 modules are written so far.`)}
      ${l1Ready >= l1.length ? B(`CFA Level I：全部 ${l1.length} 個 learning modules 已經完成。`, `CFA Level I: all ${l1.length} learning modules are written.`) : B(`CFA Level I：現已完成 ${l1Ready} / ${l1.length} 個 learning modules，其餘會按官方次序陸續加入。`, `CFA Level I: ${l1Ready} of ${l1.length} learning modules are written so far; the rest will follow in the official order.`)}`;
  }

  /* ---------- sidebar ---------- */
  let cur = [];
  function renderSide() {
    const [cid, mn, ln] = cur;
    let h = '';
    let lastProg = '';
    h += COURSES.map((c) => {
      const p = progOf(c);
      const head = p !== lastProg ? `<p class="sh">${L(PROGS.find((x) => x.id === p).name)}</p>` : '';
      lastProg = p;
      const [d, n] = courseCount(c);
      const open = c.id === cid;
      let s = `${head}<div class="cs${open ? ' open' : ''}"><a class="ch" href="#/${c.id}"${open && !mn ? ' aria-current="page"' : ''}><span class="cn${isL1(c) ? ' code' : ''}">${isL1(c) ? c.code : c.n}</span><span>${L(c.title)}</span><small>${n ? `${d}/${n}` : ''}</small></a>`;
      if (open) {
        s += `<ul class="ms">${c.modules.map((m) => {
          const here = mn === 'm' + m.n;
          const mod = IF.mods[m.id];
          let li = `<li><a href="${base(c, m)}"${here && !ln ? ' aria-current="page"' : ''}><span class="mn">${mBadge(c, m)}</span><span>${L(m.title)}${mod ? '' : ` <small class="soon">${L(['（即將推出）', '(coming soon)'])}</small>`}</span></a>`;
          if (here && mod) {
            li += `<ul class="ls">${mod.lessons.map((l) => `<li><a href="${base(c, m)}/${l.id}"${ln === l.id ? ' aria-current="page"' : ''}><i class="dot${S.done[lk(m.id, l.id)] ? ' on' : ''}"></i><span>${L(l.title)}</span></a></li>`).join('')}<li><a href="${base(c, m)}/quiz"${ln === 'quiz' ? ' aria-current="page"' : ''}><i class="dot${S.quiz[m.id] != null ? ' on' : ''}"></i><span>${L(['單元測驗', 'Module quiz'])}</span></a></li></ul>`;
          }
          return li + '</li>';
        }).join('')}</ul>`;
      }
      return s + '</div>';
    }).join('');
    h += `<div class="sx"><a href="#/exam"${cid === 'exam' ? ' aria-current="page"' : ''}>${L(['模擬考', 'Mock exam'])}</a><a href="#/glossary">${L(['詞彙表', 'Glossary'])}</a><a href="extras/trs.html">${L(['延伸專題：TRS', 'Extra: TRS deep dive'])}</a><a href="#/about">${L(['關於本網站', 'About this site'])}</a></div>`;
    const side = $('#side');
    side.innerHTML = h;
    tag(side);
    const here = $('[aria-current="page"]', side);
    if (here) {
      const r = here.getBoundingClientRect();
      const sr = side.getBoundingClientRect();
      if (r.top < sr.top || r.bottom > sr.bottom) side.scrollTop += r.top - sr.top - 80;
    }
  }

  /* ---------- router ---------- */
  function route() {
    const parts = (location.hash || '#/').replace(/^#\/?/, '').split('/').filter(Boolean);
    cur = parts;
    W = [];
    QS = null;
    langCbs = [];
    let html;
    let after = null;
    let page = 'other';
    if (!parts.length) { html = home(); page = 'home'; }
    else if (parts[0] === 'exam' && IF.examPage) { const r = IF.examPage(parts); html = r.html; after = r.after; page = 'exam'; }
    else if (parts[0] === 'glossary') html = glossaryPage();
    else if (parts[0] === 'about') html = aboutPage();
    else {
      const c = courseById(parts[0]);
      if (!c) html = notFound();
      else if (parts.length === 1) html = coursePage(c);
      else {
        const meta = modMeta(parts[0], parts[1]);
        if (!meta) html = notFound();
        else if (parts.length === 2) html = modulePage(meta);
        else if (parts[2] === 'quiz') html = quizPage(meta);
        else html = lessonPage(meta, parts[2]);
      }
    }
    const main = $('#main');
    main.dataset.page = page;
    main.innerHTML = html;
    $$('.w', main).forEach((el) => {
      const spec = W[+el.dataset.wi];
      const fn = spec && IF.widgets[spec[1]];
      if (!fn) return;
      try { fn(el, spec[2] || {}, IF.h); } catch (err) { el.textContent = 'Widget error: ' + err.message; }
    });
    if (parts[0] === 'glossary') { glossaryFill(); $('#gq').addEventListener('input', glossaryFill); }
    if (QS) quizScore();
    if (after) { try { after(main); } catch (err) { console.error(err); } }
    renderSide();
    tag(main);
    toggleNav(false);
    window.scrollTo(0, 0);
    main.focus({ preventScroll: true });
    const h1 = $('h1', main);
    document.title = (page === 'home' || !h1 ? '' : h1.innerText.split('\n')[0] + ' · ') + T(['投資基礎學堂', 'Investment Basics']);
    if (parts[0] && courseById(parts[0])) { S.last = location.hash; save(); }
  }

  /* ---------- language and mobile menu ---------- */
  function setLang(l) {
    if (!['zh', 'en', 'both'].includes(l)) l = 'zh';
    document.body.dataset.l = l;
    document.documentElement.lang = l === 'en' ? 'en' : 'zh-Hant-HK';
    $$('.lang button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === l)));
    S.lang = l;
    save();
    langCbs.forEach((f) => { try { f(); } catch (err) { /* ignore */ } });
  }
  function toggleNav(force) {
    const open = force != null ? force : !document.body.classList.contains('nav-open');
    document.body.classList.toggle('nav-open', open);
    $('#menuBtn').setAttribute('aria-expanded', String(open));
    $('#scrim').hidden = !open;
  }

  document.addEventListener('click', (e) => {
    const t = e.target;
    const lb = t.closest('.lang button');
    if (lb) { setLang(lb.dataset.lang); return; }
    if (t.closest('#menuBtn')) { toggleNav(); return; }
    if (t.closest('#scrim')) { toggleNav(false); return; }
    const mk = t.closest('[data-mark]');
    if (mk) {
      const k = mk.dataset.mark;
      if (S.done[k]) delete S.done[k]; else S.done[k] = 1;
      save();
      mk.setAttribute('aria-pressed', String(!!S.done[k]));
      renderSide();
      return;
    }
    const adv = t.closest('a[data-adv]');
    if (adv) { S.done[adv.dataset.adv] = 1; save(); return; }
    const op = t.closest('.opt[data-q]');
    if (op) { if (op.getAttribute('aria-disabled') !== 'true') answer(+op.dataset.q, +op.dataset.o); return; }
    if (t.closest('#qzReset')) { route(); return; }
    const gp = t.closest('[data-gp]');
    if (gp) { GP = gp.dataset.gp; $$('[data-gp]').forEach((b) => b.setAttribute('aria-pressed', String(b === gp))); glossaryFill(); }
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') toggleNav(false); });

  const hdr = $('#top');
  const ro = new ResizeObserver(() => document.documentElement.style.setProperty('--hdr', hdr.offsetHeight + 'px'));
  ro.observe(hdr);

  /* helpers for assets/exam.js */
  IF.app = { COURSES, PROGS, progOf, coursesOf, cLabel, mLabel, flat, base, bar, crumbs, list, notFound, courseById, route };

  /* ---------- start: load every written module and the mock-exam banks, then draw ---------- */
  setLang(S.lang);
  const files = flat().map(({ m }) => m.file).filter(Boolean).concat(IF.examFiles || []);
  Promise.all(files.map((f) => new Promise((res) => {
    const s = document.createElement('script');
    s.src = f;
    s.onload = res;
    s.onerror = res;
    document.head.appendChild(s);
  }))).then(() => {
    window.addEventListener('hashchange', route);
    route();
  });
})();
