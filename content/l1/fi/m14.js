/* CFA Level I · Fixed Income · LM14 — Credit Risk (original content) */
IF.addModule({
  id: 'fi14',
  intro: [
    `信貸風險是借款人未能按時足額償還利息和本金而帶來損失的風險。本單元說明信貸風險的組成部分：違約概率和違約損失率，介紹信用評級的用途和局限，再分析宏觀、市場和發行人個別因素怎樣影響信用息差的水平和波動。`,
    `Credit risk is the risk of loss because a borrower fails to pay interest and principal in full and on time. This module explains its components, the probability of default and the loss given default, covers the uses and limits of credit ratings, then analyses how macroeconomic, market and issuer-specific factors drive the level and volatility of credit spreads.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`信貸風險的組成部分`, `The components of credit risk`],
      blocks: [
        ['p', `信貸風險可以拆成兩部分。違約概率（probability of default，POD）是借款人在某段期間內未能履行付款責任的可能性。違約損失率（loss given default，LGD）是違約時損失的比例，等於 1 減回收率（recovery rate）。兩者相乘得出預期損失（expected loss），再乘以違約時的風險承擔額，就是預期損失的金額。`,
              `Credit risk splits into two parts. The probability of default (POD) is the chance that the borrower misses its payment obligations over a period. The loss given default (LGD) is the share lost if default happens, equal to 1 minus the recovery rate. Multiplying the two gives the expected loss, and multiplying by the exposure at default gives the expected loss in money.`],
        ['f', [`預期損失 = 違約概率 × 違約損失率；違約損失率 = 1 − 回收率；息差 ≈ 違約概率 × 違約損失率`, `Expected loss = POD × LGD; LGD = 1 − recovery rate; spread ≈ POD × LGD`], `信貸風險的基本關係（息差的關係是簡化的近似）`, `Basic credit risk relationships (the spread relation is a simplified approximation)`],
        ['ex', `例子：預期損失和所需息差`, `Example: expected loss and the spread needed`,
              `投資者持有 1,000,000 元某企業債券，每年違約概率 2%，預計回收率 40%。違約損失率 = 60%；每年預期損失 = 2% × 60% = 1.2%，即 12,000 元。如果只為補償預期損失，息差約需 120 個基點。實際的息差通常高於這個數字，因為投資者還要求補償損失的不確定性、流動性風險和承擔風險的溢價。`,
              `An investor holds 1,000,000 of a corporate bond with a 2% annual probability of default and an expected recovery rate of 40%. LGD = 60%; the annual expected loss = 2% × 60% = 1.2%, or 12,000. To cover expected loss alone, the spread would need to be about 120 bp. Actual spreads are usually higher, because investors also want paying for uncertainty about losses, liquidity risk and a premium for bearing risk.`],
        ['w', 'eloss', {}],
        ['p', `違約不是唯一的信貸風險來源。信用遷移風險（credit migration risk，又稱降級風險）是發行人信用評級被下調、息差擴闊而令價格下跌的風險；即使最後沒有違約，持有人亦可能在出售時蒙受損失。息差風險（spread risk）則泛指整體信用息差變動帶來的價格風險。`,
              `Default is not the only source of credit risk. Credit migration risk, or downgrade risk, is the risk that a downgrade widens the spread and cuts the price; holders may lose on a sale even if the issuer never defaults. Spread risk refers more broadly to price risk from changes in credit spreads in general.`],
        ['key', `信貸風險由違約概率和違約損失率組成：預期損失 = POD × LGD，LGD = 1 − 回收率。息差至少要補償預期損失，實際上還包括不確定性、流動性和風險溢價。降級和息差擴闊亦會帶來損失。`,
                `Credit risk combines the probability of default and the loss given default: expected loss = POD × LGD, with LGD = 1 − recovery rate. The spread must cover at least the expected loss and in practice also uncertainty, liquidity and a risk premium. Downgrades and widening spreads cause losses too.`]
      ]
    },
    {
      id: 'l2',
      title: [`信用評級的用途和局限`, `Uses and limits of credit ratings`],
      blocks: [
        ['p', `信用評級機構以字母等級評估發行人和個別債券的信貸風險。主要機構包括標普（S&amp;P）、穆迪（Moody's）和惠譽（Fitch），在加拿大，DBRS Morningstar 亦十分重要。評級可以針對發行人整體（發行人評級），亦可以針對個別債券（債券評級）：同一發行人的有抵押債券可能比發行人評級高一兩級，次級債券則低一兩級，這種按償還次序和回收前景的調整稱為下調級數（notching）。`,
              `Credit rating agencies grade the credit risk of issuers and individual bonds with letter ratings. The main agencies are S&amp;P, Moody's and Fitch, and in Canada DBRS Morningstar matters a great deal too. A rating may cover the issuer as a whole (an issuer rating) or a specific bond (an issue rating): an issuer's secured bonds may be rated a notch or two above the issuer rating and its subordinated bonds a notch or two below, an adjustment for ranking and recovery prospects called notching.`],
        ['tbl', {
          head: [[`類別`, `Category`], [`標普、惠譽、DBRS`, `S&amp;P, Fitch, DBRS`], [`穆迪`, `Moody's`]],
          rows: [
            [[`投資級：最高質素`, `Investment grade: highest quality`], 'AAA', 'Aaa'],
            [[`投資級：高質素`, `Investment grade: high quality`], 'AA', 'Aa'],
            [[`投資級：中上`, `Investment grade: upper medium`], 'A', 'A'],
            [[`投資級：中下`, `Investment grade: lower medium`], 'BBB', 'Baa'],
            [[`高收益級：投機性`, `High yield: speculative`], 'BB', 'Ba'],
            [[`高收益級：高度投機性`, `High yield: highly speculative`], 'B', 'B'],
            [[`高收益級：風險重大`, `High yield: substantial risk`], 'CCC', 'Caa'],
            [[`接近違約或已違約`, `Near or in default`], 'CC, C, D', 'Ca, C']
          ]
        }],
        ['p', `評級機構亦會公佈評級展望（outlook，正面、穩定或負面），表示未來一兩年評級可能的方向；被列入觀察名單（watch 或 review）則表示短期內可能有評級行動。`,
              `Agencies also publish outlooks (positive, stable or negative) showing where a rating may head over the next year or two; being placed on watch or review signals possible rating action in the near term.`],
        ['ul', [`<b>用途</b>：提供標準化、易於比較的信用量度；監管規則和投資授權廣泛以評級劃線，例如只可持有投資級債券；減低投資者自行分析每個發行人的成本。`,
                `<b>局限一：評級會改變</b>。今天的 A 級，幾年後可能變成 BBB 或更低。`,
                `<b>局限二：評級往往落後於市場</b>。債券價格和息差通常比評級行動更早反映信用轉差。`,
                `<b>局限三：評級機構會出錯</b>。金融危機前，大量獲 AAA 評級的結構性產品最終出現巨額損失。`,
                `<b>局限四：部分風險難以評估</b>，例如訴訟、天災、併購和槓桿收購。`,
                `<b>局限五：利益衝突</b>。大部分評級由發行人付費，評級機構有討好發行人的誘因。`],
               [`<b>Uses</b>: standardised, easily compared measures of credit; regulations and mandates widely draw lines by rating, such as holding only investment grade; and lower costs for investors who would otherwise analyse every issuer themselves.`,
                `<b>Limit one: ratings change</b>. Today's A may be BBB or lower in a few years.`,
                `<b>Limit two: ratings tend to lag the market</b>. Bond prices and spreads usually reflect weakening credit before rating actions do.`,
                `<b>Limit three: agencies make mistakes</b>. Before the financial crisis, many AAA-rated structured products went on to suffer huge losses.`,
                `<b>Limit four: some risks are hard to assess</b>, such as litigation, natural disasters, mergers and leveraged buyouts.`,
                `<b>Limit five: conflicts of interest</b>. Most ratings are paid for by issuers, giving agencies a reason to please them.`]],
        ['ex', `例子：降級的代價`, `Example: the cost of a downgrade`,
              `一隻 A 級債券的修正存續期是 7，息差 100 個基點。發行人被降至 BBB 級，息差擴闊至 160 個基點。即使沒有違約，價格亦約下跌 7 × 0.60% = 4.2%。`,
              `An A-rated bond has modified duration of 7 and a 100 bp spread. The issuer is cut to BBB and the spread widens to 160 bp. Even with no default, the price falls by about 7 × 0.60% = 4.2%.`],
        ['ca', `DBRS Morningstar 源自多倫多，在加拿大的影響力很大，不少加拿大發行人同時取得 DBRS 和另一家大型機構的評級。加拿大的證券規則亦要求在當地使用的評級機構登記為指定評級機構，並遵守有關利益衝突和披露的規定。`,
               `DBRS Morningstar, which started in Toronto, is highly influential in Canada, and many Canadian issuers carry a DBRS rating alongside one from another major agency. Canadian securities rules also require agencies whose ratings are used there to register as designated rating organizations and follow rules on conflicts of interest and disclosure.`],
        ['key', `信用評級以字母等級評估發行人和債券，BBB−／Baa3 或以上屬投資級；債券評級會按償還次序調整級數。評級方便比較並廣泛用於監管和投資授權，但會改變、往往落後於市場、可能出錯、難以涵蓋部分風險，並有利益衝突。`,
                `Credit ratings grade issuers and bonds with letters, with BBB−/Baa3 and above investment grade; issue ratings are notched for ranking. Ratings ease comparison and are widely used in rules and mandates, but they change, often lag the market, can be wrong, miss some risks and carry conflicts of interest.`]
      ]
    },
    {
      id: 'l3',
      title: [`影響息差水平和波動的因素`, `What drives the level and volatility of spreads`],
      blocks: [
        ['tbl', {
          head: [[`因素類別`, `Type of factor`], [`例子`, `Examples`], [`對息差的影響`, `Effect on spreads`]],
          rows: [
            [[`宏觀經濟`, `Macroeconomic`], [`信用周期、經濟增長、貨幣政策、整體風險胃納`, `The credit cycle, growth, monetary policy, overall risk appetite`], [`經濟擴張時收窄，衰退時擴闊，因為違約率隨之上升`, `Narrow in expansions, widen in recessions as defaults rise`]],
            [[`市場`, `Market`], [`市場流動性、新發行債券的供應、基金資金流、交易商的承接能力、波動性`, `Market liquidity, new-issue supply, fund flows, dealer capacity, volatility`], [`流動性收緊、供應大增或資金流出時擴闊`, `Widen when liquidity tightens, supply surges or money flows out`]],
            [[`發行人個別因素`, `Issuer-specific`], [`盈利和現金流、槓桿、業務風險、併購或槓桿收購`, `Earnings and cash flow, leverage, business risk, mergers or buyouts`], [`財務轉差或槓桿上升時擴闊`, `Widen as finances weaken or leverage rises`]]
          ]
        }],
        ['p', `息差的波動與信用質素密切相關。評級越低，違約概率對經濟環境越敏感，息差的波動越大：投資級債券的息差在衰退時可能擴闊數十個基點，高收益債券則可能擴闊數百個基點。高收益債券的價格因此較受信用和股市氣氛影響，行為上更接近股票。`,
              `Spread volatility is closely tied to credit quality. The lower the rating, the more sensitive the default probability is to the economy and the more volatile the spread: investment-grade spreads may widen by tens of basis points in a recession, high-yield spreads by hundreds. High-yield prices are therefore driven more by credit and equity market sentiment and behave more like shares.`],
        ['ex', `例子：衰退情境下的兩隻債券`, `Example: two bonds in a recession scenario`,
              `投資級債券：修正存續期 7，凸性 60，息差由 120 擴闊至 200 個基點。價格變動 ≈ −7 × 0.80% + ½ × 60 × 0.008² = −5.6% + 0.19% = −5.41%。高收益債券：修正存續期 4，凸性 20，息差由 400 擴闊至 800 個基點。價格變動 ≈ −4 × 4.00% + ½ × 20 × 0.04² = −16.0% + 1.6% = −14.4%。高收益債券的存續期較短，但息差變動大得多，損失亦大得多。`,
              `Investment-grade bond: modified duration 7, convexity 60, spread widening from 120 to 200 bp. Price change ≈ −7 × 0.80% + ½ × 60 × 0.008² = −5.6% + 0.19% = −5.41%. High-yield bond: modified duration 4, convexity 20, spread widening from 400 to 800 bp. Price change ≈ −4 × 4.00% + ½ × 20 × 0.04² = −16.0% + 1.6% = −14.4%. The high-yield bond has the shorter duration but a far bigger spread move, so a far bigger loss.`],
        ['w', 'sort', {
          title: [`這個因素屬於哪一類？`, `Which type of factor is this?`],
          cats: [[`宏觀經濟`, `Macroeconomic`], [`市場`, `Market`], [`發行人個別`, `Issuer-specific`]],
          items: [
            { t: [`經濟陷入衰退，違約率上升`, `The economy falls into recession and defaults rise`], c: 0, x: [`信用周期屬宏觀因素。`, `The credit cycle is a macro factor.`] },
            { t: [`一星期內有大量新債券發行`, `A flood of new bonds is issued in one week`], c: 1, x: [`供應增加屬市場因素。`, `Supply is a market factor.`] },
            { t: [`公司以舉債進行大型收購`, `A company makes a big debt-funded acquisition`], c: 2, x: [`槓桿上升只影響這個發行人。`, `Higher leverage affects this issuer alone.`] },
            { t: [`債券基金出現大規模贖回`, `Bond funds face heavy redemptions`], c: 1, x: [`資金流屬市場因素。`, `Fund flows are a market factor.`] },
            { t: [`中央銀行大幅收緊貨幣政策`, `The central bank tightens policy sharply`], c: 0, x: [`貨幣政策屬宏觀因素。`, `Monetary policy is a macro factor.`] },
            { t: [`公司盈利連續幾季大幅下跌`, `A company's earnings fall sharply for several quarters`], c: 2, x: [`財務表現屬發行人個別因素。`, `Financial performance is issuer-specific.`] }
          ]
        }],
        ['key', `息差受宏觀因素（信用周期、增長、貨幣政策、風險胃納）、市場因素（流動性、供應、資金流、交易商能力）和發行人個別因素（盈利、槓桿、併購）影響。評級越低，息差越波動。息差變動對價格的影響 ≈ −修正存續期 × Δ息差 + ½ × 凸性 × (Δ息差)²。`,
                `Spreads are driven by macro factors (the credit cycle, growth, monetary policy, risk appetite), market factors (liquidity, supply, fund flows, dealer capacity) and issuer-specific factors (earnings, leverage, M&amp;A). The lower the rating, the more volatile the spread. The price effect of a spread change ≈ −ModDur × Δspread + ½ × convexity × (Δspread)².`]
      ]
    }
  ],
  quiz: [
    [`違約概率 3%，回收率 30%。預期損失是多少？`, `The probability of default is 3% and the recovery rate 30%. What is the expected loss?`,
      [[`0.9%`, `0.9%`], [`2.1%`, `2.1%`], [`3.0%`, `3.0%`]], 1,
      `3% × (1 − 30%) = 2.1%。`, `3% × (1 − 30%) = 2.1%.`],
    [`違約損失率（LGD）等於甚麼？`, `What does the loss given default equal?`,
      [[`違約概率 × 回收率`, `POD × recovery rate`], [`回收率 ÷ 違約概率`, `Recovery rate ÷ POD`], [`1 − 回收率`, `1 − recovery rate`]], 2,
      `違約時損失的比例。`, `It is the share lost in a default.`],
    [`評級機構給予發行人「負面」展望，表示甚麼？`, `What does a negative outlook from a rating agency signal?`,
      [[`評級未來較可能被下調`, `A downgrade is more likely ahead`], [`發行人已經違約`, `The issuer has defaulted`], [`評級即時被下調一級`, `The rating is cut by a notch now`]], 0,
      `展望顯示未來一兩年評級可能的方向。`, `An outlook shows the likely direction over the next year or two.`],
    [`以下哪一項是信用評級的局限？`, `Which of these is a limitation of credit ratings?`,
      [[`評級每天按市價更新`, `Ratings update daily with prices`], [`評級往往落後於市場價格`, `Ratings tend to lag market prices`], [`評級已包括全部流動性風險`, `Ratings already price in liquidity`]], 1,
      `息差通常比評級行動更早反映信用轉差。`, `Spreads usually move before rating actions.`],
    [`同一發行人的次級債券，評級通常怎樣？`, `How is the same issuer's subordinated debt usually rated?`,
      [[`低於優先債券`, `Below its senior debt`], [`高於優先債券`, `Above its senior debt`], [`與優先債券相同`, `The same as its senior debt`]], 0,
      `評級機構按償還次序和回收前景下調級數。`, `Agencies notch down for ranking and recovery prospects.`],
    [`經濟陷入衰退時，信用息差通常怎樣？`, `What usually happens to credit spreads in a recession?`,
      [[`收窄`, `They narrow`], [`擴闊`, `They widen`], [`不變`, `They stay the same`]], 1,
      `違約率上升，投資者要求更多補償。`, `Defaults rise and investors demand more compensation.`],
    [`以下哪一項是影響息差的發行人個別因素？`, `Which is an issuer-specific factor affecting spreads?`,
      [[`中央銀行加息`, `The central bank raises rates`], [`新發行債券供應大增`, `A surge in new-issue supply`], [`發行人的槓桿比率上升`, `The issuer's leverage rises`]], 2,
      `另外兩項分別是宏觀和市場因素。`, `The other two are macro and market factors.`],
    [`修正存續期 4，凸性 20，息差擴闊 200 個基點。估計價格變動多少？`, `Modified duration is 4 and convexity 20. Estimate the price change for a 200 bp spread widening.`,
      [[`−8.4%`, `−8.4%`], [`−8.0%`, `−8.0%`], [`−7.6%`, `−7.6%`]], 2,
      `−4 × 2% + ½ × 20 × 0.02² = −8.0% + 0.4% = −7.6%。`, `−4 × 2% + ½ × 20 × 0.02² = −8.0% + 0.4% = −7.6%.`]
  ],
  terms: [
    [`信貸風險`, `Credit risk`, `借款人未能按時足額付款而帶來損失的風險。`, `The risk of loss from a borrower not paying in full and on time.`],
    [`違約概率`, `Probability of default (POD)`, `借款人在某段期間內違約的可能性。`, `The chance that a borrower defaults over a period.`],
    [`違約損失率`, `Loss given default (LGD)`, `違約時損失的比例，等於 1 減回收率。`, `The share lost in a default; 1 minus the recovery rate.`],
    [`回收率`, `Recovery rate`, `違約後收回的比例。`, `The share recovered after a default.`],
    [`預期損失`, `Expected loss`, `違約概率乘以違約損失率。`, `Probability of default times loss given default.`],
    [`信用遷移風險`, `Credit migration risk`, `評級被下調、息差擴闊而令價格下跌的風險。`, `The risk that a downgrade widens the spread and cuts the price.`],
    [`息差風險`, `Spread risk`, `信用息差變動帶來的價格風險。`, `Price risk from changes in credit spreads.`],
    [`發行人評級`, `Issuer rating`, `對發行人整體信用的評級。`, `A rating of the issuer's overall credit.`],
    [`債券評級`, `Issue rating`, `對個別債券的評級，按償還次序調整。`, `A rating of a specific bond, adjusted for its ranking.`],
    [`下調級數`, `Notching`, `按償還次序和回收前景調整債券評級的做法。`, `Adjusting an issue rating for ranking and recovery prospects.`],
    [`評級展望`, `Rating outlook`, `評級機構對未來一兩年評級方向的看法。`, `An agency's view of where a rating may head over a year or two.`],
    [`信用周期`, `Credit cycle`, `信貸擴張和收縮的周期，影響違約率和息差。`, `The cycle of credit expansion and contraction driving defaults and spreads.`]
  ]
});
