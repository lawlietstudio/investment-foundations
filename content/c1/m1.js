/* Course 1 · Module 1 — Overview of the Investment Industry (original content) */
IF.addModule({
  id: 'c1m1',
  intro: [
    `投資行業把社會上的儲蓄引導到最能善用資金的地方。本單元由金融服務業的全貌開始，看看投資行業為經濟和投資者帶來甚麼好處，以及有哪些參與者。`,
    `The investment industry channels society's savings to where they can be used most productively. This module starts with the financial services industry as a whole, then looks at how the investment industry benefits economies and investors, and who takes part.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`甚麼是金融服務業？`, `What is the financial services industry?`],
      blocks: [
        ['p', `金融服務業是為個人、企業和政府提供與金錢相關服務的行業總稱。它的核心工作，是在「有多餘資金的人」和「需要資金的人」之間搭橋，並幫助各方管理風險。`,
              `The financial services industry is the umbrella term for businesses that provide money-related services to individuals, companies and governments. At its core, it connects people who have spare money with people who need it, and helps everyone involved manage risk.`],
        ['h3', `四大範疇`, `Four broad areas`],
        ['ul', [
          `<b>銀行業</b>：接受存款、發放貸款、提供支付服務。`,
          `<b>保險業</b>：收取保費，承擔死亡、疾病、財產損失等風險。`,
          `<b>投資行業</b>：協助投資者買賣和管理證券及其他資產，例如資產管理公司、證券行和交易所。`,
          `<b>理財與顧問服務</b>：理財規劃、稅務和退休建議等。`
        ], [
          `<b>Banking</b>: taking deposits, making loans and providing payment services.`,
          `<b>Insurance</b>: collecting premiums in exchange for bearing risks such as death, illness or property loss.`,
          `<b>The investment industry</b>: helping investors buy, sell and manage securities and other assets — asset managers, brokers and exchanges, for example.`,
          `<b>Planning and advice</b>: financial planning, tax and retirement advice.`
        ]],
        ['p', `這些範疇的界線並不清晰。大型金融集團往往同時經營銀行、保險和投資業務；同一個客戶可能在同一個集團開存款戶口、買保險，又透過它的投資部門買基金。`,
              `The boundaries are blurry. Large financial groups often run banking, insurance and investment businesses under one roof, and one customer might hold a deposit account, an insurance policy and a fund with the same group.`],
        ['h3', `投資行業做甚麼？`, `What does the investment industry do?`],
        ['p', `投資行業的工作，是幫助資金在投資者和資金使用者之間流動，並在過程中管理這些資金。主要活動包括：管理投資組合、提供研究和資訊、執行交易、保管資產，以及為客戶提供意見。`,
              `The investment industry helps money flow between investors and the users of capital, and manages that money along the way. Its main activities are managing portfolios, providing research and information, executing trades, safekeeping assets and advising clients.`],
        ['ex', `例子：一筆退休供款的旅程`, `Example: the journey of a retirement contribution`,
              `你每月從薪金撥 500 元到退休計劃。計劃的資產管理公司把錢投入一個股票基金；基金經理透過證券行在交易所買入股票；交易由結算所結算，股票由託管銀行保管。一筆小小的供款，已經經過至少五類機構。`,
              `You put $500 a month from your pay into a retirement plan. The plan's asset manager invests it in an equity fund; the fund manager buys shares on an exchange through a broker; a clearing house settles the trade and a custodian bank holds the shares. One small contribution passes through at least five kinds of firm.`],
        ['dev', `在銀行裏，上面每一步通常由不同系統處理：訂單管理系統（OMS）、執行管理系統（EMS）、交收系統和託管系統。理解業務流程，就容易理解系統之間的介面和資料流。`,
                `In a bank, each step above usually lives in a different system: an order management system (OMS), an execution management system (EMS), settlement and custody platforms. Understanding the business flow makes the interfaces and data flows between systems much easier to follow.`],
        ['key', `金融服務業連接資金的供應和需求，並幫助各方管理風險；投資行業是其中專注於投資和資產管理的部分。`,
                `Financial services connect the supply of and demand for money and help people manage risk; the investment industry is the part focused on investing and managing assets.`]
      ]
    },
    {
      id: 'l2',
      title: [`投資行業如何惠及經濟`, `How economies benefit from the investment industry`],
      blocks: [
        ['p', `一個經濟體要增長，就要把資金投放到有生產力的用途：興建工廠、研發新藥、建設基建。投資行業的價值，在於令這個過程更快、更便宜、更有效率。`,
              `For an economy to grow, money has to reach productive uses: building factories, developing new drugs, building infrastructure. The investment industry adds value by making that process faster, cheaper and more efficient.`],
        ['h3', `五個主要好處`, `Five main benefits`],
        ['tbl', {
          head: [[`功能`, `Function`], [`意思`, `What it means`], [`例子`, `Example`]],
          rows: [
            [[`資金配置`, `Allocating capital`], [`把儲蓄導向預期回報最高、最有生產力的用途。`, `Directs savings toward the most productive uses with the best expected returns.`], [`一間有前景的科技公司透過上市集資擴張。`, `A promising tech company raises money through an IPO to expand.`]],
            [[`流動性`, `Liquidity`], [`讓投資者在需要時，能快速以合理價格把資產變現。`, `Lets investors turn assets into cash quickly at a fair price when they need to.`], [`持有藍籌股的投資者可以在幾秒內沽出股票。`, `An investor holding blue-chip shares can sell them within seconds.`]],
            [[`價格發現`, `Price discovery`], [`大量買家和賣家互相交易，令價格反映所有可得的資訊。`, `Trading among many buyers and sellers makes prices reflect the information available.`], [`公司公佈業績後，股價很快反映新消息。`, `After a company reports earnings, its share price adjusts quickly.`]],
            [[`風險分擔`, `Risk sharing`], [`讓不願承擔某種風險的人，把風險轉給願意承擔的人。`, `Lets people who don't want a risk pass it to people willing to bear it.`], [`航空公司用燃油期貨鎖定成本。`, `An airline locks in fuel costs with futures.`]],
            [[`降低成本`, `Lower costs`], [`專業機構的規模和專長，令每宗交易和每項研究的成本下降。`, `The scale and expertise of specialist firms lower the cost of each trade and each piece of research.`], [`一個指數基金以很低的費用持有數百隻股票。`, `An index fund holds hundreds of shares for a very low fee.`]]
          ]
        }],
        ['p', `這些功能互相強化：流動性好的市場，價格發現更準確；價格準確，資金配置就更有效率；資金配置有效率，經濟就增長得更快，又會產生更多儲蓄。`,
              `These functions reinforce one another: liquid markets produce better price discovery, better prices lead to better allocation of capital, and better allocation means faster growth — which in turn creates more savings.`],
        ['ex', `例子：沒有股票市場會怎樣？`, `Example: what if there were no stock market?`,
              `想像一位發明家需要 1,000 萬元建廠。沒有股票市場，她要逐個游說有錢人投資，而投資者也不敢投入，因為日後很難把股份轉手。有了股票市場，她可以向成千上萬的投資者各集資一小部分，而投資者知道隨時可以在市場上賣出，所以更願意投資。`,
              `Picture an inventor who needs $10 million to build a factory. Without a stock market she must persuade wealthy people one by one, and they hesitate because the shares would be hard to sell later. With a stock market she can raise a small amount from each of thousands of investors, who are more willing because they know they can sell on the market whenever they like.`],
        ['warn', `資金配置有效率，不等於每個投資都會賺錢。市場的價值在於整體上把資金引導到較好的用途，而不是保證個別投資成功。`,
                 `Efficient allocation does not mean every investment makes money. The value lies in steering capital to better uses overall, not in guaranteeing that any single investment succeeds.`],
        ['key', `投資行業透過資金配置、流動性、價格發現、風險分擔和降低成本，幫助經濟更快增長。`,
                `Through capital allocation, liquidity, price discovery, risk sharing and lower costs, the investment industry helps economies grow faster.`]
      ]
    },
    {
      id: 'l3',
      title: [`投資行業如何惠及投資者`, `How investors benefit from the investment industry`],
      blocks: [
        ['p', `對個別投資者來說，投資行業提供了自己難以做到的事：把錢放在能夠增值的地方，同時控制風險。`,
              `For individual investors, the industry provides what they would struggle to do alone: put money where it can grow while keeping risk under control.`],
        ['ul', [
          `<b>保存和增加財富</b>：長遠而言，投資可以跑贏通脹，令購買力增長。`,
          `<b>分散投資</b>：一個基金單位就可以同時持有數百隻證券，減少單一公司出事的影響。`,
          `<b>專業管理</b>：由全職的研究員和基金經理分析和挑選投資。`,
          `<b>流動性和便利</b>：可以隨時買賣、定期供款、自動把股息再投資。`,
          `<b>規模效益</b>：機構以大額交易，取得個人難以爭取的低成本。`,
          `<b>達成人生目標</b>：退休、置業、子女教育等長期目標，都需要投資幫忙。`
        ], [
          `<b>Preserving and growing wealth</b>: over the long run, investing can outpace inflation and grow purchasing power.`,
          `<b>Diversification</b>: one fund unit can hold hundreds of securities, reducing the damage any single company can do.`,
          `<b>Professional management</b>: full-time analysts and portfolio managers research and select investments.`,
          `<b>Liquidity and convenience</b>: buy and sell when needed, contribute regularly, reinvest dividends automatically.`,
          `<b>Economies of scale</b>: institutions trade in size and get costs that individuals could not.`,
          `<b>Reaching life goals</b>: retirement, buying a home and children's education all need investing to help.`
        ]],
        ['ex', `例子：分散投資的效果`, `Example: what diversification does`,
              `假設你把 10,000 元全部買入一隻股票，而這間公司倒閉了，你會損失全部本金。如果同樣的 10,000 元投資在一個平均持有 300 隻股票的基金，其中一間公司倒閉，對你的影響大約只是三百分之一。`,
              `Put all of $10,000 into one company's shares and, if it fails, you lose everything. Put the same $10,000 into a fund spread evenly across 300 companies and one failure costs you roughly a three-hundredth of your money.`],
        ['p', `當然，這些好處都有代價：管理費、交易成本，以及把決定交給別人所帶來的「代理問題」（agency problem）——代理人未必總是以委託人的最佳利益行事。例如基金經理可能為了追求短期排名而冒過大的風險。這正是後面要講監管和職業道德的原因。`,
              `These benefits come at a price: management fees, trading costs, and the agency problem that comes with handing decisions to someone else — the agent may not always act in the principal's best interest. A fund manager might, for example, take too much risk to chase a short-term ranking. That is why regulation and professional ethics come later in this course.`],
        ['warn', `分散投資可以減低「單一公司」的風險，但不能消除整個市場一起下跌的風險。2008 年金融危機時，幾乎所有股票都同時大跌。`,
                 `Diversification reduces the risk of any one company, but it cannot remove the risk of the whole market falling together. In the 2008 financial crisis, almost all shares fell at the same time.`],
        ['key', `投資者透過投資行業得到分散投資、專業管理、流動性和規模效益，但要支付費用並面對代理問題。`,
                `Through the industry, investors get diversification, professional management, liquidity and scale — at the cost of fees and agency problems.`]
      ]
    },
    {
      id: 'l4',
      title: [`投資行業的參與者`, `Investment industry participants`],
      blocks: [
        ['p', `投資行業的參與者，可以按「資金從哪裏來、經過誰、流到哪裏去」來分類。點選下圖的參與者，看看他們的角色。`,
              `Participants can be grouped by where money comes from, who it passes through and where it ends up. Select a participant below to see its role.`],
        ['w', 'map', {
          views: [{
            label: [`資金流向`, `Flow of funds`],
            note: [`資金由左至右流向使用者；利息、股息和資本增值則由右至左回流給投資者。`, `Capital flows left to right toward its users; interest, dividends and capital gains flow back right to left to investors.`],
            cols: [
              { title: [`資金提供者`, `Providers of capital`], items: [
                { id: 'ret', label: [`散戶`, `Retail investors`], d: [`以個人身份投資自己的儲蓄，例如買股票、基金或供款到退休帳戶。`, `Individuals investing their own savings in shares, funds or retirement accounts.`] },
                { id: 'pen', label: [`退休基金`, `Pension funds`], d: [`為僱員管理退休資產。它們的負債年期很長，可以投資基建、私募股權等長期資產。`, `Manage retirement assets for employees. Their long-dated liabilities let them hold long-term assets such as infrastructure and private equity.`] },
                { id: 'ins', label: [`保險公司`, `Insurers`], d: [`把收到的保費拿去投資，以支付將來的索償；大部分投資在債券。`, `Invest the premiums they collect to pay future claims, mostly in bonds.`] },
                { id: 'swf', label: [`主權財富基金`, `Sovereign wealth funds`], d: [`由政府擁有的投資基金，資金通常來自財政盈餘或天然資源收入。`, `Government-owned funds, usually financed by budget surpluses or natural-resource revenue.`] },
                { id: 'end', label: [`捐贈基金與基金會`, `Endowments and foundations`], d: [`大學和慈善機構的長期資產，目標是永續支持機構的開支。`, `Long-term assets of universities and charities, meant to fund their spending indefinitely.`] }
              ] },
              { title: [`中介與市場`, `Intermediaries and markets`], items: [
                { id: 'am', label: [`資產管理公司`, `Asset managers`], d: [`替客戶管理投資組合並收取管理費，例如基金公司。`, `Manage portfolios for clients in return for fees — fund companies, for example.`] },
                { id: 'bank', label: [`商業銀行`, `Commercial banks`], d: [`接受存款並把資金借出，是最傳統的金融中介。`, `Take deposits and lend them out: the classic financial intermediary.`] },
                { id: 'ib', label: [`投資銀行`, `Investment banks`], d: [`協助企業和政府發行股票、債券，並提供併購顧問服務。`, `Help companies and governments issue shares and bonds, and advise on mergers and acquisitions.`] },
                { id: 'bd', label: [`經紀與交易商`, `Brokers and dealers`], d: [`經紀代客買賣，賺取佣金；交易商用自己的資金買賣，賺取買賣差價。`, `Brokers trade on clients' behalf for a commission; dealers trade with their own money and earn the spread.`] },
                { id: 'ex', label: [`交易所`, `Exchanges`], d: [`提供買賣雙方集中交易的場所和規則，例如多倫多證券交易所（TSX）。`, `Provide a central venue and rules for buyers and sellers — the Toronto Stock Exchange (TSX), for example.`] },
                { id: 'cc', label: [`結算所與託管人`, `Clearing houses and custodians`], d: [`結算所確保交易雙方履行責任；託管人保管資產，並處理股息等事務。`, `Clearing houses make sure both sides of a trade deliver; custodians hold assets safely and handle dividends and other events.`] }
              ] },
              { title: [`資金使用者`, `Users of capital`], items: [
                { id: 'co', label: [`企業`, `Companies`], d: [`發行股票或債券，為擴張、研發或日常營運集資。`, `Issue shares or bonds to fund expansion, research or day-to-day operations.`] },
                { id: 'gov', label: [`政府`, `Governments`], d: [`發行國債或地方政府債券，為基建和財政開支融資。`, `Issue government and municipal bonds to fund infrastructure and spending.`] },
                { id: 'hh', label: [`家庭`, `Households`], d: [`透過按揭和其他貸款借錢置業或消費；這些貸款可以被打包成證券，賣給投資者。`, `Borrow through mortgages and other loans; these loans can be packaged into securities and sold to investors.`] },
                { id: 'st', label: [`初創企業`, `Start-ups`], d: [`向創業投資和私募股權基金取得資金，以換取股權。`, `Raise money from venture capital and private equity funds in exchange for equity.`] }
              ] }
            ]
          }]
        }],
        ['h3', `散戶與機構投資者`, `Retail and institutional investors`],
        ['p', `散戶（retail investors）是以個人身份投資的人；機構投資者（institutional investors）則代表大量受益人管理巨額資金，例如退休基金、保險公司、捐贈基金和主權財富基金。機構投資者資金量大，通常可以取得較低的費用和更多投資選擇，例如私募股權和基建項目。`,
              `Retail investors invest for themselves; institutional investors manage large pools of money on behalf of many beneficiaries — pension funds, insurers, endowments and sovereign wealth funds, for example. Their size usually gets them lower fees and a wider choice of investments, such as private equity and infrastructure deals.`],
        ['h3', `買方與賣方`, `Buy side and sell side`],
        ['p', `「買方」（buy side）指為自己或客戶買入投資並管理資產的機構，例如資產管理公司、退休基金和對沖基金。「賣方」（sell side）指向買方提供產品和服務的機構，例如投資銀行、證券行和交易商：它們發行和推銷證券、提供研究、執行交易和做市。`,
              `The buy side is firms that buy investments for themselves or clients and manage assets — asset managers, pension funds, hedge funds. The sell side is firms that provide products and services to the buy side — investment banks, brokers and dealers that issue and market securities, publish research, execute trades and make markets.`],
        ['p', `此外，還有一群不直接投資、但令市場得以運作的參與者：交易所、結算所、託管人、信貸評級機構、指數公司、資料供應商，以及監管機構。`,
              `Beyond these are participants that don't invest directly but keep markets running: exchanges, clearing houses, custodians, credit rating agencies, index providers, data vendors and regulators.`],
        ['ca', `加拿大的六大銀行（RBC、TD、豐業銀行、BMO、CIBC 和 National Bank）都同時經營零售銀行、財富管理和資本市場業務，所以同一個集團內既有買方部門，也有賣方部門。加拿大的大型退休基金，例如加拿大退休金計劃投資委員會（CPP Investments），亦是全球知名的機構投資者。`,
              `Canada's Big Six banks (RBC, TD, Scotiabank, BMO, CIBC and National Bank) all run retail banking, wealth management and capital markets businesses, so one group contains both buy-side and sell-side units. Large Canadian pension plans, such as CPP Investments, are also well-known institutional investors worldwide.`],
        ['key', `參與者可分為資金提供者、中介和市場、資金使用者，以及支援服務和監管機構；買方管理資產，賣方為買方提供服務。`,
                `Participants divide into providers of capital, intermediaries and markets, users of capital, and support services and regulators; the buy side manages assets and the sell side serves it.`]
      ]
    }
  ],
  quiz: [
    [`以下哪一項最能描述金融服務業的核心功能？`, `Which best describes the core function of financial services?`,
      [[`連接有餘錢和需要資金的人，並幫助管理風險`, `Linking people with spare money to those who need it, and managing risk`], [`為政府徵收稅款，並管理公共財政`, `Collecting taxes and managing public finances for governments`], [`保證投資者在任何市況下都一定賺錢`, `Guaranteeing investors a profit in any market`]], 0,
      `金融服務業的核心是中介和風險管理；沒有任何機構可以保證投資一定賺錢。`, `Financial services are about intermediation and risk management; no firm can guarantee investment gains.`],
    [`市場讓投資者在需要時，能快速以合理價格賣出資產。這個功能叫做？`, `Markets let investors sell assets quickly at a fair price when needed. This function is called…`,
      [[`價格發現`, `price discovery`], [`流動性`, `liquidity`], [`資金配置`, `capital allocation`]], 1,
      `流動性是指能快速、低成本地把資產變現；價格發現是指價格反映資訊。`, `Liquidity is the ability to turn assets into cash quickly and cheaply; price discovery is about prices reflecting information.`],
    [`一間航空公司買入燃油期貨鎖定成本，體現了投資行業的哪項功能？`, `An airline buys fuel futures to lock in its costs. Which function does this show?`,
      [[`資金配置`, `Capital allocation`], [`價格發現`, `Price discovery`], [`風險分擔`, `Risk sharing`]], 2,
      `航空公司把燃油價格上升的風險，轉移給願意承擔的一方。`, `The airline passes the risk of rising fuel prices to someone willing to bear it.`],
    [`以下哪一個屬於「買方」？`, `Which of these is on the buy side?`,
      [[`退休基金`, `A pension fund`], [`做市的交易商`, `A market-making dealer`], [`承銷新股的投資銀行`, `An investment bank underwriting an IPO`]], 0,
      `退休基金為受益人買入和管理資產，屬買方；交易商和投資銀行為買方提供服務，屬賣方。`, `A pension fund buys and manages assets for its beneficiaries; dealers and investment banks serve the buy side.`],
    [`經紀（broker）和交易商（dealer）的主要分別是？`, `What is the main difference between a broker and a dealer?`,
      [[`經紀只買賣債券，交易商只買賣股票`, `Brokers trade only bonds; dealers trade only shares`], [`經紀代客戶買賣，交易商用自己的資金買賣`, `Brokers trade for clients; dealers trade with their own money`], [`兩者沒有分別`, `There is no difference`]], 1,
      `經紀是代理人，賺取佣金；交易商是主事人（principal），賺取買賣差價。`, `A broker acts as agent for a commission; a dealer acts as principal and earns the spread.`],
    [`一個持有 300 隻股票的基金，主要為投資者帶來哪個好處？`, `A fund holding 300 shares mainly gives investors which benefit?`,
      [[`保證不會虧損`, `A guarantee against losses`], [`免除所有費用`, `Freedom from all fees`], [`分散投資`, `Diversification`]], 2,
      `分散投資減低單一公司出事的影響，但不能消除整個市場下跌的風險。`, `Diversification reduces the impact of any one company, but not the risk of the whole market falling.`],
    [`「代理問題」是指甚麼？`, `What is the agency problem?`,
      [[`代理人未必以委託人的最佳利益行事`, `An agent may not act in the principal's best interest`], [`經紀的收費太低，難以維持服務質素`, `Brokers charge too little to keep up service quality`], [`交易所的交易時間太短，令投資者難以買賣`, `Exchange hours are too short for investors to trade`]], 0,
      `投資者把決定交給基金經理或顧問時，雙方的利益未必完全一致，這就是代理問題。`, `When investors hand decisions to managers or advisers, interests may not fully align: that is the agency problem.`],
    [`以下哪一個不直接投資，但支援市場運作？`, `Which participant does not invest directly but supports how markets work?`,
      [[`主權財富基金`, `A sovereign wealth fund`], [`信貸評級機構`, `A credit rating agency`], [`對沖基金`, `A hedge fund`]], 1,
      `評級機構提供信用資訊；主權財富基金和對沖基金都是投資者。`, `Rating agencies provide credit information; sovereign wealth funds and hedge funds are investors.`]
  ],
  terms: [
    [`金融中介`, `Financial intermediary`, `在資金提供者和使用者之間促成資金流動的機構，例如銀行和基金公司。`, `A firm that channels money between providers and users of capital, such as a bank or a fund company.`],
    [`流動性`, `Liquidity`, `以合理價格快速把資產變現的能力。`, `The ability to turn an asset into cash quickly at a fair price.`],
    [`價格發現`, `Price discovery`, `透過買賣雙方交易，令價格反映資訊的過程。`, `The process by which trading makes prices reflect information.`],
    [`分散投資`, `Diversification`, `把資金分佈在多項資產，以減低單一資產的影響。`, `Spreading money across many assets to reduce the impact of any one.`],
    [`代理問題`, `Agency problem`, `代理人的利益與委託人不一致而產生的問題。`, `Problems that arise when an agent's interests differ from the principal's.`],
    [`散戶投資者`, `Retail investor`, `以個人身份投資的投資者。`, `An individual investing on their own account.`],
    [`機構投資者`, `Institutional investor`, `代表大量受益人管理大額資金的機構，例如退休基金。`, `An organisation managing large pools of money for many beneficiaries, such as a pension fund.`],
    [`買方`, `Buy side`, `為自己或客戶買入和管理投資的機構。`, `Firms that buy and manage investments for themselves or clients.`],
    [`賣方`, `Sell side`, `為買方提供發行、研究和交易等服務的機構。`, `Firms that provide issuance, research and trading services to the buy side.`],
    [`主權財富基金`, `Sovereign wealth fund`, `由政府擁有的投資基金。`, `A government-owned investment fund.`]
  ]
});
