/* CFA Level III · Asset Allocation · LM4 — Principles of Asset Allocation (original content) */
IF.addModule({
  id: 'l3aa4',
  intro: [
    `本單元是資產配置的核心工具箱：均值—變異數最佳化及其改良、風險預算、因子配置、相對負債和目標為本方法，還有常用的簡單規則和再平衡範圍怎樣設定。`,
    `This is the core toolkit: mean–variance optimisation and its fixes, risk budgeting, factor allocation, liability-relative and goals-based methods, plus common rules of thumb and how to set rebalancing ranges.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`均值—變異數最佳化和改良`, `Mean–variance optimisation and its fixes`],
      blocks: [
        ['f', `U = E(R) − 0.005 × λ × σ²`, `U = E(R) − 0.005 × λ × σ²`],
        ['p', `λ 是風險厭惡程度，回報和標準差以百分比計。投資者選擇效用最高的組合。`, `λ is risk aversion; return and standard deviation are in percent. The investor picks the mix with the highest utility.`],
        ['ex', `例子：選組合`, `Example: choosing a mix`, `λ = 4。甲：回報 7%，波幅 12%，效用 = 7 − 0.02 × 144 = 4.12%。乙：回報 5.5%，波幅 7%，效用 = 5.5 − 0.02 × 49 = 4.52%。選乙。如果 λ = 1.5，甲 5.92%、乙 5.13%，改選甲。`, `With λ = 4, mix A (7%, 12%) has utility 7 − 0.02 × 144 = 4.12% and mix B (5.5%, 7%) has 5.5 − 0.02 × 49 = 4.52%, so choose B. With λ = 1.5, A scores 5.92% and B 5.13%, so choose A.`],
        ['w', 'mvu', {}],
        ['tbl', { head: [[`MVO 的缺點`, `Weakness of MVO`], [`對策`, `Remedy`]], rows: [
          [[`對輸入（特別是預期回報）極敏感`, `Very sensitive to inputs, expected returns above all`], [`<b>反向最佳化</b>：由市場比重倒推均衡回報；<b>Black–Litterman</b>：再加入有信心程度的看法`, `<b>Reverse optimisation</b> backs out equilibrium returns from market weights; <b>Black–Litterman</b> then adds views with confidence levels`]],
          [[`結果過度集中`, `Concentrated results`], [`加入限制、<b>重複抽樣</b>、Black–Litterman`, `Constraints, <b>resampling</b>, Black–Litterman`]],
          [[`忽略偏度和峰度`, `Ignores skewness and kurtosis`], [`用包括這些特性的效用函數或 CVaR 最佳化`, `Utility with higher moments, or CVaR optimisation`]],
          [[`風險來源可能並不分散`, `Risk sources may not be diversified`], [`因子配置、風險預算`, `Factor allocation, risk budgeting`]],
          [[`忽略負債`, `Ignores liabilities`], [`盈餘最佳化`, `Surplus optimisation`]],
          [[`只處理單一時期`, `Single period`], [`<b>蒙地卡羅模擬</b>：可包括現金流、稅和再平衡的路徑`, `<b>Monte Carlo simulation</b>: paths with cash flows, tax and rebalancing`]]] }],
        ['p', `<b>流動性低的資產</b>難以直接放入 MVO：沒有準確指數，個別基金風險亦高。可以先撇除、設定固定比重，或加入代表個別基金風險的輸入。`, `<b>Illiquid assets</b> fit MVO poorly: indexes are inaccurate and single funds carry specific risk. Leave them out and set them separately, or include inputs reflecting that specific risk.`],
        ['key', `MVO 放大輸入誤差。先反向最佳化，再用 Black–Litterman 加入看法，結果較分散、合理。`, `MVO magnifies input error. Reverse optimise, then add views through Black–Litterman, for more diversified, sensible mixes.`]
      ]
    },
    {
      id: 'l2',
      title: [`風險預算和相對負債方法`, `Risk budgeting and liability-relative methods`],
      blocks: [
        ['f', [`邊際風險貢獻 MCTR = β<sub>i,P</sub> × σ<sub>P</sub>；絕對貢獻 ACTR = w<sub>i</sub> × MCTR`, `Marginal contribution MCTR = β<sub>i,P</sub> × σ<sub>P</sub>; absolute contribution ACTR = w<sub>i</sub> × MCTR`], `最佳時，各資產的超額回報 ÷ MCTR 相等，並等於組合夏普比率`, `At the optimum, excess return ÷ MCTR is the same for all assets and equals the portfolio's Sharpe ratio`],
        ['ex', `例子：60/40 組合的風險`, `Example: risk in a 60/40 portfolio`, `組合波幅 10%。股票比重 60%，對組合貝他 1.50：MCTR 15%，ACTR 9.0%。債券比重 40%，貝他 0.25：MCTR 2.5%，ACTR 1.0%。股票佔風險 90%。如果股票超額回報 4.5%、債券 0.75%，兩者比率都是 0.30，組合已最佳。`, `Portfolio volatility is 10%. Equities at 60% with a beta to the portfolio of 1.50 have MCTR of 15% and ACTR of 9.0%. Bonds at 40% with beta 0.25 have 2.5% and 1.0%. Equities are 90% of the risk. If excess returns are 4.5% and 0.75%, both ratios are 0.30 and the mix is optimal.`],
        ['h3', `負債的特點`, `Features of liabilities`],
        ['p', `固定還是或有、法定還是準負債、存續期和凸性、相對發起人的規模、與通脹等因素的關係，以及時間安排和監管。`, `Fixed or contingent; legal or quasi; duration and convexity; size relative to the sponsor; links to factors such as inflation; timing; and regulation.`],
        ['tbl', { head: [[`方法`, `Approach`], [`做法`, `How`], [`適合`, `Suits`]], rows: [
          [[`盈餘最佳化`, `Surplus optimisation`], [`以 MVO 處理盈餘回報 =（資產變化 − 負債變化）÷ 期初資產`, `Apply MVO to surplus return = (change in assets − change in liabilities) ÷ initial assets`], [`任何供款狀況；簡單、線性相關`, `Any funded status; simple, linear correlation`]],
          [[`對沖／尋求回報（兩組合）`, `Hedging/return-seeking (two portfolios)`], [`一部分資產對沖負債，餘額進取投資`, `Hedge liabilities with one part and invest the rest for return`], [`有盈餘的計劃；保守`, `Overfunded plans; conservative`]],
          [[`綜合資產負債法`, `Integrated asset–liability`], [`同時決定資產和負債`, `Choose assets and liabilities together`], [`銀行、保險；複雜`, `Banks and insurers; complex`]]] }],
        ['ex', `例子：兩組合法`, `Example: the two-portfolio approach`, `退休計劃資產 12 億，負債 10 億（存續期 14）。10 億放在存續期 14 的債券，2 億投資全球股票。如果利率下降，債券與負債同步上升，盈餘只受股票影響。若資產只有 9 億，便不能完全對沖，要改用盈餘最佳化或部分對沖。`, `A plan has assets of $1.2 billion and liabilities of $1.0 billion with duration 14. It puts $1.0 billion in bonds of duration 14 and $200 million in global equities. If rates fall, bonds and liabilities rise together, and only equities move the surplus. With assets of $900 million it couldn't hedge fully and would use surplus optimisation or a partial hedge.`],
        ['key', `最佳風險預算下，每單位風險的超額回報相同。有盈餘可用兩組合法；供款不足用盈餘最佳化。`, `In an optimal risk budget every asset earns the same excess return per unit of risk. Use two portfolios if overfunded, surplus optimisation if not.`]
      ]
    },
    {
      id: 'l3',
      title: [`目標為本、簡單規則和再平衡`, `Goals, rules of thumb and rebalancing`],
      blocks: [
        ['p', `<b>目標為本</b>的步驟：定義每個目標的金額、期限和所需成功機率；由一組預先設計的子組合中，選出在該期限和機率下<b>最低預期回報最高</b>的一個；以它折現，算出所需資金；餘額投入其他用途。`, `<b>Goals-based</b> steps: define each goal's amount, horizon and required probability; from a set of prebuilt modules pick the one with the <b>highest minimum return</b> at that horizon and probability; discount at that rate to find the capital needed; and invest what remains.`],
        ['ex', `例子：為目標撥出資金`, `Example: capital for a goal`, `目標：十年後 100 萬元，成功機率 95%。保守組合在此條件下最低年回報 3.2%，進取組合只有 1.6%。用保守組合所需資金 = 100 ÷ 1.032<sup>10</sup> = 73.0 萬；進取組合要 85.3 萬。選保守組合。如果機率只需 60%，進取組合可能勝出。`, `Goal: $1 million in ten years with 95% probability. The cautious module's minimum annual return at that level is 3.2%, the aggressive one's only 1.6%. The cautious module needs $1 million ÷ 1.032<sup>10</sup> = $730,000 against $853,000, so choose it. At a 60% probability the aggressive module might win.`],
        ['w', 'goalcap', {}],
        ['tbl', { head: [[`簡單規則`, `Rule of thumb`], [`評論`, `Comment`]], rows: [
          [[`「120 減年齡」作股票比重`, `"120 minus age" in equities`], [`易明，但忽略個人情況`, `Simple, but ignores circumstances`]],
          [[`60/40 股債`, `60/40 stocks and bonds`], [`歷史上合理；風險集中於股票`, `Historically reasonable; risk is mostly equity`]],
          [[`捐贈基金模式`, `Endowment model`], [`大量另類投資；需要規模和挑選經理能力`, `Heavy alternatives; needs scale and manager selection skill`]],
          [[`風險平價`, `Risk parity`], [`各類資產風險貢獻相同；忽略預期回報，常用槓桿`, `Equal risk contributions; ignores expected returns and often needs leverage`]],
          [[`1/N`, `1/N`], [`平均分配；避免估計誤差，實證表現不差`, `Equal weights; avoids estimation error and does surprisingly well`]]] }],
        ['h3', `再平衡範圍怎樣定`, `Setting rebalancing ranges`],
        ['ul', [`<b>較闊</b>：交易成本高、投資者風險承受力高、與組合其他部分相關性高、相信有趨勢、資產流動性低。`, `<b>較窄</b>：資產本身或其餘資產波幅高、風險厭惡程度高、相信均值回歸。`], [`<b>Wider</b>: high trading costs, high risk tolerance, high correlation with the rest of the portfolio, belief in momentum, illiquid assets.`, `<b>Narrower</b>: volatile asset or volatile remainder, high risk aversion, belief in mean reversion.`]],
        ['w', 'essay', { s: [`Oakridge 退休計劃資產 8.4 億元，負債 8.0 億元（存續期 13）。現時配置：全球股票 65%，存續期 6 的債券 35%。組合波幅 11%，股票對組合貝他 1.42，債券 0.22。受託人希望降低盈餘波動。`, `The Oakridge pension plan has assets of $840 million and liabilities of $800 million with duration 13. It holds 65% global equities and 35% bonds of duration 6. Portfolio volatility is 11%; the betas to the portfolio are 1.42 for equities and 0.22 for bonds. Trustees want less surplus volatility.`], qs: [
          { q: [`計算股票佔組合總風險的百分比。`, `Calculate the share of total portfolio risk from equities.`], a: [[`股票 ACTR = 65% × 1.42 × 11% = 10.15%。`, `Equity ACTR = 65% × 1.42 × 11% = 10.15%.`, 2], [`10.15 ÷ 11 = 92%。`, `10.15 ÷ 11 = 92%.`, 1]] },
          { q: [`建議一種相對負債方法，說明配置，並指出一項代價。`, `Recommend a liability-relative approach, describe the allocation and name one cost.`], a: [[`對沖／尋求回報兩組合法，因為計劃有 4,000 萬元盈餘。`, `The hedging/return-seeking approach, since the plan has a $40 million surplus.`, 2], [`約 8 億元投資於存續期 13 的債券以匹配負債，其餘約 4,000 萬投資股票等增長資產。`, `Put about $800 million in bonds with duration 13 to match liabilities and about $40 million in growth assets such as equities.`, 3], [`代價：預期回報降低，將來增加的福利要靠較高供款支付。`, `Cost: lower expected return, so future benefit growth relies on higher contributions.`, 2]] }] }],
        ['key', `目標為本：以最低預期回報折現。範圍：成本高就闊，波幅高就窄。`, `Goals-based: discount at the minimum expected return. Ranges: wide for high costs, narrow for high volatility.`]
      ]
    }
  ],
  quiz: [
    [`λ = 5，預期回報 8%，波幅 10%。效用是？`, `λ is 5, expected return 8% and volatility 10%. Utility is:`, [[`5.5%`, `5.5%`], [`3.0%`, `3.0%`], [`7.5%`, `7.5%`]], 0, `8 − 0.005 × 5 × 100。`, `8 − 0.005 × 5 × 100.`],
    [`Black–Litterman 模型首先使用哪種預期回報？`, `The Black–Litterman model starts from which expected returns?`, [[`過去十年平均回報`, `Ten-year average returns`], [`由市場比重倒推的均衡回報`, `Equilibrium returns implied by market weights`], [`所有資產相同的回報`, `The same return for every asset class`]], 1, `然後才加入看法。`, `Views are added afterwards.`],
    [`資產比重 30%，對組合貝他 1.2，組合波幅 10%。它對風險的絕對貢獻是？`, `An asset has a 30% weight, beta to the portfolio of 1.2 and the portfolio volatility is 10%. Its ACTR is:`, [[`12.0%`, `12.0%`], [`3.0%`, `3.0%`], [`3.6%`, `3.6%`]], 2, `0.3 × 1.2 × 10%。`, `0.3 × 1.2 × 10%.`],
    [`嚴重供款不足的退休計劃，最不適合哪種方法？`, `A badly underfunded pension plan is least suited to:`, [[`完全對沖的兩組合法`, `Full two-portfolio hedging`], [`盈餘最佳化`, `Surplus optimisation`], [`綜合資產負債法`, `An integrated approach`]], 0, `資產不足以對沖全部負債。`, `Assets can't hedge all liabilities.`],
    [`哪項支持較闊的再平衡範圍？`, `Which supports a wider rebalancing range?`, [[`資產波幅很高`, `The asset is very volatile`], [`資產交易成本很高`, `The asset is costly to trade`], [`投資者很厭惡風險`, `The investor is very risk averse`]], 1, `避免頻繁付出成本。`, `It avoids paying costs too often.`],
    [`風險平價組合的主要批評是？`, `The main criticism of risk parity is that it:`, [[`股票佔風險九成`, `Puts 90% of risk in equities`], [`不能使用債券`, `Can't use bonds`], [`忽略預期回報`, `Ignores expected returns`]], 2, `只按風險貢獻配置。`, `It allocates by risk contribution alone.`]
  ],
  terms: [
    [`反向最佳化`, `Reverse optimisation`, `由市場比重倒推隱含回報。`, `Backing out the returns implied by market weights.`],
    [`Black–Litterman 模型`, `Black–Litterman model`, `把看法與均衡回報按信心結合。`, `Combines views with equilibrium returns by confidence.`],
    [`重複抽樣最佳化`, `Resampled optimisation`, `多次模擬輸入後平均最佳比重。`, `Averaging optimal weights over many simulated inputs.`],
    [`邊際風險貢獻`, `Marginal contribution to total risk`, `比重輕微增加時組合風險的變化。`, `The change in portfolio risk for a small rise in weight.`],
    [`盈餘最佳化`, `Surplus optimisation`, `以資產減負債的回報作均值—變異數分析。`, `Mean–variance analysis on returns of assets less liabilities.`],
    [`風險平價`, `Risk parity`, `令每類資產貢獻相同風險的配置。`, `An allocation in which each asset contributes equal risk.`]
  ]
});
