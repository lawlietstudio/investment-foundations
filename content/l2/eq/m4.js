/* CFA Level II · Equities · LM4 — Market-Based Valuation: Price and Enterprise Value Multiples (original content) */
IF.addModule({
  id: 'l2eq4',
  intro: [
    `倍數是最常用的估值工具，亦最容易誤用。本單元說明各種倍數的優劣、怎樣由基本因素得出「合理」倍數，以及怎樣挑選同業、常態化盈利和計算平均倍數。`,
    `Multiples are the most used valuation tools and the easiest to misuse. This module covers the strengths and weaknesses of each, how to derive a "justified" multiple from fundamentals, and how to choose peers, normalise earnings and average multiples.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`價格倍數和常態化盈利`, `Price multiples and normalised earnings`],
      blocks: [
        ['p', `運用倍數有兩種思路。<b>可比公司法</b>以一價定律為基礎：相似資產應有相似價格。<b>預測基本因素法</b>由現金流折現推出合理倍數，直接連繫增長、風險和回報。`, `There are two approaches. The <b>method of comparables</b> rests on the law of one price: similar assets should sell at similar prices. The <b>method of forecasted fundamentals</b> derives a justified multiple from a DCF, tying it to growth, risk and return.`],
        ['tbl', { head: [[`倍數`, `Multiple`], [`優點`, `Strengths`], [`缺點`, `Weaknesses`]], rows: [
          ['P/E', [`盈利是價值的主要來源；最常用`, `Earnings drive value; most widely used`], [`盈利可以是負數、波動，亦易受會計選擇影響`, `Earnings can be negative, volatile and shaped by accounting`]],
          ['P/B', [`帳面值通常為正、較穩定；適合金融公司`, `Book value is usually positive and stable; suits financials`], [`忽略無形資產和人力資本；受通脹和回購影響`, `Ignores intangibles and people; affected by inflation and buybacks`]],
          ['P/S', [`收入永遠為正，較難操縱；適合初創和困境公司`, `Sales are always positive and harder to manipulate; suits start-ups and distressed firms`], [`忽略成本結構和槓桿；收入確認仍可被操控`, `Ignores costs and leverage; revenue recognition can still be abused`]],
          ['P/CF', [`現金流較盈利難操縱`, `Cash flow is harder to manipulate`], [`「盈利加折舊」不等於真正現金流；FCFE 較理想但波動`, `Earnings plus depreciation isn't true cash flow; FCFE is better but volatile`]],
          [[`股息率`, `Dividend yield`], [`股息是回報的一部分，較穩定`, `Part of total return and steady`], [`只是回報一部分；高派息可能犧牲增長`, `Only part of return; high payout may cost growth`]]] }],
        ['h3', `常態化每股盈利`, `Normalising EPS`],
        ['ul', [`<b>核心盈利</b>：剔除一次性項目。`, `<b>歷史平均 EPS</b>：取一個周期的平均，但忽略公司規模的改變。`, `<b>平均 ROE 法</b>：周期平均 ROE × 現時每股帳面值，已反映規模，較可取。`], [`<b>Underlying earnings</b>: strip out one-off items.`, `<b>Average EPS</b>: average over a cycle, but ignores changes in company size.`, `<b>Average ROE</b>: cycle-average ROE × current book value per share, which allows for size and is preferred.`]],
        ['ex', `例子：周期性公司`, `Example: a cyclical company`, `鋼鐵公司去年 EPS 只有 0.60，股價 36，市盈率 60 倍，看來極貴。過去一個周期的平均 ROE 是 14%，每股帳面值 22。常態化 EPS = 3.08，市盈率 11.7 倍。周期低谷的高市盈率，稱為 Molodovsky 效應。`, `A steelmaker earned only $0.60 a share last year; at $36 its P/E of 60 looks extreme. Its average ROE over the cycle is 14% and book value per share $22, so normalised EPS is $3.08 and the P/E 11.7. High P/Es at the bottom of a cycle are called the Molodovsky effect.`],
        ['p', `盈利是負數或接近零時，可以改用<b>盈利收益率</b>（E/P）排序：數值由高至低，代表由便宜至昂貴，負數亦有意義。`, `When earnings are negative or near zero, rank with the <b>earnings yield</b> (E/P): high to low means cheap to dear, and negatives still make sense.`],
        ['key', `周期性公司先把盈利常態化，首選平均 ROE 乘以現時每股帳面值。虧損公司用 E/P 或 P/S。`, `Normalise cyclical earnings first, preferably with average ROE times current book value per share. Use E/P or P/S for loss-makers.`]
      ]
    },
    {
      id: 'l2',
      title: [`由基本因素得出合理倍數`, `Justified multiples from fundamentals`],
      blocks: [
        ['tbl', { head: [[`合理倍數`, `Justified multiple`], [`公式（穩定增長）`, `Formula (constant growth)`], [`最關鍵的因素`, `Key driver`]], rows: [
          [[`預測市盈率`, `Leading P/E`], [`（1 − b）÷（r − g）`, `(1 − b) ÷ (r − g)`], [`增長、風險`, `Growth, risk`]],
          [[`往績市盈率`, `Trailing P/E`], [`（1 − b）（1 + g）÷（r − g）`, `(1 − b)(1 + g) ÷ (r − g)`], [`增長、風險`, `Growth, risk`]],
          [[`市帳率`, `P/B`], [`（ROE − g）÷（r − g）`, `(ROE − g) ÷ (r − g)`], [`ROE`, `ROE`]],
          [[`市銷率`, `P/S`], [`淨利潤率 ×（1 − b）（1 + g）÷（r − g）`, `Net margin × (1 − b)(1 + g) ÷ (r − g)`], [`淨利潤率`, `Net margin`]],
          [[`股息率`, `Dividend yield`], [`（r − g）÷（1 + g）`, `(r − g) ÷ (1 + g)`], [`r − g`, `r − g`]]] }],
        ['ex', `例子：三個合理倍數`, `Example: three justified multiples`, `ROE 12.5%，保留 40%，r = 10%，淨利潤率 8%。g = 5%。預測市盈率 = 0.60 ÷ 0.05 = 12.0；市帳率 = 7.5% ÷ 5% = 1.5；市銷率 = 8% × 0.60 × 1.05 ÷ 0.05 = 1.01。如果市場給予 2.2 倍市帳率，市場可能預期更高的 ROE 或增長，否則便是偏貴。`, `ROE is 12.5%, retention 40%, r = 10% and net margin 8%, so g = 5%. The leading P/E is 0.60 ÷ 0.05 = 12.0, P/B 7.5% ÷ 5% = 1.5 and P/S 8% × 0.60 × 1.05 ÷ 0.05 = 1.01. If the market pays 2.2 times book, it either expects a higher ROE or growth, or the share is dear.`],
        ['w', 'justmult', {}],
        ['h3', `橫截面迴歸`, `Cross-sectional regression`],
        ['p', `以大量股票的市盈率對增長、派息和貝他作迴歸，得出「預測市盈率」。優點是一次過控制多個因素；限制是只反映特定樣本和時間，關係會隨時間改變，而且自變數互相相關（多重共線性）。`, `Regress the P/Es of many stocks on growth, payout and beta to get a "predicted P/E". It controls for several drivers at once, but reflects one sample at one time, the relation shifts over time, and the variables are correlated with one another (multicollinearity).`],
        ['h3', `PEG 比率`, `The PEG ratio`],
        ['p', `PEG = 市盈率 ÷ 盈利增長率（%）。愈低看來愈便宜。但市盈率與增長並非線性關係，PEG 又忽略風險差異和增長持續多久，所以只宜作初步篩選。`, `PEG = P/E ÷ earnings growth in percent; lower looks cheaper. But the link between P/E and growth isn't linear, and PEG ignores differences in risk and how long growth lasts, so use it only as a first screen.`],
        ['key', `增長和 ROE 推高合理倍數，風險壓低。P/B 看 ROE，P/S 看淨利潤率。倍數不同，先問基本因素有沒有不同。`, `Growth and ROE raise justified multiples and risk lowers them. P/B turns on ROE and P/S on margin. When multiples differ, first ask whether fundamentals do.`]
      ]
    },
    {
      id: 'l3',
      title: [`企業價值倍數和同業比較`, `Enterprise value multiples and peer comparison`],
      blocks: [
        ['f', [`企業價值 = 普通股市值 + 優先股 + 債務 + 非控制性權益 − 現金及短期投資`, `Enterprise value = market value of common equity + preferred + debt + non-controlling interest − cash and short-term investments`], `EV 屬於所有資金提供者，所以分母要用付息前的數字，例如 EBITDA`, `EV belongs to all capital providers, so divide by a pre-interest figure such as EBITDA`],
        ['p', `<b>EV/EBITDA</b> 的好處：可以比較不同槓桿的公司；EBITDA 通常為正；適合資本密集、折舊政策不同的行業。缺點：EBITDA 忽略營運資金增加和資本開支；資本開支遠高於折舊的公司，倍數會低得有誤導性。以 FCFF 作分母理論上最好，但較波動。`, `<b>EV/EBITDA</b> compares companies with different leverage, is usually positive, and suits capital-intensive industries with varied depreciation. But EBITDA ignores working capital growth and capex, so a company whose capex far exceeds depreciation looks misleadingly cheap. FCFF is the better denominator in theory but swings more.`],
        ['ex', `例子：槓桿扭曲市盈率`, `Example: leverage distorts the P/E`, `甲公司沒有債務：市值 1,200，EBITDA 150，市盈率 16。乙公司：市值 700，債務 620，現金 20，EBITDA 160，市盈率 10。按市盈率乙便宜得多；但 EV/EBITDA：甲 8.0 倍，乙 (700 + 620 − 20) ÷ 160 = 8.1 倍，兩者其實差不多。`, `Company A has no debt: market value 1,200, EBITDA 150 and a P/E of 16. Company B has market value 700, debt 620, cash 20, EBITDA 160 and a P/E of 10. B looks far cheaper on P/E, but on EV/EBITDA A is 8.0 and B (700 + 620 − 20) ÷ 160 = 8.1: about the same.`],
        ['h3', `用哪種平均？`, `Which average?`],
        ['p', `<b>算術平均</b>受高離群值拉高。<b>調和平均</b>給高倍數較低權重，但對極低值敏感。<b>中位數</b>不受離群值影響。計算組合或指數的整體市盈率，要用<b>加權調和平均</b>。`, `The <b>arithmetic mean</b> is pulled up by high outliers. The <b>harmonic mean</b> gives them less weight but is sensitive to very low values. The <b>median</b> ignores outliers. For the P/E of a portfolio or index, use the <b>weighted harmonic mean</b>.`],
        ['ex', `例子：四個答案`, `Example: different averages`, `三隻股票的市盈率是 10、20 和 40。算術平均 23.3，中位數 20，調和平均 = 3 ÷ (0.10 + 0.05 + 0.025) = 17.1。等權組合的真正市盈率是 17.1。`, `Three stocks have P/Es of 10, 20 and 40. The arithmetic mean is 23.3, the median 20 and the harmonic mean 3 ÷ (0.10 + 0.05 + 0.025) = 17.1. An equally weighted portfolio's true P/E is 17.1.`],
        ['h3', `比較時的注意事項`, `Points to watch`],
        ['ul', [`先選行業、規模、增長和風險相近的同業，再比較。倍數較低但增長較慢或風險較高，不代表低估。`, `跨國比較受會計準則、通脹、利率和風險影響；P/E 和 P/B 受影響較大。`, `以倍數計算終值，所用倍數要配合預測期末的成熟狀況。`, `<b>動力指標</b>：盈利意外（實際減預期）、標準化意外盈利（SUE）和相對強度，反映市場反應的慣性。`], [`Choose peers alike in industry, size, growth and risk first. A lower multiple with slower growth or higher risk isn't undervaluation.`, `Cross-border comparisons are affected by accounting, inflation, rates and risk, most of all P/E and P/B.`, `A terminal value multiple must suit the mature company at the end of the forecast.`, `<b>Momentum indicators</b>: earnings surprise (actual less expected), standardised unexpected earnings (SUE) and relative strength reflect inertia in market reactions.`]],
        ['key', `槓桿不同就用 EV 倍數。分子分母要配對：股權價值配淨利潤，企業價值配 EBITDA。組合市盈率用加權調和平均。`, `Use EV multiples when leverage differs. Match top and bottom: equity value with net income, EV with EBITDA. Use the weighted harmonic mean for a portfolio's P/E.`]
      ]
    }
  ],
  quiz: [
    [`周期平均 ROE 12%，現時每股帳面值 25 元，股價 45 元。常態化市盈率是多少？`, `Cycle-average ROE is 12%, book value per share $25 and the price $45. The normalised P/E is:`, [[`15.0`, `15.0`], [`1.8`, `1.8`], [`3.0`, `3.0`]], 0, `EPS = 3.00；45 ÷ 3 = 15。`, `EPS is 3.00; 45 ÷ 3 = 15.`],
    [`ROE 15%，r = 11%，g = 6%。合理市帳率是多少？`, `ROE is 15%, r = 11% and g = 6%. The justified P/B is:`, [[`1.4`, `1.4`], [`1.8`, `1.8`], [`2.5`, `2.5`]], 1, `(15 − 6) ÷ (11 − 6) = 1.8。`, `(15 − 6) ÷ (11 − 6) = 1.8.`],
    [`市值 900，債務 400，現金 100，EBITDA 150。EV/EBITDA 是多少？`, `Market value is 900, debt 400, cash 100 and EBITDA 150. EV/EBITDA is:`, [[`6.0`, `6.0`], [`9.3`, `9.3`], [`8.0`, `8.0`]], 2, `(900 + 400 − 100) ÷ 150 = 8.0。`, `(900 + 400 − 100) ÷ 150 = 8.0.`],
    [`三隻股票的市盈率是 8、12 和 24。調和平均是多少？`, `Three stocks have P/Es of 8, 12 and 24. The harmonic mean is:`, [[`12.0`, `12.0`], [`14.7`, `14.7`], [`16.0`, `16.0`]], 0, `3 ÷ (1/8 + 1/12 + 1/24) = 12.0。`, `3 ÷ (1/8 + 1/12 + 1/24) = 12.0.`],
    [`比較槓桿差異很大的公司，哪個倍數最合適？`, `Which multiple best compares companies with very different leverage?`, [[`往績市盈率`, `Trailing P/E`], [`EV/EBITDA`, `EV/EBITDA`], [`市帳率（P/B）`, `P/B`]], 1, `分子和分母都是付息前的概念。`, `Both numerator and denominator are before interest.`],
    [`P/S 最關鍵的基本因素是？`, `Which fundamental matters most for P/S?`, [[`資產周轉率`, `Asset turnover`], [`現金比率`, `The cash ratio`], [`淨利潤率`, `Net profit margin`]], 2, `合理 P/S 與淨利潤率成正比。`, `Justified P/S is proportional to net margin.`],
    [`股票甲市盈率 18、增長 9%；乙市盈率 15、增長 5%。按 PEG，哪個較便宜？`, `Stock A has a P/E of 18 and growth of 9%; B a P/E of 15 and growth of 5%. Which is cheaper on PEG?`, [[`甲，PEG 2.0`, `A, with a PEG of 2.0`], [`乙，PEG 3.0`, `B, with a PEG of 3.0`], [`兩者相同`, `They are the same`]], 0, `2.0 低於 3.0；但仍要比較風險和增長持續性。`, `2.0 is below 3.0, though risk and duration of growth still matter.`],
    [`同業中位市盈率是 14 倍，某公司是 11 倍，但增長明顯較慢、風險較高。最合適的結論是？`, `Peers have a median P/E of 14 and a company trades at 11, but it grows much more slowly with more risk. The best conclusion is:`, [[`必定被低估`, `It must be undervalued`], [`折讓可能合理`, `The discount may be justified`], [`必定被高估`, `It must be overvalued`]], 1, `基本因素較差，倍數理應較低。`, `Weaker fundamentals deserve a lower multiple.`]
  ],
  terms: [
    [`合理倍數`, `Justified multiple`, `由公司基本因素推算出的倍數。`, `A multiple derived from a company's fundamentals.`],
    [`Molodovsky 效應`, `Molodovsky effect`, `周期低谷盈利偏低，令市盈率異常偏高。`, `Unusually high P/Es at the bottom of a cycle, when earnings are depressed.`],
    [`企業價值`, `Enterprise value (EV)`, `所有資金提供者的總市值減現金。`, `The market value of all capital less cash.`],
    [`調和平均`, `Harmonic mean`, `倒數平均值的倒數，減低高倍數的影響。`, `The reciprocal of the average of reciprocals; it dampens high multiples.`],
    [`PEG 比率`, `PEG ratio`, `市盈率除以盈利增長率。`, `P/E divided by earnings growth.`],
    [`標準化意外盈利`, `Standardised unexpected earnings (SUE)`, `盈利意外除以過往意外的標準差。`, `The earnings surprise divided by the standard deviation of past surprises.`]
  ]
});
