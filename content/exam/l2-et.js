/* Mock exam item sets — CFA Level II · Ethics. Original cases written for this site; not CFA Institute material. */
IF.addCase('l2et1', {
  title: [`Marlow 顧問公司`, `Marlow Advisers`],
  v: [
    ['p', `Marlow 顧問公司的新合規主任 Priya Nair 檢視以下事項：`, `Priya Nair, new compliance officer at Marlow Advisers, reviews these matters:`],
    ['ul', [`公司沒有設立限制名單，但過去三年並無任何涉及內幕資料的交易。`, `分析員 Hugo 因參加未經批准的環保集會被罰款 500 元。`, `分析員 Wen 在報告使用同事的盈利模型，註明「由 Marlow 研究部編製」。`, `投資經理 Dale 向客戶披露，他會按尚未公布的合併消息為客戶買入股票。`], [`The firm has no restricted list, but there has been no trading on inside information in three years.`, `Analyst Hugo was fined $500 for joining an unauthorised environmental rally.`, `Analyst Wen used a colleague's earnings model in a report, crediting "Marlow Research".`, `Manager Dale disclosed to clients that he would buy shares for them on news of an unannounced merger.`]]
  ],
  qs: [
    [`沒有限制名單：`, `The lack of a restricted list is:`, [[`違反準則 II(A)`, `A clear violation of II(A)`], [`不違反，但應考慮設立`, `Not a violation, but one is advisable`], [`違反準則 IV(C)`, `A clear violation of IV(C)`]], 1, `屬建議程序。`, `It is a recommended procedure.`],
    [`Hugo 的行為：`, `Hugo's conduct:`, [[`違反 I(A)`, `Violates I(A)`], [`違反 VII(A)`, `Violates VII(A)`], [`很可能不違反準則`, `Probably violates nothing`]], 2, `個人信念，不涉不誠實或專業能力。`, `It is a matter of personal belief with no dishonesty.`],
    [`Wen 的做法：`, `Wen's practice:`, [[`可以接受`, `Is acceptable`], [`違反 I(C)`, `Violates I(C)`], [`違反 V(C)`, `Violates V(C)`]], 0, `研究屬公司，並已註明公司來源。`, `The research belongs to the firm, which is credited.`],
    [`Dale 的披露：`, `Dale's disclosure:`, [[`令交易合規`, `Makes the trade acceptable`], [`令交易只需僱主同意`, `Means only employer consent is needed`], [`不能令交易合規`, `Can't make the trade acceptable`]], 2, `內幕交易不能靠披露免責。`, `Disclosure never cures insider trading.`]
  ]
});
IF.addCase('l2et2', {
  title: [`獨立分析員 Asha`, `Asha, independent analyst`],
  v: [
    ['p', `Asha Verma 是獨立分析員，持有 CFA 名銜。生物科技公司 Lumera 付固定費用 25,000 元請她寫研究報告，費用不視乎結論。她在首頁披露收費。Lumera 招待她到總部，經濟客位機票和標準酒店；Lumera 又送上價值 3,000 元的運動會貴賓票，她收下而沒有披露。`, `Asha Verma, a charterholder, is an independent analyst. Biotech company Lumera pays her a flat $25,000 for a report, whatever its conclusion, and she discloses this on page one. Lumera flies her to its headquarters in economy and puts her in a standard hotel. It also gives her VIP sports tickets worth $3,000, which she accepts without disclosure.`],
    ['p', `報告的藥物市場規模估計取自一份行業研究，她寫作「據我們估計」。她從未分析過生物科技公司，但請了一位具經驗的顧問審閱技術部分。`, `Her estimate of the drug's market comes from an industry study, which she presents as "by our estimate". She has never covered biotech but has an experienced consultant review the technical sections.`]
  ],
  qs: [
    [`付費研究安排：`, `The paid research arrangement:`, [[`符合準則 I(B)`, `Complies with I(B)`], [`違反 I(B)，因為由發行人付費`, `Violates I(B), being issuer-paid`], [`違反 VI(C)，因為屬轉介費`, `Violates VI(C), as a referral fee`]], 0, `固定費用，不視乎結論，並已披露。`, `It is a flat fee, independent of conclusions and disclosed.`],
    [`接受貴賓票：`, `Accepting the VIP tickets:`, [[`可以，因為她是獨立執業`, `Is fine, as she works for herself`], [`違反 I(B)`, `Violates I(B)`], [`只需事後披露便可以`, `Is fine if disclosed later`]], 1, `被研究公司的豪華禮物可影響獨立性。`, `A lavish gift from the covered company could impair independence.`],
    [`「據我們估計」：`, `"By our estimate":`, [[`可以，因為數據屬公開`, `Is fine, as the data are public`], [`違反 III(D)`, `Violates III(D)`], [`違反 I(C)`, `Violates I(C)`]], 2, `把他人成果當作自己的。`, `It passes off another's work as hers.`],
    [`就準則 I(E) 而言，Asha：`, `Under Standard I(E), Asha:`, [[`違規，因為沒有生物科技經驗`, `Is in breach for lacking biotech experience`], [`大致合規，因為尋求了合資格協助`, `Broadly complies by getting qualified help`], [`違規，因為應聘用全職員工`, `Is in breach for not hiring full-time staff`]], 1, `知道限制並以合適方法補足。`, `She knew her limits and dealt with them suitably.`]
  ]
});
IF.addCase('l2et3', {
  title: [`Pinnacle 的交易檯`, `Pinnacle's trading desk`],
  v: [
    ['p', `Pinnacle 證券的銀行部正為 Zephyr 公司處理一宗未公布的收購。交易員 Rolf 在員工餐廳聽到兩名銀行家談論此事，隨即為基金買入 Zephyr 的收購目標。`, `Pinnacle Securities' bankers are handling an unannounced acquisition by Zephyr. In the canteen trader Rolf overhears two of them discussing it and at once buys the target for a fund.`],
    ['p', `分析員 Bea 綜合公開的航運數據、行業刊物，以及一名倉庫工人說「最近比較清閒」，推斷零售商 Tarn 的銷售疲弱，並建議沽出。`, `Analyst Bea combines public shipping data, trade journals and a warehouse worker's remark that "it's been quiet lately", concludes that retailer Tarn's sales are weak and recommends selling.`],
    ['p', `基金經理 Cleo 因客戶贖回，在一小時內沽出大量小型股，令股價下跌 6%。同事 Drew 則在社交媒體匿名寫「聽說 Tarn 快破產」，而他並無任何根據，並已持有沽空倉位。`, `Portfolio manager Cleo sells a large block of a small-cap in an hour to meet a redemption, and the price falls 6%. Colleague Drew, who is short Tarn, writes anonymously online that he "heard Tarn is about to go bust", with no basis.`]
  ],
  qs: [
    [`Rolf 的買入：`, `Rolf's purchase:`, [[`違反 II(A)`, `Violates II(A)`], [`合規，因為他是偶然聽到`, `Is fine, as he overheard it by chance`], [`只違反 III(E)`, `Violates only III(E)`]], 0, `如何得知並不重要。`, `How he learned it doesn't matter.`],
    [`Bea 的建議：`, `Bea's recommendation:`, [[`違反 II(A)`, `Violates II(A)`], [`符合拼圖理論`, `Fits the mosaic theory`], [`違反 III(B)`, `Violates III(B)`]], 1, `倉庫工人的話並不重大。`, `The worker's remark isn't material.`],
    [`Cleo 的沽售：`, `Cleo's sale:`, [[`違反 II(B)，因為股價受影響`, `Violates II(B), as the price moved`], [`違反 VI(B)`, `Violates VI(B)`], [`不違反 II(B)`, `Doesn't violate II(B)`]], 2, `有正當理由，沒有誤導意圖。`, `There is a legitimate reason and no intent to mislead.`],
    [`Drew 的帖文是：`, `Drew's post is:`, [[`資料為本的操縱`, `Information-based manipulation`], [`交易為本的操縱`, `Transaction-based manipulation`], [`合法的個人意見`, `A legitimate personal opinion`]], 0, `散播沒有根據的消息以圖利。`, `He spreads groundless news to profit.`]
  ]
});
IF.addCase('l2et4', {
  title: [`Fairhaven 的客戶`, `Fairhaven's clients`],
  v: [
    ['p', `Fairhaven 資產管理的 Noor Aziz 處理以下事情：`, `Noor Aziz of Fairhaven Asset Management deals with the following:`],
    ['ul', [`公司獲配 6 萬股熱門新股，十二個適合帳戶合共要求 15 萬股。Noor 按每個帳戶訂單的 40% 分配，並剔除自己有實益權益的家庭信託。`, `一名保守型客戶要求以 2% 的資金買入一隻投機股。Noor 說明股票不符 IPS，討論影響輕微後按指示執行，並作紀錄。`, `Fairhaven 用客戶佣金支付研究數據庫，亦支付員工參加市場推廣課程。`, `她在介紹會展示「平衡型綜合組合」回報，包括所有同類帳戶（連已結束的），並表示可索取詳細資料。Fairhaven 沒有採用 GIPS。`], [`The firm gets 60,000 shares of a hot new issue; twelve suitable accounts had asked for 150,000. Noor gives each 40% of its order and leaves out a family trust in which she has a beneficial interest.`, `A conservative client wants to put 2% of their money in a speculative stock. Noor explains that it doesn't fit the IPS, discusses the minor effect, carries out the order and records it.`, `Fairhaven pays with client commissions for a research database, and also for staff to attend a marketing course.`, `At a presentation she shows the return of a balanced composite holding all similar accounts, closed ones included, and says details are available. Fairhaven doesn't claim GIPS compliance.`]]
  ],
  qs: [
    [`新股分配：`, `The new issue allocation:`, [[`違反 III(B)，家庭信託應獲分配`, `Violates III(B): the trust should share`], [`違反 III(B)，應平均分配`, `Violates III(B): shares should be equal`], [`符合 III(B)`, `Complies with III(B)`]], 2, `按比例分配，並剔除有實益權益的戶口。`, `It is pro rata and leaves out a beneficial account.`],
    [`投機股交易：`, `The speculative trade:`, [[`可以接受`, `Is acceptable`], [`違反 III(C)，必須拒絕`, `Violates III(C): she must refuse`], [`違反 III(C)，必須先更新 IPS`, `Violates III(C): the IPS must change first`]], 0, `影響輕微，已說明、討論並記錄。`, `The effect is minor and was explained, discussed and recorded.`],
    [`佣金的使用：`, `The use of commissions:`, [[`兩項都合規`, `Both uses are fine`], [`推廣課程違反 III(A)`, `The marketing course violates III(A)`], [`數據庫違反 III(A)`, `The database violates III(A)`]], 1, `推廣課程不能協助客戶投資決策。`, `A marketing course doesn't aid clients' investment decisions.`],
    [`業績陳述：`, `The performance presentation:`, [[`違反 III(D)，因為沒有採用 GIPS`, `Violates III(D) for not using GIPS`], [`違反 III(D)，因為包括已結束帳戶`, `Violates III(D) for including closed accounts`], [`符合 III(D)`, `Complies with III(D)`]], 2, `完整、公平；GIPS 是建議而非必須。`, `It is fair and complete; GIPS is advised, not required.`]
  ]
});
IF.addCase('l2et5', {
  title: [`離開 Granite`, `Leaving Granite`],
  v: [
    ['p', `Kian 在 Granite 資本任職十年，計劃與朋友創業。他在週末註冊新公司並試用軟件；辭職前，他告訴兩名同事自己的計劃，並邀請他們在他離職後面談。他沒有帶走任何檔案。離職後，他從網上公開名錄找到舊客戶的電話並致電。他並無簽署競業或不招攬協議。`, `Kian, ten years at Granite Capital, plans a firm with a friend. At weekends he registers it and tests software. Before resigning he tells two colleagues of his plans and invites them to talk after he has left. He takes no files. After leaving he finds former clients' numbers in a public online directory and calls them. He signed no non-compete or non-solicit agreement.`],
    ['p', `主管 Mira 接任後發現，Granite 的合規手冊十年沒有更新，管理層拒絕撥款改善。她口頭表示擔心後，接受了主管職務。同月，客戶主動向分析員 Joss 提出，如組合跑贏目標便送他一輛摩托車；Joss 即日以電郵通知 Granite，並在收到書面同意後才答應。`, `Mira takes over as supervisor and finds that the compliance manual hasn't been updated in ten years; management won't pay to fix it. She voices concern and then accepts the role. That month a client offers analyst Joss a motorcycle if the portfolio beats its target. Joss emails Granite the same day and accepts only after written consent.`]
  ],
  qs: [
    [`Kian 週末的準備工作：`, `Kian's weekend preparations:`, [[`違反 IV(A)`, `Violate IV(A)`], [`不違反 IV(A)`, `Don't violate IV(A)`], [`違反 IV(B)`, `Violate IV(B)`]], 1, `私人時間準備，不影響現職。`, `They were done in his own time and didn't interfere with the job.`],
    [`Kian 離職後聯絡舊客戶：`, `Kian's calls to former clients:`, [[`可以接受`, `Are acceptable`], [`違反 IV(A)`, `Violate IV(A)`], [`違反 III(E)`, `Violate III(E)`]], 0, `使用公開資料，亦無協議限制。`, `He used public sources and no agreement restricts him.`],
    [`Mira 應該：`, `Mira should have:`, [[`接受職務，因為已表達關注`, `Accepted, having voiced her concern`], [`把責任轉交下屬`, `Passed the duty to a subordinate`], [`書面拒絕職務，直至有足夠制度`, `Declined in writing until it was fixed`]], 2, `IV(C)。`, `This follows IV(C).`],
    [`Joss 的做法：`, `Joss's conduct:`, [[`違反 IV(B)`, `Violates IV(B)`], [`符合 IV(B)`, `Complies with IV(B)`], [`違反 VI(C)`, `Violates VI(C)`]], 1, `事先取得書面同意。`, `Written consent came first.`]
  ]
});
IF.addCase('l2et6', {
  title: [`Solstice 的投資流程`, `Solstice's process`],
  v: [
    ['p', `Solstice 投資的 Emre 為客戶選股：`, `Emre selects stocks for clients at Solstice Investments:`],
    ['ul', [`他依賴公司審核名單上的外間研究供應商，該名單每年覆核。`, `他使用同事設計的違約模型，承認「不清楚它怎樣處理經濟衰退」。`, `基金由每季調整改為每日調整，他在下一份年報才披露。`, `報告寫：「我們預期股價會在一年內達到 60 元，主要假設是毛利率維持 40%；如原料價格上升，目標價會下調。」`, `他把支持建議的試算表保存五年後銷毀；當地法規要求保存五年。`], [`He relies on outside research vendors from the firm's approved list, which is reviewed yearly.`, `He uses a colleague's default model and admits he "isn't sure how it treats recessions".`, `The fund moves from quarterly to daily rebalancing, which he discloses only in the next annual report.`, `A report says: "We expect the shares to reach $60 within a year, chiefly assuming a 40% gross margin; higher input costs would lower our target."`, `He destroys the spreadsheets behind a recommendation after five years; local regulation requires five years.`]]
  ],
  qs: [
    [`依賴審核名單：`, `Relying on the approved list:`, [[`違反 V(A)`, `Violates V(A)`], [`符合 V(A)`, `Complies with V(A)`], [`違反 I(C)`, `Violates I(C)`]], 1, `可以依賴公司合理的審核程序。`, `One may rely on a sound vetting process.`],
    [`使用違約模型：`, `Use of the default model:`, [[`違反 V(A)`, `Violates V(A)`], [`合規，因為由同事設計`, `Is fine, as a colleague built it`], [`只要結果準確便合規`, `Is fine if its results prove right`]], 0, `必須了解重大假設和限制。`, `He must understand its key assumptions and limits.`],
    [`改變調整頻率的披露：`, `Disclosure of the rebalancing change:`, [[`足夠，因為已在年報披露`, `Is enough, being in the annual report`], [`不需要，因為屬內部事務`, `Isn't needed, as an internal matter`], [`太遲，違反 V(B)`, `Is too late and violates V(B)`]], 2, `重大流程改變要及時披露。`, `Material changes to the process must be reported promptly.`],
    [`有關報告字句和銷毀紀錄：`, `On the report's wording and the destroyed records:`, [[`兩者都不違規`, `Neither is a violation`], [`字句違反 V(B)`, `The wording violates V(B)`], [`銷毀違反 V(C)`, `The destruction violates V(C)`]], 0, `字句清楚表明是預期和假設；紀錄已符合法規要求，七年只是沒有規定時的建議。`, `The wording is plainly an estimate with assumptions; the records met regulation, and seven years is only advised where no rule exists.`]
  ]
});
IF.addCase('l2et7', {
  title: [`衝突處處`, `Conflicts everywhere`],
  v: [
    ['p', `Delta 財富的顧問 Rosa 和分析員 Sam：`, `Rosa is an adviser and Sam an analyst at Delta Wealth:`],
    ['ul', [`Rosa 向客戶推薦某律師。她在首次會面、客戶簽約之前，書面說明每次轉介可得 200 元。`, `Sam 的妻子持有 Kestrel 公司 1.5 萬元股票。他在 Kestrel 報告末頁以小字寫上「分析員或相關人士或會持有本文提及的證券」。`, `Delta 在星期一早上發出 Kestrel 買入報告。Sam 在星期一下午，按公司政策獲事前批准後，為自己買入。公司政策規定報告發出後 48 小時內員工不可買賣。`, `Rosa 的弟弟是 Delta 的付費客戶，她把他的訂單與其他客戶一起合併執行。`], [`Rosa recommends a lawyer to clients. At the first meeting, before anything is signed, she states in writing that she gets $200 a referral.`, `Sam's wife owns $15,000 of Kestrel shares. On the last page of his Kestrel report, small print says "the analyst or related persons may hold securities mentioned".`, `Delta releases the Kestrel buy report on Monday morning. On Monday afternoon Sam buys for himself after obtaining pre-clearance. Firm policy bans staff trades for 48 hours after a report.`, `Rosa's brother is a paying Delta client, and she includes his order in the block with other clients.`]]
  ],
  qs: [
    [`Rosa 的轉介安排：`, `Rosa's referral arrangement:`, [[`違反 VI(C)`, `Violates VI(C) on referrals`], [`違反 I(B)`, `Violates I(B) on gifts`], [`就客戶披露而言合規`, `Meets the client disclosure rule`]], 2, `已在訂約前披露性質和金額（亦應告知僱主）。`, `Nature and amount were disclosed before agreement (the employer should know too).`],
    [`Sam 的披露：`, `Sam's disclosure:`, [[`不足夠，違反 VI(A)`, `Is inadequate and violates VI(A)`], [`足夠，因為已寫在報告中`, `Is adequate, being in the report`], [`不需要，因為金額不大`, `Isn't needed, as the sum is small`]], 0, `不顯眼，亦含糊。`, `It is neither prominent nor specific.`],
    [`Sam 的個人買入：`, `Sam's personal purchase:`, [[`合規，因為已獲批准`, `Is fine, having been cleared`], [`違反公司政策和 VI(B)`, `Breaches firm policy and VI(B)`], [`違反 II(A)`, `Violates II(A)`]], 1, `在禁止交易期內買入，客戶未必有足夠時間行動。`, `He bought in the blackout period, before clients had fair time to act.`],
    [`Rosa 弟弟的訂單：`, `The order for Rosa's brother:`, [[`應排在所有客戶之後`, `Should follow all other clients`], [`應視為個人交易`, `Should count as a personal trade`], [`處理正確`, `Was handled correctly`]], 2, `付費客戶應獲同等對待。`, `A paying client deserves equal treatment.`]
  ]
});
IF.addCase('l2et8', {
  title: [`考生和持有人`, `Candidates and charterholders`],
  v: [
    ['p', `以下是四位人士的說法：`, `Four people make these statements:`],
    ['ul', [`Ivy（已報名 Level III）在履歷寫：「CFA 課程 Level III 考生。」`, `Marcus, CFA 在網誌寫：「我認為 CFA Institute 的新課程過分著重私募市場，這是錯誤決定。」`, `Tess 考完 Level II 後在群組寫：「大家放心，今次完全沒有考養老金會計。」`, `Glen 的公司網頁：「由於我們的團隊全部持有 CFA 名銜，客戶可期望較高的長期回報。」`], [`Ivy, registered for Level III, writes in her CV: "Level III candidate in the CFA Program."`, `Marcus, CFA, blogs: "I think the new curriculum's stress on private markets is a mistake by CFA Institute."`, `After sitting Level II, Tess tells a chat group: "Relax, there was nothing at all on pension accounting."`, `Glen's firm's website says: "Because our whole team holds the CFA charter, clients can expect higher long-run returns."`]]
  ],
  qs: [
    [`Ivy 的履歷：`, `Ivy's CV:`, [[`違反 VII(B)`, `Violates VII(B)`], [`符合 VII(B)`, `Complies with VII(B)`], [`違反 VII(A)`, `Violates VII(A)`]], 1, `她已報名，屬考生。`, `She is registered and so is a candidate.`],
    [`Marcus 的網誌：`, `Marcus's blog:`, [[`不違反準則`, `Violates nothing`], [`違反 VII(A)`, `Violates VII(A)`], [`違反 VII(B)`, `Violates VII(B)`]], 0, `可以對機構表達不同意見。`, `Members may disagree with the organisation.`],
    [`Tess 的訊息：`, `Tess's message:`, [[`可以，因為沒有透露試題`, `Is fine, as no question is revealed`], [`可以，因為考試已結束`, `Is fine, as the exam is over`], [`違反 VII(A)`, `Violates VII(A)`]], 2, `沒有考的主題亦屬機密。`, `Topics not tested are confidential too.`],
    [`Glen 公司的網頁：`, `Glen's website:`, [[`違反 VII(B)`, `Violates VII(B)`], [`可以，如全隊確實持有名銜`, `Is fine if all do hold charters`], [`只違反 III(D)`, `Violates only III(D)`]], 0, `暗示名銜帶來較高回報。`, `It implies that the charter brings higher returns.`]
  ]
});
IF.addCase('l2et9', {
  title: [`Harbour 基金的一個月`, `A month at Harbour Fund`],
  v: [
    ['p', `Harbour 基金的投資總監 Vera Lindqvist 主管五名經理。本月發生以下事情：`, `Vera Lindqvist, chief investment officer of Harbour Fund, supervises five managers. This month:`],
    ['ul', [`經理 Ola 按公開財報和自己走訪店舖的觀察，斷定 Brisk 公司盈利將遜預期，並沽出客戶持股。`, `經理 Pim 把一份大學論文的估值方法用於報告，在註腳註明作者和出處。`, `經理 Quinn 上月為自己買入 Dune 股票，三日後才為客戶買入同一股票。Vera 發現後口頭警告，沒有再做其他事。Harbour 有個人交易政策，但 Vera 從未查閱交易紀錄。`, `基金說明書列明投資「投資級債券」。經理 Remy 因看好前景，買入 15% 高收益債券，並計劃在表現良好後才告訴投資者。`], [`Manager Ola concludes from public accounts and her own store visits that Brisk will miss earnings, and sells clients' shares.`, `Manager Pim uses a valuation method from a university paper in a report, with a footnote giving author and source.`, `Manager Quinn bought Dune shares for himself last month, three days before buying them for clients. On finding out, Vera gives a verbal warning and does nothing else. Harbour has a personal trading policy, but Vera has never looked at the trading records.`, `The prospectus says the fund buys "investment-grade bonds". Manager Remy, optimistic, puts 15% in high-yield bonds and plans to tell investors once they have done well.`]]
  ],
  qs: [
    [`哪兩位經理的行為合規？`, `Which two managers' actions comply?`, [[`Ola 和 Pim`, `Ola and Pim`], [`Pim 和 Quinn`, `Pim and Quinn`], [`Ola 和 Remy`, `Ola and Remy`]], 0, `拼圖理論；已註明來源。`, `One is a mosaic; the other cites its source.`],
    [`Quinn 最直接違反：`, `Quinn most directly violates:`, [[`準則 III(E)`, `Standard III(E)`], [`準則 VI(B)`, `Standard VI(B)`], [`準則 II(B)`, `Standard II(B)`]], 1, `個人交易先於客戶。`, `He put personal trades ahead of clients'.`],
    [`Vera 作為主管：`, `As supervisor, Vera:`, [[`合規，因為公司已有政策`, `Complies, as a policy exists`], [`合規，因為已發出警告`, `Complies, having given a warning`], [`違反 IV(C)`, `Violates IV(C)`]], 2, `沒有監察，發現後亦沒有充分跟進。`, `She neither monitored nor followed up properly.`],
    [`Remy 的買入：`, `Remy's purchases:`, [[`違反 III(C) 和 V(B)`, `Violate III(C), and V(B) for late disclosure`], [`如果最終獲利，便不算違規`, `Are no violation if they make money`], [`只需在年報披露，便算合規`, `Are fine if put in the annual report`]], 0, `基金經理要按所述策略投資，改變須事先或及時通知。`, `Fund managers must follow the stated mandate and tell investors of changes promptly.`]
  ]
});
