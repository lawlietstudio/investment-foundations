/* Course 4 · Module 3 — Economics of International Trade (original content) */
IF.addModule({
  id: 'c4m3',
  intro: [
    `國際貿易和資金流動把各國經濟連在一起。本單元講解進出口和貿易壁壘、比較優勢、國際收支、匯率制度、影響匯率的因素，以及外匯市場怎樣運作。`,
    `International trade and capital flows tie national economies together. This module covers imports, exports and trade barriers, comparative advantage, the balance of payments, exchange rate systems, what drives currency values, and how the foreign exchange market works.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`進口與出口`, `Imports and exports`],
      blocks: [
        ['p', `出口（exports）是本國賣給外國的商品和服務，進口（imports）是從外國購買的商品和服務。兩者之差是淨出口，也是 GDP 的組成部分。貿易包括實物商品，也包括服務，例如旅遊、運輸、金融和軟件。`,
              `Exports are goods and services sold abroad; imports are those bought from abroad. The difference is net exports, a component of GDP. Trade covers physical goods and also services such as tourism, transport, finance and software.`],
        ['h3', `貿易的好處與代價`, `Benefits and costs of trade`],
        ['ul', [
          `<b>好處</b>：各國專注生產自己最擅長的產品，提高整體產出；企業可以擴大規模；消費者有更多選擇和更低的價格；競爭推動創新。`,
          `<b>代價</b>：面對進口競爭的行業可能裁員或倒閉，受影響的工人和地區要經歷調整；過度依賴外國供應也可能帶來供應鏈風險。`
        ], [
          `<b>Benefits</b>: countries specialise in what they do best, raising total output; firms gain scale; consumers get more choice and lower prices; competition spurs innovation.`,
          `<b>Costs</b>: industries facing import competition may cut jobs or close, and affected workers and regions must adjust; heavy reliance on foreign supply can also create supply-chain risk.`
        ]],
        ['h3', `貿易壁壘`, `Trade barriers`],
        ['tbl', {
          head: [[`壁壘`, `Barrier`], [`做法`, `How it works`]],
          rows: [
            [[`關稅`, `Tariff`], [`對進口貨徵稅，令進口貨變貴`, `A tax on imports that makes them dearer`]],
            [[`配額`, `Quota`], [`限制進口的數量`, `A limit on the quantity imported`]],
            [[`補貼`, `Subsidy`], [`政府資助本國生產商，令它們更具競爭力`, `Government support that makes domestic producers more competitive`]],
            [[`非關稅壁壘`, `Non-tariff barriers`], [`繁複的標準、檢驗、牌照或本地含量規定`, `Complex standards, inspections, licences or local-content rules`]]
          ]
        }],
        ['p', `關稅令本國生產商受惠、政府增加收入，但消費者和使用進口原料的企業要付出更高價格；整體而言，經濟效率通常會下降。對方國家亦可能採取報復性關稅。`,
              `A tariff helps domestic producers and raises government revenue, but consumers and firms using imported inputs pay more; overall economic efficiency usually falls. Trading partners may also retaliate with tariffs of their own.`],
        ['p', `為減少壁壘，各國透過世界貿易組織（WTO）和自由貿易協定推動貿易。加拿大參與的主要協定包括加美墨協定（CUSMA）、加歐全面經濟貿易協定（CETA）和跨太平洋夥伴全面進步協定（CPTPP）。`,
              `To lower barriers, countries trade under the World Trade Organization (WTO) and free trade agreements. Canada's main agreements include the Canada–United States–Mexico Agreement (CUSMA), the Comprehensive Economic and Trade Agreement with the EU (CETA) and the Comprehensive and Progressive Agreement for Trans-Pacific Partnership (CPTPP).`],
        ['ca', `美國是加拿大最大的貿易夥伴。CUSMA 於 2020 年 7 月 1 日生效。2025 年起美國對多國加徵關稅：符合 CUSMA 原產地規則的加拿大商品大多獲豁免，但美國以國家安全為由對鋼、鋁、汽車和木材等行業徵收的關稅仍然適用於加拿大產品，加拿大亦對美國鋼鋁徵收反制附加稅。在 2026 年 7 月 1 日的首次聯合檢討中，美國沒有同意按現有形式延續 CUSMA，協定因此進入每年檢討的程序，但仍然有效至 2036 年。相關情況仍在變化。`,
              `The United States is Canada's largest trading partner. CUSMA took effect on 1 July 2020. From 2025 the US raised tariffs on many countries: most Canadian goods that meet CUSMA's rules of origin were exempted, but US national-security tariffs on sectors such as steel, aluminum, autos and lumber still apply to Canadian products, and Canada imposed counter-surtaxes on US steel and aluminum. At the first joint review on 1 July 2026, the US did not agree to extend CUSMA in its current form, so the agreement moved into annual reviews; it remains in force until 2036. The situation continues to evolve.`],
        ['w', 'sort', {
          cats: [[`關稅`, `Tariff`], [`配額`, `Quota`], [`補貼`, `Subsidy`], [`非關稅壁壘`, `Non-tariff barrier`]],
          items: [
            { t: [`對進口鋼材徵收 25% 的稅`, `A 25% tax on imported steel`], c: 0, x: [`對進口貨徵稅就是關稅。`, `A tax on imports is a tariff.`] },
            { t: [`每年只准進口 10 萬噸糖`, `Sugar imports capped at 100,000 tonnes a year`], c: 1, x: [`限制數量就是配額。`, `Limiting quantity is a quota.`] },
            { t: [`政府資助本國的電動車生產商`, `Government grants to domestic electric-vehicle makers`], c: 2, x: [`資助本國生產商屬補貼。`, `Support for domestic producers is a subsidy.`] },
            { t: [`要求進口食品通過與國際標準不同的繁複檢驗`, `Imported food must pass complex inspections that differ from international standards`], c: 3, x: [`以規例和標準限制進口。`, `Rules and standards restrict imports.`] },
            { t: [`規定政府採購的車輛須有一定比例在本地製造`, `Government-bought vehicles must contain a set share of local content`], c: 3, x: [`本地含量規定是非關稅壁壘。`, `A local-content rule is a non-tariff barrier.`] }
          ]
        }],
        ['key', `貿易令各國可以專門化、提高產出和增加選擇，但受進口競爭影響的行業要調整；貿易壁壘包括關稅、配額、補貼和非關稅壁壘。`,
                `Trade lets countries specialise, raising output and choice, though industries facing imports must adjust; barriers include tariffs, quotas, subsidies and non-tariff measures.`]
      ]
    },
    {
      id: 'l2',
      title: [`國家之間的比較優勢`, `Comparative advantages among countries`],
      blocks: [
        ['p', `如果一個國家用較少資源就能生產某種產品，它在該產品上有絕對優勢（absolute advantage）。但貿易能否互利，關鍵在於比較優勢（comparative advantage）：生產該產品的機會成本較低。`,
              `A country that can produce a good with fewer resources has an absolute advantage in it. But whether trade benefits both sides depends on comparative advantage: having a lower opportunity cost of producing the good.`],
        ['ex', `例子：小麥與機器`, `Example: wheat and machines`,
              `甲國每名工人一年可以生產 10 噸小麥或 5 台機器；乙國可以生產 6 噸小麥或 6 台機器。甲國生產 1 台機器要放棄 2 噸小麥，乙國只需放棄 1 噸，所以乙國在機器上有比較優勢；反過來，甲國生產小麥的機會成本較低。兩國各自專門生產自己有比較優勢的產品，再互相交換，總產量就會增加，雙方都得益。`,
              `In Country A, a worker can produce 10 tonnes of wheat or 5 machines a year; in Country B, 6 tonnes of wheat or 6 machines. For A, one machine costs 2 tonnes of wheat; for B, only 1 tonne. So B has the comparative advantage in machines, and A, with the lower opportunity cost, in wheat. If each specialises in its comparative advantage and they trade, total output rises and both gain.`],
        ['p', `留意即使一個國家在兩種產品上都有絕對優勢，雙方仍然可以從貿易中得益，因為比較優勢取決於機會成本。用下面的計算器修改兩國的生產力，看看結論怎樣改變。`,
              `Even a country with an absolute advantage in both goods can gain from trade, because comparative advantage depends on opportunity cost. Change the two countries' productivity below and watch the conclusions change.`],
        ['w', 'compadv', { ax: 10, ay: 5, bx: 6, by: 6 }],
        ['h3', `比較優勢從哪裏來？`, `Where does comparative advantage come from?`],
        ['ul', [
          `<b>天然資源</b>：例如石油、礦產、森林和耕地。`,
          `<b>生產要素的豐富程度</b>：勞動力充裕的國家傾向出口勞動密集型產品，資本充裕的國家傾向出口資本密集型產品。`,
          `<b>技術和技能</b>：教育、研發和產業聚集帶來的專長。`,
          `<b>氣候和地理</b>：影響農業和旅遊業。`
        ], [
          `<b>Natural resources</b>: oil, minerals, forests and farmland.`,
          `<b>Factor endowments</b>: labour-rich countries tend to export labour-intensive goods, capital-rich countries capital-intensive ones.`,
          `<b>Technology and skills</b>: expertise from education, research and industry clusters.`,
          `<b>Climate and geography</b>: shaping agriculture and tourism.`
        ]],
        ['ca', `加拿大擁有豐富的天然資源，能源、礦產、林木和農產品都是主要出口；同時在航空、金融服務和資訊科技等領域亦有專長。`,
              `Canada's rich natural resources make energy, minerals, forest products and farm goods major exports; it also has strengths in aerospace, financial services and information technology.`],
        ['key', `比較優勢取決於機會成本，而不是絕對生產力；各國專門生產有比較優勢的產品再交易，總產出增加，雙方都可以得益。`,
                `Comparative advantage depends on opportunity cost, not absolute productivity; when countries specialise in their comparative advantages and trade, total output rises and both can gain.`]
      ]
    },
    {
      id: 'l3',
      title: [`國際收支`, `Balance of payments`],
      blocks: [
        ['p', `國際收支（balance of payments）記錄一個國家與世界其他地方在一段時間內的所有經濟交易，分為三個帳戶：`, `The balance of payments records all of a country's economic transactions with the rest of the world over a period, in three accounts:`],
        ['tbl', {
          head: [[`帳戶`, `Account`], [`內容`, `What it records`]],
          rows: [
            [[`經常帳`, `Current account`], [`商品和服務貿易；投資收益（利息、股息）；經常轉移（例如匯款、外援）`, `Trade in goods and services; investment income (interest, dividends); current transfers such as remittances and aid`]],
            [[`資本帳`, `Capital account`], [`規模較小，例如債務減免和非生產資產的轉移`, `Small items such as debt forgiveness and transfers of non-produced assets`]],
            [[`金融帳`, `Financial account`], [`跨境投資：直接投資、證券投資、其他投資（例如銀行貸款）和央行儲備`, `Cross-border investment: direct investment, portfolio investment, other investment such as bank loans, and central bank reserves`]]
          ]
        }],
        ['p', `國際收支採用複式記帳，所以在概念上總和為零（實際上會有統計誤差和遺漏）。經常帳赤字代表一個國家的支出多於收入，差額要靠金融帳的資金淨流入彌補，例如外國人購買本國的債券或在本國投資設廠。`,
              `The balance of payments uses double-entry bookkeeping, so in principle it sums to zero (in practice there are errors and omissions). A current account deficit means a country spends more abroad than it earns, and the gap is financed by net inflows on the financial account, such as foreigners buying its bonds or building factories there.`],
        ['p', `經常帳也反映國內儲蓄與投資的關係：經常帳餘額等於國民儲蓄減去國內投資。儲蓄不足以支持投資的國家，就要向外國借錢。`,
              `The current account also mirrors saving and investment: the current account balance equals national saving minus domestic investment. A country that saves too little to fund its investment must borrow from abroad.`],
        ['w', 'sort', {
          cats: [[`經常帳`, `Current account`], [`金融帳`, `Financial account`]],
          items: [
            { t: [`加拿大木材公司向美國出口木材`, `A Canadian lumber company exports to the US`], c: 0, x: [`商品貿易屬經常帳。`, `Trade in goods is on the current account.`] },
            { t: [`加拿大旅客在佛羅里達州消費`, `Canadian tourists spend money in Florida`], c: 0, x: [`旅遊屬服務貿易。`, `Tourism is trade in services.`] },
            { t: [`加拿大退休基金購買美國股票`, `A Canadian pension fund buys US shares`], c: 1, x: [`這是跨境的證券投資。`, `This is cross-border portfolio investment.`] },
            { t: [`外國汽車公司在安大略省興建工廠`, `A foreign car maker builds a plant in Ontario`], c: 1, x: [`這是外國直接投資。`, `This is foreign direct investment.`] },
            { t: [`加拿大投資者收到美國股票的股息`, `A Canadian investor receives dividends on US shares`], c: 0, x: [`投資收益屬經常帳（初次收入）。`, `Investment income is on the current account (primary income).`] },
            { t: [`新移民把錢匯回家鄉供養家人`, `A newcomer sends money home to support family`], c: 0, x: [`匯款屬經常轉移（二次收入）。`, `Remittances are current transfers (secondary income).`] }
          ]
        }],
        ['key', `國際收支包括經常帳、資本帳和金融帳，總和在概念上為零；經常帳赤字要靠金融帳的資金淨流入彌補，並反映國內儲蓄少於投資。`,
                `The balance of payments has current, capital and financial accounts that sum to zero in principle; a current account deficit is financed by net financial inflows and reflects saving below investment.`]
      ]
    },
    {
      id: 'l4',
      title: [`匯率制度`, `Foreign exchange rate systems`],
      blocks: [
        ['p', `每個國家都要選擇怎樣管理自己貨幣的匯率。按下面的按鈕了解主要的匯率制度。`, `Every country must decide how to manage its currency's exchange rate. Use the buttons below to explore the main systems.`],
        ['w', 'tabs', {
          tabs: [
            { t: [`自由浮動`, `Free float`], body: [
              [`匯率由外匯市場的供求決定，中央銀行很少干預，可以獨立運用貨幣政策。`, `The exchange rate is set by supply and demand in the currency market; the central bank rarely intervenes and keeps an independent monetary policy.`]
            ], ex: [`加元自 1970 年起實行浮動匯率；美元、日圓和英鎊亦屬浮動貨幣。`, `The Canadian dollar has floated since 1970; the US dollar, yen and pound also float.`] },
            { t: [`有管理的浮動`, `Managed float`], body: [
              [`匯率大致由市場決定，但中央銀行會不時入市，以減少過度波動或影響匯率走勢。`, `The rate is mostly market-driven, but the central bank intervenes from time to time to dampen swings or steer the rate.`]
            ] },
            { t: [`固定匯率`, `Fixed peg`], body: [
              [`本幣與另一種貨幣（或一籃子貨幣）掛鈎，中央銀行用外匯儲備買賣本幣以維持匯率。`, `The currency is pegged to another currency or a basket, and the central bank buys and sells its currency with reserves to hold the rate.`],
              [`好處是匯率穩定，有利貿易和投資；代價是不能獨立制定利率，並要有足夠的外匯儲備，否則可能遭到投機衝擊。`, `It offers stability for trade and investment, at the cost of an independent interest rate policy and the need for ample reserves to fend off speculative attacks.`]
            ] },
            { t: [`貨幣發行局`, `Currency board`], body: [
              [`一種嚴格的固定匯率：每發行一單位本幣，都要有十足的外幣儲備支持，並按固定匯率兌換。`, `A strict peg: every unit of local currency issued must be fully backed by foreign reserves and convertible at a fixed rate.`]
            ], ex: [`香港的聯繫匯率制度自 1983 年起實行，港元與美元掛鈎；自 2005 年起，金管局在 7.75 至 7.85 港元兌 1 美元的範圍內作出兌換保證。`, `Hong Kong's Linked Exchange Rate System has pegged the Hong Kong dollar to the US dollar since 1983; since 2005 the HKMA has guaranteed convertibility within a band of HK$7.75 to HK$7.85 per US dollar.`] },
            { t: [`美元化與貨幣聯盟`, `Dollarisation and currency unions`], body: [
              [`美元化是直接以外國貨幣作為法定貨幣，例如厄瓜多爾和薩爾瓦多使用美元。`, `Dollarisation means using a foreign currency as legal tender, as Ecuador and El Salvador use the US dollar.`],
              [`貨幣聯盟是多國共用一種貨幣和一間中央銀行，例如歐元區由歐洲央行制定貨幣政策。`, `A currency union shares one currency and one central bank, as the euro area does under the European Central Bank.`]
            ] }
          ]
        }],
        ['h3', `不可能三角`, `The impossible trinity`],
        ['p', `一個國家不能同時擁有以下三樣：固定匯率、資本自由流動和獨立的貨幣政策，最多只能揀兩樣。例如香港選擇固定匯率和資本自由流動，所以利率大致跟隨美國；加拿大選擇資本自由流動和獨立的貨幣政策，所以匯率浮動。`,
              `A country cannot have all three of a fixed exchange rate, free capital movement and an independent monetary policy; it can have at most two. Hong Kong chose a fixed rate and free capital flows, so its interest rates largely follow US rates; Canada chose free capital flows and an independent monetary policy, so its currency floats.`],
        ['key', `匯率制度由自由浮動、有管理的浮動、固定匯率、貨幣發行局到美元化和貨幣聯盟；不可能三角指固定匯率、資本自由流動和獨立貨幣政策只能三揀二。`,
                `Exchange rate systems range from free floats and managed floats to pegs, currency boards, dollarisation and currency unions; the impossible trinity says a country can have only two of a fixed rate, free capital flows and independent monetary policy.`]
      ]
    },
    {
      id: 'l5',
      title: [`貨幣的價值`, `Value of currencies`],
      blocks: [
        ['p', `浮動匯率由外匯的供求決定。影響一種貨幣價值的主要因素包括：`, `Floating exchange rates are set by supply and demand for currencies. The main forces behind a currency's value are:`],
        ['tbl', {
          head: [[`因素`, `Factor`], [`一般的影響`, `Typical effect`]],
          rows: [
            [[`利率差異`, `Interest rate differentials`], [`利率較高（或預期加息）的貨幣吸引資金流入，傾向升值`, `Higher (or rising) rates attract inflows, so the currency tends to strengthen`]],
            [[`通脹差異`, `Inflation differentials`], [`長期而言，通脹較高的貨幣傾向貶值，以維持購買力平價`, `Over the long run, higher-inflation currencies tend to weaken, in line with purchasing power parity`]],
            [[`經濟增長與經常帳`, `Growth and the current account`], [`強勁增長和持續的經常帳盈餘通常支持貨幣`, `Strong growth and persistent current account surpluses usually support a currency`]],
            [[`風險情緒`, `Risk sentiment`], [`市場恐慌時，資金流向美元、瑞士法郎和日圓等避險貨幣`, `In market panics, money flows to safe havens such as the US dollar, Swiss franc and yen`]],
            [[`商品價格`, `Commodity prices`], [`商品出口國的貨幣常隨商品價格變動`, `Commodity exporters' currencies often move with commodity prices`]],
            [[`政府和央行行動`, `Government and central bank action`], [`入市干預、資本管制和政治不確定性`, `Intervention, capital controls and political uncertainty`]]
          ]
        }],
        ['h3', `購買力平價`, `Purchasing power parity`],
        ['p', `購買力平價（purchasing power parity, PPP）認為，長期而言，同一籃子商品在不同國家的價格換算成同一貨幣後應該相若。相對購買力平價則指，兩國的通脹差異大致等於匯率的預期變動。《經濟學人》的「巨無霸指數」就是以漢堡包價格粗略比較各國貨幣是否被高估或低估。購買力平價在短期內往往不成立，但對長期走勢有參考價值。`,
              `Purchasing power parity (PPP) holds that, over the long run, the same basket of goods should cost about the same in different countries once converted into one currency. Relative PPP says the inflation difference between two countries roughly equals the expected change in their exchange rate. The Economist's Big Mac index uses burger prices as a rough check on whether currencies are over- or undervalued. PPP often fails in the short run but is a useful long-run guide.`],
        ['h3', `利率平價與遠期匯率`, `Interest rate parity and forward rates`],
        ['p', `拋補利率平價（covered interest rate parity）指出，遠期匯率會令兩種貨幣在鎖定匯率後的回報相同，否則就有無風險套利。所以利率較高的貨幣，在遠期市場會以折讓報價。用下面的計算器試試不同的利率。`,
              `Covered interest rate parity says forward rates make returns in two currencies equal once the exchange rate is locked in; otherwise there would be riskless arbitrage. So the higher-rate currency trades at a forward discount. Try different interest rates below.`],
        ['w', 'fxfwd', { spot: 1.37, rp: 3, rb: 4, months: 12 }],
        ['warn', `遠期匯率不是對將來即期匯率的預測，它只反映兩種貨幣的利率差異。借入低息貨幣、投資高息貨幣而不對沖匯率的「套息交易」（carry trade），在匯率急劇逆轉時可能造成巨大虧損。`,
                 `A forward rate is not a forecast of the future spot rate; it reflects only the interest rate gap. A carry trade — borrowing a low-rate currency to invest in a high-rate one without hedging — can suffer heavy losses when exchange rates reverse sharply.`],
        ['ca', `加拿大是主要的能源出口國，加元（俗稱 loonie）常隨油價變動，被視為商品貨幣；加美兩國的利率差異亦是影響加元兌美元匯率的重要因素。`,
              `Canada is a major energy exporter, so the Canadian dollar, nicknamed the loonie, often moves with oil prices and is seen as a commodity currency; the gap between Canadian and US interest rates is another key driver of the exchange rate.`],
        ['key', `匯率受利率、通脹、增長、經常帳、風險情緒和商品價格影響；購買力平價是長期參考；拋補利率平價決定遠期匯率，高息貨幣以遠期折讓報價。`,
                `Exchange rates respond to interest rates, inflation, growth, the current account, risk sentiment and commodity prices; PPP is a long-run guide; covered interest parity sets forward rates, so higher-rate currencies trade at a forward discount.`]
      ]
    },
    {
      id: 'l6',
      title: [`外匯市場`, `The foreign exchange market`],
      blocks: [
        ['p', `外匯市場是全球最大的金融市場。根據國際結算銀行（BIS）三年一度的調查，2025 年 4 月全球外匯市場的平均每日成交額約為 9.5 萬億美元，比 2022 年增加約四分之一。它主要是場外市場，由銀行之間的電子平台和交易網絡組成，從星期一早上的亞洲到星期五傍晚的紐約，幾乎 24 小時運作；倫敦是最大的交易中心，其次是紐約、新加坡、香港和東京等地。`,
              `The foreign exchange market is the world's largest financial market. The Bank for International Settlements' triennial survey found average daily turnover of about US$9.5 trillion in April 2025, roughly a quarter more than in 2022. It is mainly an over-the-counter market of interbank electronic platforms and dealer networks, running almost 24 hours from Monday morning in Asia to Friday evening in New York; London is the largest centre, followed by New York, Singapore, Hong Kong and Tokyo, among others.`],
        ['h3', `參與者與工具`, `Participants and instruments`],
        ['ul', [
          `<b>參與者</b>：交易商銀行、企業（為貿易和投資兌換貨幣）、資產管理公司和對沖基金、中央銀行，以及透過網上平台交易的散戶。`,
          `<b>即期交易</b>：一般在兩個營業日後交收，美元兌加元則為一個營業日。`,
          `<b>遠期合約</b>：鎖定將來某日的匯率，企業常用來對沖貿易收付。`,
          `<b>外匯掉期</b>：同時做一筆即期和一筆方向相反的遠期交易，是成交量最大的外匯工具之一，常用於短期資金管理。`,
          `<b>外匯期權和貨幣期貨</b>：提供更有彈性的對沖或在交易所買賣的標準化合約。`
        ], [
          `<b>Participants</b>: dealer banks, companies exchanging currency for trade and investment, asset managers and hedge funds, central banks, and retail traders on online platforms.`,
          `<b>Spot trades</b>: normally settle in two business days; US dollar against Canadian dollar settles in one.`,
          `<b>Forwards</b>: lock in a rate for a future date; companies use them to hedge trade receipts and payments.`,
          `<b>FX swaps</b>: a spot trade plus an opposite forward trade, among the most traded FX instruments and widely used for short-term funding.`,
          `<b>FX options and currency futures</b>: more flexible hedges, or standardised exchange-traded contracts.`
        ]],
        ['h3', `怎樣讀報價`, `Reading a quote`],
        ['p', `匯率報價 USD/CAD = 1.3700 代表 1 美元（基準貨幣）兌 1.37 加元（報價貨幣）。交易商會同時報出買入價和賣出價，例如 1.3698/1.3702；最後一位小數的變動稱為一點（pip）。如果 USD/CAD 由 1.37 升至 1.40，代表美元升值、加元貶值。兩種貨幣都以第三種貨幣報價時，可以計出交叉匯率（cross rate）。`,
              `A quote of USD/CAD = 1.3700 means one US dollar (the base currency) buys 1.37 Canadian dollars (the price currency). Dealers quote a bid and an ask, such as 1.3698/1.3702; a move in the last decimal place is one pip. If USD/CAD rises from 1.37 to 1.40, the US dollar has appreciated and the Canadian dollar depreciated. When two currencies are each quoted against a third, their cross rate can be calculated.`],
        ['w', 'cross', { usdcad: 1.37, eurusd: 1.08, later: 1.4 }],
        ['p', `外匯交易的一大風險是交收風險：一方已付出一種貨幣，另一方卻未交付另一種貨幣。持續聯繫結算系統（CLS）以同步交收的方式處理大部分主要貨幣的交易，大幅減低這種風險。`,
              `A major risk in FX is settlement risk: one side pays away one currency before receiving the other. CLS (Continuous Linked Settlement) settles most major-currency trades simultaneously, greatly reducing this risk.`],
        ['key', `外匯市場是全球最大、幾乎全天候運作的場外市場；主要工具包括即期、遠期、外匯掉期、期權和期貨；USD/CAD = 1.37 代表 1 美元兌 1.37 加元，升值和貶值的百分比因基數不同而不相等。`,
                `The FX market is the world's largest, near round-the-clock OTC market; its main instruments are spot, forwards, FX swaps, options and futures; USD/CAD = 1.37 means one US dollar buys C$1.37, and appreciation and depreciation percentages differ because their bases differ.`]
      ]
    }
  ],
  quiz: [
    [`以下哪一項是非關稅壁壘？`, `Which is a non-tariff barrier?`,
      [[`對所有進口汽車徵收 10% 的關稅`, `A 10% tariff on every imported car`], [`規定政府採購須有一定比例本地製造`, `A local-content rule for government purchases`], [`取消所有進口配額和限制`, `Removing all import quotas and limits`]], 1,
      `本地含量規定以規例而非稅項限制進口。`, `A local-content rule restricts imports by regulation, not by tax.`],
    [`甲國生產 1 台機器要放棄 3 噸小麥，乙國只需放棄 1 噸。誰在機器上有比較優勢？`, `For Country A one machine costs 3 tonnes of wheat; for Country B, 1 tonne. Who has the comparative advantage in machines?`,
      [[`甲國`, `Country A`], [`兩國都沒有`, `Neither`], [`乙國`, `Country B`]], 2,
      `乙國生產機器的機會成本較低。`, `Country B has the lower opportunity cost of machines.`],
    [`加拿大退休基金購買美國股票，記錄在國際收支的哪個帳戶？`, `A Canadian pension fund buying US shares is recorded in the…`,
      [[`金融帳`, `financial account`], [`經常帳`, `current account`], [`資本帳`, `capital account`]], 0,
      `跨境證券投資屬金融帳。`, `Cross-border portfolio investment belongs to the financial account.`],
    [`一個國家長期有經常帳赤字，代表甚麼？`, `A persistent current account deficit means a country…`,
      [[`一定擁有大量外匯儲備`, `must hold large foreign exchange reserves`], [`儲蓄少於投資，靠外國資金彌補`, `saves less than it invests and relies on foreign inflows`], [`出口必定多於進口，有貿易盈餘`, `must export more than it imports, with a trade surplus`]], 1,
      `經常帳餘額等於儲蓄減投資；赤字要靠金融帳的資金淨流入彌補。`, `The current account equals saving minus investment; a deficit is funded by net financial inflows.`],
    [`根據不可能三角，香港實行固定匯率和資本自由流動，所以放棄了甚麼？`, `Under the impossible trinity, Hong Kong, with a fixed rate and free capital flows, gives up…`,
      [[`與其他經濟體的貿易`, `foreign trade with other economies`], [`獨立的貨幣政策`, `an independent monetary policy`], [`所持有的外匯儲備`, `its foreign exchange reserves`]], 1,
      `港元利率大致跟隨美元利率。`, `Hong Kong interest rates largely follow US rates.`],
    [`美元利率高於加元利率，一年期遠期 USD/CAD 與即期相比會怎樣？`, `If US rates are above Canadian rates, the one-year forward USD/CAD compared with spot is…`,
      [[`較高，美元以遠期溢價報價`, `higher: the US dollar trades at a forward premium`], [`相同，遠期匯率一定等於即期`, `the same: forwards always equal the spot rate`], [`較低，美元以遠期折讓報價`, `lower: the US dollar trades at a forward discount`]], 2,
      `高息貨幣在遠期市場以折讓報價，抵銷較高的利息。`, `The higher-rate currency trades at a forward discount to offset its extra interest.`],
    [`USD/CAD 由 1.35 升至 1.40，代表甚麼？`, `USD/CAD rising from 1.35 to 1.40 means…`,
      [[`美元升值，加元貶值`, `the US dollar rose and the Canadian dollar fell`], [`加元升值，美元貶值`, `the Canadian dollar rose and the US dollar fell`], [`兩者都沒有變，只是報價方式改了`, `neither changed; only the quote convention did`]], 0,
      `1 美元可以換更多加元。`, `One US dollar now buys more Canadian dollars.`],
    [`EUR/USD 是 1.10，USD/CAD 是 1.40，EUR/CAD 是多少？`, `EUR/USD is 1.10 and USD/CAD is 1.40. What is EUR/CAD?`,
      [[`1.27`, `1.27`], [`1.54`, `1.54`], [`0.79`, `0.79`]], 1,
      `1.10 × 1.40 = 1.54：1 歐元兌 1.10 美元，再兌 1.54 加元。`, `1.10 × 1.40 = 1.54: one euro buys US$1.10, which buys C$1.54.`]
  ],
  terms: [
    [`出口`, `Exports`, `賣給外國的商品和服務。`, `Goods and services sold abroad.`],
    [`進口`, `Imports`, `從外國購買的商品和服務。`, `Goods and services bought from abroad.`],
    [`關稅`, `Tariff`, `對進口貨徵收的稅。`, `A tax on imports.`],
    [`配額`, `Quota`, `對進口數量的限制。`, `A limit on the quantity imported.`],
    [`絕對優勢`, `Absolute advantage`, `以較少資源生產某種產品的能力。`, `Producing a good with fewer resources.`],
    [`比較優勢`, `Comparative advantage`, `生產某種產品的機會成本較低。`, `A lower opportunity cost of producing a good.`],
    [`國際收支`, `Balance of payments`, `一國與世界其他地方所有經濟交易的紀錄。`, `The record of all of a country's transactions with the rest of the world.`],
    [`經常帳`, `Current account`, `記錄貿易、投資收益和經常轉移的帳戶。`, `The account for trade, investment income and current transfers.`],
    [`金融帳`, `Financial account`, `記錄跨境投資的帳戶。`, `The account for cross-border investment.`],
    [`固定匯率`, `Fixed exchange rate`, `與另一種貨幣掛鈎的匯率。`, `An exchange rate pegged to another currency.`],
    [`貨幣發行局`, `Currency board`, `以十足外幣儲備支持本幣的嚴格固定匯率制度。`, `A strict peg with the currency fully backed by foreign reserves.`],
    [`不可能三角`, `Impossible trinity`, `固定匯率、資本自由流動和獨立貨幣政策只能三揀二。`, `A country can have only two of a fixed rate, free capital flows and independent monetary policy.`],
    [`購買力平價`, `Purchasing power parity (PPP)`, `長期而言，匯率會令各國的購買力相若。`, `The idea that exchange rates equalise purchasing power over time.`],
    [`拋補利率平價`, `Covered interest rate parity`, `遠期匯率令兩種貨幣在對沖後的回報相同。`, `Forward rates make hedged returns in two currencies equal.`],
    [`基準貨幣`, `Base currency`, `匯率報價中的第一種貨幣，數量為 1。`, `The first currency in a quote, of which there is one unit.`],
    [`交叉匯率`, `Cross rate`, `透過第三種貨幣計算的兩種貨幣之間的匯率。`, `An exchange rate between two currencies worked out via a third.`],
    [`外匯掉期`, `FX swap`, `即期交易加上方向相反的遠期交易。`, `A spot trade combined with an opposite forward trade.`],
    [`交收風險`, `Settlement risk`, `一方付款後另一方未能交付的風險。`, `The risk that one side pays and the other fails to deliver.`]
  ]
});
