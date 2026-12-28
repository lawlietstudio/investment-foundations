/* CFA Level III · Portfolio Construction · LM2 — Overview of Fixed-Income Portfolio Management (original content) */
IF.addModule({
  id: 'l3pc2',
  intro: [
    `債券可以提供現金流、分散股票風險、對沖負債。本單元介紹兩大類授權、流動性差異、把預期回報拆開的模型、槓桿的好處和風險，以及現金流匹配和階梯式組合。`,
    `Bonds supply cash flow, diversify equities and hedge liabilities. This module covers the two broad kinds of mandate, differences in liquidity, a model that splits expected return, the benefits and risks of leverage, and cash flow matching and laddered portfolios.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`角色、授權和流動性`, `Roles, mandates and liquidity`],
      blocks: [
        ['ul', [`<b>分散</b>：與股票相關性一般較低，但高收益債券較像股票。`, `<b>定期現金流</b>：支付學費、退休金、保險賠償。`, `<b>通脹保護</b>：浮息債券保護票息；通脹掛鈎債券保護票息和本金；一般定息債券兩者皆無。`], [`<b>Diversification</b>: correlation with equities is usually low, though high yield behaves more like equity.`, `<b>Regular cash flow</b>: tuition, pensions, insurance claims.`, `<b>Inflation protection</b>: floaters protect coupons, inflation-linked bonds coupons and principal, ordinary fixed-rate bonds neither.`]],
        ['tbl', { head: [[`授權`, `Mandate`], [`做法`, `Approach`]], rows: [
          [[`負債為本`, `Liability-based`], [`現金流匹配、存續期匹配（免疫）、或有免疫、衍生工具覆蓋`, `Cash flow matching, duration matching (immunisation), contingent immunisation, derivatives overlay`]],
          [[`總回報：純指數`, `Total return: pure indexing`], [`完全配合指數，追蹤風險極低`, `Match the index fully with minimal tracking risk`]],
          [[`總回報：增強指數`, `Total return: enhanced indexing`], [`配合主要風險因子（存續期），其他略有偏離；目標跑贏 0.2–0.3%`, `Match main risk factors such as duration with small departures; aims to add 0.2–0.3%`]],
          [[`總回報：主動`, `Total return: active`], [`存續期可大幅偏離，換手率和費用較高；目標約 0.5% 以上`, `Larger duration bets, higher turnover and fees; aims for 0.5% or more`]]] }],
        ['h3', `流動性`, `Liquidity`],
        ['p', `債券多在場外買賣，而且種類極多。流動性由高至低：新發行的主權債、舊主權債、高質素公司債、高收益債和小型發行。流動性溢價在危機時急升。影響：<b>定價</b>要用矩陣定價；<b>組合建構</b>要在流動性和孳息之間取捨，多採用買入持有；亦可用期貨、掉期和 ETF 代替現貨。`, `Bonds trade mostly over the counter and in huge variety. Liquidity runs from newly issued sovereigns, through older sovereigns and high-grade corporates, to high yield and small issues, and the premium for it jumps in crises. Effects: <b>pricing</b> relies on matrix methods; <b>portfolio construction</b> trades liquidity for yield and favours buy and hold; and futures, swaps and ETFs can stand in for cash bonds.`],
        ['key', `先問有沒有負債要支付。愈主動，存續期偏離和費用愈大。`, `Ask first whether there are liabilities to meet. The more active, the larger the duration bets and fees.`]
      ]
    },
    {
      id: 'l2',
      title: [`預期回報模型和槓桿`, `A return model, and leverage`],
      blocks: [
        ['f', [`E(R) ≈ 票息收入 + 滾動回報 ± 基準孳息率變化 ± 息差變化 − 信用損失 ± 匯率`, `E(R) ≈ coupon income + rolldown return ± change in benchmark yields ± change in spreads − credit losses ± currency`], `孳息率和息差的影響 = −D × Δ + ½ × C × Δ<sup>2</sup>`, `Yield and spread effects = −D × Δ + ½ × C × Δ<sup>2</sup>`],
        ['ex', `例子：拆解預期回報`, `Example: decomposing return`, `票息 ÷ 現價 3.5%，滾動 0.4%。存續期 5、凸性 30，孳息率預期升 0.2%：−1.00 + 0.006 = −0.99%。息差擴闊 0.1%：−0.50%。信用損失 0.2%。預期回報 = 3.5 + 0.4 − 0.99 − 0.50 − 0.2 = 2.21%。`, `Coupon over price is 3.5% and rolldown 0.4%. Duration is 5 and convexity 30; yields should rise 0.2%: −1.00 + 0.006 = −0.99%. Spreads widen 0.1%: −0.50%. Credit losses are 0.2%. Expected return is 3.5 + 0.4 − 0.99 − 0.50 − 0.2 = 2.21%.`],
        ['w', 'fiyld', {}],
        ['h3', `槓桿`, `Leverage`],
        ['f', [`r<sub>P</sub> = r<sub>I</sub> + (V<sub>B</sub> ÷ V<sub>E</sub>) × (r<sub>I</sub> − r<sub>B</sub>)`, `r<sub>P</sub> = r<sub>I</sub> + (V<sub>B</sub> ÷ V<sub>E</sub>) × (r<sub>I</sub> − r<sub>B</sub>)`], `I 投資，B 借貸，E 自有資金`, `I investment, B borrowing, E equity`],
        ['ex', `例子：槓桿組合`, `Example: a leveraged portfolio`, `自有 1 億，借入 6,000 萬，成本 3.5%，投資回報 5%。回報 = 5 + 0.6 × 1.5 = 5.9%。資產存續期 5、借貸 0.25：自有資金存續期 =（5 × 160 − 0.25 × 60）÷ 100 = 7.85。如果借貸成本升至 6%，回報跌至 4.4%。`, `With $100 million of equity, $60 million borrowed at 3.5% and assets earning 5%, the return is 5 + 0.6 × 1.5 = 5.9%. With asset duration of 5 and borrowing at 0.25, equity duration is (5 × 160 − 0.25 × 60) ÷ 100 = 7.85. If funding costs rise to 6% the return falls to 4.4%.`],
        ['w', 'levret', {}],
        ['p', `<b>方法</b>：期貨、利率掉期（收固定付浮動）、回購協議、證券借出。<b>風險</b>：放大虧損和利率風險；貸方增加抵押要求；危機時被迫在低位沽出，令價格進一步下跌。`, `<b>Methods</b>: futures, interest rate swaps (receive fixed), repo and securities lending. <b>Risks</b>: larger losses and rate risk, lenders demanding more collateral, and forced sales in a crisis that push prices down further.`],
        ['key', `預期回報中，票息和滾動較可靠，其餘靠預測。槓桿只在投資回報高於借貸成本時有利。`, `Coupons and rolldown are dependable; the rest is forecast. Leverage pays only when assets outearn funding costs.`]
      ]
    },
    {
      id: 'l3',
      title: [`稅務、現金流匹配和階梯組合`, `Tax, cash flow matching and ladders`],
      blocks: [
        ['p', `<b>應課稅投資者</b>：票息通常按較高稅率課稅，因此要看稅後孳息；宜收割資本虧損、延遲變現增值、避免短期收益。所以同一組合對免稅退休基金與應課稅個人可以有不同的最佳交易。`, `<b>Taxable investors</b>: coupons are usually taxed at higher rates, so look at after-tax yield, harvest losses, defer gains and avoid short-term ones. The best trade can differ between a tax-exempt pension fund and a taxable individual holding the same bonds.`],
        ['p', `<b>負債驅動投資（LDI）</b>由負債出發，再選資產；資產驅動負債（例如租賃公司）則相反。<b>現金流匹配</b>買入到期和票息剛好支付每筆負債的優質債券，持有至到期，沒有利率風險，但成本最高、缺乏彈性。`, `<b>Liability-driven investing (LDI)</b> starts from liabilities and then picks assets; asset-driven liabilities, as at a leasing company, are the reverse. <b>Cash flow matching</b> buys high-quality bonds whose coupons and maturities pay each liability and holds them to maturity: no rate risk, but the dearest and least flexible.`],
        ['ex', `例子：現金流匹配由後向前`, `Example: matching from the last liability back`, `負債：第一年 100 萬、第二年 100 萬。先處理最後一筆：買入兩年期、票息 4% 的債券，面值 100 ÷ 1.04 = 96.15 萬，第二年收 100 萬，第一年收票息 3.85 萬。餘下第一年需要 96.15 萬，買入一年期、票息 3% 的債券，面值 93.35 萬。`, `Liabilities are $1 million in each of years 1 and 2. Start with the last: buy two-year 4% bonds with face value of 1,000,000 ÷ 1.04 = $961,538, which pay $1 million in year 2 and $38,462 in year 1. The remaining $961,538 for year 1 comes from one-year 3% bonds with face value of $933,532.`],
        ['p', `<b>階梯式組合</b>把資金平均放在不同到期日。好處：每年有債券到期，提供流動性；分散再投資和價格風險；凸性高於存續期相同的子彈式組合。限制：買賣零散債券成本高，定期存款或債券基金或較方便；目標到期 ETF 是折衷方案。`, `A <b>laddered portfolio</b> spreads money evenly across maturities. Benefits: something matures every year, giving liquidity; reinvestment and price risk are spread; and convexity exceeds that of a bullet of equal duration. Limits: small bond lots are costly, so deposits or funds may be handier; target-maturity ETFs are a compromise.`],
        ['w', 'essay', { s: [`Pine 市政府每年須支付消防員退休計劃的固定款項，為期八年。財務主任考慮三個方案：(1) 現金流匹配；(2) 以 40% 槓桿投資 BBB 級債券，預期回報 5.2%，借貸成本 4.6%；(3) 八年階梯式政府債券組合。款項法定必須支付，計劃資產稍高於負債現值。`, `The city of Pine must make fixed payments to its firefighters' pension for eight years. The treasurer weighs three options: (1) cash flow matching; (2) BBB bonds with 40% leverage (borrowing equal to 40% of equity), expected return 5.2% and borrowing at 4.6%; (3) an eight-year ladder of government bonds. The payments are a legal duty and assets slightly exceed the present value of liabilities.`], qs: [
          { q: [`計算方案 (2) 的預期槓桿回報，並指出一項風險。`, `Calculate the expected leveraged return of option 2 and name one risk.`], a: [[`5.2 + 0.4 × (5.2 − 4.6) = 5.44%。`, `5.2 + 0.4 × (5.2 − 4.6) = 5.44%.`, 2], [`只增加 0.24%，卻放大利率和信用風險；危機時貸方可能要求增加抵押，迫使在低位沽出。`, `It adds only 0.24% while magnifying rate and credit risk; lenders may demand collateral in a crisis and force sales.`, 2]] },
          { q: [`建議一個方案並說明理由和代價。`, `Recommend one option, with reasons and a drawback.`], a: [[`現金流匹配。`, `Cash flow matching.`, 1], [`款項固定、法定，並有足夠資產；持有至到期便沒有利率和再投資風險。`, `Payments are fixed and legally due and assets suffice; held to maturity there is no rate or reinvestment risk.`, 2], [`代價：成本較高、缺乏彈性，並放棄較高孳息。（階梯組合較靈活，但不能準確配合款項。）`, `Drawback: dearer, inflexible and gives up yield. (A ladder is more flexible but doesn't match the payments exactly.)`, 2]] }] }],
        ['key', `法定固定負債且資金充足，用現金流匹配。階梯組合平衡流動性和再投資風險。`, `For fixed legal liabilities with enough assets, match cash flows. A ladder balances liquidity and reinvestment risk.`]
      ]
    }
  ],
  quiz: [
    [`哪種債券同時保護票息和本金免受通脹侵蝕？`, `Which bond protects both coupon and principal from inflation?`, [[`浮息債券`, `Floating-rate bond`], [`定息債券`, `Fixed-rate bond`], [`通脹掛鈎債券`, `Inflation-linked bond`]], 2, `浮息只保護票息。`, `Floaters protect only the coupon.`],
    [`自有資金 200，借入 100，資產回報 6%，借貸成本 4%。槓桿回報是？`, `Equity 200, borrowing 100, asset return 6%, borrowing cost 4%. The leveraged return is:`, [[`7.0%`, `7.0%`], [`8.0%`, `8.0%`], [`6.7%`, `6.7%`]], 0, `6 + 0.5 × 2。`, `6 + 0.5 × 2.`],
    [`增強指數債券基金通常會怎樣處理存續期？`, `How does an enhanced index bond fund usually treat duration?`, [[`按利率看法大幅偏離`, `Departs widely on rate views`], [`與基準配合`, `Matches the benchmark`], [`完全不理會`, `Ignores it`]], 1, `只在次要因子小幅偏離。`, `It strays only a little on lesser factors.`],
    [`存續期 6，孳息率預期下跌 0.3%，忽略凸性。對回報影響是？`, `Duration is 6 and yields should fall 0.3%. Ignoring convexity, the effect on return is:`, [[`−1.8%`, `−1.8%`], [`+0.5%`, `+0.5%`], [`+1.8%`, `+1.8%`]], 2, `−6 × −0.3%。`, `−6 × −0.3%.`],
    [`與存續期相同的子彈式組合比較，階梯式組合：`, `Compared with a bullet of equal duration, a ladder has:`, [[`凸性較高`, `More convexity`], [`流動性較差`, `Less liquidity`], [`沒有再投資風險`, `No reinvestment risk`]], 0, `現金流較分散。`, `Its cash flows are more spread out.`],
    [`應課稅投資者管理債券時，最不應：`, `A taxable bond investor should least want to:`, [[`收割資本虧損`, `Harvest capital losses`], [`頻密變現短期收益`, `Often realise short-term gains`], [`比較稅後孳息`, `Compare after-tax yields`]], 1, `短期收益稅率通常較高。`, `Short-term gains are usually taxed more.`]
  ],
  terms: [
    [`增強指數`, `Enhanced indexing`, `主要風險配合基準、輕微偏離的策略。`, `Matching the benchmark's main risks with small departures.`],
    [`滾動回報`, `Rolldown return`, `債券隨時間沿向上傾斜曲線下移帶來的價格變化。`, `Price change as a bond ages down an upward-sloping curve.`],
    [`負債驅動投資`, `Liability-driven investing (LDI)`, `以負債特性決定資產的投資方法。`, `Choosing assets to suit given liabilities.`],
    [`現金流匹配`, `Cash flow matching`, `以票息和到期本金支付每筆負債。`, `Meeting each liability from coupons and maturities.`],
    [`階梯式組合`, `Laddered portfolio`, `到期日平均分佈的債券組合。`, `Bonds spread evenly across maturities.`]
  ]
});
