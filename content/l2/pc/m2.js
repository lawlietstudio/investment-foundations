/* CFA Level II · Portfolio Construction · LM2 — Analysis of Active Portfolio Management (original content) */
IF.addModule({
  id: 'l2pc2',
  intro: [
    `主動管理值不值得付費？本單元把主動回報分解為配置和選股，以資訊比率量度質素，再用主動管理基本法則說明：成績來自判斷準確度、獨立決定的數目，以及能否把想法落實到組合。`,
    `Is active management worth paying for? This module splits active return into allocation and selection, measures its quality with the information ratio, and uses the fundamental law to show that results come from skill, the number of independent decisions, and how well ideas reach the portfolio.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`主動回報、夏普和資訊比率`, `Active return, Sharpe and information ratios`],
      blocks: [
        ['f', [`主動回報 R<sub>A</sub> = R<sub>P</sub> − R<sub>B</sub> = Σ Δw<sub>i</sub> × R<sub>i</sub>`, `Active return R<sub>A</sub> = R<sub>P</sub> − R<sub>B</sub> = Σ Δw<sub>i</sub> × R<sub>i</sub>`], `Δw 是主動權重，總和是零`, `Δw are active weights, which sum to zero`],
        ['p', `主動回報可以拆成<b>資產配置</b>（偏離基準的類別權重）和<b>證券選擇</b>（類別內部跑贏）兩部分。事前預期值要是正數，才值得作主動管理；事後則不一定為正。`, `Active return splits into <b>asset allocation</b> (departing from benchmark sector weights) and <b>security selection</b> (beating the benchmark within sectors). Expected value added must be positive to justify active management; the realised figure may not be.`],
        ['ex', `例子：分解`, `Example: decomposition`, `基準是股票 60%、債券 40%，回報 10% 和 4%，合共 7.6%。組合是股票 70%、債券 30%，回報 11% 和 4.5%，合共 9.05%，主動回報 1.45%。配置 = 10% × 10% − 10% × 4% = 0.60%；選擇 = 70% × 1.0% + 30% × 0.5% = 0.85%。`, `The benchmark is 60% equities and 40% bonds, returning 10% and 4%: 7.6% in all. The portfolio holds 70% and 30%, returning 11% and 4.5%: 9.05%, an active return of 1.45%. Allocation is 10% × 10% − 10% × 4% = 0.60%; selection is 70% × 1.0% + 30% × 0.5% = 0.85%.`],
        ['tbl', { head: [[``, ``], [`夏普比率`, `Sharpe ratio`], [`資訊比率`, `Information ratio`]], rows: [
          [[`計算`, `Formula`], [`（R<sub>P</sub> − r<sub>f</sub>）÷ σ<sub>P</sub>`, `(R<sub>P</sub> − r<sub>f</sub>) ÷ σ<sub>P</sub>`], [`（R<sub>P</sub> − R<sub>B</sub>）÷ 主動風險`, `(R<sub>P</sub> − R<sub>B</sub>) ÷ active risk`]],
          [[`加入現金或槓桿`, `Adding cash or leverage`], [`不變`, `Unchanged`], [`會改變`, `Changes`]],
          [[`按比例加大主動權重`, `Scaling active weights`], [`會改變`, `Changes`], [`不變（沒有限制時）`, `Unchanged (if unconstrained)`]],
          [[`緊貼基準的基金`, `A closet indexer`], [`與基準相若`, `Similar to the benchmark`], [`扣費後常為負數，而且不穩定`, `Often negative after fees and unstable`]]] }],
        ['f', [`最佳組合：SR<sub>P</sub><sup>2</sup> = SR<sub>B</sub><sup>2</sup> + IR<sup>2</sup>；最佳主動風險 =（IR ÷ SR<sub>B</sub>）× σ<sub>B</sub>`, `Optimal mix: SR<sub>P</sub><sup>2</sup> = SR<sub>B</sub><sup>2</sup> + IR<sup>2</sup>; optimal active risk = (IR ÷ SR<sub>B</sub>) × σ<sub>B</sub>`], `所以資訊比率最高的經理，配合基準後可以得到最高夏普比率`, `So the manager with the highest IR gives the best Sharpe ratio when combined with the benchmark`],
        ['ex', `例子：主動風險應該多大？`, `Example: how much active risk?`, `IR 0.30，基準夏普比率 0.40，波幅 16%。最佳主動風險 = 0.30 ÷ 0.40 × 16% = 12%，最高夏普比率 = √(0.16 + 0.09) = 0.50。如果基金的主動風險只有 6%，投資者可以把主動基金的主動倉位加倍，或減少配置於基準的比重。`, `With an IR of 0.30, a benchmark Sharpe ratio of 0.40 and volatility of 16%, optimal active risk is 0.30 ÷ 0.40 × 16% = 12%, giving a Sharpe ratio of √(0.16 + 0.09) = 0.50. If a fund runs only 6% active risk, its active positions would need doubling to get there.`],
        ['key', `選經理看資訊比率，不看主動風險。主動風險的大小可以另外調整到最佳水平。`, `Choose managers on information ratio, not active risk; the amount of active risk can be scaled separately.`]
      ]
    },
    {
      id: 'l2',
      title: [`主動管理基本法則`, `The fundamental law`],
      blocks: [
        ['f', `E(R<sub>A</sub>) = TC × IC × √BR × σ<sub>A</sub>`, `IR = TC × IC × √BR`],
        ['ul', [`<b>資訊係數 IC</b>：預測與實際主動回報（風險調整後）的相關系數，代表技巧。`, `<b>廣度 BR</b>：每年獨立決定的數目。`, `<b>轉移係數 TC</b>：主動權重與理想權重的相關系數；沒有限制時是 1，不准沽空、限制行業偏離等會令它下降。`, `<b>主動風險 σ<sub>A</sub></b>：進取程度。`], [`<b>Information coefficient (IC)</b>: the correlation between forecast and realised risk-adjusted active returns; skill.`, `<b>Breadth (BR)</b>: independent decisions a year.`, `<b>Transfer coefficient (TC)</b>: the correlation between actual and ideal active weights; 1 with no constraints, lower with long-only rules or sector limits.`, `<b>Active risk σ<sub>A</sub></b>: aggressiveness.`]],
        ['ex', `例子：算出預期主動回報`, `Example: expected active return`, `IC 0.05，每年 100 個獨立決定，TC 0.6，主動風險 6%。IR = 0.6 × 0.05 × 10 = 0.30，預期主動回報 = 1.8%。如果放寬沽空限制，TC 升至 0.9，IR 變成 0.45，預期主動回報 2.7%。`, `With an IC of 0.05, 100 independent decisions a year, TC of 0.6 and active risk of 6%, IR = 0.6 × 0.05 × 10 = 0.30 and expected active return 1.8%. If short-sale limits are eased and TC rises to 0.9, IR is 0.45 and expected active return 2.7%.`],
        ['w', 'fundlaw', {}],
        ['h3', `獨立性是關鍵`, `Independence is the key`],
        ['p', `把十隻銀行股都買入，因為預期利率上升，其實只是<b>一個</b>決定。決定之間有相關性時，有效廣度會大減：`, `Buying ten bank stocks because you expect rates to rise is really <b>one</b> decision. When decisions are correlated, effective breadth shrinks fast:`],
        ['f', [`BR = N ÷ [1 +（N − 1）× ρ]`, `BR = N ÷ [1 + (N − 1) × ρ]`], `N 是決定數目，ρ 是決定之間的相關系數`, `N decisions with correlation ρ`],
        ['ex', `例子：相關性吃掉廣度`, `Example: correlation eats breadth`, `50 隻股票，決定之間的相關系數 0.10。有效廣度 = 50 ÷ (1 + 49 × 0.10) = 8.5，而不是 50。`, `Fifty stocks with decisions correlated at 0.10 have an effective breadth of 50 ÷ (1 + 49 × 0.10) = 8.5, not 50.`],
        ['key', `IR = TC × IC × √BR。技巧加倍，IR 加倍；廣度要增至四倍才有同樣效果，而且必須是獨立決定。`, `IR = TC × IC × √BR. Doubling skill doubles IR; breadth must quadruple for the same effect, and the decisions must be independent.`]
      ]
    },
    {
      id: 'l3',
      title: [`比較策略和法則的限制`, `Comparing strategies, and the law's limits`],
      blocks: [
        ['ex', `例子：擇時還是選股？`, `Example: timing or picking?`, `擇時經理每季作一次決定，BR = 4，IC 0.20；選股經理每年作 400 個獨立決定，IC 0.03。兩者 TC 都是 1。擇時 IR = 0.20 × 2 = 0.40；選股 IR = 0.03 × 20 = 0.60。雖然選股每次準確度很低，但靠廣度取勝。`, `A market timer makes one call a quarter: BR = 4, IC 0.20. A stock picker makes 400 independent decisions a year with an IC of 0.03. Both have TC of 1. The timer's IR is 0.20 × 2 = 0.40 and the picker's 0.03 × 20 = 0.60. The picker is barely right each time but wins on breadth.`],
        ['p', `<b>用於方向性判斷</b>：如果只猜升或跌，IC = 2 × 命中率 − 1。命中率 55%，IC 只有 0.10。`, `<b>For directional calls</b>, IC = 2 × hit rate − 1. A 55% hit rate is an IC of only 0.10.`],
        ['p', `<b>評估策略改動</b>：增加股票數目（提高 BR）、增加調整頻率（提高 BR，但新決定未必獨立，交易成本上升）、放寬限制（提高 TC）、改善研究（提高 IC），都可以用法則估計效果。`, `<b>Judging a change of strategy</b>: adding stocks (higher BR), rebalancing more often (higher BR, though new decisions may not be independent and costs rise), easing constraints (higher TC) or better research (higher IC) can all be assessed with the law.`],
        ['ex', `例子：有限制下加大主動風險`, `Example: scaling risk under constraints`, `只做長倉的基金把主動風險由 4% 提高至 8%，很多偏低權重已經是零，不能再減。TC 由 0.55 跌至 0.40。IC × √BR = 0.8，預期主動回報由 1.76% 升至 2.56%，而不是加倍的 3.52%，IR 由 0.44 跌至 0.32。`, `A long-only fund raises active risk from 4% to 8%. Many underweights are already at zero and can go no lower, so TC falls from 0.55 to 0.40. With IC × √BR of 0.8, expected active return rises from 1.76% to 2.56%, not the doubled 3.52%, and IR drops from 0.44 to 0.32.`],
        ['h3', `限制`, `Limits`],
        ['ul', [`<b>事前高估技巧</b>：經理對自己的 IC 往往過分樂觀，IC 亦會隨時間和市場環境改變。`, `<b>獨立性難以確定</b>：同一因子推動的決定並不獨立，跨期決定亦可能相關。`, `<b>忽略交易成本和稅</b>，亦沒有計入規模限制。`], [`<b>Overstated skill</b>: managers tend to be too optimistic about their IC, which also varies over time and markets.`, `<b>Doubtful independence</b>: decisions driven by one factor aren't independent, and neither may be decisions over time.`, `<b>It ignores trading costs and tax</b>, and limits on fund size.`]],
        ['key', `擇時需要很高的準確度；選股靠廣度。法則是思考架構，輸入往往過於樂觀。`, `Timing needs high accuracy; stock picking relies on breadth. The law is a way of thinking, and its inputs are often too rosy.`]
      ]
    }
  ],
  quiz: [
    [`組合回報 11%，基準 9%，主動風險 5%，無風險利率 3%。資訊比率是？`, `A portfolio returns 11%, its benchmark 9%, active risk is 5% and the risk-free rate 3%. The information ratio is:`, [[`0.40`, `0.40`], [`1.60`, `1.60`], [`1.20`, `1.20`]], 0, `2 ÷ 5 = 0.40。`, `2 ÷ 5 = 0.40.`],
    [`IC 0.04，BR 225，TC 0.5。資訊比率是？`, `IC is 0.04, BR 225 and TC 0.5. The information ratio is:`, [[`0.60`, `0.60`], [`0.30`, `0.30`], [`4.50`, `4.50`]], 1, `0.5 × 0.04 × 15 = 0.30。`, `0.5 × 0.04 × 15 = 0.30.`],
    [`IR 0.6，基準夏普比率 0.8。最佳組合的夏普比率是？`, `IR is 0.6 and the benchmark's Sharpe ratio 0.8. The optimal portfolio's Sharpe ratio is:`, [[`1.4`, `1.4`], [`0.8`, `0.8`], [`1.0`, `1.0`]], 2, `√(0.36 + 0.64) = 1.0。`, `√(0.36 + 0.64) = 1.0.`],
    [`把一半資金由主動基金轉為現金，哪項不變？`, `Half the money moves from an active fund to cash. Which stays the same?`, [[`夏普比率`, `The Sharpe ratio`], [`資訊比率`, `The information ratio`], [`主動回報`, `The active return`]], 0, `現金按比例降低超額回報和波幅。`, `Cash scales excess return and volatility down together.`],
    [`經理預測利率方向的命中率是 60%。IC 是？`, `A manager calls the direction of rates correctly 60% of the time. IC is:`, [[`0.60`, `0.60`], [`0.20`, `0.20`], [`0.10`, `0.10`]], 1, `2 × 0.60 − 1 = 0.20。`, `2 × 0.60 − 1 = 0.20.`],
    [`IC 0.06，TC 1，要達到 IR 0.6，需要多少獨立決定？`, `With an IC of 0.06 and TC of 1, how many independent decisions give an IR of 0.6?`, [[`10`, `10`], [`36`, `36`], [`100`, `100`]], 2, `(0.6 ÷ 0.06)² = 100。`, `(0.6 ÷ 0.06)² = 100.`],
    [`只准做長倉的規定，最直接影響哪項？`, `A long-only rule most directly affects:`, [[`轉移係數`, `The transfer coefficient`], [`資訊係數`, `The information coefficient`], [`基準夏普比率`, `The benchmark's Sharpe ratio`]], 0, `理想的沽空倉位不能落實。`, `Ideal short positions can't be put in place.`],
    [`20 個決定，兩兩相關系數 0.2。有效廣度約？`, `Twenty decisions are correlated at 0.2. Effective breadth is about:`, [[`20.0`, `20.0`], [`4.2`, `4.2`], [`16.0`, `16.0`]], 1, `20 ÷ (1 + 19 × 0.2) = 4.2。`, `20 ÷ (1 + 19 × 0.2) = 4.2.`]
  ],
  terms: [
    [`主動風險`, `Active risk`, `主動回報的標準差，亦稱追蹤風險。`, `The standard deviation of active returns; also tracking risk.`],
    [`資訊比率`, `Information ratio (IR)`, `主動回報除以主動風險。`, `Active return divided by active risk.`],
    [`資訊係數`, `Information coefficient (IC)`, `預測與實際主動回報的相關系數。`, `The correlation of forecast and realised active returns.`],
    [`轉移係數`, `Transfer coefficient (TC)`, `想法落實到組合的程度。`, `How fully ideas reach the portfolio.`],
    [`廣度`, `Breadth (BR)`, `每年獨立主動決定的數目。`, `The number of independent active decisions a year.`],
    [`隱形指數基金`, `Closet indexer`, `收取主動費用但緊貼基準的基金。`, `A fund that charges active fees but hugs its benchmark.`]
  ]
});
