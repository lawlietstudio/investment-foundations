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
  /* ma: moving averages on an illustrative price path, with crossover signals.
     params: { short (days), long (days) } */
  W.ma = function (el, p, h) {
    const { L, T } = h;
    const id = nid();
    // a fixed, made-up path: a rise, a top, a fall and a recovery, with some noise
    const N = 160, px = [];
    let v = 40, seed = 7;
    const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647 - 0.5; };
    for (let i = 0; i < N; i++) {
      const drift = i < 55 ? 0.18 : i < 75 ? 0 : i < 115 ? -0.2 : 0.16;
      v = Math.max(5, v + drift + rnd() * 1.6);
      px.push(v);
    }
    const avg = (n) => px.map((_, i) => (i + 1 < n ? null : px.slice(i + 1 - n, i + 1).reduce((a, b) => a + b, 0) / n));
    el.innerHTML = head(L, p) +
      `<div class="wf">${inp(L, id + '-s', ['短期移動平均（日）', 'Short moving average (days)'], d(p.short, 10), '1', 'min="2" max="60"')}${inp(L, id + '-l', ['長期移動平均（日）', 'Long moving average (days)'], d(p.long, 40), '1', 'min="3" max="120"')}</div>
      <div class="ma-chart"></div>
      <div class="wr" aria-live="polite"></div>
      <p class="note2">${L(['示例價格走勢，並非真實股票。短期平均線向上穿越長期平均線（「黃金交叉」）常被視為買入訊號，向下穿越（「死亡交叉」）常被視為賣出訊號。移動平均線是落後指標：訊號一定在轉勢之後才出現，橫行市況中亦會產生很多錯誤訊號。', 'An illustrative price path, not a real stock. The short average crossing above the long one (a "golden cross") is often read as a buy signal, and crossing below (a "death cross") as a sell signal. Moving averages lag: signals always come after the turn, and sideways markets produce many false ones.'])}</p>`;
    function calc() {
      let a = Math.round(val(el, id + '-s')), b = Math.round(val(el, id + '-l'));
      a = Math.min(60, Math.max(2, a || 10)); b = Math.min(120, Math.max(3, b || 40));
      if (a >= b) b = Math.min(120, a + 1);
      const sa = avg(a), lb = avg(b);
      const W0 = 340, H0 = 180, x0 = 30, x1 = W0 - 8, y0 = 12, y1 = H0 - 22;
      const lo = Math.floor(Math.min(...px) / 5) * 5, hi = Math.ceil(Math.max(...px) / 5) * 5;
      const X = (i) => x0 + (x1 - x0) * i / (N - 1), Y = (q) => y1 - (y1 - y0) * (q - lo) / (hi - lo);
      const line = (arr) => arr.map((q, i) => (q == null ? '' : `${X(i).toFixed(1)},${Y(q).toFixed(1)}`)).filter(Boolean).join(' ');
      const marks = [];
      let last = null;
      for (let i = 1; i < N; i++) {
        if (sa[i - 1] == null || lb[i - 1] == null) continue;
        const was = sa[i - 1] - lb[i - 1], now = sa[i] - lb[i];
        if (was <= 0 && now > 0) { marks.push([i, 'up']); last = ['up', i]; }
        if (was >= 0 && now < 0) { marks.push([i, 'down']); last = ['down', i]; }
      }
      const grid = [lo, (lo + hi) / 2, hi].map((q) => `<line x1="${x0}" x2="${x1}" y1="${Y(q)}" y2="${Y(q)}" stroke="currentColor" stroke-opacity=".12"/><text x="${x0 - 4}" y="${Y(q) + 4}" text-anchor="end" font-size="10" fill="currentColor">${fmt(q, 0)}</text>`).join('');
      const dots = marks.map(([i, k]) => `<circle cx="${X(i).toFixed(1)}" cy="${Y(sa[i]).toFixed(1)}" r="4.5" fill="${k === 'up' ? 'var(--g)' : '#c0392b'}" stroke="var(--card)" stroke-width="1.5"/>`).join('');
      el.querySelector('.ma-chart').innerHTML =
        `<svg viewBox="0 0 ${W0} ${H0}" width="100%" role="img" aria-label="${T(['股價和移動平均線', 'Price and moving averages'])}" style="max-width:640px;display:block;margin:10px 0">${grid}
        <polyline points="${line(px)}" fill="none" stroke="currentColor" stroke-opacity=".45" stroke-width="1.2"/>
        <polyline points="${line(lb)}" fill="none" stroke="#b9770e" stroke-width="2"/>
        <polyline points="${line(sa)}" fill="none" stroke="var(--g)" stroke-width="2"/>${dots}</svg>
        <p class="note2" style="margin-top:0"><span style="color:var(--mute)">━</span> ${L(['股價', 'Price'])} · <span style="color:var(--g)">━</span> ${L([`${a} 日平均`, `${a}-day average`])} · <span style="color:#b9770e">━</span> ${L([`${b} 日平均`, `${b}-day average`])}</p>`;
      const ups = marks.filter((m) => m[1] === 'up').length, downs = marks.length - ups;
      el.querySelector('.wr').innerHTML =
        fig(L, ['黃金交叉（買入訊號）次數', 'Golden crosses (buy signals)'], fmt(ups, 0), 'pos') +
        fig(L, ['死亡交叉（賣出訊號）次數', 'Death crosses (sell signals)'], fmt(downs, 0), downs ? 'neg' : '') +
        fig(L, ['最近的訊號', 'Latest signal'], last ? `${L(last[0] === 'up' ? ['黃金交叉', 'Golden cross'] : ['死亡交叉', 'Death cross'])} · ${L(['第', 'day '])}${last[1] + 1}${L(['日', ''])}` : '—', 'sm');
      h.tag(el);
    }
    el.addEventListener('input', calc);
    if (h.onLang) h.onLang(calc);
    calc();
  };

  /* cliq: liquidity and risk (debt) ratios from a compact balance sheet and income statement, in $ millions.
     params: { ca, inv, cl, std (short-term debt, inside cl), ta, intang, ltd, eq (total equity), cfo, ebit, int } */
  W.cliq = function (el, p, h) {
    const { L } = h;
    const id = nid();
    const F = [
      ['ca', ['流動資產', 'Current assets'], 900], ['inv', ['存貨', 'Inventory'], 350], ['cl', ['流動負債', 'Current liabilities'], 500],
      ['std', ['短期債務（包括在流動負債內）', 'Short-term debt (part of current liabilities)'], 100], ['ta', ['總資產', 'Total assets'], 3000],
      ['intang', ['無形資產和商譽', 'Intangibles and goodwill'], 300], ['ltd', ['長期債務', 'Long-term debt'], 900], ['eq', ['股東權益', 'Shareholders\u2019 equity'], 1300],
      ['cfo', ['經營現金流', 'Operating cash flow'], 320], ['ebit', ['未計利息和稅項前盈利（EBIT）', 'Earnings before interest and taxes (EBIT)'], 360], ['int', ['利息開支', 'Interest expense'], 60]
    ];
    el.innerHTML = head(L, p) +
      `<div class="wf">${F.map(([k, lab, def]) => inp(L, id + '-' + k, [lab[0] + '（百萬元）', lab[1] + ' ($M)'], d(p[k], def), '10', 'min="0"')).join('')}</div>
      <div class="cmp2" aria-live="polite"><div><p class="wt">${L(['流動性', 'Liquidity'])}</p><div class="wr" data-a="1"></div></div><div><p class="wt">${L(['風險（債務）', 'Risk (debt)'])}</p><div class="wr" data-b="1"></div></div></div>
      <p class="note2">${L(['總債務 = 短期債務 + 長期債務。資產保障 = (總資產 − 無形資產 − (流動負債 − 短期債務)) ÷ 總債務，即每 1 元債務有多少有形資產支持。比率要與同業和公司過往比較才有意義。示例數字。', 'Total debt = short-term + long-term debt. Asset coverage = (total assets − intangibles − (current liabilities − short-term debt)) ÷ total debt: the tangible assets behind each $1 of debt. Ratios mean most when compared with peers and the company\u2019s own history. Illustrative numbers.'])}</p>`;
    function calc() {
      const g = {};
      F.forEach(([k]) => { g[k] = Math.max(0, val(el, id + '-' + k)); });
      const debt = g.std + g.ltd;
      const r = (a, b, k = 2) => (b > 0 ? fmt(a / b, k) : '—');
      const x = (a, b) => (b > 0 ? fmt(a / b, 2) + '×' : '—');
      const pct = (a, b) => (b > 0 ? fmt(a / b * 100, 1) + '%' : '—');
      el.querySelector('[data-a]').innerHTML =
        fig(L, ['營運資金（百萬元）', 'Working capital ($M)'], fmt(g.ca - g.cl, 0), tone(g.ca - g.cl)) +
        fig(L, ['流動比率', 'Current ratio'], x(g.ca, g.cl)) +
        fig(L, ['速動比率', 'Quick ratio'], x(g.ca - g.inv, g.cl)) +
        fig(L, ['經營現金流比率', 'Operating cash flow ratio'], x(g.cfo, g.cl));
      el.querySelector('[data-b]').innerHTML =
        fig(L, ['債務對股東權益', 'Debt-to-equity'], pct(debt, g.eq)) +
        fig(L, ['資產保障（每 1 元債務）', 'Asset coverage (per $1 of debt)'], debt > 0 ? '$' + r(g.ta - g.intang - (g.cl - g.std), debt) : '—') +
        fig(L, ['現金流對總債務', 'Cash flow to total debt'], pct(g.cfo, debt)) +
        fig(L, ['利息保障倍數', 'Interest coverage'], x(g.ebit, g.int));
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
  };

  /* cval: operating performance and value ratios, in $ millions except per-share figures.
     params: { rev, cogs, ebit, ni, pd (preferred dividends), inv, eq (common equity), sh (shares, millions), price, dps } */
  W.cval = function (el, p, h) {
    const { L } = h;
    const id = nid();
    const F = [
      ['rev', ['收入（百萬元）', 'Revenue ($M)'], 4000, '10'], ['cogs', ['銷售成本（百萬元）', 'Cost of sales ($M)'], 2600, '10'], ['ebit', ['EBIT（百萬元）', 'EBIT ($M)'], 360, '10'],
      ['ni', ['淨收入（百萬元）', 'Net income ($M)'], 220, '10'], ['pd', ['優先股股息（百萬元）', 'Preferred dividends ($M)'], 20, '1'], ['inv', ['存貨（百萬元）', 'Inventory ($M)'], 350, '10'],
      ['eq', ['普通股股東權益（百萬元）', 'Common equity ($M)'], 1150, '10'], ['sh', ['普通股數目（百萬股）', 'Common shares (millions)'], 100, '1'],
      ['price', ['股價（元）', 'Share price ($)'], 30, '0.5'], ['dps', ['每股股息（元）', 'Dividend per share ($)'], 0.8, '0.05']
    ];
    el.innerHTML = head(L, p) +
      `<div class="wf">${F.map(([k, lab, def, st]) => inp(L, id + '-' + k, lab, d(p[k], def), st, 'min="0"')).join('')}</div>
      <div class="cmp2" aria-live="polite"><div><p class="wt">${L(['營運表現', 'Operating performance'])}</p><div class="wr" data-a="1"></div></div><div><p class="wt">${L(['價值', 'Value'])}</p><div class="wr" data-b="1"></div></div></div>
      <p class="note2">${L(['每股盈利 = (淨收入 − 優先股股息) ÷ 普通股數目；普通股股本回報 = (淨收入 − 優先股股息) ÷ 普通股股東權益。這裏用期末數字簡化計算，實際分析常用期內平均數。示例數字。', 'EPS = (net income − preferred dividends) ÷ common shares; return on common equity = (net income − preferred dividends) ÷ common equity. Year-end figures are used here for simplicity; analysts often use averages for the period. Illustrative numbers.'])}</p>`;
    function calc() {
      const g = {};
      F.forEach(([k]) => { g[k] = Math.max(0, val(el, id + '-' + k)); });
      const earn = g.ni - g.pd, eps = g.sh > 0 ? earn / g.sh : NaN;
      const pct = (a, b) => (b > 0 && Number.isFinite(a) ? fmt(a / b * 100, 1) + '%' : '—');
      el.querySelector('[data-a]').innerHTML =
        fig(L, ['毛利率', 'Gross profit margin'], pct(g.rev - g.cogs, g.rev)) +
        fig(L, ['經營利潤率', 'Operating profit margin'], pct(g.ebit, g.rev)) +
        fig(L, ['淨利潤率', 'Net profit margin'], pct(g.ni, g.rev)) +
        fig(L, ['普通股股本回報', 'Return on common equity'], pct(earn, g.eq)) +
        fig(L, ['存貨周轉率', 'Inventory turnover'], g.inv > 0 ? fmt(g.cogs / g.inv, 2) + '×' : '—');
      el.querySelector('[data-b]').innerHTML =
        fig(L, ['每股盈利', 'Earnings per share'], Number.isFinite(eps) ? '$' + fmt(eps, 2) : '—', tone(eps)) +
        fig(L, ['市盈率', 'Price-earnings ratio'], eps > 0 ? fmt(g.price / eps, 1) + '×' : '—') +
        fig(L, ['股息率', 'Dividend yield'], pct(g.dps, g.price)) +
        fig(L, ['派息比率', 'Dividend payout ratio'], eps > 0 ? fmt(g.dps / eps * 100, 1) + '%' : '—') +
        fig(L, ['每股賬面價值', 'Book value per share'], g.sh > 0 ? '$' + fmt(g.eq / g.sh, 2) : '—') +
        fig(L, ['市賬率', 'Price-to-book'], g.sh > 0 && g.eq > 0 ? fmt(g.price / (g.eq / g.sh), 2) + '×' : '—');
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
  };
  /* expret: expected return and standard deviation of one investment from three economic scenarios.
     params: { p (probabilities %), r (returns %), three each: boom, normal, recession } */
  W.expret = function (el, p, h) {
    const { L } = h;
    const id = nid();
    const NAMES = [['經濟繁榮', 'Boom'], ['正常', 'Normal'], ['經濟衰退', 'Recession']];
    const P = p.p || [25, 50, 25], R = p.r || [22, 9, -12];
    el.innerHTML = head(L, p) +
      `<div class="tw"><table><thead><tr><th>${L(['情境', 'Scenario'])}</th><th>${L(['機會率 %', 'Probability %'])}</th><th>${L(['回報 %', 'Return %'])}</th></tr></thead><tbody>${NAMES.map((n, i) =>
        `<tr><td>${L(n)}</td><td><input type="number" id="${id}-p${i}" value="${P[i]}" step="5" min="0" max="100" aria-label="${h.T(n)} ${h.T(['機會率', 'probability'])}"></td><td><input type="number" id="${id}-r${i}" value="${R[i]}" step="1" aria-label="${h.T(n)} ${h.T(['回報', 'return'])}"></td></tr>`).join('')}</tbody></table></div>
      <div class="wr" aria-live="polite"></div>
      <p class="note2">${L(['預期回報 = Σ（機會率 × 回報）；標準差 = √Σ（機會率 × (回報 − 預期回報)²）。標準差越大，實際結果與預期的差距可能越大。示例數字。', 'Expected return = Σ(probability × return); standard deviation = √Σ(probability × (return − expected)²). The larger the standard deviation, the further results may stray from what is expected. Illustrative numbers.'])}</p>`;
    function calc() {
      const pr = [0, 1, 2].map((i) => Math.max(0, val(el, `${id}-p${i}`)) / 100), rt = [0, 1, 2].map((i) => val(el, `${id}-r${i}`));
      const tot = pr.reduce((a, b) => a + b, 0);
      const out = el.querySelector('.wr');
      if (Math.abs(tot - 1) > 0.001) {
        out.innerHTML = fig(L, ['機會率合計', 'Probabilities add up to'], fmt(tot * 100, 0) + '%', 'neg') + fig(L, ['提示', 'Note'], L(['三個機會率合計要等於 100%', 'The three probabilities must add up to 100%']), 'sm');
        h.tag(el);
        return;
      }
      const er = pr.reduce((a, q, i) => a + q * rt[i], 0);
      const sd = Math.sqrt(pr.reduce((a, q, i) => a + q * (rt[i] - er) ** 2, 0));
      out.innerHTML =
        fig(L, ['預期回報', 'Expected return'], pc(er, 2), tone(er)) +
        fig(L, ['標準差', 'Standard deviation'], pc(sd, 2)) +
        fig(L, ['大約三分之二機會的回報範圍（假設常態分佈）', 'Range about two-thirds of the time (if normal)'], `${pc(er - sd, 1)} ${L(['至', 'to'])} ${pc(er + sd, 1)}`, 'sm');
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
  };

  /* rebal: how a portfolio drifts from its target mix and the trades that bring it back.
     params: { v (starting value $), t (target % shares, bonds, cash), r (period returns %), band (± tolerance, % points) } */
  W.rebal = function (el, p, h) {
    const { L } = h;
    const id = nid();
    const NAMES = [['股票', 'Shares'], ['債券', 'Bonds'], ['現金', 'Cash']];
    const T0 = p.t || [60, 35, 5], R0 = p.r || [18, -2, 3];
    el.innerHTML = head(L, p) +
      `<div class="wf">${inp(L, id + '-v', ['組合起始價值（元）', 'Starting portfolio value ($)'], d(p.v, 500000), '10000', 'min="0"')}${inp(L, id + '-b', ['容許偏離（± 百分點）', 'Tolerance band (± percentage points)'], d(p.band, 5), '1', 'min="0" max="30"')}</div>
      <div class="tw"><table><thead><tr><th>${L(['資產類別', 'Asset class'])}</th><th>${L(['目標比重 %', 'Target %'])}</th><th>${L(['期內回報 %', 'Return %'])}</th></tr></thead><tbody>${NAMES.map((n, i) =>
        `<tr><td>${L(n)}</td><td><input type="number" id="${id}-t${i}" value="${T0[i]}" step="5" min="0" max="100" aria-label="${h.T(n)} ${h.T(['目標比重', 'target'])}"></td><td><input type="number" id="${id}-r${i}" value="${R0[i]}" step="1" aria-label="${h.T(n)} ${h.T(['回報', 'return'])}"></td></tr>`).join('')}</tbody></table></div>
      <div class="tw" data-o="1" aria-live="polite"></div>
      <p class="note2">${L(['重新平衡把組合帶回目標比重：賣出升幅較大、比重過高的資產，買入比重過低的資產。實際上要考慮交易成本和稅務（在非登記戶口賣出有升幅的資產會產生資本增值），所以很多經理只在比重超出容許範圍時才調整。示例數字。', 'Rebalancing brings the portfolio back to target: sell what has grown overweight and buy what is underweight. In practice trading costs and taxes matter (selling winners in a non-registered account realizes capital gains), so many managers act only when a weight leaves its band. Illustrative numbers.'])}</p>`;
    function calc() {
      const v = Math.max(0, val(el, id + '-v')), band = Math.max(0, val(el, id + '-b'));
      const t = [0, 1, 2].map((i) => Math.max(0, val(el, `${id}-t${i}`))), r = [0, 1, 2].map((i) => val(el, `${id}-r${i}`));
      const ts = t.reduce((a, b) => a + b, 0);
      const box = el.querySelector('[data-o]');
      if (Math.abs(ts - 100) > 0.001) {
        box.innerHTML = `<p class="note2"><b>${L(['目標比重合計要等於 100%', 'Target weights must add up to 100%'])}</b> (${fmt(ts, 0)}%)</p>`;
        h.tag(el);
        return;
      }
      const now = t.map((w, i) => v * w / 100 * (1 + r[i] / 100));
      const tot = now.reduce((a, b) => a + b, 0);
      let out = false;
      const rows = NAMES.map((n, i) => {
        const w = tot > 0 ? now[i] / tot * 100 : 0, dw = w - t[i], trade = tot * t[i] / 100 - now[i];
        if (Math.abs(dw) > band + 1e-9) out = true;
        return `<tr><td>${L(n)}</td><td>${fmt(now[i], 0)}</td><td>${fmt(w, 1)}%</td><td class="${tone(dw)}">${sgn(dw, 1)}</td><td class="${tone(trade)}">${trade >= 0 ? L(['買入 ', 'Buy ']) : L(['賣出 ', 'Sell '])}${fmt(Math.abs(trade), 0)}</td></tr>`;
      }).join('');
      box.innerHTML = `<table><thead><tr><th>${L(['資產類別', 'Asset class'])}</th><th>${L(['現值（元）', 'Value now ($)'])}</th><th>${L(['現時比重', 'Weight now'])}</th><th>${L(['偏離（百分點）', 'Drift (pts)'])}</th><th>${L(['回到目標的交易（元）', 'Trade to target ($)'])}</th></tr></thead><tbody>${rows}</tbody></table>
        <p class="note2"><b>${L(['組合總值', 'Portfolio value'])}：${fmt(tot, 0)}</b> · ${out ? `<span class="neg">${L(['有資產類別超出容許範圍，需要重新平衡。', 'At least one asset class is outside its band: time to rebalance.'])}</span>` : `<span class="pos">${L(['所有比重都在容許範圍內。', 'All weights are within their bands.'])}</span>`}</p>`;
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
  };
  /* navps: a mutual fund's net asset value per unit, and what a purchase with a front-end charge buys.
     params: { assets ($M), liab ($M), units (millions), buy ($), fe (front-end charge %) } */
  W.navps = function (el, p, h) {
    const { L } = h;
    const id = nid();
    el.innerHTML = head(L, p) +
      `<div class="wf">${inp(L, id + '-a', ['基金資產市值（百萬元）', 'Market value of fund assets ($M)'], d(p.assets, 505), '1', 'min="0"')}${inp(L, id + '-l', ['基金負債（百萬元）', 'Fund liabilities ($M)'], d(p.liab, 5), '0.5', 'min="0"')}${inp(L, id + '-u', ['已發行單位（百萬個）', 'Units outstanding (millions)'], d(p.units, 40), '0.5', 'min="0"')}${inp(L, id + '-b', ['投資金額（元）', 'Amount invested ($)'], d(p.buy, 10000), '500', 'min="0"')}${inp(L, id + '-f', ['前收費（%，可議價）', 'Front-end charge (%, negotiable)'], d(p.fe, 2), '0.5', 'min="0" max="9"')}</div>
      <div class="wr" aria-live="polite"></div>
      <p class="note2">${L(['每單位資產淨值（NAVPS）= (資產 − 負債) ÷ 已發行單位。前收費從投資金額中扣除，餘下的才以 NAVPS 購買單位；不收前收費的「免佣」基金把佣金計入較高的管理費。延遲銷售費（DSC）已在全國禁止。示例數字。', 'NAVPS = (assets − liabilities) ÷ units outstanding. A front-end charge comes out of the amount invested, and the rest buys units at NAVPS; no-load funds build dealer pay into higher fees instead. Deferred sales charges are now banned across Canada. Illustrative numbers.'])}</p>`;
    function calc() {
      const a = Math.max(0, val(el, id + '-a')), li = Math.max(0, val(el, id + '-l')), u = Math.max(0, val(el, id + '-u'));
      const b = Math.max(0, val(el, id + '-b')), f = Math.min(9, Math.max(0, val(el, id + '-f'))) / 100;
      const nav = u > 0 ? (a - li) / u : NaN;
      const fee = b * f, net = b - fee, units = nav > 0 ? net / nav : NaN;
      el.querySelector('.wr').innerHTML =
        fig(L, ['每單位資產淨值（NAVPS）', 'Net asset value per unit (NAVPS)'], Number.isFinite(nav) ? '$' + fmt(nav, 4) : '—') +
        fig(L, ['前收費（元）', 'Front-end charge ($)'], fmt(fee, 2)) +
        fig(L, ['實際投入基金的金額（元）', 'Amount actually invested ($)'], fmt(net, 2)) +
        fig(L, ['購入單位', 'Units bought'], Number.isFinite(units) ? fmt(units, 3) : '—');
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
  };

  /* etfcost: an ETF's premium or discount to NAV and the cost of a round trip.
     params: { nav, bid, ask, amt ($), mer (%), years } */
  W.etfcost = function (el, p, h) {
    const { L } = h;
    const id = nid();
    el.innerHTML = head(L, p) +
      `<div class="wf">${inp(L, id + '-n', ['每單位資產淨值（元）', 'NAV per unit ($)'], d(p.nav, 25.00), '0.01', 'min="0"')}${inp(L, id + '-b', ['買入價（bid，元）', 'Bid price ($)'], d(p.bid, 24.98), '0.01', 'min="0"')}${inp(L, id + '-a', ['賣出價（ask，元）', 'Ask price ($)'], d(p.ask, 25.03), '0.01', 'min="0"')}${inp(L, id + '-m', ['投資金額（元）', 'Amount invested ($)'], d(p.amt, 20000), '1000', 'min="0"')}${inp(L, id + '-e', ['管理費用比率 MER（%）', 'Management expense ratio (%)'], d(p.mer, 0.20), '0.05', 'min="0"')}${inp(L, id + '-y', ['持有年期', 'Years held'], d(p.years, 5), '1', 'min="0" max="50"')}</div>
      <div class="wr" aria-live="polite"></div>
      <p class="note2">${L(['買入時付賣出價（ask），賣出時收買入價（bid），兩者之差就是買賣差價。市價高於 NAV 是溢價，低於 NAV 是折讓；指定經紀商的增設和贖回機制通常令差距很小。這裏假設賣出時差價相同，MER 按每年平均資產計算，不計佣金。示例數字。', 'You pay the ask to buy and receive the bid to sell; the gap is the bid-ask spread. A market price above NAV is a premium, below it a discount; creation and redemption by designated brokers usually keep the gap small. This assumes the same spread when selling and the MER on average assets, before commissions. Illustrative numbers.'])}</p>`;
    function calc() {
      const nav = Math.max(0, val(el, id + '-n')), bid = Math.max(0, val(el, id + '-b')), ask = Math.max(0, val(el, id + '-a'));
      const amt = Math.max(0, val(el, id + '-m')), mer = Math.max(0, val(el, id + '-e')) / 100, yrs = Math.min(50, Math.max(0, val(el, id + '-y')));
      const mid = (bid + ask) / 2, prem = nav > 0 ? (mid / nav - 1) * 100 : NaN;
      const spreadPct = mid > 0 ? (ask - bid) / mid : NaN;
      const tradeCost = amt * spreadPct; // half on entry, half on exit
      const merCost = amt * (1 - Math.pow(1 - mer, yrs));
      el.querySelector('.wr').innerHTML =
        fig(L, ['相對 NAV 的溢價（+）或折讓（−）', 'Premium (+) or discount (−) to NAV'], Number.isFinite(prem) ? sgn(prem, 2) + '%' : '—', tone(-prem)) +
        fig(L, ['買賣差價', 'Bid-ask spread'], Number.isFinite(spreadPct) ? `${fmt(ask - bid, 2)} (${fmt(spreadPct * 100, 2)}%)` : '—') +
        fig(L, ['一買一賣的差價成本（元）', 'Spread cost of a round trip ($)'], Number.isFinite(tradeCost) ? fmt(tradeCost, 2) : '—') +
        fig(L, [`${fmt(yrs, 0)} 年的 MER 成本（約，元）`, `MER cost over ${fmt(yrs, 0)} years (approx., $)`], fmt(merCost, 2));
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
  };

  /* levetf: how daily resetting makes a leveraged or inverse ETF stray from a multiple of the index over several days.
     params: { lev (daily multiple, e.g. 2 or -1), path (daily index moves %) } */
  W.levetf = function (el, p, h) {
    const { L } = h;
    const id = nid();
    const path0 = p.path || [5, -6, 4, -5, 6, -4];
    el.innerHTML = head(L, p) +
      `<div class="wf">${inp(L, id + '-k', ['每日回報倍數（例如 2、3、−1、−2）', 'Daily multiple (e.g. 2, 3, −1, −2)'], d(p.lev, 2), '1', 'min="-3" max="3"')}<label for="${id}-p"><span>${L(['指數每日變動（%，以逗號分隔）', 'Daily index moves (%, comma-separated)'])}</span><input id="${id}-p" type="text" value="${path0.join(', ')}" autocomplete="off" spellcheck="false"></label></div>
      <div class="tw" data-o="1" aria-live="polite"></div>
      <p class="note2">${L(['槓桿和反向 ETF 每日重設，只追求「一日」回報的倍數。持有多於一日，複利效果會令累積回報偏離指數累積回報乘以倍數；市況反覆時尤其明顯。示例數字，不計費用。', 'Leveraged and inverse ETFs reset daily and aim only for a multiple of one day\u2019s return. Held longer, compounding makes their cumulative return stray from the multiple times the index\u2019s cumulative return, especially in choppy markets. Illustrative numbers, before fees.'])}</p>`;
    function calc() {
      const k = Math.max(-3, Math.min(3, val(el, id + '-k')));
      const raw = (el.querySelector('#' + id + '-p').value || '').split(/[,，\s]+/).map(Number).filter((x) => Number.isFinite(x)).slice(0, 20);
      let ix = 100, ef = 100;
      const rows = raw.map((m, i) => {
        ix *= 1 + m / 100;
        ef *= Math.max(0, 1 + k * m / 100);
        return `<tr><td>${L(['第 ', 'Day '])}${i + 1}${L([' 日', ''])}</td><td class="${tone(m)}">${sgn(m, 1)}%</td><td>${fmt(ix, 2)}</td><td>${fmt(ef, 2)}</td></tr>`;
      }).join('');
      const ir = ix - 100, er = ef - 100;
      el.querySelector('[data-o]').innerHTML = raw.length ? `<table><thead><tr><th>${L(['日子', 'Day'])}</th><th>${L(['指數變動', 'Index move'])}</th><th>${L(['指數（由 100 開始）', 'Index (from 100)'])}</th><th>${L([`${fmt(k, 0)} 倍 ETF`, `${fmt(k, 0)}× ETF`])}</th></tr></thead><tbody>${rows}</tbody></table>
        <div class="wr">${fig(L, ['指數累積回報', 'Index cumulative return'], sgn(ir, 2) + '%', tone(ir))}${fig(L, ['指數累積回報 × 倍數', 'Index return × multiple'], sgn(ir * k, 2) + '%', tone(ir * k))}${fig(L, ['ETF 實際累積回報', 'ETF actual cumulative return'], sgn(er, 2) + '%', tone(er))}</div>` :
        `<p class="note2">${L(['請輸入每日變動，例如 5, -6, 4', 'Enter daily moves, such as 5, -6, 4'])}</p>`;
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
  };

  /* lsexp: gross and net exposure of a long/short equity fund, and its result if the market moves.
     params: { nav ($M), long ($M), short ($M), bl, bs (betas of the long and short books), mkt (% market move) } */
  W.lsexp = function (el, p, h) {
    const { L } = h;
    const id = nid();
    el.innerHTML = head(L, p) +
      `<div class="wf">${inp(L, id + '-n', ['基金資產淨值（百萬元）', 'Fund NAV ($M)'], d(p.nav, 100), '5', 'min="1"')}${inp(L, id + '-l', ['好倉（百萬元）', 'Long positions ($M)'], d(p.long, 130), '5', 'min="0"')}${inp(L, id + '-s', ['淡倉（百萬元）', 'Short positions ($M)'], d(p.short, 70), '5', 'min="0"')}${inp(L, id + '-bl', ['好倉的貝他', 'Beta of the longs'], d(p.bl, 1.1), '0.1', 'min="0"')}${inp(L, id + '-bs', ['淡倉的貝他', 'Beta of the shorts'], d(p.bs, 1.2), '0.1', 'min="0"')}${inp(L, id + '-m', ['市場變動（%）', 'Market move (%)'], d(p.mkt, -10), '1', '')}</div>
      <div class="wr" aria-live="polite"></div>
      <p class="note2">${L(['總持倉 = 好倉 + 淡倉；淨持倉 = 好倉 − 淡倉。這裏只計算市場變動透過貝他帶來的盈虧，假設選股的超額回報為零，亦不計費用和融資成本。示例數字。', 'Gross exposure = longs + shorts; net exposure = longs − shorts. Only the market effect through beta is counted here, assuming no stock-picking gain, fees or financing costs. Illustrative numbers.'])}</p>`;
    function calc() {
      const nav = Math.max(1e-9, val(el, id + '-n')), lg = Math.max(0, val(el, id + '-l')), sh = Math.max(0, val(el, id + '-s'));
      const bl = Math.max(0, val(el, id + '-bl')), bs = Math.max(0, val(el, id + '-bs')), m = val(el, id + '-m') / 100;
      const pnl = lg * bl * m - sh * bs * m;
      const betaNet = (lg * bl - sh * bs) / nav;
      el.querySelector('.wr').innerHTML =
        fig(L, ['總持倉（佔 NAV）', 'Gross exposure (% of NAV)'], fmt((lg + sh) / nav * 100, 0) + '%') +
        fig(L, ['淨持倉（佔 NAV）', 'Net exposure (% of NAV)'], sgn((lg - sh) / nav * 100, 0) + '%') +
        fig(L, ['組合的淨貝他', 'Net beta of the fund'], fmt(betaNet, 2)) +
        fig(L, ['市場變動帶來的盈虧（百萬元）', 'Gain or loss from the market move ($M)'], sgn(pnl, 2), tone(pnl)) +
        fig(L, ['基金回報（只計市場因素）', 'Fund return (market effect only)'], sgn(pnl / nav * 100, 2) + '%', tone(pnl)) +
        fig(L, ['同期市場回報', 'Market return'], sgn(m * 100, 1) + '%', tone(m));
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
  };

  /* cef: a closed-end fund trading at a premium or discount to its NAV, and what that does to yield.
     params: { nav, price, dist (annual distribution per unit) } */
  W.cef = function (el, p, h) {
    const { L } = h;
    const id = nid();
    el.innerHTML = head(L, p) +
      `<div class="wf">${inp(L, id + '-n', ['每單位資產淨值（元）', 'NAV per unit ($)'], d(p.nav, 12.00), '0.1', 'min="0"')}${inp(L, id + '-p', ['市價（元）', 'Market price ($)'], d(p.price, 10.80), '0.1', 'min="0"')}${inp(L, id + '-d', ['每年分派（每單位，元）', 'Annual distribution per unit ($)'], d(p.dist, 0.72), '0.01', 'min="0"')}</div>
      <div class="wr" aria-live="polite"></div>
      <p class="note2">${L(['封閉式基金的單位數目固定，在交易所按供求定價，所以市價可以高於（溢價）或低於（折讓）資產淨值。以折讓價買入，同樣的分派相對買入價的收益率較高；但折讓可以持續甚至擴大。示例數字。', 'A closed-end fund has a fixed number of units priced by supply and demand on an exchange, so its price can sit above (premium) or below (discount) NAV. Buying at a discount gives a higher yield on the price paid for the same distribution, but discounts can persist or widen. Illustrative numbers.'])}</p>`;
    function calc() {
      const nav = Math.max(0, val(el, id + '-n')), pr = Math.max(0, val(el, id + '-p')), dist = Math.max(0, val(el, id + '-d'));
      const pd = nav > 0 ? (pr / nav - 1) * 100 : NaN;
      el.querySelector('.wr').innerHTML =
        fig(L, [pd < 0 ? '相對 NAV 的折讓' : '相對 NAV 的溢價', pd < 0 ? 'Discount to NAV' : 'Premium to NAV'], Number.isFinite(pd) ? fmt(Math.abs(pd), 2) + '%' : '—', pd < 0 ? 'pos' : pd > 0 ? 'neg' : '') +
        fig(L, ['以市價計的分派收益率', 'Distribution yield on price'], pr > 0 ? fmt(dist / pr * 100, 2) + '%' : '—') +
        fig(L, ['以 NAV 計的分派收益率', 'Distribution yield on NAV'], nav > 0 ? fmt(dist / nav * 100, 2) + '%' : '—');
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
  };

  /* segf: what a segregated fund contract pays at maturity or death under its guarantee.
     params: { dep (deposits $), g (guarantee %), mv (market value at maturity or death $) } */
  W.segf = function (el, p, h) {
    const { L } = h;
    const id = nid();
    el.innerHTML = head(L, p) +
      `<div class="wf">${inp(L, id + '-d', ['存入金額（元）', 'Deposits ($)'], d(p.dep, 100000), '5000', 'min="0"')}${inp(L, id + '-g', ['保證比率（75% 至 100%）', 'Guarantee (75% to 100%)'], d(p.g, 75), '5', 'min="75" max="100"')}${inp(L, id + '-m', ['到期或身故時的市值（元）', 'Market value at maturity or death ($)'], d(p.mv, 62000), '1000', 'min="0"')}</div>
      <div class="wr" aria-live="polite"></div>
      <p class="note2">${L(['獨立基金是保險合約：到期（一般最少 10 年）或身故時，受益人收到市值與保證金額兩者中的較高者，差額由保險公司補足。提款會按比例減少保證金額；部分合約可以「重設」，把保證鎖定在較高的市值。示例數字，不計費用和提款。', 'A segregated fund is an insurance contract: at maturity (usually at least 10 years) or death, the payout is the higher of market value and the guaranteed amount, with the insurer topping up any shortfall. Withdrawals reduce the guarantee proportionally, and some contracts allow resets that lock in a higher market value. Illustrative numbers, before fees and withdrawals.'])}</p>`;
    function calc() {
      const dep = Math.max(0, val(el, id + '-d')), g = Math.min(100, Math.max(75, val(el, id + '-g'))) / 100, mv = Math.max(0, val(el, id + '-m'));
      const ga = dep * g, pay = Math.max(ga, mv), top = Math.max(0, ga - mv);
      el.querySelector('.wr').innerHTML =
        fig(L, ['保證金額', 'Guaranteed amount'], fmt(ga, 0)) +
        fig(L, ['實際支付', 'Amount paid'], fmt(pay, 0)) +
        fig(L, ['保險公司補足的金額', 'Top-up paid by the insurer'], fmt(top, 0), top > 0 ? 'pos' : '') +
        fig(L, ['相對存入金額的回報', 'Return on deposits'], dep > 0 ? sgn((pay / dep - 1) * 100, 1) + '%' : '—', tone(pay - dep));
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
  };

  /* snote: the payoff of an index-linked note at maturity: participation, a cap, and either full principal protection or a buffer.
     params: { idx (% index change over the term), part (% participation), cap (% maximum return, 0 for none), kind ('ppn' | 'buffer'), buf (% buffer) } */
  W.snote = function (el, p, h) {
    const { L } = h;
    const id = nid();
    let kind = p.kind === 'buffer' ? 'buffer' : 'ppn';
    el.innerHTML = head(L, p) +
      `<div class="seg" role="group">${[['ppn', ['保本票據', 'Principal-protected']], ['buffer', ['緩衝票據', 'Buffered']]].map(([k, n]) => `<button type="button" data-k="${k}" aria-pressed="${k === kind}">${L(n)}</button>`).join('')}</div>
      <div class="wf">${inp(L, id + '-i', ['年期內指數變動（%）', 'Index change over the term (%)'], d(p.idx, 25), '5', '')}${inp(L, id + '-p', ['參與率（%）', 'Participation rate (%)'], d(p.part, 80), '5', 'min="0" max="300"')}${inp(L, id + '-c', ['回報上限（%，0 = 沒有上限）', 'Return cap (%, 0 = none)'], d(p.cap, 30), '5', 'min="0"')}${inp(L, id + '-b', ['緩衝（%，只適用緩衝票據）', 'Buffer (%, buffered notes only)'], d(p.buf, 15), '5', 'min="0" max="100"')}</div>
      <div class="wr" aria-live="polite"></div>
      <p class="note2">${L(['保本票據到期時最少取回本金；緩衝票據在指數下跌不多於緩衝時保本，跌幅超出緩衝的部分則由投資者承擔。兩者的回報一般都有參與率和上限，亦視乎發行人能否償還（信貸風險），而且通常不計指數的股息。示例數字。', 'A principal-protected note returns at least the principal at maturity; a buffered note protects against index falls up to the buffer, and the investor bears losses beyond it. Both usually have a participation rate and a cap, depend on the issuer being able to pay (credit risk), and generally exclude index dividends. Illustrative numbers.'])}</p>`;
    function calc() {
      const ix = val(el, id + '-i'), part = Math.max(0, val(el, id + '-p')) / 100, cap = Math.max(0, val(el, id + '-c')), buf = Math.min(100, Math.max(0, val(el, id + '-b')));
      let r;
      if (ix >= 0) r = ix * part; else r = kind === 'ppn' ? 0 : Math.min(0, ix + buf);
      if (cap > 0) r = Math.min(r, cap);
      el.querySelector('.wr').innerHTML =
        fig(L, ['指數回報', 'Index return'], sgn(ix, 1) + '%', tone(ix)) +
        fig(L, ['票據到期回報', 'Note return at maturity'], sgn(r, 1) + '%', tone(r)) +
        fig(L, ['每 10,000 元本金到期取回', 'Paid back per $10,000'], fmt(10000 * (1 + r / 100), 0));
      el.querySelectorAll('.seg button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.k === kind)));
      h.tag(el);
    }
    el.addEventListener('input', calc);
    el.addEventListener('click', (e) => { const b = e.target.closest('button[data-k]'); if (!b) return; kind = b.dataset.k; calc(); });
    calc();
  };
  /* acb: adjusted cost base of fund units with reinvested distributions, and the capital gain on a redemption.
     params: { u1, p1, u2, p2 (two purchases), dist ($ reinvested), rnav (NAVPS at reinvestment), ru (units redeemed), rp (redemption NAVPS) } */
  W.acb = function (el, p, h) {
    const { L } = h;
    const id = nid();
    const F = [
      ['u1', ['第一次購入：單位', 'First purchase: units'], 1000, '10'], ['p1', ['第一次購入：每單位價格（元）', 'First purchase: price per unit ($)'], 10, '0.1'],
      ['u2', ['第二次購入：單位', 'Second purchase: units'], 500, '10'], ['p2', ['第二次購入：每單位價格（元）', 'Second purchase: price per unit ($)'], 12, '0.1'],
      ['dist', ['再投資的分派（元）', 'Distributions reinvested ($)'], 600, '10'], ['rnav', ['再投資時的 NAVPS（元）', 'NAVPS at reinvestment ($)'], 12, '0.1'],
      ['ru', ['贖回單位', 'Units redeemed'], 800, '10'], ['rp', ['贖回時的 NAVPS（元）', 'NAVPS at redemption ($)'], 13, '0.1']
    ];
    el.innerHTML = head(L, p) +
      `<div class="wf">${F.map(([k, lab, def, st]) => inp(L, id + '-' + k, lab, d(p[k], def), st, 'min="0"')).join('')}</div>
      <div class="wr" aria-live="polite"></div>
      <p class="note2">${L(['在非登記戶口，再投資的分派在當年已經課稅，所以會加入調整成本基礎（ACB），避免日後重複課稅；資本返還則會減少 ACB。贖回時，資本增值 = 贖回所得 − 贖回單位的 ACB；一般只有一半要計入應課稅收入。示例數字，不計費用。', 'In a non-registered account, reinvested distributions were taxed in the year paid, so they are added to the adjusted cost base (ACB) to avoid being taxed again; return of capital reduces the ACB. On a redemption, capital gain = proceeds − ACB of the units redeemed; generally half is taxable. Illustrative numbers, before fees.'])}</p>`;
    function calc() {
      const g = {};
      F.forEach(([k]) => { g[k] = Math.max(0, val(el, id + '-' + k)); });
      const newU = g.rnav > 0 ? g.dist / g.rnav : 0;
      const units = g.u1 + g.u2 + newU, cost = g.u1 * g.p1 + g.u2 * g.p2 + g.dist;
      const acbu = units > 0 ? cost / units : NaN;
      const ru = Math.min(g.ru, units), proceeds = ru * g.rp, gain = proceeds - ru * acbu;
      el.querySelector('.wr').innerHTML =
        fig(L, ['持有單位（包括再投資）', 'Units held (with reinvestment)'], fmt(units, 2)) +
        fig(L, ['總 ACB（元）', 'Total ACB ($)'], fmt(cost, 2)) +
        fig(L, ['每單位 ACB（元）', 'ACB per unit ($)'], Number.isFinite(acbu) ? fmt(acbu, 4) : '—') +
        fig(L, ['贖回所得（元）', 'Redemption proceeds ($)'], fmt(proceeds, 2)) +
        fig(L, ['資本增值（虧損）', 'Capital gain (loss)'], Number.isFinite(gain) ? sgn(gain, 2) : '—', tone(gain)) +
        fig(L, ['應課稅部分（一半）', 'Taxable portion (half)'], Number.isFinite(gain) ? sgn(gain / 2, 2) : '—', tone(gain));
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
  };
  /* mdd: growth of $100, the maximum drawdown and the gain needed to recover, from a series of period returns.
     params: { path (returns % per period), unit: [zh, en] period name } */
  W.mdd = function (el, p, h) {
    const { L } = h;
    const id = nid();
    const path0 = p.path || [12, 8, -15, -22, 10, 18, 6];
    const unit = p.unit || ['年', 'Year'];
    el.innerHTML = head(L, p) +
      `<div class="wf"><label for="${id}-p"><span>${L(['每期回報（%，以逗號分隔）', 'Return per period (%, comma-separated)'])}</span><input id="${id}-p" type="text" value="${path0.join(', ')}" autocomplete="off" spellcheck="false"></label></div>
      <div class="tw" data-o="1" aria-live="polite"></div>
      <p class="note2">${L(['最大跌幅是由任何一個高點跌至其後最低點的最大百分比跌幅。虧損越大，要收復所需的升幅越大：跌 50% 要升 100% 才回到原位。示例數字。', 'Maximum drawdown is the largest percentage fall from any peak to the lowest point after it. The bigger the loss, the bigger the gain needed to recover: a 50% fall needs a 100% rise to get back. Illustrative numbers.'])}</p>`;
    function calc() {
      const raw = (el.querySelector('#' + id + '-p').value || '').split(/[,，\s]+/).map(Number).filter((x) => Number.isFinite(x) && x > -100).slice(0, 30);
      let v = 100, peak = 100, mdd = 0, trough = 100, pk = 100;
      const rows = raw.map((r, i) => {
        v *= 1 + r / 100;
        if (v > peak) peak = v;
        const dd = (v / peak - 1) * 100;
        if (dd < mdd) { mdd = dd; trough = v; pk = peak; }
        return `<tr><td>${L([`第 ${i + 1} ${unit[0]}`, `${unit[1]} ${i + 1}`])}</td><td class="${tone(r)}">${sgn(r, 1)}%</td><td>${fmt(v, 2)}</td><td class="${dd < 0 ? 'neg' : ''}">${dd < 0 ? fmt(dd, 1) + '%' : '—'}</td></tr>`;
      }).join('');
      const n = raw.length, cagr = n ? (Math.pow(v / 100, 1 / n) - 1) * 100 : NaN;
      const need = mdd < 0 ? (1 / (1 + mdd / 100) - 1) * 100 : 0;
      el.querySelector('[data-o]').innerHTML = n ? `<table><thead><tr><th>${L(['期', 'Period'])}</th><th>${L(['回報', 'Return'])}</th><th>${L(['100 元的價值', 'Value of $100'])}</th><th>${L(['距離高點', 'Below peak'])}</th></tr></thead><tbody>${rows}</tbody></table>
        <div class="wr">${fig(L, ['最大跌幅', 'Maximum drawdown'], mdd < 0 ? fmt(mdd, 1) + '%' : '0%', mdd < 0 ? 'neg' : '')}${fig(L, ['由低位收復需要的升幅', 'Gain needed to recover from the low'], mdd < 0 ? '+' + fmt(need, 1) + '%' : '—')}${fig(L, ['每期複合回報', 'Compound return per period'], Number.isFinite(cagr) ? sgn(cagr, 2) + '%' : '—', tone(cagr))}</div>` :
        `<p class="note2">${L(['請輸入每期回報，例如 12, -20, 15', 'Enter returns, such as 12, -20, 15'])}</p>`;
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
  };
  /* invtax: federal tax on the same amount of interest, eligible Canadian dividends and capital gains (2026 federal rates).
     params: { amt ($), rate (federal marginal rate %) } */
  W.invtax = function (el, p, h) {
    const { L } = h;
    const id = nid();
    const RATES = [14, 20.5, 26, 29, 33];
    const r0 = RATES.includes(+p.rate) ? +p.rate : 29;
    el.innerHTML = head(L, p) +
      `<div class="wf">${inp(L, id + '-a', ['投資收入（元）', 'Investment income ($)'], d(p.amt, 1000), '100', 'min="0"')}<label for="${id}-r"><span>${L(['聯邦邊際稅率（2026）', 'Federal marginal rate (2026)'])}</span><select id="${id}-r">${RATES.map((x) => `<option value="${x}"${x === r0 ? ' selected' : ''}>${x}%</option>`).join('')}</select></label></div>
      <div class="tw" data-o="1" aria-live="polite"></div>
      <p class="note2">${L(['只計聯邦稅：合資格股息加計 38%，再扣除加計後金額 15.0198% 的聯邦股息稅收抵免；資本增值一半計入收入。省稅和省的股息稅收抵免另計，會改變實際數字；低稅階的股息抵免可能超過稅款，抵銷其他收入的稅。', 'Federal tax only: eligible dividends are grossed up 38%, then a federal dividend tax credit of 15.0198% of the grossed-up amount is deducted; half of capital gains is included. Provincial tax and dividend credits are extra and change the totals; in low brackets the dividend credit can exceed the tax and shelter other income.'])}</p>`;
    function calc() {
      const a = Math.max(0, val(el, id + '-a')), t = Number(el.querySelector('#' + id + '-r').value) / 100;
      const ti = a * t;
      const gross = a * 1.38, tdv = gross * t - gross * 0.150198;
      const tcg = a * 0.5 * t;
      const row = (n, inc, tax) => `<tr><td>${L(n)}</td><td>${fmt(inc, 2)}</td><td class="${tax < 0 ? 'pos' : ''}">${fmt(tax, 2)}</td><td>${a > 0 ? fmt(tax / a * 100, 1) + '%' : '—'}</td></tr>`;
      el.querySelector('[data-o]').innerHTML = `<table><thead><tr><th>${L(['收入種類', 'Type'])}</th><th>${L(['計入應課稅收入', 'Taxable amount'])}</th><th>${L(['聯邦稅', 'Federal tax'])}</th><th>${L(['實際稅率', 'Effective rate'])}</th></tr></thead><tbody>` +
        row(['利息', 'Interest'], a, ti) + row(['合資格加拿大股息', 'Eligible Canadian dividends'], gross, tdv) + row(['資本增值', 'Capital gains'], a * 0.5, tcg) + '</tbody></table>';
      h.tag(el);
    }
    el.addEventListener('input', calc);
    el.addEventListener('change', calc);
    calc();
  };

  /* rrsptfsa: the same pre-tax income saved in an RRSP or a TFSA, compared after tax at withdrawal.
     params: { pre (pre-tax income set aside $), t0 (marginal rate now %), t1 (marginal rate at withdrawal %), r (% return a year), n (years) } */
  W.rrsptfsa = function (el, p, h) {
    const { L } = h;
    const id = nid();
    el.innerHTML = head(L, p) +
      `<div class="wf">${inp(L, id + '-a', ['用作儲蓄的稅前收入（元）', 'Pre-tax income set aside ($)'], d(p.pre, 10000), '500', 'min="0"')}${inp(L, id + '-t0', ['現在的邊際稅率（%）', 'Marginal rate now (%)'], d(p.t0, 40), '1', 'min="0" max="60"')}${inp(L, id + '-t1', ['提款時的邊際稅率（%）', 'Marginal rate at withdrawal (%)'], d(p.t1, 30), '1', 'min="0" max="60"')}${inp(L, id + '-r', ['每年回報（%）', 'Return per year (%)'], d(p.r, 6), '0.5', '')}${inp(L, id + '-n', ['年期', 'Years'], d(p.n, 25), '1', 'min="0" max="60"')}</div>
      <div class="wr" aria-live="polite"></div>
      <p class="note2">${L(['RRSP：供款可扣稅，所以整筆稅前收入都可以投入；提款時全數按當時的稅率課稅。TFSA：以稅後收入供款，增長和提款都免稅。如果兩個稅率相同，兩者結果相同；退休時稅率較低，RRSP 較有利；較高則 TFSA 較有利。這裏假設 RRSP 退稅亦一併投入，不計政府福利的影響。', 'RRSP: contributions are deductible, so the whole pre-tax amount goes in; withdrawals are fully taxed at the later rate. TFSA: contributions come from after-tax income, and growth and withdrawals are tax-free. With equal rates the results match; a lower rate in retirement favours the RRSP, a higher one the TFSA. This assumes the RRSP refund is also invested and ignores effects on government benefits.'])}</p>`;
    function calc() {
      const a = Math.max(0, val(el, id + '-a')), t0 = Math.min(60, Math.max(0, val(el, id + '-t0'))) / 100, t1 = Math.min(60, Math.max(0, val(el, id + '-t1'))) / 100;
      const g = Math.pow(1 + val(el, id + '-r') / 100, Math.min(60, Math.max(0, val(el, id + '-n'))));
      const rr = a * g * (1 - t1), tf = a * (1 - t0) * g;
      el.querySelector('.wr').innerHTML =
        fig(L, ['RRSP：提款後的稅後金額', 'RRSP: after tax on withdrawal'], fmt(rr, 0), rr >= tf ? 'pos' : '') +
        fig(L, ['TFSA：提款金額（免稅）', 'TFSA: withdrawal (tax-free)'], fmt(tf, 0), tf > rr ? 'pos' : '') +
        fig(L, ['差距', 'Difference'], rr === tf ? '—' : `${L(rr > tf ? ['RRSP 多', 'RRSP ahead by'] : ['TFSA 多', 'TFSA ahead by'])} ${fmt(Math.abs(rr - tf), 0)}`, 'sm');
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
  };

  /* feeacct: a year's cost of a fee-based account against paying commissions trade by trade.
     params: { assets ($), fee (% a year), trades (per year), comm ($ per trade), mer (% fund costs, either way) } */
  W.feeacct = function (el, p, h) {
    const { L } = h;
    const id = nid();
    el.innerHTML = head(L, p) +
      `<div class="wf">${inp(L, id + '-a', ['戶口資產（元）', 'Account assets ($)'], d(p.assets, 400000), '10000', 'min="0"')}${inp(L, id + '-f', ['收費制戶口的年費（%）', 'Fee-based annual fee (%)'], d(p.fee, 1.25), '0.05', 'min="0"')}${inp(L, id + '-t', ['每年交易次數', 'Trades a year'], d(p.trades, 12), '1', 'min="0"')}${inp(L, id + '-c', ['佣金制每宗交易的平均佣金（元）', 'Average commission per trade ($)'], d(p.comm, 250), '10', 'min="0"')}</div>
      <div class="wr" aria-live="polite"></div>
      <p class="note2">${L(['收費制戶口按資產收取年費，交易次數不影響收費；佣金制按交易收費。交易很少的客戶放在收費制戶口，可能付出比佣金制高得多的費用（稱為「反向頻繁交易」reverse churning），未必符合客戶的最佳利益。兩者都可能另有基金的持續費用。示例數字。', 'Fee-based accounts charge an annual fee on assets regardless of trading; commission accounts charge per trade. Putting a client who rarely trades into a fee-based account can cost far more than commissions would (reverse churning) and may not be in the client\u2019s best interest. Fund costs may apply either way. Illustrative numbers.'])}</p>`;
    function calc() {
      const a = Math.max(0, val(el, id + '-a')), f = Math.max(0, val(el, id + '-f')) / 100, t = Math.max(0, val(el, id + '-t')), c = Math.max(0, val(el, id + '-c'));
      const fb = a * f, cm = t * c, be = c > 0 ? fb / c : NaN;
      el.querySelector('.wr').innerHTML =
        fig(L, ['收費制：每年費用（元）', 'Fee-based: cost a year ($)'], fmt(fb, 0), fb <= cm ? 'pos' : '') +
        fig(L, ['佣金制：每年佣金（元）', 'Commission: cost a year ($)'], fmt(cm, 0), cm < fb ? 'pos' : '') +
        fig(L, ['收支平衡的每年交易次數', 'Break-even trades a year'], Number.isFinite(be) ? fmt(be, 1) : '—');
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
  };

  /* vwap: the volume-weighted average price of a day's trades, and how a client's block fill compares.
     params: { trades: [[price, volume], ...], side ('buy' | 'sell'), fill (client's average price), qty (client's shares) } */
  W.vwap = function (el, p, h) {
    const { L } = h;
    const id = nid();
    const T0 = p.trades || [[50.10, 20000], [50.25, 35000], [50.40, 15000], [50.05, 40000], [49.90, 25000], [50.20, 30000]];
    let side = p.side === 'sell' ? 'sell' : 'buy';
    el.innerHTML = head(L, p) +
      `<div class="seg" role="group">${[['buy', ['客戶買入', 'Client buys']], ['sell', ['客戶賣出', 'Client sells']]].map(([k, n]) => `<button type="button" data-k="${k}" aria-pressed="${k === side}">${L(n)}</button>`).join('')}</div>
      <div class="tw"><table><thead><tr><th>${L(['時段', 'Interval'])}</th><th>${L(['成交價（元）', 'Price ($)'])}</th><th>${L(['成交量（股）', 'Volume'])}</th></tr></thead><tbody>${T0.map(([pr, v], i) =>
        `<tr><td>${i + 1}</td><td><input type="number" id="${id}-p${i}" value="${pr}" step="0.01" min="0" inputmode="decimal" aria-label="${h.T(['成交價', 'Price'])} ${i + 1}"></td><td><input type="number" id="${id}-v${i}" value="${v}" step="1000" min="0" inputmode="decimal" aria-label="${h.T(['成交量', 'Volume'])} ${i + 1}"></td></tr>`).join('')}</tbody></table></div>
      <div class="wf">${inp(L, id + '-f', ['客戶大額交易的平均成交價（元）', 'Client\u2019s average fill on the block ($)'], d(p.fill, 50.12), '0.01', 'min="0"')}${inp(L, id + '-q', ['客戶的股數', 'Client\u2019s shares'], d(p.qty, 50000), '1000', 'min="0"')}</div>
      <div class="wr" aria-live="polite"></div>
      <p class="note2">${L(['成交量加權平均價（VWAP）= Σ(價格 × 成交量) ÷ Σ成交量。機構客戶常用 VWAP 評估交易員的執行質素：買入時成交價低於 VWAP 較好，賣出時高於 VWAP 較好。示例數字。', 'VWAP = Σ(price × volume) ÷ Σvolume. Institutional clients often judge execution against VWAP: buying below it, or selling above it, is better. Illustrative numbers.'])}</p>`;
    function calc() {
      let pv = 0, vv = 0;
      T0.forEach((_, i) => { const pr = Math.max(0, val(el, `${id}-p${i}`)), v = Math.max(0, val(el, `${id}-v${i}`)); pv += pr * v; vv += v; });
      const vw = vv > 0 ? pv / vv : NaN, fill = Math.max(0, val(el, id + '-f')), q = Math.max(0, val(el, id + '-q'));
      const edge = Number.isFinite(vw) ? (side === 'buy' ? vw - fill : fill - vw) : NaN;
      el.querySelector('.wr').innerHTML =
        fig(L, ['當日 VWAP', 'The day\u2019s VWAP'], Number.isFinite(vw) ? '$' + fmt(vw, 4) : '—') +
        fig(L, ['客戶成交價相對 VWAP（每股）', 'Fill versus VWAP (per share)'], Number.isFinite(edge) ? `${L(edge >= 0 ? ['較好 ', 'better by '] : ['較差 ', 'worse by '])}$${fmt(Math.abs(edge), 4)}` : '—', tone(edge)) +
        fig(L, ['相當於（元）', 'Worth in total ($)'], Number.isFinite(edge) ? sgn(edge * q, 0) : '—', tone(edge)) +
        fig(L, ['以基點計', 'In basis points'], Number.isFinite(edge) && vw > 0 ? sgn(edge / vw * 10000, 1) : '—', tone(edge));
      el.querySelectorAll('.seg button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.k === side)));
      h.tag(el);
    }
    el.addEventListener('input', calc);
    el.addEventListener('click', (e) => { const b = e.target.closest('button[data-k]'); if (!b) return; side = b.dataset.k; calc(); });
    calc();
  };
})();
