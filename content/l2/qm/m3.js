/* CFA Level II · Quantitative Methods · LM3 — Model Misspecification (original content) */
IF.addModule({
  id: 'l2qm3',
  intro: [
    `模型的係數顯著，不代表模型正確。如果漏了變數、用錯形式，或者違反了誤差的假設，結論就可能誤導。本單元介紹常見的設定錯誤，以及異方差、序列相關和多重共線性三大問題的影響、檢測和修正。`,
    `Significant coefficients don't make a model right. Leave out a variable, use the wrong form or break the error assumptions, and its conclusions can mislead. This module covers common misspecifications and the effects, detection and cure of the three big problems: heteroskedasticity, serial correlation and multicollinearity.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`怎樣算是設定錯誤`, `What misspecification looks like`],
      blocks: [
        ['p', `好的模型有經濟理據、簡潔、在樣本外仍有效、函數形式合適，並符合迴歸假設。常見的形式錯誤有四種：`, `A good model has an economic rationale, is parsimonious, works out of sample, has a suitable functional form and meets the regression assumptions. Four errors of form are common:`],
        ['tbl', { head: [[`錯誤`, `Error`], [`例子`, `Example`], [`後果`, `Consequence`]], rows: [
          [[`遺漏重要變數`, `Omitted variable`], [`解釋債券息差時漏了評級`, `Leaving rating out of a bond spread model`], [`若與已有變數相關，係數會有偏差，亦可能令殘差有異方差或序列相關`, `Biased coefficients if it is correlated with included variables; possibly heteroskedastic or serially correlated residuals`]],
          [[`變數形式不當`, `Wrong form of a variable`], [`關係是對數的，卻用原始數值`, `Using raw values where the relation is logarithmic`], [`殘差可能有異方差`, `Residuals may be heteroskedastic`]],
          [[`尺度不當`, `Wrong scaling`], [`直接比較大小公司的現金流金額`, `Comparing raw cash flows of large and small companies`], [`異方差或多重共線性`, `Heteroskedasticity or multicollinearity`]],
          [[`不當合併數據`, `Wrong pooling`], [`把政策改變前後的數據混在一起`, `Mixing data from before and after a policy change`], [`異方差或序列相關`, `Heteroskedasticity or serial correlation`]]] }],
        ['ex', `例子：漏了變數`, `Example: an omitted variable`, `分析員只以派息比率解釋市盈率，得到係數 12。加入增長率後，派息比率的係數變成 5。因為高派息公司通常增長較慢，兩者相關，原先的 12 混入了增長率的影響。`, `An analyst explains P/E with payout alone and gets a coefficient of 12. Adding growth changes it to 5. High-payout companies tend to grow more slowly, so the two are correlated, and the original 12 had absorbed some of growth's effect.`],
        ['key', `遺漏與已有變數相關的變數，會令係數有偏差；遺漏不相關的變數，只影響截距和殘差。形式、尺度和合併的錯誤多會在殘差中露出痕跡。`, `Omitting a variable correlated with those included biases the coefficients; omitting an uncorrelated one affects only the intercept and residuals. Errors of form, scaling and pooling usually leave traces in the residuals.`]
      ]
    },
    {
      id: 'l2',
      title: [`異方差和序列相關`, `Heteroskedasticity and serial correlation`],
      blocks: [
        ['p', `<b>異方差</b>指殘差的方差並不固定。與自變數無關的，稱為無條件異方差，影響不大。與自變數相關的，稱為<b>條件異方差</b>，問題嚴重：係數仍然一致，但標準誤通常被低估，t 統計量偏高，令人誤以為顯著（第一類錯誤）；F 檢驗亦不可靠。`, `<b>Heteroskedasticity</b> means the residual variance isn't constant. Unconditional heteroskedasticity, unrelated to the independent variables, does little harm. <b>Conditional</b> heteroskedasticity, related to them, is serious: coefficients stay consistent, but standard errors are usually too small and t-statistics too large, so variables look significant when they aren't (Type I errors). The F-test is unreliable too.`],
        ['f', [`Breusch–Pagan 檢驗：BP = n × R²<sub>殘差</sub>，卡方分佈，自由度 k`, `Breusch–Pagan test: BP = n × R²<sub>residual</sub>, chi-square with k degrees of freedom`], `R²<sub>殘差</sub> 來自以殘差平方對自變數作的迴歸；單尾檢驗`, `R²<sub>residual</sub> comes from regressing the squared residuals on the independent variables; one-tailed`],
        ['ex', `例子：Breusch–Pagan 檢驗`, `Example: a Breusch–Pagan test`, `60 個觀察值、3 個自變數。以殘差平方作迴歸得 R² = 0.15，BP = 60 × 0.15 = 9.0。5% 卡方臨界值（自由度 3）是 7.815，所以拒絕「沒有條件異方差」。修正方法是使用穩健標準誤（White 標準誤），係數不變，但標準誤較可靠。`, `There are 60 observations and 3 variables. Regressing the squared residuals gives R² = 0.15, so BP = 60 × 0.15 = 9.0. The 5% chi-square critical value with 3 degrees of freedom is 7.815, so reject "no conditional heteroskedasticity". The cure is robust (White-corrected) standard errors: the coefficients stay the same, but their standard errors become reliable.`],
        ['p', `<b>序列相關</b>指殘差之間互相相關，在時間序列數據最常見。正序列相關（正誤差之後多是正誤差）會令標準誤偏低、t 和 F 統計量偏高，再次造成第一類錯誤。如果自變數包括因變數的滯後值，連係數也會不一致。`, `<b>Serial correlation</b> means residuals are correlated with one another, most often in time-series data. With positive serial correlation (positive errors tend to follow positive ones) standard errors are too small and t- and F-statistics too large, again causing Type I errors. If a lagged value of the dependent variable is among the independent variables, even the coefficients are inconsistent.`],
        ['p', `<b>Durbin–Watson</b> 檢驗只檢查一階序列相關；<b>Breusch–Godfrey</b> 檢驗可以檢查多階，做法是以殘差對原有自變數和 p 期滯後殘差作迴歸，再以 F 檢驗滯後殘差的係數是否同時為零。修正方法是序列相關一致的標準誤（例如 Newey–West），它同時處理條件異方差。`, `The <b>Durbin–Watson</b> test checks only first-order serial correlation. The <b>Breusch–Godfrey</b> test handles higher orders: regress the residuals on the original variables and p lagged residuals, then F-test whether the lagged residuals' coefficients are jointly zero. The cure is serial-correlation-consistent standard errors, such as Newey–West, which also correct for conditional heteroskedasticity.`],
        ['key', `條件異方差和正序列相關都會低估標準誤，令變數看來過分顯著。檢測：Breusch–Pagan（異方差）、Breusch–Godfrey（序列相關）。修正：穩健標準誤和 Newey–West 標準誤。`, `Conditional heteroskedasticity and positive serial correlation both understate standard errors and overstate significance. Detect with Breusch–Pagan and Breusch–Godfrey; correct with robust and Newey–West standard errors.`]
      ]
    },
    {
      id: 'l3',
      title: [`多重共線性`, `Multicollinearity`],
      blocks: [
        ['p', `<b>多重共線性</b>指兩個或以上自變數（或它們的線性組合）高度相關，但並非完全相關。係數估計仍然一致，但變得不精確：標準誤被<b>誇大</b>，t 統計量偏低，容易忽略真正有用的變數（第二類錯誤）。`, `<b>Multicollinearity</b> means two or more independent variables, or combinations of them, are highly but not perfectly correlated. Coefficients remain consistent but become imprecise: standard errors are <b>inflated</b> and t-statistics too low, so genuinely useful variables are missed (Type II errors).`],
        ['f', `VIF<sub>j</sub> = 1 ÷ (1 − R²<sub>j</sub>)`, `R²<sub>j</sub> 來自以第 j 個自變數對其他自變數作的迴歸`, `R²<sub>j</sub> comes from regressing variable j on the other independent variables`],
        ['ul', [`VIF = 1：與其他自變數沒有相關。`, `VIF 高於 5：需要進一步調查。`, `VIF 高於 10：嚴重的多重共線性，需要修正。`], [`VIF = 1: no correlation with the other variables.`, `VIF above 5: investigate further.`, `VIF above 10: serious multicollinearity that needs correcting.`]],
        ['ex', `例子：計算 VIF`, `Example: working out a VIF`, `模型同時包括國內生產總值增長和工業生產增長。以前者對其他自變數作迴歸，R² = 0.92，VIF = 1 ÷ 0.08 = 12.5，高於 10。分析員可以去掉其中一個變數、改用另一個代理變數，或者增加樣本。`, `A model includes both GDP growth and industrial production growth. Regressing the first on the other variables gives R² = 0.92, so VIF = 1 ÷ 0.08 = 12.5, above 10. The analyst can drop one variable, use a different proxy, or enlarge the sample.`],
        ['tbl', { head: [[`問題`, `Problem`], [`標準誤`, `Standard errors`], [`檢測`, `Detection`], [`修正`, `Correction`]], rows: [
          [[`條件異方差`, `Conditional heteroskedasticity`], [`偏低`, `Too small`], [`殘差圖、Breusch–Pagan`, `Residual plots, Breusch–Pagan`], [`穩健標準誤`, `Robust standard errors`]],
          [[`正序列相關`, `Positive serial correlation`], [`偏低`, `Too small`], 'Durbin–Watson, Breusch–Godfrey', [`序列相關一致的標準誤`, `Serial-correlation-consistent standard errors`]],
          [[`多重共線性`, `Multicollinearity`], [`偏高`, `Too large`], [`VIF；F 顯著但 t 不顯著`, `VIF; significant F with insignificant t's`], [`去掉變數、換代理、加大樣本`, `Drop a variable, change proxy, enlarge the sample`]]] }],
        ['warn', `兩兩相關係數低，不代表沒有多重共線性：一個變數可以是其他幾個變數的線性組合。應該看 VIF。`, `Low pairwise correlations don't rule out multicollinearity: one variable can be close to a combination of several others. Check the VIFs.`],
        ['key', `多重共線性誇大標準誤，與另外兩個問題相反。VIF 高於 5 要留意，高於 10 要修正。典型徵兆是 F 檢驗顯著，但個別 t 檢驗不顯著。`, `Multicollinearity inflates standard errors, the opposite of the other two problems. A VIF above 5 deserves a look and above 10 a fix. The classic sign is a significant F-test with insignificant t-tests.`]
      ]
    }
  ],
  quiz: [
    [`分析員漏了一個與現有自變數高度相關的重要變數。最主要的後果是？`, `An analyst omits an important variable that is highly correlated with one in the model. What is the main consequence?`, [[`只影響截距`, `Only the intercept is affected`], [`係數估計有偏差`, `The coefficients are biased`], [`R² 必定上升`, `R² must rise`]], 1, `現有變數的係數會混入被遺漏變數的影響。`, `The included variable's coefficient absorbs the omitted one's effect.`],
    [`n = 100，k = 4，殘差平方迴歸的 R² = 0.08。5% 卡方臨界值（自由度 4）是 9.488。結論是？`, `n = 100, k = 4 and the squared-residual regression has R² = 0.08. The 5% chi-square critical value with 4 df is 9.488. What do you conclude?`, [[`未見條件異方差`, `No significant conditional heteroskedasticity`], [`有條件異方差`, `Conditional heteroskedasticity is present`], [`有序列相關`, `Serial correlation is present`]], 0, `BP = 100 × 0.08 = 8.0，低於 9.488。`, `BP = 100 × 0.08 = 8.0, below 9.488.`],
    [`條件異方差通常對 t 檢驗有甚麼影響？`, `What does conditional heteroskedasticity usually do to t-tests?`, [[`t 統計量偏低，增加第二類錯誤`, `t-statistics too low, more Type II errors`], [`沒有影響`, `No effect at all`], [`t 統計量偏高，增加第一類錯誤`, `t-statistics too high, more Type I errors`]], 2, `標準誤通常被低估。`, `Standard errors are usually understated.`],
    [`哪個檢驗可以檢查四階序列相關？`, `Which test can check for fourth-order serial correlation?`, [[`Breusch–Pagan`, `Breusch–Pagan`], [`Breusch–Godfrey`, `Breusch–Godfrey`], [`Durbin–Watson`, `Durbin–Watson`]], 1, `Durbin–Watson 只檢查一階；Breusch–Pagan 檢查異方差。`, `Durbin–Watson covers first order only; Breusch–Pagan tests heteroskedasticity.`],
    [`以某自變數對其他自變數作迴歸，R² = 0.80。VIF 是多少？`, `Regressing one variable on the others gives R² = 0.80. What is its VIF?`, [[`1.25`, `1.25`], [`5.0`, `5.0`], [`8.0`, `8.0`]], 1, `1 ÷ (1 − 0.80) = 5.0。`, `1 ÷ (1 − 0.80) = 5.0.`],
    [`多重共線性對標準誤有甚麼影響？`, `What does multicollinearity do to standard errors?`, [[`令它們偏高`, `It inflates them`], [`令它們偏低`, `It deflates them`], [`令它們等於零`, `It makes them zero`]], 0, `係數變得不精確，t 統計量偏低。`, `Coefficients become imprecise and t-statistics fall.`],
    [`時間序列迴歸同時有條件異方差和序列相關。最合適的修正是？`, `A time-series regression has both conditional heteroskedasticity and serial correlation. What is the best correction?`, [[`刪去截距`, `Remove the intercept`], [`只用 White 標準誤`, `Use White standard errors only`], [`用 Newey–West 標準誤`, `Use Newey–West standard errors`]], 2, `Newey–West 標準誤同時處理兩個問題。`, `Newey–West standard errors handle both problems.`],
    [`分析員把貨幣政策大改前後十年的數據合併估計。這最可能是哪種設定錯誤？`, `An analyst pools ten years of data spanning a major change in monetary policy. Which misspecification is this most likely?`, [[`不當合併數據`, `Inappropriate pooling`], [`多重共線性`, `Multicollinearity`], [`尺度不當`, `Inappropriate scaling`]], 0, `兩段時期的關係可能不同，應分開估計。`, `The relationship may differ between the two periods, so estimate them separately.`]
  ],
  terms: [
    [`條件異方差`, `Conditional heteroskedasticity`, `殘差的方差與自變數相關。`, `Residual variance that is related to the independent variables.`],
    [`Breusch–Pagan 檢驗`, `Breusch–Pagan test`, `以殘差平方的迴歸檢驗條件異方差。`, `A test for conditional heteroskedasticity based on regressing the squared residuals.`],
    [`序列相關`, `Serial correlation`, `殘差在不同觀察值之間互相相關。`, `Correlation of residuals across observations.`],
    [`Breusch–Godfrey 檢驗`, `Breusch–Godfrey test`, `可檢查多階序列相關的檢驗。`, `A test for serial correlation up to a chosen order.`],
    [`方差膨脹因子`, `Variance inflation factor (VIF)`, `量度某自變數與其他自變數相關程度的指標，等於 1 ÷ (1 − R²<sub>j</sub>)。`, `A measure of how strongly one variable is related to the others, 1 ÷ (1 − R²<sub>j</sub>).`],
    [`穩健標準誤`, `Robust standard errors`, `為條件異方差作出修正的標準誤。`, `Standard errors corrected for conditional heteroskedasticity.`]
  ]
});
