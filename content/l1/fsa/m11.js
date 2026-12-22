/* CFA Level I · Financial Statement Analysis · LM11 — Financial Analysis Techniques (original content) */
IF.addModule({
  id: 'fsa11',
  intro: [
    `比率和共同比報表把財務報表的數字轉化為可以比較的指標。本單元介紹分析工具和它們的局限，再按營運效率、流動性、償債能力和盈利能力四類整理主要比率，最後以杜邦分析拆解股本回報率，並介紹估值比率和可持續增長率。`,
    `Ratios and common-size statements turn financial statement figures into comparable measures. This module introduces the analytical tools and their limits, organises the main ratios into activity, liquidity, solvency and profitability, and finishes by breaking down return on equity with DuPont analysis and introducing valuation ratios and the sustainable growth rate.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`分析工具和局限`, `Analytical tools and their limits`],
      blocks: [
        ['ul', [`<b>比率分析</b>：以兩個數字的比例顯示公司的表現和狀況。`,
                `<b>縱向共同比分析</b>：把損益表項目以收入的百分比、資產負債表項目以總資產的百分比表示。`,
                `<b>橫向共同比分析</b>：把每個項目以基準年份的百分比表示，顯示增長趨勢。`,
                `<b>趨勢分析和圖表</b>：顯示指標隨時間的變化。`,
                `<b>迴歸分析</b>：找出變數之間的關係，例如銷售與經濟增長的關係。`],
               [`<b>Ratio analysis</b>: relating two figures to show performance and position.`,
                `<b>Vertical common-size analysis</b>: income statement items as a percentage of revenue, balance sheet items as a percentage of total assets.`,
                `<b>Horizontal common-size analysis</b>: each item as a percentage of a base year, showing growth trends.`,
                `<b>Trend analysis and charts</b>: showing how measures change over time.`,
                `<b>Regression analysis</b>: finding relationships between variables, such as sales and economic growth.`]],
        ['p', `比較有兩種：橫截面比較（cross-sectional），即與同一時期的同業比較；時間序列比較（time-series），即與公司自己的過往數字比較。單一比率本身很難說好或壞，要放在行業、策略和經濟環境中解讀。`,
              `Comparisons come in two kinds: cross-sectional, against peers in the same period, and time-series, against the company's own history. A single ratio is rarely good or bad in itself; it must be read in light of the industry, the strategy and the economy.`],
        ['ex', `例子：橫向共同比分析`, `Example: horizontal common-size analysis`,
              `一間公司三年的收入是 800、880 和 1,000，經營開支是 600、690 和 820。以第一年為 100%，收入是 100%、110% 和 125%，經營開支是 100%、115% 和 137%。開支增長快於收入，經營利潤率正在收窄，值得查看原因。`,
              `A company's revenue over three years was 800, 880 and 1,000, and operating expenses 600, 690 and 820. With year one as 100%, revenue is 100%, 110% and 125%, and expenses 100%, 115% and 137%. Costs are outgrowing revenue and the operating margin is narrowing, which is worth investigating.`],
        ['h3', `比率分析的局限`, `Limits of ratio analysis`],
        ['ul', [`公司採用不同的會計方法和估計，例如存貨成本方法、折舊年期，以及 IFRS 與 US GAAP 的分別，比較前要先調整。`,
                `業務多元化的公司很難找到合適的同業，要配合分部資料分析。`,
                `比率之間可能互相矛盾，例如流動比率高但存貨周轉慢。`,
                `資產負債表只反映年結日的情況，可能受季節性和粉飾櫥窗影響。`,
                `通脹會令以歷史成本計量的資產偏低，令資產回報率看來偏高。`],
               [`Companies use different methods and estimates, such as inventory cost methods, depreciation lives and IFRS versus US GAAP, so adjust before comparing.`,
                `Diversified companies are hard to match with peers; use segment data.`,
                `Ratios can point in different directions, such as a high current ratio with slow inventory turnover.`,
                `The balance sheet shows a single day, which seasonality and window dressing can distort.`,
                `Inflation leaves historical-cost assets understated, making returns on assets look high.`]],
        ['key', `工具包括比率、縱向和橫向共同比分析、趨勢圖表和迴歸。比較分為橫截面和時間序列兩種。比率的局限包括會計方法不同、多元化業務、比率互相矛盾、年結日的偏差和通脹。`,
                `The tools are ratios, vertical and horizontal common-size analysis, trend charts and regression, with cross-sectional and time-series comparisons. Limits include different accounting methods, diversified businesses, conflicting ratios, year-end distortions and inflation.`]
      ]
    },
    {
      id: 'l2',
      title: [`營運效率和流動性比率`, `Activity and liquidity ratios`],
      blocks: [
        ['tbl', {
          head: [[`營運效率比率`, `Activity ratio`], [`公式`, `Formula`]],
          rows: [
            [[`存貨周轉率`, `Inventory turnover`], [`銷貨成本 ÷ 平均存貨`, `Cost of goods sold ÷ average inventory`]],
            [[`存貨周轉日數`, `Days of inventory on hand`], [`365 ÷ 存貨周轉率`, `365 ÷ inventory turnover`]],
            [[`應收帳款周轉率`, `Receivables turnover`], [`收入 ÷ 平均應收帳款`, `Revenue ÷ average receivables`]],
            [[`應收帳款日數`, `Days of sales outstanding`], [`365 ÷ 應收帳款周轉率`, `365 ÷ receivables turnover`]],
            [[`應付帳款周轉率`, `Payables turnover`], [`採購額 ÷ 平均應付帳款`, `Purchases ÷ average payables`]],
            [[`應付帳款日數`, `Number of days of payables`], [`365 ÷ 應付帳款周轉率`, `365 ÷ payables turnover`]],
            [[`營運資金周轉率`, `Working capital turnover`], [`收入 ÷ 平均營運資金`, `Revenue ÷ average working capital`]],
            [[`固定資產周轉率`, `Fixed asset turnover`], [`收入 ÷ 平均固定資產淨值`, `Revenue ÷ average net fixed assets`]],
            [[`總資產周轉率`, `Total asset turnover`], [`收入 ÷ 平均總資產`, `Revenue ÷ average total assets`]]
          ]
        }],
        ['p', `營運效率比率量度公司運用資產的效率。採購額可以用「銷貨成本 + 期末存貨 − 期初存貨」估計。應收帳款日數比信貸期長很多，可能代表收款困難；應付帳款日數很長，可能代表公司善用供應商的信貸，也可能代表付款有困難。`,
              `Activity ratios measure how efficiently a company uses its assets. Purchases can be estimated as cost of goods sold + ending inventory − beginning inventory. DSO well beyond the credit terms may signal collection problems; very long payables days may mean the company uses supplier credit well, or that it is struggling to pay.`],
        ['tbl', {
          head: [[`流動性比率`, `Liquidity ratio`], [`公式`, `Formula`]],
          rows: [
            [[`流動比率`, `Current ratio`], [`流動資產 ÷ 流動負債`, `Current assets ÷ current liabilities`]],
            [[`速動比率`, `Quick ratio`], [`(現金 + 短期投資 + 應收帳款) ÷ 流動負債`, `(Cash + short-term investments + receivables) ÷ current liabilities`]],
            [[`現金比率`, `Cash ratio`], [`(現金 + 短期投資) ÷ 流動負債`, `(Cash + short-term investments) ÷ current liabilities`]],
            [[`防禦期間比率`, `Defensive interval ratio`], [`(現金 + 短期投資 + 應收帳款) ÷ 每日現金開支`, `(Cash + short-term investments + receivables) ÷ daily cash expenditures`]],
            [[`現金轉換週期`, `Cash conversion cycle`], [`存貨周轉日數 + 應收帳款日數 − 應付帳款日數`, `DOH + DSO − number of days of payables`]]
          ]
        }],
        ['p', `防禦期間比率顯示公司在沒有任何現金收入的情況下，可以靠現有的流動資產支付多少日的開支。下面的計算器由一組報表數字計算四類主要比率。`,
              `The defensive interval ratio shows how many days the company could pay its expenses from liquid assets with no cash coming in. The calculator below works out the four main groups of ratios from one set of statement figures.`],
        ['w', 'fsratio', { rev: 5000, cogs: 3000, ebit: 800, int: 100, ni: 520, ar: 600, inv: 500, ap: 400, ca: 1600, cl: 1000, cash: 500, debt: 1500, ta: 4000, eq: 2000 }],
        ['key', `營運效率比率包括存貨、應收帳款、應付帳款、營運資金、固定資產和總資產的周轉率；流動性比率包括流動、速動、現金和防禦期間比率，以及現金轉換週期。`,
                `Activity ratios cover inventory, receivables, payables, working capital, fixed asset and total asset turnover; liquidity ratios cover the current, quick, cash and defensive interval ratios and the cash conversion cycle.`]
      ]
    },
    {
      id: 'l3',
      title: [`償債能力和盈利能力比率`, `Solvency and profitability ratios`],
      blocks: [
        ['tbl', {
          head: [[`償債能力比率`, `Solvency ratio`], [`公式`, `Formula`]],
          rows: [
            [[`債務對資產比率`, `Debt-to-assets`], [`總債務 ÷ 總資產`, `Total debt ÷ total assets`]],
            [[`債務對資本比率`, `Debt-to-capital`], [`總債務 ÷ (總債務 + 股東權益)`, `Total debt ÷ (total debt + equity)`]],
            [[`債務對股本比率`, `Debt-to-equity`], [`總債務 ÷ 股東權益`, `Total debt ÷ equity`]],
            [[`財務槓桿比率`, `Financial leverage`], [`平均總資產 ÷ 平均股東權益`, `Average total assets ÷ average equity`]],
            [[`債務對 EBITDA`, `Debt-to-EBITDA`], [`總債務 ÷ EBITDA`, `Total debt ÷ EBITDA`]],
            [[`利息覆蓋率`, `Interest coverage`], [`EBIT ÷ 利息開支`, `EBIT ÷ interest expense`]],
            [[`固定費用覆蓋率`, `Fixed charge coverage`], [`(EBIT + 租賃付款) ÷ (利息 + 租賃付款)`, `(EBIT + lease payments) ÷ (interest + lease payments)`]]
          ]
        }],
        ['p', `償債能力比率量度公司履行長期責任的能力。槓桿比率越高、覆蓋率越低，財務風險越大。債權人和信用評級機構特別重視債務對 EBITDA 和覆蓋率。`,
              `Solvency ratios measure the ability to meet long-term obligations. Higher leverage and lower coverage mean more financial risk. Lenders and rating agencies pay particular attention to debt-to-EBITDA and coverage.`],
        ['tbl', {
          head: [[`盈利能力比率`, `Profitability ratio`], [`公式`, `Formula`]],
          rows: [
            [[`毛利率`, `Gross profit margin`], [`毛利 ÷ 收入`, `Gross profit ÷ revenue`]],
            [[`經營利潤率`, `Operating profit margin`], [`經營利潤 ÷ 收入`, `Operating profit ÷ revenue`]],
            [[`稅前利潤率`, `Pretax margin`], [`稅前利潤 ÷ 收入`, `EBT ÷ revenue`]],
            [[`淨利潤率`, `Net profit margin`], [`淨利潤 ÷ 收入`, `Net income ÷ revenue`]],
            [[`資產回報率`, `Return on assets (ROA)`], [`淨利潤 ÷ 平均總資產`, `Net income ÷ average total assets`]],
            [[`經營資產回報率`, `Operating ROA`], [`經營利潤 ÷ 平均總資產`, `Operating income ÷ average total assets`]],
            [[`總資本回報率`, `Return on total capital`], [`EBIT ÷ 平均（債務 + 股東權益）`, `EBIT ÷ average (debt + equity)`]],
            [[`股本回報率`, `Return on equity (ROE)`], [`淨利潤 ÷ 平均股東權益`, `Net income ÷ average equity`]]
          ]
        }],
        ['p', `資產回報率的分子是屬於股東的淨利潤，分母卻是由債權人和股東共同出資的資產，所以有些分析員會把稅後利息加回淨利潤，以免借貸多的公司被低估。比較時要用同一個定義。`,
              `ROA puts net income, which belongs to shareholders, over assets funded by both lenders and shareholders, so some analysts add back after-tax interest to avoid understating heavily borrowed firms. Use one definition consistently when comparing.`],
        ['key', `償債能力比率包括債務對資產、資本和股本的比率、財務槓桿、債務對 EBITDA 和覆蓋率；盈利能力比率包括各層利潤率和資產、資本及股本回報率。`,
                `Solvency ratios include debt-to-assets, -capital and -equity, financial leverage, debt-to-EBITDA and coverage; profitability ratios include the margins and returns on assets, capital and equity.`]
      ]
    },
    {
      id: 'l4',
      title: [`杜邦分析和估值比率`, `DuPont analysis and valuation ratios`],
      blocks: [
        ['f', `ROE = 淨利潤率 × 總資產周轉率 × 財務槓桿`, `三因素杜邦分析`, `Three-way DuPont`],
        ['f', `ROE = (淨利潤 ÷ EBT) × (EBT ÷ EBIT) × (EBIT ÷ 收入) × (收入 ÷ 平均資產) × (平均資產 ÷ 平均權益)`, `五因素杜邦分析：稅務負擔 × 利息負擔 × EBIT 利潤率 × 資產周轉率 × 財務槓桿`, `Five-way DuPont: tax burden × interest burden × EBIT margin × asset turnover × leverage`],
        ['p', `杜邦分析把股本回報率拆成幾個部分，找出回報的來源。稅務負擔越高（越接近 1）代表稅率越低；利息負擔越高代表利息開支越少。兩間股本回報率相同的公司，可能一間靠高利潤率，另一間靠高槓桿，後者的風險較高。`,
              `DuPont analysis splits ROE into parts to show where returns come from. A higher tax burden (closer to 1) means a lower tax rate; a higher interest burden means less interest expense. Two companies with the same ROE may earn it differently, one through high margins and the other through high leverage, the second being riskier.`],
        ['w', 'dupont5', { rev: 5000, ebit: 800, ebt: 700, ni: 520, ta: 4000, eq: 2000 }],
        ['ex', `例子：股本回報率相同，來源不同`, `Example: the same ROE from different sources`,
              `公司 X 的淨利潤率 12%、資產周轉率 1.0、財務槓桿 1.5，ROE = 18%。公司 Y 的淨利潤率 4%、資產周轉率 1.5、財務槓桿 3.0，ROE 也是 18%。Y 的回報主要來自槓桿，經濟轉差時盈利和股東權益會更易受影響。`,
              `Company X has a 12% net margin, asset turnover of 1.0 and leverage of 1.5, so ROE = 18%. Company Y has a 4% margin, turnover of 1.5 and leverage of 3.0, also giving 18%. Y's return comes mostly from leverage, so its earnings and equity are more exposed in a downturn.`],
        ['h3', `估值比率和增長`, `Valuation ratios and growth`],
        ['tbl', {
          head: [[`比率`, `Ratio`], [`公式`, `Formula`]],
          rows: [
            [[`市盈率`, `Price-to-earnings (P/E)`], [`每股股價 ÷ 每股盈利`, `Price per share ÷ earnings per share`]],
            [[`市現率`, `Price-to-cash flow`], [`每股股價 ÷ 每股現金流`, `Price per share ÷ cash flow per share`]],
            [[`市銷率`, `Price-to-sales`], [`每股股價 ÷ 每股收入`, `Price per share ÷ sales per share`]],
            [[`市帳率`, `Price-to-book`], [`每股股價 ÷ 每股帳面值`, `Price per share ÷ book value per share`]],
            [[`派息比率`, `Dividend payout ratio`], [`普通股息 ÷ 普通股東應佔淨利潤`, `Common dividends ÷ net income to common shareholders`]],
            [[`保留比率`, `Retention rate`], [`1 − 派息比率`, `1 − payout ratio`]],
            [[`可持續增長率`, `Sustainable growth rate`], [`保留比率 × ROE`, `Retention rate × ROE`]]
          ]
        }],
        ['p', `可持續增長率是公司不發行新股、維持現有資本結構下，可以達到的增長速度。例如 ROE 15%、派息比率 40%，可持續增長率 = 0.6 × 15% = 9%。分析員亦會按業務分部或地區計算分部的利潤率和資產回報率，找出公司價值的主要來源。`,
              `The sustainable growth rate is how fast a company can grow without issuing shares while keeping its capital structure. With ROE of 15% and a 40% payout, it is 0.6 × 15% = 9%. Analysts also compute segment margins and returns by business line or region to see where value comes from.`],
        ['key', `杜邦分析把 ROE 拆為稅務負擔、利息負擔、EBIT 利潤率、資產周轉率和財務槓桿。估值比率包括市盈率、市現率、市銷率和市帳率；可持續增長率 = 保留比率 × ROE。`,
                `DuPont splits ROE into tax burden, interest burden, EBIT margin, asset turnover and leverage. Valuation ratios include P/E, price-to-cash flow, price-to-sales and price-to-book; sustainable growth = retention rate × ROE.`]
      ]
    }
  ],
  quiz: [
    [`把每個項目以基準年份的百分比表示，屬於哪一種分析？`, `Expressing each item as a percentage of a base year is…`,
      [[`縱向共同比分析`, `vertical common-size analysis`], [`橫向共同比分析`, `horizontal common-size analysis`], [`迴歸分析`, `regression analysis`]], 1,
      `縱向分析以收入或總資產為基礎。`, `Vertical analysis uses revenue or total assets as the base.`],
    [`收入 3,650，平均應收帳款 400。應收帳款日數是多少？`, `Revenue is 3,650 and average receivables 400. What is DSO?`,
      [[`9.1 日`, `9.1 days`], [`36.5 日`, `36.5 days`], [`40 日`, `40 days`]], 2,
      `周轉率 9.125，365 ÷ 9.125 = 40 日。`, `Turnover is 9.125, and 365 ÷ 9.125 = 40 days.`],
    [`現金和短期投資 300、應收帳款 200，每日現金開支 25。防禦期間比率是多少？`, `Cash and short-term investments are 300, receivables 200 and daily cash spending 25. What is the defensive interval?`,
      [[`20 日`, `20 days`], [`12 日`, `12 days`], [`8 日`, `8 days`]], 0,
      `(300 + 200) ÷ 25 = 20 日。`, `(300 + 200) ÷ 25 = 20 days.`],
    [`EBIT 600、利息 100、租賃付款 50。固定費用覆蓋率是多少？`, `EBIT is 600, interest 100 and lease payments 50. What is fixed charge coverage?`,
      [[`6.0 倍`, `6.0 times`], [`4.3 倍`, `4.3 times`], [`4.0 倍`, `4.0 times`]], 1,
      `(600 + 50) ÷ (100 + 50) = 4.33 倍。`, `(600 + 50) ÷ (100 + 50) = 4.33 times.`],
    [`淨利潤率 5%、資產周轉率 2.0、財務槓桿 2.5。ROE 是多少？`, `Net margin is 5%, asset turnover 2.0 and leverage 2.5. What is ROE?`,
      [[`25%`, `25%`], [`10%`, `10%`], [`9.5%`, `9.5%`]], 0,
      `5% × 2.0 × 2.5 = 25%。`, `5% × 2.0 × 2.5 = 25%.`],
    [`在五因素杜邦分析中，利息負擔是指甚麼？`, `In five-way DuPont, what is the interest burden?`,
      [[`淨利潤 ÷ EBT`, `Net income ÷ EBT`], [`利息 ÷ 收入`, `Interest ÷ revenue`], [`EBT ÷ EBIT`, `EBT ÷ EBIT`]], 2,
      `數值越接近 1，利息開支越少。`, `The closer to 1, the less interest expense.`],
    [`ROE 12%、派息比率 25%。可持續增長率是多少？`, `ROE is 12% and the payout ratio 25%. What is the sustainable growth rate?`,
      [[`3%`, `3%`], [`9%`, `9%`], [`12%`, `12%`]], 1,
      `(1 − 0.25) × 12% = 9%。`, `(1 − 0.25) × 12% = 9%.`],
    [`兩間公司 ROE 相同，一間靠高利潤率，另一間靠高槓桿。哪一間的財務風險較高？`, `Two firms have the same ROE, one from high margins and one from high leverage. Which carries more financial risk?`,
      [[`靠高槓桿的公司`, `The one relying on leverage`], [`靠高利潤率的公司`, `The one relying on margins`], [`兩者的風險相同`, `Both carry the same risk`]], 0,
      `槓桿放大盈利的波動。`, `Leverage magnifies swings in earnings.`]
  ],
  terms: [
    [`縱向共同比分析`, `Vertical common-size analysis`, `以收入或總資產的百分比表示各項目。`, `Items as a percentage of revenue or total assets.`],
    [`橫向共同比分析`, `Horizontal common-size analysis`, `以基準年份的百分比表示各項目。`, `Items as a percentage of a base year.`],
    [`橫截面比較`, `Cross-sectional analysis`, `與同一時期的同業比較。`, `Comparing with peers in the same period.`],
    [`時間序列比較`, `Time-series analysis`, `與公司自己的過往數字比較。`, `Comparing with the company's own history.`],
    [`營運效率比率`, `Activity ratios`, `量度公司運用資產效率的比率。`, `Ratios measuring how efficiently assets are used.`],
    [`防禦期間比率`, `Defensive interval ratio`, `流動資產可支付多少日的現金開支。`, `Days of cash spending covered by liquid assets.`],
    [`償債能力比率`, `Solvency ratios`, `量度履行長期責任能力的比率。`, `Ratios measuring the ability to meet long-term obligations.`],
    [`固定費用覆蓋率`, `Fixed charge coverage`, `(EBIT + 租賃付款) ÷ (利息 + 租賃付款)。`, `(EBIT + lease payments) ÷ (interest + lease payments).`],
    [`盈利能力比率`, `Profitability ratios`, `量度公司賺取利潤能力的比率。`, `Ratios measuring the ability to earn profit.`],
    [`杜邦分析`, `DuPont analysis`, `把 ROE 拆成利潤率、周轉率和槓桿等部分。`, `Splitting ROE into margin, turnover and leverage.`],
    [`稅務負擔`, `Tax burden`, `淨利潤 ÷ EBT。`, `Net income ÷ EBT.`],
    [`利息負擔`, `Interest burden`, `EBT ÷ EBIT。`, `EBT ÷ EBIT.`],
    [`市盈率`, `Price-to-earnings ratio (P/E)`, `每股股價 ÷ 每股盈利。`, `Price per share ÷ earnings per share.`],
    [`保留比率`, `Retention rate`, `1 − 派息比率。`, `1 − dividend payout ratio.`],
    [`可持續增長率`, `Sustainable growth rate`, `保留比率 × ROE。`, `Retention rate × ROE.`]
  ]
});
