/* CSC · Section 6 · Chapter 16 — The portfolio management process (original content) */
IF.addModule({
  id: 'ch16',
  intro: [
    `管理一個投資組合不是一次性的決定，而是一個持續的循環。本章按七個步驟介紹投資組合管理程序：了解客戶的目標和限制、制定投資政策書、決定資產配置、挑選證券、監察、重新平衡，以及評估表現。`,
    `Managing a portfolio is not a one-off decision but an ongoing cycle. This chapter walks through the portfolio management process in seven steps: understanding the client's objectives and constraints, writing an investment policy statement, setting the asset allocation, selecting securities, monitoring, rebalancing, and evaluating performance.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`第一步：客戶的目標和限制`, `Step 1: The client's objectives and constraints`],
      blocks: [
        ['ol', [`了解客戶的投資目標和限制`, `制定投資政策書`, `決定資產配置策略`, `挑選證券，落實資產配置`, `監察客戶、市場和經濟的變化`, `重新平衡組合`, `評估組合的表現`],
               [`Determine the client's objectives and constraints`, `Write an investment policy statement`, `Set the asset allocation strategy`, `Select securities to implement the mix`, `Monitor the client, the markets and the economy`, `Rebalance the portfolio`, `Evaluate performance`]],
        ['p', `第一步是「認識你的客戶」（KYC）。根據 CIRO 的規則，顧問要收集和定期更新客戶的個人和財務狀況、投資需要和目標、投資知識、風險狀況和投資年期，並據此判斷每項建議是否適合客戶，以客戶的利益為先。`,
              `The first step is knowing your client (KYC). Under CIRO rules, advisors must collect and keep up to date the client's personal and financial circumstances, investment needs and objectives, investment knowledge, risk profile and time horizon, and use them to judge whether each recommendation is suitable, putting the client's interest first.`],
        ['h3', `投資目標`, `Investment objectives`],
        ['ul', [`<b>保本</b>（safety of principal）：最重要的是不損失本金，例如快要用錢的退休人士或置業首期。`,
                `<b>收入</b>：穩定的利息或股息收入，例如靠投資補貼生活開支的客戶。`,
                `<b>增長</b>：資本長期增值，例如距離退休還有幾十年的年輕客戶。`,
                `次要目標包括<b>流動性</b>（可以迅速變現）和<b>減稅</b>（例如偏好資本增值或股息而非利息收入）。`],
               [`<b>Safety of principal</b>: not losing capital comes first, such as for a retiree who needs the money soon or a home down payment.`,
                `<b>Income</b>: steady interest or dividends, such as for clients who rely on their investments to cover living costs.`,
                `<b>Growth</b>: long-term capital appreciation, such as for a young client decades from retirement.`,
                `Secondary objectives include <b>liquidity</b> (turning assets into cash quickly) and <b>tax reduction</b> (for example preferring capital gains or dividends to interest).`]],
        ['p', `這三個主要目標互相取捨：越重視保本，增長潛力就越低。客戶的<b>風險承受能力</b>要同時看<b>能力</b>（財務上能承受多少損失，例如收入穩定性、資產淨值和投資年期）和<b>意願</b>（心理上能接受多少波動）；兩者不一致時，一般以較低者為準。`,
              `The three main objectives trade off against each other: the more weight on safety, the less growth potential. A client's <b>risk tolerance</b> depends on both <b>ability</b> (how much loss the finances can absorb, given income stability, net worth and time horizon) and <b>willingness</b> (how much volatility the client can stomach); when they differ, the lower one usually governs.`],
        ['w', 'riskprof', { title: [`風險承受能力和意願`, `Ability and willingness to take risk`] }],
        ['h3', `投資限制`, `Investment constraints`],
        ['ul', [`<b>投資年期</b>：甚麼時候需要用錢；年期越長，一般越能承受短期波動。`,
                `<b>流動性需要</b>：預計的大額開支，例如學費、置業或醫療開支，要預留現金或短期投資。`,
                `<b>稅務</b>：客戶的邊際稅率、登記戶口（RRSP、TFSA、FHSA、RESP）的空間，以及不同收入的稅務處理。`,
                `<b>法律和監管</b>：例如信託、退休金或公司戶口的投資限制，以及內幕人士的買賣限制。`,
                `<b>特殊情況</b>：例如客戶不希望投資某些行業、持有大量僱主股份，或有需要照顧的家人。`],
               [`<b>Time horizon</b>: when the money is needed; a longer horizon usually allows more short-term volatility.`,
                `<b>Liquidity needs</b>: expected large outlays such as tuition, a home or medical costs call for cash or short-term holdings.`,
                `<b>Taxes</b>: the client's marginal rate, room in registered accounts (RRSP, TFSA, FHSA, RESP) and how different income is taxed.`,
                `<b>Legal and regulatory</b>: such as investment limits for trust, pension or corporate accounts, and trading restrictions on insiders.`,
                `<b>Unique circumstances</b>: such as industries the client wants to avoid, a large holding of employer stock, or dependants to support.`]],
        ['ca', `客戶的人生階段常影響目標：剛開始工作的人重視增長，同時要建立緊急儲備；成家和置業階段要平衡供款、債務和教育儲蓄；接近退休時逐步轉向收入和保本；退休後要考慮由 RRSP 轉為 RRIF 和提款策略。不過每位客戶的情況不同，不能只按年齡決定。`,
               `Life stages often shape objectives: early-career clients favour growth while building an emergency fund; family and home-buying years balance contributions, debt and education savings; approaching retirement shifts toward income and safety; and retirement brings the RRSP-to-RRIF conversion and withdrawal planning. Every client is different, though, so age alone does not decide.`]
      ]
    },
    {
      id: 'l2',
      title: [`第二和第三步：投資政策書和資產配置`, `Steps 2 and 3: The policy statement and asset allocation`],
      blocks: [
        ['p', `<b>投資政策書</b>（investment policy statement，IPS）把第一步的結果寫成文件，作為經理和客戶之間的指引。它通常包括：客戶的目標和限制、目標資產配置和容許範圍、可以和不可以投資的證券、評估表現的基準、重新平衡的方法，以及檢討的頻率和各方的責任。`,
              `The <b>investment policy statement (IPS)</b> puts the results of step 1 in writing as a guide for manager and client. It usually covers the client's objectives and constraints, the target asset mix and its ranges, permitted and prohibited securities, the benchmarks for judging performance, how rebalancing works, and how often the plan is reviewed and who does what.`],
        ['h3', `資產配置`, `Asset allocation`],
        ['p', `<b>資產配置</b>是把資金分配到現金、定息證券和股票等資產類別，往往還會分為加拿大和外國。研究顯示，長期而言組合回報的波動，大部分由資產配置而不是個別證券的選擇決定，所以這是組合管理中最重要的決定之一。`,
              `<b>Asset allocation</b> divides money among asset classes such as cash, fixed income and equities, often split further into Canadian and foreign. Research finds that, over time, most of the variation in a portfolio's returns comes from the asset mix rather than the choice of individual securities, making it one of the most important decisions in portfolio management.`],
        ['tbl', {
          head: [[`方法`, `Approach`], [`做法`, `How it works`]],
          rows: [
            [[`策略性資產配置`, `Strategic asset allocation`], [`按客戶的目標和限制訂定長期的目標比重（政策組合），例如股票 60%、債券 35%、現金 5%，並定期調回`, `A long-term target mix (the policy portfolio) set from the client's objectives and constraints, such as 60% shares, 35% bonds and 5% cash, restored regularly`]],
            [[`戰術性資產配置`, `Tactical asset allocation`], [`在容許範圍內按短期的市場和經濟判斷，暫時偏離目標比重，例如預期股市轉弱時把股票減至 55%`, `Temporary moves away from the target within set ranges, based on short-term views, such as trimming shares to 55% when stocks look weak`]],
            [[`動態資產配置`, `Dynamic asset allocation`], [`隨市況或客戶情況的長期變化而調整組合，例如隨年齡增長逐步減少股票`, `Adjusting the mix as markets or the client's situation change over time, such as gradually cutting shares as the client ages`]]
          ]
        }],
        ['w', 'alloc', { title: [`資產配置的預期回報和風險`, `Expected return and risk of an asset mix`], ws: 60, wb: 35 }],
        ['ex', `例子：兩位客戶的資產配置`, `Example: two clients' asset mixes`,
              `莎拉 30 歲，收入穩定，為 30 年後退休儲蓄，願意接受較大的波動：她的政策組合可以是股票 75%、債券 20%、現金 5%。華叔 68 歲，剛退休，需要組合每年提供部分生活費，亦不想看到大幅虧損：他的政策組合可以是股票 35%、債券 55%、現金 10%，並把一至兩年的提款額放在短期投資。（只作說明，實際建議要按完整的 KYC。）`,
              `Sarah, 30, has a steady income, saves for retirement 30 years away and accepts larger swings: her policy mix might be 75% shares, 20% bonds and 5% cash. Mr. Wah, 68 and newly retired, needs the portfolio to cover part of his living costs and dislikes large losses: his might be 35% shares, 55% bonds and 10% cash, with one to two years of withdrawals held short term. (Illustrative only; real advice needs a full KYC.)`]
      ]
    },
    {
      id: 'l3',
      title: [`第四至六步：挑選證券、監察和重新平衡`, `Steps 4 to 6: Selection, monitoring and rebalancing`],
      blocks: [
        ['p', `<b>第四步</b>是挑選證券以落實資產配置：例如用個別股票和債券、互惠基金、ETF 或兩者的組合；用主動式或被動式管理；以及考慮成本、稅務效率和流動性。很多顧問採用「核心與衛星」的做法：以低成本的指數產品作核心，再配以一些主動式的衛星投資。`,
              `<b>Step 4</b> selects securities to implement the mix: individual stocks and bonds, mutual funds, ETFs or a combination; active or passive management; with an eye on cost, tax efficiency and liquidity. Many advisors use a "core and satellite" approach: a low-cost index core with some actively managed satellite holdings.`],
        ['p', `<b>第五步</b>是持續監察三方面：<b>客戶</b>（收入、家庭、健康、目標或風險承受能力的變化，例如結婚、生育、失業或繼承遺產）、<b>市場</b>（各資產類別的估值和表現）和<b>經濟</b>（利率、通脹和增長前景）。客戶情況有重大改變時，要更新 KYC 和投資政策書。`,
              `<b>Step 5</b> monitors three things continuously: the <b>client</b> (changes in income, family, health, goals or risk tolerance, such as marriage, a new child, job loss or an inheritance), the <b>markets</b> (valuations and performance of each asset class) and the <b>economy</b> (rates, inflation and growth). A material change in the client's situation means updating the KYC and the IPS.`],
        ['p', `<b>第六步</b>是<b>重新平衡</b>：不同資產的回報不同，組合會逐漸偏離目標比重。例如股市大升後，股票比重會超出目標，組合的風險亦隨之上升。常用的方法有<b>按時間</b>（例如每年或每半年調整一次）和<b>按容許範圍</b>（例如比重偏離目標超過 5 個百分點才調整）。`,
              `<b>Step 6</b> is <b>rebalancing</b>: because asset classes earn different returns, the portfolio drifts from its target. After a strong stock market, for example, shares end up overweight and the portfolio is riskier than intended. Common methods are <b>calendar</b> rebalancing (say, once or twice a year) and <b>threshold</b> rebalancing (acting only when a weight drifts more than, say, 5 percentage points from target).`],
        ['w', 'rebal', { title: [`組合偏離和重新平衡`, `Portfolio drift and rebalancing`], v: 500000, t: [60, 35, 5], r: [25, -2, 3], band: 5 }],
        ['key', `重新平衡的本質是「賣高買低」：賣出升得較多的資產，買入表現較差的資產，維持客戶同意的風險水平。它要求紀律，因為投資者往往不願意賣出正在上升的資產。`,
                `Rebalancing is "sell high, buy low" by design: trimming what has risen most and adding to what has lagged, to keep the risk level the client agreed to. It takes discipline, since investors are often reluctant to sell what is going up.`]
      ]
    },
    {
      id: 'l4',
      title: [`第七步：評估表現`, `Step 7: Evaluating performance`],
      blocks: [
        ['p', `評估表現要回答兩個問題：組合賺了多少？與合適的基準比較，表現是好是壞？計算回報時，要分開客戶自己的存款和提款對回報的影響。`,
              `Evaluating performance answers two questions: how much did the portfolio earn, and was that good or bad compared with a suitable benchmark? Measuring return means separating out the effect of the client's own deposits and withdrawals.`],
        ['ul', [`<b>時間加權回報</b>（TWR）把每次現金流前後的期間分開計算，再連乘起來，消除了存款和提款時間的影響，所以最適合評估<b>經理</b>的表現。`,
                `<b>金額加權回報</b>（MWR，即內部回報率）考慮了資金進出的時間和金額，反映<b>客戶</b>實際賺到的回報。加拿大的交易商每年寄給客戶的表現報告，採用金額加權方法計算個人回報率。`],
               [`<b>Time-weighted return (TWR)</b> measures each period between cash flows separately and links them, removing the effect of when money was added or withdrawn, so it is best for judging the <b>manager</b>.`,
                `<b>Money-weighted return (MWR)</b>, the internal rate of return, reflects the timing and size of cash flows, showing what the <b>client</b> actually earned. The annual performance reports Canadian dealers send clients use the money-weighted method for personal rates of return.`]],
        ['w', 'twr', { title: [`時間加權和金額加權回報`, `Time-weighted versus money-weighted return`], v0: 100000, r1: 12, cf: 100000, r2: -4 }],
        ['h3', `基準`, `Benchmarks`],
        ['p', `基準要與組合的投資範圍和風格相符，而且事先訂明在投資政策書內。常見的加拿大基準包括 <b>S&amp;P/TSX 綜合指數</b>（加拿大股票）、<b>富時加拿大綜合債券指數</b>（FTSE Canada Universe Bond Index，加拿大債券）和富時加拿大 91 天國庫券指數（現金）；外國股票常用 S&amp;P 500 或 MSCI 世界指數。多種資產的組合可以用<b>混合基準</b>，例如 60% 股票指數加 40% 債券指數。`,
              `A benchmark should match the portfolio's investment universe and style and be set in advance in the IPS. Common Canadian benchmarks include the <b>S&amp;P/TSX Composite Index</b> for Canadian shares, the <b>FTSE Canada Universe Bond Index</b> for Canadian bonds and the FTSE Canada 91 Day T-Bill Index for cash; foreign equities often use the S&amp;P 500 or the MSCI World Index. A multi-asset portfolio can use a <b>blended benchmark</b>, such as 60% equity index and 40% bond index.`],
        ['h3', `經風險調整的表現`, `Risk-adjusted performance`],
        ['p', `回報較高不一定代表表現較好，可能只是承擔了較大的風險。<b>夏普比率</b>（Sharpe ratio）= (組合回報 − 無風險利率) ÷ 組合標準差，量度每單位總風險帶來的超額回報，越高越好。表現分析亦可以把超額回報拆開，看看有多少來自資產配置的決定、多少來自證券選擇。`,
              `A higher return is not necessarily better performance; it may just reflect more risk. The <b>Sharpe ratio</b> = (portfolio return − risk-free rate) ÷ portfolio standard deviation measures excess return per unit of total risk; higher is better. Attribution analysis can also split excess return into the part from asset allocation decisions and the part from security selection.`],
        ['w', 'ratios', { title: [`經風險調整的表現指標`, `Risk-adjusted performance measures`], rp: 10, sp: 14, bp: 1.05, rb: 8.5, sb: 13, rf: 3, te: 4 }],
        ['warn', `評估表現要看足夠長的期間（例如三至五年或一個完整的經濟週期），並且與相同風格的基準比較。只看一兩年的結果，很容易把運氣誤當作能力，或者在風格暫時落後時錯誤地更換經理。`,
                 `Performance should be judged over long enough periods, such as three to five years or a full cycle, against benchmarks of the same style. Looking at one or two years makes it easy to mistake luck for skill, or to fire a manager just when a style is temporarily out of favour.`]
      ]
    }
  ],
  quiz: [
    [`以下哪一項屬於投資<b>限制</b>，而不是投資目標？`, `Which of these is an investment <b>constraint</b> rather than an objective?`,
      [[`長期的資本增長`, `Long-term growth of capital`], [`穩定的利息收入`, `A steady stream of interest income`], [`三年後要動用的首期`, `A down payment due in three years`], [`保障本金安全`, `Keeping the principal safe from loss`]], 2,
      `三年後需要用錢是投資年期和流動性需要，屬限制。增長、收入和保本是三個主要投資目標。`,
      `Needing money in three years is a time horizon and liquidity need, so it is a constraint; growth, income and safety are the three main objectives.`],
    [`一位客戶的財務狀況可以承受較大風險，但他一看到虧損就非常緊張。顧問一般應該：`, `A client's finances can bear high risk, but he panics at any loss. An advisor should generally:`,
      [[`以較低的風險承受意願為準`, `Go by his lower willingness to take risk`], [`以較高的財務承受能力為準`, `Go by his higher financial ability`], [`取兩者的平均值`, `Average the two`], [`完全不考慮客戶的感受`, `Ignore his feelings entirely`]], 0,
      `風險承受能力和意願不一致時，一般以較低者為準；同時可以教育客戶，讓他明白長期投資需要承受一定波動。`,
      `When ability and willingness differ, the lower one usually governs; the advisor can also educate the client about the volatility long-term investing involves.`],
    [`投資政策書（IPS）通常<b>不</b>包括以下哪一項？`, `Which item is <b>not</b> normally part of an investment policy statement?`,
      [[`目標資產配置和容許範圍`, `The target asset mix and its ranges`], [`評估表現的基準`, `Benchmarks for judging performance`], [`下個月買入哪隻股票的具體指示`, `Which stock to buy next month`], [`重新平衡的方法和檢討頻率`, `How rebalancing and reviews work`]], 2,
      `投資政策書是長期的指引，訂明目標、限制、資產配置範圍、基準和程序，而不會列出短期的個別交易。`,
      `An IPS is a long-term guide setting objectives, constraints, ranges, benchmarks and procedures; it does not list individual short-term trades.`],
    [`一位經理的政策組合是股票 60%。他預期未來幾個月股市會轉弱，暫時把股票減至 55%。這是：`, `A manager's policy mix is 60% shares. Expecting a weak market over the next few months, he trims shares to 55% for now. This is:`,
      [[`策略性資產配置`, `Strategic asset allocation`], [`戰術性資產配置`, `Tactical asset allocation`], [`被動式指數投資`, `Passive indexing`], [`階梯式債券策略`, `A bond ladder`]], 1,
      `在容許範圍內按短期判斷暫時偏離政策組合，是戰術性資產配置。策略性資產配置是長期的目標比重。`,
      `A temporary move away from the policy mix within its range, on a short-term view, is tactical; strategic allocation is the long-term target.`],
    [`長期而言，研究顯示組合回報的波動主要由甚麼決定？`, `Over time, research finds most of the variation in portfolio returns comes from:`,
      [[`個別證券的選擇`, `Security selection`], [`買賣的時機`, `Market timing`], [`資產配置`, `Asset allocation`], [`交易佣金`, `Trading commissions`]], 2,
      `資產配置決定組合在各類資產的比重，對回報波動的影響最大，所以是組合管理中最重要的決定之一。`,
      `The asset mix sets the portfolio's exposure to each asset class and drives most of its return variation.`],
    [`一個 60/40 組合經過一年股市大升後變成股票 68%、債券 32%。重新平衡的做法是：`, `After a strong year, a 60/40 portfolio is now 68% shares and 32% bonds. Rebalancing means:`,
      [[`買入更多股票，因為股市正在上升`, `Buy more shares, since stocks are rising`], [`賣出部分股票，買入債券`, `Sell some shares and buy bonds`], [`賣出全部債券`, `Sell all the bonds`], [`甚麼都不做，因為回報不錯`, `Do nothing, as returns are good`]], 1,
      `重新平衡要把比重調回 60/40：賣出比重過高的股票，買入比重過低的債券，令風險回到客戶同意的水平。`,
      `Rebalancing restores 60/40: sell the overweight shares and buy the underweight bonds, returning risk to the agreed level.`],
    [`評估基金經理的表現時，應該採用哪一種回報？`, `Which return measure is best for evaluating a fund manager?`,
      [[`金額加權回報`, `Money-weighted return`], [`時間加權回報`, `Time-weighted return`], [`總存款金額`, `Total deposits`], [`最近一個月的回報`, `Last month's return`]], 1,
      `時間加權回報消除了客戶存款和提款時間的影響，而這些決定不在經理控制之內，所以最適合評估經理。金額加權回報反映客戶實際的經驗。`,
      `Time-weighted return removes the effect of when clients add or withdraw money, which managers do not control, so it suits judging managers; money-weighted shows the client's own experience.`],
    [`組合回報 11%，標準差 16%，無風險利率 3%。它的夏普比率是：`, `A portfolio returned 11% with a 16% standard deviation and a 3% risk-free rate. Its Sharpe ratio is:`,
      [[`0.50`, `0.50`], [`0.69`, `0.69`], [`2.00`, `2.00`], [`0.19`, `0.19`]], 0,
      `夏普比率 = (11% − 3%) ÷ 16% = 0.50。0.69 是忘記扣除無風險利率（11 ÷ 16）。`,
      `Sharpe ratio = (11% − 3%) ÷ 16% = 0.50. 0.69 forgets to subtract the risk-free rate (11 ÷ 16).`],
    [`一個加拿大股票組合，最合適的基準是：`, `The most suitable benchmark for a Canadian equity portfolio is:`,
      [[`富時加拿大綜合債券指數`, `The FTSE Canada Universe Bond Index`], [`S&amp;P/TSX 綜合指數`, `The S&amp;P/TSX Composite Index`], [`富時加拿大 91 天國庫券指數`, `The FTSE Canada 91 Day T-Bill Index`], [`加拿大消費物價指數`, `The Canadian Consumer Price Index`]], 1,
      `基準要與組合的投資範圍相符；加拿大股票組合一般用 S&amp;P/TSX 綜合指數。其餘分別是債券、現金和通脹的指標。`,
      `A benchmark should match the investment universe; Canadian equities usually use the S&amp;P/TSX Composite. The others measure bonds, cash and inflation.`]
  ],
  terms: [
    [`認識你的客戶`, `Know your client (KYC)`, `收集和更新客戶資料，作為判斷建議是否適合的基礎。`, `Collecting and updating client information as the basis for suitability.`],
    [`投資目標`, `Investment objectives`, `客戶希望投資達到的結果，主要是保本、收入和增長。`, `What the client wants from investing: mainly safety, income and growth.`],
    [`投資限制`, `Investment constraints`, `限制投資選擇的因素，例如投資年期、流動性、稅務、法律和特殊情況。`, `Factors limiting choices, such as time horizon, liquidity, taxes, legal rules and unique circumstances.`],
    [`風險承受能力`, `Risk tolerance`, `客戶在財務上能夠和心理上願意承受的風險程度。`, `The risk a client can bear financially and is willing to bear emotionally.`],
    [`投資政策書`, `Investment policy statement (IPS)`, `記錄客戶目標、限制、資產配置、基準和程序的文件。`, `A document recording the client's objectives, constraints, asset mix, benchmarks and procedures.`],
    [`資產配置`, `Asset allocation`, `把資金分配到不同資產類別的決定。`, `The decision on how to divide money among asset classes.`],
    [`策略性資產配置`, `Strategic asset allocation`, `按客戶情況訂定的長期目標比重。`, `The long-term target mix set from the client's situation.`],
    [`戰術性資產配置`, `Tactical asset allocation`, `按短期判斷在容許範圍內暫時偏離目標比重。`, `Temporary moves away from the target within ranges, on short-term views.`],
    [`重新平衡`, `Rebalancing`, `把偏離了的組合調回目標比重。`, `Bringing a drifting portfolio back to its target mix.`],
    [`核心與衛星`, `Core and satellite`, `以低成本指數產品作核心、配以主動式投資的組合方法。`, `A low-cost index core combined with active satellite holdings.`],
    [`時間加權回報`, `Time-weighted return`, `消除現金流時間影響的回報計算方法，用於評估經理。`, `A return measure that removes the effect of cash flow timing, used to judge managers.`],
    [`金額加權回報`, `Money-weighted return`, `考慮資金進出時間和金額的回報（內部回報率）。`, `A return that reflects the timing and size of cash flows (the internal rate of return).`],
    [`混合基準`, `Blended benchmark`, `按組合的資產配置把多個指數加權組成的基準。`, `A benchmark weighting several indexes to match the portfolio's asset mix.`],
    [`夏普比率`, `Sharpe ratio`, `超額回報除以標準差，量度每單位總風險的回報。`, `Excess return divided by standard deviation: return per unit of total risk.`]
  ]
});
