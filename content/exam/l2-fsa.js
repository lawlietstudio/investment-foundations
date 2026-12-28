/* Mock exam item sets — CFA Level II · Financial Statement Analysis. Original cases written for this site; not CFA Institute material. */
IF.addCase('l2fsa1', {
  title: [`鹿港工業：兩項投資`, `Lukang Industries: two investments`],
  v: [
    ['p', `Lukang Industries 按 IFRS 編製報表。年初，公司作出兩項投資（單位：百萬元）：`, `Lukang Industries reports under IFRS. At the start of the year it made two investments ($ million):`],
    ['ul', [`<b>Corvid 公司</b>：以 220 買入 25% 股權，並取得一個董事席位。Corvid 的可辨認淨資產帳面值是 640，其中設備的公允值比帳面值高 80，剩餘年期 8 年。Corvid 全年淨利潤 100，派息 40。`, `<b>Plover 公司</b>：以 540 買入 60% 股權。Plover 的可辨認淨資產公允值是 700，非控制性權益的公允值是 340。`],
      [`<b>Corvid</b>: 25% bought for 220, with a board seat. Corvid's identifiable net assets have a book value of 640; its equipment is worth 80 more than book, with 8 years of life left. Corvid earned 100 and paid dividends of 40.`, `<b>Plover</b>: 60% bought for 540. Plover's identifiable net assets have a fair value of 700, and the non-controlling interest a fair value of 340.`]],
    ['p', `財務總監想選擇令 ROA 看來最高的商譽計算方法。`, `The CFO wants the goodwill method that makes ROA look highest.`]
  ],
  qs: [
    [`Corvid 投資為 Lukang 帶來的權益收益最接近：`, `Lukang's equity income from Corvid is closest to:`, [[`10.0`, `10.0`], [`22.5`, `22.5`], [`25.0`, `25.0`]], 1, `25% × 100 − (25% × 80) ÷ 8 = 22.5。`, `25% × 100 − (25% × 80) ÷ 8 = 22.5.`],
    [`Corvid 投資的年末帳面值最接近：`, `The closing carrying amount of the Corvid investment is closest to:`, [[`232.5`, `232.5`], [`242.5`, `242.5`], [`235.0`, `235.0`]], 0, `220 + 22.5 − 10 = 232.5。`, `220 + 22.5 − 10 = 232.5.`],
    [`Plover 的部分商譽最接近：`, `Partial goodwill on Plover is closest to:`, [[`180`, `180`], [`0`, `0`], [`120`, `120`]], 2, `540 − 60% × 700 = 120；完全商譽是 540 + 340 − 700 = 180。`, `540 − 60% × 700 = 120; full goodwill is 540 + 340 − 700 = 180.`],
    [`要令 ROA 看來最高，財務總監應選擇：`, `To make ROA look highest, the CFO should choose:`, [[`完全商譽`, `Full goodwill`], [`部分商譽`, `Partial goodwill`], [`兩者沒有分別`, `Either: they are the same`]], 1, `部分商譽的總資產較低，IFRS 容許選用。`, `Partial goodwill gives lower total assets, and IFRS allows it.`]
  ]
});
IF.addCase('l2fsa2', {
  title: [`碧湖軟件：獎勵和退休金`, `Blue Lake Software: awards and pensions`],
  v: [
    ['p', `Blue Lake Software 按 IFRS 編製報表。附註資料如下：`, `Blue Lake Software reports under IFRS. The notes show:`],
    ['ul', [`年初授予 300 萬個 RSU，授予日股價 36 元，三年平均歸屬為費用。年末股價是 45 元。`, `另有 400 萬份期權，行使價 30 元，每份平均未確認費用 3 元。全年平均股價 44 元。`, `自由現金流 2.40 億元，已加回股份獎勵費用 0.90 億元。`],
      [`3 million RSUs granted at the start of the year at a share price of $36, expensed evenly over three years. The closing share price is $45.`, `4 million options with a $30 exercise price and average unrecognised cost of $3 each. The average share price was $44.`, `Free cash flow of $240 million, after adding back $90 million of share-based pay.`]],
    ['tbl', { head: [[`界定福利計劃（百萬元）`, `Defined benefit plan ($ million)`], [`年初`, `Opening`]], rows: [[[`福利責任`, `Obligation`], '500'], [[`計劃資產`, `Plan assets`], '420'], [[`服務成本`, `Service cost`], '24'], [[`折現率`, `Discount rate`], '5%'], [[`資產實際回報`, `Actual return on assets`], '35']] }]
  ],
  qs: [
    [`今年的 RSU 費用最接近：`, `This year's RSU expense is closest to:`, [[`3,600 萬元`, `$36 million`], [`4,500 萬元`, `$45 million`], [`1.08 億元`, `$108 million`]], 0, `300 萬 × 36 ÷ 3；之後的股價不影響費用。`, `3 million × $36 ÷ 3; later prices don't matter.`],
    [`期權令攤薄股數增加，最接近：`, `The options raise the diluted share count by about:`, [[`127 萬`, `1.27 million`], [`400 萬`, `4.00 million`], [`100 萬`, `1.00 million`]], 2, `4 − 4 × (30 + 3) ÷ 44 = 1.0 百萬。`, `4 − 4 × (30 + 3) ÷ 44 = 1.0 million.`],
    [`計入損益的退休金成本最接近：`, `The pension cost in profit or loss is closest to:`, [[`1,400 萬元`, `$14 million`], [`2,800 萬元`, `$28 million`], [`4,900 萬元`, `$49 million`]], 1, `24 + 5% × (500 − 420) = 28；實際回報的差額計入 OCI。`, `24 + 5% × (500 − 420) = 28; the return difference goes to OCI.`],
    [`分析員以自由現金流 2.40 億元作 DCF，並假設股數不變。估值最可能：`, `An analyst runs a DCF on the $240 million of free cash flow with a constant share count. The value is most likely:`, [[`被高估`, `Overstated`], [`被低估`, `Understated`], [`合理`, `Fair`]], 0, `股份獎勵的成本沒有在現金流或股數反映。`, `The cost of share awards is in neither the cash flow nor the share count.`]
  ]
});
IF.addCase('l2fsa3', {
  title: [`賽寧集團：兩間附屬公司`, `Saining Group: two subsidiaries`],
  v: [
    ['p', `Saining Group 以美元呈報，按 IFRS 編製報表。它有兩間附屬公司：`, `Saining Group presents in US dollars under IFRS. It has two subsidiaries:`],
    ['ul', [`<b>甲公司</b>（波蘭）：貨品在當地生產和銷售，以茲羅提定價，向當地銀行借款。`, `<b>乙公司</b>（墨西哥）：只為母公司組裝零件，以美元定價，資金全由母公司提供。它的貨幣性負債多於貨幣性資產。`], [`<b>Subsidiary A</b> (Poland): makes and sells locally, prices in zloty and borrows from local banks.`, `<b>Subsidiary B</b> (Mexico): only assembles parts for the parent, prices in dollars and is funded wholly by the parent. Its monetary liabilities exceed its monetary assets.`]],
    ['tbl', { head: [[`甲公司（百萬茲羅提）`, `Subsidiary A (PLN million)`], [`數值`, `Value`]], rows: [[[`年初淨資產`, `Opening net assets`], '600'], [[`淨利潤`, `Net income`], '80'], [[`股息`, `Dividends`], '0'], [[`USD/PLN 年初／平均／年末`, `USD/PLN opening / average / closing`], '0.260 / 0.250 / 0.240']] }],
    ['p', `年內墨西哥披索兌美元亦貶值。集團報告收入增長 7%，其中收購貢獻 6%，匯率影響 −3%。`, `The Mexican peso also fell against the dollar during the year. The group reported 7% revenue growth, with 6% from acquisitions and −3% from currency.`]
  ],
  qs: [
    [`甲公司和乙公司最合適的折算方法分別是：`, `The most appropriate translation methods for A and B are:`, [[`現行匯率法；時態法`, `Current rate; temporal`], [`時態法；現行匯率法`, `Temporal; current rate`], [`兩者都用現行匯率法`, `Current rate for both`]], 0, `甲的功能貨幣是茲羅提；乙的功能貨幣是美元。`, `A's functional currency is the zloty; B's is the dollar.`],
    [`甲公司本年的折算調整（百萬美元）最接近：`, `A's translation adjustment for the year ($ million) is closest to:`, [[`−13.6`, `−13.6`], [`−12.0`, `−12.0`], [`−12.8`, `−12.8`]], 2, `680 × 0.240 − 600 × 0.260 − 80 × 0.250 = 163.2 − 156 − 20 = −12.8。`, `680 × 0.240 − 600 × 0.260 − 80 × 0.250 = 163.2 − 156 − 20 = −12.8.`],
    [`披索貶值對乙公司折算結果的影響是：`, `The effect of the weaker peso on translating B is:`, [[`計入權益的虧損`, `A loss in equity`], [`計入損益的收益`, `A gain in profit or loss`], [`計入損益的虧損`, `A loss in profit or loss`]], 1, `淨貨幣性負債敞口在當地貨幣貶值時得益，時態法計入損益。`, `A net monetary liability exposure gains when the local currency falls, and the temporal method takes it to profit.`],
    [`集團的有機收入增長是：`, `The group's organic revenue growth is:`, [[`4%`, `4%`], [`1%`, `1%`], [`10%`, `10%`]], 0, `7 − 6 + 3 = 4%。`, `7 − 6 + 3 = 4%.`]
  ]
});
IF.addCase('l2fsa4', {
  title: [`海灣儲蓄銀行和灰石保險`, `Harbour Savings Bank and Greystone Insurance`],
  v: [
    ['p', `信貸分析員 Priya Raman 正評估一間銀行和一間財險公司。海灣儲蓄銀行的資料（百萬元）：`, `Priya Raman, a credit analyst, is assessing a bank and a P&amp;C insurer. Data for Harbour Savings Bank ($ million):`],
    ['tbl', { head: [[``, ``], [`去年`, `Last year`], [`今年`, `This year`]], rows: [
      [[`CET1 資本`, `CET1 capital`], '96', '99'], [[`風險加權資產`, `Risk-weighted assets`], '960', '1,100'], [[`高質素流動資產`, `High-quality liquid assets`], '150', '126'], [[`30 日壓力淨流出`, `30-day stressed net outflow`], '120', '120'], [[`不良貸款`, `Non-performing loans`], '40', '70'], [[`貸款虧損準備`, `Allowance for loan losses`], '48', '56'], [[`淨利潤`, `Net income`], '30', '34']] }],
    ['p', `灰石保險今年的已賺保費是 800，承保保費淨額 840，賠款及理賠費用 584，承保費用 252。過去四年，公司每年都要向上修訂往年的賠款準備金。`, `Greystone Insurance earned premiums of 800, wrote net premiums of 840, and had claims and claims expense of 584 and underwriting expense of 252. In each of the past four years it has raised its prior-year loss reserves.`]
  ],
  qs: [
    [`海灣儲蓄銀行今年的 CET1 比率和 LCR 是：`, `Harbour's CET1 ratio and LCR this year are:`, [[`10.0%；125%`, `10.0%; 125%`], [`9.0%；105%`, `9.0%; 105%`], [`9.0%；95%`, `9.0%; 95%`]], 1, `99 ÷ 1,100 = 9.0%；126 ÷ 120 = 105%。兩者都高於最低要求，但在轉差。`, `99 ÷ 1,100 = 9.0%; 126 ÷ 120 = 105%. Both exceed the minimums but are getting worse.`],
    [`如果撥備覆蓋率維持去年水平，今年的準備要增加（百萬元）：`, `To keep last year's allowance coverage, this year's allowance would need another ($ million):`, [[`8`, `8`], [`14`, `14`], [`28`, `28`]], 2, `去年 48 ÷ 40 = 120%；今年需要 84，現有 56，差 28，足以抹去大部分利潤。`, `Last year's 48 ÷ 40 = 120% would need 84 against 56 now, a gap of 28 that would erase most of the profit.`],
    [`灰石保險的綜合成本率最接近：`, `Greystone's combined ratio is closest to:`, [[`103%`, `103%`], [`100%`, `100%`], [`97%`, `97%`]], 0, `584 ÷ 800 = 73%；252 ÷ 840 = 30%；合共 103%，承保虧損。`, `584 ÷ 800 = 73% plus 252 ÷ 840 = 30% gives 103%, an underwriting loss.`],
    [`灰石保險的準備金紀錄最可能顯示：`, `Greystone's reserve history most likely shows that:`, [[`過往利潤被低估`, `Past profits were understated`], [`過往利潤被高估`, `Past profits were overstated`], [`投資組合年期過長`, `Its investments are too long-dated`]], 1, `準備金一向偏低，賠款費用延後確認。`, `Reserves were regularly too low, so claims expense was delayed.`]
  ]
});
IF.addCase('l2fsa5', {
  title: [`維特拉零售：盈利是否可信？`, `Vittera Retail: can the earnings be trusted?`],
  v: [
    ['p', `Vittera Retail 連續 12 季剛好比市場預期高 1 分錢。分析員 Tomas Lindqvist 整理了以下資料（百萬元）：`, `Vittera Retail has beaten forecasts by exactly one cent for 12 straight quarters. Tomas Lindqvist, an analyst, gathers these figures ($ million):`],
    ['tbl', { head: [[``, ``], [`去年`, `Last year`], [`今年`, `This year`]], rows: [[[`收入`, `Revenue`], '2,000', '2,160'], [[`應收帳款`, `Receivables`], '200', '270'], [[`營運淨資產`, `Net operating assets`], '1,000', '1,180'], [[`淨利潤`, `Net income`], '110', '125'], ['CFO', '118', '96'], [[`M 分數`, `M-score`], '−2.30', '−1.55'], [[`Z 分數`, `Z-score`], '3.2', '2.6']] }],
    ['p', `附註顯示，今年 CFO 包括出售應收帳款所得 30。公司亦把店舖設備的折舊年期由 8 年延長至 12 年。`, `The notes show this year's CFO includes 30 from selling receivables. The company also extended the depreciation life of store equipment from 8 to 12 years.`]
  ],
  qs: [
    [`今年的資產負債表應計比率最接近：`, `This year's balance sheet accruals ratio is closest to:`, [[`15.3%`, `15.3%`], [`18.0%`, `18.0%`], [`16.5%`, `16.5%`]], 2, `180 ÷ 1,090 = 16.5%。`, `180 ÷ 1,090 = 16.5%.`],
    [`M 分數的變化最合適的解讀是：`, `The best reading of the change in the M-score is that:`, [[`操縱盈利的可能性已升至警戒水平`, `Manipulation risk is now at a warning level`], [`操縱盈利的可能性下降`, `Manipulation has become less likely`], [`公司即將破產`, `The company is about to go bankrupt`]], 0, `由低於 −1.78 升至 −1.55，高於界線。`, `It has moved from below −1.78 to −1.55, above the cutoff.`],
    [`剔除出售應收帳款後，今年 CFO 與淨利潤之比最接近：`, `Without the receivables sale, this year's CFO to net income is closest to:`, [[`0.77`, `0.77`], [`0.53`, `0.53`], [`1.07`, `1.07`]], 1, `(96 − 30) ÷ 125 = 0.53，去年是 1.07。`, `(96 − 30) ÷ 125 = 0.53, against 1.07 last year.`],
    [`延長折舊年期對今年報表的影響是：`, `The longer depreciation life affects this year's statements by:`, [[`提高利潤，現金流不受影響`, `Raising profit but not cash flow`], [`提高利潤和營運現金流`, `Raising both profit and CFO`], [`降低利潤和資產`, `Lowering profit and assets`]], 0, `折舊減少令利潤上升，但折舊並非現金項目。`, `Lower depreciation lifts profit, but it isn't a cash item.`]
  ]
});
IF.addCase('l2fsa6', {
  title: [`歐里安控股：剝開表面`, `Orian Holdings: beneath the surface`],
  v: [
    ['p', `Orian Holdings 有飲料和包裝兩個分部，並持有上市聯營公司 Delta 的 30% 股權。資料如下（百萬元）：`, `Orian Holdings has two segments, Drinks and Packaging, and owns 30% of Delta, a listed associate. The figures are ($ million):`],
    ['tbl', { head: [[`分部`, `Segment`], [`資產`, `Assets`], 'EBIT', [`資本開支`, `Capex`]], rows: [[[`飲料`, `Drinks`], '900', '162', '45'], [[`包裝`, `Packaging`], '600', '48', '75']] }],
    ['ul', [`淨利潤 140，其中 35 來自 Delta；收入 1,750。`, `Orian 市值 2,900；所持 Delta 股份市值 800。`, `報告債務 600，EBITDA 280。另有表外證券化應收帳款 90，公司仍承擔信用虧損；退休金資金不足 66。`],
      [`Net income is 140, of which 35 comes from Delta; revenue is 1,750.`, `Orian's market value is 2,900; its Delta stake is worth 800.`, `Reported debt is 600 and EBITDA 280. Off the balance sheet are 90 of securitised receivables on which it still bears credit losses, and the pension plan has a shortfall of 66.`]]
  ],
  qs: [
    [`核心業務（不計 Delta）的淨利潤率最接近：`, `The core net margin, excluding Delta, is closest to:`, [[`6.0%`, `6.0%`], [`8.0%`, `8.0%`], [`10.0%`, `10.0%`]], 0, `(140 − 35) ÷ 1,750 = 6.0%。`, `(140 − 35) ÷ 1,750 = 6.0%.`],
    [`關於資本配置，最合適的結論是：`, `The best conclusion about capital allocation is that:`, [[`資金集中在回報較高的飲料`, `Money goes to Drinks, with higher returns`], [`兩個分部的比率相同`, `Both segments have equal ratios`], [`資金偏向回報較低的包裝`, `Money favours Packaging, with lower returns`]], 2, `包裝回報 8%，比率 = 62.5% ÷ 40% = 1.56；飲料回報 18%，比率 0.63。`, `Packaging earns 8% with a ratio of 62.5% ÷ 40% = 1.56; Drinks earns 18% with 0.63.`],
    [`核心業務的隱含市盈率最接近：`, `The core business's implied P/E is closest to:`, [[`20.7`, `20.7`], [`20.0`, `20.0`], [`15.0`, `15.0`]], 1, `(2,900 − 800) ÷ 105 = 20.0 倍。`, `(2,900 − 800) ÷ 105 = 20.0.`],
    [`調整後的債務 ÷ EBITDA 最接近：`, `Adjusted debt ÷ EBITDA is closest to:`, [[`2.1`, `2.1`], [`2.5`, `2.5`], [`2.7`, `2.7`]], 2, `(600 + 90 + 66) ÷ 280 = 2.7 倍。`, `(600 + 90 + 66) ÷ 280 = 2.7.`]
  ]
});
