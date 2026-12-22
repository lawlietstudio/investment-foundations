/* CFA Level I · Financial Statement Analysis · LM1 — Introduction to Financial Statement Analysis (original content) */
IF.addModule({
  id: 'fsa1',
  intro: [
    `財務報告（financial reporting）向投資者、債權人和其他使用者提供公司表現和財務狀況的資料；財務報表分析（financial statement analysis）則利用這些資料評估公司過去、現在和未來的表現，以作投資和信貸決定。本單元介紹主要的財務報表、核數師報告和其他資料來源，再說明分析的框架和財務報告準則。`,
    `Financial reporting gives investors, lenders and other users information about a company's performance and financial position; financial statement analysis uses that information to assess past, present and future performance for investment and credit decisions. This module introduces the main financial statements, the auditor's report and other sources of information, then explains the analysis framework and the reporting standards behind the numbers.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`主要的財務報表`, `The main financial statements`],
      blocks: [
        ['tbl', {
          head: [[`報表`, `Statement`], [`內容`, `What it shows`]],
          rows: [
            [[`財務狀況表（資產負債表）`, `Statement of financial position (balance sheet)`], [`某一時點的資產、負債和股東權益；資產 = 負債 + 股東權益`, `Assets, liabilities and equity at a point in time; assets = liabilities + equity`]],
            [[`損益表`, `Income statement`], [`一段期間的收入、開支和淨利潤`, `Revenue, expenses and net income over a period`]],
            [[`全面收益表`, `Statement of comprehensive income`], [`淨利潤加其他全面收益（other comprehensive income，OCI），即一些未經損益表的收益和虧損`, `Net income plus other comprehensive income (OCI): certain gains and losses that bypass the income statement`]],
            [[`權益變動表`, `Statement of changes in equity`], [`股本、保留盈利和其他權益項目在期內的變動，例如發行股票、派息和回購`, `Movements in share capital, retained earnings and other equity, such as share issues, dividends and buybacks`]],
            [[`現金流量表`, `Statement of cash flows`], [`期內來自經營、投資和融資活動的現金流入和流出`, `Cash coming in and going out from operating, investing and financing activities`]]
          ]
        }],
        ['p', `報表本身只是數字。附註（notes）說明公司採用的會計政策、重要的估計和判斷，以及報表上各項目的細節，例如債務的到期日、租賃承擔和分部資料。管理層討論與分析（management's discussion and analysis，MD&amp;A）由管理層解釋業績、財務狀況、趨勢、風險和前景。附註和 MD&amp;A 往往比報表本身更能幫助分析員理解數字背後的原因。`,
              `The statements themselves are just numbers. The notes describe the accounting policies, key estimates and judgements, and details of individual items such as debt maturities, lease commitments and segment data. Management's discussion and analysis (MD&amp;A) is management's explanation of results, financial position, trends, risks and outlook. The notes and MD&amp;A often do more than the statements to help an analyst understand why the numbers are what they are.`],
        ['w', 'sort', {
          cats: [[`資產負債表`, `Balance sheet`], [`損益表`, `Income statement`], [`現金流量表`, `Cash flow statement`], [`權益變動表`, `Changes in equity`]],
          items: [
            { t: [`年底的應收帳款結餘`, `Receivables at year end`], c: 0, x: [`某一時點的資產。`, `An asset at a point in time.`] },
            { t: [`全年的銷貨成本`, `Cost of goods sold for the year`], c: 1, x: [`一段期間的開支。`, `An expense over a period.`] },
            { t: [`購買機器支付的現金`, `Cash paid to buy machinery`], c: 2, x: [`投資活動的現金流出。`, `An investing cash outflow.`] },
            { t: [`期內宣派的股息`, `Dividends declared in the period`], c: 3, x: [`股息減少保留盈利，在權益變動表顯示。`, `Dividends reduce retained earnings and appear in changes in equity.`] }
          ]
        }],
        ['key', `五份主要報表是資產負債表、損益表、全面收益表、權益變動表和現金流量表；附註和 MD&amp;A 解釋數字背後的政策、估計和原因。`,
                `The five main statements are the balance sheet, income statement, statement of comprehensive income, statement of changes in equity and cash flow statement; the notes and MD&amp;A explain the policies, estimates and reasons behind the numbers.`]
      ]
    },
    {
      id: 'l2',
      title: [`核數師報告和其他資料來源`, `The auditor's report and other sources`],
      blocks: [
        ['p', `年度財務報表由獨立核數師審計。審計提供合理保證（reasonable assurance），即報表在所有重大方面沒有錯誤陳述，但不保證沒有任何錯誤或欺詐。核數師的意見有幾種：`,
              `Annual financial statements are audited by an independent auditor. An audit gives reasonable assurance that the statements are free of material misstatement, but it does not guarantee there is no error or fraud at all. The auditor's opinion can be:`],
        ['tbl', {
          head: [[`意見`, `Opinion`], [`意思`, `Meaning`]],
          rows: [
            [[`無保留意見`, `Unqualified (unmodified) opinion`], [`報表在所有重大方面公平反映公司的財務狀況和表現，是最常見的「乾淨」意見`, `The statements present fairly in all material respects; the usual "clean" opinion`]],
            [[`保留意見`, `Qualified opinion`], [`除了某些指明的例外，報表公平反映實況`, `Fair except for specified exceptions`]],
            [[`否定意見`, `Adverse opinion`], [`報表沒有公平反映實況`, `The statements do not present fairly`]],
            [[`無法表示意見`, `Disclaimer of opinion`], [`核數師未能取得足夠證據，無法表示意見`, `The auditor could not obtain enough evidence to give an opinion`]]
          ]
        }],
        ['p', `核數師報告亦會列出關鍵審計事項（key audit matters；美國稱 critical audit matters），即審計中最需要判斷的範疇，例如商譽減值和收入確認。如果公司能否持續經營存在重大疑問，報告亦會特別指出。在美國，大型上市公司的核數師還要就公司對財務報告的內部監控（internal control over financial reporting）發表意見。`,
              `The report also lists key audit matters (critical audit matters in the US): the areas needing the most judgement, such as goodwill impairment or revenue recognition. If there is substantial doubt about the company's ability to continue as a going concern, the report says so. In the US, auditors of large listed companies also give an opinion on internal control over financial reporting.`],
        ['h3', `其他資料來源`, `Other sources of information`],
        ['ul', [`<b>中期報告</b>：季度或半年報告，通常未經審計，只經核數師審閱。`,
                `<b>委託書或管理層資料通函</b>：董事選舉、高層薪酬和股東議案的資料。`,
                `<b>新聞稿、業績電話會議和投資者簡報</b>：提供最新消息和管理層的看法，但不受審計。`,
                `<b>外部資料</b>：行業和經濟數據、信用評級機構、同業的報告和新聞報道。`],
               [`<b>Interim reports</b>: quarterly or half-year reports, usually reviewed but not audited.`,
                `<b>Proxy statements or management information circulars</b>: information on director elections, executive pay and shareholder proposals.`,
                `<b>Press releases, earnings calls and investor presentations</b>: timely news and management's views, but not audited.`,
                `<b>External sources</b>: industry and economic data, credit rating agencies, peers' reports and news coverage.`]],
        ['ca', `加拿大的上市公司在 SEDAR+ 系統提交文件，包括經審計的年度財務報表、季度中期財務報告、MD&amp;A、年度資料表（annual information form）和管理層資料通函。美國公司的文件則在 SEC 的 EDGAR 系統查閱。`,
               `Canadian listed companies file on SEDAR+, including audited annual statements, quarterly interim financial reports, MD&amp;A, the annual information form and the management information circular. US companies' filings are on the SEC's EDGAR system.`],
        ['key', `審計提供合理保證，意見分為無保留、保留、否定和無法表示意見；關鍵審計事項指出最需要判斷的範疇。中期報告、通函、新聞稿和外部資料補充年報。`,
                `An audit gives reasonable assurance; opinions are unqualified, qualified, adverse or a disclaimer, and key audit matters flag the areas needing most judgement. Interim reports, circulars, press releases and outside data supplement the annual report.`]
      ]
    },
    {
      id: 'l3',
      title: [`分析框架和報告準則`, `The analysis framework and reporting standards`],
      blocks: [
        ['p', `財務報表分析可以按以下六個步驟進行：`, `Financial statement analysis can follow six steps:`],
        ['ol', [`<b>訂明目的和背景</b>：要回答甚麼問題？例如評估一項股票投資，還是一筆貸款的信貸風險？分析的深度、期限和格式由此決定。`,
                `<b>收集資料</b>：財務報表、附註、行業和經濟數據，以及與管理層、供應商和客戶的討論。`,
                `<b>處理資料</b>：按需要調整報表（例如統一不同公司的會計方法）、計算比率、編製共同比報表和圖表。`,
                `<b>分析和解讀</b>：利用處理後的資料回答問題。`,
                `<b>得出和傳達結論或建議</b>：例如撰寫分析報告，給出投資或信貸建議。`,
                `<b>跟進</b>：定期更新資料和分析，檢討結論是否仍然成立。`],
               [`<b>Set out the purpose and context</b>: what question must be answered, such as valuing an equity investment or assessing a loan's credit risk? That decides the depth, horizon and format.`,
                `<b>Collect data</b>: the statements, notes, industry and economic data, and discussions with management, suppliers and customers.`,
                `<b>Process data</b>: adjust statements where needed (such as aligning accounting methods across companies), compute ratios, prepare common-size statements and charts.`,
                `<b>Analyse and interpret</b>: use the processed data to answer the question.`,
                `<b>Develop and communicate conclusions or recommendations</b>: such as a written report with an investment or credit recommendation.`,
                `<b>Follow up</b>: update the data and analysis regularly and check whether the conclusions still hold.`]],
        ['h3', `誰制定準則？`, `Who sets the standards?`],
        ['p', `準則制定機構（standard setters）負責制定會計準則：國際會計準則理事會（IASB）制定國際財務報告準則（IFRS），美國財務會計準則委員會（FASB）制定美國公認會計原則（US GAAP）。監管機構（regulators）則有法律權力要求上市公司遵守準則和披露規定，例如美國證券交易委員會（SEC）、加拿大各省的證券監管機構，以及協調各地監管機構的國際證監會組織（IOSCO）。`,
              `Standard setters write accounting standards: the International Accounting Standards Board (IASB) issues International Financial Reporting Standards (IFRS), and the US Financial Accounting Standards Board (FASB) sets US generally accepted accounting principles (US GAAP). Regulators have legal power to make listed companies follow the standards and disclosure rules, such as the US Securities and Exchange Commission (SEC), Canada's provincial securities regulators, and the International Organization of Securities Commissions (IOSCO), which coordinates regulators across countries.`],
        ['h3', `概念框架`, `The conceptual framework`],
        ['p', `IFRS 的概念框架訂明財務報告的目標：為投資者、債權人等提供有助作出經濟決定的資料。有用的資料有兩項基本特徵，另有四項提升特徵：`,
              `The IFRS conceptual framework sets the objective of financial reporting: to give investors, lenders and others information useful for economic decisions. Useful information has two fundamental qualities and four enhancing ones:`],
        ['tbl', {
          head: [[`特徵`, `Characteristic`], [`意思`, `Meaning`]],
          rows: [
            [[`相關性（基本）`, `Relevance (fundamental)`], [`能影響使用者的決定，包括預測價值和確認價值；遺漏或錯誤會影響決定的資料就是重大的`, `Able to change users' decisions, with predictive or confirmatory value; information is material if omitting or misstating it would affect decisions`]],
            [[`如實反映（基本）`, `Faithful representation (fundamental)`], [`完整、中立和沒有錯誤`, `Complete, neutral and free from error`]],
            [[`可比性`, `Comparability`], [`可以與其他公司和其他期間比較`, `Can be compared across companies and periods`]],
            [[`可驗證性`, `Verifiability`], [`不同的獨立人士可以得出相若的結論`, `Different independent observers would reach similar conclusions`]],
            [[`及時性`, `Timeliness`], [`在影響決定之前提供`, `Available in time to influence decisions`]],
            [[`可理解性`, `Understandability`], [`清楚、簡潔，讓具備合理知識的使用者理解`, `Clear and concise for reasonably informed users`]]
          ]
        }],
        ['p', `提供資料也有成本，所以準則要在好處和成本之間取捨。報表一般以應計基礎（accrual basis）編製，即在交易發生時入帳，而不是在收付現金時；並假設公司會持續經營（going concern）。`,
              `Providing information has costs, so standards weigh benefits against costs. Statements are generally prepared on the accrual basis, recording transactions when they occur rather than when cash changes hands, and assume the company is a going concern.`],
        ['ca', `加拿大的公眾問責企業（包括上市公司）自 2011 年起採用 IFRS；私人企業可以選用較簡單的私人企業會計準則（ASPE）。部分同時在美國上市的加拿大公司，獲准以 US GAAP 編製報表。`,
               `Canadian publicly accountable enterprises, including listed companies, have used IFRS since 2011; private enterprises may use the simpler Accounting Standards for Private Enterprises (ASPE). Some Canadian companies also listed in the US are allowed to report under US GAAP.`],
        ['key', `分析的六個步驟：訂明目的、收集資料、處理資料、分析解讀、得出結論和跟進。IASB 和 FASB 制定準則，監管機構負責執行；有用的資料要相關和如實反映，並具可比性、可驗證性、及時性和可理解性。`,
                `The six steps: purpose, collect, process, analyse, conclude and follow up. The IASB and FASB set standards and regulators enforce them; useful information is relevant and faithfully represented, and is comparable, verifiable, timely and understandable.`]
      ]
    }
  ],
  quiz: [
    [`哪一份報表顯示某一時點的資產、負債和股東權益？`, `Which statement shows assets, liabilities and equity at a point in time?`,
      [[`資產負債表`, `The balance sheet`], [`損益表`, `The income statement`], [`現金流量表`, `The cash flow statement`]], 0,
      `資產負債表是某一時點的「快照」；其他報表涵蓋一段期間。`, `It is a snapshot at a point in time; the others cover a period.`],
    [`公司採用的會計政策和重要估計，主要在哪裏說明？`, `Where are a company's accounting policies and key estimates mainly described?`,
      [[`核數師報告`, `The auditor's report`], [`財務報表附註`, `The notes to the statements`], [`股東大會通告`, `The notice of the AGM`]], 1,
      `附註亦提供各項目的細節，例如債務到期日。`, `The notes also give item details such as debt maturities.`],
    [`核數師認為報表沒有公平反映公司的實況，會發出哪一種意見？`, `What opinion does an auditor give if the statements do not present fairly?`,
      [[`保留意見`, `A qualified opinion`], [`無法表示意見`, `A disclaimer of opinion`], [`否定意見`, `An adverse opinion`]], 2,
      `保留意見是「除某些例外外公平」；無法表示意見是證據不足。`, `A qualified opinion is "fair except for"; a disclaimer means too little evidence.`],
    [`審計為財務報表提供甚麼程度的保證？`, `What level of assurance does an audit give on the statements?`,
      [[`絕對保證沒有任何錯誤`, `Absolute assurance of no error at all`], [`合理保證沒有重大錯誤陳述`, `Reasonable assurance of no material misstatement`], [`保證公司不會破產`, `Assurance that the firm will not fail`]], 1,
      `審計不能保證完全沒有錯誤或欺詐。`, `An audit cannot rule out every error or fraud.`],
    [`在分析框架中，計算比率和編製共同比報表屬於哪一個步驟？`, `In the analysis framework, computing ratios and common-size statements belongs to which step?`,
      [[`處理資料`, `Processing data`], [`收集資料`, `Collecting data`], [`跟進`, `Following up`]], 0,
      `處理之後才進入分析和解讀。`, `Analysis and interpretation come after processing.`],
    [`IFRS 由哪一個機構制定？`, `Which body issues IFRS?`,
      [[`美國證券交易委員會`, `The US SEC`], [`國際證監會組織`, `IOSCO`], [`國際會計準則理事會`, `The IASB`]], 2,
      `SEC 和 IOSCO 是監管機構，不是準則制定機構。`, `The SEC and IOSCO are regulators, not standard setters.`],
    [`以下哪一項是有用財務資料的基本特徵？`, `Which is a fundamental quality of useful financial information?`,
      [[`及時性`, `Timeliness`], [`如實反映`, `Faithful representation`], [`可理解性`, `Understandability`]], 1,
      `基本特徵是相關性和如實反映；其餘是提升特徵。`, `The fundamental ones are relevance and faithful representation; the rest enhance.`],
    [`加拿大的上市公司一般採用哪一套準則編製報表？`, `Which standards do Canadian listed companies generally use?`,
      [[`IFRS`, `IFRS`], [`私人企業會計準則`, `ASPE`], [`中國企業會計準則`, `Chinese accounting standards`]], 0,
      `自 2011 年起採用 IFRS；部分在美國上市的公司可以用 US GAAP。`, `IFRS since 2011; some US-listed issuers may use US GAAP.`]
  ],
  terms: [
    [`財務報告`, `Financial reporting`, `提供公司表現和財務狀況資料的過程。`, `Providing information on a company's performance and financial position.`],
    [`財務報表分析`, `Financial statement analysis`, `利用財務資料評估公司以作經濟決定。`, `Using financial information to assess a company for economic decisions.`],
    [`資產負債表`, `Balance sheet`, `某一時點的資產、負債和股東權益。`, `Assets, liabilities and equity at a point in time.`],
    [`其他全面收益`, `Other comprehensive income (OCI)`, `不經損益表、直接計入權益的收益和虧損。`, `Gains and losses recorded in equity without passing through profit or loss.`],
    [`權益變動表`, `Statement of changes in equity`, `股本、保留盈利等權益項目在期內的變動。`, `Movements in share capital, retained earnings and other equity.`],
    [`附註`, `Notes to the financial statements`, `說明會計政策、估計和項目細節的資料。`, `Information on policies, estimates and item details.`],
    [`管理層討論與分析`, `Management's discussion and analysis (MD&amp;A)`, `管理層對業績、狀況和前景的解釋。`, `Management's explanation of results, position and outlook.`],
    [`無保留意見`, `Unqualified opinion`, `核數師認為報表在所有重大方面公平反映實況。`, `The auditor's view that the statements present fairly in all material respects.`],
    [`關鍵審計事項`, `Key audit matters`, `審計中最需要判斷的範疇。`, `The areas of an audit needing the most judgement.`],
    [`持續經營`, `Going concern`, `假設公司在可見將來會繼續經營。`, `The assumption that a company will keep operating for the foreseeable future.`],
    [`應計基礎`, `Accrual basis`, `交易發生時入帳，而非收付現金時。`, `Recording transactions when they occur rather than when cash moves.`],
    [`國際財務報告準則`, `International Financial Reporting Standards (IFRS)`, `由 IASB 制定的會計準則。`, `Accounting standards issued by the IASB.`],
    [`美國公認會計原則`, `US GAAP`, `由 FASB 制定的美國會計準則。`, `US accounting standards set by the FASB.`],
    [`相關性`, `Relevance`, `資料能影響使用者的決定。`, `Information able to change users' decisions.`],
    [`如實反映`, `Faithful representation`, `資料完整、中立和沒有錯誤。`, `Information that is complete, neutral and free from error.`]
  ]
});
