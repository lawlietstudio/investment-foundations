/* Mock exam bank — CFA Level I · Quantitative Methods. Original questions written for this site; not CFA Institute material.
   Format, as in module quizzes: [question zh, question en, [[option zh, option en] × 3], answer index, explanation zh, explanation en] */
IF.addExam('qm1', [
  [`投資者以 40 元買入一隻股票，一年內收取 1.20 元股息，年底以 43 元賣出。持有期回報是多少？`, `An investor buys a share for $40, receives a $1.20 dividend during the year and sells it for $43 at year-end. What is the holding period return?`,
    [[`10.5%`, `10.5%`], [`7.5%`, `7.5%`], [`3.0%`, `3.0%`]], 0,
    `(43 − 40 + 1.20) ÷ 40 = 10.5%。7.5% 只計價格變動，3.0% 只計股息。`, `(43 − 40 + 1.20) ÷ 40 = 10.5%. 7.5% counts only the price change and 3.0% only the dividend.`],
  [`實質無風險利率 1.5%、預期通脹 2.5%、違約溢價 1.0%、流動性溢價 0.5%、年期溢價 0.8%。一隻公司債券的要求回報約是多少？`, `The real risk-free rate is 1.5%, expected inflation 2.5%, the default premium 1.0%, the liquidity premium 0.5% and the maturity premium 0.8%. What is the approximate required return on a corporate bond?`,
    [[`6.3%`, `6.3%`], [`4.0%`, `4.0%`], [`5.5%`, `5.5%`]], 0,
    `要求回報 ≈ 1.5 + 2.5 + 1.0 + 0.5 + 0.8 = 6.3%。4.0% 只是名義無風險利率，5.5% 漏了年期溢價。`, `Required return ≈ 1.5 + 2.5 + 1.0 + 0.5 + 0.8 = 6.3%. 4.0% is just the nominal risk-free rate, and 5.5% leaves out the maturity premium.`],
  [`儲蓄而不消費的人放棄了現在的消費。從這個角度看，利率代表甚麼？`, `Someone who saves rather than spends gives up consumption today. Seen this way, what does the interest rate represent?`,
    [[`機會成本`, `An opportunity cost`], [`違約溢價`, `A default premium`], [`流動性溢價`, `A liquidity premium`]], 0,
    `利率可以理解為要求回報、貼現率或機會成本；放棄現在消費所需的補償就是機會成本。`, `An interest rate can be read as a required return, a discount rate or an opportunity cost; the compensation for giving up consumption today is the opportunity cost.`]
]);
IF.addExam('qm2', [
  [`一隻基金兩年的回報分別是 +20% 和 −20%。兩年的幾何平均回報是多少？`, `A fund returns +20% and then −20%. What is its geometric mean return over the two years?`,
    [[`−2.02%`, `−2.02%`], [`0.00%`, `0.00%`], [`+2.02%`, `+2.02%`]], 0,
    `√(1.20 × 0.80) − 1 = −2.02%。0.00% 是算術平均，忽略了複利的影響。`, `√(1.20 × 0.80) − 1 = −2.02%. 0.00% is the arithmetic mean, which ignores compounding.`],
  [`一隻股票的價格由 50 元升至 55 元。連續複利回報是多少？`, `A share price rises from $50 to $55. What is the continuously compounded return?`,
    [[`9.53%`, `9.53%`], [`10.00%`, `10.00%`], [`10.52%`, `10.52%`]], 0,
    `ln(55 ÷ 50) = ln(1.10) = 9.53%。10.00% 是持有期回報，10.52% 是 e^0.10 − 1。`, `ln(55 ÷ 50) = ln(1.10) = 9.53%. 10.00% is the holding period return, and 10.52% is e^0.10 − 1.`],
  [`名義回報 6%，通脹率 2.5%。實質回報約是多少？`, `The nominal return is 6% and inflation is 2.5%. What is the real return?`,
    [[`3.41%`, `3.41%`], [`3.50%`, `3.50%`], [`8.65%`, `8.65%`]], 0,
    `1.06 ÷ 1.025 − 1 = 3.41%。3.50% 是直接相減的近似值，8.65% 錯誤地把兩者相乘。`, `1.06 ÷ 1.025 − 1 = 3.41%. 3.50% is the simple subtraction approximation, and 8.65% wrongly multiplies the two.`]
]);
IF.addExam('qm3', [
  [`組合第一年升 10%，第二年跌 5%，期間有資金存入和提取。年化的時間加權回報是多少？`, `A portfolio gains 10% in year 1 and loses 5% in year 2, with cash flowing in and out along the way. What is the annualised time-weighted return?`,
    [[`2.23%`, `2.23%`], [`2.50%`, `2.50%`], [`4.50%`, `4.50%`]], 0,
    `時間加權回報不受資金流影響：(1.10 × 0.95)^(1/2) − 1 = 2.23%。2.50% 是算術平均，4.50% 是兩年的累積回報。`, `Time-weighted return ignores cash flows: (1.10 × 0.95)^(1/2) − 1 = 2.23%. 2.50% is the arithmetic mean and 4.50% the two-year cumulative return.`],
  [`評估一位無法控制客戶資金流入和流出時間的基金經理，最適合用哪種回報？`, `Which return measure best evaluates a manager who does not control when clients add or withdraw money?`,
    [[`時間加權回報`, `Time-weighted return`], [`金額加權回報`, `Money-weighted return`], [`客戶帳戶的總盈利金額`, `The client account's total dollar gain`]], 0,
    `時間加權回報剔除資金流時間的影響；金額加權回報會受客戶何時存入或提取影響。`, `Time-weighted return removes the effect of cash flow timing; money-weighted return is affected by when clients add or withdraw money.`],
  [`價格加權指數包括三隻股票，價格分別是 10 元、30 元和 60 元。只有 60 元的股票上升 10%，指數上升多少？`, `A price-weighted index holds three stocks priced at $10, $30 and $60. If only the $60 stock rises 10%, by how much does the index rise?`,
    [[`6.0%`, `6.0%`], [`3.3%`, `3.3%`], [`10.0%`, `10.0%`]], 0,
    `指數由 (10 + 30 + 60) ÷ 3 = 33.33 升至 35.33，即 6.0%；價格高的股票權重較大。3.3% 是同等加權的結果。`, `The index goes from (10 + 30 + 60) ÷ 3 = 33.33 to 35.33, up 6.0%; higher-priced stocks carry more weight. 3.3% is the equal-weighted result.`]
]);
IF.addExam('qm4', [
  [`一隻三年期債券，面值 100，每年付息 5%，市場孳息率 6%。債券的價格是多少？`, `A three-year bond with face value 100 pays a 5% annual coupon and the market yield is 6%. What is its price?`,
    [[`97.33`, `97.33`], [`102.78`, `102.78`], [`100.00`, `100.00`]], 0,
    `5 ÷ 1.06 + 5 ÷ 1.06² + 105 ÷ 1.06³ = 97.33；孳息率高於票面利率，所以以折讓價交易。102.78 是孳息率 4% 時的價格。`, `5 ÷ 1.06 + 5 ÷ 1.06² + 105 ÷ 1.06³ = 97.33; the yield is above the coupon, so it trades at a discount. 102.78 is the price at a 4% yield.`],
  [`公司剛派發每股 2.00 元股息，預期股息每年增長 3%，要求回報 9%。按固定增長股息貼現模型，股價是多少？`, `A company has just paid a $2.00 dividend, which is expected to grow 3% a year, and the required return is 9%. What is the share's value under the constant-growth dividend discount model?`,
    [[`34.33 元`, `$34.33`], [`33.33 元`, `$33.33`], [`22.89 元`, `$22.89`]], 0,
    `V₀ = D₁ ÷ (r − g) = 2.06 ÷ 0.06 = 34.33。33.33 用了未增長的 D₀，22.89 沒有減去增長率。`, `V₀ = D₁ ÷ (r − g) = 2.06 ÷ 0.06 = 34.33. 33.33 uses D₀ without growth, and 22.89 forgets to subtract the growth rate.`],
  [`股價 50 元，下一年預期股息 2 元，投資者的要求回報是 8%。按固定增長模型，市場隱含的增長率是多少？`, `A share trades at $50, next year's expected dividend is $2 and the required return is 8%. What growth rate does the constant-growth model imply?`,
    [[`4.0%`, `4.0%`], [`12.0%`, `12.0%`], [`2.0%`, `2.0%`]], 0,
    `g = r − D₁ ÷ P₀ = 8% − 4% = 4.0%。12.0% 錯誤地把股息率加上要求回報。`, `g = r − D₁ ÷ P₀ = 8% − 4% = 4.0%. 12.0% wrongly adds the dividend yield to the required return.`]
]);
IF.addExam('qm5', [
  [`四年的回報分別是 4%、8%、−2% 和 10%。樣本標準差是多少？`, `Returns over four years are 4%, 8%, −2% and 10%. What is the sample standard deviation?`,
    [[`5.29%`, `5.29%`], [`4.58%`, `4.58%`], [`28.00%`, `28.00%`]], 0,
    `平均 5%，離差平方和 84，樣本方差 84 ÷ 3 = 28，標準差 5.29%。4.58% 用了總體公式（除以 4），28 是方差。`, `The mean is 5%, the squared deviations sum to 84, the sample variance is 84 ÷ 3 = 28 and the standard deviation 5.29%. 4.58% uses the population formula (dividing by 4), and 28 is the variance.`],
  [`回報分佈呈正偏態（右偏）。以下哪個次序最典型？`, `A return distribution is positively (right) skewed. Which ordering is typical?`,
    [[`平均數高於中位數，中位數高於眾數`, `Mean above median, median above mode`], [`眾數高於中位數，中位數高於平均數`, `Mode above median, median above mean`], [`平均數、中位數和眾數三者相等`, `Mean, median and mode all equal`]], 0,
    `右邊的長尾把平均數拉高；負偏態的次序則相反，對稱分佈三者相等。`, `The long right tail pulls the mean up; negative skew reverses the order, and a symmetric distribution has all three equal.`],
  [`一個回報分佈的超額峰態是 2.0。這代表甚麼？`, `A return distribution has excess kurtosis of 2.0. What does this indicate?`,
    [[`尾部比常態分佈厚，極端回報較常出現`, `Fatter tails than normal, with extreme returns more common`], [`尾部比常態分佈薄，極端回報較少出現`, `Thinner tails than normal, with extreme returns rarer`], [`分佈必定左右對稱，沒有任何偏態`, `The distribution must be symmetric, with no skew`]], 0,
    `超額峰態大於零屬尖峰厚尾；峰態與偏態是兩個不同的特徵。`, `Positive excess kurtosis means a peaked, fat-tailed distribution; kurtosis and skewness are separate features.`]
]);
IF.addExam('qm6', [
  [`三個情景的機率分別是 30%、50% 和 20%，對應的回報是 15%、6% 和 −10%。預期回報是多少？`, `Three scenarios have probabilities of 30%, 50% and 20%, with returns of 15%, 6% and −10%. What is the expected return?`,
    [[`5.5%`, `5.5%`], [`3.7%`, `3.7%`], [`7.5%`, `7.5%`]], 0,
    `0.3 × 15 + 0.5 × 6 + 0.2 × (−10) = 5.5%。3.7% 是沒有加權的簡單平均，7.5% 漏了負回報的情景。`, `0.3 × 15 + 0.5 × 6 + 0.2 × (−10) = 5.5%. 3.7% is the unweighted average, and 7.5% leaves out the negative scenario.`],
  [`一家公司盈利勝預期的先驗機率是 40%。勝預期時出現正面訊號的機率是 80%，不勝預期時是 30%。出現正面訊號後，公司勝預期的機率是多少？`, `A company has a 40% prior chance of beating earnings forecasts. A positive signal appears 80% of the time when it beats and 30% of the time when it does not. Given a positive signal, what is the chance it beats?`,
    [[`64%`, `64%`], [`80%`, `80%`], [`40%`, `40%`]], 0,
    `貝氏定理：0.4 × 0.8 ÷ (0.4 × 0.8 + 0.6 × 0.3) = 0.32 ÷ 0.50 = 64%。`, `Bayes' formula: 0.4 × 0.8 ÷ (0.4 × 0.8 + 0.6 × 0.3) = 0.32 ÷ 0.50 = 64%.`],
  [`描述股價的分佈時，為甚麼常用對數常態分佈？`, `Why is the lognormal distribution often used for share prices?`,
    [[`它的下限是零而且向右偏，符合價格不會跌穿零的特性`, `It is bounded below by zero and skewed right, like prices`], [`它容許價格變成負數，可以反映極端的虧損`, `It allows negative prices, which captures extreme losses`], [`它假設所有價格出現的機會都完全相同`, `It assumes every price level is exactly equally likely`]], 0,
    `連續複利回報呈常態分佈時，價格呈對數常態分佈，不會低於零。`, `If continuously compounded returns are normal, prices are lognormal and cannot go below zero.`]
]);
IF.addExam('qm7', [
  [`36 個月的回報樣本平均數是 0.8%，樣本標準差是 3.0%。總體平均數的 95% 置信區間約是多少？`, `A sample of 36 monthly returns has a mean of 0.8% and a standard deviation of 3.0%. What is the approximate 95% confidence interval for the population mean?`,
    [[`−0.18% 至 1.78%`, `−0.18% to 1.78%`], [`−5.08% 至 6.68%`, `−5.08% to 6.68%`], [`0.30% 至 1.30%`, `0.30% to 1.30%`]], 0,
    `標準誤 = 3.0 ÷ √36 = 0.5；0.8 ± 1.96 × 0.5。第二項錯誤地用了標準差而不是標準誤，第三項只加減一個標準誤。`, `Standard error = 3.0 ÷ √36 = 0.5; 0.8 ± 1.96 × 0.5. The second uses the standard deviation instead of the standard error, and the third adds and subtracts only one standard error.`],
  [`假設檢驗中的第一類錯誤是甚麼？`, `What is a Type I error in hypothesis testing?`,
    [[`拒絕了其實正確的虛無假設`, `Rejecting a null hypothesis that is true`], [`沒有拒絕其實錯誤的虛無假設`, `Failing to reject a false null hypothesis`], [`拒絕了其實錯誤的虛無假設`, `Rejecting a null hypothesis that is false`]], 0,
    `第一類錯誤的機率就是顯著水平；沒有拒絕錯誤的虛無假設是第二類錯誤。`, `The probability of a Type I error is the significance level; failing to reject a false null is a Type II error.`],
  [`檢驗的 p 值是 0.03，顯著水平是 5%。結論是甚麼？`, `A test has a p-value of 0.03 and the significance level is 5%. What is the conclusion?`,
    [[`拒絕虛無假設`, `Reject the null hypothesis`], [`不拒絕虛無假設`, `Do not reject the null hypothesis`], [`必須先知道樣本大小才可以判斷`, `Cannot decide without the sample size`]], 0,
    `p 值低於顯著水平，即可拒絕虛無假設。`, `A p-value below the significance level means the null hypothesis is rejected.`]
]);
IF.addExam('qm8', [
  [`組合 70% 投資於標準差 15% 的資產、30% 投資於標準差 5% 的資產，兩者相關係數 0.4。組合標準差約是多少？`, `A portfolio holds 70% in an asset with a 15% standard deviation and 30% in one with 5%, with a correlation of 0.4. What is the portfolio standard deviation?`,
    [[`11.18%`, `11.18%`], [`12.00%`, `12.00%`], [`10.61%`, `10.61%`]], 0,
    `σₚ² = 0.49 × 225 + 0.09 × 25 + 2 × 0.7 × 0.3 × 0.4 × 15 × 5 = 125.1，σₚ = 11.18%。12.00% 是相關係數 +1 時的加權平均，10.61% 是相關係數 0 的結果。`, `σₚ² = 0.49 × 225 + 0.09 × 25 + 2 × 0.7 × 0.3 × 0.4 × 15 × 5 = 125.1, so σₚ = 11.18%. 12.00% is the weighted average that applies at a correlation of +1, and 10.61% the result at 0.`],
  [`資本配置線的斜率代表甚麼？`, `What does the slope of a capital allocation line represent?`,
    [[`所選風險組合的夏普比率`, `The chosen risky portfolio's Sharpe ratio`], [`所選風險組合的貝他`, `The chosen risky portfolio's beta`], [`無風險利率`, `The risk-free rate`]], 0,
    `資本配置線的斜率是 (E(R) − R_f) ÷ σ，即每單位總風險的超額回報。`, `The CAL's slope is (E(R) − R_f) ÷ σ, the excess return per unit of total risk.`],
  [`資本市場線與一般資本配置線的分別，在於它使用哪一個風險組合？`, `What distinguishes the capital market line from an ordinary capital allocation line?`,
    [[`市場組合`, `It uses the market portfolio`], [`全局最低方差組合`, `It uses the global minimum-variance portfolio`], [`任何一項個別風險資產`, `It uses any single risky asset`]], 0,
    `經過市場組合的資本配置線就是資本市場線。`, `The capital allocation line through the market portfolio is the capital market line.`]
]);
IF.addExam('qm9', [
  [`以歷史模擬法估計組合風險，最主要的局限是甚麼？`, `What is the main limitation of using historical simulation to estimate portfolio risk?`,
    [[`只能產生歷史上曾經出現的情況`, `It can only produce outcomes that occurred in the past`], [`必須假設回報呈常態分佈`, `It must assume returns are normally distributed`], [`需要大量隨機數字才可以計算`, `It needs huge numbers of random draws`]], 0,
    `歷史模擬直接使用過去的數據，無法反映歷史上沒有出現過的極端情況。`, `Historical simulation uses past data directly, so it cannot reflect extremes that never happened.`],
  [`自助抽樣法（bootstrap）怎樣產生新的樣本？`, `How does bootstrap resampling create new samples?`,
    [[`從觀察到的數據中有放回地重複抽樣`, `By drawing repeatedly, with replacement, from the observed data`], [`從假設的常態分佈中隨機抽取數字`, `By drawing random numbers from an assumed normal distribution`], [`重複使用最近一次觀察到的數值`, `By repeating the most recent observation`]], 0,
    `自助抽樣不需要假設分佈，只從實際樣本中有放回地抽樣。`, `Bootstrapping assumes no distribution; it draws with replacement from the actual sample.`],
  [`與歷史模擬法相比，蒙地卡羅模擬的一個主要優點是甚麼？`, `What is a key advantage of Monte Carlo simulation over historical simulation?`,
    [[`可以產生歷史紀錄以外的情況`, `It can generate outcomes beyond the historical record`], [`完全不需要對分佈作任何假設`, `It needs no assumptions about distributions`], [`每次都可以得出準確無誤的答案`, `It always gives an exact answer`]], 0,
    `蒙地卡羅模擬按假設的分佈產生大量路徑，但結果取決於假設是否合理，而且只是估計。`, `Monte Carlo generates many paths from assumed distributions; its results depend on those assumptions and are estimates.`]
]);
IF.addExam('qm10', [
  [`迴歸方程是 Ŷ = 0.5 + 1.2X（單位為 %）。當 X = 4% 時，Y 的預測值是多少？`, `A regression gives Ŷ = 0.5 + 1.2X (in %). What is the predicted Y when X = 4%?`,
    [[`5.3%`, `5.3%`], [`4.8%`, `4.8%`], [`6.8%`, `6.8%`]], 0,
    `0.5 + 1.2 × 4 = 5.3%。4.8% 漏了截距。`, `0.5 + 1.2 × 4 = 5.3%. 4.8% leaves out the intercept.`],
  [`迴歸的總平方和是 200，殘差平方和是 50。判定係數 R² 是多少？`, `A regression has a total sum of squares of 200 and a sum of squared errors of 50. What is R²?`,
    [[`0.75`, `0.75`], [`0.25`, `0.25`], [`0.33`, `0.33`]], 0,
    `R² = (200 − 50) ÷ 200 = 0.75，即自變數解釋了 75% 的變異。`, `R² = (200 − 50) ÷ 200 = 0.75: the independent variable explains 75% of the variation.`],
  [`如果殘差的離散程度隨 X 增大而擴大，違反了哪一項迴歸假設？`, `If the spread of the residuals grows as X grows, which regression assumption is violated?`,
    [[`殘差方差不變（同方差）`, `Constant residual variance (homoskedasticity)`], [`自變數必須呈常態分佈`, `The independent variable must be normal`], [`截距和斜率必須互相獨立`, `The intercept and slope must be independent`]], 0,
    `殘差方差隨 X 改變屬於異方差，違反同方差的假設；另外兩項不是簡單線性迴歸的假設。`, `Residual variance changing with X is heteroskedasticity, violating homoskedasticity; the other two are not assumptions of simple linear regression.`]
]);
IF.addExam('qm11', [
  [`大數據通常以哪些特徵描述？`, `Which features are usually used to describe big data?`,
    [[`數量、速度和多樣性`, `Volume, velocity and variety`], [`價格、利率和匯率`, `Prices, interest rates and exchange rates`], [`平均數、方差和偏態`, `Mean, variance and skewness`]], 0,
    `大數據的特徵是數量大、產生和處理的速度快、類型多樣（常再加上真實性）。`, `Big data is characterised by volume, velocity and variety (often with veracity added).`],
  [`以過去標示為「違約」或「已還款」的貸款訓練模型，預測新貸款是否違約。這屬於哪種機器學習？`, `A model is trained on past loans labelled "defaulted" or "repaid" to predict whether new loans will default. Which kind of machine learning is this?`,
    [[`監督式學習`, `Supervised learning`], [`非監督式學習`, `Unsupervised learning`], [`描述性統計`, `Descriptive statistics`]], 0,
    `有已標示的目標變數，就是監督式學習；非監督式學習沒有標示，例如把數據分組。`, `Labelled target data make it supervised learning; unsupervised learning has no labels, such as grouping data into clusters.`],
  [`模型在訓練數據上表現極好，但在新數據上表現很差。這最可能是甚麼問題？`, `A model fits its training data extremely well but performs poorly on new data. What is the most likely problem?`,
    [[`過度擬合`, `Overfitting`], [`擬合不足`, `Underfitting`], [`數據數量太多`, `Too much data`]], 0,
    `過度擬合是模型學到了訓練數據中的雜訊；可以用交叉驗證或較簡單的模型改善。`, `Overfitting means the model has learned the noise in the training data; cross-validation or a simpler model helps.`]
]);
