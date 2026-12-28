/* CFA Level II · Ethics · LM9 — Application of the Code and Standards: Level II (original cases) */
IF.addModule({
  id: 'l2et9',
  intro: [
    `本單元把所有準則放在一起。每個個案都有多個行為，有些違規，有些合規。先自己列出判斷，再看分析；重點是說得出「為甚麼」和「應該怎樣做」。`,
    `This module puts all the Standards together. Each case has several actions, some violations and some not. List your own findings before reading ours. What matters is being able to say why, and what should have been done.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`個案一：研究部的一週`, `Case 1: a week in research`],
      blocks: [
        ['p', `Isla 是 Beacon 證券的科技股分析員，負責 Orbix 公司。以下是她的一週：`, `Isla covers the technology company Orbix at Beacon Securities. This is her week:`],
        ['ol', [`星期一：Orbix 投資者關係主任在一對一電話中說，最大客戶「剛剛取消合約，明日董事會會討論」。Isla 沒有寫報告，但建議自營部同事「小心 Orbix」。`, `星期二：她翻查公開的招聘資料和三名供應商的零散意見，獨立推斷另一公司 Fenlo 的產品會延期，並準備調低評級。`, `星期三：Beacon 的銀行家希望爭取 Fenlo 的融資生意，要求她暫緩調低評級。她拒絕，並把 Fenlo 的結論交合規部門審核。`, `星期四：她向全體客戶發出 Fenlo 報告，報告註明「供應商意見為軼事性質，產品延期屬我們的估計」。`, `星期五：她父親是 Beacon 的付費客戶，上星期問她對 Fenlo 的看法，她當時回答：「報告出來時你會與其他客戶同時收到。」`], [`Monday: Orbix's investor relations officer says on a private call that the largest customer "has just cancelled; the board discusses it tomorrow". Isla writes nothing but tells a proprietary trader to "be careful with Orbix".`, `Tuesday: from public job postings and stray remarks from three suppliers she concludes on her own that another company, Fenlo, will delay its product, and prepares a downgrade.`, `Wednesday: Beacon's bankers, hoping for Fenlo's financing business, ask her to hold the downgrade. She refuses and sends her Fenlo findings to compliance for review.`, `Thursday: she sends the Fenlo report to all clients, noting that "supplier comments are anecdotal and the delay is our estimate".`, `Friday: her father, a paying Beacon client, had asked her last week about Fenlo. She had told him: "You'll get the report when everyone else does."`]],
        ['tbl', { head: [[`日子`, `Day`], [`判斷`, `Finding`], [`理由`, `Why`]], rows: [
          [[`一`, `Mon`], [`違反 II(A)`, `Violates II(A)`], [`資料重大而非公開；提醒交易員等於通風報信。應通知合規部門並促請公司公布`, `Material and nonpublic; warning the trader is tipping. She should tell compliance and urge disclosure`]],
          [[`二`, `Tue`], [`合規`, `Fine`], [`拼圖：公開資料加不重大的非公開資料`, `A mosaic of public and nonmaterial information`]],
          [[`三`, `Wed`], [`合規`, `Fine`], [`維持獨立，符合 I(B)`, `She keeps her independence under I(B)`]],
          [[`四`, `Thu`], [`合規`, `Fine`], [`公平發放（III(B)），並分清事實與估計（V(B)）`, `Fair release (III(B)), and fact separated from estimate (V(B))`]],
          [[`五`, `Fri`], [`合規`, `Fine`], [`父親與其他客戶同等對待`, `Her father is treated like other clients`]]] }],
        ['key', `不要假設每個行為都違規。「提醒一下」亦可以是洩露內幕資料。`, `Don't assume every action is wrong. A quiet word of warning can be tipping.`]
      ]
    },
    {
      id: 'l2',
      title: [`個案二：私人財富經理`, `Case 2: a private wealth manager`],
      blocks: [
        ['p', `Theo 是 Alder 財富管理的顧問，持有 CFA 名銜。`, `Theo, a charterholder, is an adviser at Alder Wealth.`],
        ['ol', [`新客戶 Grace 七十歲，需要穩定收入。Theo 初次見面便建議把一半資金投入槓桿 ETF，準備下月才做 IPS。`, `他說：「我們的模型組合過去五年每年賺 13%。」那是回測結果，他沒有說明。`, `Alder 用客戶佣金取得一套債券定價數據，供所有客戶的投資決策使用；佣金率合理，亦已向客戶披露。`, `客戶 Omar 承諾，如果今年回報超過 12%，便借出遊艇給 Theo 使用一週。Theo 以電郵告知主管並獲書面批准後才答應。`, `Theo 得知客戶 Lena 的公司可能向稅務局瞞稅。他沒有告訴任何人，只向公司法律部門查詢自己的責任。`, `他打算自立門戶。辭職前一晚，他把客戶電話號碼抄在記事本帶走。`], [`New client Grace is 70 and needs steady income. At their first meeting Theo recommends putting half her money in leveraged ETFs and plans to write the IPS next month.`, `He says: "Our model portfolio has made 13% a year for five years." That is a backtest, which he doesn't mention.`, `Alder uses client commissions for bond pricing data used in investment decisions for all clients. The rates are reasonable and the practice is disclosed.`, `Client Omar promises a week on his yacht if this year's return tops 12%. Theo emails his supervisor and accepts only after getting written approval.`, `Theo learns that client Lena's company may be evading tax. He tells nobody but asks the firm's legal department about his duties.`, `He plans to set up on his own. The night before resigning he copies client phone numbers into a notebook and takes it.`]],
        ['tbl', { head: [[`行為`, `Action`], [`判斷`, `Finding`], [`應該怎樣做`, `Better practice`]], rows: [
          ['1', [`違反 III(C)`, `Violates III(C)`], [`先了解情況並寫好 IPS，才作建議；產品亦明顯不適合`, `Gather facts and write the IPS before recommending; the product is plainly unsuitable too`]],
          ['2', [`違反 III(D) 和 I(C)`, `Violates III(D) and I(C)`], [`清楚標明是模擬業績並說明限制`, `Label it as simulated and explain its limits`]],
          ['3', [`合規`, `Fine`], [`研究有助客戶決策，並已披露`, `The research helps client decisions and is disclosed`]],
          ['4', [`合規`, `Fine`], [`已按 IV(B) 取得事先書面同意`, `Prior written consent was obtained, as IV(B) requires`]],
          ['5', [`合規`, `Fine`], [`III(E) 容許在違法情況下披露，但先尋求法律意見是正確做法`, `III(E) allows disclosure of illegal activity, but taking legal advice first is right`]],
          ['6', [`違反 IV(A)`, `Violates IV(A)`], [`客戶紀錄屬僱主，手抄亦一樣`, `Client records belong to the employer, copied by hand or not`]]] }],
        ['key', `適合性要「先了解，後建議」。書面同意能令 IV(B) 的安排合規；手抄客戶資料仍是帶走僱主財產。`, `Know the client before recommending. Written consent makes an IV(B) arrangement acceptable. Hand-copied client data still belong to the employer.`]
      ]
    },
    {
      id: 'l3',
      title: [`個案三：量化基金`, `Case 3: a quantitative fund`],
      blocks: [
        ['p', `Sable 資本的合夥人 Imani 管理一隻量化基金，主管三名分析員。`, `Imani, a partner at Sable Capital, runs a quantitative fund and supervises three analysts.`],
        ['ol', [`一名分析員發現模型程式錯誤，過去兩季的風險被低估兩成。Imani 修正了程式，但沒有通知客戶，因為「沒有造成虧損」。`, `分析員 Kofi 使用從外間購買的衛星數據。Sable 有既定程序審核供應商，Kofi 確認供應商已通過審核。`, `基金要在新交易所合約上提供流動性。Sable 與交易所簽訂協議，按最低成交量收取回贈，並在交易所網頁和客戶通訊中公開披露。`, `季末，Imani 指示兩個受她控制的帳戶互相買賣一隻冷門債券，以「確立較合理的市價」。`, `Imani 把一篇已發表論文的方法稍加修改，在推銷資料稱之為「Sable 獨創的因子」。`], [`An analyst finds a coding error that understated risk by 20% for two quarters. Imani fixes it but doesn't tell clients, since "it caused no losses".`, `Analyst Kofi uses purchased satellite data. Sable has a set process for vetting vendors, and Kofi confirms that this one passed.`, `The fund supplies liquidity in a new exchange contract. Sable's agreement with the exchange pays rebates for minimum volume and is publicly disclosed on the exchange's site and in client letters.`, `At quarter-end Imani has two accounts under her control trade an obscure bond with each other "to establish a fairer price".`, `Imani slightly modifies a method from a published paper and calls it "Sable's proprietary factor" in marketing.`]],
        ['tbl', { head: [[`行為`, `Action`], [`判斷`, `Finding`], [`理由`, `Why`]], rows: [
          ['1', [`違反 V(B)`, `Violates V(B)`], [`重大錯誤影響客戶對風險的了解，不論有沒有虧損都要及時披露`, `A material error affecting clients' view of risk must be disclosed promptly, losses or not`]],
          ['2', [`合規`, `Fine`], [`可以依賴公司的審核程序，符合 V(A)`, `V(A) lets him rely on the firm's vetting`]],
          ['3', [`合規`, `Fine`], [`安排已充分披露，沒有誤導市場`, `Fully disclosed, so nobody is misled`]],
          ['4', [`違反 II(B) 和 III(A)`, `Violates II(B) and III(A)`], [`對倒交易製造虛假價格，誤導客戶`, `Wash trades create a false price and mislead clients`]],
          ['5', [`違反 I(C)`, `Violates I(C)`], [`沒有註明原作者，屬抄襲`, `Failing to credit the source is plagiarism`]]] }],
        ['w', 'sort', { title: [`快速判斷：違反哪項準則？`, `Quick check: which Standard is broken?`], cats: [['I(C)', 'I(C)'], ['II', 'II'], ['III', 'III'], ['IV', 'IV']], items: [
          [[`先通知大客戶，次日才通知其他客戶`, `Telling large clients first and the others next day`], 2, [`III(B) 公平交易。`, `III(B) Fair dealing.`]],
          [[`把他人的圖表放入報告，沒有註明來源`, `Using someone's chart in a report without credit`], 0, [`抄襲屬失實陳述。`, `Plagiarism is misrepresentation.`]],
          [[`主管知道制度失效，卻沒有改善`, `A supervisor knows controls have failed and does nothing`], 3, [`IV(C) 主管責任。`, `IV(C) Supervisors.`]],
          [[`把未公布的盈利告訴兄長，兄長隨後買入`, `Telling a brother unpublished earnings, on which he then trades`], 1, [`II(A) 通風報信。`, `II(A) Tipping.`]],
          [[`離開公司時帶走客戶名單`, `Taking the client list on leaving a firm`], 3, [`IV(A) 忠誠。`, `IV(A) Loyalty.`]]] }],
        ['key', `「沒有造成虧損」不是理由。重大錯誤要及時告訴客戶；自己與自己交易就是操縱。`, `"No losses" is no excuse. Tell clients of material errors promptly. Trading with yourself is manipulation.`]
      ]
    }
  ],
  quiz: [
    [`分析員從公司高層得知重大壞消息，沒有交易，只提醒朋友「先不要買」。這：`, `An analyst learns material bad news from an executive, doesn't trade, but tells a friend "don't buy yet". This:`, [[`違反 II(A)`, `Violates II(A)`], [`合規，因為沒有交易`, `Is fine, since no trade took place`], [`只違反 III(E)`, `Violates only III(E)`]], 0, `促使他人按內幕資料行動亦屬違規。`, `Causing others to act on it is also banned.`],
    [`基金發現估值模型有重大錯誤，已修正，客戶沒有虧損。應：`, `A fund fixes a material model error that cost clients nothing. It should:`, [[`只作內部紀錄`, `Keep only an internal note`], [`及時通知客戶`, `Tell clients promptly`], [`等年度報告才披露`, `Wait for the annual report`]], 1, `V(B) 要求披露重大事項。`, `V(B) requires disclosure of material matters.`],
    [`哪項令客戶提供的業績獎賞合規？`, `What makes a client's performance reward acceptable?`, [[`獎賞價值不高`, `Its value is small`], [`事後向僱主申報`, `Telling the employer afterwards`], [`事先取得僱主書面同意`, `The employer's prior written consent`]], 2, `IV(B)。`, `This is IV(B).`],
    [`顧問在未了解客戶情況前已推薦產品，但該產品剛好適合。這：`, `An adviser recommends a product before learning about the client, and it happens to suit. This:`, [[`仍違反 III(C)`, `Still violates III(C)`], [`合規，因為結果適合`, `Is fine, since it proved suitable`], [`違反 VI(B)`, `Violates VI(B)`]], 0, `必須先查詢，才作建議。`, `Inquiry must come before advice.`],
    [`投資銀行部要求延後負面報告，分析員拒絕並交合規部門。分析員：`, `Bankers ask for a negative report to be delayed; the analyst refuses and goes to compliance. The analyst:`, [[`違反對僱主的忠誠`, `Is disloyal to the employer`], [`符合 I(B)`, `Complies with I(B)`], [`違反 V(C)`, `Violates V(C)`]], 1, `維持獨立客觀。`, `Independence is maintained.`],
    [`推銷資料列出回測回報，並清楚標示「模擬結果，非實際業績」及其限制。這：`, `Marketing shows backtested returns clearly marked "simulated, not actual" with limits explained. This:`, [[`違反 III(D)`, `Violates III(D)`], [`違反 I(C)`, `Violates I(C)`], [`可以接受`, `Is acceptable`]], 2, `準則容許清楚標明的模擬業績。`, `Clearly labelled simulated results are allowed.`],
    [`同一經理控制的兩個帳戶互相買賣，以提高債券估值。這違反：`, `Two accounts run by one manager trade with each other to lift a bond's valuation. This violates:`, [[`II(B)`, `II(B)`], [`IV(B)`, `IV(B)`], [`VI(C)`, `VI(C)`]], 0, `屬對倒交易。`, `These are wash trades.`],
    [`懷疑客戶逃稅，最合適的第一步是？`, `You suspect a client of tax evasion. The best first step is to:`, [[`立即向傳媒公開`, `Go to the press with it at once`], [`諮詢公司合規或法律部門`, `Consult compliance or legal staff`], [`告知其他客戶`, `Warn the other clients`]], 1, `先確定法律責任和保密限制。`, `Establish legal duties and confidentiality limits first.`]
  ],
  terms: [
    [`通風報信`, `Tipping`, `把重大非公開資料告訴他人。`, `Passing material nonpublic information to someone else.`],
    [`模擬業績`, `Simulated performance`, `按歷史數據回測而非實際取得的業績。`, `Results from a backtest rather than actual trading.`],
    [`流動性協議`, `Liquidity agreement`, `為合約提供成交量以換取報酬的安排，須披露。`, `An arrangement to supply volume for pay, which must be disclosed.`],
    [`行動判斷`, `Action-by-action analysis`, `把個案拆成逐個行為判斷的方法。`, `Breaking a case into single actions and judging each.`]
  ]
});
