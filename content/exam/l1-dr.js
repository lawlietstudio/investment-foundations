/* Mock exam bank — CFA Level I · Derivatives. Original questions written for this site; not CFA Institute material.
   Format, as in module quizzes: [question zh, question en, [[option zh, option en] × 3], answer index, explanation zh, explanation en] */
IF.addExam('dr1', [
  [`以下哪一項是交易所買賣衍生工具的典型特點？`, `Which feature is typical of exchange-traded derivatives?`,
    [[`合約標準化，並經中央結算`, `Standardised contracts with central clearing`], [`條款按每位客戶的需要度身訂造`, `Terms fully tailored to each client's needs`], [`不需要繳付任何保證金`, `No margin is ever required`]], 0,
    `交易所合約標準化、透明度高，由結算所擔保並要求保證金；度身訂造是場外合約的特點。`, `Exchange contracts are standardised and transparent, guaranteed by a clearinghouse with margin required; tailoring is an OTC feature.`],
  [`以下哪項最能描述衍生工具？`, `Which best describes a derivative?`,
    [[`價值取決於某項標的資產、利率或指數`, `Its value depends on an underlying asset, rate or index`], [`一定在交易所買賣`, `It always trades on an exchange`], [`買方必須在開始時付清標的資產的全部價值`, `The buyer must pay the underlying's full value upfront`]], 0,
    `衍生工具的價值源自標的；很多衍生工具在場外買賣，而且通常只需支付少量資金，具有槓桿。`, `A derivative's value comes from its underlying; many trade OTC, and they usually need little money upfront, giving leverage.`],
  [`中央交易對手（結算所）怎樣降低交易對手風險？`, `How does a central counterparty (clearinghouse) reduce counterparty risk?`,
    [[`成為每宗交易雙方的對手`, `It becomes the counterparty to both sides of every trade`], [`保證所有交易者最終都會賺錢`, `It guarantees that every trader ends up with a profit`], [`禁止交易者在交易中使用槓桿`, `It bars traders from using any leverage in their trades`]], 0,
    `中央交易對手介入每宗交易，並以保證金和違約基金管理風險。`, `The CCP stands between both sides of every trade and manages the risk with margin and default funds.`]
]);
IF.addExam('dr2', [
  [`哪一種工具給予買方權利，但沒有義務？`, `Which instrument gives its buyer a right but not an obligation?`,
    [[`期權`, `An option`], [`遠期合約`, `A forward contract`], [`利率掉期`, `An interest rate swap`]], 0,
    `期權是或有索償，買方支付期權金換取權利；遠期、期貨和掉期是雙方都有義務的遠期承諾。`, `An option is a contingent claim: the buyer pays a premium for a right; forwards, futures and swaps are firm commitments for both sides.`],
  [`期貨帳戶的初始保證金是 8,000 元，維持保證金是 6,000 元。虧損後帳戶結餘降至 5,500 元。交易者要存入多少？`, `A futures account has initial margin of $8,000 and maintenance margin of $6,000. After losses the balance is $5,500. How much must the trader deposit?`,
    [[`2,500 元`, `$2,500`], [`500 元`, `$500`], [`0 元`, `$0`]], 0,
    `結餘低於維持保證金時，要補回至初始保證金：8,000 − 5,500 = 2,500 元。500 元只補回至維持保證金。`, `Below maintenance margin, the account must be restored to the initial margin: 8,000 − 5,500 = $2,500. $500 restores only the maintenance level.`],
  [`在信用違約掉期中，保障買方會怎樣？`, `In a credit default swap, what does the protection buyer do?`,
    [[`定期支付保費，在發生信用事件時獲得賠償`, `Pays a periodic premium and is compensated after a credit event`], [`收取定期保費，在發生信用事件時作出賠償`, `Receives a periodic premium and pays out after a credit event`], [`買入參考債券並收取票息`, `Buys the reference bond and collects its coupons`]], 0,
    `信用違約掉期像保險：保障買方付費，參考實體違約時由保障賣方賠償損失。`, `A CDS works like insurance: the protection buyer pays, and the seller covers the loss if the reference entity defaults.`]
]);
IF.addExam('dr3', [
  [`以下哪一項是衍生工具的好處？`, `Which is a benefit of derivatives?`,
    [[`交易成本較低，較容易轉移風險`, `Lower trading costs and easier risk transfer`], [`完全消除場外市場的交易對手風險`, `No counterparty risk in OTC markets at all`], [`保證對沖者一定可以獲利`, `Guaranteed profits for hedgers`]], 0,
    `衍生工具有助轉移風險、發現價格和降低成本；場外交易仍有交易對手風險，對沖亦不保證獲利。`, `Derivatives help transfer risk, discover prices and cut costs; OTC trades still carry counterparty risk, and hedging guarantees no profit.`],
  [`航空公司以原油期貨對沖航空燃油成本。兩者價格變動不一致帶來的風險稱為甚麼？`, `An airline hedges jet fuel costs with crude oil futures. What is the risk from the two prices not moving together?`,
    [[`基差風險`, `Basis risk`], [`結算風險`, `Settlement risk`], [`模型風險`, `Model risk`]], 0,
    `對沖工具與被對沖項目的價格變動不完全一致，就會產生基差風險。`, `When the hedge and the hedged item do not move in step, basis risk arises.`],
  [`公司有浮息債務，訂立支付固定利率的利率掉期，令利息支出固定。這屬於哪種對沖？`, `A company with floating-rate debt enters a pay-fixed interest rate swap to fix its interest payments. Which kind of hedge is this?`,
    [[`現金流對沖`, `A cash flow hedge`], [`公平值對沖`, `A fair value hedge`], [`淨投資對沖`, `A net investment hedge`]], 0,
    `對沖未來現金流（利息）的變動屬於現金流對沖；對沖固定利率資產或負債的價值變動屬公平值對沖。`, `Hedging the variability of future cash flows (interest) is a cash flow hedge; hedging the value of fixed-rate items is a fair value hedge.`]
]);
IF.addExam('dr4', [
  [`即期價格 100，無風險利率 5%（每年複利），一年期遠期合約；標的資產帶來的收益現值是 2。遠期價格是多少？`, `The spot price is 100, the risk-free rate 5% (annual compounding) and the forward has one year to run; the asset's income has a present value of 2. What is the forward price?`,
    [[`102.90`, `102.90`], [`105.00`, `105.00`], [`103.00`, `103.00`]], 0,
    `F₀ = (100 − 2) × 1.05 = 102.90。105.00 忽略了收益，103.00 錯誤地在複利後才減去收益的現值。`, `F₀ = (100 − 2) × 1.05 = 102.90. 105.00 ignores the income, and 103.00 wrongly subtracts its present value after compounding.`],
  [`遠期價格高於無套利價格時，應怎樣套利？`, `If a forward price is above its no-arbitrage level, how is it arbitraged?`,
    [[`借款買入現貨，同時賣出遠期`, `Borrow, buy the spot and sell the forward`], [`沽空現貨並借出資金，同時買入遠期`, `Short the spot, lend the cash and buy the forward`], [`不用行動，因為套利機會不存在`, `Do nothing, as no arbitrage exists`]], 0,
    `遠期價格偏高時，以持有成本套利：買入現貨、賣出偏高的遠期；遠期偏低時則反向操作。`, `With the forward too high, do cash-and-carry: buy the spot and sell the rich forward; reverse it when the forward is too low.`],
  [`持有標的資產，同時以無套利價格賣出它的遠期合約，等於複製甚麼？`, `Holding an asset while selling a forward on it at the no-arbitrage price replicates what?`,
    [[`賺取無風險利率的無風險投資`, `A risk-free investment earning the risk-free rate`], [`標的資產的槓桿多頭倉位`, `A leveraged long position in the asset`], [`標的資產的認購期權`, `A call option on the asset`]], 0,
    `賣出遠期鎖定了將來的售價，令組合的結果確定，只能賺取無風險利率。`, `Selling the forward locks in the future sale price, making the outcome certain, so it can earn only the risk-free rate.`]
]);
IF.addExam('dr5', [
  [`遠期價格 105，剩餘 6 個月；標的現價 108，無風險利率 5%（每年複利）。遠期合約對多頭的價值約是多少？`, `A forward was struck at 105 with six months left; the underlying is now 108 and the risk-free rate is 5% (annual compounding). What is the forward worth to the long?`,
    [[`5.53`, `5.53`], [`3.00`, `3.00`], [`2.47`, `2.47`]], 0,
    `Vₜ = Sₜ − F₀ ÷ 1.05^0.5 = 108 − 102.47 = 5.53。3.00 沒有把遠期價格貼現。`, `Vₜ = Sₜ − F₀ ÷ 1.05^0.5 = 108 − 102.47 = 5.53. 3.00 does not discount the forward price.`],
  [`3×9 遠期利率協議涉及哪一個利率？`, `Which rate does a 3×9 forward rate agreement cover?`,
    [[`3 個月後開始的 6 個月利率`, `A six-month rate starting in three months`], [`3 個月後開始的 9 個月利率`, `A nine-month rate starting in three months`], [`9 個月後開始的 3 個月利率`, `A three-month rate starting in nine months`]], 0,
    `3×9 指 3 個月後開始、9 個月時結束的利率期間，即 6 個月利率。`, `A 3×9 covers the period from month 3 to month 9: a six-month rate.`],
  [`公司 3 個月後要借款，想鎖定借款利率。應該怎樣使用遠期利率協議？`, `A company will borrow in three months and wants to lock in its rate. How should it use an FRA?`,
    [[`持有長倉，利率上升時獲得補償`, `Go long, receiving compensation if rates rise`], [`持有短倉，利率下降時獲得補償`, `Go short, receiving compensation if rates fall`], [`買入債券，利率上升時獲得補償`, `Buy a bond, receiving compensation if rates rise`]], 0,
    `遠期利率協議長倉（支付固定、收取浮動）在參考利率高於協議利率時獲得付款，抵銷較高的借款成本。`, `A long FRA (pay fixed, receive floating) pays out when the reference rate exceeds the FRA rate, offsetting higher borrowing costs.`]
]);
IF.addExam('dr6', [
  [`如果期貨價格與利率呈正相關，與遠期價格相比，期貨價格傾向怎樣？`, `If futures prices are positively correlated with interest rates, how do futures prices tend to compare with forward prices?`,
    [[`略高`, `Slightly higher`], [`略低`, `Slightly lower`], [`一定完全相同`, `Always exactly equal`]], 0,
    `每日結算令期貨的收益在利率高時再投資、虧損在利率低時融資，長倉因此較有利，價格略高。`, `Daily settlement means gains are reinvested when rates are high and losses financed when rates are low, favouring the long, so the price is slightly higher.`],
  [`期貨合約剛完成每日結算後，它的價值是多少？`, `Immediately after daily settlement, what is a futures contract worth?`,
    [[`零`, `Zero`], [`等於期貨價格`, `Its futures price`], [`等於初始保證金`, `Its initial margin`]], 0,
    `每日結算把累積的盈虧轉入保證金帳戶，合約價值重設為零。`, `Daily settlement moves accumulated gains and losses into the margin account, resetting the contract's value to zero.`],
  [`一份三個月利率期貨以 100 減利率報價，期貨價格是 95.50。隱含的利率是多少？`, `A three-month interest rate future is quoted as 100 minus the rate and trades at 95.50. What rate does it imply?`,
    [[`4.50%`, `4.50%`], [`95.50%`, `95.50%`], [`0.45%`, `0.45%`]], 0,
    `100 − 95.50 = 4.50%；利率上升時期貨價格下跌。`, `100 − 95.50 = 4.50%; the futures price falls when rates rise.`]
]);
IF.addExam('dr7', [
  [`為甚麼利率掉期可以看成一系列遠期合約？`, `Why can an interest rate swap be viewed as a series of forward contracts?`,
    [[`每次交換都像同一固定利率的遠期協議`, `Each exchange is like an FRA at the same fixed rate`], [`掉期只會在到期時交換一次本金`, `A swap exchanges principal once, at maturity`], [`掉期每次的付款都完全由期權決定`, `Each swap payment is set entirely by options`]], 0,
    `每個付款日的淨額交換，相當於一份以掉期利率為固定利率的遠期利率協議。`, `Each payment date's net exchange is like an FRA with the swap rate as its fixed rate.`],
  [`訂立支付固定利率的利率掉期後，市場掉期利率上升。掉期對固定利率支付方的價值會怎樣？`, `After entering a pay-fixed interest rate swap, market swap rates rise. What happens to the swap's value for the fixed-rate payer?`,
    [[`變成正數`, `It becomes positive`], [`變成負數`, `It becomes negative`], [`維持為零`, `It stays at zero`]], 0,
    `掉期開始時價值為零；利率上升後，支付方以較低的舊固定利率換取較高的浮動利率，因而得益。`, `A swap starts at zero value; after rates rise, the payer exchanges a lower old fixed rate for higher floating payments and gains.`],
  [`在股票總回報掉期中，總回報收取方會怎樣？`, `In an equity total return swap, what does the total return receiver do?`,
    [[`收取標的價格變動和股息，支付浮動利率加息差`, `Receives price change plus dividends and pays floating plus a spread`], [`支付標的價格變動和股息，收取固定利率`, `Pays price change plus dividends and receives a fixed rate`], [`買入標的股票，並把股票交給支付方保管`, `Buys the shares and hands them to the payer`]], 0,
    `收取方無需持有股票就獲得總回報的經濟權益，並以浮動利率加息差作為融資成本；價格下跌時收取方要向支付方付款。`, `The receiver gets the economic exposure without owning the shares, paying floating plus a spread as financing; if the price falls, the receiver pays the payer.`]
]);
IF.addExam('dr8', [
  [`認購期權的行使價是 50 元，股價 56 元，期權金 7.50 元。行使價值和時間價值分別是多少？`, `A call has a strike of $50, the stock is at $56 and the premium is $7.50. What are its exercise value and time value?`,
    [[`行使價值 6.00 元，時間價值 1.50 元`, `Exercise value $6.00, time value $1.50`], [`行使價值 7.50 元，時間價值 0 元`, `Exercise value $7.50, time value $0`], [`行使價值 1.50 元，時間價值 6.00 元`, `Exercise value $1.50, time value $6.00`]], 0,
    `行使價值 = 56 − 50 = 6.00 元；時間價值 = 期權金 − 行使價值 = 1.50 元。`, `Exercise value = 56 − 50 = $6.00; time value = premium − exercise value = $1.50.`],
  [`標的資產的波動率上升，對認購期權和認沽期權的價值有甚麼影響？`, `If the underlying's volatility rises, what happens to call and put values?`,
    [[`兩者都上升`, `Both rise`], [`認購上升，認沽下跌`, `The call rises and the put falls`], [`兩者都下跌`, `Both fall`]], 0,
    `波動率越高，期權有利結果的機會越大，而損失以期權金為限，所以兩者價值都上升。`, `Higher volatility raises the chance of favourable outcomes while losses are capped at the premium, so both gain value.`],
  [`無風險利率上升，對認購期權和認沽期權的價值有甚麼影響？`, `If the risk-free rate rises, what happens to call and put values?`,
    [[`認購上升，認沽下跌`, `The call rises and the put falls`], [`兩者都上升`, `Both rise`], [`認購下跌，認沽上升`, `The call falls and the put rises`]], 0,
    `利率上升令行使價的現值下降：對認購有利，對認沽不利。`, `Higher rates lower the present value of the strike, which helps calls and hurts puts.`]
]);
IF.addExam('dr9', [
  [`股價 52 元，行使價 50 元，6 個月到期，無風險利率 5%（每年複利），歐式認購期權價格 6.00 元。按認沽認購平價，歐式認沽期權約值多少？`, `A stock is at $52; European options have a $50 strike and six months to expiry; the risk-free rate is 5% (annual compounding) and the call costs $6.00. Under put–call parity, what is the put worth?`,
    [[`2.80 元`, `$2.80`], [`4.00 元`, `$4.00`], [`8.00 元`, `$8.00`]], 0,
    `P₀ = C₀ + X ÷ 1.05^0.5 − S₀ = 6.00 + 48.80 − 52 = 2.80 元。4.00 元沒有把行使價貼現。`, `P₀ = C₀ + X ÷ 1.05^0.5 − S₀ = 6.00 + 48.80 − 52 = $2.80. $4.00 does not discount the strike.`],
  [`信託認購（認購期權加上到期時支付行使價的無風險債券）與甚麼組合的到期收益相同？`, `A fiduciary call (a call plus a risk-free bond paying the strike at expiry) has the same payoff as what?`,
    [[`保護性認沽：持有股票加認沽期權`, `A protective put: the stock plus a put`], [`持有股票加沽出認購期權`, `The stock plus a written call`], [`沽空股票加認購期權`, `A short stock position plus a call`]], 0,
    `兩者到期時都等於股價與行使價之中的較大者，這就是認沽認購平價的基礎。`, `Both pay the greater of the stock price and the strike at expiry, which is the basis of put–call parity.`],
  [`以期權角度看公司，股東權益相當於甚麼？`, `In the option view of a company, what is equity equivalent to?`,
    [[`以債務面值為行使價、公司資產的認購期權`, `A call on the firm's assets, struck at the debt's face value`], [`沽出以公司資產為標的的認沽期權`, `A written put on the firm's assets, struck at the debt's value`], [`一隻沒有任何期權特性的無風險債券`, `A risk-free bond without any option features at all`]], 0,
    `資產價值高於債務時股東取得剩餘價值，低於債務時股東損失以投資為限，形同認購期權；債權人則相當於無風險債務減去認沽期權。`, `Shareholders keep the excess when assets exceed debt and lose at most their stake otherwise, like a call; creditors hold risk-free debt less a put.`]
]);
IF.addExam('dr10', [
  [`股價 100 元，一期後會升 20% 或跌 10%，該期無風險利率 5%。風險中性的上升機率是多少？`, `A stock at $100 will rise 20% or fall 10% over one period, and the risk-free rate for the period is 5%. What is the risk-neutral probability of an up move?`,
    [[`0.50`, `0.50`], [`0.60`, `0.60`], [`0.33`, `0.33`]], 0,
    `π = (1.05 − 0.90) ÷ (1.20 − 0.90) = 0.15 ÷ 0.30 = 0.50。`, `π = (1.05 − 0.90) ÷ (1.20 − 0.90) = 0.15 ÷ 0.30 = 0.50.`],
  [`沿用上題，行使價 100 元的一期認購期權價值是多少？`, `Using the previous question, what is a one-period call with a $100 strike worth?`,
    [[`9.52 元`, `$9.52`], [`10.00 元`, `$10.00`], [`19.05 元`, `$19.05`]], 0,
    `上升時收益 20 元，下跌時 0 元：c = 0.5 × 20 ÷ 1.05 = 9.52 元。10.00 元沒有貼現，19.05 元沒有乘以機率。`, `The payoff is $20 up and $0 down: c = 0.5 × 20 ÷ 1.05 = $9.52. $10.00 is undiscounted, and $19.05 ignores the probability.`],
  [`沿用上題，每沽出一份認購期權，要持有多少股股票才能建立無風險對沖？`, `Using the previous question, how many shares must be held per call written to form a riskless hedge?`,
    [[`0.667 股`, `0.667 shares`], [`1.500 股`, `1.500 shares`], [`0.200 股`, `0.200 shares`]], 0,
    `對沖比率 = (20 − 0) ÷ (120 − 90) = 0.667。1.500 是倒數。`, `Hedge ratio = (20 − 0) ÷ (120 − 90) = 0.667. 1.500 is the inverse.`]
]);
