/* Mock exam item sets — CFA Level II · Portfolio Construction. Original cases written for this site; not CFA Institute material. */
IF.addCase('l2pc1', {
  title: [`策略師的季度會議`, `A strategist's quarterly meeting`],
  v: [
    ['p', `策略師 Nadia Osei 為投資委員會準備以下數據：`, `Strategist Nadia Osei prepares these data for the investment committee:`],
    ['tbl', { head: [[`項目`, `Item`], [`數值`, `Value`]], rows: [[[`中性實質利率`, `Neutral real rate`], '0.5%'], [[`通脹 ／ 目標`, `Inflation / target`], '3.0% / 2.0%'], [[`產出缺口`, `Output gap`], '−3.0%'], [[`現時政策利率`, `Actual policy rate`], '3.5%'], [[`十年期名義國債孳息率`, `Ten-year nominal yield`], '3.9%'], [[`十年期通脹掛鈎債券孳息率`, `Ten-year inflation-linked yield`], '1.4%'], [[`調查的長期預期通脹`, `Surveyed long-run inflation`], '2.2%']] }],
    ['p', `經濟處於衰退尾聲，她預期未來六個月開始復甦。她補充：「股市往績市盈率是 26 倍，屬歷史高位，所以市場必定過貴。」`, `The economy is late in a recession and she expects a recovery to start within six months. She adds: "The trailing P/E is 26, historically high, so the market must be overpriced."`]
  ],
  qs: [
    [`按泰勒法則，現時貨幣政策：`, `By the Taylor rule, monetary policy is now:`, [[`偏寬鬆`, `Loose`], [`偏緊縮`, `Tight`], [`中性`, `Neutral`]], 1, `0.5 + 3 + 0.5 − 1.5 = 2.5%，低於實際的 3.5%。`, `0.5 + 3 + 0.5 − 1.5 = 2.5%, below the actual 3.5%.`],
    [`通脹不確定和流動性因素佔 BEI 約：`, `Inflation uncertainty and liquidity account for about how much of BEI?`, [[`0.3%`, `0.3%`], [`2.5%`, `2.5%`], [`1.7%`, `1.7%`]], 0, `BEI = 3.9 − 1.4 = 2.5%；減 2.2%。`, `BEI is 3.9 − 1.4 = 2.5%, less 2.2%.`],
    [`如果她的經濟預測正確，未來一年最可能跑贏的是：`, `If her economic forecast is right, the best performer over the next year is likely to be:`, [[`長期國債`, `Long government bonds`], [`防守性股票`, `Defensive stocks`], [`低評級公司債`, `Lower-rated corporate bonds`]], 2, `復甦初期息差收窄，低評級受惠最多。`, `Spreads narrow early in recovery, most for low ratings.`],
    [`她對市盈率的說法：`, `Her statement on the P/E is:`, [[`忽略了衰退時盈利偏低`, `Flawed: recession earnings are depressed`], [`正確，高市盈率必定過貴`, `Correct: a high P/E is always dear`], [`正確，因為利率必會上升`, `Correct, since rates must rise`]], 0, `應改用周期調整後的盈利。`, `Cyclically adjusted earnings should be used.`]
  ]
});
IF.addCase('l2pc2', {
  title: [`兩位主動經理`, `Two active managers`],
  v: [
    ['p', `退休基金的基準夏普比率是 0.35，波幅 14%。候選經理：`, `A pension fund's benchmark has a Sharpe ratio of 0.35 and volatility of 14%. The candidate managers are:`],
    ['tbl', { head: [[``, ``], [`經理甲：選股`, `Manager A: stock picking`], [`經理乙：行業輪換`, `Manager B: sector rotation`]], rows: [[[`資訊係數`, `Information coefficient`], '0.04', '0.12'], [[`每年獨立決定`, `Independent decisions a year`], '225', '16'], [[`轉移係數`, `Transfer coefficient`], '0.70', '0.90'], [[`主動風險`, `Active risk`], '5.0%', '7.0%']] }],
    ['p', `經理甲說，如果把每月調整改為每兩星期調整，廣度會加倍，但新增決定大部分與原有決定高度相關。`, `Manager A says that rebalancing every two weeks instead of monthly would double breadth, though most of the new decisions would be highly correlated with the existing ones.`]
  ],
  qs: [
    [`經理甲的資訊比率最接近：`, `Manager A's information ratio is closest to:`, [[`0.60`, `0.60`], [`0.42`, `0.42`], [`0.11`, `0.11`]], 1, `0.70 × 0.04 × 15 = 0.42。`, `0.70 × 0.04 × 15 = 0.42.`],
    [`經理乙的預期主動回報最接近：`, `Manager B's expected active return is closest to:`, [[`3.4%`, `3.4%`], [`3.0%`, `3.0%`], [`2.1%`, `2.1%`]], 1, `IR = 0.90 × 0.12 × 4 = 0.432；× 7% = 3.0%。`, `IR is 0.90 × 0.12 × 4 = 0.432; × 7% = 3.0%.`],
    [`與經理甲配合時，最佳主動風險最接近：`, `With Manager A, optimal active risk is closest to:`, [[`5.0%`, `5.0%`], [`11.7%`, `11.7%`], [`16.8%`, `16.8%`]], 2, `0.42 ÷ 0.35 × 14% = 16.8%。`, `0.42 ÷ 0.35 × 14% = 16.8%.`],
    [`有關增加調整頻率，最準確的是：`, `On more frequent rebalancing, the most accurate view is that:`, [[`有效廣度增加會遠少於一倍`, `Effective breadth rises far less than twofold`], [`資訊比率會增加一倍`, `The information ratio will double`], [`轉移係數會上升至 1`, `The transfer coefficient will rise to 1`]], 0, `新決定並不獨立，而且成本上升。`, `The new decisions aren't independent, and costs rise.`]
  ]
});
IF.addCase('l2pc3', {
  title: [`選擇 ETF`, `Choosing an ETF`],
  v: [
    ['p', `投資顧問 Kei Tanaka 比較兩隻追蹤同一新興市場股票指數的 ETF：`, `Adviser Kei Tanaka compares two ETFs tracking the same emerging market equity index:`],
    ['tbl', { head: [[``, ``], 'ETF X', 'ETF Y'], rows: [[[`每年費用`, `Annual fee`], '0.12%', '0.45%'], [[`買賣差價`, `Bid–ask spread`], '0.30%', '0.06%'], [[`來回佣金`, `Round-trip commission`], '0.04%', '0.04%'], [[`持股方法`, `Replication`], [`代表性抽樣`, `Representative sampling`], [`完全複製`, `Full replication`]]] }],
    ['p', `客戶甲打算持有五年；客戶乙只打算持有一個月作戰術部署。今日美國收市時，ETF Y 較 NAV 有 0.8% 折讓，而相關市場早已收市，其後傳出不利消息。`, `Client A plans to hold for five years; client B for only one month as a tactical position. At today's US close ETF Y trades at a 0.8% discount to NAV; the underlying markets had long closed, and bad news came out afterwards.`]
  ],
  qs: [
    [`客戶甲選用 ETF X，持有期總成本最接近：`, `If client A uses ETF X, the total holding cost is closest to:`, [[`0.94%`, `0.94%`], [`0.60%`, `0.60%`], [`2.35%`, `2.35%`]], 0, `0.04 + 0.30 + 5 × 0.12 = 0.94%。`, `0.04 + 0.30 + 5 × 0.12 = 0.94%.`],
    [`客戶乙應選：`, `Client B should choose:`, [[`ETF X，因為費用較低`, `ETF X, for its lower fee`], [`ETF Y，因為總成本較低`, `ETF Y, for its lower total cost`], [`兩者成本相同`, `Either: the costs are the same`]], 1, `一個月：X 約 0.35%，Y 約 0.14%。`, `Over a month X costs about 0.35% and Y about 0.14%.`],
    [`ETF Y 折讓最可能的解釋是：`, `The best explanation of ETF Y's discount is:`, [[`基金費用過高`, `Its fee is too high`], [`授權參與者停止運作`, `Its APs have stopped operating`], [`NAV 使用過時的收市價`, `NAV uses stale closing prices`]], 2, `ETF 價格先反映新消息。`, `The ETF price reflects the news first.`],
    [`哪項最可能令 ETF X 的追蹤誤差高於 ETF Y？`, `What most likely gives ETF X a higher tracking error than ETF Y?`, [[`只持有部分成分股`, `Holding only some constituents`], [`每年費用較低`, `Its lower annual fee`], [`買賣差價較闊`, `Its wider bid–ask spread`]], 0, `抽樣令每日回報與指數有偏差。`, `Sampling makes daily returns stray from the index.`]
  ]
});
IF.addCase('l2pc4', {
  title: [`拆解一隻基金`, `Taking a fund apart`],
  v: [
    ['p', `分析員用 Carhart 四因子模型分析 Larkspur 基金。無風險利率 2%，基金去年回報 13.0%。`, `An analyst studies the Larkspur fund with the Carhart four-factor model. The risk-free rate is 2% and the fund returned 13.0% last year.`],
    ['tbl', { head: [[`因子`, `Factor`], [`因子回報`, `Factor return`], [`基金敏感度`, `Fund sensitivity`], [`基準敏感度`, `Benchmark sensitivity`]], rows: [['RMRF', '6.0%', '1.10', '1.00'], ['SMB', '2.5%', '0.60', '0.00'], ['HML', '−3.0%', '−0.50', '0.00'], ['WML', '4.0%', '0.20', '0.00']] }],
    ['p', `基金的主動因子風險是 18（%²），主動個別風險 7（%²）。基金經理聲稱：「我們的超額回報來自挑選個別股票。」`, `The fund's active factor risk is 18 (%²) and its active specific risk 7 (%²). The manager claims: "Our outperformance comes from picking individual stocks."`]
  ],
  qs: [
    [`模型所解釋的超額回報（高於無風險利率）最接近：`, `The excess return over the risk-free rate explained by the model is closest to:`, [[`7.4%`, `7.4%`], [`10.4%`, `10.4%`], [`12.4%`, `12.4%`]], 1, `6.6 + 1.5 + 1.5 + 0.8 = 10.4%。`, `6.6 + 1.5 + 1.5 + 0.8 = 10.4%.`],
    [`基金的阿爾法最接近：`, `The fund's alpha is closest to:`, [[`0.6%`, `0.6%`], [`2.6%`, `2.6%`], [`3.6%`, `3.6%`]], 0, `13.0 − 2.0 − 10.4 = 0.6%。`, `13.0 − 2.0 − 10.4 = 0.6%.`],
    [`基金的主動風險最接近：`, `The fund's active risk is closest to:`, [[`25.0%`, `25.0%`], [`6.9%`, `6.9%`], [`5.0%`, `5.0%`]], 2, `√(18 + 7) = 5.0%。`, `√(18 + 7) = 5.0%.`],
    [`經理的說法：`, `The manager's claim is:`, [[`不成立，72% 的主動風險來自因子`, `Doubtful: 72% of active variance is factor risk`], [`成立，因為阿爾法是正數`, `Sound: alpha is above zero`], [`成立，因為主動個別風險較高`, `Sound: specific risk is the larger part`]], 0, `18 ÷ 25 = 72%；超額回報大部分來自小型股、增長和動量傾斜。`, `18 ÷ 25 = 72%; most outperformance came from small-cap, growth and momentum tilts.`]
  ]
});
IF.addCase('l2pc5', {
  title: [`北岸資本的風險報告`, `Northshore Capital's risk report`],
  v: [
    ['p', `Northshore Capital 的 2 億元組合，每年預期回報 7.5%，波幅 15.8%（一年 250 個交易日）。風險主管 Amir Farouk 的報告包括：`, `Northshore Capital runs a $200 million portfolio with an expected return of 7.5% a year and volatility of 15.8% (250 trading days). Risk head Amir Farouk's report says:`],
    ['ul', [`參數法一日 5% VaR；歷史模擬法得出的數字是 420 萬元。`, `「超過 5% VaR 的日子，平均虧損 610 萬元。」`, `組合有 4,000 萬元債券，存續期 6、凸性 50。壓力情景是利率急升 2%。`, `組合持有大量沽出的期權。`], [`The parametric one-day 5% VaR; historical simulation gives $4.2 million.`, `"On days when the 5% VaR is exceeded, the average loss is $6.1 million."`, `The portfolio holds $40 million of bonds with duration 6 and convexity 50. The stress scenario is a 2% jump in rates.`, `The portfolio has large short option positions.`]]
  ],
  qs: [
    [`參數法一日 5% VaR 最接近：`, `The parametric one-day 5% VaR is closest to:`, [[`200 萬元`, `$2.0 million`], [`324 萬元`, `$3.24 million`], [`517 萬元`, `$5.17 million`]], 1, `每日 σ 1.0%、平均 0.03%；(1.65 − 0.03)% × 2 億 = 324 萬。`, `Daily σ is 1.0% and the mean 0.03%; (1.65 − 0.03)% × $200 million = $3.24 million.`],
    [`610 萬元這個數字是：`, `The $6.1 million figure is the:`, [[`條件 VaR`, `Conditional VaR`], [`增量 VaR`, `Incremental VaR`], [`相對 VaR`, `Relative VaR`]], 0, `超過 VaR 時的平均虧損。`, `The average loss beyond VaR.`],
    [`在壓力情景下，債券部分的虧損最接近：`, `In the stress scenario, the bonds lose about:`, [[`480 萬元`, `$4.8 million`], [`520 萬元`, `$5.2 million`], [`440 萬元`, `$4.4 million`]], 2, `−12% + ½ × 50 × 0.0004 = −11%；× 4,000 萬。`, `−12% + ½ × 50 × 0.0004 = −11%; × $40 million.`],
    [`歷史模擬的 VaR 高於參數法，最可能因為：`, `Historical VaR exceeds parametric VaR most likely because:`, [[`期權短倉和肥尾不符合常態`, `Short options and fat tails break normality`], [`歷史模擬永遠較高`, `Historical simulation is always higher`], [`參數法忽略了平均回報`, `The parametric method ignores the mean`]], 0, `沽出期權的損失遠大於常態假設。`, `Short option losses far exceed what normality implies.`]
  ]
});
IF.addCase('l2pc6', {
  title: [`一份漂亮的回測`, `A beautiful backtest`],
  v: [
    ['p', `量化分析員提交新策略的回測報告：`, `A quantitative analyst submits a backtest of a new strategy:`],
    ['ul', [`投資範圍：今日某大型股指數的成分股，測試期 2001 至 2025 年。`, `每年 12 月 31 日按該年全年盈利計算市盈率，並即日調整。`, `先後試過 60 組參數，報告表現最好的一組，t 值 2.3。`, `年化回報 14%，夏普比率 1.1；淨值曾由 180 跌至 117，其後升至 400。`, `另以多元常態分佈作蒙地卡羅模擬，結果相若。`], [`Universe: today's members of a large-cap index, tested from 2001 to 2025.`, `Each 31 December, P/E is computed on that full year's earnings and the portfolio rebalanced the same day.`, `Sixty parameter sets were tried and the best reported, with a t-statistic of 2.3.`, `Annualised return is 14% and the Sharpe ratio 1.1; portfolio value once fell from 180 to 117 before rising to 400.`, `A Monte Carlo simulation with a multivariate normal distribution gave similar results.`]]
  ],
  qs: [
    [`投資範圍的設定最直接造成：`, `The choice of universe most directly causes:`, [[`前視偏差`, `Look-ahead bias`], [`倖存者偏差`, `Survivorship bias`], [`時間差溢價`, `A timing premium`]], 1, `已被剔除的公司沒有計入。`, `Companies since removed are left out.`],
    [`每年 12 月 31 日的做法最直接造成：`, `The 31 December procedure most directly causes:`, [[`前視偏差`, `Look-ahead bias`], [`倖存者偏差`, `Survivorship bias`], [`數據窺探`, `Data snooping`]], 0, `當日全年業績尚未公布。`, `Full-year results aren't out that day.`],
    [`最大回撤最接近：`, `Maximum drawdown is closest to:`, [[`17%`, `17%`], [`71%`, `71%`], [`35%`, `35%`]], 2, `(180 − 117) ÷ 180 = 35%。`, `(180 − 117) ÷ 180 = 35%.`],
    [`最合適的下一步是：`, `The best next step is to:`, [[`用時點數據和較高 t 值要求重做，並試用肥尾分佈`, `Redo it on point-in-time data, a higher t hurdle and fat tails`], [`接受結果，因為蒙地卡羅模擬已證實策略有效`, `Accept it, since the Monte Carlo run confirmed the strategy`], [`再試 60 組參數，直至 t 值超過 3.0 便可以採用`, `Try sixty more parameter sets until the t-statistic tops 3.0`]], 0, `常態模擬不能修正偏差；再試更多參數只會加劇數據窺探。`, `A normal simulation can't fix the biases, and more trials worsen data snooping.`]
  ]
});
