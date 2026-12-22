/* CFA Level I · Fixed Income · LM13 — Curve-Based and Empirical Fixed-Income Risk Measures (original content) */
IF.addModule({
  id: 'fi13',
  intro: [
    `以孳息率為基礎的存續期和凸性有三個限制：不適用於現金流會隨利率改變的債券、假設孳息曲線平行移動，以及只看利率而忽略息差。本單元介紹以基準曲線計算的有效存續期和有效凸性、量度非平行移動的關鍵利率存續期、信用息差和流動性對價格的影響，以及實證存續期與分析存續期的分別。`,
    `Yield-based duration and convexity have three limits: they do not work for bonds whose cash flows change with rates, they assume parallel curve shifts, and they look only at rates while ignoring spreads. This module covers effective duration and convexity computed from the benchmark curve, key rate durations for non-parallel shifts, how credit spreads and liquidity affect prices, and the difference between empirical and analytical duration.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`有效存續期和有效凸性`, `Effective duration and effective convexity`],
      blocks: [
        ['p', `可贖回債券、可回售債券和按揭抵押證券的未來現金流會隨利率改變：利率下跌時，可贖回債券較可能被贖回，按揭借款人較可能提早還款。這些債券沒有固定的現金流，到期孳息率亦失去清晰的意義，所以不能用以孳息率為基礎的修正存續期。取而代之，是把整條基準曲線向上和向下平行移動，以定價模型（例如二項利率樹，並保持期權調整息差不變）重新估值，計算有效存續期和有效凸性。`,
              `Callable bonds, putable bonds and mortgage-backed securities have future cash flows that change with rates: when rates fall, callables are more likely to be called and mortgage borrowers more likely to prepay. Such bonds have no fixed cash flows and their yield to maturity loses a clear meaning, so yield-based modified duration does not apply. Instead, the whole benchmark curve is shifted up and down in parallel and the bond is revalued with a pricing model, such as a binomial interest rate tree holding the OAS constant, to get effective duration and effective convexity.`],
        ['f', [`有效存續期 = (PV<sub>−</sub> − PV<sub>+</sub>) ÷ (2 × Δ曲線 × PV<sub>0</sub>)；有效凸性 = (PV<sub>−</sub> + PV<sub>+</sub> − 2PV<sub>0</sub>) ÷ [(Δ曲線)² × PV<sub>0</sub>]`, `EffDur = (PV<sub>−</sub> − PV<sub>+</sub>) ÷ (2 × ΔCurve × PV<sub>0</sub>); EffCon = (PV<sub>−</sub> + PV<sub>+</sub> − 2PV<sub>0</sub>) ÷ [(ΔCurve)² × PV<sub>0</sub>]`], `Δ曲線是基準曲線的平行移動，不是債券本身孳息率的變動`, `ΔCurve is a parallel shift in the benchmark curve, not a change in the bond's own yield`],
        ['ex', `例子：一隻可贖回債券`, `Example: a callable bond`,
              `一隻可贖回債券價格 101.50。以模型把基準曲線下移 25 個基點，價格升至 103.36；上移 25 個基點，價格跌至 99.61。有效存續期 = (103.36 − 99.61) ÷ (2 × 0.0025 × 101.50) = 7.39；有效凸性 = (103.36 + 99.61 − 203.00) ÷ (0.0025² × 101.50) = −47.3。凸性是負數：曲線上移 100 個基點，估計價格變動 −7.39% − 0.24% = −7.63%；下移 100 個基點，只升 +7.39% − 0.24% = +7.15%。升幅小於跌幅，因為利率下跌時，債券越來越可能被贖回，價格受贖回價壓住。`,
              `A callable bond is priced at 101.50. Shifting the benchmark curve down 25 bp in the model raises the price to 103.36; shifting it up 25 bp cuts it to 99.61. Effective duration = (103.36 − 99.61) ÷ (2 × 0.0025 × 101.50) = 7.39; effective convexity = (103.36 + 99.61 − 203.00) ÷ (0.0025² × 101.50) = −47.3. Convexity is negative: a 100 bp upward shift gives an estimated −7.39% − 0.24% = −7.63%, while a 100 bp downward shift gives only +7.39% − 0.24% = +7.15%. Gains are smaller than losses because, as rates fall, a call becomes more likely and the call price caps the price.`],
        ['w', 'effdur', {}],
        ['tbl', {
          head: [[`債券`, `Bond`], [`有效存續期`, `Effective duration`], [`有效凸性`, `Effective convexity`]],
          rows: [
            [[`沒有期權的債券`, `Option-free bond`], [`約等於修正存續期`, `About equal to modified duration`], [`正數`, `Positive`]],
            [[`可贖回債券`, `Callable bond`], [`利率下跌時明顯縮短`, `Shortens markedly as rates fall`], [`低利率時為負數`, `Negative at low rates`]],
            [[`可回售債券`, `Putable bond`], [`利率上升時縮短，因為回售權較可能行使`, `Shortens as rates rise, since the put becomes likely`], [`正數，高利率時尤其大`, `Positive, especially large at high rates`]],
            [[`按揭抵押證券`, `Mortgage-backed security`], [`利率下跌時縮短（提早還款增加）`, `Shortens as rates fall (more prepayment)`], [`通常為負數`, `Usually negative`]]
          ]
        }],
        ['key', `現金流會隨利率改變的債券，要用有效存續期和有效凸性：以模型在基準曲線上下平行移動後重新定價。可贖回債券和按揭抵押證券在低利率時有負凸性，升幅小於跌幅；可回售債券的凸性較高。`,
                `Bonds whose cash flows change with rates need effective duration and convexity, found by repricing with a model after shifting the benchmark curve down and up. Callables and mortgage-backed securities have negative convexity at low rates, gaining less than they lose; putables have more convexity.`]
      ]
    },
    {
      id: 'l2',
      title: [`關鍵利率存續期`, `Key rate durations`],
      blocks: [
        ['p', `有效存續期假設整條曲線平行移動，但現實中曲線會變陡（長短期利差擴大）、變平（利差收窄）或扭曲。關鍵利率存續期（key rate duration，又稱 partial duration）量度只有某一個年期的利率變動、其他關鍵年期不變時，價值的百分比變動。把各個關鍵利率存續期加起來，約等於有效存續期。`,
              `Effective duration assumes the whole curve shifts in parallel, but in reality curves steepen (the long–short gap widens), flatten (it narrows) or twist. A key rate duration, also called a partial duration, measures the percentage change in value when the rate at one maturity moves and the other key rates stay put. The key rate durations add up to roughly the effective duration.`],
        ['f', [`%ΔPV ≈ −Σ 關鍵利率存續期<sub>k</sub> × Δr<sub>k</sub>`, `%ΔPV ≈ −Σ KeyRateDur<sub>k</sub> × Δr<sub>k</sub>`], `以關鍵利率存續期估算非平行移動的影響`, `Estimating the effect of a non-parallel shift with key rate durations`],
        ['ex', `例子：曲線變陡對組合的影響`, `Example: a steepening curve and a portfolio`,
              `一個組合的關鍵利率存續期：兩年 0.6、五年 1.4、十年 2.5、三十年 1.5，總和 6.0。曲線變陡：兩年期利率下跌 20 個基點、五年期下跌 5 個基點、十年期上升 10 個基點、三十年期上升 25 個基點。估計價值變動 = −[0.6 × (−0.20%) + 1.4 × (−0.05%) + 2.5 × 0.10% + 1.5 × 0.25%] = −0.44%。單看總存續期 6.0，無法知道損失主要來自長端。`,
              `A portfolio has key rate durations of 0.6 at two years, 1.4 at five, 2.5 at ten and 1.5 at thirty, totalling 6.0. The curve steepens: the two-year rate falls 20 bp, the five-year 5 bp, the ten-year rises 10 bp and the thirty-year 25 bp. Estimated change in value = −[0.6 × (−0.20%) + 1.4 × (−0.05%) + 2.5 × 0.10% + 1.5 × 0.25%] = −0.44%. The total duration of 6.0 alone would not reveal that the loss comes from the long end.`],
        ['p', `關鍵利率存續期的用途包括：找出組合在曲線哪一段承受最多風險；令組合在每個年期都與基準指數的風險相配，而不只是總存續期相同；以及按年期選擇對沖工具。`,
              `Key rate durations show where on the curve a portfolio carries most of its risk, let a manager match a benchmark index at every maturity rather than just in total duration, and guide the choice of hedging instruments by maturity.`],
        ['dev', `交易系統通常把 DV01 按年期分段（例如 3 個月、1、2、5、10、30 年）報告，即「分段 DV01」或關鍵利率 DV01，交易員再用相應年期的工具逐段對沖。各段加起來接近平行移動的 DV01，但不會完全相等，差異來自凸性和曲線插值方法：建構曲線時用哪種插值，會直接影響風險落在哪一段。`,
                `Trading systems usually report DV01 bucketed by tenor (say 3 months, 1, 2, 5, 10 and 30 years), known as bucketed or key rate DV01, and traders hedge each bucket with instruments of that tenor. The buckets add up to roughly the parallel DV01 but not exactly, because of convexity and the interpolation method: how the curve is built directly affects which bucket the risk lands in.`],
        ['key', `關鍵利率存續期量度某一年期利率變動、其他關鍵利率不變時的價值變動，總和約等於有效存續期。它可以估算曲線變陡、變平和扭曲的影響，找出風險集中在哪一段，並按年期對沖。`,
                `A key rate duration measures the change in value when one maturity's rate moves and the other key rates do not; together they sum to about the effective duration. They estimate the effect of steepening, flattening and twists, show where risk is concentrated, and guide hedging by maturity.`]
      ]
    },
    {
      id: 'l3',
      title: [`信用息差、流動性和實證存續期`, `Credit spreads, liquidity and empirical duration`],
      blocks: [
        ['p', `債券的到期孳息率 = 基準孳息率 + 息差，息差主要補償信用風險和流動性風險。發行人信用轉差或市場流動性收緊時，息差擴闊，即使基準孳息率不變，價格亦會下跌。息差變動對價格的影響，可以用與孳息率相同的公式估算。定息債券的息差存續期（spread duration）大約等於其修正存續期。`,
              `A bond's yield to maturity = benchmark yield + spread, and the spread mainly pays for credit and liquidity risk. When the issuer's credit weakens or liquidity tightens, the spread widens and the price falls even if the benchmark yield is unchanged. The price effect of a spread change can be estimated with the same formula as for yields. For a fixed-rate bond, spread duration is about equal to modified duration.`],
        ['f', [`%ΔPV ≈ −修正存續期 × Δ息差 + ½ × 凸性 × (Δ息差)²`, `%ΔPV ≈ −ModDur × ΔSpread + ½ × Convexity × (ΔSpread)²`], `息差變動對價格的影響`, `Price effect of a spread change`],
        ['ex', `例子：息差擴闊`, `Example: a widening spread`,
              `一隻七年期 BBB 級債券，修正存續期 5.9，凸性 42。市場憂慮發行人的盈利，息差擴闊 60 個基點，政府債券孳息率不變。估計價格變動 = −5.9 × 0.60% + ½ × 42 × 0.006² = −3.54% + 0.08% = −3.46%。`,
              `A seven-year BBB bond has modified duration of 5.9 and convexity of 42. Worries about the issuer's earnings widen its spread by 60 bp while government yields are unchanged. Estimated price change = −5.9 × 0.60% + ½ × 42 × 0.006² = −3.54% + 0.08% = −3.46%.`],
        ['p', `浮息票據是重要的例外：票息會隨參考利率重設，所以利率存續期很短；但報價息差固定，折現息差擴闊時，整段餘下年期的票息都「偏低」，所以息差存續期接近餘下年期。一隻五年期浮息票據的利率風險很小，信用息差風險卻與五年期定息債券相若。`,
              `FRNs are an important exception: the coupon resets with the reference rate, so interest rate duration is very short; but the quoted margin is fixed, so when the discount margin widens every remaining coupon is "too low", and spread duration is close to the remaining maturity. A five-year FRN carries little rate risk but credit spread risk similar to a five-year fixed-rate bond.`],
        ['p', `流動性亦影響價格。流動性較差的債券買賣差價較闊，投資者要求較高的息差作補償；市場受壓時，交易商減少持倉，差價急速擴闊，以買入價估值的持倉可能突然大跌。`,
              `Liquidity matters too. Less liquid bonds have wider bid–ask spreads, and investors demand a higher spread to compensate; in stressed markets dealers cut inventory and spreads widen sharply, so positions marked at the bid can drop suddenly.`],
        ['h3', `實證存續期與分析存續期`, `Empirical versus analytical duration`],
        ['p', `前面的存續期都以公式或模型計算，稱為分析存續期（analytical duration），隱含假設息差不變、只有基準孳息率移動。實證存續期（empirical duration）則以歷史數據，用迴歸估算債券價格對基準孳息率變動的實際反應。兩者對政府債券差不多；對信用債券，特別是高收益債券，實證存續期通常明顯較低。原因是政府債券孳息率上升往往伴隨經濟強勁，信用息差收窄，抵銷了部分跌幅；市場恐慌、資金湧向政府債券（flight to quality）時，政府債券孳息率下跌，信用息差卻擴闊。`,
              `The durations so far are computed from formulas or models and are called analytical duration; they implicitly assume spreads stay put and only the benchmark moves. Empirical duration instead uses historical data and regression to estimate how a bond's price actually responds to benchmark yield changes. The two are similar for government bonds, but for credit bonds, especially high yield, empirical duration is usually much lower. Rising government yields often come with a strong economy and narrowing credit spreads, offsetting part of the loss; in a panic, money floods into government bonds (a flight to quality), so government yields fall while credit spreads widen.`],
        ['tbl', {
          head: [[`債券類別（示意數字）`, `Bond type (illustrative)`], [`分析存續期`, `Analytical duration`], [`實證存續期`, `Empirical duration`]],
          rows: [
            [[`政府債券`, `Government bond`], '7.0', [`約 7.0`, `About 7.0`]],
            [[`投資級企業債券`, `Investment-grade corporate`], '7.0', [`約 6`, `About 6`]],
            [[`高收益債券`, `High-yield bond`], '4.5', [`約 2`, `About 2`]]
          ]
        }],
        ['key', `孳息率 = 基準孳息率 + 息差；息差變動的影響可以用 −修正存續期 × Δ息差 + ½ × 凸性 × (Δ息差)² 估算。浮息票據利率存續期短，但息差存續期接近餘下年期。信用債券的實證存續期通常低於分析存續期，因為信用息差與政府債券孳息率往往反方向移動。`,
                `Yield = benchmark yield + spread, and the effect of a spread change can be estimated with −ModDur × ΔSpread + ½ × Convexity × (ΔSpread)². FRNs have short rate duration but spread duration near their remaining maturity. Credit bonds usually have lower empirical than analytical duration, because spreads and government yields tend to move in opposite directions.`]
      ]
    }
  ],
  quiz: [
    [`為甚麼可贖回債券要用有效存續期，而不是修正存續期？`, `Why does a callable bond need effective rather than modified duration?`,
      [[`它的現金流會隨利率改變`, `Its cash flows change with rates`], [`可贖回債券沒有票息`, `Callable bonds pay no coupons`], [`可贖回債券不會到期`, `Callable bonds never mature`]], 0,
      `利率下跌時，債券較可能被贖回。`, `When rates fall, a call becomes more likely.`],
    [`價格 98.00；基準曲線下移 20 個基點時 99.80，上移 20 個基點時 96.30。有效存續期是多少？`, `The price is 98.00; it is 99.80 if the curve shifts down 20 bp and 96.30 if up 20 bp. What is the effective duration?`,
      [[`3.50`, `3.50`], [`8.93`, `8.93`], [`17.86`, `17.86`]], 1,
      `(99.80 − 96.30) ÷ (2 × 0.002 × 98) = 8.93。`, `(99.80 − 96.30) ÷ (2 × 0.002 × 98) = 8.93.`],
    [`利率很低時，可贖回債券的有效凸性通常怎樣？`, `When rates are very low, what is a callable bond's effective convexity usually like?`,
      [[`正數且很大`, `Large and positive`], [`等於零`, `Zero`], [`負數`, `Negative`]], 2,
      `贖回價壓住價格升幅。`, `The call price caps price gains.`],
    [`一隻債券所有關鍵利率存續期的總和約等於甚麼？`, `The key rate durations of a bond add up to roughly what?`,
      [[`有效存續期`, `Its effective duration`], [`麥考利存續期乘以 2`, `Twice its Macaulay duration`], [`零`, `Zero`]], 0,
      `平行移動相當於所有關鍵利率同時移動。`, `A parallel shift is all key rates moving together.`],
    [`關鍵利率存續期：兩年 1.0、十年 3.0。兩年期利率上升 10 個基點，十年期下跌 10 個基點。估計價值變動多少？`, `Key rate durations are 1.0 at two years and 3.0 at ten. The two-year rate rises 10 bp and the ten-year falls 10 bp. What is the estimated change in value?`,
      [[`−0.40%`, `−0.40%`], [`+0.20%`, `+0.20%`], [`0.00%`, `0.00%`]], 1,
      `−[1.0 × 0.10% + 3.0 × (−0.10%)] = +0.20%。`, `−[1.0 × 0.10% + 3.0 × (−0.10%)] = +0.20%.`],
    [`一隻五年期浮息票據每季重設票息。它的息差存續期大約是多少？`, `A five-year FRN resets quarterly. Roughly what is its spread duration?`,
      [[`約一季`, `About a quarter`], [`零`, `Zero`], [`接近五年`, `Close to five years`]], 2,
      `報價息差固定，整段餘下年期都受息差變動影響。`, `The quoted margin is fixed, so the whole remaining life is exposed.`],
    [`修正存續期 6，息差擴闊 50 個基點，基準孳息率不變。不計凸性，估計價格變動多少？`, `Modified duration is 6 and the spread widens 50 bp with the benchmark unchanged. Ignoring convexity, what is the estimated price change?`,
      [[`−3.0%`, `−3.0%`], [`−0.3%`, `−0.3%`], [`−6.0%`, `−6.0%`]], 0,
      `−6 × 0.50% = −3.0%。`, `−6 × 0.50% = −3.0%.`],
    [`高收益債券的實證存續期通常低於分析存續期，主要原因是甚麼？`, `Why is a high-yield bond's empirical duration usually below its analytical duration?`,
      [[`高收益債券完全沒有利率風險`, `High-yield bonds carry no interest rate risk at all`], [`政府孳息率上升時息差往往收窄`, `Spreads tend to narrow as government yields rise`], [`高收益債券的票息比政府債券低`, `High-yield bonds pay lower coupons than governments`]], 1,
      `息差與政府債券孳息率往往反方向移動，抵銷部分影響。`, `Spreads and government yields often move oppositely, offsetting part of the effect.`]
  ],
  terms: [
    [`有效存續期`, `Effective duration`, `基準曲線平行移動時的價格敏感度，適用於現金流會改變的債券。`, `Price sensitivity to a parallel benchmark curve shift, for bonds with changing cash flows.`],
    [`有效凸性`, `Effective convexity`, `以基準曲線移動計算的凸性。`, `Convexity computed from benchmark curve shifts.`],
    [`基準曲線`, `Benchmark yield curve`, `計算有效存續期時移動的政府或掉期曲線。`, `The government or swap curve shifted to compute effective duration.`],
    [`關鍵利率存續期`, `Key rate duration`, `只有某一年期利率變動時的價值敏感度。`, `Sensitivity of value to a change in one maturity's rate.`],
    [`曲線變陡`, `Curve steepening`, `長短期利率差距擴大。`, `The gap between long and short rates widening.`],
    [`息差存續期`, `Spread duration`, `價格對息差變動的敏感度。`, `Price sensitivity to a change in spread.`],
    [`分析存續期`, `Analytical duration`, `以公式或模型計算的存續期。`, `Duration computed from formulas or models.`],
    [`實證存續期`, `Empirical duration`, `以歷史數據迴歸估算的存續期。`, `Duration estimated by regression on historical data.`],
    [`避險需求`, `Flight to quality`, `市場恐慌時資金湧向政府債券等安全資產。`, `Money rushing into safe assets such as government bonds in a panic.`]
  ]
});
