/*
  CFA Level I · Alternative Investments calculators.
  Same conventions as widgets.js: each widget is a function (el, params, h) that draws into el;
  h holds the bilingual helpers L, B, T and tag. Number and chart helpers come from IF.wk.
*/
(function () {
  'use strict';
  const IF = (window.IF = window.IF || {});
  const W = (IF.widgets = IF.widgets || {});
  const { fmt, sgn, tone, val, inp, fig, head, nice, chart, cw, onWidth, legend, segBtns, segClick } = IF.wk;

  let uid = 0;
  const nid = () => 'a' + (++uid);
  const d = (v, x) => (v == null ? x : v);
  const pc = (x, k = 2) => fmt(x, k) + '%';
  const clamp = (x, lo, hi) => Math.max(lo, Math.min(hi, x));
  const ths = (L, labs) => `<thead><tr>${labs.map((x) => `<th>${L(x)}</th>`).join('')}</tr></thead>`;

  /* waterfall: a whole-of-fund (European) distribution waterfall with a preferred return, an optional full GP catch-up and carried interest.
     params: { cap (capital contributed), dist (total distributions), years, pref (% a year, compounded), carry (%), cu (true for a 100% catch-up) } */
  W.waterfall = function (el, p, h) {
    const { L } = h;
    const id = nid();
    let cu = p.cu !== false;
    el.innerHTML = head(L, p) +
      `<div class="wf">${inp(L, id + '-c', ['投入的資本', 'Capital contributed'], d(p.cap, 100), '5', 'min="1"')}${inp(L, id + '-d', ['基金的總分派', 'Total distributions'], d(p.dist, 180), '5', 'min="0"')}${inp(L, id + '-y', ['年期（計算優先回報）', 'Years (for the preferred return)'], d(p.years, 5), '1', 'min="1" max="15"')}${inp(L, id + '-p', ['優先回報 %（每年）', 'Preferred return % a year'], d(p.pref, 8), '0.5', 'min="0"')}${inp(L, id + '-k', ['附帶權益 %', 'Carried interest %'], d(p.carry, 20), '1', 'min="0" max="50"')}</div>` +
      segBtns(L, 'cu', [['1', ['有 100% 追補', '100% catch-up']], ['0', ['沒有追補', 'No catch-up']]], cu ? '1' : '0') +
      `<div class="tw"><table>${ths(L, [['層級', 'Tier'], ['有限合夥人', 'LPs'], ['普通合夥人', 'GP']])}<tbody data-t></tbody></table></div>
      <div class="wr" aria-live="polite"></div>
      <p class="note2">${L(['全基金（歐式）分配：先把資本全數退還給有限合夥人，再支付優先回報；有追補時，普通合夥人取得其後的全部分派，直至佔累計利潤的附帶權益比例；餘下的按比例分配。假設資本在開始時一次投入、分派在年期結束時一次收回。', 'Whole-of-fund (European) waterfall: capital is returned to LPs first, then the preferred return; with a catch-up the GP takes everything that follows until it holds its carry share of cumulative profit; the rest is split. Assumes capital goes in at the start and distributions come back at the end.'])}</p>`;
    function calc() {
      const cap = Math.max(1, val(el, id + '-c')), dist = Math.max(0, val(el, id + '-d')), y = clamp(Math.round(val(el, id + '-y')), 1, 15), pr = Math.max(0, val(el, id + '-p')) / 100, k = clamp(val(el, id + '-k'), 0, 50) / 100;
      let rem = dist;
      const t1 = Math.min(rem, cap); rem -= t1;
      const t2 = Math.min(rem, cap * (Math.pow(1 + pr, y) - 1)); rem -= t2;
      const t3 = cu && k < 1 ? Math.min(rem, t2 * k / (1 - k)) : 0; rem -= t3;
      const t4l = rem * (1 - k), t4g = rem * k, lp = t1 + t2 + t4l, gp = t3 + t4g, prof = dist - cap;
      const row = (lab, a, b) => `<tr><td>${L(lab)}</td><td>${fmt(a, 2)}</td><td>${fmt(b, 2)}</td></tr>`;
      el.querySelector('[data-t]').innerHTML =
        row(['1. 退還資本', '1. Return of capital'], t1, 0) + row(['2. 優先回報', '2. Preferred return'], t2, 0) +
        (cu ? row(['3. 普通合夥人追補', '3. GP catch-up'], 0, t3) : '') +
        row([`${cu ? 4 : 3}. 餘額按 ${fmt((1 - k) * 100, 0)}/${fmt(k * 100, 0)} 分配`, `${cu ? 4 : 3}. Remainder split ${fmt((1 - k) * 100, 0)}/${fmt(k * 100, 0)}`], t4l, t4g) +
        `<tr><td><b>${L(['合計', 'Total'])}</b></td><td><b>${fmt(lp, 2)}</b></td><td><b>${fmt(gp, 2)}</b></td></tr>`;
      el.querySelector('.wr').innerHTML =
        fig(L, ['普通合夥人佔總利潤', 'GP share of total profit'], prof > 0 ? pc(gp / prof * 100, 1) : '—') +
        fig(L, ['有限合夥人的淨倍數', 'LP net multiple'], fmt(lp / cap, 2) + '×') +
        fig(L, ['毛回報（每年）', 'Gross return a year'], pc((Math.pow(dist / cap, 1 / y) - 1) * 100, 1), tone(dist - cap)) +
        fig(L, ['有限合夥人的淨回報（每年）', 'LP net return a year'], pc((Math.pow(lp / cap, 1 / y) - 1) * 100, 1), tone(lp - cap));
      h.tag(el);
    }
    segClick(el, 'cu', (v) => { cu = v === '1'; calc(); });
    el.addEventListener('input', calc);
    calc();
  };

  /* rollret: the return on a fully collateralised commodity futures position split into spot, roll and collateral returns (approximate, per year).
     params: { spot (% change in the spot price), near (expiring contract price at each roll), far (next contract price), rolls (per year), coll (% collateral yield) } */
  W.rollret = function (el, p, h) {
    const { L } = h;
    const id = nid();
    el.innerHTML = head(L, p) +
      `<div class="wf">${inp(L, id + '-s', ['現貨價格變動 %（一年）', 'Spot price change % (a year)'], d(p.spot, 5), '0.5')}${inp(L, id + '-n', ['到期合約價格（轉倉時）', 'Expiring contract price at the roll'], d(p.near, 80), '0.5', 'min="0.01"')}${inp(L, id + '-f', ['下一份合約價格（轉倉時）', 'Next contract price at the roll'], d(p.far, 81), '0.5', 'min="0.01"')}${inp(L, id + '-r', ['每年轉倉次數', 'Rolls a year'], d(p.rolls, 4), '1', 'min="1" max="12"')}${inp(L, id + '-c', ['抵押品孳息率 %', 'Collateral yield %'], d(p.coll, 4), '0.25')}</div>
      <div class="wr" aria-live="polite"></div>
      <p class="note2">${L(['每次轉倉的轉倉回報 ≈ (到期合約價格 − 下一份合約價格) ÷ 到期合約價格；期貨溢價（contango）時為負，現貨溢價（backwardation）時為正。總回報 ≈ 現貨回報 + 轉倉回報 + 抵押品回報，只作近似。', 'Roll return per roll ≈ (expiring price − next price) ÷ expiring price: negative in contango, positive in backwardation. Total return ≈ spot return + roll return + collateral return, as an approximation.'])}</p>`;
    function calc() {
      const s = val(el, id + '-s') / 100, n = Math.max(0.01, val(el, id + '-n')), f = Math.max(0.01, val(el, id + '-f')), r = clamp(Math.round(val(el, id + '-r')), 1, 12), c = val(el, id + '-c') / 100;
      const per = (n - f) / n, roll = per * r, tot = s + roll + c;
      el.querySelector('.wr').innerHTML =
        fig(L, ['曲線形狀', 'Curve shape'], L(Math.abs(n - f) < 1e-9 ? ['平坦', 'Flat'] : f > n ? ['期貨溢價（contango）', 'Contango'] : ['現貨溢價（backwardation）', 'Backwardation'])) +
        fig(L, ['每次轉倉回報', 'Roll return per roll'], sgn(per * 100, 2) + '%', tone(per)) +
        fig(L, ['現貨回報', 'Spot return'], sgn(s * 100, 2) + '%', tone(s)) +
        fig(L, ['轉倉回報（一年）', 'Roll return (a year)'], sgn(roll * 100, 2) + '%', tone(roll)) +
        fig(L, ['抵押品回報', 'Collateral return'], sgn(c * 100, 2) + '%', tone(c)) +
        fig(L, ['總回報（近似）', 'Total return (approx.)'], sgn(tot * 100, 2) + '%', tone(tot));
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
  };

  /* smooth: how appraisal-based returns smooth out the volatility of true returns.
     params: { a (weight on this quarter's true return, 0.1 to 1) } */
  const TRUE_R = [7.5, 6.5, -5.5, -8.0, 1.0, 5.5, 1.0, -6.0, -1.0, 8.5, -5.5, 6.5, 4.0, 4.0, 5.5, -1.0, 1.0, 10.5, -0.5, -0.5];
  const sd = (xs) => { const m = xs.reduce((a, b) => a + b, 0) / xs.length; return Math.sqrt(xs.reduce((a, b) => a + (b - m) * (b - m), 0) / (xs.length - 1)); };
  const ac1 = (xs) => { const m = xs.reduce((a, b) => a + b, 0) / xs.length; let num = 0, den = 0; xs.forEach((x, i) => { den += (x - m) * (x - m); if (i) num += (x - m) * (xs[i - 1] - m); }); return num / den; };
  W.smooth = function (el, p, h) {
    const { L } = h;
    const id = nid();
    el.innerHTML = head(L, p) +
      `<label for="${id}-a" class="rg"><span>${L(['估值對本季真實回報的權重 α', 'Weight on this quarter’s true return α'])} = <b data-v></b></span><input id="${id}-a" type="range" min="0.1" max="1" step="0.05" value="${d(p.a, 0.4)}"></label>
      <div class="wr" aria-live="polite"></div><div class="chw"></div>` +
      legend(L, [['k4', ['真實回報', 'True return']], ['k2', ['估值為本的回報', 'Appraisal-based return']]]) +
      `<p class="note2">${L(['估值為本的回報 = α × 本季真實回報 + (1 − α) × 上季估值回報。估值師參考過去的成交和估值，令報告的回報較平滑：波動率被低估，而且回報出現正自相關。', 'Appraisal-based return = α × this quarter’s true return + (1 − α) × last quarter’s appraisal-based return. Appraisers lean on past deals and valuations, so reported returns are smoother: volatility is understated and returns show positive autocorrelation.'])}</p>`;
    function calc() {
      const a = clamp(val(el, id + '-a'), 0.1, 1);
      el.querySelector('[data-v]').textContent = fmt(a, 2);
      const sm = []; TRUE_R.forEach((r, i) => sm.push(i ? a * r + (1 - a) * sm[i - 1] : r));
      const s1 = sd(TRUE_R), s2 = sd(sm);
      el.querySelector('.wr').innerHTML =
        fig(L, ['真實回報的標準差（每季）', 'Std dev of true returns (quarterly)'], pc(s1, 2)) +
        fig(L, ['估值回報的標準差（每季）', 'Std dev of appraisal returns (quarterly)'], pc(s2, 2)) +
        fig(L, ['波動率被低估的比例', 'Volatility understated by'], pc((1 - s2 / s1) * 100, 0)) +
        fig(L, ['估值回報的一階自相關', 'First-order autocorrelation of appraisal returns'], fmt(ac1(sm), 2));
      const all = TRUE_R.concat(sm), yy = nice(Math.min(...all), Math.max(...all), 4), xs = TRUE_R.map((_, i) => i + 1);
      el.querySelector('.chw').innerHTML = chart({ w: cw(el), x: [1, TRUE_R.length], y: [yy.lo, yy.hi], xt: [1, 5, 10, 15, 20], yt: yy.t, zero: true, xf: (v) => 'Q' + fmt(v, 0), yf: (v) => fmt(v, 0) + '%',
        lines: [{ pts: xs.map((x, i) => [x, TRUE_R[i]]), c: 'l4' }, { pts: xs.map((x, i) => [x, sm[i]]), c: 'l2' }] });
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
    onWidth(el, calc);
  };
})();
