// Checks that need no browser: JavaScript syntax, the course outline, every module file,
// quiz, glossary and mock-exam bank shapes, HTML in text, and option-length balance.
// Usage: node tests/validate.mjs        (exit code 1 when anything fails)
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join, dirname, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import { checkCalc } from './calc.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const errors = [];
const fail = (msg) => errors.push(msg);

const walk = (dir) => readdirSync(join(root, dir)).flatMap((f) => {
  const p = join(dir, f);
  return statSync(join(root, p)).isDirectory() ? walk(p) : [p];
});

// 1. syntax of every script
const scripts = [...walk('assets'), ...walk('content')].filter((f) => f.endsWith('.js'));
for (const f of scripts) {
  // compiled but not run; much faster than starting node --check once per file
  try { new vm.Script(readFileSync(join(root, f), 'utf8'), { filename: f }); }
  catch (e) { fail(`${f}: syntax error\n${String(e.stack).split('\n').slice(0, 5).join('\n')}`); }
}

// 2. load the outline and all content in a sandbox, the way the browser does
const ctx = { console };
ctx.window = ctx;
ctx.IF = { mods: {}, exam: {}, cases: {} };
ctx.IF.addModule = (m) => { if (ctx.IF.mods[m.id]) fail(`module ${m.id} is added twice`); ctx.IF.mods[m.id] = m; };
// item sets (CFA Levels II and III): a case and exactly four questions
ctx.IF.addCase = (mid, cs) => {
  const w = `case ${mid}`;
  if (!pair(cs.title) || !Array.isArray(cs.v) || !cs.v.length) fail(`${w}: title or text missing`);
  if (!Array.isArray(cs.qs) || cs.qs.length !== 4) fail(`${w}: expected 4 questions`);
  checkAll(w, cs.v);
  (ctx.IF.exam[mid] = ctx.IF.exam[mid] || []).push(...cs.qs);
};
ctx.IF.addExam = (mid, qs) => { if (ctx.IF.exam[mid]) fail(`exam bank ${mid} is added twice`); ctx.IF.exam[mid] = qs; };
vm.createContext(ctx);
const run = (f) => {
  try { vm.runInContext(readFileSync(join(root, f), 'utf8'), ctx, { filename: f }); }
  catch (e) { fail(`${f}: ${e.message}`); }
};
// the outline scripts, in the order index.html loads them
const html = readFileSync(join(root, 'index.html'), 'utf8');
const outline = [...html.matchAll(/<script src="(content\/[^"]+)"/g)].map((m) => m[1]);
if (!outline.length) fail('index.html loads no outline script from content/');
outline.forEach(run);
const COURSES = ctx.IF_COURSES;
if (!Array.isArray(COURSES) || !COURSES.length) { fail('content/courses.js does not define IF_COURSES'); report(); }

const examSrc = readFileSync(join(root, 'assets/exam.js'), 'utf8');
const examFiles = [...(examSrc.match(/IF\.examFiles = \[([^\]]*)\]/) || ['', ''])[1].matchAll(/'([^']+)'/g)].map((m) => m[1]);
const widgetNames = new Set(readdirSync(join(root, 'assets')).filter((f) => /^widgets.*\.js$/.test(f)).flatMap((f) => [...readFileSync(join(root, 'assets', f), 'utf8').matchAll(/^\s*W\.([a-zA-Z0-9]+) = function/gm)].map((m) => m[1])));

const pair = (p) => Array.isArray(p) && p.length === 2 && typeof p[0] === 'string' && typeof p[1] === 'string' && p[0].trim() && p[1].trim();
const BLOCKS = new Set(['p', 'h3', 'ul', 'ol', 'key', 'warn', 'ca', 'dev', 'now', 'ex', 'f', 'tbl', 'w', 'say', 'sym', 'st']);
const strip = (s) => s.replace(/&amp;/g, '&').replace(/<[^>]+>/g, '');

// HTML allowed inside text: <b>, <sup>, <sub>, <a href="#/...">; & must be written &amp;
function checkText(where, s) {
  if (typeof s !== 'string') return;
  const bad = s.replace(/<\/?(b|sup|sub|br)>/g, '').replace(/<a href="[^"<>]*">|<\/a>/g, '');
  if (/[<>]/.test(bad)) fail(`${where}: unexpected < or > in text: ${s.slice(0, 80)}`);
  if (/&(?!amp;|lt;|gt;|nbsp;|#\d+;)/.test(s)) fail(`${where}: write & as &amp;: ${s.slice(0, 80)}`);
}
function checkAll(where, v) {
  if (typeof v === 'string') checkText(where, v);
  else if (Array.isArray(v)) v.forEach((x, i) => checkAll(`${where}[${i}]`, x));
  else if (v && typeof v === 'object') Object.entries(v).forEach(([k, x]) => checkAll(`${where}.${k}`, x));
}

// CSC questions have four options, as in the CSC exams; the others three, as in CFA Institute's
function checkQuestion(where, q, nOpt) {
  if (!Array.isArray(q) || q.length !== 6) return fail(`${where}: expected [q zh, q en, options, answer, why zh, why en]`);
  const [qz, qe, opts, ans, xz, xe] = q;
  if (!pair([qz, qe]) || !pair([xz, xe])) fail(`${where}: question or explanation text missing`);
  if (!Array.isArray(opts) || opts.length < 2 || !opts.every(pair)) return fail(`${where}: options must be [zh, en] pairs`);
  if (nOpt && opts.length !== nOpt) fail(`${where}: expected ${nOpt} options, found ${opts.length}`);
  if (!Number.isInteger(ans) || ans < 0 || ans >= opts.length) fail(`${where}: answer index ${ans} out of range`);
  else {
    // the right option should not stand out as clearly the longest
    for (const [k, slack] of [[1, 12], [0, 5]]) {
      const lens = opts.map((o) => strip(o[k]).length);
      const right = lens[ans];
      const most = Math.max(...lens.filter((_, j) => j !== ans));
      if (right > 1.35 * most && right - most > slack) fail(`${where}: the right option is much longer than the others (${k ? 'en' : 'zh'} ${lens.join('/')})`);
    }
  }
  checkAll(where, q);
}

const modIds = new Set();
const optsOf = {};  // module id -> options a question must have
const skipped = [];  // calculation lines with words in them, which are not re-computed
let calcs = 0;
let lessons = 0, quiz = 0, terms = 0, bank = 0, lastCh = 0;
const volW = {};
for (const c of COURSES) {
  if (!c.id || !Number.isInteger(c.n) || !pair(c.title) || !Array.isArray(c.modules)) { fail(`course ${c.id}: id, n, title or modules missing`); continue; }
  if (/^l[123]$/.test(c.prog) && (!c.code || !Array.isArray(c.weight) || c.weight.length !== 2 || !(c.weight[0] < c.weight[1]))) fail(`topic ${c.id}: code or exam weight missing`);
  if (c.prog === 'csc') {
    if (![1, 2].includes(c.vol) || !(c.weight > 0) || !Array.isArray(c.groups) || !c.groups.length) fail(`section ${c.id}: volume, weight or weight groups missing`);
    volW[c.vol] = (volW[c.vol] || 0) + (c.weight || 0);
    if (c.modules.some((m) => !(m.w > 0))) fail(`section ${c.id}: every chapter needs an exam weight share`);
  }
  c.modules.forEach((m, i) => {
    const w = `${c.id} module ${m.id}`;
    if (modIds.has(m.id)) fail(`${w}: duplicate module id`);
    modIds.add(m.id);
    // CSC chapters are numbered through the whole course (1–27); other modules restart in each course
    const want = c.prog === 'csc' ? lastCh + 1 : i + 1;
    if (m.n !== want) fail(`${w}: n should be ${want}`);
    if (c.prog === 'csc') lastCh = m.n;
    optsOf[m.id] = c.prog === 'csc' ? 4 : 0;
    if (!pair(m.title)) fail(`${w}: title missing`);
    if (m.file ? !Number.isInteger(m.lessons) || m.lessons < 1 : m.lessons != null && !Number.isInteger(m.lessons)) fail(`${w}: lesson count missing or not a whole number`);
    if (!m.file) return;
    if (!existsSync(join(root, m.file))) return fail(`${w}: file ${m.file} not found`);
    run(m.file);
    const mod = ctx.IF.mods[m.id];
    if (!mod) return fail(`${m.file}: does not add module ${m.id}`);
    if (!pair(mod.intro)) fail(`${m.file}: intro missing`);
    if (!Array.isArray(mod.lessons) || mod.lessons.length !== m.lessons) fail(`${m.file}: ${mod.lessons && mod.lessons.length} lessons, outline says ${m.lessons}`);
    (mod.lessons || []).forEach((l, k) => {
      const lw = `${m.file} ${l.id}`;
      if (l.id !== `l${k + 1}`) fail(`${lw}: lesson id should be l${k + 1}`);
      if (!pair(l.title) || !Array.isArray(l.blocks) || !l.blocks.length) fail(`${lw}: title or blocks missing`);
      (l.blocks || []).forEach((b, j) => {
        if (!Array.isArray(b) || !BLOCKS.has(b[0])) return fail(`${lw} block ${j}: unknown block type ${b && b[0]}`);
        if (b[0] === 'w' && !widgetNames.has(b[1])) fail(`${lw} block ${j}: unknown widget ${b[1]}`);
        // sorting exercise: { t, c, x } or [text, category index, reason]
        if (b[0] === 'w' && b[1] === 'sort') (b[2].items || [0]).forEach((it, q) => {
          const [t, cat, x] = Array.isArray(it) ? it : [it.t, it.c, it.x];
          if (!pair(t) || !Number.isInteger(cat) || !b[2].cats[cat] || (x != null && !pair(x))) fail(`${lw} block ${j}: sorting item ${q + 1} is not valid`);
        });
        // written-answer practice: each question has a model answer in points
        if (b[0] === 'w' && b[1] === 'essay') {
          if (b[2].s != null && !pair(b[2].s)) fail(`${lw} block ${j}: scenario is not valid`);
          (b[2].qs || [0]).forEach((q, k2) => {
            if (!pair(q.q) || !Array.isArray(q.a) || !q.a.length || !q.a.every((x) => pair([x[0], x[1]]) && x[2] > 0)) fail(`${lw} block ${j}: written question ${k2 + 1} is not valid`);
          });
        }
        if (b[0] === 'say' && !(Array.isArray(b[1]) && b[1].length > 1 && b[1].every(pair))) fail(`${lw} block ${j}: steps must be [zh, en] pairs`);
        if (b[0] === 'sym' && !(Array.isArray(b[1]) && b[1].every((x) => x.length === 3 && (pair(x[0]) || typeof x[0] === 'string') && pair([x[1], x[2]])))) fail(`${lw} block ${j}: symbols must be [symbol, zh, en]`);
        if (b[0] === 'st') {
          if (b.length !== 8 || ![1, 3, 6].every((k2) => pair([b[k2], b[k2 + 1]])) || !Array.isArray(b[5]) || b[5].length < 2 || !b[5].every((x) => pair([x[0], x[1]]) && (x[2] == null || typeof x[2] === 'string' || pair(x[2])))) fail(`${lw} block ${j}: worked calculation is not valid`);
          else b[5].forEach((x, k2) => [].concat(x[2] || []).forEach((line) => {
            const r = checkCalc(line);
            if (r === 'skip') skipped.push(`${lw} step ${k2 + 1}: ${line}`);
            else if (r) fail(`${lw} block ${j} step ${k2 + 1}: ${r}`);
            else calcs += 1;
          }));
        }
        checkAll(`${lw} block ${j}`, b);
      });
      lessons += 1;
    });
    if (!Array.isArray(mod.quiz) || !mod.quiz.length) fail(`${m.file}: quiz missing`);
    (mod.quiz || []).forEach((q, k) => checkQuestion(`${m.file} quiz ${k + 1}`, q, optsOf[m.id]));
    quiz += (mod.quiz || []).length;
    (mod.terms || []).forEach((t, k) => {
      if (!Array.isArray(t) || t.length !== 4 || !pair([t[0], t[1]]) || !pair([t[2], t[3]])) fail(`${m.file} term ${k + 1}: expected [zh, en, definition zh, definition en]`);
      checkAll(`${m.file} term ${k + 1}`, t);
    });
    terms += (mod.terms || []).length;
  });
}

Object.entries(volW).forEach(([v, t]) => { if (Math.abs(t - 100) > 0.01) fail(`CSC exam ${v}: section weights add up to ${t}, not 100`); });

// 3. mock-exam banks
const onDisk = walk('content/exam').filter((f) => f.endsWith('.js')).map((f) => f.split('\\').join('/')).sort();
if (JSON.stringify([...examFiles].sort()) !== JSON.stringify(onDisk)) fail(`assets/exam.js lists ${examFiles.join(', ')} but content/exam has ${onDisk.join(', ')}`);
examFiles.forEach((f) => (existsSync(join(root, f)) ? run(f) : fail(`exam bank ${f} not found`)));
for (const [mid, qs] of Object.entries(ctx.IF.exam)) {
  if (!modIds.has(mid)) fail(`exam bank: unknown module ${mid}`);
  if (!Array.isArray(qs) || !qs.length) { fail(`exam bank ${mid}: no questions`); continue; }
  qs.forEach((q, k) => checkQuestion(`exam ${mid} ${k + 1}`, q.slice(0, 6), optsOf[mid]));
  bank += qs.length;
}

// 4. every file the site links to exists
for (const m of html.matchAll(/(?:src|href)="([^"#:]+)"/g)) if (!existsSync(join(root, m[1]))) fail(`index.html links to missing ${m[1]}`);

for (const i of JSON.parse(readFileSync(join(root, 'manifest.webmanifest'), 'utf8')).icons) if (!existsSync(join(root, i.src))) fail(`manifest: missing ${i.src}`);

report();
function report() {
  const summary = `${COURSES ? COURSES.length : 0} courses, ${modIds.size} modules, ${lessons} lessons, ${quiz} quiz questions, ${bank} exam questions, ${terms} terms, ${scripts.length} scripts`;
  if (errors.length) {
    console.error(errors.map((e) => '✗ ' + e).join('\n'));
    console.error(`\n${errors.length} problem(s). ${summary}`);
    process.exit(1);
  }
  console.log(`✓ All checks passed: ${summary}, ${calcs} calculations re-computed`);
  if (process.argv.includes("--skipped")) console.log(skipped.join("\n"));
  process.exit(0);
}
