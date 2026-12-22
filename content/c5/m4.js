/* Course 5 · Module 4 — Performance Evaluation (original content) */
IF.addModule({
  id: 'c5m4',
  intro: [
    `投資者需要知道組合表現如何、原因是甚麼，以及管理人有沒有真正的能力。本單元介紹表現評估的程序、回報和風險的量度、基準、經風險調整的表現指標、阿爾法，以及表現歸因。`,
    `Investors need to know how a portfolio performed, why, and whether the manager has real skill. This module covers the performance evaluation process, return and risk measures, benchmarks, risk-adjusted measures, alpha and performance attribution.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`表現評估的程序`, `The performance evaluation process`],
      blocks: [
        ['p', `表現評估回答三個問題，對應三個步驟：`, `Performance evaluation answers three questions, in three steps:`],
        ['tbl', {
          head: [[`步驟`, `Step`], [`問題`, `Question`], [`工具`, `Tools`]],
          rows: [
            [[`表現量度`, `Measurement`], [`組合賺了多少？`, `What return did the portfolio earn?`], [`持有期回報、時間加權回報`, `Holding period return, time-weighted return`]],
            [[`表現歸因`, `Attribution`], [`回報從哪裏來？`, `Where did the return come from?`], [`配置效應、選擇效應、因子分析`, `Allocation and selection effects, factor analysis`]],
            [[`表現鑑定`, `Appraisal`], [`表現是因為能力還是運氣？承擔了多少風險？`, `Was it skill or luck, and how much risk was taken?`], [`夏普比率、資訊比率、阿爾法`, `Sharpe ratio, information ratio, alpha`]]
          ]
        }],
        ['p', `評估要與事先定下的基準和目標比較，並考慮所承擔的風險：在牛市中賺 15% 的組合，如果基準升了 20%，表現其實並不理想；以極高風險換來的高回報，也未必值得。`,
              `Evaluation compares results with benchmarks and objectives set in advance and takes account of the risk taken: a portfolio up 15% in a bull market where the benchmark rose 20% has actually done poorly, and a high return bought with very high risk may not be worth it.`],
        ['p', `為了令投資表現的展示公平、可比較，CFA Institute 制定了全球投資表現標準（Global Investment Performance Standards, GIPS）。遵守 GIPS 的公司須把所有實際、收費和全權委託的組合，按策略納入組合群（composite），不可以只展示表現好的組合，並作出充分披露。`,
              `To make performance presentation fair and comparable, CFA Institute created the Global Investment Performance Standards (GIPS). Firms that comply must include every actual, fee-paying, discretionary portfolio in a composite grouped by strategy, rather than showing only the winners, and must make full disclosure.`],
        ['w', 'sort', {
          cats: [[`表現量度`, `Measurement`], [`表現歸因`, `Attribution`], [`表現鑑定`, `Appraisal`]],
          items: [
            { t: [`計算基金今年的時間加權回報`, `Calculating the fund's time-weighted return this year`], c: 0, x: [`這是量度賺了多少。`, `This measures what was earned.`] },
            { t: [`分析超額回報有多少來自增持科技股`, `Analysing how much active return came from overweighting tech`], c: 1, x: [`這是找出回報的來源。`, `This finds where the return came from.`] },
            { t: [`比較基金與同業的夏普比率`, `Comparing the fund's Sharpe ratio with peers`], c: 2, x: [`經風險調整的比較屬表現鑑定。`, `Risk-adjusted comparison is appraisal.`] },
            { t: [`判斷經理的阿爾法在統計上是否顯著`, `Judging whether the manager's alpha is statistically significant`], c: 2, x: [`分辨能力和運氣。`, `Separating skill from luck.`] },
            { t: [`分開計算選股和行業配置的貢獻`, `Separating the contributions of stock selection and sector allocation`], c: 1, x: [`這是表現歸因。`, `This is attribution.`] }
          ]
        }],
        ['key', `表現評估包括量度、歸因和鑑定三步；要與事先定下的基準比較並考慮風險；GIPS 令表現展示公平和可比較。`,
                `Performance evaluation has three steps — measurement, attribution and appraisal; compare with benchmarks set in advance and account for risk; GIPS makes performance presentation fair and comparable.`]
      ]
    },
    {
      id: 'l2',
      title: [`回報的量度`, `Measures of return`],
      blocks: [
        ['p', `持有期回報（holding period return）是一段期間內的總回報，包括價格變動和收入：`, `The holding period return is the total return over a period, including price change and income:`],
        ['f', [`持有期回報 = (期末價值 − 期初價值 + 收入) ÷ 期初價值`, `Holding period return = (ending value − beginning value + income) ÷ beginning value`]],
        ['ex', `例子：持有期回報與年化`, `Example: holding period return and annualising`,
              `以 50 元買入股票，期間收取 2 元股息，一年後以 54 元賣出：回報 = (54 − 50 + 2) ÷ 50 = 12%。如果三年累積回報是 25%，年化回報 = 1.25<sup>1/3</sup> − 1 ≈ 7.72%，而不是 25% ÷ 3。一年以下的回報一般不應年化，否則會誇大結果。`,
              `Buy a share at $50, receive a $2 dividend and sell at $54 a year later: the return is (54 − 50 + 2) ÷ 50 = 12%. If the cumulative return over three years is 25%, the annualised return is 1.25<sup>1/3</sup> − 1 ≈ 7.72%, not 25% ÷ 3. Periods under a year should generally not be annualised, as that exaggerates results.`],
        ['h3', `時間加權與金額加權回報`, `Time-weighted and money-weighted returns`],
        ['p', `組合有資金流入或流出時，計算回報有兩種方法：`, `When money flows into or out of a portfolio, there are two ways to measure return:`],
        ['ul', [
          `<b>時間加權回報</b>（time-weighted return, TWR）：把期間按資金流動分段，計算每段的回報再複合起來，不受資金進出的時間和金額影響。基金經理通常不能控制客戶何時投入或提取資金，所以評估經理表現要用 TWR。`,
          `<b>金額加權回報</b>（money-weighted return, MWR）：即組合現金流的內部回報率（IRR），反映投資者實際的回報體驗，受資金進出的時間影響。`
        ], [
          `<b>Time-weighted return (TWR)</b>: split the period at each cash flow, compute each sub-period's return and compound them; it is unaffected by the timing and size of flows. Managers usually do not control when clients add or withdraw money, so TWR is used to evaluate them.`,
          `<b>Money-weighted return (MWR)</b>: the internal rate of return (IRR) of the portfolio's cash flows, reflecting the investor's actual experience, which the timing of flows affects.`
        ]],
        ['w', 'twr', { v0: 100000, r1: 10, cf: 100000, r2: -5 }],
        ['p', `例子中，組合在第一期上升 10%，投資者隨即再投入 10 萬元，令投資額接近加倍，但第二期下跌 5%：時間加權回報是正數，但金額加權回報是負數，因為較多資金剛好承受了下跌。這說明了為甚麼投資者自己的回報常常低於基金公佈的回報。`,
              `In the example, the portfolio rose 10% in the first period and the investor then added $100,000, nearly doubling the money invested, but the second period fell 5%: the time-weighted return is positive but the money-weighted return is negative, because more money bore the fall. This is why investors' own returns often trail their funds' published returns.`],
        ['key', `持有期回報包括價格變動和收入；多年回報要用幾何方法年化；時間加權回報用來評估經理，金額加權回報反映投資者的實際體驗。`,
                `Holding period return includes price change and income; multi-year returns are annualised geometrically; TWR evaluates managers, while MWR reflects the investor's actual experience.`]
      ]
    },
    {
      id: 'l3',
      title: [`基準`, `Benchmarks`],
      blocks: [
        ['p', `基準（benchmark）是評估組合表現的參照。好的基準應該符合以下特點：`, `A benchmark is the reference against which performance is judged. A good benchmark should be:`],
        ['ul', [
          `<b>事先訂明</b>：在評估期開始前已經確定。`,
          `<b>合適</b>：與組合的投資風格和範圍一致。`,
          `<b>可量度和明確</b>：成分和比重清楚，回報可以計算。`,
          `<b>可投資</b>：投資者可以持有基準的成分，作為被動的替代選擇。`,
          `<b>反映經理目前的投資觀點</b>，並由經理接受為評估標準。`
        ], [
          `<b>Specified in advance</b>: set before the evaluation period begins.`,
          `<b>Appropriate</b>: consistent with the portfolio's style and universe.`,
          `<b>Measurable and unambiguous</b>: clear constituents and weights, with a calculable return.`,
          `<b>Investable</b>: investors could hold it as a passive alternative.`,
          `<b>Reflective of the manager's current views</b>, and accepted by the manager as the yardstick.`
        ]],
        ['tbl', {
          head: [[`基準類型`, `Type`], [`例子`, `Example`], [`留意`, `Watch out for`]],
          rows: [
            [[`市場指數`, `Market index`], [`S&amp;P/TSX 綜合指數`, `S&amp;P/TSX Composite`], [`要與組合的範圍相符`, `It must match the portfolio's universe`]],
            [[`風格指數`, `Style index`], [`價值型或增長型指數`, `Value or growth indices`], [`更貼近經理的風格`, `A closer match to the manager's style`]],
            [[`混合基準`, `Blended benchmark`], [`60% 股票指數 + 40% 債券指數`, `60% equity index + 40% bond index`], [`適合多元資產組合`, `Suits multi-asset portfolios`]],
            [[`同業組別`, `Peer group`], [`同類基金的中位數`, `Median of similar funds`], [`有存活者偏差（倒閉的基金被剔除），而且事先不可知`, `Survivorship bias (closed funds drop out), and not known in advance`]],
            [[`絕對回報`, `Absolute return`], [`每年 5%，或通脹加 3%`, `5% a year, or inflation plus 3%`], [`容易理解，但不反映市場環境`, `Simple, but ignores market conditions`]]
          ]
        }],
        ['ex', `例子：混合基準`, `Example: a blended benchmark`,
              `一個平衡基金的基準是 60% S&amp;P/TSX 綜合指數加 40% FTSE 加拿大綜合債券指數。如果某年股票指數回報 10%、債券指數 3%，基準回報 = 0.6 × 10% + 0.4 × 3% = 7.2%。`,
              `A balanced fund's benchmark is 60% S&amp;P/TSX Composite and 40% FTSE Canada Universe Bond Index. If in a year the equity index returns 10% and the bond index 3%, the benchmark returns 0.6 × 10% + 0.4 × 3% = 7.2%.`],
        ['w', 'sort', {
          cats: [[`合適的基準`, `Suitable benchmark`], [`不合適的基準`, `Unsuitable benchmark`]],
          items: [
            { t: [`加拿大大型股基金以 S&amp;P/TSX 60 指數作基準`, `A Canadian large-cap fund benchmarked to the S&amp;P/TSX 60`], c: 0, x: [`範圍和風格一致。`, `The universe and style match.`] },
            { t: [`環球債券基金以 S&amp;P 500 指數作基準`, `A global bond fund benchmarked to the S&amp;P 500`], c: 1, x: [`資產類別完全不同。`, `A completely different asset class.`] },
            { t: [`年底才挑選一個表現較差的指數作基準`, `Choosing a weak index as the benchmark at year-end`], c: 1, x: [`基準必須事先訂明。`, `A benchmark must be set in advance.`] },
            { t: [`平衡基金以 60% 股票指數加 40% 債券指數作基準`, `A balanced fund benchmarked to 60% equity index and 40% bond index`], c: 0, x: [`混合基準配合多元資產組合。`, `A blend fits a multi-asset portfolio.`] },
            { t: [`以沒有公開成分、無法投資的內部指數作基準`, `An internal index with undisclosed, uninvestable constituents`], c: 1, x: [`基準要明確和可投資。`, `A benchmark must be clear and investable.`] }
          ]
        }],
        ['key', `好的基準要事先訂明、合適、可量度、明確和可投資；基準類型包括市場指數、風格指數、混合基準、同業組別和絕對回報；同業組別有存活者偏差。`,
                `A good benchmark is specified in advance, appropriate, measurable, unambiguous and investable; types include market and style indices, blends, peer groups and absolute targets; peer groups suffer from survivorship bias.`]
      ]
    },
    {
      id: 'l4',
      title: [`風險的量度`, `Measures of risk`],
      blocks: [
        ['p', `回報要和風險一起看。常用的風險量度包括：`, `Returns must be read alongside risk. Common risk measures are:`],
        ['tbl', {
          head: [[`量度`, `Measure`], [`說明`, `What it shows`]],
          rows: [
            [[`標準差`, `Standard deviation`], [`回報的總波動`, `Total volatility of returns`]],
            [[`下行偏差`, `Downside deviation`], [`只計算低於目標回報的波動`, `Volatility below a target return only`]],
            [[`貝他`, `Beta`], [`組合對市場（或基準）變動的敏感度；貝他 1.2 代表市場升跌 1%，組合大約升跌 1.2%`, `Sensitivity to the market or benchmark; a beta of 1.2 means about 1.2% for each 1% market move`]],
            [[`追蹤誤差`, `Tracking error`], [`組合與基準回報之差的標準差，量度偏離基準的程度`, `The standard deviation of the gap between portfolio and benchmark returns`]],
            [[`最大跌幅`, `Maximum drawdown`], [`由高位到低位的最大跌幅，反映最壞的經歷`, `The largest peak-to-trough fall, the worst experience`]]
          ]
        }],
        ['p', `在下面的計算器輸入基金和基準八年的年回報（示例數字），看看各項量度。試試把基金某一年的回報改成 −25%，看看標準差和最大跌幅怎樣變化。`,
              `Enter eight years of annual returns for a fund and its benchmark below (illustrative numbers) to see the measures. Try changing one of the fund's years to −25% and watch the standard deviation and maximum drawdown.`],
        ['w', 'riskm', { f: [12, -8, 15, 6, -3, 18, 9, 4], b: [10, -10, 14, 7, -5, 16, 10, 3] }],
        ['p', `不同的量度適用於不同的情況：評估整體組合常看標準差；評估相對於基準的主動管理看追蹤誤差；擔心下跌的投資者則較重視下行偏差和最大跌幅。`,
              `Different measures suit different purposes: standard deviation for a whole portfolio, tracking error for active management against a benchmark, and downside deviation and maximum drawdown for investors worried about losses.`],
        ['key', `風險量度包括標準差、下行偏差、貝他、追蹤誤差和最大跌幅；要按評估目的選擇合適的量度。`,
                `Risk measures include standard deviation, downside deviation, beta, tracking error and maximum drawdown; choose the one that fits the purpose of the evaluation.`]
      ]
    },
    {
      id: 'l5',
      title: [`相對表現的量度`, `Measures of relative performance`],
      blocks: [
        ['p', `比較不同組合時，不能只看回報，要看每承擔一單位風險換來多少回報。常用的經風險調整指標包括：`, `When comparing portfolios, return alone is not enough; what matters is return per unit of risk. Common risk-adjusted measures are:`],
        ['tbl', {
          head: [[`指標`, `Measure`], [`公式`, `Formula`], [`風險的量度`, `Risk measure`]],
          rows: [
            [[`夏普比率`, `Sharpe ratio`], [`(組合回報 − 無風險利率) ÷ 標準差`, `(portfolio return − risk-free rate) ÷ standard deviation`], [`總風險`, `Total risk`]],
            [[`特雷諾比率`, `Treynor ratio`], [`(組合回報 − 無風險利率) ÷ 貝他`, `(portfolio return − risk-free rate) ÷ beta`], [`系統性風險`, `Systematic risk`]],
            [[`資訊比率`, `Information ratio`], [`(組合回報 − 基準回報) ÷ 追蹤誤差`, `(portfolio return − benchmark return) ÷ tracking error`], [`相對基準的主動風險`, `Active risk against the benchmark`]],
            [[`M²`, `M²`], [`無風險利率 + 夏普比率 × 基準標準差`, `risk-free rate + Sharpe ratio × benchmark standard deviation`], [`把組合調整至與基準相同的風險`, `Scales the portfolio to the benchmark's risk`]],
            [[`索提諾比率`, `Sortino ratio`], [`(組合回報 − 目標回報) ÷ 下行偏差`, `(portfolio return − target) ÷ downside deviation`], [`下行風險`, `Downside risk`]]
          ]
        }],
        ['w', 'ratios', { rp: 9, sp: 15, bp: 1.1, rb: 8, sb: 14, rf: 3, te: 4 }],
        ['p', `例子中，基金回報 9%，高於基準的 8%，夏普比率亦較高（0.40 對 0.36），所以經風險調整後仍然勝出；M² 顯示，若把基金的風險調整至與基準相同，回報約為 8.6%，比基準高 0.6 個百分點。`,
              `In the example, the fund returns 9% against the benchmark's 8% and has a higher Sharpe ratio (0.40 against 0.36), so it still wins after adjusting for risk; M² shows that at the benchmark's risk level, the fund would have returned about 8.6%, 0.6 points above the benchmark.`],
        ['p', `夏普比率適合評估投資者的整體組合；特雷諾比率適合作為大組合一部分的已分散組合；資訊比率則用來評估主動經理每承擔一單位主動風險，換來多少超額回報。`,
              `The Sharpe ratio suits an investor's whole portfolio; the Treynor ratio suits a diversified portfolio that is part of a larger whole; the information ratio judges how much active return a manager earns per unit of active risk.`],
        ['key', `夏普比率以總風險調整，特雷諾比率以貝他調整，資訊比率以追蹤誤差調整；M² 把組合調整至基準的風險水平，以百分比表示。`,
                `The Sharpe ratio adjusts for total risk, Treynor for beta and the information ratio for tracking error; M² restates performance at the benchmark's risk level, in percent.`]
      ]
    },
    {
      id: 'l6',
      title: [`阿爾法`, `Alpha`],
      blocks: [
        ['p', `超額回報（active return）只是組合回報減去基準回報；阿爾法（alpha）則是在考慮所承擔的系統性風險後，額外賺取的回報。一個高貝他的組合在牛市中跑贏基準，可能只是因為承擔了更多市場風險，而不是有真正的能力。`,
              `Active return is simply the portfolio return minus the benchmark return; alpha is the extra return after allowing for the systematic risk taken. A high-beta portfolio that beats its benchmark in a bull market may have just taken more market risk rather than shown real skill.`],
        ['f', [`詹森阿爾法 = 組合回報 − [無風險利率 + β × (市場回報 − 無風險利率)]`, `Jensen's alpha = portfolio return − [risk-free rate + β × (market return − risk-free rate)]`], `方括號內是資本資產定價模型（CAPM）按貝他計算的要求回報`, `The bracket is the return the capital asset pricing model (CAPM) requires for the beta`],
        ['p', `在下面的計算器中，直線是證券市場線（security market line），代表每個貝他水平應得的回報；基金位於線上方代表正阿爾法，位於線下方代表負阿爾法。`,
              `In the calculator below, the line is the security market line, the return earned for each level of beta; a fund above the line has positive alpha, one below it negative alpha.`],
        ['w', 'capm', { rf: 3, rm: 8, beta: 1.1, r: 9 }],
        ['h3', `能力還是運氣？`, `Skill or luck?`],
        ['p', `即使阿爾法是正數，也可能只是運氣：在眾多經理之中，總有一些會純粹因為運氣而跑贏。要判斷是否有真正的能力，需要較長的往績、統計上顯著的結果，以及能解釋超額回報來源的投資程序。研究亦顯示，過去表現好的基金，往後未必能持續跑贏。`,
              `Even a positive alpha may be luck: among many managers, some will beat the market by chance alone. Judging real skill needs a long track record, statistically significant results and an investment process that explains where the extra return comes from. Research also shows that past winners often fail to keep winning.`],
        ['p', `扣除成本前，所有投資者的阿爾法總和為零；扣除收費後，平均阿爾法是負數。所以收費越高，經理要創造的阿爾法就越多，投資者才會得益。`,
              `Before costs, alphas across all investors sum to zero; after fees, the average alpha is negative. The higher the fee, the more alpha a manager must generate before investors benefit.`],
        ['key', `超額回報是組合減基準；阿爾法是扣除系統性風險要求回報後的額外回報；正阿爾法可能來自運氣，要看長期往績和統計顯著性；扣除收費後平均阿爾法為負。`,
                `Active return is portfolio minus benchmark; alpha is the extra return beyond what systematic risk requires; positive alpha may be luck, so look for long records and statistical significance; after fees the average alpha is negative.`]
      ]
    },
    {
      id: 'l7',
      title: [`表現歸因`, `Performance attribution`],
      blocks: [
        ['p', `表現歸因解釋超額回報的來源：經理是因為把資金放在對的資產類別或行業（配置），還是因為在每個類別中挑選了表現較好的證券（選擇）？最常用的是 Brinson 模型，把超額回報分為三部分：`,
              `Performance attribution explains where active return came from: did the manager put money in the right asset classes or sectors (allocation), or pick better securities within each (selection)? The most widely used Brinson model splits active return into three parts:`],
        ['tbl', {
          head: [[`效應`, `Effect`], [`計算（每個類別）`, `Calculation (per segment)`], [`意思`, `Meaning`]],
          rows: [
            [[`配置效應`, `Allocation`], [`(組合比重 − 基準比重) × (類別的基準回報 − 整體基準回報)`, `(portfolio weight − benchmark weight) × (segment benchmark return − total benchmark return)`], [`增持表現較好的類別而得益`, `Gains from overweighting segments that did better`]],
            [[`選擇效應`, `Selection`], [`基準比重 × (類別的組合回報 − 類別的基準回報)`, `benchmark weight × (segment portfolio return − segment benchmark return)`], [`在類別內挑選較好的證券而得益`, `Gains from picking better securities within a segment`]],
            [[`互動效應`, `Interaction`], [`(組合比重 − 基準比重) × (類別的組合回報 − 類別的基準回報)`, `(portfolio weight − benchmark weight) × (segment portfolio return − segment benchmark return)`], [`配置和選擇的共同影響`, `The combined effect of allocation and selection`]]
          ]
        }],
        ['p', `在下面的例子中，組合增持股票，並在股票中選出表現較好的證券，但債券部分跑輸基準。修改比重和回報，看看三種效應怎樣變化。`, `In the example below, the portfolio overweights shares and picks better shares, but its bonds lag the benchmark. Change the weights and returns to see how the three effects move.`],
        ['w', 'brinson', { segs: [{ n: [`股票`, `Shares`], wp: 70, rp: 12, wb: 60, rb: 10 }, { n: [`債券`, `Bonds`], wp: 30, rp: 2, wb: 40, rb: 3 }] }],
        ['p', `例子中的超額回報是 1.8 個百分點：配置效應 0.7、選擇效應 0.8、互動效應 0.3。歸因結果可以檢查經理的回報是否來自他聲稱的能力：一位以選股見稱的經理，如果超額回報主要來自資產配置，就值得進一步了解。`,
              `In the example, active return is 1.8 points: allocation 0.7, selection 0.8 and interaction 0.3. Attribution checks whether returns come from the skill a manager claims: if a stock picker's active return comes mostly from asset allocation, it is worth asking why.`],
        ['p', `除了 Brinson 模型，亦有以因子分析回報的方法，例如把回報分解為市場、規模、價值和動量等因子的貢獻；債券組合則常按存續期、孳息曲線和信貸息差等因素歸因。`,
              `Beyond the Brinson model, factor-based approaches split returns into contributions from market, size, value, momentum and other factors; bond portfolios are often attributed to duration, yield curve and credit spread effects.`],
        ['key', `表現歸因把超額回報分為配置、選擇和互動效應；它檢查回報是否來自經理聲稱的能力；亦可以按因子或債券的風險因素歸因。`,
                `Attribution splits active return into allocation, selection and interaction effects; it checks whether returns come from the manager's claimed skill; factor and fixed-income attribution are also used.`]
      ]
    }
  ],
  quiz: [
    [`表現評估中，回答「回報從哪裏來？」的是哪一步？`, `Which step answers "Where did the return come from?"`,
      [[`表現量度`, `Measurement`], [`表現歸因`, `Attribution`], [`表現鑑定`, `Appraisal`]], 1,
      `表現歸因找出回報的來源。`, `Attribution identifies the sources of return.`],
    [`以 40 元買入股票，收取 1 元股息，以 43 元賣出，持有期回報是？`, `Buy at $40, receive a $1 dividend, sell at $43. The holding period return is…`,
      [[`7.5%`, `7.5%`], [`2.5%`, `2.5%`], [`10%`, `10%`]], 2,
      `(43 − 40 + 1) ÷ 40 = 10%。`, `(43 − 40 + 1) ÷ 40 = 10%.`],
    [`為甚麼評估基金經理要用時間加權回報？`, `Why use time-weighted returns to evaluate managers?`,
      [[`不受經理無法控制的資金進出影響`, `Because it ignores the timing of flows the manager cannot control`], [`因為它計出的回報通常較高，較好看`, `Because it usually gives higher, better-looking numbers`], [`因為它不用任何現金流資料，計算較簡單`, `Because it needs no cash-flow data and is simpler`]], 0,
      `資金何時進出由客戶決定，不應影響對經理的評估。`, `Clients decide when money moves, so it shouldn't affect the manager's assessment.`],
    [`以下哪一項不是好基準的特點？`, `Which is not a feature of a good benchmark?`,
      [[`事先訂明`, `Specified in advance`], [`可投資`, `Investable`], [`在期末才選擇`, `Chosen at the end of the period`]], 2,
      `基準必須事先訂明，不可以事後挑選。`, `A benchmark must be set beforehand, not picked afterwards.`],
    [`量度組合偏離基準程度的是？`, `Which measures how far a portfolio strays from its benchmark?`,
      [[`追蹤誤差`, `Tracking error`], [`貝他`, `Beta`], [`最大跌幅`, `Maximum drawdown`]], 0,
      `追蹤誤差是組合與基準回報之差的標準差。`, `Tracking error is the standard deviation of active returns.`],
    [`組合回報 10%、無風險利率 2%、標準差 16%，夏普比率是？`, `Return 10%, risk-free rate 2%, standard deviation 16%. The Sharpe ratio is…`,
      [[`0.625`, `0.625`], [`0.50`, `0.50`], [`0.16`, `0.16`]], 1,
      `(10 − 2) ÷ 16 = 0.50。`, `(10 − 2) ÷ 16 = 0.50.`],
    [`無風險利率 2%、市場回報 7%、組合貝他 1.2、組合回報 9%，詹森阿爾法是？`, `Risk-free 2%, market 7%, beta 1.2, portfolio return 9%. Jensen's alpha is…`,
      [[`+2.0%`, `+2.0%`], [`+0.6%`, `+0.6%`], [`+1.0%`, `+1.0%`]], 2,
      `要求回報 = 2 + 1.2 × (7 − 2) = 8%；阿爾法 = 9 − 8 = +1.0%。`, `Required return = 2 + 1.2 × (7 − 2) = 8%; alpha = 9 − 8 = +1.0%.`],
    [`經理增持了表現較好的行業而得益，屬於哪一種效應？`, `A manager gains by overweighting a sector that did well. That is the…`,
      [[`選擇效應`, `selection effect`], [`配置效應`, `allocation effect`], [`再平衡效應`, `rebalancing effect`]], 1,
      `配置效應來自偏離基準的比重。`, `The allocation effect comes from departing from benchmark weights.`]
  ],
  terms: [
    [`表現歸因`, `Performance attribution`, `分析超額回報來源的方法。`, `Analysing where active return came from.`],
    [`全球投資表現標準`, `GIPS`, `CFA Institute 制定的投資表現展示標準。`, `CFA Institute's standards for presenting investment performance.`],
    [`組合群`, `Composite`, `同一策略所有實際組合的集合。`, `All actual portfolios managed to the same strategy.`],
    [`持有期回報`, `Holding period return`, `一段期間內包括收入的總回報。`, `Total return over a period, including income.`],
    [`時間加權回報`, `Time-weighted return (TWR)`, `不受資金進出影響、按分段複合計算的回報。`, `A return compounded across sub-periods, unaffected by cash flows.`],
    [`金額加權回報`, `Money-weighted return (MWR)`, `組合現金流的內部回報率。`, `The internal rate of return on a portfolio's cash flows.`],
    [`基準`, `Benchmark`, `評估組合表現的參照。`, `The reference used to judge a portfolio.`],
    [`存活者偏差`, `Survivorship bias`, `只計算仍然存在的基金而高估平均表現。`, `Overstating average results by counting only funds that survive.`],
    [`追蹤誤差`, `Tracking error`, `組合與基準回報之差的標準差。`, `The standard deviation of portfolio-minus-benchmark returns.`],
    [`最大跌幅`, `Maximum drawdown`, `由高位到低位的最大跌幅。`, `The largest peak-to-trough fall.`],
    [`夏普比率`, `Sharpe ratio`, `每單位總風險的超額回報。`, `Excess return per unit of total risk.`],
    [`資訊比率`, `Information ratio`, `每單位追蹤誤差的超額回報。`, `Active return per unit of tracking error.`],
    [`阿爾法`, `Alpha`, `扣除系統性風險要求回報後的額外回報。`, `Return beyond what systematic risk requires.`],
    [`證券市場線`, `Security market line`, `按貝他表示要求回報的直線。`, `The line showing required return for each beta.`],
    [`配置效應`, `Allocation effect`, `偏離基準比重帶來的超額回報。`, `Active return from departing from benchmark weights.`],
    [`選擇效應`, `Selection effect`, `在類別內挑選證券帶來的超額回報。`, `Active return from choosing securities within segments.`]
  ]
});
