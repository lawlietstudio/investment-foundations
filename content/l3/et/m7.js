/* CFA Level III · Ethics · LM7 — Standard VI: Conflicts of Interest (original content; the Standards are paraphrased) */
IF.addModule({
  id: 'l3et7',
  intro: [
    `衝突不一定可以消除，但必須避免或清楚披露。本單元以業績費、個人持股、董事職位和介紹費為例，說明準則 VI 的三部分。`,
    `Conflicts can't always be removed, but they must be avoided or clearly disclosed. Using performance fees, personal holdings, directorships and referral fees, this module covers the three parts of Standard VI.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`避免或披露衝突`, `Avoiding or disclosing conflicts`],
      blocks: [
        ['p', `<b>VI(A)</b>：避免或全面、公平地披露可能損害獨立客觀、或妨礙對客戶和僱主責任的事項。披露必須<b>顯眼</b>、<b>用語淺白</b>、<b>有效</b>。藏在細字附錄，不算披露。`, `<b>VI(A)</b>: avoid, or make full and fair disclosure of, anything that could impair independence or interfere with duties to clients and employer. Disclosure must be <b>prominent</b>, in <b>plain language</b> and <b>effective</b>. Burying it in small print doesn't count.`],
        ['tbl', { head: [[`衝突`, `Conflict`], [`向誰披露`, `Disclose to`]], rows: [
          [[`個人或家人持有所推介的證券`, `You or family own a recommended security`], [`僱主和客戶`, `Employer and clients`]],
          [[`董事席位或顧問合約`, `A board seat or advisory contract`], [`僱主和客戶`, `Employer and clients`]],
          [[`花紅與短期表現掛鈎，而客戶目標是長期`, `A bonus tied to short-term results while clients have long-term aims`], [`僱主；並反映問題，客戶如受影響亦應知悉`, `Employer, raising the problem; clients too if affected`]],
          [[`公司與所推介公司有投資銀行關係`, `The firm has a banking link with the issuer`], [`客戶`, `Clients`]]] }],
        ['ex', `例子：獎金改變行為`, `Example: a bonus that changes behaviour`, `慈善基金會聘請公司作長期低風險投資。公司新訂花紅按季度相對回報計算。經理 Adaeze 開始買入高波幅股票。她違反 III(C)（不合適）和 VI(A)（沒有披露薪酬與客戶目標的衝突）。正確做法是向僱主反映，建議按客戶目標設計獎金，並向客戶披露。`, `A charity hires a firm for long-term, low-risk investing. A new bonus is based on quarterly relative return, and manager Adaeze starts buying volatile stocks. She breaches III(C) on suitability and VI(A) by not disclosing the conflict between pay and client aims. She should have raised it with her employer, proposed a bonus tied to client aims, and disclosed it.`],
        ['key', `能避免便避免，不能避免便顯眼而淺白地披露。`, `Avoid if you can; if not, disclose plainly and prominently.`]
      ]
    },
    {
      id: 'l2',
      title: [`交易優先次序和介紹費`, `Priority of transactions and referral fees`],
      blocks: [
        ['p', `<b>VI(B)</b>：客戶和僱主的交易，優先於個人享有利益的交易。個人買賣可以接受，條件是：(1) 客戶不受損；(2) 個人不從客戶交易得益；(3) 遵守法規。<b>家人的正常收費帳戶</b>應與其他客戶同等對待。`, `<b>VI(B)</b>: client and employer trades come before those in which you have a beneficial interest. Personal investing is fine if (1) clients aren't disadvantaged, (2) you don't profit from their trades, and (3) rules are followed. <b>Family members' ordinary fee-paying accounts</b> are treated like any other client's.`],
        ['ul', [`限制參與新股；私人配售須預先審批。`, `設<b>禁止交易期</b>，在客戶交易前後不可買賣。`, `預先審批、副本結單、每年申報持倉。`, `應要求向投資者披露有關政策。`], [`Limit participation in new issues; pre-clear private placements.`, `Set <b>blackout periods</b> around client trades.`, `Require pre-clearance, duplicate statements and yearly holdings reports.`, `Disclose the policy to investors on request.`]],
        ['p', `<b>VI(C) 介紹費</b>：在<b>訂立關係之前</b>，向僱主、客戶和潛在客戶披露因轉介收取或支付的報酬，包括現金、佣金和實物利益，讓對方評估偏私和真實成本。`, `<b>VI(C) Referral fees</b>: disclose to employer, clients and prospects, <b>before any agreement</b>, any compensation received or paid for referrals, in cash, commissions or kind, so they can judge bias and true cost.`],
        ['w', 'sort', { title: [`怎樣處理？`, `How should it be handled?`], cats: [[`可以，已妥善處理`, `Fine as handled`], [`違反`, `Violation`]], items: [
          [[`為基金完成買入後第三日，經審批才為自己買入`, `Buying for oneself, with clearance, three days after the fund finished buying`], 0, [`客戶優先，並符合公司政策。`, `Clients came first and policy was followed.`]],
          [[`為妻子的帳戶搶先沽出，因為「不是我的帳戶」`, `Selling first in a spouse's account "because it isn't mine"`], 1, [`有實益權益。`, `There is a beneficial interest.`]],
          [[`客戶簽約後才告知曾付介紹費`, `Telling the client about a referral fee after signing`], 1, [`必須在訂約前披露。`, `Disclosure must come before the agreement.`]],
          [[`擔任上市公司董事，已書面通知僱主和客戶，並不參與該股決定`, `Serving on a listed board, told to employer and clients in writing, and standing aside from decisions on the stock`], 0, [`已披露並迴避。`, `It was disclosed and avoided.`]]] }],
        ['key', `次序：客戶、僱主、自己。介紹費要在簽約前披露。`, `Order: clients, employer, self. Referral fees are disclosed before signing.`]
      ]
    }
  ],
  quiz: [
    [`哪項披露最符合 VI(A)？`, `Which disclosure best meets VI(A)?`, [[`報告首頁以淺白文字列明持股`, `Holdings stated plainly on the first page`], [`附錄細字以法律用語列出`, `Legal wording in the small print`], [`客戶投訴後才說明`, `An explanation after a complaint`]], 0, `顯眼、淺白、有效。`, `It is prominent, plain and effective.`],
    [`經理想賣出自己持有、而基金亦準備沽出的股票。應：`, `A manager wants to sell a stock the fund is about to sell. The manager should:`, [[`先沽出，因金額很小`, `Sell first, as the amount is small`], [`等基金完成後，經審批才沽出`, `Wait for the fund, then get clearance`], [`由配偶帳戶先沽出`, `Sell first through a spouse`]], 1, `客戶交易優先。`, `Client trades have priority.`],
    [`母親是經理的收費客戶。買入股票時，她的帳戶應：`, `A manager's mother is a fee-paying client. When a stock is bought, her account should:`, [[`永遠最後買入`, `Always buy after others`], [`永遠最先買入`, `Always buy before others`], [`與其他客戶同時處理`, `Be handled with other clients`]], 2, `不應受到歧視。`, `It shouldn't be disadvantaged.`],
    [`介紹費應何時披露？`, `When should referral fees be disclosed?`, [[`訂立協議之前`, `Before an agreement is made`], [`每年年底`, `At each year end`], [`客戶查詢時`, `When the client asks`]], 0, `讓客戶評估成本和偏私。`, `So the client can weigh cost and bias.`],
    [`基金經理獲邀擔任所持股份公司的董事。首先應：`, `A manager is asked to join the board of a company the fund owns. First, the manager should:`, [[`接受後增持股票`, `Accept and buy more stock`], [`向僱主披露並取得批准`, `Disclose it and seek the employer's approval`], [`保密，以免影響股價`, `Keep it quiet to protect the price`]], 1, `可能產生衝突和內幕消息。`, `It may bring conflicts and inside information.`],
    [`禁止交易期的目的是：`, `The purpose of a blackout period is to:`, [[`減少客戶交易成本`, `Cut clients' trading costs`], [`提高基金換手率`, `Raise fund turnover`], [`防止員工利用客戶交易得益`, `Stop staff gaining from client trades`]], 2, `限制在客戶交易前後的個人買賣。`, `It limits personal trades around client trades.`]
  ],
  terms: [
    [`利益衝突`, `Conflict of interest`, `可能影響專業判斷的個人或公司利益。`, `A personal or firm interest that could sway professional judgment.`],
    [`實益權益`, `Beneficial ownership`, `從證券直接或間接得益的權利。`, `A direct or indirect right to benefit from a security.`],
    [`禁止交易期`, `Blackout period`, `員工不可買賣指定證券的期間。`, `A time when staff may not trade certain securities.`],
    [`預先審批`, `Pre-clearance`, `個人交易前須取得的合規批准。`, `Compliance approval needed before a personal trade.`],
    [`介紹費`, `Referral fee`, `因轉介客戶或服務而支付的報酬。`, `Compensation paid for referring clients or services.`]
  ]
});
