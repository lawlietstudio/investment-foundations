/* Course 2 · Module 4 — Investment Vehicles: Hedge Funds, Fund of Funds, and Managed Accounts (original content) */
IF.addModule({
  id: 'c2m4',
  intro: [
    `除了互惠基金和 ETF，還有一些主要服務機構和富裕投資者的投資工具：對沖基金、基金中的基金和獨立管理帳戶。它們提供更多彈性，但收費、透明度和流動性都很不同。`,
    `Beyond mutual funds and ETFs are vehicles mainly for institutions and wealthy investors: hedge funds, funds of funds and managed accounts. They offer more flexibility, but differ a lot in fees, transparency and liquidity.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`對沖基金`, `Hedge funds`],
      blocks: [
        ['p', `對沖基金（hedge fund）是一種私人集合投資工具，通常只向合資格或認可投資者（例如機構和高淨值人士）發售。它受到的投資限制比互惠基金少，可以沽空、使用槓桿和衍生工具，並集中投資。`,
              `A hedge fund is a private pooled vehicle, usually offered only to qualified or accredited investors such as institutions and wealthy individuals. It faces fewer investment limits than a mutual fund and can short, use leverage and derivatives, and run concentrated portfolios.`],
        ['p', `「對沖」一詞來自早期的對沖基金同時持有好倉和淡倉，以減低大市風險；但今天很多對沖基金承擔的風險並不低，名字不代表一定穩健。`,
              `The name comes from early funds that held both long and short positions to hedge out market risk, but many hedge funds today take plenty of risk; the name is no promise of safety.`],
        ['tbl', {
          head: [[`策略`, `Strategy`], [`做法`, `Approach`]],
          rows: [
            [[`股票多空`, `Long/short equity`], [`買入看好的股票、沽空看淡的股票。`, `Buys shares it likes and shorts shares it dislikes.`]],
            [[`全球宏觀`, `Global macro`], [`按對經濟、利率和匯率的判斷，買賣各類資產。`, `Trades many asset classes on views about economies, rates and currencies.`]],
            [[`事件驅動`, `Event-driven`], [`捕捉合併、收購、重組等公司事件帶來的價格變動，例如合併套利。`, `Seeks gains from corporate events such as mergers, takeovers and restructurings — merger arbitrage, for example.`]],
            [[`相對價值`, `Relative value`], [`利用相關證券之間的價格偏差，例如不同年期債券之間的息差。`, `Exploits mispricings between related securities, such as spreads between bonds of different maturities.`]],
            [[`管理期貨`, `Managed futures`], [`以系統化模型買賣期貨，常跟隨價格趨勢。`, `Trades futures with systematic models, often following price trends.`]],
            [[`多策略`, `Multi-strategy`], [`在同一個基金內運用多種策略，分配資本給不同團隊。`, `Runs several strategies in one fund, allocating capital across teams.`]]
          ]
        }],
        ['h3', `收費結構`, `Fee structure`],
        ['p', `對沖基金傳統上收取「2 加 20」：每年 2% 的管理費，加上 20% 的表現費（performance fee），即盈利的兩成。近年平均收費已經下降，但表現費仍然普遍。不少基金設有門檻回報（hurdle rate），只有回報超過門檻才收表現費；以及高水位（high-water mark），基金要先收復之前的虧損，才可以再收表現費。`,
              `Hedge funds have traditionally charged "2 and 20": a 2% annual management fee plus a 20% performance fee on profits. Average fees have come down in recent years, but performance fees remain common. Many funds have a hurdle rate, charging the performance fee only on returns above it, and a high-water mark, so a fund must make back earlier losses before charging the fee again.`],
        ['ex', `例子：高水位怎樣運作？`, `Example: how a high-water mark works`,
              `基金單位去年由 100 元跌至 90 元，今年回升至 99 元。雖然今年賺了 10%，但單位仍低於之前的最高點 100 元，所以今年不收表現費。要等單位升過 100 元，超出的部分才計表現費。`,
              `A fund's units fell from $100 to $90 last year and recovered to $99 this year. Although it made 10% this year, the units are still below the earlier peak of $100, so no performance fee is charged; only gains above $100 will earn one.`],
        ['p', `用下面的計算器看看費用對投資者淨回報的影響。試試加入門檻回報，或者把「低於高水位」調高，看看表現費怎樣變化。`,
              `Use the calculator below to see how fees affect investors' net return. Try adding a hurdle, or raising "below high-water mark", and watch the performance fee change.`],
        ['w', 'hfee', { aum: 100, gross: 15, mgmt: 2, perf: 20, hurdle: 0, hwm: 0 }],
        ['h3', `流動性條款`, `Liquidity terms`],
        ['ul', [
          `<b>鎖定期</b>（lock-up）：投資後一段時間內不可以贖回。`,
          `<b>贖回通知期</b>：贖回前要提早通知，而且只可以在每月或每季的指定日子贖回。`,
          `<b>贖回限制</b>（gate）：在同一時段內限制可被贖回的資產比例，避免基金被迫賤賣資產。`,
          `<b>側袋</b>（side pocket）：把難以估值或出售的資產分開處理，直至可以變現。`
        ], [
          `<b>Lock-up</b>: no redemptions for a period after investing.`,
          `<b>Redemption notice</b>: you must give notice in advance and can redeem only on set monthly or quarterly dates.`,
          `<b>Gates</b>: limits on how much of the fund can be redeemed at once, so it isn't forced into fire sales.`,
          `<b>Side pockets</b>: hard-to-value or illiquid assets are held separately until they can be sold.`
        ]],
        ['p', `對沖基金的透明度和監管通常比公開發售的基金少，所以投資者要做詳細的盡職審查（due diligence），包括策略、風險管理、營運、估值方法和管理人的往績。`,
              `Hedge funds are usually less transparent and less regulated than publicly offered funds, so investors must do thorough due diligence on strategy, risk management, operations, valuation and the manager's record.`],
        ['ca', `在加拿大，對沖基金通常以豁免市場（exempt market）方式，只向認可投資者（accredited investors）發售。自 2019 年起，亦有以「另類互惠基金」（liquid alternatives）形式公開發售的產品，可以有限度地沽空和使用槓桿，但受到比對沖基金嚴格的限制。`,
              `In Canada, hedge funds are usually sold in the exempt market to accredited investors only. Since 2019 there have also been publicly offered alternative mutual funds ("liquid alts") that may short and use leverage within limits, under stricter rules than hedge funds.`],
        ['key', `對沖基金是策略靈活的私人基金，收取管理費和表現費（常設門檻和高水位），流動性條款較嚴，投資者須做詳細盡職審查。`,
                `Hedge funds are flexible private funds that charge management and performance fees (often with hurdles and high-water marks), impose tighter liquidity terms, and require careful due diligence.`]
      ]
    },
    {
      id: 'l2',
      title: [`基金中的基金`, `Fund of funds`],
      blocks: [
        ['p', `基金中的基金（fund of funds, FoF）把資金投資於多個其他基金，通常是對沖基金或私募基金。它的價值在於：分散投資於不同管理人和策略、由專業團隊挑選和審查管理人、取得投資者自己難以接觸的基金，以及較低的入場門檻。`,
              `A fund of funds (FoF) invests in several other funds, usually hedge funds or private equity funds. Its value lies in spreading money across managers and strategies, having professionals select and vet managers, reaching funds investors couldn't access alone, and lower minimum investments.`],
        ['p', `最大的缺點是雙重收費：投資者既要付給 FoF 的管理費和表現費，又間接承擔底層基金的收費。此外，FoF 的透明度較低，流動性條款要配合底層基金，而過度分散亦可能把好基金的回報攤薄。`,
              `The biggest drawback is a second layer of fees: investors pay the FoF's own management and performance fees and, indirectly, those of the underlying funds. FoFs are also less transparent, their liquidity must fit the underlying funds' terms, and over-diversification can dilute the returns of the good funds.`],
        ['p', `把上一課的計算器加上一層基金中的基金費用，看看投資者最後實際拿到多少。`, `Here is last lesson's calculator with a fund-of-funds fee layer added — see what investors actually end up with.`],
        ['w', 'hfee', { aum: 100, gross: 15, mgmt: 2, perf: 20, hurdle: 0, hwm: 0, fof: { mgmt: 1, perf: 10 } }],
        ['ex', `例子：整體虧損，卻仍然付了表現費`, `Example: paying performance fees in a losing year`,
              `FoF 把資金平均分配到兩個對沖基金（各收 2% 管理費和 20% 表現費）。甲基金扣費前賺 20%，扣除管理費和表現費後淨賺 14.4%；乙基金扣費前虧 20%，扣除管理費後淨虧 22%。兩者扣費前平均是 0%，但 FoF 的組合扣費後卻虧 3.8%——因為賺錢的甲基金照收表現費，而虧錢的乙基金不會退還任何費用。這還未計 FoF 自己的收費。`,
              `A FoF splits its money equally between two hedge funds, each charging 2% and 20%. Fund A earns 20% gross and 14.4% after fees; Fund B loses 20% gross and 22% after its management fee. Gross, the two average 0%, yet the FoF's portfolio loses 3.8% after fees — the winning fund still collects its performance fee, while the losing one refunds nothing. That is before the FoF's own fees.`],
        ['p', `由於收費和透明度的問題，近年不少大型機構改為直接投資對沖基金，FoF 的市場份額下降；部分 FoF 轉型為提供顧問服務或管理帳戶平台。`,
              `Because of fees and transparency, many large institutions now invest in hedge funds directly and FoFs have lost market share; some have turned into advisory or managed-account platforms.`],
        ['key', `基金中的基金提供分散、管理人篩選和較低門檻，但有雙重收費；即使整體虧損，仍可能要向賺錢的底層基金支付表現費。`,
                `Funds of funds offer diversification, manager selection and lower minimums at the cost of a double fee layer; even in a losing year they can owe performance fees to the winning underlying funds.`]
      ]
    },
    {
      id: 'l3',
      title: [`獨立管理帳戶`, `Managed accounts`],
      blocks: [
        ['p', `獨立管理帳戶（separately managed account, SMA）是資產管理人為單一客戶管理的獨立帳戶。客戶直接擁有帳戶內的證券，管理人則在雙方議定的投資範圍內代客戶作決定。`,
              `A separately managed account (SMA) is an account a manager runs for a single client. The client owns the securities directly, while the manager makes decisions within an agreed mandate.`],
        ['tbl', {
          head: [[``, ``], [`獨立管理帳戶`, `Managed account`], [`集合基金`, `Pooled fund`]],
          rows: [
            [[`擁有權`, `Ownership`], [`客戶直接擁有證券`, `The client owns the securities`], [`客戶擁有基金單位`, `The client owns fund units`]],
            [[`個人化`, `Customisation`], [`可以排除某些行業或公司，按個人稅務情況處理`, `Can exclude industries or companies and reflect personal tax circumstances`], [`所有投資者持有同一個組合`, `Every investor holds the same portfolio`]],
            [[`透明度`, `Transparency`], [`隨時看到每一項持倉`, `Every holding is visible at any time`], [`按基金的披露規定`, `As the fund's disclosure rules allow`]],
            [[`最低投資額`, `Minimum investment`], [`通常較高`, `Usually high`], [`通常較低`, `Usually low`]],
            [[`其他投資者的影響`, `Effect of other investors`], [`不受其他人認購贖回影響`, `Unaffected by others buying or selling`], [`大量贖回可能迫使基金賣出資產`, `Heavy redemptions can force the fund to sell`]]
          ]
        }],
        ['h3', `常見形式`, `Common forms`],
        ['ul', [
          `<b>機構獨立帳戶</b>：退休基金、捐贈基金等聘請管理人，按自己的指引管理。`,
          `<b>綜合收費帳戶</b>（wrap account）：顧問、交易和管理以一個按資產計算的費用包在一起。`,
          `<b>統一管理帳戶</b>（unified managed account, UMA）：在一個帳戶內結合多個管理人或模型組合。`,
          `<b>直接指數化</b>（direct indexing）：直接持有指數的成分股，而不是買指數基金，方便個人化和稅務處理。`
        ], [
          `<b>Institutional separate accounts</b>: pension funds and endowments hire managers to run money under their own guidelines.`,
          `<b>Wrap accounts</b>: advice, trading and management bundled into one asset-based fee.`,
          `<b>Unified managed accounts</b> (UMAs): several managers or model portfolios combined in one account.`,
          `<b>Direct indexing</b>: holding an index's constituents directly instead of buying an index fund, which makes customisation and tax management easier.`
        ]],
        ['ex', `例子：稅務虧損收割`, `Example: tax-loss harvesting`,
              `年底時，客戶帳戶內有一隻股票虧損了 8,000 元，另一隻股票已實現 10,000 元的資本增值。管理人可以賣出虧損的股票，用 8,000 元的資本虧損抵銷部分增值，再按稅務規則買入類似的投資，保持組合的整體配置。這在集合基金內做不到，因為基金的虧損留在基金裏，不能用來抵銷投資者個人的增值。`,
              `At year-end, a client's account has an $8,000 loss on one share and a $10,000 realised capital gain on another. The manager can sell the loser, use the $8,000 capital loss to offset part of the gain, and buy a similar investment within the tax rules to keep the overall allocation. A pooled fund can't do this for you, because the fund's losses stay inside the fund and can't offset your personal gains.`],
        ['ca', `在加拿大，不少投資交易商提供按資產收費的全權委託帳戶（discretionary managed account），由註冊的投資組合經理（portfolio manager）代客戶作投資決定。`,
              `In Canada, many investment dealers offer fee-based discretionary managed accounts, in which a registered portfolio manager makes investment decisions for the client.`],
        ['p', `最後，用本單元和上一個單元學到的工具，為以下每位投資者揀一個最合適的選擇。`, `Finally, using the vehicles from this module and the last, pick the best fit for each investor below.`],
        ['w', 'sort', {
          cats: [[`獨立管理帳戶`, `Managed account`], [`互惠基金`, `Mutual fund`], [`ETF`, `ETF`], [`對沖基金`, `Hedge fund`], [`基金中的基金`, `Fund of funds`]],
          items: [
            { t: [`大學捐贈基金希望排除化石燃料公司，並由專人按自己的指引管理`, `A university endowment wants fossil-fuel companies excluded and a manager following its own guidelines`], c: 0, x: [`獨立帳戶可以按客戶的指引度身管理。`, `A separate account can be tailored to the client's own guidelines.`] },
            { t: [`剛開始工作的年輕人每月投資 200 元，希望有專業管理`, `A young worker invests $200 a month and wants professional management`], c: 1, x: [`互惠基金入場門檻低，方便定期供款。`, `Mutual funds have low minimums and suit regular contributions.`] },
            { t: [`退休基金想要一個追蹤 S&amp;P 500、可以在交易時段隨時買賣的低成本工具`, `A pension fund wants a low-cost S&amp;P 500 tracker it can trade during market hours`], c: 2, x: [`ETF 在交易所全日買賣，費用低。`, `ETFs trade all day on an exchange at low cost.`] },
            { t: [`認可投資者想參與使用沽空和槓桿的多空策略`, `An accredited investor wants a long/short strategy using shorting and leverage`], c: 3, x: [`對沖基金可以靈活沽空和使用槓桿。`, `Hedge funds can short and use leverage freely.`] },
            { t: [`富裕家庭想分散投資在多個對沖基金，但沒有能力自己挑選和審查`, `A wealthy family wants several hedge funds but can't select and vet them itself`], c: 4, x: [`基金中的基金代為挑選和審查管理人。`, `A fund of funds selects and vets the managers for them.`] },
            { t: [`高淨值客戶想在年底賣出虧損的股票，抵銷個人的資本增值`, `A wealthy client wants to sell losing shares at year-end to offset personal capital gains`], c: 0, x: [`只有直接持有證券，才可以為個人做稅務虧損收割。`, `Only directly held securities allow personal tax-loss harvesting.`] }
          ]
        }],
        ['key', `獨立管理帳戶讓客戶直接擁有證券，可以個人化和做稅務處理，透明度高，但最低投資額通常較高。`,
                `Managed accounts let clients own securities directly, with customisation, tax management and full transparency, though minimum investments are usually high.`]
      ]
    }
  ],
  quiz: [
    [`對沖基金通常向誰發售？`, `Hedge funds are usually sold to…`,
      [[`任何有證券戶口的散戶`, `any retail investor with a brokerage account`], [`合資格或認可投資者`, `qualified or accredited investors`], [`只限中央銀行和政府`, `only central banks and governments`]], 1,
      `對沖基金通常是私人基金，只向機構和高淨值等認可投資者發售。`, `Hedge funds are usually private, sold only to institutions and other accredited investors.`],
    [`「2 加 20」中的 20 是指？`, `In "2 and 20", the 20 is…`,
      [[`20% 表現費`, `a 20% performance fee`], [`20% 管理費`, `a 20% management fee`], [`20 年鎖定期`, `a 20-year lock-up`]], 0,
      `2% 是每年的管理費，20% 是盈利的表現費。`, `2% is the annual management fee; 20% is the performance fee on profits.`],
    [`高水位（high-water mark）的作用是？`, `What does a high-water mark do?`,
      [[`保證投資者每年有最低回報`, `Guarantees investors a minimum yearly return`], [`在基金虧損時降低管理費`, `Cuts the management fee when the fund loses`], [`先收復之前的虧損，才再收表現費`, `No performance fee until past losses are recovered`]], 2,
      `高水位防止投資者為收復虧損的那段回報重複支付表現費。`, `It stops investors paying performance fees twice for merely recovering losses.`],
    [`基金資產 1 億元，扣費前回報 10%，管理費 2%，表現費 20%（按扣除管理費後的盈利計），投資者淨回報是？`, `A $100m fund earns 10% gross, with a 2% management fee and a 20% performance fee on profit after the management fee. What do investors net?`,
      [[`8%`, `8%`], [`6.4%`, `6.4%`], [`10%`, `10%`]], 1,
      `盈利 1,000 萬，減管理費 200 萬剩 800 萬，表現費 160 萬，淨賺 640 萬，即 6.4%。`, `Profit $10m, less a $2m management fee leaves $8m; the $1.6m performance fee leaves $6.4m, or 6.4%.`],
    [`基金中的基金最主要的缺點是？`, `The main drawback of a fund of funds is…`,
      [[`雙重收費`, `a double layer of fees`], [`不能分散投資`, `no diversification`], [`只可以投資債券`, `it can only hold bonds`]], 0,
      `投資者同時承擔 FoF 和底層基金兩層收費。`, `Investors bear both the FoF's fees and the underlying funds' fees.`],
    [`即使 FoF 整體虧損，為甚麼仍可能要付表現費？`, `Why can a FoF owe performance fees even in a losing year?`,
      [[`因為法例規定組合基金必須收取`, `Because the law requires FoFs to charge one`], [`因為 FoF 免收管理費，要以表現費補回`, `Because FoFs charge no management fee and make it up`], [`因為賺錢的底層基金各自收取表現費`, `Because winning underlying funds charge their own fees`]], 2,
      `表現費按每個底層基金分別計算，虧損的基金不會退還費用。`, `Each underlying fund charges separately, and losing funds refund nothing.`],
    [`獨立管理帳戶的客戶……`, `In a managed account, the client…`,
      [[`只擁有基金單位`, `owns only fund units`], [`直接擁有帳戶內的證券`, `owns the securities directly`], [`不可以設定投資限制`, `cannot set investment restrictions`]], 1,
      `客戶直接擁有證券，所以可以個人化和做稅務處理。`, `The client owns the securities, which allows customisation and tax management.`],
    [`想排除某些行業並為個人做稅務虧損收割，最適合哪一種工具？`, `Which vehicle best suits excluding certain industries and harvesting tax losses personally?`,
      [[`獨立管理帳戶`, `A managed account`], [`封閉式基金`, `A closed-end fund`], [`指數期貨`, `Index futures`]], 0,
      `只有直接持有證券的獨立帳戶，才可以為個人度身處理。`, `Only a separate account with directly held securities can be tailored to the individual.`]
  ],
  terms: [
    [`對沖基金`, `Hedge fund`, `可以沽空、使用槓桿和衍生工具的私人集合投資工具。`, `A private pooled vehicle that can short and use leverage and derivatives.`],
    [`認可投資者`, `Accredited investor`, `符合收入或資產等要求、可以投資豁免市場產品的投資者。`, `An investor meeting income or asset tests who may buy exempt-market products.`],
    [`表現費`, `Performance fee`, `按盈利的某個百分比收取的費用。`, `A fee charged as a percentage of profits.`],
    [`門檻回報`, `Hurdle rate`, `回報超過這個水平才收取表現費。`, `The return above which a performance fee applies.`],
    [`高水位`, `High-water mark`, `基金之前的最高價值；要超越它才再收表現費。`, `A fund's previous peak value, which must be exceeded before performance fees resume.`],
    [`鎖定期`, `Lock-up period`, `投資後不可以贖回的期間。`, `A period after investing when you cannot redeem.`],
    [`贖回限制`, `Gate`, `限制同一時段可被贖回的資產比例。`, `A limit on how much can be redeemed at once.`],
    [`側袋`, `Side pocket`, `把難以估值或出售的資產分開處理的安排。`, `A separate holding for hard-to-value or illiquid assets.`],
    [`盡職審查`, `Due diligence`, `投資前對管理人、策略和營運的詳細調查。`, `A thorough check of a manager, strategy and operations before investing.`],
    [`基金中的基金`, `Fund of funds (FoF)`, `投資於其他基金的基金。`, `A fund that invests in other funds.`],
    [`獨立管理帳戶`, `Separately managed account (SMA)`, `為單一客戶管理、客戶直接擁有證券的帳戶。`, `An account managed for one client, who owns the securities directly.`],
    [`綜合收費帳戶`, `Wrap account`, `把顧問、交易和管理包成一個費用的帳戶。`, `An account bundling advice, trading and management into one fee.`],
    [`直接指數化`, `Direct indexing`, `直接持有指數成分股，而不是買指數基金。`, `Holding an index's constituents directly instead of an index fund.`],
    [`稅務虧損收割`, `Tax-loss harvesting`, `賣出虧損的投資，以資本虧損抵銷資本增值。`, `Selling losing investments to offset capital gains with capital losses.`]
  ]
});
