/* CFA Level I · Equities · LM12 — The Capital Asset Pricing Model, Market Model, and Other Factor-Based Equity Models (original content) */
IF.addModule({
  id: 'eq12',
  intro: [
    `估值需要一個要求回報率，而要求回報率取決於股票承擔的風險。本單元以資本資產定價模型（CAPM）估計股本的要求回報率，說明怎樣以市場模型的迴歸估計 beta，最後介紹套利定價理論和多因子模型，以及它們在股票投資中的用途。`,
    `Valuation needs a required return, and the required return depends on the risk a share carries. This module estimates the required return on equity with the capital asset pricing model (CAPM), shows how to estimate beta with a market model regression, and closes with arbitrage pricing theory, multifactor models and their uses in equity investing.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`以 CAPM 估計要求回報率`, `Estimating the required return with the CAPM`],
      blocks: [
        ['f', `E(Rᵢ) = r<sub>f</sub> + βᵢ × [E(R<sub>m</sub>) − r<sub>f</sub>]`, `資本資產定價模型`, `Capital asset pricing model`],
        ['p', `CAPM 認為，投資者只會因為承擔不能分散的系統性風險（以 beta 量度）而得到補償。股票的要求回報率等於無風險利率，加上 beta 乘以股權風險溢價（equity risk premium，市場預期回報減無風險利率）。`,
              `The CAPM holds that investors are rewarded only for systematic risk that cannot be diversified away, measured by beta. A share's required return equals the risk-free rate plus beta times the equity risk premium (the market's expected return minus the risk-free rate).`],
        ['ul', [`<b>無風險利率</b>：通常用政府債券的孳息率，貨幣和年期要與現金流配合，例如以加元估值時用加拿大政府債券。`,
                `<b>股權風險溢價</b>：可以由歷史的股票超額回報估計，也可以由現時的股價和預期增長反推（前瞻估計）；兩種方法的結果可以相差不少。`,
                `<b>Beta</b>：股票回報相對市場回報的敏感度，βᵢ = Cov(Rᵢ, R<sub>m</sub>) ÷ Var(R<sub>m</sub>)。beta 大於 1 的股票比市場波動更大。`],
               [`<b>Risk-free rate</b>: usually a government bond yield, matched in currency and horizon to the cash flows, such as Government of Canada bonds when valuing in Canadian dollars.`,
                `<b>Equity risk premium</b>: estimated from historical excess equity returns, or backed out of current prices and expected growth (a forward-looking estimate); the two can differ noticeably.`,
                `<b>Beta</b>: the share's sensitivity to market returns, βᵢ = Cov(Rᵢ, R<sub>m</sub>) ÷ Var(R<sub>m</sub>). A beta above 1 means more volatile than the market.`]],
        ['ex', `例子：要求回報率`, `Example: the required return`,
              `無風險利率 3.5%，股權風險溢價 5%，股票的 beta 是 1.2。要求回報率 = 3.5% + 1.2 × 5% = 9.5%。如果分析員根據預測估計這隻股票的預期回報是 11%，高於要求回報率，股票在證券市場線之上，可能被低估（阿爾法為正）。`,
              `The risk-free rate is 3.5%, the equity risk premium 5% and the share's beta 1.2. Required return = 3.5% + 1.2 × 5% = 9.5%. If the analyst's forecasts imply an expected return of 11%, above the required return, the share plots above the security market line and may be undervalued (positive alpha).`],
        ['w', 'capm', { rf: 3.5, rm: 8.5, beta: 1.2, r: 11 }],
        ['key', `CAPM：要求回報率 = 無風險利率 + beta × 股權風險溢價。無風險利率要配合貨幣和年期；股權風險溢價可以用歷史或前瞻方法估計；beta 量度系統性風險。預期回報高於要求回報率代表可能被低估。`,
                `CAPM: required return = risk-free rate + beta × equity risk premium. Match the risk-free rate to currency and horizon; estimate the premium historically or forward-looking; beta measures systematic risk. An expected return above the required return suggests undervaluation.`]
      ]
    },
    {
      id: 'l2',
      title: [`市場模型和估計 beta`, `The market model and estimating beta`],
      blocks: [
        ['f', `Rᵢ = αᵢ + βᵢ × R<sub>m</sub> + εᵢ`, `市場模型`, `The market model`],
        ['p', `市場模型以迴歸描述股票回報與市場回報的關係：斜率 βᵢ 就是 beta，截距 αᵢ 是與市場無關的平均回報，誤差 εᵢ 代表公司特有的風險。實務上，分析員常以過去 60 個月或 104 星期的回報作迴歸。估計結果取決於所選的市場指數、期間長短和回報頻率，所以不同資料來源的 beta 可以不同。`,
              `The market model describes, by regression, how a share's returns relate to the market's: the slope βᵢ is beta, the intercept αᵢ is the average return unrelated to the market, and the error εᵢ is company-specific risk. In practice analysts often regress 60 months or 104 weeks of returns. The estimate depends on the index, period and return frequency chosen, so betas from different sources can differ.`],
        ['p', `下面的例子是一隻防守性股票十二個月的超額回報。迴歸得出的 beta 約 0.62，R² 約 0.93，即大部分波動來自市場。由於歷史 beta 有向 1 回歸的傾向，有些機構會使用調整 beta：0.62 × 2/3 + 1 × 1/3 ≈ 0.75。`,
              `The example below uses twelve months of excess returns for a defensive stock. The regression beta is about 0.62 with an R² of about 0.93, so most of its movement comes from the market. Because historical betas tend to drift towards 1, some providers use an adjusted beta: 0.62 × 2/3 + 1 × 1/3 ≈ 0.75.`],
        ['w', 'pairs', { mode: 'reg', capm: true, x: [2.0, -1.5, 3.1, 0.6, -4.0, 1.8, 2.4, -0.9, 4.6, 1.1, -2.2, 0.7], y: [1.7, -1.1, 2.6, 0.0, -2.0, 1.7, 1.1, 0.0, 2.8, 1.5, -1.4, 0.7], xn: [`市場每月超額回報 %`, `Market monthly excess return %`], yn: [`股票每月超額回報 %`, `Stock monthly excess return %`], x0: 1 }],
        ['p', `沒有足夠交易紀錄的公司（例如新上市或私人公司），可以參考業務相似的上市公司的 beta。由於 beta 也受財務槓桿影響，要先去除同業的槓桿影響，再按目標公司的資本結構重新加上。`,
              `For companies without enough trading history, such as new listings or private firms, analysts use betas of listed companies with similar businesses. Since beta also reflects financial leverage, they first strip out the peers' leverage and then re-apply the target's capital structure.`],
        ['key', `市場模型 Rᵢ = αᵢ + βᵢR<sub>m</sub> + εᵢ，以迴歸估計 beta；結果受指數、期間和頻率影響。歷史 beta 會向 1 回歸，可以使用調整 beta；沒有交易紀錄的公司可以參考同業 beta，並按槓桿調整。`,
                `The market model Rᵢ = αᵢ + βᵢR<sub>m</sub> + εᵢ estimates beta by regression, sensitive to the index, period and frequency. Historical betas drift towards 1, so adjusted betas are used; firms without trading history borrow peers' betas, adjusted for leverage.`]
      ]
    },
    {
      id: 'l3',
      title: [`套利定價理論和多因子模型`, `Arbitrage pricing theory and multifactor models`],
      blocks: [
        ['f', `E(Rᵢ) = r<sub>f</sub> + β<sub>i,1</sub>λ₁ + β<sub>i,2</sub>λ₂ + … + β<sub>i,k</sub>λ<sub>k</sub>`, `套利定價理論`, `Arbitrage pricing theory`],
        ['p', `套利定價理論（arbitrage pricing theory，APT）認為，預期回報由多個系統性風險因子決定：每個因子有一個風險溢價 λ，股票對每個因子有一個敏感度 β。APT 的假設比 CAPM 少：它不要求市場組合，只要求回報可以用因子模型描述、投資者可以分散公司特有的風險，以及市場上沒有套利機會。缺點是理論本身沒有指出因子是甚麼。`,
              `Arbitrage pricing theory (APT) says expected returns are set by several systematic risk factors: each factor carries a risk premium λ and each share a sensitivity β to it. APT assumes less than the CAPM: no market portfolio is needed, only that returns follow a factor model, company-specific risk can be diversified and there are no arbitrage opportunities. Its drawback is that the theory does not say what the factors are.`],
        ['tbl', {
          head: [[`類型`, `Type`], [`因子的例子`, `Example factors`]],
          rows: [
            [[`宏觀經濟因子模型`, `Macroeconomic factor models`], [`經濟增長、通脹、利率和信貸息差的意外變化`, `Surprises in growth, inflation, interest rates and credit spreads`]],
            [[`基本因子模型`, `Fundamental factor models`], [`規模（小型股減大型股，SMB）、價值（高帳面市值比減低，HML）、動量、盈利能力、投資和低波動`, `Size (small minus big, SMB), value (high minus low book-to-market, HML), momentum, profitability, investment and low volatility`]],
            [[`統計因子模型`, `Statistical factor models`], [`由歷史回報以統計方法找出的因子，未必有經濟意義`, `Factors extracted statistically from past returns, not always economically meaningful`]]
          ]
        }],
        ['p', `Fama–French 三因子模型以市場、規模和價值三個因子解釋股票回報；Carhart 再加入動量因子；Fama–French 五因子模型則加入盈利能力和投資兩個因子。多因子模型在股票投資中有幾個用途：比單一的 beta 更能解釋回報；分析組合承擔了哪些因子風險；評估基金經理的阿爾法是否只是因子帶來的回報；以及按因子建構組合（因子投資，或稱 smart beta）。`,
              `The Fama–French three-factor model explains returns with market, size and value factors; Carhart adds momentum; the Fama–French five-factor model adds profitability and investment. Multifactor models matter in equity investing because they explain returns better than a single beta, show which factor risks a portfolio carries, reveal whether a manager's alpha is really just factor exposure, and support building portfolios around factors (factor investing, or smart beta).`],
        ['w', 'mfac', { rf: 3, factors: [{ n: ['市場', 'Market'], b: 1.1, lam: 5 }, { n: ['規模（小減大）', 'Size (small minus big)'], b: 0.4, lam: 2 }, { n: ['價值（高減低）', 'Value (high minus low)'], b: -0.2, lam: 3 }] }],
        ['key', `APT：預期回報 = 無風險利率 + 各因子的敏感度 × 因子溢價，假設比 CAPM 少但沒有指出因子。多因子模型分為宏觀經濟、基本和統計三類，用於解釋回報、分析風險、評估阿爾法和因子投資。`,
                `APT: expected return = risk-free rate + sum of factor sensitivities × factor premiums, with fewer assumptions than the CAPM but no named factors. Multifactor models are macroeconomic, fundamental or statistical, and are used to explain returns, analyse risk, assess alpha and invest by factor.`]
      ]
    }
  ],
  quiz: [
    [`無風險利率 3%、股權風險溢價 6%、beta 0.8。按 CAPM，要求回報率是多少？`, `The risk-free rate is 3%, the equity risk premium 6% and beta 0.8. What is the CAPM required return?`,
      [[`7.8%`, `7.8%`], [`8.4%`, `8.4%`], [`9.0%`, `9.0%`]], 0,
      `3% + 0.8 × 6% = 7.8%。`, `3% + 0.8 × 6% = 7.8%.`],
    [`按 CAPM，投資者會因承擔哪一種風險而得到補償？`, `Under the CAPM, which risk earns investors a reward?`,
      [[`公司特有的風險`, `Company-specific risk`], [`系統性風險`, `Systematic risk`], [`總風險`, `Total risk`]], 1,
      `公司特有的風險可以透過分散投資消除。`, `Company-specific risk can be diversified away.`],
    [`以加元為一間加拿大公司估值，無風險利率應該用甚麼？`, `When valuing a Canadian company in Canadian dollars, which risk-free rate fits?`,
      [[`美國國庫券孳息率`, `US Treasury yields`], [`公司債券孳息率`, `Corporate bond yields`], [`加拿大政府債券孳息率`, `Government of Canada bond yields`]], 2,
      `貨幣和年期要與現金流配合。`, `Match currency and horizon to the cash flows.`],
    [`市場模型中，迴歸的斜率代表甚麼？`, `In the market model, what does the regression slope represent?`,
      [[`Beta`, `Beta`], [`阿爾法`, `Alpha`], [`R²`, `R-squared`]], 0,
      `截距是阿爾法，誤差代表公司特有的風險。`, `The intercept is alpha; the error is company-specific risk.`],
    [`歷史 beta 為 1.5。按「2/3 原始 beta + 1/3 × 1」的方法，調整 beta 是多少？`, `A historical beta is 1.5. Using 2/3 of raw beta plus 1/3 of 1, what is the adjusted beta?`,
      [[`1.50`, `1.50`], [`1.33`, `1.33`], [`1.17`, `1.17`]], 1,
      `1.5 × 2/3 + 1/3 = 1.33。`, `1.5 × 2/3 + 1/3 = 1.33.`],
    [`APT 與 CAPM 相比，主要的不同是甚麼？`, `How does APT mainly differ from the CAPM?`,
      [[`APT 只有市場一個因子`, `APT uses only one market factor`], [`APT 一定要找出市場組合`, `APT must identify the market portfolio`], [`APT 容許多個未指明的因子`, `APT allows several unnamed factors`]], 2,
      `CAPM 只有市場一個因子。`, `The CAPM has only the market factor.`],
    [`無風險利率 2%，市場因子 β = 1.0、溢價 5%，規模因子 β = 0.5、溢價 2%。預期回報是多少？`, `The risk-free rate is 2%; market β = 1.0 with a 5% premium; size β = 0.5 with a 2% premium. What is the expected return?`,
      [[`8%`, `8%`], [`7%`, `7%`], [`9%`, `9%`]], 0,
      `2% + 1.0 × 5% + 0.5 × 2% = 8%。`, `2% + 1.0 × 5% + 0.5 × 2% = 8%.`],
    [`多因子模型可以幫助投資者評估甚麼？`, `What can multifactor models help investors assess?`,
      [[`公司採用的會計政策是否恰當`, `Whether accounting policies are sound`], [`經理的阿爾法是否只是因子回報`, `Whether a manager's alpha is factor return`], [`公司債券的違約機率有多高`, `How likely a corporate bond is to default`]], 1,
      `扣除因子回報後剩下的才是真正的阿爾法。`, `What remains after factor returns is the true alpha.`]
  ],
  terms: [
    [`資本資產定價模型`, `Capital asset pricing model (CAPM)`, `要求回報率 = 無風險利率 + beta × 股權風險溢價。`, `Required return = risk-free rate + beta × equity risk premium.`],
    [`股權風險溢價`, `Equity risk premium`, `市場預期回報減無風險利率。`, `The market's expected return minus the risk-free rate.`],
    [`Beta`, `Beta`, `股票回報相對市場回報的敏感度。`, `A share's sensitivity to market returns.`],
    [`系統性風險`, `Systematic risk`, `不能透過分散投資消除的市場風險。`, `Market risk that diversification cannot remove.`],
    [`市場模型`, `Market model`, `以市場回報迴歸股票回報的模型。`, `Regressing a share's returns on market returns.`],
    [`調整 beta`, `Adjusted beta`, `考慮 beta 向 1 回歸而調整的估計。`, `A beta estimate adjusted for drift towards 1.`],
    [`證券市場線`, `Security market line (SML)`, `CAPM 下要求回報率與 beta 的關係線。`, `The CAPM line relating required return to beta.`],
    [`套利定價理論`, `Arbitrage pricing theory (APT)`, `以多個因子解釋預期回報的理論。`, `A theory explaining expected returns with several factors.`],
    [`多因子模型`, `Multifactor model`, `以多個因子解釋回報的模型。`, `A model explaining returns with several factors.`],
    [`宏觀經濟因子模型`, `Macroeconomic factor model`, `以經濟變數的意外變化作因子的模型。`, `A model whose factors are surprises in economic variables.`],
    [`基本因子模型`, `Fundamental factor model`, `以公司特徵（例如規模和價值）作因子的模型。`, `A model whose factors are company traits such as size and value.`],
    [`因子投資`, `Factor investing`, `按因子建構組合的投資方法。`, `Building portfolios around factors.`]
  ]
});
