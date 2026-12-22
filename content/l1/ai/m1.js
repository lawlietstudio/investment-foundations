/* CFA Level I · Alternative Investments · LM1 — Alternative Investment Features, Methods, and Structures (original content) */
IF.addModule({
  id: 'ai1',
  intro: [
    `另類投資泛指傳統股票、債券和現金以外的投資，例如私人資本、房地產、基建、天然資源、對沖基金和數碼資產。本單元介紹另類投資的共同特點和主要類別，比較直接投資、共同投資和基金投資三種方法，再說明有限合夥架構、管理費、附帶權益和分配次序等常見的投資和報酬結構。`,
    `Alternative investments are investments outside traditional shares, bonds and cash, such as private capital, real estate, infrastructure, natural resources, hedge funds and digital assets. This module covers their common features and main categories, compares direct investment, co-investment and fund investment, then explains common investment and compensation structures: the limited partnership, management fees, carried interest and the distribution waterfall.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`另類投資的特點和類別`, `Features and categories of alternatives`],
      blocks: [
        ['ul', [`<b>需要專門知識</b>：評估一間未上市公司、一幢商業大廈或一個風電場，需要與分析上市股票很不同的技能。`,
                `<b>與傳統資產的相關性較低</b>：可以分散組合的風險，但部分相關性被估值方法低估。`,
                `<b>流動性差</b>：很多另類投資要鎖定多年，買賣困難，交易成本高，投資者會要求流動性溢價。`,
                `<b>透明度和監管較低</b>：多數以私人基金形式出售給合資格投資者，披露較少。`,
                `<b>收費較高</b>：通常同時收取管理費和表現費。`,
                `<b>歷史數據有限</b>：回報數據較短、可能有偏差，風險和回報難以準確量度。`],
               [`<b>Specialised knowledge</b>: valuing a private company, an office tower or a wind farm takes skills very different from analysing listed shares.`,
                `<b>Low correlation with traditional assets</b>: they can diversify a portfolio, though valuation methods understate some of the correlation.`,
                `<b>Illiquidity</b>: many alternatives lock money up for years, are hard to trade and costly to deal in, so investors demand an illiquidity premium.`,
                `<b>Less transparency and regulation</b>: most are sold as private funds to qualified investors, with less disclosure.`,
                `<b>Higher fees</b>: usually both a management fee and a performance fee.`,
                `<b>Limited data</b>: return histories are short and may be biased, making risk and return hard to measure.`]],
        ['tbl', {
          head: [[`類別`, `Category`], [`例子`, `Examples`]],
          rows: [
            [[`私人資本`, `Private capital`], [`私募股權（槓桿收購、創業投資、成長股權）、私人債務（直接貸款、夾層債務、不良債務）`, `Private equity (buyouts, venture capital, growth equity) and private debt (direct lending, mezzanine, distressed debt)`]],
            [[`房地產`, `Real estate`], [`住宅、辦公樓、商場、物流倉庫；直接持有、私人基金或 REIT`, `Homes, offices, malls, logistics warehouses; held directly, through private funds or REITs`]],
            [[`基建`, `Infrastructure`], [`收費道路、機場、港口、輸電網、通訊塔、醫院和學校`, `Toll roads, airports, ports, power grids, telecom towers, hospitals and schools`]],
            [[`天然資源`, `Natural resources`], [`商品、農地、林地和未開發土地`, `Commodities, farmland, timberland and raw land`]],
            [[`對沖基金`, `Hedge funds`], [`股票對沖、事件驅動、相對價值和宏觀策略`, `Equity hedge, event-driven, relative value and macro strategies`]],
            [[`數碼資產`, `Digital assets`], [`加密貨幣、穩定幣和代幣化資產`, `Cryptocurrencies, stablecoins and tokenised assets`]]
          ]
        }],
        ['ca', `加拿大的大型退休基金（例如加拿大退休金計劃投資委員會和安大略省教師退休金計劃）以「加拿大模式」聞名：以內部團隊直接投資私募股權、基建和房地產，另類投資佔資產的比例很高。這種做法令它們可以減少外部管理費，但需要龐大的專業團隊和管治架構。`,
               `Canada's large pension funds, such as CPP Investments and the Ontario Teachers' Pension Plan, are known for the "Canadian model": in-house teams invest directly in private equity, infrastructure and real estate, and alternatives make up a large share of their assets. The approach cuts external management fees but needs large specialist teams and strong governance.`],
        ['key', `另類投資需要專門知識，與傳統資產相關性較低，但流動性差、透明度低、收費高、數據有限。主要類別包括私人資本、房地產、基建、天然資源、對沖基金和數碼資產。`,
                `Alternatives need specialised knowledge and have low correlation with traditional assets, but are illiquid, opaque, expensive and data-poor. The main categories are private capital, real estate, infrastructure, natural resources, hedge funds and digital assets.`]
      ]
    },
    {
      id: 'l2',
      title: [`直接投資、共同投資和基金投資`, `Direct investment, co-investment and fund investment`],
      blocks: [
        ['tbl', {
          head: [[`方法`, `Method`], [`做法`, `How it works`], [`好處`, `Advantages`], [`缺點`, `Drawbacks`]],
          rows: [
            [[`基金投資`, `Fund investment`], [`作為有限合夥人投資於由普通合夥人管理的基金`, `Invest as a limited partner in a fund run by a general partner`], [`取得專業管理和分散投資；所需專業知識最少`, `Professional management and diversification; needs the least expertise`], [`費用高、控制權少、投資時不知道將來買甚麼（盲池）`, `High fees, little control, a blind pool of future investments`]],
            [[`共同投資`, `Co-investment`], [`在基金投資之外，與基金一同直接投資於某宗交易`, `Invest directly in a specific deal alongside the fund`], [`費用較低或沒有，可以加大看好交易的投資`, `Lower or no fees, and more exposure to favoured deals`], [`要有能力評估交易；可能被分配到較差的交易（逆向選擇）`, `Needs deal-assessment skills; risk of being offered weaker deals (adverse selection)`]],
            [[`直接投資`, `Direct investment`], [`投資者自行收購和管理資產`, `The investor buys and manages assets itself`], [`完全控制、沒有外部管理費`, `Full control and no external management fees`], [`需要龐大的內部團隊和資本，持倉較集中`, `Needs large in-house teams and capital; holdings are more concentrated`]]
          ]
        }],
        ['p', `大部分投資者從基金投資開始；隨着規模和專業能力增加，部分機構會加入共同投資以降低整體費用，最大型的機構才會大量直接投資。三種方法並不互相排斥，很多退休基金同時使用。`,
              `Most investors start with fund investment; as their size and expertise grow, some add co-investments to cut their overall fees, and only the largest institutions invest directly on a large scale. The three are not mutually exclusive, and many pension funds use all three.`],
        ['w', 'sort', {
          title: [`這屬於哪一種投資方法？`, `Which method is this?`],
          cats: [[`基金投資`, `Fund investment`], [`共同投資`, `Co-investment`], [`直接投資`, `Direct investment`]],
          items: [
            { t: [`捐贈基金承諾向一隻私募股權基金投入 5,000 萬元`, `An endowment commits $50 million to a private equity fund`], c: 0, x: [`作為有限合夥人投資於基金。`, `It invests as a limited partner in a fund.`] },
            { t: [`退休基金與其投資的基金一同入股一間被收購的公司，不付管理費`, `A pension fund invests fee-free alongside its fund in a buyout target`], c: 1, x: [`與基金一同投資於指定交易。`, `It invests in a specific deal alongside the fund.`] },
            { t: [`退休基金的內部團隊收購一個港口的控制性權益`, `A pension fund's in-house team buys a controlling stake in a port`], c: 2, x: [`由投資者自行收購和管理。`, `The investor buys and manages it itself.`] }
          ]
        }],
        ['key', `基金投資最容易參與，但費用高、控制權少；共同投資與基金一同投資指定交易，費用較低但要有評估能力並面對逆向選擇；直接投資控制權最大、沒有外部費用，但需要龐大的團隊和資本，持倉亦較集中。`,
                `Fund investment is the easiest way in but is costly and gives little control; co-investment backs specific deals alongside a fund at lower fees but needs assessment skills and faces adverse selection; direct investment gives the most control and no external fees but needs large teams and capital and is more concentrated.`]
      ]
    },
    {
      id: 'l3',
      title: [`投資和報酬結構`, `Investment and compensation structures`],
      blocks: [
        ['p', `私人資本和不少另類投資基金採用有限合夥（limited partnership）架構。普通合夥人（general partner，GP）負責管理基金和投資決定，承擔無限責任；有限合夥人（limited partners，LP）提供大部分資金，不參與日常管理，責任以投資額為限。雙方的權利和責任載於有限合夥協議（LPA），個別投資者可能另有附函（side letter）列明特別條款。`,
              `Private capital and many other alternative funds use a limited partnership. The general partner (GP) runs the fund and makes investment decisions, with unlimited liability; the limited partners (LPs) supply most of the money, take no part in day-to-day management and are liable only up to their investment. Rights and duties are set out in the limited partnership agreement (LPA), and individual investors may have side letters with special terms.`],
        ['p', `有限合夥人先作出資本承諾（commitment），基金在投資期內有交易時才向他們催繳資本（capital call）。私募股權基金一般為期約十年，首幾年是投資期，之後逐步出售投資並分派所得。`,
              `LPs first make a capital commitment, and the fund calls the capital as deals arise during the investment period. A private equity fund typically lasts about ten years: the first few years are the investment period, after which investments are sold and the proceeds distributed.`],
        ['ul', [`<b>管理費</b>：通常每年 1.5% 至 2%，投資期內按承諾資本計算，之後多按已投資資本或資產淨值計算。`,
                `<b>附帶權益</b>（carried interest，表現費）：普通合夥人分得的利潤份額，常見為 20%。`,
                `<b>門檻回報</b>（hurdle rate，又稱優先回報）：有限合夥人先要得到的最低回報，例如每年 8%，之後普通合夥人才分得附帶權益。`,
                `<b>追補條款</b>（catch-up）：超過門檻後，普通合夥人先取得全部或大部分分派，直至其所得達到總利潤的約定比例。`,
                `<b>高水位</b>（high-water mark）：對沖基金常用；基金價值要先回升至之前的最高水平，才再收取表現費。`,
                `<b>回撥條款</b>（clawback）：如果普通合夥人早期多收了附帶權益，基金結束時要退回。`],
               [`<b>Management fee</b>: usually 1.5% to 2% a year, on committed capital during the investment period and usually on invested capital or NAV after that.`,
                `<b>Carried interest</b> (performance fee): the GP's share of profits, commonly 20%.`,
                `<b>Hurdle rate</b> (preferred return): the minimum return LPs must receive first, such as 8% a year, before the GP earns carry.`,
                `<b>Catch-up</b>: above the hurdle, the GP takes all or most of the distributions until it has its agreed share of total profit.`,
                `<b>High-water mark</b>: common for hedge funds; the fund must regain its previous peak before charging performance fees again.`,
                `<b>Clawback</b>: if the GP was overpaid carry early on, it must return the excess when the fund winds up.`]],
        ['p', `分配次序（distribution waterfall）決定收益怎樣在有限合夥人和普通合夥人之間分配。全基金（歐式）分配要先把整個基金的投入資本和優先回報全數付給有限合夥人，普通合夥人才分得附帶權益，對有限合夥人較有利；逐宗交易（美式）分配則每完成一宗交易就可以計算附帶權益，普通合夥人較早收錢，因此通常配合回撥條款。`,
              `The distribution waterfall decides how proceeds are split between LPs and the GP. A whole-of-fund (European) waterfall pays LPs all their contributed capital and preferred return across the whole fund before the GP earns any carry, which favours LPs; a deal-by-deal (American) waterfall lets carry be earned on each deal as it is realised, so the GP is paid sooner, which is why it usually comes with a clawback.`],
        ['ex', `例子：全基金分配次序`, `Example: a whole-of-fund waterfall`,
              `有限合夥人投入 100，五年後基金合共分派 180，優先回報每年 8%（複利），附帶權益 20%，設有 100% 追補。第一層：退還資本 100。第二層：優先回報 100 × (1.08⁵ − 1) = 46.93。第三層：普通合夥人追補 46.93 × 20 ÷ 80 = 11.73，令其所得等於至此利潤的 20%。第四層：餘下 21.34 按 80/20 分配，有限合夥人 17.07，普通合夥人 4.27。結果有限合夥人共得 164.00，普通合夥人 16.00，正好是 80 利潤的 20%。如果沒有追補，普通合夥人只分得超出優先回報部分的 20%，即 6.61。`,
              `LPs put in 100 and the fund distributes 180 in total after five years, with an 8% compound preferred return, 20% carry and a 100% catch-up. Tier one: return of capital, 100. Tier two: preferred return, 100 × (1.08⁵ − 1) = 46.93. Tier three: GP catch-up of 46.93 × 20 ÷ 80 = 11.73, bringing the GP to 20% of profit so far. Tier four: the remaining 21.34 split 80/20, 17.07 to LPs and 4.27 to the GP. LPs end up with 164.00 and the GP with 16.00, exactly 20% of the 80 profit. Without a catch-up, the GP would get only 20% of the profit above the preferred return, 6.61.`],
        ['w', 'waterfall', {}],
        ['key', `有限合夥架構中，普通合夥人管理基金，有限合夥人提供資金並承擔有限責任；資本先承諾，再按需要催繳。報酬包括管理費和附帶權益，並以門檻回報、追補、高水位和回撥等條款調整。全基金分配對有限合夥人較有利，逐宗交易分配令普通合夥人較早分得附帶權益。`,
                `In a limited partnership the GP manages the fund and the LPs provide capital with limited liability; capital is committed first and called as needed. Compensation combines a management fee and carried interest, shaped by hurdles, catch-ups, high-water marks and clawbacks. Whole-of-fund waterfalls favour LPs; deal-by-deal waterfalls pay the GP carry sooner.`]
      ]
    }
  ],
  quiz: [
    [`以下哪一項是另類投資的典型特點？`, `Which of these is typical of alternative investments?`,
      [[`流動性高、收費低`, `High liquidity and low fees`], [`流動性差、收費較高`, `Illiquidity and higher fees`], [`監管嚴格、披露詳盡`, `Strict rules and full disclosure`]], 1,
      `投資者因此要求流動性溢價。`, `Investors therefore demand an illiquidity premium.`],
    [`以下哪一項屬於私人資本？`, `Which of these is private capital?`,
      [[`直接貸款基金`, `A direct lending fund`], [`上市 REIT`, `A listed REIT`], [`政府債券基金`, `A government bond fund`]], 0,
      `私人債務是私人資本的一部分。`, `Private debt is part of private capital.`],
    [`與基金投資比較，共同投資的主要好處是甚麼？`, `What is the main advantage of co-investment over fund investment?`,
      [[`毋須任何專業知識`, `It needs no expertise at all`], [`投資分散得更廣`, `It is more diversified`], [`費用較低或沒有`, `Lower or no fees`]], 2,
      `但要有能力評估交易，並可能面對逆向選擇。`, `It needs assessment skills and may face adverse selection.`],
    [`在有限合夥架構中，承擔無限責任並管理基金的是哪一方？`, `In a limited partnership, who manages the fund and has unlimited liability?`,
      [[`普通合夥人`, `The general partner`], [`有限合夥人`, `The limited partners`], [`託管銀行`, `The custodian bank`]], 0,
      `有限合夥人的責任以投資額為限。`, `LPs are liable only up to their investment.`],
    [`附帶權益是甚麼？`, `What is carried interest?`,
      [[`有限合夥人的優先回報`, `The LPs' preferred return`], [`普通合夥人分得的利潤份額`, `The GP's share of profits`], [`按承諾資本收取的管理費`, `A fee on committed capital`]], 1,
      `常見為利潤的 20%。`, `It is commonly 20% of profits.`],
    [`投入 100，總分派 150，優先回報累計 46.93，附帶權益 20%，有 100% 追補。普通合夥人分得多少？`, `With 100 invested, 150 distributed, a cumulative preferred return of 46.93, 20% carry and a 100% catch-up, how much does the GP receive?`,
      [[`10.00`, `10.00`], [`0.61`, `0.61`], [`3.07`, `3.07`]], 2,
      `退還資本和優先回報後只剩 3.07，全部用於追補（未達 11.73 的上限）。`, `After capital and the preferred return only 3.07 is left, all of it catch-up (below the 11.73 limit).`],
    [`全基金（歐式）分配與逐宗交易（美式）分配相比，對誰較有利？`, `Compared with a deal-by-deal waterfall, whom does a whole-of-fund waterfall favour?`,
      [[`有限合夥人`, `The limited partners`], [`普通合夥人`, `The general partner`], [`兩者沒有分別`, `Neither side`]], 0,
      `普通合夥人要等整個基金的資本和優先回報付清才分得附帶權益。`, `The GP earns carry only after the whole fund's capital and preferred return are paid.`],
    [`回撥條款的作用是甚麼？`, `What does a clawback provision do?`,
      [[`令有限合夥人可以提早贖回`, `Lets LPs redeem early`], [`要求普通合夥人退回多收的附帶權益`, `Makes the GP return excess carry`], [`提高管理費`, `Raises the management fee`]], 1,
      `多見於逐宗交易分配。`, `It is common with deal-by-deal waterfalls.`]
  ],
  terms: [
    [`另類投資`, `Alternative investment`, `傳統股票、債券和現金以外的投資。`, `An investment outside traditional shares, bonds and cash.`],
    [`流動性溢價`, `Illiquidity premium`, `投資者為持有難以買賣的資產而要求的額外回報。`, `Extra return demanded for holding hard-to-trade assets.`],
    [`共同投資`, `Co-investment`, `與基金一同直接投資於指定交易。`, `Investing directly in a deal alongside a fund.`],
    [`普通合夥人`, `General partner (GP)`, `管理基金並承擔無限責任的一方。`, `The party running the fund, with unlimited liability.`],
    [`有限合夥人`, `Limited partner (LP)`, `提供資金、責任以投資額為限的投資者。`, `An investor providing capital, liable only up to its investment.`],
    [`有限合夥協議`, `Limited partnership agreement (LPA)`, `列明普通合夥人和有限合夥人權責的合約。`, `The contract setting out GP and LP rights and duties.`],
    [`資本承諾`, `Capital commitment`, `有限合夥人承諾投入基金的總金額。`, `The total an LP pledges to a fund.`],
    [`資本催繳`, `Capital call`, `基金要求有限合夥人按承諾注資。`, `A fund's request for LPs to pay in committed capital.`],
    [`附帶權益`, `Carried interest`, `普通合夥人分得的基金利潤份額。`, `The GP's share of the fund's profits.`],
    [`門檻回報`, `Hurdle rate`, `普通合夥人分得表現費前有限合夥人要得到的最低回報。`, `The minimum LP return before the GP earns performance fees.`],
    [`追補條款`, `Catch-up`, `超過門檻後普通合夥人優先取得分派，直至達到約定比例。`, `Above the hurdle, the GP takes distributions until it reaches its share.`],
    [`高水位`, `High-water mark`, `基金價值要超過之前最高位才再收表現費。`, `Performance fees resume only above the previous peak value.`],
    [`回撥條款`, `Clawback`, `要求普通合夥人退回多收的附帶權益。`, `A provision making the GP return excess carry.`],
    [`分配次序`, `Distribution waterfall`, `基金收益在有限合夥人和普通合夥人之間分配的次序。`, `The order in which proceeds are split between LPs and the GP.`]
  ]
});
