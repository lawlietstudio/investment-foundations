/* CFA Level I · Equities · LM10 — Company Analysis: Past, Present, and Future (original content) */
IF.addModule({
  id: 'eq10',
  intro: [
    `行業分析之後，就要分析公司本身：它以甚麼策略競爭？優勢能否持續？收入和利潤由甚麼驅動？資本運用得好不好？本單元依次討論公司的競爭策略和地位、收入驅動因素、經營利潤和定價能力，以及營運資金、資本投資和資本結構。`,
    `After the industry comes the company itself: what strategy does it compete with, and can its advantages last? What drives its revenue and profit, and how well does it use capital? This module covers the company's competitive strategy and position, revenue drivers, operating profitability and pricing power, and then working capital, capital investment and capital structure.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`競爭策略和地位`, `Competitive strategy and position`],
      blocks: [
        ['tbl', {
          head: [[`策略`, `Strategy`], [`做法`, `How it works`], [`例子`, `Example`]],
          rows: [
            [[`成本領先`, `Cost leadership`], [`以行業最低的成本經營，以低價或較高的利潤率取勝`, `Operate at the industry's lowest cost and win on price or margin`], [`大型折扣零售商`, `A large discount retailer`]],
            [[`差異化`, `Differentiation`], [`提供客戶願意付出溢價的獨特產品、品牌或服務`, `Offer unique products, brands or service that customers will pay more for`], [`高端消費品牌`, `A premium consumer brand`]],
            [[`集中`, `Focus`], [`專注一個細分市場，在其中以成本或差異化取勝`, `Concentrate on a niche and win there on cost or differentiation`], [`只服務某類專業客戶的軟件公司`, `A software firm serving one professional niche`]]
          ]
        }],
        ['p', `既沒有成本優勢、又沒有差異化的公司，容易「夾在中間」（stuck in the middle），利潤受壓。能夠長期維持的競爭優勢（俗稱護城河，moat）通常來自以下來源：`,
              `A company with neither a cost advantage nor differentiation risks being "stuck in the middle" with squeezed profits. Lasting competitive advantages, often called moats, usually come from these sources:`],
        ['ul', [`<b>無形資產</b>：品牌、專利和牌照，例如受監管行業的經營牌照。`,
                `<b>轉換成本</b>：客戶轉用其他產品要付出時間、金錢或風險，例如企業的會計系統。`,
                `<b>網絡效應</b>：用戶越多，產品對每名用戶越有價值。`,
                `<b>成本優勢</b>：規模經濟、獨特的流程、地點或資源。`,
                `<b>有效規模</b>：市場只容得下少數公司，新加入者會令所有人都無利可圖，例如偏遠地區的機場。`],
               [`<b>Intangible assets</b>: brands, patents and licences, such as operating licences in regulated industries.`,
                `<b>Switching costs</b>: customers would lose time, money or take risks by switching, as with a company's accounting system.`,
                `<b>Network effects</b>: the more users, the more valuable the product to each.`,
                `<b>Cost advantages</b>: scale economies, unique processes, locations or resources.`,
                `<b>Efficient scale</b>: a market big enough for only a few firms, where a newcomer would leave everyone unprofitable, such as a regional airport.`]],
        ['p', `競爭優勢是否存在，要以數據驗證：市場佔有率是否穩定或上升？利潤率是否持續高於同業？投入資本回報率是否長期高於資本成本？只有管理層的說法而沒有這些證據，就要保持懷疑。`,
              `Whether an advantage exists should be tested with data: is market share stable or rising, are margins persistently above peers', and has ROIC stayed above the cost of capital for years? Claims from management without such evidence deserve scepticism.`],
        ['w', 'sort', {
          cats: [[`成本領先`, `Cost leadership`], [`差異化`, `Differentiation`], [`集中`, `Focus`]],
          items: [
            { t: [`以龐大採購量壓低成本、長期低價的倉儲式超市`, `A warehouse club using huge volumes to keep prices low`], c: 0, x: [`以最低成本取勝。`, `It wins through lowest cost.`] },
            { t: [`售價比同業高 40% 但仍供不應求的手袋品牌`, `A handbag brand priced 40% above rivals yet still sold out`], c: 1, x: [`客戶願意為品牌付出溢價。`, `Customers pay a premium for the brand.`] },
            { t: [`只為牙醫診所提供管理系統的公司`, `A firm selling practice software only to dental clinics`], c: 2, x: [`專注一個細分市場。`, `It concentrates on one niche.`] }
          ]
        }],
        ['key', `一般策略有成本領先、差異化和集中；兩者皆無的公司容易夾在中間。護城河來自無形資產、轉換成本、網絡效應、成本優勢和有效規模，要以市場佔有率、利潤率和 ROIC 的數據驗證。`,
                `The generic strategies are cost leadership, differentiation and focus; firms with neither advantage get stuck in the middle. Moats come from intangibles, switching costs, network effects, cost advantages and efficient scale, and should be confirmed with share, margin and ROIC data.`]
      ]
    },
    {
      id: 'l2',
      title: [`收入驅動因素、經營利潤和定價能力`, `Revenue drivers, operating profitability and pricing power`],
      blocks: [
        ['p', `收入增長可以分拆為銷量、價格、產品組合、匯率和收購的貢獻。剔除匯率和收購之後的增長稱為內部增長（organic growth），最能反映公司本身的表現。`,
              `Revenue growth can be split into the contributions of volume, price, product mix, currency and acquisitions. Growth excluding currency and acquisitions is organic growth, the best gauge of the business itself.`],
        ['ex', `例子：分拆收入增長`, `Example: splitting revenue growth`,
              `一間消費品公司今年收入增長 6%：銷量增加 3%，價格提高 4%，匯率令收入減少 2%，收購貢獻 1%。內部增長 = 3% + 4% = 7%，比報告的 6% 更好，因為匯率拖累了數字。如果一間公司的增長主要來自收購，分析員就要評估收購的價格和整合風險。`,
              `A consumer goods company's revenue rose 6% this year: volume up 3%, price up 4%, currency down 2% and acquisitions adding 1%. Organic growth = 3% + 4% = 7%, better than the reported 6% because currency weighed on it. If a company's growth comes mainly from acquisitions, the analyst must assess what it paid and the integration risk.`],
        ['p', `經營利潤取決於毛利率和經營開支。毛利率受投入成本、產品組合和定價影響；經營利潤率還受經營槓桿影響：固定成本比例越高，收入變動對利潤的影響越大。按業務分部分析利潤率，可以找出哪些業務真正賺錢。`,
              `Operating profit depends on the gross margin and operating expenses. Gross margin reflects input costs, mix and pricing; operating margin also reflects operating leverage: the larger the share of fixed costs, the more revenue changes move profit. Segment margins show which businesses really make money.`],
        ['h3', `定價能力`, `Pricing power`],
        ['p', `定價能力是公司提高價格而不會失去大量銷量的能力。跡象包括：能夠以高於通脹的幅度加價；投入成本上升時毛利率仍然穩定；價格長期高於同業；需求的價格彈性低。下面的例子中，價格提高 5%，銷量只下跌 1.5%，需求缺乏彈性，收入因此上升。`,
              `Pricing power is the ability to raise prices without losing much volume. Signs include raising prices faster than inflation, a stable gross margin when input costs rise, prices persistently above peers', and low price elasticity of demand. In the example below, a 5% price rise costs only 1.5% of volume: demand is inelastic, so revenue rises.`],
        ['w', 'elast', { p1: 100, p2: 105, q1: 1000, q2: 985 }],
        ['key', `收入增長分拆為銷量、價格、組合、匯率和收購；內部增長剔除匯率和收購。經營利潤受毛利率、經營開支和經營槓桿影響。定價能力的跡象包括加價高於通脹、成本上升時毛利率穩定和需求彈性低。`,
                `Split revenue growth into volume, price, mix, currency and acquisitions; organic growth excludes currency and deals. Operating profit reflects gross margin, operating costs and operating leverage. Signs of pricing power include price rises above inflation, stable margins as costs rise, and low elasticity.`]
      ]
    },
    {
      id: 'l3',
      title: [`營運資金、資本投資和資本結構`, `Working capital, capital investment and capital structure`],
      blocks: [
        ['ul', [`<b>營運資金</b>：比較公司與同業的現金轉換週期、存貨周轉日數和應收帳款日數。營運資金需求低（甚至為負數）的公司，增長時需要的資金較少。`,
                `<b>資本投資的強度</b>：資本開支 ÷ 收入顯示業務的資本密集程度；資本開支 ÷ 折舊大於 1 代表公司在擴張，長期小於 1 則可能投資不足。`,
                `<b>資本運用的回報</b>：投入資本回報率是否高於資本成本？新增投資的回報（增量 ROIC）是上升還是下降？`,
                `<b>資本結構</b>：槓桿和覆蓋比率、債務的到期分佈、信用評級，以及管理層過往在收購、派息和回購上的資本配置紀錄。`],
               [`<b>Working capital</b>: compare the cash conversion cycle, days of inventory and DSO with peers. Firms with low or even negative working capital needs require less money to grow.`,
                `<b>Capital intensity</b>: capex ÷ revenue shows how capital-hungry the business is; capex ÷ depreciation above 1 means expansion, while persistently below 1 may mean underinvestment.`,
                `<b>Returns on capital</b>: does ROIC beat the cost of capital, and is the return on new investment (incremental ROIC) rising or falling?`,
                `<b>Capital structure</b>: leverage and coverage ratios, the debt maturity profile, credit ratings, and management's record of allocating capital to acquisitions, dividends and buybacks.`]],
        ['ex', `例子：增量 ROIC`, `Example: incremental ROIC`,
              `一間公司的稅後經營利潤由 200 增至 230，投入資本由 1,600 增至 1,900。整體 ROIC 由 12.5% 降至 12.1%，增量 ROIC = (230 − 200) ÷ (1,900 − 1,600) = 10%。如果資本成本是 9%，新投資仍然創造價值，但回報已經下降，要留意公司是否開始投資在較差的項目。`,
              `A company's after-tax operating profit rose from 200 to 230 while invested capital grew from 1,600 to 1,900. Overall ROIC slipped from 12.5% to 12.1%, and incremental ROIC = (230 − 200) ÷ (1,900 − 1,600) = 10%. With a 9% cost of capital, new investment still creates value, but returns are falling, so watch whether the company is moving into weaker projects.`],
        ['w', 'roic', { ebit: 300, t: 25, ic0: 1700, ic1: 1900, wacc: 9 }],
        ['dev', `你可以把公司分析整理成一份「驅動因素樹」：每股價值 → FCFF → 收入（銷量 × 價格）、利潤率、再投資（營運資金和資本開支）→ 各自的數據來源。每個節點都對應一個可以每季更新和檢驗的數字。`,
                `You could organise company analysis as a driver tree: value per share → FCFF → revenue (volume × price), margins, reinvestment (working capital and capex) → each one's data source. Every node maps to a number you can update and check each quarter.`],
        ['key', `分析營運資金效率、資本投資強度（資本開支 ÷ 收入和 ÷ 折舊）、ROIC 和增量 ROIC，以及資本結構和管理層的資本配置紀錄。增量 ROIC 下降是值得留意的訊號。`,
                `Analyse working capital efficiency, capital intensity (capex ÷ revenue and ÷ depreciation), ROIC and incremental ROIC, and the capital structure and management's capital allocation record. Falling incremental ROIC is a signal worth watching.`]
      ]
    }
  ],
  quiz: [
    [`以行業最低的成本經營，屬於哪一種一般策略？`, `Operating at the industry's lowest cost is which generic strategy?`,
      [[`成本領先`, `Cost leadership`], [`差異化`, `Differentiation`], [`集中`, `Focus`]], 0,
      `以低價或較高的利潤率取勝。`, `It wins on price or margin.`],
    [`客戶轉用其他會計系統要付出大量時間和風險，這屬於哪一種護城河？`, `Customers facing big time and risk costs to change accounting systems is which moat?`,
      [[`網絡效應`, `Network effects`], [`有效規模`, `Efficient scale`], [`轉換成本`, `Switching costs`]], 2,
      `轉換成本令客戶不願轉用競爭對手。`, `They keep customers from moving to rivals.`],
    [`以下哪一項最能證明公司有可持續的競爭優勢？`, `Which best evidences a lasting competitive advantage?`,
      [[`管理層在年報中這樣說`, `Management says so in the annual report`], [`ROIC 長期高於資本成本`, `ROIC above the cost of capital for years`], [`收入在一年內大幅上升`, `A big one-year jump in revenue`]], 1,
      `要以數據驗證，而不是只靠管理層的說法。`, `Test with data, not management's word.`],
    [`銷量增加 2%、價格提高 3%、匯率令收入減少 4%、收購貢獻 2%。內部增長約是多少？`, `Volume is up 2%, price 3%, currency −4% and acquisitions add 2%. About what is organic growth?`,
      [[`3%`, `3%`], [`5%`, `5%`], [`7%`, `7%`]], 1,
      `內部增長只計銷量和價格：2% + 3% = 5%。`, `Organic growth counts volume and price only: 2% + 3% = 5%.`],
    [`以下哪一項是定價能力強的跡象？`, `Which is a sign of strong pricing power?`,
      [[`投入成本上升時毛利率仍然穩定`, `A steady gross margin as input costs rise`], [`經常要以折扣吸引客戶`, `Frequent discounting to win customers`], [`價格長期低於同業`, `Prices persistently below rivals'`]], 0,
      `公司能把成本升幅轉嫁給客戶。`, `The company passes cost increases on.`],
    [`資本開支 ÷ 折舊長期小於 1，可能代表甚麼？`, `Capex ÷ depreciation persistently below 1 may mean…`,
      [[`公司正在快速擴張`, `The company is expanding fast`], [`公司的稅率很高`, `The company's tax rate is high`], [`公司可能投資不足`, `The company may be underinvesting`]], 2,
      `投資不足以維持現有的資產基礎。`, `Investment is not keeping up with the asset base.`],
    [`稅後經營利潤由 150 增至 165，投入資本由 1,000 增至 1,200。增量 ROIC 是多少？`, `After-tax operating profit rose from 150 to 165 and invested capital from 1,000 to 1,200. What is incremental ROIC?`,
      [[`7.5%`, `7.5%`], [`13.8%`, `13.8%`], [`15%`, `15%`]], 0,
      `(165 − 150) ÷ (1,200 − 1,000) = 7.5%。`, `(165 − 150) ÷ (1,200 − 1,000) = 7.5%.`],
    [`營運資金需求為負數的公司，在增長時有甚麼好處？`, `What advantage does a company with negative working capital needs have as it grows?`,
      [[`不需要繳稅`, `It pays no tax`], [`增長所需的資金較少`, `It needs less money to grow`], [`可以不做資本開支`, `It can skip capital spending`]], 1,
      `客戶的付款比供應商的付款早，增長反而帶來現金。`, `Customers pay before suppliers, so growth brings in cash.`]
  ],
  terms: [
    [`成本領先`, `Cost leadership`, `以行業最低成本經營的策略。`, `A strategy of operating at the industry's lowest cost.`],
    [`差異化`, `Differentiation`, `提供客戶願意付出溢價的獨特產品或服務。`, `Offering something unique customers will pay more for.`],
    [`集中策略`, `Focus strategy`, `專注一個細分市場的策略。`, `A strategy concentrating on a niche.`],
    [`夾在中間`, `Stuck in the middle`, `既沒有成本優勢也沒有差異化的處境。`, `Having neither a cost advantage nor differentiation.`],
    [`護城河`, `Economic moat`, `可以長期維持的競爭優勢。`, `A competitive advantage that can last.`],
    [`有效規模`, `Efficient scale`, `市場只容得下少數公司的情況。`, `A market with room for only a few firms.`],
    [`內部增長`, `Organic growth`, `剔除匯率和收購影響的收入增長。`, `Revenue growth excluding currency and acquisitions.`],
    [`定價能力`, `Pricing power`, `加價而不會失去大量銷量的能力。`, `The ability to raise prices without losing much volume.`],
    [`資本密集度`, `Capital intensity`, `資本開支相對收入的比例。`, `Capital spending relative to revenue.`],
    [`增量 ROIC`, `Incremental ROIC`, `新增經營利潤 ÷ 新增投入資本。`, `Added operating profit ÷ added invested capital.`],
    [`資本配置紀錄`, `Capital allocation record`, `管理層過往運用資本的紀錄。`, `Management's history of deploying capital.`],
    [`分部分析`, `Segment analysis`, `按業務或地區分析收入和利潤。`, `Analysing revenue and profit by business or region.`]
  ]
});
