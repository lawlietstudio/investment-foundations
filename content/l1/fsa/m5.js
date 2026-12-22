/* CFA Level I · Financial Statement Analysis · LM5 — Analyzing Statements of Cash Flows II (original content) */
IF.addModule({
  id: 'fsa5',
  intro: [
    `上一個單元說明現金流量表怎樣編製；本單元說明怎樣解讀它。我們先分析現金的主要來源和用途、公司在不同階段的現金流模式和共同比現金流量表，再計算公司自由現金流和股權自由現金流，最後介紹衡量現金流表現和償債能力的比率。`,
    `The previous module showed how the cash flow statement is built; this one shows how to read it. We analyse the main sources and uses of cash, the cash flow patterns of companies at different stages and the common-size cash flow statement, then compute free cash flow to the firm and to equity, and finish with ratios that measure cash flow performance and coverage.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`現金的來源和用途`, `Sources and uses of cash`],
      blocks: [
        ['p', `分析現金流量表時，可以先問三個問題：經營活動是否產生足夠的現金？公司把現金用在甚麼地方，例如擴充業務還是回饋股東？資金缺口靠甚麼填補，例如借貸還是發行新股？`,
              `When reading a cash flow statement, start with three questions: do operations generate enough cash? What is the cash being used for, such as expansion or returns to shareholders? And how is any shortfall filled, such as by borrowing or issuing shares?`],
        ['p', `長遠而言，健康的公司主要靠經營活動產生現金。經營現金流長期低於淨利潤，可能代表利潤質素欠佳，例如收入以寬鬆的信貸條件「谷」出來，令應收帳款大增。反過來，經營現金流也可以被短期措施推高，例如延遲付款給供應商、出售應收帳款或大幅削減存貨，這些都不能長期持續。`,
              `Over time, a healthy company gets most of its cash from operations. Operating cash flow persistently below net income may point to weak earnings quality, such as sales pushed through on loose credit terms that swell receivables. Operating cash flow can also be inflated by short-term moves, such as paying suppliers late, selling receivables or slashing inventory, none of which can last.`],
        ['tbl', {
          head: [[`階段`, `Stage`], [`CFO`, `CFO`], [`CFI`, `CFI`], [`CFF`, `CFF`]],
          rows: [
            [[`初創和高速增長`, `Start-up and fast growth`], [`負或少量正數`, `Negative or slightly positive`], [`大幅負數（投資擴充）`, `Large negative (investing to grow)`], [`正數（借貸和發行股票）`, `Positive (borrowing and issuing shares)`]],
            [[`成熟`, `Mature`], [`穩定的正數`, `Steady positive`], [`負數（維持和溫和擴充）`, `Negative (maintenance and modest growth)`], [`負數（還債、派息和回購）`, `Negative (repaying debt, dividends, buybacks)`]],
            [[`收縮或重組`, `Shrinking or restructuring`], [`正數但下降`, `Positive but falling`], [`正數（出售資產）`, `Positive (selling assets)`], [`負數（以出售所得還債）`, `Negative (sale proceeds repay debt)`]]
          ]
        }],
        ['w', 'sort', {
          cats: [[`初創或增長`, `Start-up or growth`], [`成熟`, `Mature`], [`收縮或困境`, `Shrinking or distressed`]],
          items: [
            { t: [`CFO −80，CFI −300，CFF +400`, `CFO −80, CFI −300, CFF +400`], c: 0, x: [`經營未產生現金，靠融資支持大量投資。`, `Operations burn cash; financing funds heavy investment.`] },
            { t: [`CFO +500，CFI −200，CFF −280`, `CFO +500, CFI −200, CFF −280`], c: 1, x: [`經營現金足以支付投資，還有餘錢回饋股東和還債。`, `Operating cash covers investment with plenty left to return or repay.`] },
            { t: [`CFO −40，CFI +150，CFF −100`, `CFO −40, CFI +150, CFF −100`], c: 2, x: [`經營虧損現金，要出售資產來還債。`, `Operations lose cash and assets are sold to repay debt.`] }
          ]
        }],
        ['h3', `共同比現金流量表`, `The common-size cash flow statement`],
        ['p', `共同比現金流量表有兩種做法：以每一項佔收入的百分比表示；或者以每一項現金流入佔總流入、每一項流出佔總流出的百分比表示。前者方便與損益表比較，例如經營現金流佔收入的比例；後者顯示現金主要從哪裏來、用到哪裏去。`,
              `A common-size cash flow statement can be built two ways: each line as a percentage of revenue, or each inflow as a share of total inflows and each outflow as a share of total outflows. The first is easy to compare with the income statement, such as operating cash flow as a share of revenue; the second shows where the cash mostly came from and went.`],
        ['key', `健康的公司主要靠經營活動產生現金；經營現金流長期低於淨利潤要留意。不同階段有不同的現金流模式；共同比現金流量表以收入或總流入、流出的百分比比較各項目。`,
                `Healthy companies get most of their cash from operations; watch for operating cash flow persistently below net income. Each life-cycle stage has its own pattern, and common-size statements compare items as a share of revenue or of total inflows and outflows.`]
      ]
    },
    {
      id: 'l2',
      title: [`自由現金流`, `Free cash flow`],
      blocks: [
        ['p', `自由現金流是公司在維持和擴充營運所需的投資之後，可以分配給資金提供者的現金。公司自由現金流（free cash flow to the firm，FCFF）屬於債權人和股東；股權自由現金流（free cash flow to equity，FCFE）是付清債權人之後，剩下給股東的部分。`,
              `Free cash flow is the cash a company can distribute to its capital providers after the investment needed to maintain and grow its operations. Free cash flow to the firm (FCFF) belongs to lenders and shareholders together; free cash flow to equity (FCFE) is what is left for shareholders after lenders are paid.`],
        ['f', `FCFF = CFO + 利息 × (1 − 稅率) − 固定資本投資`, `由經營現金流計算 FCFF（利息已在 CFO 中扣除）`, `FCFF from operating cash flow (interest deducted in CFO)`],
        ['f', `FCFF = 淨利潤 + 非現金開支 + 利息 × (1 − 稅率) − 固定資本投資 − 營運資金投資`, `由淨利潤計算 FCFF`, `FCFF from net income`],
        ['f', `FCFE = CFO − 固定資本投資 + 借貸淨額`, `股權自由現金流`, `Free cash flow to equity`],
        ['p', `固定資本投資是購買長期資產的支出減去出售長期資產的收入。借貸淨額是新借入減去償還的債務。FCFE 也可以由 FCFF 計算：FCFE = FCFF − 利息 × (1 − 稅率) + 借貸淨額。`,
              `Fixed capital investment is spending on long-term assets less proceeds from selling them. Net borrowing is new debt less repayments. FCFE can also be derived from FCFF: FCFE = FCFF − interest × (1 − tax rate) + net borrowing.`],
        ['w', 'fcf', { cfo: 900, int: 80, t: 25, capex: 400, nb: 50 }],
        ['warn', `忽略利息的分類。上面的公式假設已付利息已在經營現金流中扣除（US GAAP 的做法）。如果公司把已付利息列入融資活動（IFRS 18 生效後一般公司都會這樣做），經營現金流就未扣利息，公式要改為：FCFF = CFO − 利息 × 稅率 − 固定資本投資；FCFE = CFO − 已付利息 − 固定資本投資 + 借貸淨額。`,
                 `Ignoring where interest sits. The formulas above assume interest paid was deducted in operating cash flow, as under US GAAP. If the company puts interest paid in financing, as most will once IFRS 18 applies, operating cash flow is before interest and the formulas become: FCFF = CFO − interest × tax rate − fixed capital investment; FCFE = CFO − interest paid − fixed capital investment + net borrowing.`],
        ['key', `FCFF = CFO + 稅後利息 − 固定資本投資，屬於所有資金提供者；FCFE = CFO − 固定資本投資 + 借貸淨額，屬於股東。使用公式前要確認利息在哪一類現金流中。`,
                `FCFF = CFO + after-tax interest − fixed capital investment, for all capital providers; FCFE = CFO − fixed capital investment + net borrowing, for shareholders. Check where interest is classified before using the formulas.`]
      ]
    },
    {
      id: 'l3',
      title: [`現金流比率`, `Cash flow ratios`],
      blocks: [
        ['tbl', {
          head: [[`比率`, `Ratio`], [`公式`, `Formula`], [`量度`, `Measures`]],
          rows: [
            [[`現金流對收入`, `Cash flow to revenue`], [`CFO ÷ 收入`, `CFO ÷ revenue`], [`每一元收入產生多少經營現金`, `Operating cash per dollar of revenue`]],
            [[`現金資產回報率`, `Cash return on assets`], [`CFO ÷ 平均總資產`, `CFO ÷ average total assets`], [`資產產生現金的能力`, `How well assets generate cash`]],
            [[`現金股本回報率`, `Cash return on equity`], [`CFO ÷ 平均股東權益`, `CFO ÷ average equity`], [`股東資金產生現金的能力`, `How well equity generates cash`]],
            [[`現金對經營利潤`, `Cash to income`], [`CFO ÷ 經營利潤`, `CFO ÷ operating income`], [`利潤轉化為現金的程度`, `How far profit turns into cash`]],
            [[`每股現金流`, `Cash flow per share`], [`(CFO − 優先股息) ÷ 加權平均股數`, `(CFO − preferred dividends) ÷ weighted average shares`], [`每股的經營現金`, `Operating cash per share`]],
            [[`債務覆蓋率`, `Debt coverage`], [`CFO ÷ 總債務`, `CFO ÷ total debt`], [`以經營現金償還債務的能力`, `Ability to repay debt from operating cash`]],
            [[`利息覆蓋率（現金）`, `Interest coverage (cash)`], [`(CFO + 已付利息 + 已付稅款) ÷ 已付利息`, `(CFO + interest paid + taxes paid) ÷ interest paid`], [`以現金支付利息的能力`, `Ability to pay interest from cash`]],
            [[`再投資比率`, `Reinvestment`], [`CFO ÷ 購買長期資產的現金`, `CFO ÷ cash paid for long-term assets`], [`以經營現金支付投資的能力`, `Ability to fund investment from operations`]],
            [[`股息支付比率`, `Dividend payment`], [`CFO ÷ 已付股息`, `CFO ÷ dividends paid`], [`以經營現金支付股息的能力`, `Ability to pay dividends from operations`]]
          ]
        }],
        ['ex', `例子：計算現金流比率`, `Example: computing cash flow ratios`,
              `一間公司的 CFO 是 600，收入 4,000，經營利潤 500，平均總資產 5,000，總債務 1,500，已付利息 60，已付稅款 120，購買長期資產 400，已付股息 150。現金流對收入 = 600 ÷ 4,000 = 15%；現金資產回報率 = 600 ÷ 5,000 = 12%；現金對經營利潤 = 600 ÷ 500 = 1.2；債務覆蓋率 = 600 ÷ 1,500 = 40%；利息覆蓋率 = (600 + 60 + 120) ÷ 60 = 13 倍；再投資比率 = 600 ÷ 400 = 1.5；股息支付比率 = 600 ÷ 150 = 4。`,
              `A company has CFO of 600, revenue 4,000, operating income 500, average total assets 5,000, total debt 1,500, interest paid 60, taxes paid 120, spending on long-term assets 400 and dividends paid 150. Cash flow to revenue = 600 ÷ 4,000 = 15%; cash return on assets = 600 ÷ 5,000 = 12%; cash to income = 600 ÷ 500 = 1.2; debt coverage = 600 ÷ 1,500 = 40%; interest coverage = (600 + 60 + 120) ÷ 60 = 13 times; reinvestment = 600 ÷ 400 = 1.5; dividend payment = 600 ÷ 150 = 4.`],
        ['p', `再投資比率大於 1，代表經營現金足以支付長期投資；小於 1 則要靠融資或出售資產補足。現金對經營利潤持續低於 1，是利潤質素的警號之一（見「財務報告質素」單元）。`,
              `A reinvestment ratio above 1 means operating cash covers long-term investment; below 1, financing or asset sales must fill the gap. Cash to income persistently below 1 is one warning sign about earnings quality (see the Financial Reporting Quality module).`],
        ['key', `表現比率量度經營現金流相對收入、資產、權益和利潤的大小；覆蓋比率量度以經營現金支付債務、利息、投資和股息的能力。`,
                `Performance ratios compare operating cash flow with revenue, assets, equity and profit; coverage ratios measure the ability to meet debt, interest, investment and dividends from operating cash.`]
      ]
    }
  ],
  quiz: [
    [`一間公司的 CFO 為負數、CFI 為大幅負數、CFF 為正數，最可能處於哪一個階段？`, `A company with negative CFO, large negative CFI and positive CFF is most likely at which stage?`,
      [[`初創或高速增長`, `Start-up or fast growth`], [`成熟而穩定`, `A mature, stable business`], [`收縮或重組`, `Shrinking or restructuring`]], 0,
      `經營未產生現金，要靠融資支持投資。`, `Operations burn cash and financing funds the investment.`],
    [`以下哪一項會令經營現金流短期上升，但難以持續？`, `Which would lift operating cash flow for a while but cannot last?`,
      [[`銷量穩定增長`, `Steady growth in sales volume`], [`延遲付款給供應商`, `Paying suppliers later`], [`提高產品毛利率`, `A higher gross margin on products`]], 1,
      `應付帳款不能無限延長，供應商最終會要求付款。`, `Payables cannot be stretched forever; suppliers will want paying.`],
    [`CFO 800、稅後利息 60、固定資本投資 500（利息已在 CFO 中扣除）。FCFF 是多少？`, `CFO is 800, after-tax interest 60 and fixed capital investment 500, with interest deducted in CFO. What is FCFF?`,
      [[`240`, `240`], [`300`, `300`], [`360`, `360`]], 2,
      `800 + 60 − 500 = 360。`, `800 + 60 − 500 = 360.`],
    [`CFO 700、固定資本投資 450、新借入 200、還款 120。FCFE 是多少？`, `CFO is 700, fixed capital investment 450, new borrowing 200 and repayments 120. What is FCFE?`,
      [[`330`, `330`], [`250`, `250`], [`450`, `450`]], 0,
      `700 − 450 + (200 − 120) = 330。`, `700 − 450 + (200 − 120) = 330.`],
    [`FCFF 與 FCFE 的主要分別是甚麼？`, `What mainly separates FCFF from FCFE?`,
      [[`FCFE 未扣除資本投資`, `FCFE is before capital spending`], [`FCFE 扣除了付給債權人的現金流`, `FCFE is after cash flows to lenders`], [`FCFF 只屬於股東`, `FCFF belongs only to shareholders`]], 1,
      `FCFF 屬於所有資金提供者；FCFE 只屬於股東。`, `FCFF goes to all capital providers; FCFE only to shareholders.`],
    [`CFO 300、已付利息 30、已付稅款 70。現金利息覆蓋率是多少？`, `CFO is 300, interest paid 30 and taxes paid 70. What is cash interest coverage?`,
      [[`10.0 倍`, `10.0 times`], [`12.3 倍`, `12.3 times`], [`13.3 倍`, `13.3 times`]], 2,
      `(300 + 30 + 70) ÷ 30 = 13.3 倍。`, `(300 + 30 + 70) ÷ 30 = 13.3 times.`],
    [`再投資比率小於 1 代表甚麼？`, `What does a reinvestment ratio below 1 mean?`,
      [[`經營現金不足以支付長期投資`, `Operating cash does not cover long-term investment`], [`公司沒有任何借貸`, `The company has no borrowing`], [`公司派發的股息太少`, `The company pays too little in dividends`]], 0,
      `缺口要靠融資或出售資產填補。`, `The gap must come from financing or asset sales.`],
    [`公司把已付利息 40 列入融資活動，CFO 是 500，固定資本投資 300，沒有新借貸。FCFE 是多少？`, `A firm puts interest paid of 40 in financing; CFO is 500, fixed capital investment 300, and there is no net borrowing. What is FCFE?`,
      [[`200`, `200`], [`160`, `160`], [`240`, `240`]], 1,
      `CFO 未扣利息，所以 FCFE = 500 − 40 − 300 = 160。`, `CFO is before interest, so FCFE = 500 − 40 − 300 = 160.`]
  ],
  terms: [
    [`公司自由現金流`, `Free cash flow to the firm (FCFF)`, `可分配給債權人和股東的現金流。`, `Cash flow available to lenders and shareholders together.`],
    [`股權自由現金流`, `Free cash flow to equity (FCFE)`, `付清債權人後可分配給股東的現金流。`, `Cash flow available to shareholders after lenders are paid.`],
    [`固定資本投資`, `Fixed capital investment`, `購買長期資產的支出減出售長期資產的收入。`, `Spending on long-term assets less proceeds from selling them.`],
    [`營運資金投資`, `Working capital investment`, `營運資金增加所需的現金。`, `Cash needed for an increase in working capital.`],
    [`借貸淨額`, `Net borrowing`, `新借入減去償還的債務。`, `New debt less repayments.`],
    [`共同比現金流量表`, `Common-size cash flow statement`, `以收入或總流入、流出百分比表示的現金流量表。`, `A cash flow statement as percentages of revenue or of total flows.`],
    [`現金流對收入`, `Cash flow to revenue`, `CFO ÷ 收入。`, `CFO ÷ revenue.`],
    [`現金對經營利潤`, `Cash to income`, `CFO ÷ 經營利潤。`, `CFO ÷ operating income.`],
    [`債務覆蓋率`, `Debt coverage`, `CFO ÷ 總債務。`, `CFO ÷ total debt.`],
    [`再投資比率`, `Reinvestment ratio`, `CFO ÷ 購買長期資產的現金。`, `CFO ÷ cash paid for long-term assets.`],
    [`股息支付比率`, `Dividend payment ratio`, `CFO ÷ 已付股息。`, `CFO ÷ dividends paid.`],
    [`每股現金流`, `Cash flow per share`, `(CFO − 優先股息) ÷ 加權平均股數。`, `(CFO − preferred dividends) ÷ weighted average shares.`]
  ]
});
