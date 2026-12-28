/* CFA Level III · Ethics · LM1 — Code of Ethics and Standards of Professional Conduct (original content; the Code and Standards are paraphrased) */
IF.addModule({
  id: 'l3et1',
  intro: [
    `Level III 的道德題，主角多是基金經理、財富顧問和公司主管。本單元由管理組合的角度重溫守則和七大準則，並提供一套分析個案的步驟。`,
    `At Level III, ethics cases mostly feature portfolio managers, wealth advisers and heads of firms. This module reviews the Code and the seven Standards from the point of view of someone running portfolios, and gives a method for working through a case.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`守則和準則：管理組合時的重點`, `The Code and Standards when you run portfolios`],
      blocks: [
        ['p', `<b>守則</b>有六項原則：以誠信、能力、勤勉和尊重待人；把專業誠信和客戶利益置於個人利益之上；作投資決定時合理謹慎、獨立判斷；以身作則並鼓勵他人；維護資本市場的誠信和可行性；持續提升專業能力。`, `The <b>Code</b> has six principles: act with integrity, competence, diligence and respect; put the profession's integrity and clients' interests above your own; use reasonable care and independent judgment; practise ethically and encourage others to; promote the integrity and viability of capital markets; and keep up your competence.`],
        ['tbl', { head: [[`準則`, `Standard`], [`基金經理最常遇到的問題`, `What portfolio managers most often face`]], rows: [
          [[`I 專業精神`, `I Professionalism`], [`各地法例不同；業績聲稱誇大；使用新工具的能力`, `Differing laws; overstated track records; competence with new tools`]],
          [[`II 資本市場誠信`, `II Integrity of Capital Markets`], [`由企業或貸款委員會得悉內幕；季末推高價格`, `Inside facts from companies or loan committees; marking up prices at quarter end`]],
          [[`III 對客戶責任`, `III Duties to Clients`], [`交易分配、投票、軟佣金、合適性、業績展示`, `Allocation, proxy voting, soft dollars, suitability, performance`]],
          [[`IV 對僱主責任`, `IV Duties to Employers`], [`離職帶走客戶；監督團隊`, `Taking clients when leaving; supervising a team`]],
          [[`V 投資分析和行動`, `V Analysis and Actions`], [`策略改變時通知客戶；分清事實與意見`, `Telling clients of changes; separating fact from opinion`]],
          [[`VI 利益衝突`, `VI Conflicts of Interest`], [`個人買賣、介紹費、董事職位`, `Personal trades, referral fees, directorships`]],
          [[`VII 會員責任`, `VII Members' responsibilities`], [`宣傳 CFA 資格；考試保密`, `How the designation is promoted; exam confidentiality`]]] }],
        ['p', `<b>專業操守計劃</b>：由紀律檢討委員會監管。調查可源於自行申報、書面投訴、傳媒、監考報告或網上監察。結果可以是不處分、警告信，或紀律處分，包括譴責、暫停會籍或撤銷資格。`, `The <b>Professional Conduct Program</b>, overseen by the Disciplinary Review Committee, may start an inquiry from self-disclosure, complaints, media, exam reports or online monitoring. It may end with no sanction, a cautionary letter or discipline such as censure, suspension or loss of the charter.`],
        ['key', `先問客戶利益，其次僱主，最後自己。市場誠信在所有人之上。`, `Clients come first, then the employer, then yourself. The integrity of markets stands above them all.`]
      ]
    },
    {
      id: 'l2',
      title: [`分析個案的步驟`, `Working through a case`],
      blocks: [
        ['ol', [`<b>誰有責任？</b>找出會員、客戶、僱主和其他受影響的人。`, `<b>事實是甚麼？</b>分開已知與推測。`, `<b>哪項準則適用？</b>一個行為可以同時牽涉多項。`, `<b>違反了沒有？</b>注意有沒有披露、同意和合理依據。`, `<b>應怎樣做？</b>停止、更正、上報、披露、記錄。`], [`<b>Who owes duties?</b> Identify the member, clients, employer and others affected.`, `<b>What are the facts?</b> Separate the known from the assumed.`, `<b>Which Standards apply?</b> One act may engage several.`, `<b>Is there a violation?</b> Look for disclosure, consent and a reasonable basis.`, `<b>What should be done?</b> Stop, correct, escalate, disclose, record.`]],
        ['ex', `例子：一個電郵，三項準則`, `Example: one email, three Standards`, `基金經理 Wen 把熱門新股全數分配給母親的收費帳戶和兩位大客戶，再電郵其他客戶說「申請不足額」。涉及：III(B) 公平交易（分配不公）；I(C) 失實陳述（虛假解釋）；III(A) 忠誠（把部分客戶利益置於其他之上）。母親的帳戶本身是正常收費客戶，按比例參與並無問題。`, `Manager Wen gives all of a hot new issue to his mother's fee-paying account and two large clients, then emails the rest that "the issue was undersubscribed". It engages III(B) fair dealing (allocation), I(C) misrepresentation (a false explanation) and III(A) loyalty (favouring some clients). His mother's account, as an ordinary fee-paying client, could properly have taken its pro rata share.`],
        ['w', 'sort', { title: [`最直接涉及哪一準則？`, `Which Standard is most directly engaged?`], cats: [[`III 客戶`, `III Clients`], [`IV 僱主`, `IV Employer`], [`VI 衝突`, `VI Conflicts`]], items: [
          [[`以客戶佣金購買辦公室家具`, `Buying office furniture with client commissions`], 0, [`客戶佣金只可用於有助投資決策的服務。`, `Client brokerage must benefit clients' investment decisions.`]],
          [[`收取轉介客戶的酬金但沒有告訴客戶`, `Taking a fee for a referral without telling the client`], 2, [`須披露介紹費。`, `Referral fees must be disclosed.`]],
          [[`離職前下載客戶名單`, `Downloading the client list before resigning`], 1, [`屬僱主財產。`, `It belongs to the employer.`]],
          [[`沒有定期更新客戶的 IPS`, `Never updating a client's IPS`], 0, [`涉及合適性。`, `This concerns suitability.`]],
          [[`先為自己買入，再為基金買入同一股票`, `Buying for yourself before the fund buys the same stock`], 2, [`違反交易優先次序。`, `It breaks priority of transactions.`]]] }],
        ['key', `每次都問：有沒有披露？有沒有同意？有沒有合理依據？`, `Always ask: was it disclosed, was there consent, was there a reasonable basis?`]
      ]
    }
  ],
  quiz: [
    [`利益衝突時，會員的優先次序應是：`, `When interests conflict, a member should put first:`, [[`客戶，然後僱主，最後自己`, `Clients, then employer, then self`], [`僱主，然後客戶，最後自己`, `Employer, then clients, then self`], [`自己，然後客戶，最後僱主`, `Self, then clients, then employer`]], 0, `市場誠信更高於三者。`, `Market integrity stands above all three.`],
    [`專業操守調查不可由哪項引起？`, `Which would NOT start a professional conduct inquiry?`, [[`書面投訴`, `A written complaint`], [`基金表現落後基準`, `A fund lagging its benchmark`], [`傳媒報道`, `A media report`]], 1, `表現欠佳本身不是違規。`, `Poor performance isn't itself misconduct.`],
    [`母親是經理的正常收費客戶。新股超額認購時，她的帳戶應：`, `A manager's mother is an ordinary fee-paying client. In an oversubscribed issue her account should:`, [[`因屬親屬而完全不獲分配`, `Receive nothing, being family`], [`因屬親屬而優先獲分配`, `Be served first, being family`], [`與其他客戶一樣按比例分配`, `Share pro rata like others`]], 2, `不可優待，亦不可歧視。`, `Neither favour nor penalise it.`],
    [`哪項屬守則的原則？`, `Which is a principle of the Code?`, [[`獨立作出專業判斷`, `Exercise independent judgment`], [`保證客戶回報`, `Guarantee client returns`], [`只投資上市證券`, `Invest only in listed securities`]], 0, `並要合理謹慎。`, `It goes with reasonable care.`],
    [`分析個案時，發現一項行為涉及兩項準則，應：`, `One act engages two Standards. You should:`, [[`只選較嚴重的一項`, `Pick only the more serious`], [`兩項分別分析`, `Analyse both separately`], [`視為沒有違反`, `Treat it as no violation`]], 1, `多項準則可以同時適用。`, `Several Standards may apply at once.`],
    [`最嚴重的紀律處分是：`, `The most severe disciplinary sanction is:`, [[`警告信`, `A cautionary letter`], [`公開譴責`, `Public censure`], [`撤銷特許資格`, `Revocation of the charter`]], 2, `另可終身禁止參加計劃。`, `A bar from the programme is also possible.`]
  ],
  terms: [
    [`道德守則`, `Code of Ethics`, `會員和考生須遵守的六項原則。`, `Six principles binding on members and candidates.`],
    [`專業操守計劃`, `Professional Conduct Program (PCP)`, `調查和執行準則的制度。`, `The system that investigates and enforces the Standards.`],
    [`紀律檢討委員會`, `Disciplinary Review Committee (DRC)`, `監管準則執行的委員會。`, `The committee that oversees enforcement.`],
    [`合理依據`, `Reasonable basis`, `以充分研究支持的投資行動。`, `Support from adequate research for an investment action.`],
    [`事實與推測`, `Fact versus assumption`, `分析個案時必須分開的兩類資料。`, `Two kinds of statement to be kept apart when analysing a case.`]
  ]
});
