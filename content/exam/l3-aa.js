/* Mock exam item sets — CFA Level III · Asset Allocation. Original cases written for this site; not CFA Institute material. */
IF.addCase('l3aa1', {
  title: [`Tern 基金會的展望會議`, `The Tern Foundation's outlook meeting`],
  v: [
    ['p', `策略師 Ines Falk 向 Tern 基金會匯報 B 國情況：勞動力每年增長 0.3%，資本深化貢獻 0.6%，全要素生產力 0.9%；通脹 2.4%。B 國貨幣與美元掛鈎，資金自由流動。財政政策寬鬆，中央銀行因跟隨美國而收緊貨幣政策。`, `Strategist Ines Falk briefs the Tern Foundation on country B: labour force growth of 0.3% a year, capital deepening of 0.6%, total factor productivity of 0.9%, and inflation of 2.4%. B's currency is pegged to the US dollar with free capital flows. Fiscal policy is loose; the central bank is tightening in step with the United States.`],
    ['p', `委員 Paul 說：「我們上次的判斷是對的，所以毋須尋找反面證據。」委員 Greta 說：「計量模型在預測轉捩點方面最可靠。」經濟處於後期擴張。`, `Member Paul says: "We were right last time, so there's no need to look for evidence against our view." Member Greta says: "Econometric models are the most reliable at calling turning points." The economy is in late expansion.`]
  ],
  qs: [
    [`B 國長期名義增長率最接近：`, `Country B's long-run nominal growth is closest to:`, [[`1.8%`, `1.8%`], [`4.2%`, `4.2%`], [`3.3%`, `3.3%`]], 1, `0.3 + 0.6 + 0.9 + 2.4。`, `0.3 + 0.6 + 0.9 + 2.4.`],
    [`B 國的政策組合最可能帶來：`, `B's policy mix most likely brings:`, [[`整體較高的利率`, `High rates across the curve`], [`整體較低的利率`, `Low rates across the curve`], [`最陡的孳息曲線`, `The steepest yield curve`]], 0, `貨幣緊縮、財政寬鬆。`, `Money is tight and fiscal policy loose.`],
    [`Paul 的說法反映：`, `Paul's comment reflects:`, [[`維持現狀偏差`, `Status quo bias`], [`錨定`, `Anchoring`], [`確認偏差`, `Confirmation bias`]], 2, `不願尋找反面證據。`, `He avoids contrary evidence.`],
    [`Greta 的說法：`, `Greta's statement is:`, [[`錯誤，模型在轉捩點表現差`, `Wrong: models do poorly at turning points`], [`正確，因為模型變數多`, `Right, since models use many variables`], [`正確，因為模型毋須判斷`, `Right, since models need no judgement`]], 0, `領先指標較針對轉捩點。`, `Leading indicators target turning points better.`]
  ]
});
IF.addCase('l3aa2', {
  title: [`由看法到數字`, `From views to numbers`],
  v: [
    ['p', `分析員 Yusuf 為三類資產估計長期回報：`, `Analyst Yusuf estimates long-run returns for three asset classes:`],
    ['tbl', { head: [[`資產`, `Asset`], [`資料`, `Data`]], rows: [
      [[`M 國股票`, `Country M equities`], [`波幅 20%，與全球組合相關系數 0.5，整合程度 60%；全球夏普比率 0.30；無風險利率 2.5%`, `Volatility 20%, correlation with the global portfolio 0.5, integration 60%; global Sharpe ratio 0.30; risk-free rate 2.5%`]],
      [[`BB 級債券`, `BB-rated bonds`], [`無風險利率 2.5%，期限溢價 0.7%，息差 3.0%，預期違約損失 1.1%`, `Risk-free rate 2.5%, term premium 0.7%, spread 3.0%, expected default loss 1.1%`]],
      [[`商業房地產`, `Commercial property`], [`資本化率 5.0%，名義 NOI 增長 2.0%，資本化率預期每年相對上升 1.0%`, `Cap rate 5.0%, nominal NOI growth 2.0%, cap rate expected to rise by a relative 1.0% a year`]]] }],
    ['p', `他用樣本共變異數 0.0240 和因子模型的 0.0160，給樣本 70% 比重。`, `He combines a sample covariance of 0.0240 with a factor-model figure of 0.0160, weighting the sample at 70%.`]
  ],
  qs: [
    [`M 國股票的預期回報最接近：`, `Country M equities' expected return is closest to:`, [[`6.7%`, `6.7%`], [`5.5%`, `5.5%`], [`8.5%`, `8.5%`]], 0, `整合 3%、分割 6%；0.6 × 3 + 0.4 × 6 = 4.2%；加 2.5%。`, `Integrated 3%, segmented 6%; 0.6 × 3 + 0.4 × 6 = 4.2%, plus 2.5%.`],
    [`BB 級債券的預期回報最接近：`, `The BB bonds' expected return is closest to:`, [[`6.2%`, `6.2%`], [`5.1%`, `5.1%`], [`7.3%`, `7.3%`]], 1, `2.5 + 0.7 + 1.9。`, `2.5 + 0.7 + 1.9.`],
    [`商業房地產的預期回報最接近：`, `Commercial property's expected return is closest to:`, [[`7.0%`, `7.0%`], [`8.0%`, `8.0%`], [`6.0%`, `6.0%`]], 2, `5 + 2 − 1。`, `5 + 2 − 1.`],
    [`共變異數的收縮估計最接近：`, `The shrinkage estimate of covariance is closest to:`, [[`0.0216`, `0.0216`], [`0.0184`, `0.0184`], [`0.0200`, `0.0200`]], 0, `0.7 × 0.0240 + 0.3 × 0.0160。`, `0.7 × 0.0240 + 0.3 × 0.0160.`]
  ]
});
IF.addCase('l3aa3', {
  title: [`三位客戶`, `Three clients`],
  v: [
    ['p', `顧問 Lena Ortiz 有三位客戶：`, `Adviser Lena Ortiz has three clients:`],
    ['ul', [`<b>Bright 大學捐贈基金</b>：希望在可接受的波幅內取得最高實質回報，沒有合約負債。`, `<b>Castor 退休計劃</b>：須按法例支付界定福利。`, `<b>Devi 醫生</b>：38 歲，公立醫院固定受聘，收入穩定。金融資產 80 萬元，人力資本現值估計 240 萬元。她希望股票佔總經濟財富 25%，並把人力資本視為債券。`], [`<b>Bright University endowment</b>: wants the highest real return within acceptable volatility and has no contractual liabilities.`, `<b>Castor pension plan</b>: must pay defined benefits by law.`, `<b>Dr Devi</b>: 38, in a permanent public hospital post with steady pay. She has $800,000 of financial assets and human capital worth an estimated $2.4 million. She wants equities to be 25% of total economic wealth and treats human capital as a bond.`]],
    ['p', `Bright 現時持有本國股票、國際股票、私募股權和高收益債券各四分之一，主席形容為「充分分散」。`, `Bright holds a quarter each in domestic equity, international equity, private equity and high-yield bonds, which its chair calls "well diversified".`]
  ],
  qs: [
    [`Castor 最合適的配置方法是：`, `The best allocation approach for Castor is:`, [[`只看資產`, `Asset-only`], [`相對負債`, `Liability-relative`], [`目標為本`, `Goals-based`]], 1, `有法定負債。`, `It has legal liabilities.`],
    [`Devi 醫生的金融資產中，股票應佔：`, `Equities should be what share of Dr Devi's financial assets?`, [[`100%`, `100%`], [`25%`, `25%`], [`75%`, `75%`]], 0, `總財富 320 萬 × 25% = 80 萬。`, `25% of $3.2 million is $800,000.`],
    [`Bright 主席的說法：`, `The Bright chair's description is:`, [[`正確，因為有四類資產`, `Right, as there are four classes`], [`正確，因為比重相同`, `Right, as weights are equal`], [`有誤，四類都偏重增長因子`, `Wrong: all four load on growth`]], 2, `以因子看並不分散。`, `By factor it isn't diversified.`],
    [`Bright 最合適用哪項作為起點？`, `The best baseline for Bright is:`, [[`全球市場組合`, `The global market portfolio`], [`同業平均配置`, `The average of its peers`], [`過去十年最佳資產`, `The best asset of the past decade`]], 0, `不帶看法並充分分散。`, `It is view-free and fully diversified.`]
  ]
});
IF.addCase('l3aa4', {
  title: [`Meridian 的配置模型`, `Meridian's allocation model`],
  v: [
    ['p', `Meridian 顧問為 λ = 6 的客戶比較三個組合：`, `Meridian Advisers compares three mixes for a client with λ = 6:`],
    ['tbl', { head: [[`組合`, `Mix`], [`預期回報`, `Expected return`], [`標準差`, `Standard deviation`]], rows: [['A', '5.0%', '6%'], ['B', '6.5%', '9%'], ['C', '8.0%', '14%']] }],
    ['p', `MVO 的結果只持有三類資產，而且預期回報輕微改變，比重便大幅變動。同一客戶有一個目標：12 年後取得 60 萬元，成功機率 90%；在此條件下，子組合 X 的最低年回報是 3.5%，Y 是 2.9%，Z 是 1.0%。`, `The MVO output holds only three asset classes and shifts wildly with small changes in expected return. The client also has a goal of $600,000 in 12 years with 90% probability; at that level module X has a minimum annual return of 3.5%, Y 2.9% and Z 1.0%.`],
    ['p', `客戶另持有波幅很高的新興市場股票，與組合其餘部分相關性低，交易成本低。`, `The client also holds highly volatile emerging market equities with low correlation to the rest of the portfolio and low trading costs.`]
  ],
  qs: [
    [`效用最高的組合是：`, `The mix with the highest utility is:`, [[`A`, `A`], [`B`, `B`], [`C`, `C`]], 1, `A 3.92，B 4.07，C 2.12。`, `A 3.92, B 4.07, C 2.12.`],
    [`最能處理 MVO 問題的做法是：`, `The best response to the MVO problem is to:`, [[`改用更長期的歷史平均回報作輸入`, `Use longer historical average returns`], [`提高客戶的風險厭惡程度 λ`, `Raise the client's λ`], [`用 Black–Litterman 模型`, `Use the Black–Litterman model`]], 2, `由均衡回報出發，結果較穩定、分散。`, `Starting from equilibrium returns gives steadier, more diversified results.`],
    [`為目標撥出的資金最接近：`, `Capital to set aside for the goal is closest to:`, [[`39.7 萬元`, `$397,000`], [`42.6 萬元`, `$426,000`], [`53.2 萬元`, `$532,000`]], 0, `選 X：60 ÷ 1.035<sup>12</sup> = 39.7。`, `Choose X: $600,000 ÷ 1.035<sup>12</sup> = $397,000.`],
    [`新興市場股票的再平衡範圍應：`, `The rebalancing range for emerging market equities should be:`, [[`較闊`, `Wider`], [`較窄`, `Narrower`], [`與波幅無關`, `Unrelated to volatility`]], 1, `波幅高、相關性低、成本低，都支持較窄範圍。`, `High volatility, low correlation and low costs all favour a narrow range.`]
  ]
});
IF.addCase('l3aa5', {
  title: [`Reyes 先生的兩個戶口`, `Mr Reyes's two accounts`],
  v: [
    ['p', `Reyes 先生有兩個戶口：應課稅戶口有股票 90 萬元（沒有未實現增值）；稅務遞延戶口有債券 120 萬元，提取時稅率 25%。他把整體視為 43% 股票、57% 債券。`, `Mr Reyes has two accounts: $900,000 of equities in a taxable account with no unrealised gains, and $1.2 million of bonds in a tax-deferred account taxed at 25% on withdrawal. He sees his mix as 43% equities and 57% bonds.`],
    ['p', `他考慮加入一個高換手的量化策略。免稅投資者對他的股票目標適用 ±6% 範圍，他的稅率是 25%。股市急升後，他想把股票目標提高 20 個百分點，「因為股票現在穩賺」；他的目標和年期沒有改變。`, `He is considering a high-turnover quantitative strategy. A ±6% range would suit a tax-exempt investor with his equity target; his tax rate is 25%. After a sharp rally he wants to raise his equity target by 20 percentage points "because shares can't lose now"; his goals and horizon are unchanged.`]
  ],
  qs: [
    [`以稅後價值計，他的股票比重最接近：`, `On after-tax values his equity weight is closest to:`, [[`43%`, `43%`], [`57%`, `57%`], [`50%`, `50%`]], 2, `債券稅後 90 萬。`, `The bonds are worth $900,000 after tax.`],
    [`高換手策略最好放在：`, `The high-turnover strategy is best held in:`, [[`應課稅戶口`, `The taxable account`], [`稅務遞延戶口`, `The tax-deferred account`], [`兩個戶口平均分配`, `Both accounts equally`]], 1, `避免每年就短期收益付稅。`, `It avoids yearly tax on short-term gains.`],
    [`他的等值再平衡範圍最接近：`, `His equivalent rebalancing range is closest to:`, [[`±8.0%`, `±8.0%`], [`±4.5%`, `±4.5%`], [`±6.0%`, `±6.0%`]], 0, `6 ÷ 0.75。`, `6 ÷ 0.75.`],
    [`提高股票目標的要求，最可能反映：`, `The wish to raise the equity target most likely reflects:`, [[`框架效應，應接受`, `Framing, and should be accepted`], [`損失厭惡，應接受`, `Loss aversion, and should be accepted`], [`代表性偏差，不應接受`, `Representativeness, and shouldn't be`]], 2, `目標和限制沒有改變，只是追逐近期升勢。`, `Goals and constraints haven't changed; he is chasing a recent rise.`]
  ]
});
