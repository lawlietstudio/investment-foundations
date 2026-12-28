/* CFA Level II · Portfolio Construction · LM4 — Using Multifactor Models (original content) */
IF.addModule({
  id: 'l2pc4',
  intro: [
    `市場風險不是唯一的風險來源。多因子模型用幾個共同因子解釋回報，幫助投資者看清組合真正承受甚麼風險、回報從哪裏來。本單元由套利定價理論開始，再比較三類模型和它們的用途。`,
    `Market risk isn't the only source of risk. Multifactor models explain returns with a few common factors, showing which risks a portfolio really takes and where its return comes from. This module starts with arbitrage pricing theory, then compares three kinds of model and their uses.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`套利定價理論`, `Arbitrage pricing theory`],
      blocks: [
        ['p', `<b>套利定價理論（APT）</b>有三個假設：資產回報可由因子模型描述；資產足夠多，可以組成充分分散、消除個別風險的組合；充分分散的組合之間沒有套利機會。它比 CAPM 要求較少，但沒有說明因子是甚麼、有多少個。`, `<b>Arbitrage pricing theory (APT)</b> rests on three assumptions: a factor model describes returns; there are enough assets to form well-diversified portfolios with no specific risk; and no arbitrage exists among such portfolios. It assumes less than the CAPM but doesn't say what the factors are or how many.`],
        ['f', [`E(R<sub>P</sub>) = r<sub>f</sub> + λ<sub>1</sub>β<sub>P,1</sub> + λ<sub>2</sub>β<sub>P,2</sub> + … + λ<sub>K</sub>β<sub>P,K</sub>`, `E(R<sub>P</sub>) = r<sub>f</sub> + λ<sub>1</sub>β<sub>P,1</sub> + λ<sub>2</sub>β<sub>P,2</sub> + … + λ<sub>K</sub>β<sub>P,K</sub>`], `λ 是因子風險溢價：對該因子敏感度為 1、對其他因子為 0 的組合的超額回報`, `λ is a factor risk premium: the excess return of a portfolio with sensitivity 1 to that factor and 0 to the rest`],
        ['ex', `例子：預期回報`, `Example: expected return`, `無風險利率 3%。因子一溢價 4%，敏感度 1.2；因子二溢價 2%，敏感度 0.5。預期回報 = 3 + 4.8 + 1.0 = 8.8%。`, `The risk-free rate is 3%. Factor 1 has a premium of 4% and a sensitivity of 1.2; factor 2 a premium of 2% and 0.5. Expected return is 3 + 4.8 + 1.0 = 8.8%.`],
        ['p', `<b>套利機會</b>是毋須淨投入資金、沒有風險，卻有正預期回報的交易。檢查方法：用其他組合複製同樣的因子敏感度，再比較預期回報。`, `An <b>arbitrage opportunity</b> needs no net money, takes no risk and has a positive expected return. To test for one, replicate the same factor sensitivities with other portfolios and compare expected returns.`],
        ['ex', `例子：有沒有套利？`, `Example: is there an arbitrage?`, `單因子世界，三個充分分散的組合：甲 β 0.5，預期 6%；乙 β 1.5，預期 10%；丙 β 1.0，預期 9%。一半甲、一半乙，β 是 1.0，預期 8%。買入丙、沽空甲乙各半，淨投入和淨 β 都是零，賺 1%。套利會推高丙的價格，直至預期回報回到 8%。`, `In a one-factor world there are three well-diversified portfolios: A with β 0.5 and expected return 6%, B with 1.5 and 10%, C with 1.0 and 9%. Half A and half B has β 1.0 and expects 8%. Buy C and short the mix: net investment and net β are zero, with a 1% gain. Arbitrage bids C up until it expects 8%.`],
        ['key', `用敏感度相同的組合比較預期回報，有差距便有套利。APT 不指明因子，CAPM 是它的單因子特例。`, `Compare expected returns at equal sensitivities: a gap is an arbitrage. APT doesn't name its factors; the CAPM can be seen as a one-factor case.`]
      ]
    },
    {
      id: 'l2',
      title: [`三類多因子模型`, `Three kinds of factor model`],
      blocks: [
        ['tbl', { head: [[``, ``], [`宏觀因子`, `Macroeconomic`], [`基本因子`, `Fundamental`], [`統計因子`, `Statistical`]], rows: [
          [[`因子是`, `Factors are`], [`宏觀變數的<b>意外</b>（實際減預期）`, `<b>Surprises</b> in macro variables (actual less expected)`], [`與公司特性相關的回報，例如價值、規模`, `Returns linked to attributes such as value and size`], [`由歷史回報抽取，例如主成分`, `Extracted from past returns, as with principal components`]],
          [[`敏感度`, `Sensitivities`], [`由迴歸估計`, `Estimated by regression`], [`常為標準化特性值；先定敏感度，再以迴歸求因子回報`, `Often standardised attributes, set first; factor returns are then regressed`], [`由統計方法得出`, `Produced by the method`]],
          [[`截距`, `Intercept`], [`預期回報`, `Expected return`], [`一般沒有經濟意義`, `Usually no economic meaning`], [`—`, `—`]],
          [[`優缺點`, `Pros, cons`], [`經濟意義清楚`, `Clear economics`], [`直觀、解釋力較高`, `Intuitive, explains more`], [`假設少，但因子難以解釋`, `Few assumptions, hard to interpret`]]] }],
        ['f', [`宏觀因子模型：R<sub>i</sub> = a<sub>i</sub> + b<sub>i1</sub>F<sub>1</sub> + b<sub>i2</sub>F<sub>2</sub> + ε<sub>i</sub>`, `Macro model: R<sub>i</sub> = a<sub>i</sub> + b<sub>i1</sub>F<sub>1</sub> + b<sub>i2</sub>F<sub>2</sub> + ε<sub>i</sub>`], `F 是意外值，平均為零，所以 a 是預期回報`, `F are surprises with mean zero, so a is the expected return`],
        ['ex', `例子：意外值模型`, `Example: a surprise model`, `股票預期回報 9%，GDP 敏感度 1.5，利率敏感度 −1.0。GDP 增長 2.5%，預期 2.0%；利率 4.4%，預期 4.0%；公司因罷工損失 0.6%。實際回報 = 9 + 1.5 × 0.5 − 1.0 × 0.4 − 0.6 = 8.75%。`, `A share's expected return is 9%, with sensitivities of 1.5 to GDP and −1.0 to interest rates. GDP grows 2.5% against 2.0% expected, rates are 4.4% against 4.0% expected, and a strike costs 0.6%. The return is 9 + 1.5 × 0.5 − 1.0 × 0.4 − 0.6 = 8.75%.`],
        ['f', [`標準化敏感度 =（股票特性值 − 平均值）÷ 標準差`, `Standardised sensitivity = (stock's attribute − mean) ÷ standard deviation`], `基本因子模型；值是 1 代表高於平均一個標準差`, `In fundamental models; a value of 1 is one standard deviation above average`],
        ['p', `常用的基本因子模型有 <b>Fama–French</b> 三因子（市場、規模 SMB、價值 HML）、五因子（加盈利能力 RMW 和投資 CMA），以及 <b>Carhart</b> 四因子（三因子加動量 WML）。`, `Well-known fundamental models are the <b>Fama–French</b> three-factor (market, size SMB, value HML) and five-factor (adding profitability RMW and investment CMA), and the <b>Carhart</b> four-factor (three factors plus momentum WML).`],
        ['ex', `例子：Carhart 模型`, `Example: the Carhart model`, `基金超額回報 7.0%。市場溢價 5%（系數 1.0）、SMB 2%（0.5）、HML 3%（−0.2）、WML 4%（0.3）。模型解釋 5.0 + 1.0 − 0.6 + 1.2 = 6.6%，阿爾法只有 0.4%。所謂「選股能力」大部分是小型股和動量傾斜。`, `A fund earns an excess return of 7.0%. The market premium is 5% (loading 1.0), SMB 2% (0.5), HML 3% (−0.2) and WML 4% (0.3). The model explains 5.0 + 1.0 − 0.6 + 1.2 = 6.6%, leaving alpha of only 0.4%. Most of the "stock-picking skill" is a tilt to small caps and momentum.`],
        ['key', `宏觀因子用「意外值」，截距是預期回報。基本因子先有特性值，再估計因子回報。`, `Macro factors are surprises and the intercept is expected return. Fundamental models start from attributes and estimate factor returns.`]
      ]
    },
    {
      id: 'l3',
      title: [`用途：歸因、風險和組合建構`, `Uses: attribution, risk and construction`],
      blocks: [
        ['f', [`主動回報 = Σ（組合敏感度 − 基準敏感度）× 因子回報 + 證券選擇`, `Active return = Σ (portfolio sensitivity − benchmark sensitivity) × factor return + security selection`], `回報歸因`, `Return attribution`],
        ['f', [`主動風險<sup>2</sup> = 主動因子風險 + 主動個別風險`, `Active risk<sup>2</sup> = active factor risk + active specific risk`], `主動風險亦稱追蹤風險；三項都以變異數計`, `Active risk is also called tracking risk; all three are variances`],
        ['ex', `例子：兩位經理`, `Example: two managers`, `甲的主動因子風險是 12（%²），主動個別風險 37；主動風險 = √49 = 7.0%，其中 24% 來自因子。乙的主動因子風險 30，個別風險 6；主動風險 = 6.0%，83% 來自因子。甲主要靠選股，乙主要靠行業和風格押注。`, `Manager A has active factor risk of 12 (%²) and active specific risk of 37: active risk is √49 = 7.0%, 24% of it from factors. B has 30 and 6: active risk is 6.0%, 83% from factors. A lives by stock picking, B by sector and style bets.`],
        ['h3', `組合建構`, `Portfolio construction`],
        ['ul', [`<b>被動管理</b>：配合基準的因子敏感度，以較少證券追蹤指數。`, `<b>主動管理</b>：按判斷增加某些因子的敏感度，並控制不想要的風險。`, `<b>規則為本策略</b>：系統化傾向價值、規模、質素、動量等因子。`, `<b>因子組合</b>：只對一個因子敏感度為 1、其他為 0，用於純粹押注或對沖。`, `<b>追蹤組合</b>：敏感度與基準或目標相同。`], [`<b>Passive</b>: match the benchmark's sensitivities to track it with fewer securities.`, `<b>Active</b>: raise chosen sensitivities on a view while controlling unwanted risks.`, `<b>Rules-based</b>: tilt systematically to value, size, quality, momentum and the like.`, `<b>Factor portfolio</b>: sensitivity of 1 to one factor and 0 to others, for a pure bet or hedge.`, `<b>Tracking portfolio</b>: the same sensitivities as a benchmark or target.`]],
        ['h3', `多維風險對投資者的好處`, `Why several dimensions of risk help`],
        ['p', `投資者的處境各有不同。收入與經濟周期無關的長線投資者（例如捐贈基金），較能承受衰退風險，可以多承擔這種因子，賺取溢價；收入隨周期波動的投資者則應減少。CAPM 只有一個市場風險，無法描述這種選擇。`, `Investors differ. One whose income doesn't depend on the cycle, such as an endowment, can bear recession risk better than most and earn its premium; one with cyclical income should hold less. The CAPM's single market risk can't describe that choice.`],
        ['key', `先看主動風險來自因子還是個別證券，才知道經理靠甚麼賺錢。不同投資者應選擇不同的因子風險。`, `See whether active risk comes from factors or specific securities to know how a manager earns a living. Investors should choose factor risks that suit them.`]
      ]
    }
  ],
  quiz: [
    [`無風險利率 2%，因子溢價 5% 和 3%，敏感度 0.8 和 1.0。APT 預期回報是？`, `The risk-free rate is 2%, factor premiums 5% and 3%, sensitivities 0.8 and 1.0. The APT expected return is:`, [[`9.0%`, `9.0%`], [`7.0%`, `7.0%`], [`10.0%`, `10.0%`]], 0, `2 + 4 + 3 = 9%。`, `2 + 4 + 3 = 9%.`],
    [`宏觀因子模型中，因子 F 代表？`, `In a macroeconomic factor model, a factor F is:`, [[`變數的實際水平`, `The variable's actual level`], [`實際值減預期值`, `Actual less expected value`], [`公司的標準化特性`, `A standardised company attribute`]], 1, `已預期的部分早已反映在價格。`, `The expected part is already in the price.`],
    [`股票市盈率 24，平均值 18，標準差 4。標準化敏感度是？`, `A stock's P/E is 24, the mean 18 and the standard deviation 4. Its standardised sensitivity is:`, [[`6.0`, `6.0`], [`1.3`, `1.3`], [`1.5`, `1.5`]], 2, `(24 − 18) ÷ 4 = 1.5。`, `(24 − 18) ÷ 4 = 1.5.`],
    [`主動因子風險 16（%²），主動個別風險 20（%²）。主動風險是？`, `Active factor risk is 16 (%²) and active specific risk 20 (%²). Active risk is:`, [[`6.0%`, `6.0%`], [`36.0%`, `36.0%`], [`8.5%`, `8.5%`]], 0, `√36 = 6.0%。`, `√36 = 6.0%.`],
    [`Carhart 模型比 Fama–French 三因子多了哪個因子？`, `Which factor does Carhart add to the Fama–French three?`, [[`盈利能力`, `Profitability`], [`動量`, `Momentum`], [`流動性`, `Liquidity`]], 1, `WML：贏家減輸家。`, `WML: winners minus losers.`],
    [`哪類模型的因子最難賦予經濟意義？`, `Which model's factors are hardest to interpret economically?`, [[`宏觀因子模型`, `Macroeconomic models`], [`基本因子模型`, `Fundamental models`], [`統計因子模型`, `Statistical models`]], 2, `因子由歷史數據抽取。`, `Its factors are extracted from past data.`],
    [`單因子世界：甲 β 0.6、預期 7%；乙 β 1.4、預期 11%；丙 β 1.0、預期 8.5%。怎樣套利？`, `In a one-factor world A has β 0.6 and expects 7%, B 1.4 and 11%, C 1.0 and 8.5%. How do you arbitrage?`, [[`沽空丙，買入甲乙各半`, `Short C, buy half A and half B`], [`買入丙，沽空甲乙各半`, `Buy C, short half A and half B`], [`沒有套利機會`, `There is no arbitrage here`]], 0, `甲乙各半 β 是 1.0，預期 9%，高於丙。`, `The mix has β 1.0 and expects 9%, above C.`],
    [`對動量因子敏感度為 1、對其他因子為 0 的組合稱為：`, `A portfolio with sensitivity 1 to momentum and 0 to other factors is a:`, [[`追蹤組合`, `Tracking portfolio`], [`因子組合`, `Factor portfolio`], [`市場組合`, `Market portfolio`]], 1, `用於單純押注或對沖一個因子。`, `It bets on or hedges a single factor.`]
  ],
  terms: [
    [`套利定價理論`, `Arbitrage pricing theory (APT)`, `以多個因子和無套利條件解釋預期回報的理論。`, `A theory of expected return based on several factors and no arbitrage.`],
    [`因子風險溢價`, `Factor risk premium`, `承擔一單位因子風險的預期超額回報。`, `The expected excess return for one unit of factor risk.`],
    [`因子敏感度`, `Factor sensitivity (loading)`, `回報對某因子一單位變化的反應。`, `How much return responds to a one-unit change in a factor.`],
    [`因子組合`, `Factor portfolio`, `只對一個因子有單位敏感度的組合。`, `A portfolio with unit sensitivity to one factor only.`],
    [`主動個別風險`, `Active specific risk`, `因證券選擇而非因子押注產生的主動變異數。`, `Active variance from security selection rather than factor bets.`],
    [`主成分分析`, `Principal components analysis`, `由歷史回報抽取互不相關因子的統計方法。`, `A statistical method extracting uncorrelated factors from past returns.`]
  ]
});
