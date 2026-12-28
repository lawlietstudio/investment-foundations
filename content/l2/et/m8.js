/* CFA Level II · Ethics · LM8 — Standard VII: Responsibilities as a CFA Institute Member or CFA Candidate (original content; the Standards are paraphrased) */
IF.addModule({
  id: 'l2et8',
  intro: [
    `準則 VII 關乎考試和名銜的公信力：不可作弊或洩露試題，也不可誇大 CFA 的意義。這部分規則具體，題目通常可以直接判斷。`,
    `Standard VII protects the credibility of the exam and the designation: no cheating, no sharing exam content, no overstating what the CFA charter means. The rules are concrete and questions can usually be settled directly.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`參與計劃的行為`, `Conduct as participants`],
      blocks: [
        ['p', `<b>VII(A)</b> 禁止任何損害 CFA Institute 或考試聲譽、誠信、公正和保安的行為，例如作弊、違反考試規則、披露機密考試資料、不當使用與 CFA Institute 的關係謀取私利，以及在專業行為聲明中作假。`, `<b>VII(A)</b> bans conduct that compromises the reputation, integrity, validity or security of CFA Institute or its exams: cheating, breaking exam rules, disclosing confidential exam content, using the association for private gain, and lying on the Professional Conduct Statement.`],
        ['tbl', { head: [[`考試後可以討論嗎？`, `May you discuss it after the exam?`], [``, ``]], rows: [
          [[`「今次考試好難，時間好趕」`, `"It was hard and I was short of time"`], [`可以：一般感受`, `Yes: general impressions`]],
          [[`公開課程大綱內的主題`, `Topics in the public curriculum`], [`可以，但不可說哪些有考`, `Yes, but not which ones were tested`]],
          [[`「有一條問 delta 對沖」`, `"There was a question on delta hedging"`], [`不可以`, `No`]],
          [[`「完全沒有考匯率」`, `"There was nothing on currencies"`], [`不可以：沒有考的亦屬機密`, `No: what wasn't tested is confidential too`]]] }],
        ['p', `會員可以<b>批評</b> CFA Institute 的政策或課程，表達意見並不違規。擔任義工的會員，不可洩露評分、合格標準或試題，亦不可利用職位為自己公司宣傳。`, `Members may <b>criticise</b> CFA Institute policies or the curriculum; expressing an opinion isn't a violation. Volunteers mustn't reveal grading, pass standards or questions, or use the position to promote their own firm.`],
        ['ex', `例子：考試後的討論區`, `Example: the online forum`, `考生 Ravi 在網上寫：「考試比模擬考難，道德部分太長。」另一位考生 Elle 寫：「我那份有兩個題組關於 VaR，你呢？」Ravi 只表達一般感受，前半句沒有問題，但「道德部分太長」透露了內容分佈，已接近界線，最好不說；Elle 明顯違反 VII(A)。`, `Candidate Ravi posts: "Harder than the mock, and the ethics part was too long." Elle posts: "I had two item sets on VaR, did you?" Ravi's first remark is a general impression, but commenting on how much of a topic appeared edges towards exam content and is best left out. Elle clearly violates VII(A).`],
        ['key', `可以談感受，不可以談考了甚麼、沒考甚麼。可以批評機構，不可以洩密。`, `Share feelings, not what was or wasn't tested. You may criticise the organisation but not leak its content.`]
      ]
    },
    {
      id: 'l2',
      title: [`提及 CFA 名銜和個案`, `Referring to the designation, and a case`],
      blocks: [
        ['p', `<b>VII(B)</b>：提及會籍、名銜或考生身分時，不可誇大其意義。要保留名銜，會員須每年提交<b>專業行為聲明</b>並繳交<b>會費</b>；否則不再是活躍會員，不可繼續使用名銜。`, `<b>VII(B)</b>: when referring to membership, the designation or candidacy, don't exaggerate its meaning. To keep using it members must each year file the <b>Professional Conduct Statement</b> and pay <b>dues</b>; if they don't, they may not use it.`],
        ['tbl', { head: [[`可以`, `Allowed`], [`不可以`, `Not allowed`]], rows: [
          [[`陳小明, CFA`, `Jane Doe, CFA`], [`把 CFA 作為公司名稱的一部分`, `CFA as part of a firm's name`]],
          [[`「我是 CFA 課程 Level II 考生」（已報名）`, `"I am a Level II candidate in the CFA Program" (registered)`], [`「CFA Level II」作為名銜；「預計 2027 年 CFA」`, `"CFA Level II" as a title; "CFA, expected 2027"`]],
          [[`「我三級考試都是首次應考合格」（屬實）`, `"I passed all three levels on the first attempt" (if true)`], [`「首次合格，所以我比其他人出色」`, `"I passed first time, so I am better than others"`]],
          [[`「課程加深了我的投資知識」`, `"The program deepened my investment knowledge"`], [`「CFA 持有人的回報較高」`, `"Charterholders earn higher returns"`]]] }],
        ['p', `沒有「部分名銜」：通過 Level I 或 II 不能獲任何名銜。通過 Level II 而未報名 Level III，不再是考生，只可以說「已通過 CFA 課程 Level II」。`, `There is no partial designation: passing Level I or II gives no title. Someone who has passed Level II but hasn't registered for Level III is no longer a candidate and can say only that they passed Level II of the CFA Program.`],
        ['h3', `個案：公司宣傳冊`, `Case: the firm's brochure`],
        ['p', `Crest 投資的宣傳冊寫：「我們的合夥人全部是 CFA 持有人，因此我們的投資表現優於同業。Leo 已於上月通過 Level III，正等待批核工作經驗，現為『CFA（待批）』。Nina, CFA，已兩年沒有繳交會費，但名銜是終身的。」`, `Crest Investments' brochure says: "All our partners are charterholders, which is why we outperform our peers. Leo passed Level III last month and is awaiting approval of his work experience: 'CFA (pending)'. Nina, CFA, hasn't paid dues for two years, but the charter is for life."`],
        ['ul', [`暗示名銜帶來較佳表現：違反 VII(B)。`, `「CFA（待批）」：違反 VII(B)。可以寫「已通過 CFA 課程三級考試」。`, `Nina 不是活躍會員，不可使用名銜，違反 VII(B)；補交會費和聲明後可以恢復。`], [`Implying that charters produce better results violates VII(B).`, `"CFA (pending)" violates VII(B). He may say he has passed all three levels of the CFA Program.`, `Nina isn't an active member and can't use the designation, violating VII(B). She can be reinstated by paying dues and filing the statement.`]],
        ['key', `陳述事實可以，暗示優越不可以。沒有部分名銜，停交會費就不可使用。`, `State facts, not superiority. There is no partial designation, and lapsed dues mean no use of the letters.`]
      ]
    }
  ],
  quiz: [
    [`考試後哪句可以公開說？`, `Which may be said publicly after the exam?`, [[`「有一題考 GARCH」`, `"One question was on GARCH"`], [`「我覺得考試很難」`, `"I found the exam hard"`], [`「今次沒有考貨幣」`, `"Currencies weren't tested"`]], 1, `只是一般感受。`, `It is only a general impression.`],
    [`通過 Level II、尚未報考 Level III 的人，可以怎樣描述？`, `Someone passed Level II and hasn't registered for Level III. They may say:`, [[`「已通過 CFA 課程 Level II」`, `"Passed Level II of the CFA Program"`], [`「CFA Level II 持有人」`, `"CFA Level II holder"`], [`「CFA Level III 考生」`, `"CFA Level III candidate"`]], 0, `屬事實，並無誇大身分。`, `It is a fact and claims no status.`],
    [`會員公開批評 CFA Institute 增加考試費。這：`, `A member publicly criticises CFA Institute for raising exam fees. This:`, [[`違反 VII(A)`, `Violates VII(A)`], [`違反 I(D)`, `Violates I(D)`], [`不違反準則`, `Violates nothing`]], 2, `表達意見並無不可。`, `Expressing an opinion is allowed.`],
    [`哪個用法正確？`, `Which usage is correct?`, [[`「李安，CFA」`, `"Ann Lee, CFA"`], [`「CFA 投資顧問有限公司」`, `"CFA Investment Advisers Ltd"`], [`「李安，CFA（預計明年）」`, `"Ann Lee, CFA (expected next year)"`]], 0, `名銜只可跟在持有人姓名之後。`, `The letters may only follow a charterholder's name.`],
    [`會員停交會費後應：`, `A member who stops paying dues should:`, [[`繼續使用名銜`, `Go on using the designation`], [`停止使用名銜`, `Stop using the designation`], [`重考 Level III`, `Retake Level III`]], 1, `恢復活躍會籍後可再使用。`, `It may be used again once active membership is restored.`],
    [`評卷義工向朋友透露某題的評分準則。這違反：`, `A grading volunteer tells a friend how one question was marked. This violates:`, [[`VII(B)`, `VII(B)`], [`IV(B)`, `IV(B)`], [`VII(A)`, `VII(A)`]], 2, `洩露機密考試資料。`, `It discloses confidential exam information.`],
    [`「我三級都是首次合格，證明我選股能力較高。」這違反：`, `"I passed all levels first time, which proves I pick stocks better." This violates:`, [[`VII(B)`, `VII(B)`], [`VII(A)`, `VII(A)`], [`沒有違反`, `Nothing`]], 0, `把考試成績與投資能力掛鈎。`, `It links exam success to investment ability.`],
    [`考生在鈴聲響後繼續填寫答案，只多花十秒。這：`, `A candidate goes on answering for ten seconds after time is called. This:`, [[`可以接受，因為時間很短`, `Is fine, being so short`], [`違反 VII(A)`, `Violates VII(A)`], [`違反 I(A)，但不屬 VII`, `Violates I(A) but not VII`]], 1, `違反考試規則。`, `It breaks exam rules.`]
  ],
  terms: [
    [`專業行為聲明`, `Professional Conduct Statement`, `會員每年申報有否涉及不當行為的文件。`, `A yearly declaration by members of any conduct matters.`],
    [`考生`, `Candidate`, `已報名應考並獲接受、等待考試或成績的人。`, `Someone registered for an exam and awaiting the sitting or results.`],
    [`活躍會員`, `Active member`, `已交會費並提交聲明的會員。`, `A member who has paid dues and filed the statement.`],
    [`機密考試資料`, `Confidential exam information`, `試題、所考主題、評分和合格標準等未公開內容。`, `Unpublished matters such as questions, topics tested, grading and pass standards.`]
  ]
});
