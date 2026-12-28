/* CFA Level III · Derivatives and Risk Management · LM2 — Swaps, Forwards, and Futures Strategies (original content) */
IF.addModule({
  id: 'l3dr2',
  intro: [
    `毋須買賣相關資產，也能改變組合的利率、貨幣、股票和波幅敞口。本單元說明掉期、遠期和期貨怎樣達到目標，並計算所需合約數量。`,
    `Rate, currency, equity and volatility exposure can all be changed without trading the underlying assets. This module shows how swaps, forwards and futures do it, and how to size the position.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`改變利率風險`, `Changing interest rate risk`],
      blocks: [
        ['p', `<b>利率掉期</b>：支付固定、收取浮動，會<b>降低</b>組合存續期；收取固定則<b>提高</b>。浮息借款人想鎖定成本，便支付固定。`, `In an <b>interest rate swap</b>, paying fixed and receiving floating <b>lowers</b> a portfolio's duration; receiving fixed <b>raises</b> it. A floating-rate borrower pays fixed to lock in cost.`],
        ['f', [`名義額 = [(目標存續期 − 現時存續期) ÷ 掉期存續期] × 組合市值`, `Notional = [(target duration − current duration) ÷ swap duration] × portfolio value`], ``],
        ['ex', `例子：以掉期降低存續期`, `Example: cutting duration with a swap`, `組合 1 億元，存續期 7，目標 5；五年期支付固定掉期的存續期是 −4。名義額 =（5 − 7）÷（−4）× 1 億 = 5,000 萬元。`, `A $100 million portfolio has a duration of 7 and a target of 5. A five-year pay-fixed swap has a duration of −4. Notional = (5 − 7) ÷ (−4) × $100 million = $50 million.`],
        ['p', `<b>利率遠期和期貨</b>可鎖定短期借貸利率。<b>債券期貨</b>以最便宜可交割債券（CTD）定價，沽出降低存續期，買入提高。`, `<b>Forward rate agreements and rate futures</b> lock in short-term rates. <b>Bond futures</b> track the cheapest-to-deliver bond (CTD): sell to cut duration, buy to raise it.`],
        ['f', [`合約數 = [(目標 BPV − 組合 BPV) ÷ CTD 的 BPV] × 轉換因子`, `Contracts = [(target BPV − portfolio BPV) ÷ BPV of CTD] × conversion factor`], `BPV = 市值 × 修正存續期 × 0.0001`, `BPV = value × modified duration × 0.0001`],
        ['w', 'futdur', {}],
        ['ex', `例子：債券期貨`, `Example: bond futures`, `組合 5,000 萬，存續期 5.4，BPV 27,000；目標 4.0，即 20,000。CTD 每張 BPV 85，轉換因子 0.9：−7,000 ÷ 85 × 0.9 = −74.1，沽出 74 張。`, `A $50 million portfolio with a duration of 5.4 has a BPV of 27,000; the target of 4.0 means 20,000. With a CTD BPV of 85 a contract and a conversion factor of 0.9: −7,000 ÷ 85 × 0.9 = −74.1, so sell 74.`],
        ['key', `支付固定或沽出期貨，都降低存續期。`, `Paying fixed or selling futures both lower duration.`]
      ]
    },
    {
      id: 'l2',
      title: [`貨幣和股票風險`, `Currency and equity risk`],
      blocks: [
        ['p', `<b>跨貨幣基差掉期</b>：期初交換本金，期內交換利息，期末按<b>原本匯率</b>換回本金。企業可在融資較便宜的市場發債，再換成所需貨幣。<b>基差</b>反映對某貨幣（通常是美元）的額外需求。`, `A <b>cross-currency basis swap</b> exchanges principal at the start, interest along the way, and principal back at the <b>original rate</b>. A company can borrow where it is cheapest and swap into the currency it needs. The <b>basis</b> reflects extra demand for one currency, usually the US dollar.`],
        ['p', `<b>貨幣遠期和期貨</b>：遠期可客製金額和日期；期貨標準化、每日按市價計算。將收外幣，便沽出外幣遠期。`, `<b>Currency forwards</b> are tailored in amount and date; <b>futures</b> are standardised and marked to market. If you will receive foreign currency, sell it forward.`],
        ['p', `<b>股票掉期</b>：支付固定、浮動或另一指數回報，收取某指數總回報。毋須買賣股票便可取得或轉走敞口，但沒有投票權，並有對手風險。`, `An <b>equity swap</b> pays fixed, floating or another index's return and receives an equity total return. It adds or removes exposure without trading shares, but gives no votes and carries counterparty risk.`],
        ['f', [`股票期貨合約數 = [(目標貝他 − 現時貝他) ÷ 期貨貝他] ×（組合市值 ÷ 每張期貨價值）`, `Equity futures = [(target beta − current beta) ÷ futures beta] × (portfolio value ÷ value of one contract)`], ``],
        ['w', 'futbeta', {}],
        ['ex', `例子：暫時由股轉債`, `Example: a temporary shift from stocks to bonds`, `組合 2 億元，股票 60%（貝他 1.0）、債券 40%（存續期 5）。想減股票 10%、增債券 10%，即 2,000 萬元。先沽出股票期貨 2,000 萬（貝他由 1 變 0），把該部分變成合成現金；再買入債券期貨，使 2,000 萬現金的存續期由約 0 升至 5（BPV 10,000）。交易快、成本低，亦不影響現有經理。`, `A $200 million fund is 60% equities (beta 1.0) and 40% bonds (duration 5). To move 10%, or $20 million, from equities to bonds: sell $20 million of equity futures, taking that slice's beta from 1 to 0 and making synthetic cash; then buy bond futures to lift its duration from about 0 to 5, a BPV of 10,000. It is quick and cheap, and leaves the managers undisturbed.`],
        ['p', `<b>現金股票化</b>：以期貨把組合內的閒置現金變成股票敞口，減少現金拖累。`, `<b>Cash equitisation</b> uses futures to turn idle cash into equity exposure and reduce cash drag.`],
        ['key', `由股轉債要兩步：沽股票期貨變現金，再買債券期貨加存續期。`, `Equity to bonds takes two steps: sell equity futures to make cash, then buy bond futures to add duration.`]
      ]
    },
    {
      id: 'l3',
      title: [`波幅衍生工具和推斷市場預期`, `Volatility derivatives and market expectations`],
      blocks: [
        ['p', `<b>VIX 期貨</b>反映市場對未來 30 日 S&amp;P 500 隱含波幅的看法。期限結構通常<b>向上</b>：長期持有者每月要以較高價轉倉，產生負<b>轉倉回報</b>；因此作長期保險，成本不菲。VIX 本身不可直接買賣。`, `<b>VIX futures</b> reflect the expected 30-day implied volatility of the S&amp;P 500. The curve usually slopes <b>up</b>, so a long holder rolls into dearer contracts and suffers negative <b>roll yield</b>: costly as permanent insurance. The VIX itself can't be traded.`],
        ['f', [`方差名義額 = Vega 名義額 ÷（2 × 行使波幅）；結算 = 方差名義額 ×（實現波幅² − 行使波幅²）`, `Variance notional = vega notional ÷ (2 × strike volatility); settlement = variance notional × (realised² − strike²)`], `期中價值以已過時間加權實現和隱含方差，再折現`, `Before expiry, weight realised and implied variance by time, then discount`],
        ['ex', `例子：方差掉期`, `Example: variance swap`, `Vega 名義額 5 萬元，行使波幅 20%，實現 25%。方差名義額 = 50,000 ÷ 40 = 1,250；結算 = 1,250 ×（625 − 400）= 281,250 元，高於 5 個百分點 × 5 萬 = 25 萬。如實現 15%，虧損 218,750 元。升時多賺、跌時少虧，即凸性。`, `Vega notional is $50,000, the strike 20% and realised volatility 25%. Variance notional is 50,000 ÷ 40 = 1,250, and settlement 1,250 × (625 − 400) = $281,250, more than 5 points × $50,000 = $250,000. At 15% realised, the loss is $218,750. Gaining more and losing less is convexity.`],
        ['w', 'varswap', {}],
        ['h3', `從價格推斷預期`, `Reading expectations from prices`],
        ['f', [`加息概率 =（期貨隱含利率 − 現時利率）÷（加息後利率 − 現時利率）`, `Probability of a hike = (rate implied by futures − current rate) ÷ (rate after hike − current rate)`], `隱含利率 = 100 − 聯邦基金期貨價格`, `Implied rate = 100 − fed funds futures price`],
        ['ex', `例子：加息概率`, `Example: probability of a hike`, `聯邦基金期貨報 97.40，隱含 2.60%。現時有效利率 2.50%，加息 0.25% 後是 2.75%。概率 =（2.60 − 2.50）÷ 0.25 = 40%。其他工具：通脹掉期推斷通脹預期；股票期權推斷波幅；CDS 推斷違約風險。`, `Fed funds futures trade at 97.40, implying 2.60%. The effective rate is 2.50% and would be 2.75% after a quarter-point hike. Probability = (2.60 − 2.50) ÷ 0.25 = 40%. Other tools: inflation swaps for inflation, equity options for volatility, CDS for default risk.`],
        ['w', 'essay', { s: [`Meridian 基金有 3 億元：股票 1.8 億（貝他 1.2）、債券 1.2 億（存續期 6.0）。投資總監想在未來三個月：(a) 把股票部分的貝他降至 0.9；(b) 把債券存續期升至 7.5。股票期貨：價格 3,000，乘數 100，貝他 1.0。債券期貨：CTD BPV 90，轉換因子 0.8。`, `The Meridian fund has $300 million: $180 million in equities (beta 1.2) and $120 million in bonds (duration 6.0). For the next three months the CIO wants to (a) cut the equity beta to 0.9 and (b) raise bond duration to 7.5. Equity futures: price 3,000, multiplier 100, beta 1.0. Bond futures: CTD BPV 90, conversion factor 0.8.`], qs: [
          { q: [`計算兩種期貨的合約數和方向。`, `Calculate the number of each contract and whether to buy or sell.`], a: [[`股票：（0.9 − 1.2）÷ 1.0 × 1.8 億 ÷ 300,000 = −180，沽出 180 張。`, `Equity: (0.9 − 1.2) ÷ 1.0 × 180 million ÷ 300,000 = −180, so sell 180.`, 3], [`債券：增加 BPV = 1.2 億 × 1.5 × 0.0001 = 18,000；÷ 90 × 0.8 = 160，買入 160 張。`, `Bonds: extra BPV = 120 million × 1.5 × 0.0001 = 18,000; ÷ 90 × 0.8 = 160, so buy 160.`, 3]] },
          { q: [`為何以期貨比買賣證券更合適？舉兩個理由及一項風險。`, `Why use futures instead of trading securities? Give two reasons and one risk.`], a: [[`短期改變：成本低、執行快。`, `For a temporary change they are cheaper and faster.`, 1], [`不影響現有經理的持倉和選股。`, `They don't disturb managers' holdings and selection.`, 1], [`風險：基差風險、曲線非平行移動，或保證金的流動性需要。`, `Risks: basis risk, non-parallel curve moves, or the liquidity needed for margin.`, 1]] }] }],
        ['key', `方差掉期具凸性。期貨價格內含市場對利率的概率看法。`, `Variance swaps are convex. Futures prices contain the market's odds on rates.`]
      ]
    }
  ],
  quiz: [
    [`想降低債券組合存續期，應：`, `To reduce a bond portfolio's duration:`, [[`進入收取固定的掉期`, `Enter a receive-fixed swap`], [`進入支付固定的掉期`, `Enter a pay-fixed swap`], [`買入債券期貨`, `Buy bond futures`]], 1, `支付固定的存續期是負數。`, `Paying fixed has negative duration.`],
    [`股票 5,000 萬，貝他 1.0，目標 0.6，每張期貨值 25 萬（貝他 1）。應：`, `Equities of $50 million have a beta of 1.0; the target is 0.6 and a contract is worth $250,000 (beta 1). You should:`, [[`沽出 80 張`, `Sell 80`], [`買入 80 張`, `Buy 80`], [`沽出 200 張`, `Sell 200`]], 0, `−0.4 × 200。`, `−0.4 × 200.`],
    [`Vega 名義額 10 萬，行使波幅 25%。方差名義額是？`, `Vega notional is 100,000 and the strike 25%. Variance notional is:`, [[`4,000`, `4,000`], [`1,000`, `1,000`], [`2,000`, `2,000`]], 2, `100,000 ÷ 50。`, `100,000 ÷ 50.`],
    [`在跨貨幣掉期的期末，本金怎樣交換？`, `At the end of a cross-currency swap, principal is exchanged at:`, [[`期初的匯率`, `The initial exchange rate`], [`期末即期匯率`, `The final spot rate`], [`期末遠期匯率`, `The final forward rate`]], 0, `因此沒有匯率風險。`, `So there is no exchange risk on it.`],
    [`長期持有 VIX 期貨多頭，最常見的不利因素是？`, `The usual drawback of a long-term long VIX futures position is:`, [[`沒有升幅`, `No upside`], [`負轉倉回報`, `Negative roll yield`], [`高額股息`, `High dividends`]], 1, `期限結構通常向上。`, `The curve normally slopes up.`],
    [`期貨隱含利率 4.10%，現時 4.00%，加息後 4.25%。加息概率約？`, `Futures imply 4.10%, the current rate is 4.00% and it would be 4.25% after a hike. The probability is about:`, [[`10%`, `10%`], [`25%`, `25%`], [`40%`, `40%`]], 2, `0.10 ÷ 0.25。`, `0.10 ÷ 0.25.`]
  ],
  terms: [
    [`基點價值`, `Basis point value (BPV)`, `孳息率變動一個基點時價值的變化。`, `Change in value for a one basis point change in yield.`],
    [`最便宜可交割債券`, `Cheapest-to-deliver (CTD)`, `交割時對沽方最有利的債券。`, `The bond most profitable for the short to deliver.`],
    [`現金股票化`, `Cash equitisation`, `以期貨把現金變成股票敞口。`, `Using futures to turn cash into equity exposure.`],
    [`方差掉期`, `Variance swap`, `按實現方差與行使方差之差結算的合約。`, `A contract settled on realised less strike variance.`],
    [`Vega 名義額`, `Vega notional`, `波幅每變動一個百分點的約略盈虧。`, `Approximate gain or loss per point of volatility.`],
    [`跨貨幣基差`, `Cross-currency basis`, `跨貨幣掉期中偏離利率平價的差距。`, `The deviation from interest parity in a currency swap.`]
  ]
});
