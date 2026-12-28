/* CFA Level II · Equities · LM1 — Equity Valuation: Applications and Processes (original content) */
IF.addModule({
  id: 'l2eq1',
  intro: [
    `估值是把對業務的了解變成一個數字。本單元先釐清「價值」的不同定義和錯價的來源，再走一遍由了解業務到作出建議的五步流程，最後說明怎樣按公司特點選擇估值模型。`,
    `Valuation turns an understanding of a business into a number. This module sorts out the meanings of "value" and where mispricing comes from, walks through the five-step process from understanding the business to a recommendation, and shows how to match a model to a company.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`價值的定義和錯價來源`, `Meanings of value and sources of mispricing`],
      blocks: [
        ['p', `<b>內在價值</b>是投資者完全了解資產特點時，會認為它值多少。估計值與市價的差距有兩個來源：市場真的錯了，或者是你錯了。`, `<b>Intrinsic value</b> is what an asset would be worth given a complete understanding of its characteristics. A gap between your estimate and the price has two sources: the market is wrong, or you are.`],
        ['f', [`V<sub>E</sub> − P =（V − P）+（V<sub>E</sub> − V）`, `V<sub>E</sub> − P = (V − P) + (V<sub>E</sub> − V)`], `V<sub>E</sub> 是估計值，V 是真正內在價值，P 是市價：表面錯價 = 真正錯價 + 估值誤差`, `V<sub>E</sub> is the estimate, V true intrinsic value and P price: apparent mispricing = true mispricing + valuation error`],
        ['p', `所以估計值高於市價 20%，不等於可以賺 20%。要賺到錢，還需要市價向價值靠攏，通常要有催化劑，並在合理時間內發生。`, `So an estimate 20% above the price doesn't mean a 20% profit. You also need the price to converge on value in a reasonable time, usually with a catalyst.`],
        ['tbl', { head: [[`價值定義`, `Definition`], [`意思`, `Meaning`], [`用途`, `Used for`]], rows: [
          [[`持續經營價值`, `Going-concern value`], [`假設公司會繼續營運`, `Assumes the company keeps operating`], [`大部分上市公司`, `Most public companies`]],
          [[`清盤價值`, `Liquidation value`], [`分拆出售資產的淨值`, `Net proceeds of selling assets piecemeal`], [`財務困境的公司`, `Companies in distress`]],
          [[`公允市值`, `Fair market value`], [`自願、知情的買賣雙方成交的價格`, `Price between willing, informed parties`], [`稅務`, `Tax`]],
          [[`投資價值`, `Investment value`], [`對特定買家的價值，包括協同效益`, `Value to a particular buyer, with synergies`], [`收購`, `Acquisitions`]]] }],
        ['p', `對上市股票的投資者，最相關的是以持續經營為基礎的內在價值。`, `For investors in public shares, intrinsic value on a going-concern basis is the most relevant.`],
        ['key', `表面錯價包括真正錯價和估值誤差。上市公司一般用持續經營基礎的內在價值；清盤價值適合經營不下去的公司。`, `Apparent mispricing mixes true mispricing and valuation error. Use going-concern intrinsic value for public companies and liquidation value for those that can't continue.`]
      ]
    },
    {
      id: 'l2',
      title: [`估值的五個步驟`, `Five steps of valuation`],
      blocks: [
        ['ol', [`<b>了解業務</b>：行業結構、競爭策略、財務表現。`, `<b>預測公司表現</b>：收入、利潤、現金流。`, `<b>選擇估值模型</b>。`, `<b>把預測轉成估值</b>：包括敏感度分析和情況調整（控制權溢價、流通性折讓）。`, `<b>應用結論</b>：作出建議、為交易定價或評估策略。`], [`<b>Understand the business</b>: industry structure, competitive strategy, financial results.`, `<b>Forecast performance</b>: revenue, profit, cash flow.`, `<b>Select a valuation model</b>.`, `<b>Convert forecasts into a value</b>, with sensitivity analysis and situational adjustments (control premium, marketability discount).`, `<b>Apply the conclusion</b>: recommend, price a deal or judge strategy.`]],
        ['p', `了解業務時，要回答三個問題：行業有多吸引（可用波特五力分析）？公司的相對競爭地位如何，能否持續？管理層執行得多好？競爭策略大致分為成本領先、差異化和專注。`, `Understanding the business means answering three questions. How attractive is the industry (Porter's five forces)? What is the company's competitive position, and can it last? How well does management execute? Strategies broadly fall into cost leadership, differentiation and focus.`],
        ['p', `估值的用途很廣：選股、推斷市場預期（由市價倒推增長率）、評估企業事件、公平意見、評估策略、與股東溝通、為私人公司和股份薪酬定價。`, `Valuation has many uses: picking stocks, inferring market expectations (backing out growth from the price), assessing corporate events, fairness opinions, judging strategy, communicating with shareholders, and pricing private companies and share awards.`],
        ['ex', `例子：市場相信甚麼？`, `Example: what does the market believe?`, `股價 60 元，下年股息 1.80 元，回報要求 9%。由固定增長模型倒推，隱含長期增長率 = 9% − 1.80 ÷ 60 = 6%。如果行業長期只能增長 4%，你要麼找到公司勝過同業的理由，要麼認為股價偏高。`, `A share costs $60, next year's dividend is $1.80 and the required return 9%. Backing it out of the constant growth model, implied long-run growth is 9% − 1.80 ÷ 60 = 6%. If the industry can grow only 4%, either find a reason the company will beat it or conclude the share is dear.`],
        ['p', `報告應該清楚分開事實與意見，說明關鍵假設和風險，並披露利益衝突，讓讀者可以自行判斷。`, `A research report should separate fact from opinion, state key assumptions and risks, and disclose conflicts so that readers can judge for themselves.`],
        ['key', `流程：了解 → 預測 → 選模型 → 轉成估值 → 應用。由市價倒推隱含增長率，是檢驗市場預期的好方法。`, `Understand, forecast, choose, convert, apply. Backing implied growth out of the price is a good way to test what the market expects.`]
      ]
    },
    {
      id: 'l3',
      title: [`選擇模型和分類加總`, `Choosing a model, and sum of the parts`],
      blocks: [
        ['ul', [`<b>絕對估值</b>：由資產自身的特點得出內在價值，包括現值模型（股息、自由現金流、剩餘收益）和資產為本的模型。`, `<b>相對估值</b>：與相似資產的倍數比較，例如市盈率、EV/EBITDA。只能說「相對便宜」，同業全部偏貴時，便宜的也可能過高。`], [`<b>Absolute valuation</b> finds intrinsic value from the asset's own features: present value models (dividends, free cash flow, residual income) and asset-based models.`, `<b>Relative valuation</b> compares multiples such as P/E or EV/EBITDA with similar assets. It shows only "relatively cheap": if all peers are dear, the cheapest may still be overpriced.`]],
        ['p', `選模型有三個原則：與公司的特點一致、與可用數據的質素一致、與估值目的一致。`, `Three principles guide the choice: fit the company's characteristics, the quality of available data, and the purpose of the valuation.`],
        ['w', 'sort', { title: [`哪個模型最合適？`, `Which model fits best?`], cats: [[`股息折現`, `Dividend discount`], [`自由現金流`, `Free cash flow`], [`資產為本`, `Asset-based`]], items: [
          [[`成熟的公用事業公司，派息穩定而且跟隨盈利`, `A mature utility with steady dividends tied to earnings`], 0, [`股息反映盈利能力，適合少數股東。`, `Dividends track earning power, suiting a minority owner.`]],
          [[`不派息、自由現金流為正的科技公司，投資者考慮取得控制權`, `A tech company with no dividend but positive free cash flow, viewed by a control buyer`], 1, [`控制權投資者可以決定現金流用途。`, `A control owner can redirect the cash flow.`]],
          [[`持有大量土地和礦藏、即將結束業務的公司`, `A company winding down with land and mineral holdings`], 2, [`價值主要來自可出售的資產。`, `Its value lies in saleable assets.`]],
          [[`派息遠低於能力的公司`, `A company that pays far less than it could afford`], 1, [`股息低估了可以派發的現金。`, `Dividends understate distributable cash.`]]] }],
        ['p', `<b>分類加總估值</b>適合有多個不同業務的公司。市值低於各部分總和，稱為<b>集團折讓</b>，常見解釋有三個：內部資本配置欠佳、因表現差才走向多元化（內生因素），以及量度誤差。`, `<b>Sum-of-the-parts valuation</b> suits companies with several different businesses. When market value is below the sum, there is a <b>conglomerate discount</b>, usually explained in three ways: poor internal capital allocation, weak companies being the ones that diversify (endogenous factors), and measurement error.`],
        ['ex', `例子：分類加總`, `Example: sum of the parts`, `集團有醫療器材（EBIT 80，同業 14 倍）、紙品（EBIT 60，同業 8 倍），另持有土地值 100，淨債務 300，股數 100。每股價值 =（1,120 + 480 + 100 − 300）÷ 100 = 14.0 元。股價 11.9 元，折讓 15%。`, `A group has medical devices (EBIT 80, peers at 14 times), paper (EBIT 60, peers at 8), land worth 100, net debt of 300 and 100 shares. Value per share = (1,120 + 480 + 100 − 300) ÷ 100 = $14.0, against a price of $11.90: a 15% discount.`],
        ['key', `少數股東投資派息穩定的公司，用股息模型；考慮控制權或派息不反映能力，用自由現金流；多種業務用分類加總。用多個模型互相核對。`, `Use dividend models for minority stakes in steady payers, free cash flow for control or when dividends don't reflect capacity, and sum of the parts for mixed groups. Cross-check with several models.`]
      ]
    }
  ],
  quiz: [
    [`估計價值 48 元，市價 40 元，真正內在價值是 45 元。估值誤差是多少？`, `Your estimate is $48, the price $40 and true intrinsic value $45. The valuation error is:`, [[`3 元`, `$3`], [`5 元`, `$5`], [`8 元`, `$8`]], 0, `48 − 45 = 3；真正錯價是 5 元。`, `48 − 45 = 3; the true mispricing is $5.`],
    [`買家願意為協同效益付出較高價格。這反映哪種價值？`, `A buyer will pay more because of synergies. Which value does this reflect?`, [[`清盤價值`, `Liquidation value`], [`投資價值`, `Investment value`], [`公允市值`, `Fair market value`]], 1, `對特定買家的價值。`, `It is value to a particular buyer.`],
    [`公司所有業務持續虧損，並準備結業。最相關的是？`, `A company losing money in every business is closing down. The most relevant value is:`, [[`持續經營價值`, `Going-concern value`], [`投資價值`, `Investment value`], [`清盤價值`, `Liquidation value`]], 2, `不再假設繼續營運。`, `Continued operation can't be assumed.`],
    [`股價 80 元，下年股息 2 元，回報要求 8%。隱含長期增長率是多少？`, `The price is $80, next year's dividend $2 and the required return 8%. Implied long-run growth is:`, [[`5.5%`, `5.5%`], [`2.5%`, `2.5%`], [`6.5%`, `6.5%`]], 0, `8% − 2 ÷ 80 = 5.5%。`, `8% − 2 ÷ 80 = 5.5%.`],
    [`以同業市盈率比較得出「股份被低估」。主要限制是？`, `Comparing P/Es with peers suggests a share is undervalued. What is the main limit of this?`, [[`它需要預測股息`, `It needs dividend forecasts`], [`同業本身可能定價過高`, `The peers themselves may be overpriced`], [`它只適用於私人公司`, `It works only for private companies`]], 1, `相對估值不能判斷絕對價值。`, `Relative valuation says nothing about absolute value.`],
    [`投資者考慮收購一間派息極少但現金流強勁的公司。最合適的模型是？`, `An investor considers buying control of a company with strong cash flow but tiny dividends. The best model is:`, [[`股息折現`, `Dividend discount`], [`清盤價值`, `Liquidation value`], [`自由現金流`, `Free cash flow`]], 2, `控制權投資者可以改變派息。`, `A control owner can change the payout.`],
    [`以下哪項是集團折讓的常見解釋？`, `Which is a common explanation of a conglomerate discount?`, [[`內部資本配置欠佳`, `Poor internal capital allocation`], [`股息過高`, `Dividends that are too high`], [`分析員過多`, `Too many analysts`]], 0, `資金可能流向回報低的業務。`, `Money may flow to low-return businesses.`],
    [`業務甲值 700，業務乙值 500，淨債務 200，股數 50。每股分類加總價值是多少？`, `Business A is worth 700, B 500, net debt is 200 and there are 50 shares. Sum-of-the-parts value per share is:`, [[`24`, `24`], [`20`, `20`], [`28`, `28`]], 1, `(700 + 500 − 200) ÷ 50 = 20。`, `(700 + 500 − 200) ÷ 50 = 20.`]
  ],
  terms: [
    [`內在價值`, `Intrinsic value`, `完全了解資產特點時所認定的價值。`, `The value of an asset given a complete understanding of it.`],
    [`持續經營價值`, `Going-concern value`, `假設公司會繼續營運的價值。`, `Value assuming the company continues to operate.`],
    [`清盤價值`, `Liquidation value`, `分別出售資產並清償負債後的淨值。`, `Net value from selling assets separately and paying liabilities.`],
    [`投資價值`, `Investment value`, `按特定買家的需要和協同效益計算的價值。`, `Value to a particular buyer given its needs and synergies.`],
    [`相對估值`, `Relative valuation`, `以相似資產的倍數判斷價值。`, `Judging value from the multiples of similar assets.`],
    [`集團折讓`, `Conglomerate discount`, `多元化集團市值低於各部分總和的差距。`, `The gap by which a diversified group trades below the sum of its parts.`]
  ]
});
