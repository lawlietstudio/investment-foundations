/* Course 2 · Module 3 — Investment Vehicles: Pooled Investments, ETFs, and Security Market Indices (original content) */
IF.addModule({
  id: 'c2m3',
  intro: [
    `很多投資者不是直接買股票和債券，而是透過基金間接投資。本單元比較直接和間接投資，介紹互惠基金、ETF 等集合投資工具，再看市場指數怎樣編製，以及追蹤指數的指數基金。`,
    `Many investors don't buy shares and bonds directly but invest through funds. This module compares direct and indirect investing, introduces pooled vehicles such as mutual funds and ETFs, then looks at how market indices are built and at the index funds that track them.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`直接與間接投資`, `Direct and indirect investments`],
      blocks: [
        ['p', `直接投資（direct investment）是投資者自己持有證券或資產，例如自己買入 100 股某銀行的股票，或者買入一個出租單位。間接投資（indirect investment）則是透過基金、退休計劃或保險產品等中介持有資產，投資者擁有的是中介的權益，而不是底層資產本身。`,
              `A direct investment means holding securities or assets yourself — buying 100 shares of a bank, say, or a rental flat. An indirect investment means holding assets through an intermediary such as a fund, a pension plan or an insurance product: you own a claim on the intermediary rather than the underlying assets.`],
        ['tbl', {
          head: [[``, ``], [`直接投資`, `Direct`], [`間接投資`, `Indirect`]],
          rows: [
            [[`控制權`, `Control`], [`自己決定買賣甚麼、何時買賣`, `You decide what to buy and sell, and when`], [`由管理人決定`, `The manager decides`]],
            [[`分散投資`, `Diversification`], [`資金不多時難以分散`, `Hard with a small amount of money`], [`一個單位已包含大量資產`, `One unit already holds many assets`]],
            [[`所需時間和知識`, `Time and knowledge`], [`要自己研究和監察`, `You do the research and monitoring`], [`由專業管理人負責`, `Professional managers do it`]],
            [[`成本`, `Cost`], [`交易佣金，但沒有管理費`, `Trading commissions but no management fee`], [`管理費和其他費用`, `Management and other fees`]],
            [[`透明度`, `Transparency`], [`清楚知道持有甚麼`, `You know exactly what you hold`], [`取決於產品的披露`, `Depends on the product's disclosure`]]
          ]
        }],
        ['p', `兩者沒有絕對的好壞。資金較少、時間不多的投資者，透過基金分散投資通常更合適；資金較多、想自行控制或有特定稅務需要的投資者，可能會選擇直接投資，或者結合兩者。`,
              `Neither is better in every case. Investors with modest sums and little time are usually better served by funds; those with more money who want control or have particular tax needs may invest directly, or mix the two.`],
        ['w', 'sort', {
          cats: [[`直接投資`, `Direct`], [`間接投資`, `Indirect`]],
          items: [
            { t: [`自己買入 200 股加拿大鐵路公司的股票`, `Buying 200 shares of a Canadian railway yourself`], c: 0, x: [`投資者直接持有股票。`, `The investor holds the shares directly.`] },
            { t: [`持有一個平衡型互惠基金`, `Holding a balanced mutual fund`], c: 1, x: [`投資者持有基金單位，底層資產由基金持有。`, `The investor holds fund units; the fund holds the assets.`] },
            { t: [`透過公司的退休計劃投資`, `Investing through an employer's pension plan`], c: 1, x: [`退休計劃代成員持有資產。`, `The plan holds assets on members' behalf.`] },
            { t: [`買入一個出租單位`, `Buying a rental flat`], c: 0, x: [`投資者直接擁有物業。`, `The investor owns the property directly.`] },
            { t: [`買入一隻追蹤 S&amp;P/TSX 60 指數的 ETF`, `Buying an ETF that tracks the S&amp;P/TSX 60`], c: 1, x: [`ETF 是集合投資工具，投資者持有的是基金單位。`, `An ETF is a pooled vehicle; you own fund units.`] },
            { t: [`認購政府債券並持有至到期`, `Buying a government bond and holding it to maturity`], c: 0, x: [`投資者直接持有債券。`, `The investor holds the bond directly.`] }
          ]
        }],
        ['key', `直接投資給予控制權和透明度，但需要時間、知識和足夠資金分散；間接投資提供分散和專業管理，代價是費用和較少控制權。`,
                `Direct investing gives control and transparency but needs time, knowledge and enough money to diversify; indirect investing offers diversification and professional management at the cost of fees and less control.`]
      ]
    },
    {
      id: 'l2',
      title: [`集合投資`, `Pooled investments`],
      blocks: [
        ['p', `集合投資（pooled investment）把很多投資者的資金匯集起來，由管理人按既定目標投資。投資者按投入的金額擁有基金的一部分，並按比例分享回報和承擔費用。按下面的按鈕比較幾種主要類型。`,
              `A pooled investment combines many investors' money and has a manager invest it toward a stated objective. Investors own a share of the pool in proportion to what they put in, sharing returns and costs pro rata. Use the buttons below to compare the main types.`],
        ['w', 'tabs', {
          tabs: [
            { t: [`開放式基金（互惠基金）`, `Open-end funds (mutual funds)`], body: [
              [`基金隨時按資產淨值（NAV）發行新單位和贖回單位，單位數量會隨認購和贖回而變。`, `The fund issues and redeems units at net asset value (NAV) on demand, so the number of units changes with subscriptions and redemptions.`],
              [`通常每日收市後計算一次 NAV，當日下單的投資者都以這個價格成交。`, `NAV is usually calculated once a day after the close, and all orders placed that day trade at that price.`]
            ], ex: [`你在下午 2 時下單贖回，成交價是當日收市後計算的 NAV。`, `You place a redemption at 2 p.m.; it is filled at the NAV calculated after that day's close.`] },
            { t: [`封閉式基金`, `Closed-end funds`], body: [
              [`基金發行固定數量的單位並在交易所上市；想買賣的投資者要在市場上與其他投資者交易。`, `The fund issues a fixed number of units that list on an exchange; investors buy and sell them from each other in the market.`],
              [`價格由市場供求決定，可以高於 NAV（溢價）或低於 NAV（折讓），而且差距可以持續很久。`, `The price is set by supply and demand and can sit above NAV (a premium) or below it (a discount), sometimes for a long time.`]
            ] },
            { t: [`交易所買賣基金（ETF）`, `Exchange-traded funds (ETFs)`], body: [
              [`ETF 在交易所全日買賣，大部分追蹤指數，費用通常很低。`, `ETFs trade on an exchange throughout the day; most track an index, usually at a low cost.`],
              [`ETF 的價格通常貼近 NAV，因為授權參與者（authorised participants）可以用一籃子證券申購新單位，或把單位贖回換取證券；價格一旦偏離，它們就會套利，把差距拉回。`, `ETF prices usually stay close to NAV because authorised participants can create new units in exchange for a basket of securities, or redeem units for the securities; whenever the price drifts, they arbitrage the gap away.`]
            ], ex: [`如果 ETF 的市價高於 NAV，授權參與者可以買入底層股票、換成新 ETF 單位，再在市場賣出賺取差價，賣出的壓力會把價格推回 NAV 附近。`, `If an ETF trades above NAV, an authorised participant can buy the underlying shares, exchange them for new ETF units and sell those in the market; the selling pushes the price back toward NAV.`] },
            { t: [`其他集合工具`, `Other pooled vehicles`], body: [
              [`目標日期基金（target-date fund）：按預定的退休年份，隨時間自動由股票轉向債券。`, `Target-date funds: shift automatically from shares to bonds as a set retirement year approaches.`],
              [`分隔基金（segregated fund）：保險公司發行的基金，附有到期和身故保證。`, `Segregated funds: funds issued by insurers, with maturity and death benefit guarantees.`],
              [`單位信託（unit investment trust）：持有固定組合、有到期日的投資信託。`, `Unit investment trusts: trusts that hold a fixed portfolio and have an end date.`]
            ] }
          ]
        }],
        ['f', [`NAV = (基金資產 − 負債) ÷ 已發行單位數目`, `NAV = (fund assets − liabilities) ÷ units outstanding`]],
        ['ex', `計算：每單位資產淨值`, `Worked example: NAV per unit`,
              `一個基金持有 5.2 億元的資產，負債 2,000 萬元，已發行 2,000 萬個單位。NAV = (5.2 億 − 0.2 億) ÷ 2,000 萬 = 每單位 25 元。`,
              `A fund holds $520 million of assets, has $20 million of liabilities and 20 million units outstanding. NAV = ($520m − $20m) ÷ 20m = $25 a unit.`],
        ['h3', `基金的費用`, `Fund costs`],
        ['p', `基金的持續費用通常以管理費用比率（management expense ratio, MER）表示，包括管理費和營運開支；部分基金另有認購或贖回時收取的銷售費。基金買賣證券的交易成本則不包括在 MER 內，而是直接影響回報。`,
              `A fund's ongoing costs are usually shown as the management expense ratio (MER), covering the management fee and operating expenses; some funds also charge sales fees when you buy or sell. The fund's own trading costs are not in the MER: they reduce returns directly.`],
        ['ca', `加拿大互惠基金的費用以 MER 披露。自 2022 年 6 月起，加拿大證券監管機構禁止遞延銷售收費（DSC），亦禁止基金公司向不提供建議的折扣經紀支付拖尾佣金（trailing commission）。分隔基金則由保險公司發行，屬保險產品。`,
              `Canadian mutual fund costs are disclosed as an MER. Since June 2022, Canadian securities regulators have banned deferred sales charges (DSCs) and stopped fund companies paying trailing commissions to order-execution-only (discount) dealers that give no advice. Segregated funds are issued by insurers and are insurance products.`],
        ['warn', `ETF 不一定低風險。槓桿和反向 ETF 每日重設，持有超過一天，表現可能與指數的倍數相差很遠；追蹤小眾或流動性差資產的 ETF，買賣差價也可能很大。`,
                 `ETFs are not automatically low-risk. Leveraged and inverse ETFs reset daily, so held for longer than a day their returns can stray far from the stated multiple of the index; ETFs on niche or illiquid assets can also have wide spreads.`],
        ['key', `集合投資包括開放式基金、封閉式基金和 ETF；開放式基金按 NAV 認購贖回，封閉式基金可溢價或折讓，ETF 靠申購贖回機制貼近 NAV。`,
                `Pooled vehicles include open-end funds, closed-end funds and ETFs: open-end funds trade at NAV, closed-end funds can trade at premiums or discounts, and ETFs stay near NAV through creation and redemption.`]
      ]
    },
    {
      id: 'l3',
      title: [`證券市場指數`, `Security market indices`],
      blocks: [
        ['p', `證券市場指數用一個數字代表一組證券的表現。它有幾個用途：反映市場走勢、作為衡量基金表現的基準（benchmark）、作為指數基金和 ETF 的追蹤對象，以及用於研究和資產配置。`,
              `A security market index uses a single number to represent the performance of a group of securities. It reflects how the market is moving, serves as a benchmark for judging funds, is what index funds and ETFs track, and is used in research and asset allocation.`],
        ['h3', `編製指數要決定甚麼？`, `Decisions in building an index`],
        ['ul', [
          `<b>目標市場</b>：例如加拿大大型股、環球債券。`,
          `<b>成分股</b>：選哪些證券，例如市值最大的 60 隻股票。`,
          `<b>加權方法</b>：每隻成分股佔多少比重。`,
          `<b>重組和再平衡</b>：多久檢討一次成分股和權重。`,
          `<b>價格指數還是總回報指數</b>：總回報指數假設股息再投資，長期回報明顯較高。`
        ], [
          `<b>Target market</b>: Canadian large caps, say, or global bonds.`,
          `<b>Constituents</b>: which securities are in, such as the 60 largest companies.`,
          `<b>Weighting</b>: how much each constituent counts.`,
          `<b>Reconstitution and rebalancing</b>: how often members and weights are reviewed.`,
          `<b>Price or total return</b>: a total return index assumes dividends are reinvested and shows clearly higher long-run returns.`
        ]],
        ['h3', `加權方法`, `Weighting methods`],
        ['tbl', {
          head: [[`方法`, `Method`], [`怎樣計算`, `How it works`], [`例子和特點`, `Examples and traits`]],
          rows: [
            [[`價格加權`, `Price-weighted`], [`按股價加權，股價越高比重越大。`, `Weights by share price: the higher the price, the bigger the weight.`], [`道瓊斯工業平均指數；拆股會改變比重。`, `The Dow Jones Industrial Average; a stock split changes the weights.`]],
            [[`市值加權`, `Market-cap weighted`], [`按市值（股價 × 股數）加權，通常只計自由流通的股份。`, `Weights by market value (price × shares), usually counting only freely tradable shares.`], [`S&amp;P 500、S&amp;P/TSX 綜合指數；大公司主導，自動跟隨市場。`, `The S&amp;P 500 and S&amp;P/TSX Composite; big companies dominate, and weights follow the market automatically.`]],
            [[`等權重`, `Equal-weighted`], [`每隻成分股比重相同。`, `Every constituent has the same weight.`], [`小公司比重較高，需要經常再平衡。`, `Smaller companies count more, and frequent rebalancing is needed.`]]
          ]
        }],
        ['p', `同樣的股價變動，用不同的加權方法會得出很不同的指數表現。在下面的例子中，三間公司的股價分別升 10%、跌 10% 和不變；改動期末價，看看三種指數的分別。`,
              `The same price moves can give very different index results under different weightings. Below, three companies' prices rise 10%, fall 10% and stay flat; change the end prices and compare the three indices.`],
        ['w', 'index', {
          stocks: [
            { n: [`甲公司`, `Company A`], s: 10, p0: 120, p1: 132 },
            { n: [`乙公司`, `Company B`], s: 200, p0: 30, p1: 27 },
            { n: [`丙公司`, `Company C`], s: 50, p0: 60, p1: 60 }
          ]
        }],
        ['p', `價格加權指數由高價的甲公司主導，所以上升；市值加權指數由市值最大的乙公司主導，所以下跌；等權重指數把三者看成一樣重要，結果是持平。`,
              `The price-weighted index is driven by high-priced Company A and rises; the cap-weighted index is driven by Company B, the largest by value, and falls; the equal-weighted index treats all three alike and is flat.`],
        ['ca', `S&amp;P/TSX 綜合指數是加拿大股市最常用的基準，金融和能源股的比重較高；S&amp;P/TSX 60 則包含 60 間大型公司，是不少加拿大 ETF 的追蹤對象。`,
              `The S&amp;P/TSX Composite is the most widely used benchmark for Canadian shares and is heavy in financials and energy; the S&amp;P/TSX 60 holds 60 large companies and is tracked by many Canadian ETFs.`],
        ['key', `指數的結果取決於成分股、加權方法和再平衡規則；市值加權最常見，價格加權受高價股影響，等權重則提高小公司的比重。`,
                `An index's result depends on its constituents, weighting and rebalancing rules; cap weighting is most common, price weighting is swayed by high-priced stocks, and equal weighting boosts smaller companies.`]
      ]
    },
    {
      id: 'l4',
      title: [`指數基金`, `Index funds`],
      blocks: [
        ['p', `指數基金（index fund）的目標是複製某個指數的表現，而不是跑贏它。可以是互惠基金，也可以是 ETF。`,
              `An index fund aims to match an index's performance, not beat it. It can be a mutual fund or an ETF.`],
        ['h3', `三種複製方法`, `Three ways to replicate`],
        ['ul', [
          `<b>完全複製</b>（full replication）：按指數權重買入所有成分股，最貼近指數，適合成分股不多、流動性好的指數。`,
          `<b>抽樣複製</b>（sampling）：只買入有代表性的部分成分股，適合成分股很多或部分流動性差的指數，例如環球債券指數。`,
          `<b>合成複製</b>（synthetic replication）：用衍生工具，例如總回報掉期，向交易對手換取指數的回報。`
        ], [
          `<b>Full replication</b>: buying every constituent at its index weight — the closest match, suited to indices with fewer, liquid members.`,
          `<b>Sampling</b>: buying a representative subset, suited to indices with many or illiquid members, such as global bond indices.`,
          `<b>Synthetic replication</b>: using derivatives, such as a total return swap, to receive the index return from a counterparty.`
        ]],
        ['p', `合成複製用的總回報掉期，正是<a href="extras/trs.html">延伸專題「TRS 由淺入深」</a>介紹的工具：基金收取指數的總回報，並向交易對手支付融資成本。`,
              `The total return swap used in synthetic replication is the instrument covered in the <a href="extras/trs.html">extra topic on total return swaps</a>: the fund receives the index's total return and pays the counterparty a funding cost.`],
        ['h3', `追蹤誤差`, `Tracking error`],
        ['p', `基金回報與指數回報之間的差異，稱為追蹤差異；這個差異的波動程度稱為追蹤誤差（tracking error）。來源包括管理費、現金拖累（基金要保留少量現金應付贖回）、抽樣、再平衡時的交易成本，以及股息的時間差和預扣稅。`,
              `The gap between a fund's return and its index is the tracking difference; how much that gap varies is the tracking error. Sources include fees, cash drag (a fund keeps some cash for redemptions), sampling, trading costs when rebalancing, and dividend timing and withholding tax.`],
        ['ex', `例子：追蹤差異從哪裏來？`, `Example: where the tracking difference comes from`,
              `某年指數回報 8.0%，基金回報 7.8%。0.2% 的差距中，約 0.1% 來自管理費，其餘來自現金拖累和再平衡時的交易成本。`,
              `In one year an index returns 8.0% and the fund 7.8%. About 0.1% of the 0.2% gap is the management fee; the rest comes from cash drag and rebalancing costs.`],
        ['h3', `優點和局限`, `Strengths and limits`],
        ['p', `指數基金的優點是成本低、分散、透明，而且周轉率低。局限是它沒有下跌保護：大市下跌時，指數基金會跟着下跌；市值加權指數亦可能過度集中於少數大型或估值偏高的股票。`,
              `Index funds are cheap, diversified, transparent and low-turnover. Their limits: they offer no downside protection and fall with the market, and cap-weighted indices can become concentrated in a few large or richly valued stocks.`],
        ['p', `主動與被動之爭一直存在。S&amp;P Dow Jones Indices 的 SPIVA 報告長期發現，扣除費用後，大部分主動管理基金在較長時間內跑輸其基準指數，這是指數基金越來越受歡迎的主要原因之一。`,
              `The active versus passive debate continues. S&amp;P Dow Jones Indices' SPIVA reports have long found that, after fees, most actively managed funds lag their benchmarks over longer periods — one of the main reasons index funds keep growing.`],
        ['key', `指數基金以完全複製、抽樣或合成方式追蹤指數；費用和現金拖累等因素造成追蹤誤差；成本低是它最大的優勢。`,
                `Index funds track an index by full replication, sampling or synthetic means; fees, cash drag and other factors cause tracking error; low cost is their biggest advantage.`]
      ]
    }
  ],
  quiz: [
    [`自己買入 200 股鐵路公司的股票屬於？`, `Buying 200 railway shares yourself is…`,
      [[`直接投資`, `a direct investment`], [`間接投資`, `an indirect investment`], [`衍生工具投資`, `a derivative investment`]], 0,
      `投資者自己直接持有股票。`, `The investor holds the shares directly.`],
    [`開放式基金的單位以甚麼價格認購和贖回？`, `At what price are open-end fund units bought and redeemed?`,
      [[`市場供求決定的價格`, `A price set by supply and demand`], [`資產淨值（NAV）`, `Net asset value (NAV)`], [`招股價`, `The IPO price`]], 1,
      `開放式基金按每日計算的 NAV 發行和贖回單位。`, `Open-end funds issue and redeem units at the daily NAV.`],
    [`封閉式基金的市價可以……`, `A closed-end fund's market price can be…`,
      [[`只等於 NAV`, `only equal to NAV`], [`只高於 NAV`, `only above NAV`], [`高於或低於 NAV`, `above or below NAV`]], 2,
      `封閉式基金的價格由市場決定，可以溢價或折讓。`, `Its price is set in the market and can be at a premium or a discount.`],
    [`甚麼機制令 ETF 的價格貼近 NAV？`, `What keeps an ETF's price close to NAV?`,
      [[`授權參與者的申購和贖回套利`, `Creation and redemption by authorised participants`], [`中央銀行在市場買賣 ETF 干預`, `Central banks buying and selling ETF units`], [`交易所每天直接訂定成交價`, `The exchange fixing the trading price each day`]], 0,
      `價格偏離 NAV 時，授權參與者會申購或贖回單位套利，把差距拉回。`, `When the price drifts from NAV, authorised participants create or redeem units and close the gap.`],
    [`道瓊斯工業平均指數採用哪種加權方法？`, `How is the Dow Jones Industrial Average weighted?`,
      [[`市值加權`, `By market value`], [`價格加權`, `By price`], [`等權重`, `Equally`]], 1,
      `道指按股價加權，高價股的影響較大。`, `The Dow is price-weighted, so high-priced stocks matter more.`],
    [`在市值加權指數中，哪一隻股票的影響最大？`, `In a cap-weighted index, which stock matters most?`,
      [[`股價最高的`, `The one with the highest price`], [`股數最多的`, `The one with the most shares`], [`市值最大的`, `The one with the largest market value`]], 2,
      `市值 = 股價 × 股數，市值最大的公司比重最高。`, `Market value is price × shares, and the largest company carries the most weight.`],
    [`以下哪一項不是追蹤誤差的來源？`, `Which is not a source of tracking error?`,
      [[`指數公司的名字`, `The index provider's name`], [`管理費`, `The management fee`], [`現金拖累`, `Cash drag`]], 0,
      `管理費、現金拖累、抽樣和交易成本都會造成追蹤誤差；指數公司的名字則與此無關。`, `Fees, cash drag, sampling and trading costs cause tracking error; the provider's name has nothing to do with it.`],
    [`用總回報掉期追蹤指數的方法叫做？`, `Tracking an index with a total return swap is called…`,
      [[`完全複製`, `full replication`], [`合成複製`, `synthetic replication`], [`抽樣複製`, `sampling`]], 1,
      `合成複製用衍生工具向交易對手換取指數回報。`, `Synthetic replication uses derivatives to receive the index return from a counterparty.`]
  ],
  terms: [
    [`直接投資`, `Direct investment`, `投資者自己持有證券或資產。`, `Holding securities or assets yourself.`],
    [`間接投資`, `Indirect investment`, `透過基金等中介持有資產。`, `Holding assets through an intermediary such as a fund.`],
    [`集合投資`, `Pooled investment`, `匯集多名投資者資金、由管理人投資的工具。`, `A vehicle that combines many investors' money under a manager.`],
    [`開放式基金`, `Open-end fund`, `按資產淨值隨時發行和贖回單位的基金。`, `A fund that issues and redeems units at NAV on demand.`],
    [`封閉式基金`, `Closed-end fund`, `單位數量固定、在交易所買賣的基金。`, `A fund with a fixed number of units that trade on an exchange.`],
    [`交易所買賣基金`, `Exchange-traded fund (ETF)`, `在交易所全日買賣的基金，大多追蹤指數。`, `A fund traded on an exchange all day, usually tracking an index.`],
    [`授權參與者`, `Authorised participant`, `可以向 ETF 申購和贖回單位的機構。`, `A firm allowed to create and redeem ETF units.`],
    [`管理費用比率`, `Management expense ratio (MER)`, `基金每年的管理費和營運開支佔資產的比例。`, `A fund's yearly management fee and operating costs as a share of assets.`],
    [`價格加權指數`, `Price-weighted index`, `按成分股股價加權的指數。`, `An index weighted by its members' share prices.`],
    [`市值加權指數`, `Market-cap-weighted index`, `按成分股市值加權的指數。`, `An index weighted by its members' market values.`],
    [`等權重指數`, `Equal-weighted index`, `每隻成分股比重相同的指數。`, `An index giving every member the same weight.`],
    [`總回報指數`, `Total return index`, `假設股息再投資的指數。`, `An index that assumes dividends are reinvested.`],
    [`再平衡`, `Rebalancing`, `把組合或指數的權重調回目標水平。`, `Resetting a portfolio's or index's weights to targets.`],
    [`追蹤誤差`, `Tracking error`, `基金與指數回報差異的波動程度。`, `How much a fund's return differences from its index vary.`],
    [`合成複製`, `Synthetic replication`, `用衍生工具取得指數回報的追蹤方法。`, `Tracking an index by receiving its return through derivatives.`]
  ]
});
