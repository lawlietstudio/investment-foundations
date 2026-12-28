/* CFA Level II · Ethics · LM5 — Standard IV: Duties to Employers (original content; the Standards are paraphrased) */
IF.addModule({
  id: 'l2et5',
  intro: [
    `你可以離職、可以做兼職，也可以拒絕違規指示，但在職期間不可損害僱主的正當利益。本單元說明離職前後的界線、額外報酬的書面同意，以及主管要做到甚麼才算盡責。`,
    `You may resign, take outside work and refuse improper orders, but while employed you mustn't harm your employer's legitimate interests. This module covers the lines around leaving, written consent for extra pay, and what a supervisor must do to have done enough.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`忠誠和額外報酬`, `Loyalty and extra compensation`],
      blocks: [
        ['p', `<b>IV(A) 忠誠</b>：在職時要為僱主利益行事，不可剝奪僱主享有你的技能，不可洩露機密。但客戶利益和市場誠信<b>先於</b>僱主；為保護客戶或市場而舉報，可以有理由違反僱主指示，但不可為個人利益。`, `<b>IV(A) Loyalty</b>: act for your employer's benefit, don't deprive it of your skills and don't disclose its secrets. But clients and market integrity come <b>before</b> the employer: whistleblowing to protect them can justify going against an employer, though never for personal gain.`],
        ['tbl', { head: [[`離職前`, `Before leaving`], [`可以嗎？`, `Allowed?`]], rows: [
          [[`私人時間註冊新公司、租辦公室`, `Registering a new firm or renting an office in your own time`], [`可以，只要不影響現職`, `Yes, if it doesn't interfere with the job`]],
          [[`離職前遊說現有客戶轉移`, `Asking current clients to move before resigning`], [`不可以`, `No`]],
          [[`帶走客戶名單、模型或研究檔案`, `Taking client lists, models or research files`], [`不可以，除非僱主同意`, `No, unless the employer agrees`]],
          [[`離職後憑記憶或公開資料聯絡舊客戶`, `Contacting former clients afterwards from memory or public sources`], [`可以，如沒有競業或不招攬協議`, `Yes, absent a non-compete or non-solicit agreement`]],
          [[`運用在職時學到的技能和經驗`, `Using skills and experience gained on the job`], [`可以`, `Yes`]]] }],
        ['p', `<b>獨立執業</b>：如果想提供可能與僱主競爭的服務，要先通知僱主，說明服務類型、預計時間和報酬，並取得同意才可開始。獨立承辦人的責任，視乎與客戶的協議。`, `<b>Independent practice</b>: to offer services that could compete with your employer, first tell them the type of service, expected duration and pay, and start only with consent. A contractor's duties depend on the agreement.`],
        ['p', `<b>IV(B) 額外報酬安排</b>：任何可能與僱主利益衝突的禮物、利益或報酬，都要先得<b>各方書面同意</b>（電郵可以）。例子：客戶承諾如組合跑贏目標，會另送度假屋使用權。`, `<b>IV(B) Additional compensation</b>: any gift, benefit or pay that might conflict with your employer's interest needs <b>written consent from all parties</b> beforehand (email counts). An example is a client who promises use of a holiday home if the portfolio beats its target.`],
        ['ex', `例子：禮物還是額外報酬？`, `Example: a gift or extra pay?`, `客戶在年底送來一箱酒，感謝過去服務：屬禮物，按 I(B) 向僱主披露。客戶承諾來年回報超過 10% 便送歐洲旅行：與將來業績掛鈎，屬額外報酬，按 IV(B) 必須事先取得僱主書面同意，因為經理可能會偏重這個帳戶。`, `At year-end a client sends a case of wine for past service: a gift, to be disclosed under I(B). A client promises a European trip if next year's return tops 10%: this depends on future results, so IV(B) requires the employer's prior written consent, because the manager may favour that account.`],
        ['key', `離職前可準備，不可招攬或帶走資料。與將來表現掛鈎的客戶報酬，要事先取得書面同意。`, `Before leaving you may prepare but not solicit or take files. Client rewards for future performance need prior written consent.`]
      ]
    },
    {
      id: 'l2',
      title: [`主管責任和個案`, `Supervision and a case`],
      blocks: [
        ['p', `<b>IV(C) 主管責任</b>：主管要<b>合理努力</b>，確保下屬遵守法律、規則和準則。單有書面政策不足夠，還要有效執行。可以把工作交給他人，但責任不能一併交出。下屬違規，主管不一定違規；關鍵是有沒有足夠程序並切實監察。`, `<b>IV(C) Responsibilities of supervisors</b>: make <b>reasonable efforts</b> to ensure those you supervise comply with laws, rules and the Standards. A written policy isn't enough; it must work. You may delegate tasks but not responsibility. A subordinate's violation isn't automatically yours; the test is whether procedures were adequate and actually monitored.`],
        ['ul', [`如果制度不足，應<b>書面拒絕</b>擔任主管職務，直至公司採用足夠的程序。`, `發現可能違規後，要<b>即時</b>調查、限制有關人士的活動，並採取措施防止重犯。單靠當事人保證「不會再犯」並不足夠。`, `不應以獎勵制度鼓勵不當行為。`], [`If the system is inadequate, <b>decline supervisory duties in writing</b> until the firm adopts proper procedures.`, `On learning of a possible violation, investigate <b>promptly</b>, limit the person's activities and act to prevent a repeat. A promise that it won't happen again isn't enough.`, `Don't design incentives that reward bad conduct.`]],
        ['h3', `個案：離職的團隊`, `Case: a team departs`],
        ['p', `Orla 是研究主管，合規手冊完整，但多年來無人檢查員工交易。分析員 Ben 私下準備開公司：在晚上寫好商業計劃；上班時致電三名客戶，說「很快有新選擇」；離職當日下載自己為公司編寫的估值模型。Orla 發現 Ben 曾在報告發出前買入有關股票，Ben 道歉後，她沒有再跟進。`, `Orla heads research. Her compliance manual is complete, but nobody has checked staff trading for years. Analyst Ben is planning his own firm: he writes the business plan in the evenings, phones three clients from work to say "a new option is coming", and on his last day downloads the valuation model he wrote for the firm. Orla finds that Ben had bought shares ahead of his own report. He apologises and she takes it no further.`],
        ['ul', [`寫商業計劃：合規。`, `在職時致電客戶：違反 IV(A)。`, `下載模型：違反 IV(A)，在職時編寫的模型屬僱主。`, `Ben 先於報告買入：違反 VI(B)。`, `Orla：政策沒有執行，發現後亦無調查或限制，違反 IV(C)。`], [`Writing the plan: fine.`, `Calling clients while employed: violates IV(A).`, `Downloading the model: violates IV(A); work created on the job belongs to the employer.`, `Buying ahead of the report: Ben violates VI(B).`, `Orla: policies weren't enforced and she neither investigated nor restricted him, violating IV(C).`]],
        ['key', `主管要預防、偵測、跟進三者齊備。沒有足夠制度時，書面拒絕主管職務。`, `Supervisors must prevent, detect and follow up. Without an adequate system, decline the role in writing.`]
      ]
    }
  ],
  quiz: [
    [`計劃離職的會員，哪項行為合規？`, `A member plans to leave. Which action is allowed?`, [[`在晚上為新公司租辦公室`, `Renting an office for the new firm at night`], [`上班時遊說客戶轉移`, `Asking clients at work to move across`], [`把客戶資料電郵給自己`, `Emailing client files to a home address`]], 0, `準備工作不影響現職便可以。`, `Preparation is fine if it doesn't interfere with the job.`],
    [`客戶承諾如明年跑贏指數，便向基金經理送出手錶。經理應：`, `A client promises a manager a watch if next year's return beats the index. The manager should:`, [[`接受後才通知僱主`, `Accept it, then tell the employer`], [`事先取得僱主書面同意`, `Get the employer's written consent first`], [`不用披露，因為是客戶所送`, `Say nothing, as it is from a client`]], 1, `與將來業績掛鈎，屬 IV(B)。`, `It depends on future results, so IV(B) applies.`],
    [`新上任主管發現公司沒有合規程序，管理層拒絕設立。該主管應：`, `A new supervisor finds no compliance procedures and management won't create any. They should:`, [[`口頭提醒下屬守規`, `Remind staff verbally to behave`], [`接受職務並希望改善`, `Accept and hope it improves`], [`書面拒絕主管職務`, `Decline the supervisory role in writing`]], 2, `沒有足夠制度，無法履行責任。`, `The duty can't be met without an adequate system.`],
    [`會員為保護客戶，向監管機構舉報僱主欺詐。這：`, `To protect clients, a member reports an employer's fraud to the regulator. This:`, [[`可以有理由支持`, `Can be justified`], [`必定違反 IV(A)`, `Always violates IV(A)`], [`違反 III(E)`, `Violates III(E)`]], 0, `客戶和市場利益先於僱主。`, `Clients and markets come before the employer.`],
    [`離職後，會員用公開名錄聯絡舊客戶，並無簽署任何限制協議。這：`, `After leaving, a member contacts former clients from a public directory. No restrictive agreement was signed. This:`, [[`違反 IV(A)`, `Violates IV(A)`], [`不違反準則`, `Violates nothing`], [`違反 III(B)`, `Violates III(B)`]], 1, `沒有使用僱主的紀錄。`, `The employer's records weren't used.`],
    [`下屬蓄意隱瞞違規，主管一直有合理程序並定期檢查。主管：`, `A subordinate deliberately hides a violation. The supervisor had sound procedures and checked regularly. The supervisor:`, [[`必定違反 IV(C)`, `Always violates IV(C)`], [`違反 I(D)`, `Violates I(D)`], [`通常不違反 IV(C)`, `Usually doesn't violate IV(C)`]], 2, `已作合理努力。`, `Reasonable efforts were made.`],
    [`研究員在上班時間為自己的收費通訊撰稿，僱主不知情。這違反：`, `An analyst writes a paid newsletter in working hours without telling the employer. This violates:`, [[`IV(A) 和 IV(B)`, `IV(A) and IV(B)`], [`只有 III(D)`, `Only III(D)`], [`只有 VI(C)`, `Only VI(C)`]], 0, `剝奪僱主時間，並收取未經同意的競爭性報酬。`, `It takes the employer's time and earns competing pay without consent.`],
    [`發現下屬可能違規後，最不足夠的回應是？`, `After a possible violation by a subordinate, which response falls shortest?`, [[`立即展開調查`, `Opening an inquiry at once`], [`接受口頭保證不再犯`, `Accepting a promise not to repeat it`], [`調查期間限制其活動`, `Limiting activities meanwhile`]], 1, `必須調查並採取防範措施。`, `Investigation and preventive steps are required.`]
  ],
  terms: [
    [`不招攬協議`, `Non-solicitation agreement`, `限制離職者招攬舊客戶或同事的合約。`, `A contract limiting a leaver's approach to former clients or colleagues.`],
    [`舉報`, `Whistleblowing`, `為保護客戶或市場而揭露不當行為。`, `Exposing wrongdoing to protect clients or markets.`],
    [`獨立執業`, `Independent practice`, `受僱以外自行提供的收費服務。`, `Paid services offered outside one's employment.`],
    [`合理監督`, `Reasonable supervision`, `制定、執行並跟進有效合規程序。`, `Setting, enforcing and following up effective compliance procedures.`]
  ]
});
