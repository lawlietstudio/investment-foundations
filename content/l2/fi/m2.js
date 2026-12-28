/* CFA Level II · Fixed Income · LM2 — The Arbitrage-Free Valuation Framework (original content) */
IF.addModule({
  id: 'l2fi2',
  intro: [
    `債券可以看成一組零息債券。如果整體價格與各部分的總和不同，就有套利機會。本單元由即期利率估值開始，建立二項式利率樹，再說明怎樣用逆向歸納、路徑估值和蒙地卡羅模擬為各種債券定價。`,
    `A bond is a bundle of zero-coupon bonds. If the whole is priced differently from its parts, there is an arbitrage. This module starts with spot rate valuation, builds a binomial rate tree, and shows how backward induction, pathwise valuation and Monte Carlo simulation price bonds.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`無套利估值`, `Arbitrage-free valuation`],
      blocks: [
        ['p', `<b>一價定律</b>：現金流相同的資產，價格應相同。套利機會有兩類：<b>價值加總</b>（整體不等於各部分之和，可以分拆或重組獲利）和<b>優勢套利</b>（以零或負成本得到確定的正回報）。`, `The <b>law of one price</b> says assets with the same cash flows should have the same price. Arbitrage comes in two kinds: <b>value additivity</b> (the whole differs from the sum of its parts, so strip or rebuild it) and <b>dominance</b> (a sure positive payoff for zero or negative cost).`],
        ['ex', `例子：分拆套利`, `Example: stripping`, `即期利率是 3.000%、3.509%、4.027%。票息 4.5% 的三年期國債，無套利價值 = 4.5 ÷ 1.03 + 4.5 ÷ 1.03509² + 104.5 ÷ 1.04027³ = 101.40。如果市價是 101.00，可以買入債券，把三筆現金流分拆為零息債券出售，每 100 元面值獲利 0.40，沒有風險。`, `Spot rates are 3.000%, 3.509% and 4.027%. A three-year 4.5% government bond is worth 4.5 ÷ 1.03 + 4.5 ÷ 1.03509² + 104.5 ÷ 1.04027³ = 101.40 with no arbitrage. If it trades at 101.00, buy it, strip the three cash flows and sell them as zeros for a riskless 0.40 per 100 of par.`],
        ['p', `用單一到期孳息率折現每筆現金流，只是方便的報價方法；真正的無套利估值，要用每筆現金流<b>自己年期的即期利率</b>。`, `Discounting every cash flow at one yield to maturity is just a quoting convention. Arbitrage-free valuation uses the <b>spot rate for each cash flow's own date</b>.`],
        ['p', `普通債券的現金流固定，即期利率已足夠。但可贖回債券、浮息上限債券、按揭證券的現金流會隨利率改變，就需要一個描述將來利率怎樣變化的模型，即利率樹。`, `Option-free bonds have fixed cash flows, so spot rates suffice. The cash flows of callable bonds, capped floaters and mortgage securities depend on rates, so we need a model of how rates may evolve: an interest rate tree.`],
        ['key', `無套利價值 = 每筆現金流按各自的即期利率折現。市價不同，就可以分拆或重組套利。`, `Arbitrage-free value discounts each cash flow at its own spot rate. If the price differs, strip or reconstitute.`]
      ]
    },
    {
      id: 'l2',
      title: [`二項式利率樹`, `The binomial rate tree`],
      blocks: [
        ['p', `每一期，一年期遠期利率有兩個可能：較高或較低，機率各 50%。在對數常態模型中，相鄰節點的利率關係是：`, `Each period the one-year forward rate takes one of two values, higher or lower, with a 50% chance each. In a lognormal model, adjacent nodes are related by:`],
        ['f', `r<sub>H</sub> = r<sub>L</sub> × e<sup>2σ</sup>`, `σ 是利率波幅。利率愈高，絕對變動愈大，而且不會變成負數 ／ σ is rate volatility. Moves are larger at higher rates and rates can't be negative`],
        ['p', `<b>校準（calibration）</b>：先選波幅，再逐期調整利率，直到樹所計算的基準平價債券價值正好等於市價。因此，樹對普通債券的估值，必定與即期利率估值相同。`, `<b>Calibration</b>: pick a volatility, then adjust each period's rates until the tree prices benchmark par bonds exactly at market. So the tree always gives an option-free bond the same value as spot rates do.`],
        ['p', `<b>逆向歸納</b>由到期日開始向後計算：每個節點的價值，是下一期兩個可能價值的平均加票息，再以該節點的利率折現。`, `<b>Backward induction</b> works back from maturity: each node's value is the average of the two next values plus the coupon, discounted at the node's rate.`],
        ['f', [`節點價值 = [0.5 × (V<sub>H</sub> + V<sub>L</sub>) + 票息] ÷ (1 + r)`, `Node value = [0.5 × (V<sub>H</sub> + V<sub>L</sub>) + coupon] ÷ (1 + r)`], `票息在下一期期末收到`, `The coupon arrives at the end of the period`],
        ['ex', `例子：三年期債券`, `Example: a three-year bond`, `波幅 15%，校準後的樹：今日 3.000%；一年後 4.623% 或 3.425%；兩年後 6.715%、4.974% 或 3.685%。票息 4.5% 的債券，兩年後的價值是 97.93、99.55、100.79；一年後 98.68、101.20；今日 = [0.5 × (98.68 + 101.20) + 4.5] ÷ 1.03 = 101.40，與即期利率估值相同。`, `With 15% volatility the calibrated tree is 3.000% today; 4.623% or 3.425% in a year; and 6.715%, 4.974% or 3.685% in two. A 4.5% bond is worth 97.93, 99.55 or 100.79 in two years and 98.68 or 101.20 in one. Today it is [0.5 × (98.68 + 101.20) + 4.5] ÷ 1.03 = 101.40, the same as with spot rates.`],
        ['key', `利率樹要校準至市價。逆向歸納逐個節點折現，可以在每個節點檢查期權會否行使。`, `Calibrate the tree to market prices. Backward induction discounts node by node, letting you check for exercise at each one.`]
      ]
    },
    {
      id: 'l3',
      title: [`路徑估值、蒙地卡羅和期限模型`, `Pathwise valuation, Monte Carlo and term structure models`],
      blocks: [
        ['p', `<b>路徑估值</b>列出每一條利率路徑，沿路徑折現現金流，再取平均。n 年期的樹有 2<sup>n−1</sup> 條路徑：三年期有 4 條。結果與逆向歸納一樣。`, `<b>Pathwise valuation</b> lists every rate path, discounts the cash flows along each, and averages. An n-year tree has 2<sup>n−1</sup> paths: four for three years. The answer matches backward induction.`],
        ['ex', `例子：四條路徑`, `Example: four paths`, `同一債券，路徑「高、高」的現值 = 4.5 ÷ 1.03 + 4.5 ÷ (1.03 × 1.04623) + 104.5 ÷ (1.03 × 1.04623 × 1.06715) = 99.42。其餘三條是 100.92、102.04 和 103.20。平均 = 101.40。`, `For the same bond, the high-high path is worth 4.5 ÷ 1.03 + 4.5 ÷ (1.03 × 1.04623) + 104.5 ÷ (1.03 × 1.04623 × 1.06715) = 99.42. The other three are 100.92, 102.04 and 103.20. The average is 101.40.`],
        ['p', `<b>蒙地卡羅模擬</b>隨機產生大量路徑，適合現金流<b>視乎過往路徑</b>的證券，例如按揭證券：提前還款不只取決於現時利率，亦取決於利率以往的走勢。做法是產生路徑、計算每條路徑的現金流、折現、取平均；再加入<b>漂移項</b>，使基準債券的模擬價值等於市價。增加路徑可以提高精確度，但不會改善模型本身。`, `<b>Monte Carlo simulation</b> generates many random paths and suits securities whose cash flows are <b>path dependent</b>, such as mortgage securities: prepayments depend on the history of rates, not just today's. Generate paths, find each path's cash flows, discount and average, then add a <b>drift term</b> so simulated values of benchmark bonds equal market prices. More paths improve precision, not the model.`],
        ['h3', `期限結構模型`, `Term structure models`],
        ['tbl', { head: [[`模型`, `Model`], [`類別`, `Type`], [`特點`, `Features`]], rows: [
          ['Cox–Ingersoll–Ross', [`均衡`, `Equilibrium`], [`均值回歸；波幅與利率平方根成正比，利率不會變成負數`, `Mean-reverting; volatility scales with the square root of the rate, so rates stay non-negative`]],
          ['Vasicek', [`均衡`, `Equilibrium`], [`均值回歸；波幅固定，利率可以是負數`, `Mean-reverting; constant volatility, rates may turn negative`]],
          ['Ho–Lee', [`無套利`, `Arbitrage-free`], [`漂移隨時間改變，符合現時曲線；波幅固定，可以是負數`, `Time-varying drift fits today's curve; constant volatility, rates may be negative`]],
          ['Black–Derman–Toy', [`無套利`, `Arbitrage-free`], [`對數常態；同時符合曲線和波幅`, `Lognormal; fits both the curve and volatilities`]],
          ['Kalotay–Williams–Fabozzi', [`無套利`, `Arbitrage-free`], [`類似 Ho–Lee，但用對數利率；沒有均值回歸`, `Like Ho–Lee but on the log rate; no mean reversion`]]] }],
        ['p', `<b>均衡模型</b>由經濟變數出發，參數較少，但未必符合現時曲線。<b>無套利模型</b>以市價為起點，適合為衍生工具定價。現代多因子模型可以描述水平、斜率和曲度。`, `<b>Equilibrium models</b> start from economic variables and use few parameters but may not match today's curve. <b>Arbitrage-free models</b> start from market prices and suit derivative pricing. Modern multifactor models describe level, slope and curvature.`],
        ['key', `現金流視乎路徑的證券用蒙地卡羅。Vasicek 和 Ho–Lee 容許負利率；CIR 和 BDT 不會。`, `Use Monte Carlo for path-dependent securities. Vasicek and Ho–Lee allow negative rates; CIR and BDT don't.`]
      ]
    }
  ],
  quiz: [
    [`債券的零息部分合共值 102.30，債券市價 101.80。怎樣套利？`, `A bond's zero-coupon parts are worth 102.30 in total and the bond trades at 101.80. How do you arbitrage?`, [[`買入債券，分拆出售`, `Buy the bond, strip and sell the parts`], [`買入各部分，重組出售`, `Buy the parts, rebuild and sell`], [`沽空兩者`, `Short both of them`]], 0, `買入較便宜的整體。`, `Buy the cheaper whole.`],
    [`較低節點利率 4%，波幅 10%。相鄰較高節點的利率最接近？`, `The lower node is 4% and volatility 10%. The adjacent higher node is closest to:`, [[`4.42%`, `4.42%`], [`4.89%`, `4.89%`], [`4.80%`, `4.80%`]], 1, `4% × e<sup>0.20</sup> = 4.89%。`, `4% × e<sup>0.20</sup> = 4.89%.`],
    [`下一期的兩個價值是 98 和 102，票息 5，節點利率 4%。節點價值最接近？`, `Next period's values are 98 and 102, the coupon 5 and the node rate 4%. The node value is closest to:`, [[`96.15`, `96.15`], [`105.00`, `105.00`], [`100.96`, `100.96`]], 2, `(100 + 5) ÷ 1.04 = 100.96。`, `(100 + 5) ÷ 1.04 = 100.96.`],
    [`校準利率樹的目的是？`, `Why is an interest rate tree calibrated?`, [[`使它得出基準債券的市價`, `So it reproduces benchmark prices`], [`使波幅等於零`, `So that volatility equals zero`], [`使所有利率相同`, `So that all rates are equal`]], 0, `這樣才沒有套利機會。`, `Only then is it free of arbitrage.`],
    [`四年期的二項式樹有多少條路徑？`, `How many paths does a four-year binomial tree have?`, [[`4`, `4`], [`8`, `8`], [`16`, `16`]], 1, `2<sup>4−1</sup> = 8；首年利率已知。`, `2<sup>4−1</sup> = 8; the first year's rate is known.`],
    [`哪類證券最需要用蒙地卡羅模擬？`, `Which security most needs Monte Carlo simulation?`, [[`普通國債`, `An option-free government bond`], [`歐式零息債券`, `A plain zero-coupon bond`], [`按揭抵押證券`, `A mortgage-backed security`]], 2, `提前還款視乎利率路徑。`, `Prepayments depend on the path of rates.`],
    [`哪個模型容許利率變成負數？`, `Which model allows negative rates?`, [[`Vasicek`, `Vasicek`], [`Cox–Ingersoll–Ross`, `Cox–Ingersoll–Ross`], [`Black–Derman–Toy`, `Black–Derman–Toy`]], 0, `波幅固定，不隨利率下降。`, `Its volatility is constant and doesn't shrink as rates fall.`],
    [`提高利率波幅假設，校準後的樹對普通債券的估值會？`, `If the volatility assumption is raised, the calibrated tree's value for an option-free bond will:`, [[`上升`, `Rise`], [`不變`, `Stay the same`], [`下跌`, `Fall`]], 1, `樹已重新校準至同一曲線。`, `The tree is recalibrated to the same curve.`]
  ],
  terms: [
    [`無套利估值`, `Arbitrage-free valuation`, `使市場沒有無風險獲利機會的估值方法。`, `Valuation that leaves no riskless profit.`],
    [`二項式利率樹`, `Binomial interest rate tree`, `每期利率有兩個可能值的模型。`, `A model in which rates take one of two values each period.`],
    [`校準`, `Calibration`, `調整模型參數，使其符合市價。`, `Setting a model's parameters to match market prices.`],
    [`逆向歸納`, `Backward induction`, `由到期日向後逐個節點折現的方法。`, `Discounting node by node back from maturity.`],
    [`路徑估值`, `Pathwise valuation`, `沿每條利率路徑折現，再取平均。`, `Discounting along each rate path and averaging.`],
    [`均衡模型`, `Equilibrium model`, `以經濟變數描述利率變化的期限結構模型。`, `A term structure model built from economic variables.`]
  ]
});
