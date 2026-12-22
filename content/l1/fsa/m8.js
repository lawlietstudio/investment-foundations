/* CFA Level I · Financial Statement Analysis · LM8 — Topics in Long-Term Liabilities and Equity (original content) */
IF.addModule({
  id: 'fsa8',
  intro: [
    `長期負債除了借貸之外，還包括租賃、退休福利等責任；以股份為基礎的薪酬則影響開支和股東權益。本單元說明承租人和出租人怎樣處理租賃，介紹界定供款和界定福利退休計劃，以及股票和期權薪酬的會計處理，最後說明應付債券以攤銷成本計量的方法，以及分析員常做的調整。`,
    `Beyond borrowing, long-term liabilities include leases and post-employment benefit obligations, while share-based pay affects both expenses and equity. This module explains how lessees and lessors account for leases, introduces defined contribution and defined benefit pension plans and the accounting for stock and option compensation, and finishes with bonds payable at amortised cost and the adjustments analysts commonly make.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`租賃`, `Leases`],
      blocks: [
        ['p', `租賃是在一段時間內以付款換取使用某項資產的權利的合約。承租人（lessee）在開始時確認一項使用權資產（right-of-use asset）和一項租賃負債，兩者都等於未來租金的現值。為期十二個月或以下的短期租賃可以豁免；IFRS 亦豁免低價值資產（例如手提電腦）的租賃。`,
              `A lease is a contract giving the right to use an asset for a period in exchange for payments. At the start, the lessee recognises a right-of-use asset and a lease liability, both equal to the present value of future payments. Short-term leases of twelve months or less can be exempted, and IFRS also exempts leases of low-value assets such as laptops.`],
        ['tbl', {
          head: [[``, ``], [`IFRS 16（所有租賃）和 US GAAP 融資租賃`, `IFRS 16 (all leases) and US GAAP finance leases`], [`US GAAP 經營租賃`, `US GAAP operating leases`]],
          rows: [
            [[`資產負債表`, `Balance sheet`], [`使用權資產和租賃負債`, `Right-of-use asset and lease liability`], [`使用權資產和租賃負債`, `Right-of-use asset and lease liability`]],
            [[`損益表`, `Income statement`], [`使用權資產的折舊（直線）加租賃負債的利息；開支前高後低`, `Straight-line depreciation of the asset plus interest on the liability; expense falls over time`], [`單一的直線租賃成本，列入經營開支`, `A single straight-line lease cost in operating expenses`]],
            [[`現金流量表`, `Cash flow statement`], [`本金部分列入融資活動；利息部分按利息的分類處理`, `The principal portion goes in financing; interest follows the interest classification`], [`全部租金列入經營活動`, `The whole payment goes in operating`]]
          ]
        }],
        ['p', `所以同一份租約，IFRS 公司的 EBITDA 和經營現金流會較高（租金不列作經營開支，本金屬融資活動），但頭幾年的總開支也較高。整個租期的總開支兩者相同。`,
              `So for the same lease, an IFRS company shows higher EBITDA and operating cash flow (the payments are not operating expenses and the principal is financing), but higher total expense in the early years. Total expense over the term is the same.`],
        ['w', 'lease', { pay: 10000, n: 5, r: 6 }],
        ['h3', `出租人`, `Lessors`],
        ['p', `出租人（lessor）要把租賃分為融資租賃和經營租賃。如果租賃把資產擁有權的大部分風險和回報轉移給承租人（例如租期佔資產經濟壽命的大部分、租金現值接近資產的公允價值，或租約結束時擁有權轉移），就是融資租賃：出租人終止確認資產，改為確認應收租賃款，並在租期內確認利息收入；如果出租人是製造商或經銷商，開始時還可能確認銷售利潤。否則就是經營租賃：出租人保留資產並繼續折舊，租金收入一般以直線法確認。`,
              `A lessor classifies each lease as a finance or an operating lease. If the lease transfers substantially all the risks and rewards of ownership to the lessee, for example when the term covers most of the asset's economic life, the present value of payments is close to its fair value, or ownership passes at the end, it is a finance lease: the lessor derecognises the asset, records a lease receivable and earns interest income over the term, and a manufacturer or dealer lessor may also book a selling profit at the start. Otherwise it is an operating lease: the lessor keeps and depreciates the asset and usually recognises rental income straight-line.`],
        ['key', `承租人確認使用權資產和租賃負債。IFRS 16 和 US GAAP 融資租賃：折舊加利息，開支前高後低；US GAAP 經營租賃：直線租賃成本，全部現金流屬經營活動。出租人分融資租賃和經營租賃。`,
                `Lessees recognise a right-of-use asset and a lease liability. IFRS 16 and US GAAP finance leases: depreciation plus interest, front-loaded; US GAAP operating leases: straight-line cost with all cash flows in operating. Lessors classify leases as finance or operating.`]
      ]
    },
    {
      id: 'l2',
      title: [`退休福利和以股份為基礎的薪酬`, `Pensions and share-based compensation`],
      blocks: [
        ['tbl', {
          head: [[``, ``], [`界定供款計劃`, `Defined contribution plan`], [`界定福利計劃`, `Defined benefit plan`]],
          rows: [
            [[`公司的承諾`, `The employer's promise`], [`每期供款一個指定金額`, `To contribute a set amount each period`], [`退休後支付按公式計算的福利，例如按年資和最後薪金計算`, `To pay a formula benefit in retirement, such as by years of service and final salary`]],
            [[`投資風險`, `Investment risk`], [`由僱員承擔`, `Borne by the employee`], [`由公司承擔`, `Borne by the employer`]],
            [[`會計處理`, `Accounting`], [`開支等於供款；沒有其他負債`, `Expense equals the contribution; no further liability`], [`要估計福利責任的現值，並與計劃資產比較`, `The obligation's present value must be estimated and compared with plan assets`]]
          ]
        }],
        ['p', `界定福利計劃的福利責任（defined benefit obligation）是按精算假設估計的未來福利的現值。計劃資產減去福利責任就是計劃的盈虧狀況（funded status）：福利責任大於計劃資產，資產負債表上列示淨退休金負債；相反則列示淨退休金資產（有上限）。`,
              `A defined benefit plan's obligation is the present value of future benefits estimated with actuarial assumptions. Plan assets minus the obligation is the funded status: if the obligation exceeds the assets, the balance sheet shows a net pension liability; otherwise a net pension asset, subject to a ceiling.`],
        ['ul', [`<b>IFRS</b>：服務成本和淨利息（折現率 × 淨負債或淨資產）計入損益；重新計量（精算損益，以及計劃資產回報與利息部分的差額）計入其他全面收益，永不重新分類到損益表。`,
                `<b>US GAAP</b>：服務成本列入經營開支；利息成本、計劃資產的預期回報，以及以前服務成本和精算損益的攤銷，列在經營利潤之外。精算損益先計入其他全面收益，之後逐步攤銷到損益表。`],
               [`<b>IFRS</b>: service cost and net interest (discount rate × the net liability or asset) go to profit or loss; remeasurements (actuarial gains and losses, and the difference between the return on plan assets and the interest component) go to OCI and are never recycled.`,
                `<b>US GAAP</b>: service cost is an operating expense; interest cost, the expected return on plan assets and amortisation of prior service cost and actuarial gains and losses sit outside operating income. Actuarial gains and losses go first to OCI and are then amortised into profit or loss.`]],
        ['ex', `例子：IFRS 下的退休金開支`, `Example: pension cost under IFRS`,
              `年初福利責任 1,000，計劃資產 900，淨負債 100；折現率 5%；今年服務成本 60。損益表的退休金開支 = 服務成本 60 + 淨利息 5% × 100 = 65。如果折現率在年底下降，福利責任的現值會上升，帶來精算虧損，計入其他全面收益。`,
              `At the start of the year the obligation is 1,000 and plan assets 900, a net liability of 100; the discount rate is 5% and service cost this year is 60. Pension cost in profit or loss = service cost 60 + net interest 5% × 100 = 65. If the discount rate falls at year end, the obligation's present value rises, producing an actuarial loss in OCI.`],
        ['p', `主要的精算假設包括折現率、薪金增長率、預期壽命，以及（US GAAP 的）計劃資產預期回報。提高折現率會降低福利責任；提高預期回報會降低 US GAAP 下的退休金開支。分析員要比較公司與同業的假設。`,
              `The key actuarial assumptions are the discount rate, salary growth, life expectancy and, under US GAAP, the expected return on plan assets. A higher discount rate lowers the obligation; a higher expected return lowers US GAAP pension cost. Analysts should compare these assumptions with peers'.`],
        ['h3', `以股份為基礎的薪酬`, `Share-based compensation`],
        ['p', `公司可以用股票或期權支付部分薪酬，把員工的利益與股東連結。股票獎勵（例如受限制股份和表現股份）按授出日的公允價值計算；期權則以期權定價模型估計授出日的公允價值，輸入包括股價波幅、預期年期、無風險利率和股息率。薪酬開支在歸屬期（vesting period）內分攤確認，同時增加權益。`,
              `Companies can pay part of compensation in shares or options, aligning staff with shareholders. Stock awards such as restricted and performance shares are valued at grant-date fair value; options are valued at grant date with an option pricing model, using volatility, expected life, the risk-free rate and the dividend yield. The expense is recognised over the vesting period, with a matching increase in equity.`],
        ['ex', `例子：期權薪酬開支`, `Example: option compensation expense`,
              `公司授出 100,000 份期權，授出日每份公允價值 3 元，四年後歸屬。每年的薪酬開支 = 100,000 × 3 ÷ 4 = 75,000 元。這是非現金開支，但代表真實的經濟成本，日後期權行使時亦會攤薄現有股東的權益。`,
              `A company grants 100,000 options worth $3 each at grant date, vesting in four years. Annual compensation expense = 100,000 × 3 ÷ 4 = $75,000. It is a non-cash expense, but a real economic cost, and exercise will later dilute existing shareholders.`],
        ['key', `界定供款計劃的開支等於供款；界定福利計劃要比較福利責任與計劃資產，IFRS 把重新計量計入其他全面收益。股票和期權薪酬按授出日公允價值在歸屬期內列作開支。`,
                `Defined contribution cost equals the contribution; defined benefit plans compare the obligation with plan assets, and IFRS puts remeasurements in OCI. Stock and option pay is expensed at grant-date fair value over the vesting period.`]
      ]
    },
    {
      id: 'l3',
      title: [`應付債券和分析員的調整`, `Bonds payable and analyst adjustments`],
      blocks: [
        ['p', `公司發行債券時，所得款項等於未來票息和本金按發行時市場利率折現的現值。票面利率低於市場利率，債券以折讓發行；高於市場利率，則以溢價發行。發行後，債券一般以攤銷成本計量：每期的利息開支 = 期初帳面值 × 發行時的市場利率（實際利率法），利息開支與票息的差額用來攤銷折讓或溢價，令帳面值在到期時等於面值。`,
              `When a company issues a bond, the proceeds equal the present value of the coupons and principal at the market rate at issue. A coupon below the market rate means a discount; above it, a premium. Afterwards the bond is usually carried at amortised cost: each period's interest expense = opening carrying amount × the market rate at issue (the effective interest method), and the difference between interest expense and the coupon amortises the discount or premium so the carrying amount reaches face value at maturity.`],
        ['w', 'bondam', { face: 1000, cpn: 5, mkt: 6, n: 5 }],
        ['p', `以折讓發行的債券，每年的利息開支高於支付的票息。現金流量表上，支付的票息按利息的分類處理，發行所得和到期還款則屬融資活動。公司提早贖回債券時，贖回價與帳面值的差額列作損益。IFRS 和 US GAAP 亦容許公司選擇以公允價值計量某些金融負債；IFRS 下，因公司本身信貸風險改變而引致的公允價值變動計入其他全面收益。`,
              `For a bond issued at a discount, interest expense each year exceeds the coupon paid. In the cash flow statement, coupons follow the interest classification, while issue proceeds and repayment at maturity are financing. If the company retires a bond early, the difference between the price paid and the carrying amount is a gain or loss. IFRS and US GAAP also let companies elect fair value for some financial liabilities; under IFRS, fair value changes caused by the company's own credit risk go to OCI.`],
        ['h3', `披露和分析員的調整`, `Disclosures and analyst adjustments`],
        ['ul', [`附註披露債務的到期時間表、利率、抵押和契約條款，以及債務的公允價值。到期集中在短期內的公司有再融資風險。`,
                `比較 US GAAP 經營租賃很多的公司時，可以把經營租賃負債計入債務，並把租賃成本拆分為折舊和利息，使數字與 IFRS 公司可比。`,
                `界定福利計劃的赤字可以視作類似債務的責任，計入槓桿比率。`,
                `以股份為基礎的薪酬雖然不涉及現金，但計算自由現金流和估值時，應視作真實的成本。`],
               [`The notes disclose the debt maturity schedule, interest rates, collateral and covenants, and the fair value of debt. Maturities bunched in the near term mean refinancing risk.`,
                `When comparing companies with large US GAAP operating leases, add the lease liabilities to debt and split lease cost into depreciation and interest so the figures are comparable with IFRS companies.`,
                `A defined benefit deficit can be treated as debt-like and included in leverage ratios.`,
                `Share-based pay involves no cash, but should be treated as a real cost in free cash flow and valuation.`]],
        ['key', `債券以發行時市場利率的現值發行；以攤銷成本計量時，利息開支 = 期初帳面值 × 市場利率，差額攤銷折讓或溢價。分析員會把租賃和退休金赤字視作債務，並把股份薪酬視作真實成本。`,
                `Bonds are issued at the present value at the market rate; at amortised cost, interest expense = opening carrying amount × market rate, with the difference amortising the discount or premium. Analysts treat lease and pension deficits as debt and share-based pay as a real cost.`]
      ]
    }
  ],
  quiz: [
    [`承租人在租賃開始時確認的使用權資產等於甚麼？`, `At the start of a lease, the lessee's right-of-use asset is usually equal to…`,
      [[`未來租金的現值`, `the present value of future payments`], [`未來租金的總和`, `the sum of all future payments`], [`第一年的租金`, `the first year's payment only`]], 0,
      `租賃負債亦以租金的現值計量。`, `The lease liability is also measured at that present value.`],
    [`同一份租約，與 US GAAP 經營租賃相比，IFRS 16 會令甚麼較高？`, `For the same lease, what is higher under IFRS 16 than under a US GAAP operating lease?`,
      [[`第一年的經營開支`, `First-year operating expenses`], [`經營現金流`, `Operating cash flow`], [`整個租期的總開支`, `Total expense over the term`]], 1,
      `IFRS 下本金部分列入融資活動，不在經營現金流中。`, `Under IFRS the principal portion sits in financing, not operating.`],
    [`哪一類退休計劃的投資風險由公司承擔？`, `Under which kind of pension plan does the employer bear the investment risk?`,
      [[`界定供款計劃`, `A defined contribution plan`], [`由僱員自行投資的計劃`, `A plan employees invest themselves`], [`界定福利計劃`, `A defined benefit plan`]], 2,
      `公司承諾按公式支付福利，投資不足時要補足。`, `The employer promises a formula benefit and must make up any shortfall.`],
    [`IFRS 下，福利責任 800、計劃資產 700、折現率 4%、服務成本 50。損益表的退休金開支是多少？`, `Under IFRS, the obligation is 800, plan assets 700, the discount rate 4% and service cost 50. What is pension cost in profit or loss?`,
      [[`54`, `54`], [`82`, `82`], [`50`, `50`]], 0,
      `50 + 4% × (800 − 700) = 54。`, `50 + 4% × (800 − 700) = 54.`],
    [`IFRS 下，界定福利計劃的精算虧損計入哪裏？`, `Under IFRS, where do actuarial losses on a defined benefit plan go?`,
      [[`損益表，即時確認`, `Profit or loss, immediately`], [`其他全面收益，不重新分類`, `OCI, never recycled`], [`保留盈利，分十年攤銷`, `Retained earnings over ten years`]], 1,
      `重新計量計入其他全面收益，永不轉入損益表。`, `Remeasurements go to OCI and are never moved to profit or loss.`],
    [`授出 40,000 份期權，每份公允價值 5 元，兩年後歸屬。每年的薪酬開支是多少？`, `A firm grants 40,000 options worth $5 each, vesting in two years. What is the annual expense?`,
      [[`200,000 元`, `$200,000`], [`50,000 元`, `$50,000`], [`100,000 元`, `$100,000`]], 2,
      `40,000 × 5 ÷ 2 = 100,000 元。`, `40,000 × 5 ÷ 2 = $100,000.`],
    [`債券的票面利率低於發行時的市場利率，會怎樣發行？`, `If a bond's coupon is below the market rate at issue, how is it issued?`,
      [[`以折讓發行`, `At a discount`], [`以溢價發行`, `At a premium`], [`以面值發行`, `At face value`]], 0,
      `發行價低於面值，利息開支每年高於票息。`, `The price is below face, and interest expense exceeds the coupon each year.`],
    [`債券帳面值 960，市場利率（發行時）6%，票息 50。第一年的利息開支是多少？`, `A bond's carrying amount is 960, the market rate at issue 6% and the coupon 50. What is first-year interest expense?`,
      [[`50.00`, `50.00`], [`57.60`, `57.60`], [`60.00`, `60.00`]], 1,
      `960 × 6% = 57.60；7.60 用來攤銷折讓。`, `960 × 6% = 57.60, with 7.60 amortising the discount.`]
  ],
  terms: [
    [`租賃`, `Lease`, `以付款換取在一段時間內使用某項資產的合約。`, `A contract to use an asset for a period in exchange for payments.`],
    [`使用權資產`, `Right-of-use asset`, `承租人在租期內使用租賃資產的權利。`, `The lessee's right to use the leased asset over the term.`],
    [`租賃負債`, `Lease liability`, `未來租金的現值。`, `The present value of future lease payments.`],
    [`融資租賃`, `Finance lease`, `把擁有權的大部分風險和回報轉移給承租人的租賃。`, `A lease transferring most risks and rewards of ownership to the lessee.`],
    [`經營租賃`, `Operating lease`, `沒有轉移擁有權的大部分風險和回報的租賃。`, `A lease that does not transfer most risks and rewards of ownership.`],
    [`界定供款計劃`, `Defined contribution plan`, `公司只承諾供款指定金額的退休計劃。`, `A plan where the employer promises only set contributions.`],
    [`界定福利計劃`, `Defined benefit plan`, `公司承諾按公式支付退休福利的計劃。`, `A plan where the employer promises a formula retirement benefit.`],
    [`福利責任`, `Defined benefit obligation`, `未來退休福利按精算假設計算的現值。`, `The present value of future benefits under actuarial assumptions.`],
    [`盈虧狀況`, `Funded status`, `計劃資產減福利責任。`, `Plan assets minus the benefit obligation.`],
    [`服務成本`, `Service cost`, `僱員在本期服務而增加的福利責任。`, `The increase in the obligation from employees' service this period.`],
    [`重新計量`, `Remeasurements`, `精算損益和資產回報差額，IFRS 下計入其他全面收益。`, `Actuarial gains and losses and asset return differences, in OCI under IFRS.`],
    [`歸屬期`, `Vesting period`, `員工要服務才可取得股份或期權的期間。`, `The service period before staff own the shares or options.`],
    [`以股份為基礎的薪酬`, `Share-based compensation`, `以股票或期權支付的薪酬。`, `Compensation paid in shares or options.`],
    [`實際利率法`, `Effective interest method`, `以發行時市場利率乘帳面值計算利息開支的方法。`, `Computing interest expense as the market rate at issue times the carrying amount.`],
    [`折讓發行`, `Issued at a discount`, `發行價低於面值的債券。`, `A bond sold below its face value.`]
  ]
});
