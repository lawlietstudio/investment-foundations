/* CFA Level II · Ethics · LM3 — Standard II: Integrity of Capital Markets (original content; the Standards are paraphrased) */
IF.addModule({
  id: 'l2et3',
  intro: [
    `市場要公平，資料和價格就要可信。準則 II 禁止利用重大非公開資料，也禁止操縱價格。本單元的難點是分辨：哪些資料「重大」、甚麼才算「公開」，以及分析員自己拼湊出來的結論可否使用。`,
    `Fair markets need trustworthy information and prices. Standard II bans acting on material nonpublic information and manipulating prices. The hard part is telling what is "material", what counts as "public", and whether you may use a conclusion you pieced together yourself.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`重大非公開資料`, `Material nonpublic information`],
      blocks: [
        ['ul', [`<b>重大</b>：披露後很可能影響證券價格，或合理的投資者會想先知道。資料愈具體、來源愈可靠、對價格影響愈清楚，愈可能重大。`, `<b>非公開</b>：尚未向市場普遍發放。只告訴一群分析員，不算公開。`, `禁止的行為有兩種：自己<b>交易</b>，以及<b>促使他人</b>交易（包括通風報信）。`], [`<b>Material</b>: likely to move the price, or something a reasonable investor would want to know first. The more specific, reliable and clear in effect, the more likely it is material.`, `<b>Nonpublic</b>: not yet available to the market in general. Telling a group of analysts isn't making it public.`, `Two things are banned: <b>acting</b> on it and <b>causing others</b> to act, which includes tipping.`]],
        ['h3', `拼圖理論`, `The mosaic theory`],
        ['p', `分析員可以把<b>公開資料</b>和<b>不重大的非公開資料</b>合併，得出重大的結論，並據此行動。保存推論過程的紀錄，可以證明結論不是來自內幕消息。`, `An analyst may combine <b>public information</b> with <b>nonmaterial nonpublic information</b>, reach a material conclusion and act on it. Keeping a record of the reasoning shows it didn't come from inside information.`],
        ['ex', `例子：合規還是違規？`, `Example: allowed or not?`, `Hana 數過停車場車輛、訪問十名供應商（每人只說出自己不重大的訂單），推斷零售商季度銷售會大跌，於是建議沽出：合規，屬拼圖。如果零售商的會計主任在訪問中透露「下週會發盈利警告」，她便不可再作建議，應要求公司公開，並通知合規部門。`, `Hana counts cars in car parks and interviews ten suppliers, each revealing only its own immaterial orders, and concludes a retailer's sales will plunge. Her sell call is fine: a mosaic. If the retailer's controller tells her "we'll issue a profit warning next week", she can't make a call; she should urge public release and tell compliance.`],
        ['p', `<b>專家網絡</b>可以使用，但不可向專家索取其僱主的機密。<b>社交媒體</b>：只限會員的群組內的資料，未必算公開。`, `<b>Expert networks</b> may be used, but not to extract an expert's employer's secrets. On <b>social media</b>, what is posted in a members-only group may not be public.`],
        ['h3', `建議程序`, `Recommended procedures`],
        ['ul', [`部門之間設立<b>資訊隔離</b>，由合規部門控制跨部門溝通。`, `設觀察名單和限制名單，檢查員工交易。`, `限制自營交易：做市可以維持被動，但套利和自營一般應停止。`, `公司停牌全部交易未必合適：可能反而發出訊號。`], [`Set up <b>information barriers</b> with compliance controlling communication across them.`, `Use watch and restricted lists and review staff trading.`, `Limit proprietary trading: market makers may stay passive, but arbitrage and proprietary trades should generally stop.`, `Halting all trading may be wrong, since it can itself send a signal.`]],
        ['key', `重大又非公開，就不可行動，亦不可告訴他人。拼圖只可用公開和不重大的非公開資料。`, `If it is both material and nonpublic, neither act nor tell. A mosaic may use only public and nonmaterial nonpublic pieces.`]
      ]
    },
    {
      id: 'l2',
      title: [`操縱市場和個案`, `Market manipulation and cases`],
      blocks: [
        ['ul', [`<b>資料為本的操縱</b>：散播虛假或誤導消息，例如先買入再發布誇大報告（拉高出貨）。`, `<b>交易為本的操縱</b>：以交易扭曲價格或成交量，例如自己與自己對倒、收市前拉高、囤積商品以操控交割價。`], [`<b>Information-based</b>: spreading false or misleading news, such as buying and then issuing an exaggerated report (pump and dump).`, `<b>Transaction-based</b>: trades that distort price or volume, such as wash trades, marking the close or cornering a commodity to control delivery prices.`]],
        ['p', `<b>意圖是關鍵</b>。大額交易、按錯誤定價買賣、為避稅而沽出，本身都不是操縱。交易所為新合約提供流動性協議，只要充分披露，亦可以接受。`, `<b>Intent is the test</b>. Large trades, trading on mispricing and selling for tax reasons aren't manipulation. Agreements to supply liquidity to a new exchange contract can be acceptable if fully disclosed.`],
        ['h3', `個案：收市前的買盤`, `Case: buying before the close`],
        ['p', `基金經理 Pavel 的季度業績費以季末淨值計算。季末最後十分鐘，他用基金的現金分批買入自己重倉的小型股，股價升 7%。他說：「我本來就看好這隻股票。」同日，他的同事 Lin 因客戶贖回而賣出 80 萬股，令另一隻股票下跌 4%。`, `Portfolio manager Pavel's quarterly fee depends on the quarter-end value. In the last ten minutes he uses fund cash to buy small-cap shares the fund already holds heavily, lifting the price 7%. He says: "I liked the stock anyway." The same day his colleague Lin sells 800,000 shares to meet a redemption and another stock falls 4%.`],
        ['ul', [`Pavel：時機、規模和動機都顯示他意圖抬高季末價格，違反 II(B)；同時違反 III(A)，因為損害客戶。`, `Lin：有正當理由，沒有誤導市場的意圖，並不違規。但應盡量減少市場衝擊，以符合對客戶的責任。`], [`Pavel: timing, size and motive all point to inflating the closing price, violating II(B), and III(A) since clients are harmed.`, `Lin: a legitimate reason and no intent to mislead, so no violation, though she should limit market impact for her clients' sake.`]],
        ['w', 'sort', { title: [`違反準則 II 嗎？`, `Does it violate Standard II?`], cats: [[`違反`, `Violation`], [`不違反`, `No violation`]], items: [
          [[`在電梯聽到不認識的人談論自己公司即將被收購，隨即買入`, `Overhearing in a lift that a company is about to be bought, then buying`], 0, [`資料重大而非公開，來源偶然並不影響。`, `It is material and nonpublic; hearing it by chance makes no difference.`]],
          [[`按公開財報和行業訪談得出盈利將下跌的結論，並沽空`, `Shorting after concluding from public accounts and industry interviews that profit will fall`], 1, [`屬拼圖理論。`, `This is a mosaic.`]],
          [[`兩個由同一人控制的戶口互相買賣，製造成交`, `Trading between two accounts under one person's control to create volume`], 0, [`屬對倒交易。`, `These are wash trades.`]],
          [[`大型基金一日內買入 5% 的流通股，因為認為股價偏低`, `A large fund buys 5% of the float in a day because it finds the shares cheap`], 1, [`沒有誤導意圖。`, `There is no intent to mislead.`]]] }],
        ['key', `判斷操縱看意圖：是否想誤導市場參與者。正當理由的大額交易不是操縱。`, `Judge manipulation by intent to mislead. A large trade with a legitimate reason isn't manipulation.`]
      ]
    }
  ],
  quiz: [
    [`公司財務總監在小型分析員午餐會透露季度盈利。這項資料：`, `A CFO reveals quarterly profit at a small analysts' lunch. The information is:`, [[`已公開`, `Public`], [`不重大`, `Not material`], [`仍屬非公開`, `Still nonpublic`]], 2, `選擇性披露不等於向市場發放。`, `Selective disclosure isn't release to the market.`],
    [`哪項可以納入拼圖理論？`, `Which may be used in a mosaic?`, [[`供應商透露的不重大訂單數字`, `A supplier's immaterial order figures`], [`律師透露的未公布收購`, `A lawyer's word of an unannounced bid`], [`未公布的藥物審批結果`, `An unreleased drug approval result`]], 0, `不重大的非公開資料可以使用。`, `Nonmaterial nonpublic information may be used.`],
    [`會員收到重大非公開資料。首先應：`, `A member receives material nonpublic information. The first step is to:`, [[`告訴所有客戶以示公平`, `Tell all clients, to be fair`], [`不交易，並促請公司公開`, `Not trade, and urge public release`], [`等股價變動後才交易`, `Trade once the price has moved`]], 1, `亦應通知合規部門。`, `Compliance should also be told.`],
    [`季末收市前大量買入，以抬高組合估值。這屬於：`, `Heavy buying just before quarter-end to lift portfolio value is:`, [[`交易為本的操縱`, `Transaction-based manipulation`], [`資料為本的操縱`, `Information-based manipulation`], [`正常再平衡`, `Normal rebalancing`]], 0, `以交易扭曲收市價。`, `Trades distort the closing price.`],
    [`判斷操縱市場最關鍵的是？`, `What matters most in judging manipulation?`, [[`交易金額`, `The size of the trade`], [`交易是否虧損`, `Whether the trade lost money`], [`誤導市場的意圖`, `The intent to mislead`]], 2, `大額交易本身並不違規。`, `Large trades aren't violations in themselves.`],
    [`投資銀行部取得某公司收購計劃。自營交易檯最合適的做法是？`, `Investment bankers learn of a company's takeover plan. The proprietary desk should:`, [[`按計劃買入目標公司股票`, `Buy the target on the plan`], [`因資訊隔離而毫不知情`, `Not know, thanks to barriers`], [`把消息告知最大的客戶`, `Pass it on to large clients`]], 1, `資訊隔離防止資料外流。`, `Information barriers keep it contained.`],
    [`分析員在網上匿名散播某公司破產謠言，並已沽空。這違反：`, `An analyst short a stock anonymously spreads bankruptcy rumours online. This violates:`, [[`只有 II(A)`, `Only II(A)`], [`只有 VI(B)`, `Only VI(B)`], [`II(B)`, `II(B)`]], 2, `資料為本的操縱。`, `It is information-based manipulation.`],
    [`研究員以拼圖方式得出重大結論。最能保護自己的做法是？`, `A researcher reaches a material conclusion by mosaic. The best protection is to:`, [[`保存資料來源和推論紀錄`, `Keep records of sources and reasoning`], [`先口頭告訴客戶`, `Tell clients verbally first`], [`等公司確認才行動`, `Wait for the company to confirm`]], 0, `紀錄證明結論不是來自內幕資料。`, `Records show it didn't rest on inside information.`]
  ],
  terms: [
    [`重大非公開資料`, `Material nonpublic information (MNPI)`, `會影響價格而市場尚未得知的資料。`, `Price-relevant information the market doesn't yet have.`],
    [`拼圖理論`, `Mosaic theory`, `合併公開和不重大的非公開資料得出結論。`, `Reaching a conclusion from public and nonmaterial nonpublic information.`],
    [`資訊隔離`, `Information barrier`, `限制敏感資料在部門之間流動的措施。`, `Controls on sensitive information moving between departments.`],
    [`對倒交易`, `Wash trade`, `實質擁有權不變、只為製造成交的交易。`, `A trade with no real change of ownership, made to create volume.`],
    [`拉高出貨`, `Pump and dump`, `以誤導消息推高價格後沽出。`, `Lifting a price with misleading news and then selling.`]
  ]
});
