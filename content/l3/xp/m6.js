/* CFA Level III · Portfolio Management Pathway · LM6 — Fixed-Income Active Management: Credit Strategies (original content) */
IF.addModule({
  id: 'l3xp6',
  intro: [
    `買信用債，是以承擔違約、降級、息差和流動性風險，換取額外孳息。本單元說明怎樣量度息差、選債、使用 CDS，並管理流動性和尾部風險。`,
    `Credit investors take default, downgrade, spread and liquidity risk for extra yield. This module covers spread measures, choosing bonds, using CDS, and managing liquidity and tail risk.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`信用風險和息差量度`, `Credit risk and spread measures`],
      blocks: [
        ['p', `<b>投資級</b>重點是利率風險、息差變化和降級；<b>高收益</b>重點是違約概率和損失率，流動性較低，與股票關係較密切。浮息債利率存續期接近零，但仍有息差存續期。`, `<b>Investment grade</b> is about rates, spread changes and downgrades; <b>high yield</b> about default and loss severity, with less liquidity and closer ties to equities. Floating-rate notes have almost no rate duration but still have spread duration.`],
        ['tbl', { head: [[`息差`, `Spread`], [`相對於`, `Over`], [`限制`, `Limits`]], rows: [
          [[`孳息率差`, `Yield spread`], [`相近年期國債`, `A nearby government bond`], [`年期不匹配，忽略曲線斜率`, `Maturity mismatch; ignores slope`]],
          [[`G 息差`, `G-spread`], [`內插國債孳息`, `Interpolated government yield`], [`忽略期限結構和期權`, `Ignores term structure and options`]],
          [[`I 息差`, `I-spread`], [`掉期利率`, `Swap rate`], [`同上`, `As above`]],
          [[`Z 息差`, `Z-spread`], [`整條即期曲線`, `The whole spot curve`], [`忽略內含期權`, `Ignores embedded options`]],
          [[`<b>OAS</b>`, `<b>OAS</b>`], [`扣除期權價值後的即期曲線`, `Spot curve after removing option value`], [`依賴模型和波幅假設；最適合比較不同債券和組合`, `Depends on model and volatility; best for comparing bonds and portfolios`]]] }],
        ['f', [`存續期乘息差（DTS）= 息差存續期 × 息差`, `Duration times spread (DTS) = spread duration × spread`], `息差變動往往與息差水平成比例`, `Spread changes tend to be proportional to the level`],
        ['f', [`E[超額息差] ≈ 息差<sub>0</sub> × t − 息差存續期 × Δ息差 − POD × LGD × t`, `E[excess spread] ≈ spread<sub>0</sub> × t − spread duration × Δspread − POD × LGD × t`], ``],
        ['ex', `例子：持有半年`, `Example: a six-month holding`, `債券息差 2%、息差存續期 5，預期息差擴闊 0.3%，年違約概率 1%，損失率 60%。超額 = 1.0 − 1.5 − 0.3 = −0.8%：即使息差吸引，仍不值得。息差擴闊少於 0.14% 才有利。`, `A bond has a 2% spread and spread duration of 5. You expect 0.3% widening, a 1% default probability a year and 60% loss. Excess = 1.0 − 1.5 − 0.3 = −0.8%: not worth it despite the spread. It pays only if widening stays below 0.14%.`],
        ['w', 'xspread', {}],
        ['key', `比較內含期權的債券，用 OAS。先扣預期損失，再談息差。`, `Use OAS to compare bonds with options. Deduct expected loss before praising the spread.`]
      ]
    },
    {
      id: 'l2',
      title: [`選債、由上而下和流動性`, `Bottom-up, top-down and liquidity`],
      blocks: [
        ['p', `<b>由下而上</b>：訂範圍 → 按行業、質素和年期比較 → 分析發行人（財務比率、統計評分、結構模型和簡約模型）→ 比較息差與預期損失 → 選擇具體債券：新發行與舊債、優先次序、票息、贖回權。<b>由上而下</b>：按宏觀環境決定質素、行業和地區偏重；以評級或<b>平均 OAS、DTS</b> 量度組合質素。評級按簡單平均會低估風險，因為違約率隨評級下降而<b>非線性</b>上升。`, `<b>Bottom-up</b>: define the universe, group by sector, quality and maturity, analyse issuers (ratios, statistical scores, structural and reduced-form models), compare spread with expected loss, then choose the bond: new or seasoned, seniority, coupon, call features. <b>Top-down</b>: tilt quality, sector and region to the macro view, judging quality by rating or by <b>average OAS and DTS</b>. Simple averages of ratings understate risk because default rates rise <b>non-linearly</b> as ratings fall.`],
        ['p', `<b>因子和 ESG</b>：價值、動量、低風險因子亦適用於信用；ESG 可作排除、評分或配合綠色債券。`, `<b>Factors and ESG</b>: value, momentum and low risk apply in credit too; ESG enters by exclusion, scoring or green bonds.`],
        ['h3', `流動性風險`, `Liquidity risk`],
        ['p', `公司債主要由交易商在場外報價，很多債券多日沒有成交。量度：成交量、買賣差價、發行額、價格衝擊。管理：持有現金和國債；分配部分於流動債券；以 <b>CDS 指數</b>和<b>債券 ETF</b> 調整敞口。但 ETF 易於買賣，不代表相關債券亦然。`, `Corporate bonds trade over the counter through dealers, and many don't trade for days. Gauge liquidity by volume, spread, issue size and price impact. Manage it with cash and governments, a liquid sleeve, and <b>CDS indexes</b> and <b>bond ETFs</b> for adjusting exposure. An ETF's liquidity doesn't make its bonds liquid.`],
        ['h3', `尾部風險`, `Tail risk`],
        ['p', `<b>VaR</b> 簡單但不說明超出部分的損失；補充：<b>CVaR</b>、增量 VaR、相對 VaR、<b>壓力和情景測試</b>（歷史或假設）。管理：限制集中度、分散、買入 CDS 或信用期權，以及設流動性儲備。相關性在危機時上升，分散效果會下降。`, `<b>VaR</b> is simple but silent on how bad the tail is. Add <b>CVaR</b>, incremental and relative VaR, and <b>stress and scenario tests</b>. Manage it with concentration limits, diversification, CDS or credit options, and liquidity reserves. Correlations rise in crises and diversification weakens.`],
        ['key', `用 DTS 而非平均評級去看信用風險。ETF 流動，不代表債券流動。`, `Judge credit risk by DTS rather than average rating. A liquid ETF doesn't mean liquid bonds.`]
      ]
    },
    {
      id: 'l3',
      title: [`CDS、曲線定位、國際和結構化工具`, `CDS, curve positions, global credit and structured products`],
      blocks: [
        ['f', [`CDS 價格 ≈ 1 +（固定票息 − CDS 息差）× 息差存續期`, `CDS price ≈ 1 + (fixed coupon − CDS spread) × spread duration`], `買保障 = 做淡信用；沽保障 = 做好信用`, `Buying protection is short credit; selling it is long credit`],
        ['ex', `例子：CDS 指數`, `Example: a CDS index`, `投資級指數固定票息 1%，息差 1.50%，存續期 4.5。價格 = 1 +（−0.5% × 4.5）= 97.75%。沽保障者收取 2.25% 前期金。如息差收窄至 1.20%，價格 99.10%，沽保障者得益約 1.35%。`, `An investment-grade index has a 1% coupon, a 1.50% spread and duration of 4.5. Price = 1 + (−0.5% × 4.5) = 97.75%, so the protection seller receives 2.25% up front. If the spread narrows to 1.20%, the price is 99.10% and the seller gains about 1.35%.`],
        ['tbl', { head: [[`看法`, `View`], [`部署`, `Position`]], rows: [
          [[`經濟好轉，低質素息差收窄較多`, `Improving economy, low-quality spreads narrow more`], [`買低評級、沽高評級；沽高收益 CDX 保障、買投資級保障`, `Overweight low ratings; sell HY protection, buy IG protection`]],
          [[`經濟轉差`, `Weakening economy`], [`買高質、短年期；買入 CDS 保障或支付方期權`, `High quality, short maturities; buy protection or payer options on CDS`]],
          [[`信用曲線變陡`, `Credit curve steepens`], [`沽短期保障、買長期保障（存續期中性）`, `Sell short-dated, buy long-dated protection, duration neutral`]],
          [[`信用曲線變平或倒掛`, `Credit curve flattens or inverts`], [`買短期保障、沽長期保障`, `Buy short-dated, sell long-dated protection`]],
          [[`發行人甲較乙佳`, `Issuer A better than B`], [`長短倉 CDS：沽甲保障、買乙保障`, `Long/short CDS: sell protection on A, buy on B`]]] }],
        ['p', `<b>國際信用</b>：會計、破產法、銀行地位和流動性各異；新興市場多為國家或國營企業、商品依賴，受外匯和主權評級上限影響。`, `<b>International credit</b>: accounting, bankruptcy law, the role of banks and liquidity differ. Emerging market issuers are often states or state firms, dependent on commodities and capped by currency and sovereign ratings.`],
        ['p', `<b>結構化工具</b>：CLO（浮息、可選級別；預期相關性下降時，優先級得益）、MBS（預付和波幅風險）、ABS（消費信貸，分散企業風險）、<b>擔保債券</b>（雙重追索，息差較低）。`, `<b>Structured products</b>: CLOs (floating, with a choice of tranche; senior tranches gain if correlation falls), MBS (prepayment and volatility risk), ABS (consumer credit, diversifying corporate risk) and <b>covered bonds</b> (dual recourse, lower spread).`],
        ['w', 'essay', { s: [`信用經理 Jonas 預期未來一年經濟好轉。候選：BBB 債券指數，OAS 1.4%，息差存續期 7，預期收窄 0.15%，年違約概率 0.2%、損失率 60%；B 級指數，OAS 4.0%，息差存續期 3.5，預期收窄 0.60%，年違約概率 3.5%、損失率 65%。投資級 CDX 固定票息 1%；高收益 CDX 固定票息 5%。`, `Credit manager Jonas expects the economy to improve over the next year. Candidates: a BBB index with OAS of 1.4%, spread duration 7, expected narrowing of 0.15%, a 0.2% default probability and 60% loss; and a B index with OAS of 4.0%, spread duration 3.5, expected narrowing of 0.60%, a 3.5% default probability and 65% loss. The IG CDX has a 1% coupon and the HY CDX 5%.`], qs: [
          { q: [`計算兩者一年的預期超額息差回報，並選擇。`, `Calculate the one-year expected excess spread return on each and choose.`], a: [[`BBB：1.4 + 7 × 0.15 − 0.12 = 2.33%。`, `BBB: 1.4 + 7 × 0.15 − 0.12 = 2.33%.`, 2], [`B：4.0 + 3.5 × 0.60 − 2.275 = 3.83%。`, `B: 4.0 + 3.5 × 0.60 − 2.275 = 3.83%.`, 2], [`選 B 級，與經濟好轉的看法一致。`, `Choose B, consistent with an improving economy.`, 1]] },
          { q: [`怎樣以 CDS 指數、少量資金表達「低質素跑贏高質素」？`, `How could he use CDS indexes to express "low quality beats high quality" with little cash?`], a: [[`沽出高收益 CDX 保障，同時買入投資級 CDX 保障，並按存續期調整名義額。`, `Sell protection on the HY index and buy it on the IG index, with notionals adjusted for duration.`, 2]] }] }],
        ['key', `沽保障等於買入信用。經濟好轉時偏重低質素，轉差時偏重高質素。`, `Selling protection means buying credit. Favour low quality in upturns, high quality in downturns.`]
      ]
    }
  ],
  quiz: [
    [`比較可贖回債與不可贖回債的信用息差，最適合用：`, `To compare credit spreads of callable and non-callable bonds, use:`, [[`G 息差`, `The G-spread`], [`Z 息差`, `The Z-spread`], [`OAS`, `The OAS`]], 2, `扣除期權價值。`, `It removes option value.`],
    [`息差 3%，年違約概率 2%，損失率 50%，持有一年而息差不變。預期超額息差是？`, `Spread is 3%, default probability 2%, loss 50%, held a year with no spread change. Expected excess spread is:`, [[`2%`, `2%`], [`1%`, `1%`], [`3%`, `3%`]], 0, `3 − 1。`, `3 − 1.`],
    [`CDS 固定票息 5%，息差 4%，息差存續期 4。價格約？`, `A CDS has a 5% coupon, a 4% spread and spread duration of 4. The price is about:`, [[`96%`, `96%`], [`104%`, `104%`], [`101%`, `101%`]], 1, `1 + 1% × 4。`, `1 + 1% × 4.`],
    [`預期信用狀況轉差，最合適的做法是：`, `Expecting credit to weaken, the best move is to:`, [[`買入 CDS 保障`, `Buy CDS protection`], [`沽出 CDS 保障`, `Sell CDS protection`], [`增持低評級債`, `Add low-rated bonds`]], 0, `做淡信用。`, `This is short credit.`],
    [`甲債 OAS 2%、息差存續期 6；乙債 OAS 5%、息差存續期 3。哪個 DTS 較高？`, `Bond A has OAS 2% and spread duration 6; B has 5% and 3. Which has higher DTS?`, [[`甲`, `A`], [`乙`, `B`], [`兩者相同`, `They are equal`]], 1, `12 對 15。`, `12 against 15.`],
    [`擔保債券的特點是：`, `Covered bonds feature:`, [[`沒有抵押品`, `No collateral`], [`只可向資產池追索`, `Recourse to the pool only`], [`對發行人和資產池雙重追索`, `Recourse to issuer and pool`]], 2, `因此息差較低。`, `So their spread is lower.`]
  ],
  terms: [
    [`期權調整息差`, `Option-adjusted spread (OAS)`, `扣除內含期權價值後的息差。`, `Spread after removing embedded option value.`],
    [`存續期乘息差`, `Duration times spread (DTS)`, `反映按比例息差變動的風險量度。`, `A risk measure for proportional spread changes.`],
    [`超額息差`, `Excess spread`, `信用債相對國債的回報，扣除息差變動和損失。`, `Credit return over governments after spread change and loss.`],
    [`條件風險值`, `Conditional VaR (CVaR)`, `超出 VaR 時的平均損失。`, `The average loss beyond VaR.`],
    [`擔保債券`, `Covered bond`, `對發行人和資產池均有追索權的債券。`, `A bond with recourse to both issuer and asset pool.`]
  ]
});
