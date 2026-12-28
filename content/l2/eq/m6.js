/* CFA Level II · Equities · LM6 — Private Company Valuation (original content) */
IF.addModule({
  id: 'l2eq6',
  intro: [
    `私人公司沒有股價可以參考，帳目可能混入家族開支，股份亦難以出售。本單元說明怎樣把盈利常態化、怎樣調整折現率、收入法、市場法和資產法的應用，以及控制權和流通性折讓怎樣計算。`,
    `A private company has no share price, its accounts may include family expenses and its shares are hard to sell. This module covers normalising earnings, adjusting the discount rate, the income, market and asset-based approaches, and how discounts for control and marketability are applied.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`私人公司的特點和常態化盈利`, `Private company features and normalised earnings`],
      blocks: [
        ['tbl', { head: [[`特點`, `Feature`], [`對估值的影響`, `Effect on value`]], rows: [
          [[`較小、處於較早階段`, `Smaller, at an earlier stage`], [`風險較高，折現率較高`, `More risk, a higher discount rate`]],
          [[`擁有人與管理層重疊`, `Owners are managers`], [`代理成本較低，可以看得較長遠；但依賴關鍵人物`, `Lower agency costs and a longer view, but key-person risk`]],
          [[`財務披露較少`, `Less disclosure`], [`不確定性較大`, `More uncertainty`]],
          [[`稅務考慮較重`, `Tax has more weight`], [`帳面盈利可能被壓低`, `Reported profit may be held down`]],
          [[`股份流通性低、可能有轉讓限制`, `Illiquid shares, perhaps with transfer limits`], [`流通性折讓`, `Marketability discount`]],
          [[`控制權集中`, `Concentrated control`], [`小股東可能受損`, `Minorities may lose out`]]] }],
        ['p', `需要估值的場合分三類：<b>交易</b>（融資、上市、收購、股份獎勵）、<b>合規</b>（財務報告、稅務）和<b>訴訟</b>（股東糾紛、離婚、損害賠償）。目的不同，價值定義亦可能不同。`, `Valuations are needed for <b>transactions</b> (fundraising, listing, sale, share awards), <b>compliance</b> (financial reporting, tax) and <b>litigation</b> (shareholder disputes, divorce, damages). The purpose may change the definition of value.`],
        ['p', `<b>常態化盈利</b>是把帳目調整至一般買家會見到的情況。常見調整：家族成員薪酬高於或低於市價、關連方租金、個人開支、非營運資產和一次性項目。`, `<b>Normalised earnings</b> restate the accounts as a typical buyer would see them. Common adjustments are family pay above or below market, related-party rent, personal expenses, non-operating assets and one-off items.`],
        ['ex', `例子：常態化 EBITDA`, `Example: normalised EBITDA`, `帳面 EBITDA 400 萬元。創辦人薪酬 90 萬，市價 40 萬：加 50 萬。廠房向創辦人租用，租金 20 萬，市價 35 萬：減 15 萬。一次性訴訟費 25 萬：加回。常態化 EBITDA = 460 萬元。`, `Reported EBITDA is $4.0 million. The founder is paid $900,000 against a market rate of $400,000: add $500,000. The plant is rented from the founder for $200,000 against a market $350,000: subtract $150,000. A one-off lawsuit cost $250,000: add back. Normalised EBITDA is $4.6 million.`],
        ['p', `<b>策略買家</b>與<b>財務買家</b>眼中的現金流不同：策略買家可以計入協同效益，財務買家（例如私募基金）通常不能。`, `<b>Strategic</b> and <b>financial buyers</b> see different cash flows: a strategic buyer may include synergies, while a financial buyer such as a private equity fund usually can't.`],
        ['key', `先問估值目的，再把盈利常態化。關連方交易不論高於還是低於市價，都要調整。`, `Ask the purpose first, then normalise earnings. Adjust related-party deals whether they are above or below market.`]
      ]
    },
    {
      id: 'l2',
      title: [`折現率和收入法`, `Discount rates and the income approach`],
      blocks: [
        ['p', `估計私人公司的折現率時要考慮：<b>規模溢價</b>（由上市小公司得出的溢價，可能已包含困境風險）、<b>借貸能力</b>較低和成本較高、收購方與目標公司的資本成本不同（應用<b>目標公司</b>的風險），以及<b>預測風險</b>。基本 CAPM 往往不適合；較常用擴展 CAPM 或疊加法。`, `When setting a private company's discount rate, consider <b>size premiums</b> (those taken from small listed companies may include distress risk), weaker and dearer <b>access to debt</b>, the difference between buyer and target (use the <b>target's</b> risk), and <b>projection risk</b>. Basic CAPM often doesn't fit; the expanded CAPM or build-up method is more common.`],
        ['tbl', { head: [[`收入法`, `Income method`], [`做法`, `How it works`], [`適合`, `Suits`]], rows: [
          [[`自由現金流法`, `Free cash flow method`], [`逐年預測，再加終值`, `Year-by-year forecast plus terminal value`], [`增長會改變的公司`, `Companies whose growth will change`]],
          [[`資本化現金流法`, `Capitalised cash flow method`], [`以單一現金流 ÷（折現率 − 增長率）`, `One cash flow ÷ (discount rate − growth)`], [`增長穩定、缺乏預測的公司`, `Steady growth, no detailed forecasts`]],
          [[`超額盈利法`, `Excess earnings method`], [`盈利扣除營運資金和固定資產的必要回報，餘額資本化為無形資產`, `Deduct required returns on working capital and fixed assets, capitalise the rest as intangibles`], [`無形資產重要的小公司；估計商譽`, `Small firms with key intangibles; valuing goodwill`]]] }],
        ['ex', `例子：資本化現金流法`, `Example: capitalised cash flow`, `下年常態化 FCFF 300 萬元，WACC 16%，長期增長 4%。公司價值 = 300 萬 ÷ 12% = 2,500 萬元。減債務 500 萬，股權價值 2,000 萬元。`, `Next year's normalised FCFF is $3.0 million, WACC 16% and long-run growth 4%. Firm value is $3.0 million ÷ 12% = $25 million; less $5 million of debt, equity is worth $20 million.`],
        ['ex', `例子：超額盈利法`, `Example: excess earnings`, `常態化盈利 200 萬。營運資金 400 萬，要求回報 6%，即 24 萬；固定資產 800 萬，要求回報 11%，即 88 萬。超額盈利 = 88 萬。無形資產折現率 18%，增長 3%：88 × 1.03 ÷ 15% = 604 萬。公司價值 = 400 + 800 + 604 = 1,804 萬元。`, `Normalised earnings are $2.0 million. Working capital of $4.0 million needs 6%, or $240,000; fixed assets of $8.0 million need 11%, or $880,000. Excess earnings are $880,000. With an 18% rate on intangibles and 3% growth they are worth $880,000 × 1.03 ÷ 15% = $6.04 million, so the firm is worth 4.0 + 8.0 + 6.04 = $18.04 million.`],
        ['key', `折現率要反映目標公司自己的風險。增長穩定用資本化現金流；要為無形資產估值，用超額盈利法。`, `The discount rate should reflect the target's own risk. Use capitalised cash flow for steady growth and excess earnings to value intangibles.`]
      ]
    },
    {
      id: 'l3',
      title: [`市場法、資產法和折讓`, `Market and asset approaches, and discounts`],
      blocks: [
        ['tbl', { head: [[`方法`, `Method`], [`數據來源`, `Source`], [`留意`, `Watch for`]], rows: [
          [[`指引上市公司法`, `Guideline public company`], [`上市同業的交易倍數`, `Trading multiples of listed peers`], [`要按規模、增長、風險下調；不含控制權溢價`, `Adjust for size, growth and risk; no control premium included`]],
          [[`指引交易法`, `Guideline transactions`], [`整間公司的收購倍數`, `Multiples from sales of whole companies`], [`已含控制權；可能有協同效益、或有代價和過時數據`, `Control is included; beware synergies, contingent payments and stale data`]],
          [[`過往交易法`, `Prior transactions`], [`公司自己股份以往的成交`, `Past deals in the company's own shares`], [`適合少數股權；要近期、公平交易`, `Good for minority stakes if recent and at arm's length`]]] }],
        ['p', `<b>資產法</b>以資產公允價值減負債計算，通常得出最低的價值。適合控股或投資公司、天然資源公司、初創或沒有盈利的小公司，以及清盤情況。`, `The <b>asset-based approach</b> takes assets at fair value less liabilities and usually gives the lowest figure. It suits holding and investment companies, natural resource companies, start-ups or tiny firms without profit, and liquidations.`],
        ['h3', `控制權和流通性折讓`, `Discounts for control and marketability`],
        ['f', [`缺乏控制權折讓 = 1 − 1 ÷（1 + 控制權溢價）`, `Discount for lack of control = 1 − 1 ÷ (1 + control premium)`], `合併折讓 = 1 −（1 − 控制權折讓）×（1 − 流通性折讓）`, `Combined discount = 1 − (1 − control discount) × (1 − marketability discount)`],
        ['ex', `例子：10% 股權值多少？`, `Example: what is a 10% stake worth?`, `股權價值 2,000 萬元（控制權基礎）。控制權溢價 25%，即缺乏控制權折讓 20%；缺乏流通性折讓 15%。合併折讓 = 1 − 0.80 × 0.85 = 32%。10% 股權 = 200 萬 × 68% = 136 萬元。`, `Equity is worth $20 million on a control basis. A 25% control premium means a 20% discount for lack of control, and the marketability discount is 15%. The combined discount is 1 − 0.80 × 0.85 = 32%, so a 10% stake is worth $2.0 million × 68% = $1.36 million.`],
        ['w', 'pvtdisc', {}],
        ['p', `折讓要與起點配合。收入法如用控制權現金流，或指引交易法，起點是控制權價值；指引上市公司法的起點是少數股權、可流通的價值，估計少數股權時不應再扣控制權折讓。流通性折讓可由受限制股份的成交折讓、上市前交易或認沽期權成本估計。`, `Discounts must fit the starting point. Control cash flows or guideline transactions begin with a control value. The guideline public company method begins with a marketable minority value, so don't deduct a control discount again for a minority stake. Marketability discounts are estimated from restricted share deals, pre-IPO sales or the cost of a put.`],
        ['key', `折讓相乘不相加，並要與估值基礎配合。資產法通常是價值下限。最後用多個方法核對。`, `Discounts multiply rather than add, and must match the basis of value. The asset approach is usually a floor. Cross-check with several methods.`]
      ]
    }
  ],
  quiz: [
    [`帳面 EBITDA 200 萬，擁有人薪酬 20 萬，市價應為 50 萬。常態化 EBITDA 是多少？`, `Reported EBITDA is $2.0 million. The owner is paid $200,000; the market rate is $500,000. Normalised EBITDA is:`, [[`230 萬`, `$2.3 million`], [`170 萬`, `$1.7 million`], [`200 萬`, `$2.0 million`]], 1, `薪酬低於市價，要多扣 30 萬。`, `Pay is below market, so deduct another $300,000.`],
    [`下年 FCFF 60 萬，WACC 15%，g 3%，債務 100 萬。股權價值是多少？`, `Next year's FCFF is $600,000, WACC 15%, g 3% and debt $1.0 million. Equity is worth:`, [[`400 萬`, `$4.0 million`], [`500 萬`, `$5.0 million`], [`300 萬`, `$3.0 million`]], 0, `60 ÷ 12% = 500；− 100 = 400。`, `0.6 ÷ 12% = 5.0; less 1.0 is 4.0.`],
    [`控制權溢價 30%。缺乏控制權折讓最接近？`, `The control premium is 30%. The discount for lack of control is closest to:`, [[`30%`, `30%`], [`43%`, `43%`], [`23%`, `23%`]], 2, `1 − 1 ÷ 1.30 = 23.1%。`, `1 − 1 ÷ 1.30 = 23.1%.`],
    [`缺乏控制權折讓 20%，流通性折讓 25%。合併折讓是多少？`, `The control discount is 20% and the marketability discount 25%. Combined they are:`, [[`40%`, `40%`], [`45%`, `45%`], [`5%`, `5%`]], 0, `1 − 0.80 × 0.75 = 40%。`, `1 − 0.80 × 0.75 = 40%.`],
    [`哪個方法的倍數已反映控制權？`, `Which method's multiples already reflect control?`, [[`指引上市公司法`, `Guideline public company`], [`指引交易法`, `Guideline transactions`], [`兩者都不反映`, `Neither of them`]], 1, `數據來自整間公司的出售。`, `Its data come from sales of whole companies.`],
    [`收購方的 WACC 是 8%，目標私人公司的風險對應 15%。估計目標價值應用？`, `The buyer's WACC is 8%, but the private target's risk calls for 15%. To value the target, use:`, [[`8%`, `8%`], [`11.5%`, `11.5%`], [`15%`, `15%`]], 2, `折現率反映現金流的風險，不是買家的風險。`, `The rate reflects the risk of the cash flows, not the buyer.`],
    [`常態化盈利 150，營運資金 300（5%），固定資產 900（10%）。超額盈利是多少？`, `Normalised earnings are 150, working capital 300 (at 5%) and fixed assets 900 (at 10%). Excess earnings are:`, [[`45`, `45`], [`60`, `60`], [`105`, `105`]], 0, `150 − 15 − 90 = 45。`, `150 − 15 − 90 = 45.`],
    [`哪間公司最適合用資產法？`, `Which company best suits the asset-based approach?`, [[`品牌強勁的軟件公司`, `A software company with a strong brand`], [`持有多項物業的控股公司`, `A holding company owning several properties`], [`高增長的顧問公司`, `A fast-growing consultancy`]], 1, `價值主要來自可獨立估值的資產。`, `Its value lies in assets that can be valued separately.`]
  ],
  terms: [
    [`常態化盈利`, `Normalised earnings`, `剔除異常和非市價項目後的盈利。`, `Earnings adjusted for unusual and non-market items.`],
    [`資本化現金流法`, `Capitalised cash flow method`, `以單一代表性現金流除以資本化率的估值方法。`, `Valuing with one representative cash flow divided by a capitalisation rate.`],
    [`超額盈利法`, `Excess earnings method`, `把超出有形資產必要回報的盈利資本化。`, `Capitalising earnings above the required return on tangible assets.`],
    [`指引上市公司法`, `Guideline public company method`, `以上市同業倍數估計私人公司價值。`, `Valuing a private company from listed peers' multiples.`],
    [`缺乏控制權折讓`, `Discount for lack of control (DLOC)`, `少數股權因沒有控制權而減少的價值。`, `The reduction in value for a stake without control.`],
    [`缺乏流通性折讓`, `Discount for lack of marketability (DLOM)`, `股份難以出售而減少的價值。`, `The reduction in value because shares are hard to sell.`]
  ]
});
