/* Mock exam item sets — CFA Level II · Quantitative Methods. Original cases written for this site; not CFA Institute material.
   IF.addCase(module, { title, v: [lesson blocks], qs: [4 questions, same shape as a module quiz] }) */
IF.addCase('l2qm1', {
  title: [`灣景資產管理：酒店房託的收益模型`, `Bayview Asset Management: a model of hotel REIT income`],
  v: [
    ['p', `分析員何穎以 48 間酒店房地產信託的數據，建立模型解釋每間房託的淨營運收益率（NOI 收益率，%）。自變數是平均入住率（%）、負債比率（%）和物業平均樓齡（年）。估計結果如下：`, `Wing Ho, an analyst, uses data on 48 hotel REITs to explain each trust's net operating income yield (NOI yield, %). The independent variables are average occupancy (%), the debt ratio (%) and average property age (years). The results are:`],
    ['tbl', { head: [[`變數`, `Variable`], [`係數`, `Coefficient`], [`標準誤`, `Standard error`]], rows: [[[`截距`, `Intercept`], '1.50', '0.90'], [[`入住率`, `Occupancy`], '0.06', '0.02'], [[`負債比率`, `Debt ratio`], '−0.03', '0.01'], [[`樓齡`, `Age`], '0.04', '0.05']] }],
    ['p', `何穎把殘差對預測值作圖，發現預測值低的房託，殘差大多在 ±0.3 之內；預測值高的房託，殘差散佈至 ±1.5。她亦製作了常態 Q-Q 圖，各點大致沿對角線排列。`, `Ho plots the residuals against the predicted values. For trusts with low predictions the residuals mostly lie within ±0.3; for those with high predictions they spread to ±1.5. On a normal Q-Q plot the points lie roughly along the diagonal.`],
    ['p', `同事建議她加做另一個模型，以相同變數解釋房託在未來一年「會否削減分派」。`, `A colleague suggests a second model using the same variables to explain whether a trust "will cut its distribution" in the next year.`]
  ],
  qs: [
    [`某房託的入住率是 75%、負債比率是 40%、樓齡是 10 年。預測 NOI 收益率最接近：`, `A trust has occupancy of 75%, a debt ratio of 40% and an age of 10 years. Its predicted NOI yield is closest to:`, [[`4.8%`, `4.8%`], [`5.2%`, `5.2%`], [`7.6%`, `7.6%`]], 1, `1.50 + 0.06 × 75 − 0.03 × 40 + 0.04 × 10 = 5.2%。樓齡雖然不顯著，仍要代入。`, `1.50 + 0.06 × 75 − 0.03 × 40 + 0.04 × 10 = 5.2%. Age is insignificant but must still be included.`],
    [`入住率係數 0.06 最合適的解讀是：`, `The occupancy coefficient of 0.06 is best read as:`, [[`入住率解釋了 6% 的收益率變化`, `Occupancy explains 6% of the variation in yield`], [`入住率每高 1 個百分點，收益率必定高 0.06 個百分點`, `One more point of occupancy always adds 0.06 points`], [`其他變數不變時，入住率高 1 個百分點，收益率預期高 0.06 個百分點`, `Others constant, one more point adds an expected 0.06`]], 2, `偏斜率是其他自變數不變時的預期影響。`, `A partial slope is the expected effect with the other variables held constant.`],
    [`殘差對預測值的圖最可能顯示違反了哪項假設？`, `Which assumption does the plot of residuals against predicted values suggest is broken?`, [[`同方差`, `Homoskedasticity`], [`殘差呈常態分佈`, `Normality of the residuals`], [`自變數之間沒有完全線性關係`, `No exact linear relation among variables`]], 0, `殘差的散佈隨預測值擴大，呈漏斗形；Q-Q 圖則支持常態。`, `The residual spread widens with the prediction, a funnel; the Q-Q plot supports normality.`],
    [`同事建議的第二個模型應該用：`, `The colleague's second model should use:`, [[`同一個多元線性迴歸`, `The same multiple linear regression`], [`邏輯迴歸`, `Logistic regression`], [`對數線性趨勢模型`, `A log-linear trend model`]], 1, `因變數只有「削減」或「不削減」。`, `The dependent variable has only two outcomes: cut or no cut.`]
  ]
});
IF.addCase('l2qm2', {
  title: [`北嶺研究：選擇股票回報模型`, `Northridge Research: choosing a return model`],
  v: [
    ['p', `Northridge Research 以 104 隻股票的橫截面數據，比較兩個解釋年度超額回報的模型。模型甲包括動量、價值和質素三個因子；模型乙在甲之上再加入規模和波幅。總變異（SST）是 500。`, `Northridge Research uses a cross-section of 104 stocks to compare two models of annual excess return. Model A has three factors: momentum, value and quality. Model B adds size and volatility. Total variation (SST) is 500.`],
    ['tbl', { head: [[``, ``], [`模型甲`, `Model A`], [`模型乙`, `Model B`]], rows: [[[`自變數數目`, `Independent variables`], '3', '5'], ['SSE', '300', '294'], ['AIC', '118.2', '120.1'], ['BIC', '128.8', '136.0']] }],
    ['p', `5% 顯著水平的臨界值：F(2, 98) = 3.09；F(3, 100) = 2.70。`, `Critical values at the 5% level: F(2, 98) = 3.09; F(3, 100) = 2.70.`]
  ],
  qs: [
    [`模型甲的經調整 R² 最接近：`, `Model A's adjusted R² is closest to:`, [[`38.2%`, `38.2%`], [`40.0%`, `40.0%`], [`41.2%`, `41.2%`]], 0, `R² = 1 − 300 ÷ 500 = 40%；經調整 = 1 − (103 ÷ 100) × 0.60 = 38.2%。`, `R² = 1 − 300 ÷ 500 = 40%; adjusted = 1 − (103 ÷ 100) × 0.60 = 38.2%.`],
    [`檢驗模型甲所有斜率同時為零，F 統計量最接近：`, `The F-statistic testing whether all of model A's slopes are zero is closest to:`, [[`0.7`, `0.7`], [`22.2`, `22.2`], [`66.7`, `66.7`]], 1, `(200 ÷ 3) ÷ (300 ÷ 100) = 22.2。`, `(200 ÷ 3) ÷ (300 ÷ 100) = 22.2.`],
    [`關於規模和波幅兩個因子的聯合檢驗，最合適的結論是：`, `The best conclusion from a joint test of size and volatility is that:`, [[`兩者的係數都顯著`, `Both coefficients are significant`], [`至少一個係數顯著不等於零`, `At least one is significantly non-zero`], [`不能拒絕兩個係數同時為零`, `Both being zero can't be rejected`]], 2, `F = [(300 − 294) ÷ 2] ÷ (294 ÷ 98) = 1.0，低於 3.09。`, `F = [(300 − 294) ÷ 2] ÷ (294 ÷ 98) = 1.0, below 3.09.`],
    [`按 AIC 和 BIC，應選哪個模型？`, `Which model do AIC and BIC favour?`, [[`兩者都支持模型甲`, `Both favour model A`], [`兩者都支持模型乙`, `Both favour model B`], [`AIC 支持乙，BIC 支持甲`, `AIC favours B and BIC favours A`]], 0, `兩個準則都是愈低愈好，甲的 AIC 和 BIC 都較低。`, `Lower is better on both, and A is lower on both.`]
  ]
});
IF.addCase('l2qm3', {
  title: [`楓葉退休基金：檢查宏觀模型`, `Maple Pension Fund: checking a macro model`],
  v: [
    ['p', `退休基金的分析員 Lucas Tremblay 以 80 個季度的數據，用四個宏觀變數解釋公司債券指數的季度超額回報。模型的 F 檢驗在 1% 水平顯著，但只有一個變數的 t 統計量超過 2。他作了以下檢查：`, `Lucas Tremblay, an analyst at a pension fund, uses 80 quarters of data to explain a corporate bond index's quarterly excess return with four macro variables. The F-test is significant at the 1% level, but only one variable has a t-statistic above 2. He runs these checks:`],
    ['ul', [`以殘差平方對四個自變數作迴歸，R² = 0.14。5% 卡方臨界值（自由度 4）是 9.49。`, `Breusch–Godfrey 檢驗兩階序列相關，F 統計量 6.8；5% 臨界值是 3.12。`, `以「信貸增長」對其他三個變數作迴歸，R² = 0.92。`], [`Regressing the squared residuals on the four variables gives R² = 0.14. The 5% chi-square critical value (4 df) is 9.49.`, `A Breusch–Godfrey test for two lags of serial correlation gives an F-statistic of 6.8; the 5% critical value is 3.12.`, `Regressing "credit growth" on the other three variables gives R² = 0.92.`]],
    ['p', `他的主管補充，樣本中段央行曾由控制貨幣供應改為以通脹為目標。`, `His manager adds that midway through the sample the central bank switched from money supply targets to inflation targeting.`]
  ],
  qs: [
    [`按 Breusch–Pagan 檢驗，Tremblay 應該作出甚麼結論？`, `What should Tremblay conclude from the Breusch–Pagan test?`, [[`沒有條件異方差的證據`, `No evidence of conditional heteroskedasticity`], [`有條件異方差`, `Conditional heteroskedasticity is present`], [`有無條件異方差`, `Unconditional heteroskedasticity is present`]], 1, `BP = 80 × 0.14 = 11.2，高於 9.49。`, `BP = 80 × 0.14 = 11.2, above 9.49.`],
    [`「信貸增長」的方差膨脹因子最接近：`, `The variance inflation factor for credit growth is closest to:`, [[`1.1`, `1.1`], [`9.2`, `9.2`], [`12.5`, `12.5`]], 2, `1 ÷ (1 − 0.92) = 12.5，高於 10，屬於嚴重。`, `1 ÷ (1 − 0.92) = 12.5, above 10 and so serious.`],
    [`要同時處理異方差和序列相關，最合適的做法是：`, `To deal with both heteroskedasticity and serial correlation, the best step is to:`, [[`使用 Newey–West 標準誤`, `Use Newey–West standard errors`], [`使用 White 標準誤`, `Use White standard errors`], [`刪去所有不顯著的變數`, `Drop every insignificant variable`]], 0, `White 標準誤只處理異方差。`, `White standard errors correct only for heteroskedasticity.`],
    [`主管的補充最可能指出哪種設定錯誤？`, `The manager's comment most likely points to which misspecification?`, [[`遺漏變數`, `An omitted variable`], [`不當合併數據`, `Inappropriate pooling of data`], [`變數尺度不當`, `Inappropriate scaling`]], 1, `政策制度改變前後的關係可能不同，不應合併估計。`, `The relationship may differ between the two policy regimes, so they shouldn't be pooled.`]
  ]
});
IF.addCase('l2qm4', {
  title: [`遠帆信貸：違約模型`, `Farsail Credit: a default model`],
  v: [
    ['p', `Farsail Credit 以 200 間中小企業的貸款數據建立邏輯迴歸，因變數是 1（一年內違約）或 0（沒有違約）：`, `Farsail Credit builds a logistic regression on 200 small business loans. The dependent variable is 1 (default within a year) or 0 (no default):`],
    ['f', [`對數勝算 = −3.0 + 0.5 × 槓桿比率 + 0.8 × 建築業 − 0.4 × 利息覆蓋率`, `Log odds = −3.0 + 0.5 × leverage + 0.8 × construction − 0.4 × interest coverage`], `「建築業」是虛擬變數，建築公司是 1，其他公司是 0`, `"Construction" is a dummy: 1 for construction companies, 0 for others`],
    ['p', `完整模型的對數似然值是 −71.2。去掉槓桿和利息覆蓋率後，對數似然值是 −78.0。5% 卡方臨界值：自由度 1 是 3.84，自由度 2 是 5.99。`, `The full model's log-likelihood is −71.2. Dropping leverage and interest coverage gives −78.0. The 5% chi-square critical values are 3.84 for 1 degree of freedom and 5.99 for 2.`],
    ['p', `團隊另外以線性迴歸解釋貸款利率，該模型有 4 個自變數和 200 個觀察值。其中一間公司的槓桿值（leverage measure）是 0.09。`, `The team also explains loan rates with a linear regression that has 4 independent variables and 200 observations. One company has a leverage measure of 0.09.`]
  ],
  qs: [
    [`一間建築公司的槓桿比率是 6 倍、利息覆蓋率是 2 倍。違約概率最接近：`, `A construction company has leverage of 6 and interest coverage of 2. Its probability of default is closest to:`, [[`31%`, `31%`], [`50%`, `50%`], [`60%`, `60%`]], 1, `對數勝算 = −3.0 + 3.0 + 0.8 − 0.8 = 0，P = 50%。`, `Log odds = −3.0 + 3.0 + 0.8 − 0.8 = 0, so P = 50%.`],
    [`在其他變數相同下，建築公司與非建築公司的違約勝算比較，最接近：`, `Other things equal, a construction company's odds of default compared with another company's are closest to:`, [[`高 80 個百分點`, `80 percentage points higher`], [`1.8 倍`, `1.8 times`], [`2.2 倍`, `2.2 times`]], 2, `勝算比 = e<sup>0.8</sup> = 2.23。`, `The odds ratio is e<sup>0.8</sup> = 2.23.`],
    [`槓桿和利息覆蓋率的似然比檢驗，結論是：`, `The likelihood ratio test on leverage and coverage shows that they are:`, [[`聯合顯著，LR = 13.6`, `Jointly significant, LR = 13.6`], [`聯合顯著，LR = 6.8`, `Jointly significant, LR = 6.8`], [`不聯合顯著，LR = 3.4`, `Not jointly significant, LR = 3.4`]], 0, `LR = −2 × (−78.0 + 71.2) = 13.6，高於自由度 2 的 5.99。`, `LR = −2 × (−78.0 + 71.2) = 13.6, above 5.99 for 2 degrees of freedom.`],
    [`在貸款利率模型，槓桿值是 0.09 的公司：`, `In the loan rate model, the company with a leverage measure of 0.09:`, [[`必定要刪除`, `Must be deleted`], [`超過警戒線，應進一步調查`, `Is above the cutoff and should be examined`], [`低於警戒線，毋須理會`, `Is below the cutoff and can be ignored`]], 1, `警戒線 = 3 × 5 ÷ 200 = 0.075；超出只代表可能有影響力。`, `The cutoff is 3 × 5 ÷ 200 = 0.075; exceeding it means only potentially influential.`]
  ]
});
IF.addCase('l2qm5', {
  title: [`高地商品：預測庫存和油價`, `Highland Commodities: forecasting stocks and oil prices`],
  v: [
    ['p', `Highland Commodities 的團隊以 100 個季度數據，為銅庫存的季度變化率（%）建立 AR(1) 模型：`, `A team at Highland Commodities fits an AR(1) model to 100 quarters of percentage changes in copper stocks:`],
    ['f', `x<sub>t</sub> = 0.90 + 0.40x<sub>t−1</sub> + ε<sub>t</sub>`, `本季變化率是 4.0%`, `This quarter's change is 4.0%`],
    ['tbl', { head: [[`殘差自相關`, `Residual autocorrelation`], [`數值`, `Value`]], rows: [[[`第一階`, `Lag 1`], '0.06'], [[`第二階`, `Lag 2`], '−0.09'], [[`第三階`, `Lag 3`], '0.04'], [[`第四階`, `Lag 4`], '0.31']] }],
    ['p', `團隊亦研究油價水平。Dickey–Fuller 檢驗不能拒絕油價有單位根；一隻能源股的股價亦有單位根。Engle–Granger 檢驗顯示，兩者迴歸的殘差沒有單位根。`, `The team also studies the oil price level. A Dickey–Fuller test can't reject a unit root in the oil price, and an energy stock's price also has one. An Engle–Granger test shows that the residuals from regressing one on the other have no unit root.`]
  ],
  qs: [
    [`兩個季度後銅庫存變化率的預測最接近：`, `The forecast change in copper stocks two quarters ahead is closest to:`, [[`1.9%`, `1.9%`], [`2.5%`, `2.5%`], [`3.4%`, `3.4%`]], 0, `第一季 0.90 + 0.40 × 4.0 = 2.5%；第二季 0.90 + 0.40 × 2.5 = 1.9%。`, `First 0.90 + 0.40 × 4.0 = 2.5%, then 0.90 + 0.40 × 2.5 = 1.9%.`],
    [`模型的均值回歸水平最接近：`, `The model's mean-reverting level is closest to:`, [[`0.6%`, `0.6%`], [`2.3%`, `2.3%`], [`1.5%`, `1.5%`]], 2, `0.90 ÷ (1 − 0.40) = 1.5%。`, `0.90 ÷ (1 − 0.40) = 1.5%.`],
    [`按殘差自相關，團隊最應該：`, `Given the residual autocorrelations, the team should:`, [[`保留現有模型不變`, `Keep the model as it is`], [`加入季節滯後項 x<sub>t−4</sub>`, `Add x<sub>t−4</sub> as a seasonal lag`], [`先對序列作一階差分`, `Take first differences`]], 1, `標準誤是 0.10，第四階 t = 3.1，顯著，反映季節性。`, `The standard error is 0.10, so lag 4 has t = 3.1: significant, a sign of seasonality.`],
    [`以油價解釋該能源股的股價，最合適的說法是：`, `Which statement about regressing the energy stock's price on the oil price is best?`, [[`兩者協整，可以用來分析長期關係`, `They are cointegrated, so the long-run link can be analysed`], [`兩者都有單位根，所以結果必定是假迴歸`, `Both have unit roots, so the result must be spurious`], [`只要先把油價作差分便可`, `Only the oil price needs to be differenced`]], 0, `殘差沒有單位根，代表兩者協整。`, `Residuals without a unit root mean the two are cointegrated.`]
  ]
});
IF.addCase('l2qm6', {
  title: [`海角量化：為選股系統選擇演算法`, `Cape Quant: picking algorithms for a stock system`],
  v: [
    ['p', `Cape Quant 正在設計選股系統，團隊有三項任務：`, `Cape Quant is designing a stock selection system. The team has three tasks:`],
    ['ul', [`<b>任務一</b>：由 150 個公司特徵之中，選出少數來預測下季回報，並希望不重要的特徵自動被剔除。`, `<b>任務二</b>：在不參考官方行業分類的情況下，按財務特徵把 3,000 隻股票分組，而且不想預先決定組數。`, `<b>任務三</b>：把股票分為「跑贏」和「跑輸」。基金經理要求能夠向客戶以圖表逐步解釋每個決定。`],
      [`<b>Task 1</b>: from 150 company features, pick a few to predict next quarter's return, with unimportant ones dropped automatically.`, `<b>Task 2</b>: group 3,000 stocks by their financial features, ignoring official sectors and without fixing the number of groups in advance.`, `<b>Task 3</b>: sort stocks into "outperform" and "underperform". The manager wants to show clients each decision step in a chart.`]],
    ['p', `任務三的初版模型，訓練樣本準確率是 96%，驗證樣本只有 58%。團隊成員 Farah 提出，可以先用主成分分析處理任務二的特徵；首四個主成分的方差比例是 48%、22%、12% 和 6%。`, `The first model for task 3 is 96% accurate on the training sample but 58% on the validation sample. Farah, a team member, suggests first running principal components analysis on the task 2 features; the first four components explain 48%, 22%, 12% and 6% of the variance.`]
  ],
  qs: [
    [`最適合任務一的演算法是：`, `The best algorithm for task 1 is:`, [[`K 近鄰`, `K-nearest neighbour`], [`K 均值聚類`, `K-means clustering`], [`LASSO 迴歸`, `LASSO regression`]], 2, `懲罰項會把不重要特徵的係數縮至零。`, `Its penalty shrinks the coefficients of unimportant features to zero.`],
    [`最適合任務二的方法是：`, `The best method for task 2 is:`, [[`層次聚類`, `Hierarchical clustering`], [`K 均值聚類`, `K-means clustering`], [`支持向量機`, `A support vector machine`]], 0, `沒有標籤，而且毋須預先決定組數；K 均值要先設定 k。`, `There are no labels and the number of groups needn't be fixed; k-means needs k first.`],
    [`任務三初版模型的主要問題，以及合適的對策是：`, `The main problem with the first task 3 model, and a suitable response, is:`, [[`偏差誤差；加入更多分支`, `Bias error; add more branches`], [`方差誤差；修剪決策樹`, `Variance error; prune the tree`], [`基礎誤差；收集更多特徵`, `Base error; collect more features`]], 1, `訓練好、驗證差是過度配適，應降低複雜度。`, `Good training and poor validation results mean overfitting, so reduce complexity.`],
    [`要解釋至少 85% 的方差，Farah 最少要保留多少個主成分？`, `To explain at least 85% of the variance, the fewest components Farah must keep is:`, [[`2`, `2`], [`3`, `3`], [`4`, `4`]], 2, `首三個合共 82%，加入第四個才達到 88%。`, `The first three explain 82%; the fourth takes it to 88%.`]
  ]
});
IF.addCase('l2qm7', {
  title: [`晨星街資本：以新聞預測盈利驚喜`, `Dawn Street Capital: predicting earnings surprises from news`],
  v: [
    ['p', `Dawn Street Capital 由財經新聞建立文本數據集，預測公司業績會否勝過市場預期。清理階段中，實習生把百分號和貨幣符號直接刪除；主管要求改為以註記取代。之後團隊把文字變成小寫、移除停用詞，再把 “increasing” 變成 “increas”。`, `Dawn Street Capital builds a text data set from financial news to predict whether companies will beat earnings expectations. While cleansing, an intern deletes percent and currency signs; the manager asks for annotations instead. The team then lowercases the text, removes stop words and turns "increasing" into "increas".`],
    ['p', `模型在 500 個測試樣本的混淆矩陣如下（陽性 = 勝過預期）：`, `The confusion matrix on 500 test cases is below (positive = beats expectations):`],
    ['tbl', { head: [[`預測`, `Predicted`], [`實際勝過`, `Actually beat`], [`實際沒有勝過`, `Actually did not`]], rows: [[[`勝過`, `Beat`], '120', '30'], [[`沒有勝過`, `Did not`], '80', '270']] }],
    ['p', `策略會買入所有預測為「勝過」的股票。每次買錯的虧損很高，錯過機會的代價則很小。`, `The strategy buys every stock predicted to beat. A wrong purchase is costly, while missing an opportunity costs little.`]
  ],
  qs: [
    [`把 “increasing” 變成 “increas” 的步驟稱為：`, `Turning "increasing" into "increas" is called:`, [[`詞幹提取`, `Stemming`], [`詞形還原`, `Lemmatization`], [`獨熱編碼`, `One-hot encoding`]], 0, `按規則切走字尾；詞形還原會得到 “increase”。`, `It cuts the ending by rule; lemmatization would give "increase".`],
    [`考慮策略的代價，團隊最應該重視哪項指標，它的數值是多少？`, `Given the strategy's costs, which measure matters most, and what is it?`, [[`召回率，60%`, `Recall, 60%`], [`準確率，78%`, `Accuracy, 78%`], [`精確率，80%`, `Precision, 80%`]], 2, `假陽性代價高，應看精確率 = 120 ÷ 150 = 80%。`, `False positives are costly, so use precision = 120 ÷ 150 = 80%.`],
    [`模型的 F1 分數最接近：`, `The model's F1 score is closest to:`, [[`0.60`, `0.60`], [`0.69`, `0.69`], [`0.78`, `0.78`]], 1, `2 × 0.80 × 0.60 ÷ 1.40 = 0.686。`, `2 × 0.80 × 0.60 ÷ 1.40 = 0.686.`],
    [`主管要求以註記取代百分號和貨幣符號，最主要原因是：`, `The main reason the manager wants annotations for percent and currency signs is that:`, [[`它們對財務文本的意思有幫助`, `They carry meaning in financial text`], [`註記令檔案更小`, `Annotations make the files smaller`], [`模型不能處理少於四個字母的詞`, `Models can't read words under four letters`]], 0, `這些符號有資訊價值，刪除會損失意思。`, `The symbols are informative, and deleting them loses meaning.`]
  ]
});
