/* Mock exam bank — CFA Level I · Financial Statement Analysis. Original questions written for this site; not CFA Institute material.
   Format, as in module quizzes: [question zh, question en, [[option zh, option en] × 3], answer index, explanation zh, explanation en] */
IF.addExam('fsa1', [
  [`哪一份財務報表顯示公司在某一時點的財務狀況？`, `Which financial statement shows a company's financial position at a point in time?`,
    [[`資產負債表`, `The balance sheet`], [`損益表`, `The income statement`], [`現金流量表`, `The cash flow statement`]], 0,
    `資產負債表顯示某一日的資產、負債和權益；損益表和現金流量表涵蓋一段期間。`, `The balance sheet shows assets, liabilities and equity on a date; the income and cash flow statements cover a period.`],
  [`核數師認為財務報表有重大錯誤陳述，未能公平反映公司的狀況。核數師會發出哪種意見？`, `An auditor concludes that the financial statements are materially misstated and do not present the company fairly. What opinion is issued?`,
    [[`否定意見`, `An adverse opinion`], [`保留意見`, `A qualified opinion`], [`無保留意見`, `An unmodified opinion`]], 0,
    `保留意見指整體公平但有個別例外；否定意見指報表整體不公平。`, `A qualified opinion means the statements are fair apart from specific exceptions; an adverse opinion means they are not fair overall.`],
  [`財務分析框架的第一步是甚麼？`, `What is the first step of the financial analysis framework?`,
    [[`說明分析的目的和背景`, `State the purpose and context of the analysis`], [`收集公司的財務數據`, `Collect the company's financial data`], [`計算各項財務比率`, `Calculate the financial ratios`]], 0,
    `先確定目的和背景，才知道需要甚麼數據和怎樣分析；之後才收集和處理數據。`, `The purpose and context come first, as they determine which data and analysis are needed; collecting and processing data follow.`]
]);
IF.addExam('fsa2', [
  [`軟件公司以一個總價出售軟件授權和兩年技術支援。確認收入時，除了識別各項履約責任外，還要怎樣做？`, `A software firm sells a licence and two years of support for one price. Besides identifying the performance obligations, what must it do to recognise revenue?`,
    [[`按各項的獨立售價把交易價分配`, `Allocate the price by standalone selling prices`], [`在簽約當日確認全部收入`, `Recognise all revenue on signing day`], [`等兩年支援期完結才確認收入`, `Wait until the support ends to recognise any`]], 0,
    `交易價按獨立售價分配：授權部分在交付時確認，支援部分在兩年內逐步確認。`, `The price is allocated by standalone selling prices: the licence portion when delivered and the support portion over the two years.`],
  [`淨利潤 1,000 元，優先股股息 100 元，加權平均普通股 400 股。可轉換優先股可轉換為 100 股普通股。攤薄每股盈利是多少？`, `Net income is $1,000, preferred dividends $100 and weighted average common shares 400. The convertible preferred shares convert into 100 common shares. What is diluted EPS?`,
    [[`2.00 元`, `$2.00`], [`2.25 元`, `$2.25`], [`2.50 元`, `$2.50`]], 0,
    `假設轉換後不用派優先股息：1,000 ÷ (400 + 100) = 2.00 元，低於基本每股盈利 2.25 元，所以有攤薄作用。`, `Assuming conversion, no preferred dividend is paid: 1,000 ÷ (400 + 100) = $2.00, below basic EPS of $2.25, so it is dilutive.`],
  [`已終止經營業務在損益表中怎樣列示？`, `How are discontinued operations shown on the income statement?`,
    [[`扣稅後，在持續經營收入之後分開列示`, `Separately, net of tax, after income from continuing operations`], [`計入經營利潤，與其他業務一併列示`, `Within operating income, together with other businesses`], [`只在附註中披露，不在損益表列示`, `Only in the notes, not on the income statement`]], 0,
    `分開列示讓分析員專注於持續經營、可延續的盈利。`, `Showing them separately lets analysts focus on continuing, sustainable earnings.`]
]);
IF.addExam('fsa3', [
  [`公司以 500 元收購另一家公司，所收購可辨認淨資產的公平值是 380 元。商譽怎樣處理？`, `A company pays $500 for a business whose identifiable net assets have a fair value of $380. How is goodwill treated?`,
    [[`確認 120 元商譽，每年作減值測試`, `$120 of goodwill, tested for impairment each year`], [`確認 120 元商譽，分 10 年攤銷`, `$120 of goodwill, amortised over 10 years`], [`把 500 元全數列作當年開支`, `The whole $500 is expensed in the year`]], 0,
    `商譽 = 500 − 380 = 120 元；按 IFRS 和美國會計準則，商譽不攤銷，但每年要作減值測試。`, `Goodwill = 500 − 380 = $120; under IFRS and US GAAP it is not amortised but tested for impairment annually.`],
  [`現金 100 元、有價證券 50 元、應收帳款 150 元、存貨 300 元；流動負債 400 元。速動比率是多少？`, `Cash is $100, marketable securities $50, receivables $150 and inventory $300; current liabilities are $400. What is the quick ratio?`,
    [[`0.75`, `0.75`], [`1.50`, `1.50`], [`0.38`, `0.38`]], 0,
    `速動比率 = (100 + 50 + 150) ÷ 400 = 0.75，不計存貨。1.50 是包括存貨的流動比率。`, `Quick ratio = (100 + 50 + 150) ÷ 400 = 0.75, excluding inventory. 1.50 is the current ratio, which includes inventory.`],
  [`公司持有債務證券，目的只是收取合約訂明的本金和利息。按 IFRS 9，這些證券一般怎樣計量？`, `A company holds debt securities solely to collect their contractual principal and interest. Under IFRS 9, how are they generally measured?`,
    [[`攤銷成本`, `Amortised cost`], [`以公平值計量並計入損益`, `Fair value through profit or loss`], [`以歷史成本計量並永不調整`, `Historical cost, never adjusted`]], 0,
    `持有以收取合約現金流、而且只涉及本金和利息的債務工具，以攤銷成本計量。`, `Debt instruments held to collect contractual cash flows of principal and interest only are measured at amortised cost.`]
]);
IF.addExam('fsa4', [
  [`淨利潤 200 元，折舊 50 元，應收帳款增加 30 元，應付帳款增加 20 元。以間接法計算的經營現金流是多少？`, `Net income is $200, depreciation $50, receivables rise by $30 and payables rise by $20. What is operating cash flow under the indirect method?`,
    [[`240 元`, `$240`], [`300 元`, `$300`], [`180 元`, `$180`]], 0,
    `200 + 50 − 30 + 20 = 240 元：應收帳款增加減少現金，應付帳款增加增加現金。`, `200 + 50 − 30 + 20 = $240: higher receivables use cash and higher payables provide it.`],
  [`按美國會計準則，購買工廠機器的現金流屬於哪一類？`, `Under US GAAP, how is cash spent on a factory machine classified?`,
    [[`投資活動`, `Investing activities`], [`經營活動`, `Operating activities`], [`融資活動`, `Financing activities`]], 0,
    `購買長期資產屬於投資活動。`, `Buying long-term assets is an investing activity.`],
  [`本年收入 1,000 元，應收帳款增加 40 元。以直接法計算，從客戶收到的現金是多少？`, `Revenue for the year is $1,000 and receivables rose by $40. Under the direct method, how much cash was collected from customers?`,
    [[`960 元`, `$960`], [`1,040 元`, `$1,040`], [`1,000 元`, `$1,000`]], 0,
    `從客戶收到的現金 = 收入 − 應收帳款增加 = 960 元。`, `Cash collected = revenue − increase in receivables = $960.`]
]);
IF.addExam('fsa5', [
  [`經營現金流 500 元，利息開支 40 元，稅率 25%，資本開支 150 元。公司自由現金流（FCFF）是多少？`, `Operating cash flow is $500, interest expense $40, the tax rate 25% and capital spending $150. What is free cash flow to the firm (FCFF)?`,
    [[`380 元`, `$380`], [`350 元`, `$350`], [`390 元`, `$390`]], 0,
    `FCFF = 500 + 40 × (1 − 25%) − 150 = 380 元。350 元沒有加回稅後利息，390 元加回了稅前利息。`, `FCFF = 500 + 40 × (1 − 25%) − 150 = $380. $350 omits the after-tax interest add-back, and $390 adds back pre-tax interest.`],
  [`經營現金流 500 元，資本開支 150 元，淨借款 50 元。股權自由現金流（FCFE）是多少？`, `Operating cash flow is $500, capital spending $150 and net borrowing $50. What is free cash flow to equity (FCFE)?`,
    [[`400 元`, `$400`], [`300 元`, `$300`], [`350 元`, `$350`]], 0,
    `FCFE = 500 − 150 + 50 = 400 元；淨借款增加股東可用的現金。`, `FCFE = 500 − 150 + 50 = $400; net borrowing adds to the cash available to shareholders.`],
  [`經營現金流 300 元，資本開支 200 元。再投資比率是多少？`, `Operating cash flow is $300 and capital spending $200. What is the reinvestment ratio?`,
    [[`1.5`, `1.5`], [`0.67`, `0.67`], [`1.0`, `1.0`]], 0,
    `再投資比率 = 經營現金流 ÷ 資本開支 = 1.5，表示經營現金流足以支付資本開支。`, `Reinvestment ratio = operating cash flow ÷ capital spending = 1.5, so operations fund the investment.`]
]);
IF.addExam('fsa6', [
  [`物價上升期間，與後進先出法（LIFO）相比，先進先出法（FIFO）會帶來甚麼結果？`, `In a period of rising prices, what does FIFO produce compared with LIFO?`,
    [[`銷售成本較低，毛利較高`, `Lower cost of sales and higher gross profit`], [`銷售成本較高，毛利較低`, `Higher cost of sales and lower gross profit`], [`期末存貨價值較低`, `A lower value of ending inventory`]], 0,
    `FIFO 以較早、較便宜的成本計算銷售成本，期末存貨則反映較新、較高的價格。`, `FIFO charges older, cheaper costs to cost of sales, while ending inventory reflects newer, higher prices.`],
  [`LIFO 存貨是 800 元，LIFO 儲備是 200 元。以 FIFO 計算的存貨是多少？`, `LIFO inventory is $800 and the LIFO reserve $200. What is inventory on a FIFO basis?`,
    [[`1,000 元`, `$1,000`], [`600 元`, `$600`], [`800 元`, `$800`]], 0,
    `FIFO 存貨 = LIFO 存貨 + LIFO 儲備 = 1,000 元。`, `FIFO inventory = LIFO inventory + LIFO reserve = $1,000.`],
  [`按 IFRS，存貨已減值至可變現淨值，之後價值回升。會計上怎樣處理？`, `Under IFRS, inventory written down to net realisable value later recovers in value. How is this treated?`,
    [[`可以撥回減值，但不超過原來的成本`, `The write-down can be reversed, up to original cost`], [`不可以撥回，存貨維持減值後的金額`, `It cannot be reversed; inventory stays written down`], [`可以按市值上調，即使超過原來的成本`, `It is marked up to market, even above cost`]], 0,
    `IFRS 容許在原減值金額內撥回；美國會計準則一般不容許撥回。`, `IFRS allows reversal up to the amount of the original write-down; US GAAP generally does not.`]
]);
IF.addExam('fsa7', [
  [`在支出發生的當年，把支出資本化與列作開支相比，會有甚麼影響？`, `In the year it is incurred, what is the effect of capitalising an expenditure rather than expensing it?`,
    [[`淨利潤和經營現金流都較高`, `Higher net income and higher operating cash flow`], [`淨利潤和經營現金流都較低`, `Lower net income and lower operating cash flow`], [`淨利潤較高，但經營現金流較低`, `Higher net income but lower operating cash flow`]], 0,
    `資本化令支出不計入當年開支，而且現金流出列為投資活動，所以淨利潤和經營現金流都較高。`, `Capitalising keeps the cost out of this year's expenses and puts the outflow in investing activities, so both net income and operating cash flow are higher.`],
  [`資產成本 100,000 元，殘值 10,000 元，可用 5 年。按雙倍餘額遞減法，第一年的折舊是多少？`, `An asset costs $100,000, has a salvage value of $10,000 and a five-year life. What is first-year depreciation under the double-declining balance method?`,
    [[`40,000 元`, `$40,000`], [`36,000 元`, `$36,000`], [`18,000 元`, `$18,000`]], 0,
    `折舊率 = 2 ÷ 5 = 40%，第一年 = 40% × 100,000 = 40,000 元；雙倍餘額遞減法起初不扣除殘值。18,000 元是直線法。`, `Rate = 2 ÷ 5 = 40%, so year 1 = 40% × 100,000 = $40,000; the method ignores salvage at first. $18,000 is straight-line.`],
  [`按 IFRS，資產帳面值 500 元，公平值減出售成本 380 元，使用價值 420 元。減值虧損是多少？`, `Under IFRS, an asset's carrying amount is $500, its fair value less costs to sell $380 and its value in use $420. What is the impairment loss?`,
    [[`80 元`, `$80`], [`120 元`, `$120`], [`0 元`, `$0`]], 0,
    `可收回金額取兩者較高者，即 420 元；減值 = 500 − 420 = 80 元。`, `The recoverable amount is the higher of the two, $420; impairment = 500 − 420 = $80.`]
]);
IF.addExam('fsa8', [
  [`按 IFRS 16，承租人租用辦公室五年，一般怎樣入帳？`, `Under IFRS 16, how does a lessee generally account for a five-year office lease?`,
    [[`確認使用權資產和租賃負債`, `It recognises a right-of-use asset and a lease liability`], [`只把每期租金列作營運開支`, `It simply expenses each rent payment`], [`只在附註披露，不在資產負債表確認`, `It discloses it in notes only, off the balance sheet`]], 0,
    `IFRS 16 要求承租人把差不多所有租賃列入資產負債表，開支分為折舊和利息。`, `IFRS 16 puts almost all leases on the lessee's balance sheet, with the cost split into depreciation and interest.`],
  [`以折讓價發行的債券，每期的利息開支與支付的票息相比如何？`, `For a bond issued at a discount, how does each period's interest expense compare with the coupon paid?`,
    [[`利息開支較高，帳面值逐漸升向面值`, `Expense is higher, and the carrying amount rises towards par`], [`利息開支較低，帳面值逐漸降向面值`, `Expense is lower, and the carrying amount falls towards par`], [`兩者相等，帳面值一直不變`, `They are equal, and the carrying amount never changes`]], 0,
    `實際利率法下，利息開支 = 帳面值 × 發行時的市場利率，高於票息；差額令帳面值逐漸增加至面值。`, `Under the effective interest method, expense = carrying amount × market rate at issue, which exceeds the coupon; the difference accretes the carrying amount up to par.`],
  [`界定福利計劃的福利責任現值是 1,200 元，計劃資產是 1,000 元。公司在資產負債表上確認甚麼？`, `A defined benefit plan's obligation is $1,200 and its plan assets $1,000. What does the company recognise on its balance sheet?`,
    [[`200 元的退休金淨負債`, `A net pension liability of $200`], [`200 元的退休金淨資產`, `A net pension asset of $200`], [`2,200 元的退休金負債`, `A pension liability of $2,200`]], 0,
    `資金狀況 = 計劃資產 − 福利責任 = −200 元，即資金不足，確認淨負債。`, `Funded status = plan assets − obligation = −$200, a deficit recognised as a net liability.`]
]);
IF.addExam('fsa9', [
  [`公司報稅時採用的折舊比帳目上快。這會產生甚麼？`, `A company depreciates assets faster for tax than in its accounts. What does this create?`,
    [[`遞延稅項負債`, `A deferred tax liability`], [`遞延稅項資產`, `A deferred tax asset`], [`永久性差異`, `A permanent difference`]], 0,
    `目前少交稅、日後多交稅，形成遞延稅項負債；這是暫時性差異，會逆轉。`, `Less tax now and more later creates a deferred tax liability; it is a temporary difference that reverses.`],
  [`資產的帳面值是 800 元，稅基是 600 元，稅率 25%。遞延稅項負債是多少？`, `An asset's carrying amount is $800, its tax base $600 and the tax rate 25%. What is the deferred tax liability?`,
    [[`50 元`, `$50`], [`200 元`, `$200`], [`150 元`, `$150`]], 0,
    `暫時性差異 200 元 × 25% = 50 元。`, `Temporary difference of $200 × 25% = $50.`],
  [`公司的實際稅率低於法定稅率。以下哪項最可能解釋這個情況？`, `A company's effective tax rate is below the statutory rate. Which is the most likely explanation?`,
    [[`有永久免稅的收入`, `It has income that is permanently tax-exempt`], [`報稅時採用加速折舊`, `It uses accelerated depreciation for tax`], [`法定稅率剛剛上調`, `The statutory rate has just been raised`]], 0,
    `永久性差異會令實際稅率偏離法定稅率；加速折舊屬暫時性差異，總稅項開支已包括遞延稅項，不影響實際稅率。`, `Permanent differences make the effective rate differ from the statutory rate; accelerated depreciation is a temporary difference already reflected in deferred tax, so it does not change the effective rate.`]
]);
IF.addExam('fsa10', [
  [`以下哪一項位於財務報告質素光譜的最低端？`, `Which lies at the lowest end of the financial reporting quality spectrum?`,
    [[`報告虛構的交易`, `Reporting fictitious transactions in the accounts`], [`符合準則但選擇有偏向`, `Reports that comply but make biased choices`], [`符合準則、有助決策而且盈利可持續`, `Compliant, decision-useful, with sustainable earnings`]], 0,
    `最低端是虛構交易等欺詐行為；最高端是符合準則、有助決策而且盈利質素高的報告。`, `The lowest end is fraud such as fictitious transactions; the highest is compliant, decision-useful reporting with high-quality earnings.`],
  [`以下哪一項最可能是盈利操縱的警號？`, `Which is most likely a warning sign of earnings manipulation?`,
    [[`應收帳款的增長遠快於收入`, `Receivables growing far faster than revenue`], [`毛利率多年保持穩定`, `Gross margins stable over many years`], [`經營現金流持續高於淨利潤`, `Operating cash flow persistently above net income`]], 0,
    `應收帳款增長遠快於收入，可能代表過早或過度確認收入；經營現金流高於淨利潤通常是好跡象。`, `Receivables outpacing revenue may signal premature or aggressive revenue recognition; operating cash flow above net income is usually a good sign.`],
  [`導致財務報告質素低的三個條件通常是甚麼？`, `What three conditions usually lie behind low-quality financial reporting?`,
    [[`動機、機會和合理化`, `Motivation, opportunity and rationalisation`], [`收入、開支和利潤`, `Revenue, expenses and reported profit`], [`審計、監管和稅務`, `Audit, regulation and tax planning`]], 0,
    `管理層有動機（例如達到盈利目標）、有機會（例如內部監控薄弱），並能把行為合理化，低質素報告便較易出現。`, `Low-quality reporting is likelier when management has a motive (such as hitting targets), an opportunity (such as weak controls) and can rationalise it.`]
]);
IF.addExam('fsa11', [
  [`淨利潤率 5%，總資產周轉率 1.2 倍，財務槓桿（總資產 ÷ 權益）2.5 倍。股東權益回報率是多少？`, `Net profit margin is 5%, total asset turnover 1.2 times and financial leverage (assets ÷ equity) 2.5 times. What is ROE?`,
    [[`15%`, `15%`], [`6%`, `6%`], [`12.5%`, `12.5%`]], 0,
    `杜邦分析：5% × 1.2 × 2.5 = 15%。6% 是總資產回報率，12.5% 漏了資產周轉率。`, `DuPont: 5% × 1.2 × 2.5 = 15%. 6% is return on assets, and 12.5% leaves out asset turnover.`],
  [`息稅前利潤 300 元，利息開支 60 元。利息覆蓋率是多少？`, `EBIT is $300 and interest expense $60. What is interest coverage?`,
    [[`5.0 倍`, `5.0 times`], [`0.2 倍`, `0.2 times`], [`4.0 倍`, `4.0 times`]], 0,
    `利息覆蓋率 = 300 ÷ 60 = 5.0 倍。0.2 是倒數，4.0 錯誤地先扣除利息。`, `Interest coverage = 300 ÷ 60 = 5.0 times. 0.2 is the inverse, and 4.0 wrongly deducts interest first.`],
  [`銷售成本 900 元，平均存貨 150 元。存貨周轉日數約是多少（一年 365 日）？`, `Cost of sales is $900 and average inventory $150. What are days of inventory on hand (365-day year)?`,
    [[`60.8 日`, `60.8 days`], [`6.0 日`, `6.0 days`], [`16.7 日`, `16.7 days`]], 0,
    `存貨周轉率 = 900 ÷ 150 = 6 次，周轉日數 = 365 ÷ 6 = 60.8 日。`, `Inventory turnover = 900 ÷ 150 = 6 times, so days on hand = 365 ÷ 6 = 60.8 days.`]
]);
IF.addExam('fsa12', [
  [`分析員按產品線預測銷售數量和平均售價，再相乘得出收入。這是甚麼預測方法？`, `An analyst forecasts units sold and average price by product line and multiplies them to get revenue. Which approach is this?`,
    [[`由下而上`, `Bottom-up`], [`由上而下`, `Top-down`], [`純粹的趨勢外推`, `Pure trend extrapolation`]], 0,
    `由下而上從公司的業務單位開始；由上而下則從經濟增長和市場佔有率開始。`, `Bottom-up starts from the company's business units; top-down starts from economic growth and market share.`],
  [`預測明年收入 1,200 元，毛利率 40%。預測的銷售成本是多少？`, `Next year's revenue is forecast at $1,200 with a 40% gross margin. What is forecast cost of sales?`,
    [[`720 元`, `$720`], [`480 元`, `$480`], [`840 元`, `$840`]], 0,
    `銷售成本 = 1,200 × (1 − 40%) = 720 元；480 元是毛利。`, `Cost of sales = 1,200 × (1 − 40%) = $720; $480 is the gross profit.`],
  [`有強烈證據顯示公司的市場已經改變，但分析員只輕微調整預測。這最可能反映哪種偏差？`, `There is strong evidence that a company's market has changed, but the analyst adjusts the forecast only slightly. Which bias does this most likely reflect?`,
    [[`保守偏差`, `Conservatism bias`], [`過度自信`, `Overconfidence`], [`可得性偏差`, `Availability bias`]], 0,
    `保守偏差令人堅持原有預測，對新資訊反應不足。`, `Conservatism bias makes people cling to earlier forecasts and underreact to new information.`]
]);
