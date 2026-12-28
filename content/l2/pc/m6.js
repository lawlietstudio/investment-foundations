/* CFA Level II · Portfolio Construction · LM6 — Backtesting and Simulation (original content) */
IF.addModule({
  id: 'l2pc6',
  intro: [
    `回溯測試問：「如果過去一直用這個策略，結果會怎樣？」看似簡單，卻很容易自欺。本單元說明回溯測試的步驟、怎樣解讀結果、常見的偏差，以及怎樣用情景分析和模擬檢驗策略在未見過的環境下會怎樣。`,
    `A backtest asks: "what if we had always run this strategy?" It sounds simple, and it is easy to fool yourself. This module covers the steps, how to read the results, the common biases, and how scenario analysis and simulation test a strategy in conditions it hasn't met.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`目的和步驟`, `Purpose and steps`],
      blocks: [
        ['p', `回溯測試的目的，是以真實歷史環境估計策略的風險與回報，並淘汰不可行的想法。它不能證明策略將來有效；隱含的假設是將來會與過去相似。`, `Backtesting estimates a strategy's risk and return in real historical conditions and weeds out bad ideas. It can't prove a strategy will work; it assumes the future will resemble the past.`],
        ['ol', [`<b>設計策略</b>：訂明目標、投資範圍、因子定義、回報計算、持倉數目、調整頻率、開始和結束日期、交易成本。`, `<b>歷史投資模擬</b>：在每個調整日，只用當時已知的數據組成組合，持有至下一期，再重複。`, `<b>分析輸出</b>：計算回報、風險和各種比率，並畫出累計回報和回撤圖。`], [`<b>Design the strategy</b>: objective, universe, factor definitions, return definition, number of holdings, rebalancing frequency, start and end dates, trading costs.`, `<b>Simulate past investment</b>: at each rebalancing date, form the portfolio with only the data known then, hold it to the next date and repeat.`, `<b>Analyse the output</b>: returns, risk and ratios, with cumulative return and drawdown charts.`]],
        ['p', `<b>滾動視窗法</b>：用過去一段樣本內數據（例如 12 個月）估計參數，在其後一個月樣本外測試，然後向前移一個月。它模擬真實投資過程；數據窗口可以避免使用已過時的關係。`, `<b>Rolling windows</b>: fit parameters on an in-sample period (say 12 months), test on the following month out of sample, then move forward a month. This mimics real investing, and the moving window drops outdated relations.`],
        ['ex', `例子：多因子策略`, `Example: a factor strategy`, `策略：每月按預測市盈率把 500 隻股票分成五組，買入最便宜一組、沽空最貴一組。二十年累計：每月平均差距 0.45%，標準差 2.6%。年化回報 5.4%，年化波幅 9.0%，夏普比率 0.60。未計成本；如每月換倉成本 0.15%，年化回報只剩 3.6%，夏普比率 0.40。`, `Each month a strategy sorts 500 stocks into five groups on forward P/E, buys the cheapest and shorts the dearest. Over twenty years the average monthly spread is 0.45% with a standard deviation of 2.6%: 5.4% a year with 9.0% volatility, a Sharpe ratio of 0.60. That is before costs; at 0.15% a month of trading cost, the return is 3.6% and the ratio 0.40.`],
        ['key', `每個調整日只可用當日已知的數據。先訂規則，再看結果；一定要計交易成本。`, `At each rebalancing date use only data known then. Set the rules before seeing results, and always include trading costs.`]
      ]
    },
    {
      id: 'l2',
      title: [`解讀結果和常見偏差`, `Reading results, and common biases`],
      blocks: [
        ['tbl', { head: [[`指標`, `Metric`], [`用途`, `What it shows`]], rows: [
          [[`平均回報、波幅、夏普比率`, `Mean, volatility, Sharpe ratio`], [`整體風險調整後表現`, `Overall risk-adjusted performance`]],
          [[`索提諾比率`, `Sortino ratio`], [`只計下行風險`, `Counts only downside risk`]],
          [[`最大回撤`, `Maximum drawdown`], [`由高位至其後低位的最大跌幅`, `Largest fall from a peak to a later trough`]],
          ['VaR / CVaR', [`尾部風險`, `Tail risk`]],
          [[`信號衰減、換手率`, `Signal decay, turnover`], [`持有多久才需調整；成本高低`, `How long signals last; the cost`]],
          [[`資訊係數（IC）`, `Information coefficient`], [`因子排名與其後回報排名的相關`, `Correlation of factor ranks with later return ranks`]]] }],
        ['p', `圖表同樣重要：累計回報（宜用對數刻度）顯示表現是否集中在某段時間；按組別排列的平均回報，顯示關係是否單調；回撤圖顯示虧損持續多久。`, `Charts matter too. Cumulative return, best on a log scale, shows whether gains came in one short spell; average return by group shows whether the relation is steady; a drawdown chart shows how long losses lasted.`],
        ['h3', `四個陷阱`, `Four traps`],
        ['ul', [`<b>倖存者偏差</b>：只用現存公司，忽略已倒閉或被收購的。應使用當時的時點（point-in-time）數據。`, `<b>前視偏差</b>：用了當時未公布的資料。12 月底的盈利要到 2 月或 3 月才公布；數據其後修訂亦是問題。`, `<b>數據窺探</b>：試過很多規則後，只報告最好的一個。`, `<b>忽略成本和沽空限制</b>。`], [`<b>Survivorship bias</b>: using only companies that still exist. Use point-in-time data that include the dead and acquired.`, `<b>Look-ahead bias</b>: using information not yet public. December earnings come out in February or March; later data revisions are a problem too.`, `<b>Data snooping</b>: trying many rules and reporting the best.`, `<b>Ignoring costs and short-sale limits</b>.`]],
        ['ex', `例子：試 100 個無用策略`, `Example: 100 useless strategies`, `以 5% 顯著水平測試 100 個完全隨機的策略，平均有 5 個會「顯著」，而至少有一個顯著的機率 = 1 − 0.95<sup>100</sup> = 99.4%。所以測試愈多，要求的 t 值應愈高（有研究建議至少 3.0），並要在另一段時間或另一市場驗證。`, `Test 100 purely random strategies at the 5% level and about five look "significant"; the chance of at least one is 1 − 0.95<sup>100</sup> = 99.4%. The more you test, the higher the t-statistic you should require (some researchers suggest at least 3.0), and results should be confirmed in another period or market.`],
        ['w', 'sort', { title: [`這是哪種偏差？`, `Which bias is it?`], cats: [[`倖存者`, `Survivorship`], [`前視`, `Look-ahead`], [`數據窺探`, `Data snooping`]], items: [
          [[`用今日的指數成分股測試過去二十年`, `Testing twenty years with today's index members`], 0, [`已被剔除或倒閉的公司沒有計入。`, `Removed and failed companies are missing.`]],
          [[`在 12 月 31 日用全年盈利選股`, `Picking stocks on 31 December using full-year earnings`], 1, [`當日業績尚未公布。`, `Results weren't yet published.`]],
          [[`試過 300 種均線組合，報告最佳一種`, `Trying 300 moving-average pairs and reporting the best`], 2, [`最佳結果很可能只是運氣。`, `The best is probably luck.`]],
          [[`用修訂後的 GDP 數據模擬當年的決定`, `Simulating past decisions with revised GDP figures`], 1, [`當時只有初值。`, `Only the first estimate was known then.`]]] }],
        ['key', `結果太好，先懷疑偏差。用時點數據、合理的公布延遲和更嚴格的顯著要求。`, `If results look too good, suspect a bias. Use point-in-time data, realistic reporting lags and tougher significance tests.`]
      ]
    },
    {
      id: 'l3',
      title: [`情景分析、模擬和敏感度`, `Scenarios, simulation and sensitivity`],
      blocks: [
        ['p', `<b>歷史情景分析</b>：把回溯測試結果按不同環境分開，例如衰退與非衰退、高波幅與低波幅。如果策略只在低波幅時期賺錢，要知道環境改變時會怎樣。`, `<b>Historical scenario analysis</b> splits backtest results by regime, such as recession or not, or high and low volatility. If a strategy earns only in calm markets, you need to know what happens when the regime changes.`],
        ['ex', `例子：兩個環境`, `Example: two regimes`, `策略整體夏普比率 0.70。分開來看：非衰退期 0.95，衰退期 −0.40。如果你的其他持倉在衰退時亦會虧損，這個策略的分散作用比整體數字所示的低得多。`, `A strategy's overall Sharpe ratio is 0.70. Split up, it is 0.95 outside recessions and −0.40 in them. If your other holdings also lose in recessions, it diversifies far less than the overall figure suggests.`],
        ['tbl', { head: [[``, ``], [`歷史模擬`, `Historical simulation`], [`蒙地卡羅模擬`, `Monte Carlo simulation`]], rows: [
          [[`數據來源`, `Source`], [`隨機抽取過往時期（可重複抽取，即自助法）`, `Random draws of past periods (with replacement: bootstrapping)`], [`由設定的統計分佈隨機產生`, `Random draws from a chosen distribution`]],
          [[`優點`, `Pro`], [`保留真實的肥尾和相關性`, `Keeps real fat tails and correlations`], [`可產生從未發生的情況`, `Can produce events never seen`]],
          [[`缺點`, `Con`], [`局限於歷史發生過的情況`, `Limited to what has happened`], [`分佈設定錯誤，結果亦錯`, `Wrong distribution, wrong results`]]] }],
        ['ol', [`決定要了解的目標變數（例如策略的回報）。`, `選擇主要決策變數（例如各因子回報）。`, `決定模擬次數。`, `設定變數的分佈，包括相關性。`, `隨機產生數值。`, `計算每次的目標變數。`, `重複，再計算平均、波幅、CVaR 等。`], [`Decide the target variable, such as the strategy's return.`, `Choose the key decision variables, such as factor returns.`, `Set the number of trials.`, `Define the distributions, including correlations.`, `Draw random values.`, `Compute the target for each trial.`, `Repeat, then compute mean, volatility, CVaR and so on.`]],
        ['p', `多元常態分佈最簡單，但資產回報往往<b>負偏</b>和<b>肥尾</b>，而且受壓時相關性上升。<b>敏感度分析</b>改用另一分佈（例如多元偏態 t 分佈）重新模擬，看結論會否改變。`, `The multivariate normal is the simplest choice, but asset returns are often <b>negatively skewed</b> and <b>fat-tailed</b>, with correlations rising under stress. <b>Sensitivity analysis</b> reruns the simulation with another distribution, such as a multivariate skewed t, to see whether the conclusion holds.`],
        ['ex', `例子：改變分佈`, `Example: changing the distribution`, `同一風險平價策略：以常態分佈模擬，5% CVaR 是每月 −4.1%；以偏態 t 分佈模擬，是 −5.8%。平均回報幾乎沒有改變，但尾部虧損增加四成。只看常態結果，會低估所需的風險緩衝。`, `For one risk parity strategy, simulated with a normal distribution, 5% CVaR is −4.1% a month; with a skewed t it is −5.8%. The mean hardly changes but tail loss is some 40% worse. The normal result alone would understate the buffer needed.`],
        ['key', `歷史模擬受制於過去，蒙地卡羅受制於假設。改變分佈再測一次，看結論是否穩健。`, `Historical simulation is bound by the past, Monte Carlo by its assumptions. Change the distribution and rerun to see whether the conclusion holds.`]
      ]
    }
  ],
  quiz: [
    [`用今日仍然上市的公司回測三十年策略，最明顯的問題是？`, `Backtesting thirty years using only companies still listed today suffers most from:`, [[`倖存者偏差`, `Survivorship bias`], [`前視偏差`, `Look-ahead bias`], [`流動性偏差`, `Liquidity bias`]], 0, `失敗的公司已被剔除。`, `Failed companies have dropped out.`],
    [`滾動視窗回測的主要好處是？`, `What is the main benefit of a rolling-window backtest?`, [[`保證將來有效`, `It guarantees future success`], [`模擬真實的投資過程`, `It mimics real investing`], [`毋須交易成本`, `It avoids any trading cost`]], 1, `每次只用當時已知的數據，再作樣本外測試。`, `Each step uses only data known then and tests out of sample.`],
    [`組合淨值由 100 升至 140，跌至 98，再升至 150。最大回撤是？`, `A portfolio goes from 100 to 140, falls to 98, then rises to 150. Maximum drawdown is:`, [[`2%`, `2%`], [`42%`, `42%`], [`30%`, `30%`]], 2, `(140 − 98) ÷ 140 = 30%。`, `(140 − 98) ÷ 140 = 30%.`],
    [`以 5% 顯著水平測試 40 個無效策略，平均會有多少個看來顯著？`, `Forty worthless strategies are tested at the 5% level. How many look significant on average?`, [[`2`, `2`], [`5`, `5`], [`0`, `0`]], 0, `40 × 5% = 2。`, `40 × 5% = 2.`],
    [`哪種做法最能減少前視偏差？`, `Which practice best reduces look-ahead bias?`, [[`增加測試策略數目`, `Testing many more strategies`], [`使用時點數據並加入公布延遲`, `Point-in-time data with lags`], [`只用大型股`, `Using only large-cap stocks`]], 1, `確保只用當日已公開的資料。`, `It ensures only information public on the day is used.`],
    [`蒙地卡羅模擬相對歷史模擬的優點是？`, `An advantage of Monte Carlo over historical simulation is that it:`, [[`毋須任何假設`, `Needs no assumptions`], [`必定更準確`, `Is always more accurate`], [`可以產生未曾發生的情況`, `Can create events never seen`]], 2, `但結果依賴所設定的分佈。`, `But its results depend on the chosen distribution.`],
    [`由過往月份可重複地隨機抽取，稱為：`, `Randomly drawing past months with replacement is called:`, [[`自助法`, `Bootstrapping`], [`敏感度分析`, `Sensitivity analysis`], [`交叉驗證`, `Cross-validation`]], 0, `每個月份可被抽中多次。`, `Each month can be drawn more than once.`],
    [`以偏態 t 分佈取代常態分佈後，CVaR 大幅惡化。這說明？`, `Replacing the normal with a skewed t makes CVaR far worse. This shows that:`, [[`策略沒有尾部風險`, `The strategy has no tail risk`], [`常態假設低估了尾部風險`, `Normality understated tail risk`], [`平均回報必定較高`, `The mean return must be higher`]], 1, `資產回報常有負偏和肥尾。`, `Asset returns are often negatively skewed and fat-tailed.`]
  ],
  terms: [
    [`回溯測試`, `Backtesting`, `以歷史數據模擬策略過往表現。`, `Simulating how a strategy would have done on past data.`],
    [`滾動視窗`, `Rolling window`, `樣本內估計、樣本外測試，然後向前移動的方法。`, `Fitting in sample, testing out of sample, then moving forward.`],
    [`前視偏差`, `Look-ahead bias`, `使用當時未能取得的資料。`, `Using information not available at the time.`],
    [`數據窺探`, `Data snooping`, `反覆試驗後挑選碰巧顯著的結果。`, `Trying many tests and picking a result significant by chance.`],
    [`時點數據`, `Point-in-time data`, `保留當時實際所知版本的數據。`, `Data kept as they were known at each date.`],
    [`自助法`, `Bootstrapping (resampling)`, `由歷史樣本可重複地隨機抽取。`, `Random sampling from history with replacement.`],
    [`最大回撤`, `Maximum drawdown`, `由高位至其後低位的最大跌幅。`, `The largest fall from a peak to a subsequent trough.`]
  ]
});
