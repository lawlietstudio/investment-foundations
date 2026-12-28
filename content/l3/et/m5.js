/* CFA Level III · Ethics · LM5 — Standard IV: Duties to Employers (original content; the Standards are paraphrased) */
IF.addModule({
  id: 'l3et5',
  intro: [
    `經理轉職、兼職，或升為團隊主管時，責任有甚麼改變？本單元處理忠誠、額外酬勞和監督三部分，重點是離職前後的界線和主管須做的工作。`,
    `What changes when a manager switches firm, takes outside work or becomes head of a team? This module covers loyalty, additional compensation and supervision, with emphasis on leaving a firm and on what supervisors must do.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`忠誠、離職和額外酬勞`, `Loyalty, leaving and extra pay`],
      blocks: [
        ['p', `<b>IV(A) 忠誠</b>：不可令僱主損失你的技能，亦不可洩露機密或造成損害。但當僱主違法或違反準則，客戶和市場利益優先。獨立執業可能與僱主競爭時，須先通知並取得<b>同意</b>。`, `<b>IV(A) Loyalty</b>: don't deprive an employer of your skills, disclose its secrets or cause it harm, though clients and markets come first if the employer acts illegally or unethically. Independent practice that may compete requires notice and <b>consent</b> beforehand.`],
        ['tbl', { head: [[`離職`, `Leaving`], [`可以`, `Allowed`], [`不可以`, `Not allowed`]], rows: [
          [[`離職前`, `Before leaving`], [`找工作、註冊公司、私下準備`, `Job hunting, registering a firm, private preparation`], [`招攬客戶或同事；帶走文件、模型、客戶名單`, `Soliciting clients or colleagues; taking files, models or client lists`]],
          [[`離職後`, `After leaving`], [`使用一般技能和經驗；以公開資料聯絡舊客戶（如沒有合約禁止）`, `Using general skill and experience; contacting former clients through public sources, if no agreement forbids it`], [`使用舊僱主的機密或模型`, `Using the old firm's secrets or models`]]] }],
        ['ex', `例子：帶走模型`, `Example: taking a model`, `Kofi 在公司任內以私人時間開發選股模型，但用了公司數據和電腦。離職時他複製程式碼，並準備在新公司使用。模型屬於舊僱主，帶走須經許可。他可以憑知識在新公司<b>重新建立</b>，並以新資料支持，但不可聲稱以往業績屬於新公司。`, `Kofi built a stock model in his own time but with the firm's data and computers. On leaving he copies the code for use at his new firm. It belongs to the old employer and needs permission. He may <b>rebuild</b> it from knowledge with new support, but can't claim the old record as the new firm's.`],
        ['p', `<b>IV(B) 額外酬勞</b>：接受客戶或第三方給予、可能與僱主利益衝突的報酬，須取得<b>各方書面同意</b>。包括客戶按表現給予的獎金或禮遇。`, `<b>IV(B) Additional compensation</b>: any pay or benefit from clients or others that may conflict with the employer's interest needs <b>written consent from all parties</b>, including performance gifts from clients.`],
        ['key', `準備可以，招攬不可以。經驗可以帶走，文件不可以。`, `You may prepare but not solicit; you may take experience but not files.`]
      ]
    },
    {
      id: 'l2',
      title: [`主管的責任`, `Responsibilities of supervisors`],
      blocks: [
        ['p', `<b>IV(C)</b>：主管須合理努力，確保下屬遵守法律、規例、公司政策和準則。可以<b>委派工作</b>，不可委派<b>責任</b>。人數多時，可透過制度履行。`, `<b>IV(C)</b>: supervisors must make reasonable efforts to ensure that people under them comply with laws, rules, firm policies and the Standards. You may <b>delegate tasks</b>, not <b>responsibility</b>. With many staff, do it through systems.`],
        ['ol', [`確保有足夠、易明的<b>合規制度</b>。`, `培訓和提醒。`, `監察交易、通訊和例外情況。`, `發現違規：<b>即時調查</b>、限制有關活動、加強監督。`, `薪酬和獎勵不鼓勵違規。`], [`Make sure there is an adequate, clear <b>compliance system</b>.`, `Train and remind.`, `Monitor trades, messages and exceptions.`, `On a breach: <b>investigate at once</b>, limit the person's activity and increase supervision.`, `Don't let pay and incentives reward misconduct.`]],
        ['p', `如果公司沒有足夠制度，應<b>書面拒絕</b>接受主管職責，直至制度改善。單靠下屬口頭保證不會再犯，並不足夠。`, `If the system is inadequate, <b>decline the supervisory role in writing</b> until it is fixed. A subordinate's word that it won't happen again isn't enough.`],
        ['w', 'sort', { title: [`有沒有違反準則 IV？`, `Does it breach Standard IV?`], cats: [[`違反`, `Violation`], [`沒有違反`, `No violation`]], items: [
          [[`在職時以晚上時間註冊新公司、租辦公室`, `While employed, registering a new firm and renting an office in the evenings`], 1, [`私下準備，沒有影響工作。`, `It is private preparation that doesn't affect the job.`]],
          [[`辭職前一星期告訴客戶「請等我消息」`, `Telling clients "wait to hear from me" a week before resigning`], 0, [`等同在職時招攬。`, `This amounts to soliciting while employed.`]],
          [[`主管得知下屬搶先交易後，只給口頭警告`, `A supervisor gives only a verbal warning after front-running`], 0, [`沒有調查和加強監督。`, `There was no inquiry or closer supervision.`]],
          [[`離職後在社交平台更新職位，舊客戶主動查詢`, `Updating one's job on social media after leaving, and old clients then ask`], 1, [`一般公告，沒有使用機密。`, `It is a general notice using nothing confidential.`]]] }],
        ['key', `主管要有制度、監察和行動。制度不足就拒絕接任。`, `Supervisors need a system, monitoring and action. If the system is poor, decline the post.`]
      ]
    }
  ],
  quiz: [
    [`離職前，哪項做法可以接受？`, `Which is acceptable before leaving a firm?`, [[`邀請同事一起轉職`, `Inviting colleagues to join you`], [`私下成立新公司`, `Setting up a new firm privately`], [`複製客戶名單`, `Copying the client list`]], 1, `準備工作不影響職責便可。`, `Preparation is fine if duties aren't affected.`],
    [`客戶提出，如回報達 10%，私人送贈獎金給經理。經理應：`, `A client offers the manager a private bonus if returns reach 10%. The manager should:`, [[`取得僱主書面同意`, `Get the employer's written consent`], [`達標後才通知僱主`, `Tell the employer after it is earned`], [`毋須通知，因屬客戶饋贈`, `Say nothing, as it is a gift`]], 0, `事先書面同意。`, `Consent must be in writing beforehand.`],
    [`主管把合規檢查工作交給助理後：`, `A supervisor hands compliance checks to an assistant. The supervisor:`, [[`不再負責`, `Is no longer responsible`], [`只負責重大違規`, `Answers only for major breaches`], [`仍須負責`, `Remains responsible`]], 2, `工作可委派，責任不可。`, `Tasks can be delegated, not responsibility.`],
    [`新主管發現公司沒有合規制度。應：`, `A new supervisor finds no compliance system. The supervisor should:`, [[`書面拒絕職責直至改善`, `Decline in writing until it is fixed`], [`自行承擔並希望沒有問題`, `Accept and hope for the best`], [`只監督表現最差的下屬`, `Watch only the weakest staff`]], 0, `不應在制度不足下接任。`, `The role shouldn't be accepted without adequate systems.`],
    [`經理離職後，可以：`, `After leaving, a manager may:`, [[`使用舊公司的定價模型`, `Use the old firm's pricing model`], [`運用在舊公司學到的技能`, `Use skills learned there`], [`披露舊公司的併購計劃`, `Disclose its merger plans`]], 1, `一般技能屬於個人。`, `General skills belong to the person.`],
    [`得悉下屬可能違規，主管首先應：`, `On learning of a possible breach by a subordinate, a supervisor should first:`, [[`等待年度評核`, `Wait for the annual review`], [`接受其口頭保證`, `Accept a verbal assurance`], [`即時展開調查並限制活動`, `Investigate at once and limit activity`]], 2, `防止再次發生。`, `This keeps it from happening again.`]
  ],
  terms: [
    [`忠誠責任`, `Duty of loyalty`, `不損害僱主利益的責任。`, `The duty not to harm one's employer.`],
    [`招攬`, `Solicitation`, `邀請客戶或同事轉到另一公司。`, `Inviting clients or colleagues to move to another firm.`],
    [`額外酬勞`, `Additional compensation`, `僱主以外人士給予的報酬。`, `Pay or benefits from someone other than the employer.`],
    [`合規制度`, `Compliance system`, `防止和偵測違規的政策和程序。`, `Policies and procedures that prevent and detect violations.`],
    [`僱主財產`, `Employer property`, `在職期間製作的文件、模型和紀錄。`, `Files, models and records created on the job.`]
  ]
});
