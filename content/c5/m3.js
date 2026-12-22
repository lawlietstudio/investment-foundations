/* Course 5 · Module 3 — Risk Management (original content) */
IF.addModule({
  id: 'c5m3',
  intro: [
    `風險管理不是要消除所有風險，而是確保機構承擔的是經過了解、有回報而且在承受範圍內的風險。本單元介紹風險的分類、風險管理程序和職能，再深入討論營運風險、合規風險、投資風險和風險值（VaR）。`,
    `Risk management is not about removing all risk, but making sure an organisation takes risks that are understood, rewarded and within its tolerance. This module covers how risks are classified, the risk management process and functions, then operational, compliance and investment risk, and value at risk (VaR).`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`風險的定義與分類`, `Definition and classification of risks`],
      blocks: [
        ['p', `風險是結果的不確定性，包括比預期差的結果，也包括比預期好的結果。投資機構承擔風險以賺取回報，所以重點是承擔「正確」的風險，並避免無意中承擔的風險。`,
              `Risk is uncertainty about outcomes — results worse than expected, and better. Investment firms take risk to earn returns, so the point is to take the right risks and avoid those taken unknowingly.`],
        ['tbl', {
          head: [[`類別`, `Category`], [`風險`, `Risk`], [`說明`, `What it means`]],
          rows: [
            [[`財務風險`, `Financial`], [`市場風險`, `Market risk`], [`價格、利率、匯率或商品價格變動造成損失`, `Losses from moves in prices, rates, currencies or commodities`]],
            [[`財務風險`, `Financial`], [`信貸風險`, `Credit risk`], [`借款人或交易對手未能履行責任`, `A borrower or counterparty fails to pay`]],
            [[`財務風險`, `Financial`], [`流動性風險`, `Liquidity risk`], [`未能以合理價格及時買賣資產，或未能及時籌集資金`, `Being unable to trade assets at a fair price in time, or to raise funds when needed`]],
            [[`非財務風險`, `Non-financial`], [`營運風險`, `Operational risk`], [`程序、人員、系統或外部事件出錯`, `Failures of processes, people, systems or external events`]],
            [[`非財務風險`, `Non-financial`], [`合規和法律風險`, `Compliance and legal risk`], [`違反法例和規則而受罰`, `Penalties for breaking laws and rules`]],
            [[`非財務風險`, `Non-financial`], [`聲譽風險`, `Reputational risk`], [`公眾信任受損，令客戶和業務流失`, `Damage to public trust that drives away clients and business`]],
            [[`非財務風險`, `Non-financial`], [`策略和模型風險`, `Strategic and model risk`], [`錯誤的業務策略，或模型的假設和程式出錯`, `A wrong business strategy, or flawed model assumptions or code`]]
          ]
        }],
        ['p', `機構通常先訂立風險胃納（risk appetite），即為達到目標願意承擔的整體風險水平；再訂立具體的風險承受限額（risk tolerance 或 limits），例如每個交易部門的最大虧損或某類資產的最高比重。`,
              `Firms usually set a risk appetite — the overall level of risk they are willing to take to meet their goals — and then specific tolerances or limits, such as a maximum loss for each trading desk or a cap on an asset class.`],
        ['w', 'sort', {
          cats: [[`財務風險`, `Financial risk`], [`非財務風險`, `Non-financial risk`]],
          items: [
            { t: [`持有的債券因利率上升而下跌`, `Bonds held fall because rates rise`], c: 0, x: [`這是市場風險。`, `This is market risk.`] },
            { t: [`掉期的交易對手倒閉`, `A swap counterparty goes bankrupt`], c: 0, x: [`這是信貸（交易對手）風險。`, `This is credit (counterparty) risk.`] },
            { t: [`員工輸入交易時多打了一個零`, `An employee adds an extra zero when entering a trade`], c: 1, x: [`這是營運風險。`, `This is operational risk.`] },
            { t: [`公司因洗錢監控不足被監管機構罰款`, `The firm is fined for weak anti-money-laundering controls`], c: 1, x: [`這是合規風險。`, `This is compliance risk.`] },
            { t: [`市場恐慌時，持有的小型股找不到買家`, `In a panic, no buyers can be found for small-cap holdings`], c: 0, x: [`這是流動性風險。`, `This is liquidity risk.`] },
            { t: [`負面新聞令客戶大量撤資`, `Bad press makes clients pull money out`], c: 1, x: [`這是聲譽風險。`, `This is reputational risk.`] }
          ]
        }],
        ['key', `風險是結果的不確定性；財務風險包括市場、信貸和流動性風險，非財務風險包括營運、合規、聲譽、策略和模型風險；風險胃納和限額界定可以承擔多少風險。`,
                `Risk is uncertainty of outcomes; financial risks are market, credit and liquidity risk, non-financial risks include operational, compliance, reputational, strategic and model risk; risk appetite and limits define how much risk to take.`]
      ]
    },
    {
      id: 'l2',
      title: [`風險管理程序`, `The risk management process`],
      blocks: [
        ['p', `風險管理是一個持續的循環：`, `Risk management is a continuous cycle:`],
        ['ol', [
          `<b>訂立背景</b>：根據機構的目標，訂立風險胃納和限額。`,
          `<b>識別風險</b>：找出可能影響目標的事件，例如透過工作坊、流程分析和過往事件紀錄。`,
          `<b>評估風險</b>：估計每項風險的可能性和影響，常用風險矩陣（heat map）排列優次。`,
          `<b>應對風險</b>：決定避免、減低、轉移還是接受。`,
          `<b>監察和報告</b>：持續追蹤風險指標和限額，向管理層和董事會報告，並因應變化調整。`
        ], [
          `<b>Set the context</b>: define risk appetite and limits from the organisation's objectives.`,
          `<b>Identify</b>: find events that could affect objectives, through workshops, process reviews and records of past incidents.`,
          `<b>Assess</b>: estimate each risk's likelihood and impact, often ranked on a risk matrix (heat map).`,
          `<b>Respond</b>: decide whether to avoid, reduce, transfer or accept.`,
          `<b>Monitor and report</b>: track risk indicators and limits, report to management and the board, and adjust as things change.`
        ]],
        ['tbl', {
          head: [[`應對方法`, `Response`], [`做法`, `What it means`], [`例子`, `Example`]],
          rows: [
            [[`避免`, `Avoid`], [`不進行相關活動`, `Don't do the activity`], [`退出風險過高的業務`, `Exiting a business that is too risky`]],
            [[`減低`, `Reduce`], [`以監控措施降低可能性或影響`, `Use controls to lower likelihood or impact`], [`大額付款須兩人批核`, `Requiring two approvals for large payments`]],
            [[`轉移`, `Transfer`], [`把風險轉給另一方`, `Shift the risk to another party`], [`購買保險；用衍生工具對沖`, `Buying insurance; hedging with derivatives`]],
            [[`接受`, `Accept`], [`在承受範圍內保留風險`, `Keep the risk within tolerance`], [`影響輕微的日常小風險`, `Minor everyday risks with little impact`]]
          ]
        }],
        ['w', 'sort', {
          cats: [[`避免`, `Avoid`], [`減低`, `Reduce`], [`轉移`, `Transfer`], [`接受`, `Accept`]],
          items: [
            { t: [`為辦公室大樓購買火險`, `Buying fire insurance for the office building`], c: 2, x: [`保險把損失轉給保險公司。`, `Insurance shifts the loss to the insurer.`] },
            { t: [`決定不再為高風險司法管轄區的客戶開戶`, `Deciding to stop opening accounts for clients in high-risk jurisdictions`], c: 0, x: [`停止相關活動就是避免。`, `Stopping the activity avoids the risk.`] },
            { t: [`為交易員設定持倉上限`, `Setting position limits for traders`], c: 1, x: [`限額降低潛在損失。`, `Limits reduce potential losses.`] },
            { t: [`用遠期合約對沖外幣收入`, `Hedging foreign revenue with forwards`], c: 2, x: [`對沖把匯率風險轉給交易對手。`, `The hedge passes currency risk to the counterparty.`] },
            { t: [`辦公室文具偶爾遺失，不作特別處理`, `Office supplies occasionally go missing; nothing special is done`], c: 3, x: [`影響輕微，在承受範圍內接受。`, `Minor and within tolerance, so it is accepted.`] },
            { t: [`系統上線前加入自動測試和兩人覆核`, `Adding automated tests and a second reviewer before releases`], c: 1, x: [`監控措施降低出錯的機會。`, `Controls lower the chance of failure.`] }
          ]
        }],
        ['key', `風險管理程序包括訂立背景、識別、評估、應對和監察報告；應對方法有避免、減低、轉移和接受；這是一個持續的循環。`,
                `The process is: set context, identify, assess, respond, monitor and report; responses are avoid, reduce, transfer or accept; it is a continuous cycle.`]
      ]
    },
    {
      id: 'l3',
      title: [`風險管理職能`, `Risk management functions`],
      blocks: [
        ['p', `有效的風險管理需要清晰的管治架構和分工。常見的框架是「三道防線」模式（three lines model）。點選下圖了解各方的角色。`, `Effective risk management needs clear governance and division of roles. A common framework is the three lines model. Select each party below to see its role.`],
        ['w', 'map', {
          views: [{
            label: [`三道防線`, `The three lines model`],
            cols: [
              { title: [`管治`, `Governance`], items: [
                { id: 'brd', label: [`董事會和風險委員會`, `Board and risk committee`], d: [`訂立風險胃納，監督風險管理架構，並向持份者負責。`, `Sets risk appetite, oversees the risk framework and is accountable to stakeholders.`] },
                { id: 'cro', label: [`首席風險官`, `Chief risk officer`], d: [`領導風險管理職能，可以直接向董事會或風險委員會匯報，以保持獨立。`, `Leads the risk function and can report directly to the board or risk committee, preserving independence.`] }
              ] },
              { title: [`三道防線`, `Three lines`], items: [
                { id: 'l1', label: [`第一道：業務部門`, `First line: the business`], d: [`前線業務和營運部門擁有並管理自己的風險，例如交易員遵守限額、營運部門做對帳。`, `Front-line business and operations own and manage their risks — traders keep within limits, operations reconcile accounts.`] },
                { id: 'l2', label: [`第二道：風險管理和合規`, `Second line: risk and compliance`], d: [`制定政策和方法，獨立監察和質疑第一道防線，並匯報整體風險。`, `Set policies and methods, independently monitor and challenge the first line, and report overall risk.`] },
                { id: 'l3', label: [`第三道：內部審計`, `Third line: internal audit`], d: [`向董事會獨立保證風險管理和監控是否有效。`, `Gives the board independent assurance on whether risk management and controls work.`] }
              ] },
              { title: [`外部`, `External`], items: [
                { id: 'ext', label: [`外部核數師和監管機構`, `External auditors and regulators`], d: [`在機構以外提供額外的審查和監督。`, `Provide further review and supervision from outside the firm.`] }
              ] }
            ]
          }]
        }],
        ['p', `風險管理職能要有足夠的權力和資源，並且獨立於追求利潤的業務部門。良好的風險文化同樣重要：員工應該願意及早上報問題，獎勵制度亦不應鼓勵過度冒險。`,
              `The risk function needs enough authority and resources, and independence from the profit-seeking business. A sound risk culture matters too: staff should feel able to raise problems early, and pay schemes should not reward excessive risk-taking.`],
        ['dev', `在交易系統中，限額檢查、交易前風險控制和權限分隔，都是第一道防線的監控措施；系統的變更管理和存取紀錄，則是第二、三道防線經常審視的項目。`,
                `In trading systems, limit checks, pre-trade risk controls and separation of permissions are first-line controls; change management and access logs are items the second and third lines often review.`],
        ['key', `董事會訂立風險胃納並監督；第一道防線（業務）擁有風險，第二道（風險管理和合規）監察，第三道（內部審計）獨立保證；風險職能要獨立，風險文化很重要。`,
                `The board sets risk appetite and oversees; the first line (the business) owns risk, the second (risk and compliance) oversees, the third (internal audit) gives independent assurance; the risk function needs independence, and culture matters.`]
      ]
    },
    {
      id: 'l4',
      title: [`營運風險`, `Operational risk`],
      blocks: [
        ['p', `營運風險是由於內部程序、人員和系統不足或失效，或者外部事件而造成損失的風險。它存在於每一項業務之中，而且往往在出事後才被注意。`,
              `Operational risk is the risk of loss from inadequate or failed internal processes, people and systems, or from external events. It exists in every business and is often noticed only after something goes wrong.`],
        ['tbl', {
          head: [[`來源`, `Source`], [`例子`, `Examples`]],
          rows: [
            [[`人員`, `People`], [`錯誤、欺詐、未經授權的交易、關鍵人員離職`, `Errors, fraud, unauthorised trading, loss of key staff`]],
            [[`程序`, `Processes`], [`交收出錯、文件不全、對帳失誤`, `Settlement errors, incomplete documentation, reconciliation failures`]],
            [[`系統`, `Systems`], [`系統故障、程式錯誤、網絡攻擊`, `System outages, software bugs, cyber attacks`]],
            [[`外部事件`, `External events`], [`天災、疫情、外判服務供應商出事`, `Natural disasters, pandemics, failures at outsourced providers`]]
          ]
        }],
        ['p', `常見的監控措施包括：職責分隔（例如交易員不能自行確認和交收交易）、四眼原則（重要操作須兩人覆核）、每日對帳、變更管理、存取權限控制、業務持續計劃，以及事件紀錄和根本原因分析。`,
              `Common controls include segregation of duties (traders cannot confirm or settle their own trades), the four-eyes principle (two people review key actions), daily reconciliations, change management, access controls, business continuity plans, and incident logs with root-cause analysis.`],
        ['ex', `例子：Knight Capital 的 45 分鐘`, `Example: Knight Capital's 45 minutes`,
              `2012 年 8 月 1 日開市後約 45 分鐘內，美國做市商 Knight Capital 的訂單路由系統，為了執行 212 張客戶訂單，向市場發出了超過 400 萬張訂單，令公司損失超過 4.6 億美元。原因是新程式沒有部署到所有伺服器，令一段早已停用的舊程式被重新啟動；開市前系統其實發出了 97 封錯誤提示電郵，但沒有人跟進。美國證交會其後指公司違反市場准入規則，風險控制和程式部署程序不足，罰款 1,200 萬美元。`,
              `In about 45 minutes after the open on 1 August 2012, US market maker Knight Capital's order router sent more than 4 million orders into the market while trying to fill 212 customer orders, costing the firm more than US$460 million. New code had not been deployed to every server, which reactivated long-retired legacy code; before the open the system had sent 97 error emails, but no one acted on them. The SEC later found it had broken the market access rule, with inadequate risk controls and code deployment procedures, and fined it US$12 million.`],
        ['dev', `Knight Capital 的教訓對開發者特別重要：部署要自動化並驗證每一台伺服器、移除不再使用的程式、重用旗標（flag）前要確認舊邏輯已刪除、設定交易前的數量和金額上限，以及準備可以即時停止交易的「緊急開關」（kill switch）。`,
                `Knight Capital's lessons matter especially to developers: automate deployments and verify every server, remove dead code, make sure old logic is gone before reusing a flag, set pre-trade quantity and value limits, and have a kill switch that can stop trading at once.`],
        ['key', `營運風險來自人員、程序、系統和外部事件；職責分隔、四眼原則、對帳、變更管理和業務持續計劃是常見的監控措施；系統出錯可以在極短時間內造成巨大損失。`,
                `Operational risk comes from people, processes, systems and external events; segregation of duties, four eyes, reconciliations, change management and business continuity are common controls; system failures can cause huge losses in minutes.`]
      ]
    },
    {
      id: 'l5',
      title: [`合規風險`, `Compliance risk`],
      blocks: [
        ['p', `合規風險是機構因未能遵守法例、規則和行業守則，而遭受法律或監管制裁、財務損失或聲譽損害的風險。投資行業受到嚴格規管，主要的合規範疇包括：`,
              `Compliance risk is the risk of legal or regulatory sanctions, financial loss or reputational damage from failing to comply with laws, rules and codes of conduct. The investment industry is tightly regulated, and the main compliance areas include:`],
        ['ul', [
          `<b>認識你的客戶和反洗錢</b>：核實客戶身份、了解資金來源、監察和舉報可疑交易。`,
          `<b>合適性</b>：建議和交易切合客戶的需要和風險承受度。`,
          `<b>利益衝突</b>：識別、避免或妥善處理衝突，並向客戶披露。`,
          `<b>市場失當行為</b>：禁止內幕交易和操縱市場，並監察員工的個人交易。`,
          `<b>最佳執行和公平分配</b>：為客戶取得最好的成交結果，公平地分配交易。`,
          `<b>私隱和紀錄保存</b>：保護客戶資料，保存所需的紀錄。`
        ], [
          `<b>Know your client and anti-money laundering</b>: verifying identity, understanding the source of funds, monitoring and reporting suspicious transactions.`,
          `<b>Suitability</b>: recommendations and trades fit the client's needs and risk tolerance.`,
          `<b>Conflicts of interest</b>: identifying, avoiding or managing conflicts and disclosing them to clients.`,
          `<b>Market abuse</b>: banning insider trading and manipulation, and monitoring staff's personal trading.`,
          `<b>Best execution and fair allocation</b>: getting clients the best result and allocating trades fairly.`,
          `<b>Privacy and record keeping</b>: protecting client data and keeping required records.`
        ]],
        ['p', `合規計劃通常包括政策和程序、員工培訓、監察和交易監控、定期測試，以及向管理層和董事會報告。最重要的是文化：合規應被視為業務的一部分，而不是事後的檢查。`,
              `A compliance programme usually includes policies and procedures, staff training, surveillance and trade monitoring, regular testing, and reporting to management and the board. Culture matters most: compliance should be part of how business is done, not an after-the-fact check.`],
        ['ex', `例子：道明銀行的反洗錢失誤`, `Example: TD Bank's anti-money-laundering failures`,
              `2024 年 10 月，道明銀行（TD）的美國業務承認違反美國《銀行保密法》，包括未能維持合規的反洗錢計劃，並承認串謀洗錢，須向美國當局支付合共約 30.9 億美元罰款，美國零售銀行業務的資產規模亦受到上限限制，並須接受獨立監察。美國司法部指，銀行在 2014 至 2023 年間未有因應已知風險更新反洗錢計劃。`,
              `In October 2024, TD Bank's US operations pleaded guilty to US Bank Secrecy Act violations, including failing to maintain a compliant anti-money-laundering programme, and to conspiracy to launder money. They agreed to pay about US$3.09 billion to US authorities, accepted a cap on the size of the US retail bank's assets, and must work under an independent monitor. The US Justice Department said the bank failed to update its AML programme to address known risks between 2014 and 2023.`],
        ['ca', `在加拿大，加拿大金融交易和報告分析中心（FINTRAC）負責反洗錢和反恐融資的監管；CIRO 監管投資交易商和互惠基金交易商；各省證券監管機構執行證券法例；聯邦金融機構監理總署（OSFI）則監管聯邦註冊的銀行和保險公司。`,
              `In Canada, FINTRAC (the Financial Transactions and Reports Analysis Centre) oversees anti-money-laundering and anti-terrorist-financing compliance; CIRO regulates investment and mutual fund dealers; provincial securities regulators enforce securities law; and OSFI (the Office of the Superintendent of Financial Institutions) supervises federally regulated banks and insurers.`],
        ['w', 'sort', {
          cats: [[`反洗錢`, `Anti-money laundering`], [`合適性`, `Suitability`], [`利益衝突`, `Conflicts of interest`], [`市場失當行為`, `Market abuse`]],
          items: [
            { t: [`客戶多次存入略低於申報門檻的現金`, `A client repeatedly deposits cash just below the reporting threshold`], c: 0, x: [`拆細存款是洗錢的警號。`, `Structuring deposits is a money-laundering red flag.`] },
            { t: [`向一位即將退休、只能承受低風險的客戶推銷槓桿產品`, `Selling a leveraged product to a low-risk client about to retire`], c: 1, x: [`產品不切合客戶的風險承受度。`, `The product does not fit the client's risk tolerance.`] },
            { t: [`顧問推薦佣金較高的自家產品，沒有向客戶披露`, `An adviser pushes in-house products paying higher commission without telling the client`], c: 2, x: [`未披露的衝突損害客戶利益。`, `An undisclosed conflict harms the client.`] },
            { t: [`員工在公司公佈收購消息前買入目標公司股票`, `An employee buys the target's shares before the firm announces a takeover`], c: 3, x: [`這是內幕交易。`, `This is insider trading.`] },
            { t: [`交易員在收市前大量買入以推高股價`, `A trader buys heavily just before the close to push the price up`], c: 3, x: [`這是操縱市場。`, `This is market manipulation.`] },
            { t: [`客戶無法解釋大筆資金的來源`, `A client cannot explain the source of large sums`], c: 0, x: [`要進一步審查，並考慮舉報可疑交易。`, `It needs enhanced due diligence and may call for a suspicious transaction report.`] }
          ]
        }],
        ['key', `合規風險是違反法例和規則而受到制裁、損失和聲譽損害的風險；主要範疇包括反洗錢、合適性、利益衝突和市場失當行為；合規計劃和文化同樣重要。`,
                `Compliance risk is the risk of sanctions, losses and reputational damage from breaking laws and rules; key areas are AML, suitability, conflicts and market abuse; programmes and culture both matter.`]
      ]
    },
    {
      id: 'l6',
      title: [`投資風險`, `Investment risk`],
      blocks: [
        ['p', `投資風險是投資組合的價值因市場和交易對手等因素而下跌的風險。主要類別包括：`, `Investment risk is the risk that a portfolio loses value through markets, counterparties and similar forces. The main types are:`],
        ['tbl', {
          head: [[`風險`, `Risk`], [`量度方法`, `How it is measured`], [`管理方法`, `How it is managed`]],
          rows: [
            [[`股票市場風險`, `Equity market risk`], [`標準差、貝他`, `Standard deviation, beta`], [`分散投資、對沖、限額`, `Diversification, hedging, limits`]],
            [[`利率風險`, `Interest rate risk`], [`存續期`, `Duration`], [`存續期配對、利率掉期`, `Duration matching, interest rate swaps`]],
            [[`貨幣風險`, `Currency risk`], [`外幣持倉的金額和波動`, `Size and volatility of foreign exposure`], [`遠期合約對沖`, `Forward hedges`]],
            [[`信貸風險`, `Credit risk`], [`信貸評級、息差、違約機率`, `Ratings, spreads, default probabilities`], [`分散發行人、抵押品、信用違約掉期`, `Issuer diversification, collateral, credit default swaps`]],
            [[`流動性風險`, `Liquidity risk`], [`成交量、買賣差價、變現所需日數`, `Trading volume, bid-ask spreads, days to liquidate`], [`持有足夠的流動資產，配合贖回條款`, `Holding enough liquid assets and matching redemption terms`]],
            [[`集中和槓桿風險`, `Concentration and leverage`], [`最大持倉比重、槓桿倍數`, `Largest positions, leverage ratios`], [`持倉和槓桿上限`, `Position and leverage caps`]]
          ]
        }],
        ['p', `除了統計量度，風險管理亦會做壓力測試和情境分析：假設利率急升、股市急跌或信貸息差擴闊，組合會損失多少？這可以揭示統計模型忽略的極端風險。`,
              `Beyond statistical measures, risk managers run stress tests and scenario analysis: how much would the portfolio lose if rates jumped, shares crashed or credit spreads widened? This can reveal extreme risks that statistical models miss.`],
        ['ex', `例子：2022 年英國退休基金的抵押品危機`, `Example: the UK pension collateral crunch of 2022`,
              `2022 年 9 月，英國政府公佈財政計劃後，長期國債孳息急升。不少退休基金透過「負債驅動投資」（LDI）策略，以衍生工具和槓桿對沖利率風險，孳息急升令它們要在短時間內補交大量抵押品，被迫沽售國債，形成惡性循環，英倫銀行最終要入市購買長期國債穩定市場。這說明對沖本身可以帶來流動性風險。`,
              `In September 2022, after the UK government's fiscal announcement, long-term gilt yields surged. Many pension funds used liability-driven investment (LDI) strategies that hedged rate risk with derivatives and leverage; the jump in yields forced them to post large amounts of collateral quickly, so they sold gilts, feeding a downward spiral until the Bank of England stepped in to buy long-dated gilts. Hedging itself can create liquidity risk.`],
        ['dev', `總回報掉期等衍生工具每日按市價計算抵押品。系統要能及時計算變動保證金並發出追收通知（margin call），並模擬市場急變時的抵押品需要，這是流動性風險管理的重要一環。`,
                `Derivatives such as total return swaps are collateralised daily at market value. Systems must calculate and call variation margin on time and simulate collateral needs in sharp market moves — a key part of managing liquidity risk.`],
        ['key', `投資風險包括市場、利率、貨幣、信貸、流動性、集中和槓桿風險；每種風險有相應的量度和管理方法；壓力測試能揭示模型忽略的極端風險。`,
                `Investment risk spans market, rate, currency, credit, liquidity, concentration and leverage risk, each with its own measures and controls; stress tests reveal extremes that models miss.`]
      ]
    },
    {
      id: 'l7',
      title: [`風險值（VaR）`, `Value at risk (VaR)`],
      blocks: [
        ['p', `風險值（value at risk, VaR）用一個數字概括組合的下跌風險：在指定的置信水平和持有期內，組合的損失不會超過的金額。例如「一日 95% VaR 為 20 萬元」代表在正常市況下，約有 95% 的日子損失不會超過 20 萬元，約 5% 的日子會超過。`,
              `Value at risk (VaR) sums up a portfolio's downside in one number: the loss that will not be exceeded at a given confidence level over a given period. A one-day 95% VaR of $200,000 means that in normal markets, losses stay within $200,000 on about 95% of days and exceed it on about 5%.`],
        ['h3', `三種計算方法`, `Three ways to calculate it`],
        ['tbl', {
          head: [[`方法`, `Method`], [`做法`, `How it works`], [`優點與缺點`, `Pros and cons`]],
          rows: [
            [[`參數法（方差—協方差法）`, `Parametric (variance–covariance)`], [`假設回報服從常態分佈，用標準差和相關係數計算`, `Assumes normal returns and uses volatilities and correlations`], [`簡單快捷，但低估肥尾和期權等非線性風險`, `Simple and fast, but understates fat tails and non-linear risks such as options`]],
            [[`歷史模擬法`, `Historical simulation`], [`把過去一段時間每日的市場變動套用到現有組合`, `Applies each day's past market moves to today's portfolio`], [`毋須假設分佈，但假設歷史會重演`, `No distribution assumption, but assumes the past repeats`]],
            [[`蒙地卡羅模擬`, `Monte Carlo simulation`], [`隨機產生大量可能的市場情境`, `Generates many random market scenarios`], [`靈活，可處理複雜工具，但依賴模型和計算量大`, `Flexible and handles complex instruments, but model-dependent and computationally heavy`]]
          ]
        }],
        ['f', [`參數法 VaR = z × σ × √t × 組合價值`, `Parametric VaR = z × σ × √t × portfolio value`], `95% 時 z ≈ 1.645，99% 時 z ≈ 2.326；σ 是每日回報的標準差，t 是日數`, `z ≈ 1.645 at 95% and 2.326 at 99%; σ is the daily standard deviation and t the number of days`],
        ['w', 'valrisk', { v: 10000000, sd: 1.2, days: 1, conf: 95 }],
        ['h3', `VaR 的局限`, `Limits of VaR`],
        ['ul', [
          `VaR 不說明超過時會損失多少；預期尾部損失（expected shortfall）計算超過 VaR 時的平均損失，因而更能反映尾部風險。`,
          `結果取決於假設和數據期間：平靜時期的數據會低估危機時的風險。`,
          `不同組合的 VaR 不一定可以簡單相加；流動性差的資產在危機時可能無法按模型價格平倉。`,
          `所以 VaR 要配合壓力測試、情境分析和回溯測試（比較實際損失超過 VaR 的次數是否合理）。`
        ], [
          `VaR says nothing about how big losses are beyond it; expected shortfall, the average loss beyond VaR, captures tail risk better.`,
          `Results depend on assumptions and the data window: calm-period data understate crisis risk.`,
          `VaRs of different portfolios cannot always simply be added, and illiquid assets may not be sold at model prices in a crisis.`,
          `So VaR should be paired with stress tests, scenario analysis and backtesting — checking whether losses exceed VaR as often as expected.`
        ]],
        ['ex', `例子：長期資本管理公司`, `Example: Long-Term Capital Management`,
              `對沖基金長期資本管理公司（LTCM）由頂尖交易員和諾貝爾獎得主參與創辦，以高槓桿進行相對價值交易，模型顯示風險很低。1998 年俄羅斯債務違約後，市場出現模型認為幾乎不可能發生的劇烈波動，基金在數月內損失數十億美元，紐約聯邦儲備銀行要組織一眾銀行注資接管，以免衝擊整個金融體系。`,
              `The hedge fund Long-Term Capital Management (LTCM), co-founded by star traders and Nobel laureates, ran highly leveraged relative-value trades that its models said were low-risk. After Russia's 1998 debt default, markets moved in ways the models treated as nearly impossible; the fund lost billions of dollars within months, and the Federal Reserve Bank of New York organised a bank-funded rescue to protect the financial system.`],
        ['key', `VaR 是在指定置信水平和持有期內損失不會超過的金額；可以用參數法、歷史模擬或蒙地卡羅計算；它不反映尾部損失的大小，要配合預期尾部損失、壓力測試和回溯測試。`,
                `VaR is the loss not exceeded at a given confidence over a given period; it can be computed parametrically, by historical simulation or by Monte Carlo; it ignores the size of tail losses, so pair it with expected shortfall, stress tests and backtesting.`]
      ]
    }
  ],
  quiz: [
    [`以下哪一項屬於非財務風險？`, `Which is a non-financial risk?`,
      [[`信貸風險`, `Credit risk`], [`營運風險`, `Operational risk`], [`市場風險`, `Market risk`]], 1,
      `營運風險來自程序、人員、系統和外部事件。`, `Operational risk comes from processes, people, systems and external events.`],
    [`購買保險屬於哪一種風險應對方法？`, `Buying insurance is which risk response?`,
      [[`轉移`, `Transfer`], [`避免`, `Avoid`], [`接受`, `Accept`]], 0,
      `保險把損失轉給保險公司。`, `Insurance shifts the loss to the insurer.`],
    [`在三道防線模式中，誰向董事會提供獨立保證？`, `In the three lines model, who gives the board independent assurance?`,
      [[`業務部門`, `The business`], [`風險管理部門`, `The risk function`], [`內部審計`, `Internal audit`]], 2,
      `內部審計是第三道防線，獨立於管理層。`, `Internal audit is the third line, independent of management.`],
    [`交易員不能自行確認和交收自己的交易，這是甚麼監控措施？`, `Traders may not confirm or settle their own trades. This control is…`,
      [[`職責分隔`, `segregation of duties`], [`業務持續計劃`, `business continuity planning`], [`回溯測試`, `backtesting`]], 0,
      `把職責分開，令一個人難以隱藏錯誤或欺詐。`, `Splitting duties makes it hard for one person to hide errors or fraud.`],
    [`顧問推薦佣金較高的產品而沒有披露，主要涉及哪一個合規範疇？`, `An adviser pushing higher-commission products without disclosure mainly concerns…`,
      [[`反洗錢`, `anti-money laundering`], [`利益衝突`, `conflicts of interest`], [`紀錄保存`, `record keeping`]], 1,
      `未披露的利益衝突損害客戶利益。`, `An undisclosed conflict harms the client.`],
    [`哪一種量度最常用來衡量債券組合的利率風險？`, `Which measure is most used for a bond portfolio's interest rate risk?`,
      [[`貝他`, `Beta`], [`市盈率`, `P/E ratio`], [`存續期`, `Duration`]], 2,
      `存續期估算價格對利率變動的敏感度。`, `Duration estimates price sensitivity to rate changes.`],
    [`組合價值 1,000 萬元、每日標準差 1%，一日 95% 參數法 VaR 約為？`, `A $10 million portfolio with 1% daily SD has a one-day 95% parametric VaR of about…`,
      [[`10 萬元`, `$100,000`], [`16.45 萬元`, `$164,500`], [`23.26 萬元`, `$232,600`]], 1,
      `1.645 × 1% × 1,000 萬 ≈ 16.45 萬元；23.26 萬元是 99% 的結果。`, `1.645 × 1% × $10m ≈ $164,500; $232,600 is the 99% figure.`],
    [`VaR 最主要的局限是？`, `The main limitation of VaR is that it…`,
      [[`不說明超過 VaR 時會損失多少`, `says nothing about how large losses beyond it are`], [`不能用於股票，只能用於債券`, `cannot be used for shares, only for bonds`], [`計算方法太簡單，在實務上沒有用處`, `is too simple to be any use in practice`]], 0,
      `預期尾部損失和壓力測試可以補足這個缺點。`, `Expected shortfall and stress tests fill this gap.`]
  ],
  terms: [
    [`風險`, `Risk`, `結果的不確定性。`, `Uncertainty about outcomes.`],
    [`風險胃納`, `Risk appetite`, `機構為達到目標願意承擔的整體風險。`, `The overall risk a firm is willing to take to meet its goals.`],
    [`信貸風險`, `Credit risk`, `借款人或交易對手未能履行責任的風險。`, `The risk that a borrower or counterparty fails to pay.`],
    [`流動性風險`, `Liquidity risk`, `未能及時以合理價格買賣或籌集資金的風險。`, `The risk of being unable to trade or fund in time at a fair price.`],
    [`營運風險`, `Operational risk`, `程序、人員、系統或外部事件造成損失的風險。`, `Loss from failed processes, people, systems or external events.`],
    [`合規風險`, `Compliance risk`, `違反法例和規則而受罰的風險。`, `The risk of penalties for breaking laws and rules.`],
    [`聲譽風險`, `Reputational risk`, `公眾信任受損而失去業務的風險。`, `The risk of losing business through damaged trust.`],
    [`風險矩陣`, `Risk matrix`, `按可能性和影響排列風險的圖表。`, `A chart ranking risks by likelihood and impact.`],
    [`三道防線`, `Three lines model`, `業務、風險和合規、內部審計分工管理風險的架構。`, `A framework dividing risk roles among the business, risk and compliance, and internal audit.`],
    [`職責分隔`, `Segregation of duties`, `把關鍵職責分給不同人員，防止錯誤和欺詐。`, `Splitting key duties among different people to prevent errors and fraud.`],
    [`反洗錢`, `Anti-money laundering (AML)`, `防止和偵測非法資金流入金融體系的措施。`, `Measures to prevent and detect illicit money entering the financial system.`],
    [`壓力測試`, `Stress test`, `估算極端市況下組合損失的分析。`, `An estimate of losses in extreme market conditions.`],
    [`風險值`, `Value at risk (VaR)`, `在指定置信水平和持有期內損失不會超過的金額。`, `The loss not exceeded at a given confidence over a given period.`],
    [`預期尾部損失`, `Expected shortfall`, `損失超過 VaR 時的平均損失。`, `The average loss when losses exceed VaR.`],
    [`回溯測試`, `Backtesting`, `比較實際損失超過 VaR 的次數是否合理。`, `Checking whether losses exceed VaR as often as expected.`]
  ]
});
