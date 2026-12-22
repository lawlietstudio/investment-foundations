/* CFA Level I · Fixed Income · LM12 — Yield-Based Bond Convexity and Portfolio Properties (original content) */
IF.addModule({
  id: 'fi12',
  intro: [
    `存續期以一條直線近似債券價格與孳息率的關係，但實際的關係是一條向上彎曲的曲線。凸性量度這種彎曲程度，令價格變動的估算更準確。本單元介紹凸性和凸性調整、影響凸性的因素，以及怎樣計算組合的存續期和凸性和這些量度的局限。`,
    `Duration approximates the price–yield relationship with a straight line, but the real relationship is a curve that bends upward. Convexity measures that bend and sharpens estimates of price changes. This module covers convexity and the convexity adjustment, what drives convexity, and how to compute portfolio duration and convexity, along with the limits of these measures.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`凸性和凸性調整`, `Convexity and the convexity adjustment`],
      blocks: [
        ['p', `孳息率變動很小時，修正存續期已經足夠準確；變動越大，直線與曲線的差距越大。凸性（convexity）是價格對孳息率的二階敏感度，加入凸性調整後，估算公式變成：`,
              `For small yield changes, modified duration is accurate enough; the bigger the change, the wider the gap between the line and the curve. Convexity is the second-order sensitivity of price to yield, and adding a convexity adjustment gives:`],
        ['f', [`%ΔPV<sub>全價</sub> ≈ −年化修正存續期 × Δ孳息率 + ½ × 年化凸性 × (Δ孳息率)²`, `%ΔPV<sub>full</sub> ≈ −AnnModDur × ΔYield + ½ × AnnConvexity × (ΔYield)²`], `以存續期和凸性估算價格變動`, `Estimating price changes with duration and convexity`],
        ['p', `凸性調整項 ½ × 凸性 × (Δ孳息率)² 永遠是正數（對一般沒有期權的債券而言），因為孳息率變動的平方一定是正數：孳息率上升時，它減少跌幅；孳息率下跌時，它增加升幅。凸性與存續期一樣，可以由上下移動孳息率後的價格估算：`,
              `The convexity adjustment, ½ × convexity × (Δyield)², is always positive for an ordinary option-free bond, because a squared yield change is always positive: when yields rise it trims the loss, and when they fall it adds to the gain. Like duration, convexity can be estimated from prices after shifting the yield down and up:`],
        ['f', [`近似凸性 = (PV<sub>−</sub> + PV<sub>+</sub> − 2 × PV<sub>0</sub>) ÷ [(Δ孳息率)² × PV<sub>0</sub>]`, `ApproxCon = (PV<sub>−</sub> + PV<sub>+</sub> − 2 × PV<sub>0</sub>) ÷ [(ΔYield)² × PV<sub>0</sub>]`], `近似凸性`, `Approximate convexity`],
        ['ex', `例子：加入凸性調整`, `Example: adding the convexity adjustment`,
              `十年期、票面利率 5% 的債券，價格 100，修正存續期 7.722。孳息率各移 10 個基點後的價格是 100.7759 和 99.2316，近似凸性 = (100.7759 + 99.2316 − 200) ÷ (0.001² × 100) ≈ 75.0。孳息率上升 100 個基點：−7.722% + ½ × 75.0 × 0.01² = −7.722% + 0.375% = −7.347%，實際 −7.360%。孳息率下跌 100 個基點：+7.722% + 0.375% = +8.097%，實際 +8.111%。加入凸性後，誤差由約 0.36 個百分點縮小至約 0.01 個百分點。`,
              `A ten-year 5% bond priced at 100 has modified duration of 7.722. Its prices after 10 bp shifts are 100.7759 and 99.2316, so approximate convexity = (100.7759 + 99.2316 − 200) ÷ (0.001² × 100) ≈ 75.0. For a 100 bp rise: −7.722% + ½ × 75.0 × 0.01² = −7.722% + 0.375% = −7.347%, against an actual −7.360%. For a 100 bp fall: +7.722% + 0.375% = +8.097%, against an actual +8.111%. Adding convexity cuts the error from about 0.36 percentage points to about 0.01.`],
        ['w', 'durcvx', {}],
        ['p', `與金額存續期相似，金額凸性（money convexity）等於年化凸性乘以全價市值：ΔPV ≈ −金額存續期 × Δ孳息率 + ½ × 金額凸性 × (Δ孳息率)²。`,
              `Like money duration, money convexity equals annual convexity times the full-price market value: ΔPV ≈ −money duration × Δyield + ½ × money convexity × (Δyield)².`],
        ['key', `凸性量度價格與孳息率關係的彎曲程度：%ΔPV ≈ −修正存續期 × Δy + ½ × 凸性 × (Δy)²。一般債券的凸性調整為正，令孳息率上升時跌少一點、下跌時升多一點。近似凸性 = (PV<sub>−</sub> + PV<sub>+</sub> − 2PV<sub>0</sub>) ÷ [(Δy)² × PV<sub>0</sub>]。`,
                `Convexity measures the curvature of the price–yield relationship: %ΔPV ≈ −ModDur × Δy + ½ × convexity × (Δy)². For ordinary bonds the adjustment is positive, trimming losses when yields rise and adding to gains when they fall. Approximate convexity = (PV<sub>−</sub> + PV<sub>+</sub> − 2PV<sub>0</sub>) ÷ [(Δy)² × PV<sub>0</sub>].`]
      ]
    },
    {
      id: 'l2',
      title: [`影響凸性的因素`, `What drives convexity`],
      blocks: [
        ['ul', [`<b>年期越長，凸性越高</b>，而且增加得比存續期快：三十年期零息債券在 5% 孳息率下的凸性約 844，兩年期附息債券只有約 5。`,
                `<b>票面利率越低，凸性越高</b>。`,
                `<b>孳息率越低，凸性越高</b>。`,
                `<b>現金流越分散，凸性越高</b>：存續期相同時，現金流分佈在兩端的組合比集中在中間的組合凸性高。`],
               [`<b>Longer maturity, more convexity</b>, rising faster than duration: a thirty-year zero at a 5% yield has convexity of about 844, a two-year coupon bond only about 5.`,
                `<b>Lower coupon, more convexity</b>.`,
                `<b>Lower yield, more convexity</b>.`,
                `<b>More dispersed cash flows, more convexity</b>: for the same duration, a portfolio with cash flows at both ends has more convexity than one with cash flows bunched in the middle.`]],
        ['ex', `例子：子彈組合與槓鈴組合`, `Example: bullet versus barbell`,
              `子彈組合（bullet）：全部投資於十年期零息債券，在 5% 孳息率下修正存續期 9.52，凸性 99.8。槓鈴組合（barbell）：一半投資於兩年期零息債券（修正存續期 1.90，凸性 5.4），一半投資於十八年期零息債券（修正存續期 17.14，凸性 310.2）。槓鈴組合的修正存續期同樣是 9.52，凸性卻高達 157.8。孳息率大幅變動時，槓鈴組合表現較好：升得較多、跌得較少。`,
              `Bullet: everything in a ten-year zero, with modified duration of 9.52 and convexity of 99.8 at a 5% yield. Barbell: half in a two-year zero (modified duration 1.90, convexity 5.4) and half in an eighteen-year zero (modified duration 17.14, convexity 310.2). The barbell has the same 9.52 modified duration but convexity of 157.8. For large yield moves the barbell does better, gaining more and losing less.`],
        ['p', `對投資者來說，正凸性是有價值的：同樣的存續期，凸性較高的債券在孳息率上升時跌得較少，下跌時升得較多。因此在其他條件相同下，市場會給凸性較高的債券較高的價格，即較低的孳息率；投資者要用較低的孳息率「購買」凸性。如果孳息率波動很小，多付的代價未必值得。`,
              `Positive convexity is valuable to investors: for the same duration, a more convex bond falls less when yields rise and gains more when they fall. So, other things equal, the market prices more convex bonds higher, that is, at lower yields; investors "buy" convexity by accepting less yield. If yields barely move, the price paid may not be worth it.`],
        ['p', `可贖回債券是例外：孳息率很低時，價格受贖回價壓住，升幅有限，價格與孳息率的曲線向下彎曲，稱為負凸性（negative convexity），要用下一單元的有效凸性量度。`,
              `Callable bonds are the exception: when yields are low, the call price caps the price, gains are limited and the price–yield curve bends downward, which is called negative convexity and is measured with the effective convexity covered in the next module.`],
        ['key', `年期越長、票面利率越低、孳息率越低、現金流越分散，凸性越高。存續期相同時，槓鈴組合的凸性高於子彈組合。正凸性對投資者有利，所以凸性較高的債券孳息率較低。可贖回債券在低孳息率時有負凸性。`,
                `Longer maturity, lower coupon, lower yield and more dispersed cash flows all mean more convexity. For the same duration, a barbell is more convex than a bullet. Positive convexity helps investors, so more convex bonds yield less. Callable bonds show negative convexity at low yields.`]
      ]
    },
    {
      id: 'l3',
      title: [`組合的存續期和凸性`, `Portfolio duration and convexity`],
      blocks: [
        ['p', `計算組合存續期有兩種方法。理論上較正確的方法，是把組合所有現金流合起來，計算令現值等於組合市值的單一折現率（現金流孳息率），再以此計算存續期；但這方法難以處理內含期權，實務上很少用。常用的方法是以各債券的市值為權重，把個別債券的存續期加權平均。凸性亦可以用同樣方法計算。`,
              `There are two ways to compute portfolio duration. The more correct one in theory pools all the portfolio's cash flows, finds the single discount rate that equates their present value with the portfolio's value (the cash flow yield) and computes duration from it; it struggles with embedded options and is rarely used. The common approach takes the market-value-weighted average of the individual bonds' durations. Convexity can be computed the same way.`],
        ['f', [`組合存續期 = Σ w<sub>i</sub> × 存續期<sub>i</sub>；組合凸性 = Σ w<sub>i</sub> × 凸性<sub>i</sub>；w<sub>i</sub> 是市值權重`, `Portfolio duration = Σ w<sub>i</sub> × Duration<sub>i</sub>; portfolio convexity = Σ w<sub>i</sub> × Convexity<sub>i</sub>; w<sub>i</sub> are market-value weights`], `以市值加權平均計算組合的存續期和凸性`, `Portfolio duration and convexity as market-value-weighted averages`],
        ['ex', `例子：三隻債券的組合`, `Example: a three-bond portfolio`,
              `組合市值 1,000：兩年期政府債券 400（存續期 1.9，凸性 4.6）、七年期企業債券 350（存續期 6.1，凸性 45）、二十年期政府債券 250（存續期 14.2，凸性 260）。組合存續期 = 0.40 × 1.9 + 0.35 × 6.1 + 0.25 × 14.2 = 6.44；組合凸性 = 0.40 × 4.6 + 0.35 × 45 + 0.25 × 260 = 82.6。所有孳息率上升 100 個基點時，估計組合價值變動 = −6.44% + ½ × 82.6 × 0.01² ≈ −6.03%。`,
              `A portfolio worth 1,000 holds a two-year government bond worth 400 (duration 1.9, convexity 4.6), a seven-year corporate bond worth 350 (duration 6.1, convexity 45) and a twenty-year government bond worth 250 (duration 14.2, convexity 260). Portfolio duration = 0.40 × 1.9 + 0.35 × 6.1 + 0.25 × 14.2 = 6.44; portfolio convexity = 0.40 × 4.6 + 0.35 × 45 + 0.25 × 260 = 82.6. If all yields rise 100 bp, the estimated change in value = −6.44% + ½ × 82.6 × 0.01² ≈ −6.03%.`],
        ['w', 'portdur', {}],
        ['warn', `加權平均法隱含假設所有債券的孳息率同時平行移動相同幅度。現實中，孳息曲線經常變陡或變平，兩年期和二十年期的孳息率可以朝不同方向移動，企業債券的息差亦可能與政府債券孳息率反方向變動。這時組合存續期會低估或高估實際風險，需要用關鍵利率存續期等量度補充。`,
                 `The weighted-average approach assumes every bond's yield moves by the same amount at the same time, a parallel shift. In reality curves often steepen or flatten, two-year and twenty-year yields can move in opposite directions, and corporate spreads may move against government yields. Portfolio duration then under- or overstates the real risk and needs measures such as key rate durations alongside it.`],
        ['key', `組合存續期和凸性通常以市值加權平均計算，簡單易用，但假設孳息曲線平行移動。現金流孳息率方法理論上較正確，但難以處理內含期權。孳息曲線非平行移動時，要用關鍵利率存續期等量度補充。`,
                `Portfolio duration and convexity are usually market-value-weighted averages: simple, but they assume parallel curve shifts. The cash-flow-yield method is more correct in theory but struggles with embedded options. When curves move in non-parallel ways, measures such as key rate durations are needed.`]
      ]
    }
  ],
  quiz: [
    [`修正存續期 6，凸性 50，孳息率上升 150 個基點。估計價格變動多少？`, `Modified duration is 6 and convexity 50. Estimate the price change for a 150 bp rise in yield.`,
      [[`−9.56%`, `−9.56%`], [`−9.00%`, `−9.00%`], [`−8.44%`, `−8.44%`]], 2,
      `−6 × 1.5% + ½ × 50 × 0.015² = −9.00% + 0.56% = −8.44%。`, `−6 × 1.5% + ½ × 50 × 0.015² = −9.00% + 0.56% = −8.44%.`],
    [`價格 100；孳息率下跌 50 個基點時 102.10，上升 50 個基點時 97.98。近似凸性是多少？`, `The price is 100; it is 102.10 if the yield falls 50 bp and 97.98 if it rises 50 bp. What is the approximate convexity?`,
      [[`32`, `32`], [`3.2`, `3.2`], [`320`, `320`]], 0,
      `(102.10 + 97.98 − 200) ÷ (0.005² × 100) = 32。`, `(102.10 + 97.98 − 200) ÷ (0.005² × 100) = 32.`],
    [`對沒有期權的債券，凸性調整項在孳息率上升和下跌時是甚麼符號？`, `For an option-free bond, what is the sign of the convexity adjustment when yields rise and when they fall?`,
      [[`上升時正、下跌時負`, `Positive up, negative down`], [`兩種情況都是正數`, `Positive in both cases`], [`兩種情況都是負數`, `Negative in both cases`]], 1,
      `孳息率變動的平方一定是正數。`, `A squared yield change is always positive.`],
    [`存續期相同，哪種組合的凸性較高？`, `For the same duration, which portfolio has more convexity?`,
      [[`子彈組合`, `A bullet`], [`兩者相同`, `They are equal`], [`槓鈴組合`, `A barbell`]], 2,
      `槓鈴組合的現金流分佈在兩端，較分散。`, `A barbell spreads its cash flows to both ends.`],
    [`其他條件相同，以下哪隻債券的凸性最高？`, `Other things equal, which bond has the most convexity?`,
      [[`三十年期零息債券`, `A 30-year zero-coupon bond`], [`十年期、票面利率 5% 的債券`, `A 10-year bond with a 5% coupon`], [`兩年期、票面利率 5% 的債券`, `A 2-year bond with a 5% coupon`]], 0,
      `年期最長、票面利率最低。`, `It has the longest maturity and the lowest coupon.`],
    [`組合 60% 投資於存續期 4 的債券，40% 投資於存續期 9 的債券。組合存續期是多少？`, `A portfolio is 60% in a bond with duration 4 and 40% in one with duration 9. What is its duration?`,
      [[`6.5`, `6.5`], [`6.0`, `6.0`], [`13.0`, `13.0`]], 1,
      `0.6 × 4 + 0.4 × 9 = 6.0。`, `0.6 × 4 + 0.4 × 9 = 6.0.`],
    [`以市值加權平均計算組合存續期，主要假設是甚麼？`, `What is the main assumption behind a market-value-weighted portfolio duration?`,
      [[`債券全部持有至到期`, `All bonds are held to maturity`], [`票息以零利率再投資`, `Coupons are reinvested at zero`], [`所有孳息率平行移動`, `All yields shift in parallel`]], 2,
      `孳息曲線非平行移動時，這個量度會失準。`, `It misleads when the curve moves in a non-parallel way.`],
    [`在其他條件相同下，投資者為甚麼願意為較高的凸性接受較低的孳息率？`, `Why do investors accept a lower yield for more convexity, other things equal?`,
      [[`利率上升時跌得少、下跌時升得多`, `It loses less when rates rise and gains more when they fall`], [`凸性較高的債券沒有信用風險`, `High-convexity bonds carry no credit risk`], [`凸性較高的債券票息一定較高`, `High-convexity bonds always pay bigger coupons`]], 0,
      `正凸性對投資者有價值。`, `Positive convexity is valuable to investors.`]
  ],
  terms: [
    [`凸性`, `Convexity`, `價格對孳息率的二階敏感度，量度價格曲線的彎曲程度。`, `The second-order sensitivity of price to yield; the curvature of the price curve.`],
    [`凸性調整`, `Convexity adjustment`, `½ × 凸性 × (Δ孳息率)²，加在存續期估算上的修正項。`, `½ × convexity × (Δyield)², added to the duration estimate.`],
    [`近似凸性`, `Approximate convexity`, `由孳息率上下移動後的價格估算的凸性。`, `Convexity estimated from prices after shifting the yield down and up.`],
    [`金額凸性`, `Money convexity`, `年化凸性乘以全價市值。`, `Annual convexity times full-price market value.`],
    [`負凸性`, `Negative convexity`, `價格曲線向下彎曲，升幅受限，例如低孳息率時的可贖回債券。`, `A price curve bending down, capping gains, as with callable bonds at low yields.`],
    [`子彈組合`, `Bullet portfolio`, `現金流集中在某個年期附近的組合。`, `A portfolio with cash flows bunched around one maturity.`],
    [`槓鈴組合`, `Barbell portfolio`, `現金流分佈在短期和長期兩端的組合。`, `A portfolio with cash flows at the short and long ends.`],
    [`現金流孳息率`, `Cash flow yield`, `令組合所有現金流的現值等於其市值的折現率。`, `The rate equating the PV of all a portfolio's cash flows with its value.`],
    [`平行移動`, `Parallel shift`, `孳息曲線上所有年期的孳息率變動相同幅度。`, `Every yield on the curve moving by the same amount.`]
  ]
});
