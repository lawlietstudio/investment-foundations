/* CFA Level II · Quantitative Methods · LM4 — Extensions of Multiple Regression (original content) */
IF.addModule({
  id: 'l2qm4',
  intro: [
    `少數極端的觀察值可以左右整個迴歸；有些重要因素並非數字，例如行業或季度；有些結果只有「是」或「否」。本單元介紹怎樣找出有影響力的觀察值、怎樣用虛擬變數，以及怎樣解讀邏輯迴歸。`,
    `A few extreme observations can drive a whole regression; some key factors aren't numbers, such as industry or quarter; and some outcomes are simply yes or no. This module shows how to find influential observations, use dummy variables and read a logistic regression.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`有影響力的觀察值`, `Influential observations`],
      blocks: [
        ['p', `<b>離群值</b>（outlier）是因變數數值極端的觀察值；<b>高槓桿點</b>（high-leverage point）是自變數數值極端的觀察值。如果刪去某個觀察值會令迴歸結果明顯改變，它就是<b>有影響力</b>的。兩類極端點都可能有影響力，但不一定。`, `An <b>outlier</b> has an extreme value of the dependent variable; a <b>high-leverage point</b> has an extreme value of an independent variable. An observation is <b>influential</b> if dropping it changes the regression noticeably. Either kind of extreme point may be influential, but need not be.`],
        ['tbl', { head: [[`工具`, `Tool`], [`找甚麼`, `What it finds`], [`警戒水平`, `Warning level`]], rows: [
          [[`槓桿值 h`, `Leverage h`], [`自變數極端，數值介乎 0 與 1`, `Extreme independent variables; between 0 and 1`], [`高於 3 × (k + 1) ÷ n`, `Above 3 × (k + 1) ÷ n`]],
          [[`學生化殘差`, `Studentised residual`], [`因變數極端；先刪去該點再估計`, `Extreme dependent variable; estimated with the point deleted`], [`絕對值高於 t 臨界值（自由度 n − k − 2）`, `Absolute value above the t critical value, n − k − 2 df`]],
          [[`Cook's D`, `Cook's D`], [`綜合殘差和槓桿，看所有預測值的變化`, `Combines residual and leverage: how much all fitted values move`], [`高於 1 很可能有影響力；高於 0.5 值得調查；亦可用 2√(k ÷ n)`, `Above 1 very likely influential, above 0.5 worth a look; 2√(k ÷ n) is also used`]]] }],
        ['ex', `例子：60 個觀察值、3 個自變數`, `Example: 60 observations, 3 variables`, `槓桿值的警戒線 = 3 × 4 ÷ 60 = 0.20；Cook's D 的警戒線 = 2 × √(3 ÷ 60) = 0.45。某公司的槓桿值是 0.31、Cook's D 是 0.72，兩者都超標。分析員查核後發現它剛完成大型收購，數據不能與其他公司比較，於是註明原因並剔除。`, `The leverage cutoff is 3 × 4 ÷ 60 = 0.20 and the Cook's D cutoff 2 × √(3 ÷ 60) = 0.45. One company has leverage of 0.31 and a Cook's D of 0.72, both above. The analyst finds it has just made a large acquisition, so its data aren't comparable, and excludes it with the reason documented.`],
        ['warn', `找到有影響力的點，不等於可以隨便刪除。可能是輸入錯誤，應更正；可能代表模型漏了變數；亦可能是真實的極端情況，應保留並說明。`, `Finding an influential point is not a licence to delete it. It may be a data error to correct, a sign of a missing variable, or a genuine extreme that should stay and be explained.`],
        ['key', `離群值看 Y，高槓桿點看 X；刪去後結果明顯改變才算有影響力。用槓桿值、學生化殘差和 Cook's D 找出來，再調查原因。`, `Outliers are extreme in Y and high-leverage points in X; an observation is influential only if removing it changes the results. Use leverage, studentised residuals and Cook's D to find them, then investigate why.`]
      ]
    },
    {
      id: 'l2',
      title: [`虛擬變數`, `Dummy variables`],
      blocks: [
        ['p', `虛擬變數（dummy variable）只取 0 或 1，用來把類別放入迴歸。要分辨 n 個類別，只用 n − 1 個虛擬變數；被省略的是基準組。如果用足 n 個，它們的總和永遠是 1，與截距完全共線，模型無法估計，稱為虛擬變數陷阱。`, `A dummy variable takes only 0 or 1 and brings categories into a regression. To separate n categories use n − 1 dummies; the omitted one is the base group. With all n, they always add to 1, perfectly collinear with the intercept, and the model can't be estimated: the dummy variable trap.`],
        ['f', `Y = b<sub>0</sub> + d<sub>0</sub>D + b<sub>1</sub>X + d<sub>1</sub>(D × X) + ε`, `D = 1 時，截距是 b<sub>0</sub> + d<sub>0</sub>，斜率是 b<sub>1</sub> + d<sub>1</sub>`, `When D = 1 the intercept is b<sub>0</sub> + d<sub>0</sub> and the slope b<sub>1</sub> + d<sub>1</sub>`],
        ['ul', [`<b>截距虛擬變數 D</b>：兩組的直線平行，但高度不同。`, `<b>斜率虛擬變數 D × X</b>：兩組對 X 的反應不同，直線斜度不同。`], [`<b>Intercept dummy D</b>: the two groups' lines are parallel but at different heights.`, `<b>Slope dummy D × X</b>: the groups respond differently to X, so the lines have different slopes.`]],
        ['ex', `例子：季度效應`, `Example: a quarterly effect`, `零售商銷售增長（%）= 2.0 + 1.5Q<sub>1</sub> + 0.5Q<sub>2</sub> + 0.8Q<sub>3</sub>，第四季是基準。第四季平均增長 2.0%；第一季 = 2.0 + 1.5 = 3.5%。Q<sub>1</sub> 的 t 檢驗問的是：第一季與第四季是否有分別。要問有沒有任何季度效應，就用聯合 F 檢驗三個虛擬變數。`, `A retailer's sales growth (%) = 2.0 + 1.5Q<sub>1</sub> + 0.5Q<sub>2</sub> + 0.8Q<sub>3</sub>, with the fourth quarter as base. Average growth is 2.0% in Q4 and 2.0 + 1.5 = 3.5% in Q1. The t-test on Q<sub>1</sub> asks whether Q1 differs from Q4. To ask whether there is any quarterly effect, use a joint F-test on all three dummies.`],
        ['ex', `例子：斜率也不同`, `Example: a different slope as well`, `估值模型：市盈率 = 8 + 3D + 0.6 × 增長率 + 0.4 × (D × 增長率)，科技公司 D = 1。增長 10% 的非科技公司，預測市盈率 = 8 + 6 = 14 倍；科技公司 = (8 + 3) + (0.6 + 0.4) × 10 = 21 倍。`, `A valuation model: P/E = 8 + 3D + 0.6 × growth + 0.4 × (D × growth), with D = 1 for technology companies. At 10% growth a non-technology company has a predicted P/E of 8 + 6 = 14, and a technology company (8 + 3) + (0.6 + 0.4) × 10 = 21.`],
        ['key', `n 個類別用 n − 1 個虛擬變數，係數是與基準組的差距。截距虛擬變數改變高度，斜率虛擬變數改變反應幅度。`, `Use n − 1 dummies for n categories; each coefficient is the gap from the base group. Intercept dummies shift the level, slope dummies change the response.`]
      ]
    },
    {
      id: 'l3',
      title: [`邏輯迴歸`, `Logistic regression`],
      blocks: [
        ['p', `因變數是 0 或 1 時，線性迴歸可能給出低於 0 或高於 1 的「概率」。邏輯迴歸改為解釋事件發生的<b>對數勝算</b>（log odds），保證概率介乎 0 與 1。勝算（odds）= P ÷ (1 − P)。係數以最大似然法估計，不用最小平方法。`, `When the dependent variable is 0 or 1, linear regression can give "probabilities" below 0 or above 1. Logistic regression explains the <b>log odds</b> of the event instead, which keeps the probability between 0 and 1. Odds = P ÷ (1 − P). The coefficients are estimated by maximum likelihood, not least squares.`],
        ['f', `ln[P ÷ (1 − P)] = b<sub>0</sub> + b<sub>1</sub>X<sub>1</sub> + … + b<sub>k</sub>X<sub>k</sub> ；P = 1 ÷ (1 + e<sup>−(b<sub>0</sub> + b<sub>1</sub>X<sub>1</sub> + … + b<sub>k</sub>X<sub>k</sub>)</sup>)`, `係數是對數勝算的變化；e<sup>b</sup> 是勝算比`, `A coefficient is the change in the log odds; e<sup>b</sup> is the odds ratio`],
        ['ex', `例子：違約概率`, `Example: probability of default`, `對數勝算 = −1.5 + 0.8 × 槓桿比率。槓桿 2 倍時，對數勝算 = 0.10，P = 1 ÷ (1 + e<sup>−0.10</sup>) = 52.5%。槓桿每增加 1，勝算乘以 e<sup>0.8</sup> = 2.23 倍；槓桿 3 倍時，P = 71.1%。留意增加的是 18.6 個百分點，並非 80 個百分點。`, `Log odds = −1.5 + 0.8 × leverage. At leverage of 2 the log odds are 0.10 and P = 1 ÷ (1 + e<sup>−0.10</sup>) = 52.5%. Each extra turn of leverage multiplies the odds by e<sup>0.8</sup> = 2.23; at leverage of 3, P = 71.1%. The rise is 18.6 percentage points, not 80.`],
        ['w', 'logit', {}],
        ['p', `比較嵌套的邏輯模型，用<b>似然比檢驗</b>：LR = −2 × (受限制模型的對數似然值 − 無限制模型的對數似然值)，服從卡方分佈，自由度是受限制的變數數目。對數似然值是負數，愈接近零，配適愈好。`, `To compare nested logistic models use the <b>likelihood ratio test</b>: LR = −2 × (log-likelihood of the restricted model − log-likelihood of the unrestricted model), chi-square with degrees of freedom equal to the number of restrictions. Log-likelihoods are negative, and closer to zero is a better fit.`],
        ['ex', `例子：似然比檢驗`, `Example: a likelihood ratio test`, `受限制模型去掉 3 個變數，對數似然值 −82.4；無限制模型 −76.1。LR = −2 × (−82.4 + 76.1) = 12.6，高於 5% 臨界值 7.815，所以三個變數合起來有用。`, `The restricted model drops 3 variables and has a log-likelihood of −82.4; the unrestricted has −76.1. LR = −2 × (−82.4 + 76.1) = 12.6, above the 5% critical value of 7.815, so the three variables matter jointly.`],
        ['key', `邏輯迴歸用於二元結果，係數是對數勝算的變化。先算對數勝算，再用 P = 1 ÷ (1 + e<sup>−z</sup>) 換成概率。以似然比檢驗比較嵌套模型。`, `Logistic regression handles binary outcomes; coefficients are changes in log odds. Work out the log odds, then P = 1 ÷ (1 + e<sup>−z</sup>). Compare nested models with the likelihood ratio test.`]
      ]
    }
  ],
  quiz: [
    [`某觀察值的自變數數值極高，但刪去後迴歸結果幾乎不變。它是甚麼？`, `An observation has a very extreme independent variable, but dropping it hardly changes the regression. What is it?`, [[`離群值，而且有影響力`, `An outlier that is influential`], [`高槓桿點，但沒有影響力`, `High leverage but not influential`], [`有影響力的觀察值`, `An influential observation`]], 1, `影響力看刪去後結果有沒有明顯改變。`, `Influence depends on whether removing the point changes the results.`],
    [`n = 80，k = 4。槓桿值的警戒線是多少？`, `n = 80 and k = 4. What is the leverage cutoff?`, [[`0.1875`, `0.1875`], [`0.1500`, `0.1500`], [`0.0625`, `0.0625`]], 0, `3 × (4 + 1) ÷ 80 = 0.1875。`, `3 × (4 + 1) ÷ 80 = 0.1875.`],
    [`要分辨 5 個行業，模型有截距。需要多少個虛擬變數？`, `A model with an intercept must separate 5 industries. How many dummies are needed?`, [[`5`, `5`], [`6`, `6`], [`4`, `4`]], 2, `n − 1 = 4；用 5 個會與截距完全共線。`, `n − 1 = 4; five would be perfectly collinear with the intercept.`],
    [`模型：息差 = 100 + 40D + 20 × 槓桿 + 10 × (D × 槓桿)，高收益發行人 D = 1。槓桿 4 倍的高收益發行人，息差是多少？`, `Spread = 100 + 40D + 20 × leverage + 10 × (D × leverage), with D = 1 for high-yield issuers. What is the spread for a high-yield issuer with leverage of 4?`, [[`180`, `180`], [`260`, `260`], [`220`, `220`]], 1, `(100 + 40) + (20 + 10) × 4 = 260。`, `(100 + 40) + (20 + 10) × 4 = 260.`],
    [`邏輯迴歸算出的對數勝算是 0。事件概率是多少？`, `A logistic regression gives log odds of 0. What is the probability of the event?`, [[`50%`, `50%`], [`0%`, `0%`], [`100%`, `100%`]], 0, `1 ÷ (1 + e<sup>0</sup>) = 50%。`, `1 ÷ (1 + e<sup>0</sup>) = 50%.`],
    [`邏輯迴歸某係數是 0.5。該變數增加 1 時會怎樣？`, `A logistic coefficient is 0.5. What happens when that variable rises by 1?`, [[`概率增加 50 個百分點`, `The probability rises 50 points`], [`概率乘以 1.5`, `The probability is multiplied by 1.5`], [`勝算乘以約 1.65`, `The odds are multiplied by about 1.65`]], 2, `e<sup>0.5</sup> ≈ 1.65，是勝算比，並非概率的變化。`, `e<sup>0.5</sup> ≈ 1.65 is the odds ratio, not a change in probability.`],
    [`受限制模型的對數似然值是 −58.0，無限制模型是 −55.5，相差 2 個變數。5% 卡方臨界值（自由度 2）是 5.991。結論是？`, `The restricted model's log-likelihood is −58.0 and the unrestricted one's −55.5, with 2 restrictions. The 5% chi-square critical value (2 df) is 5.991. What do you conclude?`, [[`兩個變數合起來顯著`, `The two are jointly significant`], [`兩個變數合起來不顯著`, `The two are not jointly significant`], [`資料不足，無法判斷`, `There isn't enough information`]], 1, `LR = −2 × (−58.0 + 55.5) = 5.0，低於 5.991。`, `LR = −2 × (−58.0 + 55.5) = 5.0, below 5.991.`],
    [`邏輯迴歸的係數以甚麼方法估計？`, `How are the coefficients of a logistic regression estimated?`, [[`最大似然法`, `Maximum likelihood`], [`普通最小平方法`, `Ordinary least squares`], [`二項式樹`, `A binomial tree`]], 0, `因變數是二元的，不適合用最小平方法。`, `The outcome is binary, so least squares isn't suitable.`]
  ],
  terms: [
    [`高槓桿點`, `High-leverage point`, `自變數數值極端的觀察值。`, `An observation with an extreme value of an independent variable.`],
    [`Cook's D`, `Cook's distance (Cook's D)`, `量度刪去某觀察值後，所有預測值改變幅度的指標。`, `A measure of how much all fitted values change when an observation is deleted.`],
    [`虛擬變數`, `Dummy variable`, `以 0 或 1 表示類別的自變數。`, `An independent variable that is 0 or 1 to mark a category.`],
    [`虛擬變數陷阱`, `Dummy variable trap`, `用足 n 個虛擬變數而與截距完全共線的錯誤。`, `The error of using all n dummies, making them perfectly collinear with the intercept.`],
    [`邏輯迴歸`, `Logistic regression (logit)`, `解釋二元結果對數勝算的模型。`, `A model explaining the log odds of a binary outcome.`],
    [`似然比檢驗`, `Likelihood ratio test`, `以對數似然值比較嵌套模型的檢驗。`, `A test comparing nested models by their log-likelihoods.`]
  ]
});
