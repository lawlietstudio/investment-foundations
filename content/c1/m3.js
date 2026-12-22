/* Course 1 · Module 3 — Introduction to Industry Services (original content) */
IF.addModule({
  id: 'c1m3',
  intro: [
    `投資行業提供的服務，大致可分為三類：投資管理、投資資訊和交易服務。本單元逐一介紹，並以一個分類練習作結。`,
    `The services the industry provides fall broadly into three groups: investment management, investment information and trading services. This module covers each in turn and ends with a sorting exercise.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`投資管理服務`, `Investment management services`],
      blocks: [
        ['p', `投資管理（investment management），又稱資產管理，是代客戶管理投資組合的服務。客戶把資金交給專業管理人，由管理人按照約定的目標和限制作出投資決定，並收取費用。`,
              `Investment management, also called asset management, is managing portfolios on clients' behalf. Clients hand money to professional managers, who make investment decisions within agreed objectives and constraints, for a fee.`],
        ['h3', `兩種主要形式`, `Two main forms`],
        ['ul', [
          `<b>集合投資</b>：把很多投資者的資金匯集成一個基金，例如互惠基金（mutual fund）和交易所買賣基金（ETF）。每名投資者擁有基金的一部分。`,
          `<b>獨立管理帳戶</b>：為單一客戶（通常是機構或高淨值人士）度身管理的帳戶，客戶直接擁有帳戶內的證券，可以設定個別限制，例如不投資某些行業。`
        ], [
          `<b>Pooled investments</b>: money from many investors is combined into one fund, such as a mutual fund or an exchange-traded fund (ETF). Each investor owns a share of the fund.`,
          `<b>Separately managed accounts</b>: tailored portfolios for a single client, usually an institution or a wealthy individual, who owns the securities directly and can set individual limits, such as excluding certain industries.`
        ]],
        ['h3', `主動與被動`, `Active and passive`],
        ['p', `主動管理（active management）嘗試透過選股或擇時，跑贏某個基準指數；被動管理（passive management）則複製指數的表現，以最低成本取得市場回報。被動管理的費用通常低得多，近年資金持續由主動產品流向被動產品。`,
              `Active management tries to beat a benchmark index by picking securities or timing the market; passive management replicates an index to earn the market return at the lowest cost. Passive fees are usually much lower, and money has kept shifting from active to passive products in recent years.`],
        ['h3', `收費方式`, `How managers are paid`],
        ['p', `最常見的是按管理資產（assets under management, AUM）收取百分比的管理費，例如每年 0.5%。部分產品，例如對沖基金，另外收取表現費（performance fee），即超出某個門檻的回報的一部分。`,
              `The most common fee is a percentage of assets under management (AUM), say 0.5% a year. Some products, such as hedge funds, also charge a performance fee: a share of the returns above a hurdle.`],
        ['ex', `例子：費用的長期影響`, `Example: what fees do over time`,
              `兩個基金扣費前的年回報都是 6%，一個每年收費 0.2%，另一個收費 1.5%。投資 100,000 元 30 年，前者約增值至 543,000 元，後者只約 375,000 元——相差約 168,000 元，全因費用而起。`,
              `Two funds both earn 6% a year before fees; one charges 0.2% a year, the other 1.5%. Over 30 years, $100,000 grows to about $543,000 in the first but only about $375,000 in the second — roughly $168,000 lost to fees alone.`],
        ['f', `FV = PV × (1 + r − fee)<sup>n</sup>`, `計算方法：FV 是最終價值，PV 是本金，r 是年回報，fee 是年費，n 是年數`, `How it's worked out: FV is the final value, PV the starting amount, r the annual return, fee the annual fee, n the number of years`],
        ['key', `投資管理就是代客戶管理資產，可以是集合投資或獨立帳戶、主動或被動；費用對長期回報的影響非常大。`,
                `Investment management means managing assets for clients — pooled or separate, active or passive — and fees have a very large effect on long-term returns.`]
      ]
    },
    {
      id: 'l2',
      title: [`投資資訊服務`, `Investment information services`],
      blocks: [
        ['p', `好的投資決定需要好的資訊。一群專門機構以搜集、分析和發佈資訊為業。`,
              `Good investment decisions need good information, and a group of specialist firms makes its living collecting, analysing and publishing it.`],
        ['tbl', {
          head: [[`服務`, `Service`], [`做甚麼`, `What it does`], [`例子`, `Examples`]],
          rows: [
            [[`研究`, `Research`], [`分析公司、行業和經濟，提出買入、持有或賣出的建議。`, `Analyses companies, industries and economies and makes buy, hold or sell calls.`], [`投資銀行研究部、獨立研究公司`, `Bank research departments, independent research firms`]],
            [[`信貸評級`, `Credit ratings`], [`評估發行人償還債務的能力，給予 AAA、BBB 等評級。`, `Assess an issuer's ability to repay debt and assign ratings such as AAA or BBB.`], [`S&amp;P Global Ratings、Moody's、Fitch Ratings`, `S&amp;P Global Ratings, Moody's, Fitch Ratings`]],
            [[`指數`, `Indices`], [`編製代表某個市場或資產類別的指數，用作基準和被動產品的追蹤對象。`, `Build indices that represent a market or asset class, used as benchmarks and for passive products.`], [`S&amp;P Dow Jones Indices、MSCI、FTSE Russell`, `S&amp;P Dow Jones Indices, MSCI, FTSE Russell`]],
            [[`市場數據`, `Market data`], [`提供即時和歷史價格、新聞和分析工具。`, `Provide real-time and historical prices, news and analytics.`], [`Bloomberg、LSEG`, `Bloomberg, LSEG`]],
            [[`基金研究`, `Fund research`], [`比較和評估基金的表現、風險和費用。`, `Compare and rate funds' performance, risk and fees.`], [`Morningstar`, `Morningstar`]]
          ]
        }],
        ['p', `這些服務本身也有利益衝突的風險。例如發行人付費給評級機構為自己評級；賣方研究部可能受投資銀行業務影響，不願對重要客戶給予負面評價。2008 年金融危機後，監管機構加強了對評級機構和研究獨立性的規管。`,
              `These services carry their own conflicts of interest. Issuers pay rating agencies to rate them, and sell-side research can be swayed by investment banking business, making analysts reluctant to criticise important clients. After the 2008 financial crisis, regulators tightened rules on rating agencies and research independence.`],
        ['ca', `加拿大本地的信貸評級機構 DBRS 於 2019 年被 Morningstar 收購。很多加拿大債券同時有 DBRS 和國際評級機構的評級。`,
              `DBRS, Canada's home-grown credit rating agency, was acquired by Morningstar in 2019. Many Canadian bonds carry ratings from DBRS as well as the international agencies.`],
        ['dev', `市場數據是交易系統的命脈：報價、參考資料（例如證券代碼和公司行動）、指數成分都來自資訊供應商。數據授權費用昂貴，所以系統設計時往往要考慮誰有權看哪些數據，以及怎樣記錄數據的使用量。`,
                `Market data is the lifeblood of trading systems: quotes, reference data (identifiers and corporate actions) and index constituents all come from information vendors. Data licences are expensive, so system design often has to consider who is entitled to see which data and how usage is tracked.`],
        ['key', `研究、評級、指數和數據服務為投資決定提供資訊；使用者要留意它們可能存在的利益衝突。`,
                `Research, ratings, index and data services inform investment decisions; users should watch for the conflicts of interest they can carry.`]
      ]
    },
    {
      id: 'l3',
      title: [`交易服務`, `Trading services`],
      blocks: [
        ['p', `交易服務把投資決定變成實際的持倉。一筆交易由下單到完成要經過多個環節，每個環節都有專門的服務提供者。`,
              `Trading services turn investment decisions into actual positions. From order to completion a trade passes through several stages, each with specialist providers.`],
        ['ul', [
          `<b>經紀</b>（broker）：以代理人身份替客戶尋找交易對手並執行訂單，收取佣金。`,
          `<b>交易商</b>（dealer）：以主事人身份用自己的資金和存貨買賣，賺取買入價和賣出價之間的差價；持續報價的交易商稱為做市商（market maker）。`,
          `<b>交易場所</b>：交易所和另類交易系統（ATS）匯集買賣訂單，並撮合成交。`,
          `<b>結算與交收</b>：結算所以中央對手方（CCP）身份介入買賣雙方之間，確保交易完成；中央證券存管處記錄證券的擁有權。`,
          `<b>託管</b>：託管人保管客戶資產，處理股息、利息和公司行動。`,
          `<b>主經紀</b>（prime brokerage）：為對沖基金提供融資、借股、託管和報告等一站式服務。`
        ], [
          `<b>Brokers</b> act as agents: they find counterparties and execute orders for clients, for a commission.`,
          `<b>Dealers</b> act as principals: they trade with their own money and inventory and earn the gap between the buying and selling price; dealers who quote continuously are called market makers.`,
          `<b>Trading venues</b>: exchanges and alternative trading systems (ATSs) gather buy and sell orders and match them.`,
          `<b>Clearing and settlement</b>: a clearing house acting as central counterparty (CCP) steps between buyer and seller to make sure the trade completes; a central securities depository records who owns the securities.`,
          `<b>Custody</b>: custodians safeguard client assets and handle dividends, interest and corporate actions.`,
          `<b>Prime brokerage</b>: a one-stop service for hedge funds covering financing, securities lending, custody and reporting.`
        ]],
        ['ex', `例子：買入 1,000 股的過程`, `Example: buying 1,000 shares`,
              `基金經理決定買入 1,000 股某銀行的股票。交易員把訂單交給經紀，經紀把訂單送到交易所，與賣方的訂單撮合成交。成交後，結算所計算雙方的責任；一個營業日後（加拿大和美國的股票交收週期為 T+1），股票和現金完成交換，股票記入基金託管人的帳戶。`,
              `A portfolio manager decides to buy 1,000 shares of a bank. The trader passes the order to a broker, who routes it to an exchange, where it matches with a seller's order. After execution the clearing house works out what each side owes; one business day later (the share settlement cycle in Canada and the US is T+1), shares and cash change hands and the shares land in the fund's custody account.`],
        ['p', `交易服務的質素以「最佳執行」（best execution）衡量：不只看價格，還要看成本、速度、成交的可能性和對市場的影響。一個大額訂單如果一次過送入市場，可能把價格推高，反而令成本上升。`,
              `Trading quality is judged by best execution: not just price, but also cost, speed, likelihood of completion and market impact. A large order sent to the market all at once can push the price up and end up costing more.`],
        ['p', `下面把本單元三類服務放在一起，試試把每個例子歸入正確的類別。`, `Now put the module's three kinds of service together: sort each example into the right group.`],
        ['w', 'sort', {
          cats: [[`投資管理`, `Investment management`], [`投資資訊`, `Investment information`], [`交易服務`, `Trading services`]],
          items: [
            { t: [`一間公司為退休基金管理債券組合`, `A firm manages a bond portfolio for a pension fund`], c: 0, x: [`代客戶作投資決定，屬投資管理。`, `Making investment decisions for a client is investment management.`] },
            { t: [`一間機構給一隻新發行的債券 BBB 評級`, `An agency gives a new bond a BBB rating`], c: 1, x: [`評級是信貸資訊服務。`, `A rating is a credit information service.`] },
            { t: [`一間證券行替客戶在交易所買入股票`, `A broker buys shares on an exchange for a client`], c: 2, x: [`代客戶執行交易，屬交易服務。`, `Executing trades for clients is a trading service.`] },
            { t: [`一間公司編製環球股票指數`, `A firm compiles a global equity index`], c: 1, x: [`指數是資訊服務，供基準和被動產品使用。`, `An index is an information service used for benchmarks and passive products.`] },
            { t: [`一間銀行為對沖基金提供融資和借股`, `A bank provides financing and securities lending to a hedge fund`], c: 2, x: [`這是主經紀服務，屬交易服務。`, `This is prime brokerage, a trading service.`] },
            { t: [`一隻 ETF 追蹤 S&amp;P/TSX 60 指數`, `An ETF tracks the S&amp;P/TSX 60 index`], c: 0, x: [`ETF 是被動管理的集合投資產品。`, `An ETF is a passively managed pooled investment.`] },
            { t: [`結算所成為買賣雙方的中央對手方`, `A clearing house becomes the central counterparty to both sides`], c: 2, x: [`結算和交收屬交易服務的一環。`, `Clearing and settlement are part of trading services.`] },
            { t: [`一份分析某電訊公司前景的研究報告`, `A research report on a telecom company's prospects`], c: 1, x: [`研究報告是投資資訊。`, `Research is investment information.`] }
          ]
        }],
        ['key', `交易服務包括經紀、交易商、交易場所、結算交收、託管和主經紀；好的執行要兼顧價格、成本、速度和市場影響。`,
                `Trading services include brokers, dealers, venues, clearing and settlement, custody and prime brokerage; good execution balances price, cost, speed and market impact.`]
      ]
    }
  ],
  quiz: [
    [`被動管理的目標是？`, `What does passive management aim for?`,
      [[`透過選股持續跑贏指數`, `Beating the index through stock picking`], [`以低成本複製指數回報`, `Matching the index return at low cost`], [`在跌市中避開所有虧損`, `Avoiding all losses in falling markets`]], 1,
      `被動管理複製指數，追求以最低成本取得市場回報。`, `Passive management replicates an index to earn the market return at the lowest cost.`],
    [`按管理資產收取的百分比費用叫做？`, `A fee charged as a percentage of assets under management is a…`,
      [[`管理費`, `management fee`], [`佣金`, `commission`], [`買賣差價`, `bid-ask spread`]], 0,
      `管理費按管理資產計算，例如每年 0.5%。`, `A management fee is charged on assets under management, such as 0.5% a year.`],
    [`信貸評級機構評估甚麼？`, `What do credit rating agencies assess?`,
      [[`股價會否上升`, `Whether share prices will rise`], [`基金經理的表現`, `Fund manager performance`], [`發行人償還債務的能力`, `An issuer's ability to repay debt`]], 2,
      `信貸評級反映發行人違約的可能性。`, `A credit rating reflects how likely an issuer is to default.`],
    [`做市商（market maker）是？`, `A market maker is…`,
      [[`持續報出買入價和賣出價的交易商`, `a dealer that keeps quoting buy and sell prices`], [`代客戶下單、只收佣金的經紀`, `a broker that places client orders for commission only`], [`監管交易所運作的政府機構`, `a government agency that oversees the exchange`]], 0,
      `做市商以主事人身份持續報價，為市場提供流動性。`, `Market makers quote continuously as principals and provide liquidity.`],
    [`中央對手方（CCP）的作用是？`, `What does a central counterparty do?`,
      [[`代客戶挑選和買賣股票`, `Picks and trades shares on clients' behalf`], [`介入買賣雙方之間，確保交收`, `Stands between buyer and seller so trades settle`], [`編製和發佈市場指數`, `Compiles and publishes market indices`]], 1,
      `CCP 成為每個買家的賣方和每個賣家的買方，減低對手方風險。`, `A CCP becomes the seller to every buyer and the buyer to every seller, reducing counterparty risk.`],
    [`「最佳執行」只看成交價格，對嗎？`, `Best execution is only about price. True?`,
      [[`對，最佳執行就是取得最好的價格`, `True — best execution means the best price`], [`不對，還要考慮成本、速度和成交機會等`, `False — cost, speed and likelihood of a fill count too`], [`不對，最佳執行只看成交速度`, `False — best execution is only about speed`]], 1,
      `最佳執行要綜合考慮多個因素，而不只是價格。`, `Best execution weighs several factors, not just price.`],
    [`兩個基金扣費前回報相同，30 年後哪一個的結餘較高？`, `Two funds earn the same before fees. After 30 years, which ends higher?`,
      [[`收費較低的`, `The cheaper one`], [`收費較高的`, `The pricier one`], [`兩者一樣`, `They end the same`]], 0,
      `費用每年從回報中扣除，並會複利累積，長期差距可以很大。`, `Fees come out of returns every year and compound, so the long-term gap can be large.`],
    [`主經紀服務的主要客戶是？`, `Prime brokerage mainly serves…`,
      [[`散戶`, `retail investors`], [`中央銀行`, `central banks`], [`對沖基金`, `hedge funds`]], 2,
      `主經紀為對沖基金提供融資、借股、託管和報告。`, `Prime brokers give hedge funds financing, securities lending, custody and reporting.`]
  ],
  terms: [
    [`投資管理`, `Investment management`, `代客戶管理投資組合的服務，又稱資產管理。`, `Managing portfolios on clients' behalf; also called asset management.`],
    [`管理資產`, `Assets under management (AUM)`, `管理人代客戶管理的資產總值。`, `The total value of assets a manager runs for clients.`],
    [`主動管理`, `Active management`, `嘗試透過選股或擇時跑贏基準的管理方式。`, `Trying to beat a benchmark by picking securities or timing the market.`],
    [`被動管理`, `Passive management`, `複製指數表現、追求低成本的管理方式。`, `Replicating an index at low cost.`],
    [`表現費`, `Performance fee`, `按超出門檻的回報收取的費用。`, `A fee based on returns above a hurdle.`],
    [`信貸評級`, `Credit rating`, `對發行人償還債務能力的評估。`, `An assessment of an issuer's ability to repay debt.`],
    [`做市商`, `Market maker`, `持續報出買入價和賣出價的交易商。`, `A dealer that continuously quotes buying and selling prices.`],
    [`中央對手方`, `Central counterparty (CCP)`, `介入買賣雙方之間、確保交易完成的結算機構。`, `A clearing house that steps between buyer and seller to guarantee completion.`],
    [`託管人`, `Custodian`, `保管客戶資產並處理相關事務的機構。`, `A firm that safeguards client assets and handles related events.`],
    [`主經紀`, `Prime brokerage`, `為對沖基金提供的一站式融資、借股和託管服務。`, `A one-stop financing, lending and custody service for hedge funds.`],
    [`最佳執行`, `Best execution`, `以最有利於客戶的整體條件執行交易的責任。`, `The duty to execute trades on the terms most favourable to the client overall.`],
    [`另類交易系統`, `Alternative trading system (ATS)`, `交易所以外、撮合證券買賣的電子平台。`, `An electronic venue outside exchanges that matches securities orders.`]
  ]
});
