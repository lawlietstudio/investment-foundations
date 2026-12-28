/* CFA Level III · Portfolio Construction · LM6 — Trading Costs and Electronic Markets (original content) */
IF.addModule({
  id: 'l3pc6',
  intro: [
    `佣金只是交易成本的冰山一角。本單元說明怎樣量度隱藏成本、電子市場怎樣改變交易、誰在市場中買賣，以及監管機構怎樣發現濫用行為。`,
    `Commissions are only the tip of trading costs. This module shows how to measure the hidden part, how electronic markets changed trading, who trades in them, and how regulators spot abuse.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`量度交易成本`, `Measuring trading costs`],
      blocks: [
        ['p', `<b>明確成本</b>：佣金、稅、交易所費。<b>隱含成本</b>：買賣差價、<b>市場衝擊</b>（自己的買賣推動價格）、<b>延誤</b>（未能及時成交）和<b>機會成本</b>（未能成交）。`, `<b>Explicit costs</b>: commissions, taxes, exchange fees. <b>Implicit costs</b>: the bid–ask spread, <b>market impact</b> (your own order moving the price), <b>delay</b> and <b>opportunity cost</b> (what never fills).`],
        ['f', [`有效差價交易成本 =（成交價 − 中間價）× 股數（買入）；有效差價 = 2 ×（成交價 − 中間價）`, `Effective spread cost = (trade price − midquote) × size for a buy; effective spread = 2 × (trade price − midquote)`], `賣出則相反`, `Reverse the sign for a sale`],
        ['ex', `例子：有效差價`, `Example: effective spread`, `買價 20.00，賣價 20.04，報價差價 0.04。以 20.03 買入：有效差價 = 2 ×（20.03 − 20.02）= 0.02，低於報價差價，即得到價格改善。但若大單拆細後價格逐步上升，每次只比當時中間價高 0.01，有效差價看不出已造成的市場衝擊。`, `Bid 20.00, ask 20.04, quoted spread 0.04. A buy at 20.03 has an effective spread of 2 × (20.03 − 20.02) = 0.02, below the quoted one, so the price was improved. But if a large order is split and each piece pays 0.01 above a rising midquote, the effective spread misses the impact already caused.`],
        ['f', [`VWAP 成本 =（平均成交價 − VWAP）× 股數（買入）`, `VWAP cost = (average fill price − VWAP) × size for a buy`], `大單本身會影響 VWAP，成本或被低估；交易員亦可以調整時間取巧`, `Large orders move VWAP itself and understate cost, and traders can game it by timing`],
        ['f', [`執行落差 = 紙上組合利潤 − 實際組合利潤 = 延誤 + 市場衝擊 + 機會成本 + 費用`, `Implementation shortfall = paper gain − actual gain = delay + impact + opportunity cost + fees`], `以決策時的價格為基準`, `Benchmarked to the price when the decision was made`],
        ['ex', `例子：執行落差`, `Example: implementation shortfall`, `決定以 50.00 買入 10,000 股。到達市場時 50.10；成交 8,000 股，平均 50.25；收市 50.80，餘數取消；費用 200。延誤 800，衝擊 1,200，機會成本 0.80 × 2,000 = 1,600，費用 200，合計 3,800 元，即 76 個基點。最大的成本是未成交的部分。`, `Decide to buy 10,000 shares at 50.00. On arrival the price is 50.10; 8,000 fill at an average of 50.25; the close is 50.80 and the rest is cancelled; fees are $200. Delay is $800, impact $1,200, opportunity cost 0.80 × 2,000 = $1,600 and fees $200: $3,800, or 76 basis points. The largest cost was what didn't fill.`],
        ['w', 'islip', {}],
        ['key', `執行落差最完整，包括延誤和未成交的代價。VWAP 易算，但可以被操控。`, `Implementation shortfall is the most complete, counting delay and missed trades. VWAP is easy but can be gamed.`]
      ]
    },
    {
      id: 'l2',
      title: [`電子市場和參與者`, `Electronic markets and who trades`],
      blocks: [
        ['p', `電子交易的動力：成本低、速度快、可審計、能處理大量訂單。結果是<b>市場分割</b>：同一證券在多個場地買賣，流動性分散，因此需要<b>智能訂單路由</b>和跨市場算法。`, `Electronic trading grew because it is cheap, fast, auditable and handles huge volume. It also brought <b>market fragmentation</b>: one security trades in many venues and liquidity is dispersed, hence <b>smart order routers</b> and cross-venue algorithms.`],
        ['tbl', { head: [[`交易者`, `Trader`], [`特點`, `What they do`]], rows: [
          [[`高頻交易者`, `High-frequency traders`], [`持倉以秒計，每日大量往返，收市前平倉`, `Hold for seconds, make many round trips a day and end flat`]],
          [[`低延遲交易者`, `Low-latency traders`], [`持倉可較長，但需要極快反應，例如按新聞交易或套利`, `May hold longer but need instant reaction, as in news trading or arbitrage`]],
          [[`電子交易商`, `Electronic dealers`], [`提供流動性，賺取差價，快速撤單以避開知情交易者`, `Supply liquidity, earn the spread, cancel fast to avoid the informed`]],
          [[`電子套利者`, `Electronic arbitrageurs`], [`尋找相關證券的價差`, `Look for price gaps between related instruments`]],
          [[`買方交易員`, `Buy-side traders`], [`以執行算法隱藏意圖、減少衝擊`, `Use execution algorithms to hide intent and limit impact`]]] }],
        ['p', `速度的優勢：<b>爭先成交</b>有吸引力的報價、<b>及時撤回</b>過時報價、在時間優先規則下<b>排在前面</b>。`, `Speed helps to <b>take</b> attractive quotes first, <b>cancel</b> stale quotes in time, and stand <b>first in the queue</b> under time priority.`],
        ['p', `買方常用工具：隱藏訂單、冰山訂單、「蛙跳」（在最佳買賣價之間掛單）、試探流動性、機器學習分析市場微結構。`, `Common buy-side tools: hidden and iceberg orders, leapfrogging (quoting inside the spread), pinging for liquidity, and machine learning on market microstructure.`],
        ['key', `分割的市場要用智能路由。速度的價值在於先成交、先撤單、先排隊。`, `Fragmented markets call for smart routing. Speed pays by taking, cancelling and queueing first.`]
      ]
    },
    {
      id: 'l3',
      title: [`風險、監管和濫用行為`, `Risks, regulation and abuse`],
      blocks: [
        ['p', `<b>風險</b>：軍備競賽造成的社會成本；程式錯誤、「胖手指」（輸入錯誤）、過大訂單，以及被入侵。<b>對策</b>：軟件須先測試；<b>盤前風險控制</b>；經紀對客戶訂單負責；股價急變時的<b>熔斷機制</b>和漲跌限制。`, `<b>Risks</b>: the social cost of a speed race; runaway algorithms, fat-finger errors, overlarge orders and hacking. <b>Safeguards</b>: test software first; <b>pre-trade risk controls</b>; brokers answerable for client orders; and <b>trading halts</b> and price limits.`],
        ['tbl', { head: [[`濫用行為`, `Abuse`], [`做法`, `How`]], rows: [
          [[`搶先交易`, `Front running`], [`利用不當取得的訂單資料先買賣`, `Trading ahead on improperly obtained order information`]],
          [[`幌騙／分層掛單`, `Spoofing / layering`], [`掛出無意成交的訂單，製造假供求，在另一邊成交後撤單`, `Posting orders you mean to cancel to fake demand, then trading on the other side`]],
          [[`對倒`, `Wash trading`], [`自己與自己買賣，製造成交量`, `Trading with yourself to inflate volume`]],
          [[`散播謠言`, `Rumour-mongering`], [`以假消息推動價格`, `Moving prices with false news`]],
          [[`止蝕獵殺`, `Gunning the market`], [`大量沽出或買入，觸發他人的止蝕單`, `Trading hard to trigger others' stop orders`]],
          [[`軋空`, `Squeezing / cornering`], [`控制供應，迫使沽空者以高價平倉`, `Controlling supply to force shorts to pay up`]]] }],
        ['w', 'sort', { title: [`是否屬濫用行為？`, `Is it abusive?`], cats: [[`濫用`, `Abuse`], [`正當`, `Legitimate`]], items: [
          [[`在買方掛五張大單，沽出後即時全部撤回`, `Posting five large bids and cancelling them all as soon as a sale is done`], 0, [`分層掛單。`, `This is layering.`]],
          [[`以冰山訂單隱藏大單的真實數量`, `Using an iceberg order to hide a large order's size`], 1, [`隱藏意圖而非製造假象。`, `It hides intent but creates no false impression.`]],
          [[`因市價變動而頻密撤回並更新報價`, `Often cancelling and updating quotes as the market moves`], 1, [`做市商正常的風險管理。`, `It is normal risk management for a dealer.`]],
          [[`集中沽出以跌破他人止蝕位，再低價買回`, `Selling hard to break others' stop levels, then buying back lower`], 0, [`止蝕獵殺。`, `This is gunning the market.`]]] }],
        ['w', 'essay', { s: [`基金經理決定在股價 80.00 元時沽出 50,000 股。訂單到達市場時是 79.90；成交 40,000 股，平均 79.60；當日收市 79.00，餘數取消。費用合共 1,000 元。當日 VWAP 是 79.55。經紀說：「我們跑贏 VWAP，所以執行很好。」`, `A manager decides to sell 50,000 shares at $80.00. The price is 79.90 when the order reaches the market; 40,000 sell at an average of 79.60; the close is 79.00 and the rest is cancelled. Fees total $1,000. The day's VWAP is 79.55. The broker says: "We beat VWAP, so execution was good."`], qs: [
          { q: [`計算執行落差（金額和基點），並分拆為四部分。`, `Calculate implementation shortfall in dollars and basis points, split into four parts.`], a: [[`延誤：（80.00 − 79.90）× 40,000 = 4,000。`, `Delay: (80.00 − 79.90) × 40,000 = $4,000.`, 1], [`市場衝擊：（79.90 − 79.60）× 40,000 = 12,000。`, `Impact: (79.90 − 79.60) × 40,000 = $12,000.`, 1], [`機會成本：（80.00 − 79.00）× 10,000 = 10,000；費用 1,000。`, `Opportunity cost: (80.00 − 79.00) × 10,000 = $10,000; fees $1,000.`, 1], [`合計 27,000 ÷ 4,000,000 = 67.5 個基點。`, `Total $27,000 ÷ $4,000,000 = 67.5 basis points.`, 2]] },
          { q: [`評論經紀的說法。`, `Evaluate the broker's claim.`], a: [[`只比 VWAP 高 0.05 元；但大單本身壓低了 VWAP，基準不獨立。`, `The fill beat VWAP by only $0.05, and the large order itself pushed VWAP down, so the benchmark isn't independent.`, 2], [`VWAP 沒有計入延誤和未成交的 10,000 股，以決策價計成本達 67.5 個基點。`, `VWAP ignores delay and the 10,000 unsold shares; against the decision price the cost was 67.5 basis points.`, 2]] }] }],
        ['key', `隱藏訂單是正當的，製造假象則是濫用。盤前控制和熔斷減低電子交易風險。`, `Hiding an order is legitimate; creating a false picture is abuse. Pre-trade controls and halts reduce electronic risk.`]
      ]
    }
  ],
  quiz: [
    [`買價 30.00，賣價 30.10，以 30.08 買入。有效差價是？`, `Bid 30.00, ask 30.10; you buy at 30.08. The effective spread is:`, [[`0.06`, `0.06`], [`0.03`, `0.03`], [`0.10`, `0.10`]], 0, `2 × (30.08 − 30.05)。`, `2 × (30.08 − 30.05).`],
    [`決策價 20.00，買入 1,000 股，平均成交 20.15，全部成交，費用 10 元。執行落差是？`, `Decision price 20.00; 1,000 shares bought at an average of 20.15, all filled; fees $10. Implementation shortfall is:`, [[`150 元`, `$150`], [`160 元`, `$160`], [`20 元`, `$20`]], 1, `150 + 10。`, `150 + 10.`],
    [`哪種量度能反映未能成交的代價？`, `Which measure captures the cost of not filling?`, [[`有效差價`, `Effective spread`], [`VWAP 比較`, `VWAP comparison`], [`執行落差`, `Implementation shortfall`]], 2, `包括機會成本。`, `It includes opportunity cost.`],
    [`掛出無意成交的訂單以誤導他人，屬於：`, `Posting orders with no intent to trade, to mislead others, is:`, [[`幌騙`, `Spoofing`], [`蛙跳`, `Leapfrogging`], [`冰山訂單`, `An iceberg order`]], 0, `製造虛假供求。`, `It fakes supply or demand.`],
    [`市場分割最直接促成哪種工具的使用？`, `Market fragmentation most directly encouraged the use of:`, [[`熔斷機制`, `Trading halts`], [`智能訂單路由`, `Smart order routers`], [`公開喊價`, `Open outcry`]], 1, `在多個場地尋找最佳價格。`, `They look for the best price across venues.`],
    [`電子交易商最重視速度，因為要：`, `Electronic dealers value speed most because they must:`, [[`持倉數個月`, `Hold positions for months`], [`提高佣金收入`, `Raise commission income`], [`及時撤回過時報價`, `Cancel stale quotes in time`]], 2, `避免被知情交易者佔便宜。`, `Otherwise informed traders pick them off.`]
  ],
  terms: [
    [`執行落差`, `Implementation shortfall`, `紙上組合與實際組合的利潤差。`, `The gap between paper and actual portfolio gains.`],
    [`市場衝擊`, `Market impact`, `自己的交易推動價格所造成的成本。`, `Cost from one's own trading moving the price.`],
    [`市場分割`, `Market fragmentation`, `同一證券在多個場地買賣。`, `One security trading in many venues.`],
    [`低延遲交易`, `Low-latency trading`, `依賴極短反應時間的交易。`, `Trading that depends on very short reaction times.`],
    [`幌騙`, `Spoofing`, `掛出假訂單誤導市場再撤回。`, `Placing false orders to mislead, then cancelling.`]
  ]
});
