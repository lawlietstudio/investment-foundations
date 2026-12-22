/*
  CFA Level I · Fixed Income calculators.
  Same conventions as widgets.js: each widget is a function (el, params, h) that draws into el;
  h holds the bilingual helpers L, B, T and tag. Number and chart helpers come from IF.wk.
*/
(function () {
  'use strict';
  const IF = (window.IF = window.IF || {});
  const W = (IF.widgets = IF.widgets || {});
  const { fmt, sgn, tone, val, inp, fig, head, nice, chart, cw, onWidth, legend, segBtns, segClick, kf } = IF.wk;

  let uid = 0;
  const nid = () => 'b' + (++uid);
  const d = (v, x) => (v == null ? x : v);
  const pc = (x, k = 2) => fmt(x, k) + '%';
  const clamp = (x, lo, hi) => Math.max(lo, Math.min(hi, x));
  const ths = (L, labs) => `<thead><tr>${labs.map((x) => `<th>${L(x)}</th>`).join('')}</tr></thead>`;
  /* price of a bond with n whole periods left: coupon c per period, face F, periodic yield r, optional redemption value R */
  const price = (F, c, r, n, R) => { let p = 0; for (let t = 1; t <= n; t++) p += c / Math.pow(1 + r, t); return p + (R == null ? F : R) / Math.pow(1 + r, n); };
  /* periodic yield that makes the price equal P (bisection) */
  function solveY(F, c, n, P, R) {
    let lo = -0.99, hi = 2;
    for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (price(F, c, m, n, R) > P) lo = m; else hi = m; }
    return (lo + hi) / 2;
  }

  /* accrued: the full (dirty) price, accrued interest and flat (clean) price of a bond between coupon dates.
     params: { face, cpn (% a year), freq, ytm (%), n (coupon periods left, counting the next one), t (days since the last coupon), tp (days in the period) } */
  W.accrued = function (el, p, h) {
    const { L } = h;
    const id = nid();
    el.innerHTML = head(L, p) +
      `<div class="wf">${inp(L, id + '-f', ['面值', 'Face value'], d(p.face, 100), '10', 'min="0"')}${inp(L, id + '-c', ['票面利率 %（每年）', 'Coupon rate % a year'], d(p.cpn, 5), '0.25', 'min="0"')}${inp(L, id + '-q', ['每年付息次數', 'Coupons a year'], d(p.freq, 2), '1', 'min="1" max="12"')}${inp(L, id + '-y', ['到期孳息率 %（每年）', 'Yield to maturity % a year'], d(p.ytm, 6), '0.05')}${inp(L, id + '-n', ['餘下的付息期數', 'Coupon periods left'], d(p.n, 8), '1', 'min="1" max="120"')}${inp(L, id + '-t', ['上次付息後的日數', 'Days since the last coupon'], d(p.t, 60), '1', 'min="0"')}${inp(L, id + '-p', ['本付息期的日數', 'Days in the coupon period'], d(p.tp, 182), '1', 'min="1"')}</div>
      <div class="wr" aria-live="polite"></div>
      <p class="note2">${L(['全價 = 上次付息日的現值 × (1 + r)<sup>t/T</sup>；應計利息 = 每期票息 × t/T；淨價 = 全價 − 應計利息。市場報價通常是淨價，買家實際支付全價。', 'Full price = present value at the last coupon date × (1 + r)<sup>t/T</sup>; accrued interest = coupon per period × t/T; flat price = full price − accrued interest. Markets usually quote the flat price; the buyer pays the full price.'])}</p>`;
    function calc() {
      const F = Math.max(0, val(el, id + '-f')), q = clamp(Math.round(val(el, id + '-q')), 1, 12), c = F * Math.max(0, val(el, id + '-c')) / 100 / q, r = val(el, id + '-y') / 100 / q;
      const n = clamp(Math.round(val(el, id + '-n')), 1, 120), T = Math.max(1, val(el, id + '-p')), t = clamp(val(el, id + '-t'), 0, T), fr = t / T;
      const pv0 = price(F, c, r, n), full = pv0 * Math.pow(1 + r, fr), ai = c * fr, flat = full - ai;
      el.querySelector('.wr').innerHTML =
        fig(L, ['上次付息日的現值', 'Value at the last coupon date'], fmt(pv0, 4)) +
        fig(L, ['全價（含息價）', 'Full (dirty) price'], fmt(full, 4)) +
        fig(L, ['應計利息', 'Accrued interest'], fmt(ai, 4)) +
        fig(L, ['淨價（報價）', 'Flat (clean) price'], fmt(flat, 4), 'pos');
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
  };

  /* matrix: estimating a yield for an untraded bond by interpolating between two comparable bonds, then pricing it.
     params: { m1, y1, m2, y2 (maturities in years and yields % of the comparables), m (target maturity), cpn (% annual coupon), face } */
  W.matrix = function (el, p, h) {
    const { L } = h;
    const id = nid();
    el.innerHTML = head(L, p) +
      `<div class="wf">${inp(L, id + '-a', ['可比債券甲的年期', 'Comparable A: years to maturity'], d(p.m1, 2), '0.5', 'min="0.5"')}${inp(L, id + '-b', ['可比債券甲的孳息率 %', 'Comparable A: yield %'], d(p.y1, 3), '0.05')}${inp(L, id + '-c', ['可比債券乙的年期', 'Comparable B: years to maturity'], d(p.m2, 5), '0.5', 'min="0.5"')}${inp(L, id + '-d', ['可比債券乙的孳息率 %', 'Comparable B: yield %'], d(p.y2, 4.2), '0.05')}${inp(L, id + '-m', ['目標債券的年期', 'Target bond: years to maturity'], d(p.m, 3), '1', 'min="1" max="30"')}${inp(L, id + '-k', ['目標債券的票面利率 %（每年付息）', 'Target bond: coupon % (annual)'], d(p.cpn, 3.5), '0.25', 'min="0"')}</div>
      <div class="wr" aria-live="polite"></div>
      <p class="note2">${L(['矩陣定價用於沒有交易或交易稀少的債券：以信貸質素相若的可比債券的孳息率，按年期作線性插值，再以插值得出的孳息率為目標債券定價。', 'Matrix pricing values bonds that rarely or never trade: interpolate linearly by maturity between the yields of comparable bonds of similar credit quality, then price the target bond at the interpolated yield.'])}</p>`;
    function calc() {
      const m1 = val(el, id + '-a'), y1 = val(el, id + '-b'), m2 = val(el, id + '-c'), y2 = val(el, id + '-d'), m = clamp(Math.round(val(el, id + '-m')), 1, 30), k = Math.max(0, val(el, id + '-k'));
      const y = m2 !== m1 ? y1 + (m - m1) / (m2 - m1) * (y2 - y1) : y1;
      const P = price(100, k, y / 100, m);
      el.querySelector('.wr').innerHTML =
        fig(L, ['插值得出的孳息率', 'Interpolated yield'], pc(y, 3)) +
        fig(L, ['目標債券的估計價格（面值 100）', 'Estimated price of the target (per 100)'], fmt(P, 3), P >= 100 ? 'pos' : 'neg');
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
  };

  /* ytw: yield to maturity, yield to each call date and yield to worst for a callable bond.
     params: { cpn (% annual coupon), n (years to maturity), price (per 100), calls: [[year, call price] …] } */
  W.ytw = function (el, p, h) {
    const { L, T } = h;
    const id = nid();
    const calls = p.calls || [[3, 102], [4, 101], [5, 100]];
    el.innerHTML = head(L, p) +
      `<div class="wf">${inp(L, id + '-c', ['票面利率 %（每年付息）', 'Coupon % (annual)'], d(p.cpn, 6), '0.25', 'min="0"')}${inp(L, id + '-n', ['距離到期年數', 'Years to maturity'], d(p.n, 6), '1', 'min="1" max="30"')}${inp(L, id + '-p', ['市價（面值 100）', 'Price (per 100)'], d(p.price, 104), '0.25', 'min="1"')}</div>
      <div class="tw wrap"><table>${ths(L, [['情況', 'Case'], ['贖回價（可改）', 'Redemption price (edit)'], ['孳息率', 'Yield']])}<tbody>` +
      calls.map((c, i) => `<tr><td>${L([`第 ${c[0]} 年贖回`, `Call, year ${c[0]}`])}</td><td><input id="${id}-k${i}" type="number" value="${c[1]}" step="0.5" inputmode="decimal" aria-label="${T(['贖回價', 'Call price'])} ${c[0]}"></td><td data-y="${i}"></td></tr>`).join('') +
      `<tr><td>${L(['持有至到期', 'Held to maturity'])}</td><td>100</td><td data-m="1"></td></tr></tbody></table></div>
      <div class="wr" aria-live="polite"></div>
      <p class="note2">${L(['最差孳息率是到期孳息率和所有贖回孳息率中最低的一個，即發行人以對投資者最不利的方式行使贖回權時的回報。', 'Yield to worst is the lowest of the yield to maturity and every yield to call: the return if the issuer exercises its call in the way least favourable to the investor.'])}</p>`;
    function calc() {
      const c = Math.max(0, val(el, id + '-c')), n = clamp(Math.round(val(el, id + '-n')), 1, 30), P = Math.max(1, val(el, id + '-p'));
      const ym = solveY(100, c, n, P) * 100; let worst = ym, wlab = ['到期', 'maturity'];
      calls.forEach((cl, i) => {
        const cell = el.querySelector(`[data-y="${i}"]`);
        if (cl[0] >= n) { cell.textContent = '—'; return; }
        const y = solveY(100, c, cl[0], P, val(el, `${id}-k${i}`)) * 100;
        cell.textContent = pc(y, 3);
        if (y < worst) { worst = y; wlab = [`第 ${cl[0]} 年贖回`, `call in year ${cl[0]}`]; }
      });
      el.querySelector('[data-m]').textContent = pc(ym, 3);
      el.querySelector('.wr').innerHTML =
        fig(L, ['到期孳息率', 'Yield to maturity'], pc(ym, 3)) +
        fig(L, ['最差孳息率', 'Yield to worst'], pc(worst, 3), 'neg') +
        fig(L, ['最差情況', 'Worst case'], L(wlab), 'sm');
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
  };

  /* yconv: one annual yield restated for different numbers of compounding periods a year.
     params: { y (% a year), m (compounding periods a year) } */
  W.yconv = function (el, p, h) {
    const { L } = h;
    const id = nid();
    el.innerHTML = head(L, p) +
      `<div class="wf">${inp(L, id + '-y', ['年利率 %', 'Annual rate %'], d(p.y, 6), '0.05')}${inp(L, id + '-m', ['每年複利次數', 'Compounding periods a year'], d(p.m, 2), '1', 'min="1" max="365"')}</div>
      <div class="tw"><table>${ths(L, [['每年複利次數', 'Periods a year'], ['等值的年利率', 'Equivalent annual rate']])}<tbody data-t="1"></tbody></table></div>
      <div class="wr" aria-live="polite"></div>
      <p class="note2">${L(['等值的利率令一年後的終值相同：(1 + APRₘ ÷ m)<sup>m</sup> = (1 + APRₙ ÷ n)<sup>n</sup>。複利次數越多，所需的年利率越低。', 'Equivalent rates give the same value after a year: (1 + APRₘ ÷ m)<sup>m</sup> = (1 + APRₙ ÷ n)<sup>n</sup>. The more often interest compounds, the lower the annual rate needed.'])}</p>`;
    function calc() {
      const y = val(el, id + '-y') / 100, m = clamp(Math.round(val(el, id + '-m')), 1, 365), ear = Math.pow(1 + y / m, m) - 1;
      el.querySelector('[data-t]').innerHTML = [1, 2, 4, 12, 365].map((k) => `<tr><td>${k}${k === m ? ' ✓' : ''}</td><td>${pc((Math.pow(1 + ear, 1 / k) - 1) * k * 100, 3)}</td></tr>`).join('');
      el.querySelector('.wr').innerHTML = fig(L, ['實際年利率（每年複利一次）', 'Effective annual rate (annual compounding)'], pc(ear * 100, 3));
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
  };

  /* gspread: a corporate bond's G-spread over the interpolated government curve and I-spread over swap rates.
     params: { ytm (%), mat (years), g1m, g1, g2m, g2 (government maturities and yields %), swap (% swap rate at the bond's maturity) } */
  W.gspread = function (el, p, h) {
    const { L } = h;
    const id = nid();
    el.innerHTML = head(L, p) +
      `<div class="wf">${inp(L, id + '-b', ['公司債券的到期孳息率 %', 'Corporate bond yield to maturity %'], d(p.ytm, 5.1), '0.05')}${inp(L, id + '-t', ['公司債券的年期', 'Corporate bond maturity (years)'], d(p.mat, 4), '0.5', 'min="0.5"')}${inp(L, id + '-a', ['政府債券甲的年期', 'Government bond A: years'], d(p.g1m, 3), '0.5', 'min="0.5"')}${inp(L, id + '-c', ['政府債券甲的孳息率 %', 'Government bond A: yield %'], d(p.g1, 3.6), '0.05')}${inp(L, id + '-d', ['政府債券乙的年期', 'Government bond B: years'], d(p.g2m, 5), '0.5', 'min="0.5"')}${inp(L, id + '-e', ['政府債券乙的孳息率 %', 'Government bond B: yield %'], d(p.g2, 4.0), '0.05')}${inp(L, id + '-s', ['相同年期的掉期利率 %', 'Swap rate at the same maturity %'], d(p.swap, 4.2), '0.05')}</div>
      <div class="wr" aria-live="polite"></div>
      <p class="note2">${L(['G 息差 = 公司債券孳息率 − 按年期插值的政府債券孳息率；I 息差 = 公司債券孳息率 − 相同年期的掉期利率。', 'G-spread = corporate yield − government yield interpolated to the same maturity; I-spread = corporate yield − the swap rate at the same maturity.'])}</p>`;
    function calc() {
      const b = val(el, id + '-b'), t = val(el, id + '-t'), a = val(el, id + '-a'), ga = val(el, id + '-c'), dm = val(el, id + '-d'), gd = val(el, id + '-e'), sw = val(el, id + '-s');
      const gi = dm !== a ? ga + (t - a) / (dm - a) * (gd - ga) : ga;
      el.querySelector('.wr').innerHTML =
        fig(L, ['插值得出的政府債券孳息率', 'Interpolated government yield'], pc(gi, 3)) +
        fig(L, ['G 息差', 'G-spread'], fmt((b - gi) * 100, 1) + ' bp', tone(b - gi)) +
        fig(L, ['I 息差', 'I-spread'], fmt((b - sw) * 100, 1) + ' bp', tone(b - sw));
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
  };

  /* repo: a repurchase agreement: cash lent against collateral after a haircut, the interest, and how far the collateral can fall before the haircut is used up.
     params: { mv (collateral market value), hc (% haircut), rate (% repo rate, 360-day year), days } */
  W.repo = function (el, p, h) {
    const { L } = h;
    const id = nid();
    el.innerHTML = head(L, p) +
      `<div class="wf">${inp(L, id + '-v', ['抵押品市值', 'Collateral market value'], d(p.mv, 10000000), '100000', 'min="0"')}${inp(L, id + '-h', ['扣減率 %', 'Haircut %'], d(p.hc, 2), '0.5', 'min="0" max="90"')}${inp(L, id + '-r', ['回購利率 %（按 360 日）', 'Repo rate % (360-day year)'], d(p.rate, 4), '0.05', 'min="0"')}${inp(L, id + '-n', ['日數', 'Days'], d(p.days, 30), '1', 'min="1" max="365"')}</div>
      <div class="wr" aria-live="polite"></div>
      <p class="note2">${L(['借款 = 抵押品市值 × (1 − 扣減率)；回購價 = 借款 × (1 + 回購利率 × 日數 ÷ 360)。扣減率保護借出現金的一方：抵押品價值下跌不超過扣減率，借款仍有十足抵押。', 'Cash lent = collateral value × (1 − haircut); repurchase price = cash lent × (1 + repo rate × days ÷ 360). The haircut protects the cash lender: as long as the collateral falls by less than the haircut, the loan stays fully covered.'])}</p>`;
    function calc() {
      const v = Math.max(0, val(el, id + '-v')), hc = clamp(val(el, id + '-h'), 0, 90) / 100, r = Math.max(0, val(el, id + '-r')) / 100, n = clamp(Math.round(val(el, id + '-n')), 1, 365);
      const cash = v * (1 - hc), it = cash * r * n / 360;
      el.querySelector('.wr').innerHTML =
        fig(L, ['借入的現金', 'Cash borrowed'], fmt(cash, 0)) +
        fig(L, ['回購利息', 'Repo interest'], fmt(it, 0)) +
        fig(L, ['回購價', 'Repurchase price'], fmt(cash + it, 0)) +
        fig(L, ['抵押品可下跌多少仍有十足抵押', 'Collateral fall still fully covered'], pc(hc * 100, 1));
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
  };

  /* frn: the price of a floating-rate note from its quoted margin and the discount margin investors require.
     params: { mrr (% market reference rate), qm (bp quoted margin), dm (bp discount margin), years, freq, face } */
  W.frn = function (el, p, h) {
    const { L } = h;
    const id = nid();
    el.innerHTML = head(L, p) +
      `<div class="wf">${inp(L, id + '-r', ['市場參考利率 %', 'Market reference rate %'], d(p.mrr, 4), '0.05')}${inp(L, id + '-q', ['報價息差（基點）', 'Quoted margin (bp)'], d(p.qm, 80), '5')}${inp(L, id + '-d', ['折現息差（基點）', 'Discount margin (bp)'], d(p.dm, 100), '5')}${inp(L, id + '-n', ['年期', 'Years to maturity'], d(p.years, 3), '1', 'min="1" max="30"')}${inp(L, id + '-f', ['每年付息次數', 'Payments a year'], d(p.freq, 4), '1', 'min="1" max="12"')}</div>
      <div class="wr" aria-live="polite"></div>
      <p class="note2">${L(['簡化假設參考利率在整段年期不變。每期票息 = (參考利率 + 報價息差) ÷ 每年付息次數；以 (參考利率 + 折現息差) ÷ 每年付息次數折現。折現息差高於報價息差時以折讓交易，低於時以溢價交易，相等時以面值交易。', 'Assumes the reference rate stays flat. Coupon per period = (reference rate + quoted margin) ÷ payments a year; discount at (reference rate + discount margin) ÷ payments a year. A discount margin above the quoted margin means a discount, below it a premium, equal means par.'])}</p>`;
    function calc() {
      const r = val(el, id + '-r') / 100, q = val(el, id + '-q') / 1e4, dm = val(el, id + '-d') / 1e4, f = clamp(Math.round(val(el, id + '-f')), 1, 12), n = clamp(Math.round(val(el, id + '-n')), 1, 30) * f;
      const P = price(100, (r + q) / f * 100, (r + dm) / f, n);
      el.querySelector('.wr').innerHTML =
        fig(L, ['每期票息（面值 100）', 'Coupon per period (per 100)'], fmt((r + q) / f * 100, 4)) +
        fig(L, ['價格（面值 100）', 'Price (per 100)'], fmt(P, 4), P > 100.00005 ? 'pos' : P < 99.99995 ? 'neg' : '') +
        fig(L, ['價格狀況', 'Trades at'], L(Math.abs(P - 100) < 0.00005 ? ['面值', 'par'] : P > 100 ? ['溢價', 'a premium'] : ['折讓', 'a discount']), 'sm');
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
  };

  /* mmy: money market yields: a discount-rate instrument's price, add-on rate and bond-equivalent yield.
     params: { face, days, dr (% discount rate, 360-day year) } */
  W.mmy = function (el, p, h) {
    const { L } = h;
    const id = nid();
    el.innerHTML = head(L, p) +
      `<div class="wf">${inp(L, id + '-f', ['面值', 'Face value'], d(p.face, 100), '10', 'min="0"')}${inp(L, id + '-n', ['距離到期日數', 'Days to maturity'], d(p.days, 90), '1', 'min="1" max="364"')}${inp(L, id + '-d', ['貼現率 %（按 360 日）', 'Discount rate % (360-day year)'], d(p.dr, 4), '0.05', 'min="0"')}</div>
      <div class="wr" aria-live="polite"></div>
      <p class="note2">${L(['價格 = 面值 × (1 − 日數 ÷ 360 × 貼現率)。附加利率 = (面值 − 價格) ÷ 價格 × 360 ÷ 日數；債券等值孳息率改以 365 日計。貼現率以面值為基礎，所以低估了投資者的實際回報。', 'Price = face × (1 − days ÷ 360 × discount rate). Add-on rate = (face − price) ÷ price × 360 ÷ days; the bond-equivalent yield uses 365 days. A discount rate is based on face value, so it understates the investor’s actual return.'])}</p>`;
    function calc() {
      const F = Math.max(0, val(el, id + '-f')), n = clamp(Math.round(val(el, id + '-n')), 1, 364), dr = Math.max(0, val(el, id + '-d')) / 100;
      const P = F * (1 - n / 360 * dr), g = P > 0 ? (F - P) / P : NaN;
      el.querySelector('.wr').innerHTML =
        fig(L, ['價格', 'Price'], fmt(P, 4)) +
        fig(L, ['附加利率（360 日）', 'Add-on rate (360 days)'], pc(g * 360 / n * 100, 3)) +
        fig(L, ['債券等值孳息率（365 日）', 'Bond-equivalent yield (365 days)'], pc(g * 365 / n * 100, 3)) +
        fig(L, ['實際年利率', 'Effective annual rate'], pc((Math.pow(1 + g, 365 / n) - 1) * 100, 3));
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
  };

  /* curve: spot rates to discount factors, par rates and one-year forward rates, and a bond priced off the spot curve.
     params: { spots: [% for years 1..n], cpn (% annual coupon of the bond to price) } */
  W.curve = function (el, p, h) {
    const { L, T } = h;
    const id = nid();
    const sp = p.spots || [3.0, 3.4, 3.7, 3.9, 4.0];
    el.innerHTML = head(L, p) +
      `<div class="wf">${inp(L, id + '-c', ['要定價的債券：票面利率 %（每年付息，年期 = 最後一個即期利率）', 'Bond to price: coupon % (annual; maturity = last spot rate)'], d(p.cpn, 5), '0.25', 'min="0"')}</div>
      <div class="tw"><table>${ths(L, [['年', 'Year'], ['即期利率 %（可改）', 'Spot rate % (edit)'], ['折現因子', 'Discount factor'], ['平價利率', 'Par rate'], ['一年遠期利率', 'One-year forward']])}<tbody>` +
      sp.map((s, i) => `<tr><td>${i + 1}</td><td><input id="${id}-s${i}" type="number" value="${s}" step="0.05" inputmode="decimal" aria-label="${T(['即期利率', 'Spot rate'])} ${i + 1}"></td><td data-df="${i}"></td><td data-par="${i}"></td><td data-fw="${i}"></td></tr>`).join('') +
      `</tbody></table></div><div class="wr" aria-live="polite"></div><div class="chw"></div>` +
      legend(L, [['k2', ['即期曲線', 'Spot curve']], ['k1', ['平價曲線', 'Par curve']], ['k4', ['一年遠期曲線', 'One-year forward curve']]]) +
      `<p class="note2">${L(['折現因子 = 1 ÷ (1 + 即期利率)<sup>t</sup>；平價利率令債券剛好以面值定價；第 t 年的一年遠期利率 = (1 + S<sub>t</sub>)<sup>t</sup> ÷ (1 + S<sub>t−1</sub>)<sup>t−1</sup> − 1，即由第 t − 1 年開始、為期一年的利率。', 'Discount factor = 1 ÷ (1 + spot rate)<sup>t</sup>; the par rate prices a bond exactly at par; the one-year forward for year t = (1 + S<sub>t</sub>)<sup>t</sup> ÷ (1 + S<sub>t−1</sub>)<sup>t−1</sup> − 1, the one-year rate starting at the end of year t − 1.'])}</p>`;
    function calc() {
      const s = sp.map((_, i) => val(el, `${id}-s${i}`) / 100), n = s.length;
      const df = s.map((x, i) => Math.pow(1 + x, -(i + 1)));
      let cum = 0; const par = [], fw = [];
      df.forEach((x, i) => {
        cum += x; par.push((1 - x) / cum);
        fw.push(i === 0 ? s[0] : Math.pow(1 + s[i], i + 1) / Math.pow(1 + s[i - 1], i) - 1);
        el.querySelector(`[data-df="${i}"]`).textContent = fmt(x, 4);
        el.querySelector(`[data-par="${i}"]`).textContent = pc(par[i] * 100, 3);
        el.querySelector(`[data-fw="${i}"]`).textContent = pc(fw[i] * 100, 3);
      });
      const c = Math.max(0, val(el, id + '-c')), P = df.reduce((a, x, i) => a + c * x + (i === n - 1 ? 100 * x : 0), 0);
      const ytm = solveY(100, c, n, P) * 100;
      el.querySelector('.wr').innerHTML =
        fig(L, ['以即期利率計算的債券價格', 'Bond price from spot rates'], fmt(P, 4)) +
        fig(L, ['這個價格隱含的到期孳息率', 'Yield to maturity implied by that price'], pc(ytm, 3));
      const all = [...s, ...par, ...fw].map((x) => x * 100), yy = nice(Math.min(...all) - 0.2, Math.max(...all) + 0.2, 4);
      const pts = (a) => a.map((x, i) => [i + 1, x * 100]);
      el.querySelector('.chw').innerHTML = chart({ w: cw(el), x: [0.8, n + 0.2], y: [yy.lo, yy.hi], xt: Array.from({ length: n }, (_, i) => i + 1), yt: yy.t, yf: (v) => fmt(v, 1) + '%',
        lines: [{ pts: pts(fw), c: 'l4' }, { pts: pts(par), c: 'l1' }, { pts: pts(s), c: 'l2' }], dots: pts(s).map(([x, y]) => ({ x, y, c: 'd2', r: 3.5 })) });
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
    onWidth(el, calc);
  };

  /* bond risk measures: Macaulay and modified duration, money duration, PVBP and convexity for whole periods */
  function risk(F, c, r, n, f) {
    let P = 0, tw = 0, cv = 0;
    for (let t = 1; t <= n; t++) {
      const cf = c + (t === n ? F : 0), pv = cf / Math.pow(1 + r, t);
      P += pv; tw += t * pv; cv += t * (t + 1) * cf / Math.pow(1 + r, t + 2);
    }
    const mac = tw / P / f, mod = mac / (1 + r), cvx = cv / P / (f * f);
    return { P, mac, mod, cvx };
  }

  /* durcvx: duration and convexity of a fixed-rate bond, and how well they predict the price change for a yield move.
     params: { face, cpn (% a year), freq, n (years), ytm (%), dy (bp yield change) } */
  W.durcvx = function (el, p, h) {
    const { L } = h;
    const id = nid();
    el.innerHTML = head(L, p) +
      `<div class="wf">${inp(L, id + '-c', ['票面利率 %（每年）', 'Coupon % a year'], d(p.cpn, 5), '0.25', 'min="0"')}${inp(L, id + '-q', ['每年付息次數', 'Coupons a year'], d(p.freq, 1), '1', 'min="1" max="12"')}${inp(L, id + '-n', ['年期', 'Years to maturity'], d(p.n, 10), '1', 'min="1" max="40"')}${inp(L, id + '-y', ['到期孳息率 %', 'Yield to maturity %'], d(p.ytm, 5), '0.05', 'min="0"')}</div>
      <label for="${id}-d" class="rg"><span>${L(['孳息率變動', 'Change in yield'])} = <b data-v></b></span><input id="${id}-d" type="range" min="-300" max="300" step="25" value="${d(p.dy, 100)}"></label>
      <div class="wr" aria-live="polite"></div><div class="chw"></div>` +
      legend(L, [['k2', ['實際價格', 'Actual price']], ['k4', ['只用存續期估計', 'Duration only']], ['k1', ['存續期加凸性估計', 'Duration plus convexity']]]) +
      `<p class="note2">${L(['修正存續期 = Macaulay 存續期 ÷ (1 + 每期孳息率)；價格變動 % ≈ −修正存續期 × Δy + ½ × 凸性 × (Δy)²。孳息率變動越大，只用存續期的誤差越大。', 'Modified duration = Macaulay duration ÷ (1 + periodic yield); % price change ≈ −modified duration × Δy + ½ × convexity × (Δy)². The bigger the yield move, the bigger the error from duration alone.'])}</p>`;
    function calc() {
      const c = Math.max(0, val(el, id + '-c')), f = clamp(Math.round(val(el, id + '-q')), 1, 12), n = clamp(Math.round(val(el, id + '-n')), 1, 40) * f, y = Math.max(0, val(el, id + '-y')) / 100, dy = val(el, id + '-d') / 1e4;
      el.querySelector('[data-v]').textContent = sgn(dy * 1e4, 0) + ' bp';
      const cp = 100 * c / 100 / f, R = risk(100, cp, y / f, n, f), P1 = price(100, cp, (y + dy) / f, n);
      const est = -R.mod * dy, est2 = est + 0.5 * R.cvx * dy * dy, act = P1 / R.P - 1;
      const pvbp = (price(100, cp, (y - 1e-4) / f, n) - price(100, cp, (y + 1e-4) / f, n)) / 2;
      el.querySelector('.wr').innerHTML =
        fig(L, ['價格', 'Price'], fmt(R.P, 3)) +
        fig(L, ['Macaulay 存續期（年）', 'Macaulay duration (years)'], fmt(R.mac, 3)) +
        fig(L, ['修正存續期', 'Modified duration'], fmt(R.mod, 3)) +
        fig(L, ['金額存續期（面值 100）', 'Money duration (per 100)'], fmt(R.mod * R.P, 2)) +
        fig(L, ['基點價值 PVBP（面值 100）', 'PVBP (per 100)'], fmt(pvbp, 4)) +
        fig(L, ['凸性', 'Convexity'], fmt(R.cvx, 2)) +
        fig(L, ['只用存續期估計', 'Duration-only estimate'], sgn(est * 100, 3) + '%', tone(est)) +
        fig(L, ['加入凸性後的估計', 'With convexity'], sgn(est2 * 100, 3) + '%', tone(est2)) +
        fig(L, ['實際價格變動', 'Actual price change'], sgn(act * 100, 3) + '%', tone(act));
      const ys = Array.from({ length: 61 }, (_, i) => -0.03 + i * 0.001), xs = ys.map((u) => (y + u) * 100);
      const act3 = ys.map((u) => price(100, cp, Math.max(-0.99, (y + u) / f), n)), dur3 = ys.map((u) => R.P * (1 - R.mod * u)), cvx3 = ys.map((u) => R.P * (1 - R.mod * u + 0.5 * R.cvx * u * u));
      const all = [...act3, ...dur3, ...cvx3], yy = nice(Math.min(...all), Math.max(...all), 4);
      el.querySelector('.chw').innerHTML = chart({ w: cw(el), x: [xs[0], xs[60]], y: [yy.lo, yy.hi], xt: nice(xs[0], xs[60], 5).t, yt: yy.t, xf: (v) => fmt(v, 1) + '%', yf: (v) => fmt(v, 0),
        lines: [{ pts: xs.map((x, i) => [x, dur3[i]]), c: 'l4' }, { pts: xs.map((x, i) => [x, cvx3[i]]), c: 'l1' }, { pts: xs.map((x, i) => [x, act3[i]]), c: 'l2' }], vx: [{ x: (y + dy) * 100 }], dots: [{ x: (y + dy) * 100, y: P1, c: 'd2' }] });
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
    onWidth(el, calc);
  };

  /* horizon: the annualised return over a holding period when yields move right after purchase,
     with coupons reinvested at the new yield; it is roughly the original yield when the horizon equals Macaulay duration.
     params: { cpn (% annual coupon), n (years), ytm (%), shift (bp), hz (holding period, years) } */
  W.horizon = function (el, p, h) {
    const { L } = h;
    const id = nid();
    el.innerHTML = head(L, p) +
      `<div class="wf">${inp(L, id + '-c', ['票面利率 %（每年付息）', 'Coupon % (annual)'], d(p.cpn, 5), '0.25', 'min="0"')}${inp(L, id + '-n', ['年期', 'Years to maturity'], d(p.n, 10), '1', 'min="2" max="30"')}${inp(L, id + '-y', ['買入時的到期孳息率 %', 'Yield to maturity at purchase %'], d(p.ytm, 5), '0.05', 'min="0"')}${inp(L, id + '-s', ['買入後孳息率即時變動（基點）', 'Immediate change in yield after purchase (bp)'], d(p.shift, 100), '25')}${inp(L, id + '-h', ['持有年期', 'Holding period (years)'], d(p.hz, 8), '1', 'min="1"')}</div>
      <div class="wr" aria-live="polite"></div><div class="chw"></div>` +
      legend(L, [['k1', ['孳息率上升', 'Yields up']], ['k2', ['孳息率下降', 'Yields down']], ['k4', ['買入時的孳息率', 'Yield at purchase']]]) +
      `<p class="note2">${L(['期末價值 = 票息以新孳息率再投資的終值 + 持有期末出售債券的價格。孳息率上升時，出售價格下跌（價格風險），但票息再投資的收益增加（再投資風險）；持有期接近 Macaulay 存續期時，兩者大致抵銷。', 'Horizon value = coupons reinvested at the new yield plus the sale price at the horizon. When yields rise, the sale price falls (price risk) but reinvested coupons earn more (reinvestment risk); near the Macaulay duration the two roughly offset.'])}</p>`;
    function hret(c, n, y0, y1, H) {
      const P0 = price(100, c, y0, n); let fv = 0;
      for (let t = 1; t <= H; t++) fv += c * Math.pow(1 + y1, H - t);
      const sale = H >= n ? 100 : price(100, c, y1, n - H);
      return Math.pow((fv + sale) / P0, 1 / H) - 1;
    }
    function calc() {
      const c = Math.max(0, val(el, id + '-c')), n = clamp(Math.round(val(el, id + '-n')), 2, 30), y0 = Math.max(0, val(el, id + '-y')) / 100, sh = val(el, id + '-s') / 1e4, H = clamp(Math.round(val(el, id + '-h')), 1, n);
      const R = risk(100, c, y0, n, 1), y1 = Math.max(0, y0 + sh), r = hret(c, n, y0, y1, H);
      el.querySelector('.wr').innerHTML =
        fig(L, ['Macaulay 存續期（年）', 'Macaulay duration (years)'], fmt(R.mac, 2)) +
        fig(L, ['持有期的年化回報', 'Annualised horizon return'], pc(r * 100, 3), tone(r - y0)) +
        fig(L, ['與買入時孳息率的差距', 'Gap from the purchase yield'], sgn((r - y0) * 1e4, 1) + ' bp', tone(r - y0));
      const up = [], dn = [];
      for (let k = 1; k <= n; k++) { up.push([k, hret(c, n, y0, y0 + Math.abs(sh), k) * 100]); dn.push([k, hret(c, n, y0, Math.max(0, y0 - Math.abs(sh)), k) * 100]); }
      const all = [...up, ...dn].map((q) => q[1]).concat([y0 * 100]), yy = nice(Math.min(...all), Math.max(...all), 4);
      el.querySelector('.chw').innerHTML = chart({ w: cw(el), x: [1, n], y: [yy.lo, yy.hi], xt: nice(1, n, 5).t.filter((v) => v >= 1 && v <= n), yt: yy.t, yf: (v) => fmt(v, 1) + '%',
        hy: [{ y: y0 * 100, c: 'vx' }], vx: [{ x: R.mac, c: 'vx3' }], lines: [{ pts: up, c: 'l1' }, { pts: dn, c: 'l2' }], dots: [{ x: H, y: r * 100, c: 'd2' }] });
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
    onWidth(el, calc);
  };

  /* portdur: portfolio duration and convexity as market-value-weighted averages, and the estimated change for a parallel yield shift.
     params: { bonds: [{ n:[zh,en], mv, dur, cvx }], dy (bp) } */
  W.portdur = function (el, p, h) {
    const { L, T } = h;
    const id = nid();
    const bs = p.bonds || [{ n: ['兩年期政府債券', '2-year government bond'], mv: 400, dur: 1.9, cvx: 4.6 }, { n: ['七年期公司債券', '7-year corporate bond'], mv: 350, dur: 6.1, cvx: 45 }, { n: ['二十年期政府債券', '20-year government bond'], mv: 250, dur: 14.2, cvx: 260 }];
    el.innerHTML = head(L, p) +
      `<div class="tw"><table>${ths(L, [['債券', 'Bond'], ['市值', 'Market value'], ['修正存續期', 'Modified duration'], ['凸性', 'Convexity'], ['權重', 'Weight']])}<tbody>` +
      bs.map((b, i) => `<tr><td>${L(b.n)}</td><td><input id="${id}-m${i}" type="number" value="${b.mv}" step="10" min="0" inputmode="decimal" aria-label="${T(['市值', 'Market value'])} ${T(b.n)}"></td><td><input id="${id}-d${i}" type="number" value="${b.dur}" step="0.1" inputmode="decimal" aria-label="${T(['存續期', 'Duration'])} ${T(b.n)}"></td><td><input id="${id}-c${i}" type="number" value="${b.cvx}" step="1" inputmode="decimal" aria-label="${T(['凸性', 'Convexity'])} ${T(b.n)}"></td><td data-w="${i}"></td></tr>`).join('') +
      `</tbody></table></div>
      <div class="wf">${inp(L, id + '-y', ['所有孳息率平行變動（基點）', 'Parallel shift in all yields (bp)'], d(p.dy, 100), '25')}</div>
      <div class="wr" aria-live="polite"></div>
      <p class="note2">${L(['組合存續期 = Σ 權重 × 各債券的存續期，這個做法假設所有孳息率平行變動；如果曲線的形狀改變，例如短期和長期利率變動不同，估計就會出錯。', 'Portfolio duration = Σ weight × each bond’s duration, which assumes all yields move in parallel; if the curve changes shape, with short and long rates moving differently, the estimate will be off.'])}</p>`;
    function calc() {
      const mv = bs.map((_, i) => Math.max(0, val(el, `${id}-m${i}`))), tot = mv.reduce((a, b) => a + b, 0) || 1;
      let D = 0, C = 0;
      bs.forEach((_, i) => { const w = mv[i] / tot; D += w * val(el, `${id}-d${i}`); C += w * val(el, `${id}-c${i}`); el.querySelector(`[data-w="${i}"]`).textContent = pc(w * 100, 1); });
      const dy = val(el, id + '-y') / 1e4, ch = -D * dy + 0.5 * C * dy * dy;
      el.querySelector('.wr').innerHTML =
        fig(L, ['組合的修正存續期', 'Portfolio modified duration'], fmt(D, 2)) +
        fig(L, ['組合的凸性', 'Portfolio convexity'], fmt(C, 1)) +
        fig(L, ['估計的價值變動', 'Estimated change in value'], sgn(ch * 100, 2) + '%', tone(ch)) +
        fig(L, ['估計的金額變動', 'Estimated change in money'], sgn(ch * tot, 1), tone(ch));
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
  };

  /* effdur: effective duration and convexity from prices after the benchmark curve shifts down and up.
     params: { pv0, pvm (price after the curve falls), pvp (price after it rises), dc (bp shift used), dy (bp shift to estimate) } */
  W.effdur = function (el, p, h) {
    const { L } = h;
    const id = nid();
    el.innerHTML = head(L, p) +
      `<div class="wf">${inp(L, id + '-0', ['現價', 'Current price'], d(p.pv0, 101.5), '0.05')}${inp(L, id + '-m', ['曲線下移後的價格', 'Price after the curve shifts down'], d(p.pvm, 103.36), '0.05')}${inp(L, id + '-p', ['曲線上移後的價格', 'Price after the curve shifts up'], d(p.pvp, 99.61), '0.05')}${inp(L, id + '-c', ['所用的曲線變動（基點）', 'Curve shift used (bp)'], d(p.dc, 25), '5', 'min="1"')}${inp(L, id + '-y', ['要估計的曲線變動（基點）', 'Shift to estimate (bp)'], d(p.dy, 100), '25')}</div>
      <div class="wr" aria-live="polite"></div>
      <p class="note2">${L(['有效存續期 = (PV₋ − PV₊) ÷ (2 × Δ曲線 × PV₀)；有效凸性 = (PV₋ + PV₊ − 2 × PV₀) ÷ ((Δ曲線)² × PV₀)。價格由定價模型按基準曲線的變動計算，已考慮內含期權會否被行使，所以適用於可贖回債券和按揭抵押證券。', 'Effective duration = (PV₋ − PV₊) ÷ (2 × Δcurve × PV₀); effective convexity = (PV₋ + PV₊ − 2 × PV₀) ÷ ((Δcurve)² × PV₀). The prices come from a pricing model shifting the benchmark curve and allowing for whether embedded options are exercised, so the measures suit callable bonds and mortgage-backed securities.'])}</p>`;
    function calc() {
      const p0 = Math.max(1e-9, val(el, id + '-0')), pm = val(el, id + '-m'), pp = val(el, id + '-p'), dc = Math.max(1, val(el, id + '-c')) / 1e4, dy = val(el, id + '-y') / 1e4;
      const D = (pm - pp) / (2 * dc * p0), C = (pm + pp - 2 * p0) / (dc * dc * p0), est = -D * dy + 0.5 * C * dy * dy;
      el.querySelector('.wr').innerHTML =
        fig(L, ['有效存續期', 'Effective duration'], fmt(D, 3)) +
        fig(L, ['有效凸性', 'Effective convexity'], fmt(C, 1), C < 0 ? 'neg' : '') +
        fig(L, ['估計的價格變動', 'Estimated price change'], sgn(est * 100, 3) + '%', tone(est));
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
  };

  /* eloss: expected loss from the probability of default and the loss given default, and the yield spread that would just cover it.
     params: { pd (% a year), rr (% recovery rate), exp (exposure) } */
  W.eloss = function (el, p, h) {
    const { L } = h;
    const id = nid();
    el.innerHTML = head(L, p) +
      `<div class="wf">${inp(L, id + '-p', ['每年違約機率 %', 'Probability of default % a year'], d(p.pd, 2), '0.1', 'min="0" max="100"')}${inp(L, id + '-r', ['回收率 %', 'Recovery rate %'], d(p.rr, 40), '5', 'min="0" max="100"')}${inp(L, id + '-e', ['風險承擔金額', 'Exposure'], d(p.exp, 1000000), '10000', 'min="0"')}</div>
      <div class="wr" aria-live="polite"></div>
      <p class="note2">${L(['違約損失率 = 1 − 回收率；違約損失 = 風險承擔金額 × 違約損失率；預期損失 = 違約機率 × 違約損失。只補償預期損失所需的孳息差約等於違約機率 × 違約損失率；實際的息差通常更高，因為還包括流動性和風險溢價。', 'Loss severity = 1 − recovery rate; loss given default = exposure × loss severity; expected loss = probability of default × loss given default. The spread that just covers expected loss is about PD × loss severity; actual spreads are usually wider because they include liquidity and risk premiums.'])}</p>`;
    function calc() {
      const pd = clamp(val(el, id + '-p'), 0, 100) / 100, rr = clamp(val(el, id + '-r'), 0, 100) / 100, ex = Math.max(0, val(el, id + '-e'));
      const lgd = ex * (1 - rr), el2 = pd * lgd;
      el.querySelector('.wr').innerHTML =
        fig(L, ['違約損失率', 'Loss severity'], pc((1 - rr) * 100, 1)) +
        fig(L, ['違約損失', 'Loss given default'], fmt(lgd, 0)) +
        fig(L, ['每年預期損失', 'Expected loss a year'], fmt(el2, 0), el2 > 0 ? 'neg' : '') +
        fig(L, ['只補償預期損失的息差', 'Spread that just covers expected loss'], fmt(pd * (1 - rr) * 1e4, 1) + ' bp');
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
  };

  /* tranche: how losses on a securitised pool are absorbed from the most junior tranche up.
     params: { pool, tranches: [{ n:[zh,en], size }] from senior to junior, loss (% of the pool) } */
  W.tranche = function (el, p, h) {
    const { L } = h;
    const id = nid();
    const tr = p.tranches || [{ n: ['優先級', 'Senior'], size: 800 }, { n: ['中間級', 'Mezzanine'], size: 150 }, { n: ['權益級', 'Equity'], size: 50 }];
    const pool = tr.reduce((a, t) => a + t.size, 0);
    el.innerHTML = head(L, p) +
      `<label for="${id}-l" class="rg"><span>${L(['資產池的損失（佔資產池 %）', 'Pool losses (% of the pool)'])} = <b data-v></b></span><input id="${id}-l" type="range" min="0" max="40" step="0.5" value="${d(p.loss, 8)}"></label>
      <p class="wt">${L(['各檔次餘下的本金', 'Principal left in each tranche'])}</p><div class="hbs" data-o="1"></div>
      <div class="tw wrap"><table>${ths(L, [['檔次', 'Tranche'], ['規模', 'Size'], ['次級支持', 'Subordination'], ['承受的損失', 'Loss absorbed']])}<tbody data-t="1"></tbody></table></div>
      <p class="note2">${L(['損失由最低級的檔次開始承擔，直至該檔次完全損失，才輪到上一級。每個檔次之下的檔次規模，就是它的次級支持（subordination），是一種內部的信用增強。', 'Losses hit the most junior tranche first, moving up only once it is wiped out. The size of the tranches below each one is its subordination, a form of internal credit enhancement.'])}</p>`;
    function calc() {
      const lp = clamp(val(el, id + '-l'), 0, 100), loss = pool * lp / 100;
      el.querySelector('[data-v]').textContent = pc(lp, 1);
      let left = loss; const res = tr.map(() => 0);
      for (let i = tr.length - 1; i >= 0; i--) { const x = Math.min(left, tr[i].size); res[i] = x; left -= x; }
      let below = pool;
      el.querySelector('[data-t]').innerHTML = tr.map((t, i) => { below -= t.size; return `<tr><td>${L(t.n)}</td><td>${fmt(t.size, 0)}</td><td>${pc(below / pool * 100, 1)}</td><td class="${res[i] > 0 ? 'neg' : ''}">${fmt(res[i], 1)}</td></tr>`; }).join('');
      el.querySelector('[data-o]').innerHTML = tr.map((t, i) => `<div class="hb"><span class="k">${L(t.n)}</span><span class="t"><i style="left:0;width:${(100 - res[i] / t.size * 100).toFixed(2)}%"></i><i class="n" style="left:${(100 - res[i] / t.size * 100).toFixed(2)}%;width:${(res[i] / t.size * 100).toFixed(2)}%"></i></span><b>${pc(100 - res[i] / t.size * 100, 0)}</b></div>`).join('');
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
  };

  /* prepay: a pool of level-payment mortgages with prepayments at a constant prepayment rate: the balance over time and the weighted average life.
     params: { rate (% mortgage rate), years, cpr (% a year) } */
  W.prepay = function (el, p, h) {
    const { L } = h;
    const id = nid();
    el.innerHTML = head(L, p) +
      `<div class="wf">${inp(L, id + '-r', ['按揭利率 %', 'Mortgage rate %'], d(p.rate, 6), '0.25', 'min="0"')}${inp(L, id + '-n', ['原定年期', 'Original term (years)'], d(p.years, 25), '1', 'min="1" max="40"')}${inp(L, id + '-c', ['每年提早還款率 CPR %', 'Conditional prepayment rate (CPR) %'], d(p.cpr, 8), '1', 'min="0" max="60"')}</div>
      <div class="wr" aria-live="polite"></div><div class="chw"></div>` +
      legend(L, [['k2', ['沒有提早還款', 'No prepayments']], ['k1', ['按所選 CPR 提早還款', 'At the chosen CPR']]]) +
      `<p class="note2">${L(['每月提早還款率 SMM = 1 − (1 − CPR)<sup>1/12</sup>，每月按餘額（扣除預定本金後）的 SMM 提早還款。加權平均年期（WAL）= Σ 每期收回的本金 × 時間 ÷ 本金總額。提早還款越快，WAL 越短。', 'Single monthly mortality SMM = 1 − (1 − CPR)<sup>1/12</sup>, applied each month to the balance after scheduled principal. Weighted average life (WAL) = Σ principal received × time ÷ total principal. Faster prepayment shortens WAL.'])}</p>`;
    function run(r, N, cpr) {
      const smm = 1 - Math.pow(1 - cpr, 1 / 12), i = r / 12; let bal = 100, wal = 0; const pts = [[0, 100]];
      for (let m = 1; m <= N && bal > 1e-9; m++) {
        const left = N - m + 1, pay = i ? bal * i / (1 - Math.pow(1 + i, -left)) : bal / left;
        const sched = Math.min(bal, pay - bal * i), pre = (bal - sched) * smm, prin = sched + pre;
        bal -= prin; wal += prin * m / 12;
        if (m % 12 === 0) pts.push([m / 12, Math.max(0, bal)]);
      }
      return { wal: wal / 100, pts, smm };
    }
    function calc() {
      const r = Math.max(0, val(el, id + '-r')) / 100, N = clamp(Math.round(val(el, id + '-n')), 1, 40) * 12, cpr = clamp(val(el, id + '-c'), 0, 99) / 100;
      const a = run(r, N, 0), b = run(r, N, cpr);
      el.querySelector('.wr').innerHTML =
        fig(L, ['每月提早還款率 SMM', 'Single monthly mortality (SMM)'], pc(b.smm * 100, 3)) +
        fig(L, ['沒有提早還款的 WAL（年）', 'WAL with no prepayments (years)'], fmt(a.wal, 2)) +
        fig(L, ['按所選 CPR 的 WAL（年）', 'WAL at the chosen CPR (years)'], fmt(b.wal, 2), b.wal < a.wal ? 'neg' : '');
      el.querySelector('.chw').innerHTML = chart({ w: cw(el), x: [0, N / 12], y: [0, 100], xt: nice(0, N / 12, 5).t, yt: [0, 25, 50, 75, 100], yf: (v) => fmt(v, 0) + '%',
        lines: [{ pts: a.pts, c: 'l2' }, { pts: b.pts, c: 'l1' }] });
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
    onWidth(el, calc);
  };

  /* cratio: ratios credit analysts use for profitability, coverage and leverage.
     params: { rev, ebitda, ebit, int, ffo (funds from operations), capex, div, debt, cash, eq } */
  W.cratio = function (el, p, h) {
    const { L } = h;
    const id = nid();
    const f = [['rev', ['收入', 'Revenue'], 4000], ['ebitda', ['EBITDA', 'EBITDA'], 900], ['ebit', ['EBIT', 'EBIT'], 600], ['int', ['利息開支', 'Interest expense'], 120], ['ffo', ['經營所得資金 FFO', 'Funds from operations (FFO)'], 650],
      ['capex', ['資本開支', 'Capital expenditure'], 350], ['div', ['股息', 'Dividends'], 100], ['debt', ['總債務', 'Total debt'], 2400], ['cash', ['現金', 'Cash'], 300], ['eq', ['股東權益', 'Shareholders’ equity'], 2600]];
    el.innerHTML = head(L, p) +
      `<div class="wf">${f.map(([k, lab, def]) => inp(L, `${id}-${k}`, lab, d(p[k], def), '10')).join('')}</div>
      <div class="rgrid" data-o="1"></div>
      <p class="note2">${L(['FFO 是淨利潤加折舊、攤銷和其他非現金項目，即未計營運資金變動的經營現金流。評級機構會對每個比率設定不同評級的參考範圍。', 'FFO is net income plus depreciation, amortisation and other non-cash items: operating cash flow before working capital changes. Rating agencies set reference ranges for each ratio by rating.'])}</p>`;
    function calc() {
      const v = {}; f.forEach(([k]) => { v[k] = val(el, `${id}-${k}`); });
      const q = (a, b) => (b ? a / b : NaN), x = (z) => fmt(z, 2) + '×', pp = (z) => pc(z * 100, 1);
      const g = [
        [['盈利能力', 'Profitability'], [[['EBITDA 利潤率', 'EBITDA margin'], pp(q(v.ebitda, v.rev))], [['EBIT 利潤率', 'EBIT margin'], pp(q(v.ebit, v.rev))]]],
        [['覆蓋能力', 'Coverage'], [[['EBITDA ÷ 利息', 'EBITDA ÷ interest'], x(q(v.ebitda, v.int))], [['EBIT ÷ 利息', 'EBIT ÷ interest'], x(q(v.ebit, v.int))]]],
        [['槓桿', 'Leverage'], [[['債務 ÷ EBITDA', 'Debt ÷ EBITDA'], x(q(v.debt, v.ebitda))], [['淨債務 ÷ EBITDA', 'Net debt ÷ EBITDA'], x(q(v.debt - v.cash, v.ebitda))], [['FFO ÷ 債務', 'FFO ÷ debt'], pp(q(v.ffo, v.debt))], [['保留現金流 ÷ 債務', 'Retained cash flow ÷ debt'], pp(q(v.ffo - v.div, v.debt))], [['自由現金流（扣除股息）÷ 債務', 'FCF after dividends ÷ debt'], pp(q(v.ffo - v.capex - v.div, v.debt))], [['債務 ÷ (債務 + 權益)', 'Debt ÷ (debt + equity)'], pp(q(v.debt, v.debt + v.eq))]]]
      ];
      el.querySelector('[data-o]').innerHTML = g.map(([t, rs]) => `<div class="rcard"><p class="wt">${L(t)}</p><table><tbody>${rs.map(([lab, z]) => `<tr><td>${L(lab)}</td><td>${z}</td></tr>`).join('')}</tbody></table></div>`).join('');
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
  };
})();
