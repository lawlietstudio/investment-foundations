/* CFA Level II · Financial Statement Analysis · LM6 — Integration of Financial Statement Analysis Techniques (original content) */
IF.addModule({
  id: 'l2fsa6',
  intro: [
    `現在把各種技巧合起來用。分析由目的開始：要買入股票、借錢，還是比較同業？本單元示範一套六步框架，並用杜邦分析、分部分析、資產負債表調整和現金流調整，還原公司真正的表現。`,
    `Now put the techniques together. Analysis starts from its purpose: buying shares, lending, or comparing peers? This module walks through a six-step framework and uses DuPont analysis, segment analysis and balance sheet and cash flow adjustments to uncover a company's true performance.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`分析框架和拆解 ROE`, `The framework, and taking ROE apart`],
      blocks: [
        ['ol', [`<b>目的和背景</b>：要回答甚麼問題？給誰看？`, `<b>收集資料</b>：報表、附註、行業和經濟數據。`, `<b>處理數據</b>：調整、共同比、比率。`, `<b>分析和解讀</b>：數字怎樣回答問題？`, `<b>形成結論並溝通</b>。`, `<b>跟進</b>：假設是否仍然成立？`], [`<b>Purpose and context</b>: what question, and for whom?`, `<b>Collect input</b>: statements, notes, industry and economic data.`, `<b>Process data</b>: adjustments, common-size statements, ratios.`, `<b>Analyse and interpret</b>: how do the numbers answer the question?`, `<b>Conclude and communicate</b>.`, `<b>Follow up</b>: do the assumptions still hold?`]],
        ['p', `擬作股票投資時，常由 ROE 開始。五項杜邦分析是：稅務負擔 × 利息負擔 × EBIT 利潤率 × 資產周轉率 × 財務槓桿。如果 ROE 只靠槓桿或稅率上升，質素較低。`, `For an equity investment, start with ROE. The five-part DuPont split is tax burden × interest burden × EBIT margin × asset turnover × leverage. A rise in ROE that comes only from leverage or tax is of low quality.`],
        ['h3', `先剔除聯營公司`, `First take out associates`],
        ['p', `權益法收益計入淨利潤，但聯營公司的收入沒有入帳，投資卻佔用資產。要看核心業務，便要把兩者剔除。`, `Equity income is in net income, but the associate's revenue isn't reported while the investment takes up assets. To see the core business, remove both.`],
        ['tbl', { head: [[``, ``], [`報告數字`, `As reported`], [`剔除聯營公司`, `Excluding associate`]], rows: [
          [[`淨利潤 ÷ 收入`, `Net income ÷ revenue`], '120 ÷ 1,500 = 8.0%', '90 ÷ 1,500 = 6.0%'],
          [[`收入 ÷ 資產`, `Revenue ÷ assets`], '1,500 ÷ 2,000 = 0.75', '1,500 ÷ 1,700 = 0.88'],
          ['ROA', '6.0%', '5.3%']] }],
        ['ex', `例子：利潤率的真相`, `Example: the truth about margins`, `公司收入 1,500，淨利潤 120，其中 30 來自聯營公司；總資產 2,000，其中 300 是聯營投資。報告淨利潤率 8.0%，核心業務只有 6.0%。如果利潤率的改善主要來自聯營公司，管理層所說的「效率提升」便不成立。`, `A company has revenue of 1,500 and net income of 120, of which 30 comes from an associate; total assets are 2,000, including a 300 stake. Reported margin is 8.0% but the core business earns only 6.0%. If the margin gain came from the associate, management's claim of better efficiency doesn't stand.`],
        ['key', `先定目的，再選工具。拆解 ROE 時，剔除聯營公司的收益和投資，才看到核心業務的利潤率和周轉率。`, `Set the purpose first, then choose tools. When splitting ROE, remove associates' income and investment to see the core margin and turnover.`]
      ]
    },
    {
      id: 'l2',
      title: [`分部和資本配置`, `Segments and capital allocation`],
      blocks: [
        ['p', `分部附註列出各業務或地區的收入、利潤、資產和資本開支，可以看出管理層有沒有把資金投向回報高的業務。`, `The segment note gives revenue, profit, assets and capex by business or region, showing whether management puts money where returns are high.`],
        ['f', [`資本配置比率 =（分部資本開支 ÷ 總資本開支）÷（分部資產 ÷ 總資產）`, `Capital allocation ratio = (segment capex ÷ total capex) ÷ (segment assets ÷ total assets)`], `大於 1：公司正在擴大該分部的比重`, `Above 1: the company is growing that segment's share`],
        ['tbl', { head: [[`分部`, `Segment`], [`資產`, `Assets`], 'EBIT', [`EBIT ÷ 資產`, `EBIT ÷ assets`], [`資本開支`, `Capex`], [`配置比率`, `Allocation ratio`]], rows: [[[`食品`, `Food`], '600', '120', '20%', '40', '0.67'], [[`物流`, `Logistics`], '400', '28', '7%', '60', '1.50']] }],
        ['ex', `例子：錢投錯地方？`, `Example: money in the wrong place?`, `物流的資產回報只有 7%，卻得到 60% 的資本開支，配置比率 1.50；食品回報 20%，比率只有 0.67。如果物流的回報不會很快改善，整體 ROA 將會下降。分析員應向管理層查問理由。`, `Logistics earns only 7% on assets yet gets 60% of capex, a ratio of 1.50; Food earns 20% and gets a ratio of 0.67. Unless logistics returns improve soon, group ROA will fall. An analyst should ask management why.`],
        ['h3', `拆出聯營公司的估值`, `Valuing the business without its associate`],
        ['p', `如果聯營公司是上市公司，可以從母公司市值減去所持股份的市值，得到核心業務的隱含市盈率。`, `If the associate is listed, subtract the stake's market value from the parent's to find the core business's implied P/E.`],
        ['ex', `例子：隱含市盈率`, `Example: implied P/E`, `母公司市值 3,000，淨利潤 120，市盈率 25 倍。所持聯營股份市值 900，貢獻利潤 30。核心業務市值 = 2,100，利潤 90，隱含市盈率 = 23.3 倍。如果同業是 28 倍，母公司的核心業務看來有折讓。`, `The parent is worth 3,000 with net income of 120, a P/E of 25. Its associate stake is worth 900 and contributes 30. The core is worth 2,100 on earnings of 90, an implied P/E of 23.3. With peers at 28, the core business looks discounted.`],
        ['key', `把分部的資產回報與資本配置比率放在一起看：回報低而比率高，是警號。聯營公司的市值可以拆開，計算核心業務的隱含倍數。`, `Read segment returns next to capital allocation ratios: low returns with a high ratio are a warning. A listed associate can be stripped out to find the core's implied multiple.`]
      ]
    },
    {
      id: 'l3',
      title: [`調整報表再比較`, `Adjusting statements before comparing`],
      blocks: [
        ['tbl', { head: [[`問題`, `Issue`], [`調整`, `Adjustment`], [`對比率的影響`, `Effect on ratios`]], rows: [
          [[`出售或證券化的應收帳款`, `Receivables sold or securitised`], [`加回應收帳款和債務；把所得現金由 CFO 改列融資`, `Add back receivables and debt; move the cash from CFO to financing`], [`槓桿上升，CFO 下降`, `Higher leverage, lower CFO`]],
          [[`退休金資金不足`, `Pension shortfall`], [`視作債務`, `Treat as debt`], [`槓桿上升`, `Higher leverage`]],
          [[`一次性費用或收益`, `One-off costs or gains`], [`按稅後剔除，得出常態化盈利`, `Remove after tax to normalise earnings`], [`利潤率較可比`, `Comparable margins`]],
          [[`後進先出（LIFO）`, `LIFO`], [`加回 LIFO 儲備`, `Add back the LIFO reserve`], [`存貨和權益上升，流動比率上升`, `Higher inventory, equity and current ratio`]],
          [[`資本化開發成本`, `Capitalised development costs`], [`改為費用，剔除攤銷`, `Expense them and remove amortisation`], [`利潤、資產和 CFO 下降`, `Lower profit, assets and CFO`]]] }],
        ['ex', `例子：槓桿有多高？`, `Example: how high is leverage?`, `公司 EBITDA 400，債務 1,000，債務 ÷ EBITDA 是 2.5 倍。附註顯示有 200 證券化應收帳款仍由公司承擔虧損，退休金資金不足 120。調整後債務 = 1,320，比率 = 3.3 倍，已超過銀行契約的 3.0 倍上限。`, `EBITDA is 400 and debt 1,000, so debt ÷ EBITDA is 2.5. The notes show 200 of securitised receivables on which the company still bears losses, and a pension shortfall of 120. Adjusted debt is 1,320 and the ratio 3.3, above a 3.0 covenant.`],
        ['h3', `盈利是否有現金支持？`, `Are earnings backed by cash?`],
        ['p', `比較營運利潤與付息付稅前的營運現金流。比率長期接近或高於 1，代表盈利有現金支持；持續低於 1，要看是增長需要營運資金，還是盈利質素有問題。之後再看自由現金流能否支付股息、利息和收購。`, `Compare operating profit with operating cash flow before interest and tax. A ratio near or above 1 over time means earnings are backed by cash; one that stays below 1 may reflect growth in working capital or poor earnings quality. Then see whether free cash flow covers dividends, interest and acquisitions.`],
        ['p', `會計準則改變時，亦要問它改變了甚麼：經濟實質沒有變，但比率、契約測試和管理層獎金可能會變。比較同一間公司的不同年度時，要用一致的基礎。`, `When a standard changes, ask what really changed: the economics may not, but ratios, covenant tests and bonuses can. Compare a company's years on a consistent basis.`],
        ['w', 'sort', { title: [`調整後，槓桿會怎樣？`, `What does the adjustment do to leverage?`], cats: [[`上升`, `Rises`], [`下降`, `Falls`]], items: [
          [[`把表外證券化計回資產負債表`, `Bringing a securitisation back on the balance sheet`], 0, [`資產和債務同時增加。`, `Assets and debt both rise.`]],
          [[`把 LIFO 存貨改為 FIFO`, `Restating LIFO inventory to FIFO`], 1, [`存貨和權益增加，負債權益比率下降。`, `Inventory and equity rise, so debt-to-equity falls.`]],
          [[`把退休金資金不足視作債務`, `Treating a pension shortfall as debt`], 0, [`債務增加。`, `Debt rises.`]],
          [[`把資本化開發成本改為費用`, `Expensing capitalised development costs`], 0, [`資產和權益減少，槓桿比率上升。`, `Assets and equity fall, so leverage ratios rise.`]]] }],
        ['key', `調整的次序：找出差異，統一基礎，重算比率，再看結論有沒有改變。結論不變的調整，毋須花太多時間。`, `Find the differences, put companies on one basis, recompute the ratios and see whether the conclusion changes. Don't spend long on adjustments that don't change it.`]
      ]
    }
  ],
  quiz: [
    [`分析框架的第一步是甚麼？`, `What is the first step of the analytical framework?`, [[`計算比率`, `Compute ratios`], [`收集報表`, `Collect statements`], [`確定目的和背景`, `Set the purpose and context`]], 2, `目的決定需要甚麼資料和工具。`, `The purpose decides which data and tools are needed.`],
    [`收入 800，淨利潤 80，其中 24 來自聯營公司。核心業務的淨利潤率是多少？`, `Revenue is 800 and net income 80, of which 24 comes from an associate. The core net margin is:`, [[`7%`, `7%`], [`10%`, `10%`], [`13%`, `13%`]], 0, `(80 − 24) ÷ 800 = 7%。`, `(80 − 24) ÷ 800 = 7%.`],
    [`某分部佔總資產 25%，佔資本開支 40%。資本配置比率是多少？`, `A segment has 25% of assets and 40% of capex. Its capital allocation ratio is:`, [[`0.63`, `0.63`], [`1.60`, `1.60`], [`0.15`, `0.15`]], 1, `40% ÷ 25% = 1.6。`, `40% ÷ 25% = 1.6.`],
    [`母公司市值 5,000，持有上市聯營公司股份市值 1,400；淨利潤 250，其中 70 來自聯營公司。核心業務的隱含市盈率是多少？`, `A parent is worth 5,000 and holds a listed associate stake worth 1,400. Net income is 250, with 70 from the associate. The core's implied P/E is:`, [[`20.0`, `20.0`], [`14.4`, `14.4`], [`27.8`, `27.8`]], 0, `3,600 ÷ 180 = 20 倍。`, `3,600 ÷ 180 = 20.`],
    [`把已出售但仍承擔虧損的應收帳款 150 計回，債務由 600 變成多少？CFO 怎樣？`, `Bringing back 150 of sold receivables on which the company still bears losses, debt of 600 becomes what, and what happens to CFO?`, [[`450；CFO 上升`, `450; CFO rises`], [`750；CFO 不變`, `750; CFO is unchanged`], [`750；CFO 下降`, `750; CFO falls`]], 2, `所得款項屬融資，不應計入營運現金流。`, `The proceeds are financing, not operating cash.`],
    [`把 LIFO 存貨調整為 FIFO（物價上升），流動比率會怎樣？`, `With rising prices, restating LIFO inventory to FIFO does what to the current ratio?`, [[`下降`, `Lowers it`], [`上升`, `Raises it`], [`不變`, `Leaves it unchanged`]], 1, `加回 LIFO 儲備令存貨增加。`, `Adding back the LIFO reserve raises inventory.`],
    [`ROE 上升完全因為財務槓桿增加。最合適的評價是？`, `ROE rose entirely because leverage increased. The best assessment is:`, [[`改善質素低，風險上升`, `A low-quality gain with more risk`], [`營運效率已經提高`, `Operating efficiency improved`], [`利潤率提高`, `Margins improved`]], 0, `利潤率和周轉率都沒有改善。`, `Neither margin nor turnover improved.`],
    [`營運利潤多年來遠高於付息付稅前營運現金流。這代表甚麼？`, `For years operating profit has far exceeded operating cash flow before interest and tax. This suggests:`, [[`盈利有充足現金支持`, `Earnings are well backed by cash`], [`盈利缺乏現金支持，要查原因`, `Earnings lack cash support: find out why`], [`公司沒有任何債務`, `The company has no debt`]], 1, `可能是營運資金積壓或盈利質素低。`, `Working capital may be building up, or earnings quality may be low.`]
  ],
  terms: [
    [`杜邦分析`, `DuPont analysis`, `把 ROE 拆成利潤率、周轉率和槓桿等部分。`, `Splitting ROE into margin, turnover, leverage and other parts.`],
    [`資本配置比率`, `Capital allocation ratio`, `分部資本開支佔比除以資產佔比。`, `A segment's share of capex divided by its share of assets.`],
    [`常態化盈利`, `Normalised earnings`, `剔除一次性和周期性影響後的盈利。`, `Earnings without one-off and cyclical effects.`],
    [`表外融資`, `Off-balance-sheet financing`, `沒有在資產負債表列為負債的融資。`, `Funding that isn't shown as a liability on the balance sheet.`],
    [`隱含市盈率`, `Implied P/E`, `由拆出部分業務後的市值和利潤計算的市盈率。`, `The P/E of what remains after part of the business is stripped out.`],
    [`LIFO 儲備`, `LIFO reserve`, `FIFO 與 LIFO 存貨金額的差額。`, `The difference between FIFO and LIFO inventory.`]
  ]
});
