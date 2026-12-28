/* CFA Level II · Alternative Investments · LM1 — Commodities and Commodity Derivatives (original content) */
IF.addModule({
  id: 'l2ai1',
  intro: [
    `商品不派息、不付票息，價值完全來自供求。本單元介紹各類商品的特點、期貨市場的參與者，以及現貨和期貨價格的關係，再拆解商品期貨的回報，並說明掉期和指數設計怎樣影響結果。`,
    `Commodities pay no dividends or coupons; their value comes entirely from supply and demand. This module covers the sectors and their features, who trades futures, and how spot and futures prices relate, then breaks down futures returns and shows how swaps and index design affect results.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`商品類別和生命周期`, `Sectors and life cycles`],
      blocks: [
        ['tbl', { head: [[`類別`, `Sector`], [`供應特點`, `Supply`], [`需求和價格因素`, `Demand and price drivers`]], rows: [
          [[`原油`, `Crude oil`], [`可長期儲存；受產油國政策和地緣政治影響`, `Stores well; shaped by producer policy and geopolitics`], [`經濟周期、煉油能力、運輸效率`, `Business cycle, refining capacity, transport efficiency`]],
          [[`天然氣`, `Natural gas`], [`運輸和儲存較貴；常為石油副產品`, `Costly to move and store; often a by-product of oil`], [`天氣：冬季取暖、夏季用電`, `Weather: winter heating, summer power`]],
          [[`成品油`, `Refined products`], [`儲存期短，幾日內消耗`, `Short storage life`], [`駕駛季節、颶風影響煉油廠`, `Driving season, storms at refineries`]],
          [[`工業金屬`, `Industrial metals`], [`礦場和冶煉廠投資大、周期長`, `Mines and smelters are costly and slow to build`], [`GDP 和工業生產`, `GDP and industrial output`]],
          [[`貴金屬`, `Precious metals`], [`可永久儲存`, `Can be stored for ever`], [`通脹預期、匯率、珠寶和工業用途`, `Inflation expectations, currencies, jewellery, industry`]],
          [[`穀物`, `Grains`], [`一年收成；天氣和病害`, `Annual harvest; weather and disease`], [`人口、飼料、生物燃料`, `Population, feed, biofuel`]],
          [[`牲畜`, `Livestock`], [`飼料價格上升，短期內屠宰增加，價格先跌後升`, `Dearer feed raises slaughter, so prices dip then rise`], [`收入增長`, `Income growth`]],
          [[`軟商品`, `Softs`], [`咖啡、可可、棉花、糖；產地集中，受天氣影響`, `Coffee, cocoa, cotton, sugar; concentrated regions, weather`], [`消費者收入和口味`, `Income and tastes`]]] }],
        ['p', `<b>生命周期</b>決定供應可以多快回應價格。牲畜和穀物在數月至數年內可以調整；金屬礦場由勘探至投產可能超過十年。供應反應愈慢，價格周期愈長、愈劇烈。`, `The <b>life cycle</b> decides how fast supply can answer a price signal. Crops and livestock adjust in months to a few years; a metal mine may take over ten years from exploration to output. The slower supply reacts, the longer and sharper the price cycle.`],
        ['p', `<b>估值</b>方面，股票和債券由將來現金流折現得出內在價值；商品沒有現金流，持有還要付儲存、保險和運輸費，所以價值由現時和預期的供求決定，期貨價反映市場對將來供求的看法。`, `<b>On valuation</b>, shares and bonds get intrinsic value from discounted cash flows. Commodities have none and cost money to store, insure and move, so value comes from present and expected supply and demand, which futures prices reflect.`],
        ['key', `先問：能否儲存、供應多快反應、需求受甚麼驅動。商品沒有現金流可供折現，持有反而有成本。`, `Ask whether it can be stored, how fast supply reacts and what drives demand. A commodity has no cash flow to discount, only costs of holding it.`]
      ]
    },
    {
      id: 'l2',
      title: [`期貨市場和價格關係`, `Futures markets and price relations`],
      blocks: [
        ['p', `參與者包括<b>對沖者</b>（生產商和用家，減低價格風險，亦可能因熟悉市場而投機）、<b>長短線交易者和投資者</b>（提供流動性、趁價格偏離時買賣）、交易所、分析員和監管機構。`, `Participants include <b>hedgers</b> (producers and users cutting price risk, sometimes speculating on their knowledge), <b>traders and investors</b> (supplying liquidity and trading mispricing), plus exchanges, analysts and regulators.`],
        ['ul', [`<b>期貨溢價（contango）</b>：期貨價高於現貨，遠月高於近月。常見於庫存充足時。`, `<b>現貨溢價（backwardation）</b>：期貨價低於現貨，遠月低於近月。常見於庫存緊張時。`, `<b>基差</b> = 現貨價 − 期貨價；<b>跨期價差</b> = 近月價 − 遠月價。`], [`<b>Contango</b>: futures above spot, later months above nearer. Common when inventories are ample.`, `<b>Backwardation</b>: futures below spot, later months below nearer. Common when supplies are tight.`, `<b>Basis</b> = spot − futures; <b>calendar spread</b> = near − later futures.`]],
        ['h3', `三個期貨回報理論`, `Three theories of futures returns`],
        ['tbl', { head: [[`理論`, `Theory`], [`解釋`, `Explanation`], [`弱點`, `Weakness`]], rows: [
          [[`保險理論（正常現貨溢價）`, `Insurance theory (normal backwardation)`], [`生產商沽出期貨鎖定價格，投資者以較低價買入，賺取承擔風險的補償`, `Producers sell futures to lock in prices; investors buy at a discount as pay for taking the risk`], [`很多市場長期處於期貨溢價`, `Many markets are often in contango`]],
          [[`對沖壓力假說`, `Hedging pressure hypothesis`], [`視乎哪一方對沖較多：生產商較多則現貨溢價；用家較多則期貨溢價`, `Depends on who hedges more: producers bring backwardation, users contango`], [`對沖壓力難以量度`, `Hedging pressure is hard to measure`]],
          [[`儲存理論`, `Theory of storage`], [`由庫存水平決定：庫存低，便利收益高，現貨溢價`, `Inventories decide: low stocks mean a high convenience yield and backwardation`], [`便利收益不能直接觀察`, `Convenience yield can't be observed`]]] }],
        ['f', [`期貨價 = 現貨價 + 直接儲存成本 − 便利收益`, `Futures price = spot price + direct storage costs − convenience yield`], `便利收益：手上有貨而避免生產中斷的好處`, `Convenience yield: the benefit of having the goods on hand and avoiding disruption`],
        ['ex', `例子：庫存突然下降`, `Example: inventories plunge`, `銅現貨 9,000，三個月儲存和融資成本 120。庫存充足時便利收益接近零，三個月期貨約 9,120，屬期貨溢價。礦場罷工令庫存驟降，現貨升至 9,600，便利收益升至 350，期貨約 9,370，市場轉為現貨溢價。`, `Spot copper is at 9,000 and three months of storage and financing cost 120. With ample stocks the convenience yield is near zero and three-month futures are about 9,120: contango. A mine strike empties warehouses, spot jumps to 9,600 and convenience yield to 350, so futures are about 9,370: backwardation.`],
        ['key', `庫存充足傾向期貨溢價，庫存緊張傾向現貨溢價。便利收益是儲存理論的關鍵。`, `Ample stocks lean to contango, tight ones to backwardation. Convenience yield is the key to the theory of storage.`]
      ]
    },
    {
      id: 'l3',
      title: [`期貨回報、掉期和指數`, `Futures returns, swaps and indexes`],
      blocks: [
        ['f', [`總回報 = 價格回報 + 轉倉回報 + 抵押品回報`, `Total return = price return + roll return + collateral return`], `全額抵押的期貨倉位；另可加上再平衡回報`, `For a fully collateralised position; a rebalancing return may be added`],
        ['f', [`轉倉回報 =（近月期貨價 − 遠月期貨價）÷ 近月期貨價 × 轉倉比例`, `Roll return = (near futures price − later futures price) ÷ near futures price × share of position rolled`], `現貨溢價時為正，期貨溢價時為負`, `Positive in backwardation, negative in contango`],
        ['ex', `例子：拆解總回報`, `Example: breaking down the return`, `投資者全額抵押買入期貨，一季內價格由 80.00 升至 82.40（+3.0%）。其間把全部倉位由 82.00 的近月合約轉至 83.64 的遠月合約：轉倉回報 = −2.0%。抵押品利息 1.0%。總回報 = 3.0% − 2.0% + 1.0% = 2.0%。`, `An investor holds fully collateralised futures whose price rises from 80.00 to 82.40 in a quarter (+3.0%). The whole position is rolled from a near contract at 82.00 to a later one at 83.64, a roll return of −2.0%. Collateral earns 1.0%. Total return is 3.0% − 2.0% + 1.0% = 2.0%.`],
        ['w', 'rollret', {}],
        ['p', `轉倉本身不會產生現金流；它反映的是買入更貴或更便宜的合約後，持有的合約數目改變。長期而言，類別之間的轉倉回報差異，是商品期貨回報差異的主要來源之一。`, `Rolling creates no cash flow by itself; it reflects buying fewer or more contracts at the new price. Over long periods, differences in roll return are a main source of differences in sector returns.`],
        ['h3', `商品掉期`, `Commodity swaps`],
        ['ul', [`<b>總回報掉期</b>：收商品指數總回報，付固定費用；適合大型機構取得長期敞口而不用轉倉。`, `<b>超額回報掉期</b>：只收高於基準的部分。`, `<b>基差掉期</b>：交換兩個相關但不完全同步的商品價格，例如不同產地的原油。`, `<b>波幅或方差掉期</b>：買賣實際與預期波幅的差，不涉及價格方向。`], [`<b>Total return swap</b>: receive a commodity index's total return for a fee; suits large institutions wanting long exposure without rolling futures.`, `<b>Excess return swap</b>: receive only the return above a benchmark.`, `<b>Basis swap</b>: exchange the prices of two related but imperfectly linked commodities, such as crude from two regions.`, `<b>Volatility or variance swap</b>: trade actual against expected volatility, not price direction.`]],
        ['h3', `指數設計`, `Index design`],
        ['p', `主要指數在四方面不同：<b>涵蓋範圍</b>、<b>權重方法</b>（按產量加權會偏重能源，周期性強；固定或分散權重較平均）、<b>轉倉方法</b>（固定轉近月，或按曲線選擇以減少負轉倉）和<b>再平衡頻率</b>（價格均值回歸時，頻密再平衡有利；有趨勢時不利）。所以不同指數的長期回報可以相差很遠。`, `The major indexes differ in four ways: <b>breadth</b>; <b>weighting</b> (production weights lean to energy and are cyclical, while fixed or capped weights spread out); <b>rolling</b> (always the near month, or chosen along the curve to limit negative roll); and <b>rebalancing frequency</b> (frequent rebalancing helps when prices revert and hurts in a trend). Long-run returns can therefore differ widely.`],
        ['key', `價格上升而期貨溢價，總回報可以遠低於現貨升幅。選指數前先看權重和轉倉方法。`, `In contango, total return can lag a rising price badly. Check an index's weights and rolling method before choosing it.`]
      ]
    }
  ],
  quiz: [
    [`哪種商品的供應對價格上升的反應通常最慢？`, `Which commodity's supply usually responds most slowly to a price rise?`, [[`銅`, `Copper`], [`小麥`, `Wheat`], [`豬肉`, `Hogs`]], 0, `礦場由勘探至投產需時多年。`, `Mines take many years from exploration to output.`],
    [`近月期貨 60，遠月期貨 57。市場處於甚麼狀態？`, `Near futures are 60 and later futures 57. The market is in:`, [[`期貨溢價`, `Contango`], [`現貨溢價`, `Backwardation`], [`無套利失衡`, `Arbitrage imbalance`]], 1, `遠月較低。`, `Later prices are lower.`],
    [`承上題，全部倉位轉倉的轉倉回報是？`, `Continuing, the roll return on a fully rolled position is:`, [[`−5.0%`, `−5.0%`], [`+5.3%`, `+5.3%`], [`+5.0%`, `+5.0%`]], 2, `(60 − 57) ÷ 60 = +5.0%。`, `(60 − 57) ÷ 60 = +5.0%.`],
    [`價格回報 4%，轉倉回報 −3%，抵押品回報 2%。總回報是？`, `Price return is 4%, roll return −3% and collateral return 2%. Total return is:`, [[`3%`, `3%`], [`9%`, `9%`], [`1%`, `1%`]], 0, `4 − 3 + 2 = 3%。`, `4 − 3 + 2 = 3%.`],
    [`按儲存理論，庫存極低時會怎樣？`, `By the theory of storage, when inventories are very low:`, [[`便利收益低，期貨溢價`, `Convenience yield is low: contango`], [`便利收益高，現貨溢價`, `Convenience yield is high: backwardation`], [`儲存成本為零，價格不變`, `Storage costs vanish and prices hold`]], 1, `手上有貨的價值上升。`, `Having the goods on hand is worth more.`],
    [`飼料價格急升，短期內牲畜價格通常會？`, `Feed prices jump. In the short run livestock prices usually:`, [[`立即大升`, `Rise sharply at once`], [`不受影響`, `Are unaffected`], [`下跌`, `Fall`]], 2, `農戶提早屠宰，短期供應增加。`, `Farmers slaughter early, adding supply for now.`],
    [`想就兩地原油價格差異對沖，最合適的是？`, `To hedge the price difference between crude from two regions, use a:`, [[`基差掉期`, `Basis swap`], [`方差掉期`, `Variance swap`], [`總回報掉期`, `Total return swap`]], 0, `它交換兩個相關價格。`, `It exchanges two related prices.`],
    [`按全球產量加權的商品指數，最可能有甚麼特點？`, `A commodity index weighted by world production is most likely to:`, [[`平均分配各類別`, `Spread evenly over sectors`], [`偏重能源`, `Be heavy in energy`], [`只包括農產品`, `Hold only agriculture`]], 1, `能源的產值最大。`, `Energy has the largest production value.`]
  ],
  terms: [
    [`期貨溢價`, `Contango`, `期貨價高於現貨價，遠月高於近月。`, `Futures above spot, with later months above nearer ones.`],
    [`現貨溢價`, `Backwardation`, `期貨價低於現貨價，遠月低於近月。`, `Futures below spot, with later months below nearer ones.`],
    [`便利收益`, `Convenience yield`, `持有實物庫存的非金錢好處。`, `The non-cash benefit of holding physical inventory.`],
    [`轉倉回報`, `Roll return`, `把到期合約換成較遠合約所產生的回報。`, `The return from replacing an expiring contract with a later one.`],
    [`抵押品回報`, `Collateral return`, `期貨抵押現金所賺的利息。`, `Interest on the cash held against futures.`],
    [`對沖壓力假說`, `Hedging pressure hypothesis`, `以生產商和用家的對沖需求解釋期貨曲線形狀。`, `Explains the futures curve by the hedging needs of producers and users.`]
  ]
});
