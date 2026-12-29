/* CFA Level III · Private Markets Pathway · LM5 — Private Special Situations (original content) */
IF.addModule({
  id: 'l3xm5',
  intro: [
    `企業陷入困境、市場失靈或交易結構複雜時，價格可能遠低於價值，但風險亦高。本單元說明困境債務、支點證券、其他特殊情況，以及怎樣估值和分配。`,
    `When a firm is in distress, a market seizes up or a deal is unusually complex, prices can fall far below value, with high risk. This module covers distressed debt, the fulcrum security, other special situations, and how to value and allocate to them.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`特殊情況和困境中的選擇`, `Special situations and options in distress`],
      blocks: [
        ['p', `<b>特殊情況</b>由事件推動，回報較少依賴整體市場：困境債務、救助融資、分拆、訴訟、監管迫使的出售、市場錯配。共同風險：時間不確定、法律複雜、資訊不足、流動性低、集中，以及聲譽。`, `<b>Special situations</b> are driven by events more than by markets: distressed debt, rescue finance, spin-offs, litigation, forced sales by regulation, and dislocated markets. Shared risks are uncertain timing, legal complexity, poor information, illiquidity, concentration and reputation.`],
        ['p', `<b>困境</b>可分兩種：<b>財務困境</b>（業務可行，但負債過重）和<b>經營困境</b>（業務本身衰敗）。前者適合重組，後者可能要清盤。`, `Distress may be <b>financial</b> (a sound business with too much debt) or <b>operational</b> (the business itself is failing). The first can be restructured; the second may need liquidation.`],
        ['tbl', { head: [[`發行人的選擇`, `The issuer's options`], [`說明`, `Meaning`]], rows: [
          [[`修訂和延期`, `Amend and extend`], [`延長年期、放寬契約，付出費用或較高利率`, `Longer term, looser covenants, for a fee or higher rate`]],
          [[`交換要約`, `Exchange offer`], [`以新債換舊債，往往減本金但提高優先次序`, `New debt for old, often less principal but higher rank`]],
          [[`救助融資`, `Rescue finance`], [`新貸款人以超級優先權注資`, `New lenders fund at super senior rank`]],
          [[`股東注資`, `Equity cure`], [`股東補足資金以符合契約`, `Owners add cash to meet covenants`]],
          [[`法庭重組`, `Court restructuring`], [`暫停追討；<b>DIP 貸款</b>維持營運；計劃須經表決和法庭批准`, `A stay on claims; <b>DIP financing</b> keeps it going; the plan needs votes and court approval`]],
          [[`清盤`, `Liquidation`], [`出售資產，按優先次序分配`, `Sell assets and pay by priority`]]] }],
        ['key', `業務好、負債重，可以重組。業務差，減債亦救不了。`, `Good business with bad debt can be restructured. Debt relief can't save a bad business.`]
      ]
    },
    {
      id: 'l2',
      title: [`困境策略和支點證券`, `Distressed strategies and the fulcrum security`],
      blocks: [
        ['p', `<b>絕對優先次序</b>：超級優先 → 有抵押 → 無抵押 → 次級 → 優先股 → 普通股。<b>支點證券</b>是價值在此「用盡」的一層：它只得部分償還，通常換成重組後的新股權。`, `<b>Absolute priority</b>: super senior, secured, unsecured, subordinated, preferred, common. The <b>fulcrum security</b> is where value runs out: it is only partly repaid and usually receives the reorganised company's equity.`],
        ['w', 'recov', {}],
        ['ex', `例子：找出支點`, `Example: finding the fulcrum`, `重組價值 2.4 億；DIP 4,000 萬、有抵押 1.5 億、無抵押 1 億。前兩層全數收回，餘 5,000 萬給無抵押債，收回 50%：無抵押債是支點。以每 100 付 30 買入，兩年後得 50，IRR 29%。如價值只有 1.9 億，無抵押債一無所得。`, `Reorganised value is $240 million, with DIP of $40 million, secured debt of $150 million and unsecured of $100 million. The first two are paid in full and $50 million is left for the unsecured, a 50% recovery: they are the fulcrum. Bought at 30 and repaid 50 in two years, IRR is 29%. At a value of $190 million they get nothing.`],
        ['ul', [`<b>被動非控制</b>：買入折讓債，等待復元。`, `<b>主動非控制</b>：加入債權人委員會，影響方案。`, `<b>控制型（loan-to-own）</b>：收集足夠支點債券，換取控制權。買入三分之一以上可阻止方案通過。`], [`<b>Passive, non-control</b>: buy discounted debt and wait for recovery.`, `<b>Active, non-control</b>: join the creditors' committee and shape the plan.`, `<b>Control (loan-to-own)</b>: gather enough of the fulcrum debt to take ownership. Holding over a third can block a plan.`]],
        ['key', `先估企業價值，再由上而下分配，便找到支點。`, `Estimate enterprise value, pay from the top down, and you find the fulcrum.`]
      ]
    },
    {
      id: 'l3',
      title: [`其他複雜情況、盡職審查和配置`, `Other complex situations, due diligence and allocation`],
      blocks: [
        ['tbl', { head: [[`情況`, `Situation`], [`機會`, `Opportunity`], [`主要風險`, `Main risk`]], rows: [
          [[`市場錯配`, `Market dislocation`], [`優質資產因基金贖回或銀行去槓桿被迫出售`, `Good assets sold by redeeming funds or shrinking banks`], [`入市太早、融資被收回`, `Too early; funding withdrawn`]],
          [[`資產抵押融資`, `Asset-based finance`], [`以飛機、設備、應收帳、專利費作抵押`, `Lending on aircraft, equipment, receivables, royalties`], [`抵押品價值和可用性`, `Collateral value and use`]],
          [[`訴訟融資`, `Litigation finance`], [`支付訟費，分享賠償；與市場無關`, `Pay legal costs for a share of awards; unrelated to markets`], [`敗訴即全失、時間不定`, `Total loss if the case fails; timing`]],
          [[`企業分拆`, `Corporate carve-outs`], [`非核心部門以折讓出售`, `Non-core units sold at a discount`], [`獨立營運的成本`, `Cost of standing alone`]]] }],
        ['p', `<b>盡職審查</b>特別重點：法律文件（抵押是否有效、契約漏洞、擔保範圍、能否把資產移離債權人）、各債權人組別的利益、13 週現金流、司法管轄區、稅務、環境責任，以及管理層誠信。`, `<b>Due diligence</b> stresses legal documents (is security valid, covenant loopholes, guarantors, can assets be moved beyond creditors' reach), creditor groups' interests, 13-week cash flow, jurisdiction, tax, environmental liabilities and management's integrity.`],
        ['p', `<b>估值</b>：持續經營價值（EBITDA 倍數或 DCF）與清盤價值並用；以情景概率加權；時間是關鍵，延遲一年可大幅削減 IRR。`, `<b>Valuation</b>: use both going-concern value (EBITDA multiples or DCF) and liquidation value, weight scenarios, and mind time: a year's delay can cut IRR sharply.`],
        ['p', `<b>配置</b>：目標回報高於直接貸款，接近私募股權，但結果分散。機會隨信用周期出現，經濟轉差後最多，因此可分散其他私人資產。通常只佔組合小部分，並需要可隨時動用的承諾。`, `<b>Allocation</b>: target returns exceed direct lending and approach private equity, with dispersed outcomes. Opportunities follow the credit cycle, peaking after downturns, so they diversify other private assets. They usually take a small share of a portfolio and need capital ready to call.`],
        ['w', 'essay', { s: [`零售商 Brindle 申請法庭重組。EBITDA 1 億元，同業估值 5 倍。債務：DIP 6,000 萬；第一優先貸款 3 億；第二優先貸款 2 億（市價 45）；無抵押債 1.5 億（市價 8）。基金估計重組需要 18 個月。悲觀情景下，倍數只有 4.2 倍。`, `The retailer Brindle has filed for court protection. EBITDA is $100 million and peers trade at 5x. Claims are DIP $60 million, first lien $300 million, second lien $200 million (trading at 45) and unsecured $150 million (trading at 8). A fund expects the process to take 18 months. In a bad case the multiple is only 4.2x.`], qs: [
          { q: [`找出支點證券，並計算基本情景下第二優先貸款的收回率和年化回報。`, `Identify the fulcrum security, and calculate the second lien's recovery and annualised return in the base case.`], a: [[`價值 5 億；扣除 6,000 萬和 3 億，餘 1.4 億；第二優先是支點。`, `Value $500 million, less 60 and 300, leaves $140 million; the second lien is the fulcrum.`, 2], [`收回 140 ÷ 200 = 70%；（70 ÷ 45）<sup>1/1.5</sup> − 1 = 34%。`, `Recovery 140 ÷ 200 = 70%; (70 ÷ 45)<sup>1/1.5</sup> − 1 = 34%.`, 2]] },
          { q: [`計算悲觀情景的收回率，並評論風險。`, `Calculate recovery in the bad case and comment on risk.`], a: [[`4.2 億 − 3.6 億 = 6,000 萬；收回 30%，較買入價虧損 33%。`, `$420 million − $360 million = $60 million; recovery 30%, a loss of 33% on the purchase price.`, 2], [`價值跌 16%，收回率跌逾半：支點證券對估值極敏感。`, `Value falls 16% but recovery more than halves: the fulcrum is very sensitive to value.`, 1]] },
          { q: [`為何無抵押債市價是 8 而非零？`, `Why does the unsecured debt trade at 8, not zero?`], a: [[`具期權價值：企業價值若高於 5.6 億便有所得，或可在談判中獲得少量補償換取支持。`, `Option value: it recovers something if value exceeds $560 million, or may be offered a small tip for its support in negotiations.`, 2]] }] }],
        ['key', `估值差少許，支點的收回便差很多。時間拖長，IRR 便會下跌。`, `A small change in value makes a big change for the fulcrum, and delay eats IRR.`]
      ]
    }
  ],
  quiz: [
    [`企業價值 300，有抵押債 200，無抵押債 150。支點證券是：`, `Enterprise value is 300, secured debt 200 and unsecured 150. The fulcrum is the:`, [[`有抵押債`, `Secured debt`], [`無抵押債`, `Unsecured debt`], [`普通股`, `Common stock`]], 1, `收回 100 ÷ 150。`, `It recovers 100 ÷ 150.`],
    [`DIP 貸款的償還次序：`, `A DIP loan ranks:`, [[`先於現有有抵押債`, `Ahead of existing secured debt`], [`與普通股相同`, `Equal with common stock`], [`在無抵押債之後`, `Behind unsecured debt`]], 0, `一般屬超級優先。`, `It is usually super senior.`],
    [`以 40 買入，兩年後收回 60。IRR 約？`, `Bought at 40 and repaid 60 in two years. IRR is about:`, [[`50.0%`, `50.0%`], [`10.0%`, `10.0%`], [`22.5%`, `22.5%`]], 2, `√1.5 − 1。`, `√1.5 − 1.`],
    [`「loan-to-own」策略的目標是：`, `A loan-to-own strategy aims to:`, [[`以債務取得公司控制權`, `Win control through debt`], [`盡快收回利息`, `Collect interest quickly`], [`沽空公司股票`, `Short the company's shares`]], 0, `收集支點債券。`, `It gathers the fulcrum debt.`],
    [`業務可行但負債過重，屬於：`, `A sound business with too much debt is in:`, [[`經營困境`, `Operational distress`], [`財務困境`, `Financial distress`], [`市場錯配`, `Market dislocation`]], 1, `適合重組資本結構。`, `It suits a capital restructuring.`],
    [`訴訟融資最吸引組合經理之處是：`, `What most attracts portfolio managers to litigation finance?`, [[`流動性高`, `High liquidity`], [`沒有虧損風險`, `No risk of loss`], [`回報與市場關係很低`, `Low link to markets`]], 2, `取決於案件結果。`, `Outcomes depend on the case.`]
  ],
  terms: [
    [`支點證券`, `Fulcrum security`, `重組時只得部分償還、通常轉為股權的一層。`, `The class only partly repaid that usually becomes equity.`],
    [`DIP 融資`, `Debtor-in-possession (DIP) financing`, `法庭重組期間具優先權的貸款。`, `Priority loans to a company in court restructuring.`],
    [`交換要約`, `Exchange offer`, `以新證券換取現有債務。`, `Offering new securities for existing debt.`],
    [`絕對優先次序`, `Absolute priority`, `高級債權人先獲全數償還的原則。`, `The rule that senior claims are paid in full first.`],
    [`貸款換控制權`, `Loan-to-own`, `買入債務以取得公司擁有權。`, `Buying debt in order to own the company.`]
  ]
});
