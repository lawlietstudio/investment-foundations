/* CSC · Section 4 · Chapter 11 — Corporations and their financial statements (original content) */
IF.addModule({
  id: 'ch11',
  intro: [
    `買股票就是成為一家公司的部分擁有人，所以投資者要明白公司怎樣組成、股東有甚麼權利，以及怎樣閱讀公司的財務報表。本章介紹公司的結構和股東權利，然後逐一講解財務狀況表、收益表、權益變動表和現金流量表，以及附註、核數師報告和年報裏的其他文件。比率分析會在第 14 章再詳細討論。`,
    `Buying shares makes you a part-owner of a company, so investors need to understand how corporations are set up, what rights shareholders have, and how to read a company's financial statements. This chapter covers corporate structure and shareholder rights, then works through the statement of financial position, the income statement, the statement of changes in equity and the statement of cash flows, plus the notes, the auditor's report and the other documents in an annual report. Ratio analysis comes in Chapter 14.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`公司的結構和股東權利`, `Corporate structure and shareholder rights`],
      blocks: [
        ['p', `加拿大的公司可以根據聯邦的《加拿大商業公司法》（CBCA）註冊，也可以根據省的法例註冊，例如安大略省的《商業公司法》。公司是一個<b>獨立的法人</b>：它可以用自己的名義擁有資產、借錢、簽訂合約和被起訴，與擁有它的股東分開。`,
              `A Canadian company can incorporate under the federal <b>Canada Business Corporations Act</b> (CBCA) or under provincial law, such as Ontario's <b>Business Corporations Act</b>. A corporation is a <b>separate legal entity</b>: it can own assets, borrow, sign contracts and be sued in its own name, apart from the shareholders who own it.`],
        ['tbl', {
          head: [``, [`獨資或合夥`, `Sole proprietorship or partnership`], [`公司`, `Corporation`]],
          rows: [
            [[`東主的責任`, `Owners' liability`], [`一般無限，個人資產可被追討`, `Usually unlimited: personal assets are at risk`], [`有限，最多損失投入的資金`, `Limited to the money invested`]],
            [[`存續`, `Continuity`], [`東主退出或去世時可能終止`, `May end when an owner leaves or dies`], [`永續存在，股東轉變不影響公司`, `Perpetual: changes in shareholders do not affect it`]],
            [[`轉讓擁有權`, `Transferring ownership`], [`較難`, `Harder`], [`買賣股份即可`, `Simply buy or sell shares`]],
            [[`籌集資金`, `Raising capital`], [`靠東主和借貸`, `Owners' money and loans`], [`可以向公眾發行股份和債券`, `Can issue shares and bonds to the public`]],
            [[`稅務`, `Tax`], [`盈利按東主的個人稅率徵稅`, `Profit taxed at the owners' personal rates`], [`公司先繳稅，股息再在股東層面徵稅，股息稅收抵免減輕雙重徵稅`, `The company pays tax, then dividends are taxed again, eased by the dividend tax credit`]]
          ]
        }],
        ['h3', `誰管理公司`, `Who runs the company`],
        ['p', `股東選出<b>董事會</b>，董事會負責監督公司、批准重大決定（例如派息、收購和融資），並委任<b>高級人員</b>（例如行政總裁和財務總監）管理日常業務。公司的<b>章程</b>（articles）訂明公司可以發行的股份類別和權利，<b>附例</b>（bylaws）訂明內部的運作規則，例如會議程序。向公眾發行證券的公司稱為<b>申報發行人</b>（reporting issuer），要持續公開披露資料；其他公司屬私人公司。`,
              `Shareholders elect the <b>board of directors</b>, which oversees the company, approves major decisions such as dividends, acquisitions and financings, and appoints <b>officers</b> such as the CEO and CFO to run the business day to day. The <b>articles</b> set out the classes of shares the company may issue and their rights; the <b>bylaws</b> set internal rules such as meeting procedures. A company that has issued securities to the public is a <b>reporting issuer</b> and must keep disclosing information; other companies are private.`],
        ['h3', `股東的權利`, `Shareholders' rights`],
        ['ul', [`<b>投票權</b>：在股東周年大會上選舉董事、委任核數師，以及就重大事項（例如合併或修改章程）投票。不能出席的股東可以用<b>委託書</b>（proxy）授權他人代為投票；公司會寄出<b>管理層資料通函</b>（information circular），說明要表決的事項和董事的薪酬。`,
                `<b>收取股息</b>：只有在董事會宣派時才有；公司沒有責任派發普通股股息。`,
                `<b>剩餘申索權</b>：公司清盤時，債權人和優先股股東先獲償還，餘下的才分給普通股股東。`,
                `<b>查閱紀錄和收取資料</b>：例如年度財務報表和股東名冊。`,
                `<b>優先認購權</b>（pre-emptive right）：如果章程有訂明，股東可以在公司發行新股時按比例優先認購，避免持股被攤薄。`],
               [`<b>Voting</b>: at the annual meeting, to elect directors, appoint the auditor and decide major matters such as mergers or changes to the articles. Shareholders who cannot attend can appoint someone by <b>proxy</b>; the company sends a <b>management information circular</b> describing the matters to vote on and how directors and officers are paid.`,
                `<b>Dividends</b>: only when the board declares them; the company has no duty to pay common dividends.`,
                `<b>A residual claim</b>: in a liquidation, creditors and preferred shareholders are repaid first and common shareholders share what is left.`,
                `<b>Records and information</b>: such as annual financial statements and the shareholder register.`,
                `<b>Pre-emptive rights</b>: if the articles provide them, shareholders can buy their pro-rata share of new issues before others, avoiding dilution.`]],
        ['p', `選舉董事時，大部分公司採用<b>直接投票</b>：每股每個議席一票，持有過半數股份的人可以選出全部董事。<b>累積投票</b>容許股東把所有票集中投給少數候選人，令少數股東也有機會選出一名或以上的董事。`,
              `Most companies elect directors by <b>straight voting</b>: one vote per share for each seat, so a majority holder can elect the whole board. <b>Cumulative voting</b> lets shareholders pile all their votes onto a few candidates, giving minority holders a chance to elect one or more directors.`],
        ['w', 'cumvote', { title: [`直接投票和累積投票`, `Straight and cumulative voting`], shares: 1000, seats: 5, own: 300 }],
        ['ca', `加拿大有不少公司採用<b>雙重股權</b>結構：創辦家族或控股股東持有多重投票股，公眾則持有附屬投票股或無投票權股。這類股份在名稱上要清楚註明投票權受限制，在收購時亦往往有「保護條款」（coattail provision），保障附屬投票股股東獲得同樣的收購價。`,
               `Many Canadian companies use <b>dual-class</b> structures: a founding family or controlling holder owns multiple-voting shares, while the public holds subordinate-voting or non-voting shares. Such shares must be clearly labelled as restricted, and often carry a <b>coattail provision</b> so that their holders receive the same price in a takeover.`]
      ]
    },
    {
      id: 'l2',
      title: [`財務狀況表`, `The statement of financial position`],
      blocks: [
        ['p', `加拿大的上市公司和其他公眾責任實體自 2011 年起採用<b>國際財務報告準則</b>（IFRS）編製財務報表；私人公司一般可以選用較簡單的<b>私人企業會計準則</b>（ASPE）。一套完整的年度財務報表包括財務狀況表、收益表（或全面收益表）、權益變動表、現金流量表和附註。`,
              `Canadian listed companies and other publicly accountable entities have prepared their statements under <b>International Financial Reporting Standards (IFRS)</b> since 2011; private companies can generally use the simpler <b>Accounting Standards for Private Enterprises (ASPE)</b>. A full set of annual statements has a statement of financial position, an income statement (or statement of comprehensive income), a statement of changes in equity, a statement of cash flows, and notes.`],
        ['p', `<b>財務狀況表</b>（statement of financial position，又稱資產負債表 balance sheet）顯示公司在某一日的資產、負債和股東權益。它永遠平衡：`,
              `The <b>statement of financial position</b>, also called the <b>balance sheet</b>, shows a company's assets, liabilities and equity on a given date. It always balances:`],
        ['f', [`資產 = 負債 + 股東權益`, `Assets = Liabilities + Shareholders' equity`], `會計恆等式`, `The accounting equation`],
        ['tbl', {
          head: [[`類別`, `Category`], [`主要項目`, `Main items`]],
          rows: [
            [[`流動資產（一年內變現）`, `Current assets (turned into cash within a year)`], [`現金及等值、應收賬款、存貨、預付費用`, `Cash and equivalents, accounts receivable, inventories, prepaid expenses`]],
            [[`非流動資產`, `Non-current assets`], [`物業、廠房及設備（扣除累計折舊）、無形資產、商譽、長期投資`, `Property, plant and equipment (net of accumulated depreciation), intangible assets, goodwill, long-term investments`]],
            [[`流動負債（一年內到期）`, `Current liabilities (due within a year)`], [`應付賬款、應計負債、短期借款、一年內到期的長期債務`, `Accounts payable, accrued liabilities, short-term borrowing, the current portion of long-term debt`]],
            [[`非流動負債`, `Non-current liabilities`], [`長期債務、租賃負債、遞延稅項負債`, `Long-term debt, lease liabilities, deferred tax liabilities`]],
            [[`股東權益`, `Shareholders' equity`], [`股本、繳入盈餘、保留盈利、累計其他全面收益；非控制權益另列`, `Share capital, contributed surplus, retained earnings, accumulated other comprehensive income; non-controlling interests shown separately`]]
          ]
        }],
        ['p', `<b>保留盈利</b>是公司歷年累積、沒有以股息派發的盈利，它不是一筆現金：這些盈利可能已經投資在廠房、存貨或其他資產上。<b>營運資金</b>（working capital）等於流動資產減流動負債，反映公司應付短期債務的能力。`,
              `<b>Retained earnings</b> are the profits a company has accumulated over the years and not paid out as dividends. They are not a pile of cash: the money may already be invested in plant, inventory or other assets. <b>Working capital</b>, current assets minus current liabilities, shows the company's ability to meet its short-term obligations.`],
        ['w', 'bsheet', { title: [`一張簡化的財務狀況表`, `A simplified statement of financial position`], cash: 120, ar: 180, inv: 150, ppe: 750, ap: 140, std: 60, ltd: 400 }],
        ['key', `資產負債表上的數字大多以<b>歷史成本</b>入賬，不一定等於市值。例如一幅多年前購入的土地，賬面價值可能遠低於今天的市價；相反，商譽和存貨亦可能高估。所以每股賬面價值只是估值的參考之一。`,
                `Most balance sheet figures are recorded at <b>historical cost</b>, not market value. Land bought decades ago may sit on the books far below today's price, while goodwill or inventory may be overstated. Book value per share is only one input to valuation.`]
      ]
    },
    {
      id: 'l3',
      title: [`收益表和權益變動表`, `The income statement and the statement of changes in equity`],
      blocks: [
        ['p', `<b>收益表</b>（income statement）顯示公司在一段期間（例如一年或一季）的收入、開支和盈利。與資產負債表的「某一日」不同，收益表涵蓋「一段時間」。一般的排列如下：`,
              `The <b>income statement</b> shows a company's revenue, expenses and profit over a period such as a year or a quarter. Unlike the balance sheet, which is a snapshot on one date, it covers a span of time. A typical layout:`],
        ['tbl', {
          head: [[`項目`, `Line`], [`說明`, `What it means`]],
          rows: [
            [[`收入`, `Revenue`], [`出售貨品或提供服務的收入`, `Sales of goods or services`]],
            [[`− 銷售成本`, `− Cost of sales`], [`直接用於生產或購入貨品的成本`, `The direct cost of making or buying what was sold`]],
            [[`= 毛利`, `= Gross profit`], [`收入減銷售成本`, `Revenue less cost of sales`]],
            [[`− 營運開支`, `− Operating expenses`], [`銷售、一般及行政開支，折舊及攤銷等`, `Selling, general and administrative costs, depreciation and amortization`]],
            [[`= 經營利潤`, `= Operating income`], [`未計利息和稅項前的盈利（約等於 EBIT）`, `Profit before interest and tax, roughly EBIT`]],
            [[`− 融資成本`, `− Finance costs`], [`債務的利息`, `Interest on debt`]],
            [[`− 所得稅`, `− Income tax`], [`按稅前盈利計算的稅項`, `Tax on pre-tax profit`]],
            [[`= 淨收入`, `= Net income`], [`歸屬於股東（及非控制權益）的盈利`, `Profit attributable to shareholders (and non-controlling interests)`]]
          ]
        }],
        ['p', `公司亦要報告<b>每股盈利</b>（EPS）：淨收入減優先股股息，再除以期內普通股的加權平均數。<b>攤薄每股盈利</b>假設可轉換證券、期權和認股權證都已轉換或行使，反映潛在的攤薄。部分未實現的盈虧（例如部分外幣換算差額）不經收益表，而列入<b>其他全面收益</b>；淨收入加其他全面收益就是<b>全面收益</b>。`,
              `Companies must also report <b>earnings per share (EPS)</b>: net income less preferred dividends, divided by the weighted average number of common shares in the period. <b>Diluted EPS</b> assumes convertibles, options and warrants have been converted or exercised, showing potential dilution. Some unrealized gains and losses, such as certain currency translation differences, bypass the income statement and go to <b>other comprehensive income</b>; net income plus OCI is <b>comprehensive income</b>.`],
        ['w', 'income', { title: [`由收入到每股盈利`, `From revenue to earnings per share`], rev: 2000, cogs: 1100, opex: 600, int: 40, tax: 25, sh: 50 }],
        ['h3', `權益變動表`, `The statement of changes in equity`],
        ['p', `<b>權益變動表</b>解釋股東權益在期內怎樣由期初變到期末：發行或回購股份改變股本，淨收入增加保留盈利，宣派股息則減少保留盈利，其他全面收益改變累計其他全面收益。`,
              `The <b>statement of changes in equity</b> explains how equity moved from the start of the period to the end: issuing or buying back shares changes share capital, net income adds to retained earnings, dividends declared reduce them, and other comprehensive income changes accumulated OCI.`],
        ['f', [`期末保留盈利 = 期初保留盈利 + 淨收入 − 股息`, `Closing retained earnings = Opening retained earnings + Net income − Dividends`], `保留盈利的變動`, `How retained earnings change`],
        ['ex', `例子：保留盈利`, `Example: retained earnings`,
              `一家公司年初的保留盈利是 8,400 萬元，年內淨收入 1,500 萬元，宣派普通股和優先股股息合共 600 萬元。年底的保留盈利 = 84 + 15 − 6 = 9,300 萬元。如果公司同時回購股份，股本會減少，但不影響這條算式中的淨收入和股息。`,
              `A company starts the year with retained earnings of $84 million, earns net income of $15 million and declares $6 million of common and preferred dividends. Year-end retained earnings = 84 + 15 − 6 = $93 million. A share buyback in the same year would reduce share capital, but does not change the net income and dividends in this calculation.`]
      ]
    },
    {
      id: 'l4',
      title: [`現金流量表、附註和年報`, `Cash flows, notes and the annual report`],
      blocks: [
        ['p', `盈利不等於現金：收入可能還未收到，存貨可能積壓，折舊亦不涉及現金支出。<b>現金流量表</b>把期內現金的變動分為三類：`,
              `Profit is not cash: revenue may not yet be collected, inventory may pile up, and depreciation involves no cash outlay. The <b>statement of cash flows</b> splits the change in cash into three kinds of activity:`],
        ['ul', [`<b>經營活動</b>：日常業務帶來的現金。大部分公司用<b>間接法</b>，由淨收入出發，加回折舊等非現金開支，再按營運資金的變動調整（應收賬款或存貨增加會減少現金，應付賬款增加會增加現金）。`,
                `<b>投資活動</b>：購入或出售物業、廠房及設備，收購其他公司或投資。`,
                `<b>融資活動</b>：發行或回購股份、借入或償還債務、派發股息。`],
               [`<b>Operating activities</b>: cash from the day-to-day business. Most companies use the <b>indirect method</b>, starting from net income, adding back non-cash charges such as depreciation, and adjusting for changes in working capital (a rise in receivables or inventory uses cash; a rise in payables provides it).`,
                `<b>Investing activities</b>: buying or selling property, plant and equipment, acquiring businesses or investments.`,
                `<b>Financing activities</b>: issuing or buying back shares, borrowing or repaying debt, paying dividends.`]],
        ['w', 'cfoi', { title: [`間接法：由淨收入到經營現金流`, `Indirect method: from net income to operating cash flow`], ni: 500, da: 120, gain: 30, dar: 60, dinv: -20, dpre: 5, dap: 40, dacc: -15 }],
        ['key', `一家盈利不斷上升、但經營現金流長期偏低的公司值得留意：可能是應收賬款或存貨增長太快，盈利的質素未必可靠。經營現金流減資本開支，就是常用的<b>自由現金流</b>。`,
                `A company whose profits keep rising while its operating cash flow stays weak deserves a closer look: receivables or inventory may be growing too fast, and the earnings may be of poor quality. Operating cash flow less capital spending is the widely used <b>free cash flow</b>.`],
        ['h3', `附註和核數師報告`, `The notes and the auditor's report`],
        ['p', `<b>財務報表附註</b>說明公司採用的會計政策和重要的估計，並補充報表本身沒有的資料，例如債務的到期日和利率、租賃、或然負債、分部資料和期後事項。很多重要資料只在附註中出現，分析時不可忽略。`,
              `The <b>notes to the financial statements</b> explain the accounting policies and key estimates the company used and add detail the statements leave out, such as debt maturities and rates, leases, contingent liabilities, segment information and events after the reporting date. Much of the important information appears only in the notes.`],
        ['p', `<b>核數師報告</b>由外部會計師事務所發出，說明財務報表是否在所有重大方面公允地反映公司的財務狀況。<b>無保留意見</b>（unmodified opinion）是正常情況；<b>保留意見</b>、<b>否定意見</b>或<b>無法表示意見</b>都是警號。核數只提供合理保證，並不保證沒有錯誤或欺詐。`,
              `The <b>auditor's report</b>, from an outside accounting firm, states whether the statements present the company's financial position fairly in all material respects. An <b>unmodified opinion</b> is the norm; a <b>qualified</b> or <b>adverse opinion</b>, or a <b>disclaimer of opinion</b>, is a warning sign. An audit gives reasonable assurance, not a guarantee against error or fraud.`],
        ['h3', `年報和定期披露`, `The annual report and periodic filings`],
        ['p', `申報發行人在 SEDAR+ 上存檔定期文件。<b>年度財務報表</b>要在財政年度結束後 90 天內存檔（創業板發行人 120 天），<b>中期財務報告</b>要在每季結束後 45 天內存檔（創業板發行人 60 天）。財務報表要附有<b>管理層討論及分析</b>（MD&amp;A），由管理層解釋業績、流動資金、風險和前景；較大的發行人亦要存檔<b>年度資料表</b>（AIF），詳細描述業務和風險因素。`,
              `Reporting issuers file their periodic documents on SEDAR+. <b>Annual financial statements</b> are due within 90 days of year-end (120 days for venture issuers) and <b>interim financial reports</b> within 45 days of each quarter-end (60 days for venture issuers). The statements come with <b>management's discussion and analysis (MD&amp;A)</b>, in which management explains results, liquidity, risks and outlook; larger issuers also file an <b>annual information form (AIF)</b> describing the business and risk factors in detail.`],
        ['now', `加拿大證券管理局（CSA）自 2026 年 3 月 19 日起推行半年報告試驗計劃：在多倫多創業板（TSXV）或加拿大證券交易所（CSE）上市、收入不超過 1,000 萬元並符合其他條件的創業板發行人，可以選擇不存檔第一和第三季的中期報告，只存檔半年報告和年報。CSA 表示會參考試驗結果，考慮日後是否擴大半年報告的適用範圍。`,
                `Since March 19, 2026, the CSA has run a semi-annual reporting pilot: venture issuers listed on the TSX Venture Exchange or the Canadian Securities Exchange with revenue of no more than $10 million, and meeting other conditions, can choose to skip their first- and third-quarter interim reports and file only half-year and annual reports. The CSA says it will use the pilot to decide whether semi-annual reporting should be offered more widely.`]
      ]
    }
  ],
  quiz: [
    [`以下哪項是公司相對於獨資經營的主要優點？`, `Which is a main advantage of a corporation over a sole proprietorship?`,
      [[`東主的責任一般只限於投入的資金`, `Owners' liability is usually limited to what they invest`], [`盈利只在東主層面徵稅一次`, `Profits are taxed only once, at the owner's level`], [`毋須向任何人披露財務資料`, `It never has to disclose financial information`], [`成立的成本和手續比獨資更少`, `It costs less and takes less paperwork to set up`]], 0,
      `公司是獨立法人，股東的損失一般以投入的資金為限。公司的盈利先繳公司稅，股息再在股東層面徵稅；成立和合規的成本亦較高。`,
      `A corporation is a separate legal entity, so shareholders can usually lose no more than they invested. Its profits are taxed in the company and again as dividends, and it costs more to set up and maintain.`],
    [`一位股東持有 300 股，公司共有 1,000 股投票，要選出 5 名董事。在累積投票下，他最多可以投多少票給一名候選人？`, `A shareholder owns 300 of 1,000 voting shares, and 5 directors are to be elected. Under cumulative voting, how many votes can he cast for one candidate?`,
      [[`300 票`, `300 votes`], [`1,000 票`, `1,000 votes`], [`1,500 票`, `1,500 votes`], [`5,000 票`, `5,000 votes`]], 2,
      `累積投票下，他的總票數 = 300 股 × 5 個議席 = 1,500 票，可以全部投給同一名候選人。在直接投票下，他每個議席只能投 300 票。`,
      `Under cumulative voting his total is 300 shares × 5 seats = 1,500 votes, all of which can go to one candidate. Under straight voting he casts only 300 votes per seat.`],
    [`以下哪一項屬於流動負債？`, `Which of these is a current liability?`,
      [[`物業、廠房及設備`, `Property, plant and equipment`], [`一年內到期的長期債務部分`, `The current portion of long-term debt`], [`保留盈利`, `Retained earnings`], [`應收賬款`, `Accounts receivable`]], 1,
      `一年內到期的長期債務部分要在一年內償還，所以列為流動負債。物業、廠房及設備是非流動資產，應收賬款是流動資產，保留盈利屬股東權益。`,
      `The part of long-term debt due within a year is a current liability. PP&amp;E is a non-current asset, receivables are a current asset, and retained earnings are equity.`],
    [`關於保留盈利，以下哪項正確？`, `Which statement about retained earnings is correct?`,
      [[`它是公司存放在銀行戶口中的現金結餘`, `It is the cash balance sitting in the company's bank account`], [`它等於公司在今個財政年度的淨收入`, `It equals the company's net income for the current year`], [`它是累積而未派發的盈利，可能已用於其他資產`, `It is profit kept over the years, possibly invested in other assets`], [`它屬於流動負債，要在一年內償還`, `It is a current liability that must be repaid within a year`]], 2,
      `保留盈利是歷年累積、沒有派發的盈利，屬股東權益；這些盈利可能已用於購買廠房、存貨等資產，並不等於現金。`,
      `Retained earnings are profits accumulated over the years and not paid out; they are equity, and the money may have gone into plant, inventory and other assets rather than sitting as cash.`],
    [`一家公司期初保留盈利 5,000 萬元，年內淨收入 1,200 萬元，宣派股息 400 萬元。期末保留盈利是多少？`, `A company starts with retained earnings of $50 million, earns $12 million and declares $4 million of dividends. What are closing retained earnings?`,
      [[`5,400 萬元`, `$54 million`], [`5,800 萬元`, `$58 million`], [`6,200 萬元`, `$62 million`], [`6,600 萬元`, `$66 million`]], 1,
      `期末保留盈利 = 50 + 12 − 4 = 5,800 萬元。`,
      `Closing retained earnings = 50 + 12 − 4 = $58 million.`],
    [`在現金流量表中，公司回購自己的股份屬於哪一類活動？`, `On the statement of cash flows, a company buying back its own shares is a:`,
      [[`經營活動`, `Operating activity`], [`投資活動`, `Investing activity`], [`融資活動`, `Financing activity`], [`不列入現金流量表`, `Not shown on the statement`]], 2,
      `發行或回購股份、借入或償還債務和派發股息，都屬融資活動。購買其他公司的股份作投資才屬投資活動。`,
      `Issuing or buying back shares, borrowing or repaying debt and paying dividends are financing activities. Buying another company's shares as an investment would be investing.`],
    [`用間接法計算經營現金流時，應收賬款在年內增加了，應怎樣調整淨收入？`, `Using the indirect method, how is net income adjusted when accounts receivable rose during the year?`,
      [[`加回增加的金額`, `Add the increase`], [`減去增加的金額`, `Subtract the increase`], [`不需要調整`, `Make no adjustment`], [`把增加額列入融資活動`, `Move the increase to financing`]], 1,
      `應收賬款增加代表部分收入已入賬但未收到現金，所以要從淨收入中減去增加的金額。`,
      `A rise in receivables means some revenue was booked but not yet collected in cash, so the increase is subtracted from net income.`],
    [`一家非創業板的申報發行人，季度中期財務報告最遲要在每季結束後多少天內存檔？`, `Within how many days of each quarter-end must a non-venture reporting issuer file its interim financial report?`,
      [[`30 天`, `30 days`], [`45 天`, `45 days`], [`60 天`, `60 days`], [`90 天`, `90 days`]], 1,
      `非創業板發行人的中期報告要在 45 天內存檔（創業板發行人 60 天）；年度財務報表則是 90 天（創業板發行人 120 天）。`,
      `Non-venture issuers file interim reports within 45 days (60 for venture issuers); annual statements are due within 90 days (120 for venture issuers).`],
    [`以下哪一種核數師意見最令投資者放心？`, `Which kind of auditor's opinion should reassure investors most?`,
      [[`保留意見`, `A qualified opinion`], [`否定意見`, `An adverse opinion`], [`無法表示意見`, `A disclaimer of opinion`], [`無保留意見`, `An unmodified opinion`]], 3,
      `無保留意見表示核數師認為財務報表在所有重大方面公允地反映公司的情況。其餘三種都表示核數師有保留或無法完成審核，屬警號。`,
      `An unmodified opinion means the auditor finds the statements fair in all material respects. The other three signal reservations or an incomplete audit and are warning signs.`]
  ],
  terms: [
    [`獨立法人`, `Separate legal entity`, `公司在法律上與股東分開，可以用自己的名義擁有資產和承擔責任。`, `A corporation's legal status apart from its shareholders, owning assets and bearing obligations in its own name.`],
    [`申報發行人`, `Reporting issuer`, `曾向公眾發行證券、要持續公開披露資料的公司。`, `A company that has issued securities to the public and must keep disclosing information.`],
    [`委託書`, `Proxy`, `股東授權他人代為在股東大會上投票的文件。`, `A document by which a shareholder authorizes someone else to vote at a meeting.`],
    [`累積投票`, `Cumulative voting`, `股東可把每股乘以議席數目的總票數集中投給少數候選人的選舉方式。`, `A voting method letting a holder concentrate shares × seats votes on a few candidates.`],
    [`優先認購權`, `Pre-emptive right`, `現有股東在公司發行新股時按比例優先認購的權利。`, `Existing shareholders' right to buy their pro-rata share of new issues first.`],
    [`國際財務報告準則`, `IFRS`, `加拿大上市公司自 2011 年起採用的會計準則。`, `The accounting standards Canadian listed companies have used since 2011.`],
    [`財務狀況表`, `Statement of financial position`, `顯示公司在某一日的資產、負債和股東權益的報表，又稱資產負債表。`, `The statement of a company's assets, liabilities and equity on a date; also called the balance sheet.`],
    [`營運資金`, `Working capital`, `流動資產減流動負債。`, `Current assets minus current liabilities.`],
    [`保留盈利`, `Retained earnings`, `歷年累積而沒有以股息派發的盈利。`, `Accumulated profits not paid out as dividends.`],
    [`攤薄每股盈利`, `Diluted EPS`, `假設所有可轉換證券和期權都已轉換或行使後計算的每股盈利。`, `EPS assuming all convertibles and options have been converted or exercised.`],
    [`其他全面收益`, `Other comprehensive income`, `不經收益表、直接計入權益的部分未實現盈虧。`, `Certain unrealized gains and losses recorded in equity rather than the income statement.`],
    [`間接法`, `Indirect method`, `由淨收入出發，調整非現金項目和營運資金變動，計算經營現金流的方法。`, `Deriving operating cash flow from net income by adjusting for non-cash items and working capital.`],
    [`管理層討論及分析`, `MD&amp;A`, `管理層解釋業績、流動資金、風險和前景的文件，與財務報表一併存檔。`, `Management's explanation of results, liquidity, risks and outlook, filed with the statements.`],
    [`無保留意見`, `Unmodified opinion`, `核數師認為財務報表在所有重大方面公允反映公司情況的意見。`, `An auditor's opinion that the statements are fair in all material respects.`]
  ]
});
