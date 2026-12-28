/* CFA Level III · Ethics · LM4 — Standard III: Duties to Clients (original content; the Standards are paraphrased) */
IF.addModule({
  id: 'l3et4',
  intro: [
    `這是基金經理最重要的一項準則。本單元說明誰是客戶、怎樣使用客戶佣金和投票權、怎樣公平分配交易、怎樣判斷合適性，以及業績展示和保密。`,
    `For a portfolio manager this is the central Standard. The module covers who the client is, client commissions and proxy votes, fair allocation, suitability, performance presentation and confidentiality.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`忠誠、審慎和公平交易`, `Loyalty, prudence and fair dealing`],
      blocks: [
        ['p', `<b>III(A)</b>：責任屬於<b>最終受益人</b>。退休計劃的客戶是計劃成員，不是聘用你的管理層。信託須按信託文件，為受益人利益行事。`, `<b>III(A)</b>: the duty runs to the <b>ultimate beneficiary</b>. For a pension plan that is the members, not the executives who hired you. A trustee follows the trust deed for the beneficiaries.`],
        ['ul', [`<b>客戶佣金（軟佣金）</b>：只可購買直接有助投資決策的研究，並爭取最佳執行。客戶指定經紀時，提醒其可能得不到最佳價格。`, `<b>投票</b>：以客戶經濟利益為本，並披露政策；成本高於得益時可以不投。`, `<b>托管和對帳</b>：定期寄出結單。`], [`<b>Client commissions (soft dollars)</b> may buy only research that directly helps investment decisions, with best execution. If a client directs brokerage, warn that it may not get the best price.`, `<b>Proxy votes</b> serve clients' economic interest under a disclosed policy; you may abstain if cost exceeds benefit.`, `<b>Custody and records</b>: send regular statements.`]],
        ['ex', `例子：管理層的要求`, `Example: a request from management`, `退休計劃的發起公司正被敵意收購。公司財務總監要求基金經理 Rosa 用計劃資產買入公司股票，支持股價。計劃的客戶是成員：如果買入只為幫助管理層，便違反 III(A)。只有在獨立分析認為符合成員利益、而且組合分散的情況下，才可買入。`, `A plan sponsor faces a hostile bid. Its finance director asks manager Rosa to buy company shares with plan assets to support the price. Her clients are the members: buying only to help management breaches III(A). She may buy only if independent analysis shows it serves the members and the portfolio stays diversified.`],
        ['p', `<b>III(B) 公平交易</b>：公平不等於相同。發布建議和更改建議時，應讓所有客戶大致同時得悉；分級服務可以接受，但必須披露，並不可損害其他客戶。`, `<b>III(B) Fair dealing</b>: fair doesn't mean identical. New and changed recommendations should reach all clients at about the same time; tiers of service are fine if disclosed and not harmful to others.`],
        ['ul', [`大宗交易按下單前訂好的分配，成交價相同。`, `部分成交按比例分配，並考慮最低買賣單位。`, `超額認購的新股，經理和直系親屬的個人帳戶不可取代客戶。`, `業績費帳戶不可得到優待。`], [`Allocate block trades by a plan set before the order, at one price.`, `Prorate partial fills, allowing for minimum lots.`, `In oversubscribed issues, managers' own and close family accounts don't displace clients.`, `Accounts paying performance fees get no preference.`]],
        ['key', `找出真正的客戶。分配規則要在下單前訂好。`, `Find the real client. Set allocation before the order goes out.`]
      ]
    },
    {
      id: 'l2',
      title: [`合適性、業績和保密`, `Suitability, performance and confidentiality`],
      blocks: [
        ['p', `<b>III(C) 合適性</b>：顧問關係中，先了解客戶並訂立 IPS，至少每年更新；以<b>整個組合</b>評估每項投資。管理有特定授權的基金，則以是否符合<b>授權</b>為準。`, `<b>III(C) Suitability</b>: in an advisory relationship, know the client, write an IPS and update it at least yearly; judge each investment in the context of the <b>whole portfolio</b>. When running a fund to a mandate, the test is whether it fits the <b>mandate</b>.`],
        ['ex', `例子：客戶主動要求的交易`, `Example: an unsolicited trade`, `保守客戶 Dawes 要求以 3% 資產買入投機股。對組合影響輕微：顧問解釋不合適之處，按公司政策記錄後可執行。如果他要求投入 40%，影響重大：應先討論是否更新 IPS；若客戶不同意，可另設自主帳戶，或考慮終止關係。`, `Conservative client Dawes wants to put 3% into a speculative stock. The effect is small: explain why it doesn't fit, record it and follow firm policy. If he wants 40%, the effect is material: discuss updating the IPS first; failing that, use a separate self-directed account or consider ending the relationship.`],
        ['p', `<b>III(D) 展示業績</b>：公平、準確、完整。包括已終止帳戶；使用資產加權組合群；說明是否扣費；標明模擬業績；知識有限的對象需要更多解釋。`, `<b>III(D) Performance presentation</b> must be fair, accurate and complete: include terminated accounts, use asset-weighted composites, say whether net of fees, label simulations, and explain more to less expert audiences.`],
        ['p', `<b>III(E) 保密</b>：現時、過往和潛在客戶的資料都要保密，除非涉及<b>違法行為</b>、<b>法律要求</b>披露，或<b>客戶准許</b>。與專業操守調查合作，屬於容許範圍。`, `<b>III(E) Confidentiality</b> covers current, former and prospective clients, except where there is <b>illegal activity</b>, disclosure is <b>required by law</b>, or the <b>client permits</b> it. Cooperating with a professional conduct inquiry is allowed.`],
        ['w', 'sort', { title: [`有沒有違反準則 III？`, `Does it breach Standard III?`], cats: [[`違反`, `Violation`], [`沒有違反`, `No violation`]], items: [
          [[`先致電最大的十位客戶通知更改建議，翌日再電郵其他客戶`, `Calling the ten largest clients about a changed view, then emailing the rest next day`], 0, [`時間差對其他客戶不公平。`, `The delay is unfair to the others.`]],
          [[`把建議同時電郵所有客戶，其後致電付費較高者詳談`, `Emailing everyone at once, then calling premium clients to discuss`], 1, [`同時發布，附加服務已披露便可。`, `It was released together; disclosed extra service is fine.`]],
          [[`在增長股基金內買入高息公用股，因為經理看好`, `Buying high-dividend utilities in a growth fund because the manager likes them`], 0, [`偏離授權。`, `It strays from the mandate.`]],
          [[`法院傳票要求下交出客戶紀錄`, `Handing over client records under a court order`], 1, [`法律要求。`, `The law requires it.`]]] }],
        ['key', `顧問看客戶整個組合；基金經理看授權。`, `Advisers look at the client's whole portfolio; fund managers look at the mandate.`]
      ]
    }
  ],
  quiz: [
    [`退休計劃經理的客戶是：`, `The client of a pension plan's manager is:`, [[`計劃成員和受益人`, `The plan's members and beneficiaries`], [`公司財務總監`, `The company's finance director`], [`公司股東`, `The company's shareholders`]], 0, `最終受益人。`, `They are the ultimate beneficiaries.`],
    [`以客戶佣金支付哪項最合適？`, `Which may properly be paid with client commissions?`, [[`公司聖誕晚會`, `The firm's Christmas party`], [`用於組合決策的行業研究`, `Industry research used for portfolios`], [`行政電腦`, `Office computers`]], 1, `直接有助投資決策。`, `It directly helps investment decisions.`],
    [`大宗買盤只成交六成。最公平的分配是：`, `A block buy is only 60% filled. The fairest allocation is:`, [[`先滿足業績費帳戶`, `Fill performance-fee accounts first`], [`先滿足最舊的客戶`, `Fill the oldest clients first`], [`各帳戶按比例獲配六成`, `Give each account 60% of its order`]], 2, `按比例並以同一價格。`, `Prorate at the same price.`],
    [`管理小型股授權的經理買入大型股，因為預期升幅大。這最可能：`, `A small-cap manager buys large caps, expecting big gains. This most likely:`, [[`違反合適性：偏離授權`, `Breaches suitability: it is off mandate`], [`沒有違反，因為有利客戶`, `Is fine, as clients benefit`], [`違反保密`, `Breaches confidentiality`]], 0, `應按授權投資。`, `Investments must fit the mandate.`],
    [`哪種情況可披露客戶資料？`, `When may client information be disclosed?`, [[`傳媒查詢`, `When the press asks`], [`法律要求披露`, `When the law requires it`], [`客戶已離開公司`, `Once the client has left`]], 1, `過往客戶亦受保障。`, `Former clients are protected too.`],
    [`展示業績時刪去已終止帳戶，最直接違反：`, `Dropping terminated accounts from a record most directly breaches:`, [[`III(B) 公平交易`, `III(B) Fair dealing`], [`III(E) 保密`, `III(E) Confidentiality`], [`III(D) 展示業績`, `III(D) Performance`]], 2, `造成倖存者偏差。`, `It creates survivorship bias.`]
  ],
  terms: [
    [`最終受益人`, `Ultimate beneficiary`, `投資最終為其利益管理的人。`, `The person for whose benefit assets are managed.`],
    [`軟佣金`, `Soft dollars`, `以客戶佣金換取的研究或服務。`, `Research or services paid for with client commissions.`],
    [`最佳執行`, `Best execution`, `為客戶爭取整體最有利的成交條件。`, `Seeking the most favourable overall terms for the client.`],
    [`按比例分配`, `Pro rata allocation`, `按訂單大小分配部分成交。`, `Sharing a partial fill in proportion to orders.`],
    [`非主動招攬交易`, `Unsolicited trade`, `由客戶自行提出的交易。`, `A trade requested by the client.`]
  ]
});
