/* CFA Level I · Derivatives · LM2 — Forward Commitment and Contingent Claim Features and Instruments (original content) */
IF.addModule({
  id: 'dr2',
  intro: [
    `衍生工具可以分成兩大類：遠期承諾（forward commitments）要求雙方在未來按約定條件交易，包括遠期、期貨和掉期；或有權益（contingent claims）只在某些情況下才有付款，包括期權和信用衍生工具。本單元介紹各種工具的特點，計算期權在到期時的價值和盈虧，並比較兩大類工具的分別。`,
    `Derivatives fall into two broad groups: forward commitments, which oblige both sides to trade on agreed terms in the future, including forwards, futures and swaps; and contingent claims, which pay only in certain circumstances, including options and credit derivatives. This module covers the features of each instrument, calculates option values and profits at expiry, and contrasts the two groups.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`遠期承諾：遠期、期貨和掉期`, `Forward commitments: forwards, futures and swaps`],
      blocks: [
        ['h3', `遠期合約`, `Forward contracts`],
        ['p', `遠期合約（forward contract）是一份場外合約：買方（好倉，long）同意在未來某日以約定的遠期價格 F<sub>0</sub>(T) 買入標的，賣方（淡倉，short）同意賣出。開始時雙方不用付款，合約價值為零。到期時，好倉的收益等於到期現貨價格減遠期價格，淡倉則相反，兩者的盈虧是對稱和直線的。`,
              `A forward contract is an OTC contract in which the buyer (the long) agrees to buy the underlying on a future date at the agreed forward price F<sub>0</sub>(T), and the seller (the short) agrees to sell. No money changes hands at the start, so the contract is worth zero. At expiry the long gains the spot price minus the forward price and the short the reverse, so the payoffs are symmetric and linear.`],
        ['f', [`好倉到期收益 = S<sub>T</sub> − F<sub>0</sub>(T)；淡倉到期收益 = F<sub>0</sub>(T) − S<sub>T</sub>`, `Long payoff at expiry = S<sub>T</sub> − F<sub>0</sub>(T); short payoff = F<sub>0</sub>(T) − S<sub>T</sub>`], `遠期合約到期時的收益`, `Payoffs on a forward at expiry`],
        ['ex', `例子：商品遠期合約`, `Example: a commodity forward`,
              `一家食品公司買入遠期合約，約定六個月後以每單位 80 元買入 1,000 單位小麥。到期時現貨價格是 86 元，好倉收益 = (86 − 80) × 1,000 = 6,000 元，賣方損失 6,000 元。如果到期現貨價格是 75 元，好倉要按 80 元買入，損失 5,000 元。無論價格如何，公司都以 80 元的成本鎖定了小麥。`,
              `A food company buys a forward to purchase 1,000 units of wheat in six months at 80 per unit. At expiry the spot price is 86, so the long gains (86 − 80) × 1,000 = 6,000 and the seller loses 6,000. If the spot price were 75, the long would still have to pay 80 and lose 5,000. Either way, the company has locked in a cost of 80.`],
        ['h3', `期貨合約`, `Futures contracts`],
        ['p', `期貨（futures）是在交易所買賣的標準化遠期合約，有三點重要分別：第一，由結算所作中央對手方；第二，每日按市價結算（mark to market），盈虧每天記入保證金帳戶；第三，交易者要存入初始保證金（initial margin），帳戶結餘跌穿維持保證金（maintenance margin）時，要補交變動保證金（variation margin）至初始水平。大部分期貨在到期前已平倉，部分合約亦設有每日價格限制。`,
              `Futures are standardised forwards traded on exchanges, with three key differences: a clearing house acts as central counterparty; positions are marked to market daily, with gains and losses posted to the margin account every day; and traders must deposit initial margin, topping up with variation margin back to the initial level whenever the balance falls below the maintenance margin. Most futures are closed out before expiry, and some contracts have daily price limits.`],
        ['w', 'futures', { mult: 100, im: 8000, mm: 6000, path: [1200, 1185, 1170, 1192, 1210, 1205] }],
        ['h3', `掉期`, `Swaps`],
        ['p', `掉期（swap）是雙方在多個日期交換一系列現金流的場外合約，可以看作一連串的遠期合約。最常見的是利率掉期：一方支付固定利率，另一方支付浮動的參考利率（例如 CORRA），兩者以同一名義本金計算，通常只交換差額。其他種類包括交換兩種貨幣本金和利息的貨幣掉期、交換商品價格的商品掉期，以及交換股票或指數回報的股票掉期。`,
              `A swap is an OTC contract in which two parties exchange a series of cash flows on several dates; it can be seen as a string of forwards. The most common is the interest rate swap: one side pays a fixed rate and the other a floating reference rate such as CORRA, both on the same notional, usually netted. Other kinds include currency swaps exchanging principal and interest in two currencies, commodity swaps exchanging commodity prices, and equity swaps exchanging the return on a share or index.`],
        ['dev', `總回報掉期（TRS）是股票掉期的一種：總回報收取方得到參考資產的價格變動加股息，並支付融資利率（例如 CORRA 或 SOFR 加息差）；總回報支付方則相反。簿記上，TRS 通常分為股票腿和融資腿，每個重設日按參考資產的收市價結算股票腿的盈虧，再重設名義金額。`,
                `A total return swap (TRS) is a kind of equity swap: the total return receiver gets the reference asset's price change plus dividends and pays a funding rate, such as CORRA or SOFR plus a spread; the total return payer does the opposite. In booking terms a TRS usually has an equity leg and a funding leg; on each reset date the equity leg's gain or loss is settled at the reference asset's closing price and the notional is reset.`],
        ['key', `遠期承諾要求雙方在未來交易：遠期是場外合約，開始時價值為零，到期收益是直線的；期貨是標準化、每日按市價結算並以保證金管理風險的交易所合約；掉期是一連串現金流的交換，可以看作一系列遠期合約。`,
                `Forward commitments oblige both sides to trade later: a forward is an OTC contract worth zero at the start with linear payoffs; futures are standardised exchange contracts marked to market daily with margin; a swap exchanges a series of cash flows and can be seen as a string of forwards.`]
      ]
    },
    {
      id: 'l2',
      title: [`或有權益：期權`, `Contingent claims: options`],
      blocks: [
        ['p', `期權（option）給予買方一項權利而非責任：認購期權（call）是在到期日或之前以行使價（exercise price，X）買入標的的權利；認沽期權（put）是以行使價賣出標的的權利。買方為這項權利支付期權金（premium），賣方（writer）收取期權金，並在買方行使時有責任履約。只可在到期日行使的稱為歐式期權，到期前任何時間都可行使的稱為美式期權。`,
              `An option gives the buyer a right but not an obligation: a call is the right to buy the underlying at the exercise price X on or before expiry; a put is the right to sell it at the exercise price. The buyer pays a premium for this right; the seller, or writer, collects the premium and must perform if the buyer exercises. An option exercisable only at expiry is European; one exercisable any time before expiry is American.`],
        ['tbl', {
          head: [[`持倉`, `Position`], [`到期收益`, `Payoff at expiry`], [`盈虧`, `Profit`], [`最大盈利`, `Maximum gain`], [`最大虧損`, `Maximum loss`], [`打和點`, `Breakeven`]],
          rows: [
            [[`買入認購`, `Long call`], 'max(0, S<sub>T</sub> − X)', [`收益 − c<sub>0</sub>`, `Payoff − c<sub>0</sub>`], [`無上限`, `Unlimited`], 'c<sub>0</sub>', 'X + c<sub>0</sub>'],
            [[`沽出認購`, `Short call`], '−max(0, S<sub>T</sub> − X)', [`c<sub>0</sub> − 支付額`, `c<sub>0</sub> − payout`], 'c<sub>0</sub>', [`無上限`, `Unlimited`], 'X + c<sub>0</sub>'],
            [[`買入認沽`, `Long put`], 'max(0, X − S<sub>T</sub>)', [`收益 − p<sub>0</sub>`, `Payoff − p<sub>0</sub>`], 'X − p<sub>0</sub>', 'p<sub>0</sub>', 'X − p<sub>0</sub>'],
            [[`沽出認沽`, `Short put`], '−max(0, X − S<sub>T</sub>)', [`p<sub>0</sub> − 支付額`, `p<sub>0</sub> − payout`], 'p<sub>0</sub>', 'X − p<sub>0</sub>', 'X − p<sub>0</sub>']
          ]
        }],
        ['ex', `例子：認購和認沽期權的盈虧`, `Example: profit on a call and a put`,
              `買入行使價 100、期權金 5 的認購期權。到期股價 115：收益 15，盈利 15 − 5 = 10；到期股價 95：期權不會行使，收益 0，虧損等於期權金 5；打和點是 105。買入行使價 100、期權金 4 的認沽期權。到期股價 85：收益 15，盈利 11；到期股價 105：收益 0，虧損 4；打和點是 96。期權賣方的盈虧剛好相反。`,
              `Buy a call with an exercise price of 100 for a premium of 5. With the share at 115 at expiry, the payoff is 15 and the profit 15 − 5 = 10; at 95 the call is not exercised, the payoff is 0 and the loss equals the 5 premium; breakeven is 105. Buy a put with an exercise price of 100 for a premium of 4. At 85 the payoff is 15 and the profit 11; at 105 the payoff is 0 and the loss 4; breakeven is 96. The writer's results are exactly the reverse.`],
        ['w', 'option', { type: 'put', pos: 'long', k: 100, prem: 4, s: 85, mult: 100 }],
        ['p', `期權的收益是不對稱的：買方的損失最多是期權金，盈利卻可以很大；賣方收取有限的期權金，但要承擔可能很大的損失（沽出認購期權的損失理論上無上限）。這種不對稱正是期權與遠期承諾最大的分別。`,
              `Option payoffs are asymmetric: the buyer can lose at most the premium but can gain a lot; the writer collects a limited premium but bears potentially large losses, unlimited in theory for a short call. This asymmetry is the biggest difference between options and forward commitments.`],
        ['key', `認購期權是以行使價買入的權利，認沽期權是以行使價賣出的權利；買方付期權金，賣方有責任履約。到期收益：認購 max(0, S<sub>T</sub> − X)，認沽 max(0, X − S<sub>T</sub>)；盈虧等於收益減期權金。認購的打和點是 X + c<sub>0</sub>，認沽是 X − p<sub>0</sub>。`,
                `A call is the right to buy at the exercise price and a put the right to sell; the buyer pays a premium and the writer must perform. Payoffs at expiry: call max(0, S<sub>T</sub> − X), put max(0, X − S<sub>T</sub>); profit is the payoff less the premium. Breakeven is X + c<sub>0</sub> for a call and X − p<sub>0</sub> for a put.`]
      ]
    },
    {
      id: 'l3',
      title: [`信用衍生工具和兩類工具的比較`, `Credit derivatives and the two groups compared`],
      blocks: [
        ['p', `信用衍生工具的價值取決於某個參考實體的信用表現，最常見的是信用違約掉期（credit default swap，CDS）。保障買方每期向保障賣方支付保費（以名義本金的年息差計算，稱為 CDS 息差）；如果參考實體發生信用事件（例如破產、未能付款或重組），保障賣方要賠償買方的損失，大約等於名義本金乘以 (1 − 回收率)。CDS 的作用類似保險，可以用來對沖持有債券的信貸風險，亦可以在不持有債券的情況下承擔或沽空信貸風險。`,
              `A credit derivative's value depends on the credit performance of a reference entity; the most common is the credit default swap (CDS). The protection buyer pays the protection seller a periodic premium, quoted as an annual spread on the notional and called the CDS spread; if the reference entity suffers a credit event, such as bankruptcy, failure to pay or restructuring, the seller compensates the buyer's loss, roughly the notional times (1 − recovery rate). A CDS works much like insurance: it can hedge the credit risk of bonds held, or take on or short credit risk without owning the bonds.`],
        ['ex', `例子：信用違約掉期`, `Example: a credit default swap`,
              `一個基金持有某公司 1,000 萬元債券，買入同等名義本金的五年期 CDS，CDS 息差 150 個基點。每年保費 = 1,000 萬 × 1.5% = 15 萬元，按季支付每季 37,500 元。兩年後該公司破產，回收率 40%，保障賣方向基金支付 1,000 萬 × (1 − 40%) = 600 萬元，抵銷債券的損失。`,
              `A fund holds $10 million of a company's bonds and buys a five-year CDS on the same notional at a 150 bp spread. The annual premium is $10 million × 1.5% = $150,000, or $37,500 a quarter. Two years later the company goes bankrupt with a 40% recovery rate, so the protection seller pays the fund $10 million × (1 − 40%) = $6 million, offsetting the loss on the bonds.`],
        ['tbl', {
          head: [[`方面`, `Aspect`], [`遠期承諾`, `Forward commitments`], [`或有權益`, `Contingent claims`]],
          rows: [
            [[`雙方的責任`, `Obligations`], [`雙方都有責任履約`, `Both sides must perform`], [`買方有權利，賣方有責任`, `The buyer has a right; the seller an obligation`]],
            [[`收益形態`, `Payoff shape`], [`直線、對稱`, `Linear and symmetric`], [`非直線、不對稱`, `Non-linear and asymmetric`]],
            [[`開始時的付款`, `Payment at the start`], [`通常沒有（期貨要存保證金）`, `Usually none (futures need margin)`], [`買方支付期權金或保費`, `The buyer pays a premium`]],
            [[`例子`, `Examples`], [`遠期、期貨、掉期、遠期利率協議`, `Forwards, futures, swaps, FRAs`], [`認購和認沽期權、利率上限和下限、CDS`, `Calls and puts, caps and floors, CDS`]]
          ]
        }],
        ['w', 'sort', {
          title: [`這項工具屬於哪一類？`, `Which group does this instrument belong to?`],
          cats: [[`遠期承諾`, `Forward commitment`], [`或有權益`, `Contingent claim`]],
          items: [
            { t: [`股票指數期貨`, `Equity index futures`], c: 0, x: [`雙方都有責任按期貨價格交易。`, `Both sides must trade at the futures price.`] },
            { t: [`支付固定、收取浮動的利率掉期`, `A pay-fixed, receive-floating interest rate swap`], c: 0, x: [`掉期是一連串遠期承諾。`, `A swap is a string of forward commitments.`] },
            { t: [`股票的認沽期權`, `A put option on a share`], c: 1, x: [`買方可以選擇是否行使。`, `The buyer can choose whether to exercise.`] },
            { t: [`信用違約掉期`, `A credit default swap`], c: 1, x: [`只在信用事件發生時才有賠償。`, `It pays only if a credit event occurs.`] },
            { t: [`遠期利率協議`, `A forward rate agreement`], c: 0, x: [`到期時按利率差額結算，雙方都有責任。`, `It settles on the rate difference, binding both sides.`] }
          ]
        }],
        ['key', `信用違約掉期的保障買方定期付保費，信用事件發生時保障賣方賠償約名義本金 × (1 − 回收率)。遠期承諾雙方都有責任，收益直線對稱，開始時通常不用付款；或有權益只有一方有權利，收益不對稱，買方要先付期權金或保費。`,
                `In a CDS the protection buyer pays periodic premiums and, after a credit event, the seller pays about notional × (1 − recovery rate). Forward commitments bind both sides, with linear symmetric payoffs and usually no payment at the start; contingent claims give one side a right, with asymmetric payoffs and a premium paid up front.`]
      ]
    }
  ],
  quiz: [
    [`遠期合約好倉在到期時的收益等於甚麼？`, `What is the long's payoff on a forward at expiry?`,
      [[`S<sub>T</sub> − F<sub>0</sub>(T)`, `S<sub>T</sub> − F<sub>0</sub>(T)`], [`F<sub>0</sub>(T) − S<sub>T</sub>`, `F<sub>0</sub>(T) − S<sub>T</sub>`], [`max(0, S<sub>T</sub> − F<sub>0</sub>(T))`, `max(0, S<sub>T</sub> − F<sub>0</sub>(T))`]], 0,
      `遠期的收益是直線的，可以是負數。`, `A forward's payoff is linear and can be negative.`],
    [`期貨與遠期合約的主要分別是甚麼？`, `What mainly distinguishes futures from forwards?`,
      [[`期貨不能平倉`, `Futures cannot be closed out`], [`期貨每日按市價結算`, `Futures are marked to market daily`], [`期貨沒有到期日`, `Futures never expire`]], 1,
      `盈虧每天記入保證金帳戶，並由結算所作對手方。`, `Gains and losses hit the margin account daily, with a clearing house as counterparty.`],
    [`期貨帳戶結餘跌穿維持保證金時，交易者要補交多少？`, `When a futures account falls below maintenance margin, how much must the trader add?`,
      [[`補回至初始保證金`, `Enough to restore initial margin`], [`補回至維持保證金`, `Enough to restore maintenance margin`], [`不用補交`, `Nothing at all`]], 0,
      `補交的金額稱為變動保證金。`, `The amount added is variation margin.`],
    [`買入行使價 50、期權金 3 的認購期權。到期股價 58，盈利是多少？`, `You buy a call with an exercise price of 50 for 3. With the share at 58 at expiry, what is the profit?`,
      [[`8`, `8`], [`5`, `5`], [`3`, `3`]], 1,
      `收益 8 減期權金 3 = 5。`, `Payoff of 8 less the 3 premium = 5.`],
    [`買入行使價 40、期權金 2.5 的認沽期權。打和點是多少？`, `You buy a put with an exercise price of 40 for 2.5. What is the breakeven price?`,
      [[`42.5`, `42.5`], [`40.0`, `40.0`], [`37.5`, `37.5`]], 2,
      `認沽的打和點 = X − p<sub>0</sub> = 37.5。`, `A put's breakeven = X − p<sub>0</sub> = 37.5.`],
    [`理論上，哪個持倉的最大虧損沒有上限？`, `In theory, which position has unlimited maximum loss?`,
      [[`沽出認購期權`, `A short call`], [`買入認沽期權`, `A long put`], [`買入認購期權`, `A long call`]], 0,
      `股價可以無限上升，認購期權賣方要按行使價賣出。`, `The share can rise without limit while the writer must sell at X.`],
    [`名義本金 2,000 萬元的 CDS，參考實體違約，回收率 35%。保障賣方要支付多少？`, `A CDS has a $20 million notional. The reference entity defaults with 35% recovery. What does the protection seller pay?`,
      [[`700 萬元`, `$7 million`], [`2,000 萬元`, `$20 million`], [`1,300 萬元`, `$13 million`]], 2,
      `2,000 萬 × (1 − 35%) = 1,300 萬。`, `$20 million × (1 − 35%) = $13 million.`],
    [`以下哪一項是或有權益的特點？`, `Which is a feature of contingent claims?`,
      [[`雙方都有責任履約`, `Both sides must perform`], [`收益不對稱`, `Asymmetric payoffs`], [`開始時一定不用付款`, `Never any payment at the start`]], 1,
      `買方有權利而非責任，收益形態不對稱。`, `The buyer has a right, not an obligation, so payoffs are asymmetric.`]
  ],
  terms: [
    [`遠期承諾`, `Forward commitment`, `雙方都有責任在未來按約定條件交易的衍生工具。`, `A derivative binding both sides to trade later on agreed terms.`],
    [`或有權益`, `Contingent claim`, `只在某些情況下才有付款的衍生工具。`, `A derivative that pays only in certain circumstances.`],
    [`遠期合約`, `Forward contract`, `約定在未來以遠期價格買賣標的的場外合約。`, `An OTC contract to trade an underlying later at the forward price.`],
    [`期貨`, `Futures contract`, `在交易所買賣、每日按市價結算的標準化遠期合約。`, `A standardised, exchange-traded forward marked to market daily.`],
    [`按市價結算`, `Mark to market`, `每日把持倉的盈虧記入保證金帳戶。`, `Posting a position's daily gain or loss to the margin account.`],
    [`初始保證金`, `Initial margin`, `開倉時要存入的保證金。`, `Margin deposited when a position is opened.`],
    [`維持保證金`, `Maintenance margin`, `帳戶結餘的最低水平，跌穿要補交。`, `The minimum balance; falling below it triggers a call.`],
    [`變動保證金`, `Variation margin`, `把帳戶補回至初始保證金所需的金額。`, `The amount needed to restore initial margin.`],
    [`掉期`, `Swap`, `雙方在多個日期交換一系列現金流的合約。`, `A contract exchanging a series of cash flows on several dates.`],
    [`總回報掉期`, `Total return swap`, `交換參考資產總回報與融資利率的掉期。`, `A swap exchanging an asset's total return for a funding rate.`],
    [`認購期權`, `Call option`, `以行使價買入標的的權利。`, `The right to buy the underlying at the exercise price.`],
    [`認沽期權`, `Put option`, `以行使價賣出標的的權利。`, `The right to sell the underlying at the exercise price.`],
    [`期權金`, `Premium`, `期權買方為權利支付的價格。`, `The price the buyer pays for an option.`],
    [`歐式期權`, `European option`, `只可在到期日行使的期權。`, `An option exercisable only at expiry.`],
    [`美式期權`, `American option`, `到期前任何時間都可以行使的期權。`, `An option exercisable any time up to expiry.`],
    [`信用違約掉期`, `Credit default swap (CDS)`, `信用事件發生時由保障賣方賠償損失的合約。`, `A contract where the protection seller pays losses after a credit event.`]
  ]
});
