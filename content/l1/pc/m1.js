/* CFA Level I · Portfolio Construction · LM1 — Portfolio Risk and Return: Part I (original content) */
IF.addModule({
  id: 'pc1',
  intro: [
    `投資組合理論的核心是回報與風險之間的取捨。本單元先比較主要資產類別的歷史回報和風險，說明風險厭惡和效用函數，然後以歷史數據計算回報的均值、方差、協方差和組合標準差，最後介紹最低方差前緣、有效前緣，以及投資者如何選擇最佳組合。`,
    `Portfolio theory is about the trade-off between return and risk. This module compares the historical return and risk of the major asset classes, explains risk aversion and the utility function, calculates the mean, variance and covariance of returns and the standard deviation of a portfolio from historical data, and finally introduces the minimum-variance and efficient frontiers and how an investor chooses an optimal portfolio.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`資產類別、風險厭惡與效用`, `Asset classes, risk aversion and utility`],
      blocks: [
        ['p', `長期數據顯示，平均回報較高的資產類別，回報的波動亦較大。下表是美國由 1926 年起近一百年數據的大約數字：小型股的平均回報最高、波動最大，其次是大型股，長期政府債券和短期國庫券的回報和波動都較低。其他主要市場的長期數據有相似的模式，但各國的數字有差異。`,
              `Long-run data show that asset classes with higher average returns also have more volatile returns. The table gives approximate figures from almost a century of US data starting in 1926: small-company shares have the highest average return and the most volatility, followed by large-company shares, while long-term government bonds and short-term Treasury bills have lower returns and lower volatility. Long-run data for other major markets show a similar pattern, though the figures differ by country.`],
        ['tbl', {
          head: [[`資產類別（美國）`, `Asset class (US)`], [`平均年回報（約）`, `Average annual return (approx.)`], [`年回報標準差（約）`, `Standard deviation (approx.)`]],
          rows: [
            [[`小型股`, `Small-company shares`], '16%', '31%'],
            [[`大型股`, `Large-company shares`], '12%', '20%'],
            [[`長期政府債券`, `Long-term government bonds`], '6%', '10%'],
            [[`短期國庫券`, `Treasury bills`], '3%', '3%'],
            [[`通脹`, `Inflation`], '3%', '4%']
          ]
        }],
        ['p', `扣除通脹後，國庫券的實質回報接近零，股票的實質回報仍然明顯較高。不過，標準差並不足以描述所有風險：股票回報的分佈通常略為負偏，而且尾部比常態分佈厚，即極端虧損出現的機會比常態分佈預測的高。流動性亦是一種風險，小型股、新興市場股票和高收益債券的交易成本較高，在市場受壓時更難以合理價格出售。`,
              `After inflation, Treasury bills earned a real return close to zero, while shares still earned clearly more. Standard deviation does not capture all risk, though: equity returns are usually somewhat negatively skewed and have fatter tails than a normal distribution, so extreme losses happen more often than a normal distribution predicts. Liquidity is a risk too: small-company shares, emerging-market shares and high-yield bonds cost more to trade and are harder to sell at a fair price when markets are under stress.`],
        ['h3', `風險厭惡`, `Risk aversion`],
        ['p', `假設你可以選擇穩拿 50 元，或者以擲硬幣決定得到 100 元或分文不得，兩者的期望值都是 50 元。選擇穩拿 50 元的人是風險厭惡；覺得兩者沒有分別的人是風險中性；寧願擲硬幣的人是風險偏好。金融理論一般假設投資者是風險厭惡的：預期回報相同時，他們會選擇風險較低的一項；要他們承擔較大風險，就要給予較高的預期回報作補償。`,
              `Suppose you can take $50 for certain, or toss a coin for $100 or nothing; both have an expected value of $50. Someone who takes the sure $50 is risk-averse; someone who doesn't mind either way is risk-neutral; someone who prefers the toss is risk-seeking. Finance theory generally assumes investors are risk-averse: with equal expected returns they pick the less risky choice, and they need a higher expected return to take on more risk.`],
        ['f', `U = E(r) − ½ A σ²`, `效用函數：E(r) 和 σ 以小數表示，A 是風險厭惡係數`, `Utility function: E(r) and σ in decimals; A is the risk aversion coefficient`],
        ['ul', [`<b>A 大於 0</b>：風險厭惡，A 越大，風險對效用的扣減越多。`,
                `<b>A = 0</b>：風險中性，只看預期回報。`,
                `<b>A 小於 0</b>：風險偏好，風險反而增加效用。`],
               [`<b>A above 0</b>: risk-averse; the larger A is, the more risk subtracts from utility.`,
                `<b>A = 0</b>: risk-neutral; only expected return matters.`,
                `<b>A below 0</b>: risk-seeking; risk actually adds to utility.`]],
        ['ex', `例子：以效用選擇組合`, `Example: choosing a portfolio by utility`,
              `三個組合：甲的預期回報 5%、標準差 5%；乙是 8% 和 15%；丙是 11% 和 25%。對 A = 4 的投資者，甲的效用 = 0.05 − ½ × 4 × 0.05² = 0.045；乙 = 0.08 − 2 × 0.0225 = 0.035；丙 = 0.11 − 2 × 0.0625 = −0.015，所以選甲。對 A = 1 的投資者，三者的效用是 0.04875、0.06875 和 0.07875，會選丙；風險中性的投資者亦選預期回報最高的丙。同一批組合，不同的風險厭惡程度會帶來不同的選擇。`,
              `Three portfolios: A has an expected return of 5% and standard deviation of 5%; B has 8% and 15%; C has 11% and 25%. For an investor with A = 4, A's utility = 0.05 − ½ × 4 × 0.05² = 0.045; B = 0.08 − 2 × 0.0225 = 0.035; C = 0.11 − 2 × 0.0625 = −0.015, so the choice is A. For an investor with A = 1, the utilities are 0.04875, 0.06875 and 0.07875, so the choice is C; a risk-neutral investor also picks C, which has the highest expected return. The same set of portfolios leads to different choices for different degrees of risk aversion.`],
        ['p', `效用相同的組合連成<b>無差異曲線</b>。以標準差為橫軸、預期回報為縱軸，風險厭惡投資者的無差異曲線向上傾斜並向下凸出：風險越大，要求的額外回報越多。A 越大，曲線越陡。位置越高（越接近左上方）的曲線代表越高的效用。風險中性投資者的無差異曲線是水平線，風險偏好者的則向下傾斜。`,
              `Portfolios with the same utility join up into an <b>indifference curve</b>. With standard deviation across and expected return up, a risk-averse investor's indifference curves slope upward and are convex: each extra unit of risk needs more extra return. The larger A is, the steeper the curves. Curves that sit higher (towards the upper left) mean higher utility. A risk-neutral investor's curves are horizontal, and a risk-seeker's slope downward.`],
        ['dev', `如果程式把回報存成百分比（8 代表 8%），效用要寫成 U = E − 0.005 × A × σ²，而不是 ½A；混用小數和百分比是很常見的錯誤，結果會差 100 倍。把單位寫進變數名稱（例如 retPct、retDec）可以減少這類錯誤。`,
               `If code stores returns as percentages (8 meaning 8%), utility must be written U = E − 0.005 × A × σ², not ½A; mixing decimals and percentages is a very common bug that puts the result out by a factor of 100. Putting the unit in the variable name (say retPct or retDec) helps avoid it.`],
        ['key', `歷史上回報較高的資產類別，波動亦較大；但標準差未能反映負偏、厚尾和流動性風險。風險厭惡投資者在預期回報相同時選擇風險較低的一項。效用 U = E(r) − ½Aσ²，A 越大越厭惡風險；無差異曲線越陡，代表越厭惡風險。`,
                `Historically, asset classes with higher returns have been more volatile, but standard deviation misses negative skew, fat tails and liquidity risk. A risk-averse investor picks the less risky choice when expected returns are equal. Utility U = E(r) − ½Aσ²; a larger A means more risk aversion, shown by steeper indifference curves.`]
      ]
    },
    {
      id: 'l2',
      title: [`均值、方差、協方差與組合標準差`, `Mean, variance, covariance and portfolio standard deviation`],
      blocks: [
        ['p', `以歷史回報估計資產的特性，要計算每項資產的平均回報、方差和標準差，以及每兩項資產之間的協方差和相關係數。用樣本數據計算方差和協方差時，分母是觀察數目減一（T − 1）。協方差的單位難以解讀，所以通常再把它除以兩個標準差，得到介乎 −1 與 +1 之間的相關係數。`,
              `To estimate an asset's characteristics from historical returns, calculate each asset's mean return, variance and standard deviation, and the covariance and correlation between each pair of assets. With sample data, the variance and covariance divide by the number of observations minus one (T − 1). Covariance is hard to interpret because of its units, so it is usually divided by the two standard deviations to give a correlation coefficient between −1 and +1.`],
        ['f', [`平均回報 R̄ = ΣRₜ ÷ T；樣本方差 σ² = Σ(Rₜ − R̄)² ÷ (T − 1)`, `Mean R̄ = ΣRₜ ÷ T; sample variance σ² = Σ(Rₜ − R̄)² ÷ (T − 1)`], `平均回報和樣本方差`, `Mean return and sample variance`],
        ['f', `Cov₁,₂ = Σ(R₁ₜ − R̄₁)(R₂ₜ − R̄₂) ÷ (T − 1)；ρ₁,₂ = Cov₁,₂ ÷ (σ₁σ₂)`, `樣本協方差和相關係數`, `Sample covariance and correlation`],
        ['ex', `例子：五年的歷史數據`, `Example: five years of history`,
              `股票基金五年的回報是 14%、−8%、22%、6%、11%，債券基金是 2%、4%、6%、0%、8%。股票的平均回報 = 45 ÷ 5 = 9%，與平均值的差是 5、−17、13、−3、2，平方和 496，方差 = 496 ÷ 4 = 124（%²），標準差 = 11.14%。債券的平均回報 4%，差是 −2、0、2、−4、4，平方和 40，方差 10，標準差 3.16%。兩組差的乘積是 −10、0、26、12、8，總和 36，協方差 = 36 ÷ 4 = 9（%²），相關係數 = 9 ÷ (11.14 × 3.16) = 0.26。`,
              `A share fund returned 14%, −8%, 22%, 6% and 11% over five years, and a bond fund 2%, 4%, 6%, 0% and 8%. The shares' mean return = 45 ÷ 5 = 9%; deviations from the mean are 5, −17, 13, −3 and 2, the sum of squares is 496, the variance = 496 ÷ 4 = 124 (%²) and the standard deviation = 11.14%. The bonds' mean is 4%, deviations are −2, 0, 2, −4 and 4, the sum of squares is 40, the variance 10 and the standard deviation 3.16%. The products of the paired deviations are −10, 0, 26, 12 and 8, summing to 36, so the covariance = 36 ÷ 4 = 9 (%²) and the correlation = 9 ÷ (11.14 × 3.16) = 0.26.`],
        ['h3', `組合的回報和風險`, `Portfolio return and risk`],
        ['p', `組合的預期回報是各項資產預期回報的加權平均，但組合的方差不只取決於各資產的方差，還取決於它們之間的協方差。只要相關係數小於 +1，組合的標準差就會低於各資產標準差的加權平均，這個差距就是分散投資的好處。`,
              `A portfolio's expected return is the weighted average of its assets' expected returns, but its variance depends not only on the assets' variances but also on their covariances. As long as the correlation is below +1, the portfolio's standard deviation is lower than the weighted average of the assets' standard deviations; that gap is the benefit of diversification.`],
        ['f', `E(Rₚ) = w₁E(R₁) + w₂E(R₂)；σₚ² = w₁²σ₁² + w₂²σ₂² + 2w₁w₂ρ₁,₂σ₁σ₂`, `兩項資產組合的預期回報和方差`, `Expected return and variance of a two-asset portfolio`],
        ['ex', `例子：相關係數的影響`, `Example: the effect of correlation`,
              `上例的股票和債券各佔一半：組合的平均回報 6.5%；方差 = 0.25 × 124 + 0.25 × 10 + 2 × 0.5 × 0.5 × 9 = 38，標準差 6.16%，低於兩者標準差的加權平均 7.15%。再看另一組：股票標準差 20%、債券 8%，股票佔 60%。相關係數 0.2 時，組合標準差 = √(0.36 × 400 + 0.16 × 64 + 2 × 0.6 × 0.4 × 0.2 × 20 × 8) = 13.02%；相關係數 +1 時等於加權平均 15.2%；相關係數 −1 時只有 |0.6 × 20 − 0.4 × 8| = 8.8%。`,
              `Hold the shares and bonds above half and half: the portfolio's mean return is 6.5%; its variance = 0.25 × 124 + 0.25 × 10 + 2 × 0.5 × 0.5 × 9 = 38, a standard deviation of 6.16%, below the 7.15% weighted average of the two. Now another pair: shares with a 20% standard deviation, bonds with 8%, and 60% in shares. With a correlation of 0.2, the portfolio's standard deviation = √(0.36 × 400 + 0.16 × 64 + 2 × 0.6 × 0.4 × 0.2 × 20 × 8) = 13.02%; with +1 it equals the weighted average of 15.2%; with −1 it is only |0.6 × 20 − 0.4 × 8| = 8.8%.`],
        ['w', 'corr', {}],
        ['p', `資產越多，協方差的數目增加得越快：N 項資產有 N(N − 1) ÷ 2 個協方差。如果每項資產比重相同，組合方差等於平均方差除以 N，加上 (N − 1) ÷ N 乘平均協方差。N 很大時，第一項趨近零，組合的方差趨近平均協方差。各資產獨有的風險可以分散掉，但它們共同的風險不能。`,
              `With more assets, the number of covariances grows quickly: N assets have N(N − 1) ÷ 2 covariances. With equal weights, portfolio variance equals the average variance divided by N, plus (N − 1) ÷ N times the average covariance. As N gets large, the first term goes towards zero and portfolio variance approaches the average covariance. Risk specific to each asset can be diversified away, but the risk the assets share cannot.`],
        ['f', `σₚ² = σ̄² ÷ N + [(N − 1) ÷ N] × Cov̄`, `N 項同等比重資產的組合方差（σ̄²：平均方差；Cov̄：平均協方差）`, `Variance of N equally weighted assets (σ̄²: average variance; Cov̄: average covariance)`],
        ['w', 'divers', {}],
        ['warn', `相關係數在市場危機時往往一同上升，分散投資的好處在最需要的時候反而減少。以平靜時期估計的相關係數去設計組合，可能低估危機時的虧損。`,
                 `Correlations tend to rise together in a market crisis, so diversification helps least just when it is needed most. Designing a portfolio with correlations estimated in calm periods can understate losses in a crisis.`],
        ['ca', `加拿大股市集中於少數行業，金融、能源和原材料合共佔 S&amp;P/TSX 綜合指數一半以上，而加拿大只佔全球股市市值約 3%。只持有本地股票的加拿大投資者，分散程度比想像中低；加入美國和國際股票可以降低組合風險。`,
               `Canada's stock market is concentrated in a few sectors: financials, energy and materials together make up more than half of the S&amp;P/TSX Composite, while Canada is only about 3% of global equity market value. A Canadian investor holding only domestic shares is less diversified than it seems; adding US and international shares can lower portfolio risk.`],
        ['key', `樣本方差和協方差以 T − 1 為分母；相關係數 = 協方差 ÷ 兩個標準差。組合預期回報是加權平均，但組合標準差在相關係數小於 +1 時低於加權平均。資產數目增加時，組合方差趨近平均協方差，獨有風險可以分散，共同風險不能。`,
                `Sample variance and covariance divide by T − 1; correlation = covariance ÷ the two standard deviations. Portfolio expected return is a weighted average, but portfolio standard deviation is below the weighted average when correlation is under +1. As assets are added, portfolio variance approaches the average covariance: specific risk diversifies away, shared risk does not.`]
      ]
    },
    {
      id: 'l3',
      title: [`有效前緣與最佳組合`, `The efficient frontier and the optimal portfolio`],
      blocks: [
        ['p', `把多項風險資產按所有可能的比例組合，在每一個預期回報水平上，找出風險最低的組合，這些組合連成<b>最低方差前緣</b>。前緣最左邊的一點是<b>全局最低方差組合</b>，是所有風險資產組合中風險最低的一個。前緣位於全局最低方差組合以上的部分稱為<b>有效前緣</b>：在同一風險水平上，它提供最高的預期回報。前緣下半部的組合並不有效，因為有效前緣上有風險相同但回報較高的組合。`,
              `Combine several risky assets in every possible proportion and, for each level of expected return, find the portfolio with the lowest risk; these portfolios form the <b>minimum-variance frontier</b>. Its leftmost point is the <b>global minimum-variance portfolio</b>, the least risky of all combinations of risky assets. The part of the frontier above that portfolio is the <b>efficient frontier</b>: for a given level of risk, it offers the highest expected return. Portfolios on the lower half are inefficient, because the efficient frontier has portfolios with the same risk and a higher return.`],
        ['p', `加入無風險資產後，無風險資產與任何一個風險組合的組合都落在一條直線上，稱為<b>資本配置線</b>（CAL）。最好的資本配置線與有效前緣相切，切點稱為<b>最佳風險組合</b>（切點組合），它的夏普比率最高。如果所有投資者的預期相同，他們會持有同一個最佳風險組合，只是按各自的風險厭惡程度，決定把多少資金放在無風險資產、多少放在這個組合。這稱為<b>兩基金分離定理</b>：選擇風險組合的投資決定，與決定投入比例的融資決定可以分開進行。`,
              `Once a risk-free asset is added, every mix of the risk-free asset with a risky portfolio lies on a straight line called a <b>capital allocation line</b> (CAL). The best CAL is tangent to the efficient frontier, and the point of tangency is the <b>optimal risky portfolio</b> (the tangency portfolio), which has the highest Sharpe ratio. If all investors have the same expectations, they all hold the same optimal risky portfolio and differ only in how much they put in the risk-free asset and how much in that portfolio, according to their risk aversion. This is the <b>two-fund separation theorem</b>: the investment decision of choosing the risky portfolio is separate from the financing decision of how much to put into it.`],
        ['f', `E(R_C) = R_f + [(E(R_T) − R_f) ÷ σ_T] × σ_C`, `資本配置線：斜率是切點組合的夏普比率`, `Capital allocation line: the slope is the tangency portfolio's Sharpe ratio`],
        ['f', `y* = (E(R_T) − R_f) ÷ (A σ_T²)`, `投資於最佳風險組合的最佳比例（其餘投資於無風險資產）`, `Optimal share in the optimal risky portfolio (the rest in the risk-free asset)`],
        ['ex', `例子：從前緣到最佳組合`, `Example: from the frontier to the optimal portfolio`,
              `股票預期回報 9%、標準差 18%；債券預期回報 4%、標準差 6%；相關係數 0.2；無風險利率 2.5%。全局最低方差組合只持 4.5% 股票，標準差 5.95%。切點組合持 36.8% 股票，預期回報 5.84%、標準差 8.26%，夏普比率 (5.84 − 2.5) ÷ 8.26 = 0.40。A = 6 的投資者，y* = 0.0334 ÷ (6 × 0.0826²) = 0.82，即約 82% 投資於切點組合、18% 投資於無風險資產，組合預期回報約 5.2%、標準差約 6.7%。A = 4 的投資者 y* 約 1.22，即借入資金，投資 122% 於切點組合。`,
              `Shares have an expected return of 9% and standard deviation of 18%; bonds 4% and 6%; the correlation is 0.2; the risk-free rate is 2.5%. The global minimum-variance portfolio holds only 4.5% in shares, with a standard deviation of 5.95%. The tangency portfolio holds 36.8% in shares, with an expected return of 5.84% and standard deviation of 8.26%, a Sharpe ratio of (5.84 − 2.5) ÷ 8.26 = 0.40. For an investor with A = 6, y* = 0.0334 ÷ (6 × 0.0826²) = 0.82: about 82% in the tangency portfolio and 18% in the risk-free asset, for an expected return of about 5.2% and standard deviation of about 6.7%. For A = 4, y* is about 1.22: the investor borrows and puts 122% in the tangency portfolio.`],
        ['w', 'frontier', {}],
        ['p', `投資者的最佳組合，是資本配置線與他能達到的最高一條無差異曲線的切點。越厭惡風險的投資者，切點越接近無風險資產；風險承受能力高的投資者，可能借入資金投資超過 100%。如果沒有無風險資產，最佳組合就是無差異曲線與有效前緣的切點。`,
              `An investor's optimal portfolio is where the capital allocation line touches the highest indifference curve the investor can reach. The more risk-averse the investor, the closer that point is to the risk-free asset; an investor with high risk tolerance may borrow to invest more than 100%. Without a risk-free asset, the optimal portfolio is where an indifference curve touches the efficient frontier.`],
        ['dev', `如果要寫組合優化器，留意兩點：協方差矩陣必須是半正定的，以不同期間或缺漏數據逐對估計的相關係數未必符合，可能令方差變成負數；另外，最佳權重對預期回報的輸入非常敏感，預期回報稍有改變，權重可以大幅轉變，所以實務上常加上權重上下限，或用其他方法調整輸入。`,
               `If you write a portfolio optimiser, watch two things: the covariance matrix must be positive semi-definite, and correlations estimated pair by pair over different periods or with gaps may not be, which can produce a negative variance; and optimal weights are very sensitive to expected-return inputs, so a small change can swing the weights sharply, which is why practitioners often add weight limits or adjust the inputs in other ways.`],
        ['key', `最低方差前緣是每個回報水平上風險最低的組合；全局最低方差組合以上的部分是有效前緣。資本配置線與有效前緣的切點是最佳風險組合（夏普比率最高）。投資者按 y* = (E(R_T) − R_f) ÷ (Aσ_T²) 分配資金，最佳組合是資本配置線與最高無差異曲線的切點。`,
                `The minimum-variance frontier holds the least risky portfolio at each level of return; the part above the global minimum-variance portfolio is the efficient frontier. The capital allocation line tangent to it touches the optimal risky portfolio (highest Sharpe ratio). Investors allocate y* = (E(R_T) − R_f) ÷ (Aσ_T²), and the optimal portfolio is where the CAL touches the highest indifference curve.`]
      ]
    }
  ],
  quiz: [
    [`兩項投資的預期回報相同，風險厭惡的投資者會怎樣選擇？`, `Two investments have the same expected return. What does a risk-averse investor do?`,
      [[`選擇標準差較低的一項`, `Picks the one with the lower standard deviation`], [`選擇標準差較高的一項`, `Picks the one with the higher standard deviation`], [`兩項沒有分別，任選其一`, `Is indifferent and picks either one`]], 0,
      `風險厭惡者在預期回報相同時選擇風險較低的一項；覺得沒有分別的是風險中性。`, `A risk-averse investor picks the less risky choice when expected returns are equal; indifference describes a risk-neutral investor.`],
    [`組合的預期回報 10%、標準差 20%，投資者的風險厭惡係數 A = 3。這個組合的效用是多少？`, `A portfolio has an expected return of 10% and standard deviation of 20%, and the investor's risk aversion coefficient is A = 3. What is its utility?`,
      [[`4.0%`, `4.0%`], [`7.0%`, `7.0%`], [`−2.0%`, `−2.0%`]], 0,
      `U = 0.10 − ½ × 3 × 0.20² = 0.10 − 0.06 = 0.04。7.0% 誤用 σ 代替 σ²，−2.0% 漏了 ½。`, `U = 0.10 − ½ × 3 × 0.20² = 0.10 − 0.06 = 0.04. 7.0% wrongly uses σ instead of σ², and −2.0% leaves out the ½.`],
    [`與較不厭惡風險的投資者比較，較厭惡風險的投資者的無差異曲線有甚麼特點？`, `Compared with a less risk-averse investor, what is true of a more risk-averse investor's indifference curves?`,
      [[`較陡，因為多承擔風險要求更多額外回報`, `Steeper, as extra risk needs more extra return`], [`較平，因為多承擔風險只要求少量回報`, `Flatter, as extra risk needs little extra return`], [`是水平線，因為只看預期回報的高低`, `Horizontal, as only expected return matters`]], 0,
      `A 越大，每多一點風險要求的回報越多，曲線越陡；水平的無差異曲線屬於風險中性的投資者。`, `The larger A is, the more return each extra unit of risk requires, so the curves are steeper; horizontal curves belong to a risk-neutral investor.`],
    [`兩項資產各佔一半，標準差分別是 20% 和 10%，相關係數是 0。組合的標準差約是多少？`, `Two assets are held half and half, with standard deviations of 20% and 10% and a correlation of 0. What is the portfolio's standard deviation, approximately?`,
      [[`11.2%`, `11.2%`], [`15.0%`, `15.0%`], [`5.0%`, `5.0%`]], 0,
      `σₚ² = 0.25 × 400 + 0.25 × 100 = 125，σₚ = 11.2%。15.0% 是相關係數 +1 時的加權平均，5.0% 是相關係數 −1 的結果。`, `σₚ² = 0.25 × 400 + 0.25 × 100 = 125, so σₚ = 11.2%. 15.0% is the weighted average that applies with a correlation of +1, and 5.0% is the result with −1.`],
    [`兩項資產的相關係數 0.5，標準差分別是 20% 和 10%（以小數計 0.20 和 0.10）。兩者的協方差是多少？`, `Two assets have a correlation of 0.5 and standard deviations of 20% and 10% (0.20 and 0.10 as decimals). What is their covariance?`,
      [[`0.010`, `0.010`], [`0.005`, `0.005`], [`0.020`, `0.020`]], 0,
      `協方差 = ρσ₁σ₂ = 0.5 × 0.20 × 0.10 = 0.010。`, `Covariance = ρσ₁σ₂ = 0.5 × 0.20 × 0.10 = 0.010.`],
    [`同等比重的資產數目不斷增加時，組合的方差會趨近甚麼？`, `As the number of equally weighted assets keeps increasing, what does portfolio variance approach?`,
      [[`資產之間的平均協方差`, `The average covariance between assets`], [`零，所有風險都可以分散`, `Zero, as all risk can be diversified`], [`各項資產的平均方差`, `The average variance of the assets`]], 0,
      `σₚ² = σ̄² ÷ N + [(N − 1) ÷ N] × Cov̄，N 很大時第一項趨近零，只剩平均協方差，即不能分散的共同風險。`, `σₚ² = σ̄² ÷ N + [(N − 1) ÷ N] × Cov̄; as N grows the first term goes to zero, leaving the average covariance, the shared risk that cannot be diversified.`],
    [`以下哪些組合屬於有效組合？`, `Which portfolios are efficient?`,
      [[`最低方差前緣上、位於全局最低方差組合以上的組合`, `Those on the minimum-variance frontier above the global minimum-variance portfolio`], [`最低方差前緣上所有的組合，包括前緣的下半部`, `Every portfolio on the minimum-variance frontier, including its lower half`], [`最低方差前緣上、位於全局最低方差組合以下的組合`, `Those on the minimum-variance frontier below the global minimum-variance portfolio`]], 0,
      `前緣下半部的組合不有效，因為上半部有風險相同而回報較高的組合；上半部就是有效前緣。`, `Portfolios on the lower half are inefficient because the upper half has portfolios with the same risk and a higher return; the upper half is the efficient frontier.`],
    [`最佳風險組合的預期回報 10%、標準差 20%，無風險利率 2%，投資者的 A = 4。他應把多少比例的資金投資於最佳風險組合？`, `The optimal risky portfolio has an expected return of 10% and standard deviation of 20%, the risk-free rate is 2%, and the investor's A = 4. What share of the money should go into the optimal risky portfolio?`,
      [[`50%`, `50%`], [`200%`, `200%`], [`40%`, `40%`]], 0,
      `y* = (0.10 − 0.02) ÷ (4 × 0.20²) = 0.08 ÷ 0.16 = 0.5。200% 漏了 A，40% 是夏普比率。`, `y* = (0.10 − 0.02) ÷ (4 × 0.20²) = 0.08 ÷ 0.16 = 0.5. 200% leaves out A, and 40% is the Sharpe ratio.`]
  ],
  terms: [
    [`風險厭惡`, `Risk aversion`, `預期回報相同時偏好風險較低的選擇；要承擔較大風險，需要較高的預期回報作補償。`, `Preferring the less risky choice when expected returns are equal, and needing a higher expected return to take on more risk.`],
    [`風險厭惡係數（A）`, `Risk aversion coefficient (A)`, `效用函數中風險的權重；A 大於 0 是風險厭惡，等於 0 是風險中性，小於 0 是風險偏好。`, `The weight on risk in the utility function: above 0 is risk-averse, 0 is risk-neutral and below 0 is risk-seeking.`],
    [`效用函數`, `Utility function`, `U = E(r) − ½Aσ²，以一個數字衡量投資者對某個回報和風險組合的滿意程度。`, `U = E(r) − ½Aσ², a single number for how satisfied an investor is with a combination of return and risk.`],
    [`無差異曲線`, `Indifference curve`, `效用相同的回報和風險組合連成的曲線；風險厭惡者的曲線向上傾斜，A 越大越陡。`, `A curve joining combinations of return and risk with the same utility; a risk-averse investor's curves slope upward and are steeper for larger A.`],
    [`協方差`, `Covariance`, `兩項資產回報一同變動的程度；正數表示傾向同向變動。`, `How much two assets' returns move together; a positive value means they tend to move in the same direction.`],
    [`相關係數`, `Correlation coefficient`, `協方差除以兩個標準差，介乎 −1 與 +1 之間，衡量兩項回報線性關係的強弱和方向。`, `Covariance divided by the two standard deviations, between −1 and +1, measuring the strength and direction of the linear relationship between two returns.`],
    [`組合標準差`, `Portfolio standard deviation`, `組合回報的波動程度，取決於各資產的比重、標準差和相互之間的相關係數。`, `The volatility of a portfolio's return, which depends on the assets' weights, standard deviations and correlations.`],
    [`最低方差前緣`, `Minimum-variance frontier`, `在每一個預期回報水平上風險最低的風險資產組合所連成的曲線。`, `The curve formed by the least risky combination of risky assets at each level of expected return.`],
    [`全局最低方差組合`, `Global minimum-variance portfolio`, `最低方差前緣最左邊的一點，即所有風險資產組合中風險最低的組合。`, `The leftmost point of the minimum-variance frontier: the least risky of all combinations of risky assets.`],
    [`有效前緣`, `Efficient frontier`, `最低方差前緣位於全局最低方差組合以上的部分；在同一風險水平上回報最高。`, `The part of the minimum-variance frontier above the global minimum-variance portfolio, offering the highest return for each level of risk.`],
    [`資本配置線`, `Capital allocation line (CAL)`, `無風險資產與某個風險組合各種比例的組合所連成的直線，斜率是該風險組合的夏普比率。`, `The straight line of all mixes of the risk-free asset with a risky portfolio; its slope is that portfolio's Sharpe ratio.`],
    [`最佳風險組合`, `Optimal risky portfolio`, `資本配置線與有效前緣的切點，即夏普比率最高的風險組合。`, `The point where a capital allocation line touches the efficient frontier: the risky portfolio with the highest Sharpe ratio.`],
    [`兩基金分離定理`, `Two-fund separation theorem`, `預期相同的投資者都持有同一個最佳風險組合，只按風險厭惡程度決定它與無風險資產的比例。`, `Investors with the same expectations all hold the same optimal risky portfolio and differ only in how they split money between it and the risk-free asset.`]
  ]
});
