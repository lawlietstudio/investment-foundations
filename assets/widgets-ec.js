/*
  CFA Level I · Economics calculators.
  Same conventions as widgets.js: each widget is a function (el, params, h) that draws into el;
  h holds the bilingual helpers L, B, T and tag. Number and chart helpers come from IF.wk.
*/
(function () {
  'use strict';
  const IF = (window.IF = window.IF || {});
  const W = (IF.widgets = IF.widgets || {});
  const { fmt, sgn, tone, val, inp, fig, head, money, nice, chart, cw, onWidth, legend, segBtns, segClick, whole } = IF.wk;

  let uid = 0;
  const nid = () => 'e' + (++uid);
  const d = (v, x) => (v == null ? x : v);
  const parse = (s) => s.split(/[\s,，;；]+/).filter(Boolean).map(Number).filter(Number.isFinite);
  const pc = (x, k = 2) => fmt(x, k) + '%';
  const spc = (x, k = 2) => sgn(x, k) + '%';
  const sum = (a) => a.reduce((s, v) => s + v, 0);
  const clamp = (x, lo, hi) => Math.max(lo, Math.min(hi, x));
  const rect = (x0, x1, y0, y1) => [[x0, y0], [x0, y1], [x1, y1], [x1, y0]];
  const show = (el, attr, cur) => el.querySelectorAll(`[${attr}]`).forEach((x) => { x.hidden = x.getAttribute(attr) !== cur; });
  const n1 = (v) => fmt(v, whole(v) ? 0 : 1);

  /* costs: a competitive firm's cost curves, its best output at a market price, and the breakeven and shutdown prices.
     params: { fc, a, b, c (total cost = fc + aQ − bQ² + cQ³), p (market price) } */
  W.costs = function (el, p, h) {
    const { L } = h;
    const id = nid();
    const fc = d(p.fc, 200), a = d(p.a, 20), b = d(p.b, 2), c = d(p.c, 0.1);
    el.innerHTML = head(L, p) +
      `<label for="${id}-p" class="rg"><span>${L(['市場價格', 'Market price'])} = <b data-pv></b></span><input id="${id}-p" type="range" min="4" max="50" step="0.5" value="${d(p.p, 30)}"></label>
      <div class="wr" aria-live="polite"></div><div class="chw"></div>` +
      legend(L, [['k1', ['平均總成本 ATC', 'Average total cost (ATC)']], ['k4', ['平均變動成本 AVC', 'Average variable cost (AVC)']], ['k2', ['邊際成本 MC', 'Marginal cost (MC)']], ['k3', ['市場價格 = 邊際收入', 'Market price = marginal revenue']], ['a1', ['利潤（或 a3 色：虧損）', 'Profit (or loss, in red)']]]) +
      `<p class="note2">${L([`成本函數：總成本 = ${n1(fc)} + ${n1(a)}Q − ${n1(b)}Q² + ${n1(c)}Q³（固定成本 ${n1(fc)}）。完全競爭的企業接受市場價格，按價格等於邊際成本決定產量。`, `Cost function: total cost = ${n1(fc)} + ${n1(a)}Q − ${n1(b)}Q² + ${n1(c)}Q³ (fixed cost ${n1(fc)}). A perfectly competitive firm takes the market price and produces where price equals marginal cost.`])}</p>`;
    const TC = (q) => fc + a * q - b * q * q + c * q * q * q;
    const AVC = (q) => a - b * q + c * q * q;
    const ATC = (q) => fc / q + AVC(q);
    const MC = (q) => a - 2 * b * q + 3 * c * q * q;
    const qs = b / (2 * c), shut = AVC(qs);
    let qb = qs, be = ATC(qs);
    for (let q = qs; q < 200; q += 0.01) { const v = ATC(q); if (v < be) { be = v; qb = q; } else if (q > qb + 1) break; }
    function calc() {
      const P = clamp(val(el, id + '-p'), 0, 1000);
      el.querySelector('[data-pv]').textContent = fmt(P, 1);
      const disc = 4 * b * b - 12 * c * (a - P);
      let q = disc >= 0 ? (2 * b + Math.sqrt(disc)) / (6 * c) : 0;
      if (P < shut) q = 0;
      const prof = q > 0 ? P * q - TC(q) : -fc;
      const st = P < shut ? ['停產：價格低於平均變動成本的最低點', 'Shut down: price is below minimum AVC'] : prof >= 0 ? ['生產並賺取經濟利潤（或打和）', 'Produce and earn an economic profit (or break even)'] : ['短期仍然生產：虧損少於固定成本', 'Keep producing in the short run: the loss is smaller than fixed cost'];
      el.querySelector('.wr').innerHTML =
        fig(L, ['最佳產量（P = MC）', 'Best output (P = MC)'], fmt(q, 1)) +
        fig(L, ['利潤（虧損）', 'Profit (loss)'], money(prof), tone(prof)) +
        fig(L, ['收支平衡價格 = ATC 最低點', 'Breakeven price = minimum ATC'], fmt(be, 2)) +
        fig(L, ['停產價格 = AVC 最低點', 'Shutdown price = minimum AVC'], fmt(shut, 2)) +
        fig(L, ['決定', 'Decision'], L(st), (prof >= 0 && q > 0 ? 'pos' : P < shut ? 'neg' : '') + ' sm');
      const qmax = Math.max(qb * 1.6, q * 1.15, 10), grid = [];
      for (let i = 1; i <= 120; i++) grid.push(qmax * i / 120);
      const ymax = Math.max(P, be) * 1.8, yy = nice(0, ymax, 4), xx = nice(0, qmax, 5);
      const cut = (f) => grid.map((x) => [x, f(x)]).filter((pt) => pt[1] <= yy.hi * 1.2);
      const areas = q > 0 ? [{ pts: rect(0, q, ATC(q), P), c: prof >= 0 ? 'a1' : 'a3' }] : [];
      el.querySelector('.chw').innerHTML = chart({ w: cw(el), x: [0, xx.hi], y: [0, yy.hi], xt: xx.t, yt: yy.t, xf: (v) => fmt(v, 0), yf: (v) => fmt(v, 0), areas, lines: [{ pts: cut(AVC), c: 'l4' }, { pts: cut(ATC), c: 'l1' }, { pts: cut(MC), c: 'l2' }], hy: [{ y: P, c: 'vx3' }], dots: q > 0 ? [{ x: q, y: P, c: 'd3' }] : [] });
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
    onWidth(el, calc);
  };

  /* game: a two-firm pricing game with best responses and the Nash equilibrium.
     params: { pay: [[[A, B] for (high, high), [A, B] for (high, low)], [[A, B] for (low, high), [A, B] for (low, low)]], s: [[zh,en] × 2] strategy names } */
  W.game = function (el, p, h) {
    const { L, T } = h;
    const id = nid();
    const pay = p.pay || [[[10, 10], [2, 14]], [[14, 2], [5, 5]]];
    const S = p.s || [['定高價', 'Price high'], ['減價', 'Cut price']];
    const cell = (i, j) => `<td data-c="${i}${j}"><span class="gp"><label>${L(['甲', 'A'])} <input id="${id}-a${i}${j}" type="number" value="${pay[i][j][0]}" step="1" inputmode="decimal" aria-label="${T(['甲的利潤', 'Profit to A'])} ${i}${j}"></label><label>${L(['乙', 'B'])} <input id="${id}-b${i}${j}" type="number" value="${pay[i][j][1]}" step="1" inputmode="decimal" aria-label="${T(['乙的利潤', 'Profit to B'])} ${i}${j}"></label></span></td>`;
    el.innerHTML = head(L, p) +
      `<div class="tw"><table class="gm"><thead><tr><th>${L(['公司甲 ↓ ／ 公司乙 →', 'Firm A ↓ / Firm B →'])}</th><th>${L(S[0])}</th><th>${L(S[1])}</th></tr></thead><tbody>${[0, 1].map((i) => `<tr><th>${L(S[i])}</th>${cell(i, 0)}${cell(i, 1)}</tr>`).join('')}</tbody></table></div>
      <div class="wr" aria-live="polite"></div><p class="wl"></p>
      <p class="note2">${L(['每格是（甲的利潤，乙的利潤）。綠框是納殊均衡：給定對手的選擇，雙方都不想改變自己的選擇。', 'Each cell is (A’s profit, B’s profit). A green outline marks a Nash equilibrium: given the rival’s choice, neither wants to change its own.'])}</p>`;
    function calc() {
      const A = [[0, 0], [0, 0]], B = [[0, 0], [0, 0]];
      for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { A[i][j] = val(el, `${id}-a${i}${j}`); B[i][j] = val(el, `${id}-b${i}${j}`); }
      const nash = [];
      for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) if (A[i][j] >= A[1 - i][j] && B[i][j] >= B[i][1 - j]) nash.push([i, j]);
      let best = [0, 0];
      for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) if (A[i][j] + B[i][j] > A[best[0]][best[1]] + B[best[0]][best[1]]) best = [i, j];
      el.querySelectorAll('td[data-c]').forEach((td) => { const k = td.dataset.c; td.classList.toggle('ne', nash.some(([i, j]) => `${i}${j}` === k)); });
      const name = ([i, j]) => `${L(['甲', 'A'])}：${L(S[i])}，${L(['乙', 'B'])}：${L(S[j])}`;
      const domA = A[1][0] > A[0][0] && A[1][1] > A[0][1] ? 1 : A[0][0] > A[1][0] && A[0][1] > A[1][1] ? 0 : -1;
      const domB = B[0][1] > B[0][0] && B[1][1] > B[1][0] ? 1 : B[0][0] > B[0][1] && B[1][0] > B[1][1] ? 0 : -1;
      el.querySelector('.wr').innerHTML =
        fig(L, ['納殊均衡', 'Nash equilibrium'], nash.length ? nash.map(name).join('<br>') : L(['沒有純策略均衡', 'No pure-strategy equilibrium']), 'sm') +
        fig(L, ['合共利潤最高的結果', 'Highest joint profit'], `${name(best)}（${fmt(A[best[0]][best[1]] + B[best[0]][best[1]], 0)}）`, 'sm') +
        fig(L, ['甲的優勢策略', 'A’s dominant strategy'], domA < 0 ? L(['沒有', 'None']) : L(S[domA]), 'sm') +
        fig(L, ['乙的優勢策略', 'B’s dominant strategy'], domB < 0 ? L(['沒有', 'None']) : L(S[domB]), 'sm');
      const dilemma = nash.length === 1 && (nash[0][0] !== best[0] || nash[0][1] !== best[1]);
      el.querySelector('.wl').innerHTML = dilemma ? L(['這是囚徒困境：各自追求最大利潤，結果令雙方都比合作時差。所以寡頭企業有誘因勾結，但每一方又都有誘因欺騙對方。', 'This is a prisoner’s dilemma: each firm doing its best leaves both worse off than if they cooperated. Oligopolists therefore have a motive to collude, and each also has a motive to cheat.']) : '';
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
  };

  /* hhi: the N-firm concentration ratio and the Herfindahl–Hirschman index from market shares, before and after a merger of the two largest firms.
     params: { shares: [% ...], n (firms in the ratio, default 4) } */
  W.hhi = function (el, p, h) {
    const { L } = h;
    const id = nid();
    const N = d(p.n, 4);
    el.innerHTML = head(L, p) +
      `<div class="wf wf1"><label for="${id}-s"><span>${L(['各公司的市場佔有率 %', 'Market share of each firm %'])}</span><input id="${id}-s" type="text" value="${(p.shares || [30, 25, 20, 10, 5, 5, 5]).join(', ')}" spellcheck="false" autocomplete="off"></label></div>
      <label class="ck"><input id="${id}-m" type="checkbox"${p.merge ? ' checked' : ''}> ${L(['假設最大的兩間公司合併', 'Assume the two largest firms merge'])}</label>
      <div class="wr" aria-live="polite"></div><div class="chw"></div>
      <p class="note2">${L([`HHI 是每間公司市場佔有率（以百分比計）平方的總和，範圍由接近 0 到 10,000（一間公司壟斷）。這裏的集中度比率計算最大 ${N} 間公司。`, `The HHI sums the squared market shares (in percent), from near 0 up to 10,000 for a monopoly. The concentration ratio here covers the largest ${N} firms.`])}</p>`;
    function stats(s) {
      const x = s.slice().sort((u, v) => v - u);
      const cr = sum(x.slice(0, N)), hh = sum(x.map((v) => v * v));
      return { x, cr, hh };
    }
    function calc() {
      const s = parse(el.querySelector(`#${id}-s`).value).filter((v) => v > 0);
      const box = el.querySelector('.wr');
      if (!s.length) { box.innerHTML = ''; el.querySelector('.chw').innerHTML = ''; h.tag(el); return; }
      const A = stats(s);
      const merge = el.querySelector(`#${id}-m`).checked && A.x.length > 1;
      const Bm = merge ? stats([A.x[0] + A.x[1]].concat(A.x.slice(2))) : null;
      const tot = sum(s);
      box.innerHTML =
        fig(L, [`集中度比率 CR${N}`, `Concentration ratio CR${N}`], pc(A.cr, 1)) +
        fig(L, ['赫芬達爾指數 HHI', 'Herfindahl–Hirschman index (HHI)'], fmt(A.hh, 0)) +
        fig(L, ['相當於多少間同等規模的公司', 'Equivalent number of equal-size firms'], fmt(10000 / A.hh, 1)) +
        (merge ? fig(L, ['合併後的 HHI（變動）', 'HHI after the merger (change)'], `${fmt(Bm.hh, 0)}（${sgn(Bm.hh - A.hh, 0)}）`, 'neg') + fig(L, [`合併後的 CR${N}`, `CR${N} after the merger`], pc(Bm.cr, 1)) : '') +
        (Math.abs(tot - 100) > 0.5 ? fig(L, ['佔有率合計', 'Shares add up to'], pc(tot, 1)) : '');
      const x = (merge ? Bm : A).x, n = x.length, yy = nice(0, Math.max(...x), 4);
      el.querySelector('.chw').innerHTML = chart({ w: cw(el), x: [0.4, n + 0.6], y: [0, yy.hi], yt: yy.t, yf: (v) => fmt(v, 0) + '%', xt: Array.from({ length: n }, (_, i) => i + 1), xf: (v) => fmt(v, 0), areas: x.map((v, i) => ({ pts: rect(i + 0.62, i + 1.38, 0, v), c: i < N ? 'a1' : 'a2' })) });
      h.tag(el);
    }
    el.addEventListener('input', calc);
    el.addEventListener('change', calc);
    calc();
    onWidth(el, calc);
  };

  /* fiscal: the spending and tax multipliers, given the marginal propensity to consume and a proportional tax rate.
     params: { mpc (0–1), t (%), dg (change in government spending), dt (change in lump-sum taxes) } */
  W.fiscal = function (el, p, h) {
    const { L } = h;
    const id = nid();
    el.innerHTML = head(L, p) +
      `<div class="wf">${inp(L, id + '-c', ['邊際消費傾向 c', 'Marginal propensity to consume, c'], d(p.mpc, 0.8), '0.05', 'min="0" max="0.99"')}${inp(L, id + '-t', ['稅率 t %', 'Tax rate t %'], d(p.t, 25), '1', 'min="0" max="90"')}${inp(L, id + '-g', ['政府支出的變動（十億元）', 'Change in government spending ($bn)'], d(p.dg, 10), '1')}${inp(L, id + '-x', ['定額稅的變動（十億元）', 'Change in lump-sum taxes ($bn)'], d(p.dt, 0), '1')}</div>
      <div class="wr" aria-live="polite"></div>
      <p class="note2">${L(['簡化的封閉經濟模型：不計利率和價格的變化，也不計進口。實際的乘數通常較小。', 'A simplified closed-economy model with no changes in interest rates or prices and no imports. Real-world multipliers are usually smaller.'])}</p>`;
    function calc() {
      const c = clamp(val(el, id + '-c'), 0, 0.99), t = clamp(val(el, id + '-t'), 0, 90) / 100, dg = val(el, id + '-g'), dt = val(el, id + '-x');
      const k = 1 / (1 - c * (1 - t)), kt = -c * k;
      const dy = k * dg + kt * dt;
      const dbb = t * dy + dt - dg;
      el.querySelector('.wr').innerHTML =
        fig(L, ['支出乘數 1 ÷ [1 − c(1 − t)]', 'Spending multiplier 1 ÷ [1 − c(1 − t)]'], fmt(k, 2)) +
        fig(L, ['定額稅乘數 −c ÷ [1 − c(1 − t)]', 'Lump-sum tax multiplier −c ÷ [1 − c(1 − t)]'], fmt(kt, 2)) +
        fig(L, ['支出變動帶來的 GDP 變動', 'GDP change from the spending change'], sgn(k * dg, 1) + 'bn', tone(k * dg)) +
        fig(L, ['稅收變動帶來的 GDP 變動', 'GDP change from the tax change'], sgn(kt * dt, 1) + 'bn', tone(kt * dt)) +
        fig(L, ['GDP 的總變動', 'Total change in GDP'], sgn(dy, 1) + 'bn', tone(dy)) +
        fig(L, ['財政結餘的變動（包括稅收自動增加）', 'Change in the budget balance (incl. automatic tax revenue)'], sgn(dbb, 1) + 'bn', tone(dbb));
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
  };

  /* tariff: a small importing country facing a world price, with a tariff or a quota:
     effects on consumers, producers, the government or quota holders, and the deadweight loss.
     params: { mode: 'tariff' | 'quota', a, b (demand P = a − bQ), c, e (supply P = c + eQ), pw (world price), t (tariff), q (quota) } */
  W.tariff = function (el, p, h) {
    const { L } = h;
    const id = nid();
    let mode = p.mode || 'tariff';
    const a = d(p.a, 100), b = d(p.b, 1), c = d(p.c, 10), e = d(p.e, 1);
    el.innerHTML = head(L, p) + segBtns(L, 'md', [['tariff', ['關稅', 'Tariff']], ['quota', ['進口配額', 'Import quota']]], mode) +
      `<div class="wf">${inp(L, id + '-w', ['世界價格', 'World price'], d(p.pw, 30), '1', 'min="0"')}<span data-tm="tariff">${inp(L, id + '-t', ['每單位關稅', 'Tariff per unit'], d(p.t, 10), '1', 'min="0"')}</span><span data-tm="quota">${inp(L, id + '-q', ['進口配額（數量）', 'Import quota (quantity)'], d(p.q, 30), '1', 'min="0"')}</span></div>
      <div class="wr" aria-live="polite"></div><div class="chw"></div>` +
      legend(L, [['k1', ['國內需求', 'Domestic demand']], ['k2', ['國內供應', 'Domestic supply']], ['a1', ['生產者剩餘增加', 'Gain in producer surplus']], ['a2', ['政府關稅收入／配額租金', 'Tariff revenue / quota rent']], ['a3', ['無謂損失', 'Deadweight loss']]]) +
      `<p class="note2">${L([`小國模型：國家的進口量不影響世界價格。需求 P = ${n1(a)} − ${n1(b)}Q，供應 P = ${n1(c)} + ${n1(e)}Q。`, `Small-country model: imports do not move the world price. Demand P = ${n1(a)} − ${n1(b)}Q; supply P = ${n1(c)} + ${n1(e)}Q.`])}</p>`;
    segClick(el, 'md', (k) => { mode = k; calc(); });
    const Qd = (P) => Math.max(0, (a - P) / b), Qs = (P) => Math.max(0, (P - c) / e);
    const pa = (a * e + c * b) / (b + e);
    function calc() {
      show(el, 'data-tm', mode);
      const pw = Math.min(pa, Math.max(0, val(el, id + '-w')));
      let P1;
      if (mode === 'tariff') P1 = Math.min(pa, pw + Math.max(0, val(el, id + '-t')));
      else { const q = Math.max(0, val(el, id + '-q')); P1 = clamp((a / b + c / e - q) / (1 / b + 1 / e), pw, pa); }
      const d0 = Qd(pw), s0 = Qs(pw), d1 = Qd(P1), s1 = Qs(P1), m0 = d0 - s0, m1 = d1 - s1, dp = P1 - pw;
      const cs = dp * (d0 + d1) / 2, ps = dp * (s0 + s1) / 2, rev = dp * m1, dwl = cs - ps - rev;
      el.querySelector('.wr').innerHTML =
        fig(L, ['國內價格', 'Domestic price'], `${fmt(pw, 1)} → ${fmt(P1, 1)}`) +
        fig(L, ['進口量', 'Imports'], `${fmt(m0, 1)} → ${fmt(m1, 1)}`) +
        fig(L, ['消費者剩餘減少', 'Loss of consumer surplus'], fmt(cs, 1), cs > 0.05 ? 'neg' : '') +
        fig(L, ['生產者剩餘增加', 'Gain in producer surplus'], fmt(ps, 1), ps > 0.05 ? 'pos' : '') +
        fig(L, mode === 'tariff' ? ['政府關稅收入', 'Government tariff revenue'] : ['配額租金（歸持牌進口商）', 'Quota rent (to licence holders)'], fmt(rev, 1)) +
        fig(L, ['無謂損失', 'Deadweight loss'], fmt(dwl, 1), dwl > 0.05 ? 'neg' : '');
      const qmax = Math.max(d0, a / b * 0.85), xx = nice(0, qmax * 1.05, 5), yy = nice(0, a, 4);
      const areas = dp > 0.001 ? [
        { pts: [[0, pw], [0, P1], [s1, P1], [s0, pw]], c: 'a1' },
        { pts: rect(s1, d1, pw, P1), c: 'a2' },
        { pts: [[s0, pw], [s1, P1], [s1, pw]], c: 'a3' },
        { pts: [[d1, pw], [d1, P1], [d0, pw]], c: 'a3' }
      ] : [];
      el.querySelector('.chw').innerHTML = chart({ w: cw(el), x: [0, xx.hi], y: [0, yy.hi], xt: xx.t, yt: yy.t, xf: (v) => fmt(v, 0), yf: (v) => fmt(v, 0), areas, lines: [{ pts: [[0, a], [a / b, 0]], c: 'l1' }, { pts: [[0, c], [(yy.hi - c) / e, yy.hi]], c: 'l2' }], hy: [{ y: pw }, { y: P1, c: 'vx3' }] });
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
    onWidth(el, calc);
  };

  /* cycle: a stylised business cycle around trend output. Move through time to see the phase and what usually happens in it.
     params: { t (starting point, 0–100) } */
  W.cycle = function (el, p, h) {
    const { L, B } = h;
    const id = nid();
    const PH = [
      { n: ['初步復甦', 'Initial recovery'], items: [['產出低於潛在水平，但開始回升', 'Output is below potential but turning up'], ['失業率仍高，稍後才回落（滯後）', 'Unemployment is still high and falls only later (it lags)'], ['通脹偏低或仍在回落', 'Inflation is low or still easing'], ['企業停止削減存貨，開始補貨', 'Firms stop cutting inventories and start restocking'], ['利率低，耐用品消費和房屋需求最先回升', 'Low rates revive durable goods spending and housing first'], ['政策仍然寬鬆；股市往往在經濟數據好轉前已經上升', 'Policy is still loose; shares often rise before the data improve']] },
      { n: ['擴張', 'Expansion'], items: [['增長高於趨勢，產出缺口轉為正數', 'Growth is above trend and the output gap turns positive'], ['失業率下降，工資開始加快上升', 'Unemployment falls and wage growth picks up'], ['產能使用率上升，企業增加資本開支', 'Capacity use rises and firms step up capital spending'], ['信貸擴張，資產價格上升', 'Credit expands and asset prices rise'], ['通脹壓力浮現', 'Inflation pressure builds'], ['中央銀行逐步收緊，利率上升', 'The central bank tightens and rates rise']] },
      { n: ['放緩', 'Slowdown'], items: [['增長由高位放慢，但產出仍高於潛在水平', 'Growth slows from its peak while output is still above potential'], ['通脹和利率處於高位', 'Inflation and interest rates are high'], ['存貨對銷售的比率上升：銷售比預期差', 'The inventory-to-sales ratio rises as sales disappoint'], ['消費和房屋開始轉弱', 'Consumer spending and housing weaken'], ['孳息曲線可能變平甚至倒掛', 'The yield curve may flatten or invert'], ['股市波動加劇', 'Share prices turn volatile']] },
      { n: ['收縮', 'Contraction'], items: [['產出下降，跌至潛在水平以下（嚴重時稱為衰退）', 'Output falls below potential (a recession if severe)'], ['失業率上升', 'Unemployment rises'], ['企業削減存貨、資本開支和招聘', 'Firms cut inventories, capital spending and hiring'], ['耐用品和房屋需求急跌', 'Demand for durables and housing drops sharply'], ['信貸收緊，違約增加', 'Credit tightens and defaults rise'], ['中央銀行減息；政府債券通常上升', 'The central bank cuts rates; government bonds usually rally']] }
    ];
    el.innerHTML = head(L, p) +
      `<label for="${id}-t" class="rg"><span>${L(['時間', 'Time'])}：<b data-ph></b></span><input id="${id}-t" type="range" min="0" max="100" step="1" value="${d(p.t, 8)}"></label>
      <div class="chw"></div>` + legend(L, [['k1', ['實際產出', 'Actual output']], ['k4', ['潛在產出（趨勢）', 'Potential output (trend)']], ['a1', ['正產出缺口', 'Positive output gap']], ['a3', ['負產出缺口', 'Negative output gap']]]) +
      `<div class="cyc" aria-live="polite"></div>`;
    const trend = (x) => 100 + 0.35 * x, gap = (x) => 4 * Math.sin(2 * Math.PI * (x - 12.5) / 50), act = (x) => trend(x) + gap(x);
    function phase(x) {
      const g = gap(x), dg = gap(x + 0.01) - g;
      return g < 0 ? (dg > 0 ? 0 : 3) : dg > 0 ? 1 : 2;
    }
    function calc() {
      const t = clamp(val(el, id + '-t'), 0, 100), k = phase(t);
      el.querySelector('[data-ph]').innerHTML = L(PH[k].n);
      const xs = Array.from({ length: 201 }, (_, i) => i / 2);
      const pos = [], neg = [];
      for (let i = 0; i < xs.length - 1; i++) {
        const x0 = xs[i], x1 = xs[i + 1], g0 = gap(x0), g1 = gap(x1);
        const tgt = g0 + g1 >= 0 ? pos : neg;
        tgt.push({ pts: [[x0, trend(x0)], [x0, act(x0)], [x1, act(x1)], [x1, trend(x1)]], c: g0 + g1 >= 0 ? 'a1' : 'a3' });
      }
      el.querySelector('.chw').innerHTML = chart({ w: cw(el), l: 16, x: [0, 100], y: [92, 145], areas: pos.concat(neg), lines: [{ pts: xs.map((x) => [x, trend(x)]), c: 'l4' }, { pts: xs.map((x) => [x, act(x)]), c: 'l1' }], vx: [{ x: t }], dots: [{ x: t, y: act(t), c: 'd3', r: 6 }] });
      el.querySelector('.cyc').innerHTML = `<p class="wt">${L(PH[k].n)}</p><ul>${PH[k].items.map((it) => `<li>${L(it)}</li>`).join('')}</ul>`;
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
    onWidth(el, calc);
  };

  /* fxpts: a forward rate from interest rate parity, forward points, the forward premium or discount, and covered interest arbitrage against a quoted forward.
     params: { s (price currency per unit of base), ip, ib (% a year: price and base currency rates), days, q (quoted outright forward), amt (base currency) , pair: [base, price] codes } */
  W.fxpts = function (el, p, h) {
    const { L } = h;
    const id = nid();
    const [bc, qc] = p.pair || ['USD', 'CAD'];
    el.innerHTML = head(L, p) +
      `<div class="wf">${inp(L, id + '-s', [`即期 ${bc}/${qc}`, `Spot ${bc}/${qc}`], d(p.s, 1.3700), '0.0005', 'min="0.0001"')}${inp(L, id + '-p', [`${qc} 年利率 %`, `${qc} interest rate %`], d(p.ip, 3), '0.05')}${inp(L, id + '-b', [`${bc} 年利率 %`, `${bc} interest rate %`], d(p.ib, 4), '0.05')}${inp(L, id + '-d', ['日數（按 360 日計）', 'Days (360-day year)'], d(p.days, 90), '1', 'min="1" max="720"')}${inp(L, id + '-q', ['市場報出的遠期匯率', 'Quoted outright forward'], d(p.q, 1.3640), '0.0005', 'min="0.0001"')}${inp(L, id + '-a', [`名義金額（${bc}）`, `Notional (${bc})`], d(p.amt, 1000000), '100000', 'min="0"')}</div>
      <div class="wr" aria-live="polite"></div><p class="wl"></p>`;
    function calc() {
      const S = Math.max(0.0001, val(el, id + '-s')), ip = val(el, id + '-p') / 100, ib = val(el, id + '-b') / 100, tau = clamp(val(el, id + '-d'), 1, 720) / 360, Fq = Math.max(0.0001, val(el, id + '-q')), N = Math.max(0, val(el, id + '-a'));
      const F = S * (1 + ip * tau) / (1 + ib * tau);
      const pts = (F - S) * 10000, prem = (F - S) / S, gap = Fq - F;
      const profit = Math.abs(gap) * (1 + ib * tau) * N;
      el.querySelector('.wr').innerHTML =
        fig(L, ['無套利遠期匯率', 'No-arbitrage forward rate'], fmt(F, 4)) +
        fig(L, ['遠期點數 (F − S) × 10,000', 'Forward points (F − S) × 10,000'], sgn(pts, 1)) +
        fig(L, [`${bc} 的遠期${prem >= 0 ? '溢價' : '折讓'}（年化）`, `${bc} forward ${prem >= 0 ? 'premium' : 'discount'} (annualised)`], `${spc(prem * 100, 3)}（${spc(prem / tau * 100, 2)}）`, tone(prem)) +
        fig(L, ['報價減無套利遠期（點數）', 'Quote minus no-arbitrage forward (points)'], sgn(gap * 10000, 1)) +
        fig(L, [`套利利潤（到期時，${qc}）`, `Arbitrage profit at maturity (${qc})`], fmt(profit, 0), profit > 1 ? 'pos' : '');
      el.querySelector('.wl').innerHTML = Math.abs(gap) * 10000 < 0.05
        ? L(['報價符合利率平價，沒有套利機會。', 'The quote matches interest rate parity: no arbitrage.'])
        : gap > 0
          ? L([`報價高於無套利遠期，${bc} 的遠期太貴：借入 ${qc}、即期換成 ${bc} 存款，同時按報價沽出 ${bc} 遠期。`, `The quote is above the no-arbitrage forward, so the ${bc} is too dear forward: borrow ${qc}, buy ${bc} spot and deposit it, and sell the ${bc} forward at the quote.`])
          : L([`報價低於無套利遠期，${bc} 的遠期太便宜：借入 ${bc}、即期換成 ${qc} 存款，同時按報價買入 ${bc} 遠期。`, `The quote is below the no-arbitrage forward, so the ${bc} is too cheap forward: borrow ${bc}, sell it spot for ${qc} and deposit that, and buy the ${bc} forward at the quote.`]);
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
  };

  /* realfx: a real exchange rate from the nominal rate and two price levels, and how it changes.
     params: { s0, s1 (price currency per unit of base), pb0, pb1 (base country price index), pp0, pp1 (price country price index), pair: [base, price] } */
  W.realfx = function (el, p, h) {
    const { L } = h;
    const id = nid();
    const [bc, qc] = p.pair || ['USD', 'CAD'];
    el.innerHTML = head(L, p) +
      `<div class="wf">${inp(L, id + '-s0', [`今年的名義 ${bc}/${qc}`, `Nominal ${bc}/${qc} now`], d(p.s0, 1.35), '0.01', 'min="0.01"')}${inp(L, id + '-s1', [`一年後的名義 ${bc}/${qc}`, `Nominal ${bc}/${qc} in a year`], d(p.s1, 1.40), '0.01', 'min="0.01"')}${inp(L, id + '-b', [`${bc} 所屬國家的通脹 %`, `Inflation in the ${bc} country %`], d(p.ib, 2), '0.5')}${inp(L, id + '-p', [`${qc} 所屬國家的通脹 %`, `Inflation in the ${qc} country %`], d(p.ip, 4), '0.5')}</div>
      <div class="wr" aria-live="polite"></div>
      <p class="note2">${L([`實質匯率 = 名義匯率 × (${bc} 國家的物價 ÷ ${qc} 國家的物價)，以物價指數今年 = 100 計算。`, `Real rate = nominal rate × (price level of the ${bc} country ÷ price level of the ${qc} country), with both price indexes at 100 now.`])}</p>`;
    function calc() {
      const s0 = Math.max(0.01, val(el, id + '-s0')), s1 = Math.max(0.01, val(el, id + '-s1')), ib = val(el, id + '-b') / 100, ip = val(el, id + '-p') / 100;
      const q0 = s0, q1 = s1 * (1 + ib) / (1 + ip);
      const dn = s1 / s0 - 1, dr = q1 / q0 - 1;
      el.querySelector('.wr').innerHTML =
        fig(L, [`名義匯率的變動（${bc} 兌 ${qc}）`, `Change in the nominal rate (${bc} against ${qc})`], spc(dn * 100), tone(dn)) +
        fig(L, ['一年後的實質匯率', 'Real rate in a year'], fmt(q1, 4)) +
        fig(L, ['實質匯率的變動', 'Change in the real rate'], spc(dr * 100), tone(dr)) +
        fig(L, ['近似：名義變動 + 兩地通脹差', 'Approximation: nominal change + inflation gap'], spc((dn + ib - ip) * 100));
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
  };
})();
