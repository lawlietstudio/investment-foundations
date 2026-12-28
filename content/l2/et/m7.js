/* CFA Level II · Ethics · LM7 — Standard VI: Conflicts of Interest (original content; the Standards are paraphrased) */
IF.addModule({
  id: 'l2et7',
  intro: [
    `利益衝突很難完全避免，所以準則 VI 的核心是：先盡量避免，避免不了就要完整、顯眼、易明地披露。本單元再處理交易先後次序和轉介費。`,
    `Conflicts are hard to avoid entirely, so Standard VI says: avoid them where you can, and where you can't, disclose fully, prominently and plainly. The module then covers the order of trades and referral fees.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`避免或披露衝突`, `Avoid or disclose conflicts`],
      blocks: [
        ['p', `<b>VI(A)</b>：避免，或向<b>客戶、潛在客戶和僱主</b>披露所有可合理預期會影響獨立判斷的事項。披露要<b>顯眼、用淺白語言、有效傳達</b>。`, `<b>VI(A)</b>: avoid, or disclose to <b>clients, prospects and employer</b>, anything that could reasonably be expected to impair independence. Disclosure must be <b>prominent, in plain language and effective</b>.`],
        ['tbl', { head: [[`衝突來源`, `Source of conflict`], [`應向誰披露`, `Disclose to`]], rows: [
          [[`分析員或家人持有所研究的股票`, `The analyst or family holds a covered stock`], [`僱主和客戶`, `Employer and clients`]],
          [[`出任上市公司董事`, `Sitting on a listed company's board`], [`僱主和客戶；董事責任可能與客戶責任相反`, `Employer and clients; duties to shareholders may clash with those to clients`]],
          [[`花紅按短期業績計算，客戶是長線投資者`, `Bonus based on short-term results while clients invest long term`], [`客戶`, `Clients`]],
          [[`公司與發行人有投資銀行關係`, `Firm has a banking relationship with the issuer`], [`客戶`, `Clients`]],
          [[`公司做市或持有大量倉位`, `Firm makes a market or holds a large position`], [`客戶`, `Clients`]]] }],
        ['p', `向僱主披露的資料，要足以讓僱主判斷影響；僱主如禁止某些持倉或活動，便要遵守。小字附註、含糊的「公司或會有權益」都不足夠。`, `Tell your employer enough to judge the effect, and obey any ban on holdings or activities. Small print and vague wording such as "the firm may have interests" don't suffice.`],
        ['ex', `例子：繼承的股票`, `Example: inherited shares`, `分析員 Yara 負責醫藥股，剛由祖母繼承 20 萬元某藥廠股票，正準備發表該公司的報告。她應立即告訴主管，要求由另一位分析員負責，或在報告中清楚披露。毋須因此立即沽出；如公司政策容許並已披露，可以保留。`, `Pharmaceutical analyst Yara inherits $200,000 of shares in a company she is about to report on. She should tell her supervisor at once and have someone else cover it, or disclose it clearly in the report. She needn't sell; she may keep the shares if firm policy allows and it is disclosed.`],
        ['key', `先避免，再披露。披露要顯眼、淺白、具體。僱主有權禁止。`, `Avoid first, then disclose. Make it prominent, plain and specific. The employer may still forbid it.`]
      ]
    },
    {
      id: 'l2',
      title: [`交易次序、轉介費和個案`, `Trade priority, referral fees and a case`],
      blocks: [
        ['f', [`客戶交易 → 僱主交易 → 個人交易`, `Client trades → employer trades → personal trades`], `準則 VI(B) 的優先次序`, `The order under VI(B)`],
        ['ul', [`個人交易不是禁止，但不可令客戶受損、不可利用客戶交易獲利，並要符合法規。`, `會員有<b>實益權益</b>的家庭戶口，視為個人戶口；只是普通付費客戶的家人，則按客戶處理。`, `建議程序：限制參與首次公開發售和私人配售、設<b>禁止交易期</b>、事前批核、向僱主提交交易紀錄和持倉。`], [`Personal trading isn't banned, but it mustn't harm clients or profit from their trades, and must follow the rules.`, `Family accounts in which you have a <b>beneficial interest</b> count as personal; relatives who are ordinary paying clients are treated as clients.`, `Recommended: limits on IPOs and private placements, <b>blackout periods</b>, pre-clearance, and reports of trades and holdings to the employer.`]],
        ['p', `<b>VI(C) 轉介費</b>：因推薦產品或服務而收取或付出的任何報酬、代價或利益，都要向僱主、客戶和潛在客戶披露，並在<b>訂立正式協議之前</b>披露。內容包括性質和價值，非現金利益亦要披露。`, `<b>VI(C) Referral fees</b>: disclose to employer, clients and prospects any pay, consideration or benefit received or paid for recommending products or services, <b>before a formal agreement is made</b>. State its nature and value; non-cash benefits count too.`],
        ['h3', `個案：Quill 財富管理`, `Case: Quill Wealth`],
        ['p', `Quill 的顧問 Marco 每轉介一名客戶給某會計師，便獲免費報稅服務。他在客戶與會計師簽約後才提及此事。同日，Marco 為客戶下單買入一隻低流通量股票之前十分鐘，先為妻子的戶口買入 2,000 股。他母親是付全費的客戶，Marco 刻意把她的訂單留到所有客戶之後，「以免被人懷疑」。`, `Adviser Marco at Quill gets free tax returns for each client he refers to an accountant. He mentions it only after clients have signed. The same day, ten minutes before placing client orders for a thinly traded stock, he buys 2,000 shares for his wife's account. His mother is a full-fee client; he deliberately leaves her order until after everyone else's "to avoid suspicion".`],
        ['ul', [`報稅服務：非現金轉介利益，披露太遲，違反 VI(C)。`, `妻子戶口：有實益權益，先於客戶買入，違反 VI(B)。`, `母親的訂單：她是一般付費客戶，刻意排後違反 III(B)。`], [`Tax returns: a non-cash referral benefit disclosed too late, violating VI(C).`, `Wife's account: he has a beneficial interest and bought ahead of clients, violating VI(B).`, `Mother's order: she is an ordinary paying client, so placing her last violates III(B).`]],
        ['key', `次序是客戶、僱主、個人。轉介利益要在簽約前披露，包括非現金利益。`, `The order is client, employer, self. Disclose referral benefits, non-cash included, before signing.`]
      ]
    }
  ],
  quiz: [
    [`分析員的配偶持有其研究公司的大量股票。分析員應：`, `An analyst's spouse holds a large stake in a covered company. The analyst should:`, [[`要求配偶即日沽出全部股票`, `Make the spouse sell the shares today`], [`只告訴僱主，不告訴客戶`, `Tell the employer but not the clients`], [`向僱主和客戶披露，或不研究它`, `Tell employer and clients, or not cover it`]], 2, `配偶持股可合理影響獨立性。`, `A spouse's stake could reasonably impair independence.`],
    [`三類交易的正確次序是？`, `The correct order of trades is:`, [[`客戶、僱主、個人`, `Client, employer, personal`], [`僱主、客戶、個人`, `Employer, client, personal`], [`個人、客戶、僱主`, `Personal, client, employer`]], 0, `客戶利益優先。`, `Clients come first.`],
    [`轉介費應何時披露？`, `When should referral fees be disclosed?`, [[`收到款項之後`, `After payment arrives`], [`訂立正式協議之前`, `Before a formal agreement`], [`年終報表中`, `In the annual statement`]], 1, `讓客戶衡量推薦是否有偏頗。`, `It lets clients weigh possible bias.`],
    [`哪項最能有效披露衝突？`, `Which disclosure is most effective?`, [[`首頁說明「本公司持有該股 6%」`, `Page one: "Our firm owns 6% of this stock"`], [`末頁小字「本公司或會持有權益」`, `Last-page small print: "We may hold interests"`], [`只在客戶查詢時口頭回答`, `A verbal answer, but only if clients ask`]], 0, `具體、顯眼、淺白。`, `It is specific, prominent and plain.`],
    [`基金經理獲邀出任其基金持有的上市公司董事。首先應：`, `A manager is invited onto the board of a company the fund holds. The first step is to:`, [[`接受，然後增持`, `Accept, then buy more shares`], [`向僱主披露並取得批准`, `Disclose it to the employer for approval`], [`沽出全部持股`, `Sell the whole holding`]], 1, `涉及責任衝突和內幕資料。`, `It brings conflicting duties and inside information.`],
    [`公司買入建議發出後，員工何時可為自己買入？`, `After a firm issues a buy call, when may staff buy for themselves?`, [[`建議發出前一日`, `On the day before it is released`], [`與客戶同一分鐘`, `In the same minute as clients`], [`客戶有合理機會行動之後`, `After clients have had time to act`]], 2, `禁止交易期可確保這一點。`, `Blackout periods help ensure this.`],
    [`經理的姐姐是付全費的客戶，經理對其戶口沒有實益權益。交易時應：`, `A manager's sister is a full-fee client in whose account the manager has no interest. Her trades should be:`, [[`與其他客戶同等處理`, `Treated like any other client's`], [`視為個人交易`, `Treated as personal trades`], [`排在僱主交易之後`, `Placed after the employer's trades`]], 0, `否則違反公平交易。`, `Otherwise fair dealing is breached.`],
    [`顧問因推薦某基金而獲基金公司贊助旅行。這：`, `A fund company sponsors an adviser's trip for recommending its fund. This:`, [[`毋須披露，因為不是現金`, `Needs no disclosure, not being cash`], [`必須披露其性質和價值`, `Must be disclosed with its nature and value`], [`只需向基金公司確認`, `Need only be confirmed with the fund company`]], 1, `非現金利益亦屬轉介報酬。`, `Non-cash benefits count as referral compensation.`]
  ],
  terms: [
    [`實益權益`, `Beneficial interest`, `可由帳戶獲得經濟利益的權益。`, `An economic interest in the gains of an account.`],
    [`搶先交易`, `Front-running`, `在客戶訂單之前為自己交易以獲利。`, `Trading for yourself ahead of client orders.`],
    [`禁止交易期`, `Blackout (restricted) period`, `客戶交易前後員工不可買賣的時段。`, `A period around client trades when staff may not trade.`],
    [`事前批核`, `Pre-clearance`, `個人交易前須先獲合規部門批准。`, `Compliance approval needed before a personal trade.`],
    [`轉介費`, `Referral fee`, `因推薦客戶或產品而收付的報酬。`, `Pay given or received for recommending a client or product.`]
  ]
});
