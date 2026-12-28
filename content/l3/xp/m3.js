/* CFA Level III · Portfolio Management Pathway · LM3 — Active Equity Investing: Portfolio Construction (original content) */
IF.addModule({
  id: 'l3xp3',
  intro: [
    `有好的看法，還要懂得把它變成組合。本單元說明主動回報的來源、主動份額和主動風險、風險預算、規模限制，以及長短倉結構。`,
    `Good ideas still have to become a portfolio. This module covers the sources of active return, Active Share and active risk, risk budgeting, the limits of size, and long/short structures.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`建構方法、主動份額和主動風險`, `Approaches, Active Share and active risk`],
      blocks: [
        ['f', [`主動回報 = Σ（因子敞口差 × 因子回報）+ 阿爾法 + 運氣`, `Active return = Σ (exposure differences × factor returns) + alpha + luck`], `三個組成部分：獎勵因子的敞口、阿爾法技能、倉位大小`, `Three building blocks: exposure to rewarded factors, alpha skill and position sizing`],
        ['p', `建構方法有兩個向度：<b>系統性／主觀</b>，以及<b>由上而下／由下而上</b>。系統性方法持股較多、特定風險較低；主觀方法較集中。`, `Approaches differ on two axes: <b>systematic or discretionary</b>, and <b>top-down or bottom-up</b>. Systematic portfolios hold more names with little idiosyncratic risk; discretionary ones are more concentrated.`],
        ['f', [`主動份額 = ½ Σ |w<sub>P,i</sub> − w<sub>B,i</sub>|`, `Active Share = ½ Σ |w<sub>P,i</sub> − w<sub>B,i</sub>|`], `0% 與基準相同；100% 完全不同`, `0% is identical to the benchmark; 100% shares nothing`],
        ['ex', `例子：主動份額`, `Example: Active Share`, `基準：甲 40%、乙 35%、丙 25%。組合：甲 55%、乙 45%、丙 0%。差距：15、10、−25，絕對值合計 50，主動份額 25%。`, `Benchmark: A 40%, B 35%, C 25%. Portfolio: A 55%, B 45%, C 0%. Differences of 15, 10 and −25 sum to 50 in absolute terms, so Active Share is 25%.`],
        ['p', `<b>主動風險</b>（追蹤誤差）受相關性和波幅影響，主動份額則不受。兩者配合可看出風格：`, `<b>Active risk</b> (tracking error) depends on correlations and volatility; Active Share doesn't. Together they reveal style:`],
        ['tbl', { head: [[``, ``], [`主動風險低`, `Low active risk`], [`主動風險高`, `High active risk`]], rows: [
          [[`主動份額高`, `High Active Share`], [`分散的選股者（中和因子）`, `Diversified stock picker, factor neutral`], [`集中的選股者`, `Concentrated stock picker`]],
          [[`主動份額低`, `Low Active Share`], [`暗中跟隨指數（closet indexer）`, `Closet indexer`], [`行業或因子輪換`, `Sector or factor rotator`]]] }],
        ['key', `主動份額低但收主動費用，要懷疑是暗中跟指數。`, `Low Active Share with active fees suggests closet indexing.`]
      ]
    },
    {
      id: 'l2',
      title: [`風險預算、限制和規模`, `Risk budgeting, limits and size`],
      blocks: [
        ['p', `<b>風險預算</b>三步：選定風險量度（絕對：波幅；相對：主動風險）；了解各倉位怎樣貢獻風險；按目標分配。`, `<b>Risk budgeting</b> has three steps: choose the measure (volatility if absolute, active risk if relative), see how each position adds risk, and allocate towards a target.`],
        ['f', [`資產 i 對方差的貢獻 = w<sub>i</sub> × Σ<sub>j</sub> w<sub>j</sub> × Cov<sub>ij</sub>`, `Contribution of asset i to variance = w<sub>i</sub> × Σ<sub>j</sub> w<sub>j</sub> × Cov<sub>ij</sub>`], `各貢獻相加等於組合方差；把比重換成主動比重即得主動方差`, `Contributions sum to portfolio variance; use active weights for active variance`],
        ['ex', `例子：四成資金，六成風險`, `Example: 40% of money, 60% of risk`, `甲 40%、波幅 20%；乙 60%、波幅 10%；相關系數 0.3。甲的貢獻 = 0.4 ×（0.4 × 400 + 0.6 × 60）= 78.4；乙 = 0.6 ×（0.6 × 100 + 0.4 × 60）= 50.4；總方差 128.8（波幅 11.3%）。甲佔 60.9%。`, `A is 40% with volatility of 20%; B is 60% with 10%; correlation 0.3. A contributes 0.4 × (0.4 × 400 + 0.6 × 60) = 78.4; B 0.6 × (0.6 × 100 + 0.4 × 60) = 50.4; total variance 128.8, or 11.3% volatility. A supplies 60.9%.`],
        ['w', 'rcontrib', {}],
        ['p', `<b>限制</b>：<b>啟發式</b>（單一股票不超過 5%、行業 ±10%）和<b>正式</b>（波幅、主動風險、偏度、回撤、VaR、CVaR、增量 VaR、邊際 VaR）。限制太嚴會妨礙表達看法；在壓力時強制減倉，可能在低位沽出。`, `<b>Limits</b> may be <b>heuristic</b> (no stock above 5%, sectors within 10%) or <b>formal</b> (volatility, active risk, skewness, drawdown, VaR, CVaR, incremental and marginal VaR). Limits that are too tight stop views being expressed, and forced cuts under stress may sell at the bottom.`],
        ['p', `<b>隱含成本</b>隨資產規模、倉位和換手上升，隨流動性和市值下降。小型股、高換手策略的<b>容量</b>最低。例子：基金 20 億元，想持有 2% 於每日成交 1,000 萬元的股票：需要買入 4,000 萬元，若只佔成交一成，要 40 日。`, `<b>Implicit costs</b> rise with assets, position size and turnover, and fall with liquidity and market cap. Small-cap, high-turnover strategies have least <b>capacity</b>. A $2 billion fund wanting 2% in a stock trading $10 million a day must buy $40 million; at a tenth of volume that takes 40 days.`],
        ['key', `先看倉位佔多少風險，不是佔多少資金。規模愈大，愈難靠小型股。`, `Ask how much risk a position takes, not how much money. The larger the fund, the less small caps can help.`]
      ]
    },
    {
      id: 'l3',
      title: [`組合效率和長短倉結構`, `Efficiency and long/short structures`],
      blocks: [
        ['p', `<b>結構良好的組合</b>：風險來源與經理的看法和長處一致；沒有多餘風險；以最少資金和成本達到目標敞口。如兩個組合的因子敞口相同，絕對波幅或主動風險較低者較有效率。`, `A <b>well-constructed portfolio</b> takes risk where the manager has a view and skill, carries none it doesn't need, and gets there with least cost. Of two portfolios with the same factor exposure, the one with lower volatility or active risk is more efficient.`],
        ['tbl', { head: [[`結構`, `Structure`], [`長／短`, `Long / short`], [`特點`, `Features`]], rows: [
          [[`只作長倉`, `Long-only`], '100 / 0', [`賺市場溢價、容量大、簡單；負面看法最多只能不持有`, `Earns the market premium, large capacity, simple; a negative view can only mean zero weight`]],
          [[`長倉擴展（130/30）`, `Long extension (130/30)`], '130 / 30', [`淨敞口 100%；較能表達負面看法；要付借股和融資成本`, `Net 100%; better use of negative views; pays borrowing and financing costs`]],
          [[`長短倉`, `Long/short`], [`不定`, `Varies`], [`淨敞口靈活，回報視乎市場和選股`, `Flexible net exposure; market and selection drive return`]],
          [[`市場中性`, `Market neutral`], '100 / 100', [`貝他為零；回報是阿爾法加現金利率；相關性低`, `Zero beta; return is alpha plus cash; low correlation`]],
          [[`股票化市場中性`, `Equitised market neutral`], [`100 / 100 + 期貨`, `100 / 100 + futures`], [`加入指數期貨，重新取得市場敞口`, `Adds index futures to restore market exposure`]]] }],
        ['p', `<b>沽空的風險</b>：損失沒有上限；<b>挾空</b>；借股費上升或被收回；槓桿放大錯誤；短倉升值時佔組合比重增加，與長倉相反。`, `<b>Risks of shorting</b>: unlimited loss; <b>short squeezes</b>; rising loan fees or recall; leverage magnifying mistakes; and a losing short grows as a share of the portfolio, unlike a losing long.`],
        ['w', 'fundlaw', {}],
        ['w', 'essay', { s: [`三位經理的基準相同。經理 X：主動份額 88%，主動風險 3.1%，120 隻股票，行業比重與基準一致。經理 Y：主動份額 24%，主動風險 1.0%，費用 0.90%。經理 Z：主動份額 35%，主動風險 6.5%，主要以行業 ETF 投資。`, `Three managers share a benchmark. X has Active Share of 88%, active risk of 3.1%, 120 stocks and benchmark sector weights. Y has Active Share of 24%, active risk of 1.0% and a 0.90% fee. Z has Active Share of 35%, active risk of 6.5% and invests mainly through sector ETFs.`], qs: [
          { q: [`分別判斷三位經理的投資風格並說明理由。`, `Identify each manager's style, with reasons.`], a: [[`X：分散的選股者；主動份額高，但因子中和，主動風險適中。`, `X: a diversified stock picker; high Active Share but factor neutral with moderate active risk.`, 2], [`Y：暗中跟指數；兩項都低，卻收主動費用。`, `Y: a closet indexer; both low, yet it charges active fees.`, 2], [`Z：行業輪換；主動份額不高，但集中於系統性因子，主動風險高。`, `Z: a sector rotator; modest Active Share, but concentrated systematic bets give high active risk.`, 2]] },
          { q: [`X 考慮改為 130/30。說明一項好處和一項新增風險。`, `X considers moving to 130/30. State one benefit and one added risk.`], a: [[`好處：可充分表達負面看法，轉移系數提高，毋須改變 100% 淨敞口。`, `Benefit: negative views can be fully expressed, raising the transfer coefficient while net exposure stays 100%.`, 2], [`風險：挾空、借股成本或槓桿放大虧損。`, `Risk: short squeezes, borrowing costs or losses magnified by leverage.`, 1]] }] }],
        ['key', `130/30 的淨敞口仍是 100%，總敞口 160%。`, `A 130/30 fund still has 100% net exposure, with 160% gross.`]
      ]
    }
  ],
  quiz: [
    [`組合與基準比重差距：+8%、+4%、−12%。主動份額是？`, `Weight differences from the benchmark are +8%, +4% and −12%. Active Share is:`, [[`12%`, `12%`], [`24%`, `24%`], [`0%`, `0%`]], 0, `24 ÷ 2。`, `24 ÷ 2.`],
    [`主動份額低、主動風險高，最可能是：`, `Low Active Share with high active risk most likely means:`, [[`暗中跟指數`, `A closet indexer`], [`行業輪換經理`, `A sector rotator`], [`分散的選股者`, `A diversified stock picker`]], 1, `集中於系統性因子。`, `Bets are on systematic factors.`],
    [`130/30 基金的總敞口是？`, `The gross exposure of a 130/30 fund is:`, [[`100%`, `100%`], [`130%`, `130%`], [`160%`, `160%`]], 2, `130 + 30。`, `130 + 30.`],
    [`哪種策略的容量最低？`, `Which strategy has the least capacity?`, [[`高換手小型股`, `High-turnover small caps`], [`低換手大型股`, `Low-turnover large caps`], [`市值加權指數`, `A cap-weighted index`]], 0, `市場衝擊最大。`, `Its market impact is greatest.`],
    [`市場中性組合的預期回報主要來自：`, `Expected return on a market-neutral portfolio comes mainly from:`, [[`市場風險溢價`, `The equity risk premium`], [`阿爾法加現金利率`, `Alpha plus the cash rate`], [`股息增長`, `Dividend growth`]], 1, `貝他約為零。`, `Beta is about zero.`],
    [`沽空的股票升價後，它佔組合的比重：`, `When a shorted stock rises, its weight in the portfolio:`, [[`下降`, `Falls`], [`不變`, `Stays the same`], [`上升`, `Rises`]], 2, `虧損倉位自動擴大。`, `The losing position grows by itself.`]
  ],
  terms: [
    [`主動份額`, `Active Share`, `組合與基準比重不同的程度。`, `The degree to which holdings differ from the benchmark.`],
    [`主動風險`, `Active risk`, `主動回報的標準差。`, `The standard deviation of active return.`],
    [`暗中跟指數`, `Closet indexing`, `收取主動費用但貼近指數。`, `Charging active fees while hugging the index.`],
    [`長倉擴展`, `Long extension`, `如 130/30，以沽空資金增加長倉。`, `Such as 130/30: short sales fund extra longs.`],
    [`挾空`, `Short squeeze`, `股價急升迫使沽空者買回。`, `A price jump forcing shorts to buy back.`],
    [`策略容量`, `Capacity`, `在不損害回報下可管理的最大規模。`, `The most a strategy can hold without hurting returns.`]
  ]
});
