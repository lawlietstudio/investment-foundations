/* CFA Level II · Ethics · LM6 — Standard V: Investment Analysis, Recommendations, and Actions (original content; the Standards are paraphrased) */
IF.addModule({
  id: 'l2et6',
  intro: [
    `一個建議可以錯，但不可以沒有根據。準則 V 要求分析有合理基礎，溝通時分清事實與意見、說明風險，並保存紀錄。本單元特別處理外來研究、量化模型和小組研究。`,
    `A recommendation may turn out wrong, but it can't be groundless. Standard V demands a reasonable basis, clear communication that separates fact from opinion and explains risk, and records. This module looks closely at third-party research, quantitative models and group research.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`合理基礎`, `A reasonable basis`],
      blocks: [
        ['p', `<b>V(A) 勤勉和合理基礎</b>：在分析、建議和行動中要勤勉、獨立、徹底，並有適當研究支持。所需程度視乎產品、策略和自己在決策中的角色。`, `<b>V(A) Diligence and reasonable basis</b>: be diligent, independent and thorough, with research to support each analysis, recommendation or action. How much is enough depends on the product, the strategy and your role in the decision.`],
        ['tbl', { head: [[`情況`, `Situation`], [`要做甚麼`, `What to do`]], rows: [
          [[`使用外間或其他部門的研究`, `Using third-party or another team's research`], [`查核假設、嚴謹程度、日期、客觀性；如公司已有審核程序，可以依賴`, `Check assumptions, rigour, date and objectivity; you may rely on a firm's vetting process`]],
          [[`使用量化模型`, `Using quantitative models`], [`毋須是專家，但要明白假設、限制和輸入；測試極端情景`, `You needn't be an expert, but must understand assumptions, limits and inputs; test extreme scenarios`]],
          [[`設計模型`, `Building models`], [`要求更高：上線前測試，包括肥尾和少見情況`, `A higher bar: test before launch, including tails and rare events`]],
          [[`揀選外聘顧問`, `Choosing external advisers`], [`查核守則、合規、業績準確性和策略是否一致`, `Check their code, compliance, performance record and whether they stick to strategy`]],
          [[`小組研究，自己不同意結論`, `Group research where you disagree`], [`如過程合理，毋須除名；可記錄不同意見`, `If the process was sound, you needn't remove your name; you may record your dissent`]]] }],
        ['p', `合理基礎看的是<b>決定當時</b>的過程，不是事後結果。跌價的建議未必違規；碰巧賺錢的貼士仍可能違規。`, `A reasonable basis is judged on the <b>process at the time</b>, not the result. A losing recommendation may be fine, and a lucky tip that made money may still be a violation.`],
        ['ex', `例子：用別人的模型`, `Example: someone else's model`, `Femi 用供應商的信用模型評估房貸證券，沒有詢問模型是否假設樓價不會下跌。樓價下跌後，損失遠超模型所示。Femi 違反 V(A)：不需要知道每行程式碼，但關鍵假設必須了解並測試。`, `Femi rates mortgage securities with a vendor's credit model and never asks whether it assumes house prices can't fall. They do, and losses far exceed the model's. Femi violates V(A): he needn't know every line of code, but he must know and test the key assumptions.`],
        ['key', `看過程，不看結果。使用模型要明白假設和限制。過程合理的小組研究，不同意亦可保留署名。`, `Judge process, not outcome. Know a model's assumptions and limits. With sound group research you may dissent and keep your name on it.`]
      ]
    },
    {
      id: 'l2',
      title: [`溝通、紀錄和個案`, `Communication, records and a case`],
      blocks: [
        ['p', `<b>V(B) 與客戶溝通</b>要做到：披露投資<b>過程</b>的基本形式和原則，並<b>及時</b>通知重大改變；披露重大<b>限制和風險</b>；指出分析中的<b>重要因素</b>；<b>區分事實與意見</b>。預測屬意見，不是事實。可以寫簡短報告，但要說明備有詳細資料。2024 年起，亦要披露所提供服務的性質和費用。`, `<b>V(B) Communication</b> requires you to: disclose the basic format and principles of the investment <b>process</b> and <b>promptly</b> report material changes; disclose significant <b>limits and risks</b>; identify the <b>important factors</b>; and <b>separate fact from opinion</b>. A forecast is an opinion. Reports may be brief if you say more is available. Since 2024 you must also disclose the nature and cost of your services.`],
        ['p', `<b>V(C) 保存紀錄</b>：保存支持分析和決定的紀錄，形式不限（紙本或電子，包括電郵和訊息）。紀錄<b>屬於公司</b>，離職不可帶走；在新公司要重新蒐集支持資料。沒有監管或公司規定時，建議至少保存<b>七年</b>。`, `<b>V(C) Record retention</b>: keep records supporting analyses and decisions, in any form, emails and messages included. They <b>belong to the firm</b>: you can't take them when you leave and must rebuild support at a new firm. Absent regulation or firm policy, keep them for at least <b>seven years</b>.`],
        ['h3', `個案：Verity 基金改變策略`, `Case: Verity changes strategy`],
        ['p', `Verity 基金一向投資大型價值股。量化主管 Sofia 在三月加入一個利用社交媒體情緒的模型，並把小型股上限由 5% 提高至 25%。她打算在年底報告才通知客戶。她的報告又寫：「模型顯示盈利明年將增長 18%。」她沒有儲存模型所用的原始數據，因為「數據隨時可以再下載」。`, `Verity has always held large value stocks. In March quant head Sofia adds a model using social media sentiment and lifts the small-cap limit from 5% to 25%. She plans to tell clients in the annual report. Her note says: "The model shows earnings will grow 18% next year." She keeps no copy of the raw data, since "it can be downloaded again any time".`],
        ['ul', [`策略改變沒有及時披露：違反 V(B)；亦可能違反 III(C)，因為投資偏離所述策略。`, `把預測寫成確定事實：違反 V(B)。應寫「模型估計……」，並說明假設。`, `沒有保存數據：違反 V(C)。社交媒體數據可能被刪除或修改。`], [`Late disclosure of the change violates V(B), and possibly III(C), since the fund strayed from its stated strategy.`, `Stating a forecast as certain violates V(B). Write "the model estimates…" and give the assumptions.`, `Not keeping the data violates V(C). Social media data can be deleted or edited.`]],
        ['key', `策略改變要及時通知。預測寫成估計。紀錄屬公司，一般保存至少七年。`, `Report strategy changes promptly. Word forecasts as estimates. Records belong to the firm and are generally kept seven years or more.`]
      ]
    }
  ],
  quiz: [
    [`有研究支持的買入建議，其後股價大跌。分析員：`, `A well-researched buy call is followed by a sharp fall. The analyst:`, [[`必定違反 V(A)`, `Must have violated V(A)`], [`不一定違規`, `Hasn't necessarily erred`], [`違反 III(C)`, `Must have violated III(C)`]], 1, `看決定當時的過程。`, `The process at the time is what counts.`],
    [`小組成員不同意報告結論，但認為研究過程嚴謹。成員：`, `A team member disagrees with a report's conclusion but thinks the research was rigorous. They:`, [[`可以保留署名`, `May keep their name on it`], [`必須辭職`, `Must resign`], [`必須公開反對`, `Must object publicly`]], 0, `可把不同意見記錄在案。`, `The dissent can be put on record.`],
    [`沒有監管或公司規定時，建議紀錄保存多久？`, `Absent other rules, how long should records be kept?`, [[`一年`, `One year`], [`三年`, `Three years`], [`七年`, `Seven years`]], 2, `準則 V(C) 的建議。`, `This is the recommendation under V(C).`],
    [`哪句最符合 V(B)？`, `Which sentence best meets V(B)?`, [[`「我們估計收入增長約 8%，假設油價不變」`, `"We estimate growth near 8%, assuming flat oil"`], [`「收入明年會增長 8%，投資者可以放心」`, `"Revenue will grow 8%; investors can relax"`], [`「模型證明收入必定會增長 8%」`, `"The model proves revenue must grow 8%"`]], 0, `說明是估計，並指出假設。`, `It is worded as an estimate with its assumption.`],
    [`分析員離職後，想在新公司發表相同建議。他應：`, `After changing firms an analyst wants to repeat a recommendation. They should:`, [[`帶走舊公司的工作底稿`, `Take the old firm's working papers`], [`憑記憶重寫，毋須支持資料`, `Rewrite from memory with no support`], [`由公開來源重建支持紀錄`, `Rebuild support from public sources`]], 2, `舊紀錄屬舊公司。`, `The old records belong to the old firm.`],
    [`基金把投資流程大幅改變。何時應通知客戶？`, `A fund changes its investment process materially. When should clients be told?`, [[`及時通知`, `Promptly`], [`在年度報告中`, `In the annual report`], [`只在客戶查詢時`, `Only if they ask`]], 0, `客戶要能判斷策略是否仍適合。`, `Clients need to judge whether it still suits them.`],
    [`使用外間研究前，會員最應：`, `Before relying on outside research, a member should above all:`, [[`確認作者持有 CFA 名銜`, `Confirm the author is a charterholder`], [`評估其假設、嚴謹程度和客觀性`, `Assess its assumptions, rigour and objectivity`], [`確認結論與自己相同`, `Confirm that it agrees with their view`]], 1, `或依賴公司既有的審核程序。`, `Or rely on the firm's own vetting process.`],
    [`因同事在午餐時說「一定會升」，經理便買入一隻股票，結果升 30%。這：`, `A manager buys a stock because a colleague said over lunch it "must go up". It rises 30%. This:`, [[`合規，因為客戶獲利`, `Is fine, since clients gained`], [`違反 V(A)`, `Violates V(A)`], [`違反 VI(C)`, `Violates VI(C)`]], 1, `沒有合理基礎，結果無關。`, `There was no reasonable basis; the result is irrelevant.`]
  ],
  terms: [
    [`合理基礎`, `Reasonable basis`, `由適當研究和查核支持的決定根據。`, `Grounds for a decision supported by suitable research.`],
    [`外間研究`, `Third-party research`, `由公司以外的機構提供的研究。`, `Research supplied by an outside organisation.`],
    [`保存紀錄`, `Record retention`, `保留支持分析和行動的資料。`, `Keeping material that supports analyses and actions.`],
    [`事實與意見`, `Fact versus opinion`, `可核實的資料與估計或判斷的分別。`, `Verifiable information as against estimates or judgements.`]
  ]
});
