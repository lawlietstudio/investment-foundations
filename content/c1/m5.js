/* Course 1 · Module 5 — Investment Professionalism and Regulations (original content) */
IF.addModule({
  id: 'c1m5',
  intro: [
    `投資行業建基於信任。本單元看推動行業變化的力量、道德和監管為甚麼那麼重要、監管的目標和類型，以及違規的後果。`,
    `The investment industry is built on trust. This module looks at the forces reshaping the industry, why ethics and regulation matter so much, what regulation aims to do and how, and what happens when firms fail to comply.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`推動行業發展的主要力量`, `Key forces driving the investment industry`],
      blocks: [
        ['p', `投資行業一直在變。了解背後的力量，有助判斷行業以至自己職業的發展方向。`,
              `The industry keeps changing. Understanding the forces behind it helps you judge where the industry, and your own career, are heading.`],
        ['tbl', {
          head: [[`力量`, `Force`], [`影響`, `Effect`]],
          rows: [
            [[`科技`, `Technology`], [`自動化取代部分人手工作，交易和數據處理成本大降，新的競爭者出現。`, `Automation replaces some manual work, trading and data costs fall, and new competitors appear.`]],
            [[`費用壓力`, `Fee pressure`], [`被動投資興起，主動管理的收費被壓低，行業出現整合。`, `The rise of passive investing pushes down active fees and drives consolidation.`]],
            [[`人口結構`, `Demographics`], [`人口老化，令退休收入產品的需求上升；大量財富由上一代轉移到下一代。`, `Ageing populations raise demand for retirement income products, and large amounts of wealth pass to the next generation.`]],
            [[`全球化`, `Globalisation`], [`資金和投資者跨境流動，機構要同時面對多個市場和監管體系。`, `Money and investors cross borders, and firms face many markets and regulators at once.`]],
            [[`監管`, `Regulation`], [`金融危機後規則收緊，合規成本上升，對透明度和投資者保障的要求更高。`, `Rules tightened after financial crises, compliance costs rose, and expectations on transparency and investor protection grew.`]],
            [[`可持續投資`, `Sustainable investing`], [`投資者越來越關注環境、社會和管治（ESG）因素。`, `Investors pay more attention to environmental, social and governance (ESG) factors.`]],
            [[`客戶期望`, `Client expectations`], [`客戶要求更透明的收費、數碼化服務和個人化建議。`, `Clients want clearer fees, digital service and personalised advice.`]]
          ]
        }],
        ['p', `這些力量互相影響。例如科技降低成本，加劇了費用壓力；費用壓力又推動機構用科技提高效率。人口老化令客戶更需要退休規劃，而監管則要求這些建議必須適合客戶。`,
              `These forces feed each other. Technology lowers costs, which adds to fee pressure, which pushes firms to use technology for efficiency. Ageing clients need more retirement planning, and regulation requires that advice to be suitable.`],
        ['dev', `對科技人員來說，這些力量的意思很實際：費用壓力代表要用更少的人做更多的事，監管代表要有更多的數據和報告，客戶期望代表要有更好的數碼介面。科技往往是機構回應這些壓力的主要工具。`,
                `For technologists these forces are very practical: fee pressure means doing more with fewer people, regulation means more data and reporting, and client expectations mean better digital interfaces. Technology is often a firm's main tool for responding.`],
        ['key', `科技、費用壓力、人口結構、全球化、監管、可持續投資和客戶期望，正在重塑投資行業。`,
                `Technology, fee pressure, demographics, globalisation, regulation, sustainable investing and client expectations are reshaping the industry.`]
      ]
    },
    {
      id: 'l2',
      title: [`道德與投資行業`, `Ethics and the investment industry`],
      blocks: [
        ['p', `投資服務的一個特點，是客戶很難事先判斷服務的質素。你買一部手機，可以馬上試用；但你委託一位基金經理，可能要很多年後才知道他是否盡責。這種「資訊不對稱」（information asymmetry）令信任變得極其重要。`,
              `Investment services are hard to judge in advance. You can try a phone right away, but it may take years to know whether a manager you hired did a careful job. This information asymmetry makes trust crucial.`],
        ['p', `道德（ethics）是一套關於甚麼是對、甚麼是錯的原則。在投資行業，道德行為通常意味着：把客戶利益放在自己利益之前、誠實披露、避免或處理利益衝突、為客戶保密，以及公平對待所有客戶。`,
              `Ethics is a set of principles about right and wrong. In investing, ethical behaviour usually means putting clients' interests before your own, disclosing honestly, avoiding or managing conflicts of interest, keeping client information confidential and treating all clients fairly.`],
        ['h3', `利益衝突`, `Conflicts of interest`],
        ['p', `利益衝突是指一個人或機構的利益，與他應該服務的對象的利益互相矛盾。常見的例子：`,
              `A conflict of interest arises when a person's or firm's interests clash with those of the people they should serve. Common examples:`],
        ['ul', [
          `顧問推介佣金較高、但不一定最適合客戶的產品。`,
          `分析員給予一間公司正面評級，因為該公司是投資銀行部的客戶。`,
          `交易員在執行客戶的大額訂單前，先為自己買入（搶先交易，front-running）。`,
          `基金經理把好的投資機會分配給收費較高的帳戶。`
        ], [
          `An adviser recommends a higher-commission product that may not suit the client best.`,
          `An analyst rates a company positively because it is an investment banking client.`,
          `A trader buys for themselves before executing a large client order (front-running).`,
          `A manager allocates the best opportunities to higher-fee accounts.`
        ]],
        ['p', `處理利益衝突的方法包括：避免（不進行該交易）、披露（讓客戶知情）以及管理（例如設立資訊屏障、限制員工的個人交易）。`,
              `Conflicts are handled by avoiding them (not doing the deal), disclosing them (so clients know) and managing them (with information barriers or limits on staff trading, for example).`],
        ['warn', `「合法」不等於「合乎道德」。法律只是最低要求；很多不道德的行為在技術上並不違法，但同樣會損害客戶和公眾對行業的信任。`,
                 `Legal does not mean ethical. The law sets a minimum; plenty of unethical behaviour is technically legal yet still damages clients' and the public's trust in the industry.`],
        ['key', `資訊不對稱令信任成為投資行業的基礎；道德行為的核心，是客戶優先、誠實披露和妥善處理利益衝突。`,
                `Information asymmetry makes trust the foundation of investing; ethical conduct centres on putting clients first, honest disclosure and handling conflicts properly.`]
      ]
    },
    {
      id: 'l3',
      title: [`金融業的監管`, `Financial industry regulation`],
      blocks: [
        ['p', `如果市場可以自行完美運作，就不需要監管。但金融市場有幾個天生的問題，令監管成為必要。`,
              `If markets worked perfectly on their own, regulation wouldn't be needed. But financial markets have built-in problems that make it necessary.`],
        ['ul', [
          `<b>資訊不對稱</b>：發行人和金融機構掌握的資訊，遠多於投資者。`,
          `<b>代理問題</b>：代客戶作決定的人，未必以客戶利益為先。`,
          `<b>外部性與系統性風險</b>：一間大型機構倒閉，可以拖累整個金融體系和經濟。`,
          `<b>市場失當行為</b>：內幕交易和操縱市場等行為損害市場的公平。`
        ], [
          `<b>Information asymmetry</b>: issuers and financial firms know far more than investors.`,
          `<b>Agency problems</b>: people deciding for clients may not put clients first.`,
          `<b>Externalities and systemic risk</b>: the failure of one large firm can drag down the whole financial system and economy.`,
          `<b>Market misconduct</b>: insider trading and manipulation undermine fairness.`
        ]],
        ['h3', `誰負責監管？`, `Who regulates?`],
        ['p', `監管機構大致分為兩類：政府監管機構，由法律授權制定和執行規則；以及自律監管組織（self-regulatory organisation, SRO），由業界成立，在政府監督下監管會員。各地的分工不同，但通常有分別負責銀行審慎監管、證券市場和消費者保障的機構。`,
              `Regulators fall into two groups: government agencies empowered by law to make and enforce rules, and self-regulatory organisations (SROs) set up by the industry to oversee members under government supervision. The split varies by country, but there are usually separate bodies for bank prudential supervision, securities markets and consumer protection.`],
        ['tbl', {
          head: [[`地區`, `Jurisdiction`], [`主要監管機構`, `Main regulators`]],
          rows: [
            [[`加拿大`, `Canada`], [`省級證券監管機構（例如安大略省證券委員會 OSC，透過加拿大證券管理局 CSA 協調）、CIRO（自律監管組織）、OSFI（審慎監管）`, `Provincial securities regulators (such as the Ontario Securities Commission, coordinated through the Canadian Securities Administrators), CIRO (an SRO), OSFI (prudential)`]],
            [[`美國`, `United States`], [`SEC（證券）、CFTC（衍生工具）、FINRA（自律監管組織）、聯儲局等銀行監管機構`, `SEC (securities), CFTC (derivatives), FINRA (an SRO), the Federal Reserve and other bank regulators`]],
            [[`英國`, `United Kingdom`], [`FCA（行為監管）、PRA（審慎監管，隸屬英倫銀行）`, `FCA (conduct), PRA (prudential, part of the Bank of England)`]],
            [[`香港`, `Hong Kong`], [`證監會（SFC）、金管局（HKMA）、保監局（IA）`, `Securities and Futures Commission, Hong Kong Monetary Authority, Insurance Authority`]]
          ]
        }],
        ['p', `在國際層面，證券監管機構國際組織（IOSCO）和巴塞爾銀行監管委員會等組織制定國際標準，各地監管機構再按本地情況採用。`,
              `Internationally, bodies such as the International Organization of Securities Commissions (IOSCO) and the Basel Committee on Banking Supervision set standards that national regulators adapt to local conditions.`],
        ['ca', `加拿大沒有全國統一的證券監管機構，證券監管由各省負責，再透過 CSA 協調。CIRO 於 2023 年由兩個自律監管組織（IIROC 和 MFDA）合併而成，監管投資交易商和互惠基金交易商。`,
              `Canada has no single national securities regulator: each province regulates securities, coordinating through the CSA. CIRO was formed in 2023 by merging two SROs (IIROC and the MFDA) and oversees investment dealers and mutual fund dealers.`],
        ['key', `資訊不對稱、代理問題、系統性風險和失當行為令監管成為必要；監管由政府機構和自律監管組織共同負責。`,
                `Information asymmetry, agency problems, systemic risk and misconduct make regulation necessary; government agencies and SROs share the job.`]
      ]
    },
    {
      id: 'l4',
      title: [`監管的目標`, `Objectives of regulation`],
      blocks: [
        ['p', `不同地區的監管規則各異，但目標大致相同。IOSCO 把證券監管的目標概括為三點：保障投資者；確保市場公平、有效率和透明；以及減低系統性風險。此外，打擊金融罪行也是各地監管的重點。`,
              `Rules differ across jurisdictions, but the aims are similar. IOSCO sums up the objectives of securities regulation as protecting investors; ensuring markets are fair, efficient and transparent; and reducing systemic risk. Fighting financial crime is another priority everywhere.`],
        ['tbl', {
          head: [[`目標`, `Objective`], [`做法例子`, `Examples of how`]],
          rows: [
            [[`保障投資者`, `Protecting investors`], [`要求披露、規定產品要適合客戶、設立賠償基金、處理投訴。`, `Disclosure rules, suitability requirements, compensation funds, complaint handling.`]],
            [[`公平、有效率和透明的市場`, `Fair, efficient, transparent markets`], [`禁止內幕交易和操縱市場，要求公佈交易資料，監察交易所。`, `Banning insider trading and manipulation, requiring trade reporting, supervising exchanges.`]],
            [[`金融穩定`, `Financial stability`], [`資本和流動性要求、壓力測試、中央結算。`, `Capital and liquidity requirements, stress tests, central clearing.`]],
            [[`打擊金融罪行`, `Fighting financial crime`], [`反洗錢、認識你的客戶（KYC）、制裁名單篩查。`, `Anti-money laundering, know-your-client checks, sanctions screening.`]]
          ]
        }],
        ['p', `監管也有成本：合規開支、對創新的限制，而過度監管可能令市場效率下降。好的監管要在保障和效率之間取得平衡。`,
              `Regulation has costs too: compliance spending, limits on innovation, and over-regulation that can make markets less efficient. Good regulation balances protection with efficiency.`],
        ['p', `試試把以下的規則，歸入它最主要服務的監管目標。`, `Try matching each rule below with the objective it mainly serves.`],
        ['w', 'sort', {
          cats: [[`保障投資者`, `Protecting investors`], [`市場公平透明`, `Fair, transparent markets`], [`金融穩定`, `Financial stability`], [`打擊金融罪行`, `Fighting financial crime`]],
          items: [
            { t: [`銀行必須持有最低資本`, `Banks must hold minimum capital`], c: 2, x: [`資本要求令銀行能承受虧損，維持體系穩定。`, `Capital lets banks absorb losses and keeps the system stable.`] },
            { t: [`顧問推介產品前，必須評估產品是否適合客戶`, `Advisers must assess suitability before recommending a product`], c: 0, x: [`適合性要求直接保障個別投資者。`, `Suitability rules protect individual investors directly.`] },
            { t: [`禁止利用未公開的重要資料買賣股票`, `Trading on material non-public information is banned`], c: 1, x: [`禁止內幕交易，令所有投資者在公平的環境下交易。`, `Banning insider trading keeps the market fair for everyone.`] },
            { t: [`開戶時必須核實客戶身份`, `Client identity must be verified when an account opens`], c: 3, x: [`身份核實是反洗錢的第一道防線。`, `Identity checks are the first line of defence against money laundering.`] },
            { t: [`標準化的場外衍生工具須經中央對手方結算`, `Standardised OTC derivatives must be cleared through a central counterparty`], c: 2, x: [`中央結算減低一間機構倒閉時的連鎖反應。`, `Central clearing limits the knock-on effects when a firm fails.`] },
            { t: [`基金必須以淺白文字披露費用`, `Funds must disclose fees in plain language`], c: 0, x: [`清楚的披露幫助投資者作出知情的決定。`, `Clear disclosure helps investors make informed decisions.`] },
            { t: [`交易所必須公佈成交價和成交量`, `Exchanges must publish trade prices and volumes`], c: 1, x: [`公開交易資料令市場更透明。`, `Publishing trade data makes the market more transparent.`] },
            { t: [`機構必須篩查客戶是否在制裁名單上`, `Firms must screen clients against sanctions lists`], c: 3, x: [`制裁篩查防止金融體系被用於受制裁的活動。`, `Sanctions screening keeps the financial system from being used for sanctioned activity.`] }
          ]
        }],
        ['key', `監管的目標是保障投資者、維持市場公平透明、確保金融穩定和打擊金融罪行，同時要平衡成本和效率。`,
                `Regulation aims to protect investors, keep markets fair and transparent, preserve financial stability and fight financial crime, while weighing cost and efficiency.`]
      ]
    },
    {
      id: 'l5',
      title: [`監管的類型`, `Types of regulation`],
      blocks: [
        ['p', `監管可以從「管甚麼」和「怎樣管」兩個角度分類。`, `Regulation can be classified by what it covers and by how it works.`],
        ['h3', `管甚麼`, `What it covers`],
        ['ul', [
          `<b>審慎監管</b>（prudential）：確保機構穩健，例如資本、流動性和槓桿要求。`,
          `<b>行為監管</b>（conduct）：規管機構如何對待客戶，例如銷售手法、適合性和收費披露。`,
          `<b>市場監管</b>：規管市場的運作，例如上市、披露、交易規則和禁止失當行為。`,
          `<b>產品監管</b>：規管產品的設計和銷售，例如對基金的投資限制。`,
          `<b>發牌和註冊</b>：規定誰可以從事受規管的活動，以及需要甚麼資格。`
        ], [
          `<b>Prudential</b>: keeping firms sound — capital, liquidity and leverage requirements.`,
          `<b>Conduct</b>: how firms treat clients — sales practices, suitability and fee disclosure.`,
          `<b>Market regulation</b>: how markets work — listing, disclosure, trading rules and bans on misconduct.`,
          `<b>Product regulation</b>: how products are designed and sold — investment limits on funds, for example.`,
          `<b>Licensing and registration</b>: who may carry out regulated activities and what qualifications they need.`
        ]],
        ['h3', `怎樣管`, `How it works`],
        ['p', `規則為本（rules-based）的監管列明具體要求，清晰易查，但可能被人鑽空子，亦難以追上創新。原則為本（principles-based）的監管訂立大方向，例如「公平對待客戶」，由機構自行判斷如何達成；這種方式較有彈性，但對機構的判斷要求更高。實際上，大部分監管體系兩者兼用。`,
              `Rules-based regulation spells out specific requirements: clear and easy to check, but open to loopholes and slow to keep up with innovation. Principles-based regulation sets broad outcomes, such as "treat customers fairly", and leaves firms to decide how to meet them: more flexible, but more demanding of firms' judgment. In practice most systems use both.`],
        ['ex', `例子：同一個問題，兩種寫法`, `Example: one problem, two approaches`,
              `規則為本：「顧問推介產品前，必須以指定表格記錄客戶的年齡、收入和投資經驗。」原則為本：「顧問必須確保推介適合客戶的情況。」前者容易檢查是否遵守；後者更能涵蓋表格沒有預見的情況。`,
              `Rules-based: "Before recommending, advisers must record the client's age, income and investment experience on the prescribed form." Principles-based: "Advisers must make sure recommendations suit the client's circumstances." The first is easy to audit; the second covers situations the form never anticipated.`],
        ['ca', `加拿大證券監管機構在 2021 年分階段實施「以客戶為本改革」（Client Focused Reforms），加強了認識客戶、認識產品、適合性和利益衝突方面的要求，是行為監管的一個例子。`,
              `Canadian securities regulators phased in the Client Focused Reforms in 2021, strengthening requirements on know-your-client, know-your-product, suitability and conflicts of interest — an example of conduct regulation.`],
        ['key', `監管可按範疇分為審慎、行為、市場、產品和發牌；方式上有規則為本和原則為本，大部分體系兩者並用。`,
                `Regulation spans prudential, conduct, market, product and licensing rules, and can be rules-based or principles-based; most systems mix both.`]
      ]
    },
    {
      id: 'l6',
      title: [`違規的後果`, `Consequences of compliance failure`],
      blocks: [
        ['p', `合規（compliance）是指遵守法律、監管規則和內部政策。違規的代價，往往遠遠超過省下來的成本。`,
              `Compliance means following laws, regulations and internal policies. The cost of failing usually far exceeds whatever was saved.`],
        ['tbl', {
          head: [[`對象`, `Who`], [`可能的後果`, `Possible consequences`]],
          rows: [
            [[`機構`, `The firm`], [`罰款、牌照被暫停或撤銷、業務受限、民事訴訟和賠償、聲譽受損、客戶流失、融資成本上升。`, `Fines, suspension or loss of licences, business restrictions, lawsuits and compensation, reputational damage, lost clients, higher funding costs.`]],
            [[`個人`, `Individuals`], [`被解僱、被禁止從業、個人罰款，嚴重者面對刑事檢控和監禁。`, `Dismissal, industry bans, personal fines and, in serious cases, criminal charges and prison.`]],
            [[`行業和社會`, `The industry and society`], [`公眾信任下降、監管收緊、投資者減少參與市場。`, `Lower public trust, tighter regulation, investors pulling back from markets.`]]
          ]
        }],
        ['ex', `例子：LIBOR 操控事件`, `Example: the LIBOR scandal`,
              `LIBOR 曾經是全球最重要的基準利率之一，由一組銀行每日提交報價計算。2012 年起，監管機構揭發多間銀行的員工操控報價，令自己的交易獲利。涉事銀行合共被罰款數十億美元，多名交易員被檢控，而 LIBOR 最終被逐步停用，由 SOFR 等以實際交易為基礎的利率取代。`,
              `LIBOR was once one of the world's key benchmark rates, calculated from quotes submitted daily by a panel of banks. From 2012, regulators found that staff at several banks had manipulated submissions to profit on their own trades. The banks involved paid billions of dollars in fines, several traders were prosecuted, and LIBOR was eventually phased out in favour of rates based on actual transactions, such as SOFR.`],
        ['p', `對前線員工來說，合規不只是合規部的事。保存電話和訊息紀錄、遵守個人交易規定、上報可疑活動，都是日常責任。`,
              `For front-line staff, compliance isn't just the compliance department's job. Keeping records of calls and messages, following personal trading rules and reporting suspicious activity are everyday responsibilities.`],
        ['dev', `系統設計也是合規的一部分：完整的審計紀錄（audit trail）、權限分離、數據保留期和可追溯的修改紀錄，都是監管機構檢查時會要求看的。`,
                `System design is part of compliance too: complete audit trails, segregated permissions, data retention and traceable change histories are what regulators ask to see in an inspection.`],
        ['key', `違規可以令機構被罰款、失去牌照和信譽，個人可能被禁止從業，甚至入獄；合規是每個員工的責任。`,
                `Compliance failures can cost firms fines, licences and reputation, and individuals their careers or even their liberty; compliance is everyone's job.`]
      ]
    }
  ],
  quiz: [
    [`為甚麼信任在投資行業特別重要？`, `Why is trust especially important in investing?`,
      [[`資訊不對稱令客戶難以事先判斷服務質素`, `Clients can't easily judge service quality in advance`], [`所有投資產品都有政府保證`, `All investment products carry a government guarantee`], [`監管機構替投資者作出所有投資決定`, `Regulators make every investment decision for investors`]], 0,
      `客戶往往要很多年後才知道服務是否盡責，所以必須依賴信任。`, `Clients may take years to learn whether a service was done well, so they must rely on trust.`],
    [`交易員在執行客戶的大額買單前先為自己買入，這叫做？`, `A trader buys for themselves before executing a large client buy order. This is…`,
      [[`做市`, `market making`], [`搶先交易`, `front-running`], [`分散投資`, `diversification`]], 1,
      `搶先交易利用客戶訂單的資訊為自己牟利，是典型的利益衝突。`, `Front-running exploits knowledge of a client order for personal gain: a classic conflict of interest.`],
    [`以下哪一項不是處理利益衝突的方法？`, `Which of these is not a way to handle a conflict of interest?`,
      [[`披露`, `Disclosure`], [`設立資訊屏障`, `Information barriers`], [`隱瞞不報`, `Concealment`]], 2,
      `處理衝突的方法是避免、披露和管理；隱瞞只會令問題惡化。`, `Conflicts are avoided, disclosed or managed; concealing them makes things worse.`],
    [`以下哪一項不是 IOSCO 的證券監管目標？`, `Which is not one of IOSCO's objectives of securities regulation?`,
      [[`保證投資者賺錢`, `Guaranteeing investors a profit`], [`保障投資者`, `Protecting investors`], [`減低系統性風險`, `Reducing systemic risk`]], 0,
      `監管保障投資者免受不公平對待，但不保證投資回報。`, `Regulation protects investors from unfair treatment, not from investment losses.`],
    [`資本和流動性要求屬於哪類監管？`, `Capital and liquidity requirements are which type of regulation?`,
      [[`行為監管`, `Conduct`], [`審慎監管`, `Prudential`], [`產品監管`, `Product`]], 1,
      `審慎監管確保機構有足夠能力承受虧損。`, `Prudential regulation makes sure firms can absorb losses.`],
    [`原則為本監管的優點是？`, `An advantage of principles-based regulation is…`,
      [[`較容易逐條檢查機構是否遵守`, `it is easier to check compliance line by line`], [`完全沒有灰色地帶，界線清楚`, `there are no grey areas, so the lines are clear`], [`較有彈性，能涵蓋規則沒有預見的情況`, `flexibility to cover situations rules didn't foresee`]], 2,
      `原則為本較有彈性，但要求機構作出更多判斷。`, `Principles-based rules are flexible but demand more judgment from firms.`],
    [`自律監管組織（SRO）是？`, `A self-regulatory organisation is…`,
      [[`由業界成立、在政府監督下監管會員的組織`, `an industry body overseeing members under government watch`], [`中央銀行轄下負責貨幣政策的部門`, `a central bank unit that runs monetary policy`], [`由會員共同出資的投資基金`, `an investment fund owned jointly by its members`]], 0,
      `例如加拿大的 CIRO 和美國的 FINRA。`, `Canada's CIRO and the US FINRA are examples.`],
    [`以下哪一項是違規對機構的後果？`, `Which is a consequence of compliance failure for a firm?`,
      [[`監管機構自動退還罰款`, `Regulators automatically refund fines`], [`聲譽受損和客戶流失`, `Reputational damage and lost clients`], [`稅率下降`, `A lower tax rate`]], 1,
      `除了罰款，聲譽受損帶來的客戶流失往往代價更大。`, `Beyond fines, lost clients from reputational damage often cost more.`]
  ],
  terms: [
    [`資訊不對稱`, `Information asymmetry`, `交易一方掌握的資訊比另一方多。`, `When one side of a transaction knows more than the other.`],
    [`利益衝突`, `Conflict of interest`, `一個人或機構的利益與其應服務對象的利益互相矛盾。`, `When a person's or firm's interests clash with those they should serve.`],
    [`搶先交易`, `Front-running`, `利用客戶訂單的資訊，搶先為自己交易。`, `Trading ahead of a client order using knowledge of it.`],
    [`資訊屏障`, `Information barrier`, `防止敏感資訊在部門之間流通的措施。`, `Measures that stop sensitive information passing between departments.`],
    [`系統性風險`, `Systemic risk`, `一間機構出事拖累整個金融體系的風險。中文常與投資分析中的 systematic risk（不能分散的市場風險）同名，要按上文分辨。`, `The risk that one firm's failure drags down the whole financial system. Not to be confused with systematic risk, the market risk that cannot be diversified away; Chinese often uses the same term for both.`],
    [`自律監管組織`, `Self-regulatory organisation (SRO)`, `由業界成立、在政府監督下監管會員的組織。`, `An industry body that oversees its members under government supervision.`],
    [`審慎監管`, `Prudential regulation`, `確保金融機構穩健的監管，例如資本要求。`, `Regulation that keeps financial firms sound, such as capital requirements.`],
    [`行為監管`, `Conduct regulation`, `規管機構如何對待客戶的監管。`, `Regulation of how firms treat clients.`],
    [`規則為本`, `Rules-based regulation`, `以具體條文列明要求的監管方式。`, `Regulation that spells out specific requirements.`],
    [`原則為本`, `Principles-based regulation`, `訂立大方向、由機構自行判斷如何達成的監管方式。`, `Regulation that sets outcomes and leaves firms to decide how to meet them.`],
    [`合規`, `Compliance`, `遵守法律、監管規則和內部政策。`, `Following laws, regulations and internal policies.`],
    [`反洗錢`, `Anti-money laundering (AML)`, `防止犯罪所得經金融體系「洗白」的措施。`, `Measures that stop criminal proceeds being laundered through the financial system.`],
    [`內幕交易`, `Insider trading`, `利用重大非公開資料買賣證券。`, `Trading securities on material non-public information.`]
  ]
});
