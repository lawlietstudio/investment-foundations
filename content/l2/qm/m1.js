/* CFA Level II · Quantitative Methods · LM1 — Basics of Multiple Regression and Underlying Assumptions (original content) */
IF.addModule({
  id: 'l2qm1',
  intro: [
    `簡單迴歸只用一個變數解釋結果；現實中，股票回報、信貸息差等往往同時受多個因素影響。本單元說明多元迴歸可以解決甚麼投資問題、怎樣寫出和解讀模型，以及模型依賴哪些假設、怎樣用殘差圖檢查。`,
    `Simple regression explains an outcome with one variable; in practice stock returns, credit spreads and the like depend on several at once. This module covers the investment problems multiple regression can address, how to write and read a model, the assumptions it rests on, and how residual plots help you check them.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`多元迴歸的用途和流程`, `Uses of multiple regression and the process`],
      blocks: [
        ['p', `多元線性迴歸以兩個或以上的自變數（independent variables）解釋一個因變數（dependent variable）的變化。在投資上，它主要有三種用途：`, `Multiple linear regression explains variation in one dependent variable with two or more independent variables. In investing it has three main uses:`],
        ['ul', [`<b>找出關係</b>：例如公司的估值倍數與增長、利潤率和槓桿的關係。`, `<b>檢驗理論</b>：例如在控制市場風險後，價值因子是否仍能解釋回報。`, `<b>作出預測</b>：例如以財務比率和經濟數據預測信貸息差。`],
               [`<b>Finding relationships</b>: for example, how valuation multiples relate to growth, margins and leverage.`, `<b>Testing theories</b>: for example, whether a value factor still explains returns after controlling for market risk.`, `<b>Forecasting</b>: for example, predicting credit spreads from financial ratios and economic data.`]],
        ['p', `因變數必須是連續的。如果因變數只有「是／否」兩種結果（例如會否違約），就要用邏輯迴歸，見 LM4。典型的流程如下：`, `The dependent variable must be continuous. If it has only two outcomes, such as default or no default, use logistic regression instead (LM4). A typical process is:`],
        ['ol', [`定義問題，選擇因變數和有經濟理據的自變數。`, `收集數據，估計模型。`, `檢查假設（殘差圖和統計檢驗）；有問題就修正模型。`, `評估配適和係數的顯著性，不理想就重新設定模型。`, `以樣本外數據驗證，然後才用於分析或預測。`],
               [`Define the question; choose the dependent variable and independent variables with an economic rationale.`, `Gather data and estimate the model.`, `Check the assumptions with residual plots and tests; fix the model if they fail.`, `Judge the fit and the significance of the coefficients; respecify if it is poor.`, `Validate on out-of-sample data before using the model for analysis or prediction.`]],
        ['w', 'sort', { title: [`應該用哪一種模型？`, `Which model fits the question?`], cats: [[`多元線性迴歸`, `Multiple linear regression`], [`邏輯迴歸`, `Logistic regression`]], items: [
          [[`以規模、市帳率和動量解釋股票月回報`, `Explaining monthly stock returns with size, price-to-book and momentum`], 0, [`因變數是連續的回報。`, `The dependent variable is a continuous return.`]],
          [[`以財務比率估計公司一年內違約的概率`, `Estimating the chance that a company defaults within a year`], 1, [`因變數只有違約或不違約。`, `The outcome is either default or no default.`]],
          [[`以評級、年期和波幅解釋債券息差`, `Explaining bond spreads with rating, maturity and volatility`], 0, [`息差是連續變數。`, `A spread is continuous.`]],
          [[`估計收購要約會否成功`, `Estimating whether a takeover bid will succeed`], 1, [`結果只有成功或失敗。`, `The outcome is success or failure.`]]] }],
        ['key', `多元迴歸以多個自變數解釋一個連續的因變數，用於找關係、驗理論和作預測。先有經濟理據，再估計、檢查假設、評估配適，最後以樣本外數據驗證。`, `Multiple regression explains one continuous dependent variable with several independent ones, to find relationships, test theories and forecast. Start from an economic rationale, then estimate, check assumptions, judge the fit and validate out of sample.`]
      ]
    },
    {
      id: 'l2',
      title: [`寫出模型和解讀係數`, `Writing the model and reading its coefficients`],
      blocks: [
        ['f', `Y<sub>i</sub> = b<sub>0</sub> + b<sub>1</sub>X<sub>1i</sub> + b<sub>2</sub>X<sub>2i</sub> + … + b<sub>k</sub>X<sub>ki</sub> + ε<sub>i</sub>`, `k 個自變數的模型；最小平方法選擇令殘差平方和最小的係數`, `The model with k independent variables; least squares picks the coefficients that minimise the sum of squared residuals`],
        ['ul', [`<b>截距 b<sub>0</sub></b>：所有自變數都是零時，Y 的預期值。如果自變數不可能是零，截距未必有經濟意義。`, `<b>偏斜率係數 b<sub>j</sub></b>：<b>其他自變數不變</b>時，X<sub>j</sub> 增加一個單位，Y 預期改變多少。`],
               [`<b>Intercept b<sub>0</sub></b>: the expected Y when every independent variable is zero. If they can't be zero, it may have no economic meaning.`, `<b>Partial slope coefficient b<sub>j</sub></b>: the expected change in Y for a one-unit rise in X<sub>j</sub>, <b>holding the other variables constant</b>.`]],
        ['ex', `例子：解釋基金的超額回報`, `Example: explaining a fund's excess return`, `分析員以 60 個月數據估計：基金超額回報（%）= 0.10 + 0.95 × 市場超額回報 + 0.40 × 價值因子 − 0.20 × 規模因子。0.95 的意思是：在價值和規模因子不變下，市場超額回報每高 1 個百分點，基金的超額回報預期高 0.95 個百分點。如果某月三個因子分別是 2%、1% 和 −1%，預測值 = 0.10 + 0.95 × 2 + 0.40 × 1 − 0.20 × (−1) = 2.60%。`, `Using 60 months of data an analyst estimates: fund excess return (%) = 0.10 + 0.95 × market excess return + 0.40 × value factor − 0.20 × size factor. The 0.95 means that, with value and size held constant, a market excess return one percentage point higher goes with a fund excess return 0.95 points higher. If the three factors are 2%, 1% and −1% in a month, the prediction is 0.10 + 0.95 × 2 + 0.40 × 1 − 0.20 × (−1) = 2.60%.`],
        ['warn', `不要把偏斜率當成簡單迴歸的斜率。加入相關的自變數後，同一個變數的係數可以改變大小，甚至改變正負號，因為它現在只反映其他變數不變時的影響。`, `Don't read a partial slope as a simple regression slope. Once correlated variables are added, the same variable's coefficient can change size or even sign, because it now shows only the effect with the others held constant.`],
        ['key', `偏斜率是「其他自變數不變」時的影響；截距是所有自變數為零時的預期值。預測時要代入所有自變數，包括不顯著的。`, `A partial slope is the effect with the other variables held constant; the intercept is the expected value when all are zero. A prediction uses every variable in the model, including insignificant ones.`]
      ]
    },
    {
      id: 'l3',
      title: [`五項假設和殘差圖`, `The five assumptions and residual plots`],
      blocks: [
        ['tbl', { head: [[`假設`, `Assumption`], [`意思`, `Meaning`], [`違反時的名稱或後果`, `If it fails`]], rows: [
          [[`線性`, `Linearity`], [`因變數與各自變數的關係是線性的`, `The dependent variable is linearly related to each independent variable`], [`模型形式錯誤`, `Wrong functional form`]],
          [[`同方差`, `Homoskedasticity`], [`殘差的方差對所有觀察值相同`, `The variance of the residuals is the same for all observations`], [`異方差`, `Heteroskedasticity`]],
          [[`誤差獨立`, `Independence of errors`], [`觀察值互相獨立，殘差之間沒有相關`, `Observations are independent and residuals are uncorrelated`], [`序列相關`, `Serial correlation`]],
          [[`常態`, `Normality`], [`殘差呈常態分佈`, `The residuals are normally distributed`], [`小樣本的檢驗不可靠`, `Tests are unreliable in small samples`]],
          [[`自變數獨立`, `Independence of independent variables`], [`自變數不是隨機的，而且彼此沒有完全的線性關係`, `The independent variables are not random and have no exact linear relationship`], [`多重共線性`, `Multicollinearity`]]] }],
        ['h3', `怎樣看圖`, `Reading the plots`],
        ['ul', [`<b>散點圖矩陣</b>：看因變數與每個自變數是否大致線性，以及自變數之間是否高度相關。`, `<b>殘差對預測值</b>：理想情況是一片沒有規律的散點。散開程度愈來愈大，像漏斗，代表異方差；彎曲的形狀代表關係並非線性。`, `<b>殘差對自變數</b>：有規律代表遺漏了非線性或其他變數。`, `<b>常態 Q-Q 圖</b>：點沿對角線排列代表接近常態；兩端偏離對角線代表厚尾。`],
               [`<b>Scatterplot matrix</b>: check that the dependent variable is roughly linear in each independent variable, and whether the independent variables are highly correlated.`, `<b>Residuals against predicted values</b>: ideally a cloud with no pattern. A funnel that widens suggests heteroskedasticity; a curve suggests the relationship isn't linear.`, `<b>Residuals against an independent variable</b>: a pattern suggests a missing non-linear term or variable.`, `<b>Normal Q-Q plot</b>: points along the diagonal mean close to normal; ends that bend away mean fat tails.`]],
        ['ex', `例子：讀出問題`, `Example: spotting a problem`, `一個以公司規模解釋交易成本的模型，殘差圖顯示小型公司的殘差散佈在 ±40 個基點，大型公司只有 ±5 個基點。散佈程度隨規模改變，違反同方差假設。係數估計仍然無偏，但標準誤不可靠，所以 t 檢驗也不可靠；LM3 說明怎樣修正。`, `In a model of trading costs on company size, the residuals spread ±40 bps for small companies but only ±5 bps for large ones. The spread changes with size, breaking homoskedasticity. The coefficient estimates are still unbiased, but the standard errors, and so the t-tests, are not reliable. LM3 shows the fixes.`],
        ['key', `五項假設：線性、同方差、誤差獨立、常態、自變數之間沒有完全線性關係。殘差圖應該沒有規律：漏斗形是異方差，曲線是非線性，Q-Q 圖兩端偏離是厚尾。`, `Five assumptions: linearity, homoskedasticity, independent errors, normality, and no exact linear relationship among independent variables. Residual plots should show no pattern: a funnel means heteroskedasticity, a curve non-linearity, and bent Q-Q ends fat tails.`]
      ]
    }
  ],
  quiz: [
    [`以下哪個問題最適合用多元線性迴歸？`, `Which question suits multiple linear regression best?`, [[`公司會否在一年內違約`, `Whether a company defaults in a year`], [`股息率怎樣隨增長和槓桿改變`, `How yield varies with growth and leverage`], [`把股票分成五個沒有標籤的組別`, `Sorting stocks into five unlabelled groups`]], 1, `因變數是連續的；違約是二元結果，分組是非監督學習。`, `The dependent variable is continuous; default is binary, and unlabelled grouping is unsupervised learning.`],
    [`估計模型：息差（基點）= 50 + 30 × 槓桿 − 4 × 利息覆蓋率。槓桿 3 倍、覆蓋率 5 倍時，預測息差是多少？`, `A model is: spread (bps) = 50 + 30 × leverage − 4 × interest coverage. What spread does it predict at leverage 3 and coverage 5?`, [[`120`, `120`], [`140`, `140`], [`160`, `160`]], 0, `50 + 30 × 3 − 4 × 5 = 120。`, `50 + 30 × 3 − 4 × 5 = 120.`],
    [`在上題的模型，係數 30 應該怎樣解讀？`, `In the model above, how should the coefficient of 30 be read?`, [[`槓桿解釋了 30% 的息差變化`, `Leverage explains 30% of spread variation`], [`槓桿每增加 1，息差必定增加 30 個基點`, `One more turn of leverage always adds 30 bps`], [`覆蓋率不變時，槓桿加 1，息差預期增加 30 個基點`, `With coverage fixed, one more turn adds an expected 30 bps`]], 2, `偏斜率是其他自變數不變時的預期影響。`, `A partial slope is the expected effect holding the other variables constant.`],
    [`殘差對預測值的圖呈漏斗形，最可能代表甚麼？`, `Residuals plotted against predicted values form a funnel. What does this most likely show?`, [[`多重共線性`, `Multicollinearity`], [`異方差`, `Heteroskedasticity`], [`序列相關`, `Serial correlation`]], 1, `殘差的散佈程度隨預測值改變。`, `The spread of the residuals changes with the predicted value.`],
    [`常態 Q-Q 圖上，中間的點貼近對角線，兩端明顯偏離。最可能的解讀是？`, `On a normal Q-Q plot the middle points hug the diagonal but both ends bend away. What is the likeliest reading?`, [[`殘差有厚尾`, `The residuals have fat tails`], [`殘差完全符合常態`, `The residuals are exactly normal`], [`自變數高度相關`, `The variables are highly correlated`]], 0, `極端值比常態分佈多。`, `There are more extreme values than a normal distribution would give.`],
    [`加入第二個自變數後，第一個變數的係數由正變負。最可能的原因是？`, `After a second variable is added, the first one's coefficient turns from positive to negative. What is the likeliest reason?`, [[`最小平方法計算錯誤`, `Least squares was computed wrongly`], [`樣本數目太多`, `The sample is too large`], [`兩個自變數互相相關`, `The two variables are correlated`]], 2, `係數現在只反映第二個變數不變時的影響。`, `The coefficient now shows only the effect with the second variable held constant.`],
    [`以下哪一項不是多元線性迴歸的假設？`, `Which of these is NOT an assumption of multiple linear regression?`, [[`因變數呈常態分佈`, `The dependent variable is normal`], [`殘差的方差固定`, `The residual variance is constant`], [`殘差之間沒有相關`, `The residuals are uncorrelated`]], 0, `常態假設是對殘差，並非對因變數本身。`, `Normality is assumed of the residuals, not of the dependent variable itself.`],
    [`預測時，應怎樣處理模型內不顯著的自變數？`, `How should an insignificant variable in the model be treated when predicting?`, [[`把它的係數當作零`, `Treat its coefficient as zero`], [`照樣代入計算`, `Include it as estimated`], [`以截距取代`, `Replace it with the intercept`]], 1, `其他係數是在包括該變數的情況下估計的。`, `The other coefficients were estimated with that variable in the model.`]
  ],
  terms: [
    [`多元線性迴歸`, `Multiple linear regression`, `以兩個或以上自變數解釋一個連續因變數的線性模型。`, `A linear model explaining one continuous dependent variable with two or more independent variables.`],
    [`偏斜率係數`, `Partial slope coefficient`, `其他自變數不變時，某自變數增加一個單位對因變數的預期影響。`, `The expected effect on the dependent variable of a one-unit rise in one variable, holding the others constant.`],
    [`同方差`, `Homoskedasticity`, `殘差的方差對所有觀察值都相同。`, `Residuals having the same variance for all observations.`],
    [`殘差`, `Residual`, `實際值與模型預測值之差。`, `The actual value less the model's predicted value.`],
    [`常態 Q-Q 圖`, `Normal Q-Q plot`, `把殘差的分位數與常態分佈的分位數比較的圖。`, `A plot comparing the quantiles of the residuals with those of a normal distribution.`],
    [`散點圖矩陣`, `Scatterplot matrix`, `一次過顯示各變數兩兩關係的散點圖。`, `A grid of scatterplots showing every pair of variables.`]
  ]
});
