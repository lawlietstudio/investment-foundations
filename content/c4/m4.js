/* Course 4 · Module 4 — Financial Statements (original content) */
IF.addModule({
  id: 'c4m4',
  intro: [
    `財務報表是了解一間公司最重要的資料來源。本單元介紹財務報告涉及的各方，再逐一講解資產負債表、損益表和現金流量表，以及三者怎樣互相連繫，最後學習用比率分析公司的表現。`,
    `Financial statements are the most important source of information about a company. This module introduces the parties involved in financial reporting, explains the balance sheet, income statement and cash flow statement and how they connect, and finishes with ratio analysis of company performance.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`財務報告中的角色`, `Roles in financial reporting`],
      blocks: [
        ['p', `財務報告的目的，是向投資者、債權人和其他使用者提供有用的資料，幫助他們決定是否提供資金。報告的可信性，有賴不同角色各司其職。點選下圖了解各方的責任。`,
              `Financial reporting aims to give investors, lenders and other users useful information for deciding whether to provide capital. Its credibility depends on several parties each doing their part. Select each one below to see its role.`],
        ['w', 'map', {
          views: [{
            label: [`財務報告的參與者`, `Who takes part in financial reporting`],
            cols: [
              { title: [`編製與監督`, `Preparing and overseeing`], items: [
                { id: 'mgmt', label: [`管理層`, `Management`], d: [`負責編製財務報表，並建立內部監控，確保數字可靠。`, `Prepares the financial statements and maintains internal controls so the numbers are reliable.`] },
                { id: 'board', label: [`董事會和審計委員會`, `Board and audit committee`], d: [`監督管理層和財務報告程序，委任並與外部核數師溝通。`, `Oversees management and the reporting process, and appoints and works with the external auditor.`] }
              ] },
              { title: [`核實與訂標準`, `Checking and setting rules`], items: [
                { id: 'aud', label: [`外部核數師`, `External auditor`], d: [`獨立審核財務報表，就報表是否在重大方面公允反映公司狀況發表意見。無保留意見代表沒有重大問題。`, `Independently audits the statements and gives an opinion on whether they present the company fairly in all material respects; an unmodified (clean) opinion means no material problems were found.`] },
                { id: 'std', label: [`準則制定機構`, `Standard setters`], d: [`制定會計準則：國際會計準則理事會（IASB）制定國際財務報告準則（IFRS），美國財務會計準則委員會（FASB）制定美國公認會計原則（US GAAP）。`, `Set accounting standards: the International Accounting Standards Board (IASB) issues IFRS, and the US Financial Accounting Standards Board (FASB) issues US GAAP.`] },
                { id: 'reg', label: [`監管機構`, `Regulators`], d: [`要求上市公司按時披露，並執行證券法例，例如加拿大各省證券監管機構和美國證券交易委員會（SEC）。`, `Require listed companies to report on time and enforce securities law — Canada's provincial securities regulators and the US Securities and Exchange Commission (SEC), for example.`] }
              ] },
              { title: [`使用`, `Using`], items: [
                { id: 'users', label: [`使用者`, `Users`], d: [`投資者、債權人、分析員、評級機構和員工等，用報表評估公司的表現、風險和價值。`, `Investors, lenders, analysts, rating agencies, employees and others, who use the statements to judge performance, risk and value.`] }
              ] }
            ]
          }]
        }],
        ['p', `除了三份主要報表，年報還包括附註（解釋會計政策和數字的細節），以及管理層討論與分析（MD&amp;A），由管理層解釋業績、風險和前景。附註和 MD&amp;A 往往藏着重要資料。`,
              `Besides the three main statements, an annual report includes the notes, which explain accounting policies and the detail behind the numbers, and management's discussion and analysis (MD&amp;A), where management explains results, risks and outlook. The notes and MD&amp;A often hold important information.`],
        ['ca', `加拿大的上市公司（公眾問責企業）自 2011 年起採用 IFRS 編製財務報表，並須按時提交年度和中期報告及 MD&amp;A；這些文件可以在 SEDAR+ 查閱。`,
              `Canadian listed companies (publicly accountable enterprises) have reported under IFRS since 2011 and must file annual and interim reports with MD&amp;A on time; the documents are available on SEDAR+.`],
        ['key', `管理層編製報表，董事會和審計委員會監督，外部核數師獨立審核，準則制定機構和監管機構訂立和執行規則；附註和 MD&amp;A 是報表的重要部分。`,
                `Management prepares the statements, the board and audit committee oversee, external auditors check independently, and standard setters and regulators make and enforce the rules; the notes and MD&amp;A are essential reading.`]
      ]
    },
    {
      id: 'l2',
      title: [`資產負債表`, `The balance sheet`],
      blocks: [
        ['p', `資產負債表（balance sheet，又稱財務狀況表）顯示公司在某一天擁有甚麼、欠了甚麼，以及屬於股東的部分。它永遠符合會計恆等式：`,
              `The balance sheet (statement of financial position) shows, on a given date, what a company owns, what it owes and what belongs to shareholders. It always satisfies the accounting equation:`],
        ['f', [`資產 = 負債 + 股東權益`, `Assets = liabilities + shareholders' equity`]],
        ['tbl', {
          head: [[`項目`, `Item`], [`說明`, `What it is`], [`例子`, `Examples`]],
          rows: [
            [[`流動資產`, `Current assets`], [`預期一年內變現或用完`, `Expected to turn into cash or be used within a year`], [`現金、應收帳款、存貨`, `Cash, receivables, inventory`]],
            [[`非流動資產`, `Non-current assets`], [`長期使用`, `Used over the long term`], [`物業、廠房及設備；無形資產；商譽`, `Property, plant and equipment; intangibles; goodwill`]],
            [[`流動負債`, `Current liabilities`], [`一年內到期`, `Due within a year`], [`應付帳款、短期借貸`, `Payables, short-term debt`]],
            [[`非流動負債`, `Non-current liabilities`], [`一年後才到期`, `Due after more than a year`], [`長期借貸、租賃負債`, `Long-term debt, lease liabilities`]],
            [[`股東權益`, `Equity`], [`資產減負債，屬於股東的部分`, `Assets minus liabilities: what belongs to shareholders`], [`股本、保留盈利`, `Share capital, retained earnings`]]
          ]
        }],
        ['p', `資產負債表上的賬面值大多以歷史成本計算，未必等於市值。例如一幅多年前購入的土地，賬面值可能遠低於今天的市價；而公司的品牌和人才往往完全沒有記錄在報表上。`,
              `Book values on the balance sheet are mostly based on historical cost and may differ from market values. Land bought years ago may be carried far below today's price, and a company's brand and people often do not appear at all.`],
        ['p', `資產負債表亦用來評估流動性和償債能力。用下面的計算器修改各項數字，看看股東權益和比率怎樣變化。`, `The balance sheet is also used to assess liquidity and solvency. Change the items below and watch equity and the ratios respond.`],
        ['w', 'bsheet', { cash: 50, ar: 80, inv: 70, ppe: 300, ap: 60, std: 40, ltd: 150 }],
        ['ul', [
          `<b>流動比率</b>（流動資產 ÷ 流動負債）：量度短期償債能力，一般高於 1 較穩健。`,
          `<b>速動比率</b>（（現金 + 應收帳款）÷ 流動負債）：剔除不易變現的存貨，標準更嚴格。`,
          `<b>債務對股本比率</b>（借貸 ÷ 股東權益）：量度財務槓桿，越高代表財務風險越大。`
        ], [
          `<b>Current ratio</b> (current assets ÷ current liabilities): short-term ability to pay; above 1 is generally more comfortable.`,
          `<b>Quick ratio</b> ((cash + receivables) ÷ current liabilities): a stricter test that leaves out hard-to-sell inventory.`,
          `<b>Debt-to-equity</b> (borrowings ÷ equity): financial leverage; the higher it is, the greater the financial risk.`
        ]],
        ['key', `資產 = 負債 + 股東權益；資產和負債按流動性分類；賬面值未必等於市值；流動比率、速動比率和債務對股本比率評估流動性和償債能力。`,
                `Assets = liabilities + equity; assets and liabilities are classed by liquidity; book value may differ from market value; current, quick and debt-to-equity ratios assess liquidity and solvency.`]
      ]
    },
    {
      id: 'l3',
      title: [`損益表`, `The income statement`],
      blocks: [
        ['p', `損益表（income statement，又稱收益表）顯示公司在一段期間的收入、開支和利潤。它採用權責發生制（accrual accounting）：收入在賺取時確認，不論是否已收到現金；開支在產生時確認，並與相關收入配對。`,
              `The income statement shows a company's revenue, expenses and profit over a period. It uses accrual accounting: revenue is recognised when earned, whether or not cash has arrived, and expenses are recognised when incurred and matched with the related revenue.`],
        ['ex', `例子：權責發生制`, `Example: accrual accounting`,
              `一間軟件公司在 12 月以 12,000 元賣出一年的訂閱服務，並即時收款。12 月的損益表只確認 1,000 元收入，其餘 11,000 元列為合約負債（預收收入），在之後的 11 個月逐月確認。`,
              `A software company sells a one-year subscription for $12,000 in December and is paid at once. December's income statement recognises only $1,000 of revenue; the other $11,000 is a contract liability (deferred revenue), recognised month by month over the next 11 months.`],
        ['p', `損益表由上而下逐步扣除開支。在下面的計算器修改數字，看看各層利潤和利潤率怎樣變化。`, `The income statement deducts expenses step by step. Change the figures below to see each level of profit and margin.`],
        ['w', 'income', { rev: 1000, cogs: 600, opex: 250, int: 30, tax: 25, sh: 100 }],
        ['tbl', {
          head: [[`利潤率`, `Margin`], [`計算`, `Calculation`], [`反映甚麼`, `What it shows`]],
          rows: [
            [[`毛利率`, `Gross margin`], [`毛利 ÷ 收入`, `Gross profit ÷ revenue`], [`產品的定價能力和生產成本`, `Pricing power and production cost`]],
            [[`經營利潤率`, `Operating margin`], [`經營利潤 ÷ 收入`, `Operating profit ÷ revenue`], [`核心業務的盈利能力`, `Profitability of the core business`]],
            [[`淨利潤率`, `Net margin`], [`淨利潤 ÷ 收入`, `Net income ÷ revenue`], [`扣除利息和稅項後股東賺得的部分`, `What shareholders keep after interest and tax`]]
          ]
        }],
        ['p', `每股盈利（earnings per share, EPS）是淨利潤除以流通股數；攤薄每股盈利（diluted EPS）則假設可換股債券和員工期權等全部轉換成股份。分析時亦要留意一次性項目，例如出售資產的收益或重組費用，它們會扭曲盈利的趨勢。`,
              `Earnings per share (EPS) is net income divided by shares outstanding; diluted EPS assumes convertibles and employee options are all turned into shares. Watch for one-off items such as gains on asset sales or restructuring charges, which distort the earnings trend.`],
        ['key', `損益表以權責發生制記錄一段期間的收入、開支和利潤；由收入逐步扣除至毛利、經營利潤和淨利潤；利潤率和每股盈利是常用指標，要留意一次性項目。`,
                `The income statement records a period's revenue, expenses and profit on an accrual basis, stepping down to gross, operating and net profit; margins and EPS are key measures, and one-off items need care.`]
      ]
    },
    {
      id: 'l4',
      title: [`現金流量表`, `The cash flow statement`],
      blocks: [
        ['p', `利潤不等於現金。現金流量表（cash flow statement）顯示一段期間內現金從哪裏來、用到哪裏去，分為三部分：`, `Profit is not cash. The cash flow statement shows where cash came from and went over a period, in three sections:`],
        ['tbl', {
          head: [[`部分`, `Section`], [`內容`, `What it covers`]],
          rows: [
            [[`經營活動`, `Operating activities`], [`日常業務產生的現金：向客戶收款、支付供應商和員工、繳稅`, `Cash from day-to-day business: collecting from customers, paying suppliers and staff, paying tax`]],
            [[`投資活動`, `Investing activities`], [`購買或出售長期資產和投資：資本開支、收購、出售業務`, `Buying or selling long-term assets and investments: capital spending, acquisitions, disposals`]],
            [[`融資活動`, `Financing activities`], [`與資金提供者的往來：借貸和還款、發行或回購股份、派發股息`, `Dealings with providers of capital: borrowing and repaying, issuing or buying back shares, paying dividends`]]
          ]
        }],
        ['p', `大部分公司用間接法列示經營現金流：由淨利潤開始，加回折舊等不涉及現金的開支，再調整營運資金的變動。`, `Most companies show operating cash flow using the indirect method: start from net income, add back non-cash expenses such as depreciation, then adjust for changes in working capital.`],
        ['tbl', {
          head: [[`項目（百萬元）`, `Item ($ millions)`], [`金額`, `Amount`]],
          rows: [
            [[`淨利潤`, `Net income`], `90`],
            [[`加：折舊`, `Add: depreciation`], `+40`],
            [[`減：應收帳款增加`, `Less: increase in receivables`], `−20`],
            [[`減：存貨增加`, `Less: increase in inventory`], `−10`],
            [[`加：應付帳款增加`, `Add: increase in payables`], `+15`],
            [[`<b>經營活動現金流</b>`, `<b>Cash from operations</b>`], `<b>115</b>`],
            [[`資本開支`, `Capital expenditure`], `−80`],
            [[`<b>投資活動現金流</b>`, `<b>Cash from investing</b>`], `<b>−80</b>`],
            [[`派發股息`, `Dividends paid`], `−20`],
            [[`償還借貸`, `Debt repaid`], `−10`],
            [[`<b>融資活動現金流</b>`, `<b>Cash from financing</b>`], `<b>−30</b>`],
            [[`<b>現金淨增加</b>`, `<b>Net increase in cash</b>`], `<b>+5</b>`]
          ]
        }],
        ['p', `自由現金流（free cash flow）= 經營現金流 − 資本開支，上例是 115 − 80 = 35 百萬元。它代表公司在維持和擴展業務之後，可以用來派息、回購、還債或收購的現金，是估值時常用的數字。`,
              `Free cash flow = cash from operations − capital expenditure: 115 − 80 = $35 million in the example. It is the cash left after maintaining and growing the business, available for dividends, buybacks, debt repayment or acquisitions, and is widely used in valuation.`],
        ['p', `在 IFRS 下，已付利息和已付股息可以列入經營或融資活動，比較不同公司時要留意它們的分類。`, `Under IFRS, interest and dividends paid may be shown in either operating or financing activities, so check the classification when comparing companies.`],
        ['w', 'sort', {
          cats: [[`經營活動`, `Operating`], [`投資活動`, `Investing`], [`融資活動`, `Financing`]],
          items: [
            { t: [`向客戶收取貨款`, `Cash collected from customers`], c: 0, x: [`日常業務的收款。`, `Collections from day-to-day business.`] },
            { t: [`支付供應商和員工`, `Payments to suppliers and staff`], c: 0, x: [`日常業務的支出。`, `Day-to-day business spending.`] },
            { t: [`購買新的生產設備`, `Buying new production equipment`], c: 1, x: [`購買長期資產屬投資活動。`, `Buying long-term assets is investing.`] },
            { t: [`收購另一間公司`, `Acquiring another company`], c: 1, x: [`收購屬投資活動。`, `Acquisitions are investing.`] },
            { t: [`發行新股集資`, `Issuing new shares`], c: 2, x: [`與股東的資金往來屬融資活動。`, `Raising money from shareholders is financing.`] },
            { t: [`償還銀行貸款`, `Repaying a bank loan`], c: 2, x: [`與債權人的資金往來屬融資活動。`, `Dealings with lenders are financing.`] }
          ]
        }],
        ['key', `現金流量表分為經營、投資和融資活動；間接法由淨利潤調整至經營現金流；自由現金流 = 經營現金流 − 資本開支。`,
                `The cash flow statement has operating, investing and financing sections; the indirect method adjusts net income to operating cash flow; free cash flow = operating cash flow − capital expenditure.`]
      ]
    },
    {
      id: 'l5',
      title: [`財務報表之間的聯繫`, `Links between financial statements`],
      blocks: [
        ['p', `三份報表不是各自獨立的，而是互相連繫：`, `The three statements are not separate; they are tied together:`],
        ['ul', [
          `損益表的<b>淨利潤</b>，扣除股息後加入資產負債表的<b>保留盈利</b>，亦是間接法經營現金流的起點。`,
          `現金流量表解釋資產負債表上<b>現金</b>由期初到期末的變化。`,
          `<b>資本開支</b>在現金流量表列為投資活動，同時增加資產負債表的物業、廠房及設備；<b>折舊</b>在損益表列為開支，並減少資產的賬面值。`,
          `應收帳款、存貨和應付帳款的變動，把損益表的權責發生制數字調整為現金。`,
          `借貸和發行股份在現金流量表列為融資活動，並改變資產負債表的負債和股東權益。`
        ], [
          `<b>Net income</b> from the income statement, less dividends, adds to <b>retained earnings</b> on the balance sheet, and is the starting point of operating cash flow under the indirect method.`,
          `The cash flow statement explains how <b>cash</b> on the balance sheet moved from the start to the end of the period.`,
          `<b>Capital expenditure</b> appears in investing cash flows and adds to property, plant and equipment; <b>depreciation</b> is an expense on the income statement and reduces the assets' carrying value.`,
          `Changes in receivables, inventory and payables convert accrual figures on the income statement into cash.`,
          `Borrowing and issuing shares appear in financing cash flows and change liabilities and equity on the balance sheet.`
        ]],
        ['p', `用下面的情境，一步步看一宗交易怎樣同時影響三份報表。`, `Work through the scenario below to see how one transaction flows through all three statements.`],
        ['w', 'steps', {
          scenario: [
            `一間公司以現金 100 萬元購買一部可以使用五年的新機器，並按直線法每年折舊 20 萬元。`,
            `A company pays $1 million in cash for a new machine with a five-year life, depreciated on a straight-line basis at $200,000 a year.`
          ],
          steps: [
            { title: [`資產負債表`, `Balance sheet`], q: [`購買機器的一刻，資產負債表會怎樣？`, `At the moment of purchase, what happens on the balance sheet?`], opts: [
              { t: [`現金減少 100 萬元，設備增加 100 萬元，總資產不變`, `Cash falls by $1 million and equipment rises by $1 million; total assets are unchanged`], ok: true, fb: [`正確。一項資產換成另一項資產，負債和股東權益都沒有改變。`, `Right. One asset is swapped for another; liabilities and equity are unchanged.`] },
              { t: [`總資產減少 100 萬元`, `Total assets fall by $1 million`], ok: false, fb: [`現金雖然減少，但換來了價值相同的設備。`, `Cash falls, but equipment of the same value comes in.`] },
              { t: [`股東權益減少 100 萬元`, `Equity falls by $1 million`], ok: false, fb: [`購買資產不是開支，不會即時減少利潤或股東權益。`, `Buying an asset is not an expense, so profit and equity don't fall at once.`] }
            ] },
            { title: [`現金流量表`, `Cash flow statement`], q: [`這 100 萬元支出列在現金流量表的哪一部分？`, `Where does the $1 million payment go on the cash flow statement?`], opts: [
              { t: [`經營活動`, `Operating activities`], ok: false, fb: [`購買長期資產不屬日常經營。`, `Buying a long-term asset is not a day-to-day operating item.`] },
              { t: [`投資活動`, `Investing activities`], ok: true, fb: [`正確。這是資本開支，列為投資活動的現金流出。`, `Right. It is capital expenditure, an investing outflow.`] },
              { t: [`融資活動`, `Financing activities`], ok: false, fb: [`融資活動涉及借貸、股份和股息，與購買設備無關。`, `Financing covers borrowing, shares and dividends, not buying equipment.`] }
            ] },
            { title: [`損益表`, `Income statement`], q: [`第一年年底，損益表上會怎樣？`, `At the end of the first year, what happens on the income statement?`], opts: [
              { t: [`開支增加 100 萬元`, `Expenses rise by $1 million`], ok: false, fb: [`機器的成本按使用年期分攤，不會一次過列作開支。`, `The machine's cost is spread over its life, not expensed at once.`] },
              { t: [`沒有影響`, `No effect`], ok: false, fb: [`使用機器會產生折舊開支。`, `Using the machine creates a depreciation expense.`] },
              { t: [`折舊開支 20 萬元，令稅前利潤減少 20 萬元`, `A $200,000 depreciation expense reduces pre-tax profit by $200,000`], ok: true, fb: [`正確。同時，資產負債表上機器的賬面值降至 80 萬元。`, `Right. On the balance sheet, the machine's carrying value falls to $800,000.`] }
            ] },
            { title: [`回到現金流量表`, `Back to cash flow`], q: [`用間接法計算經營現金流時，這 20 萬元折舊怎樣處理？`, `Using the indirect method, how is the $200,000 of depreciation treated in operating cash flow?`], opts: [
              { t: [`加回淨利潤，因為它不涉及現金`, `Added back to net income, because it involves no cash`], ok: true, fb: [`正確。現金在購買時已經付出，折舊只是把成本分攤到各年。`, `Right. The cash went out at purchase; depreciation just spreads the cost over the years.`] },
              { t: [`從淨利潤中再扣除一次`, `Deducted from net income again`], ok: false, fb: [`淨利潤已經扣除了折舊，再扣就會重複計算。`, `Net income already reflects depreciation; deducting it again would double count.`] },
              { t: [`列入融資活動`, `Shown in financing activities`], ok: false, fb: [`折舊與資金提供者無關。`, `Depreciation has nothing to do with providers of capital.`] }
            ] }
          ],
          end: [
            `總結：購買機器時，現金變成設備（資產負債表），現金流出列為投資活動；之後每年的折舊減少利潤（損益表）和設備的賬面值，但在經營現金流中加回。三份報表因此互相吻合。`,
            `In summary: on purchase, cash turns into equipment (balance sheet) and the outflow is an investing cash flow; each year's depreciation then reduces profit (income statement) and the equipment's carrying value, and is added back in operating cash flow. The three statements stay in agreement.`
          ]
        }],
        ['key', `淨利潤連接損益表和保留盈利，也是經營現金流的起點；現金流量表解釋現金的變化；資本開支和折舊在三份報表中都有反映。`,
                `Net income links the income statement to retained earnings and starts operating cash flow; the cash flow statement explains the change in cash; capital spending and depreciation show up in all three statements.`]
      ]
    },
    {
      id: 'l6',
      title: [`財務報表分析`, `Financial statement analysis`],
      blocks: [
        ['p', `財務比率把報表上的數字轉化為可以比較的指標。比率本身意義有限，要與公司過去的表現（趨勢分析）和同業（橫向比較）比較，才能找出問題和機會。`,
              `Financial ratios turn statement figures into comparable measures. A ratio on its own means little; it must be compared with the company's own history (trend analysis) and with peers (cross-sectional analysis) to reveal problems and opportunities.`],
        ['tbl', {
          head: [[`類別`, `Category`], [`例子`, `Examples`], [`回答甚麼問題`, `Question answered`]],
          rows: [
            [[`盈利能力`, `Profitability`], [`毛利率、經營利潤率、資產回報率（ROA）、股本回報率（ROE）`, `Gross and operating margin, return on assets (ROA), return on equity (ROE)`], [`公司賺錢的效率有多高？`, `How efficiently does the company make money?`]],
            [[`流動性`, `Liquidity`], [`流動比率、速動比率`, `Current ratio, quick ratio`], [`能否應付短期債務？`, `Can it meet short-term obligations?`]],
            [[`償債能力`, `Solvency`], [`債務對股本比率、利息覆蓋率（經營利潤 ÷ 利息開支）`, `Debt-to-equity, interest coverage (operating profit ÷ interest expense)`], [`長期債務負擔是否可以承受？`, `Is the long-term debt burden manageable?`]],
            [[`營運效率`, `Efficiency`], [`資產周轉率、存貨周轉率、應收帳款周轉日數`, `Asset turnover, inventory turnover, days sales outstanding`], [`資產運用得有多好？`, `How well are assets used?`]],
            [[`估值`, `Valuation`], [`市盈率、市賬率、股息率`, `Price-to-earnings, price-to-book, dividend yield`], [`市場對公司的定價是否合理？`, `Is the market price reasonable?`]]
          ]
        }],
        ['h3', `杜邦分析`, `DuPont analysis`],
        ['f', [`ROE = 淨利潤率 × 資產周轉率 × 權益乘數`, `ROE = net margin × asset turnover × equity multiplier`], `即 (淨利潤 ÷ 收入) × (收入 ÷ 總資產) × (總資產 ÷ 股東權益)`, `That is (net income ÷ revenue) × (revenue ÷ assets) × (assets ÷ equity)`],
        ['p', `杜邦分析把 ROE 拆成三部分，找出高回報的來源：是因為利潤率高、資產運用得好，還是因為借得多？靠槓桿推高的 ROE，風險也較高。在下面的計算器試試提高借貸（減少股東權益），看看 ROE 怎樣變化。`,
              `DuPont analysis splits ROE into three parts to show where a high return comes from: high margins, efficient use of assets, or heavy borrowing? An ROE pushed up by leverage carries more risk. Try more borrowing (less equity) below and watch ROE change.`],
        ['w', 'dupont', { ni: 90, rev: 1000, assets: 900, equity: 450 }],
        ['h3', `局限與警號`, `Limits and red flags`],
        ['ul', [
          `會計政策和估計（例如折舊年期、收入確認）會影響數字，比較不同公司時要調整。`,
          `一次性項目、季節性因素和收購會扭曲趨勢。`,
          `警號包括：利潤持續增長但經營現金流落後、應收帳款或存貨增長遠快於收入、經常更換核數師或重列報表，以及複雜而不透明的關連交易。`
        ], [
          `Accounting policies and estimates — depreciation lives, revenue recognition — affect the numbers, so adjust when comparing companies.`,
          `One-off items, seasonality and acquisitions distort trends.`,
          `Red flags include profits growing while operating cash flow lags, receivables or inventory growing much faster than sales, frequent auditor changes or restatements, and complex, opaque related-party dealings.`
        ]],
        ['ex', `例子：嘉漢林業（Sino-Forest）`, `Example: Sino-Forest`,
              `嘉漢林業是在多倫多證券交易所上市、業務在中國的林業公司。2011 年 6 月，沽空機構渾水（Muddy Waters）發表報告，指公司誇大林木資產和收入，股價隨即暴跌超過七成。公司在 2012 年 3 月申請破產保護；2017 年 7 月，安大略省證券事務監察委員會裁定公司和四名前高層行政人員欺詐。事後回看，複雜的中介安排和難以核實的資產，都是值得警惕的訊號。`,
              `Sino-Forest was a forestry company listed on the Toronto Stock Exchange with operations in China. In June 2011, short seller Muddy Waters published a report alleging the company had overstated its timber assets and revenue, and the shares fell by more than 75%. The company sought creditor protection in March 2012, and in July 2017 the Ontario Securities Commission found that the company and four former senior executives had committed fraud. In hindsight, complex intermediary arrangements and assets that were hard to verify were warning signs.`],
        ['key', `比率分為盈利能力、流動性、償債能力、營運效率和估值，要與歷史和同業比較；杜邦分析把 ROE 拆成利潤率、周轉率和槓桿；留意會計政策的影響和各種警號。`,
                `Ratios cover profitability, liquidity, solvency, efficiency and valuation, and must be compared over time and with peers; DuPont splits ROE into margin, turnover and leverage; watch for accounting effects and red flags.`]
      ]
    }
  ],
  quiz: [
    [`以下哪一方負責獨立審核財務報表？`, `Who independently audits the financial statements?`,
      [[`管理層`, `Management`], [`外部核數師`, `The external auditor`], [`準則制定機構`, `The standard setter`]], 1,
      `核數師獨立就報表是否公允反映公司狀況發表意見。`, `The auditor gives an independent opinion on whether the statements present fairly.`],
    [`公司總資產 800、總負債 500，股東權益是多少？`, `Total assets are 800 and total liabilities 500. Equity is…`,
      [[`300`, `300`], [`1,300`, `1,300`], [`500`, `500`]], 0,
      `股東權益 = 資產 − 負債 = 800 − 500 = 300。`, `Equity = assets − liabilities = 800 − 500 = 300.`],
    [`速動比率與流動比率的分別是？`, `How does the quick ratio differ from the current ratio?`,
      [[`它包括長期資產`, `It includes long-term assets`], [`它使用總負債`, `It uses total liabilities`], [`它不計存貨`, `It leaves out inventory`]], 2,
      `存貨不易迅速變現，所以速動比率把它剔除。`, `Inventory is hard to turn into cash quickly, so the quick ratio excludes it.`],
    [`在權責發生制下，收入在甚麼時候確認？`, `Under accrual accounting, when is revenue recognised?`,
      [[`賺取時，不論是否收到現金`, `When earned, whether or not cash is received`], [`只在實際收到現金的時候`, `Only when the cash is actually received`], [`在財政年度結束、結帳的時候`, `At the end of the financial year, when books close`]], 0,
      `權責發生制按經濟事件發生的時間確認，而不是按現金收付。`, `Accruals follow when the economic event happens, not when cash moves.`],
    [`收入 500、銷售成本 300、經營開支 120，經營利潤率是多少？`, `Revenue 500, cost of sales 300, operating expenses 120. The operating margin is…`,
      [[`40%`, `40%`], [`16%`, `16%`], [`24%`, `24%`]], 1,
      `經營利潤 = 500 − 300 − 120 = 80；80 ÷ 500 = 16%。`, `Operating profit = 500 − 300 − 120 = 80; 80 ÷ 500 = 16%.`],
    [`購買新廠房的現金支出，列在現金流量表的哪一部分？`, `Cash spent on a new plant appears in…`,
      [[`經營活動`, `operating activities`], [`融資活動`, `financing activities`], [`投資活動`, `investing activities`]], 2,
      `購買長期資產是資本開支，屬投資活動。`, `Buying long-term assets is capital expenditure, an investing flow.`],
    [`用間接法計算經營現金流時，折舊要怎樣處理？`, `Using the indirect method, depreciation is…`,
      [[`加回淨利潤`, `added back to net income`], [`從淨利潤扣除`, `deducted from net income`], [`忽略不計`, `ignored`]], 0,
      `折舊是不涉及現金的開支，淨利潤已扣除，所以要加回。`, `Depreciation is a non-cash expense already deducted in net income, so it is added back.`],
    [`淨利潤率 5%、資產周轉率 2、權益乘數 3，ROE 是多少？`, `Net margin 5%, asset turnover 2 and equity multiplier 3 give an ROE of…`,
      [[`10%`, `10%`], [`30%`, `30%`], [`15%`, `15%`]], 1,
      `5% × 2 × 3 = 30%。其中槓桿貢獻了很大部分，風險亦較高。`, `5% × 2 × 3 = 30%, with leverage doing much of the work — and adding risk.`]
  ],
  terms: [
    [`國際財務報告準則`, `IFRS`, `國際會計準則理事會制定的會計準則。`, `Accounting standards issued by the International Accounting Standards Board.`],
    [`核數師意見`, `Audit opinion`, `核數師對報表是否公允反映公司狀況的結論。`, `The auditor's conclusion on whether the statements present fairly.`],
    [`管理層討論與分析`, `MD&amp;A`, `管理層對業績、風險和前景的解釋。`, `Management's explanation of results, risks and outlook.`],
    [`資產負債表`, `Balance sheet`, `顯示某一天的資產、負債和股東權益的報表。`, `A statement of assets, liabilities and equity on a given date.`],
    [`會計恆等式`, `Accounting equation`, `資產 = 負債 + 股東權益。`, `Assets = liabilities + equity.`],
    [`流動資產`, `Current assets`, `預期一年內變現或用完的資產。`, `Assets expected to become cash or be used within a year.`],
    [`保留盈利`, `Retained earnings`, `累積的淨利潤減去已派的股息。`, `Cumulative net income less dividends paid.`],
    [`流動比率`, `Current ratio`, `流動資產除以流動負債。`, `Current assets divided by current liabilities.`],
    [`損益表`, `Income statement`, `顯示一段期間收入、開支和利潤的報表。`, `A statement of revenue, expenses and profit over a period.`],
    [`權責發生制`, `Accrual accounting`, `在賺取或產生時確認收入和開支。`, `Recognising revenue and expenses when earned or incurred.`],
    [`每股盈利`, `Earnings per share (EPS)`, `淨利潤除以流通股數。`, `Net income divided by shares outstanding.`],
    [`現金流量表`, `Cash flow statement`, `顯示現金來源和用途的報表。`, `A statement of where cash came from and went.`],
    [`自由現金流`, `Free cash flow`, `經營現金流減去資本開支。`, `Operating cash flow minus capital expenditure.`],
    [`折舊`, `Depreciation`, `把長期資產的成本分攤到使用年期。`, `Spreading a long-term asset's cost over its useful life.`],
    [`股本回報率`, `Return on equity (ROE)`, `淨利潤除以股東權益。`, `Net income divided by shareholders' equity.`],
    [`杜邦分析`, `DuPont analysis`, `把 ROE 拆成利潤率、資產周轉率和權益乘數。`, `Splitting ROE into margin, asset turnover and equity multiplier.`],
    [`利息覆蓋率`, `Interest coverage`, `經營利潤除以利息開支。`, `Operating profit divided by interest expense.`]
  ]
});
