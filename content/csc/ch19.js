/* CSC · Section 7 · Chapter 19 — Exchange-traded funds (original content) */
IF.addModule({
  id: 'ch19',
  intro: [
    `交易所買賣基金（ETF）結合了互惠基金的分散投資和股票的交易方式，近年在加拿大增長得很快。本章介紹 ETF 的結構和增設贖回機制、主要的種類（包括槓桿、反向和加密資產 ETF），以及 ETF 與互惠基金在成本、稅務和風險上的分別。`,
    `Exchange-traded funds (ETFs) combine a mutual fund's diversification with a stock's way of trading, and have grown quickly in Canada. This chapter covers how ETFs are built and how creation and redemption work, the main types (including leveraged, inverse and crypto-asset ETFs), and how ETFs differ from mutual funds in cost, tax and risk.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`ETF 的結構`, `How ETFs are built`],
      blocks: [
        ['p', `<b>ETF</b> 是在交易所上市的投資基金。與互惠基金一樣，它持有一籃子證券；但投資者是在交易時段內透過經紀，按<b>市價</b>與其他投資者買賣單位，而不是每日一次按 NAV 向基金認購或贖回。加拿大的 ETF 大多屬於 NI 81-102 下的互惠基金，要遵守相同的投資限制，並提供 <b>ETF 概覽</b>（ETF Facts）。世界上第一隻 ETF 是 1990 年在多倫多證券交易所上市的指數產品。`,
              `An <b>ETF</b> is an investment fund listed on an exchange. Like a mutual fund it holds a basket of securities, but investors trade its units with each other through a broker at <b>market prices</b> during the trading day, rather than buying from or redeeming with the fund once a day at NAV. Most Canadian ETFs are mutual funds under NI 81-102, follow the same investment restrictions and provide an <b>ETF Facts</b> document. The world's first ETF was an index product listed on the Toronto Stock Exchange in 1990.`],
        ['h3', `增設和贖回`, `Creation and redemption`],
        ['p', `ETF 的單位由<b>指定經紀商</b>（designated broker）和其他交易商在一級市場增設或贖回：增設時，交易商把一籃子相應的證券（或現金）交給 ETF，換取一大批（例如 50,000 個）新單位；贖回時則相反。如果 ETF 的市價明顯高於 NAV，交易商可以買入成分股、增設單位並在市場賣出，賺取差價；市價低於 NAV 時則買入單位、贖回換取成分股。這種<b>套利機制</b>令 ETF 的市價通常貼近 NAV。`,
              `ETF units are created and redeemed in the primary market by <b>designated brokers</b> and other dealers: to create, a dealer delivers a basket of the underlying securities (or cash) to the ETF in exchange for a large block of new units, say 50,000; redemption works in reverse. If the market price rises well above NAV, dealers can buy the underlying shares, create units and sell them in the market; if it falls below NAV, they buy units and redeem them for the shares. This <b>arbitrage</b> usually keeps the price close to NAV.`],
        ['w', 'etfcost', { title: [`ETF 的溢價、折讓和交易成本`, `An ETF's premium, discount and trading costs`], nav: 25.00, bid: 24.98, ask: 25.03, amt: 20000, mer: 0.20, years: 5 }],
        ['ul', [`<b>ETF 概覽</b>一般在購買後兩天內寄給投資者，說明 ETF 的投資、風險、表現、費用和交易資料（例如平均買賣差價和溢價折讓）。`,
                `ETF 可以用<b>限價盤</b>買賣，避免在開市、收市或市況波動時以不理想的價格成交；成交量低的 ETF 尤其要注意。`,
                `ETF 亦可以沽空和以保證金買入，部分有上市期權。`],
               [`<b>ETF Facts</b> is usually sent within two days of purchase and covers the ETF's holdings, risk, performance, costs and trading information such as average bid-ask spread and premium or discount.`,
                `ETFs can be traded with <b>limit orders</b> to avoid poor fills at the open, the close or in volatile markets, which matters most for thinly traded ETFs.`,
                `ETFs can also be sold short and bought on margin, and some have listed options.`]]
      ]
    },
    {
      id: 'l2',
      title: [`ETF 的種類`, `Types of ETFs`],
      blocks: [
        ['tbl', {
          head: [[`種類`, `Type`], [`特點`, `Features`]],
          rows: [
            [[`廣泛市場指數 ETF`, `Broad market index ETFs`], [`追蹤 S&amp;P/TSX 綜合指數、S&amp;P 500 或環球指數，收費很低`, `Track the S&amp;P/TSX Composite, the S&amp;P 500 or global indexes at very low cost`]],
            [[`行業和主題 ETF`, `Sector and thematic ETFs`], [`集中於銀行、能源、科技或某個主題`, `Concentrate on banks, energy, technology or a theme`]],
            [[`定息 ETF`, `Fixed income ETFs`], [`政府、公司、高收益或特定年期的債券`, `Government, corporate, high-yield or target-maturity bonds`]],
            [[`資產配置 ETF`, `Asset allocation ETFs`], [`一隻 ETF 內持有多隻股票和債券 ETF，例如 80/20 或 60/40，一站式分散`, `One ETF holding several equity and bond ETFs, such as 80/20 or 60/40: one-stop diversification`]],
            [[`主動式 ETF`, `Active ETFs`], [`由經理主動選股，在加拿大十分普遍`, `Managers choose the holdings; very common in Canada`]],
            [[`策略指數（smart beta）ETF`, `Smart beta (factor) ETFs`], [`按價值、低波幅、質素或股息等因素選股或加權，而不是按市值`, `Select or weight by factors such as value, low volatility, quality or dividends instead of market cap`]],
            [[`貨幣對沖 ETF`, `Currency-hedged ETFs`], [`持有外國資產並對沖匯率，減少加元變動的影響`, `Hold foreign assets but hedge the currency, reducing the effect of the loonie`]],
            [[`商品 ETF`, `Commodity ETFs`], [`持有實物（例如黃金）或商品期貨`, `Hold physical commodities such as gold, or futures`]]
          ]
        }],
        ['h3', `槓桿和反向 ETF`, `Leveraged and inverse ETFs`],
        ['p', `<b>槓桿 ETF</b> 追求指數<b>單日</b>回報的倍數（例如兩倍），<b>反向 ETF</b> 追求單日回報的相反（例如 −1 倍）。它們利用衍生工具每日重設倍數，在加拿大一般屬<b>另類互惠基金</b>。由於每日重設，持有多於一日的累積回報會與「指數累積回報乘以倍數」不同，在反覆的市況中往往會蝕耗價值，所以只適合了解這種風險、並密切監察持倉的短線投資者。`,
              `<b>Leveraged ETFs</b> aim for a multiple of an index's <b>daily</b> return, such as two times; <b>inverse ETFs</b> aim for the opposite, such as −1 times. They reset daily using derivatives and in Canada are generally <b>alternative mutual funds</b>. Because of the daily reset, returns over longer periods differ from the multiple times the index's cumulative return and tend to erode in choppy markets, so they suit only short-term investors who understand this and watch their positions closely.`],
        ['w', 'levetf', { title: [`每日重設的影響`, `The effect of the daily reset`], lev: 2, path: [5, -6, 4, -5, 6, -4] }],
        ['h3', `加密資產 ETF`, `Crypto-asset ETFs`],
        ['p', `加拿大在 2021 年批准了首批直接持有比特幣的 ETF。CSA 修訂 NI 81-102 的規定自 2025 年 7 月 16 日起生效：只有另類互惠基金和非贖回投資基金可以直接持有加密資產，而且加密資產要符合指定條件（例如可替代並有受規管的期貨在交易所買賣），託管人要把私人密鑰存放在離線的「冷錢包」。其他一般互惠基金只可以透過這些基金間接投資。`,
              `Canada approved the first ETFs holding bitcoin directly in 2021. CSA amendments to NI 81-102 in force since July 16, 2025 allow only alternative mutual funds and non-redeemable investment funds to hold crypto assets directly; the crypto assets must meet set conditions (such as being fungible with regulated futures traded on an exchange), and custodians must keep private keys in offline "cold" storage. Conventional mutual funds can invest only indirectly, through such funds.`],
        ['warn', `加密資產 ETF 的價格波動可以極大，亦沒有現金流可以估值。顧問要確保這類產品符合客戶的風險承受能力和投資知識，並留意集中度。`,
                 `Crypto-asset ETFs can be extremely volatile and have no cash flows to value. Advisors must make sure such products fit the client's risk tolerance and knowledge, and watch concentration.`]
      ]
    },
    {
      id: 'l3',
      title: [`ETF 與互惠基金的比較`, `ETFs compared with mutual funds`],
      blocks: [
        ['tbl', {
          head: [``, [`ETF`, `ETF`], [`互惠基金`, `Mutual fund`]],
          rows: [
            [[`買賣方式`, `How it trades`], [`交易時段內按市價在交易所買賣`, `On an exchange at market prices during the day`], [`每日一次按 NAVPS 向基金認購或贖回`, `With the fund once a day at NAVPS`]],
            [[`成本`, `Costs`], [`MER 一般較低；買賣要付佣金和買賣差價`, `Usually lower MERs; pay commissions and the bid-ask spread`], [`MER 一般較高（A 系列含持續佣金）；通常沒有交易佣金`, `Usually higher MERs (Series A includes trailers); often no trading commission`]],
            [[`定期供款`, `Regular contributions`], [`部分經紀提供，但碎股和佣金可能不便`, `Some brokers offer it, though odd lots and commissions can be awkward`], [`預授權供款計劃十分方便`, `Pre-authorized plans are easy`]],
            [[`透明度`, `Transparency`], [`大多每日公布持股`, `Most publish holdings daily`], [`一般每季公布`, `Usually quarterly`]],
            [[`稅務效率`, `Tax efficiency`], [`指數 ETF 換手率低，實物贖回可減少變現盈利，一般較高`, `Index ETFs have low turnover, and in-kind redemptions reduce realized gains: usually higher`], [`主動式基金換手率較高，可能有較多分派`, `Active funds turn over more and may distribute more`]]
          ]
        }],
        ['h3', `ETF 的風險`, `Risks of ETFs`],
        ['ul', [`<b>追蹤誤差</b>：因為費用、現金持有、抽樣複製和交易成本，ETF 的回報與指數有差距。`,
                `<b>流動性和溢價折讓</b>：ETF 的流動性最終取決於成分證券；在市況緊張時，債券或小型股 ETF 的市價可能明顯偏離 NAV。`,
                `<b>市場和集中風險</b>：指數下跌，ETF 也會下跌；行業和主題 ETF 的集中度很高。`,
                `<b>交易對手風險</b>：部分 ETF 以掉期合成指數回報，要依賴掉期對手履約。`],
               [`<b>Tracking error</b>: fees, cash holdings, sampling and trading costs make returns differ from the index.`,
                `<b>Liquidity and premiums or discounts</b>: an ETF is ultimately only as liquid as its holdings; in stressed markets bond or small-cap ETFs may trade well away from NAV.`,
                `<b>Market and concentration risk</b>: when the index falls, so does the ETF; sector and thematic ETFs are highly concentrated.`,
                `<b>Counterparty risk</b>: some ETFs deliver index returns through swaps and depend on the swap counterparty.`]],
        ['key', `ETF 不等於「被動」或「低風險」：它只是一種基金的包裝方式。評估一隻 ETF 時，要像評估互惠基金一樣看它的投資目標、持股、費用、流動性和風險，再看交易的成本。`,
                `"ETF" does not mean passive or low risk: it is just a way of packaging a fund. Judge an ETF as you would a mutual fund, by its objective, holdings, costs, liquidity and risk, then add trading costs.`]
      ]
    }
  ],
  quiz: [
    [`ETF 與傳統互惠基金最主要的分別是：`, `The main difference between an ETF and a conventional mutual fund is that an ETF:`,
      [[`ETF 按規定不可以持有任何股票`, `Is not permitted to hold any shares at all`], [`ETF 在交易時段內按市價買賣`, `Trades on an exchange at market prices`], [`ETF 完全不受證券法例規管`, `Falls entirely outside securities law`], [`ETF 保證投資者不會損失本金`, `Guarantees investors cannot lose principal`]], 1,
      `ETF 在交易所上市，投資者在交易時段內按市價互相買賣；互惠基金則每日一次按 NAVPS 向基金認購或贖回。`,
      `ETFs are listed and trade between investors at market prices during the day; mutual funds deal with the fund once a day at NAVPS.`],
    [`甚麼機制令 ETF 的市價通常貼近資產淨值？`, `What mechanism usually keeps an ETF's price close to its NAV?`,
      [[`交易所每日收市後把價格調整至 NAV`, `The exchange resets the price to NAV each night`], [`指定經紀商和交易商的增設和贖回套利`, `Dealers' creation and redemption arbitrage`], [`基金經理承諾以 NAV 回購所有單位`, `The manager buys back every unit at NAV`], [`監管機構為 ETF 的市價設定上下限`, `Regulators set a price band around NAV`]], 1,
      `市價高於 NAV 時，交易商增設單位賣出；低於 NAV 時買入單位贖回。這種套利令差距收窄。`,
      `When the price is above NAV dealers create and sell units; below it they buy and redeem, narrowing the gap.`],
    [`一隻 ETF 的 NAV 是 30.00 元，市場中間價是 30.15 元。它正以：`, `An ETF's NAV is $30.00 and its mid-market price is $30.15. It is trading at:`,
      [[`0.5% 的溢價`, `A 0.5% premium`], [`0.5% 的折讓`, `A 0.5% discount`], [`1.5% 的溢價`, `A 1.5% premium`], [`與 NAV 相同的價格`, `Exactly NAV`]], 0,
      `溢價 = 30.15 ÷ 30.00 − 1 = 0.5%。市價高於 NAV 是溢價。`,
      `Premium = 30.15 ÷ 30.00 − 1 = 0.5%; a price above NAV is a premium.`],
    [`一隻兩倍槓桿 ETF 追蹤的指數第一日升 10%，第二日跌 9.09%，兩日後指數回到原位。這隻 ETF 兩日的累積回報大約是：`, `A 2× leveraged ETF's index rises 10% on day one and falls 9.09% on day two, ending flat. The ETF's two-day return is about:`,
      [[`0%`, `0%`], [`+2%`, `+2%`], [`−1.8%`, `−1.8%`], [`−9.1%`, `−9.1%`]], 2,
      `ETF 第一日升 20%，第二日跌 18.18%：1.20 × 0.8182 ≈ 0.982，即約 −1.8%。每日重設令反覆市況中的槓桿 ETF 蝕耗價值。`,
      `The ETF gains 20%, then loses 18.18%: 1.20 × 0.8182 ≈ 0.982, about −1.8%. Daily resets make leveraged ETFs erode in choppy markets.`],
    [`根據 2025 年 7 月生效的 NI 81-102 修訂，以下哪一類基金可以直接持有加密資產？`, `Under the NI 81-102 amendments in force since July 2025, which funds may hold crypto assets directly?`,
      [[`所有一般的互惠基金`, `Any conventional mutual fund`], [`另類互惠基金和非贖回基金`, `Alternative and non-redeemable funds`], [`只有加元貨幣市場基金`, `Only Canadian money market funds`], [`任何公開發售的基金都不可以`, `No publicly offered fund at all`]], 1,
      `只有另類互惠基金和非贖回投資基金可以直接持有符合條件的加密資產，而且要以冷錢包託管。一般互惠基金只可以透過這些基金間接投資。`,
      `Only alternative mutual funds and non-redeemable funds may hold qualifying crypto assets directly, kept in cold storage; conventional funds can invest only indirectly.`],
    [`以下哪一項是 ETF 相對於 A 系列互惠基金常見的優點？`, `Which is a common advantage of ETFs over Series A mutual funds?`,
      [[`買賣時沒有任何交易成本`, `No trading costs of any kind`], [`保證每年跑贏追蹤的指數`, `Beating its index every year`], [`MER 較低，持股較透明`, `Lower MERs and clearer holdings`], [`完全不受市場風險影響`, `Complete immunity to market risk`]], 2,
      `ETF 的 MER 一般較低、大多每日公布持股；但買賣要付佣金和差價，亦同樣有市場風險。`,
      `ETFs usually have lower MERs and publish holdings daily, but trading costs commissions and spreads, and they carry market risk.`],
    [`ETF 的回報與它追蹤的指數有差距，這稱為：`, `The gap between an ETF's return and its index's return is called:`,
      [[`追蹤誤差`, `Tracking error`], [`買賣差價`, `The bid-ask spread`], [`溢價`, `A premium`], [`下滑路徑`, `A glide path`]], 0,
      `追蹤誤差來自費用、現金、抽樣複製和交易成本等因素。`,
      `Tracking error comes from fees, cash, sampling and trading costs.`],
    [`一位客戶想長期持有一隻反向 ETF，作為組合的「下跌保險」。顧問應該怎樣回應？`, `A client wants to hold an inverse ETF for years as "downside insurance". How should the advisor respond?`,
      [[`支持，因為反向 ETF 最適合長期持有作保險`, `Agree, since inverse ETFs are built to be held for years`], [`說明每日重設的影響，並考慮其他對沖方法`, `Explain the daily reset and consider other hedges`], [`建議他改為長期持有兩倍槓桿 ETF`, `Suggest holding a 2× leveraged ETF for years instead`], [`告訴客戶反向 ETF 保證不會出現虧損`, `Tell the client inverse ETFs cannot lose money`]], 1,
      `反向和槓桿 ETF 只追求單日回報的倍數，長期持有的結果難以預測；顧問要確保客戶明白風險，並考慮例如減少股票比重或買入認沽期權等方法。`,
      `Inverse and leveraged ETFs target only one day's multiple, so long-run results are unpredictable; the advisor should make sure the client understands and consider alternatives such as cutting equity weight or buying puts.`]
  ],
  terms: [
    [`交易所買賣基金`, `Exchange-traded fund (ETF)`, `在交易所上市、按市價買賣的投資基金。`, `An investment fund listed on an exchange and traded at market prices.`],
    [`指定經紀商`, `Designated broker`, `與 ETF 經理簽約、負責增設和贖回單位及維持市場的交易商。`, `A dealer contracted to create and redeem an ETF's units and support its market.`],
    [`增設和贖回`, `Creation and redemption`, `交易商以一籃子證券換取 ETF 單位、或以單位換回證券的程序。`, `Dealers exchanging a basket of securities for ETF units, or units back for securities.`],
    [`ETF 概覽`, `ETF Facts`, `以淺白語言說明 ETF 內容、風險、費用和交易資料的短文件。`, `A short plain-language document on an ETF's holdings, risk, costs and trading.`],
    [`溢價和折讓`, `Premium and discount`, `ETF 市價高於或低於每單位資產淨值的幅度。`, `How far an ETF's price sits above or below NAV per unit.`],
    [`槓桿 ETF`, `Leveraged ETF`, `追求指數單日回報倍數、每日重設的 ETF。`, `An ETF seeking a multiple of an index's daily return, reset daily.`],
    [`反向 ETF`, `Inverse ETF`, `追求指數單日回報相反方向的 ETF。`, `An ETF seeking the opposite of an index's daily return.`],
    [`資產配置 ETF`, `Asset allocation ETF`, `在一隻 ETF 內持有多隻股票和債券 ETF 的一站式產品。`, `A one-ticket ETF holding several equity and bond ETFs.`],
    [`策略指數 ETF`, `Smart beta ETF`, `按市值以外的因素選股或加權的 ETF。`, `An ETF selecting or weighting by factors other than market cap.`],
    [`追蹤誤差`, `Tracking error`, `ETF 回報與指數回報的差距。`, `The gap between an ETF's return and its index's.`],
    [`冷錢包`, `Cold storage`, `把加密資產私人密鑰存放在離線環境的保管方式。`, `Keeping crypto-asset private keys offline.`]
  ]
});
