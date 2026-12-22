/* CFA Level I · Fixed Income · LM9 — The Term Structure of Interest Rates: Spot, Par, and Forward Curves (original content) */
IF.addModule({
  id: 'fi9',
  intro: [
    `利率期限結構描述不同年期的利率。同一組市場數據可以用三條曲線表達：即期曲線、平價曲線和遠期曲線。本單元說明每條曲線的意思和計算方法，怎樣用即期利率或遠期利率為債券定價，以及三條曲線之間的關係。`,
    `The term structure of interest rates describes rates across maturities. The same market data can be expressed as three curves: the spot curve, the par curve and the forward curve. This module explains what each curve means and how to calculate it, how to price bonds with spot or forward rates, and how the three curves relate to one another.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`即期利率和即期曲線`, `Spot rates and the spot curve`],
      blocks: [
        ['p', `即期利率（spot rate）是今天投資、在某個年期一次過收回本息的利率，即該年期零息債券的孳息率。把不同年期的即期利率連起來，就是即期曲線（spot curve，又稱零息曲線）。用即期利率為債券定價時，每筆現金流按其付款時間對應的即期利率折現，比用單一到期孳息率折現所有現金流更準確。`,
              `A spot rate is the rate for money invested today and repaid in one sum at a given maturity: the yield on a zero-coupon bond of that maturity. Joining spot rates across maturities gives the spot curve, also called the zero curve. Pricing a bond with spot rates discounts each cash flow at the spot rate for its own payment date, which is more precise than discounting every cash flow at one yield to maturity.`],
        ['f', `PV = PMT ÷ (1 + S<sub>1</sub>) + PMT ÷ (1 + S<sub>2</sub>)² + … + (PMT + FV) ÷ (1 + S<sub>N</sub>)<sup>N</sup>`, `以即期利率為債券定價；S<sub>t</sub> 是第 t 年的即期利率`, `Pricing a bond with spot rates; S<sub>t</sub> is the spot rate for year t`],
        ['ex', `例子：以即期利率定價`, `Example: pricing with spot rates`,
              `一至五年的即期利率分別是 3.0%、3.4%、3.7%、3.9% 和 4.0%。一隻五年期、票面利率 5%、每年付息的債券，價格 = 5 ÷ 1.030 + 5 ÷ 1.034² + 5 ÷ 1.037³ + 5 ÷ 1.039⁴ + 105 ÷ 1.040⁵ = 104.61。令這些現金流現值等於 104.61 的單一折現率，即到期孳息率，是 3.97%：它可以看作各個即期利率的加權平均，因為大部分現金流在第五年收回，所以接近五年期的即期利率。`,
              `Spot rates for one to five years are 3.0%, 3.4%, 3.7%, 3.9% and 4.0%. A five-year bond with a 5% annual coupon is priced at 5 ÷ 1.030 + 5 ÷ 1.034² + 5 ÷ 1.037³ + 5 ÷ 1.039⁴ + 105 ÷ 1.040⁵ = 104.61. The single rate that makes these cash flows worth 104.61, the yield to maturity, is 3.97%: a kind of weighted average of the spot rates, close to the five-year spot rate because most of the cash comes back in year five.`],
        ['p', `孳息曲線的形狀通常分為四種：向上傾斜（長期利率較高，最常見）、平坦、倒掛（長期利率較低，常被視為經濟放緩的先兆）和駝峰形（中期利率最高）。市場上直接交易的多數是附息債券，即期利率通常由附息政府債券的價格逐個年期推算出來，這個方法稱為自助法（bootstrapping）。`,
              `Yield curves usually take one of four shapes: upward-sloping (longer rates higher, the most common), flat, inverted (longer rates lower, often seen as a sign of slowing growth) and humped (intermediate rates highest). Most bonds traded are coupon bonds, so spot rates are usually worked out maturity by maturity from coupon government bond prices, a method called bootstrapping.`],
        ['ca', `加拿大市場有活躍的本金分拆債券（strip bonds）：把政府或省政府債券的每筆票息和本金分開出售，每一筆都是一隻零息債券，其價格直接反映相應年期的即期利率。`,
               `Canada has an active market in strip bonds: each coupon and the principal of a federal or provincial bond are sold separately, so each piece is a zero-coupon bond whose price directly reflects the spot rate for its maturity.`],
        ['key', `即期利率是零息債券的孳息率，即期曲線把不同年期的即期利率連起來。以即期利率定價時，每筆現金流按自己年期的即期利率折現。到期孳息率可以看作即期利率的加權平均。`,
                `A spot rate is a zero-coupon bond's yield, and the spot curve joins spot rates across maturities. Pricing with spot rates discounts each cash flow at the spot rate for its own maturity. The yield to maturity can be seen as a weighted average of spot rates.`]
      ]
    },
    {
      id: 'l2',
      title: [`平價利率和遠期利率`, `Par rates and forward rates`],
      blocks: [
        ['h3', `平價利率`, `Par rates`],
        ['p', `平價利率（par rate）是在既定的即期曲線下，令附息債券剛好以面值定價的票面利率。不同年期的平價利率組成平價曲線（par curve）。設 DF<sub>t</sub> = 1 ÷ (1 + S<sub>t</sub>)<sup>t</sup> 為折現因子，面值 1 的債券以面值定價時：`,
              `A par rate is the coupon rate that makes a coupon bond price exactly at par given the spot curve. Par rates across maturities form the par curve. With discount factors DF<sub>t</sub> = 1 ÷ (1 + S<sub>t</sub>)<sup>t</sup>, a bond with par of 1 priced at par satisfies:`],
        ['f', [`1 = c × (DF<sub>1</sub> + DF<sub>2</sub> + … + DF<sub>N</sub>) + DF<sub>N</sub>，所以 c = (1 − DF<sub>N</sub>) ÷ (DF<sub>1</sub> + … + DF<sub>N</sub>)`, `1 = c × (DF<sub>1</sub> + DF<sub>2</sub> + … + DF<sub>N</sub>) + DF<sub>N</sub>, so c = (1 − DF<sub>N</sub>) ÷ (DF<sub>1</sub> + … + DF<sub>N</sub>)`], `N 年期的平價利率`, `The N-year par rate`],
        ['h3', `遠期利率`, `Forward rates`],
        ['p', `遠期利率（forward rate）是今天約定、在未來某個日期開始的借貸利率。由即期利率推算出來的稱為隱含遠期利率（implied forward rate）。表示方法是「開始時間 y 年期 y」，例如 2y1y 是兩年後開始、為期一年的利率。推算的原理是：投資 B 年，應該等於先投資 A 年、再以遠期利率投資餘下的 B − A 年。`,
              `A forward rate is a rate agreed today for borrowing or lending that starts on a future date. One worked out from spot rates is an implied forward rate. The notation is "start y length y": 2y1y is a one-year rate starting in two years. The idea is that investing for B years should equal investing for A years and then for the remaining B − A years at the forward rate.`],
        ['f', `(1 + S<sub>A</sub>)<sup>A</sup> × (1 + IFR<sub>A, B−A</sub>)<sup>B−A</sup> = (1 + S<sub>B</sub>)<sup>B</sup>`, `由即期利率推算隱含遠期利率`, `Implied forward rates from spot rates`],
        ['ex', `例子：由即期利率推算平價利率和遠期利率`, `Example: par and forward rates from spot rates`,
              `沿用 3.0%、3.4%、3.7%、3.9%、4.0% 的即期利率。兩年期平價利率 = (1 − 0.935317) ÷ (0.970874 + 0.935317) = 3.39%。1y1y 遠期利率 = 1.034² ÷ 1.030 − 1 = 3.80%；2y1y = 1.037³ ÷ 1.034² − 1 = 4.30%；1y2y（一年後開始、為期兩年）= (1.037³ ÷ 1.030)<sup>1/2</sup> − 1 = 4.05%。反過來，三年期即期利率等於一年期利率和隨後兩個一年期遠期利率的幾何平均：(1.030 × 1.038 × 1.043)<sup>1/3</sup> − 1 ≈ 3.7%。`,
              `Use the same spot rates of 3.0%, 3.4%, 3.7%, 3.9% and 4.0%. The two-year par rate = (1 − 0.935317) ÷ (0.970874 + 0.935317) = 3.39%. The 1y1y forward = 1.034² ÷ 1.030 − 1 = 3.80%; 2y1y = 1.037³ ÷ 1.034² − 1 = 4.30%; 1y2y, a two-year rate starting in one year, = (1.037³ ÷ 1.030)<sup>1/2</sup> − 1 = 4.05%. Going the other way, the three-year spot rate is the geometric mean of the one-year rate and the next two one-year forwards: (1.030 × 1.038 × 1.043)<sup>1/3</sup> − 1 ≈ 3.7%.`],
        ['w', 'curve', {}],
        ['p', `遠期利率可以理解為「盈虧平衡」的再投資利率：如果一年後的一年期利率剛好等於 1y1y 遠期利率 3.80%，投資兩年期債券和先買一年期債券再滾存一年的回報完全相同。用遠期利率為債券定價亦得出相同的價格，因為每個即期折現因子都可以拆成一連串遠期因子的乘積：第三年的現金流可以用 1 ÷ (1.030 × 1.038 × 1.043) 折現。`,
              `A forward rate can be read as a breakeven reinvestment rate: if the one-year rate a year from now turns out to equal the 1y1y forward of 3.80%, buying a two-year bond and buying a one-year bond then rolling it over give exactly the same return. Pricing a bond with forward rates gives the same price too, because each spot discount factor can be split into a chain of forward factors: a year-three cash flow can be discounted by 1 ÷ (1.030 × 1.038 × 1.043).`],
        ['key', `平價利率是令債券以面值定價的票面利率：c = (1 − DF<sub>N</sub>) ÷ ΣDF。隱含遠期利率由 (1 + S<sub>A</sub>)<sup>A</sup> (1 + IFR)<sup>B−A</sup> = (1 + S<sub>B</sub>)<sup>B</sup> 推算，是令兩種投資策略回報相同的盈虧平衡利率。即期利率是一連串遠期利率的幾何平均。`,
                `A par rate is the coupon that prices a bond at par: c = (1 − DF<sub>N</sub>) ÷ ΣDF. Implied forwards come from (1 + S<sub>A</sub>)<sup>A</sup> (1 + IFR)<sup>B−A</sup> = (1 + S<sub>B</sub>)<sup>B</sup> and are breakeven rates that equalise two strategies. A spot rate is the geometric mean of a chain of forward rates.`]
      ]
    },
    {
      id: 'l3',
      title: [`比較即期、平價和遠期曲線`, `Comparing the spot, par and forward curves`],
      blocks: [
        ['tbl', {
          head: [[`年期`, `Year`], [`即期利率`, `Spot rate`], [`平價利率`, `Par rate`], [`一年期遠期利率（由上一年開始）`, `One-year forward (starting a year earlier)`]],
          rows: [
            ['1', '3.000%', '3.000%', '3.000%'],
            ['2', '3.400%', '3.393%', '3.802%'],
            ['3', '3.700%', '3.684%', '4.303%'],
            ['4', '3.900%', '3.876%', '4.502%'],
            ['5', '4.000%', '3.972%', '4.401%']
          ]
        }],
        ['p', `表中即期曲線向上傾斜，遠期曲線位於即期曲線之上，平價曲線則略低於即期曲線。原因如下：即期利率是遠期利率的平均，平均數上升時，新加入的數字（遠期利率）一定高於平均數。平價利率則像各個即期利率的加權平均，附息債券有部分現金流在較早年期以較低的即期利率折現，所以平價利率略低於同年期的即期利率。`,
              `Here the spot curve slopes upward, the forward curve lies above it and the par curve sits slightly below it. The reason: a spot rate is an average of forward rates, and when an average is rising the new number being added, the forward rate, must be above the average. A par rate behaves like a weighted average of spot rates, and a coupon bond has some cash flows discounted at the lower early spot rates, so the par rate sits slightly below the spot rate of the same maturity.`],
        ['ul', [`即期曲線向上傾斜：遠期利率最高，即期利率其次，平價利率最低（只在第一年三者相同）。`,
                `即期曲線倒掛：次序相反，遠期曲線位於最低。`,
                `即期曲線平坦：三條曲線重疊。`],
               [`Upward-sloping spot curve: forwards highest, then spot rates, then par rates (all three equal only in year one).`,
                `Inverted spot curve: the order reverses, with the forward curve lowest.`,
                `Flat spot curve: all three curves coincide.`]],
        ['p', `留意第五年的遠期利率 4.40% 低於第四年的 4.50%：即期曲線雖然仍在上升，但上升速度放緩，遠期曲線就會先轉向下。只要即期曲線仍向上，遠期利率就仍然高於即期利率。`,
              `Note that the year-five forward of 4.40% is below year four's 4.50%: the spot curve is still rising but more slowly, so the forward curve turns down first. As long as the spot curve keeps rising, forwards stay above spot rates.`],
        ['h3', `三條曲線的用途`, `What each curve is used for`],
        ['ul', [`<b>即期曲線</b>：為個別現金流定價，例如為零息債券、本金分拆債券或結構複雜的現金流估值。`,
                `<b>平價曲線</b>：為新發行債券訂定票面利率；掉期利率曲線本身就是一條平價曲線。`,
                `<b>遠期曲線</b>：代表市場隱含的未來利率，用於衍生工具定價，亦是判斷投資策略的盈虧平衡點。`],
               [`<b>Spot curve</b>: valuing individual cash flows, such as zero-coupon bonds, strips or complex cash flow structures.`,
                `<b>Par curve</b>: setting coupons on new issues; the swap curve itself is a par curve.`,
                `<b>Forward curve</b>: the market's implied future rates, used to price derivatives and as the breakeven for comparing strategies.`]],
        ['ex', `例子：以遠期利率作投資判斷`, `Example: using forwards to choose a strategy`,
              `即期利率一年期 3.0%、兩年期 3.4%，1y1y 遠期利率 3.80%。投資者要投資兩年，並預期一年後的一年期利率只會是 3.5%，低於遠期利率。買入兩年期債券：1.034² = 1.0692，兩年回報 6.92%；先買一年期再以 3.5% 滾存：1.030 × 1.035 = 1.0661，兩年回報 6.61%。預期未來利率低於遠期利率時，鎖定較長年期較有利；這種持有較長年期債券、期望它隨時間沿上升的曲線向下「滑落」而得到價格升幅的策略，稱為騎乘孳息曲線（riding the yield curve）。`,
              `The one-year spot rate is 3.0%, the two-year 3.4% and the 1y1y forward 3.80%. An investor with a two-year horizon expects the one-year rate in a year to be only 3.5%, below the forward. Buying the two-year bond: 1.034² = 1.0692, a 6.92% two-year return; buying one year then rolling at 3.5%: 1.030 × 1.035 = 1.0661, a 6.61% return. If future rates are expected below the forwards, locking in the longer maturity pays; holding longer bonds in the hope that they "roll down" an upward-sloping curve and gain in price over time is called riding the yield curve.`],
        ['key', `即期曲線向上傾斜時，遠期曲線在上，平價曲線略低於即期曲線；倒掛時次序相反；平坦時三者相同。即期曲線用於為現金流定價，平價曲線用於訂定票面利率，遠期曲線代表隱含的未來利率和投資策略的盈虧平衡點。`,
                `With an upward-sloping spot curve, the forward curve lies above it and the par curve slightly below; inverted, the order reverses; flat, all three coincide. The spot curve prices cash flows, the par curve sets coupons, and the forward curve shows implied future rates and the breakeven between strategies.`]
      ]
    }
  ],
  quiz: [
    [`即期利率是指甚麼？`, `What is a spot rate?`,
      [[`附息債券的票面利率`, `A coupon bond's coupon rate`], [`中央銀行的政策利率`, `The central bank's policy rate`], [`零息債券在該年期的孳息率`, `A zero-coupon bond's yield`]], 2,
      `即今天投資、到期一次過收回本息的利率。`, `It is the rate for money repaid in one sum at that maturity.`],
    [`一年期即期利率 3%，兩年期 4%。一隻兩年期、票面利率 4%、每年付息的債券，價格是多少？`, `The one-year spot rate is 3% and the two-year 4%. What is the price of a two-year bond with a 4% annual coupon?`,
      [[`100.00`, `100.00`], [`100.04`, `100.04`], [`101.88`, `101.88`]], 1,
      `4 ÷ 1.03 + 104 ÷ 1.04² = 100.04。`, `4 ÷ 1.03 + 104 ÷ 1.04² = 100.04.`],
    [`一年期即期利率 3%，兩年期 4%。1y1y 遠期利率約是多少？`, `The one-year spot rate is 3% and the two-year 4%. What is the 1y1y forward rate, approximately?`,
      [[`3.50%`, `3.50%`], [`4.00%`, `4.00%`], [`5.01%`, `5.01%`]], 2,
      `1.04² ÷ 1.03 − 1 = 5.01%。`, `1.04² ÷ 1.03 − 1 = 5.01%.`],
    [`即期曲線向上傾斜時，遠期曲線在哪裏？`, `When the spot curve slopes upward, where is the forward curve?`,
      [[`在即期曲線之上`, `Above the spot curve`], [`在即期曲線之下`, `Below the spot curve`], [`與即期曲線重疊`, `On top of the spot curve`]], 0,
      `即期利率是遠期利率的平均，平均數上升時新加入的遠期利率較高。`, `Spot rates average forwards; a rising average needs higher new forwards.`],
    [`即期曲線向上傾斜時，平價曲線相對即期曲線在哪裏？`, `When the spot curve slopes upward, where is the par curve relative to it?`,
      [[`略高於即期曲線`, `Slightly above the spot curve`], [`略低於即期曲線`, `Slightly below the spot curve`], [`高於遠期曲線`, `Above the forward curve`]], 1,
      `附息債券較早的現金流以較低的即期利率折現。`, `A coupon bond's early cash flows are discounted at lower spot rates.`],
    [`一年期即期利率 2%，兩年期 3%。兩年期平價利率約是多少？`, `The one-year spot rate is 2% and the two-year 3%. What is the two-year par rate, approximately?`,
      [[`2.99%`, `2.99%`], [`3.00%`, `3.00%`], [`2.50%`, `2.50%`]], 0,
      `(1 − 1 ÷ 1.03²) ÷ (1 ÷ 1.02 + 1 ÷ 1.03²) = 2.99%，略低於兩年期即期利率。`, `(1 − 1 ÷ 1.03²) ÷ (1 ÷ 1.02 + 1 ÷ 1.03²) = 2.99%, just below the two-year spot rate.`],
    [`隱含遠期利率可以理解為甚麼？`, `How can an implied forward rate be interpreted?`,
      [[`中央銀行承諾的未來利率`, `A future rate promised by the central bank`], [`令兩種投資策略回報相同的利率`, `The rate making two strategies equal`], [`過去一年的平均利率`, `Last year's average rate`]], 1,
      `它是盈虧平衡的再投資利率。`, `It is the breakeven reinvestment rate.`],
    [`1y1y 遠期利率是 3.8%，你預期一年後的一年期利率只有 3.5%。投資兩年應選哪種策略？`, `The 1y1y forward is 3.8% and you expect the one-year rate in a year to be only 3.5%. Which two-year strategy should you pick?`,
      [[`買一年期債券再滾存`, `Buy one-year bonds and roll over`], [`兩者沒有分別`, `It makes no difference`], [`買入兩年期債券`, `Buy the two-year bond`]], 2,
      `預期未來利率低於遠期利率，鎖定較長年期較有利。`, `Expecting rates below the forward, locking in longer pays.`]
  ],
  terms: [
    [`即期利率`, `Spot rate`, `零息債券在某個年期的孳息率。`, `The yield on a zero-coupon bond of a given maturity.`],
    [`即期曲線`, `Spot curve`, `不同年期即期利率連成的曲線，亦稱零息曲線。`, `Spot rates across maturities; also called the zero curve.`],
    [`折現因子`, `Discount factor`, `1 ÷ (1 + S<sub>t</sub>)<sup>t</sup>，即第 t 年 1 元的現值。`, `1 ÷ (1 + S<sub>t</sub>)<sup>t</sup>, the present value of 1 paid in year t.`],
    [`自助法`, `Bootstrapping`, `由附息債券價格逐個年期推算即期利率的方法。`, `Working out spot rates maturity by maturity from coupon bond prices.`],
    [`本金分拆債券`, `Strip bond`, `把債券的票息和本金分開出售而成的零息債券。`, `A zero-coupon bond made by selling a bond's coupons and principal separately.`],
    [`平價利率`, `Par rate`, `令附息債券以面值定價的票面利率。`, `The coupon rate that prices a coupon bond at par.`],
    [`平價曲線`, `Par curve`, `不同年期平價利率連成的曲線。`, `Par rates across maturities.`],
    [`遠期利率`, `Forward rate`, `今天約定、在未來開始的借貸利率。`, `A rate agreed today for a loan starting in the future.`],
    [`隱含遠期利率`, `Implied forward rate`, `由即期利率推算出來的遠期利率。`, `A forward rate worked out from spot rates.`],
    [`遠期曲線`, `Forward curve`, `不同開始時間的遠期利率連成的曲線。`, `Forward rates across start dates.`],
    [`孳息曲線`, `Yield curve`, `不同年期孳息率連成的曲線。`, `Yields plotted across maturities.`],
    [`騎乘孳息曲線`, `Riding the yield curve`, `持有較長年期債券，期望它沿上升的曲線滑落而獲得價格升幅。`, `Holding longer bonds to gain as they roll down an upward-sloping curve.`]
  ]
});
