/* CFA Level II · Portfolio Construction · LM5 — Measuring and Managing Market Risk (original content) */
IF.addModule({
  id: 'l2pc5',
  intro: [
    `組合明日可能輸多少？風險值（VaR）用一個數字回答，但亦會隱藏不少。本單元比較三種估計 VaR 的方法，說明它的延伸和盲點，再用敏感度和情景分析補足，最後看各類機構怎樣用限額管理風險。`,
    `How much might a portfolio lose tomorrow? Value at risk (VaR) answers with one number but hides a lot. This module compares three ways to estimate it, covers its extensions and blind spots, fills the gaps with sensitivity and scenario analysis, and shows how institutions manage risk with limits.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`VaR 的意義和三種估計方法`, `VaR and three ways to estimate it`],
      blocks: [
        ['p', `VaR 有三個元素：<b>金額或百分比</b>、<b>機率</b>和<b>期限</b>。「一日 5% VaR 是 200 萬元」有兩種等價說法：每 20 個交易日約有一日，虧損<b>至少</b> 200 萬元；或有 95% 信心，一日虧損不會超過 200 萬元。它不是最大虧損。`, `VaR has three parts: an <b>amount or percentage</b>, a <b>probability</b> and a <b>time horizon</b>. "The one-day 5% VaR is $2 million" can be read two ways: on about one trading day in 20 the loss will be <b>at least</b> $2 million; or, with 95% confidence, a day's loss won't exceed $2 million. It isn't the maximum loss.`],
        ['tbl', { head: [[`方法`, `Method`], [`做法`, `How`], [`優點`, `Pros`], [`缺點`, `Cons`]], rows: [
          [[`參數法（變異數—共變異數）`, `Parametric (variance–covariance)`], [`假設常態分佈，用平均值、標準差和相關系數`, `Assume normality; use means, standard deviations and correlations`], [`簡單、快`, `Simple, fast`], [`低估肥尾；不適合含期權組合`, `Understates fat tails; poor with options`]],
          [[`歷史模擬法`, `Historical simulation`], [`以過往因子變化重估現有組合`, `Reprice today's portfolio with past factor changes`], [`不假設分佈；可處理期權`, `No assumed distribution; handles options`], [`依賴歷史會重演`, `Relies on history repeating`]],
          [[`蒙地卡羅法`, `Monte Carlo`], [`由設定分佈隨機產生大量結果`, `Draw many outcomes from a chosen distribution`], [`最有彈性`, `Most flexible`], [`複雜、費時；結果視乎假設`, `Complex, slow; only as good as its assumptions`]]] }],
        ['f', [`參數法 VaR = −[E(R) − z × σ] × 組合價值`, `Parametric VaR = −[E(R) − z × σ] × portfolio value`], `5% 用 z = 1.65；1% 用 2.33；日數據：平均值 ÷ 250，標準差 ÷ √250`, `z = 1.65 for 5%, 2.33 for 1%; for daily figures divide the mean by 250 and the standard deviation by √250`],
        ['ex', `例子：股債組合`, `Example: a stock and bond portfolio`, `1 億元組合，60% 股票（預期 9%，波幅 18%）、40% 債券（4%，6%），相關系數 0.2。組合預期 7.0%，波幅 11.5%。每日：平均 0.028%，標準差 0.729%。一日 5% VaR = 1.65 × 0.729% − 0.028% = 1.17%，即約 117 萬元。`, `A $100 million portfolio is 60% equities (expected 9%, volatility 18%) and 40% bonds (4%, 6%) with correlation 0.2. It expects 7.0% with volatility 11.5%. Daily, the mean is 0.028% and standard deviation 0.729%. The one-day 5% VaR is 1.65 × 0.729% − 0.028% = 1.17%, about $1.17 million.`],
        ['w', 'varp', {}],
        ['ex', `例子：歷史模擬法`, `Example: historical simulation`, `用過去 500 個交易日的變化重估現有組合，由最差至最好排列。5% VaR 是第 25 差的結果：−1.42%。它高於參數法的 1.17%，因為真實回報有肥尾。`, `Reprice today's portfolio with the last 500 days of changes and rank from worst to best. The 5% VaR is the 25th worst result, −1.42%. It exceeds the parametric 1.17% because real returns have fat tails.`],
        ['key', `VaR 是「至少會輸多少」的門檻。含期權或肥尾時，用歷史模擬或蒙地卡羅。`, `VaR is a threshold for "at least this much". With options or fat tails, use historical simulation or Monte Carlo.`]
      ]
    },
    {
      id: 'l2',
      title: [`VaR 的限制、延伸和其他量度`, `Limits, extensions and other measures`],
      blocks: [
        ['ul', [`<b>優點</b>：概念簡單、易於溝通、可跨資產和部門比較、可用於業績評估和資本配置，亦可以回溯測試。`, `<b>限制</b>：結果視乎主觀選擇；低估極端事件；忽略流動性；危機時相關性上升；對趨勢和波幅轉變反應慢；容易造成虛假安全感；過分簡化；不計右尾。`], [`<b>Strengths</b>: simple, easy to communicate, comparable across assets and units, usable in performance evaluation and capital allocation, and it can be backtested.`, `<b>Limits</b>: depends on subjective choices; understates extremes; ignores liquidity; correlations rise in crises; slow to react to changes in volatility; can create false security; oversimplifies; ignores the right tail.`]],
        ['tbl', { head: [[`延伸`, `Extension`], [`回答甚麼問題`, `The question it answers`]], rows: [
          [[`條件 VaR（CVaR，預期虧損）`, `Conditional VaR (CVaR, expected shortfall)`], [`超過 VaR 時，平均輸多少？`, `When losses exceed VaR, how much on average?`]],
          [[`增量 VaR（IVaR）`, `Incremental VaR (IVaR)`], [`加入或改變一個倉位，VaR 改變多少？`, `How does VaR change if a position is added or resized?`]],
          [[`邊際 VaR（MVaR）`, `Marginal VaR (MVaR)`], [`倉位微小改變的影響（斜率）？`, `The effect of a tiny change in a position (a slope)?`]],
          [[`成分 VaR`, `Component VaR`], [`每個倉位佔總 VaR 多少？相加等於總數`, `How much of total VaR comes from each position? They add up to the total`]],
          [[`相對 VaR（事前追蹤誤差）`, `Relative VaR (ex ante tracking error)`], [`相對基準可能落後多少？`, `How far might we fall behind the benchmark?`]]] }],
        ['h3', `敏感度量度`, `Sensitivity measures`],
        ['f', [`債券：ΔP ÷ P ≈ −D × Δy + ½ × C × (Δy)<sup>2</sup>`, `Bonds: ΔP ÷ P ≈ −D × Δy + ½ × C × (Δy)<sup>2</sup>`], `期權：Δ價值 ≈ delta × ΔS + ½ × gamma × (ΔS)<sup>2</sup> + vega × Δσ`, `Options: Δvalue ≈ delta × ΔS + ½ × gamma × (ΔS)<sup>2</sup> + vega × Δσ`],
        ['ex', `例子：利率急升`, `Example: a jump in rates`, `債券組合存續期 7，凸性 70。利率上升 1.5%：−7 × 1.5% + ½ × 70 × 0.015² = −10.5% + 0.79% = −9.7%。`, `A bond portfolio has duration 7 and convexity 70. If rates jump 1.5%: −7 × 1.5% + ½ × 70 × 0.015² = −10.5% + 0.79% = −9.7%.`],
        ['h3', `情景分析`, `Scenario analysis`],
        ['p', `<b>歷史情景</b>重演過往危機，例如 2008 年或 2020 年 3 月；<b>假設情景</b>設計未發生過的組合衝擊；<b>反向壓力測試</b>先問「甚麼會令我們倒閉」，再倒推所需情景。壓力測試通常用於找出最大弱點，毋須給出機率。`, `<b>Historical scenarios</b> replay past crises such as 2008 or March 2020; <b>hypothetical scenarios</b> design shocks that haven't happened; <b>reverse stress tests</b> ask what would sink us and work back to the scenario. Stress tests look for the biggest weakness and need no probability.`],
        ['p', `VaR 有機率但不說明原因；敏感度說明原因但沒有機率；情景顯示極端損失但依賴設計者的想像力。三者互相補足。`, `VaR gives a probability but no cause; sensitivities show the cause but no probability; scenarios reveal extreme loss but depend on imagination. Use all three.`],
        ['key', `CVaR 看尾部平均虧損；成分 VaR 可以相加。VaR、敏感度和情景分析要一起使用。`, `CVaR looks at the average tail loss; component VaRs add up. Use VaR, sensitivities and scenarios together.`]
      ]
    },
    {
      id: 'l3',
      title: [`限額、資本配置和不同機構`, `Limits, capital allocation and institutions`],
      blocks: [
        ['tbl', { head: [[`工具`, `Tool`], [`做法`, `How it works`], [`留意`, `Watch for`]], rows: [
          [[`風險預算`, `Risk budgeting`], [`先定整體風險承受力，再分配給各策略`, `Set total risk appetite, then divide it among strategies`], [`各部分相加大於整體，因為有分散作用`, `Parts sum to more than the whole because of diversification`]],
          [[`倉位限額`, `Position limits`], [`限制單一發行人、國家、工具的金額`, `Cap amounts by issuer, country or instrument`], [`忽略槓桿和波幅差異`, `Ignores leverage and volatility`]],
          [[`情景限額`, `Scenario limits`], [`限制指定壓力情景下的虧損`, `Cap losses under set stress scenarios`], [`只防範已設計的情景`, `Guards only against chosen scenarios`]],
          [[`止蝕限額`, `Stop-loss limits`], [`虧損達到上限便減倉或對沖`, `Cut or hedge when losses hit a limit`], [`可能在低位被迫沽出；不能防止跳空`, `May force sales at the bottom; no help against gaps`]]] }],
        ['p', `<b>資本配置</b>：公司把經濟資本分給回報與風險比例最佳的業務。只看利潤，會鼓勵承擔過多風險；以 VaR 或 CVaR 作為每個業務所用的風險資本，便可以比較風險調整後回報。`, `<b>Capital allocation</b>: a firm gives economic capital to the units with the best return for risk. Looking at profit alone rewards risk taking; charging each unit for VaR or CVaR makes risk-adjusted returns comparable.`],
        ['ex', `例子：兩個交易檯`, `Example: two trading desks`, `甲檯年利潤 3,000 萬，風險資本 2 億；乙檯年利潤 2,000 萬，風險資本 1 億。甲賺得較多，但回報只有 15%，乙是 20%。如果兩者可以按比例擴大，新增資本應先給乙。`, `Desk A earns $30 million a year on $200 million of risk capital; desk B $20 million on $100 million. A earns more, but at 15% against B's 20%. If both can scale, new capital should go to B first.`],
        ['tbl', { head: [[`機構`, `Institution`], [`關注`, `Concerns`], [`常用量度`, `Common measures`]], rows: [
          [[`銀行`, `Banks`], [`流動性、資產負債錯配、槓桿、資本要求`, `Liquidity, asset–liability gaps, leverage, capital rules`], [`VaR、CVaR、壓力測試、流動性缺口、槓桿比率`, `VaR, CVaR, stress tests, liquidity gaps, leverage ratios`]],
          [[`傳統資產管理公司`, `Traditional managers`], [`相對基準的表現、贖回`, `Performance against benchmark, redemptions`], [`追蹤誤差、貝他、行業偏離、流動性`, `Tracking error, beta, sector tilts, liquidity`]],
          [[`對沖基金`, `Hedge funds`], [`絕對回報、槓桿、尾部`, `Absolute return, leverage, tails`], [`總額和淨額敞口、VaR、情景、最大回撤`, `Gross and net exposure, VaR, scenarios, maximum drawdown`]],
          [[`退休基金`, `Pension funds`], [`資產能否支付長期承諾`, `Whether assets meet long-term promises`], [`盈餘風險（surplus at risk）、利率和曲線風險、負債對沖`, `Surplus at risk, rate and curve risk, liability hedging`]],
          [[`保險公司`, `Insurers`], [`產險：短期投資和承保風險；壽險：利率、長年期保證`, `P&amp;C: short-term investment and underwriting risk; life: rates and long guarantees`], [`經濟資本、VaR、情景、資產負債匹配`, `Economic capital, VaR, scenarios, asset–liability matching`]]] }],
        ['p', `有槓桿的機構重視短期、絕對的虧損量度，因為一次大虧就可能致命；沒有槓桿的資產管理公司則較重視相對基準的量度。`, `Leveraged institutions care about short-term absolute losses, since one big loss may be fatal; unleveraged managers look more at risk against the benchmark.`],
        ['key', `銀行看流動性和壓力測試，資產管理公司看追蹤誤差，退休基金看盈餘風險。限額要配合業務性質。`, `Banks watch liquidity and stress tests, asset managers tracking error, pension funds surplus at risk. Limits should fit the business.`]
      ]
    }
  ],
  quiz: [
    [`一日 1% VaR 是 500 萬元。最準確的解讀是？`, `The one-day 1% VaR is $5 million. The best reading is:`, [[`約 100 日有一日，虧損至少 500 萬`, `About one day in 100 loses $5 million or more`], [`最大的一日虧損不超過 500 萬`, `The largest one-day loss is $5 million`], [`平均每日的虧損約是 500 萬`, `The average daily loss is $5 million`]], 0, `VaR 是最少虧損的門檻，不是上限。`, `VaR is a minimum loss in the tail, not a ceiling.`],
    [`每日平均回報 0.04%，標準差 1.0%，組合 5,000 萬元。5% VaR 約？`, `Mean daily return is 0.04%, standard deviation 1.0% and the portfolio $50 million. The 5% VaR is about:`, [[`84.5 萬`, `$845,000`], [`80.5 萬`, `$805,000`], [`114.5 萬`, `$1,145,000`]], 1, `(1.65% − 0.04%) × 5,000 萬 = 80.5 萬。`, `(1.65% − 0.04%) × $50 million = $805,000.`],
    [`組合包含大量短倉期權。最不適合用哪種 VaR 方法？`, `A portfolio is short many options. Which VaR method fits worst?`, [[`蒙地卡羅模擬`, `Monte Carlo simulation`], [`歷史模擬`, `Historical simulation`], [`參數法`, `Parametric`]], 2, `期權回報並非常態分佈。`, `Option returns aren't normal.`],
    [`超過 VaR 門檻時的平均虧損稱為：`, `The average loss when VaR is exceeded is:`, [[`條件 VaR`, `Conditional VaR`], [`邊際 VaR`, `Marginal VaR`], [`相對 VaR`, `Relative VaR`]], 0, `亦稱預期虧損。`, `Also called expected shortfall.`],
    [`存續期 5，凸性 40，利率下跌 1%。債券價格變化約？`, `Duration is 5, convexity 40 and rates fall 1%. The bond price changes by about:`, [[`+4.8%`, `+4.8%`], [`+5.2%`, `+5.2%`], [`+5.0%`, `+5.0%`]], 1, `5.0% + ½ × 40 × 0.0001 = 5.2%。`, `5.0% + ½ × 40 × 0.0001 = 5.2%.`],
    [`界定福利退休基金最關心的風險量度是？`, `Which risk measure matters most to a defined benefit pension fund?`, [[`追蹤誤差`, `Tracking error`], [`總額敞口`, `Gross exposure`], [`盈餘風險`, `Surplus at risk`]], 2, `資產相對負債的下跌風險。`, `It measures the risk of assets falling relative to liabilities.`],
    [`先假設公司倒閉，再找出會導致倒閉的情況。這是：`, `Start with the firm failing, then find what would cause it. This is a:`, [[`反向壓力測試`, `Reverse stress test`], [`歷史情景`, `Historical scenario`], [`回溯測試`, `Backtest`]], 0, `由結果倒推情景。`, `It works back from outcome to scenario.`],
    [`止蝕限額的主要缺點是？`, `What is the main drawback of a stop-loss limit?`, [[`不能限制虧損`, `It never limits any losses`], [`可能在市場低位被迫減倉`, `It may force selling at the low`], [`只適用於債券`, `It applies only to bonds`]], 1, `其後反彈便無法受惠。`, `The portfolio then misses any rebound.`]
  ],
  terms: [
    [`風險值`, `Value at risk (VaR)`, `指定機率和期限下的最低預期虧損。`, `The minimum loss expected at a given probability over a given horizon.`],
    [`條件風險值`, `Conditional VaR (CVaR)`, `虧損超過 VaR 時的平均虧損。`, `The average loss given that VaR is exceeded.`],
    [`增量 VaR`, `Incremental VaR (IVaR)`, `改變倉位後 VaR 的變化。`, `The change in VaR from changing a position.`],
    [`反向壓力測試`, `Reverse stress testing`, `由不可接受的結果倒推情景的測試。`, `Working back from an unacceptable outcome to its scenario.`],
    [`風險預算`, `Risk budgeting`, `把整體風險承受力分配給各部分。`, `Dividing total risk appetite among parts of a portfolio.`],
    [`盈餘風險`, `Surplus at risk`, `退休基金資產減負債的 VaR。`, `VaR applied to a pension fund's assets less liabilities.`]
  ]
});
