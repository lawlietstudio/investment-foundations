/* CSC · Section 5 · Chapter 14 — Company analysis (original content) */
IF.addModule({
  id: 'ch14',
  intro: [
    `第 11 章介紹了怎樣閱讀財務報表，本章講怎樣用報表分析一家公司。財務比率把報表上的數字變成可以比較的指標，分為四大類：流動性、風險（債務）、營運表現和價值。本章逐一介紹這些比率，示範怎樣計算和解讀，並討論評估優先股和債券安全性的方法，以及比率分析的限制。`,
    `Chapter 11 showed how to read financial statements; this chapter shows how to use them to analyse a company. Financial ratios turn statement figures into comparable measures in four groups: liquidity, risk (debt), operating performance and value. The chapter works through each group, shows how to calculate and read the ratios, covers ways to judge the safety of preferred shares and bonds, and discusses the limits of ratio analysis.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`怎樣分析一家公司`, `How to analyse a company`],
      blocks: [
        ['p', `分析一家公司，除了看數字，還要了解它的業務、管理層、競爭地位和策略。年報、MD&amp;A、年度資料表、管理層資料通函和業績電話會議都是重要的資料來源。分析員特別關注：`,
              `Analysing a company means understanding its business, management, competitive position and strategy, not just its numbers. The annual report, MD&amp;A, AIF, information circular and earnings calls are key sources. Analysts pay particular attention to:`],
        ['ul', [`<b>收入和盈利的趨勢</b>：增長是否持續？來自那些業務和地區？`,
                `<b>盈利的質素</b>：盈利是否主要來自核心業務、能否轉化為現金，還是依靠一次性收益或會計估計？`,
                `<b>資本結構和流動資金</b>：債務水平、到期時間和融資能力。`,
                `<b>管理層和管治</b>：管理層的往績、董事會的獨立性，以及薪酬是否與股東利益一致。`],
               [`<b>Revenue and earnings trends</b>: is growth sustained, and from which businesses and regions?`,
                `<b>Earnings quality</b>: do profits come mainly from the core business and turn into cash, or do they rely on one-off gains or accounting estimates?`,
                `<b>Capital structure and liquidity</b>: debt levels, maturities and access to financing.`,
                `<b>Management and governance</b>: management's track record, board independence, and whether pay is aligned with shareholders.`]],
        ['h3', `比率要與甚麼比較`, `What to compare ratios with`],
        ['p', `單一個比率本身意義不大，要與以下的比較對象一起看：公司自己過往幾年的數字（<b>趨勢分析</b>）、同一行業的其他公司（<b>同業比較</b>），以及行業的一般水平。不同行業的正常水平可以相差很遠：例如公用事業的債務比率一般較高，因為收入穩定；零售商的存貨周轉率遠高於重型機械製造商。`,
              `A single ratio means little on its own. Compare it with the company's own figures over several years (<b>trend analysis</b>), with other companies in the same industry (<b>peer comparison</b>), and with industry norms. Normal levels vary widely: utilities usually carry more debt because their revenue is steady, and retailers turn over inventory far faster than heavy equipment makers.`],
        ['tbl', {
          head: [[`類別`, `Group`], [`回答的問題`, `The question it answers`], [`例子`, `Examples`]],
          rows: [
            [[`流動性`, `Liquidity`], [`公司能否應付短期債務？`, `Can the company meet its short-term obligations?`], [`流動比率、速動比率、經營現金流比率`, `Current ratio, quick ratio, operating cash flow ratio`]],
            [[`風險（債務）`, `Risk (debt)`], [`公司借了多少錢？能否負擔利息和還款？`, `How much has it borrowed, and can it carry the interest and repayments?`], [`債務對股東權益、資產保障、利息保障倍數`, `Debt-to-equity, asset coverage, interest coverage`]],
            [[`營運表現`, `Operating performance`], [`公司的盈利能力和效率如何？`, `How profitable and efficient is it?`], [`利潤率、股本回報、存貨周轉率`, `Margins, return on equity, inventory turnover`]],
            [[`價值`, `Value`], [`股價相對盈利、股息和資產是否合理？`, `Is the share price reasonable next to earnings, dividends and assets?`], [`每股盈利、市盈率、股息率、市賬率`, `EPS, P/E, dividend yield, price-to-book`]]
          ]
        }],
        ['w', 'sort', {
          title: [`這個比率屬於哪一類？`, `Which group does each ratio belong to?`],
          cats: [[`流動性`, `Liquidity`], [`風險`, `Risk`], [`營運表現`, `Operating performance`], [`價值`, `Value`]],
          items: [
            { t: [`速動比率`, `Quick ratio`], c: 0, x: [`扣除存貨後的流動資產能否應付流動負債。`, `Whether current assets other than inventory cover current liabilities.`] },
            { t: [`利息保障倍數`, `Interest coverage`], c: 1, x: [`盈利足以支付利息多少倍，反映債務風險。`, `How many times earnings cover interest: a debt risk measure.`] },
            { t: [`淨利潤率`, `Net profit margin`], c: 2, x: [`每 1 元收入賺到多少淨收入。`, `Net income earned on each $1 of revenue.`] },
            { t: [`股息率`, `Dividend yield`], c: 3, x: [`每股股息相對股價，屬價值比率。`, `Dividend per share relative to the price: a value ratio.`] },
            { t: [`債務對股東權益`, `Debt-to-equity`], c: 1, x: [`債務相對股東資金的比例。`, `Debt relative to shareholders' funds.`] },
            { t: [`存貨周轉率`, `Inventory turnover`], c: 2, x: [`存貨一年周轉多少次，反映營運效率。`, `How many times a year inventory turns over: an efficiency measure.`] }
          ]
        }]
      ]
    },
    {
      id: 'l2',
      title: [`流動性和風險比率`, `Liquidity and risk ratios`],
      blocks: [
        ['h3', `流動性比率`, `Liquidity ratios`],
        ['f', [`流動比率 = 流動資產 ÷ 流動負債`, `Current ratio = Current assets ÷ Current liabilities`], `流動比率（營運資金比率）`, `Current (working capital) ratio`],
        ['f', [`速動比率 = (流動資產 − 存貨) ÷ 流動負債`, `Quick ratio = (Current assets − Inventory) ÷ Current liabilities`], `速動比率`, `Quick ratio`],
        ['f', [`經營現金流比率 = 經營現金流 ÷ 流動負債`, `Operating cash flow ratio = Operating cash flow ÷ Current liabilities`], `經營現金流比率`, `Operating cash flow ratio`],
        ['p', `流動比率越高，公司應付短期債務的能力越強，但太高可能表示資金閒置或存貨積壓。速動比率不計存貨，因為存貨未必能迅速以賬面價值變現，所以是較嚴格的測試。經營現金流比率直接看業務產生的現金能否應付流動負債。`,
              `A higher current ratio means more capacity to meet short-term debts, though a very high one may mean idle cash or excess inventory. The quick ratio leaves out inventory, which may not turn into cash quickly at book value, so it is a stricter test. The operating cash flow ratio asks directly whether the cash the business generates covers current liabilities.`],
        ['h3', `風險（債務）比率`, `Risk (debt) ratios`],
        ['f', [`債務對股東權益 = (短期債務 + 長期債務) ÷ 股東權益`, `Debt-to-equity = (Short-term debt + Long-term debt) ÷ Shareholders' equity`], `債務對股東權益比率`, `Debt-to-equity ratio`],
        ['f', [`資產保障 = (總資產 − 無形資產 − (流動負債 − 短期債務)) ÷ 總債務`, `Asset coverage = (Total assets − Intangibles − (Current liabilities − Short-term debt)) ÷ Total debt`], `資產保障`, `Asset coverage`],
        ['f', [`現金流對總債務 = 經營現金流 ÷ 總債務`, `Cash flow to total debt = Operating cash flow ÷ Total debt`], `現金流對總債務`, `Cash flow to total debt`],
        ['f', [`利息保障倍數 = 未計利息和稅項前盈利（EBIT）÷ 利息開支`, `Interest coverage = Earnings before interest and taxes (EBIT) ÷ Interest expense`], `利息保障倍數`, `Interest coverage`],
        ['p', `<b>資產保障</b>估計如果公司清盤，每 1 元債務有多少有形資產支持：計算時扣除無形資產（清盤時可能沒有價值），以及短期債務以外的流動負債（它們要先償還）。<b>利息保障倍數</b>越高，盈利下跌時公司仍能支付利息的空間越大。<b>現金流對總債務</b>則粗略顯示公司要用多少年的經營現金流才能還清全部債務。`,
              `<b>Asset coverage</b> estimates the tangible assets behind each $1 of debt if the company were wound up, leaving out intangibles (which may be worthless in a liquidation) and current liabilities other than short-term debt (which must be paid first). The higher the <b>interest coverage</b>, the more room the company has to keep paying interest if earnings fall. <b>Cash flow to total debt</b> roughly shows how many years of operating cash flow it would take to repay all the debt.`],
        ['w', 'cliq', { title: [`流動性和風險比率`, `Liquidity and risk ratios`], ca: 900, inv: 350, cl: 500, std: 100, ta: 3000, intang: 300, ltd: 900, eq: 1300, cfo: 320, ebit: 360, int: 60 }],
        ['ex', `例子：利息保障倍數下降`, `Example: falling interest coverage`,
              `一家公司三年前 EBIT 4.8 億元、利息 6,000 萬元，利息保障倍數是 8 倍；今年 EBIT 跌至 3.6 億元，但因為多借了錢，利息升至 9,000 萬元，倍數跌至 4 倍。盈利下跌加上債務上升，令信貸質素明顯轉弱，債券和優先股的評級可能被調低。`,
              `Three years ago a company had EBIT of $480 million and interest of $60 million: coverage of 8 times. This year EBIT has fallen to $360 million while extra borrowing has lifted interest to $90 million, so coverage is down to 4 times. Lower earnings and more debt together weaken its credit quality, and its bonds and preferred shares may be downgraded.`],
        ['key', `債務本身不一定是壞事：以合理成本借錢投資於回報較高的項目，可以提高股東回報（財務槓桿）。問題是槓桿越高，盈利下跌時普通股股東承受的波動越大，違約風險亦越高。`,
                `Debt is not bad in itself: borrowing at a reasonable cost to invest in higher-return projects can lift shareholder returns (financial leverage). But the more leverage, the more common shareholders' results swing when earnings fall, and the higher the default risk.`]
      ]
    },
    {
      id: 'l3',
      title: [`營運表現和價值比率`, `Operating performance and value ratios`],
      blocks: [
        ['h3', `營運表現比率`, `Operating performance ratios`],
        ['tbl', {
          head: [[`比率`, `Ratio`], [`算式`, `Formula`], [`顯示甚麼`, `What it shows`]],
          rows: [
            [[`毛利率`, `Gross profit margin`], [`(收入 − 銷售成本) ÷ 收入`, `(Revenue − Cost of sales) ÷ Revenue`], [`定價能力和生產成本`, `Pricing power and production costs`]],
            [[`經營利潤率`, `Operating profit margin`], [`EBIT ÷ 收入`, `EBIT ÷ Revenue`], [`核心業務在計入營運開支後的盈利能力`, `Profitability of the core business after operating costs`]],
            [[`淨利潤率`, `Net profit margin`], [`淨收入 ÷ 收入`, `Net income ÷ Revenue`], [`每 1 元收入最終賺到多少`, `What each $1 of revenue finally earns`]],
            [[`普通股股本回報`, `Return on common equity`], [`(淨收入 − 優先股股息) ÷ 普通股股東權益`, `(Net income − Preferred dividends) ÷ Common equity`], [`普通股股東投入的資金賺取多少回報`, `The return on common shareholders' money`]],
            [[`存貨周轉率`, `Inventory turnover`], [`銷售成本 ÷ 存貨`, `Cost of sales ÷ Inventory`], [`存貨一年周轉多少次；太低可能表示積壓`, `How often inventory turns over a year; too low may mean a build-up`]]
          ]
        }],
        ['h3', `價值比率`, `Value ratios`],
        ['tbl', {
          head: [[`比率`, `Ratio`], [`算式`, `Formula`], [`顯示甚麼`, `What it shows`]],
          rows: [
            [[`每股盈利`, `Earnings per share`], [`(淨收入 − 優先股股息) ÷ 普通股數目`, `(Net income − Preferred dividends) ÷ Common shares`], [`每股普通股分得的盈利`, `Earnings attributable to each common share`]],
            [[`市盈率`, `Price-earnings ratio`], [`股價 ÷ 每股盈利`, `Price ÷ EPS`], [`投資者為每 1 元盈利付出多少`, `What investors pay per $1 of earnings`]],
            [[`股息率`, `Dividend yield`], [`每股股息 ÷ 股價`, `Dividend per share ÷ Price`], [`股息帶來的收入回報`, `The income return from dividends`]],
            [[`派息比率`, `Dividend payout ratio`], [`每股股息 ÷ 每股盈利`, `Dividend per share ÷ EPS`], [`盈利有多少以股息派發`, `How much of earnings is paid out`]],
            [[`每股賬面價值`, `Book value per share`], [`普通股股東權益 ÷ 普通股數目`, `Common equity ÷ Common shares`], [`每股的會計資產淨值`, `Accounting net assets per share`]],
            [[`市賬率`, `Price-to-book`], [`股價 ÷ 每股賬面價值`, `Price ÷ Book value per share`], [`股價相對賬面價值的倍數`, `Price as a multiple of book value`]]
          ]
        }],
        ['w', 'cval', { title: [`營運表現和價值比率`, `Operating performance and value ratios`], rev: 4000, cogs: 2600, ebit: 360, ni: 220, pd: 20, inv: 350, eq: 1150, sh: 100, price: 30, dps: 0.8 }],
        ['p', `市盈率高可以表示市場預期公司增長快，也可以表示股價偏貴；市盈率低可以表示股價便宜，也可以表示市場擔心盈利會下跌。派息比率太高（例如長期接近或超過 100%）可能表示股息難以維持。解讀價值比率時，一定要結合公司的增長前景和風險。`,
              `A high P/E can mean the market expects fast growth, or simply that the stock is expensive; a low P/E can mean it is cheap, or that the market fears earnings will fall. A payout ratio that stays near or above 100% may signal a dividend at risk. Value ratios must always be read alongside growth prospects and risk.`],
        ['dev', `在系統裏計算比率時，要統一數據的定義和期間：例如每股盈利用期內加權平均股數、市盈率用最新股價配合過去 12 個月（trailing）或預測（forward）盈利，並清楚標示所用的版本。不同數據供應商對「債務」或「EBIT」的定義亦可能不同，比較時要小心。`,
                `When a system calculates ratios, it must keep definitions and periods consistent: EPS on the weighted average share count, P/E on the latest price with trailing-twelve-month or forward earnings, clearly labelled. Data vendors may also define "debt" or "EBIT" differently, so comparisons need care.`]
      ]
    },
    {
      id: 'l4',
      title: [`優先股和債券的安全性、比率的限制`, `Preferred and bond safety, and the limits of ratios`],
      blocks: [
        ['p', `債券和優先股投資者最關心的是公司能否按時支付利息和股息。除了上一課的利息保障倍數、資產保障和現金流對總債務外，優先股投資者亦會計算<b>優先股股息保障倍數</b>：`,
              `Bond and preferred investors care most about whether the company can pay interest and dividends on time. Besides the interest coverage, asset coverage and cash flow to debt ratios of the last lesson, preferred investors also look at <b>preferred dividend coverage</b>:`],
        ['f', [`優先股股息保障倍數 = 淨收入 ÷ 優先股股息`, `Preferred dividend coverage = Net income ÷ Preferred dividends`], `優先股股息保障倍數（簡化版）`, `Preferred dividend coverage (a simple version)`],
        ['p', `由於優先股股息在利息和稅項之後才支付，而且是用稅後盈利派發，所以優先股股息保障要比利息保障高得多才算安全。<b>信貸評級機構</b>（例如 Morningstar DBRS、S&amp;P Global Ratings、穆迪和惠譽）會綜合這些比率和業務風險，為債券和優先股給予評級。`,
              `Because preferred dividends are paid after interest and tax, out of after-tax earnings, preferred dividend coverage needs to be much higher than interest coverage to be comfortable. <b>Credit rating agencies</b> such as Morningstar DBRS, S&amp;P Global Ratings, Moody's and Fitch combine these ratios with business risk to rate bonds and preferred shares.`],
        ['ex', `例子：優先股股息保障`, `Example: preferred dividend coverage`,
              `一家公司淨收入 2.2 億元，每年優先股股息 2,000 萬元，保障倍數 = 220 ÷ 20 = 11 倍。如果經濟衰退令淨收入跌至 6,000 萬元，倍數降至 3 倍；董事會可能暫停普通股股息，以保留現金繼續支付優先股股息。`,
              `A company earns $220 million and pays $20 million a year of preferred dividends: coverage = 220 ÷ 20 = 11 times. If a recession cuts net income to $60 million, coverage falls to 3 times, and the board might suspend the common dividend to keep paying the preferred.`],
        ['h3', `比率分析的限制`, `Limits of ratio analysis`],
        ['ul', [`<b>會計選擇和估計</b>：折舊方法、存貨計價和減值等選擇會影響盈利和資產，令不同公司的數字難以直接比較。`,
                `<b>一次性項目</b>：出售資產的收益、重組費用和法律和解金會令個別年度的比率失真。`,
                `<b>歷史數字</b>：報表反映過去，市場看的是將來；通脹期間，以歷史成本入賬的資產可能被低估。`,
                `<b>行業和業務組合</b>：多元化公司各業務的正常比率不同，合併計算可能掩蓋問題。`,
                `<b>時間點</b>：資產負債表只是某一日的情況，公司可以在年結前「美化」數字。`],
               [`<b>Accounting choices and estimates</b>: depreciation methods, inventory costing and impairments affect earnings and assets, making companies hard to compare directly.`,
                `<b>One-off items</b>: gains on asset sales, restructuring charges and legal settlements distort individual years.`,
                `<b>Historical figures</b>: statements look back while markets look ahead; in inflationary times, assets at historical cost may be understated.`,
                `<b>Industry mix</b>: a diversified company's businesses have different normal ratios, and combined figures can hide problems.`,
                `<b>Timing</b>: the balance sheet is a single date, and companies can dress up figures before year-end.`]],
        ['w', 'steps', {
          scenario: [`你在分析一家零售公司。今年收入增長 12%，淨收入增長 20%，但經營現金流比去年下跌三成，存貨增長 45%，應收賬款亦大增。`,
                     `You are analysing a retailer. Revenue rose 12% this year and net income 20%, but operating cash flow fell 30%, inventory grew 45% and receivables jumped too.`],
          steps: [
            { title: [`發現問題`, `Spotting the issue`], q: [`以下哪一點最值得追查？`, `What most deserves follow-up?`], opts: [
              { t: [`盈利上升但經營現金流下跌，存貨和應收賬款增長遠快於收入`, `Profits up while operating cash flow fell, with inventory and receivables growing far faster than sales`], ok: true, fb: [`對。這是盈利質素轉弱的典型警號：可能是存貨滯銷，或者放寬了信貸條件推高銷售。`, `Right. It is a classic sign of weaker earnings quality: unsold inventory, or looser credit terms used to push sales.`] },
              { t: [`淨收入增長比收入快，表示公司表現出色，毋須再看`, `Net income grew faster than sales, so the company is doing well and needs no further look`], ok: false, fb: [`只看盈利會忽略現金流和營運資金的變化，而問題正在那裏。`, `Looking only at profit misses the cash flow and working capital changes, which is where the problem is.`] },
              { t: [`收入增長 12% 太慢，應該立即賣出`, `12% sales growth is too slow, so sell right away`], ok: false, fb: [`收入增長本身不差；值得關注的是盈利與現金流的落差。`, `Sales growth is not the problem; the gap between profit and cash flow is.`] }
            ] },
            { title: [`下一步`, `Next step`], q: [`你應該怎樣進一步分析？`, `How should you dig further?`], opts: [
              { t: [`只比較今年和去年的市盈率`, `Compare this year's and last year's P/E only`], ok: false, fb: [`市盈率不能解釋存貨和應收賬款為何急升。`, `The P/E cannot explain why inventory and receivables jumped.`] },
              { t: [`閱讀 MD&amp;A 和附註，計算存貨周轉率和應收賬款天數的趨勢，並與同業比較`, `Read the MD&amp;A and notes, track inventory turnover and receivable days, and compare with peers`], ok: true, fb: [`對。管理層的解釋、附註中的會計政策和比率趨勢，可以判斷是一次性因素還是持續問題。`, `Right. Management's explanation, the accounting policies in the notes and the ratio trends show whether it is a one-off or a lasting problem.`] },
              { t: [`假設數字有誤，不理會現金流量表`, `Assume the numbers are wrong and ignore the cash flow statement`], ok: false, fb: [`現金流量表正是揭示問題的地方，不能忽略。`, `The cash flow statement is exactly what reveals the problem.`] }
            ] }
          ],
          end: [`比率是提出問題的工具：它們指出要追查的地方，答案往往在 MD&amp;A、附註和管理層的解釋中。`, `Ratios are tools for asking questions: they point to where to look, and the answers are often in the MD&amp;A, the notes and management's explanations.`]
        }]
      ]
    }
  ],
  quiz: [
    [`一家公司流動資產 600 萬元，其中存貨 250 萬元，流動負債 400 萬元。它的速動比率是：`, `A company has current assets of $6 million, including $2.5 million of inventory, and current liabilities of $4 million. Its quick ratio is:`,
      [[`0.63 倍`, `0.63×`], [`0.88 倍`, `0.88×`], [`1.50 倍`, `1.50×`], [`2.40 倍`, `2.40×`]], 1,
      `速動比率 = (6 − 2.5) ÷ 4 = 0.875，約 0.88 倍。1.50 倍是流動比率（6 ÷ 4）。`,
      `Quick ratio = (6 − 2.5) ÷ 4 = 0.875, about 0.88×. 1.50× is the current ratio (6 ÷ 4).`],
    [`為甚麼速動比率不計算存貨？`, `Why does the quick ratio leave out inventory?`,
      [[`因為存貨屬非流動資產`, `Because inventory is a non-current asset`], [`因為存貨未必能迅速以賬面價值變現`, `Because inventory may not turn into cash quickly at book value`], [`因為存貨已計入流動負債`, `Because inventory is already in current liabilities`], [`因為會計準則禁止披露存貨`, `Because accounting rules forbid disclosing it`]], 1,
      `存貨要先賣出、再收款才變成現金，過程可能較慢，價格亦可能要打折，所以速動比率把它剔除，作較嚴格的測試。`,
      `Inventory must be sold and then collected before it becomes cash, which can be slow and may need discounts, so the quick ratio leaves it out as a stricter test.`],
    [`一家公司 EBIT 2.4 億元，利息開支 4,000 萬元。利息保障倍數是：`, `A company has EBIT of $240 million and interest expense of $40 million. Its interest coverage is:`,
      [[`4 倍`, `4×`], [`5 倍`, `5×`], [`6 倍`, `6×`], [`10 倍`, `10×`]], 2,
      `利息保障倍數 = 240 ÷ 40 = 6 倍。`,
      `Interest coverage = 240 ÷ 40 = 6×.`],
    [`計算資產保障時，為甚麼要從總資產中扣除無形資產？`, `Why are intangibles deducted from total assets in asset coverage?`,
      [[`因為無形資產在清盤時可能沒有甚麼價值`, `Because they may be worth little in a liquidation`], [`因為無形資產屬於流動負債`, `Because intangibles are current liabilities`], [`因為無形資產已計入股東權益`, `Because intangibles are counted in equity`], [`因為無形資產的價值必定高於賬面值`, `Because they are always worth more than book`]], 0,
      `資產保障估計清盤時每 1 元債務有多少有形資產支持。商譽等無形資產在公司倒閉時往往難以出售，所以不計算在內。`,
      `Asset coverage estimates the tangible assets behind each $1 of debt in a wind-up; goodwill and other intangibles are often hard to sell when a company fails, so they are excluded.`],
    [`一家公司淨收入 5,000 萬元，優先股股息 500 萬元，普通股 2,000 萬股。每股盈利是：`, `A company earns $50 million, pays $5 million of preferred dividends and has 20 million common shares. Its EPS is:`,
      [[`2.25 元`, `$2.25`], [`2.50 元`, `$2.50`], [`2.75 元`, `$2.75`], [`0.25 元`, `$0.25`]], 0,
      `每股盈利 = (50 − 5) ÷ 20 = 2.25 元。2.50 元是忘記扣除優先股股息。`,
      `EPS = (50 − 5) ÷ 20 = $2.25. $2.50 forgets to subtract the preferred dividends.`],
    [`一隻股票股價 40 元，每股盈利 2.50 元，每股股息 1.20 元。以下哪項正確？`, `A stock trades at $40 with EPS of $2.50 and a $1.20 dividend. Which is correct?`,
      [[`市盈率 16 倍，股息率 3%，派息比率 48%`, `P/E 16×, yield 3%, payout 48%`], [`市盈率 16 倍，股息率 48%，派息比率 3%`, `P/E 16×, yield 48%, payout 3%`], [`市盈率 6.25 倍，股息率 3%，派息比率 48%`, `P/E 6.25×, yield 3%, payout 48%`], [`市盈率 33 倍，股息率 6%，派息比率 21%`, `P/E 33×, yield 6%, payout 21%`]], 0,
      `市盈率 = 40 ÷ 2.50 = 16 倍；股息率 = 1.20 ÷ 40 = 3%；派息比率 = 1.20 ÷ 2.50 = 48%。`,
      `P/E = 40 ÷ 2.50 = 16×; yield = 1.20 ÷ 40 = 3%; payout = 1.20 ÷ 2.50 = 48%.`],
    [`一家公司的淨收入連續增長，但經營現金流連續下跌，存貨和應收賬款大增。這最可能顯示：`, `A company's net income keeps rising while operating cash flow keeps falling, and inventory and receivables balloon. This most likely signals:`,
      [[`盈利質素轉弱`, `Weakening earnings quality`], [`流動性大幅改善`, `Much better liquidity`], [`債務負擔下降`, `A lighter debt load`], [`股息將會增加`, `A coming dividend increase`]], 0,
      `盈利沒有轉化為現金，加上營運資金急升，是盈利質素轉弱的警號，可能是存貨滯銷或放寬信貸推高銷售。`,
      `Profit not turning into cash, alongside ballooning working capital, warns of weaker earnings quality, perhaps unsold stock or looser credit used to lift sales.`],
    [`以下哪項<b>不</b>是比率分析的限制？`, `Which is <b>not</b> a limitation of ratio analysis?`,
      [[`不同公司的會計選擇會影響比較`, `Different accounting choices affect comparisons`], [`一次性項目會令個別年度失真`, `One-off items distort individual years`], [`比率可以顯示要深入追查的地方`, `Ratios can show where to dig deeper`], [`資產負債表只反映某一日的情況`, `The balance sheet shows only a single date`]], 2,
      `指出要追查的地方正是比率分析的用處，而不是限制。其餘三項都是比率分析常見的限制。`,
      `Pointing to where to dig is what ratios are for, not a limitation; the other three are common limits of ratio analysis.`]
  ],
  terms: [
    [`趨勢分析`, `Trend analysis`, `比較公司自己多年的財務數字和比率。`, `Comparing a company's own figures and ratios over several years.`],
    [`盈利質素`, `Earnings quality`, `盈利來自核心業務、能轉化為現金和可持續的程度。`, `How far profits come from the core business, turn into cash and can be sustained.`],
    [`流動比率`, `Current ratio`, `流動資產除以流動負債。`, `Current assets divided by current liabilities.`],
    [`速動比率`, `Quick ratio`, `扣除存貨後的流動資產除以流動負債。`, `Current assets less inventory, divided by current liabilities.`],
    [`債務對股東權益比率`, `Debt-to-equity ratio`, `總債務除以股東權益。`, `Total debt divided by shareholders' equity.`],
    [`資產保障`, `Asset coverage`, `每 1 元債務背後有多少有形資產支持。`, `The tangible assets behind each $1 of debt.`],
    [`利息保障倍數`, `Interest coverage`, `EBIT 除以利息開支。`, `EBIT divided by interest expense.`],
    [`毛利率`, `Gross profit margin`, `毛利除以收入。`, `Gross profit divided by revenue.`],
    [`普通股股本回報`, `Return on common equity`, `扣除優先股股息後的淨收入除以普通股股東權益。`, `Net income less preferred dividends, divided by common equity.`],
    [`存貨周轉率`, `Inventory turnover`, `銷售成本除以存貨。`, `Cost of sales divided by inventory.`],
    [`派息比率`, `Dividend payout ratio`, `每股股息除以每股盈利。`, `Dividend per share divided by EPS.`],
    [`市賬率`, `Price-to-book ratio`, `股價除以每股賬面價值。`, `Share price divided by book value per share.`],
    [`優先股股息保障倍數`, `Preferred dividend coverage`, `盈利足以支付優先股股息的倍數。`, `How many times earnings cover preferred dividends.`],
    [`信貸評級機構`, `Credit rating agency`, `評估債券和優先股信貸質素並給予評級的機構。`, `A firm that assesses and rates the credit quality of bonds and preferred shares.`]
  ]
});
