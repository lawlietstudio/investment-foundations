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
})();
