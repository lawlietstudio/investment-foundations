/*
  Canadian Securities Course calculators.
  Same conventions as widgets.js: each widget is a function (el, params, h) that draws into el;
  h holds the bilingual helpers L, B, T and tag. Number helpers come from IF.wk.
*/
(function () {
  'use strict';
  const IF = (window.IF = window.IF || {});
  const W = (IF.widgets = IF.widgets || {});
  const { fmt, sgn, tone, val, inp, fig, head } = IF.wk;

  let uid = 0;
  const nid = () => 'cs' + (++uid);
  const d = (v, x) => (v == null ? x : v);
  const pc = (x, k = 1) => (Number.isFinite(x) ? fmt(x, k) + '%' : '—');

  /* lfs: the Labour Force Survey measures from a few counts.
     params: { pop (population aged 15+), emp (employed), unemp (unemployed), in thousands } */
  W.lfs = function (el, p, h) {
    const { L } = h;
    const id = nid();
    el.innerHTML = head(L, p) +
      `<div class="wf">${inp(L, id + '-p', ['15 歲或以上人口（千人）', 'Population aged 15+ (thousands)'], d(p.pop, 33000), '100', 'min="0"')}${inp(L, id + '-e', ['就業人數（千人）', 'Employed (thousands)'], d(p.emp, 20900), '100', 'min="0"')}${inp(L, id + '-u', ['失業人數（千人）', 'Unemployed (thousands)'], d(p.unemp, 1500), '10', 'min="0"')}</div>
      <div class="wr" aria-live="polite"></div>
      <p class="note2">${L(['失業人數只包括沒有工作、但正在找工作並可以開始工作的人；不在勞動力之內的人（例如學生、退休人士和放棄找工作的人）不計算在內。示例數字。', 'The unemployed are only people without work who are looking for it and available to start; people outside the labour force, such as students, retirees and those who have given up looking, are not counted. Illustrative numbers.'])}</p>`;
    function calc() {
      const P = val(el, id + '-p'), E = val(el, id + '-e'), U = val(el, id + '-u');
      const LF = E + U;
      const bad = LF > P;
      el.querySelector('.wr').innerHTML =
        fig(L, ['勞動力 = 就業 + 失業', 'Labour force = employed + unemployed'], fmt(LF, 0)) +
        fig(L, ['參與率 = 勞動力 ÷ 人口', 'Participation rate = labour force ÷ population'], P ? pc(LF / P * 100) : '—') +
        fig(L, ['失業率 = 失業 ÷ 勞動力', 'Unemployment rate = unemployed ÷ labour force'], LF ? pc(U / LF * 100) : '—', U / LF > 0.07 ? 'neg' : '') +
        fig(L, ['就業率 = 就業 ÷ 人口', 'Employment rate = employed ÷ population'], P ? pc(E / P * 100) : '—') +
        (bad ? `<p class="neg">${L(['勞動力不可能大於人口，請檢查數字。', 'The labour force cannot exceed the population; check the numbers.'])}</p>` : '');
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
  };

  /* cpi: inflation from two readings of the consumer price index, and what a sum of money buys.
     params: { c0, c1 (index levels), amt } */
  W.cpi = function (el, p, h) {
    const { L } = h;
    const id = nid();
    el.innerHTML = head(L, p) +
      `<div class="wf">${inp(L, id + '-a', ['去年的消費物價指數', 'CPI a year ago'], d(p.c0, 160.0), '0.1', 'min="1"')}${inp(L, id + '-b', ['今年的消費物價指數', 'CPI now'], d(p.c1, 164.8), '0.1', 'min="1"')}${inp(L, id + '-m', ['一筆金額（元）', 'A sum of money ($)'], d(p.amt, 1000), '100', 'min="0"')}</div>
      <div class="wr" aria-live="polite"></div>
      <p class="note2">${L(['通脹率 = （今年指數 ÷ 去年指數）− 1。指數以某一年為 100。示例數字。', 'Inflation = (CPI now ÷ CPI a year ago) − 1. The index is set to 100 in a base year. Illustrative numbers.'])}</p>`;
    function calc() {
      const a = val(el, id + '-a'), b = val(el, id + '-b'), m = val(el, id + '-m');
      const inf = a > 0 ? b / a - 1 : NaN;
      el.querySelector('.wr').innerHTML =
        fig(L, ['過去一年的通脹率', 'Inflation over the year'], Number.isFinite(inf) ? sgn(inf * 100, 2) + '%' : '—', inf > 0.03 ? 'neg' : '') +
        fig(L, ['去年的這筆錢，今天要多少才買到同樣的東西', 'What last year’s sum costs today'], Number.isFinite(inf) ? fmt(m * (1 + inf), 2) : '—') +
        fig(L, ['這筆錢今天的購買力（以去年價格計）', 'Today’s buying power of the sum, in last year’s prices'], Number.isFinite(inf) ? fmt(m / (1 + inf), 2) : '—');
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
  };

  /* cadfx: what a move in the Canadian dollar does to an exporter and an importer.
     params: { usd (US$ of sales or purchases), r0, r1 (US$ per C$ before and after) } */
  W.cadfx = function (el, p, h) {
    const { L } = h;
    const id = nid();
    el.innerHTML = head(L, p) +
      `<div class="wf">${inp(L, id + '-u', ['以美元計的金額（US$）', 'Amount in US dollars (US$)'], d(p.usd, 1000000), '10000', 'min="0"')}${inp(L, id + '-a', ['之前：1 加元 = ? 美元', 'Before: C$1 = US$ ?'], d(p.r0, 0.74), '0.01', 'min="0.01"')}${inp(L, id + '-b', ['之後：1 加元 = ? 美元', 'After: C$1 = US$ ?'], d(p.r1, 0.70), '0.01', 'min="0.01"')}</div>
      <div class="wr" aria-live="polite"></div>
      <p class="note2">${L(['加元以 1 加元可換多少美元報價：數字上升是加元升值，下降是加元貶值。出口商把美元收入換回加元；進口商要用加元買美元付款。', 'The Canadian dollar is quoted as US dollars per C$1: a higher number means a stronger loonie, a lower one a weaker loonie. An exporter converts US-dollar sales into Canadian dollars; an importer buys US dollars with Canadian dollars to pay.'])}</p>`;
    function calc() {
      const u = val(el, id + '-u'), a = val(el, id + '-a'), b = val(el, id + '-b');
      const c0 = a > 0 ? u / a : NaN, c1 = b > 0 ? u / b : NaN;
      const ch = c1 - c0;
      const move = b > a ? ['加元升值', 'The loonie strengthened'] : b < a ? ['加元貶值', 'The loonie weakened'] : ['匯率不變', 'No change'];
      el.querySelector('.wr').innerHTML =
        fig(L, ['加元的變動', 'Change in the loonie'], a > 0 ? `${L(move)} ${sgn((b / a - 1) * 100, 1)}%` : '—', tone(b - a)) +
        fig(L, ['出口商收到的加元：之前 → 之後', 'Exporter’s C$ revenue: before → after'], `${fmt(c0, 0)} → ${fmt(c1, 0)}`) +
        fig(L, ['出口商收入的變動', 'Change for the exporter'], sgn(ch, 0), tone(ch)) +
        fig(L, ['進口商成本的變動（加元）', 'Change in the importer’s cost (C$)'], sgn(ch, 0), tone(-ch));
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
  };
  /* boc: the Bank of Canada's operating band around the policy rate, and how a change passes to a
     variable-rate borrower. params: { rate (policy rate %), loan ($), spread (% versus prime) } */
  W.boc = function (el, p, h) {
    const { L } = h;
    const id = nid();
    const base = d(p.rate, 2.75);
    el.innerHTML = head(L, p) +
      `<div class="wf">${inp(L, id + '-r', ['政策利率（隔夜利率目標）%', 'Policy rate (overnight target) %'], base, '0.25', 'min="0"')}${inp(L, id + '-l', ['浮息按揭結欠（元）', 'Variable-rate mortgage balance ($)'], d(p.loan, 500000), '10000', 'min="0"')}${inp(L, id + '-s', ['按揭利率 = 最優惠利率 + ?（%）', 'Mortgage rate = prime + ? (%)'], d(p.spread, -0.75), '0.05')}</div>
      <div class="wr" aria-live="polite"></div>
      <p class="note2">${L(['存款利率和銀行利率按 2025 年 1 月起的安排計算（政策利率 −0.05 和 +0.25 個百分點）。最優惠利率由各銀行自行決定；近年大型銀行通常把它定在政策利率加 2.20 個百分點，這裏照此計算。利息為一年的約數，未計還款令結欠減少。', 'The deposit rate and Bank Rate follow the arrangement in place since January 2025 (policy rate −0.05 and +0.25 percentage points). Each bank sets its own prime rate; in recent years the big banks have usually set it 2.20 points above the policy rate, as assumed here. Interest is a rough one-year figure that ignores repayments reducing the balance.'])}</p>`;
    function calc() {
      const r = val(el, id + '-r'), loan = val(el, id + '-l'), s = val(el, id + '-s');
      const prime = r + 2.2, mort = Math.max(0, prime + s);
      const mort0 = Math.max(0, base + 2.2 + s);
      const dInt = loan * (mort - mort0) / 100;
      el.querySelector('.wr').innerHTML =
        fig(L, ['存款利率（範圍下限）', 'Deposit rate (floor of the band)'], fmt(Math.max(0, r - 0.05), 2) + '%') +
        fig(L, ['銀行利率（範圍上限）', 'Bank Rate (top of the band)'], fmt(r + 0.25, 2) + '%') +
        fig(L, ['最優惠利率（約）', 'Prime rate (approx.)'], fmt(prime, 2) + '%') +
        fig(L, ['浮息按揭利率', 'Variable mortgage rate'], fmt(mort, 2) + '%') +
        fig(L, ['一年利息（約）', 'Interest for a year (approx.)'], fmt(loan * mort / 100, 0)) +
        fig(L, [`與政策利率 ${fmt(base, 2)}% 時相比`, `Versus a ${fmt(base, 2)}% policy rate`], sgn(dInt, 0), tone(-dInt));
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
  };
  /* tbill: a treasury bill's price from its yield, Canadian money market convention (365-day year).
     params: { face, days, y (% yield) } */
  W.tbill = function (el, p, h) {
    const { L } = h;
    const id = nid();
    el.innerHTML = head(L, p) +
      `<div class="wf">${inp(L, id + '-f', ['面值（到期收回，元）', 'Face value, paid at maturity ($)'], d(p.face, 100000), '1000', 'min="0"')}${inp(L, id + '-d', ['距離到期日數', 'Days to maturity'], d(p.days, 91), '1', 'min="1" max="366"')}${inp(L, id + '-y', ['孳息率 %', 'Yield %'], d(p.y, 2.6), '0.01', 'min="0"')}</div>
      <div class="wr" aria-live="polite"></div>
      <p class="note2">${L(['國庫券沒有票息，以低於面值的價格發行，到期收回面值，兩者之差就是利息。價格 = 面值 ÷（1 + 孳息率 × 日數 ÷ 365）。', 'Treasury bills pay no coupon: they are sold below face value and repaid at face at maturity, the difference being the interest. Price = face ÷ (1 + yield × days ÷ 365).'])}</p>`;
    function calc() {
      const f = val(el, id + '-f'), n = Math.max(1, val(el, id + '-d')), y = val(el, id + '-y') / 100;
      const pr = f / (1 + y * n / 365);
      el.querySelector('.wr').innerHTML =
        fig(L, ['現在要付的價格', 'Price paid now'], fmt(pr, 2)) +
        fig(L, ['每 100 元面值的價格', 'Price per $100 of face'], fmt(f ? pr / f * 100 : NaN, 4)) +
        fig(L, ['到期賺取的利息', 'Interest earned at maturity'], fmt(f - pr, 2), 'pos');
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
  };

  /* accr: accrued interest on a bond bought between coupon dates (actual days ÷ 365, as for Government of Canada bonds).
     params: { face, cpn (% a year), days (since the last coupon), price (quoted, per $100) } */
  W.accr = function (el, p, h) {
    const { L } = h;
    const id = nid();
    el.innerHTML = head(L, p) +
      `<div class="wf">${inp(L, id + '-f', ['面值（元）', 'Face value ($)'], d(p.face, 10000), '1000', 'min="0"')}${inp(L, id + '-c', ['票面利率（每年 %）', 'Coupon rate (% a year)'], d(p.cpn, 4), '0.125', 'min="0"')}${inp(L, id + '-d', ['距離上次付息的日數', 'Days since the last coupon'], d(p.days, 73), '1', 'min="0" max="184"')}${inp(L, id + '-p', ['報價（每 100 元面值）', 'Quoted price (per $100)'], d(p.price, 101.25), '0.01', 'min="0"')}</div>
      <div class="wr" aria-live="polite"></div>
      <p class="note2">${L(['債券每半年付息一次，全期利息歸付息日持有人。買家要補回賣家持有期間應得的利息（應計利息）。報價不含應計利息，買家實付 = 報價 × 面值 ÷ 100 + 應計利息。', 'The bond pays interest every six months to whoever holds it on the payment date, so the buyer repays the seller for the interest earned while the seller held it (accrued interest). Quotes exclude it: the buyer pays price × face ÷ 100 + accrued interest.'])}</p>`;
    function calc() {
      const f = val(el, id + '-f'), c = val(el, id + '-c') / 100, n = val(el, id + '-d'), pr = val(el, id + '-p');
      const ai = f * c * n / 365, clean = pr * f / 100;
      el.querySelector('.wr').innerHTML =
        fig(L, ['半年票息', 'Semi-annual coupon'], fmt(f * c / 2, 2)) +
        fig(L, ['應計利息 = 面值 × 票面利率 × 日數 ÷ 365', 'Accrued = face × coupon × days ÷ 365'], fmt(ai, 2)) +
        fig(L, ['按報價計的金額', 'Amount at the quoted price'], fmt(clean, 2)) +
        fig(L, ['買家實付總額', 'Total the buyer pays'], fmt(clean + ai, 2));
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
  };
  // price and modified duration of a semi-annual bond per $100 of face
  function bpx(cpn, n, y) {
    const k = Math.max(1, Math.round(n * 2)), c = cpn / 2, r = y / 200;
    let pr = 0, t = 0;
    for (let i = 1; i <= k; i++) { const cf = c + (i === k ? 100 : 0), pv = cf / Math.pow(1 + r, i); pr += pv; t += pv * i / 2; }
    return { pr, mod: (t / pr) / (1 + r) };
  }

  /* bshock: how two bonds' prices react to the same change in yields.
     params: { ca, na, cb, nb (coupon % and years of bonds A and B), y (% yield now), dy (bp change) } */
  W.bshock = function (el, p, h) {
    const { L } = h;
    const id = nid();
    el.innerHTML = head(L, p) +
      `<div class="wf">${inp(L, id + '-ca', ['債券甲：票面利率 %', 'Bond A: coupon %'], d(p.ca, 4), '0.25', 'min="0"')}${inp(L, id + '-na', ['債券甲：年期', 'Bond A: years'], d(p.na, 2), '0.5', 'min="0.5" max="40"')}${inp(L, id + '-cb', ['債券乙：票面利率 %', 'Bond B: coupon %'], d(p.cb, 4), '0.25', 'min="0"')}${inp(L, id + '-nb', ['債券乙：年期', 'Bond B: years'], d(p.nb, 30), '0.5', 'min="0.5" max="40"')}${inp(L, id + '-y', ['現時市場孳息率 %', 'Market yield now %'], d(p.y, 4), '0.1', 'min="0"')}${inp(L, id + '-d', ['孳息率變動（基點）', 'Change in yield (basis points)'], d(p.dy, 100), '25')}</div>
      <div class="wr" aria-live="polite"></div>
      <p class="note2">${L(['每半年付息，價格以每 100 元面值計。存續期估計的變動 ≈ −修正存續期 × 孳息率變動；孳息大幅變動時，實際價格變動會與估計有分別（凸性）。', 'Semi-annual coupons; prices per $100 of face. Estimated change from duration ≈ −modified duration × change in yield; for large yield moves the actual change differs from the estimate (convexity).'])}</p>`;
    function calc() {
      const y = val(el, id + '-y'), dy = val(el, id + '-d') / 100;
      const row = (c, n, name) => {
        const a = bpx(c, n, y), b = bpx(c, n, Math.max(0, y + dy));
        const ch = (b.pr / a.pr - 1) * 100;
        return fig(L, [`${name[0]}：價格 現時 → 變動後`, `${name[1]}: price now → after`], `${fmt(a.pr, 2)} → ${fmt(b.pr, 2)}`) +
          fig(L, [`${name[0]}：價格變動`, `${name[1]}: price change`], sgn(ch, 2) + '%', tone(ch)) +
          fig(L, [`${name[0]}：修正存續期（估計 ${sgn(-a.mod * dy, 2)}%）`, `${name[1]}: modified duration (estimate ${sgn(-a.mod * dy, 2)}%)`], fmt(a.mod, 2));
      };
      el.querySelector('.wr').innerHTML = row(val(el, id + '-ca'), val(el, id + '-na'), ['債券甲', 'Bond A']) + row(val(el, id + '-cb'), val(el, id + '-nb'), ['債券乙', 'Bond B']);
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
  };

  /* ycurve: the usual shapes of the yield curve, drawn from illustrative yields.
     params: { shape: 'normal' | 'flat' | 'inverted' | 'humped' } */
  W.ycurve = function (el, p, h) {
    const { L, T } = h;
    const TERMS = [0.25, 2, 5, 10, 30];
    const S = {
      normal: { n: ['正常（向上傾斜）', 'Normal (upward sloping)'], y: [2.6, 2.9, 3.2, 3.6, 4.0], d: ['長期孳息高於短期，是最常見的形狀；通常出現在經濟正常增長、預期利率平穩或溫和上升時。投資者借出較長時間，要求較高回報作補償。', 'Long-term yields above short-term: the most common shape, usually seen when the economy grows normally and rates are expected to hold or rise gently. Lending for longer earns a premium.'] },
      flat: { n: ['平坦', 'Flat'], y: [3.4, 3.4, 3.4, 3.45, 3.5], d: ['各年期的孳息差不多，常出現在由正常轉向倒掛、或由倒掛轉回正常的過渡期，反映市場對未來經濟方向不肯定。', 'Yields are about the same at every term, often during a shift from normal to inverted or back, reflecting uncertainty about where the economy is headed.'] },
      inverted: { n: ['倒掛（向下傾斜）', 'Inverted (downward sloping)'], y: [4.6, 4.0, 3.6, 3.4, 3.3], d: ['短期孳息高於長期，通常因為央行為壓抑通脹而大幅加息，而市場預期日後經濟轉弱、利率會回落。歷史上，倒掛的孳息曲線往往出現在經濟衰退之前。', 'Short-term yields above long-term, usually because the central bank has raised rates hard to fight inflation while markets expect a weaker economy and lower rates later. Historically, inverted curves have often come before recessions.'] },
      humped: { n: ['駝峰', 'Humped'], y: [3.0, 3.5, 3.7, 3.5, 3.3], d: ['中期孳息最高，短期和長期較低；比較少見，可能出現在市場預期利率短期上升、長期回落的時候。', 'Mid-term yields are highest, with short and long yields lower; less common, possibly when markets expect rates to rise in the near term and fall later.'] }
    };
    let cur = S[p.shape] ? p.shape : 'normal';
    function draw() {
      const s = S[cur];
      const W0 = 320, H0 = 170, x0 = 38, x1 = W0 - 12, y0 = 18, y1 = H0 - 30, lo = 2, hi = 5;
      const X = (i) => x0 + (x1 - x0) * i / (TERMS.length - 1), Y = (v) => y1 - (y1 - y0) * (v - lo) / (hi - lo);
      const pts = s.y.map((v, i) => `${X(i).toFixed(1)},${Y(v).toFixed(1)}`).join(' ');
      const grid = [2, 3, 4, 5].map((v) => `<line x1="${x0}" x2="${x1}" y1="${Y(v)}" y2="${Y(v)}" stroke="currentColor" stroke-opacity=".15"/><text x="${x0 - 6}" y="${Y(v) + 4}" text-anchor="end" font-size="11" fill="currentColor">${v}%</text>`).join('');
      const labs = TERMS.map((t, i) => `<text x="${X(i)}" y="${y1 + 16}" text-anchor="middle" font-size="11" fill="currentColor">${t < 1 ? T(['3 個月', '3 mo']) : T([`${t} 年`, `${t}y`])}</text>`).join('');
      const dots = s.y.map((v, i) => `<circle cx="${X(i)}" cy="${Y(v)}" r="3.5" fill="var(--g)"/>`).join('');
      el.innerHTML = head(L, p) +
        `<div class="seg" role="group">${Object.keys(S).map((k) => `<button type="button" data-k="${k}" aria-pressed="${k === cur}">${L(S[k].n)}</button>`).join('')}</div>
        <svg viewBox="0 0 ${W0} ${H0}" width="100%" role="img" aria-label="${T(['孳息曲線', 'Yield curve'])}: ${T(s.n)}" style="max-width:520px;display:block;margin:12px 0">${grid}${labs}<polyline points="${pts}" fill="none" stroke="var(--g)" stroke-width="2.5"/>${dots}</svg>
        <div class="det" aria-live="polite"><b>${L(s.n)}</b>${h.B(s.d[0], s.d[1])}</div>
        <p class="note2">${L(['示例孳息，並非實際數據。', 'Illustrative yields, not actual data.'])}</p>`;
      h.tag(el);
    }
    el.addEventListener('click', (e) => { const b = e.target.closest('button[data-k]'); if (!b) return; cur = b.dataset.k; draw(); const again = el.querySelector(`[data-k="${cur}"]`); if (again) again.focus(); });
    if (h.onLang) h.onLang(draw);
    draw();
  };
  /* rreset: a rate-reset preferred share's new dividend after its five-year reset.
     params: { par, r0 (% initial rate), spread (% reset spread), goc (% five-year Government of Canada yield at reset), px (market price) } */
  W.rreset = function (el, p, h) {
    const { L } = h;
    const id = nid();
    el.innerHTML = head(L, p) +
      `<div class="wf">${inp(L, id + '-p', ['面值（元）', 'Par value ($)'], d(p.par, 25), '1', 'min="1"')}${inp(L, id + '-r', ['首五年股息率 %', 'Initial rate for five years %'], d(p.r0, 5), '0.05', 'min="0"')}${inp(L, id + '-s', ['重設息差 %', 'Reset spread %'], d(p.spread, 2.5), '0.05', 'min="0"')}${inp(L, id + '-g', ['重設時的五年期加拿大政府債券孳息 %', 'Five-year Canada yield at reset %'], d(p.goc, 3), '0.05', 'min="0"')}${inp(L, id + '-m', ['重設後的市價（元）', 'Market price after reset ($)'], d(p.px, 22.5), '0.1', 'min="0.01"')}</div>
      <div class="wr" aria-live="polite"></div>
      <p class="note2">${L(['新股息率 = 重設時的五年期加拿大政府債券孳息 + 重設息差，固定五年，之後再重設。股息按面值計算；以市價計的股息孳息率 = 每年股息 ÷ 市價。', 'New rate = five-year Government of Canada yield at reset + reset spread, fixed for five years until the next reset. Dividends are on par value; yield at market price = annual dividend ÷ price.'])}</p>`;
    function calc() {
      const par = val(el, id + '-p'), r0 = val(el, id + '-r'), sp = val(el, id + '-s'), g = val(el, id + '-g'), px = val(el, id + '-m');
      const r1 = Math.max(0, g + sp), d0 = par * r0 / 100, d1 = par * r1 / 100;
      el.querySelector('.wr').innerHTML =
        fig(L, ['首五年每年股息', 'Annual dividend, first five years'], fmt(d0, 4)) +
        fig(L, ['重設後的股息率', 'Rate after the reset'], fmt(r1, 2) + '%', tone(r1 - r0)) +
        fig(L, ['重設後每年股息', 'Annual dividend after the reset'], fmt(d1, 4), tone(d1 - d0)) +
        fig(L, ['以市價計的股息孳息率', 'Dividend yield at the market price'], px > 0 ? fmt(d1 / px * 100, 2) + '%' : '—');
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
  };
  /* cmargin: buying shares on margin the Canadian way: the loan is a share of market value, and a
     margin call is the amount by which the debit exceeds the loan value now allowed.
     params: { n (shares), p0 (purchase price), m (% margin required), p1 (price now) } */
  W.cmargin = function (el, p, h) {
    const { L } = h;
    const id = nid();
    el.innerHTML = head(L, p) +
      `<div class="wf">${inp(L, id + '-n', ['股數', 'Shares'], d(p.n, 1000), '100', 'min="1"')}${inp(L, id + '-a', ['買入價（元）', 'Purchase price ($)'], d(p.p0, 20), '0.25', 'min="0.01"')}${inp(L, id + '-m', ['保證金比率 %', 'Margin required %'], d(p.m, 50), '5', 'min="0" max="100"')}${inp(L, id + '-b', ['現價（元）', 'Price now ($)'], d(p.p1, 16), '0.25', 'min="0"')}</div>
      <div class="wr" aria-live="polite"></div>
      <p class="note2">${L(['貸款價值 = 市值 × (1 − 保證金比率)。借款（借方結餘）超出現時貸款價值的部分，就是要補交的保證金。保證金比率會隨股價和證券類別改變，交易商亦可以要求更高的比率；這裏假設比率不變，並未計算利息。', 'Loan value = market value × (1 − margin rate). Any amount by which the loan (debit balance) exceeds the loan value now allowed must be paid in as margin. The rate can change with the share price and type of security, and dealers may require more; here it is held constant and interest is ignored.'])}</p>`;
    function calc() {
      const n = Math.max(0, val(el, id + '-n')), a = val(el, id + '-a'), m = Math.min(100, Math.max(0, val(el, id + '-m'))) / 100, b = val(el, id + '-b');
      const cost = n * a, debit = cost * (1 - m), dep = cost - debit;
      const mv = n * b, lv = mv * (1 - m), call = debit - lv, eq = mv - debit;
      const trig = m < 1 && n ? debit / (n * (1 - m)) : NaN;
      el.querySelector('.wr').innerHTML =
        fig(L, ['買入時要存入的保證金', 'Margin deposited at purchase'], fmt(dep, 2)) +
        fig(L, ['借款（借方結餘）', 'Loan (debit balance)'], fmt(debit, 2)) +
        fig(L, ['現時市值', 'Market value now'], fmt(mv, 2)) +
        fig(L, ['現時可借的貸款價值', 'Loan value now allowed'], fmt(lv, 2)) +
        fig(L, ['戶口淨值（市值 − 借款）', 'Equity (value − debit)'], fmt(eq, 2), tone(eq - dep)) +
        fig(L, call > 0.005 ? ['要補交的保證金', 'Margin call'] : ['剩餘的貸款價值（可再借）', 'Unused loan value (can be borrowed)'], fmt(Math.abs(call), 2), call > 0.005 ? 'neg' : 'pos') +
        fig(L, ['股價跌至多少開始要補倉', 'Price at which a margin call begins'], Number.isFinite(trig) ? fmt(trig, 2) : '—');
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
  };
  /* rights: the theoretical value of a right in a rights offering, before and after the ex-rights date.
     params: { m (share price), s (subscription price), n (rights needed per new share), hold (shares held) } */
  W.rights = function (el, p, h) {
    const { L } = h;
    const id = nid();
    el.innerHTML = head(L, p) +
      `<div class="wf">${inp(L, id + '-m', ['股價（元）', 'Share price ($)'], d(p.m, 24), '0.25', 'min="0"')}${inp(L, id + '-s', ['認購價（元）', 'Subscription price ($)'], d(p.s, 20), '0.25', 'min="0"')}${inp(L, id + '-n', ['每認購一股新股需要的認股權數目', 'Rights needed to buy one new share'], d(p.n, 4), '1', 'min="1"')}${inp(L, id + '-h', ['持有股數', 'Shares held'], d(p.hold, 400), '100', 'min="0"')}</div>
      <div class="wr" aria-live="polite"></div>
      <p class="note2">${L(['每持有一股獲發一份認股權。附權期間：認股權價值 = (股價 − 認購價) ÷ (所需數目 + 1)；除權後：認股權價值 = (除權股價 − 認購價) ÷ 所需數目。理論除權股價假設股價只因新股以折讓價發行而調整。', 'One right is issued per share held. Cum rights: value of a right = (share price − subscription price) ÷ (rights needed + 1); ex rights: value = (ex-rights price − subscription price) ÷ rights needed. The theoretical ex-rights price assumes the price adjusts only for the new shares sold at a discount.'])}</p>`;
    function calc() {
      const m = val(el, id + '-m'), sp = val(el, id + '-s'), n = Math.max(1, val(el, id + '-n')), hd = Math.max(0, val(el, id + '-h'));
      const cum = Math.max(0, (m - sp) / (n + 1));
      const ex = (n * m + sp) / (n + 1);
      const exv = Math.max(0, (ex - sp) / n);
      const newSh = Math.floor(hd / n);
      el.querySelector('.wr').innerHTML =
        fig(L, ['附權期間每份認股權的價值', 'Value of one right, cum rights'], fmt(cum, 2)) +
        fig(L, ['理論除權股價', 'Theoretical ex-rights price'], fmt(ex, 2)) +
        fig(L, ['除權後每份認股權的價值', 'Value of one right, ex rights'], fmt(exv, 2)) +
        fig(L, ['你可以認購的新股', 'New shares you can buy'], `${fmt(newSh, 0)} × ${fmt(sp, 2)} = ${fmt(newSh * sp, 2)}`) +
        fig(L, ['不行使而在市場賣出認股權的約值', 'About what selling all your rights fetches'], fmt(hd * cum, 2));
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
  };
  /* uw: what the issuer and the dealers get under a bought deal versus a best-efforts (agency) offering.
     params: { n (shares offered, millions), p (offering price), fee (underwriting fee, % of the offering price),
               sold (% of the shares sold at the offering price), p1 (price the rest is sold at in a bought deal) } */
  W.uw = function (el, p, h) {
    const { L } = h;
    const id = nid();
    el.innerHTML = head(L, p) +
      `<div class="wf">${inp(L, id + '-n', ['發行股數（百萬股）', 'Shares offered (millions)'], d(p.n, 10), '1', 'min="0"')}${inp(L, id + '-p', ['發行價（元）', 'Offering price ($)'], d(p.p, 15), '0.25', 'min="0"')}${inp(L, id + '-f', ['包銷費（佔發行價 %）', 'Underwriting fee (% of price)'], d(p.fee, 4), '0.25', 'min="0" max="20"')}${inp(L, id + '-s', ['以發行價售出的比例 %', 'Share sold at the offering price (%)'], d(p.sold, 70), '5', 'min="0" max="100"')}${inp(L, id + '-q', ['包銷時餘下股份的售價（元）', 'Price the rest fetches in a bought deal ($)'], d(p.p1, 13.5), '0.25', 'min="0"')}</div>
      <div class="cmp2" aria-live="polite"><div><p class="wt">${L(['包銷（bought deal）', 'Bought deal'])}</p><div class="wr" data-b="1"></div></div><div><p class="wt">${L(['代理（best efforts）', 'Best efforts'])}</p><div class="wr" data-e="1"></div></div></div>
      <p class="note2">${L(['包銷（bought deal）：交易商以發行價減包銷費買入全部股份，再轉售給投資者，賣不出的部分由交易商自己承擔。代理（best efforts）：交易商只盡力推銷，收取已售部分的佣金，賣不出的股份不會發行。示例數字，不計其他發行開支。', 'Bought deal: the dealers buy every share at the offering price less the fee and resell them, carrying any they cannot sell at that price. Best efforts: the dealers only try to sell, earn a commission on what they sell, and unsold shares are not issued. Illustrative numbers, before other issue costs.'])}</p>`;
    function calc() {
      const n = Math.max(0, val(el, id + '-n')), pr = Math.max(0, val(el, id + '-p'));
      const f = Math.min(20, Math.max(0, val(el, id + '-f'))) / 100;
      const s = Math.min(100, Math.max(0, val(el, id + '-s'))) / 100, p1 = Math.max(0, val(el, id + '-q'));
      const issuerBD = n * pr * (1 - f);
      const dealerBD = n * s * pr + n * (1 - s) * p1 - issuerBD;
      const issuerBE = n * s * pr * (1 - f);
      const dealerBE = n * s * pr * f;
      const m = (x) => `${fmt(x, 2)} ${L(['百萬元', 'M'])}`;
      el.querySelector('[data-b]').innerHTML =
        fig(L, ['發行人收到的淨額', 'Net proceeds to the issuer'], m(issuerBD)) +
        fig(L, ['交易商的盈虧', 'Dealers\u2019 profit or loss'], m(dealerBD), tone(dealerBD));
      el.querySelector('[data-e]').innerHTML =
        fig(L, ['發行人收到的淨額', 'Net proceeds to the issuer'], m(issuerBE)) +
        fig(L, ['交易商的佣金', 'Dealers\u2019 commission'], m(dealerBE), tone(dealerBE)) +
        fig(L, ['未能發行的股份', 'Shares left unissued'], `${fmt(n * (1 - s), 2)} ${L(['百萬股', 'M shares'])}`);
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
  };
})();
