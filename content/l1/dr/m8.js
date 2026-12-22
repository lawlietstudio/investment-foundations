/* CFA Level I · Derivatives · LM8 — Pricing and Valuation of Options (original content) */
IF.addModule({
  id: 'dr8',
  intro: [
    `期權的價值由兩部分組成：立即行使可得的行使價值，以及到期前價格可能進一步有利變動所帶來的時間價值。本單元解釋行使價值、價內價外和時間價值，分析標的價格、行使價、時間、利率、波動率和收入怎樣影響期權價值，再說明套利和複製用於期權時與遠期承諾有甚麼分別，以及由此得出的價值上下限。`,
    `An option's value has two parts: the exercise value it would yield if exercised now, and the time value from the chance that prices move further in its favour before expiry. This module explains exercise value, moneyness and time value, analyses how the underlying price, exercise price, time, interest rates, volatility and income affect option values, and shows how arbitrage and replication work differently for options than for forward commitments, along with the value bounds that follow.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`行使價值、價內價外和時間價值`, `Exercise value, moneyness and time value`],
      blocks: [
        ['p', `期權的行使價值（exercise value，又稱內在價值）是立即行使可以得到的金額：認購期權是 max(0, S − X)，認沽期權是 max(0, X − S)。按行使價值，期權可以分為：`,
              `An option's exercise value, also called intrinsic value, is what it would pay if exercised now: max(0, S − X) for a call and max(0, X − S) for a put. By exercise value, options are:`],
        ['ul', [`<b>價內</b>（in the money）：行使價值大於零，即認購期權 S 大於 X，認沽期權 S 低於 X。`,
                `<b>平價</b>（at the money）：S 等於 X。`,
                `<b>價外</b>（out of the money）：行使價值為零，即認購期權 S 低於 X，認沽期權 S 大於 X。`],
               [`<b>In the money</b>: exercise value above zero, meaning S above X for a call and S below X for a put.`,
                `<b>At the money</b>: S equals X.`,
                `<b>Out of the money</b>: exercise value of zero, meaning S below X for a call and S above X for a put.`]],
        ['f', [`期權價值 = 行使價值 + 時間價值`, `Option value = exercise value + time value`], `期權價值的兩個組成部分`, `The two components of option value`],
        ['p', `時間價值反映到期前標的價格可能進一步有利變動的機會。到期時間越長，時間價值通常越高；隨着到期日接近，時間價值逐漸消失，到期時等於零。美式期權可以隨時行使，所以價值不會低於行使價值；但大幅價內的歐式認沽期權，時間價值可以是負數，因為持有人不能立即行使、收取行使價。`,
              `Time value reflects the chance that the underlying moves further in the option's favour before expiry. The more time left, the higher the time value as a rule; it decays as expiry approaches and is zero at expiry. An American option can be exercised at any time, so it is never worth less than its exercise value; but a deep in-the-money European put can have negative time value, because the holder cannot exercise now and collect the exercise price.`],
        ['ex', `例子：分拆期權價值`, `Example: splitting an option's value`,
              `股價 105。行使價 100 的認購期權價格 9：價內，行使價值 5，時間價值 4。行使價 100 的認沽期權價格 2.5：價外，行使價值 0，時間價值 2.5。如果股價維持 105 直到到期，認購期權的價值會逐步降至 5，認沽期權降至 0。`,
              `The share trades at 105. A call with an exercise price of 100 costs 9: it is in the money, with exercise value 5 and time value 4. A put with an exercise price of 100 costs 2.5: it is out of the money, with exercise value 0 and time value 2.5. If the share stays at 105 until expiry, the call's value drifts down to 5 and the put's to 0.`],
        ['w', 'optval', {}],
        ['key', `行使價值：認購 max(0, S − X)，認沽 max(0, X − S)；行使價值大於零為價內，S = X 為平價，等於零為價外。期權價值 = 行使價值 + 時間價值，時間價值隨到期日接近而消失；大幅價內的歐式認沽期權時間價值可以是負數。`,
                `Exercise value is max(0, S − X) for a call and max(0, X − S) for a put; positive is in the money, S = X at the money, zero out of the money. Option value = exercise value + time value, and time value decays toward expiry; a deep in-the-money European put can have negative time value.`]
      ]
    },
    {
      id: 'l2',
      title: [`影響期權價值的因素`, `Factors that drive option values`],
      blocks: [
        ['tbl', {
          head: [[`因素上升`, `When this rises`], [`認購期權`, `Call value`], [`認沽期權`, `Put value`], [`原因`, `Why`]],
          rows: [
            [[`標的價格`, `Underlying price`], [`上升`, `Rises`], [`下跌`, `Falls`], [`認購的行使價值增加，認沽的減少`, `The call's exercise value grows, the put's shrinks`]],
            [[`行使價`, `Exercise price`], [`下跌`, `Falls`], [`上升`, `Rises`], [`買入的價格更高，賣出的價格更高`, `A higher price to buy at, or to sell at`]],
            [[`到期時間`, `Time to expiry`], [`上升`, `Rises`], [`通常上升`, `Usually rises`], [`有利變動的機會更多；大幅價內的歐式認沽可能例外`, `More chance of a favourable move; deep in-the-money European puts may be an exception`]],
            [[`無風險利率`, `Risk-free rate`], [`上升`, `Rises`], [`下跌`, `Falls`], [`行使價的現值下降：遲付錢對買方有利，遲收錢對賣方不利`, `The PV of the exercise price falls: paying later helps a buyer, receiving later hurts a seller`]],
            [[`波動率`, `Volatility`], [`上升`, `Rises`], [`上升`, `Rises`], [`收益不對稱：上行更大，下行損失仍以期權金為限`, `Asymmetric payoff: more upside while the downside is still capped`]],
            [[`標的的收入（例如股息）`, `Income on the underlying (e.g. dividends)`], [`下跌`, `Falls`], [`上升`, `Rises`], [`派息後標的價格下跌`, `The price drops when income is paid out`]],
            [[`標的的持有成本`, `Carrying costs of the underlying`], [`上升`, `Rises`], [`下跌`, `Falls`], [`持有標的的成本較高，以期權代替較划算`, `Holding the underlying costs more, making the option relatively more attractive`]]
          ]
        }],
        ['p', `波動率的影響最值得留意。對股票持有人來說，波動率上升同時增加上升和下跌的機會；但期權持有人的損失以期權金為限，價格大幅不利變動時，期權只是不行使，大幅有利變動時則收益很大。因此波動率越高，認購和認沽期權的價值都越高，這亦是期權價格可以反推隱含波動率的原因。`,
              `Volatility's effect deserves the most attention. For a shareholder, higher volatility raises the chance of both gains and losses; but an option holder's loss is capped at the premium: a big adverse move just means the option is not exercised, while a big favourable move pays a lot. So higher volatility raises the value of both calls and puts, which is also why option prices can be used to back out implied volatility.`],
        ['w', 'optval', { s: 100, k: 105, t: 0.5, r: 4, vol: 30, q: 2 }],
        ['key', `標的價格上升、行使價下降、利率上升和持有成本上升，令認購期權升值、認沽期權貶值；標的的收入則相反。到期時間增加通常令兩者升值，波動率上升一定令兩者升值，因為期權收益不對稱。`,
                `A higher underlying price, lower exercise price, higher rates and higher carrying costs raise call values and lower put values; income on the underlying does the reverse. More time usually raises both, and higher volatility always raises both, because option payoffs are asymmetric.`]
      ]
    },
    {
      id: 'l3',
      title: [`期權定價中的套利和複製`, `Arbitrage and replication in option pricing`],
      blocks: [
        ['p', `遠期承諾的收益是直線的，所以可以用「買入標的 + 借款」一次過靜態複製，價格與波動率無關。期權的收益是非直線的：標的價格變動時，複製組合需要的標的數量亦要改變，所以要用模型（例如二項模型）並不斷調整組合（動態對沖），期權價值亦因此取決於波動率。即使如此，無套利原則仍然為期權價值設下上下限。`,
              `A forward commitment's payoff is linear, so it can be replicated once and for all by buying the underlying and borrowing, and its price does not depend on volatility. An option's payoff is non-linear: as the underlying moves, the amount of it needed to replicate the option changes, so a model such as the binomial model and continual rebalancing (dynamic hedging) are needed, and the option's value depends on volatility. Even so, no-arbitrage still sets bounds on option values.`],
        ['tbl', {
          head: [[`期權（標的沒有收入）`, `Option (no income on the underlying)`], [`下限`, `Lower bound`], [`上限`, `Upper bound`]],
          rows: [
            [[`歐式認購`, `European call`], 'max[0, S<sub>0</sub> − X ÷ (1 + r)<sup>T</sup>]', 'S<sub>0</sub>'],
            [[`美式認購`, `American call`], 'max[0, S<sub>0</sub> − X ÷ (1 + r)<sup>T</sup>]', 'S<sub>0</sub>'],
            [[`歐式認沽`, `European put`], 'max[0, X ÷ (1 + r)<sup>T</sup> − S<sub>0</sub>]', 'X ÷ (1 + r)<sup>T</sup>'],
            [[`美式認沽`, `American put`], 'max(0, X − S<sub>0</sub>)', 'X']
          ]
        }],
        ['p', `認購期權的價值不會高於股價，因為沒有人會為買股票的權利付出比股票本身更多；認沽期權的價值不會高於行使價（歐式的上限是行使價的現值）。下限來自套利：例如歐式認購期權的價格如果低於 S<sub>0</sub> − PV(X)，買入認購、沽空股票並借出 PV(X) 就可以鎖定利潤。`,
              `A call can never be worth more than the share, since no one pays more for the right to buy a share than for the share itself; a put can never be worth more than the exercise price, or its present value for a European put. The lower bounds come from arbitrage: if a European call traded below S<sub>0</sub> − PV(X), buying the call, shorting the share and lending PV(X) would lock in a profit.`],
        ['ex', `例子：期權價值的上下限`, `Example: bounds on option values`,
              `股價 52，行使價 50，無風險利率 5%，半年到期。PV(X) = 50 ÷ 1.05<sup>0.5</sup> = 48.80。歐式認購期權的價值在 52 − 48.80 = 3.20 至 52 之間；歐式認沽期權在 max(0, 48.80 − 52) = 0 至 48.80 之間。如果認購期權報價 3.00，低於下限：買入認購、沽空股票得 52、借出 48.80，今天先賺 0.20；到期時無論股價如何，收回 50 都足以在需要時以行使價買回股票。`,
              `The share is at 52, the exercise price 50, the risk-free rate 5% and six months remain. PV(X) = 50 ÷ 1.05<sup>0.5</sup> = 48.80. A European call must be worth between 52 − 48.80 = 3.20 and 52; a European put between max(0, 48.80 − 52) = 0 and 48.80. If the call is quoted at 3.00, below its lower bound: buy the call, short the share for 52 and lend 48.80, pocketing 0.20 today; at expiry the 50 collected always covers buying the share back at the exercise price if needed.`],
        ['p', `由此亦可以看到，不派息股票的美式認購期權不應提早行使：提早行使只得到 S − X，低於繼續持有的最低價值 S − PV(X)。所以這種美式認購期權與歐式認購期權的價值相同。美式認沽期權則可能值得提早行使，以便早點收取行使價賺取利息。`,
              `It also follows that an American call on a non-dividend share should never be exercised early: exercising yields only S − X, less than the S − PV(X) it is worth at minimum alive. Such an American call is therefore worth the same as a European one. An American put, by contrast, may be worth exercising early to collect the exercise price sooner and earn interest on it.`],
        ['key', `遠期承諾可以靜態複製，價格與波動率無關；期權收益非直線，需要模型和動態對沖，價值取決於波動率。無套利原則給出期權價值的上下限，例如歐式認購介乎 max[0, S<sub>0</sub> − PV(X)] 與 S<sub>0</sub> 之間。不派息股票的美式認購不應提早行使。`,
                `Forward commitments can be replicated statically and their prices do not depend on volatility; options have non-linear payoffs that need a model and dynamic hedging, so their values depend on volatility. No-arbitrage bounds option values, for example a European call lies between max[0, S<sub>0</sub> − PV(X)] and S<sub>0</sub>. An American call on a non-dividend share should not be exercised early.`]
      ]
    }
  ],
  quiz: [
    [`股價 47，行使價 50 的認沽期權，行使價值是多少？`, `With the share at 47, what is the exercise value of a put with an exercise price of 50?`,
      [[`0`, `0`], [`3`, `3`], [`47`, `47`]], 1,
      `max(0, 50 − 47) = 3。`, `max(0, 50 − 47) = 3.`],
    [`股價 104，行使價 100 的認購期權價值 6.5。時間價值是多少？`, `The share is at 104 and a call with an exercise price of 100 is worth 6.5. What is its time value?`,
      [[`2.5`, `2.5`], [`4.0`, `4.0`], [`6.5`, `6.5`]], 0,
      `行使價值 4，時間價值 6.5 − 4 = 2.5。`, `Exercise value is 4, so time value is 6.5 − 4 = 2.5.`],
    [`股價低於行使價的認購期權是怎樣的期權？`, `A call whose exercise price is above the share price is…`,
      [[`價內期權`, `in the money`], [`價外期權`, `out of the money`], [`平價期權`, `at the money`]], 1,
      `行使價值是零。`, `Its exercise value is zero.`],
    [`波動率上升，認購和認沽期權的價值會怎樣？`, `What happens to call and put values when volatility rises?`,
      [[`認購上升、認沽下跌`, `Calls rise, puts fall`], [`兩者都下跌`, `Both fall`], [`兩者都上升`, `Both rise`]], 2,
      `期權收益不對稱，波動越大越有利。`, `Option payoffs are asymmetric, so more volatility helps.`],
    [`無風險利率上升，對認購和認沽期權的價值有甚麼影響？`, `How does a higher risk-free rate affect call and put values?`,
      [[`認購上升、認沽下跌`, `Calls rise, puts fall`], [`認購下跌、認沽上升`, `Calls fall, puts rise`], [`兩者都沒有影響`, `Neither is affected`]], 0,
      `行使價的現值下降。`, `The present value of the exercise price falls.`],
    [`標的股票派發較多股息，對認購期權價值有甚麼影響？`, `How do larger dividends on the underlying share affect a call's value?`,
      [[`上升`, `It rises`], [`下跌`, `It falls`], [`沒有影響`, `No effect`]], 1,
      `派息後股價下跌，對認購不利。`, `The share price drops on payout, which hurts calls.`],
    [`股價 60，行使價 55，無風險利率 4%，一年到期，不派息。歐式認購期權的下限約是多少？`, `The share is at 60, the exercise price 55, the risk-free rate 4% and one year remains, with no dividends. What is a European call's lower bound, approximately?`,
      [[`5.00`, `5.00`], [`0.00`, `0.00`], [`7.12`, `7.12`]], 2,
      `60 − 55 ÷ 1.04 = 7.12。`, `60 − 55 ÷ 1.04 = 7.12.`],
    [`為甚麼期權不能像遠期一樣，只靠買入標的和借款作靜態複製？`, `Why can't an option be replicated statically with just the underlying and borrowing, as a forward can?`,
      [[`期權收益非直線，要動態調整`, `Its payoff is non-linear, so hedges must adjust`], [`期權沒有標的資產`, `Options have no underlying asset at all`], [`期權不能在市場上買賣`, `Options cannot be traded in markets`]], 0,
      `複製所需的標的數量隨價格改變。`, `The amount of underlying needed changes as the price moves.`]
  ],
  terms: [
    [`行使價值`, `Exercise value`, `立即行使期權可得的金額，又稱內在價值。`, `What an option pays if exercised now; also intrinsic value.`],
    [`價內`, `In the money`, `行使價值大於零的期權。`, `An option with positive exercise value.`],
    [`平價`, `At the money`, `標的價格等於行使價的期權。`, `An option whose underlying price equals the exercise price.`],
    [`價外`, `Out of the money`, `行使價值為零的期權。`, `An option with zero exercise value.`],
    [`時間價值`, `Time value`, `期權價值減行使價值，反映到期前有利變動的機會。`, `Option value less exercise value: the chance of a favourable move before expiry.`],
    [`波動率`, `Volatility`, `標的價格變動的幅度，量度不確定性。`, `How much the underlying's price moves; a measure of uncertainty.`],
    [`動態對沖`, `Dynamic hedging`, `隨標的價格變動不斷調整對沖組合。`, `Continually rebalancing a hedge as the underlying moves.`],
    [`期權價值下限`, `Lower bound`, `由無套利原則得出的期權最低價值。`, `The minimum option value implied by no-arbitrage.`],
    [`提早行使`, `Early exercise`, `在到期前行使美式期權。`, `Exercising an American option before expiry.`]
  ]
});
