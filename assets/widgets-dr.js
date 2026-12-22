/*
  CFA Level I · Derivatives calculators.
  Same conventions as widgets.js: each widget is a function (el, params, h) that draws into el;
  h holds the bilingual helpers L, B, T and tag. Number and chart helpers come from IF.wk.
*/
(function () {
  'use strict';
  const IF = (window.IF = window.IF || {});
  const W = (IF.widgets = IF.widgets || {});
  const { fmt, sgn, tone, val, inp, fig, head, nice, chart, cw, onWidth, legend, ncdf } = IF.wk;

  let uid = 0;
  const nid = () => 'd' + (++uid);
  const d = (v, x) => (v == null ? x : v);
  const pc = (x, k = 2) => fmt(x, k) + '%';
  const clamp = (x, lo, hi) => Math.max(lo, Math.min(hi, x));
  const ths = (L, labs) => `<thead><tr>${labs.map((x) => `<th>${L(x)}</th>`).join('')}</tr></thead>`;

  /* carry: the no-arbitrage forward price with income and storage costs, and the arbitrage if a quoted price differs.
     params: { s0, r (% a year), t (years), inc (PV of income), cost (PV of costs), fq (quoted forward price) } */
  W.carry = function (el, p, h) {
    const { L } = h;
    const id = nid();
    el.innerHTML = head(L, p) +
      `<div class="wf">${inp(L, id + '-s', ['現貨價格 S<sub>0</sub>', 'Spot price S<sub>0</sub>'], d(p.s0, 100), '1', 'min="0"')}${inp(L, id + '-r', ['無風險利率 %（每年）', 'Risk-free rate % a year'], d(p.r, 4), '0.25')}${inp(L, id + '-t', ['到期時間（年）', 'Time to expiry (years)'], d(p.t, 1), '0.25', 'min="0" max="10"')}${inp(L, id + '-i', ['持有期收入的現值', 'PV of income while held'], d(p.inc, 2), '0.1', 'min="0"')}${inp(L, id + '-c', ['持有成本（例如倉存）的現值', 'PV of carrying costs (e.g. storage)'], d(p.cost, 0), '0.1', 'min="0"')}${inp(L, id + '-q', ['市場報出的遠期價格', 'Quoted forward price'], d(p.fq, 103), '0.1', 'min="0"')}</div>
      <div class="wr" aria-live="polite"></div>
      <p class="note2" data-x></p>`;
    function calc() {
      const s = Math.max(0, val(el, id + '-s')), r = val(el, id + '-r') / 100, t = clamp(val(el, id + '-t'), 0, 10), inc = Math.max(0, val(el, id + '-i')), c = Math.max(0, val(el, id + '-c')), fq = Math.max(0, val(el, id + '-q'));
      const g = Math.pow(1 + r, t), f0 = (s - inc + c) * g, gap = fq - f0;
      el.querySelector('.wr').innerHTML =
        fig(L, ['無套利遠期價格 F<sub>0</sub>', 'No-arbitrage forward price F<sub>0</sub>'], fmt(f0, 2)) +
        fig(L, ['融資成本（到期值）', 'Financing cost (at expiry)'], fmt(s * (g - 1), 2)) +
        fig(L, ['收入（到期值）', 'Income (at expiry)'], fmt(inc * g, 2)) +
        fig(L, ['報價減無套利價格', 'Quote minus no-arbitrage price'], sgn(gap, 2));
      const msg = Math.abs(gap) < 0.005
        ? ['報價等於無套利價格，沒有套利機會。', 'The quote equals the no-arbitrage price: no arbitrage.']
        : gap > 0
          ? [`遠期報價偏高：借錢買入資產並沽出遠期（cash-and-carry），到期每單位無風險利潤 ${fmt(gap, 2)}。`, `The forward is too dear: borrow, buy the asset and sell the forward (cash-and-carry) for a riskless ${fmt(gap, 2)} per unit at expiry.`]
          : [`遠期報價偏低：沽空資產、把所得借出並買入遠期（reverse cash-and-carry），到期每單位無風險利潤 ${fmt(-gap, 2)}。`, `The forward is too cheap: short the asset, lend the proceeds and buy the forward (reverse cash-and-carry) for a riskless ${fmt(-gap, 2)} per unit at expiry.`];
      el.querySelector('[data-x]').innerHTML = L(['F<sub>0</sub> = (S<sub>0</sub> − 收入現值 + 成本現值) × (1 + r)<sup>T</sup>。', 'F<sub>0</sub> = (S<sub>0</sub> − PV of income + PV of costs) × (1 + r)<sup>T</sup>. ']) + ' ' + L(msg);
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
  };

  /* fwdval: the value of a forward contract during its life and at expiry, for the long and the short.
     params: { f0 (contract price), st (spot today), r (%), rem (years left) } */
  W.fwdval = function (el, p, h) {
    const { L } = h;
    const id = nid();
    el.innerHTML = head(L, p) +
      `<div class="wf">${inp(L, id + '-f', ['合約的遠期價格 F<sub>0</sub>', 'Contract forward price F<sub>0</sub>'], d(p.f0, 105), '0.5', 'min="0"')}${inp(L, id + '-s', ['今天的現貨價格 S<sub>t</sub>', 'Spot price today S<sub>t</sub>'], d(p.st, 108), '0.5', 'min="0"')}${inp(L, id + '-r', ['無風險利率 %（每年）', 'Risk-free rate % a year'], d(p.r, 4), '0.25')}${inp(L, id + '-m', ['距離到期（年）', 'Years left to expiry'], d(p.rem, 0.5), '0.25', 'min="0" max="10"')}</div>
      <div class="wr" aria-live="polite"></div><div class="chw"></div>` +
      legend(L, [['k1', ['好倉的價值', 'Value to the long']], ['k4', ['到期時的價值', 'Value at expiry']]]) +
      `<p class="note2">${L(['期內好倉的價值 V<sub>t</sub> = S<sub>t</sub> − F<sub>0</sub> ÷ (1 + r)<sup>T−t</sup>（標的資產沒有收入或成本）；淡倉的價值是它的負數。到期時 V<sub>T</sub> = S<sub>T</sub> − F<sub>0</sub>。開始時遠期價格令合約價值等於零。', 'During its life the long is worth V<sub>t</sub> = S<sub>t</sub> − F<sub>0</sub> ÷ (1 + r)<sup>T−t</sup> (for an asset with no income or costs); the short is worth the negative. At expiry V<sub>T</sub> = S<sub>T</sub> − F<sub>0</sub>. At initiation the forward price makes the contract worth zero.'])}</p>`;
    function calc() {
      const f = Math.max(0, val(el, id + '-f')), s = Math.max(0, val(el, id + '-s')), r = val(el, id + '-r') / 100, m = clamp(val(el, id + '-m'), 0, 10);
      const pvf = f / Math.pow(1 + r, m), v = s - pvf;
      el.querySelector('.wr').innerHTML =
        fig(L, ['遠期價格的現值', 'PV of the forward price'], fmt(pvf, 2)) +
        fig(L, ['好倉的價值', 'Value to the long'], sgn(v, 2), tone(v)) +
        fig(L, ['淡倉的價值', 'Value to the short'], sgn(-v, 2), tone(-v));
      const lo = f * 0.75, hi = f * 1.25, xs = Array.from({ length: 41 }, (_, i) => lo + (hi - lo) * i / 40);
      const yy = nice(lo - f, hi - pvf, 4);
      el.querySelector('.chw').innerHTML = chart({ w: cw(el), x: [lo, hi], y: [yy.lo, yy.hi], xt: nice(lo, hi, 5).t, yt: yy.t, zero: true, xf: (z) => fmt(z, 0), yf: (z) => fmt(z, 0),
        lines: [{ pts: xs.map((x) => [x, x - f]), c: 'l4' }, { pts: xs.map((x) => [x, x - pvf]), c: 'l1' }], dots: [{ x: clamp(s, lo, hi), y: clamp(s, lo, hi) - pvf }] });
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
    onWidth(el, calc);
  };

  /* fra: the implied rate on a forward rate agreement and its settlement, using months on a 30/360 basis.
     params: { a, b (months to the start and end of the FRA period), ra, rb (% spot rates for a and b months), n (notional), mrr (% rate set at the start of the period) } */
  W.fra = function (el, p, h) {
    const { L } = h;
    const id = nid();
    el.innerHTML = head(L, p) +
      `<div class="wf">${inp(L, id + '-a', ['開始（月）', 'Starts in (months)'], d(p.a, 3), '1', 'min="1" max="24"')}${inp(L, id + '-b', ['結束（月）', 'Ends in (months)'], d(p.b, 9), '1', 'min="2" max="36"')}${inp(L, id + '-x', ['開始月數的即期利率 %', 'Spot rate % to the start'], d(p.ra, 4.0), '0.05')}${inp(L, id + '-y', ['結束月數的即期利率 %', 'Spot rate % to the end'], d(p.rb, 4.4), '0.05')}${inp(L, id + '-n', ['名義本金', 'Notional'], d(p.n, 10000000), '100000', 'min="0"')}${inp(L, id + '-m', ['開始時定出的參考利率 %', 'Reference rate % set at the start'], d(p.mrr, 5), '0.05')}</div>
      <div class="wr" aria-live="polite"></div>
      <p class="note2">${L(['利率按單利、每月 30 日、每年 360 日計。FRA 利率 = [(1 + r<sub>B</sub> × B ÷ 12) ÷ (1 + r<sub>A</sub> × A ÷ 12) − 1] × 12 ÷ (B − A)。好倉（支付固定的 FRA 利率、收取參考利率）在期初收到：名義本金 × (參考利率 − FRA 利率) × 期間 ÷ (1 + 參考利率 × 期間)。', 'Simple interest on 30-day months and a 360-day year. FRA rate = [(1 + r<sub>B</sub> × B ÷ 12) ÷ (1 + r<sub>A</sub> × A ÷ 12) − 1] × 12 ÷ (B − A). The long, paying the fixed FRA rate and receiving the reference rate, receives at the start of the period: notional × (reference rate − FRA rate) × period ÷ (1 + reference rate × period).'])}</p>`;
    function calc() {
      const a = clamp(Math.round(val(el, id + '-a')), 1, 24), b = Math.max(a + 1, clamp(Math.round(val(el, id + '-b')), 2, 36)), ra = val(el, id + '-x') / 100, rb = val(el, id + '-y') / 100, n = Math.max(0, val(el, id + '-n')), m = val(el, id + '-m') / 100;
      const per = (b - a) / 12, fr = ((1 + rb * b / 12) / (1 + ra * a / 12) - 1) / per, pay = n * (m - fr) * per / (1 + m * per);
      el.querySelector('.wr').innerHTML =
        fig(L, [`${a}×${b} FRA 利率`, `${a}×${b} FRA rate`], pc(fr * 100, 3)) +
        fig(L, ['好倉在期初收到', 'Long receives at the start'], sgn(pay, 0), tone(pay)) +
        fig(L, ['淡倉在期初收到', 'Short receives at the start'], sgn(-pay, 0), tone(-pay));
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
  };

  /* swap: a fixed-for-floating swap priced off annual spot rates as a series of forwards, and its value after the curve shifts.
     params: { spots: [% for years 1..n], n (notional), shift (bp, parallel move right after initiation) } */
  W.swap = function (el, p, h) {
    const { L } = h;
    const id = nid();
    const sp0 = p.spots || [3.0, 3.4, 3.7, 3.9, 4.0];
    el.innerHTML = head(L, p) +
      `<div class="wf">${sp0.map((v, i) => inp(L, `${id}-s${i}`, [`${i + 1} 年即期利率 %`, `${i + 1}-year spot rate %`], v, '0.05')).join('')}${inp(L, id + '-n', ['名義本金', 'Notional'], d(p.n, 10000000), '100000', 'min="0"')}</div>
      <label for="${id}-d" class="rg"><span>${L(['開始後曲線平行移動', 'Curve shift after initiation'])} = <b data-v></b></span><input id="${id}-d" type="range" min="-200" max="200" step="10" value="${d(p.shift, 50)}"></label>
      <div class="wr" aria-live="polite"></div>
      <div class="tw"><table>${ths(L, [['年', 'Year'], ['一年期遠期利率', 'One-year forward'], ['遠期 − 掉期利率', 'Forward − swap rate'], ['支付固定方該年的現值', 'PV to fixed payer']])}<tbody data-t></tbody></table></div>
      <p class="note2">${L(['掉期利率 = (1 − DF<sub>N</sub>) ÷ ΣDF，令所有「遠期」的現值加起來等於零：開始時掉期的價值是零，但每一期的價值不是零。曲線移動後，支付固定方的價值 = (新掉期利率 − 原掉期利率) × 新的 ΣDF × 名義本金。', 'Swap rate = (1 − DF<sub>N</sub>) ÷ ΣDF, which makes the present values of all the "forwards" add to zero: the swap is worth zero at initiation, though each period is not. After the curve moves, value to the fixed payer = (new swap rate − original swap rate) × new ΣDF × notional.'])}</p>`;
    function calc() {
      const sp = sp0.map((_, i) => val(el, `${id}-s${i}`) / 100), n = Math.max(0, val(el, id + '-n')), sh = val(el, id + '-d') / 1e4, N = sp.length;
      el.querySelector('[data-v]').textContent = sgn(sh * 1e4, 0) + ' bp';
      const dfs = (z) => z.map((s, i) => 1 / Math.pow(1 + s, i + 1));
      const df = dfs(sp), sum = df.reduce((a, b) => a + b, 0), S = (1 - df[N - 1]) / sum;
      const fw = df.map((x, i) => (i ? df[i - 1] : 1) / x - 1);
      const df2 = dfs(sp.map((s) => s + sh)), sum2 = df2.reduce((a, b) => a + b, 0), S2 = (1 - df2[N - 1]) / sum2, v = (S2 - S) * sum2 * n;
      el.querySelector('[data-t]').innerHTML = fw.map((f, i) => `<tr><td>${i + 1}</td><td>${pc(f * 100, 3)}</td><td>${sgn((f - S) * 100, 3)}%</td><td class="${tone((f - S) * df[i])}">${sgn((f - S) * df[i] * n, 0)}</td></tr>`).join('') +
        `<tr><td>${L(['合計', 'Total'])}</td><td></td><td></td><td>${sgn(fw.reduce((a, f, i) => a + (f - S) * df[i] * n, 0) + 0, 0)}</td></tr>`;
      el.querySelector('.wr').innerHTML =
        fig(L, ['掉期利率（開始時）', 'Swap rate at initiation'], pc(S * 100, 3)) +
        fig(L, ['曲線移動後的掉期利率', 'Swap rate after the shift'], pc(S2 * 100, 3)) +
        fig(L, ['支付固定方的價值', 'Value to the fixed payer'], sgn(v, 0), tone(v)) +
        fig(L, ['收取固定方的價值', 'Value to the fixed receiver'], sgn(-v, 0), tone(-v));
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
  };

  /* Black–Scholes–Merton value of European options with a continuous dividend yield (for illustration only) */
  function bsm(s, k, t, r, v, q) {
    if (t <= 0 || v <= 0) return { c: Math.max(0, s - k), p: Math.max(0, k - s) };
    const rc = Math.log(1 + r), qc = Math.log(1 + q), d1 = (Math.log(s / k) + (rc - qc + v * v / 2) * t) / (v * Math.sqrt(t)), d2 = d1 - v * Math.sqrt(t);
    return { c: s * Math.exp(-qc * t) * ncdf(d1) - k * Math.exp(-rc * t) * ncdf(d2), p: k * Math.exp(-rc * t) * ncdf(-d2) - s * Math.exp(-qc * t) * ncdf(-d1) };
  }

  /* optval: how the underlying price, exercise price, time, rate, volatility and income move European option values.
     params: { s, k, t (years), r (% a year), vol (%), q (% income yield) } */
  W.optval = function (el, p, h) {
    const { L } = h;
    const id = nid();
    el.innerHTML = head(L, p) +
      `<div class="wf">${inp(L, id + '-s', ['標的資產價格', 'Underlying price'], d(p.s, 100), '1', 'min="1"')}${inp(L, id + '-k', ['行使價', 'Exercise price'], d(p.k, 100), '1', 'min="1"')}${inp(L, id + '-t', ['到期時間（年）', 'Time to expiry (years)'], d(p.t, 1), '0.25', 'min="0" max="10"')}${inp(L, id + '-r', ['無風險利率 %', 'Risk-free rate %'], d(p.r, 4), '0.25', 'min="0"')}${inp(L, id + '-v', ['波動率 %', 'Volatility %'], d(p.vol, 25), '1', 'min="1" max="150"')}${inp(L, id + '-q', ['標的資產的收入率 %', 'Income yield of the underlying %'], d(p.q, 0), '0.25', 'min="0"')}</div>
      <div class="wr" aria-live="polite"></div><div class="chw"></div>` +
      legend(L, [['k2', ['認購期權價值', 'Call value']], ['k1', ['認沽期權價值', 'Put value']], ['k4', ['行使價值', 'Exercise value']]]) +
      `<p class="note2">${L(['歐式期權價值以 Black–Scholes–Merton 模型計算，只用來示範各因素的影響；Level I 不要求計算這個模型。期權價值 = 行使價值 + 時間價值。', 'European values come from the Black–Scholes–Merton model, used here only to show how each factor matters; Level I does not require the model. Option value = exercise value + time value.'])}</p>`;
    const mny = (x) => (Math.abs(x) < 1e-9 ? ['平價', 'at the money'] : x > 0 ? ['價內', 'in the money'] : ['價外', 'out of the money']);
    function calc() {
      const s = Math.max(1, val(el, id + '-s')), k = Math.max(1, val(el, id + '-k')), t = clamp(val(el, id + '-t'), 0, 10), r = Math.max(0, val(el, id + '-r')) / 100, v = clamp(val(el, id + '-v'), 1, 150) / 100, q = Math.max(0, val(el, id + '-q')) / 100;
      const o = bsm(s, k, t, r, v, q), ec = Math.max(0, s - k), ep = Math.max(0, k - s);
      el.querySelector('.wr').innerHTML =
        fig(L, ['認購期權價值', 'Call value'], fmt(o.c, 2)) +
        fig(L, ['認購：行使價值 ／ 時間價值', 'Call: exercise / time value'], `${fmt(ec, 2)} ／ ${fmt(o.c - ec, 2)}`) +
        fig(L, ['認購期權', 'The call is'], L(mny(s - k))) +
        fig(L, ['認沽期權價值', 'Put value'], fmt(o.p, 2)) +
        fig(L, ['認沽：行使價值 ／ 時間價值', 'Put: exercise / time value'], `${fmt(ep, 2)} ／ ${fmt(o.p - ep, 2)}`, tone(o.p - ep < -0.005 ? -1 : 0)) +
        fig(L, ['認沽期權', 'The put is'], L(mny(k - s)));
      const lo = k * 0.5, hi = k * 1.5, xs = Array.from({ length: 51 }, (_, i) => lo + (hi - lo) * i / 50), vs = xs.map((x) => bsm(x, k, t, r, v, q));
      const top = Math.max(...vs.map((z) => Math.max(z.c, z.p)), k * 0.5), yy = nice(0, top, 4);
      el.querySelector('.chw').innerHTML = chart({ w: cw(el), x: [lo, hi], y: [0, yy.hi], xt: nice(lo, hi, 5).t, yt: yy.t, xf: (z) => fmt(z, 0), yf: (z) => fmt(z, 0),
        lines: [{ pts: xs.map((x) => [x, Math.max(0, x - k)]), c: 'l4' }, { pts: xs.map((x) => [x, Math.max(0, k - x)]), c: 'l4' }, { pts: xs.map((x, i) => [x, vs[i].c]), c: 'l2' }, { pts: xs.map((x, i) => [x, vs[i].p]), c: 'l1' }],
        vx: [{ x: clamp(s, lo, hi) }] });
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
    onWidth(el, calc);
  };

  /* pcp: put–call parity for European options, the prices it implies and the arbitrage if quotes break it.
     params: { s, k, r (% a year), t (years), c (call price), p (put price) } */
  W.pcp = function (el, p, h) {
    const { L } = h;
    const id = nid();
    el.innerHTML = head(L, p) +
      `<div class="wf">${inp(L, id + '-s', ['股價 S<sub>0</sub>', 'Share price S<sub>0</sub>'], d(p.s, 52), '0.5', 'min="0"')}${inp(L, id + '-k', ['行使價 X', 'Exercise price X'], d(p.k, 50), '0.5', 'min="0"')}${inp(L, id + '-r', ['無風險利率 %（每年）', 'Risk-free rate % a year'], d(p.r, 5), '0.25')}${inp(L, id + '-t', ['到期時間（年）', 'Time to expiry (years)'], d(p.t, 0.5), '0.25', 'min="0" max="10"')}${inp(L, id + '-c', ['認購期權報價 c<sub>0</sub>', 'Call price c<sub>0</sub>'], d(p.c, 6.2), '0.05', 'min="0"')}${inp(L, id + '-p', ['認沽期權報價 p<sub>0</sub>', 'Put price p<sub>0</sub>'], d(p.p, 3.4), '0.05', 'min="0"')}</div>
      <div class="wr" aria-live="polite"></div>
      <p class="note2" data-x></p>`;
    function calc() {
      const s = Math.max(0, val(el, id + '-s')), k = Math.max(0, val(el, id + '-k')), r = val(el, id + '-r') / 100, t = clamp(val(el, id + '-t'), 0, 10), c = Math.max(0, val(el, id + '-c')), pu = Math.max(0, val(el, id + '-p'));
      const pvk = k / Math.pow(1 + r, t), fc = c + pvk, pp = s + pu, gap = pp - fc, f0 = s * Math.pow(1 + r, t);
      el.querySelector('.wr').innerHTML =
        fig(L, ['行使價的現值 PV(X)', 'PV of the exercise price'], fmt(pvk, 3)) +
        fig(L, ['信託認購 c<sub>0</sub> + PV(X)', 'Fiduciary call c<sub>0</sub> + PV(X)'], fmt(fc, 3)) +
        fig(L, ['保護性認沽 S<sub>0</sub> + p<sub>0</sub>', 'Protective put S<sub>0</sub> + p<sub>0</sub>'], fmt(pp, 3)) +
        fig(L, ['平價下的認沽價格', 'Put price implied by parity'], fmt(fc - s, 3)) +
        fig(L, ['平價下的認購價格', 'Call price implied by parity'], fmt(pp - pvk, 3)) +
        fig(L, ['遠期價格 F<sub>0</sub> = S<sub>0</sub>(1 + r)<sup>T</sup>', 'Forward price F<sub>0</sub> = S<sub>0</sub>(1 + r)<sup>T</sup>'], fmt(f0, 3));
      const msg = Math.abs(gap) < 0.0005
        ? ['兩邊相等，認沽認購平價成立，沒有套利機會。', 'Both sides are equal: parity holds and there is no arbitrage.']
        : gap > 0
          ? [`保護性認沽比信託認購貴 ${fmt(gap, 3)}：沽空股票、沽出認沽期權，再買入認購期權和借出 PV(X)，今天鎖定 ${fmt(gap, 3)} 的無風險利潤。`, `The protective put costs ${fmt(gap, 3)} more than the fiduciary call: short the share and sell the put, then buy the call and lend PV(X), locking in ${fmt(gap, 3)} of riskless profit today.`]
          : [`信託認購比保護性認沽貴 ${fmt(-gap, 3)}：沽出認購期權並借入 PV(X)，再買入股票和認沽期權，今天鎖定 ${fmt(-gap, 3)} 的無風險利潤。`, `The fiduciary call costs ${fmt(-gap, 3)} more than the protective put: sell the call and borrow PV(X), then buy the share and the put, locking in ${fmt(-gap, 3)} of riskless profit today.`];
      el.querySelector('[data-x]').innerHTML = L(['認沽認購平價：S<sub>0</sub> + p<sub>0</sub> = c<sub>0</sub> + X ÷ (1 + r)<sup>T</sup>；以遠期表示：F<sub>0</sub> ÷ (1 + r)<sup>T</sup> + p<sub>0</sub> = c<sub>0</sub> + X ÷ (1 + r)<sup>T</sup>。', 'Put–call parity: S<sub>0</sub> + p<sub>0</sub> = c<sub>0</sub> + X ÷ (1 + r)<sup>T</sup>; with a forward: F<sub>0</sub> ÷ (1 + r)<sup>T</sup> + p<sub>0</sub> = c<sub>0</sub> + X ÷ (1 + r)<sup>T</sup>. ']) + ' ' + L(msg);
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
  };
})();
