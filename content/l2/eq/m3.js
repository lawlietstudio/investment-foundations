/* CFA Level II · Equities · LM3 — Free Cash Flow Valuation (original content) */
IF.addModule({
  id: 'l2eq3',
  intro: [
    `股息由董事會決定，自由現金流則反映公司真正可以派發的能力。本單元說明 FCFF 和 FCFE 的分別、由不同起點計算的方法、怎樣預測，以及怎樣以單階段和多階段模型估值。`,
    `Dividends are what the board chooses to pay; free cash flow is what the company could pay. This module explains how FCFF and FCFE differ, how to calculate them from different starting points, how to forecast them, and how to value a company with single- and multi-stage models.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`FCFF 和 FCFE 的計算`, `Calculating FCFF and FCFE`],
      blocks: [
        ['ul', [`<b>公司自由現金流（FCFF）</b>：應付營運開支和必要投資後，可供<b>所有資金提供者</b>的現金。以 WACC 折現得出公司價值，減去債務得出股權價值。`, `<b>權益自由現金流（FCFE）</b>：再扣除對債權人的淨支付後，可供<b>普通股股東</b>的現金。以股本回報要求折現，直接得出股權價值。`],
               [`<b>Free cash flow to the firm (FCFF)</b>: cash available to <b>all capital providers</b> after operating costs and necessary investment. Discount at WACC for firm value, then subtract debt.`, `<b>Free cash flow to equity (FCFE)</b>: cash left for <b>common shareholders</b> after net payments to lenders. Discount at the required return on equity to get equity value directly.`]],
        ['p', `資本結構穩定時，兩者都可以用，FCFE 較直接。槓桿很高、正在改變，或 FCFE 是負數時，用 FCFF 較好，因為 WACC 受槓桿變化的影響，比股本成本小。`, `With a stable capital structure both work and FCFE is more direct. When leverage is high or changing, or FCFE is negative, use FCFF, because WACC is less sensitive to leverage than the cost of equity.`],
        ['tbl', { head: [[`起點`, `Start from`], 'FCFF'], rows: [
          [[`淨利潤`, `Net income`], [`淨利潤 + 非現金費用 + 利息 ×（1 − t）− 固定資本投資 − 營運資金投資`, `NI + non-cash charges + interest × (1 − t) − fixed capital − working capital`]],
          ['CFO', [`CFO + 利息 ×（1 − t）− 固定資本投資`, `CFO + interest × (1 − t) − fixed capital`]],
          ['EBIT', [`EBIT ×（1 − t）+ 折舊 − 固定資本投資 − 營運資金投資`, `EBIT × (1 − t) + depreciation − fixed capital − working capital`]],
          ['EBITDA', [`EBITDA ×（1 − t）+ 折舊 × t − 固定資本投資 − 營運資金投資`, `EBITDA × (1 − t) + depreciation × t − fixed capital − working capital`]]] }],
        ['f', [`FCFE = FCFF − 利息 ×（1 − t）+ 淨借貸 = CFO − 固定資本投資 + 淨借貸`, `FCFE = FCFF − interest × (1 − t) + net borrowing = CFO − fixed capital + net borrowing`], `有優先股時，FCFE 還要減優先股股息`, `With preferred shares, also subtract preferred dividends from FCFE`],
        ['ex', `例子：三條路，同一答案`, `Example: three routes, one answer`, `淨利潤 240，折舊 100，利息 60，稅率 25%，固定資本投資 150，營運資金投資 30，淨借貸 40。由淨利潤：FCFF = 240 + 100 + 45 − 150 − 30 = 205。EBIT = 240 ÷ 0.75 + 60 = 380，由 EBIT：285 + 100 − 150 − 30 = 205。由 EBITDA 480：360 + 25 − 180 = 205。FCFE = 205 − 45 + 40 = 200。`, `Net income is 240, depreciation 100, interest 60, tax 25%, fixed capital investment 150, working capital investment 30 and net borrowing 40. From net income, FCFF = 240 + 100 + 45 − 150 − 30 = 205. EBIT is 240 ÷ 0.75 + 60 = 380, giving 285 + 100 − 150 − 30 = 205. From EBITDA of 480: 360 + 25 − 180 = 205. FCFE = 205 − 45 + 40 = 200.`],
        ['w', 'fcfadj', {}],
        ['key', `FCFF 給所有資金提供者，配 WACC；FCFE 給股東，配股本回報要求。利息要加回稅後金額，淨借貸只影響 FCFE。`, `FCFF belongs to all providers and pairs with WACC; FCFE belongs to owners and pairs with the required return on equity. Add back after-tax interest; net borrowing affects only FCFE.`]
      ]
    },
    {
      id: 'l2',
      title: [`非現金項目、預測和槓桿`, `Non-cash items, forecasting and leverage`],
      blocks: [
        ['p', `調整淨利潤時，要逐項判斷：`, `When adjusting net income, judge each item:`],
        ['tbl', { head: [[`項目`, `Item`], [`調整`, `Adjustment`]], rows: [
          [[`折舊、攤銷、減值`, `Depreciation, amortisation, impairment`], [`加回`, `Add back`]],
          [[`重組費用（未付現金）`, `Restructuring charge not yet paid`], [`加回；支付時才扣除`, `Add back; subtract when paid`]],
          [[`出售資產收益`, `Gain on asset sales`], [`減去；所得款項計入投資`, `Subtract; proceeds go to investing`]],
          [[`遞延稅負債增加`, `Rise in deferred tax liability`], [`預期持續才加回`, `Add back only if expected to persist`]],
          [[`股份獎勵費用`, `Share-based pay`], [`技術上是非現金，但要反映攤薄成本`, `Technically non-cash, but its dilution cost must be counted`]]] }],
        ['h3', `預測方法`, `Forecasting`],
        ['p', `一是把歷史自由現金流按固定比率增長，適合成熟公司；二是逐項預測。後者常假設折舊以上的淨投資和營運資金投資，按目標債務比率（DR）以債務融資：`, `One way is to grow historical free cash flow at a constant rate, for mature companies; the other forecasts each component. The latter often assumes that investment above depreciation, and working capital, are funded with debt at a target ratio (DR):`],
        ['f', [`FCFE = 淨利潤 −（1 − DR）×（固定資本投資 − 折舊）−（1 − DR）× 營運資金投資`, `FCFE = net income − (1 − DR) × (fixed capital investment − depreciation) − (1 − DR) × working capital investment`], `不用單獨預測淨借貸`, `No separate forecast of net borrowing is needed`],
        ['ex', `例子：按目標債務比率`, `Example: with a target debt ratio`, `淨利潤 240，固定資本投資 150，折舊 100，營運資金投資 30，DR = 40%。FCFE = 240 − 0.6 × 50 − 0.6 × 30 = 192。`, `Net income is 240, fixed capital investment 150, depreciation 100, working capital investment 30 and DR = 40%. FCFE = 240 − 0.6 × 50 − 0.6 × 30 = 192.`],
        ['h3', `甚麼不影響自由現金流？`, `What doesn't change free cash flow?`],
        ['p', `股息、回購和發行新股是自由現金流的<b>用途或來源</b>，不影響 FCFF 或 FCFE。槓桿改變不影響 FCFF；減債會令當年 FCFE 下降，但減少將來的利息，令將來的 FCFE 上升。`, `Dividends, buybacks and share issues are <b>uses or sources</b> of free cash flow and don't change FCFF or FCFE. A change in leverage doesn't affect FCFF; paying down debt cuts this year's FCFE but raises later ones through lower interest.`],
        ['warn', `淨利潤和 EBITDA 都不是好的現金流代替品。EBITDA 沒有扣除稅、資本開支和營運資金；淨利潤加了折舊，但沒有扣除資本開支。`, `Neither net income nor EBITDA is a good stand-in for cash flow. EBITDA ignores tax, capex and working capital; net income is after depreciation but takes no account of capex.`],
        ['key', `出售資產收益要減去，減值要加回。股息和回購不改變自由現金流。用目標債務比率可以簡化 FCFE 預測。`, `Subtract gains on asset sales and add back impairments. Dividends and buybacks don't alter free cash flow. A target debt ratio simplifies FCFE forecasts.`]
      ]
    },
    {
      id: 'l3',
      title: [`單階段和多階段估值`, `Single- and multi-stage valuation`],
      blocks: [
        ['f', [`公司價值 = FCFF<sub>1</sub> ÷（WACC − g）；股權價值 = FCFE<sub>1</sub> ÷（r − g）`, `Firm value = FCFF<sub>1</sub> ÷ (WACC − g); equity value = FCFE<sub>1</sub> ÷ (r − g)`], `非營運資產（例如多餘現金、閒置土地）另外加上`, `Add non-operating assets such as excess cash or idle land separately`],
        ['ex', `例子：由公司價值到每股價值`, `Example: from firm value to value per share`, `現時 FCFF 205，增長 4%，WACC 8.5%。公司價值 = 213.2 ÷ 0.045 = 4,738。多餘現金 200，債務 900，股數 100。每股價值 =（4,738 + 200 − 900）÷ 100 = 40.4。`, `Current FCFF is 205, growing at 4%, with a WACC of 8.5%. Firm value is 213.2 ÷ 0.045 = 4,738. With excess cash of 200, debt of 900 and 100 shares, value per share is (4,738 + 200 − 900) ÷ 100 = 40.4.`],
        ['p', `<b>兩階段模型</b>可以讓增長率在第二階段突然下降，或讓銷售增長、利潤率和投資逐步改變。增長放緩時，投資亦應減少，所以自由現金流往往上升。`, `A <b>two-stage model</b> may let growth fall suddenly in stage two, or let sales growth, margin and investment change gradually. As growth slows investment should shrink too, so free cash flow often rises.`],
        ['ex', `例子：以銷售預測 FCFE`, `Example: FCFE from a sales forecast`, `去年銷售 1,000。今年增長 20%，淨利潤率 10%，每增加 1 元銷售需要 0.60 元淨固定投資和 0.10 元營運資金，債務比率 30%。淨利潤 120；淨投資 = 200 × 0.70 = 140；股東負擔 70% 即 98。FCFE = 22。當增長降至 5%，下一年的淨投資只有 1,200 × 5% × 0.70 = 42，股東負擔 29.4，淨利潤 126，FCFE 跳升至 96.6。`, `Last year's sales were 1,000. This year they grow 20% with a 10% net margin; each extra dollar of sales needs $0.60 of net fixed investment and $0.10 of working capital, with a 30% debt ratio. Net income is 120, net investment 200 × 0.70 = 140, and owners fund 70% or 98, so FCFE is 22. If growth falls to 5% next year, net investment is only 1,200 × 5% × 0.70 = 42, owners fund 29.4, net income is 126 and FCFE leaps to 96.6.`],
        ['p', `終值可以用穩定增長公式，或同業倍數乘以預測期末的 EBITDA 或盈利。因為終值佔比大，要做<b>敏感度分析</b>：改變 WACC、長期增長率、利潤率和資本密度，看價值的範圍，找出最重要的假設。`, `Terminal value can use the constant growth formula or a peer multiple of end-of-forecast EBITDA or earnings. Because it weighs so much, run a <b>sensitivity analysis</b>: vary WACC, long-run growth, margin and capital intensity, see the range and find which assumption matters most.`],
        ['p', `與股息模型比較，FCFE 模型反映可派發的現金，較適合收購或控制權觀點；股息模型反映實際派發，較適合少數股東。長期派息少於 FCFE，現金會積累，兩個模型的差額代表管理層怎樣使用這些現金。`, `Compared with dividend models, FCFE reflects cash that could be paid and suits a takeover or control view, while dividends reflect what is paid and suit minority holders. If dividends stay below FCFE cash builds up, and the gap between the two values reflects how managers use it.`],
        ['key', `公司價值加非營運資產減債務，才是股權價值。增長放緩時，記得同步降低再投資。最後用敏感度分析檢驗結論。`, `Firm value plus non-operating assets less debt gives equity value. When growth slows, cut reinvestment too. Finish with a sensitivity analysis.`]
      ]
    }
  ],
  quiz: [
    [`CFO 350，利息 40，稅率 30%，固定資本投資 180。FCFF 是多少？`, `CFO is 350, interest 40, tax 30% and fixed capital investment 180. FCFF is:`, [[`170`, `170`], [`198`, `198`], [`210`, `210`]], 1, `350 + 40 × 0.7 − 180 = 198。`, `350 + 40 × 0.7 − 180 = 198.`],
    [`承上題，淨借貸 −20（還債）。FCFE 是多少？`, `Continuing, net borrowing is −20 (debt repaid). FCFE is:`, [[`150`, `150`], [`178`, `178`], [`190`, `190`]], 0, `350 − 180 − 20 = 150。`, `350 − 180 − 20 = 150.`],
    [`EBIT 500，稅率 20%，折舊 90，固定資本投資 160，營運資金投資 20。FCFF 是多少？`, `EBIT is 500, tax 20%, depreciation 90, fixed capital investment 160 and working capital investment 20. FCFF is:`, [[`410`, `410`], [`220`, `220`], [`310`, `310`]], 2, `400 + 90 − 160 − 20 = 310。`, `400 + 90 − 160 − 20 = 310.`],
    [`公司正大幅減債，資本結構未來數年會不斷改變。較適合用哪個模型？`, `A company is cutting debt sharply and its capital structure will keep changing. Which model is preferable?`, [[`FCFF 模型`, `The FCFF model`], [`FCFE 模型`, `The FCFE model`], [`Gordon 股息模型`, `The Gordon dividend model`]], 0, `WACC 受槓桿改變的影響較小。`, `WACC is less sensitive to changing leverage.`],
    [`淨利潤 100，固定資本投資 80，折舊 50，營運資金投資 10，目標債務比率 50%。FCFE 是多少？`, `Net income is 100, fixed capital investment 80, depreciation 50, working capital investment 10 and the target debt ratio 50%. FCFE is:`, [[`60`, `60`], [`80`, `80`], [`70`, `70`]], 1, `100 − 0.5 × 30 − 0.5 × 10 = 80。`, `100 − 0.5 × 30 − 0.5 × 10 = 80.`],
    [`公司增加股息 50，並以手頭現金支付。FCFE 會怎樣？`, `A company raises dividends by 50 from cash on hand. FCFE will:`, [[`不變`, `Be unchanged`], [`減少 50`, `Fall by 50`], [`增加 50`, `Rise by 50`]], 0, `股息是 FCFE 的用途。`, `A dividend is a use of FCFE.`],
    [`下年 FCFF 120，WACC 9%，g 3%，債務 600，股數 50。每股價值是多少？`, `Next year's FCFF is 120, WACC 9%, g 3%, debt 600 and there are 50 shares. Value per share is:`, [[`40`, `40`], [`52`, `52`], [`28`, `28`]], 2, `120 ÷ 0.06 = 2,000；(2,000 − 600) ÷ 50 = 28。`, `120 ÷ 0.06 = 2,000; (2,000 − 600) ÷ 50 = 28.`],
    [`為何 EBITDA 不是 FCFF 的好代替品？`, `Why is EBITDA a poor substitute for FCFF?`, [[`它已扣除利息和優先股息`, `It is after interest and preferred dividends`], [`它未扣稅和資本開支`, `It ignores tax and capital spending`], [`它包括派發的股息`, `It includes dividends paid out`]], 1, `高資本開支的公司 EBITDA 高，但可派發現金可以很少。`, `A capex-heavy company can have high EBITDA and little cash to distribute.`]
  ],
  terms: [
    [`公司自由現金流`, `Free cash flow to the firm (FCFF)`, `可供所有資金提供者的現金流。`, `Cash flow available to all providers of capital.`],
    [`權益自由現金流`, `Free cash flow to equity (FCFE)`, `可供普通股股東的現金流。`, `Cash flow available to common shareholders.`],
    [`固定資本投資`, `Fixed capital investment`, `購置固定資產減出售所得的淨投資。`, `Net spending on fixed assets after sale proceeds.`],
    [`淨借貸`, `Net borrowing`, `新增債務減償還債務。`, `New debt raised less debt repaid.`],
    [`非營運資產`, `Non-operating assets`, `不為核心業務產生現金流的資產，例如多餘現金。`, `Assets not producing core cash flow, such as excess cash.`],
    [`敏感度分析`, `Sensitivity analysis`, `改變假設，看估值怎樣改變。`, `Changing assumptions to see how the value moves.`]
  ]
});
