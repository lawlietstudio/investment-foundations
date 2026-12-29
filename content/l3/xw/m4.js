/* CFA Level III · Private Wealth Pathway · LM4 — Investment Planning (original content) */
IF.addModule({
  id: 'l3xw4',
  intro: [
    `私人客戶要看稅後結果。本單元說明怎樣選擇配置、把資產放在合適的戶口、規劃退休提款，以及用報告評估計劃是否成功。`,
    `For private clients, after-tax results count. This module covers choosing an allocation, placing assets in the right accounts, planning retirement income, and judging success through reporting.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`為私人客戶配置`, `Allocating for private clients`],
      blocks: [
        ['p', `步驟：投資政策聲明 → 選擇資產類別 → 稅後和扣費後的資本市場預期 → 傳統（均值方差）或目標為本的配置 → 揀選工具 → 監察。`, `Steps: policy statement, asset classes, after-tax and after-fee market expectations, a traditional (mean–variance) or goals-based allocation, vehicles, monitoring.`],
        ['f', [`稅後回報 = 稅前回報 ×（1 − 稅率）；稅後波幅 ≈ 稅前波幅 ×（1 − 稅率）`, `After-tax return = pre-tax return × (1 − tax rate); after-tax volatility ≈ volatility × (1 − tax rate)`], `每年全數課稅並可抵銷虧損時`, `When returns are taxed yearly and losses are deductible`],
        ['tbl', { head: [[``, ``], [`私人客戶`, `Private client`], [`機構`, `Institution`]], rows: [
          [[`年期`, `Horizon`], [`有限、多個階段`, `Finite, several stages`], [`長或永久`, `Long or perpetual`]],
          [[`稅`, `Tax`], [`往往最重要`, `Often decisive`], [`多免稅`, `Often exempt`]],
          [[`治理`, `Governance`], [`非正式、受情緒影響`, `Informal, emotional`], [`委員會`, `Committee`]],
          [[`規模`, `Scale`], [`較少機會投資另類資產`, `Less access to alternatives`], [`較多`, `More`]]] }],
        ['p', `<b>投資工具</b>：個別證券（可控制稅務、可收割虧損）、獨立戶口、互惠基金（或被動收到應稅分派）、ETF（一般較節稅）、另類基金（要考慮資格和流動性）。`, `<b>Vehicles</b>: individual securities (control over tax and loss harvesting), separate accounts, mutual funds (may pass on taxable payouts), ETFs (usually more tax-efficient) and alternative funds (check eligibility and liquidity).`],
        ['key', `先看稅後、扣費後的回報，再談配置。`, `Look at returns after tax and fees before you allocate.`]
      ]
    },
    {
      id: 'l2',
      title: [`稅務效率和資產放置`, `Tax efficiency and asset location`],
      blocks: [
        ['p', `<b>戶口類別</b>：<b>應稅</b>；<b>遞延稅</b>（投入時扣稅，提取時課稅）；<b>免稅</b>（以稅後資金投入，提取免稅）。`, `<b>Accounts</b> are <b>taxable</b>, <b>tax-deferred</b> (deductible going in, taxed coming out) or <b>tax-exempt</b> (funded after tax, free coming out).`],
        ['w', 'taxacct', {}],
        ['ex', `例子：哪個戶口？`, `Example: which account?`, `稅前投入 1 萬，回報 6%，25 年。現時稅率 40%，退休時 25%。遞延稅：10,000 × 4.292 × 0.75 = 32,189。免稅：6,000 × 4.292 = 25,751。應稅（每年課稅 25%，實得 4.5%）：6,000 × 3.005 = 18,033。`, `Contribute $10,000 before tax at 6% for 25 years, with tax at 40% now and 25% in retirement. Tax-deferred: 10,000 × 4.292 × 0.75 = $32,189. Tax-exempt: 6,000 × 4.292 = $25,751. Taxable, taxed 25% yearly so earning 4.5%: 6,000 × 3.005 = $18,033.`],
        ['p', `<b>資產放置</b>：稅務效率低的資產（高收益債、REIT、高換手策略）放入受保護戶口；稅務效率高的（指數股票、免稅市政債、長期持有股票）放在應稅戶口。`, `<b>Asset location</b>: put tax-inefficient assets (high-yield bonds, REITs, high-turnover strategies) in sheltered accounts and efficient ones (index equity, tax-free municipal bonds, buy-and-hold stocks) in taxable accounts.`],
        ['ul', [`<b>收割虧損</b>：出售虧損證券抵銷增值，並買入相似（非實質相同）的替代品。`, `<b>選擇批次</b>：先賣成本最高的一批（HIFO）。`, `<b>延長持有</b>：由短期稅率變為長期稅率。`, `<b>收割增值</b>：在低稅率年份先實現增值。`], [`<b>Loss harvesting</b>: sell losers to offset gains and buy a similar, not substantially identical, substitute.`, `<b>Lot selection</b>: sell the highest-cost lot first (HIFO).`, `<b>Hold longer</b>: move from short-term to long-term rates.`, `<b>Gain harvesting</b>: realise gains in a low-tax year.`]],
        ['key', `稅重的資產放受保護戶口。退休稅率較低，用遞延稅；較高，用免稅。`, `Shelter heavily taxed assets. Lower tax in retirement favours tax-deferred; higher favours tax-exempt.`]
      ]
    },
    {
      id: 'l3',
      title: [`退休規劃和評估`, `Retirement planning and review`],
      blocks: [
        ['p', `退休收入三支柱：政府退休金、僱主計劃、個人儲蓄。各地對領取年齡、稅務、提早提取、最低提款和跨境轉移的規定不同，移居前應先了解。`, `Retirement rests on state pension, employer plan and personal savings. Rules on age, tax, early access, required withdrawals and moving abroad differ by country; check before relocating.`],
        ['ul', [`<b>死亡率表</b>：以每年存活概率乘以支出，再折現。`, `<b>年金</b>：把長壽風險轉移，但不可逆、或無遺產、有通脹和發行人風險。`, `<b>蒙特卡羅模擬</b>：計算達標概率，可處理稅、回報次序和變動支出。`, `<b>提款次序</b>：一般先用應稅戶口，再遞延稅，最後免稅；但應配合每年稅階。`], [`<b>Mortality tables</b>: weight each year's spending by survival probability and discount.`, `<b>Annuities</b> transfer longevity risk but are irreversible, may leave no estate, and carry inflation and issuer risk.`, `<b>Monte Carlo simulation</b> gives the probability of success, handling tax, return sequence and varying spending.`, `<b>Withdrawal order</b>: usually taxable, then tax-deferred, then tax-exempt, adjusted to fill low tax brackets each year.`]],
        ['ex', `例子：早期提款率`, `Example: a safe start`, `退休資產 200 萬，每年需 11 萬，退休金 4 萬，淨提款 7 萬 = 3.5%。模擬顯示 30 年成功率 91%。如延遲兩年退休，提款率降至約 3.1%，成功率升至 96%。`, `Retirement assets are $2 million, spending $110,000 and pensions $40,000, so withdrawals are $70,000, or 3.5%. Simulation gives a 91% chance over 30 years. Working two more years cuts the rate to about 3.1% and lifts the chance to 96%.`],
        ['p', `<b>評估是否成功</b>：先看目標是否仍可達到（資金比率、成功概率），再看稅後回報與基準比較、風險和費用，最後看流程有否跟從政策。報告應簡明，並於人生重大事件後檢討。`, `<b>Judging success</b>: first ask whether goals remain on track (funding ratio, probability), then compare after-tax returns with a benchmark, risk and fees, and lastly whether the policy was followed. Keep reports clear and review after major life events.`],
        ['w', 'essay', { s: [`Hugo（60 歲）計劃今年退休。資產：應稅戶口 90 萬元（指數股票 30 萬、高收益債 60 萬）；遞延稅戶口 110 萬元（指數股票）。退休後入息稅率 20%，現時 38%；利息按入息課稅，長期增值稅 15%。每年支出 9.5 萬元；政府退休金 67 歲起每年 3 萬元。他的報告只列出季度回報與標普 500 比較。`, `Hugo, 60, plans to retire this year. Assets: a taxable account of $900,000 ($300,000 index equity, $600,000 high-yield bonds) and a tax-deferred account of $1.1 million in index equity. Income tax is 38% now and 20% after retirement; interest is taxed as income and long-term gains at 15%. Spending is $95,000 a year, and a state pension of $30,000 starts at 67. His reports show only quarterly returns against the S&amp;P 500.`], qs: [
          { q: [`指出資產放置的錯誤並提出改善。`, `Identify the asset-location mistake and propose a fix.`], a: [[`高收益債利息按入息課稅，卻放在應稅戶口；稅務效率高的指數股票卻在遞延稅戶口。`, `High-yield interest is taxed as income yet sits in the taxable account, while tax-efficient index equity fills the deferred one.`, 2], [`在遞延稅戶口內把 60 萬股票換成高收益債，並在應稅戶口出售債券、買入指數股票。整體配置不變。`, `Swap $600,000 of equity for high-yield bonds inside the deferred account, and sell the bonds for index equity in the taxable one. Overall allocation is unchanged.`, 2]] },
          { q: [`計算首七年的提款率，並評論可持續性。`, `Calculate the withdrawal rate for the first seven years and comment on sustainability.`], a: [[`95,000 ÷ 2,000,000 = 4.75%，未計稅，偏高。`, `95,000 ÷ 2,000,000 = 4.75% before tax, which is high.`, 1], [`67 歲後 6.5 萬，約 3.25%；早段回報次序風險最大，可延遲退休、兼職或減少支出。`, `After 67 it is $65,000, about 3.25%; sequence risk is greatest early, so retire later, work part time or spend less.`, 2]] },
          { q: [`建議較合適的報告內容。`, `Recommend better reporting.`], a: [[`以達標概率或資金比率為主，配以稅後扣費回報和與政策配置相符的混合基準，而非標普 500。`, `Lead with probability of success or funding ratio, then after-tax, after-fee returns against a blended benchmark that fits the policy, not the S&amp;P 500.`, 2]] }] }],
        ['key', `成功是達到目標，不是跑贏指數。`, `Success is reaching goals, not beating an index.`]
      ]
    }
  ],
  quiz: [
    [`哪種資產最應放入遞延稅戶口？`, `Which asset best suits a tax-deferred account?`, [[`免稅市政債`, `Tax-free municipal bonds`], [`高收益公司債`, `High-yield corporate bonds`], [`長期持有的指數股票`, `Buy-and-hold index equity`]], 1, `利息按入息課稅。`, `Interest is taxed as income.`],
    [`預計退休時稅率會更高的年輕人，宜選：`, `A young worker expecting higher tax in retirement should prefer:`, [[`免稅戶口（先交稅）`, `A tax-exempt account`], [`遞延稅戶口`, `A tax-deferred account`], [`應稅戶口`, `A taxable account`]], 0, `在低稅率時交稅。`, `Pay tax while the rate is low.`],
    [`稅前回報 8%，每年按 30% 課稅。稅後回報是？`, `Pre-tax return is 8%, taxed yearly at 30%. The after-tax return is:`, [[`2.4%`, `2.4%`], [`7.7%`, `7.7%`], [`5.6%`, `5.6%`]], 2, `8 × 0.7。`, `8 × 0.7.`],
    [`想減低今年稅款，出售股票時應先賣：`, `To cut this year's tax when selling shares, first sell the lot with:`, [[`最高成本的一批`, `The highest cost`], [`最低成本的一批`, `The lowest cost`], [`最早買入的一批`, `The earliest purchase`]], 0, `實現增值最少。`, `It realises the least gain.`],
    [`終身年金主要轉移：`, `A life annuity mainly transfers:`, [[`通脹風險`, `Inflation risk`], [`長壽風險`, `Longevity risk`], [`早逝風險`, `Risk of early death`]], 1, `只要在生便有收入。`, `Income lasts as long as life.`],
    [`私人客戶投資計劃最重要的成功指標是：`, `The key measure of a private client's programme is:`, [[`每季跑贏股票指數`, `Beating a stock index quarterly`], [`最低的波幅`, `The lowest volatility`], [`達到目標的概率`, `The chance of meeting goals`]], 2, `計劃為目標而設。`, `The plan exists for its goals.`]
  ],
  terms: [
    [`資產放置`, `Asset location`, `決定把資產放在哪種稅務戶口。`, `Deciding which type of tax account holds each asset.`],
    [`遞延稅戶口`, `Tax-deferred account (TDA)`, `投入時扣稅、提取時課稅的戶口。`, `Deductible going in and taxed coming out.`],
    [`免稅戶口`, `Tax-exempt account (TEA)`, `以稅後資金投入、提取免稅的戶口。`, `Funded after tax and tax free coming out.`],
    [`收割虧損`, `Tax-loss harvesting`, `出售虧損資產以抵銷應稅增值。`, `Selling losers to offset taxable gains.`],
    [`最高成本先出`, `Highest in, first out (HIFO)`, `先出售成本最高批次的方法。`, `Selling the highest-cost lots first.`]
  ]
});
