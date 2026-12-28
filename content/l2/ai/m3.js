/* CFA Level II · Alternative Investments · LM3 — Real Estate through Publicly Traded Securities (original content) */
IF.addModule({
  id: 'l2ai3',
  intro: [
    `上市房地產證券讓投資者以一股的價錢，分享一批物業的收入。本單元比較各類證券、說明為何會計盈利不適合衡量 REIT，並以資產淨值、FFO、AFFO 倍數和股息折現為 REIT 估值。`,
    `Listed real estate lets an investor share the income of many buildings for the price of one share. This module compares the securities, explains why accounting profit suits REITs badly, and values REITs by net asset value, FFO and AFFO multiples, and discounted dividends.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`證券類型、好處和限制`, `Types, advantages and limits`],
      blocks: [
        ['tbl', { head: [[`類型`, `Type`], [`特點`, `Features`]], rows: [
          [[`股權 REIT`, `Equity REIT`], [`擁有並經營物業；把大部分應課稅收入派出，可獲公司層面免稅`, `Owns and runs property; exempt from corporate tax if it pays out most taxable income`]],
          [[`房地產營運公司（REOC）`, `Real estate operating company (REOC)`], [`一般公司，要繳稅；可以保留盈利，專注發展`, `An ordinary taxed company; free to retain earnings and focus on development`]],
          [[`按揭 REIT`, `Mortgage REIT`], [`持有按揭或按揭證券，槓桿高，受利率影響大`, `Holds mortgages or MBS with high leverage and rate risk`]],
          [[`按揭抵押證券`, `Mortgage-backed securities`], [`債務工具；見固定收益課題`, `Debt instruments; see Fixed Income`]]] }],
        ['p', `<b>與私人房地產比較</b>：上市證券流動性高、入場費低、有專業管理和分散、披露較多、有限責任，REIT 亦免雙重徵稅。<b>缺點</b>：價格隨股市波動，控制權少，投資者稅務彈性較小；REIT 要派出大部分收入，增長須靠發行新股或舉債，在市況差時特別困難；上市公司亦有合規成本和管治衝突（尤其外部管理的 REIT）。`, `<b>Against private real estate</b>, listed securities offer liquidity, small entry cost, professional management, diversification, disclosure, limited liability and, for REITs, no double taxation. <b>Drawbacks</b>: prices swing with the stock market, control is small and tax flexibility limited. REITs pay out most income, so growth needs new shares or debt, hard in poor markets. Listing also brings compliance costs and governance conflicts, especially at externally managed REITs.`],
        ['p', `<b>各類 REIT 的價值因素</b>：零售看每平方呎銷售額和入住率；寫字樓看租約到期分佈和租戶信用；工業物流看位置和貿易；酒店看每晚收入，波動最大；醫療看人口老化和政府付款；數據中心看雲端需求和電力供應；自助倉儲受搬遷和人口影響。`, `<b>What drives each REIT type</b>: retail, sales per square foot and occupancy; office, lease expiries and tenant credit; industrial, location and trade; hotels, nightly revenue, the most volatile; healthcare, ageing populations and government payment; data centres, cloud demand and power; self-storage, moves and population.`],
        ['key', `REIT：免公司稅、高派息、低保留。REOC：要繳稅，但可以自由再投資，適合發展型業務。`, `REITs: no corporate tax, high payout, low retention. REOCs: taxed, but free to reinvest, suiting developers.`]
      ]
    },
    {
      id: 'l2',
      title: [`資產淨值、FFO 和 AFFO`, `NAV, FFO and AFFO`],
      blocks: [
        ['p', `會計帳面值以歷史成本減折舊計算，常常遠離市值；折舊亦令 REIT 的盈利看來過低。因此業界用三個指標。`, `Book value is historical cost less depreciation, often far from market value, and depreciation makes a REIT's profit look too low. So the industry uses three measures.`],
        ['h3', `每股資產淨值（NAVPS）`, `Net asset value per share (NAVPS)`],
        ['ol', [`由最近 NOI 減去非現金租金（直線法租金），調整全年收購的影響。`, `按預期增長得出下年現金 NOI。`, `除以資本化率，得出物業價值。`, `加現金、應收帳和發展中項目；減債務和其他負債（以市值計）。`, `除以股數。商譽、遞延融資成本等無形資產不計。`], [`Start with recent NOI, remove non-cash (straight-line) rent and allow for a full year of acquisitions.`, `Grow it to next year's cash NOI.`, `Divide by the cap rate for property value.`, `Add cash, receivables and developments; subtract debt and other liabilities at market value.`, `Divide by shares. Ignore goodwill, deferred financing costs and similar intangibles.`]],
        ['ex', `例子：NAVPS`, `Example: NAVPS`, `最近 12 個月現金 NOI 2.70 億元，下年增長 3%，即 2.78 億。資本化率 6%，物業價值 46.35 億。加其他有形資產 1.65 億，減債務和負債 15 億 = 33.0 億。1 億股，NAVPS = 33.0 元。資本化率如升至 6.5%，NAVPS 只有 29.4 元，跌 11%。`, `Cash NOI for the last 12 months is $270 million and grows 3% to $278.1 million. At a 6% cap rate the property is worth $4,635 million. Add $165 million of other tangible assets and subtract $1,500 million of debt and liabilities for $3,300 million, or $33.0 on 100 million shares. If the cap rate rises to 6.5%, NAVPS is only $29.4, down 11%.`],
        ['h3', `FFO 和 AFFO`, `FFO and AFFO`],
        ['f', [`FFO = 淨利潤 + 物業折舊和攤銷 − 出售物業收益（+ 虧損）`, `FFO = net income + property depreciation and amortisation − gains on property sales (+ losses)`], `營運資金（funds from operations）`, `Funds from operations`],
        ['f', [`AFFO = FFO − 直線法租金調整 − 維持性資本開支 − 租賃佣金和裝修`, `AFFO = FFO − straight-line rent adjustment − maintenance capex − leasing commissions and tenant improvements`], `較接近可持續派息的現金`, `Closer to cash available for a sustainable dividend`],
        ['ex', `例子：由淨利潤到 AFFO`, `Example: from net income to AFFO`, `淨利潤 1.10 億，折舊 0.90 億，出售物業收益 0.15 億。FFO = 1.85 億，每股 1.85 元。直線法租金調整 0.12 億，維持性資本開支和租賃成本 0.33 億。AFFO = 1.40 億，每股 1.40 元。如果每股派息 1.30 元，AFFO 派息比率 93%，沒有太多緩衝。`, `Net income is $110 million, depreciation $90 million and gains on sales $15 million, so FFO is $185 million or $1.85 a share. Less $12 million of straight-line rent and $33 million of maintenance capex and leasing costs, AFFO is $140 million or $1.40. A dividend of $1.30 is 93% of AFFO, leaving little cushion.`],
        ['key', `NAVPS 用現金 NOI 和市場資本化率。FFO 加回折舊、減出售收益；AFFO 再扣直線法租金和維持性開支。`, `NAVPS uses cash NOI and market cap rates. FFO adds back depreciation and removes gains; AFFO also deducts straight-line rent and maintenance capex.`]
      ]
    },
    {
      id: 'l3',
      title: [`三種方法估值`, `Three ways to value`],
      blocks: [
        ['w', 'reitval', {}],
        ['p', `<b>相對估值</b>：P/FFO 和 P/AFFO 的高低，主要視乎 FFO 增長前景、物業類型和質素的風險、槓桿，以及利率。P/AFFO 較準確，但維持性開支涉及估計，各公司做法不一；P/FFO 較易比較。`, `<b>Relative value</b>: P/FFO and P/AFFO depend on expected FFO growth, the risk of the property type and quality, leverage and interest rates. P/AFFO is more accurate, but maintenance capex is an estimate that varies by company; P/FFO is easier to compare.`],
        ['p', `<b>股息折現</b>：REIT 派息高而穩定，兩階段或三階段股息模型很適用；亦可以折現 AFFO。`, `<b>Discounted dividends</b>: high, steady payouts suit two- or three-stage dividend models; AFFO can also be discounted.`],
        ['ex', `例子：三個答案怎樣解讀？`, `Example: reading three answers`, `同一 REIT：NAVPS 33.0 元；同業 P/FFO 17 倍，得 31.5 元；同業 P/AFFO 22 倍，得 30.8 元；股息折現：下年派息 1.36，之後永遠增長 4.0%，回報要求 8.2%，得 32.4 元。股價 28 元，較 NAV 折讓 15%。四個估計都高於市價，支持買入，但先要問折讓的原因：管理質素、槓桿，還是市場預期資本化率會上升？`, `For the same REIT, NAVPS is $33.0; peers at 17 times FFO give $31.5; 22 times AFFO gives $30.8; and next year's dividend of $1.36 growing 4.0% forever at a required return of 8.2% gives $32.4. The price of $28 is a 15% discount to NAV. All four support buying, but ask why: management quality, leverage, or an expected rise in cap rates?`],
        ['p', `<b>NAV 溢價和折讓</b>：市場相信管理層能以高於資本成本的回報增長，股價就會高於 NAV，REIT 可以發行新股買入物業而不攤薄股東。長期折讓則適宜出售物業和回購股份。`, `<b>Premiums and discounts to NAV</b>: when the market believes managers can grow above the cost of capital, shares trade over NAV and the REIT can issue stock to buy property without diluting owners. A lasting discount favours selling property and buying back shares.`],
        ['p', `NAV 的限制：它反映私人市場買家對物業的看法，而非上市股票投資者；資本化率難以準確估計；成交少時誤差更大。`, `NAV has limits: it reflects what private buyers would pay, not stock investors; cap rates are hard to pin down; and errors grow when few deals take place.`],
        ['key', `用 NAV、倍數和股息折現互相核對。折讓不等於便宜，先找出原因。`, `Cross-check NAV, multiples and discounted dividends. A discount isn't a bargain until you know its cause.`]
      ]
    }
  ],
  quiz: [
    [`淨利潤 80，折舊 70，出售物業收益 20。FFO 是？`, `Net income is 80, depreciation 70 and gains on property sales 20. FFO is:`, [[`130`, `130`], [`150`, `150`], [`170`, `170`]], 0, `80 + 70 − 20 = 130。`, `80 + 70 − 20 = 130.`],
    [`承上題，直線法租金調整 10，維持性資本開支 25。AFFO 是？`, `Continuing, straight-line rent is 10 and maintenance capex 25. AFFO is:`, [[`105`, `105`], [`95`, `95`], [`145`, `145`]], 1, `130 − 10 − 25 = 95。`, `130 − 10 − 25 = 95.`],
    [`現金 NOI 150，資本化率 5%，其他資產 100，負債 1,100，股數 50。NAVPS 是？`, `Cash NOI is 150, the cap rate 5%, other assets 100, liabilities 1,100 and there are 50 shares. NAVPS is:`, [[`60`, `60`], [`38`, `38`], [`40`, `40`]], 2, `(3,000 + 100 − 1,100) ÷ 50 = 40。`, `(3,000 + 100 − 1,100) ÷ 50 = 40.`],
    [`一間公司想把盈利全部投入新物業發展。哪種結構較合適？`, `A company wants to plough all its profit into development. Which structure suits it?`, [[`REOC`, `A REOC`], [`股權 REIT`, `An equity REIT`], [`按揭 REIT`, `A mortgage REIT`]], 0, `REIT 要派出大部分收入。`, `REITs must pay out most income.`],
    [`計算 NAVPS 時，哪項通常不計入資產？`, `Which is normally excluded from assets in NAVPS?`, [[`發展中土地`, `Land under development`], [`商譽`, `Goodwill`], [`應收帳`, `Receivables`]], 1, `只計有形資產。`, `Only tangible assets count.`],
    [`市場資本化率上升，REIT 的 NAVPS 會？`, `If market cap rates rise, a REIT's NAVPS will:`, [[`上升，槓桿愈高愈多`, `Rise, more so with more debt`], [`不變，與槓桿無關`, `Stay the same whatever the debt`], [`下跌，槓桿愈高愈多`, `Fall, more so with more debt`]], 2, `物業價值下跌而債務不變。`, `Property value falls while debt stays the same.`],
    [`哪類 REIT 的收入通常最波動？`, `Which REIT type usually has the most volatile revenue?`, [[`醫療`, `Healthcare`], [`工業`, `Industrial`], [`酒店`, `Hotels`]], 2, `「租約」只有一晚。`, `Its "lease" lasts a single night.`],
    [`REIT 股價長期高於 NAV。最合理的做法是？`, `A REIT's shares trade well above NAV for a long time. The sensible step is to:`, [[`發行新股買入物業`, `Issue shares to buy property`], [`回購股份`, `Buy back its shares`], [`出售全部物業`, `Sell all its property`]], 0, `以高價股份換取物業，可提高每股價值。`, `Swapping dear shares for property raises value per share.`]
  ],
  terms: [
    [`房地產投資信託`, `Real estate investment trust (REIT)`, `持有房地產並派出大部分收入的免公司稅工具。`, `A tax-exempt vehicle holding real estate and paying out most income.`],
    [`房地產營運公司`, `Real estate operating company (REOC)`, `擁有或發展物業的一般應課稅公司。`, `An ordinary taxable company that owns or develops property.`],
    [`每股資產淨值`, `Net asset value per share (NAVPS)`, `按市值計算的有形資產減負債，除以股數。`, `Tangible assets at market value less liabilities, per share.`],
    [`營運資金（FFO）`, `Funds from operations (FFO)`, `淨利潤加回物業折舊，減出售收益。`, `Net income plus property depreciation less gains on sales.`],
    [`調整後營運資金（AFFO）`, `Adjusted funds from operations (AFFO)`, `FFO 減直線法租金和維持性開支。`, `FFO less straight-line rent and recurring capital costs.`],
    [`直線法租金`, `Straight-line rent`, `把整份租約的租金平均計入各期的會計方法。`, `Accounting that spreads a lease's total rent evenly over time.`]
  ]
});
