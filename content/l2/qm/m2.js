/* CFA Level II · Quantitative Methods · LM2 — Evaluating Regression Model Fit and Interpreting Model Results (original content) */
IF.addModule({
  id: 'l2qm2',
  intro: [
    `估計出模型後，要問三個問題：它解釋了多少變化？係數是否真的有用？可以怎樣預測？本單元由 ANOVA 表開始，介紹 R²、經調整 R²、AIC 和 BIC，再說明聯合檢驗和預測。`,
    `Once a model is estimated, three questions follow: how much variation does it explain, are its coefficients genuinely useful, and what does it predict? This module starts from the ANOVA table, covers R², adjusted R², AIC and BIC, then joint tests and prediction.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`ANOVA 表和配適度`, `The ANOVA table and goodness of fit`],
      blocks: [
        ['p', `因變數的總變異（SST）可以分成兩部分：模型解釋到的（迴歸平方和，RSS）和解釋不到的（誤差平方和，SSE）。R² 就是解釋到的比例。`, `Total variation in the dependent variable (SST) splits into what the model explains (the regression sum of squares, RSS) and what it doesn't (the sum of squared errors, SSE). R² is the explained share.`],
        ['f', [`R² = RSS ÷ SST = 1 − SSE ÷ SST；經調整 R² = 1 − [(n − 1) ÷ (n − k − 1)] × (1 − R²)`, `R² = RSS ÷ SST = 1 − SSE ÷ SST; adjusted R² = 1 − [(n − 1) ÷ (n − k − 1)] × (1 − R²)`], `n 是觀察值數目，k 是自變數數目`, `n is the number of observations, k the number of independent variables`],
        ['tbl', { head: [[`來源`, `Source`], [`自由度`, `df`], [`平方和`, `Sum of squares`], [`均方`, `Mean square`]], rows: [[[`迴歸`, `Regression`], '3', '72', '24.00'], [[`誤差`, `Error`], '56', '48', '0.857'], [[`總計`, `Total`], '59', '120', '']] }],
        ['ex', `例子：由表計算配適度`, `Example: fit from the table`, `60 個觀察值、3 個自變數。R² = 72 ÷ 120 = 60%。經調整 R² = 1 − (59 ÷ 56) × 0.40 = 57.9%。估計標準誤 = √0.857 = 0.926。`, `With 60 observations and 3 independent variables, R² = 72 ÷ 120 = 60%. Adjusted R² = 1 − (59 ÷ 56) × 0.40 = 57.9%. The standard error of estimate is √0.857 = 0.926.`],
        ['p', `R² 有一個缺點：加入任何自變數，它都不會下降，所以會鼓勵過度配適。經調整 R² 會懲罰多餘的變數：新變數係數的 t 統計量絕對值大於 1，它才會上升。要留意，經調整 R² 不能解讀為「解釋了多少變化」，它可以是負數，高的數值亦不代表模型設定正確或預測準確。`, `R² has a flaw: it never falls when a variable is added, which encourages overfitting. Adjusted R² penalises extra variables and rises only if the new coefficient's t-statistic exceeds 1 in absolute value. Adjusted R² isn't "the share of variation explained", it can be negative, and a high value doesn't prove that a model is correctly specified or predicts well.`],
        ['h3', `AIC 和 BIC`, `AIC and BIC`],
        ['f', [`AIC = n × ln(SSE ÷ n) + 2(k + 1)；BIC = n × ln(SSE ÷ n) + ln(n) × (k + 1)`, `AIC = n × ln(SSE ÷ n) + 2(k + 1); BIC = n × ln(SSE ÷ n) + ln(n) × (k + 1)`], `比較同一組數據、同一個因變數的模型；數值愈低愈好`, `For comparing models with the same data and dependent variable; lower is better`],
        ['p', `兩者都懲罰變數數目。樣本有 8 個或以上觀察值時，ln(n) 大於 2，所以 BIC 的懲罰較重，傾向選擇較簡單的模型。目的是預測時多看 AIC，想找出最合適的模型時多看 BIC。`, `Both penalise the number of variables. With 8 or more observations ln(n) exceeds 2, so BIC penalises more and favours simpler models. Prefer AIC when the aim is prediction and BIC when the aim is the best-fitting description.`],
        ['w', 'mreg', {}],
        ['key', `R² 只升不跌；經調整 R²、AIC 和 BIC 都懲罰多餘的變數。經調整 R² 愈高愈好，AIC 和 BIC 愈低愈好，而 BIC 較偏好簡單的模型。`, `R² never falls as variables are added; adjusted R², AIC and BIC all penalise extras. Higher adjusted R² is better, lower AIC and BIC are better, and BIC leans to simpler models.`]
      ]
    },
    {
      id: 'l2',
      title: [`單一係數和聯合檢驗`, `Testing one coefficient and several together`],
      blocks: [
        ['p', `檢驗單一係數用 t 檢驗：t =（估計值 − 假設值）÷ 標準誤，自由度是 n − k − 1。例如係數 0.40、標準誤 0.16，檢驗它是否等於零，t = 2.5；56 個自由度的 5% 雙尾臨界值約為 2.00，所以拒絕「係數為零」。`, `Test one coefficient with a t-test: t = (estimate − hypothesised value) ÷ standard error, with n − k − 1 degrees of freedom. With a coefficient of 0.40 and a standard error of 0.16, testing against zero gives t = 2.5; the 5% two-tailed critical value for 56 degrees of freedom is about 2.00, so reject a coefficient of zero.`],
        ['p', `想知道一組變數合起來是否有用，就要比較兩個<b>嵌套</b>模型：無限制模型包括所有變數，受限制模型去掉其中 q 個。去掉後 SSE 增加很多，代表那些變數有用。`, `To ask whether a group of variables matters jointly, compare two <b>nested</b> models: the unrestricted one has every variable, the restricted one drops q of them. If SSE rises a lot, the dropped variables matter.`],
        ['f', [`F = [(SSE<sub>受限制</sub> − SSE<sub>無限制</sub>) ÷ q] ÷ [SSE<sub>無限制</sub> ÷ (n − k − 1)]`, `F = [(SSE<sub>restricted</sub> − SSE<sub>unrestricted</sub>) ÷ q] ÷ [SSE<sub>unrestricted</sub> ÷ (n − k − 1)]`], `自由度是 q 和 n − k − 1；k 是無限制模型的自變數數目；單尾檢驗`, `Degrees of freedom q and n − k − 1, where k counts the unrestricted model's variables; a one-tailed test`],
        ['ex', `例子：應否保留兩個因子？`, `Example: keep two factors?`, `完整模型有 3 個自變數，SSE = 48。去掉價值和規模因子後，SSE 升至 60。F = [(60 − 48) ÷ 2] ÷ (48 ÷ 56) = 7.0。5% 臨界值 F(2, 56) 約為 3.16，所以拒絕「兩個係數同時為零」：至少一個因子有用。`, `The full model has 3 variables and SSE = 48. Dropping value and size raises SSE to 60. F = [(60 − 48) ÷ 2] ÷ (48 ÷ 56) = 7.0. The 5% critical value F(2, 56) is about 3.16, so reject the hypothesis that both coefficients are zero: at least one factor matters.`],
        ['p', `特別情況是檢驗<b>所有</b>斜率是否同時為零，F = 迴歸均方 ÷ 誤差均方。在上一課的表，F = 24 ÷ 0.857 = 28.0，遠高於臨界值 2.77，模型整體上顯著。`, `The special case tests whether <b>all</b> slopes are zero: F = mean square regression ÷ mean square error. In the last lesson's table F = 24 ÷ 0.857 = 28.0, far above the critical value of 2.77, so the model as a whole is significant.`],
        ['warn', `F 檢驗顯著，不代表每個係數都顯著，只代表至少一個不是零。反過來，個別 t 檢驗全不顯著，F 檢驗也可以非常顯著，這是多重共線性的典型徵兆。`, `A significant F-test doesn't mean every coefficient is significant, only that at least one isn't zero. Conversely, no t-test may be significant while F is highly so, a classic sign of multicollinearity.`],
        ['key', `單一係數用 t 檢驗；一組係數用 F 檢驗比較受限制和無限制模型的 SSE；整個模型用 F = MSR ÷ MSE。`, `Use a t-test for one coefficient, an F-test on the restricted and unrestricted SSEs for a group, and F = MSR ÷ MSE for the whole model.`]
      ]
    },
    {
      id: 'l3',
      title: [`用模型作預測`, `Predicting with the model`],
      blocks: [
        ['p', `預測值 = 截距加上每個係數乘以該自變數的假設值。要包括所有變數，不論是否顯著，因為各係數是一起估計的。`, `The predicted value is the intercept plus each coefficient times the assumed value of its variable. Include every variable, significant or not, because the coefficients were estimated together.`],
        ['ex', `例子：預測市盈率`, `Example: predicting a P/E`, `模型：市盈率 = 6.0 + 0.8 × 增長率（%）+ 0.3 × ROE（%）− 1.5 × 負債權益比率。某公司增長 10%、ROE 15%、負債權益比率 1.0。預測市盈率 = 6.0 + 8.0 + 4.5 − 1.5 = 17.0 倍。市場現價是 14 倍，殘差為 −3：股票看來便宜，但亦可能是模型漏了某些風險。`, `The model is P/E = 6.0 + 0.8 × growth (%) + 0.3 × ROE (%) − 1.5 × debt-to-equity. A company has growth of 10%, ROE of 15% and debt-to-equity of 1.0. Predicted P/E = 6.0 + 8.0 + 4.5 − 1.5 = 17.0. It trades at 14, a residual of −3: it looks cheap, or the model is missing some risk.`],
        ['p', `預測的不確定性來自兩方面：模型本身的誤差（以估計標準誤量度），以及係數估計的抽樣誤差。如果自變數本身也要預測，便再多一重誤差。因此預測區間會比單看估計標準誤更闊；自變數離樣本平均值愈遠，區間愈闊。`, `Prediction uncertainty has two sources: the model's own error, measured by the standard error of estimate, and sampling error in the coefficients. If the independent variables must themselves be forecast, that adds more. So a prediction interval is wider than the standard error of estimate alone implies, and widens as the variables move away from their sample means.`],
        ['warn', `不要代入遠超樣本範圍的數值。以 5% 至 20% 增長率估計出來的關係，未必適用於增長 80% 的公司。`, `Don't plug in values far outside the sample. A relationship estimated on growth of 5% to 20% may not hold for a company growing at 80%.`],
        ['key', `預測時代入所有自變數的假設值。不確定性來自模型誤差、係數估計誤差和自變數的預測誤差；避免在樣本範圍以外推算。`, `Predict using assumed values for every variable. Uncertainty comes from model error, coefficient error and errors in forecasting the variables; avoid extrapolating beyond the sample.`]
      ]
    }
  ],
  quiz: [
    [`SST = 200，SSE = 50，n = 45，k = 4。R² 是多少？`, `SST = 200, SSE = 50, n = 45 and k = 4. What is R²?`, [[`25%`, `25%`], [`73%`, `73%`], [`75%`, `75%`]], 2, `1 − 50 ÷ 200 = 75%；73% 約是經調整 R²（72.5%）。`, `1 − 50 ÷ 200 = 75%; about 73% is the adjusted R² (72.5%).`],
    [`承上題，檢驗所有斜率同時為零的 F 統計量是多少？`, `Using the same figures, what is the F-statistic for all slopes being zero?`, [[`30.0`, `30.0`], [`33.8`, `33.8`], [`3.0`, `3.0`]], 0, `(150 ÷ 4) ÷ (50 ÷ 40) = 30.0。`, `(150 ÷ 4) ÷ (50 ÷ 40) = 30.0.`],
    [`加入一個自變數後，R² 由 60.0% 升至 60.2%，經調整 R² 由 57.9% 跌至 57.3%。最合適的結論是？`, `Adding a variable lifts R² from 60.0% to 60.2% but cuts adjusted R² from 57.9% to 57.3%. What is the best conclusion?`, [[`新變數有用，應該保留`, `The new variable is useful and should stay`], [`新變數的貢獻不足以抵銷懲罰`, `The variable adds too little to offset the penalty`], [`兩者方向相反，計算有錯`, `The two should agree, so there is an error`]], 1, `R² 不會因加入變數而下降，經調整 R² 才反映是否值得。`, `R² never falls when variables are added; adjusted R² shows whether it was worth it.`],
    [`甲模型 AIC 12.4、BIC 20.1；乙模型 AIC 13.0、BIC 17.5。目的是作預測，應選哪個？`, `Model A has AIC 12.4 and BIC 20.1; model B has AIC 13.0 and BIC 17.5. Which is preferred for prediction?`, [[`甲，因為 AIC 較低`, `A, because its AIC is lower`], [`乙，因為 BIC 較低`, `B, because its BIC is lower`], [`甲，因為 BIC 較高`, `A, because its BIC is higher`]], 0, `預測時多用 AIC，愈低愈好。`, `AIC is preferred for prediction, and lower is better.`],
    [`無限制模型：SSE 80，n = 106，k = 5。去掉 2 個變數後 SSE 是 88。F 統計量是多少？`, `The unrestricted model has SSE 80, n = 106 and k = 5. Dropping 2 variables gives SSE 88. What is F?`, [[`10.0`, `10.0`], [`4.55`, `4.55`], [`5.0`, `5.0`]], 2, `[(88 − 80) ÷ 2] ÷ (80 ÷ 100) = 5.0。`, `[(88 − 80) ÷ 2] ÷ (80 ÷ 100) = 5.0.`],
    [`F 檢驗非常顯著，但沒有一個 t 檢驗顯著。最可能是甚麼問題？`, `The F-test is highly significant but no t-test is. What is the likeliest problem?`, [[`多重共線性`, `Multicollinearity`], [`樣本太大`, `Too large a sample`], [`截距為零`, `A zero intercept`]], 0, `自變數合起來有解釋力，但分不開各自的貢獻。`, `Together the variables explain a lot, but their separate contributions can't be told apart.`],
    [`模型：回報 = 1.0 + 0.5X<sub>1</sub> − 2.0X<sub>2</sub>。X<sub>1</sub> = 6、X<sub>2</sub> = 0.5。預測值是多少？`, `The model is return = 1.0 + 0.5X<sub>1</sub> − 2.0X<sub>2</sub>. With X<sub>1</sub> = 6 and X<sub>2</sub> = 0.5, what is the prediction?`, [[`5.0`, `5.0`], [`3.0`, `3.0`], [`2.0`, `2.0`]], 1, `1.0 + 3.0 − 1.0 = 3.0。`, `1.0 + 3.0 − 1.0 = 3.0.`],
    [`關於經調整 R²，以下哪項正確？`, `Which statement about adjusted R² is correct?`, [[`它必定介乎 0 與 1 之間`, `It always lies between 0 and 1`], [`它可以是負數`, `It can be negative`], [`它必定高於 R²`, `It is always above R²`]], 1, `解釋力很低而變數多時，它可以低於零。`, `With little explanatory power and many variables, it can fall below zero.`]
  ],
  terms: [
    [`經調整 R²`, `Adjusted R²`, `按自變數數目調整的配適度，懲罰多餘的變數。`, `A goodness-of-fit measure adjusted for the number of variables, penalising extras.`],
    [`赤池信息準則`, `Akaike's information criterion (AIC)`, `比較模型的準則，愈低愈好，適合以預測為目的時使用。`, `A criterion for comparing models, lower being better, preferred for prediction.`],
    [`貝氏信息準則`, `Bayesian information criterion (BIC)`, `比 AIC 更重懲罰變數數目的模型準則。`, `A model criterion that penalises extra variables more heavily than AIC.`],
    [`嵌套模型`, `Nested models`, `一個模型的變數是另一個模型變數的子集。`, `Models where one's variables are a subset of the other's.`],
    [`聯合 F 檢驗`, `Joint F-test`, `檢驗一組係數是否同時等於零。`, `A test of whether a group of coefficients all equal zero.`],
    [`估計標準誤`, `Standard error of estimate`, `殘差的標準差，等於誤差均方的平方根。`, `The standard deviation of the residuals: the square root of the mean squared error.`]
  ]
});
