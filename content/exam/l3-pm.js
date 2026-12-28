/* Mock exam item sets — CFA Level III · Performance Measurement. Original cases written for this site; not CFA Institute material. */
IF.addCase('l3pm1', {
  title: [`Alder 退休基金的年度檢討`, `Alder Pension Fund's annual review`],
  v: [
    ['p', `Alder 退休基金的股票經理去年表現如下：`, `Last year's results for the Alder Pension Fund's equity manager:`],
    ['tbl', { head: [[`行業`, `Sector`], [`組合比重`, `Portfolio weight`], [`基準比重`, `Benchmark weight`], [`組合回報`, `Portfolio return`], [`基準回報`, `Benchmark return`]], rows: [[[`工業`, `Industrials`], '50%', '30%', '9%', '10%'], [[`醫療`, `Health care`], '50%', '70%', '8%', '5%']] }],
    ['p', `整體市場指數回報 7.5%。另一位對沖基金經理不提供持倉和交易資料。Alder 以同儕中位數作為該基金的基準。股票經理的阿爾法是 1.8%，非系統風險 4.5%。`, `The broad market index returned 7.5%. A hedge fund manager gives no holdings or trades, and Alder benchmarks that fund to its peer median. The equity manager's alpha is 1.8% and nonsystematic risk 4.5%.`]
  ],
  qs: [
    [`股票經理的配置效應總和最接近：`, `The manager's total allocation effect is closest to:`, [[`1.0%`, `1.0%`], [`2.0%`, `2.0%`], [`0.7%`, `0.7%`]], 0, `基準 6.5%；0.2 × 3.5 + (−0.2) × (−1.5) = 1.0%。`, `The benchmark returned 6.5%; 0.2 × 3.5 + (−0.2) × (−1.5) = 1.0%.`],
    [`股票基準的風格回報（S）是：`, `The style return (S) of the equity benchmark is:`, [[`+2.0%`, `+2.0%`], [`−1.0%`, `−1.0%`], [`+1.0%`, `+1.0%`]], 1, `S = B − M = 6.5 − 7.5。`, `S = B − M = 6.5 − 7.5.`],
    [`對沖基金最可行的歸因方法是：`, `The feasible attribution method for the hedge fund is:`, [[`持倉為本`, `Holdings-based`], [`交易為本`, `Transactions-based`], [`回報為本`, `Returns-based`]], 2, `只有回報資料。`, `Only returns are available.`],
    [`股票經理的評估比率是：`, `The equity manager's appraisal ratio is:`, [[`0.40`, `0.40`], [`2.50`, `2.50`], [`0.24`, `0.24`]], 0, `1.8 ÷ 4.5。`, `1.8 ÷ 4.5.`]
  ]
});
IF.addCase('l3pm2', {
  title: [`挑選新興市場經理`, `Choosing an emerging markets manager`],
  v: [
    ['p', `Sorrel 大學比較兩位新興市場股票經理：`, `Sorrel University compares two emerging market equity managers:`],
    ['tbl', { head: [[``, ``], [`經理 P`, `Manager P`], [`經理 Q`, `Manager Q`]], rows: [[[`升市／跌市捕獲率`, `Up / down capture`], '95% / 80%', '125% / 130%'], [[`最大回撤`, `Maximum drawdown`], '−24%', '−47%'], [[`三年主動回報`, `Three-year active return`], '+0.6%', '+3.9%'], [[`託管`, `Custody`], [`獨立銀行`, `Independent bank`], [`自行保管`, `Self-custody`]], [[`收費`, `Fee`], [`固定 0.60%`, `Flat 0.60%`], [`0.40% + 25% × (主動回報 − 0.40%)，只加不減`, `0.40% + 25% × (active return − 0.40%), no downside`]]] }],
    ['p', `委員會主席提議聘用 Q，「因為三年回報不會騙人」，並建議由他先發言，然後其他人表態。`, `The committee chair wants to hire Q "because three-year returns don't lie", and suggests that he speak first and the others then give their views.`]
  ],
  qs: [
    [`哪位經理的回報特徵屬凸性？`, `Which manager's return profile is convex?`, [[`只有 Q`, `Only Q`], [`只有 P`, `Only P`], [`兩者皆是`, `Both`]], 1, `95 ÷ 80 = 1.19；Q 是 0.96。`, `95 ÷ 80 = 1.19; Q's ratio is 0.96.`],
    [`主動回報 3.9% 時，Q 的費用最接近：`, `With an active return of 3.9%, Q's fee is closest to:`, [[`0.98%`, `0.98%`], [`1.38%`, `1.38%`], [`1.28%`, `1.28%`]], 2, `0.40 + 0.25 × 3.5 = 1.275%。`, `0.40 + 0.25 × 3.5 = 1.275%.`],
    [`有關 Q，最嚴重的營運問題是：`, `The most serious operational concern about Q is:`, [[`自行保管資產`, `Self-custody of assets`], [`收取業績費`, `Charging a performance fee`], [`投資新興市場`, `Investing in emerging markets`]], 0, `缺乏獨立託管是重大紅旗。`, `Lack of independent custody is a major red flag.`],
    [`主席的會議安排最可能造成：`, `The chair's plan for the meeting most likely leads to:`, [[`第二類錯誤`, `A Type II error`], [`群體思維`, `Groupthink`], [`粉飾櫥窗`, `Window dressing`]], 1, `其他成員傾向附和。`, `Others tend to fall in line.`]
  ]
});
IF.addCase('l3pm3', {
  title: [`Falcon Ridge 聲稱合規`, `Falcon Ridge claims compliance`],
  v: [
    ['p', `Falcon Ridge 投資首次準備聲稱符合 GIPS，合規主任檢視以下事項：`, `Falcon Ridge Investments is about to claim GIPS compliance for the first time. Its compliance officer reviews:`],
    ['ul', [`「環球股票」組合群有三個組合，期初市值 500、300、200 百萬元，本月回報 2%、−1%、4%。`, `客戶 Ellis 書面要求把授權由環球股票改為環球平衡；經理打算把它由環球股票組合群轉往平衡組合群，並保留它以往在環球股票組合群的紀錄。`, `一個收費帳戶因規定七成資產須為客戶指定股票，被列為非全權委託。`, `去年由 Lyra 公司挖角的整個債券團隊帶同全部紀錄和流程加入，中間相隔八個月沒有管理資產。公司想把 Lyra 的業績與現時業績連結。`], [`The global equity composite has three portfolios starting at $500, $300 and $200 million, returning 2%, −1% and 4% this month.`, `Client Ellis has asked in writing to change its mandate from global equity to global balanced; the manager plans to move it to the balanced composite and leave its past record in the global equity composite.`, `A fee-paying account that must hold 70% in stocks named by the client is classed as non-discretionary.`, `The whole bond team hired from Lyra last year brought all records and process, but eight months passed without managing assets. The firm wants to link Lyra's record to its own.`]]
  ],
  qs: [
    [`環球股票組合群本月回報是：`, `The global equity composite's return this month is:`, [[`1.67%`, `1.67%`], [`1.50%`, `1.50%`], [`2.00%`, `2.00%`]], 1, `（10 − 3 + 8）÷ 1,000。`, `(10 − 3 + 8) ÷ 1,000.`],
    [`有關 Ellis 帳戶的處理：`, `The treatment of the Ellis account is:`, [[`正確`, `Correct`], [`錯誤，紀錄應一併轉移`, `Wrong: its history should move too`], [`錯誤，不可轉換組合群`, `Wrong: switching is never allowed`]], 0, `有書面授權改變，歷史留在原組合群。`, `The mandate change is documented and history stays put.`],
    [`把該收費帳戶列為非全權委託：`, `Classing the fee-paying account as non-discretionary is:`, [[`錯誤，收費帳戶必須納入`, `Wrong: fee-paying accounts must be included`], [`錯誤，應由客戶決定`, `Wrong: the client should decide`], [`合理，限制嚴重妨礙策略`, `Reasonable: limits hinder the strategy`]], 2, `經理不能落實策略。`, `The manager can't carry out the strategy.`],
    [`Lyra 的業績：`, `Lyra's record:`, [[`不可連結，因為有中斷`, `Can't be linked, because of the break`], [`可以連結，因為團隊完整`, `Can be linked, as the team is intact`], [`完全不可展示`, `Can't be shown at all`]], 0, `有中斷便只可分開展示。`, `With a break it may only be shown separately.`]
  ]
});
