/* CFA Level III · Portfolio Construction · LM3 — Asset Allocation to Alternative Investments (original content) */
IF.addModule({
  id: 'l3pc3',
  intro: [
    `另類投資可以增加回報或分散風險，但流動性低、數據不準、執行困難。本單元說明它們與債券作為緩衝的分別、怎樣定義投資機會、哪些投資者合適，以及最重要的流動性規劃。`,
    `Alternatives can add return or diversify, but they are illiquid, poorly measured and hard to run. This module compares them with bonds as a cushion, looks at how to define the opportunity set and who is suited, and covers the vital matter of liquidity planning.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`角色：增長、分散和緩衝`, `Roles: growth, diversification, cushion`],
      blocks: [
        ['tbl', { head: [[`資產`, `Asset`], [`主要角色`, `Main role`]], rows: [
          [[`私募股權`, `Private equity`], [`資本增長；與上市股票高度相關，分散作用有限`, `Growth; closely tied to listed equity, so little diversification`]],
          [[`實物資產（房地產、基建、林地、商品）`, `Real assets (property, infrastructure, timber, commodities)`], [`分散，部分有通脹保護和收入`, `Diversification, some inflation cover and income`]],
          [[`私人信貸`, `Private credit`], [`收入，較高孳息；有信用和流動性風險`, `Income at higher yields, with credit and liquidity risk`]],
          [[`對沖基金：股票、事件`, `Hedge funds: equity, event`], [`較低波幅的股票型回報`, `Equity-like return at lower volatility`]],
          [[`對沖基金：宏觀、管理期貨、偏沽空`, `Hedge funds: macro, managed futures, short-biased`], [`分散，危機時或有正回報`, `Diversification, perhaps gains in crises`]]] }],
        ['p', `<b>債券還是另類投資作緩衝？</b> 短期（一年內）而言，政府債券在股市急跌時較可靠，而且流動性高。長期而言，投資者更怕達不到回報目標：把大量資金放在低孳息債券，會增加<b>長期不達標</b>的機率；另類投資的回報較高，有助降低這個風險。所以答案視乎年期和主要風險的定義。`, `<b>Bonds or alternatives as a cushion?</b> Over short spells (a year or less) government bonds are more reliable when shares plunge, and they are liquid. Over long horizons the bigger fear is missing the return target: a lot in low-yielding bonds raises the <b>chance of long-run shortfall</b>, and higher-returning alternatives can lower it. The answer depends on horizon and on what "risk" means.`],
        ['ex', `例子：兩種風險`, `Example: two kinds of risk`, `捐贈基金需要長期實質回報 5%。甲組合（股票 60%、債券 40%）預期實質回報 3.9%；乙組合（股票 55%、債券 15%、另類 30%）5.1%。甲一年期大幅虧損的機率較低，但二十年達不到 5% 的機率高得多。`, `An endowment needs a 5% real return. Mix A (60% equities, 40% bonds) expects 3.9% real; mix B (55% equities, 15% bonds, 30% alternatives) 5.1%. A has less chance of a big one-year loss but far more chance of missing 5% over twenty years.`],
        ['key', `短期緩衝靠債券，長期達標靠回報。私募股權增加增長，不是分散。`, `Bonds cushion the short run; return delivers the long run. Private equity adds growth, not diversification.`]
      ]
    },
    {
      id: 'l2',
      title: [`機會範圍、實際考慮和適合性`, `Opportunity set, practicalities and suitability`],
      blocks: [
        ['p', `<b>傳統分類</b>可按流動性（公開與私人）或經濟環境（增長、通脹）劃分，易於溝通，但難以看清重疊的風險，而且類別內差異大。<b>風險因子法</b>跨類別找出共同因子（股票、規模、信用、存續期、通脹、流動性），可以更準確配置，但因子敏感度不穩定，較難解釋和執行。`, `<b>Traditional classes</b> can be split by liquidity (public or private) or economic setting (growth, inflation). They are easy to explain but hide overlapping risks and wide variation. A <b>risk factor approach</b> finds common drivers across classes (equity, size, credit, duration, inflation, liquidity) and allocates more exactly, but sensitivities are unstable and it is harder to explain and carry out.`],
        ['ul', [`<b>數據和風險估計</b>：估值平滑、倖存者偏差；要調整。`, `<b>流動性</b>：鎖定期、贖回限制、未繳承諾。`, `<b>費用</b>：1.5–2% 管理費加 20% 業績費；早期對承諾資本收費。`, `<b>工具</b>：直接投資、共同投資、基金、基金中的基金、流動性另類基金；規模和專長決定選擇。`, `<b>稅務和監管</b>；<b>自建或購買</b>能力。`], [`<b>Data and risk estimates</b>: smoothing and survivorship need adjusting.`, `<b>Liquidity</b>: lock-ups, gates, unfunded commitments.`, `<b>Fees</b>: 1.5–2% management plus 20% performance, charged on commitments early on.`, `<b>Vehicles</b>: direct, co-investment, funds, funds of funds, liquid alternatives; size and expertise decide.`, `<b>Tax and regulation</b>, and whether to <b>build or buy</b> the skill.`]],
        ['p', `<b>適合的投資者</b>：年期長（至少 15 年為佳）、有專業能力、管治健全、能接受低透明度和複雜匯報。相反，資產短期內要動用、委員會沒有經驗或厭惡負面傳媒報道的投資者並不適合。`, `<b>Suitable investors</b> have a long horizon (ideally 15 years or more), expertise, sound governance, and tolerance for opacity and complex reporting. Those who will need the money soon, lack experience, or fear headlines are not suited.`],
        ['p', `<b>配置方法</b>：蒙地卡羅模擬（處理非常態分佈和長期目標）、最佳化（需加限制；可用均值—CVaR）、風險因子最佳化。`, `<b>Allocation methods</b>: Monte Carlo simulation (non-normal returns, long-run goals), optimisation with constraints (mean–CVaR suits tails), and risk factor optimisation.`],
        ['key', `年期、專長、管治三者齊備才適合。數據要先反平滑，尾部風險用 CVaR 看。`, `Horizon, expertise and governance are all needed. Unsmooth the data first, and look at tails with CVaR.`]
      ]
    },
    {
      id: 'l3',
      title: [`流動性規劃和監察`, `Liquidity planning and monitoring`],
      blocks: [
        ['f', [`催繳 = 催繳率 × (承諾資本 − 已繳資本)`, `Capital call = call rate × (commitment − capital already paid in)`], ``, ``],
        ['f', [`分派 = 分派率 × 期初資產淨值 × (1 + 增長率)；分派率 = (第幾年 ÷ 基金年期)<sup>B</sup>`, `Distribution = rate × opening NAV × (1 + growth); rate = (year ÷ fund life)<sup>B</sup>`], `B 是彎曲因子：愈高，分派愈遲`, `B is the bow: the higher it is, the later the payouts`],
        ['f', [`期末淨值 = 期初淨值 × (1 + 增長率) + 催繳 − 分派`, `Closing NAV = opening NAV × (1 + growth) + call − distribution`], ``, ``],
        ['ex', `例子：催繳`, `Example: capital calls`, `承諾 1 億，第一年催繳 25%，第二年 33%，其後每年 50%（按未繳餘額）。第一年 2,500 萬；第二年 33% × 7,500 = 2,475 萬；第三年 50% × 5,025 = 2,513 萬。三年後只用了約 75%。`, `A $100 million commitment is called at 25% in year 1, 33% in year 2 and 50% a year after, each on the unpaid balance. Year 1: $25 million. Year 2: 33% × 75 = $24.75 million. Year 3: 50% × 50.25 = $25.1 million. After three years about 75% has been used.`],
        ['w', 'cfcall', {}],
        ['p', `<b>規劃要點</b>：為達到並維持目標比重，要多年分期承諾（年份分散）；預測基礎情景以外，亦要測試市場下跌時分派減慢、催繳照舊、上市資產縮水（<b>分母效應</b>）的情況；留有流動資產或信貸額度。即使開放式基金亦可能設贖回限制。`, `<b>Planning</b>: reaching and holding a target weight needs commitments spread over years (vintage diversification). Beyond the base case, test a slump in which distributions slow, calls continue and listed assets shrink (the <b>denominator effect</b>). Keep liquid assets or credit lines. Even open-ended funds may gate redemptions.`],
        ['p', `<b>監察</b>：長期目標是否仍合適；以定制指數、IRR 和 MOIC 量度，並注意時間差和 J 曲線；監察經理的關鍵人員、風格偏離、風險管理、客戶基礎和服務供應商。`, `<b>Monitoring</b>: check that long-run aims still fit; measure with custom indexes, IRR and MOIC, allowing for lags and the J-curve; and watch managers for key people, style drift, risk control, client base and service providers.`],
        ['w', 'essay', { s: [`Lowell 基金會資產 5 億元：上市股票 50%、債券 15%、私募基金 35%（1.75 億），另有未繳承諾 1.2 億。每年支出 2,500 萬。危機情景：股票跌 40%，債券不變，私募基金淨值只下調 10%；當年催繳 5,000 萬，沒有分派。政策上限：私募基金 45%。`, `The Lowell Foundation has $500 million: listed equities 50%, bonds 15%, private funds 35% ($175 million), plus $120 million of unfunded commitments. It spends $25 million a year. In a crisis case equities fall 40%, bonds hold, private funds are marked down only 10%, $50 million is called that year and nothing is distributed. Policy caps private funds at 45%.`], qs: [
          { q: [`計算危機情景年底私募基金佔總資產的比重（計入催繳和支出，假設催繳按成本入帳）。`, `Calculate private funds' share of total assets at year-end in the crisis case, after calls and spending (calls carried at cost).`], a: [[`私募 = 175 × 0.9 + 50 = 207.5。`, `Private = 175 × 0.9 + 50 = 207.5.`, 2], [`流動 = 250 × 0.6 + 75 − 50 − 25 = 150。`, `Liquid = 250 × 0.6 + 75 − 50 − 25 = 150.`, 2], [`比重 = 207.5 ÷ 357.5 = 58%，超出 45% 上限。`, `Share = 207.5 ÷ 357.5 = 58%, above the 45% cap.`, 1]] },
          { q: [`建議兩項改善流動性風險管理的措施。`, `Recommend two steps to improve liquidity risk management.`], a: [[`減慢並分散新承諾的年份，或在二手市場出售部分權益，使未繳承諾與流動資產相稱。`, `Slow new commitments and spread vintages, or sell some stakes in the secondary market, so that unfunded commitments suit liquid assets.`, 2], [`定期做受壓現金流測試，並預留債券或備用信貸支付催繳和支出；政策範圍應容許分母效應造成的暫時超標。`, `Run stressed cash flow tests regularly, keep bonds or a credit line for calls and spending, and let policy tolerate temporary breaches from the denominator effect.`, 2]] }] }],
        ['key', `催繳按未繳餘額計算。市場下跌時，催繳不停、分派減少、分母縮小，三者同時發生。`, `Calls apply to the unpaid balance. In a slump, calls continue, payouts shrink and the denominator falls, all together.`]
      ]
    }
  ],
  quiz: [
    [`哪類另類投資與上市股票的相關性最高？`, `Which alternative is most correlated with listed equity?`, [[`管理期貨`, `Managed futures`], [`收購型私募股權`, `Buyout private equity`], [`林地`, `Timberland`]], 1, `主要角色是增長。`, `Its main role is growth.`],
    [`承諾 5,000 萬，已繳 2,000 萬，今年催繳率 40%。催繳額是？`, `A commitment of $50 million has $20 million paid in; this year's call rate is 40%. The call is:`, [[`1,200 萬`, `$12 million`], [`2,000 萬`, `$20 million`], [`800 萬`, `$8 million`]], 0, `40% × 3,000 萬。`, `40% × $30 million.`],
    [`一年內股市急跌時，哪項緩衝最可靠？`, `Over a year with a sharp equity fall, the most reliable cushion is:`, [[`私募股權`, `Private equity`], [`事件驅動對沖基金`, `Event-driven hedge funds`], [`政府債券`, `Government bonds`]], 2, `流動性高，並受惠避險資金。`, `They are liquid and gain from flight to quality.`],
    [`上市資產大跌，使私募資產比重被動上升，稱為：`, `Falling listed assets push up the private share of a portfolio. This is the:`, [[`分母效應`, `Denominator effect`], [`J 曲線效應`, `J-curve effect`], [`彎曲因子`, `Bow factor`]], 0, `總值縮小，而私募估值滯後。`, `The total shrinks while private marks lag.`],
    [`哪位投資者最適合大量另類投資？`, `Which investor best suits a large allocation to alternatives?`, [[`三年後要買屋的夫婦`, `A couple buying a home in three years`], [`有內部團隊的主權基金`, `A sovereign fund with its own team`], [`沒有職員的小型慈善團體`, `A small charity with no staff`]], 1, `年期長，並有專長和規模。`, `It has horizon, expertise and scale.`],
    [`因子法相對傳統分類的主要缺點是？`, `The main drawback of a factor approach against traditional classes is that:`, [[`看不到重疊風險`, `It hides overlapping risks`], [`不能包括私人資產`, `It can't cover private assets`], [`敏感度不穩定，較難溝通`, `Loadings shift and are hard to explain`]], 2, `執行亦較困難。`, `It is also harder to carry out.`]
  ],
  terms: [
    [`未繳承諾`, `Unfunded commitment`, `已承諾但尚未被催繳的資本。`, `Capital promised but not yet called.`],
    [`分母效應`, `Denominator effect`, `總資產下跌令非流動資產比重被動上升。`, `Illiquid weights rising because total assets fall.`],
    [`年份分散`, `Vintage diversification`, `把承諾分散到不同年份成立的基金。`, `Spreading commitments across funds of different start years.`],
    [`彎曲因子`, `Bow factor`, `決定基金分派隨時間快慢的參數。`, `A parameter for how late a fund distributes.`],
    [`贖回限制`, `Gate`, `限制投資者在某段時間內可贖回金額的條款。`, `A limit on redemptions in a period.`]
  ]
});
