/* CFA Level I · Fixed Income · LM6 — Fixed-Income Bond Valuation: Prices and Yields (original content) */
IF.addModule({
  id: 'fi6',
  intro: [
    `債券的價格就是它承諾的現金流按市場折現率計算的現值。本單元先在付息日計算價格，歸納價格與票面利率、年期和孳息率之間的關係，再處理在兩個付息日之間交收時的全價、應計利息和淨價，最後介紹怎樣以矩陣定價估算很少交易的債券的價格。`,
    `A bond's price is the present value of its promised cash flows at the market discount rate. This module first prices bonds on a coupon date and draws out how price relates to coupon, maturity and yield, then handles settlement between coupon dates with full price, accrued interest and flat price, and finally shows how matrix pricing estimates prices for bonds that rarely trade.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`在付息日計算債券價格`, `Pricing a bond on a coupon date`],
      blocks: [
        ['p', `在付息日，債券的價格等於每期票息和到期本金按市場折現率（market discount rate）折現的總和。市場折現率就是投資者要求的回報；當它被用來令現金流的現值等於市價時，就稱為到期孳息率。如果已知價格，可以反過來用財務計算機或試算求出到期孳息率，即現金流的內部回報率。`,
              `On a coupon date, a bond's price is the sum of each coupon and the final principal discounted at the market discount rate. That rate is the return investors require; when it makes the present value of the cash flows equal the price, it is called the yield to maturity. Given a price, the yield to maturity can be solved backwards with a financial calculator or by trial and error: it is the cash flows' internal rate of return.`],
        ['f', `PV = PMT ÷ (1 + r) + PMT ÷ (1 + r)² + … + (PMT + FV) ÷ (1 + r)<sup>N</sup>`, `債券價格：r 是每期的市場折現率，N 是餘下的期數`, `Bond price: r is the market discount rate per period and N the number of periods left`],
        ['ex', `例子：五年期債券`, `Example: a five-year bond`,
              `一隻五年期債券面值 100，票面利率 4%，每年付息。市場折現率 5% 時，價格 = 4 ÷ 1.05 + 4 ÷ 1.05² + 4 ÷ 1.05³ + 4 ÷ 1.05⁴ + 104 ÷ 1.05⁵ = 95.67。如果改為每半年付息，每期票息 2，每期折現率 2.5%，共十期，價格是 95.62。票面利率低於市場折現率，所以兩者都以折讓交易。`,
              `A five-year bond has par of 100 and a 4% annual coupon. At a 5% market discount rate, price = 4 ÷ 1.05 + 4 ÷ 1.05² + 4 ÷ 1.05³ + 4 ÷ 1.05⁴ + 104 ÷ 1.05⁵ = 95.67. With semi-annual payments instead, each coupon is 2 and the rate per period 2.5% over ten periods, giving 95.62. The coupon is below the market discount rate, so both trade at a discount.`],
        ['w', 'bond', { face: 100, coupon: 4, years: 5, ytm: 5, freq: 1 }],
        ['h3', `價格與孳息率的五個關係`, `Five relationships between price and yield`],
        ['ol', [`<b>反向關係</b>：孳息率上升，價格下跌；孳息率下跌，價格上升。`,
                `<b>溢價、折讓和平價</b>：票面利率高於孳息率，以溢價交易；低於孳息率，以折讓交易；相等時以面值交易。`,
                `<b>凸性效應</b>：孳息率變動相同幅度時，孳息率下跌帶來的價格升幅，大於孳息率上升帶來的價格跌幅。`,
                `<b>票息效應</b>：其他條件相同，票面利率越低，價格對孳息率變動的百分比反應越大。`,
                `<b>年期效應</b>：其他條件相同，年期越長，價格對孳息率變動的百分比反應通常越大。`],
               [`<b>Inverse relationship</b>: when the yield rises the price falls, and vice versa.`,
                `<b>Premium, discount and par</b>: a coupon above the yield means a premium, below it a discount, equal means par.`,
                `<b>Convexity effect</b>: for the same size of yield change, the price gain from a fall in yield is larger than the price loss from a rise.`,
                `<b>Coupon effect</b>: other things equal, the lower the coupon, the larger the percentage price response to a yield change.`,
                `<b>Maturity effect</b>: other things equal, the longer the maturity, the larger the percentage price response, as a rule.`]],
        ['tbl', {
          head: [[`債券（面值 100，每年付息）`, `Bond (par 100, annual coupons)`], [`孳息率 4%`, `Yield 4%`], [`孳息率 5%`, `Yield 5%`], [`孳息率 6%`, `Yield 6%`], [`5% → 4%`, `5% → 4%`], [`5% → 6%`, `5% → 6%`]],
          rows: [
            [[`五年期，票面利率 4%`, `5-year, 4% coupon`], '100.00', '95.67', '91.58', '+4.53%', '−4.28%'],
            [[`二十年期，票面利率 4%`, `20-year, 4% coupon`], '100.00', '87.54', '77.06', '+14.24%', '−11.97%'],
            [[`二十年期，票面利率 8%`, `20-year, 8% coupon`], '154.36', '137.39', '122.94', '+12.36%', '−10.52%'],
            [[`二十年期，零息`, `20-year, zero coupon`], '45.64', '37.69', '31.18', '+21.09%', '−17.27%']
          ]
        }],
        ['p', `表中每隻債券的升幅都大於跌幅（凸性效應）。同樣是二十年期，票面利率 8% 的債券反應最小，零息債券反應最大（票息效應）；同樣是 4% 票面利率，二十年期的反應遠大於五年期（年期效應）。`,
              `In the table every bond gains more than it loses (the convexity effect). Among the twenty-year bonds, the 8% coupon reacts least and the zero most (the coupon effect); with the same 4% coupon, the twenty-year bond reacts far more than the five-year (the maturity effect).`],
        ['p', `如果孳息率維持不變，溢價和折讓債券的價格會隨時間逐步移向面值，這條路徑稱為恆定孳息價格軌跡（constant-yield price trajectory）。上面的五年期 4% 債券在孳息率維持 5% 時，價格每年由 95.67 升至 96.45、97.28、98.14、99.05，到期時等於 100。`,
              `If the yield stays the same, premium and discount bonds move steadily toward par over time along the constant-yield price trajectory. The five-year 4% bond above, with its yield held at 5%, rises each year from 95.67 to 96.45, 97.28, 98.14 and 99.05, reaching 100 at maturity.`],
        ['key', `債券價格是現金流按市場折現率計算的現值。價格與孳息率反向變動；孳息率下跌的升幅大於上升的跌幅；票面利率越低、年期越長，價格對孳息率越敏感。孳息率不變時，價格沿恆定孳息軌跡移向面值。`,
                `A bond's price is the present value of its cash flows at the market discount rate. Price and yield move inversely; gains from falling yields exceed losses from rising ones; lower coupons and longer maturities mean more sensitivity. With an unchanged yield, the price moves to par along the constant-yield trajectory.`]
      ]
    },
    {
      id: 'l2',
      title: [`付息日之間：全價、應計利息和淨價`, `Between coupon dates: full price, accrued interest and flat price`],
      blocks: [
        ['p', `大部分債券交易都在兩個付息日之間交收。下一次票息會全數付給交收日的持有人，所以買方要向賣方補回上次付息日至交收日之間賣方應得的利息，即應計利息（accrued interest）。買方實際支付的是全價（full price，又稱 dirty price 或 invoice price）；市場報價則用扣除應計利息的淨價（flat price，又稱 clean price），因為全價每到付息日就會突然下跌，不方便比較。`,
              `Most bond trades settle between coupon dates. The next coupon goes in full to whoever holds the bond on the payment date, so the buyer must pay the seller the interest earned from the last coupon date to settlement: the accrued interest. The buyer actually pays the full price (also called dirty or invoice price); the market quotes the flat price (clean price), which excludes accrued interest, because the full price drops suddenly on every coupon date and is awkward to compare.`],
        ['f', [`全價 = PV × (1 + r)<sup>t/T</sup>；應計利息 = t/T × PMT；淨價 = 全價 − 應計利息`, `Full price = PV × (1 + r)<sup>t/T</sup>; accrued interest = t/T × PMT; flat price = full price − accrued interest`], `t 是上次付息日至交收日的日數，T 是該付息期的日數，PV 是上次付息日的價格`, `t is the days from the last coupon to settlement, T the days in the period, and PV the price on the last coupon date`],
        ['p', `計算 t 和 T 的方法稱為計日慣例（day-count convention）。政府債券多數用「實際／實際」（actual/actual），按日曆上的實際日數計算；美國等市場的企業債券常用「30/360」，假設每月 30 日、每年 360 日。例如由 2 月 15 日至 5 月 3 日，實際日數是 77 日（非閏年），按 30/360 則是 78 日。`,
              `The method for counting t and T is the day-count convention. Government bonds mostly use actual/actual, counting real calendar days; corporate bonds in the US and some other markets often use 30/360, which assumes 30-day months and a 360-day year. From 15 February to 3 May, for example, there are 77 actual days in a non-leap year but 78 days on 30/360.`],
        ['ex', `例子：在付息日之間交收`, `Example: settling between coupon dates`,
              `一隻債券面值 100，票面利率 5%，每半年付息 2.5，到期孳息率 6%（每期 3%）。交收日距離上次付息 60 日，該付息期共 182 日，連下一次在內還有 8 次付息。第一步，計算上次付息日的價格：PV = 8 期年金加本金的現值 = 96.4902。第二步，把它推前 60 日：全價 = 96.4902 × 1.03<sup>60/182</sup> = 97.4350。第三步，應計利息 = 2.5 × 60 ÷ 182 = 0.8242，淨價 = 97.4350 − 0.8242 = 96.6108。`,
              `A bond has par of 100 and a 5% coupon paid as 2.5 every six months, with a 6% yield to maturity (3% per period). Settlement is 60 days after the last coupon in a 182-day period, with 8 coupons left including the next one. Step one, price on the last coupon date: PV = present value of the 8-period annuity plus principal = 96.4902. Step two, move it forward 60 days: full price = 96.4902 × 1.03<sup>60/182</sup> = 97.4350. Step three, accrued interest = 2.5 × 60 ÷ 182 = 0.8242, so flat price = 97.4350 − 0.8242 = 96.6108.`],
        ['w', 'accrued', {}],
        ['ca', `加拿大政府債券和大部分加元債券計算應計利息時，按上次付息日起的實際日數除以 365 計算，與教科書常用的「實際／實際」略有不同；每次票息則固定為年票息的一半。`,
               `For Government of Canada bonds and most Canadian-dollar bonds, accrued interest uses the actual days since the last coupon divided by 365, slightly different from the textbook actual/actual, while each coupon is fixed at half the annual coupon.`],
        ['dev', `計日慣例是簿記系統最常見的錯誤來源之一：30/360 遇到 31 日要怎樣處理、實際／實際遇到閏年要怎樣處理，每隻債券都要按其條款設定。差一日看似很小，但一個面值 1 億元、票面利率 5% 的持倉，一日的應計利息就是 1 億 × 5% ÷ 365 ≈ 13,699 元。`,
                `Day-count conventions are among the most common sources of booking-system errors: how 30/360 treats the 31st and how actual/actual handles leap years must be set per bond from its terms. One day sounds trivial, but on a $100 million position with a 5% coupon, one day of accrued interest is $100 million × 5% ÷ 365 ≈ $13,699.`],
        ['key', `在付息日之間交收時，全價 = 上次付息日的價格 × (1 + r)<sup>t/T</sup>，應計利息 = t/T × 票息，淨價 = 全價 − 應計利息。市場報淨價，買方付全價。計日慣例決定 t 和 T 的計法，常見的有實際／實際和 30/360。`,
                `When settling between coupon dates, full price = price on the last coupon date × (1 + r)<sup>t/T</sup>, accrued interest = t/T × coupon and flat price = full price − accrued interest. The market quotes flat; the buyer pays full. The day-count convention, such as actual/actual or 30/360, sets how t and T are counted.`]
      ]
    },
    {
      id: 'l3',
      title: [`矩陣定價`, `Matrix pricing`],
      blocks: [
        ['p', `很多債券很少交易，例如小型企業債券和私人配售債券，基金計算資產淨值或銀行計算風險時卻需要一個合理的價格。矩陣定價（matrix pricing）以信用質素、票面利率和年期相近、交易較活躍的可比較債券的孳息率，按年期以直線插值估算目標債券的孳息率，再用這個孳息率計算價格。`,
              `Many bonds rarely trade, such as small corporate issues and private placements, yet funds need a sensible price for their net asset value and banks for their risk numbers. Matrix pricing takes the yields of comparable, more actively traded bonds with similar credit quality, coupon and maturity, interpolates linearly by maturity to estimate the target bond's yield, then prices the bond at that yield.`],
        ['ex', `例子：估算一隻三年期債券的價格`, `Example: estimating a three-year bond's price`,
              `目標債券年期三年，票面利率 3.5%，每年付息，近期沒有交易。兩隻同一評級的可比較債券：兩年期孳息率 3.0%，五年期 4.2%。估算孳息率 = 3.0% + (3 − 2) ÷ (5 − 2) × (4.2% − 3.0%) = 3.4%。以 3.4% 折現，價格 = 3.5 ÷ 1.034 + 3.5 ÷ 1.034² + 103.5 ÷ 1.034³ = 100.281。`,
              `The target bond has three years left, a 3.5% annual coupon and no recent trades. Two comparable bonds with the same rating yield 3.0% at two years and 4.2% at five. Estimated yield = 3.0% + (3 − 2) ÷ (5 − 2) × (4.2% − 3.0%) = 3.4%. Discounting at 3.4%, price = 3.5 ÷ 1.034 + 3.5 ÷ 1.034² + 103.5 ÷ 1.034³ = 100.281.`],
        ['w', 'matrix', {}],
        ['h3', `為新發行債券定價`, `Pricing a new issue`],
        ['p', `承銷商亦用同樣的方法為新債券訂定票面利率：先由可比較債券估算新債券在政府基準孳息率以上應有的息差，再加上相同年期的政府債券孳息率。例如可比較債券的息差是四年期 95 個基點、六年期 125 個基點，五年期新債券的估算息差就是 110 個基點；五年期政府債券孳息率 3.05% 時，新債券的孳息率約 4.15%，票面利率會定在這個水平附近，令債券以接近面值發行。`,
              `Underwriters use the same idea to set a new bond's coupon: estimate from comparables the spread the new bond should pay over the government benchmark, then add the government yield of the same maturity. If comparables trade at spreads of 95 bp at four years and 125 bp at six, the estimated spread for a new five-year bond is 110 bp; with the five-year government yield at 3.05%, the new bond should yield about 4.15%, and the coupon is set near that level so it is issued close to par.`],
        ['warn', `矩陣定價只是估算。可比較債券在流動性、條款和內含期權上可能與目標債券不同；直線插值亦只是近似。市場受壓時，可比較債券本身亦可能很少交易，估算的價格可能與實際成交價相差甚遠。`,
                 `Matrix pricing is only an estimate. Comparables may differ from the target in liquidity, covenants and embedded options, and linear interpolation is only an approximation. In stressed markets the comparables themselves may rarely trade, so estimated prices can be far from where trades actually happen.`],
        ['key', `矩陣定價以信用、票息和年期相近的可比較債券的孳息率，按年期直線插值，估算很少交易的債券的孳息率和價格。承銷商亦以可比較債券的息差加政府基準孳息率，為新發行債券訂定票面利率。`,
                `Matrix pricing interpolates by maturity between the yields of comparable bonds with similar credit, coupon and maturity to estimate the yield and price of a rarely traded bond. Underwriters also add a spread estimated from comparables to the government benchmark yield to set a new issue's coupon.`]
      ]
    }
  ],
  quiz: [
    [`一隻三年期債券面值 100，票面利率 5%，每年付息，市場折現率 4%。價格是多少？`, `A three-year bond has par of 100 and a 5% annual coupon. At a 4% market discount rate, what is its price?`,
      [[`97.28`, `97.28`], [`100.00`, `100.00`], [`102.78`, `102.78`]], 2,
      `5 ÷ 1.04 + 5 ÷ 1.04² + 105 ÷ 1.04³ = 102.78；票面利率高於折現率，所以有溢價。`, `5 ÷ 1.04 + 5 ÷ 1.04² + 105 ÷ 1.04³ = 102.78; the coupon is above the rate, so it trades at a premium.`],
    [`孳息率變動相同幅度，以下哪隻債券的價格百分比變動最大？`, `For the same yield change, which bond's price changes most in percentage terms?`,
      [[`五年期、票面利率 4%`, `5-year, 4% coupon`], [`二十年期、票面利率 8%`, `20-year, 8% coupon`], [`二十年期零息債券`, `20-year zero-coupon`]], 2,
      `年期最長、票面利率最低的債券最敏感。`, `The longest maturity and lowest coupon are most sensitive.`],
    [`孳息率下跌 1% 和上升 1%，債券價格變動的幅度怎樣比較？`, `How do price moves compare for a 1% fall versus a 1% rise in yield?`,
      [[`下跌時的價格升幅較大`, `The gain on the fall is larger`], [`上升時的價格跌幅較大`, `The loss on the rise is larger`], [`兩者完全相同`, `They are exactly the same`]], 0,
      `這是凸性效應。`, `This is the convexity effect.`],
    [`一隻以折讓交易的債券，如果孳息率維持不變，價格隨時間會怎樣？`, `If a discount bond's yield stays the same, what happens to its price over time?`,
      [[`逐步下跌`, `It falls gradually`], [`逐步上升至面值`, `It rises gradually to par`], [`保持不變`, `It stays the same`]], 1,
      `價格沿恆定孳息軌跡移向面值。`, `It follows the constant-yield trajectory to par.`],
    [`一隻債券面值 100，票面利率 6%，每半年付息。上次付息後已過 45 日，該付息期共 180 日。應計利息是多少？`, `A bond has par of 100 and a 6% coupon paid semi-annually. It is 45 days since the last coupon in a 180-day period. What is the accrued interest?`,
      [[`0.75`, `0.75`], [`1.50`, `1.50`], [`3.00`, `3.00`]], 0,
      `半年票息 3 × 45 ÷ 180 = 0.75。`, `The half-year coupon of 3 × 45 ÷ 180 = 0.75.`],
    [`債券的報價淨價與實際交收的全價有甚麼關係？`, `How does a bond's quoted flat price relate to the full price paid?`,
      [[`全價 = 淨價 + 應計利息`, `Full = flat + accrued interest`], [`全價 = 淨價 − 應計利息`, `Full = flat − accrued interest`], [`兩者永遠相同`, `They are always the same`]], 0,
      `買方要補回賣方應得的利息。`, `The buyer pays the seller the interest it has earned.`],
    [`可比較債券：兩年期孳息率 3.2%，六年期 4.0%。按直線插值，四年期債券的估算孳息率是多少？`, `Comparables yield 3.2% at two years and 4.0% at six. By linear interpolation, what is the estimated yield for a four-year bond?`,
      [[`3.4%`, `3.4%`], [`3.6%`, `3.6%`], [`3.8%`, `3.8%`]], 1,
      `3.2% + (4 − 2) ÷ (6 − 2) × 0.8% = 3.6%。`, `3.2% + (4 − 2) ÷ (6 − 2) × 0.8% = 3.6%.`],
    [`矩陣定價主要用於甚麼情況？`, `When is matrix pricing mainly used?`,
      [[`債券每天大量交易`, `The bond trades heavily every day`], [`債券很少交易`, `The bond rarely trades`], [`債券已經違約`, `The bond has already defaulted`]], 1,
      `沒有可靠成交價時，以可比較債券估算。`, `With no reliable trade price, comparables are used instead.`]
  ],
  terms: [
    [`市場折現率`, `Market discount rate`, `投資者對債券要求的回報率。`, `The rate of return investors require on a bond.`],
    [`溢價債券`, `Premium bond`, `價格高於面值的債券。`, `A bond priced above par.`],
    [`折讓債券`, `Discount bond`, `價格低於面值的債券。`, `A bond priced below par.`],
    [`恆定孳息價格軌跡`, `Constant-yield price trajectory`, `孳息率不變時，債券價格隨時間移向面值的路徑。`, `The path of a bond's price to par when its yield is unchanged.`],
    [`全價`, `Full price`, `包括應計利息的債券價格，即買方實際支付的金額。`, `The price including accrued interest; what the buyer pays.`],
    [`淨價`, `Flat price`, `扣除應計利息的債券報價。`, `The quoted bond price excluding accrued interest.`],
    [`應計利息`, `Accrued interest`, `上次付息日至交收日賣方應得的利息。`, `Interest earned by the seller since the last coupon date.`],
    [`計日慣例`, `Day-count convention`, `計算應計日數和年度日數的方法。`, `The method for counting days in accrual periods and years.`],
    [`實際／實際`, `Actual/actual`, `按日曆實際日數計算的計日慣例。`, `A day count using actual calendar days.`],
    [`30/360`, `30/360`, `假設每月 30 日、每年 360 日的計日慣例。`, `A day count assuming 30-day months and a 360-day year.`],
    [`矩陣定價`, `Matrix pricing`, `以可比較債券的孳息率插值估算價格的方法。`, `Estimating a price by interpolating comparable bonds' yields.`]
  ]
});
