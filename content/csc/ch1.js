/* CSC · Section 1 · Chapter 1 — The Canadian Securities Industry (original content) */
IF.addModule({
  id: 'ch1',
  intro: [
    `證券業把需要資金的政府和企業，與手上有資金的個人和機構連繫起來。本章介紹加拿大證券業的參與者和發展，投資交易商作為中介的角色、組織和收入來源，以及銀行、信託公司、保險公司和退休基金等其他中介機構，最後看看近年改變行業的幾股趨勢。`,
    `The securities industry connects governments and businesses that need money with individuals and institutions that have it. This chapter covers who takes part in the Canadian securities industry and how it developed, the investment dealer's role, organisation and sources of revenue as an intermediary, and other intermediaries such as banks, trust companies, insurers and pension funds, before turning to the trends reshaping the industry.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`證券業概覽`, `Overview of the securities industry`],
      blocks: [
        ['p', `經濟中總有人有多餘的資金，也總有人需要資金。家庭把收入的一部分儲蓄起來，退休基金和保險公司要為將來的支出投資；另一方面，政府要為基建和赤字融資，企業要興建廠房、研發新產品或收購對手。證券業的工作，就是讓資金由前者流向後者，並且在過程中為證券定價、分散風險和提供流動性。`,
              `Some people in an economy always have money to spare and others always need it. Households save part of their income, and pension funds and insurers invest to meet future payments; meanwhile governments borrow for infrastructure and deficits, and businesses build plants, develop products or buy competitors. The securities industry moves money from the first group to the second, pricing securities, spreading risk and providing liquidity along the way.`],
        ['p', `需要資金的一方稱為<b>發行人</b>（issuer），它們發行股票、債券或其他證券；提供資金的一方是<b>投資者</b>，可以是個人（零售投資者），也可以是退休基金、互惠基金、保險公司等<b>機構投資者</b>。兩者之間的專業中介，主要是投資交易商。`,
              `Those raising money are <b>issuers</b>, which sell shares, bonds or other securities; those providing it are <b>investors</b>, either individuals (retail investors) or <b>institutional investors</b> such as pension funds, mutual funds and insurers. The main professional intermediaries between them are investment dealers.`],
        ['h3', `一級市場和二級市場`, `The primary and secondary markets`],
        ['p', `證券第一次出售時，資金由投資者直接流向發行人，這是<b>一級市場</b>（primary market），例如公司首次公開招股（IPO），或者省政府發行新債券。證券發行後在投資者之間轉手，發行人不會再收到錢，這是<b>二級市場</b>（secondary market），例如在多倫多證券交易所買賣已上市的股票。`,
              `When a security is sold for the first time, money flows from investors to the issuer: this is the <b>primary market</b>, as in a company's initial public offering (IPO) or a province's new bond issue. Once issued, securities change hands between investors and the issuer receives nothing further: this is the <b>secondary market</b>, as when listed shares trade on the Toronto Stock Exchange.`],
        ['p', `兩個市場互相依賴。投資者願意在一級市場買入新證券，部分原因是知道日後可以在二級市場賣出；二級市場的成交價，又為發行人下一次集資提供定價參考。一個交投活躍、價格透明的二級市場，可以降低整個經濟的融資成本。`,
              `The two markets depend on each other. Investors are willing to buy new securities partly because they know they can sell them later in the secondary market, and secondary-market prices in turn guide the pricing of an issuer's next offering. An active, transparent secondary market lowers the cost of raising money across the whole economy.`],
        ['ex', `例子：一筆資金的旅程`, `Example: the journey of one investment`,
              `一家安大略省的再生能源公司要集資 6,000 萬元興建風場。它聘請兩家投資交易商組成包銷團，交易商擬備招股章程、為股份定價，然後把股份賣給退休基金、互惠基金和零售客戶，6,000 萬元（扣除包銷費）流入公司，這是一級市場。半年後，一位買了股份的零售投資者需要用錢，通過網上經紀在交易所把股份賣給另一位投資者；這次成交的錢在兩位投資者之間轉手，公司收不到分毫，這是二級市場。`,
              `An Ontario renewable-energy company wants to raise $60 million to build a wind farm. It hires two investment dealers as underwriters; they prepare a prospectus, price the shares and sell them to pension funds, mutual funds and retail clients, and the $60 million, less the underwriting fee, goes to the company: the primary market. Six months later a retail investor who bought shares needs cash and sells them on the exchange through an online broker to another investor; that money passes between the two investors and the company receives none of it: the secondary market.`],
        ['h3', `誰在證券業裏`, `Who is in the industry`],
        ['ul', [`<b>投資交易商</b>：為客戶買賣證券、包銷新發行、提供投資建議和研究，全部須在省級監管機構註冊，並且是 CIRO 的成員。`,
                `<b>互惠基金交易商</b>：只可以銷售互惠基金等產品，同樣受 CIRO 監管。`,
                `<b>投資基金經理和投資組合經理</b>：管理基金或客戶的投資組合，須向證券監管機構註冊。`,
                `<b>交易場所</b>：證券交易所（例如多倫多證券交易所、多倫多創業交易所、加拿大證券交易所和 Cboe Canada）和另類交易系統，以及專門買賣衍生工具的滿地可交易所。`,
                `<b>結算和存管機構</b>：CDS 負責加拿大股票和債券的結算、交收和存管；衍生工具則由加拿大衍生工具結算公司（CDCC）結算。`,
                `<b>監管機構</b>：各省和地區的證券事務監察委員會（通過加拿大證券管理委員會 CSA 協調），以及自律監管組織 CIRO。第 3 章會詳細介紹。`],
               [`<b>Investment dealers</b>: trade securities for clients, underwrite new issues and provide advice and research; all are registered with provincial regulators and are members of CIRO.`,
                `<b>Mutual fund dealers</b>: may sell only mutual funds and similar products, and are also regulated by CIRO.`,
                `<b>Investment fund managers and portfolio managers</b>: manage funds or clients' portfolios and must register with securities regulators.`,
                `<b>Marketplaces</b>: stock exchanges (such as the Toronto Stock Exchange, TSX Venture Exchange, Canadian Securities Exchange and Cboe Canada) and alternative trading systems, plus the Montréal Exchange for derivatives.`,
                `<b>Clearing and depository</b>: CDS clears, settles and holds Canadian stocks and bonds; derivatives are cleared by the Canadian Derivatives Clearing Corporation (CDCC).`,
                `<b>Regulators</b>: the provincial and territorial securities commissions, coordinated through the Canadian Securities Administrators (CSA), and the self-regulatory organisation CIRO. Chapter 3 covers them in detail.`]],
        ['h3', `由「四大支柱」到金融集團`, `From the "four pillars" to financial groups`],
        ['p', `二十世紀大部分時間，加拿大的金融業分為<b>四大支柱</b>：銀行、信託公司、保險公司和投資交易商。法律把它們分開，各自做自己的業務，例如銀行不可以擁有證券交易商。這種分隔在 1987 年開始瓦解：安大略省容許銀行和其他金融機構（包括外國公司）擁有投資交易商，聯邦法律亦相應修改。之後幾年，大部分大型交易商都被大銀行收購，成為今天銀行集團旗下的證券公司。1990 年代的進一步修訂，再容許銀行收購信託公司、擁有保險附屬公司，四大支柱之間的界線變得模糊。`,
              `For most of the twentieth century Canada's financial sector was split into <b>four pillars</b>: banks, trust companies, insurance companies and investment dealers. The law kept them apart, each in its own business; banks, for example, could not own securities dealers. The separation began to break down in 1987, when Ontario allowed banks and other financial institutions, including foreign firms, to own investment dealers, and federal law changed to match. Within a few years most large dealers had been bought by the big banks and became the securities arms of today's banking groups. Further reforms in the 1990s let banks acquire trust companies and own insurance subsidiaries, blurring the lines between the pillars.`],
        ['p', `交易場所亦經歷整合。1999 年起，加拿大的交易所重組分工：多倫多證券交易所專注較大型公司的股票，滿地可交易所專注衍生工具，較小型的創業公司則集中到後來的多倫多創業交易所（TSX Venture Exchange）。TMX 集團今天擁有多倫多證券交易所、多倫多創業交易所、滿地可交易所和 CDS 等。監管方面，投資交易商和互惠基金交易商原本分別由兩個自律監管組織監管，2023 年合併為今天的 CIRO。`,
              `Marketplaces consolidated too. From 1999 Canada's exchanges reorganised by specialty: the Toronto Stock Exchange for shares of larger companies, the Montréal Exchange for derivatives, and smaller venture companies on what became the TSX Venture Exchange. TMX Group today owns the Toronto Stock Exchange, TSX Venture Exchange, Montréal Exchange and CDS, among others. On the regulatory side, investment dealers and mutual fund dealers were once overseen by two separate self-regulatory organisations, which merged in 2023 into today's CIRO.`],
        ['key', `證券業的四項基本功能：<b>資本形成</b>（幫發行人集資）、<b>流動性</b>（讓投資者隨時可以買賣）、<b>價格發現</b>（通過買賣雙方的交易找出合理價格）和<b>風險轉移</b>（讓不同風險偏好的投資者各取所需）。`,
                `The industry's four basic functions: <b>capital formation</b> (helping issuers raise money), <b>liquidity</b> (letting investors buy and sell when they wish), <b>price discovery</b> (finding fair prices through trading between buyers and sellers) and <b>risk transfer</b> (letting investors with different appetites for risk each take what suits them).`],
        ['dev', `由下單到交收，每一步都靠系統完成：下單系統把客戶指令送到交易場所，成交回報更新持倉，然後產生成交確認，再在交收日通過 CDS 交收證券和現金。任何一個環節的資料不一致，例如價格、數量或戶口錯誤，都要在交收前找出並修正，所以對帳（reconciliation）是券商系統的核心工作之一。`,
                `Every step from order to settlement runs on systems: the order system routes a client's order to a marketplace, fills update positions, confirmations are produced, and on settlement date the securities and cash settle through CDS. Any mismatch along the way, such as a wrong price, quantity or account, must be caught and fixed before settlement, which is why reconciliation is one of the core jobs of a dealer's systems.`]
      ]
    },
    {
      id: 'l2',
      title: [`投資交易商作為中介`, `The investment dealer as intermediary`],
      blocks: [
        ['p', `投資交易商是證券業的核心。它們在一級市場幫發行人集資，在二級市場為客戶和自己買賣證券，並提供研究和建議。一家交易商在同一天裏可能同時扮演幾種角色，而每種角色的責任和收入來源都不同。`,
              `Investment dealers are at the centre of the securities industry. They help issuers raise money in the primary market, trade securities for clients and for themselves in the secondary market, and provide research and advice. On a single day one dealer may play several roles, each with its own duties and sources of revenue.`],
        ['h3', `代理人和主事人`, `Agent and principal`],
        ['p', `交易商以<b>代理人</b>（agent）身份交易時，是代客戶在交易場所買賣，本身不擁有那些證券，收入來自佣金，這類交易稱為代理交易（agency trade）。以<b>主事人</b>（principal）身份交易時，交易商用自己的戶口和庫存與客戶交易，例如由自己的存貨把債券賣給客戶，賺取買賣差價，同時承擔價格變動的風險，這類交易稱為主事人交易（principal trade）。`,
              `A dealer acting as <b>agent</b> buys or sells on a marketplace on the client's behalf, without owning the securities itself, and earns a commission: an agency trade. Acting as <b>principal</b>, the dealer trades with the client from its own account and inventory, for example selling a client a bond it already holds, earning the spread between its buying and selling prices and bearing the risk of price changes: a principal trade.`],
        ['p', `股票交易大多是代理交易，成交單上會分開列出佣金。債券主要在場外由交易商之間買賣，交易商通常以主事人身份報出一個已包含利潤的<b>淨價</b>（net price），客戶看不到另外的佣金，但成本已經藏在價格之內。`,
              `Most share trades are agency trades, with the commission shown separately on the confirmation. Bonds trade mainly over the counter between dealers, which usually act as principal and quote a <b>net price</b> that already includes their profit: the client sees no separate commission, but the cost is built into the price.`],
        ['w', 'sort', {
          title: [`代理人還是主事人？`, `Agent or principal?`],
          cats: [[`代理人`, `Agent`], [`主事人`, `Principal`]],
          items: [
            { t: [`顧問按客戶指示，在多倫多證券交易所買入 300 股銀行股，收取佣金。`, `An advisor buys 300 bank shares on the Toronto Stock Exchange on a client's instructions and charges a commission.`], c: 0, x: [`交易商只是代客戶在交易所下單，本身沒有持有股份。`, `The dealer only places the client's order on the exchange and holds no shares itself.`] },
            { t: [`交易商把自己庫存的省政府債券以淨價賣給客戶。`, `A dealer sells a client provincial bonds from its own inventory at a net price.`], c: 1, x: [`交易商由自己的存貨出售，賺取差價並承擔價格風險。`, `The dealer sells from its own holdings, earning a spread and bearing price risk.`] },
            { t: [`機構客戶要即時沽出一大批股票，交易商用自己的資金全數接下，再慢慢在市場賣出。`, `An institution wants to sell a large block of shares at once; the dealer takes all of it with its own capital and sells it gradually in the market.`], c: 1, x: [`交易商用自己的資本承接，屬主事人交易；它要承擔之後股價下跌的風險。`, `Committing its own capital makes it a principal trade, and the dealer bears the risk that the price falls afterwards.`] },
            { t: [`網上經紀把客戶的限價盤送到另類交易系統執行。`, `An online broker routes a client's limit order to an alternative trading system for execution.`], c: 0, x: [`只執行客戶指令，收取佣金，屬代理交易。`, `It simply executes the client's order for a commission: an agency trade.`] }
          ]
        }],
        ['h3', `一級市場：包銷`, `In the primary market: underwriting`],
        ['p', `交易商的投資銀行（企業融資）部門協助發行人設計證券、擬備招股章程、定價和推銷。在<b>包銷</b>（underwriting）中，交易商（往往由幾家組成包銷團）按協定價格向發行人買入整批證券，再轉售給投資者，賣不出的部分由交易商自己承擔；在<b>盡力推銷</b>（best efforts）中，交易商只作為代理人盡量出售，不保證賣出全部。第 12 章會再詳細討論。`,
              `A dealer's investment banking (corporate finance) department helps issuers design securities, prepare the prospectus, set the price and market the issue. In an <b>underwriting</b>, the dealer, often in a syndicate with others, buys the whole issue from the issuer at an agreed price and resells it to investors, keeping whatever it cannot sell; in a <b>best efforts</b> offering, the dealer acts only as agent and sells as much as it can, with no guarantee the whole issue is sold. Chapter 12 returns to this.`],
        ['h3', `交易商的種類`, `Types of investment dealer`],
        ['tbl', {
          head: [[`種類`, `Type`], [`主要客戶`, `Main clients`], [`特點`, `Features`]],
          rows: [
            [[`綜合交易商`, `Integrated`], [`零售和機構客戶`, `Retail and institutional`], [`業務齊全：零售經紀、機構銷售和交易、研究、投資銀行；大型的多數屬銀行集團`, `Full range: retail brokerage, institutional sales and trading, research and investment banking; the largest mostly belong to banking groups`]],
            [[`機構交易商`, `Institutional`], [`退休基金、互惠基金、保險公司等`, `Pension funds, mutual funds, insurers and others`], [`專注大額交易、研究和包銷，不服務個人客戶`, `Focus on large trades, research and underwriting, with no individual clients`]],
            [[`零售交易商`, `Retail`], [`個人投資者`, `Individual investors`], [`提供建議和全面服務，部分是獨立公司，部分專注某類產品或地區`, `Advice and full service; some are independent firms, some specialise in certain products or regions`]],
            [[`只執行指令交易商`, `Order-execution-only`], [`自行作決定的個人投資者`, `Self-directed individuals`], [`即一般所說的網上或折扣經紀：只執行客戶指令，不提供建議或推薦，佣金較低`, `Online or discount brokers: they only execute clients' orders, give no advice or recommendations, and charge lower commissions`]]
          ]
        }],
        ['p', `有些交易商自己不處理交收和託管，而是把客戶戶口交由另一家交易商代管。直接面對客戶、負責開戶和建議的一方稱為<b>引介經紀</b>（introducing broker）；代為持有客戶資產、處理結算、交收和記錄的一方稱為<b>承辦經紀</b>（carrying broker）。這樣小型交易商不用自己建立昂貴的後勤系統。`,
              `Some dealers do not handle settlement and custody themselves but have another dealer carry their clients' accounts. The firm dealing with clients, opening accounts and giving advice is the <b>introducing broker</b>; the firm holding client assets and handling clearing, settlement and records is the <b>carrying broker</b>. This spares small dealers the cost of building their own back-office systems.`],
        ['h3', `交易商怎樣組織`, `How a dealer is organised`],
        ['w', 'map', {
          views: [{
            label: [`前、中、後台`, `Front, middle and back office`],
            cols: [
              { title: [`前台`, `Front office`], items: [
                { id: 'ret', label: [`零售顧問`, `Retail advisors`], d: [`為個人客戶開戶、了解客戶、提供建議和執行交易。`, `Open accounts for individuals, get to know them, give advice and execute trades.`] },
                { id: 'inst', label: [`機構銷售和交易`, `Institutional sales and trading`], d: [`為機構客戶報價和執行大額交易，交易員管理公司的庫存和風險。`, `Quote and execute large trades for institutions; traders manage the firm's inventory and its risk.`] },
                { id: 'ib', label: [`投資銀行`, `Investment banking`], d: [`協助企業和政府發行證券，並就收購合併提供意見。`, `Help companies and governments issue securities and advise on mergers and acquisitions.`] },
                { id: 'res', label: [`研究`, `Research`], d: [`分析經濟、行業和公司，發表投資評級和目標價，供顧問和客戶參考。`, `Analyse economies, industries and companies, publishing ratings and target prices for advisors and clients.`] }
              ] },
              { title: [`中台`, `Middle office`], items: [
                { id: 'risk', label: [`風險管理`, `Risk management`], d: [`監察市場、信貸和營運風險，設定和執行交易限額。`, `Monitor market, credit and operational risk, and set and enforce trading limits.`] },
                { id: 'comp', label: [`合規`, `Compliance`], d: [`確保公司和員工遵守證券法和 CIRO 規則，審查交易和戶口，處理投訴。`, `Make sure the firm and its staff follow securities law and CIRO rules, review trades and accounts, and handle complaints.`] },
                { id: 'cred', label: [`信貸和保證金`, `Credit and margin`], d: [`批核保證金戶口，計算客戶需要的保證金，必要時發出追加保證金通知。`, `Approve margin accounts, calculate the margin clients need and issue margin calls when required.`] }
              ] },
              { title: [`後台`, `Back office`], items: [
                { id: 'ops', label: [`營運`, `Operations`], d: [`處理成交確認、結算和交收，管理證券的託管和客戶紀錄。`, `Process confirmations, clearing and settlement, and manage custody of securities and client records.`] },
                { id: 'fin', label: [`財務`, `Finance`], d: [`編製公司的財務報表，計算和監察監管規定的資本。`, `Prepare the firm's financial statements and calculate and monitor its regulatory capital.`] },
                { id: 'tech', label: [`科技`, `Technology`], d: [`建立和維護交易、記錄和報告系統，並負責網絡安全。`, `Build and run the trading, record-keeping and reporting systems, and look after cybersecurity.`] }
              ] }
            ]
          }]
        }],
        ['h3', `收入從哪裏來`, `Where the revenue comes from`],
        ['ul', [`<b>佣金</b>：代理交易按每筆交易收取。`,
                `<b>收費制戶口的費用</b>：按資產值的百分比每年收費，取代逐筆佣金（第 25 章）。`,
                `<b>包銷和顧問費</b>：協助發行證券或收購合併所收的費用。`,
                `<b>交易收益</b>：主事人交易的差價，以及自營持倉的盈虧。`,
                `<b>淨利息收入</b>：向保證金戶口客戶收取的利息，減去支付給客戶現金結餘的利息。`,
                `<b>其他</b>：例如互惠基金的持續佣金（trailing commission）、行政費和研究費。`],
               [`<b>Commissions</b>: charged per agency trade.`,
                `<b>Fees on fee-based accounts</b>: an annual percentage of assets in place of commissions per trade (Chapter 25).`,
                `<b>Underwriting and advisory fees</b>: paid for helping issue securities or arrange mergers and acquisitions.`,
                `<b>Trading revenue</b>: spreads on principal trades and gains or losses on the firm's own positions.`,
                `<b>Net interest income</b>: interest charged to margin clients, less interest paid on clients' cash balances.`,
                `<b>Other</b>: for example trailing commissions on mutual funds, administration fees and research fees.`]],
        ['warn', `主事人交易沒有另外列出佣金，不代表沒有成本。交易商的利潤已包含在報價之內；同一隻債券，向不同交易商查詢的淨價可能相差不少。`,
                 `A principal trade with no commission shown is not free. The dealer's profit is built into the quoted price, and net prices for the same bond can differ noticeably from one dealer to another.`],
        ['dev', `記帳系統要清楚分開<b>客戶戶口</b>和交易商的<b>自營戶口</b>（house account 或 inventory account）。主事人交易其實是兩邊的記帳：客戶戶口買入，自營戶口賣出。頭寸、風險和監管資本的計算都依賴這個分別是否正確。`,
                `Booking systems must keep <b>client accounts</b> clearly apart from the dealer's own <b>house</b> or <b>inventory accounts</b>. A principal trade is really two bookings: the client account buys and the inventory account sells. Positions, risk and regulatory capital calculations all depend on getting this split right.`]
      ]
    },
    {
      id: 'l3',
      title: [`其他中介機構和市場趨勢`, `Other intermediaries and market trends`],
      blocks: [
        ['p', `投資交易商不是唯一的金融中介。銀行、信託公司、保險公司、信用合作社、基金公司和退休基金，都在儲蓄者和資金使用者之間擔當中介，而且大多與證券業有直接關係，例如擁有交易商，或者是交易商的大客戶。`,
              `Investment dealers are not the only financial intermediaries. Banks, trust companies, insurers, credit unions, fund companies and pension funds all stand between savers and the users of capital, and most are directly tied to the securities industry, as owners of dealers or as their large clients.`],
        ['h3', `銀行`, `Banks`],
        ['p', `加拿大的特許銀行受聯邦《銀行法》（Bank Act）規管，由金融機構監管署（OSFI）負責審慎監管，金融消費者管理局（FCAC）負責消費者保障。銀行分為三類：附表一（Schedule I）是本地銀行，包括六大銀行；附表二是外國銀行的加拿大附屬公司；附表三是外國銀行的分行。銀行接受存款、發放貸款和按揭，並通過附屬公司經營證券、基金、信託和保險業務，是加拿大最大的金融集團。`,
              `Canada's chartered banks are governed by the federal Bank Act, with prudential supervision by the Office of the Superintendent of Financial Institutions (OSFI) and consumer protection by the Financial Consumer Agency of Canada (FCAC). There are three kinds: Schedule I banks are domestic, including the Big Six; Schedule II banks are Canadian subsidiaries of foreign banks; Schedule III banks are branches of foreign banks. Banks take deposits and make loans and mortgages, and through subsidiaries run securities, fund, trust and insurance businesses, making them Canada's largest financial groups.`],
        ['h3', `信託公司、保險公司和信用合作社`, `Trust companies, insurers and credit unions`],
        ['ul', [`<b>信託公司</b>：同樣接受存款和發放貸款，但它們的獨特角色是擔任<b>受託人</b>，例如管理遺產、信託和代客持有資產。在加拿大，以法團身份向公眾提供受託服務的，只有信託公司。`,
                `<b>保險公司</b>：人壽保險公司提供壽險、年金和獨立基金（segregated fund，第 22 章），財產及意外保險公司則承保汽車、住宅和商業風險。保險公司是債券市場的大投資者。`,
                `<b>信用合作社和 caisses populaires</b>：由會員擁有的合作社，主要受省級監管，在一些省份和社區佔重要地位；魁北克的 Desjardins 是最大的例子。`],
               [`<b>Trust companies</b>: they also take deposits and make loans, but their distinctive role is acting as <b>trustee</b>, for example administering estates and trusts and holding assets for others. In Canada, only trust companies may offer trustee services to the public as corporations.`,
                `<b>Insurance companies</b>: life insurers provide life insurance, annuities and segregated funds (Chapter 22), while property and casualty insurers cover car, home and business risks. Insurers are big investors in the bond market.`,
                `<b>Credit unions and caisses populaires</b>: co-operatives owned by their members and mostly regulated provincially, important in some provinces and communities; Desjardins in Québec is the largest example.`]],
        ['h3', `資產管理者和退休基金`, `Asset managers and pension funds`],
        ['ul', [`<b>投資基金經理</b>：設立和管理互惠基金和 ETF，通過交易商或直接向投資者銷售。`,
                `<b>投資組合經理</b>（又稱投資顧問公司，investment counsel）：為高資產客戶和機構全權管理投資組合，按資產收費。`,
                `<b>網上投資組合經理</b>（俗稱機械顧問，robo-advisor）：用網上問卷了解客戶，再按演算法把資金分配到低成本的 ETF 組合，本身亦須註冊為投資組合經理。`,
                `<b>退休基金</b>：加拿大的大型公營退休基金，例如管理加拿大退休金計劃（CPP）資產的 CPP Investments，規模龐大，除了買賣股票和債券，還直接投資全球的基建、地產和私募股權。`],
               [`<b>Investment fund managers</b>: create and run mutual funds and ETFs, selling them through dealers or directly to investors.`,
                `<b>Portfolio managers</b> (also called investment counsel): manage portfolios with full discretion for wealthy clients and institutions, for a fee based on assets.`,
                `<b>Online portfolio managers</b> (robo-advisors): learn about clients through an online questionnaire and use algorithms to place money in low-cost ETF portfolios; they too must register as portfolio managers.`,
                `<b>Pension funds</b>: Canada's large public pension funds, such as CPP Investments, which manages the assets of the Canada Pension Plan, are huge; beyond trading stocks and bonds they invest directly in infrastructure, real estate and private equity around the world.`]],
        ['w', 'sort', {
          title: [`哪一類機構？`, `Which kind of institution?`],
          cats: [[`銀行`, `Bank`], [`信託公司`, `Trust company`], [`保險公司`, `Insurer`], [`投資組合經理`, `Portfolio manager`]],
          items: [
            { t: [`某人去世後，負責按遺囑管理和分配遺產。`, `After someone dies, administers and distributes the estate under the will.`], c: 1, x: [`擔任遺囑執行人和受託人，是信託公司的獨特角色。`, `Acting as executor and trustee is the distinctive role of trust companies.`] },
            { t: [`為一家家族辦公室全權管理 4,000 萬元的組合，按資產收費。`, `Manages a $40 million portfolio for a family office with full discretion, for a fee on assets.`], c: 3, x: [`全權委託管理、按資產收費，是投資組合經理的工作。`, `Discretionary management for an asset-based fee is a portfolio manager's job.`] },
            { t: [`發行附有保證的獨立基金合約，並提供年金。`, `Issues segregated fund contracts with guarantees and offers annuities.`], c: 2, x: [`獨立基金和年金是人壽保險公司的產品。`, `Segregated funds and annuities are life insurance products.`] },
            { t: [`受聯邦《銀行法》規管，接受存款並發放商業貸款，旗下有證券附屬公司。`, `Governed by the federal Bank Act, takes deposits and makes business loans, and owns a securities subsidiary.`], c: 0, x: [`這是特許銀行；今天大型投資交易商多數屬銀行集團。`, `That is a chartered bank; most large investment dealers today belong to banking groups.`] }
          ]
        }],
        ['h3', `改變行業的趨勢`, `Trends reshaping the industry`],
        ['ul', [`<b>整合</b>：銀行集團主導零售和機構業務，獨立交易商和互惠基金交易商之間亦不斷合併。`,
                `<b>由佣金轉向收費</b>：越來越多客戶用按資產收費的戶口，收入變得較穩定，亦減少頻繁交易的利益衝突。`,
                `<b>成本透明</b>：客戶關係模式第二階段（CRM2）起，交易商要每年報告直接收費和表現；2026 年起再加入基金的內含成本（見下）。`,
                `<b>低成本投資</b>：ETF 和網上經紀迅速增長，佣金大幅下降，有些平台甚至免佣。`,
                `<b>科技</b>：網上和手機交易、網上投資組合經理、人工智能，以及 2024 年 5 月起縮短至成交後一個交易日（T+1）的交收；網絡安全亦成為監管重點。`,
                `<b>人口老化</b>：大量財富將轉移到下一代，退休收入規劃的需求增加；交易商要保護年長和弱勢的客戶，例如記錄「受信任聯絡人」（trusted contact person）。`,
                `<b>監管改革</b>：2021 年的「以客為本改革」（Client Focused Reforms）、2022 年禁止互惠基金遞延銷售佣金、2023 年成立 CIRO，以及 2026 年起 CIRO 的新專業資格制度。`],
               [`<b>Consolidation</b>: banking groups dominate retail and institutional business, and independent dealers and mutual fund dealers keep merging.`,
                `<b>From commissions to fees</b>: more clients use accounts charged as a percentage of assets, which steadies revenue and reduces the conflict in frequent trading.`,
                `<b>Cost transparency</b>: since the second phase of the Client Relationship Model (CRM2), dealers report direct charges and performance every year; from 2026 the embedded costs of funds are added (see below).`,
                `<b>Low-cost investing</b>: ETFs and online brokers have grown fast and commissions have fallen sharply, with some platforms charging none.`,
                `<b>Technology</b>: online and mobile trading, online portfolio managers, artificial intelligence, and settlement shortened in May 2024 to one business day after the trade (T+1); cybersecurity has also become a regulatory focus.`,
                `<b>An ageing population</b>: a large transfer of wealth to the next generation is under way and demand for retirement income planning is growing; dealers must protect older and vulnerable clients, for example by recording a trusted contact person.`,
                `<b>Regulatory reform</b>: the Client Focused Reforms of 2021, the 2022 ban on deferred sales charges for mutual funds, the creation of CIRO in 2023 and, from 2026, CIRO's new proficiency regime.`]],
        ['now', `<b>總成本報告</b>（Total Cost Reporting，又稱 CRM3）由 2026 年 1 月 1 日起生效。交易商在 2027 年初寄給客戶、涵蓋 2026 年的年度收費報告，除了交易商的直接收費，還要列出客戶持有的互惠基金、ETF 和獨立基金的內含開支（以金額和百分比表示），讓客戶看到投資的全部成本。`,
                `<b>Total Cost Reporting</b> (also called CRM3) took effect on January 1, 2026. The annual charges reports that dealers send in early 2027, covering 2026, must show not only the dealer's direct charges but also the embedded expenses of the mutual funds, ETFs and segregated funds a client holds, in dollars and as percentages, so that clients see the full cost of investing.`],
        ['now', `由 2026 年 1 月 1 日起，CIRO 改用以考試為本的專業資格制度，在投資交易商註冊的人士不再需要修讀 CSC，而是考 CIRO 的考試。CSI 亦在 2026 年 11 月推出新版 Canadian Securities Certificate，取代舊版課程。`,
                `Since January 1, 2026, CIRO has used an exam-based proficiency regime: people approved at investment dealers no longer need the CSC but take CIRO's exams instead. In November 2026 CSI also launched the new Canadian Securities Certificate to replace the legacy course.`],
        ['key', `銀行集團今天橫跨四大支柱：同一個集團可以同時擁有銀行、投資交易商、基金公司、信託公司和保險附屬公司。所以理解證券業，必須同時理解它與其他金融機構的關係。`,
                `Banking groups now span all four pillars: one group can own a bank, an investment dealer, a fund company, a trust company and insurance subsidiaries at once. Understanding the securities industry therefore means understanding its ties to the other financial institutions.`]
      ]
    }
  ],
  quiz: [
    [`以下哪一宗交易在一級市場進行？`, `Which transaction takes place in the primary market?`,
      [[`退休基金向包銷團買入省政府剛發行的債券`, `A pension fund buys a province's newly issued bonds from the underwriters`],
       [`投資者在多倫多證券交易所把股票賣給另一位投資者`, `An investor sells shares to another investor on the Toronto Stock Exchange`],
       [`交易商向客戶買入舊債券，放進自己的庫存`, `A dealer buys older bonds from a client for its own inventory`],
       [`互惠基金在交易所沽出一隻已上市的 ETF`, `A mutual fund sells units of a listed ETF on the exchange`]], 0,
      `一級市場是證券第一次出售、資金流向發行人的市場。其餘三宗都是已發行證券在投資者之間轉手，屬二級市場。`,
      `The primary market is where a security is first sold and the money goes to the issuer. The other three are trades in securities already issued, between investors: the secondary market.`],
    [`交易商由自己的庫存把債券以淨價賣給客戶，它的身份是：`, `When a dealer sells a client a bond from its own inventory at a net price, it acts as:`,
      [[`代理人`, `Agent`], [`主事人`, `Principal`], [`盡力推銷的承銷商`, `Best-efforts agent for the issuer`], [`承辦經紀`, `Carrying broker`]], 1,
      `用自己的庫存與客戶交易、賺取差價並承擔價格風險，就是主事人交易。代理人只代客戶在市場買賣並收取佣金。`,
      `Trading with the client from its own inventory, earning a spread and bearing price risk, is a principal trade. An agent only buys or sells in the market for the client and charges a commission.`],
    [`1987 年開始的哪項改變，最大程度地改變了加拿大證券業的結構？`, `Which change, beginning in 1987, most transformed the structure of the Canadian securities industry?`,
      [[`交易所改為由政府擁有`, `Exchanges were taken into government ownership`],
       [`投資交易商可以接受受 CDIC 保障的存款`, `Investment dealers could take deposits insured by CDIC`],
       [`銀行和其他金融機構可以擁有投資交易商`, `Banks and other financial institutions could own investment dealers`],
       [`各省把證券監管權交給聯邦政府`, `The provinces handed securities regulation to Ottawa`]], 2,
      `1987 年起，安大略省容許銀行等金融機構擁有投資交易商，大部分大型交易商隨後被銀行收購，四大支柱開始瓦解。證券監管至今仍屬各省。`,
      `From 1987 Ontario let banks and other financial institutions own investment dealers; most large dealers were then bought by banks and the four pillars began to break down. Securities regulation remains provincial to this day.`],
    [`一家公司只在網上接受客戶指令，不提供任何建議或推薦，佣金很低。它屬於：`, `A firm takes client orders online only, gives no advice or recommendations and charges low commissions. It is:`,
      [[`機構交易商`, `An institutional dealer`], [`綜合交易商`, `An integrated dealer`], [`投資組合經理`, `A portfolio manager`], [`只執行指令交易商`, `An order-execution-only dealer`]], 3,
      `只執行指令（OEO）交易商，即網上或折扣經紀，只執行客戶自己作出的決定，不提供建議。投資組合經理則是全權替客戶作投資決定。`,
      `An order-execution-only (OEO) dealer, the online or discount broker, only carries out clients' own decisions and gives no advice. A portfolio manager makes the investment decisions for clients.`],
    [`在引介經紀和承辦經紀的安排中，承辦經紀通常負責甚麼？`, `In an introducing–carrying arrangement, what does the carrying broker usually do?`,
      [[`向客戶提供投資建議和推薦`, `Give clients investment advice and recommendations`], [`持有客戶資產並處理交收`, `Hold client assets and process settlement`], [`為客戶開戶並完成認識客戶程序`, `Open accounts and complete the know-your-client process`], [`擬備招股章程並為新發行定價`, `Prepare prospectuses and price new issues`]], 1,
      `引介經紀面對客戶，負責開戶和建議；承辦經紀代為持有資產和處理後勤工作，讓小型交易商不用自建後勤系統。`,
      `The introducing broker deals with clients, opening accounts and giving advice; the carrying broker holds the assets and does the back-office work, so small dealers need not build their own systems.`],
    [`交易商哪一個部門負責交收交易和管理客戶紀錄？`, `Which part of a dealer settles trades and keeps client records?`,
      [[`營運（後台）`, `Operations (back office)`], [`研究`, `Research`], [`投資銀行`, `Investment banking`], [`機構銷售和交易`, `Institutional sales and trading`]], 0,
      `營運部門處理成交確認、結算、交收和託管，並管理客戶紀錄。研究、投資銀行和銷售交易都屬前台。`,
      `Operations handles confirmations, clearing, settlement and custody and keeps client records. Research, investment banking and sales and trading are front-office functions.`],
    [`哪一類金融機構的獨特角色是擔任受託人，例如管理遺產和信託？`, `Which kind of financial institution is distinguished by acting as trustee, for example administering estates and trusts?`,
      [[`信用合作社`, `Credit union`], [`人壽保險公司`, `Life insurer`], [`信託公司`, `Trust company`], [`投資交易商`, `Investment dealer`]], 2,
      `在加拿大，以法團身份向公眾提供受託服務的只有信託公司，這是它們與銀行最大的分別。`,
      `In Canada only trust companies may offer trustee services to the public as corporations; it is what most sets them apart from banks.`],
    [`哪項規定要求交易商在涵蓋 2026 年的年度報告中，以金額列出客戶所持基金的內含開支？`, `Which requirement has dealers show, in dollars, the embedded expenses of clients' funds in the annual report covering 2026?`,
      [[`以客為本改革`, `The Client Focused Reforms`], [`禁止遞延銷售佣金`, `The ban on deferred sales charges`], [`T+1 交收`, `T+1 settlement`], [`總成本報告`, `Total Cost Reporting`]], 3,
      `總成本報告（CRM3）由 2026 年 1 月 1 日起生效，首批報告在 2027 年初寄出，加入基金的內含成本，讓客戶看到投資的全部成本。`,
      `Total Cost Reporting (CRM3) took effect on January 1, 2026, with the first reports sent in early 2027; it adds funds' embedded costs so clients see the full cost of investing.`]
  ],
  terms: [
    [`發行人`, `Issuer`, `發行證券以籌集資金的政府、企業或其他機構。`, `A government, company or other body that issues securities to raise money.`],
    [`一級市場`, `Primary market`, `證券第一次出售的市場，資金由投資者流向發行人。`, `The market where securities are first sold, with money flowing from investors to the issuer.`],
    [`二級市場`, `Secondary market`, `已發行證券在投資者之間買賣的市場，發行人不會收到款項。`, `The market where securities already issued trade between investors; the issuer receives nothing.`],
    [`代理交易`, `Agency trade`, `交易商代客戶在市場買賣、本身不持有證券並收取佣金的交易。`, `A trade in which the dealer buys or sells in the market for a client, without owning the securities, for a commission.`],
    [`主事人交易`, `Principal trade`, `交易商用自己的戶口和庫存與客戶交易，賺取差價並承擔價格風險。`, `A trade in which the dealer deals with the client from its own account and inventory, earning a spread and bearing price risk.`],
    [`包銷`, `Underwriting`, `交易商按協定價格向發行人買入整批新證券，再轉售給投資者並承擔賣不出的風險。`, `A dealer's purchase of a whole new issue from the issuer at an agreed price for resale to investors, bearing the risk of unsold securities.`],
    [`四大支柱`, `Four pillars`, `銀行、信託公司、保險公司和投資交易商；1987 年以前法律把它們分隔開。`, `Banks, trust companies, insurance companies and investment dealers, which the law kept separate until 1987.`],
    [`綜合交易商`, `Integrated dealer`, `業務齊全、同時服務零售和機構客戶的投資交易商，大型的多數屬銀行集團。`, `An investment dealer offering the full range of services to both retail and institutional clients; the largest mostly belong to banks.`],
    [`只執行指令交易商`, `Order-execution-only (OEO) dealer`, `只執行客戶指令、不提供建議的交易商，即網上或折扣經紀。`, `A dealer that only executes clients' orders and gives no advice: an online or discount broker.`],
    [`引介經紀`, `Introducing broker`, `直接面對客戶、負責開戶和建議，但把客戶戶口交由承辦經紀持有和處理的交易商。`, `A dealer that deals with clients, opening accounts and giving advice, while a carrying broker holds and processes the accounts.`],
    [`承辦經紀`, `Carrying broker`, `代引介經紀持有客戶資產，並處理結算、交收和紀錄的交易商。`, `A dealer that holds client assets for an introducing broker and handles clearing, settlement and records.`],
    [`總成本報告`, `Total Cost Reporting (TCR)`, `2026 年起生效的規定，要求年度收費報告列出基金的內含開支，顯示投資的全部成本。`, `Rules in force from 2026 requiring annual charges reports to show funds' embedded expenses and the full cost of investing.`]
  ]
});
