/* CFA Level III · Ethics · LM10 — Asset Manager Code of Professional Conduct (original content; the Code is paraphrased) */
IF.addModule({
  id: 'l3et10',
  intro: [
    `守則和準則約束個人；資產管理公司守則（AMC）則由<b>公司</b>自願採用。本單元說明它的六個範疇，並以一間小型公司為例，練習找出不足和改善方法。`,
    `The Code and Standards bind individuals; the Asset Manager Code (AMC) is adopted voluntarily by <b>firms</b>. This module covers its six areas and uses a small firm to practise finding gaps and fixing them.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`原則、忠誠和投資過程`, `Principles, loyalty and the investment process`],
      blocks: [
        ['p', `AMC 的目的：以客戶為先，並為公司提供共同的道德框架，適用於獨立戶口和集合基金。採用屬自願；聲稱合規的公司須符合<b>全部</b>要求，並通知 CFA Institute。聲明須註明 CFA Institute 沒有核實。`, `The AMC puts clients first and gives firms a shared ethical framework for separate accounts and pooled funds. Adoption is voluntary, but a firm claiming compliance must meet <b>all</b> requirements and notify CFA Institute. The claim must say that CFA Institute hasn't verified it.`],
        ['tbl', { head: [[`範疇`, `Area`], [`主要要求`, `Main requirements`]], rows: [
          [[`A 對客戶忠誠`, `A Loyalty to clients`], [`客戶利益優先；保密；拒絕可能影響獨立的禮物`, `Clients first; confidentiality; refuse gifts that could affect independence`]],
          [[`B 投資過程和行動`, `B Investment process and actions`], [`合理謹慎；不操縱市場；公平對待客戶；有合理依據；基金按授權投資；為客戶訂立合適策略`, `Reasonable care; no manipulation; fair dealing; reasonable basis; funds follow mandates; strategies suit clients`]],
          [[`C 交易`, `C Trading`], [`不利用內幕；客戶交易優先；佣金只用於投資決策；最佳執行；公平分配`, `No inside information; clients' trades first; commissions only for investment decisions; best execution; fair allocation`]],
          [[`D 風險管理、合規和支援`, `D Risk management, compliance and support`], [`合規主任；獨立核實組合資料；保存紀錄；足夠人手；業務持續計劃；全公司風險管理`, `A compliance officer; independent check of portfolio information; records; adequate staff; continuity plan; firm-wide risk management`]],
          [[`E 業績和估值`, `E Performance and valuation`], [`公平、準確、及時、完整；採用公平市價，沒有市價時用公認方法`, `Fair, accurate, relevant, timely, complete; fair market prices, or accepted methods if none`]],
          [[`F 披露`, `F Disclosures`], [`持續、及時、清楚：衝突、紀律處分、過程、費用、軟佣金、投票、分配政策、審計結果等`, `Ongoing, timely, clear: conflicts, discipline, process, fees, soft dollars, voting, allocation policy, audit results and more`]]] }],
        ['ex', `例子：禮物政策`, `Example: a gift policy`, `公司規定員工不可接受經紀每年合共超過 100 元的禮物，並須記錄。這符合 A。若政策只說「請自行判斷」，則不足夠，因為沒有限額、紀錄或審批。`, `A firm bars gifts from brokers above $100 a year in total and logs them all. That meets area A. A policy that says only "use your judgment" falls short: no limit, record or approval.`],
        ['key', `個人守準則，公司守 AMC。聲稱合規便要全部符合。`, `Individuals follow the Standards, firms the AMC. A claim of compliance means meeting it all.`]
      ]
    },
    {
      id: 'l2',
      title: [`合規、估值和披露：評估一間公司`, `Compliance, valuation and disclosure: assessing a firm`],
      blocks: [
        ['p', `<b>合規主任</b>要有權力，獨立於投資團隊，直接向行政總裁或董事會匯報；大公司應有專職，小公司可以兼任或外判。<b>估值</b>宜由獨立第三方或內部獨立小組負責，因為費用按資產值計算，本身就有衝突。`, `The <b>compliance officer</b> needs authority, independence from the investment team, and a line to the chief executive or board: a dedicated post in large firms, a shared or outsourced one in small firms. <b>Valuation</b> should come from an independent third party or internal group, since fees based on asset value create a conflict.`],
        ['p', `<b>業務持續計劃</b>最少包括：資料異地備份；監察和交易組合的替代方案；與員工、客戶和供應商聯絡的方法；並定期測試。`, `A <b>continuity plan</b> covers at least off-site backup, alternative means to monitor and trade portfolios, ways to reach staff, clients and suppliers, and regular tests.`],
        ['w', 'sort', { title: [`符合 AMC 嗎？`, `Does it meet the AMC?`], cats: [[`符合`, `Meets it`], [`不符合`, `Falls short`]], items: [
          [[`合規主任向首席基金經理匯報`, `The compliance officer reports to the chief portfolio manager`], 1, [`不獨立。`, `This isn't independent.`]],
          [[`每年向客戶寄出由獨立核數師審核的基金帳目`, `Sending clients fund accounts audited each year by an independent auditor`], 0, [`屬建議的披露。`, `This is a recommended disclosure.`]],
          [[`難以定價的債券由管理該基金的經理估值`, `Hard-to-price bonds are valued by the fund's own manager`], 1, [`存在利益衝突。`, `There is a conflict of interest.`]],
          [[`以客戶可理解的文字，說明扣費前後的回報和費用計算`, `Explaining gross and net returns and fees in words clients understand`], 0, [`清楚披露。`, `It is a clear disclosure.`]],
          [[`公司因違規被罰款，只在客戶查詢時說明`, `A regulatory fine is mentioned only when clients ask`], 1, [`須主動披露紀律處分。`, `Disciplinary action must be disclosed proactively.`]]] }],
        ['w', 'essay', { s: [`Brightwater 是 12 人的資產管理公司，正準備聲稱符合 AMC。現況：(1) 合規工作由交易主管兼任；(2) 私人公司股份由基金經理每季估值，管理費按資產值計算；(3) 伺服器備份存放在同一辦公室；(4) 分配政策是「由交易員按情況公平處理」，沒有書面細節；(5) 網站寫：「CFA Institute 認證 Brightwater 符合資產管理公司守則。」`, `Brightwater, a 12-person asset manager, is about to claim compliance with the AMC. At present: (1) the head of trading doubles as compliance officer; (2) private company shares are valued quarterly by the portfolio manager, with fees based on asset value; (3) server backups sit in the same office; (4) allocation is "handled fairly by the trader as appropriate", with nothing more in writing; and (5) its website says: "CFA Institute certifies that Brightwater complies with the Asset Manager Code."`], qs: [
          { q: [`就 (1) 至 (4)，各提出一項改善。`, `Suggest one improvement for each of (1) to (4).`], a: [[`(1) 由獨立於交易和投資的人（例如營運總監或外判專家）擔任，直接向董事會匯報。`, `(1) Appoint someone independent of trading and investing, such as an operations head or outside specialist, reporting to the board.`, 2], [`(2) 由獨立第三方或估值委員會定價，並向客戶披露方法。`, `(2) Have an independent third party or valuation committee price them, and disclose the method.`, 2], [`(3) 異地或雲端備份，並定期測試恢復。`, `(3) Back up off site or in the cloud and test recovery.`, 2], [`(4) 書面政策：下單前分配、同價、部分成交按比例、記錄例外，並向客戶披露。`, `(4) A written policy: allocate before the order, one price, prorate partial fills, log exceptions, and disclose it to clients.`, 2]] },
          { q: [`改寫 (5) 的聲明。`, `Rewrite statement (5).`], a: [[`「Brightwater 聲稱符合 CFA Institute 資產管理公司專業行為守則。此聲稱未經 CFA Institute 核實。」並須先符合全部要求和通知 CFA Institute。`, `"Brightwater claims compliance with the CFA Institute Asset Manager Code of Professional Conduct. This claim has not been verified by CFA Institute." It must first meet every requirement and notify CFA Institute.`, 2]] }] }],
        ['key', `三個獨立：合規、估值、組合資料核實。`, `Three things need independence: compliance, valuation and the check of portfolio information.`]
      ]
    }
  ],
  quiz: [
    [`資產管理公司守則適用於：`, `The Asset Manager Code applies to:`, [[`個別考生`, `Individual candidates`], [`自願採用的公司`, `Firms that choose to adopt it`], [`所有上市公司`, `All listed companies`]], 1, `屬自願性質。`, `It is voluntary.`],
    [`合規主任最應向誰匯報？`, `To whom should the compliance officer report?`, [[`行政總裁或董事會`, `The chief executive or board`], [`首席基金經理`, `The chief portfolio manager`], [`銷售主管`, `The head of sales`]], 0, `獨立於投資團隊。`, `That keeps it independent of investment staff.`],
    [`沒有市價的證券，應由誰估值最好？`, `Securities without market prices are best valued by:`, [[`持有該證券的基金經理`, `The manager who holds them`], [`負責該客戶的銷售員`, `The client's salesperson`], [`獨立第三方`, `An independent third party`]], 2, `避免費用引起的衝突。`, `This avoids the fee conflict.`],
    [`公司符合 AMC 九成要求，可以：`, `A firm meets 90% of the AMC's requirements. It may:`, [[`不可聲稱合規`, `Not claim compliance`], [`聲稱「大致合規」`, `Claim "substantial compliance"`], [`聲稱合規並註明例外`, `Claim compliance with exceptions`]], 0, `必須符合全部要求。`, `Every requirement must be met.`],
    [`以客戶佣金支付公司租金，違反哪個範疇？`, `Paying rent with client commissions breaches which area?`, [[`D 風險管理`, `D Risk management`], [`C 交易`, `C Trading`], [`E 業績和估值`, `E Performance and valuation`]], 1, `佣金只可用於投資決策的產品和服務。`, `Commissions may pay only for investment decision-making services.`],
    [`業務持續計劃最低限度應包括：`, `A continuity plan should at least include:`, [[`保證基金沒有虧損`, `A guarantee against fund losses`], [`增加廣告開支`, `More advertising`], [`資料異地備份`, `Off-site data backup`]], 2, `並定期測試。`, `It should be tested regularly.`]
  ],
  terms: [
    [`資產管理公司守則`, `Asset Manager Code (AMC)`, `供資產管理公司自願採用的專業行為守則。`, `A voluntary code of professional conduct for asset management firms.`],
    [`合規主任`, `Compliance officer`, `負責執行政策和調查投訴的獨立人員。`, `The independent person who administers policies and investigates complaints.`],
    [`業務持續計劃`, `Business continuity plan`, `災難或中斷時維持運作的安排。`, `Arrangements to keep operating through a disruption.`],
    [`公平市價`, `Fair market value`, `按市場報價或公認方法得出的價值。`, `Value from market prices or accepted methods.`],
    [`合規聲明`, `Claim of compliance`, `公司聲稱符合 AMC 的標準字句。`, `The standard statement by which a firm claims AMC compliance.`]
  ]
});
