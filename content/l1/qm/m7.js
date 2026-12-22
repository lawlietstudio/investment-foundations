/* CFA Level I · Quantitative Methods · LM7 — Estimation and Hypothesis Testing (original content) */
IF.addModule({
  id: 'qm7',
  intro: [
    `我們很少能觀察整個母體，通常只有一個樣本。本單元說明怎樣抽樣、樣本平均數的分佈為甚麼接近常態（中心極限定理）、怎樣建立置信區間，以及怎樣用假設檢驗判斷一個說法是否得到數據支持，包括第一類和第二類錯誤、檢驗功效、常見的參數檢驗和非參數檢驗。`,
    `We rarely see a whole population; usually we have a sample. This module covers how to sample, why the sample mean is close to normally distributed (the central limit theorem), how to build confidence intervals, and how to use hypothesis tests to judge whether the data support a claim, including Type I and Type II errors, power, and common parametric and non-parametric tests.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`抽樣方法與中心極限定理`, `Sampling and the central limit theorem`],
      blocks: [
        ['p', `母體（population）是我們關心的全部對象，例如所有加拿大上市公司；樣本（sample）是從中抽出的一部分。母體的特徵（例如平均數 μ）稱為參數（parameter），由樣本計算的數值（例如 X̄）稱為統計量（statistic）。統計量與參數之間的差距，稱為抽樣誤差（sampling error）。`,
              `A population is everything we care about, such as all Canadian listed companies; a sample is the part we draw from it. A feature of the population, such as its mean μ, is a parameter; a number computed from the sample, such as X̄, is a statistic. The gap between the statistic and the parameter is the sampling error.`],
        ['tbl', {
          head: [[`抽樣方法`, `Method`], [`做法`, `How it works`], [`特點`, `Features`]],
          rows: [
            [[`簡單隨機抽樣`, `Simple random sampling`], [`每個成員被抽中的機會相同`, `Every member has the same chance of selection`], [`基本方法；樣本大時具代表性`, `The basic method; representative in large samples`]],
            [[`系統抽樣`, `Systematic sampling`], [`排列後每隔 k 個抽一個`, `Take every k-th member of a list`], [`簡單；名單有周期時可能有偏差`, `Simple; biased if the list has a cycle`]],
            [[`分層隨機抽樣`, `Stratified random sampling`], [`先按特徵分組（層），再按比例從每層隨機抽樣`, `Split into groups (strata) by a feature, then sample each in proportion`], [`確保每組都有代表；例如按年期和信貸評級分層複製債券指數`, `Every group is represented; e.g. replicating a bond index by maturity and credit rating`]],
            [[`整群抽樣`, `Cluster sampling`], [`把母體分成群組，隨機選出整個群組`, `Split into clusters and pick whole clusters at random`], [`成本低，但準確度通常較低`, `Cheap, but usually less precise`]],
            [[`方便抽樣`, `Convenience sampling`], [`抽取最容易取得的成員`, `Take the members easiest to reach`], [`快捷，但可能有嚴重偏差`, `Quick, but possibly badly biased`]],
            [[`判斷抽樣`, `Judgmental sampling`], [`由研究者按經驗挑選`, `The researcher picks by experience`], [`依賴判斷，偏差難以量度`, `Depends on judgment; bias is hard to measure`]]
          ]
        }],
        ['p', `前四種屬機率抽樣（probability sampling），每個成員被抽中的機率已知；後兩種屬非機率抽樣，較快捷，但結果未必能推論到整個母體。`,
              `The first four are probability sampling, where every member's chance of selection is known; the last two are non-probability sampling: quicker, but the results may not generalise to the whole population.`],
        ['h3', `樣本平均數的分佈`, `The distribution of the sample mean`],
        ['p', `如果不斷從同一母體抽出大小為 n 的樣本，每次計算平均數，這些樣本平均數本身就有一個分佈，稱為抽樣分佈（sampling distribution）。它的平均數等於母體平均數 μ，標準差稱為標準誤（standard error）：`,
              `If we kept drawing samples of size n from the same population and computed each mean, those sample means would have a distribution of their own, the sampling distribution. Its mean equals the population mean μ, and its standard deviation is the standard error:`],
        ['f', `σ_X̄ = σ ÷ √n；σ 未知時用 s ÷ √n`, `樣本平均數的標準誤`, `Standard error of the sample mean`],
        ['p', `中心極限定理（central limit theorem）指出：只要母體的方差有限，不論母體是甚麼分佈，樣本足夠大時，樣本平均數的分佈都接近常態分佈，平均數是 μ、方差是 σ² ÷ n。一般以 n ≥ 30 作為「足夠大」的準則。下面三個母體都不是常態分佈，把樣本大小拉高，看看樣本平均數怎樣變成鐘形。`,
              `The central limit theorem says that, provided the population's variance is finite, the sample mean is close to normally distributed for large enough samples whatever the population's own distribution, with mean μ and variance σ² ÷ n. n ≥ 30 is the usual rule for large enough. None of the three populations below is normal; raise the sample size and watch the sample means take on a bell shape.`],
        ['w', 'clt', { tab: 'clt', only: true, pop: 'exp', n: 5 }],
        ['key', `標準誤 = σ ÷ √n：樣本越大，樣本平均數越準確。中心極限定理令我們可以用常態分佈為樣本平均數作推論。`,
                `Standard error = σ ÷ √n: the larger the sample, the more precise its mean. The central limit theorem lets us use the normal distribution to reason about sample means.`]
      ]
    },
    {
      id: 'l2',
      title: [`點估計與置信區間`, `Point estimates and confidence intervals`],
      blocks: [
        ['p', `點估計（point estimate）是用一個數字估計參數，例如用樣本平均數估計母體平均數。好的估計量（estimator）有三個特質：<b>無偏</b>（unbiased），期望值等於參數；<b>有效</b>（efficient），在所有無偏估計量中方差最小；<b>一致</b>（consistent），樣本越大越準確。`,
              `A point estimate uses a single number for a parameter, such as the sample mean for the population mean. A good estimator is <b>unbiased</b>, with an expected value equal to the parameter; <b>efficient</b>, with the smallest variance among unbiased estimators; and <b>consistent</b>, growing more accurate as the sample grows.`],
        ['p', `置信區間（confidence interval）則給出一個範圍，並說明這個方法有多可靠：`,
              `A confidence interval gives a range instead, along with how reliable the method is:`],
        ['f', `點估計 ± 可靠因子 × 標準誤；σ 已知：X̄ ± z_α/2 × σ ÷ √n；σ 未知：X̄ ± t_α/2 × s ÷ √n`, `置信區間的一般形式`, `The general form of a confidence interval`],
        ['tbl', {
          head: [[`置信水平`, `Confidence level`], [`z 可靠因子`, `z reliability factor`]],
          rows: [[`90%`, `1.645`], [`95%`, `1.960`], [`99%`, `2.576`]]
        }],
        ['ex', `例子：平均每月回報的置信區間`, `Example: a confidence interval for the mean monthly return`,
              `一隻基金 36 個月的平均回報是 0.9%，樣本標準差 3.0%。標準誤 = 3.0 ÷ √36 = 0.5%。σ 未知，用自由度 35 的 t 值 2.030：95% 置信區間 = 0.9% ± 2.030 × 0.5% = −0.12% 至 1.92%。區間包括 0，所以不能肯定這隻基金的平均回報是正數。`,
              `A fund's mean return over 36 months is 0.9% with a sample standard deviation of 3.0%. The standard error = 3.0 ÷ √36 = 0.5%. σ is unknown, so use the t value with 35 degrees of freedom, 2.030: the 95% confidence interval = 0.9% ± 2.030 × 0.5% = −0.12% to 1.92%. The interval contains 0, so we cannot be sure the fund's mean return is positive.`],
        ['tbl', {
          head: [[`情況`, `Situation`], [`小樣本（n 少於 30）`, `Small sample (n below 30)`], [`大樣本`, `Large sample`]],
          rows: [
            [[`常態母體，σ 已知`, `Normal population, σ known`], [`z`, `z`], [`z`, `z`]],
            [[`常態母體，σ 未知`, `Normal population, σ unknown`], [`t`, `t`], [`t（或 z）`, `t (or z)`]],
            [[`非常態母體，σ 已知`, `Non-normal population, σ known`], [`不適用`, `Not available`], [`z`, `z`]],
            [[`非常態母體，σ 未知`, `Non-normal population, σ unknown`], [`不適用`, `Not available`], [`t（或 z）`, `t (or z)`]]
          ]
        }],
        ['p', `95% 置信區間的意思是：用同一方法重複抽樣建立很多區間，長期而言約 95% 的區間會包含真正的參數。下面每次抽 50 個樣本，每個樣本建立一個區間，看看有多少個沒有包含真實平均數。`,
              `A 95% confidence interval means that if we built many intervals the same way from repeated samples, about 95% of them would contain the true parameter in the long run. Below, each run draws 50 samples and builds an interval from each; count how many miss the true mean.`],
        ['w', 'clt', { tab: 'ci', only: true, n: 10, lvl: 95 }],
        ['p', `置信水平越高，區間越闊；樣本越大，區間越窄。t 分佈的尾部比常態厚，所以小樣本的 t 區間比 z 區間闊，反映我們要同時估計 σ 帶來的額外不確定性。`,
              `The higher the confidence level, the wider the interval; the larger the sample, the narrower it gets. The t distribution has fatter tails than the normal, so small-sample t intervals are wider than z intervals, reflecting the extra uncertainty of estimating σ as well.`],
        ['key', `置信區間 = 點估計 ± 可靠因子 × 標準誤。σ 未知時用 t 分佈；提高置信水平令區間變闊，增加樣本令區間變窄。`,
                `Confidence interval = point estimate ± reliability factor × standard error. Use t when σ is unknown; a higher confidence level widens the interval and a larger sample narrows it.`]
      ]
    },
    {
      id: 'l3',
      title: [`假設檢驗的步驟`, `The steps of a hypothesis test`],
      blocks: [
        ['p', `假設檢驗（hypothesis testing）用樣本判斷一個關於母體的說法是否站得住腳。標準做法有七個步驟：`,
              `Hypothesis testing uses a sample to judge whether a claim about a population holds up. The standard approach has seven steps:`],
        ['ol', [`寫出零假設 H₀ 和備擇假設 Hₐ。`,
                `選擇檢驗統計量和它的分佈。`,
                `決定顯著性水平 α。`,
                `寫出決策規則，即臨界值和拒絕域。`,
                `收集數據，計算檢驗統計量。`,
                `作出統計決定：拒絕或不拒絕 H₀。`,
                `考慮經濟或投資上的決定。`],
               [`State the null hypothesis H₀ and the alternative Hₐ.`,
                `Choose the test statistic and its distribution.`,
                `Set the significance level α.`,
                `State the decision rule: the critical values and the rejection region.`,
                `Collect the data and compute the test statistic.`,
                `Make the statistical decision: reject or fail to reject H₀.`,
                `Consider the economic or investment decision.`]],
        ['p', `零假設一定包含等號（=、≤ 或 ≥），是我們想找證據推翻的說法；研究者想證明的通常放在備擇假設。備擇假設是「不等於」時用雙尾檢驗（two-tailed test），是「大於」或「小於」時用單尾檢驗（one-tailed test）。`,
              `The null hypothesis always contains the equality (=, ≤ or ≥) and is the claim we look for evidence against; what the researcher hopes to show usually goes in the alternative. A "not equal" alternative calls for a two-tailed test; "greater than" or "less than" calls for a one-tailed test.`],
        ['f', `檢驗統計量 = (樣本統計量 − 假設的參數值) ÷ 標準誤`, `檢驗統計量的一般形式`, `The general form of a test statistic`],
        ['tbl', {
          head: [[`決定`, `Decision`], [`H₀ 其實正確`, `H₀ is actually true`], [`H₀ 其實錯誤`, `H₀ is actually false`]],
          rows: [
            [[`不拒絕 H₀`, `Fail to reject H₀`], [`正確決定`, `Correct decision`], [`第二類錯誤（機率 β）`, `Type II error (probability β)`]],
            [[`拒絕 H₀`, `Reject H₀`], [`第一類錯誤（機率 α）`, `Type I error (probability α)`], [`正確決定（機率 1 − β，即檢驗功效）`, `Correct decision (probability 1 − β, the power)`]]
          ]
        }],
        ['p', `顯著性水平 α 就是犯第一類錯誤的機率。樣本大小固定時，降低 α 會提高 β，即減少錯誤拒絕的同時，增加錯過真正效果的機會；要同時減少兩種錯誤，只能增加樣本。檢驗功效（power of a test）= 1 − β，是 H₀ 錯誤時能正確拒絕它的機率。`,
              `The significance level α is the probability of a Type I error. For a fixed sample size, lowering α raises β: fewer false rejections, but more real effects missed; the only way to cut both is a larger sample. The power of a test = 1 − β, the probability of correctly rejecting H₀ when it is false.`],
        ['p', `p 值（p-value）是可以拒絕 H₀ 的最小顯著性水平：p 值低於 α 就拒絕 H₀。p 值越小，反對零假設的證據越強。`,
              `The p-value is the smallest significance level at which H₀ can be rejected: reject H₀ when the p-value is below α. The smaller the p-value, the stronger the evidence against the null.`],
        ['ex', `例子：基金經理的回報是否高於零？`, `Example: is a manager's mean return above zero?`,
              `基金經理聲稱平均每月回報是正數。H₀：μ ≤ 0；Hₐ：μ ＞ 0，右尾檢驗，α = 5%。36 個月平均 0.8%，樣本標準差 3.0%。t = (0.8 − 0) ÷ (3.0 ÷ 6) = 1.60。自由度 35、右尾 5% 的臨界值是 1.690，1.60 未超過，所以不拒絕 H₀；p 值約 0.059，略高於 0.05。數據未能證明平均回報是正數。`,
              `A manager claims a positive mean monthly return. H₀: μ ≤ 0; Hₐ: μ ＞ 0, a right-tailed test at α = 5%. Over 36 months the mean is 0.8% with a sample standard deviation of 3.0%. t = (0.8 − 0) ÷ (3.0 ÷ 6) = 1.60. The right-tail 5% critical value with 35 degrees of freedom is 1.690; 1.60 falls short, so we fail to reject H₀. The p-value is about 0.059, just above 0.05: the data do not show the mean return is positive.`],
        ['w', 'htest', { kind: 't', tails: 'right', alpha: 5, m0: 0, xb: 0.8, s: 3, n: 36, m1: 1.5 }],
        ['p', `試把樣本大小 n 提高，或把 α 改為 10%，看看結論和檢驗功效怎樣改變。圖中紅色部分是 H₀ 成立時落入拒絕域的機率（α），綠色部分是在假設的真實平均數下正確拒絕 H₀ 的機率（檢驗功效）。`,
              `Try raising the sample size n or changing α to 10% and see how the decision and the power change. The red area is the chance of landing in the rejection region when H₀ is true (α); the green area is the chance of correctly rejecting H₀ at the assumed true mean (the power).`],
        ['warn', `把「不拒絕 H₀」當作「證明 H₀ 正確」。不拒絕只代表證據不足；樣本小、檢驗功效低時，即使真的有效果也可能檢驗不出來。`,
                 `Reading "fail to reject H₀" as "H₀ is proven". Failing to reject only means the evidence is not strong enough; with a small sample and low power, a real effect can easily go undetected.`],
        ['p', `統計上顯著不等於經濟上有意義。一個策略的超額回報即使在統計上顯著，扣除交易成本和稅項後可能所餘無幾，或者需要承擔不可接受的風險。`,
              `Statistical significance is not economic significance. A strategy's excess return can be statistically significant yet shrink to little after trading costs and taxes, or require risk the investor cannot accept.`],
        ['key', `檢驗統計量 = (統計量 − 假設值) ÷ 標準誤；p 值低於 α 就拒絕 H₀。第一類錯誤的機率是 α，檢驗功效是 1 − β。`,
                `Test statistic = (statistic − hypothesised value) ÷ standard error; reject H₀ when the p-value is below α. A Type I error has probability α, and power is 1 − β.`]
      ]
    },
    {
      id: 'l4',
      title: [`常見的參數檢驗與非參數檢驗`, `Common parametric and non-parametric tests`],
      blocks: [
        ['p', `參數檢驗（parametric test）針對母體參數（例如平均數或方差），並假設數據服從某種分佈（通常是常態）。下表是 Level I 最常用的幾種：`,
              `A parametric test concerns a population parameter, such as a mean or variance, and assumes the data follow a distribution, usually normal. These are the ones Level I uses most:`],
        ['tbl', {
          head: [[`檢驗甚麼`, `What is tested`], [`檢驗統計量`, `Test statistic`], [`分佈和自由度`, `Distribution and df`]],
          rows: [
            [[`單一平均數`, `A single mean`], `t = (X̄ − μ₀) ÷ (s ÷ √n)`, [`t，n − 1`, `t, n − 1`]],
            [[`兩個獨立樣本的平均數之差（方差相同）`, `Difference in means, independent samples (equal variances)`], [`t = (X̄₁ − X̄₂) ÷ √(s_p²/n₁ + s_p²/n₂)，s_p² 是合併方差`, `t = (X̄₁ − X̄₂) ÷ √(s_p²/n₁ + s_p²/n₂), with s_p² the pooled variance`], [`t，n₁ + n₂ − 2`, `t, n₁ + n₂ − 2`]],
            [[`成對樣本的平均差`, `Mean difference, paired samples`], `t = d̄ ÷ (s_d ÷ √n)`, [`t，n − 1`, `t, n − 1`]],
            [[`單一方差`, `A single variance`], `χ² = (n − 1)s² ÷ σ₀²`, [`卡方，n − 1`, `Chi-square, n − 1`]],
            [[`兩個方差是否相等`, `Equality of two variances`], [`F = s₁² ÷ s₂²（較大的放分子）`, `F = s₁² ÷ s₂² (larger on top)`], [`F，n₁ − 1 和 n₂ − 1`, `F, n₁ − 1 and n₂ − 1`]],
            [[`相關係數是否等於 0`, `Whether a correlation is 0`], `t = r√(n − 2) ÷ √(1 − r²)`, [`t，n − 2`, `t, n − 2`]]
          ]
        }],
        ['ex', `例子：成對樣本`, `Example: paired samples`,
              `比較兩個策略在同一 36 個月的回報，每月差額的平均是 0.3%，標準差 1.2%。t = 0.3 ÷ (1.2 ÷ 6) = 1.50，低於雙尾 5% 的臨界值 2.030，不能拒絕「兩個策略平均回報相同」。因為兩組回報來自同一個月份，受相同市場因素影響，所以要用成對檢驗，而不是獨立樣本檢驗。`,
              `Two strategies are compared over the same 36 months: the monthly differences average 0.3% with a standard deviation of 1.2%. t = 0.3 ÷ (1.2 ÷ 6) = 1.50, below the two-tailed 5% critical value of 2.030, so we cannot reject that the strategies have the same mean return. The returns come from the same months and share the same market influences, so a paired test is right, not an independent-samples test.`],
        ['ex', `例子：相關係數和方差的檢驗`, `Example: tests of a correlation and of variances`,
              `一隻股票與市場 12 個月回報的相關係數是 0.723。t = 0.723 × √10 ÷ √(1 − 0.723²) = 3.31，高於自由度 10 的臨界值 2.228，相關係數顯著不等於 0。另外，基金甲 12 個月回報的標準差 2.65%，基金乙 0.77%：F = (2.65 ÷ 0.77)² = 11.8，遠高於 F(11, 11) 雙尾 5% 的臨界值約 3.47，兩者方差顯著不同。`,
              `A stock's 12 monthly returns have a correlation of 0.723 with the market. t = 0.723 × √10 ÷ √(1 − 0.723²) = 3.31, above the critical value of 2.228 with 10 degrees of freedom: the correlation is significantly different from 0. Separately, Fund A's 12 monthly returns have a standard deviation of 2.65% and Fund B's 0.77%: F = (2.65 ÷ 0.77)² = 11.8, far above the two-tailed 5% critical value for F(11, 11) of about 3.47, so their variances differ significantly.`],
        ['h3', `非參數檢驗`, `Non-parametric tests`],
        ['p', `非參數檢驗（nonparametric test）對分佈的假設較少。以下情況適合使用：數據明顯不是常態而樣本又小；有極端值令平均數失真；數據本身是排名（例如基金評級的名次）；或者要檢驗的不是參數，例如數據是否隨機、兩個分類是否獨立。代價是數據符合常態時，非參數檢驗的檢驗功效通常較低。`,
              `A non-parametric test makes fewer assumptions about the distribution. It suits cases where the data are clearly not normal and the sample is small, outliers distort the mean, the data are ranks (such as fund rating positions), or the question is not about a parameter, such as whether data are random or two categories are independent. The cost is that when the data are normal, non-parametric tests usually have less power.`],
        ['tbl', {
          head: [[`問題`, `Question`], [`參數檢驗`, `Parametric`], [`非參數的對應`, `Non-parametric counterpart`]],
          rows: [
            [[`單一平均數或中位數`, `A single mean or median`], [`t 檢驗`, `t-test`], [`Wilcoxon 符號秩檢驗`, `Wilcoxon signed-rank test`]],
            [[`兩個獨立樣本`, `Two independent samples`], [`平均數之差的 t 檢驗`, `t-test of the difference in means`], [`Mann–Whitney U 檢驗`, `Mann–Whitney U test`]],
            [[`成對樣本`, `Paired samples`], [`平均差的 t 檢驗`, `t-test of the mean difference`], [`Wilcoxon 符號秩檢驗或符號檢驗`, `Wilcoxon signed-rank or sign test`]],
            [[`相關`, `Correlation`], [`相關係數的 t 檢驗`, `t-test of the correlation`], [`斯皮爾曼等級相關係數`, `Spearman rank correlation`]]
          ]
        }],
        ['f', `r_s = 1 − 6Σdᵢ² ÷ [n(n² − 1)]`, `斯皮爾曼等級相關係數：dᵢ 是兩個名次之差`, `Spearman rank correlation: dᵢ is the difference between the two ranks`],
        ['ex', `例子：斯皮爾曼等級相關係數`, `Example: Spearman rank correlation`,
              `五隻基金按夏普比率排名，第一年是 1、2、3、4、5，第二年是 2、1、4、3、5。名次差是 −1、1、−1、1、0，Σd² = 4。r_s = 1 − 6 × 4 ÷ (5 × 24) = 0.80：兩年的排名頗為一致。`,
              `Five funds are ranked by Sharpe ratio: 1, 2, 3, 4, 5 in year one and 2, 1, 4, 3, 5 in year two. The rank differences are −1, 1, −1, 1, 0, so Σd² = 4. r_s = 1 − 6 × 4 ÷ (5 × 24) = 0.80: the rankings agree fairly closely.`],
        ['p', `列聯表（contingency table）的卡方檢驗用來檢驗兩個分類變數是否獨立：χ² = Σ(觀察次數 − 預期次數)² ÷ 預期次數，自由度 = (行數 − 1)(列數 − 1)。例如 100 隻增長型基金中 40 隻跑贏基準，100 隻價值型基金中 60 隻跑贏。如果風格與表現無關，每格預期是 50 隻，χ² = 4 × 10² ÷ 50 = 8.0，高於自由度 1 的臨界值 3.84，所以拒絕「風格與是否跑贏互相獨立」。`,
              `A chi-square test on a contingency table checks whether two categorical variables are independent: χ² = Σ(observed − expected)² ÷ expected, with (rows − 1)(columns − 1) degrees of freedom. Say 40 of 100 growth funds beat their benchmark and 60 of 100 value funds did. If style and results were unrelated, each cell would expect 50 funds, so χ² = 4 × 10² ÷ 50 = 8.0, above the critical value of 3.84 for 1 degree of freedom: we reject that style and beating the benchmark are independent.`],
        ['key', `參數檢驗針對平均數、方差等參數並假設分佈；數據不符合假設、是排名或問題不涉及參數時，用非參數檢驗。`,
                `Parametric tests concern parameters such as means and variances and assume a distribution; use non-parametric tests when the data break those assumptions, are ranks, or the question is not about a parameter.`]
      ]
    }
  ],
  quiz: [
    [`先把母體按特徵分組，再按比例從每組隨機抽樣，這是甚麼抽樣方法？`, `Splitting a population into groups by a feature and sampling each group in proportion is…`,
      [[`整群抽樣`, `cluster sampling`], [`分層隨機抽樣`, `stratified random sampling`], [`方便抽樣`, `convenience sampling`]], 1,
      `分層抽樣確保每一層都按比例有代表。`, `Stratified sampling makes sure every stratum is represented in proportion.`],
    [`母體標準差 12%，樣本大小 36。樣本平均數的標準誤是多少？`, `The population standard deviation is 12% and the sample size 36. What is the standard error of the sample mean?`,
      [[`2.0%`, `2.0%`], [`0.33%`, `0.33%`], [`12.0%`, `12.0%`]], 0,
      `12 ÷ √36 = 2%。`, `12 ÷ √36 = 2%.`],
    [`按中心極限定理，大樣本的平均數接近常態分佈的條件是甚麼？`, `Under the central limit theorem, when is the mean of a large sample close to normal?`,
      [[`只有母體是常態分佈時`, `Only if the population is normal`], [`只有樣本少於 30 個時`, `Only if the sample is below 30`], [`母體方差有限，不論分佈`, `Whatever its shape, if σ² is finite`]], 2,
      `中心極限定理不要求母體是常態分佈，只要求方差有限。`, `The theorem does not need a normal population, only a finite variance.`],
    [`n = 49，樣本平均數 1.2%，已知 σ = 3.5%。95% 置信區間是多少？`, `n = 49, the sample mean is 1.2% and σ = 3.5% is known. What is the 95% confidence interval?`,
      [[`0.22% 至 2.18%`, `0.22% to 2.18%`], [`0.38% 至 2.02%`, `0.38% to 2.02%`], [`−5.66% 至 8.06%`, `−5.66% to 8.06%`]], 0,
      `標準誤 = 3.5 ÷ 7 = 0.5%，1.2% ± 1.96 × 0.5%；第二個答案用了 1.645。`, `The standard error = 3.5 ÷ 7 = 0.5%, so 1.2% ± 1.96 × 0.5%; the second answer uses 1.645.`],
    [`第一類錯誤是指甚麼？`, `A Type I error is…`,
      [[`不拒絕錯誤的零假設`, `failing to reject a false null`], [`拒絕錯誤的零假設`, `rejecting a false null`], [`拒絕正確的零假設`, `rejecting a true null`]], 2,
      `第一類錯誤是錯誤地拒絕正確的 H₀，機率是 α。`, `It is wrongly rejecting a true H₀, with probability α.`],
    [`樣本大小不變，把顯著性水平由 5% 降至 1%，會怎樣？`, `With the sample size unchanged, cutting the significance level from 5% to 1%…`,
      [[`第二類錯誤的機率上升`, `raises the chance of a Type II error`], [`檢驗功效上升`, `raises the power of the test`], [`第一類錯誤的機率上升`, `raises the chance of a Type I error`]], 0,
      `拒絕域變小，較難拒絕 H₀，錯過真正效果的機會（β）上升。`, `The rejection region shrinks, so real effects are missed more often: β rises.`],
    [`一個檢驗的 p 值是 0.03，以下哪一項正確？`, `A test's p-value is 0.03. Which is correct?`,
      [[`在 1% 拒絕 H₀，但在 5% 不拒絕`, `Reject H₀ at 1% but not at 5%`], [`在 5% 拒絕 H₀，但在 1% 不拒絕`, `Reject H₀ at 5% but not at 1%`], [`在 1% 和 5% 都拒絕 H₀`, `Reject H₀ at both 1% and 5%`]], 1,
      `0.03 低於 0.05、高於 0.01。`, `0.03 is below 0.05 but above 0.01.`],
    [`甚麼情況較適合用非參數檢驗？`, `When is a non-parametric test the better choice?`,
      [[`數據是排名，或小樣本明顯不是常態`, `The data are ranks, or small and clearly non-normal`], [`母體是常態分佈，而且 σ 已知`, `The population is normal and σ is known`], [`樣本很大，而且數據接近常態`, `The sample is large and the data near normal`]], 0,
      `非參數檢驗對分佈的假設較少，適合排名或不符合常態假設的數據。`, `Non-parametric tests assume less about the distribution, suiting ranks or non-normal data.`]
  ],
  terms: [
    [`母體`, `Population`, `研究所關心的全部對象。`, `Everything a study is concerned with.`],
    [`樣本`, `Sample`, `從母體抽出的一部分。`, `A part drawn from the population.`],
    [`參數`, `Parameter`, `描述母體的數值，例如 μ 和 σ。`, `A number describing a population, such as μ and σ.`],
    [`抽樣誤差`, `Sampling error`, `樣本統計量與母體參數之間的差距。`, `The gap between a sample statistic and the population parameter.`],
    [`分層隨機抽樣`, `Stratified random sampling`, `按特徵分層，再按比例從每層隨機抽樣。`, `Sampling each stratum at random, in proportion, after grouping by a feature.`],
    [`整群抽樣`, `Cluster sampling`, `隨機抽出整個群組作為樣本。`, `Drawing whole clusters at random as the sample.`],
    [`抽樣分佈`, `Sampling distribution`, `一個統計量在重複抽樣下的分佈。`, `The distribution of a statistic over repeated samples.`],
    [`標準誤`, `Standard error`, `統計量抽樣分佈的標準差，例如 σ ÷ √n。`, `The standard deviation of a statistic's sampling distribution, such as σ ÷ √n.`],
    [`中心極限定理`, `Central limit theorem`, `樣本夠大時，樣本平均數接近常態分佈。`, `For large samples, the sample mean is close to normally distributed.`],
    [`點估計`, `Point estimate`, `用一個數字估計參數。`, `A single number used to estimate a parameter.`],
    [`置信區間`, `Confidence interval`, `點估計 ± 可靠因子 × 標準誤。`, `Point estimate ± reliability factor × standard error.`],
    [`零假設`, `Null hypothesis`, `檢驗中包含等號、我們找證據推翻的假設 H₀。`, `The hypothesis H₀, containing the equality, that we seek evidence against.`],
    [`備擇假設`, `Alternative hypothesis`, `零假設被拒絕時接受的假設 Hₐ。`, `The hypothesis Hₐ accepted when the null is rejected.`],
    [`顯著性水平`, `Significance level`, `犯第一類錯誤的機率 α。`, `The probability of a Type I error, α.`],
    [`第一類錯誤`, `Type I error`, `拒絕正確的零假設。`, `Rejecting a true null hypothesis.`],
    [`第二類錯誤`, `Type II error`, `不拒絕錯誤的零假設。`, `Failing to reject a false null hypothesis.`],
    [`檢驗功效`, `Power of a test`, `零假設錯誤時正確拒絕它的機率，1 − β。`, `The probability of rejecting a false null, 1 − β.`],
    [`p 值`, `p-value`, `可以拒絕零假設的最小顯著性水平。`, `The smallest significance level at which the null can be rejected.`],
    [`非參數檢驗`, `Nonparametric test`, `對分佈假設較少、或不針對參數的檢驗。`, `A test with few distributional assumptions, or not about a parameter.`],
    [`斯皮爾曼等級相關係數`, `Spearman rank correlation`, `兩組名次的相關係數。`, `The correlation between two sets of ranks.`],
    [`列聯表`, `Contingency table`, `按兩個分類變數交叉列出次數的表。`, `A table of counts cross-classified by two categorical variables.`]
  ]
});
