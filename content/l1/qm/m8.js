/* CFA Level I · Quantitative Methods · LM8 — The Return and Risk of a Financial Portfolio (original content) */
IF.addModule({
  id: 'qm8',
  intro: [
    `組合的預期回報是各資產回報的加權平均，但組合的風險不是：協方差和相關係數決定分散投資可以減少多少風險。本單元計算組合的回報和風險，找出最低方差組合和有效前緣，再加入無風險資產，按投資者的風險厭惡程度選出最佳組合，最後推廣到市場組合和資本市場線。`,
    `A portfolio's expected return is a weighted average of its assets' returns, but its risk is not: covariances and correlations decide how much diversification removes. This module computes portfolio return and risk, finds the minimum-variance portfolio and the efficient frontier, adds a risk-free asset to choose the best portfolio for an investor's risk aversion, and extends the idea to the market portfolio and the capital market line.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`組合的預期回報與風險`, `Portfolio expected return and risk`],
      blocks: [
        ['p', `組合的預期回報是各資產預期回報按投資比重 wᵢ 計算的加權平均數。組合的方差則除了各資產自己的方差，還要計入每一對資產之間的協方差：`,
              `A portfolio's expected return is the average of its assets' expected returns weighted by the amounts invested, wᵢ. Its variance adds, besides each asset's own variance, the covariance of every pair of assets:`],
        ['f', `E(R_p) = w₁E(R₁) + w₂E(R₂)；σ_p² = w₁²σ₁² + w₂²σ₂² + 2w₁w₂Cov₁,₂，其中 Cov₁,₂ = ρ₁,₂σ₁σ₂`, `兩項資產的組合`, `A two-asset portfolio`],
        ['ex', `例子：股票和債券的組合`, `Example: a shares-and-bonds portfolio`,
              `60% 投資股票（預期回報 9%、標準差 18%），40% 投資債券（預期回報 4%、標準差 6%），相關係數 0.2。預期回報 = 0.6 × 9% + 0.4 × 4% = 7.0%。方差 = 0.36 × 18² + 0.16 × 6² + 2 × 0.6 × 0.4 × 0.2 × 18 × 6 = 132.77，標準差 = 11.52%，低於兩者標準差的加權平均 13.2%。差額就是分散投資的好處。`,
              `60% in shares (expected return 9%, standard deviation 18%) and 40% in bonds (4%, 6%), with a correlation of 0.2. Expected return = 0.6 × 9% + 0.4 × 4% = 7.0%. Variance = 0.36 × 18² + 0.16 × 6² + 2 × 0.6 × 0.4 × 0.2 × 18 × 6 = 132.77, a standard deviation of 11.52%, below the 13.2% weighted average of the two. The difference is the benefit of diversifying.`],
        ['w', 'corr', { s1: 18, s2: 6, w: 60, rho: 0.2 }],
        ['p', `只有相關係數等於 +1 時，組合的標準差才等於各資產標準差的加權平均；相關係數越低，風險減少得越多。相關係數等於 −1 時，適當的比重甚至可以令組合沒有風險。`,
              `Only with a correlation of +1 does the portfolio's standard deviation equal the weighted average of the assets'; the lower the correlation, the more risk disappears. At −1 the right weights can even remove risk altogether.`],
        ['p', `資產多於兩項時，組合方差 = ΣΣ wᵢwⱼCovᵢ,ⱼ，即協方差矩陣（covariance matrix）中所有項目按比重加權的總和。n 項資產有 n 個方差和 n(n − 1) ÷ 2 個不同的協方差。資產越多，協方差的影響越大：當資產數目很大時，組合方差趨向資產之間的平均協方差，這部分就是分散不了的系統性風險。`,
              `With more than two assets, portfolio variance = ΣΣ wᵢwⱼCovᵢ,ⱼ: every entry of the covariance matrix, weighted and summed. n assets have n variances and n(n − 1) ÷ 2 distinct covariances. The more assets, the more the covariances dominate: with very many assets, portfolio variance tends to the average covariance between them, the systematic risk that cannot be diversified away.`],
        ['key', `組合回報 = 加權平均；組合風險取決於協方差。相關係數低於 +1，分散投資就可以減少風險。`,
                `Portfolio return is a weighted average; portfolio risk depends on covariances. Any correlation below +1 lets diversification reduce risk.`]
      ]
    },
    {
      id: 'l2',
      title: [`最低方差組合與有效前緣`, `The minimum-variance portfolio and the efficient frontier`],
      blocks: [
        ['p', `對每一個目標回報，都可以找到風險最低的組合；把這些組合連起來，就是最低方差前緣（minimum-variance frontier）。前緣最左面的一點是全局最低方差組合（global minimum-variance portfolio），所有可能的組合中風險最低。`,
              `For each target return there is a portfolio with the least risk; joining them traces the minimum-variance frontier. Its leftmost point is the global minimum-variance portfolio, the least risky of all possible portfolios.`],
        ['f', `w₁* = (σ₂² − ρσ₁σ₂) ÷ (σ₁² + σ₂² − 2ρσ₁σ₂)`, `兩項資產的最低方差組合中，資產 1 的比重`, `Weight of asset 1 in the two-asset minimum-variance portfolio`],
        ['ex', `例子：最低方差組合`, `Example: the minimum-variance portfolio`,
              `資產 A 預期回報 6%、標準差 12%；資產 B 預期回報 12%、標準差 20%；相關係數 0。w_A = 20² ÷ (12² + 20²) = 400 ÷ 544 = 73.5%。這個組合的預期回報 = 7.59%，標準差 = 10.29%，比兩項資產中風險較低的 A 還要低，而預期回報卻較高。`,
              `Asset A has a 6% expected return and a 12% standard deviation; asset B 12% and 20%; their correlation is 0. w_A = 20² ÷ (12² + 20²) = 400 ÷ 544 = 73.5%. This portfolio's expected return = 7.59% and standard deviation = 10.29%: less risky than A, the safer asset, and with a higher expected return.`],
        ['p', `全局最低方差組合以下的部分，有同樣風險但預期回報更高的組合可以選擇，所以是無效率的。有效前緣（efficient frontier）是最低方差前緣在全局最低方差組合以上的部分：在同樣風險下回報最高，在同樣回報下風險最低。理性的投資者只會選擇有效前緣上的組合。`,
              `Below the global minimum-variance portfolio, for the same risk you could get a higher expected return, so those portfolios are inefficient. The efficient frontier is the part of the minimum-variance frontier above the global minimum-variance portfolio: the highest return for each level of risk and the lowest risk for each return. A rational investor chooses only portfolios on it.`],
        ['w', 'frontier', { e1: 6, s1: 12, e2: 12, s2: 20, rho: 0, rf: 2, a: 4 }],
        ['p', `把相關係數拉低，曲線會向左彎得更多，最低方差組合的風險更低；拉高至 +1，曲線就變成連接 A 和 B 的直線，分散投資完全沒有作用。圖中的資本配置線和 C 點會在下一課解釋。`,
              `Lower the correlation and the curve bends further left, cutting the minimum-variance portfolio's risk; raise it to +1 and the curve becomes the straight line from A to B, with no diversification benefit at all. The capital allocation line and point C are explained in the next lesson.`],
        ['key', `最低方差組合的風險可以低於任何單一資產；有效前緣是最低方差組合以上、每一風險水平回報最高的組合。`,
                `The minimum-variance portfolio can be less risky than any single asset; the efficient frontier holds the portfolios above it with the highest return for each level of risk.`]
      ]
    },
    {
      id: 'l3',
      title: [`資本配置線與最佳組合`, `The capital allocation line and the optimal portfolio`],
      blocks: [
        ['p', `加入無風險資產（例如國庫券）後，投資者可以把資金分配在無風險資產和一個風險組合 P 之間。這些組合都落在一條直線上，稱為資本配置線（capital allocation line，CAL）。投資在風險組合的比例是 y，比例超過 100% 代表以無風險利率借錢投資：`,
              `Add a risk-free asset, such as Treasury bills, and an investor can split money between it and a risky portfolio P. All such mixes lie on a straight line, the capital allocation line (CAL). With a share y in the risky portfolio, and y above 100% meaning borrowing at the risk-free rate to invest more:`],
        ['f', `E(R_C) = r_f + [(E(R_P) − r_f) ÷ σ_P] × σ_C，σ_C = y × σ_P`, `資本配置線；斜率是風險組合的夏普比率`, `The capital allocation line; its slope is the risky portfolio's Sharpe ratio`],
        ['p', `斜率越大的資本配置線，每承受一單位風險得到的回報越多。最好的資本配置線剛好與有效前緣相切，切點 T 是夏普比率最高的風險組合，稱為最佳風險組合（optimal risky portfolio）。在上一課的例子中（無風險利率 2%），T 是 52.6% A 加 47.4% B，預期回報 8.84%，標準差 11.39%，夏普比率 0.60。`,
              `The steeper the CAL, the more return each unit of risk earns. The best CAL just touches the efficient frontier; the point of contact T is the risky portfolio with the highest Sharpe ratio, the optimal risky portfolio. In the last lesson's example, with a 2% risk-free rate, T is 52.6% A and 47.4% B, with an 8.84% expected return, an 11.39% standard deviation and a Sharpe ratio of 0.60.`],
        ['h3', `按風險厭惡程度選擇`, `Choosing by risk aversion`],
        ['p', `投資者的偏好可以用效用（utility）表示：U = E(R) − ½Aσ²，A 是風險厭惡係數（risk aversion coefficient）。A 越大，越不願承受風險；A = 0 是風險中性。效用相同的組合連成無差異曲線（indifference curve），風險厭惡越高，曲線越陡。最佳的完整組合是資本配置線與最高的無差異曲線相切的一點：`,
              `An investor's preferences can be written as utility: U = E(R) − ½Aσ², where A is the risk aversion coefficient. The larger A, the less willing to bear risk; A = 0 is risk neutral. Portfolios with equal utility form an indifference curve, steeper for more risk-averse investors. The best complete portfolio is where the CAL touches the highest indifference curve:`],
        ['f', `y* = [E(R_T) − r_f] ÷ (A × σ_T²)`, `投資在最佳風險組合的最佳比例（以小數計算）`, `The best share in the optimal risky portfolio (in decimals)`],
        ['ex', `例子：兩位投資者的最佳配置`, `Example: the best mix for two investors`,
              `用上面的 T：E(R_T) − r_f = 6.84%，σ_T = 11.39%。A = 4 的投資者：y* = 0.0684 ÷ (4 × 0.1139²) = 1.32，即投資 132% 在 T，借入 32%，完整組合預期回報 11.03%、標準差 15.02%。A = 8 的投資者：y* = 0.66，把 66% 投資在 T、34% 放在無風險資產，預期回報 6.51%、標準差 7.51%。`,
              `Using T above: E(R_T) − r_f = 6.84% and σ_T = 11.39%. An investor with A = 4 has y* = 0.0684 ÷ (4 × 0.1139²) = 1.32: 132% in T with 32% borrowed, for an 11.03% expected return and a 15.02% standard deviation. An investor with A = 8 has y* = 0.66: 66% in T and 34% in the risk-free asset, for 6.51% and 7.51%.`],
        ['p', `回到上一課的計算器，把風險厭惡係數 A 改為 8，看看最佳完整組合 C 怎樣沿資本配置線移向無風險資產。兩位投資者持有同一個風險組合 T，只是比例不同：這就是兩基金分離（two-fund separation）。選擇風險組合是一個決定，按風險偏好決定比例是另一個決定。`,
              `Go back to the last lesson's calculator and set A to 8: the best complete portfolio C slides along the CAL towards the risk-free asset. Both investors hold the same risky portfolio T, only in different amounts. This is two-fund separation: choosing the risky portfolio is one decision, and choosing how much of it to hold is another.`],
        ['key', `最佳風險組合是夏普比率最高的切點組合；投資者的風險厭惡只決定投資在它和無風險資產之間的比例。`,
                `The optimal risky portfolio is the tangency portfolio with the highest Sharpe ratio; an investor's risk aversion decides only how to split between it and the risk-free asset.`]
      ]
    },
    {
      id: 'l4',
      title: [`市場組合與資本市場線`, `The market portfolio and the capital market line`],
      blocks: [
        ['p', `如果所有投資者對資產的預期回報、風險和相關係數有相同的看法（同質預期，homogeneous expectations），他們會找出同一個最佳風險組合。市場要達到均衡，每項風險資產都必須有人持有，所以這個組合必然是包含所有風險資產、按市值加權的市場組合（market portfolio）。`,
              `If all investors share the same views of assets' expected returns, risks and correlations (homogeneous expectations), they all find the same optimal risky portfolio. For the market to clear, every risky asset must be held by someone, so that portfolio must be the market portfolio: all risky assets, weighted by market value.`],
        ['f', `E(R_C) = r_f + [(E(R_M) − r_f) ÷ σ_M] × σ_C`, `資本市場線（CML）：以市場組合為切點的資本配置線`, `The capital market line (CML): the CAL whose tangency point is the market portfolio`],
        ['ex', `例子：資本市場線上的組合`, `Example: portfolios on the CML`,
              `無風險利率 3%，市場組合預期回報 9%、標準差 16%，市場的夏普比率 = 6 ÷ 16 = 0.375。想要 8% 標準差的投資者，持有 50% 市場組合、50% 無風險資產，預期回報 = 3% + 0.375 × 8% = 6%（借出組合）。想要 24% 標準差的投資者，借入 50% 資金，持有 150% 市場組合，預期回報 = 3% + 0.375 × 24% = 12%（借入組合）。`,
              `The risk-free rate is 3% and the market portfolio has a 9% expected return and a 16% standard deviation, a market Sharpe ratio of 6 ÷ 16 = 0.375. An investor wanting an 8% standard deviation holds 50% in the market and 50% risk-free, for an expected return of 3% + 0.375 × 8% = 6%: a lending portfolio. One wanting 24% borrows 50% to hold 150% in the market, for 3% + 0.375 × 24% = 12%: a borrowing portfolio.`],
        ['p', `市場組合左面是借出組合（lending portfolio），右面是借入組合（borrowing portfolio）。現實中借款利率通常高於無風險利率，所以市場組合右面的資本市場線會向下彎，斜率較小。`,
              `To the left of the market portfolio are lending portfolios and to the right borrowing portfolios. In practice the borrowing rate is usually above the risk-free rate, so the CML bends down to the right of the market portfolio, with a lower slope.`],
        ['p', `資本市場線是被動投資的理論基礎：持有指數基金（接近市場組合）加上無風險資產，就可以落在資本市場線上。主動投資者則認為自己能找到偏離市場組合、夏普比率更高的組合。資本市場線以總風險 σ 量度風險，只有有效組合才落在線上；「投資組合建構」科目中的資本資產定價模型，會說明單一資產只有系統性風險才會得到回報補償。`,
              `The CML underpins passive investing: an index fund, close to the market portfolio, plus the risk-free asset puts an investor on the CML. Active investors believe they can find portfolios away from the market with higher Sharpe ratios. The CML measures risk by total standard deviation and only efficient portfolios lie on it; the capital asset pricing model in the Portfolio Construction topic shows that a single asset is rewarded only for its systematic risk.`],
        ['warn', `以為資本市場線適用於任何資產。單一股票有大量可以分散的風險，不會落在資本市場線上；要評估單一資產的要求回報，應該用證券市場線和 β。`,
                 `Thinking the CML applies to any asset. A single stock carries plenty of diversifiable risk and does not lie on the CML; to judge a single asset's required return, use the security market line and beta.`],
        ['key', `同質預期下，最佳風險組合就是市場組合，資本配置線變成資本市場線；投資者按風險偏好在市場組合和無風險資產之間借出或借入。`,
                `With homogeneous expectations the optimal risky portfolio is the market portfolio and the CAL becomes the CML; investors lend or borrow around the market portfolio to suit their risk appetite.`]
      ]
    }
  ],
  quiz: [
    [`70% 投資在預期回報 10% 的資產甲，30% 投資在預期回報 4% 的資產乙。組合的預期回報是多少？`, `70% is in asset A (expected return 10%) and 30% in asset B (4%). What is the portfolio's expected return?`,
      [[`7.0%`, `7.0%`], [`8.2%`, `8.2%`], [`6.0%`, `6.0%`]], 1,
      `0.7 × 10% + 0.3 × 4% = 8.2%。`, `0.7 × 10% + 0.3 × 4% = 8.2%.`],
    [`兩項資產的標準差是 20% 和 10%，各佔一半，相關係數 0。組合的標準差是多少？`, `Two assets have standard deviations of 20% and 10%, half in each, with zero correlation. What is the portfolio's standard deviation?`,
      [[`15.00%`, `15.00%`], [`7.07%`, `7.07%`], [`11.18%`, `11.18%`]], 2,
      `√(0.25 × 400 + 0.25 × 100) = √125 = 11.18%。`, `√(0.25 × 400 + 0.25 × 100) = √125 = 11.18%.`],
    [`組合的標準差等於兩項資產標準差的加權平均，相關係數是多少？`, `A portfolio's standard deviation equals the weighted average of the two assets' when the correlation is…`,
      [[`+1`, `+1`], [`0`, `0`], [`−1`, `−1`]], 0,
      `只有完全正相關時，分散投資才沒有減少風險。`, `Only perfect positive correlation leaves diversification with no effect.`],
    [`資產 A 標準差 10%，資產 B 標準差 20%，相關係數 0。最低方差組合中 A 的比重是多少？`, `Asset A has a 10% standard deviation and asset B 20%, with zero correlation. What weight does A have in the minimum-variance portfolio?`,
      [[`67%`, `67%`], [`80%`, `80%`], [`50%`, `50%`]], 1,
      `w_A = 20² ÷ (10² + 20²) = 400 ÷ 500 = 80%。`, `w_A = 20² ÷ (10² + 20²) = 400 ÷ 500 = 80%.`],
    [`有效前緣是甚麼？`, `What is the efficient frontier?`,
      [[`最低方差前緣在全局最低點以上的部分`, `The minimum-variance frontier above its lowest-risk point`], [`最低方差前緣上所有的組合`, `Every portfolio on the minimum-variance frontier`], [`由無風險利率穿過市場組合的直線`, `The line from the risk-free rate through the market`]], 0,
      `全局最低方差組合以下的組合是無效率的。`, `Portfolios below the global minimum-variance portfolio are inefficient.`],
    [`最佳風險組合的預期回報 10%、標準差 20%，無風險利率 2%，投資者的風險厭惡係數 A = 4。應投資多少比例在最佳風險組合？`, `The optimal risky portfolio has a 10% expected return and a 20% standard deviation; the risk-free rate is 2% and A = 4. What share belongs in the risky portfolio?`,
      [[`25%`, `25%`], [`200%`, `200%`], [`50%`, `50%`]], 2,
      `y* = 0.08 ÷ (4 × 0.04) = 0.5。`, `y* = 0.08 ÷ (4 × 0.04) = 0.5.`],
    [`資本配置線的斜率等於甚麼？`, `The slope of the capital allocation line equals…`,
      [[`風險組合的夏普比率`, `the risky portfolio's Sharpe ratio`], [`風險組合的 β`, `the risky portfolio's beta`], [`投資者的風險厭惡係數`, `the investor's risk aversion`]], 0,
      `斜率 = (E(R_P) − r_f) ÷ σ_P，就是夏普比率。`, `Slope = (E(R_P) − r_f) ÷ σ_P, the Sharpe ratio.`],
    [`無風險利率 3%，市場組合預期回報 9%、標準差 16%。資本市場線上標準差 24% 的組合，預期回報是多少？`, `The risk-free rate is 3%; the market portfolio has a 9% expected return and a 16% standard deviation. What expected return does a CML portfolio with a 24% standard deviation have?`,
      [[`13.5%`, `13.5%`], [`12.0%`, `12.0%`], [`10.5%`, `10.5%`]], 1,
      `3% + (6 ÷ 16) × 24% = 12%；這是借入 50% 資金的組合。`, `3% + (6 ÷ 16) × 24% = 12%, a portfolio borrowing 50%.`]
  ],
  terms: [
    [`組合方差`, `Portfolio variance`, `各資產方差和兩兩協方差按比重加權的總和。`, `The weighted sum of the assets' variances and pairwise covariances.`],
    [`協方差矩陣`, `Covariance matrix`, `列出所有資產方差和兩兩協方差的表。`, `A table of every asset's variance and every pair's covariance.`],
    [`分散投資`, `Diversification`, `持有相關係數低於 +1 的資產以減少風險。`, `Holding assets correlated below +1 to reduce risk.`],
    [`最低方差前緣`, `Minimum-variance frontier`, `每個目標回報下風險最低的組合所連成的曲線。`, `The curve of least-risk portfolios for each target return.`],
    [`全局最低方差組合`, `Global minimum-variance portfolio`, `所有可能組合中風險最低的組合。`, `The least risky of all possible portfolios.`],
    [`有效前緣`, `Efficient frontier`, `最低方差前緣在全局最低方差組合以上的部分。`, `The part of the minimum-variance frontier above the global minimum-variance portfolio.`],
    [`資本配置線`, `Capital allocation line (CAL)`, `無風險資產和一個風險組合的所有組合所連成的直線。`, `The line of all mixes of the risk-free asset and one risky portfolio.`],
    [`夏普比率`, `Sharpe ratio`, `超額回報除以標準差。`, `Excess return divided by the standard deviation.`],
    [`最佳風險組合`, `Optimal risky portfolio`, `與有效前緣相切、夏普比率最高的風險組合。`, `The risky portfolio with the highest Sharpe ratio, where the CAL touches the frontier.`],
    [`效用`, `Utility`, `衡量投資者滿足程度：U = E(R) − ½Aσ²。`, `A measure of an investor's satisfaction: U = E(R) − ½Aσ².`],
    [`風險厭惡係數`, `Risk aversion coefficient`, `效用函數中的 A，越大越不願承受風險。`, `A in the utility function; the larger, the less willing to bear risk.`],
    [`無差異曲線`, `Indifference curve`, `效用相同的所有組合所連成的曲線。`, `The curve of all portfolios with the same utility.`],
    [`兩基金分離`, `Two-fund separation`, `所有投資者持有同一風險組合，只是與無風險資產的比例不同。`, `All investors hold the same risky portfolio, mixed with the risk-free asset in different proportions.`],
    [`同質預期`, `Homogeneous expectations`, `所有投資者對回報、風險和相關係數看法相同的假設。`, `The assumption that all investors share the same views of returns, risks and correlations.`],
    [`市場組合`, `Market portfolio`, `按市值加權、包含所有風險資產的組合。`, `All risky assets, weighted by market value.`],
    [`資本市場線`, `Capital market line (CML)`, `以市場組合為切點的資本配置線。`, `The capital allocation line whose tangency point is the market portfolio.`],
    [`借入組合`, `Borrowing portfolio`, `借錢投資、超過 100% 在市場組合的組合。`, `A portfolio that borrows to hold more than 100% in the market.`]
  ]
});
