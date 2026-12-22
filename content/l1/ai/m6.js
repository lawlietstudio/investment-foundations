/* CFA Level I · Alternative Investments · LM6 — Hedge Funds (original content) */
IF.addModule({
  id: 'ai6',
  intro: [
    `對沖基金是投資限制很少的私人基金，可以沽空、使用槓桿和衍生工具，追求不論市況都有正回報。本單元比較對沖基金與其他資產類別的特點，介紹投資對沖基金的形式和工具，再分析主要策略的回報來源、風險和分散效益。`,
    `Hedge funds are private funds with few investment restrictions: they can short, use leverage and derivatives, and aim for positive returns whatever the market does. This module contrasts hedge funds with other asset classes, covers the forms and vehicles for investing in them, and analyses the sources of return, risks and diversification benefits of the main strategies.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`對沖基金的特點`, `Features of hedge funds`],
      blocks: [
        ['tbl', {
          head: [[`方面`, `Aspect`], [`對沖基金`, `Hedge funds`], [`傳統互惠基金`, `Traditional mutual funds`]],
          rows: [
            [[`投資限制`, `Investment limits`], [`很少：可以沽空、槓桿、使用衍生工具、集中持倉`, `Few: shorting, leverage, derivatives and concentrated positions are allowed`], [`嚴格：主要只能做好倉，槓桿有限`, `Strict: mainly long-only, with limited leverage`]],
            [[`目標`, `Objective`], [`絕對回報，不論市況都希望賺錢`, `Absolute return, aiming to make money in any market`], [`相對回報，跑贏基準指數`, `Relative return, beating a benchmark`]],
            [[`投資者`, `Investors`], [`合資格的機構和富裕投資者`, `Qualified institutions and wealthy investors`], [`公眾投資者`, `The general public`]],
            [[`收費`, `Fees`], [`管理費加表現費，傳統為 2/20`, `Management plus performance fee, traditionally 2 and 20`], [`只有管理費`, `Management fee only`]],
            [[`流動性`, `Liquidity`], [`有鎖定期、贖回通知期，每月或每季贖回`, `Lockups and notice periods; monthly or quarterly redemption`], [`每日贖回`, `Daily redemption`]],
            [[`透明度`, `Transparency`], [`較低，持倉披露有限`, `Lower, with limited position disclosure`], [`較高，定期公開持倉`, `Higher, with regular holdings disclosure`]]
          ]
        }],
        ['ul', [`<b>鎖定期</b>（lockup）：投資後一段時間內不可贖回；硬鎖定完全不可贖回，軟鎖定可以贖回但要付贖回費。`,
                `<b>贖回通知期</b>：贖回前要提早通知，例如 30 至 90 日。`,
                `<b>閘門</b>（gate）：每期贖回的總額有上限，避免基金被迫賤賣資產。`,
                `<b>側袋帳戶</b>（side pocket）：把難以估值和出售的資產分開，在變現前不可贖回這部分。`],
               [`<b>Lockup</b>: no redemptions for a period after investing; a hard lockup bars them entirely, a soft lockup allows them for a fee.`,
                `<b>Notice period</b>: redemptions must be requested in advance, say 30 to 90 days.`,
                `<b>Gate</b>: a cap on total redemptions each period, so the fund is not forced into fire sales.`,
                `<b>Side pocket</b>: hard-to-value, hard-to-sell assets are held separately and cannot be redeemed until they are realised.`]],
        ['key', `對沖基金限制少，可以沽空、槓桿和使用衍生工具，追求絕對回報，只賣給合資格投資者，收取管理費加表現費，流動性和透明度較低。流動性條款包括鎖定期、贖回通知期、閘門和側袋帳戶。`,
                `Hedge funds face few restrictions, can short, lever and use derivatives, aim for absolute returns, are sold only to qualified investors, charge management plus performance fees, and offer less liquidity and transparency. Liquidity terms include lockups, notice periods, gates and side pockets.`]
      ]
    },
    {
      id: 'l2',
      title: [`投資形式和工具`, `Forms and vehicles`],
      blocks: [
        ['ul', [`<b>直接投資於基金</b>：以有限合夥人身份投資於單一對沖基金，要自行盡職調查和監察。`,
                `<b>基金中的基金</b>（fund of funds）：投資於多隻對沖基金，提供分散、管理人篩選和入場機會，但要付兩層費用。`,
                `<b>獨立管理帳戶</b>（separately managed account）：資產留在投資者自己的帳戶，由對沖基金經理管理，透明度和流動性最好，但需要較大的投資金額。`,
                `<b>流動另類基金</b>：以受監管的公募基金形式運作，每日或每週贖回，策略和槓桿受限制，適合散戶投資者。`],
               [`<b>Direct fund investment</b>: investing as an LP in a single hedge fund, with your own due diligence and monitoring.`,
                `<b>Fund of funds</b>: invests in many hedge funds, offering diversification, manager selection and access, but with two layers of fees.`,
                `<b>Separately managed account</b>: assets stay in the investor's own account, run by the hedge fund manager, giving the best transparency and liquidity but needing a larger investment.`,
                `<b>Liquid alternatives</b>: run as regulated public funds with daily or weekly redemption, with limits on strategies and leverage, suiting retail investors.`]],
        ['ex', `例子：基金中的基金的兩層費用`, `Example: the two fee layers of a fund of funds`,
              `相關對沖基金扣費前回報 12%，收取 2% 管理費和 20% 表現費（按扣除管理費後計算）：扣管理費後 10%，表現費 2%，基金層面淨回報 8%。基金中的基金再收 1% 管理費和 10% 表現費：8% − 1% = 7%，表現費 0.7%，投資者最終淨回報 6.3%。扣費前的 12% 中，超過一半被兩層費用吃掉。`,
              `The underlying hedge fund earns 12% before fees and charges a 2% management fee and a 20% performance fee on gains after it: 10% after the management fee, a 2% performance fee, and an 8% net return at fund level. The fund of funds then charges 1% and 10%: 8% − 1% = 7%, a 0.7% performance fee, and a final 6.3% net return to investors. More than half of the 12% gross return goes in the two layers of fees.`],
        ['w', 'hfee', { aum: 100, gross: 12, mgmt: 2, perf: 20, hurdle: 0, hwm: 0, fof: { mgmt: 1, perf: 10 } }],
        ['ca', `加拿大自 2019 年起容許「另類互惠基金」（liquid alternatives）向公眾發售，在監管限制下有限度地使用槓桿、沽空和集中投資，令散戶亦可以較低門檻投資類似對沖基金的策略。`,
               `Since 2019 Canada has allowed "alternative mutual funds", or liquid alternatives, to be sold to the public, using leverage, short selling and concentration within regulatory limits, giving retail investors low-cost access to hedge-fund-like strategies.`],
        ['key', `投資對沖基金可以直接投資於基金、透過基金中的基金（分散和篩選，但兩層費用）、獨立管理帳戶（透明度和流動性最好）或流動另類基金（受監管、可每日贖回、策略受限）。`,
                `Hedge funds can be accessed directly, through a fund of funds (diversification and selection, but two layers of fees), through separately managed accounts (the best transparency and liquidity) or through liquid alternatives (regulated, frequently redeemable, with restricted strategies).`]
      ]
    },
    {
      id: 'l3',
      title: [`對沖基金策略`, `Hedge fund strategies`],
      blocks: [
        ['tbl', {
          head: [[`類別`, `Category`], [`主要策略`, `Main strategies`], [`回報來源`, `Source of return`], [`主要風險`, `Main risks`]],
          rows: [
            [[`股票對沖`, `Equity hedge`], [`基本面好倉／淡倉、市場中性、偏淡、行業專注`, `Fundamental long/short, market neutral, short bias, sector specialist`], [`選股能力，加上部分市場風險`, `Stock picking plus some market exposure`], [`市場下跌、淡倉被逼倉、選股失誤`, `Market falls, short squeezes, poor picks`]],
            [[`事件驅動`, `Event-driven`], [`併購套利、不良債務和重組、維權投資、特殊情況`, `Merger arbitrage, distressed and restructuring, activism, special situations`], [`公司事件帶來的價格變動`, `Price moves from corporate events`], [`交易告吹、重組結果不如預期`, `Deals failing, restructurings disappointing`]],
            [[`相對價值`, `Relative value`], [`定息收入套利、可轉換債券套利、波動率套利`, `Fixed income arbitrage, convertible arbitrage, volatility arbitrage`], [`相關證券之間的錯價收窄`, `Mispricings between related securities closing`], [`槓桿、流動性和模型風險`, `Leverage, liquidity and model risk`]],
            [[`機會主義`, `Opportunistic`], [`環球宏觀、管理期貨（CTA）`, `Global macro, managed futures (CTAs)`], [`對利率、貨幣、商品和指數走勢的判斷或趨勢`, `Calls or trends in rates, currencies, commodities and indexes`], [`判斷錯誤、趨勢逆轉`, `Wrong calls, trend reversals`]],
            [[`多經理`, `Multi-manager`], [`多策略基金、基金中的基金`, `Multi-strategy funds, funds of funds`], [`不同策略和經理的組合`, `A mix of strategies and managers`], [`費用和策略之間的相關性`, `Fees and correlation between strategies`]]
          ]
        }],
        ['p', `不同策略的分散效益差異很大。股票對沖與股市的相關性較高；管理期貨在股市大跌時往往表現較好，可以提供危機保障；相對價值和事件驅動策略平時波動低，但收益形態類似沽出期權：大部分時間賺取小額收益，在市場受壓、流動性枯竭或交易告吹時可能錄得大額虧損，即負偏態。`,
              `Diversification benefits vary widely by strategy. Equity hedge is fairly correlated with stocks; managed futures often do well when stocks plunge, offering crisis protection; relative value and event-driven strategies are usually calm but have payoffs like selling options: small gains most of the time and possible large losses when markets are stressed, liquidity dries up or deals collapse, that is, negative skew.`],
        ['ex', `例子：併購套利`, `Example: merger arbitrage`,
              `甲公司宣布以每股 50 元現金收購乙公司，乙公司股價由 38 元升至 46 元。套利者以 46 元買入：如果交易完成，每股賺 4 元（8.7%）；如果交易告吹，股價可能跌回 38 元左右，每股虧 8 元（17.4%）。這種「小額收益、偶發大虧損」的形態，相當於沽出一份認沽期權，收取的是承擔交易失敗風險的補償。`,
              `Company A announces a $50 cash bid for company B, whose shares jump from $38 to $46. An arbitrageur buys at $46: if the deal closes, the gain is $4 a share (8.7%); if it collapses, the shares may fall back to about $38, a loss of $8 (17.4%). This pattern of small gains with occasional big losses is like selling a put: the reward is for bearing the risk that the deal fails.`],
        ['w', 'sort', {
          title: [`這個策略屬於哪一類？`, `Which category does this strategy belong to?`],
          cats: [[`股票對沖`, `Equity hedge`], [`事件驅動`, `Event-driven`], [`相對價值`, `Relative value`], [`機會主義`, `Opportunistic`]],
          items: [
            { t: [`買入被收購公司的股票，賺取與收購價的差距`, `Buying a takeover target to earn the gap to the offer price`], c: 1, x: [`這是併購套利。`, `This is merger arbitrage.`] },
            { t: [`買入低估的銀行股，同時沽空高估的銀行股`, `Buying cheap bank shares while shorting expensive ones`], c: 0, x: [`這是行業專注的好倉／淡倉。`, `This is sector long/short.`] },
            { t: [`買入可轉換債券並沽空相關股票`, `Buying convertible bonds and shorting the shares`], c: 2, x: [`這是可轉換債券套利。`, `This is convertible arbitrage.`] },
            { t: [`按對各國利率走勢的判斷買賣債券期貨和貨幣`, `Trading bond futures and currencies on rate views by country`], c: 3, x: [`這是環球宏觀策略。`, `This is global macro.`] },
            { t: [`持有股份並推動公司改組董事會`, `Taking a stake and pushing a company to overhaul its board`], c: 1, x: [`這是維權投資。`, `This is activist investing.`] }
          ]
        }],
        ['key', `對沖基金策略分為股票對沖、事件驅動、相對價值、機會主義和多經理。股票對沖與股市相關性較高；管理期貨在危機中往往較好；相對價值和事件驅動平時穩定，但收益形態類似沽出期權，有負偏態。`,
                `Hedge fund strategies fall into equity hedge, event-driven, relative value, opportunistic and multi-manager. Equity hedge is fairly correlated with stocks; managed futures often help in crises; relative value and event-driven strategies are usually steady but have option-selling payoffs with negative skew.`]
      ]
    }
  ],
  quiz: [
    [`對沖基金通常追求怎樣的回報目標？`, `What return objective do hedge funds usually pursue?`,
      [[`跑贏基準指數`, `Beating a benchmark index`], [`不論市況都有正回報`, `Positive returns in any market`], [`追蹤指數表現`, `Tracking an index`]], 1,
      `這稱為絕對回報目標。`, `This is an absolute return objective.`],
    [`限制每期贖回總額、避免基金被迫賤賣資產的條款是甚麼？`, `Which term caps total redemptions each period to avoid fire sales?`,
      [[`閘門`, `A gate`], [`鎖定期`, `A lockup`], [`高水位`, `A high-water mark`]], 0,
      `鎖定期則是投資後一段時間內不可贖回。`, `A lockup bars redemptions for a period after investing.`],
    [`基金中的基金的主要缺點是甚麼？`, `What is the main drawback of a fund of funds?`,
      [[`投資不夠分散`, `Too little diversification`], [`不能篩選經理`, `No manager selection`], [`要付兩層費用`, `Two layers of fees`]], 2,
      `相關基金和基金中的基金都收費。`, `Both the underlying funds and the fund of funds charge fees.`],
    [`透明度和流動性最好、但需要較大投資金額的形式是甚麼？`, `Which form offers the best transparency and liquidity but needs a larger investment?`,
      [[`獨立管理帳戶`, `A separately managed account`], [`基金中的基金`, `A fund of funds`], [`有限合夥基金`, `A limited partnership fund`]], 0,
      `資產留在投資者自己的帳戶。`, `The assets stay in the investor's own account.`],
    [`扣費前回報 12%，2% 管理費和 20% 表現費（扣除管理費後計算）。基金層面淨回報是多少？`, `A fund earns 12% gross, with a 2% management fee and a 20% performance fee on gains after it. What is the net return at fund level?`,
      [[`9.6%`, `9.6%`], [`8.0%`, `8.0%`], [`10.0%`, `10.0%`]], 1,
      `12% − 2% = 10%，表現費 2%，淨回報 8%。`, `12% − 2% = 10%, a 2% performance fee, 8% net.`],
    [`買入可轉換債券並沽空相關股票屬於哪一類策略？`, `Buying convertible bonds and shorting the shares is which kind of strategy?`,
      [[`事件驅動`, `Event-driven`], [`機會主義`, `Opportunistic`], [`相對價值`, `Relative value`]], 2,
      `它利用相關證券之間的錯價。`, `It exploits mispricing between related securities.`],
    [`併購套利的收益形態最像甚麼？`, `What does the payoff of merger arbitrage most resemble?`,
      [[`沽出一份認沽期權`, `Selling a put option`], [`買入一份認購期權`, `Buying a call option`], [`持有政府債券`, `Holding a government bond`]], 0,
      `平時賺小額收益，交易告吹時大虧。`, `Small gains normally, big losses if the deal fails.`],
    [`哪類策略往往在股市大跌時表現較好？`, `Which strategy tends to do better when stocks plunge?`,
      [[`股票好倉／淡倉`, `Equity long/short`], [`管理期貨`, `Managed futures`], [`併購套利`, `Merger arbitrage`]], 1,
      `趨勢跟隨策略可以在持續下跌中沽空獲利。`, `Trend followers can profit from shorting sustained declines.`]
  ],
  terms: [
    [`對沖基金`, `Hedge fund`, `投資限制少、可以沽空和使用槓桿的私人基金。`, `A private fund with few limits that can short and use leverage.`],
    [`絕對回報`, `Absolute return`, `不論市況都追求正回報的目標。`, `An objective of positive returns in any market.`],
    [`鎖定期`, `Lockup period`, `投資後不可贖回的期間。`, `A period after investing when redemptions are barred.`],
    [`贖回通知期`, `Notice period`, `贖回前要提早通知基金的時間。`, `How far ahead a redemption must be requested.`],
    [`閘門`, `Gate`, `每期贖回總額的上限。`, `A cap on total redemptions each period.`],
    [`側袋帳戶`, `Side pocket`, `把難以估值和出售的資產分開持有的帳戶。`, `A separate account for hard-to-value, hard-to-sell assets.`],
    [`基金中的基金`, `Fund of funds`, `投資於多隻對沖基金的基金。`, `A fund investing in several hedge funds.`],
    [`獨立管理帳戶`, `Separately managed account`, `資產留在投資者自己帳戶、由經理管理的安排。`, `Assets kept in the investor's own account and run by a manager.`],
    [`流動另類基金`, `Liquid alternatives`, `以受監管公募基金形式運作的對沖基金式策略。`, `Hedge-fund-style strategies in regulated public funds.`],
    [`股票對沖`, `Equity hedge`, `同時持有股票好倉和淡倉的策略。`, `Strategies holding both long and short equity positions.`],
    [`事件驅動`, `Event-driven`, `利用併購、重組等公司事件的策略。`, `Strategies trading on corporate events such as mergers.`],
    [`相對價值`, `Relative value`, `利用相關證券之間錯價的策略。`, `Strategies exploiting mispricing between related securities.`],
    [`環球宏觀`, `Global macro`, `按宏觀經濟判斷買賣利率、貨幣和指數的策略。`, `Trading rates, currencies and indexes on macro views.`],
    [`併購套利`, `Merger arbitrage`, `買入被收購公司、賺取與收購價差距的策略。`, `Buying takeover targets to earn the gap to the offer price.`]
  ]
});
