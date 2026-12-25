/* CSC · Section 7 · Chapter 18 — Mutual funds: types and features (original content) */
IF.addModule({
  id: 'ch18',
  intro: [
    `互惠基金的種類很多，由幾乎沒有波動的貨幣市場基金，到集中投資單一行業或新興市場的股票基金都有。本章按風險和回報介紹主要的基金種類，然後介紹指數基金、目標日期基金和組合基金等較新的產品，最後講解基金分派的稅務和怎樣評估基金的表現。`,
    `Mutual funds range from money market funds that barely move to equity funds concentrated in one sector or in emerging markets. This chapter introduces the main fund types by risk and return, then newer products such as index, target-date and fund-of-funds products, and ends with the tax treatment of distributions and how to evaluate fund performance.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`按風險和回報分類的基金`, `Funds by risk and return`],
      blocks: [
        ['tbl', {
          head: [[`基金種類`, `Fund type`], [`主要投資`, `Main holdings`], [`目標和風險`, `Aim and risk`]],
          rows: [
            [[`貨幣市場基金`, `Money market funds`], [`國庫券、商業票據、銀行承兌匯票等短期高質素債務`, `T-bills, commercial paper, bankers' acceptances and other short-term, high-quality debt`], [`保本和流動性，回報最低；NAVPS 一般維持在 10 元，但不受 CDIC 保障`, `Safety and liquidity with the lowest return; NAVPS usually held at $10, but not CDIC-insured`]],
            [[`定息基金`, `Fixed income funds`], [`政府和公司債券、按揭、高收益債券、環球債券`, `Government and corporate bonds, mortgages, high-yield and global bonds`], [`利息收入，受利率和信貸風險影響`, `Interest income, exposed to rate and credit risk`]],
            [[`平衡基金`, `Balanced funds`], [`股票、債券和現金的組合，比例相對固定`, `A mix of shares, bonds and cash in fairly set proportions`], [`收入加增長，風險中等`, `Income plus growth, with moderate risk`]],
            [[`資產配置基金`, `Asset allocation funds`], [`與平衡基金相似，但經理可以按市況大幅調整比例`, `Like balanced funds, but the manager can shift the mix widely`], [`視乎經理的判斷`, `Depends on the manager's calls`]],
            [[`股息和收益基金`, `Dividend and income funds`], [`派息的普通股、優先股、REIT`, `Dividend-paying common and preferred shares, REITs`], [`股息收入加部分增長`, `Dividend income with some growth`]],
            [[`股票基金`, `Equity funds`], [`加拿大、美國或環球股票；可分大型、中小型、價值或增長型`, `Canadian, US or global shares; large or small cap, value or growth`], [`長期增長，波動較大`, `Long-term growth, with more volatility`]],
            [[`專門和行業基金`, `Specialty and sector funds`], [`單一行業（例如科技、資源）、地區或新興市場`, `One sector (such as technology or resources), region or emerging markets`], [`可能有高回報，但集中、風險最高`, `Potentially high returns, but concentrated and riskiest`]]
          ]
        }],
        ['w', 'sort', {
          title: [`按風險由低至高排列`, `Rank by risk, low to high`],
          cats: [[`低`, `Low`], [`低至中`, `Low to medium`], [`中`, `Medium`], [`高`, `High`]],
          items: [
            { t: [`加元貨幣市場基金`, `Canadian money market fund`], c: 0, x: [`短期高質素債務，價格波動最小。`, `Short-term, high-quality debt: the least price movement.`] },
            { t: [`加拿大短期債券基金`, `Canadian short-term bond fund`], c: 1, x: [`年期短，利率風險較低，但價格仍會變動。`, `Short terms mean less rate risk, though prices still move.`] },
            { t: [`環球平衡基金`, `Global balanced fund`], c: 2, x: [`股票和債券各佔一部分，波動中等。`, `Part shares, part bonds: moderate volatility.`] },
            { t: [`新興市場股票基金`, `Emerging markets equity fund`], c: 3, x: [`集中於新興市場股票，還有外匯和政治風險。`, `Concentrated in emerging-market shares, plus currency and political risk.`] },
            { t: [`加拿大股息基金`, `Canadian dividend fund`], c: 2, x: [`主要是派息的大型股票，波動一般低於增長型股票基金。`, `Mainly large dividend payers, usually less volatile than growth equity funds.`] }
          ]
        }],
        ['key', `「基金的名稱」不足以判斷風險：一隻「平衡基金」的股票比例可以是 40%，也可以是 70%。挑選基金時，要閱讀基金概覽中的投資組合、十大持股和風險評級，並與客戶的風險狀況配合。`,
                `A fund's name is not enough to judge its risk: a "balanced" fund could hold 40% or 70% in shares. When choosing funds, read the holdings, top ten positions and risk rating in Fund Facts and match them to the client's risk profile.`]
      ]
    },
    {
      id: 'l2',
      title: [`指數基金、目標日期基金和其他產品`, `Index, target-date and other fund products`],
      blocks: [
        ['ul', [`<b>指數基金</b>：複製某個指數（例如 S&amp;P/TSX 綜合指數）的組成，收費一般遠低於主動式基金。它的回報大致等於指數回報減費用。`,
                `<b>目標日期基金</b>：為在某個年份（例如 2055 年）退休的投資者而設，資產配置會隨目標日期接近而逐步由股票轉向債券（稱為「下滑路徑」glide path）。`,
                `<b>組合基金</b>（fund of funds）和<b>投資組合方案</b>：投資於多隻基金或 ETF，提供一站式的分散投資，但可能有多一層收費。`,
                `<b>負責任投資和 ESG 基金</b>：在選股時考慮環境、社會和管治因素，例如剔除某些行業或偏重表現較好的公司；要細看基金實際的方法，以免只是名稱上的「綠色」。`,
                `<b>另類互惠基金</b>：可以使用較高的槓桿、沽空和衍生工具，第 20 章再詳細介紹。`],
               [`<b>Index funds</b> replicate an index such as the S&amp;P/TSX Composite at fees usually far below active funds, earning roughly the index return less costs.`,
                `<b>Target-date funds</b> are built for investors retiring in a given year, such as 2055; the mix shifts from shares toward bonds as the date nears (the "glide path").`,
                `<b>Funds of funds</b> and <b>portfolio solutions</b> invest in several funds or ETFs for one-stop diversification, possibly with an extra layer of fees.`,
                `<b>Responsible investing and ESG funds</b> consider environmental, social and governance factors when choosing holdings, such as screening out industries or favouring better performers; check the actual method to avoid funds that are "green" in name only.`,
                `<b>Alternative mutual funds</b> may use more leverage, short selling and derivatives; Chapter 20 covers them.`]],
        ['h3', `主動式還是被動式？`, `Active or passive?`],
        ['p', `主動式基金嘗試透過選股和時機跑贏基準，被動式的指數基金只求貼近基準。主動式基金扣除較高的費用後，長期跑輸基準的情況相當普遍；但在某些效率較低的市場（例如小型股或部分債券市場），有能力的經理可能較有機會增值。要留意「<b>暗中指數化</b>」（closet indexing）：基金收取主動式的費用，持股卻與指數差不多。`,
              `Active funds try to beat their benchmark through security selection and timing; passive index funds simply track it. After their higher fees, many active funds trail their benchmarks over long periods, though skilled managers may add value in less efficient markets such as small caps or parts of the bond market. Watch out for <b>closet indexing</b>: charging active fees while holding something close to the index.`],
        ['ex', `例子：目標日期基金的下滑路徑`, `Example: a target-date glide path`,
              `一隻「2055 目標日期基金」在 2026 年可能持有約 90% 股票和 10% 債券；到 2045 年左右降至約 60% 股票；到 2055 年約 35% 股票、65% 債券和現金，之後保持穩定或繼續慢慢調整。不同公司的下滑路徑可以相差很遠，投資者要了解目標年份時的股票比例。（數字只作說明。）`,
              `A "2055 target-date fund" might hold about 90% shares and 10% bonds in 2026, about 60% shares by around 2045, and about 35% shares with 65% bonds and cash by 2055, then hold steady or keep adjusting slowly. Glide paths differ widely between companies, so investors should know how much is in shares at the target date. (Figures illustrative.)`]
      ]
    },
    {
      id: 'l3',
      title: [`分派的稅務和評估基金表現`, `Taxing distributions and evaluating funds`],
      blocks: [
        ['p', `在非登記戶口中，互惠基金信託把收入和已實現的資本增值分派給單位持有人，並發出 T3 稅單（互惠基金公司發出 T5）。不同種類的分派有不同的稅務處理：`,
              `In a non-registered account, a mutual fund trust distributes its income and realized capital gains to unitholders and issues T3 slips (mutual fund corporations issue T5s). Each kind of distribution is taxed differently:`],
        ['ul', [`<b>利息和外國收入</b>：全數按邊際稅率課稅。`,
                `<b>加拿大公司的股息</b>：可以享有股息總額計算和股息稅收抵免，稅率較低。`,
                `<b>資本增值</b>：一般只有一半計入應課稅收入。`,
                `<b>資本返還</b>（return of capital）：當時毋須課稅，但會減少投資的調整成本基礎（ACB），日後出售時資本增值會較大。`],
               [`<b>Interest and foreign income</b>: fully taxed at the marginal rate.`,
                `<b>Dividends from Canadian corporations</b>: eligible for the gross-up and dividend tax credit, at a lower effective rate.`,
                `<b>Capital gains</b>: generally only half is taxable.`,
                `<b>Return of capital</b>: not taxed when paid, but it reduces the adjusted cost base (ACB), so the eventual capital gain is larger.`]],
        ['p', `分派會令 NAVPS 下跌相同的金額，所以收到分派並沒有令投資者變得更富有。在年底大額分派前買入非登記戶口的基金，可能要為自己還未賺到的盈利繳稅，俗稱「<b>買入稅單</b>」。大部分投資者選擇把分派再投資，這些再投資的金額要加入 ACB。`,
              `A distribution lowers NAVPS by the same amount, so receiving one does not make the investor richer. Buying a fund in a non-registered account just before a large year-end distribution can mean paying tax on gains you did not earn, known as "<b>buying a tax bill</b>". Most investors reinvest distributions, and the reinvested amounts are added to the ACB.`],
        ['w', 'acb', { title: [`調整成本基礎和贖回時的資本增值`, `Adjusted cost base and the gain on a redemption`], u1: 1000, p1: 10, u2: 500, p2: 12, dist: 600, rnav: 12, ru: 800, rp: 13 }],
        ['h3', `評估基金的表現`, `Evaluating fund performance`],
        ['ul', [`<b>與合適的基準比較</b>：例如加拿大股票基金與 S&amp;P/TSX 綜合指數比較，並看相同類別的同業平均。`,
                `<b>看較長的期間</b>：一年、三年、五年和十年的年化回報，以及在升市和跌市中的表現。`,
                `<b>考慮風險</b>：基金的標準差、最大跌幅和經風險調整的回報，例如夏普比率。`,
                `<b>留意費用和經理的穩定性</b>：MER 的高低、經理有沒有更換，以及基金的規模變化。`],
               [`<b>Compare with the right benchmark</b>, such as the S&amp;P/TSX Composite for a Canadian equity fund, and with the average of peers in the same category.`,
                `<b>Look at longer periods</b>: one-, three-, five- and ten-year annualized returns, and behaviour in rising and falling markets.`,
                `<b>Allow for risk</b>: standard deviation, maximum drawdown and risk-adjusted measures such as the Sharpe ratio.`,
                `<b>Watch costs and continuity</b>: the level of the MER, any change of manager, and changes in the fund's size.`]],
        ['warn', `過往表現不保證將來的回報。某一年的「冠軍基金」往往只是押中了當年表現最好的行業或風格，第二年未必能延續。基金公司的銷售傳訊必須按 NI 81-102 的標準方式列出表現數字，不可以只挑選有利的期間。`,
                 `Past performance does not guarantee future returns. A year's "top fund" has often just bet on that year's best sector or style and may not repeat. Under NI 81-102, sales communications must show performance in a standard way rather than picking flattering periods.`]
      ]
    }
  ],
  quiz: [
    [`以下哪一種基金的風險和預期回報最低？`, `Which type of fund has the lowest risk and expected return?`,
      [[`平衡基金`, `A balanced fund`], [`貨幣市場基金`, `A money market fund`], [`股息基金`, `A dividend fund`], [`行業基金`, `A sector fund`]], 1,
      `貨幣市場基金只投資短期高質素債務，風險和回報都最低；但它不受 CDIC 保障。`,
      `Money market funds hold only short-term, high-quality debt and have the lowest risk and return, though they are not CDIC-insured.`],
    [`平衡基金與資產配置基金的主要分別是：`, `The main difference between a balanced fund and an asset allocation fund is that:`,
      [[`平衡基金只可以投資於股票`, `A balanced fund may hold only shares, never bonds`], [`資產配置基金可大幅調整股債比例`, `An asset allocation fund can shift its mix widely`], [`資產配置基金只可以投資於債券`, `An asset allocation fund may hold only bonds`], [`平衡基金按規定不可以持有現金`, `A balanced fund is barred from holding any cash`]], 1,
      `兩者都持有股票、債券和現金；平衡基金的比例較固定，資產配置基金的經理可以按市況大幅調整。`,
      `Both hold shares, bonds and cash; a balanced fund keeps a fairly set mix, while an asset allocation manager can change it widely.`],
    [`目標日期基金的「下滑路徑」是指：`, `A target-date fund's "glide path" describes:`,
      [[`基金的收費隨時間逐年下降`, `Fees that fall a little every year`], [`日期接近時逐步減股票、增債券`, `Moving from shares to bonds over time`], [`基金的資產淨值必然逐年上升`, `A NAV that is bound to rise each year`], [`經理逐步改為投資單一行業`, `A gradual move into a single sector`]], 1,
      `下滑路徑描述資產配置隨時間的變化：距離目標年份越近，股票比例越低，以減少臨近退休時大跌的風險。`,
      `The glide path is how the mix changes over time: less in shares as the target year approaches, to reduce the risk of a big fall near retirement.`],
    [`一隻基金收取主動式的費用，但持股與基準指數十分接近。這稱為：`, `A fund charges active fees but holds almost the same as its benchmark. This is called:`,
      [[`風格漂移`, `Style drift`], [`暗中指數化`, `Closet indexing`], [`平均成本法`, `Dollar-cost averaging`], [`行業輪動`, `Sector rotation`]], 1,
      `暗中指數化令投資者付出主動式的費用，卻只得到接近指數、再扣除較高費用的回報。`,
      `Closet indexing means paying active fees for roughly index returns, less the higher costs.`],
    [`在非登記戶口中，以下哪一種基金分派當時毋須課稅，但會減少調整成本基礎？`, `In a non-registered account, which kind of fund distribution is not taxed when paid but reduces the adjusted cost base?`,
      [[`利息收入`, `Interest income`], [`加拿大股息`, `Canadian dividends`], [`資本增值`, `Capital gains`], [`資本返還`, `Return of capital`]], 3,
      `資本返還是退還投資者自己的資金，當時毋須課稅，但會減少 ACB，令日後出售時的資本增值較大。`,
      `Return of capital gives back the investor's own money: untaxed when paid, but it lowers the ACB and increases the later capital gain.`],
    [`一隻基金在 12 月派發每單位 1.50 元的資本增值分派。派息後它的 NAVPS 會：`, `A fund pays a $1.50-per-unit capital gains distribution in December. Its NAVPS will:`,
      [[`上升 1.50 元`, `Rise by $1.50`], [`下跌約 1.50 元`, `Fall by about $1.50`], [`保持不變`, `Stay the same`], [`下跌 0.75 元`, `Fall by $0.75`]], 1,
      `分派是把基金的資產付給單位持有人，所以 NAVPS 會下跌相同的金額。投資者的總值不變，但在非登記戶口要為分派繳稅。`,
      `A distribution pays fund assets out to unitholders, so NAVPS drops by the same amount; total value is unchanged, but in a non-registered account the distribution is taxed.`],
    [`投資者以每單位 10 元買入 1,000 個單位，再把 500 元分派以每單位 12.50 元再投資。他的每單位 ACB 是多少？`, `An investor buys 1,000 units at $10 and reinvests a $500 distribution at $12.50 a unit. What is his ACB per unit?`,
      [[`約 10.10 元`, `About $10.10`], [`約 10.58 元`, `About $10.58`], [`約 9.62 元`, `About $9.62`], [`約 12.50 元`, `About $12.50`]], 0,
      `再投資買入 500 ÷ 12.50 = 40 個單位；總 ACB = 10,000 + 500 = 10,500 元；每單位 ACB = 10,500 ÷ 1,040 ≈ 10.10 元。`,
      `Reinvestment buys 500 ÷ 12.50 = 40 units; total ACB = 10,000 + 500 = $10,500; per unit = 10,500 ÷ 1,040 ≈ $10.10.`],
    [`評估一隻加拿大股票基金的表現，以下哪一種做法最合適？`, `What is the best way to evaluate a Canadian equity fund's performance?`,
      [[`只看最近一年的回報是否在同類中最高`, `See only whether last year's return topped its peers`], [`與指數和同類比較多個期間的回報和風險`, `Compare several periods of return and risk with the index and peers`], [`與貨幣市場基金在同期的回報比較`, `Compare it with a money market fund's return`], [`只看基金的資產規模和受歡迎程度`, `Look only at the fund's size and popularity`]], 1,
      `基準要與基金的投資範圍相符，並要看較長的期間和風險；只看一年或與不相干的基金比較都會誤導。`,
      `The benchmark should match the fund's universe, and longer periods and risk should be considered; one year or an unrelated comparison misleads.`]
  ],
  terms: [
    [`貨幣市場基金`, `Money market fund`, `投資短期高質素債務、以保本和流動性為目標的基金。`, `A fund holding short-term, high-quality debt, aiming for safety and liquidity.`],
    [`平衡基金`, `Balanced fund`, `以相對固定的比例持有股票、債券和現金的基金。`, `A fund holding shares, bonds and cash in fairly set proportions.`],
    [`資產配置基金`, `Asset allocation fund`, `經理可以按市況大幅調整資產比例的基金。`, `A fund whose manager can shift the asset mix widely.`],
    [`行業基金`, `Sector fund`, `集中投資單一行業的基金。`, `A fund concentrated in one industry.`],
    [`指數基金`, `Index fund`, `複製某個指數組成的低成本基金。`, `A low-cost fund that replicates an index.`],
    [`目標日期基金`, `Target-date fund`, `資產配置隨目標退休年份接近而變得保守的基金。`, `A fund whose mix grows more conservative as its target retirement year nears.`],
    [`下滑路徑`, `Glide path`, `目標日期基金隨時間調整股債比例的路徑。`, `The schedule by which a target-date fund shifts from shares to bonds.`],
    [`組合基金`, `Fund of funds`, `投資於其他基金的基金。`, `A fund that invests in other funds.`],
    [`暗中指數化`, `Closet indexing`, `收取主動式費用但持股接近指數的做法。`, `Charging active fees while holding close to the index.`],
    [`資本返還`, `Return of capital`, `退還投資者資金的分派，會減少調整成本基礎。`, `A distribution returning investors' own money, which lowers the ACB.`],
    [`調整成本基礎`, `Adjusted cost base (ACB)`, `計算資本增值時使用的投資成本，包括再投資的分派。`, `The cost used to compute capital gains, including reinvested distributions.`],
    [`買入稅單`, `Buying a tax bill`, `在大額分派前買入非登記基金，要為未賺到的盈利繳稅。`, `Buying a fund in a taxable account just before a big distribution.`]
  ]
});
