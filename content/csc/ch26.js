/* CSC · Section 8 · Chapter 26 — Working with the retail client (original content) */
IF.addModule({
  id: 'ch26',
  intro: [
    `服務零售客戶不只是挑選投資，而是要了解客戶整體的財務狀況、目標和行為，並在人生不同階段持續提供合適的建議。本章介紹財務規劃的方法和範疇、影響投資決定的行為偏差，以及怎樣保護年長和容易受損的客戶。`,
    `Serving retail clients is about more than picking investments: it means understanding the client's whole financial picture, goals and behaviour, and giving suitable advice through each stage of life. This chapter covers the financial planning approach and its areas, the behavioural biases that shape investment decisions, and how to protect older and vulnerable clients.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`財務規劃的方法`, `The financial planning approach`],
      blocks: [
        ['ol', [`建立關係：說明服務範圍、收費和雙方的責任。`,
                `收集資料：客戶的收入、資產、負債、保險、稅務、家庭狀況、目標和風險狀況（KYC）。`,
                `分析和評估：找出客戶的財務強項、弱點和缺口。`,
                `提出建議：以書面列出建議和理由，包括其他可行的選擇。`,
                `落實：客戶同意後執行，例如開立戶口、調整保險或供款計劃。`,
                `監察和檢討：定期檢討，並在客戶生活或市場出現重大變化時更新。`],
               [`Establish the relationship: explain the scope of services, fees and each side's responsibilities.`,
                `Gather information: income, assets, debts, insurance, taxes, family situation, goals and risk profile (KYC).`,
                `Analyse and evaluate: identify strengths, weaknesses and gaps.`,
                `Make recommendations: set them out in writing with reasons and alternatives.`,
                `Implement: once the client agrees, act on them, such as opening accounts or changing insurance or savings plans.`,
                `Monitor and review: review regularly and update after major changes in the client's life or the markets.`]],
        ['h3', `規劃的範疇`, `Areas of planning`],
        ['tbl', {
          head: [[`範疇`, `Area`], [`例子`, `Examples`]],
          rows: [
            [[`現金和債務管理`, `Cash and debt management`], [`預算、緊急儲備（例如三至六個月的開支）、先償還高息的信用卡債務`, `Budgeting, an emergency fund (say three to six months of expenses), paying off high-interest card debt first`]],
            [[`風險管理和保險`, `Risk management and insurance`], [`人壽、傷殘、危疾和長期護理保險，保障家人和收入`, `Life, disability, critical illness and long-term care cover to protect family and income`]],
            [[`退休規劃`, `Retirement planning`], [`估計退休開支，結合 CPP（魁北克是 QPP）、OAS、僱主退休金和個人儲蓄`, `Estimating retirement spending and combining CPP (QPP in Quebec), OAS, employer pensions and personal savings`]],
            [[`稅務規劃`, `Tax planning`], [`登記計劃、資產擺放、收入分攤（第 24 章）`, `Registered plans, asset location, income splitting (Chapter 24)`]],
            [[`教育儲蓄`, `Education savings`], [`RESP 和政府資助`, `RESPs and government grants`]],
            [[`遺產規劃`, `Estate planning`], [`遺囑、授權書、受益人指定、遺產稅務和信託`, `Wills, powers of attorney, beneficiary designations, estate taxes and trusts`]]
          ]
        }],
        ['ex', `例子：同一位客戶在不同階段的重點`, `Example: one client's priorities over time`,
              `阿傑 27 歲剛開始工作時，重點是建立緊急儲備、償還學生貸款，並開始用 TFSA 和 FHSA 為置業儲蓄。38 歲結婚生子後，重點轉為人壽和傷殘保險、RESP 和平衡按揭與退休儲蓄。55 歲時，他要估計退休所需、檢討資產配置的風險，並開始考慮何時領取 CPP。每個階段都要更新 KYC，而不是沿用多年前的資料。`,
              `At 27, just starting work, Kit's priorities were an emergency fund, paying off student loans and saving for a home in a TFSA and FHSA. At 38, married with a child, the focus moved to life and disability insurance, an RESP and balancing the mortgage with retirement savings. At 55 he needs to estimate what retirement will cost, review the risk in his asset mix and think about when to start CPP. Each stage calls for an updated KYC, not information from years ago.`]
      ]
    },
    {
      id: 'l2',
      title: [`行為金融學`, `Behavioural finance`],
      blocks: [
        ['p', `傳統的金融理論假設投資者是理性的，但實際上投資者常受心理偏差影響，作出損害自己利益的決定。了解這些偏差，可以幫助顧問設計更有紀律的投資程序，並在市況波動時協助客戶。`,
              `Traditional finance assumes investors are rational, but in practice psychological biases often lead them to decisions against their own interest. Knowing these biases helps advisors build more disciplined processes and support clients when markets swing.`],
        ['ul', [`<b>過度自信</b>：高估自己的知識和預測能力，導致交易過多、分散不足。`,
                `<b>損失厭惡</b>：損失帶來的痛苦大於同等收益帶來的快樂，令投資者不願意止蝕，甚至為了避免確認虧損而承擔更大的風險。`,
                `<b>處置效應</b>：太早賣出上升的股票、太遲賣出下跌的股票。`,
                `<b>錨定效應</b>：過分依賴某個參考數字，例如買入價或過往的高位。`,
                `<b>從眾心理</b>：跟隨大眾追捧熱門資產，在高位買入、在恐慌時賣出。`,
                `<b>近因偏差</b>：過分重視最近發生的事，以為最近的趨勢會持續。`,
                `<b>心理賬戶</b>：把金錢分成不同「賬戶」對待，例如把退稅或獎金視為可以隨便花的「意外之財」。`,
                `<b>本土偏好</b>：過度集中投資於本國市場；對加拿大投資者來說，往往是集中於銀行、能源和原材料股。`],
               [`<b>Overconfidence</b>: overrating one's knowledge and forecasting skill, leading to too much trading and too little diversification.`,
                `<b>Loss aversion</b>: losses hurt more than equal gains please, so investors resist cutting losses and may even take more risk to avoid realizing them.`,
                `<b>Disposition effect</b>: selling winners too early and holding losers too long.`,
                `<b>Anchoring</b>: leaning too heavily on a reference number, such as the purchase price or a past high.`,
                `<b>Herding</b>: following the crowd into popular assets, buying high and selling in panics.`,
                `<b>Recency bias</b>: giving too much weight to recent events and assuming recent trends will continue.`,
                `<b>Mental accounting</b>: treating money differently depending on its "account", such as seeing a tax refund or bonus as free spending money.`,
                `<b>Home bias</b>: concentrating too much in the domestic market; for Canadian investors, often banks, energy and materials.`]],
        ['w', 'sort', {
          title: [`這位客戶受哪一種偏差影響？`, `Which bias is at work?`],
          cats: [[`損失厭惡`, `Loss aversion`], [`錨定效應`, `Anchoring`], [`從眾心理`, `Herding`], [`過度自信`, `Overconfidence`]],
          items: [
            { t: [`「這隻股票我 80 元買的，回到 80 元才賣。」（現價 52 元）`, `"I paid $80, so I'll sell when it's back to $80." (It trades at $52.)`], c: 1, x: [`以買入價作參考，而不是重新評估公司今天的價值。`, `Fixing on the purchase price rather than re-evaluating the company today.`] },
            { t: [`「身邊人人都在買這隻 AI 股，我也要買。」`, `"Everyone I know is buying this AI stock, so I want in too."`], c: 2, x: [`因為大家都在買而買入，屬從眾心理。`, `Buying because others are buying is herding.`] },
            { t: [`「我研究過，肯定比大市更會揀股，所以全部資金放在三隻股票。」`, `"I've done my research and I'm sure I pick better than the market, so it's all in three stocks."`], c: 3, x: [`高估自己的能力，導致集中投資。`, `Overrating one's skill and concentrating as a result.`] },
            { t: [`「賣出就等於承認虧損，我寧願繼續持有，甚至再多買一些。」`, `"Selling means admitting the loss; I'd rather hold on, or even buy more."`], c: 0, x: [`為避免確認虧損而不肯止蝕，屬損失厭惡。`, `Refusing to realize a loss is loss aversion.`] }
          ]
        }],
        ['key', `顧問可以用有紀律的程序減少偏差的影響：書面的投資政策書和目標資產配置、定期重新平衡、預先講解可能出現的跌幅，以及在市況大跌時把討論拉回客戶的長期目標。`,
                `Advisors can limit the damage from biases with disciplined processes: a written IPS and target mix, regular rebalancing, discussing possible declines in advance, and bringing the conversation back to long-term goals when markets fall sharply.`]
      ]
    },
    {
      id: 'l3',
      title: [`年長和容易受損的客戶`, `Older and vulnerable clients`],
      blocks: [
        ['p', `年長客戶在加拿大的投資者中佔很大比例，他們可能面對認知能力下降、健康問題和財務剝削（往往來自家人、照顧者或「新朋友」）的風險。自 2021 年 12 月 31 日起，證券規則（NI 31-103）加入了兩項保障：`,
              `Older clients make up a large share of Canadian investors and may face declining cognitive ability, health problems and financial exploitation, often by family members, caregivers or "new friends". Since December 31, 2021, securities rules (NI 31-103) have included two protections:`],
        ['ul', [`<b>信任聯絡人</b>（trusted contact person，TCP）：開戶和更新資料時，公司要採取合理步驟取得客戶指定的信任聯絡人的姓名和聯絡資料，並取得客戶同意，在懷疑客戶受到財務剝削、出現認知能力問題，或需要確認客戶的聯絡資料或授權人身份時聯絡他。信任聯絡人<b>不可以</b>代客戶作任何決定或發出交易指示。`,
                `<b>暫時凍結</b>（temporary hold）：如果公司有合理理由相信客戶正受到財務剝削，或客戶沒有能力作財務決定，可以暫時凍結某項交易或提款。公司要記錄理由，盡快通知客戶，並在之後每 30 天內檢討，決定撤銷或繼續凍結並再通知客戶。`],
               [`<b>Trusted contact person (TCP)</b>: when opening and updating accounts, firms must take reasonable steps to obtain the name and contact details of a person the client names, with consent to contact that person about suspected financial exploitation, concerns about mental capacity, or to confirm the client's contact details or the identity of a legal representative. A TCP <b>cannot</b> make decisions or give trading instructions for the client.`,
                `<b>Temporary hold</b>: if the firm reasonably believes a client is being financially exploited, or lacks the capacity to make financial decisions, it may temporarily hold a particular transaction or withdrawal. It must document why, notify the client promptly, and review the hold within 30 days and every 30 days after, either revoking it or continuing and notifying the client again.`]],
        ['h3', `財務剝削的警號`, `Warning signs of financial exploitation`],
        ['ul', [`客戶突然要求大額提款或轉賬，與過往的習慣不符，並說不清用途。`,
                `一位新出現的「朋友」、照顧者或親戚陪同客戶，代客戶回答問題，或不讓顧問與客戶單獨談話。`,
                `客戶顯得混亂、焦慮或害怕，對戶口的情況記憶模糊。`,
                `授權書的持有人作出明顯不符合客戶利益的交易。`],
               [`Sudden requests for large withdrawals or transfers out of keeping with past habits, with no clear purpose.`,
                `A new "friend", caregiver or relative who comes along, answers for the client or keeps the advisor from speaking to the client alone.`,
                `A client who seems confused, anxious or afraid, with a hazy memory of the account.`,
                `An attorney under a power of attorney making trades plainly not in the client's interest.`]],
        ['w', 'steps', {
          scenario: [`陳太 81 歲，丈夫去年過身。她一向只提取 RRIF 的最低金額，今天卻來電要求提取 120,000 元，電匯到她最近在網上認識、說要與她「一起投資」的男士的海外戶口。她說話時顯得猶豫，又說「他說要快，否則機會就沒有了」。`,
                     `Mrs. Chan, 81, lost her husband last year. She has only ever taken her RRIF minimum, but today she calls asking to withdraw $120,000 and wire it to the overseas account of a man she recently met online who says they will "invest together". She sounds hesitant and adds, "He says it has to be quick or the chance is gone."`],
          steps: [
            { title: [`第一步`, `First step`], q: [`顧問最適當的第一步是：`, `The advisor's best first step is to:`], opts: [
              { t: [`與陳太單獨詳談，了解提款的原因，並以淺白的方式指出這種情況常見於網上騙案`, `Talk with Mrs. Chan alone to understand the reason, and explain plainly that this pattern is common in online scams`], ok: true, fb: [`對。先了解情況並坦白說出顧慮，同時留意她的理解和決定能力。`, `Right. Understand the situation and voice the concern openly, while watching her understanding and capacity.`] },
              { t: [`立即執行，因為這是她自己的錢`, `Process it at once, since it is her money`], ok: false, fb: [`客戶有權動用自己的資金，但這裏有明顯的財務剝削警號，顧問不應只是照做。`, `Clients may use their money, but there are clear exploitation warning signs here; the advisor should not simply comply.`] },
              { t: [`直接致電那位男士，查問他的投資計劃`, `Call the man directly to ask about his investment plan`], ok: false, fb: [`他不是客戶，亦可能是騙徒；顧問不應向他透露任何客戶資料。`, `He is not the client and may be a fraudster; the advisor must not share any client information with him.`] }
            ] },
            { title: [`如果她堅持`, `If she insists`], q: [`陳太仍然堅持要即日電匯，顧問最適當的做法是：`, `Mrs. Chan still insists on a same-day wire. The best course is to:`], opts: [
              { t: [`按公司程序上報合規部，考慮聯絡她的信任聯絡人，並在有合理理由時暫時凍結這筆提款，同時記錄理由及通知她`, `Escalate under firm procedures, consider contacting her trusted contact person, and if there are reasonable grounds place a temporary hold, documenting why and notifying her`], ok: true, fb: [`對。這正是信任聯絡人和暫時凍結規則的用途，凍結後要按規定通知和定期檢討。`, `Right. This is what the TCP and temporary hold rules are for; after a hold, notify her and review it as required.`] },
              { t: [`請信任聯絡人代她決定是否提款`, `Ask her trusted contact person to decide for her`], ok: false, fb: [`信任聯絡人不可以代客戶作決定或發出指示。`, `A trusted contact person cannot make decisions or give instructions for the client.`] },
              { t: [`拒絕再為她服務，並關閉戶口`, `Stop serving her and close the account`], ok: false, fb: [`關閉戶口不能保護她，反而可能令資金更快流失。`, `Closing the account does not protect her and may speed the money's loss.`] }
            ] }
          ],
          end: [`保護年長客戶要在尊重他們的自主權和防止財務剝削之間取得平衡；信任聯絡人和暫時凍結是重要的工具，但要按程序使用並妥善記錄。`, `Protecting older clients means balancing their autonomy against the risk of exploitation; TCPs and temporary holds are key tools, to be used by the book and well documented.`]
        }]
      ]
    }
  ],
  quiz: [
    [`財務規劃程序的第一步是：`, `The first step in the financial planning process is to:`,
      [[`立即向客戶提出投資建議`, `Make investment recommendations right away`], [`建立關係，說明服務和收費`, `Establish the relationship, explaining scope and fees`], [`替客戶落實第一批交易`, `Carry out the client's first trades`], [`評估客戶現有組合的表現`, `Evaluate the client's current portfolio returns`]], 1,
      `程序由建立關係開始，說明服務、收費和雙方責任，然後才收集資料、分析和提出建議。`,
      `The process begins by establishing the relationship, explaining services, fees and responsibilities, before gathering information, analysing and recommending.`],
    [`一位客戶有大額信用卡欠款，年利率 21%，同時有一筆預期回報 6% 的投資。從財務規劃的角度，一般會建議：`, `A client carries a large credit card balance at 21% and holds an investment expected to return 6%. Financial planning would usually suggest:`,
      [[`保留投資，只付最低還款額`, `Keep the investment and pay the minimum`], [`優先償還高息的信用卡債務`, `Pay off the high-interest card debt first`], [`再借錢增加投資`, `Borrow more to invest`], [`把投資轉為現金存款，保留欠款`, `Move the investment to cash and keep the debt`]], 1,
      `償還 21% 的債務相當於取得 21% 的無風險回報，遠高於投資預期的 6%。`,
      `Paying off 21% debt is like earning a risk-free 21%, far more than the 6% the investment is expected to make.`],
    [`一位投資者堅持要等股價回到買入價才賣出，而不重新評估公司的前景。這是哪一種偏差？`, `An investor insists on waiting for a stock to return to his purchase price before selling, without reassessing the company. Which bias is this?`,
      [[`錨定效應`, `Anchoring`], [`從眾心理`, `Herding`], [`本土偏好`, `Home bias`], [`近因偏差`, `Recency bias`]], 0,
      `以買入價作參考點，屬錨定效應，往往亦與損失厭惡和處置效應有關。`,
      `Fixing on the purchase price is anchoring, often tied to loss aversion and the disposition effect.`],
    [`「處置效應」是指投資者傾向：`, `The "disposition effect" is the tendency to:`,
      [[`太早賣出贏家、太遲賣出輸家`, `Sell winners early and keep losers too long`], [`只把資金投資於本國的市場`, `Put money only into the home market`], [`跟隨大眾一窩蜂買入熱門股`, `Follow the crowd into the hottest stocks`], [`把每年的獎金視為意外之財`, `Treat each year's bonus as windfall money`]], 0,
      `投資者喜歡鎖定收益、不願意確認虧損，所以太早賣出贏家、太久持有輸家。`,
      `Investors like to lock in gains and avoid realizing losses, so they sell winners early and keep losers too long.`],
    [`信任聯絡人（TCP）可以做以下哪一項？`, `What can a trusted contact person (TCP) do?`,
      [[`代客戶發出交易指示`, `Give trading instructions for the client`], [`在公司懷疑客戶受財務剝削時接受聯絡`, `Be contacted when the firm suspects financial exploitation`], [`代客戶簽署新的開戶文件`, `Sign new account forms for the client`], [`隨時查閱客戶的全部交易紀錄`, `See all the client's transactions at any time`]], 1,
      `信任聯絡人是公司在懷疑財務剝削或認知能力問題時可以聯絡的人，但不可以代客戶作決定或發出指示。`,
      `A TCP is someone the firm can contact about suspected exploitation or capacity concerns, but cannot make decisions or give instructions for the client.`],
    [`公司對懷疑受財務剝削的客戶的提款實施暫時凍結後，要：`, `After placing a temporary hold on a suspected exploitation victim's withdrawal, a firm must:`,
      [[`把客戶的戶口永久凍結`, `Freeze the client's account permanently`], [`記錄理由、通知客戶並定期檢討`, `Document it, notify the client and review it`], [`立即把資金轉到信任聯絡人的戶口`, `Move the money into the trusted contact's account`], [`不必告訴客戶凍結的事`, `Keep the hold secret from the client`]], 1,
      `暫時凍結必須記錄理由、盡快通知客戶，並在 30 天內及之後每 30 天檢討，決定撤銷或繼續。`,
      `A temporary hold must be documented, the client notified promptly, and the hold reviewed within 30 days and every 30 days after.`],
    [`以下哪一項<b>不</b>是財務剝削的常見警號？`, `Which is <b>not</b> a common warning sign of financial exploitation?`,
      [[`突然要求與過往習慣不符的大額提款`, `A sudden large withdrawal out of character`], [`新出現的「朋友」代客戶回答問題`, `A new "friend" answering for the client`], [`客戶按每年的計劃提取 RRIF 最低金額`, `The client taking the planned RRIF minimum`], [`客戶對戶口情況顯得混亂和焦慮`, `The client confused and anxious about the account`]], 2,
      `按既定計劃提取 RRIF 最低金額是正常的行為；其餘三項都是常見的警號。`,
      `Taking the planned RRIF minimum is normal; the other three are common warning signs.`]
  ],
  terms: [
    [`財務規劃`, `Financial planning`, `全面分析客戶財務狀況和目標，並提出和落實建議的程序。`, `A process of analysing a client's finances and goals, then recommending and implementing.`],
    [`緊急儲備`, `Emergency fund`, `為應付失業或意外開支而預留的現金。`, `Cash set aside for job loss or unexpected expenses.`],
    [`遺產規劃`, `Estate planning`, `安排身故或失去能力時資產的分配和管理。`, `Arranging how assets are managed and passed on at death or incapacity.`],
    [`授權書`, `Power of attorney`, `授權他人代為處理財務或個人事務的法律文件。`, `A legal document letting someone act on another's financial or personal affairs.`],
    [`行為金融學`, `Behavioural finance`, `研究心理因素怎樣影響投資決定的學科。`, `The study of how psychology affects investment decisions.`],
    [`過度自信`, `Overconfidence`, `高估自己的知識和預測能力。`, `Overrating one's knowledge and forecasting ability.`],
    [`損失厭惡`, `Loss aversion`, `損失帶來的痛苦大於同等收益帶來的快樂。`, `Feeling losses more strongly than equal gains.`],
    [`錨定效應`, `Anchoring`, `過分依賴某個參考數字作判斷。`, `Relying too heavily on a reference number.`],
    [`從眾心理`, `Herding`, `跟隨大眾的投資行為。`, `Following what others are doing.`],
    [`本土偏好`, `Home bias`, `過度集中投資於本國市場。`, `Over-concentrating in the home market.`],
    [`信任聯絡人`, `Trusted contact person`, `公司在懷疑財務剝削或認知問題時可以聯絡、但不可代客戶決定的人。`, `Someone a firm may contact about suspected exploitation or capacity issues, who cannot decide for the client.`],
    [`暫時凍結`, `Temporary hold`, `公司在懷疑財務剝削或客戶失去能力時暫停某項交易或提款。`, `A firm's pause on a transaction or withdrawal over suspected exploitation or incapacity.`]
  ]
});
