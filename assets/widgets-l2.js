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
})();
