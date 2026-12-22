/* CFA Level I · Ethical and Professional Standards · LM4 — Guidance for Standard II: Integrity of Capital Markets (original content) */
IF.addModule({
  id: 'et4',
  intro: [
    `準則二「資本市場的誠信」保障市場的公平和投資者的信心，有兩個分項：重大非公開資訊和操縱市場。本單元以本網站自己的文字概述兩個分項的要求、怎樣判斷資訊是否重大和公開、馬賽克理論，以及兩類操縱市場的手法和建議的合規程序。`,
    `Standard II, Integrity of Capital Markets, protects market fairness and investor confidence and has two parts: Material Nonpublic Information and Market Manipulation. This module outlines, in this site's own words, what the two parts require, how to judge whether information is material and public, the mosaic theory, the two kinds of market manipulation, and recommended compliance procedures.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`準則二 (A)：重大非公開資訊`, `Standard II(A): Material Nonpublic Information`],
      blocks: [
        ['p', `<b>要求概述</b>：持有可能影響投資價值的重大非公開資訊的會員和考生，不得根據這些資訊行動，亦不得令其他人根據這些資訊行動。`,
              `<b>In outline</b>: members and candidates who hold material nonpublic information that could affect the value of an investment must not act on it, or cause others to act on it.`],
        ['ul', [`<b>重大</b>：如果資訊公開後很可能影響證券價格，或者合理的投資者在作投資決定前會想知道，資訊就是重大的。例子包括盈利、併購、股息改變、新產品、監管決定、管理層變動，以及客戶即將執行的大額交易。資訊越具體、來源越可靠，越可能屬於重大；含糊的傳聞則較不可能。`,
                `<b>非公開</b>：資訊尚未向整體市場發佈。只向部分分析員或大股東披露的資訊（例如不公開的簡報會）仍屬非公開，要等到所有投資者都能取得才算公開，而且市場需要時間消化。`,
                `<b>馬賽克理論</b>：分析員綜合公開資訊和非重大的非公開資訊得出結論，即使這個結論如果由公司公佈會屬於重大資訊，據此行動亦不違反準則。`],
               [`<b>Material</b>: information is material if its release would probably affect a security's price, or if a reasonable investor would want to know it before deciding to invest. Examples include earnings, mergers, dividend changes, new products, regulatory decisions, management changes and a large client order about to be executed. The more specific the information and the more reliable its source, the more likely it is material; vague rumours are less likely to be.`,
                `<b>Nonpublic</b>: the information has not been released to the market as a whole. Information disclosed only to some analysts or major shareholders (such as at a closed briefing) is still nonpublic until all investors can get it, and the market needs time to absorb it.`,
                `<b>Mosaic theory</b>: an analyst who combines public information with nonmaterial nonpublic information to reach a conclusion does not breach the Standard by acting on it, even if the conclusion would have been material had the company announced it.`]],
        ['ex', `例子：馬賽克理論`, `Example: the mosaic theory`,
              `一位零售業分析員追蹤公開的貨運數據，親自巡視多家分店，又與幾家供應商的銷售人員閒談，得知訂單「比去年清淡」。這些資料單獨看都不算重大，但綜合起來，她判斷公司下季銷售會轉弱，於是調低評級。這是馬賽克理論容許的分析，並不違反準則。`,
              `A retail analyst tracks public shipping data, visits several stores herself and chats with sales staff at a few suppliers, who say orders are "lighter than last year". None of this is material on its own, but together it leads her to judge that next quarter's sales will weaken, and she downgrades the stock. This is analysis the mosaic theory allows, and does not breach the Standard.`],
        ['w', 'sort', {
          title: [`以下資訊，分析員可以據此交易或作出建議嗎？`, `Can an analyst trade or make recommendations based on each piece of information?`],
          cats: [[`可以`, `Yes`], [`不可以`, `No`]],
          items: [
            { t: [`公司在公開網上直播的業績電話會議中公佈的盈利指引`, `Earnings guidance given on a results call webcast openly online`], c: 0, x: [`已向整體市場公佈，屬公開資訊。`, `Released to the whole market, so it is public.`] },
            { t: [`公司財務總監在私人飯局透露下季盈利將大跌`, `The company's CFO reveals at a private dinner that next quarter's earnings will drop sharply`], c: 1, x: [`具體、可靠而且未公佈，屬重大非公開資訊。`, `Specific, reliable and unannounced: material nonpublic information.`] },
            { t: [`綜合公開的物流數據和自行實地考察，推斷銷售轉弱`, `Concluding that sales are weakening from public logistics data and one's own store visits`], c: 0, x: [`馬賽克理論容許綜合公開和非重大資訊作出結論。`, `The mosaic theory allows conclusions built from public and nonmaterial information.`] },
            { t: [`只向幾個大股東簡報的新產品延誤消息`, `News of a product delay given only to a few large shareholders`], c: 1, x: [`只向部分人披露，仍屬非公開。`, `Disclosed to only some people, so still nonpublic.`] },
            { t: [`做律師的朋友說他的客戶明天會宣佈收購`, `A lawyer friend says his client will announce a takeover tomorrow`], c: 1, x: [`尚未公佈的收購消息屬重大非公開資訊，亦不可轉告他人。`, `An unannounced takeover is material nonpublic information and must not be passed on either.`] },
            { t: [`監管機構在官方網站公佈的新規例`, `A new regulation posted on the regulator's official website`], c: 0, x: [`已公開發佈，可以作分析之用。`, `Publicly released, so it can be used in analysis.`] }
          ]
        }],
        ['p', `<b>建議的合規程序</b>：如果無意中得知重大非公開資訊，應鼓勵公司公開披露，並向合規部門報告。公司應設立<b>資訊屏障</b>（防火牆），控制掌握敏感資訊的部門（例如投資銀行）與研究和交易部門之間的溝通；使用<b>限制名單</b>禁止員工和自營盤交易某些證券，或以<b>觀察名單</b>暗中監察；監察員工的個人交易；保存記錄；並為員工提供培訓。即使使用專家網絡或社交媒體搜集資料，亦不可以取得重大非公開資訊。`,
              `<b>Recommended procedures</b>: anyone who comes across material nonpublic information should encourage the company to disclose it publicly and report it to compliance. Firms should set up <b>information barriers</b> (firewalls) controlling communication between departments with sensitive information (such as investment banking) and research and trading; use a <b>restricted list</b> to bar staff and proprietary trading in certain securities, or a <b>watch list</b> to monitor them quietly; review employees' personal trading; keep records; and train staff. Even when using expert networks or social media for research, members must not obtain material nonpublic information.`],
        ['key', `準則二 (A)：持有重大非公開資訊時，不得據此行動或令他人行動。重大指資訊很可能影響價格或合理投資者想知道；非公開指尚未向整體市場發佈。馬賽克理論容許綜合公開和非重大的非公開資訊作出結論。合規工具包括資訊屏障、限制名單、觀察名單和監察個人交易。`,
                `Standard II(A): do not act, or cause others to act, on material nonpublic information. Material means likely to affect the price or wanted by a reasonable investor; nonpublic means not yet released to the market as a whole. The mosaic theory allows conclusions built from public and nonmaterial nonpublic information. Compliance tools include information barriers, restricted lists, watch lists and reviews of personal trading.`]
      ]
    },
    {
      id: 'l2',
      title: [`準則二 (B)：操縱市場`, `Standard II(B): Market Manipulation`],
      blocks: [
        ['p', `<b>要求概述</b>：會員和考生不得從事意圖誤導市場參與者、扭曲價格或人為地增加成交量的行為。`,
              `<b>In outline</b>: members and candidates must not engage in practices that distort prices or artificially inflate trading volume with the intent to mislead market participants.`],
        ['ul', [`<b>以資訊操縱</b>：散播虛假或誤導的消息，令價格偏離真實價值。典型例子是「炒高放售」：先買入股票，再在網上散播誇大的好消息吸引別人買入，然後在高位沽出。發表內容誤導的研究報告亦屬此類。`,
                `<b>以交易操縱</b>：以交易本身製造虛假的價格或成交量。例子包括<b>對敲交易</b>（同一實益擁有人同時買賣，製造成交活躍的假象）；在收市前大量買入流通量低的股票，推高月底或季末的估值以美化表現；以及控制某項資產的大部分供應，藉此操控相關衍生工具或標的資產的價格（俗稱「逼倉」）。`],
               [`<b>Information-based manipulation</b>: spreading false or misleading information that pushes prices away from true value. The classic example is the "pump and dump": buying a stock, spreading exaggerated good news online to draw others in, then selling at the higher price. Publishing a misleading research report is another example.`,
                `<b>Transaction-based manipulation</b>: using trades themselves to create a false price or volume. Examples include <b>wash trades</b> (the same beneficial owner buying and selling to fake active trading); buying heavily in an illiquid stock just before the close to inflate month-end or quarter-end valuations and flatter performance; and cornering a large share of an asset's supply to control the price of a related derivative or underlying asset (a "squeeze").`]],
        ['p', `判斷是否違反準則的關鍵是<b>意圖</b>。正當的交易策略即使會影響價格，亦不屬於操縱，例如分幾天執行大額的客戶指令以減少對價格的衝擊、套利、大宗交易和為節稅而出售虧損持倉。問題在於是否有意製造虛假的市場訊號來誤導他人。`,
              `The key test is <b>intent</b>. Legitimate trading strategies are not manipulation even if they move prices, such as executing a large client order over several days to reduce market impact, arbitrage, block trades, and selling losing positions for tax purposes. What matters is whether there is an intent to create false market signals that mislead others.`],
        ['ex', `例子：季末「美化」表現`, `Example: window dressing at quarter-end`,
              `一位小型股基金經理在季度最後一個交易日收市前，以高價大量買入基金已持有、流通量很低的幾隻股票，令收市價上升，基金的季度回報因而好看了 1.5 個百分點。這些買盤的目的不是投資，而是扭曲估值價格，屬於以交易操縱市場，亦誤導了投資者對基金表現的判斷。`,
              `A small-cap fund manager buys heavily, at high prices, in a few illiquid stocks the fund already holds just before the close on the last trading day of the quarter. The closing prices rise and the fund's quarterly return looks 1.5 percentage points better. The purchases are meant not to invest but to distort valuation prices: transaction-based manipulation that also misleads investors about the fund's performance.`],
        ['ca', `在加拿大，內幕交易和操縱市場受各省的證券法例禁止；在加拿大交易平台上的交易，亦要遵守加拿大投資監管組織（CIRO）執行的《統一市場誠信規則》（UMIR），其中禁止操縱和欺騙性的交易活動。`,
               `In Canada, insider trading and market manipulation are prohibited by provincial securities laws, and trading on Canadian marketplaces must also follow the Universal Market Integrity Rules (UMIR) administered by the Canadian Investment Regulatory Organization (CIRO), which prohibit manipulative and deceptive trading.`],
        ['dev', `交易監察系統常會標示同一實益擁有人在買賣雙方的「自我成交」、短時間內大量下單後又撤單（可能是虛假掛單），以及在收市前異常集中的交易。預訂系統如果能準確記錄最終實益擁有人和交易時間，監察系統才能有效辨識這些模式。`,
               `Trade surveillance systems typically flag "self-trades" with the same beneficial owner on both sides, bursts of orders placed and quickly cancelled (possible spoofing), and unusually concentrated trading just before the close. Surveillance can only spot these patterns if booking systems record the ultimate beneficial owner and trade times accurately.`],
        ['key', `準則二 (B)：不得意圖誤導市場參與者而扭曲價格或人為增加成交量。以資訊操縱包括炒高放售和誤導性報告；以交易操縱包括對敲交易、在收市前推高估值和逼倉。關鍵是意圖：減少衝擊的大額交易、套利和節稅出售等正當策略並不違反準則。`,
                `Standard II(B): do not distort prices or artificially inflate volume with intent to mislead market participants. Information-based manipulation includes pump and dump schemes and misleading reports; transaction-based manipulation includes wash trades, marking the close and squeezes. Intent is what matters: legitimate strategies such as executing large orders to limit impact, arbitrage and tax-loss selling do not breach the Standard.`]
      ]
    }
  ],
  quiz: [
    [`以下哪項最能描述「重大」資訊？`, `Which best describes material information?`,
      [[`很可能影響價格或投資決定的資訊`, `Information likely to move the price or sway investors`], [`由公司高層親口說出的任何資訊`, `Anything said in person by the company's senior management`], [`在財經網站上流傳最廣的消息`, `Whatever news spreads most widely on financial sites`]], 0,
      `重大與否取決於資訊對價格和投資決定的影響，以及資訊的具體程度和來源的可靠性。`, `Materiality depends on the information's effect on price and investment decisions, and on how specific and reliable it is.`],
    [`公司只在一個不公開的簡報會上向少數分析員披露新的盈利預測。這些資訊屬於：`, `A company discloses a new earnings forecast only to a few analysts at a closed briefing. The information is:`,
      [[`非公開資訊，直至向整體市場發佈為止`, `Nonpublic until released to the whole market`], [`公開資訊，因為已經有分析員知道`, `Public, because analysts already know it`], [`公開資訊，只要簡報會有錄音`, `Public, as long as the briefing was recorded`]], 0,
      `只向部分人披露的資訊仍屬非公開，要等到所有投資者都能取得。`, `Information disclosed to only some people stays nonpublic until all investors can get it.`],
    [`馬賽克理論容許分析員怎樣做？`, `What does the mosaic theory allow an analyst to do?`,
      [[`綜合公開資訊和非重大的非公開資訊得出結論並據此行動`, `Act on conclusions drawn from public and nonmaterial nonpublic information`], [`在得到公司同意後根據重大非公開資訊交易`, `Trade on material nonpublic information with the company's consent`], [`把重大非公開資訊與公開資訊混合後使用`, `Use material nonpublic information once it is mixed with public data`]], 0,
      `馬賽克理論只涵蓋公開和非重大的資訊；重大非公開資訊在任何情況下都不可以使用。`, `The mosaic theory covers only public and nonmaterial information; material nonpublic information can never be used.`],
    [`控制投資銀行部與研究部門之間資訊流通的主要方法是甚麼？`, `What is the main way to control the flow of information between investment banking and research?`,
      [[`資訊屏障（防火牆）`, `Information barriers (firewalls)`], [`提高分析員的獎金`, `Higher bonuses for analysts`], [`限制每日的成交量`, `Daily trading volume limits`]], 0,
      `資訊屏障控制部門之間的溝通，通常由合規部門監督，並配合限制名單和觀察名單使用。`, `Information barriers control communication between departments, usually overseen by compliance and used with restricted and watch lists.`],
    [`同一位投資者同時買入和賣出同一隻股票，製造成交活躍的假象。這屬於：`, `An investor buys and sells the same stock at the same time to fake active trading. This is:`,
      [[`以交易操縱市場`, `Transaction-based manipulation`], [`以資訊操縱市場`, `Information-based manipulation`], [`正當的套利交易`, `Legitimate arbitrage`]], 0,
      `對敲交易以交易本身製造虛假的成交量，屬於以交易操縱。`, `Wash trades use the trades themselves to fake volume: transaction-based manipulation.`],
    [`先買入一隻股票，再在網上散播誇大的好消息，然後在高位沽出。這屬於：`, `Buying a stock, spreading exaggerated good news online, then selling at the higher price is:`,
      [[`以資訊操縱市場`, `Information-based manipulation`], [`以交易操縱市場`, `Transaction-based manipulation`], [`正當的投資策略`, `A legitimate strategy`]], 0,
      `「炒高放售」以虛假或誤導的消息推高價格，屬於以資訊操縱。`, `A pump and dump uses false or misleading information to push up the price: information-based manipulation.`],
    [`以下哪項一般不屬於操縱市場？`, `Which of these is generally not market manipulation?`,
      [[`分幾天執行大額的客戶指令，以減少對價格的衝擊`, `Spreading a large client order over several days to limit price impact`], [`在季末收市前大量買入持股，推高基金的估值`, `Buying holdings heavily just before quarter-end close to lift the fund's value`], [`同時買賣同一隻股票，製造成交活躍的假象`, `Buying and selling the same stock at once to fake active trading`]], 0,
      `關鍵是意圖：減少衝擊的執行方法是正當的；另外兩項意圖製造虛假的價格或成交量。`, `Intent is the key: careful execution is legitimate, while the other two aim to create false prices or volume.`],
    [`分析員在電梯裡聽到兩位公司高層談論一宗尚未公佈的合併。他應該怎樣做？`, `In a lift, an analyst overhears two executives discussing a merger not yet announced. What should he do?`,
      [[`不根據消息交易，亦不轉告他人，並告知合規部門`, `Not trade on it or pass it on, and tell compliance`], [`只要交易金額不大，就可以買入少量股票`, `Buy a small number of shares, as long as the amount is small`], [`立即通知自己的客戶，讓他們及早部署`, `Tell his clients at once so they can position early`]], 0,
      `無論怎樣得知，具體的未公佈合併消息都屬於重大非公開資訊，不可以行動或令他人行動。`, `However it was learned, specific news of an unannounced merger is material nonpublic information and must not be acted on or passed on.`]
  ],
  terms: [
    [`重大資訊`, `Material information`, `公開後很可能影響證券價格，或合理投資者作決定前想知道的資訊。`, `Information whose release would probably move a security's price, or that a reasonable investor would want before deciding.`],
    [`非公開資訊`, `Nonpublic information`, `尚未向整體市場發佈、只有部分人知道的資訊。`, `Information not yet released to the market as a whole and known only to some.`],
    [`馬賽克理論`, `Mosaic theory`, `綜合公開資訊和非重大的非公開資訊得出結論，據此行動並不違反準則。`, `Reaching conclusions from public and nonmaterial nonpublic information, which can be acted on without breaching the Standard.`],
    [`資訊屏障`, `Information barrier`, `控制敏感資訊在部門之間流通的制度，又稱防火牆。`, `Controls on the flow of sensitive information between departments; also called a firewall.`],
    [`限制名單`, `Restricted list`, `公司禁止員工和自營盤交易的證券名單。`, `A list of securities the firm bars staff and proprietary trading from dealing in.`],
    [`觀察名單`, `Watch list`, `合規部門暗中監察相關交易的證券名單，不向員工公開。`, `A confidential list of securities whose trading compliance monitors quietly.`],
    [`以資訊操縱`, `Information-based manipulation`, `散播虛假或誤導的資訊以影響價格，例如炒高放售。`, `Spreading false or misleading information to move prices, such as a pump and dump.`],
    [`以交易操縱`, `Transaction-based manipulation`, `以交易本身製造虛假的價格或成交量，例如對敲交易。`, `Using trades to create false prices or volume, such as wash trades.`],
    [`對敲交易`, `Wash trading`, `同一實益擁有人同時買賣同一證券，製造成交活躍的假象。`, `The same beneficial owner buying and selling a security to fake active trading.`]
  ]
});
