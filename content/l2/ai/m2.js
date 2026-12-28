/* CFA Level II · Alternative Investments · LM2 — Overview of Types of Real Estate Investment (original content) */
IF.addModule({
  id: 'l2ai2',
  intro: [
    `房地產每一項都不同，交易不頻密，亦離不開管理。本單元說明房地產的投資特點和在組合中的角色、四大商業物業的需求和租約、三種估值方法和盡職審查，以及房地產指數的偏差。`,
    `Every property is different, trades rarely and needs managing. This module covers the features of real estate and its role in a portfolio, demand and leases for the four main commercial types, the three valuation approaches and due diligence, and the biases in real estate indexes.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`特點、形式和組合角色`, `Features, forms and portfolio role`],
      blocks: [
        ['tbl', { head: [[``, ``], [`股權`, `Equity`], [`債務`, `Debt`]], rows: [
          [[`私人`, `Private`], [`直接擁有、合夥、私募基金`, `Direct ownership, partnerships, private funds`], [`按揭貸款`, `Mortgages`]],
          [[`上市`, `Public`], [`房地產投資信託（REIT）、房地產營運公司`, `REITs, real estate operating companies`], [`商業按揭抵押證券、按揭 REIT`, `CMBS, mortgage REITs`]]] }],
        ['p', `估值時要留意的特點：<b>獨特而不可移動</b>（地點是關鍵）、<b>單位金額大</b>、<b>需要主動管理</b>、<b>交易成本高</b>、<b>會折舊</b>（但土地不會）、<b>依賴信貸</b>（利率上升令價值下跌）、<b>流動性低</b>，以及<b>價格難以確定</b>。`, `Features that matter for valuation: <b>unique and immovable</b> (location is key), <b>large units</b>, <b>active management</b> needed, <b>high transaction costs</b>, <b>depreciation</b> (though not of land), <b>dependence on credit</b> (higher rates lower values), <b>illiquidity</b> and <b>uncertain prices</b>.`],
        ['p', `<b>投資理由</b>：現時收入、資本增值、通脹對沖（租金和重置成本隨通脹上升）、分散風險，以及稅務優惠。`, `<b>Reasons to invest</b>: current income, capital growth, an inflation hedge (rents and replacement costs rise with prices), diversification and tax benefits.`],
        ['tbl', { head: [[`風險`, `Risk`], [`例子`, `Example`]], rows: [
          [[`需求`, `Demand`], [`經濟衰退、人口外流、網購取代商店`, `Recession, population loss, e-commerce replacing shops`]],
          [[`供應`, `Supply`], [`建造需時，完成時需求已經轉弱`, `Long building times: demand has weakened by completion`]],
          [[`估值`, `Valuation`], [`利率和資本化率上升`, `Higher rates and cap rates`]],
          [[`營運`, `Operations`], [`管理不善、成本超支、租約糾紛`, `Poor management, cost overruns, lease disputes`]],
          [[`槓桿`, `Leverage`], [`貸款與價值比率高，放大虧損`, `High loan-to-value magnifies losses`]],
          [[`環境和法律`, `Environment, legal`], [`土地污染、氣候風險、業權問題`, `Contamination, climate risk, title problems`]]] }],
        ['key', `房地產像債券（租金固定）又像股票（剩餘價值不確定）。槓桿和利率是價值的兩大風險。`, `Real estate is part bond (contracted rent) and part equity (uncertain residual value). Leverage and interest rates are its two big value risks.`]
      ]
    },
    {
      id: 'l2',
      title: [`物業類型和租約`, `Property types and leases`],
      blocks: [
        ['tbl', { head: [[`類型`, `Type`], [`需求來源`, `Demand driver`], [`租約特點`, `Lease features`]], rows: [
          [[`寫字樓`, `Office`], [`就業增長，尤其金融和專業服務；遙距工作是不利因素`, `Job growth, especially finance and services; remote work hurts`], [`多為 5 至 10 年；毛租、淨租或雙方分擔`, `Often 5–10 years; gross, net or shared costs`]],
          [[`工業和物流`, `Industrial`], [`整體經濟、進出口、電子商貿`, `The wider economy, trade, e-commerce`], [`多為淨租約，租戶承擔營運開支`, `Mostly net leases; tenants pay operating costs`]],
          [[`零售`, `Retail`], [`消費開支、人口、收入`, `Consumer spending, population, incomes`], [`基本租金加銷售額分成；主力租戶租金較低`, `Base rent plus a share of sales; anchors pay less`]],
          [[`住宅大廈`, `Multifamily`], [`人口、租樓與買樓的相對成本、按揭利率`, `Population, cost of renting against buying, mortgage rates`], [`一般一年`, `Usually one year`]]] }],
        ['f', [`百分比租金 = 分成率 ×（銷售額 − 自然分界點）`, `Percentage rent = rate × (sales − natural breakpoint)`], `自然分界點 = 基本租金 ÷ 分成率`, `Natural breakpoint = base rent ÷ rate`],
        ['ex', `例子：商店的租金`, `Example: a shop's rent`, `基本租金每年 24 萬元，分成率 8%，自然分界點 = 300 萬。銷售額 380 萬，百分比租金 = 8% × 80 萬 = 6.4 萬，全年租金 30.4 萬元。`, `Base rent is $240,000 a year and the rate 8%, so the natural breakpoint is $3.0 million. On sales of $3.8 million, percentage rent is 8% × $800,000 = $64,000 and total rent $304,000.`],
        ['p', `<b>租約年期</b>影響通脹保障：短租約（住宅、酒店）很快可以加租，適合通脹時期；長租約收入穩定，但可能追不上市價。<b>淨租約</b>把營運開支的通脹風險轉給租戶；<b>毛租約</b>則由業主承擔。`, `<b>Lease length</b> shapes inflation protection. Short leases (homes, hotels) reprice quickly, good in inflation; long ones are steady but may fall behind the market. <b>Net leases</b> pass cost inflation to tenants; under <b>gross leases</b> the landlord bears it.`],
        ['key', `寫字樓看就業，工業看貿易和物流，零售看消費，住宅看人口和置業負擔。租約條款決定誰承擔通脹。`, `Office follows jobs, industrial trade and logistics, retail spending, multifamily population and housing costs. Lease terms decide who bears inflation.`]
      ]
    },
    {
      id: 'l3',
      title: [`估值方法、盡職審查和指數`, `Valuation, due diligence and indexes`],
      blocks: [
        ['ul', [`<b>收入法</b>：把 NOI 資本化，或折現多年現金流。`, `<b>成本法</b>：土地價值 + 重置成本 − 折舊（實體、功能和外在陳舊）；適合少有交易的特殊物業。`, `<b>銷售比較法</b>：以近期相似成交，按大小、樓齡、地點和市況調整。`], [`<b>Income approach</b>: capitalise NOI or discount several years of cash flow.`, `<b>Cost approach</b>: land + replacement cost − depreciation (physical, functional and external obsolescence); suits special properties that rarely trade.`, `<b>Sales comparison approach</b>: recent similar sales, adjusted for size, age, location and market conditions.`]],
        ['f', [`價值 = NOI<sub>1</sub> ÷ 資本化率；資本化率 = 折現率 − 增長率`, `Value = NOI<sub>1</sub> ÷ cap rate; cap rate = discount rate − growth rate`], `NOI = 有效總收入 − 營運開支（不扣利息、折舊和所得稅）`, `NOI = effective gross income − operating expenses, before interest, depreciation and income tax`],
        ['ex', `例子：收入法和成本法`, `Example: income and cost approaches`, `全部租出的租金 360 萬元，空置和壞帳 5%，營運開支 102 萬。NOI = 342 − 102 = 240 萬元。資本化率 6%，價值 4,000 萬元。成本法：土地 1,200 萬 + 重置成本 3,500 萬 − 折舊 900 萬 = 3,800 萬元。兩者相差 5%，互相支持。`, `Fully let rent is $3.60 million, vacancy and bad debts 5% and operating expenses $1.02 million, so NOI is 3.42 − 1.02 = $2.40 million. At a 6% cap rate the property is worth $40 million. By cost: land $12 million + replacement $35 million − depreciation $9 million = $38 million. The two are within 5% and support each other.`],
        ['ex', `例子：加入融資`, `Example: adding a loan`, `買價 4,000 萬，貸款 2,400 萬（貸款與價值比率 60%），每年還本付息 160 萬。首年槓桿股本回報（cash-on-cash）=（240 − 160）÷ 1,600 = 5.0%。償債備付率 = 240 ÷ 160 = 1.5 倍。`, `On a $40 million purchase with a $24 million loan (60% loan-to-value) and debt service of $1.6 million a year, the first-year cash-on-cash return is (2.4 − 1.6) ÷ 16 = 5.0%. Debt service coverage is 2.4 ÷ 1.6 = 1.5 times.`],
        ['p', `<b>盡職審查</b>包括：租約和租戶付款紀錄、營運帳目、業權、環境報告、工程檢查、測量和分區規劃、保險和稅務。省卻這些步驟，日後可能要付更大代價。`, `<b>Due diligence</b> covers leases and tenants' payment history, operating accounts, title, environmental reports, engineering inspection, survey and zoning, insurance and tax. Skipping it can cost far more later.`],
        ['h3', `房地產指數`, `Real estate indexes`],
        ['f', [`估值為本的回報 = [NOI − 資本開支 +（期末市值 − 期初市值）] ÷ 期初市值`, `Appraisal-based return = [NOI − capital expenditure + (end value − beginning value)] ÷ beginning value`], ``, ``],
        ['ul', [`<b>估值為本指數</b>：由估值師的數字編製，滯後於市場，令回報平滑，低估波幅和與其他資產的相關性，使最優配置比例偏高。可以作「反平滑」調整。`, `<b>交易為本指數</b>：用重複銷售或特徵迴歸，較及時，但有隨機雜訊，成交樣本亦可能有偏差。`, `<b>上市房地產指數</b>：及時，但包含股票市場波動和槓桿。`], [`<b>Appraisal-based indexes</b> use valuers' figures. They lag, smooth returns and understate volatility and correlation, so an optimiser allocates too much. They can be "unsmoothed".`, `<b>Transaction-based indexes</b> use repeat sales or hedonic regression. More timely, but noisy, and the sales sample may be biased.`, `<b>Listed indexes</b> are timely but carry stock market swings and leverage.`]],
        ['w', 'smooth', {}],
        ['key', `資本化率 = 折現率 − 增長率。估值為本指數低估風險，用於資產配置前要作調整。`, `Cap rate = discount rate − growth. Appraisal-based indexes understate risk, so adjust them before using them for allocation.`]
      ]
    }
  ],
  quiz: [
    [`NOI 是 180 萬，折現率 9%，增長率 2%。物業價值約？`, `NOI is $1.8 million, the discount rate 9% and growth 2%. The property is worth about:`, [[`2,000 萬`, `$20.0 million`], [`2,571 萬`, `$25.7 million`], [`1,636 萬`, `$16.4 million`]], 1, `資本化率 7%；1.8 ÷ 0.07 = 25.7。`, `The cap rate is 7%; 1.8 ÷ 0.07 = 25.7.`],
    [`哪類物業的租約通常最短，最快可以加租？`, `Which property type usually has the shortest leases?`, [[`住宅大廈`, `Multifamily`], [`寫字樓`, `Office`], [`工業大廈`, `Industrial`]], 0, `一般一年一約。`, `Leases usually run one year.`],
    [`基本租金 10 萬，分成率 5%，銷售額 260 萬。全年租金是？`, `Base rent is $100,000, the percentage rate 5% and sales $2.6 million. Total rent is:`, [[`23 萬`, `$230,000`], [`10 萬`, `$100,000`], [`13 萬`, `$130,000`]], 2, `分界點 200 萬；5% × 60 萬 = 3 萬，加 10 萬。`, `The breakpoint is $2.0 million; 5% × $600,000 = $30,000, plus $100,000.`],
    [`估值一間很少買賣的教堂，最合適的方法是？`, `The best approach for a church that almost never trades is:`, [[`收入法`, `Income`], [`成本法`, `Cost`], [`銷售比較法`, `Sales comparison`]], 1, `沒有收入，亦缺乏可比成交。`, `It has no income and no comparable sales.`],
    [`計算 NOI 時，哪項不應扣除？`, `Which should not be deducted in computing NOI?`, [[`按揭利息`, `Mortgage interest`], [`物業保險`, `Property insurance`], [`維修開支`, `Maintenance`]], 0, `NOI 是融資前的數字。`, `NOI is before financing.`],
    [`把估值為本指數直接用於資產配置模型，結果最可能是？`, `Using an appraisal-based index directly in an optimiser most likely leads to:`, [[`配置過低，因波幅被高估`, `Too little, as volatility is overstated`], [`沒有影響`, `No effect at all`], [`配置過高，因波幅被低估`, `Too much, as volatility is understated`]], 2, `平滑令風險和相關性看來偏低。`, `Smoothing makes risk and correlation look low.`],
    [`期初市值 200，NOI 11，資本開支 3，期末市值 206。該期回報是？`, `Beginning value is 200, NOI 11, capex 3 and end value 206. The return is:`, [[`7.0%`, `7.0%`], [`8.5%`, `8.5%`], [`5.5%`, `5.5%`]], 0, `(11 − 3 + 6) ÷ 200 = 7.0%。`, `(11 − 3 + 6) ÷ 200 = 7.0%.`],
    [`高通脹時，哪種租約對業主最有利？`, `Which lease best protects a landlord in high inflation?`, [[`長年期毛租約，租金固定`, `A long gross lease at fixed rent`], [`短年期淨租約`, `A short-term net lease`], [`長年期淨租約，租金固定`, `A long net lease at fixed rent`]], 1, `可以很快加租，營運成本亦由租戶承擔。`, `Rent resets quickly and tenants bear operating costs.`]
  ],
  terms: [
    [`淨營運收入`, `Net operating income (NOI)`, `物業收入減營運開支，未計融資和所得稅。`, `Property income less operating expenses, before financing and income tax.`],
    [`資本化率`, `Capitalisation rate (cap rate)`, `下年 NOI 除以物業價值。`, `Next year's NOI divided by property value.`],
    [`淨租約`, `Net lease`, `租戶承擔營運開支的租約。`, `A lease under which the tenant pays operating expenses.`],
    [`百分比租金`, `Percentage rent`, `按租戶銷售額計算的額外租金。`, `Extra rent based on a tenant's sales.`],
    [`功能陳舊`, `Functional obsolescence`, `因設計過時而減少的價值。`, `Loss of value from an outdated design.`],
    [`重複銷售指數`, `Repeat-sales index`, `以同一物業的先後成交價編製的指數。`, `An index built from successive sales of the same property.`]
  ]
});
