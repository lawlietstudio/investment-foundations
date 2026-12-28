/* CFA Level II · Financial Statement Analysis · LM5 — Evaluating Quality of Financial Reports (original content) */
IF.addModule({
  id: 'l2fsa5',
  intro: [
    `利潤高，不代表質素高。分析員要先判斷報表是否可信，再判斷盈利能否持續。本單元提供一套概念框架、常見的操縱手法、量化警號，以及對盈利、現金流和資產負債表的質素評估。`,
    `High profit isn't the same as high quality. An analyst first asks whether the reports can be trusted, then whether the earnings will last. This module gives a conceptual framework, common manipulations, quantitative warning signs, and ways to judge the quality of earnings, cash flow and the balance sheet.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`質素框架和常見問題`, `The quality framework and common problems`],
      blocks: [
        ['p', `要分開兩個概念。<b>財務報告質素</b>：報表是否合規、有用、如實反映。<b>業績質素</b>（盈利、現金流、資產負債表）：盈利是否可持續、回報是否足夠。報告質素低，業績質素根本無從評估；報告質素高，業績仍可以很差。`, `Keep two ideas apart. <b>Financial reporting quality</b>: are the reports compliant, useful and faithful? <b>Results quality</b> (earnings, cash flow, balance sheet): are earnings sustainable and returns adequate? With poor reporting, results can't be judged at all; with good reporting, results can still be bad.`],
        ['ol', [`符合準則、有用，盈利高而可持續`, `符合準則、有用，但盈利質素低`, `符合準則，但選擇有偏頗`, `符合準則，但有「真實」盈利管理（例如削減研發）`, `不符合準則`, `虛構交易`], [`Compliant and useful, with high, sustainable earnings`, `Compliant and useful, but earnings of low quality`, `Compliant, but with biased choices`, `Compliant, but with "real" earnings management, such as cutting R&amp;D`, `Not compliant`, `Fictitious transactions`]],
        ['p', `由上而下，質素愈來愈低。常見的問題可以分成兩類：`, `Quality falls as you go down the list. Common problems fall into two groups:`],
        ['tbl', { head: [[`手法`, `Practice`], [`徵兆`, `Warning sign`]], rows: [
          [[`提早或虛構收入`, `Early or fake revenue`], [`應收帳款增長快過收入；第四季收入異常集中`, `Receivables growing faster than revenue; unusual fourth-quarter sales`]],
          [[`把費用資本化或延後`, `Capitalising or delaying expenses`], [`資本開支、遞延成本急升；折舊年期偏長`, `Jumps in capex or deferred costs; long depreciation lives`]],
          [[`把一般費用列為「非經常性」`, `Calling normal costs "non-recurring"`], [`年年都有「一次性」項目`, `"One-off" items every year`]],
          [[`以收購粉飾`, `Hiding behind acquisitions`], [`不斷收購，令比較困難；負債或準備金在收購時改變`, `Serial deals that blur comparisons; reserves changed at acquisition`]],
          [[`美化營運現金流`, `Dressing up operating cash flow`], [`出售應收帳款、延長付款期、改變分類`, `Selling receivables, stretching payables, reclassifying items`]]] }],
        ['key', `先看報告質素，再看業績質素。應收帳款增長快過收入、成本資本化急升、經常出現的「一次性」項目，是最常見的警號。`, `Judge reporting quality first, results quality second. Receivables outpacing revenue, a jump in capitalised costs and recurring "one-offs" are the commonest warnings.`]
      ]
    },
    {
      id: 'l2',
      title: [`量化工具、持續性和應計項目`, `Quantitative tools, persistence and accruals`],
      blocks: [
        ['h3', `Beneish M 分數`, `The Beneish M-score`],
        ['p', `M 分數以八個變數估計公司操縱盈利的可能性，包括應收帳款日數、毛利率、資產質素、收入增長、折舊率、銷售行政費用、應計項目和槓桿的變化。M 高於 <b>−1.78</b>，操縱的可能性較高。它是概率模型，用於篩選，不能作為定論；而且管理層知道它的存在，預測能力正在減弱。`, `The M-score uses eight variables to estimate the chance that earnings are manipulated, including changes in days' receivables, gross margin, asset quality, sales growth, depreciation, SG&amp;A, accruals and leverage. An M above <b>−1.78</b> signals a higher chance. It is a probability model for screening, not proof, and is losing power as managers learn about it.`],
        ['h3', `應計項目和均值回歸`, `Accruals and mean reversion`],
        ['p', `盈利 = 現金部分 + 應計部分。兩者都會均值回歸，但應計部分的持續性較低，因為它包含較多估計和判斷。因此應計比率愈高，盈利回落得愈快。`, `Earnings = a cash part + an accruals part. Both revert to the mean, but the accruals part is less persistent because it holds more estimates and judgement. The higher the accruals ratio, the faster earnings tend to fade.`],
        ['f', [`資產負債表應計比率 =（年末 NOA − 年初 NOA）÷ 平均 NOA；現金流量表應計比率 =（淨利潤 − CFO − CFI）÷ 平均 NOA`, `Balance sheet accruals ratio = (closing NOA − opening NOA) ÷ average NOA; cash flow accruals ratio = (net income − CFO − CFI) ÷ average NOA`], `NOA（營運淨資產）=（總資產 − 現金）−（總負債 − 總債務）`, `NOA (net operating assets) = (total assets − cash) − (total liabilities − total debt)`],
        ['ex', `例子：兩個方法`, `Example: both versions`, `NOA 由 500 升至 620。資產負債表應計比率 = 120 ÷ 560 = 21.4%。淨利潤 80、CFO 50、CFI −90，現金流量表應計比率 = (80 − 50 + 90) ÷ 560 = 21.4%。如果同業平均是 6%，這間公司的盈利明顯較依賴應計項目。`, `NOA rises from 500 to 620, a balance sheet accruals ratio of 120 ÷ 560 = 21.4%. With net income of 80, CFO 50 and CFI −90, the cash flow version is (80 − 50 + 90) ÷ 560 = 21.4%. If peers average 6%, this company's earnings lean heavily on accruals.`],
        ['w', 'accr', {}],
        ['h3', `可持續盈利`, `Sustainable earnings`],
        ['p', `把盈利對上期盈利作迴歸，係數愈接近 1，持續性愈高。異常高或異常低的盈利都會向平均回歸，所以估值時不應把破紀錄的利潤無限期延續。其他盈利質素指標包括：剛好達到或輕微超過市場預期的次數，以及監管機構的調查或重列紀錄。`, `Regress earnings on last period's earnings: a coefficient near 1 means high persistence. Unusually high or low earnings drift back to normal, so don't extrapolate record profits forever. Other signs of low quality include repeatedly just meeting or beating forecasts, and regulatory probes or restatements.`],
        ['key', `M 分數高於 −1.78 要警惕。應計部分的持續性低過現金部分，應計比率高，代表盈利較快回落。`, `Be wary when M is above −1.78. The accruals part of earnings persists less than the cash part, so a high accruals ratio points to faster fading.`]
      ]
    },
    {
      id: 'l3',
      title: [`現金流、資產負債表和風險資料`, `Cash flow, balance sheet and risk information`],
      blocks: [
        ['p', `高質素的現金流：營運現金流為正、來自可持續的來源，足以應付資本開支、股息和還債，而且波幅較同業小。成長期公司的營運現金流為負並不罕見，要看階段。`, `High-quality cash flow is positive from operations, comes from sustainable sources, covers capex, dividends and debt repayments, and is less volatile than peers'. Negative operating cash flow is common at early-stage companies, so consider the stage.`],
        ['ul', [`比較淨利潤與 CFO：長期大幅低於利潤，要查原因。`, `CFO 的上升是否只因應付帳款延長、存貨清倉或出售應收帳款？`, `IFRS 容許利息和股息有不同分類，比較前要統一。`], [`Compare net income with CFO: a lasting shortfall needs an explanation.`, `Did CFO rise only because payables were stretched, inventory run down or receivables sold?`, `IFRS allows a choice in classifying interest and dividends; align them before comparing.`]],
        ['ex', `例子：借來的現金流`, `Example: borrowed cash flow`, `公司 CFO 由 200 升至 260。附註顯示期內出售應收帳款 50，並把付款期由 40 日延至 48 日，多出 30。調整後 CFO = 260 − 50 − 30 = 180，實際上倒退。`, `CFO rises from 200 to 260. The notes show receivables of 50 were sold and payment terms stretched from 40 to 48 days, adding 30. Adjusted CFO is 260 − 50 − 30 = 180, a decline.`],
        ['h3', `資產負債表質素`, `Balance sheet quality`],
        ['p', `三個層面：<b>完整性</b>（有沒有表外負債，例如購買承諾、未合併的實體）、<b>計量不偏頗</b>（商譽、存貨、投資和退休金假設是否合理），以及<b>清晰披露</b>。大量商譽而市值低於帳面值，減值可能遲來。`, `Look at three things: <b>completeness</b> (off-balance-sheet obligations such as purchase commitments and unconsolidated entities), <b>unbiased measurement</b> (goodwill, inventory, investments, pension assumptions) and <b>clear presentation</b>. Large goodwill with a market value below book suggests an overdue impairment.`],
        ['h3', `破產風險：Altman Z 分數`, `Bankruptcy risk: the Altman Z-score`],
        ['f', [`Z = 1.2（營運資金 ÷ 資產）+ 1.4（保留盈利 ÷ 資產）+ 3.3（EBIT ÷ 資產）+ 0.6（股票市值 ÷ 負債）+ 1.0（收入 ÷ 資產）`, `Z = 1.2 (working capital ÷ assets) + 1.4 (retained earnings ÷ assets) + 3.3 (EBIT ÷ assets) + 0.6 (equity market value ÷ liabilities) + 1.0 (sales ÷ assets)`], `低於 1.81 破產風險高；高於 3.0 風險低；中間是灰色地帶`, `Below 1.81 bankruptcy risk is high, above 3.0 low, with a grey zone between`],
        ['p', `風險資料的來源：財務報表和附註、管理層討論及分析（MD&amp;A）、審計意見、監管申報（例如延遲提交、更換審計師或財務總監），以及財經媒體。`, `Sources of risk information: the statements and notes, management's discussion and analysis (MD&amp;A), the audit opinion, regulatory filings (late filings, changes of auditor or CFO) and the financial press.`],
        ['key', `CFO 上升要問來源。資產負債表看完整、不偏頗和清晰。Z 分數低於 1.81 是危險訊號。`, `Ask where a rise in CFO came from. Judge the balance sheet on completeness, unbiased measurement and clarity. A Z-score below 1.81 is a danger sign.`]
      ]
    }
  ],
  quiz: [
    [`收入增長 6%，應收帳款增長 28%，付款條款沒有公佈改變。最值得擔心的是？`, `Revenue grows 6% and receivables 28%, with no announced change in credit terms. What is the main concern?`, [[`費用被高估`, `Expenses are overstated`], [`收入可能提早確認`, `Revenue may be booked early`], [`存貨不足`, `Inventory is too low`]], 1, `收入未有相應的現金支持。`, `The sales aren't backed by cash.`],
    [`公司的 M 分數是 −1.20。合適的解讀是？`, `A company has an M-score of −1.20. The right reading is:`, [[`操縱的可能性較高，要調查`, `Manipulation is more likely: look closer`], [`已證實公司操縱盈利`, `Manipulation has been proven`], [`操縱盈利的可能性很低`, `Manipulation is very unlikely`]], 0, `−1.20 高於 −1.78 的界線；它只是概率訊號。`, `−1.20 is above the −1.78 cutoff; it is only a probability signal.`],
    [`NOA 由 900 升至 1,100。資產負債表應計比率是多少？`, `NOA rises from 900 to 1,100. The balance sheet accruals ratio is:`, [[`18.2%`, `18.2%`], [`22.2%`, `22.2%`], [`20.0%`, `20.0%`]], 2, `200 ÷ 1,000 = 20%。`, `200 ÷ 1,000 = 20%.`],
    [`淨利潤 60、CFO 90、CFI −50，平均 NOA 400。現金流量表應計比率是多少？`, `Net income is 60, CFO 90, CFI −50 and average NOA 400. The cash flow accruals ratio is:`, [[`5.0%`, `5.0%`], [`−7.5%`, `−7.5%`], [`25.0%`, `25.0%`]], 0, `(60 − 90 + 50) ÷ 400 = 5%。`, `(60 − 90 + 50) ÷ 400 = 5%.`],
    [`兩間公司盈利相同，甲的應計部分佔比較高。甲的盈利將會怎樣？`, `Two companies have equal earnings, but more of A's come from accruals. A's earnings are likely to:`, [[`持續較久`, `Last longer than B’s`], [`較快回歸平均`, `Revert to the mean faster`], [`永遠不變`, `Stay level for good`]], 1, `應計部分的持續性較低。`, `The accruals part is less persistent.`],
    [`CFO 上升完全來自出售應收帳款。分析員應怎樣看？`, `A rise in CFO comes entirely from selling receivables. How should an analyst see it?`, [[`營運能力改善`, `Operations have improved`], [`可以長期持續`, `It can last indefinitely`], [`屬融資性質，應予調整`, `It is like financing: adjust for it`]], 2, `只是提早收取現金。`, `It only brings cash forward.`],
    [`Z 分數由 3.4 跌至 1.6，代表甚麼？`, `A Z-score falls from 3.4 to 1.6. What does this indicate?`, [[`破產風險顯著上升`, `Bankruptcy risk has risen sharply`], [`操縱盈利的證據`, `Proof of earnings manipulation`], [`盈利持續性上升`, `Earnings have become more persistent`]], 0, `由安全區跌至低於 1.81 的危險區。`, `It has moved from the safe zone to below 1.81.`],
    [`公司合規地削減研發以達到盈利目標。這屬於甚麼？`, `A company legally cuts R&amp;D to hit its earnings target. What is this?`, [[`虛構交易`, `A fictitious transaction`], [`真實盈利管理`, `Real earnings management`], [`不符合準則`, `Non-compliance`]], 1, `改變真實業務決定以影響短期盈利。`, `It changes real business decisions to shape short-term earnings.`]
  ],
  terms: [
    [`財務報告質素`, `Financial reporting quality`, `報表是否合規、有用並如實反映。`, `Whether reports are compliant, useful and faithful.`],
    [`盈利持續性`, `Earnings persistence`, `盈利延續至下期的程度。`, `The degree to which earnings carry on into the next period.`],
    [`應計比率`, `Accruals ratio`, `營運淨資產變化相對平均營運淨資產的比率。`, `The change in net operating assets relative to their average.`],
    [`營運淨資產`, `Net operating assets (NOA)`, `營運資產減營運負債，不計現金和債務。`, `Operating assets less operating liabilities, excluding cash and debt.`],
    [`Beneish M 分數`, `Beneish M-score`, `估計盈利操縱概率的模型。`, `A model estimating the probability of earnings manipulation.`],
    [`Altman Z 分數`, `Altman Z-score`, `估計破產風險的模型。`, `A model for assessing bankruptcy risk.`]
  ]
});
