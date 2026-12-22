/* CFA Level I · Fixed Income · LM10 — Interest Rate Risk and Return (original content) */
IF.addModule({
  id: 'fi10',
  intro: [
    `買入一隻定息債券時，到期孳息率只是一個承諾的回報；投資者最終得到多少，要看持有多久、票息以甚麼利率再投資，以及出售時的價格。本單元拆解債券回報的來源，介紹麥考利存續期，並說明投資期與存續期的關係怎樣決定利率變動對回報的影響。`,
    `When you buy a fixed-rate bond, the yield to maturity is only a promised return; what you actually earn depends on how long you hold it, the rate at which coupons are reinvested and the price when you sell. This module breaks down where bond returns come from, introduces Macaulay duration, and shows how the relationship between the investment horizon and duration decides how rate changes affect returns.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`定息債券的回報來源`, `Sources of return on a fixed-rate bond`],
      blocks: [
        ['p', `投資定息債券的回報有三個來源：`,
              `A fixed-rate bond earns its return from three sources:`],
        ['ol', [`<b>票息和本金</b>：按承諾收到的現金流。`,
                `<b>再投資收入</b>：把收到的票息再投資所賺的利息，又稱「利息的利息」。`,
                `<b>資本收益或損失</b>：在到期前出售時，售價與當時帳面值（carrying value）的差額。帳面值是債券在原來孳息率下、沿恆定孳息軌跡應有的價格。`],
               [`<b>Coupons and principal</b>: the promised cash flows.`,
                `<b>Reinvestment income</b>: interest earned by reinvesting the coupons received, also called interest on interest.`,
                `<b>Capital gain or loss</b>: if sold before maturity, the difference between the sale price and the carrying value, the price the bond would have on its constant-yield trajectory at the original yield.`]],
        ['p', `以折讓買入的債券，帳面值會隨時間升向面值，這部分升幅屬於利息收入（折讓的攤銷），不是資本收益。只有因為孳息率改變而令售價偏離帳面值的部分，才是資本收益或損失。`,
              `For a bond bought at a discount, the carrying value rises toward par over time; that rise is interest income (amortisation of the discount), not a capital gain. Only the part of the sale price that departs from the carrying value because yields have changed is a capital gain or loss.`],
        ['ex', `例子：同一隻債券的五種結果`, `Example: five outcomes for the same bond`,
              `投資者以面值 100 買入十年期、票面利率 5%、每年付息的債券，到期孳息率 5%。(1) 孳息率維持 5%，持有至到期：實現回報 5.00%。(2) 買入後孳息率即時升至 6%，持有至到期：票息以 6% 再投資，十年後共得 165.90，實現回報 5.19%。(3) 孳息率升至 6%，一年後出售：餘下九年的債券在 6% 下值 93.20，加票息 5 共 98.20，回報 −1.80%。(4) 孳息率跌至 4%，持有至到期：回報 4.81%。(5) 孳息率跌至 4%，一年後出售：售價 107.44 加票息 5，回報 12.44%。`,
              `An investor buys a ten-year bond with a 5% annual coupon at par, 100, yielding 5%. (1) The yield stays at 5% and the bond is held to maturity: realised return 5.00%. (2) The yield jumps to 6% right after purchase and the bond is held to maturity: coupons are reinvested at 6%, giving 165.90 after ten years, a realised return of 5.19%. (3) The yield rises to 6% and the bond is sold after a year: the nine-year bond is worth 93.20 at 6%, plus the 5 coupon gives 98.20, a return of −1.80%. (4) The yield falls to 4% and the bond is held to maturity: 4.81%. (5) The yield falls to 4% and the bond is sold after a year: 107.44 plus the 5 coupon, a return of 12.44%.`],
        ['p', `這些結果帶出三個規律。持有至到期、票息以原來的到期孳息率再投資，實現回報等於到期孳息率。長線投資者會因孳息率上升而得益，因為再投資收入增加；短線投資者則會因孳息率上升而受損，因為出售價格下跌。孳息率下跌時情況相反。換句話說，債券有兩種方向相反的利率風險：市場價格風險和票息再投資風險。`,
              `Three patterns stand out. Held to maturity with coupons reinvested at the original yield, the realised return equals the yield to maturity. A long-horizon investor gains when yields rise, because reinvestment income grows; a short-horizon investor loses, because the sale price falls. Falling yields do the opposite. In other words, a bond carries two opposing interest rate risks: market price risk and coupon reinvestment risk.`],
        ['key', `回報來自票息和本金、再投資收入，以及到期前出售時相對帳面值的資本收益或損失。持有至到期並以原孳息率再投資，回報等於到期孳息率。孳息率上升對長線投資者有利（再投資），對短線投資者不利（價格）；下跌時相反。`,
                `Returns come from coupons and principal, reinvestment income, and any capital gain or loss against carrying value when sold early. Held to maturity with reinvestment at the original yield, the return equals the yield to maturity. Rising yields help long-horizon investors (reinvestment) and hurt short-horizon ones (price); falling yields do the opposite.`]
      ]
    },
    {
      id: 'l2',
      title: [`麥考利存續期`, `Macaulay duration`],
      blocks: [
        ['p', `麥考利存續期（Macaulay duration）是收回債券現金流的加權平均時間，權重是每筆現金流的現值佔債券全價的比例。它把一隻有多筆現金流的債券，概括為一個「平均」的收款時間。`,
              `Macaulay duration is the weighted average time until a bond's cash flows are received, with each cash flow weighted by its share of the bond's full price in present-value terms. It sums up a bond with many cash flows as one "average" time to payment.`],
        ['f', [`麥考利存續期 = Σ [t × PV(CF<sub>t</sub>) ÷ PV<sub>全價</sub>]（以期數計，除以每年付息次數得出年數）`, `Macaulay duration = Σ [t × PV(CF<sub>t</sub>) ÷ PV<sub>full</sub>] (in periods; divide by payments a year for years)`], `現金流現值加權的平均收款時間`, `Average time to cash flows, weighted by present value`],
        ['ex', `例子：計算麥考利存續期`, `Example: calculating Macaulay duration`,
              `一隻五年期、票面利率 4%、每年付息的債券，到期孳息率 5%，價格 95.67。下表把每筆現金流按 5% 折現，計算其佔價格的比例，再乘以收款時間。加總得出麥考利存續期 4.62 年，短於五年的年期，因為部分現金流（票息）較早收回。`,
              `A five-year bond with a 4% annual coupon yields 5% and is priced at 95.67. The table discounts each cash flow at 5%, takes its share of the price and multiplies by the time of payment. The total, a Macaulay duration of 4.62 years, is shorter than the five-year maturity because some cash, the coupons, comes back earlier.`],
        ['tbl', {
          head: [[`年`, `Year`], [`現金流`, `Cash flow`], [`現值（5%）`, `PV at 5%`], [`權重`, `Weight`], [`年 × 權重`, `Year × weight`]],
          rows: [
            ['1', '4', '3.8095', '0.0398', '0.0398'],
            ['2', '4', '3.6281', '0.0379', '0.0758'],
            ['3', '4', '3.4554', '0.0361', '0.1084'],
            ['4', '4', '3.2908', '0.0344', '0.1376'],
            ['5', '104', '81.4867', '0.8517', '4.2587'],
            [[`合計`, `Total`], '', '95.6705', '1.0000', '4.6203']
          ]
        }],
        ['ul', [`零息債券只有一筆現金流，麥考利存續期等於其年期。`,
                `附息債券的麥考利存續期短於年期；票面利率越高，越多現金流較早收回，存續期越短。`,
                `孳息率越高，遠期現金流的現值權重越低，存續期越短。`],
               [`A zero-coupon bond has one cash flow, so its Macaulay duration equals its maturity.`,
                `A coupon bond's Macaulay duration is shorter than its maturity; the higher the coupon, the more cash comes early and the shorter the duration.`,
                `The higher the yield, the less weight distant cash flows get and the shorter the duration.`]],
        ['w', 'durcvx', {}],
        ['key', `麥考利存續期是現金流以現值加權的平均收款時間。零息債券的存續期等於年期；附息債券的存續期短於年期，票面利率或孳息率越高，存續期越短。`,
                `Macaulay duration is the present-value-weighted average time to a bond's cash flows. A zero's duration equals its maturity; a coupon bond's is shorter, and higher coupons or yields shorten it further.`]
      ]
    },
    {
      id: 'l3',
      title: [`存續期、投資期和持有期回報`, `Duration, investment horizon and holding-period return`],
      blocks: [
        ['p', `市場價格風險和再投資風險的方向相反，那麼在甚麼投資期下兩者會剛好抵銷？答案就是麥考利存續期。如果投資期等於債券的麥考利存續期，買入後孳息率一次過平行移動，實現回報會大致等於原來的到期孳息率：價格的損失（或收益）剛好被再投資收入的增加（或減少）抵銷。`,
              `Market price risk and reinvestment risk pull in opposite directions, so at what horizon do they cancel out? The answer is the Macaulay duration. If the investment horizon equals the bond's Macaulay duration, a one-time parallel shift in yields just after purchase leaves the realised return roughly equal to the original yield to maturity: the price loss (or gain) is offset by the rise (or fall) in reinvestment income.`],
        ['tbl', {
          head: [[`投資期（年）`, `Horizon (years)`], [`孳息率升至 6%`, `Yield rises to 6%`], [`孳息率跌至 4%`, `Yield falls to 4%`]],
          rows: [
            ['1', '−1.80%', '12.44%'],
            ['3', '3.33%', '6.74%'],
            ['5', '4.39%', '5.64%'],
            ['8', '4.99%', '5.02%'],
            [[`8.11（麥考利存續期）`, `8.11 (Macaulay duration)`], '5.00%', '5.00%'],
            ['10', '5.19%', '4.81%']
          ]
        }],
        ['p', `上表是前面十年期、票面利率 5% 債券在不同投資期的年化回報，它的麥考利存續期是 8.11 年。投資期短於存續期時，孳息率上升帶來虧損；投資期長於存續期時，孳息率下跌才帶來損失；投資期等於存續期時，兩種情況的回報都約為 5%。`,
              `The table shows annualised returns at different horizons for the ten-year 5% bond above, whose Macaulay duration is 8.11 years. With a horizon shorter than duration, rising yields hurt; with a horizon longer than duration, falling yields hurt; with a horizon equal to duration, both cases return about 5%.`],
        ['f', [`存續期缺口 = 麥考利存續期 − 投資期`, `Duration gap = Macaulay duration − investment horizon`], `正缺口怕利率上升（價格風險為主）；負缺口怕利率下跌（再投資風險為主）`, `A positive gap is hurt by rising rates (price risk dominates); a negative gap by falling rates (reinvestment risk dominates)`],
        ['w', 'horizon', {}],
        ['warn', `這種抵銷只對「買入後一次過的平行移動」成立，而且是近似的。孳息曲線可以非平行地移動，存續期亦會隨時間和孳息率改變，所以要維持存續期與投資期配合，需要定期調整組合。`,
                 `The offset holds only for a one-time parallel shift right after purchase, and only approximately. Curves can move in non-parallel ways and duration changes with time and yields, so keeping duration matched to the horizon requires rebalancing.`],
        ['ca', `加拿大的界定福利退休計劃要在幾十年內支付退休金，負債的存續期很長。這些計劃大量持有長期的聯邦和省政府債券，把資產的存續期拉近負債的存續期，減少利率變動對資金狀況的影響，這就是以負債為本的投資（LDI）背後的原理。`,
               `Canadian defined benefit pension plans pay pensions over decades, so their liabilities have long durations. These plans hold large amounts of long federal and provincial bonds to bring asset duration close to liability duration and reduce the effect of rate moves on their funded status: the idea behind liability-driven investing (LDI).`],
        ['key', `投資期等於麥考利存續期時，一次過的平行利率變動對實現回報的影響大致抵銷。存續期缺口 = 麥考利存續期 − 投資期：正缺口怕利率上升，負缺口怕利率下跌。`,
                `When the investment horizon equals the Macaulay duration, the effects of a one-time parallel rate shift on the realised return roughly cancel. Duration gap = Macaulay duration − horizon: a positive gap is hurt by rising rates, a negative gap by falling rates.`]
      ]
    }
  ],
  quiz: [
    [`持有債券至到期，而所有票息都以原來的到期孳息率再投資。實現回報等於甚麼？`, `If a bond is held to maturity with all coupons reinvested at the original yield, what is the realised return?`,
      [[`票面利率`, `The coupon rate`], [`到期孳息率`, `The yield to maturity`], [`當期孳息率`, `The current yield`]], 1,
      `這是到期孳息率作為回報量度的隱含假設。`, `That is the assumption behind the yield to maturity as a return measure.`],
    [`買入後孳息率即時上升，並持有至到期。實現回報與原來的到期孳息率比較怎樣？`, `Yields rise right after purchase and the bond is held to maturity. How does the realised return compare with the original yield?`,
      [[`較高`, `Higher`], [`較低`, `Lower`], [`相同`, `The same`]], 0,
      `票息以較高的利率再投資。`, `Coupons are reinvested at higher rates.`],
    [`投資期明顯短於麥考利存續期的投資者，最怕哪種情況？`, `An investor whose horizon is well short of the Macaulay duration fears which most?`,
      [[`利率下跌`, `Falling rates`], [`利率不變`, `Unchanged rates`], [`利率上升`, `Rising rates`]], 2,
      `價格風險佔主導，孳息率上升令出售價格下跌。`, `Price risk dominates, and rising yields cut the sale price.`],
    [`一隻七年期零息債券的麥考利存續期是多少？`, `What is the Macaulay duration of a seven-year zero-coupon bond?`,
      [[`7 年`, `7 years`], [`少於 7 年`, `Less than 7 years`], [`多於 7 年`, `More than 7 years`]], 0,
      `只有一筆現金流，在第七年收回。`, `Its only cash flow arrives in year seven.`],
    [`一隻兩年期債券，票面利率 10%，每年付息，到期孳息率 10%。麥考利存續期約是多少？`, `A two-year bond has a 10% annual coupon and a 10% yield. What is its Macaulay duration, approximately?`,
      [[`1.50 年`, `1.50 years`], [`2.00 年`, `2.00 years`], [`1.91 年`, `1.91 years`]], 2,
      `(1 × 9.09 + 2 × 90.91) ÷ 100 = 1.91。`, `(1 × 9.09 + 2 × 90.91) ÷ 100 = 1.91.`],
    [`麥考利存續期 6.5 年，投資期 4 年。存續期缺口和主要風險是甚麼？`, `Macaulay duration is 6.5 years and the horizon 4 years. What are the duration gap and the main risk?`,
      [[`負 2.5 年，怕利率上升`, `−2.5 years; hurt by rising rates`], [`正 2.5 年，怕利率上升`, `+2.5 years; hurt by rising rates`], [`正 2.5 年，怕利率下跌`, `+2.5 years; hurt by falling rates`]], 1,
      `缺口 = 6.5 − 4 = 2.5，價格風險為主。`, `Gap = 6.5 − 4 = 2.5, so price risk dominates.`],
    [`提早出售債券時，資本收益或損失是相對甚麼計算的？`, `When a bond is sold early, a capital gain or loss is measured against what?`,
      [[`到期時償還的面值`, `The par value repaid at maturity`], [`原來孳息率下的帳面值`, `The carrying value at the original yield`], [`買入債券時付出的價格`, `The price paid when it was bought`]], 1,
      `帳面值隨時間的變動屬利息收入，不是資本收益。`, `The change in carrying value over time is interest income, not a capital gain.`],
    [`十年期債券買入後孳息率上升 100 個基點，以下哪個投資期的年化回報最低？`, `Yields rise 100 bp right after buying a ten-year bond. Which horizon gives the lowest annualised return?`,
      [[`一年`, `One year`], [`等於麥考利存續期`, `Equal to Macaulay duration`], [`十年，持有至到期`, `Ten years, to maturity`]], 0,
      `投資期越短，價格下跌的影響越大，再投資收入的補償越少。`, `The shorter the horizon, the bigger the price hit and the less reinvestment makes up.`]
  ],
  terms: [
    [`再投資收入`, `Reinvestment income`, `把票息再投資所賺的利息，即利息的利息。`, `Interest earned on reinvested coupons; interest on interest.`],
    [`實現回報`, `Realised (horizon) return`, `在投資期內實際得到的回報。`, `The return actually earned over the investment horizon.`],
    [`帳面值`, `Carrying value`, `債券在原孳息率下、沿恆定孳息軌跡的價格。`, `A bond's price on its constant-yield trajectory at the original yield.`],
    [`資本收益或損失`, `Capital gain or loss`, `售價與帳面值的差額。`, `The difference between the sale price and the carrying value.`],
    [`市場價格風險`, `Market price risk`, `孳息率上升令出售價格下跌的風險。`, `The risk that rising yields cut the sale price.`],
    [`再投資風險`, `Reinvestment risk`, `孳息率下跌令票息再投資收入減少的風險。`, `The risk that falling yields cut reinvestment income.`],
    [`麥考利存續期`, `Macaulay duration`, `現金流以現值加權的平均收款時間。`, `The present-value-weighted average time to a bond's cash flows.`],
    [`投資期`, `Investment horizon`, `投資者打算持有債券的時間。`, `How long the investor plans to hold the bond.`],
    [`存續期缺口`, `Duration gap`, `麥考利存續期減投資期。`, `Macaulay duration minus the investment horizon.`],
    [`以負債為本的投資`, `Liability-driven investing (LDI)`, `以資產配合負債存續期、減少利率風險的投資方法。`, `Investing to match liability duration and cut interest rate risk.`]
  ]
});
