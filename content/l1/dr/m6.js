/* CFA Level I · Derivatives · LM6 — Pricing and Valuation of Futures Contracts (original content) */
IF.addModule({
  id: 'dr6',
  intro: [
    `期貨和遠期都鎖定未來的交易價格，但期貨每日按市價結算，令兩者的價值和價格出現分別。本單元比較期貨和遠期的價值和價格，解釋在甚麼情況下期貨價格會高於或低於遠期價格，再介紹以「100 減利率」報價的利率期貨，以及它與遠期利率協議的分別。`,
    `Futures and forwards both lock in a future trading price, but futures are marked to market daily, which makes their values and prices differ. This module compares the value and price of futures and forwards, explains when futures prices sit above or below forward prices, then introduces interest rate futures quoted as "100 minus the rate" and how they differ from FRAs.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`期貨與遠期：價值和價格`, `Futures versus forwards: value and price`],
      blocks: [
        ['p', `遠期合約的盈虧累積到到期才結算，所以期內有一個不斷變動的價值。期貨則每日按市價結算：每天收市後，按當日結算價計算盈虧並記入保證金帳戶，合約的價值隨即重設為零。在交易日內，期貨的價值等於現價與上一個結算價的差額乘以合約乘數。`,
              `A forward's gains and losses build up until expiry, so its value keeps changing during its life. Futures are marked to market every day: after the close, gains and losses are computed at the day's settlement price and posted to the margin account, and the contract's value resets to zero. During a trading day, a futures contract is worth the change from the last settlement price times the contract multiplier.`],
        ['ex', `例子：每日結算令價值歸零`, `Example: daily settlement resets value to zero`,
              `投資者買入一張股票指數期貨，乘數 50，價格 5,000。翌日結算價 5,040，盈利 40 × 50 = 2,000 元即時存入保證金帳戶，合約以新價格 5,040 繼續，價值重設為零。再下一日結算價 4,990，虧損 50 × 50 = 2,500 元從帳戶扣除。遠期合約同樣的價格變動，只會改變合約的價值，到期才以現金結算。`,
              `An investor buys one equity index futures contract with a multiplier of 50 at 5,000. The next settlement price is 5,040, so a gain of 40 × 50 = 2,000 is credited to the margin account at once and the contract carries on at 5,040, its value reset to zero. The day after, the settlement price is 4,990, so a loss of 50 × 50 = 2,500 is debited. The same price moves on a forward would only change its value, settled in cash at expiry.`],
        ['w', 'futures', { mult: 50, im: 12000, mm: 9000, path: [5000, 5040, 4990, 4930, 4960, 5010] }],
        ['h3', `期貨價格與遠期價格`, `Futures and forward prices`],
        ['p', `如果利率固定或可以預知，每日結算的盈虧可以按已知利率滾存或融資，期貨價格就等於遠期價格。利率不確定時，分別取決於標的價格與利率的相關性：`,
              `If interest rates are constant or known in advance, daily gains and losses can be invested or financed at known rates, and the futures price equals the forward price. When rates are uncertain, the difference depends on how the underlying's price correlates with interest rates:`],
        ['ul', [`<b>正相關</b>：標的上升時利率亦較高，期貨好倉的盈利可以按較高利率再投資，虧損則在利率較低時以較低成本融資，所以期貨比遠期更吸引，期貨價格高於遠期價格。`,
                `<b>負相關</b>：情況相反，期貨價格低於遠期價格。`,
                `<b>沒有相關</b>：兩者大致相等。`],
               [`<b>Positive correlation</b>: when the underlying rises, rates also tend to be higher, so a long futures position reinvests its gains at higher rates and finances its losses at lower rates; futures are more attractive than forwards, so the futures price is above the forward price.`,
                `<b>Negative correlation</b>: the reverse, so the futures price is below the forward price.`,
                `<b>No correlation</b>: the two are about equal.`]],
        ['p', `其他因素亦會令兩者略有差異，例如期貨經結算所結算、信用風險較低，流動性較高，以及保證金的成本和稅務處理不同。實務上，大部分短期合約的差異很小。`,
              `Other factors cause small differences too: futures clear through a clearing house with less credit risk, are more liquid, and differ in margin costs and tax treatment. In practice the gap is small for most short-dated contracts.`],
        ['key', `期貨每日按市價結算，結算後價值重設為零；遠期的價值則累積至到期。利率固定時，期貨價格等於遠期價格；標的與利率正相關時期貨價格較高，負相關時較低。`,
                `Futures are marked to market daily and their value resets to zero after each settlement; a forward's value builds up until expiry. With constant rates, futures and forward prices are equal; positive correlation between the underlying and rates makes futures dearer, negative correlation cheaper.`]
      ]
    },
    {
      id: 'l2',
      title: [`利率期貨`, `Interest rate futures`],
      blocks: [
        ['p', `短期利率期貨（例如三個月 SOFR 期貨和三個月 CORRA 期貨）以「100 減年利率」報價：價格 95.50 代表期貨隱含的利率是 4.50%。利率下跌時期貨價格上升，所以利率期貨的好倉在利率下跌時獲利，與 FRA 好倉剛好相反。合約的基點價值等於名義本金 × 0.01% × 期間長度：名義本金 100 萬、三個月期的合約，每個基點約值 100 萬 × 0.0001 × 0.25 = 25。`,
              `Short-term interest rate futures, such as three-month SOFR and three-month CORRA futures, are quoted as 100 minus the annual rate: a price of 95.50 means the futures imply a 4.50% rate. When rates fall the price rises, so a long rate futures position gains when rates fall, the opposite of a long FRA. A contract's basis point value equals notional × 0.01% × the period's length: for a three-month contract on 1 million, each basis point is worth about 1,000,000 × 0.0001 × 0.25 = 25.`],
        ['f', [`期貨價格 = 100 − 年利率（%）；每份合約盈虧 = 價格變動（基點）× 基點價值`, `Futures price = 100 − annual rate (%); profit per contract = price change in bp × basis point value`], `短期利率期貨的報價和盈虧`, `Quoting and profit on short-term rate futures`],
        ['ex', `例子：利率期貨的盈虧`, `Example: profit on a rate futures contract`,
              `投資者以 95.80 買入一張三個月利率期貨，隱含利率 4.20%，名義本金 100 萬。到期時參考利率是 4.50%，結算價 = 100 − 4.50 = 95.50，價格下跌 30 個基點，好倉虧損 30 × 25 = 750；淡倉則賺 750。預計將來要借款、擔心利率上升的企業，應沽出利率期貨：利率上升時期貨的盈利抵銷較高的借貸成本，效果與買入 FRA 相同。`,
              `An investor buys a three-month rate futures contract at 95.80, implying 4.20%, on a 1 million notional. At expiry the reference rate is 4.50%, so the settlement price is 100 − 4.50 = 95.50, a 30 bp drop: the long loses 30 × 25 = 750 and the short gains 750. A company that will borrow later and fears rising rates should sell rate futures: if rates rise, the futures gain offsets the higher borrowing cost, just as buying an FRA would.`],
        ['tbl', {
          head: [[`持倉`, `Position`], [`利率上升時`, `When rates rise`], [`適合誰`, `Suits`]],
          rows: [
            [[`買入 FRA`, `Long FRA`], [`獲利`, `Gains`], [`將來要借款的一方`, `A future borrower`]],
            [[`沽出利率期貨`, `Short rate futures`], [`獲利`, `Gains`], [`將來要借款的一方`, `A future borrower`]],
            [[`買入利率期貨`, `Long rate futures`], [`虧損`, `Loses`], [`將來有資金存放的一方`, `A future lender or depositor`]]
          ]
        }],
        ['p', `利率期貨和 FRA 的分別包括：期貨標準化、在交易所買賣並每日結算；FRA 是可度身訂造的場外合約。由於每日結算，加上期貨價格與利率的反向關係，期貨隱含的利率通常略高於相同期間的 FRA 利率，這個差異稱為凸性偏差（convexity bias），年期越長越明顯。`,
              `Rate futures differ from FRAs in that futures are standardised, exchange-traded and settled daily, while FRAs are tailored OTC contracts. Because of daily settlement and the inverse link between futures prices and rates, the rate implied by futures is usually slightly above the FRA rate for the same period; the gap, called the convexity bias, grows with maturity.`],
        ['ca', `蒙特利爾交易所的三個月 CORRA 期貨同樣以 100 減利率報價，是加元市場對沖短期利率的主要工具；十年期加拿大政府債券期貨（CGB）則常被用來調整債券組合的存續期。`,
               `The Montréal Exchange's three-month CORRA futures are also quoted as 100 minus the rate and are the main tool for hedging short-term Canadian-dollar rates; ten-year Government of Canada bond futures (CGB) are widely used to adjust bond portfolio duration.`],
        ['key', `短期利率期貨以 100 減利率報價，好倉在利率下跌時獲利；每份合約的基點價值 = 名義本金 × 0.01% × 期間長度。將來要借款的一方應沽出利率期貨（或買入 FRA）。由於每日結算，期貨隱含利率通常略高於 FRA 利率，稱為凸性偏差。`,
                `Short-term rate futures are quoted as 100 minus the rate, and the long gains when rates fall; each contract's basis point value = notional × 0.01% × period length. A future borrower should sell rate futures (or buy an FRA). Daily settlement makes futures-implied rates slightly higher than FRA rates: the convexity bias.`]
      ]
    }
  ],
  quiz: [
    [`期貨合約在每日結算後的價值是多少？`, `What is a futures contract worth right after daily settlement?`,
      [[`等於期貨價格`, `The futures price`], [`零`, `Zero`], [`等於累計盈虧`, `The cumulative gain or loss`]], 1,
      `盈虧已記入保證金帳戶，合約以新價格重新開始。`, `Gains and losses are posted and the contract restarts at the new price.`],
    [`利率固定不變時，期貨價格與遠期價格怎樣比較？`, `With constant interest rates, how do futures and forward prices compare?`,
      [[`期貨較高`, `Futures are higher`], [`期貨較低`, `Futures are lower`], [`兩者相等`, `They are equal`]], 2,
      `每日的盈虧可以按已知利率處理。`, `Daily gains and losses can be handled at known rates.`],
    [`標的價格與利率正相關時，期貨價格與遠期價格怎樣比較？`, `When the underlying's price is positively correlated with rates, how do futures and forward prices compare?`,
      [[`期貨價格較高`, `The futures price is higher`], [`遠期價格較高`, `The forward price is higher`], [`兩者一定相等`, `They are always equal`]], 0,
      `好倉的盈利可以在利率較高時再投資。`, `The long reinvests its gains when rates are higher.`],
    [`三個月利率期貨報價 96.25。隱含的利率是多少？`, `A three-month rate futures contract is quoted at 96.25. What rate does it imply?`,
      [[`96.25%`, `96.25%`], [`3.75%`, `3.75%`], [`4.00%`, `4.00%`]], 1,
      `100 − 96.25 = 3.75%。`, `100 − 96.25 = 3.75%.`],
    [`名義本金 100 萬、三個月期的利率期貨，每個基點約值多少？`, `For a three-month rate futures contract on 1 million, what is each basis point worth, approximately?`,
      [[`25`, `25`], [`100`, `100`], [`2.5`, `2.5`]], 0,
      `1,000,000 × 0.0001 × 0.25 = 25。`, `1,000,000 × 0.0001 × 0.25 = 25.`],
    [`以 95.80 買入一張上述合約，到期時參考利率 4.50%。好倉的盈虧是多少？`, `You buy one such contract at 95.80 and the reference rate is 4.50% at expiry. What is the long's result?`,
      [[`賺取 750`, `A gain of 750`], [`虧損 30`, `A loss of 30`], [`虧損 750`, `A loss of 750`]], 2,
      `結算價 95.50，下跌 30 個基點 × 25 = 750。`, `Settlement at 95.50 is 30 bp lower × 25 = 750.`],
    [`預計將來要借款、擔心利率上升的企業，應怎樣使用利率期貨？`, `A company that will borrow later and fears rising rates should do what with rate futures?`,
      [[`買入利率期貨`, `Buy rate futures`], [`沽出利率期貨`, `Sell rate futures`], [`不能用期貨對沖`, `Futures cannot hedge this`]], 1,
      `利率上升時期貨價格下跌，淡倉獲利。`, `Rising rates cut the futures price, so the short gains.`],
    [`期貨每日按市價結算，對持倉者有甚麼影響？`, `How does daily marking to market affect futures holders?`,
      [[`盈虧只在到期時結算`, `Gains and losses settle only at expiry`], [`盈虧每天以現金實現`, `Gains and losses are realised in cash daily`], [`毋須存入任何保證金`, `No margin needs to be posted`]], 1,
      `所以要有足夠現金應付追收保證金。`, `Holders need cash on hand for margin calls.`]
  ],
  terms: [
    [`結算價`, `Settlement price`, `交易所每日用來計算期貨盈虧的價格。`, `The price an exchange uses each day to compute futures gains and losses.`],
    [`每日結算`, `Daily settlement`, `每天按結算價把期貨盈虧記入保證金帳戶。`, `Posting futures gains and losses to margin accounts each day.`],
    [`利率期貨`, `Interest rate futures`, `以利率為標的、以 100 減利率報價的期貨。`, `Futures on an interest rate, quoted as 100 minus the rate.`],
    [`基點價值（期貨）`, `Basis point value (futures)`, `利率變動一個基點時每份合約的盈虧。`, `A contract's gain or loss for a one-basis-point move.`],
    [`凸性偏差`, `Convexity bias`, `期貨隱含利率略高於 FRA 利率的差異。`, `The excess of futures-implied rates over FRA rates.`],
    [`政府債券期貨`, `Government bond futures`, `以政府債券為標的的期貨，常用來調整存續期。`, `Futures on government bonds, often used to adjust duration.`]
  ]
});
