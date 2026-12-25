/* CSC · Section 7 · Chapter 22 — Other managed products (original content) */
IF.addModule({
  id: 'ch22',
  intro: [
    `除了互惠基金和 ETF，市場上還有很多其他受管理的產品。本章介紹在交易所上市的封閉式基金和分拆股份公司、收益信託和房地產投資信託、勞工贊助創業基金，以及由保險公司發行、附有保證的獨立基金。`,
    `Beyond mutual funds and ETFs there are many other managed products. This chapter covers exchange-listed closed-end funds and split share corporations, income trusts and real estate investment trusts, labour-sponsored venture capital corporations, and the guaranteed segregated funds issued by insurers.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`封閉式基金和分拆股份公司`, `Closed-end funds and split share corporations`],
      blocks: [
        ['p', `<b>封閉式基金</b>（在 NI 81-102 下稱為<b>非贖回投資基金</b>）在首次公開招股時發行固定數目的單位，之後在交易所上市買賣，一般不會持續發行新單位，亦不會每日按資產淨值贖回。由於價格由市場供求決定，封閉式基金的市價可以高於（<b>溢價</b>）或低於（<b>折讓</b>）每單位資產淨值；在加拿大，折讓相當常見。`,
              `A <b>closed-end fund</b>, called a <b>non-redeemable investment fund</b> under NI 81-102, issues a fixed number of units at its IPO and then trades on an exchange; it generally does not keep issuing units or redeem them daily at NAV. Because supply and demand set the price, a closed-end fund can trade above (a <b>premium</b>) or below (a <b>discount</b>) its NAV per unit; in Canada, discounts are common.`],
        ['ul', [`<b>好處</b>：經理毋須應付每日贖回，可以投資流動性較低的資產或全數投資；以折讓買入可以提高收益率。`,
                `<b>缺點</b>：折讓可能持續或擴大；部分基金使用槓桿；流動性取決於交易所的成交量；新發行時的包銷費會令上市初期的價格偏高。`,
                `部分封閉式基金容許每年按資產淨值贖回一次，或在折讓過大時回購單位，以收窄折讓。`],
               [`<b>Benefits</b>: with no daily redemptions, the manager can stay fully invested or hold less liquid assets, and buying at a discount raises the yield.`,
                `<b>Drawbacks</b>: discounts can persist or widen; some use leverage; liquidity depends on exchange volume; underwriting fees in a new issue can leave the early price too high.`,
                `Some closed-end funds allow an annual redemption at NAV, or buy back units when the discount is wide, to narrow it.`]],
        ['w', 'cef', { title: [`封閉式基金的折讓和收益率`, `A closed-end fund's discount and yield`], nav: 12.00, price: 10.80, dist: 0.72 }],
        ['h3', `分拆股份公司`, `Split share corporations`],
        ['p', `<b>分拆股份公司</b>持有一籃子股票（例如加拿大大型銀行股），並把投資的回報「分拆」成兩類證券：<b>優先股</b>獲得固定的股息和優先償還權，在公司終止時按發行價取回本金；<b>類別 A 股（資本股）</b>獲得餘下的股息和組合的全部升跌，所以有槓桿效果。公司一般有預定的終止日期，屆時清算組合，先償還優先股。`,
              `A <b>split share corporation</b> holds a basket of shares, such as Canada's big bank stocks, and "splits" the return into two securities: <b>preferred shares</b> receive a fixed dividend and priority, getting their issue price back at termination; <b>Class A (capital) shares</b> receive what is left of the dividends plus all the portfolio's gains and losses, giving them leverage. The corporation usually has a set termination date, when the portfolio is sold and the preferreds are repaid first.`],
        ['ex', `例子：分拆股份的槓桿`, `Example: leverage in a split share`,
              `一家分拆股份公司每單位組合價值 20 元，由一股優先股（發行價 10 元）和一股類別 A 股組成，所以類別 A 股的資產淨值是 20 − 10 = 10 元。如果組合升 10% 至 22 元，類別 A 股的資產淨值升至 12 元，即升 20%；如果組合跌 25% 至 15 元，類別 A 股跌至 5 元，即跌 50%。組合跌得越多，優先股的<b>資產保障</b>（20 ÷ 10 = 2 倍跌至 1.5 倍）亦越低，公司可能要暫停類別 A 股的分派。`,
              `A split share corporation's portfolio is worth $20 a unit, made up of one preferred share (issued at $10) and one Class A share, so the Class A NAV is 20 − 10 = $10. If the portfolio rises 10% to $22, the Class A NAV goes to $12, up 20%; if it falls 25% to $15, the Class A falls to $5, down 50%. The further the portfolio falls, the lower the preferreds' <b>asset coverage</b> (from 2 times, 20 ÷ 10, to 1.5 times), and the company may have to suspend Class A distributions.`]
      ]
    },
    {
      id: 'l2',
      title: [`收益信託、REIT 和勞工贊助基金`, `Income trusts, REITs and labour-sponsored funds`],
      blocks: [
        ['p', `<b>收益信託</b>持有能產生穩定現金流的業務或資產，並把大部分現金流分派給單位持有人。主要種類有<b>商業信託</b>（持有營運業務）、<b>房地產投資信託</b>（REIT，持有辦公室、商場、住宅、工業或醫療物業）和<b>資源及專利權信託</b>（持有油氣資產或專利權收入）。`,
              `An <b>income trust</b> holds a business or assets that generate steady cash flow and pays most of it out to unitholders. The main kinds are <b>business trusts</b> (holding operating businesses), <b>real estate investment trusts</b> (REITs, holding office, retail, residential, industrial or health-care property) and <b>resource and royalty trusts</b> (holding oil and gas assets or royalty income).`],
        ['p', `聯邦政府在 2006 年宣布對上市的「<b>指定可流通投資實體</b>」（SIFT）徵收分派稅，對現有信託在 2011 年全面生效：分派的稅務處理與公司股息相似。符合條件的 REIT 獲得豁免，所以大部分商業信託和能源信託已轉為公司，而 REIT 至今仍是信託結構的主要代表。`,
              `In 2006 the federal government announced a distribution tax on publicly traded "<b>specified investment flow-through</b>" (SIFT) entities, fully in force for existing trusts from 2011: distributions are taxed much like corporate dividends. Qualifying REITs are exempt, so most business and energy trusts have converted to corporations, and REITs remain the main example of the trust structure today.`],
        ['ul', [`<b>分派不是保證</b>：分派取決於業務的現金流，可以減少或暫停。`,
                `<b>分派的組成</b>：可能包括收入、資本增值和資本返還；資本返還會減少單位的調整成本基礎。`,
                `<b>利率敏感</b>：REIT 和其他收益型投資往往在利率上升時下跌。`,
                `<b>單位持有人責任</b>：大部分省份已立法，令上市信託的單位持有人享有與股東相似的有限責任。`],
               [`<b>Distributions are not guaranteed</b>: they depend on the business's cash flow and can be cut or suspended.`,
                `<b>What a distribution contains</b>: it may include income, capital gains and return of capital, which reduces the units' adjusted cost base.`,
                `<b>Interest rate sensitivity</b>: REITs and other income investments tend to fall when rates rise.`,
                `<b>Unitholder liability</b>: most provinces have legislated limited liability for unitholders of listed trusts, similar to shareholders.`]],
        ['h3', `勞工贊助創業基金`, `Labour-sponsored venture capital corporations`],
        ['p', `<b>勞工贊助創業基金</b>（LSVCC）由工會贊助，投資於中小型和創業初期的公司，以支持地區的就業和經濟發展。作為鼓勵，投資者可以獲得稅收抵免：聯邦政府對在省註冊的勞工基金提供 15% 的稅收抵免（只在聯邦註冊的基金的抵免已於 2017 年取消），部分省份（例如魁北克和薩斯喀徹溫）亦提供省稅收抵免。投資者一般要持有多年（例如八年），提早贖回要退還稅收抵免。這類基金流動性低、風險高、費用亦較高。`,
              `A <b>labour-sponsored venture capital corporation (LSVCC)</b> is sponsored by a union and invests in small, early-stage companies to support local jobs and growth. To encourage this, investors get tax credits: Ottawa gives a 15% credit for provincially registered LSVCCs (the credit for federally registered-only funds ended in 2017), and some provinces, such as Quebec and Saskatchewan, add provincial credits. Investors usually must hold for many years (for example eight), and early redemption means repaying the credits. These funds are illiquid, high-risk and relatively costly.`]
      ]
    },
    {
      id: 'l3',
      title: [`獨立基金`, `Segregated funds`],
      blocks: [
        ['p', `<b>獨立基金</b>（segregated fund）由人壽保險公司發行，法律上是一份<b>個人可變保險合約</b>：投資者（合約持有人）的資金投資於與保險公司本身資產分開的基金，同時享有保險的特點。獨立基金受省的保險監管機構規管，由持有人壽保險牌照的代理人出售。`,
              `A <b>segregated fund</b> is issued by a life insurer and is legally an <b>individual variable insurance contract</b>: the contract holder's money is invested in a fund kept separate from the insurer's own assets, with insurance features attached. Segregated funds are regulated by provincial insurance regulators and sold by life-licensed agents.`],
        ['ul', [`<b>到期保證</b>：合約到期時（一般最少 10 年），保證取回存入金額的 75% 至 100%。`,
                `<b>身故保證</b>：受保人身故時，受益人最少取回保證的金額，而且毋須等到到期日。`,
                `<b>重設</b>：部分合約容許把保證金額鎖定在較高的市值，但到期日通常會重新計算。`,
                `<b>指定受益人的好處</b>：身故時款項直接付給受益人，可以避過遺產認證程序和相關費用；在某些情況下（例如受益人是指定家人），亦可能受到債權人保障。`,
                `<b>Assuris 保障</b>：保險公司倒閉時，Assuris 保證合約持有人保留最多 10 萬元或 90% 的保證利益（以較高者為準）。`],
               [`<b>Maturity guarantee</b>: at maturity, usually at least 10 years, 75% to 100% of deposits is guaranteed.`,
                `<b>Death benefit guarantee</b>: if the annuitant dies, the beneficiary receives at least the guaranteed amount, without waiting for maturity.`,
                `<b>Resets</b>: some contracts let the holder lock the guarantee at a higher market value, usually restarting the maturity date.`,
                `<b>Named beneficiaries</b>: death benefits go straight to the beneficiary, bypassing probate and its costs; in some cases, such as family-class beneficiaries, they may also be protected from creditors.`,
                `<b>Assuris protection</b>: if the insurer fails, Assuris guarantees holders keep up to $100,000 or 90% of the guaranteed benefit, whichever is higher.`]],
        ['w', 'segf', { title: [`獨立基金的保證怎樣運作`, `How a segregated fund guarantee works`], dep: 100000, g: 75, mv: 62000 }],
        ['tbl', {
          head: [``, [`獨立基金`, `Segregated fund`], [`互惠基金`, `Mutual fund`]],
          rows: [
            [[`法律性質`, `Legal form`], [`保險合約`, `Insurance contract`], [`信託或公司的證券`, `Units or shares of a trust or corporation`]],
            [[`保證`, `Guarantees`], [`到期和身故保證 75% 至 100%`, `75% to 100% at maturity and death`], [`沒有保證`, `None`]],
            [[`費用`, `Costs`], [`MER 較高，包括保證的成本`, `Higher MER, including the cost of the guarantee`], [`MER 較低`, `Lower MER`]],
            [[`遺產和債權人`, `Estate and creditors`], [`可避過遺產認證，可能有債權人保障`, `Can bypass probate; possible creditor protection`], [`一般要經遺產認證`, `Usually goes through probate`]],
            [[`投資者保障`, `Protection if the firm fails`], [`Assuris`, `Assuris`], [`CIPF（經交易商持有時）`, `CIPF, when held through a member dealer`]],
            [[`監管`, `Regulation`], [`省保險監管機構`, `Provincial insurance regulators`], [`省證券監管機構和 CIRO`, `Provincial securities regulators and CIRO`]]
          ]
        }],
        ['key', `保證的價值在於減少長期大跌的損失和處理遺產的便利，但投資者要為此每年付出較高的費用。如果客戶的投資年期很長、組合以分散的股票為主，十年後市值低於存入金額的機會相對較低，保證的成本未必值得；對接近退休、重視遺產規劃或需要債權人保障的客戶，保證可能較有價值。`,
                `The guarantee's value lies in limiting long-run losses and easing estate matters, but investors pay a higher fee every year for it. For a client with a long horizon and a diversified equity portfolio, the chance of being below deposits after ten years is relatively low and the cost may not be worth it; for clients near retirement, focused on estate planning or needing creditor protection, the guarantee can be worth more.`]
      ]
    }
  ],
  quiz: [
    [`封閉式基金與開放式互惠基金的主要分別是：`, `The main difference between a closed-end fund and an open-end mutual fund is that a closed-end fund:`,
      [[`單位數目固定，在交易所按市價買賣`, `Has fixed units that trade at market prices`], [`每日按當日的 NAV 贖回投資者的單位`, `Redeems investors' units daily at that day's NAV`], [`按規定不可以投資於任何股票`, `Is barred from investing in any shares`], [`保證每一宗交易都以 NAV 成交`, `Guarantees every trade is done exactly at NAV`]], 0,
      `封閉式基金在招股後於交易所上市，單位數目固定，市價由供求決定，可以有溢價或折讓。`,
      `After its IPO a closed-end fund lists on an exchange with a fixed number of units, and supply and demand set a price that can be above or below NAV.`],
    [`一隻封閉式基金每單位資產淨值 15 元，市價 13.50 元。它正以：`, `A closed-end fund has NAV of $15 a unit and trades at $13.50. It is at:`,
      [[`10% 的溢價`, `A 10% premium`], [`10% 的折讓`, `A 10% discount`], [`11.1% 的折讓`, `An 11.1% discount`], [`1.50 元的溢價`, `A $1.50 premium`]], 1,
      `折讓 = 13.50 ÷ 15 − 1 = −10%。11.1% 是錯誤地以市價作分母。`,
      `Discount = 13.50 ÷ 15 − 1 = −10%; 11.1% wrongly divides by the market price.`],
    [`在分拆股份公司中，哪一類證券承擔組合升跌的槓桿效果？`, `In a split share corporation, which security carries the leveraged exposure to the portfolio?`,
      [[`優先股`, `The preferred shares`], [`類別 A（資本）股`, `The Class A (capital) shares`], [`兩者平均分擔`, `Both share it equally`], [`都沒有槓桿`, `Neither is leveraged`]], 1,
      `優先股獲得固定股息和優先償還，類別 A 股獲得餘下的價值，所以組合的升跌對它的影響被放大。`,
      `Preferreds get a fixed dividend and priority; Class A shares get what is left, so portfolio moves are magnified for them.`],
    [`SIFT 規則實施後，哪一類收益信託仍然可以保留信託結構而毋須繳付分派稅？`, `After the SIFT rules took effect, which kind of income trust could keep its trust structure without the distribution tax?`,
      [[`經營業務的商業信託`, `Business trusts`], [`持有油氣資產的能源信託`, `Energy trusts`], [`符合條件的 REIT`, `Qualifying REITs`], [`所有在交易所上市的信託`, `All listed trusts`]], 2,
      `符合條件的 REIT 獲豁免於 SIFT 稅，所以大部分商業和能源信託已轉為公司，而 REIT 仍以信託形式存在。`,
      `Qualifying REITs are exempt from the SIFT tax, so most business and energy trusts became corporations while REITs stayed trusts.`],
    [`投資者提早贖回勞工贊助創業基金（LSVCC）時，一般會：`, `An investor who redeems an LSVCC early generally must:`,
      [[`獲得額外的稅收抵免`, `Receive an extra tax credit`], [`要退還之前獲得的稅收抵免`, `Repay the tax credits received`], [`毋須任何代價`, `Pay nothing at all`], [`把投資轉為 RRSP`, `Convert the investment to an RRSP`]], 1,
      `勞工基金要求投資者持有指定年期（例如八年），提早贖回一般要退還稅收抵免。`,
      `LSVCCs require a minimum holding period, such as eight years; early redemption generally means repaying the credits.`],
    [`一位客戶存入 10 萬元到一份 75% 保證的獨立基金，到期時市值是 6 萬元。他會收到：`, `A client deposited $100,000 in a 75%-guaranteed segregated fund, and at maturity the market value is $60,000. He receives:`,
      [[`6 萬元`, `$60,000`], [`7.5 萬元`, `$75,000`], [`10 萬元`, `$100,000`], [`4.5 萬元`, `$45,000`]], 1,
      `到期時支付市值與保證金額的較高者：保證 = 10 萬 × 75% = 7.5 萬元，高於市值 6 萬元，所以收到 7.5 萬元，保險公司補足 1.5 萬元。`,
      `The payout is the higher of market value and the guarantee: 75% × $100,000 = $75,000 beats $60,000, so he gets $75,000 with the insurer topping up $15,000.`],
    [`以下哪一項是獨立基金相對於互惠基金的優點？`, `Which is an advantage of segregated funds over mutual funds?`,
      [[`MER 一般比互惠基金低`, `Its MER is usually lower than a fund's`], [`只由證券交易商和投資顧問出售`, `Only securities dealers may sell it`], [`款項可直接付給受益人，避過認證`, `Death benefits skip probate for beneficiaries`], [`由 CDIC 全數保障存入的金額`, `Deposits are fully insured by CDIC`]], 2,
      `獨立基金是保險合約，指定受益人可以直接收取款項；但它的 MER 較高，由保險代理人出售，保障機構是 Assuris 而不是 CDIC。`,
      `As insurance contracts, segregated funds pay named beneficiaries directly; but their MERs are higher, they are sold by insurance agents, and Assuris, not CDIC, protects them.`],
    [`如果發行獨立基金的保險公司倒閉，Assuris 保證合約持有人可以保留：`, `If a segregated fund's insurer fails, Assuris guarantees the holder keeps:`,
      [[`全部保證利益，金額不設任何上限`, `The full guaranteed benefit, with no limit at all`], [`10 萬元或 90%，以較高者為準`, `$100,000 or 90%, whichever is higher`], [`最多 6 萬元或保證利益的 85%`, `Up to $60,000 or 85% of the benefit`], [`存入金額的 75%，不論保證水平`, `75% of deposits, whatever the guarantee`]], 1,
      `Assuris 對獨立基金保證的保障是 10 萬元或 90%（以較高者為準），這個水平自 2023 年起實施。`,
      `Assuris protects segregated fund guarantees up to $100,000 or 90%, whichever is higher, a level in place since 2023.`]
  ],
  terms: [
    [`封閉式基金`, `Closed-end fund`, `發行固定數目單位、在交易所按市價買賣的基金，又稱非贖回投資基金。`, `A fund with a fixed number of units traded on an exchange; a non-redeemable investment fund.`],
    [`折讓`, `Discount to NAV`, `封閉式基金市價低於每單位資產淨值的幅度。`, `How far a closed-end fund's price is below NAV per unit.`],
    [`分拆股份公司`, `Split share corporation`, `把一籃子股票的回報分拆為優先股和類別 A 股的公司。`, `A company splitting a stock basket's return into preferred and Class A shares.`],
    [`收益信託`, `Income trust`, `持有產生現金流的業務或資產、並把大部分現金流分派的信託。`, `A trust holding cash-generating businesses or assets and paying out most of the cash.`],
    [`房地產投資信託`, `REIT`, `持有和管理收租物業的信託。`, `A trust owning and managing income-producing property.`],
    [`指定可流通投資實體`, `SIFT`, `須就分派繳稅的上市信託或合夥，REIT 符合條件可獲豁免。`, `A listed trust or partnership taxed on distributions; qualifying REITs are exempt.`],
    [`勞工贊助創業基金`, `LSVCC`, `由工會贊助、投資中小企並提供稅收抵免的基金。`, `A union-sponsored fund investing in small businesses, with tax credits.`],
    [`獨立基金`, `Segregated fund`, `保險公司發行、附有到期和身故保證的個人可變保險合約。`, `An insurer's individual variable insurance contract with maturity and death guarantees.`],
    [`到期保證`, `Maturity guarantee`, `獨立基金合約到期時保證取回存入金額某個百分比的條款。`, `A segregated fund promise to return a set share of deposits at maturity.`],
    [`重設`, `Reset`, `把獨立基金的保證金額鎖定在較高市值的選項。`, `An option locking a segregated fund's guarantee at a higher market value.`],
    [`Assuris`, `Assuris`, `在人壽保險公司倒閉時保障保單持有人的機構。`, `The organization protecting policyholders if a life insurer fails.`]
  ]
});
