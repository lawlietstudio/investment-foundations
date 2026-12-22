/* Course 3 · Module 4 — Derivatives (original content) */
IF.addModule({
  id: 'c3m4',
  intro: [
    `衍生工具是價值取決於另一項資產的合約。本單元介紹衍生工具的分類和用途、合約的主要條款，再逐一講解遠期、期貨、期權和掉期，包括總回報掉期。`,
    `A derivative is a contract whose value depends on another asset. This module covers how derivatives are classified and used and their key contract terms, then explains forwards, futures, options and swaps in turn — total return swaps included.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`衍生工具合約入門`, `Introduction to derivatives contracts`],
      blocks: [
        ['p', `衍生工具（derivative）是一份合約，它的價值「衍生」自另一項資產或變數，稱為標的（underlying），例如股票、股票指數、債券、利率、貨幣、商品，甚至一間公司的信貸質素。`,
              `A derivative is a contract whose value derives from another asset or variable — the underlying — such as a share, a stock index, a bond, an interest rate, a currency, a commodity, or even a company's creditworthiness.`],
        ['p', `衍生工具可以分為兩大類。點選下圖的工具，看看各自的特點。`, `Derivatives fall into two broad families. Select each instrument below to see how it works.`],
        ['w', 'map', {
          views: [{
            label: [`衍生工具的分類`, `Families of derivatives`],
            cols: [
              { title: [`遠期承諾：雙方都有義務`, `Forward commitments: both sides obliged`], items: [
                { id: 'fwd', label: [`遠期合約`, `Forwards`], d: [`雙方在場外約定，於將來某日以預定價格買賣標的資產。條款可以度身訂造，但要承擔對手方風險。`, `Two parties agree over the counter to buy and sell the underlying at a set price on a future date. Terms can be tailored, but each side bears counterparty risk.`] },
                { id: 'fut', label: [`期貨合約`, `Futures`], d: [`在交易所買賣的標準化遠期合約，每日按市價結算盈虧，由中央對手方保證履約。`, `Standardised forwards traded on an exchange, with gains and losses settled daily and performance guaranteed by a central counterparty.`] },
                { id: 'swp', label: [`掉期`, `Swaps`], d: [`雙方在一段時間內定期交換現金流，例如定息換浮息，可以看成一連串遠期合約。`, `Two parties exchange cash flows periodically over a set term, such as fixed for floating interest; a swap is like a series of forwards.`] }
              ] },
              { title: [`或有申索：只有一方有義務`, `Contingent claims: only one side obliged`], items: [
                { id: 'opt', label: [`期權`, `Options`], d: [`買方付期權金，取得在將來以行使價買入或賣出標的的權利，但沒有義務；賣方則有義務配合。`, `The buyer pays a premium for the right, but not the obligation, to buy or sell the underlying at the strike price; the seller must perform if asked.`] },
                { id: 'cds', label: [`信用違約掉期`, `Credit default swaps`], d: [`保障買方定期支付費用；如果參考實體發生信貸事件（例如違約），賣方須賠償損失。`, `The protection buyer pays a regular fee; if the reference entity suffers a credit event such as default, the seller covers the loss.`] }
              ] }
            ]
          }]
        }],
        ['h3', `交易所買賣與場外交易`, `Exchange-traded and over the counter`],
        ['tbl', {
          head: [[``, ``], [`交易所買賣`, `Exchange-traded`], [`場外交易（OTC）`, `Over the counter (OTC)`]],
          rows: [
            [[`條款`, `Terms`], [`標準化`, `Standardised`], [`可以度身訂造`, `Customisable`]],
            [[`對手方風險`, `Counterparty risk`], [`由中央對手方承擔，並以保證金管理`, `Borne by a central counterparty and managed with margin`], [`雙方互相承擔，通常以抵押品減低`, `Borne by each side, usually reduced with collateral`]],
            [[`透明度`, `Transparency`], [`價格和成交量公開`, `Prices and volumes are public`], [`較低，但大部分交易須向監管機構報告`, `Lower, though most trades must be reported to regulators`]],
            [[`流動性`, `Liquidity`], [`熱門合約流動性高`, `High for popular contracts`], [`視乎產品和對手方`, `Depends on the product and counterparty`]]
          ]
        }],
        ['p', `衍生工具有兩個重要特點。第一，它在扣除成本前是零和遊戲：一方的盈利就是另一方的虧損。第二，它有槓桿：只需小量資金或保證金，就可以控制很大的名義金額（notional amount）。名義金額用來計算付款，本身通常不會交換，所以遠大於合約的市值。`,
              `Two features matter. First, before costs a derivative is zero-sum: one side's gain is the other's loss. Second, it has leverage: a small amount of money or margin controls a large notional amount. The notional is used to calculate payments and is usually not exchanged itself, so it is far larger than the contract's market value.`],
        ['key', `衍生工具的價值取決於標的；遠期承諾令雙方都有義務，或有申索只令賣方有義務；交易所買賣的工具標準化並經中央結算，場外工具可以度身訂造但有對手方風險。`,
                `A derivative's value depends on its underlying; forward commitments bind both sides, contingent claims bind only the seller; exchange-traded contracts are standardised and centrally cleared, while OTC contracts are tailored but carry counterparty risk.`]
      ]
    },
    {
      id: 'l2',
      title: [`衍生工具的用途`, `Uses of derivatives contracts`],
      blocks: [
        ['p', `市場參與者使用衍生工具，主要有三個目的：`, `Market participants use derivatives for three main purposes:`],
        ['ul', [
          `<b>對沖</b>（hedging）：減低或轉移已有的風險，例如出口商鎖定將來的匯率。`,
          `<b>投機</b>（speculation）：以較少資金押注價格的走向，承擔風險以求回報。`,
          `<b>套利</b>（arbitrage）：利用相關工具之間的價格差異，同時買入和賣出，賺取幾乎沒有風險的利潤。`
        ], [
          `<b>Hedging</b>: reducing or transferring an existing risk, such as an exporter locking in a future exchange rate.`,
          `<b>Speculation</b>: betting on price moves with less money, taking risk in pursuit of return.`,
          `<b>Arbitrage</b>: exploiting price differences between related instruments by buying and selling at once, for an almost riskless profit.`
        ]],
        ['p', `此外，衍生工具亦可以用來以較低成本取得某項資產的經濟風險，而毋須真正持有資產，例如以總回報掉期取得指數回報；或者改變風險結構，例如把定息負債轉為浮息。`,
              `Derivatives are also used to gain an asset's economic exposure cheaply without owning it — index returns through a total return swap, for example — or to reshape risk, such as turning fixed-rate debt into floating.`],
        ['ex', `例子：出口商對沖匯率`, `Example: an exporter hedges currency risk`,
              `一間加拿大出口商 3 個月後會收到 100 萬美元貨款。它擔心美元貶值，於是與銀行簽訂遠期合約，以每 1 美元兌 1.36 加元的價格在 3 個月後賣出美元。不論屆時匯率如何，它都會收到 136 萬加元。代價是如果美元升值，它不會受惠。`,
              `A Canadian exporter will receive US$1 million in three months and worries the US dollar will weaken. It agrees a forward with its bank to sell the US dollars in three months at C$1.36 each. Whatever the rate then, it will receive C$1.36 million. The price is giving up any gain if the US dollar strengthens.`],
        ['w', 'sort', {
          cats: [[`對沖`, `Hedging`], [`投機`, `Speculation`], [`套利`, `Arbitrage`]],
          items: [
            { t: [`航空公司買入燃油期貨，鎖定明年的燃油成本`, `An airline buys fuel futures to lock in next year's fuel cost`], c: 0, x: [`減低已有的價格風險。`, `It reduces an existing price risk.`] },
            { t: [`交易員預期油價會升，買入原油期貨`, `A trader expects oil to rise and buys crude futures`], c: 1, x: [`沒有需要對沖的持倉，純粹押注價格。`, `There is no position to hedge; it is a pure bet.`] },
            { t: [`指數期貨比成分股組合貴，於是賣期貨、買股票組合`, `Index futures are dear relative to the stocks, so the trader sells futures and buys the basket`], c: 2, x: [`利用相關工具的價差賺取利潤。`, `It profits from a price gap between related instruments.`] },
            { t: [`基金經理買入認沽期權，保護股票組合免受大跌`, `A fund manager buys put options to protect a share portfolio from a crash`], c: 0, x: [`認沽期權像保險，減低下跌風險。`, `The puts act as insurance against a fall.`] },
            { t: [`投資者用少量期權金買入大量認購期權，押注股價急升`, `An investor spends a small premium on many call options, betting on a sharp rise`], c: 1, x: [`以槓桿押注價格走向。`, `A leveraged bet on direction.`] },
            { t: [`同一資產在兩個市場的價格不同，同時低買高賣`, `The same asset is priced differently in two markets, so a trader buys low and sells high at once`], c: 2, x: [`這是典型的套利。`, `This is classic arbitrage.`] }
          ]
        }],
        ['warn', `衍生工具的槓桿可以令虧損迅速擴大。2021 年 3 月，家族辦公室 Archegos 透過多間銀行的總回報掉期，建立了極大而集中的股票持倉；股價下跌後它無法應付追收保證金，銀行在平倉時合共損失超過 100 億美元，其中瑞士信貸損失約 55 億美元。`,
                 `Leverage can make derivative losses grow fast. In March 2021 the family office Archegos, which had built huge concentrated share positions through total return swaps with several banks, could not meet margin calls when prices fell; the banks lost more than US$10 billion in total unwinding the positions, about US$5.5 billion of it at Credit Suisse.`],
        ['key', `衍生工具用於對沖、投機和套利，也可以低成本取得或改變風險；槓桿令收益和虧損同樣放大。`,
                `Derivatives are used for hedging, speculation and arbitrage, and to gain or reshape exposure cheaply; leverage magnifies gains and losses alike.`]
      ]
    },
    {
      id: 'l3',
      title: [`衍生工具合約的主要條款`, `Key terms of derivatives contracts`],
      blocks: [
        ['p', `不論哪一種衍生工具，合約都會列明以下的主要條款：`, `Whatever the type, a derivatives contract sets out these key terms:`],
        ['tbl', {
          head: [[`條款`, `Term`], [`說明`, `What it means`]],
          rows: [
            [[`標的資產`, `Underlying`], [`合約價值所依據的資產或變數`, `The asset or variable the contract's value depends on`]],
            [[`名義金額／合約大小`, `Notional amount / contract size`], [`計算付款的金額或數量，例如每張期權代表 100 股`, `The amount or quantity used to calculate payments, such as 100 shares per option contract`]],
            [[`價格`, `Price`], [`遠期價格、期貨價格或期權的行使價`, `The forward or futures price, or an option's strike price`]],
            [[`到期日`, `Expiration / maturity`], [`合約終止的日子`, `When the contract ends`]],
            [[`交收方式`, `Settlement`], [`實物交收（交付標的）或現金交收（只支付差額）`, `Physical (the underlying is delivered) or cash (only the difference is paid)`]],
            [[`對手方`, `Counterparty`], [`合約的另一方；交易所合約的對手方是中央對手方`, `The other party; for exchange-traded contracts, the central counterparty`]],
            [[`保證金／抵押品`, `Margin / collateral`], [`為減低違約風險而存放的資金或證券`, `Cash or securities posted to reduce default risk`]],
            [[`期權金`, `Premium`], [`期權買方付給賣方的價錢`, `The price an option buyer pays the seller`]]
          ]
        }],
        ['p', `同意在將來買入標的的一方稱為長倉（long），同意賣出的一方稱為短倉（short）。在掉期中，通常以支付定息或收取定息來描述雙方的位置。`,
              `The party agreeing to buy the underlying in future is long; the party agreeing to sell is short. In swaps, the two sides are usually described as paying or receiving the fixed rate.`],
        ['h3', `場外衍生工具的文件和規管`, `Documentation and rules for OTC derivatives`],
        ['p', `場外衍生工具一般以國際掉期及衍生工具協會（ISDA）的主協議（Master Agreement）為基礎，附上規定抵押品安排的信貸支持附件（Credit Support Annex, CSA），每宗交易再以確認書（confirmation）列明經濟條款。2008 年金融危機後，二十國集團（G20）承諾標準化的場外衍生工具須經中央對手方結算，所有交易須向交易資料儲存庫報告。`,
              `OTC derivatives are usually documented under an International Swaps and Derivatives Association (ISDA) Master Agreement, with a Credit Support Annex (CSA) setting the collateral terms, and each trade's economics confirmed in a confirmation. After the 2008 financial crisis, the G20 committed to clearing standardised OTC derivatives through central counterparties and reporting all trades to trade repositories.`],
        ['ca', `加拿大各省證券監管機構要求場外衍生工具交易向指定的交易資料儲存庫報告。`, `Canada's provincial securities regulators require OTC derivatives trades to be reported to designated trade repositories.`],
        ['dev', `登記一宗衍生工具交易，不只是記錄初始條款，還要處理整個生命週期的事件：利率定價（fixing）、重設、支付、公司行動、更替（novation）和提早終止。以總回報掉期為例，系統要記錄重設日、融資腿的參考利率和息差，以及標的派息時需要轉付的金額。`,
                `Booking a derivatives trade means more than recording its initial terms; the system must handle every lifecycle event: rate fixings, resets, payments, corporate actions, novations and early terminations. For a total return swap, it must track reset dates, the funding leg's reference rate and spread, and the amounts to pass through when the underlying pays dividends.`],
        ['key', `主要條款包括標的、名義金額、價格、到期日、交收方式、對手方和保證金；場外交易以 ISDA 主協議和 CSA 為基礎，並須報告和在適用時中央結算。`,
                `Key terms are the underlying, notional, price, maturity, settlement, counterparty and margin; OTC trades rest on an ISDA Master Agreement and CSA, and must be reported and, where required, centrally cleared.`]
      ]
    },
    {
      id: 'l4',
      title: [`遠期與期貨`, `Forwards and futures`],
      blocks: [
        ['p', `遠期合約（forward）和期貨合約（futures）都是在將來以今天約定的價格買賣標的資產的協議，分別在於交易方式：`,
              `Forwards and futures are both agreements to buy or sell the underlying in future at a price set today. The difference lies in how they trade:`],
        ['tbl', {
          head: [[``, ``], [`遠期合約`, `Forward`], [`期貨合約`, `Futures`]],
          rows: [
            [[`交易地點`, `Where traded`], [`場外，雙方直接議定`, `Over the counter, negotiated directly`], [`交易所`, `On an exchange`]],
            [[`條款`, `Terms`], [`度身訂造`, `Tailored`], [`標準化：合約大小、到期日、交收方式固定`, `Standardised size, dates and settlement`]],
            [[`盈虧結算`, `Settling gains and losses`], [`通常在到期時一次過結算`, `Usually once, at maturity`], [`每日按結算價計算並結算（逐日盯市）`, `Every day at the settlement price (marking to market)`]],
            [[`對手方風險`, `Counterparty risk`], [`由雙方承擔`, `Borne by each side`], [`由中央對手方承擔，並以保證金管理`, `Borne by the clearing house, managed with margin`]],
            [[`到期前平倉`, `Closing early`], [`要與對手方商議`, `Must be negotiated`], [`在交易所做相反交易即可，大部分期貨在到期前平倉`, `Just trade the opposite contract; most futures are closed before expiry`]]
          ]
        }],
        ['h3', `遠期價格從哪裏來？`, `Where does the forward price come from?`],
        ['p', `遠期價格不是對將來價格的預測，而是由「持有成本」決定：今天買入資產並持有至到期，要付出融資成本，但可能收到股息或利息。所以遠期價格約等於現價加上融資成本，再減去持有期間的收益。`,
              `The forward price is not a forecast; it follows from the cost of carry. Buying the asset today and holding it to maturity costs financing but may earn dividends or interest. So the forward price is roughly the spot price plus financing cost, minus income received while holding.`],
        ['ex', `例子：計算遠期價格`, `Example: a forward price`,
              `股票現價 100 元，一年期利率 4%，期間不派息。遠期價格約為 100 × 1.04 = 104 元。如果期間會派 2 元股息，遠期價格約降至 102 元。如果市場的遠期價格偏離這個水平，套利者就會買入較便宜的一方、賣出較貴的一方。`,
              `A share costs $100 today, the one-year interest rate is 4% and no dividend is paid: the forward price is about 100 × 1.04 = $104. If a $2 dividend is paid during the year, it falls to about $102. If the market forward strays from this level, arbitrageurs buy the cheap side and sell the dear side.`],
        ['h3', `保證金與逐日盯市`, `Margin and marking to market`],
        ['p', `買賣期貨要先存入初始保證金（initial margin）。每日收市後，交易所按結算價計算盈虧，直接加入或扣除保證金帳戶。帳戶結餘跌穿維持保證金（maintenance margin）時，就要補回初始保證金的水平，稱為追收保證金（margin call）。下面的計算器模擬一張股票指數期貨在五個交易日的變化。`,
              `Trading futures requires an initial margin deposit. Each day after the close, the exchange calculates gains and losses at the settlement price and credits or debits the margin account. If the balance drops below the maintenance margin, it must be topped back up to the initial level: a margin call. The calculator below follows one stock index futures contract over five trading days.`],
        ['w', 'futures', { mult: 200, im: 20000, mm: 16000, path: [1500, 1510, 1495, 1470, 1480, 1505] }],
        ['ca', `蒙特利爾交易所（Montréal Exchange）是加拿大的衍生工具交易所，主要產品包括 S&amp;P/TSX 60 指數期貨（SXF，每點 200 加元）、10 年期加拿大政府債券期貨（CGB）和三個月 CORRA 期貨。這些合約由加拿大衍生工具結算公司（CDCC）結算。`,
              `The Montréal Exchange is Canada's derivatives exchange. Its main products include S&amp;P/TSX 60 index futures (SXF, C$200 per index point), 10-year Government of Canada bond futures (CGB) and three-month CORRA futures, all cleared by the Canadian Derivatives Clearing Corporation (CDCC).`],
        ['key', `遠期在場外度身訂造，到期結算；期貨在交易所標準化，每日盯市並以保證金管理風險；遠期價格由現價和持有成本決定。`,
                `Forwards are tailored OTC contracts settled at maturity; futures are standardised exchange contracts marked to market daily and secured by margin; the forward price follows from the spot price and the cost of carry.`]
      ]
    },
    {
      id: 'l5',
      title: [`期權`, `Options`],
      blocks: [
        ['p', `期權（option）給予買方權利而非義務，在到期日或之前以行使價（strike price）買入或賣出標的資產。買方要為這個權利向賣方支付期權金（premium）。`,
              `An option gives its buyer the right, but not the obligation, to buy or sell the underlying at the strike price on or before expiry. The buyer pays the seller a premium for this right.`],
        ['tbl', {
          head: [[``, ``], [`認購期權（call）`, `Call option`], [`認沽期權（put）`, `Put option`]],
          rows: [
            [[`買方的權利`, `Buyer's right`], [`以行使價買入標的`, `To buy the underlying at the strike`], [`以行使價賣出標的`, `To sell the underlying at the strike`]],
            [[`買方甚麼時候獲利`, `Buyer profits when`], [`標的價格上升至高於行使價加期權金`, `The price rises above the strike plus the premium`], [`標的價格下跌至低於行使價減期權金`, `The price falls below the strike minus the premium`]],
            [[`賣方的義務`, `Seller's obligation`], [`買方行使時以行使價賣出`, `To sell at the strike if exercised`], [`買方行使時以行使價買入`, `To buy at the strike if exercised`]]
          ]
        }],
        ['ul', [
          `<b>美式期權</b>可以在到期日或之前任何時間行使；<b>歐式期權</b>只可以在到期日行使。`,
          `<b>價內</b>（in the money）：立即行使有利可圖；<b>價平</b>（at the money）：標的價格等於行使價；<b>價外</b>（out of the money）：立即行使沒有價值。`,
          `期權金 = <b>內在價值</b>（立即行使的價值）+ <b>時間值</b>（到期前價格朝有利方向移動的機會）。`
        ], [
          `<b>American options</b> can be exercised at any time up to expiry; <b>European options</b> only at expiry.`,
          `<b>In the money</b>: exercising now would pay; <b>at the money</b>: the price equals the strike; <b>out of the money</b>: exercising now would be worthless.`,
          `Premium = <b>intrinsic value</b> (what exercising now is worth) + <b>time value</b> (the chance the price moves favourably before expiry).`
        ]],
        ['ex', `例子：買入認購期權`, `Example: buying a call`,
              `行使價 100 元的認購期權，期權金每股 5 元，一張合約代表 100 股，即付出 500 元。到期時股價 115 元，期權價值每股 15 元，扣除期權金後每股賺 10 元，每張合約賺 1,000 元。打和點是 105 元；股價在 100 元或以下時期權作廢，最多損失 500 元期權金。`,
              `A call with a $100 strike costs $5 a share; one contract covers 100 shares, so it costs $500. At expiry the share is $115: the option is worth $15 a share, a $10 profit after the premium, or $1,000 a contract. Break-even is $105; at $100 or below the option expires worthless and the loss is capped at the $500 premium.`],
        ['p', `用下面的計算器比較四種基本持倉：買入或沽出認購期權和認沽期權。留意期權賣方的盈利以期權金為上限，虧損卻可以很大。`,
              `Use the calculator below to compare the four basic positions: buying or selling calls and puts. Notice that the seller's gain is capped at the premium while the loss can be large.`],
        ['w', 'option', { type: 'call', pos: 'long', k: 100, prem: 5, s: 115, mult: 100 }],
        ['h3', `兩個常見用法`, `Two common uses`],
        ['ul', [
          `<b>保護性認沽</b>（protective put）：持有股票，同時買入認沽期權，像為股票買保險。`,
          `<b>備兌認購</b>（covered call）：持有股票，同時沽出認購期權收取期權金，代價是放棄股價大升的部分收益。`
        ], [
          `<b>Protective put</b>: owning a share and buying a put on it, like buying insurance for the share.`,
          `<b>Covered call</b>: owning a share and selling a call on it to collect premium, giving up part of any big rise.`
        ]],
        ['ca', `加拿大的股票期權在蒙特利爾交易所買賣，一張合約一般代表 100 股。`, `Canadian equity options trade on the Montréal Exchange, and one contract usually covers 100 shares.`],
        ['warn', `沽出沒有持股配合的認購期權（naked call），理論上的虧損沒有上限，因為股價可以無限上升。`,
                 `Selling a call without owning the shares (a naked call) has unlimited loss potential in theory, since the share price can keep rising.`],
        ['key', `期權給予買方權利而非義務；認購期權在價格上升時獲利，認沽期權在價格下跌時獲利；買方最多損失期權金，賣方則可能損失很大。`,
                `Options give the buyer a right, not an obligation; calls profit when prices rise and puts when they fall; buyers can lose at most the premium, while sellers can lose much more.`]
      ]
    },
    {
      id: 'l6',
      title: [`掉期`, `Swaps`],
      blocks: [
        ['p', `掉期（swap）是雙方同意在一段時間內，按預定的方法定期交換現金流的合約。大部分掉期在場外交易，名義金額只用來計算付款，通常不會交換。按下面的按鈕看看四種主要掉期。`,
              `A swap is an agreement to exchange cash flows periodically over a set term, calculated in a pre-agreed way. Most swaps trade over the counter, and the notional is only used to calculate payments and is usually not exchanged. Use the buttons below to explore the four main types.`],
        ['w', 'tabs', {
          tabs: [
            { t: [`利率掉期`, `Interest rate swaps`], body: [
              [`最常見的掉期：一方支付定息，另一方支付浮息，兩者以同一名義金額計算，每期只交收淨額。`, `The most common swap: one side pays a fixed rate and the other a floating rate on the same notional, and only the net amount changes hands each period.`],
              [`企業可以用它把浮息貸款轉為定息，鎖定利息成本；銀行和投資者則用它管理利率風險。加拿大的浮息參考利率主要是 CORRA，美國是 SOFR。`, `Companies use them to turn floating-rate loans into fixed, locking in interest costs; banks and investors use them to manage rate risk. The main floating benchmark is CORRA in Canada and SOFR in the US.`]
            ] },
            { t: [`貨幣掉期`, `Currency swaps`], body: [
              [`雙方交換兩種貨幣的本金和利息，通常在開始時交換本金，期間交換利息，到期時再換回本金。`, `The parties exchange principal and interest in two currencies, usually swapping principal at the start, interest along the way and principal back at the end.`],
              [`例如一間加拿大公司在美國發行美元債券，再用貨幣掉期把美元負債轉為加元負債。`, `A Canadian company that issues US-dollar bonds, for example, can use a currency swap to turn the US-dollar debt into Canadian-dollar debt.`]
            ] },
            { t: [`總回報掉期`, `Total return swaps`], body: [
              [`一方收取參考資產的總回報（價格變動加上股息或利息），另一方收取融資利率加息差。收取總回報的一方毋須持有資產，就取得它的經濟回報。`, `One side receives the total return on a reference asset (price change plus dividends or interest); the other receives a funding rate plus a spread. The total-return receiver gets the asset's economic return without owning it.`],
              [`對沖基金用它取得槓桿持倉，指數基金用它作合成複製，銀行則用它提供融資。延伸專題<a href="extras/trs.html">「TRS 由淺入深」</a>有詳細講解和計算器。`, `Hedge funds use them for leveraged exposure, index funds for synthetic replication, and banks to provide financing. The <a href="extras/trs.html">extra topic on total return swaps</a> explains them in depth, with calculators.`]
            ] },
            { t: [`信用違約掉期`, `Credit default swaps`], body: [
              [`保障買方定期支付費用（以基點計算的息差）；如果參考實體發生信貸事件，保障賣方須賠償債券的損失。`, `The protection buyer pays a regular fee (a spread in basis points); if the reference entity suffers a credit event, the protection seller covers the bond's loss.`],
              [`它的作用像信貸保險，息差反映市場對違約風險的看法。`, `It works like credit insurance, and its spread shows what the market thinks of the default risk.`]
            ] }
          ]
        }],
        ['ex', `例子：利率掉期的淨額交收`, `Example: net settlement on an interest rate swap`,
              `名義金額 1,000 萬元，公司每年支付 3.5% 定息、收取 CORRA。某一期的 CORRA 平均是 3.0%：公司應付 35 萬元，應收 30 萬元，實際只需淨付 5 萬元給銀行。如果 CORRA 升至 4.0%，公司反而淨收 5 萬元。`,
              `On a $10 million notional, a company pays 3.5% fixed a year and receives CORRA. In one period CORRA averages 3.0%: the company owes $350,000 and is owed $300,000, so it simply pays the bank the net $50,000. If CORRA rises to 4.0%, the company receives a net $50,000 instead.`],
        ['p', `從另一個角度看，支付定息、收取浮息的掉期，效果等於持有浮息債券並發行定息債券；所以利率掉期也可以看成一連串遠期利率合約。`,
              `Seen another way, paying fixed and receiving floating has the same effect as holding a floating-rate bond and issuing a fixed-rate one, which is why an interest rate swap can also be viewed as a series of forward rate agreements.`],
        ['key', `掉期定期交換現金流；利率掉期交換定息和浮息，只交收淨額；貨幣掉期交換兩種貨幣；總回報掉期轉移資產的全部回報；信用違約掉期轉移信貸風險。`,
                `Swaps exchange cash flows periodically; interest rate swaps exchange fixed and floating and settle net; currency swaps exchange two currencies; total return swaps transfer an asset's whole return; credit default swaps transfer credit risk.`]
      ]
    }
  ],
  quiz: [
    [`以下哪一種衍生工具屬於或有申索？`, `Which derivative is a contingent claim?`,
      [[`期貨`, `A futures contract`], [`期權`, `An option`], [`利率掉期`, `An interest rate swap`]], 1,
      `期權只令賣方有義務，買方可以選擇是否行使。`, `Only the option seller is obliged; the buyer may choose whether to exercise.`],
    [`期貨與遠期合約的主要分別是？`, `The main difference between futures and forwards is that futures…`,
      [[`在交易所買賣、標準化並每日盯市`, `are exchange-traded, standardised and marked to market`], [`沒有到期日，可以無限期持有`, `have no expiry date and can be held forever`], [`沒有槓桿，必須全數付款`, `carry no leverage, so they must be paid in full`]], 0,
      `期貨是交易所的標準化合約，每日結算盈虧，由中央對手方保證。`, `Futures are standardised exchange contracts settled daily and guaranteed by a clearing house.`],
    [`航空公司買入燃油期貨鎖定成本，屬於哪一種用途？`, `An airline buying fuel futures to lock in costs is…`,
      [[`投機`, `speculation`], [`套利`, `arbitrage`], [`對沖`, `hedging`]], 2,
      `航空公司本身面對燃油價格風險，期貨用來減低這個風險。`, `The airline already faces fuel price risk; the futures reduce it.`],
    [`股票現價 50 元，一年期利率 4%，不派息，一年期遠期價格約是？`, `A share is $50, the one-year rate is 4% and there is no dividend. The one-year forward price is about…`,
      [[`50 元`, `$50`], [`52 元`, `$52`], [`48 元`, `$48`]], 1,
      `50 × 1.04 = 52 元：現價加上持有一年的融資成本。`, `50 × 1.04 = $52: the spot price plus a year's financing cost.`],
    [`期貨帳戶結餘跌穿維持保證金時會怎樣？`, `What happens when a futures account falls below the maintenance margin?`,
      [[`合約即時自動到期並平倉`, `The contract expires and closes at once`], [`交易所把餘下的保證金退還`, `The exchange refunds the remaining margin`], [`要補回至初始保證金水平`, `It must be topped back up to the initial margin`]], 2,
      `這就是追收保證金，否則持倉可能被平倉。`, `That is a margin call; otherwise the position may be closed out.`],
    [`買入行使價 50 元的認沽期權，期權金 3 元，打和點是？`, `You buy a put with a $50 strike for a $3 premium. The break-even price is…`,
      [[`47 元`, `$47`], [`53 元`, `$53`], [`50 元`, `$50`]], 0,
      `認沽期權在股價低於行使價減期權金時才獲利：50 − 3 = 47 元。`, `A put profits below the strike minus the premium: 50 − 3 = $47.`],
    [`沽出認購期權的最大盈利是？`, `The most a call seller can gain is…`,
      [[`沒有上限`, `unlimited`], [`收取的期權金`, `the premium received`], [`行使價`, `the strike price`]], 1,
      `賣方最多賺取期權金，而虧損可以很大。`, `The seller earns at most the premium, while losses can be large.`],
    [`在總回報掉期中，收取總回報的一方得到甚麼？`, `In a total return swap, the total-return receiver gets…`,
      [[`參考資產的價格變動和股息或利息`, `the reference asset's price change plus dividends or interest`], [`按名義本金計算的固定利率`, `a fixed rate of interest on the notional amount`], [`參考資產違約時的信貸保障`, `credit protection if the reference asset defaults`]], 0,
      `他毋須持有資產就取得它的經濟回報，並支付融資利率加息差。`, `They get the asset's economic return without owning it, paying a funding rate plus a spread.`]
  ],
  terms: [
    [`衍生工具`, `Derivative`, `價值取決於標的資產或變數的合約。`, `A contract whose value depends on an underlying asset or variable.`],
    [`標的`, `Underlying`, `衍生工具價值所依據的資產或變數。`, `The asset or variable a derivative's value is based on.`],
    [`名義金額`, `Notional amount`, `用來計算衍生工具付款的金額，通常不會交換。`, `The amount used to calculate a derivative's payments, usually not exchanged.`],
    [`遠期合約`, `Forward contract`, `在場外約定將來以預定價格買賣的合約。`, `An OTC agreement to trade at a set price on a future date.`],
    [`期貨合約`, `Futures contract`, `在交易所買賣、標準化並每日盯市的遠期合約。`, `A standardised, exchange-traded forward marked to market daily.`],
    [`逐日盯市`, `Marking to market`, `每日按結算價計算並結算盈虧。`, `Settling gains and losses every day at the settlement price.`],
    [`中央對手方`, `Central counterparty (CCP)`, `介入買賣雙方之間、保證合約履行的結算機構。`, `A clearing house that steps between the parties and guarantees performance.`],
    [`期權`, `Option`, `給予買方權利而非義務以行使價買賣標的的合約。`, `A contract giving the buyer the right, not the obligation, to trade at the strike.`],
    [`認購期權`, `Call option`, `以行使價買入標的的權利。`, `The right to buy the underlying at the strike.`],
    [`認沽期權`, `Put option`, `以行使價賣出標的的權利。`, `The right to sell the underlying at the strike.`],
    [`行使價`, `Strike price`, `期權買方可以買入或賣出標的的價格。`, `The price at which the option holder can buy or sell.`],
    [`期權金`, `Premium`, `期權買方付給賣方的價錢。`, `The price an option buyer pays the seller.`],
    [`內在價值`, `Intrinsic value`, `期權立即行使時的價值。`, `What an option would be worth if exercised now.`],
    [`利率掉期`, `Interest rate swap`, `交換定息和浮息現金流的合約。`, `A contract exchanging fixed and floating interest payments.`],
    [`總回報掉期`, `Total return swap (TRS)`, `一方收取資產總回報、另一方收取融資利率的掉期。`, `A swap where one side receives an asset's total return and the other a funding rate.`],
    [`信用違約掉期`, `Credit default swap (CDS)`, `在信貸事件發生時提供賠償的掉期。`, `A swap that pays out if a credit event occurs.`],
    [`ISDA 主協議`, `ISDA Master Agreement`, `場外衍生工具交易的標準法律框架。`, `The standard legal framework for OTC derivatives trading.`]
  ]
});
