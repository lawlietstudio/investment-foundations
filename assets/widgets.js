/*
  Interactive widgets. Each one is a function (el, params, h) that draws into el.
  h holds the bilingual helpers from app.js: L([zh,en]) for inline text,
  B(zh,en) for paragraphs, tag(el) to mark English text for screen readers.
  A lesson block ['w', 'name', {params}] places a widget.
*/
(function () {
  'use strict';
  const IF = (window.IF = window.IF || {});
  const W = (IF.widgets = IF.widgets || {});

  /* map: columns of clickable items, with optional switchable views.
     params: { title, views: [{ label, note, cols: [{ title, items: [{ id, label, d }] }] }] } */
  W.map = function (el, p, h) {
    const { L, B } = h;
    let v = 0;
    let sel = null;
    function find(id) {
      for (const col of p.views[v].cols) for (const it of col.items) if (it.id === id) return it;
      return null;
    }
    function draw() {
      const view = p.views[v];
      if (!sel) sel = view.cols[0].items[0];
      let s = p.title ? `<p class="wt">${L(p.title)}</p>` : '';
      if (p.views.length > 1) {
        s += `<div class="seg" role="group">${p.views.map((x, i) => `<button type="button" data-v="${i}" aria-pressed="${i === v}">${L(x.label)}</button>`).join('')}</div>`;
      }
      s += `<div class="mapc">${view.cols.map((col) => `<div class="col"><h4>${L(col.title)}</h4><div class="chips">${col.items.map((it) => `<button type="button" class="chip" data-id="${it.id}" aria-pressed="${sel.id === it.id}">${L(it.label)}</button>`).join('')}</div></div>`).join('')}</div>`;
      if (view.note) s += `<p class="note2">${L(view.note)}</p>`;
      s += `<div class="det" aria-live="polite"><b>${L(sel.label)}</b>${B(sel.d[0], sel.d[1])}</div>`;
      el.innerHTML = s;
      h.tag(el);
    }
    el.addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (!b || !el.contains(b)) return;
      if (b.dataset.v != null) { v = +b.dataset.v; sel = null; draw(); el.querySelector(`[data-v="${v}"]`).focus(); return; }
      if (b.dataset.id) { sel = find(b.dataset.id) || sel; draw(); const again = el.querySelector(`.chip[data-id="${sel.id}"]`); if (again) again.focus(); }
    });
    draw();
  };

  /* sort: put each item in the right category.
     params: { title, cats: [[zh,en]...], items: [{ t:[zh,en], c: index, x:[zh,en] }] } */
  W.sort = function (el, p, h) {
    const { L } = h;
    // An item may be written { t, c, x } or as an array [text, category index, reason].
    p = { ...p, items: p.items.map((it) => (Array.isArray(it) ? { t: it[0], c: it[1], x: it[2] } : it)) };
    const ans = {};
    function draw() {
      const keys = Object.keys(ans);
      const ok = keys.filter((k) => ans[k] === p.items[k].c).length;
      let s = p.title ? `<p class="wt">${L(p.title)}</p>` : '';
      s += p.items.map((it, i) => {
        const a = ans[i];
        const done = a != null;
        const btns = p.cats.map((c, j) => {
          let cls = 'chip';
          if (done && j === it.c) cls += ' ok';
          else if (done && j === a) cls += ' no';
          return `<button type="button" class="${cls}" data-i="${i}" data-j="${j}"${done ? ' aria-disabled="true"' : ''}>${L(c)}</button>`;
        }).join('');
        const fb = done ? `<div class="fbk"><b class="${a === it.c ? 'pos' : 'neg'}">${a === it.c ? L(['正確。', 'Correct.']) : L(['答案是「' + p.cats[it.c][0] + '」。', 'The answer is "' + p.cats[it.c][1] + '".'])}</b> ${it.x ? L(it.x) : ''}</div>` : '';
        return `<div class="sorti"><div>${L(it.t)}</div><div class="cats">${btns}</div>${fb}</div>`;
      }).join('');
      s += `<div class="score"><span>${L([`答對 ${ok} / ${p.items.length}`, `${ok} of ${p.items.length} correct`])}</span>${keys.length ? `<button type="button" data-reset="1">${L(['重來', 'Reset'])}</button>` : ''}</div>`;
      el.innerHTML = s;
      h.tag(el);
    }
    el.addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (!b || !el.contains(b)) return;
      if (b.dataset.reset) { Object.keys(ans).forEach((k) => delete ans[k]); draw(); return; }
      if (b.getAttribute('aria-disabled') === 'true' || b.dataset.i == null) return;
      const i = +b.dataset.i;
      ans[i] = +b.dataset.j;
      draw();
      const next = el.querySelector(`.chip[data-i="${i}"]`);
      if (next) next.focus();
    });
    draw();
  };

  /* steps: a scenario worked through one decision at a time.
     params: { title, scenario:[zh,en], steps: [{ title, q, opts: [{ t, ok, fb }] }], end:[zh,en] } */
  W.steps = function (el, p, h) {
    const { L, B } = h;
    let k = 0;
    const picked = {};
    function draw() {
      let s = p.title ? `<p class="wt">${L(p.title)}</p>` : '';
      s += `<div class="scn">${B(p.scenario[0], p.scenario[1])}</div>`;
      s += `<ol class="stp">${p.steps.map((st, i) => `<li class="${i < k ? 'ok' : i === k ? 'cur' : ''}">${L(st.title)}</li>`).join('')}</ol>`;
      if (k < p.steps.length) {
        const st = p.steps[k];
        const pk = picked[k];
        s += `<div class="stq"><h4>${L(st.title)}</h4>${B(st.q[0], st.q[1])}<div class="opts">${st.opts.map((o, j) => `<button type="button" class="opt${pk === j ? (o.ok ? ' ok' : ' no') : ''}" data-j="${j}">${L(o.t)}</button>`).join('')}</div>`;
        if (pk != null) {
          const o = st.opts[pk];
          s += `<div class="fb"><b class="${o.ok ? 'pos' : 'neg'}">${o.ok ? L(['合適。', 'Good choice.']) : L(['再想想。', 'Think again.'])}</b>${B(o.fb[0], o.fb[1])}</div>`;
          if (o.ok) s += `<button type="button" class="btn" data-go="1">${k < p.steps.length - 1 ? L(['下一步', 'Next step']) : L(['完成', 'Finish'])} →</button>`;
        }
        s += '</div>';
      } else {
        s += `<div class="stend">${B(p.end[0], p.end[1])}<button type="button" class="btn ghost" data-restart="1">${L(['重新開始', 'Start again'])}</button></div>`;
      }
      el.innerHTML = s;
      h.tag(el);
    }
    el.addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (!b || !el.contains(b)) return;
      if (b.dataset.go) { k++; draw(); const f = el.querySelector('.opt, [data-restart]'); if (f) f.focus(); return; }
      if (b.dataset.restart) { k = 0; Object.keys(picked).forEach((x) => delete picked[x]); draw(); return; }
      if (b.dataset.j != null) { picked[k] = +b.dataset.j; draw(); const f = el.querySelector('[data-go]') || el.querySelector(`.opt[data-j="${picked[k]}"]`); if (f) f.focus(); }
    });
    draw();
  };

  /* tabs: switch between topics.
     params: { title, tabs: [{ t:[zh,en], body: [[zh,en]...], ex:[zh,en] }] } */
  W.tabs = function (el, p, h) {
    const { L, B } = h;
    let k = 0;
    function draw() {
      const t = p.tabs[k];
      el.innerHTML = (p.title ? `<p class="wt">${L(p.title)}</p>` : '') +
        `<div class="seg" role="tablist">${p.tabs.map((x, i) => `<button type="button" role="tab" aria-selected="${i === k}" aria-pressed="${i === k}" data-k="${i}">${L(x.t)}</button>`).join('')}</div>` +
        `<div class="det" role="tabpanel"><b>${L(t.t)}</b>${t.body.map((x) => B(x[0], x[1])).join('')}${t.ex ? `<p class="exl">${L(['例子', 'Example'])}</p>${B(t.ex[0], t.ex[1])}` : ''}</div>`;
      h.tag(el);
    }
    el.addEventListener('click', (e) => {
      const b = e.target.closest('button[data-k]');
      if (!b || !el.contains(b)) return;
      k = +b.dataset.k;
      draw();
      el.querySelector(`button[data-k="${k}"]`).focus();
    });
    draw();
  };

  /* ---------- shared helpers for the calculators ---------- */
  let uid = 0;
  const NF = {};
  const nf = (d) => NF[d] || (NF[d] = new Intl.NumberFormat('en-US', { minimumFractionDigits: d, maximumFractionDigits: d }));
  const fmt = (x, d = 2) => {
    if (!Number.isFinite(x)) return '—';
    const r = Math.abs(x) < 0.5 * Math.pow(10, -d) ? 0 : x;
    return (r < 0 ? '−' : '') + nf(d).format(Math.abs(r));
  };
  const sgn = (x, d = 2) => (Number.isFinite(x) && x > 0.5 * Math.pow(10, -d) ? '+' : '') + fmt(x, d);
  const tone = (x) => (!Number.isFinite(x) || Math.abs(x) < 1e-9 ? '' : x < 0 ? 'neg' : 'pos');
  const val = (el, id) => { const v = parseFloat(el.querySelector('#' + id).value); return Number.isFinite(v) ? v : 0; };
  const inp = (L, id, label, value, step, attrs = '') => `<label for="${id}"><span>${L(label)}</span><input id="${id}" type="number" value="${value}" step="${step}" inputmode="decimal" ${attrs}></label>`;
  const fig = (L, label, value, cls = '') => `<div><span class="k">${L(label)}</span><strong class="${cls}">${value}</strong></div>`;
  const head = (L, p) => (p.title ? `<p class="wt">${L(p.title)}</p>` : '');
  const money = (x, d = 0) => (Number.isFinite(x) && x < 0 ? '−$' : '$') + fmt(Math.abs(x), d);

  /* book: a limit order book that market and limit orders execute against.
     params: { bids: [[price, qty]...] high to low, asks: [[price, qty]...] low to high, qty, limit } */
  W.book = function (el, p, h) {
    const { L } = h;
    const id = 'w' + (++uid);
    let bk;
    let side = 'buy';
    let type = 'market';
    let rep = '';
    const reset = () => { bk = { bids: p.bids.map((x) => x.slice()), asks: p.asks.map((x) => x.slice()) }; rep = ''; };
    reset();
    el.innerHTML = head(L, p) + `<div class="obw"><div class="ob" aria-live="polite"></div><div>
      <div class="seg" role="group" aria-label="買賣 Side"><button type="button" data-side="buy" aria-pressed="true">${L(['買入', 'Buy'])}</button><button type="button" data-side="sell" aria-pressed="false">${L(['賣出', 'Sell'])}</button></div>
      <div class="seg" role="group" aria-label="訂單類型 Order type"><button type="button" data-type="market" aria-pressed="true">${L(['市價盤', 'Market order'])}</button><button type="button" data-type="limit" aria-pressed="false">${L(['限價盤', 'Limit order'])}</button></div>
      <div class="wf">${inp(L, id + '-q', ['數量（股）', 'Quantity (shares)'], p.qty || 1000, '100', 'min="1"')}${inp(L, id + '-l', ['限價', 'Limit price'], p.limit || 50.04, '0.01', 'disabled')}</div>
      <p class="acts2"><button type="button" class="btn" data-send="1">${L(['送出訂單', 'Submit order'])}</button><button type="button" class="btn ghost" data-reset="1">${L(['重設訂單簿', 'Reset the book'])}</button></p>
      <div class="orep" aria-live="polite"></div></div></div>`;
    function ladder() {
      const asks = bk.asks.slice(0, 5).reverse();
      const bids = bk.bids.slice(0, 5);
      const mx = Math.max(1, ...asks.map((a) => a[1]), ...bids.map((b) => b[1]));
      const ba = bk.asks[0];
      const bb = bk.bids[0];
      const mid = ba && bb ? `${L(['差價', 'Spread'])} ${fmt(ba[0] - bb[0], 2)} · ${L(['中間價', 'Mid'])} ${fmt((ba[0] + bb[0]) / 2, 3)}` : L(['其中一邊已經沒有訂單', 'One side of the book is empty']);
      el.querySelector('.ob').innerHTML = `<table><thead><tr><th>${L(['買盤數量', 'Bid size'])}</th><th>${L(['價格', 'Price'])}</th><th>${L(['賣盤數量', 'Ask size'])}</th></tr></thead><tbody>` +
        asks.map((a) => `<tr><td></td><td class="px">${fmt(a[0], 2)}</td><td class="qa" style="--w:${(a[1] / mx * 100).toFixed(1)}%">${fmt(a[1], 0)}</td></tr>`).join('') +
        `<tr class="sp"><td colspan="3">${mid}</td></tr>` +
        bids.map((b) => `<tr><td class="qb" style="--w:${(b[1] / mx * 100).toFixed(1)}%">${fmt(b[1], 0)}</td><td class="px">${fmt(b[0], 2)}</td><td></td></tr>`).join('') +
        `</tbody></table>`;
    }
    function draw() {
      ladder();
      el.querySelector('.orep').innerHTML = rep || `<p class="note2">${L(['揀選買或賣、訂單類型和數量，然後送出，看看訂單怎樣與訂單簿上的盤配對。', 'Choose buy or sell, an order type and a quantity, then submit to see how the order matches against the book.'])}</p>`;
      h.tag(el);
    }
    function send() {
      const qty = Math.floor(val(el, id + '-q'));
      const lim = val(el, id + '-l');
      if (qty <= 0) { rep = `<p class="neg">${L(['請輸入正數的數量。', 'Enter a positive quantity.'])}</p>`; draw(); return; }
      if (type === 'limit' && !(lim > 0)) { rep = `<p class="neg">${L(['請輸入限價。', 'Enter a limit price.'])}</p>`; draw(); return; }
      const buy = side === 'buy';
      const book = buy ? bk.asks : bk.bids;
      const best = book[0] ? book[0][0] : NaN;
      const ok = (pr) => type === 'market' || (buy ? pr <= lim + 1e-9 : pr >= lim - 1e-9);
      const fills = [];
      let rem = qty;
      while (rem > 0 && book.length && ok(book[0][0])) {
        const lv = book[0];
        const q = Math.min(rem, lv[1]);
        fills.push([lv[0], q]);
        lv[1] -= q;
        rem -= q;
        if (lv[1] <= 0) book.shift();
      }
      let rest = 0;
      if (rem > 0 && type === 'limit') {
        const own = buy ? bk.bids : bk.asks;
        let i = own.findIndex((l) => (buy ? l[0] <= lim + 1e-9 : l[0] >= lim - 1e-9));
        if (i >= 0 && Math.abs(own[i][0] - lim) < 1e-9) own[i][1] += rem;
        else own.splice(i < 0 ? own.length : i, 0, [lim, rem]);
        rest = rem;
        rem = 0;
      }
      const filled = fills.reduce((a, f) => a + f[1], 0);
      const cost = fills.reduce((a, f) => a + f[0] * f[1], 0);
      let s = '';
      if (filled) {
        const avg = cost / filled;
        const slip = buy ? (avg - best) / best * 1e4 : (best - avg) / best * 1e4;
        s += `<p><b>${L([`成交 ${fmt(filled, 0)} 股，平均價 $${fmt(avg, 3)}`, `Filled ${fmt(filled, 0)} shares at an average $${fmt(avg, 3)}`])}</b></p>`;
        s += `<ul class="fills">${fills.map((f) => `<li>${fmt(f[1], 0)} @ $${fmt(f[0], 2)}</li>`).join('')}</ul>`;
        s += `<p>${buy
          ? L([`共付 $${fmt(cost, 2)}，平均價比下單前的最佳賣價 $${fmt(best, 2)} 高約 ${fmt(slip, 1)} bps。`, `Paid $${fmt(cost, 2)} in total; the average is about ${fmt(slip, 1)} bps above the best ask of $${fmt(best, 2)} before the order.`])
          : L([`共收 $${fmt(cost, 2)}，平均價比下單前的最佳買價 $${fmt(best, 2)} 低約 ${fmt(slip, 1)} bps。`, `Received $${fmt(cost, 2)} in total; the average is about ${fmt(slip, 1)} bps below the best bid of $${fmt(best, 2)} before the order.`])}</p>`;
      }
      if (rest) s += `<p>${buy
        ? L([`餘下 ${fmt(rest, 0)} 股以 $${fmt(lim, 2)} 掛在訂單簿上，成為新的買盤，等待賣家。`, `The remaining ${fmt(rest, 0)} shares rest on the book at $${fmt(lim, 2)} as a new bid, waiting for a seller.`])
        : L([`餘下 ${fmt(rest, 0)} 股以 $${fmt(lim, 2)} 掛在訂單簿上，成為新的賣盤，等待買家。`, `The remaining ${fmt(rest, 0)} shares rest on the book at $${fmt(lim, 2)} as a new offer, waiting for a buyer.`])}</p>`;
      if (rem) s += `<p class="neg">${L([`訂單簿上已經沒有足夠的${buy ? '賣' : '買'}盤，餘下 ${fmt(rem, 0)} 股未能成交。`, `The book ran out of ${buy ? 'offers' : 'bids'}; ${fmt(rem, 0)} shares could not be filled.`])}</p>`;
      rep = s;
      draw();
    }
    el.addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (!b || !el.contains(b)) return;
      if (b.dataset.side) { side = b.dataset.side; el.querySelectorAll('[data-side]').forEach((x) => x.setAttribute('aria-pressed', String(x === b))); }
      else if (b.dataset.type) { type = b.dataset.type; el.querySelectorAll('[data-type]').forEach((x) => x.setAttribute('aria-pressed', String(x === b))); el.querySelector('#' + id + '-l').disabled = type !== 'limit'; }
      else if (b.dataset.send) send();
      else if (b.dataset.reset) { reset(); draw(); }
    });
    draw();
  };

  /* lev: buying on margin or selling short, with the margin-call price.
     params: { price, shares, im, mm, exit } (margins in %) */
  W.lev = function (el, p, h) {
    const { L } = h;
    const id = 'w' + (++uid);
    let side = 'long';
    el.innerHTML = head(L, p) +
      `<div class="seg" role="group" aria-label="持倉方向 Position"><button type="button" data-s="long" aria-pressed="true">${L(['好倉（以保證金買入）', 'Long (bought on margin)'])}</button><button type="button" data-s="short" aria-pressed="false">${L(['淡倉（沽空）', 'Short (sold short)'])}</button></div>
      <div class="wf">${inp(L, id + '-p0', ['入市價', 'Entry price'], p.price || 50, '0.5')}${inp(L, id + '-n', ['股數', 'Shares'], p.shares || 1000, '100')}${inp(L, id + '-im', ['初始保證金 %', 'Initial margin %'], p.im || 50, '5')}${inp(L, id + '-mm', ['維持保證金 %', 'Maintenance margin %'], p.mm || 25, '5')}${inp(L, id + '-p1', ['平倉價', 'Exit price'], p.exit || 55, '0.5')}</div>
      <div class="wr" aria-live="polite"></div><p class="wl"></p>
      <p class="note2">${L(['簡化模型：不計利息、股息、借股費和佣金。', 'Simplified: ignores interest, dividends, borrowing fees and commissions.'])}</p>`;
    function calc() {
      const p0 = val(el, id + '-p0'), n = val(el, id + '-n'), im = val(el, id + '-im') / 100, mm = val(el, id + '-mm') / 100, p1 = val(el, id + '-p1');
      const long = side === 'long';
      const value = p0 * n;
      const own = value * im;
      const pnl = long ? (p1 - p0) * n : (p0 - p1) * n;
      const roe = own ? pnl / own * 100 : NaN;
      const raw = p0 ? (long ? p1 - p0 : p0 - p1) / p0 * 100 : NaN;
      const call = long ? (mm < 1 ? p0 * (1 - im) / (1 - mm) : NaN) : p0 * (1 + im) / (1 + mm);
      el.querySelector('.wr').innerHTML =
        fig(L, ['持倉價值', 'Position value'], money(value)) +
        fig(L, ['自己的資金', 'Your own money'], money(own)) +
        (long ? fig(L, ['向經紀借入', 'Borrowed from the broker'], money(value * (1 - im))) : fig(L, ['沽空所得（留在帳戶）', 'Short-sale proceeds (held in the account)'], money(value))) +
        fig(L, ['槓桿倍數', 'Leverage'], (im ? fmt(1 / im, 2) : '—') + '×') +
        fig(L, ['盈虧', 'Profit or loss'], (pnl > 0 ? '+' : '') + money(pnl), tone(pnl)) +
        fig(L, ['自己資金的回報', 'Return on your money'], sgn(roe, 1) + '%', tone(roe)) +
        fig(L, ['不用槓桿的回報', 'Return without leverage'], sgn(raw, 1) + '%', tone(raw)) +
        fig(L, ['追收保證金的價格', 'Margin-call price'], money(call, 2));
      el.querySelector('.wl').innerHTML = long
        ? L([`股價跌穿 $${fmt(call, 2)}，帳戶權益會低於持倉價值的 ${fmt(mm * 100, 0)}%，經紀便會要求追加保證金。`, `If the price falls below $${fmt(call, 2)}, equity drops under ${fmt(mm * 100, 0)}% of the position and the broker issues a margin call.`])
        : L([`股價升穿 $${fmt(call, 2)}，帳戶權益會低於持倉價值的 ${fmt(mm * 100, 0)}%，經紀便會要求追加保證金。`, `If the price rises above $${fmt(call, 2)}, equity drops under ${fmt(mm * 100, 0)}% of the position and the broker issues a margin call.`]);
      h.tag(el);
    }
    el.addEventListener('input', calc);
    el.addEventListener('click', (e) => {
      const b = e.target.closest('button[data-s]');
      if (!b || !el.contains(b)) return;
      side = b.dataset.s;
      el.querySelectorAll('button[data-s]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      calc();
    });
    calc();
  };

  /* tcost: explicit and implicit costs of one trade.
     params: { shares, price, comm (per share), spread ($), impact (bps) } */
  W.tcost = function (el, p, h) {
    const { L } = h;
    const id = 'w' + (++uid);
    el.innerHTML = head(L, p) +
      `<div class="wf">${inp(L, id + '-n', ['股數', 'Shares'], p.shares || 10000, '1000')}${inp(L, id + '-p', ['股價', 'Share price'], p.price || 50, '0.5')}${inp(L, id + '-c', ['每股佣金（元）', 'Commission per share ($)'], p.comm || 0.01, '0.005')}${inp(L, id + '-s', ['買賣差價（元）', 'Bid-ask spread ($)'], p.spread || 0.04, '0.01')}${inp(L, id + '-m', ['市場衝擊（bps）', 'Market impact (bps)'], p.impact || 10, '1')}</div>
      <div class="cbars" aria-live="polite"></div><div class="wr"></div>
      <p class="note2">${L(['bps 即基點，1 bp = 0.01%。延遲成本和未能成交的機會成本沒有計算在內。', 'A bp is a basis point, 0.01%. Delay costs and the opportunity cost of unfilled orders are not included.'])}</p>`;
    function calc() {
      const n = val(el, id + '-n'), pr = val(el, id + '-p'), c = val(el, id + '-c'), s = val(el, id + '-s'), m = val(el, id + '-m');
      const v = n * pr;
      const bp = (x) => (v ? x / v * 1e4 : NaN);
      const parts = [[['佣金（顯性）', 'Commission (explicit)'], n * c], [['半個買賣差價（隱性）', 'Half the spread (implicit)'], n * s / 2], [['市場衝擊（隱性）', 'Market impact (implicit)'], v * m / 1e4]];
      const tot = parts.reduce((a, x) => a + x[1], 0);
      const mx = Math.max(...parts.map((x) => x[1]), 1e-9);
      el.querySelector('.cbars').innerHTML = parts.map(([lab, x]) => `<div class="cb"><span>${L(lab)}</span><span class="br"><i style="width:${Math.max(0, x / mx * 100).toFixed(1)}%"></i></span><b>${money(x)} · ${fmt(bp(x), 1)} bps</b></div>`).join('');
      el.querySelector('.wr').innerHTML =
        fig(L, ['交易金額', 'Trade value'], money(v)) +
        fig(L, ['總成本', 'Total cost'], money(tot)) +
        fig(L, ['佔交易金額', 'Share of trade value'], fmt(bp(tot), 1) + ' bps') +
        fig(L, ['隱性成本佔總成本', 'Implicit share of total'], tot ? fmt((parts[1][1] + parts[2][1]) / tot * 100, 0) + '%' : '—');
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
  };

  /* index: one set of price moves, three weighting methods.
     params: { stocks: [{ n:[zh,en], s: shares in millions, p0, p1 }] } */
  W.index = function (el, p, h) {
    const { L, T } = h;
    const id = 'w' + (++uid);
    const st = p.stocks;
    el.innerHTML = head(L, p) +
      `<div class="tw"><table><thead><tr><th>${L(['股票', 'Stock'])}</th><th>${L(['股數（百萬）', 'Shares (m)'])}</th><th>${L(['期初價', 'Start price'])}</th><th>${L(['期末價（可改）', 'End price (edit)'])}</th><th>${L(['回報', 'Return'])}</th></tr></thead><tbody>` +
      st.map((x, i) => `<tr><td>${L(x.n)}</td><td>${fmt(x.s, 0)}</td><td>$${fmt(x.p0, 2)}</td><td><input id="${id}-${i}" type="number" value="${x.p1}" step="1" inputmode="decimal" aria-label="${T(['期末價', 'End price'])} ${T(x.n)}"></td><td data-r="${i}"></td></tr>`).join('') +
      `</tbody></table></div><div class="wr" aria-live="polite"></div>
      <p class="wt" style="margin-top:14px">${L(['期初權重', 'Starting weights'])}</p>
      <div class="tw"><table><thead><tr><th>${L(['股票', 'Stock'])}</th><th>${L(['價格加權', 'Price-weighted'])}</th><th>${L(['市值加權', 'Cap-weighted'])}</th><th>${L(['等權重', 'Equal-weighted'])}</th></tr></thead><tbody data-wts="1"></tbody></table></div>`;
    function calc() {
      const p1 = st.map((x, i) => val(el, `${id}-${i}`));
      const r = st.map((x, i) => (x.p0 ? (p1[i] / x.p0 - 1) * 100 : 0));
      st.forEach((x, i) => { const c = el.querySelector(`[data-r="${i}"]`); c.textContent = sgn(r[i], 1) + '%'; c.className = tone(r[i]); });
      const sp0 = st.reduce((a, x) => a + x.p0, 0), sp1 = p1.reduce((a, x) => a + x, 0);
      const c0 = st.reduce((a, x) => a + x.p0 * x.s, 0), c1 = st.reduce((a, x, i) => a + p1[i] * x.s, 0);
      const pw = (sp1 / sp0 - 1) * 100, cw = (c1 / c0 - 1) * 100, ew = r.reduce((a, x) => a + x, 0) / st.length;
      el.querySelector('.wr').innerHTML =
        fig(L, ['價格加權指數回報', 'Price-weighted index return'], sgn(pw, 2) + '%', tone(pw)) +
        fig(L, ['市值加權指數回報', 'Cap-weighted index return'], sgn(cw, 2) + '%', tone(cw)) +
        fig(L, ['等權重指數回報', 'Equal-weighted index return'], sgn(ew, 2) + '%', tone(ew));
      el.querySelector('[data-wts]').innerHTML = st.map((x) => `<tr><td>${L(x.n)}</td><td>${fmt(x.p0 / sp0 * 100, 1)}%</td><td>${fmt(x.p0 * x.s / c0 * 100, 1)}%</td><td>${fmt(100 / st.length, 1)}%</td></tr>`).join('');
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
  };

  /* hfee: hedge fund fees over one year, optionally with a fund-of-funds layer.
     params: { aum ($m), gross, mgmt, perf, hurdle, hwm (all %), fof: { mgmt, perf } } */
  W.hfee = function (el, p, h) {
    const { L } = h;
    const id = 'w' + (++uid);
    const fof = p.fof || null;
    const d = (x, def) => (x == null ? def : x);
    el.innerHTML = head(L, p) +
      `<div class="wf">${inp(L, id + '-a', ['基金資產（百萬元）', 'Fund assets ($m)'], d(p.aum, 100), '10')}${inp(L, id + '-g', ['扣費前回報 %', 'Gross return %'], d(p.gross, 15), '1')}${inp(L, id + '-m', ['管理費 %', 'Management fee %'], d(p.mgmt, 2), '0.25')}${inp(L, id + '-f', ['表現費 %', 'Performance fee %'], d(p.perf, 20), '1')}${inp(L, id + '-h', ['門檻回報 %', 'Hurdle rate %'], d(p.hurdle, 0), '1')}${inp(L, id + '-w', ['低於高水位 %', 'Below high-water mark %'], d(p.hwm, 0), '1')}` +
      (fof ? inp(L, id + '-fm', ['基金中的基金管理費 %', 'Fund-of-funds management fee %'], d(fof.mgmt, 1), '0.25') + inp(L, id + '-ff', ['基金中的基金表現費 %', 'Fund-of-funds performance fee %'], d(fof.perf, 10), '1') : '') +
      `</div><div class="wr" aria-live="polite"></div>
      <p class="note2">${L(['簡化的一年期模型：管理費按期初資產計算；表現費按扣除管理費後、超出門檻回報和高水位的部分計算。', 'Simplified one-year model: the management fee is charged on starting assets; the performance fee applies to returns after the management fee and above both the hurdle and the high-water mark.'])}</p>`;
    function calc() {
      const a = val(el, id + '-a');
      const g = a * val(el, id + '-g') / 100;
      const m = a * val(el, id + '-m') / 100;
      const after = g - m;
      const base = Math.max(0, after - a * val(el, id + '-h') / 100 - a * val(el, id + '-w') / 100);
      const pf = base * val(el, id + '-f') / 100;
      const net = after - pf;
      const pct = (x) => (a ? sgn(x / a * 100, 2) + '%' : '—');
      let s = fig(L, ['扣費前盈利', 'Gross profit'], money(g, 2) + 'm') + fig(L, ['管理費', 'Management fee'], money(m, 2) + 'm') + fig(L, ['表現費', 'Performance fee'], money(pf, 2) + 'm') +
        fig(L, fof ? ['基金層面的淨回報', 'Net return at fund level'] : ['投資者淨回報', 'Net return to investors'], pct(net), tone(net));
      let fees = m + pf;
      if (fof) {
        const fm = a * val(el, id + '-fm') / 100;
        const a2 = net - fm;
        const pf2 = Math.max(0, a2) * val(el, id + '-ff') / 100;
        const fin = a2 - pf2;
        fees += fm + pf2;
        s += fig(L, ['基金中的基金管理費', 'Fund-of-funds management fee'], money(fm, 2) + 'm') + fig(L, ['基金中的基金表現費', 'Fund-of-funds performance fee'], money(pf2, 2) + 'm') + fig(L, ['投資者最終淨回報', 'Final net return to investors'], pct(fin), tone(fin));
      }
      s += fig(L, ['總費用', 'Total fees'], money(fees, 2) + 'm') + fig(L, ['費用佔扣費前盈利', 'Fees as a share of gross profit'], g > 0 ? fmt(fees / g * 100, 1) + '%' : '—');
      el.querySelector('.wr').innerHTML = s;
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
  };

  /* amm: a constant-product liquidity pool (x × y = k) on a decentralised exchange.
     params: { x: tokens, y: stablecoins, fee (%), dy: stablecoins swapped in } */
  W.amm = function (el, p, h) {
    const { L } = h;
    const id = 'w' + (++uid);
    el.innerHTML = head(L, p) +
      `<div class="wf">${inp(L, id + '-x', ['池內代幣數量', 'Tokens in the pool'], p.x || 100, '10')}${inp(L, id + '-y', ['池內穩定幣數量', 'Stablecoins in the pool'], p.y || 300000, '10000')}${inp(L, id + '-f', ['交易費 %', 'Swap fee %'], p.fee == null ? 0.3 : p.fee, '0.05')}${inp(L, id + '-d', ['放入多少穩定幣買代幣', 'Stablecoins you swap in'], p.dy || 30000, '1000')}</div>
      <div class="wr" aria-live="polite"></div>
      <p class="wl">${L(['這個池遵守 x × y = k：你放入穩定幣、取走代幣，池內代幣變少，價格便自動上升。交易額相對池的規模越大，價格影響就越大。', 'The pool keeps x × y = k: as you add stablecoins and take tokens out, tokens become scarcer and the price rises automatically. The bigger the trade relative to the pool, the bigger the price impact.'])}</p>`;
    function calc() {
      const x = val(el, id + '-x'), y = val(el, id + '-y'), f = val(el, id + '-f') / 100, dy = val(el, id + '-d');
      const k = x * y;
      const x2 = y + dy * (1 - f) > 0 ? k / (y + dy * (1 - f)) : x;
      const dx = x - x2;
      const p0 = x ? y / x : NaN;
      const eff = dx > 0 ? dy / dx : NaN;
      const imp = (eff / p0 - 1) * 100;
      const p1 = x2 > 0 ? (y + dy) / x2 : NaN;
      el.querySelector('.wr').innerHTML =
        fig(L, ['交易前價格', 'Price before'], money(p0, 2)) +
        fig(L, ['你收到的代幣', 'Tokens you receive'], fmt(dx, 4)) +
        fig(L, ['平均成交價', 'Average price paid'], money(eff, 2)) +
        fig(L, ['價格影響（含交易費）', 'Price impact (incl. fee)'], sgn(imp, 2) + '%', imp > 0 ? 'neg' : '') +
        fig(L, ['交易後的池內價格', 'Pool price after'], money(p1, 2));
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
  };

  /* ---------- small SVG charts: numbers only, so they read the same in every language ---------- */
  function nice(min, max, n = 4) {
    if (!(max > min)) max = min + 1;
    const raw = (max - min) / Math.max(1, n);
    const pw = Math.pow(10, Math.floor(Math.log10(raw)));
    const m = raw / pw;
    const st = (m <= 1 ? 1 : m <= 2 ? 2 : m <= 2.5 ? 2.5 : m <= 5 ? 5 : 10) * pw;
    const lo = Math.floor(min / st + 1e-9) * st;
    const hi = Math.ceil(max / st - 1e-9) * st;
    const t = [];
    for (let v = lo; v <= hi + st / 2; v += st) t.push(Math.abs(v) < st / 1e6 ? 0 : +v.toPrecision(12));
    return { lo, hi, t };
  }
  const whole = (x) => Math.abs(x - Math.round(x)) < 1e-9;
  const kf = (v) => {
    const a = Math.abs(v);
    const s = v < 0 ? '−' : '';
    if (a >= 1e6) return s + fmt(a / 1e6, whole(a / 1e6) ? 0 : 1) + 'm';
    if (a >= 1e3) return s + fmt(a / 1e3, whole(a / 1e3) ? 0 : 1) + 'k';
    return s + fmt(a, whole(a) ? 0 : 1);
  };
  const pf = (v) => fmt(v, whole(v) ? 0 : 1) + '%';
  function chart(o) {
    const w = Math.max(260, Math.round(o.w || 560));
    const hh = Math.round(o.h || Math.min(300, Math.max(200, w * 0.46)));
    const l = o.l == null ? 52 : o.l, r = 16, t = 14, b = 30;
    const X = (x) => l + (x - o.x[0]) / (o.x[1] - o.x[0]) * (w - l - r);
    const Y = (y) => t + (o.y[1] - y) / (o.y[1] - o.y[0]) * (hh - t - b);
    const P = (pts) => pts.map(([x, y]) => `${X(x).toFixed(1)},${Y(y).toFixed(1)}`).join(' ');
    const xf = o.xf || ((v) => fmt(v, 0));
    const yf = o.yf || ((v) => fmt(v, 0));
    const cid = 'cp' + (++uid);
    let s = `<svg class="ch" viewBox="0 0 ${w} ${hh}" width="${w}" height="${hh}" aria-hidden="true"><defs><clipPath id="${cid}"><rect x="${l}" y="${t - 6}" width="${w - l - r}" height="${hh - t - b + 12}"/></clipPath></defs>`;
    (o.yt || []).forEach((v) => { const y = Y(v).toFixed(1); s += `<line class="gl" x1="${l}" x2="${w - r}" y1="${y}" y2="${y}"/><text class="tk" x="${l - 8}" y="${(+y + 4).toFixed(1)}" text-anchor="end">${yf(v)}</text>`; });
    (o.xt || []).filter((v) => v >= Math.min(o.x[0], o.x[1]) && v <= Math.max(o.x[0], o.x[1])).forEach((v) => { const x = X(v), e = x > w - r - 14; s += `<text class="tk" x="${(e ? Math.min(x + 6, w - 1) : x).toFixed(1)}" y="${hh - 9}" text-anchor="${e ? 'end' : 'middle'}">${xf(v)}</text>`; });
    s += `<g clip-path="url(#${cid})">`;
    (o.areas || []).forEach((a) => { s += `<polygon class="${a.c || 'a1'}" points="${P(a.pts)}"/>`; });
    if (o.zero && o.y[0] < 0 && o.y[1] > 0) s += `<line class="zl" x1="${l}" x2="${w - r}" y1="${Y(0).toFixed(1)}" y2="${Y(0).toFixed(1)}"/>`;
    (o.vx || []).forEach((v) => { s += `<line class="${v.c || 'vx'}" x1="${X(v.x).toFixed(1)}" x2="${X(v.x).toFixed(1)}" y1="${t}" y2="${hh - b}"/>`; });
    (o.hy || []).forEach((v) => { const y = Y(v.y).toFixed(1); s += `<line class="${v.c || 'vx'}" x1="${l}" x2="${w - r}" y1="${y}" y2="${y}"/>`; });
    (o.lines || []).forEach((ln) => { s += `<polyline class="${ln.c || 'l1'}" points="${P(ln.pts)}"/>`; });
    (o.dots || []).forEach((d) => { s += `<circle class="${d.c || 'dt'}" cx="${X(d.x).toFixed(1)}" cy="${Y(d.y).toFixed(1)}" r="${d.r || 5}"/>`; });
    s += `</g><line class="ax" x1="${l}" x2="${w - r}" y1="${hh - b}" y2="${hh - b}"/>`;
    (o.txt || []).forEach((t) => { s += `<text class="tl" x="${(X(t.x) + (t.dx == null ? 8 : t.dx)).toFixed(1)}" y="${(Y(t.y) + (t.dy == null ? -8 : t.dy)).toFixed(1)}" text-anchor="${t.a || 'start'}">${t.t}</text>`; });
    return s + '</svg>';
  }
  const cw = (el) => { const c = el.querySelector('.chw'); return (c && c.clientWidth) || 560; };
  function onWidth(el, f) {
    if (typeof ResizeObserver !== 'function') return;
    let last = Math.round(el.clientWidth);
    new ResizeObserver(() => { const w = Math.round(el.clientWidth); if (w && Math.abs(w - last) > 6) { last = w; f(); } }).observe(el);
  }
  const legend = (L, items) => `<p class="lg">${items.map(([c, lab]) => `<span><i class="${c}"></i>${L(lab)}</span>`).join('')}</p>`;
  const segBtns = (L, key, items, cur) => `<div class="seg" role="group">${items.map(([k, lab]) => `<button type="button" data-${key}="${k}" aria-pressed="${String(k) === String(cur)}">${L(lab)}</button>`).join('')}</div>`;
  function segClick(el, key, f) {
    el.addEventListener('click', (e) => {
      const b = e.target.closest(`button[data-${key}]`);
      if (!b || !el.contains(b)) return;
      el.querySelectorAll(`button[data-${key}]`).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      f(b.dataset[key]);
    });
  }

  /* tvm: one sum growing at compound and at simple interest.
     params: { pv, rate (%), years, m (compounding periods a year) } */
  W.tvm = function (el, p, h) {
    const { L } = h;
    const id = 'w' + (++uid);
    let m = p.m || 1;
    el.innerHTML = head(L, p) +
      `<div class="wf">${inp(L, id + '-pv', ['現值（今天的金額）', 'Present value (today)'], p.pv || 10000, '1000')}${inp(L, id + '-r', ['年利率 %', 'Annual rate %'], p.rate == null ? 6 : p.rate, '0.5')}${inp(L, id + '-n', ['年期', 'Years'], p.years || 10, '1', 'min="0" max="100"')}</div>
      <p class="wt">${L(['複利頻率', 'Compounding'])}</p>` +
      segBtns(L, 'm', [[1, ['每年', 'Annual']], [2, ['每半年', 'Semi-annual']], [4, ['每季', 'Quarterly']], [12, ['每月', 'Monthly']], [365, ['每日', 'Daily']]], m) +
      `<div class="wr" aria-live="polite"></div><div class="chw"></div>${legend(L, [['k2', ['複利', 'Compound interest']], ['k4', ['單利', 'Simple interest']]])}`;
    function calc() {
      const pv = val(el, id + '-pv'), r = val(el, id + '-r') / 100, n = Math.min(100, Math.max(0, val(el, id + '-n')));
      const fv = (t) => pv * Math.pow(1 + r / m, m * t);
      const sv = (t) => pv * (1 + r * t);
      const ear = Math.pow(1 + r / m, m) - 1;
      const dbl = ear > 0 ? Math.log(2) / Math.log(1 + ear) : NaN;
      el.querySelector('.wr').innerHTML =
        fig(L, ['終值（複利）', 'Future value (compound)'], money(fv(n), 2)) +
        fig(L, ['終值（單利）', 'Future value (simple)'], money(sv(n), 2)) +
        fig(L, ['複利賺得的利息', 'Interest earned (compound)'], money(fv(n) - pv, 2)) +
        fig(L, ['實際年利率（EAR）', 'Effective annual rate (EAR)'], fmt(ear * 100, 3) + '%') +
        fig(L, ['翻一倍所需年數', 'Years to double'], fmt(dbl, 1)) +
        fig(L, ['72 法則的估算', 'Rule of 72 estimate'], r > 0 ? fmt(72 / (r * 100), 1) : '—');
      const N = Math.max(1, n);
      const pts = (f) => Array.from({ length: 41 }, (_, i) => [N * i / 40, f(N * i / 40)]);
      const yy = nice(Math.min(0, pv), Math.max(fv(N), sv(N), pv));
      const xx = nice(0, N, Math.min(N, 5));
      el.querySelector('.chw').innerHTML = chart({ w: cw(el), x: [0, N], y: [yy.lo, yy.hi], xt: xx.t.filter((v) => v <= N), yt: yy.t, yf: kf, lines: [{ pts: pts(sv), c: 'l4' }, { pts: pts(fv), c: 'l2' }] });
      h.tag(el);
    }
    el.addEventListener('input', calc);
    segClick(el, 'm', (v) => { m = +v; calc(); });
    calc();
    onWidth(el, calc);
  };

  /* npv: net present value and IRR of a cash-flow series, with the NPV profile.
     params: { rate (%), cfs: [year 0, year 1, ...] } */
  W.npv = function (el, p, h) {
    const { L, T } = h;
    const id = 'w' + (++uid);
    const cfs = p.cfs || [-100000, 30000, 30000, 30000, 30000, 30000];
    el.innerHTML = head(L, p) +
      `<div class="wf">${inp(L, id + '-r', ['折現率（要求回報）%', 'Discount rate (required return) %'], p.rate == null ? 8 : p.rate, '0.5')}</div>
      <div class="tw"><table><thead><tr><th>${L(['年', 'Year'])}</th><th>${L(['現金流（可改）', 'Cash flow (edit)'])}</th><th>${L(['折現因子', 'Discount factor'])}</th><th>${L(['現值', 'Present value'])}</th></tr></thead><tbody>` +
      cfs.map((c, t) => `<tr><td>${t}</td><td><input id="${id}-c${t}" type="number" value="${c}" step="1000" inputmode="decimal" aria-label="${T([`第 ${t} 年的現金流`, `Cash flow in year ${t}`])}"></td><td data-df="${t}"></td><td data-pv="${t}"></td></tr>`).join('') +
      `</tbody></table></div><div class="wr" aria-live="polite"></div><p class="wl"></p><div class="chw"></div>${legend(L, [['k1', ['淨現值曲線：不同折現率下的 NPV', 'NPV profile: NPV at each discount rate']], ['d3', ['內部回報率（NPV = 0）', 'IRR (NPV = 0)']], ['dt', ['你輸入的折現率', 'Your discount rate']]])}`;
    function calc() {
      const r = val(el, id + '-r') / 100;
      const cf = cfs.map((_, t) => val(el, `${id}-c${t}`));
      const npv = (x) => cf.reduce((a, c, t) => a + c / Math.pow(1 + x, t), 0);
      cf.forEach((c, t) => {
        const df = 1 / Math.pow(1 + r, t);
        el.querySelector(`[data-df="${t}"]`).textContent = fmt(df, 4);
        const cell = el.querySelector(`[data-pv="${t}"]`);
        cell.textContent = money(c * df, 0);
        cell.className = tone(c);
      });
      const v = npv(r);
      let irr = NaN, lo = -0.99, hi = 10;
      if (npv(lo) * npv(hi) < 0) {
        for (let i = 0; i < 200; i++) { const mid = (lo + hi) / 2; if (npv(lo) * npv(mid) <= 0) hi = mid; else lo = mid; }
        irr = (lo + hi) / 2;
      }
      el.querySelector('.wr').innerHTML =
        fig(L, ['淨現值（NPV）', 'Net present value (NPV)'], (v > 0.005 ? '+' : '') + money(v, 2), tone(v)) +
        fig(L, ['內部回報率（IRR）', 'Internal rate of return (IRR)'], Number.isFinite(irr) ? fmt(irr * 100, 2) + '%' : '—') +
        fig(L, ['未折現的現金流總和', 'Undiscounted total'], money(cf.reduce((a, c) => a + c, 0), 2));
      const rp = fmt(r * 100, 1);
      el.querySelector('.wl').innerHTML = Math.abs(v) < 0.005
        ? L([`按 ${rp}% 折現，淨現值剛好是零：項目的回報正好等於要求回報。`, `At ${rp}%, NPV is exactly zero: the project earns exactly the required return.`])
        : v > 0
          ? L([`按 ${rp}% 折現，淨現值是正數：項目的回報高於要求回報，按 NPV 規則應該接受。`, `At ${rp}%, NPV is positive: the project earns more than the required return, so the NPV rule says accept.`])
          : L([`按 ${rp}% 折現，淨現值是負數：項目的回報低於要求回報，按 NPV 規則應該拒絕。`, `At ${rp}%, NPV is negative: the project earns less than the required return, so the NPV rule says reject.`]);
      const rmax = Math.max(20, Math.min(60, Math.max(Number.isFinite(irr) && irr > 0 ? irr * 100 + 10 : 30, r * 100 + 5)));
      const pts = Array.from({ length: 61 }, (_, i) => { const x = rmax * i / 60; return [x, npv(x / 100)]; });
      const ys = pts.map((q) => q[1]).concat([v]);
      const yy = nice(Math.min(0, ...ys), Math.max(0, ...ys));
      const xx = nice(0, rmax, 5);
      const dots = [];
      if (r >= 0 && r * 100 <= rmax) dots.push({ x: r * 100, y: v, c: 'dt' });
      if (Number.isFinite(irr) && irr >= 0 && irr * 100 <= rmax) dots.push({ x: irr * 100, y: 0, c: 'd3' });
      el.querySelector('.chw').innerHTML = chart({ w: cw(el), x: [0, rmax], y: [yy.lo, yy.hi], xt: xx.t.filter((t) => t <= rmax + 1e-9), yt: yy.t, xf: pf, yf: kf, zero: true, lines: [{ pts, c: 'l1' }], dots });
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
    onWidth(el, calc);
  };

  /* loan: level monthly payments on a loan or mortgage.
     params: { principal, rate (%), years, ca: false for monthly compounding } */
  W.loan = function (el, p, h) {
    const { L } = h;
    const id = 'w' + (++uid);
    let ca = p.ca !== false;
    el.innerHTML = head(L, p) +
      `<div class="wf">${inp(L, id + '-p', ['貸款額', 'Loan amount'], p.principal || 500000, '10000')}${inp(L, id + '-r', ['年利率 %', 'Annual rate %'], p.rate == null ? 5 : p.rate, '0.05')}${inp(L, id + '-n', ['攤還年期', 'Amortisation (years)'], p.years || 25, '1', 'min="1" max="40"')}</div>` +
      segBtns(L, 'ca', [[1, ['每半年複利（加拿大按揭的做法）', 'Semi-annual compounding (Canadian mortgages)']], [0, ['每月複利', 'Monthly compounding']]], ca ? 1 : 0) +
      `<div class="wr" aria-live="polite"></div><div class="chw"></div>${legend(L, [['k1', ['每年年底尚欠的本金', 'Balance owing at each year-end']]])}
      <p class="note2">${L(['示例計算：每月供款，利率整段期間不變；未計按揭保險、稅項和提早還款。', 'Illustration only: monthly payments at one rate for the whole period; ignores mortgage insurance, taxes and prepayments.'])}</p>`;
    function calc() {
      const P = val(el, id + '-p'), a = val(el, id + '-r') / 100;
      const yrs = Math.min(40, Math.max(1, Math.round(val(el, id + '-n'))));
      const i = ca ? Math.pow(1 + a / 2, 1 / 6) - 1 : a / 12;
      const N = yrs * 12;
      const pay = Math.abs(i) > 1e-12 ? P * i / (1 - Math.pow(1 + i, -N)) : P / N;
      const bal = (k) => (Math.abs(i) > 1e-12 ? P * Math.pow(1 + i, k) - pay * (Math.pow(1 + i, k) - 1) / i : P - pay * k);
      el.querySelector('.wr').innerHTML =
        fig(L, ['每月供款', 'Monthly payment'], money(pay, 2)) +
        fig(L, ['總供款', 'Total paid'], money(pay * N, 0)) +
        fig(L, ['總利息', 'Total interest'], money(pay * N - P, 0)) +
        fig(L, ['第一期供款中的利息', 'Interest in the first payment'], money(P * i, 2)) +
        fig(L, ['第一期供款中的本金', 'Principal in the first payment'], money(pay - P * i, 2)) +
        fig(L, ['實際年利率', 'Effective annual rate'], fmt((Math.pow(1 + i, 12) - 1) * 100, 3) + '%');
      const pts = Array.from({ length: yrs + 1 }, (_, y) => [y, Math.max(0, bal(y * 12))]);
      const yy = nice(0, Math.max(1, P), 5);
      const xx = nice(0, yrs, 5);
      el.querySelector('.chw').innerHTML = chart({ w: cw(el), x: [0, yrs], y: [0, yy.hi], xt: xx.t.filter((v) => v <= yrs), yt: yy.t, yf: kf, lines: [{ pts, c: 'l1' }] });
      h.tag(el);
    }
    el.addEventListener('input', calc);
    segClick(el, 'ca', (v) => { ca = v === '1'; calc(); });
    calc();
    onWidth(el, calc);
  };

  /* stats: central tendency and dispersion for one or two data sets.
     params: { sets: [{ n:[zh,en], d:[numbers] }], unit: '%' } */
  W.stats = function (el, p, h) {
    const { L } = h;
    const id = 'w' + (++uid);
    const sets = p.sets;
    const u = p.unit == null ? '%' : p.unit;
    const cls = ['d2', 'd3'];
    el.innerHTML = head(L, p) +
      `<div class="wf wf1">${sets.map((s, k) => `<label for="${id}-${k}"><span>${L(s.n)}</span><input id="${id}-${k}" type="text" value="${s.d.join(', ')}" spellcheck="false" autocomplete="off"></label>`).join('')}</div>
      <p class="note2">${L(['數字之間用逗號分隔，可以自行修改。', 'Separate the numbers with commas; edit them freely.'])}${p.more ? ' ' + L(['四分位數用 (n + 1) × p 的位置並以線性插值計算；偏態和峰態用大樣本近似公式，與 Excel 的 SKEW、KURT 會略有不同。', 'Quartiles use the (n + 1) × p position with linear interpolation; skewness and kurtosis use the large-sample formulas, so they differ slightly from Excel’s SKEW and KURT.']) : ''}</p>
      <div class="chw"></div>${legend(L, sets.map((s, k) => [cls[k], s.n]).concat([['k1', ['平均數', 'Mean']]]))}
      <div class="tw"><table><thead><tr><th>${L(['統計量', 'Statistic'])}</th>${sets.map((s) => `<th>${L(s.n)}</th>`).join('')}</tr></thead><tbody data-st="1"></tbody></table></div>`;
    const parse = (s) => s.split(/[\s,，;；]+/).filter(Boolean).map(Number).filter(Number.isFinite);
    function st(a) {
      const n = a.length;
      if (!n) return null;
      const mu = a.reduce((x, y) => x + y, 0) / n;
      const s = a.slice().sort((x, y) => x - y);
      const med = n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2;
      const v = n > 1 ? a.reduce((x, y) => x + (y - mu) ** 2, 0) / (n - 1) : NaN;
      const geo = u === '%' && s[0] > -100 ? (Math.pow(a.reduce((x, y) => x * (1 + y / 100), 1), 1 / n) - 1) * 100 : NaN;
      const sd = Math.sqrt(v);
      const q = (pc) => { const loc = (n + 1) * pc; if (loc <= 1) return s[0]; if (loc >= n) return s[n - 1]; const i = Math.floor(loc); return s[i - 1] + (loc - i) * (s[i] - s[i - 1]); };
      const tg = p.target == null ? 0 : p.target;
      const semi = n > 1 ? Math.sqrt(a.reduce((x, y) => x + (y < tg ? (y - tg) ** 2 : 0), 0) / (n - 1)) : NaN;
      const m3 = a.reduce((x, y) => x + (y - mu) ** 3, 0) / n, m4 = a.reduce((x, y) => x + (y - mu) ** 4, 0) / n;
      return { n, mu, med, geo, lo: s[0], hi: s[n - 1], mad: a.reduce((x, y) => x + Math.abs(y - mu), 0) / n, v, sd, q1: q(0.25), q3: q(0.75), semi, sk: sd > 0 ? m3 / sd ** 3 : NaN, ku: sd > 0 ? m4 / sd ** 4 - 3 : NaN };
    }
    function calc() {
      const data = sets.map((_, k) => parse(el.querySelector(`#${id}-${k}`).value));
      const R = data.map(st);
      const cell = (f) => R.map((r) => `<td>${r ? f(r) : '—'}</td>`).join('');
      const rows = [
        [['數據個數', 'Count'], (r) => r.n],
        [['平均數（算術）', 'Mean (arithmetic)'], (r) => fmt(r.mu, 2) + u],
        [['中位數', 'Median'], (r) => fmt(r.med, 2) + u],
        ...(u === '%' ? [[['幾何平均數（複合回報）', 'Geometric mean (compound return)'], (r) => fmt(r.geo, 2) + u]] : []),
        [['全距（最大 − 最小）', 'Range (max − min)'], (r) => fmt(r.hi - r.lo, 2) + u],
        [['平均絕對偏差', 'Mean absolute deviation'], (r) => fmt(r.mad, 2) + u],
        [['方差（樣本）', 'Variance (sample)'], (r) => fmt(r.v, 2)],
        [['標準差（樣本）', 'Standard deviation (sample)'], (r) => fmt(r.sd, 2) + u],
        [['變異係數（標準差 ÷ 平均數）', 'Coefficient of variation (SD ÷ mean)'], (r) => (r.mu > 0 ? fmt(r.sd / r.mu, 2) : '—')],
        ...(p.more ? [
          [['第一四分位數 Q1', 'First quartile, Q1'], (r) => fmt(r.q1, 2) + u],
          [['第三四分位數 Q3', 'Third quartile, Q3'], (r) => fmt(r.q3, 2) + u],
          [['四分位距 Q3 − Q1', 'Interquartile range, Q3 − Q1'], (r) => fmt(r.q3 - r.q1, 2) + u],
          [[`下行半標準差（目標 ${fmt(p.target || 0, 0)}${u}）`, `Target semideviation (target ${fmt(p.target || 0, 0)}${u})`], (r) => fmt(r.semi, 2) + u],
          [['偏態', 'Skewness'], (r) => fmt(r.sk, 2)],
          [['超額峰態', 'Excess kurtosis'], (r) => fmt(r.ku, 2)]
        ] : [])
      ];
      el.querySelector('[data-st]').innerHTML = rows.map(([lab, f]) => `<tr><td>${L(lab)}</td>${cell(f)}</tr>`).join('');
      const all = data.flat();
      const box = el.querySelector('.chw');
      if (!all.length) { box.innerHTML = ''; h.tag(el); return; }
      const xx = nice(Math.min(...all), Math.max(...all), 5);
      const w = Math.max(260, cw(el)), rowH = 40, top = 8, hh = top + rowH * data.length + 26, l = 18, r = 18;
      const X = (x) => l + (x - xx.lo) / (xx.hi - xx.lo) * (w - l - r);
      let s = `<svg class="ch" viewBox="0 0 ${w} ${hh}" width="${w}" height="${hh}" aria-hidden="true">`;
      xx.t.forEach((v) => { const x = X(v).toFixed(1); s += `<line class="gl" x1="${x}" x2="${x}" y1="${top}" y2="${hh - 26}"/><text class="tk" x="${x}" y="${hh - 8}" text-anchor="middle">${fmt(v, whole(v) ? 0 : 1)}${u}</text>`; });
      data.forEach((d, k) => {
        const y = top + rowH * k + rowH / 2;
        s += `<line class="ax" x1="${l}" x2="${w - r}" y1="${y}" y2="${y}"/>`;
        d.forEach((v) => { s += `<circle class="${cls[k] || 'dt'} op" cx="${X(v).toFixed(1)}" cy="${y}" r="7"/>`; });
        if (R[k]) { const x = X(R[k].mu).toFixed(1); s += `<line class="mu" x1="${x}" x2="${x}" y1="${y - 14}" y2="${y + 14}"/>`; }
      });
      box.innerHTML = s + '</svg>';
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
    onWidth(el, calc);
  };

  /* normal: the bell curve, the 68–95–99.7 rule and the chance of a result below a threshold.
     params: { mean, sd, x } (all in %) */
  function ncdf(z) {
    const t = 1 / (1 + 0.3275911 * Math.abs(z) / Math.SQRT2);
    const e = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-z * z / 2);
    return 0.5 * (1 + (z >= 0 ? e : -e));
  }
  W.normal = function (el, p, h) {
    const { L } = h;
    const id = 'w' + (++uid);
    el.innerHTML = head(L, p) +
      `<div class="wf">${inp(L, id + '-m', ['平均回報 %', 'Mean return %'], p.mean == null ? 7 : p.mean, '0.5')}${inp(L, id + '-s', ['標準差 %', 'Standard deviation %'], p.sd == null ? 15 : p.sd, '0.5', 'min="0.1"')}${inp(L, id + '-x', ['門檻回報 %', 'Threshold return %'], p.x == null ? 0 : p.x, '1')}</div>
      <div class="wr" aria-live="polite"></div><div class="chw"></div>${legend(L, [['a1', ['平均數 ± 1 個標準差', 'Mean ± 1 SD']], ['a2', ['平均數 ± 2 個標準差', 'Mean ± 2 SD']], ['a3', ['低於門檻', 'Below the threshold']]])}`;
    function calc() {
      const mu = val(el, id + '-m'), sd = Math.max(0.1, val(el, id + '-s')), x = val(el, id + '-x');
      const z = (x - mu) / sd;
      const rng = (k) => `${fmt(mu - k * sd, 1)}% ${L(['至', 'to'])} ${fmt(mu + k * sd, 1)}%`;
      el.querySelector('.wr').innerHTML =
        fig(L, ['約 68% 的結果落在', 'About 68% of outcomes fall in'], rng(1)) +
        fig(L, ['約 95% 的結果落在', 'About 95% fall in'], rng(2)) +
        fig(L, ['約 99.7% 的結果落在', 'About 99.7% fall in'], rng(3)) +
        fig(L, [`門檻 ${fmt(x, 1)}% 的 z 值`, `z-score of ${fmt(x, 1)}%`], fmt(z, 2)) +
        fig(L, [`回報低於 ${fmt(x, 1)}% 的機率`, `Chance of a return below ${fmt(x, 1)}%`], fmt(ncdf(z) * 100, 1) + '%');
      const pdf = (v) => Math.exp(-0.5 * ((v - mu) / sd) ** 2);
      const lo = mu - 4 * sd, hi = mu + 4 * sd;
      const curve = (a, b) => { const out = [[a, 0]]; for (let i = 0; i <= 60; i++) { const v = a + (b - a) * i / 60; out.push([v, pdf(v)]); } out.push([b, 0]); return out; };
      const W0 = cw(el);
      const xs = (W0 < 480 ? [-2, -1, 0, 1, 2] : [-3, -2, -1, 0, 1, 2, 3]).map((k) => mu + k * sd);
      const band = (a, b, c) => { const a2 = Math.max(a, x); return a2 < b ? [{ pts: curve(a2, b), c }] : []; };
      const areas = [...band(mu - 2 * sd, mu + 2 * sd, 'a2'), ...band(mu - sd, mu + sd, 'a1')];
      if (x > lo) areas.push({ pts: curve(lo, Math.min(x, hi)), c: 'a3' });
      el.querySelector('.chw').innerHTML = chart({ w: W0, l: 16, x: [lo, hi], y: [0, 1.08], xt: xs, xf: (v) => fmt(v, whole(v) ? 0 : 1) + '%', areas, vx: [{ x: Math.max(lo, Math.min(hi, x)), c: 'vx3' }], lines: [{ pts: curve(lo, hi).slice(1, -1), c: 'l1' }] });
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
    onWidth(el, calc);
  };

  /* corr: how correlation changes the risk of a two-asset portfolio.
     params: { s1, s2, w (weight of asset 1, %), rho } */
  W.corr = function (el, p, h) {
    const { L } = h;
    const id = 'w' + (++uid);
    let seed = 20261220;
    const rnd = () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    const gauss = () => Math.sqrt(-2 * Math.log(1 - rnd())) * Math.cos(2 * Math.PI * rnd());
    const N = 70;
    const xs = Array.from({ length: N }, gauss);
    let zs = Array.from({ length: N }, gauss);
    const mean = (a) => a.reduce((s, v) => s + v, 0) / a.length;
    const mx = mean(xs), mz = mean(zs);
    const xc = xs.map((v) => v - mx);
    let zc = zs.map((v) => v - mz);
    const dot = (a, b) => a.reduce((s, v, i) => s + v * b[i], 0);
    const k = dot(zc, xc) / dot(xc, xc);
    zc = zc.map((v, i) => v - k * xc[i]);
    const sx = Math.sqrt(dot(xc, xc) / N), sz = Math.sqrt(dot(zc, zc) / N);
    const X0 = xc.map((v) => v / sx), Z0 = zc.map((v) => v / sz);
    el.innerHTML = head(L, p) +
      `<div class="wf">${inp(L, id + '-a', ['股票的標準差 %', 'Shares: standard deviation %'], p.s1 == null ? 20 : p.s1, '1', 'min="0"')}${inp(L, id + '-b', ['債券的標準差 %', 'Bonds: standard deviation %'], p.s2 == null ? 8 : p.s2, '1', 'min="0"')}${inp(L, id + '-w', ['股票的比重 %', 'Weight in shares %'], p.w == null ? 60 : p.w, '5', 'min="0" max="100"')}</div>
      <label for="${id}-r" class="rg"><span>${L(['兩者回報的相關係數 ρ', 'Correlation of their returns, ρ'])} = <b data-rho></b></span><input id="${id}-r" type="range" min="-1" max="1" step="0.1" value="${p.rho == null ? 0.2 : p.rho}"></label>
      <div class="wr" aria-live="polite"></div><div class="chw"></div>
      <p class="note2">${L(['每一點代表一段期間兩項資產的回報（已標準化）：橫軸是股票，縱軸是債券。', 'Each dot is one period’s returns on the two assets (standardised): shares across, bonds up.'])}</p>`;
    function calc() {
      const s1 = val(el, id + '-a'), s2 = val(el, id + '-b'), w = Math.min(100, Math.max(0, val(el, id + '-w'))) / 100;
      const rho = Math.max(-1, Math.min(1, val(el, id + '-r')));
      const sp = Math.sqrt(Math.max(0, w * w * s1 * s1 + (1 - w) ** 2 * s2 * s2 + 2 * w * (1 - w) * rho * s1 * s2));
      const avg = w * s1 + (1 - w) * s2;
      el.querySelector('[data-rho]').textContent = fmt(rho, 1);
      el.querySelector('.wr').innerHTML =
        fig(L, ['組合的標準差', 'Portfolio standard deviation'], fmt(sp, 2) + '%') +
        fig(L, ['兩者標準差的加權平均（ρ = 1 時的組合風險）', 'Weighted average of the two (portfolio risk if ρ = 1)'], fmt(avg, 2) + '%') +
        fig(L, ['分散投資減少的風險', 'Risk removed by diversifying'], fmt(avg - sp, 2) + '%', avg - sp > 0.005 ? 'pos' : '');
      const q = Math.sqrt(Math.max(0, 1 - rho * rho));
      const dots = X0.map((x, i) => ({ x, y: rho * x + q * Z0[i], c: 'd2 op', r: 4.5 }));
      el.querySelector('.chw').innerHTML = chart({ w: cw(el), h: Math.min(320, Math.max(220, cw(el) * 0.5)), l: 16, x: [-3.2, 3.2], y: [-3.2, 3.2], zero: true, vx: [{ x: 0, c: 'zl' }], dots });
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
    onWidth(el, calc);
  };

  /* ddm: constant-growth dividend discount model, with a sensitivity grid.
     params: { d1, r (%), g (%) } */
  W.ddm = function (el, p, h) {
    const { L } = h;
    const id = 'w' + (++uid);
    el.innerHTML = head(L, p) +
      `<div class="wf">${inp(L, id + '-d', ['明年的每股股息 D₁', 'Next year’s dividend per share, D₁'], p.d1 == null ? 2 : p.d1, '0.1')}${inp(L, id + '-r', ['要求回報率 r %', 'Required return r %'], p.r == null ? 8 : p.r, '0.5')}${inp(L, id + '-g', ['股息每年增長率 g %', 'Dividend growth g % a year'], p.g == null ? 4 : p.g, '0.5')}</div>
      <div class="wr" aria-live="polite"></div><p class="wl"></p>
      <p class="wt">${L(['敏感度：r 和 g 各改變 1 個百分點', 'Sensitivity: r and g each moved by 1 percentage point'])}</p>
      <div class="tw"><table class="sens"><thead data-h="1"></thead><tbody data-b="1"></tbody></table></div>`;
    function calc() {
      const d = val(el, id + '-d'), r = val(el, id + '-r'), g = val(el, id + '-g');
      const V = (rr, gg) => (rr > gg ? d / ((rr - gg) / 100) : NaN);
      const v = V(r, g);
      el.querySelector('.wr').innerHTML =
        fig(L, ['每股內在價值 V₀ = D₁ ÷ (r − g)', 'Intrinsic value per share V₀ = D₁ ÷ (r − g)'], Number.isFinite(v) ? money(v, 2) : '—') +
        fig(L, ['隱含的股息率 D₁ ÷ V₀', 'Implied dividend yield D₁ ÷ V₀'], Number.isFinite(v) ? fmt(r - g, 2) + '%' : '—');
      el.querySelector('.wl').innerHTML = Number.isFinite(v) ? '' : `<span class="neg">${L(['要求回報率必須高於增長率，這個模型才成立。', 'The required return must be higher than the growth rate for this model to work.'])}</span>`;
      const rs = [r - 1, r, r + 1], gs = [g + 1, g, g - 1];
      el.querySelector('[data-h]').innerHTML = `<tr><th>${L(['g ＼ r', 'g \\ r'])}</th>${rs.map((x) => `<th>${fmt(x, 1)}%</th>`).join('')}</tr>`;
      el.querySelector('[data-b]').innerHTML = gs.map((gg, i) => `<tr><td>${fmt(gg, 1)}%</td>${rs.map((rr, j) => { const x = V(rr, gg); return `<td class="${i === 1 && j === 1 ? 'hl' : ''}">${Number.isFinite(x) ? money(x, 2) : '—'}</td>`; }).join('')}</tr>`).join('');
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
  };

  /* bond: price, yield and duration of a plain coupon bond, with the price-yield curve.
     params: { face, coupon (%), years, ytm (%), freq (1 or 2) } */
  function bondCalc(F, c, n, y, f) {
    const N = Math.max(1, Math.round(n * f)), cp = F * c / f, yy = y / f;
    let pr = 0, d = 0;
    for (let t = 1; t <= N; t++) { const pv = (cp + (t === N ? F : 0)) / Math.pow(1 + yy, t); pr += pv; d += (t / f) * pv; }
    const mac = d / pr;
    return { pr, mac, mod: mac / (1 + yy) };
  }
  W.bond = function (el, p, h) {
    const { L } = h;
    const id = 'w' + (++uid);
    let fq = p.freq || 1;
    el.innerHTML = head(L, p) +
      `<div class="wf">${inp(L, id + '-f', ['面值', 'Face value'], p.face || 1000, '100')}${inp(L, id + '-c', ['票面利率 %', 'Coupon rate %'], p.coupon == null ? 4 : p.coupon, '0.25')}${inp(L, id + '-n', ['距離到期（年）', 'Years to maturity'], p.years || 5, '1', 'min="1" max="50"')}${inp(L, id + '-y', ['到期孳息率 %', 'Yield to maturity %'], p.ytm == null ? 5 : p.ytm, '0.25')}</div>` +
      segBtns(L, 'fq', [[1, ['每年付息一次', 'Annual coupons']], [2, ['每半年付息一次', 'Semi-annual coupons']]], fq) +
      `<div class="wr" aria-live="polite"></div><div class="chw"></div>${legend(L, [['k1', ['價格與孳息的關係', 'Price against yield']], ['k4', ['用存續期估算（直線）', 'Duration estimate (straight line)']], ['dt', ['現在的價格', 'Current price']]])}`;
    function calc() {
      const F = val(el, id + '-f'), c = val(el, id + '-c') / 100, n = Math.min(50, Math.max(1, val(el, id + '-n'))), y = Math.max(-0.5, val(el, id + '-y')) / 100;
      const b = bondCalc(F, c, n, y, fq);
      const up = bondCalc(F, c, n, y + 0.01, fq).pr, dn = bondCalc(F, c, n, y - 0.01, fq).pr;
      const chg = (x) => (x / b.pr - 1) * 100;
      const st = Math.abs(b.pr - F) < 0.005 ? ['平價', 'At par'] : b.pr > F ? ['溢價', 'Premium'] : ['折讓', 'Discount'];
      el.querySelector('.wr').innerHTML =
        fig(L, ['債券價格', 'Bond price'], money(b.pr, 2)) +
        fig(L, ['佔面值的百分比', 'Price as % of face value'], fmt(b.pr / F * 100, 3)) +
        fig(L, ['相對面值', 'Versus face value'], L(st)) +
        fig(L, ['當期孳息率（年票息 ÷ 價格）', 'Current yield (annual coupon ÷ price)'], fmt(F * c / b.pr * 100, 2) + '%') +
        fig(L, ['麥考利存續期（年）', 'Macaulay duration (years)'], fmt(b.mac, 2)) +
        fig(L, ['修正存續期', 'Modified duration'], fmt(b.mod, 2)) +
        fig(L, ['孳息上升 1 個百分點：實際（估算）', 'Yield up 1 point: actual (estimate)'], `${sgn(chg(up), 2)}% <small>(${sgn(-b.mod, 2)}%)</small>`, 'neg') +
        fig(L, ['孳息下跌 1 個百分點：實際（估算）', 'Yield down 1 point: actual (estimate)'], `${sgn(chg(dn), 2)}% <small>(${sgn(b.mod, 2)}%)</small>`, 'pos');
      const y0 = y * 100, a = Math.max(0, y0 - 4), z = y0 + 4;
      const pts = Array.from({ length: 41 }, (_, i) => { const yy = a + (z - a) * i / 40; return [yy, bondCalc(F, c, n, yy / 100, fq).pr]; });
      const tan = [[a, b.pr * (1 - b.mod * (a - y0) / 100)], [z, b.pr * (1 - b.mod * (z - y0) / 100)]];
      const ys = pts.map((q) => q[1]).concat(tan.map((q) => q[1]));
      const yy = nice(Math.min(...ys), Math.max(...ys));
      const xx = nice(a, z, 4);
      el.querySelector('.chw').innerHTML = chart({ w: cw(el), x: [a, z], y: [yy.lo, yy.hi], xt: xx.t.filter((v) => v >= a - 1e-9 && v <= z + 1e-9), yt: yy.t, xf: pf, yf: kf, lines: [{ pts: tan, c: 'l4' }, { pts, c: 'l1' }], dots: [{ x: y0, y: b.pr, c: 'dt' }] });
      h.tag(el);
    }
    el.addEventListener('input', calc);
    segClick(el, 'fq', (v) => { fq = +v; calc(); });
    calc();
    onWidth(el, calc);
  };

  /* lines: compare curve shapes, such as yield curves or futures curves.
     params: { x: [axis labels], sets: [{ t:[zh,en], y:[...], d:[zh,en] }], unit: '%' or '$', cap: [zh,en] } */
  W.lines = function (el, p, h) {
    const { L } = h;
    let k = 0;
    const u = p.unit == null ? '%' : p.unit;
    el.innerHTML = head(L, p) + segBtns(L, 'k', p.sets.map((s, i) => [i, s.t]), 0) +
      `<div class="chw"></div>${p.cap ? `<p class="note2">${L(p.cap)}</p>` : ''}<p class="wl" aria-live="polite"></p>`;
    function calc() {
      const all = p.sets.flatMap((s) => s.y);
      const pad = u === '%' ? 0.2 : u === '$' ? 1 : 0;
      const yy = nice(Math.min(...all) - pad, Math.max(...all) + pad, 4);
      const n = p.x.length;
      const yf = u === '%' ? (v) => fmt(v, whole(v) ? 0 : 1) + '%' : u === '$' ? (v) => (v < 0 ? '−$' : '$') + fmt(Math.abs(v), whole(v) ? 0 : 1) : (v) => fmt(v, whole(v) ? 0 : 1);
      const lines = p.sets.map((s, i) => ({ pts: s.y.map((v, j) => [j, v]), c: i === k ? 'l2' : 'l5' }));
      lines.push(lines.splice(k, 1)[0]);
      const dots = p.sets[k].y.map((v, j) => ({ x: j, y: v, c: 'd2' }));
      el.querySelector('.chw').innerHTML = chart({ w: cw(el), x: [-0.3, n - 0.7], y: [yy.lo, yy.hi], xt: p.x.map((_, j) => j), xf: (j) => p.x[j], yt: yy.t, yf, lines, dots });
      el.querySelector('.wl').innerHTML = L(p.sets[k].d);
      h.tag(el);
    }
    segClick(el, 'k', (v) => { k = +v; calc(); });
    calc();
    onWidth(el, calc);
  };

  /* futures: daily marking to market and margin calls on one futures contract.
     params: { mult, im, mm, path: [settlement prices, day 0 first] } */
  W.futures = function (el, p, h) {
    const { L, T } = h;
    const id = 'w' + (++uid);
    let side = 'long';
    const path = p.path || [1500, 1510, 1495, 1470, 1480, 1505];
    el.innerHTML = head(L, p) +
      segBtns(L, 'sd', [['long', ['買入一張合約（長倉）', 'Buy one contract (long)']], ['short', ['賣出一張合約（短倉）', 'Sell one contract (short)']]], side) +
      `<div class="wf">${inp(L, id + '-k', ['合約乘數（每點）', 'Multiplier (per point)'], p.mult || 200, '10')}${inp(L, id + '-i', ['初始保證金', 'Initial margin'], p.im || 20000, '1000')}${inp(L, id + '-m', ['維持保證金', 'Maintenance margin'], p.mm || 16000, '1000')}</div>
      <div class="tw"><table><thead><tr><th>${L(['日', 'Day'])}</th><th>${L(['結算價（可改）', 'Settlement price (edit)'])}</th><th>${L(['當日盈虧', 'Daily gain or loss'])}</th><th>${L(['追加保證金', 'Margin top-up'])}</th><th>${L(['帳戶結餘', 'Account balance'])}</th></tr></thead><tbody>` +
      path.map((v, d) => `<tr><td>${d}</td><td><input id="${id}-p${d}" type="number" value="${v}" step="5" inputmode="decimal" aria-label="${T([`第 ${d} 日的結算價`, `Settlement price on day ${d}`])}"></td><td data-vm="${d}"></td><td data-mc="${d}"></td><td data-bal="${d}"></td></tr>`).join('') +
      `</tbody></table></div><div class="wr" aria-live="polite"></div>
      <p class="note2">${L(['規則：每日收市按結算價計算盈虧；結餘跌穿維持保證金時，要把帳戶補回初始保證金的水平。', 'Rules: gains and losses are settled every day at the settlement price; if the balance falls below the maintenance margin, it must be topped back up to the initial margin.'])}</p>`;
    function calc() {
      const k = val(el, id + '-k'), im = val(el, id + '-i'), mm = val(el, id + '-m');
      const px = path.map((_, d) => val(el, `${id}-p${d}`));
      const sg = side === 'long' ? 1 : -1;
      let bal = im, pnl = 0, top = 0, calls = 0;
      px.forEach((v, d) => {
        let vm = 0, mc = 0;
        if (d) {
          vm = (v - px[d - 1]) * k * sg;
          bal += vm;
          pnl += vm;
          if (bal < mm) { mc = im - bal; bal = im; top += mc; calls++; }
        }
        const a = el.querySelector(`[data-vm="${d}"]`);
        a.textContent = d ? (vm > 0 ? '+' : '') + money(vm, 0) : '—';
        a.className = tone(vm);
        const b = el.querySelector(`[data-mc="${d}"]`);
        b.textContent = mc ? money(mc, 0) : '—';
        b.className = mc ? 'neg' : '';
        el.querySelector(`[data-bal="${d}"]`).textContent = money(bal, 0);
      });
      el.querySelector('.wr').innerHTML =
        fig(L, ['累計盈虧', 'Total gain or loss'], (pnl > 0 ? '+' : '') + money(pnl, 0), tone(pnl)) +
        fig(L, ['追收保證金次數', 'Margin calls'], String(calls)) +
        fig(L, ['存入的資金（初始 + 追加）', 'Money put in (initial + top-ups)'], money(im + top, 0)) +
        fig(L, ['最後的帳戶結餘', 'Final balance'], money(bal, 0));
      h.tag(el);
    }
    el.addEventListener('input', calc);
    segClick(el, 'sd', (v) => { side = v; calc(); });
    calc();
  };

  /* option: profit at expiry on one call or put, bought or sold.
     params: { type: 'call' | 'put', pos: 'long' | 'short', k, prem, s, mult } */
  W.option = function (el, p, h) {
    const { L } = h;
    const id = 'w' + (++uid);
    let type = p.type || 'call', pos = p.pos || 'long';
    const mult = p.mult || 100;
    el.innerHTML = head(L, p) +
      segBtns(L, 'ty', [['call', ['認購期權（call）', 'Call option']], ['put', ['認沽期權（put）', 'Put option']]], type) +
      segBtns(L, 'ps', [['long', ['買入（長倉）', 'Buy (long)']], ['short', ['沽出（短倉）', 'Sell (short)']]], pos) +
      `<div class="wf">${inp(L, id + '-k', ['行使價', 'Strike price'], p.k || 100, '1')}${inp(L, id + '-q', ['期權金（每股）', 'Premium per share'], p.prem == null ? 5 : p.prem, '0.5')}${inp(L, id + '-s', ['到期時的股價', 'Share price at expiry'], p.s || 115, '1')}</div>
      <div class="wr" aria-live="polite"></div><div class="chw"></div>${legend(L, [['k1', ['到期時每股的盈虧', 'Profit per share at expiry']], ['vx', ['行使價', 'Strike price']]])}
      <p class="note2">${L([`每張合約代表 ${mult} 股；未計佣金。`, `One contract covers ${mult} shares; commissions are ignored.`])}</p>`;
    function calc() {
      const K = Math.max(0, val(el, id + '-k')), c = Math.max(0, val(el, id + '-q')), S = Math.max(0, val(el, id + '-s'));
      const sg = pos === 'long' ? 1 : -1;
      const pay = (s) => (type === 'call' ? Math.max(0, s - K) : Math.max(0, K - s));
      const pr = (s) => sg * (pay(s) - c);
      const be = type === 'call' ? K + c : K - c;
      const inf = L(['無上限', 'Unlimited']);
      let mg, ml;
      if (type === 'call') { mg = pos === 'long' ? inf : money(c, 2); ml = pos === 'long' ? money(c, 2) : inf; }
      else { mg = pos === 'long' ? money(K - c, 2) : money(c, 2); ml = pos === 'long' ? money(c, 2) : money(K - c, 2); }
      const v = pr(S);
      el.querySelector('.wr').innerHTML =
        fig(L, [`股價 $${fmt(S, 2)} 時每股盈虧`, `Profit per share at $${fmt(S, 2)}`], (v > 0.005 ? '+' : '') + money(v, 2), tone(v)) +
        fig(L, ['每張合約的盈虧', 'Profit per contract'], (v > 0.005 ? '+' : '') + money(v * mult, 0), tone(v)) +
        fig(L, ['打和點（到期股價）', 'Break-even share price'], money(be, 2)) +
        fig(L, ['最大盈利（每股）', 'Maximum gain per share'], mg) +
        fig(L, ['最大虧損（每股）', 'Maximum loss per share'], ml);
      const a = 0, z = Math.max(2 * K, S * 1.1, 10);
      const xs = Array.from({ length: 121 }, (_, i) => a + (z - a) * i / 120).concat([K, be]).sort((x, y) => x - y);
      const pts = xs.map((s) => [s, pr(s)]);
      const ys = pts.map((q) => q[1]);
      const yy = nice(Math.min(...ys, 0), Math.max(...ys, 0), 4);
      const xx = nice(a, z, 4);
      el.querySelector('.chw').innerHTML = chart({ w: cw(el), x: [a, z], y: [yy.lo, yy.hi], xt: xx.t.filter((t) => t <= z + 1e-9), yt: yy.t, xf: (t) => '$' + fmt(t, 0), yf: (t) => (t < 0 ? '−$' : '$') + fmt(Math.abs(t), whole(t) ? 0 : 1), zero: true,
        areas: [{ pts: [[a, 0], ...pts.map(([s, y]) => [s, Math.max(0, y)]), [z, 0]], c: 'a1' }, { pts: [[a, 0], ...pts.map(([s, y]) => [s, Math.min(0, y)]), [z, 0]], c: 'a3' }],
        vx: [{ x: K, c: 'vx' }], lines: [{ pts, c: 'l1' }], dots: [{ x: Math.min(S, z), y: v, c: v >= 0 ? 'd2' : 'd3' }] });
      h.tag(el);
    }
    el.addEventListener('input', calc);
    segClick(el, 'ty', (v) => { type = v; calc(); });
    segClick(el, 'ps', (v) => { pos = v; calc(); });
    calc();
    onWidth(el, calc);
  };

  /* prop: a rental property's net operating income and value by direct capitalisation.
     params: { rent (monthly), vac (%), opex (yearly), cap (%), price } */
  W.prop = function (el, p, h) {
    const { L } = h;
    const id = 'w' + (++uid);
    el.innerHTML = head(L, p) +
      `<div class="wf">${inp(L, id + '-r', ['每月租金', 'Monthly rent'], p.rent || 3000, '100')}${inp(L, id + '-v', ['空置及欠租 %', 'Vacancy and bad debt %'], p.vac == null ? 3 : p.vac, '1')}${inp(L, id + '-o', ['每年營運開支', 'Operating expenses a year'], p.opex == null ? 9000 : p.opex, '500')}${inp(L, id + '-c', ['資本化率 %', 'Capitalisation rate %'], p.cap == null ? 4.5 : p.cap, '0.25')}${inp(L, id + '-p', ['叫價', 'Asking price'], p.price || 650000, '10000')}</div>
      <div class="wr" aria-live="polite"></div>
      <p class="note2">${L(['淨營運收入未扣除按揭利息和所得稅；營運開支包括物業稅、保險、管理費和維修。示例數字，並非任何物業的估值。', 'Net operating income is before mortgage interest and income tax; operating expenses include property tax, insurance, management or condo fees and maintenance. Example figures, not a valuation of any property.'])}</p>`;
    function calc() {
      const g = val(el, id + '-r') * 12, eff = g * (1 - val(el, id + '-v') / 100), noi = eff - val(el, id + '-o');
      const cap = val(el, id + '-c') / 100, price = val(el, id + '-p');
      el.querySelector('.wr').innerHTML =
        fig(L, ['每年租金總額', 'Gross rent a year'], money(g, 0)) +
        fig(L, ['扣除空置後的收入', 'Income after vacancy'], money(eff, 0)) +
        fig(L, ['淨營運收入（NOI）', 'Net operating income (NOI)'], money(noi, 0), tone(noi)) +
        fig(L, ['按資本化率估算的價值', 'Value at the cap rate'], cap > 0 ? money(noi / cap, 0) : '—') +
        fig(L, ['叫價隱含的資本化率', 'Cap rate implied by the asking price'], price > 0 ? fmt(noi / price * 100, 2) + '%' : '—') +
        fig(L, ['叫價的毛租金回報', 'Gross rental yield at the asking price'], price > 0 ? fmt(g / price * 100, 2) + '%' : '—');
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
  };

  /* ---------- Course 4 calculators ---------- */

  /* market: demand, supply, shifts and price controls.
     Demand Qd = (a − P) ÷ b + D and supply Qs = (P − c) ÷ d + S, where D and S are the shifts.
     params: { a, b, c, d, cp } */
  W.market = function (el, p, h) {
    const { L } = h;
    const id = 'w' + (++uid);
    const a = p.a || 100, b = p.b || 1, c = p.c == null ? 20 : p.c, d = p.d || 1;
    let ctl = 'none';
    el.innerHTML = head(L, p) +
      `<div class="wf">${inp(L, id + '-D', ['需求變動（每個價格下多買的數量）', 'Demand shift (extra quantity at every price)'], 0, '5')}${inp(L, id + '-S', ['供應變動（每個價格下多供應的數量）', 'Supply shift (extra quantity at every price)'], 0, '5')}</div>
      <p class="wt">${L(['價格管制', 'Price control'])}</p>` +
      segBtns(L, 'ct', [['none', ['沒有', 'None']], ['ceil', ['價格上限', 'Price ceiling']], ['floor', ['價格下限', 'Price floor']]], ctl) +
      `<div class="wf">${inp(L, id + '-P', ['管制價格', 'Controlled price'], p.cp || 50, '5', 'disabled')}</div>
      <div class="wr" aria-live="polite"></div><p class="wl"></p><div class="chw"></div>${legend(L, [['k1', ['需求', 'Demand']], ['k2', ['供應', 'Supply']], ['l5', ['變動前的曲線', 'Curve before the shift']], ['h3', ['管制價格', 'Controlled price']]])}
      <p class="note2">${L(['橫軸：數量；縱軸：價格。示例數字。', 'Across: quantity; up: price. Illustrative numbers.'])}</p>`;
    function calc() {
      const D = val(el, id + '-D'), S = val(el, id + '-S'), cp = val(el, id + '-P');
      el.querySelector(`#${id}-P`).disabled = ctl === 'none';
      const Qd = (P) => (a - P) / b + D, Qs = (P) => (P - c) / d + S;
      const P = (a / b + c / d + D - S) / (1 / b + 1 / d), Q = Qd(P);
      let figs = fig(L, ['均衡價格', 'Equilibrium price'], money(P, 2)) + fig(L, ['均衡數量', 'Equilibrium quantity'], fmt(Q, 1));
      let note = '';
      const dots = [{ x: Q, y: P, c: 'dt' }];
      const hy = [];
      if (ctl !== 'none') {
        hy.push({ y: cp, c: 'vx3' });
        const qd = Math.max(0, Qd(cp)), qs = Math.max(0, Qs(cp));
        const binding = ctl === 'ceil' ? cp < P - 1e-9 : cp > P + 1e-9;
        if (binding) {
          dots.push({ x: qd, y: cp, c: 'd3' }, { x: qs, y: cp, c: 'd3' });
          figs += fig(L, ['管制價格下的需求量', 'Quantity demanded at that price'], fmt(qd, 1)) + fig(L, ['管制價格下的供應量', 'Quantity supplied at that price'], fmt(qs, 1));
          if (ctl === 'ceil') {
            figs += fig(L, ['短缺', 'Shortage'], fmt(qd - qs, 1), 'neg');
            note = L(['價格上限低於均衡價格：買家想買的比賣家願意賣的多，出現短缺，實際成交量只有供應量。', 'The ceiling is below the equilibrium price: buyers want more than sellers will offer, so there is a shortage and only the quantity supplied changes hands.']);
          } else {
            figs += fig(L, ['過剩', 'Surplus'], fmt(qs - qd, 1), 'neg');
            note = L(['價格下限高於均衡價格：賣家想賣的比買家願意買的多，出現過剩，實際成交量只有需求量。', 'The floor is above the equilibrium price: sellers offer more than buyers want, so there is a surplus and only the quantity demanded changes hands.']);
          }
        } else {
          note = L(ctl === 'ceil' ? ['價格上限不低於均衡價格，所以不起作用。', 'The ceiling is not below the equilibrium price, so it has no effect.'] : ['價格下限不高於均衡價格，所以不起作用。', 'The floor is not above the equilibrium price, so it has no effect.']);
        }
      }
      el.querySelector('.wr').innerHTML = figs;
      el.querySelector('.wl').innerHTML = note;
      const X1 = 120, Y1 = 140;
      const dl = (DD) => [[0, a + b * DD], [Math.max(1, a / b + DD), 0]];
      const sl = (SS) => [[0, c - d * SS], [X1, c - d * SS + d * X1]];
      const lines = [];
      if (Math.abs(D) > 1e-9) lines.push({ pts: dl(0), c: 'l5' });
      if (Math.abs(S) > 1e-9) lines.push({ pts: sl(0), c: 'l5' });
      lines.push({ pts: dl(D), c: 'l1' }, { pts: sl(S), c: 'l2' });
      el.querySelector('.chw').innerHTML = chart({ w: cw(el), x: [0, X1], y: [0, Y1], xt: nice(0, X1, 6).t, yt: nice(0, Y1, 7).t, yf: (v) => '$' + fmt(v, 0), lines, dots, hy });
      h.tag(el);
    }
    el.addEventListener('input', calc);
    segClick(el, 'ct', (v) => { ctl = v; calc(); });
    calc();
    onWidth(el, calc);
  };

  /* elast: price elasticity of demand by the midpoint method, and what it does to revenue.
     params: { p1, p2, q1, q2 } */
  W.elast = function (el, p, h) {
    const { L } = h;
    const id = 'w' + (++uid);
    el.innerHTML = head(L, p) +
      `<div class="wf">${inp(L, id + '-p1', ['原來的價格', 'Original price'], p.p1 || 10, '0.5')}${inp(L, id + '-p2', ['新價格', 'New price'], p.p2 || 12, '0.5')}${inp(L, id + '-q1', ['原來的銷量', 'Original quantity'], p.q1 || 1000, '50')}${inp(L, id + '-q2', ['新銷量', 'New quantity'], p.q2 || 900, '50')}</div>
      <div class="wr" aria-live="polite"></div><p class="wl"></p>`;
    function calc() {
      const p1 = val(el, id + '-p1'), p2 = val(el, id + '-p2'), q1 = val(el, id + '-q1'), q2 = val(el, id + '-q2');
      const dq = (q2 - q1) / ((q1 + q2) / 2), dp = (p2 - p1) / ((p1 + p2) / 2);
      const e = Math.abs(dp) > 1e-12 ? dq / dp : NaN, ae = Math.abs(e);
      const r1 = p1 * q1, r2 = p2 * q2;
      const kind = !Number.isFinite(e) ? ['—', '—'] : ae > 1.005 ? ['有彈性（大於 1）', 'Elastic (above 1)'] : ae < 0.995 ? ['缺乏彈性（小於 1）', 'Inelastic (below 1)'] : ['單位彈性（等於 1）', 'Unit elastic (equal to 1)'];
      el.querySelector('.wr').innerHTML =
        fig(L, ['銷量變動（中點法）', 'Change in quantity (midpoint)'], sgn(dq * 100, 2) + '%', tone(dq)) +
        fig(L, ['價格變動（中點法）', 'Change in price (midpoint)'], sgn(dp * 100, 2) + '%', tone(dp)) +
        fig(L, ['需求的價格彈性', 'Price elasticity of demand'], fmt(e, 2)) +
        fig(L, ['類別（看絕對值）', 'Type (by absolute value)'], L(kind)) +
        fig(L, ['總收入：之前 → 之後', 'Total revenue: before → after'], `${money(r1, 0)} → ${money(r2, 0)}`) +
        fig(L, ['總收入變動', 'Change in revenue'], r1 ? sgn((r2 / r1 - 1) * 100, 1) + '%' : '—', tone(r2 - r1));
      const up = p2 > p1;
      el.querySelector('.wl').innerHTML = !Number.isFinite(e) ? '' : ae < 0.995
        ? L([`需求缺乏彈性：銷量變動的幅度小於價格變動，所以${up ? '加價會令總收入增加' : '減價會令總收入減少'}。`, `Demand is inelastic: quantity moves less than price, so ${up ? 'raising the price increases' : 'cutting the price reduces'} total revenue.`])
        : ae > 1.005
          ? L([`需求有彈性：銷量變動的幅度大於價格變動，所以${up ? '加價會令總收入減少' : '減價會令總收入增加'}。`, `Demand is elastic: quantity moves more than price, so ${up ? 'raising the price reduces' : 'cutting the price increases'} total revenue.`])
          : L(['單位彈性：價格和銷量的變動互相抵銷，總收入大致不變。', 'Unit elastic: the price and quantity changes offset each other, leaving revenue about the same.']);
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
  };

  /* breakeven: cost–volume–profit analysis with a break-even chart.
     params: { price, vc, fc, q } */
  W.breakeven = function (el, p, h) {
    const { L } = h;
    const id = 'w' + (++uid);
    el.innerHTML = head(L, p) +
      `<div class="wf">${inp(L, id + '-p', ['每件售價', 'Price per unit'], p.price || 50, '1')}${inp(L, id + '-v', ['每件變動成本', 'Variable cost per unit'], p.vc || 30, '1')}${inp(L, id + '-f', ['固定成本', 'Fixed costs'], p.fc || 200000, '10000')}${inp(L, id + '-q', ['銷量', 'Units sold'], p.q || 15000, '500', 'min="0"')}</div>
      <div class="wr" aria-live="polite"></div><div class="chw"></div>${legend(L, [['k2', ['總收入', 'Total revenue']], ['k1', ['總成本', 'Total cost']], ['k4', ['固定成本', 'Fixed costs']], ['d3', ['收支平衡點', 'Break-even point']], ['dt', ['目前銷量', 'Current sales']]])}`;
    function calc() {
      const pr = val(el, id + '-p'), vc = val(el, id + '-v'), fc = val(el, id + '-f'), q = Math.max(0, val(el, id + '-q'));
      const cm = pr - vc, be = cm > 0 ? fc / cm : NaN, prof = q * cm - fc;
      el.querySelector('.wr').innerHTML =
        fig(L, ['每件邊際貢獻', 'Contribution margin per unit'], money(cm, 2), tone(cm)) +
        fig(L, ['收支平衡銷量', 'Break-even units'], Number.isFinite(be) ? fmt(be, 0) : '—') +
        fig(L, ['收支平衡收入', 'Break-even revenue'], Number.isFinite(be) ? money(be * pr, 0) : '—') +
        fig(L, ['經營利潤', 'Operating profit'], (prof > 0.5 ? '+' : '') + money(prof, 0), tone(prof)) +
        fig(L, ['安全邊際', 'Margin of safety'], Number.isFinite(be) && q > 0 ? fmt((q - be) / q * 100, 1) + '%' : '—') +
        fig(L, ['經營槓桿（邊際貢獻 ÷ 經營利潤）', 'Operating leverage (contribution ÷ profit)'], prof > 0.5 ? fmt(q * cm / prof, 2) + '×' : '—');
      const xx = nice(0, Math.max(q * 1.3, Number.isFinite(be) ? be * 2 : 0, 10), 5);
      const X1 = xx.hi;
      const yy = nice(0, Math.max(X1 * Math.max(pr, 0), fc + X1 * Math.max(vc, 0), 1), 4);
      const dots = [];
      if (Number.isFinite(be) && be <= X1) dots.push({ x: be, y: be * pr, c: 'd3' });
      dots.push({ x: Math.min(q, X1), y: Math.min(q, X1) * pr, c: 'dt' });
      el.querySelector('.chw').innerHTML = chart({ w: cw(el), x: [0, X1], y: [0, yy.hi], xt: xx.t, yt: yy.t, xf: kf, yf: kf,
        lines: [{ pts: [[0, fc], [X1, fc]], c: 'l4' }, { pts: [[0, fc], [X1, fc + X1 * vc]], c: 'l1' }, { pts: [[0, 0], [X1, X1 * pr]], c: 'l2' }], dots });
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
    onWidth(el, calc);
  };

  /* gdpexp: GDP by the expenditure approach, with each part's share.
     params: { c, i, g, x, m } in billions */
  W.gdpexp = function (el, p, h) {
    const { L } = h;
    const id = 'w' + (++uid);
    const items = [['c', ['消費（C）', 'Consumption (C)'], p.c], ['i', ['投資（I）', 'Investment (I)'], p.i], ['g', ['政府支出（G）', 'Government spending (G)'], p.g], ['x', ['出口（X）', 'Exports (X)'], p.x], ['m', ['進口（M）', 'Imports (M)'], p.m]];
    el.innerHTML = head(L, p) +
      `<div class="wf">${items.map(([k, lab, v]) => inp(L, `${id}-${k}`, lab, v, '10')).join('')}</div>
      <div class="wr" aria-live="polite"></div><div class="cbars"></div>
      <p class="note2">${L(['單位：十億元。示例數字。', 'In billions of dollars. Illustrative numbers.'])}</p>`;
    function calc() {
      const v = Object.fromEntries(items.map(([k]) => [k, val(el, `${id}-${k}`)]));
      const nx = v.x - v.m, gdp = v.c + v.i + v.g + nx;
      el.querySelector('.wr').innerHTML =
        fig(L, ['國內生產總值 = C + I + G + (X − M)', 'GDP = C + I + G + (X − M)'], fmt(gdp, 0)) +
        fig(L, ['淨出口（X − M）', 'Net exports (X − M)'], sgn(nx, 0), tone(nx));
      const parts = [[['消費', 'Consumption'], v.c], [['投資', 'Investment'], v.i], [['政府支出', 'Government spending'], v.g], [['淨出口', 'Net exports'], nx]];
      el.querySelector('.cbars').innerHTML = parts.map(([lab, x]) => {
        const sh = gdp ? x / gdp * 100 : 0;
        return `<div class="cb"><span>${L(lab)}</span><span class="br"><i class="${x < 0 ? 'ng' : ''}" style="width:${Math.min(100, Math.abs(sh)).toFixed(1)}%"></i></span><b>${sgn(sh, 1)}%</b></div>`;
      }).join('');
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
  };

  /* gdpreal: nominal versus real GDP with the GDP deflator.
     params: { n1, p1, n2, p2 } */
  W.gdpreal = function (el, p, h) {
    const { L } = h;
    const id = 'w' + (++uid);
    el.innerHTML = head(L, p) +
      `<div class="wf">${inp(L, id + '-n1', ['第一年：名義 GDP', 'Year 1: nominal GDP'], p.n1 || 2000, '10')}${inp(L, id + '-p1', ['第一年：GDP 平減指數', 'Year 1: GDP deflator'], p.p1 || 100, '1')}${inp(L, id + '-n2', ['第二年：名義 GDP', 'Year 2: nominal GDP'], p.n2 || 2100, '10')}${inp(L, id + '-p2', ['第二年：GDP 平減指數', 'Year 2: GDP deflator'], p.p2 || 103, '1')}</div>
      <div class="wr" aria-live="polite"></div>
      <p class="note2">${L(['實質 GDP = 名義 GDP ÷ 平減指數 × 100（以平減指數為 100 的年份價格計算）。單位：十億元。', 'Real GDP = nominal GDP ÷ deflator × 100, in prices of the year where the deflator is 100. In billions of dollars.'])}</p>`;
    function calc() {
      const n1 = val(el, id + '-n1'), p1 = val(el, id + '-p1'), n2 = val(el, id + '-n2'), p2 = val(el, id + '-p2');
      const r1 = p1 ? n1 / p1 * 100 : NaN, r2 = p2 ? n2 / p2 * 100 : NaN;
      el.querySelector('.wr').innerHTML =
        fig(L, ['第一年實質 GDP', 'Year 1 real GDP'], fmt(r1, 2)) +
        fig(L, ['第二年實質 GDP', 'Year 2 real GDP'], fmt(r2, 2)) +
        fig(L, ['名義增長', 'Nominal growth'], sgn((n2 / n1 - 1) * 100, 2) + '%', tone(n2 - n1)) +
        fig(L, ['通脹（平減指數的變動）', 'Inflation (change in the deflator)'], sgn((p2 / p1 - 1) * 100, 2) + '%') +
        fig(L, ['實質增長', 'Real growth'], sgn((r2 / r1 - 1) * 100, 2) + '%', tone(r2 - r1));
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
  };

  /* infl: nominal and real returns, and how inflation erodes purchasing power.
     params: { nom, inf, years, amt } */
  W.infl = function (el, p, h) {
    const { L } = h;
    const id = 'w' + (++uid);
    el.innerHTML = head(L, p) +
      `<div class="wf">${inp(L, id + '-n', ['名義年回報 %', 'Nominal return % a year'], p.nom == null ? 5 : p.nom, '0.5')}${inp(L, id + '-i', ['通脹率 %', 'Inflation % a year'], p.inf == null ? 3 : p.inf, '0.5')}${inp(L, id + '-y', ['年期', 'Years'], p.years || 10, '1', 'min="1" max="60"')}${inp(L, id + '-a', ['今天的金額', 'Amount today'], p.amt || 100, '10')}</div>
      <div class="wr" aria-live="polite"></div><div class="chw"></div>${legend(L, [['k2', ['投資的名義價值', 'Investment, nominal value']], ['k1', ['投資的實質價值（今天的購買力）', 'Investment, real value (today’s money)']], ['k3', ['持有現金的購買力', 'Purchasing power of cash']]])}`;
    function calc() {
      const n = val(el, id + '-n') / 100, i = val(el, id + '-i') / 100, Y = Math.min(60, Math.max(1, Math.round(val(el, id + '-y')))), A = val(el, id + '-a');
      const real = (1 + n) / (1 + i) - 1;
      const nomV = (t) => A * Math.pow(1 + n, t), realV = (t) => nomV(t) / Math.pow(1 + i, t), cash = (t) => A / Math.pow(1 + i, t);
      el.querySelector('.wr').innerHTML =
        fig(L, ['實質回報：(1 + 名義) ÷ (1 + 通脹) − 1', 'Real return: (1 + nominal) ÷ (1 + inflation) − 1'], sgn(real * 100, 2) + '%', tone(real)) +
        fig(L, ['近似值：名義 − 通脹', 'Approximation: nominal − inflation'], sgn((n - i) * 100, 2) + '%') +
        fig(L, [`${Y} 年後投資的名義價值`, `Investment's nominal value after ${Y} years`], money(nomV(Y), 2)) +
        fig(L, ['以今天購買力計', 'In today’s money'], money(realV(Y), 2)) +
        fig(L, [`${Y} 年後現金的購買力`, `Cash's purchasing power after ${Y} years`], money(cash(Y), 2), 'neg');
      const pts = (f) => Array.from({ length: Y + 1 }, (_, t) => [t, f(t)]);
      const all = [nomV(Y), realV(Y), cash(Y), A, nomV(0)];
      const yy = nice(0, Math.max(...all), 4);
      const xx = nice(0, Y, Math.min(Y, 5));
      el.querySelector('.chw').innerHTML = chart({ w: cw(el), x: [0, Y], y: [0, yy.hi], xt: xx.t.filter((v) => v <= Y), yt: yy.t, yf: (v) => '$' + kf(v), lines: [{ pts: pts(cash), c: 'l3' }, { pts: pts(realV), c: 'l1' }, { pts: pts(nomV), c: 'l2' }] });
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
    onWidth(el, calc);
  };

  /* compadv: absolute and comparative advantage between two countries and two goods.
     params: { ax, ay, bx, by } output per worker; x = wheat (tonnes), y = machines */
  W.compadv = function (el, p, h) {
    const { L } = h;
    const id = 'w' + (++uid);
    el.innerHTML = head(L, p) +
      `<p class="wt">${L(['每名工人一年可以生產', 'What one worker can produce in a year'])}</p>
      <div class="wf">${inp(L, id + '-ax', ['甲國：小麥（噸）', 'Country A: wheat (tonnes)'], p.ax || 10, '1', 'min="0.1"')}${inp(L, id + '-ay', ['甲國：機器（台）', 'Country A: machines'], p.ay || 5, '1', 'min="0.1"')}${inp(L, id + '-bx', ['乙國：小麥（噸）', 'Country B: wheat (tonnes)'], p.bx || 6, '1', 'min="0.1"')}${inp(L, id + '-by', ['乙國：機器（台）', 'Country B: machines'], p.by || 6, '1', 'min="0.1"')}</div>
      <div class="tw"><table><thead><tr><th>${L(['機會成本', 'Opportunity cost'])}</th><th>${L(['甲國', 'Country A'])}</th><th>${L(['乙國', 'Country B'])}</th></tr></thead><tbody data-oc="1"></tbody></table></div>
      <div class="wr" aria-live="polite"></div><p class="wl"></p>`;
    function calc() {
      const ax = Math.max(1e-9, val(el, id + '-ax')), ay = Math.max(1e-9, val(el, id + '-ay')), bx = Math.max(1e-9, val(el, id + '-bx')), by = Math.max(1e-9, val(el, id + '-by'));
      const aw = ay / ax, bw = by / bx, am = ax / ay, bm = bx / by;
      el.querySelector('[data-oc]').innerHTML =
        `<tr><td>${L(['生產 1 噸小麥要放棄', 'Making 1 tonne of wheat gives up'])}</td><td>${fmt(aw, 2)} ${L(['台機器', 'machines'])}</td><td>${fmt(bw, 2)} ${L(['台機器', 'machines'])}</td></tr>` +
        `<tr><td>${L(['生產 1 台機器要放棄', 'Making 1 machine gives up'])}</td><td>${fmt(am, 2)} ${L(['噸小麥', 'tonnes of wheat'])}</td><td>${fmt(bm, 2)} ${L(['噸小麥', 'tonnes of wheat'])}</td></tr>`;
      const who = (x, y) => (Math.abs(x - y) < 1e-9 ? ['兩國相同', 'Neither'] : x > y ? ['甲國', 'Country A'] : ['乙國', 'Country B']);
      const same = Math.abs(aw - bw) < 1e-9;
      el.querySelector('.wr').innerHTML =
        fig(L, ['小麥的絕對優勢', 'Absolute advantage in wheat'], L(who(ax, bx))) +
        fig(L, ['機器的絕對優勢', 'Absolute advantage in machines'], L(who(ay, by))) +
        fig(L, ['小麥的比較優勢', 'Comparative advantage in wheat'], same ? L(['沒有', 'None']) : L(aw < bw ? ['甲國', 'Country A'] : ['乙國', 'Country B']), same ? '' : 'pos') +
        fig(L, ['機器的比較優勢', 'Comparative advantage in machines'], same ? L(['沒有', 'None']) : L(am < bm ? ['甲國', 'Country A'] : ['乙國', 'Country B']), same ? '' : 'pos');
      el.querySelector('.wl').innerHTML = same
        ? L(['兩國的機會成本相同，專門化和貿易不會帶來好處。', 'The two countries have the same opportunity costs, so specialising and trading brings no gain.'])
        : L([`兩國各自專門生產機會成本較低的產品，再以每台機器換 ${fmt(Math.min(am, bm), 2)} 至 ${fmt(Math.max(am, bm), 2)} 噸小麥之間的比率交易，雙方都會得益。`, `If each country specialises in the good with the lower opportunity cost and they trade at between ${fmt(Math.min(am, bm), 2)} and ${fmt(Math.max(am, bm), 2)} tonnes of wheat per machine, both gain.`]);
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
  };

  /* fxfwd: a forward exchange rate from covered interest rate parity.
     params: { spot (price currency per 1 unit of base), rp (%), rb (%), months } — base USD, price CAD */
  W.fxfwd = function (el, p, h) {
    const { L } = h;
    const id = 'w' + (++uid);
    el.innerHTML = head(L, p) +
      `<div class="wf">${inp(L, id + '-s', ['即期匯率 USD/CAD（1 美元兌加元）', 'Spot USD/CAD (Canadian dollars per US dollar)'], p.spot || 1.37, '0.005')}${inp(L, id + '-c', ['加元利率 %', 'Canadian dollar interest rate %'], p.rp == null ? 3 : p.rp, '0.25')}${inp(L, id + '-u', ['美元利率 %', 'US dollar interest rate %'], p.rb == null ? 4 : p.rb, '0.25')}${inp(L, id + '-m', ['期限（月）', 'Term (months)'], p.months || 12, '1', 'min="1" max="12"')}</div>
      <div class="wr" aria-live="polite"></div><p class="wl"></p>
      <p class="note2">${L(['遠期匯率 = 即期 × (1 + 加元利率 × t) ÷ (1 + 美元利率 × t)，t 以年計，採用單利。示例數字。', 'Forward = spot × (1 + CAD rate × t) ÷ (1 + USD rate × t), with t in years and simple interest. Illustrative numbers.'])}</p>`;
    function calc() {
      const S = val(el, id + '-s'), rc = val(el, id + '-c') / 100, ru = val(el, id + '-u') / 100, t = Math.min(12, Math.max(1, val(el, id + '-m'))) / 12;
      const F = S * (1 + rc * t) / (1 + ru * t);
      const pts = (F - S) * 10000;
      el.querySelector('.wr').innerHTML =
        fig(L, ['遠期匯率 USD/CAD', 'Forward USD/CAD'], fmt(F, 4)) +
        fig(L, ['遠期點數', 'Forward points'], sgn(pts, 1), tone(pts)) +
        fig(L, ['美元在遠期市場', 'The US dollar trades forward at a'], Math.abs(pts) < 0.05 ? L(['沒有溢價或折讓', 'no premium or discount']) : L(pts < 0 ? ['折讓', 'discount'] : ['溢價', 'premium'])) +
        fig(L, ['年化的遠期溢價／折讓', 'Annualised forward premium or discount'], sgn((F / S - 1) / t * 100, 2) + '%');
      el.querySelector('.wl').innerHTML = Math.abs(ru - rc) < 1e-9
        ? L(['兩種貨幣的利率相同，遠期匯率等於即期匯率。', 'With equal interest rates, the forward rate equals the spot rate.'])
        : L([`${ru > rc ? '美元' : '加元'}的利率較高，所以${ru > rc ? '美元' : '加元'}在遠期市場以折讓報價，抵銷較高的利息；否則借入低息貨幣、投資高息貨幣並鎖定遠期匯率，就可以賺取無風險利潤。`, `The ${ru > rc ? 'US' : 'Canadian'} dollar has the higher interest rate, so it trades at a forward discount that offsets the extra interest; otherwise borrowing the low-rate currency, investing in the high-rate one and locking in the forward rate would be a riskless profit.`]);
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
  };

  /* cross: a cross rate, an inverse quote, and percentage changes in both directions.
     params: { usdcad, eurusd, later } */
  W.cross = function (el, p, h) {
    const { L } = h;
    const id = 'w' + (++uid);
    el.innerHTML = head(L, p) +
      `<div class="wf">${inp(L, id + '-a', ['USD/CAD：1 美元兌加元', 'USD/CAD: Canadian dollars per US dollar'], p.usdcad || 1.37, '0.005')}${inp(L, id + '-b', ['EUR/USD：1 歐元兌美元', 'EUR/USD: US dollars per euro'], p.eurusd || 1.08, '0.005')}${inp(L, id + '-c', ['一個月後的 USD/CAD', 'USD/CAD a month later'], p.later || 1.4, '0.005')}</div>
      <div class="wr" aria-live="polite"></div><p class="wl"></p>`;
    function calc() {
      const a = val(el, id + '-a'), b = val(el, id + '-b'), c = val(el, id + '-c');
      const usd = (c / a - 1) * 100, cad = (a / c - 1) * 100;
      el.querySelector('.wr').innerHTML =
        fig(L, ['交叉匯率 EUR/CAD = EUR/USD × USD/CAD', 'Cross rate EUR/CAD = EUR/USD × USD/CAD'], fmt(a * b, 4)) +
        fig(L, ['反向報價 CAD/USD = 1 ÷ USD/CAD', 'Inverse quote CAD/USD = 1 ÷ USD/CAD'], fmt(1 / a, 4)) +
        fig(L, ['美元兌加元的變動', 'Change in the US dollar against the Canadian dollar'], sgn(usd, 2) + '%', tone(usd)) +
        fig(L, ['加元兌美元的變動', 'Change in the Canadian dollar against the US dollar'], sgn(cad, 2) + '%', tone(cad));
      el.querySelector('.wl').innerHTML = Math.abs(c - a) < 1e-12 ? '' : L([`USD/CAD 由 ${fmt(a, 4)} 變成 ${fmt(c, 4)}：1 美元可以換${c > a ? '更多' : '較少'}加元，即美元${c > a ? '升值' : '貶值'}、加元${c > a ? '貶值' : '升值'}。留意兩個百分比並不相等，因為計算的基數不同。`, `USD/CAD moving from ${fmt(a, 4)} to ${fmt(c, 4)} means one US dollar buys ${c > a ? 'more' : 'fewer'} Canadian dollars: the US dollar has ${c > a ? 'appreciated' : 'depreciated'} and the Canadian dollar ${c > a ? 'depreciated' : 'appreciated'}. The two percentages differ because they start from different bases.`]);
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
  };

  /* bsheet: a simple balance sheet, where assets equal liabilities plus equity, with key ratios.
     params: { cash, ar, inv, ppe, ap, std, ltd } */
  W.bsheet = function (el, p, h) {
    const { L } = h;
    const id = 'w' + (++uid);
    const A = [['cash', ['現金', 'Cash'], p.cash], ['ar', ['應收帳款', 'Receivables'], p.ar], ['inv', ['存貨', 'Inventory'], p.inv], ['ppe', ['物業、廠房及設備', 'Property, plant and equipment'], p.ppe]];
    const Lb = [['ap', ['應付帳款', 'Payables'], p.ap], ['std', ['短期借貸', 'Short-term debt'], p.std], ['ltd', ['長期借貸', 'Long-term debt'], p.ltd]];
    el.innerHTML = head(L, p) +
      `<p class="wt">${L(['資產', 'Assets'])}</p><div class="wf">${A.map(([k, lab, v]) => inp(L, `${id}-${k}`, lab, v, '10', 'min="0"')).join('')}</div>
      <p class="wt">${L(['負債', 'Liabilities'])}</p><div class="wf">${Lb.map(([k, lab, v]) => inp(L, `${id}-${k}`, lab, v, '10', 'min="0"')).join('')}</div>
      <div class="bs" aria-hidden="true"></div><div class="wr" aria-live="polite"></div><p class="wl"></p>
      <p class="note2">${L(['股東權益 = 總資產 − 總負債。單位：百萬元。示例數字。', 'Equity = total assets − total liabilities. In millions of dollars. Illustrative numbers.'])}</p>`;
    function calc() {
      const v = Object.fromEntries([...A, ...Lb].map(([k]) => [k, Math.max(0, val(el, `${id}-${k}`))]));
      const ca = v.cash + v.ar + v.inv, ta = ca + v.ppe, cl = v.ap + v.std, tl = cl + v.ltd, eq = ta - tl;
      const col = (title, segs, total) => `<div class="bsc"><b>${L(title)} ${fmt(total, 0)}</b><div class="bss">${segs.filter((s) => s[2] > 0).map(([cls, lab, x]) => `<div class="${cls}" style="flex:${x} 1 0"><span>${L(lab)} ${fmt(x, 0)}</span></div>`).join('')}</div></div>`;
      el.querySelector('.bs').innerHTML =
        col(['資產', 'Assets'], [['s1', ['現金', 'Cash'], v.cash], ['s2', ['應收', 'Receivables'], v.ar], ['s3', ['存貨', 'Inventory'], v.inv], ['s4', ['固定資產', 'Fixed assets'], v.ppe]], ta) +
        col(['負債 + 股東權益', 'Liabilities + equity'], [['t1', ['應付', 'Payables'], v.ap], ['t2', ['短債', 'Short-term debt'], v.std], ['t3', ['長債', 'Long-term debt'], v.ltd], ['t4', ['股東權益', 'Equity'], Math.max(0, eq)]], Math.max(ta, tl));
      el.querySelector('.wr').innerHTML =
        fig(L, ['總資產', 'Total assets'], fmt(ta, 0)) +
        fig(L, ['總負債', 'Total liabilities'], fmt(tl, 0)) +
        fig(L, ['股東權益', 'Shareholders’ equity'], fmt(eq, 0), eq < 0 ? 'neg' : '') +
        fig(L, ['流動比率', 'Current ratio'], cl ? fmt(ca / cl, 2) : '—') +
        fig(L, ['速動比率', 'Quick ratio'], cl ? fmt((v.cash + v.ar) / cl, 2) : '—') +
        fig(L, ['債務對股本比率', 'Debt-to-equity'], eq > 0 ? fmt((v.std + v.ltd) / eq, 2) : '—');
      el.querySelector('.wl').innerHTML = eq < 0 ? `<span class="neg">${L(['負債超過資產：股東權益是負數，公司資不抵債。', 'Liabilities exceed assets: equity is negative and the company is insolvent on paper.'])}</span>` : '';
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
  };

  /* income: a simple income statement with margins and earnings per share.
     params: { rev, cogs, opex, int, tax (%), sh (millions) } */
  W.income = function (el, p, h) {
    const { L } = h;
    const id = 'w' + (++uid);
    el.innerHTML = head(L, p) +
      `<div class="wf">${inp(L, id + '-r', ['收入', 'Revenue'], p.rev || 1000, '10')}${inp(L, id + '-c', ['銷售成本', 'Cost of sales'], p.cogs || 600, '10')}${inp(L, id + '-o', ['經營開支', 'Operating expenses'], p.opex || 250, '10')}${inp(L, id + '-i', ['利息開支', 'Interest expense'], p.int == null ? 30 : p.int, '5')}${inp(L, id + '-t', ['稅率 %', 'Tax rate %'], p.tax == null ? 25 : p.tax, '1')}${inp(L, id + '-s', ['股數（百萬）', 'Shares (millions)'], p.sh || 100, '1', 'min="0.001"')}</div>
      <div class="tw"><table class="is"><tbody data-is="1"></tbody></table></div>
      <p class="note2">${L(['單位：百萬元（每股盈利除外）。示例數字。', 'In millions of dollars, except earnings per share. Illustrative numbers.'])}</p>`;
    function calc() {
      const r = val(el, id + '-r'), c = val(el, id + '-c'), o = val(el, id + '-o'), it = val(el, id + '-i'), tx = val(el, id + '-t') / 100, sh = val(el, id + '-s');
      const gp = r - c, ebit = gp - o, ebt = ebit - it, tax = Math.max(0, ebt) * tx, ni = ebt - tax;
      const m = (x) => (r ? fmt(x / r * 100, 1) + '%' : '—');
      const row = (lab, x, mg, cls = '') => `<tr class="${cls}"><td>${L(lab)}</td><td class="${cls && x < 0 ? 'neg' : ''}">${x < 0 ? '−' : ''}${fmt(Math.abs(x), 0)}</td><td>${mg || ''}</td></tr>`;
      el.querySelector('[data-is]').innerHTML =
        `<tr class="th"><td></td><td>${L(['金額', 'Amount'])}</td><td>${L(['佔收入', 'Of revenue'])}</td></tr>` +
        row(['收入', 'Revenue'], r, '100.0%') +
        row(['減：銷售成本', 'Less: cost of sales'], -c) +
        row(['毛利', 'Gross profit'], gp, m(gp), 'sub') +
        row(['減：經營開支', 'Less: operating expenses'], -o) +
        row(['經營利潤（EBIT）', 'Operating profit (EBIT)'], ebit, m(ebit), 'sub') +
        row(['減：利息開支', 'Less: interest expense'], -it) +
        row(['除稅前利潤', 'Profit before tax'], ebt, m(ebt), 'sub') +
        row(['減：所得稅', 'Less: income tax'], -tax) +
        row(['淨利潤', 'Net income'], ni, m(ni), 'tot') +
        `<tr class="tot"><td>${L(['每股盈利（淨利潤 ÷ 股數）', 'Earnings per share (net income ÷ shares)'])}</td><td>${sh > 0 ? money(ni / sh, 2) : '—'}</td><td></td></tr>`;
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
  };

  /* dupont: return on equity split into margin, asset turnover and leverage.
     params: { ni, rev, assets, equity } */
  W.dupont = function (el, p, h) {
    const { L } = h;
    const id = 'w' + (++uid);
    el.innerHTML = head(L, p) +
      `<div class="wf">${inp(L, id + '-n', ['淨利潤', 'Net income'], p.ni || 90, '5')}${inp(L, id + '-r', ['收入', 'Revenue'], p.rev || 1000, '10')}${inp(L, id + '-a', ['平均總資產', 'Average total assets'], p.assets || 900, '10', 'min="1"')}${inp(L, id + '-e', ['平均股東權益', 'Average equity'], p.equity || 450, '10', 'min="1"')}</div>
      <div class="dp" aria-live="polite"></div><div class="wr"></div>`;
    function calc() {
      const n = val(el, id + '-n'), r = val(el, id + '-r'), a = val(el, id + '-a'), e = val(el, id + '-e');
      const nm = r ? n / r : NaN, at = a ? r / a : NaN, em = e ? a / e : NaN, roe = e ? n / e : NaN;
      el.querySelector('.dp').innerHTML =
        `<div><span>${L(['淨利潤率', 'Net margin'])}</span><b>${fmt(nm * 100, 2)}%</b></div><i>×</i>` +
        `<div><span>${L(['資產周轉率', 'Asset turnover'])}</span><b>${fmt(at, 2)}</b></div><i>×</i>` +
        `<div><span>${L(['權益乘數', 'Equity multiplier'])}</span><b>${fmt(em, 2)}</b></div><i>=</i>` +
        `<div class="hl"><span>ROE</span><b>${fmt(roe * 100, 2)}%</b></div>`;
      el.querySelector('.wr').innerHTML =
        fig(L, ['資產回報率（ROA）= 淨利潤 ÷ 總資產', 'Return on assets (ROA) = net income ÷ assets'], fmt(n / a * 100, 2) + '%') +
        fig(L, ['股本回報率（ROE）= 淨利潤 ÷ 股東權益', 'Return on equity (ROE) = net income ÷ equity'], fmt(roe * 100, 2) + '%');
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
  };

  /* ---------- Course 5 calculators ---------- */

  /* riskprof: ability and willingness to take risk; overall tolerance is the lower of the two.
     params: { sel: { h, i, w, q, d, x } } — answers from 0 (least risk) to 2 */
  W.riskprof = function (el, p, h) {
    const { L } = h;
    const Q = [
      ['ab', 'h', ['投資年期', 'Time horizon'], [['少於 3 年', 'Under 3 years'], ['3 至 10 年', '3 to 10 years'], ['10 年以上', 'Over 10 years']]],
      ['ab', 'i', ['收入穩定性', 'Income stability'], [['不穩定', 'Unstable'], ['穩定', 'Stable'], ['非常穩定', 'Very stable']]],
      ['ab', 'w', ['資產相對於需要', 'Wealth relative to needs'], [['剛好足夠', 'Just enough'], ['有些餘裕', 'Some cushion'], ['十分充裕', 'Ample']]],
      ['ab', 'q', ['短期內動用資金的需要', 'Need for cash soon'], [['很高', 'High'], ['一般', 'Moderate'], ['很低', 'Low']]],
      ['wi', 'd', ['組合一年內下跌 20%，你會', 'If your portfolio fell 20% in a year, you would'], [['全部賣出', 'Sell everything'], ['繼續持有', 'Hold on'], ['趁低加碼', 'Buy more']]],
      ['wi', 'x', ['投資經驗', 'Investing experience'], [['沒有', 'None'], ['有一些', 'Some'], ['豐富', 'Extensive']]]
    ];
    const sel = Object.assign({ h: 2, i: 1, w: 1, q: 2, d: 0, x: 1 }, p.sel || {});
    const part = (title, kind) => `<p class="wt">${L(title)}</p>` + Q.filter((q) => q[0] === kind).map(([, k, lab, opts]) => `<p class="rq">${L(lab)}</p>` + segBtns(L, 'r' + k, opts.map((o, i) => [i, o]), sel[k])).join('');
    el.innerHTML = head(L, p) + part(['承受風險的能力', 'Ability to take risk'], 'ab') + part(['承受風險的意願', 'Willingness to take risk'], 'wi') +
      `<div class="wr" aria-live="polite"></div><p class="wl"></p>
      <p class="note2">${L(['簡化的示例問卷，只用來說明概念，並非投資建議。', 'A simplified example questionnaire to illustrate the idea; not investment advice.'])}</p>`;
    const band = (s) => (s <= 0.75 ? 0 : s <= 1.4 ? 1 : 2);
    const names = [['保守', 'Conservative'], ['平衡', 'Balanced'], ['增長', 'Growth']];
    const mixes = [['約 30% 股票、70% 債券和現金', 'About 30% shares, 70% bonds and cash'], ['約 60% 股票、40% 債券和現金', 'About 60% shares, 40% bonds and cash'], ['約 80% 股票、20% 債券和現金', 'About 80% shares, 20% bonds and cash']];
    function calc() {
      const avg = (kind) => { const ks = Q.filter((q) => q[0] === kind).map((q) => sel[q[1]]); return ks.reduce((a, b) => a + b, 0) / ks.length; };
      const ab = avg('ab'), wi = avg('wi'), all = Math.min(band(ab), band(wi));
      el.querySelector('.wr').innerHTML =
        fig(L, ['能力', 'Ability'], L(names[band(ab)])) +
        fig(L, ['意願', 'Willingness'], L(names[band(wi)])) +
        fig(L, ['整體風險承受度（取較低者）', 'Overall risk tolerance (the lower)'], L(names[all]), 'pos') +
        fig(L, ['示例資產配置', 'Example asset mix'], L(mixes[all]));
      el.querySelector('.wl').innerHTML = band(ab) === band(wi) ? L(['能力和意願一致，可以直接按此訂立風險目標。', 'Ability and willingness agree, so the risk objective can follow directly.'])
        : band(wi) < band(ab) ? L(['客戶有能力承擔較高風險，但意願較低：應以較低者為準，並了解原因、加強溝通，而不是勉強提高風險。', 'The client could bear more risk but is less willing: go with the lower level, explore why and educate, rather than pushing more risk.'])
          : L(['客戶願意承擔較高風險，但能力不足：應以能力為上限，並解釋為甚麼不宜冒更大的風險。', 'The client is willing to take more risk than they can afford: cap risk at their ability and explain why more would be unwise.']);
      h.tag(el);
    }
    Q.forEach(([, k]) => segClick(el, 'r' + k, (v) => { sel[k] = +v; calc(); }));
    calc();
  };

  /* divers: how adding shares reduces portfolio risk, down to the systematic floor.
     params: { sd, rho, n } */
  W.divers = function (el, p, h) {
    const { L } = h;
    const id = 'w' + (++uid);
    el.innerHTML = head(L, p) +
      `<div class="wf">${inp(L, id + '-s', ['每隻股票的標準差 %', 'Standard deviation of each share %'], p.sd || 30, '1', 'min="1"')}${inp(L, id + '-r', ['股票之間的平均相關係數', 'Average correlation between shares'], p.rho == null ? 0.3 : p.rho, '0.05', 'min="0" max="1"')}${inp(L, id + '-n', ['持有股票的數目', 'Number of shares held'], p.n || 20, '1', 'min="1" max="200"')}</div>
      <div class="wr" aria-live="polite"></div><div class="chw"></div>${legend(L, [['k1', ['組合的標準差', 'Portfolio standard deviation']], ['h3', ['不能分散的系統性風險', 'Systematic risk that cannot be diversified']]])}
      <p class="note2">${L(['假設每隻股票的比重相同、波動和相關係數相同。', 'Assumes equal weights and the same volatility and correlation for every share.'])}</p>`;
    function calc() {
      const s = Math.max(1, val(el, id + '-s')), r = Math.min(1, Math.max(0, val(el, id + '-r'))), n = Math.min(200, Math.max(1, Math.round(val(el, id + '-n'))));
      const sp = (k) => Math.sqrt(s * s / k + (1 - 1 / k) * r * s * s);
      const fl = s * Math.sqrt(r);
      el.querySelector('.wr').innerHTML =
        fig(L, [`持有 ${n} 隻股票的組合標準差`, `Portfolio SD with ${n} shares`], fmt(sp(n), 2) + '%') +
        fig(L, ['只持有一隻股票', 'Holding a single share'], fmt(s, 2) + '%') +
        fig(L, ['分散投資的下限', 'Floor with full diversification'], fmt(fl, 2) + '%') +
        fig(L, ['已消除的可分散風險', 'Diversifiable risk removed'], s > fl ? fmt((s - sp(n)) / (s - fl) * 100, 0) + '%' : '—', 'pos');
      const N = Math.max(50, n);
      const pts = Array.from({ length: N }, (_, i) => [i + 1, sp(i + 1)]);
      const yy = nice(0, s, 4);
      const xx = nice(0, N, 5);
      el.querySelector('.chw').innerHTML = chart({ w: cw(el), x: [1, N], y: [0, yy.hi], xt: xx.t.filter((v) => v >= 1 && v <= N), yt: yy.t, yf: (v) => fmt(v, whole(v) ? 0 : 1) + '%', hy: [{ y: fl, c: 'vx3' }], lines: [{ pts, c: 'l1' }], dots: [{ x: n, y: sp(n), c: 'd2' }] });
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
    onWidth(el, calc);
  };

  /* alloc: expected return and risk of a mix of shares, bonds and cash.
     params: { ws, wb, assets: [{ n, e, s }] x3, corr: 3x3 } */
  W.alloc = function (el, p, h) {
    const { L } = h;
    const id = 'w' + (++uid);
    const A = p.assets || [{ n: ['股票', 'Shares'], e: 7, s: 16 }, { n: ['債券', 'Bonds'], e: 3.5, s: 6 }, { n: ['現金', 'Cash'], e: 2.5, s: 0.5 }];
    const R = p.corr || [[1, 0.2, 0], [0.2, 1, 0.1], [0, 0.1, 1]];
    el.innerHTML = head(L, p) +
      `<div class="wf">${inp(L, id + '-a', ['股票比重 %', 'Shares %'], p.ws == null ? 60 : p.ws, '5', 'min="0" max="100"')}${inp(L, id + '-b', ['債券比重 %', 'Bonds %'], p.wb == null ? 35 : p.wb, '5', 'min="0" max="100"')}</div>
      <div class="wr" aria-live="polite"></div><p class="wl"></p><div class="chw"></div>${legend(L, [['k4', ['只有股票和債券的組合', 'Mixes of shares and bonds only']], ['dt', ['個別資產類別', 'Single asset classes']], ['d2', ['你的組合', 'Your portfolio']]])}
      <div class="tw"><table><thead><tr><th>${L(['假設', 'Assumption'])}</th>${A.map((a) => `<th>${L(a.n)}</th>`).join('')}</tr></thead><tbody>
      <tr><td>${L(['預期年回報', 'Expected return'])}</td>${A.map((a) => `<td>${fmt(a.e, 1)}%</td>`).join('')}</tr>
      <tr><td>${L(['標準差', 'Standard deviation'])}</td>${A.map((a) => `<td>${fmt(a.s, 1)}%</td>`).join('')}</tr></tbody></table></div>
      <p class="note2">${L(['示例假設：股票與債券的相關係數 0.2。並非對將來回報的預測。', 'Illustrative assumptions, with a 0.2 correlation between shares and bonds. Not a forecast.'])}</p>`;
    const stat = (w) => { let e = 0, v = 0; for (let i = 0; i < 3; i++) { e += w[i] * A[i].e; for (let j = 0; j < 3; j++) v += w[i] * w[j] * A[i].s * A[j].s * R[i][j]; } return [e, Math.sqrt(Math.max(0, v))]; };
    function calc() {
      let a = Math.min(100, Math.max(0, val(el, id + '-a'))) / 100, b = Math.min(100, Math.max(0, val(el, id + '-b'))) / 100;
      const over = a + b > 1 + 1e-9;
      if (over) b = 1 - a;
      const w = [a, b, 1 - a - b];
      const [e, s] = stat(w);
      el.querySelector('.wr').innerHTML =
        fig(L, ['現金比重', 'Cash'], fmt(w[2] * 100, 0) + '%') +
        fig(L, ['預期年回報', 'Expected return'], fmt(e, 2) + '%') +
        fig(L, ['預期標準差', 'Expected standard deviation'], fmt(s, 2) + '%') +
        fig(L, ['各資產標準差的加權平均', 'Weighted average of the SDs'], fmt(w[0] * A[0].s + w[1] * A[1].s + w[2] * A[2].s, 2) + '%');
      el.querySelector('.wl').innerHTML = over ? `<span class="neg">${L(['股票和債券合共超過 100%，已把債券調低至餘下的比重。', 'Shares and bonds exceed 100%, so bonds have been cut to the remainder.'])}</span>` : '';
      const mix = Array.from({ length: 21 }, (_, i) => { const x = i / 20; return stat([x, 1 - x, 0]); }).map(([ee, ss]) => [ss, ee]);
      const xmax = nice(0, Math.max(...A.map((q) => q.s)) * 1.1, 4), ymax = nice(0, Math.max(...A.map((q) => q.e)) * 1.15, 4);
      el.querySelector('.chw').innerHTML = chart({ w: cw(el), x: [0, xmax.hi], y: [0, ymax.hi], xt: xmax.t, yt: ymax.t, xf: (v) => fmt(v, whole(v) ? 0 : 1) + '%', yf: (v) => fmt(v, whole(v) ? 0 : 1) + '%', lines: [{ pts: mix, c: 'l4' }], dots: A.map((q) => ({ x: q.s, y: q.e, c: 'dt' })).concat([{ x: s, y: e, c: 'd2', r: 7 }]) });
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
    onWidth(el, calc);
  };

  /* feedrag: what a fee difference costs over time.
     params: { amt, gross, fa, fb, years } */
  W.feedrag = function (el, p, h) {
    const { L } = h;
    const id = 'w' + (++uid);
    el.innerHTML = head(L, p) +
      `<div class="wf">${inp(L, id + '-m', ['投資金額', 'Amount invested'], p.amt || 100000, '10000')}${inp(L, id + '-g', ['扣費前年回報 %', 'Return before fees %'], p.gross == null ? 6 : p.gross, '0.5')}${inp(L, id + '-a', ['被動基金每年收費 %', 'Passive fund fee %'], p.fa == null ? 0.2 : p.fa, '0.05')}${inp(L, id + '-b', ['主動基金每年收費 %', 'Active fund fee %'], p.fb == null ? 1.5 : p.fb, '0.05')}${inp(L, id + '-y', ['年期', 'Years'], p.years || 30, '1', 'min="1" max="60"')}</div>
      <div class="wr" aria-live="polite"></div><div class="chw"></div>${legend(L, [['k2', ['被動基金', 'Passive fund']], ['k1', ['主動基金（扣費前回報相同）', 'Active fund (same return before fees)']]])}`;
    function calc() {
      const m = val(el, id + '-m'), g = val(el, id + '-g') / 100, fa = val(el, id + '-a') / 100, fb = val(el, id + '-b') / 100, Y = Math.min(60, Math.max(1, Math.round(val(el, id + '-y'))));
      const A = (t) => m * Math.pow(1 + g - fa, t), B = (t) => m * Math.pow(1 + g - fb, t);
      el.querySelector('.wr').innerHTML =
        fig(L, ['被動基金的終值', 'Passive fund, final value'], money(A(Y), 0)) +
        fig(L, ['主動基金的終值', 'Active fund, final value'], money(B(Y), 0)) +
        fig(L, ['收費差異造成的差額', 'Gap caused by the fee difference'], money(A(Y) - B(Y), 0), A(Y) > B(Y) ? 'neg' : '') +
        fig(L, ['主動基金每年要多賺多少才打和', 'Extra return the active fund needs each year to break even'], fmt((fb - fa) * 100, 2) + '%');
      const pts = (f) => Array.from({ length: Y + 1 }, (_, t) => [t, f(t)]);
      const yy = nice(0, Math.max(A(Y), B(Y), m), 4);
      const xx = nice(0, Y, Math.min(Y, 6));
      el.querySelector('.chw').innerHTML = chart({ w: cw(el), x: [0, Y], y: [0, yy.hi], xt: xx.t.filter((v) => v <= Y), yt: yy.t, yf: (v) => '$' + kf(v), lines: [{ pts: pts(B), c: 'l1' }, { pts: pts(A), c: 'l2' }] });
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
    onWidth(el, calc);
  };

  /* valrisk: parametric value at risk and expected shortfall, with the loss tail shaded.
     params: { v, sd (daily %), days, conf (95 or 99) } */
  W.valrisk = function (el, p, h) {
    const { L } = h;
    const id = 'w' + (++uid);
    let conf = p.conf || 95;
    el.innerHTML = head(L, p) +
      `<div class="wf">${inp(L, id + '-v', ['組合價值', 'Portfolio value'], p.v || 10000000, '100000')}${inp(L, id + '-s', ['每日回報的標準差 %', 'Daily standard deviation %'], p.sd == null ? 1.2 : p.sd, '0.1', 'min="0.01"')}${inp(L, id + '-d', ['持有期（交易日）', 'Holding period (trading days)'], p.days || 1, '1', 'min="1" max="250"')}</div>
      <p class="wt">${L(['置信水平', 'Confidence level'])}</p>` + segBtns(L, 'cf', [[95, ['95%', '95%']], [99, ['99%', '99%']]], conf) +
      `<div class="wr" aria-live="polite"></div><p class="wl"></p><div class="chw"></div>${legend(L, [['k1', ['盈虧的分佈（假設常態）', 'Distribution of gains and losses (assumed normal)']], ['a3', ['超過 VaR 的損失', 'Losses beyond VaR']]])}`;
    function calc() {
      const V = val(el, id + '-v'), s = Math.max(0.01, val(el, id + '-s')) / 100, d = Math.min(250, Math.max(1, Math.round(val(el, id + '-d'))));
      const z = conf === 99 ? 2.3263 : 1.6449;
      const sd = s * Math.sqrt(d) * V;
      const vr = z * sd, es = sd * Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI) / (1 - conf / 100);
      el.querySelector('.wr').innerHTML =
        fig(L, [`${conf}% VaR（${d} 日）`, `${conf}% VaR (${d}-day)`], money(vr, 0), 'neg') +
        fig(L, ['佔組合價值', 'Share of the portfolio'], fmt(vr / V * 100, 2) + '%') +
        fig(L, ['預期尾部損失（超過 VaR 時的平均損失）', 'Expected shortfall (average loss beyond VaR)'], money(es, 0), 'neg');
      el.querySelector('.wl').innerHTML = L([`意思：在正常市況下，${d} 日內損失超過 ${money(vr, 0)} 的機會約為 ${100 - conf}%。VaR 沒有說明超過時會損失多少，所以要同時看預期尾部損失。`, `Meaning: in normal markets, there is about a ${100 - conf}% chance of losing more than ${money(vr, 0)} over ${d} day${d > 1 ? 's' : ''}. VaR says nothing about how much is lost beyond that, so look at expected shortfall too.`]);
      const lo = -4 * sd, hi = 4 * sd;
      const pdf = (x) => Math.exp(-0.5 * (x / sd) ** 2);
      const curve = (a, b) => { const o = [[a, 0]]; for (let i = 0; i <= 60; i++) { const x = a + (b - a) * i / 60; o.push([x, pdf(x)]); } o.push([b, 0]); return o; };
      el.querySelector('.chw').innerHTML = chart({ w: cw(el), l: 16, x: [lo, hi], y: [0, 1.08], xt: [-3, -2, -1, 0, 1, 2, 3].map((k) => k * sd).filter((_, i) => cw(el) >= 480 || i % 2 === 1 || i === 3), xf: (x) => (x < 0 ? '−$' : '$') + kf(Math.abs(x)),
        areas: [{ pts: curve(lo, -vr), c: 'a3' }], vx: [{ x: -vr, c: 'vx3' }], lines: [{ pts: curve(lo, hi).slice(1, -1), c: 'l1' }] });
      h.tag(el);
    }
    el.addEventListener('input', calc);
    segClick(el, 'cf', (v) => { conf = +v; calc(); });
    calc();
    onWidth(el, calc);
  };

  /* twr: time-weighted versus money-weighted return over two periods with one cash flow.
     params: { v0, r1, cf, r2 } */
  W.twr = function (el, p, h) {
    const { L } = h;
    const id = 'w' + (++uid);
    el.innerHTML = head(L, p) +
      `<div class="wf">${inp(L, id + '-v', ['期初金額', 'Starting value'], p.v0 || 100000, '10000')}${inp(L, id + '-a', ['第一期回報 %', 'Period 1 return %'], p.r1 == null ? 10 : p.r1, '1')}${inp(L, id + '-c', ['第一期末投入（提取用負數）', 'Added at end of period 1 (negative to withdraw)'], p.cf == null ? 100000 : p.cf, '10000')}${inp(L, id + '-b', ['第二期回報 %', 'Period 2 return %'], p.r2 == null ? -5 : p.r2, '1')}</div>
      <div class="tw"><table><tbody data-tl="1"></tbody></table></div>
      <div class="wr" aria-live="polite"></div><p class="wl"></p>`;
    function calc() {
      const v0 = val(el, id + '-v'), r1 = val(el, id + '-a') / 100, cf = val(el, id + '-c'), r2 = val(el, id + '-b') / 100;
      const v1 = v0 * (1 + r1), v1b = v1 + cf, v2 = v1b * (1 + r2);
      const tw = (1 + r1) * (1 + r2) - 1, twp = Math.sqrt(Math.max(0, 1 + tw)) - 1;
      const f = (r) => v0 * (1 + r) ** 2 + cf * (1 + r) - v2;
      let lo = -0.99, hi = 10, mw = NaN;
      if (f(lo) * f(hi) < 0) { for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (f(lo) * f(m) <= 0) hi = m; else lo = m; } mw = (lo + hi) / 2; }
      el.querySelector('[data-tl]').innerHTML =
        `<tr><td>${L(['期初', 'Start'])}</td><td>${money(v0, 0)}</td></tr>` +
        `<tr><td>${L(['第一期末（投入前）', 'End of period 1, before the flow'])}</td><td>${money(v1, 0)}</td></tr>` +
        `<tr><td>${L(['投入或提取後', 'After the flow'])}</td><td>${money(v1b, 0)}</td></tr>` +
        `<tr><td>${L(['第二期末', 'End of period 2'])}</td><td>${money(v2, 0)}</td></tr>`;
      el.querySelector('.wr').innerHTML =
        fig(L, ['時間加權回報（兩期合計）', 'Time-weighted return (both periods)'], sgn(tw * 100, 2) + '%', tone(tw)) +
        fig(L, ['時間加權回報（每期）', 'Time-weighted return per period'], sgn(twp * 100, 2) + '%', tone(twp)) +
        fig(L, ['金額加權回報（每期，IRR）', 'Money-weighted return per period (IRR)'], Number.isFinite(mw) ? sgn(mw * 100, 2) + '%' : '—', tone(mw));
      el.querySelector('.wl').innerHTML = !Number.isFinite(mw) ? '' : Math.abs(mw - twp) < 0.00005 ? L(['兩種回報相同：資金進出沒有影響結果。', 'The two returns match: the cash flow made no difference.'])
        : mw < twp ? L(['金額加權回報較低：較多資金剛好在表現較差的期間投入。時間加權回報不受資金進出時間影響，所以用來評估基金經理。', 'The money-weighted return is lower: more money happened to be invested in the weaker period. The time-weighted return ignores the timing of flows, which is why it is used to judge managers.'])
          : L(['金額加權回報較高：較多資金剛好在表現較好的期間投入。時間加權回報不受資金進出時間影響，所以用來評估基金經理。', 'The money-weighted return is higher: more money happened to be invested in the stronger period. The time-weighted return ignores the timing of flows, which is why it is used to judge managers.']);
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
  };

  /* riskm: risk measures for a fund against its benchmark.
     params: { f: [returns], b: [returns] } */
  W.riskm = function (el, p, h) {
    const { L } = h;
    const id = 'w' + (++uid);
    el.innerHTML = head(L, p) +
      `<div class="wf wf1"><label for="${id}-f"><span>${L(['基金的年回報 %', 'Fund annual returns %'])}</span><input id="${id}-f" type="text" value="${(p.f || []).join(', ')}" spellcheck="false" autocomplete="off"></label><label for="${id}-b"><span>${L(['基準的年回報 %', 'Benchmark annual returns %'])}</span><input id="${id}-b" type="text" value="${(p.b || []).join(', ')}" spellcheck="false" autocomplete="off"></label></div>
      <p class="note2">${L(['數字之間用逗號分隔，按年份順序排列，兩組的年數要相同。', 'Separate numbers with commas, in year order; both rows need the same number of years.'])}</p>
      <div class="tw"><table><thead><tr><th>${L(['量度', 'Measure'])}</th><th>${L(['基金', 'Fund'])}</th><th>${L(['基準', 'Benchmark'])}</th></tr></thead><tbody data-rm="1"></tbody></table></div>
      <div class="wr" aria-live="polite"></div>`;
    const parse = (s) => s.split(/[\s,，;；]+/).filter(Boolean).map(Number).filter(Number.isFinite);
    const mean = (a) => a.reduce((x, y) => x + y, 0) / a.length;
    const sd = (a) => { const m = mean(a); return Math.sqrt(a.reduce((x, y) => x + (y - m) ** 2, 0) / (a.length - 1)); };
    const cov = (a, b) => { const ma = mean(a), mb = mean(b); return a.reduce((x, y, i) => x + (y - ma) * (b[i] - mb), 0) / (a.length - 1); };
    const geo = (a) => (Math.pow(a.reduce((x, y) => x * (1 + y / 100), 1), 1 / a.length) - 1) * 100;
    const mdd = (a) => { let v = 1, pk = 1, dd = 0; for (const r of a) { v *= 1 + r / 100; pk = Math.max(pk, v); dd = Math.min(dd, v / pk - 1); } return dd * 100; };
    function calc() {
      let f = parse(el.querySelector(`#${id}-f`).value), b = parse(el.querySelector(`#${id}-b`).value);
      const n = Math.min(f.length, b.length);
      f = f.slice(0, n); b = b.slice(0, n);
      const ok = n >= 2;
      const row = (lab, x, y) => `<tr><td>${L(lab)}</td><td>${x}</td><td>${y}</td></tr>`;
      el.querySelector('[data-rm]').innerHTML = ok ? (
        row(['平均年回報', 'Average annual return'], fmt(mean(f), 2) + '%', fmt(mean(b), 2) + '%') +
        row(['幾何平均回報', 'Geometric mean return'], fmt(geo(f), 2) + '%', fmt(geo(b), 2) + '%') +
        row(['標準差', 'Standard deviation'], fmt(sd(f), 2) + '%', fmt(sd(b), 2) + '%') +
        row(['最大跌幅', 'Maximum drawdown'], fmt(mdd(f), 2) + '%', fmt(mdd(b), 2) + '%')) : row(['需要至少兩年的數據', 'Need at least two years of data'], '—', '—');
      const diff = f.map((x, i) => x - b[i]);
      el.querySelector('.wr').innerHTML = ok ?
        fig(L, ['貝他（相對基準）', 'Beta (against the benchmark)'], fmt(cov(f, b) / (sd(b) ** 2), 2)) +
        fig(L, ['相關係數', 'Correlation'], fmt(cov(f, b) / sd(f) / sd(b), 3)) +
        fig(L, ['平均超額回報', 'Average active return'], sgn(mean(diff), 2) + '%', tone(mean(diff))) +
        fig(L, ['追蹤誤差（超額回報的標準差）', 'Tracking error (SD of active returns)'], fmt(sd(diff), 2) + '%') : '';
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
  };

  /* ratios: risk-adjusted performance measures.
     params: { rp, sp, bp, rb, sb, rf, te } */
  W.ratios = function (el, p, h) {
    const { L } = h;
    const id = 'w' + (++uid);
    el.innerHTML = head(L, p) +
      `<div class="wf">${inp(L, id + '-rp', ['基金回報 %', 'Fund return %'], p.rp == null ? 9 : p.rp, '0.5')}${inp(L, id + '-sp', ['基金標準差 %', 'Fund standard deviation %'], p.sp == null ? 15 : p.sp, '0.5', 'min="0.1"')}${inp(L, id + '-bp', ['基金貝他', 'Fund beta'], p.bp == null ? 1.1 : p.bp, '0.05', 'min="0.05"')}${inp(L, id + '-rb', ['基準回報 %', 'Benchmark return %'], p.rb == null ? 8 : p.rb, '0.5')}${inp(L, id + '-sb', ['基準標準差 %', 'Benchmark standard deviation %'], p.sb == null ? 14 : p.sb, '0.5', 'min="0.1"')}${inp(L, id + '-rf', ['無風險利率 %', 'Risk-free rate %'], p.rf == null ? 3 : p.rf, '0.25')}${inp(L, id + '-te', ['追蹤誤差 %', 'Tracking error %'], p.te == null ? 4 : p.te, '0.5', 'min="0.1"')}</div>
      <div class="wr" aria-live="polite"></div>`;
    function calc() {
      const rp = val(el, id + '-rp'), sp = Math.max(0.1, val(el, id + '-sp')), bp = val(el, id + '-bp'), rb = val(el, id + '-rb'), sb = Math.max(0.1, val(el, id + '-sb')), rf = val(el, id + '-rf'), te = Math.max(0.1, val(el, id + '-te'));
      const shp = (rp - rf) / sp, shb = (rb - rf) / sb, m2 = rf + shp * sb;
      el.querySelector('.wr').innerHTML =
        fig(L, ['基金的夏普比率', 'Fund Sharpe ratio'], fmt(shp, 2), shp > shb ? 'pos' : '') +
        fig(L, ['基準的夏普比率', 'Benchmark Sharpe ratio'], fmt(shb, 2)) +
        fig(L, ['特雷諾比率', 'Treynor ratio'], Math.abs(bp) > 1e-9 ? fmt((rp - rf) / bp, 2) + '%' : '—') +
        fig(L, ['資訊比率', 'Information ratio'], fmt((rp - rb) / te, 2), tone(rp - rb)) +
        fig(L, ['M²（調整至基準風險後的回報）', 'M² (return at the benchmark’s risk)'], fmt(m2, 2) + '%') +
        fig(L, ['M² 減基準回報', 'M² minus benchmark return'], sgn(m2 - rb, 2) + '%', tone(m2 - rb));
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
  };

  /* capm: Jensen's alpha against the security market line.
     params: { rf, rm, beta, r } */
  W.capm = function (el, p, h) {
    const { L } = h;
    const id = 'w' + (++uid);
    el.innerHTML = head(L, p) +
      `<div class="wf">${inp(L, id + '-f', ['無風險利率 %', 'Risk-free rate %'], p.rf == null ? 3 : p.rf, '0.25')}${inp(L, id + '-m', ['市場回報 %', 'Market return %'], p.rm == null ? 8 : p.rm, '0.5')}${inp(L, id + '-b', ['基金貝他', 'Fund beta'], p.beta == null ? 1.1 : p.beta, '0.05', 'min="0" max="2.5"')}${inp(L, id + '-r', ['基金實際回報 %', 'Fund actual return %'], p.r == null ? 9 : p.r, '0.5')}</div>
      <div class="wr" aria-live="polite"></div><div class="chw"></div>${legend(L, [['k1', ['證券市場線：按貝他應得的回報', 'Security market line: return earned for beta']], ['dt', ['市場（貝他 = 1）', 'Market (beta = 1)']], ['d2', ['基金', 'Fund']]])}`;
    function calc() {
      const rf = val(el, id + '-f'), rm = val(el, id + '-m'), b = Math.min(2.5, Math.max(0, val(el, id + '-b'))), r = val(el, id + '-r');
      const ex = rf + b * (rm - rf), a = r - ex;
      el.querySelector('.wr').innerHTML =
        fig(L, ['CAPM 要求回報 = Rf + β × (Rm − Rf)', 'CAPM required return = Rf + β × (Rm − Rf)'], fmt(ex, 2) + '%') +
        fig(L, ['實際回報', 'Actual return'], fmt(r, 2) + '%') +
        fig(L, ['詹森阿爾法', 'Jensen’s alpha'], sgn(a, 2) + '%', tone(a));
      const ys = [rf, rf + 2.5 * (rm - rf), r, rm, 0];
      const yy = nice(Math.min(...ys), Math.max(...ys), 4);
      el.querySelector('.chw').innerHTML = chart({ w: cw(el), x: [0, 2.5], y: [yy.lo, yy.hi], xt: [0, 0.5, 1, 1.5, 2, 2.5], xf: (v) => 'β ' + fmt(v, 1), yt: yy.t, yf: (v) => fmt(v, whole(v) ? 0 : 1) + '%', zero: true,
        lines: [{ pts: [[0, rf], [2.5, rf + 2.5 * (rm - rf)]], c: 'l1' }, { pts: [[b, ex], [b, r]], c: a >= 0 ? 'l2' : 'l3' }], dots: [{ x: 1, y: rm, c: 'dt' }, { x: b, y: r, c: a >= 0 ? 'd2' : 'd3', r: 6 }] });
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
    onWidth(el, calc);
  };

  /* brinson: performance attribution into allocation, selection and interaction effects.
     params: { segs: [{ n, wp, rp, wb, rb }] } (weights and returns in %) */
  W.brinson = function (el, p, h) {
    const { L, T } = h;
    const id = 'w' + (++uid);
    const S = p.segs || [{ n: ['股票', 'Shares'], wp: 70, rp: 12, wb: 60, rb: 10 }, { n: ['債券', 'Bonds'], wp: 30, rp: 2, wb: 40, rb: 3 }];
    const cell = (i, k, v) => `<td><input id="${id}-${k}${i}" type="number" value="${v}" step="1" inputmode="decimal" aria-label="${T(S[i].n)} ${k}"></td>`;
    el.innerHTML = head(L, p) +
      `<div class="tw"><table><thead><tr><th></th><th>${L(['組合比重 %', 'Portfolio weight %'])}</th><th>${L(['組合回報 %', 'Portfolio return %'])}</th><th>${L(['基準比重 %', 'Benchmark weight %'])}</th><th>${L(['基準回報 %', 'Benchmark return %'])}</th></tr></thead><tbody>` +
      S.map((s, i) => `<tr><td>${L(s.n)}</td>${cell(i, 'wp', s.wp)}${cell(i, 'rp', s.rp)}${cell(i, 'wb', s.wb)}${cell(i, 'rb', s.rb)}</tr>`).join('') +
      `</tbody></table></div>
      <div class="tw"><table><thead><tr><th>${L(['效應', 'Effect'])}</th>${S.map((s) => `<th>${L(s.n)}</th>`).join('')}<th>${L(['合計', 'Total'])}</th></tr></thead><tbody data-at="1"></tbody></table></div>
      <div class="wr" aria-live="polite"></div><p class="wl"></p>`;
    function calc() {
      const v = S.map((_, i) => ({ wp: val(el, `${id}-wp${i}`) / 100, rp: val(el, `${id}-rp${i}`), wb: val(el, `${id}-wb${i}`) / 100, rb: val(el, `${id}-rb${i}`) }));
      const RP = v.reduce((a, x) => a + x.wp * x.rp, 0), RB = v.reduce((a, x) => a + x.wb * x.rb, 0);
      const al = v.map((x) => (x.wp - x.wb) * (x.rb - RB)), se = v.map((x) => x.wb * (x.rp - x.rb)), it = v.map((x) => (x.wp - x.wb) * (x.rp - x.rb));
      const sum = (a) => a.reduce((x, y) => x + y, 0);
      const row = (lab, a) => `<tr><td>${L(lab)}</td>${a.map((x) => `<td class="${tone(x)}">${sgn(x, 2)}%</td>`).join('')}<td class="${tone(sum(a))}"><b>${sgn(sum(a), 2)}%</b></td></tr>`;
      el.querySelector('[data-at]').innerHTML = row(['配置效應', 'Allocation'], al) + row(['選擇效應', 'Selection'], se) + row(['互動效應', 'Interaction'], it);
      el.querySelector('.wr').innerHTML =
        fig(L, ['組合回報', 'Portfolio return'], fmt(RP, 2) + '%') +
        fig(L, ['基準回報', 'Benchmark return'], fmt(RB, 2) + '%') +
        fig(L, ['超額回報 = 三種效應之和', 'Active return = sum of the three effects'], sgn(RP - RB, 2) + '%', tone(RP - RB));
      const sp = sum(v.map((x) => x.wp)), sb = sum(v.map((x) => x.wb));
      el.querySelector('.wl').innerHTML = Math.abs(sp - 1) > 1e-6 || Math.abs(sb - 1) > 1e-6 ? `<span class="neg">${L(['留意：組合或基準的比重合計不是 100%。', 'Note: portfolio or benchmark weights do not add up to 100%.'])}</span>` : '';
      h.tag(el);
    }
    el.addEventListener('input', calc);
    calc();
  };

  /* shared toolkit for the other widget files (Level I calculators) */
  IF.wk = { fmt, sgn, tone, val, inp, fig, head, money, nice, chart, cw, onWidth, legend, segBtns, segClick, ncdf, kf, pf, whole };
})();
