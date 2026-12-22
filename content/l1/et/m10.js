/* CFA Level I · Ethical and Professional Standards · LM10 — Application of the Code and Standards: Level I (original content) */
IF.addModule({
  id: 'et10',
  intro: [
    `現實的道德問題往往同時涉及幾項準則。本單元以四個原創個案，練習怎樣找出相關的人和責任、判斷適用哪些準則、是否有違規，以及應該怎樣做；最後以一個總覽表重溫各項準則最常見的違規情況。`,
    `Real ethical problems often involve several Standards at once. This module works through four original cases to practise identifying the people and duties involved, which Standards apply, whether there is a breach and what should be done; it ends with a summary table of the most common breaches of each Standard.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`個案應用（一）：研究和交易`, `Cases I: research and trading`],
      blocks: [
        ['p', `分析個案時，可以按以下次序思考：誰受影響、對他們有甚麼責任；涉及哪些準則（通常不止一項）；行為是否違反準則；以及當事人和公司應該採取甚麼行動或程序。第一單元介紹的道德決策框架同樣適用。`,
              `When analysing a case, think in this order: who is affected and what duties are owed to them; which Standards are involved (usually more than one); whether the conduct breaches them; and what actions or procedures the person and the firm should adopt. The ethical decision framework from the first module applies here too.`],
        ['w', 'steps', {
          scenario: [
            `個案一：芷晴是證券行的研究分析員，負責分析即將上市的迅運物流。證券行是這次上市的主要承銷商。`,
            `Case 1: Tsz-ching is a research analyst at a securities firm, covering Swift Logistics, which is about to list. Her firm is the lead underwriter of the listing.`
          ],
          steps: [
            { title: [`分析員日`, `Analyst day`], q: [`迅運邀請她到海外度假村參加分析員日，機票和酒店全包。最合適的做法是？`, `Swift invites her to an analyst day at an overseas resort, with flights and hotel paid. What is most appropriate?`], opts: [
              { t: [`由證券行支付自己的機票和住宿，只接受與業務有關的合理安排`, `Have her firm pay her flights and hotel, accepting only reasonable business arrangements`], ok: true, fb: [`合適。這樣可以避免損害獨立和客觀，符合準則一 (B) 的指引。`, `Right. This avoids compromising independence and objectivity, in line with Standard I(B).`] },
              { t: [`接受全包行程，因為其他分析員都會去`, `Accept the paid trip, since other analysts are going`], ok: false, fb: [`被分析公司支付的豪華行程，可以合理預期會影響客觀性。`, `A lavish trip paid by the covered company could reasonably be expected to affect objectivity.`] },
              { t: [`拒絕出席，因為參加任何公司活動都會影響獨立性`, `Decline, since attending any company event harms independence`], ok: false, fb: [`參加公司活動本身沒有問題，關鍵是由誰付費和安排是否合理。`, `Attending company events is fine in itself; what matters is who pays and whether the arrangements are reasonable.`] }
            ] },
            { title: [`上市前股份`, `Pre-listing shares`], q: [`她透過朋友取得一小批迅運的上市前股份。應該怎樣處理？`, `Through a friend she obtained a small block of Swift's pre-listing shares. How should this be handled?`], opts: [
              { t: [`事先取得合規部門批准，並在研究報告中披露持股`, `Get compliance approval in advance and disclose the holding in her research`], ok: true, fb: [`合適。私人配售需要事先批准（準則六 (B)），持股要披露（準則六 (A)）。`, `Right. Private placements need prior approval (Standard VI(B)) and the holding must be disclosed (Standard VI(A)).`] },
              { t: [`不用處理，因為股份數量很少`, `Nothing, since the holding is small`], ok: false, fb: [`即使數量少，持有所分析的公司股份仍可能影響客觀性，要批准和披露。`, `Even a small holding in a covered company could affect objectivity and needs approval and disclosure.`] },
              { t: [`在報告發表前賣出，就不用披露`, `Sell before the report comes out, so no disclosure is needed`], ok: false, fb: [`先取得股份而不經批准已有問題；在報告前後買賣亦可能受禁售期限制。`, `Acquiring the shares without approval is already a problem, and trading around the report may be restricted by blackout periods.`] }
            ] },
            { title: [`發表報告`, `Publishing the report`], q: [`她的研究報告應披露甚麼？`, `What should her research report disclose?`], opts: [
              { t: [`證券行是這次上市的承銷商，以及她本人的持股`, `That her firm underwrites the listing, and her own holding`], ok: true, fb: [`合適。投資銀行關係和個人持股都可以合理預期會影響客觀性，必須顯眼地披露。`, `Right. Both the investment banking relationship and her holding could reasonably be expected to affect objectivity and must be disclosed prominently.`] },
              { t: [`只需披露她本人的持股`, `Only her own holding`], ok: false, fb: [`證券行作為承銷商亦是重要的利益衝突，需要披露。`, `The firm's role as underwriter is also a significant conflict that must be disclosed.`] },
              { t: [`不需要披露，因為報告的分析是獨立的`, `Nothing, since her analysis is independent`], ok: false, fb: [`即使分析獨立，客戶亦有權知道可能的利益衝突。`, `Even with independent analysis, clients are entitled to know about possible conflicts.`] }
            ] }
          ]
        }],
        ['w', 'steps', {
          scenario: [
            `個案二：家俊管理多個客戶帳戶，其中包括他母親的收費帳戶；他的個人帳戶亦持有 X 公司的股份。投資委員會決定明天在所有客戶帳戶賣出 X 公司的股份。`,
            `Case 2: Ka-chun manages several client accounts, including his mother's fee-paying account; his own account also holds shares of Company X. The investment committee decides to sell Company X in all client accounts tomorrow.`
          ],
          steps: [
            { title: [`個人帳戶`, `His own account`], q: [`他應該何時賣出自己帳戶的 X 公司股份？`, `When should he sell the Company X shares in his own account?`], opts: [
              { t: [`等客戶帳戶全部完成賣出後，按公司程序才賣出`, `After all client accounts have sold, following firm procedures`], ok: true, fb: [`合適。客戶的交易必須優先於個人交易（準則六 (B)）。`, `Right. Client trades must come before personal ones (Standard VI(B)).`] },
              { t: [`今天收市前先賣出，因為明天的賣盤會壓低股價`, `Today before the close, since tomorrow's selling will push the price down`], ok: false, fb: [`這是搶先交易，令自己優先於客戶。`, `That is front-running, putting himself ahead of clients.`] },
              { t: [`今天先賣出一半，明天再賣出餘下的一半`, `Sell half today and the rest tomorrow`], ok: false, fb: [`任何部分在客戶之前賣出，都屬於搶先交易。`, `Selling any part before clients is front-running.`] }
            ] },
            { title: [`母親的帳戶`, `His mother's account`], q: [`他母親的收費帳戶應該怎樣處理？`, `How should his mother's fee-paying account be handled?`], opts: [
              { t: [`與其他客戶帳戶一樣，按相同的程序同時賣出`, `Like other client accounts, sold at the same time by the same process`], ok: true, fb: [`合適。收費的家人帳戶要與其他客戶同等對待（準則三 (B)、六 (B)）。`, `Right. A fee-paying family account is treated like any other client (Standards III(B) and VI(B)).`] },
              { t: [`最後才處理，以表示客戶優先`, `Last, to show clients come first`], ok: false, fb: [`收費的家人帳戶本身就是客戶，不應受到不利對待。`, `A fee-paying family account is itself a client and must not be disadvantaged.`] },
              { t: [`最先處理，因為她是家人`, `First, because she is family`], ok: false, fb: [`優待家人的帳戶違反公平對待。`, `Favouring the family account breaches fair dealing.`] }
            ] },
            { title: [`分配成交價`, `Allocating fills`], q: [`賣盤分幾次成交，價格各有不同。應該怎樣分配？`, `The sale fills in several lots at different prices. How should the fills be allocated?`], opts: [
              { t: [`按比例分配，各帳戶取得相同的平均價`, `Pro rata, with every account getting the same average price`], ok: true, fb: [`合適。交易要公平分配給所有客戶（準則三 (B)）。`, `Right. Trades must be allocated fairly among all clients (Standard III(B)).`] },
              { t: [`把最好的成交價分給最大的客戶`, `Give the best prices to the largest clients`], ok: false, fb: [`優待大客戶違反公平對待。`, `Favouring large clients breaches fair dealing.`] },
              { t: [`按客戶以前來電下單的先後次序分配`, `By the order in which clients have phoned in the past`], ok: false, fb: [`分配應有預先訂明、公平的方法，例如按比例和平均價。`, `Allocation should follow a predetermined fair method, such as pro rata at the average price.`] }
            ] }
          ]
        }],
        ['key', `分析個案時，先找出受影響的人和責任，再找出所有相關的準則（一個情況常涉及多項），判斷是否違反，並建議行動和程序。個案一涉及獨立和客觀、私人配售的批准和利益衝突的披露；個案二涉及交易的優先次序、家人帳戶和公平分配。`,
                `To analyse a case, identify the people affected and the duties owed, find every relevant Standard (one situation often involves several), decide whether there is a breach, and recommend actions and procedures. Case 1 involves independence and objectivity, approval of private placements and disclosure of conflicts; Case 2 involves priority of transactions, family accounts and fair allocation.`]
      ]
    },
    {
      id: 'l2',
      title: [`個案應用（二）：轉職和考生身份`, `Cases II: changing jobs and candidacy`],
      blocks: [
        ['w', 'steps', {
          scenario: [
            `個案三：立賢在一家資產管理公司管理一隻平衡基金五年，表現出色，現準備轉到另一家競爭對手公司。他沒有簽署不競爭協議。`,
            `Case 3: Lap-yin has managed a balanced fund at an asset manager for five years with strong results, and is about to move to a competitor. He has not signed a non-compete agreement.`
          ],
          steps: [
            { title: [`自己建立的模型`, `The model he built`], q: [`他想把自己為基金建立的資產配置模型帶到新公司。可以嗎？`, `He wants to take the asset allocation model he built for the fund to his new firm. May he?`], opts: [
              { t: [`不可以；模型屬於前僱主，他可以在新公司憑知識重新建立`, `No; the model belongs to his employer, though he may rebuild it from his knowledge at the new firm`], ok: true, fb: [`合適。為僱主完成的工作成果和記錄屬於僱主（準則四 (A)、五 (C)）。`, `Right. Work product and records created for the employer belong to the employer (Standards IV(A) and V(C)).`] },
              { t: [`可以，因為模型是他獨自開發的`, `Yes, since he developed it alone`], ok: false, fb: [`即使由他獨自開發，為僱主完成的成果仍屬於僱主。`, `Even if he built it alone, work done for the employer belongs to the employer.`] },
              { t: [`可以，只要不告訴新公司模型的來源`, `Yes, as long as he hides its origin from the new firm`], ok: false, fb: [`隱瞞來源只會令問題更嚴重。`, `Hiding the source only makes matters worse.`] }
            ] },
            { title: [`展示過往表現`, `Showing past performance`], q: [`新公司想在宣傳資料中展示他過去五年的基金回報。應該怎樣做？`, `The new firm wants to show his five-year fund returns in its marketing. How should this be done?`], opts: [
              { t: [`只可以在有支持記錄、並清楚說明表現是在前公司取得時展示`, `Only with supporting records and a clear statement that it was achieved at his former firm`], ok: true, fb: [`合適。表現資料要公平、準確和完整（準則三 (D)）。`, `Right. Performance information must be fair, accurate and complete (Standard III(D)).`] },
              { t: [`直接當作新公司的表現展示`, `Present it as the new firm's own performance`], ok: false, fb: [`把前公司的表現當作新公司的表現，屬失實陳述。`, `Presenting the former firm's results as the new firm's is a misrepresentation.`] },
              { t: [`只展示表現最好的三年`, `Show only the best three years`], ok: false, fb: [`挑選期間違反公平和完整的要求。`, `Cherry-picking periods breaches the fair and complete requirement.`] }
            ] },
            { title: [`聯絡客戶`, `Contacting clients`], q: [`他可以怎樣聯絡以前的客戶？`, `How may he contact his former clients?`], opts: [
              { t: [`離職後憑記憶和公開資料聯絡他們`, `After leaving, from memory and public sources`], ok: true, fb: [`合適。沒有不競爭協議時，這是可以接受的（準則四 (A)）。`, `Right. Without a non-compete, this is acceptable (Standard IV(A)).`] },
              { t: [`離職前先聯絡客戶，邀請他們一起轉公司`, `Before leaving, inviting them to move with him`], ok: false, fb: [`離職前招攬客戶違反對僱主的忠誠。`, `Soliciting clients before leaving breaches loyalty to the employer.`] },
              { t: [`使用從公司系統匯出的客戶名單`, `Using a client list exported from the firm's system`], ok: false, fb: [`客戶名單是僱主的記錄，不可以帶走或使用。`, `The client list is the employer's record and may not be taken or used.`] }
            ] }
          ]
        }],
        ['w', 'steps', {
          scenario: [
            `個案四：詠琪是投資分析員，已報考即將舉行的 CFA 課程第二級考試。`,
            `Case 4: Wing-kei is an investment analyst registered for the upcoming Level II exam of the CFA Program.`
          ],
          steps: [
            { title: [`履歷`, `Résumé`], q: [`她的履歷應該怎樣描述自己？`, `How should her résumé describe her?`], opts: [
              { t: [`「CFA 課程第二級考生」`, `"Level II candidate in the CFA Program"`], ok: true, fb: [`合適。她已報考下一次考試，可以如此描述（準則七 (B)）。`, `Right. She is registered for the next exam, so she may say this (Standard VII(B)).`] },
              { t: [`「CFA 第二級」`, `"CFA Level II"`], ok: false, fb: [`沒有部分資格，這樣寫會誤導。`, `There is no partial designation, so this misleads.`] },
              { t: [`「CFA（預計 2027 年取得）」`, `"CFA (expected 2027)"`], ok: false, fb: [`不可以暗示必定或已經取得資格。`, `She must not imply she will certainly obtain, or already has, the designation.`] }
            ] },
            { title: [`考試之後`, `After the exam`], q: [`考試後，有人在討論區問考了哪些課題。她應該怎樣做？`, `After the exam, someone on a forum asks which topics came up. What should she do?`], opts: [
              { t: [`不透露任何課題、公式或題目的資料`, `Reveal nothing about topics, formulas or questions`], ok: true, fb: [`合適。這些都是保密的考試資料（準則七 (A)）。`, `Right. These are confidential exam information (Standard VII(A)).`] },
              { t: [`透露考得最多的兩個科目，幫助明年的考生`, `Name the two most-tested subjects to help next year's candidates`], ok: false, fb: [`透露考了哪些課題違反準則七 (A)，即使出於好意。`, `Revealing which topics were tested breaches Standard VII(A), however well meant.`] },
              { t: [`憑記憶寫出一兩道題目的大意，因為考試已經結束`, `Describe a question or two from memory, since the exam is over`], ok: false, fb: [`考試結束後，題目仍然是保密資料。`, `Questions remain confidential after the exam.`] }
            ] },
            { title: [`報告的字句`, `Wording in a report`], q: [`上司要求她在研究報告中寫上「本分析由 CFA 專業人士撰寫，回報有保證」。她應該怎樣做？`, `Her boss asks her to add "written by a CFA professional; returns guaranteed" to a research report. What should she do?`], opts: [
              { t: [`拒絕，因為暗示表現較佳和保證回報都屬誤導`, `Refuse, since implying superior skill and guaranteeing returns both mislead`], ok: true, fb: [`合適。這同時違反準則七 (B) 和一 (C)；她亦不是持證人。`, `Right. It would breach Standards VII(B) and I(C), and she is not a charterholder.`] },
              { t: [`照做，因為她即將取得資格`, `Comply, since she will soon have the designation`], ok: false, fb: [`她尚未取得資格，而且保證回報屬失實陳述。`, `She does not hold the designation, and guaranteeing returns is a misrepresentation.`] },
              { t: [`改成「由 CFA 考生撰寫，回報有保證」`, `Change it to "written by a CFA candidate; returns guaranteed"`], ok: false, fb: [`保證回報仍屬失實陳述，亦誇大了考生身份的意義。`, `Guaranteed returns are still a misrepresentation, and it exaggerates what candidacy means.`] }
            ] }
          ]
        }],
        ['h3', `總覽：常見的違規情況`, `Summary: common breaches`],
        ['tbl', {
          head: [[`準則`, `Standard`], [`常見的違規情況`, `Common breaches`]],
          rows: [
            [[`一、專業精神`, `I. Professionalism`], [`未有劃清界線、接受影響客觀性的禮物、抄襲、保證回報、工作以外的欺詐行為、處理超出能力的工作`, `Failing to dissociate, accepting gifts that affect objectivity, plagiarism, guaranteeing returns, fraud outside work, taking on work beyond one's competence`]],
            [[`二、資本市場的誠信`, `II. Capital markets`], [`根據重大非公開資訊交易或轉告他人、炒高放售、對敲交易、推高收市價`, `Trading on or passing on material nonpublic information, pump and dump, wash trades, marking the close`]],
            [[`三、對客戶的責任`, `III. Clients`], [`以客戶佣金換取無關的利益、不公平分配新股、不適合的投資、挑選最好的表現、洩露客戶資料`, `Using client brokerage for unrelated benefits, unfair new-issue allocation, unsuitable investments, cherry-picked performance, leaking client information`]],
            [[`四、對僱主的責任`, `IV. Employers`], [`離職前招攬客戶或帶走記錄、未經書面同意接受額外報酬、監督不足`, `Soliciting clients or taking records before leaving, extra pay without written consent, inadequate supervision`]],
            [[`五、投資分析、建議和行動`, `V. Analysis and actions`], [`盲目依賴第三方研究或模型、未通知投資程序的改變、把意見當作事實、沒有保存記錄`, `Relying blindly on third-party research or models, not disclosing process changes, presenting opinion as fact, not keeping records`]],
            [[`六、利益衝突`, `VI. Conflicts`], [`未披露持股或業務關係、搶先交易、未披露轉介費`, `Undisclosed holdings or business ties, front-running, undisclosed referral fees`]],
            [[`七、會員或考生的責任`, `VII. Members and candidates`], [`洩露考試資料、違反考試規則、把 CFA 當作名詞、使用部分資格、暗示表現較佳`, `Revealing exam information, breaking exam rules, using CFA as a noun, partial designations, implying superior performance`]]
          ]
        }],
        ['key', `個案三涉及僱主的工作成果和記錄、轉職後展示表現的條件，以及離職前後聯絡客戶的界線；個案四涉及考生身份的描述、考試資料的保密，以及誇大資格和保證回報。總覽表列出每項準則最常見的違規情況，可作溫習之用。`,
                `Case 3 covers the employer's work product and records, the conditions for showing past performance after a move, and the line on contacting clients before and after leaving; Case 4 covers describing candidacy, keeping exam information confidential, and exaggerating qualifications and guaranteeing returns. The summary table lists the most common breaches of each Standard for revision.`]
      ]
    }
  ],
  quiz: [
    [`分析員接受她所分析的公司送出的名貴手錶。最直接涉及哪一項準則？`, `An analyst accepts an expensive watch from a company she covers. Which Standard is most directly involved?`,
      [[`準則一 (B) 獨立和客觀`, `Standard I(B), Independence and Objectivity`], [`準則五 (C) 保存記錄`, `Standard V(C), Record Retention`], [`準則七 (A) 參與計劃時的操守`, `Standard VII(A), Conduct in CFA Programs`]], 0,
      `來自被分析公司的貴重禮物，可以合理預期會損害獨立性和客觀性。`, `A valuable gift from a covered company could reasonably be expected to compromise independence and objectivity.`],
    [`經理在客戶的認購未能足額分配時，先為自己的帳戶認購熱門新股。這最直接違反哪些準則？`, `A manager takes hot new-issue shares for his own account while client orders go unfilled. Which Standards does this most directly breach?`,
      [[`準則三 (B) 公平對待和六 (B) 交易的優先次序`, `III(B) Fair Dealing and VI(B) Priority of Transactions`], [`準則一 (A) 法律知識和五 (C) 保存記錄`, `I(A) Knowledge of the Law and V(C) Record Retention`], [`準則七 (A) 和七 (B)`, `VII(A) and VII(B)`]], 0,
      `客戶未獲滿足時先照顧自己，既不公平，亦令個人交易優先於客戶。`, `Serving himself while clients go unfilled is unfair and puts his own trades ahead of clients'.`],
    [`基金經理在給客戶的季度報告中，大段使用另一家公司的分析而沒有註明出處。這違反哪一項準則？`, `In a quarterly client report, a manager uses long passages of another firm's analysis without credit. Which Standard does this breach?`,
      [[`準則一 (C) 失實陳述`, `Standard I(C), Misrepresentation`], [`準則二 (B) 操縱市場`, `Standard II(B), Market Manipulation`], [`準則四 (B) 額外報酬安排`, `Standard IV(B), Additional Compensation`]], 0,
      `使用別人的研究而不註明出處屬於抄襲，是失實陳述。`, `Using others' research without credit is plagiarism, a form of misrepresentation.`],
    [`分析員從一家公司的財務總監口中得知盈利將大幅遜於預期，隨即為客戶賣出這家公司的股份。這違反哪一項準則？`, `An analyst learns from a company's CFO that earnings will badly miss expectations, and immediately sells the shares for clients. Which Standard does this breach?`,
      [[`準則二 (A) 重大非公開資訊`, `Standard II(A), Material Nonpublic Information`], [`準則三 (C) 適合性`, `Standard III(C), Suitability`], [`準則五 (B) 與客戶溝通`, `Standard V(B), Communication with Clients`]], 0,
      `即使為了客戶利益，根據重大非公開資訊交易仍然違反準則二 (A)。`, `Even on clients' behalf, trading on material nonpublic information breaches Standard II(A).`],
    [`監督者多次接到警告，指一名下屬搶先交易，卻沒有採取任何行動。監督者最直接違反哪一項準則？`, `A supervisor is warned several times that a subordinate is front-running but does nothing. Which Standard does the supervisor most directly breach?`,
      [[`準則四 (C) 監督者的責任`, `Standard IV(C), Responsibilities of Supervisors`], [`準則四 (A) 忠誠`, `Standard IV(A), Loyalty to the employer`], [`準則六 (C) 轉介費`, `Standard VI(C), Referral Fees paid or received`]], 0,
      `監督者要合理確保下屬守規，得知違規後要調查並防止再犯。`, `Supervisors must make reasonable efforts to ensure compliance, and investigate and prevent repeats once aware.`],
    [`基金改用量化模型選股，卻沒有通知客戶。這違反哪一項準則？`, `A fund switches to a quantitative stock-selection model without telling clients. Which Standard does this breach?`,
      [[`準則五 (B) 與客戶和潛在客戶溝通`, `Standard V(B), Communication with Clients`], [`準則二 (A) 重大非公開資訊`, `Standard II(A), Material Nonpublic Information`], [`準則七 (B) 提及 CFA 資格`, `Standard VII(B), Reference to the Designation`]], 0,
      `可能有重大影響的投資程序改變，必須及時向客戶披露。`, `Changes that could materially affect the investment process must be disclosed promptly.`],
    [`理財顧問把客戶轉介給按揭經紀，每宗收取回贈，卻沒有告訴客戶。這違反哪一項準則？`, `An adviser refers clients to a mortgage broker for a rebate on each deal without telling the clients. Which Standard does this breach?`,
      [[`準則六 (C) 轉介費`, `Standard VI(C), Referral Fees`], [`準則三 (E) 保密`, `Standard III(E), Confidentiality`], [`準則一 (E) 能力`, `Standard I(E), Competence`]], 0,
      `因推介服務而收取的報酬，必須事先向客戶和僱主披露。`, `Compensation for recommending services must be disclosed to clients and the employer in advance.`],
    [`一位已報考下一次第三級考試的人，在履歷寫上「CFA 課程第三級考生」。這是否符合準則？`, `Someone registered for the next Level III exam writes "Level III candidate in the CFA Program" on her résumé. Does this comply?`,
      [[`符合，因為她已報考下一次考試`, `Yes: she is registered for the next exam`], [`違反準則七 (B)，因為考生不可以提及課程`, `No, VII(B): candidates may not mention the program`], [`違反準則七 (A)，因為洩露了考試資料`, `No, VII(A): it reveals exam information`]], 0,
      `已報考下一次考試的人可以如此描述自己，這並不誇大考生身份。`, `Someone registered for the next exam may describe herself this way; it does not exaggerate candidacy.`]
  ],
  terms: [
    [`受信責任`, `Fiduciary duty`, `為他人管理資產時，把對方利益放在首位並審慎行事的法律和道德責任。`, `The legal and ethical duty, when managing assets for others, to put their interests first and act prudently.`],
    [`審慎人士標準`, `Prudent person standard`, `以一位處於相同職位的審慎人士應有的謹慎、技能和勤勉行事。`, `Acting with the care, skill and diligence a prudent person in the same role would use.`],
    [`最佳執行`, `Best execution`, `為客戶交易爭取在價格、成本、速度等各方面最有利的整體結果。`, `Seeking the best overall result for client trades across price, cost, speed and other factors.`],
    [`盡職審查`, `Due diligence`, `在作出決定前，對投資、研究、模型或外部顧問作合理的調查和評估。`, `Reasonable investigation and assessment of an investment, research, model or outside adviser before deciding.`],
    [`合規主任`, `Compliance officer`, `負責監督公司遵守法規和內部政策的人員。`, `The person responsible for overseeing a firm's compliance with regulations and internal policies.`],
    [`道德個案分析`, `Ethics case analysis`, `找出受影響者和責任、相關準則、是否違規，以及應採取的行動和程序。`, `Identifying those affected and the duties owed, the relevant Standards, whether there is a breach, and the actions and procedures needed.`]
  ]
});
