/* CFA Level II · Ethics · LM2 — Standard I: Professionalism (original content; the Standards are paraphrased) */
IF.addModule({
  id: 'l2et2',
  intro: [
    `準則 I 涵蓋個人的專業底線：遵守最嚴格的規則、保持獨立、不說假話、行為端正、有能力才接工作。本單元以跨境業務和研究員的處境為主。`,
    `Standard I sets the personal baseline: follow the strictest rule, stay independent, don't mislead, behave properly, and be competent for the work. This module concentrates on cross-border business and the research analyst's position.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`法律、獨立性和失實陳述`, `Law, independence and misrepresentation`],
      blocks: [
        ['p', `<b>I(A) 認識法律</b>：適用法律與準則不同時，遵守<b>較嚴格</b>者。發現同事違規，要先向主管或合規部門提出；不獲處理就要<b>抽離</b>，極端情況下離職。準則不強制向政府舉報，除非法律要求；但明知而參與即屬違規。`, `<b>I(A) Knowledge of the law</b>: when law and Standards differ, follow the <b>stricter</b>. If a colleague is breaking rules, raise it with a supervisor or compliance; if nothing changes, <b>dissociate</b> yourself, resigning in extreme cases. The Standards don't force reporting to authorities unless the law does, but knowingly taking part is a violation.`],
        ['tbl', { head: [[`所在地法律`, `Law where you live`], [`經營地法律`, `Law where you do business`], [`應遵守`, `Follow`]], rows: [
          [[`較準則寬鬆`, `Looser than the Standards`], [`較準則寬鬆`, `Looser than the Standards`], [`準則`, `The Standards`]],
          [[`較準則寬鬆`, `Looser`], [`較準則嚴格，並適用於你`, `Stricter, and applies to you`], [`經營地法律`, `The law where you do business`]],
          [[`較準則嚴格`, `Stricter`], [`較寬鬆`, `Looser`], [`所在地法律（如適用於你的業務）`, `Your home law, if it applies to the business`]]] }],
        ['p', `<b>I(B) 獨立客觀</b>：不可接受可能影響判斷的禮物、款待或報酬。留意四種壓力：投資銀行部門要求正面報告、被研究公司提供豪華行程、大客戶持有該股票，以及<b>發行人付費研究</b>。付費研究只可收取固定費用，不可與結論或股價掛鈎，並須充分披露。客戶送的小禮物風險較低，但要向僱主披露；被研究公司的款待風險最高。實地考察應由自己公司支付商務開支。`, `<b>I(B) Independence and objectivity</b>: take no gift, benefit or pay that could sway judgement. Four pressures recur: investment bankers wanting favourable reports, covered companies offering lavish trips, large clients holding the stock, and <b>issuer-paid research</b>, which must be for a flat fee unrelated to conclusions or price, and fully disclosed. Small client gifts are less risky but should be disclosed to the employer; hospitality from covered companies is most risky. Your own firm should pay for site visits.`],
        ['p', `<b>I(C) 失實陳述</b>：包括保證回報、誇大資歷、選擇性引用數據、抄襲，以及隱瞞模型的重大限制。使用外間研究或公開數據要註明來源；轉述第三者對他人研究的摘要，亦應說明原作者和你所看的來源。僱主擁有你在職時的研究，離職後公司可以繼續使用而不提你的名字；你則不可以說成是新公司的作品。`, `<b>I(C) Misrepresentation</b> covers promising returns, exaggerating credentials, selective data, plagiarism and hiding a model's material limits. Cite outside research and data; when using a summary of someone's work, credit both the original and the source you read. Research done at work belongs to the employer, who may keep using it without your name after you leave; you can't present it as your new firm's.`],
        ['ex', `例子：付費研究`, `Example: issuer-paid research`, `小型公司付 3 萬元請獨立分析員 Mei 寫研究報告，另承諾如股價在三個月內升逾 20%，再付 2 萬元。即使 Mei 在報告披露這項安排，收取與股價掛鈎的報酬仍違反 I(B)。她應只收固定費用，並披露收費來源、金額性質和潛在衝突。`, `A small company pays independent analyst Mei $30,000 for a report, plus $20,000 if the share price rises more than 20% in three months. Even if she discloses this, price-linked pay violates I(B). She should take only the flat fee and disclose who paid, how, and the conflict.`],
        ['key', `遵守較嚴格的規則；發現違規先提出，再抽離。付費研究只收固定費用並披露。`, `Follow the stricter rule. On finding a violation, raise it, then dissociate. Issuer-paid research means a flat fee and disclosure.`]
      ]
    },
    {
      id: 'l2',
      title: [`行為、能力和個案`, `Conduct, competence and cases`],
      blocks: [
        ['p', `<b>I(D) 行為不當</b>：任何涉及不誠實、欺詐或欺騙的專業行為，或損害專業聲譽、誠信、能力的行為。例如工作時間飲醉影響判斷、虛報開支。純屬私人而不涉誠信的事情，一般不算。`, `<b>I(D) Misconduct</b>: professional conduct involving dishonesty, fraud or deceit, or any act reflecting badly on professional reputation, integrity or competence. Drinking at work so that judgement suffers and false expense claims both count. Private matters with no bearing on honesty generally don't.`],
        ['p', `<b>I(E) 能力</b>：必須具備並維持履行專業職責所需的知識、技能和能力。轉到新角色而未準備好，要接受培訓、尋求協助或拒絕工作。不是要求全能，而是要知道自己的限制。`, `<b>I(E) Competence</b>: have and maintain the knowledge, skills and abilities your role needs. If you move to a role you aren't ready for, train, get help or decline the work. You needn't know everything, but you must know your limits.`],
        ['h3', `個案：新興市場之行`, `Case: an emerging market trip`],
        ['p', `礦業分析員 Tomas 到偏遠礦場考察。當地沒有商營航班，礦業公司安排包機和簡樸宿舍，Tomas 的公司支付其餘旅費。行程最後兩日，礦業公司招待所有分析員到海邊度假村。Tomas 參加了，並在報告中給予「買入」評級，沒有提及招待。`, `Mining analyst Tomas visits a remote mine. No commercial flights go there, so the company arranges a charter and basic lodging, and Tomas's firm pays the rest. For the last two days the company takes all the analysts to a beach resort. Tomas goes, then rates the share "buy" without mentioning it.`],
        ['ul', [`包機和簡樸宿舍：在沒有其他選擇時可以接受，並應披露。`, `度假村：與研究無關的款待，違反 I(B)。即使評級有充分根據，亦不改變違規。`, `應做的：謝絕度假村行程；向僱主報告公司提供的交通。`], [`Charter and basic lodging: acceptable where there is no alternative, and should be disclosed.`, `The resort: hospitality unrelated to research, violating I(B), even if the rating is well founded.`, `Better: decline the resort and report the transport provided to the employer.`]],
        ['h3', `建議程序`, `Recommended procedures`],
        ['ul', [`設立研究部與投資銀行部之間的隔離，研究報告不需由銀行部批核。`, `制定限制名單和禮物上限。`, `為研究員設定不與個別交易掛鈎的薪酬。`, `保存計算和引用來源，並定期覆核市場推廣資料。`], [`Separate research from investment banking and don't let bankers approve reports.`, `Set restricted lists and gift limits.`, `Pay analysts in ways not tied to particular deals.`, `Keep sources for figures and quotations, and review marketing material regularly.`]],
        ['key', `考察時可接受必要的安排，但不可接受享樂。能力不足就要補足、求助或拒絕。`, `On visits accept what is necessary, not what is luxurious. If you lack the skill, build it, get help or decline.`]
      ]
    }
  ],
  quiz: [
    [`所在國法律容許按內幕消息交易。會員應：`, `Local law permits trading on inside information. A member should:`, [[`按當地法律交易`, `Trade as local law allows`], [`遵守準則，不可交易`, `Follow the Standards and not trade`], [`披露後才交易`, `Trade after disclosing it`]], 1, `遵守較嚴格者。`, `Follow the stricter rule.`],
    [`會員發現主管偽造客戶報表，合規部門不理會。最合適的下一步是？`, `A member finds a supervisor falsifying client statements, and compliance ignores it. The next step is to:`, [[`抽離該活動，必要時離職`, `Dissociate, resigning if needed`], [`繼續工作並保持沉默`, `Keep working and stay silent`], [`立即告知所有客戶`, `Tell all clients at once`]], 0, `不可繼續參與；是否舉報視乎法律要求。`, `Don't take part; reporting outside depends on the law.`],
    [`哪種付費研究安排可以接受？`, `Which issuer-paid research arrangement is acceptable?`, [[`以該公司認股權證支付`, `Payment in the company's warrants`], [`視乎評級而定的費用`, `A fee that depends on the rating`], [`事先協定的固定費用並披露`, `A flat fee agreed in advance, disclosed`]], 2, `報酬不可與結論或股價掛鈎。`, `Pay can't depend on conclusions or price.`],
    [`滿意的客戶送分析員一對球賽門票作感謝。分析員應：`, `A happy client gives an analyst a pair of match tickets. The analyst should:`, [[`向僱主披露`, `Disclose it to the employer`], [`必須拒絕`, `Refuse in every case`], [`不用理會`, `Do nothing about it`]], 0, `客戶禮物可以接受，但要披露（最好事前）。`, `Client gifts may be accepted if disclosed, ideally beforehand.`],
    [`分析員離職後，在新公司發表舊公司研究報告的更新版，沒有註明。這違反：`, `An analyst publishes at a new firm an update of an old employer's report, uncredited. This violates:`, [[`只有 IV(C)`, `Only IV(C)`], [`I(C)`, `I(C)`], [`沒有違反`, `Nothing at all`]], 1, `研究屬舊僱主，不能當作新作品。`, `The work belongs to the old employer and can't be passed off as new.`],
    [`股票分析員被調任管理衍生工具組合，毫無經驗。按 I(E)，應：`, `An equity analyst is moved to run a derivatives book with no experience. Under I(E) they should:`, [[`先接受培訓或尋求合資格協助`, `Train first or get qualified help`], [`即時開始並從錯誤中學習`, `Start at once and learn by mistakes`], [`只在虧損後才披露`, `Disclose it only after a loss`]], 0, `必須具備職責所需能力。`, `One must have the competence the role needs.`],
    [`「本基金保證每年回報 8%」（投資於股票）。這違反：`, `"This fund guarantees 8% a year" (it invests in shares). This violates:`, [[`III(E)`, `III(E)`], [`VI(C)`, `VI(C)`], [`I(C)`, `I(C)`]], 2, `股票不能保證回報。`, `Equity returns can't be guaranteed.`],
    [`投資銀行部主管要求分析員提高評級，以免失去客戶。分析員最應：`, `The head of investment banking asks an analyst to raise a rating to keep a client. The analyst should:`, [[`把評級改為中性作為折衷`, `Move the rating to neutral`], [`拒絕，或把該股列入限制名單`, `Refuse, or have it put on a restricted list`], [`照辦，但在附註披露壓力`, `Comply and disclose in a footnote`]], 1, `限制名單只發布事實資料，不含評級。`, `With a restricted list only facts are published, with no rating.`]
  ],
  terms: [
    [`抽離`, `Dissociate`, `停止參與已知的違規活動。`, `To stop taking part in a known violation.`],
    [`發行人付費研究`, `Issuer-paid research`, `由被研究公司付費的報告。`, `Research paid for by the company being covered.`],
    [`限制名單`, `Restricted list`, `公司暫不發表意見或限制交易的證券名單。`, `Securities on which a firm limits opinions or trading.`],
    [`抄襲`, `Plagiarism`, `使用他人成果而不註明來源。`, `Using others' work without credit.`],
    [`隔離措施`, `Firewall (information barrier)`, `防止部門之間不當傳遞資料的措施。`, `Measures stopping improper flows of information between departments.`]
  ]
});
