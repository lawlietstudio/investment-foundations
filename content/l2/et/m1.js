/* CFA Level II · Ethics · LM1 — Code of Ethics and Standards of Professional Conduct (original content; the Standards are paraphrased) */
IF.addModule({
  id: 'l2et1',
  intro: [
    `Level II 的道德題不考背誦，而是給你一段情節，問誰違反了哪一項。本單元重溫守則和七項準則的架構，並建立一套分析個案的步驟，供以後各單元使用。`,
    `Level II ethics questions don't test recall. They give a story and ask who broke what. This module reviews the Code and the seven Standards and sets up a way of analysing cases to use throughout the topic.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`守則、準則和執行`, `Code, Standards and enforcement`],
      blocks: [
        ['p', `<b>道德守則</b>是六項原則：以誠信、能力、勤勉、尊重和合乎道德的方式行事；把投資專業和客戶利益放在個人利益之上；作出獨立、審慎的專業判斷；以身作則並鼓勵他人；促進資本市場的誠信和活力；保持並提升專業能力。`, `The <b>Code of Ethics</b> has six principles: act with integrity, competence, diligence and respect; put the profession and clients before yourself; use care and independent judgement; practise ethically and encourage others to; promote the integrity and viability of capital markets; and maintain and improve competence.`],
        ['tbl', { head: [[`準則`, `Standard`], [`分項`, `Subsections`]], rows: [
          [[`I 專業操守`, `I Professionalism`], [`A 認識法律；B 獨立客觀；C 失實陳述；D 行為不當；E 能力`, `A Knowledge of the law; B Independence and objectivity; C Misrepresentation; D Misconduct; E Competence`]],
          [[`II 資本市場誠信`, `II Integrity of capital markets`], [`A 重大非公開資料；B 操縱市場`, `A Material nonpublic information; B Market manipulation`]],
          [[`III 對客戶的責任`, `III Duties to clients`], [`A 忠誠、審慎、謹慎；B 公平交易；C 適合性；D 業績陳述；E 保密`, `A Loyalty, prudence and care; B Fair dealing; C Suitability; D Performance presentation; E Confidentiality`]],
          [[`IV 對僱主的責任`, `IV Duties to employers`], [`A 忠誠；B 額外報酬安排；C 主管責任`, `A Loyalty; B Additional compensation; C Responsibilities of supervisors`]],
          [[`V 投資分析、建議和行動`, `V Analysis, recommendations, actions`], [`A 勤勉和合理基礎；B 與客戶溝通；C 保存紀錄`, `A Diligence and reasonable basis; B Communication; C Record retention`]],
          [[`VI 利益衝突`, `VI Conflicts of interest`], [`A 避免或披露衝突；B 交易優先次序；C 轉介費`, `A Avoid or disclose conflicts; B Priority of transactions; C Referral fees`]],
          [[`VII 會員和考生的責任`, `VII Responsibilities as a member or candidate`], [`A 參與計劃的行為；B 提及 CFA 名銜`, `A Conduct as participants; B References to the CFA designation`]]] }],
        ['p', `<b>執行</b>：專業操守計劃可因投訴、自行申報、媒體報道、考試監察等展開調查。調查可以不予處分、發警告信，或向紀律小組提出處分建議，包括公開譴責、暫停會籍或撤銷名銜。`, `<b>Enforcement</b>: the Professional Conduct Program may open an inquiry from complaints, self-disclosure, media reports or exam monitoring. It can end with no action, a cautionary letter, or proposed sanctions such as public censure, suspension or loss of the charter.`],
        ['key', `先記分項名稱，才能在情節中快速找到對應的準則。`, `Know the subsection names so you can match a story to a Standard quickly.`]
      ]
    },
    {
      id: 'l2',
      title: [`分析個案的方法`, `A way to analyse cases`],
      blocks: [
        ['ol', [`<b>誰</b>：每個人物的角色，受哪些責任約束？`, `<b>做了甚麼</b>：列出每個行為，不要合併。`, `<b>哪項準則</b>：每個行為可能涉及多於一項。`, `<b>有沒有違反</b>：披露、同意、合理基礎是否足夠？`, `<b>應該怎樣做</b>：最能防止問題的做法。`], [`<b>Who</b>: what is each person's role and duty?`, `<b>What</b>: list every action separately.`, `<b>Which Standard</b>: one action may touch several.`, `<b>Was it broken</b>: were disclosure, consent and reasonable basis enough?`, `<b>What should have happened</b>: the practice that best prevents it.`]],
        ['h3', `容易混淆的三組`, `Three easily confused pairs`],
        ['ul', [`<b>必須與建議</b>：準則是「必須」；許多合規程序只是「建議」，沒有做不等於違反。例如公司沒有限制名單，不一定違規，但利用重大非公開資料交易就一定違規。`, `<b>I(D) 與個人行為</b>：公民抗命或個人破產未必違反；涉及不誠實或損害專業聲譽才算。`, `<b>披露能否解決問題</b>：利益衝突可以靠披露處理；內幕交易、操縱市場和失實陳述則不能靠披露免責。`], [`<b>Required or recommended</b>: Standards bind; many compliance procedures are only recommended, so omitting them isn't itself a violation. A firm with no restricted list may be fine, but trading on material nonpublic information never is.`, `<b>I(D) and private life</b>: civil disobedience or personal bankruptcy need not be violations; dishonesty or harm to professional reputation is.`, `<b>Can disclosure cure it?</b> Conflicts can be handled by disclosure. Insider trading, manipulation and misrepresentation can't.`]],
        ['ex', `例子：一段情節，三個行為`, `Example: one story, three actions`, `分析員 Ruiz 持有某公司股票，沒有告訴僱主。他在報告寫「分析員估計盈利增長 20%」，但沒有說明是管理層的數字。報告發出前一日，他把建議告訴一位大客戶。三個行為分別涉及 VI(A)（未披露衝突）、I(C)（把他人估計當作自己的）和 III(B)（不公平對待客戶）。`, `Analyst Ruiz owns shares in a company and hasn't told his employer. His report says "we estimate 20% earnings growth" without saying the figure is management's. A day before release he tells one large client his recommendation. The three actions involve VI(A) (undisclosed conflict), I(C) (passing off another's estimate) and III(B) (unfair dealing).`],
        ['w', 'sort', { title: [`只靠披露，可以解決嗎？`, `Can disclosure alone settle it?`], cats: [[`可以`, `Yes`], [`不可以`, `No`]], items: [
          [[`分析員持有所推薦公司的少量股票`, `An analyst owns a few shares of a company they recommend`], 0, [`向僱主和客戶充分披露（僱主亦可能禁止）。`, `Full disclosure to employer and clients, though the employer may still forbid it.`]],
          [[`根據未公布的收購消息買入`, `Buying on news of an unannounced takeover`], 1, [`不可利用重大非公開資料交易。`, `Trading on material nonpublic information is banned.`]],
          [[`因轉介客戶收取費用`, `Receiving a fee for referring a client`], 0, [`要在訂約前向各方披露。`, `Disclose it to all parties before the agreement.`]],
          [[`散播虛假消息推高股價`, `Spreading false rumours to lift a price`], 1, [`屬操縱市場。`, `That is market manipulation.`]]] }],
        ['key', `逐個行為判斷：誰、做了甚麼、哪項準則、有沒有違反、應該怎樣做。`, `Judge action by action: who, what, which Standard, broken or not, and what should have been done.`]
      ]
    }
  ],
  quiz: [
    [`哪項屬於準則 III「對客戶的責任」？`, `Which falls under Standard III, Duties to Clients?`, [[`公平交易`, `Fair dealing`], [`保存紀錄`, `Record retention`], [`轉介費`, `Referral fees`]], 0, `III(B)。`, `It is III(B).`],
    [`公司沒有設立限制名單。這本身：`, `A firm has no restricted list. By itself this is:`, [[`違反準則 II(A)`, `A clear violation of II(A)`], [`不違反，但設立是建議做法`, `No violation, though one is advised`], [`違反準則 VI(B)`, `A clear violation of VI(B)`]], 1, `程序屬建議，濫用資料才是違反。`, `The procedure is recommended; misusing information is the violation.`],
    [`哪種情況不能靠披露解決？`, `Which can't be cured by disclosure?`, [[`收取轉介費`, `Receiving a referral fee`], [`擔任客戶公司的董事`, `Sitting on a client's board`], [`利用內幕消息交易`, `Trading on inside information`]], 2, `任何披露都不能使內幕交易合規。`, `No disclosure makes insider trading acceptable.`],
    [`分析員因和平示威被捕，以表達個人信念。這：`, `An analyst is arrested at a peaceful protest over personal beliefs. This:`, [[`通常不違反準則 I(D)`, `Usually doesn't violate I(D)`], [`必定違反準則 I(D)`, `Always violates I(D)`], [`違反準則 I(E)`, `Violates I(E)`]], 0, `沒有涉及不誠實或專業能力。`, `It involves no dishonesty and doesn't reflect on professional competence.`],
    [`2024 年起新增的準則 I 分項是？`, `Which subsection of Standard I was added from 2024?`, [[`行為不當`, `Misconduct`], [`能力`, `Competence`], [`失實陳述`, `Misrepresentation`]], 1, `I(E) 要求具備並維持履行職責所需的能力。`, `I(E) requires the competence needed for one's role.`],
    [`專業操守計劃的調查不會導致哪項結果？`, `Which can't result from a Professional Conduct Program inquiry?`, [[`發出警告信`, `A cautionary letter`], [`暫停會籍`, `Suspension of membership`], [`判處監禁`, `A prison sentence`]], 2, `刑罰由法院決定。`, `Criminal penalties are for the courts.`],
    [`分析個案時，最合適的做法是？`, `When analysing a case, it is best to:`, [[`逐個行為分開判斷`, `Judge each action separately`], [`只找最嚴重的一個違規`, `Find only the worst violation`], [`假設所有人都違規`, `Assume everyone is at fault`]], 0, `一段情節常有多個行為，部分完全合規。`, `Stories often hold several actions, some fully compliant.`],
    [`把管理層的盈利預測寫成「我們的估計」，最直接違反：`, `Presenting management's forecast as "our estimate" most directly violates:`, [[`III(E) 保密`, `III(E) Confidentiality`], [`I(C) 失實陳述`, `I(C) Misrepresentation`], [`VI(C) 轉介費`, `VI(C) Referral fees`]], 1, `把他人的成果當作自己的。`, `It passes off someone else's work as your own.`]
  ],
  terms: [
    [`道德守則`, `Code of Ethics`, `CFA Institute 會員和考生必須遵守的六項原則。`, `Six principles binding CFA Institute members and candidates.`],
    [`專業操守計劃`, `Professional Conduct Program (PCP)`, `負責執行守則和準則的機制。`, `The body that enforces the Code and Standards.`],
    [`警告信`, `Cautionary letter`, `調查後不作正式處分而發出的書面警告。`, `A written warning ending an inquiry without formal sanction.`],
    [`建議程序`, `Recommended procedures`, `有助防止違規但不是強制的做法。`, `Practices that help prevent violations but aren't mandatory.`]
  ]
});
