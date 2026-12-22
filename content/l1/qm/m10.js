/* CFA Level I · Quantitative Methods · LM10 — Applications of Simple Linear Regression in Finance (original content) */
IF.addModule({
  id: 'qm10',
  intro: [
    `簡單線性迴歸用一個變數解釋另一個變數：經濟增長怎樣影響企業盈利，一隻股票的回報怎樣隨大市變動。本單元說明最小平方法怎樣估計迴歸線、迴歸的四個假設和怎樣用殘差檢查、怎樣解讀 ANOVA 表和係數檢驗、怎樣作預測和選擇函數形式，最後用迴歸估計資本資產定價模型的 β 和 α。`,
    `Simple linear regression explains one variable with another: how economic growth affects corporate earnings, how a stock's return moves with the market. This module explains how least squares estimates the regression line, the four assumptions of regression and how to check them with residuals, how to read the ANOVA table and test the coefficients, how to forecast and choose a functional form, and finally how to estimate the CAPM's beta and alpha by regression.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`迴歸模型與最小平方法`, `The regression model and least squares`],
      blocks: [
        ['p', `簡單線性迴歸（simple linear regression）假設因變數（dependent variable）Y 與自變數（independent variable）X 之間有線性關係，再加上一個誤差項 ε。Y 是要解釋的變數，X 是用來解釋的變數。`,
              `Simple linear regression assumes a linear relation between a dependent variable Y and an independent variable X, plus an error term ε. Y is the variable being explained and X the one doing the explaining.`],
        ['f', `Yᵢ = b₀ + b₁Xᵢ + εᵢ`, `b₀ 是截距（intercept），b₁ 是斜率係數（slope coefficient）`, `b₀ is the intercept and b₁ the slope coefficient`],
        ['p', `普通最小平方法（ordinary least squares，OLS）選擇令殘差平方和（sum of squared errors，SSE）最小的 b₀ 和 b₁。殘差（residual）是實際值與迴歸線上數值之差。結果有簡單的公式，而且迴歸線一定穿過 (X̄, Ȳ)：`,
              `Ordinary least squares (OLS) picks the b₀ and b₁ that minimise the sum of squared errors (SSE), where a residual is the gap between an actual value and the value on the line. The results have simple formulas, and the line always passes through (X̄, Ȳ):`],
        ['f', `b̂₁ = Σ(Xᵢ − X̄)(Yᵢ − Ȳ) ÷ Σ(Xᵢ − X̄)² = Cov(X, Y) ÷ Var(X)；b̂₀ = Ȳ − b̂₁X̄`, `最小平方法的估計`, `Least-squares estimates`],
        ['ex', `例子：經濟增長與盈利增長`, `Example: economic growth and earnings growth`,
              `五年的 GDP 增長（X）是 1%、2%、3%、4%、5%，同期企業盈利增長（Y）是 2%、5%、4%、8%、9%。X̄ = 3，Ȳ = 5.6，Σ(X − X̄)(Y − Ȳ) = 17，Σ(X − X̄)² = 10。斜率 b̂₁ = 1.7，截距 b̂₀ = 5.6 − 1.7 × 3 = 0.5。意思是 GDP 增長每高 1 個百分點，盈利增長平均高 1.7 個百分點；GDP 零增長時，預計盈利增長 0.5%。`,
              `Over five years GDP growth (X) was 1%, 2%, 3%, 4% and 5%, and corporate earnings growth (Y) 2%, 5%, 4%, 8% and 9%. X̄ = 3, Ȳ = 5.6, Σ(X − X̄)(Y − Ȳ) = 17 and Σ(X − X̄)² = 10. The slope b̂₁ = 1.7 and the intercept b̂₀ = 5.6 − 1.7 × 3 = 0.5. Each extra percentage point of GDP growth goes with 1.7 points more earnings growth on average; with zero GDP growth, earnings are predicted to grow 0.5%.`],
        ['w', 'pairs', { mode: 'reg', x: [1, 2, 3, 4, 5], y: [2, 5, 4, 8, 9], xn: [`GDP 增長 %`, `GDP growth %`], yn: [`企業盈利增長 %`, `Earnings growth %`], x0: 3.5 }],
        ['warn', `把迴歸的關係當成因果。迴歸只說明兩者一起變動的方式；X 未必導致 Y 變動，兩者可能同時受其他因素影響。`,
                 `Reading a regression as cause and effect. It shows only how the two move together; X need not make Y move, and both may be driven by something else.`],
        ['key', `最小平方法令殘差平方和最小：斜率 = Cov(X, Y) ÷ Var(X)，截距 = Ȳ − 斜率 × X̄。`,
                `Least squares minimises the sum of squared residuals: slope = Cov(X, Y) ÷ Var(X), intercept = Ȳ − slope × X̄.`]
      ]
    },
    {
      id: 'l2',
      title: [`迴歸的假設與殘差分析`, `Regression assumptions and residual analysis`],
      blocks: [
        ['p', `要令係數估計、檢驗和預測可靠，簡單線性迴歸依賴四個假設：`,
              `For the coefficient estimates, tests and forecasts to be reliable, simple linear regression rests on four assumptions:`],
        ['ol', [`<b>線性</b>（linearity）：Y 與 X 之間的關係是線性的。`,
                 `<b>同方差</b>（homoskedasticity）：所有觀察值的誤差項方差相同。`,
                 `<b>獨立</b>（independence）：各觀察值的誤差項互不相關。`,
                 `<b>常態</b>（normality）：誤差項服從常態分佈。`],
               [`<b>Linearity</b>: the relation between Y and X is linear.`,
                `<b>Homoskedasticity</b>: the error term has the same variance for every observation.`,
                `<b>Independence</b>: the error terms of different observations are uncorrelated.`,
                `<b>Normality</b>: the error term is normally distributed.`]],
        ['p', `檢查假設最直接的方法是畫殘差圖（residual plot）：以殘差對 X（或對時間）作圖。假設成立時，殘差應該像一團沒有規律、圍繞 0 上下分佈的點。`,
              `The most direct check is a residual plot: residuals against X, or against time. When the assumptions hold, the residuals look like a patternless cloud scattered around 0.`],
        ['tbl', {
          head: [[`違反的假設`, `Assumption broken`], [`殘差圖的樣子`, `What the residual plot shows`], [`後果`, `Consequence`]],
          rows: [
            [[`線性`, `Linearity`], [`殘差呈曲線形狀，例如 U 形`, `A curved pattern, such as a U shape`], [`預測有系統性偏差`, `Systematically biased predictions`]],
            [[`同方差（出現異方差）`, `Homoskedasticity (heteroskedasticity appears)`], [`殘差隨 X 增大而散開，像喇叭`, `Residuals fan out as X grows, like a funnel`], [`係數的標準誤不準確，t 檢驗不可靠`, `Coefficient standard errors are wrong and t-tests unreliable`]],
            [[`獨立（出現序列相關）`, `Independence (serial correlation appears)`], [`按時間排列時，殘差連續幾期同正或同負`, `Over time, residuals stay positive or negative for runs of periods`], [`標準誤通常被低估，顯得過分顯著`, `Standard errors are usually understated, overstating significance`]],
            [[`常態`, `Normality`], [`有極端的殘差`, `Extreme residuals`], [`小樣本中的檢驗不可靠`, `Tests are unreliable in small samples`]]
          ]
        }],
        ['ex', `例子：用直線去配曲線關係`, `Example: fitting a line to a curve`,
              `下面的數據其實是 Y 大約等於 X² 的曲線關係。直線迴歸的 R² 仍高達 0.95，看起來很好；但殘差圖呈明顯的 U 形：兩端的殘差是正數，中間是負數。只看 R² 會錯過這個問題，在 X 很大或很小時，預測會有系統性偏差。`,
              `The data below actually follow a curve, with Y roughly X². A straight-line regression still has an R² of 0.95 and looks fine, but the residual plot shows a clear U: positive residuals at both ends and negative ones in the middle. Looking only at R² misses the problem, and forecasts for very large or small X will be biased.`],
        ['w', 'pairs', { mode: 'reg', view: 'res', unit: '', x: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], y: [1.2, 3.9, 9.3, 15.8, 25.4, 35.7, 49.1, 64.3, 80.6, 99.8], xn: [`X`, `X`], yn: [`Y`, `Y`], x0: 5 }],
        ['p', `另外要留意極端值和有影響力的觀察值（influential observation）：一個 X 值特別極端的點，可以單獨把迴歸線拉向它。發現這類點時，要先查明它是數據錯誤還是真實事件，再決定如何處理。`,
              `Watch, too, for outliers and influential observations: a single point with an extreme X value can pull the whole line towards it. When you find one, first find out whether it is a data error or a real event, then decide what to do.`],
        ['key', `迴歸的四個假設是線性、同方差、獨立和常態。用殘差圖檢查：沒有規律的一團點才是好現象。`,
                `The four assumptions are linearity, homoskedasticity, independence and normality. Check them with a residual plot: a patternless cloud is what you want to see.`]
      ]
    },
    {
      id: 'l3',
      title: [`擬合度、ANOVA 與係數檢驗`, `Goodness of fit, ANOVA and tests of the coefficients`],
      blocks: [
        ['p', `Y 的總變異可以拆成兩部分：迴歸解釋了的部分，和未能解釋的殘差。方差分析（analysis of variance，ANOVA）表把這個拆解整理出來：`,
              `The total variation in Y splits into the part the regression explains and the unexplained residual part. The analysis of variance (ANOVA) table lays out the split:`],
        ['f', `SST = Σ(Yᵢ − Ȳ)² = SSR + SSE；SSR = Σ(Ŷᵢ − Ȳ)²；SSE = Σ(Yᵢ − Ŷᵢ)²`, `總平方和 = 迴歸平方和 + 殘差平方和`, `Total sum of squares = regression sum of squares + sum of squared errors`],
        ['tbl', {
          head: [[`來源`, `Source`], [`自由度`, `df`], [`平方和`, `Sum of squares`], [`均方`, `Mean square`]],
          rows: [
            [[`迴歸`, `Regression`], `1`, `SSR`, `MSR = SSR ÷ 1`],
            [[`殘差`, `Residual`], `n − 2`, `SSE`, `MSE = SSE ÷ (n − 2)`],
            [[`總計`, `Total`], `n − 1`, `SST`, `—`]
          ]
        }],
        ['ul', [`<b>決定係數</b> R² = SSR ÷ SST：Y 的變異中有多少比例由 X 解釋。簡單迴歸中 R² 等於相關係數的平方。`,
                `<b>估計標準誤</b> SEE = √MSE：實際值圍繞迴歸線的典型距離，越小擬合越好。`,
                `<b>F 統計量</b> = MSR ÷ MSE：檢驗斜率是否等於 0；簡單迴歸中 F = t²。`],
              [`<b>The coefficient of determination</b> R² = SSR ÷ SST: the share of Y's variation explained by X. In simple regression it equals the correlation squared.`,
               `<b>The standard error of estimate</b> SEE = √MSE: the typical distance of actual values from the line; smaller means a better fit.`,
               `<b>The F-statistic</b> = MSR ÷ MSE: tests whether the slope is 0; in simple regression F = t².`]],
        ['ex', `例子：盈利迴歸的 ANOVA`, `Example: the earnings regression's ANOVA`,
              `第一課的五年數據中，SST = 33.2，SSR = 28.9，SSE = 4.3。R² = 28.9 ÷ 33.2 = 0.87：GDP 增長解釋了盈利增長 87% 的變異。MSE = 4.3 ÷ 3 = 1.43，SEE = 1.20%。F = 28.9 ÷ 1.43 = 20.2。`,
              `For the five years in the first lesson, SST = 33.2, SSR = 28.9 and SSE = 4.3. R² = 28.9 ÷ 33.2 = 0.87: GDP growth explains 87% of the variation in earnings growth. MSE = 4.3 ÷ 3 = 1.43 and SEE = 1.20%. F = 28.9 ÷ 1.43 = 20.2.`],
        ['h3', `檢驗斜率`, `Testing the slope`],
        ['f', `t = (b̂₁ − B₁) ÷ s_b̂₁，s_b̂₁ = SEE ÷ √Σ(Xᵢ − X̄)²，自由度 n − 2`, `斜率的 t 檢驗；B₁ 是假設的數值，通常是 0`, `t-test of the slope; B₁ is the hypothesised value, usually 0`],
        ['ex', `例子：斜率是否顯著？`, `Example: is the slope significant?`,
              `s_b̂₁ = 1.20 ÷ √10 = 0.379。檢驗 H₀：b₁ = 0，t = 1.7 ÷ 0.379 = 4.49，高於自由度 3、雙尾 5% 的臨界值 3.182，所以拒絕 H₀：GDP 增長與盈利增長的關係顯著。4.49² = 20.2，正好等於 F 統計量。斜率的 95% 置信區間 = 1.7 ± 3.182 × 0.379 = 0.50 至 2.90。`,
              `s_b̂₁ = 1.20 ÷ √10 = 0.379. Testing H₀: b₁ = 0 gives t = 1.7 ÷ 0.379 = 4.49, above the two-tailed 5% critical value of 3.182 with 3 degrees of freedom, so we reject H₀: the relation is significant. 4.49² = 20.2, exactly the F-statistic. The slope's 95% confidence interval = 1.7 ± 3.182 × 0.379 = 0.50 to 2.90.`],
        ['p', `截距也可以用同樣方法檢驗，但標準誤的公式不同。上面的計算器同時列出兩個 t 值；本例截距的 t 值只有 0.40，與 0 沒有顯著分別。`,
              `The intercept can be tested the same way, with a different standard-error formula. The calculator above lists both t-statistics; here the intercept's t is only 0.40, not significantly different from 0.`],
        ['warn', `以為 R² 高就代表模型正確。R² 只量度擬合程度：上一課的曲線例子 R² 高達 0.95，但模型的形式錯了。要同時看殘差圖和係數檢驗。`,
                 `Taking a high R² to mean the model is right. R² measures fit only: the curve in the last lesson had an R² of 0.95 with the wrong form. Look at the residual plot and the coefficient tests as well.`],
        ['key', `R² = SSR ÷ SST，SEE = √MSE，F = MSR ÷ MSE；斜率的 t 檢驗自由度是 n − 2，簡單迴歸中 F = t²。`,
                `R² = SSR ÷ SST, SEE = √MSE, F = MSR ÷ MSE; the slope's t-test has n − 2 degrees of freedom, and F = t² in simple regression.`]
      ]
    },
    {
      id: 'l4',
      title: [`預測與函數形式`, `Forecasting and functional forms`],
      blocks: [
        ['p', `估計了迴歸線之後，代入 X 的預測值就得到 Y 的預測值：Ŷ_f = b̂₀ + b̂₁X_f。但預測有不確定性，所以要配合預測區間（prediction interval）。預測的標準誤有兩個來源：誤差項本身，和係數估計的誤差。`,
              `With the line estimated, plug in a forecast value of X to get Ŷ_f = b̂₀ + b̂₁X_f. A forecast is uncertain, so it comes with a prediction interval. The forecast's standard error has two sources: the error term itself and the error in the estimated coefficients.`],
        ['f', `s_f = SEE × √[1 + 1/n + (X_f − X̄)² ÷ Σ(Xᵢ − X̄)²]；預測區間 = Ŷ_f ± t_c × s_f`, `預測的標準誤和預測區間`, `Standard error of the forecast and the prediction interval`],
        ['ex', `例子：明年的盈利增長`, `Example: next year's earnings growth`,
              `經濟學家預測明年 GDP 增長 3.5%。Ŷ = 0.5 + 1.7 × 3.5 = 6.45%。s_f = 1.20 × √(1 + 1/5 + 0.25 ÷ 10) = 1.33%。95% 預測區間 = 6.45% ± 3.182 × 1.33% = 2.2% 至 10.7%。只有五個數據點，區間很闊。`,
              `An economist forecasts 3.5% GDP growth next year. Ŷ = 0.5 + 1.7 × 3.5 = 6.45%. s_f = 1.20 × √(1 + 1/5 + 0.25 ÷ 10) = 1.33%. The 95% prediction interval = 6.45% ± 3.182 × 1.33% = 2.2% to 10.7%. With only five data points, the interval is wide.`],
        ['p', `X_f 離 X̄ 越遠，預測區間越闊。用超出數據範圍的 X 值預測（外推），風險特別大，因為我們不知道線性關係在範圍外是否仍然成立。回到第一課的計算器，把預測用的 X 值改大，看看綠色的預測區間怎樣張開。`,
              `The further X_f lies from X̄, the wider the interval. Forecasting from X values outside the data's range, extrapolation, is especially risky, because we do not know whether the linear relation still holds out there. Go back to the first lesson's calculator, raise the X value for the forecast and watch the green band open up.`],
        ['h3', `函數形式`, `Functional forms`],
        ['p', `如果 Y 與 X 的關係不是直線，可以先把變數取自然對數，令關係變成線性，再用同樣的方法估計：`,
              `When the relation between Y and X is not a straight line, taking natural logs of the variables can make it linear, and the same method then applies:`],
        ['tbl', {
          head: [[`模型`, `Model`], [`形式`, `Form`], [`斜率的意思`, `What the slope means`], [`常見用途`, `Typical use`]],
          rows: [
            [[`對數線性`, `Log-lin`], `ln Y = b₀ + b₁X`, [`X 增加 1，Y 大約變動 b₁ × 100%`, `A one-unit rise in X changes Y by about b₁ × 100%`], [`隨時間以固定比率增長的數據`, `Data growing at a steady rate over time`]],
            [[`線性對數`, `Lin-log`], `Y = b₀ + b₁ ln X`, [`X 增加 1%，Y 大約變動 b₁ ÷ 100`, `A 1% rise in X changes Y by about b₁ ÷ 100`], [`X 的影響隨規模遞減`, `X whose effect fades with scale`]],
            [[`雙對數`, `Log-log`], `ln Y = b₀ + b₁ ln X`, [`彈性：X 變動 1%，Y 變動 b₁%`, `An elasticity: a 1% change in X changes Y by b₁%`], [`需求彈性、規模效應`, `Demand elasticities, scale effects`]]
          ]
        }],
        ['ex', `例子：對數線性的增長模型`, `Example: a log-lin growth model`,
              `一間公司的收入以 ln(收入) = 4.0 + 0.08 × t 擬合，t 是年份（今年 t = 0，單位百萬元）。斜率 0.08 代表每年連續複利增長 8%，即每年增長 e^0.08 − 1 = 8.3%。預測第 5 年的收入 = e^(4.0 + 0.4) = e^4.4 = 81.45 百萬元。注意要把對數的預測值轉換回原來的單位。`,
              `A company's revenue is fitted as ln(revenue) = 4.0 + 0.08 × t, with t in years (t = 0 this year, revenue in $ millions). The slope of 0.08 is 8% continuously compounded growth a year, or e^0.08 − 1 = 8.3% a year. Revenue forecast for year 5 = e^(4.0 + 0.4) = e^4.4 = $81.45 million. Remember to convert the log forecast back to the original units.`],
        ['p', `選擇函數形式時，先看散點圖和殘差圖。只有因變數的形式相同時（例如都是 Y，或都是 ln Y），才可以直接比較不同模型的 R² 和 SEE。`,
              `To choose a functional form, look first at the scatter and residual plots. Compare the R² and SEE of different models directly only when the dependent variable has the same form in each, both Y or both ln Y.`],
        ['key', `預測值 = b̂₀ + b̂₁X_f，配合預測區間；X_f 離平均數越遠，區間越闊。關係不是直線時，可以改用對數線性、線性對數或雙對數模型。`,
                `Forecast = b̂₀ + b̂₁X_f, with a prediction interval that widens as X_f moves from the mean. When the relation is not a line, try a log-lin, lin-log or log-log model.`]
      ]
    },
    {
      id: 'l5',
      title: [`用迴歸估計 CAPM 的 β 和 α`, `Estimating the CAPM's beta and alpha by regression`],
      blocks: [
        ['p', `資本資產定價模型（CAPM）指出：E(Rᵢ) = R_f + βᵢ[E(R_M) − R_f]。β 量度資產對市場變動的敏感度，即系統性風險。要估計 β，可以把股票的超額回報對市場的超額回報作迴歸：`,
              `The capital asset pricing model (CAPM) says E(Rᵢ) = R_f + βᵢ[E(R_M) − R_f]. Beta measures an asset's sensitivity to market moves, its systematic risk. To estimate it, regress the stock's excess returns on the market's excess returns:`],
        ['f', `(Rᵢ − R_f)ₜ = αᵢ + βᵢ(R_M − R_f)ₜ + εₜ`, `斜率是 β；截距是詹森阿爾法（Jensen's alpha），即經風險調整後的超額表現`, `The slope is beta; the intercept is Jensen's alpha, the risk-adjusted excess performance`],
        ['p', `實務上常用 5 年的月回報（60 個觀察值），以寬基指數（例如 S&amp;P/TSX 綜合指數的總回報）代表市場，以國庫券孳息率代表無風險利率。R² 是股票回報變異中來自市場的比例（系統性風險）；1 − R² 是公司特有、可以分散的部分。`,
              `In practice, five years of monthly returns (60 observations) are common, with a broad index such as the S&amp;P/TSX Composite total return for the market and the Treasury bill yield for the risk-free rate. R² is the share of the stock's return variation that comes from the market (systematic risk); 1 − R² is the firm-specific part that can be diversified away.`],
        ['ex', `例子：12 個月的 β 估計`, `Example: a beta from 12 months`,
              `用下面 12 個月的示例數據，β̂ = 1.224，α̂ = 0.156% 一個月，R² = 0.645。檢驗 β = 0：t = 1.224 ÷ 0.287 = 4.26，顯著。檢驗 β = 1：t = (1.224 − 1) ÷ 0.287 = 0.78，低於臨界值 2.228，不能拒絕 β 等於 1。α 的 t 值只有 0.23，不能說股票有顯著的超額表現。`,
              `With the 12 months of illustrative data below, β̂ = 1.224, α̂ = 0.156% a month and R² = 0.645. Testing β = 0: t = 1.224 ÷ 0.287 = 4.26, significant. Testing β = 1: t = (1.224 − 1) ÷ 0.287 = 0.78, below the 2.228 critical value, so we cannot reject a beta of 1. Alpha's t is only 0.23, so there is no evidence of significant excess performance.`],
        ['w', 'pairs', { mode: 'reg', capm: true, x: [2.0, -1.5, 3.1, 0.6, -4.0, 1.8, 2.4, -0.9, 4.6, 1.1, -2.2, 0.7], y: [3.8, -1.2, 4.0, -3.7, -3.9, -1.8, 5.0, 0.3, 7.6, 3.2, -2.0, 0.0], xn: [`市場每月超額回報 %`, `Market monthly excess return %`], yn: [`股票每月超額回報 %`, `Stock monthly excess return %`], x0: 1 }],
        ['p', `估計出 β 後，就可以計算要求回報：無風險利率 3%、市場風險溢價 5%，要求回報 = 3% + 1.224 × 5% = 9.1%。`,
              `With beta estimated, the required return follows: with a 3% risk-free rate and a 5% market risk premium, required return = 3% + 1.224 × 5% = 9.1%.`],
        ['warn', `把 β 估計當作精確數字。它取決於所用的指數、期間和數據頻率（日、週或月），而且會隨公司的業務和槓桿變化。上例 β 的 95% 置信區間約為 0.58 至 1.86，不確定性很大。`,
                 `Treating a beta estimate as precise. It depends on the index, the period and the data frequency (daily, weekly or monthly), and it changes as the business and its leverage change. The beta above has a 95% confidence interval of roughly 0.58 to 1.86: a lot of uncertainty.`],
        ['key', `把股票超額回報對市場超額回報作迴歸：斜率是 β，截距是詹森阿爾法，R² 是系統性風險佔總風險的比例。`,
                `Regress the stock's excess returns on the market's: the slope is beta, the intercept Jensen's alpha, and R² the share of total risk that is systematic.`]
      ]
    }
  ],
  quiz: [
    [`在 Y = b₀ + b₁X 中，b₁ 代表甚麼？`, `In Y = b₀ + b₁X, what does b₁ represent?`,
      [[`X 等於 0 時 Y 的數值`, `The value of Y when X is 0`], [`X 增加 1 時 Y 的變動`, `The change in Y for a one-unit rise in X`], [`Y 的變異中由 X 解釋的比例`, `The share of Y's variation explained by X`]], 1,
      `b₁ 是斜率；X = 0 時的 Y 是截距 b₀；解釋的比例是 R²。`, `b₁ is the slope; Y at X = 0 is the intercept, and the share explained is R².`],
    [`Cov(X, Y) = 12，Var(X) = 8，X̄ = 2，Ȳ = 5。迴歸的係數是多少？`, `Cov(X, Y) = 12, Var(X) = 8, X̄ = 2 and Ȳ = 5. What are the regression coefficients?`,
      [[`b₀ = 2.0，b₁ = 1.5`, `b₀ = 2.0, b₁ = 1.5`], [`b₀ = 3.7，b₁ = 0.67`, `b₀ = 3.7, b₁ = 0.67`], [`b₀ = 2.0，b₁ = 0.67`, `b₀ = 2.0, b₁ = 0.67`]], 0,
      `b₁ = 12 ÷ 8 = 1.5；b₀ = 5 − 1.5 × 2 = 2.0。`, `b₁ = 12 ÷ 8 = 1.5; b₀ = 5 − 1.5 × 2 = 2.0.`],
    [`殘差隨 X 增大而越來越分散，違反了哪一個假設？`, `Residuals spread out more and more as X grows. Which assumption is broken?`,
      [[`獨立（序列相關）`, `Independence (serial correlation)`], [`線性`, `Linearity`], [`同方差（出現異方差）`, `Homoskedasticity (heteroskedasticity)`]], 2,
      `誤差項的方差隨 X 改變，就是異方差。`, `An error variance that changes with X is heteroskedasticity.`],
    [`SST = 200，SSE = 50。R² 是多少？`, `SST = 200 and SSE = 50. What is R²?`,
      [[`0.25`, `0.25`], [`0.75`, `0.75`], [`4.00`, `4.00`]], 1,
      `SSR = 150，R² = 150 ÷ 200 = 0.75。`, `SSR = 150, so R² = 150 ÷ 200 = 0.75.`],
    [`n = 32，SSR = 150，SSE = 300。F 統計量是多少？`, `n = 32, SSR = 150 and SSE = 300. What is the F-statistic?`,
      [[`15.0`, `15.0`], [`0.5`, `0.5`], [`4.5`, `4.5`]], 0,
      `MSE = 300 ÷ 30 = 10；F = 150 ÷ 10 = 15。`, `MSE = 300 ÷ 30 = 10; F = 150 ÷ 10 = 15.`],
    [`預測區間在甚麼情況下最窄？`, `When is the prediction interval narrowest?`,
      [[`X_f 等於 X 的平均數`, `When X_f equals the mean of X`], [`X_f 遠高於 X 的平均數`, `When X_f is far above the mean of X`], [`樣本數目最少的時候`, `When the sample is smallest`]], 0,
      `(X_f − X̄)² 等於 0 時，預測的標準誤最小。`, `With (X_f − X̄)² equal to 0, the forecast's standard error is smallest.`],
    [`在對數線性模型 ln Y = b₀ + b₁X 中，b₁ 量度甚麼？`, `In the log-lin model ln Y = b₀ + b₁X, what does b₁ measure?`,
      [[`X 增加 1 時 Y 的絕對變動`, `The absolute change in Y per unit of X`], [`Y 對 X 的彈性`, `The elasticity of Y with respect to X`], [`X 增加 1 時 Y 的相對變動`, `The relative change in Y per unit of X`]], 2,
      `ln Y 的變動約等於 Y 的百分比變動；彈性是雙對數模型的斜率。`, `A change in ln Y is roughly a percentage change in Y; the elasticity is the log-log slope.`],
    [`把股票超額回報對市場超額回報作迴歸，得到斜率 1.25、截距每月 0.1%。這代表甚麼？`, `Regressing a stock's excess returns on the market's gives a slope of 1.25 and an intercept of 0.1% a month. What does that mean?`,
      [[`α 是 1.25，β 是每月 0.1%`, `Alpha is 1.25 and beta is 0.1% a month`], [`β 是 1.25，詹森阿爾法 是每月 0.1%`, `Beta is 1.25 and Jensen's alpha 0.1% a month`], [`R² 是 1.25，表示完全擬合`, `R² is 1.25, so the fit is perfect`]], 1,
      `斜率是 β，截距是詹森阿爾法。`, `The slope is beta and the intercept Jensen's alpha.`]
  ],
  terms: [
    [`簡單線性迴歸`, `Simple linear regression`, `用一個自變數以直線解釋一個因變數。`, `Explaining a dependent variable with one independent variable by a straight line.`],
    [`因變數`, `Dependent variable`, `迴歸中要解釋的變數 Y。`, `The variable a regression explains, Y.`],
    [`自變數`, `Independent variable`, `迴歸中用來解釋的變數 X。`, `The variable a regression uses to explain, X.`],
    [`普通最小平方法`, `Ordinary least squares (OLS)`, `令殘差平方和最小的估計方法。`, `The estimation method that minimises the sum of squared residuals.`],
    [`殘差`, `Residual`, `實際值與迴歸線上數值之差。`, `The gap between an actual value and the fitted value.`],
    [`同方差`, `Homoskedasticity`, `所有觀察值的誤差項方差相同。`, `The error term having the same variance for every observation.`],
    [`異方差`, `Heteroskedasticity`, `誤差項的方差隨觀察值而改變。`, `An error variance that changes across observations.`],
    [`序列相關`, `Serial correlation`, `不同時期的誤差項互相相關。`, `Error terms correlated across time periods.`],
    [`總平方和`, `Total sum of squares (SST)`, `Y 偏離平均數的平方和。`, `The sum of squared deviations of Y from its mean.`],
    [`迴歸平方和`, `Regression sum of squares (SSR)`, `迴歸解釋了的變異。`, `The variation explained by the regression.`],
    [`殘差平方和`, `Sum of squared errors (SSE)`, `迴歸未能解釋的變異。`, `The variation the regression leaves unexplained.`],
    [`決定係數`, `Coefficient of determination (R²)`, `SSR ÷ SST，Y 的變異中被解釋的比例。`, `SSR ÷ SST: the share of Y's variation explained.`],
    [`估計標準誤`, `Standard error of estimate (SEE)`, `√MSE，實際值圍繞迴歸線的典型距離。`, `√MSE: the typical distance of actual values from the line.`],
    [`方差分析`, `Analysis of variance (ANOVA)`, `把總變異拆成已解釋和未解釋部分的分析。`, `Splitting total variation into explained and unexplained parts.`],
    [`預測區間`, `Prediction interval`, `預測值 ± 臨界值 × 預測的標準誤。`, `Forecast ± critical value × the forecast's standard error.`],
    [`對數線性模型`, `Log-lin model`, `ln Y 對 X 的迴歸，斜率是相對變動。`, `A regression of ln Y on X; the slope is a relative change.`],
    [`雙對數模型`, `Log-log model`, `ln Y 對 ln X 的迴歸，斜率是彈性。`, `A regression of ln Y on ln X; the slope is an elasticity.`],
    [`詹森阿爾法`, `Jensen's alpha`, `超額回報迴歸的截距，經風險調整後的超額表現。`, `The intercept of the excess-return regression: risk-adjusted excess performance.`]
  ]
});
