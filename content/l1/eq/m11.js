/* CFA Level I · Equities · LM11 — Equity Analyst Research Reports (original content) */
IF.addModule({
  id: 'eq11',
  intro: [
    `分析員的工作最後要寫成研究報告，讓投資者據此作決定。本單元介紹一份詳細公司研究報告的組成部分，比較賣方和買方分析員的報告，最後說明為何用同一個模型的分析員，可以得出很不同的估值。`,
    `An analyst's work ends up as a research report that investors act on. This module covers the parts of a detailed company research report, compares sell-side and buy-side reports, and explains why analysts using the same model can reach very different values.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`研究報告的組成和兩類分析員`, `What a report contains, and two kinds of analyst`],
      blocks: [
        ['ol', [`<b>首頁和重點數據</b>：公司名稱、股份代號、現價、目標價、評級、市值和主要財務數據。`,
                `<b>投資論點摘要</b>：用幾句話說明為何現價與價值有差距，以及差距為何會收窄。`,
                `<b>建議和目標價</b>：例如買入、持有或賣出，以及目標價的時間範圍。`,
                `<b>業務和行業概覽</b>：公司的業務模式、競爭地位和行業前景。`,
                `<b>近期業績和催化劑</b>：最近的業績，以及可能令股價重新定價的事件，例如新產品推出或監管決定。`,
                `<b>財務預測</b>：主要的預測和假設，通常以摘要表格列出。`,
                `<b>估值</b>：所用的方法、主要假設和敏感度分析。`,
                `<b>風險</b>：令投資論點失效的情況，以及下行情境的估值。`,
                `<b>ESG 考慮</b>：重大的環境、社會和管治因素。`,
                `<b>披露</b>：利益衝突、分析員的聲明和評級的定義。`],
               [`<b>Front page and key data</b>: company name, ticker, price, target price, rating, market cap and headline financials.`,
                `<b>Investment thesis summary</b>: a few sentences on why price and value differ and why the gap should close.`,
                `<b>Recommendation and target price</b>: such as buy, hold or sell, with the target's time horizon.`,
                `<b>Business and industry overview</b>: the business model, competitive position and industry outlook.`,
                `<b>Recent results and catalysts</b>: latest results and events that could re-rate the shares, such as a product launch or a regulatory decision.`,
                `<b>Financial forecasts</b>: key forecasts and assumptions, usually in summary tables.`,
                `<b>Valuation</b>: methods, key assumptions and sensitivity analysis.`,
                `<b>Risks</b>: what would break the thesis, with a downside-case value.`,
                `<b>ESG considerations</b>: material environmental, social and governance factors.`,
                `<b>Disclosures</b>: conflicts of interest, the analyst's certification and rating definitions.`]],
        ['tbl', {
          head: [[``, ``], [`賣方分析員`, `Sell-side analysts`], [`買方分析員`, `Buy-side analysts`]],
          rows: [
            [[`僱主`, `Employer`], [`券商和投資銀行`, `Brokers and investment banks`], [`基金公司、退休基金等資產管理人`, `Asset managers such as fund firms and pension funds`]],
            [[`讀者`, `Readers`], [`券商的客戶，報告廣泛分發`, `The broker's clients; widely distributed`], [`內部的基金經理，不對外公開`, `In-house portfolio managers; not published`]],
            [[`結論`, `Conclusions`], [`評級和目標價`, `A rating and a target price`], [`是否買入、持倉比重多大、怎樣配合組合`, `Whether to buy, how big a position, how it fits the portfolio`]],
            [[`重點`, `Emphasis`], [`易讀、催化劑、短期的業績預測`, `Readability, catalysts, near-term earnings forecasts`], [`價值與價格的差距、風險和組合的配合`, `Value versus price, risk and portfolio fit`]],
            [[`潛在衝突`, `Potential conflicts`], [`投資銀行業務、接觸管理層的需要，令評級可能偏向樂觀`, `Investment banking ties and the need for management access can bias ratings upward`], [`衝突較少，但可能受基金現有持倉影響`, `Fewer, though existing holdings may colour views`]]
          ]
        }],
        ['ca', `在加拿大，加拿大投資監管組織（CIRO）要求會員公司的研究報告披露利益衝突，例如公司是否曾為被研究的公司提供投資銀行服務，以及分析員是否持有該公司的股份。`,
               `In Canada, the Canadian Investment Regulatory Organization (CIRO) requires member firms' research reports to disclose conflicts of interest, such as whether the firm has done investment banking work for the company covered and whether the analyst holds its shares.`],
        ['key', `研究報告包括重點數據、投資論點、建議和目標價、業務和行業、催化劑、預測、估值、風險、ESG 和披露。賣方報告廣泛分發，給出評級和目標價，可能有利益衝突；買方報告內部使用，重點在組合決定。`,
                `A report covers key data, the thesis, recommendation and target, business and industry, catalysts, forecasts, valuation, risks, ESG and disclosures. Sell-side reports are widely distributed with ratings and targets and may carry conflicts; buy-side reports are internal and focus on portfolio decisions.`]
      ]
    },
    {
      id: 'l2',
      title: [`為何估值會不同`, `Why value estimates differ`],
      blocks: [
        ['p', `即使用同一個模型，不同分析員對以下假設的判斷也會不同：收入增長、利潤率、再投資的需要、折現率（例如 beta 和股權風險溢價的估計），以及永續增長率和詳細預測期的長短。由於終值往往佔價值的大部分，這些長期假設的細微差別，會令估值相差很遠。`,
              `Even with the same model, analysts judge these assumptions differently: revenue growth, margins, reinvestment needs, the discount rate (for example estimates of beta and the equity risk premium), the perpetual growth rate and the length of the explicit forecast. Because the terminal value usually dominates, small differences in these long-run assumptions produce very different values.`],
        ['ex', `例子：兩位分析員`, `Example: two analysts`,
              `兩位分析員都預期公司下一年的自由現金流是 100，並用固定增長模型。分析員甲用 8% 的折現率和 3% 的永續增長率，價值 = 100 ÷ (8% − 3%) = 2,000；分析員乙用 10% 和 2%，價值 = 100 ÷ (10% − 2%) = 1,250。兩者相差 60%，而現金流的預測完全相同。`,
              `Two analysts both expect next year's free cash flow of 100 and use the constant growth model. Analyst A uses an 8% discount rate and 3% perpetual growth: value = 100 ÷ (8% − 3%) = 2,000. Analyst B uses 10% and 2%: value = 100 ÷ (10% − 2%) = 1,250. The values differ by 60% with identical cash flow forecasts.`],
        ['p', `所以好的研究報告會清楚列出主要假設，並以敏感度表顯示價值怎樣隨折現率和增長率改變。投資者亦會比較分析員的預測與市場的一致預期（consensus）：與一致預期相同的觀點，通常已經反映在股價中；有說服力的研究，往往在於解釋為何自己的看法與市場不同（不同的見解，variant perception），以及市場何時會改變看法。下面的計算器顯示固定增長模型的價值怎樣隨要求回報率和增長率改變。`,
              `Good reports therefore set out the key assumptions and show, in a sensitivity table, how value moves with the discount rate and growth. Investors also compare an analyst's forecasts with the market consensus: views in line with consensus are usually already in the price, and persuasive research often explains why its view differs from the market's (a variant perception) and when the market will change its mind. The calculator below shows how a constant growth value moves with the required return and growth.`],
        ['w', 'ddm', { d1: 3, r: 9, g: 4 }],
        ['warn', `只看目標價而不看假設。兩份目標價相同的報告，背後可以是完全不同的假設和風險；目標價也不是預測股價一定會達到的水平。`,
                 `Reading the target price without the assumptions. Two reports with the same target can rest on completely different assumptions and risks, and a target is not a promise that the price will get there.`],
        ['key', `估值會因收入增長、利潤率、再投資、折現率和永續增長率等假設不同而相差很遠，終值令長期假設的影響特別大。好的報告會列出假設和敏感度分析，並解釋自己的看法為何與一致預期不同。`,
                `Values differ widely with assumptions on growth, margins, reinvestment, discount rates and perpetual growth, with the terminal value amplifying long-run assumptions. Good reports set out assumptions and sensitivities and explain why their view differs from consensus.`]
      ]
    }
  ],
  quiz: [
    [`研究報告中說明「為何現價與價值有差距、差距為何會收窄」的部分是甚麼？`, `Which part of a report explains why price and value differ and why the gap should close?`,
      [[`投資論點`, `The investment thesis`], [`披露`, `The disclosures`], [`業務概覽`, `The business overview`]], 0,
      `投資論點是報告的核心。`, `The thesis is the core of the report.`],
    [`可能令股價重新定價的事件，例如新產品推出，稱為甚麼？`, `An event that could re-rate the shares, such as a product launch, is called…`,
      [[`風險`, `a risk`], [`催化劑`, `a catalyst`], [`披露`, `a disclosure`]], 1,
      `催化劑令市場有理由改變看法。`, `Catalysts give the market a reason to change its view.`],
    [`以下哪一項是賣方研究報告的特點？`, `Which is typical of a sell-side research report?`,
      [[`只供內部基金經理使用`, `Only for in-house fund managers`], [`重點在持倉比重和組合配合`, `Focused on position size and portfolio fit`], [`廣泛分發，並給出評級和目標價`, `Widely distributed, with a rating and target`]], 2,
      `買方報告才是內部使用、重點在組合決定。`, `Buy-side reports are internal and portfolio-focused.`],
    [`賣方分析員的評級可能偏向樂觀，主要原因是甚麼？`, `Why might sell-side ratings lean optimistic?`,
      [[`投資銀行業務和接觸管理層的需要`, `Banking ties and wanting access to managers`], [`證券法例規定評級要樂觀`, `Securities law requires upbeat ratings`], [`買方客戶只想看到賣出評級`, `Clients only ever want to see sell ratings`]], 0,
      `因此監管機構要求披露利益衝突。`, `Hence regulators require conflict disclosures.`],
    [`下一年自由現金流 50，折現率 9%，永續增長率 4%。按固定增長模型，價值是多少？`, `Next year's free cash flow is 50, the discount rate 9% and perpetual growth 4%. What is the constant growth value?`,
      [[`555.6`, `555.6`], [`1,000`, `1,000`], [`1,250`, `1,250`]], 1,
      `50 ÷ (9% − 4%) = 1,000。`, `50 ÷ (9% − 4%) = 1,000.`],
    [`沿用上題，如果折現率改為 10%，價值會變成多少？`, `Continuing, if the discount rate becomes 10%, what is the value?`,
      [[`833.3`, `833.3`], [`909.1`, `909.1`], [`500.0`, `500.0`]], 0,
      `50 ÷ (10% − 4%) = 833.3，下跌約 17%。`, `50 ÷ (10% − 4%) = 833.3, about 17% lower.`],
    [`為何不同分析員用同一個模型，估值仍會相差很遠？`, `Why can analysts using the same model reach very different values?`,
      [[`模型本身的公式有錯誤`, `The model's formula itself is wrong`], [`股價每天都在變動`, `Share prices keep moving every day`], [`對增長率等假設的判斷不同`, `They judge inputs like growth differently`]], 2,
      `終值令長期假設的影響特別大。`, `The terminal value magnifies long-run assumptions.`],
    [`有說服力的研究往往在於甚麼？`, `What often makes research persuasive?`,
      [[`預測與一致預期完全相同`, `Matching the consensus exactly`], [`解釋看法為何與市場不同`, `Explaining why its view differs`], [`只列出目標價，不談假設`, `Listing only a target price`]], 1,
      `與一致預期相同的觀點通常已反映在股價中。`, `Consensus views are usually already in the price.`]
  ],
  terms: [
    [`投資論點`, `Investment thesis`, `說明價格與價值差距和其原因的核心論點。`, `The core case for why price and value differ.`],
    [`目標價`, `Target price`, `分析員預期股價在指定期間內達到的價格。`, `The price an analyst expects within a set horizon.`],
    [`催化劑`, `Catalyst`, `可能令股價重新定價的事件。`, `An event that could re-rate the shares.`],
    [`賣方分析員`, `Sell-side analyst`, `在券商或投資銀行工作、為客戶撰寫研究的分析員。`, `An analyst at a broker or bank writing research for clients.`],
    [`買方分析員`, `Buy-side analyst`, `在資產管理機構工作、為內部投資決定做研究的分析員。`, `An analyst at an asset manager researching for in-house decisions.`],
    [`一致預期`, `Consensus estimate`, `分析員預測的平均或中位數。`, `The average or median of analysts' forecasts.`],
    [`不同的見解`, `Variant perception`, `與市場一致預期不同、而有理據支持的看法。`, `A well-supported view that differs from consensus.`],
    [`敏感度表`, `Sensitivity table`, `顯示價值隨主要假設改變的表格。`, `A table showing value as key assumptions change.`],
    [`下行情境`, `Downside scenario`, `假設情況轉差時的估值。`, `The valuation if things go badly.`],
    [`利益衝突披露`, `Conflict of interest disclosure`, `報告中說明可能影響客觀性的關係。`, `A statement of ties that could affect objectivity.`]
  ]
});
