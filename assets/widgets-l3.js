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

  /* fiyld: expected return of a bond portfolio by component. */
  W.fiyld = function (el, p, h) {
    tool(el, p, h, {
      in: [['c', ['票息收入 ÷ 現價（%）', 'Coupon ÷ price (%)'], 3.5, '0.1'], ['r', ['滾動回報（%）', 'Rolldown return (%)'], 0.4, '0.1'], ['d', ['平均修正存續期', 'Modified duration'], 5, '0.5', 'min="0"'], ['dy', ['預期孳息率變化（%）', 'Expected change in yield (%)'], 0.2, '0.05'], ['s', ['預期息差變化（%）', 'Expected change in spread (%)'], 0.1, '0.05'], ['cl', ['預期信用損失（%）', 'Expected credit loss (%)'], 0.2, '0.05'], ['fx', ['預期匯率回報（%）', 'Expected currency return (%)'], 0, '0.25'], ['cx', ['凸性', 'Convexity'], 30, '5']],
      out: (v) => { const y = v.c + v.r, q = (z) => -v.d * z + 0.5 * v.cx * z * z / 100, a = q(v.dy), b = q(v.s); return [[['收息加滾動', 'Yield plus rolldown'], pc(y)], [['孳息率變化影響', 'Effect of yield change'], sgn(a, 2) + '%', tone(a)], [['息差變化影響', 'Effect of spread change'], sgn(b, 2) + '%', tone(b)], [['預期回報', 'Expected return'], pc(y + a + b - v.cl + v.fx)]]; },
      note: () => ['前兩項相當有把握，其餘三項都是預測，誤差較大。', 'The first two parts are fairly certain; the rest are forecasts with larger errors.']
    });
  };

  /* levret: leveraged portfolio return. */
  W.levret = function (el, p, h) {
    tool(el, p, h, {
      in: [['e', ['自有資金（百萬）', 'Equity (m)'], 100, '10', 'min="1"'], ['b', ['借入資金（百萬）', 'Borrowed (m)'], 60, '10', 'min="0"'], ['r', ['投資回報（%）', 'Return on assets (%)'], 5, '0.25'], ['c', ['借貸成本（%）', 'Borrowing cost (%)'], 3.5, '0.25'], ['d', ['資產存續期', 'Asset duration'], 5, '0.5'], ['dl', ['借貸存續期', 'Duration of borrowing'], 0.25, '0.25']],
      out: (v) => { const e = Math.max(1e-6, v.e), k = v.b / e; return [[['槓桿後回報', 'Leveraged return'], pc(v.r + k * (v.r - v.c))], [['槓桿增減', 'Added by leverage'], sgn(k * (v.r - v.c), 2) + '%', tone(v.r - v.c)], [['自有資金存續期', 'Duration of equity'], fmt((v.d * (e + v.b) - v.dl * v.b) / e, 2)]]; },
      note: () => ['投資回報高於借貸成本，槓桿才有利；利率風險亦按比例放大。', 'Leverage helps only when assets earn more than borrowing costs, and it magnifies rate risk too.']
    });
  };

  /* cfcall: private fund cash-flow projection (Takahashi–Alexander). */
  W.cfcall = function (el, p, h) {
    const { L } = h;
    tool(el, p, h, {
      in: [['cc', ['承諾資本（百萬）', 'Commitment (m)'], 100, '10', 'min="1"'], ['r1', ['第一年催繳率（%）', 'Year 1 call rate (%)'], 25, '5', 'min="0" max="100"'], ['r2', ['第二年催繳率（%，按餘額）', 'Year 2 call rate (% of remainder)'], 33, '1', 'min="0" max="100"'], ['r3', ['其後催繳率（%，按餘額）', 'Later call rate (% of remainder)'], 50, '5', 'min="0" max="100"'], ['g', ['資產增長率（%）', 'Growth rate (%)'], 13, '1'], ['l', ['基金年期', 'Fund life (years)'], 12, '1', 'min="4" max="20"'], ['b', ['彎曲因子（愈高愈遲分派）', 'Bow (higher = later payouts)'], 2.5, '0.5', 'min="0.5"']],
      out: (v) => {
        const life = Math.min(20, Math.max(4, Math.round(v.l))); let left = v.cc, nav = 0, out = -Infinity, cum = 0, peak = 0, pk = 1, be = 0, nav5 = 0;
        for (let t = 1; t <= life; t++) {
          const c = left * Math.min(100, t === 1 ? v.r1 : t === 2 ? v.r2 : v.r3) / 100; left -= c;
          const gross = nav * (1 + v.g / 100), d = t === life ? gross : gross * Math.pow(t / life, v.b);
          nav = gross - d + c; cum += d - c;
          if (cum < -peak) { peak = -cum; pk = t; }
          if (!be && cum >= 0) be = t;
          if (nav > out) { out = nav; nav5 = t; }
        }
        return [[['最大累計淨投入', 'Peak net cash invested'], `${fmt(peak, 0)}`], [['出現於第幾年', 'Reached in year'], String(pk)], [['累計回本年份', 'Cash breakeven year'], be ? String(be) : L(['未回本', 'Not reached'])], [['淨值最高', 'Highest NAV'], `${fmt(out, 0)}`], [['淨值最高年份', 'NAV peaks in year'], String(nav5)]];
      },
      note: () => ['即使承諾 100，實際淨投入往往低得多。要維持目標比重，須分多年持續作新承諾。', 'Even with a commitment of 100, net cash at work is usually far lower. Keeping a target weight takes new commitments year after year.']
    });
  };

  /* islip: implementation shortfall. */
  W.islip = function (el, p, h) {
    tool(el, p, h, {
      in: [['pd', ['決策價', 'Decision price'], 50, '0.01'], ['pa', ['到達價', 'Arrival price'], 50.1, '0.01'], ['px', ['平均成交價', 'Average fill price'], 50.25, '0.01'], ['pc', ['收市／取消價', 'Closing or cancel price'], 50.8, '0.01'], ['q', ['原訂股數', 'Shares ordered'], 10000, '1000', 'min="1"'], ['f', ['成交股數', 'Shares filled'], 8000, '1000', 'min="0"'], ['fee', ['費用（總額）', 'Fees (total)'], 200, '50']],
      out: (v) => { const f = Math.min(v.f, v.q), n = v.pd * v.q || 1, a = (v.pa - v.pd) * f, b = (v.px - v.pa) * f, c = (v.pc - v.pd) * (v.q - f), t = a + b + c + v.fee, bp = (x) => `${fmt(x, 0)} (${fmt(x / n * 1e4, 1)} bp)`; return [[['延誤成本', 'Delay cost'], bp(a)], [['交易成本（市場衝擊）', 'Trading cost (impact)'], bp(b)], [['機會成本', 'Opportunity cost'], bp(c)], [['費用', 'Fees'], bp(v.fee)], [['執行落差', 'Implementation shortfall'], bp(t)]]; },
      note: () => ['以買盤計算。落差 = 紙上組合利潤 − 實際組合利潤。', 'For a buy order. Shortfall = paper portfolio gain − actual portfolio gain.']
    });
  };

  /* eqdur: duration of a leveraged institution's equity. */
  W.eqdur = function (el, p, h) {
    tool(el, p, h, {
      in: [['ae', ['資產 ÷ 股本', 'Assets ÷ equity'], 12, '0.5', 'min="1"'], ['da', ['資產存續期', 'Asset duration'], 1.8, '0.1'], ['dl', ['負債存續期', 'Liability duration'], 1.5, '0.1'], ['b', ['負債孳息率對資產孳息率的敏感度', 'Liability yield change ÷ asset yield change'], 0.9, '0.05'], ['dy', ['資產孳息率變化（%）', 'Change in asset yield (%)'], 1, '0.25']],
      out: (v) => { const m = Math.max(1, v.ae), d = m * v.da - (m - 1) * v.dl * v.b; return [[['股本存續期', 'Duration of equity'], fmt(d, 2)], [['股本價值變化', 'Change in equity value'], sgn(-d * v.dy, 2) + '%', tone(-d * v.dy)]]; },
      note: () => ['槓桿把資產與負債的錯配放大。負債存續期較長，或槓桿較低，都可減少股本的利率風險。', 'Leverage magnifies any mismatch. Longer liabilities or less leverage cut the equity’s rate risk.']
    });
  };

  /* perffee: performance-based fee schedules. */
  W.perffee = function (el, p, h) {
    tool(el, p, h, {
      in: [['a', ['扣費前主動回報（%）', 'Gross active return (%)'], 2, '0.25'], ['b', ['基本費用（%）', 'Base fee (%)'], 0.25, '0.05', 'min="0"'], ['s', ['分成比例（%）', 'Sharing (%)'], 20, '5', 'min="0" max="100"'], ['m', ['費用上限（%）', 'Maximum fee (%)'], 0.75, '0.05', 'min="0"'], ['f', ['對照：固定費用（%）', 'Compare: flat fee (%)'], 0.5, '0.05', 'min="0"']],
      out: (v) => { const raw = v.b + v.s / 100 * (v.a - v.b), sym = raw, bonus = Math.max(v.b, raw), cap = Math.min(v.m, bonus); return [[['對稱式費用', 'Symmetric fee'], pc(sym)], [['花紅式（只加不減）', 'Bonus (no downside)'], pc(bonus)], [['花紅式並設上限', 'Bonus with a cap'], pc(cap)], [['上限式扣費後主動回報', 'Net active return, capped'], sgn(v.a - cap, 2) + '%', tone(v.a - cap)], [['固定費用下扣費後', 'Net active return, flat fee'], sgn(v.a - v.f, 2) + '%', tone(v.a - v.f)]]; },
      note: () => ['分成按扣除基本費用後的主動回報計算。花紅式像送給經理一份認購期權：波幅愈高，期權愈值錢。', 'Sharing applies to active return above the base fee. A bonus structure hands the manager a call option, worth more as volatility rises.']
    });
  };

  /* appr: appraisal measures from yearly figures. */
  W.appr = function (el, p, h) {
    tool(el, p, h, {
      in: [['r', ['組合平均回報（%）', 'Average return (%)'], 9, '0.5'], ['rf', ['無風險利率（%）', 'Risk-free rate (%)'], 3, '0.5'], ['m', ['市場平均回報（%）', 'Market return (%)'], 8, '0.5'], ['b', ['貝他', 'Beta'], 0.9, '0.05'], ['s', ['標準差（%）', 'Standard deviation (%)'], 12, '0.5', 'min="0.1"'], ['e', ['非系統標準差（%）', 'Nonsystematic risk (%)'], 5, '0.5', 'min="0.1"'], ['t', ['目標回報 MAR（%）', 'Target return, MAR (%)'], 4, '0.5'], ['d', ['目標半離差（%）', 'Target semideviation (%)'], 7, '0.5', 'min="0.1"']],
      out: (v) => { const a = v.r - (v.rf + v.b * (v.m - v.rf)); return [[['夏普比率', 'Sharpe ratio'], fmt((v.r - v.rf) / Math.max(0.1, v.s), 2)], [['特雷諾比率（%）', 'Treynor ratio (%)'], v.b ? fmt((v.r - v.rf) / v.b, 2) : '—'], [['詹森阿爾法', 'Alpha'], sgn(a, 2) + '%', tone(a)], [['評估比率', 'Appraisal ratio'], fmt(a / Math.max(0.1, v.e), 2)], [['索提諾比率', 'Sortino ratio'], fmt((v.r - v.t) / Math.max(0.1, v.d), 2)]]; },
      note: () => ['評估比率 = 阿爾法 ÷ 非系統風險；索提諾比率只計低於目標的波動。', 'Appraisal ratio = alpha ÷ nonsystematic risk; the Sortino ratio counts only variation below the target.']
    });
  };
})();
