/* CFA Level I · Quantitative Methods · LM5 — Statistical Characteristics of Asset Returns (original content) */
IF.addModule({
  id: 'qm5',
  intro: [
    `一連串回報可以用幾個統計量概括：中心在哪裏、分散得有多闊、分佈是否對稱、尾部有多厚，以及兩項資產的回報怎樣一起變動。本單元逐一介紹集中趨勢和分位數、離散程度、偏態和峰態，以及協方差和相關係數。`,
    `A series of returns can be summarised by a few statistics: where its centre is, how widely it spreads, whether it is symmetric, how heavy its tails are, and how two assets' returns move together. This module covers central tendency and quantiles, dispersion, skewness and kurtosis, and covariance and correlation.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`集中趨勢與分位數`, `Central tendency and quantiles`],
      blocks: [
        ['p', `集中趨勢（central tendency）描述數據的中心。最常用的有三個：算術平均數（所有數值的總和除以個數）、中位數（median，排序後位於中間的數值）和眾數（mode，出現次數最多的數值）。樣本的平均數記作 X̄，母體的平均數記作 μ。`,
              `Central tendency describes where the data are centred. The three most used measures are the arithmetic mean (the sum of the values divided by their number), the median (the middle value once sorted) and the mode (the value that occurs most often). A sample mean is written X̄ and a population mean μ.`],
        ['f', `X̄ = ΣXᵢ ÷ n；加權平均數 = Σwᵢ Xᵢ，其中 Σwᵢ = 1`, `樣本平均數和加權平均數`, `Sample mean and weighted mean`],
        ['p', `加權平均數（weighted mean）給每個數值不同的權重。組合的回報就是各資產回報按投資比重計算的加權平均數：60% 股票回報 10%、40% 債券回報 4%，組合回報 = 0.6 × 10% + 0.4 × 4% = 7.6%。`,
              `A weighted mean gives each value its own weight. A portfolio's return is the weighted mean of its assets' returns, weighted by how much is invested in each: 60% in shares returning 10% and 40% in bonds returning 4% gives 0.6 × 10% + 0.4 × 4% = 7.6%.`],
        ['p', `平均數受極端值影響最大，中位數則不受影響。所以回報中有幾個極端月份時，中位數更能代表「一般」的月份；亦可以用上一個單元介紹的截尾或縮尾平均數。`,
              `The mean is pulled hardest by extreme values, while the median is not. When a few months are extreme, the median better represents a typical month; the trimmed and winsorized means from the earlier module are also options.`],
        ['h3', `分位數`, `Quantiles`],
        ['p', `分位數（quantile）把排序後的數據分成相等的部分：四分位數（quartile）分成四份，五分位數（quintile）分成五份，十分位數（decile）分成十份，百分位數（percentile）分成一百份。第 y 個百分位數的位置是 L_y = (n + 1) × y ÷ 100，位置不是整數時，在相鄰兩個數值之間按比例插值。`,
              `Quantiles split sorted data into equal parts: quartiles into four, quintiles into five, deciles into ten and percentiles into a hundred. The position of the y-th percentile is L_y = (n + 1) × y ÷ 100; when it is not a whole number, interpolate between the two neighbouring values.`],
        ['ex', `例子：12 個月回報的四分位數`, `Example: quartiles of 12 monthly returns`,
              `基金甲 12 個月的回報排序後是：−4.2、−2.5、−1.4、−0.6、0.8、0.9、1.2、1.9、2.1、2.7、3.6、5.3（%）。Q1 的位置 = 13 × 0.25 = 3.25，即第 3 個數值加上到第 4 個數值距離的 0.25：−1.4 + 0.25 × 0.8 = −1.2%。Q3 的位置 = 9.75：2.1 + 0.75 × 0.6 = 2.55%。中位數是第 6 和第 7 個數值的平均：1.05%。四分位距（interquartile range）= 2.55 − (−1.2) = 3.75%。`,
              `Fund A's 12 monthly returns, sorted, are −4.2, −2.5, −1.4, −0.6, 0.8, 0.9, 1.2, 1.9, 2.1, 2.7, 3.6 and 5.3 (%). Q1 sits at 13 × 0.25 = 3.25: the 3rd value plus 0.25 of the way to the 4th, −1.4 + 0.25 × 0.8 = −1.2%. Q3 sits at 9.75: 2.1 + 0.75 × 0.6 = 2.55%. The median is the average of the 6th and 7th values, 1.05%. The interquartile range = 2.55 − (−1.2) = 3.75%.`],
        ['p', `箱形圖（box-and-whisker plot）用一個方框表示 Q1 至 Q3（中間一半的數據），框內一條線表示中位數，兩邊的「鬚」伸展到最大和最小值（或某個界限，界外的點當作極端值）。它可以一眼看出數據的中心、分散程度和是否對稱。`,
              `A box-and-whisker plot draws a box from Q1 to Q3 (the middle half of the data) with a line at the median, and whiskers out to the highest and lowest values (or to a limit, with points beyond it shown as outliers). At a glance it shows the centre, the spread and whether the data are symmetric.`],
        ['w', 'stats', { sets: [{ n: [`基金甲每月回報 %`, `Fund A monthly returns %`], d: [2.1, -1.4, 3.6, 0.8, -4.2, 1.9, 2.7, -0.6, 5.3, 1.2, -2.5, 0.9] }], more: true, target: 0 }],
        ['key', `平均數、中位數和眾數描述中心；分位數描述數據在排序後的位置，四分位距是中間一半數據的闊度。`,
                `The mean, median and mode describe the centre; quantiles describe positions in the sorted data, and the interquartile range is the width of the middle half.`]
      ]
    },
    {
      id: 'l2',
      title: [`離散程度`, `Dispersion`],
      blocks: [
        ['p', `離散程度（dispersion）衡量數據圍繞中心分散得有多闊。在投資上，回報越分散，結果越不確定，所以離散程度常被用作風險的量度。`,
              `Dispersion measures how widely data spread around their centre. In investing, the more widely returns spread, the less certain the outcome, so dispersion is a common measure of risk.`],
        ['tbl', {
          head: [[`量度`, `Measure`], [`公式`, `Formula`], [`說明`, `Notes`]],
          rows: [
            [[`全距`, `Range`], `max − min`, [`簡單，但只用兩個極端值`, `Simple, but uses only the two extremes`]],
            [[`平均絕對偏差`, `Mean absolute deviation`], `Σ|Xᵢ − X̄| ÷ n`, [`所有偏差的平均大小`, `The average size of all the deviations`]],
            [[`樣本方差`, `Sample variance`], `s² = Σ(Xᵢ − X̄)² ÷ (n − 1)`, [`偏差平方的平均；單位是平方`, `The average squared deviation; in squared units`]],
            [[`樣本標準差`, `Sample standard deviation`], `s = √s²`, [`與原數據單位相同，最常用的風險量度`, `In the data's own units; the most used risk measure`]],
            [[`目標下行半標準差`, `Target semideviation`], [`√[Σ(Xᵢ − B)² ÷ (n − 1)]，只計低於 B 的 Xᵢ`, `√[Σ(Xᵢ − B)² ÷ (n − 1)], over Xᵢ below B`], [`只量度低於目標 B 的偏差`, `Measures only deviations below the target B`]],
            [[`變異係數`, `Coefficient of variation`], `CV = s ÷ X̄`, [`每單位平均回報承受多少風險`, `Risk taken per unit of mean return`]]
          ]
        }],
        ['p', `樣本方差除以 n − 1 而不是 n：樣本平均數本身由同一組數據計算出來，用 n − 1（自由度）可以令樣本方差成為母體方差的無偏估計。母體方差則除以 N，記作 σ²。`,
              `The sample variance divides by n − 1 rather than n: the sample mean is computed from the same data, and dividing by n − 1 (the degrees of freedom) makes the sample variance an unbiased estimate of the population variance. The population variance divides by N and is written σ².`],
        ['ex', `例子：基金甲的離散程度`, `Example: Fund A's dispersion`,
              `基金甲 12 個月的平均回報是 0.82%。全距 = 5.3 − (−4.2) = 9.5%；平均絕對偏差約 2.00%；樣本方差約 7.04，樣本標準差約 2.65%。以 0% 為目標，只有四個月低於目標，下行半標準差約 1.54%。`,
              `Fund A's mean monthly return over 12 months is 0.82%. Range = 5.3 − (−4.2) = 9.5%; mean absolute deviation about 2.00%; sample variance about 7.04 and sample standard deviation about 2.65%. With a 0% target only four months fall below it, and the target semideviation is about 1.54%.`],
        ['p', `下行半標準差（semideviation）只理會低於目標的回報，因為投資者通常只擔心向下的波動。目標 B 可以是 0%、無風險利率或組合需要達到的最低回報。`,
              `The semideviation looks only at returns below the target, since investors usually worry only about the downside. The target B can be 0%, the risk-free rate or the minimum return a portfolio needs.`],
        ['p', `變異係數（coefficient of variation）把標準差除以平均數，方便比較平均回報不同的投資：變異係數越低，每單位回報承受的風險越少。下面比較兩隻基金：基金乙的平均回報稍低，但波動小得多。`,
              `The coefficient of variation divides the standard deviation by the mean, making investments with different mean returns comparable: the lower it is, the less risk taken per unit of return. Below, Fund B has a slightly lower mean but far less volatility.`],
        ['w', 'stats', { sets: [{ n: [`基金甲每月回報 %`, `Fund A monthly returns %`], d: [2.1, -1.4, 3.6, 0.8, -4.2, 1.9, 2.7, -0.6, 5.3, 1.2, -2.5, 0.9] }, { n: [`基金乙每月回報 %`, `Fund B monthly returns %`], d: [1.0, 0.4, 1.5, 0.9, -0.8, 1.1, 1.3, 0.2, 2.0, 0.7, -0.3, 0.6] }], more: true, target: 0 }],
        ['warn', `平均數接近零或是負數時使用變異係數。這時分母很小或符號相反，變異係數會變得極大或沒有意義。`,
                 `Using the coefficient of variation when the mean is near zero or negative. A tiny or negative denominator makes it huge or meaningless.`],
        ['key', `標準差是最常用的風險量度；下行半標準差只看低於目標的波動；變異係數比較每單位回報的風險。`,
                `The standard deviation is the most used risk measure; the semideviation looks only below a target; the coefficient of variation compares risk per unit of return.`]
      ]
    },
    {
      id: 'l3',
      title: [`偏態與峰態`, `Skewness and kurtosis`],
      blocks: [
        ['p', `平均數和標準差不能完全描述一個分佈的形狀。偏態（skewness）衡量分佈是否對稱：常態分佈的偏態是 0。正偏態（positive skew）有一條長長的右尾，偶爾出現很大的正回報，平均數高於中位數；負偏態（negative skew）有一條長長的左尾，偶爾出現很大的損失，平均數低於中位數。`,
              `The mean and standard deviation do not fully describe a distribution's shape. Skewness measures symmetry: a normal distribution has zero skew. Positive skew means a long right tail, occasional very large gains and a mean above the median; negative skew means a long left tail, occasional very large losses and a mean below the median.`],
        ['f', `偏態 ≈ (1/n) Σ(Xᵢ − X̄)³ ÷ s³；超額峰態 ≈ (1/n) Σ(Xᵢ − X̄)⁴ ÷ s⁴ − 3`, `大樣本的近似公式`, `Large-sample approximations`],
        ['tbl', {
          head: [[`形狀`, `Shape`], [`平均數、中位數和眾數`, `Mean, median and mode`], [`投資上的意思`, `What it means for investors`]],
          rows: [
            [[`對稱`, `Symmetric`], [`三者相等`, `All three equal`], [`上升和下跌的機會和幅度相若`, `Gains and losses alike in chance and size`]],
            [[`正偏態`, `Positive skew`], [`眾數 ＜ 中位數 ＜ 平均數`, `Mode below median below mean`], [`經常小額虧損，偶爾大幅獲利，例如彩票或認購期權`, `Frequent small losses, occasional large gains, like a lottery ticket or a bought call`]],
            [[`負偏態`, `Negative skew`], [`平均數 ＜ 中位數 ＜ 眾數`, `Mean below median below mode`], [`經常小額獲利，偶爾大幅虧損，例如沽出期權或股市崩盤`, `Frequent small gains, occasional large losses, like writing options or a market crash`]]
          ]
        }],
        ['p', `大部分投資者偏好正偏態，不喜歡負偏態，因為大額損失的影響特別深。很多股票指數的回報都帶有負偏態：平日升升跌跌，但偶爾一次急跌，幅度遠大於任何一次急升。`,
              `Most investors prefer positive skew and dislike negative skew, because large losses hurt so much. Many stock index returns are negatively skewed: ordinary days go up and down, but an occasional plunge is far bigger than any rally.`],
        ['p', `峰態（kurtosis）衡量尾部的厚度，即極端結果出現的頻率。常態分佈的峰態是 3，所以通常看超額峰態（excess kurtosis）= 峰態 − 3。超額峰態大於 0 稱為高狹峰（leptokurtic），即「肥尾」：極端回報比常態分佈預期的更常出現；小於 0 稱為低闊峰（platykurtic），尾部較薄；等於 0 稱為常態峰（mesokurtic）。`,
              `Kurtosis measures how heavy the tails are: how often extreme outcomes occur. A normal distribution has kurtosis of 3, so we usually quote excess kurtosis = kurtosis − 3. Excess kurtosis above 0 is leptokurtic, or fat-tailed: extreme returns happen more often than a normal distribution predicts. Below 0 is platykurtic, with thin tails; 0 is mesokurtic.`],
        ['p', `金融資產的日回報通常是肥尾的。t 分佈常用來描述這種情況：自由度越低，尾部越厚。拉低下面的自由度，看看極端結果的機率怎樣比常態分佈高。`,
              `Daily returns on financial assets are usually fat-tailed. The t distribution is often used to describe this: the fewer the degrees of freedom, the heavier the tails. Lower the degrees of freedom below and see how much more likely extreme outcomes are than under the normal curve.`],
        ['w', 'dist', { tab: 't', only: true, df: 5 }],
        ['warn', `以為標準差已經反映所有風險。如果回報有負偏態和肥尾，假設常態分佈的風險模型會低估大額損失的機會。`,
                 `Assuming the standard deviation captures all the risk. With negative skew and fat tails, a risk model that assumes normality understates the chance of a large loss.`],
        ['key', `偏態看左右是否對稱，峰態看尾部有多厚。金融回報常見負偏態和肥尾，風險比標準差顯示的更大。`,
                `Skewness tells you about symmetry and kurtosis about tail weight. Financial returns often show negative skew and fat tails, so they are riskier than the standard deviation suggests.`]
      ]
    },
    {
      id: 'l4',
      title: [`協方差與相關係數`, `Covariance and correlation`],
      blocks: [
        ['p', `協方差（covariance）衡量兩個變數一起變動的程度：兩者經常同時高於（或同時低於）各自的平均數，協方差就是正數；一個高於平均時另一個經常低於平均，協方差就是負數。`,
              `Covariance measures how two variables move together: if both tend to be above (or below) their means at the same time, covariance is positive; if one tends to be above its mean when the other is below, it is negative.`],
        ['f', `s_XY = Σ(Xᵢ − X̄)(Yᵢ − Ȳ) ÷ (n − 1)；r = s_XY ÷ (s_X × s_Y)`, `樣本協方差和相關係數`, `Sample covariance and correlation`],
        ['p', `協方差的單位是兩個變數單位的乘積（例如 %²），數值大小很難解讀。相關係數（correlation coefficient）把協方差除以兩個標準差，結果一定介乎 −1 和 +1：+1 是完全正線性關係，−1 是完全負線性關係，0 是沒有線性關係。`,
              `Covariance is in the product of the two units (say %²), so its size is hard to read. The correlation coefficient divides covariance by the two standard deviations, giving a number between −1 and +1: +1 is a perfect positive linear relation, −1 a perfect negative one, and 0 no linear relation.`],
        ['ex', `例子：計算相關係數`, `Example: computing a correlation`,
              `X 是 2、4、6、8、10，Y 是 3、7、5、11、9（%）。兩者平均數是 6 和 7。偏差乘積的總和 = 16 + 0 + 0 + 8 + 8 = 32，協方差 = 32 ÷ 4 = 8。兩個標準差都是 √10 = 3.16%。相關係數 = 8 ÷ (3.16 × 3.16) = 0.80。`,
              `X is 2, 4, 6, 8, 10 and Y is 3, 7, 5, 11, 9 (%). Their means are 6 and 7. The products of deviations sum to 16 + 0 + 0 + 8 + 8 = 32, so the covariance = 32 ÷ 4 = 8. Both standard deviations are √10 = 3.16%. Correlation = 8 ÷ (3.16 × 3.16) = 0.80.`],
        ['p', `散點圖（scatter plot）把每一對數據畫成一點，是檢查關係的第一步。下面是一隻股票和市場指數 12 個月的回報，可以修改數據看看相關係數怎樣變化。`,
              `A scatter plot draws each pair as a dot and is the first step in checking a relation. Below are 12 months of returns on a stock and on the market index; edit the data and watch the correlation change.`],
        ['w', 'pairs', { mode: 'corr', x: [2.0, -1.5, 3.1, 0.6, -4.0, 1.8, 2.4, -0.9, 4.6, 1.1, -2.2, 0.7], y: [1.2, 0.8, 3.9, -1.6, -3.0, 2.6, 0.4, 1.5, 3.2, -0.8, -1.1, 2.4], xn: [`市場指數每月回報 %`, `Market index monthly return %`], yn: [`股票每月回報 %`, `Stock monthly return %`] }],
        ['h3', `相關係數的限制`, `Limits of correlation`],
        ['ul', [`<b>只量度線性關係</b>：Y = X² 是完全確定的關係，但在對稱的數據上相關係數可以是 0。`,
                `<b>受極端值影響</b>：一兩個極端點可以令相關係數大幅改變。`,
                `<b>偽相關</b>（spurious correlation）：兩個變數可能純屬巧合地相關，或同時受第三個變數影響，例如夏天雪糕銷量和遇溺人數一起上升。`,
                `<b>相關不等於因果</b>：即使相關係數很高，也不代表一個變數導致另一個變數變動。`],
              [`<b>It measures only linear relations</b>: Y = X² is an exact relation, yet on symmetric data its correlation can be 0.`,
               `<b>Outliers distort it</b>: one or two extreme points can change it a lot.`,
               `<b>Spurious correlation</b>: two variables can be related by chance, or both driven by a third, like ice cream sales and drownings both rising in summer.`,
               `<b>Correlation is not causation</b>: a high correlation does not mean one variable makes the other move.`]],
        ['key', `相關係數 = 協方差 ÷ (兩個標準差的乘積)，介乎 −1 和 +1，只反映線性關係。先畫散點圖，再解讀數字。`,
                `Correlation = covariance ÷ (product of the two standard deviations); it lies between −1 and +1 and reflects only linear relations. Plot the data before reading the number.`]
      ]
    }
  ],
  quiz: [
    [`一個分佈有很長的右尾，以下哪一項通常成立？`, `A distribution has a long right tail. Which usually holds?`,
      [[`平均數高於中位數`, `The mean is above the median`], [`平均數低於中位數`, `The mean is below the median`], [`平均數等於中位數`, `The mean equals the median`]], 0,
      `正偏態時，少數很大的數值把平均數拉高。`, `With positive skew, a few very large values pull the mean up.`],
    [`回報是 4%、8%、6%、10%、12%。樣本標準差是多少？`, `Returns are 4%, 8%, 6%, 10% and 12%. What is the sample standard deviation?`,
      [[`2.83%`, `2.83%`], [`10.00%`, `10.00%`], [`3.16%`, `3.16%`]], 2,
      `偏差平方和 = 40，樣本方差 = 40 ÷ 4 = 10，標準差 = 3.16%；2.83% 錯誤地除以 n。`, `Squared deviations sum to 40; 40 ÷ 4 = 10, so s = 3.16%; 2.83% wrongly divides by n.`],
    [`基金甲平均回報 10%、標準差 15%；基金乙平均回報 6%、標準差 8%。哪一隻每單位回報的風險較低？`, `Fund A: mean 10%, SD 15%. Fund B: mean 6%, SD 8%. Which takes less risk per unit of return?`,
      [[`基金乙，變異係數 1.33`, `Fund B, with a CV of 1.33`], [`基金甲，變異係數 1.50`, `Fund A, with a CV of 1.50`], [`兩者相同`, `They are the same`]], 0,
      `15 ÷ 10 = 1.50，8 ÷ 6 = 1.33，基金乙較低。`, `15 ÷ 10 = 1.50 and 8 ÷ 6 = 1.33, so Fund B is lower.`],
    [`一個回報分佈的超額峰態是 2.5，代表甚麼？`, `A return distribution has excess kurtosis of 2.5. What does that mean?`,
      [[`尾部比常態分佈薄`, `Thinner tails than the normal`], [`尾部比常態分佈厚`, `Fatter tails than the normal`], [`分佈一定是對稱的`, `The distribution must be symmetric`]], 1,
      `超額峰態大於 0 是肥尾：極端結果比常態分佈預期的更常出現。`, `Excess kurtosis above 0 means fat tails: extremes occur more often than under a normal distribution.`],
    [`目標下行半標準差量度甚麼？`, `What does the target semideviation measure?`,
      [[`所有回報圍繞平均數的分散`, `The spread of all returns around the mean`], [`低於目標的回報的分散`, `The spread of returns below a target`], [`最差幾期回報的平均`, `The average of the worst few returns`]], 1,
      `它只計算低於目標 B 的偏差。`, `It counts only deviations below the target B.`],
    [`兩項資產回報的協方差是 0.006，標準差分別是 0.10 和 0.15。相關係數是多少？`, `Two assets' returns have a covariance of 0.006 and standard deviations of 0.10 and 0.15. What is their correlation?`,
      [[`0.04`, `0.04`], [`0.60`, `0.60`], [`0.40`, `0.40`]], 2,
      `0.006 ÷ (0.10 × 0.15) = 0.40。`, `0.006 ÷ (0.10 × 0.15) = 0.40.`],
    [`兩個變數的相關係數是 0，以下哪一項正確？`, `Two variables have a correlation of 0. Which is correct?`,
      [[`沒有線性關係，但仍可能有非線性關係`, `No linear relation, though a nonlinear one may exist`], [`兩者一定互相獨立，完全沒有任何關係`, `They must be independent, with no relation at all`], [`兩者總是朝相反方向變動`, `They always move in opposite directions`]], 0,
      `相關係數只量度線性關係，例如 Y = X² 可以有 0 相關。`, `Correlation measures only linear relations; Y = X² can have zero correlation.`],
    [`11 個已排序的數值中，按 (n + 1) × y ÷ 100 計算，第一四分位數在哪裏？`, `With 11 sorted values and the (n + 1) × y ÷ 100 rule, where is the first quartile?`,
      [[`第 2.75 個位置`, `At position 2.75`], [`第 3 個數值`, `At the 3rd value`], [`第 2 和第 3 個數值的平均`, `Midway between the 2nd and 3rd`]], 1,
      `(11 + 1) × 25 ÷ 100 = 3，剛好是第 3 個數值。`, `(11 + 1) × 25 ÷ 100 = 3, exactly the 3rd value.`]
  ],
  terms: [
    [`集中趨勢`, `Central tendency`, `描述數據中心的量度，例如平均數和中位數。`, `Measures of where data are centred, such as the mean and median.`],
    [`中位數`, `Median`, `排序後位於中間的數值。`, `The middle value once the data are sorted.`],
    [`眾數`, `Mode`, `出現次數最多的數值。`, `The most frequent value.`],
    [`加權平均數`, `Weighted mean`, `每個數值按指定權重計算的平均數。`, `A mean in which each value carries its own weight.`],
    [`分位數`, `Quantile`, `把排序後的數據分成相等部分的分界值。`, `A value that splits sorted data into equal parts.`],
    [`四分位距`, `Interquartile range`, `Q3 減 Q1，中間一半數據的闊度。`, `Q3 minus Q1: the width of the middle half of the data.`],
    [`箱形圖`, `Box-and-whisker plot`, `以方框顯示四分位數和中位數的圖。`, `A chart showing the quartiles and median as a box.`],
    [`離散程度`, `Dispersion`, `數據圍繞中心分散的程度。`, `How widely data spread around their centre.`],
    [`平均絕對偏差`, `Mean absolute deviation`, `偏差絕對值的平均數。`, `The average of the absolute deviations.`],
    [`樣本方差`, `Sample variance`, `偏差平方和除以 n − 1。`, `The sum of squared deviations divided by n − 1.`],
    [`目標下行半標準差`, `Target semideviation`, `只計低於目標的回報的標準差。`, `A standard deviation using only returns below a target.`],
    [`變異係數`, `Coefficient of variation`, `標準差除以平均數，每單位回報的風險。`, `The standard deviation divided by the mean: risk per unit of return.`],
    [`偏態`, `Skewness`, `衡量分佈是否對稱的統計量。`, `A measure of a distribution's symmetry.`],
    [`峰態`, `Kurtosis`, `衡量分佈尾部厚度的統計量；常態分佈是 3。`, `A measure of tail weight; 3 for a normal distribution.`],
    [`超額峰態`, `Excess kurtosis`, `峰態減 3；大於 0 代表肥尾。`, `Kurtosis minus 3; above 0 means fat tails.`],
    [`肥尾`, `Fat tails`, `極端結果比常態分佈預期更常出現。`, `Extreme outcomes occurring more often than a normal distribution predicts.`],
    [`協方差`, `Covariance`, `兩個變數一起變動的程度，單位是兩者單位的乘積。`, `How two variables move together, in the product of their units.`],
    [`相關係數`, `Correlation coefficient`, `協方差除以兩個標準差的乘積，介乎 −1 和 +1。`, `Covariance divided by the product of the standard deviations; between −1 and +1.`],
    [`偽相關`, `Spurious correlation`, `出於巧合或第三個變數而出現的相關。`, `A correlation caused by chance or by a third variable.`]
  ]
});
