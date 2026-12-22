/*
  CFA Level I · Corporate Finance calculators.
  Same conventions as widgets.js: each widget is a function (el, params, h) that draws into el;
  h holds the bilingual helpers L, B, T and tag. Number and chart helpers come from IF.wk.
*/
(function () {
  'use strict';
  const IF = (window.IF = window.IF || {});
  const W = (IF.widgets = IF.widgets || {});
  const { fmt, sgn, tone, val, inp, fig, head, money, nice, chart, cw, onWidth, legend, whole } = IF.wk;

  let uid = 0;
  const nid = () => 'f' + (++uid);
  const d = (v, x) => (v == null ? x : v);
  const pc = (x, k = 2) => fmt(x, k) + '%';
  const clamp = (x, lo, hi) => Math.max(lo, Math.min(hi, x));
  const rect = (x0, x1, y0, y1) => [[x0, y0], [x0, y1], [x1, y1], [x1, y0]];
  const hbars = (L, rows) => {
    const hi = Math.max(0.01, ...rows.map(([, a, b]) => a + b));
    return rows.map(([lab, a, b, tot]) => `<div class="hb"><span class="k">${L(lab)}</span><span class="t"><i class="${tot ? 's' : ''}" style="left:${(a / hi * 100).toFixed(2)}%;width:${Math.max(0.5, b / hi * 100).toFixed(2)}%"></i></span><b>${pc(b)}</b></div>`).join('');
  };

  /* dtax: the owner's after-tax income from the same pre-tax profit, earned through a pass-through business or a corporation that pays it out as dividends.
     params: { profit, tp (personal rate on business income %), tc (corporate rate %), td (personal rate on dividends %) } */
  W.dtax = function (el, p, h) {
    const { L } = h;
    const id = nid();
    el.innerHTML = head(L, p) +
      `<div class="wf">${inp(L, id + '-p', ['稅前利潤', 'Pre-tax profit'], d(p.profit, 100000), '5000', 'min="0"')}${inp(L, id + '-a', ['個人稅率（直接計入的業務收入）%', 'Personal rate on pass-through income %'], d(p.tp, 40), '1', 'min="0" max="90"')}${inp(L, id + '-c', ['企業稅率 %', 'Corporate tax rate %'], d(p.tc, 25), '1', 'min="0" max="90"')}${inp(L, id + '-d', ['股息的個人稅率 %', 'Personal rate on dividends %'], d(p.td, 25), '1', 'min="0" max="90"')}</div>
      <div class="wr" aria-live="polite"></div>
      <p class="note2">${L(['簡化例子：不計扣減、稅收抵免和各級政府的差異。很多國家（包括加拿大）以股息稅收抵免減輕雙重徵稅。', 'A simplified example ignoring deductions, credits and differences between governments. Many countries, Canada among them, ease double taxation with a dividend tax credit.'])}</p>`;
    function calc() {
      const P = Math.max(0, val(el, id + '-p')), tp = clamp(val(el, id + '-a'), 0, 90) / 100, tc = clamp(val(el, id + '-c'), 0, 90) / 100, td = clamp(val(el, id + '-d'), 0, 90) / 100;
      const pass = P * (1 - tp), corp = P * (1 - tc), div = corp * (1 - td), comb = 1 - (1 - tc) * (1 - td);
      el.querySelector('.wr').innerHTML =
        fig(L, ['獨資或合夥：稅後收入', 'Sole proprietor or partner: after tax'], money(pass)) +
        fig(L, ['公司繳稅後的利潤', 'Corporation: profit after corporate tax'], money(corp)) +
        fig(L, ['全數派息後股東的稅後收入', 'Shareholder after tax if all paid out'], money(div), div < pass ? 'neg' : 'pos') +
        fig(L, ['公司加股息的合計稅率', 'Combined corporate and dividend rate'], pc(comb * 100, 1)) +
        fig(L, ['保留盈利暫時只繳企業稅', 'If retained, only corporate tax for now'], pc(tc * 100, 1));
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
  };

  /* claims: what lenders and shareholders receive as the value of the firm's assets changes.
     params: { d (amount owed to lenders), v (asset value) } */
  W.claims = function (el, p, h) {
    const { L } = h;
    const id = nid();
    const D = d(p.d, 60);
    el.innerHTML = head(L, p) +
      `<label for="${id}-v" class="rg"><span>${L(['到期時公司資產的價值', 'Value of the firm’s assets at maturity'])} = <b data-v></b></span><input id="${id}-v" type="range" min="0" max="${3 * D}" step="1" value="${d(p.v, 100)}"></label>
      <div class="wr" aria-live="polite"></div><div class="chw"></div>` +
      legend(L, [['k2', [`債權人收到 min(V, ${D})`, `Lenders receive min(V, ${D})`]], ['k1', [`股東收到 max(V − ${D}, 0)`, `Shareholders receive max(V − ${D}, 0)`]], ['k4', ['資產價值 V', 'Asset value V']]]) +
      `<p class="note2">${L([`公司欠債權人 ${D}。債權人的收益有上限；股東的收益沒有上限，但最多損失全部投資，就像持有公司資產的認購期權。`, `The firm owes lenders ${D}. Lenders’ payoff is capped; shareholders’ is not, yet they can lose no more than their stake, like holding a call option on the firm’s assets.`])}</p>`;
    function calc() {
      const V = Math.max(0, val(el, id + '-v'));
      el.querySelector('[data-v]').textContent = fmt(V, 0);
      const debt = Math.min(V, D), eq = Math.max(V - D, 0);
      el.querySelector('.wr').innerHTML =
        fig(L, ['債權人收到', 'Lenders receive'], fmt(debt, 0)) +
        fig(L, ['債權人的損失', 'Lenders’ shortfall'], fmt(D - debt, 0), D - debt > 0 ? 'neg' : '') +
        fig(L, ['股東收到', 'Shareholders receive'], fmt(eq, 0), eq > 0 ? 'pos' : '');
      const X = 3 * D, yy = nice(0, X, 4), xx = nice(0, X, 5);
      el.querySelector('.chw').innerHTML = chart({ w: cw(el), x: [0, X], y: [0, X], xt: xx.t, yt: yy.t, xf: (v) => fmt(v, 0), yf: (v) => fmt(v, 0), lines: [{ pts: [[0, 0], [X, X]], c: 'l4' }, { pts: [[0, 0], [D, D], [X, D]], c: 'l2' }, { pts: [[0, 0], [D, 0], [X, X - D]], c: 'l1' }], vx: [{ x: V }], dots: [{ x: V, y: debt, c: 'd2' }, { x: V, y: eq, c: 'dt' }] });
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
    onWidth(el, calc);
  };

  /* ccc: the cash conversion cycle from the income statement and balance sheet.
     params: { rev, cogs, ar, inv, ap } (amounts, same units) */
  W.ccc = function (el, p, h) {
    const { L } = h;
    const id = nid();
    el.innerHTML = head(L, p) +
      `<div class="wf">${inp(L, id + '-r', ['全年收入', 'Annual revenue'], d(p.rev, 3650), '10', 'min="1"')}${inp(L, id + '-c', ['全年銷售成本', 'Annual cost of goods sold'], d(p.cogs, 2555), '10', 'min="1"')}${inp(L, id + '-a', ['應收帳款', 'Accounts receivable'], d(p.ar, 450), '10', 'min="0"')}${inp(L, id + '-i', ['存貨', 'Inventory'], d(p.inv, 420), '10', 'min="0"')}${inp(L, id + '-p', ['應付帳款', 'Accounts payable'], d(p.ap, 280), '10', 'min="0"')}</div>
      <div class="wr" aria-live="polite"></div><div class="chw"></div>` +
      legend(L, [['a1', ['存貨周轉日數 DIO', 'Days of inventory on hand (DIO)']], ['a2', ['應收帳款日數 DSO', 'Days of sales outstanding (DSO)']], ['a3', ['應付帳款日數 DPO', 'Days of payables outstanding (DPO)']], ['k3', ['現金循環周期', 'Cash conversion cycle']]]) +
      `<p class="note2">${L(['以一年 365 日計；應付帳款日數以銷售成本代替採購額。', 'A 365-day year; payables days use cost of goods sold in place of purchases.'])}</p>`;
    function calc() {
      const rev = Math.max(1, val(el, id + '-r')), cogs = Math.max(1, val(el, id + '-c')), ar = Math.max(0, val(el, id + '-a')), inv = Math.max(0, val(el, id + '-i')), ap = Math.max(0, val(el, id + '-p'));
      const dso = ar / rev * 365, dio = inv / cogs * 365, dpo = ap / cogs * 365, c = dio + dso - dpo;
      el.querySelector('.wr').innerHTML =
        fig(L, ['DIO = 存貨 ÷ 銷售成本 × 365', 'DIO = inventory ÷ COGS × 365'], fmt(dio, 1)) +
        fig(L, ['DSO = 應收帳款 ÷ 收入 × 365', 'DSO = receivables ÷ revenue × 365'], fmt(dso, 1)) +
        fig(L, ['DPO = 應付帳款 ÷ 銷售成本 × 365', 'DPO = payables ÷ COGS × 365'], fmt(dpo, 1)) +
        fig(L, ['現金循環周期 = DIO + DSO − DPO', 'Cash conversion cycle = DIO + DSO − DPO'], fmt(c, 1) + L([' 日', ' days']), c > 0 ? '' : 'pos') +
        fig(L, ['營運資金投入（應收 + 存貨 − 應付）', 'Working capital tied up (AR + inventory − AP)'], fmt(ar + inv - ap, 0));
      const X = Math.max(dio + dso, dpo) * 1.08, xx = nice(0, X, 5);
      const cc = c >= 0 ? [{ pts: [[dpo, 0.55], [dio + dso, 0.55]], c: 'l3' }] : [];
      el.querySelector('.chw').innerHTML = chart({ w: cw(el), h: 170, l: 16, x: [0, xx.hi], y: [0, 2.6], xt: xx.t, xf: (v) => fmt(v, 0), areas: [{ pts: rect(0, dio, 1.6, 2.3), c: 'a1' }, { pts: rect(dio, dio + dso, 1.6, 2.3), c: 'a2' }, { pts: rect(0, dpo, 0.85, 1.4), c: 'a3' }], lines: cc, vx: [{ x: dpo }, { x: dio + dso }] });
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
    onWidth(el, calc);
  };

  /* tcredit: the effective annual cost of skipping an early-payment discount, against borrowing from a bank to pay early.
     params: { disc (%), dd (discount period, days), net (days until the full amount is due), bank (% a year) } */
  W.tcredit = function (el, p, h) {
    const { L } = h;
    const id = nid();
    el.innerHTML = head(L, p) +
      `<div class="wf">${inp(L, id + '-d', ['提早付款的折扣 %', 'Early-payment discount %'], d(p.disc, 2), '0.5', 'min="0" max="20"')}${inp(L, id + '-e', ['折扣期（日）', 'Discount period (days)'], d(p.dd, 10), '1', 'min="0"')}${inp(L, id + '-n', ['全數到期（日）', 'Net period (days)'], d(p.net, 30), '1', 'min="1"')}${inp(L, id + '-b', ['銀行信貸額度年利率 %', 'Bank credit line rate a year %'], d(p.bank, 8), '0.25', 'min="0"')}</div>
      <div class="wr" aria-live="polite"></div>`;
    function calc() {
      const dc = clamp(val(el, id + '-d'), 0, 20) / 100, dd = Math.max(0, val(el, id + '-e')), n = Math.max(dd + 1, val(el, id + '-n')), b = val(el, id + '-b') / 100;
      const cost = Math.pow(1 + dc / (1 - dc), 365 / (n - dd)) - 1;
      el.querySelector('.wr').innerHTML =
        fig(L, [`放棄折扣、遲 ${fmt(n - dd, 0)} 日付款的實際年成本`, `Effective annual cost of paying ${fmt(n - dd, 0)} days later instead`], pc(cost * 100, 1), cost > b ? 'neg' : '') +
        fig(L, ['銀行借款的成本', 'Cost of borrowing from the bank'], pc(b * 100, 1)) +
        fig(L, ['決定', 'Decision'], cost > b ? L(['借錢在折扣期內付款較划算', 'Borrow to pay within the discount period']) : L(['用盡賒帳期較划算', 'Use the full credit period']), 'sm');
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
  };

  /* roic: return on invested capital against the cost of capital, and the economic profit it implies.
     params: { ebit, t (%), ic0, ic1 (invested capital at the start and end of the year), wacc (%) } */
  W.roic = function (el, p, h) {
    const { L } = h;
    const id = nid();
    el.innerHTML = head(L, p) +
      `<div class="wf">${inp(L, id + '-e', ['經營利潤 EBIT', 'Operating profit (EBIT)'], d(p.ebit, 150), '5')}${inp(L, id + '-t', ['稅率 %', 'Tax rate %'], d(p.t, 25), '1', 'min="0" max="90"')}${inp(L, id + '-a', ['年初投入資本', 'Invested capital, start of year'], d(p.ic0, 900), '10', 'min="1"')}${inp(L, id + '-b', ['年末投入資本', 'Invested capital, end of year'], d(p.ic1, 1100), '10', 'min="1"')}${inp(L, id + '-w', ['資本成本 WACC %', 'Cost of capital (WACC) %'], d(p.wacc, 9), '0.25')}</div>
      <div class="wr" aria-live="polite"></div>`;
    function calc() {
      const e = val(el, id + '-e'), t = clamp(val(el, id + '-t'), 0, 90) / 100, ic = (Math.max(1, val(el, id + '-a')) + Math.max(1, val(el, id + '-b'))) / 2, w = val(el, id + '-w') / 100;
      const nopat = e * (1 - t), r = nopat / ic;
      el.querySelector('.wr').innerHTML =
        fig(L, ['稅後經營利潤 NOPAT', 'Net operating profit after tax (NOPAT)'], fmt(nopat, 1)) +
        fig(L, ['平均投入資本', 'Average invested capital'], fmt(ic, 0)) +
        fig(L, ['ROIC = NOPAT ÷ 平均投入資本', 'ROIC = NOPAT ÷ average invested capital'], pc(r * 100), r > w ? 'pos' : 'neg') +
        fig(L, ['ROIC − WACC', 'ROIC − WACC'], sgn((r - w) * 100, 2) + '%', tone(r - w)) +
        fig(L, ['經濟利潤 = (ROIC − WACC) × 投入資本', 'Economic profit = (ROIC − WACC) × invested capital'], sgn((r - w) * ic, 1), tone(r - w));
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
  };

  /* ropt: a project with an option to abandon after one year, valued from two scenarios.
     params: { i0, p (% chance of the good case), good, bad (year-1 value of the rest of the project in each case), sal (abandonment value), r (%) } */
  W.ropt = function (el, p, h) {
    const { L } = h;
    const id = nid();
    el.innerHTML = head(L, p) +
      `<div class="wf">${inp(L, id + '-i', ['今天的投資', 'Investment today'], d(p.i0, 100), '5', 'min="0"')}${inp(L, id + '-p', ['好情況的機率 %', 'Chance of the good case %'], d(p.p, 50), '5', 'min="0" max="100"')}${inp(L, id + '-g', ['好情況：一年後項目價值', 'Good case: project value in a year'], d(p.good, 160), '5')}${inp(L, id + '-b', ['差情況：一年後項目價值', 'Bad case: project value in a year'], d(p.bad, 60), '5')}${inp(L, id + '-s', ['一年後放棄可收回', 'Recovered by abandoning in a year'], d(p.sal, 80), '5', 'min="0"')}${inp(L, id + '-r', ['貼現率 %', 'Discount rate %'], d(p.r, 10), '0.5')}</div>
      <div class="wr" aria-live="polite"></div>`;
    function calc() {
      const i0 = val(el, id + '-i'), q = clamp(val(el, id + '-p'), 0, 100) / 100, g = val(el, id + '-g'), b = val(el, id + '-b'), s = Math.max(0, val(el, id + '-s')), r = val(el, id + '-r') / 100;
      const n0 = (q * g + (1 - q) * b) / (1 + r) - i0, n1 = (q * g + (1 - q) * Math.max(b, s)) / (1 + r) - i0;
      el.querySelector('.wr').innerHTML =
        fig(L, ['沒有放棄權的淨現值', 'NPV without the option to abandon'], sgn(n0, 2), tone(n0)) +
        fig(L, ['有放棄權的淨現值', 'NPV with the option to abandon'], sgn(n1, 2), tone(n1)) +
        fig(L, ['放棄權的價值', 'Value of the abandonment option'], fmt(n1 - n0, 2), n1 - n0 > 0.005 ? 'pos' : '') +
        fig(L, ['差情況下的決定', 'Decision in the bad case'], s > b ? L(['放棄項目，收回可回收的價值', 'Abandon and recover the salvage value']) : L(['繼續經營', 'Carry on']), 'sm');
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
  };

  /* wacc: the weighted average cost of capital from target weights and component costs.
     params: { wd, wp, we (weights %), rd (pre-tax cost of debt %), t (tax rate %), rp, re (%) } */
  W.wacc = function (el, p, h) {
    const { L } = h;
    const id = nid();
    el.innerHTML = head(L, p) +
      `<div class="wf">${inp(L, id + '-wd', ['債務比重 %', 'Weight of debt %'], d(p.wd, 40), '5', 'min="0" max="100"')}${inp(L, id + '-wp', ['優先股比重 %', 'Weight of preferred %'], d(p.wp, 10), '5', 'min="0" max="100"')}${inp(L, id + '-we', ['普通股比重 %', 'Weight of common equity %'], d(p.we, 50), '5', 'min="0" max="100"')}${inp(L, id + '-rd', ['稅前債務成本 %', 'Pre-tax cost of debt %'], d(p.rd, 6), '0.25')}${inp(L, id + '-t', ['邊際稅率 %', 'Marginal tax rate %'], d(p.t, 25), '1', 'min="0" max="90"')}${inp(L, id + '-rp', ['優先股成本 %', 'Cost of preferred %'], d(p.rp, 7), '0.25')}${inp(L, id + '-re', ['普通股成本 %', 'Cost of common equity %'], d(p.re, 11), '0.25')}</div>
      <div class="wr" aria-live="polite"></div><div class="hbs"></div><p class="wl"></p>`;
    function calc() {
      const wd = val(el, id + '-wd') / 100, wp = val(el, id + '-wp') / 100, we = val(el, id + '-we') / 100, rd = val(el, id + '-rd') / 100, t = clamp(val(el, id + '-t'), 0, 90) / 100, rp = val(el, id + '-rp') / 100, re = val(el, id + '-re') / 100;
      const ad = rd * (1 - t), cd = wd * ad, cp = wp * rp, ce = we * re, w = cd + cp + ce, tot = wd + wp + we;
      el.querySelector('.wr').innerHTML =
        fig(L, ['稅後債務成本 r<sub>d</sub>(1 − t)', 'After-tax cost of debt r<sub>d</sub>(1 − t)'], pc(ad * 100)) +
        fig(L, ['加權平均資本成本 WACC', 'Weighted average cost of capital (WACC)'], pc(w * 100), 'pos');
      el.querySelector('.hbs').innerHTML = hbars(L, [[['債務的貢獻', 'Debt contribution'], 0, cd * 100], [['優先股的貢獻', 'Preferred contribution'], cd * 100, cp * 100], [['普通股的貢獻', 'Equity contribution'], (cd + cp) * 100, ce * 100], [['＝ WACC', '= WACC'], 0, w * 100, 1]]);
      el.querySelector('.wl').innerHTML = Math.abs(tot - 1) > 1e-6 ? `<span class="vbad">${L([`比重合計是 ${fmt(tot * 100, 1)}%，應該是 100%。`, `The weights add up to ${fmt(tot * 100, 1)}%; they should total 100%.`])}</span>` : '';
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
  };

  /* mm: Modigliani–Miller: the cost of equity and the WACC as leverage rises, without and with corporate taxes.
     params: { r0 (cost of capital with no debt %), rd (%), t (%), de (debt-to-equity) } */
  W.mm = function (el, p, h) {
    const { L } = h;
    const id = nid();
    el.innerHTML = head(L, p) +
      `<div class="wf">${inp(L, id + '-0', ['沒有債務時的資本成本 r₀ %', 'Cost of capital with no debt r₀ %'], d(p.r0, 10), '0.25')}${inp(L, id + '-d', ['債務成本 r<sub>d</sub> %', 'Cost of debt r<sub>d</sub> %'], d(p.rd, 5), '0.25')}${inp(L, id + '-t', ['企業稅率 %', 'Corporate tax rate %'], d(p.t, 25), '1', 'min="0" max="90"')}</div>
      <label for="${id}-x" class="rg"><span>${L(['債務對股本比率 D/E', 'Debt-to-equity D/E'])} = <b data-de></b></span><input id="${id}-x" type="range" min="0" max="2" step="0.05" value="${d(p.de, 0.5)}"></label>
      <div class="wr" aria-live="polite"></div><div class="chw"></div>` +
      legend(L, [['k4', ['股本成本（沒有稅）', 'Cost of equity, no taxes']], ['k1', ['股本成本（有稅）', 'Cost of equity, with taxes']], ['k5', ['WACC（沒有稅）', 'WACC, no taxes']], ['k2', ['WACC（有稅）', 'WACC, with taxes']]]) +
      `<p class="note2">${L(['假設沒有交易成本和破產成本，而債務成本不隨槓桿改變；現實中槓桿過高時，財務困境成本會令 WACC 回升。', 'Assumes no transaction or bankruptcy costs and a cost of debt that does not change with leverage; in reality financial distress costs push the WACC back up at high leverage.'])}</p>`;
    function calc() {
      const r0 = val(el, id + '-0') / 100, rd = val(el, id + '-d') / 100, t = clamp(val(el, id + '-t'), 0, 90) / 100, de = clamp(val(el, id + '-x'), 0, 2);
      el.querySelector('[data-de]').textContent = fmt(de, 2);
      const re0 = (x) => r0 + (r0 - rd) * x, re1 = (x) => r0 + (r0 - rd) * (1 - t) * x, w1 = (x) => r0 * (1 - t * x / (1 + x));
      el.querySelector('.wr').innerHTML =
        fig(L, ['債務佔資本 D/V', 'Debt share of capital D/V'], pc(de / (1 + de) * 100, 1)) +
        fig(L, ['股本成本（沒有稅）', 'Cost of equity, no taxes'], pc(re0(de) * 100)) +
        fig(L, ['股本成本（有稅）', 'Cost of equity, with taxes'], pc(re1(de) * 100)) +
        fig(L, ['WACC（沒有稅）', 'WACC, no taxes'], pc(r0 * 100)) +
        fig(L, ['WACC（有稅）', 'WACC, with taxes'], pc(w1(de) * 100), 'pos');
      const xs = Array.from({ length: 41 }, (_, i) => i / 20);
      const yy = nice(0, re0(2) * 100 * 1.05, 4);
      el.querySelector('.chw').innerHTML = chart({ w: cw(el), x: [0, 2], y: [0, yy.hi], xt: [0, 0.5, 1, 1.5, 2], yt: yy.t, xf: (v) => fmt(v, 1), yf: (v) => fmt(v, 0) + '%', lines: [{ pts: xs.map((x) => [x, re0(x) * 100]), c: 'l4' }, { pts: xs.map((x) => [x, re1(x) * 100]), c: 'l1' }, { pts: [[0, r0 * 100], [2, r0 * 100]], c: 'l5' }, { pts: xs.map((x) => [x, w1(x) * 100]), c: 'l2' }], hy: [{ y: rd * 100 }], vx: [{ x: de }] });
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
    onWidth(el, calc);
  };

  /* ltv: unit economics of a subscription business: customer lifetime value against the cost of winning a customer.
     params: { arpu (monthly revenue per customer), gm (gross margin %), churn (% of customers lost a month), cac (acquisition cost), r (annual discount rate %) } */
  W.ltv = function (el, p, h) {
    const { L } = h;
    const id = nid();
    el.innerHTML = head(L, p) +
      `<div class="wf">${inp(L, id + '-a', ['每名客戶每月收入', 'Monthly revenue per customer'], d(p.arpu, 30), '1', 'min="0"')}${inp(L, id + '-g', ['毛利率 %', 'Gross margin %'], d(p.gm, 70), '1', 'min="0" max="100"')}${inp(L, id + '-c', ['每月流失率 %', 'Monthly churn %'], d(p.churn, 3), '0.25', 'min="0.1" max="100"')}${inp(L, id + '-k', ['取得一名客戶的成本', 'Cost to acquire a customer'], d(p.cac, 300), '10', 'min="0"')}${inp(L, id + '-r', ['年貼現率 %', 'Annual discount rate %'], d(p.r, 10), '0.5', 'min="0"')}</div>
      <div class="wr" aria-live="polite"></div>
      <p class="note2">${L(['客戶終身價值 = 每月毛利 ÷ (每月流失率 + 每月貼現率)，假設收入和流失率不變。', 'Lifetime value = monthly gross profit ÷ (monthly churn + monthly discount rate), assuming steady revenue and churn.'])}</p>`;
    function calc() {
      const a = Math.max(0, val(el, id + '-a')), g = clamp(val(el, id + '-g'), 0, 100) / 100, c = clamp(val(el, id + '-c'), 0.1, 100) / 100, k = Math.max(0, val(el, id + '-k')), i = Math.max(0, val(el, id + '-r')) / 1200;
      const m = a * g, ltv = m / (c + i), ratio = k > 0 ? ltv / k : NaN;
      el.querySelector('.wr').innerHTML =
        fig(L, ['每名客戶每月毛利', 'Monthly gross profit per customer'], money(m, 2)) +
        fig(L, ['平均客戶壽命（月）= 1 ÷ 流失率', 'Average customer life (months) = 1 ÷ churn'], fmt(1 / c, 1)) +
        fig(L, ['客戶終身價值 LTV', 'Customer lifetime value (LTV)'], money(ltv, 0)) +
        fig(L, ['LTV ÷ 取得成本', 'LTV ÷ acquisition cost'], fmt(ratio, 2), ratio >= 3 ? 'pos' : ratio < 1 ? 'neg' : '') +
        fig(L, ['收回取得成本所需月數', 'Months to earn back the acquisition cost'], m > 0 ? fmt(k / m, 1) : '—');
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
  };

  /* cumvote: how many directors a minority holder can elect under straight and cumulative voting,
     assuming every other share votes as one bloc.
     params: { shares (total shares voting), seats (directors to elect), own (shares the holder controls) } */
  W.cumvote = function (el, p, h) {
    const { L } = h;
    const id = nid();
    el.innerHTML = head(L, p) +
      `<div class="wf">${inp(L, id + '-s', ['投票的總股數', 'Total shares voting'], d(p.shares, 1000), '100', 'min="1"')}${inp(L, id + '-d', ['要選出的董事人數', 'Directors to elect'], d(p.seats, 5), '1', 'min="1" max="15"')}${inp(L, id + '-o', ['你控制的股數', 'Shares you control'], d(p.own, 300), '10', 'min="0"')}</div>
      <div class="wr" aria-live="polite"></div><div class="seatw"></div>
      <p class="note2">${L(['假設其餘股份全部一致投票。直接投票：每個董事席位分開投票，每股每席一票，所以過半數的一方贏得所有席位。累積投票：每股的票數等於席位數，可以集中投給一名候選人。', 'Assumes every other share votes as one bloc. Straight voting: each seat is voted on separately, one vote per share per seat, so a majority wins every seat. Cumulative voting: each share gets as many votes as there are seats, and they can all go to one candidate.'])}</p>`;
    function calc() {
      const S = Math.max(1, Math.round(val(el, id + '-s'))), D = clamp(Math.round(val(el, id + '-d')), 1, 15), o = clamp(Math.round(val(el, id + '-o')), 0, S);
      const straight = o * 2 > S ? D : 0;
      const cum = Math.min(D, Math.max(0, Math.ceil(o * (D + 1) / S) - 1));
      const need1 = Math.floor(S / (D + 1)) + 1;
      el.querySelector('.wr').innerHTML =
        fig(L, ['你的持股比例', 'Your share of the vote'], pc(o / S * 100, 1)) +
        fig(L, ['直接投票：可選出的董事', 'Straight voting: directors you elect'], fmt(straight, 0), straight ? 'pos' : 'neg') +
        fig(L, ['累積投票：可確保選出的董事', 'Cumulative voting: directors you can be sure of'], fmt(cum, 0), cum ? 'pos' : '') +
        fig(L, ['累積投票下選出一名董事所需股數', 'Shares needed for one seat under cumulative voting'], fmt(need1, 0) + ` (${pc(need1 / S * 100, 1)})`);
      const row = (lab, n) => `<div class="seatr"><span>${L(lab)}</span><span class="seats">${Array.from({ length: D }, (_, i) => `<i class="${i < n ? 'on' : ''}"></i>`).join('')}</span></div>`;
      el.querySelector('.seatw').innerHTML = row(['直接投票', 'Straight'], straight) + row(['累積投票', 'Cumulative'], cum);
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
  };
})();
