/* CFA Level III · Portfolio Management Pathway · LM2 — Active Equity Investing: Strategies (original content) */
IF.addModule({
  id: 'l3xp2',
  intro: [
    `主動經理靠甚麼跑贏？本單元比較基本因素和量化方法，分析由下而上、由上而下、因子、激進投資和統計套利策略，並說明風格分類。`,
    `What do active managers rely on to win? This module compares fundamental and quantitative methods, analyses bottom-up, top-down, factor, activist and statistical arbitrage strategies, and explains style classification.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`基本因素與量化`, `Fundamental versus quantitative`],
      blocks: [
        ['tbl', { head: [[``, ``], [`基本因素`, `Fundamental`], [`量化`, `Quantitative`]], rows: [
          [[`方式`, `Style`], [`主觀判斷、深入研究`, `Judgment, deep research`], [`規則和模型、客觀`, `Rules and models, objective`]],
          [[`資料`, `Information`], [`研究、會見管理層`, `Research, meeting management`], [`大量數據、統計`, `Large data sets, statistics`]],
          [[`重點`, `Focus`], [`少量股票的信心`, `Conviction in a few stocks`], [`大量股票的小優勢`, `A small edge over many stocks`]],
          [[`組合`, `Portfolio`], [`判斷倉位，持續監察`, `Position sizes by judgment, monitored`], [`優化器，定期再平衡`, `Optimiser, rebalanced on schedule`]],
          [[`主要風險`, `Main risk`], [`看錯公司、行為偏差`, `Misjudging firms, behavioural bias`], [`模型失效、數據挖掘、擠擁`, `Model failure, data mining, crowding`]]] }],
        ['p', `<b>建立基本因素策略</b>：訂明範圍和理念 → 初步篩選 → 行業和競爭分析 → 預測 → 估值 → 建構組合並設風險限制 → 監察和沽出紀律。陷阱：確認偏差、過度自信、<b>價值陷阱</b>（便宜但會更便宜）和<b>增長陷阱</b>（好公司但價格過高）。`, `<b>Building a fundamental strategy</b>: define universe and philosophy, screen, analyse industry and competition, forecast, value, construct with risk limits, then monitor with a sell discipline. Pitfalls: confirmation bias, overconfidence, the <b>value trap</b> (cheap and getting cheaper) and the <b>growth trap</b> (a good firm at too high a price).`],
        ['p', `<b>建立量化策略</b>：找出市場機會 → 收集和清理數據 → 回溯測試 → 評估 → 建構組合。量度因子：<b>資訊系數（IC）</b>，即因子分數與其後回報的相關系數。陷阱：<b>倖存者偏差</b>、<b>前視偏差</b>、數據挖掘、忽略交易成本。`, `<b>Building a quantitative strategy</b>: define the opportunity, gather and clean data, backtest, evaluate, construct. Factors are judged by the <b>information coefficient (IC)</b>, the correlation of scores with later returns. Pitfalls: <b>survivorship</b> and <b>look-ahead bias</b>, data mining and ignoring costs.`],
        ['ex', `例子：前視偏差`, `Example: look-ahead bias`, `回測在每年 1 月 1 日使用上年度全年盈利選股，但公司到 3 月才公布。模型用了當時沒有的資料，回報被高估。應以實際公布日期為準。`, `A backtest picks stocks each 1 January using the past year's full earnings, which firms don't publish until March. The model uses data nobody had, so its return is overstated. Use actual release dates.`],
        ['key', `基本因素重深度，量化重廣度。`, `Fundamental goes deep; quantitative goes wide.`]
      ]
    },
    {
      id: 'l2',
      title: [`由下而上、由上而下和因子策略`, `Bottom-up, top-down and factor strategies`],
      blocks: [
        ['ul', [`<b>價值型</b>：相對價值、逆向投資、高質價值、收益型、深度價值、重組和困境、特殊情況（分拆、合併）。`, `<b>增長型</b>：持續增長、高速增長；<b>合理價增長（GARP）</b>常用 PEG（市盈率 ÷ 增長率）。`], [`<b>Value</b>: relative value, contrarian, high-quality value, income, deep value, restructuring and distressed, special situations such as spin-offs and mergers.`, `<b>Growth</b>: consistent or high growth, and <b>growth at a reasonable price (GARP)</b>, often using PEG (P/E ÷ growth rate).`]],
        ['ex', `例子：PEG`, `Example: PEG`, `甲市盈率 24 倍、增長 20%，PEG 1.2；乙市盈率 15 倍、增長 8%，PEG 1.9。GARP 經理較喜歡甲，雖然市盈率較高。但 PEG 沒有反映風險和增長能維持多久。`, `Stock A trades on 24 times earnings with 20% growth, a PEG of 1.2; B on 15 times with 8%, a PEG of 1.9. A GARP manager prefers A despite the higher multiple. PEG ignores risk and how long growth will last.`],
        ['p', `<b>由上而下</b>：先看宏觀，再決定國家、行業、風格、波幅和主題的比重，常用 ETF 和衍生工具。例如主題投資：人口老化、能源轉型；要分辨結構性趨勢與短期熱潮。`, `<b>Top-down</b> managers start with the macro view, then set weights by country, sector, style, volatility and theme, often with ETFs and derivatives. Thematic examples are ageing and the energy transition; the skill is telling structural trends from fads.`],
        ['p', `<b>因子策略</b>：按因子把股票分組，買入最高組、沽空最低組（對沖組合），或只作長倉偏重。常用因子：規模、價值、動量（12 個月減最近 1 個月）、增長、質素（盈利少用應計項目）、非結構化數據（衛星圖片、網上評論）。只作長倉者賺不到沽空部分的回報。`, `<b>Factor strategies</b> rank stocks, buy the top group and short the bottom (the hedged portfolio), or simply tilt long-only. Common factors: size, value, momentum (twelve months less the latest one), growth, quality (few accruals) and unstructured data such as satellite images or online comment. Long-only investors miss the gains from the short side.`],
        ['p', `<b>因子時機</b>：按經濟周期輪換因子，證據有限，交易成本高。`, `<b>Factor timing</b> rotates among factors through the cycle; evidence is limited and costs high.`],
        ['key', `由下而上選公司，由上而下選環境，因子選特徵。`, `Bottom-up picks companies, top-down picks conditions, factors pick characteristics.`]
      ]
    },
    {
      id: 'l3',
      title: [`激進投資、統計套利和風格分類`, `Activism, statistical arbitrage and style`],
      blocks: [
        ['p', `<b>激進投資者</b>買入少數股權（往往 5–10%），推動改變：董事席位、分拆、回購、降低成本、改善管治。目標多是估值低、增長慢、現金多而回報落後的公司。手段：公開信、股東提案、<b>代理權爭奪</b>、訴訟。企業防禦：毒丸、分批改選董事。`, `<b>Activists</b> buy a minority stake, often 5–10%, and press for change: board seats, spin-offs, buybacks, lower costs, better governance. Targets tend to be cheap, slow-growing, cash-rich laggards. Tools: public letters, shareholder proposals, <b>proxy fights</b>, lawsuits. Defences: poison pills, staggered boards.`],
        ['p', `<b>統計套利</b>：利用價格的統計關係，例如<b>配對交易</b>：兩隻高度相關股票的價差偏離平均時，沽貴買平，等待回歸。風險是關係可能永久改變。<b>市場微結構</b>策略利用訂單不平衡，持倉以毫秒計。`, `<b>Statistical arbitrage</b> trades statistical relationships. In <b>pairs trading</b>, when the spread between two related stocks strays from its mean, sell the dear one and buy the cheap one. The risk is that the link has broken for good. <b>Microstructure</b> strategies exploit order imbalances within milliseconds.`],
        ['p', `<b>合併套利</b>：現金收購買入目標；換股收購再沽空收購方。賺取差價，承擔交易失敗的風險。`, `<b>Merger arbitrage</b>: in a cash deal buy the target; in a stock deal also short the acquirer. It earns the spread and bears the risk of a failed deal.`],
        ['h3', `風格分類`, `Style classification`],
        ['ul', [`<b>持倉為本</b>：逐隻股票評分（市值、價值、增長），再加總。準確，但需要持倉；各供應商準則不同。`, `<b>回報為本</b>：以風格指數迴歸。容易，但屬平均值，反映較慢。`, `<b>經理自述</b>：須與以上結果核對。`], [`<b>Holdings-based</b>: score each stock on size, value and growth and add up. Accurate but needs holdings, and providers' rules differ.`, `<b>Returns-based</b>: regress on style indexes. Easy, but an average that lags change.`, `<b>Manager self-identification</b>: check it against the others.`]],
        ['w', 'essay', { s: [`分析師 Hugo 向委員會推介「質素動量」策略。回測 2010–2025 年，每年超額回報 6.2%，每月換手 45%，沒有計入交易成本。股票池是現時指數的成分股。財務數據以財政年度結束日入帳。他試過 60 組參數，選取最好的一組。`, `Analyst Hugo proposes a "quality momentum" strategy. The 2010–2025 backtest shows excess return of 6.2% a year with 45% monthly turnover and no trading costs. The universe is today's index members. Accounting data are dated at fiscal year end. He tried 60 parameter sets and shows the best.`], qs: [
          { q: [`指出三種偏差或缺陷，並各提出改善。`, `Identify three biases or flaws, with a fix for each.`], a: [[`倖存者偏差：股票池只含現存成分股。改用每個時點的歷史成分股。`, `Survivorship bias: the universe holds only current members. Use point-in-time membership.`, 2], [`前視偏差：年結日數據當時未公布。改用公布日期。`, `Look-ahead bias: year-end data weren't yet public. Use release dates.`, 2], [`數據挖掘：從 60 組選最好。以樣本外數據測試，並調整顯著性。`, `Data mining: the best of 60 sets. Test out of sample and adjust significance.`, 2]] },
          { q: [`假設每次單邊交易成本 0.30%，年換手 540%（單邊），估算扣成本後的超額回報。`, `With one-way trading costs of 0.30% and one-way turnover of 540% a year on each side, estimate excess return after costs.`], a: [[`買賣兩邊：5.4 × 2 × 0.30% = 3.24%。`, `Buys and sells: 5.4 × 2 × 0.30% = 3.24%.`, 1], [`6.2 − 3.24 ≈ 3.0%，未計各種偏差。`, `6.2 − 3.24 ≈ 3.0%, before allowing for the biases.`, 1]] }] }],
        ['key', `回測太好，先懷疑偏差。配對交易最怕關係永久改變。`, `When a backtest looks too good, suspect bias. Pairs trading fears a permanent break.`]
      ]
    }
  ],
  quiz: [
    [`在大量股票上利用小優勢，並以優化器建構組合，屬於：`, `Exploiting a small edge over many stocks with an optimiser describes:`, [[`量化方法`, `A quantitative approach`], [`基本因素方法`, `A fundamental approach`], [`激進投資`, `Activist investing`]], 0, `重廣度。`, `It relies on breadth.`],
    [`使用當時尚未公布的盈利數據，屬於：`, `Using earnings not yet published at the time is:`, [[`倖存者偏差`, `Survivorship bias`], [`前視偏差`, `Look-ahead bias`], [`確認偏差`, `Confirmation bias`]], 1, `高估回測回報。`, `It overstates backtested return.`],
    [`市盈率 18 倍，預期增長 12%。PEG 是？`, `P/E is 18 and expected growth 12%. PEG is:`, [[`0.67`, `0.67`], [`2.16`, `2.16`], [`1.50`, `1.50`]], 2, `18 ÷ 12。`, `18 ÷ 12.`],
    [`激進投資者最可能選擇哪類公司？`, `Activists most likely target firms with:`, [[`現金多而估值低`, `Plenty of cash and low value`], [`增長最快`, `The fastest growth`], [`最高市盈率`, `The highest P/E`]], 0, `有改善空間。`, `There is room for improvement.`],
    [`配對交易中，兩股價差遠高於平均。應：`, `In pairs trading the spread is far above its mean. You should:`, [[`買入兩隻`, `Buy both and hold them`], [`沽貴的、買平的`, `Sell the dear, buy the cheap`], [`沽出兩隻`, `Sell both and hold cash`]], 1, `押注價差回歸。`, `It bets on the spread reverting.`],
    [`哪種風格分類需要組合持倉？`, `Which style classification requires holdings?`, [[`回報為本`, `Returns-based`], [`經理自述`, `Self-identification`], [`持倉為本`, `Holdings-based`]], 2, `逐隻股票評分。`, `It scores each stock.`]
  ],
  terms: [
    [`資訊系數`, `Information coefficient (IC)`, `因子分數與其後回報的相關系數。`, `Correlation of factor scores with subsequent returns.`],
    [`價值陷阱`, `Value trap`, `看似便宜但前景持續惡化的股票。`, `A stock that looks cheap but keeps deteriorating.`],
    [`合理價增長`, `Growth at a reasonable price (GARP)`, `兼顧增長和估值的策略。`, `A strategy balancing growth and valuation.`],
    [`配對交易`, `Pairs trading`, `買賣兩隻相關股票的價差。`, `Trading the spread between two related stocks.`],
    [`代理權爭奪`, `Proxy fight`, `爭取其他股東投票支持以取得控制的行動。`, `A contest for other shareholders' votes.`]
  ]
});
