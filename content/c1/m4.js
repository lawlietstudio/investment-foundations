/* Course 1 · Module 4 — Financial Planning Services and Introduction to FinTech (original content) */
IF.addModule({
  id: 'c1m4',
  intro: [
    `投資行業最終是為人服務。本單元先看行業滿足哪些需要，再介紹理財規劃服務，最後講金融科技（FinTech）怎樣改變這個行業。`,
    `In the end, the industry exists to serve people. This module looks at the needs it meets, then at financial planning services, and finally at how financial technology (FinTech) is changing the industry.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`投資行業滿足的需要`, `Needs served by the investment industry`],
      blocks: [
        ['p', `不論是個人還是機構，對金融服務的需要大致可以歸納為四類。按下面的按鈕逐一看看。`,
              `Whether for individuals or institutions, the needs met by financial services boil down to four kinds. Use the buttons below to look at each.`],
        ['w', 'tabs', {
          tabs: [
            { t: [`儲蓄與投資`, `Saving and investing`], body: [
              [`把今天用不着的錢留到將來，並希望增值，例如為退休儲蓄。`, `Moving money you don't need today into the future, ideally with growth — saving for retirement, for example.`],
              [`相關服務：投資管理、基金、退休計劃。`, `Related services: investment management, funds, retirement plans.`]
            ], ex: [`一位 30 歲的上班族每月把部分薪金投資到指數基金。`, `A 30-year-old puts part of each paycheque into an index fund.`] },
            { t: [`借貸`, `Borrowing`], body: [
              [`把將來的收入提前使用，例如借按揭置業，或企業發債擴充。`, `Using future income today: a mortgage to buy a home, or a company issuing bonds to expand.`],
              [`相關服務：銀行貸款、債券發行、承銷。`, `Related services: bank loans, bond issuance, underwriting.`]
            ], ex: [`一間公司發行 5 億元債券興建新廠房。`, `A company issues $500 million of bonds to build a new plant.`] },
            { t: [`管理風險`, `Managing risk`], body: [
              [`把不想承擔的風險轉移或減低，例如買保險或對沖。`, `Transferring or reducing risks you don't want, through insurance or hedging.`],
              [`相關服務：保險、衍生工具、分散投資。`, `Related services: insurance, derivatives, diversification.`]
            ], ex: [`一間出口商用外匯遠期合約鎖定匯率。`, `An exporter locks in an exchange rate with a currency forward.`] },
            { t: [`交換資產`, `Exchanging assets`], body: [
              [`把一種資產換成另一種，例如兌換外幣或買賣證券。`, `Swapping one asset for another: converting currency, buying or selling securities.`],
              [`相關服務：經紀、交易所、外匯交易。`, `Related services: brokers, exchanges, foreign exchange dealing.`]
            ], ex: [`一位投資者把加元兌換成美元，買入美國股票。`, `An investor converts Canadian dollars to US dollars to buy US shares.`] }
          ]
        }],
        ['p', `同一個客戶在人生不同階段，需要會改變：年輕時以借貸（例如學生貸款和按揭）和累積財富為主；中年時着重儲蓄和保障；退休後則要把累積的資產轉化為穩定收入，同時應付壽命和醫療開支的不確定性。`,
              `One client's needs change over a lifetime: borrowing (student loans, a mortgage) and building wealth when young; saving and protection in mid-life; and in retirement, turning accumulated assets into a steady income while coping with uncertain lifespan and health costs.`],
        ['p', `機構也有同樣的需要，只是規模更大。一間公司可能同時要發債融資（借貸）、投資閒置現金（儲蓄）、對沖匯率和利率（管理風險），以及在不同市場買賣資產（交換資產）。`,
              `Institutions have the same needs on a larger scale. A company might at once issue bonds (borrowing), invest spare cash (saving), hedge currency and interest rates (managing risk) and trade assets across markets (exchanging assets).`],
        ['key', `金融服務滿足四類需要：儲蓄與投資、借貸、管理風險和交換資產；個人的需要會隨人生階段改變。`,
                `Financial services meet four needs — saving and investing, borrowing, managing risk and exchanging assets — and an individual's needs change across life stages.`]
      ]
    },
    {
      id: 'l2',
      title: [`理財規劃服務`, `Financial planning services`],
      blocks: [
        ['p', `理財規劃（financial planning）是從客戶的整體財務狀況出發，幫助他們訂立和達成目標的過程。它不只是挑選投資產品，而是把收入、支出、債務、保險、稅務、退休和遺產等環節一併考慮。`,
              `Financial planning starts from a client's whole financial situation and helps them set and reach goals. It is not just picking products: it ties together income, spending, debt, insurance, tax, retirement and estate matters.`],
        ['h3', `理財規劃的步驟`, `The planning process`],
        ['ol', [
          `<b>了解客戶</b>：收集財務資料、目標、時間範圍和風險承受能力。`,
          `<b>分析現況</b>：整理資產、負債和現金流，找出缺口。`,
          `<b>制定方案</b>：就儲蓄、投資、保險和稅務提出建議。`,
          `<b>執行</b>：開設帳戶、購買產品、安排定期供款。`,
          `<b>檢討</b>：定期檢視進度，因應生活變化作出調整。`
        ], [
          `<b>Understand the client</b>: gather financial information, goals, time horizon and risk tolerance.`,
          `<b>Analyse the current position</b>: lay out assets, liabilities and cash flow, and find the gaps.`,
          `<b>Build the plan</b>: recommend saving, investing, insurance and tax steps.`,
          `<b>Implement</b>: open accounts, buy products, set up regular contributions.`,
          `<b>Review</b>: check progress regularly and adjust as life changes.`
        ]],
        ['h3', `主要範疇`, `Main areas`],
        ['ul', [
          `<b>預算和現金流</b>：控制支出，建立緊急儲備。`,
          `<b>退休規劃</b>：估算退休所需，並安排儲蓄。`,
          `<b>保險和風險管理</b>：保障收入、健康和財產。`,
          `<b>稅務規劃</b>：善用稅務優惠帳戶，合法減低稅負。`,
          `<b>遺產規劃</b>：安排資產在身後如何分配。`,
          `<b>教育儲蓄</b>：為子女的教育開支作準備。`
        ], [
          `<b>Budgeting and cash flow</b>: control spending and build an emergency fund.`,
          `<b>Retirement planning</b>: estimate what retirement needs and plan the saving.`,
          `<b>Insurance and risk management</b>: protect income, health and property.`,
          `<b>Tax planning</b>: use tax-advantaged accounts to lower tax legally.`,
          `<b>Estate planning</b>: arrange how assets pass on after death.`,
          `<b>Education saving</b>: prepare for children's education costs.`
        ]],
        ['ca', `加拿大常用的稅務優惠帳戶包括：RRSP（註冊退休儲蓄計劃，供款可扣稅）、TFSA（免稅儲蓄帳戶，增值和提款都免稅）、RESP（註冊教育儲蓄計劃，政府提供配對補助）和 FHSA（首次置業儲蓄帳戶）。理財規劃很大一部分工作，就是決定每一元放在哪個帳戶最有利。`,
              `Common tax-advantaged accounts in Canada include the RRSP (contributions are tax-deductible), the TFSA (growth and withdrawals are tax-free), the RESP (with government matching grants for education) and the FHSA (for first-time home buyers). Much of planning is deciding which account each dollar should go into.`],
        ['p', `理財規劃師的收費方式各有不同：按小時或按方案收費、按管理資產收費，或者透過銷售產品收取佣金。佣金制可能令顧問傾向推介佣金較高的產品，所以客戶應該了解顧問如何收費。`,
              `Planners are paid in different ways: hourly or per plan, a percentage of assets, or commissions on products sold. Commissions can tempt advisers toward higher-commission products, so clients should know how their adviser is paid.`],
        ['key', `理財規劃從客戶的整體狀況出發，經過了解、分析、制定、執行和檢討五個步驟；了解顧問的收費方式很重要。`,
                `Financial planning starts from the whole picture and runs through understanding, analysis, planning, implementation and review; knowing how an adviser is paid matters.`]
      ]
    },
    {
      id: 'l3',
      title: [`金融科技入門`, `Introduction to FinTech`],
      blocks: [
        ['p', `金融科技（FinTech）是指用科技改進或取代傳統金融服務。它並不是新現象——電子交易、自動櫃員機和網上銀行都曾經是金融科技——但近年數據、運算能力和網絡的發展，令變化的速度大大加快。`,
              `FinTech means using technology to improve or replace traditional financial services. It is not new — electronic trading, ATMs and online banking were all FinTech once — but advances in data, computing power and networks have greatly sped up the pace of change.`],
        ['h3', `推動因素`, `What drives it`],
        ['ul', [
          `<b>數據大增</b>：交易紀錄、社交媒體、衛星圖像等，都可以成為投資分析的材料。`,
          `<b>運算能力和雲端</b>：以往只有大機構負擔得起的分析，現在成本大降。`,
          `<b>人工智能和機器學習</b>：從大量數據中找出規律，自動處理文字和決策。`,
          `<b>流動裝置和網絡</b>：客戶期望隨時隨地使用服務。`,
          `<b>監管和競爭</b>：開放銀行和新進入者帶來競爭壓力。`
        ], [
          `<b>More data</b>: trade records, social media, satellite images and more can all feed investment analysis.`,
          `<b>Computing power and the cloud</b>: analysis once affordable only to big institutions now costs far less.`,
          `<b>AI and machine learning</b>: finding patterns in large data sets and automating text processing and decisions.`,
          `<b>Mobile devices and networks</b>: clients expect services anytime, anywhere.`,
          `<b>Regulation and competition</b>: open banking and new entrants add competitive pressure.`
        ]],
        ['h3', `主要領域`, `Main areas`],
        ['tbl', {
          head: [[`領域`, `Area`], [`例子`, `Examples`]],
          rows: [
            [[`投資分析`, `Investment analysis`], [`用另類數據和機器學習預測業績，分析新聞情緒。`, `Using alternative data and machine learning to forecast results and read news sentiment.`]],
            [[`自動化建議`, `Automated advice`], [`智能投顧（robo-adviser）按問卷結果自動建立和再平衡投資組合。`, `Robo-advisers build and rebalance portfolios automatically from questionnaire answers.`]],
            [[`交易`, `Trading`], [`演算法交易和高頻交易，由程式自動下單。`, `Algorithmic and high-frequency trading, with programs placing orders automatically.`]],
            [[`記錄和交收`, `Record keeping and settlement`], [`分散式帳本技術（DLT）和區塊鏈，用來記錄和轉移資產擁有權。`, `Distributed ledger technology (DLT) and blockchain to record and transfer ownership.`]],
            [[`支付`, `Payments`], [`流動支付和即時轉帳。`, `Mobile payments and instant transfers.`]],
            [[`合規`, `Compliance`], [`監管科技（RegTech）：自動監察交易、處理客戶身份核實。`, `RegTech: automated trade surveillance and customer identity checks.`]]
          ]
        }],
        ['warn', `科技不會消除風險，只會改變風險的形式。模型可能出錯，數據可能有偏差，系統可能被入侵，而自動化可以令一個錯誤在極短時間內放大。`,
                 `Technology doesn't remove risk; it changes its shape. Models can be wrong, data can be biased, systems can be hacked, and automation can magnify one mistake in moments.`],
        ['key', `金融科技由數據、運算能力、人工智能和流動網絡推動，正在改變投資分析、建議、交易、交收、支付和合規。`,
                `FinTech, driven by data, computing power, AI and mobile networks, is reshaping analysis, advice, trading, settlement, payments and compliance.`]
      ]
    },
    {
      id: 'l4',
      title: [`金融科技的應用`, `FinTech applications`],
      blocks: [
        ['p', `下面逐一看幾個已經改變行業運作的金融科技應用。`, `Here are several FinTech applications that have already changed how the industry works.`],
        ['w', 'tabs', {
          tabs: [
            { t: [`智能投顧`, `Robo-advisers`], body: [
              [`客戶在網上填寫目標和風險問卷，系統自動建議一個由低成本 ETF 組成的投資組合，並定期再平衡。`, `Clients fill in an online questionnaire on goals and risk; the system proposes a portfolio of low-cost ETFs and rebalances it automatically.`],
              [`好處是成本低、入場門檻低；限制是較難處理複雜的個人情況。不少機構採用「人機結合」模式，由真人顧問處理較複雜的問題。`, `The benefits are low cost and low minimums; the limit is that complex personal situations are harder to handle, so many firms use a hybrid model with human advisers for the harder questions.`]
            ], ex: [`加拿大多間銀行和獨立公司都提供智能投顧服務，最低投資額通常很低。`, `Several Canadian banks and independent firms offer robo-advice, usually with low minimums.`] },
            { t: [`大數據與 AI`, `Big data and AI`], body: [
              [`投資機構利用另類數據（例如信用卡消費、衛星圖像、網站流量）估計公司業績，並用自然語言處理分析財報和新聞。`, `Investment firms use alternative data — card spending, satellite images, web traffic — to estimate company results, and natural language processing to analyse filings and news.`],
              [`生成式 AI 亦開始用於撰寫研究摘要、回答客戶查詢和協助編程，但輸出需要人手核實。`, `Generative AI is also being used to draft research summaries, answer client questions and help with coding, though its output needs human checking.`]
            ], ex: [`分析員從衛星圖像統計某零售商停車場的車輛數目，在業績公佈前估計銷售額。`, `An analyst counts cars in a retailer's parking lots from satellite images to estimate sales before results come out.`] },
            { t: [`演算法交易`, `Algorithmic trading`], body: [
              [`電腦程式按預設規則自動下單，例如把大訂單拆細，按全日成交量分批執行，以減低對市場的影響。`, `Computer programs place orders automatically by preset rules — splitting a large order and executing it through the day in line with volume, for example, to reduce market impact.`],
              [`高頻交易是演算法交易的一種，以極快的速度和大量交易賺取微小差價。演算法交易提高了效率，但也帶來「閃崩」等新風險。`, `High-frequency trading is one form, earning tiny margins on huge numbers of very fast trades. Algorithms have made markets more efficient, but they also bring new risks such as flash crashes.`]
            ], ex: [`一個 VWAP 演算法會把 100,000 股的買單，按市場全日的成交量分佈分批執行。`, `A VWAP algorithm splits a 100,000-share buy order to follow the market's trading volume through the day.`] },
            { t: [`分散式帳本與代幣化`, `Distributed ledgers and tokenisation`], body: [
              [`分散式帳本技術（DLT）讓多方共同維護同一份紀錄，無需單一的中央管理者；區塊鏈是其中一種。`, `Distributed ledger technology (DLT) lets many parties maintain one shared record without a single central keeper; blockchain is one type.`],
              [`應用包括加密貨幣、智能合約，以及把債券、基金單位等傳統資產「代幣化」，以縮短交收時間。不過，法律地位、監管和系統安全仍在發展中。`, `Uses include cryptocurrencies, smart contracts and tokenising traditional assets such as bonds or fund units to speed up settlement. Legal status, regulation and security are still evolving.`]
            ], ex: [`有機構試行以代幣形式發行債券，把交收時間由幾天縮短至幾分鐘。`, `Some institutions have trialled issuing bonds as tokens, cutting settlement from days to minutes.`] },
            { t: [`監管科技`, `RegTech`], body: [
              [`用科技處理合規工作，例如自動化的客戶身份核實（KYC）、反洗錢交易監察和監管報告。`, `Using technology for compliance work: automated know-your-client (KYC) checks, anti-money-laundering surveillance and regulatory reporting.`],
              [`金融機構的合規成本高昂，RegTech 可以提高效率，但機構仍然要為結果負責。`, `Compliance is expensive for financial firms; RegTech can make it more efficient, but the firm remains responsible for the outcome.`]
            ], ex: [`系統自動標記一個在短時間內多次存入略低於申報門檻金額的帳戶，交由合規人員調查。`, `A system flags an account making repeated deposits just under a reporting threshold, for compliance staff to investigate.`] }
          ]
        }],
        ['p', `金融科技也帶來新的問題：個人資料私隱、網絡安全、演算法偏見、新進入者的監管，以及當大量機構依賴同一個雲端或數據供應商時的集中風險。`,
              `FinTech also raises new issues: data privacy, cybersecurity, algorithmic bias, how to regulate new entrants, and the concentration risk of many firms relying on the same cloud or data provider.`],
        ['dev', `作為開發者，你寫的程式本身就是金融科技的一部分。交易系統的延遲、數據是否準確、權限控制和審計紀錄，都直接影響市場運作和合規。`,
                `As a developer, the code you write is itself part of FinTech. Latency, data accuracy, access control and audit trails in trading systems all bear directly on how markets work and on compliance.`],
        ['key', `智能投顧、大數據與 AI、演算法交易、分散式帳本和監管科技已經改變行業，但同時帶來私隱、網絡安全、偏見和集中風險。`,
                `Robo-advisers, big data and AI, algorithmic trading, distributed ledgers and RegTech have changed the industry, while bringing privacy, cyber, bias and concentration risks.`]
      ]
    }
  ],
  quiz: [
    [`一間出口商用遠期合約鎖定匯率，是在滿足哪類需要？`, `An exporter locks in an exchange rate with a forward. Which need is this?`,
      [[`儲蓄與投資`, `Saving and investing`], [`管理風險`, `Managing risk`], [`借貸`, `Borrowing`]], 1,
      `出口商把匯率波動的風險轉移出去，屬管理風險。`, `The exporter passes on exchange-rate risk: that is managing risk.`],
    [`理財規劃的第一步通常是？`, `The first step in financial planning is usually…`,
      [[`了解客戶的狀況和目標`, `understanding the client's situation and goals`], [`為客戶挑選和購買投資產品`, `choosing and buying investment products`], [`檢討現有投資組合的表現`, `reviewing the existing portfolio's performance`]], 0,
      `沒有先了解客戶，就無法判斷甚麼方案適合。`, `Without understanding the client first, you can't judge which plan suits them.`],
    [`為甚麼客戶應該了解顧問如何收費？`, `Why should clients know how their adviser is paid?`,
      [[`收費方式對建議完全沒有影響`, `How they are paid never affects the advice`], [`因為法律禁止顧問向客戶收費`, `Because the law bans advisers from charging fees`], [`收費方式可能影響顧問的建議`, `The pay model can influence the advice`]], 2,
      `例如佣金制可能令顧問傾向推介佣金較高的產品。`, `Commission pay, for example, can tilt advisers toward higher-commission products.`],
    [`智能投顧的主要好處是？`, `The main benefit of a robo-adviser is…`,
      [[`保證回報`, `guaranteed returns`], [`成本低、入場門檻低`, `low cost and low minimums`], [`處理最複雜的遺產規劃`, `handling the most complex estate planning`]], 1,
      `智能投顧以自動化降低成本，但複雜情況仍需要真人顧問。`, `Robo-advisers cut costs through automation, but complex cases still need human advisers.`],
    [`以下哪一項屬於「另類數據」？`, `Which of these is alternative data?`,
      [[`衛星圖像`, `Satellite images`], [`公司年報`, `A company's annual report`], [`交易所公佈的收市價`, `The exchange's closing price`]], 0,
      `另類數據指傳統財務資料以外的數據，例如衛星圖像和消費紀錄。`, `Alternative data means data beyond traditional financial sources, such as satellite images or spending records.`],
    [`演算法交易的其中一個風險是？`, `One risk of algorithmic trading is…`,
      [[`交易速度比人手下單慢得多`, `trades run much slower than manual orders`], [`大額訂單不能拆細執行`, `large orders can't be split into smaller ones`], [`錯誤可在瞬間放大，例如閃崩`, `mistakes can magnify in moments, as in flash crashes`]], 2,
      `自動化提高效率，但錯誤也會被同樣快速地放大。`, `Automation raises efficiency, but it magnifies errors just as fast.`],
    [`分散式帳本技術的特點是？`, `A feature of distributed ledger technology is…`,
      [[`多方共同維護同一份紀錄`, `many parties maintain one shared record`], [`只有中央銀行可以使用`, `only central banks can use it`], [`不能記錄資產擁有權`, `it cannot record ownership`]], 0,
      `DLT 讓多方共同維護紀錄，無需單一的中央管理者。`, `DLT lets many parties keep one record without a single central keeper.`],
    [`機構使用 RegTech 之後，誰要為合規結果負責？`, `After adopting RegTech, who is responsible for compliance outcomes?`,
      [[`科技供應商`, `The technology vendor`], [`機構本身`, `The firm itself`], [`沒有人`, `No one`]], 1,
      `科技只是工具，合規責任仍然在機構身上。`, `Technology is a tool; responsibility for compliance stays with the firm.`]
  ],
  terms: [
    [`理財規劃`, `Financial planning`, `從整體財務狀況出發，幫助客戶訂立和達成目標的過程。`, `Helping clients set and reach goals from their whole financial picture.`],
    [`風險承受能力`, `Risk tolerance`, `客戶在財務上和心理上能承受虧損的程度。`, `How much loss a client can bear, financially and emotionally.`],
    [`時間範圍`, `Time horizon`, `距離需要動用資金的時間長短。`, `How long until the money is needed.`],
    [`智能投顧`, `Robo-adviser`, `以演算法自動提供投資建議和管理組合的服務。`, `A service that uses algorithms to give advice and manage portfolios automatically.`],
    [`另類數據`, `Alternative data`, `傳統財務資料以外的數據，例如衛星圖像和消費紀錄。`, `Data beyond traditional financial sources, such as satellite images or spending records.`],
    [`演算法交易`, `Algorithmic trading`, `由電腦程式按規則自動下單的交易方式。`, `Trading in which computer programs place orders automatically by rules.`],
    [`高頻交易`, `High-frequency trading`, `以極快速度和大量交易賺取微小差價的演算法交易。`, `Algorithmic trading that earns tiny margins on huge numbers of very fast trades.`],
    [`分散式帳本技術`, `Distributed ledger technology (DLT)`, `由多方共同維護同一份紀錄的技術，區塊鏈是其中一種。`, `Technology in which many parties maintain one shared record; blockchain is one type.`],
    [`代幣化`, `Tokenisation`, `把資產的擁有權以數碼代幣形式記錄和轉移。`, `Recording and transferring ownership of an asset as digital tokens.`],
    [`監管科技`, `RegTech`, `用科技處理合規和監管報告工作。`, `Technology used for compliance and regulatory reporting.`],
    [`認識你的客戶`, `Know your client (KYC)`, `核實客戶身份並了解其財務狀況和目標的要求。`, `The requirement to verify a client's identity and understand their finances and goals.`]
  ]
});
