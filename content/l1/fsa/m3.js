/* CFA Level I · Financial Statement Analysis · LM3 — Analyzing Balance Sheets (original content) */
IF.addModule({
  id: 'fsa3',
  intro: [
    `資產負債表顯示公司在某一時點擁有甚麼、欠甚麼，以及股東的剩餘權益。本單元說明資產負債表的結構和計量基礎，介紹主要的流動和非流動項目（包括商譽和金融工具），最後以共同比資產負債表和比率分析公司的流動性和償債能力。`,
    `The balance sheet shows what a company owns, what it owes and the shareholders' residual interest at a point in time. This module explains its structure and measurement bases, covers the main current and non-current items, including goodwill and financial instruments, and closes by analysing liquidity and solvency with a common-size balance sheet and ratios.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`結構、計量和流動項目`, `Structure, measurement and current items`],
      blocks: [
        ['f', `資產 = 負債 + 股東權益`, `資產負債表恆等式`, `The balance sheet identity`],
        ['p', `大部分公司採用分類資產負債表（classified balance sheet），把資產和負債分為流動和非流動兩類。流動資產是預期在一年內或一個營業週期內（以較長者為準）變現或耗用的資產；流動負債是預期在同一期間內清償的負債。銀行等金融機構則通常按流動性高低排列項目，而不分流動和非流動。`,
              `Most companies use a classified balance sheet, splitting assets and liabilities into current and non-current. Current assets are expected to be realised or used up within one year or one operating cycle, whichever is longer; current liabilities are expected to be settled within the same period. Banks and other financial institutions usually list items in order of liquidity instead.`],
        ['tbl', {
          head: [[`計量基礎`, `Measurement basis`], [`意思`, `Meaning`], [`常見項目`, `Typical items`]],
          rows: [
            [[`歷史成本`, `Historical cost`], [`取得時支付的金額，之後按折舊或減值調整`, `The amount paid at acquisition, adjusted later for depreciation or impairment`], [`物業、廠房及設備、存貨`, `Property, plant and equipment; inventory`]],
            [[`攤銷成本`, `Amortised cost`], [`以實際利率法把溢價或折讓逐步攤銷的成本`, `Cost with any premium or discount amortised by the effective interest method`], [`持有至收取現金流的債券、貸款`, `Bonds held to collect cash flows; loans`]],
            [[`公允價值`, `Fair value`], [`在計量日於有序交易中出售資產可收到的價格`, `The price received to sell the asset in an orderly transaction at the measurement date`], [`交易用的證券、衍生工具`, `Trading securities; derivatives`]]
          ]
        }],
        ['h3', `主要的流動項目`, `Main current items`],
        ['ul', [`<b>現金及現金等價物</b>：現金和三個月內到期、價值變動風險很低的短期投資。`,
                `<b>應收帳款</b>：以扣除呆帳準備後的淨額列示。準備大幅減少可能令利潤增加，要留意。`,
                `<b>存貨</b>：以成本與可變現淨值兩者中的較低者計量（見「存貨分析」單元）。`,
                `<b>預付費用</b>：已付款、日後才耗用的服務，例如預付保險費。`,
                `<b>應付帳款、應計費用和應付稅項</b>：營運產生的負債。`,
                `<b>合約負債（預收收入）</b>：已收款而未提供的貨品或服務。`,
                `<b>短期借貸和長期債務的即期部分</b>：一年內到期的借貸。`],
               [`<b>Cash and cash equivalents</b>: cash plus short-term investments maturing within three months with little risk of value changes.`,
                `<b>Trade receivables</b>: shown net of the allowance for doubtful accounts. A sharp cut in the allowance can lift profit, so watch for it.`,
                `<b>Inventories</b>: measured at the lower of cost and net realisable value (see the Inventories module).`,
                `<b>Prepaid expenses</b>: services paid for and used later, such as prepaid insurance.`,
                `<b>Trade payables, accrued expenses and taxes payable</b>: liabilities arising from operations.`,
                `<b>Contract liabilities (unearned revenue)</b>: cash received for goods or services not yet provided.`,
                `<b>Short-term borrowing and the current portion of long-term debt</b>: borrowings due within a year.`]],
        ['key', `資產 = 負債 + 股東權益。分類資產負債表把項目分為流動和非流動；計量基礎包括歷史成本、攤銷成本和公允價值。`,
                `Assets = liabilities + equity. A classified balance sheet splits items into current and non-current; the measurement bases include historical cost, amortised cost and fair value.`]
      ]
    },
    {
      id: 'l2',
      title: [`非流動資產：無形資產、商譽和金融工具`, `Non-current assets: intangibles, goodwill and financial instruments`],
      blocks: [
        ['p', `<b>物業、廠房及設備</b>一般以成本減累計折舊和減值列示；IFRS 亦容許重估模式（revaluation model），以公允價值列示，重估增值計入其他全面收益。<b>投資物業</b>是為賺取租金或增值而持有的物業，IFRS 容許以成本或公允價值計量。`,
              `<b>Property, plant and equipment</b> is usually shown at cost less accumulated depreciation and impairment; IFRS also allows the revaluation model, carrying it at fair value with increases going to other comprehensive income. <b>Investment property</b> is held for rent or appreciation, and IFRS allows either cost or fair value.`],
        ['p', `<b>無形資產</b>是沒有實體的可識別資產，例如專利、版權、牌照和客戶關係。有確定年期的無形資產要攤銷；沒有確定年期的（例如可無限續期的商標）不攤銷，但每年要測試減值。公司自行產生的品牌和客戶名單一般不能確認為資產，所以很多品牌價值高的公司，資產負債表上的無形資產反而很少。`,
              `<b>Intangible assets</b> are identifiable assets with no physical form, such as patents, copyrights, licences and customer relationships. Those with finite lives are amortised; those with indefinite lives, such as an endlessly renewable trademark, are not amortised but are tested for impairment every year. Internally generated brands and customer lists usually cannot be recognised, so many companies with valuable brands show few intangibles on their balance sheets.`],
        ['f', `商譽 = 收購價 − 被收購公司可識別淨資產的公允價值`, `商譽`, `Goodwill`],
        ['ex', `例子：計算商譽`, `Example: computing goodwill`,
              `A 公司以 900 收購 B 公司。B 的可識別資產的公允價值是 1,000，負債是 400，可識別淨資產是 600。A 要確認商譽 900 − 600 = 300。商譽不攤銷，但每年要測試減值；減值後不可撥回。自行產生的商譽不能確認。`,
              `Company A buys company B for 900. B's identifiable assets have a fair value of 1,000 and its liabilities 400, so identifiable net assets are 600. A recognises goodwill of 900 − 600 = 300. Goodwill is not amortised but is tested for impairment every year, and an impairment cannot be reversed. Internally generated goodwill is never recognised.`],
        ['warn', `把商譽當作可以出售的資產。商譽不能獨立出售，而且往往反映收購時付出的溢價。分析員常在計算比率時把商譽從資產和權益中剔除，並留意大額的商譽減值，因為這代表過去的收購未達預期。`,
                 `Treating goodwill as an asset that could be sold. Goodwill cannot be sold on its own and often reflects the premium paid in a deal. Analysts often strip it out of assets and equity when computing ratios, and pay attention to large goodwill impairments, which signal that past acquisitions disappointed.`],
        ['h3', `金融工具`, `Financial instruments`],
        ['p', `IFRS 9 按公司的業務模式和工具的現金流特徵，把金融資產分為三類：`, `IFRS 9 sorts financial assets into three groups by the business model and the instrument's cash flows:`],
        ['tbl', {
          head: [[`類別`, `Category`], [`適用於`, `For`], [`價值變動`, `Value changes`]],
          rows: [
            [[`攤銷成本`, `Amortised cost`], [`持有以收取合約現金流（只有本金和利息）的債務工具`, `Debt instruments held to collect contractual cash flows of principal and interest only`], [`不按市值調整，只確認利息和減值`, `Not marked to market; only interest and impairment recognised`]],
            [[`公允價值計入其他全面收益（FVOCI）`, `Fair value through OCI (FVOCI)`], [`既收取現金流、也會出售的債務工具；或選擇此類別的股票投資`, `Debt held both to collect and to sell; or equity investments elected into it`], [`未實現損益計入其他全面收益`, `Unrealised gains and losses go to OCI`]],
            [[`公允價值計入損益（FVPL）`, `Fair value through profit or loss (FVPL)`], [`交易用途的證券、衍生工具和其他不符合上述類別的資產`, `Trading securities, derivatives and anything not in the other groups`], [`未實現損益計入損益表`, `Unrealised gains and losses go to profit or loss`]]
          ]
        }],
        ['w', 'sort', {
          cats: [[`攤銷成本`, `Amortised cost`], [`FVOCI`, `FVOCI`], [`FVPL`, `FVPL`]],
          items: [
            { t: [`保險公司持有至到期、收取利息和本金的政府債券`, `Government bonds an insurer holds to maturity to collect interest and principal`], c: 0, x: [`只收取合約現金流的債務工具。`, `Debt held only to collect contractual cash flows.`] },
            { t: [`銀行的流動性組合：收取利息，也會按需要出售的債券`, `A bank's liquidity portfolio of bonds held for interest and sold as needed`], c: 1, x: [`收取現金流和出售兩者兼有。`, `Held both to collect and to sell.`] },
            { t: [`交易部門為短期獲利而買賣的股票`, `Shares a trading desk buys and sells for short-term profit`], c: 2, x: [`交易用途，價值變動計入損益表。`, `Held for trading, so changes go to profit or loss.`] },
            { t: [`利率掉期合約`, `An interest rate swap`], c: 2, x: [`衍生工具以公允價值計入損益（對沖會計另有規則）。`, `Derivatives go through profit or loss (hedge accounting has its own rules).`] }
          ]
        }],
        ['key', `物業、廠房及設備一般以成本計量，IFRS 容許重估。有確定年期的無形資產要攤銷；商譽 = 收購價 − 可識別淨資產的公允價值，不攤銷但每年測試減值。金融資產分為攤銷成本、FVOCI 和 FVPL。`,
                `PP&amp;E is usually at cost, with revaluation allowed under IFRS. Finite-lived intangibles are amortised; goodwill = price − fair value of identifiable net assets, not amortised but tested each year. Financial assets are at amortised cost, FVOCI or FVPL.`]
      ]
    },
    {
      id: 'l3',
      title: [`負債、權益和資產負債表分析`, `Liabilities, equity and balance sheet analysis`],
      blocks: [
        ['p', `非流動負債包括長期債務（一般以攤銷成本列示）、租賃負債、退休金負債、遞延稅項負債和長期撥備。IFRS 下，撥備（provision）是時間或金額不確定、但很可能要付出的負債，例如保養和環境清理責任；只是有可能發生的或有負債（contingent liability）不入帳，只在附註披露。`,
              `Non-current liabilities include long-term debt (usually at amortised cost), lease liabilities, pension liabilities, deferred tax liabilities and long-term provisions. Under IFRS, a provision is a liability of uncertain timing or amount that will probably have to be paid, such as warranty or environmental clean-up obligations; a contingent liability that is only possible is not recorded but disclosed in the notes.`],
        ['p', `股東權益包括：股本和股本溢價（投入資本）；保留盈利；庫藏股（公司回購而未註銷的股份，從權益中扣除）；累計其他全面收益；以及非控股權益（non-controlling interest），即附屬公司中不屬於母公司的權益。`,
              `Equity includes share capital and share premium (contributed capital); retained earnings; treasury shares (repurchased but not cancelled, deducted from equity); accumulated other comprehensive income; and non-controlling interest, the part of subsidiaries' equity not owned by the parent.`],
        ['h3', `共同比資產負債表和比率`, `Common-size balance sheets and ratios`],
        ['p', `共同比資產負債表把每一項以總資產的百分比表示，可以看出資產和融資的結構，例如現金佔資產多少、債務佔多少。常用的流動性和償債比率如下：`,
              `A common-size balance sheet expresses every item as a percentage of total assets, showing the mix of assets and funding, such as how much is cash and how much is debt. Common liquidity and solvency ratios are:`],
        ['tbl', {
          head: [[`比率`, `Ratio`], [`公式`, `Formula`]],
          rows: [
            [[`流動比率`, `Current ratio`], [`流動資產 ÷ 流動負債`, `Current assets ÷ current liabilities`]],
            [[`速動比率`, `Quick ratio`], [`(現金 + 短期投資 + 應收帳款) ÷ 流動負債`, `(Cash + short-term investments + receivables) ÷ current liabilities`]],
            [[`現金比率`, `Cash ratio`], [`(現金 + 短期投資) ÷ 流動負債`, `(Cash + short-term investments) ÷ current liabilities`]],
            [[`債務對資產比率`, `Debt-to-assets`], [`總債務 ÷ 總資產`, `Total debt ÷ total assets`]],
            [[`債務對資本比率`, `Debt-to-capital`], [`總債務 ÷ (總債務 + 股東權益)`, `Total debt ÷ (total debt + equity)`]],
            [[`債務對股本比率`, `Debt-to-equity`], [`總債務 ÷ 股東權益`, `Total debt ÷ equity`]],
            [[`財務槓桿比率`, `Financial leverage`], [`平均總資產 ÷ 平均股東權益`, `Average total assets ÷ average equity`]]
          ]
        }],
        ['p', `這裏的「總債務」是指有息負債，即短期和長期借貸（通常包括租賃負債），不包括應付帳款等營運負債。下面的計算器可以改動各項目，看看比率怎樣變化。`,
              `"Total debt" here means interest-bearing liabilities, short- and long-term borrowings (usually including lease liabilities), not operating liabilities such as payables. Change the items in the calculator below to see how the ratios move.`],
        ['w', 'bsheet', { cash: 120, ar: 180, inv: 150, ppe: 750, ap: 140, std: 60, ltd: 400 }],
        ['warn', `只看單一年份的比率。比率要與同業和公司自己的過往數字比較；資產負債表只反映年結日一天的情況，公司有時會在年結前減少借貸或延遲付款，令比率看來較好（俗稱「粉飾櫥窗」，window dressing）。`,
                 `Looking at one year's ratios alone. Compare ratios with peers and the company's own history; the balance sheet shows a single day, and companies sometimes cut borrowing or delay payments just before year end to make ratios look better ("window dressing").`],
        ['key', `撥備是很可能要付出的負債，或有負債只在附註披露。權益包括投入資本、保留盈利、庫藏股、累計其他全面收益和非控股權益。共同比資產負債表和流動性、償債比率顯示公司的財務結構。`,
                `Provisions are probable obligations; contingent liabilities are only disclosed. Equity comprises contributed capital, retained earnings, treasury shares, accumulated OCI and non-controlling interest. Common-size balance sheets and liquidity and solvency ratios reveal the financial structure.`]
      ]
    }
  ],
  quiz: [
    [`流動資產是指預期在甚麼期間內變現或耗用的資產？`, `Current assets are expected to be realised or used up within…`,
      [[`一年或一個營業週期，以較長者為準`, `a year or an operating cycle, whichever is longer`], [`三個月，與營業週期的長短無關`, `three months, however long the operating cycle is`], [`五年，與營業週期的長短無關`, `five years, however long the operating cycle is`]], 0,
      `銀行等機構則按流動性排列，不分流動和非流動。`, `Banks list items by liquidity instead.`],
    [`持有以收取利息和本金的債券，按 IFRS 9 一般怎樣計量？`, `Under IFRS 9, how are bonds held to collect interest and principal usually measured?`,
      [[`公允價值計入損益`, `At fair value through profit or loss`], [`攤銷成本`, `At amortised cost`], [`歷史成本，不計攤銷`, `At historical cost with no amortisation`]], 1,
      `只收取合約現金流的債務工具以攤銷成本計量。`, `Debt held only to collect contractual cash flows is at amortised cost.`],
    [`以 500 收購一間可識別資產公允價值 700、負債 300 的公司。商譽是多少？`, `A firm pays 500 for a company whose identifiable assets are worth 700 and liabilities 300. What is goodwill?`,
      [[`200`, `200`], [`500`, `500`], [`100`, `100`]], 2,
      `500 − (700 − 300) = 100。`, `500 − (700 − 300) = 100.`],
    [`以下哪一項關於商譽的說法正確？`, `Which statement about goodwill is correct?`,
      [[`商譽不攤銷，但每年測試減值`, `It is not amortised but is tested for impairment yearly`], [`商譽按十年直線攤銷`, `It is amortised straight-line over ten years`], [`公司可以確認自行產生的商譽`, `A firm may recognise goodwill it builds itself`]], 0,
      `商譽減值後亦不可撥回。`, `A goodwill impairment cannot be reversed either.`],
    [`IFRS 下，一項只是有可能發生、機會不高的訴訟賠償，應怎樣處理？`, `Under IFRS, how is a lawsuit payout that is only possible, not probable, treated?`,
      [[`確認為撥備`, `Recognised as a provision`], [`在附註披露為或有負債`, `Disclosed as a contingent liability`], [`從保留盈利中扣除`, `Charged to retained earnings`]], 1,
      `很可能要付出的才確認為撥備。`, `Only probable outflows are recognised as provisions.`],
    [`公司回購而未註銷的股份，在資產負債表上怎樣列示？`, `How are shares a company has bought back but not cancelled shown?`,
      [[`列作流動資產`, `As a current asset`], [`列作非流動投資`, `As a non-current investment`], [`從股東權益中扣除`, `As a deduction from equity`]], 2,
      `這些是庫藏股，不是資產。`, `These are treasury shares, not assets.`],
    [`總債務 300、股東權益 600。債務對資本比率是多少？`, `Total debt is 300 and equity 600. What is the debt-to-capital ratio?`,
      [[`33.3%`, `33.3%`], [`50.0%`, `50.0%`], [`66.7%`, `66.7%`]], 0,
      `300 ÷ (300 + 600) = 33.3%；債務對股本比率則是 50%。`, `300 ÷ (300 + 600) = 33.3%; debt-to-equity is 50%.`],
    [`現金 50、短期投資 30、應收帳款 70、存貨 100，流動負債 150。速動比率是多少？`, `Cash 50, short-term investments 30, receivables 70, inventory 100; current liabilities 150. What is the quick ratio?`,
      [[`0.53`, `0.53`], [`1.00`, `1.00`], [`1.67`, `1.67`]], 1,
      `(50 + 30 + 70) ÷ 150 = 1.00；不計存貨。`, `(50 + 30 + 70) ÷ 150 = 1.00, leaving out inventory.`]
  ],
  terms: [
    [`分類資產負債表`, `Classified balance sheet`, `把資產和負債分為流動和非流動的資產負債表。`, `A balance sheet split into current and non-current items.`],
    [`歷史成本`, `Historical cost`, `取得資產時支付的金額。`, `The amount paid when an asset was acquired.`],
    [`攤銷成本`, `Amortised cost`, `以實際利率法攤銷溢價或折讓後的成本。`, `Cost with premium or discount amortised by the effective interest method.`],
    [`公允價值`, `Fair value`, `在有序交易中出售資產可收到的價格。`, `The price received to sell an asset in an orderly transaction.`],
    [`呆帳準備`, `Allowance for doubtful accounts`, `預計收不回的應收帳款的準備。`, `A reserve for receivables expected to go unpaid.`],
    [`重估模式`, `Revaluation model`, `IFRS 下以公允價值計量物業、廠房及設備的方法。`, `The IFRS option to carry PP&amp;E at fair value.`],
    [`無形資產`, `Intangible asset`, `沒有實體的可識別資產，例如專利和牌照。`, `An identifiable asset with no physical form, such as a patent.`],
    [`商譽`, `Goodwill`, `收購價超過可識別淨資產公允價值的部分。`, `The excess of the purchase price over identifiable net assets' fair value.`],
    [`公允價值計入其他全面收益`, `Fair value through OCI (FVOCI)`, `價值變動計入其他全面收益的金融資產類別。`, `A category whose value changes go to OCI.`],
    [`公允價值計入損益`, `Fair value through profit or loss (FVPL)`, `價值變動計入損益表的金融資產類別。`, `A category whose value changes go to profit or loss.`],
    [`撥備`, `Provision`, `時間或金額不確定、但很可能要付出的負債。`, `A probable liability of uncertain timing or amount.`],
    [`或有負債`, `Contingent liability`, `只是有可能發生、只在附註披露的責任。`, `A possible obligation disclosed only in the notes.`],
    [`庫藏股`, `Treasury shares`, `公司回購而未註銷、從權益中扣除的股份。`, `Repurchased shares not cancelled, deducted from equity.`],
    [`非控股權益`, `Non-controlling interest`, `附屬公司中不屬於母公司的權益。`, `The part of a subsidiary's equity not owned by the parent.`],
    [`共同比資產負債表`, `Common-size balance sheet`, `每項以總資產百分比表示的資產負債表。`, `A balance sheet with every item as a percentage of total assets.`],
    [`粉飾櫥窗`, `Window dressing`, `在年結前令財務比率看來較好的做法。`, `Making ratios look better just before the reporting date.`]
  ]
});
