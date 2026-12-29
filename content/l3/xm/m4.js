/* CFA Level III · Private Markets Pathway · LM4 — Private Debt (original content) */
IF.addModule({
  id: 'l3xm4',
  intro: [
    `銀行收縮後，私人貸款人填補了很多企業融資。本單元按公司階段介紹各種債務，比較夾層與一體化貸款，並以財務比率評估貸款。`,
    `As banks pulled back, private lenders filled much of the gap in company finance. This module covers debt by company stage, compares mezzanine with unitranche, and assesses loans with financial ratios.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`按階段選擇債務`, `Debt through the life cycle`],
      blocks: [
        ['tbl', { head: [[`階段`, `Stage`], [`債務`, `Debt`], [`還款來源`, `Repaid from`]], rows: [
          [[`早期`, `Early`], [`創業貸款（附認股權證）、可轉換票據`, `Venture debt with warrants, convertible notes`], [`下一輪融資`, `The next funding round`]],
          [[`增長`, `Growth`], [`定期貸款、經常性收入貸款、資產抵押貸款`, `Term loans, recurring revenue loans, asset-based loans`], [`增長中的現金流或資產`, `Growing cash flow or assets`]],
          [[`成熟／收購`, `Mature / buyout`], [`槓桿貸款、高收益債、夾層、一體化貸款`, `Leveraged loans, high-yield bonds, mezzanine, unitranche`], [`穩定 EBITDA`, `Steady EBITDA`]],
          [[`受壓`, `Stressed`], [`救助融資、DIP 貸款`, `Rescue finance, DIP loans`], [`重組或資產出售`, `Restructuring or asset sales`]]] }],
        ['tbl', { head: [[``, ``], [`槓桿貸款`, `Leveraged loan`], [`高收益債`, `High-yield bond`], [`可轉換債`, `Convertible`]], rows: [
          [[`利率`, `Rate`], [`浮動`, `Floating`], [`固定`, `Fixed`], [`固定，較低`, `Fixed and low`]],
          [[`抵押`, `Security`], [`多為第一優先`, `Mostly first lien`], [`多為無抵押`, `Mostly unsecured`], [`無抵押`, `Unsecured`]],
          [[`契約`, `Covenants`], [`維持性或「輕契約」`, `Maintenance or covenant-lite`], [`發生時測試`, `Incurrence`], [`少`, `Few`]],
          [[`提早還款`, `Prepayment`], [`容易`, `Easy`], [`設贖回保護期`, `Call protection`], [`發行人贖回權`, `Issuer call`]],
          [[`特點`, `Note`], [`違約後收回較多`, `Higher recovery on default`], [`年期較長、金額大`, `Longer and larger`], [`可分享股價升幅`, `Shares in equity gains`]]] }],
        ['p', `<b>維持性契約</b>每季測試，可及早介入；<b>發生性契約</b>只在借更多債、派息等行動時測試。`, `<b>Maintenance covenants</b> are tested every quarter and allow early action; <b>incurrence covenants</b> are tested only on acts such as more borrowing or dividends.`],
        ['key', `債務要配合還款來源：早期靠下一輪，成熟期靠 EBITDA。`, `Match debt to its source of repayment: the next round early on, EBITDA at maturity.`]
      ]
    },
    {
      id: 'l2',
      title: [`夾層與一體化貸款`, `Mezzanine and unitranche`],
      blocks: [
        ['p', `<b>夾層債</b>位於優先債與股本之間：無抵押或次級，回報由現金利息、<b>實物支付利息（PIK）</b>和認股權證組成，目標 12–18%。借款人可多借而少攤薄。`, `<b>Mezzanine debt</b> sits between senior debt and equity: subordinated or unsecured, with return from cash interest, <b>payment-in-kind (PIK) interest</b> and warrants, aiming for 12–18%. It lets borrowers raise more with little dilution.`],
        ['p', `<b>一體化貸款</b>把優先和次級合為一筆，由一位或少數貸款人提供，一個混合利率、一套文件。快、確定、保密；但利率較純優先債高，貸款人承擔更集中的風險。貸款人之間可另訂協議，分為<b>先出</b>和<b>後出</b>部分。`, `A <b>unitranche</b> loan merges senior and junior debt into one facility from one or a few lenders, at a blended rate with one set of documents. It is quick, certain and private, but dearer than pure senior debt, and lenders are more concentrated. They may agree among themselves on <b>first-out</b> and <b>last-out</b> portions.`],
        ['f', [`一體化混合利率 = 優先比重 × 優先利率 + 次級比重 × 次級利率`, `Unitranche blended rate = senior share × senior rate + junior share × junior rate`], ``],
        ['ex', `例子：兩種融資`, `Example: two financings`, `需要 1 億元。方案一：優先 7,500 萬（8%）加夾層 2,500 萬（14%，其中 4% 是 PIK，另加 1% 認股權證）。每年現金利息 600 + 250 = 850 萬。方案二：一體化 1 億，利率 9.75%，現金利息 975 萬。方案一現金負擔較輕，但有兩組貸款人和攤薄；方案二較快、文件簡單。`, `A company needs $100 million. Option 1: $75 million senior at 8% plus $25 million mezzanine at 14%, of which 4% is PIK, with warrants for 1% of the equity. Cash interest is 6 + 2.5 = $8.5 million. Option 2: a $100 million unitranche at 9.75%, or $9.75 million in cash. Option 1 is lighter on cash but brings two lender groups and dilution; option 2 is quicker and simpler.`],
        ['key', `夾層：利率高、有 PIK 和權證。一體化：一筆、快、混合利率。`, `Mezzanine: high rate, PIK and warrants. Unitranche: one loan, quick, blended rate.`]
      ]
    },
    {
      id: 'l3',
      title: [`信用比率、估值和配置`, `Credit ratios, valuation and allocation`],
      blocks: [
        ['f', [`槓桿 = 總債 ÷ EBITDA；利息覆蓋 = EBITDA ÷ 利息；固定費用覆蓋 =（EBITDA − 資本開支 − 稅）÷（利息 + 定期還本）；LTV = 債務 ÷ 企業價值`, `Leverage = debt ÷ EBITDA; interest cover = EBITDA ÷ interest; fixed-charge cover = (EBITDA − capex − tax) ÷ (interest + scheduled principal); LTV = debt ÷ enterprise value`], ``],
        ['w', 'credstat', {}],
        ['ex', `例子：可以借嗎？`, `Example: should we lend?`, `EBITDA 4,000 萬；優先債 1.4 億（9%）；夾層 4,000 萬（現金 10%）；資本開支和稅 1,100 萬；企業價值 8 倍。總槓桿 4.5 倍；利息 1,660 萬；利息覆蓋 2.4 倍；固定費用覆蓋 1.75 倍；LTV 56%。如 EBITDA 跌 25%，覆蓋跌至 1.8 倍和 1.1 倍，緩衝所餘無幾。`, `EBITDA is $40 million; senior debt $140 million at 9%; mezzanine $40 million at 10% cash; capex and tax $11 million; enterprise value 8x. Leverage is 4.5x, interest $16.6 million, interest cover 2.4x, fixed-charge cover 1.75x and LTV 56%. If EBITDA falls 25%, cover drops to 1.8x and 1.1x, leaving little cushion.`],
        ['f', [`預期回報 ≈ 孳息率 + 前期費用攤分 − 違約概率 × 損失率`, `Expected return ≈ yield + upfront fee per year − PD × LGD`], `私人債務估值以市場孳息率折現現金流`, `Value private loans by discounting cash flows at a market yield`],
        ['p', `<b>風險與回報</b>：由低至高大致為優先直接貸款、一體化、夾層、困境債。浮動利率令存續期很低，但利率上升加重借款人負擔。私人債務較公開信用多賺息差，補償非流動性和複雜性。配置上提供現金收入和較淺的 J 曲線，但升幅有限。`, `<b>Risk and return</b> rise from senior direct loans through unitranche and mezzanine to distressed debt. Floating rates mean little duration, but rising rates strain borrowers. The extra spread over public credit pays for illiquidity and complexity. In a portfolio it gives cash income and a shallow J-curve but limited upside.`],
        ['w', 'essay', { s: [`直接貸款基金研究向診所集團 Vessel 提供 1.2 億元一體化貸款：利率 SOFR + 6%（現時 SOFR 4%），前期費 2%，預期三年還款；EBITDA 2,800 萬元，資本開支和稅 600 萬元，企業價值 10 倍。年違約概率 3%，損失率 40%。契約：每季測試，槓桿不超過 5.0 倍。`, `A direct lending fund is studying a $120 million unitranche loan to the clinic group Vessel at SOFR + 6% (SOFR now 4%), with a 2% upfront fee and an expected three-year life. EBITDA is $28 million, capex and tax $6 million, and enterprise value 10x. The yearly default probability is 3% and loss 40%. The covenant, tested quarterly, caps leverage at 5.0x.`], qs: [
          { q: [`計算槓桿、利息覆蓋、固定費用覆蓋和 LTV。`, `Calculate leverage, interest cover, fixed-charge cover and LTV.`], a: [[`槓桿 120 ÷ 28 = 4.3 倍；利息 1,200 萬，覆蓋 2.3 倍。`, `Leverage 120 ÷ 28 = 4.3x; interest $12 million, cover 2.3x.`, 2], [`固定費用覆蓋（28 − 6）÷ 12 = 1.8 倍；LTV 120 ÷ 280 = 43%。`, `Fixed-charge cover (28 − 6) ÷ 12 = 1.8x; LTV 120 ÷ 280 = 43%.`, 2]] },
          { q: [`計算扣除信用損失後的預期年回報。`, `Calculate the expected yearly return after credit losses.`], a: [[`10% + 2% ÷ 3 − 3% × 40% = 10 + 0.67 − 1.2 = 9.5%。`, `10% + 2% ÷ 3 − 3% × 40% = 10 + 0.67 − 1.2 = 9.5%.`, 2]] },
          { q: [`EBITDA 下跌多少便會違反契約？這對貸款人有何好處？`, `How far can EBITDA fall before the covenant is breached, and how does that help the lender?`], a: [[`120 ÷ 5 = 2,400 萬，即跌 14%。`, `120 ÷ 5 = $24 million, a fall of 14%.`, 1], [`維持性契約讓貸款人在實際違約前介入，重訂條款或要求注資。`, `A maintenance covenant lets the lender step in before an actual default to reset terms or ask for equity.`, 1]] }] }],
        ['key', `槓桿看規模，覆蓋看現金流，LTV 看保障。三者缺一不可。`, `Leverage shows size, cover shows cash flow, LTV shows protection. You need all three.`]
      ]
    }
  ],
  quiz: [
    [`EBITDA 50，總債 200，現金利息 20。利息覆蓋是？`, `EBITDA is 50, debt 200 and cash interest 20. Interest cover is:`, [[`2.5x`, `2.5x`], [`4.0x`, `4.0x`], [`10.0x`, `10.0x`]], 0, `50 ÷ 20。`, `50 ÷ 20.`],
    [`把優先和次級債合為一筆、一個混合利率的貸款是：`, `One loan combining senior and junior debt at a blended rate is:`, [[`夾層債`, `Mezzanine`], [`一體化貸款`, `Unitranche`], [`可轉換債`, `A convertible`]], 1, `單一文件。`, `It has a single set of documents.`],
    [`PIK 利息的作用是：`, `PIK interest:`, [[`提高當期現金利息`, `Raises current cash interest`], [`令貸款有抵押`, `Secures the loan`], [`把利息加入本金`, `Adds interest to principal`]], 2, `減輕借款人現金負擔。`, `It eases the borrower's cash burden.`],
    [`孳息率 11%，違約概率 4%，損失率 50%。預期回報約？`, `Yield is 11%, default probability 4% and loss 50%. Expected return is about:`, [[`9%`, `9%`], [`7%`, `7%`], [`11%`, `11%`]], 0, `11 − 2。`, `11 − 2.`],
    [`哪種契約每季測試？`, `Which covenant is tested every quarter?`, [[`發生性契約`, `An incurrence covenant`], [`維持性契約`, `A maintenance covenant`], [`贖回保護`, `Call protection`]], 1, `讓貸款人及早介入。`, `It lets lenders act early.`],
    [`尚未盈利的初創公司，最可能使用：`, `A start-up not yet profitable is most likely to use:`, [[`浮息的槓桿貸款`, `A leveraged loan`], [`公開發行的高收益債`, `A high-yield bond`], [`附認股權證的創業貸款`, `Venture debt with warrants`]], 2, `靠下一輪融資還款。`, `It is repaid from the next round.`]
  ],
  terms: [
    [`夾層債`, `Mezzanine debt`, `介乎優先債與股本的次級融資。`, `Junior finance between senior debt and equity.`],
    [`一體化貸款`, `Unitranche debt`, `合併優先和次級的單一貸款。`, `A single loan combining senior and junior debt.`],
    [`實物支付利息`, `Payment-in-kind (PIK) interest`, `加入本金而非以現金支付的利息。`, `Interest added to principal instead of paid in cash.`],
    [`維持性契約`, `Maintenance covenant`, `定期測試的財務條款。`, `A financial term tested at regular intervals.`],
    [`固定費用覆蓋率`, `Fixed-charge coverage ratio`, `扣除資本開支和稅後的盈利對利息和還本的覆蓋。`, `Earnings after capex and tax over interest and principal.`]
  ]
});
