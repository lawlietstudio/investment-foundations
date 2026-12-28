/* CFA Level II · Derivatives · LM1 — Pricing and Valuation of Forward Commitments (original content) */
IF.addModule({
  id: 'l2dr1',
  intro: [
    `遠期、期貨和掉期都是承諾：今日定價，日後履行。定價用同一個想法——以現貨和借貸複製合約，令套利者無利可圖。本單元把這個想法應用於股票、利率、債券、貨幣和掉期。`,
    `Forwards, futures and swaps are commitments: priced today, honoured later. One idea prices them all: replicate the contract with the spot asset and borrowing so that no arbitrage is left. This module applies it to equities, interest rates, bonds, currencies and swaps.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`持有成本模型：股票遠期`, `The carry model: equity forwards`],
      blocks: [
        ['p', `<b>定價</b>是找出令合約開始時價值為零的遠期價；<b>估值</b>是合約開始後，計算它對其中一方值多少。兩個詞不可混淆。`, `<b>Pricing</b> finds the forward price that makes the contract worth zero at the start; <b>valuation</b> finds what the contract is worth to one side later. Keep the two apart.`],
        ['f', [`F<sub>0</sub> = (S<sub>0</sub> + 持有成本現值 − 收益現值) × (1 + r)<sup>T</sup>`, `F<sub>0</sub> = (S<sub>0</sub> + PV of carry costs − PV of benefits) × (1 + r)<sup>T</sup>`], `股票指數（連續複利）：F<sub>0</sub> = S<sub>0</sub> × e<sup>(r − δ)T</sup>`, `Equity index, continuous compounding: F<sub>0</sub> = S<sub>0</sub> × e<sup>(r − δ)T</sup>`],
        ['ul', [`遠期價過高：<b>正向套利</b>——借錢買現貨，沽出遠期。`, `遠期價過低：<b>反向套利</b>——沽空現貨、存款，買入遠期。`], [`Forward too high: <b>cash-and-carry</b>, borrow, buy spot, sell the forward.`, `Forward too low: <b>reverse cash-and-carry</b>, short spot, lend, buy the forward.`]],
        ['p', `遠期價不是對將來現貨價的預測。兩位投資者對股票看法完全相反，仍會同意同一個遠期價，因為價格由套利決定。`, `The forward price isn't a forecast of the future spot price. Two investors with opposite views still agree on it, because arbitrage sets it.`],
        ['f', [`長倉價值 V<sub>t</sub> = (F<sub>t</sub> − F<sub>0</sub>) ÷ (1 + r)<sup>T−t</sup>`, `Value to the long V<sub>t</sub> = (F<sub>t</sub> − F<sub>0</sub>) ÷ (1 + r)<sup>T−t</sup>`], `F<sub>t</sub> 是同一到期日的新遠期價`, `F<sub>t</sub> is the new forward price for the same expiry`],
        ['ex', `例子：有股息的股票遠期`, `Example: a forward on a dividend-paying share`, `股價 50，三個月後派息 1，利率 4%，六個月期。F<sub>0</sub> = (50 − 1 ÷ 1.04<sup>0.25</sup>) × 1.04<sup>0.5</sup> = 49.98。三個月後剛派息，股價 55：長倉價值 = 55 − 49.98 ÷ 1.04<sup>0.25</sup> = 5.51。`, `The share is at 50, pays 1 in three months, the rate is 4% and the term six months. F<sub>0</sub> = (50 − 1 ÷ 1.04<sup>0.25</sup>) × 1.04<sup>0.5</sup> = 49.98. Three months later, just after the dividend, the share is at 55: the long is worth 55 − 49.98 ÷ 1.04<sup>0.25</sup> = 5.51.`],
        ['p', `<b>期貨</b>每日按市價結算，所以結算後價值回到零；累計損益已進入保證金戶口。遠期則到期才結算，中途價值可以很大，並有對手風險。`, `<b>Futures</b> are marked to market daily, so their value returns to zero after each settlement and gains sit in the margin account. A forward settles at expiry, so its value can grow large, with counterparty risk.`],
        ['key', `遠期價 = 現貨加淨持有成本，複利至到期。收益（股息、票息）降低遠期價，成本提高遠期價。`, `Forward price = spot plus net carry, compounded to expiry. Benefits such as dividends and coupons lower it; costs raise it.`]
      ]
    },
    {
      id: 'l2',
      title: [`利率遠期和債券期貨`, `Interest rate forwards and bond futures`],
      blocks: [
        ['p', `<b>遠期利率協議（FRA）</b>鎖定將來一段時間的利率。3×9 FRA 代表三個月後開始、九個月後結束，即六個月的利率。FRA 在開始日以<b>現值</b>結算（advanced set, advanced settled）。買方（付固定）在利率上升時獲利。`, `A <b>forward rate agreement (FRA)</b> locks in a rate for a future period. A 3×9 FRA starts in three months and ends in nine: a six-month rate. It settles at the start of the period at <b>present value</b> (advanced set, advanced settled). The buyer, who pays fixed, gains when rates rise.`],
        ['f', [`FRA 利率 = [(1 + 長期利率 × 長期日數 ÷ 360) ÷ (1 + 短期利率 × 短期日數 ÷ 360) − 1] × 360 ÷ 期間日數`, `FRA rate = [(1 + long rate × long days ÷ 360) ÷ (1 + short rate × short days ÷ 360) − 1] × 360 ÷ days in the period`], ``, ``],
        ['ex', `例子：3×9 FRA`, `Example: a 3×9 FRA`, `90 日利率 3.0%，270 日 3.5%。FRA 利率 = [(1 + 3.5% × 0.75) ÷ (1 + 3.0% × 0.25) − 1] × 2 = 3.72%。30 日後，60 日利率 3.2%，240 日 3.9%：同期新 FRA 利率 4.11%。本金 1,000 萬，買方價值 = (4.11% − 3.72%) × 0.5 × 1,000 萬 ÷ (1 + 3.9% × 240 ÷ 360) ≈ 19,000 元。`, `The 90-day rate is 3.0% and the 270-day 3.5%. FRA rate = [(1 + 3.5% × 0.75) ÷ (1 + 3.0% × 0.25) − 1] × 2 = 3.72%. After 30 days the 60-day rate is 3.2% and the 240-day 3.9%, so a new FRA for the same period costs 4.11%. On $10 million the buyer's value is (4.11% − 3.72%) × 0.5 × $10 million ÷ (1 + 3.9% × 240 ÷ 360), about $19,000.`],
        ['h3', `債券期貨的三個特點`, `Three quirks of bond futures`],
        ['ul', [`債券以<b>淨價</b>報價，但買方要付應計利息。`, `可以交付多種債券，用<b>轉換因子（CF）</b>調整。`, `沽方會選擇<b>最便宜可交付</b>債券。`], [`Bonds are quoted <b>clean</b>, but the buyer pays accrued interest.`, `Several bonds are deliverable, adjusted by a <b>conversion factor (CF)</b>.`, `The seller chooses the <b>cheapest-to-deliver</b> bond.`]],
        ['f', [`期貨報價 = [(B<sub>0</sub> + AI<sub>0</sub>) × (1 + r)<sup>T</sup> − AI<sub>T</sub> − 票息終值] ÷ CF`, `Quoted futures price = [(B<sub>0</sub> + AI<sub>0</sub>) × (1 + r)<sup>T</sup> − AI<sub>T</sub> − FV of coupons] ÷ CF`], `B<sub>0</sub> 是最便宜可交付債券的淨價`, `B<sub>0</sub> is the clean price of the cheapest-to-deliver bond`],
        ['ex', `例子：債券期貨`, `Example: a bond future`, `淨價 108，應計利息 1.20，三個月期內沒有票息，到期時應計利息 2.20，利率 2%，CF 0.85。報價 = (109.20 × 1.02<sup>0.25</sup> − 2.20) ÷ 0.85 = 126.52。如果市場報價是 128，期貨偏貴：買債券、沽期貨。`, `Clean price 108, accrued interest 1.20, no coupon in the three months, accrued interest at expiry 2.20, rate 2% and CF 0.85. The quote is (109.20 × 1.02<sup>0.25</sup> − 2.20) ÷ 0.85 = 126.52. If the market quotes 128, the future is dear: buy the bond, sell the future.`],
        ['key', `FRA 買方在利率上升時獲利，並以現值結算。債券期貨報價要加減應計利息，再除以轉換因子。`, `The FRA buyer gains as rates rise and settlement is at present value. For bond futures, handle accrued interest, then divide by the conversion factor.`]
      ]
    },
    {
      id: 'l3',
      title: [`利率、貨幣和股票掉期`, `Interest rate, currency and equity swaps`],
      blocks: [
        ['p', `付固定的利率掉期 = 持有浮息債券 + 沽出定息債券。浮息債券在重設日值面值，所以令掉期開始時價值為零的固定利率是：`, `A pay-fixed swap = own a floating-rate bond + short a fixed-rate bond. A floater is worth par on reset dates, so the fixed rate that makes the swap worth zero is:`],
        ['f', [`掉期利率 = (1 − 最後一期折現因子) ÷ 折現因子之和`, `Swap rate = (1 − last discount factor) ÷ sum of discount factors`], `每年付款；如每半年付款，得出的是半年利率`, `For annual payments; with semi-annual payments this gives the semi-annual rate`],
        ['ex', `例子：定價和估值`, `Example: pricing and valuing`, `折現因子 0.9709、0.9334、0.8883，掉期利率 = 0.1117 ÷ 2.7926 = 4.00%。一年後，餘下兩年的即期利率是 4.5% 和 4.7%，因子 0.9569 和 0.9122，新掉期利率 4.70%。付固定一方每 100 元本金的價值 = (4.70 − 4.00) × 1.8692 ≈ 1.30。`, `With discount factors of 0.9709, 0.9334 and 0.8883 the swap rate is 0.1117 ÷ 2.7926 = 4.00%. A year later the spot rates for the two remaining years are 4.5% and 4.7%, the factors 0.9569 and 0.9122, and a new swap costs 4.70%. The fixed payer's value per 100 of notional is (4.70 − 4.00) × 1.8692, about 1.30.`],
        ['w', 'swapval', {}],
        ['h3', `貨幣掉期`, `Currency swaps`],
        ['p', `貨幣掉期通常在開始和結束時交換本金。各貨幣的固定利率，就是該貨幣本身的掉期利率。估值時，把兩邊看成兩隻債券：各自用本國利率折現，再以<b>現時即期匯率</b>換算。`, `A currency swap usually exchanges principal at both start and end. Each currency's fixed rate is simply its own swap rate. To value it, treat the sides as two bonds: discount each at its own currency's rates and convert at <b>today's spot rate</b>.`],
        ['ex', `例子：貨幣掉期估值`, `Example: valuing a currency swap`, `收 4% 美元（本金 1,100 萬美元），付 2.5% 歐元（本金 1,000 萬歐元），餘下兩年。美元因子同上，美元邊 = 1,100 × (4% × 1.8692 + 0.9122) = 1,085.7 萬。歐元利率 3%，歐元邊 = 1,000 × (2.5% × 1.9135 + 0.9426) = 990.4 萬歐元，按 1.08 折合 1,069.7 萬美元。價值 = +16 萬美元。`, `Receive 4% on $11 million, pay 2.5% on €10 million, with two years left. With the dollar factors above, the dollar side is 11 × (4% × 1.8692 + 0.9122) = $10.857 million. Euro rates are 3%, so the euro side is 10 × (2.5% × 1.9135 + 0.9426) = €9.904 million, or $10.697 million at 1.08. The swap is worth about +$0.16 million.`],
        ['h3', `股票掉期`, `Equity swaps`],
        ['p', `收股票回報、付固定利率的掉期，固定利率與利率掉期相同。估值 = 股票邊（上次重設後的指數比率 × 本金）− 定息債券邊。如果指數下跌，收股票的一方要同時付固定利率和補回跌幅。`, `A swap receiving equity returns and paying fixed has the same fixed rate as an interest rate swap. Its value = equity side (index ratio since the last reset × notional) − fixed bond side. If the index falls, the equity receiver pays both the fixed rate and the loss.`],
        ['ex', `例子：股票掉期估值`, `Example: valuing an equity swap`, `本金 1,000 萬，付固定 4%，餘下兩次付款的折現因子是 0.985 和 0.945。重設後指數升 6%。股票邊 1,060 萬；固定邊 = 1,000 × (4% × 1.930 + 0.945) = 1,022.2 萬。價值 = +37.8 萬。`, `Notional is $10 million, fixed 4%, and the factors for the two remaining payments are 0.985 and 0.945. The index is up 6% since reset. The equity side is $10.6 million and the fixed side 10 × (4% × 1.930 + 0.945) = $10.222 million, so the swap is worth +$0.378 million.`],
        ['key', `掉期利率 =（1 − 最後因子）÷ 因子之和。估值就是比較兩邊的現值：新舊利率之差乘以因子之和。`, `Swap rate = (1 − last factor) ÷ sum of factors. Valuation compares the two sides: the rate difference times the sum of factors.`]
      ]
    }
  ],
  quiz: [
    [`股價 80，沒有股息，年利率 5%，一年期遠期價應是？`, `A share at 80 pays no dividend and the annual rate is 5%. The one-year forward price is:`, [[`84.00`, `84.00`], [`76.19`, `76.19`], [`80.00`, `80.00`]], 0, `80 × 1.05 = 84。`, `80 × 1.05 = 84.`],
    [`理論遠期價是 84，市場報 87。怎樣套利？`, `The no-arbitrage forward price is 84 and the market quotes 87. How do you arbitrage?`, [[`沽空股票，買遠期`, `Short the share, buy the forward`], [`借錢買股票，沽遠期`, `Borrow, buy the share, sell the forward`], [`只買入遠期`, `Just buy the forward`]], 1, `正向套利鎖定 3 元。`, `Cash-and-carry locks in 3.`],
    [`遠期買入價 100，一年後到期。現時同到期日的新遠期價是 104，利率 4%。長倉價值約？`, `You are long a forward at 100 expiring in one year. The new forward price is 104 and the rate 4%. The long is worth about:`, [[`4.00`, `4.00`], [`4.16`, `4.16`], [`3.85`, `3.85`]], 2, `4 ÷ 1.04 = 3.85。`, `4 ÷ 1.04 = 3.85.`],
    [`哪項會降低股票遠期價？`, `Which lowers an equity forward price?`, [[`預期股息上升`, `Higher expected dividends`], [`無風險利率上升`, `A higher risk-free rate`], [`現貨價上升`, `A higher spot price`]], 0, `股息是持有現貨的收益。`, `Dividends are a benefit of holding spot.`],
    [`2×5 FRA 是甚麼？`, `What is a 2×5 FRA?`, [[`兩個月後開始的五個月利率`, `A five-month rate starting in two months`], [`兩個月後開始的三個月利率`, `A three-month rate starting in two months`], [`五個月後開始的兩個月利率`, `A two-month rate starting in five months`]], 1, `由第 2 個月至第 5 個月。`, `It runs from month 2 to month 5.`],
    [`折現因子是 0.97、0.94、0.90。三年期掉期利率約？`, `Discount factors are 0.97, 0.94 and 0.90. The three-year swap rate is about:`, [[`3.33%`, `3.33%`], [`10.00%`, `10.00%`], [`3.56%`, `3.56%`]], 2, `0.10 ÷ 2.81 = 3.56%。`, `0.10 ÷ 2.81 = 3.56%.`],
    [`你付固定 3%，現時同年期掉期利率 2.5%，因子之和 2.8，本金 1,000 萬。你的掉期價值約？`, `You pay 3% fixed. Matching swaps now cost 2.5%, the factors sum to 2.8 and notional is $10 million. Your swap is worth about:`, [[`−14 萬`, `−$140,000`], [`+14 萬`, `+$140,000`], [`−5 萬`, `−$50,000`]], 0, `(2.5% − 3%) × 2.8 × 1,000 萬 = −14 萬。`, `(2.5% − 3%) × 2.8 × $10 million = −$140,000.`],
    [`債券期貨的轉換因子有甚麼作用？`, `What does a bond future's conversion factor do?`, [[`計算應計利息`, `It computes the accrued interest`], [`調整不同可交付債券的價格`, `It adjusts for differing deliverables`], [`決定保證金水平`, `It sets the margin level`]], 1, `令各種票息和年期的債券大致可比。`, `It makes bonds of different coupon and maturity roughly comparable.`]
  ],
  terms: [
    [`持有成本套利模型`, `Carry arbitrage model`, `以現貨和融資複製遠期合約的定價方法。`, `Pricing a forward by replicating it with the spot asset and financing.`],
    [`正向套利`, `Cash-and-carry arbitrage`, `買入現貨並沽出定價過高的遠期。`, `Buying spot and selling an overpriced forward.`],
    [`遠期利率協議`, `Forward rate agreement (FRA)`, `鎖定將來一段時間利率的合約。`, `A contract locking in an interest rate for a future period.`],
    [`轉換因子`, `Conversion factor`, `使不同可交付債券大致等值的調整數字。`, `A number that makes different deliverable bonds roughly equivalent.`],
    [`掉期利率`, `Swap rate`, `令掉期開始時價值為零的固定利率。`, `The fixed rate that makes a swap worth zero at the start.`],
    [`股票掉期`, `Equity swap`, `一方支付股票回報，另一方支付利率或其他回報的掉期。`, `A swap of equity returns for an interest rate or another return.`]
  ]
});
