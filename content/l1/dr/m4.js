/* CFA Level I · Derivatives · LM4 — Arbitrage, Replication, and the Cost of Carry in Pricing Derivatives (original content) */
IF.addModule({
  id: 'dr4',
  intro: [
    `衍生工具的定價不靠預測未來價格，而是靠「無套利」：如果一個由標的資產和無風險借貸組成的組合，可以複製衍生工具的收益，兩者的價格就必須相同。本單元說明套利和一價定律、複製的原理，再解釋現貨價格、預期未來價格和持有成本之間的關係。`,
    `Derivatives are priced not by forecasting future prices but by "no arbitrage": if a portfolio of the underlying and risk-free borrowing or lending can replicate a derivative's payoff, the two must cost the same. This module explains arbitrage and the law of one price, how replication works, and how the spot price, the expected future price and the cost of carry relate.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`套利和一價定律`, `Arbitrage and the law of one price`],
      blocks: [
        ['p', `套利（arbitrage）是不用承擔風險、不用投入淨資金，就可以鎖定利潤的交易。一價定律（law of one price）指出：未來現金流完全相同的兩項資產或組合，今天的價格必須相同。如果價格不同，套利者會買入較便宜的一項、沽出較貴的一項，鎖定差價；大量套利交易會推動價格回到一致，所以在有效率的市場，明顯的套利機會很快消失。衍生工具定價的基礎，正是假設不存在套利機會。`,
              `Arbitrage is a trade that locks in a profit with no risk and no net investment. The law of one price says that two assets or portfolios with identical future cash flows must have the same price today. If their prices differ, arbitrageurs buy the cheaper and sell the dearer, locking in the difference; heavy arbitrage pushes the prices back together, so in efficient markets obvious opportunities vanish quickly. Derivative pricing rests on assuming that no such opportunities exist.`],
        ['ex', `例子：一項定價錯誤的無風險資產`, `Example: a mispriced riskless asset`,
              `無風險利率 4%。一項資產一年後一定支付 105，合理價格應是 105 ÷ 1.04 = 100.96。如果它的市價只有 100：套利者以 4% 借入 100 買入資產，一年後收到 105，償還借款 104，鎖定 1 元利潤，期間沒有投入自己的資金，亦沒有風險。買盤會把價格推高，直至接近 100.96。`,
              `The risk-free rate is 4%. An asset that will surely pay 105 in a year should cost 105 ÷ 1.04 = 100.96. If it trades at only 100, an arbitrageur borrows 100 at 4% to buy it, receives 105 in a year and repays 104, locking in a profit of 1 with no money of their own and no risk. The buying pushes the price up toward 100.96.`],
        ['p', `現實中的套利有限制：交易成本、沽空的限制、融資和資本的限制，以及看似無風險的交易其實仍有對手方或執行風險。這些限制令價格可以在一個小範圍內偏離理論價值。`,
              `Real-world arbitrage has limits: trading costs, restrictions on short selling, funding and capital constraints, and trades that look riskless but still carry counterparty or execution risk. These limits let prices stray from theoretical values within a small band.`],
        ['key', `套利是無風險、無淨投資而鎖定利潤的交易。一價定律要求未來現金流相同的資產價格相同，否則買入便宜的、沽出昂貴的就可以套利。衍生工具以無套利原則定價；交易成本和沽空限制令價格可以在小範圍內偏離。`,
                `Arbitrage locks in profit with no risk and no net investment. The law of one price requires assets with identical future cash flows to have the same price; otherwise buying the cheap one and selling the dear one is an arbitrage. Derivatives are priced on no-arbitrage; costs and short-sale limits let prices stray within a small band.`]
      ]
    },
    {
      id: 'l2',
      title: [`複製`, `Replication`],
      blocks: [
        ['p', `複製（replication）是以標的資產和無風險借貸組成一個組合，令它的收益與衍生工具完全相同。按一價定律，衍生工具的價格就等於複製組合的成本。以沒有收入和持有成本的資產為例，有以下三個等式：`,
              `Replication builds a portfolio of the underlying and risk-free borrowing or lending whose payoff exactly matches a derivative's. By the law of one price, the derivative's price then equals the cost of the replicating portfolio. For an asset with no income or carrying costs, three equivalences follow:`],
        ['tbl', {
          head: [[`組合`, `Portfolio`], [`相當於`, `Equivalent to`]],
          rows: [
            [[`買入資產 + 沽出遠期`, `Long asset + short forward`], [`無風險債券（到期一定收到 F<sub>0</sub>）`, `A risk-free bond (surely receives F<sub>0</sub> at expiry)`]],
            [[`買入資產 + 借入 S<sub>0</sub>`, `Long asset + borrow S<sub>0</sub>`], [`買入遠期`, `A long forward`]],
            [[`沽空資產 + 買入遠期`, `Short asset + long forward`], [`借款（沽空無風險債券）`, `Borrowing (a short risk-free bond)`]]
          ]
        }],
        ['p', `第一個等式最重要：買入資產並沽出遠期，到期時把資產以 F<sub>0</sub> 交付，結果一定收到 F<sub>0</sub>，沒有任何風險，所以這個組合的回報必須是無風險利率：S<sub>0</sub> × (1 + r)<sup>T</sup> = F<sub>0</sub>。`,
              `The first equivalence matters most: buy the asset and sell a forward, deliver the asset at F<sub>0</sub> at expiry, and you surely receive F<sub>0</sub> with no risk at all, so the portfolio must earn the risk-free rate: S<sub>0</sub> × (1 + r)<sup>T</sup> = F<sub>0</sub>.`],
        ['f', [`F<sub>0</sub>(T) = S<sub>0</sub> × (1 + r)<sup>T</sup>（沒有收入和持有成本）`, `F<sub>0</sub>(T) = S<sub>0</sub> × (1 + r)<sup>T</sup> (no income or carrying costs)`], `以複製推導的遠期價格`, `The forward price from replication`],
        ['ex', `例子：以複製發現錯價`, `Example: spotting mispricing through replication`,
              `股票現價 50，不派息，一年期無風險利率 5%，一年期遠期合約的無套利價格 = 50 × 1.05 = 52.50。如果市場報價 53：沽出遠期、借入 50 買入股票；一年後以 53 交付股票，償還借款 52.50，鎖定 0.50 利潤。如果報價只有 52：買入遠期、沽空股票並把 50 借出；一年後收回 52.50，以 52 買入股票歸還，鎖定 0.50 利潤。`,
              `A share trades at 50, pays no dividends, and the one-year risk-free rate is 5%, so the no-arbitrage one-year forward price is 50 × 1.05 = 52.50. If the market quotes 53: sell the forward, borrow 50 and buy the share; in a year deliver the share for 53 and repay 52.50, locking in 0.50. If it quotes only 52: buy the forward, short the share and lend the 50; in a year collect 52.50, buy the share at 52 to return it, and lock in 0.50.`],
        ['p', `由於衍生工具的收益可以無風險地複製，它的價格與投資者的風險偏好和對未來價格的預期無關。因此可以假設投資者是風險中性（risk-neutral）的：以無風險利率折現預期收益來定價，得出的價格與複製的結果一樣。這種方法稱為風險中性定價。`,
              `Because a derivative's payoff can be replicated without risk, its price does not depend on investors' risk preferences or forecasts of future prices. We can therefore act as if investors were risk-neutral and price by discounting expected payoffs at the risk-free rate, which gives the same answer as replication. This is risk-neutral pricing.`],
        ['key', `複製以標的資產和無風險借貸組成與衍生工具收益相同的組合，衍生工具的價格等於複製的成本。買入資產並沽出遠期等於無風險債券，所以 F<sub>0</sub> = S<sub>0</sub>(1 + r)<sup>T</sup>。定價與風險偏好無關，可以用風險中性定價。`,
                `Replication combines the underlying with risk-free borrowing or lending to match a derivative's payoff, so the derivative costs what replication costs. Long the asset and short a forward is a risk-free bond, so F<sub>0</sub> = S<sub>0</sub>(1 + r)<sup>T</sup>. Pricing does not depend on risk preferences, which allows risk-neutral pricing.`]
      ]
    },
    {
      id: 'l3',
      title: [`預期價格、持有成本和遠期價格`, `Expected prices, the cost of carry and forward prices`],
      blocks: [
        ['p', `有風險資產的現價，等於預期未來價格以「無風險利率加風險溢價」折現：S<sub>0</sub> = E(S<sub>T</sub>) ÷ (1 + r + λ)<sup>T</sup>。但遠期價格由現價和持有成本決定，不包括風險溢價，所以遠期或期貨價格一般不等於預期的未來現貨價格，不應被視為準確的預測。`,
              `A risky asset's price equals its expected future price discounted at the risk-free rate plus a risk premium: S<sub>0</sub> = E(S<sub>T</sub>) ÷ (1 + r + λ)<sup>T</sup>. The forward price, however, is set by the spot price and the cost of carry and contains no risk premium, so forward and futures prices generally differ from the expected future spot price and should not be read as precise forecasts.`],
        ['p', `持有標的資產會有成本，也可能有好處，兩者合稱持有成本（cost of carry）。成本包括融資利息、倉存和保險；好處包括股息、票息，以及持有實物商品的便利收益（convenience yield），例如在短缺時可以即時使用。成本令遠期價格上升，好處令遠期價格下降：`,
              `Holding the underlying brings costs and may bring benefits, together called the cost of carry. Costs include financing, storage and insurance; benefits include dividends, coupons and the convenience yield of holding a physical commodity, such as being able to use it at once in a shortage. Costs raise the forward price and benefits lower it:`],
        ['f', [`F<sub>0</sub>(T) = [S<sub>0</sub> − PV(收入) + PV(成本)] × (1 + r)<sup>T</sup>；連續複利：F<sub>0</sub>(T) = S<sub>0</sub> × e<sup>(r + c − i)T</sup>`, `F<sub>0</sub>(T) = [S<sub>0</sub> − PV(income) + PV(costs)] × (1 + r)<sup>T</sup>; continuous: F<sub>0</sub>(T) = S<sub>0</sub> × e<sup>(r + c − i)T</sup>`], `包括持有成本的遠期價格`, `Forward price with the cost of carry`],
        ['tbl', {
          head: [[`標的`, `Underlying`], [`主要成本`, `Main costs`], [`主要好處`, `Main benefits`]],
          rows: [
            [[`股票指數`, `Equity index`], [`融資`, `Financing`], [`股息`, `Dividends`]],
            [[`債券`, `Bonds`], [`融資`, `Financing`], [`票息`, `Coupons`]],
            [[`商品`, `Commodities`], [`融資、倉存、保險`, `Financing, storage, insurance`], [`便利收益`, `Convenience yield`]],
            [[`外幣`, `Foreign currency`], [`本國利率的融資`, `Financing at the domestic rate`], [`外幣存款的利息`, `Interest earned on the foreign currency`]]
          ]
        }],
        ['p', `期貨價格高於現貨價格稱為期貨溢價（contango），常見於倉存成本高的商品；期貨價格低於現貨價格稱為現貨溢價（backwardation），常見於便利收益或收入高於融資成本的情況。`,
              `Futures above the spot price is called contango, common for commodities that are costly to store; futures below spot is backwardation, common when the convenience yield or income exceeds the financing cost.`],
        ['ex', `例子：現貨持有套利`, `Example: cash-and-carry arbitrage`,
              `股票指數現價 100，一年期無風險利率 4%，持有期間的股息現值 2。無套利遠期價格 = (100 − 2) × 1.04 = 101.92。如果市場報價 103：借入 100 買入指數、沽出遠期；一年內收到的股息到期值 2.08，加上以 103 交付指數，共收 105.08，償還借款 104，利潤 1.08（等於 103 − 101.92）。這種「借錢、買現貨、沽遠期」的策略稱為現貨持有套利（cash-and-carry）；報價偏低時則做相反的反向現貨持有套利。`,
              `An equity index is at 100, the one-year risk-free rate is 4% and the present value of dividends over the year is 2. The no-arbitrage forward price = (100 − 2) × 1.04 = 101.92. If the market quotes 103: borrow 100 to buy the index and sell the forward; the dividends are worth 2.08 at expiry, and delivering the index at 103 brings the total to 105.08; repaying the loan costs 104, leaving 1.08, exactly 103 − 101.92. This borrow-buy-sell strategy is cash-and-carry arbitrage; when the quote is too low, the reverse cash-and-carry works the other way.`],
        ['w', 'carry', {}],
        ['ca', `股息率較高的股票指數，例如 S&amp;P/TSX 60，期貨價格與現貨價格的差距會因股息而收窄；如果股息率高於無風險利率，期貨價格甚至會低於現貨價格。`,
               `For a high-dividend index such as the S&amp;P/TSX 60, dividends narrow the gap between futures and spot prices; if the dividend yield exceeds the risk-free rate, futures can even trade below spot.`],
        ['key', `遠期價格由現價和持有成本決定，不包括風險溢價，所以不等於預期的未來現貨價格。F<sub>0</sub> = [S<sub>0</sub> − PV(收入) + PV(成本)] × (1 + r)<sup>T</sup>：融資、倉存和保險提高遠期價格；股息、票息和便利收益降低遠期價格。報價偏離時，可以做現貨持有套利或反向現貨持有套利。`,
                `The forward price is set by the spot price and the cost of carry, with no risk premium, so it is not the expected future spot price. F<sub>0</sub> = [S<sub>0</sub> − PV(income) + PV(costs)] × (1 + r)<sup>T</sup>: financing, storage and insurance raise it; dividends, coupons and convenience yield lower it. Mispriced quotes allow cash-and-carry or reverse cash-and-carry arbitrage.`]
      ]
    }
  ],
  quiz: [
    [`一價定律指出甚麼？`, `What does the law of one price say?`,
      [[`未來現金流相同，價格必須相同`, `Identical cash flows, identical prices`], [`所有資產的回報率都相同`, `All assets earn the same return`], [`遠期價格等於預期現貨價格`, `Forwards equal expected spot prices`]], 0,
      `否則就有套利機會。`, `Otherwise an arbitrage exists.`],
    [`無風險利率 5%。一項資產一年後一定支付 210，市價 198。應怎樣套利？`, `The risk-free rate is 5%. An asset surely pays 210 in a year and trades at 198. How do you arbitrage?`,
      [[`沽空資產並把所得借出`, `Short it and lend the proceeds`], [`借錢買入資產`, `Borrow and buy the asset`], [`沒有套利機會`, `There is no arbitrage`]], 1,
      `合理價格是 200；借 198 買入，一年後收 210，償還 207.90，賺 2.10。`, `Fair value is 200; borrow 198 to buy, collect 210, repay 207.90 and keep 2.10.`],
    [`股票現價 80，不派息，無風險利率 4%。半年期遠期的無套利價格約是多少？`, `A non-dividend share is at 80 and the risk-free rate is 4%. What is the no-arbitrage six-month forward price, approximately?`,
      [[`80.00`, `80.00`], [`83.20`, `83.20`], [`81.58`, `81.58`]], 2,
      `80 × 1.04<sup>0.5</sup> = 81.58。`, `80 × 1.04<sup>0.5</sup> = 81.58.`],
    [`買入資產並沽出遠期合約，組合相當於甚麼？`, `Long the asset plus a short forward is equivalent to what?`,
      [[`一隻無風險債券`, `A risk-free bond`], [`一份認購期權`, `A call option`], [`沽空資產`, `A short position in the asset`]], 0,
      `到期一定以 F<sub>0</sub> 交付資產，沒有風險。`, `The asset is surely delivered for F<sub>0</sub>, with no risk.`],
    [`以下哪一項會令遠期價格較低？`, `Which of these lowers the forward price?`,
      [[`倉存和保險費用`, `Storage and insurance costs`], [`資產派發的股息`, `Dividends paid by the asset`], [`較高的無風險利率`, `A higher risk-free rate`]], 1,
      `持有資產的好處會降低遠期價格。`, `Benefits of holding the asset lower the forward price.`],
    [`遠期價格為甚麼通常不等於預期的未來現貨價格？`, `Why does the forward price usually differ from the expected future spot price?`,
      [[`遠期價格只由現貨和持有成本決定`, `It depends only on spot price and carry`], [`遠期價格包含投資者的風險溢價`, `It includes investors' risk premium`], [`遠期價格一定低於現貨價格`, `It is always below the spot price`]], 0,
      `預期價格包含風險溢價，遠期價格則沒有。`, `The expected price contains a risk premium; the forward does not.`],
    [`無套利遠期價格 101.92，市場報價 103。應採用哪種策略？`, `The no-arbitrage forward price is 101.92 and the market quotes 103. Which strategy applies?`,
      [[`沽空現貨、借出資金、買入遠期`, `Short spot, lend and buy the forward`], [`借錢買入現貨並沽出遠期`, `Borrow, buy spot and sell the forward`], [`同時買入現貨和遠期`, `Buy both spot and the forward`]], 1,
      `報價偏高，做現貨持有套利。`, `The quote is too high: cash-and-carry.`],
    [`持有實物商品的便利收益，會令遠期價格怎樣？`, `How does the convenience yield of holding a commodity affect its forward price?`,
      [[`降低`, `It lowers it`], [`提高`, `It raises it`], [`沒有影響`, `It has no effect`]], 0,
      `便利收益是持有的好處，與股息的作用相同。`, `Convenience yield is a benefit of holding, like a dividend.`]
  ],
  terms: [
    [`套利`, `Arbitrage`, `無風險、無淨投資而鎖定利潤的交易。`, `A trade locking in profit with no risk and no net investment.`],
    [`一價定律`, `Law of one price`, `未來現金流相同的資產，價格必須相同。`, `Assets with identical future cash flows must have the same price.`],
    [`無套利定價`, `No-arbitrage pricing`, `以不存在套利機會為前提的定價方法。`, `Pricing on the assumption that no arbitrage exists.`],
    [`複製`, `Replication`, `以標的和無風險借貸組成與衍生工具收益相同的組合。`, `Matching a derivative's payoff with the underlying and risk-free borrowing or lending.`],
    [`風險中性定價`, `Risk-neutral pricing`, `以無風險利率折現預期收益的定價方法。`, `Pricing by discounting expected payoffs at the risk-free rate.`],
    [`持有成本`, `Cost of carry`, `持有標的資產的成本減好處。`, `The costs less the benefits of holding the underlying.`],
    [`便利收益`, `Convenience yield`, `持有實物商品而非期貨的好處。`, `The benefit of holding a physical commodity rather than futures.`],
    [`現貨持有套利`, `Cash-and-carry arbitrage`, `借錢買入現貨、沽出偏貴的遠期以鎖定利潤。`, `Borrowing to buy spot and selling an overpriced forward.`],
    [`反向現貨持有套利`, `Reverse cash-and-carry arbitrage`, `沽空現貨、借出資金、買入偏宜的遠期以鎖定利潤。`, `Shorting spot, lending and buying an underpriced forward.`],
    [`期貨溢價`, `Contango`, `期貨價格高於現貨價格的情況。`, `Futures trading above the spot price.`],
    [`現貨溢價`, `Backwardation`, `期貨價格低於現貨價格的情況。`, `Futures trading below the spot price.`]
  ]
});
