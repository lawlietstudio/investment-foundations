/* CFA Level III · Portfolio Management Pathway · LM1 — Index-Based Equity Strategies (original content) */
IF.addModule({
  id: 'l3xp1',
  intro: [
    `指數投資並非毫無決定：選哪個指數、怎樣加權、怎樣複製、怎樣控制追蹤誤差，都會影響結果。本單元逐一說明。`,
    `Indexing isn't decision-free. Which index, how it is weighted, how it is replicated and how tracking error is controlled all shape the result. This module covers each.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`選擇指數和因子策略`, `Choosing an index and factor strategies`],
      blocks: [
        ['p', `可投資的指數應<b>規則清晰、透明、可投資</b>。選擇前先決定市場敞口：地區、市值、風格。加權方法各有取態：`, `An investable index should be <b>rules-based, transparent and investable</b>. Decide on market exposure first: region, size, style. Each weighting method carries its own stance:`],
        ['tbl', { head: [[`加權`, `Weighting`], [`特點`, `Features`]], rows: [
          [[`市值（自由流通）`, `Market cap (free float)`], [`容量大、換手低、反映市場；偏重大型股，有動量傾向`, `High capacity, low turnover, mirrors the market; tilts to large caps with a momentum bias`]],
          [[`價格`, `Price`], [`高價股主導；分拆會改變比重`, `Dominated by high-priced shares; splits change weights`]],
          [[`等權`, `Equal`], [`偏向小型股；換手高，容量較低`, `Small-cap tilt; higher turnover, lower capacity`]],
          [[`基本因素`, `Fundamental`], [`按銷售、盈利或股息；有價值傾向`, `By sales, earnings or dividends; a value tilt`]]] }],
        ['f', [`HHI = Σ w<sub>i</sub>²；有效股票數目 = 1 ÷ HHI`, `HHI = Σ w<sub>i</sub>²; effective number of stocks = 1 ÷ HHI`], `量度集中程度`, `Measures concentration`],
        ['ex', `例子：有效股票數目`, `Example: effective number of stocks`, `某指數有 500 隻股票，HHI 是 0.0125，有效數目 = 80：集中程度等同持有 80 隻等權股票。`, `An index holds 500 stocks with an HHI of 0.0125, so the effective number is 80: it is as concentrated as 80 equally weighted stocks.`],
        ['p', `<b>因子策略</b>（聰明貝他）按規則偏重規模、價值、動量、質素、低波幅或股息。與市值指數相比：可望改善回報或風險，但集中於因子、換手較高、費用較貴、因子可長期落後，而且規則公開，容易被他人搶先。`, `<b>Factor-based (smart beta)</b> strategies tilt by rule to size, value, momentum, quality, low volatility or yield. Against cap weighting, they may improve return or risk, but they concentrate on factors, trade more, cost more, can lag for years and, being public, invite front-running.`],
        ['p', `三類目標：<b>回報導向</b>（股息、動量、價值）、<b>風險導向</b>（低波幅、最小方差）、<b>分散導向</b>（等權、最大分散）。`, `They come in three kinds: <b>return-oriented</b> (yield, momentum, value), <b>risk-oriented</b> (low volatility, minimum variance) and <b>diversification-oriented</b> (equal weight, maximum diversification).`],
        ['key', `市值加權換手最低、容量最大。因子策略是以規則執行的主動取態。`, `Cap weighting has least turnover and most capacity. Factor strategies are active views run by rule.`]
      ]
    },
    {
      id: 'l2',
      title: [`怎樣取得敞口和建構組合`, `Getting exposure and building the portfolio`],
      blocks: [
        ['tbl', { head: [[`工具`, `Vehicle`], [`優點`, `Pros`], [`缺點`, `Cons`]], rows: [
          [[`互惠基金`, `Mutual fund`], [`方便、費用低、有規模效益`, `Convenient, cheap, economies of scale`], [`每日只有一個價；其他人贖回帶來成本`, `One price a day; others' redemptions cost you`]],
          [[`ETF`, `ETF`], [`即日買賣、可沽空、稅務效率高`, `Trades all day, can be shorted, tax-efficient`], [`買賣差價、折讓、佣金`, `Spreads, discounts, commissions`]],
          [[`期貨`, `Futures`], [`成本低、快、可用槓桿`, `Cheap, fast, can be leveraged`], [`轉倉成本、基差風險、保證金`, `Roll cost, basis risk, margin`]],
          [[`股票掉期`, `Equity swap`], [`可度身訂造，涵蓋難以進入的市場`, `Tailored; reaches awkward markets`], [`對手風險、場外、難以提前終止`, `Counterparty risk, OTC, hard to exit early`]],
          [[`獨立戶口`, `Separate account`], [`完全控制和客製`, `Full control and tailoring`], [`需要規模和營運能力`, `Needs scale and operations`]]] }],
        ['h3', `三種建構方法`, `Three ways to build`],
        ['ul', [`<b>完全複製</b>：按指數比重持有全部成分股。追蹤最貼，適合流動性高、成分股不多的指數；成分股太多時，小型股交易成本反而增加追蹤誤差。`, `<b>分層抽樣</b>：按市值、行業、風格分格，每格選代表股票。適合成分股多或流動性低的指數。`, `<b>優化</b>：以因子模型令追蹤風險最低。考慮股票之間的相關性，但依賴模型和歷史數據，需要經常更新。`], [`<b>Full replication</b>: hold every stock at index weight. It tracks best for liquid indexes with few names; with too many, costs in small stocks start to raise tracking error.`, `<b>Stratified sampling</b>: divide by size, sector and style and pick representatives from each cell. Good for large or illiquid indexes.`, `<b>Optimisation</b>: use a factor model to minimise tracking risk. It allows for correlations but relies on models and past data and needs updating.`]],
        ['ex', `例子：選哪種方法？`, `Example: which method?`, `歐洲大型股指數 50 隻，流動性高：完全複製。全球小型股指數 4,000 隻：抽樣或優化，先以完全複製持有最大的股票，再抽樣小型股（混合方法）。`, `For a European large-cap index of 50 liquid names, replicate fully. For a global small-cap index of 4,000, sample or optimise, perhaps fully replicating the largest names and sampling the rest: a blended approach.`],
        ['key', `成分股少而流動，完全複製；多而不流動，抽樣或優化。`, `Few and liquid: replicate. Many and illiquid: sample or optimise.`]
      ]
    },
    {
      id: 'l3',
      title: [`追蹤誤差、回報和風險來源`, `Tracking error and sources of return and risk`],
      blocks: [
        ['p', `<b>追蹤誤差</b>是主動回報的標準差；<b>超額回報</b>是差距本身。成因：費用和佣金、持股數目、<b>現金拖累</b>、成分股變動、稅務、即日交易價與收市價不同。`, `<b>Tracking error</b> is the standard deviation of active return; <b>excess return</b> is the gap itself. Causes: fees and commissions, number of holdings, <b>cash drag</b>, index changes, tax, and trading during the day at prices other than the close.`],
        ['ex', `例子：現金拖累`, `Example: cash drag`, `基金持有 2% 現金，現金回報 3%，指數升 15%。拖累 = 2% ×（3 − 15）= −0.24%。市場下跌時現金反而有利，但同樣造成追蹤誤差。以指數期貨把現金股票化，可減少問題。`, `A fund holds 2% cash earning 3% while the index returns 15%. Drag = 2% × (3 − 15) = −0.24%. In a falling market cash helps, but still adds tracking error. Equitising it with index futures reduces the problem.`],
        ['p', `<b>控制方法</b>：減少現金、以期貨補倉、對沖資金流入流出、在收市時交易、成分股變動分階段執行、證券借出以抵銷費用。`, `<b>Controls</b>: hold less cash, equitise with futures, cross flows, trade at the close, phase in index changes, and lend securities to offset fees.`],
        ['p', `<b>回報來源</b>：價格、股息、證券借出收入，以及抽樣或優化帶來的偏差。以<b>歸因</b>找出差距。<b>風險來源</b>：市場和因子風險為主；借出證券有對手和再投資風險。指數經理亦應投票和與管理層溝通，因為不能沽出。`, `<b>Return</b> comes from price, dividends, securities lending and deviations from sampling or optimisation; <b>attribution</b> explains the gap. <b>Risk</b> is mostly market and factor risk; lending adds counterparty and reinvestment risk. Index managers should also vote and engage, as they can't sell.`],
        ['w', 'essay', { s: [`Lindqvist 基金會想投資全球小型股，指數有 3,800 隻股票，很多流動性低。候選基金 A 完全複製，年費 0.12%，過去一年落後指數 0.62%，追蹤誤差 0.55%。基金 B 以分層抽樣持有 900 隻，年費 0.15%，落後 0.21%，追蹤誤差 0.40%。兩者借出證券收入均為 0.05%。`, `The Lindqvist Foundation wants global small caps; the index has 3,800 stocks, many illiquid. Fund A fully replicates, charges 0.12%, and lagged by 0.62% last year with a tracking error of 0.55%. Fund B holds 900 stocks by stratified sampling, charges 0.15%, and lagged by 0.21% with a tracking error of 0.40%. Both earn 0.05% from securities lending.`], qs: [
          { q: [`解釋為何費用較低的 A 反而落後較多。`, `Explain why A, with the lower fee, lagged by more.`], a: [[`扣除淨費用（0.12 − 0.05 = 0.07%）後，A 仍有約 0.55% 差距。`, `After net fees of 0.07% (0.12 − 0.05), A still has a gap of about 0.55%.`, 2], [`完全複製要買賣大量低流動性股票，差價、市場衝擊和成分股變動成本高。`, `Full replication trades many illiquid stocks, with high spreads, impact and index-change costs.`, 2]] },
          { q: [`建議選擇哪一隻並說明一項取捨。`, `Recommend a fund and state one trade-off.`], a: [[`選 B：總成本和追蹤誤差均較低。`, `Choose B: lower total cost and tracking error.`, 1], [`取捨：抽樣沒有考慮分格之間的相關性，某些時期可能偏離較大。`, `Trade-off: sampling ignores correlation between cells and may deviate more at times.`, 1]] }] }],
        ['key', `落後不等於追蹤誤差大：穩定落後 0.1% 的基金，追蹤誤差可以接近零。`, `Lagging isn't the same as tracking error: a steady 0.1% lag gives almost none.`]
      ]
    }
  ],
  quiz: [
    [`四隻股票比重各 25%。有效股票數目是？`, `Four stocks have weights of 25% each. The effective number of stocks is:`, [[`1`, `1`], [`2`, `2`], [`4`, `4`]], 2, `HHI = 0.25。`, `HHI is 0.25.`],
    [`哪種加權換手率最低？`, `Which weighting has the lowest turnover?`, [[`市值加權`, `Market-cap weighting`], [`等權`, `Equal weighting`], [`基本因素加權`, `Fundamental weighting`]], 0, `比重隨價格自動調整。`, `Weights adjust with price by themselves.`],
    [`追蹤一個 5,000 隻、多為低流動性股票的指數，最不適合的方法是：`, `To track an index of 5,000 mostly illiquid stocks, the least suitable method is:`, [[`分層抽樣`, `Stratified sampling`], [`完全複製`, `Full replication`], [`優化`, `Optimisation`]], 1, `交易成本太高。`, `Trading costs would be too high.`],
    [`現金 3%，現金回報 2%，指數回報 12%。現金拖累約？`, `Cash is 3% and earns 2% while the index returns 12%. Cash drag is about:`, [[`−0.30%`, `−0.30%`], [`−0.36%`, `−0.36%`], [`−1.00%`, `−1.00%`]], 0, `3% × (2 − 12)。`, `3% × (2 − 12).`],
    [`最小方差指數屬於哪一類因子策略？`, `A minimum-variance index is which kind of factor strategy?`, [[`回報導向`, `Return-oriented`], [`風險導向`, `Risk-oriented`], [`分散導向`, `Diversification-oriented`]], 1, `目標是降低波幅。`, `It aims to reduce volatility.`],
    [`優化方法較分層抽樣優勝之處是：`, `The advantage of optimisation over stratified sampling is that it:`, [[`不需要歷史數據`, `Needs no past data`], [`必定沒有追蹤誤差`, `Removes tracking error`], [`考慮股票之間的共變異`, `Allows for covariances`]], 2, `但依賴模型。`, `It does rely on a model.`]
  ],
  terms: [
    [`追蹤誤差`, `Tracking error`, `組合與基準回報差距的標準差。`, `Standard deviation of return differences from the benchmark.`],
    [`有效股票數目`, `Effective number of stocks`, `HHI 的倒數，反映集中程度。`, `The inverse of the HHI, showing concentration.`],
    [`分層抽樣`, `Stratified sampling`, `按特徵分格，選取代表證券。`, `Picking representative securities from cells of characteristics.`],
    [`現金拖累`, `Cash drag`, `持有現金令組合偏離指數回報。`, `Return shortfall from holding cash.`],
    [`聰明貝他`, `Smart beta`, `以規則偏重因子的指數策略。`, `Rules-based index strategies tilted to factors.`]
  ]
});
