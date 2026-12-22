/* CFA Level I · Fixed Income · LM11 — Yield-Based Bond Duration Measures and Properties (original content) */
IF.addModule({
  id: 'fi11',
  intro: [
    `麥考利存續期量度平均收款時間；要估計孳息率變動對價格的影響，則要用修正存續期。本單元介紹修正存續期、近似修正存續期、金額存續期和基點價值，再解釋年期、票面利率和孳息率水平怎樣影響債券的利率風險。`,
    `Macaulay duration measures the average time to payment; to estimate how a yield change moves the price, you need modified duration. This module covers modified duration, approximate modified duration, money duration and the price value of a basis point, then explains how maturity, coupon and the level of yields affect a bond's interest rate risk.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`修正存續期和近似修正存續期`, `Modified and approximate modified duration`],
      blocks: [
        ['p', `修正存續期（modified duration）等於麥考利存續期除以 (1 + 每期孳息率)，量度孳息率變動 1 個百分點時，債券全價大約變動多少個百分比。每半年付息的債券，計算出的修正存續期以期數為單位，要除以 2 才得到年化修正存續期。`,
              `Modified duration equals Macaulay duration divided by (1 + yield per period) and measures roughly what percentage the full price moves for a one-percentage-point change in yield. For a semi-annual bond the result is in periods and must be divided by 2 to get annual modified duration.`],
        ['f', [`修正存續期 = 麥考利存續期 ÷ (1 + r)；%ΔPV<sub>全價</sub> ≈ −年化修正存續期 × Δ孳息率`, `ModDur = MacDur ÷ (1 + r); %ΔPV<sub>full</sub> ≈ −AnnModDur × ΔYield`], `r 是每期孳息率`, `r is the yield per period`],
        ['ex', `例子：以修正存續期估算價格變動`, `Example: estimating a price change with modified duration`,
              `十年期、票面利率 5%、每年付息的債券，到期孳息率 5%，價格 100，麥考利存續期 8.108 年。修正存續期 = 8.108 ÷ 1.05 = 7.722。孳息率上升 100 個基點，估計價格下跌約 7.722% × 1 = 7.72%。實際在 6% 下的價格是 92.64，跌幅 7.36%：存續期只是直線近似，孳息率變動越大，誤差越大，下一單元會用凸性修正。`,
              `A ten-year bond with a 5% annual coupon yields 5%, is priced at 100 and has a Macaulay duration of 8.108 years. Modified duration = 8.108 ÷ 1.05 = 7.722. If the yield rises 100 bp, the price is estimated to fall about 7.722% × 1 = 7.72%. The actual price at 6% is 92.64, a 7.36% fall: duration is only a straight-line approximation, and the bigger the yield change, the bigger the error, which the next module corrects with convexity.`],
        ['p', `如果沒有現金流資料，或者想直接由價格計算，可以把孳息率稍為向上和向下移動，重新定價，求出近似修正存續期（approximate modified duration）。這種「上下各移一點再重新定價」的方法，與風險系統的做法相同。`,
              `If the cash flow detail is not at hand, or you want to work straight from prices, shift the yield slightly up and down, reprice, and compute the approximate modified duration. This bump-and-reprice approach is the same one risk systems use.`],
        ['f', [`近似修正存續期 = (PV<sub>−</sub> − PV<sub>+</sub>) ÷ (2 × Δ孳息率 × PV<sub>0</sub>)；近似麥考利存續期 = 近似修正存續期 × (1 + r)`, `ApproxModDur = (PV<sub>−</sub> − PV<sub>+</sub>) ÷ (2 × ΔYield × PV<sub>0</sub>); ApproxMacDur = ApproxModDur × (1 + r)`], `PV<sub>−</sub> 和 PV<sub>+</sub> 是孳息率下跌和上升後的價格`, `PV<sub>−</sub> and PV<sub>+</sub> are the prices after the yield falls and rises`],
        ['ex', `例子：近似修正存續期`, `Example: approximate modified duration`,
              `同一隻債券，孳息率降至 4.9% 時價格 100.7759，升至 5.1% 時 99.2316。近似修正存續期 = (100.7759 − 99.2316) ÷ (2 × 0.001 × 100) = 7.722，與精確計算的結果幾乎一樣；乘以 1.05 得出近似麥考利存續期 8.108。`,
              `For the same bond, the price is 100.7759 at a 4.9% yield and 99.2316 at 5.1%. Approximate modified duration = (100.7759 − 99.2316) ÷ (2 × 0.001 × 100) = 7.722, almost identical to the exact figure; multiplying by 1.05 gives an approximate Macaulay duration of 8.108.`],
        ['w', 'durcvx', { cpn: 3, n: 20, ytm: 4.5, freq: 2, dy: 50 }],
        ['key', `修正存續期 = 麥考利存續期 ÷ (1 + r)，%ΔPV ≈ −年化修正存續期 × Δ孳息率。近似修正存續期由孳息率上下移動後的價格計算：(PV<sub>−</sub> − PV<sub>+</sub>) ÷ (2 × Δ孳息率 × PV<sub>0</sub>)。存續期是直線近似，孳息率變動越大，誤差越大。`,
                `Modified duration = Macaulay duration ÷ (1 + r), and %ΔPV ≈ −annual modified duration × Δyield. Approximate modified duration comes from prices after shifting the yield down and up: (PV<sub>−</sub> − PV<sub>+</sub>) ÷ (2 × Δyield × PV<sub>0</sub>). Duration is a straight-line estimate whose error grows with the size of the yield change.`]
      ]
    },
    {
      id: 'l2',
      title: [`金額存續期和基點價值`, `Money duration and the price value of a basis point`],
      blocks: [
        ['p', `修正存續期以百分比表達風險；交易員和風險經理更關心的是金額。金額存續期（money duration）等於年化修正存續期乘以持倉的全價市值，把它乘以孳息率的變動，就得出估計的金額盈虧。基點價值（price value of a basis point，PVBP）是孳息率變動 1 個基點時價格的變動，交易室常稱為 DV01 或 BPV。`,
              `Modified duration expresses risk in percent; traders and risk managers care about money. Money duration equals annual modified duration times the position's full-price market value; multiply it by the yield change to get the estimated gain or loss. The price value of a basis point (PVBP) is the price change for a 1 bp yield change, often called DV01 or BPV on trading desks.`],
        ['f', [`金額存續期 = 年化修正存續期 × PV<sub>全價</sub>；ΔPV ≈ −金額存續期 × Δ孳息率；PVBP = (PV<sub>−</sub> − PV<sub>+</sub>) ÷ 2（孳息率各移 1 個基點）`, `Money duration = AnnModDur × PV<sub>full</sub>; ΔPV ≈ −money duration × ΔYield; PVBP = (PV<sub>−</sub> − PV<sub>+</sub>) ÷ 2 (yield shifted 1 bp each way)`], `金額存續期和基點價值`, `Money duration and PVBP`],
        ['ex', `例子：一個 1,000 萬元持倉的風險`, `Example: the risk of a $10 million position`,
              `交易員持有面值 1,000 萬元、價格 100 的十年期 5% 債券，年化修正存續期 7.722。金額存續期 = 7.722 × 10,000,000 = 77,220,000；孳息率上升 1 個基點，估計損失 77,220,000 × 0.0001 = 7,722 元，與直接重新定價得出的基點價值 7,722 元一致。如果要用另一隻每 100 面值基點價值 0.0433 的五年期債券對沖，需要沽出約 7,722 ÷ 0.0433 × 100 ≈ 1,784 萬元面值。`,
              `A trader holds $10 million face of the ten-year 5% bond at 100, with annual modified duration of 7.722. Money duration = 7.722 × 10,000,000 = 77,220,000; a 1 bp rise in yield costs an estimated 77,220,000 × 0.0001 = $7,722, matching the PVBP of $7,722 from repricing directly. To hedge with a five-year bond whose PVBP is 0.0433 per 100 face, the trader would sell about 7,722 ÷ 0.0433 × 100 ≈ $17.84 million face.`],
        ['dev', `風險系統計算 DV01 時，通常把整條曲線上移和下移 1 個基點，以完整的定價模型重新估值，再按交易簿和年期匯總。不同系統的正負號慣例不同：有的以持有債券為正 DV01（利率下跌時賺錢），有的以利率上升時的盈虧為準。對帳或匯總不同系統的風險數字時，要先確認符號和單位（每 100 面值、每 1 元面值還是整個持倉）。`,
                `Risk systems usually compute DV01 by shifting the whole curve up and down 1 bp, revaluing with the full pricing model, and aggregating by book and tenor. Sign conventions differ: some show a long bond as positive DV01 (gaining when rates fall), others quote the P&amp;L for rates rising. Before reconciling or aggregating risk from different systems, confirm the sign and the unit (per 100 face, per 1 of face, or the whole position).`],
        ['key', `金額存續期 = 年化修正存續期 × 全價市值，乘以孳息率變動得出估計的金額盈虧。基點價值（PVBP、DV01）是孳息率變動 1 個基點的價格變動，常用來計算對沖所需的數量。`,
                `Money duration = annual modified duration × full-price market value; times the yield change, it gives the estimated money gain or loss. The PVBP, or DV01, is the price change for a 1 bp yield move and is often used to size hedges.`]
      ]
    },
    {
      id: 'l3',
      title: [`影響存續期的因素`, `What drives duration`],
      blocks: [
        ['p', `下表以十年期、票面利率 5%、到期孳息率 5% 的債券為基準，每次只改變一個因素，列出年化修正存續期：`,
              `The table starts from a ten-year bond with a 5% coupon and a 5% yield, changes one factor at a time and shows the annual modified duration:`],
        ['tbl', {
          head: [[`改變的因素`, `Factor changed`], [`數值`, `Value`], [`修正存續期`, `Modified duration`]],
          rows: [
            [[`票面利率`, `Coupon`], '0% / 3% / 6% / 9%', '9.52 / 8.25 / 7.52 / 7.05'],
            [[`年期`, `Maturity`], [`2 / 5 / 10 / 30 年`, `2 / 5 / 10 / 30 years`], '1.86 / 4.33 / 7.72 / 15.37'],
            [[`孳息率`, `Yield`], '2% / 5% / 8%', '8.19 / 7.72 / 7.26']
          ]
        }],
        ['ul', [`<b>票面利率越高，存續期越短</b>：較多現金流在較早時間收回。零息債券的麥考利存續期等於年期，是相同年期債券中最長的。`,
                `<b>年期越長，存續期通常越長</b>：但增加的速度遞減。以面值或溢價交易的債券一定如此；以大幅折讓交易的長期債券，存續期在年期很長時反而可能下降。`,
                `<b>孳息率越高，存續期越短</b>：遠期現金流的現值權重下降。`,
                `<b>時間推移</b>：在兩個付息日之間，麥考利存續期隨時間縮短；付息後，剩下的現金流權重重新分配，存續期突然跳升，形成鋸齒形。`],
               [`<b>Higher coupon, shorter duration</b>: more cash comes back earlier. A zero's Macaulay duration equals its maturity, the longest of any bond of that maturity.`,
                `<b>Longer maturity, usually longer duration</b>, but at a decreasing rate. This always holds for bonds at par or a premium; for long bonds at a deep discount, duration can actually fall at very long maturities.`,
                `<b>Higher yield, shorter duration</b>: distant cash flows get less weight in present-value terms.`,
                `<b>Passage of time</b>: between coupon dates, Macaulay duration shrinks with time; after a coupon is paid, the weights of the remaining cash flows reset and duration jumps up, giving a saw-tooth pattern.`]],
        ['ex', `例子：大幅折讓長期債券的例外`, `Example: the deep-discount exception`,
              `一隻票面利率 1% 的債券，在到期孳息率 10% 時，二十年期的麥考利存續期約 15.5 年，三十年期約 17.1 年，五十年期反而降至 13.7 年，一百年期再降至 11.1 年，逐漸接近同一孳息率下永續債券的 11 年。`,
              `A bond with a 1% coupon at a 10% yield has a Macaulay duration of about 15.5 years at twenty years' maturity and 17.1 years at thirty, but only 13.7 years at fifty and 11.1 years at a hundred, approaching the 11 years of a perpetuity at the same yield.`],
        ['f', [`永續債券的麥考利存續期 = (1 + r) ÷ r`, `Macaulay duration of a perpetuity = (1 + r) ÷ r`], `例如 r = 5% 時是 21 年`, `For example, 21 years when r = 5%`],
        ['p', `兩種特殊情況：浮息票據的票息定期重設，利率存續期大約等於距離下一個重設日的時間；附有內含期權的債券，現金流會隨利率改變，要用下一單元介紹的有效存續期量度。`,
              `Two special cases: an FRN's coupon resets regularly, so its interest rate duration is roughly the time to the next reset; bonds with embedded options have cash flows that change with rates and need the effective duration covered in a later module.`],
        ['key', `其他條件相同：票面利率越低、年期越長（通常）、孳息率越低，存續期越長，利率風險越大。零息債券的存續期等於年期；永續債券的麥考利存續期是 (1 + r) ÷ r；浮息票據的利率存續期約等於距離下一個重設日的時間。`,
                `Other things equal, a lower coupon, a longer maturity (usually) and a lower yield mean a longer duration and more interest rate risk. A zero's duration equals its maturity; a perpetuity's Macaulay duration is (1 + r) ÷ r; an FRN's rate duration is roughly the time to the next reset.`]
      ]
    }
  ],
  quiz: [
    [`麥考利存續期 6.30 年，每年付息，到期孳息率 5%。修正存續期是多少？`, `Macaulay duration is 6.30 years, coupons are annual and the yield is 5%. What is the modified duration?`,
      [[`6.62`, `6.62`], [`6.30`, `6.30`], [`6.00`, `6.00`]], 2,
      `6.30 ÷ 1.05 = 6.00。`, `6.30 ÷ 1.05 = 6.00.`],
    [`年化修正存續期 7.5，孳息率上升 40 個基點。估計價格變動多少？`, `Annual modified duration is 7.5 and the yield rises 40 bp. What is the estimated price change?`,
      [[`−3.0%`, `−3.0%`], [`−0.3%`, `−0.3%`], [`−7.5%`, `−7.5%`]], 0,
      `−7.5 × 0.40% = −3.0%。`, `−7.5 × 0.40% = −3.0%.`],
    [`價格 100；孳息率下跌 20 個基點時價格 101.50，上升 20 個基點時 98.55。近似修正存續期是多少？`, `The price is 100; it is 101.50 if the yield falls 20 bp and 98.55 if it rises 20 bp. What is the approximate modified duration?`,
      [[`2.95`, `2.95`], [`7.38`, `7.38`], [`14.75`, `14.75`]], 1,
      `(101.50 − 98.55) ÷ (2 × 0.002 × 100) = 7.38。`, `(101.50 − 98.55) ÷ (2 × 0.002 × 100) = 7.38.`],
    [`持倉的全價市值 2,000,000，年化修正存續期 5.2。孳息率上升 10 個基點，估計損失多少？`, `A position's full-price value is 2,000,000 and its annual modified duration 5.2. Estimate the loss if yields rise 10 bp.`,
      [[`1,040`, `1,040`], [`10,400`, `10,400`], [`104,000`, `104,000`]], 1,
      `金額存續期 10,400,000 × 0.001 = 10,400。`, `Money duration of 10,400,000 × 0.001 = 10,400.`],
    [`基點價值（PVBP）量度甚麼？`, `What does the PVBP measure?`,
      [[`孳息率變動 1 個基點的價格變動`, `The price change for a 1 bp yield move`], [`債券每年的票息收入`, `The bond's annual coupon income`], [`孳息率變動 1% 的百分比變動`, `The percentage change for a 1% move`]], 0,
      `交易室亦稱為 DV01。`, `Trading desks also call it DV01.`],
    [`其他條件相同，票面利率較高的債券，存續期怎樣？`, `Other things equal, how does a higher coupon affect duration?`,
      [[`較長`, `Longer`], [`較短`, `Shorter`], [`相同`, `The same`]], 1,
      `較多現金流在較早時間收回。`, `More of the cash comes back earlier.`],
    [`孳息率 4% 時，永續債券的麥考利存續期是多少？`, `At a 4% yield, what is a perpetuity's Macaulay duration?`,
      [[`25 年`, `25 years`], [`無限長`, `Infinite`], [`26 年`, `26 years`]], 2,
      `(1 + 0.04) ÷ 0.04 = 26。`, `(1 + 0.04) ÷ 0.04 = 26.`],
    [`浮息票據的利率存續期大約等於甚麼？`, `An FRN's interest rate duration is roughly equal to what?`,
      [[`距離下一個重設日的時間`, `The time to the next reset date`], [`餘下的年期`, `Its remaining maturity`], [`麥考利存續期乘以 2`, `Twice its Macaulay duration`]], 0,
      `票息重設後，價格回到接近面值。`, `After a reset the price returns close to par.`]
  ],
  terms: [
    [`修正存續期`, `Modified duration`, `麥考利存續期除以 (1 + 每期孳息率)，量度價格對孳息率的百分比敏感度。`, `Macaulay duration over (1 + periodic yield); percentage price sensitivity to yield.`],
    [`近似修正存續期`, `Approximate modified duration`, `由孳息率上下移動後的價格估算的修正存續期。`, `Modified duration estimated from prices after shifting the yield down and up.`],
    [`金額存續期`, `Money duration`, `年化修正存續期乘以全價市值。`, `Annual modified duration times full-price market value.`],
    [`基點價值`, `Price value of a basis point (PVBP)`, `孳息率變動 1 個基點的價格變動，又稱 DV01。`, `The price change for a 1 bp yield move; also called DV01.`],
    [`對沖比率`, `Hedge ratio`, `抵銷持倉風險所需的對沖工具數量比例。`, `The amount of hedging instrument needed to offset a position's risk.`],
    [`鋸齒形存續期`, `Saw-tooth duration pattern`, `存續期在付息日之間縮短、付息後跳升的形態。`, `Duration shrinking between coupons and jumping after each payment.`]
  ]
});
