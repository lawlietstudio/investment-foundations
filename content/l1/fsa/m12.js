/* CFA Level I · Financial Statement Analysis · LM12 — Introduction to Financial Statement Modeling (original content) */
IF.addModule({
  id: 'fsa12',
  intro: [
    `估值和信貸分析都需要預測公司將來的財務報表。本單元說明怎樣預測損益表的收入、成本和稅項，怎樣由營運資金和資本開支的假設建立資產負債表和現金流量表，最後討論預測時常見的行為偏差、競爭因素、通脹，以及預測期限的選擇。`,
    `Valuation and credit analysis both need forecasts of a company's future financial statements. This module explains how to forecast revenue, costs and taxes on the income statement, how to build the balance sheet and cash flow statement from working capital and capital spending assumptions, and closes with common behavioural biases, competitive factors, inflation and the choice of forecast horizon.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`預測損益表`, `Forecasting the income statement`],
      blocks: [
        ['h3', `收入`, `Revenue`],
        ['ul', [`<b>由上而下</b>（top-down）：由宏觀經濟或行業出發，例如預測整個市場的增長，再乘以公司的市場佔有率。`,
                `<b>由下而上</b>（bottom-up）：由公司層面出發，例如銷量 × 價格、各業務分部的收入、分店數目 × 每店銷售額。`,
                `<b>混合</b>（hybrid）：結合兩者，例如以行業增長預測市場規模，再以公司的產能和定價預測佔有率。`],
               [`<b>Top-down</b>: start from the economy or industry, such as forecasting total market growth and multiplying by the company's market share.`,
                `<b>Bottom-up</b>: start from the company, such as volume × price, revenue by segment, or store count × sales per store.`,
                `<b>Hybrid</b>: combine the two, such as sizing the market from industry growth and estimating share from the company's capacity and pricing.`]],
        ['h3', `成本`, `Costs`],
        ['p', `銷貨成本通常以毛利率預測，並考慮原材料價格、對沖安排和產品組合的變化。銷售及行政開支要分為固定和變動部分：固定部分（例如總部租金）不隨收入改變，變動部分（例如銷售佣金）隨收入改變。固定成本比例越高，經營槓桿越大：收入增長時利潤增長更快，收入下跌時利潤也跌得更多。`,
              `Cost of goods sold is usually forecast through the gross margin, adjusted for input prices, hedges and changes in product mix. Selling, general and administrative costs should be split into fixed parts, such as head office rent, which do not move with revenue, and variable parts, such as sales commissions, which do. The higher the fixed share, the greater the operating leverage: profit rises faster than revenue in good times and falls further in bad ones.`],
        ['w', 'fmodel', { rev0: 1000, g: 6, sp: 6, gm: 40, sf: 150, sv: 12, int: 20, t: 25 }],
        ['h3', `非經營項目和稅項`, `Non-operating items and taxes`],
        ['p', `利息開支可以按平均債務 × 利率預測，利息收入按平均現金 × 利率預測。稅項要區分實際稅率（用來預測損益表的所得稅開支）和現金稅率（用來預測現金流），並剔除一次性的稅務項目。如果公司在多個國家經營，業務地區組合的改變亦會影響稅率。每股盈利的預測還要考慮回購和股份薪酬對股數的影響。`,
              `Interest expense can be forecast as average debt × rate, and interest income as average cash × rate. For taxes, separate the effective rate (for tax expense on the income statement) from the cash tax rate (for cash flow), and strip out one-off tax items. For companies operating in many countries, a shift in the geographic mix also moves the rate. An EPS forecast must also allow for buybacks and share-based pay changing the share count.`],
        ['key', `收入可以由上而下、由下而上或混合預測。成本要分固定和變動，固定成本越多，經營槓桿越大。利息按平均債務或現金預測；稅項要分實際稅率和現金稅率，並剔除一次性項目。`,
                `Revenue can be forecast top-down, bottom-up or hybrid. Split costs into fixed and variable; more fixed cost means more operating leverage. Forecast interest from average debt or cash, separate effective and cash tax rates, and strip out one-offs.`]
      ]
    },
    {
      id: 'l2',
      title: [`預測資產負債表和現金流量表`, `Forecasting the balance sheet and cash flows`],
      blocks: [
        ['p', `營運資金項目通常以周轉日數或周轉率預測，因為它們與營運規模相關：`, `Working capital items are usually forecast with days or turnover ratios, since they scale with operations:`],
        ['ul', [`預測應收帳款 = 預測收入 × 應收帳款日數 ÷ 365`,
                `預測存貨 = 預測銷貨成本 × 存貨周轉日數 ÷ 365`,
                `預測應付帳款 = 預測銷貨成本 × 應付帳款日數 ÷ 365`],
               [`Forecast receivables = forecast revenue × DSO ÷ 365`,
                `Forecast inventory = forecast cost of goods sold × days of inventory ÷ 365`,
                `Forecast payables = forecast cost of goods sold × days of payables ÷ 365`]],
        ['ex', `例子：預測營運資金`, `Example: forecasting working capital`,
              `明年預測收入 7,300，銷貨成本 4,380。假設應收帳款日數 45 日、存貨周轉日數 60 日、應付帳款日數 40 日。應收帳款 = 7,300 × 45 ÷ 365 = 900；存貨 = 4,380 × 60 ÷ 365 = 720；應付帳款 = 4,380 × 40 ÷ 365 = 480。營運資金 = 900 + 720 − 480 = 1,140。如果今年的營運資金是 1,000，明年的營運資金投資就是 140，會減少經營現金流。`,
              `Next year's forecast revenue is 7,300 and cost of goods sold 4,380. Assume DSO of 45 days, 60 days of inventory and 40 days of payables. Receivables = 7,300 × 45 ÷ 365 = 900; inventory = 4,380 × 60 ÷ 365 = 720; payables = 4,380 × 40 ÷ 365 = 480. Working capital = 900 + 720 − 480 = 1,140. If this year's is 1,000, next year's working capital investment is 140, which reduces operating cash flow.`],
        ['p', `資本開支分為兩部分：維持現有產能的維持性資本開支（通常接近折舊，並按通脹調整），以及擴充產能的增長性資本開支（與預測的收入增長相關）。物業、廠房及設備 = 期初淨值 + 資本開支 − 折舊。債務按公司的資本結構政策預測；股東權益 = 期初權益 + 淨利潤 − 股息 − 回購 + 發行新股。`,
              `Capital spending has two parts: maintenance capex to keep current capacity, usually close to depreciation adjusted for inflation, and growth capex to add capacity, tied to forecast revenue growth. PP&amp;E = opening net amount + capex − depreciation. Debt follows the company's capital structure policy; equity = opening equity + net income − dividends − buybacks + new shares.`],
        ['p', `資產負債表和損益表預測好之後，現金流量表就可以由兩者推算出來：經營現金流 = 淨利潤 + 折舊 − 營運資金投資；投資現金流 = −資本開支；融資現金流 = 借貸淨額 − 股息 − 回購。現金餘額通常作為「平衡項」，令資產負債表平衡。`,
              `Once the balance sheet and income statement are forecast, the cash flow statement follows from them: operating cash flow = net income + depreciation − working capital investment; investing = −capex; financing = net borrowing − dividends − buybacks. Cash is usually the balancing item that makes the balance sheet balance.`],
        ['dev', `建立模型時，把假設（增長率、利潤率、周轉日數）集中在一個輸入區，其餘全部用公式連結，而且只讓現金作平衡項。最後檢查資產是否等於負債加權益、現金流量表的現金變動是否等於資產負債表的現金變動；兩者不符就代表某處連結錯了。`,
                `When building a model, keep the assumptions (growth, margins, days) in one input area, link everything else by formula, and let only cash balance the sheet. Finally check that assets equal liabilities plus equity and that the change in cash on the cash flow statement matches the balance sheet; any mismatch means a broken link somewhere.`],
        ['key', `營運資金項目以周轉日數預測；資本開支分為維持性和增長性兩部分。現金流量表由損益表和資產負債表推算，現金通常是平衡項。`,
                `Working capital items are forecast with days; capex splits into maintenance and growth. The cash flow statement follows from the income statement and balance sheet, with cash usually the balancing item.`]
      ]
    },
    {
      id: 'l3',
      title: [`偏差、競爭和預測期限`, `Biases, competition and the forecast horizon`],
      blocks: [
        ['tbl', {
          head: [[`行為偏差`, `Behavioural bias`], [`表現`, `How it shows`], [`對策`, `Remedy`]],
          rows: [
            [[`過度自信`, `Overconfidence`], [`預測範圍太窄，低估不確定性`, `Forecast ranges too narrow, underrating uncertainty`], [`記錄過往預測的準確度，並加入情境分析`, `Track past forecast accuracy and add scenario analysis`]],
            [[`控制錯覺`, `Illusion of control`], [`以為收集更多資料或建立更複雜的模型就會更準確`, `Believing more data or a more complex model means more accuracy`], [`只保留重要的變數，模型保持簡單`, `Keep only the key drivers and keep the model simple`]],
            [[`保守主義`, `Conservatism`], [`有新資料時調整得太少、太慢`, `Updating too little and too slowly on new information`], [`定期以新資料重新檢視假設`, `Revisit assumptions regularly as new data arrive`]],
            [[`代表性偏差`, `Representativeness`], [`以表面相似的類別判斷，忽略基本比率`, `Judging by surface similarity and ignoring base rates`], [`參考同類公司的實際歷史分佈`, `Use the actual historical spread of comparable companies`]],
            [[`確認偏差`, `Confirmation bias`], [`只找支持自己觀點的資料`, `Seeking only information that supports one's view`], [`主動尋找相反的證據和意見`, `Actively look for contrary evidence and views`]]
          ]
        }],
        ['h3', `競爭因素`, `Competitive factors`],
        ['p', `Porter 的五力分析有助判斷公司能否維持利潤率：替代品的威脅、行業內的競爭、供應商的議價能力、買家的議價能力，以及新進入者的威脅。五力越強，利潤率越可能受壓，長期的預測應向行業平均回歸。`,
              `Porter's five forces help judge whether margins can last: the threat of substitutes, rivalry within the industry, suppliers' bargaining power, buyers' bargaining power and the threat of new entrants. The stronger the forces, the more pressure on margins, and long-run forecasts should revert towards the industry average.`],
        ['w', 'sort', {
          cats: [[`替代品的威脅`, `Threat of substitutes`], [`供應商的議價能力`, `Supplier power`], [`買家的議價能力`, `Buyer power`], [`新進入者的威脅`, `Threat of new entrants`]],
          items: [
            { t: [`串流服務令收費電視的訂戶流失`, `Streaming services drawing customers away from cable TV`], c: 0, x: [`不同產品滿足相同的需要。`, `A different product meets the same need.`] },
            { t: [`只有一間公司生產某種關鍵晶片`, `Only one company makes a key chip`], c: 1, x: [`供應集中，供應商可以加價。`, `Concentrated supply lets the supplier raise prices.`] },
            { t: [`三大超市佔一間食品廠大部分銷售`, `Three supermarket chains buy most of a food maker's output`], c: 2, x: [`買家集中，可以壓價。`, `Concentrated buyers can push prices down.`] },
            { t: [`雲端服務令網店的開業成本大減`, `Cloud services slashing the cost of opening an online store`], c: 3, x: [`進入門檻下降。`, `Barriers to entry are falling.`] }
          ]
        }],
        ['h3', `通脹、技術和預測期限`, `Inflation, technology and the horizon`],
        ['p', `通脹時，公司能否把成本升幅轉嫁給客戶，視乎它的定價能力；不能轉嫁的公司利潤率會收窄。技術變化可能帶來新產品，也可能蠶食現有產品的銷售。預測期限的長短取決於投資策略（例如長期持有的投資者需要較長的預測）、行業的周期（預測應涵蓋一個完整的經濟周期）和公司的特殊情況（例如收購或重組後要待業務穩定）。超出詳細預測期之後，通常假設公司以穩定的長期增長率增長，並計算終值；長期預測應以正常化的盈利為基礎，而不是周期的高峰或低谷。`,
              `With inflation, whether a company can pass rising costs to customers depends on its pricing power; those that cannot see margins squeezed. Technological change can bring new products or cannibalise existing ones. The forecast horizon depends on the investment strategy (long-term holders need longer forecasts), the industry cycle (a forecast should cover a full cycle) and company specifics (such as waiting for a business to settle after a merger or restructuring). Beyond the explicit forecast period, the company is usually assumed to grow at a steady long-run rate, giving a terminal value, and long-term forecasts should rest on normalised earnings rather than a cyclical peak or trough.`],
        ['key', `預測時常見的偏差包括過度自信、控制錯覺、保守主義、代表性偏差和確認偏差。五力分析幫助判斷利潤率能否持續。預測期限取決於投資策略、行業周期和公司情況；長期預測應以正常化盈利為基礎。`,
                `Common forecasting biases are overconfidence, the illusion of control, conservatism, representativeness and confirmation bias. Five forces analysis helps judge whether margins can last. The horizon depends on strategy, the industry cycle and company specifics, and long-run forecasts should use normalised earnings.`]
      ]
    }
  ],
  quiz: [
    [`以市場總規模乘以公司的市場佔有率預測收入，屬於哪一種方法？`, `Forecasting revenue as total market size times the company's share is…`,
      [[`由上而下`, `top-down`], [`由下而上`, `bottom-up`], [`隨機漫步`, `a random walk`]], 0,
      `由下而上則由銷量、價格或分店數目出發。`, `Bottom-up starts from volume, price or store counts.`],
    [`固定成本佔總成本的比例上升，對經營槓桿有甚麼影響？`, `If fixed costs become a larger share of total costs, what happens to operating leverage?`,
      [[`下降`, `It falls`], [`上升`, `It rises`], [`不變`, `It stays the same`]], 1,
      `收入的變動會令利潤變動得更多。`, `Changes in revenue cause bigger changes in profit.`],
    [`收入增長 8%，EBIT 增長 20%。經營槓桿程度是多少？`, `Revenue grows 8% and EBIT 20%. What is the degree of operating leverage?`,
      [[`0.4`, `0.4`], [`12`, `12`], [`2.5`, `2.5`]], 2,
      `20% ÷ 8% = 2.5。`, `20% ÷ 8% = 2.5.`],
    [`預測收入 3,650，應收帳款日數 30 日。預測應收帳款是多少？`, `Forecast revenue is 3,650 and DSO 30 days. What are forecast receivables?`,
      [[`300`, `300`], [`122`, `122`], [`1,095`, `1,095`]], 0,
      `3,650 × 30 ÷ 365 = 300。`, `3,650 × 30 ÷ 365 = 300.`],
    [`維持性資本開支通常接近甚麼？`, `Maintenance capital spending is usually close to…`,
      [[`當年的收入增長金額`, `this year's growth in revenue`], [`當年派發的股息總額`, `the total dividends paid this year`], [`折舊（按通脹調整）`, `depreciation, adjusted for inflation`]], 2,
      `增長性資本開支則與預測的收入增長相關。`, `Growth capex is tied to forecast revenue growth.`],
    [`以為建立更複雜的模型就會令預測更準確，是哪一種偏差？`, `Believing a more complex model will make forecasts more accurate is which bias?`,
      [[`保守主義`, `Conservatism`], [`控制錯覺`, `Illusion of control`], [`代表性偏差`, `Representativeness`]], 1,
      `對策是只保留重要的變數。`, `The remedy is to keep only the key drivers.`],
    [`一間食品廠大部分產品都賣給三間大型超市，這屬於哪一種競爭力量？`, `A food maker selling most of its output to three big supermarket chains faces which force?`,
      [[`買家的議價能力`, `Buyer power`], [`替代品的威脅`, `The threat of substitutes`], [`新進入者的威脅`, `The threat of new entrants`]], 0,
      `買家集中，可以壓價。`, `Concentrated buyers can push prices down.`],
    [`為周期性行業的公司預測時，期限最好怎樣定？`, `How should the forecast horizon be set for a company in a cyclical industry?`,
      [[`只預測下一季`, `Forecast just the next quarter`], [`以周期高峰的盈利為長期基礎`, `Use peak-cycle earnings as the base`], [`涵蓋一個完整的經濟周期`, `Cover a full economic cycle`]], 2,
      `長期預測應以正常化的盈利為基礎。`, `Long-run forecasts should use normalised earnings.`]
  ],
  terms: [
    [`由上而下預測`, `Top-down forecasting`, `由宏觀經濟或行業出發的預測方法。`, `Forecasting from the economy or industry down.`],
    [`由下而上預測`, `Bottom-up forecasting`, `由公司的銷量、價格或分部出發的預測方法。`, `Forecasting from the company's volumes, prices or segments up.`],
    [`經營槓桿`, `Operating leverage`, `固定成本令利潤隨收入放大變動的程度。`, `How far fixed costs make profit swing more than revenue.`],
    [`經營槓桿程度`, `Degree of operating leverage`, `EBIT 的百分比變動 ÷ 收入的百分比變動。`, `% change in EBIT ÷ % change in revenue.`],
    [`維持性資本開支`, `Maintenance capital expenditure`, `維持現有產能所需的資本開支。`, `Capex needed to keep current capacity.`],
    [`增長性資本開支`, `Growth capital expenditure`, `擴充產能的資本開支。`, `Capex to add capacity.`],
    [`過度自信`, `Overconfidence bias`, `高估自己預測的準確度。`, `Overrating the accuracy of one's forecasts.`],
    [`控制錯覺`, `Illusion of control`, `以為更多資料或更複雜的模型能提高準確度。`, `Believing more data or complexity improves accuracy.`],
    [`確認偏差`, `Confirmation bias`, `只找支持自己觀點的資料。`, `Seeking only information that supports one's view.`],
    [`五力分析`, `Porter's five forces`, `分析行業競爭程度的框架。`, `A framework for analysing an industry's competitive pressure.`],
    [`正常化盈利`, `Normalised earnings`, `剔除周期和一次性因素後的盈利水平。`, `Earnings with cyclical and one-off effects removed.`],
    [`終值`, `Terminal value`, `詳細預測期之後所有現金流的價值。`, `The value of all cash flows beyond the explicit forecast period.`]
  ]
});
