/* CFA Level II · Equities · LM2 — Discounted Dividend Valuation (original content) */
IF.addModule({
  id: 'l2eq2',
  intro: [
    `股份的價值，等於將來股息的現值。本單元由單階段的 Gordon 模型開始，拆開增長機會的價值，再處理增長率會改變的公司：兩階段、H 模型和三階段，並由 ROE 和保留比率推算可持續增長率。`,
    `A share is worth the present value of its future dividends. This module starts with the single-stage Gordon model, separates out the value of growth opportunities, then handles companies whose growth changes: two-stage, H-model and three-stage. It ends by deriving sustainable growth from ROE and retention.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`Gordon 模型和增長機會`, `The Gordon model and growth opportunities`],
      blocks: [
        ['p', `三種現金流各有適合的情況。<b>股息</b>：公司有派息紀錄、政策與盈利一致，投資者是少數股東。<b>自由現金流</b>：不派息或派息偏離能力，或投資者有控制權。<b>剩餘收益</b>：自由現金流長期為負，而帳面值可靠。`, `Three cash flows suit different cases. <b>Dividends</b>: a payment record, a policy linked to earnings, and a minority investor. <b>Free cash flow</b>: no dividends, or dividends out of line with capacity, or a control investor. <b>Residual income</b>: free cash flow negative for years but book value reliable.`],
        ['f', [`V<sub>0</sub> = D<sub>0</sub>(1 + g) ÷ (r − g) = D<sub>1</sub> ÷ (r − g)`, `V<sub>0</sub> = D<sub>0</sub>(1 + g) ÷ (r − g) = D<sub>1</sub> ÷ (r − g)`], `假設股息永遠以 g 增長，而且 r 大於 g；固定優先股：V = D ÷ r`, `Assumes dividends grow at g forever and r exceeds g; for a perpetual preferred, V = D ÷ r`],
        ['ex', `例子：估值和隱含增長率`, `Example: value and implied growth`, `D<sub>0</sub> = 2.00，g = 4%，r = 9%。V = 2.08 ÷ 0.05 = 41.60。如果市價是 50，隱含增長率 g =（50 × 9% − 2.00）÷（50 + 2.00）= 4.8%；隱含回報 = 2.08 ÷ 50 + 4% = 8.2%，低於 9% 的要求，股份偏貴。`, `With D<sub>0</sub> = 2.00, g = 4% and r = 9%, V = 2.08 ÷ 0.05 = 41.60. If the price is 50, implied growth is (50 × 9% − 2.00) ÷ (50 + 2.00) = 4.8%, and the implied return 2.08 ÷ 50 + 4% = 8.2%, below the 9% required: the share is dear.`],
        ['h3', `增長機會現值（PVGO）`, `Present value of growth opportunities (PVGO)`],
        ['f', [`V<sub>0</sub> = E<sub>1</sub> ÷ r + PVGO；P<sub>0</sub> ÷ E<sub>1</sub> = 1 ÷ r + PVGO ÷ E<sub>1</sub>`, `V<sub>0</sub> = E<sub>1</sub> ÷ r + PVGO; P<sub>0</sub> ÷ E<sub>1</sub> = 1 ÷ r + PVGO ÷ E<sub>1</sub>`], `E<sub>1</sub> ÷ r 是把所有盈利派出、完全不增長時的價值`, `E<sub>1</sub> ÷ r is the value with all earnings paid out and no growth`],
        ['ex', `例子：股價有多少來自增長？`, `Example: how much of the price is growth?`, `股價 50，預期盈利 3.20，r = 9%。無增長價值 = 35.56，PVGO = 14.44，佔股價 29%。預測市盈率 15.6 倍之中，11.1 倍是無增長部分，4.5 倍來自增長。`, `The price is 50, expected earnings 3.20 and r = 9%. The no-growth value is 35.56 and PVGO 14.44, or 29% of the price. Of the leading P/E of 15.6, 11.1 is the no-growth part and 4.5 comes from growth.`],
        ['p', `Gordon 模型亦可以得出<b>合理市盈率</b>：預測市盈率 =（1 − b）÷（r − g）；往績市盈率 =（1 − b）（1 + g）÷（r − g），b 是保留比率。`, `The Gordon model also gives <b>justified P/Es</b>: leading = (1 − b) ÷ (r − g); trailing = (1 − b)(1 + g) ÷ (r − g), where b is the retention ratio.`],
        ['warn', `Gordon 模型對 r − g 極敏感：r = 9%、g 由 4% 升至 5%，價值上升超過四分之一。長期 g 不應高於經濟的長期名義增長率。`, `The model is very sensitive to r − g: with r = 9%, moving g from 4% to 5% lifts value by more than a quarter. Long-run g shouldn't exceed the economy's long-run nominal growth.`],
        ['key', `Gordon 模型適合增長穩定、不高於經濟增長的派息公司。PVGO 是股價之中靠將來增長支持的部分。`, `The Gordon model suits dividend payers with steady growth no faster than the economy. PVGO is the part of the price that rests on future growth.`]
      ]
    },
    {
      id: 'l2',
      title: [`兩階段、H 模型和三階段`, `Two-stage, H-model and three-stage`],
      blocks: [
        ['p', `公司通常經歷三個階段：<b>增長期</b>（高增長、高投資、低派息）、<b>過渡期</b>（競爭加劇、增長放緩、派息上升）和<b>成熟期</b>（ROE 接近股本成本，長期穩定）。模型要配合所處階段。`, `Companies pass through a <b>growth</b> phase (fast growth, heavy investment, low payout), a <b>transition</b> phase (more competition, slower growth, rising payout) and a <b>mature</b> phase (ROE near the cost of equity, steady for the long run). Match the model to the phase.`],
        ['ex', `例子：兩階段模型`, `Example: the two-stage model`, `D<sub>0</sub> = 2.00，首三年增長 12%，之後 4%，r = 9%。股息：2.24、2.51、2.81。第三年終值 = 2.81 × 1.04 ÷ 0.05 = 58.45。現值 = 2.06 + 2.11 + 2.17 + 45.13 = 51.47。終值佔總值 88%，所以長期假設最重要。`, `D<sub>0</sub> = 2.00 grows 12% for three years, then 4%, with r = 9%. Dividends are 2.24, 2.51 and 2.81. Terminal value in year 3 is 2.81 × 1.04 ÷ 0.05 = 58.45. The present value is 2.06 + 2.11 + 2.17 + 45.13 = 51.47. Terminal value is 88% of the total, so long-run assumptions matter most.`],
        ['p', `<b>終值</b>亦可以用倍數估計，例如第 n 年的預測盈利乘以成熟同業的市盈率。兩個方法應互相核對。`, `<b>Terminal value</b> can also come from a multiple, such as a mature peer's P/E times forecast earnings. Use each to check the other.`],
        ['p', `<b>H 模型</b>假設增長率不是突然下跌，而是由 g<sub>S</sub> 直線下降至 g<sub>L</sub>。H 是下降期的一半。`, `The <b>H-model</b> assumes growth doesn't drop suddenly but declines in a straight line from g<sub>S</sub> to g<sub>L</sub>. H is half the decline period.`],
        ['f', [`V<sub>0</sub> = [D<sub>0</sub>(1 + g<sub>L</sub>) + D<sub>0</sub> × H × (g<sub>S</sub> − g<sub>L</sub>)] ÷ (r − g<sub>L</sub>)`, `V<sub>0</sub> = [D<sub>0</sub>(1 + g<sub>L</sub>) + D<sub>0</sub> × H × (g<sub>S</sub> − g<sub>L</sub>)] ÷ (r − g<sub>L</sub>)`], `也可倒推回報：r = (D<sub>0</sub> ÷ P<sub>0</sub>)[(1 + g<sub>L</sub>) + H(g<sub>S</sub> − g<sub>L</sub>)] + g<sub>L</sub>`, `Solved for return: r = (D<sub>0</sub> ÷ P<sub>0</sub>)[(1 + g<sub>L</sub>) + H(g<sub>S</sub> − g<sub>L</sub>)] + g<sub>L</sub>`],
        ['ex', `例子：H 模型`, `Example: the H-model`, `D<sub>0</sub> = 2.00，增長率在 8 年內由 14% 降至 4%，r = 9%。H = 4。V = [2.08 + 2.00 × 4 × 10%] ÷ 0.05 = 57.60，其中 41.60 是長期增長部分，16.00 是額外增長的價值。`, `D<sub>0</sub> = 2.00, growth falls from 14% to 4% over 8 years and r = 9%. H = 4, so V = [2.08 + 2.00 × 4 × 10%] ÷ 0.05 = 57.60: 41.60 for long-run growth and 16.00 for the extra growth.`],
        ['w', 'hmodel', {}],
        ['p', `<b>三階段模型</b>有兩種：三段各有固定增長率，或第一段固定、第二段直線下降（即先兩階段再接 H 模型）、第三段固定。增長路徑不規則時，直接用試算表逐年預測。`, `The <b>three-stage model</b> comes in two versions: three constant rates, or a constant first stage, a linear decline (an H-model) and a constant final stage. For irregular paths, forecast year by year in a spreadsheet.`],
        ['key', `增長突然轉變用兩階段；逐步下降用 H 模型；年輕公司用三階段。終值通常佔大部分價值，要格外小心。`, `Use two-stage for an abrupt change, the H-model for a gradual decline and three-stage for young companies. Terminal value is usually most of the total, so take care with it.`]
      ]
    },
    {
      id: 'l3',
      title: [`可持續增長率和應用`, `Sustainable growth and application`],
      blocks: [
        ['f', `g = b × ROE`, `b = 1 − 派息比率；假設資本結構不變、不發行新股`, `b = 1 − payout ratio; assumes a constant capital structure and no new shares`],
        ['f', [`ROE = 淨利潤率 × 資產周轉率 × 財務槓桿`, `ROE = net margin × asset turnover × financial leverage`], `所以 g = 保留比率 × 利潤率 × 周轉率 × 槓桿，有時稱為 PRAT 模型`, `So g = retention × margin × turnover × leverage, sometimes called the PRAT model`],
        ['ex', `例子：增長能否持續？`, `Example: can growth last?`, `公司派息 60%，淨利潤率 8%，資產周轉率 1.1 倍，槓桿 1.7 倍。ROE = 15.0%，g = 40% × 15.0% = 6.0%。管理層的目標是每年增長 10%。沒有新股的話，要提高保留比率、利潤率、周轉率或槓桿；如果只靠加槓桿，增長的質素較低。`, `A company pays out 60%, with a net margin of 8%, asset turnover of 1.1 and leverage of 1.7. ROE is 15.0% and g = 40% × 15.0% = 6.0%. Management targets 10%. Without new shares, that needs higher retention, margin, turnover or leverage; growth from leverage alone is of lower quality.`],
        ['p', `長期而言，競爭會令 ROE 向股本成本靠攏。如果 ROE 等於回報要求，保留盈利不會創造額外價值：PVGO 是零，價值等於 E<sub>1</sub> ÷ r。`, `Over time competition pulls ROE towards the cost of equity. If ROE equals the required return, retaining earnings adds no value: PVGO is zero and value equals E<sub>1</sub> ÷ r.`],
        ['h3', `如何得出建議`, `Reaching a recommendation`],
        ['ol', [`由公司基本因素估計增長率和回報要求。`, `按所處階段選模型，計算價值。`, `改變 g 和 r，看價值範圍。`, `與市價比較；差距要足以彌補估值誤差。`], [`Estimate growth and required return from fundamentals.`, `Choose the model by phase and compute a value.`, `Vary g and r to get a range.`, `Compare with the price; the gap must be big enough to allow for valuation error.`]],
        ['ex', `例子：敏感度`, `Example: sensitivity`, `上例 D<sub>0</sub> = 2.00 的公司，r 在 8.5% 至 9.5%、g 在 3.5% 至 4.5% 之間，價值由 34.5 至 52.3。市價 50 處於範圍上端，建議「輕微偏貴」比「明確沽售」更合適。`, `For the company with D<sub>0</sub> = 2.00, letting r run from 8.5% to 9.5% and g from 3.5% to 4.5% gives values from 34.5 to 52.3. A price of 50 is near the top of the range, so "slightly expensive" is fairer than a firm "sell".`],
        ['key', `g = 保留比率 × ROE。增長只有在 ROE 高於回報要求時才創造價值。作出建議前先看敏感度。`, `g = retention × ROE. Growth creates value only when ROE exceeds the required return. Check sensitivity before recommending.`]
      ]
    }
  ],
  quiz: [
    [`D<sub>0</sub> = 1.50，g = 5%，r = 10%。股份價值是多少？`, `D<sub>0</sub> = 1.50, g = 5% and r = 10%. What is the share worth?`, [[`30.00`, `30.00`], [`31.50`, `31.50`], [`15.75`, `15.75`]], 1, `1.575 ÷ 0.05 = 31.50。`, `1.575 ÷ 0.05 = 31.50.`],
    [`永續優先股每年派息 4.20 元，回報要求 7%。價值是多少？`, `A perpetual preferred pays $4.20 a year and the required return is 7%. It is worth:`, [[`60.00`, `60.00`], [`64.20`, `64.20`], [`29.40`, `29.40`]], 0, `4.20 ÷ 0.07 = 60。`, `4.20 ÷ 0.07 = 60.`],
    [`股價 40，預期盈利 2.40，回報要求 8%。PVGO 是多少？`, `The price is 40, expected earnings 2.40 and the required return 8%. PVGO is:`, [[`30`, `30`], [`16`, `16`], [`10`, `10`]], 2, `40 − 2.40 ÷ 0.08 = 10。`, `40 − 2.40 ÷ 0.08 = 10.`],
    [`D<sub>0</sub> = 1.00，增長率在 10 年內由 15% 降至 5%，r = 10%。H 模型價值是多少？`, `D<sub>0</sub> = 1.00, growth falls from 15% to 5% over 10 years and r = 10%. The H-model value is:`, [[`31.0`, `31.0`], [`41.0`, `41.0`], [`21.0`, `21.0`]], 0, `(1.05 + 1 × 5 × 10%) ÷ 0.05 = 31.0；H 是 5。`, `(1.05 + 1 × 5 × 10%) ÷ 0.05 = 31.0, with H = 5.`],
    [`派息比率 40%，r = 9%，g = 5%。合理預測市盈率是多少？`, `Payout is 40%, r = 9% and g = 5%. The justified leading P/E is:`, [[`15.0`, `15.0`], [`10.0`, `10.0`], [`10.5`, `10.5`]], 1, `0.40 ÷ 0.04 = 10；10.5 是往績市盈率。`, `0.40 ÷ 0.04 = 10; 10.5 is the trailing version.`],
    [`淨利潤率 6%，周轉率 1.5，槓桿 2，派息比率 50%。可持續增長率是多少？`, `Net margin 6%, turnover 1.5, leverage 2 and payout 50% give sustainable growth of:`, [[`18.0%`, `18.0%`], [`4.5%`, `4.5%`], [`9.0%`, `9.0%`]], 2, `ROE = 18%；g = 50% × 18% = 9%。`, `ROE is 18%; g = 50% × 18% = 9%.`],
    [`ROE 等於股本回報要求。提高保留比率會怎樣？`, `ROE equals the required return on equity. Raising the retention ratio will:`, [[`提高股份價值`, `Raise the share's value`], [`不改變股份價值`, `Leave the share's value unchanged`], [`令 PVGO 變成負數`, `Make PVGO negative`]], 1, `再投資只賺到股本成本。`, `Reinvestment only earns the cost of equity.`],
    [`一間快速增長的公司，預計增長率會逐步放緩至穩定水平。最合適的模型是？`, `A fast-growing company's growth is expected to slow gradually to a steady rate. The best model is:`, [[`H 模型`, `The H-model`], [`Gordon 模型`, `The Gordon model`], [`永續優先股模型`, `The perpetual preferred model`]], 0, `增長率直線下降正是它的假設。`, `A straight-line decline is exactly its assumption.`]
  ],
  terms: [
    [`Gordon 增長模型`, `Gordon growth model`, `假設股息以固定比率永續增長的估值模型。`, `A valuation model assuming dividends grow at a constant rate forever.`],
    [`增長機會現值`, `Present value of growth opportunities (PVGO)`, `股價之中超出無增長價值的部分。`, `The part of value above the no-growth value.`],
    [`終值`, `Terminal value`, `預測期結束時，其後所有現金流的價值。`, `The value at the end of the forecast period of all later cash flows.`],
    [`H 模型`, `H-model`, `假設增長率直線下降至長期水平的兩階段模型。`, `A two-stage model with growth declining linearly to its long-run rate.`],
    [`保留比率`, `Retention ratio`, `盈利之中沒有派出的比例。`, `The share of earnings not paid out.`],
    [`可持續增長率`, `Sustainable growth rate`, `不發行新股、資本結構不變時可以維持的增長率。`, `The growth a company can maintain without new shares or a change in capital structure.`]
  ]
});
