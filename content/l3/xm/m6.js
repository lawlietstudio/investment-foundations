/* CFA Level III · Private Markets Pathway · LM6 — Private Real Estate Investments (original content) */
IF.addModule({
  id: 'l3xm6',
  intro: [
    `每座物業都獨一無二，價值取決於地點、租約和融資。本單元說明物業特點、價值來源、發展和翻新項目的估值，以及林地和農地。`,
    `Every property is unique, and its value rests on location, leases and finance. This module covers features, value drivers, valuing developments and renovations, and timberland and farmland.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`特點、策略和價值來源`, `Features, strategies and drivers`],
      blocks: [
        ['p', `私人物業的特點：獨特、不可分割、流動性低、交易成本高、需要管理、大量使用槓桿、估值靠評估、受本地市場和法規影響。`, `Private property is unique, indivisible, illiquid, costly to trade, needs management, is heavily leveraged, valued by appraisal and shaped by local markets and rules.`],
        ['tbl', { head: [[`策略`, `Strategy`], [`內容`, `What it is`], [`回報來源`, `Return from`]], rows: [
          [[`核心`, `Core`], [`優質地點、長約、低槓桿`, `Prime, long leases, low leverage`], [`主要是收入`, `Mostly income`]],
          [[`核心增益`, `Core-plus`], [`小量改善或再出租`, `Slight improvement or releasing`], [`收入加少量增值`, `Income plus some growth`]],
          [[`增值`, `Value-add`], [`翻新、重新定位、提升出租率`, `Renovate, reposition, lease up`], [`收入和增值各半`, `Income and growth`]],
          [[`機會型`, `Opportunistic`], [`發展、困境、土地`, `Development, distress, land`], [`主要是增值`, `Mostly growth`]]] }],
        ['f', [`價值 = NOI ÷ 資本化率；資本化率 ≈ 折現率 − NOI 增長率`, `Value = NOI ÷ cap rate; cap rate ≈ discount rate − NOI growth`], ``],
        ['p', `<b>經濟因素</b>：寫字樓看就業和辦公模式；零售看消費和網購；住宅看人口、家庭數目和負擔能力；工業和物流看貿易和電商；數據中心看運算需求和電力供應。<b>租約</b>：長約像債券，短約（酒店、住宅）較能追上通脹。`, `<b>Economic drivers</b>: offices follow jobs and working patterns; shops, spending and e-commerce; housing, population, households and affordability; logistics, trade and online sales; data centres, computing demand and power. <b>Leases</b>: long ones behave like bonds; short ones (hotels, flats) keep up better with inflation.`],
        ['w', 'recap', {}],
        ['key', `核心收租，機會型賺增值。長約像債券，短約抗通脹。`, `Core collects rent; opportunistic seeks growth. Long leases act like bonds, short ones resist inflation.`]
      ]
    },
    {
      id: 'l2',
      title: [`盡職審查、融資和估值`, `Due diligence, finance and valuation`],
      blocks: [
        ['p', `<b>盡職審查</b>：租約和租客信用、實際出租率、樓宇狀況、環境污染、業權和規劃、氣候實體風險、市場供應、營運合作夥伴（發展商）的紀錄，以及資本開支需要。`, `<b>Due diligence</b> covers leases and tenant credit, true occupancy, building condition, contamination, title and zoning, physical climate risk, local supply, the operating partner's record, and capex needs.`],
        ['p', `<b>合營結構</b>：機構投資者出資約九成，營運夥伴出一成並負責管理，按 IRR 門檻逐級取得較高分成（promote）。`, `<b>Joint ventures</b>: an institution puts in some 90% and the operating partner 10% plus the work, earning a rising share (the promote) as IRR hurdles are passed.`],
        ['f', [`成本收益率 = 穩定後 NOI ÷ 總成本；發展利差 = 成本收益率 − 市場資本化率`, `Yield on cost = stabilised NOI ÷ total cost; development spread = yield on cost − market cap rate`], ``],
        ['ex', `例子：翻新項目`, `Example: a renovation`, `以 1 億買入 NOI 500 萬的寫字樓（資本化率 5%），投入 1,500 萬翻新，兩年後 NOI 750 萬。成本收益率 = 7.5 ÷ 115 = 6.5%。如退出資本化率 5.5%，價值 1.364 億，利潤 2,140 萬。但退出資本化率升至 6.5%，價值 1.154 億，幾乎沒有利潤。`, `Buy an office for $100 million with NOI of $5 million (a 5% cap rate), spend $15 million, and NOI reaches $7.5 million in two years. Yield on cost is 7.5 ÷ 115 = 6.5%. At an exit cap rate of 5.5% it is worth $136.4 million, a gain of $21.4 million; at 6.5%, $115.4 million, hardly any.`],
        ['p', `<b>槓桿效果</b>：資產收益率高於借貸成本，槓桿提高現金回報（正槓桿）；低於則相反。再融資風險：到期時利率上升或價值下跌，新貸款可能不足以償還舊貸款。`, `<b>Leverage</b> lifts cash return if the property yields more than the loan costs (positive leverage), and cuts it otherwise. Refinancing risk: if rates rise or values fall by maturity, a new loan may not cover the old.`],
        ['key', `發展利差要足以補償建築、出租和融資風險。`, `The development spread must pay for construction, leasing and funding risk.`]
      ]
    },
    {
      id: 'l3',
      title: [`林地、農地和資產配置`, `Timberland, farmland and allocation`],
      blocks: [
        ['tbl', { head: [[``, ``], [`林地`, `Timberland`], [`農地`, `Farmland`]], rows: [
          [[`回報來源`, `Return from`], [`樹木生長、木材價格、土地`, `Tree growth, timber prices, land`], [`作物收入或地租、土地`, `Crop income or rent, land`]],
          [[`時機彈性`, `Timing`], [`價低時可延遲砍伐，樹木繼續生長`, `Can delay harvest when prices are low; trees keep growing`], [`每年收成，彈性低；一年生作物可改種`, `Yearly harvest, little flexibility; annual crops can be switched`]],
          [[`風險`, `Risks`], [`火災、蟲害、氣候、住屋建造周期`, `Fire, pests, climate, housing cycle`], [`天氣、商品價格、水資源、貿易政策`, `Weather, commodity prices, water, trade policy`]],
          [[`其他`, `Also`], [`碳信用收入`, `Carbon credit income`], [`永久作物（果樹）投入大、年期長`, `Permanent crops (orchards) need more capital and time`]]] }],
        ['p', `兩者與股債相關性低，並有一定抗通脹能力；但市場規模小、流動性低，需要專門營運者。`, `Both have low correlation with stocks and bonds and some inflation protection, but markets are small and illiquid and need specialist operators.`],
        ['p', `<b>資產配置</b>：私人物業提供收入、分散和部分抗通脹。以估值計算的回報受平滑影響，低估波幅；上市 REIT 短期跟隨股市，長期接近物業。物業類型和地區分散，往往較單一大樓重要。`, `<b>In allocation</b>, private property gives income, diversification and partial inflation protection. Appraisal returns are smoothed and understate volatility; listed REITs follow equities in the short run and property in the long run. Diversifying by type and place matters more than any one building.`],
        ['w', 'essay', { s: [`Cedar 基金研究以 2.4 億元購入一座商場，NOI 1,200 萬元，六成以五年期息口 5.5%、只付利息的貸款融資。計劃投入 3,000 萬元（全以股本支付）改建為商住混合，三年後 NOI 升至 1,700 萬元；屆時預期資本化率 5.75%。`, `The Cedar fund is studying a shopping centre at $240 million with NOI of $12 million, financed 60% by a five-year interest-only loan at 5.5%. It would spend $30 million, all equity, converting it to mixed use, raising NOI to $17 million in three years, when it expects a cap rate of 5.75%.`], qs: [
          { q: [`計算買入資本化率和首年現金回報（改建前），並說明槓桿是正還是負。`, `Calculate the going-in cap rate and first-year cash-on-cash return before the works, and say whether leverage is positive or negative.`], a: [[`資本化率 12 ÷ 240 = 5.0%。`, `Cap rate 12 ÷ 240 = 5.0%.`, 1], [`貸款 1.44 億，利息 792 萬；（12 − 7.92）÷ 96 = 4.25%。`, `Loan $144 million, interest $7.92 million; (12 − 7.92) ÷ 96 = 4.25%.`, 2], [`負槓桿：借貸成本 5.5% 高於資產收益率 5.0%。`, `Negative: the loan costs 5.5% against a 5.0% yield.`, 1]] },
          { q: [`計算成本收益率、發展利差和三年後價值。`, `Calculate yield on cost, development spread and value in three years.`], a: [[`17 ÷ 270 = 6.3%；利差 0.55%。`, `17 ÷ 270 = 6.3%; spread 0.55%.`, 2], [`17 ÷ 5.75% = 2.957 億。`, `17 ÷ 5.75% = $295.7 million.`, 1]] },
          { q: [`判斷是否值得，並指出一項關鍵風險。`, `Judge whether it is worthwhile and name one key risk.`], a: [[`增值約 2,570 萬，相對 1.26 億股本三年只有約兩成，利差薄，未必足以補償風險。`, `Added value is about $25.7 million, some 20% on $126 million of equity over three years; the spread is thin for the risk.`, 2], [`風險：資本化率再升 0.5% 便幾乎抹去利潤；或規劃批准、建築超支、出租。`, `Risk: another 0.5% on the cap rate wipes out nearly all the gain; or planning, cost overruns, leasing.`, 1]] }] }],
        ['key', `資本化率微升，已可吃掉整個發展利潤。`, `A small rise in cap rates can eat the whole development profit.`]
      ]
    }
  ],
  quiz: [
    [`NOI 8，資本化率 4%。價值是？`, `NOI is 8 and the cap rate 4%. Value is:`, [[`32`, `32`], [`200`, `200`], [`320`, `320`]], 1, `8 ÷ 0.04。`, `8 ÷ 0.04.`],
    [`總成本 80，穩定後 NOI 6，市場資本化率 6%。發展利差是？`, `Total cost is 80, stabilised NOI 6 and the market cap rate 6%. The development spread is:`, [[`1.5%`, `1.5%`], [`7.5%`, `7.5%`], [`0.5%`, `0.5%`]], 0, `7.5% − 6%。`, `7.5% − 6%.`],
    [`哪種策略最依賴增值？`, `Which strategy relies most on capital growth?`, [[`核心`, `Core`], [`核心增益`, `Core-plus`], [`機會型`, `Opportunistic`]], 2, `包括發展和土地。`, `It includes development and land.`],
    [`木材價格低迷時，林地投資者可以：`, `When timber prices are low, a timberland investor can:`, [[`延遲砍伐，讓樹木生長`, `Delay harvest and let trees grow`], [`改種樹木一年一造`, `Switch to a yearly tree crop`], [`必須立即砍伐`, `Do nothing but cut at once`]], 0, `具時機選擇權。`, `It holds a timing option.`],
    [`物業收益率 6%，貸款利率 7%。槓桿會：`, `A property yields 6% and the loan costs 7%. Leverage will:`, [[`提高現金回報`, `Raise cash return`], [`降低現金回報`, `Lower cash return`], [`沒有影響`, `Have no effect`]], 1, `負槓桿。`, `This is negative leverage.`],
    [`哪類租約最能追上通脹？`, `Which leases best keep up with inflation?`, [[`20 年固定租金`, `Twenty-year fixed rent`], [`10 年固定租金`, `Ten-year fixed rent`], [`酒店每晚房價`, `Nightly hotel rates`]], 2, `可每日調整。`, `They can be reset daily.`]
  ],
  terms: [
    [`成本收益率`, `Yield on cost`, `穩定後 NOI 除以項目總成本。`, `Stabilised NOI divided by total project cost.`],
    [`發展利差`, `Development spread`, `成本收益率與市場資本化率之差。`, `Yield on cost minus the market cap rate.`],
    [`附帶權益（promote）`, `Promote`, `營運夥伴超過門檻後的額外分成。`, `The operating partner's extra share above a hurdle.`],
    [`現金回報率`, `Cash-on-cash return`, `股本每年收到的現金除以投入股本。`, `Yearly cash to equity divided by equity invested.`],
    [`永久作物`, `Permanent crops`, `多年生作物，例如果樹和葡萄。`, `Crops from lasting plants, such as orchards and vines.`]
  ]
});
