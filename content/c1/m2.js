/* Course 1 · Module 2 — Structure of the Investment Industry (original content) */
IF.addModule({
  id: 'c1m2',
  intro: [
    `投資行業由不同種類的機構組成，每間機構內部又分成不同部門。本單元介紹投資公司的組織、主要職位和領導層，以及各類金融機構。`,
    `The industry is made up of many kinds of firm, and each firm is split into departments. This module covers how investment firms are organised, the main jobs and leadership roles, and the different kinds of financial institution.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`投資公司的結構`, `Structure of investment firms`],
      blocks: [
        ['p', `不論是資產管理公司還是投資銀行，投資公司內部的工作大致可以分成三部分：前台（front office）、中台（middle office）和後台（back office）。`,
              `Whether it is an asset manager or an investment bank, an investment firm's work broadly splits into three parts: the front office, the middle office and the back office.`],
        ['tbl', {
          head: [[`部門`, `Area`], [`主要工作`, `Main work`], [`典型職位`, `Typical roles`]],
          rows: [
            [[`前台`, `Front office`], [`直接產生收入：管理投資、交易、銷售和客戶關係。`, `Generates revenue directly: managing investments, trading, sales and client relationships.`], [`基金經理、分析員、交易員、銷售`, `Portfolio managers, analysts, traders, salespeople`]],
            [[`中台`, `Middle office`], [`監控和控制：風險管理、合規、業績計算、損益核對。`, `Monitoring and control: risk management, compliance, performance measurement, P&amp;L checks.`], [`風險分析員、合規主任、產品控制`, `Risk analysts, compliance officers, product control`]],
            [[`後台`, `Back office`], [`支援和處理：交收、結算、會計、資料和科技。`, `Support and processing: settlement, clearing, accounting, data and technology.`], [`營運、基金會計、IT`, `Operations, fund accounting, IT`]]
          ]
        }],
        ['p', `前台負責「做生意」，中台確保生意在可接受的風險和規則內進行，後台確保每一筆交易被準確記錄和交收。三者缺一不可：前台再賺錢，如果後台交收出錯或中台沒有控制好風險，公司都可能蒙受巨大損失。`,
              `The front office does the business, the middle office keeps it within acceptable risk and rules, and the back office makes sure every trade is recorded and settled correctly. All three matter: however profitable the front office is, a settlement failure or an unchecked risk can still cost the firm dearly.`],
        ['p', `點選下圖的職能，比較買方和賣方機構的分工。`, `Select a function below to compare how buy-side and sell-side firms divide the work.`],
        ['w', 'map', {
          views: [
            {
              label: [`買方（資產管理公司）`, `Buy side (asset manager)`],
              cols: [
                { title: [`前台`, `Front office`], items: [
                  { id: 'pm', label: [`基金經理`, `Portfolio managers`], d: [`決定投資組合買賣甚麼、持有多少，並對表現負責。`, `Decide what the portfolio buys and sells and how much to hold, and answer for performance.`] },
                  { id: 'ra', label: [`研究分析員`, `Research analysts`], d: [`研究公司和行業，為基金經理提供投資建議（買方研究）。`, `Research companies and industries and give recommendations to the portfolio managers (buy-side research).`] },
                  { id: 'bt', label: [`交易員`, `Traders`], d: [`把基金經理的決定變成實際交易，爭取最佳執行。`, `Turn the managers' decisions into actual trades and seek best execution.`] },
                  { id: 'rm', label: [`客戶關係`, `Client relations`], d: [`向機構和個人客戶匯報表現，了解他們的需要，並爭取新資金。`, `Report performance to institutional and individual clients, understand their needs and win new money.`] }
                ] },
                { title: [`中台`, `Middle office`], items: [
                  { id: 'risk', label: [`風險管理`, `Risk management`], d: [`量度投資組合的風險，檢查是否超出客戶的限額。`, `Measure portfolio risk and check it stays within client limits.`] },
                  { id: 'comp', label: [`合規`, `Compliance`], d: [`檢查交易是否符合法規、基金章程和投資指引。`, `Check trades against regulations, fund documents and investment guidelines.`] },
                  { id: 'perf', label: [`業績與歸因`, `Performance and attribution`], d: [`計算回報，分析回報來自哪些決定。`, `Calculate returns and analyse which decisions produced them.`] }
                ] },
                { title: [`後台`, `Back office`], items: [
                  { id: 'set', label: [`交收與對帳`, `Settlement and reconciliation`], d: [`確保交易完成交收，並核對內部紀錄與託管人的紀錄一致。`, `Make sure trades settle and that internal records match the custodian's.`] },
                  { id: 'fa', label: [`基金會計與估值`, `Fund accounting and valuation`], d: [`每日計算基金的資產淨值（NAV），處理費用和收入。`, `Calculate the fund's net asset value (NAV) daily and process fees and income.`] },
                  { id: 'tech', label: [`科技與資料`, `Technology and data`], d: [`維護投資組合管理、交易和會計系統，以及市場和參考資料。`, `Run the portfolio management, trading and accounting systems, and market and reference data.`] }
                ] }
              ]
            },
            {
              label: [`賣方（投資銀行）`, `Sell side (investment bank)`],
              cols: [
                { title: [`前台`, `Front office`], items: [
                  { id: 'sales', label: [`銷售`, `Sales`], d: [`向機構客戶推介產品和交易意念，接收客戶訂單。`, `Pitch products and trade ideas to institutional clients and take their orders.`] },
                  { id: 'trad', label: [`交易與做市`, `Trading and market making`], d: [`為客戶報價、承接交易，並管理由此產生的持倉風險。`, `Quote prices to clients, take the other side of trades and manage the resulting positions.`] },
                  { id: 'res', label: [`研究`, `Research`], d: [`發表公司和行業研究報告，供客戶參考（賣方研究）。`, `Publish company and industry research for clients (sell-side research).`] },
                  { id: 'ibd', label: [`投資銀行部`, `Investment banking`], d: [`協助企業發行股票和債券，並提供併購顧問服務。`, `Help companies issue shares and bonds, and advise on mergers and acquisitions.`] }
                ] },
                { title: [`中台`, `Middle office`], items: [
                  { id: 'mr', label: [`市場與信貸風險`, `Market and credit risk`], d: [`監控交易台的持倉風險和對手方風險。`, `Monitor the trading desks' position risk and counterparty risk.`] },
                  { id: 'pc', label: [`產品控制`, `Product control`], d: [`獨立核對交易台每日報告的損益（P&amp;L）和估值。`, `Independently check the desks' daily profit and loss (P&amp;L) and valuations.`] },
                  { id: 'sc', label: [`合規與監察`, `Compliance and surveillance`], d: [`監察交易是否涉及操縱市場或內幕交易等失當行為。`, `Watch trading for misconduct such as manipulation or insider dealing.`] }
                ] },
                { title: [`後台`, `Back office`], items: [
                  { id: 'ops', label: [`交收與結算`, `Settlement and clearing`], d: [`確認交易、與對手方核對，並完成資金和證券的交收。`, `Confirm trades, match them with counterparties and complete settlement of cash and securities.`] },
                  { id: 'col', label: [`抵押品管理`, `Collateral management`], d: [`按衍生工具的市值變化，向對手方追收或交付保證金。`, `Call or post margin with counterparties as derivative values change.`] },
                  { id: 'reg', label: [`監管報告`, `Regulatory reporting`], d: [`按規定向監管機構和交易資料庫報告交易。`, `Report trades to regulators and trade repositories as required.`] },
                  { id: 'it', label: [`科技`, `Technology`], d: [`開發和維護交易、風險、交收和報告系統。`, `Build and maintain trading, risk, settlement and reporting systems.`] }
                ] }
              ]
            }
          ]
        }],
        ['dev', `交易系統的開發團隊雖然在組織上可能屬於科技部門，但他們的工具直接服務前台交易員，所以常被稱為「前台科技」（front-office technology）。了解前、中、後台各自需要甚麼資料，是設計系統介面的基礎：前台要速度，中台要準確和完整，後台要可追溯。`,
                `A team building trading tools may report into technology, but its tools serve front-office traders directly, which is why it is often called front-office technology. Knowing what each area needs is the basis for designing system interfaces: the front office needs speed, the middle office accuracy and completeness, the back office traceability.`],
        ['key', `前台創造收入，中台控制風險和合規，後台負責交收、會計和科技支援；買方和賣方的前台工作不同，但三層結構相似。`,
                `The front office generates revenue, the middle office controls risk and compliance, and the back office handles settlement, accounting and technology; buy-side and sell-side front offices differ, but the three layers are similar.`]
      ]
    },
    {
      id: 'l2',
      title: [`投資公司的員工與領導層`, `Investment firm staff and leadership`],
      blocks: [
        ['p', `投資公司的職位很多元。以下是常見的職位，以及他們每天實際做的事。`, `Jobs in investment firms are varied. Here are common roles and what they actually do each day.`],
        ['tbl', {
          head: [[`職位`, `Role`], [`主要職責`, `Main responsibilities`]],
          rows: [
            [[`基金經理`, `Portfolio manager`], [`決定買賣甚麼、持有多少，並對投資組合的表現負責。`, `Decides what to buy and sell and how much to hold; accountable for the portfolio's performance.`]],
            [[`研究分析員`, `Research analyst`], [`研究公司、行業或經濟，提出投資建議。買方分析員為公司內部的基金經理服務；賣方分析員的報告則提供給客戶。`, `Researches companies, industries or economies and makes recommendations. Buy-side analysts serve in-house portfolio managers; sell-side analysts publish for clients.`]],
            [[`交易員`, `Trader`], [`以最佳條件執行買賣，控制交易成本和對市場的影響。`, `Executes trades on the best terms, controlling costs and market impact.`]],
            [[`銷售／客戶關係經理`, `Sales / relationship manager`], [`了解客戶需要，介紹產品和服務，維繫長期關係。`, `Understands client needs, presents products and services, maintains the relationship.`]],
            [[`風險經理`, `Risk manager`], [`量度和監控市場、信貸、流動性和營運風險。`, `Measures and monitors market, credit, liquidity and operational risk.`]],
            [[`合規主任`, `Compliance officer`], [`確保公司和員工遵守法規和內部政策。`, `Makes sure the firm and its staff follow laws, regulations and internal policies.`]],
            [[`營運人員`, `Operations staff`], [`處理交收、對帳、公司行動和各類報告。`, `Handles settlement, reconciliations, corporate actions and reporting.`]],
            [[`科技人員`, `Technology staff`], [`開發和維護交易、風險和會計等系統，並管理資料。`, `Builds and maintains trading, risk and accounting systems and manages data.`]]
          ]
        }],
        ['h3', `領導層`, `Leadership`],
        ['p', `公司由董事會（board of directors）監督，管理層負責日常營運。常見的高層職位包括：行政總裁（CEO）負責整體策略；投資總監（CIO）負責投資方針；財務總監（CFO）負責財務；營運總監（COO）負責營運；風險總監（CRO）和合規總監（CCO）分別負責風險和合規；科技總監（CTO）負責科技。`,
              `A board of directors oversees the firm, and management runs it day to day. Common senior roles: the chief executive officer (CEO) sets overall strategy; the chief investment officer (CIO) sets investment policy; the chief financial officer (CFO) runs finance; the chief operating officer (COO) runs operations; the chief risk officer (CRO) and chief compliance officer (CCO) oversee risk and compliance; and the chief technology officer (CTO) leads technology.`],
        ['p', `風險和合規部門通常要獨立於前台，直接向高層或董事會匯報。這種「職能分離」（separation of duties）可以避免為了追求收入而忽視風險：負責賺錢的人，不應同時負責檢查自己的風險。`,
              `Risk and compliance usually need to be independent of the front office and report to senior management or the board. This separation of duties stops the pursuit of revenue from overriding risk control: the people who make the money should not also be the ones checking their own risk.`],
        ['ex', `例子：職能分離失效的代價`, `Example: what happens when separation of duties fails`,
              `1995 年，英國霸菱銀行（Barings）的新加坡交易員李森（Nick Leeson）同時掌管交易和後台交收，得以把巨額虧損藏在一個隱蔽帳戶內。虧損最終高達約 8.27 億英鎊，令這間有二百多年歷史的銀行倒閉。`,
              `In 1995, Barings trader Nick Leeson in Singapore controlled both trading and back-office settlement, which let him hide huge losses in a secret account. The losses reached about £827 million and brought down the bank, which was more than two centuries old.`],
        ['warn', `「中台和後台不重要」是常見誤解。很多金融醜聞和損失，正是因為監控和處理流程出現漏洞，而不是因為投資判斷錯誤。`,
                 `A common misconception is that the middle and back offices don't matter. Many financial scandals and losses came from gaps in controls and processing, not from bad investment calls.`],
        ['key', `投資公司由不同職能組成；風險和合規需要獨立於前台，由董事會監督的領導層對整體負責。`,
                `Investment firms combine many functions; risk and compliance must be independent of the front office, and leadership overseen by the board is accountable for the whole.`]
      ]
    },
    {
      id: 'l3',
      title: [`金融機構`, `Financial institutions`],
      blocks: [
        ['p', `投資行業與其他金融機構緊密相連。認識它們的分別，有助理解資金和風險怎樣在金融體系內流動。`,
              `The investment industry is closely linked to other financial institutions. Knowing how they differ helps you follow how money and risk move through the financial system.`],
        ['tbl', {
          head: [[`機構`, `Institution`], [`主要業務`, `Main business`]],
          rows: [
            [[`商業銀行`, `Commercial banks`], [`接受存款、提供貸款和支付服務。`, `Take deposits, make loans and provide payment services.`]],
            [[`投資銀行`, `Investment banks`], [`承銷證券、提供併購顧問、交易和做市。`, `Underwrite securities, advise on mergers, trade and make markets.`]],
            [[`保險公司`, `Insurance companies`], [`承保風險並投資保費，是債券市場的大買家。`, `Underwrite risks and invest premiums; major buyers of bonds.`]],
            [[`退休基金`, `Pension funds`], [`為成員累積和投資退休資產。`, `Accumulate and invest retirement assets for members.`]],
            [[`資產管理公司`, `Asset managers`], [`管理基金和獨立帳戶，收取管理費。`, `Run funds and separate accounts for management fees.`]],
            [[`信用合作社`, `Credit unions`], [`由會員擁有的存款和貸款機構。`, `Member-owned deposit-taking and lending institutions.`]],
            [[`市場基建`, `Market infrastructure`], [`交易所、結算所、中央證券存管處和託管銀行。`, `Exchanges, clearing houses, central securities depositories and custodian banks.`]],
            [[`中央銀行`, `Central bank`], [`制定貨幣政策、充當最後貸款人，並守護金融體系的穩定。`, `Sets monetary policy, acts as lender of last resort and safeguards financial stability.`]]
          ]
        }],
        ['p', `不同機構受不同規則監管。吸收存款的銀行涉及大眾的存款和支付系統，所以受到最嚴格的資本和流動性要求；資產管理公司管理的是客戶的資產，而不是自己的資產負債表，所以監管重點在於行為和披露。`,
              `Different institutions face different rules. Deposit-taking banks hold the public's deposits and run payment systems, so they face the strictest capital and liquidity requirements. Asset managers manage client assets rather than their own balance sheet, so their regulation focuses on conduct and disclosure.`],
        ['p', `另一個重要分別，是機構以「主事人」還是「代理人」身份行事。銀行借出的是自己的資產負債表，貸款出事要自己承擔；資產管理公司只是代客戶投資，投資的盈虧歸客戶所有，但它要對管理的質素負責。`,
              `Another key distinction is whether an institution acts as principal or agent. A bank lends from its own balance sheet and bears the loss if a loan goes bad; an asset manager invests on clients' behalf, so gains and losses belong to the clients, but it answers for the quality of its management.`],
        ['ca', `在加拿大，聯邦監管的銀行和保險公司由金融機構監管署（OSFI）負責審慎監管；合資格存款由加拿大存款保險公司（CDIC）提供保障；證券和投資公司則主要由省級證券監管機構和加拿大投資監管組織（CIRO）監管。`,
              `In Canada, the Office of the Superintendent of Financial Institutions (OSFI) handles prudential supervision of federally regulated banks and insurers; eligible deposits are protected by the Canada Deposit Insurance Corporation (CDIC); and securities and investment firms are mainly overseen by provincial securities regulators and the Canadian Investment Regulatory Organization (CIRO).`],
        ['key', `銀行、保險公司、退休基金、資產管理公司和市場基建各有角色；業務性質，以及以主事人還是代理人身份行事，決定了它們受甚麼規則監管。`,
                `Banks, insurers, pension funds, asset managers and market infrastructure each play a role; the nature of the business, and whether a firm acts as principal or agent, shapes how it is regulated.`]
      ]
    }
  ],
  quiz: [
    [`以下哪個部門最直接產生收入？`, `Which area generates revenue most directly?`,
      [[`前台`, `The front office`], [`中台`, `The middle office`], [`後台`, `The back office`]], 0,
      `前台負責投資、交易和銷售，直接產生收入。`, `The front office invests, trades and sells, so it generates revenue directly.`],
    [`監控交易員的風險限額，通常屬於哪個部門？`, `Monitoring traders' risk limits usually belongs to…`,
      [[`前台`, `the front office`], [`中台`, `the middle office`], [`後台`, `the back office`]], 1,
      `風險管理是中台的核心職能，而且要獨立於前台。`, `Risk management is a core middle-office function and must be independent of the front office.`],
    [`交易交收和對帳由哪個部門負責？`, `Who handles trade settlement and reconciliation?`,
      [[`前台`, `The front office`], [`中台`, `The middle office`], [`後台`, `The back office`]], 2,
      `交收、對帳和會計都是後台工作。`, `Settlement, reconciliation and accounting are back-office work.`],
    [`為甚麼風險和合規部門需要獨立於前台？`, `Why should risk and compliance be independent of the front office?`,
      [[`為了減少前台的人手和成本`, `To cut front-office headcount and costs`], [`因為他們不需要使用前台的資料`, `Because they need no data from the front office`], [`避免為追求收入而忽視風險`, `So revenue targets don't override risk control`]], 2,
      `負責賺錢的人不應同時檢查自己的風險，這就是職能分離。`, `The people who make the money shouldn't check their own risk: that is separation of duties.`],
    [`賣方研究分析員的報告主要給誰看？`, `Who mainly reads a sell-side analyst's reports?`,
      [[`客戶，例如買方機構`, `Clients, such as buy-side firms`], [`公司內部的基金經理`, `In-house portfolio managers`], [`中央銀行`, `The central bank`]], 0,
      `賣方研究提供給客戶；買方研究才是為公司內部的基金經理服務。`, `Sell-side research is published for clients; buy-side research serves in-house managers.`],
    [`投資總監（CIO）主要負責甚麼？`, `What is the chief investment officer mainly responsible for?`,
      [[`交收`, `Settlement`], [`人力資源`, `Human resources`], [`投資方針`, `Investment policy`]], 2,
      `CIO 負責公司整體的投資方針和投資團隊。`, `The CIO sets the firm's investment policy and leads the investment team.`],
    [`為甚麼吸收存款的銀行受到最嚴格的資本要求？`, `Why do deposit-taking banks face the strictest capital requirements?`,
      [[`因為它們是金融業中規模最小的機構`, `They are the smallest firms in the financial sector`], [`因為它們涉及大眾存款和支付系統`, `They hold the public's deposits and run payment systems`], [`因為它們不受其他監管規則約束`, `No other rules apply to them`]], 1,
      `銀行倒閉會直接影響存戶和支付系統，所以要有足夠資本承受虧損。`, `A bank failure hits depositors and payment systems directly, so banks need enough capital to absorb losses.`],
    [`資產管理公司代客戶投資時，投資的盈虧屬於誰？`, `When an asset manager invests for clients, whose gains and losses are they?`,
      [[`客戶`, `The clients'`], [`資產管理公司`, `The asset manager's`], [`中央銀行`, `The central bank's`]], 0,
      `資產管理公司是代理人，盈虧歸客戶；但它要為管理的質素負責。`, `The manager acts as agent, so results belong to clients — but it answers for the quality of its management.`]
  ],
  terms: [
    [`前台`, `Front office`, `直接產生收入的部門，例如投資、交易和銷售。`, `The revenue-generating area: investing, trading and sales.`],
    [`中台`, `Middle office`, `負責風險管理、合規和業績計算等監控工作的部門。`, `The area handling control work such as risk, compliance and performance measurement.`],
    [`後台`, `Back office`, `負責交收、會計、資料和科技支援的部門。`, `The area handling settlement, accounting, data and technology.`],
    [`職能分離`, `Separation of duties`, `把賺錢和監控的職責分給不同的人，以防弊端。`, `Splitting revenue-making and control duties between different people to prevent abuse.`],
    [`資產淨值`, `Net asset value (NAV)`, `基金資產減去負債後的價值，通常以每單位計算。`, `A fund's assets minus its liabilities, usually expressed per unit.`],
    [`產品控制`, `Product control`, `獨立核對交易台損益和估值的中台職能。`, `The middle-office function that independently checks trading P&amp;L and valuations.`],
    [`投資總監`, `Chief investment officer (CIO)`, `負責公司投資方針的最高主管。`, `The senior executive responsible for investment policy.`],
    [`風險總監`, `Chief risk officer (CRO)`, `負責公司整體風險管理的最高主管。`, `The senior executive responsible for firm-wide risk management.`],
    [`合規總監`, `Chief compliance officer (CCO)`, `負責公司遵守法規和內部政策的最高主管。`, `The senior executive responsible for compliance with laws and policies.`],
    [`託管銀行`, `Custodian bank`, `替客戶保管證券並處理相關事務的銀行。`, `A bank that holds securities for clients and handles related events.`],
    [`中央證券存管處`, `Central securities depository (CSD)`, `集中記錄證券擁有權的機構。`, `An institution that records ownership of securities centrally.`],
    [`最後貸款人`, `Lender of last resort`, `在危機時向銀行提供緊急資金的中央銀行角色。`, `The central bank's role of providing emergency funding to banks in a crisis.`]
  ]
});
