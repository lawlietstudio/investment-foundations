/* CFA Level III · Ethics · LM2 — Standard I: Professionalism (original content; the Standards are paraphrased) */
IF.addModule({
  id: 'l3et2',
  intro: [
    `跨境管理資產時，應遵守哪一套規則？經理怎樣保持獨立、誠實展示往績，並確保自己勝任？本單元以基金經理的個案說明準則 I 的五部分。`,
    `Which rules apply when you manage money across borders? How do managers stay independent, present their record honestly and stay competent? This module uses manager cases to cover the five parts of Standard I.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`法律知識、獨立和客觀`, `Knowledge of the law, independence and objectivity`],
      blocks: [
        ['p', `<b>I(A) 認識法律</b>：當地法例、註冊地法例與準則三者之中，遵守<b>最嚴格</b>的一項。發現他人違規，應向主管或合規部門反映；問題未改善，便要<b>脫離</b>，必要時辭職。準則不要求向當局舉報，但法例可能要求。`, `<b>I(A) Knowledge of the law</b>: among local law, home law and the Standards, follow the <b>strictest</b>. If others break the rules, raise it with a supervisor or compliance; if nothing changes, <b>dissociate</b>, resigning if need be. The Standards don't require reporting to authorities, though the law may.`],
        ['ex', `例子：跨境基金`, `Example: a cross-border fund`, `Imani 在 A 國管理向 B 國投資者發售的基金。A 國容許以客戶佣金支付市場推廣，B 國禁止。準則也禁止。她應遵守禁止的一方，並檢查各地代理人的銷售文件。`, `Imani runs a fund in country A sold to investors in country B. A allows client commissions to pay for marketing, B forbids it, and so do the Standards. She must follow the ban and check distributors' sales documents in each place.`],
        ['p', `<b>I(B) 獨立和客觀</b>：不可接受可能影響判斷的利益。基金經理要留意：經紀招待、企業付費考察、投資顧問或公營基金的政治捐款、外判經理送禮、評級機構和賣方的壓力。<b>客戶</b>送贈的額外酬勞可以接受，但須<b>事先向僱主披露</b>；小額紀念品一般沒有問題。`, `<b>I(B) Independence and objectivity</b>: accept nothing that could compromise judgment. Managers should beware of broker hospitality, issuer-paid trips, political gifts to win public mandates, presents from managers they hire, and pressure from raters or the sell side. Gifts from <b>clients</b> may be taken but must be <b>disclosed to the employer beforehand</b>; tokens are usually fine.`],
        ['ex', `例子：挑選外判經理`, `Example: hiring an outside manager`, `退休基金職員 Lars 正在挑選增長股經理。一名候選者邀請他到滑雪勝地出席「研討會」，全費招待三日，其中只有兩小時講解。Lars 應拒絕，或由退休基金支付合理的公務開支。接受便會令人懷疑他的選擇。`, `Lars, at a pension fund, is choosing a growth manager. One candidate invites him to a three-day ski "seminar", all paid, with two hours of content. He should decline, or have the fund pay reasonable business costs. Accepting would cast doubt on his choice.`],
        ['key', `遵守最嚴格的規則。由有求於你的人付費的款待，應拒絕。`, `Follow the strictest rule. Decline hospitality from anyone seeking your favour.`]
      ]
    },
    {
      id: 'l2',
      title: [`失實陳述、行為不當和能力`, `Misrepresentation, misconduct and competence`],
      blocks: [
        ['p', `<b>I(C) 失實陳述</b>：不可明知而歪曲資歷、服務、業績或分析。常見陷阱：保證回報；抄襲他人模型或報告；挑選有利時段或帳戶展示；把<b>回溯測試</b>說成真實業績；隱瞞使用外判經理；不披露以模型估算價格。`, `<b>I(C) Misrepresentation</b>: don't knowingly distort qualifications, services, performance or analysis. Common traps: guaranteeing returns; copying others' models or reports; cherry-picking periods or accounts; presenting <b>backtests</b> as real results; hiding the use of outside managers; not disclosing model-based prices.`],
        ['p', `<b>I(D) 行為不當</b>：涉及不誠實、欺詐，或損害專業聲譽和能力的行為。與工作無關的個人行為（例如參與合法抗議而被捕）一般不算。`, `<b>I(D) Misconduct</b>: dishonesty, fraud or acts that harm professional reputation, integrity or competence. Personal conduct unrelated to these, such as arrest at a lawful protest, generally doesn't count.`],
        ['p', `<b>I(E) 能力</b>：以所需知識、技能履行職責，並持續提升。經理轉管新資產類別或使用機器學習模型時，應先受訓、尋求協助或拒絕職責。投資虧損本身並不代表能力不足。`, `<b>I(E) Competence</b>: have and maintain the knowledge and skill your role needs. Before running a new asset class or relying on a machine-learning model, get training, seek help or decline. A loss doesn't by itself show incompetence.`],
        ['ex', `例子：人工智能撰寫季報`, `Example: AI-written quarterly letters`, `經理 Sofia 用文字生成工具撰寫客戶季報，未核對便寄出，內文引用不存在的研究，又把基金的夏普比率由 0.4 寫成 1.4。她可能違反 I(C)（失實資料）、I(E)（不了解工具的限制）和 V(A)（沒有審慎）。使用工具沒有問題，但內容由她負責。`, `Manager Sofia uses a text generator for client letters and sends them unchecked. One cites research that doesn't exist and gives a Sharpe ratio of 1.4 instead of 0.4. She may have breached I(C) (false information), I(E) (not knowing the tool's limits) and V(A) (lack of diligence). Using the tool is fine; she answers for the content.`],
        ['w', 'sort', { title: [`違反準則 I 嗎？`, `Does it violate Standard I?`], cats: [[`違反`, `Violation`], [`沒有違反`, `No violation`]], items: [
          [[`推廣時說「本基金保證跑贏通脹」`, `Advertising "this fund is guaranteed to beat inflation"`], 0, [`不可保證波動投資的回報。`, `Returns on volatile assets can't be guaranteed.`]],
          [[`展示回溯測試，並清楚標明是模擬`, `Showing a backtest clearly labelled as simulated`], 1, [`有充分披露。`, `It is fully disclosed.`]],
          [[`使用標準普爾的數據而沒有註明出處`, `Using recognised financial data from a known agency without citing it`], 1, [`公認統計機構的事實數據毋須註明。`, `Facts from recognised statistical agencies need no citation.`]],
          [[`午飯時醉酒，回公司後替客戶落盤`, `Drinking heavily at lunch, then placing client trades`], 0, [`影響專業能力，屬行為不當。`, `It impairs professional ability: misconduct.`]]] }],
        ['key', `可以用工具和外判，但要披露、核對、負責。`, `You may use tools and outside managers, but disclose, check and take responsibility.`]
      ]
    }
  ],
  quiz: [
    [`當地法例較準則寬鬆，經理應遵守：`, `Local law is looser than the Standards. The manager should follow:`, [[`當地法例`, `Local law`], [`準則`, `The Standards`], [`客戶喜歡的一項`, `Whichever the client prefers`]], 1, `遵守較嚴格者。`, `Follow the stricter.`],
    [`客戶因滿意表現而送贈滑雪假期。經理應：`, `A client, pleased with results, offers a ski holiday. The manager should:`, [[`事先向僱主披露`, `Tell the employer first`], [`直接接受`, `Accept and say nothing`], [`要求現金代替`, `Ask for cash instead`]], 0, `客戶送贈可接受，但須披露。`, `Client gifts may be accepted with disclosure.`],
    [`經理把五年回溯測試當作真實業績展示，違反：`, `Presenting five years of backtests as actual results breaches:`, [[`I(A)`, `I(A)`], [`I(B)`, `I(B)`], [`I(C)`, `I(C)`]], 2, `屬失實陳述。`, `It is misrepresentation.`],
    [`哪項最可能屬 I(D) 行為不當？`, `Which most likely breaches I(D), misconduct?`, [[`向僱主虛報開支`, `Falsifying expense claims`], [`投資虧損`, `An investment loss`], [`參與合法遊行`, `Joining a lawful march`]], 0, `涉及不誠實。`, `It involves dishonesty.`],
    [`發現上司持續違規而投訴無效，經理最低限度應：`, `A supervisor keeps breaking rules and complaints go nowhere. At the least the manager must:`, [[`保持沉默`, `Stay silent and carry on`], [`脫離有關活動`, `Dissociate from the activity`], [`向傳媒爆料`, `Tell the press about it`]], 1, `必要時辭職。`, `Resign if necessary.`],
    [`經理獲派管理從未接觸的複雜衍生工具。最合適的做法是：`, `A manager is given complex derivatives they have never handled. The best course is to:`, [[`依靠過去股票經驗`, `Rely on past equity experience`], [`直接複製同業持倉`, `Copy a rival's positions`], [`先受訓或尋求專家協助`, `Get training or expert help first`]], 2, `I(E) 要求具備所需能力。`, `I(E) requires the competence the role needs.`]
  ],
  terms: [
    [`脫離`, `Dissociation`, `停止參與違規活動。`, `Ceasing to take part in a violation.`],
    [`失實陳述`, `Misrepresentation`, `不實或誤導的陳述或遺漏。`, `An untrue or misleading statement or omission.`],
    [`回溯測試`, `Backtest`, `以歷史數據模擬策略表現。`, `Simulating a strategy on historical data.`],
    [`挑選有利數據`, `Cherry-picking`, `只展示對自己有利的帳戶或時段。`, `Showing only the favourable accounts or periods.`],
    [`能力（準則 I(E)）`, `Competence (Standard I(E))`, `具備並維持履行職責所需的知識和技能。`, `Having and keeping the knowledge and skill a role needs.`]
  ]
});
