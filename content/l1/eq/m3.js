/* CFA Level I · Equities · LM3 — Equity Issuance and Trading (original content) */
IF.addModule({
  id: 'eq3',
  intro: [
    `股票在一級市場發行，在二級市場買賣。本單元說明公司在一級市場發行股票的方法，比較交易所、交易所以外和場外市場的交易，介紹量度股票流動性的指標，包括自由流通量和平均每日成交量，最後介紹不同類型的股票指數。`,
    `Shares are issued in the primary market and traded in the secondary market. This module explains how companies issue shares, compares exchange, off-exchange and over-the-counter trading, introduces liquidity measures including free float and average daily volume, and closes with the main types of equity index.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`一級市場：發行股票`, `Primary markets: issuing shares`],
      blocks: [
        ['p', `首次公開招股（IPO）通常由一間或多間投資銀行負責。銀行協助公司準備招股章程、向機構投資者推介（路演，roadshow），並透過累計投標（bookbuilding）收集投資者在不同價格下的認購意向，從而定價。承銷方式有兩種：包銷（firm commitment），銀行按議定價格買下全部新股再轉售，承擔賣不出的風險；盡力推銷（best efforts），銀行只代為推銷，不保證賣出。`,
              `An initial public offering (IPO) is usually run by one or more investment banks. They help prepare the prospectus, market the deal to institutions on a roadshow, and use bookbuilding to gather demand at different prices to set the price. Underwriting can be a firm commitment, where the bank buys all the shares at the agreed price and resells them, bearing the risk of unsold stock, or best efforts, where it only markets the shares without guaranteeing a sale.`],
        ['ul', [`<b>超額配股權</b>（over-allotment 或 greenshoe option）：容許承銷商在需求強勁時多發行一定比例的股份，有助穩定上市初期的股價。`,
                `<b>禁售期</b>（lock-up）：上市前的股東在上市後一段時間內不可以出售股份。`,
                `<b>新股折讓</b>（underpricing）：平均而言，IPO 的首日回報為正數，即招股價低於首日收市價，部分原因是補償投資者面對的資訊不對稱。`],
               [`<b>Over-allotment (greenshoe) option</b>: lets underwriters sell extra shares if demand is strong, helping steady the early share price.`,
                `<b>Lock-up</b>: pre-IPO holders may not sell for a period after the listing.`,
                `<b>Underpricing</b>: on average IPOs rise on the first day, with the offer price below the first close, partly to compensate investors for information asymmetry.`]],
        ['tbl', {
          head: [[`其他發行方式`, `Other ways to issue`], [`做法`, `How it works`]],
          rows: [
            [[`增發`, `Seasoned (follow-on) offering`], [`已上市公司再向公眾發行新股`, `A listed company sells more new shares to the public`]],
            [[`供股`, `Rights offering`], [`按持股比例讓現有股東以折讓價認購新股`, `Existing holders buy new shares pro rata at a discount`]],
            [[`私人配售`, `Private placement`], [`直接賣給少數合資格投資者，成本低、速度快，但通常要給予折讓`, `Sold directly to a few qualified investors: cheap and fast, but usually at a discount`]],
            [[`擱置註冊`, `Shelf registration`], [`預先登記發行計劃，日後按需要分批發行`, `Registering an issue in advance and selling in tranches as needed`]],
            [[`直接上市或 SPAC`, `Direct listing or SPAC`], [`不經傳統招股上市（見「公司金融」科目）`, `Listing without a traditional IPO (see the Corporate Finance topic)`]]
          ]
        }],
        ['key', `IPO 由投資銀行以累計投標定價，可以包銷或盡力推銷；超額配股權穩定股價，禁售期限制舊股東出售，IPO 平均有首日回報。已上市公司可以增發、供股、私人配售或擱置註冊。`,
                `IPOs are priced by bookbuilding and underwritten on a firm commitment or best efforts basis; greenshoes steady the price, lock-ups restrict insiders, and IPOs rise on day one on average. Listed companies can use follow-ons, rights offerings, private placements or shelf registration.`]
      ]
    },
    {
      id: 'l2',
      title: [`二級市場：交易所、交易所以外和場外交易`, `Secondary markets: exchange, off-exchange and OTC`],
      blocks: [
        ['p', `二級市場讓投資者互相買賣已發行的股票。它提供流動性和價格發現，也令一級市場的發行更容易：投資者知道日後可以賣出，才願意在招股時買入。`,
              `The secondary market lets investors trade issued shares with each other. It provides liquidity and price discovery, and it makes primary issuance easier: investors buy at an IPO because they know they can sell later.`],
        ['tbl', {
          head: [[`交易場所`, `Venue`], [`特點`, `Features`]],
          rows: [
            [[`交易所`, `Exchanges`], [`大部分是指令驅動的市場：買賣盤進入公開的限價指令簿，按價格優先、時間優先配對；開市和收市常以集合競價決定價格。交易所訂立上市規則和監察交易`, `Mostly order-driven: orders enter a visible limit order book and match by price then time priority; the open and close often use call auctions. Exchanges set listing rules and monitor trading`]],
            [[`交易所以外`, `Off-exchange`], [`另類交易系統和暗池（dark pools）：買賣盤不公開，適合大額交易以減少市場衝擊；經紀亦可以在內部配對客戶的買賣盤`, `Alternative trading systems and dark pools: orders are hidden, suiting large trades that want less market impact; brokers may also match client orders internally`]],
            [[`場外市場`, `Over-the-counter (OTC)`], [`由交易商報價並以自己的帳戶買賣（報價驅動），常見於未在交易所上市的股票；透明度和流動性較低`, `Dealers quote prices and trade for their own accounts (quote-driven), common for unlisted shares; less transparent and liquid`]]
          ]
        }],
        ['h3', `買賣指令`, `Orders`],
        ['ul', [`<b>市價指令</b>（market order）：以當時最好的價格立即成交，確保成交但不確保價格。`,
                `<b>限價指令</b>（limit order）：只以指定價格或更好的價格成交，確保價格但不確保成交。`,
                `<b>止蝕指令</b>（stop order）：價格觸及指定水平時才變為市價或限價指令，常用來限制損失。`],
               [`<b>Market order</b>: executes at once at the best available price, sure to trade but not of the price.`,
                `<b>Limit order</b>: executes only at the set price or better, sure of the price but not of trading.`,
                `<b>Stop order</b>: becomes a market or limit order when the price hits a set level, often used to limit losses.`]],
        ['ca', `加拿大的股票主要在多倫多證券交易所和多倫多創業交易所（TSX Venture，主要是初創和資源公司）上市，但交易分散在多個交易所和另類交易系統，例如 Cboe Canada 和 Nasdaq CXC。同一隻股票可以在多個場所買賣，經紀要為客戶爭取最佳執行。`,
               `Canadian shares list mainly on the Toronto Stock Exchange and TSX Venture (mostly early-stage and resource companies), but trading is spread over several exchanges and alternative trading systems, such as Cboe Canada and Nasdaq CXC. The same stock trades on many venues, and brokers must seek best execution for clients.`],
        ['key', `交易所多為指令驅動，以限價指令簿按價格和時間優先配對；暗池等交易所以外的場所隱藏買賣盤，適合大額交易；場外市場由交易商報價。市價指令確保成交，限價指令確保價格。`,
                `Exchanges are mostly order-driven, matching a limit order book by price and time; off-exchange venues such as dark pools hide orders for large trades; OTC markets run on dealer quotes. Market orders guarantee execution, limit orders the price.`]
      ]
    },
    {
      id: 'l3',
      title: [`流動性指標`, `Liquidity measures`],
      blocks: [
        ['ul', [`<b>買賣差價</b>（bid–ask spread）：最低賣出價減最高買入價，常以中間價的百分比表示；差價越窄，交易成本越低。`,
                `<b>市場深度</b>（market depth）：在最好價格附近可以成交的數量；深度越大，大額交易對價格的影響越小。`,
                `<b>成交量和平均每日成交量</b>（average daily volume，ADV）：一段期間內每日成交股數的平均數。`,
                `<b>自由流通量</b>（free float）：可以在市場自由買賣的股份，即已發行股數減去內部人士、策略股東、政府持有或禁售中的股份。`,
                `<b>周轉率</b>：成交量相對自由流通量或已發行股數的比例。`],
               [`<b>Bid–ask spread</b>: lowest ask minus highest bid, often as a percentage of the mid price; the narrower, the cheaper to trade.`,
                `<b>Market depth</b>: how much can trade near the best prices; the deeper the market, the less a big trade moves the price.`,
                `<b>Volume and average daily volume (ADV)</b>: the average number of shares traded per day over a period.`,
                `<b>Free float</b>: shares that can trade freely, that is shares outstanding less those held by insiders, strategic holders, governments or under lock-up.`,
                `<b>Turnover</b>: volume relative to the free float or shares outstanding.`]],
        ['ex', `例子：自由流通量和平均每日成交量`, `Example: free float and average daily volume`,
              `一間公司有 5 億股，創辦人家族持有 30%，政府持有 10%。自由流通量 = 5 億 × (1 − 30% − 10%) = 3 億股。過去五個交易日的成交量是 180 萬、240 萬、120 萬、300 萬和 160 萬股，平均每日成交量 = 1,000 萬 ÷ 5 = 200 萬股。一個基金想買入 400 萬股，而每日最多只佔成交量的 20%，就需要約 400 萬 ÷ (200 萬 × 20%) = 10 個交易日。`,
              `A company has 500 million shares; the founding family holds 30% and the government 10%. Free float = 500m × (1 − 30% − 10%) = 300 million shares. Volumes over the last five trading days were 1.8m, 2.4m, 1.2m, 3.0m and 1.6m, so ADV = 10m ÷ 5 = 2 million shares. A fund wanting 4 million shares while taking at most 20% of daily volume needs about 4m ÷ (2m × 20%) = 10 trading days.`],
        ['w', 'floatadv', { so: 500, ins: 30, lock: 10, vols: [1.8, 2.4, 1.2, 3.0, 1.6], pos: 4, part: 20 }],
        ['p', `流動性差的股票交易成本較高，大額買賣需要較長時間，投資者通常要求較高的回報。指數提供者亦常以自由流通市值為權重，並設流動性門檻。`,
              `Illiquid shares cost more to trade and take longer to buy or sell in size, so investors usually want higher returns. Index providers also often weight by float-adjusted market cap and set liquidity thresholds.`],
        ['key', `流動性指標包括買賣差價、市場深度、成交量、平均每日成交量、自由流通量和周轉率。自由流通量 = 已發行股數 − 不能自由買賣的股份；平均每日成交量決定大額交易需要多久。`,
                `Liquidity measures include the spread, depth, volume, ADV, free float and turnover. Free float = shares outstanding − shares that cannot trade freely; ADV decides how long a large trade takes.`]
      ]
    },
    {
      id: 'l4',
      title: [`股票指數`, `Equity indexes`],
      blocks: [
        ['tbl', {
          head: [[`權重方法`, `Weighting`], [`做法`, `How it works`], [`特點`, `Features`]],
          rows: [
            [[`價格加權`, `Price-weighted`], [`按股價高低加權`, `Weights by share price`], [`股價高的股票影響較大；股票分拆會改變權重`, `High-priced stocks dominate; splits change weights`]],
            [[`市值加權`, `Market-cap weighted`], [`按股價 × 股數加權`, `Weights by price × shares`], [`反映整體市場的價值；大公司影響最大`, `Mirrors the market's value; big firms dominate`]],
            [[`自由流通市值加權`, `Float-adjusted cap-weighted`], [`只計算自由流通的股份`, `Counts only free-float shares`], [`最常用，更能反映投資者實際可以買到的股份`, `Most common; reflects shares investors can actually buy`]],
            [[`等權重`, `Equal-weighted`], [`每隻股票權重相同`, `Same weight for every stock`], [`偏向小公司；要定期再平衡`, `Tilts to small firms; needs regular rebalancing`]],
            [[`基本面加權`, `Fundamental-weighted`], [`按盈利、股息或收入等加權`, `Weights by earnings, dividends or sales`], [`偏向價值型股票`, `Tilts towards value stocks`]]
          ]
        }],
        ['p', `指數可以按範圍分為整體市場、行業、風格（價值或增長）、市值規模、地區和主題（例如 ESG）指數。價格指數（price return index）只反映股價變動；總回報指數（total return index）假設股息再投資，長期而言兩者的差距很大。指數要定期重新平衡（rebalancing，調整權重）和重組（reconstitution，加入或剔除成份股）。`,
              `Indexes can cover the whole market, a sector, a style (value or growth), a size band, a region or a theme such as ESG. A price return index reflects only price changes; a total return index assumes dividends are reinvested, and over the long run the gap is large. Indexes are periodically rebalanced (weights adjusted) and reconstituted (constituents added or dropped).`],
        ['w', 'index', { stocks: [{ n: [`大型銀行`, `Big bank`], s: 900, p0: 80, p1: 84 }, { n: [`能源公司`, `Energy company`], s: 1200, p0: 45, p1: 40.5 }, { n: [`科技新貴`, `Tech newcomer`], s: 150, p0: 120, p1: 138 }] }],
        ['ca', `S&amp;P/TSX 綜合指數是加拿大最常用的股票基準，以自由流通市值加權，金融和能源股的比重很高，與以科技股為主的美國指數很不同。用加拿大指數作基準時，要留意這種行業集中的特點。`,
               `The S&amp;P/TSX Composite is Canada's main equity benchmark, weighted by float-adjusted market cap and heavy in financials and energy, quite unlike tech-heavy US indexes. Keep that sector concentration in mind when using a Canadian index as a benchmark.`],
        ['key', `指數可以按價格、市值、自由流通市值、等權重或基本面加權；按範圍分為整體市場、行業、風格、規模、地區和主題指數。總回報指數包括股息再投資，價格指數則不包括。`,
                `Indexes can be price-, cap-, float-, equal- or fundamentally weighted and cover the market, sectors, styles, sizes, regions or themes. Total return indexes include reinvested dividends; price indexes do not.`]
      ]
    }
  ],
  quiz: [
    [`承銷商按議定價格買下全部新股再轉售，承擔賣不出的風險，稱為甚麼？`, `An underwriter buying all the new shares at an agreed price and bearing the risk of unsold stock is…`,
      [[`包銷`, `a firm commitment`], [`盡力推銷`, `best efforts`], [`擱置註冊`, `shelf registration`]], 0,
      `盡力推銷不保證賣出。`, `Best efforts guarantees nothing.`],
    [`容許承銷商在需求強勁時多發行股份的安排稱為甚麼？`, `What lets underwriters sell extra shares when demand is strong?`,
      [[`禁售期`, `A lock-up`], [`超額配股權`, `A greenshoe option`], [`供股權`, `A rights issue`]], 1,
      `超額配股權有助穩定上市初期的股價。`, `It helps steady the early share price.`],
    [`以下哪一項最能描述指令驅動的交易所？`, `Which best describes an order-driven exchange?`,
      [[`交易商報價，並以自己的帳戶買賣`, `Dealers quote and trade for their own book`], [`買賣盤不公開，較適合大額交易`, `Orders are hidden, suiting big trades`], [`買賣盤按價格和時間優先配對`, `Orders match by price, then time`]], 2,
      `報價驅動是場外市場；不公開的是暗池。`, `Dealer quotes are OTC; hidden orders are dark pools.`],
    [`限價指令確保甚麼？`, `What does a limit order guarantee?`,
      [[`成交價格不差於指定價格`, `A price no worse than the limit`], [`一定可以成交`, `That it will certainly execute`], [`以開市價成交`, `Execution at the opening price`]], 0,
      `市價指令則確保成交但不確保價格。`, `A market order guarantees execution, not price.`],
    [`一間公司有 2 億股，內部人士持有 25%，禁售中的股份佔 5%。自由流通量是多少？`, `A company has 200m shares; insiders hold 25% and 5% are locked up. What is the free float?`,
      [[`1.5 億股`, `150 million shares`], [`1.4 億股`, `140 million shares`], [`1.9 億股`, `190 million shares`]], 1,
      `2 億 × (1 − 25% − 5%) = 1.4 億股。`, `200m × (1 − 25% − 5%) = 140 million.`],
    [`平均每日成交量 50 萬股，基金每日最多佔成交量 10%。買入 30 萬股約需多少個交易日？`, `ADV is 500,000 shares and a fund takes at most 10% a day. About how many days to buy 300,000 shares?`,
      [[`0.6 日`, `0.6 days`], [`3 日`, `3 days`], [`6 日`, `6 days`]], 2,
      `300,000 ÷ (500,000 × 10%) = 6 日。`, `300,000 ÷ (500,000 × 10%) = 6 days.`],
    [`哪一種指數權重方法最常用，只計算可以自由買賣的股份？`, `Which weighting is most common and counts only freely tradable shares?`,
      [[`按股價高低加權`, `Weighted by share price`], [`自由流通市值加權`, `Float-adjusted cap-weighted`], [`每隻股票權重相同`, `Equal weight for every stock`]], 1,
      `它更能反映投資者實際可以買到的股份。`, `It reflects what investors can actually buy.`],
    [`總回報指數與價格指數的分別是甚麼？`, `How does a total return index differ from a price index?`,
      [[`總回報指數假設股息再投資`, `It assumes dividends are reinvested`], [`總回報指數只包括大公司`, `It includes only large companies`], [`總回報指數不需要再平衡`, `It never needs rebalancing`]], 0,
      `長期而言兩者的差距很大。`, `Over the long run the gap is large.`]
  ],
  terms: [
    [`首次公開招股`, `Initial public offering (IPO)`, `公司首次向公眾發售股票並上市。`, `A company's first sale of shares to the public.`],
    [`累計投標`, `Bookbuilding`, `收集投資者在不同價格的認購意向來定價。`, `Gathering investor demand at different prices to set the price.`],
    [`包銷`, `Firm commitment underwriting`, `承銷商買下全部新股並承擔賣不出的風險。`, `The underwriter buys the whole issue and bears the risk.`],
    [`盡力推銷`, `Best-efforts offering`, `承銷商只代為推銷、不保證賣出。`, `The underwriter markets the shares without a guarantee.`],
    [`超額配股權`, `Over-allotment (greenshoe) option`, `容許多發行股份以穩定股價的安排。`, `An option to sell extra shares to steady the price.`],
    [`禁售期`, `Lock-up period`, `上市前股東不可出售股份的期間。`, `A period when pre-IPO holders may not sell.`],
    [`增發`, `Seasoned offering`, `已上市公司再發行新股。`, `A listed company issuing more shares.`],
    [`限價指令簿`, `Limit order book`, `交易所中按價格排列的買賣盤紀錄。`, `The exchange's ranked list of buy and sell orders.`],
    [`暗池`, `Dark pool`, `買賣盤不公開的交易系統。`, `A trading venue where orders are hidden.`],
    [`場外市場`, `Over-the-counter (OTC) market`, `由交易商報價買賣的市場。`, `A market where dealers quote and trade.`],
    [`買賣差價`, `Bid–ask spread`, `最低賣出價減最高買入價。`, `Lowest ask minus highest bid.`],
    [`市場深度`, `Market depth`, `在最好價格附近可以成交的數量。`, `How much can trade near the best prices.`],
    [`平均每日成交量`, `Average daily volume (ADV)`, `一段期間內每日成交股數的平均數。`, `The average shares traded per day over a period.`],
    [`自由流通量`, `Free float`, `可以在市場自由買賣的股份。`, `Shares that can trade freely in the market.`],
    [`總回報指數`, `Total return index`, `假設股息再投資的指數。`, `An index that assumes dividends are reinvested.`],
    [`重組`, `Reconstitution`, `指數加入或剔除成份股。`, `Adding or dropping index constituents.`]
  ]
});
