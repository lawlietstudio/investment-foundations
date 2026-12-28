/* Mock exam item sets — CFA Level II · Equities. Original cases written for this site; not CFA Institute material. */
IF.addCase('l2eq1', {
  title: [`科林伍德集團：各部分的價值`, `Collingwood Group: the value of the parts`],
  v: [
    ['p', `Collingwood Group 有兩個業務：醫療影像和辦公室家具。分析員 Ana Duarte 收集到以下資料（百萬元）。集團有 8,000 萬股，股價 21 元，淨債務 420；總部成本每年 EBIT 計 15，以 10 倍資本化。`, `Collingwood Group has two businesses: medical imaging and office furniture. Analyst Ana Duarte has gathered the data below ($ million). The group has 80 million shares at $21 and net debt of 420; head office costs of 15 a year are capitalised at 10 times.`],
    ['tbl', { head: [[`業務`, `Business`], 'EBIT', [`同業 EV/EBIT`, `Peer EV/EBIT`]], rows: [[[`醫療影像`, `Medical imaging`], '110', '16'], [[`辦公室家具`, `Office furniture`], '90', '9']] }],
    ['p', `Duarte 認為集團的真正內在價值約為每股 23 元。傳聞指一間影像公司願意以高價收購影像業務，因為可以關閉重複的研發中心。`, `Duarte thinks the group's true intrinsic value is about $23 a share. An imaging company is rumoured to be willing to pay a high price for the imaging business because it could close duplicate research centres.`]
  ],
  qs: [
    [`按分類加總，每股價值最接近：`, `Sum-of-the-parts value per share is closest to:`, [[`25.0 元`, `$25.0`], [`26.9 元`, `$26.9`], [`32.1 元`, `$32.1`]], 0, `(1,760 + 810 − 150 − 420) ÷ 80 = 25.0。`, `(1,760 + 810 − 150 − 420) ÷ 80 = 25.0.`],
    [`相對於分類加總價值，集團折讓最接近：`, `Relative to sum-of-the-parts value, the conglomerate discount is closest to:`, [[`19%`, `19%`], [`9%`, `9%`], [`16%`, `16%`]], 2, `1 − 21 ÷ 25 = 16%。`, `1 − 21 ÷ 25 = 16%.`],
    [`如果真正內在價值是 23 元，以 25 元作估計值，估值誤差是：`, `If true intrinsic value is $23 and the estimate is $25, the valuation error is:`, [[`4 元`, `$4`], [`2 元`, `$2`], [`−2 元`, `−$2`]], 1, `估計值減真正價值 = 2；真正錯價亦是 2。`, `Estimate less true value is 2; true mispricing is also 2.`],
    [`傳聞中的買家願意支付的價格，反映的是：`, `The price the rumoured buyer would pay reflects:`, [[`投資價值`, `Investment value`], [`公允市值`, `Fair market value`], [`清盤價值`, `Liquidation value`]], 0, `包括該買家特有的協同效益。`, `It includes synergies specific to that buyer.`]
  ]
});
IF.addCase('l2eq2', {
  title: [`芬頓飲料：三個股息模型`, `Fenton Beverages: three dividend models`],
  v: [
    ['p', `Fenton Beverages 剛派發每股年度股息 1.60 元，股價 44 元，明年預期每股盈利 3.00 元，股本回報要求 9%。兩位分析員的假設如下：`, `Fenton Beverages has just paid an annual dividend of $1.60. The price is $44, next year's expected EPS $3.00 and the required return on equity 9%. Two analysts make these assumptions:`],
    ['ul', [`分析員甲：股息增長率由現時 12% 在 6 年內直線下降至 4%，之後不變。`, `分析員乙：股息首兩年增長 10%，之後永遠增長 5%。`], [`Analyst A: dividend growth falls in a straight line from 12% to 4% over 6 years, then stays there.`, `Analyst B: dividends grow 10% for two years, then 5% forever.`]],
    ['p', `公司淨利潤率 9%，資產周轉率 0.8，財務槓桿 2.0，派息比率 55%。`, `The company has a net margin of 9%, asset turnover of 0.8, financial leverage of 2.0 and a payout ratio of 55%.`]
  ],
  qs: [
    [`按分析員甲的假設，以 H 模型計算的價值最接近：`, `On Analyst A's assumptions, the H-model value is closest to:`, [[`33.3 元`, `$33.3`], [`41.0 元`, `$41.0`], [`48.6 元`, `$48.6`]], 1, `(1.664 + 1.60 × 3 × 8%) ÷ 5% = 40.96。`, `(1.664 + 1.60 × 3 × 8%) ÷ 5% = 40.96.`],
    [`按分析員乙的假設，價值最接近：`, `On Analyst B's assumptions, the value is closest to:`, [[`46.0 元`, `$46.0`], [`42.0 元`, `$42.0`], [`50.8 元`, `$50.8`]], 0, `D₁ 1.76、D₂ 1.936；終值 2.0328 ÷ 4% = 50.82；1.615 + 1.629 + 42.77 = 46.0。`, `D₁ is 1.76, D₂ 1.936 and terminal value 2.0328 ÷ 4% = 50.82; 1.615 + 1.629 + 42.77 = 46.0.`],
    [`股價之中，PVGO 所佔比例最接近：`, `PVGO as a share of the price is closest to:`, [[`76%`, `76%`], [`32%`, `32%`], [`24%`, `24%`]], 2, `44 − 3.00 ÷ 9% = 10.67；÷ 44 = 24%。`, `44 − 3.00 ÷ 9% = 10.67; ÷ 44 = 24%.`],
    [`公司的可持續增長率最接近：`, `The company's sustainable growth rate is closest to:`, [[`6.5%`, `6.5%`], [`7.9%`, `7.9%`], [`14.4%`, `14.4%`]], 0, `ROE = 9% × 0.8 × 2.0 = 14.4%；× 45% = 6.5%。`, `ROE is 9% × 0.8 × 2.0 = 14.4%; × 45% = 6.5%.`]
  ]
});
IF.addCase('l2eq3', {
  title: [`奧爾布賴特工具：自由現金流`, `Albright Tools: free cash flow`],
  v: [
    ['p', `Albright Tools 的年度資料如下（百萬元），稅率 25%：`, `Annual data for Albright Tools ($ million), with a 25% tax rate:`],
    ['tbl', { head: [[`項目`, `Item`], [`金額`, `Amount`]], rows: [[[`淨利潤`, `Net income`], '360'], [[`折舊`, `Depreciation`], '140'], [[`出售廠房收益（稅後，計入淨利潤）`, `After-tax gain on sale of a plant, in net income`], '20'], [[`利息支出`, `Interest expense`], '80'], [[`固定資本投資（已減出售所得）`, `Fixed capital investment, net of sale proceeds`], '210'], [[`營運資金投資`, `Working capital investment`], '30'], [[`淨借貸`, `Net borrowing`], '50']] }],
    ['p', `WACC 是 9%，股本回報要求 11%，長期增長率 4%。債務 1,200，多餘現金 100，股數 1.2 億股。公司計劃下年把股息增加三成。`, `WACC is 9%, the required return on equity 11% and long-run growth 4%. Debt is 1,200, excess cash 100 and there are 120 million shares. The company plans to raise its dividend by 30% next year.`]
  ],
  qs: [
    [`本年 FCFF 最接近：`, `This year's FCFF is closest to:`, [[`320`, `320`], [`300`, `300`], [`340`, `340`]], 1, `360 + 140 − 20 + 60 − 210 − 30 = 300。`, `360 + 140 − 20 + 60 − 210 − 30 = 300.`],
    [`本年 FCFE 最接近：`, `This year's FCFE is closest to:`, [[`350`, `350`], [`240`, `240`], [`290`, `290`]], 2, `300 − 60 + 50 = 290。`, `300 − 60 + 50 = 290.`],
    [`以單階段 FCFF 模型計算，每股價值最接近：`, `With a single-stage FCFF model, value per share is closest to:`, [[`42.8 元`, `$42.8`], [`52.0 元`, `$52.0`], [`40.8 元`, `$40.8`]], 0, `300 × 1.04 ÷ 5% = 6,240；(6,240 + 100 − 1,200) ÷ 120 = 42.8。`, `300 × 1.04 ÷ 5% = 6,240; (6,240 + 100 − 1,200) ÷ 120 = 42.8.`],
    [`增加股息對下年 FCFE 的影響是：`, `The dividend increase will affect next year's FCFE by:`, [[`減少三成`, `Cutting it by 30%`], [`沒有影響`, `Having no effect on it`], [`提高三成`, `Raising it by 30%`]], 1, `股息是 FCFE 的用途，不是組成部分。`, `A dividend is a use of FCFE, not a component.`]
  ]
});
IF.addCase('l2eq4', {
  title: [`三間水泥公司`, `Three cement companies`],
  v: [
    ['p', `Henrik Lund 比較三間水泥公司（百萬元，每股數字除外）。水泥業屬周期性行業，現時正處於周期低谷。`, `Henrik Lund compares three cement companies ($ million except per share). Cement is cyclical and the industry is at the bottom of its cycle.`],
    ['tbl', { head: [[``, ``], 'Arvo', 'Brix', 'Cela'], rows: [[[`市值`, `Market value`], '2,000', '1,500', '3,000'], [[`債務`, `Debt`], '400', '1,300', '600'], [[`現金`, `Cash`], '100', '80', '200'], ['EBITDA', '260', '340', '400'], [[`現時市盈率`, `Current P/E`], '25', '12.5', '50']] }],
    ['p', `Arvo 股價 40 元，每股帳面值 32 元，周期平均 ROE 10%，股本回報要求 9%，長期增長率 4%。`, `Arvo trades at $40 with book value per share of $32, a cycle-average ROE of 10%, a required return on equity of 9% and long-run growth of 4%.`]
  ],
  qs: [
    [`Arvo 的常態化市盈率最接近：`, `Arvo's normalised P/E is closest to:`, [[`12.5`, `12.5`], [`25.0`, `25.0`], [`10.0`, `10.0`]], 0, `常態化 EPS = 10% × 32 = 3.20；40 ÷ 3.20 = 12.5。`, `Normalised EPS is 10% × 32 = 3.20; 40 ÷ 3.20 = 12.5.`],
    [`按 EV/EBITDA，最便宜的是：`, `On EV/EBITDA, the cheapest is:`, [[`Arvo`, `Arvo`], [`Brix`, `Brix`], [`Cela`, `Cela`]], 1, `Arvo 8.85、Brix 8.0、Cela 8.5。`, `Arvo is 8.85, Brix 8.0 and Cela 8.5.`],
    [`三間公司現時市盈率的調和平均最接近：`, `The harmonic mean of the three current P/Es is closest to:`, [[`29.2`, `29.2`], [`25.0`, `25.0`], [`21.4`, `21.4`]], 2, `3 ÷ (0.04 + 0.08 + 0.02) = 21.4。`, `3 ÷ (0.04 + 0.08 + 0.02) = 21.4.`],
    [`以周期平均 ROE 計算，Arvo 的合理市帳率與市場市帳率比較，結論是：`, `Comparing Arvo's justified P/B, using average ROE, with its market P/B suggests it is:`, [[`被高估`, `Overvalued`], [`被低估`, `Undervalued`], [`定價合理`, `Fairly valued`]], 0, `合理 (10 − 4) ÷ (9 − 4) = 1.20；市場 40 ÷ 32 = 1.25，略為偏高。`, `Justified is (10 − 4) ÷ (9 − 4) = 1.20; the market pays 40 ÷ 32 = 1.25, slightly dear.`]
  ]
});
IF.addCase('l2eq5', {
  title: [`維爾納保險：剩餘收益`, `Werner Insurance: residual income`],
  v: [
    ['p', `Priya Raman 用剩餘收益模型評估 Werner Insurance。每股帳面值 50 元，股本回報要求 10%。她的兩年預測如下：`, `Priya Raman values Werner Insurance with a residual income model. Book value per share is $50 and the required return on equity 10%. Her two-year forecast is:`],
    ['tbl', { head: [[`每股（元）`, `Per share ($)`], [`第 1 年`, `Year 1`], [`第 2 年`, `Year 2`]], rows: [['EPS', '7.00', '7.40'], [[`股息`, `Dividends`], '3.00', '3.40']] }],
    ['p', `她假設第 2 年之後剩餘收益逐步遞減，持續因子是 0.70。她亦發現，公司把大額債券未實現虧損直接計入其他全面收益，沒有經過損益表。`, `She assumes residual income fades after Year 2 with a persistence factor of 0.70. She also finds that large unrealised losses on bonds went straight to other comprehensive income, bypassing the income statement.`]
  ],
  qs: [
    [`第 2 年的剩餘收益最接近：`, `Residual income in Year 2 is closest to:`, [[`2.40`, `2.40`], [`2.00`, `2.00`], [`1.70`, `1.70`]], 1, `期初帳面值 54；7.40 − 5.40 = 2.00。`, `Opening book value is 54; 7.40 − 5.40 = 2.00.`],
    [`以第 2 年剩餘收益計算，第 1 年末的持續剩餘收益價值最接近：`, `The value at the end of Year 1 of continuing residual income, starting with Year 2, is closest to:`, [[`20.0`, `20.0`], [`1.8`, `1.8`], [`5.0`, `5.0`]], 2, `2.00 ÷ (1 + 0.10 − 0.70) = 5.0，已包括第 2 年。`, `2.00 ÷ (1 + 0.10 − 0.70) = 5.0, which includes Year 2.`],
    [`每股內在價值最接近：`, `Intrinsic value per share is closest to:`, [[`56.4 元`, `$56.4`], [`58.0 元`, `$58.0`], [`53.5 元`, `$53.5`]], 0, `50 + (2.00 + 5.0) ÷ 1.10 = 56.4；第 1 年 RI 是 7 − 5 = 2。`, `50 + (2.00 + 5.0) ÷ 1.10 = 56.4; Year 1 RI is 7 − 5 = 2.`],
    [`有關未實現虧損，最準確的是：`, `Which is most accurate about the unrealised losses?`, [[`令本年度淨利潤偏低`, `They understate net income this year`], [`違反乾淨盈餘，或推高 ROE`, `They break clean surplus and may flatter ROE`], [`不影響每股帳面值`, `They have no effect on book value`]], 1, `虧損減少權益但沒有減少利潤，ROE 因而被推高。`, `Losses cut equity but not profit, pushing ROE up.`]
  ]
});
IF.addCase('l2eq6', {
  title: [`出售霍爾登精密零件`, `Selling Holden Precision Parts`],
  v: [
    ['p', `創辦人打算出售 Holden Precision Parts。顧問收集到以下資料（千元）：`, `The founder wants to sell Holden Precision Parts. An adviser has the following data ($ thousand):`],
    ['tbl', { head: [[`項目`, `Item`], [`數值`, `Value`]], rows: [[[`帳面 EBITDA`, `Reported EBITDA`], '6,000'], [[`創辦人薪酬 ／ 市價`, `Founder’s pay / market rate`], '1,200 / 500'], [[`向創辦人租廠租金 ／ 市價`, `Rent paid to founder / market rate`], '300 / 600'], [[`下年常態化 FCFF`, `Next year’s normalised FCFF`], '3,600'], [[`債務`, `Debt`], '6,000']] }],
    ['p', `目標公司的 WACC 是 16%，長期增長 4%；一間上市公司有意收購，其 WACC 是 9%。控制權溢價估計為 25%，缺乏流通性折讓 20%。創辦人的姐姐持有 15% 股權，想知道自己的股份值多少。`, `The target's WACC is 16% with long-run growth of 4%; an interested listed buyer has a WACC of 9%. The control premium is estimated at 25% and the marketability discount at 20%. The founder's sister owns 15% and wants to know what her shares are worth.`]
  ],
  qs: [
    [`常態化 EBITDA 最接近：`, `Normalised EBITDA is closest to:`, [[`7,000`, `7,000`], [`5,600`, `5,600`], [`6,400`, `6,400`]], 2, `6,000 + 700 − 300 = 6,400。`, `6,000 + 700 − 300 = 6,400.`],
    [`以資本化現金流法計算，控制權基礎的股權價值最接近：`, `By the capitalised cash flow method, equity on a control basis is worth about:`, [[`24,000`, `24,000`], [`30,000`, `30,000`], [`66,000`, `66,000`]], 0, `3,600 ÷ 12% − 6,000 = 24,000；用目標公司的 WACC。`, `3,600 ÷ 12% − 6,000 = 24,000, using the target's WACC.`],
    [`姐姐的 15% 股權價值最接近：`, `The sister's 15% stake is worth about:`, [[`3,600`, `3,600`], [`2,304`, `2,304`], [`2,160`, `2,160`]], 1, `控制權折讓 20%；3,600 × 0.80 × 0.80 = 2,304。`, `The control discount is 20%; 3,600 × 0.80 × 0.80 = 2,304.`],
    [`如果顧問改用上市同業的交易倍數估計姐姐的股權，應該：`, `If the adviser instead starts from listed peers' trading multiples for the sister's stake, they should:`, [[`只扣流通性折讓`, `Deduct only the marketability discount`], [`兩項折讓都扣`, `Deduct both of the two discounts`], [`加上控制權溢價`, `Add on the control premium`]], 0, `上市股價已是少數股權價值，不用再扣控制權折讓。`, `Listed prices are already minority values, so no control discount is needed.`]
  ]
});
