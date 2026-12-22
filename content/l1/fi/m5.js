/* CFA Level I · Fixed Income · LM5 — Fixed-Income Markets for Government Issuers (original content) */
IF.addModule({
  id: 'fi5',
  intro: [
    `政府是全球最大的債券發行人。本單元先介紹主權政府怎樣以本國和外國貨幣借款、以拍賣發行債券，再比較地方政府、準政府機構和超國家機構的資金來源、債券種類和信用特點。`,
    `Governments are the world's largest bond issuers. This module first explains how sovereign governments borrow in local and foreign currencies and sell bonds at auction, then compares the funding sources, bond types and credit features of local governments, quasi-government entities and supranational agencies.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`主權政府的融資和拍賣`, `Sovereign funding and auctions`],
      blocks: [
        ['p', `主權政府的主要收入來自稅收。開支高於收入時，政府以發債填補赤字，亦要為到期的舊債再融資。以本國貨幣借款的已發展國家政府，可以加稅或由中央銀行創造貨幣償債，所以本幣債務的違約風險很低，主要風險是通脹和匯率。以外幣借款則不同：政府不能印製外幣，要靠出口收入和外匯儲備償還，所以違約風險較高，新興市場的美元債券就是例子。`,
              `A sovereign government's main income is taxes. When spending exceeds revenue, it borrows to cover the deficit and to refinance maturing debt. A developed-market government borrowing in its own currency can raise taxes or have the central bank create money to repay, so its local-currency default risk is very low; the main risks are inflation and the exchange rate. Foreign-currency borrowing is different: a government cannot print foreign currency and must repay from export earnings and reserves, so default risk is higher, as with emerging markets' US-dollar bonds.`],
        ['tbl', {
          head: [[`種類`, `Type`], [`年期`, `Maturity`], [`特點`, `Features`]],
          rows: [
            [[`國庫券`, `Bills`], [`一年或以下`, `One year or less`], [`以折讓發行，沒有票息`, `Issued at a discount, no coupon`]],
            [[`中期債券`, `Notes`], [`約二至十年`, `About two to ten years`], [`定期付息，通常每半年一次`, `Regular coupons, usually semi-annual`]],
            [[`長期債券`, `Bonds`], [`十年以上`, `Over ten years`], [`定期付息，部分長達三十年或以上`, `Regular coupons; some run thirty years or more`]],
            [[`其他`, `Others`], [`不同年期`, `Various`], [`通脹掛鈎債券、浮息票據、綠色債券`, `Inflation-linked bonds, floating-rate notes, green bonds`]]
          ]
        }],
        ['h3', `以拍賣發行`, `Selling bonds at auction`],
        ['p', `大部分主權債券以公開拍賣發行，並按預先公佈的時間表定期舉行，令市場可以預計供應。一級交易商（primary dealer）通常有責任在每次拍賣投標，並在二級市場提供報價。投標分兩類：`,
              `Most sovereign bonds are sold at public auctions on a pre-announced calendar, so the market can anticipate supply. Primary dealers are usually obliged to bid at every auction and to quote prices in the secondary market. There are two kinds of bids:`],
        ['ul', [`<b>競爭性投標</b>：投標者列明願意接受的孳息率和數量，孳息率越低（價格越高）越優先獲分配。`,
                `<b>非競爭性投標</b>：投標者只列明數量，接受拍賣決定的孳息率；數量有上限，多數由較小的投資者使用，並優先獲全數分配。`],
               [`<b>Competitive bids</b>: the bidder states the yield and amount it will accept; the lowest yields (highest prices) are filled first.`,
                `<b>Non-competitive bids</b>: the bidder states only an amount and accepts the yield the auction sets; amounts are capped, mostly used by smaller investors, and filled in full first.`]],
        ['p', `拍賣先滿足非競爭性投標，再由最低孳息率開始分配競爭性投標，直至售完。最後獲分配的孳息率稱為截止孳息率（stop-out yield），在這個孳息率的投標可能只按比例獲部分分配。至於中標者付甚麼價格，有兩種拍賣方式：`,
              `The auction fills non-competitive bids first, then competitive bids from the lowest yield up until the issue is sold. The highest yield filled is the stop-out yield, and bids at that yield may be filled only pro rata. What winning bidders pay depends on the auction type:`],
        ['ul', [`<b>單一價格拍賣</b>（single-price，又稱 uniform 或荷蘭式）：全部中標者都按截止孳息率對應的價格付款。`,
                `<b>多重價格拍賣</b>（multiple-price，又稱 discriminatory）：每個中標者按自己出價的孳息率對應的價格付款。`],
               [`<b>Single-price</b> (uniform or Dutch) auction: all winners pay the price at the stop-out yield.`,
                `<b>Multiple-price</b> (discriminatory) auction: each winner pays the price at its own bid yield.`]],
        ['ex', `例子：一次國債拍賣`, `Example: a government bond auction`,
              `政府發行 1,000（百萬元，下同）十年期債券，非競爭性投標共 100，所以競爭性投標可分配 900。競爭性投標按孳息率由低至高排列：3.10% 200、3.12% 300、3.13% 250、3.15% 300、3.18% 200。前三組共 750 全數獲分配，餘下 150 分配給 3.15% 的投標，按比例得到 150 ÷ 300 = 50%；3.18% 的投標落空。截止孳息率是 3.15%。在單一價格拍賣中，全部中標者（包括非競爭性投標）都按 3.15% 的價格付款；在多重價格拍賣中，出價 3.10% 的投標者按 3.10% 的較高價格付款。`,
              `A government sells 1,000 (in millions) of ten-year bonds; non-competitive bids total 100, leaving 900 for competitive bids. Sorted by yield, the competitive bids are: 3.10% for 200, 3.12% for 300, 3.13% for 250, 3.15% for 300 and 3.18% for 200. The first three groups, 750 in all, are filled in full; the remaining 150 goes to the 3.15% bids, which get 150 ÷ 300 = 50% pro rata; the 3.18% bids get nothing. The stop-out yield is 3.15%. In a single-price auction every winner, non-competitive bidders included, pays the price at 3.15%; in a multiple-price auction the 3.10% bidders pay the higher price that 3.10% implies.`],
        ['p', `主權債券的二級市場通常是全國流動性最高的債券市場，最新發行的基準債券（on-the-run）交易最活躍，較舊的發行（off-the-run）孳息率往往略高，反映流動性較低。由於本幣主權債券被視為接近無違約風險，它們的孳息率構成其他債券定價的基準曲線。中央銀行在量化寬鬆期間大量買入政府債券，亦成為重要的持有人。`,
              `A country's sovereign bond market is usually its most liquid bond market. The newest benchmark (on-the-run) issues trade most actively, while older (off-the-run) issues often yield slightly more, reflecting lower liquidity. Because local-currency sovereign bonds are treated as close to default-free, their yields form the benchmark curve used to price other bonds. Central banks that bought large amounts during quantitative easing have also become major holders.`],
        ['ca', `加拿大銀行作為聯邦政府的財務代理，負責舉行政府債券和國庫券的拍賣。國庫券每兩星期拍賣一次，主要年期是三個月、六個月和一年；政府債券的基準年期是 2、3、5、10 和 30 年。聯邦政府的債務絕大部分以加元計價，外幣借款規模很小，主要用來為外匯儲備融資。`,
               `The Bank of Canada, as the federal government's fiscal agent, runs the auctions of government bonds and treasury bills. Treasury bills are auctioned every two weeks, mainly at three-month, six-month and one-year terms; the benchmark bond maturities are 2, 3, 5, 10 and 30 years. Almost all federal debt is in Canadian dollars; foreign-currency borrowing is small and mainly funds the foreign exchange reserves.`],
        ['key', `以本幣借款的主權政府可以加稅或創造貨幣，違約風險很低；外幣債務風險較高。主權債券以拍賣發行：非競爭性投標先獲分配，競爭性投標由最低孳息率開始分配至截止孳息率。單一價格拍賣全部按截止孳息率付款，多重價格拍賣按各自的出價付款。`,
                `Sovereigns borrowing in their own currency can raise taxes or create money, so default risk is very low; foreign-currency debt is riskier. Sovereign bonds are auctioned: non-competitive bids are filled first, then competitive bids from the lowest yield up to the stop-out yield. In a single-price auction everyone pays at the stop-out yield; in a multiple-price auction each pays at its own bid.`]
      ]
    },
    {
      id: 'l2',
      title: [`地方政府、準政府機構和超國家機構`, `Local governments, quasi-government entities and supranationals`],
      blocks: [
        ['tbl', {
          head: [[`發行人`, `Issuer`], [`還款來源`, `Repayment source`], [`信用特點`, `Credit features`]],
          rows: [
            [[`地方政府（州、省、市）`, `Local governments (states, provinces, cities)`], [`稅收、收費、中央政府的轉移支付`, `Taxes, fees and transfers from the central government`], [`不能發行貨幣，息差高於主權債券`, `Cannot print money; spreads above sovereign bonds`]],
            [[`準政府機構`, `Quasi-government entities`], [`業務收入，加上政府的明確或隱含支持`, `Business income plus explicit or implied government support`], [`有政府明確擔保的，信用接近主權`, `Near-sovereign credit if explicitly guaranteed`]],
            [[`超國家機構`, `Supranational agencies`], [`貸款收入、成員國的實繳和待繳資本`, `Loan income and members' paid-in and callable capital`], [`多數是 AAA 級`, `Mostly AAA`]]
          ]
        }],
        ['h3', `地方政府`, `Local governments`],
        ['p', `地方政府主要靠稅收、收費和中央政府的轉移支付應付開支，基建投資則以發債融資。由於不能發行貨幣，很多地方政府的經常性預算受平衡預算規定限制，借款主要用於資本開支。地方政府債券主要有兩類：`,
              `Local governments meet spending from taxes, fees and central-government transfers, and fund infrastructure with debt. Because they cannot print money, many face balanced-budget rules on their operating budgets and borrow mainly for capital spending. Their bonds come in two main kinds:`],
        ['ul', [`<b>一般責任債券</b>（general obligation bond）：以發行機構的徵稅權力作保證，由整體收入償還。`,
                `<b>收益債券</b>（revenue bond）：只以特定項目的收入償還，例如收費道路、機場或供水系統，所以風險較高，孳息率亦較高，通常附有收費水平和儲備帳戶等條款保障投資者。`],
               [`<b>General obligation bonds</b>: backed by the issuer's power to tax and repaid from its general revenue.`,
                `<b>Revenue bonds</b>: repaid only from a specific project's income, such as a toll road, airport or water system, so they are riskier and yield more, usually with covenants such as rate-setting requirements and reserve accounts to protect investors.`]],
        ['p', `美國州和地方政府發行的市政債券（municipal bonds）利息一般免繳聯邦所得稅，所以吸引高稅率的投資者，孳息率低於同等信用的應課稅債券。`,
              `Municipal bonds issued by US state and local governments generally pay interest free of federal income tax, so they appeal to investors in high tax brackets and yield less than taxable bonds of similar credit.`],
        ['ca', `加拿大的省政府是全球規模最大的次主權借款人之一，安大略省和魁北克省的債務尤其龐大。省政府除了發行加元債券，亦在美元、歐元等市場借款。省政府債券的孳息率高於同年期的聯邦政府債券，反映省政府不能發行貨幣，以及較低的流動性。不少城市則透過省級的市政融資機構集中借款，降低成本。`,
               `Canada's provinces are among the world's largest sub-sovereign borrowers, with Ontario's and Quebec's debts especially large. Besides Canadian-dollar bonds, provinces borrow in US dollars, euros and other markets. Provincial bonds yield more than federal bonds of the same maturity, reflecting the provinces' inability to print money and their lower liquidity. Many cities borrow jointly through provincial municipal finance authorities to cut costs.`],
        ['h3', `準政府機構`, `Quasi-government entities`],
        ['p', `準政府機構由政府擁有或支持，負責住房融資、出口信貸、農業和中小企貸款等公共任務。部分機構的債務由政府明確擔保，信用與主權相若；部分只有隱含支持，市場會要求較大的息差。美國的房利美（Fannie Mae）和房地美（Freddie Mac）就是住房融資方面的例子。`,
              `Quasi-government entities are owned or backed by governments and carry out public missions such as housing finance, export credit, and lending to farms and small businesses. Some have debt explicitly guaranteed by the government, giving them near-sovereign credit; others have only implied support, and the market asks for a wider spread. In the US, Fannie Mae and Freddie Mac are examples in housing finance.`],
        ['ca', `加拿大的例子包括加拿大按揭及房屋公司（CMHC）、加拿大出口發展局、加拿大商業發展銀行和加拿大農業信貸公司。這些官方機構（Crown corporations）是政府的代理人，債務最終由聯邦政府承擔。加拿大按揭債券（Canada Mortgage Bonds）由加拿大住房信託發行、CMHC 擔保，因此與聯邦政府債券的息差很小。`,
               `Canadian examples include the Canada Mortgage and Housing Corporation (CMHC), Export Development Canada, the Business Development Bank of Canada and Farm Credit Canada. These Crown corporations act as agents of the government, so their debt is ultimately the federal government's. Canada Mortgage Bonds are issued by the Canada Housing Trust and guaranteed by CMHC, so they trade at only a small spread over federal bonds.`],
        ['h3', `超國家機構`, `Supranational agencies`],
        ['p', `超國家機構由多個國家共同擁有，例如世界銀行（國際復興開發銀行）、亞洲開發銀行、歐洲投資銀行和亞洲基礎設施投資銀行。它們向成員國或發展項目貸款，資金來自成員國的實繳資本、可在需要時要求成員國注入的待繳資本，以及在國際市場發行的債券。由於資本充足、有多個成員國支持，大部分超國家機構獲 AAA 評級，並以多種貨幣發債。它們亦是綠色債券市場的先驅。`,
              `Supranational agencies are owned by several countries, such as the World Bank (International Bank for Reconstruction and Development), the Asian Development Bank, the European Investment Bank and the Asian Infrastructure Investment Bank. They lend to member countries or development projects, funded by members' paid-in capital, callable capital that members must inject if needed, and bonds sold in international markets. With strong capital and many backers, most are rated AAA and borrow in many currencies. They were also pioneers of the green bond market.`],
        ['w', 'sort', {
          title: [`這個發行人屬於哪一類？`, `Which kind of issuer is this?`],
          cats: [[`主權`, `Sovereign`], [`非主權地方政府`, `Non-sovereign local government`], [`準政府機構`, `Quasi-government entity`], [`超國家機構`, `Supranational`]],
          items: [
            { t: [`加拿大政府`, `Government of Canada`], c: 0, x: [`聯邦政府屬主權發行人。`, `The federal government is a sovereign issuer.`] },
            { t: [`安大略省`, `Province of Ontario`], c: 1, x: [`省政府屬非主權地方政府。`, `A province is a non-sovereign local government.`] },
            { t: [`加拿大出口發展局`, `Export Development Canada`], c: 2, x: [`政府擁有、負責出口信貸的官方機構。`, `A government-owned Crown corporation for export credit.`] },
            { t: [`亞洲開發銀行`, `Asian Development Bank`], c: 3, x: [`由多個國家共同擁有。`, `Owned jointly by many countries.`] },
            { t: [`溫哥華市`, `City of Vancouver`], c: 1, x: [`城市屬非主權地方政府。`, `A city is a non-sovereign local government.`] }
          ]
        }],
        ['key', `地方政府靠稅收、收費和轉移支付，不能發行貨幣；一般責任債券以徵稅權保證，收益債券只靠項目收入。準政府機構負責公共任務，政府擔保越明確，信用越接近主權。超國家機構由多國擁有，以資本和債券融資，多數為 AAA 級。`,
                `Local governments rely on taxes, fees and transfers and cannot print money; general obligation bonds are backed by taxing power, revenue bonds only by project income. Quasi-government entities carry out public missions, and the more explicit the government guarantee, the closer their credit is to the sovereign's. Supranationals are owned by several countries, funded by capital and bonds, and mostly rated AAA.`]
      ]
    }
  ],
  quiz: [
    [`為甚麼以本國貨幣借款的已發展國家政府，違約風險很低？`, `Why is default risk very low for a developed-market government borrowing in its own currency?`,
      [[`可以加稅或創造貨幣`, `It can raise taxes or create money`], [`不用支付利息`, `It pays no interest`], [`由國際機構擔保`, `Its debt is guaranteed abroad`]], 0,
      `主要風險變成通脹和匯率，而不是違約。`, `The main risks become inflation and the exchange rate, not default.`],
    [`在單一價格拍賣中，中標者按甚麼價格付款？`, `In a single-price auction, what price do winning bidders pay?`,
      [[`各自出價孳息率對應的價格`, `The price at their own bid yield`], [`截止孳息率對應的價格`, `The price at the stop-out yield`], [`上一次拍賣的價格`, `The price at the previous auction`]], 1,
      `全部中標者支付同一價格。`, `All winners pay the same price.`],
    [`政府拍賣 800 債券，非競爭性投標 80。競爭性投標：2.90% 300、2.95% 250、3.00% 300、3.05% 200。截止孳息率是多少？`, `A government auctions 800 of bonds with 80 of non-competitive bids. Competitive bids: 2.90% for 300, 2.95% for 250, 3.00% for 300, 3.05% for 200. What is the stop-out yield?`,
      [[`2.95%`, `2.95%`], [`3.00%`, `3.00%`], [`3.05%`, `3.05%`]], 1,
      `可分配 720：300 + 250 = 550，餘下 170 分配給 3.00% 的投標。`, `720 is available: 300 + 250 = 550, and the remaining 170 goes to the 3.00% bids.`],
    [`非競爭性投標者會怎樣獲分配債券？`, `How are non-competitive bidders allotted bonds?`,
      [[`按拍賣結果的孳息率`, `At the auction's resulting yield`], [`按自行決定的孳息率`, `At a yield they choose`], [`一定得到最低孳息率`, `Always at the lowest yield bid`]], 0,
      `他們只列明數量，數量有上限。`, `They state only an amount, which is capped.`],
    [`以地方政府的徵稅權力作保證的債券稱為甚麼？`, `A local government bond backed by the power to tax is a…`,
      [[`收益債券`, `revenue bond`], [`資產抵押債券`, `asset-backed bond`], [`一般責任債券`, `general obligation bond`]], 2,
      `收益債券只以特定項目的收入償還。`, `Revenue bonds are repaid only from a specific project's income.`],
    [`省政府債券的孳息率通常高於同年期聯邦政府債券，主要原因是甚麼？`, `Why do provincial bonds usually yield more than federal bonds of the same maturity?`,
      [[`省政府債券一律免稅`, `Provincial bonds are tax-free`], [`不能發行貨幣、流動性較低`, `No money printing, less liquidity`], [`省政府債券年期較短`, `Provincial bonds are always shorter`]], 1,
      `息差反映信用和流動性風險。`, `The spread reflects credit and liquidity risk.`],
    [`以下哪一個是超國家機構？`, `Which of these is a supranational agency?`,
      [[`世界銀行`, `The World Bank`], [`加拿大出口發展局`, `Export Development Canada`], [`魁北克省`, `The Province of Quebec`]], 0,
      `超國家機構由多個國家共同擁有。`, `Supranationals are owned jointly by several countries.`],
    [`加拿大按揭債券的信用質素主要來自甚麼？`, `Where does the credit quality of Canada Mortgage Bonds mainly come from?`,
      [[`個別按揭借款人的收入`, `Individual borrowers' income`], [`發行銀行的資本`, `The issuing bank's capital`], [`CMHC 的擔保`, `A guarantee from CMHC`]], 2,
      `CMHC 是官方機構，債務最終由聯邦政府承擔。`, `CMHC is a Crown corporation, so its obligations are ultimately the federal government's.`]
  ],
  terms: [
    [`主權債券`, `Sovereign bond`, `國家中央政府發行的債券。`, `A bond issued by a national government.`],
    [`國庫券`, `Treasury bill`, `一年或以下、以折讓發行的政府票據。`, `A government bill of a year or less, sold at a discount.`],
    [`一級交易商`, `Primary dealer`, `有責任參與政府債券拍賣並提供報價的交易商。`, `A dealer obliged to bid at government auctions and quote prices.`],
    [`競爭性投標`, `Competitive bid`, `列明孳息率和數量的投標。`, `An auction bid stating a yield and an amount.`],
    [`非競爭性投標`, `Non-competitive bid`, `只列明數量、接受拍賣孳息率的投標。`, `A bid stating only an amount, accepting the auction yield.`],
    [`截止孳息率`, `Stop-out yield`, `拍賣中最後獲分配的最高孳息率。`, `The highest yield filled in an auction.`],
    [`單一價格拍賣`, `Single-price auction`, `全部中標者按截止孳息率付款的拍賣。`, `An auction where all winners pay at the stop-out yield.`],
    [`多重價格拍賣`, `Multiple-price auction`, `中標者按各自出價付款的拍賣。`, `An auction where each winner pays its own bid.`],
    [`舊發行債券`, `Off-the-run bond`, `已有較新發行取代為基準的政府債券。`, `A government bond replaced as benchmark by a newer issue.`],
    [`一般責任債券`, `General obligation bond`, `以地方政府徵稅權保證的債券。`, `A local government bond backed by taxing power.`],
    [`收益債券`, `Revenue bond`, `只以特定項目收入償還的債券。`, `A bond repaid only from a specific project's income.`],
    [`準政府機構`, `Quasi-government entity`, `由政府擁有或支持、負責公共任務的機構。`, `A government-owned or -backed body with a public mission.`],
    [`超國家機構`, `Supranational agency`, `由多個國家共同擁有的國際機構。`, `An international body owned by several countries.`],
    [`待繳資本`, `Callable capital`, `成員國承諾在需要時注入超國家機構的資本。`, `Capital members must inject into a supranational if needed.`]
  ]
});
