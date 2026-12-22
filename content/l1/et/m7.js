/* CFA Level I · Ethical and Professional Standards · LM7 — Guidance for Standard V: Investment Analysis, Recommendations, and Actions (original content) */
IF.addModule({
  id: 'et7',
  intro: [
    `準則五「投資分析、建議和行動」有三個分項：勤勉和合理依據、與客戶和潛在客戶溝通，以及保存記錄。本單元以本網站自己的文字概述各分項的要求，包括怎樣使用第三方研究和量化模型、小組研究中的不同意見、需要向客戶披露的內容，以及記錄應保存多久。`,
    `Standard V, Investment Analysis, Recommendations, and Actions, has three parts: Diligence and Reasonable Basis, Communication with Clients and Prospective Clients, and Record Retention. This module outlines, in this site's own words, what each part requires, including how to use third-party research and quantitative models, dissent within group research, what must be disclosed to clients, and how long records should be kept.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`準則五 (A)：勤勉和合理依據`, `Standard V(A): Diligence and Reasonable Basis`],
      blocks: [
        ['p', `<b>要求概述</b>：會員和考生在分析投資、作出建議和採取投資行動時，必須勤勉、獨立和徹底；任何投資分析、建議或行動，都必須有合理和充分的依據，並以適當的研究和調查支持。`,
              `<b>In outline</b>: members and candidates must be diligent, independent and thorough in analysing investments, making recommendations and taking investment actions, and must have a reasonable and adequate basis, supported by appropriate research and investigation, for any analysis, recommendation or action.`],
        ['ul', [`<b>勤勉的程度</b>：取決於產品的複雜程度和會員的角色；產品越複雜，需要的研究越多。`,
                `<b>使用第三方研究</b>：要合理地判斷研究是否可靠，例如檢視假設是否合理、分析是否嚴謹、資料是否及時，以及研究是否獨立客觀；不可以因為來自大型機構就照單全收。`,
                `<b>使用量化模型</b>：要明白模型的運作、假設和局限，並在不同情景下測試，包括出現大幅虧損的壓力情景。只在順境數據上測試的模型，可能在市場逆轉時嚴重失誤。`,
                `<b>挑選外部顧問和次顧問</b>：要審查他們的投資程序、政策和合規制度。`,
                `<b>小組研究</b>：如果小組的決策程序合理、建議有合理依據，個別成員即使不同意結論，亦不需要與建議劃清界線或刪除自己的名字，但可以記錄自己的不同意見。`],
               [`<b>Level of diligence</b>: depends on the product's complexity and the member's role; the more complex the product, the more research is needed.`,
                `<b>Third-party research</b>: members must make reasonable judgements about whether it is sound, for example whether its assumptions are reasonable, its analysis rigorous, its data timely and the research independent and objective; coming from a big firm is no reason to accept it uncritically.`,
                `<b>Quantitative models</b>: members must understand how a model works, its assumptions and its limitations, and test it under various scenarios, including stress scenarios with heavy losses. A model tested only on good-times data may fail badly when markets turn.`,
                `<b>Selecting external advisers and sub-advisers</b>: members must review their investment process, policies and compliance.`,
                `<b>Group research</b>: if the group's decision process is sound and the recommendation has a reasonable basis, a member who disagrees with the conclusion need not dissociate or remove their name, though they may record their dissent.`]],
        ['w', 'steps', {
          scenario: [
            `浩然的團隊打算採用一個量化選股模型。模型以過去八年的數據回測，表現遠勝大市；而這八年剛好是股市幾乎每年上升的時期。`,
            `Ho-yin's team plans to adopt a quantitative stock-selection model. Backtested on the past eight years, it beats the market handily, but those eight years happen to be a period when shares rose almost every year.`
          ],
          steps: [
            { title: [`評估模型`, `Assessing the model`], q: [`採用模型前，最重要的是做甚麼？`, `Before adopting the model, what matters most?`], opts: [
              { t: [`弄清模型的假設和局限，並在市場下跌等壓力情景下測試`, `Understand its assumptions and limits, and test it under stress scenarios such as falling markets`], ok: true, fb: [`合適。只在升市數據上測試的模型，未必能應付逆境。`, `Right. A model tested only on rising markets may not cope with bad times.`] },
              { t: [`回測結果很好，可以直接採用`, `The backtest is strong, so adopt it as is`], ok: false, fb: [`回測期間太單一，不足以構成合理依據。`, `The backtest period is too one-sided to be a reasonable basis.`] },
              { t: [`只要模型來自知名供應商，就可以採用`, `Adopt it as long as it comes from a well-known vendor`], ok: false, fb: [`來源有名不代表模型適合；仍要獨立評估。`, `A famous source does not make a model suitable; it still needs independent assessment.`] }
            ] },
            { title: [`團隊決定`, `The team's decision`], q: [`經過合理的測試和討論，團隊決定採用模型，但浩然仍有保留。他應該怎樣做？`, `After proper testing and discussion the team decides to adopt the model, but Ho-yin still has doubts. What should he do?`], opts: [
              { t: [`可以記錄自己的不同意見，但不需要與決定劃清界線`, `Record his dissent if he wishes; he need not dissociate from the decision`], ok: true, fb: [`合適。決策程序合理、有充分依據時，個別成員不同意並不違反準則。`, `Right. When the process is sound and the basis adequate, a member's disagreement is no breach.`] },
              { t: [`必須要求從所有相關文件中刪除自己的名字`, `He must have his name removed from all related documents`], ok: false, fb: [`只有在建議缺乏合理依據時，才需要劃清界線。`, `Dissociation is needed only if the recommendation lacks a reasonable basis.`] },
              { t: [`私下通知客戶不要跟隨模型的建議`, `Privately tell clients not to follow the model`], ok: false, fb: [`私下削弱團隊的決定，會損害公平對待和對僱主的忠誠。`, `Quietly undermining the team's decision harms fair dealing and loyalty to the employer.`] }
            ] }
          ]
        }],
        ['dev', `量化模型的「合理依據」很大程度取決於驗證：獨立的模型驗證、壓力和逆境情景測試、記錄模型版本和參數的改動，以及監察模型在實盤中的表現是否偏離回測。這些亦是銀行模型風險管理的基本要求。`,
               `For a quantitative model, much of the "reasonable basis" comes from validation: independent model review, stress and adverse-scenario testing, records of changes to model versions and parameters, and monitoring whether live performance drifts from the backtest. These are also basic requirements of model risk management at banks.`],
        ['key', `準則五 (A)：分析和建議要勤勉、獨立、徹底，並有合理和充分的依據。使用第三方研究要評估其可靠性；使用量化模型要明白假設和局限，並作壓力測試；挑選外部顧問要作盡職審查。小組決策程序合理時，持不同意見的成員不需要劃清界線，但可以記錄意見。`,
                `Standard V(A): analysis and recommendations must be diligent, independent and thorough, with a reasonable and adequate basis. Assess third-party research for soundness; understand quantitative models' assumptions and limits and stress-test them; do due diligence on external advisers. When a group's process is sound, a dissenting member need not dissociate but may record their view.`]
      ]
    },
    {
      id: 'l2',
      title: [`準則五 (B)、(C)：與客戶溝通和保存記錄`, `Standards V(B) and V(C): communicating with clients and keeping records`],
      blocks: [
        ['p', `<b>準則五 (B) 要求概述</b>：會員和考生必須：(1) 向客戶和潛在客戶披露分析投資、挑選證券和建構組合的投資程序的基本形式和一般原則，並在程序出現可能有重大影響的改變時及時披露；(2) 披露投資程序的重大局限和風險；(3) 以合理的判斷找出對分析、建議或行動重要的因素，並在與客戶的溝通中包括這些因素；(4) 在展示投資分析和建議時，分清事實和意見。`,
              `<b>Standard V(B) in outline</b>: members and candidates must (1) disclose to clients and prospective clients the basic format and general principles of the investment processes they use to analyse investments, select securities and build portfolios, and promptly disclose any changes that might materially affect those processes; (2) disclose significant limitations and risks of the investment process; (3) use reasonable judgement to identify the factors important to their analyses, recommendations or actions and include them in communications with clients; and (4) distinguish between fact and opinion when presenting analysis and recommendations.`],
        ['ul', [`溝通的形式不限於報告，亦包括面談、電話、電郵和社交媒體。簡短的訊息（例如社交媒體帖子）可以只提重點，但應指明完整的報告在哪裡可以取得。`,
                `投資程序的改變要及時通知客戶，例如改用新的量化模型、更換次顧問或大幅改變投資風格。`,
                `需要披露的風險和局限包括流動性、槓桿、交易對手風險，以及模型和數據的局限。`,
                `預測、估值和目標價都是意見，要清楚標示，不可以當作事實陳述。`],
               [`Communication is not limited to reports; it includes meetings, phone calls, email and social media. Brief messages such as social media posts can give just the main points but should say where the full report can be found.`,
                `Changes to the investment process should be communicated promptly, such as switching to a new quantitative model, changing sub-advisers or materially shifting investment style.`,
                `Risks and limitations to disclose include liquidity, leverage, counterparty risk and the limits of models and data.`,
                `Forecasts, valuations and price targets are opinions and must be clearly labelled as such, not presented as facts.`]],
        ['ex', `例子：事實與意見`, `Example: fact and opinion`,
              `一份研究報告寫道：「公司去年收入增長 12%。公司明年的盈利將增長 20%，股價將升至 85 元。」第一句是事實；後兩句是分析員的預測，應寫成「我們預期明年盈利增長約 20%，目標價 85 元」，並說明預測所依據的主要假設。`,
              `A research report says: "The company's revenue grew 12% last year. Its earnings will grow 20% next year and the share price will rise to $85." The first sentence is fact; the other two are the analyst's forecasts and should read "we expect earnings to grow about 20% next year, with a target price of $85", with the main assumptions behind the forecast stated.`],
        ['p', `<b>準則五 (C) 要求概述</b>：會員和考生必須建立和保存適當的記錄，以支持他們的投資分析、建議、行動和其他與客戶及潛在客戶的投資溝通。`,
              `<b>Standard V(C) in outline</b>: members and candidates must develop and maintain appropriate records to support their investment analyses, recommendations, actions and other investment-related communications with clients and prospective clients.`],
        ['ul', [`記錄可以是紙本或電子形式，包括研究筆記、模型、電郵和社交媒體上的投資溝通。`,
                `記錄屬於公司。會員轉職時不可以帶走記錄，在新公司要以公開資料重新建立支持建議的記錄。`,
                `如果當地法規訂明保存期，就要遵守；如果沒有，CFA Institute 建議至少保存七年。`],
               [`Records can be on paper or electronic, including research notes, models, emails and investment communications on social media.`,
                `Records belong to the firm. Members who change jobs may not take them, and at the new firm must rebuild supporting records from public information.`,
                `Where local regulation sets a retention period, follow it; where none applies, CFA Institute recommends keeping records for at least seven years.`]],
        ['ca', `加拿大的證券註冊公司一般須按證券法規把記錄保存七年；不少公司亦以同樣的期限保存與客戶的電子通訊。`,
               `Registered securities firms in Canada are generally required by securities rules to keep records for seven years, and many apply the same period to electronic communications with clients.`],
        ['key', `準則五 (B)：向客戶披露投資程序的基本形式和原則、及時通知重大改變、披露重大局限和風險、包括重要因素，並分清事實和意見。準則五 (C)：保存支持分析和建議的記錄；記錄屬於公司；沒有法規要求時，建議至少保存七年。`,
                `Standard V(B): disclose the basic format and principles of the investment process, promptly communicate material changes, disclose significant limitations and risks, include the important factors, and distinguish fact from opinion. Standard V(C): keep records supporting analyses and recommendations; records belong to the firm; with no regulatory rule, keep them at least seven years.`]
      ]
    }
  ],
  quiz: [
    [`分析員打算在報告中引用另一家券商的研究。按準則五 (A)，她應該怎樣做？`, `An analyst wants to use another broker's research in her report. Under Standard V(A), what should she do?`,
      [[`合理地評估研究的假設、嚴謹程度和獨立性`, `Reasonably assess its assumptions, rigour and independence`], [`只要券商規模夠大，就可以直接引用`, `Use it directly as long as the broker is large`], [`任何情況下都不可以使用第三方研究`, `Never use third-party research under any circumstances`]], 0,
      `可以使用第三方研究，但要合理判斷它是否可靠，不可以單憑來源的名氣。`, `Third-party research can be used, but its soundness must be judged; reputation alone is not enough.`],
    [`投資委員會經過合理的程序通過一項建議，但一位成員不同意。按準則五 (A)，她應該怎樣做？`, `An investment committee approves a recommendation through a sound process, but one member disagrees. Under Standard V(A), what should she do?`,
      [[`不需要劃清界線，但可以記錄自己的不同意見`, `She need not dissociate but may record her dissent`], [`必須要求從報告中刪除自己的名字`, `She must have her name removed from the report`], [`必須向監管機構報告委員會的決定`, `She must report the committee's decision to the regulator`]], 0,
      `程序合理、建議有合理依據時，個別成員的不同意見不需要劃清界線。`, `When the process is sound and the recommendation has a reasonable basis, a dissenting member need not dissociate.`],
    [`採用一個量化模型前，以下哪項最符合準則五 (A) 的要求？`, `Before adopting a quantitative model, which best meets Standard V(A)?`,
      [[`明白模型的假設和局限，並在壓力情景下測試`, `Understand its assumptions and limits and test it under stress`], [`確認模型過去的回測回報高於基準即可`, `Simply confirm its past backtest beat the benchmark`], [`由供應商保證模型準確，就不必再作測試`, `Skip testing once the vendor vouches for its accuracy`]], 0,
      `使用量化模型要明白其運作和局限，並測試不同情景，包括逆境。`, `Using a quantitative model requires understanding how it works and its limits, and testing various scenarios, including bad ones.`],
    [`基金由基本分析改為主要使用量化篩選模型選股。按準則五 (B)，經理應該怎樣做？`, `A fund switches from fundamental analysis to mainly using a quantitative screen to pick stocks. Under Standard V(B), what should the manager do?`,
      [[`及時通知客戶投資程序的改變`, `Promptly tell clients the investment process has changed`], [`等到年度報告時才順帶一提`, `Mention it in passing in the annual report`], [`不用通知，因為投資目標沒有改變`, `Say nothing, since the objective is unchanged`]], 0,
      `可能有重大影響的投資程序改變，必須及時向客戶披露。`, `Changes that might materially affect the investment process must be disclosed to clients promptly.`],
    [`研究報告寫道「這隻股票明年會升至 50 元」。按準則五 (B)，這句話應該怎樣處理？`, `A report says "this stock will rise to $50 next year". Under Standard V(B), how should this be handled?`,
      [[`標示為分析員的預測，並說明主要假設`, `Label it as the analyst's forecast and state the key assumptions`], [`保留原文，因為讀者明白這只是估計`, `Leave it, since readers know it is only an estimate`], [`刪除所有預測，報告只可以包含事實`, `Delete all forecasts; reports may contain only facts`]], 0,
      `預測和目標價是意見，要與事實分開並清楚標示；報告可以包含意見。`, `Forecasts and price targets are opinions that must be clearly separated from facts and labelled; reports may contain opinions.`],
    [`按準則五 (B)，以下哪項必須向客戶披露？`, `Under Standard V(B), which of these must be disclosed to clients?`,
      [[`投資程序的重大局限和風險`, `Significant limitations and risks of the process`], [`其他客戶的持倉和交易記錄`, `Other clients' holdings and trading records`], [`分析員個人的投資目標`, `The analyst's own personal investment goals`]], 0,
      `重大局限和風險（例如流動性、槓桿和模型局限）必須披露；其他客戶的資料則要保密。`, `Significant limitations and risks such as liquidity, leverage and model limits must be disclosed; other clients' information must stay confidential.`],
    [`分析員轉職時，研究記錄應該怎樣處理？`, `When an analyst changes jobs, what happens to her research records?`,
      [[`留在原公司；在新公司以公開資料重建記錄`, `They stay with the old firm; she rebuilds records from public data`], [`由她帶走，因為研究是她自己做的`, `She takes them, since she did the research`], [`全部銷毀，以免洩露保密資料`, `They are all destroyed to protect confidential data`]], 0,
      `記錄屬於公司；轉職後要以公開資料重新建立支持建議的記錄。`, `Records belong to the firm; after moving she must rebuild supporting records from public information.`],
    [`如果沒有法規訂明保存期，CFA Institute 建議記錄至少保存多久？`, `With no regulatory requirement, how long does CFA Institute recommend keeping records, at a minimum?`,
      [[`七年`, `Seven years`], [`三年`, `Three years`], [`直至客戶關係結束`, `Until the client relationship ends`]], 0,
      `有法規要求時跟從法規；沒有時建議至少保存七年。`, `Follow regulation where it applies; otherwise keep records at least seven years.`]
  ],
  terms: [
    [`勤勉`, `Diligence`, `分析投資和作出建議時徹底、細心和堅持。`, `Being thorough, careful and persistent in analysing investments and making recommendations.`],
    [`合理依據`, `Reasonable basis`, `以適當的研究和調查支持投資分析、建議或行動。`, `Support for an analysis, recommendation or action from appropriate research and investigation.`],
    [`第三方研究`, `Third-party research`, `由其他機構完成的研究；使用前要評估其可靠性。`, `Research done by other organisations, whose soundness must be assessed before use.`],
    [`小組研究`, `Group research`, `由團隊或委員會共同作出的研究和建議；程序合理時，不同意的成員不需要劃清界線。`, `Research and recommendations made by a team or committee; with a sound process, dissenting members need not dissociate.`],
    [`投資程序`, `Investment process`, `分析投資、挑選證券和建構組合的方法；其基本形式、原則和重大改變要向客戶披露。`, `The method for analysing investments, selecting securities and building portfolios; its basics and material changes must be disclosed.`],
    [`事實與意見`, `Fact and opinion`, `報告中要分清可以核實的事實與分析員的預測和判斷。`, `In reports, verifiable facts must be kept distinct from the analyst's forecasts and judgements.`],
    [`保存記錄`, `Record retention`, `保存支持投資分析和建議的記錄；記錄屬於公司，沒有法規要求時建議至少保存七年。`, `Keeping records supporting analyses and recommendations; they belong to the firm, and seven years is the recommended minimum absent regulation.`]
  ]
});
