/* CFA Level III · Ethics · LM6 — Standard V: Investment Analysis, Recommendations, and Actions (original content; the Standards are paraphrased) */
IF.addModule({
  id: 'l3et6',
  intro: [
    `好的投資過程要有充分研究、清楚溝通和完整紀錄。本單元由量化模型、外判經理和策略改變三方面，說明基金經理怎樣履行準則 V。`,
    `A sound process needs adequate research, clear communication and good records. This module shows how managers meet Standard V when using quantitative models, hiring outside managers and changing strategy.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`勤勉和合理依據`, `Diligence and reasonable basis`],
      blocks: [
        ['p', `<b>V(A)</b> 要求勤勉、獨立、全面，並有合理依據。需要多少研究，視乎策略和你在過程中的角色。`, `<b>V(A)</b> asks for diligence, independence and thoroughness, with a reasonable basis. How much research is enough depends on the strategy and your role in it.`],
        ['ul', [`<b>量化模型</b>：不一定懂每行程式碼，但要明白假設和限制，並測試極端情景，包括過往數據沒有出現的情況。`, `<b>第三方研究</b>：檢查假設、嚴謹程度、日期和獨立性。`, `<b>外判經理</b>：審視合規文化、內部控制、業績質素、是否依從所述策略；聘用後持續監察。`, `<b>集體決策</b>：不同意委員會結論時，如相信過程有合理依據，毋須退出，但宜記錄不同意見。`], [`<b>Quantitative models</b>: you needn't know every line of code, but must understand assumptions and limits and test extremes, including ones absent from past data.`, `<b>Third-party research</b>: check assumptions, rigour, date and independence.`, `<b>Outside managers</b>: review compliance culture, controls, quality of returns and adherence to strategy, and keep monitoring after hiring.`, `<b>Group decisions</b>: if you disagree but believe the process was sound, you needn't withdraw your name; record your dissent.`]],
        ['ex', `例子：只看過去低波動`, `Example: relying on past calm`, `基金經理採用一個結構性票據模型，歷史測試期是平靜的五年，沒有測試樓價下跌。之後樓價跌 20%，票據大幅減值。問題不在於虧損，而在於沒有測試合理可能的負面情景，因此缺乏合理依據。`, `A manager buys structured notes using a model tested on five calm years, without testing falling house prices. Prices then drop 20% and the notes collapse. The problem isn't the loss; it is failing to test a plausible adverse case, and so lacking a reasonable basis.`],
        ['key', `虧損不等於違規；研究不足才是。`, `A loss isn't a violation; thin research is.`]
      ]
    },
    {
      id: 'l2',
      title: [`與客戶溝通和保存紀錄`, `Communicating with clients and keeping records`],
      blocks: [
        ['p', `<b>V(B)</b>：披露投資過程的基本形式和原則，並<b>及時通知重大改變</b>；披露重大限制和風險（槓桿、流動性、容量）；找出重要因素；分清<b>事實</b>與<b>意見</b>。亦要說明所提供服務的性質和費用。`, `<b>V(B)</b>: disclose the basic process and <b>promptly report significant changes</b>; disclose significant limits and risks (leverage, liquidity, capacity); identify important factors; and separate <b>fact</b> from <b>opinion</b>. Explain the nature and cost of services too.`],
        ['ex', `例子：策略悄悄改變`, `Example: a quiet change`, `基金說明書稱以基本因素選股。經理離職後，公司改用機器學習模型，季報只說「團隊更新」。應在改變前通知客戶，說明新過程、風險和費用，讓客戶決定去留。`, `A fund's documents say it picks stocks on fundamentals. After the manager leaves, the firm switches to a machine-learning model, and the letter mentions only "a team update". Clients should be told before the change, with the new process, risks and fees, so they can decide whether to stay.`],
        ['p', `<b>V(C) 保存紀錄</b>：保存支持分析、建議和行動的文件，紙本或電子均可，屬於<b>僱主</b>。法例沒有規定時，建議保存至少<b>七年</b>。即使根據社交媒體或電話作決定，亦要記錄。`, `<b>V(C) Record retention</b>: keep the documents, paper or electronic, that support analyses, recommendations and actions. They belong to the <b>firm</b>. Where law is silent, at least <b>seven years</b> is recommended. Record decisions based on calls or social media as well.`],
        ['w', 'sort', { title: [`事實還是意見？`, `Fact or opinion?`], cats: [[`事實`, `Fact`], [`意見`, `Opinion`]], items: [
          [[`公司去年收入增長 8%`, `Revenue grew 8% last year`], 0, [`可以核實。`, `It can be verified.`]],
          [[`公司明年收入將增長 8%`, `Revenue will grow 8% next year`], 1, [`屬預測，應標明。`, `It is a forecast and should be labelled so.`]],
          [[`股票較同業便宜，值得買入`, `The stock is cheap against peers and worth buying`], 1, [`判斷和建議。`, `It is a judgment and recommendation.`]],
          [[`股票市盈率是 11 倍，同業中位數 15 倍`, `It trades on 11 times earnings against a peer median of 15`], 0, [`有數據支持。`, `The data show it.`]]] }],
        ['key', `策略有重大改變，先通知客戶。預測要標明是意見。`, `Tell clients before a significant change in strategy. Label forecasts as opinion.`]
      ]
    }
  ],
  quiz: [
    [`基金經理使用同事建立的量化模型，最低限度須：`, `A manager using a colleague's quantitative model must at least:`, [[`明白假設和限制`, `Understand its assumptions and limits`], [`能夠重寫全部程式碼`, `Be able to rewrite all the code`], [`保證模型不會虧損`, `Guarantee that it won't lose money`]], 0, `毋須懂得每個技術細節。`, `Every technical detail isn't required.`],
    [`外判經理獲聘後，公司應：`, `After hiring an outside manager, a firm should:`, [[`不再干預`, `Leave the manager alone to invest`], [`持續監察其策略和合規`, `Keep monitoring strategy and conduct`], [`只在虧損時檢討`, `Review only after losses`]], 1, `盡職審查是持續的。`, `Due diligence continues.`],
    [`基金決定加入槓桿。應：`, `A fund decides to add leverage. It should:`, [[`在年報中順帶提及`, `Mention it in passing in the annual report`], [`待有虧損時才解釋`, `Explain only if losses occur`], [`改變前通知客戶並解釋風險`, `Tell clients beforehand and explain risks`]], 2, `屬重大改變。`, `It is a significant change.`],
    [`經理不同意委員會決定，但認為過程合理。應：`, `A manager disagrees with the committee but thinks the process was sound. The manager should:`, [[`記錄不同意見，毋須退出`, `Record the dissent; no need to withdraw`], [`私下通知客戶不要跟從`, `Privately tell clients to ignore it`], [`必須辭職`, `Resign without delay`]], 0, `合理依據已存在。`, `A reasonable basis exists.`],
    [`法例沒有規定時，建議紀錄最少保存：`, `Where law is silent, records should be kept for at least:`, [[`三年`, `Three years`], [`七年`, `Seven years`], [`二十年`, `Twenty years`]], 1, `屬準則的建議做法。`, `This is the recommended practice.`],
    [`「我們預期利率將下跌」一句在報告中應：`, `"We expect rates to fall" should appear in a report as:`, [[`事實`, `A fact`], [`保證`, `A guarantee`], [`意見`, `An opinion`]], 2, `預測並非事實。`, `A forecast isn't a fact.`]
  ],
  terms: [
    [`勤勉`, `Diligence`, `以足夠研究和謹慎支持決定。`, `Supporting decisions with enough research and care.`],
    [`情景測試`, `Scenario testing`, `以不利假設檢驗模型或組合。`, `Testing a model or portfolio on adverse assumptions.`],
    [`重大改變`, `Significant change`, `會影響客戶去留決定的過程、人員或風險改變。`, `A change in process, people or risk that might affect a client's decision to stay.`],
    [`保存紀錄`, `Record retention`, `保存支持投資行動的文件。`, `Keeping documents that support investment actions.`],
    [`事實與意見`, `Fact and opinion`, `溝通時必須清楚區分的兩類陳述。`, `Two kinds of statement that must be kept distinct.`]
  ]
});
