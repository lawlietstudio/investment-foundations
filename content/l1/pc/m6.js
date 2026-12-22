/* CFA Level I · Portfolio Construction · LM6 — Introduction to Risk Management (original content) */
IF.addModule({
  id: 'pc6',
  intro: [
    `風險管理不是把風險減到最低，而是令承擔的風險與可以承受的風險一致。本單元介紹風險管理的定義和框架、風險治理、風險承受程度和風險預算，然後分析金融和非金融風險的來源及它們怎樣互相影響，最後說明量度風險的方法，以及預防、接受、轉移和以衍生工具改變風險等調整風險的方法。`,
    `Risk management is not about minimising risk but about matching the risk taken to the risk that can be borne. This module covers the definition and framework of risk management, risk governance, risk tolerance and risk budgeting; it then analyses the sources of financial and non-financial risk and how they interact, and finally explains how risk is measured and how it can be modified through prevention, acceptance, transfer and shifting with derivatives.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`風險管理框架、治理與風險承受`, `Framework, governance and risk tolerance`],
      blocks: [
        ['p', `<b>風險管理</b>是機構或個人訂立願意承擔的風險水平、量度實際承擔的風險，並把後者調整至前者的過程，目標是令機構的價值或個人的效用最大。賺取回報必須承擔風險，所以風險管理不等於盡量減少風險，也不保證不會虧損：即使風險管理做得好，壞結果仍可能出現；而沒有虧損，亦不代表風險管理做得好。`,
              `<b>Risk management</b> is the process by which an organisation or individual sets the level of risk it is willing to take, measures the risk actually taken and adjusts the latter towards the former, with the aim of maximising the organisation's value or the individual's utility. Earning returns requires taking risk, so risk management does not mean minimising risk, nor does it guarantee against loss: bad outcomes can happen even with good risk management, and an absence of losses does not prove risk was well managed.`],
        ['ul', [`<b>風險治理</b>：由上而下訂立方向和監督。`,
                `<b>識別和量度風險</b>：找出並量化各種風險。`,
                `<b>基礎設施</b>：人員、系統和數據。`,
                `<b>政策和程序</b>：清楚列明的規則和流程。`,
                `<b>監察、緩解和管理</b>：持續監察風險並在需要時調整。`,
                `<b>溝通</b>：在機構內上下傳達風險資訊。`,
                `<b>策略分析和整合</b>：把風險管理融入業務決策，以創造價值。`],
               [`<b>Risk governance</b>: setting direction and oversight from the top down.`,
                `<b>Risk identification and measurement</b>: finding and quantifying risks.`,
                `<b>Risk infrastructure</b>: people, systems and data.`,
                `<b>Policies and processes</b>: clearly defined rules and procedures.`,
                `<b>Monitoring, mitigation and management</b>: watching risks continuously and adjusting when needed.`,
                `<b>Communications</b>: passing risk information up and down the organisation.`,
                `<b>Strategic analysis and integration</b>: building risk management into business decisions to create value.`]],
        ['p', `<b>風險治理</b>是由上而下的指引和監督，確保風險管理配合機構的整體目標。最終責任在董事會：它決定機構的風險承受程度，並監督管理層執行。良好的風險治理通常以整個機構的角度管理風險（企業風險管理），設立風險管理委員會，並由首席風險官領導獨立的風險管理部門。`,
              `<b>Risk governance</b> is the top-down guidance and oversight that keeps risk management aligned with the organisation's goals. Ultimate responsibility lies with the board, which sets the organisation's risk tolerance and oversees management's execution. Good risk governance usually manages risk across the whole organisation (enterprise risk management), with a risk management committee and an independent risk function led by a chief risk officer.`],
        ['p', `<b>風險承受程度</b>界定機構願意承擔哪些風險、承擔多少。它取決於承受虧損的能力（例如財務實力）和意願，亦要考慮機構的專長、競爭優勢和監管環境：機構在擅長的領域可以承擔較多風險，在不熟悉的領域則應盡量避免。訂立風險承受程度後，<b>風險預算</b>把可以承擔的總風險分配給不同的業務、資產類別或投資經理，令風險用在最有可能帶來回報的地方。`,
              `<b>Risk tolerance</b> defines which risks an organisation is willing to take and how much of each. It depends on the ability to bear losses (such as financial strength) and the willingness to do so, and should reflect the organisation's expertise, competitive advantages and regulatory environment: it can take more risk where it is skilled and should avoid risks it does not understand. Once risk tolerance is set, <b>risk budgeting</b> allocates the total risk that can be taken among businesses, asset classes or managers, so that risk is spent where it is most likely to be rewarded.`],
        ['ex', `例子：分配風險預算`, `Example: allocating a risk budget`,
              `一個退休基金的董事會訂明，整體組合相對政策組合的追蹤誤差不得超過 3%。風險管理部門把預算分配給各項主動決定：主動股票經理佔最大部分，債券經理和戰術性資產配置佔較小部分。由於不同來源的主動風險並不完全相關，各部分的追蹤誤差加起來可以超過 3%，但合併後的總追蹤誤差仍在預算之內。`,
              `A pension fund's board rules that the total portfolio's tracking error against the policy portfolio must not exceed 3%. The risk function allocates the budget among active decisions: active equity managers get the largest share, and bond managers and tactical asset allocation get smaller shares. Because active risk from different sources is not perfectly correlated, the parts' tracking errors can add up to more than 3% while the combined total stays within budget.`],
        ['dev', `交易系統的預先限額檢查（pre-trade limit check）就是把風險預算落實到每一筆交易：例如每個交易枱的名義本金、敏感度或交易對手限額。一般分為硬限額（超出即拒絕交易）和軟限額（超出可以交易，但要通知或上報審批）；限額設定必須與董事會訂立的風險承受程度一致。`,
               `A trading system's pre-trade limit check is where the risk budget meets each trade: notional, sensitivity or counterparty limits per desk, for example. Limits are usually hard (a breach rejects the trade) or soft (the trade can go ahead but is flagged or escalated for approval), and they must be consistent with the risk tolerance the board has set.`],
        ['key', `風險管理是令承擔的風險配合風險承受程度，不是盡量減少風險。框架包括治理、識別和量度、基礎設施、政策和程序、監察、溝通和策略整合。董事會負責風險治理和訂立風險承受程度；風險預算把總風險分配給不同的業務和決定。`,
                `Risk management matches the risk taken to the risk tolerance; it does not minimise risk. The framework covers governance, identification and measurement, infrastructure, policies and processes, monitoring, communications and strategic integration. The board is responsible for risk governance and sets risk tolerance; risk budgeting allocates total risk among businesses and decisions.`]
      ]
    },
    {
      id: 'l2',
      title: [`風險的來源及互相影響`, `Sources of risk and how they interact`],
      blocks: [
        ['tbl', {
          head: [[`風險`, `Risk`], [`內容`, `What it covers`]],
          rows: [
            [[`市場風險（金融）`, `Market risk (financial)`], [`利率、股價、匯率和商品價格變動帶來的風險`, `Moves in interest rates, share prices, exchange rates and commodity prices`]],
            [[`信用風險（金融）`, `Credit risk (financial)`], [`借款人或交易對手違約或信用質素轉差`, `A borrower or counterparty defaulting or deteriorating in credit quality`]],
            [[`流動性風險（金融）`, `Liquidity risk (financial)`], [`無法以合理價格迅速買賣資產，或無法取得資金`, `Being unable to trade an asset quickly at a fair price, or to obtain funding`]],
            [[`結算風險`, `Settlement risk`], [`己方已付款或交付，對方卻在結算時未能履行`, `Paying or delivering while the other side fails to perform at settlement`]],
            [[`法律風險`, `Legal risk`], [`被起訴，或合約無法執行`, `Being sued, or contracts proving unenforceable`]],
            [[`合規風險`, `Compliance risk`], [`違反監管、會計或稅務規定`, `Breaching regulatory, accounting or tax rules`]],
            [[`模型風險`, `Model risk`], [`模型設計錯誤或使用不當，導致估值或風險量度出錯`, `Models that are wrong or misused, giving wrong values or risk measures`]],
            [[`尾部風險`, `Tail risk`], [`極端事件發生的機會比預期高`, `Extreme events happening more often than expected`]],
            [[`營運風險`, `Operational risk`], [`人員、流程或系統出錯，或外部事件（包括網絡攻擊）造成的損失`, `Losses from failures of people, processes or systems, or external events including cyberattacks`]],
            [[`償付能力風險`, `Solvency risk`], [`資金耗盡、無法繼續營運`, `Running out of cash and being unable to continue operating`]]
          ]
        }],
        ['p', `市場、信用和流動性風險屬於<b>金融風險</b>，其餘屬於<b>非金融風險</b>。個人亦面對一些特別的風險：<b>死亡風險</b>是過早離世，令依賴自己的家人失去收入；<b>長壽風險</b>是活得比預期長，令儲蓄不夠用；此外還有健康和財產方面的風險。人壽保險和年金分別是管理這兩種風險的常見工具。`,
              `Market, credit and liquidity risk are <b>financial risks</b>; the rest are <b>non-financial risks</b>. Individuals face some risks of their own: <b>mortality risk</b> is dying early and leaving dependants without income, <b>longevity risk</b> is living longer than expected and running out of savings, and there are health and property risks too. Life insurance and annuities are common tools for managing the first two.`],
        ['p', `各種風險並非獨立，往往互相觸發、互相放大。市場下跌令槓桿投資者要追加保證金（市場風險引發流動性風險）；被迫出售資產進一步壓低價格；投資者無力支付時，交易對手承受損失（信用風險）；危機中亦容易暴露營運和法律方面的弱點。正因為風險會互相影響，只逐項管理而不看整體，往往低估真正的風險。`,
              `Risks are not independent: they often trigger and magnify one another. A market fall forces leveraged investors to post more margin (market risk becomes liquidity risk); forced sales push prices down further; when investors cannot pay, their counterparties take losses (credit risk); and a crisis tends to expose operational and legal weaknesses too. Because risks interact, managing them one at a time without looking at the whole usually understates the true risk.`],
        ['ex', `例子：Archegos 事件`, `Example: the Archegos episode`,
              `2021 年 3 月，美國家族辦公室 Archegos Capital Management 透過與多家銀行訂立的總回報掉期，以高槓桿持有少數幾隻股票的巨大倉位。股價下跌觸發追加保證金，Archegos 無力支付；各銀行爭相平倉，令股價進一步下跌。集中的市場風險、流動性風險和交易對手信用風險互相放大，加上部分銀行風險管理和治理上的缺失，多家銀行合共損失超過 100 億美元。`,
              `In March 2021 the US family office Archegos Capital Management held huge, highly leveraged positions in a handful of stocks through total return swaps with several banks. Falling prices triggered margin calls that Archegos could not meet; the banks raced to close out their positions, pushing prices down further. Concentrated market risk, liquidity risk and counterparty credit risk magnified one another, and together with weaknesses in some banks' risk management and governance, the banks' combined losses exceeded US$10 billion.`],
        ['dev', `Archegos 的倉位分散在多家銀行，每家銀行只看到自己與它的掉期，看不到它的總槓桿和集中程度；以掉期持有的經濟權益當時亦毋須像直接持股一樣公開披露。對總回報掉期業務來說，預訂系統準確記錄參考資產、名義本金、保證金和終止條款，是匯總交易對手風險和集中風險的基礎。`,
               `Archegos spread its positions across several banks, and each bank saw only its own swaps, not the client's total leverage and concentration; economic exposure held through swaps also did not then have to be disclosed the way direct shareholdings do. For a total return swap business, accurately booking the reference asset, notional, margin and termination terms is the foundation for aggregating counterparty and concentration risk.`],
        ['key', `金融風險包括市場、信用和流動性風險；非金融風險包括結算、法律、合規、模型、尾部、營運和償付能力風險。個人亦面對死亡和長壽風險。風險會互相觸發和放大，例如市場下跌引發追加保證金、被迫出售和交易對手違約，所以要以整體角度管理。`,
                `Financial risks are market, credit and liquidity risk; non-financial risks include settlement, legal, compliance, model, tail, operational and solvency risk. Individuals also face mortality and longevity risk. Risks trigger and magnify one another, as when a market fall leads to margin calls, forced sales and counterparty defaults, so they must be managed as a whole.`]
      ]
    },
    {
      id: 'l3',
      title: [`量度和調整風險`, `Measuring and modifying risk`],
      blocks: [
        ['p', `不同的風險有不同的量度方法。標準差量度整體波動；貝他量度對股市的敏感度；存續期（和凸性）量度對利率的敏感度；衍生工具則以 delta（對標的價格）、gamma（delta 的變化）、vega（對波動率）和 rho（對利率）等敏感度量度。量度尾部風險常用<b>風險值</b>（VaR）：在指定的機率和期間內，最少會損失多少。<b>條件風險值</b>（CVaR）則是損失超過 VaR 時的平均損失。<b>壓力測試</b>和<b>情景分析</b>評估極端但可能發生的事件的影響。非金融風險較難量化，通常更依賴情景分析和專業判斷。`,
              `Different risks are measured in different ways. Standard deviation measures overall volatility; beta measures sensitivity to the equity market; duration (with convexity) measures sensitivity to interest rates; and derivatives are measured by sensitivities such as delta (to the underlying price), gamma (the change in delta), vega (to volatility) and rho (to interest rates). Tail risk is often measured with <b>value at risk</b> (VaR): the minimum loss expected with a given probability over a given period. <b>Conditional VaR</b> (CVaR) is the average loss when the loss exceeds VaR. <b>Stress tests</b> and <b>scenario analysis</b> assess the impact of extreme but plausible events. Non-financial risks are harder to quantify and rely more on scenario analysis and judgement.`],
        ['f', [`參數法 VaR = z × 每日標準差 × 組合價值 × √持有日數`, `Parametric VaR = z × daily standard deviation × portfolio value × √holding days`], `假設回報呈常態分佈；95% 置信水平 z = 1.645，99% z = 2.326`, `Assumes normally distributed returns; z = 1.645 at 95% confidence and 2.326 at 99%`],
        ['ex', `例子：計算 VaR`, `Example: calculating VaR`,
              `組合價值 1,000 萬元，每日回報標準差 1.2%。95% 一日 VaR = 1.645 × 1.2% × 1,000 萬 = 197,400 元，即平均每 20 個交易日約有一日，損失至少 197,400 元。改用 99% 置信水平，VaR = 2.326 × 1.2% × 1,000 萬 = 279,120 元。VaR 沒有說明超過 VaR 的損失可以有多大，而且結果取決於分佈假設和所用的歷史期間，所以要配合 CVaR 和壓力測試使用。`,
              `A portfolio is worth $10 million and its daily returns have a standard deviation of 1.2%. The 95% one-day VaR = 1.645 × 1.2% × $10m = $197,400: on about one trading day in 20, the loss will be at least $197,400. At 99% confidence, VaR = 2.326 × 1.2% × $10m = $279,120. VaR does not say how large losses beyond it can be, and its result depends on the distribution assumed and the historical period used, so it should be used alongside CVaR and stress tests.`],
        ['w', 'valrisk', { v: 50000000, sd: 0.9, days: 10, conf: 99 }],
        ['h3', `調整風險的方法`, `Ways to modify risk`],
        ['tbl', {
          head: [[`方法`, `Method`], [`做法和例子`, `How it works, with examples`]],
          rows: [
            [[`預防和避免`, `Prevention and avoidance`], [`不從事某項活動，或採取措施防止損失發生；代價是放棄相關的回報`, `Not taking part in an activity, or acting to stop losses happening; the cost is giving up the related return`]],
            [[`接受`, `Acceptance`], [`保留風險，例如以自我保險預留資金應付損失，或以分散投資降低風險`, `Keeping the risk, for example self-insuring by setting money aside for losses, or diversifying`]],
            [[`轉移`, `Transfer`], [`支付保費，把損失轉由保險公司等另一方承擔`, `Paying a premium so that another party, such as an insurer, bears the loss`]],
            [[`以衍生工具改變風險`, `Shifting`], [`用遠期、期貨、掉期或期權改變結果的分佈，例如以期貨對沖、以認沽期權保障下跌`, `Using forwards, futures, swaps or options to change the distribution of outcomes, such as hedging with futures or buying puts for downside protection`]]
          ]
        }],
        ['p', `選擇方法時要比較成本和效益：對沖和保險都不是免費的，以期貨對沖會同時放棄上升的潛力，期權則要支付期權金。機構應選擇能以最低成本把風險調整至目標水平的方法，並考慮工具的流動性、交易對手風險和會計處理。有些風險無法避免，只能接受並做好準備。`,
              `Choosing among methods means weighing costs against benefits: neither hedging nor insurance is free, hedging with futures gives up upside as well, and options cost a premium. An organisation should choose the method that brings risk to its target level at the lowest cost, considering the instruments' liquidity, counterparty risk and accounting treatment. Some risks cannot be avoided and can only be accepted and prepared for.`],
        ['ca', `加拿大聯邦監管的銀行由金融機構監管局（OSFI）監管。除了按巴塞爾規則訂立資本要求外，OSFI 亦發出科技和網絡風險（B-13）以及營運風險管理和韌性（E-21）等指引，要求銀行把非金融風險納入整體的風險管理框架。`,
               `Canada's federally regulated banks are supervised by the Office of the Superintendent of Financial Institutions (OSFI). Besides setting capital requirements under the Basel rules, OSFI issues guidelines such as those on technology and cyber risk (B-13) and on operational risk management and resilience (E-21), which require banks to bring non-financial risks into their overall risk management framework.`],
        ['key', `風險可以用標準差、貝他、存續期和衍生工具敏感度量度；VaR 量度在指定機率下的最少損失，要配合 CVaR、壓力測試和情景分析。調整風險的方法有預防和避免、接受（自我保險和分散投資）、轉移（保險）和以衍生工具改變風險；選擇時要比較成本和效益。`,
                `Risk can be measured with standard deviation, beta, duration and derivative sensitivities; VaR measures the minimum loss at a given probability and should be paired with CVaR, stress tests and scenario analysis. Risk can be modified by prevention and avoidance, acceptance (self-insurance and diversification), transfer (insurance) and shifting with derivatives, choosing by comparing costs and benefits.`]
      ]
    }
  ],
  quiz: [
    [`以下哪項最能描述風險管理的目標？`, `Which best describes the aim of risk management?`,
      [[`令承擔的風險與風險承受程度一致，以提高價值`, `Match the risk taken to risk tolerance, to add value`], [`盡量把組合的所有風險減至最低水平`, `Cut every risk in the portfolio to the minimum`], [`確保組合在任何情況下都不會出現虧損`, `Make sure the portfolio never loses money`]], 0,
      `賺取回報必須承擔風險；風險管理是把風險調整至可以承受的水平，並不保證不會虧損。`, `Earning returns requires risk; risk management brings risk to the level that can be borne and does not guarantee against loss.`],
    [`以下哪項最能描述風險治理？`, `Which best describes risk governance?`,
      [[`由董事會由上而下訂立方向和監督風險管理`, `Top-down direction and oversight of risk by the board`], [`由每個交易員自行決定自己的風險限額`, `Each trader setting their own risk limits`], [`一個計算組合風險值的統計模型`, `A statistical model for computing a portfolio's VaR`]], 0,
      `風險治理是由上而下的指引和監督，令風險管理配合機構的目標，最終責任在董事會。`, `Risk governance is top-down guidance and oversight aligning risk management with the organisation's goals, with ultimate responsibility at the board.`],
    [`風險預算的作用是甚麼？`, `What does risk budgeting do?`,
      [[`把可以承擔的總風險分配給不同的業務或決定`, `Allocates the total risk allowed among businesses or decisions`], [`計算每年可以用於購買保險的最高金額`, `Works out the most that can be spent on insurance each year`], [`確保每項資產的風險都完全相同`, `Makes sure every asset carries exactly the same risk`]], 0,
      `風險預算把總風險（例如追蹤誤差或 VaR）分配到最有可能帶來回報的地方。`, `Risk budgeting allocates total risk, such as tracking error or VaR, to where it is most likely to be rewarded.`],
    [`以下哪一項屬於非金融風險？`, `Which of these is a non-financial risk?`,
      [[`營運風險`, `Operational risk`], [`信用風險`, `Credit risk`], [`市場風險`, `Market risk`]], 0,
      `市場、信用和流動性風險是金融風險；營運風險來自人員、流程、系統或外部事件，屬於非金融風險。`, `Market, credit and liquidity risk are financial risks; operational risk comes from people, processes, systems or external events and is non-financial.`],
    [`個人面對的長壽風險是指甚麼？`, `What is longevity risk for an individual?`,
      [[`活得比預期長，令儲蓄不夠用`, `Living longer than expected and running out of savings`], [`過早離世，令家人失去收入`, `Dying early and leaving the family without income`], [`患病令醫療開支大幅增加`, `Illness sharply raising medical costs`]], 0,
      `過早離世是死亡風險；長壽風險是儲蓄不足以應付比預期長的壽命，可以用年金管理。`, `Dying early is mortality risk; longevity risk is savings running short over a longer life than expected, which annuities can help manage.`],
    [`組合價值 2,000 萬元，每日回報標準差 1%。95% 的一日參數法 VaR 約是多少？`, `A portfolio is worth $20 million with a daily standard deviation of 1%. What is its 95% one-day parametric VaR, approximately?`,
      [[`329,000 元`, `$329,000`], [`465,200 元`, `$465,200`], [`200,000 元`, `$200,000`]], 0,
      `VaR = 1.645 × 1% × 2,000 萬 = 329,000 元。465,200 元用了 99% 的 z 值，200,000 元只是一個標準差。`, `VaR = 1.645 × 1% × $20m = $329,000. $465,200 uses the 99% z-value, and $200,000 is just one standard deviation.`],
    [`公司為廠房購買財產保險。這屬於哪種調整風險的方法？`, `A company buys property insurance for its factory. Which way of modifying risk is this?`,
      [[`轉移`, `Transfer`], [`以衍生工具改變風險`, `Shifting with derivatives`], [`預防和避免`, `Prevention and avoidance`]], 0,
      `支付保費，把損失轉由保險公司承擔，就是風險轉移。`, `Paying a premium so that an insurer bears the loss is risk transfer.`],
    [`以下哪項正確描述不同風險之間的關係？`, `Which correctly describes how different risks relate to one another?`,
      [[`風險會互相觸發和放大，例如市場下跌引發追加保證金和被迫出售`, `Risks trigger and magnify one another, as when a market fall forces margin calls and sales`], [`金融風險和非金融風險完全獨立，可以各自分開管理而不影響結果`, `Financial and non-financial risks are fully independent and can be managed apart safely`], [`只要組合分散投資，不同風險之間就不會再有任何互相影響`, `Once a portfolio is diversified, its risks no longer affect one another at all`]], 0,
      `市場風險可以引發流動性和信用風險，危機亦會暴露營運弱點，所以要以整體角度管理風險。`, `Market risk can trigger liquidity and credit risk, and crises expose operational weaknesses, so risks must be managed as a whole.`]
  ],
  terms: [
    [`風險管理`, `Risk management`, `訂立願意承擔的風險、量度實際風險，並把後者調整至前者的過程。`, `The process of setting the risk one is willing to take, measuring the risk actually taken and adjusting the latter towards the former.`],
    [`風險治理`, `Risk governance`, `由董事會由上而下訂立的方向和監督，令風險管理配合機構的目標。`, `Top-down direction and oversight from the board that aligns risk management with the organisation's goals.`],
    [`風險承受程度`, `Risk tolerance`, `機構願意承擔哪些風險、承擔多少。`, `Which risks an organisation is willing to take, and how much of each.`],
    [`市場風險`, `Market risk`, `利率、股價、匯率和商品價格變動帶來的風險。`, `Risk from moves in interest rates, share prices, exchange rates and commodity prices.`],
    [`信用風險`, `Credit risk`, `借款人或交易對手違約或信用質素轉差的風險。`, `The risk that a borrower or counterparty defaults or deteriorates in credit quality.`],
    [`流動性風險`, `Liquidity risk`, `無法以合理價格迅速買賣資產或取得資金的風險。`, `The risk of being unable to trade an asset quickly at a fair price or to obtain funding.`],
    [`結算風險`, `Settlement risk`, `己方已履行，對方卻在結算時未能履行的風險。`, `The risk that one side performs while the other fails to at settlement.`],
    [`模型風險`, `Model risk`, `模型錯誤或使用不當，令估值或風險量度出錯的風險。`, `The risk that a wrong or misused model gives wrong values or risk measures.`],
    [`營運風險`, `Operational risk`, `人員、流程、系統出錯或外部事件（包括網絡攻擊）造成損失的風險。`, `The risk of loss from failures of people, processes or systems, or from external events including cyberattacks.`],
    [`償付能力風險`, `Solvency risk`, `資金耗盡、無法繼續營運的風險。`, `The risk of running out of cash and being unable to continue operating.`],
    [`長壽風險`, `Longevity risk`, `活得比預期長，令儲蓄不夠用的風險。`, `The risk of living longer than expected and running out of savings.`],
    [`死亡風險`, `Mortality risk`, `過早離世，令依賴自己的家人失去收入的風險。`, `The risk of dying early and leaving dependants without income.`],
    [`風險值`, `Value at risk (VaR)`, `在指定機率和期間內最少會出現的損失。`, `The minimum loss expected with a given probability over a given period.`],
    [`條件風險值`, `Conditional VaR (CVaR)`, `損失超過 VaR 時的平均損失。`, `The average loss when the loss exceeds VaR.`],
    [`壓力測試`, `Stress testing`, `評估極端但可能發生的市場變動對組合的影響。`, `Assessing how extreme but plausible market moves would affect a portfolio.`],
    [`風險轉移`, `Risk transfer`, `支付保費，把損失轉由另一方（例如保險公司）承擔。`, `Paying a premium so that another party, such as an insurer, bears the loss.`],
    [`以衍生工具改變風險`, `Risk shifting`, `用遠期、期貨、掉期或期權改變結果的分佈。`, `Using forwards, futures, swaps or options to change the distribution of outcomes.`]
  ]
});
