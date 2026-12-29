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

  /* ostrat: option strategy at expiry. params: { title, stock: 1|-1|0, s0, st, legs: [{ t:'c'|'p', n: signed number, k, c }] } */
  W.ostrat = function (el, p, h) {
    const { L } = h, { inp, val, fig, head, chart, nice, cw, whole } = IF.wk, id = 'os' + (++uid), sk = p.stock || 0;
    const nm = (g) => { const b = g.n > 0; return g.t === 'c' ? [b ? '買入認購' : '沽出認購', b ? 'Long call' : 'Short call'] : [b ? '買入認沽' : '沽出認沽', b ? 'Long put' : 'Short put']; };
    el.innerHTML = head(L, p) + `<div class="wf">${sk ? inp(L, id + '-s', ['期初股價', 'Share price at start'], p.s0, '1', 'min="0"') : ''}${p.legs.map((g, i) => inp(L, `${id}-k${i}`, [nm(g)[0] + '：行使價', nm(g)[1] + ': strike'], g.k, '1', 'min="0"') + inp(L, `${id}-c${i}`, [nm(g)[0] + '：期權金', nm(g)[1] + ': premium'], g.c, '0.25', 'min="0"')).join('')}${inp(L, id + '-t', ['到期股價', 'Share price at expiry'], p.st, '1', 'min="0"')}</div><div class="wr" aria-live="polite"></div><div class="chw"></div><p class="note2">${L(['到期時每股盈虧，未計時間值和費用。', 'Profit per share at expiry, before time value and fees.'])}</p>`;
    const calc = () => {
      const s0 = sk ? Math.max(0, val(el, id + '-s')) : 0, st = Math.max(0, val(el, id + '-t'));
      const g = p.legs.map((q, i) => ({ t: q.t, n: q.n, k: Math.max(0, val(el, `${id}-k${i}`)), c: Math.max(0, val(el, `${id}-c${i}`)) }));
      const pr = (s) => sk * (s - s0) + g.reduce((a, q) => a + q.n * ((q.t === 'c' ? Math.max(0, s - q.k) : Math.max(0, q.k - s)) - q.c), 0);
      const top = Math.max(...g.map((q) => q.k), s0, 1), z = Math.max(top * 1.5, st * 1.05), slope = sk + g.reduce((a, q) => a + (q.t === 'c' ? q.n : 0), 0);
      const kn = [0, ...g.map((q) => q.k), top * 50].sort((a, b) => a - b), ys = kn.slice(0, -1).map(pr), be = [];
      for (let i = 1; i < kn.length; i++) { const a = pr(kn[i - 1]), b = pr(kn[i]); if ((a < -1e-9 && b > 1e-9) || (a > 1e-9 && b < -1e-9)) be.push(kn[i - 1] + (kn[i] - kn[i - 1]) * -a / (b - a)); else if (Math.abs(a) < 1e-9 && i > 1) be.push(kn[i - 1]); }
      const cost = g.reduce((a, q) => a + q.n * q.c, 0), v = pr(st), inf = L(['無上限', 'Unlimited']);
      el.querySelector('.wr').innerHTML = fig(L, cost >= 0 ? ['期權淨支出', 'Net premium paid'] : ['期權淨收入', 'Net premium received'], fmt(Math.abs(cost), 2), '') + fig(L, ['到期盈虧', 'Profit at expiry'], sgn(v, 2), tone(v)) + fig(L, ['最大盈利', 'Maximum gain'], slope > 0 ? inf : fmt(Math.max(...ys), 2), '') + fig(L, ['最大虧損', 'Maximum loss'], slope < 0 ? inf : fmt(Math.max(0, -Math.min(...ys)), 2), '') + fig(L, ['打和股價', 'Break-even price'], be.length ? be.map((x) => fmt(x, 2)).join(' / ') : '—', '');
      const lo = Math.max(0, Math.min(...g.map((q) => q.k), s0 || top) * 0.6), xs = Array.from({ length: 81 }, (_, i) => lo + (z - lo) * i / 80).concat(kn.filter((x) => x > lo && x < z), be.filter((x) => x > lo && x < z)).sort((a, b) => a - b), pts = xs.map((s) => [s, pr(s)]);
      const yv = pts.map((q) => q[1]), yy = nice(Math.min(...yv, 0), Math.max(...yv, 0), 4), xx = nice(lo, z, 4);
      el.querySelector('.chw').innerHTML = chart({ w: cw(el), x: [lo, z], y: [yy.lo, yy.hi], xt: xx.t.filter((t) => t >= lo - 1e-9 && t <= z + 1e-9), yt: yy.t, xf: (t) => fmt(t, 0), yf: (t) => fmt(t, whole(t) ? 0 : 1), zero: true, lines: [{ pts, c: 'l1' }], dots: [{ x: Math.min(z, Math.max(lo, st)), y: pr(Math.min(z, Math.max(lo, st))), c: v >= 0 ? 'd2' : 'd3' }] });
      h.tag(el);
    };
    el.addEventListener('input', calc);
    calc();
  };

  /* futdur: bond futures needed to reach a target duration. */
  W.futdur = function (el, p, h) {
    tool(el, p, h, {
      in: [['mv', ['組合市值（百萬）', 'Portfolio value (m)'], 50, '5', 'min="0"'], ['d', ['現時修正存續期', 'Current modified duration'], 5.4, '0.1'], ['t', ['目標修正存續期', 'Target modified duration'], 4, '0.1'], ['b', ['最便宜可交割債券每張 BPV', 'BPV of cheapest-to-deliver per contract'], 85, '1', 'min="1"'], ['cf', ['轉換因子', 'Conversion factor'], 0.9, '0.01', 'min="0.01"']],
      out: (v) => { const b = v.mv * v.d * 100, t = v.mv * v.t * 100, n = (t - b) / Math.max(1, v.b) * v.cf; return [[['組合 BPV', 'Portfolio BPV'], fmt(b, 0)], [['目標 BPV', 'Target BPV'], fmt(t, 0)], [n >= 0 ? ['買入合約', 'Contracts to buy'] : ['沽出合約', 'Contracts to sell'], fmt(Math.abs(n), 1)]]; },
      note: () => ['把合約數四捨五入。曲線非平行移動時，對沖不會完美。', 'Round to whole contracts. The hedge is imperfect if the curve doesn’t shift in parallel.']
    });
  };

  /* futbeta: equity futures needed to reach a target beta. */
  W.futbeta = function (el, p, h) {
    tool(el, p, h, {
      in: [['s', ['股票組合市值（百萬）', 'Equity portfolio value (m)'], 80, '5', 'min="0"'], ['b', ['現時貝他', 'Current beta'], 1.1, '0.05'], ['t', ['目標貝他', 'Target beta'], 0.8, '0.05'], ['f', ['期貨價格', 'Futures price'], 4000, '50', 'min="1"'], ['m', ['合約乘數', 'Multiplier'], 50, '10', 'min="1"'], ['bf', ['期貨貝他', 'Futures beta'], 1, '0.05']],
      out: (v) => { const n = (v.t - v.b) / (v.bf || 1) * v.s * 1e6 / (Math.max(1, v.f) * Math.max(1, v.m)); return [[['每張合約價值', 'Value of one contract'], fmt(v.f * v.m, 0)], [n >= 0 ? ['買入合約', 'Contracts to buy'] : ['沽出合約', 'Contracts to sell'], fmt(Math.abs(n), 1)]]; },
      note: () => ['現金的貝他是零：把現金「股票化」時，現時貝他填 0，目標填 1。', 'Cash has a beta of zero: to equitise cash, set current beta to 0 and target to 1.']
    });
  };

  /* varswap: settlement of a variance swap and value part-way. */
  W.varswap = function (el, p, h) {
    tool(el, p, h, {
      in: [['n', ['Vega 名義額', 'Vega notional'], 50000, '5000', 'min="0"'], ['k', ['行使波幅（%）', 'Strike volatility (%)'], 20, '1', 'min="1"'], ['r', ['至今實現波幅（%）', 'Realised volatility so far (%)'], 25, '1', 'min="0"'], ['i', ['剩餘期隱含波幅（%）', 'Implied volatility for the rest (%)'], 22, '1', 'min="0"'], ['t', ['已過月數', 'Months elapsed'], 12, '1', 'min="0" max="12"'], ['f', ['無風險利率（%）', 'Risk-free rate (%)'], 3, '0.25']],
      out: (v) => { const k = Math.max(1, v.k), nv = v.n / (2 * k), w = Math.min(12, Math.max(0, v.t)) / 12, e = w * v.r ** 2 + (1 - w) * v.i ** 2, x = nv * (e - k * k) / (1 + v.f / 100 * (1 - w)); return [[['方差名義額', 'Variance notional'], fmt(nv, 0)], [['預期全期波幅（%）', 'Expected full-period volatility (%)'], fmt(Math.sqrt(e), 2)], [w >= 1 ? ['到期結算（買方）', 'Settlement to buyer'] : ['現值（買方）', 'Value to buyer'], sgn(x, 0), tone(x)]]; },
      note: () => ['一年期掉期。已過 12 個月即到期結算。波幅上升時賺得比等幅下跌時虧得多（凸性）。', 'A one-year swap; 12 months elapsed means settlement. Gains when volatility rises exceed losses for an equal fall (convexity).']
    });
  };

  /* fxhedge: domestic return and minimum-variance hedge ratio. */
  W.fxhedge = function (el, p, h) {
    tool(el, p, h, {
      in: [['a', ['外幣資產回報（%）', 'Foreign asset return (%)'], 6, '0.5'], ['x', ['外幣升貶（%）', 'Change in foreign currency (%)'], -4, '0.5'], ['h', ['對沖比率（%）', 'Hedge ratio (%)'], 50, '10', 'min="0"'], ['f', ['遠期溢價／折讓（%）', 'Forward premium / discount (%)'], -1, '0.25'], ['sa', ['外幣資產波幅（%）', 'Asset volatility (%)'], 12, '1', 'min="0"'], ['sx', ['匯率波幅（%）', 'Currency volatility (%)'], 9, '1', 'min="0.1"'], ['r', ['資產與匯率相關系數', 'Correlation of asset and currency'], 0.3, '0.1', 'min="-1" max="1"']],
      out: (v) => { const u = ((1 + v.a / 100) * (1 + v.x / 100) - 1) * 100, hd = u + v.h / 100 * (v.f - v.x), sx = Math.max(0.1, v.sx), s = Math.sqrt(Math.max(0, v.sa ** 2 + sx ** 2 + 2 * v.r * v.sa * sx)), mv = 1 + v.r * v.sa / sx; return [[['未對沖本幣回報', 'Unhedged domestic return'], sgn(u, 2) + '%', tone(u)], [['對沖後本幣回報', 'Hedged domestic return'], sgn(hd, 2) + '%', tone(hd)], [['未對沖本幣波幅', 'Unhedged volatility'], pc(s)], [['最小方差對沖比率', 'Minimum-variance hedge ratio'], fmt(mv, 2)]]; },
      note: () => ['資產與外幣正相關時，最小方差對沖比率高於 1；負相關時低於 1。', 'When asset and currency are positively correlated the minimum-variance ratio exceeds 1; when negatively correlated, it is below 1.']
    });
  };

  /* rcontrib: two-asset contribution to portfolio variance. */
  W.rcontrib = function (el, p, h) {
    tool(el, p, h, {
      in: [['w', ['資產甲比重（%）', 'Weight of asset A (%)'], 40, '5'], ['sa', ['甲的波幅（%）', 'Volatility of A (%)'], 20, '1', 'min="0"'], ['sb', ['乙的波幅（%）', 'Volatility of B (%)'], 10, '1', 'min="0"'], ['r', ['相關系數', 'Correlation'], 0.3, '0.1', 'min="-1" max="1"']],
      out: (v) => { const a = v.w / 100, b = 1 - a, c = v.r * v.sa * v.sb, ca = a * (a * v.sa ** 2 + b * c), cb = b * (b * v.sb ** 2 + a * c), t = ca + cb; return [[['組合波幅', 'Portfolio volatility'], pc(Math.sqrt(Math.max(0, t)))], [['甲佔總方差', 'A’s share of variance'], t > 0 ? pc(ca / t * 100, 1) : '—'], [['乙佔總方差', 'B’s share of variance'], t > 0 ? pc(cb / t * 100, 1) : '—']]; },
      note: () => ['資本比重不等於風險比重。把波幅換成主動風險，便可用來分配主動風險預算。', 'Capital weight isn’t risk weight. Use active risk in place of volatility to budget active risk.']
    });
  };

  /* immun: closing a duration gap against a liability. */
  W.immun = function (el, p, h) {
    tool(el, p, h, {
      in: [['a', ['資產市值（百萬）', 'Assets (m)'], 400, '10', 'min="0"'], ['da', ['資產修正存續期', 'Asset modified duration'], 6, '0.5'], ['l', ['負債現值（百萬）', 'Liabilities, present value (m)'], 500, '10', 'min="0"'], ['dl', ['負債修正存續期', 'Liability modified duration'], 12, '0.5'], ['h', ['目標對沖比率（%）', 'Target hedging ratio (%)'], 50, '10'], ['s', ['掉期每百萬名義額 BPV', 'Swap BPV per 1m notional'], 1500, '50', 'min="1"'], ['y', ['孳息率變化（%）', 'Change in yields (%)'], -0.5, '0.25']],
      out: (v) => { const ba = v.a * v.da * 100, bl = v.l * v.dl * 100, g = bl - ba, x = g * v.h / 100, ch = -(ba + x - bl) * v.y * 100 / 1e6, un = -(ba - bl) * v.y * 100 / 1e6; return [[['資產 BPV', 'Asset BPV'], fmt(ba, 0)], [['負債 BPV', 'Liability BPV'], fmt(bl, 0)], [['存續期差距', 'Duration gap (BPV)'], fmt(g, 0)], [x >= 0 ? ['收取固定掉期名義額（百萬）', 'Receive-fixed swap notional (m)'] : ['支付固定掉期名義額（百萬）', 'Pay-fixed swap notional (m)'], fmt(Math.abs(x) / Math.max(1, v.s), 1)], [['盈餘變化：不對沖（百萬）', 'Surplus change, unhedged (m)'], sgn(un, 1), tone(un)], [['盈餘變化：對沖後（百萬）', 'Surplus change, hedged (m)'], sgn(ch, 1), tone(ch)]]; },
      note: () => ['只計存續期，未計凸性，並假設資產和負債孳息率同步變動。', 'Duration only: convexity is ignored and asset and liability yields are assumed to move together.']
    });
  };

  /* krd: key rate durations of portfolio against benchmark. */
  W.krd = function (el, p, h) {
    const { L } = h, { inp, val, fig, head } = IF.wk, id = 'kr' + (++uid), T = [2, 5, 10, 30], P = [0.4, 1, 2.5, 1.1], B = [0.6, 1.5, 1.9, 1], Y = [20, 10, -15, -10];
    el.innerHTML = head(L, p) + `<div class="wf">${T.map((t, i) => inp(L, `${id}-p${i}`, [`組合：${t} 年`, `Portfolio: ${t}-year`], P[i], '0.1') + inp(L, `${id}-b${i}`, [`基準：${t} 年`, `Benchmark: ${t}-year`], B[i], '0.1') + inp(L, `${id}-y${i}`, [`${t} 年孳息變化（基點）`, `${t}-year yield change (bp)`], Y[i], '5')).join('')}</div><div class="wr" aria-live="polite"></div><p class="note2">${L(['相對回報 ≈ −Σ（組合 KRD − 基準 KRD）× 孳息率變化。', 'Relative return ≈ −Σ (portfolio KRD − benchmark KRD) × yield change.'])}</p>`;
    const calc = () => {
      let a = 0, b = 0, da = 0, db = 0;
      T.forEach((t, i) => { const y = val(el, `${id}-y${i}`) / 100, u = val(el, `${id}-p${i}`), v = val(el, `${id}-b${i}`); a -= u * y; b -= v * y; da += u; db += v; });
      el.querySelector('.wr').innerHTML = fig(L, ['組合存續期', 'Portfolio duration'], fmt(da, 2), '') + fig(L, ['基準存續期', 'Benchmark duration'], fmt(db, 2), '') + fig(L, ['組合價格回報', 'Portfolio price return'], sgn(a, 2) + '%', tone(a)) + fig(L, ['基準價格回報', 'Benchmark price return'], sgn(b, 2) + '%', tone(b)) + fig(L, ['相對回報', 'Relative return'], sgn(a - b, 2) + '%', tone(a - b));
      h.tag(el);
    };
    el.addEventListener('input', calc);
    calc();
  };

  /* xspread: expected excess spread return. */
  W.xspread = function (el, p, h) {
    tool(el, p, h, {
      in: [['s', ['期初息差（%）', 'Starting spread (%)'], 2, '0.1'], ['d', ['息差存續期', 'Effective spread duration'], 5, '0.5'], ['c', ['息差變化（%）', 'Change in spread (%)'], 0.3, '0.1'], ['p', ['每年違約概率（%）', 'Yearly probability of default (%)'], 1, '0.25', 'min="0"'], ['l', ['違約損失率（%）', 'Loss given default (%)'], 60, '5', 'min="0" max="100"'], ['t', ['持有期（年）', 'Holding period (years)'], 0.5, '0.25', 'min="0"']],
      out: (v) => { const k = v.s * v.t, q = v.d * v.c, e = v.p * v.l / 100 * v.t, x = k - q - e; return [[['息差收入', 'Spread earned'], sgn(k, 2) + '%', tone(k)], [['息差變化影響', 'Effect of spread change'], sgn(-q, 2) + '%', tone(-q)], [['預期信用損失', 'Expected credit loss'], sgn(-e, 2) + '%', tone(-e)], [['預期超額息差回報', 'Expected excess spread return'], sgn(x, 2) + '%', tone(x)], [['打和的息差擴闊（%）', 'Break-even spread widening (%)'], v.d ? fmt((k - e) / v.d, 2) : '—']]; },
      note: () => ['E[超額息差] ≈ 息差 × t − 息差存續期 × 息差變化 − 違約概率 × 損失率 × t。', 'E[excess spread] ≈ spread × t − spread duration × change − POD × LGD × t.']
    });
  };

  /* tca: trade cost against several benchmarks, with market adjustment. */
  W.tca = function (el, p, h) {
    tool(el, p, h, {
      in: [['d', ['方向：1 買入，−1 沽出', 'Side: 1 buy, −1 sell'], 1, '2', 'min="-1" max="1"'], ['f', ['平均成交價', 'Average fill price'], 30.24, '0.01', 'min="0"'], ['a', ['到達價', 'Arrival price'], 30, '0.01', 'min="0.01"'], ['v', ['VWAP', 'VWAP'], 30.2, '0.01', 'min="0.01"'], ['c', ['收市價', 'Closing price'], 30.35, '0.01', 'min="0.01"'], ['m', ['指數變化（%）', 'Index move (%)'], 0.5, '0.1'], ['b', ['貝他', 'Beta'], 1.2, '0.1']],
      out: (v) => { const s = v.d < 0 ? -1 : 1, g = (r) => s * (v.f - r) / Math.max(0.01, r) * 1e4, bp = (x) => [sgn(x, 1) + ' bp', tone(-x)], A = g(v.a); return [[['到達價成本', 'Arrival cost'], ...bp(A)], [['VWAP 成本', 'VWAP cost'], ...bp(g(v.v))], [['收市價成本', 'Closing price cost'], ...bp(g(v.c))], [['市場調整後成本', 'Market-adjusted cost'], ...bp(A - s * v.b * v.m * 100)]]; },
      note: () => ['正數是成本，負數是節省。市場調整扣除整體市況的影響。', 'Positive is a cost, negative a saving. The market adjustment strips out the general market move.']
    });
  };

  /* pemult: private fund multiples. */
  W.pemult = function (el, p, h) {
    tool(el, p, h, {
      in: [['c', ['承諾資本', 'Committed capital'], 100, '5', 'min="0"'], ['p', ['已繳資本', 'Paid-in capital'], 80, '5', 'min="0.1"'], ['d', ['累計分派', 'Distributions to date'], 60, '5', 'min="0"'], ['n', ['剩餘資產淨值', 'Remaining NAV'], 70, '5', 'min="0"']],
      out: (v) => { const q = Math.max(0.1, v.p); return [[['已繳比率', 'Paid-in ratio'], v.c ? pc(v.p / v.c * 100, 0) : '—'], [['DPI', 'DPI'], fmt(v.d / q, 2) + 'x'], [['RVPI', 'RVPI'], fmt(v.n / q, 2) + 'x'], [['TVPI', 'TVPI'], fmt((v.d + v.n) / q, 2) + 'x', tone(v.d + v.n - v.p)]]; },
      note: () => ['TVPI = DPI + RVPI。RVPI 靠估值，DPI 是已收現金。倍數沒有計算時間。', 'TVPI = DPI + RVPI. RVPI rests on appraisal; DPI is cash received. Multiples ignore time.']
    });
  };

  /* vcval: venture capital method with dilution. */
  W.vcval = function (el, p, h) {
    tool(el, p, h, {
      in: [['e', ['退出價值（百萬）', 'Exit value (m)'], 500, '10', 'min="0"'], ['r', ['要求回報（%）', 'Required return (%)'], 45, '5', 'min="0"'], ['t', ['年期', 'Years'], 5, '1', 'min="0"'], ['i', ['投資額（百萬）', 'Investment (m)'], 10, '1', 'min="0"'], ['d', ['日後攤薄（%）', 'Later dilution (%)'], 25, '5', 'min="0" max="95"']],
      out: (v) => { const post = v.e / Math.pow(1 + v.r / 100, v.t), own = post > 0 ? v.i / post * 100 : 0, k = Math.max(0.05, 1 - v.d / 100); return [[['投資後估值（未計攤薄）', 'Post-money value before dilution'], fmt(post, 1)], [['退出時所需股權', 'Ownership needed at exit'], pc(own, 1)], [['現時所需股權', 'Ownership needed today'], pc(own / k, 1), own / k > 100 ? 'bad' : ''], [['相應投資前估值', 'Implied pre-money value'], own > 0 ? fmt(post * k - v.i, 1) : '—']]; },
      note: () => ['投資後估值 = 退出價值 ÷（1 + 要求回報）^年期。日後集資的攤薄愈大，現時便要取得愈多股權。', 'Post-money = exit value ÷ (1 + required return)^years. The more dilution to come, the more ownership is needed now.']
    });
  };

  /* lbo: buyout return and value creation bridge. */
  W.lbo = function (el, p, h) {
    tool(el, p, h, {
      in: [['e0', ['買入時 EBITDA', 'EBITDA at entry'], 60, '5', 'min="0.1"'], ['m0', ['買入倍數', 'Entry multiple'], 10, '0.5', 'min="0"'], ['l', ['負債 ÷ EBITDA', 'Debt ÷ EBITDA'], 5.5, '0.5', 'min="0"'], ['e1', ['退出時 EBITDA', 'EBITDA at exit'], 84, '5', 'min="0"'], ['m1', ['退出倍數', 'Exit multiple'], 10, '0.5', 'min="0"'], ['d1', ['退出時淨負債', 'Net debt at exit'], 180, '10', 'min="0"'], ['t', ['年期', 'Years'], 5, '1', 'min="1"']],
      out: (v) => { const d0 = v.e0 * v.l, q0 = v.e0 * v.m0 - d0, q1 = Math.max(0, v.e1 * v.m1 - v.d1), x = q0 > 0 ? q1 / q0 : NaN; return [[['投入股本', 'Equity invested'], fmt(q0, 0)], [['退出股本', 'Equity at exit'], fmt(q1, 0)], [['MOIC', 'MOIC'], x >= 0 ? fmt(x, 2) + 'x' : '—'], [['IRR', 'IRR'], x > 0 ? pc((Math.pow(x, 1 / Math.max(1, v.t)) - 1) * 100, 1) : '—'], [['來自 EBITDA 增長', 'From EBITDA growth'], sgn((v.e1 - v.e0) * v.m0, 0)], [['來自倍數改變', 'From multiple change'], sgn((v.m1 - v.m0) * v.e1, 0)], [['來自減債', 'From debt paydown'], sgn(d0 - v.d1, 0)]]; },
      note: () => ['未計交易費用和期內分派。三項價值來源相加等於股本增值。', 'Ignores deal fees and interim payouts. The three sources add up to the gain in equity.']
    });
  };

  /* credstat: private credit ratios. */
  W.credstat = function (el, p, h) {
    tool(el, p, h, {
      in: [['e', ['EBITDA', 'EBITDA'], 40, '5', 'min="0"'], ['m', ['企業價值倍數', 'EV multiple'], 8, '0.5', 'min="0"'], ['s', ['優先債', 'Senior debt'], 140, '10', 'min="0"'], ['rs', ['優先債利率（%）', 'Senior rate (%)'], 9, '0.5', 'min="0"'], ['z', ['夾層債', 'Mezzanine debt'], 40, '10', 'min="0"'], ['rz', ['夾層現金利率（%）', 'Mezzanine cash rate (%)'], 10, '0.5', 'min="0"'], ['x', ['資本開支和稅', 'Capex and tax'], 11, '1', 'min="0"']],
      out: (v) => { const d = v.s + v.z, i = v.s * v.rs / 100 + v.z * v.rz / 100, ev = v.e * v.m; return [[['優先債 ÷ EBITDA', 'Senior debt ÷ EBITDA'], v.e ? fmt(v.s / v.e, 2) + 'x' : '—'], [['總債 ÷ EBITDA', 'Total debt ÷ EBITDA'], v.e ? fmt(d / v.e, 2) + 'x' : '—'], [['利息覆蓋', 'Interest cover'], i ? fmt(v.e / i, 2) + 'x' : '—'], [['固定費用覆蓋', 'Fixed-charge cover'], i ? fmt((v.e - v.x) / i, 2) + 'x' : '—'], [['貸款 ÷ 價值', 'Loan to value'], ev ? pc(d / ev * 100, 0) : '—'], [['還息後現金流', 'Cash flow after interest'], sgn(v.e - v.x - i, 1), tone(v.e - v.x - i)]]; },
      note: () => ['固定費用覆蓋 =（EBITDA − 資本開支 − 稅）÷ 現金利息。', 'Fixed-charge cover = (EBITDA − capex − tax) ÷ cash interest.']
    });
  };

  /* recov: recoveries in a restructuring. */
  W.recov = function (el, p, h) {
    tool(el, p, h, {
      in: [['v', ['重組後企業價值', 'Enterprise value'], 240, '10', 'min="0"'], ['a', ['DIP／超級優先', 'DIP / super senior'], 40, '10', 'min="0"'], ['b', ['有抵押優先債', 'Senior secured'], 150, '10', 'min="0"'], ['c', ['無抵押債', 'Unsecured'], 100, '10', 'min="0"'], ['p', ['無抵押債買入價（每 100）', 'Price paid for unsecured (per 100)'], 30, '1', 'min="0.1"'], ['t', ['收回年期', 'Years to recovery'], 2, '0.5', 'min="0.25"']],
      out: (v) => { let r = v.v; const g = (x) => { const y = Math.min(r, x); r -= y; return y; }, A = g(v.a), B = g(v.b), C = g(v.c), pct = (x, y) => (y ? pc(x / y * 100, 0) : '—'), rc = v.c ? C / v.c * 100 : 0, m = rc / Math.max(0.1, v.p); return [[['超級優先收回', 'Super senior recovery'], pct(A, v.a)], [['有抵押債收回', 'Secured recovery'], pct(B, v.b)], [['無抵押債收回', 'Unsecured recovery'], pct(C, v.c)], [['股東所得', 'Left for equity'], fmt(r, 0)], [['無抵押債投資 IRR', 'IRR on the unsecured debt'], m > 0 ? pc((Math.pow(m, 1 / Math.max(0.25, v.t)) - 1) * 100, 1) : '−100%', tone(m - 1)]]; },
      note: () => ['支點證券是價值「用盡」的一層：它只得部分償還，多數轉為重組後的股權。', 'The fulcrum security is the layer where value runs out: it is only partly repaid and usually becomes the new equity.']
    });
  };

  /* recap: property value, leverage and development spread. */
  W.recap = function (el, p, h) {
    tool(el, p, h, {
      in: [['n', ['淨營運收入 NOI', 'Net operating income'], 6, '0.5', 'min="0"'], ['c', ['資本化率（%）', 'Cap rate (%)'], 5, '0.25', 'min="0.5"'], ['l', ['貸款 ÷ 價值（%）', 'Loan to value (%)'], 50, '5', 'min="0" max="95"'], ['r', ['利率（%）', 'Interest rate (%)'], 4.5, '0.25', 'min="0"'], ['x', ['新資本化率（%）', 'New cap rate (%)'], 6, '0.25', 'min="0.5"'], ['k', ['發展總成本', 'Total development cost'], 100, '5', 'min="0.1"']],
      out: (v) => { const a = v.n / Math.max(0.5, v.c) * 100, d = a * v.l / 100, q = a - d, b = v.n / Math.max(0.5, v.x) * 100, y = v.n / Math.max(0.1, v.k) * 100; return [[['物業價值', 'Property value'], fmt(a, 1)], [['股本現金回報', 'Cash-on-cash return'], q > 0 ? pc((v.n - d * v.r / 100) / q * 100) : '—'], [['新價值', 'New value'], fmt(b, 1)], [['股本變化', 'Change in equity'], q > 0 ? sgn((b - a) / q * 100, 1) + '%' : '—', tone(b - a)], [['成本收益率', 'Yield on cost'], pc(y)], [['發展利差', 'Development spread'], sgn(y - v.c, 2) + '%', tone(y - v.c)]]; },
      note: () => ['發展利差 = 成本收益率 − 市場資本化率，是承擔建築和出租風險的報酬。', 'Development spread = yield on cost − market cap rate: the reward for construction and leasing risk.']
    });
  };

  /* projfin: project debt sizing and concession value. */
  W.projfin = function (el, p, h) {
    const an = (r, n) => (r > 0 ? (1 - Math.pow(1 + r, -n)) / r : n);
    tool(el, p, h, {
      in: [['c', ['可用於償債的現金流 CFADS', 'Cash flow for debt service (CFADS)'], 30, '1', 'min="0"'], ['s', ['最低 DSCR', 'Minimum DSCR'], 1.3, '0.05', 'min="1"'], ['r', ['債務利率（%）', 'Debt rate (%)'], 6, '0.25', 'min="0"'], ['n', ['債務年期', 'Debt term (years)'], 20, '1', 'min="1"'], ['k', ['股本要求回報（%）', 'Required return on equity (%)'], 10, '0.5', 'min="0"'], ['m', ['特許經營餘下年期', 'Years left in concession'], 25, '1', 'min="1"']],
      out: (v) => { const ds = v.c / Math.max(1, v.s), D = ds * an(v.r / 100, v.n), k = v.k / 100, n = Math.min(v.n, v.m), eq = (v.c - ds) * an(k, n) + (v.m > n ? v.c * (an(k, v.m) - an(k, n)) : 0); return [[['每年最高償債額', 'Maximum yearly debt service'], fmt(ds, 1)], [['可承擔債務', 'Debt capacity'], fmt(D, 1)], [['股本價值', 'Value of equity'], fmt(eq, 1)], [['債務比重', 'Debt share'], D + eq > 0 ? pc(D / (D + eq) * 100, 0) : '—']]; },
      note: () => ['假設現金流每年相同，特許期滿後沒有剩餘價值，未計稅。', 'Level cash flow, no value after the concession ends, tax ignored.']
    });
  };

  const annu = (r, n) => (Math.abs(r) > 1e-9 ? (1 - Math.pow(1 + r, -n)) / r : n);

  /* pwmecon: adviser economics by client segment. */
  W.pwmecon = function (el, p, h) {
    tool(el, p, h, {
      in: [['a', ['每位客戶資產（百萬）', 'Assets per client (m)'], 3, '0.5', 'min="0"'], ['n', ['客戶數目', 'Number of clients'], 80, '5', 'min="1"'], ['f', ['費率（%）', 'Fee rate (%)'], 0.9, '0.05', 'min="0"'], ['p', ['顧問分成（%）', 'Adviser payout (%)'], 40, '5', 'min="0" max="100"'], ['c', ['每位客戶服務成本（千）', 'Service cost per client (k)'], 9, '1', 'min="0"']],
      out: (v) => { const rev = v.a * v.n * v.f / 100, pay = rev * v.p / 100, cost = v.c * v.n / 1000, m = rev - pay - cost; return [[['管理資產（百萬）', 'Assets managed (m)'], fmt(v.a * v.n, 0)], [['收入（百萬）', 'Revenue (m)'], fmt(rev, 2)], [['顧問報酬（百萬）', 'Adviser pay (m)'], fmt(pay, 2)], [['利潤（百萬）', 'Margin (m)'], sgn(m, 2), tone(m)], [['利潤率', 'Margin rate'], rev ? pc(m / rev * 100, 0) : '—'], [['每位客戶打和資產（百萬）', 'Break-even assets per client (m)'], v.f * (100 - v.p) > 0 ? fmt(v.c / 1000 / (v.f / 100 * (1 - v.p / 100)), 2) : '—']]; },
      note: () => ['客戶資產低於打和點，便要用數碼或小組服務，而非專屬顧問。', 'Clients below break-even need digital or team service, not a dedicated adviser.']
    });
  };

  /* hbs: economic (holistic) balance sheet. */
  W.hbs = function (el, p, h) {
    tool(el, p, h, {
      in: [['f', ['金融資產（千）', 'Financial assets (k)'], 800, '50', 'min="0"'], ['h', ['物業（千）', 'Property (k)'], 900, '50', 'min="0"'], ['d', ['負債（千）', 'Debts (k)'], 500, '50', 'min="0"'], ['w', ['稅後年薪（千）', 'After-tax salary (k)'], 120, '10', 'min="0"'], ['g', ['加薪（%）', 'Pay growth (%)'], 2, '0.5', ''], ['r', ['人力資本折現率（%）', 'Discount rate on salary (%)'], 6, '0.5', 'min="0"'], ['n', ['工作年期', 'Working years left'], 25, '1', 'min="0"'], ['s', ['每年支出（千）', 'Yearly spending (k)'], 90, '5', 'min="0"'], ['m', ['支出年期', 'Spending years'], 50, '1', 'min="1"'], ['q', ['支出實質折現率（%）', 'Real rate on spending (%)'], 3, '0.5', 'min="0"']],
      out: (v) => { const j = (1 + v.r / 100) / (1 + v.g / 100) - 1, hc = v.w * annu(j, v.n), sp = v.s * annu(v.q / 100, v.m), net = v.f + v.h - v.d, e = net + hc - sp; return [[['傳統淨值', 'Traditional net worth'], fmt(net, 0)], [['人力資本', 'Human capital'], fmt(hc, 0)], [['終生支出現值', 'PV of lifetime spending'], fmt(sp, 0)], [['經濟淨值', 'Economic net worth'], sgn(e, 0), tone(e)], [['人力資本佔總資產', 'Human capital as share of assets'], pc(hc / Math.max(1, v.f + v.h + hc) * 100, 0)]]; },
      note: (v) => ['經濟淨值大於零，表示現有資源足夠支付計劃支出。加薪和支出以同一口徑（實質）輸入。', 'Economic net worth above zero means resources cover planned spending. Enter pay growth and rates on the same (real) basis.']
    });
  };

  /* taxacct: after-tax value by account type. */
  W.taxacct = function (el, p, h) {
    tool(el, p, h, {
      in: [['a', ['稅前投入', 'Pre-tax contribution'], 10000, '1000', 'min="0"'], ['r', ['回報（%）', 'Return (%)'], 6, '0.5', ''], ['n', ['年期', 'Years'], 25, '1', 'min="1"'], ['t0', ['現時稅率（%）', 'Tax rate now (%)'], 40, '5', 'min="0" max="90"'], ['t1', ['提取時稅率（%）', 'Tax rate at withdrawal (%)'], 25, '5', 'min="0" max="90"'], ['ti', ['投資收益稅率（%）', 'Tax on investment return (%)'], 25, '5', 'min="0" max="90"']],
      out: (v) => { const g = (x) => Math.pow(1 + x / 100, v.n), k = v.a * (1 - v.t0 / 100), A = v.a * g(v.r) * (1 - v.t1 / 100), B = k * g(v.r), C = k * g(v.r * (1 - v.ti / 100)), D = k * (g(v.r) * (1 - v.ti / 100) + v.ti / 100), best = Math.max(A, B, C, D), o = (z, e, x) => [[z, e], fmt(x, 0), x === best ? 'ok' : '']; return [o('遞延稅戶口（提取時交稅）', 'Tax-deferred (taxed on withdrawal)', A), o('免稅戶口（投入前交稅）', 'Tax-exempt (taxed before)', B), o('應稅，每年交稅', 'Taxable, taxed yearly', C), o('應稅，出售時交稅', 'Taxable, taxed on sale', D)]; },
      note: (v) => (v.t1 < v.t0 ? ['提取時稅率較低：遞延稅戶口佔優。', 'A lower rate at withdrawal favours the tax-deferred account.'] : v.t1 > v.t0 ? ['提取時稅率較高：先交稅的免稅戶口佔優。', 'A higher rate later favours paying tax now in the tax-exempt account.'] : ['兩個時期稅率相同：遞延稅和免稅戶口結果一樣。', 'With equal rates, tax-deferred and tax-exempt accounts tie.'])
    });
  };

  /* insneed: life insurance by two methods. */
  W.insneed = function (el, p, h) {
    tool(el, p, h, {
      in: [['w', ['稅後年薪（千）', 'After-tax salary (k)'], 120, '10', 'min="0"'], ['x', ['本人開支（千）', 'Own expenses (k)'], 30, '5', 'min="0"'], ['n', ['工作年期', 'Working years left'], 20, '1', 'min="0"'], ['r', ['實質折現率（%）', 'Real discount rate (%)'], 3, '0.5', 'min="0"'], ['f', ['家庭每年需要（千）', 'Family need per year (k)'], 80, '5', 'min="0"'], ['m', ['需要年期', 'Years of need'], 35, '1', 'min="0"'], ['s', ['配偶收入（千）', "Spouse's income (k)"], 40, '5', 'min="0"'], ['k', ['配偶工作年期', "Spouse's working years"], 20, '1', 'min="0"'], ['d', ['即時需要和還債（千）', 'Immediate needs and debts (k)'], 400, '50', 'min="0"'], ['a', ['現有資產和保險（千）', 'Assets and cover now (k)'], 700, '50', 'min="0"']],
      out: (v) => { const r = v.r / 100, hl = Math.max(0, v.w - v.x) * annu(r, v.n), need = v.f * annu(r, v.m) - v.s * annu(r, v.k) + v.d, gap = Math.max(0, need - v.a); return [[['人命價值法', 'Human life value method'], fmt(hl, 0)], [['家庭需要現值', "Present value of family's needs"], fmt(need, 0)], [['需要分析法：需加買', 'Needs analysis: extra cover'], fmt(gap, 0), gap > 0 ? 'bad' : 'ok']]; },
      note: () => ['人命價值法取代收入；需要分析法填補家庭缺口。現金流以年底計，未計稅和通脹差異。', 'Human life value replaces income; needs analysis fills the family gap. Year-end cash flows, tax and inflation differences ignored.']
    });
  };

  /* concpos: ways to handle a concentrated stock. */
  W.concpos = function (el, p, h) {
    tool(el, p, h, {
      in: [['v', ['持股市值（千）', 'Value of shares (k)'], 5000, '500', 'min="0"'], ['b', ['成本（千）', 'Cost basis (k)'], 500, '100', 'min="0"'], ['t', ['增值稅率（%）', 'Capital gains tax (%)'], 20, '1', 'min="0" max="90"'], ['l', ['貸款佔持股（%）', 'Loan to value (%)'], 75, '5', 'min="0" max="95"'], ['r', ['貸款利率（%）', 'Loan rate (%)'], 5, '0.5', 'min="0"'], ['x', ['股價變動（%）', 'Change in stock price (%)'], -40, '10', 'min="-100"'], ['m', ['分散組合回報（%）', 'Diversified return (%)'], 7, '1', '']],
      out: (v) => { const tax = Math.max(0, v.v - v.b) * v.t / 100, s = (v.v - tax) * (1 + v.m / 100), hold = v.v * (1 + v.x / 100), L = v.v * v.l / 100, mon = v.v + L * (v.m - v.r) / 100; return [[['即時出售：稅款', 'Sell now: tax due'], fmt(tax, 0)], [['出售再分散：一年後', 'Sell and diversify: after a year'], fmt(s, 0)], [['不作為：一年後（稅前）', 'Do nothing: after a year, pre-tax'], fmt(hold, 0), tone(hold - v.v)], [['領口加借貸：一年後（稅前）', 'Collar and borrow: after a year, pre-tax'], fmt(mon, 0)]]; },
      note: () => ['領口假設完全鎖定股價、零成本。借貸方案遞延稅項，但稅務待遇按地區而定。', 'The collar is assumed to lock the price fully at no cost. Borrowing defers tax, but treatment varies by country.']
    });
  };

  /* giftbeq: relative value of a gift versus a bequest. */
  W.giftbeq = function (el, p, h) {
    tool(el, p, h, {
      in: [['r', ['回報（%）', 'Return (%)'], 6, '0.5', ''], ['n', ['距離離世年期', 'Years to death'], 20, '1', 'min="0"'], ['tg', ['受贈人投資稅率（%）', "Recipient's tax on returns (%)"], 20, '5', 'min="0" max="90"'], ['te', ['贈與人投資稅率（%）', "Giver's tax on returns (%)"], 35, '5', 'min="0" max="90"'], ['G', ['贈與稅率（%）', 'Gift tax (%)'], 0, '5', 'min="0" max="90"'], ['E', ['遺產稅率（%）', 'Estate tax (%)'], 40, '5', 'min="0" max="90"']],
      out: (v) => { const a = Math.pow(1 + v.r / 100 * (1 - v.tg / 100), v.n) * (1 - v.G / 100), b = Math.pow(1 + v.r / 100 * (1 - v.te / 100), v.n) * (1 - v.E / 100); return [[['每 1 元贈與的終值', 'Final value per 1 given'], fmt(a, 2)], [['每 1 元遺贈的終值', 'Final value per 1 bequeathed'], fmt(b, 2)], [['相對價值', 'Relative value'], fmt(a / b, 2), tone(a / b - 1)]]; },
      note: () => ['相對價值大於 1，稅務上贈與較佳。未計資產稅基在離世時重訂的好處。', 'Above 1, a gift is better for tax. Any step-up in cost basis at death is ignored.']
    });
  };
})();
