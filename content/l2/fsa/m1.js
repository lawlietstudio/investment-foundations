/* CFA Level II · Financial Statement Analysis · LM1 — Intercorporate Investments (original content) */
IF.addModule({
  id: 'l2fsa1',
  intro: [
    `公司持有其他公司的證券，可以是純投資、可以有重大影響力，也可以是全面控制。影響力不同，會計方法就不同，同一筆投資可以令收入、利潤率和槓桿看來完全不一樣。本單元說明各種方法和它們對比率的影響。`,
    `A company may hold another's securities as a pure investment, with significant influence, or with full control. The degree of influence decides the accounting, and the same stake can make revenue, margins and leverage look completely different. This module covers each method and its effect on ratios.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`按影響力分類；金融資產`, `Classifying by influence; financial assets`],
      blocks: [
        ['tbl', { head: [[`影響力`, `Influence`], [`一般持股`, `Typical stake`], [`會計方法`, `Accounting`]], rows: [
          [[`沒有重大影響`, `No significant influence`], [`低於 20%`, `Below 20%`], [`金融資產：公允值或攤銷成本`, `Financial asset: fair value or amortised cost`]],
          [[`重大影響（聯營公司）`, `Significant influence (associate)`], [`20% 至 50%`, `20% to 50%`], [`權益法`, `Equity method`]],
          [[`共同控制（合營公司）`, `Joint control (joint venture)`], [`按合約安排`, `By contract`], [`權益法`, `Equity method`]],
          [[`控制（附屬公司）`, `Control (subsidiary)`], [`高於 50%`, `Above 50%`], [`收購法，全面合併`, `Acquisition method, full consolidation`]]] }],
        ['p', `百分比只是指引，真正的標準是影響力。持股 15% 但有董事會席位並參與決策，可以是重大影響；持股 45% 而其他股東極度分散，也可以構成控制。`, `The percentages are only guides; influence is what counts. A 15% stake with a board seat and a say in policy can be significant influence, and 45% with very scattered other holders can amount to control.`],
        ['h3', `金融資產的分類`, `Classifying financial assets`],
        ['ul', [`<b>攤銷成本</b>：債務工具，業務模式是收取合約現金流，而且現金流只有本金和利息。`, `<b>公允值計入其他全面收益（FVOCI）</b>：債務工具，既收取現金流亦會出售；出售時累計收益轉入損益。IFRS 亦容許把非交易用途的股票選入此類，但收益<b>永不</b>轉入損益。`, `<b>公允值計入損益（FVPL）</b>：其餘全部，包括衍生工具和交易用途資產。`],
               [`<b>Amortised cost</b>: debt held to collect contractual cash flows that are solely principal and interest.`, `<b>Fair value through other comprehensive income (FVOCI)</b>: debt held both to collect and to sell; cumulative gains move to profit or loss on sale. IFRS also lets non-trading equities be placed here, but their gains <b>never</b> go to profit or loss.`, `<b>Fair value through profit or loss (FVPL)</b>: everything else, including derivatives and trading assets.`]],
        ['p', `US GAAP 對債務證券的名稱是持有至到期、可供出售和交易用途，處理方法大致相同；股票一般以公允值計入損益，沒有 FVOCI 選項。IFRS 只在業務模式改變時，才容許債務工具重新分類，而且不可追溯。`, `US GAAP names debt securities held-to-maturity, available-for-sale and trading, with broadly similar treatment; equities generally go through profit or loss, with no FVOCI choice. IFRS lets debt be reclassified only when the business model changes, and only prospectively.`],
        ['ex', `例子：同一隻債券，三種利潤`, `Example: one bond, three profits`, `公司以面值 1,000 萬元買入票息 5% 的債券，年末公允值是 1,030 萬。攤銷成本：利潤 50 萬。FVOCI：利潤 50 萬，另有 30 萬計入其他全面收益。FVPL：利潤 80 萬。現金流完全相同。`, `A company buys a 5% bond at its par of $10 million, worth $10.3 million at year end. At amortised cost, profit is $500,000. Under FVOCI, profit is $500,000 with $300,000 in OCI. Under FVPL, profit is $800,000. The cash flows are identical.`],
        ['key', `先判斷影響力，再決定方法。金融資產按業務模式和現金流特徵分類；FVPL 令利潤最波動。`, `Judge influence first, then pick the method. Financial assets are classified by business model and cash flow type; FVPL makes profit the most volatile.`]
      ]
    },
    {
      id: 'l2',
      title: [`權益法`, `The equity method`],
      blocks: [
        ['p', `聯營公司和合營公司用權益法，稱為「一行合併」：資產負債表只有一行投資，損益表只有一行應佔利潤。投資先以成本入帳，之後加上應佔利潤，減去收到的股息。`, `Associates and joint ventures use the equity method, a "one-line consolidation": one line on the balance sheet and one in the income statement. The investment starts at cost, rises with the share of profits and falls with dividends received.`],
        ['p', `收購價高於應佔淨資產帳面值的差額，先分配至公允值高於帳面值的可辨認資產（例如物業設備），餘額是商譽。分配至設備的部分要折舊，令權益收益減少；商譽包含在投資帳面值內，不攤銷。`, `Any price above the share of book net assets is first assigned to identifiable assets whose fair value exceeds book, such as PP&amp;E, and the rest is goodwill. The PP&amp;E part is depreciated, cutting equity income; goodwill stays inside the carrying amount and isn't amortised.`],
        ['ex', `例子：第一年的權益法`, `Example: year one under the equity method`, `甲公司以 500 買入乙公司 30%。乙的淨資產帳面值 1,200，設備公允值高 200，剩餘年期 10 年。差額 = 500 − 360 = 140，其中 60 屬設備，80 是商譽。乙全年淨利潤 150，派息 50。權益收益 = 30% × 150 − 60 ÷ 10 = 39。年末帳面值 = 500 + 39 − 15 = 524。`, `Company A pays 500 for 30% of B. B's book net assets are 1,200 and its equipment is worth 200 more than book, with 10 years left. The excess is 500 − 360 = 140: 60 for equipment and 80 goodwill. B earns 150 and pays dividends of 50. Equity income is 30% × 150 − 60 ÷ 10 = 39, and the year-end carrying amount 500 + 39 − 15 = 524.`],
        ['w', 'eqmeth', {}],
        ['p', `投資者與聯營公司之間的交易，未實現利潤要按持股比率抵銷，直至貨品賣給第三者。如果投資帳面值跌至零，便停止使用權益法。減值方面，IFRS 有減值跡象時，比較帳面值與可收回金額；US GAAP 看公允值下跌是否非暫時性。IFRS 容許回撥減值，US GAAP 則不容許。`, `Unrealised profits on trades between investor and associate are eliminated in proportion to the stake until the goods are sold on. If the carrying amount falls to zero, the equity method stops. For impairment, IFRS compares carrying and recoverable amounts when there are signs of loss; US GAAP asks whether a fall in fair value is other than temporary. IFRS allows reversals; US GAAP does not.`],
        ['warn', `權益收益並非現金。上例的權益收益是 39，實際收到的現金只有 15。評估現金流質素時，要留意未分派的部分。`, `Equity income isn't cash. In the example it is 39, but only 15 was received. Watch the undistributed part when judging cash flow quality.`],
        ['key', `年末帳面值 = 期初 + 應佔利潤 − 差額折舊 − 股息。權益法令淨利潤率看來較高，因為聯營公司的收入沒有入帳。`, `Closing amount = opening + share of profit − excess depreciation − dividends. The equity method flatters net margin, because the associate's revenue isn't reported.`]
      ]
    },
    {
      id: 'l3',
      title: [`企業合併、商譽和對比率的影響`, `Business combinations, goodwill and ratios`],
      blocks: [
        ['p', `取得控制權後用<b>收購法</b>：被收購公司的全部可辨認資產和負債以公允值入帳，即使持股不足 100%，亦全數合併，另列<b>非控制性權益</b>（NCI）。收購成本即時列作費用；或有代價以公允值計入收購價。`, `Once control is gained, use the <b>acquisition method</b>: all identifiable assets and liabilities come in at fair value, 100% of them even when less than 100% is owned, with <b>non-controlling interest</b> (NCI) shown separately. Deal costs are expensed at once, and contingent consideration is included at fair value.`],
        ['tbl', { head: [[``, ``], [`完全商譽`, `Full goodwill`], [`部分商譽`, `Partial goodwill`]], rows: [
          [[`NCI 的計量`, `NCI measured at`], [`公允值`, `Fair value`], [`應佔可辨認淨資產`, `Share of identifiable net assets`]],
          [[`準則`, `Standard`], [`US GAAP 必須；IFRS 可選`, `Required by US GAAP; allowed by IFRS`], [`只限 IFRS`, `IFRS only`]],
          [[`結果`, `Result`], [`資產和權益較高，ROA 和 ROE 較低`, `Higher assets and equity, lower ROA and ROE`], [`資產和權益較低，ROA 和 ROE 較高`, `Lower assets and equity, higher ROA and ROE`]]] }],
        ['ex', `例子：計算商譽`, `Example: working out goodwill`, `以 800 收購 80% 股權；可辨認淨資產公允值 750，NCI 公允值 200。完全商譽 = 800 + 200 − 750 = 250，NCI 是 200。部分商譽 = 800 − 80% × 750 = 200，NCI 是 20% × 750 = 150。`, `Pay 800 for 80%; identifiable net assets are worth 750 and NCI 200. Full goodwill = 800 + 200 − 750 = 250 with NCI of 200. Partial goodwill = 800 − 80% × 750 = 200 with NCI of 20% × 750 = 150.`],
        ['p', `商譽不攤銷，但每年最少作一次減值測試。IFRS 在現金產生單位層面，比較帳面值與可收回金額；US GAAP 在報告單位層面，比較帳面值與公允值。減值虧損不可回撥。購入價低於可辨認淨資產公允值，稱為廉價收購，差額即時計入損益。`, `Goodwill isn't amortised but is tested for impairment at least yearly: under IFRS by comparing a cash-generating unit's carrying and recoverable amounts, under US GAAP by comparing a reporting unit's carrying amount and fair value. Losses can't be reversed. Paying less than the fair value of net assets is a bargain purchase, and the gain goes straight to profit.`],
        ['h3', `特殊目的實體和可變利益實體`, `Special purpose and variable interest entities`],
        ['p', `公司可以設立特殊目的實體，例如持有證券化的應收帳款。即使沒有多數投票權，只要能主導重要活動並承受大部分得失，IFRS 就要求合併；US GAAP 稱之為可變利益實體（VIE），由<b>主要受益人</b>合併。證券化如果被合併，應收帳款和負債都會留在帳上。`, `A company may set up a special purpose entity, for example to hold securitised receivables. Even without a majority of votes, IFRS requires consolidation if the company directs the key activities and bears most of the gains and losses; US GAAP calls it a variable interest entity (VIE), consolidated by the <b>primary beneficiary</b>. A consolidated securitisation keeps both the receivables and the debt on the balance sheet.`],
        ['h3', `方法對比率的影響`, `How the method changes ratios`],
        ['tbl', { head: [[``, ``], [`權益法`, `Equity method`], [`全面合併`, `Consolidation`]], rows: [
          [[`收入、費用`, `Revenue, expenses`], [`較低`, `Lower`], [`較高`, `Higher`]],
          [[`淨利潤（歸屬母公司）`, `Net income to the parent`], [`相同`, `Same`], [`相同`, `Same`]],
          [[`淨利潤率`, `Net margin`], [`較高`, `Higher`], [`較低`, `Lower`]],
          [[`總資產、總負債`, `Total assets and liabilities`], [`較低`, `Lower`], [`較高`, `Higher`]],
          [[`負債權益比率`, `Debt-to-equity`], [`較低`, `Lower`], [`通常較高`, `Usually higher`]],
          ['ROA', [`較高`, `Higher`], [`較低`, `Lower`]]] }],
        ['key', `控制就要 100% 合併。US GAAP 必須用完全商譽，IFRS 可選部分商譽。權益法的利潤率、ROA 和槓桿看來較好，比較公司時要調整。`, `Control means consolidating 100%. US GAAP requires full goodwill; IFRS allows partial. The equity method flatters margins, ROA and leverage, so adjust before comparing companies.`]
      ]
    }
  ],
  quiz: [
    [`公司持有另一公司 18% 股權，並委任兩名董事參與制定政策。最合適的會計方法是？`, `A company owns 18% of another and appoints two directors who help set policy. Which method is most appropriate?`, [[`公允值計入損益`, `Fair value through profit or loss`], [`權益法`, `Equity method`], [`收購法`, `Acquisition method`]], 1, `有重大影響，即使低於 20% 亦用權益法。`, `There is significant influence, so the equity method applies even below 20%.`],
    [`以 400 買入 25% 股權，全年應佔利潤 30，差額折舊 4，收到股息 10。年末投資帳面值是多少？`, `A 25% stake costs 400. The share of profit is 30, excess depreciation 4 and dividends received 10. What is the closing carrying amount?`, [[`416`, `416`], [`426`, `426`], [`436`, `436`]], 0, `400 + 30 − 4 − 10 = 416。`, `400 + 30 − 4 − 10 = 416.`],
    [`以 600 收購 75%，可辨認淨資產公允值 640，NCI 公允值 200。完全商譽是多少？`, `Paying 600 for 75%, with identifiable net assets worth 640 and NCI worth 200, gives full goodwill of:`, [[`120`, `120`], [`140`, `140`], [`160`, `160`]], 2, `600 + 200 − 640 = 160；部分商譽是 600 − 480 = 120。`, `600 + 200 − 640 = 160; partial goodwill would be 600 − 480 = 120.`],
    [`與完全商譽比較，部分商譽會令 ROA 怎樣？`, `Compared with full goodwill, what does partial goodwill do to ROA?`, [[`較低`, `Makes it lower`], [`較高`, `Makes it higher`], [`沒有分別`, `Makes no difference`]], 1, `總資產較低，利潤相同。`, `Total assets are lower while profit is the same.`],
    [`由權益法改為全面合併，歸屬母公司的淨利潤一般會怎樣？`, `Moving from the equity method to consolidation, net income attributable to the parent generally:`, [[`不變`, `Stays the same`], [`上升`, `Rises`], [`下跌`, `Falls`]], 0, `兩個方法都只把應佔利潤歸給母公司；改變的是收入、資產和負債的規模。`, `Both give the parent only its share of profit; what changes is the size of revenue, assets and liabilities.`],
    [`IFRS 之下，非交易用途的股票選入 FVOCI 後出售，累計收益會怎樣？`, `Under IFRS a non-trading equity elected into FVOCI is sold. What happens to its cumulative gain?`, [[`出售時轉入損益`, `It moves to profit or loss`], [`用來減少商譽`, `It reduces goodwill`], [`留在權益，不轉回`, `It stays in equity`]], 2, `股票的 FVOCI 收益永不轉回；債務工具則會。`, `FVOCI gains on equities are never recycled; those on debt are.`],
    [`美國公司並無投票權，但主導一個實體的重要活動並承受大部分虧損。它應該怎樣？`, `A US company has no votes but directs an entity's key activities and bears most of its losses. What should it do?`, [[`以成本入帳`, `Carry it at cost`], [`以主要受益人身分合併`, `Consolidate as primary beneficiary`], [`只在附註披露`, `Only disclose it in the notes`]], 1, `該實體是 VIE。`, `The entity is a VIE.`],
    [`聯營公司派發股息時，投資者的帳目怎樣改變？`, `What happens in the investor's books when an associate pays a dividend?`, [[`投資帳面值減少`, `The investment's carrying amount falls`], [`確認股息收入`, `Dividend income is recognised`], [`商譽增加`, `Goodwill increases`]], 0, `股息是收回部分投資，並非收入。`, `The dividend is a return of part of the investment, not income.`]
  ],
  terms: [
    [`權益法`, `Equity method`, `投資按應佔利潤增加、按股息減少的一行式會計方法。`, `One-line accounting where the investment rises with the share of profit and falls with dividends.`],
    [`收購法`, `Acquisition method`, `取得控制權時，以公允值合併全部資產和負債。`, `Consolidating all assets and liabilities at fair value on gaining control.`],
    [`非控制性權益`, `Non-controlling interest (NCI)`, `附屬公司中不屬母公司的權益。`, `The part of a subsidiary's equity not owned by the parent.`],
    [`完全商譽`, `Full goodwill`, `以整間公司公允值減可辨認淨資產公允值計算的商譽。`, `Goodwill based on the whole company's fair value less its identifiable net assets.`],
    [`部分商譽`, `Partial goodwill`, `只計母公司應佔部分的商譽，僅 IFRS 容許。`, `Goodwill for the parent's share only, allowed only by IFRS.`],
    [`可變利益實體`, `Variable interest entity (VIE)`, `控制權並非由投票權決定的實體，由主要受益人合併。`, `An entity whose control doesn't rest on votes, consolidated by its primary beneficiary.`]
  ]
});
