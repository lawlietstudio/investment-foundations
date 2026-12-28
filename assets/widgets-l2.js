/*
  CFA Level II calculators. Same conventions as widgets.js. Most are plain "inputs → figures" tools,
  so they share one helper: tool(el, params, h, { in, out, note }).
    in:   [[key, [zh, en], default, step, attributes]]   (params[key] overrides the default)
    out:  (v) => [[[zh, en], text, tone]]                 v holds the input numbers by key
    note: (v) => [zh, en]
*/
(function () {
  'use strict';
  const IF = (window.IF = window.IF || {});
  const W = (IF.widgets = IF.widgets || {});
  const { fmt, sgn, tone, val, inp, fig, head } = IF.wk;
  let uid = 0;
  const pc = (x, k = 2) => fmt(x, k) + '%';
  function tool(el, p, h, o) {
    const { L } = h, id = 'q' + (++uid);
    el.innerHTML = head(L, p) + `<div class="wf">${o.in.map(([k, lab, def, step, attr]) => inp(L, `${id}-${k}`, lab, p[k] == null ? def : p[k], step || 'any', attr || '')).join('')}</div><div class="wr" aria-live="polite"></div><p class="note2" data-x></p>`;
    const calc = () => {
      const v = {};
      o.in.forEach(([k]) => { v[k] = val(el, `${id}-${k}`) || 0; });
      el.querySelector('.wr').innerHTML = o.out(v).map(([lab, x, t]) => fig(L, lab, x, t || '')).join('');
      el.querySelector('[data-x]').innerHTML = o.note ? L(o.note(v)) : '';
      h.tag(el);
    };
    el.addEventListener('input', calc);
    calc();
  }
  IF.tool = tool;

  /* mreg: goodness of fit of a multiple regression. params: { n, k, sst, sse } */
  W.mreg = function (el, p, h) {
    tool(el, p, h, {
      in: [['n', ['觀察值數目 n', 'Observations n'], 60, '1', 'min="5"'], ['k', ['自變數數目 k', 'Independent variables k'], 3, '1', 'min="1"'], ['sst', ['總變異 SST', 'Total variation SST'], 120, '1', 'min="0"'], ['sse', ['殘差平方和 SSE', 'Sum of squared errors SSE'], 48, '1', 'min="0"']],
      out: (v) => {
        const k = Math.max(1, Math.round(v.k)), n = Math.max(k + 2, Math.round(v.n)), sst = Math.max(1e-6, v.sst), sse = Math.min(sst, Math.max(1e-6, v.sse)), df = n - k - 1;
        const r2 = 1 - sse / sst, ln = n * Math.log(sse / n);
        return [[['R²', 'R²'], pc(r2 * 100, 1)], [['經調整 R²', 'Adjusted R²'], pc((1 - (n - 1) / df * (1 - r2)) * 100, 1)], [['F 統計量', 'F-statistic'], fmt((sst - sse) / k / (sse / df), 2)], [['估計標準誤', 'Standard error of estimate'], fmt(Math.sqrt(sse / df), 3)], [['AIC', 'AIC'], fmt(ln + 2 * (k + 1), 2)], [['BIC', 'BIC'], fmt(ln + Math.log(n) * (k + 1), 2)]];
      },
      note: () => ['加入自變數而 SSE 幾乎不變時，R² 不會下降，但經調整 R² 會下降，AIC 和 BIC 會上升。', 'If you add a variable and SSE barely moves, R² does not fall, but adjusted R² does, and AIC and BIC rise.']
    });
  };

  /* logit: probability from a logistic regression with one variable. params: { b0, b1, x } */
  W.logit = function (el, p, h) {
    const P = (z) => 1 / (1 + Math.exp(-z));
    tool(el, p, h, {
      in: [['b0', ['截距 b₀', 'Intercept b₀'], -1.5, '0.1'], ['b1', ['斜率 b₁', 'Slope b₁'], 0.8, '0.1'], ['x', ['自變數 X', 'Variable X'], 2, '0.5']],
      out: (v) => { const z = v.b0 + v.b1 * v.x; return [[['對數勝算', 'Log odds'], fmt(z, 2)], [['事件概率', 'Probability of the event'], pc(P(z) * 100, 1)], [['勝算比 e^b₁', 'Odds ratio e^b₁'], fmt(Math.exp(v.b1), 3)], [['X 加 1 後的概率', 'Probability if X rises by 1'], pc(P(z + v.b1) * 100, 1)]]; },
      note: () => ['X 每增加 1，勝算乘以同一個倍數，但概率的變化並不固定：接近 0% 或 100% 時變化較小。', 'Each extra unit of X multiplies the odds by the same factor, but the change in probability is not constant: it is smaller near 0% or 100%.']
    });
  };

  /* ar1: forecasts from an AR(1) model. params: { b0, b1, x } */
  W.ar1 = function (el, p, h) {
    tool(el, p, h, {
      in: [['b0', ['截距 b₀', 'Intercept b₀'], 1.2, '0.1'], ['b1', ['滯後係數 b₁', 'Lag coefficient b₁'], 0.7, '0.05'], ['x', ['現值 xₜ', 'Current value xₜ'], 6, '0.5']],
      out: (v) => { const f1 = v.b0 + v.b1 * v.x, f2 = v.b0 + v.b1 * f1; return [[['一期後的預測', 'One-period forecast'], fmt(f1, 3)], [['兩期後的預測', 'Two-period forecast'], fmt(f2, 3)], [['均值回歸水平', 'Mean-reverting level'], Math.abs(v.b1) < 1 ? fmt(v.b0 / (1 - v.b1), 3) : '—']]; },
      note: (v) => (Math.abs(v.b1) < 1 ? ['|b₁| 小於 1：預測會逐步走向 b₀ ÷ (1 − b₁)。', '|b₁| is below 1: forecasts move step by step towards b₀ ÷ (1 − b₁).'] : ['|b₁| 不小於 1：序列並非協方差平穩，沒有有限的均值回歸水平，要先作一階差分。', '|b₁| is not below 1: the series is not covariance stationary and has no finite mean-reverting level; first-difference it.'])
    });
  };

  /* confm: classification measures from a confusion matrix. params: { tp, fp, fn, tn } */
  W.confm = function (el, p, h) {
    const q = (a, b) => (b ? pc(a / b * 100, 1) : '—');
    tool(el, p, h, {
      in: [['tp', ['真陽性 TP', 'True positives TP'], 84, '1', 'min="0"'], ['fp', ['假陽性 FP', 'False positives FP'], 16, '1', 'min="0"'], ['fn', ['假陰性 FN', 'False negatives FN'], 36, '1', 'min="0"'], ['tn', ['真陰性 TN', 'True negatives TN'], 164, '1', 'min="0"']],
      out: (v) => [[['精確率', 'Precision'], q(v.tp, v.tp + v.fp)], [['召回率', 'Recall'], q(v.tp, v.tp + v.fn)], [['準確率', 'Accuracy'], q(v.tp + v.tn, v.tp + v.fp + v.fn + v.tn)], [['F1 分數', 'F1 score'], q(2 * v.tp, 2 * v.tp + v.fp + v.fn)], [['假陽性率', 'False positive rate'], q(v.fp, v.fp + v.tn)]],
      note: () => ['假陽性的代價高，應重視精確率；假陰性的代價高，應重視召回率。', 'When false positives are costly, watch precision; when false negatives are costly, watch recall.']
    });
  };

  /* triarb: triangular arbitrage. a/b and b/c quotes imply an a/c quote. params: { b1, a1, b2, a2, b3, a3 } */
  W.triarb = function (el, p, h) {
    tool(el, p, h, {
      in: [['b1', ['JPY/USD 買入價', 'JPY/USD bid'], 149.80, '0.01'], ['a1', ['JPY/USD 賣出價', 'JPY/USD offer'], 149.90, '0.01'], ['b2', ['USD/EUR 買入價', 'USD/EUR bid'], 1.0998, '0.0001'], ['a2', ['USD/EUR 賣出價', 'USD/EUR offer'], 1.1002, '0.0001'], ['b3', ['交易商 JPY/EUR 買入價', "Dealer's JPY/EUR bid"], 165.20, '0.01'], ['a3', ['交易商 JPY/EUR 賣出價', "Dealer's JPY/EUR offer"], 165.35, '0.01']],
      out: (v) => {
        const ib = v.b1 * v.b2, ia = v.a1 * v.a2, up = v.b3 - ia, dn = ib - v.a3, g = Math.max(up, dn);
        return [[['隱含 JPY/EUR 買入價', 'Implied JPY/EUR bid'], fmt(ib, 3)], [['隱含 JPY/EUR 賣出價', 'Implied JPY/EUR offer'], fmt(ia, 3)], [['每 1 歐元的套利利潤（日圓）', 'Arbitrage profit per EUR 1 (JPY)'], g > 0 ? fmt(g, 3) : '0', g > 0 ? 'pos' : '']];
      },
      note: (v) => { const ib = v.b1 * v.b2, ia = v.a1 * v.a2; return v.b3 > ia ? ['經美元買入歐元，再賣給交易商。', 'Buy euros through the dollar and sell them to the dealer.'] : v.a3 < ib ? ['向交易商買入歐元，再經美元賣出。', 'Buy euros from the dealer and sell them through the dollar.'] : ['兩組報價重疊，沒有套利機會。', 'The two quotes overlap, so there is no arbitrage.']; }
    });
  };

  /* fwdmtm: mark-to-market value of a long position in the base currency. params: { n, k, f, r, d } */
  W.fwdmtm = function (el, p, h) {
    tool(el, p, h, {
      in: [['n', ['買入的基礎貨幣（百萬）', 'Base currency bought (million)'], 10, '1'], ['k', ['合約遠期匯率', 'Contract forward rate'], 1.1, '0.001'], ['f', ['現時同日到期的遠期匯率', 'Current forward rate, same date'], 1.115, '0.001'], ['r', ['報價貨幣年利率（%）', 'Price currency rate (% a year)'], 4.4, '0.1'], ['d', ['剩餘日數', 'Days left'], 90, '1']],
      out: (v) => { const g = (v.f - v.k) * v.n * 1e6, x = g / (1 + v.r / 100 * v.d / 360); return [[['到期日的盈虧', 'Gain at settlement'], fmt(g, 0), tone(g)], [['今日市值（折現後）', 'Value today (discounted)'], fmt(x, 0), tone(x)]]; },
      note: () => ['平倉要用現時的賣出基礎貨幣遠期價，再以報價貨幣的利率折現。', 'Close out at the current forward rate for selling the base currency, then discount at the price currency interest rate.']
    });
  };

  /* fxcarry: carry trade profit. params: { rf, ri, dx, lev } */
  W.fxcarry = function (el, p, h) {
    tool(el, p, h, {
      in: [['rf', ['借入貨幣利率（%）', 'Funding currency rate (%)'], 0.5, '0.25'], ['ri', ['投資貨幣利率（%）', 'Investment currency rate (%)'], 4.5, '0.25'], ['dx', ['投資貨幣升貶（%）', 'Change in investment currency (%)'], -3, '0.5']],
      out: (v) => { const r = ((1 + v.ri / 100) * (1 + v.dx / 100) - 1) * 100 - v.rf + 1e-9, be = ((1 + v.rf / 100) / (1 + v.ri / 100) - 1) * 100; return [[['套息交易利潤', 'Carry trade profit'], sgn(r) + '%', tone(r)], [['打和的匯率變動', 'Break-even currency move'], sgn(be) + '%']]; },
      note: () => ['如果無拋補利率平價成立，投資貨幣的跌幅剛好抵銷利差，利潤便是零。', 'If uncovered interest rate parity held, the investment currency would fall by just enough to wipe out the rate gap.']
    });
  };

  /* solow: growth accounting and the neoclassical steady state (percent). params: { a, al, k, l } */
  W.solow = function (el, p, h) {
    tool(el, p, h, {
      in: [['a', ['全要素生產率增長（%）', 'TFP growth (%)'], 1.2, '0.1'], ['al', ['資本份額 α', 'Capital share α'], 0.4, '0.05', 'min="0" max="0.9"'], ['k', ['資本增長（%）', 'Capital growth (%)'], 4, '0.5'], ['l', ['勞動增長（%）', 'Labour growth (%)'], 0.5, '0.1']],
      out: (v) => { const al = Math.min(0.9, Math.max(0, v.al)); return [[['潛在 GDP 增長', 'Potential GDP growth'], pc(v.a + al * v.k + (1 - al) * v.l)], [['其中資本的貢獻', 'Of which capital'], pc(al * v.k)], [['其中勞動的貢獻', 'Of which labour'], pc((1 - al) * v.l)], [['穩態人均產出增長', 'Steady-state growth per worker'], pc(v.a / (1 - al))], [['穩態總產出增長', 'Steady-state total growth'], pc(v.a / (1 - al) + v.l)]]; },
      note: () => ['穩態增長不受儲蓄率或資本增長影響：把資本增長調高，只會改變第一個數字。', 'Steady-state growth does not depend on saving or capital growth: raising capital growth changes only the first figure.']
    });
  };

  /* eqmeth: one year of the equity method. params: { p, s, bv, fx, life, ni, div } */
  W.eqmeth = function (el, p, h) {
    tool(el, p, h, {
      in: [['p', ['收購價', 'Purchase price'], 500, '10'], ['s', ['持股比率（%）', 'Stake (%)'], 30, '1'], ['bv', ['被投資公司淨資產帳面值', "Investee's net assets (book)"], 1200, '10'], ['fx', ['物業設備公允值高於帳面值', 'PP&E fair value above book'], 200, '10'], ['life', ['剩餘年期', 'Remaining life (years)'], 10, '1', 'min="1"'], ['ni', ['淨利潤', 'Net income'], 150, '10'], ['div', ['股息', 'Dividends'], 50, '10']],
      out: (v) => { const s = v.s / 100, ex = v.p - s * v.bv, am = s * v.fx / Math.max(1, v.life), inc = s * v.ni - am; return [[['收購差額', 'Excess purchase price'], fmt(ex, 1)], [['其中商譽', 'Of which goodwill'], fmt(ex - s * v.fx, 1)], [['計入損益的權益收益', 'Equity income'], fmt(inc, 1), tone(inc)], [['年末投資帳面值', 'Year-end carrying amount'], fmt(v.p + inc - s * v.div, 1)]]; },
      note: () => ['收到的股息減少投資帳面值，不是收入；分配至物業設備的差額要折舊，商譽則不攤銷。', 'Dividends received cut the carrying amount and are not income; the excess given to PP&amp;E is depreciated, while goodwill is not amortised.']
    });
  };

  /* dbplan: a defined-benefit plan's year. params: { pbo, sc, r, al, ben, fa, ret, con } */
  W.dbplan = function (el, p, h) {
    tool(el, p, h, {
      in: [['pbo', ['年初福利責任', 'Opening obligation'], 800, '10'], ['sc', ['服務成本', 'Service cost'], 40, '5'], ['r', ['折現率（%）', 'Discount rate (%)'], 5, '0.25'], ['al', ['精算虧損（收益為負）', 'Actuarial loss (gain negative)'], 20, '5'], ['ben', ['支付福利', 'Benefits paid'], 50, '5'], ['fa', ['年初計劃資產', 'Opening plan assets'], 700, '10'], ['ret', ['資產實際回報', 'Actual return on assets'], 42, '5'], ['con', ['僱主供款', 'Employer contributions'], 60, '5']],
      out: (v) => {
        const i = v.r / 100, o = v.pbo * (1 + i) + v.sc + v.al - v.ben, a = v.fa + v.ret + v.con - v.ben, pl = v.sc + i * (v.pbo - v.fa), tot = v.sc + i * v.pbo + v.al - v.ret;
        return [[['年末福利責任', 'Closing obligation'], fmt(o, 1)], [['年末計劃資產', 'Closing plan assets'], fmt(a, 1)], [['年末資金狀況', 'Closing funded status'], sgn(a - o, 1), tone(a - o)], [['退休金總成本', 'Total periodic cost'], fmt(tot, 1)], [['IFRS 計入損益', 'IFRS: in profit or loss'], fmt(pl, 1)], [['IFRS 計入其他全面收益的虧損', 'IFRS: loss in OCI'], fmt(tot - pl, 1)]];
      },
      note: () => ['總成本 = 供款 − 資金狀況的變化；IFRS 把重新計量部分放在其他全面收益，之後不會轉回損益。', 'Total cost = contributions − the change in funded status. IFRS puts remeasurements in OCI and never recycles them.']
    });
  };

  /* cta: translation adjustment under the current rate method. params: { e0, ni, div, s0, sa, s1 } */
  W.cta = function (el, p, h) {
    tool(el, p, h, {
      in: [['e0', ['年初淨資產（當地貨幣）', 'Opening net assets (local)'], 400, '10'], ['ni', ['淨利潤（當地貨幣）', 'Net income (local)'], 50, '5'], ['div', ['年末股息（當地貨幣）', 'Year-end dividends (local)'], 0, '5'], ['s0', ['年初匯率', 'Opening rate'], 1.2, '0.01'], ['sa', ['平均匯率', 'Average rate'], 1.15, '0.01'], ['s1', ['年末匯率', 'Closing rate'], 1.1, '0.01']],
      out: (v) => { const x = (v.e0 + v.ni - v.div) * v.s1, c = x - v.e0 * v.s0 - v.ni * v.sa + v.div * v.s1; return [[['年末淨資產（折算後）', 'Closing net assets, translated'], fmt(x, 1)], [['淨利潤（折算後）', 'Net income, translated'], fmt(v.ni * v.sa, 1)], [['本年累計折算調整的變化', "This year's change in CTA"], sgn(c, 1), tone(c)]]; },
      note: () => ['淨資產風險敞口遇上當地貨幣貶值，產生折算虧損，計入權益而不影響利潤。', 'A net asset exposure plus a falling local currency gives a translation loss, taken to equity rather than profit.']
    });
  };

  /* accr: accruals ratios. params: { n0, n1, ni, cfo, cfi } */
  W.accr = function (el, p, h) {
    tool(el, p, h, {
      in: [['n0', ['年初營運淨資產', 'Opening net operating assets'], 500, '10'], ['n1', ['年末營運淨資產', 'Closing net operating assets'], 620, '10'], ['ni', ['淨利潤', 'Net income'], 80, '5'], ['cfo', ['營運現金流', 'Cash from operations'], 50, '5'], ['cfi', ['投資現金流', 'Cash from investing'], -90, '5']],
      out: (v) => { const a = (v.n0 + v.n1) / 2 || 1; return [[['資產負債表應計比率', 'Balance sheet accruals ratio'], pc((v.n1 - v.n0) / a * 100, 1)], [['現金流量表應計比率', 'Cash flow accruals ratio'], pc((v.ni - v.cfo - v.cfi) / a * 100, 1)]]; },
      note: () => ['比率愈高，利潤愈依賴應計項目，持續性通常愈低。要與同業和過往比較。', 'The higher the ratio, the more profit rests on accruals and the less persistent it tends to be. Compare with peers and past years.']
    });
  };
})();
