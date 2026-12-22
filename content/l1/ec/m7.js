/* CFA Level I · Economics · LM7 — Capital Flows and the FX Market (original content) */
IF.addModule({
  id: 'ec7',
  intro: [
    `外匯市場是全球最大的金融市場，連繫各國的貿易和資本流動。本單元介紹外匯市場的功能、產品和參與者，名義匯率和實質匯率的分別以及貨幣升跌的百分比計算，不同的匯率制度和匯率怎樣影響貿易和資本流動，最後說明政府為甚麼會限制資本流動。`,
    `The foreign exchange market is the world's largest financial market and links countries' trade and capital flows. This module covers the FX market's functions, products and participants, the difference between nominal and real exchange rates and how to compute percentage currency moves, the different exchange rate regimes and how exchange rates affect trade and capital flows, and why governments restrict capital flows.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`外匯市場的功能和參與者`, `The FX market: functions and participants`],
      blocks: [
        ['p', `外匯市場主要是場外市場：交易由大型交易商銀行報價，24 小時在全球不同時區進行。它的功能是讓國際貿易和投資可以用不同貨幣結算、讓企業和投資者對沖匯率風險，亦容許投機和套利，令價格反映新資訊。`,
              `The FX market is mostly over the counter: large dealer banks quote prices and trading runs around the clock across time zones. It lets international trade and investment settle in different currencies, lets firms and investors hedge currency risk, and allows speculation and arbitrage that keep prices in line with new information.`],
        ['tbl', {
          head: [[`產品`, `Product`], [`說明`, `Description`]],
          rows: [
            [[`即期交易`, `Spot`], [`按現時匯率交易，大部分貨幣對在兩個營業日後交收；美元兌加元在一個營業日後交收`, `Trades at today's rate; most pairs settle two business days later, USD/CAD one day later`]],
            [[`遠期合約`, `Forward`], [`今天鎖定匯率，在將來某日交收`, `Locks in a rate today for settlement at a future date`]],
            [[`外匯掉期`, `FX swap`], [`同時進行一筆即期交易和一筆方向相反的遠期交易，常用於融資和延續對沖`, `A spot trade paired with an opposite forward trade, used for funding and rolling hedges`]],
            [[`期貨`, `Futures`], [`在交易所買賣的標準化遠期合約`, `Standardised forward contracts traded on an exchange`]],
            [[`期權`, `Options`], [`有權但沒有義務按指定匯率交易`, `The right, but not the obligation, to trade at a set rate`]]
          ]
        }],
        ['tbl', {
          head: [[`參與者`, `Participant`], [`角色`, `Role`]],
          rows: [
            [[`賣方：交易商銀行`, `Sell side: dealer banks`], [`為客戶報價和做市，賺取買賣差價`, `Quote and make markets for clients, earning the bid–offer spread`]],
            [[`企業`, `Corporations`], [`為進出口和海外投資兌換貨幣，並對沖風險`, `Exchange currency for trade and foreign investment, and hedge`]],
            [[`實際資金帳戶`, `Real money accounts`], [`退休基金、保險公司和互惠基金等不用槓桿的投資者`, `Unleveraged investors such as pension funds, insurers and mutual funds`]],
            [[`槓桿帳戶`, `Leveraged accounts`], [`對沖基金和商品交易顧問等，常以槓桿進行投機或套利`, `Hedge funds and commodity trading advisers, often speculating or arbitraging with leverage`]],
            [[`散戶`, `Retail`], [`旅客和個人投資者`, `Travellers and individual investors`]],
            [[`政府、中央銀行和主權財富基金`, `Governments, central banks and sovereign wealth funds`], [`管理外匯儲備，有時入市干預匯率`, `Manage reserves and sometimes intervene in the currency`]]
          ]
        }],
        ['p', `匯率報價寫成「基準貨幣/報價貨幣」：USD/CAD = 1.37 代表 1 美元可以兌換 1.37 加元，美元是基準貨幣，加元是報價貨幣。交易商會同時報出買入價（bid）和賣出價（offer）。`,
              `A quote is written base currency/price currency: USD/CAD = 1.37 means one US dollar buys 1.37 Canadian dollars, with the US dollar as the base and the Canadian dollar as the price currency. Dealers quote a bid and an offer together.`],
        ['key', `外匯市場以場外交易為主，提供即期、遠期、掉期、期貨和期權；參與者包括交易商銀行、企業、實際資金帳戶、槓桿帳戶、散戶和官方機構。`,
                `The FX market is mainly over the counter, offering spot, forwards, swaps, futures and options; its participants include dealer banks, corporations, real money and leveraged accounts, retail and official institutions.`]
      ]
    },
    {
      id: 'l2',
      title: [`名義匯率、實質匯率與百分比變動`, `Nominal and real exchange rates and percentage changes`],
      blocks: [
        ['p', `匯率上升代表基準貨幣升值、報價貨幣貶值。兩種貨幣的變動百分比並不相同，計算時要用各自的價格：`,
              `A rising quote means the base currency has appreciated and the price currency depreciated. The two percentage moves are not the same; each must be computed from its own price:`],
        ['f', `基準貨幣的變動 = S₁ ÷ S₀ − 1；報價貨幣的變動 = S₀ ÷ S₁ − 1`, `S 以每單位基準貨幣兌多少報價貨幣表示`, `S is in units of the price currency per unit of the base currency`],
        ['ex', `例子：美元兌加元由 1.35 升至 1.40`, `Example: USD/CAD rising from 1.35 to 1.40`,
              `美元兌加元升值 1.40 ÷ 1.35 − 1 = 3.70%；加元兌美元則貶值 1.35 ÷ 1.40 − 1 = −3.57%。換句話說，1 加元原本可以換 0.7407 美元，現在只換到 0.7143 美元。`,
              `The US dollar appreciated 1.40 ÷ 1.35 − 1 = 3.70% against the Canadian dollar, while the Canadian dollar depreciated 1.35 ÷ 1.40 − 1 = −3.57% against the US dollar. Put another way, one Canadian dollar used to buy US$0.7407 and now buys US$0.7143.`],
        ['w', 'cross', { usdcad: 1.35, eurusd: 1.08, later: 1.4 }],
        ['p', `名義匯率只是兩種貨幣的兌換比率；實質匯率（real exchange rate）再考慮兩國的物價水平，反映一國貨品相對另一國貨品的價格，即國際競爭力。`,
              `The nominal rate is simply the rate at which two currencies trade; the real exchange rate also accounts for the two countries' price levels, showing what one country's goods cost relative to the other's, its international competitiveness.`],
        ['f', `實質匯率 = 名義匯率 × (基準貨幣國家的物價 ÷ 報價貨幣國家的物價)`, `實質變動 ≈ 名義變動 + 基準國家通脹 − 報價國家通脹`, `Real change ≈ nominal change + base-country inflation − price-country inflation`],
        ['ex', `例子：實質匯率的變動`, `Example: a change in the real exchange rate`,
              `美元兌加元由 1.35 升至 1.40（+3.70%），同期美國通脹 2%、加拿大通脹 4%。實質匯率 = 1.40 × 1.02 ÷ 1.04 = 1.3731，只上升約 1.71%：加拿大物價升得較快，抵銷了部分加元的名義貶值，所以加拿大貨品的競爭力改善得比名義匯率顯示的少。`,
              `USD/CAD rises from 1.35 to 1.40 (+3.70%) while US inflation is 2% and Canadian inflation 4%. The real rate = 1.40 × 1.02 ÷ 1.04 = 1.3731, up only about 1.71%: faster Canadian price rises offset part of the Canadian dollar's nominal fall, so Canadian goods gained less competitiveness than the nominal move suggests.`],
        ['w', 'realfx', { s0: 1.35, s1: 1.40, ib: 2, ip: 4 }],
        ['key', `基準貨幣的變動 = S₁ ÷ S₀ − 1，報價貨幣的變動 = S₀ ÷ S₁ − 1；實質匯率按兩國物價調整，反映競爭力的變化。`,
                `The base currency moves by S₁ ÷ S₀ − 1 and the price currency by S₀ ÷ S₁ − 1; the real exchange rate adjusts for both price levels and tracks competitiveness.`]
      ]
    },
    {
      id: 'l3',
      title: [`匯率制度及其對貿易和資本流動的影響`, `Exchange rate regimes and their effects on trade and capital flows`],
      blocks: [
        ['tbl', {
          head: [[`制度（由最固定到最靈活）`, `Regime (most fixed to most flexible)`], [`說明`, `Description`]],
          rows: [
            [[`沒有獨立法定貨幣`, `No separate legal tender`], [`使用其他國家的貨幣（美元化），或加入貨幣同盟，例如厄瓜多爾使用美元、歐元區國家使用歐元`, `Using another country's currency (dollarisation) or joining a monetary union, as Ecuador uses the US dollar and euro area members the euro`]],
            [[`貨幣發行局`, `Currency board`], [`法例規定本幣按固定匯率以外幣十足支持，例如香港`, `By law the currency is fully backed by a foreign currency at a fixed rate, as in Hong Kong`]],
            [[`傳統固定匯率`, `Conventional fixed peg`], [`把匯率維持在中心匯率上下的窄幅範圍，中央銀行入市維持`, `Holds the rate in a narrow band around a central rate, with the central bank intervening`]],
            [[`目標區`, `Target zone`], [`與固定匯率相似，但容許較闊的波動範圍`, `Like a peg but with a wider band`]],
            [[`爬行釘住和爬行區間`, `Crawling peg and crawling band`], [`按預定規則或通脹差距定期調整中心匯率或區間`, `The central rate or band is reset periodically by a rule or the inflation gap`]],
            [[`管理浮動`, `Managed float`], [`沒有明確目標，但中央銀行會干預以影響匯率`, `No explicit target, but the central bank intervenes to influence the rate`]],
            [[`自由浮動`, `Independently floating`], [`由市場決定匯率，干預只為穩定失序的市場，例如加元和美元`, `The market sets the rate, with intervention only to calm disorderly markets, as for the Canadian and US dollars`]]
          ]
        }],
        ['p', `不可能三角（impossible trinity）指出，一個國家不能同時擁有固定匯率、資本自由流動和獨立的貨幣政策，只能三選二。香港選擇了固定匯率和資本自由流動，所以利率跟隨美國；加拿大選擇了資本自由流動和獨立的貨幣政策，所以讓匯率浮動。`,
              `The impossible trinity says a country cannot have a fixed exchange rate, free capital movement and an independent monetary policy all at once; it can choose two. Hong Kong chose the fixed rate and free capital flows, so its rates follow the US; Canada chose free capital flows and independent monetary policy, so it lets its currency float.`],
        ['h3', `匯率與貿易差額`, `Exchange rates and the trade balance`],
        ['p', `本幣貶值令出口在外國變得便宜、進口在本地變得昂貴。但貿易差額是否改善，要看需求有多大彈性：馬歇爾–勒納條件（Marshall–Lerner condition）指出，在貿易大致平衡時，出口需求彈性和進口需求彈性之和大於 1，貶值才會改善貿易差額。短期內合約價格和數量來不及調整，貿易差額可能先轉差、之後才改善，形成 J 曲線（J-curve）。`,
              `A depreciation makes exports cheaper abroad and imports dearer at home. Whether the trade balance improves depends on elasticities: the Marshall–Lerner condition says that, starting near balanced trade, a depreciation improves the balance only if the export and import demand elasticities add up to more than 1. In the short run contracted prices and volumes cannot adjust, so the balance may first worsen and improve only later, tracing a J-curve.`],
        ['f', `X − M = (S − I) + (T − G)`, `吸收方法：貿易差額等於私人儲蓄減投資，加上財政結餘`, `The absorption approach: the trade balance equals private saving minus investment plus the budget balance`],
        ['p', `吸收方法提醒我們，貿易差額最終取決於國民儲蓄和投資。經濟已經全民就業時，貶值要改善貿易差額，必須同時令國內支出相對收入減少，否則只會推高本地物價。`,
              `The absorption approach is a reminder that the trade balance ultimately reflects national saving and investment. With the economy at full employment, a depreciation improves the trade balance only if domestic spending falls relative to income; otherwise it just pushes up local prices.`],
        ['p', `資本流動亦影響匯率：利率較高、增長前景較好或風險較低的國家吸引資金流入，令貨幣升值；資金突然撤走則令貨幣急跌。經常帳赤字需要金融帳的資金淨流入支持，所以依賴短期外資的國家在市場情緒轉差時特別脆弱。`,
              `Capital flows move exchange rates too: countries with higher rates, better growth prospects or lower risk attract inflows that lift their currencies, while a sudden exit sends them sharply lower. A current account deficit has to be funded by net inflows on the financial account, so countries that rely on short-term foreign money are especially vulnerable when sentiment turns.`],
        ['key', `匯率制度由完全固定到自由浮動；不可能三角只能三選二。貶值改善貿易差額需要足夠的需求彈性（馬歇爾–勒納條件），短期可能出現 J 曲線。`,
                `Regimes run from fully fixed to freely floating, and the impossible trinity allows only two of three goals. A depreciation improves the trade balance only with enough demand elasticity (the Marshall–Lerner condition), possibly after a J-curve.`]
      ]
    },
    {
      id: 'l4',
      title: [`資本管制`, `Capital controls`],
      blocks: [
        ['p', `資本管制（capital controls）是政府對跨境資金流入或流出的限制。雖然資本自由流動有助資金流向回報最高的地方，政府仍然可能因為以下原因而限制資金流動：`,
              `Capital controls are government limits on money flowing into or out of the country. Free capital movement helps money go where returns are highest, but governments may still restrict it for these reasons:`],
        ['ul', [`<b>保護匯率</b>：防止投機者衝擊固定匯率或令貨幣急跌。`,
                `<b>抑制熱錢</b>：大量短期資金流入可能推高資產價格和信貸，形成泡沫。`,
                `<b>防止資金外逃</b>：危機時阻止資金大舉撤走，爭取時間穩定經濟。`,
                `<b>保留貨幣政策獨立性</b>：在管理匯率的同時，可以按本地需要調整利率。`,
                `<b>保護策略性行業和國家安全</b>：限制外資收購重要企業或基建。`,
                `<b>把儲蓄留在國內投資</b>。`],
              [`<b>Protecting the exchange rate</b>: stopping speculators from breaking a peg or crashing the currency.`,
               `<b>Curbing hot money</b>: large short-term inflows can inflate asset prices and credit into bubbles.`,
               `<b>Preventing capital flight</b>: halting a rush for the exit in a crisis to buy time to stabilise the economy.`,
               `<b>Keeping monetary independence</b>: setting rates for local needs while managing the exchange rate.`,
               `<b>Protecting strategic industries and national security</b>: limiting foreign takeovers of key firms or infrastructure.`,
               `<b>Keeping savings at home for domestic investment</b>.`]],
        ['tbl', {
          head: [[`工具`, `Tool`], [`例子`, `Example`]],
          rows: [
            [[`對資金流入或流出徵稅`, `Taxes on inflows or outflows`], [`對短期外資或資金匯出收取稅項`, `Levies on short-term foreign money or on money sent abroad`]],
            [[`對流入資金設無息準備金`, `Unremunerated reserve requirements on inflows`], [`智利在 1990 年代要求部分外來資金把一定比例無息存放於中央銀行`, `Chile in the 1990s required part of certain inflows to be held at the central bank without interest`]],
            [[`審批和數量限制`, `Approvals and quantity limits`], [`限制外資持有某些行業或資產的比例，或要求事先審批`, `Caps on foreign ownership in some sectors or assets, or prior approval`]],
            [[`禁止或限制匯出資金`, `Bans or limits on taking money out`], [`馬來西亞 1998 年、冰島 2008 年和塞浦路斯 2013 年都在危機中限制資金流出`, `Malaysia in 1998, Iceland in 2008 and Cyprus in 2013 all limited outflows during crises`]]
          ]
        }],
        ['p', `資本管制也有代價：資金的分配效率下降、融資成本上升、外來直接投資和投資者信心受損，而且管制往往會被繞過，亦可能令政府延遲必要的改革。國際貨幣基金組織的立場已經變得較為務實，認為在某些情況下（例如資金急劇流入或危機時），臨時的資本流動管理措施可以是政策組合的一部分，但不應取代必要的宏觀調整。`,
              `Controls have costs too: money is allocated less efficiently, funding costs rise, foreign direct investment and investor confidence suffer, controls are often evaded, and they can let governments delay needed reforms. The IMF's position has become more pragmatic, accepting that temporary capital flow management measures can be part of the policy mix in some cases, such as surging inflows or a crisis, but should not replace needed macroeconomic adjustment.`],
        ['ex', `例子：冰島的資本管制`, `Example: Iceland's capital controls`,
              `2008 年冰島三大銀行倒閉後，克朗急跌，政府實施資本管制，阻止外國投資者把資金匯走，令匯率和經濟得以穩定。管制維持了多年，至 2017 年才大致取消。`,
              `After Iceland's three big banks collapsed in 2008 and the króna plunged, the government imposed capital controls to stop foreign investors pulling money out, which helped stabilise the currency and the economy. The controls stayed in place for years and were largely lifted only in 2017.`],
        ['key', `政府以資本管制保護匯率、抑制熱錢、防止資金外逃和保留政策獨立性；代價是效率下降、成本上升和投資者信心受損。`,
                `Governments use capital controls to protect the currency, curb hot money, stop capital flight and keep policy independence; the costs are lower efficiency, higher funding costs and weaker investor confidence.`]
      ]
    }
  ],
  quiz: [
    [`外匯掉期是甚麼？`, `What is an FX swap?`,
      [[`即期交易加方向相反的遠期交易`, `A spot trade paired with an opposite forward`], [`按指定匯率兌換貨幣的權利`, `The right to exchange at a set rate`], [`在交易所買賣的標準化合約`, `A standardised contract traded on an exchange`]], 0,
      `外匯掉期常用於融資和延續對沖。`, `FX swaps are used for funding and rolling hedges.`],
    [`「實際資金帳戶」是指哪一類參與者？`, `Which participants are "real money" accounts?`,
      [[`使用槓桿的對沖基金`, `Hedge funds that invest with borrowed money`], [`退休基金等不用槓桿的投資者`, `Unleveraged investors such as pension funds`], [`入市干預的中央銀行`, `Central banks that intervene in the market`]], 1,
      `實際資金帳戶包括退休基金、保險公司和互惠基金。`, `They include pension funds, insurers and mutual funds.`],
    [`美元兌加元由 1.30 升至 1.43。加元兌美元變動了多少？`, `USD/CAD rises from 1.30 to 1.43. How much did the Canadian dollar move against the US dollar?`,
      [[`−10.00%`, `−10.00%`], [`+10.00%`, `+10.00%`], [`−9.09%`, `−9.09%`]], 2,
      `1.30 ÷ 1.43 − 1 = −9.09%；美元則升值 10%。`, `1.30 ÷ 1.43 − 1 = −9.09%, while the US dollar rose 10%.`],
    [`名義美元兌加元不變，但加拿大通脹高於美國。實質美元兌加元會怎樣？`, `Nominal USD/CAD is unchanged but Canadian inflation exceeds US inflation. What happens to the real USD/CAD rate?`,
      [[`下跌：美元實質貶值`, `It falls: the US dollar depreciates in real terms`], [`上升：美元實質升值`, `It rises: the US dollar appreciates in real terms`], [`不會改變`, `It does not change`]], 0,
      `實質匯率 = 名義匯率 × 美國物價 ÷ 加拿大物價，加拿大物價升得較快，比率下降。`, `Real rate = nominal × US prices ÷ Canadian prices, which falls as Canadian prices rise faster.`],
    [`不可能三角是指甚麼？`, `What is the impossible trinity?`,
      [[`固定匯率、資本流動自由和貨幣政策獨立只能三選二`, `Only two of a peg, free capital flows and monetary independence`], [`利率、通脹和經濟增長三者不能同時上升`, `Interest rates, inflation and growth cannot all rise together`], [`出口、進口和國民儲蓄三者必須相等`, `Exports, imports and national saving must all be equal`]], 0,
      `一個國家只能在三者中選兩個。`, `A country can choose only two of the three.`],
    [`貨幣發行局制度的特點是甚麼？`, `What marks a currency board?`,
      [[`中央銀行可以自由決定利率`, `The central bank is free to set interest rates as it likes`], [`本幣以外幣十足支持，按固定匯率兌換`, `The currency is fully backed by foreign currency at a fixed rate`], [`匯率完全由市場決定`, `The market alone sets the exchange rate, with no official role`]], 1,
      `香港是貨幣發行局的例子，利率因此跟隨美國。`, `Hong Kong is an example, so its rates follow the US.`],
    [`按馬歇爾–勒納條件，貶值在甚麼情況下會改善貿易差額？`, `Under the Marshall–Lerner condition, when does a depreciation improve the trade balance?`,
      [[`出口需求完全沒有彈性的時候`, `When export demand is completely inelastic`], [`進口量大於出口量的時候`, `When imports exceed exports`], [`兩個需求彈性之和大於 1 時`, `When export and import elasticities sum to more than 1`]], 2,
      `需求要足夠有彈性，數量的改善才抵銷得了價格的變化。`, `Demand must be elastic enough for volumes to outweigh the price effect.`],
    [`政府對資金流入設限，最常見的理由是甚麼？`, `What is a common reason for a government to restrict capital inflows?`,
      [[`吸引更多短期投機資金`, `To attract more short-term speculative money`], [`抑制推高資產泡沫的熱錢`, `To curb hot money that inflates asset bubbles`], [`令貨幣長期大幅升值`, `To make the currency rise sharply for good`]], 1,
      `大量短期資金流入可能推高資產價格和信貸。`, `Large short-term inflows can inflate asset prices and credit.`]
  ],
  terms: [
    [`外匯市場`, `Foreign exchange market`, `買賣不同貨幣的市場，主要是場外交易。`, `The market for trading currencies, mostly over the counter.`],
    [`外匯掉期`, `FX swap`, `一筆即期交易加一筆方向相反的遠期交易。`, `A spot trade paired with an opposite forward trade.`],
    [`實際資金帳戶`, `Real money accounts`, `退休基金、保險公司和互惠基金等不用槓桿的投資者。`, `Unleveraged investors such as pension funds, insurers and mutual funds.`],
    [`槓桿帳戶`, `Leveraged accounts`, `以槓桿投資的對沖基金和商品交易顧問等。`, `Hedge funds, commodity trading advisers and others investing with leverage.`],
    [`基準貨幣`, `Base currency`, `匯率報價中以一單位計算的貨幣。`, `The currency counted in units of one in a quote.`],
    [`報價貨幣`, `Price currency`, `匯率報價中用來表示價格的貨幣。`, `The currency in which a quote expresses the price.`],
    [`實質匯率`, `Real exchange rate`, `按兩國物價調整的匯率，反映國際競爭力。`, `An exchange rate adjusted for both price levels, reflecting competitiveness.`],
    [`美元化`, `Dollarization`, `以另一國的貨幣作為本國的法定貨幣。`, `Using another country's currency as legal tender.`],
    [`固定匯率`, `Fixed peg`, `把匯率維持在中心匯率附近窄幅範圍的制度。`, `A regime holding the rate in a narrow band around a central rate.`],
    [`爬行釘住`, `Crawling peg`, `按規則定期調整中心匯率的固定匯率制度。`, `A peg whose central rate is reset periodically by a rule.`],
    [`管理浮動`, `Managed float`, `沒有明確目標但中央銀行會干預的浮動匯率。`, `A float with no explicit target in which the central bank intervenes.`],
    [`馬歇爾–勒納條件`, `Marshall–Lerner condition`, `出口和進口需求彈性之和大於 1 時，貶值才會改善貿易差額。`, `A depreciation improves the trade balance only if export and import elasticities sum to more than 1.`],
    [`J 曲線`, `J-curve`, `貶值後貿易差額先轉差、後改善的路徑。`, `The path of a trade balance that worsens after a depreciation before improving.`],
    [`吸收方法`, `Absorption approach`, `以國民儲蓄和投資分析貿易差額的方法。`, `Analysing the trade balance through national saving and investment.`],
    [`資本管制`, `Capital controls`, `政府對跨境資金流動的限制。`, `Government limits on cross-border capital flows.`],
    [`熱錢`, `Hot money`, `追逐短期回報、隨時撤走的資金。`, `Money chasing short-term returns that can leave at any moment.`]
  ]
});
