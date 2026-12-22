/* CFA Level I · Fixed Income · LM16 — Credit Analysis for Corporate Issuers (original content) */
IF.addModule({
  id: 'fi16',
  intro: [
    `企業信貸分析關心的是下行情況：在經濟周期最差的時候，公司的現金流是否仍足以償還債務；如果違約，債權人可以收回多少。本單元介紹評估企業信貸的質化因素和「信貸的四個 C」、信貸分析常用的財務比率，以及債務的償還次序、回收率和評級的下調級數。`,
    `Corporate credit analysis is about the downside: whether a company's cash flow can still service its debt at the bottom of the cycle, and how much creditors recover if it defaults. This module covers the qualitative factors and the "four Cs of credit", the financial ratios credit analysts use, and debt seniority, recovery rates and rating notching.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`質化因素和信貸的四個 C`, `Qualitative factors and the four Cs of credit`],
      blocks: [
        ['p', `股票分析師關心公司可以增長多少；債權人的回報卻有上限，最多只能收回本息，所以更關心最壞情況下會損失多少。質化分析的重點包括：`,
              `Equity analysts care how much a company can grow; a lender's return is capped at getting its money back with interest, so it cares more about how much could be lost in the worst case. Qualitative analysis looks at:`],
        ['ul', [`<b>商業模式</b>：收入怎樣產生、成本結構中固定成本佔多少、業務的周期性有多高。`,
                `<b>行業結構和競爭地位</b>：市場份額、進入門檻、定價能力，以及科技或監管變化帶來的威脅。`,
                `<b>管理層和公司管治</b>：策略和往績，以及財務政策，例如會否為回購股份而大量借貸。`,
                `<b>ESG 因素</b>：環境負債、監管罰款和管治失誤都可能損害還款能力。`],
               [`<b>Business model</b>: how revenue is earned, how much of the cost base is fixed, how cyclical the business is.`,
                `<b>Industry structure and competitive position</b>: market share, barriers to entry, pricing power, and threats from technology or regulation.`,
                `<b>Management and governance</b>: strategy and track record, and financial policy, such as whether it borrows heavily to buy back shares.`,
                `<b>ESG factors</b>: environmental liabilities, regulatory fines and governance failures can all damage the ability to repay.`]],
        ['tbl', {
          head: [[`信貸的四個 C`, `The four Cs of credit`], [`要回答的問題`, `The question it answers`]],
          rows: [
            [[`能力（capacity）`, `Capacity`], [`公司能否以經營現金流償還債務？這是最核心的一項。`, `Can the company repay from operating cash flow? This is the core question.`]],
            [[`資本（capital）`, `Capital`], [`公司有多少權益和其他資源作緩衝，吸收虧損？`, `How much equity and other resources cushion losses?`]],
            [[`抵押品（collateral）`, `Collateral`], [`違約時有甚麼資產可以出售償債，價值有多可靠？`, `What assets could be sold to repay in a default, and how reliable is their value?`]],
            [[`條款（covenants）`, `Covenants`], [`合約條款怎樣限制管理層做損害債權人的事？`, `How do the terms stop management from acting against lenders?`]]
          ]
        }],
        ['p', `有些分析框架加上第五個 C：品格（character），即管理層的誠信和處事態度。品格難以量化，但歷來不少違約都與管理層隱瞞或過度冒險有關。`,
              `Some frameworks add a fifth C, character: the integrity and conduct of management. It is hard to quantify, but many defaults have involved management concealment or excessive risk-taking.`],
        ['ca', `加拿大受監管的公用事業和管道公司收入受監管機構批准的收費支持，現金流穩定，評級機構因此容許它們有較高的槓桿而仍維持投資級評級；同樣的槓桿放在周期性很強的礦業或能源開採公司身上，評級會低得多。`,
               `Canadian regulated utilities and pipeline companies earn regulator-approved rates and have steady cash flows, so agencies let them carry more leverage while staying investment grade; the same leverage at a highly cyclical mining or energy producer would mean a much lower rating.`],
        ['key', `企業信貸分析着重下行風險。質化因素包括商業模式、行業和競爭地位、管理層和管治，以及 ESG。信貸的四個 C 是能力、資本、抵押品和條款，其中以經營現金流償債的能力最重要。`,
                `Corporate credit analysis focuses on downside risk. Qualitative factors include the business model, industry and competitive position, management and governance, and ESG. The four Cs are capacity, capital, collateral and covenants, of which capacity to repay from operating cash flow matters most.`]
      ]
    },
    {
      id: 'l2',
      title: [`信貸分析的財務比率`, `Financial ratios for credit analysis`],
      blocks: [
        ['p', `信貸分析師主要用四類比率：盈利能力、覆蓋能力、槓桿和現金流。評級機構計算前通常會調整財務報表，例如把租賃負債和退休金赤字加入債務，令不同公司可以比較。常用的現金流量度包括：`,
              `Credit analysts rely on four groups of ratios: profitability, coverage, leverage and cash flow. Rating agencies usually adjust the statements first, for example adding lease liabilities and pension deficits to debt, so companies can be compared. Common cash flow measures include:`],
        ['ul', [`<b>經營所得資金</b>（funds from operations，FFO）：淨利潤加折舊、攤銷和其他非現金項目，即未計營運資金變動的經營現金流。`,
                `<b>自由現金流</b>（free cash flow）：經營現金流減資本開支；再減股息，就是扣除股息後的自由現金流。`,
                `<b>保留現金流</b>（retained cash flow，RCF）：FFO 減股息。`],
               [`<b>Funds from operations (FFO)</b>: net income plus depreciation, amortisation and other non-cash items; operating cash flow before working-capital changes.`,
                `<b>Free cash flow</b>: operating cash flow minus capital spending; subtracting dividends as well gives free cash flow after dividends.`,
                `<b>Retained cash flow (RCF)</b>: FFO minus dividends.`]],
        ['ex', `例子：一家公司的信貸比率`, `Example: one company's credit ratios`,
              `一家公司收入 4,000，EBITDA 900，EBIT 600，利息開支 120，FFO 650，資本開支 350，股息 100，總債務 2,400，現金 300，股東權益 2,600。盈利能力：EBITDA 利潤率 22.5%，EBIT 利潤率 15.0%。覆蓋能力：EBITDA ÷ 利息 7.5 倍，EBIT ÷ 利息 5.0 倍。槓桿：債務 ÷ EBITDA 2.67 倍，淨債務 ÷ EBITDA 2.33 倍，FFO ÷ 債務 27.1%，保留現金流 ÷ 債務 22.9%，債務 ÷ (債務 + 權益) 48.0%。這組數字大致符合中等投資級公司的水平，但要與同業和評級機構的參考範圍比較才有意義。`,
              `A company has revenue of 4,000, EBITDA of 900, EBIT of 600, interest of 120, FFO of 650, capital spending of 350, dividends of 100, total debt of 2,400, cash of 300 and equity of 2,600. Profitability: EBITDA margin 22.5%, EBIT margin 15.0%. Coverage: EBITDA ÷ interest 7.5 times, EBIT ÷ interest 5.0 times. Leverage: debt ÷ EBITDA 2.67 times, net debt ÷ EBITDA 2.33 times, FFO ÷ debt 27.1%, retained cash flow ÷ debt 22.9%, debt ÷ (debt + equity) 48.0%. These figures broadly fit a mid investment-grade company, but they mean something only against peers and the agencies' reference ranges.`],
        ['w', 'cratio', {}],
        ['tbl', {
          head: [[`評級（示意，各行業不同）`, `Rating (illustrative; varies by industry)`], [`債務 ÷ EBITDA`, `Debt ÷ EBITDA`], [`EBITDA ÷ 利息`, `EBITDA ÷ interest`]],
          rows: [
            ['A', [`約 1.5–2 倍`, `About 1.5–2 times`], [`10 倍以上`, `Over 10 times`]],
            ['BBB', [`約 2–3 倍`, `About 2–3 times`], [`約 6–10 倍`, `About 6–10 times`]],
            ['BB', [`約 3–4 倍`, `About 3–4 times`], [`約 3–6 倍`, `About 3–6 times`]],
            ['B', [`約 4–6 倍`, `About 4–6 times`], [`約 1.5–3 倍`, `About 1.5–3 times`]]
          ]
        }],
        ['p', `比率要看趨勢和同業比較：槓桿逐年上升、覆蓋率逐年下降，往往是評級下調的先兆。周期性行業要看整個周期的平均和最差年份，而不是只看景氣時的數字。`,
              `Ratios should be read for trends and against peers: leverage rising and coverage falling year after year often signal a downgrade ahead. For cyclical industries, look at averages and the worst years over a whole cycle, not just the good years.`],
        ['key', `信貸分析的比率分為盈利能力（EBITDA 和 EBIT 利潤率）、覆蓋能力（EBITDA 或 EBIT ÷ 利息）、槓桿（債務或淨債務 ÷ EBITDA、FFO ÷ 債務、債務 ÷ 資本）和現金流（FFO、自由現金流、保留現金流）。比率要與同業比較並看趨勢；槓桿越高、覆蓋率越低，信貸質素越弱。`,
                `Credit ratios cover profitability (EBITDA and EBIT margins), coverage (EBITDA or EBIT ÷ interest), leverage (debt or net debt ÷ EBITDA, FFO ÷ debt, debt ÷ capital) and cash flow (FFO, free cash flow, retained cash flow). Compare them with peers and over time; higher leverage and lower coverage mean weaker credit.`]
      ]
    },
    {
      id: 'l3',
      title: [`償還次序、回收率和下調級數`, `Seniority, recovery and notching`],
      blocks: [
        ['p', `違約時，債權人按償還次序（priority of claims）獲償：有抵押債務以抵押品優先獲償，其次是無抵押債務，最後才輪到優先股和普通股。同一類別內再細分：`,
              `In a default, creditors are paid according to the priority of claims: secured debt is paid first from its collateral, then unsecured debt, and only then preferred and common shares. Each class is further ranked:`],
        ['tbl', {
          head: [[`償還次序（由高至低）`, `Ranking (highest first)`], [`歷史回收率（示意，隨周期大幅變動）`, `Historical recovery (illustrative; varies widely with the cycle)`]],
          rows: [
            [[`第一留置權有抵押貸款和債券`, `First-lien secured loans and bonds`], [`較高，常見約 60–80%`, `High, often about 60–80%`]],
            [[`第二留置權有抵押債務`, `Second-lien secured debt`], [`中等`, `Moderate`]],
            [[`優先無抵押債券`, `Senior unsecured bonds`], [`常見約 35–45%`, `Often about 35–45%`]],
            [[`優先次級債券`, `Senior subordinated bonds`], [`較低`, `Lower`]],
            [[`次級和初級次級債券`, `Subordinated and junior subordinated bonds`], [`最低，常見約 20–30% 或以下`, `Lowest, often about 20–30% or less`]]
          ]
        }],
        ['p', `按絕對優先原則（absolute priority rule），較優先的債權人要全數獲償，較次級的才可以分得任何東西。但在重組中，這個原則經常被違反：為了避免冗長的法律程序和估值爭議，各方往往協商一個方案，讓次級債權人甚至股東也分得少量價值，以換取他們支持方案。`,
              `Under the absolute priority rule, senior creditors must be paid in full before juniors receive anything. In reorganisations this rule is often broken: to avoid long court battles and valuation disputes, the parties usually negotiate a plan that gives junior creditors, or even shareholders, a little value in return for their support.`],
        ['ex', `例子：違約後的分配`, `Example: distribution after a default`,
              `一家公司違約，可分配的價值為 6 億元。債權包括：有抵押銀行貸款 3 億元、優先無抵押債券 4 億元、次級債券 2 億元。按絕對優先原則：銀行貸款全數收回（100%）；優先無抵押債券分得餘下 3 億元，回收率 3 ÷ 4 = 75%；次級債券回收率 0%。如果協商結果是次級債券持有人分得 1,000 萬元，優先無抵押債券的回收率就降至 2.9 ÷ 4 = 72.5%。`,
              `A company defaults with $600 million of value to distribute. Claims are a $300 million secured bank loan, $400 million of senior unsecured bonds and $200 million of subordinated bonds. Under absolute priority, the bank loan is repaid in full (100%); the senior unsecured bonds share the remaining $300 million, a 3 ÷ 4 = 75% recovery; the subordinated bonds get 0%. If a negotiated deal gives subordinated holders $10 million, the senior unsecured recovery falls to 2.9 ÷ 4 = 72.5%.`],
        ['p', `<b>結構性次級</b>（structural subordination）：如果債券由控股公司發行，而業務和資產都在附屬公司，控股公司只能靠附屬公司派上來的股息償債。附屬公司的債權人對附屬公司資產有優先權，所以控股公司的債權人即使持有「優先」債券，實際上排在附屬公司債權人之後。`,
              `<b>Structural subordination</b>: if bonds are issued by a holding company while the business and assets sit in subsidiaries, the holding company can repay only from dividends the subsidiaries send up. The subsidiaries' creditors have first claim on subsidiary assets, so holding-company creditors, even with "senior" bonds, effectively rank behind them.`],
        ['p', `評級機構通常以優先無抵押債務的評級作為發行人評級，再按償還次序對個別債券下調或上調級數。投資級發行人的違約概率低，回收率的差異影響較小，所以下調級數的幅度較少；高收益發行人違約的可能性較高，回收率的差異更重要，下調級數的幅度亦較大。`,
              `Agencies usually treat the senior unsecured rating as the issuer rating, then notch individual bonds down or up by ranking. Investment-grade issuers are unlikely to default, so differences in recovery matter less and notching is narrower; high-yield issuers are likelier to default, recovery differences matter more and notching is wider.`],
        ['ca', `加拿大大型企業的債務重組通常按《公司債權人安排法》（CCAA）進行，適用於債務超過 500 萬元的公司：公司在法庭保護下繼續營運，與債權人協商重組方案。規模較小的公司則多數按《破產及無力償債法》（BIA）提出建議或清盤。`,
               `Large Canadian companies usually restructure under the Companies' Creditors Arrangement Act (CCAA), which applies to companies with more than $5 million of debt: the company keeps operating under court protection while negotiating a plan with creditors. Smaller companies mostly use proposals or liquidation under the Bankruptcy and Insolvency Act (BIA).`],
        ['key', `違約時按償還次序獲償：有抵押（第一留置權先於第二留置權）、優先無抵押、次級，最後是股東；次序越高，回收率通常越高。絕對優先原則在重組中經常被協商打破。控股公司債權人處於結構性次級。高收益發行人的債券評級下調級數幅度較大。`,
                `In a default, claims are paid by seniority: secured (first lien before second lien), senior unsecured, subordinated, then shareholders; higher ranking usually means higher recovery. Negotiated reorganisations often break the absolute priority rule. Holding-company creditors are structurally subordinated. High-yield issue ratings are notched more widely.`]
      ]
    }
  ],
  quiz: [
    [`信貸的四個 C 中，「能力」（capacity）指甚麼？`, `In the four Cs of credit, what does capacity mean?`,
      [[`保障債權人的合約條款`, `Contract terms protecting lenders`], [`以經營現金流償債的能力`, `Ability to repay from operating cash flow`], [`為債務作擔保的資產`, `Assets pledged to secure the debt`]], 1,
      `這是四個 C 中最核心的一項。`, `It is the core of the four Cs.`],
    [`EBITDA 500，利息開支 80。EBITDA 利息覆蓋率是多少？`, `EBITDA is 500 and interest expense 80. What is the EBITDA interest coverage?`,
      [[`6.25 倍`, `6.25 times`], [`0.16 倍`, `0.16 times`], [`4.20 倍`, `4.20 times`]], 0,
      `500 ÷ 80 = 6.25 倍。`, `500 ÷ 80 = 6.25 times.`],
    [`總債務 1,800，現金 200，EBITDA 400。淨債務 ÷ EBITDA 是多少？`, `Total debt is 1,800, cash 200 and EBITDA 400. What is net debt ÷ EBITDA?`,
      [[`4.5 倍`, `4.5 times`], [`4.0 倍`, `4.0 times`], [`5.0 倍`, `5.0 times`]], 1,
      `(1,800 − 200) ÷ 400 = 4.0 倍。`, `(1,800 − 200) ÷ 400 = 4.0 times.`],
    [`以下哪個比率越高，表示信貸質素越弱？`, `Which ratio signals weaker credit as it rises?`,
      [[`EBITDA ÷ 利息`, `EBITDA ÷ interest`], [`FFO ÷ 債務`, `FFO ÷ debt`], [`債務 ÷ EBITDA`, `Debt ÷ EBITDA`]], 2,
      `槓桿越高，償債壓力越大。`, `More leverage means more strain on repayment.`],
    [`違約後可分配 500；有抵押債務 200，優先無抵押債券 400，次級債券 100。按絕對優先原則，優先無抵押債券的回收率是多少？`, `After a default, 500 is available; secured debt is 200, senior unsecured bonds 400 and subordinated bonds 100. Under absolute priority, what do senior unsecured bonds recover?`,
      [[`100%`, `100%`], [`60%`, `60%`], [`75%`, `75%`]], 2,
      `有抵押債務先取 200，餘下 300 ÷ 400 = 75%。`, `Secured takes 200 first; the remaining 300 ÷ 400 = 75%.`],
    [`絕對優先原則在重組中經常被違反，原因之一是甚麼？`, `Why is the absolute priority rule often broken in reorganisations?`,
      [[`為加快協議，次級債權人亦獲分配`, `Juniors get something to speed up a deal`], [`法律禁止優先債權人收回全數`, `The law bars seniors from full recovery`], [`有抵押債權人必須放棄抵押品`, `Secured lenders must give up collateral`]], 0,
      `協商可以避免冗長的法律程序和估值爭議。`, `Negotiation avoids long court fights and valuation disputes.`],
    [`控股公司的債權人為甚麼處於結構性次級？`, `Why are a holding company's creditors structurally subordinated?`,
      [[`控股公司的債券沒有票息`, `Holding company bonds pay no coupon`], [`要等附屬公司的債權人先獲償`, `Subsidiary creditors are paid first`], [`控股公司沒有任何資產`, `The holding company owns no assets`]], 1,
      `控股公司只能靠附屬公司派上來的股息償債。`, `It can repay only from dividends the subsidiaries send up.`],
    [`評級機構為甚麼對高收益發行人的債券作較大幅度的下調級數？`, `Why do agencies notch high-yield issuers' bonds more widely?`,
      [[`高收益債券全部有抵押`, `All high-yield bonds are secured`], [`高收益發行人沒有優先債券`, `High-yield issuers have no senior debt`], [`違約可能性高，回收差異更重要`, `Default is likelier, so recovery matters more`]], 2,
      `投資級發行人違約概率低，回收率的影響較小。`, `For investment-grade issuers default is unlikely, so recovery matters less.`]
  ],
  terms: [
    [`信貸的四個 C`, `Four Cs of credit`, `能力、資本、抵押品和條款，評估借款人信貸的傳統框架。`, `Capacity, capital, collateral and covenants: a classic credit framework.`],
    [`經營所得資金`, `Funds from operations (FFO)`, `淨利潤加非現金項目，即未計營運資金變動的經營現金流。`, `Net income plus non-cash items; operating cash flow before working capital.`],
    [`保留現金流`, `Retained cash flow (RCF)`, `FFO 減股息。`, `FFO minus dividends.`],
    [`淨債務`, `Net debt`, `總債務減現金。`, `Total debt minus cash.`],
    [`利息覆蓋率`, `Interest coverage`, `EBITDA 或 EBIT 除以利息開支。`, `EBITDA or EBIT divided by interest expense.`],
    [`償還次序`, `Priority of claims`, `違約時各類債權人和股東獲償的先後次序。`, `The order in which claims are paid in a default.`],
    [`第一留置權`, `First lien`, `對抵押品有最優先索償權的有抵押債務。`, `Secured debt with the first claim on the collateral.`],
    [`次級債務`, `Subordinated debt`, `償還次序排在優先債務之後的債務。`, `Debt ranking behind senior debt.`],
    [`絕對優先原則`, `Absolute priority rule`, `較優先的債權人全數獲償後，次級的才可分得任何東西。`, `Seniors are paid in full before juniors get anything.`],
    [`結構性次級`, `Structural subordination`, `控股公司債權人排在附屬公司債權人之後的情況。`, `Holding-company creditors ranking behind subsidiary creditors.`],
    [`公司債權人安排法`, `Companies' Creditors Arrangement Act (CCAA)`, `加拿大大型企業在法庭保護下重組債務的法例。`, `The Canadian law for large companies restructuring under court protection.`]
  ]
});
