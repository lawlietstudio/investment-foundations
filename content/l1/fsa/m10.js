/* CFA Level I · Financial Statement Analysis · LM10 — Financial Reporting Quality (original content) */
IF.addModule({
  id: 'fsa10',
  intro: [
    `同一套準則容許很多選擇和估計，所以兩間經濟情況相同的公司，可以報告出很不同的數字。本單元說明財務報告質素和盈利質素的分別、由最好到最差的質素光譜，介紹令低質素報告出現的條件和約束它的機制，最後列出常見的警號和操縱手法。`,
    `Accounting standards leave room for many choices and estimates, so two companies in the same economic position can report very different numbers. This module separates financial reporting quality from earnings quality, sets out the spectrum from best to worst, covers the conditions that breed low-quality reporting and the mechanisms that restrain it, and lists common warning signs and techniques.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`報告質素的光譜`, `The spectrum of reporting quality`],
      blocks: [
        ['p', `財務報告質素（financial reporting quality）是指報告的資料是否有助作出決定，即是否符合準則、相關和如實反映。盈利質素（earnings quality，或稱業績質素）是指報告的盈利本身是否可以持續，以及回報是否足夠。高質素的報告可以如實反映很差的業績；但低質素的報告，令人無法判斷業績的真正質素。`,
              `Financial reporting quality is whether the information reported is useful for decisions: compliant, relevant and faithfully represented. Earnings quality is whether the reported earnings themselves are sustainable and provide an adequate return. High-quality reporting can faithfully show poor results; low-quality reporting makes it impossible to judge the results at all.`],
        ['tbl', {
          head: [[`由好至差`, `From best to worst`], [`特點`, `Features`]],
          rows: [
            [[`1. 符合準則、有助決定，盈利可持續而且足夠`, `1. Compliant and decision-useful, with sustainable, adequate earnings`], [`最高質素的報告和盈利`, `The highest quality of both reporting and earnings`]],
            [[`2. 符合準則、有助決定，但盈利質素低`, `2. Compliant and decision-useful, but low earnings quality`], [`如實反映，但業績不可持續或回報不足`, `Faithful, but the results are not sustainable or returns are inadequate`]],
            [[`3. 符合準則，但選擇有偏差`, `3. Compliant, but biased choices`], [`在容許範圍內偏向激進或保守`, `Within the rules but leaning aggressive or conservative`]],
            [[`4. 符合準則，但有盈利管理`, `4. Compliant, but with earnings management`], [`為達到目標而刻意選擇會計方法或改變真實交易，例如延遲必要的支出`, `Deliberate accounting or real choices to hit targets, such as delaying necessary spending`]],
            [[`5. 不符合準則`, `5. Departures from the standards`], [`數字不能用來判斷業績，甚至無法與其他公司比較`, `Numbers cannot be used to judge results or compared with others`]],
            [[`6. 虛構交易`, `6. Fictitious transactions`], [`偽造收入或資產，屬欺詐`, `Invented revenue or assets: fraud`]]
          ]
        }],
        ['p', `偏差可以有兩個方向。激進的會計（aggressive accounting）令本期的利潤或財務狀況看來較好，例如提早確認收入、延長資產的可用年期。保守的會計（conservative accounting）令本期的數字較差，例如過度計提撥備；它看似謹慎，但同樣是偏差，而且多計的撥備可以在日後「釋放」，製造利潤（俗稱「餅乾罐」儲備，cookie jar reserves）。`,
              `Bias can run either way. Aggressive accounting makes current profit or financial position look better, such as recognising revenue early or lengthening asset lives. Conservative accounting makes current numbers look worse, such as over-provisioning; it looks prudent, but it is still bias, and excess provisions can be "released" later to manufacture profit ("cookie jar reserves").`],
        ['w', 'sort', {
          cats: [[`激進`, `Aggressive`], [`保守`, `Conservative`]],
          items: [
            { t: [`把設備的估計可用年期由 5 年延長至 8 年`, `Lengthening equipment lives from 5 to 8 years`], c: 0, x: [`每年折舊減少，本期利潤提高。`, `Lower annual depreciation lifts current profit.`] },
            { t: [`在業績好的一年大幅提高保養撥備`, `Sharply raising the warranty provision in a strong year`], c: 1, x: [`本期利潤降低，多出的撥備日後可以釋放。`, `It cuts current profit, and the excess can be released later.`] },
            { t: [`把客戶尚未要求交付的貨品記作銷售`, `Booking sales for goods the customer has not asked to receive`], c: 0, x: [`提早確認收入。`, `Revenue is recognised early.`] },
            { t: [`把可以資本化的開發支出全部列作開支`, `Expensing all development costs that could be capitalised`], c: 1, x: [`本期開支較高、資產較低。`, `Current expense is higher and assets lower.`] }
          ]
        }],
        ['key', `報告質素是資料是否有助決定，盈利質素是盈利是否可持續和足夠。質素光譜由符合準則而盈利可持續，一直到虛構交易。激進和保守的會計都是偏差，保守的撥備可以在日後釋放來製造利潤。`,
                `Reporting quality is whether information is decision-useful; earnings quality is whether earnings are sustainable and adequate. The spectrum runs from compliant reporting of sustainable earnings to fictitious transactions. Aggressive and conservative accounting are both bias, and conservative reserves can be released later to create profit.`]
      ]
    },
    {
      id: 'l2',
      title: [`誘因、機會和約束機制`, `Motives, opportunities and discipline`],
      blocks: [
        ['p', `低質素的報告和欺詐通常同時具備三個條件（欺詐三角，fraud triangle）：`, `Low-quality reporting and fraud usually need three conditions together (the fraud triangle):`],
        ['ul', [`<b>誘因或壓力</b>：達到分析員的預測或管理層的指引、避免違反貸款契約條款、取得與業績掛鈎的獎金、維持股價以便集資或收購，或者保住職位。`,
                `<b>機會</b>：內部監控薄弱、董事會和審計委員會監督不足，或者準則要求大量判斷，令偏差難以被發現。`,
                `<b>自我合理化</b>：管理層說服自己這樣做是可以接受的，例如「只是暫時的，下一季就會追回」。`],
               [`<b>Motive or pressure</b>: meeting analysts' forecasts or guidance, avoiding a covenant breach, earning performance bonuses, propping up the share price for a raise or deal, or keeping one's job.`,
                `<b>Opportunity</b>: weak internal controls, poor board and audit committee oversight, or standards needing so much judgement that bias is hard to detect.`,
                `<b>Rationalisation</b>: management convincing itself it is acceptable, such as "it's only temporary; we'll catch up next quarter".`]],
        ['h3', `約束機制`, `Discipline`],
        ['tbl', {
          head: [[`機制`, `Mechanism`], [`作用`, `How it helps`]],
          rows: [
            [[`市場`, `Markets`], [`報告不可信的公司，融資成本較高`, `Firms with untrustworthy reporting pay more for capital`]],
            [[`監管機構`, `Regulators`], [`訂立披露規定、審閱文件，並對違規者執法`, `Set disclosure rules, review filings and enforce against violators`]],
            [[`核數師`, `Auditors`], [`獨立審計，提供合理保證`, `Independent audits giving reasonable assurance`]],
            [[`私人合約`, `Private contracts`], [`債權人和投資者以契約條款要求可靠的資料`, `Lenders and investors require reliable information through covenants`]],
            [[`董事會和審計委員會`, `Board and audit committee`], [`監督管理層、內部監控和核數師`, `Oversee management, internal controls and the auditor`]]
          ]
        }],
        ['h3', `非公認會計原則指標`, `Non-GAAP measures`],
        ['p', `很多公司在準則規定的數字以外，另外公佈「經調整盈利」或「經調整 EBITDA」等指標，通常剔除重組費用、減值和股份薪酬等項目。這些指標可能有助理解業績，但也可能被用來把真實的成本排除。監管機構一般要求公司同時列示最接近的準則數字並提供對帳；IFRS 18 由 2027 年起要求在附註中解釋和對帳管理層自訂的業績指標，並納入審計範圍。`,
              `Many companies publish measures beyond the standards, such as "adjusted earnings" or "adjusted EBITDA", usually excluding restructuring, impairments and share-based pay. They can aid understanding, but can also be used to strip out real costs. Regulators generally require the nearest standard measure to be shown alongside, with a reconciliation; from 2027, IFRS 18 requires management-defined performance measures to be explained and reconciled in the notes, within the scope of the audit.`],
        ['ca', `加拿大的 National Instrument 52-112 規管發行人披露非公認會計原則指標：公司要清楚標示這些指標，同時以不低於它們的顯著程度列示最接近的準則數字，並提供對帳和解釋。`,
               `In Canada, National Instrument 52-112 governs non-GAAP measures: issuers must label them clearly, present the most directly comparable standard measure with no less prominence, and provide a reconciliation and explanation.`],
        ['key', `欺詐三角：誘因、機會和自我合理化。市場、監管機構、核數師、私人合約和董事會約束管理層。非公認會計原則指標要與準則數字對帳，並留意被剔除的是否真實的經常性成本。`,
                `The fraud triangle: motive, opportunity and rationalisation. Markets, regulators, auditors, private contracts and boards restrain management. Non-GAAP measures must be reconciled to standard figures, and analysts should check whether the items stripped out are real, recurring costs.`]
      ]
    },
    {
      id: 'l3',
      title: [`警號和常見手法`, `Warning signs and common techniques`],
      blocks: [
        ['tbl', {
          head: [[`範疇`, `Area`], [`警號`, `Warning signs`]],
          rows: [
            [[`收入`, `Revenue`], [`應收帳款增長遠快於收入（應收帳款日數上升）；季末大量出貨給分銷商（塞貨，channel stuffing）；「開單後代存」（bill-and-hold）的銷售；由淨額改為總額確認收入`, `Receivables growing much faster than revenue (rising DSO); heavy quarter-end shipments to distributors (channel stuffing); bill-and-hold sales; switching from net to gross revenue`]],
            [[`存貨`, `Inventory`], [`存貨增長快於銷售（存貨周轉日數上升）；LIFO 清算`, `Inventory growing faster than sales (rising days of inventory); LIFO liquidations`]],
            [[`開支和資產`, `Expenses and assets`], [`把經營開支資本化；延長資產的可用年期或提高剩餘價值；減少呆帳準備或保養撥備；遞延稅項資產的估值準備被釋放`, `Capitalising operating costs; longer asset lives or higher residual values; lower allowances or warranty provisions; release of a valuation allowance`]],
            [[`現金流`, `Cash flow`], [`經營現金流長期低於淨利潤；以出售應收帳款或延遲付款推高經營現金流；把經營支出歸入投資活動`, `Operating cash flow persistently below net income; boosting it by selling receivables or paying late; classifying operating outflows as investing`]],
            [[`其他`, `Other`], [`每年都有「一次性」費用；大額關聯交易；經常更換核數師或財務總監；延遲提交報告；盈利總是剛好達到預測`, `"One-off" charges every year; large related-party deals; frequent changes of auditor or CFO; late filings; earnings that always just meet forecasts`]]
          ]
        }],
        ['ex', `例子：應收帳款的警號`, `Example: a receivables warning sign`,
              `一間公司的收入由 1,000 增至 1,100（增長 10%），應收帳款卻由 150 增至 210（增長 40%）。應收帳款日數由 150 ÷ 1,000 × 365 = 54.8 日升至 210 ÷ 1,100 × 365 = 69.7 日。可能的原因包括放寬信貸條件來推高銷售、提早確認收入，或客戶付款能力轉差。分析員應查看附註和管理層的解釋，並比較同業。`,
              `A company's revenue rose from 1,000 to 1,100 (10%), but receivables jumped from 150 to 210 (40%). DSO went from 150 ÷ 1,000 × 365 = 54.8 days to 210 ÷ 1,100 × 365 = 69.7 days. Possible causes include looser credit to push sales, early revenue recognition, or customers struggling to pay. The analyst should check the notes and management's explanation and compare with peers.`],
        ['p', `一個簡單的檢查是比較淨利潤和經營現金流：兩者的差額是應計項目（accruals）。應計項目佔資產的比例越大、越持續，盈利質素通常越低，因為利潤較依賴估計而不是現金。另一種手法是在業績已經很差的年份一次過作出大額減值或重組費用（「洗大澡」），令日後的利潤較易改善。`,
              `A simple check compares net income with operating cash flow: the difference is accruals. The larger and more persistent the accruals relative to assets, the lower earnings quality tends to be, since profit relies more on estimates than on cash. Another technique is taking huge write-downs or restructuring charges in an already bad year (a "big bath"), making later profits easier to improve.`],
        ['dev', `你可以把這些警號寫成自動篩選：每季計算應收帳款日數、存貨周轉日數和經營現金流 ÷ 淨利潤的變化，標示偏離同業或歷史範圍的公司。篩選只能找出值得細看的公司，結論仍要靠閱讀附註和管理層的解釋。`,
                `You could code these warning signs into a screen: each quarter, compute changes in DSO, days of inventory and operating cash flow ÷ net income, and flag companies outside their peer or historical range. A screen only finds companies worth a closer look; the conclusions still come from reading the notes and management's explanations.`],
        ['key', `常見警號包括應收帳款和存貨增長快於銷售、開支資本化、估計改變、經營現金流長期低於淨利潤、每年的「一次性」費用和頻繁更換核數師。應計項目越大，盈利質素通常越低。`,
                `Common warning signs include receivables and inventory outgrowing sales, capitalised expenses, changed estimates, operating cash flow persistently below net income, recurring "one-off" charges and frequent auditor changes. The larger the accruals, the lower earnings quality tends to be.`]
      ]
    }
  ],
  quiz: [
    [`「財務報告質素」與「盈利質素」有甚麼分別？`, `How does financial reporting quality differ from earnings quality?`,
      [[`前者看資料是否有用，後者看盈利能否持續`, `One is useful information; the other, lasting earnings`], [`兩者是同一個概念的不同叫法`, `They are two names for exactly the same idea`], [`前者只用於銀行，後者用於其他公司`, `One is for banks only; the other, for all other firms`]], 0,
      `高質素的報告可以如實反映很差的業績。`, `High-quality reporting can faithfully show poor results.`],
    [`在質素光譜中，哪一項的質素最低？`, `Which is lowest on the quality spectrum?`,
      [[`保守的會計選擇`, `Conservative accounting choices`], [`盈利管理`, `Earnings management`], [`虛構交易`, `Fictitious transactions`]], 2,
      `虛構交易屬欺詐，位於光譜的最底部。`, `Fictitious transactions are fraud, at the very bottom.`],
    [`在業績好的年份過度計提撥備，日後再釋放，稱為甚麼？`, `Over-provisioning in good years to release later is called…`,
      [[`洗大澡`, `a big bath`], [`餅乾罐儲備`, `cookie jar reserves`], [`塞貨`, `channel stuffing`]], 1,
      `保守的撥備可以在日後釋放來製造利潤。`, `Conservative reserves can later be released to create profit.`],
    [`欺詐三角的三個元素是甚麼？`, `What are the three elements of the fraud triangle?`,
      [[`誘因、機會和自我合理化`, `Motive, opportunity and rationalisation`], [`收入、開支和資產`, `Revenue, expenses and assets`], [`審計、監管和市場`, `Audit, regulation and markets`]], 0,
      `三者同時存在時，低質素報告和欺詐最容易出現。`, `Low quality and fraud are likeliest when all three are present.`],
    [`收入增長 5%，應收帳款增長 30%。這最可能是甚麼警號？`, `Revenue grows 5% while receivables grow 30%. What is this most likely a warning sign of?`,
      [[`存貨管理過於保守，存貨太少`, `Overly cautious, too-thin inventory levels`], [`債務過高，利息負擔沉重`, `Excessive debt and a heavy interest burden`], [`收入可能被提早或放寬信貸確認`, `Revenue booked early or on loose credit`]], 2,
      `應收帳款日數上升，要查看信貸條件和收入確認政策。`, `DSO is rising; check credit terms and revenue policy.`],
    [`以下哪一項會令經營現金流短期上升，但不代表營運改善？`, `Which lifts operating cash flow without any real operating improvement?`,
      [[`銷量增加`, `Higher sales volumes`], [`把應收帳款賣給保理公司`, `Selling receivables to a factor`], [`降低生產成本`, `Cutting production costs`]], 1,
      `出售應收帳款只是把將來的現金提早收回。`, `It simply brings future cash forward.`],
    [`淨利潤長期高於經營現金流，通常代表甚麼？`, `Net income persistently above operating cash flow usually suggests…`,
      [[`盈利質素可能較低`, `possibly lower earnings quality`], [`公司的稅率很低`, `a very low tax rate`], [`公司沒有債務`, `the company has no debt`]], 0,
      `利潤較依賴應計項目和估計。`, `Profit relies more on accruals and estimates.`],
    [`加拿大哪一項規定管理非公認會計原則指標的披露？`, `Which Canadian rule governs disclosure of non-GAAP measures?`,
      [[`National Instrument 58-101`, `National Instrument 58-101`], [`National Instrument 52-112`, `National Instrument 52-112`], [`National Instrument 52-110`, `National Instrument 52-110`]], 1,
      `58-101 是管治披露，52-110 是審計委員會。`, `58-101 is governance disclosure; 52-110 is audit committees.`]
  ],
  terms: [
    [`財務報告質素`, `Financial reporting quality`, `報告的資料是否有助作出決定。`, `Whether reported information is useful for decisions.`],
    [`盈利質素`, `Earnings quality`, `報告的盈利是否可持續和足夠。`, `Whether reported earnings are sustainable and adequate.`],
    [`激進的會計`, `Aggressive accounting`, `令本期數字看來較好的偏差選擇。`, `Biased choices that make current numbers look better.`],
    [`保守的會計`, `Conservative accounting`, `令本期數字看來較差的偏差選擇。`, `Biased choices that make current numbers look worse.`],
    [`盈利管理`, `Earnings management`, `為達到目標而刻意作出的會計或真實選擇。`, `Deliberate accounting or real choices to hit targets.`],
    [`餅乾罐儲備`, `Cookie jar reserves`, `過度計提、日後釋放來製造利潤的撥備。`, `Excess provisions released later to create profit.`],
    [`洗大澡`, `Big bath`, `在業績差的年份一次過作出大額撇帳。`, `Taking huge write-offs in an already bad year.`],
    [`欺詐三角`, `Fraud triangle`, `誘因、機會和自我合理化三個條件。`, `The three conditions of motive, opportunity and rationalisation.`],
    [`塞貨`, `Channel stuffing`, `在期末大量出貨給分銷商以推高收入。`, `Pushing excess goods to distributors at period end to lift revenue.`],
    [`開單後代存`, `Bill-and-hold`, `已開發票但貨品仍由賣方保管的銷售。`, `Sales invoiced while the seller still holds the goods.`],
    [`非公認會計原則指標`, `Non-GAAP measure`, `公司自訂、不在準則規定內的業績指標。`, `A company-defined performance measure outside the standards.`],
    [`應計項目`, `Accruals`, `淨利潤與經營現金流的差額。`, `The difference between net income and operating cash flow.`]
  ]
});
