/* CFA Level III · Private Wealth Pathway · LM3 — Wealth Planning (original content) */
IF.addModule({
  id: 'l3xw3',
  intro: [
    `全面財富規劃由目標開始，把人力資本、房屋、退休金和未來支出放進同一張資產負債表，再處理稅務和流動性。`,
    `Full wealth planning starts from goals, puts human capital, home, pension and future spending on one balance sheet, and then deals with tax and liquidity.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`目標為本規劃`, `Goals-based planning`],
      blocks: [
        ['p', `把目標寫成<b>金額、時間、優先次序和所需成功概率</b>。需要（基本生活）要求 90–99% 把握；希望約 75–85%；理想約 50–70%。`, `Write each goal as an <b>amount, date, priority and required probability of success</b>. Needs (basic living) call for 90–99%; wants, 75–85%; wishes, 50–70%.`],
        ['f', [`目標所需資金 = Σ 現金流 ÷（1 + 該概率下的最低預期回報）<sup>t</sup>`, `Capital for a goal = Σ cash flow ÷ (1 + minimum expected return at that probability)<sup>t</sup>`], `所需概率愈高，折現率愈低`, `The higher the required probability, the lower the discount rate`],
        ['w', 'goalcap', {}],
        ['ex', `例子：三個目標`, `Example: three goals`, `資產 300 萬。基本生活：每年 8 萬、20 年，折現率 3%：119 萬。孫兒教育：10 年後 40 萬，折現率 4.5%：25.8 萬。度假屋：8 年後 100 萬，折現率 6%：62.7 萬。合共 207.5 萬，盈餘 92.5 萬可用於傳承或提高把握。`, `Assets are $3 million. Basic living of $80,000 a year for 20 years at 3% needs $1.19 million; $400,000 for schooling in ten years at 4.5%, $258,000; a $1 million holiday home in eight years at 6%, $627,000. Together that is $2.075 million, leaving $925,000 for legacy or greater safety.`],
        ['p', `資源不足時，可以：多儲蓄、延遲退休、減低或延後次要目標、降低所需概率，或承擔更多風險（最後才考慮）。`, `If resources fall short, save more, retire later, cut or postpone lesser goals, accept lower probabilities or, last of all, take more risk.`],
        ['key', `先滿足「需要」，盈餘才冒險。`, `Secure needs first; take risk with the surplus.`]
      ]
    },
    {
      id: 'l2',
      title: [`全面資產負債表`, `The holistic balance sheet`],
      blocks: [
        ['p', `<b>經濟資產負債表</b>在傳統資產以外，加入<b>人力資本</b>和退休金權益現值；負債加入計劃支出現值。`, `The <b>economic balance sheet</b> adds <b>human capital</b> and the value of pension rights to ordinary assets, and planned spending to liabilities.`],
        ['f', [`人力資本 = Σ 存活概率 × 工資<sub>t</sub> ÷（1 + 無風險利率 + 職業風險溢價）<sup>t</sup>`, `Human capital = Σ survival probability × wage<sub>t</sub> ÷ (1 + risk-free rate + occupational risk premium)<sup>t</sup>`], ``],
        ['w', 'hbs', {}],
        ['p', `<b>配置含義</b>：公務員或教授的人力資本像債券，金融資產可多持股票；股票經紀的人力資本像股票，應多持債券，並避開金融股。人力資本隨年齡轉為金融資本，所以風險水平一般逐步下降。`, `<b>For allocation</b>: a civil servant's or professor's human capital is bond-like, so financial assets can hold more equity; a stockbroker's is equity-like, so hold more bonds and avoid financial stocks. Human capital turns into financial capital with age, so risk usually falls.`],
        ['tbl', { head: [[`人生階段`, `Stage`], [`主要風險`, `Main exposure`], [`方法`, `Method`]], rows: [
          [[`事業初期`, `Early career`], [`早逝、傷殘、失業`, `Early death, disability, job loss`], [`定期人壽、傷殘保險、應急資金`, `Term life, disability cover, emergency fund`]],
          [[`積累期`, `Accumulation`], [`責任、財產、儲蓄不足`, `Liability, property, saving too little`], [`責任保險、自動儲蓄`, `Liability cover, automatic saving`]],
          [[`退休`, `Retirement`], [`長壽、回報次序、通脹、醫療`, `Longevity, return sequence, inflation, health`], [`年金、流動性儲備、通脹掛鈎債券`, `Annuities, liquidity reserve, inflation-linked bonds`]]] }],
        ['p', `<b>回報次序風險</b>：退休初期的虧損最傷，因為提款會在低位鎖定損失。以一至三年開支作現金儲備，並按市況彈性提款。`, `<b>Sequence risk</b>: losses early in retirement hurt most, as withdrawals lock them in. Hold one to three years of spending in cash and flex withdrawals with markets.`],
        ['key', `工作像債券，組合可多持股票；工作像股票，便相反。`, `A bond-like job allows more equity; an equity-like job calls for the opposite.`]
      ]
    },
    {
      id: 'l3',
      title: [`稅務和流動性`, `Tax and liquidity`],
      blocks: [
        ['p', `<b>稅種</b>：入息稅（薪金、利息）、資本增值稅、財富稅、物業稅、消費稅、財產轉移稅。<b>稅制</b>：按居民身分徵收全球收入，或只徵收本地來源收入。原則：<b>避免</b>（合法減少）、<b>遞延</b>、<b>轉換</b>（由高稅的入息變為低稅的增值）、<b>分配</b>給低稅率家庭成員。逃稅屬違法。`, `<b>Taxes</b> fall on income (wages, interest), capital gains, wealth, property, spending and transfers. <b>Systems</b> tax residents on worldwide income or only income from local sources. Legal approaches are to <b>reduce</b>, <b>defer</b>, <b>convert</b> (from highly taxed income to lightly taxed gains) and <b>shift</b> to family members in lower brackets. Evasion is illegal.`],
        ['p', `<b>流動性需要</b>：日常支出、稅款、教育、買樓、保證金、私人基金催繳、緊急情況。<b>來源</b>：工資、組合收入、出售、信貸。`, `<b>Liquidity needs</b>: living costs, tax, education, a home, margin, capital calls, emergencies. <b>Sources</b>: wages, portfolio income, sales, credit.`],
        ['tbl', { head: [[`策略`, `Strategy`], [`好處`, `Pro`], [`風險`, `Risk`]], rows: [
          [[`分層現金和短債`, `Tiered cash and short bonds`], [`確定`, `Certain`], [`回報低`, `Low return`]],
          [[`證券抵押貸款（Lombard）`, `Securities-backed (Lombard) loan`], [`不用出售、延遲增值稅`, `No sale; defers gains tax`], [`股市下跌時追加保證金`, `Margin calls in a fall`]],
          [[`物業信貸額度`, `Home equity line`], [`利率較低`, `Lower rate`], [`樓價跌時可能被收回`, `May be withdrawn if prices fall`]],
          [[`私人公司股息或資本重組`, `Dividend or recapitalisation of own company`], [`保留控制`, `Keeps control`], [`公司槓桿上升`, `More company debt`]]] }],
        ['w', 'essay', { s: [`Anya（45 歲）是外科醫生，稅後年薪 35 萬元，收入穩定。丈夫經營一間餐廳，價值 80 萬元。金融資產 160 萬元，全數為現金和債券；房屋 150 萬元，按揭 60 萬元。目標：20 年後退休；7 年後兩名子女升讀大學，共需 50 萬元；明年為餐廳裝修付 25 萬元。`, `Anya, 45, is a surgeon with steady after-tax pay of $350,000. Her husband runs a restaurant worth $800,000. Financial assets of $1.6 million are all in cash and bonds; their home is worth $1.5 million with a $600,000 mortgage. They hope to retire in 20 years, need $500,000 for two children's university in seven years, and $250,000 next year to renovate the restaurant.`], qs: [
          { q: [`評論現時資產配置是否合適，並以人力資本解釋。`, `Assess their current asset allocation in light of human capital.`], a: [[`Anya 的人力資本龐大而穩定，似債券；金融資產全為現金和債券，令整體過於保守。`, `Anya's human capital is large, steady and bond-like; holding only cash and bonds makes the whole too cautious.`, 2], [`應提高分散股票比重，但餐廳已是集中的權益風險，避免消費和餐飲股。`, `Raise diversified equity, but the restaurant is already concentrated equity risk, so avoid consumer and restaurant shares.`, 2]] },
          { q: [`為三個目標配對資產。`, `Match assets to the three goals.`], a: [[`裝修 25 萬：現金或短期國債。`, `Renovation $250,000: cash or short bills.`, 1], [`大學：七年期高質債券加少量股票，把握較高。`, `University: about seven-year high-grade bonds with some equity, at high probability.`, 1], [`退休：長年期增長組合，善用退休稅務戶口。`, `Retirement: a long-term growth portfolio using tax-favoured retirement accounts.`, 1]] },
          { q: [`指出最重要的風險缺口。`, `Identify the most important gap in risk cover.`], a: [[`Anya 傷殘或早逝：她的收入是最大資產，須有職業定義的傷殘保險和定期人壽。`, `Anya's disability or early death: her income is the largest asset, so buy own-occupation disability and term life cover.`, 2]] }] }],
        ['key', `近的目標用現金，遠的用增長資產；最大的資產往往是人力資本，要投保。`, `Cash for near goals, growth for far ones; human capital is often the largest asset, so insure it.`]
      ]
    }
  ],
  quiz: [
    [`哪個目標應使用最低的折現率？`, `Which goal should use the lowest discount rate?`, [[`基本生活開支`, `Basic living costs`], [`購買遊艇`, `Buying a yacht`], [`為大學捐建大樓`, `Endowing a university building`]], 0, `需要最高成功概率。`, `It needs the highest probability.`],
    [`終身教授的金融資產，與股票經紀相比，一般應：`, `Compared with a stockbroker's, a tenured professor's financial assets should usually hold:`, [[`持有較少股票`, `Less equity`], [`持有較多股票`, `More equity`], [`全數持有現金`, `Only cash`]], 1, `人力資本像債券。`, `Human capital is bond-like.`],
    [`退休初期大跌市的傷害較大，稱為：`, `The greater harm of losses early in retirement is called:`, [[`長壽風險`, `Longevity risk`], [`通脹風險`, `Inflation risk`], [`回報次序風險`, `Sequence-of-returns risk`]], 2, `提款鎖定損失。`, `Withdrawals lock losses in.`],
    [`Lombard 貸款的主要風險是：`, `The main risk of a Lombard loan is:`, [[`市跌時追加保證金`, `Margin calls when markets fall`], [`即時產生增值稅`, `Immediate gains tax`], [`失去股息`, `Losing dividends`]], 0, `可能被迫低位出售。`, `It may force sales at low prices.`],
    [`五年後需 50 萬，折現率 4%。現時需要約：`, `$500,000 is needed in five years at a 4% rate. Capital needed now is about:`, [[`481,000 元`, `$481,000`], [`411,000 元`, `$411,000`], [`608,000 元`, `$608,000`]], 1, `50 萬 ÷ 1.04⁵。`, `500,000 ÷ 1.04⁵.`],
    [`經濟淨值與傳統淨值的分別，在於前者加入：`, `Economic net worth differs from net worth by including:`, [[`汽車和珠寶`, `Cars and jewellery`], [`未實現的稅項`, `Unrealised taxes`], [`人力資本`, `Human capital`]], 2, `看一生的資源和需要。`, `It covers lifetime resources and needs.`]
  ],
  terms: [
    [`經濟資產負債表`, `Economic (holistic) balance sheet`, `包括人力資本和未來支出現值的資產負債表。`, `A balance sheet including human capital and the value of future spending.`],
    [`人力資本`, `Human capital`, `未來勞動收入的現值。`, `The present value of future earnings from work.`],
    [`回報次序風險`, `Sequence-of-returns risk`, `提款期早段出現虧損的風險。`, `The risk of losses early in the withdrawal period.`],
    [`證券抵押貸款`, `Lombard loan`, `以證券組合作抵押的貸款。`, `A loan secured on a portfolio of securities.`],
    [`稅務遞延`, `Tax deferral`, `把交稅時間延後。`, `Postponing when tax is paid.`]
  ]
});
