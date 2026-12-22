/*
  CFA Level I · Quantitative Methods calculators.
  Same conventions as widgets.js: each widget is a function (el, params, h) that draws into el;
  h holds the bilingual helpers L, B, T and tag. Number and chart helpers come from IF.wk.
  A lesson block ['w', 'name', {params}] places a widget.
*/
(function () {
  'use strict';
  const IF = (window.IF = window.IF || {});
  const W = (IF.widgets = IF.widgets || {});
  const { fmt, sgn, tone, val, inp, fig, head, money, nice, chart, cw, onWidth, legend, segBtns, segClick, ncdf, kf, whole } = IF.wk;

  let uid = 0;
  const nid = () => 'q' + (++uid);
  const d = (v, x) => (v == null ? x : v);
  const parse = (s) => s.split(/[\s,，;；]+/).filter(Boolean).map(Number).filter(Number.isFinite);
  const pc = (x, k = 2) => fmt(x, k) + '%';
  const spc = (x, k = 2) => sgn(x, k) + '%';
  const sum = (a) => a.reduce((s, v) => s + v, 0);
  const mean = (a) => sum(a) / a.length;
  const clamp = (x, lo, hi) => Math.max(lo, Math.min(hi, x));
  const rect = (x0, x1, y0, y1) => [[x0, y0], [x0, y1], [x1, y1], [x1, y0]];
  const band = (lo, hi) => lo.concat(hi.slice().reverse());
  const show = (el, attr, cur) => el.querySelectorAll(`[${attr}]`).forEach((x) => { x.hidden = x.getAttribute(attr) !== cur; });
  const iticks = (lo, hi, max = 10) => { const st = Math.max(1, Math.ceil((hi - lo + 1) / max)); const t = []; for (let v = lo; v <= hi; v += st) t.push(v); return t; };
  const within = (t, lo, hi) => t.filter((v) => v >= lo - 1e-9 && v <= hi + 1e-9);
  const pf1 = (v) => fmt(v, whole(v) ? 0 : 1) + '%';
  const textIn = (L, id, label, list) => `<label for="${id}"><span>${L(label)}</span><input id="${id}" type="text" value="${list.join(', ')}" spellcheck="false" autocomplete="off"></label>`;
  const EDIT = ['數字之間用逗號分隔，可以自行修改。', 'Separate the numbers with commas; edit them freely.'];

  /* ---------- probability helpers ---------- */
  function lgam(x) {
    const c = [0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7];
    if (x < 0.5) return Math.log(Math.PI / Math.sin(Math.PI * x)) - lgam(1 - x);
    x -= 1;
    let a = c[0];
    const t = x + 7.5;
    for (let i = 1; i < 9; i++) a += c[i] / (x + i);
    return 0.5 * Math.log(2 * Math.PI) + (x + 0.5) * Math.log(t) - t + Math.log(a);
  }
  function betacf(a, b, x) {
    const FP = 1e-300;
    const qab = a + b, qap = a + 1, qam = a - 1;
    let c = 1, dd = 1 - qab * x / qap;
    if (Math.abs(dd) < FP) dd = FP;
    dd = 1 / dd;
    let hh = dd;
    for (let m = 1; m <= 300; m++) {
      const m2 = 2 * m;
      let aa = m * (b - m) * x / ((qam + m2) * (a + m2));
      dd = 1 + aa * dd; if (Math.abs(dd) < FP) dd = FP;
      c = 1 + aa / c; if (Math.abs(c) < FP) c = FP;
      dd = 1 / dd; hh *= dd * c;
      aa = -(a + m) * (qab + m) * x / ((a + m2) * (qap + m2));
      dd = 1 + aa * dd; if (Math.abs(dd) < FP) dd = FP;
      c = 1 + aa / c; if (Math.abs(c) < FP) c = FP;
      dd = 1 / dd;
      const del = dd * c;
      hh *= del;
      if (Math.abs(del - 1) < 3e-14) break;
    }
    return hh;
  }
  function ibeta(x, a, b) {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    const bt = Math.exp(lgam(a + b) - lgam(a) - lgam(b) + a * Math.log(x) + b * Math.log(1 - x));
    return x < (a + 1) / (a + b + 2) ? bt * betacf(a, b, x) / a : 1 - bt * betacf(b, a, 1 - x) / b;
  }
  const tcdf = (t, v) => { const q = 0.5 * ibeta(v / (v + t * t), v / 2, 0.5); return t >= 0 ? 1 - q : q; };
  const tpdf = (t, v) => Math.exp(lgam((v + 1) / 2) - lgam(v / 2) - 0.5 * Math.log(v * Math.PI) - (v + 1) / 2 * Math.log(1 + t * t / v));
  const npdf = (z) => Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI);
  const bisect = (f, p, lo, hi) => { for (let i = 0; i < 90; i++) { const m = (lo + hi) / 2; if (f(m) < p) lo = m; else hi = m; } return (lo + hi) / 2; };
  const zinv = (p) => bisect(ncdf, p, -9, 9);
  const tinv = (p, v) => bisect((x) => tcdf(x, v), p, -700, 700);
  function rng(seed) {
    let a = seed >>> 0;
    return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  const gauss = (r) => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r());
  const quant = (s, q) => { const i = (s.length - 1) * q, lo = Math.floor(i), hi = Math.min(s.length - 1, lo + 1); return s[lo] + (i - lo) * (s[hi] - s[lo]); };
  IF.qm = { tcdf, tinv, zinv, tpdf, ibeta, lgam };

  /* rbuild: a required return built from the real risk-free rate, expected inflation and risk premiums.
     params: { rr, inf, dp, lp, mp } (all %); pre: the preset shown as chosen */
  W.rbuild = function (el, p, h) {
    const { L } = h;
    const id = nid();
    const PRE = {
      bill: [['短期國庫券', 'Treasury bill'], 0, 0, 0],
      gov: [['10 年期政府債券', '10-year government bond'], 0, 0, 1],
      corp: [['10 年期優質企業債券', '10-year high-grade corporate bond'], 1, 0.3, 1],
      junk: [['低評級、少交易的企業債券', 'Low-rated, thinly traded corporate bond'], 4, 1.5, 1]
    };
    const F = [
      ['rr', ['實質無風險利率 %', 'Real risk-free rate %'], d(p.rr, 1.5)],
      ['inf', ['預期通脹（通脹溢價）%', 'Expected inflation (inflation premium) %'], d(p.inf, 2.5)],
      ['dp', ['違約風險溢價 %', 'Default risk premium %'], d(p.dp, 1)],
      ['lp', ['流動性溢價 %', 'Liquidity premium %'], d(p.lp, 0.3)],
      ['mp', ['到期溢價 %', 'Maturity premium %'], d(p.mp, 1)]
    ];
    el.innerHTML = head(L, p) + segBtns(L, 'pre', Object.keys(PRE).map((k) => [k, PRE[k][0]]), p.pre || 'corp') +
      `<div class="wf">${F.map(([k, lab, v]) => inp(L, `${id}-${k}`, lab, v, '0.1')).join('')}</div><div class="wr" aria-live="polite"></div><div class="hbs"></div>
      <p class="note2">${L(['按鍵只會改變三項風險溢價；實質無風險利率和通脹可以自行輸入。', 'The buttons set only the three risk premiums; type your own real rate and inflation.'])}</p>`;
    segClick(el, 'pre', (k) => {
      const [, dp, lp, mp] = PRE[k];
      el.querySelector(`#${id}-dp`).value = dp;
      el.querySelector(`#${id}-lp`).value = lp;
      el.querySelector(`#${id}-mp`).value = mp;
      calc();
    });
    function calc() {
      const v = {};
      F.forEach(([k]) => { v[k] = val(el, `${id}-${k}`); });
      const nomA = v.rr + v.inf, nomX = ((1 + v.rr / 100) * (1 + v.inf / 100) - 1) * 100;
      const prem = v.dp + v.lp + v.mp, req = nomA + prem;
      el.querySelector('.wr').innerHTML =
        fig(L, ['名義無風險利率（相加）', 'Nominal risk-free rate (added)'], pc(nomA)) +
        fig(L, ['名義無風險利率（相乘，費雪關係）', 'Nominal risk-free rate (multiplied, Fisher)'], pc(nomX, 3)) +
        fig(L, ['風險溢價合計', 'Risk premiums in total'], pc(prem)) +
        fig(L, ['要求回報', 'Required return'], pc(req));
      const rows = [
        [['實質無風險利率', 'Real risk-free rate'], 0, v.rr],
        [['＋ 通脹溢價', '+ Inflation premium'], v.rr, v.inf],
        [['＝ 名義無風險利率', '= Nominal risk-free rate'], 0, nomA, 1],
        [['＋ 違約風險溢價', '+ Default risk premium'], nomA, v.dp],
        [['＋ 流動性溢價', '+ Liquidity premium'], nomA + v.dp, v.lp],
        [['＋ 到期溢價', '+ Maturity premium'], nomA + v.dp + v.lp, v.mp],
        [['＝ 要求回報', '= Required return'], 0, req, 1]
      ];
      const lo = Math.min(0, ...rows.map(([, a, b]) => Math.min(a, a + b))), hi = Math.max(0.1, ...rows.map(([, a, b]) => Math.max(a, a + b)));
      const P = (x) => ((x - lo) / (hi - lo)) * 100;
      el.querySelector('.hbs').innerHTML = rows.map(([lab, a, b, tot]) => {
        const x0 = P(Math.min(a, a + b)), x1 = P(Math.max(a, a + b));
        return `<div class="hb"><span class="k">${L(lab)}</span><span class="t"><i class="${tot ? 's' : b < 0 ? 'n' : ''}" style="left:${x0.toFixed(2)}%;width:${Math.max(0.5, x1 - x0).toFixed(2)}%"></i></span><b>${pc(b)}</b></div>`;
      }).join('');
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
  };

  /* means: arithmetic, geometric, trimmed and winsorised means of returns; or the harmonic mean of
     prices bought with the same amount each time (cost averaging).
     params: { mode: 'ret' | 'px', only (hide the switch), ret: [% returns], px: [prices], amt, cut (% cut, both ends together) } */
  W.means = function (el, p, h) {
    const { L } = h;
    const id = nid();
    let mode = p.mode || 'ret';
    const ret = p.ret || [12, -8, 25, 4, -30, 18, 9, 3, 15, 41];
    const px = p.px || [20, 25, 16, 32, 25];
    el.innerHTML = head(L, p) + (p.only ? '' : segBtns(L, 'md', [['ret', ['回報的平均', 'Averaging returns']], ['px', ['定額買入的平均成本', 'Cost of fixed-amount buys']]], mode)) +
      `<div data-mp="ret"><div class="wf wf1">${textIn(L, id + '-r', ['每期回報 %', 'Return each period %'], ret)}</div>
      <label for="${id}-c" class="rg"><span>${L(['截尾 / 縮尾的比例（兩端合計）', 'Share trimmed or winsorised (both ends together)'])} = <b data-cut></b></span><input id="${id}-c" type="range" min="0" max="40" step="10" value="${d(p.cut, 20)}"></label></div>
      <div data-mp="px"><div class="wf wf1">${textIn(L, id + '-p', ['每次買入時的價格', 'Price at each purchase'], px)}</div>
      <div class="wf">${inp(L, id + '-a', ['每次投入的金額', 'Amount invested each time'], d(p.amt, 1000), '100', 'min="1"')}</div></div>
      <p class="note2">${L(EDIT)}</p><div class="wr" aria-live="polite"></div><div class="chw"></div><div data-lg></div>`;
    if (!p.only) segClick(el, 'md', (k) => { mode = k; calc(); });
    function calc() {
      show(el, 'data-mp', mode);
      const box = el.querySelector('.wr'), cb = el.querySelector('.chw'), lg = el.querySelector('[data-lg]');
      const W0 = cw(el);
      if (mode === 'ret') {
        const r = parse(el.querySelector(`#${id}-r`).value);
        const cut = clamp(val(el, id + '-c'), 0, 40);
        el.querySelector('[data-cut]').textContent = cut + '%';
        const n = r.length;
        if (!n) { box.innerHTML = ''; cb.innerHTML = ''; lg.innerHTML = ''; h.tag(el); return; }
        const am = mean(r);
        const ok = r.every((x) => x > -100);
        const gr = r.reduce((s, x) => s * (1 + x / 100), 1);
        const gm = ok ? (Math.pow(gr, 1 / n) - 1) * 100 : NaN;
        const k = Math.floor(n * cut / 200);
        const s = r.slice().sort((a, b) => a - b);
        const tm = 2 * k < n ? mean(s.slice(k, n - k)) : NaN;
        const wm = 2 * k < n ? mean(s.map((x, i) => (i < k ? s[k] : i >= n - k ? s[n - k - 1] : x))) : NaN;
        box.innerHTML =
          fig(L, ['算術平均數', 'Arithmetic mean'], pc(am)) +
          fig(L, ['幾何平均數（每期複合回報）', 'Geometric mean (compound return a period)'], pc(gm)) +
          fig(L, [`截尾平均數（兩端各去掉 ${k} 個）`, `Trimmed mean (${k} dropped at each end)`], pc(tm)) +
          fig(L, [`縮尾平均數（兩端各 ${k} 個改為相鄰值）`, `Winsorised mean (${k} at each end replaced)`], pc(wm)) +
          fig(L, ['100 元在最後一期完結時的價值', '$100 at the end of the last period'], ok ? money(100 * gr, 2) : '—');
        const yy = nice(Math.min(0, ...r), Math.max(0, ...r), 4);
        const lines = [{ pts: [[0.5, am], [n + 0.5, am]], c: 'l1' }];
        if (Number.isFinite(gm)) lines.push({ pts: [[0.5, gm], [n + 0.5, gm]], c: 'l2' });
        cb.innerHTML = chart({ w: W0, x: [0.5, n + 0.5], y: [yy.lo, yy.hi], yt: yy.t, yf: pf1, xt: iticks(1, n, 12), zero: true, areas: r.map((x, i) => ({ pts: rect(i + 0.62, i + 1.38, 0, x), c: x < 0 ? 'a3' : 'a1' })), lines });
        lg.innerHTML = legend(L, [['a1', ['每期回報', 'Return each period']], ['k1', ['算術平均數', 'Arithmetic mean']], ['k2', ['幾何平均數', 'Geometric mean']]]);
      } else {
        const P = parse(el.querySelector(`#${id}-p`).value).filter((x) => x > 0);
        const amt = Math.max(1, val(el, id + '-a'));
        const n = P.length;
        if (!n) { box.innerHTML = ''; cb.innerHTML = ''; lg.innerHTML = ''; h.tag(el); return; }
        const am = mean(P), sh = sum(P.map((x) => amt / x)), hm = n / sum(P.map((x) => 1 / x));
        box.innerHTML =
          fig(L, ['價格的算術平均數', 'Arithmetic mean of the prices'], money(am, 2)) +
          fig(L, ['價格的調和平均數 = 每股平均成本', 'Harmonic mean = average cost a share'], money(hm, 2)) +
          fig(L, ['買入的股數', 'Shares bought'], fmt(sh, 2)) +
          fig(L, ['投入總額', 'Total invested'], money(amt * n));
        const yy = nice(0, Math.max(...P), 4);
        cb.innerHTML = chart({ w: W0, x: [0.5, n + 0.5], y: [0, yy.hi], yt: yy.t, yf: (v) => '$' + fmt(v, whole(v) ? 0 : 1), xt: iticks(1, n, 12), areas: P.map((x, i) => ({ pts: rect(i + 0.62, i + 1.38, 0, x), c: 'a2' })), lines: [{ pts: [[0.5, am], [n + 0.5, am]], c: 'l1' }, { pts: [[0.5, hm], [n + 0.5, hm]], c: 'l2' }] });
        lg.innerHTML = legend(L, [['a2', ['每次的買入價', 'Price at each buy']], ['k1', ['算術平均價', 'Arithmetic mean price']], ['k2', ['調和平均價（平均成本）', 'Harmonic mean (average cost)']]]);
      }
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
    onWidth(el, calc);
  };

  /* retconv: one holding's return measured several ways.
     params: { p0, p1, inc, days, infl (%), tax (%), lev (% of the cost borrowed), rd (borrowing rate %) } */
  W.retconv = function (el, p, h) {
    const { L } = h;
    const id = nid();
    el.innerHTML = head(L, p) +
      `<div class="wf">${inp(L, id + '-a', ['買入價', 'Purchase price'], d(p.p0, 50), '0.5', 'min="0.01"')}${inp(L, id + '-b', ['賣出價', 'Sale price'], d(p.p1, 54), '0.5', 'min="0"')}${inp(L, id + '-i', ['期內收到的股息或利息', 'Dividends or interest received'], d(p.inc, 1), '0.1', 'min="0"')}${inp(L, id + '-d', ['持有日數', 'Days held'], d(p.days, 200), '1', 'min="1"')}${inp(L, id + '-f', ['每年通脹 %', 'Inflation a year %'], d(p.infl, 2.5), '0.1')}${inp(L, id + '-t', ['稅率（收入和資本增值）%', 'Tax rate (income and gains) %'], d(p.tax, 25), '1', 'min="0" max="100"')}${inp(L, id + '-l', ['借款佔買入成本 %', 'Borrowed share of the cost %'], d(p.lev, 40), '5', 'min="0" max="90"')}${inp(L, id + '-r', ['借款年利率 %', 'Borrowing rate a year %'], d(p.rd, 6), '0.25', 'min="0"')}</div>
      <div class="wr" aria-live="polite"></div>
      <p class="note2">${L(['簡化假設：持有期完結時一次過賣出；稅只計盈利，虧損不計稅；一年以 365 日計；槓桿回報已扣借款利息，未扣稅。', 'Simplifying assumptions: the holding is sold once at the end; only gains are taxed; a year is 365 days; the leveraged return is after interest but before tax.'])}</p>`;
    function calc() {
      const p0 = Math.max(0.01, val(el, id + '-a')), p1 = val(el, id + '-b'), inc = val(el, id + '-i'), days = Math.max(1, val(el, id + '-d'));
      const inf = val(el, id + '-f') / 100, tax = clamp(val(el, id + '-t'), 0, 100) / 100, f = clamp(val(el, id + '-l'), 0, 95) / 100, rd = val(el, id + '-r') / 100;
      const pr = (p1 - p0) / p0, ir = inc / p0, hpr = pr + ir, yrs = days / 365;
      const ann = hpr > -1 ? Math.pow(1 + hpr, 1 / yrs) - 1 : NaN;
      const cc = hpr > -1 ? Math.log(1 + hpr) : NaN;
      const at = hpr > 0 ? hpr * (1 - tax) : hpr;
      const real = Number.isFinite(ann) ? (1 + ann) / (1 + inf) - 1 : NaN;
      const lev = (hpr - f * rd * yrs) / (1 - f);
      const P = (x) => spc(x * 100);
      el.querySelector('.wr').innerHTML =
        fig(L, ['價格回報', 'Price return'], P(pr), tone(pr)) +
        fig(L, ['收入回報', 'Income return'], P(ir)) +
        fig(L, ['持有期回報 = 總回報', 'Holding period return = total return'], P(hpr), tone(hpr)) +
        fig(L, [`年化回報（${fmt(days, 0)} 日 → 1 年）`, `Annualised return (${fmt(days, 0)} days → 1 year)`], P(ann), tone(ann)) +
        fig(L, ['連續複利回報 ln(1 + R)', 'Continuously compounded, ln(1 + R)'], P(cc), tone(cc)) +
        fig(L, ['稅後持有期回報', 'After-tax holding period return'], P(at), tone(at)) +
        fig(L, ['實質年化回報（扣除通脹）', 'Real annualised return (after inflation)'], P(real), tone(real)) +
        fig(L, ['槓桿後的持有期回報', 'Leveraged holding period return'], P(lev), tone(lev));
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
  };

  /* fwdrate: the forward rate implied by two spot rates (cash flow additivity), and the
     arbitrage open when someone quotes that forward at another rate.
     params: { s1, s2 (% a year), q (quoted rate for year 2, %), amt } */
  W.fwdrate = function (el, p, h) {
    const { L } = h;
    const id = nid();
    el.innerHTML = head(L, p) +
      `<div class="wf">${inp(L, id + '-1', ['1 年期即期利率 %', '1-year spot rate %'], d(p.s1, 3), '0.1')}${inp(L, id + '-2', ['2 年期即期利率 %', '2-year spot rate %'], d(p.s2, 4), '0.1')}${inp(L, id + '-q', ['報價：1 年後起計的 1 年期利率 %', 'Quoted: 1-year rate starting in 1 year %'], d(p.q, 5.5), '0.1')}${inp(L, id + '-m', ['金額', 'Amount'], d(p.amt, 1000000), '100000', 'min="0"')}</div>
      <div class="wr" aria-live="polite"></div>
      <div class="tw"><table><thead><tr><th>${L(['做法', 'Route'])}</th><th>${L(['1 年後', 'After 1 year'])}</th><th>${L(['2 年後', 'After 2 years'])}</th></tr></thead><tbody data-fr="1"></tbody></table></div><p class="wl"></p>`;
    function calc() {
      const s1 = val(el, id + '-1') / 100, s2 = val(el, id + '-2') / 100, q = val(el, id + '-q') / 100, m = Math.max(0, val(el, id + '-m'));
      const f = (1 + s2) ** 2 / (1 + s1) - 1;
      const A2 = m * (1 + s2) ** 2, B1 = m * (1 + s1), B2 = B1 * (1 + f), Q2 = B1 * (1 + q);
      const gap = Q2 - A2;
      el.querySelector('.wr').innerHTML =
        fig(L, ['隱含遠期利率（1 年後起計的 1 年期）', 'Implied forward rate (1 year, starting in 1 year)'], pc(f * 100, 3)) +
        fig(L, ['報價減隱含遠期利率', 'Quote minus implied forward'], spc((q - f) * 100, 3)) +
        fig(L, ['2 年後的套利利潤', 'Arbitrage profit after 2 years'], money(Math.abs(gap)), Math.abs(gap) > 0.5 ? 'pos' : '');
      const rows = [
        [['甲：直接投資 2 年', 'A: invest for 2 years'], '—', money(A2)],
        [['乙：投資 1 年，再以隱含遠期利率投資 1 年', 'B: 1 year, then 1 more at the implied forward'], money(B1), money(B2)],
        [['丙：投資 1 年，再以報價利率投資 1 年', 'C: 1 year, then 1 more at the quoted rate'], money(B1), money(Q2)]
      ];
      el.querySelector('[data-fr]').innerHTML = rows.map(([lab, a, b]) => `<tr><td>${L(lab)}</td><td>${a}</td><td>${b}</td></tr>`).join('');
      const g = money(Math.abs(gap));
      el.querySelector('.wl').innerHTML = Math.abs(gap) < 0.5
        ? L(['報價等於隱含遠期利率，三種做法的結果一樣，沒有套利機會。', 'The quote equals the implied forward rate, so every route ends at the same value: no arbitrage.'])
        : gap > 0
          ? L([`報價高於隱含遠期利率：借入 2 年期資金，先投資 1 年，並約定 1 年後以報價利率借出。2 年後還清借款，淨賺 ${g}，期初不用投入任何本金。`, `The quote is above the implied forward: borrow for 2 years, invest for 1 year, and agree now to lend at the quoted rate in year 2. After repaying the loan you keep ${g}, with no money of your own at the start.`])
          : L([`報價低於隱含遠期利率：借入 1 年期資金並約定 1 年後以報價利率續借 1 年，同時把資金投資 2 年。2 年後還清借款，淨賺 ${g}，期初不用投入任何本金。`, `The quote is below the implied forward: borrow for 1 year, agree now to roll the loan for year 2 at the quoted rate, and invest for 2 years. After repaying you keep ${g}, with no money of your own at the start.`]);
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
  };

  /* binom: a one-period binomial option value, by replication and by risk-neutral probabilities.
     params: { type: 'call' | 'put', s0, up (%), dn (%), r (% for the period), k } */
  W.binom = function (el, p, h) {
    const { L } = h;
    const id = nid();
    let type = p.type || 'call';
    el.innerHTML = head(L, p) + segBtns(L, 'ty', [['call', ['認購期權', 'Call option']], ['put', ['認沽期權', 'Put option']]], type) +
      `<div class="wf">${inp(L, id + '-s', ['股價 S₀', 'Share price S₀'], d(p.s0, 50), '1', 'min="0.01"')}${inp(L, id + '-u', ['上升幅度 %', 'Up move %'], d(p.up, 20), '1', 'min="0"')}${inp(L, id + '-d', ['下跌幅度 %', 'Down move %'], d(p.dn, 15), '1', 'min="0" max="99"')}${inp(L, id + '-r', ['期內無風險利率 %', 'Risk-free rate for the period %'], d(p.r, 3), '0.25')}${inp(L, id + '-k', ['行使價 K', 'Exercise price K'], d(p.k, 50), '1', 'min="0"')}</div>
      <div class="chw"></div><div class="wr" aria-live="polite"></div><p class="wl"></p>`;
    segClick(el, 'ty', (k) => { type = k; calc(); });
    function calc() {
      const s0 = Math.max(0.01, val(el, id + '-s')), u = Math.max(0, val(el, id + '-u')) / 100, dn = clamp(val(el, id + '-d'), 0, 99) / 100, r = val(el, id + '-r') / 100, K = Math.max(0, val(el, id + '-k'));
      const su = s0 * (1 + u), sd = s0 * (1 - dn);
      const pay = (s) => (type === 'call' ? Math.max(0, s - K) : Math.max(0, K - s));
      const cu = pay(su), cd = pay(sd);
      const ok = su > sd && -dn < r && r < u;
      const delta = su > sd ? (cu - cd) / (su - sd) : NaN;
      const bond = (cu - delta * su) / (1 + r);
      const v1 = delta * s0 + bond;
      const q = u + dn > 0 ? (r + dn) / (u + dn) : NaN;
      const v2 = (q * cu + (1 - q) * cd) / (1 + r);
      const o = type === 'call' ? 'c' : 'p';
      el.querySelector('.wr').innerHTML =
        fig(L, ['對沖比率 Δ（每份期權對應的股數）', 'Hedge ratio Δ (shares per option)'], fmt(delta, 4)) +
        fig(L, [bond < 0 ? '複製組合：今天借入的金額' : '複製組合：今天投資在無風險資產的金額', bond < 0 ? 'Replication: amount borrowed today' : 'Replication: amount lent today'], money(Math.abs(bond), 2)) +
        fig(L, ['複製組合的價值 = 期權價值', 'Replicating portfolio = option value'], money(v1, 2)) +
        fig(L, ['風險中性上升機率 q', 'Risk-neutral up probability q'], fmt(q, 4)) +
        fig(L, ['以 q 折現的期權價值', 'Option value using q'], money(v2, 2));
      const w = Math.max(260, Math.min(cw(el), 620)), hh = 190, x0 = 12, xn = Math.max(160, w - 132);
      const mid = (x0 + 100 + xn) / 2;
      let s = `<svg class="ch" viewBox="0 0 ${w} ${hh}" width="${w}" height="${hh}" aria-hidden="true"><path class="br" d="M${x0 + 96} 95 L${xn - 10} 42 M${x0 + 96} 95 L${xn - 10} 148"/>`;
      const node = (x, y, a, b) => `<text class="nt" x="${x}" y="${y - 3}">${a}</text><text class="ns" x="${x}" y="${y + 15}">${b}</text>`;
      s += node(x0, 95, `S₀ ${fmt(s0, 2)}`, `${o}₀ ${fmt(v2, 2)}`) + node(xn, 42, `S⁺ ${fmt(su, 2)}`, `${o}⁺ ${fmt(cu, 2)}`) + node(xn, 148, `S⁻ ${fmt(sd, 2)}`, `${o}⁻ ${fmt(cd, 2)}`);
      s += `<text class="ns" x="${mid}" y="54" text-anchor="middle">q = ${fmt(q, 3)}</text><text class="ns" x="${mid}" y="146" text-anchor="middle">1 − q = ${fmt(1 - q, 3)}</text></svg>`;
      el.querySelector('.chw').innerHTML = s;
      el.querySelector('.wl').innerHTML = ok ? '' : `<span class="vbad">${L(['無套利條件不成立：期內無風險利率必須介乎下跌回報和上升回報之間，否則買賣股票和借貸就可以套利，結果沒有意義。', 'The no-arbitrage condition fails: the period’s risk-free rate must lie between the down and up returns, or trading the share and borrowing would give an arbitrage, so the result means nothing.'])}</span>`;
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
    onWidth(el, calc);
  };

  /* impl: returns implied by market prices.
     params: { tab: 'ytm' | 'r' | 'g', only, price, cpn (%), years, freq, sp, d1, g (%), r (%) } */
  W.impl = function (el, p, h) {
    const { L } = h;
    const id = nid();
    let tab = p.tab || 'ytm';
    el.innerHTML = head(L, p) + (p.only ? '' : segBtns(L, 'tb', [['ytm', ['債券：到期孳息率', 'Bond: yield to maturity']], ['r', ['股票：要求回報', 'Share: required return']], ['g', ['股票：隱含增長率', 'Share: implied growth']]], tab)) +
      `<div class="wf" data-tp="ytm">${inp(L, id + '-bp', ['債券價格（每 100 面值）', 'Bond price (per 100 of face value)'], d(p.price, 95), '0.25', 'min="1"')}${inp(L, id + '-c', ['票面利率 %', 'Annual coupon rate %'], d(p.cpn, 4), '0.25', 'min="0"')}${inp(L, id + '-n', ['距離到期的年數', 'Years to maturity'], d(p.years, 5), '1', 'min="1" max="50"')}${inp(L, id + '-f', ['每年付息次數', 'Coupons a year'], d(p.freq, 1), '1', 'min="1" max="12"')}</div>
      <div class="wf" data-tp="r">${inp(L, id + '-sp', ['股價 P₀', 'Share price P₀'], d(p.sp, 40), '1', 'min="0.01"')}${inp(L, id + '-d1', ['下一年股息 D₁', 'Next year’s dividend D₁'], d(p.d1, 2), '0.1', 'min="0"')}${inp(L, id + '-g', ['股息的長期增長率 %', 'Long-run dividend growth %'], d(p.g, 5), '0.25')}</div>
      <div class="wf" data-tp="g">${inp(L, id + '-sp2', ['股價 P₀', 'Share price P₀'], d(p.sp, 40), '1', 'min="0.01"')}${inp(L, id + '-d12', ['下一年股息 D₁', 'Next year’s dividend D₁'], d(p.d1, 2), '0.1', 'min="0"')}${inp(L, id + '-r', ['投資者的要求回報 %', 'Investors’ required return %'], d(p.r, 9), '0.25')}</div>
      <div class="wr" aria-live="polite"></div>`;
    if (!p.only) segClick(el, 'tb', (k) => { tab = k; calc(); });
    function calc() {
      show(el, 'data-tp', tab);
      const box = el.querySelector('.wr');
      if (tab === 'ytm') {
        const P = Math.max(1, val(el, id + '-bp')), c = Math.max(0, val(el, id + '-c')), f = clamp(Math.round(val(el, id + '-f')), 1, 12), N = clamp(Math.round(val(el, id + '-n') * f), 1, 600);
        const price = (y) => { let s = 0; for (let t = 1; t <= N; t++) s += (c / f) / Math.pow(1 + y / f, t); return s + 100 / Math.pow(1 + y / f, N); };
        let lo = -0.95 * f, hi = 5;
        for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (price(m) > P) lo = m; else hi = m; }
        const y = (lo + hi) / 2;
        box.innerHTML =
          fig(L, ['到期孳息率（年率）', 'Yield to maturity (stated annual rate)'], pc(y * 100, 3)) +
          fig(L, ['實際年利率（計及每年付息次數）', 'Effective annual return'], pc((Math.pow(1 + y / f, f) - 1) * 100, 3)) +
          fig(L, ['當期孳息率（票息 ÷ 價格）', 'Current yield (coupon ÷ price)'], pc(c / P * 100, 3)) +
          fig(L, [P < 100 ? '折價債券：孳息率高於票面利率' : P > 100 ? '溢價債券：孳息率低於票面利率' : '平價債券：孳息率等於票面利率', P < 100 ? 'Discount bond: yield above the coupon rate' : P > 100 ? 'Premium bond: yield below the coupon rate' : 'Par bond: yield equals the coupon rate'], fmt(P, 2));
      } else if (tab === 'r') {
        const P = Math.max(0.01, val(el, id + '-sp')), D = val(el, id + '-d1'), g = val(el, id + '-g') / 100;
        const dy = D / P;
        box.innerHTML =
          fig(L, ['股息率 D₁ ÷ P₀', 'Dividend yield D₁ ÷ P₀'], pc(dy * 100)) +
          fig(L, ['＋ 增長率 g', '+ Growth rate g'], pc(g * 100)) +
          fig(L, ['＝ 隱含的要求回報 r', '= Implied required return r'], pc((dy + g) * 100));
      } else {
        const P = Math.max(0.01, val(el, id + '-sp2')), D = val(el, id + '-d12'), r = val(el, id + '-r') / 100;
        const dy = D / P;
        box.innerHTML =
          fig(L, ['要求回報 r', 'Required return r'], pc(r * 100)) +
          fig(L, ['− 股息率 D₁ ÷ P₀', '− Dividend yield D₁ ÷ P₀'], pc(dy * 100)) +
          fig(L, ['＝ 市場價格隱含的增長率 g', '= Growth implied by the price, g'], pc((r - dy) * 100), tone(r - dy));
      }
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
  };

  /* pairs: covariance and correlation of two series, or a simple linear regression of Y on X
     with ANOVA, a forecast and its prediction interval.
     params: { mode: 'corr' | 'reg', x: [], y: [], xn, yn: [zh,en] labels, unit ('%' default), x0, capm (label b0 as alpha, b1 as beta), view: 'fit' | 'res' } */
  W.pairs = function (el, p, h) {
    const { L } = h;
    const id = nid();
    const reg = p.mode === 'reg';
    const u = p.unit == null ? '%' : p.unit;
    const xn = p.xn || ['X', 'X'], yn = p.yn || ['Y', 'Y'];
    let view = p.view || 'fit';
    el.innerHTML = head(L, p) +
      `<div class="wf wf1">${textIn(L, id + '-x', xn, p.x)}${textIn(L, id + '-y', yn, p.y)}</div>` +
      (reg ? `<div class="wf">${inp(L, id + '-x0', ['用來預測的 X 值', 'X value for the forecast'], d(p.x0, 0), '0.5')}</div>` : '') +
      `<p class="note2">${L(['兩行要有同樣數目的數字，用逗號分隔；可以自行修改。', 'Both lines need the same count of numbers, separated by commas; edit them freely.'])}</p>` +
      (reg ? segBtns(L, 'vw', [['fit', ['散點圖與迴歸線', 'Scatter and fitted line']], ['res', ['殘差圖', 'Residual plot']]], view) : '') +
      `<div class="chw"></div><div data-lg></div><div class="wr" aria-live="polite"></div>` +
      (reg ? `<div class="tw"><table><thead><tr><th>ANOVA</th><th>${L(['自由度', 'df'])}</th><th>${L(['平方和', 'Sum of squares'])}</th><th>${L(['均方', 'Mean square'])}</th></tr></thead><tbody data-av="1"></tbody></table></div>` : '');
    if (reg) segClick(el, 'vw', (k) => { view = k; calc(); });
    function calc() {
      const X = parse(el.querySelector(`#${id}-x`).value), Y = parse(el.querySelector(`#${id}-y`).value);
      const box = el.querySelector('.wr'), cb = el.querySelector('.chw'), lg = el.querySelector('[data-lg]');
      const n = X.length;
      if (n < 3 || Y.length !== n) {
        box.innerHTML = fig(L, ['數據有問題', 'Check the data'], L(['兩行的數目要相同，最少 3 對', 'Equal counts, at least 3 pairs']));
        cb.innerHTML = ''; lg.innerHTML = '';
        if (reg) el.querySelector('[data-av]').innerHTML = '';
        h.tag(el);
        return;
      }
      const mx = mean(X), my = mean(Y);
      let sxx = 0, syy = 0, sxy = 0;
      X.forEach((x, i) => { sxx += (x - mx) ** 2; syy += (Y[i] - my) ** 2; sxy += (x - mx) * (Y[i] - my); });
      const df = n - 2, W0 = cw(el);
      const fx = (v) => fmt(v, whole(v) ? 0 : 1) + u;
      if (!reg) {
        const cov = sxy / (n - 1), sx = Math.sqrt(sxx / (n - 1)), sy = Math.sqrt(syy / (n - 1));
        const r = sxx > 0 && syy > 0 ? sxy / Math.sqrt(sxx * syy) : NaN;
        const t = Math.abs(r) < 1 ? r * Math.sqrt(df) / Math.sqrt(1 - r * r) : NaN;
        const pv = Number.isFinite(t) ? 2 * (1 - tcdf(Math.abs(t), df)) : 0;
        box.innerHTML =
          fig(L, ['樣本協方差', 'Sample covariance'], fmt(cov, 2) + (u === '%' ? '%²' : '')) +
          fig(L, [`標準差：${xn[0]}`, `SD: ${xn[1]}`], fmt(sx, 2) + u) +
          fig(L, [`標準差：${yn[0]}`, `SD: ${yn[1]}`], fmt(sy, 2) + u) +
          fig(L, ['相關係數 r = 協方差 ÷ (標準差 × 標準差)', 'Correlation r = covariance ÷ (SD × SD)'], fmt(r, 3), tone(r)) +
          fig(L, [`檢驗 ρ = 0 的 t 值（自由度 ${df}）`, `t-statistic for ρ = 0 (df ${df})`], fmt(t, 2)) +
          fig(L, ['雙尾 p 值', 'Two-tailed p-value'], fmt(pv, 4));
        const xx = nice(Math.min(...X), Math.max(...X), 5), yy = nice(Math.min(...Y), Math.max(...Y), 4);
        cb.innerHTML = chart({ w: W0, x: [xx.lo, xx.hi], y: [yy.lo, yy.hi], xt: xx.t, yt: yy.t, xf: fx, yf: fx, zero: true, vx: [{ x: mx }], hy: [{ y: my }], dots: X.map((x, i) => ({ x, y: Y[i], c: 'd2 op', r: 5.5 })) });
        lg.innerHTML = legend(L, [['d2', [`每一點是一對數據（橫軸：${xn[0]}）`, `Each dot is one pair (across: ${xn[1]})`]], ['vx', ['虛線：兩者的平均數', 'Dashed: the two means']]]);
      } else {
        const b1 = sxx > 0 ? sxy / sxx : NaN, b0 = my - b1 * mx;
        const res = Y.map((y, i) => y - (b0 + b1 * X[i]));
        const sse = sum(res.map((e) => e * e)), sst = syy, ssr = Math.max(0, sst - sse);
        const r2 = sst > 0 ? ssr / sst : NaN, mse = df > 0 ? sse / df : NaN, see = Math.sqrt(mse), F = mse > 0 ? ssr / mse : NaN;
        const sb1 = see / Math.sqrt(sxx), tb1 = b1 / sb1, pb1 = 2 * (1 - tcdf(Math.abs(tb1), df));
        const sb0 = see * Math.sqrt(1 / n + mx * mx / sxx), tb0 = b0 / sb0;
        const x0 = val(el, id + '-x0'), y0 = b0 + b1 * x0, tc = tinv(0.975, df);
        const sf = (x) => see * Math.sqrt(1 + 1 / n + (x - mx) ** 2 / sxx);
        const capm = !!p.capm;
        box.innerHTML =
          fig(L, capm ? ['α（截距）', 'Alpha (intercept)'] : ['截距 b₀', 'Intercept b₀'], fmt(b0, 3) + u) +
          fig(L, capm ? ['β（斜率）', 'Beta (slope)'] : ['斜率 b₁', 'Slope b₁'], fmt(b1, 3)) +
          fig(L, ['決定係數 R²', 'Coefficient of determination R²'], fmt(r2, 3)) +
          fig(L, ['估計標準誤 SEE', 'Standard error of estimate (SEE)'], fmt(see, 3) + u) +
          fig(L, [`截距的 t 值（自由度 ${df}）`, `t-statistic of the intercept (df ${df})`], fmt(tb0, 2)) +
          fig(L, [`斜率的 t 值（自由度 ${df}）`, `t-statistic of the slope (df ${df})`], fmt(tb1, 2)) +
          fig(L, ['斜率的雙尾 p 值', 'Two-tailed p-value of the slope'], fmt(pb1, 4)) +
          fig(L, ['F 統計量 = MSR ÷ MSE', 'F-statistic = MSR ÷ MSE'], fmt(F, 2)) +
          fig(L, [`X = ${fmt(x0, 2)} 時的預測值`, `Forecast at X = ${fmt(x0, 2)}`], fmt(y0, 2) + u) +
          fig(L, ['95% 預測區間', '95% prediction interval'], `${fmt(y0 - tc * sf(x0), 2)}${u} ${L(['至', 'to'])} ${fmt(y0 + tc * sf(x0), 2)}${u}`);
        el.querySelector('[data-av]').innerHTML = [[['迴歸', 'Regression'], 1, ssr, ssr], [['殘差', 'Residual'], df, sse, mse], [['總計', 'Total'], n - 1, sst, NaN]]
          .map(([lab, a, b, c]) => `<tr><td>${L(lab)}</td><td>${a}</td><td>${fmt(b, 2)}</td><td>${Number.isFinite(c) ? fmt(c, 2) : '—'}</td></tr>`).join('');
        if (view === 'fit') {
          const xx = nice(Math.min(...X, x0), Math.max(...X, x0), 5);
          const grid = Array.from({ length: 41 }, (_, i) => xx.lo + (xx.hi - xx.lo) * i / 40);
          const up = grid.map((x) => [x, b0 + b1 * x + tc * sf(x)]), dn = grid.map((x) => [x, b0 + b1 * x - tc * sf(x)]);
          const ys = Y.concat(up.map((q) => q[1]), dn.map((q) => q[1]));
          const yy = nice(Math.min(...ys), Math.max(...ys), 4);
          cb.innerHTML = chart({ w: W0, x: [xx.lo, xx.hi], y: [yy.lo, yy.hi], xt: xx.t, yt: yy.t, xf: fx, yf: fx, zero: true, areas: [{ pts: band(dn, up), c: 'a2' }], lines: [{ pts: [[xx.lo, b0 + b1 * xx.lo], [xx.hi, b0 + b1 * xx.hi]], c: 'l1' }], dots: X.map((x, i) => ({ x, y: Y[i], c: 'd2 op', r: 5.5 })).concat([{ x: x0, y: y0, c: 'd3', r: 6.5 }]) });
          lg.innerHTML = legend(L, [['d2', ['數據點', 'Data points']], ['k1', ['迴歸線', 'Fitted line']], ['a2', ['95% 預測區間', '95% prediction interval']], ['d3', ['預測值', 'Forecast']]]);
        } else {
          const xx = nice(Math.min(...X), Math.max(...X), 5), rr = nice(Math.min(0, ...res), Math.max(0, ...res), 4);
          cb.innerHTML = chart({ w: W0, x: [xx.lo, xx.hi], y: [rr.lo, rr.hi], xt: xx.t, yt: rr.t, xf: fx, yf: fx, zero: true, dots: X.map((x, i) => ({ x, y: res[i], c: 'd3 op', r: 5.5 })) });
          lg.innerHTML = legend(L, [['d3', ['殘差 = 實際值 − 迴歸線上的值', 'Residual = actual − fitted']]]);
        }
      }
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
    onWidth(el, calc);
  };

  /* scen: expected returns, standard deviations, covariance and correlation from a scenario table.
     params: { rows: [{ n:[zh,en], p (%), a, b (returns %) }], an, bn: [zh,en] column headings } */
  W.scen = function (el, p, h) {
    const { L, T } = h;
    const id = nid();
    const R = p.rows || [{ n: ['擴張', 'Expansion'], p: 30, a: 18, b: 2 }, { n: ['平穩', 'Steady growth'], p: 50, a: 8, b: 6 }, { n: ['衰退', 'Recession'], p: 20, a: -12, b: 5 }];
    const an = p.an || ['股票基金回報 %', 'Equity fund return %'], bn = p.bn || ['債券基金回報 %', 'Bond fund return %'];
    const cell = (i, k, v) => `<td><input id="${id}-${k}${i}" type="number" value="${v}" step="1" inputmode="decimal" aria-label="${T(R[i].n)} ${k}"></td>`;
    el.innerHTML = head(L, p) +
      `<div class="tw"><table><thead><tr><th>${L(['情景', 'Scenario'])}</th><th>${L(['機率 %', 'Probability %'])}</th><th>${L(an)}</th><th>${L(bn)}</th></tr></thead><tbody>${R.map((r, i) => `<tr><td>${L(r.n)}</td>${cell(i, 'p', r.p)}${cell(i, 'a', r.a)}${cell(i, 'b', r.b)}</tr>`).join('')}</tbody></table></div>
      <div class="wr" aria-live="polite"></div><p class="wl"></p>`;
    function calc() {
      const P = R.map((_, i) => val(el, `${id}-p${i}`) / 100), A = R.map((_, i) => val(el, `${id}-a${i}`)), B = R.map((_, i) => val(el, `${id}-b${i}`));
      const tot = sum(P);
      const ea = sum(P.map((q, i) => q * A[i])), eb = sum(P.map((q, i) => q * B[i]));
      const va = sum(P.map((q, i) => q * (A[i] - ea) ** 2)), vb = sum(P.map((q, i) => q * (B[i] - eb) ** 2));
      const cv = sum(P.map((q, i) => q * (A[i] - ea) * (B[i] - eb)));
      const rho = va > 0 && vb > 0 ? cv / Math.sqrt(va * vb) : NaN;
      const na = an[0].replace(/回報 %$/, ''), nb = bn[0].replace(/回報 %$/, ''), ea2 = an[1].replace(/ return %$/, ''), eb2 = bn[1].replace(/ return %$/, '');
      el.querySelector('.wr').innerHTML =
        fig(L, [`預期回報：${na}`, `Expected return: ${ea2}`], pc(ea)) +
        fig(L, [`預期回報：${nb}`, `Expected return: ${eb2}`], pc(eb)) +
        fig(L, [`標準差：${na}`, `SD: ${ea2}`], pc(Math.sqrt(va))) +
        fig(L, [`標準差：${nb}`, `SD: ${eb2}`], pc(Math.sqrt(vb))) +
        fig(L, ['協方差', 'Covariance'], fmt(cv, 2) + '%²', tone(cv)) +
        fig(L, ['相關係數', 'Correlation'], fmt(rho, 3), tone(rho));
      el.querySelector('.wl').innerHTML = Math.abs(tot - 1) > 1e-6 ? `<span class="vbad">${L([`機率合計是 ${fmt(tot * 100, 1)}%，應該是 100%。`, `The probabilities add up to ${fmt(tot * 100, 1)}%; they should total 100%.`])}</span>` : '';
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
  };

  /* tree: conditional expected returns in two states of the economy and the total probability rule.
     params: { p (% chance of state 1), s: [{ n:[zh,en], hi, lo (returns %), q (% chance of hi) } × 2] } */
  W.tree = function (el, p, h) {
    const { L } = h;
    const id = nid();
    const S = p.s || [{ n: ['經濟擴張', 'Expansion'], hi: 20, lo: 5, q: 70 }, { n: ['經濟衰退', 'Recession'], hi: 5, lo: -15, q: 40 }];
    el.innerHTML = head(L, p) +
      `<div class="wf">${inp(L, id + '-p', [`S1（${S[0].n[0]}）的機率 %`, `Chance of S1 (${S[0].n[1].toLowerCase()}) %`], d(p.p, 60), '5', 'min="0" max="100"')}${S.map((s, i) => inp(L, `${id}-h${i}`, [`S${i + 1}：較好結果的回報 %`, `S${i + 1}: better outcome %`], s.hi, '1') + inp(L, `${id}-q${i}`, [`S${i + 1}：較好結果的條件機率 %`, `S${i + 1}: chance of the better outcome %`], s.q, '5', 'min="0" max="100"') + inp(L, `${id}-l${i}`, [`S${i + 1}：較差結果的回報 %`, `S${i + 1}: worse outcome %`], s.lo, '1')).join('')}</div>
      <div class="chw"></div><p class="note2">${L([`S1 = ${S[0].n[0]}，S2 = ${S[1].n[0]}。每個末端顯示回報和聯合機率 p。`, `S1 = ${S[0].n[1]}, S2 = ${S[1].n[1]}. Each end shows a return and its joint probability p.`])}</p>
      <div class="wr" aria-live="polite"></div>`;
    function calc() {
      const p1 = clamp(val(el, id + '-p'), 0, 100) / 100, pr = [p1, 1 - p1];
      const st = S.map((_, i) => ({ hi: val(el, `${id}-h${i}`), q: clamp(val(el, `${id}-q${i}`), 0, 100) / 100, lo: val(el, `${id}-l${i}`) }));
      st.forEach((s) => { s.e = s.q * s.hi + (1 - s.q) * s.lo; s.v = s.q * (s.hi - s.e) ** 2 + (1 - s.q) * (s.lo - s.e) ** 2; });
      const E = pr[0] * st[0].e + pr[1] * st[1].e;
      const leaves = [];
      st.forEach((s, i) => { leaves.push({ r: s.hi, q: s.q, jp: pr[i] * s.q }, { r: s.lo, q: 1 - s.q, jp: pr[i] * (1 - s.q) }); });
      const V = sum(leaves.map((x) => x.jp * (x.r - E) ** 2));
      el.querySelector('.wr').innerHTML =
        fig(L, ['E(R | S1)', 'E(R | S1)'], pc(st[0].e)) +
        fig(L, ['E(R | S2)', 'E(R | S2)'], pc(st[1].e)) +
        fig(L, ['E(R) = P(S1)E(R | S1) + P(S2)E(R | S2)', 'E(R) = P(S1)E(R | S1) + P(S2)E(R | S2)'], pc(E)) +
        fig(L, ['條件標準差 σ(R | S1)', 'Conditional SD σ(R | S1)'], pc(Math.sqrt(st[0].v))) +
        fig(L, ['條件標準差 σ(R | S2)', 'Conditional SD σ(R | S2)'], pc(Math.sqrt(st[1].v))) +
        fig(L, ['無條件標準差 σ(R)', 'Unconditional SD σ(R)'], pc(Math.sqrt(V)));
      const w = Math.max(260, Math.min(cw(el), 620)), hh = 224, x0 = 10, x1 = Math.round(w * 0.36), x2 = Math.round(w * 0.64);
      const ys = [62, 162], yl = [28, 94, 130, 196];
      let s = `<svg class="ch" viewBox="0 0 ${w} ${hh}" width="${w}" height="${hh}" aria-hidden="true"><path class="br" d="M${x0 + 8} 112 L${x1 - 18} ${ys[0]} M${x0 + 8} 112 L${x1 - 18} ${ys[1]}` +
        yl.map((y, j) => ` M${x1 + 18} ${ys[j < 2 ? 0 : 1]} L${x2 - 8} ${y - 4}`).join('') + `"/><circle class="dt" cx="${x0 + 4}" cy="112" r="4"/>`;
      s += ys.map((y, i) => `<text class="nt" x="${x1}" y="${y + 5}" text-anchor="middle">S${i + 1}</text>`).join('');
      s += `<text class="ns" x="${(x0 + x1) / 2}" y="${(112 + ys[0]) / 2 - 8}" text-anchor="middle">${fmt(pr[0], 2)}</text><text class="ns" x="${(x0 + x1) / 2}" y="${(112 + ys[1]) / 2 + 20}" text-anchor="middle">${fmt(pr[1], 2)}</text>`;
      leaves.forEach((lf, j) => {
        const y = yl[j], sy = ys[j < 2 ? 0 : 1], mx2 = (x1 + 18 + x2 - 8) / 2, my2 = (sy + y - 4) / 2;
        s += `<text class="ns" x="${mx2}" y="${j % 2 ? my2 + 18 : my2 - 8}" text-anchor="middle">${fmt(lf.q, 2)}</text><text class="nt" x="${x2}" y="${y - 3}">${spc(lf.r, 0)}</text><text class="ns" x="${x2}" y="${y + 14}">p = ${fmt(lf.jp, 3)}</text>`;
      });
      el.querySelector('.chw').innerHTML = s + '</svg>';
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
    onWidth(el, calc);
  };

  /* bayes: updating a prior probability after a signal, shown as 100 equally likely cases.
     params: { prior, hit, fa (all %), la, lh, lf (input labels), cats: [4 × [zh,en]], outs: [3 × [zh,en]] } */
  W.bayes = function (el, p, h) {
    const { L } = h;
    const id = nid();
    const la = p.la || ['先驗機率：公司削減股息 %', 'Prior: the company cuts its dividend %'];
    const lh = p.lh || ['會削減股息時，分析員下調評級的機率 %', 'Chance of a downgrade if it will cut %'];
    const lf = p.lf || ['不會削減股息時，仍然下調評級的機率 %', 'Chance of a downgrade if it will not cut %'];
    const cats = p.cats || [['會削減，有下調', 'Cut, downgraded'], ['會削減，沒有下調', 'Cut, no downgrade'], ['不會削減，有下調', 'No cut, downgraded'], ['不會削減，沒有下調', 'No cut, no downgrade']];
    const outs = p.outs || [['出現下調的總機率', 'Overall chance of a downgrade'], ['看到下調後，會削減股息的機率', 'Chance of a cut, given a downgrade'], ['沒有下調時，會削減股息的機率', 'Chance of a cut, given no downgrade']];
    el.innerHTML = head(L, p) +
      `<div class="wf">${inp(L, id + '-a', la, d(p.prior, 20), '1', 'min="0" max="100"')}${inp(L, id + '-h', lh, d(p.hit, 70), '1', 'min="0" max="100"')}${inp(L, id + '-f', lf, d(p.fa, 10), '1', 'min="0" max="100"')}</div>
      <div class="wr" aria-live="polite"></div><div class="chw"></div>` + legend(L, [['d2 sq', cats[0]], ['a1 sq', cats[1]], ['d3 sq', cats[2]], ['d4', cats[3]]]) +
      `<p class="note2">${L(['每格代表 100 個同類情況中的 1 個（四捨五入）。', 'Each square is one case in 100 like it (rounded).'])}</p>`;
    function calc() {
      const a = clamp(val(el, id + '-a'), 0, 100) / 100, ht = clamp(val(el, id + '-h'), 0, 100) / 100, fa = clamp(val(el, id + '-f'), 0, 100) / 100;
      const ps = a * ht + (1 - a) * fa;
      const post = ps > 0 ? a * ht / ps : NaN, post2 = ps < 1 ? a * (1 - ht) / (1 - ps) : NaN;
      el.querySelector('.wr').innerHTML = fig(L, outs[0], pc(ps * 100, 1)) + fig(L, outs[1], pc(post * 100, 1), 'pos') + fig(L, outs[2], pc(post2 * 100, 1));
      const raw = [a * ht, a * (1 - ht), (1 - a) * fa, (1 - a) * (1 - fa)].map((x) => x * 100);
      const cnt = raw.map(Math.floor);
      raw.map((x, i) => [x - cnt[i], i]).sort((x, y) => y[0] - x[0]).slice(0, 100 - sum(cnt)).forEach(([, i]) => { cnt[i]++; });
      const cls = ['d2', 'a1', 'd3', 'd4'], seq = [];
      cnt.forEach((c, i) => { for (let k = 0; k < c; k++) seq.push(cls[i]); });
      const W0 = cw(el), cs = Math.max(14, Math.min(26, Math.floor((W0 - 8) / 10) - 3)), g = 3, side = 10 * (cs + g) + 4;
      el.querySelector('.chw').innerHTML = `<svg class="ch" viewBox="0 0 ${side} ${side}" width="${side}" height="${side}" aria-hidden="true">` +
        seq.map((c, i) => `<rect class="${c}" x="${4 + (i % 10) * (cs + g)}" y="${4 + Math.floor(i / 10) * (cs + g)}" width="${cs}" height="${cs}" rx="3"/>`).join('') + '</svg>';
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
    onWidth(el, calc);
  };

  /* dist: three distributions used in finance. Tabs: binomial, lognormal, Student's t.
     params: { tab: 'bin' | 'ln' | 't', only, n, p (%), k, s0, mu, sd (% a year), years, df } */
  W.dist = function (el, p, h) {
    const { L } = h;
    const id = nid();
    let tab = p.tab || 'bin';
    el.innerHTML = head(L, p) + (p.only ? '' : segBtns(L, 'ds', [['bin', ['二項分佈', 'Binomial']], ['ln', ['對數常態分佈', 'Lognormal']], ['t', ['t 分佈', 'Student’s t']]], tab)) +
      `<div class="wf" data-dp="bin">${inp(L, id + '-n', ['試驗次數 n', 'Number of trials n'], d(p.n, 10), '1', 'min="1" max="60"')}${inp(L, id + '-p', ['每次成功的機率 %', 'Chance of success each time %'], d(p.p, 60), '5', 'min="0" max="100"')}${inp(L, id + '-k', ['最少成功次數 k', 'At least k successes'], d(p.k, 8), '1', 'min="0"')}</div>
      <div class="wf" data-dp="ln">${inp(L, id + '-s', ['現價', 'Price now'], d(p.s0, 100), '5', 'min="1"')}${inp(L, id + '-m', ['每年連續複利回報的平均數 %', 'Mean continuously compounded return a year %'], d(p.mu, 8), '0.5')}${inp(L, id + '-v', ['每年連續複利回報的標準差 %', 'SD of the continuously compounded return a year %'], d(p.sd, 25), '1', 'min="1"')}${inp(L, id + '-y', ['年數', 'Years'], d(p.years, 5), '1', 'min="1" max="40"')}</div>
      <div class="wf" data-dp="t">${inp(L, id + '-df', ['自由度', 'Degrees of freedom'], d(p.df, 5), '1', 'min="1" max="200"')}</div>
      <div class="wr" aria-live="polite"></div><div class="chw"></div><div data-lg></div>`;
    if (!p.only) segClick(el, 'ds', (k) => { tab = k; calc(); });
    function calc() {
      show(el, 'data-dp', tab);
      const box = el.querySelector('.wr'), cb = el.querySelector('.chw'), lg = el.querySelector('[data-lg]'), W0 = cw(el);
      if (tab === 'bin') {
        const n = clamp(Math.round(val(el, id + '-n')), 1, 60), q = clamp(val(el, id + '-p'), 0, 100) / 100, k = clamp(Math.round(val(el, id + '-k')), 0, n);
        const pmf = [];
        for (let i = 0; i <= n; i++) pmf.push(Math.exp(lgam(n + 1) - lgam(i + 1) - lgam(n - i + 1)) * Math.pow(q, i) * Math.pow(1 - q, n - i));
        const tail = sum(pmf.slice(k));
        box.innerHTML =
          fig(L, ['平均數 np', 'Mean np'], fmt(n * q, 2)) +
          fig(L, ['方差 np(1 − p)', 'Variance np(1 − p)'], fmt(n * q * (1 - q), 2)) +
          fig(L, [`剛好 ${k} 次成功的機率`, `Chance of exactly ${k}`], pc(pmf[k] * 100)) +
          fig(L, [`最少 ${k} 次成功的機率`, `Chance of ${k} or more`], pc(tail * 100), 'pos');
        const yy = nice(0, Math.max(...pmf), 4);
        cb.innerHTML = chart({ w: W0, x: [-0.6, n + 0.6], y: [0, yy.hi], yt: yy.t, yf: (v) => pf1(v * 100), xt: iticks(0, n, 12), areas: pmf.map((v, i) => ({ pts: rect(i - 0.38, i + 0.38, 0, v), c: i >= k ? 'a1' : 'a2' })) });
        lg.innerHTML = legend(L, [['a1', [`${k} 次或以上`, `${k} or more`]], ['a2', [`少於 ${k} 次`, `Fewer than ${k}`]]]);
      } else if (tab === 'ln') {
        const S0 = Math.max(1, val(el, id + '-s')), mu = val(el, id + '-m') / 100, sg = Math.max(0.01, val(el, id + '-v') / 100), T = clamp(val(el, id + '-y'), 1, 40);
        const m = Math.log(S0) + mu * T, s = sg * Math.sqrt(T);
        const med = Math.exp(m), mn = Math.exp(m + s * s / 2), mo = Math.exp(m - s * s);
        box.innerHTML =
          fig(L, [`${fmt(T, 0)} 年後價格的中位數`, `Median price after ${fmt(T, 0)} years`], fmt(med, 2)) +
          fig(L, ['平均數（高於中位數）', 'Mean (above the median)'], fmt(mn, 2)) +
          fig(L, ['眾數（最可能的價格）', 'Mode (most likely price)'], fmt(mo, 2)) +
          fig(L, ['低於現價的機率', 'Chance of ending below today’s price'], pc(ncdf((Math.log(S0) - m) / s) * 100, 1)) +
          fig(L, ['90% 的結果落在', '90% of outcomes fall in'], `${fmt(Math.exp(m - 1.6449 * s), 1)} ${L(['至', 'to'])} ${fmt(Math.exp(m + 1.6449 * s), 1)}`);
        const xmax = Math.exp(m + 2.5 * s);
        const pdf = (x) => (x > 0 ? Math.exp(-((Math.log(x) - m) ** 2) / (2 * s * s)) / (x * s * Math.sqrt(2 * Math.PI)) : 0);
        const pts = Array.from({ length: 161 }, (_, i) => { const x = xmax * i / 160; return [x, pdf(x)]; });
        const top = Math.max(...pts.map((q) => q[1])) * 1.08;
        const xx = nice(0, xmax, 5);
        cb.innerHTML = chart({ w: W0, l: 16, x: [0, xmax], y: [0, top], xt: within(xx.t, 0, xmax), xf: (v) => fmt(v, 0), areas: [{ pts: [[0, 0]].concat(pts, [[xmax, 0]]), c: 'a2' }], lines: [{ pts, c: 'l2' }], vx: [{ x: med }, { x: mn, c: 'vx3' }] });
        lg.innerHTML = legend(L, [['k2', ['價格的機率密度', 'Probability density of the price']], ['vx', ['中位數', 'Median']], ['k3', ['平均數', 'Mean']]]);
      } else {
        const v = clamp(Math.round(val(el, id + '-df')), 1, 200);
        const tc = tinv(0.975, v), pt = 2 * (1 - tcdf(2, v)), pz = 2 * (1 - ncdf(2));
        box.innerHTML =
          fig(L, ['右尾 2.5% 的臨界值：t', 'Critical value, 2.5% in the right tail: t'], fmt(tc, 3)) +
          fig(L, ['同一臨界值：標準常態 z', 'Same for the standard normal: z'], '1.960') +
          fig(L, ['|t| > 2 的機率', 'Chance that |t| > 2'], pc(pt * 100)) +
          fig(L, ['|z| > 2 的機率', 'Chance that |z| > 2'], pc(pz * 100)) +
          fig(L, ['超額峰態 6 ÷ (自由度 − 4)', 'Excess kurtosis 6 ÷ (df − 4)'], v > 4 ? fmt(6 / (v - 4), 2) : L(['未定義（自由度 ≤ 4）', 'Undefined (df ≤ 4)']));
        const xs = Array.from({ length: 161 }, (_, i) => -5 + 10 * i / 160);
        const tp = xs.map((x) => [x, tpdf(x, v)]), zp = xs.map((x) => [x, npdf(x)]);
        const tailL = tp.filter((q) => q[0] <= -2), tailR = tp.filter((q) => q[0] >= 2);
        cb.innerHTML = chart({ w: W0, l: 16, x: [-5, 5], y: [0, 0.44], xt: [-4, -3, -2, -1, 0, 1, 2, 3, 4], areas: [{ pts: [[-5, 0]].concat(tailL, [[-2, 0]]), c: 'a3' }, { pts: [[2, 0]].concat(tailR, [[5, 0]]), c: 'a3' }], lines: [{ pts: zp, c: 'l4' }, { pts: tp, c: 'l2' }] });
        lg.innerHTML = legend(L, [['k2', [`t 分佈（自由度 ${v}）`, `t distribution (df ${v})`]], ['k4', ['標準常態分佈', 'Standard normal']], ['a3', ['t 分佈在 ±2 以外的尾部', 'Tails of t beyond ±2']]]);
      }
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
    onWidth(el, calc);
  };

  /* htest: a test of a population mean, with the rejection region, the p-value, the confidence
     interval and the power against a chosen true mean.
     params: { kind: 'z' | 't', tails: 'two' | 'right' | 'left', alpha (1, 5, 10), m0, xb, s, n, m1, unit } */
  W.htest = function (el, p, h) {
    const { L } = h;
    const id = nid();
    let kind = p.kind || 't', tails = p.tails || 'two', al = String(d(p.alpha, 5));
    const u = p.unit == null ? '%' : p.unit;
    el.innerHTML = head(L, p) +
      segBtns(L, 'kd', [['z', ['z 檢驗（σ 已知）', 'z-test (σ known)']], ['t', ['t 檢驗（σ 未知）', 't-test (σ unknown)']]], kind) +
      segBtns(L, 'tl', [['two', ['雙尾：μ ≠ μ₀', 'Two-tailed: μ ≠ μ₀']], ['right', ['右尾：μ > μ₀', 'Right: μ > μ₀']], ['left', ['左尾：μ < μ₀', 'Left: μ < μ₀']]], tails) +
      segBtns(L, 'al', [['1', ['α = 1%', 'α = 1%']], ['5', ['α = 5%', 'α = 5%']], ['10', ['α = 10%', 'α = 10%']]], al) +
      `<div class="wf">${inp(L, id + '-m0', ['零假設的平均數 μ₀', 'Hypothesised mean μ₀'], d(p.m0, 0), '0.1')}${inp(L, id + '-xb', ['樣本平均數', 'Sample mean'], d(p.xb, 0.8), '0.1')}${inp(L, id + '-s', ['標準差（σ 或樣本的 s）', 'Standard deviation (σ, or the sample s)'], d(p.s, 3), '0.1', 'min="0.01"')}${inp(L, id + '-n', ['樣本大小 n', 'Sample size n'], d(p.n, 36), '1', 'min="2"')}${inp(L, id + '-m1', ['假設的真實平均數（計算檢驗功效）', 'Assumed true mean (for the power)'], d(p.m1, 1.5), '0.1')}</div>
      <div class="wr" aria-live="polite"></div><div class="chw"></div>` +
      legend(L, [['k1', ['H₀ 成立時樣本平均數的分佈', 'Sample mean if H₀ is true']], ['k4', ['真實平均數下的分佈', 'Sample mean at the assumed true mean']], ['a3', ['拒絕域：機率 α（第一類錯誤）', 'Rejection region: probability α (Type I error)']], ['a2', ['檢驗功效 1 − β', 'Power 1 − β']], ['k3', ['樣本平均數', 'Sample mean']]]) +
      `<p class="note2">${L(['檢驗功效用常態分佈近似計算。', 'The power uses a normal approximation.'])}</p>`;
    segClick(el, 'kd', (k) => { kind = k; calc(); });
    segClick(el, 'tl', (k) => { tails = k; calc(); });
    segClick(el, 'al', (k) => { al = k; calc(); });
    function calc() {
      const m0 = val(el, id + '-m0'), xb = val(el, id + '-xb'), s = Math.max(0.01, val(el, id + '-s')), n = Math.max(2, Math.round(val(el, id + '-n'))), m1 = val(el, id + '-m1');
      const df = n - 1, se = s / Math.sqrt(n), stat = (xb - m0) / se, A = +al / 100;
      const cdf = kind === 'z' ? ncdf : (x) => tcdf(x, df);
      const q = kind === 'z' ? zinv : (pp) => tinv(pp, df);
      let crit, pv, rej;
      if (tails === 'two') { crit = q(1 - A / 2); pv = 2 * (1 - cdf(Math.abs(stat))); rej = Math.abs(stat) > crit; }
      else if (tails === 'right') { crit = q(1 - A); pv = 1 - cdf(stat); rej = stat > crit; }
      else { crit = -q(1 - A); pv = cdf(stat); rej = stat < crit; }
      const c2 = q(1 - A / 2);
      const sh = (m1 - m0) / se;
      const pow = tails === 'two' ? 1 - ncdf(crit - sh) + ncdf(-crit - sh) : tails === 'right' ? 1 - ncdf(crit - sh) : ncdf(crit - sh);
      const nm = kind === 'z' ? 'z' : 't';
      el.querySelector('.wr').innerHTML =
        fig(L, ['標準誤 s ÷ √n', 'Standard error s ÷ √n'], fmt(se, 3) + u) +
        fig(L, [`檢驗統計量 ${nm}`, `Test statistic ${nm}`], fmt(stat, 3)) +
        fig(L, [`臨界值${kind === 't' ? `（自由度 ${df}）` : ''}`, `Critical value${kind === 't' ? ` (df ${df})` : ''}`], tails === 'two' ? '±' + fmt(crit, 3) : fmt(crit, 3)) +
        fig(L, ['p 值', 'p-value'], fmt(pv, 4)) +
        fig(L, ['結論', 'Decision'], rej ? L(['拒絕 H₀', 'Reject H₀']) : L(['不拒絕 H₀', 'Fail to reject H₀']), rej ? 'pos' : '') +
        fig(L, [`${100 - +al}% 置信區間`, `${100 - +al}% confidence interval`], `${fmt(xb - c2 * se, 2)} ${L(['至', 'to'])} ${fmt(xb + c2 * se, 2)}`) +
        fig(L, [`真實平均數為 ${fmt(m1, 2)} 時的檢驗功效`, `Power if the true mean is ${fmt(m1, 2)}`], pc(pow * 100, 1)) +
        fig(L, ['第二類錯誤的機率 β', 'Chance of a Type II error, β'], pc((1 - pow) * 100, 1));
      const lo = Math.min(m0, m1, xb) - 4 * se, hi = Math.max(m0, m1, xb) + 4 * se;
      const f0 = (x) => (kind === 'z' ? npdf((x - m0) / se) : tpdf((x - m0) / se, df)) / se, f1 = (x) => npdf((x - m1) / se) / se;
      const curve = (f, a, b) => { const o = [[a, 0]]; for (let i = 0; i <= 60; i++) { const x = a + (b - a) * i / 60; o.push([x, f(x)]); } o.push([b, 0]); return o; };
      const cut = m0 + crit * se, cutL = m0 - crit * se;
      const regs = tails === 'two' ? [[lo, Math.min(hi, cutL)], [Math.max(lo, cut), hi]] : tails === 'right' ? [[Math.max(lo, cut), hi]] : [[lo, Math.min(hi, cut)]];
      const areas = [];
      regs.forEach(([a, b]) => { if (b > a) { areas.push({ pts: curve(f1, a, b), c: 'a2' }); areas.push({ pts: curve(f0, a, b), c: 'a3' }); } });
      const top = Math.max(f0(m0), f1(m1)) * 1.1;
      const xx = nice(lo, hi, 5);
      el.querySelector('.chw').innerHTML = chart({ w: cw(el), l: 16, x: [lo, hi], y: [0, top], xt: within(xx.t, lo, hi), xf: (v) => fmt(v, whole(v) ? 0 : 1), areas, lines: [{ pts: curve(f1, lo, hi).slice(1, -1), c: 'l4' }, { pts: curve(f0, lo, hi).slice(1, -1), c: 'l1' }], vx: [{ x: xb, c: 'vx3' }] });
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
    onWidth(el, calc);
  };

  /* clt: the central limit theorem by simulation, and how often confidence intervals cover the mean.
     params: { tab: 'clt' | 'ci', only, pop: 'uni' | 'exp' | 'two', n, lvl (90, 95, 99) } */
  W.clt = function (el, p, h) {
    const { L } = h;
    const id = nid();
    let tab = p.tab || 'clt', pop = p.pop || 'exp', lvl = String(d(p.lvl, 95)), seed = 1;
    const POP = {
      uni: { n: ['均勻分佈', 'Uniform'], mu: 10, sd: 20 / Math.sqrt(12), lo: 0, hi: 20, draw: (r) => 20 * r() },
      exp: { n: ['右偏分佈', 'Right-skewed'], mu: 10, sd: 10, lo: 0, hi: 60, draw: (r) => -10 * Math.log(1 - r()) },
      two: { n: ['兩點分佈', 'Two-point'], mu: 10, sd: 20, lo: 0, hi: 50, draw: (r) => (r() < 0.2 ? 50 : 0) }
    };
    el.innerHTML = head(L, p) + (p.only ? '' : segBtns(L, 'ct', [['clt', ['樣本平均數的分佈', 'Distribution of the sample mean']], ['ci', ['置信區間的涵蓋率', 'How often intervals cover μ']]], tab)) +
      `<div data-cp="clt">${segBtns(L, 'pp', Object.keys(POP).map((k) => [k, POP[k].n]), pop)}<p class="note2">${L(['三個母體的平均數都是 10。右偏分佈是平均數 10 的指數分佈；兩點分佈有 20% 機會是 50，否則是 0。每次抽 2,000 個樣本。', 'All three populations have a mean of 10. The right-skewed one is exponential with mean 10; the two-point one is 50 with a 20% chance and 0 otherwise. Each run draws 2,000 samples.'])}</p></div>
      <div data-cp="ci">${segBtns(L, 'lv', [['90', ['90% 置信水平', '90% confidence']], ['95', ['95%', '95%']], ['99', ['99%', '99%']]], lvl)}<p class="note2">${L(['母體是常態分佈，μ = 10、σ = 4。每次抽 50 個樣本，各自用 t 分佈計算置信區間。', 'The population is normal with μ = 10 and σ = 4. Each run draws 50 samples and builds a t-based interval from each.'])}</p></div>
      <label for="${id}-n" class="rg"><span>${L(['樣本大小 n', 'Sample size n'])} = <b data-n></b></span><input id="${id}-n" type="range" min="1" max="60" step="1" value="${d(p.n, 5)}"></label>
      <button type="button" class="btn ghost wbtn" data-rs>${L(['重新抽樣', 'Draw new samples'])}</button>
      <div class="wr" aria-live="polite"></div><div class="chw"></div><div data-lg></div>`;
    if (!p.only) segClick(el, 'ct', (k) => { tab = k; calc(); });
    segClick(el, 'pp', (k) => { pop = k; calc(); });
    segClick(el, 'lv', (k) => { lvl = k; calc(); });
    el.querySelector('[data-rs]').addEventListener('click', () => { seed += 1; calc(); });
    function calc() {
      show(el, 'data-cp', tab);
      const n = clamp(Math.round(val(el, id + '-n')), tab === 'ci' ? 2 : 1, 60);
      el.querySelector('[data-n]').textContent = n;
      const box = el.querySelector('.wr'), cb = el.querySelector('.chw'), lg = el.querySelector('[data-lg]'), W0 = cw(el);
      if (tab === 'clt') {
        const P = POP[pop], K = 2000, r = rng(seed * 7919 + n * 31 + Object.keys(POP).indexOf(pop));
        const ms = [];
        for (let k = 0; k < K; k++) { let s = 0; for (let i = 0; i < n; i++) s += P.draw(r); ms.push(s / n); }
        const se = P.sd / Math.sqrt(n), mm = mean(ms), ss = Math.sqrt(sum(ms.map((x) => (x - mm) ** 2)) / (K - 1));
        const lo = Math.max(P.lo, P.mu - 4.2 * se), hi = Math.min(P.hi, P.mu + 4.2 * se);
        const B = 30, bw = (hi - lo) / B, cnt = new Array(B).fill(0);
        ms.forEach((x) => { const i = Math.floor((x - lo) / bw); if (i >= 0 && i <= B) cnt[Math.min(B - 1, i)]++; });
        const dens = cnt.map((c) => c / (K * bw));
        const nd = (x) => npdf((x - P.mu) / se) / se;
        const curve = Array.from({ length: 81 }, (_, i) => { const x = lo + (hi - lo) * i / 80; return [x, nd(x)]; });
        const top = Math.max(...dens, nd(P.mu)) * 1.08;
        const xx = nice(lo, hi, 5);
        box.innerHTML =
          fig(L, ['母體平均數 μ', 'Population mean μ'], fmt(P.mu, 2)) +
          fig(L, ['2,000 個樣本平均數的平均', 'Average of the 2,000 sample means'], fmt(mm, 2)) +
          fig(L, ['理論標準誤 σ ÷ √n', 'Standard error in theory, σ ÷ √n'], fmt(se, 2)) +
          fig(L, ['樣本平均數的實際標準差', 'Actual SD of the sample means'], fmt(ss, 2));
        cb.innerHTML = chart({ w: W0, l: 16, x: [lo, hi], y: [0, top], xt: within(xx.t, lo, hi), xf: (v) => fmt(v, whole(v) ? 0 : 1), areas: dens.map((v, i) => ({ pts: rect(lo + i * bw, lo + (i + 1) * bw, 0, v), c: 'a1' })), lines: [{ pts: curve, c: 'l1' }], vx: [{ x: P.mu }] });
        lg.innerHTML = legend(L, [['a1', ['2,000 個樣本平均數的分佈', 'The 2,000 sample means']], ['k1', ['常態分佈 N(μ, σ²/n)', 'Normal curve N(μ, σ²/n)']]]);
      } else {
        const mu = 10, sg = 4, K = 50, conf = +lvl / 100, r = rng(seed * 104729 + n * 17 + +lvl);
        const tc = tinv(1 - (1 - conf) / 2, n - 1);
        const iv = [];
        for (let k = 0; k < K; k++) {
          const xs = Array.from({ length: n }, () => mu + sg * gauss(r));
          const xb = mean(xs), s = Math.sqrt(sum(xs.map((x) => (x - xb) ** 2)) / (n - 1)), half = tc * s / Math.sqrt(n);
          iv.push({ lo: xb - half, hi: xb + half, xb, hit: xb - half <= mu && mu <= xb + half });
        }
        const hits = iv.filter((x) => x.hit).length;
        const span = Math.max(...iv.map((x) => Math.max(mu - x.lo, x.hi - mu))) * 1.05;
        const xx = nice(mu - span, mu + span, 5);
        box.innerHTML =
          fig(L, ['涵蓋 μ 的區間', 'Intervals that cover μ'], `${hits} / ${K}`, hits / K >= conf - 1e-9 ? 'pos' : '') +
          fig(L, ['長期的涵蓋率', 'Long-run coverage'], lvl + '%') +
          fig(L, [`t 臨界值（自由度 ${n - 1}）`, `t critical value (df ${n - 1})`], fmt(tc, 3)) +
          fig(L, ['區間的平均闊度', 'Average interval width'], fmt(mean(iv.map((x) => x.hi - x.lo)), 2));
        cb.innerHTML = chart({ w: W0, h: 330, l: 16, x: [xx.lo, xx.hi], y: [0, K + 1], xt: xx.t, xf: (v) => fmt(v, whole(v) ? 0 : 1), vx: [{ x: mu }], lines: iv.map((x, i) => ({ pts: [[x.lo, i + 1], [x.hi, i + 1]], c: x.hit ? 'l2 tn' : 'l3 tn' })), dots: iv.map((x, i) => ({ x: x.xb, y: i + 1, c: x.hit ? 'd2' : 'd3', r: 2.2 })) });
        lg.innerHTML = legend(L, [['k2', ['涵蓋 μ = 10', 'Covers μ = 10']], ['k3', ['沒有涵蓋 μ', 'Misses μ']], ['vx', ['真實平均數 μ', 'True mean μ']]]);
      }
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
    onWidth(el, calc);
  };

  /* frontier: two risky assets and a risk-free asset: the minimum-variance portfolio, the efficient
     frontier, the tangency portfolio, the capital allocation line and the best mix for a risk aversion A.
     params: { e1, s1, e2, s2, rho, rf (all % except rho), a } */
  W.frontier = function (el, p, h) {
    const { L } = h;
    const id = nid();
    el.innerHTML = head(L, p) +
      `<div class="wf">${inp(L, id + '-e1', ['資產 A：預期回報 %', 'Asset A: expected return %'], d(p.e1, 6), '0.5')}${inp(L, id + '-s1', ['資產 A：標準差 %', 'Asset A: standard deviation %'], d(p.s1, 12), '0.5', 'min="0.1"')}${inp(L, id + '-e2', ['資產 B：預期回報 %', 'Asset B: expected return %'], d(p.e2, 12), '0.5')}${inp(L, id + '-s2', ['資產 B：標準差 %', 'Asset B: standard deviation %'], d(p.s2, 20), '0.5', 'min="0.1"')}${inp(L, id + '-rf', ['無風險利率 %', 'Risk-free rate %'], d(p.rf, 2), '0.25')}${inp(L, id + '-a', ['風險厭惡係數 A', 'Risk aversion A'], d(p.a, 4), '0.5', 'min="0.5"')}</div>
      <label for="${id}-r" class="rg"><span>${L(['兩項資產的相關係數 ρ', 'Correlation of the two assets, ρ'])} = <b data-rho></b></span><input id="${id}-r" type="range" min="-1" max="1" step="0.1" value="${d(p.rho, 0)}"></label>
      <div class="chw"></div>` +
      legend(L, [['k2', ['有效前緣', 'Efficient frontier']], ['k4', ['前緣上無效率的部分', 'Inefficient part of the curve']], ['k1', ['資本配置線 CAL', 'Capital allocation line (CAL)']], ['k3', ['經過 C 的無差異曲線', 'Indifference curve through C']]]) +
      `<p class="note2">${L(['A、B：兩項資產；M：最低方差組合；T：切點組合（最佳風險組合）；C：最佳完整組合。只考慮不賣空的組合。', 'A, B: the two assets; M: minimum-variance portfolio; T: tangency (optimal risky) portfolio; C: optimal complete portfolio. Short sales are not allowed.'])}</p>
      <div class="wr" aria-live="polite"></div>`;
    function calc() {
      const e1 = val(el, id + '-e1') / 100, s1 = Math.max(0.001, val(el, id + '-s1') / 100), e2 = val(el, id + '-e2') / 100, s2 = Math.max(0.001, val(el, id + '-s2') / 100);
      const rf = val(el, id + '-rf') / 100, A = Math.max(0.1, val(el, id + '-a')), rho = clamp(val(el, id + '-r'), -1, 1);
      el.querySelector('[data-rho]').textContent = fmt(rho, 1);
      const port = (w) => ({ w, e: w * e1 + (1 - w) * e2, s: Math.sqrt(Math.max(0, w * w * s1 * s1 + (1 - w) ** 2 * s2 * s2 + 2 * w * (1 - w) * rho * s1 * s2)) });
      const pts = Array.from({ length: 1001 }, (_, i) => port(i / 1000));
      const M = pts.reduce((a, b) => (b.s < a.s - 1e-12 ? b : a));
      const shp = (q) => (q.e - rf) / Math.max(q.s, 1e-9);
      const T = pts.reduce((a, b) => (shp(b) > shp(a) ? b : a));
      const sh = shp(T);
      const y = sh > 0 ? (T.e - rf) / (A * T.s * T.s) : 0;
      const C = { e: rf + y * (T.e - rf), s: y * T.s };
      const U = C.e - 0.5 * A * C.s * C.s;
      el.querySelector('.wr').innerHTML =
        fig(L, ['M：資產 A 的比重', 'M: weight in asset A'], pc(M.w * 100, 1)) +
        fig(L, ['M：預期回報 / 標準差', 'M: expected return / SD'], `${pc(M.e * 100)} / ${pc(M.s * 100)}`) +
        fig(L, ['T：資產 A 的比重', 'T: weight in asset A'], pc(T.w * 100, 1)) +
        fig(L, ['T：預期回報 / 標準差', 'T: expected return / SD'], `${pc(T.e * 100)} / ${pc(T.s * 100)}`) +
        fig(L, ['T 的夏普比率 = CAL 的斜率', 'Sharpe ratio of T = slope of the CAL'], fmt(sh, 3)) +
        fig(L, ['最佳配置：投資在 T 的比例', 'Best mix: share invested in T'], pc(y * 100, 1) + (y > 1 ? L(['（借錢投資）', ' (borrowing)']) : '')) +
        fig(L, ['C：預期回報 / 標準差', 'C: expected return / SD'], `${pc(C.e * 100)} / ${pc(C.s * 100)}`) +
        fig(L, ['C 的效用 U = E(R) − ½Aσ²', 'Utility of C, U = E(R) − ½Aσ²'], pc(U * 100));
      const xmax = Math.max(s1, s2, C.s, T.s) * 100 * 1.15, xx = nice(0, xmax, 5);
      const ymax = Math.max(e1, e2, C.e, rf, 0) * 100 * 1.3, ymin = Math.min(0, e1, e2, rf) * 100, yy = nice(ymin, ymax, 4);
      const eff = pts.filter((q) => q.e >= M.e - 1e-12).map((q) => [q.s * 100, q.e * 100]);
      const ineff = pts.filter((q) => q.e <= M.e + 1e-12).map((q) => [q.s * 100, q.e * 100]);
      const ind = Array.from({ length: 61 }, (_, i) => { const sg = xx.hi / 100 * i / 60; return [sg * 100, (U + 0.5 * A * sg * sg) * 100]; });
      const dots = [{ x: s1 * 100, y: e1 * 100, c: 'dt' }, { x: s2 * 100, y: e2 * 100, c: 'dt' }, { x: M.s * 100, y: M.e * 100, c: 'd2' }, { x: T.s * 100, y: T.e * 100, c: 'd2' }, { x: C.s * 100, y: C.e * 100, c: 'd3' }];
      const txt = [{ x: s1 * 100, y: e1 * 100, t: 'A' }, { x: s2 * 100, y: e2 * 100, t: 'B' }, { x: M.s * 100, y: M.e * 100, t: 'M', dx: -10, a: 'end', dy: 4 }, { x: T.s * 100, y: T.e * 100, t: 'T', dy: 16 }, { x: C.s * 100, y: C.e * 100, t: 'C', dx: -9, dy: -9, a: 'end' }];
      el.querySelector('.chw').innerHTML = chart({ w: cw(el), x: [0, xx.hi], y: [yy.lo, yy.hi], xt: xx.t, yt: yy.t, xf: pf1, yf: pf1, zero: true, lines: [{ pts: ineff, c: 'l4' }, { pts: ind, c: 'l3' }, { pts: [[0, rf * 100], [xx.hi, (rf + sh * xx.hi / 100) * 100]], c: 'l1' }, { pts: eff, c: 'l2' }], dots, txt });
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
    onWidth(el, calc);
  };

  /* mcsim: a retirement portfolio with yearly withdrawals, simulated by Monte Carlo (normal returns)
     or by bootstrapping past annual returns.
     params: { mode: 'mc' | 'bs', v0, wd, years, mu, sd (%), hist: [% returns] } */
  W.mcsim = function (el, p, h) {
    const { L } = h;
    const id = nid();
    let mode = p.mode || 'mc', seed = 101;
    const hist = p.hist || [18, -6, 11, 24, -15, 9, 14, 3, -22, 27, 12, 7, -3, 16, 21, -9, 10, 5, 13, -1];
    el.innerHTML = head(L, p) + segBtns(L, 'sm', [['mc', ['蒙地卡羅：常態分佈的回報', 'Monte Carlo: normal returns']], ['bs', ['自助法：重抽過去的回報', 'Bootstrap: resample past returns']]], mode) +
      `<div class="wf">${inp(L, id + '-v', ['起始資產', 'Starting assets'], d(p.v0, 1000000), '50000', 'min="0"')}${inp(L, id + '-w', ['每年年底提取', 'Withdrawn at each year-end'], d(p.wd, 45000), '5000', 'min="0"')}${inp(L, id + '-t', ['年數', 'Years'], d(p.years, 30), '1', 'min="1" max="50"')}</div>
      <div class="wf" data-sp="mc">${inp(L, id + '-m', ['每年回報的平均數 %', 'Mean annual return %'], d(p.mu, 6), '0.5')}${inp(L, id + '-s', ['每年回報的標準差 %', 'SD of annual returns %'], d(p.sd, 12), '0.5', 'min="0"')}</div>
      <div class="wf wf1" data-sp="bs">${textIn(L, id + '-h', ['過去的每年回報 %（示例數據，可以修改）', 'Past annual returns % (illustrative, editable)'], hist)}</div>
      <button type="button" class="btn ghost wbtn" data-rs>${L(['再模擬一次', 'Run it again'])}</button>
      <div class="wr" aria-live="polite"></div><div class="chw"></div>` +
      legend(L, [['a2', ['第 10 至第 90 百分位', '10th to 90th percentile']], ['a1', ['第 25 至第 75 百分位', '25th to 75th percentile']], ['k1', ['中位數', 'Median']], ['k5', ['其中 15 條模擬路徑', '15 of the simulated paths']]]) +
      `<p class="note2">${L(['每次模擬 1,000 條路徑：每年先賺取回報，年底再提取；資產跌至零就停止。', 'Each run simulates 1,000 paths: each year earns its return, then the withdrawal is taken at year-end; a path stops at zero.'])}</p>`;
    segClick(el, 'sm', (k) => { mode = k; calc(); });
    el.querySelector('[data-rs]').addEventListener('click', () => { seed += 1; calc(); });
    function calc() {
      show(el, 'data-sp', mode);
      const v0 = Math.max(0, val(el, id + '-v')), wd = Math.max(0, val(el, id + '-w')), T = clamp(Math.round(val(el, id + '-t')), 1, 50);
      const mu = val(el, id + '-m') / 100, sd = Math.max(0, val(el, id + '-s') / 100);
      const H = parse(el.querySelector(`#${id}-h`).value).map((x) => x / 100);
      const K = 1000, r = rng(seed + (mode === 'bs' ? 5000 : 0));
      const draw = mode === 'bs' ? () => (H.length ? H[Math.floor(r() * H.length)] : 0) : () => mu + sd * gauss(r);
      const paths = [];
      let broke = 0;
      for (let k = 0; k < K; k++) {
        const pth = [v0];
        let v = v0, dead = v0 <= 0;
        for (let t = 1; t <= T; t++) {
          if (!dead) { v = v * (1 + draw()) - wd; if (v <= 0) { v = 0; dead = true; } }
          pth.push(v);
        }
        if (dead) broke++;
        paths.push(pth);
      }
      const qs = [0.1, 0.25, 0.5, 0.75, 0.9], Q = qs.map(() => []);
      for (let t = 0; t <= T; t++) { const col = paths.map((x) => x[t]).sort((a, b) => a - b); qs.forEach((q, j) => Q[j].push([t, quant(col, q)])); }
      const end = paths.map((x) => x[T]).sort((a, b) => a - b);
      el.querySelector('.wr').innerHTML =
        fig(L, ['期末資產的中位數', 'Median ending assets'], money(quant(end, 0.5))) +
        fig(L, ['第 10 百分位（較差的結果）', '10th percentile (a poor outcome)'], money(quant(end, 0.1))) +
        fig(L, ['第 90 百分位（較好的結果）', '90th percentile (a good outcome)'], money(quant(end, 0.9))) +
        fig(L, ['期內資產耗盡的機率', 'Chance of running out'], pc(broke / K * 100, 1), broke / K > 0.1 ? 'neg' : '');
      const yy = nice(0, Math.max(v0, ...Q[4].map((q) => q[1])) * 1.02, 4);
      const lines = paths.slice(0, 15).map((x) => ({ pts: x.map((v, t) => [t, v]), c: 'l5 th' })).concat([{ pts: Q[2], c: 'l1' }]);
      el.querySelector('.chw').innerHTML = chart({ w: cw(el), l: 58, x: [0, T], y: [0, yy.hi], yt: yy.t, yf: (v) => '$' + kf(v), xt: iticks(0, T, 8), areas: [{ pts: band(Q[0], Q[4]), c: 'a2' }, { pts: band(Q[1], Q[3]), c: 'a1' }], lines });
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
    onWidth(el, calc);
  };

  /* hvar: one-day value at risk and expected shortfall by historical simulation.
     params: { v (portfolio value), conf (90 | 95 | 99), hist: [past daily returns, %] } */
  W.hvar = function (el, p, h) {
    const { L } = h;
    const id = nid();
    let conf = String(d(p.conf, 95));
    const hist = p.hist || [0.4, -1.2, 0.3, -0.6, 1.1, -2.4, 0.8, 0.2, -0.3, 1.5];
    el.innerHTML = head(L, p) + segBtns(L, 'cf', [['90', ['90% 置信水平', '90% confidence']], ['95', ['95%', '95%']], ['99', ['99%', '99%']]], conf) +
      `<div class="wf">${inp(L, id + '-v', ['組合今天的價值', 'Portfolio value today'], d(p.v, 10000000), '100000', 'min="0"')}</div>
      <div class="wf wf1">${textIn(L, id + '-h', ['過去的每日回報 %（示例數據，可以修改）', 'Past daily returns % (illustrative, editable)'], hist)}</div>
      <div class="wr" aria-live="polite"></div><div class="chw"></div>` +
      legend(L, [['a3', ['計入風險值的最差情景', 'Worst scenarios, inside the VaR tail']], ['a2', ['其餘情景', 'The other scenarios']]]) +
      `<p class="note2">${L(['每一條柱代表把一日的歷史回報套用在今天的組合上，由最差排到最好。風險值取第 k 差的結果，k = 情景數目 × (1 − 置信水平)；預期尾部損失是這 k 個結果的平均。', 'Each bar applies one past day’s return to today’s portfolio, sorted from worst to best. VaR takes the k-th worst result, with k = number of scenarios × (1 − confidence level); expected shortfall averages those k results.'])}</p>`;
    segClick(el, 'cf', (k) => { conf = k; calc(); });
    function calc() {
      const v = Math.max(0, val(el, id + '-v')), r = parse(el.querySelector(`#${id}-h`).value), n = r.length;
      const box = el.querySelector('.wr'), cb = el.querySelector('.chw');
      if (n < 2) { box.innerHTML = fig(L, ['數據太少', 'Too little data'], '—'); cb.innerHTML = ''; h.tag(el); return; }
      const s = r.slice().sort((a, b) => a - b);
      const k = Math.max(1, Math.round(n * (100 - +conf) / 100));
      const cut = s[k - 1], es = mean(s.slice(0, k));
      box.innerHTML =
        fig(L, ['情景數目', 'Scenarios'], String(n)) +
        fig(L, [`第 ${k} 差的每日回報`, `The ${k}${k === 1 ? 'st' : k === 2 ? 'nd' : k === 3 ? 'rd' : 'th'} worst daily return`], spc(cut)) +
        fig(L, [`一日 ${conf}% 風險值`, `One-day ${conf}% VaR`], money(Math.max(0, -cut) * v / 100), 'neg') +
        fig(L, ['預期尾部損失（最差 k 個結果的平均）', 'Expected shortfall (mean of the worst k)'], money(Math.max(0, -es) * v / 100), 'neg');
      const yy = nice(Math.min(0, s[0]), Math.max(0, s[n - 1]), 4);
      cb.innerHTML = chart({ w: cw(el), x: [0.5, n + 0.5], y: [yy.lo, yy.hi], yt: yy.t, yf: pf1, xt: iticks(1, n, 10), zero: true, areas: s.map((x, i) => ({ pts: rect(i + 0.55, i + 1.45, 0, x), c: i < k ? 'a3' : 'a2' })), hy: [{ y: cut, c: 'vx3' }] });
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
    onWidth(el, calc);
  };

})();
