/* CFA Level I · Fixed Income · LM15 — Credit Analysis for Government Issuers (original content) */
IF.addModule({
  id: 'fi15',
  intro: [
    `政府的信貸分析與企業不同：主權政府不能被迫清盤，還款意願與還款能力同樣重要；地方政府則不能發行貨幣，要靠稅基、轉移支付或個別項目的收入。本單元說明評估主權和非主權政府信貸時要考慮的質化和量化因素。`,
    `Credit analysis of governments differs from that of companies: a sovereign cannot be forced into liquidation, so its willingness to pay matters as much as its ability; a local government cannot print money and relies on its tax base, transfers or a project's income. This module covers the qualitative and quantitative factors used to assess sovereign and non-sovereign government credit.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`主權政府的信貸分析`, `Sovereign credit analysis`],
      blocks: [
        ['p', `企業違約時，債權人可以透過破產程序接管和出售資產。主權政府則不同：債權人很難在法律上強制執行，政府即使有能力，亦可能基於政治考慮選擇不還款或要求重組。所以主權信貸分析要同時評估還款能力（ability to pay）和還款意願（willingness to pay）。評級機構通常從五方面分析：`,
              `When a company defaults, creditors can take over and sell its assets through bankruptcy. Sovereigns are different: creditors can rarely enforce their claims in court, and a government able to pay may still choose not to, or demand a restructuring, for political reasons. Sovereign credit analysis must therefore assess both the ability to pay and the willingness to pay. Rating agencies usually look at five areas:`],
        ['tbl', {
          head: [[`範疇`, `Area`], [`主要考慮`, `Main considerations`]],
          rows: [
            [[`制度和政治`, `Institutional and political`], [`制度的有效性、法治、貪污程度、制衡機制、政策的可預測性、過去有否履行債務`, `Effective institutions, rule of law, corruption, checks and balances, predictable policy, record of honouring debts`]],
            [[`經濟`, `Economic`], [`人均收入、增長潛力、經濟多元化程度、人口結構`, `Income per head, growth potential, diversification, demographics`]],
            [[`對外`, `External`], [`貨幣是否屬儲備貨幣、經常帳、外債、外匯儲備、對商品出口的依賴`, `Reserve-currency status, the current account, external debt, FX reserves, reliance on commodity exports`]],
            [[`財政`, `Fiscal`], [`政府債務佔 GDP、利息支出佔收入、財政赤字、債務的年期和貨幣結構`, `Government debt to GDP, interest to revenue, deficits, the maturity and currency mix of debt`]],
            [[`貨幣`, `Monetary`], [`中央銀行的獨立性和公信力、通脹紀錄、匯率制度的彈性`, `Central bank independence and credibility, inflation record, exchange-rate flexibility`]]
          ]
        }],
        ['p', `評級機構會分別給予本幣和外幣評級。政府可以加稅或創造貨幣償還本幣債務，但不能印製外幣，外幣債務要靠出口收入、外匯儲備或新借款償還，所以外幣評級通常較低。發行儲備貨幣（例如美元）的國家，外部融資的能力特別強。`,
              `Agencies give separate local-currency and foreign-currency ratings. A government can raise taxes or create money to repay local-currency debt but cannot print foreign currency; foreign debt must be repaid from export earnings, reserves or new borrowing, so the foreign-currency rating is usually lower. Countries that issue a reserve currency, such as the US dollar, have unusually strong access to external funding.`],
        ['ex', `例子：比較兩個國家`, `Example: comparing two countries`,
              `國家甲：政府債務佔 GDP 60%，利息支出佔政府收入 5%，經常帳盈餘，外匯儲備足以應付一年進口，通脹 2%，中央銀行獨立，匯率自由浮動。國家乙：政府債務佔 GDP 45%，但當中一半以美元計價；利息支出佔收入 18%，經常帳赤字，外匯儲備只夠三個月進口，通脹 12%，貨幣與美元掛鈎。乙的債務比率較低，但利息負擔重、依賴外幣借款、對外緩衝薄弱，信貸風險明顯較高。`,
              `Country A: government debt at 60% of GDP, interest at 5% of revenue, a current account surplus, reserves covering a year of imports, 2% inflation, an independent central bank and a floating currency. Country B: debt at 45% of GDP, half of it in US dollars; interest at 18% of revenue, a current account deficit, reserves covering three months of imports, 12% inflation and a currency pegged to the dollar. B's debt ratio is lower, but its heavy interest burden, reliance on foreign-currency borrowing and thin external buffers make its credit risk clearly higher.`],
        ['ca', `加拿大聯邦政府的信用評級一向屬最高級別之一。支持因素包括穩定的制度、獨立的中央銀行、自由浮動的加元，以及幾乎全部以本幣計價的聯邦債務；評級機構關注的則是財政赤字和整體政府（包括省政府）債務水平。`,
               `The federal government of Canada has long been rated among the very highest credits. Supporting factors include stable institutions, an independent central bank, a floating dollar and federal debt almost entirely in Canadian dollars; agencies watch deficits and the debt of the government sector as a whole, provinces included.`],
        ['key', `主權信貸分析要評估還款能力和還款意願，涵蓋制度和政治、經濟、對外、財政和貨幣五方面。外幣債務不能靠印鈔償還，所以外幣評級通常低於本幣評級。單看債務比率並不足夠，利息負擔、債務的貨幣結構和對外緩衝同樣重要。`,
                `Sovereign credit analysis assesses ability and willingness to pay across five areas: institutional and political, economic, external, fiscal and monetary. Foreign-currency debt cannot be repaid by printing money, so foreign-currency ratings are usually lower. Debt ratios alone are not enough; interest burden, currency mix and external buffers matter as much.`]
      ]
    },
    {
      id: 'l2',
      title: [`非主權政府的信貸分析`, `Non-sovereign government credit analysis`],
      blocks: [
        ['p', `州、省和市等地方政府不能發行貨幣，部分有平衡預算的規定，收入來自本地稅收、收費和中央政府的轉移支付。分析時亦要考慮中央政府在危機時會否施以援手，以及當地法律是否容許地方政府破產或重組債務。分析方法按債券類型而不同。`,
              `States, provinces and cities cannot print money, some face balanced-budget rules, and their revenue comes from local taxes, fees and central-government transfers. Analysts also weigh whether the central government would step in during a crisis, and whether local law lets a local government go bankrupt or restructure its debt. The approach depends on the type of bond.`],
        ['h3', `一般責任債券`, `General obligation bonds`],
        ['ul', [`<b>經濟和稅基</b>：人口、收入、就業、行業多元化，決定可徵稅的基礎是否穩固。`,
                `<b>預算表現</b>：經常性收支是否持續平衡或有盈餘，對轉移支付的依賴程度。`,
                `<b>債務負擔</b>：人均債務、債務佔個人收入、償債支出佔收入。`,
                `<b>退休金和其他長期負債</b>：未有足夠資金準備的公務員退休金，是很多地方政府的隱藏負擔。`,
                `<b>流動性和管理</b>：儲備水平、預算的穩健程度和管理質素。`],
               [`<b>Economy and tax base</b>: population, income, employment and industry diversity decide how solid the taxable base is.`,
                `<b>Budget performance</b>: whether operating budgets stay balanced or in surplus, and how much they depend on transfers.`,
                `<b>Debt burden</b>: debt per head, debt to personal income, debt service to revenue.`,
                `<b>Pensions and other long-term liabilities</b>: underfunded public-employee pensions are a hidden burden for many local governments.`,
                `<b>Liquidity and management</b>: reserve levels, budgeting discipline and management quality.`]],
        ['h3', `收益債券`, `Revenue bonds`],
        ['p', `收益債券只以特定項目的收入償還，分析更像企業項目融資：需求是否穩定、收費能力和競爭情況、營運成本，以及最重要的償債覆蓋率（debt service coverage ratio，DSCR）。債券條款通常包括收費契約（rate covenant，要求收費足以維持最低覆蓋率）、償債儲備基金，以及追加債券測試（只有覆蓋率足夠時才可再發債）。`,
              `Revenue bonds are repaid only from a project's income, so the analysis resembles corporate project finance: how steady demand is, pricing power and competition, operating costs and, above all, the debt service coverage ratio (DSCR). Terms usually include a rate covenant (charges must keep coverage above a minimum), a debt service reserve fund and an additional bonds test (more debt only if coverage is sufficient).`],
        ['f', [`償債覆蓋率 = (收入 − 營運開支) ÷ 償債支出（本金 + 利息）`, `DSCR = (revenue − operating expenses) ÷ debt service (principal + interest)`], `收益債券最重要的比率`, `The key ratio for revenue bonds`],
        ['ex', `例子：收費橋樑`, `Example: a toll bridge`,
              `一條收費橋樑每年收入 7,200 萬元，營運開支 2,700 萬元，可用於償債的淨收入 4,500 萬元；每年償債支出 3,000 萬元，償債覆蓋率 1.5 倍，高於收費契約要求的 1.25 倍。如果交通量下跌 20%，收入降至 5,760 萬元而開支不變，淨收入只有 3,060 萬元，覆蓋率跌至 1.02 倍，違反契約，管理機構便要提高收費。`,
              `A toll bridge earns $72 million a year with $27 million of operating costs, leaving $45 million for debt service; annual debt service is $30 million, so the DSCR is 1.5 times, above the 1.25 times its rate covenant requires. If traffic falls 20%, revenue drops to $57.6 million with costs unchanged, net revenue is only $30.6 million and the DSCR falls to 1.02 times, breaching the covenant, so the operator must raise tolls.`],
        ['ca', `分析加拿大的省政府時，重點包括自有收入（稅收，以及部分省份的天然資源特許權費）、聯邦轉移支付（例如均等化補助和醫療轉移支付）、債務佔省內生產總值的比率，以及醫療和教育開支的增長。各省的經濟結構和財政狀況差異很大，評級亦因此有明顯分別。`,
               `Key points in analysing a Canadian province include its own-source revenue (taxes and, for some provinces, natural resource royalties), federal transfers such as equalization and the health transfer, debt to provincial GDP and the growth of health and education spending. Provinces differ widely in economic structure and finances, so their ratings differ markedly too.`],
        ['key', `地方政府不能發行貨幣，依賴稅基和轉移支付。一般責任債券看經濟和稅基、預算表現、債務負擔、退休金負債和流動性；收益債券看項目的需求和成本，以及償債覆蓋率 = (收入 − 營運開支) ÷ 償債支出，並以收費契約、儲備基金和追加債券測試保障投資者。`,
                `Local governments cannot print money and rely on their tax base and transfers. General obligation analysis covers the economy and tax base, budget performance, debt burden, pension liabilities and liquidity; revenue bond analysis covers project demand and costs and the DSCR = (revenue − operating expenses) ÷ debt service, with rate covenants, reserve funds and additional bonds tests protecting investors.`]
      ]
    }
  ],
  quiz: [
    [`主權政府與企業的信貸分析有甚麼重要分別？`, `What is a key difference between sovereign and corporate credit analysis?`,
      [[`主權政府從來沒有違約紀錄`, `Sovereigns have never defaulted on their bonds in history`], [`主權不能被清盤，還款意願很重要`, `They cannot be liquidated, so willingness to pay matters`], [`主權債務全部以外幣發行`, `All sovereign debt is issued in a foreign currency`]], 1,
      `債權人難以強制執行，政府可以選擇不還款。`, `Creditors can rarely enforce claims, and a government can choose not to pay.`],
    [`為甚麼主權的外幣評級通常低於本幣評級？`, `Why is a sovereign's foreign-currency rating usually below its local-currency rating?`,
      [[`外幣債務的利率較低`, `Foreign debt carries lower rates`], [`外幣債務的年期較短`, `Foreign debt has shorter maturities`], [`政府不能印製外幣償債`, `It cannot print foreign currency`]], 2,
      `外幣債務要靠出口收入和外匯儲備償還。`, `Foreign debt must be repaid from exports and reserves.`],
    [`以下哪一項屬於主權信貸分析的對外因素？`, `Which of these is an external factor in sovereign credit analysis?`,
      [[`外匯儲備相對短期外債`, `FX reserves against short-term debt`], [`中央銀行的獨立性和公信力`, `Central bank independence and credibility`], [`法治和貪污程度`, `The rule of law and level of corruption`]], 0,
      `後兩項分別屬貨幣和制度因素。`, `The other two are monetary and institutional factors.`],
    [`以下哪個比率最能反映主權政府的債務負擔能力？`, `Which ratio best shows a sovereign's debt affordability?`,
      [[`利息支出佔政府收入`, `Interest expense to government revenue`], [`人口每年的增長率`, `The yearly rate of population growth`], [`股市市值佔 GDP`, `Stock market capitalisation to GDP`]], 0,
      `利息佔收入越高，可用於其他開支的資源越少。`, `The more revenue goes to interest, the less is left for anything else.`],
    [`一個收費項目的淨收入 3,600 萬元，每年償債支出 2,400 萬元。償債覆蓋率是多少？`, `A toll project has net revenue of 36 million and annual debt service of 24 million. What is its DSCR?`,
      [[`0.67 倍`, `0.67 times`], [`1.5 倍`, `1.5 times`], [`2.5 倍`, `2.5 times`]], 1,
      `36 ÷ 24 = 1.5 倍。`, `36 ÷ 24 = 1.5 times.`],
    [`分析收益債券時，重點是甚麼？`, `What is the focus when analysing a revenue bond?`,
      [[`地方政府的整體稅基`, `The local government's whole tax base`], [`中央政府的外匯儲備`, `The central government's FX reserves`], [`項目收入和償債覆蓋率`, `Project income and debt service coverage`]], 2,
      `收益債券只以項目的收入償還。`, `Revenue bonds are repaid only from the project's income.`],
    [`分析一般責任債券時，重點是甚麼？`, `What is the focus when analysing a general obligation bond?`,
      [[`稅基、預算表現和債務負擔`, `Tax base, budgets and debt burden`], [`單一項目的收費收入`, `One project's toll income`], [`發行銀行的資本比率`, `The issuing bank's capital ratio`]], 0,
      `一般責任債券以徵稅權力和整體收入償還。`, `GO bonds are repaid from taxing power and general revenue.`],
    [`與主權政府比較，地方政府信貸的主要弱點是甚麼？`, `Compared with a sovereign, what is a local government's main credit weakness?`,
      [[`不能徵稅`, `It cannot tax`], [`不能發行貨幣`, `It cannot print money`], [`不能發債`, `It cannot borrow`]], 1,
      `地方政府要靠稅收、收費和轉移支付償債。`, `It must repay from taxes, fees and transfers.`]
  ],
  terms: [
    [`還款能力`, `Ability to pay`, `借款人在財務上能否償還債務。`, `Whether a borrower can afford to repay.`],
    [`還款意願`, `Willingness to pay`, `借款人是否願意償還，主權信貸特別重要。`, `Whether a borrower chooses to repay; key for sovereigns.`],
    [`本幣評級`, `Local-currency rating`, `對以本國貨幣計價債務的評級。`, `A rating of debt in the issuer's own currency.`],
    [`外幣評級`, `Foreign-currency rating`, `對以外幣計價債務的評級，通常較低。`, `A rating of foreign-currency debt, usually lower.`],
    [`外匯儲備`, `Foreign exchange reserves`, `中央銀行持有的外幣資產，用於支付進口和償還外債。`, `Foreign assets held by the central bank to pay for imports and foreign debt.`],
    [`經常帳`, `Current account`, `一國與外國之間的貨物、服務和收入往來的淨額。`, `A country's net trade in goods, services and income with the rest of the world.`],
    [`償債覆蓋率`, `Debt service coverage ratio (DSCR)`, `可用於償債的淨收入除以償債支出。`, `Net revenue available for debt service divided by debt service.`],
    [`收費契約`, `Rate covenant`, `要求收費足以維持最低償債覆蓋率的條款。`, `A covenant requiring charges high enough to keep minimum coverage.`],
    [`償債儲備基金`, `Debt service reserve fund`, `預留以應付收入短缺時償債的資金。`, `Money set aside to pay debt service if revenue falls short.`],
    [`追加債券測試`, `Additional bonds test`, `只有償債覆蓋率足夠時才可發行新債的條款。`, `A covenant allowing new debt only if coverage is sufficient.`]
  ]
});
