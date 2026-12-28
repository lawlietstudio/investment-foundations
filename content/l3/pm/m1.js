/* CFA Level III · Performance Measurement · LM1 — Portfolio Performance Evaluation (original content) */
IF.addModule({
  id: 'l3pm1',
  intro: [
    `評估表現要答三個問題：賺了多少（量度）、怎樣賺來（歸因）、是能力還是運氣（評核）。本單元依次處理三者，並說明基準選錯會怎樣令一切結論失效。`,
    `Evaluation asks three questions: how much was earned (measurement), how it was earned (attribution), and whether it was skill or luck (appraisal). This module takes them in turn and shows how a wrong benchmark spoils every conclusion.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`歸因的方法`, `Approaches to attribution`],
      blocks: [
        ['p', `有效的歸因要：<b>解釋全部</b>回報或風險；<b>反映投資決策過程</b>；量度經理<b>主動決定</b>的效果；並全面看待組合的超額回報。`, `Good attribution <b>accounts for all</b> of the return or risk, <b>reflects the investment process</b>, measures the effect of <b>active decisions</b>, and gives a full picture of excess return.`],
        ['tbl', { head: [[`方法`, `Method`], [`所需數據`, `Data`], [`優點`, `Pros`], [`缺點`, `Cons`]], rows: [
          [[`回報為本`, `Returns-based`], [`只需組合回報`, `Portfolio returns only`], [`最易做；適合不透明的對沖基金`, `Easiest; suits opaque hedge funds`], [`最不準確，易被操控`, `Least accurate, open to manipulation`]],
          [[`持倉為本`, `Holdings-based`], [`期初持倉`, `Beginning holdings`], [`較準確`, `More accurate`], [`忽略期內買賣，高換手時有殘差`, `Ignores trades, leaving a residual with high turnover`]],
          [[`交易為本`, `Transactions-based`], [`持倉和全部交易`, `Holdings and every trade`], [`最準確，可與實際回報對帳`, `Most accurate; reconciles to actual return`], [`數據多、費時`, `Data-heavy and slow`]]] }],
        ['ul', [`<b>宏觀歸因</b>：評估<b>資產擁有人</b>的決定（資產配置、選擇經理、時機）。`, `<b>微觀歸因</b>：評估<b>基金經理</b>的決定（配置、選股）。`, `<b>回報歸因</b>看主動決定賺了多少；<b>風險歸因</b>看風險由哪裏來，應配合投資過程：由下而上的經理看各持倉的邊際貢獻，由上而下的看配置和選擇，因子經理看因子。以基準作衡量，用追蹤風險；只看絕對回報，用波幅。`], [`<b>Macro attribution</b> judges the <b>asset owner</b>: allocation, choice of managers, timing.`, `<b>Micro attribution</b> judges the <b>manager</b>: allocation and selection.`, `<b>Return attribution</b> shows what active decisions earned; <b>risk attribution</b> shows where risk came from, and should fit the process: positions' marginal contribution for bottom-up managers, allocation and selection for top-down, factors for factor-based. Use tracking risk if measured against a benchmark, volatility if absolute.`]],
        ['key', `換手率高，用交易為本。擁有人看宏觀歸因，經理看微觀歸因。`, `High turnover needs transactions-based. Macro attribution for the owner, micro for the manager.`]
      ]
    },
    {
      id: 'l2',
      title: [`Brinson、因子和固定收益歸因`, `Brinson, factor and fixed-income attribution`],
      blocks: [
        ['f', [`配置 =（w<sub>P</sub> − w<sub>B</sub>）×（R<sub>B,i</sub> − R<sub>B</sub>）；選擇 = w<sub>B</sub> ×（R<sub>P,i</sub> − R<sub>B,i</sub>）；互動 =（w<sub>P</sub> − w<sub>B</sub>）×（R<sub>P,i</sub> − R<sub>B,i</sub>）`, `Allocation = (w<sub>P</sub> − w<sub>B</sub>) × (R<sub>B,i</sub> − R<sub>B</sub>); selection = w<sub>B</sub> × (R<sub>P,i</sub> − R<sub>B,i</sub>); interaction = (w<sub>P</sub> − w<sub>B</sub>) × (R<sub>P,i</sub> − R<sub>B,i</sub>)`], `Brinson–Fachler；互動常併入選擇`, `Brinson–Fachler; interaction is often folded into selection`],
        ['ex', `例子：兩個行業`, `Example: two sectors`, `基準：科技 40%（回報 12%）、公用 60%（4%），合共 7.2%。組合：科技 55%（10%）、公用 45%（6%），合共 8.2%，主動回報 1.0%。配置：0.15 × 4.8 + (−0.15) × (−3.2) = 0.72 + 0.48 = 1.2%。選擇：0.4 × (−2) + 0.6 × 2 = 0.4%。互動：0.15 × (−2) + (−0.15) × 2 = −0.6%。合計 1.0%。`, `Benchmark: technology 40% (return 12%), utilities 60% (4%), 7.2% in all. Portfolio: technology 55% (10%), utilities 45% (6%), 8.2%, so active return is 1.0%. Allocation: 0.15 × 4.8 + (−0.15) × (−3.2) = 0.72 + 0.48 = 1.2%. Selection: 0.4 × (−2) + 0.6 × 2 = 0.4%. Interaction: 0.15 × (−2) + (−0.15) × 2 = −0.6%. Total 1.0%.`],
        ['w', 'brinson', {}],
        ['p', `<b>因子歸因</b>以 Carhart 等模型把超額回報拆成因子傾斜和選股（殘差），適合風格明顯的經理。`, `<b>Factor attribution</b> uses models such as Carhart to split excess return into factor tilts and selection (the residual); it suits managers with clear styles.`],
        ['tbl', { head: [[`固定收益歸因`, `Fixed-income attribution`], [`說明`, `Explanation`]], rows: [
          [[`敞口分解（由上而下）`, `Exposure decomposition (top-down)`], [`按存續期、曲線、行業和選券分解；易於向客戶解釋`, `Splits by duration, curve, sector and selection; easy to explain to clients`]],
          [[`孳息曲線分解—存續期為本`, `Yield curve decomposition, duration based`], [`由下而上或由上而下；以存續期估計每種孳息變化的影響`, `Top-down or bottom-up; estimates the effect of each yield change from duration`]],
          [[`孳息曲線分解—全面重估`, `Yield curve decomposition, full repricing`], [`以即期利率重新定價每隻債券；最準確但最複雜`, `Reprices each bond from spot rates; most accurate and most complex`]]] }],
        ['ex', `例子：解讀債券歸因`, `Example: reading a bond report`, `利率全面上升的一年：存續期效應 +0.62%，曲線 −0.10%，行業 +0.05%，選券 −0.21%，主動回報 +0.36%。經理存續期短於基準，利率上升時得益；選券則拖低表現。如果經理自稱擅長選券，結果並不支持。`, `In a year when all yields rose: duration +0.62%, curve −0.10%, sector +0.05%, selection −0.21%, active return +0.36%. The manager was shorter than the benchmark and gained from rising yields, while bond selection hurt. If the manager claims to be a bond picker, the result doesn't bear it out.`],
        ['key', `配置效應看「偏重的行業是否跑贏整體基準」。歸因要與經理聲稱的長處核對。`, `Allocation asks whether overweighted sectors beat the overall benchmark. Check attribution against what the manager claims to be good at.`]
      ]
    },
    {
      id: 'l3',
      title: [`基準和表現評核`, `Benchmarks and appraisal`],
      blocks: [
        ['p', `資產類基準有七種：絕對、廣泛市場指數、風格指數、因子模型、回報為本（Sharpe 風格分析）、經理同儕，以及<b>定制證券基準</b>。<b>負債為本基準</b>用於須支付指定負債的組合，由現有持倉不足以判斷，要看能否支付負債。`, `Asset-based benchmarks come in seven kinds: absolute, broad market index, style index, factor model, returns-based (Sharpe style analysis), manager universe, and <b>custom security-based</b>. A <b>liability-based benchmark</b> suits a portfolio that must meet specified liabilities: success is judged by whether they can be paid.`],
        ['p', `有效基準：<b>明確</b>、<b>可投資</b>、<b>可量度</b>、<b>合適</b>、<b>反映當前看法</b>、<b>事先訂明</b>、<b>經理承認負責</b>。同儕中位數不符合多項：事前不知道是誰、不可投資、有倖存者偏差。`, `A valid benchmark is <b>unambiguous, investable, measurable, appropriate, reflective of current opinions, specified in advance</b> and <b>accountable</b> (accepted by the manager). A peer median fails several: it isn't known beforehand, can't be bought and has survivorship bias.`],
        ['f', [`P = M + S + A；S（風格）= B − M；A（主動）= P − B`, `P = M + S + A; S (style) = B − M; A (active) = P − B`], `質素測試：好基準的 A 與 S 相關性接近零；組合對基準貝他接近 1；追蹤風險低；覆蓋率高`, `Quality tests: A and S uncorrelated, beta near 1, low tracking risk, high coverage of holdings`],
        ['p', `<b>基準錯配</b>把風格效果誤當能力。<b>另類投資</b>難有好基準：對沖基金常以現金加若干百分點，難以反映風險；私募股權的 IRR 與公開市場時間加權回報不可直接比較，宜用公開市場等值法。`, `A <b>misspecified benchmark</b> mistakes style for skill. <b>Alternatives</b> lack good ones: cash plus a margin says nothing about a hedge fund's risk, and a private equity IRR can't be compared directly with a time-weighted index return, so use public market equivalents.`],
        ['f', [`評估比率 = α ÷ σ<sub>ε</sub>；索提諾比率 =（R<sub>P</sub> − MAR）÷ 目標半離差；捕獲比率 = 升市捕獲率 ÷ 跌市捕獲率`, `Appraisal ratio = α ÷ σ<sub>ε</sub>; Sortino ratio = (R<sub>P</sub> − MAR) ÷ target semideviation; capture ratio = upside capture ÷ downside capture`], `捕獲比率高於 1 屬凸性（有利），低於 1 屬凹性`, `Capture ratio above 1 is convex (good), below 1 concave`],
        ['w', 'appr', {}],
        ['p', `<b>回撤期</b>由下跌開始至完全收復。<b>限制</b>：過去表現未必重現；估計誤差大，需要很長時間才能以統計證明能力；非常態回報會扭曲夏普比率。`, `<b>Drawdown duration</b> runs from the start of a fall to full recovery. <b>Limits</b>: the past may not repeat, estimates are noisy, proof of skill takes many years, and non-normal returns distort the Sharpe ratio.`],
        ['w', 'essay', { s: [`Corwin 基金會的小型股經理過去五年每年回報 11.0%，大型股綜合指數（基金會現用基準）9.0%，小型價值股指數 12.2%。八成半持股屬小型價值股。升市捕獲率 104%，跌市捕獲率 121%。經理報告說：「我們連續五年創造 2% 阿爾法。」`, `The Corwin Foundation's small-cap manager returned 11.0% a year over five years, against 9.0% for the broad large-cap index the foundation uses and 12.2% for a small-cap value index. Some 85% of holdings are small-cap value. Upside capture is 104% and downside capture 121%. The manager reports: "We have added 2% of alpha for five years running."`], qs: [
          { q: [`以合適基準計算風格回報和主動回報，並評論經理的說法。`, `Using a suitable benchmark, calculate the style and active returns and evaluate the claim.`], a: [[`合適基準是小型價值股指數：S = 12.2 − 9.0 = 3.2%。`, `The right benchmark is the small-cap value index: S = 12.2 − 9.0 = 3.2%.`, 2], [`A = 11.0 − 12.2 = −1.2%。`, `A = 11.0 − 12.2 = −1.2%.`, 2], [`所謂 2% 阿爾法來自風格，實際選股拖低回報；現有基準並不合適。`, `The "alpha" was style; selection actually hurt, and the current benchmark isn't appropriate.`, 2]] },
          { q: [`計算並解釋捕獲比率。`, `Calculate and interpret the capture ratio.`], a: [[`104 ÷ 121 = 0.86。`, `104 ÷ 121 = 0.86.`, 1], [`低於 1，回報呈凹性：跌市時虧損相對比升市得益多，不理想。`, `Below 1, so returns are concave: it loses relatively more in down markets than it gains in up markets.`, 2]] }] }],
        ['key', `先檢查基準，再談阿爾法。捕獲比率高於 1、回撤期短，都是有利特徵。`, `Check the benchmark before talking of alpha. A capture ratio above 1 and short drawdowns are good signs.`]
      ]
    }
  ],
  quiz: [
    [`換手率極高的基金，哪種歸因最準確？`, `For a very high-turnover fund, the most accurate attribution is:`, [[`回報為本`, `Returns-based`], [`持倉為本`, `Holdings-based`], [`交易為本`, `Transactions-based`]], 2, `包括期內所有交易。`, `It includes every trade in the period.`],
    [`基準行業比重 20%，組合 30%；該行業基準回報 5%，整體基準 8%。配置效應是？`, `A sector is 20% of the benchmark and 30% of the portfolio; it returned 5% against 8% overall. The allocation effect is:`, [[`−0.3%`, `−0.3%`], [`+0.5%`, `+0.5%`], [`+0.3%`, `+0.3%`]], 0, `0.10 × (5 − 8)。`, `0.10 × (5 − 8).`],
    [`評估退休基金董事會選擇經理的決定，應使用：`, `To judge a pension board's choice of managers, use:`, [[`微觀歸因`, `Micro attribution`], [`宏觀歸因`, `Macro attribution`], [`孳息曲線分解`, `Yield curve decomposition`]], 1, `屬資產擁有人的決定。`, `It is the asset owner's decision.`],
    [`經理同儕中位數作為基準，最主要的缺點是？`, `The main flaw of a manager-universe median as a benchmark is that it is:`, [[`波幅較市場指數低`, `Too low in volatility`], [`包含太多不同證券`, `Made of too many securities`], [`不可投資，事前不知`, `Not investable or known ahead`]], 2, `不符合有效基準的要求。`, `It fails the tests of a valid benchmark.`],
    [`平均回報 10%，MAR 4%，目標半離差 8%。索提諾比率是？`, `Average return is 10%, MAR 4% and target semideviation 8%. The Sortino ratio is:`, [[`0.75`, `0.75`], [`1.25`, `1.25`], [`0.50`, `0.50`]], 0, `6 ÷ 8。`, `6 ÷ 8.`],
    [`升市捕獲率 90%，跌市捕獲率 70%。這種回報特徵是：`, `Upside capture is 90% and downside capture 70%. The return profile is:`, [[`凹性，不利`, `Concave, unfavourable`], [`凸性，有利`, `Convex, favourable`], [`與基準相同`, `The same as the benchmark`]], 1, `比率 1.29。`, `The ratio is 1.29.`]
  ],
  terms: [
    [`宏觀歸因`, `Macro attribution`, `在資產擁有人層面分析回報來源。`, `Attribution at the level of the asset owner.`],
    [`微觀歸因`, `Micro attribution`, `在基金經理層面分析回報來源。`, `Attribution at the level of the portfolio manager.`],
    [`Brinson–Fachler 模型`, `Brinson–Fachler model`, `以相對整體基準的回報計算配置效應的歸因模型。`, `Attribution whose allocation effect is measured against the overall benchmark return.`],
    [`評估比率`, `Appraisal ratio`, `阿爾法除以非系統風險。`, `Alpha divided by nonsystematic risk.`],
    [`捕獲比率`, `Capture ratio`, `升市捕獲率除以跌市捕獲率。`, `Upside capture divided by downside capture.`],
    [`回撤期`, `Drawdown duration`, `由下跌開始至收復失地的時間。`, `Time from the start of a decline to full recovery.`]
  ]
});
