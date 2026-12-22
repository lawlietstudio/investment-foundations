/* CFA Level I · Portfolio Construction · LM3 — Portfolio Management: An Overview (original content) */
IF.addModule({
  id: 'pc3',
  intro: [
    `本單元從組合的角度看投資：為甚麼要以組合方式投資、組合管理程序的三個步驟、不同類型的投資者和他們的需要，以及界定福利和界定供款退休金計劃的分別；然後介紹資產管理行業的結構和趨勢，以及互惠基金和其他集合投資產品。`,
    `This module looks at investing from the portfolio point of view: why invest through a portfolio, the three steps of the portfolio management process, the different types of investors and their needs, and how defined benefit and defined contribution pension plans differ. It then introduces the structure and trends of the asset management industry, and mutual funds and other pooled investment products.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`組合方法與組合管理程序`, `The portfolio approach and the management process`],
      blocks: [
        ['p', `<b>組合方法</b>是指不單獨評估每項投資，而是看它對整個組合的風險和回報有甚麼影響。分散投資可以降低風險，而不一定要犧牲預期回報。衡量分散效果的一個簡單方法是<b>分散比率</b>：同等比重組合的風險，除以組合內單一證券的平均風險。比率越低，分散投資減少的風險越多。`,
              `The <b>portfolio approach</b> means judging each investment not on its own but by what it does to the risk and return of the whole portfolio. Diversification can lower risk without necessarily giving up expected return. A simple gauge of its effect is the <b>diversification ratio</b>: the risk of an equally weighted portfolio divided by the average risk of a single security in it. The lower the ratio, the more risk diversification removes.`],
        ['ex', `例子：集中持股的代價`, `Example: the cost of concentration`,
              `2001 年美國能源公司安然倒閉，不少員工的退休儲蓄大部分是公司自己的股票，結果同時失去工作和儲蓄。如果他們把儲蓄分散投資於多項資產，損失會小得多。另一個例子：單一股票的平均標準差是 30%，二十隻股票同等比重組合的標準差是 18%，分散比率 = 18 ÷ 30 = 0.6。`,
              `When the US energy company Enron collapsed in 2001, many employees held most of their retirement savings in its shares and lost their jobs and their savings at once. Had they spread their savings across many assets, the loss would have been far smaller. Another example: if the average single share has a 30% standard deviation and an equally weighted portfolio of twenty shares has 18%, the diversification ratio = 18 ÷ 30 = 0.6.`],
        ['warn', `分散投資並不保證不會虧損。在 2008 年金融危機等市場受壓的時期，不同資產的相關係數一同上升，大部分風險資產同時下跌，分散的好處明顯減少。`,
                 `Diversification does not guarantee against loss. In periods of market stress such as the 2008 financial crisis, correlations between assets rise together and most risky assets fall at the same time, so the benefit of diversification shrinks sharply.`],
        ['h3', `組合管理程序的三個步驟`, `The three steps of the portfolio management process`],
        ['tbl', {
          head: [[`步驟`, `Step`], [`主要工作`, `Main tasks`]],
          rows: [
            [[`一、規劃`, `1. Planning`], [`了解客戶的需要和情況，訂立投資政策書（IPS），列明目標和限制`, `Understand the client's needs and circumstances and write an investment policy statement (IPS) setting out objectives and constraints`]],
            [[`二、執行`, `2. Execution`], [`資產配置（建基於對各市場的預期）、證券分析和組合建構`, `Asset allocation (based on expectations for each market), security analysis and portfolio construction`]],
            [[`三、回饋`, `3. Feedback`], [`監察組合和再平衡，量度和匯報表現`, `Monitor and rebalance the portfolio, and measure and report performance`]]
          ]
        }],
        ['p', `規劃步驟的核心是投資政策書，它把客戶的回報目標、風險承受能力和各種限制寫下來，並需要定期檢討。執行步驟先決定各資產類別的比重，再以由上而下（先看經濟和行業）或由下而上（先看個別公司）的方法分析證券，最後在考慮交易成本和風險預算後建構組合。回饋步驟持續監察市場和客戶情況的變化：比重偏離目標時要再平衡，客戶情況改變時要修訂投資政策書，表現則與基準比較並向客戶匯報。`,
              `The heart of the planning step is the investment policy statement, which records the client's return objectives, risk tolerance and constraints and is reviewed regularly. The execution step first sets the weights of the asset classes, then analyses securities top-down (economy and industries first) or bottom-up (individual companies first), and finally builds the portfolio after allowing for trading costs and risk budgets. The feedback step keeps watching for changes in markets and in the client's situation: the portfolio is rebalanced when weights drift from target, the IPS is revised when the client's situation changes, and performance is compared with a benchmark and reported to the client.`],
        ['dev', `交易系統主要服務執行和回饋兩個步驟：每一筆預訂的交易都會成為持倉、風險和表現報告的數據來源。交易記錄的名義本金、日期或參考資產一旦出錯，監察、再平衡和匯報都會跟着出錯，所以預訂時的檢查和事後對帳同樣重要。`,
               `Trading systems mainly serve the execution and feedback steps: every booked trade feeds positions, risk and performance reports. If a trade's notional, dates or reference asset is wrong, monitoring, rebalancing and reporting all go wrong with it, which is why checks at booking and reconciliation afterwards matter equally.`],
        ['key', `組合方法以每項投資對整個組合的影響來評估它；分散比率越低，分散效果越大，但危機時相關係數上升會削弱分散效果。組合管理程序分為規劃（了解客戶、訂立投資政策書）、執行（資產配置、證券分析、組合建構）和回饋（監察、再平衡、量度和匯報表現）。`,
                `The portfolio approach judges each investment by its effect on the whole portfolio; a lower diversification ratio means more benefit, though rising correlations in a crisis weaken it. The process has three steps: planning (understand the client, write the IPS), execution (asset allocation, security analysis, portfolio construction) and feedback (monitor, rebalance, measure and report performance).`]
      ]
    },
    {
      id: 'l2',
      title: [`投資者類型與退休金計劃`, `Types of investors and pension plans`],
      blocks: [
        ['p', `個人投資者的目標包括退休、子女教育和置業等，風險承受能力、投資期和流動性需要隨年齡、財富和收入而不同。機構投資者則各有法規、負債和業務帶來的特點。下表是一般情況的概括，個別機構可以有很大差異。`,
              `Individual investors save for goals such as retirement, children's education and buying a home, and their risk tolerance, time horizon and liquidity needs vary with age, wealth and income. Institutional investors each have features that come from their regulations, liabilities and business. The table summarises the usual pattern; individual institutions can differ a great deal.`],
        ['tbl', {
          head: [[`投資者`, `Investor`], [`風險承受`, `Risk tolerance`], [`投資期`, `Time horizon`], [`流動性需要`, `Liquidity needs`], [`收入需要`, `Income needs`]],
          rows: [
            [[`個人`, `Individuals`], [`視乎個人`, `Varies`], [`視乎個人`, `Varies`], [`視乎個人`, `Varies`], [`視乎個人`, `Varies`]],
            [[`界定福利退休金計劃`, `Defined benefit pension plans`], [`高`, `High`], [`長`, `Long`], [`低`, `Low`], [`視乎成員年齡`, `Depends on members' ages`]],
            [[`捐贈基金和基金會`, `Endowments and foundations`], [`高`, `High`], [`長`, `Long`], [`低`, `Low`], [`要支持每年的開支`, `Must fund annual spending`]],
            [[`銀行`, `Banks`], [`低`, `Low`], [`短`, `Short`], [`高`, `High`], [`要支付存款利息和開支`, `Pay deposit interest and costs`]],
            [[`保險公司`, `Insurers`], [`低`, `Low`], [`財產保險短，人壽保險長`, `Short (property), long (life)`], [`高`, `High`], [`低`, `Low`]],
            [[`投資公司`, `Investment companies`], [`視乎基金`, `Varies`], [`視乎基金`, `Varies`], [`高`, `High`], [`視乎基金`, `Varies`]],
            [[`主權財富基金`, `Sovereign wealth funds`], [`高`, `High`], [`長`, `Long`], [`低`, `Low`], [`低`, `Low`]]
          ]
        }],
        ['h3', `界定福利與界定供款計劃`, `Defined benefit and defined contribution plans`],
        ['p', `<b>界定福利計劃</b>（DB）由僱主承諾在僱員退休後支付指定的福利，通常按服務年資和最後薪金計算。僱主負責注資並承擔投資風險，如果資產不足以支付承諾的福利，計劃就出現資金短缺，僱主要補足。<b>界定供款計劃</b>（DC）只規定僱主和僱員的供款額，退休時得到多少視乎投資表現；僱員自己選擇投資並承擔投資風險，轉換工作時可以帶走自己的帳戶。私營機構近年由界定福利轉向界定供款計劃的趨勢明顯。`,
              `In a <b>defined benefit plan</b> (DB), the employer promises a specified benefit in retirement, usually based on years of service and final salary. The employer funds the plan and bears the investment risk; if the assets fall short of the promised benefits, the plan is underfunded and the employer must make up the gap. A <b>defined contribution plan</b> (DC) sets only the contributions by employer and employee, and the retirement benefit depends on investment results; employees choose their own investments, bear the investment risk and take their accounts with them when they change jobs. Private-sector employers have clearly been moving from DB to DC plans.`],
        ['tbl', {
          head: [[``, ``], [`界定福利（DB）`, `Defined benefit (DB)`], [`界定供款（DC）`, `Defined contribution (DC)`]],
          rows: [
            [[`承諾的是`, `What is promised`], [`退休時的福利`, `The retirement benefit`], [`供款額`, `The contributions`]],
            [[`投資風險由誰承擔`, `Who bears investment risk`], [`僱主`, `The employer`], [`僱員`, `The employee`]],
            [[`誰作投資決定`, `Who makes investment decisions`], [`計劃（僱主委任的管理人）`, `The plan (managers appointed by the employer)`], [`僱員在計劃提供的選擇中挑選`, `The employee, from the plan's choices`]],
            [[`轉換工作`, `Changing jobs`], [`福利通常較難轉移`, `Benefits are usually harder to move`], [`帳戶可以帶走`, `The account goes with the employee`]]
          ]
        }],
        ['w', 'sort', {
          title: [`以下特點屬於哪類計劃？`, `Which kind of plan has each feature?`],
          cats: [[`界定福利（DB）`, `Defined benefit (DB)`], [`界定供款（DC）`, `Defined contribution (DC)`]],
          items: [
            { t: [`僱主承諾退休後每月可以領取的金額`, `The employer promises a monthly amount in retirement`], c: 0, x: [`承諾的是福利，所以是界定福利。`, `The benefit is what is promised, so it is DB.`] },
            { t: [`僱員在計劃提供的幾隻基金中自行選擇`, `Employees choose among the funds the plan offers`], c: 1, x: [`僱員自己作投資決定，是界定供款計劃的特點。`, `Employees making their own investment choices is a DC feature.`] },
            { t: [`投資表現欠佳時，僱主要額外注資`, `The employer must put in more money after poor returns`], c: 0, x: [`僱主承擔投資風險，資金短缺時要補足。`, `The employer bears the investment risk and must cover a shortfall.`] },
            { t: [`轉換工作時可以把帳戶帶走`, `The account goes with the employee to a new job`], c: 1, x: [`界定供款帳戶屬於僱員，可以轉移。`, `A DC account belongs to the employee and can be moved.`] },
            { t: [`福利按服務年資和最後薪金計算`, `Benefits are based on years of service and final salary`], c: 0, x: [`以公式計算福利，是典型的界定福利計劃。`, `A formula for the benefit is typical of a DB plan.`] },
            { t: [`退休時得到多少，取決於投資回報`, `What the employee gets depends on investment returns`], c: 1, x: [`只承諾供款，福利隨投資表現而定。`, `Only contributions are promised, so the benefit follows investment results.`] }
          ]
        }],
        ['ca', `加拿大的大型公共退休基金常被稱為「楓葉八大」（Maple Eight），例如管理加拿大退休金計劃（CPP）資產的 CPP Investments 和安大略省教師退休金計劃。它們以長年期、大比例直接投資於私募股權、基建和房地產見稱。私營機構方面，越來越多僱主改為提供界定供款計劃或團體 RRSP。`,
               `Canada's large public pension funds are often called the "Maple Eight", among them CPP Investments, which manages the assets of the Canada Pension Plan (CPP), and the Ontario Teachers' Pension Plan. They are known for long horizons and large direct investments in private equity, infrastructure and real estate. In the private sector, more and more employers now offer DC plans or group RRSPs instead.`],
        ['key', `銀行和保險公司的風險承受較低、流動性需要較高；界定福利計劃、捐贈基金和主權財富基金投資期長、可以承受較高風險。界定福利計劃由僱主承諾福利並承擔投資風險；界定供款計劃只承諾供款，投資風險由僱員承擔，帳戶可以隨僱員轉移。`,
                `Banks and insurers have low risk tolerance and high liquidity needs; DB plans, endowments and sovereign wealth funds have long horizons and can take more risk. In a DB plan the employer promises the benefit and bears the investment risk; a DC plan promises only contributions, the employee bears the investment risk and the account moves with the employee.`]
      ]
    },
    {
      id: 'l3',
      title: [`資產管理行業與集合投資產品`, `The asset management industry and pooled products`],
      blocks: [
        ['p', `資產管理公司屬於買方，替客戶管理資產。傳統資產管理人主要投資於上市股票、債券和多元資產組合；另類資產管理人投資於對沖基金、私募股權、創業投資、房地產、基建和商品等。管理方式可以是<b>主動</b>（嘗試跑贏基準）或<b>被動</b>（複製指數）。資產管理公司可以是獨立公司，亦可以隸屬於銀行或保險集團，部分是上市公司。`,
              `Asset managers sit on the buy side and manage assets for clients. Traditional managers invest mainly in listed equities, bonds and multi-asset portfolios; alternative managers invest in hedge funds, private equity, venture capital, real estate, infrastructure, commodities and the like. Management can be <b>active</b> (trying to beat a benchmark) or <b>passive</b> (replicating an index). Managers can be independent firms or part of banking or insurance groups, and some are listed companies.`],
        ['ul', [`<b>被動投資增長</b>：指數基金和交易所買賣基金（ETF）的資產持續增加，令主動管理的收費受壓。`,
                `<b>大數據和人工智能</b>：研究和交易越來越多使用另類數據和機器學習。`,
                `<b>智能投資顧問</b>：以演算法提供自動化、低成本的組合建議和管理。`,
                `<b>行業整合</b>：收費下降令規模經濟更重要，推動合併和收購。`],
               [`<b>Growth of passive investing</b>: assets in index funds and exchange-traded funds (ETFs) keep growing, squeezing fees for active management.`,
                `<b>Big data and artificial intelligence</b>: research and trading increasingly use alternative data and machine learning.`,
                `<b>Robo-advisers</b>: algorithms provide automated, low-cost portfolio advice and management.`,
                `<b>Consolidation</b>: falling fees make economies of scale more important, driving mergers and acquisitions.`]],
        ['h3', `互惠基金`, `Mutual funds`],
        ['p', `互惠基金把眾多投資者的資金匯集起來投資，每個單位代表基金資產淨值（NAV）的一個比例。<b>開放式基金</b>每日按資產淨值發行和贖回單位，單位數目隨申購和贖回而改變。<b>封閉式基金</b>發行固定數目的股份，在交易所買賣，價格由供求決定，可以高於（溢價）或低於（折讓）資產淨值。按投資對象，互惠基金可以分為貨幣市場基金、債券基金、股票基金（指數或主動管理）和混合（平衡）基金；按收費方式，可以分為有銷售費和免銷售費的基金。`,
              `A mutual fund pools money from many investors, and each unit represents a proportional share of the fund's net asset value (NAV). An <b>open-end fund</b> issues and redeems units at NAV each day, so the number of units changes with purchases and redemptions. A <b>closed-end fund</b> issues a fixed number of shares that trade on an exchange at prices set by supply and demand, which can be above NAV (a premium) or below it (a discount). By what they hold, mutual funds include money market funds, bond funds, stock funds (index or actively managed) and hybrid (balanced) funds; by how they charge, they can be load or no-load funds.`],
        ['tbl', {
          head: [[`產品`, `Product`], [`主要特點`, `Main features`]],
          rows: [
            [[`交易所買賣基金（ETF）`, `Exchange-traded fund (ETF)`], [`全日在交易所買賣；認可參與者可以申購和贖回一籃子證券，令價格貼近資產淨值；一般收費低、稅務效率較高`, `Trades on an exchange all day; authorised participants create and redeem units for baskets of securities, keeping the price close to NAV; usually low cost and relatively tax-efficient`]],
            [[`獨立管理帳戶`, `Separately managed account`], [`投資者直接擁有帳戶內的證券，可以按個人需要和稅務情況度身訂造，但最低投資額較高`, `The investor directly owns the securities and the account can be tailored to personal needs and taxes, but minimum investments are higher`]],
            [[`對沖基金`, `Hedge fund`], [`只限合資格投資者；可以使用槓桿、沽空和衍生工具；收取表現費；贖回受限制`, `Limited to qualified investors; may use leverage, short selling and derivatives; charges performance fees; redemptions are restricted`]],
            [[`私募股權和創業投資基金`, `Private equity and venture capital funds`], [`投資於未上市公司，按需要向投資者催繳資本，資金鎖定多年`, `Invest in private companies, call capital from investors as needed and lock money up for years`]]
          ]
        }],
        ['ca', `加拿大大部分互惠基金以互惠基金信託的形式成立，受省級證券監管機構規管，銷售基金的交易商則受加拿大投資監管組織（CIRO）監管。投資者購買前會收到簡明的「基金概覽」（Fund Facts）文件。自 2022 年起，加拿大禁止互惠基金採用遞延銷售費，亦禁止向只提供交易執行服務的折扣經紀支付持續佣金。`,
               `Most Canadian mutual funds are set up as mutual fund trusts and regulated by provincial securities regulators, while the dealers that sell them are overseen by the Canadian Investment Regulatory Organization (CIRO). Investors receive a short Fund Facts document before buying. Since 2022, Canada has banned deferred sales charges on mutual funds and trailing commissions paid to order-execution-only (discount) brokers.`],
        ['dev', `基金的資產淨值一般在每日收市後計算：(資產 − 負債) ÷ 已發行單位，管理費等開支按日應計。計算要用同一時點的收市價、匯率和應計項目；任何一項的時點不一致，例如海外資產用了另一個時間的匯率，都會令資產淨值出錯，影響當日所有申購和贖回的價格。`,
               `A fund's NAV is usually calculated after each day's close: (assets − liabilities) ÷ units outstanding, with management fees and other expenses accrued daily. The closing prices, exchange rates and accruals must all be taken at the same point in time; if any is out of step, such as using an exchange rate from a different time for foreign assets, the NAV is wrong, and so is the price of every purchase and redemption that day.`],
        ['key', `資產管理人分為傳統和另類、主動和被動；主要趨勢是被動投資增長、收費受壓、大數據和智能投資顧問，以及行業整合。開放式基金按資產淨值申購和贖回；封閉式基金在交易所買賣，可以溢價或折讓。ETF 全日交易、收費低；獨立管理帳戶可以度身訂造；對沖基金和私募基金只限合資格投資者，流動性低。`,
                `Asset managers are traditional or alternative, active or passive; the main trends are the growth of passive investing, fee pressure, big data and robo-advisers, and consolidation. Open-end funds deal at NAV; closed-end funds trade on an exchange at a premium or discount. ETFs trade all day at low cost; separately managed accounts can be tailored; hedge funds and private equity funds are limited to qualified investors and are illiquid.`]
      ]
    }
  ],
  quiz: [
    [`以組合方法投資，應該怎樣評估一項新投資？`, `Under the portfolio approach, how should a new investment be judged?`,
      [[`看它對整個組合的風險和回報有甚麼影響`, `By its effect on the risk and return of the whole portfolio`], [`只看它自己的預期回報是否夠高`, `Only by whether its own expected return is high enough`], [`只看它自己的標準差是否夠低`, `Only by whether its own standard deviation is low enough`]], 0,
      `組合方法不單獨評估每項投資，而是看它與其他資產一起時對組合的影響。`, `The portfolio approach does not judge an investment on its own but by its effect alongside the other assets.`],
    [`單一證券的平均標準差是 25%，同等比重組合的標準差是 15%。分散比率是多少？`, `The average single security has a 25% standard deviation and an equally weighted portfolio has 15%. What is the diversification ratio?`,
      [[`0.60`, `0.60`], [`1.67`, `1.67`], [`0.40`, `0.40`]], 0,
      `分散比率 = 組合風險 ÷ 單一證券的平均風險 = 15 ÷ 25 = 0.60。1.67 是倒數，0.40 是風險減少的比例。`, `Diversification ratio = portfolio risk ÷ average single-security risk = 15 ÷ 25 = 0.60. 1.67 is the inverse, and 0.40 is the share of risk removed.`],
    [`以下哪項工作屬於組合管理程序的執行步驟？`, `Which task belongs to the execution step of the portfolio management process?`,
      [[`資產配置、證券分析和組合建構`, `Asset allocation, security analysis and construction`], [`了解客戶的情況，訂立投資政策書`, `Understanding the client and writing the IPS`], [`量度組合的表現，向客戶匯報結果`, `Measuring performance and reporting to the client`]], 0,
      `訂立投資政策書屬於規劃，量度和匯報表現屬於回饋。`, `Writing the IPS is planning, and measuring and reporting performance is feedback.`],
    [`哪類機構投資者一般風險承受較低、投資期較短、流動性需要較高？`, `Which institutional investor usually has low risk tolerance, a short time horizon and high liquidity needs?`,
      [[`銀行`, `Banks`], [`捐贈基金`, `Endowments`], [`主權財富基金`, `Sovereign wealth funds`]], 0,
      `銀行要隨時應付存款人提款，而且受資本規則限制；捐贈基金和主權財富基金投資期長，流動性需要低。`, `Banks must meet depositors' withdrawals at any time and face capital rules; endowments and sovereign wealth funds have long horizons and low liquidity needs.`],
    [`在界定供款退休金計劃中，投資風險由誰承擔？`, `In a defined contribution pension plan, who bears the investment risk?`,
      [[`僱員`, `The employee`], [`僱主`, `The employer`], [`政府`, `The government`]], 0,
      `界定供款計劃只承諾供款額，退休福利視乎投資表現，所以由僱員承擔投資風險；界定福利計劃則由僱主承擔。`, `A DC plan promises only the contributions and the benefit depends on investment results, so the employee bears the risk; in a DB plan the employer does.`],
    [`哪類基金的股份數目固定、在交易所買賣，而且價格可以高於或低於資產淨值？`, `Which kind of fund has a fixed number of shares that trade on an exchange at prices that can be above or below NAV?`,
      [[`封閉式基金`, `Closed-end fund`], [`開放式基金`, `Open-end fund`], [`貨幣市場基金`, `Money market fund`]], 0,
      `封閉式基金的價格由交易所的供求決定，可以溢價或折讓；開放式基金按資產淨值申購和贖回。`, `A closed-end fund's price is set by supply and demand on the exchange and can be at a premium or discount; an open-end fund deals at NAV.`],
    [`以下哪項正確描述 ETF 與一般開放式互惠基金的分別？`, `Which correctly describes how an ETF differs from an ordinary open-end mutual fund?`,
      [[`ETF 全日在交易所買賣，互惠基金按每日資產淨值交易`, `ETFs trade on an exchange all day; mutual funds deal at daily NAV`], [`互惠基金全日在交易所買賣，ETF 按每日資產淨值交易`, `Mutual funds trade on an exchange all day; ETFs deal at daily NAV`], [`ETF 只限合資格投資者購買，互惠基金沒有任何限制`, `Only qualified investors can buy ETFs; mutual funds have no limits`]], 0,
      `ETF 在交易所全日買賣，認可參與者的申購和贖回機制令價格貼近資產淨值；只限合資格投資者的是對沖基金。`, `ETFs trade on an exchange all day, with authorised participants' creations and redemptions keeping the price near NAV; it is hedge funds that are limited to qualified investors.`],
    [`以下哪項是資產管理行業的主要趨勢？`, `Which is a major trend in the asset management industry?`,
      [[`被動投資增長，令收費受壓`, `Passive investing is growing and squeezing fees`], [`指數基金的收費持續上升`, `Fees on index funds keep rising year after year`], [`使用數據分析的公司越來越少`, `Fewer firms use data analytics in their research`]], 0,
      `指數基金和 ETF 的資產持續增加，令主動管理的收費受壓，同時大數據和智能投資顧問的使用增加。`, `Assets in index funds and ETFs keep growing, squeezing active fees, while the use of big data and robo-advisers increases.`]
  ],
  terms: [
    [`組合方法`, `Portfolio approach`, `以每項投資對整個組合風險和回報的影響來評估它，而不是單獨評估。`, `Judging each investment by its effect on the risk and return of the whole portfolio rather than on its own.`],
    [`分散比率`, `Diversification ratio`, `同等比重組合的風險除以單一證券的平均風險；比率越低，分散效果越大。`, `The risk of an equally weighted portfolio divided by the average risk of a single security; the lower it is, the greater the benefit.`],
    [`投資政策書`, `Investment policy statement (IPS)`, `記錄客戶投資目標、限制和管理安排的書面文件，是組合管理的基礎。`, `A written document recording a client's investment objectives, constraints and management arrangements; the foundation of portfolio management.`],
    [`界定福利計劃`, `Defined benefit (DB) plan`, `僱主承諾指定退休福利並承擔投資風險的退休金計劃。`, `A pension plan in which the employer promises a specified retirement benefit and bears the investment risk.`],
    [`界定供款計劃`, `Defined contribution (DC) plan`, `只規定供款額的退休金計劃；福利視乎投資表現，由僱員承擔投資風險。`, `A pension plan that sets only the contributions; the benefit depends on investment results and the employee bears the investment risk.`],
    [`捐贈基金`, `Endowment`, `支持大學、醫院等非牟利機構長期運作的投資基金，投資期長、每年要支持開支。`, `An investment fund that supports a non-profit such as a university or hospital over the long term, with a long horizon and annual spending to fund.`],
    [`主權財富基金`, `Sovereign wealth fund`, `由政府擁有、投資國家財富的基金，投資期長，流動性需要低。`, `A government-owned fund investing national wealth, with a long horizon and low liquidity needs.`],
    [`資產淨值`, `Net asset value (NAV)`, `基金資產減負債，再除以已發行單位，即每個單位的價值。`, `A fund's assets less its liabilities, divided by the units outstanding: the value of each unit.`],
    [`開放式基金`, `Open-end fund`, `每日按資產淨值發行和贖回單位的基金，單位數目隨申購和贖回改變。`, `A fund that issues and redeems units at NAV each day, so the number of units changes.`],
    [`封閉式基金`, `Closed-end fund`, `股份數目固定、在交易所買賣的基金，價格可以溢價或折讓於資產淨值。`, `A fund with a fixed number of shares traded on an exchange, whose price can be at a premium or discount to NAV.`],
    [`交易所買賣基金`, `Exchange-traded fund (ETF)`, `在交易所全日買賣的基金，以申購和贖回機制令價格貼近資產淨值。`, `A fund traded on an exchange all day, whose creation and redemption process keeps its price close to NAV.`],
    [`獨立管理帳戶`, `Separately managed account (SMA)`, `投資者直接擁有證券、可以度身訂造的管理帳戶，最低投資額較高。`, `A managed account in which the investor owns the securities directly and which can be tailored, with a higher minimum investment.`],
    [`智能投資顧問`, `Robo-adviser`, `以演算法提供自動化、低成本投資建議和組合管理的服務。`, `A service that uses algorithms to provide automated, low-cost investment advice and portfolio management.`]
  ]
});
