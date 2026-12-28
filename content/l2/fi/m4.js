/* CFA Level II · Fixed Income · LM4 — Credit Analysis Models (original content) */
IF.addModule({
  id: 'l2fi4',
  intro: [
    `信用風險可以量化：違約時有多少錢受影響、會損失多少、機會多大。本單元把這三項變成信用估值調整和信用息差，並比較評級、結構模型和簡化模型，最後談息差的期限結構和證券化產品。`,
    `Credit risk can be measured: how much is exposed, how much would be lost, and how likely is it? This module turns those into a credit valuation adjustment and a spread, compares ratings with structural and reduced-form models, and ends with the term structure of spreads and securitised debt.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`預期損失和信用估值調整`, `Expected loss and the credit valuation adjustment`],
      blocks: [
        ['ul', [`<b>預期敞口</b>：違約時投資者有多少錢面對風險（回收之前）。`, `<b>回收率</b>：違約後可以收回的比例；<b>違約損失</b> = 敞口 ×（1 − 回收率）。`, `<b>違約機率（POD）</b>：第一年的條件違約機率稱為危險率；其後的年度 POD = 危險率 × 上一年末的存活機率。`, `<b>信用估值調整（CVA）</b>：各年預期損失現值之和。`],
               [`<b>Expected exposure</b>: the money at risk at default, before any recovery.`, `<b>Recovery rate</b>: the share recovered; <b>loss given default</b> = exposure × (1 − recovery rate).`, `<b>Probability of default (POD)</b>: the conditional chance each year is the hazard rate; a later year's POD = hazard rate × probability of surviving to the end of the year before.`, `<b>Credit valuation adjustment (CVA)</b>: the sum of the present values of each year's expected loss.`]],
        ['f', [`公允價值 = 無違約價值 − CVA`, `Fair value = value assuming no default − CVA`], `存活機率 =（1 − 危險率）<sup>t</sup>`, `Survival probability = (1 − hazard rate)<sup>t</sup>`],
        ['ex', `例子：四年期零息公司債`, `Example: a four-year zero-coupon corporate bond`, `面值 1,000，危險率 2%，回收率 40%，無風險利率 3%。`, `Par is 1,000, the hazard rate 2%, recovery 40% and the risk-free rate 3%.`],
        ['tbl', { head: [[`年`, `Year`], [`敞口`, `Exposure`], [`違約損失`, `LGD`], 'POD', [`預期損失`, `Expected loss`], [`現值`, `PV`]], rows: [
          ['1', '915.14', '549.08', '2.000%', '10.98', '10.66'],
          ['2', '942.60', '565.56', '1.960%', '11.08', '10.45'],
          ['3', '970.87', '582.52', '1.921%', '11.19', '10.24'],
          ['4', '1,000.00', '600.00', '1.882%', '11.29', '10.04']] }],
        ['p', `CVA = 41.38。無違約價值 = 1,000 ÷ 1.03<sup>4</sup> = 888.49，公允價值 = 847.10。孳息率 4.24%，信用息差約 124 個基點，接近「違約機率 × 違約損失率」= 2% × 60% = 120 個基點。`, `CVA is 41.38. The value with no default is 1,000 ÷ 1.03<sup>4</sup> = 888.49, so fair value is 847.10. The yield is 4.24% and the spread about 124 basis points, close to default probability × loss rate = 2% × 60% = 120.`],
        ['w', 'cva', {}],
        ['p', `這裏用的是<b>風險中性</b>違約機率，由市價推算，一般高於歷史違約率，因為它包含風險溢價和流動性等因素。附息債券做法相同，用利率樹得出每個日期的平均價值再加票息作敞口。`, `These are <b>risk-neutral</b> default probabilities, inferred from prices. They usually exceed historical default rates because they include premiums for risk and liquidity. Coupon bonds work the same way, using a rate tree's average value plus the coupon as exposure.`],
        ['key', `預期損失 = 敞口 ×（1 − 回收率）× POD；現值總和就是 CVA。息差大約等於違約機率乘以違約損失率。`, `Expected loss = exposure × (1 − recovery) × POD; the sum of present values is CVA. The spread is roughly default probability times loss rate.`]
      ]
    },
    {
      id: 'l2',
      title: [`評級、評分和信用模型`, `Ratings, scores and credit models`],
      blocks: [
        ['p', `<b>信用評分</b>用於個人和小企業，只排列風險次序，不直接給出違約機率。<b>信用評級</b>用於公司、政府和證券化產品，反映預期損失；個別債券會按優先次序在發行人評級上<b>調級（notching）</b>。評級的好處是簡單穩定，但往往落後於市場。`, `<b>Credit scores</b> are for individuals and small firms; they rank risk but don't give a default probability. <b>Credit ratings</b> cover companies, governments and structured products and reflect expected loss; each bond may be <b>notched</b> up or down from the issuer rating by seniority. Ratings are simple and stable but often lag the market.`],
        ['h3', `評級轉移和預期回報`, `Rating migration and expected return`],
        ['ex', `例子：A 級債券持有一年`, `Example: holding an A-rated bond for a year`, `到期孳息率 5.0%，一年後的修正存續期 6。轉移機率和息差變化：AA 級 4%（−0.30%）、A 級 88%（0）、BBB 級 7%（+0.60%）、BB 級 1%（+2.00%）。預期價格變化 = 4% × 1.8% + 7% × (−3.6%) + 1% × (−12%) = −0.30%，預期回報約 4.70%。`, `The yield is 5.0% and modified duration in a year 6. Migration probabilities and spread changes are AA 4% (−0.30%), A 88% (0), BBB 7% (+0.60%) and BB 1% (+2.00%). Expected price change is 4% × 1.8% + 7% × (−3.6%) + 1% × (−12%) = −0.30%, so expected return is about 4.70%.`],
        ['p', `轉移通常拖低預期回報，因為下調的機率較高，而且下調時息差擴闊的幅度大於上調時收窄的幅度。`, `Migration usually lowers expected return: downgrades are likelier than upgrades, and spreads widen more on a downgrade than they narrow on an upgrade.`],
        ['tbl', { head: [[``, ``], [`結構模型`, `Structural model`], [`簡化模型`, `Reduced-form model`]], rows: [
          [[`核心概念`, `Core idea`], [`資產價值跌穿負債便違約；股本是公司資產的認購期權`, `Default when assets fall below debt; equity is a call on the assets`], [`違約是隨機事件，由違約強度描述`, `Default is a random event described by an intensity`]],
          [[`違約是`, `Default is`], [`模型內生，有原因`, `Endogenous, with a cause`], [`外生，不解釋原因`, `Exogenous, unexplained`]],
          [[`數據`, `Data`], [`資產價值和波幅，難以觀察`, `Asset value and volatility, hard to observe`], [`公司、宏觀和市場數據，可觀察`, `Observable firm, macro and market data`]],
          [[`優點`, `Strength`], [`經濟意義清楚，適合內部風險管理`, `Clear economics; good for in-house risk management`], [`隨信用周期變化，適合定價`, `Varies with the credit cycle; good for pricing`]],
          [[`缺點`, `Weakness`], [`假設資產可交易、資產負債表簡單`, `Assumes traded assets and a simple balance sheet`], [`依賴歷史關係，不說明原因`, `Relies on past relations; gives no reasons`]]] }],
        ['p', `在結構模型中，持有公司債等於持有無風險債券，同時<b>沽出一份公司資產的認沽期權</b>，行使價是債務面值。這份期權的價值就是 CVA。`, `In the structural model, owning corporate debt equals owning a risk-free bond and having <b>sold a put on the company's assets</b> struck at the face value of the debt. The value of that put is the CVA.`],
        ['key', `結構模型解釋「為何違約」；簡化模型估計「何時違約的機率」。評級轉移通常令預期回報低於孳息率。`, `Structural models explain why a firm defaults; reduced-form models estimate the chance of when. Migration usually puts expected return below yield.`]
      ]
    },
    {
      id: 'l3',
      title: [`息差的變化和期限結構`, `Spread changes and the term structure`],
      blocks: [
        ['p', `公司債孳息率由<b>基準利率</b>（預期通脹和實質利率）和<b>息差</b>（預期損失、流動性、稅務和不確定性的補償）組成。息差擴闊，原因可以是違約機率上升、預期回收率下降，或市場流動性變差。`, `A corporate yield is a <b>benchmark</b> part (expected inflation and real rates) plus a <b>spread</b> (pay for expected loss, liquidity, tax and uncertainty). Spreads widen because default looks likelier, recovery looks lower, or liquidity worsens.`],
        ['ex', `例子：危機令息差擴闊`, `Example: a crisis widens spreads`, `債券的危險率由 2.0% 升至 3.0%，回收率由 40% 降至 30%。粗略息差由 2% × 60% = 1.2%，升至 3% × 70% = 2.1%。兩個因素常常一起惡化，所以危機中的息差上升得很快。`, `A bond's hazard rate goes from 2.0% to 3.0% and recovery from 40% to 30%. The rough spread rises from 2% × 60% = 1.2% to 3% × 70% = 2.1%. The two tend to worsen together, which is why spreads jump in a crisis.`],
        ['h3', `信用息差曲線`, `The credit spread curve`],
        ['ul', [`<b>向上</b>：投資級發行人的常態，因為信用惡化的機會隨時間增加。`, `<b>平坦</b>：各年期的危險率和回收率大致相同。`, `<b>向下</b>：高收益或受壓公司，短期違約風險高，捱過之後會改善。`], [`<b>Upward</b>: normal for investment-grade issuers, as the chance of deterioration grows with time.`, `<b>Flat</b>: hazard and recovery rates are about equal across maturities.`, `<b>Downward</b>: high-yield or stressed companies, with high near-term risk that eases if they survive.`]],
        ['p', `影響形狀的因素：信用質素、經濟周期（經濟轉弱時變平或倒掛）、供求，以及公司價值模型所顯示的股價和股票波幅。比較時要用相同優先次序的債券。陷入困境的債券接近按回收價值交易，息差曲線的解釋力有限。`, `The shape depends on credit quality, the business cycle (flatter or inverted as the economy weakens), supply and demand, and the equity price and volatility seen through a structural model. Compare bonds of equal seniority. Distressed bonds trade near recovery value, so their spread curve says little.`],
        ['h3', `證券化產品的信用分析`, `Credit analysis of securitised debt`],
        ['ul', [`<b>資產池</b>：由大量同質小額貸款組成，可用統計方法分析；由少數大額資產組成，要逐項分析。短期、細小、同質的資產可用統計；長期、異質的要看每一筆。`, `<b>服務機構</b>：發放和收款的能力，以及營運風險。`, `<b>結構</b>：分層、優先次序、超額抵押、儲備帳戶等信用增級；破產隔離的特殊目的實體。`], [`<b>The pool</b>: many small, similar loans can be judged statistically; a few large or varied assets need loan-by-loan analysis.`, `<b>The originator and servicer</b>: skill at lending and collecting, and operational risk.`, `<b>The structure</b>: tranching, seniority, overcollateralisation, reserve accounts and other credit enhancement, plus a bankruptcy-remote special purpose entity.`]],
        ['p', `<b>資產覆蓋債券</b>不同：投資者既有資產池作抵押，又可以向發行機構追索，所以息差通常較低。`, `<b>Covered bonds</b> differ: investors have both a collateral pool and recourse to the issuer, so spreads are usually lower.`],
        ['key', `投資級息差曲線通常向上；受壓公司常常向下。分析證券化產品，看資產池、服務機構和結構，而不是發行人的盈利。`, `Investment-grade spread curves usually slope up; stressed ones often slope down. For securitised debt, study the pool, servicer and structure rather than the issuer's earnings.`]
      ]
    }
  ],
  quiz: [
    [`敞口 1,000，回收率 35%，該年 POD 1.5%。預期損失是多少？`, `Exposure is 1,000, recovery 35% and the year's POD 1.5%. Expected loss is:`, [[`9.75`, `9.75`], [`5.25`, `5.25`], [`15.00`, `15.00`]], 0, `1,000 × 0.65 × 0.015 = 9.75。`, `1,000 × 0.65 × 0.015 = 9.75.`],
    [`危險率 4%。第二年的 POD 是多少？`, `The hazard rate is 4%. The POD in year two is:`, [[`4.00%`, `4.00%`], [`3.84%`, `3.84%`], [`7.84%`, `7.84%`]], 1, `4% × 96% = 3.84%。`, `4% × 96% = 3.84%.`],
    [`無違約價值 942，CVA 28。公允價值是？`, `The value with no default is 942 and the CVA 28. Fair value is:`, [[`970`, `970`], [`942`, `942`], [`914`, `914`]], 2, `942 − 28 = 914。`, `942 − 28 = 914.`],
    [`在結構模型中，公司股東的地位等同持有：`, `In a structural model, shareholders in effect hold:`, [[`公司資產的認購期權`, `A call on the company's assets`], [`公司資產的認沽期權短倉`, `A short put on the assets`], [`一份無風險債券`, `A risk-free bond holding`]], 0, `行使價是債務面值。`, `The strike is the face value of the debt.`],
    [`簡化模型的主要弱點是？`, `What is the main weakness of a reduced-form model?`, [[`需要不可觀察的資產價值`, `It needs unobservable asset values`], [`不能反映信用周期`, `It can't reflect the credit cycle`], [`不解釋違約原因`, `It doesn't explain why default occurs`]], 2, `違約被視為外生的隨機事件。`, `Default is treated as an exogenous random event.`],
    [`孳息率 4%，修正存續期 5。一年後 90% 機率評級不變，10% 機率下調，息差擴闊 1%。預期回報約？`, `Yield is 4% and modified duration 5. There is a 90% chance of no change and 10% of a downgrade widening the spread by 1%. Expected return is about:`, [[`4.5%`, `4.5%`], [`3.5%`, `3.5%`], [`−1.0%`, `−1.0%`]], 1, `4% + 10% × (−5%) = 3.5%。`, `4% + 10% × (−5%) = 3.5%.`],
    [`某公司的信用息差曲線向下傾斜。最可能的情況是？`, `A company's credit spread curve slopes down. Most likely:`, [[`它是穩健的投資級公司`, `It is a solid investment-grade firm`], [`它的長債流動性極低`, `Its long bonds are very illiquid`], [`它正面對短期財務壓力`, `It faces near-term financial stress`]], 2, `短期違約風險最高。`, `Default risk is highest in the near term.`],
    [`一批信用卡應收帳由數十萬個小額帳戶組成。最合適的分析方法是？`, `A credit card pool has hundreds of thousands of small accounts. The best analysis is:`, [[`統計式組合分析`, `Statistical portfolio analysis`], [`逐筆貸款分析`, `Loan-by-loan analysis`], [`只看發行人盈利`, `Only the issuer's earnings`]], 0, `資產細小而同質。`, `The assets are small and alike.`]
  ],
  terms: [
    [`預期敞口`, `Expected exposure`, `違約時面對風險的金額，未計回收。`, `The amount at risk at default, before recovery.`],
    [`違約損失`, `Loss given default (LGD)`, `敞口乘以（1 − 回收率）。`, `Exposure times one minus the recovery rate.`],
    [`危險率`, `Hazard rate`, `在尚未違約的條件下，下一期違約的機率。`, `The probability of default next period given survival so far.`],
    [`信用估值調整`, `Credit valuation adjustment (CVA)`, `信用風險的現值。`, `The present value of credit risk.`],
    [`結構模型`, `Structural model`, `以公司資產和負債解釋違約的模型。`, `A model explaining default through a company's assets and debt.`],
    [`簡化模型`, `Reduced-form model`, `以違約強度描述違約時間的統計模型。`, `A statistical model of default timing based on an intensity.`],
    [`資產覆蓋債券`, `Covered bond`, `同時以資產池抵押並可向發行機構追索的債券。`, `A bond backed by a pool with recourse to the issuer.`]
  ]
});
