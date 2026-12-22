/* CFA Level I · Ethical and Professional Standards · LM3 — Guidance for Standard I: Professionalism (original content) */
IF.addModule({
  id: 'et3',
  intro: [
    `準則一「專業精神」有五個分項：法律知識、獨立和客觀、失實陳述、不當行為和能力。本單元以本網站自己的文字概述每個分項的要求、主要指引和建議的合規程序，並以原創例子說明怎樣應用。`,
    `Standard I, Professionalism, has five parts: Knowledge of the Law, Independence and Objectivity, Misrepresentation, Misconduct, and Competence. This module outlines, in this site's own words, what each part requires, the main guidance and the recommended compliance procedures, with original examples of how they apply.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`準則一 (A)：法律知識`, `Standard I(A): Knowledge of the Law`],
      blocks: [
        ['p', `<b>要求概述</b>：會員和考生必須了解並遵守規管其專業活動的所有法律、規則和規例，包括政府、監管機構、發牌機構和專業團體的規定，以及守則和準則。兩者有衝突時，遵守較嚴格的一方。他們不得明知而參與或協助任何違反這些規定的行為，並且必須與這些違規行為劃清界線。`,
              `<b>In outline</b>: members and candidates must understand and comply with all laws, rules and regulations that govern their professional activities, including those of governments, regulators, licensing bodies and professional associations, as well as the Code and Standards. Where these conflict, they follow the stricter. They must not knowingly take part in or help any breach of these rules, and must dissociate themselves from any such breach.`],
        ['ul', [`<b>較嚴格者優先</b>：當地法律寬鬆時，以守則和準則為準；當地法律較嚴格時，遵守當地法律。在多個國家工作時，要考慮所有適用的法律。`,
                `<b>劃清界線</b>：知道或懷疑有違規時，先向上司或合規部門反映；問題仍未解決時，要拒絕參與、要求從相關文件中刪除自己的名字，情況嚴重時可能需要辭職。單純沉默和不作為，可能被視為參與。`,
                `<b>舉報</b>：準則並不要求會員向監管機構舉報違規，但當地法律可能有此要求，在某些情況下舉報亦是適當的做法。CFA Institute 鼓勵會員把其他會員的違規行為告知專業操守計劃，但這並非強制。`],
               [`<b>The stricter rule wins</b>: where local law is looser, the Code and Standards govern; where local law is stricter, follow it. Those working across several countries must consider every law that applies.`,
                `<b>Dissociation</b>: on knowing or suspecting a breach, first raise it with a supervisor or the compliance department; if it is not resolved, refuse to take part, ask for one's name to be removed from the documents involved, and in serious cases consider resigning. Silence and inaction alone may be seen as participation.`,
                `<b>Reporting</b>: the Standards do not require members to report breaches to regulators, though local law may, and in some cases reporting is the right thing to do. CFA Institute encourages members to tell the Professional Conduct Program about breaches by other members, but this is not mandatory.`]],
        ['ex', `例子：當地法律較寬鬆`, `Example: looser local law`,
              `志強是 CFA 持證人，在一個沒有內幕交易法例的國家工作。他從一位公司董事口中得知一宗尚未公佈的收購。當地法律容許他根據這個消息交易，但準則二 (A) 禁止利用重大非公開資訊交易。由於守則和準則較嚴格，他不可以交易，也不可以把消息告訴其他人。`,
              `Chi-keung is a CFA charterholder working in a country with no insider trading law. A company director tells him about a takeover not yet announced. Local law would let him trade on it, but Standard II(A) prohibits trading on material nonpublic information. Because the Code and Standards are stricter, he must not trade or pass the news on.`],
        ['w', 'steps', {
          scenario: [
            `嘉欣在一家資產管理公司負責市場推廣資料。她發現部門的宣傳單張把一隻基金過去五年的回報誇大了，而且沒有提及期間基金曾經改變投資策略。`,
            `Ka-yan prepares marketing material at an asset manager. She finds that her department's brochure exaggerates a fund's five-year return and leaves out the fact that the fund changed its strategy during that period.`
          ],
          steps: [
            { title: [`第一步`, `First step`], q: [`她首先應該怎樣做？`, `What should she do first?`], opts: [
              { t: [`向上司或合規部門反映，要求更正`, `Raise it with her supervisor or compliance and ask for a correction`], ok: true, fb: [`合適。先在公司內部反映，給公司機會更正。`, `Right. Raising it internally first gives the firm a chance to correct it.`] },
              { t: [`不理會，因為單張不是她寫的`, `Ignore it, since she did not write the brochure`], ok: false, fb: [`她負責推廣資料；明知有誤而繼續派發，可能被視為參與違規。`, `She works on the material; knowingly distributing it could count as participating in the breach.`] },
              { t: [`立即向監管機構舉報`, `Report it to the regulator straight away`], ok: false, fb: [`準則不要求向監管機構舉報；一般先在公司內部處理。`, `The Standards do not require reporting to regulators; normally the matter is handled inside the firm first.`] }
            ] },
            { title: [`沒有改善`, `No change`], q: [`上司拒絕更正，單張繼續派發。她應該怎樣做？`, `Her supervisor refuses to correct it and the brochure keeps going out. What should she do?`], opts: [
              { t: [`與違規行為劃清界線：拒絕參與派發，並要求刪除自己的名字`, `Dissociate: refuse to distribute it and ask for her name to be removed`], ok: true, fb: [`合適。問題持續而且嚴重時，甚至可能需要考慮辭職。`, `Right. If the problem persists and is serious, she may even need to consider resigning.`] },
              { t: [`繼續派發，因為已經盡了反映的責任`, `Keep distributing it, since she has already raised the issue`], ok: false, fb: [`反映過不等於可以繼續參與違規。`, `Having raised it does not make it acceptable to keep taking part.`] },
              { t: [`自行修改單張後再派發，不告訴任何人`, `Quietly edit the brochure herself and send it out`], ok: false, fb: [`私自修改公司文件會引起其他問題；應通過合規途徑處理並劃清界線。`, `Changing firm documents on her own creates other problems; she should use compliance channels and dissociate.`] }
            ] }
          ],
          end: [`準則不要求她向監管機構舉報，但如果當地法律有要求，她必須遵守；她亦可以考慮向 CFA Institute 的專業操守計劃反映涉及會員的違規。`, `The Standards do not require her to report to the regulator, but she must if local law requires it; she may also consider telling CFA Institute's Professional Conduct Program about breaches by members.`]
        }],
        ['p', `<b>建議的合規程序</b>：會員應持續留意適用法規的變化，定期檢視公司的程序，並保存最新的法規資料；公司應制定合規程序和道德守則、提供員工培訓、設立舉報和上報的渠道，並在需要時尋求法律意見。`,
              `<b>Recommended procedures</b>: members should keep up with changes in the rules that apply to them, review their firm's procedures regularly and keep current reference files; firms should adopt compliance procedures and a code of ethics, train staff, set up channels for raising and escalating concerns, and take legal advice where needed.`],
        ['key', `準則一 (A)：了解並遵守所有適用的法律和規則，衝突時遵守較嚴格者；不得明知而參與或協助違規，並要劃清界線（先內部反映，再拒絕參與，嚴重時考慮辭職）。準則不要求向監管機構舉報，但法律可能要求。`,
                `Standard I(A): know and comply with all applicable laws and rules, following the stricter where they conflict; do not knowingly take part in or assist breaches, and dissociate from them (raise internally, refuse to take part, consider resigning in serious cases). The Standards do not require reporting to regulators, though the law may.`]
      ]
    },
    {
      id: 'l2',
      title: [`準則一 (B)、(C)：獨立和客觀、失實陳述`, `Standards I(B) and I(C): independence, objectivity and misrepresentation`],
      blocks: [
        ['p', `<b>準則一 (B) 要求概述</b>：會員和考生必須以合理的審慎和判斷，達致並保持獨立和客觀。他們不得提供、索取或接受任何可以合理預期會損害自己或他人獨立性和客觀性的禮物、利益、報酬或其他好處。`,
              `<b>Standard I(B) in outline</b>: members and candidates must use reasonable care and judgement to achieve and keep their independence and objectivity. They must not offer, ask for or accept any gift, benefit, payment or other consideration that could reasonably be expected to compromise their own or anyone else's independence and objectivity.`],
        ['ul', [`<b>禮物和款待</b>：價值不高的禮物和款待一般可以接受。客戶因為對過往服務滿意而送的禮物，影響獨立性的可能較低，但應向僱主披露；希望影響分析結果的公司或經紀送的禮物，較可能損害客觀性。公司應訂定禮物的價值上限。`,
                `<b>投資銀行業務的壓力</b>：投資銀行部可能希望分析員給客戶公司正面的評級。公司應以防火牆分隔研究和投資銀行部門，分析員的薪酬不應與投資銀行收入掛鈎。`,
                `<b>來自上市公司和買方的壓力</b>：上市公司可能限制給予負面評價的分析員接觸管理層；持有某隻股票的基金經理亦可能向賣方分析員施壓。`,
                `<b>發行人付費研究</b>：可以接受，但分析員應收取與研究結論無關的固定費用，不應以股份支付，而且必須在報告中披露付費安排。`,
                `<b>差旅費用</b>：實地考察時，最好由自己或僱主支付商業交通和住宿的費用，避免接受發行人安排的豪華行程。`],
               [`<b>Gifts and entertainment</b>: modest gifts and entertainment are generally acceptable. A gift from a client in appreciation of past service is less likely to compromise independence but should be disclosed to the employer; gifts from companies or brokers hoping to influence an analysis are more likely to compromise objectivity. Firms should set a value limit for gifts.`,
                `<b>Investment banking pressure</b>: the investment banking side may want favourable ratings on its clients. Firms should separate research from investment banking with firewalls, and analysts' pay should not be tied to investment banking revenue.`,
                `<b>Pressure from issuers and the buy side</b>: listed companies may restrict access to management for analysts with negative views, and fund managers holding a stock may lean on sell-side analysts.`,
                `<b>Issuer-paid research</b>: acceptable if the analyst receives a flat fee unrelated to the conclusions, not paid in shares, and the payment arrangement is disclosed in the report.`,
                `<b>Travel</b>: for company visits it is best for the analyst or the employer to pay for commercial transport and accommodation, rather than accepting lavish trips arranged by the issuer.`]],
        ['w', 'sort', {
          title: [`以下情況較可能符合還是違反準則一 (B)？`, `Is each situation more likely to comply with or breach Standard I(B)?`],
          cats: [[`較可能符合`, `Likely complies`], [`較可能違反`, `Likely breaches`]],
          items: [
            { t: [`客戶年終送來一盒價值不高的月餅，分析員向僱主披露`, `A client sends a modest box of mooncakes at year-end, which the analyst discloses to her employer`], c: 0, x: [`價值不高、來自客戶、已披露，一般可以接受。`, `Modest, from a client and disclosed: generally acceptable.`] },
            { t: [`被分析的公司邀請分析員免費到海外度假村「考察」一週`, `A company the analyst covers invites her on a free week at an overseas resort to "visit"`], c: 1, x: [`來自被分析公司的豪華招待，可以合理預期會影響客觀性。`, `Lavish hospitality from a covered company could reasonably be expected to affect objectivity.`] },
            { t: [`發行人付費研究，分析員收取固定費用，並在報告中披露`, `Issuer-paid research for a flat fee, disclosed in the report`], c: 0, x: [`費用與結論無關並已披露，符合指引。`, `The fee is unrelated to the conclusions and disclosed, in line with the guidance.`] },
            { t: [`經紀承諾，基金經理每增加交易量就送他演唱會門票`, `A broker promises a fund manager concert tickets for each increase in trading volume`], c: 1, x: [`以好處換取業務，會損害為客戶選擇經紀的客觀性。`, `Benefits in exchange for business compromise objectivity in choosing brokers for clients.`] }
          ]
        }],
        ['p', `<b>準則一 (C) 要求概述</b>：會員和考生不得在投資分析、建議、行動或其他專業活動中，明知而作出任何失實陳述。失實陳述包括任何不真實的陳述、遺漏事實，或其他虛假或誤導的陳述。`,
              `<b>Standard I(C) in outline</b>: members and candidates must not knowingly make any misrepresentation in investment analysis, recommendations, actions or other professional activities. Misrepresentation includes any untrue statement, any omission of a fact, and any statement that is otherwise false or misleading.`],
        ['ul', [`<b>資格和服務</b>：不得誇大自己或公司的資格、經驗或服務。`,
                `<b>保證回報</b>：不得對有風險的投資保證回報，例如聲稱股票基金「保證每年 10%」。如果投資本身有保證（例如受存款保險保障的存款），可以如實描述這項保證。`,
                `<b>抄襲</b>：使用別人的研究、模型或文字，必須註明出處。例外包括：來自公認統計和財經資料機構的事實性數據；以及由同一家公司的同事為公司完成的工作，因為這些成果屬於公司。`,
                `<b>遺漏重要事實</b>：例如展示模型的優異結果，卻不說明這只是以歷史數據回測的結果。`],
               [`<b>Qualifications and services</b>: do not overstate one's own or the firm's qualifications, experience or services.`,
                `<b>Guaranteed returns</b>: do not guarantee returns on risky investments, such as claiming an equity fund "guarantees 10% a year". If an investment itself carries a guarantee (such as an insured deposit), that guarantee can be described accurately.`,
                `<b>Plagiarism</b>: using others' research, models or words requires citing the source. Exceptions include factual data from recognised statistical and financial reporting services, and work done for the firm by colleagues at the same firm, since that work belongs to the firm.`,
                `<b>Omitting material facts</b>: for example, showing a model's impressive results without saying they come from backtesting on historical data.`]],
        ['key', `準則一 (B)：保持獨立和客觀，不提供、索取或接受可以合理預期會損害獨立性的好處；客戶的小禮物應向僱主披露，研究和投資銀行要有防火牆，發行人付費研究要收固定費用並披露。準則一 (C)：不得作失實陳述，包括誇大資格、對有風險的投資保證回報、抄襲和遺漏重要事實。`,
                `Standard I(B): stay independent and objective, and do not offer, ask for or accept benefits that could reasonably be expected to compromise independence; disclose small client gifts to the employer, separate research and investment banking with firewalls, and take flat, disclosed fees for issuer-paid research. Standard I(C): make no misrepresentations, including overstating qualifications, guaranteeing returns on risky investments, plagiarism and omitting material facts.`]
      ]
    },
    {
      id: 'l3',
      title: [`準則一 (D)、(E)：不當行為與能力`, `Standards I(D) and I(E): misconduct and competence`],
      blocks: [
        ['p', `<b>準則一 (D) 要求概述</b>：會員和考生不得在專業上作出任何涉及不誠實、欺詐或欺騙的行為，亦不得作出任何有損其專業聲譽、誠信或能力的行為。`,
              `<b>Standard I(D) in outline</b>: members and candidates must not engage in any professional conduct involving dishonesty, fraud or deceit, or commit any act that reflects badly on their professional reputation, integrity or competence.`],
        ['p', `這項準則涵蓋專業上的不誠實行為，也涵蓋工作以外但會令人質疑其專業誠信的行為，例如因詐騙或盜竊被定罪，或酗酒影響工作表現。它的目的不是管束與專業無關的私人生活：例如因醫療開支而個人破產，本身並不違反準則；在和平示威中因公民抗命被捕，一般亦不會被視為違反準則，除非涉及欺詐或不誠實。`,
              `The Standard covers dishonest professional conduct, and also conduct outside work that casts doubt on professional integrity, such as a conviction for fraud or theft, or drinking that affects job performance. It is not meant to police private life unrelated to professional standing: personal bankruptcy caused by medical bills is not in itself a breach, and an arrest for civil disobedience at a peaceful protest is generally not a breach either, unless dishonesty or fraud is involved.`],
        ['ex', `例子：工作以外的不誠實行為`, `Example: dishonesty outside work`,
              `子軒是基金經理，業餘擔任一個慈善團體的義務司庫。他把團體的捐款挪用來支付自己的信用卡帳單，後來被發現。雖然事件與他的工作無關，但涉及不誠實和欺詐，令人質疑他管理客戶資金的誠信，違反準則一 (D)。`,
              `Tsz-hin is a fund manager who serves as volunteer treasurer for a charity. He uses donations to pay his own credit card bills and is found out. Although this has nothing to do with his job, it involves dishonesty and fraud and calls into question his integrity in managing client money, so it breaches Standard I(D).`],
        ['p', `<b>準則一 (E) 要求概述</b>：會員和考生必須具備並保持履行專業責任所需的能力。能力包括知識、技能和經驗。當市場、產品和法規改變時，要持續進修；如果被要求處理超出自己能力範圍的工作，應該先取得所需的知識、尋求有關專家的協助，或婉拒有關工作。`,
              `<b>Standard I(E) in outline</b>: members and candidates must act with, and maintain, the competence needed to carry out their professional responsibilities. Competence covers knowledge, skills and experience. As markets, products and regulations change, they must keep learning; when asked to do work beyond their competence, they should first gain the knowledge needed, get help from qualified experts, or decline the work.`],
        ['ex', `例子：超出能力範圍的產品`, `Example: a product beyond one's competence`,
              `一位主要處理股票組合的顧問被客戶要求建議一款與信用違約掉期掛鈎的結構性產品。他對這類產品認識不深。他應該先深入了解產品的結構和風險，或請公司內熟悉信用衍生工具的同事協助；如果仍未能掌握，就應婉拒提供建議，而不是憑產品說明書的摘要就推介。`,
              `An adviser who mainly handles equity portfolios is asked by a client to recommend a structured product linked to credit default swaps, which he knows little about. He should first study the product's structure and risks properly, or bring in a colleague who knows credit derivatives; if he still cannot master it, he should decline to advise rather than recommend it from the brochure's summary.`],
        ['dev', `在科技團隊工作，能力的要求同樣適用：例如被要求為一種未接觸過的衍生工具（例如有重設條款的總回報掉期）實作計價或預訂流程，應先弄清條款的經濟含義，或請熟悉產品的同事和業務人員確認，而不是只照需求文件的字面意思實作。`,
               `The competence requirement applies in technology teams too: asked to implement pricing or booking for an unfamiliar derivative (say, a total return swap with reset terms), first make sure you understand the economics of the terms, or have colleagues and business users who know the product confirm them, rather than coding to the literal wording of a requirements document.`],
        ['key', `準則一 (D)：不得有涉及不誠實、欺詐或欺騙的專業行為，或任何有損專業聲譽、誠信和能力的行為；工作以外的欺詐行為亦可能違反，但準則不管束與專業無關的私人生活。準則一 (E)：具備並保持所需的能力，不足時進修、求助或婉拒。`,
                `Standard I(D): no professional conduct involving dishonesty, fraud or deceit, and no acts that reflect badly on professional reputation, integrity or competence; fraud outside work can breach it, but private life unrelated to professional standing is not policed. Standard I(E): have and maintain the competence needed, and learn, get help or decline where it falls short.`]
      ]
    }
  ],
  quiz: [
    [`會員在一個沒有內幕交易法例的國家工作，得知一宗尚未公佈的收購。他應該怎樣做？`, `A member working in a country with no insider trading law learns of a takeover not yet announced. What should he do?`,
      [[`遵守較嚴格的守則和準則，不根據消息交易`, `Follow the stricter Code and Standards and not trade on it`], [`可以交易，因為當地法律並不禁止`, `He may trade, since local law does not prohibit it`], [`可以交易，只要事後向僱主披露`, `He may trade if he tells his employer afterwards`]], 0,
      `法律寬鬆時以守則和準則為準；準則二 (A) 禁止利用重大非公開資訊交易。`, `Where law is looser, the Code and Standards govern, and Standard II(A) prohibits trading on material nonpublic information.`],
    [`會員發現僱主持續違法，向上司和合規部門反映後仍沒有改善。按準則一 (A)，他應該怎樣做？`, `A member finds her employer breaking the law; raising it with her supervisor and compliance changes nothing. Under Standard I(A), what should she do?`,
      [[`與違規行為劃清界線，嚴重時考慮辭職`, `Dissociate from the breach and consider resigning if serious`], [`不用理會，因為事情不屬於她的部門`, `Do nothing, since it is not her department`], [`必須立即向 CFA Institute 和監管機構舉報`, `She must report it at once to CFA Institute and regulators`]], 0,
      `準則要求劃清界線；向監管機構或 CFA Institute 舉報並非準則的強制要求。`, `The Standard requires dissociation; reporting to regulators or CFA Institute is not mandatory under the Standards.`],
    [`以下哪份禮物最不可能損害分析員的獨立性和客觀性？`, `Which gift is least likely to compromise an analyst's independence and objectivity?`,
      [[`客戶致謝的小禮物，已向僱主披露`, `A small thank-you gift from a client, disclosed to the employer`], [`被分析的公司送出的海外度假行程`, `An overseas holiday from a company the analyst covers`], [`經紀為了爭取更多交易而送出的現金`, `Cash from a broker hoping for more trading business`]], 0,
      `來自客戶、價值不高並已披露的禮物，影響客觀性的可能較低；另外兩項來自希望影響決定的一方。`, `A modest, disclosed client gift is less likely to affect objectivity; the other two come from parties hoping to influence decisions.`],
    [`發行人付費研究在甚麼情況下一般可以接受？`, `When is issuer-paid research generally acceptable?`,
      [[`分析員收取固定費用，並在報告中披露付費安排`, `The analyst takes a flat fee and discloses the arrangement`], [`分析員以發行人的股份作為研究的報酬`, `The analyst is paid in the issuer's shares`], [`股價在報告發表後上升，分析員可獲獎金`, `The analyst gets a bonus if the price rises after the report`]], 0,
      `費用應與研究結論無關、不以股份支付，並且要披露。`, `The fee should be unrelated to the conclusions, not paid in shares, and disclosed.`],
    [`以下哪項屬於失實陳述？`, `Which of these is a misrepresentation?`,
      [[`告訴客戶一隻股票基金保證每年回報 12%`, `Telling clients an equity fund guarantees 12% a year`], [`如實說明存款受存款保險保障的範圍`, `Accurately describing the coverage of deposit insurance`], [`引用公認統計機構的數據而沒有註明來源`, `Using data from a recognised statistics agency without citing it`]], 0,
      `對有風險的投資保證回報屬失實陳述；如實描述真正的保證和使用公認機構的事實數據都可以接受。`, `Guaranteeing returns on a risky investment is a misrepresentation; accurately describing a real guarantee and using recognised factual data are acceptable.`],
    [`以下哪項做法違反準則一 (C)？`, `Which practice breaches Standard I(C)?`,
      [[`把另一家公司分析員的分析抄入自己的報告而不註明出處`, `Copying another firm's analyst's work into a report without credit`], [`使用同一家公司同事為公司建立的估值模型`, `Using a valuation model a colleague built for the same firm`], [`引用中央銀行公佈的利率數據`, `Quoting interest rate data published by the central bank`]], 0,
      `使用別人的研究必須註明出處；同一家公司的成果屬於公司，公認機構的事實數據亦屬例外。`, `Using others' research requires credit; work belonging to one's own firm and factual data from recognised sources are exceptions.`],
    [`以下哪項最可能違反準則一 (D)？`, `Which is most likely to breach Standard I(D)?`,
      [[`因挪用慈善團體的捐款而被定罪`, `Being convicted of embezzling a charity's donations`], [`在和平示威中因堵路被捕`, `Being arrested for blocking a road at a peaceful protest`], [`因醫療開支而申請個人破產`, `Filing for personal bankruptcy after medical bills`]], 0,
      `涉及欺詐和不誠實的行為有損專業誠信；另外兩項本身不涉及不誠實。`, `Fraud and dishonesty damage professional integrity; the other two involve no dishonesty in themselves.`],
    [`會員被要求就一種自己不熟悉的複雜衍生工具提供建議。按準則一 (E)，他應該怎樣做？`, `A member is asked to advise on a complex derivative he does not understand. Under Standard I(E), what should he do?`,
      [[`先取得所需知識或請專家協助，否則婉拒`, `Gain the knowledge or get expert help first, or else decline`], [`根據產品說明書的摘要盡快提供建議`, `Advise quickly from the product brochure's summary`], [`接受工作，因為客戶已經簽了免責聲明`, `Take the work, since the client signed a waiver`]], 0,
      `會員要具備履行職責所需的能力，不足時應進修、求助或婉拒。`, `Members must have the competence their duties require, and learn, get help or decline where it falls short.`]
  ],
  terms: [
    [`劃清界線`, `Dissociation`, `知道有違規後拒絕參與、要求刪除自己的名字，嚴重時辭職，以免被視為參與。`, `Refusing to take part in a known breach, asking for one's name to be removed and, if serious, resigning, so as not to be seen as participating.`],
    [`獨立和客觀`, `Independence and objectivity`, `作出投資分析和決定時不受不當影響、利益或壓力左右。`, `Making investment analyses and decisions free of improper influence, benefits or pressure.`],
    [`發行人付費研究`, `Issuer-paid research`, `由被分析的公司付費委託的研究；應收取固定費用並披露。`, `Research paid for by the company being analysed; it should be for a flat fee and disclosed.`],
    [`防火牆`, `Firewall`, `分隔掌握敏感資訊的部門（例如投資銀行）與其他部門（例如研究）的資訊屏障。`, `An information barrier separating departments with sensitive information, such as investment banking, from others, such as research.`],
    [`失實陳述`, `Misrepresentation`, `任何不真實的陳述、遺漏事實，或其他虛假或誤導的陳述。`, `Any untrue statement, omission of a fact, or other false or misleading statement.`],
    [`抄襲`, `Plagiarism`, `使用別人的研究、模型或文字而不註明出處。`, `Using others' research, models or words without crediting them.`],
    [`不當行為`, `Misconduct`, `涉及不誠實、欺詐或欺騙，或有損專業聲譽、誠信和能力的行為。`, `Conduct involving dishonesty, fraud or deceit, or that reflects badly on professional reputation, integrity or competence.`],
    [`能力`, `Competence`, `履行專業責任所需的知識、技能和經驗，需要持續保持。`, `The knowledge, skills and experience needed to carry out professional duties, which must be kept up.`]
  ]
});
