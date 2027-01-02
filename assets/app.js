/*
  投資基礎學堂 — app core.
  Plain JavaScript with no build step, so index.html opens straight from disk.
  The programmes share the site, one tab each: Investment Foundations (content/courses.js,
  courses c1–c5), the CFA levels (content/l1/topics.js, topics with prog: 'l1', and so on) and the
  Canadian Securities Course (content/csc/sections.js, sections with prog: 'csc').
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
  const S = { lang: 'zh', done: {}, quiz: {}, last: '', prog: 'if', lasts: {} };
  try {
    const s = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (s && typeof s === 'object') {
      if (['zh', 'en', 'both'].includes(s.lang)) S.lang = s.lang;
      if (s.done && typeof s.done === 'object') S.done = s.done;
      if (s.quiz && typeof s.quiz === 'object') S.quiz = s.quiz;
      if (typeof s.last === 'string') S.last = s.last;
      if (typeof s.prog === 'string') S.prog = s.prog;
      if (s.lasts && typeof s.lasts === 'object') S.lasts = s.lasts;
    }
  } catch (err) { /* storage unavailable: start fresh */ }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (err) { /* ignore */ } };

  /* ---------- programmes and labels ---------- */
  const PROGS = [
    { id: 'if', name: ['Investment Foundations', 'Investment Foundations'], unit: ['課程', 'course'] },
    { id: 'l1', name: ['CFA Level I', 'CFA Level I'], unit: ['科目', 'topic'] },
    { id: 'l2', name: ['CFA Level II', 'CFA Level II'], unit: ['科目', 'topic'] },
    { id: 'l3', name: ['CFA Level III', 'CFA Level III'], unit: ['科目', 'topic'] },
    { id: 'csc', name: ['加拿大證券課程（CSC）', 'Canadian Securities Course'], unit: ['部分', 'section'] }
  ].filter((p) => COURSES.some((c) => (c.prog || 'if') === p.id)); // only programmes with an outline
  const progOf = (c) => c.prog || 'if';
  const isCFA = (c) => ['l1', 'l2', 'l3'].includes(progOf(c));
  // The tabs under the header: each holds one programme, or the levels of one
  const TABS = [
    { id: 'if', progs: ['if'], name: ['Investment Foundations', 'Investment Foundations'], short: 'IF' },
    { id: 'cfa', progs: ['l1', 'l2', 'l3'], name: ['CFA', 'CFA'], short: 'CFA' },
    { id: 'csc', progs: ['csc'], name: ['CSC', 'CSC'], short: 'CSC' }
  ];
  const tabOf = (p) => TABS.find((t) => t.progs.includes(p));
  const progName = (c) => PROGS.find((p) => p.id === progOf(c)).name;
  const coursesOf = (p) => COURSES.filter((c) => progOf(c) === p);
  const isCSC = (c) => progOf(c) === 'csc';
  // mShort gives [zh, en] so it can sit inside other bilingual text; the rest return HTML
  const cLabel = (c) => (isCFA(c) ? c.code : isCSC(c) ? L([`第 ${c.n} 部分`, `Section ${c.n}`]) : `Course ${c.n}`);
  const mLabel = (c, m) => (isCFA(c) ? `${c.code} · LM ${m.n}` : isCSC(c) ? L([`第 ${c.n} 部分 · 第 ${m.n} 章`, `Section ${c.n} · Chapter ${m.n}`]) : `Course ${c.n} · Module ${m.n}`);
  const mShort = (c, m) => (isCFA(c) ? [`LM ${m.n}`, `LM ${m.n}`] : isCSC(c) ? [`第 ${m.n} 章`, `Chapter ${m.n}`] : [`Module ${m.n}`, `Module ${m.n}`]);
  const mBadge = (c, m) => (isCFA(c) ? `LM${m.n}` : isCSC(c) ? `Ch${m.n}` : `M${m.n}`);
  // what a module is called: [zh noun, zh "this …", en]
  const unit = (c) => (isCSC(c) ? ['章', '本章', 'chapter'] : ['單元', '本單元', 'module']);
  const quizName = (c) => (isCSC(c) ? ['本章測驗', 'Chapter quiz'] : ['單元測驗', 'Module quiz']);
  const pctW = (w) => String(Math.round(w * 10) / 10);
  const wtext = (c) => (isCSC(c) ? L([`第${c.vol === 1 ? '一' : '二'}試 · 比重 ${pctW(c.weight)}%`, `Exam ${c.vol} · weight ${pctW(c.weight)}%`])
    : c.weight ? L([`考試比重 ${c.weight[0]}–${c.weight[1]}%`, `exam weight ${c.weight[0]}–${c.weight[1]}%`]) : '');
  const chRef = (n) => { const c = COURSES.find((x) => isCSC(x) && x.modules.some((m) => m.n === n)); return c ? { c, m: c.modules.find((m) => m.n === n) } : null; };
  const chLink = (n) => { const r = chRef(n); return r ? `<a href="${base(r.c, r.m)}">${n}</a>` : String(n); };

  /* ---------- lookups and counts ---------- */
  const courseById = (id) => COURSES.find((c) => c.id === id);
  const modMeta = (cid, mn) => { const c = courseById(cid); const m = c && c.modules.find((x) => 'm' + x.n === mn); return m ? { c, m } : null; };
  const lk = (mid, lid) => mid + '.' + lid;
  const base = (c, m) => `#/${c.id}/m${m.n}`;
  const flat = () => { const out = []; COURSES.forEach((c) => c.modules.forEach((m) => out.push({ c, m }))); return out; };
  const nextModule = (m) => { const all = flat(); const i = all.findIndex((x) => x.m.id === m.id); const nx = all[i + 1]; return nx && progOf(nx.c) === progOf(all[i].c) ? nx : null; };
  function modCount(m) {
    // from the outline, so it works before the module's file is loaded (lesson ids are l1, l2, …)
    const n = m.lessons || 0;
    let d = 0;
    for (let i = 1; i <= n; i++) if (S.done[lk(m.id, 'l' + i)]) d++;
    return [d, n];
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
      case 'now': return box('now', ['截至 2026 年底', 'As of late 2026'], b[1], b[2]);
      case 'ex': return box('ex', [b[1], b[2]], b[3], b[4]);
      // step-by-step blocks: say = an idea from zero, sym = what each symbol means, st = a calculation one line at a time
      case 'say': return `<aside class="box say"><b class="bl">${L(['由零開始，逐步想', 'From zero, one step at a time'])}</b><ol class="steps">${b[1].map((x) => `<li>${B(x[0], x[1])}</li>`).join('')}</ol></aside>`;
      case 'sym': return `<div class="sym"><b class="bl">${L(['公式中每個符號的意思', 'What each symbol means'])}</b><dl>${b[1].map((x) => `<div><dt><code>${cell(x[0])}</code></dt><dd>${B(x[1], x[2])}</dd></div>`).join('')}</dl></div>`;
      case 'st': return `<aside class="box ex st"><b class="bl">${L([b[1], b[2]])}</b>${B(b[3], b[4])}<ol class="steps">${b[5].map((x) => `<li>${B(x[0], x[1])}${x[2] ? `<code class="calc">${cell(x[2])}</code>` : ''}</li>`).join('')}</ol><div class="ans"><b class="bl">${L(['答案', 'Answer'])}</b>${B(b[6], b[7])}</div></aside>`;
      case 'f': return `<div class="fm"><code>${Array.isArray(b[1]) ? L(b[1]) : b[1]}</code>${b[2] ? `<span class="fl">${L([b[2], b[3]])}</span>` : ''}</div>`;
      case 'tbl': return table(b[1]);
      case 'w': W.push(b); return `<div class="w" data-wi="${W.length - 1}"></div>`;
      default: return '';
    }
  }

  /* ---------- pages ---------- */
  const crumbs = (items) => `<nav class="crumb" aria-label="路徑 Breadcrumb"><a href="#/">${L(['首頁', 'Home'])}</a>${items.map(([href, p]) => ' <span aria-hidden="true">›</span> ' + (href ? `<a href="${href}">${L(p)}</a>` : `<span>${L(p)}</span>`)).join('')}</nav>`;
  const soon = (m, c) => (m.lessons ? B(`這${c && isCSC(c) ? '一章' : '個單元'}共有 ${m.lessons} 課，內容正在撰寫中，完成後會在這裏出現。`, `This ${c && isCSC(c) ? 'chapter' : 'module'} has ${m.lessons} lessons. Its content is being written and will appear here when ready.`) : B('這個 learning module 的內容正在撰寫中，完成後會在這裏出現。', 'This learning module is being written and will appear here when ready.'));
  const notFound = () => `<h1>${L(['找不到這一頁', 'Page not found'])}</h1><p><a class="btn" href="#/">${L(['回到首頁', 'Back to home'])}</a></p>`;
  const term = (t, ref) => `<div class="gi"><dt><b>${t[0]}</b>${t[1] !== t[0] ? `<span class="en2">${t[1]}</span>` : ''}</dt><dd>${B(t[2], t[3])}${ref ? `<a class="src" href="${base(ref.c, ref.m)}">${mLabel(ref.c, ref.m)}</a>` : ''}</dd></div>`;

  function courseRow(c) {
    const [d, n] = courseCount(c);
    const ready = c.modules.filter((m) => m.file).length;
    const status = ready === c.modules.length ? '' : ' · ' + (ready ? L([`已有 ${ready} ${isCFA(c) ? '個 LM' : isCSC(c) ? '章' : '個單元'}`, `${ready} ${isCFA(c) ? 'LMs' : isCSC(c) ? (ready > 1 ? 'chapters' : 'chapter') : 'modules'} ready`]) : L(['即將推出', 'Coming soon']));
    const size = isCFA(c)
      ? L([`${c.modules.length} 個 LM`, `${c.modules.length} LMs`]) + ' · ' + wtext(c) + (n ? ' · ' + L([`${n} 課`, `${n} lessons`]) : '')
      : isCSC(c)
      ? L([`第 ${c.modules[0].n}${c.modules.length > 1 ? '–' + c.modules[c.modules.length - 1].n : ''} 章`, `${c.modules.length > 1 ? 'Chapters' : 'Chapter'} ${c.modules[0].n}${c.modules.length > 1 ? '–' + c.modules[c.modules.length - 1].n : ''}`]) + ' · ' + wtext(c) + (n ? ' · ' + L([`${n} 課`, `${n} lessons`]) : '')
      : L([`${c.modules.length} 個單元 · ${n} 課`, `${c.modules.length} modules · ${n} lessons`]);
    const prog = n ? `${bar(d, n)}<small>${L([`已完成 ${d} / ${n}`, `${d} of ${n} done`])}</small>` : `<small class="muted">${L(['撰寫中', 'Being written'])}</small>`;
    return `<a class="crow" href="#/${c.id}"><span class="big${isCFA(c) ? ' code' : ''}">${isCFA(c) ? c.code : c.n}</span><span><b>${L(c.title)}</b><small>${size}${status}</small></span><span class="cp">${prog}</span></a>`;
  }

  // The three programmes: what the home cards and the programme pages say
  const INFO = {
    if: { h: ['Investment Foundations', 'Investment Foundations'],
      sub: ['CFA Institute 入門證書 · 5 個課程', 'CFA Institute’s entry certificate · 5 courses'],
      text: ['按 CFA Institute Investment Foundations® 證書的公開大綱編排：5 個課程、23 個單元、118 課。未接觸過投資，由這裏開始。', 'Follows the public syllabus of the CFA Institute Investment Foundations® Certificate: 5 courses, 23 modules, 118 lessons. New to investing? Start here.'] },
    l1: { h: ['CFA Level I', 'CFA Level I'],
      sub: ['10 個科目 · 102 個 LM', '10 topics · 102 LMs'],
      text: ['按 2027 年課程大綱（適用於 2027 年 2 月起的考試）。正式考試有 180 條選擇題，分兩節，每節 90 題、約 135 分鐘。每個 LM 都有影片。', 'Follows the 2027 curriculum, for exams from February 2027. The exam has 180 multiple-choice questions in two sessions of 90 questions, about 135 minutes each. Every LM has a video.'] },
    l2: { h: ['CFA Level II', 'CFA Level II'],
      sub: ['10 個科目 · 51 個 LM', '10 topics · 51 LMs'],
      text: ['按 2027 年課程大綱，重點由認識工具轉為應用和估值。正式考試有 22 組題目，每組先閱讀個案，再答 4 條選擇題；分兩節，每節 132 分鐘。每個 LM 都有影片。', 'Follows the 2027 curriculum, moving from knowing the tools to applying them and valuing assets. The exam has 22 item sets, each a case with 4 multiple-choice questions, in two sessions of 132 minutes. Every LM has a video.'] },
    l3: { h: ['CFA Level III', 'CFA Level III'],
      sub: ['核心 28 個 LM · 三條專修路徑 22 個 LM', '28 core LMs · 22 LMs in three pathways'],
      text: ['按 2027 年課程大綱，重點是資產配置和組合管理。考生修讀全部核心科目，再由投資組合管理、私人市場和私人財富三條專修路徑中選一條。正式考試一半是個案選擇題，一半是書寫題，分兩節，每節 132 分鐘；每個 LM 都有影片、書寫題練習和參考答案。', 'Follows the 2027 curriculum, centred on asset allocation and portfolio management. Candidates take every core topic plus one of three pathways: portfolio management, private markets or private wealth. Half the exam is case-based multiple choice and half written answers, in two sessions of 132 minutes; every LM has a video and written-answer practice with model answers.'] },
    csc: { h: ['加拿大證券課程（CSC）', 'Canadian Securities Course (CSC)'],
      sub: ['8 個部分 · 27 章', '8 sections · 27 chapters'] }
  };
  const progPct = (ps) => ps.reduce(([a, b], p) => { const [d, n] = progCount(p); return [a + d, b + n]; }, [0, 0]);
  const levels = () => TABS[1].progs.filter((p) => coursesOf(p).length);
  const tabProg = (t) => { const ps = t.progs.filter((p) => coursesOf(p).length); return ps.includes(S.prog) ? S.prog : ps.find((p) => (S.lasts[p])) || ps[0]; };
  const levelSeg = (p) => (levels().length > 1 ? `<div class="lv" role="group" aria-label="CFA Level">${levels().map((x) => `<a href="#/${x}"${x === p ? ' aria-current="true"' : ''}>${PROGS.find((y) => y.id === x).name[0].replace('CFA ', '')}</a>`).join('')}</div>` : '');
  const doneLine = (d, n) => (n ? `<div class="hp">${bar(d, n)}<span>${L([`已完成 ${d} / ${n} 課`, `${d} of ${n} lessons done`])}</span></div>` : '');

  function home() {
    const known = S.last && courseById(S.last.split('/')[1] || '');
    const card = (t, sub, text) => {
      const ps = t.progs.filter((p) => coursesOf(p).length);
      const [d, n] = progPct(ps);
      const lv = t.id === 'cfa' ? `<div class="pcl">${ps.map((p) => `<a href="#/${p}">${PROGS.find((x) => x.id === p).name[0].replace('CFA ', '')}</a>`).join('')}</div>` : '';
      return `<section class="pcard"><h2><a href="#/${tabProg(t)}">${L(t.id === 'cfa' ? ['CFA Program', 'CFA Program'] : INFO[t.id].h)}</a></h2><p class="psub">${L(sub)}</p>${B(text[0], text[1])}${lv}${doneLine(d, n)}</section>`;
    };
    return `<section class="hero">
      <p class="eyebrow">${L(['非官方溫習網站 · 繁體中文／English', 'Unofficial study site · Chinese / English'])}</p>
      <h1>${L(['投資基礎，由淺入深', 'Investment basics, step by step'])}</h1>
      ${B('選擇一個課程開始。所有講解、例子和題目都是原創內容，與 CFA Institute 和 CSI 沒有關係，也不能代替官方教材。', 'Pick a programme to begin. All explanations, examples and questions are original, unaffiliated with CFA Institute or CSI, and no substitute for the official material.')}
      <a class="btn inv" href="${known ? S.last : '#/c1/m1/l1'}">${known ? L(['繼續上次進度', 'Continue where you left off']) : L(['由第一課開始', 'Start with lesson 1'])} →</a>
    </section>
    <div class="pcards">
      ${card(TABS[0], INFO.if.sub, INFO.if.text)}
      ${card(TABS[1], [`${levels().map((p) => PROGS.find((x) => x.id === p).name[0].replace('CFA ', '')).join('、')}`, levels().map((p) => PROGS.find((x) => x.id === p).name[0].replace('CFA ', '')).join(', ')], ['按 CFA® Program 2027 年課程大綱編排，附計算器、測驗和模擬考；每個 LM 都有影片。', 'Follows the CFA® Program 2027 curriculum outline, with calculators, quizzes and mock exams; every LM has a video.'])}
      ${card(TABS[2], INFO.csc.sub, ['按 CSI 舊版加拿大證券課程的公開大綱編排，附新版 CSC1 的對照表。', 'Follows the public outline of CSI’s legacy Canadian Securities Course, with a map to the new CSC1.'])}
    </div>
    <h2>${L(['其他', 'Also here'])}</h2>
    <div class="more">
      <a href="#/videos"><b>${L(['影片播放清單', 'Video playlist'])}</b><span>${L(['CFA 課程的影片，一條接一條自動播放。', 'The CFA videos, playing one after another.'])}</span></a>
      <a href="#/exam"><b>${L(['模擬考', 'Mock exam'])}</b><span>${L(['按課程選擇的計時練習，交卷後有成績分析。', 'Timed practice for each programme, with a breakdown of your results.'])}</span></a>
      <a href="#/glossary"><b>${L(['詞彙表', 'Glossary'])}</b><span>${L(['所有單元的關鍵詞，可以用中文或英文搜尋。', 'Key terms from every module, searchable in Chinese or English.'])}</span></a>
      <a href="extras/trs.html"><b>${L(['延伸專題：TRS 由淺入深', 'Extra: total return swaps'])}</b><span>${L(['衍生工具的深入專題，附現金流計算器。', 'A derivatives deep dive with a cash-flow calculator.'])}</span></a>
      <a href="#/about"><b>${L(['關於本網站', 'About this site'])}</b><span>${L(['內容來源、使用方法和免責聲明。', 'Sources, how to use it, and the disclaimer.'])}</span></a>
    </div>`;
  }

  function progPage(p) {
    const [d, n] = progCount(p);
    const cs = coursesOf(p);
    const x = INFO[p];
    const go = S.lasts[p] || `#/${cs[0].id}/m${cs[0].modules[0].n}`;
    return crumbs([[null, x.h]]) + (tabOf(p).id === 'cfa' ? levelSeg(p) : '') + `<h1>${L(x.h)}</h1>${p === 'csc' ? cscIntro() : B(x.text[0], x.text[1])}
      ${doneLine(d, n)}<p class="acts"><a class="btn" href="${go}">${S.lasts[p] ? L(['繼續上次進度', 'Continue where you left off']) : L(['開始', 'Start'])} →</a> <a class="btn ghost" href="#/exam/${p}">${L(['模擬考', 'Mock exam'])}</a>${cs.some((c) => c.modules.some((m) => (window.IF_VIDEOS || {})[m.id])) ? ` <a class="btn ghost" href="#/videos/${p}">${L(['連續播放影片', 'Play all videos'])}</a>` : ''}</p>
      <div class="courses">${cs.map(courseRow).join('')}</div>`;
  }

  function coursePage(c) {
    const [d, n] = courseCount(c);
    return crumbs([[`#/${progOf(c)}`, INFO[progOf(c)].h], [null, c.title]]) +
      `<p class="tag">${isCFA(c) ? progName(c)[0] + ' · ' + wtext(c) : isCSC(c) ? 'CSC · ' + wtext(c) : `Course ${c.n}`}</p><h1>${L(c.title)}</h1>${c.blurb ? B(c.blurb[0], c.blurb[1]) : ''}
      ${n ? `<div class="hp">${bar(d, n)}<span>${L([`已完成 ${d} / ${n} 課`, `${d} of ${n} lessons done`])}</span></div>` : ''}
      <div class="mods">${c.modules.map((m) => modRow(c, m)).join('')}</div>${isCSC(c) ? cscWeights(c) : ''}`;
  }

  // CSC: the published weights of the topics this section covers
  function cscWeights(c) {
    const ex = c.vol === 1 ? ['第一試', 'Exam 1'] : ['第二試', 'Exam 2'];
    const rows = c.groups.map((g) => `<tr><td>${L([`第 ${g.chs.map(chLink).join('、')} 章`, `${g.chs.length > 1 ? 'Chapters' : 'Chapter'} ${g.chs.map(chLink).join(', ')}`])}</td><td>${L(g.title)}</td><td>${g.w}%</td></tr>`).join('');
    return `<h2>${L(['考試比重', 'Exam weighting'])}</h2>` +
      B(`這個部分由${ex[0]}考核。下表是 CSI 公佈的舊版 CSC 各主題佔${ex[0]}題目的比重。`, `This section is tested in ${ex[1]}. The table shows the share of ${ex[1]} questions CSI published for each topic of the legacy CSC.`) +
      `<div class="tw"><table><thead><tr><th>${L(['範圍', 'Chapters'])}</th><th>${L(['主題', 'Topic'])}</th><th>${L(['比重', 'Weight'])}</th></tr></thead><tbody>${rows}</tbody></table></div>` +
      (c.groups.some((g) => g.chs.length > 1) ? B('官方只公佈幾章合計的比重；本網站抽模擬考題時，按各章的課數攤分。', 'Where several chapters share one weight, only the total is published; for the mock exam this site splits it by each chapter’s lesson count.') : '');
  }

  // The 15 lessons of CSI's new CSC1 (from November 2026) and the chapters here that cover them
  const CSC1 = [
    [['行業準備', 'Industry Readiness'], [
      [['資本市場和金融工具概覽', 'Capital markets and financial instruments overview'], [1, 2]],
      [['加拿大的監管架構', 'Canadian regulatory framework'], [3]],
      [['操守準則和道德', 'Standards of conduct and ethics'], [3, 26]],
      [['融資和證券上市', 'Financing and listing securities'], [12]],
      [['證券交易和交收', 'Securities trading and settlement'], [7, 9]]]],
    [['技術準備', 'Technical Readiness'], [
      [['定息證券、股票和互惠基金', 'Fixed income, equities and mutual funds'], [6, 7, 8, 17, 18]],
      [['衍生工具概覽', 'Derivatives overview'], [10]],
      [['其他受管理產品和結構性產品', 'Other managed and structured products'], [19, 20, 21, 22, 23]],
      [['分析公司', 'Analyzing companies'], [11, 13, 14]],
      [['投資組合方法入門', 'Introduction to the portfolio approach'], [15, 16]]]],
    [['客戶準備', 'Client Readiness'], [
      [['與客戶合作', 'Working with clients'], [26, 27]],
      [['了解客戶和開戶', 'Client discovery and account opening'], [3, 16, 17]],
      [['合適性和產品盡職審查', 'Suitability and product due diligence'], [3, 16, 21]],
      [['維護客戶戶口', 'Maintaining client accounts'], [17, 25]],
      [['建立客戶方案（理財規劃基礎）', 'Building client solutions (financial planning fundamentals)'], [24, 26]]]]
  ];
  function cscIntro() {
    const rows = CSC1.map(([g, ls]) => `<tr><th colspan="2">${L(g)}</th></tr>` + ls.map(([t, chs]) => `<tr><td>${L(t)}</td><td>${L([`第 ${chs.map(chLink).join('、')} 章`, `Ch. ${chs.map(chLink).join(', ')}`])}</td></tr>`).join('')).join('');
    return B('按 CSI 舊版加拿大證券課程（Canadian Securities Course）的公開大綱編排：8 個部分、27 章。舊版有兩個考試：第一試考第 1–12 章，第二試考第 13–27 章，各有 100 條選擇題、2 小時，60% 合格。',
      'Follows the public outline of CSI’s legacy Canadian Securities Course: 8 sections, 27 chapters. The legacy course has two exams, Exam 1 on chapters 1–12 and Exam 2 on chapters 13–27, each with 100 multiple-choice questions in 2 hours and a 60% pass mark.') +
      B('CSI 在 2026 年 11 月推出新版 Canadian Securities Certificate（CSC1 和 CSC2）取代舊版；已報讀舊版的學員可以讀到 2027 年 10 月 31 日。由 2026 年 1 月 1 日起，在 CIRO 監管的投資交易商註冊已不再需要 CSC，改為考 CIRO 的考試。',
        'In November 2026 CSI replaced it with the new Canadian Securities Certificate (CSC1 and CSC2); learners already enrolled in the legacy course have until October 31, 2027. Since January 1, 2026, approval at a CIRO-regulated investment dealer no longer requires the CSC, but CIRO’s own exams.') +
      `<details class="more2"><summary>${L(['新版 CSC1 的 15 課，在本網站哪幾章溫習', 'Where the 15 lessons of the new CSC1 are covered here'])}</summary>` +
      B('以下是本網站自己的對照，不是 CSI 的官方資料。', 'This is this site’s own mapping, not CSI material.') +
      `<div class="tw"><table><thead><tr><th>CSC1</th><th>${L(['本網站', 'This site'])}</th></tr></thead><tbody>${rows}</tbody></table></div></details>`;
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

  // Lesson video of a module, when there is one (content/videos.js). Loads only when played.
  IF.videoFile = (id) => `videos/${/^l[23]/.test(id) ? id.slice(0, 2) : 'l1'}/${id}`;
  function video(m) {
    const len = (window.IF_VIDEOS || {})[m.id];
    if (!len) return '';
    const f = IF.videoFile(m.id);
    return `<figure class="vid"><video controls playsinline preload="none" poster="${f}.jpg" src="${f}.mp4" aria-label="${m.title[1]}"></video><figcaption>${L([`單元影片 · ${len} · 英語旁白（AI 語音），中英字幕`, `Module video · ${len} · English narration (AI voice), Chinese and English subtitles`])} · <a href="#/videos/${m.id}">${L(['在播放清單連續播放', 'Play in the playlist'])}</a></figcaption></figure>`;
  }

  function modulePage({ c, m }) {
    const mod = IF.mods[m.id];
    let h = crumbs([[`#/${progOf(c)}`, INFO[progOf(c)].h], [`#/${c.id}`, c.title], [null, m.title]]) + `<p class="tag">${mLabel(c, m)}</p><h1>${L(m.title)}</h1>`;
    if (!mod) return h + soon(m, c);
    const q = S.quiz[m.id];
    const start = (mod.lessons.find((l) => !S.done[lk(m.id, l.id)]) || mod.lessons[0]).id;
    h += mod.intro ? B(mod.intro[0], mod.intro[1]) : '';
    h += video(m);
    h += `<h2>${L([unit(c)[1] + '內容', 'In this ' + unit(c)[2]])}</h2><ol class="llist">${mod.lessons.map((l) => `<li><a href="${base(c, m)}/${l.id}"><i class="dot${S.done[lk(m.id, l.id)] ? ' on' : ''}"></i><span>${L(l.title)}</span></a></li>`).join('')}<li><a href="${base(c, m)}/quiz"><i class="dot${q != null ? ' on' : ''}"></i><span>${L(quizName(c))}${q != null ? ` <small>(${q} / ${mod.quiz.length})</small>` : ''}</span></a></li></ol>`;
    h += `<p class="acts"><a class="btn" href="${base(c, m)}/${start}">${L(['開始', 'Start'])} →</a></p>`;
    if (mod.terms && mod.terms.length) h += `<h2>${L([unit(c)[1] + '詞彙', 'Key terms'])}</h2><dl class="gl">${mod.terms.map((t) => term(t)).join('')}</dl>`;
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
    return crumbs([[`#/${progOf(c)}`, INFO[progOf(c)].h], [`#/${c.id}`, c.title], [b, m.title], [null, l.title]]) +
      `<p class="tag">${L([`${mShort(c, m)[0]} · 第 ${i + 1} / ${mod.lessons.length} 課`, `${mShort(c, m)[1]} · Lesson ${i + 1} of ${mod.lessons.length}`])}</p>
      <h1>${L(l.title)}</h1><div class="lesson">${body}</div>
      <div class="lnav"><a class="btn ghost" href="${prev}">← ${L(['上一頁', 'Back'])}</a>
      <button type="button" class="btn ghost mark" data-mark="${key}" aria-pressed="${!!S.done[key]}"><span class="off">${L(['標記為完成', 'Mark complete'])}</span><span class="on">${L(['已完成', 'Completed'])}</span></button>
      <a class="btn" href="${next}" data-adv="${key}">${last ? L(quizName(c)) : L(['下一課', 'Next lesson'])} →</a></div>`;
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
    return crumbs([[`#/${c.id}`, c.title], [b, m.title], [null, quizName(c)]]) +
      `<p class="tag">${mLabel(c, m)}</p><h1>${L([m.title[0] + '：測驗', m.title[1] + ': quiz'])}</h1>` +
      B(`共 ${mod.quiz.length} 題。每題選一個答案，選了會即時看到解釋；全部答完後會記下你的最佳成績。`, `${mod.quiz.length} questions. Pick one answer for each and the explanation appears straight away; your best score is saved when you finish.`) +
      `<ol class="qz">${mod.quiz.map((q, i) => `<li><h3>${L([q[0], q[1]])}</h3><div class="opts">${ord[i].map((j) => `<button type="button" class="opt" data-q="${i}" data-o="${j}">${L(q[2][j])}</button>`).join('')}</div><div class="fb" id="fb${i}" hidden></div></li>`).join('')}</ol>
      <div class="qs"><span id="qs"></span><button type="button" class="btn ghost" id="qzReset">${L(['重新再做', 'Start over'])}</button></div>
      <div class="lnav"><a class="btn ghost" href="${b}">← ${L(isCSC(c) ? ['回到本章', 'Back to chapter'] : ['回到單元', 'Back to module'])}</a>${nx ? `<a class="btn" href="${base(nx.c, nx.m)}">${L(isCSC(c) ? ['下一章', 'Next chapter'] : ['下一個單元', 'Next module'])} →</a>` : ''}</div>`;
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
    const ready = flat().filter(({ c, m }) => progOf(c) === 'if' && m.file).length;
    const l1 = flat().filter(({ c }) => progOf(c) === 'l1');
    const l1Ready = l1.filter(({ m }) => m.file).length;
    const cs = flat().filter(({ c }) => isCSC(c));
    const csReady = cs.filter(({ m }) => m.file).length;
    return crumbs([[null, ['關於本網站', 'About this site']]]) + `<h1>${L(['關於本網站', 'About this site'])}</h1>
      <h2>${L(['這是甚麼', 'What this is'])}</h2>
      ${B('一個非官方的雙語溫習網站，包括三個課程：按 CFA Institute Investment Foundations® 證書公開的課程大綱（5 個課程、23 個單元、118 課）編排的內容、按 CFA® Program 2027 年課程大綱（Level I 有 10 個科目、102 個 learning modules，Level II 有 10 個科目、51 個 learning modules，Level III 有 28 個核心 learning modules，另加三條專修路徑共 22 個）編排的內容，以及按 Canadian Securities Institute（CSI）舊版加拿大證券課程（CSC®）的公開大綱（8 個部分、27 章）編排的內容。所有講解、例子、互動練習和測驗題目都是原創內容，並非 CFA Institute 或 CSI 的教材，與兩者都沒有任何關係。想取得證書、報考 CFA Program 或修讀 CSC，請使用官方課程和教材。', 'An unofficial bilingual study site with three programmes: content organised along the public syllabus of the CFA Institute Investment Foundations® Certificate (5 courses, 23 modules, 118 lessons), along the CFA® Program 2027 curriculum outline (Level I: 10 topics, 102 learning modules; Level II: 10 topics, 51 learning modules; Level III: 28 core learning modules plus 22 in three pathways), and along the public outline of the legacy Canadian Securities Course (CSC®) of the Canadian Securities Institute (CSI) (8 sections, 27 chapters). All explanations, examples, exercises and quiz questions are original; none of it is CFA Institute or CSI material, and the site has no connection with either. To earn the certificate, sit the CFA Program exams or take the CSC, use the official courses and material.')}
      ${B('CFA® 和 Chartered Financial Analyst® 是 CFA Institute 擁有的商標。CSC® 和 Canadian Securities Course 是 Canadian Securities Institute 的商標。', 'CFA® and Chartered Financial Analyst® are trademarks owned by CFA Institute. CSC® and Canadian Securities Course are trademarks of the Canadian Securities Institute.')}
      <p><a href="https://www.cfainstitute.org/programs/investment-foundations-certificate">CFA Institute · Investment Foundations Certificate</a><br><a href="https://www.cfainstitute.org/programs/cfa-program">CFA Institute · CFA Program</a><br><a href="https://www.csi.ca/">Canadian Securities Institute (CSI)</a></p>
      <h2>${L(['CSC 的版本和數字', 'Which CSC, and its figures'])}</h2>
      ${B('CSI 在 2026 年 11 月以新版 Canadian Securities Certificate（CSC1 和 CSC2）取代舊版 Canadian Securities Course；已報讀舊版的學員可以讀到 2027 年 10 月 31 日。本網站按舊版的 27 章大綱編排，因為它的範圍最完整（包括經濟和稅務），亦涵蓋新版 CSC1 的技術內容；CSC 分頁有新版 CSC1 各課的對照表。由 2026 年 1 月 1 日起，在 CIRO 監管的投資交易商註冊已不再需要 CSC。', 'In November 2026 CSI replaced the legacy Canadian Securities Course with the new Canadian Securities Certificate (CSC1 and CSC2); learners already enrolled in the legacy course have until October 31, 2027. This site follows the 27-chapter outline of the legacy course because it is the most complete (it includes economics and taxation) and also covers the technical content of the new CSC1; the CSC tab maps each CSC1 lesson to chapters here. Since January 1, 2026, approval at a CIRO-regulated investment dealer no longer requires the CSC.')}
      ${B('加拿大的規則、稅率和供款上限經常改變。CSC 部分的數字以 2026 年底的公開資料為準，標有「截至 2026 年底」的方框尤其可能過時；應用前請向政府、監管機構或 CSI 的最新資料核實。', 'Canadian rules, tax rates and contribution limits change often. Figures in the CSC part follow public sources as of late 2026, and boxes marked "As of late 2026" are the likeliest to date; check the latest from governments, regulators or CSI before relying on them.')}
      <h2>${L(['怎樣使用', 'How to use it'])}</h2>
      ${list('ul', ['右上角切換「中」「EN」或「中英」對照。', '每課讀完按「下一課」，或按「標記為完成」記錄進度。', '每個單元（CSC 是每一章）最後有測驗，答完會記下最佳成績。', '「模擬考」仿照正式考試出題：Investment Foundations 可選 20、50 或 100 題，CFA Level I 可選 30、90 或 180 題，CFA Level II 和 III 以個案題組出題，可選 20、44 或 88 題，CSC 可選 25、50 或 100 題並選第一試或第二試；可選是否計時，交卷後分析表現。', '進度只儲存在這部電腦的這個瀏覽器內；清除瀏覽器資料會一併清除進度。'], ['Switch between 中, EN and 中英 (side by side) at the top right.', 'Press "Next lesson" when you finish a lesson, or "Mark complete" to record progress.', 'Each module (each chapter in the CSC) ends with a quiz, and your best score is saved.', 'The mock exam follows the real format: 20, 50 or 100 questions for Investment Foundations, 30, 90 or 180 for CFA Level I, 20, 44 or 88 in case-based item sets for CFA Levels II and III, and 25, 50 or 100 for the CSC, with a choice of Exam 1 or Exam 2; timed or not, with a breakdown of your results.', 'Progress is stored only in this browser on this computer; clearing browser data clears it too.'])}
      <h2>${L(['例子和數字', 'Examples and figures'])}</h2>
      ${B('所有例子和數字都是教學用的示例，並非投資、稅務或法律建議。涉及真實事件的例子以公開報道為基礎，細節日後可能有更新。', 'All examples and figures are for teaching only and are not investment, tax or legal advice. Examples about real events are based on public reporting, and details may have changed since.')}
      <h2>${L(['進度', 'Status'])}</h2>
      ${ready >= 23 ? B('Investment Foundations：全部 5 個課程、23 個單元、118 課已經完成，另有延伸專題「TRS 由淺入深」。', 'Investment Foundations: all 5 courses, 23 modules and 118 lessons are written, plus the extra topic on total return swaps.') : B(`Investment Foundations：現已完成 ${ready} / 23 個單元。`, `Investment Foundations: ${ready} of 23 modules are written so far.`)}
      ${l1Ready >= l1.length ? B(`CFA Level I：全部 ${l1.length} 個 learning modules 已經完成。`, `CFA Level I: all ${l1.length} learning modules are written.`) : B(`CFA Level I：現已完成 ${l1Ready} / ${l1.length} 個 learning modules，其餘會按官方次序陸續加入。`, `CFA Level I: ${l1Ready} of ${l1.length} learning modules are written so far; the rest will follow in the official order.`)}
      ${levels().filter((p) => p !== 'l1').map((p) => { const all = flat().filter(({ c }) => progOf(c) === p); const k = all.filter(({ m }) => m.file).length; const nm = PROGS.find((x) => x.id === p).name[0]; return k >= all.length ? B(`${nm}：全部 ${all.length} 個 learning modules 已經完成。`, `${nm}: all ${all.length} learning modules are written.`) : B(`${nm}：現已完成 ${k} / ${all.length} 個 learning modules，其餘會陸續加入。`, `${nm}: ${k} of ${all.length} learning modules are written so far; the rest will follow.`); }).join('')}
      ${csReady >= cs.length ? B(`CSC：全部 ${cs.length} 章已經完成。`, `CSC: all ${cs.length} chapters are written.`) : B(`CSC：現已完成 ${csReady} / ${cs.length} 章，其餘會按章節次序陸續加入。`, `CSC: ${csReady} of ${cs.length} chapters are written so far; the rest will follow in order.`)}`;
  }

  /* ---------- sidebar ---------- */
  let cur = [];
  // Tabs: highlighted on the pages of their programme, not on shared pages (home, glossary, about)
  function renderTabs(P) {
    const [a] = cur;
    const own = !a ? '' : (a === 'exam' && cur[1] ? tabOf(P).id : courseById(a) || PROGS.some((p) => p.id === a) ? tabOf(P).id : a);
    const on = (id) => (own === id ? ' aria-current="true"' : '');
    $('#tabs').innerHTML = `<a class="th" href="#/"${a ? '' : ' aria-current="true"'} title="${T(['首頁', 'Home'])}"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M12 3 2.5 11.2l1.300 1.500L5 11.700V20a1 1 0 0 0 1 1h4.500v-6h3v6H18a1 1 0 0 0 1-1v-8.300l1.200 1 1.300-1.500z"/></svg><span class="vh">${L(['首頁', 'Home'])}</span></a>` +
      TABS.map((t) => `<a href="#/${tabProg(t)}"${on(t.id)}><span class="tl">${L(t.name)}</span><span class="ts" aria-hidden="true">${t.short}</span></a>`).join('') +
      `<a class="tx" href="#/videos"${on('videos')}>${L(['影片', 'Videos'])}</a><a class="tx" href="#/exam"${on('exam')}>${L(['模擬考', 'Mock exam'])}</a><a class="tx" href="#/glossary"${on('glossary')}>${L(['詞彙表', 'Glossary'])}</a>`;
    tag($('#tabs'));
  }
  function renderSide() {
    const [cid, mn, ln] = cur;
    const P = coursesOf(S.prog).length ? S.prog : 'if';
    let h = `${tabOf(P).id === 'cfa' ? levelSeg(P) : ''}<p class="sh"><a href="#/${P}">${L(INFO[P].h)}</a></p>`;
    renderTabs(P);
    h += coursesOf(P).map((c) => {
      const [d, n] = courseCount(c);
      const open = c.id === cid;
      let s = `<div class="cs${open ? ' open' : ''}"><a class="ch" href="#/${c.id}"${open && !mn ? ' aria-current="page"' : ''}><span class="cn${isCFA(c) ? ' code' : ''}">${isCFA(c) ? c.code : c.n}</span><span>${L(c.title)}</span><small>${n ? `${d}/${n}` : ''}</small></a>`;
      if (open) {
        s += `<ul class="ms">${c.modules.map((m) => {
          const here = mn === 'm' + m.n;
          const mod = IF.mods[m.id];
          let li = `<li><a href="${base(c, m)}"${here && !ln ? ' aria-current="page"' : ''}><span class="mn">${mBadge(c, m)}</span><span>${L(m.title)}${m.file ? '' : ` <small class="soon">${L(['（即將推出）', '(coming soon)'])}</small>`}</span></a>`;
          if (here && mod) {
            li += `<ul class="ls">${mod.lessons.map((l) => `<li><a href="${base(c, m)}/${l.id}"${ln === l.id ? ' aria-current="page"' : ''}><i class="dot${S.done[lk(m.id, l.id)] ? ' on' : ''}"></i><span>${L(l.title)}</span></a></li>`).join('')}<li><a href="${base(c, m)}/quiz"${ln === 'quiz' ? ' aria-current="page"' : ''}><i class="dot${S.quiz[m.id] != null ? ' on' : ''}"></i><span>${L(quizName(c))}</span></a></li></ul>`;
          }
          return li + '</li>';
        }).join('')}</ul>`;
      }
      return s + '</div>';
    }).join('');
    h += `<div class="sx"><a href="#/videos"${cid === 'videos' ? ' aria-current="page"' : ''}>${L(['影片播放清單', 'Video playlist'])}</a><a href="#/exam"${cid === 'exam' ? ' aria-current="page"' : ''}>${L(['模擬考', 'Mock exam'])}</a><a href="#/glossary">${L(['詞彙表', 'Glossary'])}</a><a href="extras/trs.html">${L(['延伸專題：TRS', 'Extra: TRS deep dive'])}</a><a href="#/about">${L(['關於本網站', 'About this site'])}</a></div>`;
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
  let ticket = 0;
  async function route() {
    const parts = (location.hash || '#/').replace(/^#\/?/, '').split('/').filter(Boolean);
    // load what the page needs: one programme for its pages, everything for the shared ones
    const c0 = courseById(parts[0]);
    const mine = ++ticket;
    if (c0) await loadProg(progOf(c0));
    else if (['exam', 'glossary'].includes(parts[0])) await loadAll();
    if (mine !== ticket) return; // the reader has moved on
    if (c0) S.prog = progOf(c0);
    else if (parts[0] === 'cfa') { location.replace('#/' + tabProg(TABS[1])); return; }
    else if (coursesOf(parts[0]).length) { S.prog = parts[0]; save(); }
    else if (parts[0] === 'exam' && coursesOf(parts[1]).length) { S.prog = parts[1]; save(); if (IF.examProg) IF.examProg(parts[1]); location.replace('#/exam'); return; }
    cur = parts;
    W = [];
    QS = null;
    langCbs = [];
    let html;
    let after = null;
    let page = 'other';
    if (!parts.length) { html = home(); page = 'home'; }
    else if (parts[0] === 'exam' && IF.examPage) { const r = IF.examPage(parts); html = r.html; after = r.after; page = 'exam'; }
    else if (parts[0] === 'videos' && IF.videosPage) { const r = IF.videosPage(parts); html = r.html; after = r.after; page = 'videos'; }
    else if (parts[0] === 'glossary') html = glossaryPage();
    else if (parts[0] === 'about') html = aboutPage();
    else if (parts.length === 1 && coursesOf(parts[0]).length) { html = progPage(parts[0]); page = 'prog'; }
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
    document.body.dataset.page = page;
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
    if (parts[0] && courseById(parts[0])) { S.last = location.hash; S.lasts[S.prog] = location.hash; save(); }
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

  /* helpers for assets/exam.js and assets/videos.js */
  IF.app = { COURSES, PROGS, progOf, coursesOf, block, cLabel, mLabel, flat, base, bar, crumbs, list, notFound, courseById, route, loadAll: () => loadAll() };

  /* ---------- start ---------- */
  // Module files and exam banks are loaded per programme, the first time a page needs them.
  const script = (f) => new Promise((res) => {
    const s = document.createElement('script');
    s.src = f;
    s.onload = res;
    s.onerror = res;
    document.head.appendChild(s);
  });
  const loads = {};
  const bankProg = (f) => { const x = f.split('/').pop(); return PROGS.map((p) => p.id).find((p) => p !== 'if' && x.startsWith(p + '-')) || 'if'; };
  function loadProg(p) {
    if (!loads[p]) {
      const files = coursesOf(p).flatMap((c) => c.modules.map((m) => m.file)).filter(Boolean).concat((IF.examFiles || []).filter((f) => bankProg(f) === p));
      loads[p] = Promise.all(files.map(script));
    }
    return loads[p];
  }
  const loadAll = () => Promise.all(PROGS.map((p) => loadProg(p.id)));

  setLang(S.lang);
  window.addEventListener('hashchange', route);
  route();
})();
