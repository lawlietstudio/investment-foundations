/*
  CFA Level I · Portfolio Construction calculators.
  Same conventions as widgets.js: each widget is a function (el, params, h) that draws into el;
  h holds the bilingual helpers L, B, T and tag. Number and chart helpers come from IF.wk.
*/
(function () {
  'use strict';
  const IF = (window.IF = window.IF || {});
  const W = (IF.widgets = IF.widgets || {});
  const { fmt, sgn, tone, val, inp, fig, head, nice, chart, cw, onWidth, legend, whole } = IF.wk;
  const yp = (v) => fmt(v, whole(v) ? 0 : 1) + '%';

  let uid = 0;
  const nid = () => 'p' + (++uid);
  const d = (v, x) => (v == null ? x : v);
  const pc = (x, k = 2) => fmt(x, k) + '%';
  const clamp = (x, lo, hi) => Math.max(lo, Math.min(hi, x));

  /* frontier: two risky assets, the minimum-variance frontier, the tangency portfolio, the capital allocation line and the optimal mix for a given risk aversion.
     params: { e1, s1, e2, s2 (% expected return and risk of each asset), rho, rf (%), a (risk aversion) } */
  W.frontier = function (el, p, h) {
    const { L, T } = h;
    const id = nid();
    el.innerHTML = head(L, p) +
      `<div class="wf">${inp(L, id + '-e1', ['股票預期回報 %', 'Shares: expected return %'], d(p.e1, 9), '0.5')}${inp(L, id + '-s1', ['股票標準差 %', 'Shares: standard deviation %'], d(p.s1, 18), '0.5', 'min="0.1"')}${inp(L, id + '-e2', ['債券預期回報 %', 'Bonds: expected return %'], d(p.e2, 4), '0.5')}${inp(L, id + '-s2', ['債券標準差 %', 'Bonds: standard deviation %'], d(p.s2, 6), '0.5', 'min="0.1"')}${inp(L, id + '-r', ['相關係數', 'Correlation'], d(p.rho, 0.2), '0.05', 'min="-1" max="1"')}${inp(L, id + '-f', ['無風險利率 %', 'Risk-free rate %'], d(p.rf, 2.5), '0.25', 'min="0"')}${inp(L, id + '-a', ['風險厭惡係數 A', 'Risk aversion A'], d(p.a, 6), '0.5', 'min="0.5" max="20"')}</div>
      <div class="wr" aria-live="polite"></div><div class="chw"></div>` +
      legend(L, [['k1', ['最低方差前緣', 'Minimum-variance frontier']], ['k4', ['資本配置線', 'Capital allocation line']]]) +
      `<p class="note2">${L(['不容許沽空。切點組合是兩項風險資產中夏普比率最高的組合；最佳組合把 y* = (E(R<sub>T</sub>) − R<sub>f</sub>) ÷ (A × σ<sub>T</sub>²) 投資於切點組合，其餘投資於無風險資產（y* 大於 1 代表借錢投資）。效用 U = E(R) − ½ × A × σ²。', 'No short selling. The tangency portfolio is the mix of the two risky assets with the highest Sharpe ratio; the optimal portfolio puts y* = (E(R<sub>T</sub>) − R<sub>f</sub>) ÷ (A × σ<sub>T</sub>²) in it and the rest in the risk-free asset (y* above 1 means borrowing). Utility U = E(R) − ½ × A × σ².'])}</p>`;
    function calc() {
      const e1 = val(el, id + '-e1') / 100, s1 = Math.max(0.001, val(el, id + '-s1') / 100), e2 = val(el, id + '-e2') / 100, s2 = Math.max(0.001, val(el, id + '-s2') / 100), r = clamp(val(el, id + '-r'), -1, 1), rf = Math.max(0, val(el, id + '-f') / 100), A = clamp(val(el, id + '-a'), 0.5, 20);
      const port = (w) => ({ w, e: w * e1 + (1 - w) * e2, s: Math.sqrt(Math.max(0, w * w * s1 * s1 + (1 - w) * (1 - w) * s2 * s2 + 2 * w * (1 - w) * r * s1 * s2)) });
      const pts = Array.from({ length: 1001 }, (_, i) => port(i / 1000));
      const gmv = pts.reduce((b, x) => (x.s < b.s ? x : b));
      const tan = pts.reduce((b, x) => ((x.e - rf) / x.s > (b.e - rf) / b.s ? x : b));
      const sh = (tan.e - rf) / tan.s, y = sh > 0 ? (tan.e - rf) / (A * tan.s * tan.s) : 0, ec = rf + y * (tan.e - rf), sc = y * tan.s, u = ec - 0.5 * A * sc * sc;
      el.querySelector('.wr').innerHTML =
        fig(L, ['全局最低方差組合：股票比重', 'Global minimum-variance: share weight'], pc(gmv.w * 100, 1)) +
        fig(L, ['全局最低方差組合：標準差', 'Global minimum-variance: std dev'], pc(gmv.s * 100, 2)) +
        fig(L, ['切點組合：股票比重', 'Tangency portfolio: share weight'], pc(tan.w * 100, 1)) +
        fig(L, ['切點組合：回報 ／ 標準差', 'Tangency: return / std dev'], `${pc(tan.e * 100, 2)} ／ ${pc(tan.s * 100, 2)}`) +
        fig(L, ['切點組合的夏普比率', 'Tangency Sharpe ratio'], fmt(sh, 3)) +
        fig(L, ['投資於切點組合的比例 y*', 'Share in the tangency portfolio y*'], pc(y * 100, 1)) +
        fig(L, ['最佳組合：回報 ／ 標準差', 'Optimal portfolio: return / std dev'], `${pc(ec * 100, 2)} ／ ${pc(sc * 100, 2)}`) +
        fig(L, ['最佳組合的效用', 'Utility of the optimal portfolio'], fmt(u * 100, 2) + '%');
      const xmax = Math.max(s1, s2, sc) * 1.15 * 100, emx = Math.max(e1, e2, ec, rf + sh * xmax / 100) * 100, yy = nice(Math.min(rf * 100, e1 * 100, e2 * 100) - 0.5, emx + 0.5, 4);
      el.querySelector('.chw').innerHTML = chart({ w: cw(el), x: [0, xmax], y: [yy.lo, yy.hi], xt: nice(0, xmax, 5).t, yt: yy.t, xf: (v) => fmt(v, 0) + '%', yf: yp,
        lines: [{ pts: pts.filter((_, i) => i % 20 === 0).map((x) => [x.s * 100, x.e * 100]), c: 'l1' }, { pts: [[0, rf * 100], [xmax, (rf + sh * xmax / 100) * 100]], c: 'l4' }],
        dots: [{ x: gmv.s * 100, y: gmv.e * 100, r: 4 }, { x: tan.s * 100, y: tan.e * 100, c: 'd2' }, { x: sc * 100, y: ec * 100, r: 4 }],
        txt: [{ x: gmv.s * 100, y: gmv.e * 100, t: T(['最低方差', 'Min-variance']), dy: 16 }, { x: tan.s * 100, y: tan.e * 100, t: T(['切點', 'Tangency']), dx: 8, dy: 16 }, { x: sc * 100, y: ec * 100, t: T(['最佳', 'Optimal']), a: 'end', dx: -8 }] });
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
    onWidth(el, calc);
    if (h.onLang) h.onLang(calc);
  };

  /* cml: mixing the risk-free asset with the market portfolio, lending or borrowing, with a borrowing rate that can be above the lending rate.
     params: { rf (lending rate %), rb (borrowing rate %), rm (% expected market return), sm (% market std dev), w (% of own money in the market portfolio) } */
  W.cml = function (el, p, h) {
    const { L } = h;
    const id = nid();
    el.innerHTML = head(L, p) +
      `<div class="wf">${inp(L, id + '-f', ['無風險利率（貸出）%', 'Risk-free lending rate %'], d(p.rf, 3), '0.25', 'min="0"')}${inp(L, id + '-b', ['借款利率 %', 'Borrowing rate %'], d(p.rb, 5), '0.25', 'min="0"')}${inp(L, id + '-m', ['市場組合預期回報 %', 'Market portfolio: expected return %'], d(p.rm, 9), '0.5')}${inp(L, id + '-s', ['市場組合標準差 %', 'Market portfolio: standard deviation %'], d(p.sm, 16), '0.5', 'min="0.1"')}${inp(L, id + '-w', ['投資於市場組合的比例 %', 'Share in the market portfolio %'], d(p.w, 150), '10', 'min="0" max="300"')}</div>
      <div class="wr" aria-live="polite"></div><div class="chw"></div>` +
      legend(L, [['k1', ['資本市場線（借款利率較高時）', 'Capital market line (higher borrowing rate)']], ['k4', ['以無風險利率借款時的資本市場線', 'Capital market line if borrowing at the risk-free rate']], ['d2', ['你的組合', 'Your portfolio']]]) +
      `<p class="note2">${L(['比例大於 100% 代表借款投資；借款利率高於無風險利率時，資本市場線在市場組合 M 之後變得較平。', 'A share above 100% means borrowing to invest; when the borrowing rate is above the risk-free rate, the capital market line flattens beyond the market portfolio M.'])}</p>`;
    function calc() {
      const rf = Math.max(0, val(el, id + '-f')), rb = Math.max(rf, val(el, id + '-b')), rm = val(el, id + '-m'), sm = Math.max(0.1, val(el, id + '-s')), w = clamp(val(el, id + '-w'), 0, 300) / 100;
      const at = (x) => (x <= 1 ? (1 - x) * rf + x * rm : x * rm - (x - 1) * rb);
      const er = at(w), sd = w * sm, sl = (rm - rf) / sm, sb = (rm - rb) / sm;
      el.querySelector('.wr').innerHTML =
        fig(L, w <= 1 ? ['投資於無風險資產（貸出）', 'In the risk-free asset (lending)'] : ['借入的資金', 'Borrowed'], pc(Math.abs(1 - w) * 100, 0)) +
        fig(L, ['組合預期回報', 'Portfolio expected return'], pc(er, 2)) +
        fig(L, ['組合標準差', 'Portfolio standard deviation'], pc(sd, 2)) +
        fig(L, ['M 之前的斜率（夏普比率）', 'Slope before M (Sharpe ratio)'], fmt(sl, 3)) +
        fig(L, ['M 之後的斜率', 'Slope beyond M'], fmt(sb, 3));
      const xm = 3 * sm, ys = [rf, at(3), rf + 3 * (rm - rf), er], yy = nice(Math.min(0, ...ys), Math.max(...ys), 4);
      el.querySelector('.chw').innerHTML = chart({ w: cw(el), x: [0, xm], y: [yy.lo, yy.hi], xt: nice(0, xm, 5).t, yt: yy.t, xf: (v) => fmt(v, 0) + '%', yf: yp,
        lines: [{ pts: [[sm, rm], [xm, rf + 3 * (rm - rf)]], c: 'l4' }, { pts: [[0, rf], [sm, rm], [xm, at(3)]], c: 'l1' }],
        dots: [{ x: sm, y: rm, r: 4 }, { x: sd, y: er, c: 'd2' }],
        txt: [{ x: sm, y: rm, t: 'M', a: 'end', dx: -8, dy: -8 }] });
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
    onWidth(el, calc);
    if (h.onLang) h.onLang(calc);
  };

  /* beta: beta from correlation and risk, the CAPM required return, alpha, and the split of total risk into systematic and nonsystematic parts.
     params: { rho (with the market), si, sm (% std devs), rf, rm (% expected market return), er (% the analyst's expected return) } */
  W.beta = function (el, p, h) {
    const { L, T } = h;
    const id = nid();
    el.innerHTML = head(L, p) +
      `<div class="wf">${inp(L, id + '-c', ['與市場的相關係數', 'Correlation with the market'], d(p.rho, 0.6), '0.05', 'min="-1" max="1"')}${inp(L, id + '-i', ['股票的標準差 %', 'Stock standard deviation %'], d(p.si, 30), '1', 'min="0"')}${inp(L, id + '-m', ['市場的標準差 %', 'Market standard deviation %'], d(p.sm, 16), '1', 'min="0.1"')}${inp(L, id + '-f', ['無風險利率 %', 'Risk-free rate %'], d(p.rf, 3), '0.25')}${inp(L, id + '-r', ['市場預期回報 %', 'Expected market return %'], d(p.rm, 8), '0.25')}${inp(L, id + '-e', ['分析員預期的回報 %', 'Analyst’s expected return %'], d(p.er, 11), '0.25')}</div>
      <div class="wr" aria-live="polite"></div><div class="chw"></div>` +
      legend(L, [['k1', ['證券市場線', 'Security market line']]]) +
      `<p class="note2">${L(['β = ρ × σ<sub>i</sub> ÷ σ<sub>m</sub>；CAPM 要求回報 = R<sub>f</sub> + β × [E(R<sub>m</sub>) − R<sub>f</sub>]；α = 預期回報 − 要求回報。系統性方差 = β² × σ<sub>m</sub>²，佔總方差的 ρ²，其餘是可以分散的非系統性風險。', 'β = ρ × σ<sub>i</sub> ÷ σ<sub>m</sub>; CAPM required return = R<sub>f</sub> + β × [E(R<sub>m</sub>) − R<sub>f</sub>]; α = expected return − required return. Systematic variance = β² × σ<sub>m</sub>², a ρ² share of total variance; the rest is diversifiable nonsystematic risk.'])}</p>`;
    function calc() {
      const c = clamp(val(el, id + '-c'), -1, 1), si = Math.max(0, val(el, id + '-i')), sm = Math.max(0.1, val(el, id + '-m')), rf = val(el, id + '-f'), rm = val(el, id + '-r'), er = val(el, id + '-e');
      const b = c * si / sm, req = rf + b * (rm - rf), al = er - req, tot = si * si, sys = b * b * sm * sm;
      el.querySelector('.wr').innerHTML =
        fig(L, ['β', 'Beta'], fmt(b, 3)) +
        fig(L, ['CAPM 要求回報', 'CAPM required return'], pc(req, 2)) +
        fig(L, ['α（預期 − 要求）', 'Alpha (expected − required)'], sgn(al, 2) + '%', tone(al)) +
        fig(L, ['判斷', 'Verdict'], L(Math.abs(al) < 0.005 ? ['定價合理（在證券市場線上）', 'Fairly priced (on the SML)'] : al > 0 ? ['低估（在證券市場線之上）', 'Undervalued (above the SML)'] : ['高估（在證券市場線之下）', 'Overvalued (below the SML)'])) +
        fig(L, ['系統性風險佔總方差', 'Systematic share of total variance'], tot > 0 ? pc(sys / tot * 100, 1) : '—') +
        fig(L, ['非系統性風險佔總方差', 'Nonsystematic share of total variance'], tot > 0 ? pc((1 - sys / tot) * 100, 1) : '—');
      const bx = Math.max(2, b + 0.4), ys = [rf, rf + bx * (rm - rf), er, req], yy = nice(Math.min(...ys, 0), Math.max(...ys), 4);
      el.querySelector('.chw').innerHTML = chart({ w: cw(el), x: [0, bx], y: [yy.lo, yy.hi], xt: nice(0, bx, 4).t, yt: yy.t, xf: (v) => fmt(v, 1), yf: yp,
        lines: [{ pts: [[0, rf], [bx, rf + bx * (rm - rf)]], c: 'l1' }], vx: [{ x: b }], dots: [{ x: 1, y: rm, r: 4 }, { x: b, y: er, c: 'd2' }],
        txt: [{ x: 1, y: rm, t: T(['市場', 'Market']), dy: 16 }, { x: b, y: er, t: T(['股票', 'Stock']) }] });
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
    onWidth(el, calc);
    if (h.onLang) h.onLang(calc);
  };
})();
