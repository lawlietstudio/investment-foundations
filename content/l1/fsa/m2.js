/* CFA Level I · Financial Statement Analysis · LM2 — Analyzing Income Statements (original content) */
IF.addModule({
  id: 'fsa2',
  intro: [
    `損益表顯示公司在一段期間的收入、開支和利潤，是分析盈利能力的起點。本單元說明收入和開支何時確認、怎樣處理非經常項目和會計變更、怎樣計算基本和攤薄每股盈利，最後以共同比分析和全面收益解讀損益表。`,
    `The income statement shows a company's revenue, expenses and profit over a period and is the starting point for analysing profitability. This module explains when revenue and expenses are recognised, how non-recurring items and accounting changes are treated, and how basic and diluted earnings per share are calculated, then reads the income statement through common-size analysis and comprehensive income.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`收入確認`, `Revenue recognition`],
      blocks: [
        ['p', `IFRS 15 和美國的 ASC 606 採用相同的五步模型確認客戶合約的收入。核心原則是：公司把承諾的貨品或服務的控制權轉移給客戶時，按預期有權收取的代價確認收入。`,
              `IFRS 15 and the US standard ASC 606 use the same five-step model for revenue from customer contracts. The core principle: recognise revenue when control of promised goods or services passes to the customer, at the amount of consideration the company expects to be entitled to.`],
        ['ol', [`<b>識別與客戶的合約</b>：雙方已批准、權利和付款條件清楚、具商業實質，而且公司很可能收到代價。`,
                `<b>識別合約中的履約責任</b>（performance obligations）：每一項可以區分的貨品或服務都是一項履約責任。`,
                `<b>決定交易價格</b>：包括固定金額和可變代價（例如折扣、回贈和表現獎金）；可變代價只在很可能不會大幅撥回時才計入。`,
                `<b>把交易價格分配到各項履約責任</b>：按各項的單獨售價（standalone selling price）比例分配。`,
                `<b>在履行每項責任時確認收入</b>：可以在某一時點（point in time），例如交貨時；也可以在一段時間內（over time），例如提供服務期間。`],
               [`<b>Identify the contract with the customer</b>: approved by both sides, with clear rights and payment terms, commercial substance, and probable collection.`,
                `<b>Identify the performance obligations</b>: each distinct good or service promised is one obligation.`,
                `<b>Determine the transaction price</b>: fixed amounts plus variable consideration such as discounts, rebates and bonuses; variable amounts count only if a large reversal is unlikely.`,
                `<b>Allocate the price to the obligations</b>: in proportion to each one's standalone selling price.`,
                `<b>Recognise revenue as each obligation is satisfied</b>: at a point in time, such as on delivery, or over time, such as while a service is provided.`]],
        ['p', `收入在一段時間內確認的情況包括：客戶在公司履約的同時得到並消耗利益（例如清潔服務）；公司履約時客戶已控制所創造的資產（例如在客戶土地上興建的工程）；或者資產對公司沒有其他用途，而公司有權就已完成的部分收款。公司可以按產出（例如已完成的里程碑）或投入（例如已產生的成本佔總成本的比例）量度進度。`,
              `Revenue is recognised over time when the customer receives and uses the benefits as the company performs (such as cleaning services), when the customer controls the asset as it is built (such as construction on the customer's land), or when the asset has no other use to the company and it has a right to payment for work done. Progress can be measured by outputs, such as milestones reached, or inputs, such as costs incurred as a share of total expected costs.`],
        ['ex', `例子：手機連服務計劃`, `Example: a handset with a service plan`,
              `電訊公司以 1,200 元出售一部手機連 24 個月服務。如果分開出售，手機的單獨售價是 800 元，服務是 720 元，合計 1,520 元。手機分配到 1,200 × 800 ÷ 1,520 = 631.58 元，在交機時確認；服務分配到 568.42 元，在 24 個月內平均確認。客戶如果按月付款，公司在交機時確認的收入多於收到的現金，差額是合約資產（contract asset）；客戶如果預付全數，已收而未確認的部分是合約負債（contract liability）。`,
              `A telecom company sells a handset with 24 months of service for $1,200. Sold separately, the handset would be $800 and the service $720, $1,520 in total. The handset gets 1,200 × 800 ÷ 1,520 = $631.58, recognised on handover; the service gets $568.42, recognised evenly over 24 months. If the customer pays monthly, revenue recognised at handover exceeds cash received and the gap is a contract asset; if the customer pays everything upfront, the part received but not yet earned is a contract liability.`],
        ['w', 'revrec', { price: 1200, pay: 'mo', items: [{ n: ['手機', 'Handset'], ssp: 800, at: 0 }, { n: ['24 個月服務', '24 months of service'], ssp: 720, over: 24 }] }],
        ['p', `公司還要判斷自己是主事人（principal）還是代理人（agent）。主事人在貨品或服務轉移給客戶之前已控制它們，按總額確認收入；代理人只是安排他人提供貨品或服務，只按淨額（佣金）確認收入。例如網上訂房平台通常是代理人，只把佣金列作收入。這個判斷不影響利潤，但會大幅改變收入和利潤率。`,
              `A company must also decide whether it is a principal or an agent. A principal controls the goods or services before they pass to the customer and reports revenue gross; an agent only arranges for others to provide them and reports revenue net, as a commission. An online hotel-booking platform is usually an agent and records only its commission as revenue. The choice does not change profit, but it changes revenue and margins a great deal.`],
        ['key', `五步模型：識別合約、識別履約責任、決定交易價格、按單獨售價分配、履約時確認。收入可以在某一時點或一段時間內確認；主事人按總額、代理人按淨額確認收入。`,
                `The five steps: identify the contract, identify obligations, set the price, allocate by standalone prices, recognise as obligations are met. Revenue is recognised at a point in time or over time; principals report gross, agents net.`]
      ]
    },
    {
      id: 'l2',
      title: [`開支確認、非經常項目和會計變更`, `Expense recognition, non-recurring items and accounting changes`],
      blocks: [
        ['p', `開支按配比原則（matching principle）確認：與收入直接相關的成本，例如銷貨成本，在確認相關收入的同一期間列作開支；難以與收入配對的期間成本（period costs），例如行政開支，則在發生時列作開支。很多開支涉及估計，例如：`,
              `Expenses follow the matching principle: costs tied directly to revenue, such as cost of goods sold, are expensed in the same period as that revenue; period costs that are hard to match, such as administrative expenses, are expensed when incurred. Many expenses rely on estimates, for example:`],
        ['ul', [`<b>預期信貸損失</b>：估計收不回的應收帳款，提撥呆帳準備（allowance）。`,
                `<b>保養撥備</b>：按過往經驗估計將來保養的成本。`,
                `<b>折舊</b>：取決於估計的可用年期和剩餘價值。`],
               [`<b>Expected credit losses</b>: estimating receivables that will not be collected and setting up an allowance.`,
                `<b>Warranty provisions</b>: estimating future warranty costs from experience.`,
                `<b>Depreciation</b>: driven by estimated useful lives and residual values.`]],
        ['p', `估計越樂觀，利潤越高。分析員要比較公司與同業的估計，並留意估計的改變，例如突然延長資產的可用年期。`,
              `The more optimistic the estimates, the higher the profit. Analysts should compare a company's estimates with peers' and watch for changes, such as a sudden lengthening of asset lives.`],
        ['h3', `非經常項目`, `Non-recurring items`],
        ['ul', [`<b>已終止經營業務</b>（discontinued operations）：已出售或持有待售的業務部分。其業績在扣稅後與持續經營業務分開列示，因為它們不會影響將來的盈利。`,
                `<b>不尋常或不常發生的項目</b>：例如重組費用、出售資產的收益或虧損、訴訟賠償。這些仍屬持續經營業務的一部分，但通常分開披露。IFRS 禁止把任何項目列作「非常項目」，US GAAP 亦已取消這個類別。`],
               [`<b>Discontinued operations</b>: parts of the business sold or held for sale. Their results are shown after tax, separately from continuing operations, because they will not affect future earnings.`,
                `<b>Unusual or infrequent items</b>: such as restructuring charges, gains or losses on asset sales, and legal settlements. They remain part of continuing operations but are usually disclosed separately. IFRS forbids labelling anything "extraordinary", and US GAAP has dropped that category too.`]],
        ['warn', `把每年都出現的「一次性」費用當作非經常項目。如果一間公司幾乎每年都有重組費用，這些費用其實是經營成本的一部分，評估持續盈利能力時不應剔除。`,
                 `Treating "one-off" charges that show up every year as non-recurring. If a company has restructuring charges almost every year, they are really part of its operating costs and should not be stripped out when judging sustainable earnings.`],
        ['h3', `會計變更`, `Accounting changes`],
        ['tbl', {
          head: [[`類別`, `Type`], [`處理`, `Treatment`], [`例子`, `Example`]],
          rows: [
            [[`會計政策變更`, `Change in accounting policy`], [`追溯應用：重列以前期間，以保持可比性`, `Retrospective: restate prior periods for comparability`], [`改用新的會計準則，或由一種存貨成本方法改為另一種`, `Adopting a new standard, or switching inventory cost methods`]],
            [[`會計估計變更`, `Change in accounting estimate`], [`未來適用：只影響本期和以後期間`, `Prospective: affects only the current and future periods`], [`改變資產的可用年期或剩餘價值`, `Changing an asset's useful life or residual value`]],
            [[`更正以前期間的錯誤`, `Correction of a prior-period error`], [`追溯重列以前期間並披露`, `Restate prior periods and disclose`], [`發現以前年度收入入帳錯誤`, `Finding revenue misrecorded in earlier years`]]
          ]
        }],
        ['key', `開支按配比原則確認，很多涉及估計。已終止經營業務在稅後分開列示；不尋常項目仍屬持續經營業務。政策變更和錯誤更正追溯處理，估計變更未來適用。`,
                `Expenses follow matching and rely on estimates. Discontinued operations are shown separately after tax; unusual items stay in continuing operations. Policy changes and error corrections are retrospective; estimate changes are prospective.`]
      ]
    },
    {
      id: 'l3',
      title: [`每股盈利`, `Earnings per share`],
      blocks: [
        ['f', `基本每股盈利 = (淨利潤 − 優先股息) ÷ 加權平均普通股數`, `基本每股盈利`, `Basic EPS`],
        ['p', `加權平均股數按期內流通的時間加權：期內發行的新股只計算發行後的月份，回購的股份只計算回購前的月份。股票股息和股票分拆不帶來新資金，所以要追溯調整，當作在期初已經發生。`,
              `The weighted average share count weights shares by the time they were outstanding: new shares count only from issue, and repurchased shares only until bought back. Stock dividends and splits bring in no new money, so they are applied retroactively as if they happened at the start of the period.`],
        ['ex', `例子：加權平均股數`, `Example: weighted average shares`,
              `公司年初有 100 萬股，4 月 1 日發行 20 萬股，10 月 1 日回購 6 萬股，年底再一拆二。加權平均股數 = 100 萬 + 20 萬 × 9/12 − 6 萬 × 3/12 = 113.5 萬股；一拆二要追溯調整，所以是 227 萬股。`,
              `A company starts the year with 1 million shares, issues 200,000 on 1 April, buys back 60,000 on 1 October, and splits two for one at year end. Weighted average = 1,000,000 + 200,000 × 9/12 − 60,000 × 3/12 = 1,135,000 shares; the split applies retroactively, giving 2,270,000.`],
        ['p', `如果公司有可轉換證券或認股期權等可能攤薄的證券，就要計算攤薄每股盈利（diluted EPS），假設這些證券已轉換或行使：`,
              `If a company has potentially dilutive securities such as convertibles or options, it must also report diluted EPS, assuming those securities have been converted or exercised:`],
        ['ul', [`<b>可轉換優先股</b>（轉換法，if-converted method）：分子加回這些優先股的股息，分母加上轉換後的股數。`,
                `<b>可轉換債券</b>（轉換法）：分子加回稅後利息，分母加上轉換後的股數。`,
                `<b>認股期權和認股權證</b>（庫藏股法，treasury stock method）：假設行使所得的現金用來按期內平均股價回購股票，增加的股數 = 行使的股數 − 行使所得 ÷ 平均股價。只有平均股價高於行使價時才有攤薄作用。`],
               [`<b>Convertible preferred</b> (if-converted method): add back its preferred dividends to the numerator and add the conversion shares to the denominator.`,
                `<b>Convertible bonds</b> (if-converted method): add back after-tax interest and add the conversion shares.`,
                `<b>Options and warrants</b> (treasury stock method): assume the exercise proceeds buy back shares at the average price, so added shares = shares issued on exercise − proceeds ÷ average price. They dilute only when the average price exceeds the exercise price.`]],
        ['p', `如果某項證券轉換後反而令每股盈利上升，它就有反攤薄作用（antidilutive），計算攤薄每股盈利時要剔除。攤薄每股盈利永遠不會高於基本每股盈利。`,
              `If converting a security would raise EPS, it is antidilutive and must be left out of diluted EPS. Diluted EPS can never exceed basic EPS.`],
        ['w', 'eps', { ni: 2400, pd: 200, waso: 1000, cpd: 120, cps: 100, cbi: 300, t: 25, cbs: 150, on: 100, ok: 20, op: 25 }],
        ['key', `基本每股盈利 = (淨利潤 − 優先股息) ÷ 加權平均股數；分拆和股票股息追溯調整。攤薄每股盈利以轉換法處理可轉換證券、以庫藏股法處理期權，並剔除反攤薄的證券。`,
                `Basic EPS = (net income − preferred dividends) ÷ weighted average shares, with splits and stock dividends applied retroactively. Diluted EPS uses the if-converted method for convertibles and the treasury stock method for options, leaving out antidilutive securities.`]
      ]
    },
    {
      id: 'l4',
      title: [`分析損益表`, `Analysing the income statement`],
      blocks: [
        ['p', `損益表可以單步式（single-step）列示，即所有收入減所有開支；也可以多步式（multi-step）列示，先計算毛利（收入減銷貨成本），再減經營開支。開支可以按性質（nature）分類，例如原材料、員工成本和折舊；也可以按功能（function）分類，例如銷貨成本、銷售開支和行政開支。IFRS 容許兩種方式；美國上市公司一般按功能列示。`,
              `An income statement can be single-step, all revenue less all expenses, or multi-step, first showing gross profit (revenue less cost of goods sold) and then subtracting operating expenses. Expenses can be grouped by nature, such as materials, employee costs and depreciation, or by function, such as cost of sales, selling and administration. IFRS allows either; US listed companies generally present by function.`],
        ['p', `由 2027 年起的年度期間，IFRS 18 取代 IAS 1：損益表的收入和開支要分為經營、投資、融資、所得稅和已終止經營業務五類，並必須列出「經營利潤」和「融資及所得稅前利潤」兩個小計；公司自訂的業績指標（management-defined performance measures），例如「經調整 EBITDA」，要在附註中解釋並與 IFRS 數字對帳，而且要經審計。`,
              `For annual periods from 2027, IFRS 18 replaces IAS 1: income and expenses are classified into five categories (operating, investing, financing, income taxes and discontinued operations), with two required subtotals, operating profit and profit before financing and income taxes; company-defined measures such as "adjusted EBITDA" (management-defined performance measures) must be explained and reconciled to IFRS figures in the notes, and are audited.`],
        ['h3', `共同比分析`, `Common-size analysis`],
        ['p', `共同比損益表（common-size income statement）把每一項以收入的百分比表示，方便比較規模不同的公司和不同年份。最常用的是三個利潤率：毛利率 = 毛利 ÷ 收入；經營利潤率 = 經營利潤 ÷ 收入；淨利潤率 = 淨利潤 ÷ 收入。`,
              `A common-size income statement shows each line as a percentage of revenue, making companies of different sizes and different years easy to compare. The most used results are three margins: gross margin = gross profit ÷ revenue; operating margin = operating profit ÷ revenue; net margin = net income ÷ revenue.`],
        ['tbl', {
          head: [[`佔收入 %`, `% of revenue`], [`公司 A（高端品牌）`, `Company A (premium brand)`], [`公司 B（折扣零售）`, `Company B (discount retailer)`]],
          rows: [
            [[`銷貨成本`, `Cost of goods sold`], `45%`, `76%`],
            [[`毛利`, `Gross profit`], `55%`, `24%`],
            [[`銷售及行政開支`, `SG&amp;A`], `35%`, `18%`],
            [[`經營利潤`, `Operating profit`], `20%`, `6%`],
            [[`淨利潤`, `Net income`], `14%`, `4%`]
          ]
        }],
        ['p', `兩間公司的利潤率差別很大，但未必代表 B 較差：B 以低價高銷量經營，資產周轉通常快得多。利潤率要和資產周轉率一起看（見「財務分析技巧」單元的杜邦分析）。`,
              `The margins differ widely, but that does not make B worse: it runs on low prices and high volume, so its assets usually turn over much faster. Margins should be read with asset turnover (see DuPont analysis in the Financial Analysis Techniques module).`],
        ['w', 'income', { rev: 2000, cogs: 1100, opex: 600, int: 40, tax: 25, sh: 50 }],
        ['h3', `全面收益`, `Comprehensive income`],
        ['p', `全面收益 = 淨利潤 + 其他全面收益。其他全面收益包括：海外業務的外幣折算差額；以公允價值計量且變動計入其他全面收益的投資的未實現損益；現金流對沖的有效部分；界定福利退休金計劃的重新計量；以及 IFRS 下物業、廠房及設備的重估盈餘。部分項目日後會「重新分類」（recycle）到損益表，部分不會。`,
              `Comprehensive income = net income + other comprehensive income. OCI includes translation differences on foreign operations; unrealised gains and losses on investments at fair value through OCI; the effective part of cash flow hedges; remeasurements of defined benefit pension plans; and, under IFRS, revaluation surpluses on property, plant and equipment. Some items are later reclassified ("recycled") to profit or loss and some are not.`],
        ['key', `損益表可以單步或多步、按性質或功能列示；IFRS 18 由 2027 年起訂明類別和小計。共同比分析以收入百分比比較公司；全面收益包括淨利潤和其他全面收益。`,
                `Income statements can be single- or multi-step, by nature or by function; from 2027 IFRS 18 sets categories and subtotals. Common-size analysis compares companies as percentages of revenue; comprehensive income is net income plus OCI.`]
      ]
    }
  ],
  quiz: [
    [`在五步模型中，交易價格按甚麼分配到各項履約責任？`, `In the five-step model, how is the transaction price allocated to obligations?`,
      [[`按各項的單獨售價比例`, `In proportion to standalone selling prices`], [`按各項的成本比例`, `In proportion to each item's cost`], [`平均分配到每一項`, `Equally across all the items`]], 0,
      `單獨售價是各項分開出售時的價格。`, `The standalone price is what each would sell for alone.`],
    [`網上訂房平台只賺取佣金，不控制酒店房間，應怎樣確認收入？`, `A booking platform earns a commission and never controls the rooms. How should it report revenue?`,
      [[`按房間的總房價`, `At the full room price`], [`按淨額，即佣金`, `Net, as the commission`], [`不確認任何收入`, `It records no revenue`]], 1,
      `它是代理人；判斷不影響利潤，但影響收入和利潤率。`, `It is an agent; profit is the same but revenue and margins differ.`],
    [`改變一部機器的估計可用年期，應怎樣處理？`, `How is a change in a machine's estimated useful life treated?`,
      [[`追溯重列以前期間`, `Restate prior periods`], [`列作已終止經營業務`, `As a discontinued operation`], [`未來適用`, `Prospectively`]], 2,
      `估計變更只影響本期和以後期間。`, `Changes in estimates affect only current and future periods.`],
    [`已終止經營業務在損益表上怎樣列示？`, `How are discontinued operations shown on the income statement?`,
      [[`稅後，與持續經營業務分開`, `After tax, apart from continuing operations`], [`稅前，計入經營開支`, `Before tax, inside operating expenses`], [`只在附註披露`, `Only in the notes`]], 0,
      `分開列示是因為它們不會影響將來的盈利。`, `They are separate because they will not affect future earnings.`],
    [`年初 50 萬股，7 月 1 日發行 10 萬股。全年的加權平均股數是多少？`, `A firm has 500,000 shares at the start of the year and issues 100,000 on 1 July. What is the weighted average?`,
      [[`600,000`, `600,000`], [`550,000`, `550,000`], [`500,000`, `500,000`]], 1,
      `500,000 + 100,000 × 6/12 = 550,000。`, `500,000 + 100,000 × 6/12 = 550,000.`],
    [`淨利潤 1,000、優先股息 100、加權平均股數 300。基本每股盈利是多少？`, `Net income is 1,000, preferred dividends 100 and weighted shares 300. What is basic EPS?`,
      [[`3.33`, `3.33`], [`3.67`, `3.67`], [`3.00`, `3.00`]], 2,
      `(1,000 − 100) ÷ 300 = 3.00。`, `(1,000 − 100) ÷ 300 = 3.00.`],
    [`100 份期權的行使價是 40，期內平均股價 50。按庫藏股法增加多少股？`, `100 options have an exercise price of 40 and the average price was 50. How many shares does the treasury stock method add?`,
      [[`20`, `20`], [`80`, `80`], [`100`, `100`]], 0,
      `100 − 100 × 40 ÷ 50 = 20。`, `100 − 100 × 40 ÷ 50 = 20.`],
    [`以下哪一項屬於其他全面收益？`, `Which of these belongs in other comprehensive income?`,
      [[`出售舊設備所得的收益`, `A gain on selling some old equipment`], [`海外業務的外幣折算差額`, `Currency translation gains on a foreign unit`], [`關閉工廠的重組費用`, `A restructuring charge for a closed plant`]], 1,
      `出售收益和重組費用都在損益表列示。`, `Sale gains and restructuring charges go through profit or loss.`]
  ],
  terms: [
    [`履約責任`, `Performance obligation`, `合約中承諾提供的一項可區分的貨品或服務。`, `A distinct good or service promised in a contract.`],
    [`單獨售價`, `Standalone selling price`, `貨品或服務分開出售時的價格。`, `The price of a good or service sold on its own.`],
    [`可變代價`, `Variable consideration`, `會因折扣、回贈或獎金而改變的交易價格部分。`, `The part of the price that varies with discounts, rebates or bonuses.`],
    [`合約資產`, `Contract asset`, `已確認收入但仍未有權收款的金額。`, `Revenue recognised but not yet billable.`],
    [`合約負債`, `Contract liability`, `已收款但仍未確認為收入的金額。`, `Cash received before the revenue is earned.`],
    [`主事人`, `Principal`, `在轉移前控制貨品或服務、按總額確認收入的一方。`, `The party that controls the goods before transfer and reports revenue gross.`],
    [`代理人`, `Agent`, `安排他人提供貨品或服務、按淨額確認收入的一方。`, `The party that arranges supply by others and reports revenue net.`],
    [`配比原則`, `Matching principle`, `把成本與相關收入在同一期間確認。`, `Recognising costs in the same period as the related revenue.`],
    [`已終止經營業務`, `Discontinued operations`, `已出售或持有待售、稅後分開列示的業務部分。`, `Parts of a business sold or held for sale, shown separately after tax.`],
    [`追溯應用`, `Retrospective application`, `把變更應用於以前期間並重列比較數字。`, `Applying a change to prior periods and restating comparatives.`],
    [`基本每股盈利`, `Basic EPS`, `(淨利潤 − 優先股息) ÷ 加權平均普通股數。`, `(Net income − preferred dividends) ÷ weighted average common shares.`],
    [`攤薄每股盈利`, `Diluted EPS`, `假設可攤薄證券已轉換或行使後的每股盈利。`, `EPS assuming dilutive securities are converted or exercised.`],
    [`轉換法`, `If-converted method`, `假設可轉換證券已轉換來計算攤薄每股盈利。`, `Computing diluted EPS as if convertibles had converted.`],
    [`庫藏股法`, `Treasury stock method`, `假設期權行使所得用來按平均股價回購股票。`, `Assuming option proceeds buy back shares at the average price.`],
    [`反攤薄`, `Antidilutive`, `轉換後令每股盈利上升的證券，不計入攤薄每股盈利。`, `A security whose conversion would raise EPS, excluded from diluted EPS.`],
    [`共同比損益表`, `Common-size income statement`, `每項以收入百分比表示的損益表。`, `An income statement with each line as a percentage of revenue.`],
    [`全面收益`, `Comprehensive income`, `淨利潤加其他全面收益。`, `Net income plus other comprehensive income.`]
  ]
});
