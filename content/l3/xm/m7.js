/* CFA Level III · Private Markets Pathway · LM7 — Infrastructure (original content) */
IF.addModule({
  id: 'l3xm7',
  intro: [
    `收費公路、電網、水務和數據網絡提供必需服務，現金流長而穩定，但受政策和建築風險影響。本單元說明投資特點、方法、項目周期、債務規模和估值。`,
    `Toll roads, power grids, water and data networks provide essential services with long, steady cash flow, but face policy and construction risk. This module covers features, methods, the project life cycle, debt sizing and valuation.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`特點、類別和投資方法`, `Features, types and methods`],
      blocks: [
        ['p', `<b>基建特點</b>：必需服務、需求穩定、進入門檻高（往往是自然壟斷）、資本密集、年期長、收入多與通脹掛鈎、受監管或合約保障。`, `<b>Infrastructure</b> offers essential services with stable demand, high barriers (often natural monopoly), heavy capital, long lives, revenue often linked to inflation, and regulation or contracts.`],
        ['tbl', { head: [[`收入模式`, `Revenue model`], [`例子`, `Example`], [`風險`, `Risk`]], rows: [
          [[`可用性付款`, `Availability payment`], [`政府按設施可用程度付款：醫院、學校`, `Government pays if the facility is usable: hospitals, schools`], [`最低；政府信用`, `Lowest; government credit`]],
          [[`受監管`, `Regulated`], [`按監管資產值取得准許回報：水務、電網`, `Allowed return on a regulated asset base: water, grids`], [`監管重訂`, `Regulatory resets`]],
          [[`合約`, `Contracted`], [`長期購電協議：風電、管道`, `Long-term offtake contracts: wind farms, pipelines`], [`對手信用、續約`, `Counterparty, renewal`]],
          [[`需求為本`, `Demand-based`], [`收費公路、機場、港口`, `Toll roads, airports, ports`], [`交通量、經濟周期`, `Traffic, the economy`]],
          [[`商業（merchant）`, `Merchant`], [`按市價售電`, `Power sold at market prices`], [`最高；價格波動`, `Highest; price swings`]]] }],
        ['p', `<b>綠地</b>（新建）有建築和啟用風險，前期沒有收入；<b>棕地</b>（已營運）收入較確定；次階段棕地毋須大額開支。<b>公私合營（PPP）</b>由私人設計、建造、融資、營運，期滿歸還政府（BOT）。`, `<b>Greenfield</b> (new) projects carry construction and ramp-up risk with no early income; <b>brownfield</b> (operating) assets are more certain, most of all those needing no large spending. In a <b>public–private partnership (PPP)</b>, a private party designs, builds, finances and operates, then hands back at the end (BOT).`],
        ['p', `<b>投資途徑</b>：直接（控制大、資金多、集中）、基金（封閉式 10–15 年或開放式）、共同投資、上市基建公司和債務。資產年期遠長於封閉式基金，因此長期資金宜考慮開放式或直接。`, `<b>Routes</b>: direct (control, large sums, concentration), funds (closed-end 10–15 years, or open-ended), co-investment, listed companies and debt. Assets outlive closed-end funds, so long-term money may prefer open-ended or direct holdings.`],
        ['key', `先看誰付錢：政府、監管用戶、合約買家，還是市場。`, `First ask who pays: government, regulated users, contracted buyers or the market.`]
      ]
    },
    {
      id: 'l2',
      title: [`項目周期、債務和股本`, `Project life cycle, debt and equity`],
      blocks: [
        ['ol', [`<b>發展期</b>：選址、許可、合約。風險最高，由發起人股本支持。`, `<b>建築期</b>：以固定總價交鑰匙合約（EPC）轉移成本和工期風險；建築貸款和股本。`, `<b>啟用期</b>：需求逐步建立。`, `<b>營運期</b>：現金流穩定；可以長期債券再融資，回報要求下降，早期投資者獲利退出。`, `<b>期滿</b>：移交、重新投標或拆除。`], [`<b>Development</b>: site, permits, contracts; riskiest, funded by sponsors' equity.`, `<b>Construction</b>: a fixed-price turnkey (EPC) contract shifts cost and delay risk; construction loans and equity.`, `<b>Ramp-up</b>: demand builds.`, `<b>Operation</b>: cash flow is steady; refinance with long bonds, required returns fall and early investors exit at a gain.`, `<b>End</b>: hand over, rebid or dismantle.`]],
        ['p', `<b>項目融資</b>由項目公司（SPV）借款，只以項目現金流償還，對發起人<b>無追索或有限追索</b>。債務比重高（60–90%），因為現金流穩定；貸款人以契約、儲備帳和分派限制保護自己。`, `In <b>project finance</b>, a project company (SPV) borrows and repays only from the project's cash flow, with <b>no or limited recourse</b> to sponsors. Debt is high (60–90%) as cash flow is steady; lenders rely on covenants, reserve accounts and distribution lock-ups.`],
        ['f', [`DSCR = 可用於償債的現金流（CFADS）÷ 當期本息；債務承擔力 =（CFADS ÷ 最低 DSCR）× 年金現值系數`, `DSCR = cash flow available for debt service (CFADS) ÷ debt service; debt capacity = (CFADS ÷ minimum DSCR) × annuity factor`], ``],
        ['ex', `例子：可以借多少？`, `Example: how much debt?`, `每年 CFADS 3,000 萬，最低 DSCR 1.30，利率 6%，20 年。每年最多償債 2,308 萬，年金系數 11.47，債務承擔力 2.65 億。如交通量下跌令 CFADS 少兩成，DSCR 跌至 1.04，分派即被鎖定。`, `CFADS is $30 million a year, the minimum DSCR 1.30, the rate 6% and the term 20 years. Debt service can be at most $23.08 million; with an annuity factor of 11.47, capacity is $265 million. If traffic cuts CFADS by a fifth, DSCR falls to 1.04 and payouts to owners are locked.`],
        ['w', 'projfin', {}],
        ['key', `DSCR 決定可借多少。完工後風險下降，是再融資和退出的時機。`, `DSCR sets how much you can borrow. Once built, risk falls: the time to refinance or exit.`]
      ]
    },
    {
      id: 'l3',
      title: [`盡職審查、估值和配置`, `Due diligence, valuation and allocation`],
      blocks: [
        ['p', `<b>盡職審查</b>：需求預測（交通顧問往往過度樂觀）、特許和監管條款、對手信用、技術狀況和維修、環境許可和社區、政治風險、利率和通脹掛鈎，以及期滿責任。`, `<b>Due diligence</b>: demand forecasts (traffic advisers tend to be optimistic), concession and regulation, counterparty credit, technical condition and upkeep, environmental permits and communities, politics, rate and inflation linkage, and end-of-life duties.`],
        ['p', `<b>估值</b>以 DCF 為主，因為每項資產獨特而年期長。<b>有限年期特許權</b>沒有終值：即使現金流平穩，價值每年遞減，因此不可用永續增長。以股本現金流（FCFE）和隨風險下降的折現率估算；倍數（EV/EBITDA、EV/監管資產值）作核對。`, `<b>Valuation</b> rests on DCF since assets are unique and long-lived. A <b>finite concession</b> has no terminal value: even with level cash flow its value runs down, so don't use a growing perpetuity. Discount cash flow to equity at a rate that falls as risk falls; use multiples (EV/EBITDA, EV/regulated asset base) as a check.`],
        ['ex', `例子：特許權不是永續`, `Example: a concession isn't a perpetuity`, `餘下 25 年，每年股本現金流 1,200 萬，要求回報 10%。價值 = 12 × 9.077 = 1.089 億。誤用永續公式得 1.2 億，高估 10%。如只剩 10 年，價值是 7,370 萬，永續公式高估 63%。`, `With 25 years left, equity cash flow of $12 million a year and a 10% required return, value is 12 × 9.077 = $108.9 million. A perpetuity gives $120 million, 10% too high. With ten years left the value is $73.7 million and the perpetuity overstates it by 63%.`],
        ['p', `<b>風險與回報</b>：由低至高為基建債務、可用性 PPP、受監管公用、合約能源、需求為本、商業發電和新興市場綠地。基建債務違約率較同級企業債低，收回率較高。配置上提供收入、通脹關聯和分散，適合長年期投資者；槓桿高令其對利率敏感，政治風險亦難分散。`, `<b>Risk and return</b> rise from infrastructure debt through availability PPPs, regulated utilities, contracted energy and demand-based assets to merchant power and emerging greenfield. Infrastructure debt has lower defaults and higher recoveries than like-rated corporates. It gives income, inflation linkage and diversification for long horizons, though leverage makes it rate sensitive and politics is hard to diversify.`],
        ['w', 'essay', { s: [`退休基金研究購入一條收費公路：營運八年，特許期餘 15 年；收費按通脹調整；CFADS 每年 5,000 萬元（實質）。現有債務每年本息 3,600 萬元，契約最低 DSCR 1.20，低於 1.25 便鎖定分派。政府正考慮興建平行免費公路，顧問估計或令 CFADS 減少 15%。賣方以永續增長模型定價。`, `A pension fund is studying a toll road that has run for eight years, with 15 left in the concession. Tolls rise with inflation and CFADS is $50 million a year in real terms. Debt service is $36 million a year, with a covenant DSCR of 1.20 and payouts locked below 1.25. The government may build a free parallel road, which advisers think could cut CFADS by 15%. The seller's price uses a growing perpetuity.`], qs: [
          { q: [`計算現時和平行公路啟用後的 DSCR，並說明後果。`, `Calculate the DSCR now and after the parallel road, and state the consequence.`], a: [[`現時 50 ÷ 36 = 1.39。`, `Now 50 ÷ 36 = 1.39.`, 1], [`其後 42.5 ÷ 36 = 1.18：低於鎖定線和契約，分派停止並屬違約事件。`, `Afterwards 42.5 ÷ 36 = 1.18: below the lock-up and the covenant, so payouts stop and it is an event of default.`, 2]] },
          { q: [`指出賣方估值方法的錯誤。`, `Identify the error in the seller's valuation.`], a: [[`特許期只剩 15 年，之後交還政府，沒有永續現金流；應折現 15 年現金流而不計終值。`, `Only 15 years remain before hand-back, so there is no perpetual cash flow; discount 15 years with no terminal value.`, 2]] },
          { q: [`建議兩項投資前的保障。`, `Recommend two protections to seek before investing.`], a: [[`檢視或爭取特許協議內的競爭保護／補償條款，或政治風險保險。`, `Check or negotiate a non-compete or compensation clause in the concession, or buy political risk insurance.`, 2], [`降低買價或槓桿、按里程碑付款，並以獨立交通研究作壓力測試。`, `Pay less or borrow less, tie part of the price to milestones, and stress-test with an independent traffic study.`, 1]] }] }],
        ['key', `有限年期的特許權，不要加終值。`, `Never add a terminal value to a finite concession.`]
      ]
    }
  ],
  quiz: [
    [`哪種收入模式的需求風險最低？`, `Which revenue model has the least demand risk?`, [[`收費公路`, `Toll road`], [`可用性付款`, `Availability payment`], [`商業發電`, `Merchant power`]], 1, `政府按設施可用程度付款。`, `Government pays for availability, not use.`],
    [`CFADS 40，每年本息 32。DSCR 是？`, `CFADS is 40 and debt service 32. DSCR is:`, [[`1.25`, `1.25`], [`0.80`, `0.80`], [`1.50`, `1.50`]], 0, `40 ÷ 32。`, `40 ÷ 32.`],
    [`項目融資的貸款人主要依賴：`, `Project finance lenders rely mainly on:`, [[`發起人的全部資產`, `All the sponsor's assets`], [`政府擔保`, `A government guarantee`], [`項目本身的現金流`, `The project's cash flow`]], 2, `無追索或有限追索。`, `Recourse is limited or absent.`],
    [`特許權尚餘 12 年，估值時應：`, `With 12 years left in a concession, valuation should:`, [[`不計終值`, `Leave out terminal value`], [`使用永續增長`, `Use a growing perpetuity`], [`只用市盈率`, `Use only P/E`]], 0, `期滿須交還。`, `The asset is handed back.`],
    [`綠地項目與棕地相比：`, `Compared with brownfield, greenfield projects have:`, [[`即時穩定收入`, `Immediate steady income`], [`較高建築風險`, `More construction risk`], [`較低預期回報`, `Lower expected return`]], 1, `前期沒有收入。`, `There is no income early on.`],
    [`固定總價交鑰匙合約主要把哪種風險轉移予承建商？`, `A fixed-price turnkey contract mainly shifts to the contractor:`, [[`利率風險`, `Interest rate risk`], [`交通量風險`, `Traffic risk`], [`成本超支和延誤風險`, `Cost and delay risk`]], 2, `屬建築期風險。`, `These are construction risks.`]
  ],
  terms: [
    [`公私合營`, `Public–private partnership (PPP)`, `私人機構按合約提供公共設施的安排。`, `A contract under which a private party provides public facilities.`],
    [`可用性付款`, `Availability payment`, `按設施可用程度而非使用量付款。`, `Payment for a facility being available, not for its use.`],
    [`償債覆蓋率`, `Debt service coverage ratio (DSCR)`, `可償債現金流除以本息。`, `Cash flow available for debt service over principal and interest.`],
    [`無追索融資`, `Non-recourse finance`, `貸款人只可向項目追討。`, `Lenders can claim only on the project.`],
    [`綠地投資`, `Greenfield investment`, `投資新建項目。`, `Investing in newly built projects.`],
    [`分派鎖定`, `Distribution lock-up`, `覆蓋率過低時禁止向股東分派。`, `A bar on payouts to owners when coverage is low.`]
  ]
});
