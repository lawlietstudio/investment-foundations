/* CFA Level III · Derivatives and Risk Management · LM1 — Options Strategies (original content) */
IF.addModule({
  id: 'l3dr1',
  intro: [
    `期權可以改變組合的回報形狀：收取期權金、買保險、限制成本，或押注波幅。本單元逐一計算常見策略的盈虧，並按市場看法和波幅看法選擇策略。`,
    `Options reshape a portfolio's payoff: they earn premium, buy insurance, cap costs or bet on volatility. This module works out the profit of common strategies and matches them to views on direction and volatility.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`合成倉位、備兌認購和保護性認沽`, `Synthetics, covered calls and protective puts`],
      blocks: [
        ['tbl', { head: [[`想得到`, `Want`], [`組合（同行使價、同到期）`, `Build (same strike and expiry)`]], rows: [
          [[`合成長倉遠期`, `Synthetic long forward`], [`買入認購 + 沽出認沽`, `Long call + short put`]],
          [[`合成認沽`, `Synthetic put`], [`沽出股票 + 買入認購`, `Short stock + long call`]],
          [[`合成認購`, `Synthetic call`], [`持有股票 + 買入認沽`, `Long stock + long put`]]] }],
        ['p', `<b>備兌認購</b>：持有股票並沽出認購。用途：<b>增加收益</b>、<b>按目標價減持</b>、<b>套現期權金</b>。代價是放棄行使價以上的升幅，而下跌風險幾乎全留。`, `<b>Covered call</b>: own the stock, sell a call. Uses: <b>yield enhancement</b>, <b>reducing a position at a target price</b>, <b>realising premium</b>. The price is giving up gains above the strike while keeping nearly all the downside.`],
        ['f', [`備兌認購：最大盈利 =（X − S<sub>0</sub>）+ c；最大虧損 = S<sub>0</sub> − c；打和 = S<sub>0</sub> − c`, `Covered call: max gain = (X − S<sub>0</sub>) + c; max loss = S<sub>0</sub> − c; break-even = S<sub>0</sub> − c`], ``],
        ['f', [`保護性認沽：最大盈利 = 無上限；最大虧損 =（S<sub>0</sub> − X）+ p；打和 = S<sub>0</sub> + p`, `Protective put: max gain unlimited; max loss = (S<sub>0</sub> − X) + p; break-even = S<sub>0</sub> + p`], ``],
        ['ex', `例子：同一隻股票，兩種做法`, `Example: one stock, two choices`, `股價 50。沽出 55 認購收 2：最大盈利 7，打和 48。買入 47 認沽付 1.5：最大虧損 4.5，打和 51.5。前者適合預期橫行、波幅偏高；後者適合看好但擔心短期下跌。`, `The stock is at 50. Selling a 55 call for 2 gives a maximum gain of 7 and a break-even of 48. Buying a 47 put for 1.5 gives a maximum loss of 4.5 and a break-even of 51.5. The first suits a flat outlook with rich volatility; the second a holder who is bullish but fears a short-term fall.`],
        ['w', 'ostrat', { title: [`備兌認購`, `Covered call`], stock: 1, s0: 50, st: 58, legs: [{ t: 'c', n: -1, k: 55, c: 2 }] }],
        ['w', 'ostrat', { title: [`保護性認沽`, `Protective put`], stock: 1, s0: 50, st: 40, legs: [{ t: 'p', n: 1, k: 47, c: 1.5 }] }],
        ['p', `<b>Delta 看法</b>：股票 delta 是 1。備兌認購 = 1 − 認購 delta；保護性認沽 = 1 + 認沽 delta（負數）。兩者都減低 delta。沽出認沽並存入足夠現金（<b>現金擔保認沽</b>），盈虧與備兌認購相同。`, `<b>In delta terms</b> a share is 1. A covered call is 1 less the call delta, and a protective put 1 plus the (negative) put delta: both cut exposure. Selling a put backed by enough cash (a <b>cash-secured put</b>) has the same payoff as a covered call.`],
        ['p', `<b>沽空股票的對沖</b>：買入認購，設定最高買回價，像倒轉的保護性認沽。沽空並沽出認沽，則收取期權金但放棄行使價以下的盈利。`, `<b>With a short stock position</b>: buying a call caps the buy-back price, like a protective put upside down. Selling a put earns premium but gives up gains below the strike.`],
        ['key', `備兌認購減低波幅、犧牲升幅；保護性認沽保留升幅、付出保費。`, `A covered call trims volatility and upside; a protective put keeps the upside for a premium.`]
      ]
    },
    {
      id: 'l2',
      title: [`價差、跨式和領口`, `Spreads, straddles and collars`],
      blocks: [
        ['tbl', { head: [[`策略`, `Strategy`], [`組成`, `Build`], [`看法`, `View`]], rows: [
          [[`牛市價差`, `Bull spread`], [`買入低行使價、沽出高行使價（認購或認沽）`, `Buy the lower strike, sell the higher (calls or puts)`], [`溫和看好`, `Mildly bullish`]],
          [[`熊市價差`, `Bear spread`], [`買入高行使價、沽出低行使價`, `Buy the higher strike, sell the lower`], [`溫和看淡`, `Mildly bearish`]],
          [[`跨式`, `Straddle`], [`同行使價買入認購和認沽`, `Buy a call and a put at one strike`], [`方向不明，預期波幅高於市場所定`, `No direction; expects more volatility than priced`]],
          [[`領口`, `Collar`], [`持股 + 買入認沽 + 沽出認購`, `Stock + long put + short call`], [`鎖定範圍；可做到零成本`, `Locks in a range; may cost nothing`]],
          [[`日曆價差（長）`, `Long calendar spread`], [`沽出近期、買入遠期，行使價相同`, `Sell the near expiry, buy the far one at the same strike`], [`近期平靜，其後變動或波幅上升`, `Quiet now, movement or higher volatility later`]]] }],
        ['ex', `例子：牛市認購價差`, `Example: bull call spread`, `買入 50 認購付 4，沽出 60 認購收 1，淨付 3。最大虧損 3，最大盈利 60 − 50 − 3 = 7，打和 53。相比單買認購，成本低四分之一，但升幅封頂。`, `Buy the 50 call for 4, sell the 60 for 1, net cost 3. The maximum loss is 3, the maximum gain 60 − 50 − 3 = 7 and the break-even 53. It costs a quarter less than the call alone but caps the gain.`],
        ['w', 'ostrat', { title: [`牛市認購價差`, `Bull call spread`], st: 58, legs: [{ t: 'c', n: 1, k: 50, c: 4 }, { t: 'c', n: -1, k: 60, c: 1 }] }],
        ['ex', `例子：跨式的打和波幅`, `Example: a straddle's break-even volatility`, `股價 50，50 認購 4，50 認沽 3.5，合共 7.5。打和 42.5 和 57.5，即須變動 15%。餘下 63 個交易日：年化約 15% × √(252 ÷ 63) = 30%。預期實現波幅高於 30% 才值得買入。`, `The stock is at 50; the 50 call costs 4 and the put 3.5, 7.5 in total. Break-evens are 42.5 and 57.5, a 15% move. With 63 trading days left, that is about 15% × √(252 ÷ 63) = 30% a year. Buy only if you expect realised volatility above 30%.`],
        ['w', 'ostrat', { title: [`長跨式`, `Long straddle`], st: 60, legs: [{ t: 'c', n: 1, k: 50, c: 4 }, { t: 'p', n: 1, k: 50, c: 3.5 }] }],
        ['w', 'ostrat', { title: [`領口`, `Collar`], stock: 1, s0: 50, st: 42, legs: [{ t: 'p', n: 1, k: 47, c: 1.5 }, { t: 'c', n: -1, k: 55, c: 2 }] }],
        ['key', `價差以有限升幅換取較低成本。跨式買的是波幅，不是方向。`, `Spreads trade capped gain for lower cost. A straddle buys volatility, not direction.`]
      ]
    },
    {
      id: 'l3',
      title: [`波幅偏斜和選擇策略`, `Volatility skew and choosing a strategy`],
      blocks: [
        ['p', `<b>隱含波幅</b>按行使價和到期日而異，合稱<b>波幅曲面</b>。股票市場常見<b>偏斜（skew）</b>：價外認沽的隱含波幅較高，價外認購較低，因為投資者需要保險，並怕急跌。如果兩邊價外都較高，稱為<b>微笑</b>。`, `<b>Implied volatility</b> varies with strike and expiry, forming a <b>volatility surface</b>. Equity markets usually show a <b>skew</b>: out-of-the-money puts have higher implied volatility and out-of-the-money calls lower, as investors want insurance and fear crashes. When both wings are higher it is a <b>smile</b>.`],
        ['ul', [`<b>風險逆轉</b>（買入認購、沽出認沽）：當認沽相對認購過貴時，賺取偏斜收窄，一般以 delta 對沖。`, `期限結構多為<b>向上</b>；市場受壓時倒掛，近期波幅最高。長日曆價差受遠期波幅上升得益。`, `<b>時間值</b>：買入期權每日失去時間值，臨近到期時平價期權流失最快。`], [`<b>Risk reversal</b> (long call, short put): when puts are too dear relative to calls, gains as the skew narrows; usually delta-hedged.`, `The term structure normally slopes <b>up</b> and inverts under stress, with near-term volatility highest. A long calendar spread gains when longer-dated volatility rises.`, `<b>Time decay</b> costs the option buyer daily, fastest for at-the-money options near expiry.`]],
        ['tbl', { head: [[`方向 ＼ 波幅`, `Direction \\ volatility`], [`預期波幅跌`, `Volatility to fall`], [`不變`, `Unchanged`], [`預期波幅升`, `Volatility to rise`]], rows: [
          [[`看淡`, `Bearish`], [`沽出認購`, `Sell calls`], [`熊市價差`, `Bear spread`], [`買入認沽`, `Buy puts`]],
          [[`中性`, `Neutral`], [`沽出跨式`, `Sell straddle`], [`日曆價差`, `Calendar spread`], [`買入跨式`, `Buy straddle`]],
          [[`看好`, `Bullish`], [`沽出認沽`, `Sell puts`], [`牛市價差`, `Bull spread`], [`買入認購`, `Buy calls`]]] }],
        ['p', `<b>調整股票敞口</b>：經理持有大量股票而想增加收益，可沽出短期價外認購；想以較低價建倉，可沽出現金擔保認沽；想保留升幅而把下跌限制在 5%，可買入認沽，或以領口減低成本。`, `<b>Shaping equity exposure</b>: to earn more on a large holding, sell short-dated out-of-the-money calls; to buy in at a lower price, sell cash-secured puts; to keep upside while limiting a fall to about 5%, buy a put, or a collar to cut the cost.`],
        ['w', 'essay', { s: [`Delgado 女士持有 10,000 股 Orbix（現價 80 元），一個月後公布業績。她想保留股票，把虧損限制在每股約 6 元以內，並盡量減少現金支出。三個月期權：76 認沽 2.20；88 認購 2.00；80 認購 4.60；80 認沽 4.20。`, `Ms Delgado owns 10,000 shares of Orbix at $80, with results due in a month. She wants to keep the shares, limit her loss to about $6 a share and spend as little cash as possible. Three-month options: 76 put 2.20; 88 call 2.00; 80 call 4.60; 80 put 4.20.`], qs: [
          { q: [`建議一個策略，並計算淨成本、最大虧損、最大盈利和打和價（每股）。`, `Recommend a strategy and calculate its net cost, maximum loss, maximum gain and break-even per share.`], a: [[`領口：買入 76 認沽、沽出 88 認購。`, `A collar: buy the 76 put and sell the 88 call.`, 2], [`淨成本 0.20；最大虧損 80 − 76 + 0.20 = 4.20。`, `Net cost 0.20; maximum loss 80 − 76 + 0.20 = 4.20.`, 2], [`最大盈利 88 − 80 − 0.20 = 7.80；打和 80.20。`, `Maximum gain 88 − 80 − 0.20 = 7.80; break-even 80.20.`, 2]] },
          { q: [`她的朋友認為業績會令股價大幅變動，但方向不明，並且沒有持股。建議策略並計算兩個打和價。`, `Her friend, who owns no shares, expects a big move but not its direction. Recommend a strategy and find both break-evens.`], a: [[`買入 80 跨式，成本 4.60 + 4.20 = 8.80。`, `Buy the 80 straddle for 4.60 + 4.20 = 8.80.`, 2], [`打和 71.20 和 88.80。`, `Break-evens are 71.20 and 88.80.`, 1]] },
          { q: [`解釋為何業績公布後，跨式即使股價有變動仍可能虧損。`, `Explain why the straddle may lose after the results even if the price moves.`], a: [[`公布後不確定性消除，隱含波幅下降；期權時間值亦流失；股價變動如不足以抵銷，便虧損。`, `Once the news is out, implied volatility drops and time value decays; unless the move is large enough to offset both, the position loses.`, 3]] }] }],
        ['key', `先問方向，再問波幅，最後看成本。股票偏斜令價外認沽較貴。`, `Ask direction first, volatility second and cost last. Equity skew makes out-of-the-money puts dear.`]
      ]
    }
  ],
  quiz: [
    [`股價 40，沽出 45 認購收 1.5 並持有股票。最大盈利是？`, `You hold stock at 40 and sell a 45 call for 1.5. The maximum gain is:`, [[`6.5`, `6.5`], [`5.0`, `5.0`], [`1.5`, `1.5`]], 0, `5 + 1.5。`, `5 + 1.5.`],
    [`買入 30 認沽付 3，沽出 25 認沽收 1。打和價是？`, `Buy a 30 put for 3 and sell a 25 put for 1. The break-even price is:`, [[`32`, `32`], [`28`, `28`], [`27`, `27`]], 1, `30 − 淨支出 2。`, `30 less the net cost of 2.`],
    [`預期股價橫行而隱含波幅偏高，最合適的是：`, `You expect a flat price and think implied volatility is too high. The best choice is to:`, [[`買入跨式`, `Buy a straddle`], [`買入認購`, `Buy a call`], [`沽出跨式`, `Sell a straddle`]], 2, `賺取期權金和波幅下跌。`, `It earns premium and gains as volatility falls.`],
    [`股票市場的典型偏斜是：`, `The typical equity skew shows:`, [[`價外認沽隱含波幅較高`, `Higher implied volatility for OTM puts`], [`價外認購隱含波幅較高`, `Higher implied volatility for OTM calls`], [`所有行使價波幅相同`, `The same volatility at every strike`]], 0, `反映對下跌保險的需求。`, `It reflects demand for downside insurance.`],
    [`持有股票並買入認沽，等於：`, `Long stock plus a long put is equivalent to a:`, [[`合成短倉遠期`, `Synthetic short forward`], [`合成認購`, `Synthetic call`], [`備兌認購`, `Covered call`]], 1, `另加債券。`, `Together with a bond.`],
    [`長日曆價差最能受惠於：`, `A long calendar spread gains most when:`, [[`股價即時大幅變動`, `The price jumps at once`], [`遠期隱含波幅下跌`, `Longer-dated volatility falls`], [`近期平靜、遠期波幅上升`, `It is calm now and far volatility rises`]], 2, `沽出的近期期權失去時間值，買入的遠期期權升值。`, `The short near option decays while the long far one gains.`]
  ],
  terms: [
    [`備兌認購`, `Covered call`, `持有股票並沽出認購期權。`, `Owning a stock and selling a call on it.`],
    [`保護性認沽`, `Protective put`, `持有股票並買入認沽期權。`, `Owning a stock and buying a put on it.`],
    [`領口`, `Collar`, `持股、買入認沽並沽出認購。`, `Stock with a long put and a short call.`],
    [`跨式`, `Straddle`, `同行使價、同到期的認購加認沽。`, `A call and a put with the same strike and expiry.`],
    [`波幅偏斜`, `Volatility skew`, `隱含波幅隨行使價下降而上升的形態。`, `Implied volatility rising as the strike falls.`],
    [`風險逆轉`, `Risk reversal`, `買入認購並沽出認沽（或相反）。`, `A long call with a short put, or the reverse.`]
  ]
});
