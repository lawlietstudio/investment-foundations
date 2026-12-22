/* CFA Level I · Fixed Income · LM18 — Asset-Backed Security (ABS) Instrument and Market Features (original content) */
IF.addModule({
  id: 'fi18',
  intro: [
    `資產抵押證券的風險取決於資產池和保護投資者的結構。本單元介紹內部和外部信用增強，說明汽車貸款和信用卡應收款兩種主要非按揭資產抵押證券的現金流和風險，再解釋抵押債務證券（CDO）的結構、現金流和風險。`,
    `The risk of an asset-backed security depends on its pool and on the structure protecting investors. This module covers internal and external credit enhancement, explains the cash flows and risks of the two main non-mortgage ABS, auto loans and credit card receivables, then explains the structure, cash flows and risks of collateralised debt obligations (CDOs).`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`信用增強`, `Credit enhancement`],
      blocks: [
        ['p', `信用增強（credit enhancement）令較優先的分層在資產池出現損失時仍受保障，令它們可以獲得比資產池本身更高的評級。信用增強分為內部和外部兩類：`,
              `Credit enhancement protects the more senior tranches when the pool suffers losses, letting them earn ratings above the pool's own quality. It comes in internal and external forms:`],
        ['ul', [`<b>次級安排</b>（subordination）：即信用分層，較次級的分層先承擔損失。`,
                `<b>超額抵押</b>（overcollateralisation）：資產池的本金多於發行的證券，例如以 1,050 的貸款支持 1,000 的證券，多出的 50 先吸收損失。`,
                `<b>超額息差</b>（excess spread）：資產池的利息收入高於支付給證券的票息和各項費用，差額每期可以先用來吸收損失或累積儲備。`,
                `<b>儲備帳戶</b>（reserve account）：交易開始時存入的現金儲備，或以超額息差逐步累積的帳戶，在現金不足時動用。`,
                `<b>外部信用增強</b>：第三方的擔保，例如銀行的信用證或金融擔保公司的保證。保障只會與擔保人一樣好：2008 年多家金融擔保公司被大幅降級，受其擔保的證券亦隨之被降級，此後這種增強已很少見。`],
               [`<b>Subordination</b>: credit tranching, where junior tranches take losses first.`,
                `<b>Overcollateralisation</b>: the pool's principal exceeds the securities issued; for example, 1,050 of loans back 1,000 of securities, and the extra 50 absorbs losses first.`,
                `<b>Excess spread</b>: the pool's interest income exceeds the coupons paid on the securities plus fees, and the difference can absorb losses or build reserves each period.`,
                `<b>Reserve accounts</b>: a cash reserve deposited at closing, or an account built up from excess spread, drawn on when cash falls short.`,
                `<b>External credit enhancement</b>: a third-party guarantee, such as a bank letter of credit or a financial guarantor's insurance. It is only as good as the guarantor: when several financial guarantors were sharply downgraded in 2008, the securities they backed were downgraded too, and this form is now rare.`]],
        ['ex', `例子：一宗汽車貸款證券化的層層保障`, `Example: layers of protection in an auto loan deal`,
              `資產池是 1,050 的汽車貸款，平均利率 7.5%；發行的證券合共 1,000，加權平均票面利率 5.0%，服務費每年約 1.0%。第一層保障是超額息差：每年約 1,050 × 7.5% − 1,000 × 5.0% − 1,050 × 1.0% ≈ 18.3，即每年資產池的損失低於約 1.7% 時，連超額抵押都毋須動用。第二層是 50 的超額抵押；第三層是次級分層；之後才輪到優先級。`,
              `The pool holds 1,050 of car loans at an average 7.5%; the securities total 1,000 with a weighted average coupon of 5.0%, and servicing costs about 1.0% a year. The first layer of protection is excess spread: about 1,050 × 7.5% − 1,000 × 5.0% − 1,050 × 1.0% ≈ 18.3 a year, so annual pool losses below about 1.7% do not even touch the overcollateralisation. The second layer is the 50 of overcollateralisation, the third the subordinated tranches, and only then the senior.`],
        ['w', 'sort', {
          title: [`這種信用增強屬於哪一類？`, `Which kind of credit enhancement is this?`],
          cats: [[`內部`, `Internal`], [`外部`, `External`]],
          items: [
            { t: [`次級分層先承擔損失`, `Junior tranches take losses first`], c: 0, x: [`次級安排來自交易本身的結構。`, `Subordination comes from the deal's own structure.`] },
            { t: [`銀行提供的信用證`, `A letter of credit from a bank`], c: 1, x: [`保障來自第三方。`, `The protection comes from a third party.`] },
            { t: [`資產池利息高於證券票息的部分`, `Pool interest above the securities' coupons`], c: 0, x: [`這是超額息差。`, `This is excess spread.`] },
            { t: [`以 1,080 的貸款支持 1,000 的證券`, `1,080 of loans backing 1,000 of securities`], c: 0, x: [`這是超額抵押。`, `This is overcollateralisation.`] },
            { t: [`金融擔保公司保證按時付息還本`, `A financial guarantor insures timely payment`], c: 1, x: [`保障只會與擔保人一樣好。`, `It is only as good as the guarantor.`] }
          ]
        }],
        ['key', `內部信用增強包括次級安排、超額抵押、超額息差和儲備帳戶；外部信用增強是第三方擔保，保障只會與擔保人一樣好。多層保障令優先級可以獲得高於資產池本身的評級。`,
                `Internal credit enhancement includes subordination, overcollateralisation, excess spread and reserve accounts; external enhancement is a third-party guarantee, only as good as the guarantor. Layered protection lets senior tranches earn ratings above the pool's own quality.`]
      ]
    },
    {
      id: 'l2',
      title: [`汽車貸款和信用卡資產抵押證券`, `Auto loan and credit card ABS`],
      blocks: [
        ['h3', `汽車貸款資產抵押證券`, `Auto loan ABS`],
        ['p', `汽車貸款是攤還貸款：每月還款包括利息和本金，所以證券的現金流包括利息、按時間表償還的本金、提早還款（借款人提早還清、換車或轉按），以及違約後出售汽車的回收款。結構通常是按次序償還的優先級和次級分層，加上超額抵押、儲備帳戶和超額息差。主要風險是借款人違約和二手車價格下跌（影響回收）；提早還款風險則較按揭小，因為汽車貸款年期短、金額小，借款人很少因利率下跌而轉按。按借款人信用，可以分為優質（prime）和次級（subprime）汽車貸款資產抵押證券，後者需要更多信用增強。`,
              `Car loans amortise: each monthly payment covers interest and principal, so the securities' cash flows consist of interest, scheduled principal, prepayments (borrowers paying off early, trading in or refinancing) and recoveries from selling cars after defaults. Structures usually have sequential senior and subordinated tranches plus overcollateralisation, a reserve account and excess spread. The main risks are borrower default and falling used-car prices, which cut recoveries; prepayment risk is smaller than for mortgages, because car loans are short and small and borrowers rarely refinance when rates fall. By borrower credit, deals are prime or subprime auto ABS, the latter needing more credit enhancement.`],
        ['h3', `信用卡資產抵押證券`, `Credit card ABS`],
        ['p', `信用卡應收款沒有固定還款時間表，持卡人可以隨時借款和還款，屬於循環（revolving）資產。發行人通常設立一個主信託（master trust），把大量信用卡帳戶的應收款放入信託，再分多批（series）發行證券。現金流包括持卡人支付的利息（finance charges）、各項費用和本金還款。`,
              `Credit card receivables have no fixed repayment schedule, since cardholders borrow and repay whenever they like: they are revolving assets. Issuers usually set up a master trust holding the receivables of many card accounts and issue securities from it in several series. Cash flows consist of the interest (finance charges) cardholders pay, fees and principal repayments.`],
        ['ul', [`<b>循環期</b>（revolving 或 lockout period）：通常為期數年，投資者只收利息，持卡人償還的本金用來購買新的應收款，令資產池規模維持不變。`,
                `<b>攤還期</b>：循環期結束後，本金才開始分配給投資者，通常按計劃分期或在指定日期一次過償還。`,
                `<b>提早攤還</b>（early amortisation）：如果資產池表現轉差，例如超額息差連續數月低於零，或服務機構出現問題，循環期會提早結束，本金立即開始償還，保障投資者。`],
               [`<b>Revolving (lockout) period</b>: usually several years, during which investors receive only interest and principal repaid by cardholders buys new receivables, keeping the pool's size steady.`,
                `<b>Amortisation period</b>: after the revolving period, principal starts flowing to investors, usually in planned instalments or in one payment on a set date.`,
                `<b>Early amortisation</b>: if the pool deteriorates, for example if excess spread stays below zero for several months or the servicer runs into trouble, the revolving period ends early and principal starts repaying at once, protecting investors.`]],
        ['tbl', {
          head: [[`方面`, `Aspect`], [`汽車貸款資產抵押證券`, `Auto loan ABS`], [`信用卡資產抵押證券`, `Credit card ABS`]],
          rows: [
            [[`資產`, `Assets`], [`攤還貸款，有固定還款時間表`, `Amortising loans with set schedules`], [`循環應收款，沒有固定時間表`, `Revolving receivables with no schedule`]],
            [[`本金分配`, `Principal to investors`], [`由一開始就按月分配`, `Paid monthly from the start`], [`循環期內不分配，之後才償還`, `None during the revolving period, then repaid`]],
            [[`結構`, `Structure`], [`通常是獨立的資產池`, `Usually a standalone pool`], [`主信託，分多批發行`, `A master trust issuing several series`]],
            [[`主要風險`, `Main risks`], [`違約、二手車價格、少量提早還款`, `Defaults, used-car prices, modest prepayment`], [`撇帳、收益率下降、提早攤還`, `Charge-offs, falling yields, early amortisation`]]
          ]
        }],
        ['ca', `加拿大幾間大型銀行都透過信用卡應收款信託發行信用卡資產抵押證券，汽車製造商的融資公司亦經常把加拿大的汽車貸款和租賃證券化，部分以美元在美國市場發行。`,
               `Canada's big banks all issue credit card ABS through credit card receivables trusts, and carmakers' finance companies regularly securitise Canadian car loans and leases, some of them sold in US dollars in the US market.`],
        ['key', `汽車貸款資產抵押證券以攤還貸款為基礎，現金流包括利息、本金、提早還款和回收款，主要風險是違約和二手車價格。信用卡資產抵押證券以循環應收款為基礎，透過主信託發行；循環期內只付利息，表現轉差時觸發提早攤還。`,
                `Auto loan ABS rest on amortising loans, with cash flows from interest, principal, prepayments and recoveries, and their main risks are defaults and used-car prices. Credit card ABS rest on revolving receivables issued through a master trust; they pay only interest during the revolving period, and early amortisation is triggered if performance deteriorates.`]
      ]
    },
    {
      id: 'l3',
      title: [`抵押債務證券`, `Collateralised debt obligations`],
      blocks: [
        ['p', `抵押債務證券（collateralised debt obligation，CDO）以一個分散的債務組合作支持，再分成不同評級的分層發行。按資產種類，主要有：`,
              `A collateralised debt obligation (CDO) is backed by a diversified portfolio of debt and issued in tranches with different ratings. By the type of collateral, the main kinds are:`],
        ['ul', [`<b>抵押貸款證券</b>（collateralised loan obligation，CLO）：以槓桿貸款為資產，是現時最大的類別。`,
                `<b>抵押債券證券</b>（CBO）：以企業債券或新興市場債券為資產。`,
                `<b>結構性金融 CDO</b>：以其他資產抵押證券或按揭抵押證券為資產，在 2007 至 2008 年金融危機中損失慘重。`,
                `<b>合成 CDO</b>（synthetic CDO）：不直接持有債務，而是透過信用違約掉期承擔一籃子債務的信貸風險。`],
               [`<b>Collateralised loan obligations (CLOs)</b>: backed by leveraged loans, today the largest category.`,
                `<b>Collateralised bond obligations (CBOs)</b>: backed by corporate or emerging-market bonds.`,
                `<b>Structured finance CDOs</b>: backed by other ABS or MBS; they suffered heavy losses in the 2007–2008 crisis.`,
                `<b>Synthetic CDOs</b>: rather than owning the debt, they take on the credit risk of a basket through credit default swaps.`]],
        ['p', `與大部分資產抵押證券的靜態資產池不同，CDO 由抵押品經理（collateral manager）在指定限制內主動買賣資產。CDO 亦設有覆蓋測試：每個分層都有超額抵押測試（OC test，資產池本金相對該分層及以上證券的比例）和利息覆蓋測試（IC test，利息收入相對應付利息的比例）。測試不合格時，原本分給次級分層的現金會轉用於償還優先級，直至測試回復合格，保障優先級投資者。`,
              `Unlike the static pools of most ABS, a CDO's assets are actively bought and sold by a collateral manager within set limits. CDOs also have coverage tests: each tranche has an overcollateralisation (OC) test, comparing pool principal with the securities at and above that tranche, and an interest coverage (IC) test, comparing interest income with interest due. If a test fails, cash that would have gone to junior tranches is diverted to pay down the senior notes until the test passes again, protecting senior investors.`],
        ['ex', `例子：CLO 權益級的槓桿效應`, `Example: leverage in a CLO equity tranche`,
              `一個 CLO 持有 2 億元槓桿貸款，平均孳息率 8.5%，每年利息收入 1,700 萬元。融資結構：優先級 1.4 億元，票面利率 5.5%，利息 770 萬元；中間級 3,000 萬元，票面利率 7.5%，利息 225 萬元；管理費等開支 100 萬元；權益級 3,000 萬元。權益級每年可得 1,700 − 770 − 225 − 100 = 605 萬元，回報約 20.2%。但如果一年內貸款損失佔資產池 2%，即 400 萬元，權益級只剩 205 萬元，回報跌至約 6.8%。權益級以少量資本承擔整個資產池的首輪損失，回報和風險都被放大。`,
              `A CLO holds $200 million of leveraged loans at an average 8.5%, earning $17 million a year. Funding: a $140 million senior tranche at 5.5%, costing $7.7 million; a $30 million mezzanine at 7.5%, costing $2.25 million; $1 million of management and other fees; and $30 million of equity. The equity receives 17 − 7.7 − 2.25 − 1 = $6.05 million a year, about 20.2%. But if loan losses in a year come to 2% of the pool, $4 million, the equity is left with $2.05 million, about 6.8%. With a small amount of capital bearing the pool's first losses, the equity's return and risk are both magnified.`],
        ['ul', [`<b>相關性風險</b>：資產池的違約如果集中在同一時間發生（例如衰退），分散的效果大減，較優先的分層亦可能受損。`,
                `<b>經理風險</b>：回報很依賴抵押品經理的選擇和交易。`,
                `<b>流動性和複雜性</b>：較次級的分層流動性低，結構複雜，估值依賴模型。`],
               [`<b>Correlation risk</b>: if defaults bunch together, as in a recession, diversification helps far less and even senior tranches can be hit.`,
                `<b>Manager risk</b>: returns depend heavily on the collateral manager's choices and trading.`,
                `<b>Liquidity and complexity</b>: junior tranches are illiquid, structures are complex and valuation relies on models.`]],
        ['key', `CDO 以分散的債務組合作支持，最常見的是以槓桿貸款為資產的 CLO；合成 CDO 透過信用違約掉期承擔風險。抵押品經理主動管理資產，覆蓋測試不合格時現金轉用於償還優先級。權益級回報被槓桿放大，主要風險包括違約相關性、經理風險、流動性和複雜性。`,
                `A CDO is backed by a diversified debt portfolio, most commonly leveraged loans in a CLO; a synthetic CDO takes risk through credit default swaps. A collateral manager actively manages the assets, and failed coverage tests divert cash to pay down senior notes. Equity returns are magnified by leverage, and the main risks are default correlation, manager risk, liquidity and complexity.`]
      ]
    }
  ],
  quiz: [
    [`資產池本金 1,050，發行的證券合共 1,000。多出的 50 稱為甚麼？`, `A pool holds 1,050 of principal backing 1,000 of securities. What is the extra 50 called?`,
      [[`超額息差`, `Excess spread`], [`儲備帳戶`, `A reserve account`], [`超額抵押`, `Overcollateralisation`]], 2,
      `多出的本金先吸收損失。`, `The extra principal absorbs losses first.`],
    [`資產池平均利率 8%，證券加權票面利率 5.5%，服務費 0.75%。超額息差約是多少？`, `The pool earns 8%, the securities' weighted coupon is 5.5% and servicing costs 0.75%. What is the excess spread, roughly?`,
      [[`1.75%`, `1.75%`], [`2.50%`, `2.50%`], [`3.25%`, `3.25%`]], 0,
      `8% − 5.5% − 0.75% = 1.75%。`, `8% − 5.5% − 0.75% = 1.75%.`],
    [`以下哪一項屬於外部信用增強？`, `Which of these is external credit enhancement?`,
      [[`次級分層`, `Subordinated tranches`], [`銀行提供的信用證`, `A bank's letter of credit`], [`超額息差`, `Excess spread`]], 1,
      `外部增強來自第三方，只會與擔保人一樣好。`, `External enhancement comes from a third party and is only as good as it.`],
    [`信用卡資產抵押證券在循環期內，投資者收到甚麼？`, `During a credit card ABS's revolving period, what do investors receive?`,
      [[`全數本金和利息`, `All principal and interest collected`], [`只收利息，本金用來買新應收款`, `Interest only; principal buys new receivables`], [`交易結束前甚麼都收不到`, `Nothing until the deal ends`]], 1,
      `資產池規模在循環期內維持不變。`, `The pool's size stays steady during the revolving period.`],
    [`提早攤還觸發條件的作用是甚麼？`, `What does an early amortisation trigger do?`,
      [[`令發行人可以延長年期`, `Let the issuer extend the maturity`], [`提高信用卡的利率`, `Raise the interest rate on the cards`], [`表現轉差時提早還本，保障投資者`, `Repay principal early if the pool sours`]], 2,
      `例如超額息差連續數月低於零時觸發。`, `It fires, for example, when excess spread stays negative for months.`],
    [`汽車貸款和信用卡資產抵押證券的主要分別是甚麼？`, `What is the main difference between auto loan and credit card ABS?`,
      [[`汽車貸款會攤還，信用卡是循環的`, `Auto loans amortise; card balances revolve`], [`汽車貸款沒有信貸風險`, `Auto loans carry no credit risk`], [`信用卡證券有政府擔保`, `Card ABS are government guaranteed`]], 0,
      `所以信用卡證券需要循環期和攤還期的結構。`, `That is why card ABS need revolving and amortisation periods.`],
    [`CLO 每年利息收入 12，優先級利息 6，中間級利息 2，費用 1，權益級投資 20。沒有損失時，權益級的回報是多少？`, `A CLO earns 12 a year; senior interest is 6, mezzanine interest 2 and fees 1, with 20 of equity. With no losses, what does the equity earn?`,
      [[`5%`, `5%`], [`60%`, `60%`], [`15%`, `15%`]], 2,
      `(12 − 6 − 2 − 1) ÷ 20 = 15%。`, `(12 − 6 − 2 − 1) ÷ 20 = 15%.`],
    [`CDO 的覆蓋測試不合格時會怎樣？`, `What happens when a CDO's coverage test fails?`,
      [[`權益級獲得額外分派`, `Equity gets an extra payout`], [`現金轉用於償還優先級`, `Cash is diverted to pay down seniors`], [`交易立即清盤`, `The deal is wound up at once`]], 1,
      `直至測試回復合格，次級分層暫時收不到現金。`, `Junior tranches get no cash until the test passes again.`]
  ],
  terms: [
    [`信用增強`, `Credit enhancement`, `保障較優先分層免受資產池損失的安排。`, `Arrangements protecting senior tranches from pool losses.`],
    [`超額抵押`, `Overcollateralisation`, `資產池本金多於發行證券的部分。`, `Pool principal in excess of the securities issued.`],
    [`超額息差`, `Excess spread`, `資產池利息收入扣除證券票息和費用後的餘額。`, `Pool interest left after coupons and fees.`],
    [`儲備帳戶`, `Reserve account`, `在現金不足時動用的現金儲備。`, `A cash reserve drawn on when cash falls short.`],
    [`信用證`, `Letter of credit`, `銀行承諾在需要時付款的外部擔保。`, `A bank's promise to pay if needed; external enhancement.`],
    [`主信託`, `Master trust`, `持有大量應收款、可分多批發行證券的信託。`, `A trust holding many receivables and issuing several series.`],
    [`循環期`, `Revolving period`, `投資者只收利息、本金用來購買新應收款的期間。`, `The period when investors get interest only and principal buys new receivables.`],
    [`提早攤還`, `Early amortisation`, `資產池表現轉差時提早開始償還本金。`, `Starting principal repayment early when the pool deteriorates.`],
    [`抵押債務證券`, `Collateralised debt obligation (CDO)`, `以分散的債務組合作支持、分層發行的證券。`, `Tranched securities backed by a diversified debt portfolio.`],
    [`抵押貸款證券`, `Collateralised loan obligation (CLO)`, `以槓桿貸款為資產的 CDO。`, `A CDO backed by leveraged loans.`],
    [`抵押品經理`, `Collateral manager`, `主動管理 CDO 資產池的機構。`, `The firm actively managing a CDO's portfolio.`],
    [`覆蓋測試`, `Coverage test`, `CDO 以超額抵押和利息覆蓋衡量各分層是否安全的測試。`, `OC and IC tests checking each CDO tranche's cushion.`],
    [`合成 CDO`, `Synthetic CDO`, `透過信用違約掉期承擔一籃子債務風險的 CDO。`, `A CDO taking credit risk through credit default swaps.`]
  ]
});
