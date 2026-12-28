/* CFA Level III · Portfolio Management Pathway · LM7 — Trade Strategy and Execution (original content) */
IF.addModule({
  id: 'l3xp7',
  intro: [
    `同一個投資決定，執行得好與差可以相差很遠。本單元說明交易動機、策略和算法的選擇、成本量度，以及良好的交易管治。`,
    `The same decision can end very differently depending on execution. This module covers why people trade, how to choose a strategy and algorithm, how to measure cost, and good trading governance.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`動機、因素和執行基準`, `Motives, inputs and benchmarks`],
      blocks: [
        ['tbl', { head: [[`動機`, `Motive`], [`緊急程度`, `Urgency`]], rows: [
          [[`追求利潤`, `Profit seeking`], [`視乎<b>阿爾法衰減</b>：消息短暫要快，價值型可慢`, `Depends on <b>alpha decay</b>: fast for short-lived news, slow for value`]],
          [[`風險管理或對沖`, `Risk management or hedging`], [`視乎風險；可先用衍生工具`, `Depends on the risk; derivatives may come first`]],
          [[`現金流需要`, `Cash flow needs`], [`視乎贖回時間；多以收市價為目標`, `Depends on redemptions; often aims for the close`]],
          [[`公司行動、指數調整、補倉`, `Corporate actions, index changes, margin calls`], [`有指定時間`, `Set by the event`]]] }],
        ['p', `<b>選擇策略的考慮</b>：訂單特徵（方向、規模佔日均成交量比例）、證券特徵（類別、波幅、流動性、阿爾法）、市場狀況、使用者的<b>風險厭惡程度</b>。核心取捨是<b>交易者兩難</b>：太快則市場衝擊大，太慢則承受價格風險。`, `<b>Inputs to strategy</b>: the order (side, size as a share of daily volume), the security (type, volatility, liquidity, alpha), market conditions and <b>risk aversion</b>. The core trade-off is the <b>trader's dilemma</b>: too fast moves the price, too slow bears market risk.`],
        ['tbl', { head: [[`基準`, `Benchmark`], [`例子`, `Examples`], [`適合`, `Suits`]], rows: [
          [[`交易前`, `Pre-trade`], [`決策價、昨日收市、開市、到達價`, `Decision price, previous close, open, arrival price`], [`有阿爾法看法的經理`, `Managers with alpha views`]],
          [[`交易期內`, `Intraday`], [`VWAP、TWAP`, `VWAP, TWAP`], [`沒有短期看法、再平衡`, `No short-term view; rebalancing`]],
          [[`交易後`, `Post-trade`], [`收市價`, `Closing price`], [`指數基金、贖回`, `Index funds, redemptions`]],
          [[`目標價`, `Price target`], [`合理價值`, `Fair value`], [`按估值入市的經理`, `Managers trading to a valuation`]]] }],
        ['key', `訊號衰減快就要快；沒有看法便慢慢隨成交量走。`, `Trade fast when the signal decays fast; with no view, move with volume.`]
      ]
    },
    {
      id: 'l2',
      title: [`策略、算法和不同市場`, `Strategies, algorithms and markets`],
      blocks: [
        ['tbl', { head: [[`算法類別`, `Algorithm class`], [`做法`, `What it does`], [`適合`, `Best for`]], rows: [
          [[`排程`, `Scheduled`], [`POV（按成交量比例）、VWAP、TWAP`, `POV (share of volume), VWAP, TWAP`], [`較小、流動、沒有急切性`, `Smaller, liquid, not urgent`]],
          [[`流動性搜尋`, `Liquidity seeking`], [`在明暗市場等待大額對手盤`, `Waits for size in lit and dark venues`], [`大額、低流動性、怕洩露`, `Large, illiquid, leak-prone`]],
          [[`到達價`, `Arrival price`], [`開始時較快完成（前置）`, `Front-loads the order`], [`有不利價格走勢風險、訊號衰減快`, `Adverse drift or fast decay`]],
          [[`暗池匯集`, `Dark aggregator`], [`只在不公開報價的場地`, `Uses only undisplayed venues`], [`大額，不急，減少洩露`, `Large, patient, avoids leakage`]],
          [[`智能路由`, `Smart order router`], [`把小單送往最佳場地`, `Sends small orders to the best venue`], [`小額市價單或限價單`, `Small market or limit orders`]]] }],
        ['ex', `例子：四張訂單`, `Example: four orders`, `(1) 佔日均量 1%、流動股、無看法：VWAP。(2) 佔日均量 40% 的小型股，不急：流動性搜尋或暗池，或找經紀以<b>風險資金</b>承接。(3) 剛得悉公開的業績意外，預期價格半小時內反映：到達價算法。(4) 指數基金因成分變動買入：收市競價。`, `(1) 1% of daily volume in a liquid stock, no view: VWAP. (2) 40% of daily volume in a small cap, patient: liquidity seeking or dark pools, or a dealer's <b>principal bid</b>. (3) A public earnings surprise likely priced within half an hour: an arrival price algorithm. (4) An index fund buying an index addition: the closing auction.`],
        ['tbl', { head: [[`市場`, `Market`], [`執行特點`, `How it trades`]], rows: [
          [[`股票`, `Equities`], [`透明、多場地、算法普及`, `Transparent, many venues, algorithms common`]],
          [[`固定收益`, `Fixed income`], [`交易商報價（RFQ）、透明度低；新發國債最流動`, `Dealer quotes (RFQ), opaque; on-the-run governments most liquid`]],
          [[`交易所期貨和期權`, `Exchange-traded futures, options`], [`期貨極流動；期權分散於不同行使價`, `Futures very liquid; options scattered over strikes`]],
          [[`場外衍生工具`, `OTC derivatives`], [`按需要商議；結算所處理部分`, `Negotiated; some cleared centrally`]],
          [[`即期外匯`, `Spot FX`], [`最大、無中央市場；大額用多個交易商或算法`, `Largest, no central venue; use several dealers or algorithms for size`]]] }],
        ['key', `大額低流動性：減少洩露。小額高流動性：直接電子執行。`, `Large and illiquid: prevent leakage. Small and liquid: go electronic.`]
      ]
    },
    {
      id: 'l3',
      title: [`成本量度和交易管治`, `Measuring cost and governance`],
      blocks: [
        ['f', [`執行落差 = 延誤成本 + 交易成本 + 機會成本 + 費用`, `Implementation shortfall = delay cost + trading cost + opportunity cost + fees`], `延誤 = 已成交股數 ×（到達價 − 決策價）；交易 = 已成交股數 ×（平均成交價 − 到達價）`, `Delay = shares filled × (arrival − decision); trading = shares filled × (average fill − arrival)`],
        ['f', [`市場調整後成本 = 到達價成本 − 方向 × 貝他 × 指數變化`, `Market-adjusted cost = arrival cost − side × beta × index move`], `以基點計；方向：買 +1、沽 −1`, `In basis points; side is +1 for a buy, −1 for a sale`],
        ['ex', `例子：真的執行得差嗎？`, `Example: was it really poor?`, `買入，到達價 30.00，平均成交 30.24：成本 80 基點。同時段指數升 0.5%，股票貝他 1.2，市況解釋 60 基點，調整後只有 20 基點。若交易前模型估計成本 25 基點，執行其實不錯（<b>增值 5 基點</b>）。`, `A buy arrives at 30.00 and fills at 30.24: 80 basis points. The index rose 0.5% meanwhile and beta is 1.2, so the market explains 60, leaving 20. If the pre-trade model expected 25, execution <b>added 5 basis points</b>.`],
        ['w', 'tca', {}],
        ['h3', `交易政策`, `The trade policy`],
        ['ul', [`<b>最佳執行</b>的定義和評估因素：價格、成本、速度、成交機會、結算。`, `按資產類別選擇執行方法的指引。`, `<b>合資格經紀和場地</b>名單，由獨立委員會批准和檢討。`, `<b>錯誤處理</b>：錯誤帳戶不可由客戶承擔。`, `<b>紀錄</b>：保存訂單、時間和理由，支持監管和分析。`, `披露軟佣金和利益衝突。`], [`What <b>best execution</b> means and how it is judged: price, cost, speed, likelihood of filling, settlement.`, `Guidance on how to execute each asset class.`, `A list of <b>eligible brokers and venues</b>, approved and reviewed by an independent committee.`, `<b>Errors</b>: clients mustn't bear them.`, `<b>Records</b> of orders, times and reasons, for regulators and analysis.`, `Disclosure of soft dollars and conflicts.`]],
        ['w', 'essay', { s: [`Peregrine 資產管理的交易主管 Sana 檢視一張沽單：決策價 48.00；到達價 47.90；沽出 60,000 股中的 50,000 股，平均 47.55；收市 47.20，餘數取消；費用每股 0.02 元。同期指數跌 0.40%，貝他 1.0。公司交易政策只有一句：「交易員應盡力爭取好價。」經紀名單由首席交易員自行決定，他的弟弟在其中一家經紀任職。`, `Sana, head of trading at Peregrine Asset Management, reviews a sale: decision price 48.00; arrival 47.90; 50,000 of 60,000 shares sold at an average of 47.55; close 47.20, rest cancelled; fees $0.02 a share. The index fell 0.40% meanwhile and beta is 1.0. The firm's trade policy is one sentence: "Traders should try to get good prices." The chief trader alone picks brokers; his brother works at one.`], qs: [
          { q: [`計算執行落差的四個組成部分和總額（元及基點）。`, `Calculate the four components of implementation shortfall and the total in dollars and basis points.`], a: [[`延誤：50,000 × 0.10 = 5,000。`, `Delay: 50,000 × 0.10 = $5,000.`, 1], [`交易：50,000 × 0.35 = 17,500。`, `Trading: 50,000 × 0.35 = $17,500.`, 1], [`機會：10,000 ×（48.00 − 47.20）= 8,000；費用 1,000。`, `Opportunity: 10,000 × (48.00 − 47.20) = $8,000; fees $1,000.`, 1], [`合計 31,500 ÷ 2,880,000 = 109 基點。`, `Total $31,500 ÷ $2,880,000 = 109 basis points.`, 2]] },
          { q: [`計算市場調整後的到達價成本。`, `Calculate the market-adjusted arrival cost.`], a: [[`到達價成本 0.35 ÷ 47.90 = 73.1 基點；市況 40 基點；調整後約 33 基點。`, `Arrival cost 0.35 ÷ 47.90 = 73.1 basis points; the market explains 40; adjusted about 33.`, 2]] },
          { q: [`指出交易管治的兩項不足並改善。`, `Identify two governance weaknesses with improvements.`], a: [[`政策沒有定義最佳執行、評估和紀錄要求；應訂書面政策並定期作成本分析。`, `The policy defines neither best execution nor assessment and records; write a full policy with regular cost analysis.`, 2], [`經紀由一人決定並有利益衝突；應由獨立委員會批准，披露並令其迴避。`, `One person with a conflict picks brokers; an independent committee should approve them, with disclosure and recusal.`, 2]] }] }],
        ['key', `先扣除市況影響，再評價交易員。政策要涵蓋執行、經紀、錯誤和紀錄。`, `Strip out the market before judging a trader. Policy must cover execution, brokers, errors and records.`]
      ]
    }
  ],
  quiz: [
    [`沒有短期看法的再平衡交易，最合適的基準是：`, `For a rebalancing trade with no short-term view, the best benchmark is:`, [[`VWAP`, `VWAP`], [`決策價`, `The decision price`], [`目標價`, `A price target`]], 0, `隨成交量分佈執行。`, `It follows the day's volume.`],
    [`訊號很快失效的訂單，應採用：`, `For a signal that decays quickly, use:`, [[`TWAP 全日執行`, `TWAP over the day`], [`到達價算法`, `An arrival price algorithm`], [`暗池耐心等待`, `Patient dark pool orders`]], 1, `前置執行。`, `It front-loads the order.`],
    [`沽單到達價 20.00，平均成交 19.90。到達價成本是？`, `A sale arrives at 20.00 and fills at an average of 19.90. Arrival cost is:`, [[`−50 基點`, `−50 basis points`], [`10 基點`, `10 basis points`], [`50 基點`, `50 basis points`]], 2, `0.10 ÷ 20，屬成本。`, `0.10 ÷ 20, a cost.`],
    [`買單成本 60 基點，指數升 0.3%，貝他 1。市場調整後成本是？`, `A buy costs 60 basis points while the index rises 0.3% and beta is 1. Market-adjusted cost is:`, [[`30 基點`, `30 basis points`], [`90 基點`, `90 basis points`], [`60 基點`, `60 basis points`]], 0, `60 − 30。`, `60 − 30.`],
    [`大額低流動性小型股，最需要避免的是：`, `With a large order in an illiquid small cap, the thing to avoid most is:`, [[`使用暗池`, `Using dark pools`], [`資訊洩露`, `Information leakage`], [`耐心執行`, `Patience`]], 1, `他人會搶先。`, `Others would trade ahead.`],
    [`交易錯誤造成的損失應由誰承擔？`, `Who should bear a loss from a trading error?`, [[`客戶`, `The client`], [`由所有客戶平分`, `All clients equally`], [`公司`, `The firm`]], 2, `不可轉嫁客戶。`, `It mustn't be passed to clients.`]
  ],
  terms: [
    [`阿爾法衰減`, `Alpha decay`, `投資訊號價值隨時間下降的速度。`, `How fast a signal's value fades.`],
    [`交易者兩難`, `Trader's dilemma`, `快則衝擊大，慢則風險高。`, `Fast trades move the price; slow ones bear risk.`],
    [`到達價`, `Arrival price`, `訂單送達市場時的價格。`, `The price when the order reaches the market.`],
    [`按成交量比例`, `Percentage of volume (POV)`, `按市場成交量固定比例執行。`, `Trading a fixed share of market volume.`],
    [`最佳執行`, `Best execution`, `為客戶取得整體最有利結果的責任。`, `The duty to get clients the best overall result.`]
  ]
});
