/* CFA Level I · Equities · LM8 — Financial Statement Forecasting in Equity Valuation (original content) */
IF.addModule({
  id: 'eq8',
  intro: [
    `估值模型的質素取決於輸入的預測。本單元說明為何要以分拆的驅動因素建立財務報表預測模型、怎樣按公司的特點選擇和建構估值模型，最後由預測得出的自由現金流估計企業價值、股權價值和每股價值，並解讀結果。`,
    `A valuation model is only as good as the forecasts that feed it. This module explains why financial statement forecasts should be built from disaggregated drivers, how to choose and build a valuation model to fit the company, and finally how to turn forecast free cash flows into enterprise value, equity value and value per share, and interpret the result.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`為何和怎樣建立預測模型`, `Why and how to build a forecast model`],
      blocks: [
        ['p', `直接假設「收入每年增長 8%」很簡單，但難以判斷是否合理。較好的做法是把收入分拆為可以觀察和檢驗的驅動因素（drivers），再由這些因素推算收入、成本、營運資金和資本開支，最後得出三張報表和自由現金流。這樣做可以看清價值主要取決於哪些假設，也方便日後以實際數字檢討。`,
              `Simply assuming "revenue grows 8% a year" is easy but hard to judge. A better way splits revenue into drivers that can be observed and tested, builds revenue, costs, working capital and capital spending from them, and arrives at the three statements and free cash flow. This shows which assumptions drive value and makes it easy to check later against actual results.`],
        ['tbl', {
          head: [[`行業`, `Industry`], [`收入的驅動因素`, `Revenue drivers`]],
          rows: [
            [[`零售`, `Retail`], [`分店數目 × 每店銷售額；同店銷售增長`, `Store count × sales per store; same-store sales growth`]],
            [[`消費品`, `Consumer goods`], [`銷量 × 平均售價，按產品類別和地區分拆；產品組合的變化`, `Volume × average price by category and region; changes in product mix`]],
            [[`公用事業`, `Utilities`], [`受監管的資產基礎（rate base）× 監管機構批准的回報率，加上用量的變化`, `Regulated asset base (rate base) × the allowed return, plus changes in usage`]],
            [[`訂閱業務`, `Subscription businesses`], [`用戶數目 × 每名用戶平均收入；新增用戶和流失率`, `Subscribers × average revenue per user; additions and churn`]]
          ]
        }],
        ['p', `成本同樣要分拆：銷貨成本跟隨銷量和投入價格，銷售及行政開支分為固定和變動部分。營運資金以周轉日數預測，資本開支分為維持性和增長性，折舊則跟隨資產基礎。預測模型的用途包括估值、情境和敏感度分析、找出主要的價值驅動因素，以及監察公司的實際表現是否偏離預測。`,
              `Costs are split too: cost of goods sold follows volume and input prices, and SG&amp;A splits into fixed and variable parts. Working capital comes from days, capex splits into maintenance and growth, and depreciation follows the asset base. Forecast models are used for valuation, scenario and sensitivity analysis, finding the key value drivers, and monitoring whether actual results stray from the forecast.`],
        ['key', `以可以觀察的驅動因素分拆收入和成本，例如分店數目 × 每店銷售額、銷量 × 價格、受監管資產基礎 × 批准回報率。預測模型用於估值、情境分析、找出價值驅動因素和監察表現。`,
                `Split revenue and costs into observable drivers, such as stores × sales per store, volume × price, or rate base × allowed return. Forecast models serve valuation, scenarios, finding value drivers and monitoring performance.`]
      ]
    },
    {
      id: 'l2',
      title: [`按公司特點建構估值模型`, `Fitting the valuation model to the company`],
      blocks: [
        ['tbl', {
          head: [[`公司特點`, `Company`], [`常用的模型和做法`, `Common model and approach`]],
          rows: [
            [[`派息穩定的受監管公用事業`, `A regulated utility with steady dividends`], [`股息折現或 FCFE 模型；股息跟隨受監管資產的增長，預測期可以較短`, `DDM or FCFE; dividends follow rate base growth, and the forecast period can be short`]],
            [[`現金流穩定的成熟消費品公司`, `A mature consumer goods company with steady cash flow`], [`FCFF 模型，以 WACC 折現；預測至利潤率和增長穩定`, `FCFF at WACC, forecast until margins and growth settle`]],
            [[`高增長的科技公司`, `A fast-growing technology company`], [`多階段 FCFF 模型，詳細預測期較長，讓增長逐步放緩`, `Multistage FCFF with a longer explicit period so growth can fade gradually`]],
            [[`銀行和保險公司`, `Banks and insurers`], [`剩餘收益模型或市帳率；債務是業務的一部分，FCFF 難以界定`, `Residual income or P/B; debt is part of the business, so FCFF is hard to define`]],
            [[`周期性公司`, `Cyclical companies`], [`以整個周期的正常化盈利和現金流估值`, `Value on normalised earnings and cash flows across the cycle`]],
            [[`多元化的控股公司`, `Diversified holding companies`], [`分部加總（sum-of-the-parts）：分別為每個業務估值再相加`, `Sum-of-the-parts: value each business separately and add them up`]]
          ]
        }],
        ['p', `建構模型時要令假設互相一致。增長要靠再投資：新投資的回報率大約等於增長率除以再投資比率（g ≈ 再投資比率 × 新投資回報率）。假設高增長卻只有很少再投資，代表隱含很高的回報率，要問是否合理；如果隱含的回報率低於資本成本，增長反而會降低價值。終值可以用永續增長模型，也可以用退出倍數（例如假設第 5 年以 8 倍 EV/EBITDA 出售），兩者應互相核對。`,
              `Assumptions must be consistent. Growth needs reinvestment: the return on new investment is roughly growth ÷ reinvestment rate (g ≈ reinvestment rate × return on new investment). High growth with little reinvestment implies a very high return, which needs justifying; if the implied return is below the cost of capital, growth destroys value. The terminal value can come from a perpetual growth model or an exit multiple (such as a sale at 8 times EV/EBITDA in year 5), and the two should be cross-checked.`],
        ['key', `模型要配合公司特點：公用事業用 DDM 或 FCFE，成熟公司用 FCFF，高增長公司用多階段模型，金融公司用剩餘收益或市帳率，周期性公司用正常化數字，控股公司用分部加總。增長要有足夠的再投資支持。`,
                `Fit the model to the company: DDM or FCFE for utilities, FCFF for mature firms, multistage models for fast growers, residual income or P/B for financials, normalised figures for cyclicals and sum-of-the-parts for holding companies. Growth must be backed by enough reinvestment.`]
      ]
    },
    {
      id: 'l3',
      title: [`由預測得出股權價值`, `From forecasts to equity value`],
      blocks: [
        ['ol', [`由預測的三張報表得出每年的 FCFF。`,
                `以 WACC 把詳細預測期的 FCFF 和終值折現，相加得出企業價值。`,
                `企業價值減去債務（和優先股、非控股權益），加回現金和非經營資產，得出股權價值。`,
                `股權價值除以已發行股數（考慮攤薄），得出每股價值，再與市價比較。`],
               [`Derive each year's FCFF from the forecast statements.`,
                `Discount the explicit-period FCFF and the terminal value at WACC and add them to get enterprise value.`,
                `Subtract debt (and preferred and non-controlling interest) and add back cash and non-operating assets to get equity value.`,
                `Divide equity value by shares outstanding, allowing for dilution, to get value per share, and compare with the price.`]],
        ['ex', `例子：五年預測的估值`, `Example: valuing from a five-year forecast`,
              `上一年收入 2,000（百萬），預期首五年每年增長 8%，EBIT 利潤率 15%，稅率 25%，每年把 40% 的稅後經營利潤再投資。第 1 至 5 年的 FCFF 是 145.8、157.5、170.1、183.7 和 198.4，以 9% 的 WACC 折現後合計 656.6。第 5 年後增長 2.5%，再投資比率降至 20%：第 6 年 FCFF = 330.6 × 1.025 × 0.8 = 271.1，終值 = 271.1 ÷ (9% − 2.5%) = 4,171，現值 2,711。企業價值 = 3,367；減債務 600、加現金 150，股權價值 = 2,917，以 1 億股計，每股 29.17 元。`,
              `Last year's revenue was 2,000 (millions), growing 8% a year for five years, with a 15% EBIT margin, 25% tax and 40% of after-tax operating profit reinvested each year. FCFF for years 1 to 5 is 145.8, 157.5, 170.1, 183.7 and 198.4, worth 656.6 discounted at a 9% WACC. After year 5 growth is 2.5% with reinvestment falling to 20%: year-6 FCFF = 330.6 × 1.025 × 0.8 = 271.1, terminal value = 271.1 ÷ (9% − 2.5%) = 4,171, worth 2,711 today. Enterprise value = 3,367; less debt of 600 plus cash of 150 gives equity of 2,917, or $29.17 a share on 100 million shares.`],
        ['w', 'dcfval', { rev0: 2000, g: 8, m: 15, t: 25, ri: 40, wacc: 9, gt: 2.5, rt: 20, debt: 600, cash: 150, sh: 100 }],
        ['p', `解讀結果時要問：價值有多少來自終值？在例子中約 80%，所以結果主要取決於長期假設。終值隱含的新投資回報率（2.5% ÷ 20% = 12.5%）是否合理？改變 WACC 或永續增長率各 1 個百分點，價值變化多少？結果亦應與同業倍數核對，例如計算估值隱含的 EV/EBITDA 是否與同業相若。`,
              `Interpreting the result means asking: how much comes from the terminal value? About 80% here, so the answer rests on long-run assumptions. Is the return on new investment implied in the terminal value (2.5% ÷ 20% = 12.5%) reasonable? How much does value move if WACC or perpetual growth shifts by a percentage point? Also cross-check with peer multiples, such as whether the implied EV/EBITDA is in line with peers'.`],
        ['key', `由 FCFF 預測得出企業價值，減債務等、加現金得股權價值，再除以股數。要檢查終值佔價值的比例、終值隱含的新投資回報率、對 WACC 和增長率的敏感度，並以同業倍數核對。`,
                `FCFF forecasts give enterprise value; subtract debt and similar claims, add cash for equity, then divide by shares. Check the terminal value's share of value, the return on new investment it implies, sensitivity to WACC and growth, and cross-check with peer multiples.`]
      ]
    }
  ],
  quiz: [
    [`為一間零售商預測收入，以下哪一種分拆最合適？`, `Which split best suits a retailer's revenue forecast?`,
      [[`分店數目 × 每店銷售額`, `Store count × sales per store`], [`受監管資產基礎 × 批准回報率`, `Rate base × allowed return`], [`債務 × 利率`, `Debt × interest rate`]], 0,
      `受監管資產基礎適用於公用事業。`, `The rate base applies to utilities.`],
    [`為何要以分拆的驅動因素建立預測？`, `Why build forecasts from disaggregated drivers?`,
      [[`令模型看來更複雜、更專業`, `To make the model look more complex`], [`假設可以檢驗，價值來源清楚`, `Assumptions can be checked; drivers are clear`], [`令估值不再需要任何折現率`, `To avoid needing any discount rate`]], 1,
      `日後亦方便以實際數字檢討預測。`, `It also eases checking forecasts against actual results.`],
    [`為一間大型銀行估值，哪一種方法最常用？`, `Which approach is most common for valuing a large bank?`,
      [[`FCFF 模型`, `An FCFF model`], [`EV/EBITDA`, `EV/EBITDA`], [`剩餘收益模型或市帳率`, `Residual income or P/B`]], 2,
      `債務是銀行業務的一部分，FCFF 難以界定。`, `Debt is part of a bank's business, so FCFF is hard to define.`],
    [`為一間擁有多個不同業務的控股公司估值，可以用甚麼方法？`, `How can a holding company with several unrelated businesses be valued?`,
      [[`分部加總`, `Sum-of-the-parts`], [`只用市銷率`, `Price-to-sales alone`], [`Gordon 增長模型`, `The Gordon growth model`]], 0,
      `分別為每個業務估值再相加。`, `Value each business and add them up.`],
    [`終值假設永續增長 3%、再投資比率 30%。隱含的新投資回報率是多少？`, `A terminal value assumes 3% growth with 30% reinvestment. What return on new investment does that imply?`,
      [[`3%`, `3%`], [`10%`, `10%`], [`0.9%`, `0.9%`]], 1,
      `3% ÷ 30% = 10%。`, `3% ÷ 30% = 10%.`],
    [`如果隱含的新投資回報率低於資本成本，增長會怎樣影響價值？`, `If the implied return on new investment is below the cost of capital, how does growth affect value?`,
      [[`提高價值`, `It adds value`], [`沒有影響`, `It has no effect`], [`降低價值`, `It destroys value`]], 2,
      `再投資賺不到資本成本，就會毀滅價值。`, `Reinvestment that fails to earn its cost destroys value.`],
    [`企業價值 5,000、債務 1,800、現金 300、股數 100。每股價值是多少？`, `Enterprise value is 5,000, debt 1,800, cash 300 and shares 100. What is value per share?`,
      [[`35 元`, `$35`], [`32 元`, `$32`], [`50 元`, `$50`]], 0,
      `(5,000 − 1,800 + 300) ÷ 100 = 35 元。`, `(5,000 − 1,800 + 300) ÷ 100 = $35.`],
    [`估值中 80% 的價值來自終值，最應該做甚麼？`, `If 80% of a valuation comes from the terminal value, what should the analyst do most?`,
      [[`忽略終值，只看詳細預測期`, `Ignore the terminal value entirely`], [`測試對折現率和增長率的敏感度`, `Test sensitivity to WACC and growth`], [`把詳細預測期縮短至只有一年`, `Cut the explicit forecast to one year`]], 1,
      `結果主要取決於長期假設。`, `The answer rests mostly on long-run assumptions.`]
  ],
  terms: [
    [`驅動因素`, `Value driver`, `決定收入、成本或價值的基本變數。`, `A basic variable that determines revenue, cost or value.`],
    [`同店銷售增長`, `Same-store sales growth`, `已開業一段時間的分店的銷售增長。`, `Sales growth at stores open for a set time.`],
    [`受監管資產基礎`, `Rate base`, `監管機構容許公用事業賺取回報的資產基礎。`, `The asset base on which a regulated utility may earn a return.`],
    [`每名用戶平均收入`, `Average revenue per user (ARPU)`, `收入 ÷ 用戶數目。`, `Revenue ÷ number of users.`],
    [`詳細預測期`, `Explicit forecast period`, `逐年預測現金流的期間。`, `The period forecast year by year.`],
    [`退出倍數`, `Exit multiple`, `以假設的出售倍數計算終值的方法。`, `Computing terminal value from an assumed sale multiple.`],
    [`分部加總`, `Sum-of-the-parts`, `分別為每個業務估值再相加。`, `Valuing each business separately and adding them up.`],
    [`再投資比率`, `Reinvestment rate`, `稅後經營利潤中用於再投資的比例。`, `The share of after-tax operating profit reinvested.`],
    [`新投資回報率`, `Return on new invested capital`, `新投資帶來的回報率，約等於增長率 ÷ 再投資比率。`, `The return on new investment, roughly growth ÷ reinvestment rate.`],
    [`情境分析`, `Scenario analysis`, `以不同的整套假設計算結果。`, `Computing results under different sets of assumptions.`],
    [`股權價值`, `Equity value`, `企業價值減債務等索償權、加現金後的價值。`, `Enterprise value less debt and similar claims, plus cash.`],
    [`非經營資產`, `Non-operating assets`, `與核心業務無關的資產，例如多餘現金和投資。`, `Assets outside the core business, such as excess cash and investments.`]
  ]
});
