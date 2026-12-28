/* CFA Level II · Derivatives · LM2 — Valuation of Contingent Claims (original content) */
IF.addModule({
  id: 'l2dr2',
  intro: [
    `期權的回報不對稱，但仍可以用股票和借貸複製。本單元由二項式模型開始，延伸至利率期權和 Black–Scholes–Merton 模型，最後說明希臘字母、delta 對沖和隱含波幅在實際買賣中的用途。`,
    `Options have lopsided payoffs, yet shares and borrowing can still replicate them. This module goes from the binomial model to interest rate options and the Black–Scholes–Merton model, and ends with the Greeks, delta hedging and implied volatility in practice.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`二項式模型`, `The binomial model`],
      blocks: [
        ['f', [`對沖比率 h = (c<sup>+</sup> − c<sup>−</sup>) ÷ (S<sup>+</sup> − S<sup>−</sup>)`, `Hedge ratio h = (c<sup>+</sup> − c<sup>−</sup>) ÷ (S<sup>+</sup> − S<sup>−</sup>)`], `持有 h 股、沽出一份認購期權，兩種結果相同，所以只應賺取無風險利率`, `Own h shares and sell one call: both outcomes are equal, so the position should earn only the risk-free rate`],
        ['f', [`π = (1 + r − d) ÷ (u − d)；期權價值 = [π × c<sup>+</sup> + (1 − π) × c<sup>−</sup>] ÷ (1 + r)`, `π = (1 + r − d) ÷ (u − d); option value = [π × c<sup>+</sup> + (1 − π) × c<sup>−</sup>] ÷ (1 + r)`], `π 是風險中性機率，不是真實機率`, `π is a risk-neutral probability, not a real one`],
        ['p', `因此期權價值是<b>風險中性機率下預期回報的現值</b>。股票的真實預期回報不會出現在公式之中。`, `So an option's value is the <b>present value of its expected payoff under risk-neutral probabilities</b>. The share's real expected return appears nowhere.`],
        ['ex', `例子：兩期模型`, `Example: two periods`, `股價 50，u = 1.20，d = 0.85，每期利率 3%，行使價 52。π = 0.18 ÷ 0.35 = 51.4%。到期股價是 72.00、51.00、36.13。歐式認購 = 51.4%² × 20.00 ÷ 1.03² = 4.99。歐式認沽 = 4.00。`, `The share is at 50, u = 1.20, d = 0.85, the rate 3% a period and the strike 52. π = 0.18 ÷ 0.35 = 51.4%. Final prices are 72.00, 51.00 and 36.13. The European call is 51.4%² × 20.00 ÷ 1.03² = 4.99 and the European put 4.00.`],
        ['p', `<b>美式期權</b>：每個節點比較「繼續持有」和「即時行使」。上例認沽期權在下跌節點（42.50）繼續持有值 7.99，即時行使得 9.50，所以會行使，美式認沽 = 4.72，提早行使溢價 0.71。`, `<b>American options</b>: at each node compare holding with exercising. In the example, at the down node (42.50) the put is worth 7.99 held but 9.50 exercised, so it is exercised; the American put is worth 4.72, an early exercise premium of 0.71.`],
        ['w', 'binom2', {}],
        ['p', `沒有股息時，美式認購期權不應提早行使，價值等於歐式；深度價內的美式認沽期權則可能值得提早行使，因為可以早些收到行使價賺取利息。`, `With no dividends an American call should never be exercised early and equals the European. A deep in-the-money American put may be, because the strike is received sooner and earns interest.`],
        ['ex', `例子：期權套利`, `Example: option arbitrage`, `一期模型算出認購期權值 5.00，h = 0.6，市價 5.40。沽出期權，每份買入 0.6 股，並以無風險利率借入所需資金，可以無風險賺取 0.40 的現值。`, `A one-period model values a call at 5.00 with h = 0.6, but it trades at 5.40. Sell the call, buy 0.6 shares for each and borrow what is needed at the risk-free rate to lock in 0.40 of present value.`],
        ['key', `期權價值 = 風險中性預期回報的現值。美式期權逐個節點檢查提早行使。期權偏貴：沽期權、買 h 股、借錢。`, `Option value = present value of the risk-neutral expected payoff. Check early exercise at every node. If a call is dear: sell it, buy h shares, borrow.`]
      ]
    },
    {
      id: 'l2',
      title: [`利率期權和 BSM 模型`, `Interest rate options and the BSM model`],
      blocks: [
        ['p', `<b>利率期權</b>也可以用利率樹估值：把各節點的回報向後折現，每個節點用<b>該節點自己的利率</b>，上升和下跌的機率都是 50%。`, `<b>Interest rate options</b> are valued on a rate tree: discount payoffs backwards using <b>each node's own rate</b>, with 50% chances of up and down.`],
        ['ex', `例子：利率認購期權`, `Example: a call on a rate`, `今日利率 3.0%；一年後 4.5% 或 2.8%；兩年後 6.2%、4.4%、2.6%。兩年期認購，行使利率 3.5%，本金 100 萬。回報：2.7%、0.9%、0。一年後價值 = 1.8% ÷ 1.045 = 1.722%，和 0.45% ÷ 1.028 = 0.438%。今日 = 1.080% ÷ 1.03 = 1.049%，即 10,487 元。`, `Rates are 3.0% today; 4.5% or 2.8% in a year; 6.2%, 4.4% or 2.6% in two. A two-year call struck at 3.5% on $1 million pays 2.7%, 0.9% or 0. In a year it is worth 1.8% ÷ 1.045 = 1.722% or 0.45% ÷ 1.028 = 0.438%, and today 1.080% ÷ 1.03 = 1.049%, or $10,487.`],
        ['h3', `Black–Scholes–Merton（BSM）模型`, `The Black–Scholes–Merton (BSM) model`],
        ['f', `c = S × N(d<sub>1</sub>) − e<sup>−rT</sup> × K × N(d<sub>2</sub>)`, `p = e<sup>−rT</sup> × K × N(−d<sub>2</sub>) − S × N(−d<sub>1</sub>)`],
        ['ul', [`<b>認購期權</b> = 持有 N(d<sub>1</sub>) 股，並借入 e<sup>−rT</sup>K × N(d<sub>2</sub>)，即槓桿化的股票倉位。`, `<b>認沽期權</b> = 沽空 N(−d<sub>1</sub>) 股，並借出資金。`, `N(d<sub>2</sub>) 是認購期權到期價內的風險中性機率。`], [`A <b>call</b> = own N(d<sub>1</sub>) shares and borrow e<sup>−rT</sup>K × N(d<sub>2</sub>): a leveraged position in the share.`, `A <b>put</b> = short N(−d<sub>1</sub>) shares and lend.`, `N(d<sub>2</sub>) is the risk-neutral probability that the call ends in the money.`]],
        ['p', `<b>假設</b>：價格呈對數常態、連續變動而沒有跳空；波幅和無風險利率已知並固定；可以無限制沽空和借貸；沒有交易成本和稅；歐式期權；股息率已知並固定。現實中波幅會變、價格會跳空，所以模型只是近似。`, `<b>Assumptions</b>: prices are lognormal and move continuously with no jumps; volatility and the risk-free rate are known and constant; short selling and borrowing are unrestricted; no trading costs or tax; European options; any dividend yield is known and constant. In reality volatility changes and prices jump, so the model is an approximation.`],
        ['ex', `例子：由 N(d) 計價值`, `Example: from N(d) to value`, `S = K = 100，r = 3%，波幅 20%，半年期。N(d<sub>1</sub>) = 0.570，N(d<sub>2</sub>) = 0.514。認購 = 57.02 − 98.51 × 0.514 = 6.37，認沽 = 4.88。`, `S = K = 100, r = 3%, volatility 20% and half a year. N(d<sub>1</sub>) = 0.570 and N(d<sub>2</sub>) = 0.514. The call is 57.02 − 98.51 × 0.514 = 6.37 and the put 4.88.`],
        ['tbl', { head: [[`標的`, `Underlying`], [`調整`, `Adjustment`]], rows: [
          [[`有股息率 δ 的股票`, `Share with dividend yield δ`], [`以 S × e<sup>−δT</sup> 取代 S；股息降低認購、提高認沽價值`, `Replace S with S × e<sup>−δT</sup>; dividends lower calls and raise puts`]],
          [[`貨幣`, `Currency`], [`δ 換成外幣無風險利率`, `Use the foreign risk-free rate as δ`]],
          [[`期貨（Black 模型）`, `Futures (Black model)`], [`以期貨價現值取代 S`, `Replace S with the present value of the futures price`]],
          [[`利率期權、掉期期權`, `Rate options, swaptions`], [`Black 模型；標的是 FRA 利率或遠期掉期利率；掉期期權乘以年金因子`, `Black model on the FRA rate or forward swap rate; swaptions multiply by an annuity factor`]]] }],
        ['p', `<b>付方掉期期權</b>（有權付固定）是利率的認購期權；<b>收方掉期期權</b>是利率的認沽期權。相同條款下，買付方加沽收方等於一份遠期付固定掉期。`, `A <b>payer swaption</b> (the right to pay fixed) is a call on rates; a <b>receiver swaption</b> is a put. With the same terms, long payer plus short receiver equals a forward pay-fixed swap.`],
        ['key', `認購 = 買 N(d<sub>1</sub>) 股加借貸。股票用 BSM；期貨、利率和掉期期權用 Black 模型。`, `A call = N(d<sub>1</sub>) shares plus borrowing. Use BSM for shares and currencies; the Black model for futures, rates and swaptions.`]
      ]
    },
    {
      id: 'l3',
      title: [`希臘字母、對沖和隱含波幅`, `The Greeks, hedging and implied volatility`],
      blocks: [
        ['w', 'bsm', {}],
        ['tbl', { head: [[`希臘字母`, `Greek`], [`量度對甚麼的敏感度`, `Sensitivity to`], [`特點`, `Features`]], rows: [
          ['Delta', [`標的價格`, `Underlying price`], [`認購 0 至 1；認沽 −1 至 0`, `Calls 0 to 1; puts −1 to 0`]],
          ['Gamma', [`delta 隨標的價格的變化`, `Change in delta as price moves`], [`買入期權永遠為正；接近平價、快到期時最大`, `Always positive when long; largest at the money near expiry`]],
          ['Vega', [`波幅`, `Volatility`], [`買入認購和認沽都為正；接近平價時最大`, `Positive for long calls and puts; largest at the money`]],
          ['Theta', [`時間過去`, `Passage of time`], [`買入期權通常為負`, `Usually negative when long`]],
          ['Rho', [`無風險利率`, `Risk-free rate`], [`認購為正，認沽為負`, `Positive for calls, negative for puts`]]] }],
        ['h3', `Delta 對沖`, `Delta hedging`],
        ['ex', `例子：沽出 1,000 份認購`, `Example: short 1,000 calls`, `上例認購期權 delta 0.570。交易商沽出 1,000 份（每份一股），要買入 570 股作對沖。股價升至 104，delta 估計 = 6.37 + 0.570 × 4 = 8.65；實際是 8.87。加入 gamma 調整：½ × 0.0278 × 4² = 0.22，估計變成 8.87。`, `The call above has a delta of 0.570. A dealer short 1,000 calls on one share each buys 570 shares to hedge. If the share rises to 104, the delta estimate is 6.37 + 0.570 × 4 = 8.65; the actual value is 8.87. Adding gamma, ½ × 0.0278 × 4² = 0.22, brings the estimate to 8.87.`],
        ['p', `股價變動後 delta 亦改變，所以要不斷調整持股。<b>Gamma 風險</b>是價格突然跳空、來不及調整的風險：沽出期權並作 delta 對沖的人，無論大升還是大跌都會虧損。股票本身 gamma 是零，要用其他期權才能中和 gamma。`, `Delta shifts as the price moves, so the hedge must be rebalanced. <b>Gamma risk</b> is the danger of a jump before you can adjust: a delta-hedged option seller loses on a large move either way. Shares have zero gamma, so only other options can neutralise it.`],
        ['h3', `隱含波幅`, `Implied volatility`],
        ['p', `把期權市價代入 BSM，倒推出的波幅就是<b>隱含波幅</b>，反映市場對將來波幅的看法。如果 BSM 完全正確，所有行使價和年期應有同一隱含波幅；現實中股票指數的低行使價期權隱含波幅較高（<b>波幅傾斜</b>），反映對大跌保障的需求。`, `Solve the BSM model for the volatility that gives the market price and you have <b>implied volatility</b>, the market's view of future volatility. If BSM were exact, it would be the same for every strike and term. In practice low-strike index options have higher implied volatility (the <b>volatility skew</b>), reflecting demand for crash protection.`],
        ['p', `交易員用隱含波幅來報價和比較期權：預期實際波幅會高於隱含波幅，就買入期權並作 delta 對沖；認為隱含波幅過高，就沽出。`, `Traders quote and compare options by implied volatility. If you expect realised volatility above implied, buy options and delta hedge; if implied looks too high, sell.`],
        ['key', `沽出認購要買 delta 股作對沖，並隨價格調整。買入期權 gamma、vega 為正，theta 為負。隱含波幅是期權的共同報價語言。`, `Short calls are hedged by buying delta shares, rebalanced as prices move. Long options have positive gamma and vega and negative theta. Implied volatility is the common language of option prices.`]
      ]
    }
  ],
  quiz: [
    [`u = 1.10，d = 0.95，每期利率 2%。上升的風險中性機率是？`, `u = 1.10, d = 0.95 and the rate is 2% a period. The risk-neutral up probability is:`, [[`46.7%`, `46.7%`], [`50.0%`, `50.0%`], [`53.3%`, `53.3%`]], 0, `0.07 ÷ 0.15 = 46.7%。`, `0.07 ÷ 0.15 = 46.7%.`],
    [`下一期認購值 12 或 0，股價是 60 或 45。對沖比率是？`, `Next period a call is worth 12 or 0 and the share 60 or 45. The hedge ratio is:`, [[`0.20`, `0.20`], [`0.80`, `0.80`], [`1.25`, `1.25`]], 1, `12 ÷ 15 = 0.80。`, `12 ÷ 15 = 0.80.`],
    [`哪種期權最可能值得提早行使？`, `Which option is most likely worth exercising early?`, [[`沒有股息的美式認購`, `An American call, no dividends`], [`平價的美式認購`, `An at-the-money American call`], [`深度價內的美式認沽`, `A deep in-the-money American put`]], 2, `早些收到行使價可以賺取利息。`, `Receiving the strike sooner earns interest.`],
    [`在 BSM 模型中，認購期權相當於：`, `In the BSM model, a call is equivalent to:`, [[`買入股票並借錢`, `Buying shares and borrowing`], [`沽空股票並借出資金`, `Shorting shares and lending`], [`買入股票並借出資金`, `Buying shares and lending`]], 0, `槓桿化的股票倉位。`, `A leveraged share position.`],
    [`以下哪項是 BSM 的假設？`, `Which is an assumption of the BSM model?`, [[`股價可以隨時跳空`, `Prices may jump at any time`], [`波幅固定並已知`, `Volatility is known and constant`], [`期權可以提早行使`, `Options may be exercised early`]], 1, `這是最常被質疑的假設。`, `It is the assumption most often questioned.`],
    [`沽出 2,000 份認沽期權（每份一股），認沽 delta 是 −0.40。怎樣作 delta 對沖？`, `You are short 2,000 puts on one share each with a delta of −0.40. To delta hedge:`, [[`買入 800 股`, `Buy 800 shares`], [`買入 1,200 股`, `Buy 1,200 shares`], [`沽空 800 股`, `Short 800 shares`]], 2, `沽出認沽的 delta 是 +800，要沽空股票抵銷。`, `Short puts have a delta of +800, so short shares to offset it.`],
    [`付方掉期期權等同於：`, `A payer swaption is equivalent to:`, [[`利率的認購期權`, `A call on interest rates`], [`利率的認沽期權`, `A put on interest rates`], [`債券的認購期權`, `A call on bonds`]], 0, `利率上升時，以較低利率付固定更有價值。`, `Paying a lower fixed rate is worth more as rates rise.`],
    [`你認為實際波幅會高於隱含波幅。最合適的部署是？`, `You expect realised volatility to exceed implied. The best position is to:`, [[`沽出期權並作 delta 對沖`, `Sell options and delta hedge`], [`買入期權並作 delta 對沖`, `Buy options and delta hedge`], [`只買入股票`, `Buy only the shares`]], 1, `期權相對便宜，正 gamma 從大波動獲利。`, `The options are cheap and positive gamma gains from large moves.`]
  ],
  terms: [
    [`對沖比率`, `Hedge ratio`, `對沖一份期權所需的標的數量。`, `The units of the underlying needed to hedge one option.`],
    [`風險中性機率`, `Risk-neutral probability`, `令資產預期回報等於無風險利率的機率。`, `Probabilities under which an asset is expected to earn the risk-free rate.`],
    [`Black–Scholes–Merton 模型`, `Black–Scholes–Merton (BSM) model`, `歐式期權的連續時間估值模型。`, `A continuous-time model for valuing European options.`],
    [`掉期期權`, `Swaption`, `有權在將來訂立指定固定利率掉期的期權。`, `An option to enter a swap at a set fixed rate.`],
    [`Gamma 風險`, `Gamma risk`, `價格跳空令 delta 對沖失效的風險。`, `The risk that a price jump defeats a delta hedge.`],
    [`隱含波幅`, `Implied volatility`, `由期權市價倒推的波幅。`, `The volatility backed out of an option's market price.`]
  ]
});
