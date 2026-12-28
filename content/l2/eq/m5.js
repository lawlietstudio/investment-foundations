/* CFA Level II · Equities · LM5 — Residual Income Valuation (original content) */
IF.addModule({
  id: 'l2eq5',
  intro: [
    `損益表扣除了債務成本，卻沒有扣除股本成本。剩餘收益把股本成本也扣掉，剩下的才是真正為股東創造的價值。本單元說明怎樣計算、怎樣估值，以及模型在甚麼情況下最有用。`,
    `The income statement charges for debt but not for equity. Residual income deducts the cost of equity too, and what is left is the value truly created for owners. This module covers how to calculate it, value with it, and when the model works best.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`剩餘收益、EVA 和 MVA`, `Residual income, EVA and MVA`],
      blocks: [
        ['f', [`剩餘收益 = 淨利潤 − 股本成本率 × 期初權益 =（ROE − r）× 期初權益`, `Residual income = net income − cost of equity × opening equity = (ROE − r) × opening equity`], `正數代表賺到高於股東要求的回報`, `Positive means earning more than owners require`],
        ['ex', `例子：有利潤，沒有價值`, `Example: profit without value`, `公司權益 1,000，淨利潤 80，股本成本 10%。股本費用 = 100，剩餘收益 = −20。會計上有利潤，但股東把資金投向同等風險的地方，本應賺到 100。`, `A company has equity of 1,000, net income of 80 and a 10% cost of equity. The equity charge is 100 and residual income −20. It is profitable on paper, but owners could have earned 100 elsewhere at the same risk.`],
        ['ul', [`<b>經濟增加值（EVA）</b> = NOPAT −（WACC × 投入資本總額），以公司整體計算，並會作會計調整，例如把研發資本化。`, `<b>市場增加值（MVA）</b> = 公司市值 − 投入資本的帳面值，反映市場對將來 EVA 的看法。`], [`<b>Economic value added (EVA)</b> = NOPAT − (WACC × total capital), measured for the whole firm with accounting adjustments such as capitalising R&amp;D.`, `<b>Market value added (MVA)</b> = market value of the firm − book value of capital, reflecting what the market expects of future EVA.`]],
        ['ex', `例子：EVA 和 MVA`, `Example: EVA and MVA`, `EBIT 200，稅率 25%，投入資本 1,500，WACC 8%。EVA = 150 − 120 = 30。如果公司總市值是 2,100，MVA = 600。`, `EBIT is 200, tax 25%, capital 1,500 and WACC 8%. EVA = 150 − 120 = 30. If the firm's market value is 2,100, MVA is 600.`],
        ['p', `用途：量度管理層表現、設計薪酬、商譽減值測試，以及股票估值。`, `Uses include judging management, setting pay, goodwill impairment tests and equity valuation.`],
        ['key', `剩餘收益 =（ROE − r）× 期初權益。有會計利潤，不代表創造了價值。EVA 以 NOPAT 和 WACC 計算。`, `Residual income = (ROE − r) × opening equity. Accounting profit isn't value creation. EVA uses NOPAT and WACC.`]
      ]
    },
    {
      id: 'l2',
      title: [`以剩餘收益估值`, `Valuing with residual income`],
      blocks: [
        ['f', [`V<sub>0</sub> = B<sub>0</sub> + 將來剩餘收益的現值`, `V<sub>0</sub> = B<sub>0</sub> + present value of future residual income`], `單階段：V<sub>0</sub> = B<sub>0</sub> + B<sub>0</sub> ×（ROE − r）÷（r − g）`, `Single stage: V<sub>0</sub> = B<sub>0</sub> + B<sub>0</sub> × (ROE − r) ÷ (r − g)`],
        ['ex', `例子：單階段`, `Example: single stage`, `每股帳面值 20，ROE 14%，r = 10%，g = 5%。V = 20 + 20 × 4% ÷ 5% = 36，合理市帳率 1.8 倍，與（14 − 5）÷（10 − 5）= 1.8 一致。`, `Book value per share is 20, ROE 14%, r = 10% and g = 5%. V = 20 + 20 × 4% ÷ 5% = 36, a justified P/B of 1.8, matching (14 − 5) ÷ (10 − 5) = 1.8.`],
        ['p', `由市價可以倒推市場預期的剩餘收益增長率：g = r − B<sub>0</sub>（ROE − r）÷（P − B<sub>0</sub>）。股價 30 時，g = 10% − 0.80 ÷ 10 = 2%。`, `The price implies a growth rate for residual income: g = r − B<sub>0</sub>(ROE − r) ÷ (P − B<sub>0</sub>). At a price of 30, g = 10% − 0.80 ÷ 10 = 2%.`],
        ['w', 'resinc', {}],
        ['p', `<b>何時確認價值</b>是剩餘收益模型的特點。股息和自由現金流模型的價值大多在遙遠的終值；剩餘收益模型由今日的帳面值開始，大部分價值很早已經確認，所以對終值假設較不敏感。`, `<b>Early recognition of value</b> is its special feature. Dividend and free cash flow models put most value in a distant terminal value; residual income starts from today's book value, so most of the value is recognised early and depends less on the terminal assumption.`],
        ['p', `理論上，只要假設一致，三種模型的答案相同。它們只是把同一價值在不同時間確認。`, `In theory, with consistent assumptions all three models give the same answer; they only recognise the same value at different times.`],
        ['key', `價值 = 帳面值 + 剩餘收益現值。ROE 等於 r 時，價值等於帳面值。這個模型較不依賴終值。`, `Value = book value + present value of residual income. When ROE equals r, value equals book. The model relies less on terminal value.`]
      ]
    },
    {
      id: 'l3',
      title: [`持續剩餘收益和會計問題`, `Continuing residual income and accounting issues`],
      blocks: [
        ['p', `預測期之後的剩餘收益會怎樣？競爭令 ROE 向 r 回歸，所以通常不會永久維持。用<b>持續因子 ω</b>（0 至 1）描述：`, `What happens to residual income after the forecast period? Competition pulls ROE back to r, so it rarely lasts forever. A <b>persistence factor ω</b> (0 to 1) describes this:`],
        ['tbl', { head: [[`假設`, `Assumption`], [`第 T − 1 期末的現值`, `Value at T − 1`], [`ω`, `ω`]], rows: [
          [[`永遠維持不變`, `Continues unchanged forever`], 'RI<sub>T</sub> ÷ r', '1'],
          [[`立即跌至零`, `Drops to zero at once`], 'RI<sub>T</sub> ÷ (1 + r)', '0'],
          [[`逐步遞減`, `Fades gradually`], 'RI<sub>T</sub> ÷ (1 + r − ω)', [`0 至 1`, `0 to 1`]]] }],
        ['p', `<b>較持久</b>：派息比率低、行業一向較持久、有強大品牌或專利。<b>較快消失</b>：ROE 異常高、一次性項目多、應計項目大、競爭激烈。`, `<b>More persistent</b>: low payout, an industry with lasting returns, strong brands or patents. <b>Fades faster</b>: extreme ROE, many one-off items, large accruals, fierce competition.`],
        ['ex', `例子：多階段`, `Example: multistage`, `B<sub>0</sub> = 20，r = 10%，三年 EPS 為 2.80、3.00、3.20，每年派息 1.00。期初帳面值：20.00、21.80、23.80。RI：0.80、0.82、0.82。ω = 0.6，第二年末的持續價值 = 0.82 ÷ (1.10 − 0.60) = 1.64。V = 20 + 0.80 ÷ 1.10 + (0.82 + 1.64) ÷ 1.21 = 22.76。`, `B<sub>0</sub> = 20, r = 10%, EPS for three years is 2.80, 3.00 and 3.20, and dividends are 1.00 a year. Opening book values are 20.00, 21.80 and 23.80 and RI 0.80, 0.82 and 0.82. With ω = 0.6 the continuing value at the end of year 2 is 0.82 ÷ (1.10 − 0.60) = 1.64. V = 20 + 0.80 ÷ 1.10 + (0.82 + 1.64) ÷ 1.21 = 22.76.`],
        ['h3', `優點、缺點和會計問題`, `Strengths, weaknesses and accounting issues`],
        ['ul', [`<b>適合</b>：不派息；自由現金流預計長期為負；終值難以估計。`, `<b>不適合</b>：帳面值或 ROE 難以預測；明顯違反乾淨盈餘關係。`, `<b>乾淨盈餘</b>：期末帳面值 = 期初 + 淨利潤 − 股息。直接計入其他全面收益的項目（匯兌折算、某些證券損益）會破壞它，令 ROE 失真。`, `帳面值可能要調整：表外負債、存貨計價、無形資產和商譽。`, `一次性項目應從預測的剩餘收益剔除。`],
               [`<b>Suits</b> companies that pay no dividend, have negative free cash flow for years, or have a hard-to-estimate terminal value.`, `<b>Doesn't suit</b> companies whose book value or ROE is hard to forecast, or with big departures from clean surplus.`, `<b>Clean surplus</b>: closing book value = opening + net income − dividends. Items taken straight to OCI, such as currency translation and some securities gains, break it and distort ROE.`, `Book value may need adjusting for off-balance-sheet liabilities, inventory methods, intangibles and goodwill.`, `Remove one-off items from forecast residual income.`]],
        ['key', `ω 愈高，剩餘收益愈持久，價值愈高。使用前檢查乾淨盈餘關係，留意繞過損益表的項目。`, `The higher ω, the longer residual income lasts and the higher the value. Check the clean surplus relation and items that bypass the income statement first.`]
      ]
    }
  ],
  quiz: [
    [`期初權益 500，淨利潤 65，股本成本 11%。剩餘收益是多少？`, `Opening equity is 500, net income 65 and the cost of equity 11%. Residual income is:`, [[`10`, `10`], [`55`, `55`], [`65`, `65`]], 0, `65 − 55 = 10。`, `65 − 55 = 10.`],
    [`NOPAT 90，投入資本 1,000，WACC 9.5%。EVA 是多少？`, `NOPAT is 90, capital 1,000 and WACC 9.5%. EVA is:`, [[`5`, `5`], [`−5`, `−5`], [`95`, `95`]], 1, `90 − 95 = −5。`, `90 − 95 = −5.`],
    [`B<sub>0</sub> = 30，ROE 13%，r = 10%，g = 4%。股份價值是多少？`, `B<sub>0</sub> = 30, ROE 13%, r = 10% and g = 4%. The share is worth:`, [[`39`, `39`], [`52`, `52`], [`45`, `45`]], 2, `30 + 30 × 3% ÷ 6% = 45。`, `30 + 30 × 3% ÷ 6% = 45.`],
    [`股價 25，每股帳面值 20，ROE 12%，r = 9%。市場隱含的剩餘收益增長率是？`, `The price is 25, book value 20, ROE 12% and r = 9%. The implied growth in residual income is:`, [[`−3%`, `−3%`], [`3%`, `3%`], [`0%`, `0%`]], 0, `9% − 0.60 ÷ 5 = −3%：市場預期超額回報會遞減。`, `9% − 0.60 ÷ 5 = −3%: the market expects excess returns to fade.`],
    [`哪項因素令剩餘收益較持久？`, `Which factor makes residual income more persistent?`, [[`異常高的 ROE`, `An extremely high ROE`], [`低派息比率`, `A low dividend payout`], [`大量一次性收益`, `Many one-off gains`]], 1, `低派息代表有較多有利的再投資機會。`, `Low payout suggests more profitable reinvestment opportunities.`],
    [`RI<sub>T</sub> = 1.20，r = 10%，ω = 0.5。第 T − 1 期末的持續價值是多少？`, `RI<sub>T</sub> = 1.20, r = 10% and ω = 0.5. The continuing value at T − 1 is:`, [[`12.0`, `12.0`], [`2.0`, `2.0`], [`1.09`, `1.09`]], 1, `1.20 ÷ 0.60 = 2.0。`, `1.20 ÷ 0.60 = 2.0.`],
    [`剩餘收益模型最適合哪類公司？`, `Which company suits a residual income model best?`, [[`經常違反乾淨盈餘關係`, `One often breaking clean surplus`], [`帳面值難以預測`, `One with unpredictable book value`], [`不派息，自由現金流長期為負`, `One with no dividends and negative FCF`]], 2, `帳面值仍可作為估值的起點。`, `Book value still gives a starting point.`],
    [`ROE 等於股本成本。按剩餘收益模型，市帳率應是多少？`, `ROE equals the cost of equity. The residual income model implies a P/B of:`, [[`1`, `1`], [`0`, `0`], [`視乎增長率而定`, `It depends on growth`]], 0, `沒有剩餘收益，價值等於帳面值。`, `With no residual income, value equals book.`]
  ],
  terms: [
    [`剩餘收益`, `Residual income`, `淨利潤減股本費用。`, `Net income less a charge for equity capital.`],
    [`經濟增加值`, `Economic value added (EVA)`, `稅後營業利潤減資本總成本。`, `After-tax operating profit less the total cost of capital.`],
    [`市場增加值`, `Market value added (MVA)`, `公司市值減投入資本帳面值。`, `Market value of the firm less the book value of its capital.`],
    [`持續因子`, `Persistence factor (ω)`, `描述剩餘收益在預測期後遞減速度的係數。`, `A factor describing how slowly residual income fades after the forecast.`],
    [`乾淨盈餘關係`, `Clean surplus relation`, `帳面值變化只來自淨利潤和股息。`, `Book value changing only through net income and dividends.`],
    [`股本費用`, `Equity charge`, `股本成本率乘以期初權益。`, `The cost of equity times opening equity.`]
  ]
});
