/* CFA Level I · Alternative Investments · LM3 — Investments in Private Capital: Equity and Debt (original content) */
IF.addModule({
  id: 'ai3',
  intro: [
    `私人資本是投資於未上市公司的股權和債務。本單元介紹私募股權的主要類型、創造價值的方法和退出途徑，私人債務的主要種類和特點，再分析私人資本的風險、回報和分散效益。`,
    `Private capital is equity and debt invested in companies that are not publicly traded. This module covers the main types of private equity, how it creates value and how it exits, the main kinds of private debt and their features, then analyses the risk, return and diversification benefits of private capital.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`私募股權`, `Private equity`],
      blocks: [
        ['tbl', {
          head: [[`類型`, `Type`], [`投資對象和做法`, `What it invests in and how`]],
          rows: [
            [[`槓桿收購`, `Leveraged buyout (LBO)`], [`以大量借款收購成熟公司的控制權，以公司的現金流償還債務；由現有管理層收購稱為管理層收購（MBO）`, `Buys control of a mature company with heavy borrowing, repaid from its cash flow; a buyout by existing management is a management buyout (MBO)`]],
            [[`創業投資`, `Venture capital`], [`投資於初創和早期公司，按發展階段分為天使、種子、早期（例如 A 輪）和後期，失敗率高但成功者回報極大`, `Invests in start-ups and young companies by stage (angel, seed, early such as Series A, and later); many fail, but winners pay off hugely`]],
            [[`成長股權`, `Growth equity`], [`以少數股權投資於已有盈利、正在擴張的公司，很少用槓桿`, `Takes minority stakes in profitable, expanding companies, using little leverage`]],
            [[`其他`, `Others`], [`投資上市公司的私人配售股份（PIPE），以及在二級市場買入其他投資者的基金權益`, `Private investments in public equity (PIPEs) and buying other investors' fund interests in the secondary market`]]
          ]
        }],
        ['p', `私募股權主要以四種方法創造價值：改善營運（提升收入、削減成本、改善資本運用）；財務槓桿（以債務放大股本回報，並以現金流償還債務）；改善管治和激勵（管理層持股，令管理層與股東利益一致）；以及以較低倍數買入、較高倍數賣出（倍數擴張）。`,
              `Private equity creates value in four main ways: operational improvement (growing revenue, cutting costs, using capital better); financial leverage (magnifying equity returns with debt repaid from cash flow); better governance and incentives (management equity aligning managers with owners); and buying at a lower multiple than it sells at (multiple expansion).`],
        ['ex', `例子：一宗槓桿收購`, `Example: a leveraged buyout`,
              `私募股權基金以 10 倍 EBITDA 收購一家 EBITDA 為 100 的公司，作價 1,000，其中股本 400、債務 600。五年後 EBITDA 增至 130，仍以 10 倍出售，企業價值 1,300；期間以現金流把債務還至 400，股本價值 = 1,300 − 400 = 900。投資倍數 900 ÷ 400 = 2.25 倍，年化回報約 17.6%。價值來自盈利增長（企業價值增加 300）和償還債務（200），而不是倍數擴張。`,
              `A private equity fund buys a company with EBITDA of 100 at 10 times EBITDA, 1,000 in all, funded with 400 of equity and 600 of debt. Five years later EBITDA has grown to 130 and the company sells at 10 times again for 1,300; meanwhile cash flow has paid the debt down to 400, so the equity is worth 1,300 − 400 = 900. The multiple is 900 ÷ 400 = 2.25 times, about 17.6% a year. The value came from earnings growth (300 more enterprise value) and debt repayment (200), not multiple expansion.`],
        ['ul', [`<b>出售給策略買家</b>（trade sale）：賣給同業或相關企業，通常可以得到協同效應的溢價。`,
                `<b>首次公開招股</b>（IPO）：在市場情緒好時可以得到高估值，但過程長、成本高，亦未必能一次過全數出售。`,
                `<b>二級出售</b>（secondary sale）：賣給另一個私募股權基金。`,
                `<b>資本重組</b>：公司借入更多債務向基金派發特別股息，基金收回部分資金但保留擁有權。`,
                `<b>撇帳或清盤</b>：投資失敗時的結局。`],
               [`<b>Trade sale</b>: selling to a competitor or related business, often at a premium for synergies.`,
                `<b>Initial public offering (IPO)</b>: can fetch a high valuation in good markets, but is slow, costly and may not allow a full exit at once.`,
                `<b>Secondary sale</b>: selling to another private equity fund.`,
                `<b>Recapitalisation</b>: the company borrows more to pay the fund a special dividend, returning some money while the fund keeps ownership.`,
                `<b>Write-off or liquidation</b>: the end of a failed investment.`]],
        ['key', `私募股權包括槓桿收購、創業投資和成長股權。價值來自改善營運、財務槓桿、改善管治和激勵，以及倍數擴張。退出途徑包括出售給策略買家、首次公開招股、二級出售、資本重組，失敗時則撇帳。`,
                `Private equity includes leveraged buyouts, venture capital and growth equity. Value comes from operational improvement, financial leverage, better governance and incentives, and multiple expansion. Exits include trade sales, IPOs, secondary sales and recapitalisations, or write-offs when things fail.`]
      ]
    },
    {
      id: 'l2',
      title: [`私人債務`, `Private debt`],
      blocks: [
        ['p', `私人債務是非銀行機構直接借給企業、而不在公開市場發行的債務。2008 年金融危機後，銀行受更嚴格的資本規定限制，減少向中型企業和高槓桿企業放貸，私人債務基金因而迅速增長。`,
              `Private debt is lending by non-bank institutions directly to companies rather than through public markets. After the 2008 crisis, tighter capital rules led banks to cut lending to mid-sized and highly leveraged companies, and private debt funds grew rapidly to fill the gap.`],
        ['tbl', {
          head: [[`種類`, `Type`], [`特點`, `Features`], [`風險和回報`, `Risk and return`]],
          rows: [
            [[`直接貸款`, `Direct lending`], [`向中型企業提供優先有抵押、多為浮息的貸款；把優先和次級債務合為一筆的稱為單一層級貸款（unitranche）`, `Senior secured, mostly floating-rate loans to mid-sized companies; one facility combining senior and subordinated debt is a unitranche loan`], [`回報較銀行貸款高，償還次序高`, `Higher returns than bank loans, with senior ranking`]],
            [[`夾層債務`, `Mezzanine debt`], [`排在優先債務之後的次級債務，常附認股權證等股本權益`, `Subordinated debt behind senior loans, often with warrants or other equity kickers`], [`回報較高，違約時回收較少`, `Higher returns, lower recovery in default`]],
            [[`創業債務`, `Venture debt`], [`借給有創業投資支持、仍未盈利的公司，常附認股權證`, `Loans to venture-backed companies not yet profitable, often with warrants`], [`信貸風險高，依賴公司繼續融資的能力`, `High credit risk, relying on the company's ability to keep raising money`]],
            [[`不良債務`, `Distressed debt`], [`以大幅折讓買入已違約或接近違約公司的債務，常參與重組甚至取得控制權`, `Buys debt of companies in or near default at deep discounts, often to influence the restructuring or gain control`], [`回報潛力大，需要重組和法律專長`, `High return potential; needs restructuring and legal expertise`]]
          ]
        }],
        ['p', `私人債務的回報包括利息、前期費用，以及流動性差帶來的溢價。浮息結構令利率風險較低，但信貸風險集中，而且沒有公開市場可以隨時出售。分析時要特別留意條款保障、抵押品和借款人的槓桿。`,
              `Private debt returns come from interest, upfront fees and an illiquidity premium. Floating rates keep interest rate risk low, but credit risk is concentrated and there is no public market to sell in at will. Analysis focuses on covenant protection, collateral and the borrower's leverage.`],
        ['ca', `加拿大的大型退休基金和保險公司都是私人債務的主要投資者，部分以內部團隊直接向企業放貸，亦有不少加拿大資產管理公司為合資格投資者推出私人債務基金。`,
               `Canada's large pension funds and insurers are major private debt investors, some lending directly to companies through in-house teams, and many Canadian asset managers offer private debt funds to qualified investors.`],
        ['key', `私人債務由非銀行機構直接借給企業，包括直接貸款（優先有抵押、浮息，可以是單一層級貸款）、夾層債務、創業債務和不良債務。回報來自利息、費用和流動性溢價；浮息令利率風險低，但信貸風險集中、流動性差。`,
                `Private debt is lent directly to companies by non-banks and includes direct lending (senior secured, floating-rate, sometimes unitranche), mezzanine debt, venture debt and distressed debt. Returns come from interest, fees and an illiquidity premium; floating rates keep rate risk low, but credit risk is concentrated and liquidity is poor.`]
      ]
    },
    {
      id: 'l3',
      title: [`私人資本的風險、回報和分散效益`, `Risk, return and diversification in private capital`],
      blocks: [
        ['tbl', {
          head: [[`方面`, `Aspect`], [`私募股權`, `Private equity`], [`私人債務`, `Private debt`]],
          rows: [
            [[`預期回報`, `Expected return`], [`高於上市股票（包括流動性溢價）`, `Above listed equities (including an illiquidity premium)`], [`高於同類公開債券`, `Above comparable public bonds`]],
            [[`主要風險`, `Main risks`], [`經營、槓桿、估值和退出風險`, `Operating, leverage, valuation and exit risk`], [`信貸和集中風險`, `Credit and concentration risk`]],
            [[`流動性`, `Liquidity`], [`很差，資金通常鎖定約十年`, `Very poor; money is usually locked up for about ten years`], [`差，但貸款年期較短、利息定期支付`, `Poor, though loans are shorter and pay regular interest`]],
            [[`與公開市場的相關性`, `Correlation with public markets`], [`報告的相關性偏低，實際上與股市相當相關`, `Reported correlation is low, but the real link to equities is substantial`], [`與高收益債券和槓桿貸款相關`, `Linked to high-yield bonds and leveraged loans`]]
          ]
        }],
        ['p', `私人資本的分散效益要小心解讀。估值平滑令報告的波動率和與股市的相關性偏低，實際上私募股權的經濟風險與槓桿較高的小型上市股票相若。真正的分散來自其他方面：投資於上市市場沒有的公司、以浮息私人債務取得穩定收入，以及把資本承諾分散在不同年份成立的基金（vintage year diversification），避免集中在估值偏高的年份投資。`,
              `The diversification benefits of private capital need care. Appraisal smoothing makes reported volatility and correlation with equities look low, while the real economic risk of private equity is closer to that of small, more leveraged listed shares. Real diversification comes from elsewhere: access to companies not available in public markets, steady income from floating-rate private debt, and spreading commitments across funds formed in different years (vintage year diversification) so investing is not concentrated in years of high valuations.`],
        ['p', `私人資本基金之間的表現差距遠大於上市股票基金：頂尖和表現較差的基金，回報可以相差十個百分點以上，而且表現較好的管理人往往較難投資。所以選擇管理人對私人資本的回報影響極大。`,
              `Performance differences between private capital funds are far wider than between listed equity funds: top and weak funds can differ by more than ten percentage points a year, and the best managers are often hard to get into. Manager selection therefore matters enormously for private capital returns.`],
        ['key', `私募股權預期回報較高但風險、槓桿和流動性問題較大；私人債務提供較穩定的浮息收入，但信貸風險集中。估值平滑令報告的分散效益誇大；真正的分散來自取得公開市場沒有的投資、穩定收入和分散不同年份的承諾。管理人之間表現差距大，選擇管理人十分重要。`,
                `Private equity offers higher expected returns with more risk, leverage and illiquidity; private debt offers steadier floating-rate income with concentrated credit risk. Appraisal smoothing exaggerates reported diversification; real diversification comes from access, steady income and spreading commitments across vintage years. Manager performance varies widely, so manager selection is crucial.`]
      ]
    }
  ],
  quiz: [
    [`以大量借款收購成熟公司控制權的私募股權投資稱為甚麼？`, `A private equity deal buying control of a mature company with heavy borrowing is a…`,
      [[`創業投資`, `venture capital deal`], [`槓桿收購`, `leveraged buyout`], [`成長股權`, `growth equity deal`]], 1,
      `以公司本身的現金流償還收購債務。`, `The company's own cash flow repays the acquisition debt.`],
    [`以少數股權投資於已有盈利、正在擴張的公司，很少用槓桿，這屬於哪一類？`, `Minority stakes in profitable, expanding companies with little leverage are…`,
      [[`成長股權`, `growth equity`], [`不良債務`, `distressed debt`], [`槓桿收購`, `a leveraged buyout`]], 0,
      `創業投資則投資於更早期的公司。`, `Venture capital invests at earlier stages.`],
    [`以 400 股本和 600 債務收購公司；五年後企業價值 1,300，債務餘 400。投資倍數是多少？`, `A company is bought with 400 of equity and 600 of debt; five years later enterprise value is 1,300 and debt is 400. What is the multiple?`,
      [[`3.25 倍`, `3.25 times`], [`1.30 倍`, `1.30 times`], [`2.25 倍`, `2.25 times`]], 2,
      `股本價值 900 ÷ 400 = 2.25 倍。`, `Equity of 900 ÷ 400 = 2.25 times.`],
    [`把公司賣給同業以取得協同效應溢價的退出方式稱為甚麼？`, `Selling a company to a competitor for a synergy premium is a…`,
      [[`二級出售`, `secondary sale`], [`出售給策略買家`, `trade sale`], [`資本重組`, `recapitalisation`]], 1,
      `二級出售是賣給另一個私募股權基金。`, `A secondary sale is to another private equity fund.`],
    [`把優先和次級債務合為一筆的直接貸款稱為甚麼？`, `A direct loan combining senior and subordinated debt in one facility is…`,
      [[`單一層級貸款`, `a unitranche loan`], [`夾層債務`, `mezzanine debt`], [`創業債務`, `venture debt`]], 0,
      `借款人只需面對一個貸款人和一套條款。`, `The borrower deals with one lender and one set of terms.`],
    [`常附有認股權證、排在優先債務之後的次級私人債務是甚麼？`, `Subordinated private debt behind senior loans, often with warrants, is…`,
      [[`直接貸款`, `direct lending`], [`不良債務`, `distressed debt`], [`夾層債務`, `mezzanine debt`]], 2,
      `回報較高，但違約時回收較少。`, `It earns more but recovers less in default.`],
    [`為甚麼報告的私募股權與股市相關性往往偏低？`, `Why does private equity's reported correlation with equities tend to be low?`,
      [[`私募股權完全不受經濟周期影響`, `Private equity is unaffected by the economy`], [`估值平滑令價格變動延後和減弱`, `Appraisal smoothing delays and damps price moves`], [`私募股權基金只持有政府債券`, `Private equity funds hold only government bonds`]], 1,
      `實際的經濟風險與槓桿較高的小型股相若。`, `Its real economic risk resembles leveraged small caps.`],
    [`把資本承諾分散在不同年份成立的基金，主要目的是甚麼？`, `What is the main aim of spreading commitments across funds of different vintage years?`,
      [[`避免集中在估值偏高的年份投資`, `To avoid investing heavily in richly valued years`], [`令管理費降至零`, `To cut management fees to zero`], [`保證每年都有正回報`, `To guarantee a positive return every year`]], 0,
      `不同年份的市場環境和估值差異很大。`, `Markets and valuations differ greatly from year to year.`]
  ],
  terms: [
    [`私募股權`, `Private equity`, `投資於未上市公司股權的投資。`, `Equity investment in companies that are not publicly traded.`],
    [`槓桿收購`, `Leveraged buyout (LBO)`, `以大量借款收購公司控制權。`, `Buying control of a company with heavy borrowing.`],
    [`管理層收購`, `Management buyout (MBO)`, `由公司現有管理層主導的收購。`, `A buyout led by the company's existing management.`],
    [`創業投資`, `Venture capital`, `投資於初創和早期公司的私募股權。`, `Private equity in start-ups and young companies.`],
    [`成長股權`, `Growth equity`, `以少數股權投資於擴張中的盈利公司。`, `Minority stakes in profitable, expanding companies.`],
    [`倍數擴張`, `Multiple expansion`, `以較高估值倍數出售而產生的回報。`, `Return from selling at a higher valuation multiple than paid.`],
    [`出售給策略買家`, `Trade sale`, `把公司賣給同業或相關企業的退出方式。`, `An exit selling the company to a competitor or related business.`],
    [`私人債務`, `Private debt`, `非銀行機構直接借給企業的債務。`, `Debt lent directly to companies by non-bank institutions.`],
    [`直接貸款`, `Direct lending`, `向中型企業提供的優先有抵押私人貸款。`, `Senior secured private loans to mid-sized companies.`],
    [`單一層級貸款`, `Unitranche loan`, `把優先和次級債務合為一筆的貸款。`, `A loan combining senior and subordinated debt in one facility.`],
    [`夾層債務`, `Mezzanine debt`, `排在優先債務之後、常附股本權益的次級債務。`, `Subordinated debt behind senior loans, often with equity kickers.`],
    [`不良債務`, `Distressed debt`, `已違約或接近違約公司的債務。`, `Debt of companies in or near default.`],
    [`年份分散`, `Vintage year diversification`, `把承諾分散在不同年份成立的基金。`, `Spreading commitments across funds formed in different years.`]
  ]
});
