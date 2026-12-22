/* CFA Level I · Portfolio Construction · LM2 — Portfolio Risk and Return: Part II (original content) */
IF.addModule({
  id: 'pc2',
  intro: [
    `本單元由資本配置線延伸至資本市場線，把總風險分為系統性和非系統性兩部分，說明回報生成模型、市場模型和貝他的計算，然後介紹資本資產定價模型（CAPM）、證券市場線和它們的應用，最後以夏普比率、特雷諾比率、M² 和詹森阿爾法評估組合的表現。`,
    `This module extends the capital allocation line to the capital market line, splits total risk into systematic and nonsystematic parts, explains return-generating models, the market model and how beta is calculated, then introduces the capital asset pricing model (CAPM), the security market line and their uses, and finally evaluates portfolio performance with the Sharpe ratio, Treynor ratio, M² and Jensen's alpha.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`資本市場線`, `The capital market line`],
      blocks: [
        ['p', `把資金分配在無風險資產和一個風險組合之間：組合的預期回報是兩者的加權平均；由於無風險資產沒有波動，亦與風險組合沒有協方差，組合的標準差只是風險組合標準差乘以它的比重。所以所有組合都落在一條直線上，即資本配置線。每個投資者選擇的風險組合不同，資本配置線亦不同。`,
              `Split money between the risk-free asset and a risky portfolio: the expected return is the weighted average of the two, and because the risk-free asset has no volatility and no covariance with the risky portfolio, the standard deviation is simply the risky portfolio's standard deviation times its weight. So every mix lies on a straight line, the capital allocation line. Investors who choose different risky portfolios have different capital allocation lines.`],
        ['f', `E(Rₚ) = w_f R_f + (1 − w_f) E(Rᵢ)；σₚ = (1 − w_f) σᵢ`, `無風險資產（比重 w_f）與風險組合 i 的組合`, `Mixing the risk-free asset (weight w_f) with risky portfolio i`],
        ['p', `如果所有投資者的預期相同，他們都會選擇同一個最佳風險組合。在均衡時，這個組合必須包含市場上所有風險資產，並按市值加權，稱為<b>市場組合</b>。經過市場組合的資本配置線稱為<b>資本市場線</b>（CML），它的斜率是市場組合的夏普比率。實務上，市場組合無法直接觀察，通常以廣泛的股票指數代表。`,
              `If all investors have the same expectations, they all choose the same optimal risky portfolio. In equilibrium that portfolio must hold every risky asset in the market, weighted by market value: the <b>market portfolio</b>. The capital allocation line through the market portfolio is the <b>capital market line</b> (CML), and its slope is the market portfolio's Sharpe ratio. In practice the market portfolio cannot be observed directly, so a broad stock index usually stands in for it.`],
        ['f', `E(Rₚ) = R_f + [(E(Rₘ) − R_f) ÷ σₘ] × σₚ`, `資本市場線`, `Capital market line`],
        ['ul', [`<b>貸出組合</b>：位於市場組合 M 的左方，部分資金投資於無風險資產，即借錢給政府或其他借款人。`,
                `<b>借入組合</b>：位於 M 的右方，以無風險利率借入資金，投資超過 100% 於市場組合，回報和風險都放大。`],
               [`<b>Lending portfolios</b>: to the left of the market portfolio M, with part of the money in the risk-free asset, that is, lent to the government or other borrowers.`,
                `<b>Borrowing portfolios</b>: to the right of M, borrowing at the risk-free rate to put more than 100% in the market portfolio, which magnifies both return and risk.`]],
        ['ex', `例子：貸出、借入和較高的借款利率`, `Example: lending, borrowing and a higher borrowing rate`,
              `無風險利率 3%，市場組合預期回報 9%、標準差 16%，資本市場線的斜率 = (9 − 3) ÷ 16 = 0.375。投資 60% 於市場組合：預期回報 = 3 + 0.6 × 6 = 6.6%，標準差 = 0.6 × 16 = 9.6%。以 3% 借入一半資金、投資 150%：預期回報 = 3 + 1.5 × 6 = 12%，標準差 24%。如果借款利率是 5%，預期回報只有 1.5 × 9 − 0.5 × 5 = 11%，M 之後的斜率降至 (9 − 5) ÷ 16 = 0.25，資本市場線在 M 點轉折，變得較平。`,
              `The risk-free rate is 3%, and the market portfolio has an expected return of 9% and standard deviation of 16%, so the CML's slope = (9 − 3) ÷ 16 = 0.375. With 60% in the market portfolio: expected return = 3 + 0.6 × 6 = 6.6% and standard deviation = 0.6 × 16 = 9.6%. Borrowing half as much again at 3% to invest 150%: expected return = 3 + 1.5 × 6 = 12%, standard deviation 24%. If the borrowing rate is 5%, the expected return is only 1.5 × 9 − 0.5 × 5 = 11%, and the slope beyond M falls to (9 − 5) ÷ 16 = 0.25: the CML bends at M and becomes flatter.`],
        ['w', 'cml', {}],
        ['p', `持有代表市場組合的指數基金，再按自己的風險厭惡程度在資本市場線上選擇位置，是一種<b>被動</b>策略。<b>主動</b>投資經理則根據自己的預期，嘗試建構比市場組合更好的風險組合；他們的預期與市場的共識不同，才有理由偏離市場組合。`,
              `Holding an index fund that stands in for the market portfolio, and choosing a point on the CML to suit one's risk aversion, is a <b>passive</b> strategy. <b>Active</b> managers act on their own expectations and try to build a better risky portfolio than the market's; only expectations that differ from the market consensus justify departing from the market portfolio.`],
        ['key', `無風險資產與風險組合的組合落在一條直線上。預期相同時，所有投資者持有市場組合，經過它的資本配置線就是資本市場線，斜率是市場的夏普比率。M 左方是貸出組合，右方是借入組合；借款利率較高時，資本市場線在 M 之後變得較平。`,
                `Mixes of the risk-free asset and a risky portfolio lie on a straight line. With the same expectations, everyone holds the market portfolio, and the capital allocation line through it is the capital market line, whose slope is the market's Sharpe ratio. Left of M are lending portfolios and right of M borrowing portfolios; a higher borrowing rate makes the CML flatter beyond M.`]
      ]
    },
    {
      id: 'l2',
      title: [`系統性風險、回報生成模型與貝他`, `Systematic risk, return-generating models and beta`],
      blocks: [
        ['p', `資產的總風險可以分為兩部分。<b>系統性風險</b>（市場風險）來自影響整體經濟的因素，例如利率、通脹、經濟衰退和戰爭，無法以分散投資消除。<b>非系統性風險</b>（獨有風險）只影響個別公司或行業，例如行政總裁離職、廠房失火或輸掉官司，可以透過持有多項資產分散掉。`,
              `An asset's total risk has two parts. <b>Systematic risk</b> (market risk) comes from factors that affect the whole economy, such as interest rates, inflation, recessions and wars, and cannot be removed by diversifying. <b>Nonsystematic risk</b> (unique risk) affects only an individual company or industry, such as a chief executive leaving, a factory fire or a lost lawsuit, and can be diversified away by holding many assets.`],
        ['p', `既然投資者可以幾乎不花成本就消除非系統性風險，市場就不會為這部分風險提供額外回報；只有不能分散的系統性風險才獲得補償。所以兩項總風險相同的資產，如果系統性風險不同，預期回報亦會不同。`,
              `Because investors can remove nonsystematic risk at almost no cost, the market pays no extra return for bearing it; only systematic risk, which cannot be diversified away, is rewarded. So two assets with the same total risk can have different expected returns if their systematic risk differs.`],
        ['h3', `回報生成模型`, `Return-generating models`],
        ['p', `回報生成模型以一個或多個因素估計資產的回報。<b>多因素模型</b>的因素可以是宏觀經濟變數（例如經濟增長、通脹），基本面因素（例如市值大小、市賬率、盈利能力），或以統計方法從數據中找出的因素。常見例子是加入市場、規模和價值三個因素的模型，有些模型再加上動量。只用市場一個因素的就是單因素模型，最常用的是<b>市場模型</b>。`,
              `A return-generating model estimates an asset's return from one or more factors. The factors in a <b>multifactor model</b> can be macroeconomic variables (such as economic growth or inflation), fundamental factors (such as size, price-to-book or profitability), or factors found in the data by statistical methods. A common example uses three factors, market, size and value, and some models add momentum. A model with the market as its only factor is a single-factor model, and the most widely used is the <b>market model</b>.`],
        ['f', `Rᵢ = αᵢ + βᵢ Rₘ + eᵢ；σᵢ² = βᵢ² σₘ² + σₑ²；Cov(Rᵢ, Rⱼ) = βᵢ βⱼ σₘ²`, `市場模型：總方差 = 系統性方差 + 非系統性方差`, `Market model: total variance = systematic variance + nonsystematic variance`],
        ['f', `βᵢ = Cov(Rᵢ, Rₘ) ÷ σₘ² = ρᵢ,ₘ σᵢ ÷ σₘ`, `貝他：資產回報對市場回報的敏感度`, `Beta: the sensitivity of an asset's return to the market's`],
        ['ex', `例子：計算貝他和分拆風險`, `Example: calculating beta and splitting risk`,
              `一隻股票與市場的相關係數 0.6，標準差 30%，市場標準差 16%。貝他 = 0.6 × 30 ÷ 16 = 1.125。系統性方差 = (1.125 × 16)² = 324，總方差 = 30² = 900，系統性風險佔 36%（剛好等於 ρ²），其餘 64% 是可以分散的非系統性風險。這隻股票的總風險接近市場的兩倍，但系統性風險只比市場略高，所以它要求的回報只比市場略高。`,
              `A stock has a correlation of 0.6 with the market and a standard deviation of 30%, and the market's standard deviation is 16%. Beta = 0.6 × 30 ÷ 16 = 1.125. Systematic variance = (1.125 × 16)² = 324 and total variance = 30² = 900, so systematic risk is 36% (exactly ρ²) and the other 64% is diversifiable nonsystematic risk. The stock's total risk is almost twice the market's, but its systematic risk is only a little higher, so its required return is only a little above the market's.`],
        ['w', 'beta', {}],
        ['p', `實務上，貝他通常以迴歸估計：把股票的超額回報（例如過去 60 個月）對市場的超額回報作迴歸，斜率就是貝他。市場組合的貝他是 1，無風險資產是 0；按市值加權，所有股票的平均貝他是 1。組合的貝他是各資產貝他的加權平均。貝他亦可以是負數，即資產傾向與市場反方向變動，但這種資產很少見。`,
              `In practice, beta is usually estimated by regression: regress the stock's excess returns (say, over the past 60 months) on the market's excess returns, and the slope is beta. The market portfolio has a beta of 1 and the risk-free asset 0; weighted by market value, the average beta of all shares is 1. A portfolio's beta is the weighted average of its assets' betas. Beta can be negative, meaning the asset tends to move against the market, but such assets are rare.`],
        ['dev', `計算組合貝他時，衍生工具要按名義本金計入。收取一份名義本金 1,000 萬元、參考指數貝他為 1 的總回報掉期，等於增加 1,000 萬元的市場風險，即使沒有投入現金；支付方則減少同等的風險。只按現金持倉計算，會低估槓桿組合的貝他。`,
               `When calculating a portfolio's beta, derivatives count at their notional amount. Receiving a total return swap with $10 million notional on an index with a beta of 1 adds $10 million of market exposure even though no cash is invested, and the payer's exposure falls by the same amount. Counting only cash holdings understates a leveraged portfolio's beta.`],
        ['key', `總風險 = 系統性風險 + 非系統性風險；非系統性風險可以分散，所以沒有額外回報。回報生成模型以因素估計回報，市場模型只用市場一個因素。貝他 = Cov ÷ σₘ² = ρσᵢ ÷ σₘ；系統性風險佔總方差的比例是 ρ²。`,
                `Total risk = systematic risk + nonsystematic risk; nonsystematic risk can be diversified away, so it earns no extra return. Return-generating models estimate returns from factors; the market model uses the market as its only factor. Beta = Cov ÷ σₘ² = ρσᵢ ÷ σₘ, and systematic risk is a ρ² share of total variance.`]
      ]
    },
    {
      id: 'l3',
      title: [`CAPM、證券市場線與表現評估`, `CAPM, the security market line and performance evaluation`],
      blocks: [
        ['p', `資本資產定價模型（CAPM）建基於一系列簡化的假設：投資者都厭惡風險、追求最高效用而且理性；市場沒有交易成本和稅；所有投資者的投資期相同（單一期間），對資產的預期亦相同；投資可以無限分割；每個投資者都只是價格接受者。這些假設並不真實，但模型簡單而直觀，至今仍被廣泛使用。`,
              `The capital asset pricing model (CAPM) rests on a set of simplifying assumptions: investors are risk-averse, utility-maximising and rational; markets have no transaction costs or taxes; all investors share the same single-period horizon and the same expectations about assets; investments are infinitely divisible; and every investor is a price taker. The assumptions are unrealistic, but the model is simple and intuitive and is still widely used.`],
        ['f', `E(Rᵢ) = R_f + βᵢ [E(Rₘ) − R_f]`, `資本資產定價模型：要求回報 = 無風險利率 + 貝他 × 市場風險溢價`, `CAPM: required return = risk-free rate + beta × market risk premium`],
        ['p', `把 CAPM 畫在以貝他為橫軸、預期回報為縱軸的圖上，就是<b>證券市場線</b>（SML），斜率是市場風險溢價。定價合理的資產都應該在證券市場線上。分析員預期的回報高於證券市場線（即在線之上）的資產被低估，應該買入；低於證券市場線的資產被高估。`,
              `Plotting the CAPM with beta across and expected return up gives the <b>security market line</b> (SML), whose slope is the market risk premium. Every fairly priced asset should sit on the SML. An asset whose expected return, as forecast by an analyst, is above the SML is undervalued and worth buying; one below the SML is overvalued.`],
        ['tbl', {
          head: [[``, ``], [`資本市場線（CML）`, `Capital market line (CML)`], [`證券市場線（SML）`, `Security market line (SML)`]],
          rows: [
            [[`風險量度`, `Measure of risk`], [`總風險（標準差）`, `Total risk (standard deviation)`], [`系統性風險（貝他）`, `Systematic risk (beta)`]],
            [[`適用於`, `Applies to`], [`有效組合，即無風險資產與市場組合的組合`, `Efficient portfolios: mixes of the risk-free asset and the market portfolio`], [`任何證券或組合，不論是否有效`, `Any security or portfolio, efficient or not`]],
            [[`斜率`, `Slope`], [`市場的夏普比率`, `The market's Sharpe ratio`], [`市場風險溢價`, `The market risk premium`]]
          ]
        }],
        ['ex', `例子：以 CAPM 判斷估值`, `Example: judging value with the CAPM`,
              `無風險利率 3%，市場預期回報 8%，一隻股票的貝他 1.3。CAPM 要求回報 = 3 + 1.3 × 5 = 9.5%。如果分析員預期這隻股票的回報是 11%，它位於證券市場線之上 1.5 個百分點，屬於被低估；如果預期只有 8%，就位於線下，屬於被高估。`,
              `The risk-free rate is 3%, the market's expected return 8% and a stock's beta 1.3. The CAPM required return = 3 + 1.3 × 5 = 9.5%. If an analyst expects the stock to return 11%, it sits 1.5 percentage points above the SML and is undervalued; if the analyst expects only 8%, it sits below the line and is overvalued.`],
        ['p', `CAPM 的應用包括：估計公司的股權成本，作為資本預算中風險相若的項目的貼現率；評估組合表現，例如計算詹森阿爾法；挑選證券，比較分析員的預期回報與證券市場線；以及建構組合，例如把組合的貝他調整至目標水平。`,
              `Uses of the CAPM include estimating a company's cost of equity as the discount rate for projects of similar risk in capital budgeting; evaluating portfolio performance, for example with Jensen's alpha; selecting securities by comparing analysts' expected returns with the SML; and building portfolios, for example by setting a portfolio's beta at a target level.`],
        ['h3', `經風險調整的表現量度`, `Risk-adjusted performance measures`],
        ['f', [`夏普比率 = (Rₚ − R_f) ÷ σₚ；特雷諾比率 = (Rₚ − R_f) ÷ βₚ`, `Sharpe ratio = (Rₚ − R_f) ÷ σₚ; Treynor ratio = (Rₚ − R_f) ÷ βₚ`], `每單位總風險和每單位系統性風險的超額回報`, `Excess return per unit of total risk and per unit of systematic risk`],
        ['f', [`M² = R_f + (Rₚ − R_f) × σₘ ÷ σₚ；詹森阿爾法 αₚ = Rₚ − [R_f + βₚ(Rₘ − R_f)]`, `M² = R_f + (Rₚ − R_f) × σₘ ÷ σₚ; Jensen's alpha αₚ = Rₚ − [R_f + βₚ(Rₘ − R_f)]`], `M²：調整至市場風險後的回報；詹森阿爾法：高於 CAPM 要求回報的部分`, `M²: return scaled to the market's risk; Jensen's alpha: return above the CAPM requirement`],
        ['p', `夏普比率和 M² 以總風險為基礎，適合評估代表投資者全部資產、未充分分散的組合；M² 的排名與夏普比率相同，但以百分比表示，可以直接與市場回報比較。特雷諾比率和詹森阿爾法以系統性風險為基礎，適合評估已充分分散、或只是大組合一部分的組合。`,
              `The Sharpe ratio and M² are based on total risk and suit a portfolio that is all of an investor's wealth and is not fully diversified; M² ranks portfolios the same way as the Sharpe ratio but is expressed as a percentage that can be compared directly with the market's return. The Treynor ratio and Jensen's alpha are based on systematic risk and suit a portfolio that is well diversified or is only part of a larger portfolio.`],
        ['ex', `例子：四個量度`, `Example: four measures`,
              `基金回報 12%、標準差 20%、貝他 1.2；市場回報 9%、標準差 15%；無風險利率 3%。夏普比率：基金 9 ÷ 20 = 0.45，市場 6 ÷ 15 = 0.40。特雷諾比率：基金 9 ÷ 1.2 = 7.5%，市場 6%。M² = 3 + 0.45 × 15 = 9.75%，比市場高 0.75 個百分點。詹森阿爾法 = 12 − (3 + 1.2 × 6) = 1.8%。四個量度都顯示基金經風險調整後跑贏市場。`,
              `A fund returned 12% with a standard deviation of 20% and beta of 1.2; the market returned 9% with a standard deviation of 15%; the risk-free rate is 3%. Sharpe ratio: fund 9 ÷ 20 = 0.45, market 6 ÷ 15 = 0.40. Treynor ratio: fund 9 ÷ 1.2 = 7.5%, market 6%. M² = 3 + 0.45 × 15 = 9.75%, 0.75 percentage points above the market. Jensen's alpha = 12 − (3 + 1.2 × 6) = 1.8%. All four measures show the fund beating the market after adjusting for risk.`],
        ['w', 'ratios', { rp: 12, sp: 20, bp: 1.2, rb: 9, sb: 15, rf: 3, te: 6 }],
        ['ca', `加拿大的分析員通常以 S&amp;P/TSX 綜合指數代表市場組合，以加拿大國庫券或政府債券孳息作為無風險利率。同一隻股票對加拿大指數和對全球指數計算的貝他可以相差不少；市場組合本身無法觀察，選擇哪個指數作代表，會影響貝他、要求回報和阿爾法的結果。`,
               `Canadian analysts usually use the S&amp;P/TSX Composite to stand in for the market portfolio and Government of Canada Treasury bill or bond yields as the risk-free rate. A stock's beta measured against a Canadian index can differ a lot from its beta against a global index; since the true market portfolio cannot be observed, the choice of index affects the beta, the required return and the alpha.`],
        ['key', `CAPM：E(Rᵢ) = R_f + βᵢ[E(Rₘ) − R_f]。證券市場線以貝他量度風險，適用於所有資產；資本市場線以標準差量度風險，只適用於有效組合。在證券市場線之上的資產被低估。夏普比率和 M² 用總風險，特雷諾比率和詹森阿爾法用系統性風險。`,
                `CAPM: E(Rᵢ) = R_f + βᵢ[E(Rₘ) − R_f]. The SML measures risk by beta and applies to every asset; the CML measures risk by standard deviation and applies only to efficient portfolios. Assets above the SML are undervalued. The Sharpe ratio and M² use total risk; the Treynor ratio and Jensen's alpha use systematic risk.`]
      ]
    }
  ],
  quiz: [
    [`哪些組合位於資本市場線上？`, `Which portfolios lie on the capital market line?`,
      [[`無風險資產與市場組合的各種組合`, `Mixes of the risk-free asset and the market portfolio`], [`有效前緣上所有的風險資產組合`, `Every risky portfolio on the efficient frontier`], [`所有定價合理的個別證券`, `Every fairly priced individual security`]], 0,
      `資本市場線是經過市場組合的資本配置線；定價合理的個別證券位於證券市場線，而不是資本市場線上。`, `The CML is the capital allocation line through the market portfolio; fairly priced individual securities lie on the security market line, not the CML.`],
    [`無風險利率 4%，市場組合預期回報 10%。投資者以無風險利率借款，投資 150% 於市場組合。組合的預期回報是多少？`, `The risk-free rate is 4% and the market portfolio's expected return is 10%. An investor borrows at the risk-free rate to put 150% in the market portfolio. What is the expected return?`,
      [[`13.0%`, `13.0%`], [`15.0%`, `15.0%`], [`10.0%`, `10.0%`]], 0,
      `4 + 1.5 × (10 − 4) = 13%，即 1.5 × 10 − 0.5 × 4。15% 漏了借款成本。`, `4 + 1.5 × (10 − 4) = 13%, which is 1.5 × 10 − 0.5 × 4. 15% ignores the cost of borrowing.`],
    [`為甚麼市場不會為非系統性風險提供額外回報？`, `Why does the market not pay extra return for nonsystematic risk?`,
      [[`投資者可以透過分散投資幾乎無成本地消除它`, `Investors can remove it almost free by diversifying`], [`非系統性風險通常比系統性風險小得多`, `It is usually much smaller than systematic risk`], [`非系統性風險無法以任何方法量度出來`, `There is no way to measure nonsystematic risk`]], 0,
      `可以免費消除的風險不需要補償；只有不能分散的系統性風險才獲得回報。`, `Risk that can be removed for free needs no reward; only systematic risk, which cannot be diversified, is paid for.`],
    [`一隻股票與市場的相關係數 0.5，標準差 24%；市場標準差 15%。這隻股票的貝他是多少？`, `A stock has a correlation of 0.5 with the market and a standard deviation of 24%; the market's standard deviation is 15%. What is the stock's beta?`,
      [[`0.80`, `0.80`], [`1.60`, `1.60`], [`0.31`, `0.31`]], 0,
      `β = ρσᵢ ÷ σₘ = 0.5 × 24 ÷ 15 = 0.80。1.60 漏了相關係數，0.31 把兩個標準差倒轉了。`, `β = ρσᵢ ÷ σₘ = 0.5 × 24 ÷ 15 = 0.80. 1.60 leaves out the correlation, and 0.31 has the two standard deviations the wrong way round.`],
    [`無風險利率 2%，市場預期回報 8%，股票的貝他 1.5。按 CAPM，這隻股票的要求回報是多少？`, `The risk-free rate is 2%, the market's expected return is 8% and a stock's beta is 1.5. What is its required return under the CAPM?`,
      [[`11.0%`, `11.0%`], [`12.0%`, `12.0%`], [`14.0%`, `14.0%`]], 0,
      `2 + 1.5 × (8 − 2) = 11%。12% 是 1.5 × 8，14% 把整個市場回報當作風險溢價。`, `2 + 1.5 × (8 − 2) = 11%. 12% is 1.5 × 8, and 14% treats the whole market return as the risk premium.`],
    [`分析員預期一隻股票的回報高於證券市場線所示的要求回報。這隻股票應被視為：`, `An analyst expects a stock to return more than the required return shown by the security market line. The stock should be seen as:`,
      [[`被低估，值得買入`, `Undervalued and worth buying`], [`被高估，應該賣出`, `Overvalued and worth selling`], [`定價合理，不用行動`, `Fairly priced, no action`]], 0,
      `預期回報高於要求回報，即位於證券市場線之上，代表價格偏低。`, `An expected return above the required return puts the stock above the SML, which means its price is too low.`],
    [`評估一個已充分分散、只是大組合一部分的基金，最適合用哪個量度？`, `Which measure best suits a fund that is well diversified and is only part of a larger portfolio?`,
      [[`特雷諾比率`, `Treynor ratio`], [`夏普比率`, `Sharpe ratio`], [`M²`, `M²`]], 0,
      `已充分分散的組合，重要的是系統性風險，特雷諾比率以貝他量度風險；夏普比率和 M² 以總風險量度。`, `For a well-diversified portfolio what matters is systematic risk, which the Treynor ratio measures with beta; the Sharpe ratio and M² use total risk.`],
    [`組合回報 10%、貝他 1.2；市場回報 8%；無風險利率 3%。詹森阿爾法是多少？`, `A portfolio returned 10% with a beta of 1.2; the market returned 8%; the risk-free rate is 3%. What is Jensen's alpha?`,
      [[`+1.0%`, `+1.0%`], [`+2.0%`, `+2.0%`], [`−2.6%`, `−2.6%`]], 0,
      `α = 10 − [3 + 1.2 × (8 − 3)] = 10 − 9 = 1.0%。+2.0% 只是組合與市場的回報差；−2.6% 誤把市場回報乘以貝他再加無風險利率。`, `α = 10 − [3 + 1.2 × (8 − 3)] = 10 − 9 = 1.0%. +2.0% is just the gap between the portfolio's and the market's return; −2.6% wrongly multiplies the market return by beta and adds the risk-free rate.`]
  ],
  terms: [
    [`市場組合`, `Market portfolio`, `按市值加權、包含所有風險資產的組合；實務上以廣泛的指數代表。`, `The portfolio of all risky assets weighted by market value; in practice a broad index stands in for it.`],
    [`資本市場線`, `Capital market line (CML)`, `經過市場組合的資本配置線，斜率是市場的夏普比率，只適用於有效組合。`, `The capital allocation line through the market portfolio, with the market's Sharpe ratio as its slope; it applies only to efficient portfolios.`],
    [`借入組合`, `Borrowing portfolio`, `以借入的資金投資超過 100% 於市場組合的組合，位於資本市場線上市場組合的右方。`, `A portfolio that borrows to put more than 100% in the market portfolio, lying to the right of the market portfolio on the CML.`],
    [`系統性風險`, `Systematic risk`, `影響整體市場、不能以分散投資消除的風險，以貝他量度。`, `Risk that affects the whole market and cannot be diversified away, measured by beta.`],
    [`非系統性風險`, `Nonsystematic risk`, `只影響個別公司或行業、可以透過分散投資消除的風險，市場不會為它提供額外回報。`, `Risk specific to a company or industry that diversification can remove; the market pays no extra return for it.`],
    [`回報生成模型`, `Return-generating model`, `以一個或多個因素（例如市場、規模、價值）估計資產回報的模型。`, `A model that estimates an asset's return from one or more factors, such as market, size and value.`],
    [`市場模型`, `Market model`, `以市場回報為唯一因素的單因素模型：Rᵢ = αᵢ + βᵢRₘ + eᵢ。`, `A single-factor model with the market return as its only factor: Rᵢ = αᵢ + βᵢRₘ + eᵢ.`],
    [`貝他`, `Beta`, `資產回報對市場回報的敏感度，等於協方差除以市場方差；市場的貝他是 1。`, `The sensitivity of an asset's return to the market's, equal to the covariance divided by the market variance; the market's beta is 1.`],
    [`資本資產定價模型`, `Capital asset pricing model (CAPM)`, `要求回報 = 無風險利率 + 貝他 × 市場風險溢價。`, `Required return = risk-free rate + beta × market risk premium.`],
    [`證券市場線`, `Security market line (SML)`, `以貝他為橫軸的 CAPM 圖線；定價合理的資產都在線上，線上方的資產被低估。`, `The CAPM drawn against beta; fairly priced assets lie on it and assets above it are undervalued.`],
    [`市場風險溢價`, `Market risk premium`, `市場預期回報減無風險利率，即證券市場線的斜率。`, `The market's expected return minus the risk-free rate: the slope of the SML.`],
    [`特雷諾比率`, `Treynor ratio`, `超額回報除以貝他，即每單位系統性風險的超額回報。`, `Excess return divided by beta: excess return per unit of systematic risk.`],
    [`M²`, `M²`, `把組合的風險調整至與市場相同後的回報，排名與夏普比率一致。`, `A portfolio's return scaled to the market's level of risk; it ranks portfolios the same way as the Sharpe ratio.`],
    [`詹森阿爾法`, `Jensen's alpha`, `組合實際回報減 CAPM 要求回報；正數代表經系統性風險調整後跑贏。`, `A portfolio's actual return minus its CAPM required return; a positive value means outperformance after adjusting for systematic risk.`]
  ]
});
