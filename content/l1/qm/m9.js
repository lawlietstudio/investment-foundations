/* CFA Level I · Quantitative Methods · LM9 — Simulation of Financial Asset Prices and Returns (original content) */
IF.addModule({
  id: 'qm9',
  intro: [
    `很多投資問題沒有簡單的公式答案：一個退休組合會不會在 30 年內用完？明天最多可能虧損多少？模擬（simulation）的做法是產生大量可能的情景，再觀察結果的分佈。本單元介紹三種方法：直接用過去數據的歷史模擬、從樣本重抽的自助法，以及按假設分佈產生隨機數字的蒙地卡羅模擬。`,
    `Many investment questions have no simple formula: will a retirement portfolio last 30 years, and how much could we lose tomorrow? Simulation generates a large number of possible scenarios and studies the distribution of outcomes. This module covers three methods: historical simulation, which uses past data directly; the bootstrap, which resamples from a sample; and Monte Carlo simulation, which draws random numbers from assumed distributions.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`歷史模擬`, `Historical simulation`],
      blocks: [
        ['p', `歷史模擬（historical simulation）把過去真實發生過的變動（例如每日回報，或利率、匯率等風險因素的變動）逐一套用在今天的組合上，每一個歷史日子就是一個情景。把所有情景的結果排序，就得到可能盈虧的分佈。`,
              `Historical simulation applies changes that actually happened in the past, such as daily returns or moves in risk factors like interest rates and exchange rates, one by one to today's portfolio; each past day is one scenario. Sorting the results of all the scenarios gives a distribution of possible gains and losses.`],
        ['ol', [`選擇歷史期間，例如過去 500 個交易日。`,
                 `把每日的回報或風險因素變動套用在今天的持倉上，計算組合的盈虧。`,
                 `把所有情景的盈虧由最差排到最好。`,
                 `讀出需要的統計量，例如第 5 百分位的虧損。`],
               [`Choose a historical window, such as the last 500 trading days.`,
                `Apply each day's returns or risk-factor moves to today's holdings and compute the portfolio's gain or loss.`,
                `Sort all the scenario results from worst to best.`,
                `Read off the statistic you need, such as the 5th-percentile loss.`]],
        ['p', `最常見的用途是計算風險值（value at risk，VaR）：在指定的置信水平下，一段期間內的最大預期尾部損失。例如 500 個情景中，95% 的一日風險值就是第 25 差的結果。預期尾部損失（expected shortfall）則是比風險值更差的那些結果的平均，告訴我們出事時平均會虧多少。`,
              `Its most common use is value at risk (VaR): the largest loss expected over a period at a given confidence level. With 500 scenarios, the one-day 95% VaR is the 25th worst result. Expected shortfall averages the results beyond the VaR, telling us how much we lose on average when things go wrong.`],
        ['ex', `例子：100 日數據的風險值`, `Example: VaR from 100 days of data`,
              `一個 1,000 萬元的組合，用過去 100 日的回報做歷史模擬。95% 置信水平下，k = 100 × 5% = 5，第 5 差的日回報是 −1.82%，一日風險值 = 182,000 元。最差 5 日的平均回報是 −2.43%，預期尾部損失 = 243,000 元。99% 置信水平只看最差的 1 日（−3.53%），風險值是 353,000 元；只有 100 個情景時，這個數字非常依賴單一一日。`,
              `A $10 million portfolio is run through the last 100 days of returns. At 95% confidence, k = 100 × 5% = 5; the fifth-worst daily return is −1.82%, so the one-day VaR = $182,000. The worst five days average −2.43%, an expected shortfall of $243,000. At 99% only the single worst day counts (−3.53%), a VaR of $353,000; with only 100 scenarios that figure rests on one day.`],
        ['w', 'hvar', { v: 10000000, conf: 95, hist: [0.14, -1.21, -0.21, -0.9, -0.14, 1.29, -0.95, 0.47, -0.05, 0.86, 0.55, -0.46, 1.56, 0.99, 1.97, -2.32, 0.23, -0.63, -1.56, -0.11, 0.41, 0.78, 0.27, -0.96, -0.54, -0.05, 0.11, 1.11, -1.04, 0.41, 1.2, -1.09, 0.52, 1.41, 0.66, 0.11, 1.51, -0.29, 1.79, 0.27, -0.54, -1.26, 2.52, 2.12, -0.19, 0.88, 0.05, -3.53, 0.79, -1.79, -0.26, -1.91, -1.82, 0.28, 0.24, 1.23, 0.15, 0.6, -0.55, -0.01, 0.12, -1.73, -0.29, -0.25, 0.37, 0.03, 1.48, -0.11, 0.67, 0.51, 0.61, 0.63, 0.13, 0.71, 0.89, -0.59, 0.39, 0.26, 0.63, -0.68, -0.36, 0.72, 1.1, 3.17, -0.97, 1.27, -0.85, 0.94, -0.3, -1.4, 0.96, 0.53, -0.27, -0.11, 1.0, -0.77, -2.57, 1.66, 0.88, 1.03] }],
        ['tbl', {
          head: [[`優點`, `Strengths`], [`限制`, `Limitations`]],
          rows: [
            [[`不用假設回報服從甚麼分佈`, `No need to assume a distribution for returns`], [`只能重演選定期間內發生過的事`, `It can only replay what happened in the chosen window`]],
            [[`自然保留真實的肥尾和資產之間的相關`, `Real fat tails and correlations between assets come for free`], [`結果很依賴期間的選擇：平靜期會低估風險`, `Results depend heavily on the window: a calm period understates risk`]],
            [[`容易理解，也容易向管理層解釋`, `Easy to understand and to explain to management`], [`不能回答「如果出現前所未見的情況」這類問題`, `Cannot answer "what if something new happens" questions`]]
          ]
        }],
        ['p', `除了風險值，歷史模擬亦用於回測（backtesting）投資策略，以及檢查對沖在過去的市場環境中是否有效。由於它只能重演過去，通常會配合壓力測試（stress testing），加入歷史上沒有出現過、但有可能發生的極端情景。`,
              `Besides VaR, historical simulation is used to backtest investment strategies and to check whether hedges would have worked in past markets. Because it can only replay the past, it is usually paired with stress testing, which adds extreme scenarios that have not happened but could.`],
        ['key', `歷史模擬用過去真實的變動作情景，不必假設分佈，但只能看到選定期間內發生過的事。`,
                `Historical simulation uses real past changes as scenarios and needs no distributional assumption, but it sees only what happened in the chosen window.`]
      ]
    },
    {
      id: 'l2',
      title: [`自助法重抽樣`, `Bootstrap resampling`],
      blocks: [
        ['p', `自助法（bootstrap）把手上的樣本當作母體，從中以放回抽樣（sampling with replacement）的方式抽出很多個同樣大小的新樣本，每次計算一次所需的統計量。這些統計量的分佈，就是原統計量抽樣分佈的估計。`,
              `The bootstrap treats the sample in hand as if it were the population, draws many new samples of the same size from it with replacement, and computes the statistic of interest each time. The distribution of those statistics estimates the original statistic's sampling distribution.`],
        ['ex', `例子：用自助法估計標準誤`, `Example: a standard error by bootstrap`,
              `你有一隻基金 20 年的年回報。從這 20 個數字中有放回地抽 20 個（有些年份會重複，有些不會出現），計算平均數；重複 1,000 次，得到 1,000 個平均數。這 1,000 個平均數的標準差，就是平均回報標準誤的自助法估計，結果會接近公式 s ÷ √n。同樣的方法可以用在中位數、夏普比率等沒有簡單公式的統計量上，並由第 2.5 和第 97.5 百分位得出 95% 置信區間。`,
              `You have a fund's 20 annual returns. Draw 20 from them with replacement (some years repeat, some are left out) and compute the mean; repeat 1,000 times for 1,000 means. Their standard deviation is the bootstrap estimate of the mean's standard error, close to the formula s ÷ √n. The same method works for statistics with no simple formula, such as the median or a Sharpe ratio, and the 2.5th and 97.5th percentiles give a 95% confidence interval.`],
        ['p', `自助法亦可以用來產生將來的情景：每年隨機抽一個過去的年回報，連成一條將來的路徑。這樣保留了回報分佈的真實形狀（包括肥尾和偏態），不必假設常態分佈。下面的計算器用 20 個示例年回報模擬一個退休組合。`,
              `The bootstrap can also generate future scenarios: draw a past annual return at random for each year and string them into a future path. That keeps the real shape of the return distribution, fat tails and skew included, without assuming normality. The calculator below simulates a retirement portfolio from 20 illustrative annual returns.`],
        ['w', 'mcsim', { mode: 'bs', v0: 1000000, wd: 45000, years: 30, mu: 6, sd: 12 }],
        ['tbl', {
          head: [[`優點`, `Strengths`], [`限制`, `Limitations`]],
          rows: [
            [[`不用假設分佈，也不用推導公式`, `No distributional assumption and no formula to derive`], [`結果離不開原樣本：樣本不具代表性，結果也不會`, `It cannot escape the original sample: if the sample is unrepresentative, so are the results`]],
            [[`適用於幾乎任何統計量`, `Works for almost any statistic`], [`逐個抽樣會破壞數據之間的時間關係，例如波動的聚集`, `Drawing values one at a time breaks links over time, such as volatility clustering`]],
            [[`保留真實數據的肥尾和偏態`, `Keeps the real data's fat tails and skew`], [`小樣本中的極端值會被重複使用，影響很大`, `Extreme values in a small sample get reused and carry great weight`]]
          ]
        }],
        ['p', `為保留時間上的關係，可以採用區塊自助法（block bootstrap）：每次抽出一段連續的數據，而不是單一數值。`,
              `To keep relationships over time, a block bootstrap draws runs of consecutive observations instead of single values.`],
        ['key', `自助法以放回抽樣從樣本重抽，估計統計量的抽樣分佈，或產生保留真實分佈形狀的將來情景。`,
                `The bootstrap resamples the sample with replacement to estimate a statistic's sampling distribution, or to build future scenarios that keep the real shape of the data.`]
      ]
    },
    {
      id: 'l3',
      title: [`蒙地卡羅模擬`, `Monte Carlo simulation`],
      blocks: [
        ['p', `蒙地卡羅模擬（Monte Carlo simulation）不直接使用歷史數據，而是先為風險因素假設機率分佈和參數，再用電腦產生大量隨機數字，計算每一個情景的結果。只要模型寫得出來，就可以模擬，所以它是分析複雜問題的通用工具。`,
              `Monte Carlo simulation does not use historical data directly. It assumes probability distributions and parameters for the risk factors, has a computer generate a large number of random draws, and computes the outcome of each scenario. If you can write the model down, you can simulate it, so it is a general tool for complex problems.`],
        ['ol', [`定義要研究的結果，例如 30 年後的資產或期權的收益。`,
                 `建立模型，為每個風險因素選擇分佈和參數（例如平均數、標準差和相關係數）。`,
                 `產生隨機數字，轉換成風險因素的數值。`,
                 `按模型計算這個情景的結果。`,
                 `重複很多次，例如 1,000 至 100,000 次。`,
                 `分析結果的分佈：平均數、百分位數、達不到目標的機率等。`],
               [`Define the outcome to study, such as assets after 30 years or an option's payoff.`,
                `Build the model, choosing a distribution and parameters for each risk factor (means, standard deviations, correlations).`,
                `Generate random numbers and turn them into risk-factor values.`,
                `Compute the outcome of that scenario from the model.`,
                `Repeat many times, say 1,000 to 100,000.`,
                `Analyse the distribution of outcomes: the mean, percentiles, the chance of missing a goal.`]],
        ['ex', `例子：退休組合會不會用完？`, `Example: will a retirement portfolio run out?`,
              `退休人士有 100 萬元，每年年底提取 4.5 萬元，打算維持 30 年。假設每年回報服從常態分佈，平均 6%、標準差 12%。模擬 1,000 條路徑後，大約一成多的路徑在 30 年內用完資金；期末資產的中位數仍有 140 萬元左右，但第 10 百分位已經是 0。單看平均回報 6% 高於 4.5% 的提取率，會錯誤地以為十分安全。`,
              `A retiree has $1 million, withdraws $45,000 at each year-end and wants it to last 30 years. Assume annual returns are normal with a 6% mean and a 12% standard deviation. Across 1,000 simulated paths a little over one in ten runs out within 30 years; median ending assets are still around $1.4 million, but the 10th percentile is already zero. Judging by the 6% mean return being above the 4.5% withdrawal rate alone would wrongly suggest it is very safe.`],
        ['w', 'mcsim', { mode: 'mc', v0: 1000000, wd: 45000, years: 30, mu: 6, sd: 12 }],
        ['p', `其他常見用途包括：為收益取決於價格路徑的期權定價（例如以平均價計算的亞洲期權）；估計組合的風險值；測試退休金計劃和保險公司在不同情景下的償付能力；以及在推出新策略前檢查它在各種市況下的表現。`,
              `Other common uses include pricing options whose payoff depends on the price path, such as Asian options settled on an average price; estimating a portfolio's VaR; testing whether a pension plan or insurer stays solvent across scenarios; and checking how a new strategy behaves across market conditions before launching it.`],
        ['warn', `以為模擬次數越多，結果就越接近現實。增加次數只會減少模擬本身的抽樣誤差；如果假設的分佈或參數錯了（例如低估了肥尾或相關係數），模擬一百萬次的結果同樣錯誤。`,
                 `Thinking more trials bring the result closer to reality. More trials only cut the simulation's own sampling error; if the assumed distribution or parameters are wrong, say by understating fat tails or correlations, a million trials are just as wrong.`],
        ['tbl', {
          head: [[``, ``], [`歷史模擬`, `Historical`], [`自助法`, `Bootstrap`], [`蒙地卡羅`, `Monte Carlo`]],
          rows: [
            [[`情景來源`, `Scenarios come from`], [`過去真實的變動，按原順序`, `Real past changes, in order`], [`從樣本隨機重抽`, `Random resampling of the sample`], [`假設的分佈`, `Assumed distributions`]],
            [[`要假設分佈嗎`, `Distribution assumed?`], [`不用`, `No`], [`不用`, `No`], [`要`, `Yes`]],
            [[`可以產生新的情景嗎`, `New scenarios possible?`], [`不能`, `No`], [`只能重組舊數值`, `Only recombined old values`], [`可以`, `Yes`]],
            [[`主要風險`, `Main risk`], [`期間選擇不當`, `A poorly chosen window`], [`樣本不具代表性`, `An unrepresentative sample`], [`模型和參數錯誤`, `A wrong model or parameters`]]
          ]
        }],
        ['key', `蒙地卡羅模擬按假設的分佈產生大量情景，適合複雜和路徑依賴的問題；它的準確度取決於假設，而不是模擬次數。`,
                `Monte Carlo simulation generates many scenarios from assumed distributions and suits complex, path-dependent problems; its accuracy depends on the assumptions, not the number of trials.`]
      ]
    }
  ],
  quiz: [
    [`歷史模擬的主要限制是甚麼？`, `What is the main limitation of historical simulation?`,
      [[`它必須假設回報服從常態分佈`, `It must assume normally distributed returns`], [`它只能重演選定期間內發生過的事`, `It can only replay events in the chosen window`], [`它不能使用資產之間真實的相關`, `It cannot use the real correlations between assets`]], 1,
      `歷史模擬不用假設分佈，但看不到期間以外的情況。`, `It needs no distributional assumption but cannot see beyond its window.`],
    [`用 500 日數據做歷史模擬，95% 的一日風險值是哪一個結果？`, `Using 500 days of history, which result is the one-day 95% VaR?`,
      [[`第 5 差的結果`, `The 5th worst result`], [`第 25 差的結果`, `The 25th worst result`], [`第 50 差的結果`, `The 50th worst result`]], 1,
      `500 × 5% = 25，所以是第 25 差的結果。`, `500 × 5% = 25, so the 25th worst.`],
    [`自助法怎樣產生新樣本？`, `How does the bootstrap form new samples?`,
      [[`從觀察到的樣本中放回抽樣`, `By sampling the observed data with replacement`], [`從母體中不放回抽樣`, `By sampling the population without replacement`], [`從以樣本平均數為中心的常態分佈抽樣`, `By drawing from a normal centred on the sample mean`]], 0,
      `自助法把樣本當作母體，每次有放回地抽出同樣大小的新樣本。`, `It treats the sample as the population and draws same-size samples with replacement.`],
    [`以下哪一項是自助法的合適用途？`, `Which is a good use of the bootstrap?`,
      [[`證明一個策略將來一定有效`, `Proving that a strategy will keep working in the future`], [`估計沒有簡單公式的統計量的標準誤`, `Finding the standard error of a statistic with no simple formula`], [`完全消除所有的抽樣誤差`, `Removing every source of sampling error entirely`]], 1,
      `例如中位數或夏普比率的標準誤和置信區間。`, `For example the standard error and confidence interval of a median or a Sharpe ratio.`],
    [`蒙地卡羅模擬與歷史模擬最大的分別是甚麼？`, `What most sets Monte Carlo simulation apart from historical simulation?`,
      [[`它要假設風險因素的分佈和參數`, `It assumes distributions and parameters for the risk factors`], [`它只能使用常態分佈`, `It can only use the normal distribution`], [`它需要比歷史模擬更長的歷史數據`, `It needs a longer history than historical simulation`]], 0,
      `蒙地卡羅模擬由假設的分佈產生隨機情景，分佈不一定是常態。`, `It draws random scenarios from assumed distributions, which need not be normal.`],
    [`以下哪一項最適合用蒙地卡羅模擬？`, `Which task suits Monte Carlo simulation best?`,
      [[`為收益取決於價格路徑的期權定價`, `Pricing an option whose payoff depends on the price path`], [`為持有至到期的國庫券定價`, `Pricing a Treasury bill held to maturity`], [`計算過去回報的算術平均數`, `Computing the arithmetic mean of past returns`]], 0,
      `路徑依賴的收益很難有公式，模擬大量價格路徑是常用方法。`, `Path-dependent payoffs rarely have formulas, so simulating many price paths is the usual method.`],
    [`把蒙地卡羅模擬的次數由 1,000 次增加到 100,000 次，會有甚麼效果？`, `Raising a Monte Carlo simulation from 1,000 to 100,000 trials…`,
      [[`同時修正模型假設的錯誤`, `also fixes errors in the model's assumptions`], [`減少抽樣誤差，但修正不了假設`, `cuts sampling error, not errors in assumptions`], [`保證結果與將來的實際情況相符`, `guarantees the result will match the future`]], 1,
      `更多次數令估計更穩定，但結果仍然取決於假設是否正確。`, `More trials steady the estimates, but results still rest on the assumptions.`],
    [`退休規劃的蒙地卡羅模擬顯示「資產耗盡的機率是 15%」，意思是甚麼？`, `A retirement Monte Carlo reports a 15% chance of running out. What does it mean?`,
      [[`組合的價值會下跌 15%`, `The portfolio will lose 15% of its value`], [`回報會比平均數低 15%`, `Returns will be 15% below the mean`], [`15% 的模擬路徑在期內用完資金`, `15% of the simulated paths ran out of money`]], 2,
      `它是模擬路徑中資金耗盡的比例，取決於所用的假設。`, `It is the share of simulated paths that ran dry, given the assumptions used.`]
  ],
  terms: [
    [`模擬`, `Simulation`, `產生大量可能情景，研究結果分佈的方法。`, `Generating many possible scenarios to study the distribution of outcomes.`],
    [`歷史模擬`, `Historical simulation`, `把過去真實的變動套用在今天的組合上。`, `Applying real past changes to today's portfolio.`],
    [`風險值`, `Value at risk (VaR)`, `在指定置信水平下，一段期間內的最大預期尾部損失。`, `The largest loss expected over a period at a given confidence level.`],
    [`預期尾部損失`, `Expected shortfall`, `比風險值更差的結果的平均虧損。`, `The average loss in outcomes worse than the VaR.`],
    [`回測`, `Backtesting`, `用歷史數據測試策略過去的表現。`, `Testing how a strategy would have performed on historical data.`],
    [`壓力測試`, `Stress testing`, `用極端但可能發生的情景測試組合。`, `Testing a portfolio against extreme but plausible scenarios.`],
    [`自助法`, `Bootstrap`, `從樣本有放回地重抽，估計統計量的分佈。`, `Resampling the sample with replacement to estimate a statistic's distribution.`],
    [`放回抽樣`, `Sampling with replacement`, `抽出的數值放回去，可以再被抽中。`, `Drawing values that are put back and can be drawn again.`],
    [`區塊自助法`, `Block bootstrap`, `每次抽出一段連續數據，保留時間上的關係。`, `Resampling runs of consecutive data to keep links over time.`],
    [`蒙地卡羅模擬`, `Monte Carlo simulation`, `按假設的分佈產生隨機情景的模擬。`, `Simulation that draws random scenarios from assumed distributions.`],
    [`路徑依賴`, `Path dependence`, `結果取決於整條價格路徑，而不只是最後的價格。`, `An outcome that depends on the whole price path, not just the final price.`]
  ]
});
