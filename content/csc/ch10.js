/* CSC · Section 3 · Chapter 10 — Derivatives (original content) */
IF.addModule({
  id: 'ch10',
  intro: [
    `衍生工具的價值來自另一項資產。它們可以用來對沖風險、投機或套利，用得好可以保護組合，用得不好亦可以令虧損倍增。本章介紹衍生工具的角色、標的資產和使用者，期權的基本概念和策略，遠期合約和期貨，以及公司發行的認股權和認股權證。`,
    `A derivative takes its value from another asset. Derivatives can hedge risk, speculate or exploit price gaps: used well they protect a portfolio, used badly they can multiply losses. This chapter covers the role of derivatives, their underlying assets and users, the basics of options and option strategies, forwards and futures, and the rights and warrants companies issue.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`衍生工具的角色和使用者`, `The role and users of derivatives`],
      blocks: [
        ['p', `<b>衍生工具</b>是一份合約，它的價值取決於另一項稱為<b>標的資產</b>（underlying asset）的價格或水平。主要的種類有<b>期權</b>、<b>遠期合約</b>、<b>期貨</b>和<b>掉期</b>。衍生工具可以在交易所買賣，條款標準化並經結算所結算；也可以在場外由雙方直接訂立，條款可以按需要度身訂造。`,
              `A <b>derivative</b> is a contract whose value depends on the price or level of something else, the <b>underlying asset</b>. The main kinds are <b>options</b>, <b>forwards</b>, <b>futures</b> and <b>swaps</b>. Derivatives can trade on exchanges, with standard terms and a clearinghouse, or over the counter, agreed directly between two parties with terms tailored to their needs.`],
        ['h3', `標的資產`, `Underlying assets`],
        ['ul', [`<b>股票和股票指數</b>：例如個別股票的期權，以及 S&amp;P/TSX 60 指數的期貨和期權。`,
                `<b>利率和債券</b>：例如加拿大政府債券期貨、以 CORRA 為基礎的利率期貨，以及利率掉期。`,
                `<b>貨幣</b>：例如美元兌加元的遠期合約和期貨。`,
                `<b>商品</b>：例如原油、天然氣、黃金、小麥和芥花籽。`,
                `<b>信貸</b>：例如信貸違約掉期，價值與發行人的違約風險掛鈎。`],
               [`<b>Shares and stock indexes</b>: such as options on individual stocks, and futures and options on the S&amp;P/TSX 60 Index.`,
                `<b>Interest rates and bonds</b>: such as Government of Canada bond futures, CORRA-based interest rate futures, and interest rate swaps.`,
                `<b>Currencies</b>: such as US dollar–Canadian dollar forwards and futures.`,
                `<b>Commodities</b>: such as crude oil, natural gas, gold, wheat and canola.`,
                `<b>Credit</b>: such as credit default swaps, whose value is tied to an issuer's default risk.`]],
        ['h3', `誰使用衍生工具`, `Who uses derivatives`],
        ['ul', [`<b>對沖者</b>（hedger）：已經面對某種風險，用衍生工具抵銷它，例如農夫預先鎖定收成的售價、進口商鎖定將來購買美元的匯率、基金經理為股票組合買入認沽期權作保險。`,
                `<b>投機者</b>（speculator）：沒有要對沖的風險，而是以較少的資金押注價格的方向，以槓桿賺取較大回報，同時承擔較大風險。投機者為市場提供流動性，讓對沖者找到交易對手。`,
                `<b>套利者</b>（arbitrageur）：利用同一資產在不同市場或不同形式之間的價格差距，同時買入和賣出鎖定利潤，令價格回到合理的關係。`],
               [`<b>Hedgers</b>: already face a risk and use derivatives to offset it, such as a farmer locking in the price of a crop, an importer locking in the rate for US dollars needed later, or a fund manager buying put options as insurance for a stock portfolio.`,
                `<b>Speculators</b>: have no risk to hedge but bet on the direction of prices with little capital, using leverage for bigger gains at bigger risk. They supply liquidity, giving hedgers someone to trade with.`,
                `<b>Arbitrageurs</b>: exploit price gaps for the same asset in different markets or forms, buying and selling at once to lock in a profit, which pushes prices back into line.`]],
        ['w', 'sort', {
          title: [`對沖、投機還是套利？`, `Hedging, speculation or arbitrage?`],
          cats: [[`對沖`, `Hedging`], [`投機`, `Speculation`], [`套利`, `Arbitrage`]],
          items: [
            { t: [`一家加拿大公司三個月後要支付 500 萬美元，現在買入美元遠期合約鎖定匯率。`, `A Canadian company that must pay US$5 million in three months buys US dollars forward now to lock in the rate.`], c: 0, x: [`公司已經有匯率風險，遠期合約把它抵銷。`, `The company already has currency risk, and the forward offsets it.`] },
            { t: [`一位投資者沒有持有任何能源股，因為認為油價會急升而買入原油期貨。`, `An investor who owns no energy stocks buys crude oil futures because she thinks oil will jump.`], c: 1, x: [`她沒有要抵銷的風險，只是押注油價的方向。`, `She has no risk to offset; she is betting on the direction of oil.`] },
            { t: [`同一隻股票在兩個市場的價格（換算匯率後）出現差距，交易員在便宜的市場買入、在昂貴的市場賣出。`, `A stock's price differs between two markets after converting currencies; a trader buys in the cheap market and sells in the dear one.`], c: 2, x: [`同時買賣鎖定差價，屬套利。`, `Buying and selling at once to lock in the gap is arbitrage.`] },
            { t: [`一位基金經理持有大量加拿大股票，擔心市場下跌，於是賣出 S&amp;P/TSX 60 指數期貨。`, `A manager holding many Canadian stocks fears a market drop and sells S&amp;P/TSX 60 index futures.`], c: 0, x: [`賣出指數期貨可以抵銷組合下跌的損失，屬對沖。`, `Selling index futures offsets losses if the portfolio falls: a hedge.`] }
          ]
        }],
        ['h3', `交易所和場外市場`, `Exchanges and the OTC market`],
        ['p', `加拿大上市的衍生工具在<b>滿地可交易所</b>買賣，並由<b>加拿大衍生工具結算公司</b>（CDCC）結算：CDCC 成為每一宗交易買賣雙方的對手，令投資者毋須擔心對方違約。場外衍生工具，例如大部分遠期合約和掉期，由銀行與客戶直接訂立，可以度身訂造，但要承擔<b>交易對手風險</b>；監管機構要求場外衍生工具交易向交易資料儲存庫匯報，部分標準化的掉期亦要經中央結算。`,
              `Canadian-listed derivatives trade on the <b>Montréal Exchange</b> and are cleared by the <b>Canadian Derivatives Clearing Corporation (CDCC)</b>, which becomes the counterparty to both sides of every trade so investors need not worry about the other side defaulting. Over-the-counter derivatives, such as most forwards and swaps, are agreed directly between banks and clients and can be tailored, but carry <b>counterparty risk</b>; regulators require OTC derivative trades to be reported to trade repositories, and some standardised swaps must be centrally cleared.`],
        ['p', `<b>掉期</b>（swap）是雙方約定在一段時間內交換現金流，例如在<b>利率掉期</b>中，一方支付固定利率，另一方支付以 CORRA 計算的浮動利率；在<b>總回報掉期</b>中，一方支付股票或指數的總回報，換取另一方支付的融資利率。本網站另有一個<a href="extras/trs.html">總回報掉期的延伸專題</a>。`,
              `A <b>swap</b> is an agreement to exchange cash flows over a period. In an <b>interest rate swap</b>, one side pays a fixed rate and the other a floating rate based on CORRA; in a <b>total return swap</b>, one side pays the total return on a stock or index in exchange for a financing rate from the other. This site has an <a href="extras/trs.html">extra topic on total return swaps</a>.`],
        ['warn', `衍生工具的槓桿雙向放大：以小額資金控制大額的標的資產，價格向有利方向變動時回報很高，向不利方向變動時虧損亦同樣巨大，部分策略的虧損甚至沒有上限。`,
                 `Derivatives' leverage cuts both ways: a small outlay controls a large amount of the underlying, so favourable moves bring big returns and unfavourable ones equally big losses, and some strategies have no limit on losses.`]
      ]
    },
    {
      id: 'l2',
      title: [`期權`, `Options`],
      blocks: [
        ['p', `<b>期權</b>給予持有人一項<b>權利而非責任</b>：在某日或之前，以約定的<b>行使價</b>（strike price）買入或賣出標的資產。持有人（買方）為這項權利支付<b>期權金</b>（premium）給沽出人（賣方，又稱寫出人 writer）；沽出人收取期權金，承擔在持有人行使時履約的責任。`,
              `An <b>option</b> gives its holder a <b>right but not an obligation</b> to buy or sell the underlying asset at an agreed <b>strike price</b> on or before a certain date. The holder (buyer) pays a <b>premium</b> to the writer (seller) for this right; the writer keeps the premium and takes on the obligation to perform if the holder exercises.`],
        ['ul', [`<b>認購期權</b>（call）：以行使價<b>買入</b>的權利。股價高於行使價時有價值。`,
                `<b>認沽期權</b>（put）：以行使價<b>賣出</b>的權利。股價低於行使價時有價值。`,
                `<b>美式期權</b>可以在到期前任何時間行使；<b>歐式期權</b>只可以在到期日行使。`,
                `在滿地可交易所，一張股票期權合約通常代表 100 股。`],
               [`<b>Call option</b>: the right to <b>buy</b> at the strike. Valuable when the price is above the strike.`,
                `<b>Put option</b>: the right to <b>sell</b> at the strike. Valuable when the price is below the strike.`,
                `<b>American options</b> can be exercised any time before expiry; <b>European options</b> only at expiry.`,
                `On the Montréal Exchange, one equity option contract usually covers 100 shares.`]],
        ['h3', `內在價值和時間價值`, `Intrinsic value and time value`],
        ['p', `期權金由兩部分組成。<b>內在價值</b>是立即行使可得的價值：認購期權是股價減行使價，認沽期權是行使價減股價，最低為零。有內在價值的期權稱為<b>價內</b>（in the money）；股價等於行使價是<b>平價</b>（at the money）；沒有內在價值的是<b>價外</b>（out of the money）。期權金超出內在價值的部分是<b>時間價值</b>，反映到期前價格向有利方向變動的機會；距離到期越遠、標的資產越波動，時間價值越高，到期時降至零。`,
              `The premium has two parts. <b>Intrinsic value</b> is what immediate exercise would be worth: for a call, the share price minus the strike; for a put, the strike minus the share price; never below zero. An option with intrinsic value is <b>in the money</b>; with the price equal to the strike it is <b>at the money</b>; with no intrinsic value it is <b>out of the money</b>. Any premium above intrinsic value is <b>time value</b>, reflecting the chance of a favourable move before expiry; it is higher the longer the time left and the more volatile the underlying, and it falls to zero at expiry.`],
        ['ex', `例子：拆開期權金`, `Example: splitting a premium`,
              `股價 52 元，一張行使價 50 元、三個月後到期的認購期權報價 3.40 元。內在價值 = 52 − 50 = 2.00 元，時間價值 = 3.40 − 2.00 = 1.40 元。同一隻股票行使價 55 元的認購期權報價 0.90 元，屬價外，全部 0.90 元都是時間價值。`,
              `A stock is at $52, and a $50-strike call expiring in three months is quoted at $3.40. Intrinsic value = 52 − 50 = $2.00, time value = 3.40 − 2.00 = $1.40. A $55-strike call on the same stock, at $0.90, is out of the money, so all $0.90 is time value.`],
        ['w', 'option', { title: [`期權到期時的盈虧`, `Profit or loss on an option at expiry`], type: 'call', pos: 'long', k: 50, prem: 3.4, s: 58, mult: 100 }],
        ['h3', `常見的期權策略`, `Common option strategies`],
        ['tbl', {
          head: [[`策略`, `Strategy`], [`做法和目的`, `How and why`], [`最大虧損`, `Maximum loss`]],
          rows: [
            [[`買入認購期權`, `Buy a call`], [`看好股價，以小額期權金取得上升的槓桿`, `Bullish: leveraged upside for a small premium`], [`期權金`, `The premium`]],
            [[`買入認沽期權`, `Buy a put`], [`看淡股價，或者為已持有的股票買保險（保護性認沽）`, `Bearish, or insurance for shares already held (a protective put)`], [`期權金`, `The premium`]],
            [[`備兌認購期權`, `Covered call`], [`持有股票並沽出認購期權，收取期權金增加收入，代價是放棄行使價以上的升幅`, `Hold the shares and write calls on them for extra income, giving up gains above the strike`], [`股價下跌的損失，減去收取的期權金`, `The fall in the shares, less the premium received`]],
            [[`沽出無備兌認購期權`, `Naked call writing`], [`沒有持有股票而沽出認購期權，賺取期權金`, `Writing calls without owning the shares, to earn the premium`], [`沒有上限`, `Unlimited`]],
            [[`沽出認沽期權`, `Writing puts`], [`收取期權金，並願意在股價下跌時以行使價買入股票`, `Collect the premium and be willing to buy the shares at the strike if the price falls`], [`行使價減期權金（股價跌至零時）`, `The strike less the premium, if the shares go to zero`]]
          ]
        }],
        ['key', `期權買方的最大虧損是已付的期權金，獲利潛力則可以很大；期權賣方的最大收益是收取的期權金，但要承擔較大甚至無限的虧損風險。所以 CIRO 和交易商對沽出期權要求保證金，並要求客戶在開立期權戶口時有足夠的知識和經驗。`,
                `An option buyer can lose at most the premium paid, while the potential gain can be large; a writer can gain at most the premium received while bearing large, even unlimited, risk of loss. That is why CIRO and dealers require margin on written options and expect clients opening option accounts to have enough knowledge and experience.`]
      ]
    },
    {
      id: 'l3',
      title: [`遠期合約和期貨`, `Forwards and futures`],
      blocks: [
        ['p', `<b>遠期合約</b>是買賣雙方約定在將來某日，以今天訂定的價格交收某項資產的合約。與期權不同，雙方都有<b>責任</b>履約。遠期合約在場外訂立，金額、日期和資產都可以度身訂造，例如銀行與進口商訂立的三個月美元遠期合約；它一般到期才交收，期間要承擔對方違約的風險。`,
              `A <b>forward contract</b> is an agreement between a buyer and a seller to exchange an asset on a future date at a price set today. Unlike an option, both sides are <b>obliged</b> to perform. Forwards are agreed over the counter with tailored amounts, dates and assets, such as a three-month US-dollar forward between a bank and an importer; they usually settle only at maturity, and each side bears the risk that the other defaults meanwhile.`],
        ['p', `<b>期貨</b>是在交易所買賣的標準化遠期合約：資產的質量和數量、到期月份和交收方式都由交易所訂定，並由結算所擔保。期貨每天<b>按市價計值</b>（marked to market）：結算所按當天的結算價計算盈虧，直接記入或扣除雙方的戶口。投資者開倉時要存入<b>按金</b>（initial margin），戶口結餘跌至<b>維持按金</b>（maintenance margin）以下時，要補交至原來水平。大部分期貨在到期前已經平倉，很少真正交收實物。`,
              `<b>Futures</b> are standardised forwards traded on an exchange: the quality and quantity of the asset, the delivery months and the settlement method are set by the exchange, and a clearinghouse guarantees performance. Futures are <b>marked to market</b> daily: the clearinghouse calculates gains and losses at each day's settlement price and credits or debits both sides' accounts. Investors deposit <b>initial margin</b> to open a position and must top it back up if the balance falls below the <b>maintenance margin</b>. Most futures are closed out before expiry, and actual delivery is rare.`],
        ['tbl', {
          head: [``, [`遠期合約`, `Forward`], [`期貨`, `Futures`]],
          rows: [
            [[`在哪裏買賣`, `Where it trades`], [`場外，雙方直接訂立`, `Over the counter, between two parties`], [`交易所`, `On an exchange`]],
            [[`條款`, `Terms`], [`度身訂造`, `Tailored`], [`標準化`, `Standardised`]],
            [[`交易對手風險`, `Counterparty risk`], [`由雙方承擔`, `Borne by both sides`], [`由結算所擔保，風險很低`, `Very low: the clearinghouse guarantees it`]],
            [[`盈虧結算`, `Gains and losses`], [`一般到期才結算`, `Usually settled at maturity`], [`每日按市價計值`, `Marked to market daily`]],
            [[`平倉`, `Closing out`], [`較難，要與對方協商`, `Harder: must be negotiated`], [`容易，在交易所做相反交易即可`, `Easy: an offsetting trade on the exchange`]]
          ]
        }],
        ['ex', `例子：用期貨對沖`, `Example: hedging with futures`,
              `一位西部的芥花籽農夫預計秋天收成 100 噸，擔心到時價格下跌，於是在春天<b>賣出</b>秋天到期的芥花籽期貨，鎖定約每噸 650 元的價格（數字只作說明）。如果到秋天價格跌至 580 元，他在現貨市場少收的錢，大致會由期貨的盈利補回；如果價格升至 720 元，期貨的虧損會抵銷現貨多收的錢。無論價格怎樣變，他的收入都大致鎖定在每噸 650 元左右，這就是對沖的代價和好處。`,
              `A prairie canola farmer expects a 100-tonne harvest in the fall and fears prices will drop, so in spring he <b>sells</b> canola futures expiring in the fall, locking in about $650 a tonne (figures illustrative). If the price falls to $580 by fall, the gain on the futures roughly makes up what he loses selling his crop; if it rises to $720, the futures loss offsets the extra he gets for the crop. Either way his revenue is roughly locked near $650 a tonne: the cost and the benefit of hedging.`],
        ['w', 'futures', { title: [`期貨每日按市價計值`, `Daily marking to market on a futures contract`], mult: 200, im: 30000, mm: 24000, path: [1400, 1392, 1380, 1366, 1375, 1388] }],
        ['p', `滿地可交易所買賣的期貨包括 S&amp;P/TSX 60 指數期貨、十年期等不同年期的加拿大政府債券期貨，以及以 CORRA 為基礎的利率期貨。基金經理用指數期貨迅速調整組合的股票比重，債券交易員用債券期貨對沖利率風險。`,
              `Futures on the Montréal Exchange include S&amp;P/TSX 60 Index futures, Government of Canada bond futures of various terms such as ten years, and CORRA-based interest rate futures. Fund managers use index futures to adjust their equity exposure quickly, and bond traders use bond futures to hedge interest rate risk.`],
        ['dev', `期貨和場外衍生工具的系統，每天收市後都要以結算價或估值曲線重估所有持倉，計算變動按金（variation margin）並產生付款指示。場外衍生工具還要計算交易對手的信貸風險，並把每宗交易匯報到交易資料儲存庫，資料欄位（例如唯一交易識別碼 UTI）要與對手方一致。`,
                `Futures and OTC derivative systems revalue every position after each close at settlement prices or valuation curves, calculate variation margin and generate payment instructions. OTC derivatives also need counterparty credit risk calculations and must be reported to trade repositories, with fields such as the unique transaction identifier (UTI) matching the counterparty's.`]
      ]
    },
    {
      id: 'l4',
      title: [`認股權和認股權證`, `Rights and warrants`],
      blocks: [
        ['p', `公司本身亦會發行一些衍生工具，讓投資者有權以指定價格向公司認購新股。最常見的是<b>認股權</b>（rights）和<b>認股權證</b>（warrants）。與交易所的期權不同，行使這些權利時公司會發行新股，所以會帶來新資金，也會攤薄現有股東。`,
              `Companies themselves issue some derivatives giving investors the right to buy new shares from the company at a set price. The most common are <b>rights</b> and <b>warrants</b>. Unlike exchange-traded options, exercising them makes the company issue new shares, which brings in new money but also dilutes existing shareholders.`],
        ['h3', `認股權和供股`, `Rights and rights offerings`],
        ['p', `公司進行<b>供股</b>（rights offering）時，按持股比例向現有股東每股發一份認股權，讓他們在幾個星期內以低於市價的<b>認購價</b>認購新股，例如每四份認股權加 20 元認購一股新股。股東可以行使認股權、在市場賣出認股權，或者讓它過期作廢；如果不參與，他的持股比例會被攤薄。`,
              `In a <b>rights offering</b>, a company gives existing shareholders one right per share held, letting them buy new shares within a few weeks at a <b>subscription price</b> below the market price, for example one new share for four rights plus $20. Shareholders can exercise the rights, sell them in the market, or let them expire; those who do nothing see their stake diluted.`],
        ['p', `認股權在紀錄日之前隨股份一起買賣，稱為<b>附權</b>（cum rights）；之後股份<b>除權</b>（ex rights）買賣，認股權則分開上市買賣。理論上，認股權的價值可以這樣計算：`,
              `Before the record date, rights trade together with the shares (<b>cum rights</b>); after it, the shares trade <b>ex rights</b> and the rights trade separately. In theory a right's value is:`],
        ['f', [`附權期間：認股權價值 = (股價 − 認購價) ÷ (所需認股權數目 + 1)`, `Cum rights: value of a right = (share price − subscription price) ÷ (rights needed + 1)`], `附權期間的認股權價值`, `Value of a right, cum rights`],
        ['f', [`除權後：認股權價值 = (股價 − 認購價) ÷ 所需認股權數目`, `Ex rights: value of a right = (share price − subscription price) ÷ rights needed`], `除權後的認股權價值`, `Value of a right, ex rights`],
        ['w', 'rights', { title: [`供股：認股權值多少？`, `A rights offering: what is a right worth?`], m: 24, s: 20, n: 4, hold: 400 }],
        ['h3', `認股權證`, `Warrants`],
        ['p', `<b>認股權證</b>是公司發行、讓持有人在較長時間內（往往數年）以指定的<b>行使價</b>認購公司股份的權利。它常附在新發行的債券或優先股上作為「甜頭」，令發行更吸引，發行後通常可以分開買賣。發行時，行使價一般高於當時的股價。認股權證的內在價值是（股價 − 行使價）乘以每份可認購的股數，最低為零；它的市價通常高於內在價值，因為還有時間價值。`,
              `A <b>warrant</b> is a right, issued by a company, to buy its shares at a set <b>exercise price</b> over a long period, often several years. Warrants are often attached to new bonds or preferred shares as a "sweetener" to make the issue more attractive, and usually trade separately afterwards. At issue the exercise price is generally above the share price. A warrant's intrinsic value is (share price − exercise price) times the shares each warrant buys, never below zero; its market price is usually above that, because of time value.`],
        ['tbl', {
          head: [``, [`認股權`, `Rights`], [`認股權證`, `Warrants`], [`上市認購期權`, `Listed call options`]],
          rows: [
            [[`發行人`, `Issued by`], [`公司`, `The company`], [`公司`, `The company`], [`交易所的投資者之間`, `Investors, on an exchange`]],
            [[`年期`, `Term`], [`短，通常幾個星期`, `Short, usually weeks`], [`長，往往數年`, `Long, often years`], [`一般數月至兩三年`, `Usually months to a few years`]],
            [[`行使價與發行時股價`, `Exercise price at issue`], [`低於市價`, `Below market`], [`通常高於市價`, `Usually above market`], [`各種行使價都有`, `A range of strikes`]],
            [[`行使時`, `On exercise`], [`公司發行新股，籌得資金`, `New shares issued; the company raises money`], [`公司發行新股，籌得資金`, `New shares issued; the company raises money`], [`由現有股份交收，公司不受影響`, `Settled in existing shares; the company is unaffected`]]
          ]
        }]
      ]
    }
  ],
  quiz: [
    [`一家加拿大進口商三個月後要支付美元，現在訂立遠期合約鎖定匯率。它屬於哪一類使用者？`, `A Canadian importer that must pay US dollars in three months locks in the rate today with a forward. What kind of user is it?`,
      [[`投機者`, `A speculator`], [`對沖者`, `A hedger`], [`套利者`, `An arbitrageur`], [`做市商`, `A market maker`]], 1,
      `進口商本身已經面對匯率風險，遠期合約把這個風險抵銷，所以是對沖者。`,
      `The importer already faces currency risk and the forward offsets it, so it is a hedger.`],
    [`股價 47 元時，一張行使價 45 元的認沽期權：`, `With the share price at $47, a put option with a $45 strike is:`,
      [[`價外，內在價值為零`, `Out of the money, with zero intrinsic value`], [`價內，內在價值 2 元`, `In the money, with $2 of intrinsic value`], [`平價，內在價值 2 元`, `At the money, with $2 of intrinsic value`], [`價內，內在價值 47 元`, `In the money, with $47 of intrinsic value`]], 0,
      `認沽期權只有在股價低於行使價時才有內在價值。股價 47 元高於 45 元，所以屬價外，期權金全部是時間價值。`,
      `A put has intrinsic value only when the price is below the strike. At $47, above $45, it is out of the money and its whole premium is time value.`],
    [`股價 33 元，行使價 30 元的認購期權報價 4.20 元。它的時間價值是：`, `A stock is at $33 and a $30-strike call is quoted at $4.20. Its time value is:`,
      [[`3.00 元`, `$3.00`], [`4.20 元`, `$4.20`], [`7.20 元`, `$7.20`], [`1.20 元`, `$1.20`]], 3,
      `內在價值 = 33 − 30 = 3.00 元；時間價值 = 4.20 − 3.00 = 1.20 元。`,
      `Intrinsic value = 33 − 30 = $3.00; time value = 4.20 − 3.00 = $1.20.`],
    [`以下哪個期權策略的潛在虧損沒有上限？`, `Which option strategy has unlimited potential loss?`,
      [[`買入認購期權`, `Buying a call`], [`備兌認購期權`, `Writing a covered call`], [`沽出無備兌認購期權`, `Writing a naked call`], [`買入認沽期權`, `Buying a put`]], 2,
      `沽出無備兌認購期權的人沒有持有股票，股價上升多少，他就要以高價買入股票履約，虧損沒有上限。買入期權的最大虧損是期權金；備兌認購期權已持有股票作保障。`,
      `A naked call writer owns no shares and must buy them at whatever the price rises to in order to deliver, so the loss is unlimited. Option buyers can lose only the premium, and a covered call is backed by shares already held.`],
    [`投資者持有一批股票，想保護組合免受大跌影響，同時保留上升潛力。最直接的做法是：`, `An investor holding shares wants protection against a big drop while keeping the upside. The most direct approach is to:`,
      [[`沽出無備兌認購期權`, `Write naked calls`], [`買入保護性認沽期權`, `Buy protective puts`], [`沽出認沽期權`, `Write puts`], [`以保證金加倍買入`, `Double the holding on margin`]], 1,
      `保護性認沽期權像保險：股價跌穿行使價時，認沽期權的價值上升抵銷損失；股價上升時，只損失期權金，保留升幅。`,
      `A protective put works like insurance: if the price falls below the strike the put gains to offset the loss, and if the price rises only the premium is lost while the upside is kept.`],
    [`與遠期合約相比，期貨的主要特點是：`, `Compared with forwards, futures are distinguished by being:`,
      [[`在場外訂立，條款可以度身訂造`, `Agreed over the counter with tailored terms`], [`一般到期才結算盈虧`, `Usually settled only at maturity`], [`由雙方承擔對方違約的風險`, `Exposed to each side's default risk`], [`標準化、在交易所買賣並每日按市價計值`, `Standardised, exchange-traded and marked to market daily`]], 3,
      `期貨是交易所的標準化合約，由結算所擔保並每日按市價計值；其餘三項描述的都是遠期合約。`,
      `Futures are standardised exchange contracts guaranteed by a clearinghouse and marked to market daily; the other three describe forwards.`],
    [`一家公司進行供股：每四份認股權加 20 元可認購一股新股，附權股價 25 元。附權期間每份認股權的理論價值是：`, `A company's rights offering lets four rights plus $20 buy one new share; the cum-rights share price is $25. What is a right's theoretical value cum rights?`,
      [[`1.00 元`, `$1.00`], [`1.25 元`, `$1.25`], [`5.00 元`, `$5.00`], [`0.80 元`, `$0.80`]], 0,
      `附權價值 = (25 − 20) ÷ (4 + 1) = 1.00 元。1.25 元是錯誤地除以 4（除權的公式）；5.00 元是一股新股的折讓，要四份認股權才可認購。`,
      `Cum-rights value = (25 − 20) ÷ (4 + 1) = $1.00. $1.25 wrongly divides by 4 (the ex-rights formula); $5.00 is the discount on one new share, which takes four rights.`],
    [`以下哪項描述認股權證最準確？`, `Which statement best describes warrants?`,
      [[`由交易所設立，行使時以現有股份交收`, `Created by the exchange and settled in existing shares`], [`年期很短，認購價低於市價`, `Very short-lived, with a price below market`], [`由公司發行，年期較長，行使時公司發行新股`, `Issued by the company, long-dated, with new shares issued on exercise`], [`持有人有責任在到期時買入股份`, `Holders must buy the shares at expiry`]], 2,
      `認股權證由公司發行，年期往往數年，發行時行使價通常高於股價；行使時公司發行新股並收到資金。年期短、認購價低於市價的是認股權。`,
      `Warrants are issued by the company, often last years and usually have an exercise price above the share price at issue; on exercise the company issues new shares and receives money. Short-lived rights below market describe rights.`]
  ],
  terms: [
    [`衍生工具`, `Derivative`, `價值取決於標的資產價格或水平的合約，例如期權、期貨、遠期合約和掉期。`, `A contract whose value depends on an underlying asset, such as options, futures, forwards and swaps.`],
    [`對沖者`, `Hedger`, `已面對某種風險、用衍生工具抵銷這個風險的人或機構。`, `A person or firm using derivatives to offset a risk it already faces.`],
    [`認購期權`, `Call option`, `在期限內以行使價買入標的資產的權利。`, `The right to buy the underlying at the strike price within a set period.`],
    [`認沽期權`, `Put option`, `在期限內以行使價賣出標的資產的權利。`, `The right to sell the underlying at the strike price within a set period.`],
    [`期權金`, `Premium`, `期權買方為取得權利而付給沽出人的價格。`, `The price an option buyer pays the writer for the right.`],
    [`內在價值`, `Intrinsic value`, `立即行使期權可得的價值，最低為零。`, `What exercising an option immediately would be worth, never below zero.`],
    [`時間價值`, `Time value`, `期權金超出內在價值的部分，到期時降至零。`, `The part of an option's premium above intrinsic value, falling to zero at expiry.`],
    [`備兌認購期權`, `Covered call`, `持有股票並就同一股票沽出認購期權，以收取期權金。`, `Writing calls on shares one owns, to collect the premium.`],
    [`遠期合約`, `Forward contract`, `雙方約定在將來以今天訂定的價格交收資產的場外合約。`, `An OTC agreement to exchange an asset in future at a price set today.`],
    [`期貨`, `Futures contract`, `在交易所買賣、由結算所擔保並每日按市價計值的標準化遠期合約。`, `A standardised forward traded on an exchange, guaranteed by a clearinghouse and marked to market daily.`],
    [`按市價計值`, `Marking to market`, `每天按結算價計算期貨的盈虧並記入雙方戶口。`, `Settling futures gains and losses into both sides' accounts every day at the settlement price.`],
    [`加拿大衍生工具結算公司`, `Canadian Derivatives Clearing Corporation (CDCC)`, `為滿地可交易所的衍生工具交易擔任結算所的機構。`, `The clearinghouse for derivatives traded on the Montréal Exchange.`],
    [`供股`, `Rights offering`, `公司按持股比例向現有股東發出認股權，讓他們以折讓價認購新股。`, `An offer letting existing shareholders buy new shares at a discount, in proportion to their holdings.`],
    [`認股權證`, `Warrant`, `公司發行、讓持有人在較長期限內以行使價認購新股的權利。`, `A long-dated right issued by a company to buy its new shares at an exercise price.`]
  ]
});
