/* CFA Level I · Portfolio Construction · LM5 — The Behavioral Biases of Individuals (original content) */
IF.addModule({
  id: 'pc5',
  intro: [
    `傳統金融理論假設投資者理性，但現實中的人會犯系統性的錯誤。本單元比較認知錯誤和情緒偏差，逐一介紹常見的行為偏差及它們對投資決定的影響，最後說明行為偏差怎樣解釋一些傳統理論難以解釋的市場現象。`,
    `Traditional finance assumes investors are rational, but real people make systematic mistakes. This module compares cognitive errors with emotional biases, goes through the common behavioural biases and their effects on investment decisions, and finally shows how behavioural biases help explain some market patterns that traditional theory struggles with.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`認知錯誤與信念固著偏差`, `Cognitive errors and belief perseverance`],
      blocks: [
        ['p', `行為偏差可以分為兩大類。<b>認知錯誤</b>源於推理上的缺陷，例如統計、資訊處理或記憶上的錯誤；由於屬於思考的錯誤，較容易透過教育、提供更好的資訊或使用系統化的程序來修正。<b>情緒偏差</b>源於感受、衝動或直覺，往往不自覺地發生，較難修正，顧問通常只能適應它，例如按客戶的偏差調整組合，令客戶能夠堅持下去。`,
              `Behavioural biases fall into two broad groups. <b>Cognitive errors</b> come from faulty reasoning, such as mistakes in statistics, information processing or memory; because they are errors of thinking, they are easier to correct with education, better information or systematic procedures. <b>Emotional biases</b> come from feelings, impulses or intuition, often operate unconsciously and are harder to correct, so advisers usually have to accommodate them, for example by adjusting the portfolio so the client can stick with it.`],
        ['tbl', {
          head: [[``, ``], [`認知錯誤`, `Cognitive errors`], [`情緒偏差`, `Emotional biases`]],
          rows: [
            [[`來源`, `Source`], [`推理、統計、資訊處理或記憶的錯誤`, `Faulty reasoning, statistics, information processing or memory`], [`感受、衝動和直覺`, `Feelings, impulses and intuition`]],
            [[`能否修正`, `Can it be corrected?`], [`較容易，透過教育和更好的資訊`, `More easily, through education and better information`], [`較難，往往不自覺地發生`, `Harder; it often works unconsciously`]],
            [[`處理方法`, `How to handle it`], [`修正或減輕`, `Correct or moderate it`], [`適應或遷就`, `Adapt to or accommodate it`]],
            [[`兩個分類`, `Two subgroups`], [`信念固著偏差、資訊處理錯誤`, `Belief perseverance biases, information-processing errors`], [`—`, `—`]]
          ]
        }],
        ['h3', `信念固著偏差`, `Belief perseverance biases`],
        ['p', `信念固著是指人傾向堅持原有的看法，即使出現相反的證據。人遇到與自己看法矛盾的資訊時會感到不安（認知失調），於是傾向忽略或曲解它。`,
              `Belief perseverance is the tendency to hold on to existing views even when contrary evidence appears. Information that conflicts with one's views causes discomfort (cognitive dissonance), so people tend to ignore or reinterpret it.`],
        ['ul', [`<b>保守偏差</b>：堅持原來的預測，對新資訊反應不足。例如公司公佈遠遜預期的業績，分析員只略為下調預測。`,
                `<b>確認偏差</b>：只尋找和重視支持自己看法的資訊，忽略相反的證據。結果可能過度集中持有自己看好的股票，忽視警號。`,
                `<b>代表性偏差</b>：按過往經驗或刻板印象把新資訊歸類，忽略基本比率和樣本大小。例如把「好公司」等同「好股票」，或以基金短期的出色表現推斷經理有實力。`,
                `<b>控制錯覺</b>：以為自己能夠控制或影響其實無法控制的結果，導致交易過多和持倉過度集中。`,
                `<b>後見之明偏差</b>：事後覺得事情早可預見，因而高估自己的預測能力，亦可能不公平地批評投資經理。`],
               [`<b>Conservatism bias</b>: sticking to an earlier forecast and underreacting to new information. For example, a company reports results far below expectations and the analyst cuts the forecast only slightly.`,
                `<b>Confirmation bias</b>: seeking and favouring information that supports one's view and ignoring evidence against it. The result can be an overly concentrated position in a favourite stock and missed warning signs.`,
                `<b>Representativeness bias</b>: classifying new information by past experience or stereotypes while neglecting base rates and sample size. Examples are treating a "good company" as a "good stock", or concluding from a fund's short burst of strong returns that the manager is skilled.`,
                `<b>Illusion of control</b>: believing one can control or influence outcomes that are actually beyond control, leading to excessive trading and concentrated positions.`,
                `<b>Hindsight bias</b>: seeing past events as having been predictable, which leads people to overrate their forecasting ability and can make them judge managers unfairly.`]],
        ['ex', `例子：三年的好表現`, `Example: three good years`,
              `一隻基金連續三年排名同類首四分之一，投資者認定經理有過人能力，把大部分儲蓄轉投這隻基金。但即使經理完全靠運氣，大量基金之中亦總會有一些連續三年表現出色；三年的樣本太少，不足以證明實力。之後基金表現回落至平均水平，正是忽略樣本大小的代表性偏差的代價。`,
              `A fund ranks in the top quarter of its peer group three years running, and an investor decides the manager has exceptional skill and moves most of their savings into it. But among a large number of funds, some will do well three years in a row by pure luck; three years is too small a sample to prove skill. When the fund's returns slip back to average, that is the cost of the representativeness bias of neglecting sample size.`],
        ['key', `認知錯誤源於推理錯誤，較易修正；情緒偏差源於感受，較難修正，往往要遷就。信念固著偏差包括保守、確認、代表性、控制錯覺和後見之明，令人堅持原有看法、對新資訊反應不足或過度推斷。`,
                `Cognitive errors come from faulty reasoning and are easier to correct; emotional biases come from feelings, are harder to correct and often have to be accommodated. Belief perseverance biases include conservatism, confirmation, representativeness, the illusion of control and hindsight; they make people cling to existing views, underreact to news or extrapolate too far.`]
      ]
    },
    {
      id: 'l2',
      title: [`資訊處理錯誤與情緒偏差`, `Information-processing errors and emotional biases`],
      blocks: [
        ['h3', `資訊處理錯誤`, `Information-processing errors`],
        ['ul', [`<b>錨定和調整</b>：以最初得到的數字（例如買入價或最初的預測）作為參照，之後調整不足。`,
                `<b>心理帳戶</b>：按資金的來源或用途把錢分開看待，忽略整體組合的風險。例如把獎金當作「閒錢」用來投機，或把組合分為「安全」和「進取」兩部分各自管理，而不考慮兩者的相關性。`,
                `<b>框架效應</b>：同一個選擇以不同方式表達，決定就不同。例如「有 70% 機會保住本金」比「有 30% 機會虧損」更易被接受。`,
                `<b>可得性偏差</b>：以例子是否容易想起來判斷事情的可能性，近期、鮮明或熟悉的事件會被高估。例如只投資自己熟悉的公司，或在大量負面新聞後高估危機的機會。`],
               [`<b>Anchoring and adjustment</b>: using the first number one meets (such as a purchase price or an initial forecast) as a reference point and then adjusting too little.`,
                `<b>Mental accounting</b>: treating money differently by where it came from or what it is for, ignoring the risk of the portfolio as a whole. Examples are using a bonus as "play money" for speculation, or running "safe" and "aggressive" parts of a portfolio separately without considering how they correlate.`,
                `<b>Framing bias</b>: making different decisions on the same choice depending on how it is presented. For example, "a 70% chance of keeping your capital" is accepted more readily than "a 30% chance of a loss".`,
                `<b>Availability bias</b>: judging how likely something is by how easily examples come to mind, so recent, vivid or familiar events are overrated. Examples are investing only in familiar companies, or overrating the chance of a crisis after a flood of bad news.`]],
        ['h3', `情緒偏差`, `Emotional biases`],
        ['ul', [`<b>損失厭惡</b>：損失帶來的痛苦大於同等收益帶來的快樂，研究估計約為兩倍。結果是過早賣出賺錢的股票、太久持有虧損的股票，稱為<b>處置效應</b>。`,
                `<b>過度自信</b>：高估自己的知識和能力，包括對預測過於肯定，導致交易過多、分散不足。`,
                `<b>自我控制偏差</b>：缺乏自律，為眼前的享受犧牲長遠目標，例如儲蓄不足，之後為追回進度而承擔過高風險。`,
                `<b>現狀偏差</b>：傾向維持現狀、不作改變，例如一直保留退休計劃的預設投資選擇。`,
                `<b>稟賦效應</b>：對自己已擁有的資產估值高於願意付出的買入價，例如不願出售繼承得來、並不適合自己的股票。`,
                `<b>後悔厭惡</b>：害怕決定錯誤後會後悔，因而不作決定，或跟隨大眾以減少後悔。`],
               [`<b>Loss aversion</b>: losses hurt more than equal gains please, by about twice according to research estimates. The result is selling winners too early and holding losers too long, known as the <b>disposition effect</b>.`,
                `<b>Overconfidence</b>: overrating one's knowledge and ability, including being too sure of forecasts, which leads to excessive trading and too little diversification.`,
                `<b>Self-control bias</b>: lacking the discipline to put long-term goals ahead of present pleasures, such as saving too little and later taking on too much risk to catch up.`,
                `<b>Status quo bias</b>: preferring to keep things as they are, such as leaving a retirement plan's default investment choice unchanged.`,
                `<b>Endowment bias</b>: valuing an asset one owns more than one would pay to buy it, such as refusing to sell unsuitable inherited shares.`,
                `<b>Regret aversion</b>: fearing the regret of a wrong decision and so not deciding at all, or following the crowd to limit regret.`]],
        ['w', 'sort', {
          title: [`以下行為反映認知錯誤還是情緒偏差？`, `Does each behaviour reflect a cognitive error or an emotional bias?`],
          cats: [[`認知錯誤`, `Cognitive error`], [`情緒偏差`, `Emotional bias`]],
          items: [
            { t: [`只閱讀支持自己看法的分析報告`, `Reading only research that supports one's view`], c: 0, x: [`確認偏差，屬於信念固著的認知錯誤。`, `Confirmation bias, a belief perseverance cognitive error.`] },
            { t: [`以當初的買入價判斷股價是高是低`, `Judging whether a price is high by what one paid`], c: 0, x: [`錨定和調整，屬於資訊處理錯誤。`, `Anchoring and adjustment, an information-processing error.`] },
            { t: [`不願賣出虧損的股票，因為賣出就等於承認損失`, `Refusing to sell a losing share because selling admits the loss`], c: 1, x: [`損失厭惡，情緒偏差，會造成處置效應。`, `Loss aversion, an emotional bias that produces the disposition effect.`] },
            { t: [`明知應該為退休儲蓄，每月卻總是先把錢花掉`, `Knowing one should save for retirement but spending first every month`], c: 1, x: [`自我控制偏差，屬於情緒偏差。`, `Self-control bias, an emotional bias.`] },
            { t: [`新聞多次報道銀行倒閉後，高估自己的銀行倒閉的機會`, `Overrating the chance of one's own bank failing after news of bank failures`], c: 0, x: [`可得性偏差：近期、鮮明的例子被高估。`, `Availability bias: recent, vivid examples are overrated.`] },
            { t: [`繼承了父母的股票，即使不適合自己也不願出售`, `Keeping inherited shares even though they do not suit one's needs`], c: 1, x: [`稟賦效應，屬於情緒偏差。`, `Endowment bias, an emotional bias.`] },
            { t: [`害怕買入後股價下跌會後悔，所以一直不作決定`, `Never deciding, for fear of regret if the price falls after buying`], c: 1, x: [`後悔厭惡，屬於情緒偏差。`, `Regret aversion, an emotional bias.`] },
            { t: [`把年終獎金當作「閒錢」，用來作高風險投機`, `Treating a year-end bonus as "play money" for risky speculation`], c: 0, x: [`心理帳戶，屬於資訊處理錯誤。`, `Mental accounting, an information-processing error.`] }
          ]
        }],
        ['dev', `系統的預設值很容易成為「錨」。交易輸入介面如果把上一筆交易的名義本金或息差預先填好，使用者可能只作輕微修改而不重新思考；退休計劃以自動參加和預設投資選擇提高儲蓄率，亦是利用了現狀偏差。設計介面時，預設值是一種影響決定的選擇，而不是中性的。`,
               `A system's defaults easily become anchors. If a trade entry screen pre-fills the notional or spread from the last trade, users may tweak it slightly instead of thinking afresh; retirement plans raise saving rates with automatic enrolment and default investment choices, which harnesses status quo bias. In interface design a default is a choice that shapes decisions, not a neutral setting.`],
        ['key', `資訊處理錯誤包括錨定和調整、心理帳戶、框架效應和可得性偏差。情緒偏差包括損失厭惡（導致處置效應）、過度自信、自我控制、現狀、稟賦和後悔厭惡。認知錯誤應盡量修正，情緒偏差往往要遷就。`,
                `Information-processing errors include anchoring and adjustment, mental accounting, framing and availability. Emotional biases include loss aversion (which causes the disposition effect), overconfidence, self-control, status quo, endowment and regret aversion. Cognitive errors should be corrected where possible; emotional biases often have to be accommodated.`]
      ]
    },
    {
      id: 'l3',
      title: [`行為偏差與市場現象`, `Behavioural biases and market patterns`],
      blocks: [
        ['p', `傳統金融理論假設投資者理性、市場有效率，但有些持續出現的市場現象難以用傳統理論解釋。行為金融學嘗試以投資者的偏差說明這些現象。`,
              `Traditional finance assumes rational investors and efficient markets, but some persistent market patterns are hard to explain that way. Behavioural finance tries to explain them through investors' biases.`],
        ['ul', [`<b>動量</b>：過去一段時間升得多的股票，在之後幾個月至一年往往繼續跑贏。投資者跟風（羊群行為）、追逐近期表現（可得性偏差）和害怕錯過（後悔厭惡）都可能推動這個現象。`,
                `<b>泡沫和崩潰</b>：價格遠高於基本價值，之後急跌。過度自信、確認偏差、把成功歸功於自己的自我歸因偏差，以及害怕錯過的心理會推高價格；下跌時，處置效應令投資者遲遲不肯止蝕。1990 年代末的科網泡沫和 2000 年代中期美國樓市泡沫都是例子。`,
                `<b>價值股與增長股</b>：長期而言，價值股的回報往往高於增長股。一個解釋是光環效應：投資者把增長快、知名度高的「好公司」視為「好投資」，於是付出過高的價格。`,
                `<b>本土偏好</b>：投資者偏重持有本國股票，因為熟悉而感到安心，結果分散不足。`],
               [`<b>Momentum</b>: shares that have risen most over a period tend to keep outperforming over the next few months to a year. Herding, chasing recent performance (availability bias) and fear of missing out (regret aversion) may all drive it.`,
                `<b>Bubbles and crashes</b>: prices rise far above fundamental value and then fall sharply. Overconfidence, confirmation bias, self-attribution bias (crediting success to oneself) and fear of missing out push prices up; on the way down, the disposition effect makes investors slow to cut losses. The late-1990s dot-com bubble and the mid-2000s US housing bubble are examples.`,
                `<b>Value versus growth</b>: over the long run, value shares have tended to earn more than growth shares. One explanation is the halo effect: investors treat fast-growing, well-known "good companies" as "good investments" and pay too much for them.`,
                `<b>Home bias</b>: investors overweight domestic shares because familiarity feels safe, and end up underdiversified.`]],
        ['p', `需要留意的是，這些現象未必都是錯誤定價。有些可能反映傳統模型沒有捕捉到的風險溢價；有些在被廣泛發現後會減弱甚至消失；亦有些可能只是數據挖掘的結果。`,
              `These patterns are not necessarily mispricing. Some may reflect risk premiums that traditional models miss, some weaken or vanish once widely known, and some may simply be the product of data mining.`],
        ['ca', `加拿大每年在 RRSP 供款限期（每年 2 月底或 3 月初）前都有大量臨急供款，很多人到最後幾天才匆忙決定投資甚麼，甚至先把錢放在現金。這反映自我控制偏差和拖延；預先設定每月自動供款，可以減少這種情況。`,
               `Every year Canada sees a rush of last-minute contributions before the RRSP deadline (late February or early March each year), with many people deciding what to invest in only in the final days, or parking the money in cash. This reflects self-control bias and procrastination; setting up automatic monthly contributions in advance reduces it.`],
        ['key', `行為偏差可以解釋動量、泡沫和崩潰、價值股跑贏增長股和本土偏好等現象，但部分現象亦可能反映風險溢價、在被發現後消失，或只是數據挖掘的結果。`,
                `Behavioural biases can help explain momentum, bubbles and crashes, value beating growth and home bias, though some of these patterns may instead reflect risk premiums, fade once discovered or be products of data mining.`]
      ]
    }
  ],
  quiz: [
    [`以下哪項正確比較認知錯誤和情緒偏差？`, `Which correctly compares cognitive errors and emotional biases?`,
      [[`認知錯誤較易以教育和資訊修正，情緒偏差往往要遷就`, `Cognitive errors are easier to fix with education; emotional biases often need accommodating`], [`情緒偏差較易以教育和資訊修正，認知錯誤往往要遷就`, `Emotional biases are easier to fix with education; cognitive errors often need accommodating`], [`兩類偏差都可以輕易修正，不需要作任何特別處理`, `Both kinds of bias are easily fixed and need no special handling at all`]], 0,
      `認知錯誤源於推理，可以透過教育和更好的資訊修正；情緒偏差源於感受，較難修正。`, `Cognitive errors come from reasoning and can be corrected with education and better information; emotional biases come from feelings and are harder to correct.`],
    [`投資者太早賣出賺錢的股票，卻太久持有虧損的股票。這最可能源於哪種偏差？`, `An investor sells winners too early and holds losers too long. Which bias most likely explains this?`,
      [[`損失厭惡`, `Loss aversion`], [`保守偏差`, `Conservatism bias`], [`可得性偏差`, `Availability bias`]], 0,
      `損失帶來的痛苦大於同等收益的快樂，導致處置效應。`, `Losses hurt more than equal gains please, which produces the disposition effect.`],
    [`投資者只閱讀支持自己看好某隻股票的報告，忽略負面消息。這是哪種偏差？`, `An investor reads only reports that support their bullish view of a stock and ignores bad news. Which bias is this?`,
      [[`確認偏差`, `Confirmation bias`], [`後見之明偏差`, `Hindsight bias`], [`稟賦效應`, `Endowment bias`]], 0,
      `只尋找支持自己看法的資訊是確認偏差，屬於信念固著的認知錯誤。`, `Seeking only information that supports one's view is confirmation bias, a belief perseverance cognitive error.`],
    [`投資者以能否輕易想起近期的股災新聞，來判斷股災再次發生的機會。這是哪種偏差？`, `An investor judges the chance of another crash by how easily they recall recent crash headlines. Which bias is this?`,
      [[`可得性偏差`, `Availability bias`], [`框架效應`, `Framing bias`], [`現狀偏差`, `Status quo bias`]], 0,
      `以例子是否容易想起來判斷可能性，就是可得性偏差。`, `Judging likelihood by how easily examples come to mind is availability bias.`],
    [`僱員加入退休計劃後，從來沒有更改預設的投資選擇。這最能反映哪種偏差？`, `After joining a retirement plan, an employee never changes the default investment choice. Which bias does this best reflect?`,
      [[`現狀偏差`, `Status quo bias`], [`代表性偏差`, `Representativeness bias`], [`控制錯覺`, `Illusion of control`]], 0,
      `傾向維持現狀、不作改變是現狀偏差，屬於情緒偏差。`, `Preferring to leave things as they are is status quo bias, an emotional bias.`],
    [`投資者把年終獎金當作「閒錢」，承擔的風險遠高於處理薪金儲蓄時。這是哪種偏差？`, `An investor treats a year-end bonus as "play money" and takes far more risk with it than with salary savings. Which bias is this?`,
      [[`心理帳戶`, `Mental accounting`], [`過度自信`, `Overconfidence`], [`錨定和調整`, `Anchoring and adjustment`]], 0,
      `按資金來源把錢分開看待、忽略整體組合，就是心理帳戶。`, `Treating money differently by its source and ignoring the portfolio as a whole is mental accounting.`],
    [`以下哪一項屬於情緒偏差？`, `Which of these is an emotional bias?`,
      [[`後悔厭惡`, `Regret aversion`], [`錨定和調整`, `Anchoring and adjustment`], [`保守偏差`, `Conservatism bias`]], 0,
      `後悔厭惡源於感受；錨定是資訊處理錯誤，保守偏差是信念固著偏差，兩者都屬於認知錯誤。`, `Regret aversion comes from feelings; anchoring is an information-processing error and conservatism a belief perseverance bias, both cognitive errors.`],
    [`過去升得多的股票在之後一段時間往往繼續跑贏，部分原因是投資者跟風和追逐近期表現。這個現象稱為：`, `Shares that have risen most tend to keep outperforming for a while, partly because investors herd and chase recent performance. This pattern is called:`,
      [[`動量效應`, `The momentum effect`], [`價值效應`, `The value effect`], [`本土偏好`, `Home bias`]], 0,
      `跟風和追逐近期表現會推動動量；價值效應是價值股長期跑贏增長股，本土偏好是偏重本國股票。`, `Herding and chasing recent returns drive momentum; the value effect is value beating growth over time, and home bias is overweighting domestic shares.`]
  ],
  terms: [
    [`認知錯誤`, `Cognitive errors`, `源於推理、統計、資訊處理或記憶缺陷的偏差，較易透過教育和資訊修正。`, `Biases from faulty reasoning, statistics, information processing or memory, which education and information can more easily correct.`],
    [`情緒偏差`, `Emotional biases`, `源於感受、衝動或直覺的偏差，較難修正，往往要遷就。`, `Biases from feelings, impulses or intuition, which are harder to correct and often have to be accommodated.`],
    [`保守偏差`, `Conservatism bias`, `堅持原有看法，對新資訊反應不足。`, `Sticking to earlier views and underreacting to new information.`],
    [`確認偏差`, `Confirmation bias`, `只尋找和重視支持自己看法的資訊。`, `Seeking and favouring information that supports one's views.`],
    [`代表性偏差`, `Representativeness bias`, `按過往經驗或刻板印象歸類新資訊，忽略基本比率和樣本大小。`, `Classifying new information by past experience or stereotypes, neglecting base rates and sample size.`],
    [`控制錯覺`, `Illusion of control`, `以為能夠控制或影響其實無法控制的結果。`, `Believing one can control or influence outcomes that are beyond control.`],
    [`後見之明偏差`, `Hindsight bias`, `事後覺得事情早可預見，高估自己的預測能力。`, `Seeing past events as predictable and so overrating one's forecasting ability.`],
    [`錨定和調整`, `Anchoring and adjustment`, `以最初的數字作參照，之後調整不足。`, `Using a first number as a reference point and adjusting too little from it.`],
    [`心理帳戶`, `Mental accounting`, `按資金來源或用途把錢分開看待，忽略整體組合。`, `Treating money differently by source or use, ignoring the portfolio as a whole.`],
    [`框架效應`, `Framing bias`, `同一個選擇因表達方式不同而作出不同決定。`, `Deciding differently on the same choice depending on how it is presented.`],
    [`可得性偏差`, `Availability bias`, `以例子是否容易想起來判斷可能性，高估近期和鮮明的事件。`, `Judging likelihood by how easily examples come to mind, overrating recent and vivid events.`],
    [`損失厭惡`, `Loss aversion`, `損失帶來的痛苦大於同等收益帶來的快樂。`, `Feeling losses more strongly than equal gains.`],
    [`處置效應`, `Disposition effect`, `過早賣出賺錢的投資、太久持有虧損的投資。`, `Selling winners too early and holding losers too long.`],
    [`過度自信`, `Overconfidence bias`, `高估自己的知識、能力和預測的準確度。`, `Overrating one's knowledge, ability and the accuracy of one's forecasts.`],
    [`自我控制偏差`, `Self-control bias`, `缺乏自律，為眼前享受犧牲長遠目標。`, `Lacking the discipline to put long-term goals ahead of present pleasures.`],
    [`現狀偏差`, `Status quo bias`, `傾向維持現狀、不作改變。`, `Preferring to keep things as they are.`],
    [`稟賦效應`, `Endowment bias`, `對已擁有資產的估值高於願意付出的買入價。`, `Valuing an asset one owns more than one would pay to buy it.`],
    [`後悔厭惡`, `Regret-aversion bias`, `害怕決定錯誤後後悔，因而不作決定或跟隨大眾。`, `Avoiding decisions, or following the crowd, for fear of regretting a wrong choice.`],
    [`動量效應`, `Momentum effect`, `近期表現好的股票在之後一段時間繼續跑贏的現象。`, `The tendency of recent winners to keep outperforming for a while.`]
  ]
});
