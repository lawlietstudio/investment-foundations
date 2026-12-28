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
      el.querySelector('.wr').innerHTML = o.out(v).map(([lab, x, t]) => fig(L, typeof lab === 'string' ? [lab, lab] : lab, x, t || '')).join('');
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

  /* bbeps: buyback with cash or debt, effect on EPS and book value per share. params: { ni, sh, px, buy, r, t, bv } */
  W.bbeps = function (el, p, h) {
    tool(el, p, h, {
      in: [['ni', ['淨利潤（百萬）', 'Net income (million)'], 250, '10'], ['sh', ['股數（百萬）', 'Shares (million)'], 100, '5'], ['px', ['回購價', 'Buyback price'], 40, '1'], ['buy', ['回購股數（百萬）', 'Shares bought (million)'], 10, '1'], ['r', ['稅前資金成本（%）', 'Pre-tax cost of funds (%)'], 5, '0.5'], ['t', ['稅率（%）', 'Tax rate (%)'], 25, '1'], ['bv', ['股東權益（百萬）', "Shareholders' equity (million)"], 2000, '50']],
      out: (v) => { const n = Math.max(1e-6, v.sh - v.buy), e0 = v.ni / (v.sh || 1), k = v.r * (1 - v.t / 100), e1 = (v.ni - v.buy * v.px * k / 100) / n; return [[['回購前每股盈利', 'EPS before'], fmt(e0, 3)], [['回購後每股盈利', 'EPS after'], fmt(e1, 3), tone(e1 - e0)], [['盈利收益率', 'Earnings yield'], pc(e0 / (v.px || 1) * 100)], [['稅後資金成本', 'After-tax cost of funds'], pc(k)], [['每股帳面值', 'Book value per share'], `${fmt(v.bv / (v.sh || 1), 2)} → ${fmt((v.bv - v.buy * v.px) / n, 2)}`]]; },
      note: () => ['盈利收益率高於稅後資金成本，每股盈利才會上升。以高於每股帳面值的價格回購，每股帳面值會下降。', 'EPS rises only when the earnings yield exceeds the after-tax cost of funds. Buying above book value per share lowers it.']
    });
  };

  /* gkroner: Grinold–Kroner equity risk premium (percent). params: { dy, ds, i, g, pe, rf } */
  W.gkroner = function (el, p, h) {
    tool(el, p, h, {
      in: [['dy', ['股息率（%）', 'Dividend yield (%)'], 2.5, '0.1'], ['ds', ['股數變化（%，回購為負）', 'Change in shares (%, buybacks negative)'], -0.5, '0.1'], ['i', ['預期通脹（%）', 'Expected inflation (%)'], 2.2, '0.1'], ['g', ['實質盈利增長（%）', 'Real earnings growth (%)'], 1.8, '0.1'], ['pe', ['市盈率變化（%）', 'Change in P/E (%)'], -0.3, '0.1'], ['rf', ['無風險利率（%）', 'Risk-free rate (%)'], 3.5, '0.1']],
      out: (v) => { const inc = v.dy - v.ds, r = inc + v.i + v.g + v.pe; return [[['收益部分', 'Income return'], pc(inc)], [['名義盈利增長', 'Nominal earnings growth'], pc(v.i + v.g)], [['預期股票回報', 'Expected equity return'], pc(r)], [['股票風險溢價', 'Equity risk premium'], pc(r - v.rf), tone(r - v.rf)]]; },
      note: () => ['股數變化要減去：發行新股拖低每股回報，回購則提高。', 'The change in shares is subtracted: new issues cut the return per share and buybacks add to it.']
    });
  };

  /* accretion: EPS effect of an acquisition. params: { ni, sh, px, tni, cost, dp, r, t, syn } */
  W.accretion = function (el, p, h) {
    tool(el, p, h, {
      in: [['ni', ['收購方淨利潤（百萬）', "Acquirer's net income (million)"], 400, '10'], ['sh', ['收購方股數（百萬）', "Acquirer's shares (million)"], 200, '5'], ['px', ['收購方股價', "Acquirer's share price"], 40, '1'], ['tni', ['目標公司淨利潤（百萬）', "Target's net income (million)"], 100, '10'], ['cost', ['收購代價（百萬）', 'Purchase price (million)'], 1600, '50'], ['dp', ['以債務支付（%）', 'Paid with debt (%)'], 50, '10', 'min="0" max="100"'], ['r', ['債務利率（%）', 'Interest rate (%)'], 6, '0.5'], ['t', ['稅率（%）', 'Tax rate (%)'], 25, '1'], ['syn', ['稅後協同效益（百萬）', 'After-tax synergies (million)'], 30, '10']],
      out: (v) => { const d = Math.min(100, Math.max(0, v.dp)) / 100, ns = v.cost * (1 - d) / (v.px || 1), i = v.cost * d * v.r / 100 * (1 - v.t / 100), e0 = v.ni / (v.sh || 1), e1 = (v.ni + v.tni - i + v.syn) / (v.sh + ns || 1); return [[['收購前每股盈利', 'EPS before'], fmt(e0, 3)], [['新發行股數（百萬）', 'New shares (million)'], fmt(ns, 1)], [['備考每股盈利', 'Pro forma EPS'], fmt(e1, 3)], [['增厚或攤薄', 'Accretion or dilution'], sgn((e1 / e0 - 1) * 100, 1) + '%', tone(e1 - e0)]]; },
      note: () => ['每股盈利增厚，不代表收購創造價值；還要比較付出的溢價與協同效益的現值。', 'EPS accretion doesn’t prove a deal creates value; compare the premium paid with the present value of synergies.']
    });
  };

  /* hmodel: H-model and Gordon value. params: { d0, r, gs, gl, yrs } */
  W.hmodel = function (el, p, h) {
    tool(el, p, h, {
      in: [['d0', ['現時股息 D₀', 'Current dividend D₀'], 2, '0.1'], ['r', ['股本回報要求（%）', 'Required return (%)'], 9, '0.5'], ['gs', ['初期增長率（%）', 'Initial growth (%)'], 14, '1'], ['gl', ['長期增長率（%）', 'Long-run growth (%)'], 4, '0.5'], ['yrs', ['增長率下降所需年數', 'Years for growth to decline'], 8, '1', 'min="0"']],
      out: (v) => { const d = (v.r - v.gl) / 100; if (d <= 0) return [[['價值', 'Value'], '—']]; const base = v.d0 * (1 + v.gl / 100) / d, ex = v.d0 * v.yrs / 2 * (v.gs - v.gl) / 100 / d; return [[['只按長期增長的價值', 'Value at long-run growth only'], fmt(base, 2)], [['高增長帶來的額外價值', 'Extra value from high growth'], fmt(ex, 2)], [['H 模型價值', 'H-model value'], fmt(base + ex, 2)]]; },
      note: (v) => (v.r > v.gl ? ['H 是下降期的一半。增長率由高位直線下降至長期水平。', 'H is half the decline period. Growth falls in a straight line from its initial to its long-run rate.'] : ['回報要求必須高於長期增長率。', 'The required return must exceed long-run growth.'])
    });
  };

  /* fcfadj: FCFF and FCFE from net income, with single-stage values. params: { ni, ncc, int, t, fc, wc, nb } */
  W.fcfadj = function (el, p, h) {
    tool(el, p, h, {
      in: [['ni', ['淨利潤', 'Net income'], 240, '10'], ['ncc', ['非現金費用（折舊）', 'Non-cash charges (depreciation)'], 100, '10'], ['int', ['利息支出', 'Interest expense'], 60, '5'], ['t', ['稅率（%）', 'Tax rate (%)'], 25, '1'], ['fc', ['固定資本投資', 'Fixed capital investment'], 150, '10'], ['wc', ['營運資金投資', 'Working capital investment'], 30, '5'], ['nb', ['淨借貸', 'Net borrowing'], 40, '10'], ['w', ['WACC（%）', 'WACC (%)'], 8.5, '0.25'], ['re', ['股本回報要求（%）', 'Required return on equity (%)'], 10.5, '0.25'], ['g', ['長期增長率（%）', 'Long-run growth (%)'], 4, '0.25']],
      out: (v) => { const i = v.int * (1 - v.t / 100), ff = v.ni + v.ncc + i - v.fc - v.wc, fe = ff - i + v.nb, cap = (c, r) => (r > v.g ? fmt(c * (1 + v.g / 100) / ((r - v.g) / 100), 0) : '—'); return [[['公司自由現金流 FCFF', 'FCFF'], fmt(ff, 1)], [['權益自由現金流 FCFE', 'FCFE'], fmt(fe, 1)], [['公司價值（單階段）', 'Firm value (single stage)'], cap(ff, v.w)], [['股權價值（單階段，由 FCFE）', 'Equity value (single stage, from FCFE)'], cap(fe, v.re)]]; },
      note: () => ['FCFF 配 WACC，FCFE 配股本回報要求。公司價值要減去債務才是股權價值。', 'Discount FCFF at WACC and FCFE at the required return on equity. Subtract debt from firm value to get equity value.']
    });
  };

  /* justmult: justified multiples from fundamentals. params: { roe, b, r, m } */
  W.justmult = function (el, p, h) {
    tool(el, p, h, {
      in: [['roe', ['ROE（%）', 'ROE (%)'], 12.5, '0.5'], ['b', ['保留比率（%）', 'Retention ratio (%)'], 40, '5', 'min="0" max="100"'], ['r', ['股本回報要求（%）', 'Required return (%)'], 10, '0.5'], ['m', ['淨利潤率（%）', 'Net margin (%)'], 8, '0.5']],
      out: (v) => { const b = Math.min(1, Math.max(0, v.b / 100)), g = b * v.roe / 100, d = v.r / 100 - g; const f = (x) => (d > 0 ? fmt(x / d, 2) : '—'); return [[['可持續增長率', 'Sustainable growth'], pc(g * 100)], [['合理預測市盈率', 'Justified leading P/E'], f(1 - b)], [['合理往績市盈率', 'Justified trailing P/E'], f((1 - b) * (1 + g))], [['合理市帳率', 'Justified P/B'], f(v.roe / 100 - g)], [['合理市銷率', 'Justified P/S'], f(v.m / 100 * (1 - b) * (1 + g))]]; },
      note: () => ['ROE 等於回報要求時，市帳率是 1，提高保留比率亦不會提高市盈率。', 'When ROE equals the required return, P/B is 1 and retaining more earnings does not raise the P/E.']
    });
  };

  /* resinc: single-stage residual income. params: { b0, roe, r, g, px } */
  W.resinc = function (el, p, h) {
    tool(el, p, h, {
      in: [['b0', ['每股帳面值', 'Book value per share'], 20, '1'], ['roe', ['ROE（%）', 'ROE (%)'], 14, '0.5'], ['r', ['股本回報要求（%）', 'Required return (%)'], 10, '0.5'], ['g', ['剩餘收益增長率（%）', 'Growth in residual income (%)'], 5, '0.5'], ['px', ['市價', 'Market price'], 30, '1']],
      out: (v) => { const ri = v.b0 * (v.roe - v.r) / 100, d = (v.r - v.g) / 100, x = d > 0 ? v.b0 + ri / d : NaN, ig = v.px !== v.b0 ? v.r - ri / (v.px - v.b0) * 100 : NaN; return [[['第一年剩餘收益', 'First-year residual income'], fmt(ri, 2), tone(ri)], [['內在價值', 'Intrinsic value'], Number.isFinite(x) ? fmt(x, 2) : '—'], [['合理市帳率', 'Justified P/B'], Number.isFinite(x) && v.b0 ? fmt(x / v.b0, 2) : '—'], [['市價隱含的增長率', 'Growth implied by the price'], Number.isFinite(ig) ? pc(ig) : '—']]; },
      note: () => ['ROE 高於回報要求，價值才會高於帳面值。', 'Value exceeds book only when ROE exceeds the required return.']
    });
  };

  /* pvtdisc: private company discounts. params: { v, cp, dlom } */
  W.pvtdisc = function (el, p, h) {
    tool(el, p, h, {
      in: [['v', ['控制權基礎的股權價值', 'Equity value on a control basis'], 1000, '50'], ['s', ['出售的股權（%）', 'Stake being sold (%)'], 10, '5'], ['cp', ['控制權溢價（%）', 'Control premium (%)'], 25, '5'], ['dlom', ['缺乏市場流通性折讓（%）', 'Discount for lack of marketability (%)'], 15, '1']],
      out: (v) => { const c = 1 - 1 / (1 + v.cp / 100), m = v.dlom / 100, t = 1 - (1 - c) * (1 - m), a = v.v * v.s / 100; return [[['缺乏控制權折讓', 'Discount for lack of control'], pc(c * 100, 1)], [['合併折讓', 'Combined discount'], pc(t * 100, 1)], [['折讓前股權價值', 'Stake before discounts'], fmt(a, 1)], [['折讓後股權價值', 'Stake after discounts'], fmt(a * (1 - t), 1)]]; },
      note: () => ['兩個折讓相乘，不是相加。', 'The two discounts multiply; they do not add.']
    });
  };

  /* bootstrap: spot and forward rates from annual par rates. */
  W.bootstrap = function (el, p, h) {
    tool(el, p, h, {
      in: [['p1', ['1 年期平價利率（%）', '1-year par rate (%)'], 3, '0.1'], ['p2', ['2 年期平價利率（%）', '2-year par rate (%)'], 3.5, '0.1'], ['p3', ['3 年期平價利率（%）', '3-year par rate (%)'], 4, '0.1']],
      out: (v) => { const c = [v.p1, v.p2, v.p3], D = []; c.forEach((x) => { D.push((1 - x / 100 * D.reduce((a, b) => a + b, 0)) / (1 + x / 100)); }); const s = D.map((d, i) => (Math.pow(d, -1 / (i + 1)) - 1) * 100); return [[['1 年期即期利率', '1-year spot'], pc(s[0], 3)], [['2 年期即期利率', '2-year spot'], pc(s[1], 3)], [['3 年期即期利率', '3-year spot'], pc(s[2], 3)], [['1 年後的 1 年期遠期利率', '1-year rate, 1 year forward'], pc((D[0] / D[1] - 1) * 100, 3)], [['2 年後的 1 年期遠期利率', '1-year rate, 2 years forward'], pc((D[1] / D[2] - 1) * 100, 3)]]; },
      note: (v) => (v.p3 > v.p1 ? ['曲線向上：遠期利率高於即期利率，即期利率高於平價利率。', 'Upward-sloping: forwards lie above spots, and spots above par rates.'] : ['曲線平坦或向下：次序會相同或倒轉。', 'Flat or downward-sloping: the rates coincide or the order reverses.'])
    });
  };

  /* ratetree: three-year binomial tree calibrated to par rates; straight, callable, putable values. params: { cpn, vol, call, put } */
  W.ratetree = function (el, p, h) {
    const PAR = [3, 3.5, 4];
    const rates = (ls, sig) => ls.map((l, i) => Array.from({ length: i + 1 }, (_, j) => l * Math.exp(2 * sig * j)));
    const val = (ls, sig, c, n, o) => { const T = rates(ls, sig); let V = Array(n + 1).fill(100); for (let t = n - 1; t >= 0; t--) { V = T[t].map((r, j) => { let x = ((V[j] + V[j + 1]) / 2 + c) / (1 + r + (o.s || 0)); if (t > 0 && o.call) x = Math.min(x, o.call); if (t > 0 && o.put) x = Math.max(x, o.put); return x; }); } return V[0]; };
    const calib = (sh, sig) => { const ls = [(PAR[0] + sh) / 100]; for (let n = 1; n < 3; n++) { let a = 0, b = 0.4; for (let i = 0; i < 50; i++) { const m = (a + b) / 2; if (val(ls.concat(m), sig, PAR[n] + sh, n + 1, {}) > 100) a = m; else b = m; } ls.push((a + b) / 2); } return ls; };
    tool(el, p, h, {
      in: [['c', ['票息（%）', 'Coupon (%)'], 4.5, '0.25'], ['vol', ['利率波幅（%）', 'Rate volatility (%)'], 15, '5', 'min="0" max="50"'], ['k', ['贖回或回售價', 'Call or put price'], 100, '0.5'], ['sh', ['平價曲線移動（%）', 'Shift in par curve (%)'], 0, '0.25', 'min="-2.5" max="5"']],
      out: (v) => { const sig = Math.min(50, Math.max(0, v.vol)) / 100, sh = Math.min(5, Math.max(-2.5, v.sh)), ls = calib(sh, sig), s = val(ls, sig, v.c, 3, {}), c = val(ls, sig, v.c, 3, { call: v.k }), u = val(ls, sig, v.c, 3, { put: v.k }); return [[['普通債券', 'Straight bond'], fmt(s, 3)], [['可贖回債券', 'Callable bond'], fmt(c, 3)], [['可回售債券', 'Putable bond'], fmt(u, 3)], [['發行人贖回權價值', 'Value of issuer’s call'], fmt(s - c, 3)], [['投資者回售權價值', 'Value of investor’s put'], fmt(u - s, 3)]]; },
      note: () => ['三年期、每年派息，第 1 和第 2 年末可行使；曲線的平價利率是 3.0%、3.5%、4.0%。提高波幅：普通債券價值不變，可贖回債券下跌，可回售債券上升。', 'Three-year annual-pay bond, exercisable at the end of years 1 and 2; par rates are 3.0%, 3.5% and 4.0%. Raise volatility: the straight bond is unchanged, the callable falls and the putable rises.']
    });
  };

  /* convert: convertible bond analysis. params: { par, ratio, s, px, sv } */
  W.convert = function (el, p, h) {
    tool(el, p, h, {
      in: [['ratio', ['轉換比率（股）', 'Conversion ratio (shares)'], 25, '1'], ['s', ['股價', 'Share price'], 36, '1'], ['px', ['可轉換債券市價', 'Convertible’s market price'], 1050, '10'], ['sv', ['普通債券價值', 'Straight bond value'], 880, '10']],
      out: (v) => { const cv = v.ratio * v.s, mn = Math.max(cv, v.sv), mc = v.px / v.ratio; return [[['轉換價值', 'Conversion value'], fmt(cv, 0)], [['最低價值', 'Minimum value'], fmt(mn, 0)], [['市場轉換價', 'Market conversion price'], fmt(mc, 2)], [['轉換溢價比率', 'Conversion premium ratio'], pc((mc / v.s - 1) * 100, 1)], [['相對普通債券的溢價', 'Premium over straight value'], pc((v.px / v.sv - 1) * 100, 1)]]; },
      note: (v) => (v.ratio * v.s > v.sv * 1.2 ? ['股價高，表現較似股票。', 'The share price is high, so it behaves more like equity.'] : v.ratio * v.s < v.sv * 0.6 ? ['股價低，表現較似債券。', 'The share price is low, so it behaves more like a bond.'] : ['介乎兩者之間的混合型。', 'A hybrid, between bond and equity.'])
    });
  };

  /* cva: credit valuation adjustment of a zero-coupon bond. params: { n, h, rr, rf } */
  W.cva = function (el, p, h) {
    tool(el, p, h, {
      in: [['n', ['年期（年）', 'Maturity (years)'], 4, '1', 'min="1" max="30"'], ['hz', ['每年違約機率（危險率，%）', 'Annual hazard rate (%)'], 2, '0.25', 'min="0" max="100"'], ['rr', ['回收率（%）', 'Recovery rate (%)'], 40, '5', 'min="0" max="100"'], ['rf', ['無風險利率（%）', 'Risk-free rate (%)'], 3, '0.25']],
      out: (v) => { const n = Math.min(30, Math.max(1, Math.round(v.n))), hz = v.hz / 100, r = 1 + v.rf / 100, vnd = 1000 / Math.pow(r, n); let s = 1, c = 0; for (let t = 1; t <= n; t++) { c += 1000 / Math.pow(r, n - t) * (1 - v.rr / 100) * s * hz / Math.pow(r, t); s *= 1 - hz; } const f = vnd - c, y = (Math.pow(1000 / f, 1 / n) - 1) * 100; return [[['無違約價值', 'Value with no default'], fmt(vnd, 2)], ['CVA', fmt(c, 2), 'bad'], [['公允價值', 'Fair value'], fmt(f, 2)], [['存活至到期的機率', 'Probability of survival'], pc(s * 100, 1)], [['信用息差', 'Credit spread'], fmt((y - v.rf) * 100, 0) + ' bp']]; },
      note: () => ['面值 1,000 的零息債券。息差大約等於違約機率乘以違約損失率。', 'A zero-coupon bond with par of 1,000. The spread is roughly the default probability times loss given default.']
    });
  };

  /* cds: upfront premium and profit on a spread change. params: { n, s0, s1, c, d } */
  W.cds = function (el, p, h) {
    tool(el, p, h, {
      in: [['n', ['名義本金（百萬）', 'Notional (millions)'], 10, '1'], ['c', ['固定票息（%）', 'Fixed coupon (%)'], 1, '1'], ['s0', ['開始時的信用息差（%）', 'Credit spread at start (%)'], 1.8, '0.1'], ['s1', ['其後的信用息差（%）', 'Credit spread later (%)'], 2.3, '0.1'], ['d', ['有效息差存續期', 'Effective spread duration'], 4.5, '0.1']],
      out: (v) => { const u = (v.s0 - v.c) * v.d, g = (v.s1 - v.s0) * v.d * v.n * 10; return [[['前期溢價（佔本金）', 'Upfront premium (% of notional)'], sgn(u, 2) + '%'], [['每 100 元的 CDS 價格', 'CDS price per 100'], fmt(100 - u, 2)], [['前期付款（千元）', 'Upfront payment (thousands)'], fmt(Math.abs(u) * v.n * 10, 0)], [['保障買方其後損益（千元）', 'Protection buyer’s later gain (thousands)'], sgn(g, 0), tone(g)]]; },
      note: (v) => (v.s0 >= v.c ? ['息差高於票息：保障買方先付前期溢價。息差擴闊，買方賺錢。', 'Spread above coupon: the protection buyer pays upfront. The buyer gains when spreads widen.'] : ['息差低於票息：保障賣方先付款給買方。', 'Spread below coupon: the protection seller pays the buyer upfront.'])
    });
  };

  /* swapval: price a new swap and value an old one from discount factors built from spot rates. */
  W.swapval = function (el, p, h) {
    tool(el, p, h, {
      in: [['f', ['原來的固定利率（%）', 'Original fixed rate (%)'], 4, '0.1'], ['s1', ['現時 1 年期即期利率（%）', '1-year spot now (%)'], 4.5, '0.1'], ['s2', ['現時 2 年期即期利率（%）', '2-year spot now (%)'], 4.7, '0.1'], ['n', ['名義本金（百萬）', 'Notional (millions)'], 100, '10']],
      out: (v) => { const a = 1 / (1 + v.s1 / 100), b = 1 / Math.pow(1 + v.s2 / 100, 2), k = (1 - b) / (a + b) * 100, x = (k - v.f) / 100 * (a + b) * v.n; return [[['折現因子', 'Discount factors'], fmt(a, 4) + ' / ' + fmt(b, 4)], [['新的掉期利率', 'New swap rate'], pc(k, 3)], [['付固定一方的價值（百萬）', 'Value to fixed payer (millions)'], sgn(x, 3), tone(x)], [['收固定一方的價值（百萬）', 'Value to fixed receiver (millions)'], sgn(-x, 3), tone(-x)]]; },
      note: () => ['餘下兩次每年付款。利率上升，付固定的一方獲利。', 'Two annual payments remain. The fixed payer gains when rates rise.']
    });
  };

  /* binom2: two-period binomial, European and American. params: { s, k, u, d, r } */
  W.binom2 = function (el, p, h) {
    tool(el, p, h, {
      in: [['s', ['股價', 'Share price'], 50, '1'], ['k', ['行使價', 'Exercise price'], 52, '1'], ['u', ['上升因子 u', 'Up factor u'], 1.2, '0.05'], ['d', ['下跌因子 d', 'Down factor d'], 0.85, '0.05'], ['r', ['每期無風險利率（%）', 'Risk-free rate per period (%)'], 3, '0.5']],
      out: (v) => { const R = 1 + v.r / 100, q = (R - v.d) / (v.u - v.d); if (!(q > 0 && q < 1)) return [[['風險中性機率', 'Risk-neutral probability'], '—']]; const f = (put, am) => { const x = (s) => Math.max(put ? v.k - s : s - v.k, 0), e = (a, b, s) => { const c = (q * a + (1 - q) * b) / R; return am ? Math.max(c, x(s)) : c; }; const m = x(v.s * v.u * v.d); return e(e(x(v.s * v.u * v.u), m, v.s * v.u), e(m, x(v.s * v.d * v.d), v.s * v.d), v.s); }; const ep = f(1, 0), ap = f(1, 1); return [[['上升的風險中性機率', 'Risk-neutral up probability'], pc(q * 100, 1)], [['歐式認購', 'European call'], fmt(f(0, 0), 2)], [['歐式認沽', 'European put'], fmt(ep, 2)], [['美式認沽', 'American put'], fmt(ap, 2)], [['提早行使溢價', 'Early exercise premium'], fmt(ap - ep, 2)]]; },
      note: (v) => { const R = 1 + v.r / 100; return R > v.d && R < v.u ? ['沒有股息時，美式認購與歐式認購價值相同。', 'With no dividends, an American call is worth the same as a European one.'] : ['必須 d < 1 + r < u，否則有套利機會。', 'd < 1 + r < u must hold, or there is an arbitrage.']; }
    });
  };

  /* bsm: Black–Scholes–Merton values and Greeks. params: { s, k, r, v, t, q } */
  W.bsm = function (el, p, h) {
    const N = (x) => { const t = 1 / (1 + 0.2316419 * Math.abs(x)), y = 0.3989422804 * Math.exp(-x * x / 2) * t * (0.31938153 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429)))); return x >= 0 ? 1 - y : y; };
    tool(el, p, h, {
      in: [['s', ['股價', 'Share price'], 100, '1'], ['k', ['行使價', 'Exercise price'], 100, '1'], ['r', ['無風險利率（%）', 'Risk-free rate (%)'], 3, '0.25'], ['v', ['波幅（%）', 'Volatility (%)'], 20, '1'], ['t', ['年期（年）', 'Time (years)'], 0.5, '0.05'], ['q', ['股息率（%）', 'Dividend yield (%)'], 0, '0.25']],
      out: (o) => { if (!(o.s > 0 && o.k > 0 && o.v > 0 && o.t > 0)) return [[['價值', 'Value'], '—']]; const r = o.r / 100, q = o.q / 100, v = o.v / 100, w = v * Math.sqrt(o.t), a = (Math.log(o.s / o.k) + (r - q + v * v / 2) * o.t) / w, b = a - w, n = 0.3989422804 * Math.exp(-a * a / 2), S = o.s * Math.exp(-q * o.t), K = o.k * Math.exp(-r * o.t), c = S * N(a) - K * N(b); return [[['認購期權', 'Call'], fmt(c, 2)], [['認沽期權', 'Put'], fmt(c - S + K, 2)], ['N(d₁)', fmt(N(a), 3)], ['N(d₂)', fmt(N(b), 3)], [['認購 delta', 'Call delta'], fmt(Math.exp(-q * o.t) * N(a), 3)], ['Gamma', fmt(Math.exp(-q * o.t) * n / (o.s * w), 4)], [['Vega（波幅每 1 點）', 'Vega (per 1 point)'], fmt(S * n * Math.sqrt(o.t) / 100, 3)]]; },
      note: () => ['N(d₂) 是到期時價內的風險中性機率。', 'N(d₂) is the risk-neutral probability of finishing in the money.']
    });
  };

  /* reitval: REIT share value by NAV, P/FFO and P/AFFO. */
  W.reitval = function (el, p, h) {
    tool(el, p, h, {
      in: [['noi', ['下年現金 NOI（百萬）', 'Next-year cash NOI (m)'], 278, '1'], ['cap', ['資本化率（%）', 'Cap rate (%)'], 6, '0.25'], ['oth', ['其他資產（百萬）', 'Other assets (m)'], 165, '5'], ['debt', ['債務及其他負債（百萬）', 'Debt and other liabilities (m)'], 1500, '50'], ['sh', ['股數（百萬）', 'Shares (m)'], 100, '1', 'min="1"'], ['ffo', ['每股 FFO', 'FFO per share'], 1.85, '0.05'], ['m1', ['P/FFO 倍數', 'P/FFO multiple'], 17, '0.5'], ['affo', ['每股 AFFO', 'AFFO per share'], 1.4, '0.05'], ['m2', ['P/AFFO 倍數', 'P/AFFO multiple'], 22, '0.5']],
      out: (v) => { const nav = v.cap > 0 && v.sh > 0 ? (v.noi / (v.cap / 100) + v.oth - v.debt) / v.sh : NaN; return [[['物業價值（百萬）', 'Property value (m)'], v.cap > 0 ? fmt(v.noi / (v.cap / 100), 0) : '—'], [['每股資產淨值', 'NAV per share'], Number.isFinite(nav) ? fmt(nav, 2) : '—'], [['按 P/FFO', 'On P/FFO'], fmt(v.ffo * v.m1, 2)], [['按 P/AFFO', 'On P/AFFO'], fmt(v.affo * v.m2, 2)]]; },
      note: () => ['資本化率輕微改變，資產淨值會大幅改變，因為有槓桿。', 'A small change in the cap rate moves NAV a lot, because of leverage.']
    });
  };

  /* mergerarb: spread, annualised return and break-even probability. */
  W.mergerarb = function (el, p, h) {
    tool(el, p, h, {
      in: [['offer', ['收購價（每股）', 'Offer value per share'], 50, '1'], ['px', ['目標公司現價', 'Target’s price now'], 47, '0.5'], ['fail', ['交易失敗時的股價', 'Price if the deal fails'], 35, '1'], ['m', ['預計完成月數', 'Months to completion'], 6, '1', 'min="1"'], ['prob', ['你估計的成功機率（%）', 'Your probability of success (%)'], 90, '1', 'min="0" max="100"']],
      out: (v) => { const u = v.offer - v.px, d = v.px - v.fail, be = d / (u + d) * 100, e = v.prob / 100 * u - (1 - v.prob / 100) * d, r = v.px > 0 ? u / v.px * 100 : 0; return [[['套利差價', 'Spread'], fmt(u, 2)], [['成功時的回報', 'Return if it succeeds'], pc(r, 1)], [['年化（單利）', 'Annualised (simple)'], pc(r * 12 / Math.max(1, v.m), 1)], [['損益平衡成功機率', 'Break-even probability'], u + d > 0 ? pc(be, 1) : '—'], [['每股預期損益', 'Expected gain per share'], sgn(e, 2), tone(e)]]; },
      note: () => ['賺少蝕多：與沽出認沽期權相似。', 'Small gains, large losses: much like selling a put.']
    });
  };

  /* fundlaw: fundamental law of active management and optimal active risk. */
  W.fundlaw = function (el, p, h) {
    tool(el, p, h, {
      in: [['ic', ['資訊係數 IC', 'Information coefficient IC'], 0.05, '0.01'], ['br', ['廣度 BR（每年獨立決定）', 'Breadth BR (independent bets a year)'], 100, '10', 'min="0"'], ['tc', ['轉移係數 TC', 'Transfer coefficient TC'], 0.6, '0.05', 'min="0" max="1"'], ['ar', ['主動風險（%）', 'Active risk (%)'], 6, '0.5', 'min="0"'], ['srb', ['基準夏普比率', 'Benchmark Sharpe ratio'], 0.4, '0.05'], ['sb', ['基準波幅（%）', 'Benchmark volatility (%)'], 16, '1']],
      out: (v) => { const tc = Math.min(1, Math.max(0, v.tc)), ir = tc * v.ic * Math.sqrt(Math.max(0, v.br)); return [[['資訊比率', 'Information ratio'], fmt(ir, 2)], [['預期主動回報', 'Expected active return'], pc(ir * v.ar)], [['最佳主動風險', 'Optimal active risk'], v.srb ? pc(ir / v.srb * v.sb, 1) : '—'], [['可達到的最高夏普比率', 'Highest Sharpe ratio attainable'], fmt(Math.sqrt(v.srb * v.srb + ir * ir), 2)]]; },
      note: () => ['廣度增加四倍，資訊比率才增加一倍。', 'Breadth must quadruple to double the information ratio.']
    });
  };

  /* etfcost: holding-period cost of an ETF. */
  W.etfcost = function (el, p, h) {
    tool(el, p, h, {
      in: [['com', ['買賣佣金（來回，%）', 'Commission (round trip, %)'], 0.1, '0.01'], ['sp', ['買賣差價（%）', 'Bid–ask spread (%)'], 0.15, '0.01'], ['fee', ['每年費用（%）', 'Annual expense (%)'], 0.2, '0.01'], ['t', ['持有年期', 'Holding period (years)'], 3, '0.25', 'min="0.05"']],
      out: (v) => { const t = Math.max(0.05, v.t), tr = v.com + v.sp, tot = tr + v.fee * t; return [[['交易成本（一次）', 'Trading cost (once)'], pc(tr, 3)], [['持有期總成本', 'Total over the period'], pc(tot, 3)], [['每年平均成本', 'Average cost a year'], pc(tot / t, 3)], [['交易成本佔比', 'Trading share of cost'], pc(tot ? tr / tot * 100 : 0, 0)]]; },
      note: () => ['來回交易付出一次完整差價（買入付一半、賣出付一半）。短期持有看差價和佣金，長期持有看每年費用。', 'A round trip pays one full spread (half on each side). Spread and commission matter for short holdings, the annual fee for long ones.']
    });
  };

  /* varp: parametric VaR of a two-asset portfolio. */
  W.varp = function (el, p, h) {
    tool(el, p, h, {
      in: [['v', ['組合價值（百萬）', 'Portfolio value (m)'], 100, '10'], ['w', ['股票比重（%）', 'Equity weight (%)'], 60, '5', 'min="0" max="100"'], ['m1', ['股票預期回報（%）', 'Equity expected return (%)'], 9, '0.5'], ['s1', ['股票波幅（%）', 'Equity volatility (%)'], 18, '1'], ['m2', ['債券預期回報（%）', 'Bond expected return (%)'], 4, '0.5'], ['s2', ['債券波幅（%）', 'Bond volatility (%)'], 6, '0.5'], ['r', ['相關系數', 'Correlation'], 0.2, '0.1', 'min="-1" max="1"'], ['d', ['期限（交易日）', 'Horizon (trading days)'], 1, '1', 'min="1" max="250"']],
      out: (o) => { const a = Math.min(100, Math.max(0, o.w)) / 100, b = 1 - a, m = a * o.m1 + b * o.m2, s = Math.sqrt(Math.max(0, (a * o.s1) ** 2 + (b * o.s2) ** 2 + 2 * a * b * o.s1 * o.s2 * Math.min(1, Math.max(-1, o.r)))), t = Math.max(1, o.d) / 250, q = (z) => Math.max(0, z * s * Math.sqrt(t) - m * t), g = (z) => `${fmt(q(z) / 100 * o.v, 2)} (${pc(q(z))})`; return [[['每年預期回報', 'Expected return a year'], pc(m)], [['每年波幅', 'Volatility a year'], pc(s)], [['5% VaR（百萬）', '5% VaR (m)'], g(1.65)], [['1% VaR（百萬）', '1% VaR (m)'], g(2.33)]]; },
      note: () => ['參數法假設常態分佈。5% VaR 是每 20 期約有一期會超過的「最少」虧損，不是最大虧損。', 'The parametric method assumes normality. A 5% VaR is the minimum loss expected in about one period in 20, not the maximum.']
    });
  };
})();
