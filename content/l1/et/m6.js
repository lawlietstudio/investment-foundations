/* CFA Level I · Ethical and Professional Standards · LM6 — Guidance for Standard IV: Duties to Employers (original content) */
IF.addModule({
  id: 'et6',
  intro: [
    `準則四「對僱主的責任」有三個分項：忠誠、額外報酬安排和監督者的責任。本單元以本網站自己的文字概述各分項的要求，包括獨立執業、準備離職、舉報、需要書面同意的報酬安排，以及監督者應怎樣建立和執行合規制度。`,
    `Standard IV, Duties to Employers, has three parts: Loyalty, Additional Compensation Arrangements, and Responsibilities of Supervisors. This module outlines, in this site's own words, what each requires, including independent practice, preparing to leave, whistleblowing, compensation arrangements that need written consent, and how supervisors should build and enforce a compliance system.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`準則四 (A)：忠誠`, `Standard IV(A): Loyalty`],
      blocks: [
        ['p', `<b>要求概述</b>：在與工作有關的事情上，會員和考生必須為僱主的利益行事，不可以令僱主失去他們的技能和能力帶來的好處，不可以洩露保密資料，亦不可以以其他方式損害僱主。`,
              `<b>In outline</b>: in matters related to their employment, members and candidates must act for the benefit of their employer and must not deprive the employer of the advantage of their skills and abilities, divulge confidential information or otherwise cause the employer harm.`],
        ['ul', [`<b>界線</b>：對僱主的忠誠不要求會員犧牲重要的個人和家庭責任，亦不凌駕於對客戶的責任之上。僱主同樣應公平對待員工。`,
                `<b>獨立執業</b>：打算在工作以外有償提供與僱主競爭的服務，必須在開始前通知僱主，說明服務的性質、預計的期間和報酬，並取得同意。`,
                `<b>準備離職</b>：可以在離職前為開展競爭業務作準備（例如註冊公司、租用辦公室），但只可以在自己的時間進行，而且不可以在離職前招攬現有或潛在客戶，不可以帶走或使用僱主的記錄和工作成果（例如客戶名單、模型、研究），亦不可以濫用保密資料。`,
                `<b>離職以後</b>：除非受不競爭協議限制，可以憑記憶或公開資料聯絡以前的客戶，並告知他們自己已轉職；但不可以使用從前僱主帶走的記錄。`,
                `<b>舉報</b>：為保護客戶或市場而揭發僱主的違法行為，並不違反對僱主的忠誠；但不可以為了個人利益而這樣做。`,
                `<b>僱用性質</b>：這項準則主要適用於僱員；獨立承包商要遵守合約訂明的條款，同樣不應損害委託方的利益。`],
               [`<b>Limits</b>: loyalty to the employer does not require members to give up important personal and family obligations, and does not override duties to clients. Employers in turn should treat employees fairly.`,
                `<b>Independent practice</b>: anyone planning to provide competing services for pay outside their job must, before starting, notify the employer of the nature of the services, their expected duration and the compensation, and obtain consent.`,
                `<b>Preparing to leave</b>: members may prepare to start a competing business before leaving (registering a company, renting an office), but only in their own time, and they must not solicit current or prospective clients before leaving, take or use the employer's records or work product (such as client lists, models or research), or misuse confidential information.`,
                `<b>After leaving</b>: unless bound by a non-compete agreement, they may contact former clients from memory or public sources and tell them they have moved, but must not use records taken from the former employer.`,
                `<b>Whistleblowing</b>: exposing an employer's illegal acts to protect clients or markets does not breach the duty of loyalty, though doing so for personal gain would.`,
                `<b>Nature of employment</b>: the Standard applies mainly to employees; independent contractors must abide by the terms of their contracts and likewise should not harm the business that engages them.`]],
        ['w', 'steps', {
          scenario: [
            `思敏是一家資產管理公司的組合經理，打算三個月後離職，自己開設投資顧問公司。`,
            `Sze-man is a portfolio manager at an asset manager who plans to leave in three months to set up her own advisory firm.`
          ],
          steps: [
            { title: [`離職前的準備`, `Preparing to leave`], q: [`以下哪項準備工作是可以接受的？`, `Which preparation is acceptable?`], opts: [
              { t: [`在週末註冊新公司和租用辦公室`, `Registering the new firm and renting an office at weekends`], ok: true, fb: [`合適。在自己的時間作準備，沒有損害僱主。`, `Right. Preparing in her own time does not harm the employer.`] },
              { t: [`把客戶名單電郵到自己的私人郵箱`, `Emailing the client list to her personal account`], ok: false, fb: [`客戶名單是僱主的記錄，不可以帶走或使用。`, `The client list is the employer's record and must not be taken or used.`] },
              { t: [`在離職前告訴幾位大客戶她即將開業，邀請他們跟隨`, `Telling a few big clients before she leaves and inviting them to follow`], ok: false, fb: [`離職前招攬客戶違反對僱主的忠誠。`, `Soliciting clients before leaving breaches loyalty to the employer.`] }
            ] },
            { title: [`離職以後`, `After leaving`], q: [`她沒有簽署不競爭協議。離職後，她可以怎樣聯絡以前的客戶？`, `She has no non-compete agreement. After leaving, how may she contact former clients?`], opts: [
              { t: [`憑記憶和公開資料聯絡他們，告知自己已轉職`, `Reach them from memory and public sources to say she has moved`], ok: true, fb: [`合適。不使用前僱主的記錄，可以聯絡以前的客戶。`, `Right. Without using the former employer's records, she may contact former clients.`] },
              { t: [`使用離職前複製的客戶聯絡資料`, `Use client contact details she copied before leaving`], ok: false, fb: [`這些資料屬於前僱主，即使已離職亦不可以使用。`, `These belong to the former employer and cannot be used even after she leaves.`] },
              { t: [`完全不可以聯絡任何以前的客戶`, `She may not contact any former client at all`], ok: false, fb: [`沒有不競爭協議時，以記憶或公開資料聯絡以前的客戶是可以的。`, `Without a non-compete, contacting former clients from memory or public sources is allowed.`] }
            ] }
          ],
          end: [`她亦要注意社交媒體帳戶：如果帳戶是為僱主業務而建立和使用的，離職時要按公司政策處理，不可以把它當作私人的客戶名單。`, `She should also mind her social media accounts: any account built and used for the employer's business must be dealt with under firm policy when she leaves, not treated as a private client list.`]
        }],
        ['key', `準則四 (A)：在工作上為僱主利益行事，不洩露保密資料或損害僱主；有償的競爭性獨立執業要事先通知並取得同意。可以在自己時間為離職作準備，但離職前不可以招攬客戶或帶走記錄；離職後可以憑記憶或公開資料聯絡客戶。為保護客戶或市場而舉報不違反忠誠。`,
                `Standard IV(A): act for the employer's benefit at work, without divulging confidential information or causing harm; paid competing independent practice needs notice and consent first. Members may prepare to leave in their own time, but must not solicit clients or take records before leaving; afterwards they may contact clients from memory or public sources. Whistleblowing to protect clients or markets does not breach loyalty.`]
      ]
    },
    {
      id: 'l2',
      title: [`準則四 (B)、(C)：額外報酬與監督者的責任`, `Standards IV(B) and IV(C): additional compensation and supervisors`],
      blocks: [
        ['p', `<b>準則四 (B) 要求概述</b>：除非取得所有相關方面的書面同意，會員和考生不可以接受與僱主利益競爭、或可以合理預期會與僱主利益產生衝突的禮物、利益、報酬或其他好處。`,
              `<b>Standard IV(B) in outline</b>: members and candidates must not accept gifts, benefits, compensation or other consideration that competes with, or might reasonably be expected to conflict with, their employer's interest, unless they obtain written consent from all parties involved.`],
        ['p', `典型例子是客戶答應，如果組合跑贏基準就另外支付獎金：這可能令會員偏重這位客戶，損害其他客戶和僱主的利益，所以要先取得僱主的書面同意（電郵亦可），並說明報酬的性質、金額和期間。在外擔任受薪董事或提供收費顧問服務，亦屬於需要同意的安排。準則一 (B) 關注的是獨立和客觀；準則四 (B) 關注的是與僱主利益的衝突。`,
              `A typical example is a client promising an extra bonus if the portfolio beats its benchmark: this could lead the member to favour that client at the expense of other clients and the employer, so the employer's written consent (email will do) is needed first, with the nature, amount and duration of the compensation stated. Serving as a paid director or providing paid advisory services outside work also needs consent. Standard I(B) is about independence and objectivity; Standard IV(B) is about conflicts with the employer's interest.`],
        ['w', 'sort', {
          title: [`以下安排是否需要僱主的書面同意？`, `Does each arrangement need the employer's written consent?`],
          cats: [[`需要`, `Needs consent`], [`一般不需要`, `Generally not`]],
          items: [
            { t: [`客戶答應組合跑贏基準時另付獎金`, `A client promises a bonus if the portfolio beats its benchmark`], c: 0, x: [`額外報酬可能與僱主和其他客戶的利益衝突，需要書面同意。`, `Extra pay could conflict with the employer's and other clients' interests, so written consent is needed.`] },
            { t: [`在外擔任一家上市公司的受薪董事`, `Serving as a paid director of a listed company`], c: 0, x: [`受薪的外部職位可能與僱主利益衝突，需要同意。`, `A paid outside role could conflict with the employer's interests, so consent is needed.`] },
            { t: [`業餘為朋友的公司提供收費的投資顧問服務`, `Providing paid investment advice to a friend's company in spare time`], c: 0, x: [`這是與僱主競爭的有償獨立執業，需要通知並取得同意。`, `This is paid independent practice competing with the employer and needs notice and consent.`] },
            { t: [`週末在社區中心義務教授理財基礎，不收任何費用`, `Teaching basic money skills at a community centre at weekends, unpaid`], c: 1, x: [`沒有報酬、亦不與僱主競爭，一般不屬於準則四 (B) 的範圍，但仍應遵守公司的外部活動政策。`, `Unpaid and not competing with the employer, it generally falls outside Standard IV(B), though firm policies on outside activities still apply.`] }
          ]
        }],
        ['p', `<b>準則四 (C) 要求概述</b>：會員和考生必須作出合理的努力，確保所有受其監督或管轄的人遵守適用的法律、規則、規例以及守則和準則。`,
              `<b>Standard IV(C) in outline</b>: members and candidates must make reasonable efforts to ensure that anyone subject to their supervision or authority complies with applicable laws, rules and regulations and with the Code and Standards.`],
        ['ul', [`監督者可以把監督的工作分派給別人，但責任不能隨之轉移。`,
                `監督者要確保有足夠的合規制度；如果制度不足，應以書面拒絕承擔監督責任，直至公司採用合理的程序為止。`,
                `得知下屬可能違規時，要立即調查，並採取措施防止再次發生，例如限制其活動或加強監察；單憑下屬口頭保證不會再犯並不足夠。`,
                `監督責任涵蓋所有下屬，不論他們是否 CFA Institute 會員。`],
               [`Supervisors may delegate supervisory tasks, but not the responsibility.`,
                `Supervisors must make sure an adequate compliance system exists; if it does not, they should decline supervisory responsibility in writing until the firm adopts reasonable procedures.`,
                `On learning of a possible violation by a subordinate, they must investigate promptly and take steps to prevent a repeat, such as restricting the person's activities or increasing monitoring; a subordinate's verbal promise not to do it again is not enough.`,
                `The responsibility covers all subordinates, whether or not they are CFA Institute members.`]],
        ['p', `<b>建議的合規程序</b>：合規程序要清楚易明，指定合規主任，列明監督架構、需要遵守的規則、違規的報告途徑和處分；公司應培訓員工、定期監察，並檢討薪酬和獎勵制度，確保它們不會鼓勵違規。`,
              `<b>Recommended procedures</b>: compliance procedures should be clear and easy to follow, name a compliance officer and set out the supervisory structure, the rules to follow, how violations are reported and the sanctions; firms should train staff, monitor regularly and review pay and incentive schemes to make sure they do not encourage violations.`],
        ['dev', `科技團隊也有類似的監督控制：交易和風險系統的程式改動通常要經過另一人審核（四眼原則）、測試和變更審批才可以上線，權限亦按職責分隔。這些措施令單一個人難以在沒有人察覺下引入錯誤或不當改動，是公司合規制度的一部分。`,
               `Technology teams have similar supervisory controls: code changes to trading and risk systems usually need review by another person (the four-eyes principle), testing and change approval before release, with access separated by role. These measures make it hard for any one person to introduce errors or improper changes unnoticed, and form part of the firm's compliance system.`],
        ['key', `準則四 (B)：與僱主利益可能衝突的額外報酬（例如客戶的表現獎金、受薪董事）要先取得所有相關方面的書面同意。準則四 (C)：監督者要合理確保下屬守規；可以分派工作但不能轉移責任；制度不足時以書面拒絕監督責任；發現違規要調查並防止再犯。`,
                `Standard IV(B): extra compensation that could conflict with the employer's interest (a client's performance bonus, a paid directorship) needs written consent from all parties first. Standard IV(C): supervisors must make reasonable efforts to keep subordinates compliant; they can delegate tasks but not responsibility, should decline supervision in writing if the system is inadequate, and must investigate violations and prevent repeats.`]
      ]
    }
  ],
  quiz: [
    [`會員打算離職開設競爭業務。離職前，以下哪項做法是可以接受的？`, `A member plans to leave and start a competing business. Which is acceptable before she leaves?`,
      [[`在自己的時間註冊公司和租用辦公室`, `Registering a company and renting an office in her own time`], [`招攬現有客戶在她離職後跟隨她`, `Asking current clients to follow her once she has left`], [`複製公司的研究報告供新公司使用`, `Copying the firm's research for use at her new firm`]], 0,
      `可以在自己時間作準備，但不可以在離職前招攬客戶或帶走僱主的工作成果。`, `Preparing in her own time is fine, but soliciting clients before leaving or taking the employer's work is not.`],
    [`會員離職後，沒有簽署不競爭協議。她可以怎樣聯絡以前的客戶？`, `A member has left her job and signed no non-compete. How may she contact former clients?`,
      [[`憑記憶或公開資料聯絡，不使用前僱主的記錄`, `From memory or public sources, without the former employer's records`], [`使用離職前帶走的客戶名單逐一聯絡`, `Working through a client list she took with her when leaving`], [`在任何情況下都不可以聯絡以前的客戶`, `She may never contact any former client, whatever the circumstances`]], 0,
      `沒有不競爭協議時，可以憑記憶或公開資料聯絡；前僱主的記錄不可以使用。`, `Without a non-compete, she may use memory or public sources; the former employer's records are off limits.`],
    [`會員想在工作以外為另一家公司提供收費的投資顧問服務。她應該怎樣做？`, `A member wants to provide paid investment advice to another company outside work. What should she do?`,
      [[`事先通知僱主服務的性質、期間和報酬，並取得同意`, `Tell her employer the work's nature, length and pay, and get consent first`], [`在下班時間進行就可以，不必通知任何人`, `Do it outside office hours, with no need to tell anyone at all`], [`先開始提供服務，年終考核時再告知僱主`, `Start the work now and tell her employer at the year-end review`]], 0,
      `有償而與僱主競爭的獨立執業，必須在開始前通知僱主並取得同意。`, `Paid independent practice that competes with the employer needs notice and consent before it starts.`],
    [`會員發現僱主向客戶隱瞞重大虧損，於是向監管機構舉報。這是否違反準則四 (A)？`, `A member finds her employer hiding major losses from clients and reports it to the regulator. Does this breach Standard IV(A)?`,
      [[`不違反，為保護客戶和市場而舉報是容許的`, `No: whistleblowing to protect clients and markets is allowed`], [`違反，因為對僱主的忠誠永遠優先`, `Yes: loyalty to the employer always comes first`], [`違反，除非她事先取得僱主的書面同意`, `Yes, unless she first had her employer's written consent`]], 0,
      `對僱主的忠誠不凌駕於對客戶和市場的責任；為保護他們而舉報不違反準則，但不可以為了個人利益。`, `Loyalty to the employer does not override duties to clients and markets; whistleblowing to protect them is not a breach, though doing it for personal gain would be.`],
    [`客戶答應，如果組合今年跑贏基準，就額外送經理一次海外旅行。經理應該怎樣做？`, `A client promises the manager an overseas trip if the portfolio beats its benchmark this year. What should the manager do?`,
      [[`先取得僱主的書面同意，並說明安排的性質和價值`, `Get the employer's written consent first, stating the nature and value`], [`接受即可，因為旅行並不是現金形式的報酬`, `Accept it, since a trip is not cash`], [`接受即可，只要旅行在自己的假期內進行`, `Accept it, as long as the trip is taken during holidays`]], 0,
      `與表現掛鈎的額外報酬可能令經理偏重這位客戶，必須先取得書面同意。`, `Performance-linked extra pay could make the manager favour this client, so written consent is required first.`],
    [`監督者得知一名下屬違反公司的個人交易政策。以下哪項做法最恰當？`, `A supervisor learns that a subordinate broke the firm's personal trading policy. What is most appropriate?`,
      [[`立即調查，並採取措施防止再次發生，例如加強監察`, `Investigate at once and take steps to prevent a repeat, such as closer monitoring`], [`接受下屬口頭保證不會再犯，不需要其他行動`, `Accept the subordinate's verbal promise and take no other action`], [`因為下屬不是 CFA 會員，所以不用理會`, `Ignore it because the subordinate is not a CFA member`]], 0,
      `監督者要調查並防止再犯；口頭保證不足夠；責任涵蓋所有下屬，不論是否會員。`, `Supervisors must investigate and prevent repeats; a verbal promise is not enough, and the duty covers all subordinates, members or not.`],
    [`新任的監督者發現公司的合規程序明顯不足。她應該怎樣做？`, `A newly appointed supervisor finds the firm's compliance procedures clearly inadequate. What should she do?`,
      [[`以書面拒絕承擔監督責任，直至公司採用合理的程序`, `Decline supervisory responsibility in writing until adequate procedures exist`], [`照常監督，因為合規程序不是她的責任`, `Supervise as usual, since procedures are not her concern`], [`自行制定程序並立即執行，不必告知公司`, `Write her own procedures and enforce them without telling the firm`]], 0,
      `合規制度不足時，監督者應以書面拒絕監督責任，並促請公司建立合理的程序。`, `With an inadequate system, the supervisor should decline responsibility in writing and press the firm to adopt reasonable procedures.`],
    [`以下哪項正確描述監督責任的分派？`, `Which correctly describes delegating supervision?`,
      [[`監督工作可以分派，但責任仍然由監督者承擔`, `Tasks can be delegated, but the supervisor keeps the responsibility`], [`分派監督工作後，責任亦完全轉移給別人`, `Once tasks are delegated, so is all responsibility`], [`監督工作在任何情況下都不可以分派`, `Supervisory tasks can never be delegated at all`]], 0,
      `監督者可以把工作分派給別人，但仍要負上確保下屬遵守規定的責任。`, `A supervisor may hand tasks to others but remains responsible for ensuring compliance.`]
  ],
  terms: [
    [`對僱主的忠誠`, `Loyalty to employer`, `在工作上為僱主利益行事，不洩露保密資料、不損害僱主。`, `Acting for the employer's benefit at work, without divulging confidential information or causing harm.`],
    [`獨立執業`, `Independent practice`, `在工作以外有償提供與僱主競爭的服務，需要事先通知並取得同意。`, `Providing paid services that compete with the employer outside one's job; it needs prior notice and consent.`],
    [`招攬`, `Solicitation`, `主動邀請客戶轉換服務提供者；離職前招攬僱主的客戶違反忠誠責任。`, `Actively inviting clients to switch providers; soliciting the employer's clients before leaving breaches loyalty.`],
    [`舉報`, `Whistleblowing`, `為保護客戶或市場而揭發僱主的違法或不當行為。`, `Exposing an employer's illegal or improper conduct to protect clients or markets.`],
    [`額外報酬安排`, `Additional compensation arrangements`, `僱主以外的報酬或好處，例如客戶的表現獎金；可能衝突時需要書面同意。`, `Pay or benefits from outside the employer, such as a client's performance bonus; written consent is needed where they could conflict.`],
    [`書面同意`, `Written consent`, `所有相關方面以書面（包括電郵）表示同意。`, `Agreement given in writing, including by email, by all parties involved.`],
    [`監督者的責任`, `Responsibilities of supervisors`, `合理確保受監督的人遵守法律、規則和守則及準則。`, `Making reasonable efforts to ensure that those supervised comply with laws, rules and the Code and Standards.`],
    [`合規制度`, `Compliance system`, `公司為確保遵守法規和準則而設立的程序、監察和培訓。`, `A firm's procedures, monitoring and training to ensure compliance with rules and standards.`]
  ]
});
