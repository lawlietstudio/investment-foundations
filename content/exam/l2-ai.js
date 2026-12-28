/* Mock exam item sets — CFA Level II · Alternative Investments. Original cases written for this site; not CFA Institute material. */
IF.addCase('l2ai1', {
  title: [`退休基金的商品配置`, `A pension fund's commodity allocation`],
  v: [
    ['p', `一個退休基金以全額抵押的原油期貨取得商品敞口。去年數據如下：`, `A pension fund gains commodity exposure with fully collateralised crude oil futures. Last year's data:`],
    ['tbl', { head: [[`項目`, `Item`], [`數值`, `Value`]], rows: [[[`持有合約的價格變化`, `Price change on contracts held`], '+6.0%'], [[`轉倉時近月期貨價`, `Near futures price at the roll`], '75.00'], [[`轉倉時遠月期貨價`, `Later futures price at the roll`], '78.00'], [[`全部倉位轉倉次數`, `Full-position rolls in the year`], '1'], [[`抵押品利率`, `Collateral rate`], '3.5%']] }],
    ['p', `投資總監說：「庫存現時非常充足。」他考慮改用與指數掛鈎的掉期，由交易商負責轉倉，基金只收取指數總回報並支付費用。`, `The CIO notes: "Inventories are now very ample." He is considering an index-linked swap in which the dealer handles the rolling and the fund simply receives the index's total return for a fee.`]
  ],
  qs: [
    [`轉倉回報最接近：`, `The roll return is closest to:`, [[`+4.0%`, `+4.0%`], [`−4.0%`, `−4.0%`], [`−3.8%`, `−3.8%`]], 1, `(75 − 78) ÷ 75 = −4.0%。`, `(75 − 78) ÷ 75 = −4.0%.`],
    [`基金的總回報最接近：`, `The fund's total return is closest to:`, [[`5.5%`, `5.5%`], [`9.5%`, `9.5%`], [`13.5%`, `13.5%`]], 0, `6.0 − 4.0 + 3.5 = 5.5%。`, `6.0 − 4.0 + 3.5 = 5.5%.`],
    [`按儲存理論，投資總監所說的情況最符合：`, `Under the theory of storage, the CIO's remark best fits:`, [[`高便利收益和現貨溢價`, `High convenience yield and backwardation`], [`高便利收益和期貨溢價`, `High convenience yield and contango`], [`低便利收益和期貨溢價`, `Low convenience yield and contango`]], 2, `庫存充足，持有現貨的好處很小。`, `With ample stocks there is little benefit in holding the goods.`],
    [`投資總監考慮的合約是：`, `The contract the CIO is considering is a:`, [[`總回報掉期`, `Total return swap`], [`基差掉期`, `Basis swap`], [`方差掉期`, `Variance swap`]], 0, `收取指數總回報，付固定費用。`, `It receives the index's total return for a fee.`]
  ]
});
IF.addCase('l2ai2', {
  title: [`河濱中心：一座購物中心`, `Riverside Centre: a shopping mall`],
  v: [
    ['p', `買家考慮購入購物中心 Riverside Centre（百萬元）：`, `A buyer is considering Riverside Centre, a shopping mall ($ million):`],
    ['tbl', { head: [[`項目`, `Item`], [`數值`, `Value`]], rows: [[[`全部租出的租金`, `Rent if fully let`], '9.0'], [[`空置和壞帳`, `Vacancy and bad debts`], '8%'], [[`營運開支`, `Operating expenses`], '2.28'], [[`按揭利息`, `Mortgage interest`], '1.60'], [[`折現率 ／ NOI 增長率`, `Discount rate / NOI growth`], '9.0% / 2.0%'], [[`土地價值`, `Land value`], '25'], [[`重置成本 ／ 累計折舊`, `Replacement cost / depreciation`], '72 / 14']] }],
    ['p', `主要租戶付基本租金每年 60 萬元，另付銷售額超過自然分界點部分的 6%；去年銷售額 1,250 萬元。買家的研究員打算用一個估值為本的房地產指數，計算房地產與股票的相關系數。`, `The main tenant pays base rent of $600,000 a year plus 6% of sales above the natural breakpoint; last year's sales were $12.5 million. The buyer's researcher plans to use an appraisal-based index to work out the correlation of real estate with equities.`]
  ],
  qs: [
    [`按直接資本化法，物業價值最接近：`, `By direct capitalisation the mall is worth about:`, [[`62.9`, `62.9`], [`63.3`, `63.3`], [`85.7`, `85.7`]], 2, `NOI = 8.28 − 2.28 = 6.0，不扣利息；÷ 7% = 85.7。`, `NOI is 8.28 − 2.28 = 6.0, before interest; ÷ 7% = 85.7.`],
    [`按成本法，價值最接近：`, `By the cost approach it is worth about:`, [[`83`, `83`], [`97`, `97`], [`58`, `58`]], 0, `25 + 72 − 14 = 83。`, `25 + 72 − 14 = 83.`],
    [`主要租戶去年的全年租金最接近：`, `The main tenant's total rent last year was about:`, [[`60 萬元`, `$600,000`], [`75 萬元`, `$750,000`], [`135 萬元`, `$1,350,000`]], 1, `分界點 1,000 萬；6% × 250 萬 = 15 萬，加 60 萬。`, `The breakpoint is $10 million; 6% × $2.5 million = $150,000, plus $600,000.`],
    [`研究員計算出的相關系數，最可能：`, `The researcher's correlation will most likely be:`, [[`偏低，因為指數平滑和滯後`, `Too low, as the index is smoothed and lagged`], [`偏高，因為指數包含槓桿`, `Too high, as the index includes leverage`], [`準確，因為指數以成交價編製`, `Accurate, as the index uses sale prices`]], 0, `估值為本指數反應慢，低估波幅和相關性。`, `Appraisal-based indexes react slowly, understating volatility and correlation.`]
  ]
});
IF.addCase('l2ai3', {
  title: [`灣岸工業 REIT`, `Bayshore Industrial REIT`],
  v: [
    ['p', `分析員 Kofi Mensah 為 Bayshore Industrial REIT 估值（百萬元，股數 8,000 萬）：`, `Kofi Mensah values Bayshore Industrial REIT ($ million, 80 million shares):`],
    ['tbl', { head: [[`項目`, `Item`], [`數值`, `Value`]], rows: [[[`淨利潤`, `Net income`], '96'], [[`折舊和攤銷`, `Depreciation and amortisation`], '88'], [[`出售物業收益`, `Gains on property sales`], '24'], [[`直線法租金調整`, `Straight-line rent adjustment`], '8'], [[`維持性資本開支和租賃佣金`, `Maintenance capex and leasing commissions`], '24'], [[`最近現金 NOI`, `Recent cash NOI`], '220'], [[`現金和應收帳 ／ 商譽`, `Cash and receivables / goodwill`], '60 / 45'], [[`債務及其他負債`, `Debt and other liabilities`], '1,540']] }],
    ['p', `預期 NOI 下年增長 5%，工業物業的資本化率是 5.5%。同業以 18 倍 P/FFO 交易。Bayshore 股價 36 元。`, `NOI should grow 5% next year, and industrial property trades at a 5.5% cap rate. Peers trade at 18 times FFO. Bayshore's shares are at $36.`]
  ],
  qs: [
    [`每股 AFFO 最接近：`, `AFFO per share is closest to:`, [[`2.00 元`, `$2.00`], [`1.60 元`, `$1.60`], [`1.90 元`, `$1.90`]], 1, `FFO = 96 + 88 − 24 = 160；AFFO = 160 − 8 − 24 = 128；÷ 80。`, `FFO is 96 + 88 − 24 = 160; AFFO 160 − 8 − 24 = 128; ÷ 80.`],
    [`每股資產淨值最接近：`, `NAV per share is closest to:`, [[`34.0 元`, `$34.0`], [`31.5 元`, `$31.5`], [`34.6 元`, `$34.6`]], 0, `231 ÷ 5.5% = 4,200；(4,200 + 60 − 1,540) ÷ 80 = 34.0，不計商譽。`, `231 ÷ 5.5% = 4,200; (4,200 + 60 − 1,540) ÷ 80 = 34.0, excluding goodwill.`],
    [`按同業 P/FFO，每股價值最接近：`, `On peers' P/FFO, value per share is closest to:`, [[`28.8 元`, `$28.8`], [`41.4 元`, `$41.4`], [`36.0 元`, `$36.0`]], 2, `每股 FFO 2.00 × 18 = 36.0。`, `FFO of $2.00 a share × 18 = 36.0.`],
    [`按現時股價，管理層最合理的增值行動是：`, `At today's price, management's most sensible value-adding step is to:`, [[`發行新股，買入物業`, `Issue shares to buy property`], [`借錢回購股份`, `Borrow to buy back shares`], [`停止派息`, `Stop paying dividends`]], 0, `股價高於 NAV 約 6%。`, `The shares trade about 6% above NAV.`]
  ]
});
IF.addCase('l2ai4', {
  title: [`捐贈基金挑選對沖基金`, `An endowment picks hedge funds`],
  v: [
    ['p', `捐贈基金考慮三隻基金。因子模型結果（貝他為對股票的敏感度；「危機」一欄是額外貝他）：`, `An endowment considers three funds. A factor model gives these equity betas, with the extra beta in crises:`],
    ['tbl', { head: [[`基金`, `Fund`], [`策略`, `Strategy`], [`平時貝他`, `Normal beta`], [`危機額外貝他`, `Extra crisis beta`]], rows: [['P', [`合併套利`, `Merger arbitrage`], '0.08', '0.42 *'], ['Q', [`管理期貨`, `Managed futures`], '0.05', '−0.30 *'], ['R', [`長短倉股票`, `Long/short equity`], '0.50', '0.03']] }],
    ['p', `* 在 5% 水平顯著。基金 P 現持有一宗收購：收購價 64 元，現價 61 元，如失敗預計跌至 49 元。捐贈基金亦比較經「基金中的基金」或「多策略基金」投資。`, `* Significant at 5%. Fund P holds a takeover target: the offer is $64, the price $61 and failure would mean $49. The endowment is also comparing a fund of funds with a multi-strategy fund.`]
  ],
  qs: [
    [`危機時最可能提供分散作用的是：`, `The fund most likely to diversify in a crisis is:`, [['P', 'P'], ['Q', 'Q'], ['R', 'R']], 1, `Q 的危機貝他約 −0.25。`, `Q's crisis beta is about −0.25.`],
    [`基金 P 在危機時的股票貝他最接近：`, `Fund P's equity beta in a crisis is closest to:`, [[`0.08`, `0.08`], [`0.34`, `0.34`], [`0.50`, `0.50`]], 2, `0.08 + 0.42 = 0.50。`, `0.08 + 0.42 = 0.50.`],
    [`該宗收購的損益平衡成功機率最接近：`, `The takeover's break-even probability of success is closest to:`, [[`80%`, `80%`], [`95%`, `95%`], [`75%`, `75%`]], 0, `12 ÷ (3 + 12) = 80%。`, `12 ÷ (3 + 12) = 80%.`],
    [`多策略基金相對基金中的基金的優點是：`, `An advantage of a multi-strategy fund over a fund of funds is:`, [[`營運風險較分散`, `More spread-out operational risk`], [`業績費在盈虧抵銷後計算`, `Performance fees after netting`], [`槓桿一定較低`, `Leverage that is always lower`]], 1, `亦可以更快在團隊之間調配資金。`, `It can also move capital between teams faster.`]
  ]
});
