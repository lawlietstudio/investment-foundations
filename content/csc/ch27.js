/* CSC · Section 8 · Chapter 27 — Working with the institutional client (original content) */
IF.addModule({
  id: 'ch27',
  intro: [
    `機構投資者管理大量的資金，在市場上的交易量遠超零售投資者。本章介紹主要的機構投資者和投資交易商服務他們的部門，機構交易的方式和最佳執行的要求，股票研究和處理重大未公開資料的規則，以及機構客戶的投資政策和其他服務需要。`,
    `Institutional investors manage huge pools of money and account for far more trading than retail investors. This chapter covers the main institutional investors and the dealer departments that serve them, how institutions trade and what best execution requires, equity research and the rules for handling material non-public information, and institutional clients' investment policies and other service needs.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`機構投資者和交易商的機構業務`, `Institutional investors and the dealer's institutional business`],
      blocks: [
        ['tbl', {
          head: [[`機構投資者`, `Institution`], [`主要目標和限制`, `Main goals and constraints`]],
          rows: [
            [[`退休金計劃`, `Pension plans`], [`界定福利計劃要配合長期的退休金負債；界定供款計劃由成員選擇投資；規模大、投資年期長`, `Defined benefit plans must match long-term pension liabilities; defined contribution members choose investments; large and long-horizon`]],
            [[`保險公司`, `Insurance companies`], [`配合保單負債，重視資本要求和信貸質素，大量持有債券`, `Match policy liabilities, with close attention to capital rules and credit quality; large bond holders`]],
            [[`互惠基金、ETF 和資產管理公司`, `Mutual fund, ETF and asset managers`], [`按基金的目標和 NI 81-102 的限制投資，與基準比較表現`, `Invest by each fund's objective and NI 81-102 limits, judged against benchmarks`]],
            [[`對沖基金`, `Hedge funds`], [`交易頻繁，使用槓桿、沽空和衍生工具，需要主經紀服務`, `Trade actively with leverage, shorts and derivatives, needing prime brokerage`]],
            [[`捐贈基金和基金會`, `Endowments and foundations`], [`永續存在，要平衡每年的支出需要和保持實際購買力`, `Perpetual, balancing annual spending with preserving real purchasing power`]],
            [[`主權財富基金和政府機構`, `Sovereign wealth funds and government bodies`], [`規模龐大，投資年期很長，常投資於另類資產`, `Very large and very long-horizon, often heavy in alternatives`]]
          ]
        }],
        ['p', `投資交易商的機構業務通常包括：<b>機構銷售</b>（向基金經理推介股票、債券和研究）、<b>交易</b>（以代理或主事人身份執行交易，並為證券做市）、<b>研究</b>（分析公司和行業）、<b>投資銀行</b>（為發行人融資和提供併購意見）和<b>資本市場</b>（例如定息、外匯和衍生工具交易）。很多交易商亦提供主經紀、證券借貸和託管等服務。`,
              `A dealer's institutional business usually includes <b>institutional sales</b> (pitching stocks, bonds and research to portfolio managers), <b>trading</b> (executing as agent or principal and making markets), <b>research</b> (analysing companies and industries), <b>investment banking</b> (financing issuers and advising on M&amp;A) and <b>capital markets</b> (such as fixed income, foreign exchange and derivatives trading). Many also offer prime brokerage, securities lending and custody.`],
        ['ca', `證券規則容許向符合條件的機構「<b>獲准客戶</b>」（permitted client）提供較少的某些保障：例如非個人的獲准客戶如以書面放棄，交易商毋須為其交易進行適合性評估（全權委託戶口除外）。但公平交易、最佳執行和利益衝突的要求仍然適用。`,
               `Securities rules let dealers give some protections in lighter form to qualifying institutional "<b>permitted clients</b>": for example, a permitted client that is not an individual can waive the suitability assessment in writing (except for managed accounts). Fair dealing, best execution and conflict rules still apply.`]
      ]
    },
    {
      id: 'l2',
      title: [`機構交易和最佳執行`, `Institutional trading and best execution`],
      blocks: [
        ['p', `機構的交易量很大，一次過在交易所下單會推高（或壓低）價格，稱為<b>市場衝擊</b>。所以機構交易員會用不同的方法執行大額交易：`,
              `Institutional orders are large, and dumping them on an exchange at once would push the price up or down, the <b>market impact</b>. So institutional traders execute big orders in several ways:`],
        ['ul', [`<b>代理交易</b>：交易商代客戶在市場上分批買賣，收取佣金，價格風險由客戶承擔。`,
                `<b>主事人（風險）交易</b>：交易商以自己的資金一次過買入客戶的整批股份（block），再慢慢在市場賣出，承擔價格風險，報價通常有折讓。`,
                `<b>組合（程式）交易</b>：一次過買賣一籃子股票，例如基金調整指數成分時。`,
                `<b>演算法交易</b>：用電腦程式把大單拆細，按時間（TWAP）、成交量（VWAP）或執行落差等目標自動執行。`,
                `<b>暗池</b>：不公開顯示買賣盤的交易平台，例如 MATCHNow，讓大單在不洩露意向下配對；加拿大有規則限制暗池交易的條件，以保障公開市場的價格發現。`],
               [`<b>Agency trading</b>: the dealer works the order in the market in pieces for a commission, with the client bearing price risk.`,
                `<b>Principal (risk) trading</b>: the dealer buys the whole block with its own capital and works it out over time, taking the price risk, usually at a discount.`,
                `<b>Portfolio (program) trading</b>: buying or selling a basket of stocks at once, such as when an index changes.`,
                `<b>Algorithmic trading</b>: software slices large orders and executes them against targets such as time (TWAP), volume (VWAP) or implementation shortfall.`,
                `<b>Dark pools</b>: venues that do not display orders, such as MATCHNow, letting large orders match without revealing intent; Canadian rules limit when dark trades can occur, to protect price discovery on lit markets.`]],
        ['w', 'vwap', { title: [`成交量加權平均價（VWAP）`, `Volume-weighted average price (VWAP)`], side: 'buy', fill: 50.12, qty: 50000 }],
        ['h3', `市場結構和最佳執行`, `Market structure and best execution`],
        ['p', `加拿大的股票在多個<b>交易市場</b>買賣，包括多倫多證券交易所、TSX Alpha、Cboe Canada、Nasdaq CXC 和多個另類交易系統（ATS）。<b>訂單保護規則</b>（order protection rule）要求交易不可以「穿越」其他受保護市場上更好的可見價格；CIRO 執行的<b>統一市場誠信規則</b>（UMIR）規管操縱市場、優先處理客戶訂單和公平交易等。交易商亦有<b>最佳執行</b>的責任：要考慮價格、速度、成交的確定性和整體成本，為客戶取得最有利的結果。`,
              `Canadian stocks trade on several <b>marketplaces</b>, including the TSX, TSX Alpha, Cboe Canada, Nasdaq CXC and various alternative trading systems (ATSs). The <b>order protection rule</b> bars trading through better visible prices on other protected marketplaces, and the <b>Universal Market Integrity Rules (UMIR)</b> administered by CIRO cover manipulation, client-order priority and fair dealing. Dealers also owe <b>best execution</b>: weighing price, speed, certainty of execution and overall cost to get the most favourable result for clients.`],
        ['now', `TMX Group 在 2026 年 4 月宣布向 Cboe Global Markets 收購 Cboe Canada（包括 MATCHNow 和 NEO 交易平台）及 Cboe Australia。澳洲部分已於 2026 年 7 月完成；加拿大部分宣布時表示要待證券監管機構和競爭局批准，最新進展應以官方公告為準。如果完成，加拿大的交易所營運商數目會減少，市場結構和交易費用可能隨之改變。`,
                `In April 2026, TMX Group agreed to buy Cboe Canada (including the MATCHNow and NEO trading platforms) and Cboe Australia from Cboe Global Markets. The Australian part closed in July 2026; the Canadian part was announced as subject to securities regulator and Competition Bureau approval, so check official announcements for the latest. If completed, Canada would have fewer exchange operators, which could change market structure and trading fees.`],
        ['p', `機構客戶有時以部分交易佣金換取交易商或第三方提供的研究，稱為<b>佣金分攤安排</b>（commission sharing arrangement，又稱「軟錢」）。NI 23-102 只容許以客戶的佣金支付與執行交易或投資決定直接相關的研究和服務，經理要向客戶披露安排，並確保客戶從中受益。`,
              `Institutional clients sometimes use part of their trading commissions to pay for research from the dealer or third parties, a <b>commission sharing arrangement</b> ("soft dollars"). NI 23-102 allows client commissions to pay only for order execution and research that directly supports investment decisions; managers must disclose the arrangement and make sure clients benefit.`]
      ]
    },
    {
      id: 'l3',
      title: [`股票研究和重大未公開資料`, `Equity research and material non-public information`],
      blocks: [
        ['p', `<b>賣方分析員</b>為投資交易商工作，研究公司和行業，發表報告並向機構客戶推介；<b>買方分析員</b>為基金經理工作，只為自己的公司作投資決定。一份典型的研究報告包括：投資論點、盈利和現金流預測、估值方法和<b>目標價</b>、評級（例如跑贏大市、與大市同步、跑輸大市），以及主要風險。`,
              `<b>Sell-side analysts</b> work for dealers, researching companies and industries, publishing reports and pitching them to institutional clients; <b>buy-side analysts</b> work for asset managers and support only their own firm's decisions. A typical report sets out the investment thesis, earnings and cash flow forecasts, the valuation method and <b>target price</b>, a rating (such as outperform, market perform or underperform) and the key risks.`],
        ['h3', `研究的獨立性`, `Research independence`],
        ['ul', [`CIRO 的規則要求研究報告披露交易商和分析員的利益衝突，例如交易商在過去 12 個月是否為該公司提供投資銀行服務、是否持有大量股份。`,
                `分析員不可以在發表報告前後的限制期內買賣相關證券，亦不可以作出與自己建議相反的交易。`,
                `投資銀行部門不可以影響研究的評級或內容，分析員的報酬亦不可以直接與個別投資銀行交易掛鈎。`],
               [`CIRO rules require research reports to disclose the dealer's and analyst's conflicts, such as whether the dealer provided investment banking services to the company in the past 12 months or holds a large stake.`,
                `Analysts may not trade the securities in a restricted period around a report, or trade against their own recommendations.`,
                `Investment banking may not influence ratings or content, and analyst pay may not be tied directly to specific banking deals.`]],
        ['h3', `資訊屏障`, `Information barriers`],
        ['p', `投資銀行部門經常接觸未公開的重大資料，例如未宣布的收購。交易商要設立<b>資訊屏障</b>（俗稱「中國牆」），把這些資料隔離在「私人方」，不讓銷售、交易和研究等「公眾方」的員工知道。涉及未公開交易的證券會列入<b>觀察名單</b>（只有合規部知道，用來監察交易），或在交易公開後列入<b>限制名單</b>（限制公司和員工的交易及研究）。上市公司亦不可以選擇性地只向部分分析員或投資者披露重大資料（NP 51-201）。`,
              `Investment banking routinely handles material non-public information, such as unannounced takeovers. Dealers must maintain <b>information barriers</b> (often called "Chinese walls") to keep it on the "private side", away from public-side staff in sales, trading and research. Securities involved in non-public deals go on a <b>watch list</b> (known only to compliance and used to monitor trading) or, once a deal is public, a <b>restricted list</b> (limiting the firm's and staff's trading and research). Listed companies also may not disclose material information selectively to some analysts or investors (NP 51-201).`],
        ['w', 'steps', {
          scenario: [`你是一位機構銷售員。午飯時，一位投資銀行部的同事無意中提到「下星期一我們會宣布替 Northfield Mining 收購一間公司，價錢相當高」。下午，一位基金經理客戶打電話來，問你對 Northfield 的目標公司有沒有看法。`,
                     `You are an institutional salesperson. Over lunch, a banker mentions in passing that "next Monday we're announcing Northfield Mining's takeover of a company, at a rich price." That afternoon a portfolio manager client calls to ask your view on companies Northfield might buy.`],
          steps: [
            { title: [`回應客戶`, `Answering the client`], q: [`你應該怎樣回應？`, `How should you respond?`], opts: [
              { t: [`暗示客戶「下星期一前留意一下 Northfield 的消息」`, `Hint that the client should "watch for Northfield news before Monday"`], ok: false, fb: [`這是通風報訊，屬嚴重的違規和罪行。`, `That is tipping, a serious breach and an offence.`] },
              { t: [`不透露任何有關資料，只討論已公開的資訊，並立即向合規部報告你接觸到這項資料`, `Say nothing about it, discuss only public information, and report to compliance at once that you received it`], ok: true, fb: [`對。你已越過資訊屏障，要立即上報，由合規部決定是否把證券列入觀察或限制名單，並處理你的「越牆」情況。`, `Right. You have been brought over the wall and must report at once, so compliance can put the securities on the watch or restricted list and handle your status.`] },
              { t: [`自己先買入一些目標公司的股票，但不告訴客戶`, `Quietly buy shares of the target yourself without telling the client`], ok: false, fb: [`利用未公開的重大資料買賣，屬內幕交易。`, `Trading on material non-public information is insider trading.`] }
            ] },
            { title: [`誰有錯？`, `Who was at fault?`], q: [`這件事反映甚麼問題？`, `What does the episode reveal?`], opts: [
              { t: [`沒有問題，因為只是午飯閒談`, `Nothing, since it was just lunch talk`], ok: false, fb: [`在公眾方員工面前談論未公開交易，正是資訊屏障要防止的情況。`, `Discussing an unannounced deal in front of public-side staff is exactly what barriers are meant to prevent.`] },
              { t: [`投資銀行同事違反了資訊屏障的程序，公司要調查並加強培訓`, `The banker breached information barrier procedures; the firm should investigate and reinforce training`], ok: true, fb: [`對。私人方員工有責任保密；公司要檢討程序、記錄事件，並監察相關證券的交易。`, `Right. Private-side staff must keep deals confidential; the firm should review procedures, record the incident and monitor trading in the securities.`] },
              { t: [`客戶不應該問問題`, `The client should not have asked`], ok: false, fb: [`客戶詢問公開市場的看法是正常的；問題在於內部資料外洩。`, `Asking for a market view is normal; the problem is the internal leak.`] }
            ] }
          ],
          end: [`資訊屏障的成效取決於每一位員工：私人方要保密，公眾方接觸到資料時要立即上報，絕不可以利用或傳遞。`, `Information barriers work only if everyone plays their part: the private side keeps secrets, and public-side staff who learn something report it at once and never use or pass it on.`]
        }]
      ]
    },
    {
      id: 'l4',
      title: [`機構客戶的投資政策和服務`, `Institutional mandates and services`],
      blocks: [
        ['p', `機構客戶通常有正式的<b>投資政策書</b>，由董事會或投資委員會批准，訂明投資目標、風險承受能力、資產配置範圍、可以投資的資產、基準和監察程序。很多機構會聘用<b>投資顧問公司</b>（consultant）協助制定政策、挑選和監察外聘的投資經理，並以「委託」（mandate）的形式把部分資產交給不同經理管理。`,
              `Institutional clients usually have a formal <b>investment policy statement</b> approved by the board or investment committee, setting objectives, risk tolerance, asset mix ranges, permitted assets, benchmarks and monitoring. Many hire <b>investment consultants</b> to help write the policy and select and monitor outside managers, giving each a slice of assets as a "mandate".`],
        ['ul', [`<b>負債驅動投資</b>（LDI）：界定福利退休金計劃把資產（特別是長期債券）的利率敏感度與退休金負債配合，減少資金狀況的波動。`,
                `<b>證券借貸</b>：機構把持有的證券借給交易商或沽空者，收取費用並取得抵押品，增加收益。`,
                `<b>主經紀</b>：為對沖基金提供融資、證券借貸、交易結算、託管和報告等一站式服務。`,
                `<b>託管和報告</b>：託管銀行保管資產、處理公司行動和稅務回收，並提供表現和風險報告。`,
                `<b>盡責管理</b>（stewardship）：機構以股東身份投票、與公司對話，處理管治和 ESG 問題。`],
               [`<b>Liability-driven investing (LDI)</b>: defined benefit plans match the interest rate sensitivity of their assets, especially long bonds, to their pension liabilities, reducing swings in funded status.`,
                `<b>Securities lending</b>: institutions lend securities they hold to dealers or short sellers for a fee, against collateral, adding income.`,
                `<b>Prime brokerage</b>: a one-stop service for hedge funds covering financing, securities lending, clearing, custody and reporting.`,
                `<b>Custody and reporting</b>: custodian banks hold assets, process corporate actions and tax reclaims, and report performance and risk.`,
                `<b>Stewardship</b>: institutions vote as shareholders and engage with companies on governance and ESG issues.`]],
        ['ex', `例子：負債驅動投資`, `Example: liability-driven investing`,
              `一個退休金計劃的負債（未來要支付的退休金）現值是 20 億元，久期約 14 年；資產也是 20 億元，但 60% 是股票，債券部分的久期只有 7 年。如果利率下跌 1%，負債現值約上升 14%（2.8 億元），但資產中的債券只上升約 7% × 40% × 20 億元 = 5,600 萬元，資金狀況會由全數覆蓋變成出現缺口。增加長期債券或用利率掉期延長資產的久期，可以減少這種錯配。`,
              `A pension plan's liabilities (the present value of future pensions) are $2 billion with a duration of about 14 years; its assets are also $2 billion, but 60% is in shares and the bond portion has a duration of only 7 years. If rates fall 1%, the liabilities rise about 14% ($280 million), while the bonds gain only about 7% × 40% × $2 billion = $56 million, turning a fully funded plan into one with a shortfall. Adding long bonds or using interest rate swaps to lengthen asset duration reduces this mismatch.`],
        ['dev', `機構業務十分依賴系統：訂單管理系統（OMS）和執行管理系統（EMS）處理機構訂單和演算法交易；交易後要與客戶和託管人配對確認，並在 T+1 內完成交收。合規系統要監察觀察名單和限制名單、偵測可能的操縱市場和內幕交易，並保存完整的通訊和交易紀錄。`,
                `Institutional business runs on systems: order management (OMS) and execution management (EMS) systems handle institutional orders and algorithms; trades are matched and affirmed with clients and custodians and settled within T+1. Compliance systems monitor watch and restricted lists, flag possible manipulation and insider trading, and keep complete records of communications and trades.`]
      ]
    }
  ],
  quiz: [
    [`以下哪一類機構投資者最需要把資產配合長期的退休金負債？`, `Which institution most needs to match its assets to long-term pension liabilities?`,
      [[`對沖基金`, `A hedge fund`], [`界定福利退休金計劃`, `A defined benefit pension plan`], [`貨幣市場基金`, `A money market fund`], [`主經紀`, `A prime broker`]], 1,
      `界定福利計劃承諾支付指定的退休金，所以要配合負債，常用負債驅動投資。`,
      `A defined benefit plan promises set pensions, so it must match those liabilities, often through LDI.`],
    [`交易商以自己的資金一次過買入客戶的整批股份，再慢慢在市場賣出。這是：`, `A dealer buys a client's whole block with its own capital and works it out over time. This is:`,
      [[`代理交易`, `Agency trading`], [`主事人（風險）交易`, `Principal (risk) trading`], [`暗池配對`, `Dark pool matching`], [`佣金分攤安排`, `A commission sharing arrangement`]], 1,
      `主事人交易由交易商承擔價格風險，客戶即時完成交易，但通常要接受折讓價。`,
      `In principal trading the dealer takes the price risk and the client gets an immediate fill, usually at a discount.`],
    [`三宗成交：50 元 1,000 股、51 元 3,000 股、52 元 1,000 股。VWAP 是：`, `Three trades: 1,000 shares at $50, 3,000 at $51 and 1,000 at $52. The VWAP is:`,
      [[`50.50 元`, `$50.50`], [`51.00 元`, `$51.00`], [`51.33 元`, `$51.33`], [`52.00 元`, `$52.00`]], 1,
      `VWAP = (50 × 1,000 + 51 × 3,000 + 52 × 1,000) ÷ 5,000 = 255,000 ÷ 5,000 = 51.00 元。`,
      `VWAP = (50 × 1,000 + 51 × 3,000 + 52 × 1,000) ÷ 5,000 = 255,000 ÷ 5,000 = $51.00.`],
    [`加拿大的「訂單保護規則」要求：`, `Canada's order protection rule requires that trades:`,
      [[`所有交易都要在多倫多證券交易所進行`, `All take place on the Toronto Stock Exchange`], [`不可穿越其他市場更好的可見價格`, `Not trade through better visible prices elsewhere`], [`機構訂單一律比零售訂單優先處理`, `Always put institutional orders ahead of retail ones`], [`在暗池進行的交易全部禁止`, `Never take place in any dark pool`]], 1,
      `訂單保護規則保護各受保護市場上可見的較佳價格，交易不可以「穿越」這些價格。`,
      `The order protection rule protects better visible prices on protected marketplaces; trades may not trade through them.`],
    [`根據 NI 23-102，基金經理可以用客戶的交易佣金支付甚麼？`, `Under NI 23-102, what may a manager pay for with client commissions?`,
      [[`經理公司的辦公室租金`, `The manager's office rent`], [`支援投資決定的研究和執行`, `Research and execution for decisions`], [`員工的海外旅遊獎勵`, `Overseas travel rewards for staff`], [`公司的廣告和推廣活動`, `The firm's advertising and marketing`]], 1,
      `佣金分攤安排只可以支付執行交易和直接支援投資決定的研究，並要向客戶披露。`,
      `Commission sharing may pay only for execution and research directly supporting decisions, and must be disclosed to clients.`],
    [`一隻證券因為投資銀行部正在處理一宗未公開交易，而被合規部秘密監察。它被列入：`, `A security is quietly monitored by compliance because banking is working on an unannounced deal. It is on the:`,
      [[`觀察名單`, `Watch list`], [`限制名單`, `Restricted list`], [`推薦名單`, `Recommended list`], [`保證金名單`, `Margin list`]], 0,
      `觀察名單只有合規部知道，用來監察交易；交易公開後通常改列限制名單，限制公司和員工的交易和研究。`,
      `The watch list is known only to compliance and used for monitoring; once a deal is public the security usually moves to the restricted list.`],
    [`以下哪一項違反研究獨立性的規則？`, `Which breaches research independence rules?`,
      [[`報告披露交易商過去 12 個月曾為公司融資`, `Disclosing that the dealer financed the company in the past year`], [`投資銀行部要求分析員把評級改為「買入」以爭取交易`, `Bankers telling the analyst to upgrade to win a deal`], [`分析員在報告中列出主要風險`, `Listing key risks in a report`], [`分析員以市盈率估計目標價`, `Setting a target price from a P/E`]], 1,
      `投資銀行部不可以影響研究的評級或內容；披露衝突、列出風險和說明估值方法都是正常和必須的做法。`,
      `Banking may not influence ratings or content; disclosing conflicts, listing risks and explaining valuation are normal and required.`],
    [`一個退休金計劃負債的久期是 15 年，資產的久期是 6 年。利率下跌時：`, `A pension plan's liabilities have a 15-year duration and its assets 6 years. When rates fall:`,
      [[`計劃的資金狀況會明顯改善`, `Its funded status clearly improves`], [`負債升幅大於資產，狀況轉差`, `Liabilities outpace assets; status worsens`], [`資產和負債的變化完全一樣`, `Assets and liabilities move exactly alike`], [`利率變動對退休金計劃沒有影響`, `Rate moves have no effect on pension plans`]], 1,
      `負債的久期較長，利率下跌時現值上升較多；資產追不上，資金缺口擴大，所以要用負債驅動投資延長資產久期。`,
      `Longer-duration liabilities rise more when rates fall; assets lag and the gap widens, which LDI addresses by lengthening asset duration.`]
  ],
  terms: [
    [`機構投資者`, `Institutional investor`, `管理大量資金的機構，例如退休金計劃、保險公司和基金經理。`, `An organization managing large pools of money, such as pension plans, insurers and fund managers.`],
    [`獲准客戶`, `Permitted client`, `符合條件、可以獲得某些較少保障的機構或高資產客戶。`, `A qualifying institutional or high-net-worth client to whom some protections apply in lighter form.`],
    [`主事人交易`, `Principal trading`, `交易商以自己的資金與客戶交易並承擔價格風險。`, `A dealer trading with clients from its own inventory and bearing price risk.`],
    [`市場衝擊`, `Market impact`, `大額交易本身令價格朝不利方向移動的影響。`, `The adverse price move caused by a large trade itself.`],
    [`成交量加權平均價`, `VWAP`, `按成交量加權的期內平均成交價，常用作執行質素的基準。`, `The volume-weighted average trade price, often a benchmark for execution.`],
    [`暗池`, `Dark pool`, `不公開顯示買賣盤的交易平台。`, `A trading venue that does not display orders.`],
    [`訂單保護規則`, `Order protection rule`, `禁止穿越其他受保護市場更好的可見價格的規則。`, `The rule against trading through better visible prices on protected marketplaces.`],
    [`最佳執行`, `Best execution`, `為客戶取得最有利交易結果的責任。`, `The duty to get the most favourable execution for clients.`],
    [`佣金分攤安排`, `Commission sharing arrangement`, `以客戶交易佣金支付研究和執行服務的安排。`, `Using client commissions to pay for research and execution.`],
    [`資訊屏障`, `Information barrier`, `把重大未公開資料隔離在私人方的內部程序。`, `Procedures keeping material non-public information on the private side.`],
    [`限制名單`, `Restricted list`, `限制公司和員工買賣及研究的證券名單。`, `A list of securities in which the firm's trading and research are restricted.`],
    [`負債驅動投資`, `Liability-driven investing`, `把資產的利率敏感度與負債配合的投資方法。`, `Matching asset interest rate sensitivity to liabilities.`],
    [`主經紀`, `Prime brokerage`, `為對沖基金提供融資、借貸、結算和託管的一站式服務。`, `Bundled financing, lending, clearing and custody for hedge funds.`]
  ]
});
