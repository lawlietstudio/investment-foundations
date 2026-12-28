/* CFA Level III · Portfolio Construction · LM5 — Portfolio Management for Institutional Investors (original content) */
IF.addModule({
  id: 'l3pc5',
  intro: [
    `退休基金、主權基金、大學捐贈、基金會、銀行和保險公司都有大量資產，但負債和限制各不相同。本單元逐類說明它們的持份者、負債、年期和流動性，並評估投資政策。`,
    `Pension funds, sovereign funds, endowments, foundations, banks and insurers all run large pools, with very different liabilities and limits. This module takes each in turn (stakeholders, liabilities, horizon, liquidity) and shows how to evaluate their policies.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`共同特點和退休基金`, `Common traits and pension funds`],
      blocks: [
        ['p', `機構投資者的共同點：<b>規模</b>大（有規模效益，但最大者受容量限制）、<b>年期</b>長、嚴謹的<b>監管</b>框架、正式<b>管治</b>（董事會、委員會、投資人員），以及<b>委託代理</b>問題。`, `Institutions share <b>scale</b> (economies, though the largest hit capacity limits), long <b>horizons</b>, tight <b>regulation</b>, formal <b>governance</b> (board, committee, staff) and <b>principal–agent</b> problems.`],
        ['tbl', { head: [[`投資模式`, `Model`], [`特點`, `Features`]], rows: [
          [[`挪威模式`, `Norway model`], [`股債為主、被動、費用低、透明；回報貼近市場`, `Stocks and bonds, passive, cheap, transparent; market-like return`]],
          [[`捐贈基金模式`, `Endowment model`], [`大量另類投資和外聘主動經理；需要專長`, `Heavy alternatives and external active managers; needs skill`]],
          [[`加拿大模式`, `Canada model`], [`內部主動管理、參考組合、直接投資私人資產；需要人才和規模`, `Internal active management, reference portfolio, direct private assets; needs talent and scale`]],
          [[`負債驅動模式`, `LDI model`], [`以對沖負債為先；減少盈餘波動`, `Hedge liabilities first; steadier surplus`]]] }],
        ['p', `<b>界定福利（DB）計劃</b>：僱主承擔投資和長壽風險。風險承受力取決於五項因素：`, `<b>Defined benefit (DB) plans</b>: the employer bears investment and longevity risk. Risk tolerance rests on five factors:`],
        ['ul', [`<b>供款狀況</b>：盈餘愈多，承受力愈高。`, `<b>發起人財力</b>：債務低、盈利穩定，承受力較高。`, `<b>業務與投資的關係</b>：相關性高則承受力低，因為兩者會同時轉差。`, `<b>計劃設計</b>：可提早退休或一次過提取，流動性需要較高，承受力較低。`, `<b>員工特性</b>：年輕、在職比例高，負債存續期長，承受力較高。`], [`<b>Funded status</b>: the larger the surplus, the more risk.`, `<b>Sponsor strength</b>: low debt and steady profits allow more.`, `<b>Link between business and portfolio</b>: high correlation allows less, since both suffer together.`, `<b>Plan design</b>: early retirement or lump sums raise liquidity needs and allow less.`, `<b>Workforce</b>: young and mostly active members mean long liabilities and allow more.`]],
        ['ex', `例子：哪個計劃可以承擔較多風險？`, `Example: which plan can take more risk?`, `甲：供款率 115%，發起人是低負債食品公司，平均年齡 38。乙：供款率 78%，發起人是高負債航空公司，半數成員已退休，組合重持旅遊股。甲各項都較有利；乙的組合更不應持有與航空業相關的資產，以免在業務最差時資產亦下跌。`, `Plan A is 115% funded, sponsored by a food company with little debt, average age 38. Plan B is 78% funded, sponsored by a highly indebted airline, half its members retired and its portfolio heavy in travel stocks. A is better on every count. B in particular shouldn't hold assets tied to air travel, which would fall just when the business does.`],
        ['p', `<b>界定供款（DC）計劃</b>由員工承擔投資風險；僱主負責提供合適選擇和預設基金（例如目標日期基金）。`, `In <b>defined contribution (DC) plans</b> employees bear the investment risk; the employer provides suitable choices and a default, such as a target-date fund.`],
        ['key', `供款不足並不是冒險的理由，而是承受力較低的表現。組合避免與發起人業務同升同跌。`, `Underfunding isn't a reason to gamble; it shows less capacity for risk. Avoid assets that move with the sponsor's business.`]
      ]
    },
    {
      id: 'l2',
      title: [`主權基金、大學捐贈和基金會`, `Sovereign funds, endowments and foundations`],
      blocks: [
        ['tbl', { head: [[`主權財富基金`, `Sovereign wealth fund`], [`目的`, `Purpose`], [`流動性`, `Liquidity`]], rows: [
          [[`預算穩定`, `Budget stabilisation`], [`緩衝商品收入波動`, `Cushion commodity revenue`], [`高；短年期、低風險`, `High; short horizon, low risk`]],
          [[`發展`, `Development`], [`支持本國基建和產業`, `Support domestic infrastructure and industry`], [`中等`, `Medium`]],
          [[`儲蓄`, `Savings`], [`把資源財富留給後代`, `Turn resource wealth into lasting assets`], [`低；年期極長`, `Low; very long horizon`]],
          [[`儲備`, `Reserve`], [`減低持有外匯儲備的成本`, `Offset the cost of holding reserves`], [`中至低`, `Medium to low`]],
          [[`退休金儲備`, `Pension reserve`], [`應付將來人口老化支出`, `Meet future ageing costs`], [`累積期低，支付期上升`, `Low while saving, rising in payout`]]] }],
        ['p', `<b>大學捐贈基金</b>：目標是支持大學，並維持實質購買力，年期永久。支出規則：固定實質增長；最近市值的固定百分比（多用三至五年平均）；混合規則。`, `<b>University endowments</b> support the institution and aim to keep purchasing power for ever. Spending rules: constant real growth; a percentage of recent market value, often a three- to five-year average; or a hybrid.`],
        ['f', [`支出<sub>t+1</sub> = w × [支出<sub>t</sub> × (1 + 通脹)] + (1 − w) × 支出率 × 平均市值`, `Spending<sub>t+1</sub> = w × [spending<sub>t</sub> × (1 + inflation)] + (1 − w) × rate × average market value`], `混合規則；w 愈高，支出愈平穩`, `Hybrid rule; the higher w, the smoother the spending`],
        ['ex', `例子：混合規則`, `Example: hybrid rule`, `去年支出 5,000 萬，通脹 3%，w = 70%，支出率 5%，平均市值 9 億。下年支出 = 0.7 × 5,150 + 0.3 × 4,500 = 4,955 萬。只按市值計算會跌至 4,500 萬，混合規則減輕了大學的預算衝擊。`, `Last year's spending was $50 million, inflation 3%, w is 70%, the rate 5% and average market value $900 million. Next year's is 0.7 × 51.5 + 0.3 × 45 = $49.55 million. On market value alone it would fall to $45 million; the hybrid softens the blow.`],
        ['p', `<b>私人基金會</b>與大學捐贈相似，但：美國私人基金會每年須派付約 5% 資產（另加投資開支）；往往沒有持續捐款；發放資助是唯一工作；部分有限期。因此流動性需要較高，風險承受力稍低。`, `<b>Private foundations</b> resemble endowments, except that in the US they must pay out about 5% of assets a year plus investment expenses; they often receive no new gifts; granting is their whole work; and some have a limited life. So they need more liquidity and can take slightly less risk.`],
        ['f', [`所需名義回報 =（1 + 支出率）×（1 + 通脹）×（1 + 投資費用）− 1`, `Required nominal return = (1 + spending rate) × (1 + inflation) × (1 + investment costs) − 1`], `維持購買力`, `To preserve purchasing power`],
        ['key', `主權基金先看目的。捐贈基金要平衡今日支出與將來購買力。基金會有派付規定，流動性需要較高。`, `Judge a sovereign fund by purpose. Endowments balance today's spending with future purchasing power. Foundations face payout rules and need more liquidity.`]
      ]
    },
    {
      id: 'l3',
      title: [`銀行、保險公司和評估 IPS`, `Banks, insurers and evaluating an IPS`],
      blocks: [
        ['p', `<b>銀行</b>：負債是存款和批發融資，資產是貸款和證券；槓桿高，流動性需要大，受資本、流動性覆蓋和淨穩定融資比率監管。證券組合主要用於流動性、管理利率風險和抵押。`, `<b>Banks</b> fund loans and securities with deposits and wholesale borrowing. They are highly leveraged, need liquidity and face capital, liquidity coverage and stable funding rules. The securities portfolio provides liquidity, collateral and rate management.`],
        ['p', `<b>壽險</b>：負債年期長、利率敏感，部分有保證；重視存續期匹配。<b>產險</b>：負債年期短、賠償不確定，要求流動性高。兩者都以盈餘投資較高風險資產。`, `<b>Life insurers</b> have long, rate-sensitive liabilities, some with guarantees, so duration matching matters. <b>Property and casualty insurers</b> have shorter, uncertain claims and need more liquidity. Both invest surplus more aggressively.`],
        ['f', [`D<sub>E</sub> = (A/E) × D<sub>A</sub> − (A/E − 1) × D<sub>L</sub> × (Δi/Δy)`, `D<sub>E</sub> = (A/E) × D<sub>A</sub> − (A/E − 1) × D<sub>L</sub> × (Δi/Δy)`], `Δi/Δy：負債孳息率相對資產孳息率的變化`, `Δi/Δy: how much liability yields move for a move in asset yields`],
        ['ex', `例子：銀行股本的利率風險`, `Example: a bank's equity`, `資產 ÷ 股本 12 倍，資產存續期 1.8，負債 1.5，Δi/Δy 0.9。股本存續期 = 21.6 − 11 × 1.5 × 0.9 = 6.75。利率升 1%，股本價值約跌 6.75%。`, `Assets are 12 times equity, asset duration 1.8, liability duration 1.5 and Δi/Δy 0.9. Equity duration is 21.6 − 11 × 1.5 × 0.9 = 6.75, so a 1% rise in rates cuts equity by about 6.75%.`],
        ['w', 'eqdur', {}],
        ['p', `<b>降低股本波動</b>的方法：減少槓桿、匹配存續期、分散資產、提高資產質素、減少集中度，並令資產與負債的相關性上升。`, `<b>To steady equity value</b>: cut leverage, match durations, diversify, raise asset quality, reduce concentration, and hold assets that move with liabilities.`],
        ['w', 'essay', { s: [`Ashdown 大學捐贈基金 6 億元，IPS 訂明：(a) 目標是「維持實質購買力並支持大學運作」；(b) 每年按年底市值的 6% 支出；(c) 投資於上市股票 85%、債券 15%；(d) 通脹預期 2.5%，投資費用 0.5%；(e) 預期名義回報 6.8%。捐贈基金支持大學 45% 的營運預算。`, `Ashdown University's $600 million endowment has an IPS that says: (a) the aim is "to preserve real purchasing power and support operations"; (b) spend 6% of year-end market value; (c) hold 85% listed equities and 15% bonds; (d) expected inflation is 2.5% and investment costs 0.5%; (e) expected nominal return is 6.8%. The endowment supplies 45% of the operating budget.`], qs: [
          { q: [`以計算評估 IPS 的支出率是否符合目標。`, `Evaluate with a calculation whether the spending rate fits the aim.`], a: [[`所需回報 = 1.06 × 1.025 × 1.005 − 1 = 9.2%。`, `Required return = 1.06 × 1.025 × 1.005 − 1 = 9.2%.`, 2], [`高於預期的 6.8%，購買力會逐漸下降；目標與支出率不一致，應把支出率減至約 3.7%，或提高預期回報。`, `This exceeds the 6.8% expected, so purchasing power will erode; aim and rate conflict. Cut the rate to about 3.7% or raise expected return.`, 3]] },
          { q: [`指出支出規則和資產配置各一個問題，並提出改善建議。`, `Identify one problem with the spending rule and one with the allocation, and suggest improvements.`], a: [[`按單一年底市值計算，支出隨市場大幅波動；大學預算 45% 依賴它。應改用多年平均或混合規則。`, `Basing it on one year-end value makes spending swing with markets while 45% of the budget depends on it. Use a multi-year average or hybrid rule.`, 3], [`85% 在上市股票，風險集中；年期永久，可加入分散的另類投資和實物資產，但要配合專長和流動性。`, `At 85% listed equity, risk is concentrated; with a perpetual horizon it could add diversifying alternatives and real assets, subject to expertise and liquidity.`, 3]] }] }],
        ['key', `評估 IPS 時，檢查目標、支出、預期回報和配置是否互相一致。`, `When evaluating an IPS, check that aim, spending, expected return and allocation agree with one another.`]
      ]
    }
  ],
  quiz: [
    [`哪項令 DB 計劃的風險承受力下降？`, `Which lowers a DB plan's risk tolerance?`, [[`供款狀況有盈餘`, `A large and stable funding surplus`], [`員工平均年齡較低`, `A young and growing workforce`], [`投資與發起人業務高度相關`, `Assets tied to the sponsor's business`]], 2, `兩者會同時轉差。`, `Both would fall together.`],
    [`哪類主權基金的流動性需要最高？`, `Which sovereign fund needs the most liquidity?`, [[`預算穩定基金`, `Budget stabilisation fund`], [`儲蓄基金`, `Savings fund`], [`退休金儲備基金（累積期）`, `Pension reserve fund (saving phase)`]], 0, `隨時用於補足預算。`, `It may be drawn on at any time.`],
    [`支出率 4.5%，通脹 2%，費用 0.4%。維持購買力所需名義回報約？`, `Spending is 4.5%, inflation 2% and costs 0.4%. The nominal return needed to keep purchasing power is about:`, [[`6.0%`, `6.0%`], [`7.0%`, `7.0%`], [`8.5%`, `8.5%`]], 1, `1.045 × 1.02 × 1.004 − 1 = 7.0%。`, `1.045 × 1.02 × 1.004 − 1 = 7.0%.`],
    [`大量採用內部主動管理和直接投資私人資產的是：`, `Heavy internal active management and direct private investment describe the:`, [[`加拿大模式`, `Canada model`], [`挪威模式`, `Norway model`], [`負債驅動模式`, `LDI model`]], 0, `需要規模和人才。`, `It needs scale and talent.`],
    [`資產 ÷ 股本 10，D<sub>A</sub> 2，D<sub>L</sub> 1.5，Δi/Δy = 1。股本存續期是？`, `Assets ÷ equity is 10, D<sub>A</sub> 2, D<sub>L</sub> 1.5 and Δi/Δy 1. Equity duration is:`, [[`5.0`, `5.0`], [`6.5`, `6.5`], [`20.0`, `20.0`]], 1, `20 − 9 × 1.5 = 6.5。`, `20 − 9 × 1.5 = 6.5.`],
    [`與大學捐贈基金相比，美國私人基金會通常：`, `Compared with a university endowment, a US private foundation usually:`, [[`流動性需要較低`, `Needs less liquidity`], [`風險承受力較高`, `Can take more risk`], [`有強制最低派付`, `Has a required minimum payout`]], 2, `約為資產的 5%。`, `It is about 5% of assets.`]
  ],
  terms: [
    [`界定福利計劃`, `Defined benefit (DB) plan`, `僱主承諾指定退休福利並承擔投資風險的計劃。`, `A plan in which the employer promises benefits and bears investment risk.`],
    [`主權財富基金`, `Sovereign wealth fund (SWF)`, `由國家擁有、為特定目的投資的基金。`, `A state-owned fund investing for set purposes.`],
    [`混合支出規則`, `Hybrid (geometric smoothing) rule`, `以上年支出和市值加權決定支出。`, `Spending set by weighting last year's amount and market value.`],
    [`參考組合`, `Reference portfolio`, `被動、低成本的簡單組合，用作衡量主動決定。`, `A simple, passive, cheap mix used to judge active decisions.`],
    [`股本存續期`, `Duration of equity`, `機構股本價值對利率的敏感度。`, `The rate sensitivity of an institution's equity value.`]
  ]
});
