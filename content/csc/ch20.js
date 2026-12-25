/* CSC · Section 7 · Chapter 20 — Alternative investments: benefits, risks and structure (original content) */
IF.addModule({
  id: 'ch20',
  intro: [
    `另類投資泛指傳統的「只買入」股票、債券和現金以外的投資，例如對沖基金、私募股權、私人債務、房地產、基建和商品。加拿大的大型退休金計劃很早已大量投資這些資產，近年零售投資者亦可以透過另類互惠基金接觸它們。本章介紹另類投資的特點、好處和風險、主要的結構和收費，以及顧問要做的盡職審查。`,
    `Alternative investments are broadly anything beyond traditional long-only shares, bonds and cash: hedge funds, private equity, private debt, real estate, infrastructure and commodities. Canada's big pension plans have long invested heavily in these assets, and retail investors can now reach them through alternative mutual funds. This chapter covers what alternatives are, their benefits and risks, the main structures and fees, and the due diligence advisors must do.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`另類投資的特點、好處和風險`, `Features, benefits and risks of alternatives`],
      blocks: [
        ['tbl', {
          head: [[`類別`, `Category`], [`例子`, `Examples`]],
          rows: [
            [[`對沖基金和另類策略`, `Hedge funds and alternative strategies`], [`好淡倉股票、市場中性、環球宏觀、管理期貨、事件驅動（第 21 章）`, `Long/short equity, market neutral, global macro, managed futures, event-driven (Chapter 21)`]],
            [[`私募股權`, `Private equity`], [`創業資本、增長資本、槓桿收購`, `Venture capital, growth capital, leveraged buyouts`]],
            [[`私人債務`, `Private debt`], [`直接借貸給中型企業、夾層融資、私人按揭`, `Direct lending to mid-sized firms, mezzanine financing, private mortgages`]],
            [[`實物資產`, `Real assets`], [`商業房地產、基建（收費公路、機場、電網）、農地和林地`, `Commercial real estate, infrastructure (toll roads, airports, power grids), farmland and timberland`]],
            [[`商品`, `Commodities`], [`能源、金屬和農產品，透過期貨或實物持有`, `Energy, metals and farm products, through futures or physical holdings`]]
          ]
        }],
        ['h3', `好處`, `Benefits`],
        ['ul', [`<b>分散投資</b>：很多另類投資與股票和債券的相關性較低，可以降低組合的整體波動。`,
                `<b>提高回報的潛力</b>：例如私募股權的「流動性溢價」，或對沖基金利用沽空和槓桿捕捉傳統基金做不到的機會。`,
                `<b>下跌保護和絕對回報</b>：部分策略的目標是在各種市況下都賺取正回報，而不是跑贏某個指數。`,
                `<b>通脹保障</b>：房地產、基建和商品的收入和價值往往隨通脹上升。`],
               [`<b>Diversification</b>: many alternatives have low correlation with stocks and bonds, lowering overall portfolio volatility.`,
                `<b>Return potential</b>: such as the "illiquidity premium" in private equity, or hedge funds using short selling and leverage to capture opportunities long-only funds cannot.`,
                `<b>Downside protection and absolute returns</b>: some strategies aim for positive returns in all markets rather than beating an index.`,
                `<b>Inflation protection</b>: income and values from real estate, infrastructure and commodities often rise with inflation.`]],
        ['h3', `風險`, `Risks`],
        ['ul', [`<b>流動性風險</b>：私募基金可能鎖定資金十年；對沖基金可能只容許每季贖回，並可以「設閘」（gate）限制贖回。`,
                `<b>槓桿和複雜性</b>：槓桿放大虧損，策略和衍生工具可能難以理解。`,
                `<b>估值和透明度</b>：非上市資產不常估值，報告的波動可能被低估（「平滑」效果），持股資料亦較少公開。`,
                `<b>經理風險和收費</b>：結果很依賴經理的能力；收費一般遠高於傳統基金。`,
                `<b>營運風險</b>：估值、託管、交易和合規程序出錯，甚至欺詐。`],
               [`<b>Liquidity risk</b>: private funds can lock up money for ten years; hedge funds may allow only quarterly redemptions and can impose gates.`,
                `<b>Leverage and complexity</b>: leverage magnifies losses, and strategies and derivatives can be hard to understand.`,
                `<b>Valuation and transparency</b>: unlisted assets are valued infrequently, so reported volatility can understate risk (smoothing), and holdings are less disclosed.`,
                `<b>Manager risk and fees</b>: results depend heavily on the manager, and fees are usually far higher than for traditional funds.`,
                `<b>Operational risk</b>: errors in valuation, custody, trading or compliance, or even fraud.`]],
        ['ca', `加拿大的大型公共退休金計劃（常被稱為「楓葉八大」Maple 8）是全球另類投資的主要參與者，把相當大比例的資產投資於私募股權、基建和房地產，並經常直接持有資產，而不只是透過外部基金。這種「加拿大模式」令其他國家的退休金計劃爭相仿效。`,
               `Canada's large public pension plans, often called the "Maple 8", are major global players in alternatives, putting a large share of their assets into private equity, infrastructure and real estate, often owning assets directly rather than only through outside funds. This "Canadian model" has been widely copied abroad.`]
      ]
    },
    {
      id: 'l2',
      title: [`結構和收費`, `Structures and fees`],
      blocks: [
        ['p', `零售投資者可以透過幾種結構接觸另類投資：`,
              `Retail investors can reach alternatives through several structures:`],
        ['ul', [`<b>私人對沖基金和私募基金</b>：以發售備忘錄在豁免市場發售，一般只限合格投資者，流動性和披露都較少，常以有限合夥形式成立。`,
                `<b>另類互惠基金</b>（liquid alternatives）：自 2019 年 1 月起在 NI 81-102 下推出，可以每日贖回，提供基金概覽，在限制內使用槓桿、沽空和商品。`,
                `<b>非贖回投資基金</b>（封閉式基金）：在交易所上市，與另類互惠基金有相似的投資限制，第 22 章再介紹。`,
                `<b>上市證券</b>：例如 REIT、上市的私募股權公司和基建公司。`],
               [`<b>Private hedge funds and private equity funds</b>: sold by offering memorandum in the exempt market, usually to accredited investors only, with less liquidity and disclosure, often as limited partnerships.`,
                `<b>Alternative mutual funds</b> ("liquid alts"): introduced under NI 81-102 from January 2019, with daily redemptions and Fund Facts, using leverage, short selling and commodities within limits.`,
                `<b>Non-redeemable investment funds</b> (closed-end funds): exchange-listed, with limits similar to alternative mutual funds; see Chapter 22.`,
                `<b>Listed securities</b>: such as REITs and listed private equity and infrastructure companies.`]],
        ['tbl', {
          head: [[`限制`, `Limit`], [`一般互惠基金`, `Conventional mutual fund`], [`另類互惠基金`, `Alternative mutual fund`]],
          rows: [
            [[`單一發行人`, `Single issuer`], [`資產淨值的 10%`, `10% of NAV`], [`資產淨值的 20%`, `20% of NAV`]],
            [[`現金借款`, `Cash borrowing`], [`只限短期，最多 5%`, `Temporary only, up to 5%`], [`最多 50%（作投資用途）`, `Up to 50%, for investment`]],
            [[`沽空`, `Short selling`], [`最多 20%（單一發行人 5%）`, `Up to 20% (5% per issuer)`], [`最多 50%（單一發行人 10%）`, `Up to 50% (10% per issuer)`]],
            [[`借款加沽空`, `Borrowing plus shorts`], [`—`, `—`], [`合計最多 50%`, `Up to 50% combined`]],
            [[`總槓桿`, `Total leverage`], [`實際上很有限`, `Effectively very limited`], [`借款、沽空和非對沖衍生工具名義值合計不超過 300%`, `Borrowing, shorts and non-hedging derivative notional combined up to 300%`]],
            [[`表現費`, `Performance fees`], [`只可以按基準計算`, `Only against a benchmark`], [`容許`, `Permitted`]]
          ]
        }],
        ['h3', `收費`, `Fees`],
        ['p', `對沖基金的傳統收費是「<b>二加二十</b>」：每年 2% 的管理費，加上盈利的 20% 作<b>表現費</b>（實際水平近年普遍下降）。表現費通常設有<b>高水位</b>（high-water mark）：基金要先收復過往的虧損、超越之前的最高資產淨值，才可以再收表現費；部分基金亦設有<b>門檻回報率</b>（hurdle rate），回報要超過某個水平才收表現費。私募股權基金則常在基金層面收取管理費，並在投資者取回本金和優先回報後，收取約 20% 的「附帶權益」（carried interest）。`,
              `The classic hedge fund fee is "<b>two and twenty</b>": a 2% annual management fee plus a 20% <b>performance fee</b> on profits (actual levels have generally come down). Performance fees usually have a <b>high-water mark</b>: the fund must recover past losses and exceed its previous peak NAV before charging again; some also have a <b>hurdle rate</b> the return must beat first. Private equity funds usually charge a management fee and then about 20% <b>carried interest</b> once investors have their capital and a preferred return back.`],
        ['w', 'hfee', { title: [`對沖基金的收費`, `Hedge fund fees`], aum: 100, gross: 12, mgmt: 2, perf: 20, hurdle: 0, hwm: 0, fof: { mgmt: 1, perf: 10 } }],
        ['ex', `例子：私募股權的「J 曲線」`, `Example: the private equity J-curve`,
              `投資者承諾向一隻私募股權基金投入 100 萬元，基金在之後幾年按需要「催繳」資金。最初幾年，基金要付管理費和交易成本，投資亦未有成果，所以回報往往是負數；之後投資逐步成熟和出售，回報才上升。把累積回報畫成圖，形狀像英文字母 J，所以稱為 J 曲線。投資者要準備好在多年內不能取回資金。`,
              `An investor commits $1 million to a private equity fund, which "calls" the money as needed over the next few years. In the early years the fund pays fees and deal costs before its investments mature, so returns are often negative; later, as holdings mature and are sold, returns rise. Plotted, cumulative returns look like the letter J, hence the J-curve. Investors must be ready to have their money tied up for years.`]
      ]
    },
    {
      id: 'l3',
      title: [`盡職審查和適合性`, `Due diligence and suitability`],
      blocks: [
        ['p', `另類投資的結果很依賴經理，所以顧問和投資者要做詳細的<b>盡職審查</b>，並按「認識你的產品」（KYP）的要求了解產品的結構和風險。主要的範疇包括：`,
              `Because alternatives depend so much on the manager, advisors and investors must do detailed <b>due diligence</b> and, under know-your-product (KYP) requirements, understand the product's structure and risks. Key areas include:`],
        ['ul', [`<b>策略和往績</b>：經理怎樣賺錢？回報來自技巧還是承擔了隱藏的風險（例如槓桿或流動性）？往績有多長、在不同市況下表現如何？`,
                `<b>風險管理</b>：槓桿、集中度和流動性的限制，以及最大跌幅（maximum drawdown）。`,
                `<b>營運</b>：有沒有獨立的託管人、行政管理人（計算 NAV）和核數師？估值政策是否合理？`,
                `<b>流動性條款</b>：鎖定期、贖回通知期、贖回頻率和設閘條款，是否與客戶的需要相符。`,
                `<b>收費和利益一致</b>：收費結構、高水位和門檻，以及經理是否以自己的資金共同投資。`],
               [`<b>Strategy and track record</b>: how does the manager make money? Are returns from skill or from hidden risks such as leverage or illiquidity? How long is the record, and how did it hold up in different markets?`,
                `<b>Risk management</b>: limits on leverage, concentration and liquidity, and the maximum drawdown.`,
                `<b>Operations</b>: is there an independent custodian, administrator (calculating NAV) and auditor? Is the valuation policy sound?`,
                `<b>Liquidity terms</b>: lock-ups, notice periods, redemption frequency and gates, and whether they fit the client's needs.`,
                `<b>Fees and alignment</b>: the fee structure, high-water mark and hurdle, and whether the manager invests its own money alongside clients.`]],
        ['w', 'steps', {
          scenario: [`一位 45 歲的客戶有 120 萬元金融資產，屬合格投資者。他聽朋友說一隻私人對沖基金過去三年每年都賺 15%、「從未虧損」，想投資 40 萬元。`,
                     `A 45-year-old client with $1.2 million in financial assets qualifies as an accredited investor. A friend told him a private hedge fund has made 15% a year for three years and "never lost money", and he wants to invest $400,000.`],
          steps: [
            { title: [`第一反應`, `First reaction`], q: [`「每年 15%、從未虧損」最應該引起甚麼反應？`, `What should "15% a year, never a loss" prompt?`], opts: [
              { t: [`深入了解回報的來源、估值方法和營運安排，因為過於平穩的高回報可能是警號`, `Dig into where the returns come from, how assets are valued and how the fund operates, since unusually smooth high returns can be a red flag`], ok: true, fb: [`對。回報異常平穩可能來自估值平滑、隱藏的槓桿，甚至欺詐，要先核實。`, `Right. Unusually smooth returns can come from smoothed valuations, hidden leverage or even fraud, so verify first.`] },
              { t: [`立即投資，因為往績已經證明經理的能力`, `Invest now, since the record proves the manager's skill`], ok: false, fb: [`三年往績很短，亦未經不同市況考驗；KYP 要求先了解產品。`, `Three years is short and untested across markets; KYP requires understanding the product first.`] },
              { t: [`拒絕討論，因為對沖基金一定不適合零售客戶`, `Refuse to discuss it, since hedge funds never suit individuals`], ok: false, fb: [`合格投資者可以投資私人基金，關鍵是盡職審查和適合性。`, `Accredited investors can buy private funds; what matters is due diligence and suitability.`] }
            ] },
            { title: [`金額和適合性`, `Size and suitability`], q: [`即使審查結果滿意，40 萬元（約三分之一資產）是否合適？`, `Even if due diligence is satisfactory, is $400,000 (about a third of his assets) appropriate?`], opts: [
              { t: [`合適，因為他是合格投資者，毋須考慮集中度`, `Yes; as an accredited investor, concentration does not matter`], ok: false, fb: [`合格投資者身份只代表可以使用豁免，不代表任何金額都適合。`, `Accredited status only means the exemption is available, not that any amount is suitable.`] },
              { t: [`要考慮他的流動性需要、風險承受能力和集中度，通常只把較小比例放在單一非流動的另類投資`, `Weigh his liquidity needs, risk tolerance and concentration; usually only a smaller share goes into one illiquid alternative`], ok: true, fb: [`對。適合性要看整個組合：鎖定期、能否承受全數損失，以及其他資產的分散程度。`, `Right. Suitability looks at the whole portfolio: lock-ups, ability to bear a total loss, and how diversified the rest is.`] },
              { t: [`只要他簽署風險確認書，任何金額都可以`, `Any amount is fine once he signs a risk acknowledgement`], ok: false, fb: [`簽署文件不能取代顧問的適合性責任。`, `A signed form does not replace the advisor's suitability duty.`] }
            ] }
          ],
          end: [`另類投資可以改善組合，但盡職審查、適合性和集中度三方面缺一不可。`, `Alternatives can improve a portfolio, but due diligence, suitability and sensible sizing all matter.`]
        }],
        ['warn', `對沖基金的指數和數據庫可能有<b>生存者偏差</b>（倒閉的基金被剔除）和<b>回填偏差</b>（基金在表現好之後才加入並補上過往紀錄），令整體表現看起來比實際好。比較時要留意數據的來源。`,
                 `Hedge fund indexes and databases can suffer from <b>survivorship bias</b> (failed funds drop out) and <b>backfill bias</b> (funds join after doing well and add their past record), making the group look better than it was. Check where the data come from.`]
      ]
    }
  ],
  quiz: [
    [`以下哪一項<b>不</b>是另類投資常被認為的好處？`, `Which is <b>not</b> a commonly cited benefit of alternative investments?`,
      [[`與股票和債券的相關性較低`, `Low correlation with stocks and bonds`], [`可以每日以市價變現而毫無限制`, `Unrestricted daily liquidity at market prices`], [`部分資產有通脹保障`, `Inflation protection from some assets`], [`有機會取得絕對回報`, `The potential for absolute returns`]], 1,
      `很多另類投資的流動性都較低，例如私募基金鎖定多年、對沖基金只容許定期贖回；流動性高並不是它們的特點。`,
      `Many alternatives are illiquid, with private funds locked for years and hedge funds redeemable only periodically; high liquidity is not one of their features.`],
    [`為甚麼非上市另類資產報告的波動可能低於實際風險？`, `Why can reported volatility for unlisted alternative assets understate their true risk?`,
      [[`因為它們沒有任何風險`, `Because they carry no risk at all`], [`因為估值次數少，價格被「平滑」`, `Because infrequent valuations smooth the prices`], [`因為監管機構禁止報告虧損`, `Because regulators bar reporting losses`], [`因為它們都由政府擔保`, `Because governments guarantee them`]], 1,
      `非上市資產不常估值，估值亦往往參考過往的交易，令報告的價格變動較平滑，波動和相關性都可能被低估。`,
      `Unlisted assets are valued infrequently and often by reference to past deals, so reported prices move smoothly and volatility and correlation can be understated.`],
    [`根據 NI 81-102，另類互惠基金的總槓桿（借款、沽空和非對沖衍生工具名義值）上限是資產淨值的：`, `Under NI 81-102, an alternative mutual fund's total leverage (borrowing, shorts and non-hedging derivative notional) may not exceed what share of NAV?`,
      [[`50%`, `50%`], [`100%`, `100%`], [`200%`, `200%`], [`300%`, `300%`]], 3,
      `另類互惠基金的總槓桿上限是資產淨值的 300%；現金借款和沽空合計上限則是 50%。`,
      `The total leverage cap for alternative mutual funds is 300% of NAV; cash borrowing and short selling together are capped at 50%.`],
    [`另類互惠基金投資於單一發行人的上限是：`, `An alternative mutual fund may invest at most what share of NAV in a single issuer?`,
      [[`5%`, `5%`], [`10%`, `10%`], [`20%`, `20%`], [`50%`, `50%`]], 2,
      `另類互惠基金的集中度上限是資產淨值的 20%，一般互惠基金是 10%。`,
      `The concentration limit is 20% of NAV for alternative mutual funds, versus 10% for conventional funds.`],
    [`一隻對沖基金去年虧損，今年回升但仍未超越之前的最高資產淨值。在高水位條款下：`, `A hedge fund lost money last year and has recovered this year, but is still below its previous peak NAV. Under a high-water mark:`,
      [[`經理可以就今年的全部盈利收取表現費`, `The manager earns a performance fee on all of this year's gain`], [`經理在超越之前的最高點前不可以收取表現費`, `The manager earns no performance fee until the previous peak is exceeded`], [`管理費也要暫停收取`, `The management fee is also suspended`], [`投資者要補回去年的表現費`, `Investors must repay last year's fee`]], 1,
      `高水位令經理要先收復虧損、超越之前的最高資產淨值，才可以再收表現費；管理費一般照常收取。`,
      `A high-water mark means the manager must recover losses and exceed the prior peak before charging performance fees again; the management fee is usually still charged.`],
    [`私募股權基金最初幾年回報往往是負數，之後才上升。這種情況稱為：`, `Private equity funds often show negative returns in early years before rising. This pattern is called:`,
      [[`J 曲線`, `The J-curve`], [`下滑路徑`, `The glide path`], [`孳息曲線倒掛`, `An inverted yield curve`], [`高水位`, `A high-water mark`]], 0,
      `早期要支付費用、投資未成熟，所以回報偏低；之後投資成熟和出售，累積回報上升，形狀像 J。`,
      `Early fees and immature investments hold returns down; later exits lift cumulative returns, tracing a J.`],
    [`顧問審查一隻私人對沖基金時，以下哪一項屬<b>營運</b>盡職審查？`, `When reviewing a private hedge fund, which is part of <b>operational</b> due diligence?`,
      [[`經理對未來一年經濟前景的看法`, `The manager's view on next year's economy`], [`有沒有獨立託管人和核數師`, `Whether it has independent custody and audit`], [`基金去年在同類基金中的回報排名`, `Where last year's return ranked among peers`], [`經理在財經傳媒中的知名度`, `How often the manager appears in the media`]], 1,
      `營運盡職審查關注基金的運作是否可靠，例如資產由誰保管、NAV 由誰計算、由誰審計，以減少錯誤和欺詐的風險。`,
      `Operational due diligence checks the fund's machinery, such as who holds assets, calculates NAV and audits, to reduce the risk of error and fraud.`],
    [`對沖基金數據庫只保留仍然運作的基金，令整體表現看起來較好。這是：`, `A hedge fund database keeps only funds still operating, flattering the group's results. This is:`,
      [[`生存者偏差`, `Survivorship bias`], [`追蹤誤差`, `Tracking error`], [`風格漂移`, `Style drift`], [`暗中指數化`, `Closet indexing`]], 0,
      `倒閉或表現差而退出的基金被剔除，令留下來的基金平均表現偏高，這就是生存者偏差。`,
      `Dropping funds that closed or did poorly leaves a better-looking survivor group: survivorship bias.`]
  ],
  terms: [
    [`另類投資`, `Alternative investment`, `傳統只買入的股票、債券和現金以外的投資。`, `Investments beyond traditional long-only shares, bonds and cash.`],
    [`對沖基金`, `Hedge fund`, `可以使用沽空、槓桿和衍生工具，追求絕對回報的私人基金。`, `A private fund using short selling, leverage and derivatives in pursuit of absolute returns.`],
    [`私募股權`, `Private equity`, `投資於非上市公司股權的基金或策略。`, `Funds or strategies investing in the equity of unlisted companies.`],
    [`另類互惠基金`, `Alternative mutual fund`, `在 NI 81-102 下可以使用較高槓桿和沽空、可每日贖回的基金。`, `A daily-redeemable NI 81-102 fund allowed more leverage and short selling.`],
    [`表現費`, `Performance fee`, `按基金盈利的某個百分比收取的費用。`, `A fee equal to a share of the fund's profits.`],
    [`高水位`, `High-water mark`, `基金要超越之前最高資產淨值才可再收表現費的條款。`, `A rule that the fund must exceed its prior peak NAV before charging performance fees again.`],
    [`門檻回報率`, `Hurdle rate`, `回報要超過才可以收取表現費的最低水平。`, `The minimum return required before a performance fee applies.`],
    [`附帶權益`, `Carried interest`, `私募基金經理在投資者取回本金和優先回報後分得的盈利。`, `A private fund manager's share of profits after investors get capital and a preferred return.`],
    [`J 曲線`, `J-curve`, `私募基金早期回報偏低、後期上升的累積回報形狀。`, `The shape of private fund returns: weak early, rising later.`],
    [`設閘`, `Gate`, `基金在贖回過多時限制每期可贖回金額的條款。`, `A clause limiting how much can be redeemed in a period.`],
    [`營運盡職審查`, `Operational due diligence`, `審查基金託管、估值、行政和合規安排是否可靠。`, `Checking a fund's custody, valuation, administration and compliance.`],
    [`生存者偏差`, `Survivorship bias`, `只計算仍然存在的基金，令整體表現被高估。`, `Overstating results by counting only funds that still exist.`]
  ]
});
