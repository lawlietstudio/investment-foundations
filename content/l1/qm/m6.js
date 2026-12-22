/* CFA Level I · Quantitative Methods · LM6 — Statistical Distributions for Financial Asset Prices and Returns (original content) */
IF.addModule({
  id: 'qm6',
  intro: [
    `將來的回報不確定，只能用機率描述。本單元由機率分佈開始，計算期望值、方差和協方差；再加入條件：在不同經濟情況下的期望回報，以及怎樣用全期望公式合併；然後介紹金融上常見的分佈；最後用貝葉斯定理，在得到新資訊後更新機率。`,
    `Future returns are uncertain and can only be described with probabilities. This module starts from probability distributions to compute expected values, variances and covariances; adds conditions, such as expected returns in different states of the economy and how the total probability rule combines them; introduces the distributions common in finance; and ends with Bayes' formula for updating probabilities when new information arrives.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`期望值、方差和協方差`, `Expected value, variance and covariance`],
      blocks: [
        ['p', `隨機變數（random variable）是結果不確定的變數，例如明年的股票回報。機率分佈（probability distribution）列出每個可能結果和它的機率；每個機率介乎 0 和 1，所有結果的機率加起來等於 1。結果可以數得出（離散分佈）或在一個範圍內取任何數值（連續分佈）。`,
              `A random variable has an uncertain outcome, such as next year's stock return. A probability distribution lists each possible outcome and its probability; each probability lies between 0 and 1 and together they sum to 1. Outcomes can be countable (a discrete distribution) or any value in a range (a continuous one).`],
        ['ul', [`<b>加法規則</b>：P(A 或 B) = P(A) + P(B) − P(A 和 B)。`,
                `<b>乘法規則</b>：P(A 和 B) = P(A | B) × P(B)，P(A | B) 是已知 B 發生時 A 的條件機率。`,
                `<b>獨立事件</b>：P(A | B) = P(A)，所以 P(A 和 B) = P(A) × P(B)。`],
              [`<b>Addition rule</b>: P(A or B) = P(A) + P(B) − P(A and B).`,
               `<b>Multiplication rule</b>: P(A and B) = P(A | B) × P(B), where P(A | B) is the probability of A given that B happens.`,
               `<b>Independent events</b>: P(A | B) = P(A), so P(A and B) = P(A) × P(B).`]],
        ['f', `E(X) = Σ P(xᵢ) xᵢ；σ²(X) = Σ P(xᵢ)[xᵢ − E(X)]²；Cov(X, Y) = Σ P(sᵢ)[xᵢ − E(X)][yᵢ − E(Y)]`, `按機率加權的期望值、方差和協方差（sᵢ 是第 i 個情景）`, `Probability-weighted expected value, variance and covariance (sᵢ is scenario i)`],
        ['p', `這些是無條件（unconditional）的量度：它們把所有可能情況按機率合併，不假設任何一種情況已經發生。注意這裏是按機率加權，和上一個單元按歷史數據計算的樣本統計量不同。`,
              `These are unconditional measures: they combine every possible case by its probability without assuming any one has happened. Note they are probability-weighted, unlike the sample statistics from historical data in the last module.`],
        ['ex', `例子：三個經濟情景`, `Example: three economic scenarios`,
              `擴張的機率 30%，股票基金回報 18%、債券基金 2%；平穩增長的機率 50%，回報 8% 和 6%；衰退的機率 20%，回報 −12% 和 5%。股票基金的期望回報 = 0.3 × 18 + 0.5 × 8 + 0.2 × (−12) = 7.0%，債券基金 = 4.6%。股票基金的方差 = 0.3 × 11² + 0.5 × 1² + 0.2 × 19² = 109，標準差 10.44%。協方差 = 0.3 × 11 × (−2.6) + 0.5 × 1 × 1.4 + 0.2 × (−19) × 0.4 = −9.4，相關係數 −0.52：債券基金在股票表現差時表現較好。`,
              `Expansion has a 30% probability, with the equity fund returning 18% and the bond fund 2%; steady growth 50%, returning 8% and 6%; recession 20%, returning −12% and 5%. The equity fund's expected return = 0.3 × 18 + 0.5 × 8 + 0.2 × (−12) = 7.0%; the bond fund's = 4.6%. The equity fund's variance = 0.3 × 11² + 0.5 × 1² + 0.2 × 19² = 109, a standard deviation of 10.44%. Covariance = 0.3 × 11 × (−2.6) + 0.5 × 1 × 1.4 + 0.2 × (−19) × 0.4 = −9.4, a correlation of −0.52: the bond fund does better when shares do badly.`],
        ['w', 'scen', {}],
        ['p', `有了期望回報和協方差，就可以計算組合的期望回報：60% 股票基金加 40% 債券基金，期望回報 = 0.6 × 7.0% + 0.4 × 4.6% = 6.04%。組合的風險則要用到協方差，在「投資組合的回報與風險」單元會詳細計算。`,
              `With expected returns and covariances you can compute a portfolio's expected return: 60% in the equity fund and 40% in the bond fund gives 0.6 × 7.0% + 0.4 × 4.6% = 6.04%. The portfolio's risk also needs the covariance; the module on portfolio return and risk works it out in full.`],
        ['key', `期望值 = 按機率加權的平均結果；方差和協方差同樣按機率加權，衡量偏離期望值的程度和兩者一起變動的程度。`,
                `Expected value = the probability-weighted average outcome; variance and covariance are likewise probability-weighted, measuring spread around the expectation and how two variables move together.`]
      ]
    },
    {
      id: 'l2',
      title: [`條件期望與全期望公式`, `Conditional expectations and the total probability rule`],
      blocks: [
        ['p', `條件期望值（conditional expected value）是在某個情況已經發生的前提下的期望值，記作 E(X | S)。投資分析經常這樣思考：「如果經濟擴張，這隻股票預期回報多少？如果衰退呢？」把每個情況的條件期望值按該情況的機率加權，就得到無條件期望值，這就是全期望公式（total probability rule for expected value）。`,
              `A conditional expected value is the expectation given that some case has occurred, written E(X | S). Investment analysis often thinks this way: what is the stock's expected return if the economy expands, and if it slips into recession? Weighting each case's conditional expectation by the probability of that case gives the unconditional expectation: the total probability rule for expected value.`],
        ['f', `P(A) = Σ P(A | Sᵢ) P(Sᵢ)；E(X) = Σ E(X | Sᵢ) P(Sᵢ)`, `全機率公式和全期望公式（Sᵢ 互相排斥且包含所有情況）`, `The total probability rule for probabilities and for expected values (the Sᵢ are mutually exclusive and exhaustive)`],
        ['ex', `例子：用樹狀圖計算期望回報`, `Example: an expected return from a tree diagram`,
              `經濟擴張的機率 60%：擴張時股票有 70% 機會回報 20%、30% 機會回報 5%，所以 E(R | 擴張) = 15.5%。衰退的機率 40%：衰退時有 40% 機會回報 5%、60% 機會回報 −15%，E(R | 衰退) = −7%。無條件期望回報 = 0.6 × 15.5% + 0.4 × (−7%) = 6.5%。每條路徑的聯合機率是兩段機率相乘，例如擴張而且回報 20% 的機率 = 0.6 × 0.7 = 0.42。`,
              `Expansion has a 60% probability: in expansion the stock returns 20% with a 70% chance and 5% with a 30% chance, so E(R | expansion) = 15.5%. Recession has a 40% probability: then it returns 5% with a 40% chance and −15% with a 60% chance, so E(R | recession) = −7%. The unconditional expected return = 0.6 × 15.5% + 0.4 × (−7%) = 6.5%. Each path's joint probability multiplies its two branches; expansion with a 20% return has 0.6 × 0.7 = 0.42.`],
        ['w', 'tree', { p: 60 }],
        ['p', `條件方差（conditional variance）是某個情況內結果的分散程度。無條件方差由兩部分組成：各情況內的分散（條件方差的平均），加上各情況的條件期望值之間的差距。上例中，條件標準差只有 6.87% 和 9.80%，但無條件標準差是 13.72%，因為擴張和衰退兩種情況的期望回報相差很遠。`,
              `A conditional variance is the spread of outcomes within one case. The unconditional variance has two parts: the spread within each case (the average conditional variance) plus the differences between the cases' conditional expectations. Above, the conditional standard deviations are only 6.87% and 9.80%, yet the unconditional one is 13.72%, because expected returns in expansion and recession are so far apart.`],
        ['p', `協方差和相關係數同樣可以有條件：資產之間的相關係數在市場平穩時可能很低，在危機中卻會急升，正好在投資者最需要分散風險時，分散的效果減弱。`,
              `Covariances and correlations can be conditional too: assets that are barely correlated in calm markets can become highly correlated in a crisis, weakening diversification just when investors need it most.`],
        ['key', `E(X) = Σ E(X | Sᵢ) P(Sᵢ)。按情況分析再用機率合併，同時要留意情況之間的差距也會增加整體風險。`,
                `E(X) = Σ E(X | Sᵢ) P(Sᵢ). Analyse case by case, combine with probabilities, and remember that the gaps between cases add to overall risk.`]
      ]
    },
    {
      id: 'l3',
      title: [`金融中常見的分佈`, `Distributions common in finance`],
      blocks: [
        ['tbl', {
          head: [[`分佈`, `Distribution`], [`特點`, `Features`], [`平均數和方差`, `Mean and variance`], [`金融上的用途`, `Use in finance`]],
          rows: [
            [[`離散均勻分佈`, `Discrete uniform`], [`有限個結果，每個機率相同`, `A finite set of equally likely outcomes`], [`—`, `—`], [`簡單模擬，例如擲骰子`, `Simple simulations, like a die`]],
            [[`二項分佈`, `Binomial`], [`n 次獨立試驗，每次成功機率 p，計算成功次數`, `Successes in n independent trials, each with probability p`], [`np；np(1 − p)`, `np; np(1 − p)`], [`基金經理跑贏指數的年數；二項式股價樹`, `Years a manager beats the index; binomial price trees`]],
            [[`連續均勻分佈`, `Continuous uniform`], [`a 至 b 之間任何數值機會相同`, `Any value between a and b equally likely`], [`(a + b) ÷ 2；(b − a)² ÷ 12`, `(a + b) ÷ 2; (b − a)² ÷ 12`], [`產生隨機數字的起點`, `The starting point for random numbers`]],
            [[`常態分佈`, `Normal`], [`以平均數為中心對稱，偏態 0，峰態 3`, `Symmetric about the mean, skew 0, kurtosis 3`], [`μ；σ²`, `μ; σ²`], [`回報的基本模型；常態變數的線性組合仍是常態`, `The basic model of returns; linear combinations stay normal`]],
            [[`對數常態分佈`, `Lognormal`], [`ln X 是常態分佈；不會低於 0，右偏`, `ln X is normal; never below 0, skewed right`], [`e^(μ + σ²/2) 等`, `e^(μ + σ²/2) and so on`], [`資產價格`, `Asset prices`]],
            [[`t 分佈`, `Student's t`], [`對稱，尾部比常態厚；自由度越高越接近常態`, `Symmetric with fatter tails; nears the normal as df rises`], [`0；ν ÷ (ν − 2)`, `0; ν ÷ (ν − 2)`], [`小樣本的估計和檢驗`, `Estimates and tests with small samples`]],
            [[`卡方分佈`, `Chi-square`], [`不會低於 0，右偏；由自由度決定`, `Never below 0, skewed right; set by df`], [`ν；2ν`, `ν; 2ν`], [`檢驗方差；列聯表檢驗`, `Tests of a variance; contingency tables`]],
            [[`F 分佈`, `F`], [`兩個卡方變數之比；有兩個自由度`, `A ratio of two chi-squares, with two df`], [`—`, `—`], [`比較兩個方差；迴歸的整體檢驗`, `Comparing two variances; the overall regression test`]]
          ]
        }],
        ['ex', `例子：二項分佈`, `Example: the binomial distribution`,
              `一位基金經理每年有 60% 機會跑贏指數，而且每年獨立。10 年內跑贏的年數服從 n = 10、p = 0.6 的二項分佈：平均 6 年，方差 2.4。剛好跑贏 8 年的機率 = C(10, 8) × 0.6⁸ × 0.4² = 12.1%，最少 8 年的機率約 16.7%。`,
              `A fund manager has a 60% chance of beating the index each year, independently. The number of winning years out of 10 is binomial with n = 10 and p = 0.6: a mean of 6 years and a variance of 2.4. The chance of exactly 8 is C(10, 8) × 0.6⁸ × 0.4² = 12.1%, and of 8 or more about 16.7%.`],
        ['w', 'dist', { tab: 'bin', n: 10, p: 60, k: 8, s0: 100, mu: 8, sd: 25, years: 5, df: 5 }],
        ['p', `常態分佈完全由平均數和標準差決定。要計算機率，先把數值標準化：z = (X − μ) ÷ σ，再查標準常態分佈。例如組合的期望回報 7%、標準差 15%，明年虧損（回報低於 0）的機率 = N((0 − 7) ÷ 15) = N(−0.47) ≈ 32%。`,
              `A normal distribution is fixed by its mean and standard deviation. To find a probability, standardise first, z = (X − μ) ÷ σ, then use the standard normal. With a 7% expected return and a 15% standard deviation, the chance of a loss next year = N((0 − 7) ÷ 15) = N(−0.47) ≈ 32%.`],
        ['w', 'normal', { mean: 7, sd: 15, x: 0 }],
        ['p', `如果連續複利回報服從常態分佈，價格就服從對數常態分佈。價格不會低於 0，分佈向右偏，所以平均價格高於中位數價格。在計算器的「對數常態分佈」中，把年數拉長，可以看到分佈越來越右偏。`,
              `If continuously compounded returns are normal, prices are lognormal. A price cannot go below 0 and the distribution is skewed right, so the mean price is above the median. In the calculator's lognormal tab, lengthen the horizon to see the skew grow.`],
        ['warn', `用常態分佈描述價格。常態分佈容許負數，但價格不會低於 0；描述價格應該用對數常態分佈，描述（連續複利）回報才用常態分佈。`,
                 `Using a normal distribution for prices. A normal distribution allows negative values, but a price cannot fall below 0; use the lognormal for prices and the normal for (continuously compounded) returns.`],
        ['key', `二項分佈數成功次數；常態分佈描述回報；對數常態分佈描述價格；t、卡方和 F 分佈用於估計和檢驗。`,
                `The binomial counts successes; the normal describes returns; the lognormal describes prices; the t, chi-square and F distributions serve estimation and testing.`]
      ]
    },
    {
      id: 'l4',
      title: [`貝葉斯更新`, `Bayesian updating`],
      blocks: [
        ['p', `投資者經常要在得到新資訊後修正判斷。貝葉斯定理（Bayes' formula）把原本的機率（先驗機率，prior probability）和新資訊結合，得出更新後的機率（後驗機率，posterior probability）。`,
              `Investors often need to revise a view when new information arrives. Bayes' formula combines the original probability, the prior, with the new information to give the updated probability, the posterior.`],
        ['f', `P(事件 | 資訊) = P(資訊 | 事件) × P(事件) ÷ P(資訊)，其中 P(資訊) = Σ P(資訊 | 情況ᵢ) P(情況ᵢ)`, `貝葉斯定理`, `Bayes' formula`],
        ['ol', [`寫出先驗機率：在新資訊出現前，事件的機率。`,
                `寫出每種情況下出現該資訊的機率（似然）。`,
                `用全機率公式計算出現該資訊的總機率。`,
                `相除得出後驗機率。`],
               [`Write down the prior: the event's probability before the news.`,
                `Write down how likely the news is in each case (the likelihoods).`,
                `Use the total probability rule for the overall chance of the news.`,
                `Divide to get the posterior.`]],
        ['ex', `例子：分析員下調評級之後`, `Example: after an analyst downgrade`,
              `你估計一間公司明年削減股息的機率是 20%。過去的經驗顯示，公司會削減股息時，分析員事前下調評級的機率是 70%；不會削減時，也有 10% 機會下調。現在分析員下調了評級。P(下調) = 0.7 × 0.2 + 0.1 × 0.8 = 22%；P(削減 | 下調) = 0.14 ÷ 0.22 = 63.6%。一個下調，令削減股息的機率由 20% 升至 64%。`,
              `You put the chance of a dividend cut next year at 20%. Experience shows that when a company will cut, analysts downgrade it beforehand 70% of the time; when it will not, they still downgrade 10% of the time. An analyst has just downgraded it. P(downgrade) = 0.7 × 0.2 + 0.1 × 0.8 = 22%; P(cut | downgrade) = 0.14 ÷ 0.22 = 63.6%. One downgrade lifts the chance of a cut from 20% to 64%.`],
        ['w', 'bayes', { prior: 20, hit: 70, fa: 10 }],
        ['warn', `忽略先驗機率（基本比率謬誤）。事件本身很罕見時，即使訊號相當準確，後驗機率也未必很高：如果只有 1% 公司造假，審計測試能找出 90% 的造假個案，但對誠實公司也有 5% 誤報，測試報警後公司真的造假的機率只有 0.009 ÷ (0.009 + 0.0495) = 15.4%。`,
                 `Ignoring the prior, the base-rate fallacy. When an event is rare, even a fairly accurate signal may not make it likely: if 1% of companies commit fraud and an audit test catches 90% of frauds but also flags 5% of honest firms, a flagged firm is a fraud only 0.009 ÷ (0.009 + 0.0495) = 15.4% of the time.`],
        ['key', `後驗機率 = 似然 × 先驗機率 ÷ 資訊的總機率。新資訊越能區分不同情況，更新的幅度越大；但先驗機率同樣重要。`,
                `Posterior = likelihood × prior ÷ overall probability of the information. The better the news separates the cases, the bigger the update, but the prior matters just as much.`]
      ]
    }
  ],
  quiz: [
    [`三個情景的機率是 25%、50%、25%，回報是 20%、10%、−10%。期望回報是多少？`, `Three scenarios have probabilities of 25%, 50% and 25% and returns of 20%, 10% and −10%. What is the expected return?`,
      [[`6.7%`, `6.7%`], [`7.5%`, `7.5%`], [`10.0%`, `10.0%`]], 1,
      `0.25 × 20 + 0.5 × 10 + 0.25 × (−10) = 7.5%；6.7% 沒有按機率加權。`, `0.25 × 20 + 0.5 × 10 + 0.25 × (−10) = 7.5%; 6.7% ignores the probabilities.`],
    [`同一組情景的標準差是多少？`, `What is the standard deviation for the same scenarios?`,
      [[`10.90%`, `10.90%`], [`12.47%`, `12.47%`], [`8.66%`, `8.66%`]], 0,
      `方差 = 0.25 × 12.5² + 0.5 × 2.5² + 0.25 × 17.5² = 118.75，標準差 = 10.90%。`, `Variance = 0.25 × 12.5² + 0.5 × 2.5² + 0.25 × 17.5² = 118.75, so the SD is 10.90%.`],
    [`衰退的機率是 30%。衰退時期望回報 −5%，否則 12%。無條件期望回報是多少？`, `Recession has a 30% probability. The expected return is −5% in recession and 12% otherwise. What is the unconditional expected return?`,
      [[`3.5%`, `3.5%`], [`8.5%`, `8.5%`], [`6.9%`, `6.9%`]], 2,
      `全期望公式：0.3 × (−5%) + 0.7 × 12% = 6.9%。`, `Total probability rule: 0.3 × (−5%) + 0.7 × 12% = 6.9%.`],
    [`n = 20、p = 0.3 的二項分佈，平均數和方差是多少？`, `For a binomial distribution with n = 20 and p = 0.3, what are the mean and variance?`,
      [[`平均數 6，方差 4.2`, `Mean 6, variance 4.2`], [`平均數 6，方差 6.0`, `Mean 6, variance 6.0`], [`平均數 14，方差 4.2`, `Mean 14, variance 4.2`]], 0,
      `np = 6；np(1 − p) = 20 × 0.3 × 0.7 = 4.2。`, `np = 6; np(1 − p) = 20 × 0.3 × 0.7 = 4.2.`],
    [`描述不會跌穿 0 的股價，最適合用哪一種分佈？`, `Which distribution best describes share prices, which cannot fall below zero?`,
      [[`常態分佈`, `Normal`], [`對數常態分佈`, `Lognormal`], [`連續均勻分佈`, `Continuous uniform`]], 1,
      `對數常態分佈不會低於 0，而且向右偏。`, `The lognormal is bounded below by 0 and skewed right.`],
    [`與標準常態分佈比較，自由度很低的 t 分佈有甚麼特點？`, `Compared with the standard normal, what is true of a t distribution with few degrees of freedom?`,
      [[`尾部較厚`, `Fatter tails`], [`尾部較薄`, `Thinner tails`], [`不再對稱`, `It is no longer symmetric`]], 0,
      `t 分佈對稱，但極端數值的機率較高；自由度增加時接近常態分佈。`, `It is symmetric but gives extremes more probability, nearing the normal as df rises.`],
    [`先驗機率 30%。事件會發生時出現某訊號的機率是 80%，事件不會發生時是 20%。看到訊號後，事件的機率是多少？`, `The prior is 30%. A signal appears 80% of the time if the event will happen and 20% if not. After seeing the signal, what is the event's probability?`,
      [[`80.0%`, `80.0%`], [`63.2%`, `63.2%`], [`24.0%`, `24.0%`]], 1,
      `P(訊號) = 0.24 + 0.14 = 0.38；0.24 ÷ 0.38 = 63.2%。`, `P(signal) = 0.24 + 0.14 = 0.38; 0.24 ÷ 0.38 = 63.2%.`],
    [`連續複利回報服從常態分佈。將來價格的平均數與中位數比較會怎樣？`, `Continuously compounded returns are normal. How does the mean future price compare with the median?`,
      [[`平均數較低`, `The mean is lower`], [`兩者相同`, `They are the same`], [`平均數較高`, `The mean is higher`]], 2,
      `價格是對數常態分佈，向右偏，平均數 = 中位數 × e^(σ²T/2)。`, `Prices are lognormal and right-skewed: mean = median × e^(σ²T/2).`]
  ],
  terms: [
    [`隨機變數`, `Random variable`, `結果不確定的變數。`, `A variable with an uncertain outcome.`],
    [`機率分佈`, `Probability distribution`, `列出所有可能結果及其機率。`, `A list of all possible outcomes and their probabilities.`],
    [`期望值`, `Expected value`, `按機率加權的平均結果。`, `The probability-weighted average outcome.`],
    [`聯合機率`, `Joint probability`, `兩件事同時發生的機率。`, `The probability that two events both happen.`],
    [`條件機率`, `Conditional probability`, `已知另一件事發生時，某事發生的機率。`, `The probability of an event given that another has happened.`],
    [`獨立事件`, `Independent events`, `一件事發生與否不影響另一件事的機率。`, `Events where one happening does not change the other's probability.`],
    [`全機率公式`, `Total probability rule`, `把各情況下的條件機率或條件期望值按情況的機率合併。`, `Combining conditional probabilities or expectations by the probability of each case.`],
    [`條件期望值`, `Conditional expected value`, `在某情況已經發生的前提下的期望值。`, `The expected value given that some case has occurred.`],
    [`二項分佈`, `Binomial distribution`, `n 次獨立試驗中成功次數的分佈。`, `The distribution of successes in n independent trials.`],
    [`均勻分佈`, `Uniform distribution`, `所有結果（或範圍內所有數值）機會相同的分佈。`, `A distribution where every outcome, or every value in a range, is equally likely.`],
    [`常態分佈`, `Normal distribution`, `以平均數為中心、對稱的鐘形分佈。`, `A symmetric, bell-shaped distribution centred on its mean.`],
    [`對數常態分佈`, `Lognormal distribution`, `取自然對數後是常態分佈的分佈；不會低於 0。`, `A distribution whose natural log is normal; never below 0.`],
    [`t 分佈`, `Student's t-distribution`, `對稱但尾部比常態厚，由自由度決定。`, `Symmetric with fatter tails than the normal, set by its degrees of freedom.`],
    [`卡方分佈`, `Chi-square distribution`, `不會低於 0、向右偏的分佈，用於檢驗方差。`, `A non-negative, right-skewed distribution used to test a variance.`],
    [`F 分佈`, `F-distribution`, `兩個卡方變數之比的分佈，用於比較方差。`, `The distribution of a ratio of two chi-squares, used to compare variances.`],
    [`貝葉斯定理`, `Bayes' formula`, `用新資訊把先驗機率更新為後驗機率。`, `Updating a prior probability to a posterior using new information.`],
    [`先驗機率`, `Prior probability`, `得到新資訊之前的機率。`, `The probability before new information arrives.`],
    [`後驗機率`, `Posterior probability`, `考慮新資訊之後的機率。`, `The probability after taking the new information into account.`]
  ]
});
