/*
  CFA Level I · Financial Statement Analysis calculators.
  Same conventions as widgets.js: each widget is a function (el, params, h) that draws into el;
  h holds the bilingual helpers L, B, T and tag. Number and chart helpers come from IF.wk.
*/
(function () {
  'use strict';
  const IF = (window.IF = window.IF || {});
  const W = (IF.widgets = IF.widgets || {});
  const { fmt, sgn, tone, val, inp, fig, head, money, nice, chart, cw, onWidth, legend, segBtns, segClick, kf } = IF.wk;

  let uid = 0;
  const nid = () => 'g' + (++uid);
  const d = (v, x) => (v == null ? x : v);
  const pc = (x, k = 1) => fmt(x, k) + '%';
  const clamp = (x, lo, hi) => Math.max(lo, Math.min(hi, x));
  const num = (x, k = 0) => fmt(x, k);
  const cell = (T, id, v, step, lab) => `<input id="${id}" type="number" value="${v}" step="${step}" inputmode="decimal" aria-label="${T(lab)}">`;
  const row = (L, cells) => `<tr>${cells.map((c, i) => (i === 0 ? `<td>${L(c)}</td>` : `<td>${c}</td>`)).join('')}</tr>`;
  const ths = (L, labs) => `<thead><tr>${labs.map((x) => `<th>${L(x)}</th>`).join('')}</tr></thead>`;

  /* revrec: a bundled contract split among performance obligations by standalone selling price,
     with revenue, cash and the contract asset or liability as months pass.
     params: { price, items: [{ n:[zh,en], ssp, at (month delivered, point in time) | over (months, recognised evenly from month 0) }], pay: 'up'|'mo' } */
  W.revrec = function (el, p, h) {
    const { L, T } = h;
    const id = nid();
    const items = p.items || [{ n: ['手機', 'Handset'], ssp: 800, at: 0 }, { n: ['24 個月服務', '24 months of service'], ssp: 720, over: 24 }];
    const span = Math.max(1, ...items.map((x) => (x.over ? x.over : (x.at || 0))));
    let pay = p.pay || 'mo';
    el.innerHTML = head(L, p) +
      `<div class="wf">${inp(L, id + '-p', ['合約總價', 'Total contract price'], d(p.price, 1200), '10', 'min="0"')}</div>
      <div class="tw wrap"><table>${ths(L, [['履約責任', 'Obligation'], ['單獨售價', 'Standalone price'], ['分配價格', 'Allocated'], ['已確認', 'Recognised']])}<tbody>` +
      items.map((x, i) => `<tr><td>${L(x.n)}<br><small>${x.over ? L([`${x.over} 個月內平均確認`, `Evenly over ${x.over} months`]) : L([`第 ${x.at || 0} 個月交付時確認`, `On delivery in month ${x.at || 0}`])}</small></td><td>${cell(T, `${id}-s${i}`, x.ssp, '10', ['單獨售價', 'Standalone price'])}</td><td data-a="${i}"></td><td data-r="${i}"></td></tr>`).join('') +
      `</tbody></table></div>
      ${segBtns(L, 'pay', [['up', ['客戶一次過預付', 'Customer pays upfront']], ['mo', ['客戶按月平均付款', 'Customer pays monthly']]], pay)}
      <label for="${id}-m" class="rg"><span>${L(['合約開始後的月數', 'Months since the contract began'])} = <b data-m></b></span><input id="${id}-m" type="range" min="0" max="${span}" step="1" value="${d(p.m, 0)}"></label>
      <div class="wr" aria-live="polite"></div>
      <p class="note2">${L(['按單獨售價的比例分配交易價格：分配價格 = 合約總價 × 該項的單獨售價 ÷ 所有單獨售價之和。這裏的「第 m 個月」指第 m 個月完結時；按月付款時，客戶在每個月完結時付款。', 'The transaction price is allocated in proportion to standalone selling prices: allocated price = contract price × item’s standalone price ÷ sum of standalone prices. “Month m” means the end of month m; with monthly payment, the customer pays at the end of each month.'])}</p>`;
    function calc() {
      const P = Math.max(0, val(el, id + '-p')), m = clamp(Math.round(val(el, id + '-m')), 0, span);
      el.querySelector('[data-m]').textContent = m;
      const ssp = items.map((x, i) => Math.max(0, val(el, `${id}-s${i}`))), tot = ssp.reduce((a, b) => a + b, 0) || 1;
      let rec = 0;
      items.forEach((x, i) => {
        const a = P * ssp[i] / tot;
        const r = x.over ? a * Math.min(m, x.over) / x.over : (m >= (x.at || 0) ? a : 0);
        rec += r;
        el.querySelector(`[data-a="${i}"]`).textContent = fmt(a, 2);
        el.querySelector(`[data-r="${i}"]`).textContent = fmt(r, 2);
      });
      const cash = pay === 'up' ? P : P * m / span, gap = rec - cash;
      el.querySelector('.wr').innerHTML =
        fig(L, ['單獨售價之和', 'Sum of standalone prices'], fmt(tot, 0)) +
        fig(L, ['折扣（按比例分攤到各項）', 'Discount (shared pro rata)'], fmt(Math.max(0, tot - P), 0)) +
        fig(L, ['至今已確認的收入', 'Revenue recognised to date'], fmt(rec, 2)) +
        fig(L, ['至今收到的現金', 'Cash received to date'], fmt(cash, 2)) +
        fig(L, gap >= 0 ? ['合約資產（已確認未收款）', 'Contract asset (earned, not yet billed)'] : ['合約負債（已收款未確認）', 'Contract liability (paid, not yet earned)'], fmt(Math.abs(gap), 2), Math.abs(gap) < 0.005 ? '' : gap > 0 ? 'pos' : 'neg');
      h.tag(el);
    }
    el.addEventListener('input', calc);
    segClick(el, 'pay', (k) => { pay = k; calc(); });
    calc();
  };

  /* eps: basic and diluted earnings per share, adding potentially dilutive securities from the most dilutive and leaving out antidilutive ones.
     params: { ni, pd (all preferred dividends), waso, cpd (dividends on the convertible preferred, part of pd), cps (shares on conversion),
               cbi (interest on convertible bonds), t (%), cbs (shares on conversion), on (options), ok (exercise price), op (average market price) } */
  W.eps = function (el, p, h) {
    const { L } = h;
    const id = nid();
    const f = [['ni', ['淨利潤', 'Net income'], 2400, '50'], ['pd', ['全部優先股息', 'All preferred dividends'], 200, '10'], ['waso', ['加權平均普通股數', 'Weighted average common shares'], 1000, '10'],
      ['cpd', ['其中：可轉換優先股的股息', 'Of which: on convertible preferred'], 120, '10'], ['cps', ['可轉換優先股轉換後的股數', 'Shares if the preferred converts'], 100, '10'],
      ['cbi', ['可轉換債券的利息開支', 'Interest on convertible bonds'], 300, '10'], ['t', ['稅率 %', 'Tax rate %'], 25, '1'], ['cbs', ['可轉換債券轉換後的股數', 'Shares if the bonds convert'], 150, '10'],
      ['on', ['認股期權數目', 'Options outstanding'], 100, '10'], ['ok', ['行使價', 'Exercise price'], 20, '1'], ['op', ['期內平均股價', 'Average share price'], 25, '1']];
    el.innerHTML = head(L, p) +
      `<div class="wf">${f.map(([k, lab, def, st]) => inp(L, `${id}-${k}`, lab, d(p[k], def), st, 'min="0"')).join('')}</div>
      <div class="wr" aria-live="polite"></div>
      <div class="tw wrap"><table>${ths(L, [['證券', 'Security'], ['每股增量盈利 = 加回盈利 ÷ 增加股數', 'Incremental EPS = earnings added ÷ shares added'], ['攤薄？', 'Dilutive?']])}<tbody data-t="1"></tbody></table></div>
      <p class="note2">${L(['期權以庫藏股法計算：增加股數 = 期權數目 − 期權數目 × 行使價 ÷ 平均股價；平均股價不高於行使價時，期權有反攤薄作用，不計入。各證券按每股增量盈利由低至高逐一加入，只有令每股盈利下降的才計入攤薄每股盈利。', 'Options use the treasury stock method: added shares = options − options × exercise price ÷ average price; if the average price is not above the exercise price the options are antidilutive and left out. Securities are added from the lowest incremental EPS up, and only those that lower EPS count in diluted EPS.'])}</p>`;
    function calc() {
      const v = {}; f.forEach(([k]) => { v[k] = Math.max(0, val(el, `${id}-${k}`)); });
      const t = clamp(v.t, 0, 100) / 100, sh = Math.max(1e-9, v.waso);
      const basic = (v.ni - v.pd) / sh;
      const inc = v.op > v.ok && v.op > 0 ? v.on - v.on * v.ok / v.op : 0;
      const secs = [
        { n: ['可轉換優先股', 'Convertible preferred'], a: Math.min(v.cpd, v.pd), s: v.cps },
        { n: ['可轉換債券', 'Convertible bonds'], a: v.cbi * (1 - t), s: v.cbs },
        { n: ['認股期權', 'Options'], a: 0, s: inc }
      ].map((x) => ({ ...x, e: x.s > 0 ? x.a / x.s : Infinity }));
      let num0 = v.ni - v.pd, den = sh, cur = num0 / den;
      secs.slice().sort((a, b) => a.e - b.e).forEach((x) => {
        if (x.s > 0 && x.e < cur) { num0 += x.a; den += x.s; cur = num0 / den; x.used = true; }
      });
      el.querySelector('.wr').innerHTML =
        fig(L, ['基本每股盈利', 'Basic EPS'], fmt(basic, 2)) +
        fig(L, ['攤薄每股盈利', 'Diluted EPS'], fmt(cur, 2), cur < basic - 1e-9 ? 'neg' : '') +
        fig(L, ['期權的增加股數', 'Shares added by options'], fmt(inc, 1));
      el.querySelector('[data-t]').innerHTML = secs.map((x) => row(L, [x.n, `${fmt(x.a, 1)} ÷ ${fmt(x.s, 1)} = <b>${Number.isFinite(x.e) ? fmt(x.e, 2) : '—'}</b>`,
        `<b class="${x.used ? 'pos' : 'neg'}">${L(x.used ? ['是', 'Yes'] : ['否', 'No'])}</b>`])).join('');
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
  };

  /* cfoi: operating cash flow by the indirect method.
     params: { ni, da, gain (gain on asset sales; a loss is negative), dar, dinv, dpre, dap, dacc (increases during the year; a decrease is negative) } */
  W.cfoi = function (el, p, h) {
    const { L } = h;
    const id = nid();
    const f = [['ni', ['淨利潤', 'Net income'], 500], ['da', ['折舊和攤銷', 'Depreciation and amortisation'], 120], ['gain', ['出售資產的收益（虧損以負數輸入）', 'Gain on asset sales (enter a loss as negative)'], 30],
      ['dar', ['應收帳款增加', 'Increase in receivables'], 60], ['dinv', ['存貨增加', 'Increase in inventory'], -20], ['dpre', ['預付費用增加', 'Increase in prepaid expenses'], 5],
      ['dap', ['應付帳款增加', 'Increase in payables'], 40], ['dacc', ['應計負債增加', 'Increase in accrued liabilities'], -15]];
    el.innerHTML = head(L, p) +
      `<div class="wf">${f.map(([k, lab, def]) => inp(L, `${id}-${k}`, lab, d(p[k], def), '5')).join('')}</div>
      <div class="tw wrap"><table>${ths(L, [['項目', 'Item'], ['調整', 'Adjustment']])}<tbody data-t="1"></tbody></table></div>
      <div class="wr" aria-live="polite"></div>
      <p class="note2">${L(['營運資產（應收帳款、存貨、預付費用）增加會減少現金，所以要減去；營運負債（應付帳款、應計負債）增加代表遲些才付現金，所以要加回。減少時方向相反。', 'An increase in operating assets (receivables, inventory, prepaid expenses) uses cash, so subtract it; an increase in operating liabilities (payables, accruals) means cash is paid later, so add it back. Decreases work the other way.'])}</p>`;
    function calc() {
      const v = {}; f.forEach(([k]) => { v[k] = val(el, `${id}-${k}`); });
      const adj = [[['淨利潤', 'Net income'], v.ni], [['加：折舊和攤銷', 'Add: depreciation and amortisation'], v.da], [['減：出售資產的收益', 'Less: gain on asset sales'], -v.gain],
        [['應收帳款的變動', 'Change in receivables'], -v.dar], [['存貨的變動', 'Change in inventory'], -v.dinv], [['預付費用的變動', 'Change in prepaid expenses'], -v.dpre],
        [['應付帳款的變動', 'Change in payables'], v.dap], [['應計負債的變動', 'Change in accrued liabilities'], v.dacc]];
      const cfo = adj.reduce((a, x) => a + x[1], 0);
      el.querySelector('[data-t]').innerHTML = adj.map(([lab, x], i) => row(L, [lab, `<span class="${i ? tone(x) : ''}">${i ? sgn(x, 0) : fmt(x, 0)}</span>`])).join('') +
        `<tr><td class="hl">${L(['經營活動現金流', 'Cash flow from operating activities'])}</td><td class="hl">${fmt(cfo, 0)}</td></tr>`;
      el.querySelector('.wr').innerHTML =
        fig(L, ['經營活動現金流', 'Cash flow from operations'], fmt(cfo, 0), tone(cfo)) +
        fig(L, ['經營現金流 ÷ 淨利潤', 'Operating cash flow ÷ net income'], v.ni ? fmt(cfo / v.ni, 2) : '—');
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
  };

  /* cfod: operating cash flow by the direct method, from income statement lines and balance sheet changes.
     params: { rev, dar, dun (increase in unearned revenue), cogs, dinv, dap, wage, dwp, intx, dip, tax, dtp } */
  W.cfod = function (el, p, h) {
    const { L } = h;
    const id = nid();
    const f = [['rev', ['收入', 'Revenue'], 2000], ['dar', ['應收帳款增加', 'Increase in receivables'], 50], ['dun', ['預收收入增加', 'Increase in unearned revenue'], 10],
      ['cogs', ['銷貨成本', 'Cost of goods sold'], 1200], ['dinv', ['存貨增加', 'Increase in inventory'], 30], ['dap', ['應付帳款增加', 'Increase in payables'], 20],
      ['wage', ['薪金開支', 'Wage expense'], 300], ['dwp', ['應付薪金增加', 'Increase in wages payable'], 5], ['intx', ['利息開支', 'Interest expense'], 40],
      ['dip', ['應付利息增加', 'Increase in interest payable'], 0], ['tax', ['所得稅開支', 'Income tax expense'], 100], ['dtp', ['應付稅項增加', 'Increase in taxes payable'], -8]];
    el.innerHTML = head(L, p) +
      `<div class="wf">${f.map(([k, lab, def]) => inp(L, `${id}-${k}`, lab, d(p[k], def), '5')).join('')}</div>
      <div class="tw wrap"><table>${ths(L, [['現金項目', 'Cash item'], ['計算', 'Working'], ['金額', 'Amount']])}<tbody data-t="1"></tbody></table></div>
      <div class="wr" aria-live="polite"></div>`;
    function calc() {
      const v = {}; f.forEach(([k]) => { v[k] = val(el, `${id}-${k}`); });
      const rows = [
        [['向客戶收取的現金', 'Cash collected from customers'], [`${fmt(v.rev, 0)} − ${fmt(v.dar, 0)} + ${fmt(v.dun, 0)}`, `${fmt(v.rev, 0)} − ${fmt(v.dar, 0)} + ${fmt(v.dun, 0)}`], v.rev - v.dar + v.dun],
        [['支付給供應商的現金', 'Cash paid to suppliers'], [`−(${fmt(v.cogs, 0)} + ${fmt(v.dinv, 0)} − ${fmt(v.dap, 0)})`, `−(${fmt(v.cogs, 0)} + ${fmt(v.dinv, 0)} − ${fmt(v.dap, 0)})`], -(v.cogs + v.dinv - v.dap)],
        [['支付給員工的現金', 'Cash paid to employees'], [`−(${fmt(v.wage, 0)} − ${fmt(v.dwp, 0)})`, `−(${fmt(v.wage, 0)} − ${fmt(v.dwp, 0)})`], -(v.wage - v.dwp)],
        [['支付的利息', 'Interest paid'], [`−(${fmt(v.intx, 0)} − ${fmt(v.dip, 0)})`, `−(${fmt(v.intx, 0)} − ${fmt(v.dip, 0)})`], -(v.intx - v.dip)],
        [['支付的稅款', 'Taxes paid'], [`−(${fmt(v.tax, 0)} − ${fmt(v.dtp, 0)})`, `−(${fmt(v.tax, 0)} − ${fmt(v.dtp, 0)})`], -(v.tax - v.dtp)]];
      const cfo = rows.reduce((a, x) => a + x[2], 0);
      el.querySelector('[data-t]').innerHTML = rows.map(([lab, w, x]) => `<tr><td>${L(lab)}</td><td>${L(w)}</td><td class="${tone(x)}">${fmt(x, 0)}</td></tr>`).join('') +
        `<tr><td class="hl">${L(['經營活動現金流', 'Cash flow from operating activities'])}</td><td class="hl"></td><td class="hl">${fmt(cfo, 0)}</td></tr>`;
      el.querySelector('.wr').innerHTML = fig(L, ['經營活動現金流', 'Cash flow from operations'], fmt(cfo, 0), tone(cfo));
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
  };

  /* fcf: free cash flow to the firm and to equity from operating cash flow.
     params: { cfo, int (interest paid), t (%), capex (net investment in fixed capital), nb (net borrowing), ib (true if interest paid sits in operating cash flow) } */
  W.fcf = function (el, p, h) {
    const { L } = h;
    const id = nid();
    el.innerHTML = head(L, p) +
      `<div class="wf">${inp(L, id + '-c', ['經營活動現金流', 'Cash flow from operations'], d(p.cfo, 900), '10')}${inp(L, id + '-i', ['已付利息（已在經營現金流中扣除）', 'Interest paid (deducted in operating cash flow)'], d(p.int, 80), '5', 'min="0"')}${inp(L, id + '-t', ['稅率 %', 'Tax rate %'], d(p.t, 25), '1', 'min="0" max="100"')}${inp(L, id + '-k', ['固定資本投資淨額', 'Net investment in fixed capital'], d(p.capex, 400), '10')}${inp(L, id + '-b', ['借貸淨額（新借減還款）', 'Net borrowing (new debt less repayments)'], d(p.nb, 50), '10')}</div>
      <div class="wr" aria-live="polite"></div>
      <p class="note2">${L(['FCFF = 經營現金流 + 利息 × (1 − 稅率) − 固定資本投資；FCFE = 經營現金流 − 固定資本投資 + 借貸淨額。這裏假設利息已在經營現金流中扣除（US GAAP 的做法；IFRS 容許把已付利息列入融資活動）。', 'FCFF = CFO + interest × (1 − tax rate) − fixed capital investment; FCFE = CFO − fixed capital investment + net borrowing. This assumes interest was deducted in CFO, as US GAAP requires; IFRS also allows interest paid in financing activities.'])}</p>`;
    function calc() {
      const c = val(el, id + '-c'), i = Math.max(0, val(el, id + '-i')), t = clamp(val(el, id + '-t'), 0, 100) / 100, k = val(el, id + '-k'), b = val(el, id + '-b');
      const ff = c + i * (1 - t) - k, fe = c - k + b;
      el.querySelector('.wr').innerHTML =
        fig(L, ['稅後利息', 'After-tax interest'], fmt(i * (1 - t), 1)) +
        fig(L, ['公司自由現金流 FCFF', 'Free cash flow to the firm (FCFF)'], fmt(ff, 1), tone(ff)) +
        fig(L, ['股權自由現金流 FCFE', 'Free cash flow to equity (FCFE)'], fmt(fe, 1), tone(fe)) +
        fig(L, ['檢查：FCFF − 稅後利息 + 借貸淨額', 'Check: FCFF − after-tax interest + net borrowing'], fmt(ff - i * (1 - t) + b, 1));
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
  };

  /* invcost: cost of goods sold and ending inventory under FIFO, weighted average cost and LIFO (periodic).
     params: { layers: [[units, unit cost] … ] (the first is beginning inventory), sold, price } */
  W.invcost = function (el, p, h) {
    const { L, T } = h;
    const id = nid();
    const lay = p.layers || [[100, 10], [200, 12], [150, 13], [50, 15]];
    const nm = (i) => (i === 0 ? ['期初存貨', 'Opening stock'] : [`第 ${i} 批採購`, `Purchase ${i}`]);
    el.innerHTML = head(L, p) +
      `<div class="tw wrap"><table>${ths(L, [['批次', 'Layer'], ['數量（可改）', 'Units (edit)'], ['單位成本（可改）', 'Unit cost (edit)'], ['總成本', 'Total cost']])}<tbody>` +
      lay.map((x, i) => `<tr><td>${L(nm(i))}</td><td>${cell(T, `${id}-u${i}`, x[0], '10', ['數量', 'Units'])}</td><td>${cell(T, `${id}-c${i}`, x[1], '0.5', ['單位成本', 'Unit cost'])}</td><td data-tc="${i}"></td></tr>`).join('') +
      `</tbody></table></div>
      <div class="wf">${inp(L, id + '-s', ['期內售出的數量', 'Units sold in the period'], d(p.sold, 350), '10', 'min="0"')}${inp(L, id + '-p', ['每件售價', 'Selling price per unit'], d(p.price, 20), '0.5', 'min="0"')}</div>
      <div class="tw wrap"><table>${ths(L, [['', ''], ['FIFO', 'FIFO'], ['加權平均', 'Average cost'], ['LIFO', 'LIFO']])}<tbody data-t="1"></tbody></table></div>
      <div class="wr" aria-live="polite"></div>
      <p class="note2">${L(['定期盤存制：期末才計算銷貨成本。LIFO 只在 US GAAP 下容許，IFRS 不容許。LIFO 儲備 = FIFO 期末存貨 − LIFO 期末存貨。', 'Periodic inventory system: cost of goods sold is worked out at period end. LIFO is allowed only under US GAAP, not IFRS. LIFO reserve = FIFO ending inventory − LIFO ending inventory.'])}</p>`;
    function take(ls, q) { let c = 0; for (const [u, k] of ls) { const x = Math.min(u, q); c += x * k; q -= x; if (q <= 0) break; } return c; }
    function calc() {
      const ls = lay.map((x, i) => [Math.max(0, val(el, `${id}-u${i}`)), Math.max(0, val(el, `${id}-c${i}`))]);
      ls.forEach(([u, k], i) => { el.querySelector(`[data-tc="${i}"]`).textContent = fmt(u * k, 0); });
      const U = ls.reduce((a, x) => a + x[0], 0), C = ls.reduce((a, x) => a + x[0] * x[1], 0);
      const s = clamp(val(el, id + '-s'), 0, U), pr = Math.max(0, val(el, id + '-p')), rev = s * pr;
      const fifo = take(ls, s), lifo = take(ls.slice().reverse(), s), avg = U ? s * C / U : 0;
      const res = [fifo, avg, lifo].map((cg) => ({ cg, ei: C - cg, gp: rev - cg }));
      const tr = (lab, k, dd = 0) => row(L, [lab, ...res.map((x) => fmt(x[k], dd))]);
      el.querySelector('[data-t]').innerHTML = tr(['銷貨成本', 'Cost of goods sold'], 'cg') + tr(['期末存貨', 'Ending inventory'], 'ei') + tr(['毛利', 'Gross profit'], 'gp') +
        row(L, [['毛利率', 'Gross margin'], ...res.map((x) => (rev ? pc(x.gp / rev * 100) : '—'))]);
      el.querySelector('.wr').innerHTML =
        fig(L, ['可供銷售的商品成本', 'Cost of goods available for sale'], fmt(C, 0)) +
        fig(L, ['加權平均單位成本', 'Weighted average unit cost'], U ? fmt(C / U, 2) : '—') +
        fig(L, ['收入', 'Revenue'], fmt(rev, 0)) +
        fig(L, ['LIFO 儲備', 'LIFO reserve'], fmt(res[0].ei - res[2].ei, 0), res[0].ei - res[2].ei > 0 ? 'pos' : '');
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
  };

  /* dep: straight-line against double-declining-balance depreciation, with the carrying amount each year.
     params: { cost, res (residual value), life (years), mult (declining-balance multiple, 2 = double) } */
  W.dep = function (el, p, h) {
    const { L } = h;
    const id = nid();
    el.innerHTML = head(L, p) +
      `<div class="wf">${inp(L, id + '-c', ['資產成本', 'Cost of the asset'], d(p.cost, 10000), '500', 'min="0"')}${inp(L, id + '-r', ['剩餘價值', 'Residual value'], d(p.res, 1000), '100', 'min="0"')}${inp(L, id + '-n', ['可用年期', 'Useful life (years)'], d(p.life, 5), '1', 'min="1" max="20"')}${inp(L, id + '-m', ['遞減倍數（2 = 雙倍）', 'Declining-balance multiple (2 = double)'], d(p.mult, 2), '0.5', 'min="1" max="3"')}</div>
      <div class="chw"></div>` +
      legend(L, [['k2', ['直線法的帳面值', 'Carrying amount, straight-line']], ['k1', ['加速折舊法的帳面值', 'Carrying amount, declining balance']], ['k4', ['剩餘價值', 'Residual value']]]) +
      `<div class="tw"><table>${ths(L, [['年', 'Year'], ['直線法折舊', 'Straight-line'], ['直線法帳面值', 'SL carrying amount'], ['加速法折舊', 'Declining balance'], ['加速法帳面值', 'DB carrying amount']])}<tbody data-t="1"></tbody></table></div>
      <p class="note2">${L(['加速法每年折舊 = 倍數 ÷ 年期 × 年初帳面值，帳面值不會低於剩餘價值；最後一年的折舊是把帳面值降至剩餘價值所需的金額。', 'Declining balance: each year’s charge = multiple ÷ life × opening carrying amount, never taking it below the residual value; the last year’s charge brings the carrying amount down to the residual value.'])}</p>`;
    function calc() {
      const C = Math.max(0, val(el, id + '-c')), R = clamp(val(el, id + '-r'), 0, C), N = clamp(Math.round(val(el, id + '-n')), 1, 20), M = clamp(val(el, id + '-m'), 1, 3);
      const sl = (C - R) / N, rate = M / N;
      let bs = C, bd = C; const ptsS = [[0, C]], ptsD = [[0, C]], rows = [];
      for (let y = 1; y <= N; y++) {
        const dd = y === N ? bd - R : Math.min(bd * rate, bd - R);
        bs -= sl; bd -= dd; ptsS.push([y, bs]); ptsD.push([y, bd]);
        rows.push(`<tr><td>${y}</td><td>${fmt(sl, 0)}</td><td>${fmt(bs, 0)}</td><td>${fmt(dd, 0)}</td><td>${fmt(bd, 0)}</td></tr>`);
      }
      el.querySelector('[data-t]').innerHTML = rows.join('');
      const yy = nice(0, C || 1, 4);
      el.querySelector('.chw').innerHTML = chart({ w: cw(el), x: [0, N], y: [0, yy.hi], xt: Array.from({ length: N + 1 }, (_, i) => i).filter((i) => N <= 10 || i % 2 === 0), yt: yy.t, yf: kf,
        lines: [{ pts: [[0, R], [N, R]], c: 'l4' }, { pts: ptsS, c: 'l2' }, { pts: ptsD, c: 'l1' }], dots: ptsD.map(([x, y]) => ({ x, y, c: 'dt', r: 3.5 })) });
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
    onWidth(el, calc);
  };

  /* impair: impairment of a long-lived asset held for use under IFRS and US GAAP.
     params: { ca (carrying amount), und (undiscounted future cash flows), viu (value in use: their present value), fv (fair value), cts (costs to sell) } */
  W.impair = function (el, p, h) {
    const { L } = h;
    const id = nid();
    el.innerHTML = head(L, p) +
      `<div class="wf">${inp(L, id + '-a', ['帳面值', 'Carrying amount'], d(p.ca, 1000), '10', 'min="0"')}${inp(L, id + '-u', ['未來現金流（未折現）', 'Future cash flows (undiscounted)'], d(p.und, 1050), '10', 'min="0"')}${inp(L, id + '-v', ['使用價值（未來現金流的現值）', 'Value in use (their present value)'], d(p.viu, 880), '10', 'min="0"')}${inp(L, id + '-f', ['公允價值', 'Fair value'], d(p.fv, 860), '10', 'min="0"')}${inp(L, id + '-c', ['出售成本', 'Costs to sell'], d(p.cts, 20), '5', 'min="0"')}</div>
      <div class="cmp2"><div><p class="wt">IFRS</p><div class="wr" data-i="1"></div></div><div><p class="wt">US GAAP</p><div class="wr" data-u="1"></div></div></div>
      <p class="note2">${L(['IFRS：可收回金額 = 公允價值減出售成本與使用價值兩者中的較高者；帳面值高於可收回金額就要減值，日後情況好轉可以撥回。US GAAP：先做可收回性測試，未折現現金流低於帳面值才算減值，減值額 = 帳面值 − 公允價值；持作使用的資產減值後不可撥回。', 'IFRS: recoverable amount = the higher of fair value less costs to sell and value in use; impair if the carrying amount exceeds it, and reverse later if things improve. US GAAP: first a recoverability test, impaired only if undiscounted cash flows fall below the carrying amount; the loss = carrying amount − fair value, and for assets held for use it cannot be reversed.'])}</p>`;
    function calc() {
      const ca = Math.max(0, val(el, id + '-a')), und = Math.max(0, val(el, id + '-u')), viu = Math.max(0, val(el, id + '-v')), fv = Math.max(0, val(el, id + '-f')), cts = Math.max(0, val(el, id + '-c'));
      const rec = Math.max(fv - cts, viu), li = Math.max(0, ca - rec), bad = und < ca, lu = bad ? Math.max(0, ca - fv) : 0;
      el.querySelector('[data-i]').innerHTML =
        fig(L, ['可收回金額', 'Recoverable amount'], fmt(rec, 0)) +
        fig(L, ['減值虧損', 'Impairment loss'], fmt(li, 0), li > 0 ? 'neg' : '') +
        fig(L, ['新帳面值', 'New carrying amount'], fmt(ca - li, 0));
      el.querySelector('[data-u]').innerHTML =
        fig(L, ['可收回性測試', 'Recoverability test'], L(bad ? ['未通過：要減值', 'Failed: impaired'] : ['通過：不用減值', 'Passed: no impairment']), bad ? 'neg sm' : 'pos sm') +
        fig(L, ['減值虧損', 'Impairment loss'], fmt(lu, 0), lu > 0 ? 'neg' : '') +
        fig(L, ['新帳面值', 'New carrying amount'], fmt(ca - lu, 0));
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
  };

  /* lease: a lessee's lease liability and right-of-use asset, and the expense pattern under IFRS 16 (and US GAAP finance leases)
     against a US GAAP operating lease.
     params: { pay (annual payment at year end), n (years), r (%) } */
  W.lease = function (el, p, h) {
    const { L } = h;
    const id = nid();
    el.innerHTML = head(L, p) +
      `<div class="wf">${inp(L, id + '-p', ['每年租金（年底支付）', 'Annual payment (at year end)'], d(p.pay, 10000), '500', 'min="0"')}${inp(L, id + '-n', ['租期（年）', 'Lease term (years)'], d(p.n, 5), '1', 'min="1" max="15"')}${inp(L, id + '-r', ['折現率 %', 'Discount rate %'], d(p.r, 6), '0.25', 'min="0"')}</div>
      <div class="wr" aria-live="polite"></div><div class="chw"></div>` +
      legend(L, [['k1', ['IFRS 16：折舊 + 利息', 'IFRS 16: depreciation + interest']], ['k2', ['US GAAP 經營租賃：直線租賃成本', 'US GAAP operating lease: straight-line cost']]]) +
      `<div class="tw"><table>${ths(L, [['年', 'Year'], ['期初租賃負債', 'Opening liability'], ['利息', 'Interest'], ['折舊', 'Depreciation'], ['IFRS 總開支', 'IFRS expense']])}<tbody data-t="1"></tbody></table></div>
      <p class="note2">${L(['開始時，租賃負債和使用權資產都等於租金的現值。兩種處理在整個租期的總開支相同，只是 IFRS 把開支提前。現金流量表方面，IFRS 把本金部分列入融資活動；US GAAP 經營租賃的租金全數列入經營活動。', 'At the start, the lease liability and the right-of-use asset both equal the present value of the payments. Total expense over the term is the same either way; IFRS just brings it forward. In the cash flow statement, IFRS puts the principal portion in financing; a US GAAP operating lease puts the whole payment in operating.'])}</p>`;
    function calc() {
      const P = Math.max(0, val(el, id + '-p')), N = clamp(Math.round(val(el, id + '-n')), 1, 15), r = Math.max(0, val(el, id + '-r')) / 100;
      const pv = r ? P * (1 - Math.pow(1 + r, -N)) / r : P * N, dep = pv / N;
      let bal = pv; const rows = [], ifr = [], opl = [];
      for (let y = 1; y <= N; y++) {
        const it = bal * r, cl = bal + it - P;
        rows.push(`<tr><td>${y}</td><td>${fmt(bal, 0)}</td><td>${fmt(it, 0)}</td><td>${fmt(dep, 0)}</td><td>${fmt(it + dep, 0)}</td></tr>`);
        ifr.push([y, it + dep]); opl.push([y, P]); bal = cl;
      }
      el.querySelector('[data-t]').innerHTML = rows.join('');
      el.querySelector('.wr').innerHTML =
        fig(L, ['開始時的租賃負債 = 使用權資產', 'Initial lease liability = right-of-use asset'], fmt(pv, 0)) +
        fig(L, ['第 1 年 IFRS 開支', 'Year 1 IFRS expense'], fmt(ifr[0][1], 0)) +
        fig(L, ['第 1 年經營租賃成本', 'Year 1 operating lease cost'], fmt(P, 0)) +
        fig(L, ['整個租期的總開支（兩者相同）', 'Total expense over the term (same for both)'], fmt(P * N, 0));
      const hi = Math.max(P, ifr[0][1]), lo = Math.min(P, ...ifr.map((x) => x[1])), yy = nice(Math.max(0, lo - (hi - lo) * 0.6), hi + (hi - lo) * 0.3 + 1, 4);
      el.querySelector('.chw').innerHTML = chart({ w: cw(el), x: [0.5, N + 0.5], y: [yy.lo, yy.hi], xt: Array.from({ length: N }, (_, i) => i + 1).filter((i) => N <= 10 || i % 2 === 1), yt: yy.t, yf: kf,
        lines: [{ pts: opl, c: 'l2' }, { pts: ifr, c: 'l1' }], dots: ifr.map(([x, y]) => ({ x, y, c: 'dt', r: 3.5 })) });
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
    onWidth(el, calc);
  };

  /* deftax: a deferred tax liability from faster tax depreciation, with current and deferred tax expense each year.
     params: { cost, life (book, straight-line), tlife (tax, straight-line, shorter), t (%), pbt (accounting profit before tax each year) } */
  W.deftax = function (el, p, h) {
    const { L } = h;
    const id = nid();
    el.innerHTML = head(L, p) +
      `<div class="wf">${inp(L, id + '-c', ['資產成本', 'Cost of the asset'], d(p.cost, 12000), '500', 'min="0"')}${inp(L, id + '-b', ['會計上的可用年期', 'Book useful life (years)'], d(p.life, 4), '1', 'min="1" max="12"')}${inp(L, id + '-x', ['稅務上的折舊年期', 'Tax depreciation life (years)'], d(p.tlife, 2), '1', 'min="1" max="12"')}${inp(L, id + '-t', ['稅率 %', 'Tax rate %'], d(p.t, 25), '1', 'min="0" max="100"')}${inp(L, id + '-p', ['每年稅前會計利潤', 'Accounting profit before tax each year'], d(p.pbt, 10000), '500')}</div>
      <div class="chw"></div>` +
      legend(L, [['k1', ['遞延稅項負債（年底）', 'Deferred tax liability (year end)']]]) +
      `<p class="wt" style="margin-top:14px">${L(['資產負債表：暫時性差異', 'Balance sheet: the temporary difference'])}</p>
      <div class="tw"><table>${ths(L, [['年', 'Year'], ['帳面值', 'Carrying amount'], ['稅基', 'Tax base'], ['暫時性差異', 'Temporary difference'], ['遞延稅項負債', 'Deferred tax liability']])}<tbody data-t="1"></tbody></table></div>
      <p class="wt">${L(['損益表：所得稅開支', 'Income statement: tax expense'])}</p>
      <div class="tw"><table>${ths(L, [['年', 'Year'], ['應課稅收入', 'Taxable income'], ['本期稅項', 'Current tax'], ['遞延稅項', 'Deferred tax'], ['所得稅開支', 'Income tax expense']])}<tbody data-u="1"></tbody></table></div>
      <p class="note2">${L(['兩種方法都以直線法折舊，只是年期不同。遞延稅項負債 = (帳面值 − 稅基) × 稅率；本期稅項 = 應課稅收入 × 稅率；所得稅開支 = 本期稅項 + 遞延稅項負債的變動。沒有永久差異時，所得稅開支每年都等於稅前會計利潤 × 稅率。', 'Both methods are straight-line, just over different lives. Deferred tax liability = (carrying amount − tax base) × tax rate; current tax = taxable income × tax rate; income tax expense = current tax + the change in the deferred tax liability. With no permanent differences, tax expense each year equals accounting profit before tax × the tax rate.'])}</p>`;
    function calc() {
      const C = Math.max(0, val(el, id + '-c')), B = clamp(Math.round(val(el, id + '-b')), 1, 12), X = clamp(Math.round(val(el, id + '-x')), 1, 12), t = clamp(val(el, id + '-t'), 0, 100) / 100, pbt = val(el, id + '-p');
      const N = Math.max(B, X), bd = C / B, td = C / X;
      let ca = C, tb = C, dtl0 = 0; const rows = [], rows2 = [], pts = [[0, 0]];
      for (let y = 1; y <= N; y++) {
        const b = y <= B ? bd : 0, x = y <= X ? td : 0;
        ca -= b; tb -= x;
        const ti = pbt + b - x, dtl = (ca - tb) * t, cur = ti * t, def = dtl - dtl0;
        rows.push(`<tr><td>${y}</td><td>${fmt(ca, 0)}</td><td>${fmt(tb, 0)}</td><td>${fmt(ca - tb, 0)}</td><td>${fmt(dtl, 0)}</td></tr>`);
        rows2.push(`<tr><td>${y}</td><td>${fmt(ti, 0)}</td><td>${fmt(cur, 0)}</td><td class="${tone(def)}">${sgn(def, 0)}</td><td>${fmt(cur + def, 0)}</td></tr>`);
        pts.push([y, dtl]); dtl0 = dtl;
      }
      el.querySelector('[data-t]').innerHTML = rows.join('');
      el.querySelector('[data-u]').innerHTML = rows2.join('');
      const top = Math.max(1, ...pts.map((q) => Math.abs(q[1]))), lo = Math.min(0, ...pts.map((q) => q[1])), yy = nice(lo, top, 4);
      el.querySelector('.chw').innerHTML = chart({ w: cw(el), x: [0, N], y: [yy.lo, yy.hi], xt: Array.from({ length: N + 1 }, (_, i) => i), yt: yy.t, yf: kf, zero: true,
        areas: [{ pts: [...pts, [N, 0]], c: 'a1' }], lines: [{ pts, c: 'l1' }], dots: pts.map(([x, y]) => ({ x, y, c: 'dt', r: 3.5 })) });
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
    onWidth(el, calc);
  };

  /* fsratio: the main activity, liquidity, solvency and profitability ratios from a compact set of statement figures.
     params: { rev, cogs, ebit, int, ni, ar, inv, ap, ca, cl, cash (cash and short-term investments), debt, ta, eq } */
  W.fsratio = function (el, p, h) {
    const { L } = h;
    const id = nid();
    const f = [['rev', ['收入', 'Revenue'], 5000], ['cogs', ['銷貨成本', 'Cost of goods sold'], 3000], ['ebit', ['經營利潤 EBIT', 'Operating profit (EBIT)'], 800], ['int', ['利息開支', 'Interest expense'], 100], ['ni', ['淨利潤', 'Net income'], 520],
      ['ar', ['應收帳款', 'Receivables'], 600], ['inv', ['存貨', 'Inventory'], 500], ['ap', ['應付帳款', 'Payables'], 400], ['ca', ['流動資產', 'Current assets'], 1600], ['cl', ['流動負債', 'Current liabilities'], 1000],
      ['cash', ['現金和短期投資', 'Cash and short-term investments'], 500], ['debt', ['總債務', 'Total debt'], 1500], ['ta', ['總資產', 'Total assets'], 4000], ['eq', ['股東權益', 'Shareholders’ equity'], 2000]];
    el.innerHTML = head(L, p) +
      `<div class="wf">${f.map(([k, lab, def]) => inp(L, `${id}-${k}`, lab, d(p[k], def), '10')).join('')}</div>
      <div class="rgrid" data-o="1"></div>
      <p class="note2">${L(['為簡化，資產負債表數字當作期內平均數。周轉日數以 365 日計；應付帳款周轉率以銷貨成本代替採購額。', 'For simplicity the balance sheet figures are treated as period averages. Days use 365; payables turnover uses cost of goods sold in place of purchases.'])}</p>`;
    function calc() {
      const v = {}; f.forEach(([k]) => { v[k] = val(el, `${id}-${k}`); });
      const q = (a, b) => (b ? a / b : NaN), x2 = (x) => fmt(x, 2), dd = (x) => fmt(x, 1), pp = (x) => pc(x * 100);
      const g = [
        [['營運效率', 'Activity'], [[['應收帳款周轉率', 'Receivables turnover'], x2(q(v.rev, v.ar))], [['應收帳款日數', 'Days of sales outstanding'], dd(365 / q(v.rev, v.ar))], [['存貨周轉率', 'Inventory turnover'], x2(q(v.cogs, v.inv))], [['存貨周轉日數', 'Days of inventory on hand'], dd(365 / q(v.cogs, v.inv))], [['應付帳款周轉率', 'Payables turnover'], x2(q(v.cogs, v.ap))], [['應付帳款日數', 'Days of payables'], dd(365 / q(v.cogs, v.ap))], [['總資產周轉率', 'Total asset turnover'], x2(q(v.rev, v.ta))]]],
        [['流動性', 'Liquidity'], [[['流動比率', 'Current ratio'], x2(q(v.ca, v.cl))], [['速動比率', 'Quick ratio'], x2(q(v.cash + v.ar, v.cl))], [['現金比率', 'Cash ratio'], x2(q(v.cash, v.cl))]]],
        [['償債能力', 'Solvency'], [[['債務對資產比率', 'Debt-to-assets'], pp(q(v.debt, v.ta))], [['債務對股本比率', 'Debt-to-equity'], pp(q(v.debt, v.eq))], [['財務槓桿比率', 'Financial leverage'], x2(q(v.ta, v.eq))], [['利息覆蓋率', 'Interest coverage'], x2(q(v.ebit, v.int))]]],
        [['盈利能力', 'Profitability'], [[['毛利率', 'Gross margin'], pp(q(v.rev - v.cogs, v.rev))], [['經營利潤率', 'Operating margin'], pp(q(v.ebit, v.rev))], [['淨利潤率', 'Net margin'], pp(q(v.ni, v.rev))], [['資產回報率 ROA', 'Return on assets'], pp(q(v.ni, v.ta))], [['股本回報率 ROE', 'Return on equity'], pp(q(v.ni, v.eq))]]]
      ];
      el.querySelector('[data-o]').innerHTML = g.map(([t, rs]) => `<div class="rcard"><p class="wt">${L(t)}</p><table><tbody>${rs.map(([lab, x]) => `<tr><td>${L(lab)}</td><td>${x}</td></tr>`).join('')}</tbody></table></div>`).join('');
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
  };

  /* dupont5: return on equity as the product of tax burden, interest burden, EBIT margin, asset turnover and financial leverage.
     params: { rev, ebit, ebt, ni, ta, eq } */
  W.dupont5 = function (el, p, h) {
    const { L } = h;
    const id = nid();
    el.innerHTML = head(L, p) +
      `<div class="wf">${inp(L, id + '-r', ['收入', 'Revenue'], d(p.rev, 5000), '50')}${inp(L, id + '-e', ['EBIT', 'EBIT'], d(p.ebit, 800), '10')}${inp(L, id + '-b', ['稅前利潤 EBT', 'Profit before tax (EBT)'], d(p.ebt, 700), '10')}${inp(L, id + '-n', ['淨利潤', 'Net income'], d(p.ni, 520), '10')}${inp(L, id + '-a', ['平均總資產', 'Average total assets'], d(p.ta, 4000), '50')}${inp(L, id + '-q', ['平均股東權益', 'Average equity'], d(p.eq, 2000), '50')}</div>
      <div class="wr" aria-live="polite"></div><p class="chain" aria-live="polite"></p>`;
    function calc() {
      const r = val(el, id + '-r'), e = val(el, id + '-e'), b = val(el, id + '-b'), n = val(el, id + '-n'), a = val(el, id + '-a'), q = val(el, id + '-q');
      const dv = (x, y) => (y ? x / y : NaN);
      const tb = dv(n, b), ib = dv(b, e), em = dv(e, r), at = dv(r, a), lv = dv(a, q), roe = tb * ib * em * at * lv;
      el.querySelector('.wr').innerHTML =
        fig(L, ['稅務負擔 = 淨利潤 ÷ EBT', 'Tax burden = NI ÷ EBT'], fmt(tb, 3)) +
        fig(L, ['利息負擔 = EBT ÷ EBIT', 'Interest burden = EBT ÷ EBIT'], fmt(ib, 3)) +
        fig(L, ['EBIT 利潤率 = EBIT ÷ 收入', 'EBIT margin = EBIT ÷ revenue'], pc(em * 100)) +
        fig(L, ['資產周轉率 = 收入 ÷ 平均資產', 'Asset turnover = revenue ÷ average assets'], fmt(at, 2)) +
        fig(L, ['財務槓桿 = 平均資產 ÷ 平均權益', 'Leverage = average assets ÷ average equity'], fmt(lv, 2)) +
        fig(L, ['股本回報率 ROE', 'Return on equity (ROE)'], pc(roe * 100), tone(roe));
      el.querySelector('.chain').innerHTML = `ROE = ${fmt(tb, 3)} × ${fmt(ib, 3)} × ${pc(em * 100)} × ${fmt(at, 2)} × ${fmt(lv, 2)} = <b>${pc(roe * 100)}</b>`;
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
  };

  /* fmodel: a five-year income statement forecast from a few drivers, with bear, base and bull revenue growth.
     params: { rev0 (last year's revenue), g (% growth, base case), sp (± points for bear and bull), gm (gross margin %), sf (fixed SG&A), sv (variable SG&A % of revenue), int, t (%) } */
  W.fmodel = function (el, p, h) {
    const { L } = h;
    const id = nid();
    let sc = 'base';
    el.innerHTML = head(L, p) +
      `<div class="wf">${inp(L, id + '-r', ['上一年收入', 'Last year’s revenue'], d(p.rev0, 1000), '50', 'min="0"')}${inp(L, id + '-g', ['基本情境的收入增長 %', 'Revenue growth, base case %'], d(p.g, 6), '0.5')}${inp(L, id + '-s', ['悲觀和樂觀情境的增長差距 ± %', 'Bear and bull case spread ± %'], d(p.sp, 6), '0.5', 'min="0"')}${inp(L, id + '-m', ['毛利率 %', 'Gross margin %'], d(p.gm, 40), '0.5')}${inp(L, id + '-f', ['固定銷售及行政開支', 'Fixed SG&amp;A'], d(p.sf, 150), '10', 'min="0"')}${inp(L, id + '-v', ['變動銷售及行政開支（佔收入 %）', 'Variable SG&amp;A (% of revenue)'], d(p.sv, 12), '0.5', 'min="0"')}${inp(L, id + '-i', ['利息開支', 'Interest expense'], d(p.int, 20), '5', 'min="0"')}${inp(L, id + '-t', ['稅率 %', 'Tax rate %'], d(p.t, 25), '1', 'min="0" max="100"')}</div>
      ${segBtns(L, 'sc', [['bear', ['悲觀', 'Bear']], ['base', ['基本', 'Base']], ['bull', ['樂觀', 'Bull']]], sc)}
      <div class="tw wrap"><table><thead data-h="1"></thead><tbody data-t="1"></tbody></table></div>
      <div class="wr" aria-live="polite"></div>
      <p class="note2">${L(['第 0 年是上一年的實際數字。固定開支不隨收入改變，所以收入變動時 EBIT 變動得更多，這就是經營槓桿。經營槓桿程度 = EBIT 的百分比變動 ÷ 收入的百分比變動。', 'Year 0 is last year’s actual. Fixed costs do not move with revenue, so EBIT changes by more than revenue: operating leverage. Degree of operating leverage = % change in EBIT ÷ % change in revenue.'])}</p>`;
    function calc() {
      const R0 = Math.max(0, val(el, id + '-r')), g0 = val(el, id + '-g'), spd = Math.max(0, val(el, id + '-s')), gm = val(el, id + '-m') / 100, sf = Math.max(0, val(el, id + '-f')), sv = Math.max(0, val(el, id + '-v')) / 100, it = Math.max(0, val(el, id + '-i')), t = clamp(val(el, id + '-t'), 0, 100) / 100;
      const g = (g0 + (sc === 'bear' ? -spd : sc === 'bull' ? spd : 0)) / 100;
      const ebitOf = (R) => R * gm - sf - R * sv;
      const yrs = [0, 1, 2, 3, 4, 5].map((y) => {
        const R = R0 * Math.pow(1 + g, y), gp = R * gm, sga = sf + R * sv, eb = gp - sga, ebt = eb - it, tax = Math.max(0, ebt) * t;
        return { R, gp, sga, eb, ebt, ni: ebt - tax };
      });
      const ks = [['R', ['收入', 'Revenue']], ['gp', ['毛利', 'Gross profit']], ['sga', ['銷售及行政開支', 'SG&amp;A']], ['eb', ['EBIT', 'EBIT']], ['ni', ['淨利潤', 'Net income']]];
      el.querySelector('[data-h]').innerHTML = `<tr><th>${L(['年', 'Year'])}</th>${ks.map(([, lab]) => `<th>${L(lab)}</th>`).join('')}</tr>`;
      el.querySelector('[data-t]').innerHTML = yrs.map((x, y) => `<tr><td>${y}</td>${ks.map(([k]) => `<td class="${x[k] < 0 ? 'neg' : ''}">${fmt(x[k], 0)}</td>`).join('')}</tr>`).join('');
      const e0 = ebitOf(R0), e1 = yrs[1].eb, dR = g, dE = e0 ? (e1 - e0) / Math.abs(e0) : NaN;
      el.querySelector('.wr').innerHTML =
        fig(L, ['第 1 年收入增長', 'Year 1 revenue growth'], sgn(dR * 100, 1) + '%', tone(dR)) +
        fig(L, ['第 1 年 EBIT 增長', 'Year 1 EBIT growth'], Number.isFinite(dE) ? sgn(dE * 100, 1) + '%' : '—', tone(dE)) +
        fig(L, ['經營槓桿程度', 'Degree of operating leverage'], dR && Number.isFinite(dE) ? fmt(dE / dR, 2) : '—') +
        fig(L, ['第 5 年 EBIT 利潤率', 'Year 5 EBIT margin'], yrs[5].R ? pc(yrs[5].eb / yrs[5].R * 100) : '—');
      h.tag(el);
    }
    el.addEventListener('input', calc);
    segClick(el, 'sc', (k) => { sc = k; calc(); });
    calc();
  };

  /* bondam: a bond issued at a discount or premium, carried at amortised cost with the effective interest method.
     params: { face, cpn (coupon %, paid annually), mkt (market rate at issue %), n (years) } */
  W.bondam = function (el, p, h) {
    const { L } = h;
    const id = nid();
    el.innerHTML = head(L, p) +
      `<div class="wf">${inp(L, id + '-f', ['面值', 'Face value'], d(p.face, 1000), '100', 'min="0"')}${inp(L, id + '-c', ['票面利率 %（每年付息）', 'Coupon rate % (paid annually)'], d(p.cpn, 5), '0.25', 'min="0"')}${inp(L, id + '-m', ['發行時的市場利率 %', 'Market rate at issue %'], d(p.mkt, 6), '0.25', 'min="0"')}${inp(L, id + '-n', ['年期', 'Years to maturity'], d(p.n, 5), '1', 'min="1" max="15"')}</div>
      <div class="wr" aria-live="polite"></div>
      <div class="tw"><table>${ths(L, [['年', 'Year'], ['期初帳面值', 'Opening carrying amount'], ['利息開支', 'Interest expense'], ['支付的票息', 'Coupon paid'], ['期末帳面值', 'Closing carrying amount']])}<tbody data-t="1"></tbody></table></div>
      <p class="note2">${L(['利息開支 = 期初帳面值 × 發行時的市場利率；票息 = 面值 × 票面利率。兩者的差額就是折讓（或溢價）的攤銷，令帳面值在到期時等於面值。', 'Interest expense = opening carrying amount × market rate at issue; coupon = face value × coupon rate. The difference is the amortisation of the discount (or premium), bringing the carrying amount to face value at maturity.'])}</p>`;
    function calc() {
      const F = Math.max(0, val(el, id + '-f')), c = Math.max(0, val(el, id + '-c')) / 100, m = Math.max(0, val(el, id + '-m')) / 100, N = clamp(Math.round(val(el, id + '-n')), 1, 15);
      const cp = F * c, pr = (m ? cp * (1 - Math.pow(1 + m, -N)) / m : cp * N) + F * Math.pow(1 + m, -N);
      let ca = pr, ti = 0; const rows = [];
      for (let y = 1; y <= N; y++) {
        const ie = ca * m, cl = ca + ie - cp;
        rows.push(`<tr><td>${y}</td><td>${fmt(ca, 2)}</td><td>${fmt(ie, 2)}</td><td>${fmt(cp, 2)}</td><td>${fmt(cl, 2)}</td></tr>`);
        ti += ie; ca = cl;
      }
      el.querySelector('[data-t]').innerHTML = rows.join('');
      const gap = pr - F;
      el.querySelector('.wr').innerHTML =
        fig(L, ['發行價（所得款項）', 'Issue price (proceeds)'], fmt(pr, 2)) +
        fig(L, gap < 0 ? ['折讓', 'Discount'] : ['溢價', 'Premium'], fmt(Math.abs(gap), 2), Math.abs(gap) < 0.005 ? '' : gap < 0 ? 'neg' : 'pos') +
        fig(L, ['整段年期的利息開支', 'Total interest expense over the life'], fmt(ti, 2)) +
        fig(L, ['整段年期支付的票息', 'Total coupons paid'], fmt(cp * N, 2));
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
  };
})();
