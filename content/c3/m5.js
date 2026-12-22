/* Course 3 · Module 5 — Alternative Investments (original content) */
IF.addModule({
  id: 'c3m5',
  intro: [
    `另類投資是傳統股票、債券和現金以外的投資。本單元先看它們整體的優點和局限，再介紹三類主要的另類投資：私募股本、房地產和商品。對沖基金已在 Course 2 討論過。`,
    `Alternative investments are those beyond traditional shares, bonds and cash. This module looks at their overall strengths and limits, then three major types: private equity, real estate and commodities. Hedge funds were covered in Course 2.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`另類投資的優點與局限`, `Advantages and limitations of alternative investments`],
      blocks: [
        ['p', `另類投資包括私募股本、私人債務、房地產、基建、商品、對沖基金，以至藝術品和數碼資產等。它們的共同特點是流動性較低、透明度較低、收費較高，而且較難估值。`,
              `Alternative investments include private equity, private debt, real estate, infrastructure, commodities, hedge funds, and even art and digital assets. What they share is lower liquidity, less transparency, higher fees and harder valuation.`],
        ['tbl', {
          head: [[`優點`, `Advantages`], [`局限`, `Limitations`]],
          rows: [
            [[`<b>分散投資</b>：回報來源與股債不同，相關性可能較低`, `<b>Diversification</b>: returns come from different sources and may correlate less with shares and bonds`], [`<b>流動性低</b>：資金可能被鎖定多年，難以提早取回`, `<b>Illiquidity</b>: money may be locked up for years`]],
            [[`<b>回報潛力</b>：投資者承擔流動性不足，可以要求額外回報（流動性溢價）`, `<b>Return potential</b>: investors can demand an illiquidity premium for tying up money`], [`<b>收費高</b>：管理費和表現費常見`, `<b>High fees</b>: management and performance fees are common`]],
            [[`<b>對抗通脹</b>：房地產、基建和商品等實物資產的價值往往隨物價上升`, `<b>Inflation protection</b>: real assets such as property, infrastructure and commodities often rise with prices`], [`<b>估值困難</b>：依賴評估而非市價，可能低估波動`, `<b>Hard to value</b>: appraisals instead of market prices can understate volatility`]],
            [[`<b>取得不同機會</b>：投資未上市公司或特別項目`, `<b>Access</b>: to unlisted companies and special projects`], [`<b>透明度低、門檻高</b>：資料披露有限，最低投資額大`, `<b>Opacity and high minimums</b>: limited disclosure and large minimum investments`]],
            [[``, ``], [`<b>表現差異大</b>：最好和最差的管理人回報相差很遠，揀選管理人非常重要`, `<b>Wide dispersion</b>: top and bottom managers differ hugely, so manager selection is crucial`]]
          ]
        }],
        ['warn', `另類投資的報告波動率往往偏低，部分原因是資產按定期評估估值，價格變動被「平滑化」。真正的風險可能比數字顯示的更高，與股市的相關性亦可能被低估。`,
                 `Reported volatility for alternatives is often low partly because assets are valued by periodic appraisals that smooth out price moves. The true risk may be higher than the numbers suggest, and the correlation with shares may be understated.`],
        ['ca', `加拿大的大型公共退休基金常被稱為「Maple 8」，以大量直接投資私募股本、基建和房地產聞名。這種由內部團隊直接管理另類資產的做法，被稱為「加拿大模式」。`,
              `Canada's largest public pension plans, often called the "Maple 8", are known for investing heavily and directly in private equity, infrastructure and real estate. This approach of managing alternatives with in-house teams is known as the "Canadian model".`],
        ['w', 'sort', {
          cats: [[`優點`, `Advantage`], [`局限`, `Limitation`]],
          items: [
            { t: [`基建項目的收入與通脹掛鈎`, `An infrastructure project's revenue is linked to inflation`], c: 0, x: [`有助對抗通脹。`, `It helps protect against inflation.`] },
            { t: [`私募股本基金的資金要鎖定十年`, `A private equity fund locks up money for ten years`], c: 1, x: [`流動性低是主要局限。`, `Illiquidity is a key limitation.`] },
            { t: [`物業每季才評估一次價值`, `A property is appraised only once a quarter`], c: 1, x: [`估值不頻密，會低估波動。`, `Infrequent valuation understates volatility.`] },
            { t: [`商品回報的來源與股票不同`, `Commodity returns come from different sources than share returns`], c: 0, x: [`有助分散投資。`, `This helps diversification.`] },
            { t: [`基金收取 2% 管理費和 20% 表現費`, `A fund charges a 2% management fee and a 20% performance fee`], c: 1, x: [`收費高會蠶食回報。`, `High fees eat into returns.`] },
            { t: [`投資者可以投資尚未上市的高增長公司`, `Investors can back fast-growing companies before they list`], c: 0, x: [`這是取得不同機會的例子。`, `This is an example of access to different opportunities.`] }
          ]
        }],
        ['key', `另類投資可以分散風險、提供流動性溢價和對抗通脹，但流動性低、收費高、估值困難，報告的波動率可能偏低。`,
                `Alternatives can diversify, earn an illiquidity premium and hedge inflation, but they are illiquid, costly and hard to value, and their reported volatility may be too low.`]
      ]
    },
    {
      id: 'l2',
      title: [`私募股本投資`, `Private equity investments`],
      blocks: [
        ['p', `私募股本（private equity）是投資於未上市公司的股本，或把上市公司私有化。主要類型包括：`, `Private equity means investing in the equity of unlisted companies, or taking listed companies private. The main types are:`],
        ['ul', [
          `<b>創業投資</b>（venture capital）：投資初創企業，失敗率高，但成功的項目回報可以很大。`,
          `<b>增長資本</b>（growth equity）：投資已有收入、需要資金擴張的公司，通常只取少數股權。`,
          `<b>槓桿收購</b>（leveraged buyout, LBO）：以大量借貸收購成熟公司的控制權，改善營運後再出售。`,
          `<b>困境投資</b>：投資陷入財務困難的公司，參與重組。`
        ], [
          `<b>Venture capital</b>: backing start-ups; most fail, but winners can return many times the money.`,
          `<b>Growth equity</b>: funding companies that already have revenue and need capital to expand, usually for a minority stake.`,
          `<b>Leveraged buyouts (LBOs)</b>: buying control of mature companies with heavy borrowing, improving them and selling later.`,
          `<b>Distressed investing</b>: investing in troubled companies and taking part in their restructuring.`
        ]],
        ['h3', `基金的結構`, `How the funds are structured`],
        ['p', `私募股本基金通常是有限合夥：普通合夥人（general partner, GP）負責管理，有限合夥人（limited partner, LP）如退休基金和捐贈基金提供資金。LP 先作出資本承諾（commitment），GP 在找到投資項目時才分批要求注資（capital call），出售項目後再把收益分派給 LP。基金年期一般約十年。`,
              `Private equity funds are usually limited partnerships: a general partner (GP) manages the fund and limited partners (LPs) such as pension funds and endowments provide the money. LPs make a commitment, the GP draws it down through capital calls as it finds deals, and proceeds are distributed when investments are sold. Funds typically last about ten years.`],
        ['p', `GP 的收入包括管理費（常見為承諾資本的 2% 左右）和附帶權益（carried interest，常見為超過門檻回報後利潤的 20%）。`,
              `The GP earns a management fee (commonly around 2% of committed capital) and carried interest (commonly 20% of profits above a hurdle rate).`],
        ['h3', `J 曲線`, `The J-curve`],
        ['p', `基金首幾年要支付管理費和注資，項目又未成熟，LP 的累計現金流是負數；隨着項目陸續出售，現金流才轉為正數。把累計現金流畫成圖，形狀像英文字母 J。`,
              `In a fund's first years, LPs pay fees and capital calls while investments are still young, so their cumulative cash flow is negative; it turns positive only as investments are sold. Plotted over time, the cumulative cash flow looks like the letter J.`],
        ['w', 'lines', {
          unit: '$',
          x: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'],
          cap: [`橫軸：基金年度；縱軸：每承諾 100 元，LP 的累計淨現金流。示例數字。`, `Across: fund year; up: the LP's cumulative net cash flow per $100 committed. Illustrative numbers.`],
          sets: [
            { t: [`表現良好的基金`, `A strong fund`], y: [-20, -38, -52, -58, -50, -30, -5, 20, 45, 60], d: [`首四年累計現金流持續下跌，第八年回本，最後每 100 元承諾淨賺約 60 元。`, `Cumulative cash flow falls for four years, breaks even in year 8 and ends about $60 ahead per $100 committed.`] },
            { t: [`表現較差的基金`, `A weak fund`], y: [-20, -38, -52, -62, -62, -55, -42, -28, -15, -8], d: [`出售項目的收益不足以彌補注資和費用，十年後仍未回本。`, `Sale proceeds never cover the capital calls and fees, so the LP has still not broken even after ten years.`] }
          ]
        }],
        ['ex', `例子：一宗槓桿收購`, `Example: a leveraged buyout`,
              `私募基金以 5 億元收購一間公司：2 億元是基金的股本，3 億元是借貸。五年後，公司以 7 億元出售，期間用營運現金流把債務減至 2 億元。股本價值變成 7 億 − 2 億 = 5 億元，是投入的 2.5 倍，年化回報（IRR）約 20%。如果公司價值反而下跌，高槓桿亦會令股本損失加倍。`,
              `A fund buys a company for $500 million, using $200 million of equity and $300 million of debt. Five years later it sells for $700 million, having used operating cash flow to cut the debt to $200 million. The equity is now worth $700m − $200m = $500 million, 2.5 times the money put in, an IRR of about 20%. Had the company's value fallen, the heavy leverage would have multiplied the equity loss.`],
        ['p', `退出的方法包括上市、出售給同業（trade sale）、出售給另一個私募基金（secondary buyout），或以借貸派發特別股息（recapitalisation）。私募股本的表現通常以 IRR 和投資倍數（例如投入 1 元收回 2.5 元）衡量。`,
              `Exits include an IPO, a sale to a trade buyer, a sale to another private equity fund (secondary buyout), or a recapitalisation that borrows to pay a special dividend. Performance is usually measured by IRR and the multiple of money (getting $2.50 back for every $1 invested, for example).`],
        ['key', `私募股本包括創業投資、增長資本和槓桿收購；基金由 GP 管理、LP 出資，收取管理費和附帶權益；J 曲線代表首幾年現金流為負。`,
                `Private equity spans venture capital, growth equity and buyouts; funds are run by GPs and financed by LPs, with management fees and carried interest; the J-curve shows the early negative cash flows.`]
      ]
    },
    {
      id: 'l3',
      title: [`房地產投資`, `Real estate investments`],
      blocks: [
        ['p', `房地產可以直接或間接投資：`, `Real estate can be held directly or indirectly:`],
        ['tbl', {
          head: [[`方式`, `Route`], [`例子`, `Examples`], [`特點`, `Features`]],
          rows: [
            [[`直接持有`, `Direct ownership`], [`住宅、寫字樓、商場、工業物業`, `Homes, offices, shopping centres, industrial property`], [`控制權大，但金額大、流動性低、要親自管理`, `Full control, but large sums, illiquid and hands-on`]],
            [[`房地產投資信託（REIT）`, `Real estate investment trusts (REITs)`], [`在交易所買賣的物業組合`, `Listed portfolios of properties`], [`流動性高、入場金額低，但價格隨股市波動`, `Liquid and cheap to buy into, but prices move with the stock market`]],
            [[`私人房地產基金`, `Private real estate funds`], [`由專業管理人投資的物業基金`, `Property funds run by specialist managers`], [`分散但流動性低、收費較高`, `Diversified but illiquid and costlier`]],
            [[`房地產債務`, `Real estate debt`], [`按揭貸款、按揭抵押證券`, `Mortgages, mortgage-backed securities`], [`收取利息，風險和回報較物業股本低`, `Earns interest, with less risk and return than property equity`]]
          ]
        }],
        ['p', `物業的特點是每一項都獨一無二、交易成本高、受地區因素影響大，而且通常以按揭借貸購入，令回報和風險都被放大。`,
              `Every property is unique, transaction costs are high, local factors matter a great deal, and purchases are usually financed with a mortgage, which magnifies both return and risk.`],
        ['h3', `物業估值`, `Valuing property`],
        ['ul', [
          `<b>收入法</b>：以物業產生的收入估值，最常用的是直接資本化法——價值 = 淨營運收入 ÷ 資本化率；也可以把多年現金流折現。`,
          `<b>比較法</b>：參考附近類似物業最近的成交價。`,
          `<b>成本法</b>：重建同類物業的成本，減去折舊，加上土地價值。`
        ], [
          `<b>Income approach</b>: valuing the property from its income, most often by direct capitalisation — value = net operating income ÷ capitalisation rate — or by discounting several years of cash flows.`,
          `<b>Sales comparison approach</b>: using recent sale prices of similar nearby properties.`,
          `<b>Cost approach</b>: the cost to rebuild a similar property, less depreciation, plus the land value.`
        ]],
        ['f', [`價值 = 淨營運收入（NOI）÷ 資本化率`, `Value = net operating income (NOI) ÷ capitalisation rate`], `NOI 是租金收入減去空置損失和營運開支，未扣除按揭利息`, `NOI is rent less vacancy and operating expenses, before mortgage interest`],
        ['p', `資本化率（cap rate）類似物業的收益率。利率上升時，投資者要求的資本化率通常亦上升，物業價值因而下跌。用下面的計算器試試一個出租單位的數字。`,
              `The capitalisation rate works like a property's yield. When interest rates rise, the cap rates investors demand usually rise too, so property values fall. Try the numbers for a rental unit in the calculator below.`],
        ['w', 'prop', { rent: 3000, vac: 3, opex: 9000, cap: 4.5, price: 650000 }],
        ['p', `例子中的單位叫價 65 萬元，但按 4.5% 資本化率只值約 57.6 萬元；叫價隱含的資本化率不到 4%。買家要麼接受較低的收益率、預期租金或樓價上升，要麼要求減價。`,
              `In the example, the unit is offered at $650,000 but is worth only about $576,000 at a 4.5% cap rate; the asking price implies a cap rate under 4%. A buyer must accept a lower yield, count on rents or prices rising, or ask for a lower price.`],
        ['ca', `加拿大的 REIT 一般以信託形式在多倫多證券交易所上市，把大部分可分派現金分派給單位持有人，涵蓋住宅、零售、寫字樓和工業物業。`,
              `Canadian REITs are generally structured as trusts listed on the Toronto Stock Exchange; they pay out most of their distributable cash to unitholders and cover residential, retail, office and industrial property.`],
        ['key', `房地產可以直接持有，或透過 REIT、基金和按揭間接投資；直接資本化法以 NOI ÷ 資本化率估值；利率上升通常推高資本化率、壓低物業價值。`,
                `Real estate can be owned directly or reached through REITs, funds and mortgages; direct capitalisation values a property as NOI ÷ cap rate; rising interest rates usually push cap rates up and values down.`]
      ]
    },
    {
      id: 'l4',
      title: [`商品投資`, `Commodity investments`],
      blocks: [
        ['p', `商品（commodity）是標準化的實物資源，主要分為三類：`, `Commodities are standardised physical resources, in three main groups:`],
        ['ul', [
          `<b>能源</b>：原油、天然氣、汽油。`,
          `<b>金屬</b>：貴金屬如黃金、白銀；工業金屬如銅、鎳、鋁。`,
          `<b>農產品</b>：小麥、粟米、大豆、牲畜，以及咖啡、可可、糖等軟商品。`
        ], [
          `<b>Energy</b>: crude oil, natural gas, gasoline.`,
          `<b>Metals</b>: precious metals such as gold and silver; industrial metals such as copper, nickel and aluminium.`,
          `<b>Agriculture</b>: wheat, corn, soybeans, livestock, and softs such as coffee, cocoa and sugar.`
        ]],
        ['h3', `投資商品的方法`, `Ways to invest in commodities`],
        ['tbl', {
          head: [[`方法`, `Route`], [`說明`, `Notes`]],
          rows: [
            [[`持有實物`, `Physical holdings`], [`例如金條；要支付儲存和保險費用，大部分商品並不適合`, `Gold bars, for example; storage and insurance cost money, and most commodities are impractical`]],
            [[`期貨合約`, `Futures`], [`最常見的方法；要在到期前轉倉（roll）`, `The most common route; positions must be rolled before expiry`]],
            [[`商品基金和 ETF`, `Commodity funds and ETFs`], [`多數透過期貨投資，表現受轉倉影響`, `Mostly invest through futures, so rolling affects returns`]],
            [[`生產商的股票`, `Producers' shares`], [`例如能源和礦業公司；同時受公司營運和股市影響`, `Energy and mining companies, for example; also driven by company operations and the stock market`]]
          ]
        }],
        ['h3', `期貨曲線：正價差與反價差`, `The futures curve: contango and backwardation`],
        ['p', `同一商品不同到期月份的期貨價格連成期貨曲線。按下面的按鈕比較兩種形狀（數字僅作示例）。`, `Futures prices for different delivery months form the futures curve. Use the buttons below to compare its two shapes (illustrative numbers).`],
        ['w', 'lines', {
          unit: '$',
          x: ['1', '2', '3', '6', '9', '12'],
          cap: [`橫軸：距離到期的月數；縱軸：每桶原油的期貨價格。示例數字。`, `Across: months to delivery; up: futures price per barrel of crude oil. Illustrative numbers.`],
          sets: [
            { t: [`正價差（contango）`, `Contango`], y: [70, 70.6, 71.1, 72.4, 73.5, 74.4], d: [`遠期合約較貴，通常反映儲存和融資成本。持有期貨的投資者轉倉時，要賣出到期的便宜合約、買入較貴的遠期合約，轉倉回報是負數。`, `Later contracts cost more, usually reflecting storage and financing costs. A futures holder who rolls sells the expiring cheaper contract and buys a dearer one, so the roll yield is negative.`] },
            { t: [`反價差（backwardation）`, `Backwardation`], y: [75, 74.2, 73.5, 71.8, 70.6, 69.8], d: [`遠期合約較便宜，通常因為現貨供應緊張，持有實物有額外好處（便利收益）。轉倉時賣貴買平，轉倉回報是正數。`, `Later contracts are cheaper, usually because spot supply is tight and holding the physical commodity has extra value (convenience yield). Rolling sells high and buys low, so the roll yield is positive.`] }
          ]
        }],
        ['p', `所以商品期貨的回報有三個來源：現貨價格的變動、轉倉回報，以及保證金以外閒置現金賺取的利息（抵押品收益）。`,
              `So a commodity futures position earns from three sources: the change in the spot price, the roll yield, and interest on the cash held as collateral.`],
        ['ex',`例子：負油價`, `Example: negative oil prices`,
              `2020 年 4 月 20 日，疫情令需求急跌，美國的儲油設施接近爆滿，紐約商品交易所 5 月份西德州原油期貨以每桶 −37.63 美元結算——持有合約到期的人要付錢給別人接收原油。這顯示期貨價格可以與「商品價值」脫節，也提醒投資者商品基金的運作細節非常重要。`,
              `On 20 April 2020, with pandemic demand collapsing and US oil storage nearly full, the May WTI crude futures contract on NYMEX settled at −$37.63 a barrel: holders facing delivery had to pay others to take the oil. Futures prices can detach from the commodity's apparent value, and the mechanics of a commodity fund matter a great deal.`],
        ['ca', `加拿大是重要的商品生產國，能源和礦業公司在多倫多股市佔相當大的比重；加元亦常隨油價等商品價格變動，被視為「商品貨幣」。`,
              `Canada is a major commodity producer, energy and mining companies make up a large share of the Toronto market, and the Canadian dollar often moves with oil and other commodity prices, earning it the label of a "commodity currency".`],
        ['key', `商品分為能源、金屬和農產品；最常見透過期貨投資；正價差令轉倉回報為負，反價差令轉倉回報為正；商品期貨回報包括現貨變動、轉倉回報和抵押品收益。`,
                `Commodities divide into energy, metals and agriculture; futures are the usual route in; contango makes the roll yield negative and backwardation positive; futures returns combine spot moves, roll yield and collateral yield.`]
      ]
    }
  ],
  quiz: [
    [`以下哪一項是另類投資常見的局限？`, `Which is a common limitation of alternative investments?`,
      [[`流動性低`, `Low liquidity`], [`收費特別低`, `Unusually low fees`], [`每秒都有市價`, `Prices every second`]], 0,
      `另類投資的資金常被鎖定多年，難以提早取回。`, `Money in alternatives is often locked up for years.`],
    [`為甚麼另類投資報告的波動率可能偏低？`, `Why might the reported volatility of alternatives be too low?`,
      [[`因為另類投資本身沒有任何風險`, `Because alternative assets carry no real risk`], [`因為依賴定期評估，價格變動被平滑化`, `Because periodic appraisals smooth out price moves`], [`因為法例規定要報告較低的波動率`, `Because regulations require lower reported figures`]], 1,
      `評估不頻密而且往往滯後，令價格看起來較穩定。`, `Appraisals are infrequent and lag, so prices look steadier than they are.`],
    [`私募股本基金中，誰負責管理基金？`, `In a private equity fund, who manages the fund?`,
      [[`有限合夥人（LP）`, `The limited partners (LPs)`], [`中央銀行`, `The central bank`], [`普通合夥人（GP）`, `The general partner (GP)`]], 2,
      `GP 負責投資決策，LP 提供資金。`, `The GP makes the investment decisions; LPs provide the money.`],
    [`J 曲線描述甚麼？`, `What does the J-curve describe?`,
      [[`私募股本基金早期現金流為負，之後轉正`, `A PE fund's cash flow being negative early, then positive`], [`債券價格與孳息之間的凸性關係`, `The convex price–yield relationship of bonds`], [`認購期權到期時的盈虧圖`, `A call option's profit diagram at expiry`]], 0,
      `首幾年要注資和付費，項目出售後現金流才回升。`, `Early capital calls and fees come first; cash flows recover as investments are sold.`],
    [`物業的淨營運收入是 30,000 元，資本化率 5%，按直接資本化法估值是？`, `A property's NOI is $30,000 and the cap rate is 5%. Its value by direct capitalisation is…`,
      [[`150,000 元`, `$150,000`], [`600,000 元`, `$600,000`], [`1,500,000 元`, `$1,500,000`]], 1,
      `30,000 ÷ 0.05 = 600,000 元。`, `30,000 ÷ 0.05 = $600,000.`],
    [`利率上升時，物業價值通常會怎樣？`, `When interest rates rise, property values usually…`,
      [[`上升，因為租金必定上升`, `rise, because rents must rise`], [`不受影響`, `are unaffected`], [`下跌，因為資本化率上升`, `fall, because cap rates rise`]], 2,
      `投資者要求較高的收益率，相同的 NOI 對應較低的價值。`, `Investors want a higher yield, so the same NOI supports a lower value.`],
    [`期貨曲線呈正價差（contango）時，轉倉回報是？`, `When the futures curve is in contango, the roll yield is…`,
      [[`負數`, `negative`], [`正數`, `positive`], [`零`, `zero`]], 0,
      `轉倉時要賣出較便宜的近期合約、買入較貴的遠期合約。`, `Rolling sells the cheaper near contract and buys the dearer later one.`],
    [`以下哪一項不是商品期貨回報的來源？`, `Which is not a source of return on commodity futures?`,
      [[`現貨價格變動`, `Spot price changes`], [`股息`, `Dividends`], [`抵押品收益`, `Collateral yield`]], 1,
      `商品不派股息；回報來自現貨變動、轉倉回報和抵押品收益。`, `Commodities pay no dividends; returns come from spot moves, roll yield and collateral yield.`]
  ],
  terms: [
    [`另類投資`, `Alternative investment`, `傳統股票、債券和現金以外的投資。`, `An investment beyond traditional shares, bonds and cash.`],
    [`流動性溢價`, `Illiquidity premium`, `投資者為承擔流動性不足而要求的額外回報。`, `The extra return investors demand for tying up money.`],
    [`私募股本`, `Private equity`, `投資於未上市公司的股本。`, `Equity investment in unlisted companies.`],
    [`創業投資`, `Venture capital`, `投資初創企業的私募股本。`, `Private equity that backs start-ups.`],
    [`槓桿收購`, `Leveraged buyout (LBO)`, `以大量借貸收購公司控制權。`, `Buying control of a company with heavy borrowing.`],
    [`普通合夥人`, `General partner (GP)`, `負責管理私募基金的一方。`, `The party that manages a private fund.`],
    [`有限合夥人`, `Limited partner (LP)`, `為私募基金提供資金的投資者。`, `An investor who provides a private fund's money.`],
    [`附帶權益`, `Carried interest`, `GP 從基金利潤中分得的部分。`, `The GP's share of a fund's profits.`],
    [`J 曲線`, `J-curve`, `私募基金累計現金流先跌後升的形狀。`, `The fall-then-rise shape of a private fund's cumulative cash flow.`],
    [`房地產投資信託`, `Real estate investment trust (REIT)`, `在交易所買賣、持有物業組合的投資工具。`, `A listed vehicle that owns a portfolio of properties.`],
    [`淨營運收入`, `Net operating income (NOI)`, `物業租金收入減去空置損失和營運開支。`, `A property's rent less vacancy and operating expenses.`],
    [`資本化率`, `Capitalisation rate`, `物業淨營運收入除以價值，類似收益率。`, `A property's NOI divided by its value, like a yield.`],
    [`正價差`, `Contango`, `遠期期貨價格高於近期價格的狀態。`, `When later futures prices are above nearer ones.`],
    [`反價差`, `Backwardation`, `遠期期貨價格低於近期價格的狀態。`, `When later futures prices are below nearer ones.`],
    [`轉倉回報`, `Roll yield`, `把到期期貨換成較遠期合約時產生的回報。`, `The return from replacing expiring futures with later contracts.`]
  ]
});
