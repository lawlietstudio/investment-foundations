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
})();
