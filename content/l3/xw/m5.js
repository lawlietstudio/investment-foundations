/* CFA Level III · Private Wealth Pathway · LM5 — Preserving the Wealth (original content) */
IF.addModule({
  id: 'l3xw5',
  intro: [
    `早逝、傷殘、長壽、通脹和匯率都可侵蝕財富。本單元說明人力資本的風險、保險金額的計算，以及保護購買力和管理貨幣風險的方法。`,
    `Early death, disability, long life, inflation and exchange rates can all erode wealth. This module covers risks to human capital, how much insurance to buy, and ways to protect purchasing power and manage currency risk.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`人力資本的風險`, `Risks to human capital`],
      blocks: [
        ['tbl', { head: [[`風險`, `Risk`], [`影響`, `Effect`], [`主要工具`, `Main tool`]], rows: [
          [[`收入（失業、行業衰退）`, `Earnings (job loss, industry decline)`], [`工資中斷`, `Wages stop`], [`應急資金、進修、分散收入`, `Emergency fund, training, other income`]],
          [[`傷殘和重病`, `Disability and illness`], [`收入停止而支出上升`, `Income stops and costs rise`], [`傷殘、危疾、醫療保險`, `Disability, critical illness, health cover`]],
          [[`早逝`, `Premature death`], [`家人失去收入`, `Family loses income`], [`人壽保險`, `Life insurance`]],
          [[`長壽`, `Longevity`], [`資產先於生命耗盡`, `Money runs out first`], [`年金、延遲退休金`, `Annuities, deferred pension`]],
          [[`責任和財產`, `Liability and property`], [`索償侵蝕資產`, `Claims eat into assets`], [`責任和家居保險`, `Liability and home cover`]]] }],
        ['p', `<b>四種處理方法</b>：避免、減低、轉移（保險）、自留。概率低而損失大：投保；概率高而損失小：自留；兩者皆高：避免；兩者皆低：自留。`, `<b>Four responses</b>: avoid, reduce, transfer (insure) or retain. Insure what is unlikely but severe; retain what is frequent but small; avoid what is both; retain what is neither.`],
        ['p', `人力資本愈大，保險需要愈大；金融財富愈多，需要愈少。人力資本風險高（像股票）時，其現值較低，保險需要稍減，但應急資金需要較多。`, `The larger human capital is, the more cover is needed; the greater financial wealth, the less. Risky, equity-like human capital has a lower present value, so slightly less life cover but a larger emergency fund.`],
        ['w', 'sort', { title: [`保險還是自留？`, `Insure or retain?`], cats: [[`投保`, `Insure`], [`自留`, `Retain`]], items: [
          [[`35 歲獨力養家者早逝`, `Early death of a 35-year-old sole earner`], 0, [`概率低、損失極大`, `Unlikely but severe`]],
          [[`手機屏幕破裂`, `A cracked phone screen`], 1, [`損失小`, `The loss is small`]],
          [[`外科醫生手部受傷`, `A surgeon's hand injury`], 0, [`職業定義傷殘保險`, `Own-occupation disability cover`]],
          [[`超高淨值客戶的汽車碰撞自負額`, `The deductible on a wealthy client's car damage`], 1, [`提高自負額可節省保費`, `A higher deductible saves premium`]]] }],
        ['key', `少見而嚴重的才投保。`, `Insure what is rare and severe.`]
      ]
    },
    {
      id: 'l2',
      title: [`管理人力資本風險`, `Managing human capital risk`],
      blocks: [
        ['tbl', { head: [[`人壽`, `Life cover`], [`特點`, `Features`], [`適合`, `Suits`]], rows: [
          [[`定期`, `Term`], [`固定年期、保費低、沒有現金價值`, `Set period, low premium, no cash value`], [`育兒和按揭期`, `While raising children or paying a mortgage`]],
          [[`終身`, `Whole life`], [`終身保障、固定保費、有現金價值`, `Lifelong, level premium, cash value`], [`遺產稅、傳承`, `Estate tax, legacy`]],
          [[`萬用`, `Universal`], [`保費和保額靈活`, `Flexible premium and cover`], [`需要變動者`, `Changing needs`]]] }],
        ['f', [`人命價值法 = 稅後收入減本人開支的現值；需要分析法 = 家庭需要現值 − 其他資源`, `Human life value = PV of after-tax income less own expenses; needs analysis = PV of family needs − other resources`], ``],
        ['w', 'insneed', {}],
        ['ex', `例子：兩種方法，兩個答案`, `Example: two methods, two answers`, `年薪 12 萬，本人開支 3 萬，餘 20 年，折現率 3%。人命價值：9 萬 × 14.88 = 134 萬。需要分析：家庭每年 8 萬，35 年：171.9 萬；減配偶收入 4 萬，20 年：59.5 萬；加還債等 40 萬 = 152.4 萬；減現有資產 70 萬，需加買 82.4 萬。`, `Pay is $120,000, own expenses $30,000, 20 years remain and the rate is 3%. Human life value: 90,000 × 14.88 = $1.34 million. Needs: $80,000 a year for 35 years is $1.719 million; less a spouse's $40,000 for 20 years, $595,000; plus $400,000 of debts and costs, $1.524 million. Less existing assets of $700,000, the extra cover is $824,000.`],
        ['p', `<b>傷殘保險</b>條款：定義（不能從事<b>本身職業</b>，抑或任何職業）、等候期、保障年期、保額（薪金的 60–70%）、通脹調整。`, `<b>Disability</b> terms: definition (unable to do <b>own occupation</b> or any), waiting period, benefit period, amount (60–70% of pay), inflation adjustment.`],
        ['p', `<b>年金</b>：即期或遞延；固定或變動；單人或聯合。年紀愈大、性別和健康令預期壽命愈短，派付愈高；利率愈高，派付亦愈高。適合害怕活得太久、無意留遺產、欠其他終身收入的人。`, `<b>Annuities</b> are immediate or deferred, fixed or variable, single or joint. Payouts rise with age, shorter life expectancy and interest rates. They suit people who fear outliving assets, have little wish to leave an estate and lack other lifetime income.`],
        ['key', `定期人壽買時間，終身人壽買傳承。`, `Term cover buys time; whole life funds a legacy.`]
      ]
    },
    {
      id: 'l3',
      title: [`通脹和匯率`, `Inflation and exchange rates`],
      blocks: [
        ['p', `3% 通脹下，購買力約 24 年減半。富裕家庭的<b>個人通脹</b>（教育、醫療、旅遊、服務）往往高於官方指數，所以規劃時應用自己的支出組合估計。`, `At 3% inflation, purchasing power halves in about 24 years. A wealthy family's <b>personal inflation</b> (schooling, health, travel, services) often exceeds the official index, so plan with its own spending mix.`],
        ['tbl', { head: [[`工具`, `Tool`], [`抗通脹`, `Inflation protection`]], rows: [
          [[`通脹掛鈎債券`, `Inflation-linked bonds`], [`直接，但實質利率上升時價格下跌`, `Direct, but prices fall when real yields rise`]],
          [[`股票`, `Equities`], [`長期好，短期對突發通脹差`, `Good in the long run, poor against sudden inflation`]],
          [[`物業和基建`, `Property and infrastructure`], [`租金或收費可調整`, `Rents and tolls adjust`]],
          [[`商品和黃金`, `Commodities, gold`], [`對突發通脹反應快；波動，黃金不穩定`, `Quick response to surprises; volatile, gold unreliable`]],
          [[`名義債券、現金`, `Nominal bonds, cash`], [`債券最差；短期現金利率可跟隨上升`, `Bonds worst; short cash rates can follow`]]] }],
        ['p', `<b>稅的角色</b>：通脹令名義增值也要課稅。回報 5%、通脹 3%、稅率 30%：稅後 3.5%，實質只有約 0.5%。`, `<b>Tax makes it worse</b>, as nominal gains are taxed. With a 5% return, 3% inflation and 30% tax, the after-tax return is 3.5% and about 0.5% real.`],
        ['p', `<b>貨幣</b>：基準是將來<b>支出的貨幣</b>。方法：以支出貨幣持有相應資產（自然對沖）、按揭或貸款用資產的貨幣、遠期或期權對沖，以及分散。債券宜多對沖，股票可少對沖，近期支出應全數配對。`, `<b>Currency</b>: the reference is the money in which you will <b>spend</b>. Hold assets in that currency (natural hedge), borrow in the asset's currency, hedge with forwards or options, and diversify. Hedge bonds more, equities less, and match near-term spending in full.`],
        ['w', 'fxhedge', {}],
        ['w', 'essay', { s: [`Mateo（40 歲）是工程師，稅後年薪 15 萬元，本人開支 4 萬元；妻子不工作，三名子女。工作尚餘 25 年。金融資產 30 萬元，全數為本國 10 年期名義國債；按揭 35 萬元。沒有保險。五年後長女會到歐洲讀大學，四年合共 24 萬歐元。`, `Mateo, 40, is an engineer with after-tax pay of $150,000 and own expenses of $40,000. His wife isn't employed and they have three children. He has 25 working years left. Financial assets of $300,000 are all in ten-year nominal government bonds at home; the mortgage is $350,000. They have no insurance. In five years their eldest will study in Europe, at €240,000 in total over four years.`], qs: [
          { q: [`以人命價值法和 4% 折現率，估算人壽保險需要（25 年年金系數 15.62），並建議種類。`, `Estimate life cover by the human life value method at 4% (25-year annuity factor 15.62), and recommend a type.`], a: [[`11 萬 × 15.62 = 172 萬元。`, `$110,000 × 15.62 = $1.72 million.`, 2], [`定期人壽：高保額、低保費，配合養育子女和按揭年期。`, `Term life: large cover at low cost for the years of children and mortgage.`, 1]] },
          { q: [`另指出一項更可能發生而未投保的風險，並說明關鍵條款。`, `Name another uninsured and more likely risk, with a key policy term.`], a: [[`傷殘：工作期內概率高於死亡。條款：本身職業定義，保障至退休，附通脹調整。`, `Disability, likelier than death in working years. Terms: own-occupation definition, benefits to retirement, inflation adjustment.`, 2]] },
          { q: [`評論債券組合的通脹風險和留學的匯率風險，並各提一項建議。`, `Comment on the bonds' inflation risk and the currency risk of the studies, with one suggestion for each.`], a: [[`長年期名義債券受意外通脹打擊最大；加入通脹掛鈎債券和環球股票。`, `Long nominal bonds suffer most from surprise inflation; add inflation-linked bonds and global equity.`, 2], [`負債以歐元計；逐步購入歐元短中期債券或以遠期對沖，與付款日期配對。`, `The liability is in euros; build up euro bonds or hedge with forwards, matched to payment dates.`, 2]] }] }],
        ['key', `以支出的貨幣和支出的通脹規劃。`, `Plan in the currency, and at the inflation rate, of your own spending.`]
      ]
    }
  ],
  quiz: [
    [`概率低但損失極大的風險，一般應：`, `A risk that is unlikely but severe should usually be:`, [[`自留`, `Retained`], [`投保`, `Insured`], [`不理會`, `Ignored`]], 1, `把風險轉移。`, `Transfer it.`],
    [`稅後收入 10 萬，本人開支 3 萬，年金系數 12。人命價值是？`, `After-tax income is $100,000, own expenses $30,000 and the annuity factor 12. Human life value is:`, [[`84 萬`, `$840,000`], [`120 萬`, `$1.2 million`], [`36 萬`, `$360,000`]], 0, `7 萬 × 12。`, `70,000 × 12.`],
    [`哪種資產最受意外通脹打擊？`, `Which asset suffers most from unexpected inflation?`, [[`商品`, `Commodities`], [`通脹掛鈎債券`, `Inflation-linked bonds`], [`長年期名義債券`, `Long nominal bonds`]], 2, `固定現金流貶值。`, `Fixed cash flows lose value.`],
    [`外科醫生的傷殘保險，最重要的條款是：`, `For a surgeon, the key disability policy term is:`, [[`本身職業定義`, `Own-occupation definition`], [`較長等候期`, `A longer waiting period`], [`任何職業定義`, `Any-occupation definition`]], 0, `不能做手術即可索償。`, `It pays if they can't operate.`],
    [`客戶住在加拿大，但會在葡萄牙退休。貨幣規劃應以甚麼為基準？`, `A client in Canada will retire in Portugal. Currency planning should refer to the:`, [[`美元`, `US dollar`], [`歐元`, `Euro`], [`加元`, `Canadian dollar`]], 1, `將來以歐元支出。`, `Spending will be in euros.`],
    [`其他條件相同，年金派付較高的是：`, `All else equal, annuity payouts are higher for:`, [[`較年輕的人`, `A younger person`], [`聯合年金`, `A joint annuity`], [`較年長的人`, `An older person`]], 2, `預期派付年期較短。`, `Payments are expected to be fewer.`]
  ],
  terms: [
    [`人命價值法`, `Human life value method`, `以將來淨收入現值計算保額。`, `Setting cover at the present value of future net income.`],
    [`需要分析法`, `Needs analysis method`, `以家庭需要減去現有資源計算保額。`, `Setting cover at family needs less existing resources.`],
    [`長壽風險`, `Longevity risk`, `資產先於生命耗盡的風險。`, `The risk of outliving your assets.`],
    [`本身職業定義`, `Own-occupation definition`, `不能從事原有職業即屬傷殘。`, `Disabled if unable to do your own occupation.`],
    [`個人通脹率`, `Personal inflation rate`, `按個人支出組合計算的通脹。`, `Inflation measured on one's own spending mix.`]
  ]
});
