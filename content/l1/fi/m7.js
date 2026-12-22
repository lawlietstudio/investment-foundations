/* CFA Level I · Fixed Income · LM7 — Yield and Yield Spread Measures for Fixed-Rate Bonds (original content) */
IF.addModule({
  id: 'fi7',
  intro: [
    `孳息率是比較債券最常用的工具，但不同債券的付息頻率、條款和基準都不同，直接比較數字很容易出錯。本單元說明怎樣把不同複利頻率的孳息率換算到同一基礎，介紹當期孳息率、簡單孳息率、贖回孳息率和最差孳息率等量度，再解釋 G 息差、I 息差、Z 息差和期權調整息差。`,
    `Yields are the most common way to compare bonds, but bonds differ in payment frequency, terms and benchmark, so comparing raw numbers is easy to get wrong. This module shows how to restate yields with different compounding on the same basis, covers current yield, simple yield, yield-to-call and yield-to-worst, then explains the G-spread, I-spread, Z-spread and option-adjusted spread.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`不同複利頻率的孳息率`, `Yields with different compounding`],
      blocks: [
        ['p', `債券的到期孳息率通常按其付息頻率（periodicity）報價：每半年付息的債券，報價孳息率是每期孳息率乘以 2。這種年利率沒有反映一年內的複利，所以付息頻率不同的債券，報價孳息率不能直接比較。比較前，要先把它們換算為相同的複利頻率，或換算為每年複利一次的實際年孳息率（effective annual yield）。`,
              `A bond's yield to maturity is usually quoted for its payment frequency, or periodicity: for a semi-annual bond, the quoted yield is the periodic yield times 2. Such an annual rate ignores compounding within the year, so quoted yields of bonds with different periodicities cannot be compared directly. They must first be restated for the same compounding frequency, or as an effective annual yield compounded once a year.`],
        ['f', [`(1 + APR<sub>m</sub> ÷ m)<sup>m</sup> = (1 + APR<sub>n</sub> ÷ n)<sup>n</sup>；實際年孳息率 = (1 + APR<sub>m</sub> ÷ m)<sup>m</sup> − 1`, `(1 + APR<sub>m</sub> ÷ m)<sup>m</sup> = (1 + APR<sub>n</sub> ÷ n)<sup>n</sup>; effective annual yield = (1 + APR<sub>m</sub> ÷ m)<sup>m</sup> − 1`], `把每年複利 m 次的年利率換算為每年複利 n 次`, `Restating an annual rate compounded m times a year for n times a year`],
        ['ex', `例子：比較兩隻付息頻率不同的債券`, `Example: comparing bonds with different payment frequencies`,
              `債券甲每年付息，孳息率 5.00%；債券乙每半年付息，報價孳息率 4.95%。把乙換算為每年複利一次：(1 + 0.0495 ÷ 2)² − 1 = 5.01%。乙的報價數字較低，但按相同基礎比較，乙的孳息率其實較高。同樣地，每半年複利的 6% 相當於實際年孳息率 6.09%，或每季複利的 5.96%。`,
              `Bond A pays yearly and yields 5.00%; bond B pays semi-annually and is quoted at 4.95%. Restating B for annual compounding: (1 + 0.0495 ÷ 2)² − 1 = 5.01%. B's quoted number is lower, yet on the same basis B actually yields more. Likewise, 6% compounded semi-annually equals an effective annual yield of 6.09%, or 5.96% compounded quarterly.`],
        ['w', 'yconv', {}],
        ['p', `孳息率的計算還有其他慣例。街頭慣例（street convention）假設現金流在預定日期支付；如果付款日遇上周末或假期而延後，按實際付款日計算的真實孳息率（true yield）會略低。另外，按 30/360 計算的企業債券孳息率，有時要換算為按實際／實際計算的政府等值孳息率（government equivalent yield），才能與政府債券比較並計算息差。`,
              `Other conventions matter too. The street convention assumes cash flows arrive on their scheduled dates; when a payment date falls on a weekend or holiday and is delayed, the true yield, based on actual payment dates, is slightly lower. A corporate yield computed on 30/360 is also sometimes restated on actual/actual as a government equivalent yield, so it can be compared with government bonds and a spread computed.`],
        ['key', `報價孳息率按債券的付息頻率計算，比較前要以 (1 + APR<sub>m</sub> ÷ m)<sup>m</sup> = (1 + APR<sub>n</sub> ÷ n)<sup>n</sup> 換算到相同複利頻率。複利越頻密，達到相同實際年孳息率所需的報價年利率越低。`,
                `Quoted yields follow each bond's payment frequency and must be put on the same compounding basis with (1 + APR<sub>m</sub> ÷ m)<sup>m</sup> = (1 + APR<sub>n</sub> ÷ n)<sup>n</sup> before comparing. The more often interest compounds, the lower the quoted rate needed for the same effective annual yield.`]
      ]
    },
    {
      id: 'l2',
      title: [`其他孳息率量度`, `Other yield measures`],
      blocks: [
        ['ul', [`<b>當期孳息率</b>（current yield）= 每年票息 ÷ 淨價。只計算票息收入，忽略到期時的資本收益或損失，以及票息的再投資。`,
                `<b>簡單孳息率</b>（simple yield）=（每年票息 ± 折讓或溢價按直線攤分的每年金額）÷ 淨價。比當期孳息率多考慮了價格移向面值的部分，日本市場常用。`,
                `<b>贖回孳息率</b>（yield-to-call）：假設債券在某個贖回日按贖回價被贖回，令現金流現值等於價格的孳息率。每個贖回日都有一個贖回孳息率。`,
                `<b>最差孳息率</b>（yield-to-worst）：到期孳息率和所有贖回孳息率中最低的一個，即發行人作出對投資者最不利的決定時的孳息率。`,
                `<b>期權調整孳息率</b>（option-adjusted yield）：把價格加回內含期權的價值，計算一隻相同但沒有期權的債券的孳息率。可贖回債券的期權調整孳息率低於其到期孳息率，因為部分孳息率只是贖回權的補償。`],
               [`<b>Current yield</b> = annual coupon ÷ flat price. It counts only coupon income, ignoring any capital gain or loss at maturity and the reinvestment of coupons.`,
                `<b>Simple yield</b> = (annual coupon ± straight-line amortisation of the discount or premium) ÷ flat price. It adds the move toward par that current yield ignores, and is common in Japan.`,
                `<b>Yield-to-call</b>: the yield that makes the cash flows' present value equal the price, assuming the bond is called at the call price on a given call date. Each call date has its own yield-to-call.`,
                `<b>Yield-to-worst</b>: the lowest of the yield to maturity and all yields-to-call, the yield if the issuer does what is worst for the investor.`,
                `<b>Option-adjusted yield</b>: add the value of the embedded option back to the price and compute the yield of the same bond without the option. For a callable bond it is below the yield to maturity, because part of that yield only pays for the call.`]],
        ['ex', `例子：一隻可贖回債券的各種孳息率`, `Example: the yields of a callable bond`,
              `一隻六年期債券，票面利率 6%，每年付息，淨價 104。發行人可以在第三年按 102、第四年按 101、第五年按 100 贖回。當期孳息率 = 6 ÷ 104 = 5.77%；簡單孳息率 = (6 − 4 ÷ 6) ÷ 104 = 5.13%；到期孳息率 = 5.21%。三個贖回孳息率分別是 5.16%、5.10% 和 5.07%，所以最差孳息率是 5.07%（假設第五年按面值贖回）。債券以溢價交易，發行人很可能在利率下跌後提早贖回，投資者應以最差孳息率作保守估計。`,
              `A six-year bond has a 6% annual coupon and a flat price of 104. The issuer may call it at 102 in year 3, 101 in year 4 and 100 in year 5. Current yield = 6 ÷ 104 = 5.77%; simple yield = (6 − 4 ÷ 6) ÷ 104 = 5.13%; yield to maturity = 5.21%. The three yields-to-call are 5.16%, 5.10% and 5.07%, so the yield-to-worst is 5.07%, assuming a call at par in year 5. The bond trades at a premium and the issuer is likely to call if rates fall, so investors should use the yield-to-worst as a conservative estimate.`],
        ['w', 'ytw', {}],
        ['key', `當期孳息率只看票息；簡單孳息率加上折讓或溢價的直線攤分。可贖回債券要計算每個贖回日的贖回孳息率，最差孳息率是其中與到期孳息率相比最低的一個。期權調整孳息率扣除了期權的影響，可贖回債券的期權調整孳息率低於到期孳息率。`,
                `Current yield looks only at the coupon; simple yield adds straight-line amortisation of the discount or premium. A callable bond has a yield-to-call for each call date, and the yield-to-worst is the lowest of these and the yield to maturity. Option-adjusted yield strips out the option; for a callable bond it is below the yield to maturity.`]
      ]
    },
    {
      id: 'l3',
      title: [`孳息息差`, `Yield spreads`],
      blocks: [
        ['p', `債券的孳息率可以拆成兩部分：基準孳息率加息差。基準孳息率反映影響所有債券的宏觀因素，例如預期通脹和實質利率；息差則反映個別債券的因素，例如信用風險、流動性、稅務和內含期權。所以息差是比較不同債券的信用和流動性補償時更有用的量度。`,
              `A bond's yield splits into a benchmark yield plus a spread. The benchmark reflects macro factors that affect all bonds, such as expected inflation and the real rate; the spread reflects factors specific to the bond, such as credit risk, liquidity, taxes and embedded options. That makes the spread the more useful measure when comparing the credit and liquidity compensation of different bonds.`],
        ['tbl', {
          head: [[`息差`, `Spread`], [`基準`, `Benchmark`], [`說明`, `Notes`]],
          rows: [
            [[`G 息差`, `G-spread`], [`政府債券孳息率`, `Government bond yield`], [`年期不吻合時，以兩隻政府債券的孳息率插值`, `Interpolate between two government yields if maturities differ`]],
            [[`I 息差`, `I-spread`], [`相同年期的掉期利率`, `Swap rate of the same maturity`], [`金融機構和使用衍生工具的投資者常用`, `Popular with financial institutions and derivatives users`]],
            [[`Z 息差`, `Z-spread`], [`政府即期利率曲線`, `Government spot curve`], [`加到每個即期利率上的固定息差，令現金流現值等於價格`, `A constant spread added to every spot rate so the PV equals the price`]],
            [[`期權調整息差`, `Option-adjusted spread`], [`政府即期利率曲線`, `Government spot curve`], [`Z 息差減去內含期權的價值（以基點計）`, `Z-spread minus the embedded option's value in basis points`]]
          ]
        }],
        ['ex', `例子：G 息差和 I 息差`, `Example: G-spread and I-spread`,
              `一隻四年期企業債券的孳息率是 5.10%。三年期政府債券孳息率 3.6%，五年期 4.0%，插值得出四年期 3.8%，所以 G 息差是 5.10% − 3.80% = 130 個基點。四年期掉期利率 4.2%，I 息差是 5.10% − 4.20% = 90 個基點。兩個息差不同，是因為掉期利率本身已包含一些銀行體系的信用和流動性因素，通常高於政府債券孳息率。`,
              `A four-year corporate bond yields 5.10%. Government bonds yield 3.6% at three years and 4.0% at five, so the interpolated four-year yield is 3.8% and the G-spread is 5.10% − 3.80% = 130 bp. The four-year swap rate is 4.2%, so the I-spread is 5.10% − 4.20% = 90 bp. The two differ because swap rates already carry some banking-system credit and liquidity factors and usually sit above government yields.`],
        ['w', 'gspread', {}],
        ['h3', `Z 息差和期權調整息差`, `Z-spread and option-adjusted spread`],
        ['p', `G 息差只把一個孳息率與另一個孳息率比較，隱含假設所有現金流都以同一利率折現。Z 息差（zero-volatility spread）更精確：它是加到政府即期利率曲線上每一點的固定息差，令債券每筆現金流按「即期利率 + Z」折現後的總和等於價格。例如三年期即期利率分別為 3.0%、3.5% 和 4.0%，一隻三年期、票面利率 5% 的企業債券在 Z 息差 100 個基點時，價格 = 5 ÷ 1.04 + 5 ÷ 1.045² + 105 ÷ 1.05³ = 100.09。`,
              `The G-spread compares one yield with another, implicitly assuming every cash flow is discounted at one rate. The Z-spread (zero-volatility spread) is more precise: it is the constant spread added to each point on the government spot curve so that the bond's cash flows, each discounted at spot rate plus Z, sum to the price. With spot rates of 3.0%, 3.5% and 4.0% for one to three years, a three-year 5% corporate bond at a Z-spread of 100 bp is priced at 5 ÷ 1.04 + 5 ÷ 1.045² + 105 ÷ 1.05³ = 100.09.`],
        ['p', `可贖回債券的 Z 息差包括了投資者因為賣出贖回權而得到的補償，所以會誇大信用和流動性的補償。期權調整息差（option-adjusted spread，OAS）以利率模型扣除期權的價值：OAS = Z 息差 − 期權成本。例如 Z 息差 180 個基點、期權成本 40 個基點，OAS 就是 140 個基點。比較可贖回和不可贖回債券時，應比較 OAS。`,
              `A callable bond's Z-spread includes the compensation investors get for selling the call, so it overstates the credit and liquidity compensation. The option-adjusted spread (OAS) uses an interest rate model to remove the option's value: OAS = Z-spread − option cost. With a Z-spread of 180 bp and an option cost of 40 bp, for example, the OAS is 140 bp. When comparing callable and non-callable bonds, compare their OASs.`],
        ['ca', `加拿大的企業債券通常以加拿大政府基準債券加息差報價，例如「政府債券加 120 個基點」。CDOR 停止公佈後，加元掉期曲線改以 CORRA 隔夜指數掉期為基礎，計算加元債券的 I 息差時亦以此為基準。`,
               `Canadian corporate bonds are usually quoted as a spread over a Government of Canada benchmark, such as "Canadas plus 120 bp". Since CDOR ended, the Canadian-dollar swap curve has been based on CORRA overnight index swaps, which now serve as the benchmark for I-spreads on Canadian-dollar bonds.`],
        ['key', `孳息率 = 基準孳息率 + 息差。G 息差以政府債券為基準，I 息差以掉期利率為基準，Z 息差是加到整條政府即期曲線上的固定息差，OAS 是扣除內含期權價值後的 Z 息差。比較有期權和沒有期權的債券時，應看 OAS。`,
                `Yield = benchmark yield + spread. The G-spread uses government bonds as the benchmark, the I-spread uses swap rates, the Z-spread is a constant spread over the whole government spot curve, and the OAS is the Z-spread after removing the embedded option's value. Compare bonds with and without options on their OASs.`]
      ]
    }
  ],
  quiz: [
    [`每半年複利、報價 8% 的年利率，相當於多少實際年孳息率？`, `An 8% annual rate compounded semi-annually equals what effective annual yield?`,
      [[`8.00%`, `8.00%`], [`8.24%`, `8.24%`], [`8.16%`, `8.16%`]], 2,
      `(1 + 0.08 ÷ 2)² − 1 = 8.16%。`, `(1 + 0.08 ÷ 2)² − 1 = 8.16%.`],
    [`債券甲每年付息，孳息率 5.00%；債券乙每半年付息，報價孳息率 4.95%。按相同基礎，哪隻孳息率較高？`, `Bond A pays yearly and yields 5.00%; bond B pays semi-annually and is quoted at 4.95%. On the same basis, which yields more?`,
      [[`債券甲`, `Bond A`], [`債券乙`, `Bond B`], [`兩者相同`, `They are equal`]], 1,
      `乙換算為每年複利一次是 5.01%。`, `Restated annually, B yields 5.01%.`],
    [`一隻債券票面利率 5%，淨價 95。當期孳息率是多少？`, `A bond has a 5% coupon and a flat price of 95. What is its current yield?`,
      [[`5.26%`, `5.26%`], [`5.00%`, `5.00%`], [`4.75%`, `4.75%`]], 0,
      `5 ÷ 95 = 5.26%。`, `5 ÷ 95 = 5.26%.`],
    [`最差孳息率是指甚麼？`, `What is the yield-to-worst?`,
      [[`到期孳息率和各贖回孳息率中最高的`, `The highest of YTM and every yield-to-call`], [`到期孳息率和各贖回孳息率的平均數`, `The average of YTM and the yields-to-call`], [`到期孳息率和各贖回孳息率中最低的`, `The lowest of YTM and every yield-to-call`]], 2,
      `即發行人作出對投資者最不利決定時的孳息率。`, `It is the yield if the issuer acts worst for the investor.`],
    [`企業債券孳息率 4.85%，插值得出的相同年期政府債券孳息率 3.60%。G 息差是多少？`, `A corporate bond yields 4.85% and the interpolated government yield for its maturity is 3.60%. What is the G-spread?`,
      [[`85 bp`, `85 bp`], [`125 bp`, `125 bp`], [`485 bp`, `485 bp`]], 1,
      `4.85% − 3.60% = 1.25% = 125 個基點。`, `4.85% − 3.60% = 1.25% = 125 bp.`],
    [`I 息差以甚麼作基準？`, `What is the benchmark for the I-spread?`,
      [[`相同年期的掉期利率`, `The swap rate of the same maturity`], [`政府債券的即期利率`, `Government spot rates`], [`中央銀行的政策利率`, `The central bank's policy rate`]], 0,
      `G 息差才以政府債券孳息率為基準。`, `The G-spread is the one based on government yields.`],
    [`Z 息差是甚麼？`, `What is the Z-spread?`,
      [[`公司債券與政府債券的孳息率差`, `The corporate yield minus a government yield`], [`加到每個即期利率上的固定息差`, `A constant spread added to every spot rate`], [`扣除期權價值後的息差`, `The spread after removing option value`]], 1,
      `令現金流按「即期利率 + Z」折現的總和等於價格。`, `It makes cash flows discounted at spot plus Z sum to the price.`],
    [`一隻可贖回債券的 Z 息差是 175 個基點，期權成本 35 個基點。OAS 是多少？`, `A callable bond has a Z-spread of 175 bp and an option cost of 35 bp. What is its OAS?`,
      [[`210 bp`, `210 bp`], [`175 bp`, `175 bp`], [`140 bp`, `140 bp`]], 2,
      `OAS = 175 − 35 = 140 個基點。`, `OAS = 175 − 35 = 140 bp.`]
  ],
  terms: [
    [`付息頻率`, `Periodicity`, `債券每年付息的次數，亦是報價孳息率的複利基礎。`, `Coupon payments per year; the compounding basis of the quoted yield.`],
    [`實際年孳息率`, `Effective annual yield`, `每年複利一次的孳息率。`, `A yield compounded once a year.`],
    [`街頭慣例`, `Street convention`, `假設現金流在預定日期支付的孳息率計法。`, `Yield assuming cash flows arrive on scheduled dates.`],
    [`真實孳息率`, `True yield`, `按實際付款日計算的孳息率。`, `Yield based on actual payment dates.`],
    [`當期孳息率`, `Current yield`, `每年票息除以淨價。`, `Annual coupon divided by the flat price.`],
    [`簡單孳息率`, `Simple yield`, `票息加減折讓或溢價的直線攤分，再除以淨價。`, `Coupon plus or minus straight-line discount or premium, over the flat price.`],
    [`贖回孳息率`, `Yield-to-call`, `假設在某贖回日按贖回價被贖回的孳息率。`, `The yield assuming a call on a given date at the call price.`],
    [`最差孳息率`, `Yield-to-worst`, `到期孳息率和各贖回孳息率中最低的一個。`, `The lowest of the yield to maturity and the yields-to-call.`],
    [`期權調整孳息率`, `Option-adjusted yield`, `扣除內含期權影響後的孳息率。`, `The yield after removing the embedded option's effect.`],
    [`基準孳息率`, `Benchmark yield`, `反映宏觀因素、作為比較基礎的孳息率。`, `The yield reflecting macro factors, used as the reference.`],
    [`G 息差`, `G-spread`, `債券孳息率與政府債券孳息率之差。`, `A bond's yield minus a government bond yield.`],
    [`I 息差`, `I-spread`, `債券孳息率與相同年期掉期利率之差。`, `A bond's yield minus the swap rate of the same maturity.`],
    [`Z 息差`, `Z-spread`, `加到政府即期曲線每一點的固定息差。`, `A constant spread over every point of the government spot curve.`],
    [`期權調整息差`, `Option-adjusted spread (OAS)`, `Z 息差減去內含期權的價值。`, `The Z-spread minus the embedded option's value.`]
  ]
});
