/* CFA Level III · Private Markets Pathway · LM2 — GP and Investor Perspectives and the Investment Process (original content) */
IF.addModule({
  id: 'l3xm2',
  intro: [
    `普通合夥人（GP）找項目、改善公司、再退出；投資者（LP）關心利益是否一致、扣費後還剩多少。本單元說明費用、分派次序、價值來源、盡職審查和退出。`,
    `The general partner (GP) finds deals, improves companies and exits; investors (LPs) care about aligned interests and what is left after fees. This module covers fees, payout order, sources of value, due diligence and exits.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`GP 的職責和利益一致`, `The GP's role and alignment`],
      blocks: [
        ['p', `GP 的工作：<b>集資</b>、<b>尋找和審查項目</b>、<b>投資</b>、<b>管理和增值</b>、<b>退出</b>和<b>匯報</b>。GP 對基金有受信責任，但亦有自己的利益，例如費用、集資下一隻基金。`, `The GP <b>raises money</b>, <b>finds and screens deals</b>, <b>invests</b>, <b>manages and adds value</b>, <b>exits</b> and <b>reports</b>. It owes the fund a fiduciary duty but has interests of its own, such as fees and raising the next fund.`],
        ['tbl', { head: [[`令利益一致的條款`, `Aligning term`], [`作用`, `Effect`]], rows: [
          [[`GP 出資`, `GP commitment`], [`與 LP 共同承擔虧損`, `Shares losses with LPs`]],
          [[`門檻回報`, `Hurdle (preferred return)`], [`先給 LP 約 8%，GP 才可分成`, `LPs get about 8% before any carry`]],
          [[`全基金分派（歐式）`, `Whole-of-fund (European) waterfall`], [`LP 先收回全部資本和門檻回報`, `LPs first recover all capital and hurdle`]],
          [[`逐項分派（美式）`, `Deal-by-deal (American) waterfall`], [`GP 較早分成，須配合回撥`, `GP is paid earlier; needs a clawback`]],
          [[`回撥條款`, `Clawback`], [`GP 退還多收的分成`, `GP returns excess carry`]],
          [[`關鍵人員、撤換 GP`, `Key-person, removal clauses`], [`人員離開時暫停投資；有因或無因撤換`, `Investing pauses if key people leave; removal for cause or without`]],
          [[`費用抵銷`, `Fee offset`], [`向被投公司收取的費用抵減管理費`, `Portfolio company fees reduce the management fee`]]] }],
        ['p', `<b>管理費</b>通常是承諾額的 1.5–2%，投資期後改按已投資額計算並遞減。`, `The <b>management fee</b> is usually 1.5–2% of commitments, then of invested capital, stepping down after the investment period.`],
        ['ex', `例子：由總回報到淨回報`, `Example: from gross to net`, `基金投資 100，五年後以 200 賣出：總倍數 2.0 倍、IRR 14.9%。LP 另付管理費 10，合共繳入 110。利潤 90，超過 8% 門檻（51.6）；GP 全額追補後取得 20% = 18。LP 收 182：淨倍數 1.65 倍、IRR 10.6%。總淨差距超過 4 個百分點。`, `A fund invests 100 and sells for 200 five years later: 2.0x gross, IRR 14.9%. LPs also paid 10 in fees, 110 in all. Profit is 90, above the 8% hurdle of 51.6; after full catch-up the GP takes 20%, or 18. LPs receive 182: 1.65x and 10.6% net. The gap is over four points.`],
        ['w', 'waterfall', {}],
        ['key', `先看分派次序和費用，再看總回報。`, `Look at the waterfall and fees before the gross return.`]
      ]
    },
    {
      id: 'l2',
      title: [`目標、價值來源和盡職審查`, `Targets, value creation and due diligence`],
      blocks: [
        ['p', `<b>理想的收購目標</b>：穩定可預測的現金流、低資本開支、有競爭優勢、有改善空間、管理團隊強、資產可作抵押、估值合理、有清晰退出途徑。`, `<b>Good buyout targets</b> have steady cash flow, low capex, a competitive edge, room to improve, strong managers, assets for collateral, a sensible price and a clear way out.`],
        ['f', [`股本增值 = ΔEBITDA × 買入倍數 + Δ倍數 × 退出 EBITDA + 減債`, `Equity gain = ΔEBITDA × entry multiple + Δmultiple × exit EBITDA + debt paydown`], `價值橋`, `The value bridge`],
        ['ex', `例子：價值由哪裏來？`, `Example: where did value come from?`, `EBITDA 由 50 升至 70，倍數由 10 升至 11，淨負債由 300 降至 200。股本由 200 升至 570，增加 370：EBITDA 增長 200（54%），倍數擴張 70（19%），減債 100（27%）。營運改善最可重複，倍數擴張最靠市況。`, `EBITDA rises from 50 to 70, the multiple from 10 to 11, and net debt falls from 300 to 200. Equity grows from 200 to 570, a gain of 370: 200 from EBITDA (54%), 70 from the multiple (19%) and 100 from debt (27%). Operating gains are most repeatable; multiple expansion depends on the market.`],
        ['p', `<b>盡職審查</b>：商業（市場、客戶、競爭）、財務（盈利質素、營運資金、負債）、法律和稅務、營運和科技、管理團隊、ESG。目的不單是找問題，還要支持價格、條款和計劃。`, `<b>Due diligence</b> is commercial (market, customers, rivals), financial (quality of earnings, working capital, debts), legal and tax, operational and technical, managerial, and ESG. It doesn't just look for problems; it supports price, terms and plan.`],
        ['p', `<b>業務計劃</b>：首 100 日行動、關鍵指標、資本開支、收購附加業務、管理層股權激勵，以及壓力情景下的償債能力。`, `The <b>business plan</b> covers the first 100 days, key metrics, capex, add-on acquisitions, equity incentives for managers, and debt service under stress.`],
        ['key', `用價值橋問：下次能否再做到？`, `Use the bridge to ask: could they do it again?`]
      ]
    },
    {
      id: 'l3',
      title: [`退出途徑`, `Exit routes`],
      blocks: [
        ['tbl', { head: [[`途徑`, `Route`], [`優點`, `Pros`], [`缺點`, `Cons`]], rows: [
          [[`出售予同業（策略買家）`, `Trade sale to a strategic buyer`], [`協同效益令價格往往最高；一次過套現`, `Synergies often mean the best price; full cash exit`], [`買家少、反壟斷、洩露機密`, `Few buyers, antitrust, secrets revealed`]],
          [[`上市（IPO）`, `IPO`], [`估值或較高、保留升幅、提升知名度`, `May value highly, keeps upside, raises profile`], [`成本高、受市況影響、禁售期，未能即時全數退出`, `Costly, market-dependent, lock-up, only a partial exit at first`]],
          [[`售予另一私募基金（二次收購）`, `Secondary buyout`], [`快、確定`, `Quick and certain`], [`升值空間較少；LP 或在買賣兩邊`, `Less left to improve; LPs may be on both sides`]],
          [[`股息資本重組`, `Dividend recapitalisation`], [`借貸派息，保留控制`, `Borrow to pay out while keeping control`], [`槓桿上升，並非真正退出`, `More leverage; not a true exit`]],
          [[`延續基金`, `Continuation fund`], [`優質資產可持有更久，LP 可選套現`, `Holds good assets longer; LPs may cash out`], [`GP 同時是買賣方，價格有衝突`, `GP is on both sides, so price is conflicted`]],
          [[`清盤／撇帳`, `Write-off / liquidation`], [`止蝕`, `Stops losses`], [`價值最低`, `Least value`]]] }],
        ['p', `退出時間影響 IRR 和倍數的取捨：早賣提高 IRR，遲賣可能提高倍數。退出應在投資前已有計劃。`, `Timing trades IRR against multiple: selling early lifts IRR, holding may lift the multiple. The exit should be planned before investing.`],
        ['w', 'essay', { s: [`GP Halden 在第八年仍持有一間高增長軟件公司，佔基金淨值 60%。它建議以 Halden 管理的新延續基金，按上季估值買入該公司；GP 會收取分成，並重新開始計算費用。基金採用逐項分派，另外兩項投資剛撇帳。`, `In year eight GP Halden still holds a fast-growing software company, 60% of the fund's NAV. It proposes that a new continuation fund it manages buy the company at last quarter's appraisal; it would crystallise carry and start a fresh fee clock. The fund pays carry deal by deal, and two other investments have just been written off.`], qs: [
          { q: [`指出 LP 面對的兩項利益衝突，並各提一項保障。`, `Identify two conflicts facing LPs, with a safeguard for each.`], a: [[`GP 同時是買方和賣方，價格可能不公：要求獨立公平意見或競價，並由 LP 顧問委員會批准。`, `The GP is both buyer and seller, so price may be unfair: require a fairness opinion or auction and approval by the LP advisory committee.`, 3], [`GP 可提早取得分成和新費用：要求 GP 把分成轉投新基金、減低費用，並容許 LP 按原條款轉移或套現。`, `The GP takes carry early and earns new fees: have it roll its carry into the new fund, cut fees, and let LPs roll on existing terms or cash out.`, 3]] },
          { q: [`解釋為何逐項分派在此情況下對 LP 不利，並指出相關保障條款。`, `Explain why the deal-by-deal waterfall hurts LPs here and name the protective term.`], a: [[`GP 可就這項成功投資先收分成，而兩項撇帳的虧損未必已抵銷；回撥條款（最好有託管或擔保）可追回多收部分。`, `The GP may take carry on this winner before the two write-offs are made good; a clawback, ideally backed by escrow or guarantee, recovers the excess.`, 3]] }] }],
        ['key', `GP 站在買賣兩邊時，要有獨立定價和 LP 批准。`, `When the GP is on both sides, demand independent pricing and LP approval.`]
      ]
    }
  ],
  quiz: [
    [`哪種分派次序對 LP 較有利？`, `Which waterfall favours LPs?`, [[`全基金分派`, `Whole-of-fund`], [`逐項分派`, `Deal-by-deal`], [`沒有門檻的分派`, `One without a hurdle`]], 0, `先收回全部資本。`, `LPs recover all capital first.`],
    [`EBITDA 20→30，買入和退出倍數均 8，淨負債 80→60。股本增值是？`, `EBITDA goes from 20 to 30 at a constant 8x, and net debt from 80 to 60. Equity gains:`, [[`80`, `80`], [`100`, `100`], [`160`, `160`]], 1, `80 + 20。`, `80 + 20.`],
    [`哪種價值來源最難重複？`, `Which source of value is hardest to repeat?`, [[`營運效率改善`, `Operating efficiency`], [`償還債務`, `Debt repayment`], [`市場帶動的倍數擴張`, `Market-led multiple expansion`]], 2, `不由經理控制。`, `The manager doesn't control it.`],
    [`策略買家往往願意付最高價，因為：`, `Strategic buyers often pay most because of:`, [[`協同效益`, `Synergies`], [`較低稅率`, `Lower tax rates`], [`禁售期`, `Lock-up periods`]], 0, `可合併成本和收入。`, `They can combine costs and revenue.`],
    [`延續基金最主要的問題是：`, `The main issue with a continuation fund is that:`, [[`LP 不可套現`, `LPs can't cash out`], [`GP 同時是買方和賣方`, `The GP is buyer and seller`], [`公司必須上市`, `The company must be listed`]], 1, `定價有利益衝突。`, `Pricing is conflicted.`],
    [`回撥條款的作用是：`, `A clawback:`, [[`增加管理費`, `Raises the management fee`], [`容許 LP 隨時贖回`, `Lets LPs redeem at will`], [`追回 GP 多收的分成`, `Recovers excess carry from the GP`]], 2, `後期虧損時適用。`, `It applies when later losses occur.`]
  ],
  terms: [
    [`價值橋`, `Value creation bridge`, `把股本增值分拆為盈利、倍數和減債。`, `Splitting an equity gain into earnings, multiple and debt paydown.`],
    [`全基金分派`, `Whole-of-fund (European) waterfall`, `LP 收回全部資本後 GP 才分成。`, `Carry is paid only after LPs recover all capital.`],
    [`逐項分派`, `Deal-by-deal (American) waterfall`, `按每項投資計算分成。`, `Carry is worked out on each deal.`],
    [`二次收購`, `Secondary buyout`, `由一隻私募基金售予另一隻。`, `Sale from one private equity fund to another.`],
    [`延續基金`, `Continuation fund`, `由同一 GP 成立、接手舊基金資產的新基金。`, `A new vehicle of the same GP that takes over an old fund's asset.`],
    [`有限合夥人顧問委員會`, `LP advisory committee (LPAC)`, `就利益衝突等事項提供意見或批准的 LP 代表。`, `LP representatives who advise on or approve conflicts.`]
  ]
});
