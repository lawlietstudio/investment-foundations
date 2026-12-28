/* CFA Level II · Quantitative Methods · LM5 — Time-Series Analysis (original content) */
IF.addModule({
  id: 'l2qm5',
  intro: [
    `時間序列以變數自己的過去解釋現在。本單元由趨勢模型開始，再到自迴歸（AR）模型，並處理三個關鍵問題：序列是否平穩、有沒有單位根，以及誤差的波幅會否隨時間改變。`,
    `Time-series models explain a variable with its own past. This module starts with trend models, moves to autoregressive (AR) models, and tackles three key questions: is the series stationary, does it have a unit root, and does the volatility of its errors change over time?`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`線性和對數線性趨勢`, `Linear and log-linear trends`],
      blocks: [
        ['f', [`線性：y<sub>t</sub> = b<sub>0</sub> + b<sub>1</sub>t + ε<sub>t</sub>；對數線性：ln(y<sub>t</sub>) = b<sub>0</sub> + b<sub>1</sub>t + ε<sub>t</sub>`, `Linear: y<sub>t</sub> = b<sub>0</sub> + b<sub>1</sub>t + ε<sub>t</sub>; log-linear: ln(y<sub>t</sub>) = b<sub>0</sub> + b<sub>1</sub>t + ε<sub>t</sub>`], `t 是時期編號 1、2、3…`, `t is the period number 1, 2, 3 …`],
        ['p', `每期增加固定<b>金額</b>的序列，適合線性趨勢；每期以固定<b>百分比</b>增長的序列（例如公司收入），適合對數線性趨勢。以線性模型套用指數增長的數據，殘差會長時間同號，出現明顯的序列相關。`, `A series that grows by a constant <b>amount</b> suits a linear trend; one that grows at a constant <b>rate</b>, like many companies' revenue, suits a log-linear trend. Fit a line to exponential growth and the residuals stay on one side for long stretches, showing clear serial correlation.`],
        ['ex', `例子：對數線性預測`, `Example: a log-linear forecast`, `季度收入（百萬元）：ln(y<sub>t</sub>) = 4.00 + 0.05t。第 12 季的趨勢值 = e<sup>4.60</sup> = 99.5；第 13 季 = e<sup>4.65</sup> = 104.6。每季增長率 = e<sup>0.05</sup> − 1 = 5.13%。`, `Quarterly revenue ($ million): ln(y<sub>t</sub>) = 4.00 + 0.05t. The trend value is e<sup>4.60</sup> = 99.5 in quarter 12 and e<sup>4.65</sup> = 104.6 in quarter 13. Growth per quarter is e<sup>0.05</sup> − 1 = 5.13%.`],
        ['p', `估計後要以 Durbin–Watson 檢驗檢查殘差的序列相關。如果有明顯的序列相關，代表趨勢模型不足以描述數據，應改用自迴歸模型。`, `After estimating, check the residuals for serial correlation with the Durbin–Watson test. Significant serial correlation means a trend model isn't enough, and an autoregressive model should be tried.`],
        ['key', `固定金額增長用線性趨勢，固定比率增長用對數線性趨勢，後者每期增長率是 e<sup>b<sub>1</sub></sup> − 1。殘差有序列相關，就不應只用趨勢模型。`, `Use a linear trend for constant-amount growth and a log-linear trend for constant-rate growth, where the rate per period is e<sup>b<sub>1</sub></sup> − 1. Serially correlated residuals mean a trend model isn't enough.`]
      ]
    },
    {
      id: 'l2',
      title: [`自迴歸模型和均值回歸`, `Autoregressive models and mean reversion`],
      blocks: [
        ['p', `AR(p) 模型以過去 p 期的數值解釋今期的數值。要令統計推論有效，序列必須<b>協方差平穩</b>：平均值、方差，以及與自己各期滯後值的協方差，都固定而有限，不隨時間改變。`, `An AR(p) model explains this period's value with the past p values. For valid inference the series must be <b>covariance stationary</b>: its mean, its variance and its covariances with its own lags are all constant and finite over time.`],
        ['f', [`AR(1)：x<sub>t</sub> = b<sub>0</sub> + b<sub>1</sub>x<sub>t−1</sub> + ε<sub>t</sub>；均值回歸水平 = b<sub>0</sub> ÷ (1 − b<sub>1</sub>)`, `AR(1): x<sub>t</sub> = b<sub>0</sub> + b<sub>1</sub>x<sub>t−1</sub> + ε<sub>t</sub>; mean-reverting level = b<sub>0</sub> ÷ (1 − b<sub>1</sub>)`], `|b<sub>1</sub>| 小於 1 時，序列才有有限的均值回歸水平`, `A finite mean-reverting level exists only if |b<sub>1</sub>| is below 1`],
        ['ex', `例子：逐步預測`, `Example: chaining forecasts`, `通脹模型：x<sub>t</sub> = 1.2 + 0.7x<sub>t−1</sub>，現時通脹 6%。下一期預測 = 1.2 + 0.7 × 6 = 5.4%；兩期後預測 = 1.2 + 0.7 × 5.4 = 4.98%。均值回歸水平 = 1.2 ÷ 0.3 = 4.0%。現值高於這個水平，所以預測逐步下降。`, `An inflation model: x<sub>t</sub> = 1.2 + 0.7x<sub>t−1</sub>, with inflation now 6%. The one-period forecast is 1.2 + 0.7 × 6 = 5.4%; the two-period forecast is 1.2 + 0.7 × 5.4 = 4.98%. The mean-reverting level is 1.2 ÷ 0.3 = 4.0%. Today's value is above it, so forecasts drift down.`],
        ['w', 'ar1', {}],
        ['h3', `模型是否足夠？`, `Is the model adequate?`],
        ['p', `AR 模型不能用 Durbin–Watson 檢驗。做法是檢驗殘差的<b>自相關係數</b>：t = 自相關係數 ÷ (1 ÷ √T)。如果某一階顯著，就把對應的滯後項加入模型，再重新檢查。季度數據的第四階、月度數據的第十二階自相關顯著，代表有<b>季節性</b>，應加入季節滯後項。`, `Durbin–Watson isn't valid for AR models. Instead test the residual <b>autocorrelations</b>: t = autocorrelation ÷ (1 ÷ √T). If one is significant, add that lag and check again. A significant fourth autocorrelation in quarterly data, or twelfth in monthly data, signals <b>seasonality</b>: add a seasonal lag.`],
        ['ex', `例子：檢查季節性`, `Example: checking for seasonality`, `100 個季度觀察值，標準誤 = 1 ÷ √100 = 0.10。第一階殘差自相關 0.05（t = 0.5），第四階 0.32（t = 3.2）。第四階顯著，所以把 x<sub>t−4</sub> 加入模型。`, `With 100 quarterly observations the standard error is 1 ÷ √100 = 0.10. The first residual autocorrelation is 0.05 (t = 0.5) and the fourth 0.32 (t = 3.2). The fourth is significant, so add x<sub>t−4</sub> to the model.`],
        ['p', `比較模型的預測能力，看<b>樣本外</b>的均方根誤差（RMSE），愈低愈好；樣本內誤差最低的模型，樣本外未必最好。係數亦可能不穩定：不同時期估計出來的結果可以很不同，所以要在「包含足夠數據」和「避開結構轉變」之間取捨。`, `Compare forecasting ability by the <b>out-of-sample</b> root mean squared error (RMSE), lower being better; the model that fits best in sample may not forecast best. Coefficients can also be unstable across periods, so choosing a sample means trading more data against avoiding structural change.`],
        ['key', `AR 模型要求協方差平穩。逐期代入作多期預測，並逐步走向 b<sub>0</sub> ÷ (1 − b<sub>1</sub>)。殘差自相關的 t 檢驗用來判斷是否要加滯後項；以樣本外 RMSE 比較模型。`, `AR models need covariance stationarity. Chain one-step forecasts, which drift towards b<sub>0</sub> ÷ (1 − b<sub>1</sub>). Use t-tests on residual autocorrelations to decide whether to add lags, and out-of-sample RMSE to compare models.`]
      ]
    },
    {
      id: 'l3',
      title: [`隨機漫步、單位根和 ARCH`, `Random walks, unit roots and ARCH`],
      blocks: [
        ['p', `<b>隨機漫步</b>是 x<sub>t</sub> = x<sub>t−1</sub> + ε<sub>t</sub>，即 b<sub>1</sub> = 1，稱為有<b>單位根</b>。它沒有有限的均值回歸水平，方差隨時間不斷增加，並非協方差平穩，不能直接用 AR 模型估計。匯率和股價水平常有這種特性。最佳預測就是現值；有漂移項時，則是現值加 b<sub>0</sub>。`, `A <b>random walk</b> is x<sub>t</sub> = x<sub>t−1</sub> + ε<sub>t</sub>, so b<sub>1</sub> = 1: it has a <b>unit root</b>. It has no finite mean-reverting level and its variance grows without limit, so it isn't covariance stationary and can't be modelled directly with an AR model. Exchange rates and share price levels often behave this way. The best forecast is today's value, plus b<sub>0</sub> if there is a drift.`],
        ['p', `解決方法是<b>一階差分</b>：y<sub>t</sub> = x<sub>t</sub> − x<sub>t−1</sub>。差分後的序列通常平穩，可以再用 AR 模型。`, `The fix is <b>first differencing</b>: y<sub>t</sub> = x<sub>t</sub> − x<sub>t−1</sub>. The differenced series is usually stationary and can then be modelled.`],
        ['f', `x<sub>t</sub> − x<sub>t−1</sub> = b<sub>0</sub> + g × x<sub>t−1</sub> + ε<sub>t</sub> ；g = b<sub>1</sub> − 1`, `Dickey–Fuller 檢驗：原假設是 g = 0（有單位根）；要用修訂後的臨界值`, `Dickey–Fuller test: the null is g = 0 (a unit root); use the revised critical values`],
        ['warn', `Dickey–Fuller 檢驗的原假設是「有單位根」。拒絕原假設，才代表序列平穩；不能拒絕，就要先作差分。`, `The null hypothesis of the Dickey–Fuller test is that there IS a unit root. Rejecting it means the series is stationary; failing to reject means difference first.`],
        ['h3', `兩個時間序列一起用`, `Using two time series together`],
        ['tbl', { head: [[`單位根檢驗結果`, `Unit root results`], [`可以直接迴歸嗎？`, `Safe to regress?`]], rows: [
          [[`兩個序列都沒有單位根`, `Neither series has one`], [`可以`, `Yes`]],
          [[`只有一個有單位根`, `Only one has one`], [`不可以，結果不可靠`, `No, results are unreliable`]],
          [[`兩個都有，而且協整`, `Both have one and are cointegrated`], [`可以，描述長期關係；短期未必準確`, `Yes, for the long-run relationship; short-run fit may be poor`]],
          [[`兩個都有，但沒有協整`, `Both have one, not cointegrated`], [`不可以，可能是假迴歸`, `No, it may be spurious`]]] }],
        ['p', `<b>協整</b>（cointegration）指兩個序列有共同的長期關係，不會無限偏離。以 Engle–Granger 方法檢驗：對兩者迴歸的殘差作 Dickey–Fuller 檢驗，拒絕單位根就代表協整。`, `<b>Cointegration</b> means two series share a long-run relationship and don't drift apart without limit. The Engle–Granger approach runs a Dickey–Fuller test on the residuals from regressing one on the other; rejecting a unit root means they are cointegrated.`],
        ['h3', `ARCH：會變的波幅`, `ARCH: changing volatility`],
        ['p', `如果今期誤差的方差取決於上期誤差的平方，就有<b>自迴歸條件異方差（ARCH）</b>。檢驗方法是以殘差平方對上期殘差平方作迴歸，斜率 a<sub>1</sub> 顯著不等於零就代表有 ARCH(1)。AR 模型的標準誤因此不正確，要用廣義最小平方法等方法；好處是可以預測下期方差。`, `If the variance of this period's error depends on last period's squared error, there is <b>autoregressive conditional heteroskedasticity (ARCH)</b>. Test it by regressing squared residuals on last period's squared residuals: a slope a<sub>1</sub> significantly different from zero means ARCH(1). The AR model's standard errors are then wrong, calling for methods such as generalised least squares, but next period's variance can be forecast.`],
        ['ex', `例子：預測方差`, `Example: forecasting variance`, `估計結果：ε²<sub>t</sub> = 0.5 + 0.4ε²<sub>t−1</sub>，斜率顯著。本期殘差是 2.0，下期方差的預測 = 0.5 + 0.4 × 4 = 2.1，標準差約 1.45。`, `The estimate is ε²<sub>t</sub> = 0.5 + 0.4ε²<sub>t−1</sub> with a significant slope. This period's residual is 2.0, so next period's forecast variance is 0.5 + 0.4 × 4 = 2.1, a standard deviation of about 1.45.`],
        ['key', `b<sub>1</sub> = 1 就是單位根，要先作一階差分。Dickey–Fuller 的原假設是有單位根。兩個序列都有單位根時，只有協整才可以直接迴歸。ARCH 代表誤差方差可以預測，但普通標準誤不可靠。`, `b<sub>1</sub> = 1 is a unit root: first-difference it. Dickey–Fuller's null is a unit root. If two series both have unit roots, regress them only if they are cointegrated. ARCH means error variance is predictable but ordinary standard errors are unreliable.`]
      ]
    }
  ],
  quiz: [
    [`公司收入多年來每年增長約 8%。哪個趨勢模型最合適？`, `A company's revenue has grown by about 8% a year for many years. Which trend model fits best?`, [[`對數線性趨勢`, `Log-linear trend`], [`線性趨勢`, `Linear trend`], [`隨機漫步`, `Random walk`]], 0, `固定增長率即指數增長。`, `A constant growth rate is exponential growth.`],
    [`AR(1) 模型：x<sub>t</sub> = 2.0 + 0.6x<sub>t−1</sub>。均值回歸水平是多少？`, `An AR(1) model is x<sub>t</sub> = 2.0 + 0.6x<sub>t−1</sub>. What is its mean-reverting level?`, [[`3.3`, `3.3`], [`1.25`, `1.25`], [`5.0`, `5.0`]], 2, `2.0 ÷ 0.4 = 5.0。`, `2.0 ÷ 0.4 = 5.0.`],
    [`承上題，現值是 10。兩期後的預測是多少？`, `Using that model with a current value of 10, what is the two-period-ahead forecast?`, [[`8.0`, `8.0`], [`6.8`, `6.8`], [`5.6`, `5.6`]], 1, `第一期 8.0；第二期 2.0 + 0.6 × 8.0 = 6.8。`, `8.0 after one period, then 2.0 + 0.6 × 8.0 = 6.8.`],
    [`AR(1) 模型有 64 個觀察值，某階殘差自相關是 0.30。t 統計量是多少？`, `An AR(1) model has 64 observations and a residual autocorrelation of 0.30. What is its t-statistic?`, [[`2.4`, `2.4`], [`0.3`, `0.3`], [`19.2`, `19.2`]], 0, `0.30 ÷ (1 ÷ √64) = 2.4。`, `0.30 ÷ (1 ÷ √64) = 2.4.`],
    [`Dickey–Fuller 檢驗不能拒絕原假設。應怎樣做？`, `A Dickey–Fuller test fails to reject its null hypothesis. What should be done?`, [[`直接使用 AR 模型`, `Use the AR model directly`], [`加入季節滯後項`, `Add a seasonal lag`], [`先作一階差分`, `Take first differences first`]], 2, `不能拒絕單位根，序列可能不平穩。`, `A unit root can't be rejected, so the series may not be stationary.`],
    [`兩個序列都有單位根，但沒有協整。以其中一個解釋另一個會怎樣？`, `Two series both have unit roots but aren't cointegrated. What happens if one is regressed on the other?`, [[`結果反映可靠的長期關係`, `It shows a reliable long-run link`], [`結果可能是虛假的`, `The results may be spurious`], [`只有截距受影響`, `Only the intercept is affected`]], 1, `t 統計量可能很高，但關係並不真實。`, `t-statistics may look high though no real relationship exists.`],
    [`比較兩個模型的預測能力，最好看甚麼？`, `What is the best way to compare two models' forecasting ability?`, [[`樣本內 R²`, `In-sample R²`], [`樣本外 RMSE`, `Out-of-sample RMSE`], [`係數的數目`, `The number of coefficients`]], 1, `樣本外誤差較能反映將來的表現。`, `Out-of-sample errors better reflect future performance.`],
    [`殘差平方對上期殘差平方的迴歸，斜率顯著為正。這代表甚麼？`, `Regressing squared residuals on last period's gives a significant positive slope. What does this show?`, [[`ARCH 效應`, `An ARCH effect`], [`單位根`, `A unit root`], [`季節性`, `Seasonality`]], 0, `今期誤差的方差取決於上期誤差的大小。`, `This period's error variance depends on the size of last period's error.`]
  ],
  terms: [
    [`協方差平穩`, `Covariance stationary`, `平均值、方差和自協方差都不隨時間改變。`, `Having a mean, variance and autocovariances that don't change over time.`],
    [`自迴歸模型`, `Autoregressive (AR) model`, `以變數自己的滯後值解釋現值的模型。`, `A model explaining a variable with its own lagged values.`],
    [`均值回歸水平`, `Mean-reverting level`, `序列傾向回到的水平，在 AR(1) 是 b<sub>0</sub> ÷ (1 − b<sub>1</sub>)。`, `The level a series tends towards; b<sub>0</sub> ÷ (1 − b<sub>1</sub>) in an AR(1).`],
    [`單位根`, `Unit root`, `滯後係數等於 1，序列不平穩。`, `A lag coefficient equal to 1, making the series non-stationary.`],
    [`一階差分`, `First differencing`, `以今期減上期的數值，令序列變得平穩。`, `Taking the change from one period to the next to make a series stationary.`],
    [`協整`, `Cointegration`, `兩個有單位根的序列有穩定的長期關係。`, `A stable long-run relationship between two series with unit roots.`],
    [`ARCH`, `Autoregressive conditional heteroskedasticity (ARCH)`, `誤差的方差取決於過去誤差的大小。`, `Error variance that depends on the size of past errors.`]
  ]
});
