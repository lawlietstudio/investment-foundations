/* Course 2 · Module 1 — Types of Security Markets and Trading Venues (original content) */
IF.addModule({
  id: 'c2m1',
  intro: [
    `證券市場是發行人籌集資金、投資者買賣證券的地方。本單元先分清一級和二級市場，再看發行人的角色和發行證券的方法，最後介紹各種交易場所和市場結構。`,
    `Securities markets are where issuers raise money and investors trade securities. This module separates primary from secondary markets, looks at issuers and how they bring securities to market, and then covers trading venues and market structures.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`一級與二級證券市場`, `Primary and secondary security markets`],
      blocks: [
        ['p', `證券市場分為兩層。一級市場（primary market）是發行人第一次把新證券賣給投資者的市場，資金由投資者直接流向發行人；二級市場（secondary market）是投資者之間買賣已發行證券的市場，發行人不會收到錢。`,
              `Securities markets have two layers. The primary market is where an issuer first sells new securities to investors, so money flows from investors to the issuer. The secondary market is where investors trade existing securities among themselves; the issuer receives nothing.`],
        ['tbl', {
          head: [[``, ``], [`一級市場`, `Primary market`], [`二級市場`, `Secondary market`]],
          rows: [
            [[`誰收到錢`, `Who gets the money`], [`發行人`, `The issuer`], [`賣出證券的投資者`, `The investor who sells`]],
            [[`價格怎樣定`, `How the price is set`], [`由發行人和承銷商定出，例如招股價`, `By the issuer and its underwriters, such as an IPO price`], [`由買賣雙方在市場上決定`, `By buyers and sellers in the market`]],
            [[`例子`, `Examples`], [`首次公開招股、新發行的政府債券`, `IPOs, newly issued government bonds`], [`在交易所買賣已上市的股票`, `Trading listed shares on an exchange`]]
          ]
        }],
        ['p', `兩者互相依存：二級市場提供流動性和價格，令投資者願意在一級市場認購新證券，因為他們知道日後可以轉手；一級市場則不斷為二級市場提供新的證券。`,
              `The two depend on each other. The secondary market provides liquidity and prices, which makes investors willing to buy new issues in the primary market because they know they can sell later; the primary market keeps feeding new securities into the secondary market.`],
        ['ex', `例子：同一隻股票的兩種交易`, `Example: two kinds of trade in one share`,
              `一間公司以每股 20 元招股，集資 2 億元——這是一級市場交易，2 億元（扣除費用後）歸公司所有。上市後股價升至 25 元，你從另一位投資者手上買入 100 股——這是二級市場交易，2,500 元付給賣方，公司一分錢也收不到。`,
              `A company sells shares at $20 each in its IPO and raises $200 million — a primary market trade; the $200 million (less fees) goes to the company. After listing the price rises to $25 and you buy 100 shares from another investor — a secondary market trade; the $2,500 goes to the seller and the company receives nothing.`],
        ['p', `二級市場對發行人仍然重要：股價反映市場對公司的看法，影響它將來再集資的成本、以股份收購其他公司的能力，以及管理層的股票報酬。`,
              `The secondary market still matters to issuers: the share price reflects what the market thinks of the company and affects the cost of raising money later, its ability to use shares to buy other companies, and management's share-based pay.`],
        ['p', `試試判斷以下每一宗交易屬於哪個市場。`, `Decide which market each of these transactions belongs to.`],
        ['w', 'sort', {
          cats: [[`一級市場`, `Primary market`], [`二級市場`, `Secondary market`]],
          items: [
            { t: [`政府拍賣新發行的 10 年期國債`, `A government auctions newly issued 10-year bonds`], c: 0, x: [`新證券由發行人賣給投資者。`, `New securities are sold by the issuer to investors.`] },
            { t: [`退休基金在交易所沽出 50,000 股銀行股`, `A pension fund sells 50,000 bank shares on an exchange`], c: 1, x: [`投資者之間買賣已發行的股份。`, `Investors are trading existing shares between themselves.`] },
            { t: [`上市公司透過供股向現有股東發行新股`, `A listed company issues new shares to existing holders through a rights offering`], c: 0, x: [`新股的款項流向公司，屬一級市場。`, `Money for the new shares goes to the company, so it is primary.`] },
            { t: [`對沖基金從交易商手上買入已發行的公司債券`, `A hedge fund buys an existing corporate bond from a dealer`], c: 1, x: [`債券早已發行，這是二級市場交易。`, `The bond was issued long ago; this is a secondary trade.`] },
            { t: [`初創企業向創業投資基金發行優先股`, `A start-up issues preferred shares to a venture capital fund`], c: 0, x: [`這是私人配售，屬一級市場。`, `This is a private placement, a primary market deal.`] },
            { t: [`散戶在網上平台買入 ETF 單位`, `A retail investor buys ETF units on an online platform`], c: 1, x: [`散戶在交易所向其他投資者買入現有單位。`, `The investor buys existing units from other investors on an exchange.`] }
          ]
        }],
        ['key', `一級市場把新證券賣給投資者，資金流向發行人；二級市場是投資者之間的買賣，提供流動性和價格。`,
                `The primary market sells new securities to investors, with money going to the issuer; the secondary market is trading among investors, which provides liquidity and prices.`]
      ]
    },
    {
      id: 'l2',
      title: [`發行人的角色`, `The role of issuers`],
      blocks: [
        ['p', `發行人（issuer）是發行證券以籌集資金的機構。不同發行人發行不同的證券：`,
              `An issuer is an organisation that sells securities to raise money. Different issuers issue different securities:`],
        ['tbl', {
          head: [[`發行人`, `Issuer`], [`常見證券`, `Typical securities`]],
          rows: [
            [[`企業`, `Companies`], [`股票、公司債券、商業票據`, `Shares, corporate bonds, commercial paper`]],
            [[`中央政府`, `National governments`], [`國債和國庫券`, `Government bonds and treasury bills`]],
            [[`地方政府`, `Regional and local governments`], [`省債、市政債券`, `Provincial and municipal bonds`]],
            [[`超國家機構`, `Supranational bodies`], [`世界銀行等國際機構發行的債券`, `Bonds issued by bodies such as the World Bank`]],
            [[`特殊目的工具`, `Special purpose vehicles`], [`把按揭、汽車貸款等打包而成的資產支持證券`, `Asset-backed securities made from pools of mortgages, car loans and the like`]]
          ]
        }],
        ['h3', `為甚麼要發行證券？`, `Why issue securities?`],
        ['ul', [
          `為擴張、興建設施或研發籌集資金。`,
          `償還或重組現有債務。`,
          `為收購其他公司融資。`,
          `讓創辦人和早期投資者把部分持股變現（例如透過 IPO）。`,
          `政府為財政赤字和基建融資。`
        ], [
          `Raising money for expansion, new facilities or research.`,
          `Repaying or refinancing existing debt.`,
          `Funding acquisitions.`,
          `Letting founders and early investors cash in part of their stake (through an IPO, for example).`,
          `Funding government deficits and infrastructure.`
        ]],
        ['h3', `股本還是債務？`, `Equity or debt?`],
        ['tbl', {
          head: [[``, ``], [`發行股票（股本）`, `Issuing shares (equity)`], [`發行債券（債務）`, `Issuing bonds (debt)`]],
          rows: [
            [[`還款責任`, `Obligation to repay`], [`沒有；股息可以不派`, `None; dividends are optional`], [`必須按期付息和到期還本`, `Interest and principal must be paid on schedule`]],
            [[`擁有權`, `Ownership`], [`新股東分享擁有權，原有股東被攤薄`, `New owners share control; existing holders are diluted`], [`不影響擁有權`, `Ownership is unchanged`]],
            [[`成本`, `Cost`], [`通常較高，因為股東承擔較大風險`, `Usually higher, because shareholders bear more risk`], [`通常較低，而且利息一般可以扣稅`, `Usually lower, and interest is generally tax-deductible`]],
            [[`對公司的風險`, `Risk to the company`], [`較低，沒有固定支出`, `Lower: no fixed payments`], [`較高：借得太多可能無力還債`, `Higher: too much debt can lead to default`]]
          ]
        }],
        ['p', `發行人上市或公開發債後，必須持續披露資料，例如年報、季報和可能影響股價的重大事項，並遵守上市規則和證券法例。這些披露是二級市場價格發現的基礎。`,
              `Once listed or publicly indebted, issuers must keep disclosing information — annual and quarterly reports and any material events that could move the price — and follow listing rules and securities law. This disclosure underpins price discovery in the secondary market.`],
        ['ca', `加拿大的發行人透過 SEDAR+ 系統提交披露文件，公眾可以免費查閱。不少中小型企業選擇在多倫多創業板（TSX Venture Exchange）上市，那裏的上市要求比 TSX 寬鬆。`,
              `Canadian issuers file their disclosure documents on SEDAR+, where the public can read them free of charge. Many smaller companies list on the TSX Venture Exchange, whose listing requirements are lighter than the TSX's.`],
        ['key', `發行人包括企業、政府和特殊目的工具；它們按需要選擇股本或債務融資，上市後須持續披露資料。`,
                `Issuers include companies, governments and special purpose vehicles; they choose equity or debt to suit their needs, and must keep disclosing information once listed.`]
      ]
    },
    {
      id: 'l3',
      title: [`一級市場的交易`, `Primary market transactions`],
      blocks: [
        ['p', `發行人可以用不同方式把新證券賣給投資者，主要分為公開發行和私人配售。按下面的按鈕看看各種方法。`,
              `Issuers can sell new securities to investors in several ways, broadly split into public offerings and private placements. Use the buttons below to look at each method.`],
        ['w', 'tabs', {
          tabs: [
            { t: [`首次公開招股`, `Initial public offering`], body: [
              [`公司首次向公眾發售股票並上市。投資銀行擔任承銷商（underwriter），協助定價、準備招股章程、向投資者推介（路演，roadshow）和分配股份。`, `A company sells shares to the public and lists for the first time. Investment banks act as underwriters: they help set the price, prepare the prospectus, market the deal to investors (the roadshow) and allocate shares.`],
              [`常見的定價方法是累計投標（bookbuilding）：承銷商收集機構投資者在不同價格的認購意向，再定出招股價。`, `A common pricing method is bookbuilding: underwriters gather institutional investors' demand at different prices and then set the offer price.`]
            ], ex: [`一間公司計劃以每股 18 至 21 元招股；路演後認購踴躍，最終以 21 元定價。`, `A company plans an IPO at $18 to $21 a share; demand at the roadshow is strong and the shares are priced at $21.`] },
            { t: [`確定包銷與盡力推銷`, `Firm commitment and best efforts`], body: [
              [`確定包銷（firm commitment）：承銷商以議定價格買下全部證券再轉售給投資者，賣不出的風險由承銷商承擔。`, `Firm commitment: the underwriters buy the whole issue at an agreed price and resell it, bearing the risk of any unsold securities.`],
              [`盡力推銷（best efforts）：承銷商只盡力推銷，賣不出的部分由發行人承擔。大型發行多數以確定包銷方式進行。`, `Best efforts: the underwriters only try their best to sell, and the issuer bears whatever goes unsold. Large offerings are usually firm commitments.`]
            ] },
            { t: [`增發與供股`, `Follow-ons and rights offerings`], body: [
              [`已上市公司再發新股，稱為增發（follow-on 或 seasoned offering）。`, `When a listed company sells more shares, it is a follow-on (or seasoned) offering.`],
              [`供股（rights offering）讓現有股東按持股比例優先認購新股，通常有折讓，令願意參與的股東不會被攤薄。`, `A rights offering lets existing shareholders buy new shares in proportion to their holdings, usually at a discount, so those who take part are not diluted.`]
            ] },
            { t: [`私人配售`, `Private placement`], body: [
              [`只向少數合資格投資者（例如機構）出售證券，毋須公開招股章程，成本較低、速度較快。`, `Securities are sold to a small number of qualified investors, such as institutions, without a public prospectus — cheaper and faster.`],
              [`代價是證券的流動性較差，所以買家通常要求較高的回報。`, `The trade-off is that the securities are less liquid, so buyers usually demand a higher return.`]
            ] },
            { t: [`儲架發行`, `Shelf registration`], body: [
              [`發行人預先登記一個發行額度，之後可以在一段時間內按需要分批發行，把握有利的市場時機。`, `The issuer registers an amount in advance and can then sell it in instalments over a period, choosing favourable market moments.`]
            ] },
            { t: [`政府債券拍賣`, `Government bond auctions`], body: [
              [`政府債券通常以拍賣方式發行：交易商和投資者提交競投價格和數量，政府按價格由高至低分配。`, `Government bonds are usually sold by auction: dealers and investors submit bids with prices and amounts, and the government allocates from the highest price down.`]
            ], ex: [`加拿大政府的債券由加拿大央行代表政府定期拍賣。`, `Government of Canada bonds are auctioned regularly by the Bank of Canada on the government's behalf.`] }
          ]
        }],
        ['p', `承銷商的報酬來自承銷價差（underwriting spread），即投資者支付的發行價與發行人實收金額之間的差距。中小型 IPO 的承銷費可以佔集資額的數個百分點。`,
              `Underwriters are paid through the underwriting spread: the gap between what investors pay and what the issuer receives. On smaller IPOs this can be several percent of the money raised.`],
        ['ex', `計算：發行人實收多少？`, `Worked example: what does the issuer receive?`,
              `公司以每股 21 元發行 1,000 萬股，承銷價差 5%：投資者共付 2.1 億元，承銷商收 1,050 萬元，公司實收 1.995 億元。`,
              `A company sells 10 million shares at $21 with a 5% underwriting spread: investors pay $210 million, the underwriters keep $10.5 million and the company receives $199.5 million.`],
        ['warn', `IPO 首日股價大升，對發行人未必是好事：上升的部分代表發行人「留在枱面上的錢」，即本來可以用較高價格集資。研究亦發現，IPO 的長期表現往往遜於大市。`,
                 `A big first-day pop is not necessarily good for the issuer: the rise represents "money left on the table" that could have been raised at a higher price. Research has also found that IPOs often underperform the market over the long run.`],
        ['key', `新證券可以透過 IPO、增發、供股、私人配售、儲架發行或拍賣出售；承銷商協助定價和銷售，並收取承銷價差。`,
                `New securities are sold through IPOs, follow-ons, rights offerings, private placements, shelf registrations or auctions; underwriters help price and sell them in return for the underwriting spread.`]
      ]
    },
    {
      id: 'l4',
      title: [`交易場所`, `Trading venues`],
      blocks: [
        ['p', `二級市場的交易可以在不同的場所進行。點選下圖的場所，看看它們的特點。`, `Secondary trading happens in several kinds of venue. Select a venue below to see how it works.`],
        ['w', 'map', {
          views: [{
            label: [`交易場所`, `Trading venues`],
            cols: [
              { title: [`交易所`, `Exchanges`], items: [
                { id: 'se', label: [`股票交易所`, `Stock exchanges`], d: [`提供上市和交易服務，例如 TSX、紐約證券交易所和納斯達克；設有上市規則，並公開報價和成交資料。`, `Provide listing and trading, such as the TSX, the New York Stock Exchange and Nasdaq; they set listing rules and publish quotes and trades.`] },
                { id: 'de', label: [`衍生工具交易所`, `Derivatives exchanges`], d: [`買賣標準化的期貨和期權，例如蒙特利爾交易所（Montréal Exchange）和芝加哥商品交易所（CME）。`, `Trade standardised futures and options, such as the Montréal Exchange and the Chicago Mercantile Exchange (CME).`] }
              ] },
              { title: [`另類交易系統`, `Alternative trading systems`], items: [
                { id: 'ats', label: [`ATS／MTF`, `ATS / MTF`], d: [`撮合買賣的電子平台，但不提供上市服務；北美稱為另類交易系統（ATS），歐洲稱為多邊交易設施（MTF）。它們以較低收費或特別訂單類型與交易所競爭。`, `Electronic platforms that match orders but don't list companies — alternative trading systems (ATSs) in North America, multilateral trading facilities (MTFs) in Europe. They compete with exchanges on fees and order types.`] },
                { id: 'dark', label: [`暗池`, `Dark pools`], d: [`交易前不顯示報價的平台，讓機構可以買賣大額股份而不驚動市場；成交後才公佈。`, `Platforms that show no quotes before trading, so institutions can trade large blocks without alerting the market; trades are reported afterwards.`] }
              ] },
              { title: [`場外市場`, `Over the counter`], items: [
                { id: 'dn', label: [`交易商網絡`, `Dealer networks`], d: [`大部分債券和外匯由交易商直接報價成交，沒有中央訂單簿。`, `Most bonds and currencies trade directly with dealers who quote prices; there is no central order book.`] },
                { id: 'rfq', label: [`詢價平台`, `RFQ platforms`], d: [`投資者在電子平台上同時向多間交易商詢價（request for quote），再選最佳報價成交，例如 Tradeweb 和 MarketAxess。`, `Investors ask several dealers for prices at once on an electronic platform (request for quote) and trade on the best one — Tradeweb and MarketAxess, for example.`] },
                { id: 'idb', label: [`跨交易商經紀`, `Inter-dealer brokers`], d: [`為交易商之間的大額交易配對，讓交易商可以匿名調整持倉。`, `Match large trades between dealers so dealers can adjust positions anonymously.`] }
              ] }
            ]
          }]
        }],
        ['p', `不同資產有不同的主要交易場所：股票主要在交易所和另類交易系統；大部分債券、外匯和不少衍生工具在場外市場由交易商報價（over the counter, OTC）；標準化的期貨和期權則在衍生工具交易所。`,
              `Different assets have different main venues: shares trade mostly on exchanges and alternative trading systems; most bonds, currencies and many derivatives trade over the counter (OTC) with dealers; standardised futures and options trade on derivatives exchanges.`],
        ['p', `同一隻股票可以在多個場所買賣，這稱為市場分散化（fragmentation）。競爭令收費下降，但流動性也分散了。經紀會用智能訂單路由（smart order routing）比較各場所的價格，把訂單送到最好的地方。`,
              `The same share can trade on several venues, which is called fragmentation. Competition lowers fees but also spreads liquidity thin. Brokers use smart order routing to compare prices across venues and send each order to the best one.`],
        ['ca', `加拿大的股票除了在 TSX 買賣，也可以在其他交易所和另類交易系統買賣。加拿大的「訂單保護規則」（order protection rule）要求市場不可以在較差的價格成交，而忽略其他場所顯示的較佳報價。`,
              `Canadian shares trade on other exchanges and alternative trading systems as well as the TSX. Canada's order protection rule means a trade must not go through at a worse price while a better displayed quote exists on another venue.`],
        ['dev', `智能訂單路由和整合多個場所的市場數據，是交易系統的核心功能：系統要同時處理不同場所的報價、延遲、收費和訂單類型。`,
                `Smart order routing and consolidating market data across venues are core functions of trading systems, which must handle each venue's quotes, latency, fees and order types at the same time.`],
        ['key', `交易場所包括交易所、另類交易系統（包括暗池）和場外市場；同一資產可以在多個場所交易，所以訂單路由很重要。`,
                `Venues include exchanges, alternative trading systems (dark pools among them) and OTC markets; the same asset can trade in several places, so order routing matters.`]
      ]
    },
    {
      id: 'l5',
      title: [`市場結構`, `Market structures`],
      blocks: [
        ['p', `市場結構描述買賣如何被撮合。主要有三種：報價驅動、訂單驅動和經紀市場。`,
              `Market structure describes how buyers and sellers are matched. There are three main types: quote-driven, order-driven and brokered markets.`],
        ['tbl', {
          head: [[`結構`, `Structure`], [`怎樣運作`, `How it works`], [`常見於`, `Where you see it`]],
          rows: [
            [[`報價驅動（交易商市場）`, `Quote-driven (dealer market)`], [`交易商持續報出買入價（bid）和賣出價（ask），投資者與交易商成交。`, `Dealers continuously quote a bid and an ask, and investors trade with the dealers.`], [`大部分債券和外匯市場`, `Most bond and currency markets`]],
            [[`訂單驅動`, `Order-driven`], [`投資者的訂單在中央訂單簿上按規則撮合，價格由訂單決定。`, `Investors' orders are matched on a central order book by set rules, so orders set the price.`], [`大部分股票交易所`, `Most stock exchanges`]],
            [[`經紀市場`, `Brokered`], [`經紀為不常交易的資產尋找買家或賣家。`, `Brokers search for a buyer or seller for assets that rarely trade.`], [`大額股份、房地產、私人公司股權`, `Large blocks, real estate, stakes in private companies`]]
          ]
        }],
        ['h3', `撮合規則`, `Matching rules`],
        ['p', `訂單驅動市場通常先按價格優先（price priority），即出價最高的買盤和叫價最低的賣盤先成交；價格相同時再按時間優先（time priority），即較早提交的訂單先成交。部分市場還會讓顯示出來的訂單優先於隱藏訂單。`,
              `Order-driven markets usually apply price priority first — the highest bid and the lowest offer trade first — and then time priority: at the same price, the earlier order trades first. Some markets also put displayed orders ahead of hidden ones.`],
        ['ex', `例子：價格相同，誰先成交？`, `Example: same price, who goes first?`,
              `訂單簿上有兩張以 50.00 元買入的訂單：甲在 10:00 下單，乙在 10:05 下單。有人以 50.00 元賣出時，甲先成交，因為兩張訂單價格相同，而甲較早下單。`,
              `Two buy orders sit at $50.00: A placed at 10:00, B at 10:05. When someone sells at $50.00, A trades first, because the prices are equal and A was earlier.`],
        ['h3', `連續交易與集合競價`, `Continuous trading and call auctions`],
        ['p', `大部分時間，訂單一到就即時撮合，稱為連續交易。開市前和收市時，交易所通常改用集合競價（call auction）：先收集一段時間內的訂單，再以能成交最多股數的單一價格一次過撮合，用來定出開市價和收市價。不少指數基金在收市競價交易，所以收市時的成交量往往很大。`,
              `Most of the day, orders are matched as they arrive: continuous trading. Before the open and at the close, exchanges often use a call auction instead, collecting orders over a period and matching them all at the single price that trades the most shares; this sets the opening and closing prices. Many index funds trade in the closing auction, so volume at the close is often heavy.`],
        ['p', `好的市場有幾個特點：流動性高（買賣差價窄、深度足、成交快）、透明（交易前後的資訊公開），以及交易成本低。`,
              `A good market is liquid (tight spreads, plenty of depth, fast execution), transparent (information before and after trades is public) and cheap to trade in.`],
        ['w', 'sort', {
          cats: [[`報價驅動`, `Quote-driven`], [`訂單驅動`, `Order-driven`], [`經紀市場`, `Brokered`]],
          items: [
            { t: [`投資者向幾間銀行詢價後，買入一筆美元兌加元`, `An investor gets quotes from several banks and buys US dollars against Canadian dollars`], c: 0, x: [`外匯市場由交易商報價。`, `The currency market runs on dealer quotes.`] },
            { t: [`股票在交易所的中央訂單簿上按價格和時間優先撮合`, `Shares are matched on an exchange's central book by price and time priority`], c: 1, x: [`中央訂單簿是訂單驅動市場的特徵。`, `A central order book is the mark of an order-driven market.`] },
            { t: [`經紀為一間私人公司的大股東尋找買家`, `A broker looks for a buyer for a large stake in a private company`], c: 2, x: [`不常交易的資產需要經紀撮合。`, `Rarely traded assets need a broker to find the other side.`] },
            { t: [`開市前收集訂單，以單一價格撮合的集合競價`, `A pre-open call auction that matches all orders at one price`], c: 1, x: [`集合競價也是訂單驅動的一種。`, `A call auction is a form of order-driven trading.`] },
            { t: [`基金經理透過交易商平台買入一筆公司債券`, `A portfolio manager buys a corporate bond through a dealer platform`], c: 0, x: [`債券主要由交易商報價成交。`, `Bonds trade mainly on dealer quotes.`] },
            { t: [`經紀替業主出售一幢商業大廈`, `A broker sells an office building for its owner`], c: 2, x: [`房地產交易通常由經紀撮合。`, `Real estate deals are usually brokered.`] }
          ]
        }],
        ['key', `市場結構分為報價驅動、訂單驅動和經紀市場；訂單驅動市場按價格優先和時間優先撮合，開市和收市常用集合競價。`,
                `Markets are quote-driven, order-driven or brokered; order-driven markets match by price and then time priority, and often use call auctions at the open and close.`]
      ]
    }
  ],
  quiz: [
    [`以下哪一項是一級市場交易？`, `Which of these is a primary market transaction?`,
      [[`一間公司首次公開招股`, `A company's initial public offering`], [`退休基金在交易所沽出股票`, `A pension fund selling shares on an exchange`], [`投資者之間買賣已上市的債券`, `Investors trading a listed bond between themselves`]], 0,
      `IPO 把新證券賣給投資者，款項流向發行公司。`, `An IPO sells new securities to investors, with the money going to the company.`],
    [`在二級市場買賣股票時，發行公司會……`, `When shares trade in the secondary market, the issuing company…`,
      [[`收到全部款項`, `receives all the money`], [`不會收到款項`, `receives nothing`], [`收到一半款項`, `receives half the money`]], 1,
      `二級市場是投資者之間的交易，款項付給賣方。`, `Secondary trades are between investors, and the money goes to the seller.`],
    [`在確定包銷（firm commitment）中，賣不出的證券由誰承擔？`, `In a firm commitment offering, who bears unsold securities?`,
      [[`發行人`, `The issuer`], [`投資者`, `Investors`], [`承銷商`, `The underwriters`]], 2,
      `承銷商以議定價格買下整批證券，賣不出的風險由它們承擔。`, `The underwriters buy the whole issue at an agreed price, so they carry the risk of unsold securities.`],
    [`供股的主要作用之一是？`, `One main purpose of a rights offering is to…`,
      [[`讓現有股東按比例認購，避免攤薄`, `let existing holders buy in proportion and avoid dilution`], [`讓公司私有化並從交易所退市`, `take the company private and delist it`], [`以公司現金回購已發行的股份`, `buy back issued shares with the company's cash`]], 0,
      `供股讓股東按持股比例認購新股，參與的股東不會被攤薄。`, `Holders can buy new shares in proportion, so those who take part are not diluted.`],
    [`公司以每股 10 元發行 2,000 萬股，承銷價差 4%，公司實收多少？`, `A company sells 20 million shares at $10 with a 4% underwriting spread. What does it receive?`,
      [[`2 億元`, `$200 million`], [`1.92 億元`, `$192 million`], [`8,000 萬元`, `$80 million`]], 1,
      `10 × 2,000 萬 = 2 億元；4% 即 800 萬元歸承銷商，公司實收 1.92 億元。`, `10 × 20 million = $200 million; 4%, or $8 million, goes to the underwriters, leaving $192 million.`],
    [`大部分債券和外匯市場屬於哪種市場結構？`, `Most bond and currency markets are…`,
      [[`訂單驅動`, `order-driven`], [`經紀市場`, `brokered`], [`報價驅動`, `quote-driven`]], 2,
      `債券和外匯主要由交易商報價成交。`, `Bonds and currencies trade mainly on dealer quotes.`],
    [`兩張同價的買盤，哪一張先成交？`, `Two buy orders have the same price. Which trades first?`,
      [[`較早提交的`, `The one placed earlier`], [`數量較大的`, `The larger one`], [`隨機決定`, `It is random`]], 0,
      `價格相同時按時間優先，較早的訂單先成交。`, `At equal prices, time priority applies: the earlier order goes first.`],
    [`暗池的主要特點是？`, `The main feature of a dark pool is that it…`,
      [[`只買賣政府債券`, `trades only government bonds`], [`交易前不顯示報價`, `shows no quotes before trading`], [`由中央銀行管理`, `is run by the central bank`]], 1,
      `暗池讓機構可以買賣大額股份而不驚動市場，成交後才公佈。`, `Dark pools let institutions trade large blocks quietly, reporting trades afterwards.`]
  ],
  terms: [
    [`一級市場`, `Primary market`, `發行人把新證券賣給投資者的市場。`, `The market where issuers sell new securities to investors.`],
    [`二級市場`, `Secondary market`, `投資者之間買賣已發行證券的市場。`, `The market where investors trade existing securities among themselves.`],
    [`發行人`, `Issuer`, `發行證券以籌集資金的機構。`, `An organisation that sells securities to raise money.`],
    [`首次公開招股`, `Initial public offering (IPO)`, `公司首次向公眾發售股票並上市。`, `A company's first sale of shares to the public, with a listing.`],
    [`承銷商`, `Underwriter`, `協助發行人定價和銷售證券的投資銀行。`, `An investment bank that helps an issuer price and sell securities.`],
    [`累計投標`, `Bookbuilding`, `收集投資者在不同價格的認購意向來定價的方法。`, `Pricing an issue by gathering investors' demand at different prices.`],
    [`確定包銷`, `Firm commitment`, `承銷商買下全部證券並承擔銷售風險的安排。`, `An arrangement where underwriters buy the whole issue and bear the selling risk.`],
    [`盡力推銷`, `Best efforts`, `承銷商只盡力推銷、不承擔賣不出風險的安排。`, `An arrangement where underwriters try to sell but don't bear unsold securities.`],
    [`供股`, `Rights offering`, `讓現有股東按持股比例優先認購新股。`, `An offer letting existing holders buy new shares in proportion to their holdings.`],
    [`私人配售`, `Private placement`, `只向少數合資格投資者出售證券。`, `A sale of securities to a small number of qualified investors.`],
    [`儲架發行`, `Shelf registration`, `預先登記發行額度，之後分批發行。`, `Registering an amount in advance and issuing it in instalments.`],
    [`承銷價差`, `Underwriting spread`, `投資者支付的發行價與發行人實收金額之差。`, `The gap between what investors pay and what the issuer receives.`],
    [`報價驅動市場`, `Quote-driven market`, `由交易商報出買賣價、投資者與交易商成交的市場。`, `A market where dealers quote prices and investors trade with them.`],
    [`訂單驅動市場`, `Order-driven market`, `訂單在中央訂單簿上按規則撮合的市場。`, `A market where orders are matched on a central book by rules.`],
    [`集合競價`, `Call auction`, `收集一段時間內的訂單，以單一價格撮合。`, `Collecting orders over a period and matching them at one price.`],
    [`暗池`, `Dark pool`, `交易前不顯示報價的交易平台。`, `A trading venue that shows no quotes before trades.`]
  ]
});
