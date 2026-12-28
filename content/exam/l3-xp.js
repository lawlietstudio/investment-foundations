/* Mock exam item sets — CFA Level III · Portfolio Management Pathway. Original cases written for this site; not CFA Institute material. */
IF.addCase('l3xp1', { title: [`三隻指數基金`, `Three index funds`], v: [
  ['p', `Elm 退休基金考慮三隻小型股指數基金，指數有 2,600 隻股票，HHI 是 0.0008：`, `The Elm pension fund considers three small-cap index funds. The index has 2,600 stocks and an HHI of 0.0008:`],
  ['tbl', { head: [[`基金`, `Fund`], [`方法`, `Method`], [`平均現金`, `Average cash`], [`年超額回報`, `Yearly excess return`], [`追蹤誤差`, `Tracking error`]], rows: [['A', [`完全複製`, `Full replication`], '0.5%', '−0.48%', '0.42%'], ['B', [`分層抽樣`, `Stratified sampling`], '0.5%', '−0.16%', '0.30%'], ['C', [`優化`, `Optimisation`], '3.0%', '−0.30%', '0.55%']] }],
  ['p', `去年指數回報 14%，現金回報 4%。`, `The index returned 14% last year and cash 4%.`]],
  qs: [
    [`指數的有效股票數目是：`, `The index's effective number of stocks is:`, [[`2,600`, `2,600`], [`1,250`, `1,250`], [`800`, `800`]], 1, `1 ÷ 0.0008。`, `1 ÷ 0.0008.`],
    [`基金 C 的現金拖累約是：`, `Fund C's cash drag is about:`, [[`−0.30%`, `−0.30%`], [`−0.42%`, `−0.42%`], [`−0.03%`, `−0.03%`]], 0, `3% ×（4 − 14）。`, `3% × (4 − 14).`],
    [`基金 A 落後最多，最可能因為：`, `Fund A lags most, probably because of:`, [[`持有的股票數目太少`, `Holding too few of the stocks`], [`持有的現金比例太高`, `Holding too much in cash`], [`低流動性股票的成本`, `Costs of trading illiquid stocks`]], 2, `2,600 隻小型股全部複製成本高。`, `Replicating 2,600 small caps is costly.`],
    [`基金 C 改善追蹤最直接的方法是：`, `The most direct way for fund C to track better is to:`, [[`以期貨把現金股票化`, `Equitise cash with futures`], [`提高基金的管理費`, `Raise its management fee`], [`增加平均現金水平`, `Hold more cash on average`]], 0, `減少現金拖累。`, `This reduces cash drag.`]] });
IF.addCase('l3xp2', { title: [`四種主動策略`, `Four active strategies`], v: [
  ['ul', [`<b>P</b>：買入市盈率低於行業、資產負債表穩健的公司。`, `<b>Q</b>：每月把 1,500 隻股票按 12 個月動量評分，買入首一成、沽空尾一成。`, `<b>R</b>：持有一間現金充裕公司的 7% 股份，要求回購和更換兩名董事。`, `<b>S</b>：先預測各國增長，再以 ETF 偏重國家和行業。`], [`<b>P</b> buys companies on lower multiples than their sector with sound balance sheets.`, `<b>Q</b> ranks 1,500 stocks monthly by twelve-month momentum, buying the top tenth and shorting the bottom.`, `<b>R</b> owns 7% of a cash-rich company and demands buybacks and two new directors.`, `<b>S</b> forecasts growth by country, then tilts countries and sectors with ETFs.`]],
  ['p', `策略 Q 的回測使用現時仍上市的 1,500 隻股票。`, `Q's backtest uses the 1,500 stocks still listed today.`]],
  qs: [
    [`哪項屬由上而下策略？`, `Which is a top-down strategy?`, [[`P`, `P`], [`Q`, `Q`], [`S`, `S`]], 2, `先看宏觀。`, `It starts from the macro view.`],
    [`策略 R 屬於：`, `Strategy R is:`, [[`激進投資`, `Activist investing`], [`統計套利`, `Statistical arbitrage`], [`增長型投資`, `Growth investing`]], 0, `持少數股權推動改變。`, `It uses a minority stake to press for change.`],
    [`Q 的回測最明顯的偏差是：`, `The clearest bias in Q's backtest is:`, [[`前視偏差`, `Look-ahead bias`], [`倖存者偏差`, `Survivorship bias`], [`沉沒成本偏差`, `Sunk cost bias`]], 1, `排除了已除牌公司。`, `Delisted firms are excluded.`],
    [`如果 Q 改為只作長倉，最可能：`, `If Q became long-only, it would most likely:`, [[`完全消除風險`, `Remove all risk`], [`提高沽空收益`, `Earn more from shorting`], [`失去沽空部分的因子回報`, `Lose the short side's factor return`]], 2, `並增加市場貝他。`, `It would also gain market beta.`]] });
IF.addCase('l3xp3', { title: [`Bao 的組合`, `Bao's portfolio`], v: [
  ['p', `Bao 管理一隻股票基金。基準有四隻股票，比重各 25%；組合是 W 40%、X 35%、Y 25%、Z 0%。基金規模 15 億元。`, `Bao runs an equity fund. The benchmark holds four stocks at 25% each; the portfolio is W 40%, X 35%, Y 25% and Z 0%. The fund has $1.5 billion.`],
  ['p', `Bao 想加入小型股 V，目標比重 2%；V 每日成交 500 萬元，Bao 不想超過成交量的 20%。他亦考慮 130/30 結構。`, `Bao wants to add small cap V at a 2% weight. V trades $5 million a day and Bao won't exceed 20% of volume. He is also considering a 130/30 structure.`]],
  qs: [
    [`組合的主動份額是：`, `The portfolio's Active Share is:`, [[`25%`, `25%`], [`50%`, `50%`], [`15%`, `15%`]], 0, `（15 + 10 + 0 + 25）÷ 2。`, `(15 + 10 + 0 + 25) ÷ 2.`],
    [`建立 V 的倉位需要多少個交易日？`, `How many trading days are needed to build the V position?`, [[`6`, `6`], [`30`, `30`], [`60`, `60`]], 1, `3,000 萬 ÷ 100 萬。`, `$30 million ÷ $1 million.`],
    [`這反映策略的哪種限制？`, `Which limit on the strategy does this show?`, [[`容量`, `Capacity`], [`貝他`, `Beta`], [`票息`, `Coupon`]], 0, `規模相對流動性太大。`, `The fund is large for the liquidity.`],
    [`130/30 結構的好處是：`, `A benefit of 130/30 is that it:`, [[`完全消除市場風險`, `Removes market risk`], [`完全沒有融資成本`, `Has no financing cost`], [`可表達對 Z 的負面看法`, `Can express a negative view on Z`]], 2, `只作長倉最多只能零比重。`, `Long-only can go no lower than zero.`]] });
IF.addCase('l3xp4', { title: [`Tarrant 保險的兩項負債`, `Tarrant Insurance's liabilities`], v: [
  ['p', `Tarrant 保險須在六年後支付一筆 5,000 萬元。候選組合（市值均高於負債現值）：`, `Tarrant Insurance owes one payment of $50 million in six years. The candidate portfolios, each worth more than the liability's present value:`],
  ['tbl', { head: [[`組合`, `Portfolio`], [`麥考利存續期`, `Macaulay duration`], [`凸性`, `Convexity`], [`現金流孳息率`, `Cash flow yield`]], rows: [['1', '6.0', '42', '3.9%'], ['2', '6.0', '71', '4.1%'], ['3', '7.1', '55', '4.3%']] }],
  ['p', `它另有年金負債：BPV 420,000；相應資產 BPV 300,000。管理層要求對沖比率 75%，並相信利率短期會明顯上升，但仍想有保障。`, `It also has annuity liabilities with a BPV of 420,000 against assets with 300,000. Management wants a 75% hedging ratio and believes rates will rise markedly soon, but still wants protection.`]],
  qs: [
    [`就六年後的支付，應選：`, `For the six-year payment, choose portfolio:`, [[`1`, `1`], [`2`, `2`], [`3`, `3`]], 0, `存續期相符，凸性最低。`, `Its duration matches and convexity is lowest.`],
    [`組合 2 的主要額外風險是：`, `Portfolio 2's main extra risk is:`, [[`通脹風險`, `Inflation risk`], [`結構風險`, `Structural risk`], [`匯率風險`, `Currency risk`]], 1, `現金流較分散。`, `Its cash flows are more dispersed.`],
    [`年金需要增加的 BPV 是：`, `The BPV to add for the annuities is:`, [[`120,000`, `120,000`], [`15,000`, `15,000`], [`90,000`, `90,000`]], 2, `120,000 × 75%。`, `120,000 × 75%.`],
    [`按管理層看法，最合適的工具是：`, `Given management's view, the best tool is a:`, [[`收取固定掉期期權`, `Receiver swaption`], [`收取固定掉期`, `Receive-fixed swap`], [`支付固定掉期`, `Pay-fixed swap`]], 0, `利率上升時只損失期權金。`, `If rates rise, only the premium is lost.`]] });
IF.addCase('l3xp5', { title: [`Mireille 的曲線部署`, `Mireille's curve positions`], v: [
  ['p', `Mireille 管理國債組合。現時 2 年孳息 2.8%、10 年 3.6%、30 年 4.0%。組合和基準存續期均為 7。`, `Mireille runs a government bond portfolio. Yields are 2.8% at two years, 3.6% at ten and 4.0% at thirty. Portfolio and benchmark durations are both 7.`],
  ['tbl', { head: [[`KRD`, `KRD`], [`2 年`, `2-year`], [`10 年`, `10-year`], [`30 年`, `30-year`]], rows: [[[`組合`, `Portfolio`], '1.0', '2.0', '4.0'], [[`基準`, `Benchmark`], '0.5', '4.0', '2.5']] }],
  ['p', `她的情景：2 年升 30 基點，10 年升 10 基點，30 年跌 10 基點。`, `Her scenario: two-years up 30 basis points, ten-years up 10, thirty-years down 10.`]],
  qs: [
    [`現時蝴蝶息差是：`, `The butterfly spread today is:`, [[`1.2%`, `1.2%`], [`0.4%`, `0.4%`], [`0.8%`, `0.8%`]], 1, `7.2 − 6.8。`, `7.2 − 6.8.`],
    [`與基準相比，組合屬於：`, `Relative to the benchmark, the portfolio is a:`, [[`子彈式`, `Bullet`], [`階梯式`, `Ladder`], [`槓鈴式`, `Barbell`]], 2, `偏重兩端。`, `It overweights both ends.`],
    [`在她的情景下，相對回報約：`, `In her scenario, relative return is about:`, [[`+0.20%`, `+0.20%`], [`−0.20%`, `−0.20%`], [`+0.35%`, `+0.35%`]], 0, `−0.5×0.30 + 2.0×0.10 + 1.5×0.10 = 0.20%。`, `−0.5 × 0.30 + 2.0 × 0.10 + 1.5 × 0.10 = 0.20%.`],
    [`她的情景屬於曲線：`, `Her scenario is a curve:`, [[`變陡`, `Steepening`], [`變平`, `Flattening`], [`平行移動`, `Parallel shift`]], 1, `短息升、長息跌。`, `Short yields rise and long yields fall.`]] });
IF.addCase('l3xp6', { title: [`Castellan 信用基金`, `The Castellan credit fund`], v: [
  ['p', `Castellan 信用基金比較兩隻一年持有期的債券：`, `The Castellan credit fund compares two bonds over a one-year holding period:`],
  ['tbl', { head: [[`債券`, `Bond`], ['OAS'], [`息差存續期`, `Spread duration`], [`預期息差變化`, `Expected spread change`], ['POD'], ['LGD']].map((x) => (x.length === 1 ? x[0] : x)), rows: [[[`甲（BBB）`, `X (BBB)`], '1.6%', '6', '+0.10%', '0.3%', '60%'], [[`乙（BB，可贖回）`, `Y (BB, callable)`], '3.2%', '4', '+0.40%', '1.5%', '60%']] }],
  ['p', `經理擔心經濟下滑，並考慮高收益 CDX：固定票息 5%，息差 4.2%，息差存續期 4。`, `The manager fears a downturn and is looking at the HY CDX: 5% coupon, 4.2% spread, spread duration 4.`]],
  qs: [
    [`甲的預期超額息差回報約是：`, `X's expected excess spread return is about:`, [[`0.82%`, `0.82%`], [`1.42%`, `1.42%`], [`2.02%`, `2.02%`]], 0, `1.6 − 0.6 − 0.18。`, `1.6 − 0.6 − 0.18.`],
    [`乙的預期超額息差回報約是：`, `Y's is about:`, [[`2.30%`, `2.30%`], [`1.60%`, `1.60%`], [`0.70%`, `0.70%`]], 2, `3.2 − 1.6 − 0.9。`, `3.2 − 1.6 − 0.9.`],
    [`高收益 CDX 的價格約是：`, `The HY CDX price is about:`, [[`96.8%`, `96.8%`], [`103.2%`, `103.2%`], [`100.8%`, `100.8%`]], 1, `1 + 0.8% × 4。`, `1 + 0.8% × 4.`],
    [`按經理的擔憂，應：`, `Given the manager's fear, the fund should:`, [[`買入高收益 CDX 保障`, `Buy protection on HY CDX`], [`沽出高收益 CDX 保障`, `Sell protection on HY CDX`], [`增持 BB 債`, `Add BB bonds`]], 0, `做淡信用。`, `This is short credit.`]] });
IF.addCase('l3xp7', { title: [`Orla 的三張訂單`, `Orla's three orders`], v: [
  ['ul', [`<b>訂單 1</b>：買入大型股，佔日均成交 2%，因每月再平衡，沒有價格看法。`, `<b>訂單 2</b>：沽出小型股，佔日均成交 60%，不急，最怕被人發現。`, `<b>訂單 3</b>：買入中型股，分析員認為剛公布的消息會在一小時內完全反映。`], [`<b>Order 1</b>: buy a large cap, 2% of daily volume, for monthly rebalancing with no price view.`, `<b>Order 2</b>: sell a small cap, 60% of daily volume, no hurry, very worried about being noticed.`, `<b>Order 3</b>: buy a mid cap; the analyst thinks news just released will be fully priced within an hour.`]],
  ['p', `訂單 3 結果：到達價 40.00，平均成交 40.20；同期指數升 0.20%，貝他 1.5；交易前估計成本 30 基點。`, `Order 3's result: arrival 40.00, average fill 40.20; the index rose 0.20% with beta 1.5; the pre-trade estimate was 30 basis points.`]],
  qs: [
    [`訂單 1 最合適的算法是：`, `The best algorithm for order 1 is:`, [[`到達價`, `Arrival price`], [`VWAP`, `VWAP`], [`流動性搜尋`, `Liquidity seeking`]], 1, `小額、流動、無看法。`, `It is small, liquid and without a view.`],
    [`訂單 2 最合適的是：`, `Order 2 is best handled by:`, [[`流動性搜尋或暗池`, `Liquidity seeking or dark pools`], [`即時市價單`, `An immediate market order`], [`開市競價全數沽出`, `Selling all at the open`]], 0, `減少洩露和衝擊。`, `This limits leakage and impact.`],
    [`訂單 3 的市場調整後成本是：`, `Order 3's market-adjusted cost is:`, [[`50 基點`, `50 basis points`], [`80 基點`, `80 basis points`], [`20 基點`, `20 basis points`]], 2, `50 − 30。`, `50 − 30.`],
    [`訂單 3 的執行評價應是：`, `Order 3's execution should be judged:`, [[`較預期差 20 基點`, `20 basis points worse than expected`], [`較預期好 10 基點`, `10 basis points better than expected`], [`與預期相同`, `As expected`]], 1, `估計 30，實際調整後 20。`, `The estimate was 30 and the adjusted cost 20.`]] });
IF.addCase('l3xp8', { title: [`Winterbourne 學院`, `Winterbourne College`], v: [
  ['p', `Winterbourne 學院捐贈基金 10 億元：上市股票 50%、債券 15%、私人資產 35%（目標 35%，上限 42%）。未繳承諾 1.5 億元，每年支出 4,500 萬元。`, `The Winterbourne College endowment has $1 billion: 50% listed equities, 15% bonds and 35% private assets (target 35%, ceiling 42%). Undrawn commitments are $150 million and yearly spending $45 million.`],
  ['p', `壓力情景：上市股票跌 30%，債券不變，私人資產入帳價跌 5%。委員會亦想在六星期內把股票敞口暫時增加 4,000 萬元；每張股票期貨值 20 萬元。`, `In a stress scenario listed equities fall 30%, bonds hold and private marks fall 5%. The committee also wants to add $40 million of equity exposure for six weeks; an equity futures contract is worth $200,000.`]],
  qs: [
    [`壓力情景下，未計現金流時私人資產比重約是：`, `Under stress, before cash flows, the private share is about:`, [[`35%`, `35%`], [`40%`, `40%`], [`47%`, `47%`]], 1, `332.5 ÷ 832.5。`, `332.5 ÷ 832.5.`],
    [`如同時催繳 6,000 萬並以股票支付，私人資產比重約：`, `If $60 million is also called and paid from equities, the private share is about:`, [[`47%，超出上限`, `47%, above the ceiling`], [`42%，剛好上限`, `42%, at the ceiling`], [`38%，低於上限`, `38%, below the ceiling`]], 0, `392.5 ÷ 832.5。`, `392.5 ÷ 832.5.`],
    [`增加短期股票敞口，應：`, `To add the short-term equity exposure:`, [[`聘用新經理`, `Hire a new manager`], [`買入 200 張期貨`, `Buy 200 futures`], [`沽出 200 張期貨`, `Sell 200 futures`]], 1, `4,000 萬 ÷ 20 萬。`, `$40 million ÷ $200,000.`],
    [`改善流動性風險最合適的是：`, `The best way to improve liquidity risk is to:`, [[`把債券全部轉為私募股權`, `Move all bonds to private equity`], [`一次過加倍承諾`, `Double commitments at once`], [`分散承諾年份並備信貸額度`, `Spread commitments and hold a credit line`]], 2, `減少壓力下被迫沽售。`, `This reduces forced sales under stress.`]] });
