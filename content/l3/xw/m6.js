/* CFA Level III · Private Wealth Pathway · LM6 — Advising the Wealthy (original content) */
IF.addModule({
  id: 'l3xw6',
  intro: [
    `客戶可能有多本護照、再婚家庭、一間公司，或大量僱主股票。本單元說明國籍和居留規劃，以及怎樣為複雜家庭、企業主、專業人士和高層提供建議。`,
    `Clients may hold several passports, have a blended family, own a company or be loaded with employer stock. This module covers citizenship and residence, and advising complex families, business owners, professionals and executives.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`國籍、居留和複雜家庭`, `Citizenship, residence and complex families`],
      blocks: [
        ['p', `<b>國籍</b>是法律身分；<b>居留權</b>是居住權利；<b>稅務居民</b>按停留日數、住所和重心而定；<b>居籍（domicile）</b>是永久的家，往往決定遺產規則。四者可以是不同地方。少數國家按國籍徵稅，無論住在何處。`, `<b>Citizenship</b> is legal status; <b>legal residence</b> is a right to live somewhere; <b>tax residence</b> depends on days, home and centre of life; <b>domicile</b> is a permanent home, often deciding estate rules. The four may differ. A few countries tax by citizenship wherever you live.`],
        ['ul', [`<b>取得途徑</b>：出生、血緣、婚姻、入籍、投資（「黃金簽證」）。`, `<b>動機</b>：安全、出行、教育、營商、稅。只為避稅而沒有實際居住，往往不成立。`, `<b>離開時</b>：部分國家徵收<b>離境稅</b>，視同出售全部資產。`, `<b>雙重徵稅</b>：居民國與來源國衝突，以稅務協定、抵免、豁免或扣除處理。`, `<b>其他後果</b>：兵役、申報責任、強制繼承份額、原國籍會否喪失。`], [`<b>Routes</b>: birth, descent, marriage, naturalisation, investment ("golden visas").`, `<b>Motives</b>: safety, travel, schooling, business, tax. A move for tax without really living there often fails.`, `<b>On leaving</b>, some countries charge an <b>exit tax</b>, treating assets as sold.`, `<b>Double taxation</b> between residence and source is relieved by treaty, credit, exemption or deduction.`, `<b>Other effects</b>: military service, reporting, forced heirship, loss of the original nationality.`]],
        ['ex', `例子：抵免、豁免、扣除`, `Example: credit, exemption, deduction`, `外地收入 100，來源國稅率 20%，居民國 35%。抵免法：付兩者中較高的 35。豁免法：只付來源國 20。扣除法：20 + 35% × 80 = 48。`, `Foreign income is 100, taxed 20% at source and 35% at home. Credit method: pay the higher, 35. Exemption: pay only the source tax, 20. Deduction: 20 + 35% × 80 = 48.`],
        ['p', `<b>複雜家庭</b>：再婚家庭（信託可令配偶終身受益，而本金歸前段婚姻子女）；婚前協議；特殊需要成員（信託須避免影響公共福利）；離婚；家人分居多國；沒有子女的客戶；年邁父母的授權書。`, `<b>Complex families</b>: blended ones (a trust can support a spouse for life and leave capital to earlier children); prenuptial agreements; members with special needs (a trust that keeps public benefits); divorce; relatives in several countries; clients without children; powers of attorney for ageing parents.`],
        ['key', `先問：在哪裏是稅務居民？在哪裏是居籍？`, `First ask: where are you tax resident, and where are you domiciled?`]
      ]
    },
    {
      id: 'l2',
      title: [`企業主和集中持股`, `Business owners and concentrated positions`],
      blocks: [
        ['p', `企業主的人力和金融資本都壓在同一家公司，流動性低，往往同時以個人擔保借款。處理應按階段：創立（分開個人與公司財務、購買關鍵人員保險）、成長（建立公司以外的資產）、退出（提早兩至五年準備估值、稅務和接班）。`, `An owner's human and financial capital both ride on one illiquid company, often with personal guarantees. Advise by stage: start-up (separate finances, key-person cover), growth (build wealth outside), exit (prepare valuation, tax and succession two to five years ahead).`],
        ['tbl', { head: [[`公司變現`, `Monetising a business`], [`控制`, `Control`], [`特點`, `Features`]], rows: [
          [[`售予策略買家或私募基金`, `Sale to strategic buyer or PE`], [`失去`, `Lost`], [`價值最高；要課稅`, `Most value; taxable`]],
          [[`管理層或員工收購`, `Management or employee buyout`], [`逐步轉移`, `Gradual`], [`賣方多要提供融資`, `Seller often finances it`]],
          [[`傳給子女`, `Transfer to children`], [`保留於家族`, `Stays in family`], [`公平和能力問題`, `Fairness and ability`]],
          [[`資本重組`, `Recapitalisation`], [`保留大部分`, `Mostly kept`], [`取得現金，增加負債`, `Cash now, more debt`]],
          [[`上市`, `IPO`], [`攤薄`, `Diluted`], [`逐步出售`, `Sell over time`]]] }],
        ['p', `<b>集中持股</b>的處理：<b>出售再分散</b>（即時課稅）；<b>對沖</b>（買認沽、零成本領口、預付變動遠期）；<b>借貸變現</b>（領口加貸款，延遲課稅）；<b>換股基金</b>；<b>贈與或慈善</b>；<b>完成組合</b>（以其他資產抵銷其因子敞口）。`, `<b>For a concentrated position</b>: <b>sell and diversify</b> (tax now); <b>hedge</b> (puts, zero-cost collar, prepaid variable forward); <b>monetise</b> (collar plus loan, deferring tax); <b>exchange fund</b>; <b>gift or charity</b>; or a <b>completion portfolio</b> that offsets its factor exposure.`],
        ['w', 'concpos', {}],
        ['ex', `例子：要不要賣？`, `Example: to sell or not?`, `持股 500 萬，成本 50 萬，稅率 20%：即時出售交稅 90 萬，餘 410 萬分散。若繼續持有而股價跌 18%，便與交稅相等，單一股票一年內跌 18% 並不罕見。`, `Shares worth $5 million cost $500,000; at 20% tax, selling costs $900,000 and leaves $4.1 million to diversify. A fall of 18% loses as much as the tax, and a single stock can easily fall 18% in a year.`],
        ['key', `交稅的痛是肯定的，但集中的虧損可以大得多。`, `Tax is a certain pain, but a concentrated loss can be far larger.`]
      ]
    },
    {
      id: 'l3',
      title: [`專業人士、高層和其他客戶`, `Professionals, executives and others`],
      blocks: [
        ['tbl', { head: [[`客戶`, `Client`], [`特點`, `Features`], [`建議`, `Advice`]], rows: [
          [[`醫生、律師`, `Doctors, lawyers`], [`起步遲、學債、收入高而穩定、責任風險`, `Late start, student debt, high steady pay, liability`], [`傷殘和專業責任保險；盡用退休戶口；資產保護`, `Disability and malpractice cover; maximise pensions; asset protection`]],
          [[`上市公司高層`, `Listed company executives`], [`股權報酬、禁售期、內幕消息、持股要求`, `Equity pay, blackout periods, inside information, holding rules`], [`預先安排的交易計劃；分階段行使和出售`, `Pre-arranged trading plans; staged exercise and sale`]],
          [[`銀行家`, `Bankers`], [`遞延花紅、與市場相關`, `Deferred bonuses tied to markets`], [`避開金融股；較多流動性`, `Avoid financial stocks; more liquidity`]],
          [[`運動員、藝人`, `Athletes, entertainers`], [`收入高但事業短、多地課稅、受人利用`, `High pay, short careers, taxed in many places, easily exploited`], [`高儲蓄率、每年固定生活費、傷殘保險`, `Save heavily, live on a fixed allowance, disability cover`]],
          [[`退休人士`, `Retirees`], [`提款、長壽、認知衰退`, `Withdrawals, longevity, cognitive decline`], [`可信聯絡人、授權書`, `Trusted contact, power of attorney`]]] }],
        ['p', `<b>股權報酬</b>：受限股票在歸屬時一般按入息課稅；認股權在行使或出售時課稅，視乎種類。保留到期前的時間價值，與減低集中風險和稅務時機互相取捨。`, `<b>Equity pay</b>: restricted stock is generally taxed as income on vesting; options on exercise or sale, by type. Weigh remaining time value against concentration and tax timing.`],
        ['w', 'essay', { s: [`Ingrid（52 歲）是上市生物科技公司的財務總監。她持有公司股票 900 萬元（成本 60 萬元）、已歸屬認股權（內在價值 200 萬元，尚餘三年），其他資產只有 150 萬元。增值稅率 25%。公司規定高層須持股 300 萬元。她與第二任丈夫同住，前段婚姻有兩名子女。她打算四年後退休移居另一國家，原居國設離境稅。`, `Ingrid, 52, is finance chief of a listed biotech company. She holds $9 million of its stock (cost $600,000), vested options with intrinsic value of $2 million and three years left, and only $1.5 million of other assets. Capital gains tax is 25%. Executives must hold $3 million of stock. She lives with her second husband and has two children from her first marriage. She plans to retire abroad in four years; her country levies an exit tax.`], qs: [
          { q: [`解釋她的集中風險，並計算出售 600 萬元股票的稅款。`, `Explain her concentration risk and calculate the tax on selling $6 million of stock.`], a: [[`公司資產佔 1,250 萬中的 1,100 萬（88%），而且薪金和花紅亦來自同一公司。`, `Company assets are $11 million of $12.5 million (88%), and her pay comes from the same firm.`, 2], [`成本按比例 40 萬；增值 560 萬 × 25% = 140 萬元。`, `Pro rata cost is $400,000; the gain of $5.6 million × 25% = $1.4 million.`, 2]] },
          { q: [`建議一個出售方法，顧及她的職位。`, `Recommend a way to sell that respects her position.`], a: [[`她經常知悉內幕消息：在沒有重大非公開資料時，訂立預先安排的交易計劃，按日期或價格分批出售，並披露。`, `She often holds inside information: adopt a pre-arranged plan when she has none, selling in stages by date or price, with disclosure.`, 2], [`保留 300 萬元持股要求；如公司容許，餘下部分可用領口對沖。`, `Keep the $3 million required holding; hedge any remainder with a collar if company policy allows.`, 1]] },
          { q: [`就家庭和移居各提一項建議。`, `Give one recommendation for the family and one for the move.`], a: [[`家庭：信託讓丈夫終身受益，本金歸兩名子女；更新遺囑。`, `Family: a trust with income for her husband and capital for her two children; update the will.`, 2], [`移居：及早諮詢稅務意見，計算離境稅，並確定新稅務居民身分和遺產規則。`, `Move: take early tax advice, estimate the exit tax, and settle new tax residence and estate rules.`, 2]] }] }],
        ['key', `高層賣股票，先看內幕消息、禁售期和持股要求。`, `Before an executive sells: check inside information, blackout periods and holding rules.`]
      ]
    }
  ],
  quiz: [
    [`外地收入 100，來源國稅 15，居民國稅率 30%，採用抵免法。總稅款是？`, `Foreign income of 100 is taxed 15 at source; home tax is 30% with a credit. Total tax is:`, [[`45`, `45`], [`40.5`, `40.5`], [`30`, `30`]], 2, `付兩者中較高的稅。`, `You pay the higher of the two.`],
    [`想保留股票而不即時課稅，但鎖定價格並取得現金，可用：`, `To raise cash and lock in a price without selling now, use:`, [[`領口加抵押貸款`, `A collar plus a loan`], [`市價沽售`, `A market sale`], [`股息再投資`, `Dividend reinvestment`]], 0, `稅務待遇視乎地區。`, `Tax treatment varies by country.`],
    [`上市公司高層分散持股，最合適的做法是：`, `The best way for a listed firm's executive to diversify is to:`, [[`在業績公布前出售`, `Sell just before results`], [`使用預先安排的交易計劃`, `Use a pre-arranged trading plan`], [`以親友名義出售`, `Sell in relatives' names`]], 1, `避免內幕交易。`, `It avoids insider trading.`],
    [`永久的家，往往決定遺產規則的是：`, `A permanent home, which often decides estate rules, is:`, [[`居籍`, `Domicile`], [`簽證`, `A visa`], [`國籍`, `Citizenship`]], 0, `不一定與稅務居民相同。`, `It may differ from tax residence.`],
    [`事業短、收入高的運動員，首要建議是：`, `For an athlete with a short, well-paid career, the first advice is to:`, [[`買入餐廳作收入來源`, `Buy a restaurant for income`], [`多儲蓄並限制開支`, `Save heavily and cap spending`], [`借錢加大投資金額`, `Borrow to invest more`]], 1, `收入須支持數十年。`, `The income must last decades.`],
    [`再婚客戶想照顧配偶，但本金歸前段婚姻子女，可用：`, `A remarried client wants to support a spouse but leave capital to earlier children. Use:`, [[`聯名戶口`, `A joint account`], [`直接贈與配偶`, `An outright gift to the spouse`], [`配偶終身收入信託`, `A trust with spousal income`]], 2, `分開收入和本金受益人。`, `It splits income and capital beneficiaries.`]
  ],
  terms: [
    [`稅務居民`, `Tax residence`, `因居住而須在某地納稅的身分。`, `Status that makes someone taxable in a place because they live there.`],
    [`居籍`, `Domicile`, `法律上視為永久家園的地方。`, `The place the law regards as a permanent home.`],
    [`離境稅`, `Exit tax`, `放棄居留或國籍時視同出售資產的稅。`, `Tax that treats assets as sold when residence or citizenship ends.`],
    [`零成本領口`, `Zero-cost collar`, `買認沽並沽認購，期權金相抵的對沖。`, `A bought put paid for by a sold call.`],
    [`完成組合`, `Completion portfolio`, `抵銷集中持股風險特徵的組合。`, `A portfolio that offsets the risk traits of a concentrated holding.`],
    [`關鍵人員保險`, `Key-person insurance`, `公司為重要人員投保而自己受益的保險。`, `Cover on a vital employee that pays the company.`]
  ]
});
