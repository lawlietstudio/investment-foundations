/* CFA Level II · Financial Statement Analysis · LM2 — Employee Compensation: Post-Employment and Share-Based (original content) */
IF.addModule({
  id: 'l2fsa2',
  intro: [
    `員工成本不止薪金。股份獎勵沒有現金流出，卻攤薄股東；退休金承諾可能是一筆隱藏的債務。本單元說明兩者怎樣影響報表，以及在預測和估值中怎樣處理。`,
    `Staff cost more than their salaries. Share awards use no cash but dilute owners, and pension promises can be a hidden debt. This module explains how both affect the financial statements and how to treat them in forecasts and valuations.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`股份獎勵的會計`, `Accounting for share-based pay`],
      blocks: [
        ['p', `薪酬可以分為短期（薪金、花紅）、長期（遞延獎勵）、離職後福利（退休金、醫療）和股份獎勵。股份獎勵把員工與股東的利益連在一起，又可以節省現金；但員工對股價的影響有限，獎勵亦會攤薄股東，期權還可能鼓勵過度冒險。`, `Pay comes as short-term benefits (salary, bonus), long-term benefits (deferred awards), post-employment benefits (pension, medical) and share-based awards. Share awards align staff with owners and save cash, but most staff barely affect the share price, the awards dilute owners, and options may encourage too much risk.`],
        ['ul', [`<b>限制性股份單位（RSU）</b>：滿足歸屬條件後得到股份。以授予日股價計量。`, `<b>期權</b>：以行使價買入股份的權利。以定價模型計算授予日公允值；波幅愈高、年期愈長，費用愈大。`, `<b>股份增值權和虛擬股份</b>：多以現金結算，列作負債，每期重新計量。`],
               [`<b>Restricted stock units (RSUs)</b>: shares delivered once vesting conditions are met, measured at the grant-date share price.`, `<b>Options</b>: the right to buy at an exercise price, measured at grant-date fair value from a pricing model; higher volatility and longer life mean a larger expense.`, `<b>Share appreciation rights and phantom shares</b>: usually cash-settled, so they are liabilities remeasured every period.`]],
        ['ex', `例子：費用攤分`, `Example: spreading the expense`, `公司授予 200 萬個 RSU，授予日股價 30 元，三年歸屬。總費用 6,000 萬元，每年 2,000 萬元計入營運費用，同時增加股本溢價。總權益不變：保留盈利減少，股本溢價增加。股價之後升跌，不影響已定的費用。`, `A company grants 2 million RSUs when the share price is $30, vesting over three years. The total cost is $60 million: $20 million a year goes to operating expenses and to additional paid-in capital. Total equity is unchanged, as retained earnings fall and paid-in capital rises. Later share price moves don't change this expense.`],
        ['p', `現金流量表把這項非現金費用加回營運現金流，所以股份獎勵愈多，營運現金流看來愈好。股份歸屬時，公司常以現金代員工繳稅，計入融資活動。稅務扣減以歸屬或行使時的實際價值計算；高於帳上費用的部分，在 US GAAP 計入損益，會降低有效稅率。`, `The cash flow statement adds back this non-cash cost, so heavier share pay makes operating cash flow look better. When awards vest, companies often pay staff taxes in cash, a financing outflow. The tax deduction is based on actual value at vesting or exercise; under US GAAP any excess over the book expense goes through profit and lowers the effective tax rate.`],
        ['key', `以股權結算的獎勵按授予日公允值，在歸屬期內攤分為費用；總權益不變，營運現金流則因加回而較高。`, `Equity-settled awards are expensed at grant-date fair value over the vesting period; total equity is unchanged, while the add-back lifts operating cash flow.`]
      ]
    },
    {
      id: 'l2',
      title: [`攤薄、預測和估值`, `Dilution, forecasting and valuation`],
      blocks: [
        ['p', `計算攤薄每股盈利時，用<b>庫存股份法</b>：假設期權全部行使，公司以所得款項按平均股價回購股份。IFRS 和 US GAAP 都把尚未確認的平均薪酬費用，計入假設所得款項。`, `Diluted EPS uses the <b>treasury stock method</b>: assume every option is exercised and the proceeds buy back shares at the average price. Both IFRS and US GAAP count average unrecognised compensation cost as part of the assumed proceeds.`],
        ['ex', `例子：庫存股份法`, `Example: the treasury stock method`, `500 萬份期權，行使價 20 元，每份平均未確認費用 2 元，平均股價 25 元。假設所得款項 = 500 萬 × 22 = 1.10 億元，可回購 440 萬股。額外股份 = 500 − 440 = 60 萬股。沒有行使價的 RSU，假設所得款項只有未確認費用。`, `There are 5 million options with a $20 exercise price, average unrecognised cost of $2 each and an average share price of $25. Assumed proceeds are 5 million × $22 = $110 million, which buys back 4.4 million shares, leaving 0.6 million extra. RSUs have no exercise price, so their only assumed proceeds are the unrecognised cost.`],
        ['h3', `怎樣預測`, `Forecasting`],
        ['ul', [`<b>費用</b>：以股份獎勵費用佔收入的比率預測；增長放緩時，比率通常會下降。`, `<b>股數</b>：期初股數 + 新歸屬或行使的股份 − 回購。很多公司的回購只夠抵銷新發行的股份，並沒有真正減少股數。`], [`<b>Expense</b>: project share-based cost as a percentage of revenue; the ratio usually falls as growth slows.`, `<b>Share count</b>: opening shares + shares vested or exercised − buybacks. At many companies buybacks only offset new issues and never truly shrink the count.`]],
        ['h3', `估值的三個問題`, `Three valuation questions`],
        ['ol', [`<b>已授出的獎勵</b>：以庫存股份法計入股數，或從權益價值扣除期權的公允值。`, `<b>將來的獎勵</b>：是真實成本。把費用加回自由現金流而又不預測股數增加，就會高估價值。`, `<b>比較同業</b>：不計股份獎勵的「經調整 EBITDA」，會令獎勵較多的公司看來較便宜。`], [`<b>Awards already granted</b>: include them in the share count with the treasury stock method, or deduct the options' fair value from equity value.`, `<b>Future awards</b>: a real cost. Adding the expense back to free cash flow without forecasting more shares overstates value.`, `<b>Comparing peers</b>: "adjusted EBITDA" that leaves out share-based pay makes heavy users look cheaper.`]],
        ['ex', `例子：加回的代價`, `Example: the price of the add-back`, `某軟件公司的自由現金流是 3 億元，其中 1.2 億元來自加回股份獎勵。以 5% 自由現金流收益率估值，是 60 億元；把獎勵當作成本，自由現金流只有 1.8 億元，估值是 36 億元。`, `A software company reports free cash flow of $300 million, $120 million of it from adding back share pay. At a 5% free cash flow yield it is worth $6.0 billion; treating the awards as a cost leaves $180 million and a value of $3.6 billion.`],
        ['key', `股份獎勵是真實成本：不是在現金流扣除，就是在股數反映，但不要重複計算，也不要兩邊都不計。`, `Share-based pay is a real cost: reflect it in cash flow or in the share count, but not in both, and never in neither.`]
      ]
    },
    {
      id: 'l3',
      title: [`退休金和其他離職後福利`, `Pensions and other post-employment benefits`],
      blocks: [
        ['p', `<b>界定供款計劃（DC）</b>：僱主按規定供款，投資風險由員工承擔；費用等於供款，沒有負債。<b>界定福利計劃（DB）</b>：僱主承諾退休金金額，投資和長壽風險由僱主承擔，要估計<b>界定福利責任</b>（US GAAP 稱 PBO）。`, `In a <b>defined contribution (DC)</b> plan the employer pays a set amount and staff bear the investment risk; the expense equals the contribution and there is no liability. In a <b>defined benefit (DB)</b> plan the employer promises the pension, bears investment and longevity risk, and must estimate a <b>defined benefit obligation</b> (PBO under US GAAP).`],
        ['f', [`資金狀況 = 計劃資產公允值 − 福利責任現值`, `Funded status = fair value of plan assets − present value of the obligation`], `負數即資金不足，在資產負債表列作負債`, `Negative means underfunded: a liability on the balance sheet`],
        ['tbl', { head: [[`成本部分`, `Cost component`], 'IFRS', 'US GAAP'], rows: [
          [[`服務成本`, `Service cost`], [`損益`, `Profit or loss`], [`損益（過往服務成本先入 OCI，再攤銷）`, `Profit or loss (past service cost goes to OCI, then amortised)`]],
          [[`利息`, `Interest`], [`淨利息 = 折現率 × 淨負債，計入損益`, `Net interest = discount rate × net liability, in profit or loss`], [`利息成本減計劃資產<b>預期</b>回報，計入損益`, `Interest cost less <b>expected</b> return on assets, in profit or loss`]],
          [[`重新計量（精算損益、回報差異）`, `Remeasurement (actuarial, return gaps)`], [`OCI，永不轉回`, `OCI, never recycled`], [`OCI，超出 10% 走廊後攤銷`, `OCI, amortised beyond a 10% corridor`]]] }],
        ['ex', `例子：一年的變動`, `Example: one year's movement`, `年初責任 800、資產 700。服務成本 40，折現率 5%，精算虧損 20，支付福利 50，資產回報 42，供款 60。年末責任 = 800 + 40 + 40 + 20 − 50 = 850；年末資產 = 700 + 42 + 60 − 50 = 752；資金狀況由 −100 變成 −98。總成本 = 40 + 40 + 20 − 42 = 58。IFRS 損益 = 40 + 5% × 100 = 45，OCI 虧損 13。`, `The opening obligation is 800 and assets 700. Service cost is 40, the discount rate 5%, actuarial loss 20, benefits paid 50, asset return 42 and contributions 60. The closing obligation is 800 + 40 + 40 + 20 − 50 = 850 and assets 700 + 42 + 60 − 50 = 752, so funded status moves from −100 to −98. Total cost is 40 + 40 + 20 − 42 = 58. Under IFRS, 40 + 5% × 100 = 45 goes to profit or loss and a loss of 13 to OCI.`],
        ['w', 'dbplan', {}],
        ['h3', `假設和分析調整`, `Assumptions and adjustments`],
        ['ul', [`折現率愈低、加薪率愈高、壽命愈長，責任愈大。`, `US GAAP 之下，調高預期資產回報，可以即時提高利潤，卻不影響資金狀況。這是質素警號。`, `估值時把資金不足部分（可扣稅後）視作債務，計入企業價值；營運利潤只保留服務成本，利息和回報屬融資性質。`, `供款遠高於服務成本，多出部分類似償還債務。`], [`A lower discount rate, faster pay growth and longer lives all raise the obligation.`, `Under US GAAP a higher expected return on assets lifts profit at once without changing funded status: a quality warning.`, `In valuation treat the shortfall (net of tax if deductible) as debt; keep only service cost in operating profit, since interest and returns are financing items.`, `Contributions far above service cost are like repaying debt.`]],
        ['key', `DB 計劃的資金不足是債務。IFRS 用淨利息，US GAAP 用預期回報，所以後者的利潤較易受假設影響。營運利潤只應包括服務成本。`, `A DB shortfall is debt. IFRS uses net interest and US GAAP an expected return, so US GAAP profit is easier to sway with assumptions. Operating profit should bear only service cost.`]
      ]
    }
  ],
  quiz: [
    [`授予 100 萬個 RSU，授予日股價 48 元，四年歸屬。第二年股價升至 60 元。第二年的費用是多少？`, `A company grants 1 million RSUs at a share price of $48, vesting over four years. In year two the price rises to $60. What is the year-two expense?`, [[`1,200 萬元`, `$12 million`], [`1,500 萬元`, `$15 million`], [`4,800 萬元`, `$48 million`]], 0, `按授予日價值計算：4,800 萬 ÷ 4。`, `Based on grant-date value: $48 million ÷ 4.`],
    [`股份獎勵費用對總權益有甚麼直接影響？`, `What is the direct effect of an equity-settled award expense on total equity?`, [[`減少`, `It falls`], [`增加`, `It rises`], [`沒有影響`, `None`]], 2, `保留盈利減少，股本溢價同額增加。`, `Retained earnings fall and paid-in capital rises by the same amount.`],
    [`300 萬份期權，行使價 40 元，沒有未確認費用，平均股價 50 元。攤薄股數增加多少？`, `There are 3 million options with a $40 exercise price, no unrecognised cost and an average share price of $50. Diluted shares rise by:`, [[`240 萬`, `2.4 million`], [`60 萬`, `0.6 million`], [`300 萬`, `3.0 million`]], 1, `3 − (3 × 40 ÷ 50) = 0.6 百萬。`, `3 − (3 × 40 ÷ 50) = 0.6 million.`],
    [`DCF 把股份獎勵費用加回現金流，又假設股數不變。估值會怎樣？`, `A DCF adds back share-based pay and assumes a constant share count. The valuation is:`, [[`高估`, `Too high`], [`低估`, `Too low`], [`正確`, `Correct`]], 0, `真實成本兩邊都沒有反映。`, `A real cost is reflected nowhere.`],
    [`計劃資產 420，福利責任 500。資產負債表上應列出甚麼？`, `Plan assets are 420 and the obligation 500. What appears on the balance sheet?`, [[`淨資產 80`, `A net asset of 80`], [`淨負債 80`, `A net liability of 80`], [`負債 500`, `A liability of 500`]], 1, `資金狀況 = 420 − 500 = −80。`, `Funded status is 420 − 500 = −80.`],
    [`年初責任 600、資產 500，折現率 4%，服務成本 30。IFRS 計入損益的退休金成本是多少？`, `The opening obligation is 600, assets 500, the discount rate 4% and service cost 30. What is the IFRS pension cost in profit or loss?`, [[`54`, `54`], [`30`, `30`], [`34`, `34`]], 2, `30 + 4% × 100 = 34。`, `30 + 4% × 100 = 34.`],
    [`US GAAP 公司把計劃資產預期回報由 6% 調高至 8%。即時影響是？`, `A US GAAP company raises its expected return on plan assets from 6% to 8%. What is the immediate effect?`, [[`利潤上升，資金狀況不變`, `Profit rises, funded status is unchanged`], [`利潤和資金狀況都改善`, `Profit and funded status both improve`], [`福利責任減少`, `The obligation falls`]], 0, `預期回報只影響損益，不影響資產公允值或責任。`, `The expected return affects only profit, not asset values or the obligation.`],
    [`折現率下降，對界定福利責任有甚麼影響？`, `What does a lower discount rate do to the defined benefit obligation?`, [[`減少`, `Reduces it`], [`增加`, `Raises it`], [`沒有影響`, `Leaves it unchanged`]], 1, `將來福利的現值上升。`, `The present value of future benefits rises.`]
  ],
  terms: [
    [`限制性股份單位`, `Restricted stock unit (RSU)`, `滿足歸屬條件後可取得股份的獎勵。`, `An award that delivers shares once vesting conditions are met.`],
    [`歸屬期`, `Vesting period`, `員工要服務至獎勵歸其所有的期間。`, `The time staff must serve before an award becomes theirs.`],
    [`庫存股份法`, `Treasury stock method`, `假設以行使所得款項回購股份的攤薄計算方法。`, `A dilution method assuming exercise proceeds buy back shares.`],
    [`界定福利責任`, `Defined benefit obligation`, `已賺取退休福利的現值，US GAAP 稱為 PBO。`, `The present value of pension benefits earned; PBO under US GAAP.`],
    [`資金狀況`, `Funded status`, `計劃資產公允值減福利責任。`, `Plan assets at fair value less the benefit obligation.`],
    [`服務成本`, `Service cost`, `員工本期服務所賺取福利的現值。`, `The present value of benefits earned from this period's service.`]
  ]
});
