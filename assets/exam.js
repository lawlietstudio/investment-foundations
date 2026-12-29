/*
  投資基礎學堂 — mock exam (模擬考).
  Loaded before app.js. It registers the exam-only question banks (content/exam/cX.js, which call
  IF.addExam) and the pages app.js's router shows for #/exam, #/exam/run and #/exam/r/<id>.
  Helpers from app.js (IF.app, IF.h) are used only at run time, after app.js has started.
  Saved in this browser only: the exam in progress under 'if-exam-cur-v1'; results, settings and
  how often each question has been seen under 'if-exam-v1'.
*/
(function () {
  'use strict';

  const IF = (window.IF = window.IF || {});
  IF.exam = IF.exam || {};
  IF.addExam = (mid, qs) => { IF.exam[mid] = qs; };
  // CFA Levels II and III ask questions in item sets: a case, then four questions on it.
  // IF.addCase(module, { title, v: [lesson blocks], qs: [questions] }) stores the case and adds its
  // questions to the module's exam bank, each with the case id as a seventh element.
  IF.cases = IF.cases || {};
  IF.addCase = (mid, cs) => {
    const bank = (IF.exam[mid] = IF.exam[mid] || []);
    const id = `${mid}.c${Object.keys(IF.cases).filter((k) => k.startsWith(mid + '.c')).length}`;
    IF.cases[id] = { id, mid, title: cs.title, v: cs.v, ids: cs.qs.map((q, i) => `${mid}.x${bank.length + i}`) };
    cs.qs.forEach((q) => bank.push(q.concat(id)));
  };
  IF.examFiles = ['content/exam/c1.js', 'content/exam/c2.js', 'content/exam/c3.js', 'content/exam/c4.js', 'content/exam/c5.js', 'content/exam/l1-qm.js', 'content/exam/l1-ec.js', 'content/exam/l1-cf.js', 'content/exam/l1-fsa.js', 'content/exam/l1-eq.js', 'content/exam/l1-fi.js', 'content/exam/l1-dr.js', 'content/exam/l1-ai.js', 'content/exam/l1-pc.js', 'content/exam/l1-et.js', 'content/exam/l2-qm.js', 'content/exam/l2-ec.js', 'content/exam/l2-fsa.js', 'content/exam/l2-cf.js', 'content/exam/l2-eq.js', 'content/exam/l2-fi.js', 'content/exam/l2-dr.js', 'content/exam/l2-ai.js', 'content/exam/l2-pc.js', 'content/exam/l2-et.js', 'content/exam/l3-aa.js', 'content/exam/l3-pc.js', 'content/exam/l3-pm.js', 'content/exam/l3-dr.js', 'content/exam/l3-et.js', 'content/exam/l3-xp.js', 'content/exam/l3-xm.js', 'content/exam/l3-xw.js', 'content/exam/csc-1.js', 'content/exam/csc-2.js', 'content/exam/csc-3.js', 'content/exam/csc-4.js'];

  const KEY = 'if-exam-v1';
  const CUR = 'if-exam-cur-v1';
  const TARGET = 70;   // this site's reference mark where none is published (CFA Institute publishes none)
  const KEEP = 20;     // results kept
  const ABC = 'ABCD';
  // Per programme: exam sizes, seconds a question when timed, and a published pass mark if any
  // (Investment Foundations: 2 h 20 min for 100; CFA Level I: 135 min for each 90-question session;
  // CFA Levels II and III: 22 sets in two sessions of 132 min, so 88 questions in 264 min, drawn set by set;
  // CSC: 2 h for each 100-question exam, 60% to pass).
  const PRESET = {
    if: { sizes: [20, 50, 100], full: 100, secs: 84 },
    l1: { sizes: [30, 90, 180], full: 180, secs: 90 },
    l2: { sizes: [20, 44, 88], full: 88, secs: 180, sets: 4 },
    l3: { sizes: [20, 44, 88], full: 88, secs: 180, sets: 4 },
    csc: { sizes: [25, 50, 100], full: 100, secs: 72, pass: 60 }
  };
  const SHORT = { if: 'IF', l1: 'CFA L1', l2: 'CFA L2', l3: 'CFA L3', csc: 'CSC' };
  const targetOf = (p) => (PRESET[p] && PRESET[p].pass) || TARGET;
  const progName = (p) => (IF.app.PROGS.find((x) => x.id === p) || IF.app.PROGS[0]).name;

  /* ---------- storage ---------- */
  const read = (k) => { try { const v = JSON.parse(localStorage.getItem(k) || 'null'); return v && typeof v === 'object' ? v : null; } catch (err) { return null; } };
  const write = (k, v) => { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, JSON.stringify(v)); } catch (err) { /* storage blocked or full */ } };
  const sized = (a, n) => Array.isArray(a) && a.length === n;
  const okResult = (r) => r && typeof r.id === 'string' && Array.isArray(r.ids) && sized(r.ans, r.ids.length) && sized(r.ord, r.ids.length);
  function db() {
    const d = read(KEY) || {};
    return {
      hist: Array.isArray(d.hist) ? d.hist.filter(okResult) : [],
      seen: d.seen && typeof d.seen === 'object' ? d.seen : {},
      cfg: d.cfg && typeof d.cfg === 'object' ? d.cfg : {}
    };
  }
  const saveDb = (d) => write(KEY, { hist: d.hist, seen: d.seen, cfg: d.cfg });
  function getCur() {
    const a = read(CUR);
    if (!a || !Array.isArray(a.ids) || !a.ids.length || typeof a.start !== 'number') return null;
    const n = a.ids.length;
    if (!sized(a.ans, n) || !sized(a.ord, n) || !sized(a.flag, n)) return null;
    a.i = Math.min(Math.max(0, a.i | 0), n - 1);
    return a;
  }
  const saveCur = (a) => write(CUR, a);

  /* ---------- question bank ---------- */
  // Ids: <module>.q<n> for module-quiz questions, <module>.x<n> for exam-only ones.
  function pool(scope) {
    const out = [];
    IF.app.flat().forEach(({ c, m }) => {
      if (scope && !scope.includes(c.id)) return;
      const mod = IF.mods[m.id];
      if (mod && mod.quiz) mod.quiz.forEach((q, i) => out.push({ id: `${m.id}.q${i}`, mid: m.id, c, m, q }));
      (IF.exam[m.id] || []).forEach((q, i) => out.push({ id: `${m.id}.x${i}`, mid: m.id, c, m, q }));
    });
    return out;
  }
  let INDEX = null;
  function byId(id) {
    if (!INDEX) { INDEX = {}; pool().forEach((x) => { INDEX[x.id] = x; }); }
    return INDEX[id] || null;
  }
  const correct = (id, ans) => { const x = byId(id); return !!x && ans === x.q[3]; };

  const shuffle = (arr) => {
    const a = arr.slice();
    for (let k = a.length - 1; k > 0; k--) { const j = Math.floor(Math.random() * (k + 1)); [a[k], a[j]] = [a[j], a[k]]; }
    return a;
  };

  // Split n among items in proportion to their weights, never above an item's capacity.
  function quotas(items, n) {
    const q = {};
    items.forEach((x) => { q[x.key] = 0; });
    let left = Math.min(n, items.reduce((s, x) => s + x.cap, 0));
    while (left > 0) {
      const open = items.filter((x) => q[x.key] < x.cap);
      const W = open.reduce((s, x) => s + x.w, 0);
      if (!open.length || !W) break;
      const parts = open.map((x) => { const v = (left * x.w) / W; return { x, v, f: v - Math.floor(v) }; });
      let given = 0;
      parts.forEach((p) => { const add = Math.min(Math.floor(p.v), p.x.cap - q[p.x.key]); q[p.x.key] += add; given += add; });
      parts.forEach((p) => { p.r = Math.random(); });  // equal remainders: a random one gets the extra question
      parts.sort((a, b) => b.f - a.f || a.r - b.r);
      for (const p of parts) { if (given >= left) break; if (q[p.x.key] < p.x.cap) { q[p.x.key] += 1; given += 1; } }
      if (!given) break;
      left -= given;
    }
    return q;
  }

  // n questions from the chosen courses, spread by each module's share of the lessons,
  // taking the questions seen least often first; among those seen equally often, exam-only
  // questions come before module-quiz ones, which the reader may already know from the lessons.
  function draw(n, scope) {
    const seen = db().seen;
    const groups = {};
    pool(scope).forEach((x) => { (groups[x.mid] = groups[x.mid] || []).push(x); });
    const mods = IF.app.flat().filter(({ m }) => groups[m.id]);
    // within a topic or section: by the module's share of the exam weight if it has one, else by lessons
    const byLessons = (list, k) => quotas(list.map((x) => ({ key: x.m.id, w: x.m.w || x.m.lessons || 1, cap: groups[x.m.id].length })), k);
    const wOf = (c) => (Array.isArray(c.weight) ? (c.weight[0] + c.weight[1]) / 2 : c.weight || 1);
    // Investment Foundations: by lessons. CFA Level I and the CSC: first split among topics (sections) by
    // exam weight, so their totals follow the weights, then within each by chapter weight or lessons.
    let want = {};
    if (mods.some(({ c }) => c.weight)) {
      const topics = {};
      mods.forEach((x) => { (topics[x.c.id] = topics[x.c.id] || { c: x.c, ms: [] }).ms.push(x); });
      const list = Object.values(topics);
      const tq = quotas(list.map((t) => ({ key: t.c.id, w: wOf(t.c), cap: t.ms.reduce((sum, x) => sum + groups[x.m.id].length, 0) })), n);
      list.forEach((t) => Object.assign(want, byLessons(t.ms, tq[t.c.id])));
    } else {
      want = byLessons(mods, n);
    }
    let ids = [];
    mods.forEach(({ m }) => {
      const g = groups[m.id].map((x) => ({ id: x.id, s: (seen[x.id] || 0) + (x.id.includes('.q') ? 0.5 : 0) + Math.random() * 0.45 }));
      g.sort((a, b) => a.s - b.s);
      ids = ids.concat(g.slice(0, want[m.id]).map((y) => y.id));
    });
    return shuffle(ids);
  }

  // Levels II and III: whole item sets, split among topics by exam weight, least-seen sets first.
  function drawSets(n, scope, size) {
    const seen = db().seen;
    const by = {};
    IF.app.flat().forEach(({ c, m }) => {
      if (!scope.includes(c.id)) return;
      Object.values(IF.cases).filter((x) => x.mid === m.id).forEach((x) => { (by[c.id] = by[c.id] || { c, sets: [] }).sets.push(x); });
    });
    const list = Object.values(by);
    const want = quotas(list.map((t) => ({ key: t.c.id, w: (t.c.weight[0] + t.c.weight[1]) / 2, cap: t.sets.length })), Math.round(n / size));
    const out = [];
    list.forEach((t) => t.sets.map((x) => ({ x, s: (seen[x.ids[0]] || 0) + Math.random() * 0.9 })).sort((a, b) => a.s - b.s).slice(0, want[t.c.id]).forEach((y) => out.push(y.x)));
    return shuffle(out).flatMap((x) => x.ids);
  }
  const setPool = (scope) => pool(scope).filter((x) => x.q[6]);
  // the case above a question, with where its questions sit in this exam
  function caseHtml(ids, k) {
    const x = byId(ids[k]);
    const cs = x && x.q[6] && IF.cases[x.q[6]];
    if (!cs) return '';
    const at = ids.map((id, i) => (cs.ids.includes(id) ? i + 1 : 0)).filter(Boolean);
    const run = at.every((v, i) => !i || v === at[i - 1] + 1) && at.length > 1;
    const { L } = IF.h;
    return `<div class="xcase"><p class="tag">${L(['個案', 'Case'])}${run ? ' · ' + L([`第 ${at[0]}–${at[at.length - 1]} 題`, `questions ${at[0]}–${at[at.length - 1]}`]) : ''}</p><h3>${L(cs.title)}</h3>${cs.v.map(IF.app.block).join('')}</div>`;
  }

  // Where each right answer sits: spread evenly over the k positions (A, B, C and, for the CSC, D),
  // never three times running.
  function positions(n, k) {
    const idx = [...Array(k || 3).keys()];
    let out = [];
    for (let t = 0; t < 60; t++) {  // a rare dead end near the end forces a run: start again
      const lab = shuffle(idx);
      const left = idx.map((j) => Math.floor(n / idx.length) + (j < n % idx.length ? 1 : 0));
      let stuck = false;
      out = [];
      for (let i = 0; i < n; i++) {
        const run = i > 1 && out[i - 1] === out[i - 2] ? out[i - 1] : -1;
        let w = lab.map((p, j) => (left[j] > 0 && p !== run ? left[j] : 0));
        if (!w.some(Boolean)) { w = left.slice(); stuck = true; }
        let r = Math.random() * w.reduce((s, x) => s + x, 0);
        let j = 0;
        while (j < idx.length - 1 && r >= w[j]) { r -= w[j]; j++; }
        out.push(lab[j]);
        left[j] -= 1;
      }
      if (!stuck) break;
    }
    return out;
  }
  function orders(ids) {
    const pos = positions(ids.length, Math.max(3, ...ids.map((id) => byId(id).q[2].length)));
    return ids.map((id, i) => {
      const q = byId(id).q;
      const rest = shuffle([...q[2].keys()].filter((j) => j !== q[3]));
      rest.splice(Math.min(pos[i], rest.length), 0, q[3]);
      return rest;
    });
  }

  // from a programme page: open the setup page on that programme
  IF.examProg = (p) => { if (PRESET[p]) saveSettings(settings(p)); };

  /* ---------- attempts ---------- */
  const deadline = (a) => a.start + a.limit * 1000;
  const expired = (a) => !!a.timed && Date.now() >= deadline(a);
  function begin(ids, opt) {
    const now = Date.now();
    const prog = opt.prog || 'if';
    saveCur({ v: 1, id: String(now), prog, kind: opt.kind, scope: opt.scope, timed: !!opt.timed, limit: opt.timed ? ids.length * PRESET[prog].secs : 0, start: now, ids, ord: orders(ids), ans: ids.map(() => -1), flag: ids.map(() => 0), i: 0 });
    location.hash = '#/exam/run';
  }
  function finish(a, timeout) {
    const d = db();
    const end = timeout ? deadline(a) : Date.now();
    const r = {
      id: a.id, prog: a.prog || 'if', kind: a.kind, scope: a.scope, date: end, n: a.ids.length,
      ok: a.ids.filter((id, k) => correct(id, a.ans[k])).length,
      secs: Math.max(0, Math.round((end - a.start) / 1000)), timed: !!a.timed, limit: a.limit, timeout: !!timeout,
      ids: a.ids, ord: a.ord, ans: a.ans, flag: a.flag
    };
    if (r.timed) r.secs = Math.min(r.secs, r.limit);
    d.hist = [r].concat(d.hist.filter((x) => x.id !== r.id)).slice(0, KEEP);
    a.ids.forEach((id) => { d.seen[id] = (d.seen[id] || 0) + 1; });
    saveDb(d);
    write(CUR, null);
    return r;
  }
  // Settings are kept per programme: { prog, if: { n, scope, timed }, l1: { ... }, l2: { ... }, csc: { ... } }.
  // An older flat { n, scope, timed } is read as the Investment Foundations settings.
  function settings(want) {
    const c = db().cfg;
    const prog = want || (PRESET[c.prog] && IF.app.PROGS.some((p) => p.id === c.prog) ? c.prog : 'if');
    const raw = c[prog] && typeof c[prog] === 'object' ? c[prog] : prog === 'if' && c.n ? c : {};
    const P = PRESET[prog];
    const all = IF.app.coursesOf(prog).map((x) => x.id);
    const scope = Array.isArray(raw.scope) ? all.filter((id) => raw.scope.includes(id)) : [];
    // the CSC starts on Exam 1 (sections 1–4), Level III on the core and one pathway, the others on everything
    const first = prog === 'csc' ? IF.app.coursesOf('csc').filter((x) => x.vol === 1).map((x) => x.id) : prog === 'l3' ? IF.app.coursesOf('l3').filter((x) => !x.path || x.id === 'l3xp').map((x) => x.id) : all;
    return { prog, n: P.sizes.includes(raw.n) ? raw.n : P.full, scope: scope.length ? scope : first, timed: raw.timed !== false };
  }
  function saveSettings(s) {
    const d = db();
    const c = d.cfg || {};
    const out = { prog: s.prog, if: c.if || (c.n ? { n: c.n, scope: c.scope, timed: c.timed } : undefined) };
    Object.keys(PRESET).forEach((p) => { if (p !== 'if' && c[p]) out[p] = c[p]; });
    out[s.prog] = { n: s.n, scope: s.scope, timed: s.timed };
    d.cfg = out;
    saveDb(d);
  }
  const isCFA = (p) => /^l[123]$/.test(p);
  // how Levels II and III are examined
  const LV = {
    l2: ['CFA Level II 有 22 組題目，每組先閱讀一個個案，再答 4 條選擇題，合共 88 題；分兩節，每節 132 分鐘，每題三個選項，答錯不扣分。',
      'CFA Level II has 22 item sets, each a case followed by 4 multiple-choice questions, 88 in all, in two sessions of 132 minutes, with three options a question and no penalty for wrong answers.'],
    l3: ['CFA Level III 分兩節，每節 132 分鐘，有 11 組個案選擇題和 11 組書寫題。這裏的模擬考只有選擇題組，題數和時間按全卷計算；書寫題可以在每個 LM 的最後一課練習，並有參考答案。範圍請選全部核心科目，再加一條專修路徑。',
      'CFA Level III has two sessions of 132 minutes, with 11 multiple-choice item sets and 11 constructed-response sets. The mock exam here uses multiple-choice sets only, at the length and timing of the whole exam; practise written answers in the last lesson of each LM, which has model answers. Choose every core topic plus one pathway.']
  };
  const hasContent = (c) => c.modules.some((m) => IF.mods[m.id]);

  /* ---------- formatting ---------- */
  const two = (x) => String(x).padStart(2, '0');
  const clock = (s) => {
    s = Math.max(0, Math.round(s));
    const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60);
    return (h ? `${h}:${two(m)}` : `${m}`) + ':' + two(s % 60);
  };
  function dur(s) {
    const h = Math.floor(s / 3600), m = Math.round((s % 3600) / 60);
    const z = [h ? `${h} 小時` : '', m ? `${m} 分鐘` : ''].filter(Boolean).join(' ');
    const e = [h ? `${h} h` : '', m ? `${m} min` : ''].filter(Boolean).join(' ');
    return IF.h.L([z || '0 分鐘', e || '0 min']);
  }
  const when = (ms) => { const d = new Date(ms); return `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())} ${two(d.getHours())}:${two(d.getMinutes())}`; };
  const pct = (ok, n) => (n ? Math.round((ok / n) * 100) : 0);
  const kindLabel = (k) => ({ retry: ['重考', 'retake'], weak: ['弱項練習', 'weak areas'] }[k] || null);

  // Buttons that throw work away ask for a second click.
  function armed(b, z, e) {
    if (b.dataset.armed === '1') return true;
    const was = b.innerHTML;
    b.dataset.armed = '1';
    b.innerHTML = IF.h.L([z, e]);
    IF.h.tag(b);
    setTimeout(() => { if (b.isConnected && b.dataset.armed === '1') { b.dataset.armed = ''; b.innerHTML = was; } }, 5000);
    return false;
  }

  /* ---------- page: setup, resume and history ---------- */
  function homePage() {
    const { L, B } = IF.h;
    const A = IF.app;
    let note = '';
    let a = getCur();
    if (a && expired(a)) {
      const r = finish(a, true);
      a = null;
      note = `<aside class="box warn"><b class="bl">${L(['時間已到', 'Time is up'])}</b>${B(`上一份模擬考的時間已經用完，系統已自動交卷。<a href="#/exam/r/${r.id}">查看成績</a>`, `Your last mock exam ran out of time and was submitted automatically. <a href="#/exam/r/${r.id}">See the result</a>`)}</aside>`;
    }
    const d = db();
    const s = settings();
    const P2 = PRESET[s.prog];
    const cfa = isCFA(s.prog);
    const all = pool(A.coursesOf(s.prog).map((c) => c.id));
    const nQuiz = all.filter((x) => x.id.indexOf('.q') > 0).length;
    const seenN = all.filter((x) => d.seen[x.id]).length;
    const progs = A.PROGS.map((p) => `<button type="button" data-x="prog" data-v="${p.id}" aria-pressed="${s.prog === p.id}">${L(p.name)}</button>`).join('');
    let h = A.crumbs([[null, ['模擬考', 'Mock exam']]]) + `<h1>${L(['模擬考', 'Mock exam'])}</h1>` + note;
    h += `<div class="seg xprog" role="group" aria-label="課程 Programme">${progs}</div>`;
    if (s.prog === 'l1') {
      const topics = A.coursesOf('l1');
      const ready = topics.filter(hasContent).length;
      h += all.length
        ? B(`按正式考試的形式練習：CFA Level I 有 180 條選擇題，分兩節，每節 90 題、約 135 分鐘；每題三個選項，答錯不扣分。這裏的題目全部原創，並非官方試題，按 2027 年各科目的考試比重抽題，並優先抽出你未做過的題目，其中模擬考專用的題目會先於各 LM 的測驗題出現。題庫共 ${all.length} 題（LM 測驗 ${nQuiz} 題，加上模擬考專用的 ${all.length - nQuiz} 題）${ready < topics.length ? `，只來自已完成的科目（${ready} / ${topics.length}）；其他科目完成後會自動加入` : ''}。你已做過其中 ${seenN} 題。`,
          `Practise in the format of the exam: CFA Level I has 180 multiple-choice questions in two sessions of 90, about 135 minutes each, with three options a question and no penalty for wrong answers. Every question here is original, not an official one, drawn by each topic's 2027 exam weight, with questions you haven't seen first and those written for the mock exam ahead of the LM quiz questions. The bank holds ${all.length} questions (${nQuiz} from the LM quizzes plus ${all.length - nQuiz} written for the mock exam)${ready < topics.length ? `, only from the topics written so far (${ready} of ${topics.length}); others join as they are finished` : ''}. You have seen ${seenN} of them.`)
        : B('CFA Level I 的內容正在撰寫中；第一個科目完成後，就可以在這裏做 Level I 模擬考。', 'CFA Level I is being written; once the first topic is finished, you can take a Level I mock exam here.');
    } else if (P2.sets) {
      const topics = A.coursesOf(s.prog);
      const ready = topics.filter(hasContent).length;
      const nSet = all.filter((x) => x.q[6]).length / P2.sets;
      h += B(`按正式考試的形式練習：${LV[s.prog][0]}這裏的個案和題目全部原創，並非官方試題，按 2027 年各科目的考試比重抽出整組題目，並優先抽出你未做過的個案。現有 ${nSet} 個個案、${nSet * P2.sets} 題${ready < topics.length ? `，來自已完成的科目（${ready} / ${topics.length}）；其他科目完成後會自動加入` : ''}。`,
        `Practise in the format of the exam: ${LV[s.prog][1]} Every case and question here is original, not an official one. Whole sets are drawn by each topic's 2027 exam weight, with cases you haven't seen first. There are ${nSet} cases with ${nSet * P2.sets} questions${ready < topics.length ? `, from the topics written so far (${ready} of ${topics.length}); others join as they are finished` : ''}.`);
    } else if (s.prog === 'csc') {
      h += all.length
        ? B(`按舊版 CSC 考試的形式練習：兩個考試各有 100 條選擇題、2 小時，每題四個選項，60% 合格；第一試考第 1–12 章（第 1–4 部分），第二試考第 13–27 章（第 5–8 部分）。這裏的題目全部原創，並非官方試題，按 CSI 公佈的各主題比重抽題，並優先抽出你未做過的題目，其中模擬考專用的題目會先於各章的測驗題出現。題庫共 ${all.length} 題（各章測驗 ${nQuiz} 題，加上模擬考專用的 ${all.length - nQuiz} 題）；你已做過其中 ${seenN} 題。`,
          `Practise in the format of the legacy CSC exams: two exams of 100 multiple-choice questions, 2 hours each, four options a question and 60% to pass; Exam 1 covers chapters 1–12 (sections 1–4) and Exam 2 chapters 13–27 (sections 5–8). Every question here is original, not an official one, drawn by the topic weights CSI published, with questions you haven't seen first and those written for the mock exam ahead of the chapter quiz questions. The bank holds ${all.length} questions (${nQuiz} from the chapter quizzes plus ${all.length - nQuiz} written for the mock exam); you have seen ${seenN} of them.`)
        : B('CSC 的內容正在撰寫中；第一章完成後，就可以在這裏做 CSC 模擬考。', 'The CSC is being written; once the first chapter is finished, you can take a CSC mock exam here.');
    } else {
      h += B(`按正式評估的形式練習：CFA Institute 列明，Investment Foundations 證書最後要通過一個有 100 條選擇題的網上評估，可以考兩次。這裏的題目全部原創，並非官方試題。題庫共 ${all.length} 題（各單元測驗 ${nQuiz} 題，加上模擬考專用的 ${all.length - nQuiz} 題），按各課程的課數比例抽題，並優先抽出你未做過的題目；你已做過其中 ${seenN} 題。`,
        `Practise in the format of the final assessment: CFA Institute says the Investment Foundations Certificate ends with an online assessment of 100 multiple-choice questions, with two attempts allowed. Every question here is original, not an official one. The bank holds ${all.length} questions (${nQuiz} from the module quizzes plus ${all.length - nQuiz} written for the mock exam), drawn in proportion to each course's lessons, with questions you haven't seen first; you have seen ${seenN} of them.`);
    }
    if (a) h += resumeHtml(a);
    h += `<section class="xcard" id="xsetup">${setupHtml(!!a)}</section>`;
    h += historyHtml(d);
    h += `<h2>${L(['作答須知', 'How it works'])}</h2>` + A.list('ul', [
      `作答期間不會顯示答案；交卷後才會看到得分、每題的解釋，以及${s.prog === 'csc' ? '各部分和各章' : cfa ? '各科目和各 LM' : '各課程和單元'}的表現。`,
      '沒有把握的題目可以先「標記」，之後在「題目一覽」跳回去。',
      s.prog === 'csc' ? '鍵盤：1–4（或 A–D）選答案，← → 轉題，F 標記。' : '鍵盤：1、2、3（或 A、B、C）選答案，← → 轉題，F 標記。',
      '進度會自動儲存在這個瀏覽器，離開後可以回來繼續；計時的話，時鐘不會暫停，時間到會自動交卷。',
      s.prog === 'csc'
        ? `計時模式按每題 ${PRESET.csc.secs} 秒計算，100 題即 2 小時，與舊版正式考試相同（正式考試只考一試的範圍）。60% 是 CSI 公佈的合格分數；這裏的題目並非官方試題，成績只供參考。`
        : P2.sets
        ? `計時模式按每題 3 分鐘計算（包括閱讀個案）：一節 44 題是 132 分鐘，88 題是 264 分鐘；這裏不設節間休息。CFA Institute 沒有公佈合格分數，本網站以 ${TARGET}% 作參考目標。`
        : s.prog === 'l1'
        ? `計時模式按每題 ${PRESET.l1.secs} 秒計算：90 題一節是 135 分鐘，180 題是 270 分鐘（正式考試分兩節，中間有休息；這裏不設休息）。CFA Institute 沒有公佈合格分數，本網站以 ${TARGET}% 作參考目標。`
        : `計時模式按每題約 ${PRESET.if.secs} 秒計算，100 題即 2 小時 20 分鐘。CFA Institute 學生版的報名頁在評估介紹旁列出這個時間，但沒有註明是否就是考試時限；官方亦沒有公佈合格分數，本網站以 ${TARGET}% 作參考目標。`
    ], [
      `No answers are shown during the exam; after you submit you see your score, an explanation for every question and how you did by ${s.prog === 'csc' ? 'section and chapter' : cfa ? 'topic and LM' : 'course and module'}.`,
      'Flag questions you are unsure of and jump back to them from "All questions".',
      s.prog === 'csc' ? 'Keyboard: 1–4 (or A–D) to answer, ← → to move, F to flag.' : 'Keyboard: 1, 2, 3 (or A, B, C) to answer, ← → to move, F to flag.',
      'Progress is saved in this browser, so you can leave and come back; when timed, the clock keeps running and the exam is submitted when time runs out.',
      s.prog === 'csc'
        ? `Timed mode allows ${PRESET.csc.secs} seconds a question, which is 2 hours for 100, as in the legacy exams (each real exam covers one volume only). 60% is the pass mark CSI published; these questions are not official ones, so treat your score as a guide.`
        : P2.sets
        ? `Timed mode allows 3 minutes a question, reading included: 132 minutes for a 44-question session and 264 minutes for all 88, with no break between sessions here. CFA Institute publishes no pass mark, so this site uses ${TARGET}% as a reference target.`
        : s.prog === 'l1'
        ? `Timed mode allows ${PRESET.l1.secs} seconds a question: 135 minutes for a 90-question session and 270 minutes for all 180 (the real exam has a break between its two sessions; there is none here). CFA Institute publishes no pass mark, so this site uses ${TARGET}% as a reference target.`
        : `Timed mode allows about ${PRESET.if.secs} seconds a question, which is 2 hours 20 minutes for 100. CFA Institute's student registration page lists that time beside the assessment description without saying it is the exam's limit; no pass mark is published, so this site uses ${TARGET}% as a reference target.`
    ]);
    return { html: h };
  }

  function resumeHtml(a) {
    const { L } = IF.h;
    const done = a.ans.filter((x) => x >= 0).length;
    const t = a.timed
      ? L([`剩餘時間 ${clock((deadline(a) - Date.now()) / 1000)}`, `${clock((deadline(a) - Date.now()) / 1000)} left`])
      : L([`不計時，已用 ${clock((Date.now() - a.start) / 1000)}`, `untimed, ${clock((Date.now() - a.start) / 1000)} so far`]);
    return `<section class="xcard xres"><h2>${L(['繼續未完成的模擬考', 'Resume your unfinished exam'])}</h2>
      <p>${L(progName(a.prog || 'if'))} · ${L([`已答 ${done} / ${a.ids.length} 題`, `${done} of ${a.ids.length} answered`])} · ${t}</p>
      <p class="acts"><a class="btn" href="#/exam/run">${L(['繼續作答', 'Resume'])} →</a> <button type="button" class="btn ghost" data-x="drop">${L(['放棄這份模擬考', 'Discard this exam'])}</button></p></section>`;
  }

  function setupHtml(hasCur) {
    const { L } = IF.h;
    const s = settings();
    const P = PRESET[s.prog];
    const avail = (P.sets ? setPool(s.scope) : pool(s.scope)).length;
    const take = Math.min(s.n, avail);
    const sizeLabel = (v) => (v === P.full ? [`${v} 題（完整）`, `${v} (full exam)`] : isCFA(s.prog) && v === P.full / 2 ? [`${v} 題（一節）`, `${v} (one session)`] : [`${v} 題`, `${v} questions`]);
    const sizes = P.sizes.map((v) => `<button type="button" data-x="size" data-v="${v}" aria-pressed="${s.n === v}">${L(sizeLabel(v))}</button>`).join('');
    const courses = IF.app.coursesOf(s.prog).map((c) => {
      const ok = hasContent(c);
      return `<button type="button" class="chip" data-x="scope" data-v="${c.id}" aria-pressed="${ok && s.scope.includes(c.id)}"${ok ? '' : ' disabled'}><b>${IF.app.cLabel(c)}</b> ${L(c.title)}${ok ? '' : ` <small>${L(['（撰寫中）', '(being written)'])}</small>`}</button>`;
    }).join('');
    let vols = '';
    if (s.prog === 'csc') {
      const secs = IF.app.coursesOf('csc');
      const ids = (v) => secs.filter((c) => c.vol === v).map((c) => c.id);
      const same = (x) => x.length === s.scope.length && x.every((id) => s.scope.includes(id));
      const vb = (v, z, e) => `<button type="button" data-x="vol" data-v="${v}" aria-pressed="${same(ids(v))}"${secs.some((c) => c.vol === v && hasContent(c)) ? '' : ' disabled'}>${L([z, e])}</button>`;
      vols = `<p class="xlab">${L(['考試', 'Exam'])}</p><div class="seg" role="group">${vb(1, '第一試（第 1–12 章）', 'Exam 1 (ch. 1–12)')}${vb(2, '第二試（第 13–27 章）', 'Exam 2 (ch. 13–27)')}</div>`;
    }
    const timing = `<button type="button" data-x="timed" data-v="1" aria-pressed="${s.timed}">${L(['計時', 'Timed'])}</button><button type="button" data-x="timed" data-v="0" aria-pressed="${!s.timed}">${L(['不計時', 'Untimed'])}</button>`;
    const short = take < s.n ? `<br>${L([`範圍內只有 ${avail} 題，所以這份模擬考會有 ${take} 題。`, `Only ${avail} questions are in range, so this exam will have ${take}.`])}` : '';
    return `<h2>${L(['開始新的模擬考', 'Start a new mock exam'])}</h2>
      <p class="xlab">${L(['題數', 'Questions'])}</p><div class="seg" role="group">${sizes}</div>
      ${vols}<p class="xlab">${L(['範圍', s.prog === 'csc' ? 'Sections' : isCFA(s.prog) ? 'Topics' : 'Courses'])}</p><div class="chips xch" role="group">${courses}</div>
      <p class="xlab">${L(['時間', 'Timing'])}</p><div class="seg" role="group">${timing}</div>
      <p class="xsu" id="xsu">${avail ? L([`共 ${take} 題`, `${take} questions`]) + ' · ' + (s.timed ? L(['時限 ', 'time limit ']) + dur(take * P.secs) : L(['不設時限', 'no time limit'])) + short : L(['這個課程暫時未有題目。', 'No questions are available for this programme yet.'])}</p>
      <p class="acts"><button type="button" class="btn" data-x="start"${take ? '' : ' disabled'}>${hasCur ? L(['放棄未完成的一份，開始新的', 'Discard the unfinished one and start']) : L(['開始', 'Start'])} →</button></p>`;
  }

  function historyHtml(d) {
    const { L } = IF.h;
    let h = `<h2>${L(['過往成績', 'Past results'])}</h2>`;
    if (!d.hist.length) return h + `<p class="muted">${L(['完成第一份模擬考後，成績會在這裏顯示。', 'Your results will appear here after your first mock exam.'])}</p>`;
    h += `<div class="tw"><table class="xh"><thead><tr><th>${L(['日期', 'Date'])}</th><th>${L(['課程', 'Programme'])}</th><th>${L(['題數', 'Questions'])}</th><th>${L(['得分', 'Score'])}</th><th>${L(['用時', 'Time'])}</th><th><span class="vh">${L(['成績', 'Result'])}</span></th></tr></thead><tbody>`;
    h += d.hist.map((r) => {
      const p = pct(r.ok, r.n);
      const k = kindLabel(r.kind);
      return `<tr><td>${when(r.date)}</td><td>${SHORT[r.prog] || 'IF'}</td><td>${r.n}${k ? ` <small>${L(k)}</small>` : ''}</td><td class="${p >= targetOf(r.prog || 'if') ? 'pos' : 'neg'}"><b>${p}%</b> <small>(${r.ok}/${r.n})</small></td><td>${clock(r.secs)}${r.timeout ? ` <small>${L(['時間到', 'time up'])}</small>` : ''}</td><td><a href="#/exam/r/${r.id}">${L(['查看', 'View'])}</a></td></tr>`;
    }).join('');
    return h + `</tbody></table></div><p><button type="button" class="btn ghost" data-x="clear">${L(['清除成績和已做題目紀錄', 'Clear results and question history'])}</button></p>`;
  }

  /* ---------- page: taking the exam ---------- */
  let RUN = null;     // the exam on screen
  let CHECK = false;  // showing the check-before-submitting panel
  let TIMER = 0;

  function runPage() {
    const { L } = IF.h;
    const A = IF.app;
    const a = getCur();
    if (a && expired(a)) {
      const r = finish(a, true);
      return { html: `<h1>${L(['時間已到', 'Time is up'])}</h1><p><a class="btn" href="#/exam/r/${r.id}">${L(['查看成績', 'See the result'])} →</a></p>`, after: () => location.replace('#/exam/r/' + r.id) };
    }
    if (!a) return { html: A.crumbs([['#/exam', ['模擬考', 'Mock exam']], [null, ['作答', 'In progress']]]) + `<h1>${L(['沒有進行中的模擬考', 'No exam in progress'])}</h1><p><a class="btn" href="#/exam">${L(['開始模擬考', 'Start a mock exam'])} →</a></p>` };
    RUN = a;
    CHECK = false;
    const html = `<h1 class="xh1">${L(['模擬考', 'Mock exam'])}</h1>
      <div class="xbar" id="xbar">
        <span class="xpos" id="xpos"></span>
        <span class="xcnt muted" id="xcnt"></span>
        <span class="xclk" id="xclk"><span class="muted">${a.timed ? L(['剩餘', 'Left']) : L(['已用', 'Elapsed'])}</span> <b id="xtime" role="timer"></b></span>
        <button type="button" class="btn sm" data-x="check">${L(['交卷', 'Submit'])}</button>
      </div>
      <section class="xq" id="xq"></section>
      <div class="xctl" id="xctl">
        <button type="button" class="btn ghost" data-x="prev">← ${L(['上一題', 'Back'])}</button>
        <button type="button" class="btn ghost" data-x="flag" id="xflag" aria-pressed="false"></button>
        <button type="button" class="btn" data-x="next" id="xnext"></button>
      </div>
      <h2 class="xh2">${L(['題目一覽', 'All questions'])}</h2>
      <p class="xleg"><span><i class="xn a"></i>${L(['已答', 'Answered'])}</span><span><i class="xn f"></i>${L(['已標記', 'Flagged'])}</span><span><i class="xn"></i>${L(['未答', 'Unanswered'])}</span></p>
      <div class="xnav" id="xnav" role="group"></div>
      <p class="muted xkeys">${L(['鍵盤：1、2、3 或 A、B、C 選答案；← → 轉題；F 標記。', 'Keyboard: 1, 2, 3 or A, B, C to answer; ← → to move; F to flag.'])}</p>`;
    return { html, after: () => { drawRun(); startClock(); } };
  }

  function navBtn(a, k, here) {
    const { T, esc } = IF.h;
    const st = [a.ans[k] >= 0 ? T(['已答', 'answered']) : T(['未答', 'not answered'])].concat(a.flag[k] ? [T(['已標記', 'flagged'])] : []).join(T(['，', ', ']));
    return `<button type="button" class="xn${a.ans[k] >= 0 ? ' a' : ''}${a.flag[k] ? ' f' : ''}" data-x="go" data-i="${k}"${here ? ' aria-current="true"' : ''} aria-label="${esc(T([`第 ${k + 1} 題：`, `Question ${k + 1}: `]) + st)}">${k + 1}</button>`;
  }

  function drawRun() {
    const a = RUN;
    const el = document.getElementById('xq');
    if (!a || !el) return;
    const { L, tag } = IF.h;
    const n = a.ids.length;
    const i = a.i;
    const done = a.ans.filter((x) => x >= 0).length;
    const fl = a.flag.filter(Boolean).length;
    document.getElementById('xpos').innerHTML = CHECK ? L(['交卷前檢查', 'Final check']) : L([`第 ${i + 1} / ${n} 題`, `Question ${i + 1} of ${n}`]);
    document.getElementById('xcnt').innerHTML = L([`已答 ${done} · 標記 ${fl}`, `${done} answered · ${fl} flagged`]);
    document.getElementById('xctl').hidden = CHECK;
    if (CHECK) el.innerHTML = checkHtml(a);
    else {
      const x = byId(a.ids[i]);
      const q = x && x.q;
      el.innerHTML = q
        ? caseHtml(a.ids, i) + `<h3 class="xqt">${L([q[0], q[1]])}</h3><div class="opts">${a.ord[i].map((j, p) => `<button type="button" class="opt xo" data-x="pick" data-j="${j}" aria-pressed="${a.ans[i] === j}"><b class="xl">${ABC[p]}</b><span>${L(q[2][j])}</span></button>`).join('')}</div>`
        : `<p>${L(['這一題已不在題庫內，請轉到下一題。', 'This question is no longer in the bank; please move on.'])}</p>`;
      const fb = document.getElementById('xflag');
      fb.setAttribute('aria-pressed', String(!!a.flag[i]));
      fb.innerHTML = a.flag[i] ? L(['已標記', 'Flagged']) : L(['標記', 'Flag']);
      document.getElementById('xnext').innerHTML = (i === n - 1 ? L(['檢查並交卷', 'Review and submit']) : L(['下一題', 'Next'])) + ' →';
      document.querySelector('#xctl [data-x="prev"]').disabled = i === 0;
    }
    document.getElementById('xnav').innerHTML = a.ids.map((_, k) => navBtn(a, k, !CHECK && k === i)).join('');
    tag(document.getElementById('main'));
  }

  function checkHtml(a) {
    const { L, B } = IF.h;
    const n = a.ids.length;
    const blank = a.ans.map((x, k) => (x < 0 ? k : -1)).filter((k) => k >= 0);
    const fl = a.flag.map((x, k) => (x ? k : -1)).filter((k) => k >= 0);
    const done = n - blank.length;
    return `<h2>${L(['交卷前檢查', 'Check before you submit'])}</h2>` +
      B(`你已答 ${done} / ${n} 題${blank.length ? `，還有 ${blank.length} 題未答` : ''}${fl.length ? `，${fl.length} 題已標記` : ''}。交卷後不可以再修改答案。`,
        `You have answered ${done} of ${n}${blank.length ? `, with ${blank.length} left blank` : ''}${fl.length ? ` and ${fl.length} flagged` : ''}. Answers can't be changed after you submit.`) +
      (blank.length ? `<p class="xlab">${L(['未答的題目', 'Unanswered'])}</p><div class="xnav">${blank.map((k) => navBtn(a, k, false)).join('')}</div>` : '') +
      (fl.length ? `<p class="xlab">${L(['已標記的題目', 'Flagged'])}</p><div class="xnav">${fl.map((k) => navBtn(a, k, false)).join('')}</div>` : '') +
      `<p class="acts"><button type="button" class="btn" data-x="submit">${L(['確定交卷', 'Submit now'])}</button> <button type="button" class="btn ghost" data-x="back">${L(['返回作答', 'Back to the questions'])}</button></p>`;
  }

  function startClock() { clearInterval(TIMER); tick(); TIMER = setInterval(tick, 1000); }
  function tick() {
    const el = document.getElementById('xtime');
    const a = RUN;
    if (!el || !a) { clearInterval(TIMER); TIMER = 0; return; }
    if (!a.timed) { el.textContent = clock((Date.now() - a.start) / 1000); return; }
    const left = (deadline(a) - Date.now()) / 1000;
    el.textContent = clock(Math.ceil(Math.max(0, left)));
    document.getElementById('xclk').classList.toggle('low', left <= 300);
    if (left <= 0) {
      clearInterval(TIMER);
      TIMER = 0;
      const r = finish(a, true);
      RUN = null;
      location.hash = '#/exam/r/' + r.id;
    }
  }

  function runAction(act, b) {
    const a = RUN;
    if (!a || !document.getElementById('xq')) return;
    if (expired(a)) { tick(); return; }
    const n = a.ids.length;
    let top = true;
    if (act === 'pick') { if (CHECK) return; a.ans[a.i] = +b.dataset.j; top = false; }
    else if (act === 'go') { a.i = Math.min(n - 1, Math.max(0, +b.dataset.i)); CHECK = false; }
    else if (act === 'prev') { if (a.i > 0) a.i -= 1; }
    else if (act === 'next') { if (a.i < n - 1) a.i += 1; else CHECK = true; }
    else if (act === 'flag') { a.flag[a.i] = a.flag[a.i] ? 0 : 1; top = false; }
    else if (act === 'check') CHECK = true;
    else if (act === 'back') CHECK = false;
    else if (act === 'submit') {
      clearInterval(TIMER);
      TIMER = 0;
      const r = finish(a, false);
      RUN = null;
      location.hash = '#/exam/r/' + r.id;
      return;
    }
    saveCur(a);
    drawRun();
    if (top && window.scrollY > 0) window.scrollTo(0, 0);
  }

  /* ---------- page: result and review ---------- */
  let RES = null;
  let FILTER = 'all';

  function resultPage(id) {
    const { L, B } = IF.h;
    const A = IF.app;
    const top = A.crumbs([['#/exam', ['模擬考', 'Mock exam']], [null, ['成績', 'Result']]]);
    const r = db().hist.find((x) => x.id === id);
    if (!r) {
      return { html: top + `<h1>${L(['找不到這份成績', 'Result not found'])}</h1>` + B('成績只儲存在這部電腦的瀏覽器內，可能已經被清除。', 'Results are stored only in this browser and may have been cleared.') + `<p><a class="btn" href="#/exam">${L(['回到模擬考', 'Back to the mock exam'])}</a></p>` };
    }
    RES = r;
    FILTER = 'all';
    const rows = r.ids.map((qid, k) => { const x = byId(qid); return x ? { k, x, a: r.ans[k], ok: r.ans[k] === x.q[3], f: !!(r.flag && r.flag[k]) } : null; }).filter(Boolean);
    const p = pct(r.ok, r.n);
    const goal = targetOf(r.prog || 'if');
    const official = !!(PRESET[r.prog] && PRESET[r.prog].pass);
    const pass = p >= goal;
    const blank = rows.filter((y) => y.a < 0).length;
    const byC = {};
    const byM = {};
    rows.forEach((y) => {
      const c = (byC[y.x.c.id] = byC[y.x.c.id] || { c: y.x.c, ok: 0, n: 0 });
      const m = (byM[y.x.mid] = byM[y.x.mid] || { c: y.x.c, m: y.x.m, ok: 0, n: 0 });
      c.n += 1; m.n += 1;
      if (y.ok) { c.ok += 1; m.ok += 1; }
    });
    const cRows = A.COURSES.filter((c) => byC[c.id]).map((c) => byC[c.id]);
    const mRows = Object.values(byM).sort((x, y) => x.ok / x.n - y.ok / y.n || y.n - x.n);
    const cell = (ok, n) => { const q = pct(ok, n); return `<td>${ok} / ${n}</td><td class="xpc ${q >= goal ? 'pos' : 'neg'}"><b>${q}%</b>${A.bar(ok, n)}</td>`; };
    const wrongN = rows.filter((y) => !y.ok).length;
    let h = top + `<p class="tag">${L(progName(r.prog || 'if'))}</p><h1>${L(['模擬考成績', 'Mock exam result'])}</h1>`;
    h += `<section class="xsum"><div class="xbig ${pass ? 'pos' : 'neg'}">${p}%</div><div>
      <p class="xsc"><b>${r.ok} / ${r.n}</b> ${L(['題答對', 'correct'])} <span class="xbadge ${pass ? 'pos' : 'neg'}">${official ? (pass ? L([`達到 ${goal}% 合格分數`, `Reached the ${goal}% pass mark`]) : L([`未達 ${goal}% 合格分數`, `Below the ${goal}% pass mark`])) : pass ? L([`達到 ${goal}% 參考目標`, `Reached the ${goal}% target`]) : L([`未達 ${goal}% 參考目標`, `Below the ${goal}% target`])}</span></p>
      <p class="muted">${when(r.date)} · ${r.timed ? L([`用時 ${clock(r.secs)}（時限 ${clock(r.limit)}）`, `${clock(r.secs)} used of ${clock(r.limit)}`]) : L([`用時 ${clock(r.secs)}，不計時`, `${clock(r.secs)}, untimed`])}${blank ? ' · ' + L([`${blank} 題未答`, `${blank} left blank`]) : ''}</p>
      ${r.timeout ? `<p class="neg">${L(['時間到，系統已自動交卷。', 'Time ran out, so the exam was submitted automatically.'])}</p>` : ''}</div></section>`;
    h += official
      ? B(`${goal}% 是 CSI 公佈的舊版 CSC 合格分數；這裏的題目並非官方試題，成績只供參考。`, `${goal}% is the pass mark CSI published for the legacy CSC; these questions are not official ones, so treat the score as a guide.`)
      : B(`${TARGET}% 只是本網站的參考目標；CFA Institute 沒有公佈正式評估的合格分數。`, `${TARGET}% is only this site's reference target; CFA Institute does not publish a pass mark for the assessment.`);
    const l1 = isCFA(r.prog);
    const csc = r.prog === 'csc';
    h += `<h2>${l1 ? L(['各科目表現', 'By topic']) : csc ? L(['各部分表現', 'By section']) : L(['各課程表現', 'By course'])}</h2><div class="tw"><table class="xt"><thead><tr><th>${l1 ? L(['科目', 'Topic']) : csc ? L(['部分', 'Section']) : L(['課程', 'Course'])}</th><th>${L(['答對', 'Correct'])}</th><th>%</th></tr></thead><tbody>` +
      cRows.map((x) => `<tr><td><a href="#/${x.c.id}">${A.cLabel(x.c)}</a> ${L(x.c.title)}</td>${cell(x.ok, x.n)}</tr>`).join('') + '</tbody></table></div>';
    h += `<h2>${l1 ? L(['各 learning module 表現（由弱至強）', 'By learning module, weakest first']) : csc ? L(['各章表現（由弱至強）', 'By chapter, weakest first']) : L(['各單元表現（由弱至強）', 'By module, weakest first'])}</h2><div class="tw"><table class="xt"><thead><tr><th>${l1 ? 'LM' : csc ? L(['章', 'Chapter']) : L(['單元', 'Module'])}</th><th>${L(['答對', 'Correct'])}</th><th>%</th></tr></thead><tbody>` +
      mRows.map((x) => `<tr><td><a href="${A.base(x.c, x.m)}">${l1 ? `${x.c.code} · LM${x.m.n}` : csc ? `Ch${x.m.n}` : `C${x.c.n} · M${x.m.n}`}</a> ${L(x.m.title)}</td>${cell(x.ok, x.n)}</tr>`).join('') + '</tbody></table></div>';
    h += `<h2>${L(['下一步', 'Next steps'])}</h2><p class="acts xacts">
      <button type="button" class="btn" data-x="weak"${wrongN ? '' : ' disabled'}>${L(['練習弱項', 'Practise weak areas'])}</button>
      <button type="button" class="btn ghost" data-x="retry">${L(['用同一份題目重考', 'Retake the same questions'])}</button>
      <a class="btn ghost" href="#/exam">${L(['新的模擬考', 'New mock exam'])}</a></p>`;
    h += wrongN
      ? B('「練習弱項」會先重做答錯或未答的題目，再加入同一單元未做過的題目，最多 20 題。', '"Practise weak areas" retries the questions you got wrong or skipped, then adds unseen questions from the same modules, up to 20.')
      : B('全部答對，沒有需要練習的弱項。', 'Every answer was right, so there are no weak areas to practise.');
    const counts = { all: rows.length, wrong: rows.filter((y) => y.a >= 0 && !y.ok).length, blank, flag: rows.filter((y) => y.f).length };
    h += `<h2>${L(['逐題檢討', 'Question review'])}</h2><div class="seg" role="group">${[['all', ['全部', 'All']], ['wrong', ['答錯', 'Wrong']], ['blank', ['未答', 'Blank']], ['flag', ['已標記', 'Flagged']]].map(([v, t]) => `<button type="button" data-x="filter" data-v="${v}" aria-pressed="${v === 'all'}">${L(t)} (${counts[v]})</button>`).join('')}</div><ul class="xrev" id="xrev"></ul>`;
    return { html: h, after: drawRev };
  }

  function drawRev() {
    const el = document.getElementById('xrev');
    const r = RES;
    if (!el || !r) return;
    const { L, B, tag } = IF.h;
    const items = r.ids.map((qid, k) => ({ k, x: byId(qid), a: r.ans[k], f: !!(r.flag && r.flag[k]) })).filter((y) => y.x);
    const keep = items.filter((y) => {
      const ok = y.a === y.x.q[3];
      return FILTER === 'all' || (FILTER === 'wrong' && y.a >= 0 && !ok) || (FILTER === 'blank' && y.a < 0) || (FILTER === 'flag' && y.f);
    });
    let last = '';
    el.innerHTML = keep.length ? keep.map((y) => {
      const q = y.x.q;
      const cs = q[6] && q[6] !== last ? `<li class="xr"><details><summary>${L(['個案：', 'Case: '])}${L(IF.cases[q[6]].title)}</summary>${caseHtml(r.ids, y.k)}</details></li>` : '';
      last = q[6] || '';
      const ok = y.a === q[3];
      const state = ok ? `<b class="pos">${L(['答對', 'Correct'])}</b>` : `<b class="neg">${y.a < 0 ? L(['未答', 'Not answered']) : L(['答錯', 'Wrong'])}</b>`;
      return `${cs}<li class="xr"><p class="xm">${L([`第 ${y.k + 1} 題`, `Question ${y.k + 1}`])} · ${state}${y.f ? ' · ' + L(['已標記', 'flagged']) : ''} · <a href="${IF.app.base(y.x.c, y.x.m)}">${IF.app.mLabel(y.x.c, y.x.m)}</a></p>
        <h3>${L([q[0], q[1]])}</h3><div class="opts">${r.ord[y.k].map((j, p) => `<div class="opt xo${j === q[3] ? ' ok' : ''}${j === y.a && !ok ? ' no' : ''}"><b class="xl">${ABC[p]}</b><span>${L(q[2][j])}${j === q[3] ? ` <small class="xt2">✓ ${j === y.a ? L(['正確答案，你答對了', 'right answer, your choice']) : L(['正確答案', 'right answer'])}</small>` : j === y.a ? ` <small class="xt2">✗ ${L(['你的答案', 'your answer'])}</small>` : ''}</span></div>`).join('')}</div>
        <div class="fb">${B(q[4], q[5])}</div></li>`;
    }).join('') : `<li class="xr none">${L(['沒有符合的題目。', 'No questions match.'])}</li>`;
    tag(el);
  }

  function weakIds(r) {
    const missed = r.ids.filter((id, k) => byId(id) && !correct(id, r.ans[k]));
    const mods = new Set(missed.map((id) => byId(id).mid));
    const seen = db().seen;
    const extra = pool().filter((x) => mods.has(x.mid) && !r.ids.includes(x.id))
      .map((x) => ({ id: x.id, s: (seen[x.id] || 0) + Math.random() * 0.9 }))
      .sort((a, b) => a.s - b.s).map((y) => y.id);
    return shuffle(shuffle(missed).slice(0, 20).concat(extra).slice(0, 20));
  }

  /* ---------- events ---------- */
  function homeAction(act, b) {
    if (act === 'prog') {
      const s = settings(PRESET[b.dataset.v] ? b.dataset.v : 'if');
      saveSettings(s);
      IF.app.route();
      return;
    }
    if (act === 'size' || act === 'scope' || act === 'timed' || act === 'vol') {
      const s = settings();
      if (act === 'size') s.n = +b.dataset.v;
      else if (act === 'vol') s.scope = IF.app.coursesOf(s.prog).filter((c) => c.vol === +b.dataset.v).map((c) => c.id);
      else if (act === 'timed') s.timed = b.dataset.v === '1';
      else {
        const v = b.dataset.v;
        if (!s.scope.includes(v)) s.scope = IF.app.coursesOf(s.prog).map((c) => c.id).filter((id) => id === v || s.scope.includes(id));
        else if (s.scope.length > 1) s.scope = s.scope.filter((x) => x !== v);
      }
      saveSettings(s);
      const el = document.getElementById('xsetup');
      if (el) { el.innerHTML = setupHtml(!!getCur()); IF.h.tag(el); }
      return;
    }
    if (act === 'start') {
      if (getCur() && !armed(b, '再按一次確認：會放棄未完成的一份', 'Click again to confirm: the unfinished exam will be discarded')) return;
      const s = settings();
      const P = PRESET[s.prog];
      const ids = P.sets ? drawSets(s.n, s.scope, P.sets) : draw(s.n, s.scope);
      if (ids.length) begin(ids, { prog: s.prog, kind: 'new', scope: s.scope, timed: s.timed });
      return;
    }
    if (act === 'drop') {
      if (!armed(b, '再按一次確認放棄', 'Click again to discard')) return;
      write(CUR, null);
      IF.app.route();
      return;
    }
    if (act === 'clear') {
      if (!armed(b, '再按一次確認清除', 'Click again to clear')) return;
      const d = db();
      d.hist = [];
      d.seen = {};
      saveDb(d);
      IF.app.route();
    }
  }

  function resultAction(act, b) {
    const r = RES;
    if (!r) return;
    if (act === 'filter') {
      FILTER = b.dataset.v;
      document.querySelectorAll('#main [data-x="filter"]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      drawRev();
      return;
    }
    if (getCur() && !armed(b, '再按一次確認：會放棄未完成的一份', 'Click again: the unfinished exam will be discarded')) return;
    if (act === 'retry') {
      const ids = r.ids.filter((id) => byId(id));
      if (ids.length) begin(ids, { prog: r.prog || 'if', kind: 'retry', scope: r.scope, timed: r.timed });
    } else if (act === 'weak') {
      const ids = weakIds(r);
      if (ids.length) begin(ids, { prog: r.prog || 'if', kind: 'weak', scope: r.scope, timed: r.timed });
    }
  }

  const RUN_ACTS = ['pick', 'go', 'prev', 'next', 'flag', 'check', 'back', 'submit'];
  const HOME_ACTS = ['prog', 'size', 'scope', 'timed', 'vol', 'start', 'drop', 'clear'];
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-x]');
    const main = document.getElementById('main');
    if (!b || !main || !main.contains(b) || b.disabled) return;
    const act = b.dataset.x;
    if (RUN_ACTS.includes(act)) runAction(act, b);
    else if (HOME_ACTS.includes(act)) homeAction(act, b);
    else resultAction(act, b);
  });

  const clickX = (x) => { const b = document.querySelector(`#main [data-x="${x}"]`); if (b && !b.disabled) b.click(); };
  document.addEventListener('keydown', (e) => {
    if (!RUN || CHECK || !document.getElementById('xq') || e.altKey || e.ctrlKey || e.metaKey) return;
    const t = e.target;
    if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
    const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    const p = { 1: 0, 2: 1, 3: 2, 4: 3, a: 0, b: 1, c: 2, d: 3 }[k];
    if (p !== undefined) {
      const opt = document.querySelectorAll('#xq .xo')[p];
      if (opt) { e.preventDefault(); opt.click(); }
    } else if (k === 'ArrowLeft') { e.preventDefault(); clickX('prev'); }
    else if (k === 'ArrowRight') { e.preventDefault(); clickX('next'); }
    else if (k === 'f') { e.preventDefault(); clickX('flag'); }
  });

  /* ---------- router entry ---------- */
  IF.examPage = function (parts) {
    const sub = parts[1];
    if (sub === 'run') return runPage();
    if (sub === 'r' && parts[2]) return resultPage(parts[2]);
    if (sub) return { html: IF.app.notFound() };
    return homePage();
  };
})();
