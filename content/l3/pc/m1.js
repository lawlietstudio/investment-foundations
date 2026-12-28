/* CFA Level III · Portfolio Construction · LM1 — Overview of Equity Portfolio Management (original content) */
IF.addModule({
  id: 'l3pc1',
  intro: [
    `股票在組合中不只為了升值。本單元說明股票的角色、投資範圍怎樣劃分、持有股票的收入與成本、股東參與，以及由被動到主動的光譜和基準的選擇。`,
    `Equities do more in a portfolio than grow. This module covers their roles, how the universe is segmented, the income and costs of owning them, shareholder engagement, and the range from passive to active along with the choice of benchmark.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`角色和劃分方法`, `Roles and segmentation`],
      blocks: [
        ['ul', [`<b>資本增值</b>：長期回報較高，在經濟增長期尤佳。`, `<b>股息收入</b>：較債息易變，但可隨盈利增長。`, `<b>分散</b>：與債券等資產相關性不完美；但危機時相關性上升。`, `<b>通脹對沖</b>：能轉嫁成本的公司較好；商品生產商直接受惠。整體股市效果不一。`, `<b>客戶特定需要</b>：ESG、宗教或地區要求。`], [`<b>Capital appreciation</b>: higher long-run returns, especially when the economy grows.`, `<b>Dividend income</b>: less steady than coupons but able to grow with profits.`, `<b>Diversification</b>: imperfect correlation with bonds and other assets, though it rises in crises.`, `<b>Inflation hedge</b>: best where costs can be passed on or for commodity producers; mixed for the market overall.`, `<b>Client needs</b>: ESG, religious or regional requirements.`]],
        ['tbl', { head: [[`劃分`, `Segment by`], [`優點`, `Pros`], [`缺點`, `Cons`]], rows: [
          [[`規模和風格`, `Size and style`], [`配合風險回報特性；分散；便於建立基準`, `Matches risk and return traits; diversifies; easy benchmarks`], [`公司特性隨時間轉變；定義不一`, `Companies migrate; definitions differ`]],
          [[`地區`, `Geography`], [`分散經濟和貨幣風險；可表達地區看法`, `Diversifies economic and currency risk; expresses regional views`], [`跨國公司模糊界線；貨幣風險`, `Multinationals blur borders; currency risk`]],
          [[`經濟活動（行業）`, `Economic activity (sector)`], [`便於分析，配合周期`, `Suits analysis and the cycle`], [`綜合企業難以歸類；分類標準不同`, `Conglomerates are hard to place; schemes differ`]]] }],
        ['ex', `例子：地區分散是否真實？`, `Example: is the regional spread real?`, `「本國大型股」基金中，成分公司 55% 收入來自海外；「國際股票」基金有 30% 收入來自本國。以上市地劃分，高估了兩者之間的分散作用；應同時看收入來源。`, `Companies in a "domestic large-cap" fund earn 55% of revenue abroad, while an "international" fund earns 30% in the home country. Splitting by listing overstates diversification; look at where revenue arises too.`],
        ['key', `股票提供增長、收入、分散和部分通脹保護。劃分方法各有盲點，宜交叉使用。`, `Equities give growth, income, diversification and some inflation cover. Each way of segmenting has blind spots, so use more than one.`]
      ]
    },
    {
      id: 'l2',
      title: [`收入、成本和股東參與`, `Income, costs and engagement`],
      blocks: [
        ['p', `<b>收入</b>：股息（可能有預扣稅）、<b>證券借出</b>（大型股費率低，難借股票可達每年 5–15%；借出期間失去投票權，收到的是代替股息的付款）、<b>期權策略</b>（備兌認購期權、現金擔保認沽期權，以放棄升幅或承擔下跌換取權金）。`, `<b>Income</b>: dividends (perhaps after withholding tax); <b>securities lending</b> (tiny fees on large caps, but 5–15% a year on hard-to-borrow stock; the lender loses the vote and receives payments in place of dividends); and <b>option writing</b> (covered calls and cash-secured puts earn premium in return for upside given up or downside taken).`],
        ['p', `<b>成本</b>：管理費、<b>業績費</b>（常設高水位）、行政費、推廣和分銷費、交易成本（明確和隱藏），以及策略成本。動量策略需要流動性，往往追價，隱藏成本高；價值和逆向策略提供流動性，成本較低。`, `<b>Costs</b>: management fees, <b>performance fees</b> (often with a high-water mark), administration, marketing and distribution, trading costs (explicit and hidden), and strategy costs. Momentum strategies demand liquidity and chase prices, so hidden costs are high; value and contrarian ones supply it and pay less.`],
        ['ex', `例子：證券借出值不值得？`, `Example: is lending worth it?`, `指數基金 10 億元，平均借出 12% 的資產，淨費率 0.6%。收入 = 10 億 × 12% × 0.6% = 72 萬，折合每年 0.072%，可抵銷大型股指數基金的部分費用；小型股基金的費率高得多，影響可達 0.1% 以上。`, `A $1 billion index fund lends 12% of its assets on average for a net fee of 0.6%. Income is $1 billion × 12% × 0.6% = $720,000, or 0.072% a year. That offsets part of a large-cap index fund's fee; small-cap funds earn much more and can gain over 0.1%.`],
        ['h3', `股東參與`, `Shareholder engagement`],
        ['p', `投資者就策略、資本配置、管治、薪酬和 ESG 與公司對話，並投票。好處：改善決策和長期價值。缺點：費時費錢；可能令管理層只重短期股價；可能取得內幕資料；而<b>搭便車者</b>不付代價亦受惠。`, `Investors talk with companies about strategy, capital allocation, governance, pay and ESG, and vote. It can improve decisions and long-run value. Drawbacks: it costs time and money, may push managers towards the short-term price, may expose the investor to inside information, and <b>free riders</b> gain without paying.`],
        ['p', `被動基金不能沽出不滿的公司，因此參與和投票更重要；但費用低，資源有限。<b>空投票</b>：借入股票取得投票權而沒有經濟利益。`, `Index funds can't sell companies they dislike, so engagement and voting matter more, though low fees limit resources. <b>Empty voting</b> means borrowing shares for the vote with no economic interest.`],
        ['key', `借出股票有收入，但暫失投票權。需要流動性的策略成本較高。參與有成效，但有搭便車問題。`, `Lending earns income but gives up the vote. Strategies that demand liquidity cost more. Engagement works but has free riders.`]
      ]
    },
    {
      id: 'l3',
      title: [`主動光譜和選擇基準`, `The active spectrum and benchmarks`],
      blocks: [
        ['p', `<b>主動程度</b>應考慮：對跑贏的信心、客戶偏好、是否有合適基準、客戶特定要求（如 ESG 排除）、主動管理的風險和成本，以及稅務。`, `<b>How active to be</b> depends on confidence of outperforming, client preference, a suitable benchmark, client-specific mandates such as ESG exclusions, the risks and costs of active management, and tax.`],
        ['p', `好的基準指數應<b>按規則編製</b>、<b>透明</b>、<b>可投資</b>。重要特性：市值範圍、風格、集中度、調整頻率和成分股變動方式。`, `A good benchmark index is <b>rules-based</b>, <b>transparent</b> and <b>investable</b>. Look at its size range, style, concentration, rebalancing frequency and how members change.`],
        ['ex', `例子：錯配的基準`, `Example: a mismatched benchmark`, `經理專投小型價值股，卻以大型股綜合指數為基準。某年小型價值股升 14%，大型股升 8%，經理升 12%。相對大型股似乎跑贏 4%；相對合適的基準其實落後 2%。`, `A small-cap value manager is measured against a broad large-cap index. In a year when small value returns 14% and large caps 8%, the manager returns 12%. That looks like 4% of outperformance; against the right benchmark it is a 2% shortfall.`],
        ['w', 'essay', { s: [`Vale 基金會的投資委員會考慮把 2 億元股票由主動大型股經理（費用 0.65%）轉為指數基金（費用 0.04%）。主動經理過去八年扣費前每年跑贏 0.3%。基金會有煙草排除政策，並希望就氣候議題與公司對話。委員 Noel 說：「指數基金不能沽出股票，所以股東參與毫無意義。」`, `The Vale Foundation is thinking of moving $200 million of equities from an active large-cap manager (fee 0.65%) to an index fund (0.04%). Before fees the manager has beaten the index by 0.3% a year for eight years. The foundation excludes tobacco and wants to engage companies on climate. Member Noel says: "An index fund can't sell shares, so engagement is pointless."`], qs: [
          { q: [`以數字評估現有經理，並提出建議。`, `Assess the current manager with figures and make a recommendation.`], a: [[`扣費後主動回報 = 0.30 − 0.65 = −0.35%，落後指數基金約 0.31%（指數基金為 −0.04%）。`, `Net active return is 0.30 − 0.65 = −0.35%, about 0.31% worse than the index fund's −0.04%.`, 3], [`建議轉為指數管理，每年節省約 122 萬元費用；但需要排除煙草的指數或獨立戶口。`, `Move to index management, saving about $1.22 million a year in fees, using an ex-tobacco index or separate account.`, 3]] },
          { q: [`評論 Noel 的說法。`, `Evaluate Noel's statement.`], a: [[`不正確：正因為不能沽出，指數投資者更依賴投票和對話來改善長期價值。`, `Incorrect: precisely because it can't sell, an index investor relies on voting and dialogue to improve long-run value.`, 2], [`限制在於低費用下資源有限，以及其他股東搭便車。`, `The limits are scarce resources at low fees and free riding by others.`, 1]] }] }],
        ['key', `先扣費用再談跑贏。基準要配合經理的真實投資範圍。`, `Judge outperformance after fees. The benchmark must match what the manager really buys.`]
      ]
    }
  ],
  quiz: [
    [`哪種策略的隱藏交易成本通常最高？`, `Which strategy usually has the highest hidden trading costs?`, [[`深度價值`, `Deep value`], [`短期動量`, `Short-term momentum`], [`長線指數`, `Long-term indexing`]], 1, `需要流動性，並追逐價格。`, `It demands liquidity and chases prices.`],
    [`借出股票的投資者會暫時失去：`, `An investor who lends shares temporarily loses:`, [[`投票權`, `The right to vote`], [`價格風險`, `Price risk`], [`經濟上的股息`, `The economic value of dividends`]], 0, `股息由借方補回。`, `The borrower makes up the dividends.`],
    [`哪項不是良好股票基準的特性？`, `Which isn't a feature of a good equity benchmark?`, [[`按規則編製`, `Built to published rules`], [`可投資`, `Investable in practice`], [`經理可隨時更改成分`, `Changed by the manager at will`]], 2, `應透明並按規則。`, `It should be transparent and rules-based.`],
    [`其他股東不付成本而享受參與成果，稱為：`, `Other holders enjoy the results of engagement at no cost. This is:`, [[`搭便車問題`, `The free-rider problem`], [`空投票`, `Empty voting`], [`隱形指數化`, `Closet indexing`]], 0, `減低投資者參與的誘因。`, `It weakens the incentive to engage.`],
    [`基金平均借出 20% 資產，淨費率 1.5%。每年增加回報：`, `A fund lends 20% of assets on average for a net fee of 1.5%. That adds a yearly return of:`, [[`1.50%`, `1.50%`], [`0.30%`, `0.30%`], [`0.03%`, `0.03%`]], 1, `20% × 1.5%。`, `20% × 1.5%.`],
    [`以行業劃分股票的主要困難是？`, `The main difficulty in segmenting by sector is that:`, [[`行業與周期無關`, `Sectors ignore the cycle`], [`沒有任何分類標準`, `No classification exists`], [`多元業務公司難以歸類`, `Diversified firms are hard to place`]], 2, `一間公司可跨多個行業。`, `One firm can span several sectors.`]
  ],
  terms: [
    [`股東參與`, `Shareholder engagement`, `投資者與公司就策略和管治等對話和投票。`, `Dialogue and voting by investors on strategy, governance and more.`],
    [`空投票`, `Empty voting`, `有投票權而沒有相應經濟利益。`, `Holding votes without the matching economic interest.`],
    [`證券借出`, `Securities lending`, `有抵押地借出證券以收取費用。`, `Lending securities against collateral for a fee.`],
    [`高水位`, `High-water mark`, `須超越過往最高淨值才可再收業績費。`, `Performance fees resume only above the past peak value.`],
    [`備兌認購期權`, `Covered call`, `持有股票並沽出其認購期權。`, `Owning a share and selling a call on it.`]
  ]
});
