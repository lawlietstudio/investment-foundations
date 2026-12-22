/*
  CFA Level I · Equities calculators.
  Same conventions as widgets.js: each widget is a function (el, params, h) that draws into el;
  h holds the bilingual helpers L, B, T and tag. Number and chart helpers come from IF.wk.
*/
(function () {
  'use strict';
  const IF = (window.IF = window.IF || {});
  const W = (IF.widgets = IF.widgets || {});
  const { fmt, sgn, tone, val, inp, fig, head, money, nice, chart, cw, onWidth, legend, kf } = IF.wk;

  let uid = 0;
  const nid = () => 'q' + (++uid);
  const d = (v, x) => (v == null ? x : v);
  const pc = (x, k = 1) => fmt(x, k) + '%';
  const clamp = (x, lo, hi) => Math.max(lo, Math.min(hi, x));
  const ths = (L, labs) => `<thead><tr>${labs.map((x) => `<th>${L(x)}</th>`).join('')}</tr></thead>`;
  const hb = (L, rows, f) => {
    const hi = Math.max(1e-9, ...rows.map((r) => Math.abs(r[1])));
    return `<div class="hbs">${rows.map(([lab, v, cls]) => `<div class="hb"><span class="k">${L(lab)}</span><span class="t"><i class="${cls || ''}" style="left:0;width:${Math.max(0.5, Math.abs(v) / hi * 100).toFixed(2)}%"></i></span><b>${f(v)}</b></div>`).join('')}</div>`;
  };

  /* floatadv: free float, average daily volume and how long a position takes to trade.
     params: { so (shares outstanding, m), ins (% held by insiders and strategic holders), lock (% held by governments or locked up), vols: [daily volume, m], pos (position, m shares), part (% of daily volume one trades) } */
  W.floatadv = function (el, p, h) {
    const { L, T } = h;
    const id = nid();
    const vols = p.vols || [1.8, 2.4, 1.2, 3.0, 1.6];
    el.innerHTML = head(L, p) +
      `<div class="wf">${inp(L, id + '-s', ['已發行股數（百萬）', 'Shares outstanding (millions)'], d(p.so, 500), '10', 'min="0"')}${inp(L, id + '-i', ['內部人士和策略股東持有 %', 'Held by insiders and strategic holders %'], d(p.ins, 30), '1', 'min="0" max="100"')}${inp(L, id + '-g', ['政府持有或禁售中 %', 'Held by governments or locked up %'], d(p.lock, 10), '1', 'min="0" max="100"')}${inp(L, id + '-p', ['想買入的股數（百萬）', 'Position to buy (millions of shares)'], d(p.pos, 4), '0.5', 'min="0"')}${inp(L, id + '-r', ['每日最多佔成交量 %', 'Most of daily volume to trade %'], d(p.part, 20), '1', 'min="1" max="100"')}</div>
      <div class="tw"><table>${ths(L, [['交易日', 'Trading day'], ...vols.map((_, i) => [`${i + 1}`, `${i + 1}`])])}<tbody><tr><td>${L(['成交量（百萬股）', 'Volume (m shares)'])}</td>${vols.map((v, i) => `<td><input id="${id}-v${i}" type="number" value="${v}" step="0.1" min="0" inputmode="decimal" aria-label="${T(['成交量', 'Volume'])} ${i + 1}"></td>`).join('')}</tr></tbody></table></div>
      <div class="wr" aria-live="polite"></div>
      <p class="note2">${L(['自由流通量 = 已發行股數 − 內部人士、策略股東、政府持有和禁售中的股份。很多指數以自由流通市值加權。', 'Free float = shares outstanding − shares held by insiders, strategic holders and governments or locked up. Many indexes weight constituents by float-adjusted market cap.'])}</p>`;
    function calc() {
      const so = Math.max(0, val(el, id + '-s')), ins = clamp(val(el, id + '-i'), 0, 100), lk = clamp(val(el, id + '-g'), 0, 100 - ins);
      const fl = so * (1 - (ins + lk) / 100);
      const v = vols.map((_, i) => Math.max(0, val(el, `${id}-v${i}`))), adv = v.reduce((a, b) => a + b, 0) / v.length;
      const pos = Math.max(0, val(el, id + '-p')), part = clamp(val(el, id + '-r'), 1, 100) / 100;
      const days = adv > 0 ? pos / (adv * part) : NaN;
      el.querySelector('.wr').innerHTML =
        fig(L, ['自由流通股數（百萬）', 'Free float (millions)'], fmt(fl, 1)) +
        fig(L, ['自由流通比例', 'Free float as % of shares'], pc(so ? fl / so * 100 : 0)) +
        fig(L, ['平均每日成交量（百萬股）', 'Average daily volume (m shares)'], fmt(adv, 2)) +
        fig(L, ['每日成交量佔自由流通量', 'Daily volume as % of float'], fl ? pc(adv / fl * 100, 2) : '—') +
        fig(L, ['買齊所需日數', 'Days to build the position'], Number.isFinite(days) ? fmt(days, 1) : '—', days > 5 ? 'neg' : '');
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
  };

  /* buyback: a share repurchase paid with cash or new debt, and its effect on EPS and book value per share.
     params: { ni (net income), sh (shares, m), px (share price), bv (book equity), amt (amount spent), r (% after-tax cost of the funds) } */
  W.buyback = function (el, p, h) {
    const { L } = h;
    const id = nid();
    el.innerHTML = head(L, p) +
      `<div class="wf">${inp(L, id + '-n', ['淨利潤（百萬）', 'Net income (millions)'], d(p.ni, 300), '10')}${inp(L, id + '-s', ['股數（百萬）', 'Shares (millions)'], d(p.sh, 100), '1', 'min="0.1"')}${inp(L, id + '-p', ['回購股價', 'Repurchase price per share'], d(p.px, 50), '1', 'min="0.01"')}${inp(L, id + '-b', ['股東權益帳面值（百萬）', 'Book equity (millions)'], d(p.bv, 2000), '50')}${inp(L, id + '-a', ['回購金額（百萬）', 'Amount spent (millions)'], d(p.amt, 500), '50', 'min="0"')}${inp(L, id + '-r', ['資金的稅後成本 %', 'After-tax cost of the funds %'], d(p.r, 4), '0.25', 'min="0"')}</div>
      <div class="wr" aria-live="polite"></div>
      <p class="note2">${L(['資金的稅後成本：以現金回購，就是現金本可賺取的稅後利息；以借貸回購，就是稅後借貸利率。盈利收益率（每股盈利 ÷ 股價）高於這個成本時，回購會提高每股盈利。', 'After-tax cost of the funds: for cash, the after-tax interest the cash would have earned; for borrowing, the after-tax interest rate. If the earnings yield (EPS ÷ price) beats this cost, the buyback raises EPS.'])}</p>`;
    function calc() {
      const ni = val(el, id + '-n'), sh = Math.max(0.1, val(el, id + '-s')), px = Math.max(0.01, val(el, id + '-p')), bv = val(el, id + '-b'), amt = Math.max(0, val(el, id + '-a')), r = Math.max(0, val(el, id + '-r')) / 100;
      const bought = Math.min(amt / px, sh * 0.99), sh1 = sh - bought, ni1 = ni - amt * r;
      const e0 = ni / sh, e1 = ni1 / sh1, b0 = bv / sh, b1 = (bv - amt) / sh1, ey = e0 / px;
      el.querySelector('.wr').innerHTML =
        fig(L, ['回購的股數（百萬）', 'Shares bought back (millions)'], fmt(bought, 2)) +
        fig(L, ['盈利收益率', 'Earnings yield'], pc(ey * 100, 2)) +
        fig(L, ['每股盈利：回購前 → 回購後', 'EPS: before → after'], `${fmt(e0, 2)} → ${fmt(e1, 2)}`, e1 > e0 + 1e-9 ? 'pos' : e1 < e0 - 1e-9 ? 'neg' : '') +
        fig(L, ['每股帳面值：回購前 → 回購後', 'Book value per share: before → after'], `${fmt(b0, 2)} → ${fmt(b1, 2)}`, b1 > b0 + 1e-9 ? 'pos' : b1 < b0 - 1e-9 ? 'neg' : '');
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
  };

  /* twostage: a two-stage dividend discount model: high growth for n years, then constant growth for ever.
     params: { d0 (dividend just paid), g1 (% first stage), n (years), g2 (% for ever after), r (% required return) } */
  W.twostage = function (el, p, h) {
    const { L } = h;
    const id = nid();
    el.innerHTML = head(L, p) +
      `<div class="wf">${inp(L, id + '-d', ['剛派發的股息 D₀', 'Dividend just paid D₀'], d(p.d0, 2), '0.1', 'min="0"')}${inp(L, id + '-a', ['第一階段增長率 %', 'First-stage growth %'], d(p.g1, 12), '0.5')}${inp(L, id + '-n', ['第一階段年數', 'Years in the first stage'], d(p.n, 4), '1', 'min="1" max="15"')}${inp(L, id + '-b', ['之後的永續增長率 %', 'Growth for ever after %'], d(p.g2, 4), '0.25')}${inp(L, id + '-r', ['要求回報率 %', 'Required return %'], d(p.r, 10), '0.25')}</div>
      <div class="wr" aria-live="polite"></div>
      <div class="tw wrap"><table>${ths(L, [['年', 'Year'], ['股息', 'Dividend'], ['折現因子', 'Discount factor'], ['現值', 'Present value']])}<tbody data-t="1"></tbody></table></div>
      <p class="chain" data-tvf="1"></p>
      <p class="note2">${L(['第 n 年的終值 = Dₙ₊₁ ÷ (r − g₂)，再折現到今天。永續增長率必須低於要求回報率，模型才有意義。', 'Terminal value at year n = Dₙ₊₁ ÷ (r − g₂), discounted back to today. The perpetual growth rate must be below the required return for the model to make sense.'])}</p>`;
    function calc() {
      const d0 = Math.max(0, val(el, id + '-d')), g1 = val(el, id + '-a') / 100, n = clamp(Math.round(val(el, id + '-n')), 1, 15), g2 = val(el, id + '-b') / 100, r = val(el, id + '-r') / 100;
      const out = el.querySelector('.wr');
      if (!(r > g2)) {
        el.querySelector('[data-t]').innerHTML = ''; el.querySelector('[data-tvf]').innerHTML = '';
        out.innerHTML = fig(L, ['無法計算', 'Cannot compute'], L(['要求回報率必須高於永續增長率', 'The required return must exceed the perpetual growth rate']), 'neg sm');
        h.tag(el); return;
      }
      let dv = d0, pv1 = 0; const rows = [];
      for (let t = 1; t <= n; t++) {
        dv *= 1 + g1; const df = Math.pow(1 + r, -t), pvt = dv * df; pv1 += pvt;
        rows.push(`<tr><td>${t}</td><td>${fmt(dv, 3)}</td><td>${fmt(df, 4)}</td><td>${fmt(pvt, 3)}</td></tr>`);
      }
      const dn1 = dv * (1 + g2), tv = dn1 / (r - g2), pvtv = tv * Math.pow(1 + r, -n), V = pv1 + pvtv;
      rows.push(`<tr><td>${n}<br><small>${L(['終值', 'Terminal value'])}</small></td><td>${fmt(tv, 2)}</td><td>${fmt(Math.pow(1 + r, -n), 4)}</td><td>${fmt(pvtv, 3)}</td></tr>`);
      el.querySelector('[data-t]').innerHTML = rows.join('');
      el.querySelector('[data-tvf]').innerHTML = `${L(['第 ' + n + ' 年的終值', 'Terminal value at year ' + n])} = D<sub>${n + 1}</sub> ÷ (r − g₂) = ${fmt(dn1, 3)} ÷ (${pc(r * 100, 2)} − ${pc(g2 * 100, 2)}) = <b>${fmt(tv, 2)}</b>`;
      out.innerHTML =
        fig(L, ['第一階段股息的現值', 'PV of first-stage dividends'], fmt(pv1, 2)) +
        fig(L, ['終值的現值', 'PV of the terminal value'], fmt(pvtv, 2)) +
        fig(L, ['每股內在價值', 'Intrinsic value per share'], fmt(V, 2), 'pos') +
        fig(L, ['價值來自終值的比例', 'Share of value from the terminal value'], pc(V ? pvtv / V * 100 : 0));
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
  };

  /* multiples: a company's value per share implied by peer price and enterprise value multiples.
     params: { eps, bvps, sps, cfps, ebitda (m), debt (m), cash (m), sh (shares, m), pe, pb, ps, pcf, eve (peer multiples) } */
  W.multiples = function (el, p, h) {
    const { L } = h;
    const id = nid();
    const f = [['eps', ['每股盈利', 'Earnings per share'], 3.2, '0.1'], ['bvps', ['每股帳面值', 'Book value per share'], 24, '1'], ['sps', ['每股收入', 'Sales per share'], 40, '1'], ['cfps', ['每股現金流', 'Cash flow per share'], 5, '0.1'],
      ['ebitda', ['EBITDA（百萬）', 'EBITDA (millions)'], 800, '10'], ['debt', ['債務（百萬）', 'Debt (millions)'], 1500, '50'], ['cash', ['現金（百萬）', 'Cash (millions)'], 300, '50'], ['sh', ['股數（百萬）', 'Shares (millions)'], 100, '1']];
    const m = [['pe', ['同業市盈率', 'Peer P/E'], 15, '0.5'], ['pb', ['同業市帳率', 'Peer P/B'], 2, '0.1'], ['ps', ['同業市銷率', 'Peer P/S'], 1.2, '0.1'], ['pcf', ['同業市現率', 'Peer P/CF'], 9, '0.5'], ['eve', ['同業 EV/EBITDA', 'Peer EV/EBITDA'], 8, '0.5']];
    el.innerHTML = head(L, p) +
      `<p class="wt">${L(['目標公司', 'Target company'])}</p><div class="wf">${f.map(([k, lab, def, st]) => inp(L, `${id}-${k}`, lab, d(p[k], def), st)).join('')}</div>
      <p class="wt">${L(['同業的倍數（中位數）', 'Peer multiples (median)'])}</p><div class="wf">${m.map(([k, lab, def, st]) => inp(L, `${id}-${k}`, lab, d(p[k], def), st, 'min="0"')).join('')}</div>
      <div data-o="1"></div><div class="wr" aria-live="polite"></div>
      <p class="note2">${L(['EV/EBITDA 得出的是企業價值：減去債務、加回現金後才是股權價值，再除以股數。', 'EV/EBITDA gives enterprise value: subtract debt and add back cash to reach equity value, then divide by shares.'])}</p>`;
    function calc() {
      const v = {}; [...f, ...m].forEach(([k]) => { v[k] = val(el, `${id}-${k}`); });
      const sh = Math.max(1e-9, v.sh), ev = v.ebitda * v.eve, eqv = ev - v.debt + v.cash;
      const rows = [[['市盈率 × 每股盈利', 'P/E × EPS'], v.pe * v.eps], [['市帳率 × 每股帳面值', 'P/B × book value per share'], v.pb * v.bvps], [['市銷率 × 每股收入', 'P/S × sales per share'], v.ps * v.sps], [['市現率 × 每股現金流', 'P/CF × cash flow per share'], v.pcf * v.cfps], [['EV/EBITDA → 每股股權價值', 'EV/EBITDA → equity per share'], eqv / sh]];
      el.querySelector('[data-o]').innerHTML = hb(L, rows.map(([lab, x]) => [lab, x, 's']), (x) => fmt(x, 2));
      const xs = rows.map((r) => r[1]).sort((a, b) => a - b), med = xs[2];
      el.querySelector('.wr').innerHTML =
        fig(L, ['隱含企業價值（百萬）', 'Implied enterprise value (millions)'], fmt(ev, 0)) +
        fig(L, ['隱含股權價值（百萬）', 'Implied equity value (millions)'], fmt(eqv, 0)) +
        fig(L, ['五個估計的範圍', 'Range of the five estimates'], `${fmt(xs[0], 2)} – ${fmt(xs[4], 2)}`) +
        fig(L, ['中位數', 'Median'], fmt(med, 2), 'pos');
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
  };

  /* dcfval: value per share from a five-year free cash flow to the firm forecast and a terminal value.
     params: { rev0, g (% revenue growth, years 1–5), m (% EBIT margin), t (% tax), ri (% of after-tax operating profit reinvested, years 1–5),
               wacc (%), gt (% growth after year 5), rt (% reinvested after year 5), debt, cash, sh } */
  W.dcfval = function (el, p, h) {
    const { L } = h;
    const id = nid();
    const f = [['rev0', ['上一年收入（百萬）', 'Last year’s revenue (millions)'], 2000, '50'], ['g', ['第 1–5 年收入增長 %', 'Revenue growth, years 1–5 %'], 8, '0.5'], ['m', ['EBIT 利潤率 %', 'EBIT margin %'], 15, '0.5'], ['t', ['稅率 %', 'Tax rate %'], 25, '1'],
      ['ri', ['再投資比率（佔稅後經營利潤 %）', 'Reinvestment (% of after-tax operating profit)'], 40, '5'], ['wacc', ['WACC %', 'WACC %'], 9, '0.25'], ['gt', ['第 5 年後的永續增長 %', 'Growth after year 5 %'], 2.5, '0.25'], ['rt', ['第 5 年後的再投資比率 %', 'Reinvestment after year 5 %'], 20, '5'],
      ['debt', ['債務（百萬）', 'Debt (millions)'], 600, '50'], ['cash', ['現金（百萬）', 'Cash (millions)'], 150, '50'], ['sh', ['股數（百萬）', 'Shares (millions)'], 100, '1']];
    el.innerHTML = head(L, p) +
      `<div class="wf">${f.map(([k, lab, def, st]) => inp(L, `${id}-${k}`, lab, d(p[k], def), st)).join('')}</div>
      <div class="tw wrap"><table>${ths(L, [['年', 'Year'], ['收入', 'Revenue'], ['FCFF', 'FCFF'], ['現值', 'Present value']])}<tbody data-t="1"></tbody></table></div>
      <p class="chain" data-tvf="1"></p>
      <div class="wr" aria-live="polite"></div>
      <p class="note2">${L(['FCFF = EBIT × (1 − 稅率) × (1 − 再投資比率)。終值 = 第 6 年的 FCFF ÷ (WACC − 永續增長率)。增長要靠再投資：新投資的回報率 ≈ 增長率 ÷ 再投資比率；這個回報率低於 WACC 時，增長反而會降低價值。', 'FCFF = EBIT × (1 − tax rate) × (1 − reinvestment rate). Terminal value = year-6 FCFF ÷ (WACC − perpetual growth). Growth needs reinvestment: the return on new investment ≈ growth ÷ reinvestment rate, and if that is below WACC, growth destroys value.'])}</p>`;
    function calc() {
      const v = {}; f.forEach(([k]) => { v[k] = val(el, `${id}-${k}`); });
      const g = v.g / 100, mg = v.m / 100, t = clamp(v.t, 0, 100) / 100, ri = clamp(v.ri, 0, 100) / 100, w = v.wacc / 100, gt = v.gt / 100, rt = clamp(v.rt, 0, 100) / 100, sh = Math.max(1e-9, v.sh);
      const out = el.querySelector('.wr');
      if (!(w > gt)) { el.querySelector('[data-t]').innerHTML = ''; el.querySelector('[data-tvf]').innerHTML = ''; out.innerHTML = fig(L, ['無法計算', 'Cannot compute'], L(['WACC 必須高於永續增長率', 'WACC must exceed the perpetual growth rate']), 'neg sm'); h.tag(el); return; }
      let R = v.rev0, pv = 0, last = 0; const rows = [];
      for (let y = 1; y <= 5; y++) {
        R *= 1 + g; const nop = R * mg * (1 - t), fc = nop * (1 - ri), pvy = fc / Math.pow(1 + w, y); pv += pvy; last = nop;
        rows.push(`<tr><td>${y}</td><td>${fmt(R, 0)}</td><td>${fmt(fc, 1)}</td><td>${fmt(pvy, 1)}</td></tr>`);
      }
      const f6 = last * (1 + gt) * (1 - rt), tv = f6 / (w - gt), pvtv = tv / Math.pow(1 + w, 5), ev = pv + pvtv, eq = ev - v.debt + v.cash;
      const roi = rt > 0 ? gt / rt : NaN;
      rows.push(`<tr><td>5<br><small>${L(['終值', 'Terminal value'])}</small></td><td></td><td>${fmt(tv, 0)}</td><td>${fmt(pvtv, 1)}</td></tr>`);
      el.querySelector('[data-t]').innerHTML = rows.join('');
      el.querySelector('[data-tvf]').innerHTML = `${L(['終值', 'Terminal value'])} = FCFF<sub>6</sub> ÷ (WACC − g) = ${fmt(f6, 1)} ÷ (${pc(w * 100, 2)} − ${pc(gt * 100, 2)}) = <b>${fmt(tv, 0)}</b>`;
      out.innerHTML =
        fig(L, ['企業價值（百萬）', 'Enterprise value (millions)'], fmt(ev, 0)) +
        fig(L, ['價值來自終值的比例', 'Share of value from the terminal value'], pc(ev ? pvtv / ev * 100 : 0)) +
        fig(L, ['股權價值（百萬）', 'Equity value (millions)'], fmt(eq, 0)) +
        fig(L, ['每股價值', 'Value per share'], fmt(eq / sh, 2), eq > 0 ? 'pos' : 'neg') +
        fig(L, ['終值隱含的新投資回報率', 'Return on new investment implied in the terminal value'], Number.isFinite(roi) ? pc(roi * 100) : '—', Number.isFinite(roi) && roi < w ? 'neg' : '');
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
  };

  /* mfac: expected return from a multifactor model: the risk-free rate plus each factor sensitivity times its premium.
     params: { rf (%), factors: [{ n:[zh,en], b (sensitivity), lam (% premium) }] } */
  W.mfac = function (el, p, h) {
    const { L, T } = h;
    const id = nid();
    const fs = p.factors || [{ n: ['市場', 'Market'], b: 1.1, lam: 5 }, { n: ['規模（小減大）', 'Size (small minus big)'], b: 0.4, lam: 2 }, { n: ['價值（高減低）', 'Value (high minus low)'], b: -0.2, lam: 3 }];
    el.innerHTML = head(L, p) +
      `<div class="wf">${inp(L, id + '-f', ['無風險利率 %', 'Risk-free rate %'], d(p.rf, 3), '0.25')}</div>
      <div class="tw"><table>${ths(L, [['因子', 'Factor'], ['敏感度 β（可改）', 'Sensitivity β (edit)'], ['因子溢價 %（可改）', 'Factor premium % (edit)'], ['貢獻', 'Contribution']])}<tbody>` +
      fs.map((x, i) => `<tr><td>${L(x.n)}</td><td><input id="${id}-b${i}" type="number" value="${x.b}" step="0.1" inputmode="decimal" aria-label="${T(['敏感度', 'Sensitivity'])} ${T(x.n)}"></td><td><input id="${id}-l${i}" type="number" value="${x.lam}" step="0.25" inputmode="decimal" aria-label="${T(['因子溢價', 'Factor premium'])} ${T(x.n)}"></td><td data-c="${i}"></td></tr>`).join('') +
      `</tbody></table></div><div class="wr" aria-live="polite"></div>`;
    function calc() {
      const rf = val(el, id + '-f');
      let er = rf;
      fs.forEach((x, i) => { const c = val(el, `${id}-b${i}`) * val(el, `${id}-l${i}`); er += c; const td = el.querySelector(`[data-c="${i}"]`); td.textContent = sgn(c, 2) + '%'; td.className = tone(c); });
      el.querySelector('.wr').innerHTML = fig(L, ['預期回報', 'Expected return'], pc(er, 2), tone(er)) + fig(L, ['超出無風險利率的部分', 'Above the risk-free rate'], sgn(er - rf, 2) + '%', tone(er - rf));
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
  };

  /* tret: price return against total return over several years, with dividends reinvested.
     params: { p0 (starting price), rows: [[year-end price, dividend paid in the year] …] } */
  W.tret = function (el, p, h) {
    const { L, T } = h;
    const id = nid();
    const rows = p.rows || [[52, 1.5], [49, 1.6], [55, 1.7], [60, 1.8], [58, 1.9]];
    el.innerHTML = head(L, p) +
      `<div class="wf">${inp(L, id + '-p', ['期初股價', 'Starting price'], d(p.p0, 50), '1', 'min="0.01"')}</div>
      <div class="tw"><table>${ths(L, [['年', 'Year'], ['年底股價（可改）', 'Year-end price (edit)'], ['年內股息（可改）', 'Dividend (edit)'], ['價格回報', 'Price return'], ['總回報', 'Total return']])}<tbody>` +
      rows.map((r, i) => `<tr><td>${i + 1}</td><td><input id="${id}-p${i}" type="number" value="${r[0]}" step="0.5" min="0" inputmode="decimal" aria-label="${T(['年底股價', 'Year-end price'])} ${i + 1}"></td><td><input id="${id}-d${i}" type="number" value="${r[1]}" step="0.1" min="0" inputmode="decimal" aria-label="${T(['股息', 'Dividend'])} ${i + 1}"></td><td data-pr="${i}"></td><td data-tr="${i}"></td></tr>`).join('') +
      `</tbody></table></div><div class="wr" aria-live="polite"></div><div class="chw"></div>` +
      legend(L, [['k1', ['總回報指數（股息再投資）', 'Total return index (dividends reinvested)']], ['k2', ['價格指數', 'Price index']]]) +
      `<p class="note2">${L(['價格回報 = (期末價 − 期初價) ÷ 期初價；總回報 = (期末價 − 期初價 + 股息) ÷ 期初價。這裏假設股息在年底收到並即時再投資。', 'Price return = (end price − start price) ÷ start price; total return = (end price − start price + dividend) ÷ start price. Dividends are assumed received at year end and reinvested at once.'])}</p>`;
    function calc() {
      let prev = Math.max(0.01, val(el, id + '-p'));
      let pi = 100, ti = 100; const pp = [[0, 100]], tp = [[0, 100]];
      rows.forEach((_, i) => {
        const P = Math.max(0, val(el, `${id}-p${i}`)), D = Math.max(0, val(el, `${id}-d${i}`));
        const pr = (P - prev) / prev, tr = (P - prev + D) / prev;
        pi *= 1 + pr; ti *= 1 + tr; pp.push([i + 1, pi]); tp.push([i + 1, ti]);
        const a = el.querySelector(`[data-pr="${i}"]`), b = el.querySelector(`[data-tr="${i}"]`);
        a.textContent = sgn(pr * 100, 1) + '%'; a.className = tone(pr); b.textContent = sgn(tr * 100, 1) + '%'; b.className = tone(tr);
        prev = Math.max(0.01, P);
      });
      const n = rows.length, ap = Math.pow(pi / 100, 1 / n) - 1, at = Math.pow(ti / 100, 1 / n) - 1;
      el.querySelector('.wr').innerHTML =
        fig(L, ['累計價格回報', 'Cumulative price return'], sgn(pi - 100, 1) + '%', tone(pi - 100)) +
        fig(L, ['累計總回報', 'Cumulative total return'], sgn(ti - 100, 1) + '%', tone(ti - 100)) +
        fig(L, ['年化總回報', 'Annualised total return'], sgn(at * 100, 2) + '%', tone(at)) +
        fig(L, ['年化價格回報', 'Annualised price return'], sgn(ap * 100, 2) + '%', tone(ap));
      const all = [...pp, ...tp].map((q) => q[1]), yy = nice(Math.min(...all) * 0.95, Math.max(...all) * 1.03, 4);
      el.querySelector('.chw').innerHTML = chart({ w: cw(el), x: [0, n], y: [yy.lo, yy.hi], xt: Array.from({ length: n + 1 }, (_, i) => i), yt: yy.t, lines: [{ pts: pp, c: 'l2' }, { pts: tp, c: 'l1' }], dots: tp.map(([x, y]) => ({ x, y, c: 'dt', r: 3.5 })) });
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
    onWidth(el, calc);
  };
})();
