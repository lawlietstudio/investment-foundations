/*
  CFA Level III tools. Same conventions as widgets.js and IF.tool (widgets-l2.js).
  essay: practice for the constructed-response half of the Level III exam. The reader writes an answer,
  opens the model answer and ticks the points earned; nothing is stored or sent.
    params: { s: [zh, en] scenario (optional), qs: [{ q: [zh, en], a: [[zh, en, points], ...] }] }
*/
(function () {
  'use strict';
  const IF = (window.IF = window.IF || {});
  const W = (IF.widgets = IF.widgets || {});
  const { fmt, sgn, tone } = IF.wk;
  const tool = IF.tool;
  const pc = (x, k = 2) => fmt(x, k) + '%';
  let uid = 0;

  W.essay = function (el, p, h) {
    const { L, B } = h, id = 'es' + (++uid);
    const full = (q) => q.a.reduce((s, x) => s + x[2], 0);
    const all = p.qs.reduce((s, q) => s + full(q), 0);
    el.innerHTML = `<p class="wt">${L(['書寫題練習', 'Written-answer practice'])}</p>` + (p.s ? `<div class="scn">${B(p.s[0], p.s[1])}</div>` : '') +
      p.qs.map((q, i) => `<div class="essay"><label for="${id}-${i}"><b>${i + 1}.</b> ${L(q.q)} <small>${L([`（${full(q)} 分）`, `(${full(q)} points)`])}</small></label>
        <textarea id="${id}-${i}" rows="4" spellcheck="false"></textarea>
        <button type="button" class="btn ghost" data-show="${i}" aria-expanded="false" aria-controls="${id}-m${i}">${L(['看參考答案', 'Show model answer'])}</button>
        <div class="model" id="${id}-m${i}" hidden><p class="note2">${L(['你的答案有寫到的，就剔選：', 'Tick each point your answer makes:'])}</p>${q.a.map((x) => `<label class="pt"><input type="checkbox" data-p="${x[2]}"><span>${L([x[0], x[1]])} <small>${L([`${x[2]} 分`, `${x[2]} pt`])}</small></span></label>`).join('')}</div></div>`).join('') +
      `<div class="score"><span aria-live="polite" data-sum></span></div>`;
    const sum = () => {
      const got = [...el.querySelectorAll('.pt input:checked')].reduce((s, x) => s + +x.dataset.p, 0);
      el.querySelector('[data-sum]').innerHTML = L([`自評 ${got} / ${all} 分`, `Self-marked: ${got} of ${all} points`]);
      h.tag(el);
    };
    el.addEventListener('change', (e) => { if (e.target.dataset.p) sum(); });
    el.addEventListener('click', (e) => {
      const b = e.target.closest('button[data-show]');
      if (!b) return;
      const m = el.querySelector(`#${id}-m${b.dataset.show}`);
      m.hidden = !m.hidden;
      b.setAttribute('aria-expanded', String(!m.hidden));
      b.innerHTML = m.hidden ? L(['看參考答案', 'Show model answer']) : L(['收起參考答案', 'Hide model answer']);
      h.tag(b);
    });
    sum();
  };

  /* stz: Singer–Terhaar equilibrium risk premium. */
  W.stz = function (el, p, h) {
    tool(el, p, h, {
      in: [['s', ['資產波幅（%）', 'Asset volatility (%)'], 15, '1', 'min="0"'], ['r', ['與全球市場組合的相關系數', 'Correlation with global market'], 0.6, '0.05', 'min="-1" max="1"'], ['g', ['全球市場組合夏普比率', 'Global market Sharpe ratio'], 0.28, '0.01'], ['i', ['市場整合程度（0–1）', 'Degree of integration (0–1)'], 0.75, '0.05', 'min="0" max="1"'], ['q', ['流動性溢價（%）', 'Illiquidity premium (%)'], 0, '0.1'], ['rf', ['無風險利率（%）', 'Risk-free rate (%)'], 3, '0.25']],
      out: (v) => { const i = Math.min(1, Math.max(0, v.i)), a = v.r * v.s * v.g, b = v.s * v.g, rp = i * a + (1 - i) * b + v.q; return [[['完全整合的溢價', 'Fully integrated premium'], pc(a)], [['完全分割的溢價', 'Fully segmented premium'], pc(b)], [['加權風險溢價', 'Blended risk premium'], pc(rp)], [['預期回報', 'Expected return'], pc(rp + v.rf)]]; },
      note: () => ['市場愈分割，投資者愈不能分散個別市場風險，所需溢價愈高。', 'The more segmented a market, the less its risk can be diversified away, and the higher the premium.']
    });
  };

  /* mvu: certainty-equivalent return and optimal weight in one risky portfolio. */
  W.mvu = function (el, p, h) {
    tool(el, p, h, {
      in: [['m', ['組合預期回報（%）', 'Expected return (%)'], 7, '0.25'], ['s', ['波幅（%）', 'Volatility (%)'], 12, '0.5', 'min="0.5"'], ['l', ['風險厭惡程度 λ', 'Risk aversion λ'], 4, '0.5', 'min="0.5"'], ['rf', ['無風險利率（%）', 'Risk-free rate (%)'], 3, '0.25']],
      out: (v) => { const l = Math.max(0.1, v.l), s = Math.max(0.1, v.s), w = (v.m - v.rf) / (l * s * s) * 100; return [[['效用（確定等值回報）', 'Utility (certainty equivalent)'], pc(v.m - 0.005 * l * s * s)], [['最佳風險組合比重', 'Best weight in the risky portfolio'], pc(w * 100, 0)], [['該比重下的效用', 'Utility at that weight'], pc(v.rf + 0.005 * l * (w * s) ** 2)]]; },
      note: () => ['效用 = 預期回報 − 0.005 × λ × 變異數（以百分比計）。如果效用低於無風險利率，投資者寧願持有現金。', 'Utility = expected return − 0.005 × λ × variance (in percent). If it is below the risk-free rate, the investor prefers cash.']
    });
  };

  /* goalcap: capital to set aside for a goal. */
  W.goalcap = function (el, p, h) {
    tool(el, p, h, {
      in: [['fv', ['目標金額（千元）', 'Goal amount ($ thousands)'], 1000, '50', 'min="0"'], ['t', ['年期', 'Years'], 10, '1', 'min="0"'], ['a', ['保守組合：指定機率下最低回報（%）', 'Cautious module: minimum return at the required probability (%)'], 3.2, '0.1'], ['b', ['進取組合：指定機率下最低回報（%）', 'Aggressive module: minimum return at the required probability (%)'], 1.6, '0.1']],
      out: (v) => { const f = (r) => v.fv / Math.pow(1 + r / 100, Math.max(0, v.t)), x = f(v.a), y = f(v.b); return [[['用保守組合所需資金', 'Capital with the cautious module'], fmt(x, 0)], [['用進取組合所需資金', 'Capital with the aggressive module'], fmt(y, 0)], [['應選組合', 'Choose'], x <= y ? h.L(['保守', 'Cautious']) : h.L(['進取', 'Aggressive'])]]; },
      note: () => ['要求的成功機率愈高、年期愈短，進取組合的最低回報愈低。選擇所需資金較少的一個。', 'The higher the required probability and the shorter the horizon, the lower the aggressive module’s minimum return. Pick the one needing less capital.']
    });
  };
})();
