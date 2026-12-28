/* CFA Level III · Derivatives and Risk Management · LM3 — Currency Management: An Introduction (original content) */
IF.addModule({
  id: 'l3dr3',
  intro: [
    `投資海外，等於同時持有外國資產和外國貨幣。本單元說明匯率怎樣影響回報和風險、應對沖多少、怎樣落實，以及降低對沖成本的方法。`,
    `Investing abroad means owning a foreign asset and a foreign currency at once. This module shows how exchange rates change return and risk, how much to hedge, how to carry it out and how to cut its cost.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`匯率對回報和風險的影響`, `How currency affects return and risk`],
      blocks: [
        ['f', [`R<sub>DC</sub> =（1 + R<sub>FC</sub>）（1 + R<sub>FX</sub>）− 1`, `R<sub>DC</sub> = (1 + R<sub>FC</sub>)(1 + R<sub>FX</sub>) − 1`], `R<sub>FX</sub>：以本幣報價的外幣升貶（外幣為基礎貨幣）`, `R<sub>FX</sub>: change in the foreign currency priced in domestic (foreign as base)`],
        ['f', [`σ²(R<sub>DC</sub>) ≈ σ²(R<sub>FC</sub>) + σ²(R<sub>FX</sub>) + 2ρ σ(R<sub>FC</sub>) σ(R<sub>FX</sub>)`, `σ²(R<sub>DC</sub>) ≈ σ²(R<sub>FC</sub>) + σ²(R<sub>FX</sub>) + 2ρ σ(R<sub>FC</sub>) σ(R<sub>FX</sub>)`], `相關系數為負時，匯率風險可抵銷部分資產風險`, `With negative correlation, currency offsets some of the asset risk`],
        ['ex', `例子：兩個市場`, `Example: two markets`, `加拿大投資者持有歐洲股票（歐元回報 8%，歐元兌加元跌 3%）和英國債券（英鎊回報 2%，英鎊升 5%），各佔一半。歐洲：1.08 × 0.97 − 1 = 4.76%；英國：1.02 × 1.05 − 1 = 7.10%；組合 5.93%。`, `A Canadian investor holds half in European equities (8% in euros, with the euro down 3% against the Canadian dollar) and half in UK bonds (2% in pounds, with the pound up 5%). Europe: 1.08 × 0.97 − 1 = 4.76%; UK: 1.02 × 1.05 − 1 = 7.10%; portfolio 5.93%.`],
        ['h3', `應對沖多少？`, `How much to hedge?`],
        ['ul', [`<b>支持不對沖</b>：長遠匯率回歸公平值；對沖有成本；外幣可分散風險。`, `<b>支持對沖</b>：短期匯率波幅大；市場受壓時相關性上升；匯率偏離公平值可持續多年。`], [`<b>For not hedging</b>: currencies revert to fair value in the long run; hedging costs money; foreign currency diversifies.`, `<b>For hedging</b>: short-run volatility is large; correlations rise under stress; misvaluation can last years.`]],
        ['p', `較適合多作對沖的客戶：年期短、風險厭惡高、不重視錯過升值機會、流動性需要大、債券比重高（匯率風險相對債券波幅很大），以及對沖成本低。`, `Hedge more when the horizon is short, risk aversion is high, regret about missed gains is small, liquidity needs are large, bonds dominate (currency risk dwarfs bond volatility) and hedging is cheap.`],
        ['tbl', { head: [[`管理方式`, `Style`], [`說明`, `Meaning`]], rows: [
          [[`被動對沖`, `Passive hedging`], [`按規則保持對沖比率，貼近基準`, `Rule-based, held close to the benchmark`]],
          [[`酌情對沖`, `Discretionary hedging`], [`容許在範圍內偏離；主要目標仍是減低風險`, `May deviate within limits; still mainly to reduce risk`]],
          [[`主動貨幣管理`, `Active currency management`], [`以承擔匯率風險賺取阿爾法`, `Takes currency risk to earn alpha`]],
          [[`貨幣疊加`, `Currency overlay`], [`外聘專家管理全組合的貨幣敞口`, `A specialist manages the whole fund's currency exposure`]]] }],
        ['key', `先計資產回報，再乘匯率。債券、短年期、怕風險，多作對沖。`, `Compound the asset return with the currency's. Bonds, short horizons and low risk tolerance call for more hedging.`]
      ]
    },
    {
      id: 'l2',
      title: [`主動策略和遠期對沖`, `Active strategies and forward hedges`],
      blocks: [
        ['tbl', { head: [[`主動策略`, `Active approach`], [`依據`, `Basis`]], rows: [
          [[`經濟基本因素`, `Fundamentals`], [`匯率回歸公平值；實質利率高、風險溢價低、估值偏低的貨幣會升值`, `Reversion to fair value; currencies with higher real rates, lower risk premiums and low value should rise`]],
          [[`技術分析`, `Technical analysis`], [`過去價格形態、超買超賣、移動平均`, `Past patterns, overbought or oversold levels, moving averages`]],
          [[`套息交易`, `Carry trade`], [`借低息、投資高息貨幣；市場受壓時急跌（負偏態）`, `Borrow low-yield, invest in high-yield; sharp losses under stress (negative skew)`]],
          [[`波幅交易`, `Volatility trading`], [`以跨式等期權組合押注波幅，並以 delta 對沖`, `Use straddles and similar, delta-hedged, to bet on volatility`]]] }],
        ['h3', `遠期對沖`, `Hedging with forwards`],
        ['p', `持有外幣資產，便<b>沽出外幣遠期</b>。<b>靜態對沖</b>不隨市值調整，成本低；<b>動態對沖</b>定期重新平衡至目標比率，貼近目標但交易較多。`, `Holding a foreign asset, you <b>sell the foreign currency forward</b>. A <b>static hedge</b> isn't adjusted as value changes and is cheap; a <b>dynamic hedge</b> is rebalanced to the target and trades more.`],
        ['f', [`轉倉回報 =（遠期 − 即期）÷ 即期（沽出基礎貨幣的對沖者）`, `Roll yield = (forward − spot) ÷ spot, for a hedger selling the base currency`], `外幣有遠期溢價，沽出者得益；折讓則付出成本`, `A foreign currency at a forward premium pays its seller; at a discount it costs`],
        ['ex', `例子：以掉期調整對沖`, `Example: resetting a hedge with a swap`, `歐元資產期初 1,000 萬，沽出一個月遠期 1,000 萬歐元。到期時資產升至 1,080 萬。經理做<b>錯配外匯掉期</b>：即期買入 1,000 萬歐元平舊倉，同時沽出 1,080 萬歐元的新一月遠期。舊遠期的盈虧以現金結算。`, `A euro asset starts at 10 million, hedged by selling 10 million euros one month forward. At expiry it is worth 10.8 million. The manager does a <b>mismatched FX swap</b>: buy 10 million euros spot to close the old hedge and sell 10.8 million one month forward. The old forward's gain or loss is settled in cash.`],
        ['p', `<b>影響對沖取捨的因素變化</b>：遠期折讓擴大、對外幣看法轉好、風險承受力上升，都應減低對沖比率；相反則提高。`, `<b>What shifts the hedge</b>: a wider forward discount, a better view of the foreign currency or higher risk tolerance argue for hedging less; the opposite, for more.`],
        ['key', `沽出有折讓的外幣，對沖有成本；沽出有溢價的外幣，對沖有收益。`, `Selling a currency at a discount costs you; selling one at a premium pays you.`]
      ]
    },
    {
      id: 'l3',
      title: [`降低成本、特別對沖和新興市場`, `Cheaper hedges, special hedges and emerging markets`],
      blocks: [
        ['tbl', { head: [[`做法（持有外幣資產）`, `Method (holding a foreign asset)`], [`代價`, `Trade-off`]], rows: [
          [[`按看法過度或不足對沖`, `Over- or under-hedge on a view`], [`沒有現金成本，但承擔看法錯誤的風險`, `No cash cost, but you bear the risk of being wrong`]],
          [[`買入平價認沽`, `Buy an at-the-money put`], [`完全保障和升幅，最貴`, `Full protection and upside; dearest`]],
          [[`買入價外認沽`, `Buy an out-of-the-money put`], [`較便宜，先承擔部分跌幅`, `Cheaper; bears the first part of a fall`]],
          [[`領口（買認沽、沽認購）`, `Collar (long put, short call)`], [`更便宜或零成本，限制升幅`, `Cheaper or free; caps the upside`]],
          [[`認沽價差`, `Put spread`], [`較便宜，只保障一段範圍`, `Cheaper; protects only a range`]],
          [[`海鷗價差`, `Seagull spread`], [`認沽價差再沽出認購，成本最低；升幅和極端下跌保障均有限`, `A put spread plus a short call: cheapest, but limited upside and tail protection`]],
          [[`奇異期權（觸及生效／失效）`, `Exotics (knock-in / knock-out)`], [`便宜，但保障可能消失`, `Cheap, but protection may vanish`]]] }],
        ['ul', [`<b>交叉對沖（代理對沖）</b>：以相關而流動性較高的貨幣對沖。`, `<b>宏觀對沖</b>：以指數或一籃子工具對沖整體風險，便宜但有基差風險。`, `<b>最小方差對沖比率</b>：以迴歸找出風險最低的比率。`], [`<b>Cross (proxy) hedge</b>: use a related, more liquid currency.`, `<b>Macro hedge</b>: use an index or basket against overall risk; cheap but with basis risk.`, `<b>Minimum-variance hedge ratio</b>: found by regression to give least risk.`]],
        ['f', [`最小方差對沖比率 = ρ(R<sub>DC</sub>, R<sub>FX</sub>) × σ(R<sub>DC</sub>) ÷ σ(R<sub>FX</sub>)`, `Minimum-variance hedge ratio = ρ(R<sub>DC</sub>, R<sub>FX</sub>) × σ(R<sub>DC</sub>) ÷ σ(R<sub>FX</sub>)`], ``],
        ['w', 'fxhedge', {}],
        ['p', `<b>新興市場貨幣</b>：買賣差價闊、流動性在危機時消失；回報非常態、肥尾；利差高令對沖成本大；資本管制可能要用<b>不交收遠期（NDF）</b>，只以淨額現金結算，信用風險較低，但價格可偏離在岸市場。`, `<b>Emerging market currencies</b> have wide spreads and liquidity that vanishes in crises, fat-tailed returns and high rates that make hedging dear. Capital controls may require <b>non-deliverable forwards (NDFs)</b>, settled net in cash: less credit risk, but prices may stray from onshore ones.`],
        ['w', 'essay', { s: [`英國退休人士 Bennett 女士持有 200 萬美元的美國國債，三年後需要套現英鎊。她怕匯率風險，支出全以英鎊計。即期 GBP/USD 1.2500，一年遠期 1.2600。顧問認為美元明年或會輕微升值，但不想完全放棄升值機會。`, `Ms Bennett, a retired UK resident, holds $2 million of US Treasuries and will need sterling in three years. All her spending is in pounds and she dislikes currency risk. Spot GBP/USD is 1.2500 and the one-year forward 1.2600. Her adviser thinks the dollar may rise slightly next year and doesn't want to give up all the gain.`], qs: [
          { q: [`她應採用高還是低的對沖比率？提出三個理由。`, `Should her hedge ratio be high or low? Give three reasons.`], a: [[`高：風險承受力低。`, `High: low risk tolerance.`, 1], [`年期較短，不能等候匯率回歸公平值。`, `A fairly short horizon leaves little time for reversion to fair value.`, 1], [`資產是債券，匯率波幅遠高於債券波幅；支出全以英鎊計。`, `The asset is bonds, whose volatility is dwarfed by the currency's, and all spending is in pounds.`, 1]] },
          { q: [`計算一年遠期對沖的轉倉回報，並說明對她有利還是不利。`, `Calculate the roll yield on a one-year forward hedge and say whether it helps or hurts her.`], a: [[`她沽出美元、買入英鎊：美元遠期 = 1 ÷ 1.2600 = 0.7937，即期 0.8000；（0.7937 − 0.8000）÷ 0.8000 = −0.8%。`, `She sells dollars and buys pounds: the dollar is 1 ÷ 1.2600 = 0.7937 forward against 0.8000 spot; (0.7937 − 0.8000) ÷ 0.8000 = −0.8%.`, 3], [`負數：美元有遠期折讓，對沖每年約花 0.8%。`, `Negative: the dollar is at a forward discount, so hedging costs about 0.8% a year.`, 1]] },
          { q: [`建議一個能保留部分升值機會、並降低期權成本的做法。`, `Recommend a way to keep some upside while lowering option cost.`], a: [[`領口：買入價外美元認沽，沽出價外美元認購；在範圍內保留升跌，以認購期權金抵銷成本。（或買入價外認沽，部分對沖。）`, `A collar: buy an out-of-the-money dollar put and sell an out-of-the-money dollar call; she keeps moves inside the range and the call pays for the put. (Or a partial hedge with OTM puts.)`, 3]] }] }],
        ['key', `每種省錢方法都放棄某些保障或升幅。新興市場對沖常用 NDF。`, `Every saving gives up some protection or upside. Emerging market hedges often use NDFs.`]
      ]
    }
  ],
  quiz: [
    [`外國資產回報 10%，外幣貶 5%。本幣回報是？`, `A foreign asset returns 10% and its currency falls 5%. The domestic return is:`, [[`5.0%`, `5.0%`], [`15.5%`, `15.5%`], [`4.5%`, `4.5%`]], 2, `1.10 × 0.95 − 1。`, `1.10 × 0.95 − 1.`],
    [`哪類投資者最應採用較高對沖比率？`, `Who should use the highest hedge ratio?`, [[`短年期、持有債券的投資者`, `A short-horizon bond investor`], [`長年期、持有股票的投資者`, `A long-horizon equity investor`], [`看好外幣的進取投資者`, `A bold investor bullish on the currency`]], 0, `匯率波幅相對債券很大。`, `Currency volatility is large next to that of bonds.`],
    [`即期 1.3000，一年遠期 1.2870（外幣為基礎）。沽出外幣對沖的轉倉回報約？`, `Spot is 1.3000 and the one-year forward 1.2870 (foreign currency as base). The roll yield from selling it is about:`, [[`+1.0%`, `+1.0%`], [`−1.0%`, `−1.0%`], [`−13.0%`, `−13.0%`]], 1, `−0.013 ÷ 1.30。`, `−0.013 ÷ 1.30.`],
    [`相關系數 0.8，σ(R<sub>DC</sub>) 15%，σ(R<sub>FX</sub>) 10%。最小方差對沖比率是？`, `Correlation is 0.8, σ(R<sub>DC</sub>) 15% and σ(R<sub>FX</sub>) 10%. The minimum-variance hedge ratio is:`, [[`1.20`, `1.20`], [`0.53`, `0.53`], [`0.80`, `0.80`]], 0, `0.8 × 1.5。`, `0.8 × 1.5.`],
    [`套息交易的回報分佈通常：`, `Carry trade returns usually show:`, [[`正偏態、薄尾`, `Positive skew and thin tails`], [`負偏態、肥尾`, `Negative skew and fat tails`], [`完全常態`, `A perfect normal shape`]], 1, `平時小賺，受壓時大虧。`, `Small steady gains, large losses under stress.`],
    [`不交收遠期的特點是：`, `A non-deliverable forward:`, [[`到期交收兩種貨幣本金`, `Delivers both principals`], [`沒有匯率風險`, `Has no currency risk`], [`只以淨額現金結算`, `Settles net in cash`]], 2, `常用於有資本管制的貨幣。`, `It is common where there are capital controls.`]
  ],
  terms: [
    [`轉倉回報`, `Roll yield (currency)`, `遠期向即期靠攏所帶來的回報。`, `Return from a forward converging to spot.`],
    [`貨幣疊加`, `Currency overlay`, `獨立管理組合貨幣敞口的安排。`, `Separate management of a portfolio's currency exposure.`],
    [`最小方差對沖比率`, `Minimum-variance hedge ratio`, `令對沖後波幅最低的比率。`, `The ratio giving the lowest volatility after hedging.`],
    [`交叉對沖`, `Cross hedge (proxy hedge)`, `以相關但不同的貨幣或資產對沖。`, `Hedging with a related but different currency or asset.`],
    [`不交收遠期`, `Non-deliverable forward (NDF)`, `以淨額現金結算的貨幣遠期。`, `A currency forward settled net in cash.`],
    [`海鷗價差`, `Seagull spread`, `認沽價差加沽出認購的低成本對沖。`, `A low-cost hedge: a put spread with a short call.`]
  ]
});
