/* Course 4 · Module 1 — Microeconomics (original content) */
IF.addModule({
  id: 'c4m1',
  intro: [
    `微觀經濟學研究個別家庭、企業和市場怎樣作出選擇。對投資者來說，它解釋了價格怎樣形成、企業怎樣定價和控制成本，以及為甚麼有些行業比其他行業更賺錢。`,
    `Microeconomics studies how individual households, firms and markets make choices. For investors, it explains how prices are set, how companies price and control costs, and why some industries earn more than others.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`經濟學與微觀經濟學入門`, `Introduction to economics and microeconomics`],
      blocks: [
        ['p', `經濟學研究人們怎樣把有限的資源分配到不同的用途。資源稀缺（scarcity）代表我們不能擁有一切，必須作出選擇；每個選擇都有機會成本（opportunity cost），即為此放棄的最佳替代選擇的價值。`,
              `Economics studies how people allocate limited resources among competing uses. Scarcity means we cannot have everything and must choose; every choice has an opportunity cost — the value of the best alternative given up.`],
        ['ex', `例子：讀書一年的真正成本`, `Example: the true cost of a year of study`,
              `你考慮辭職全職讀書一年，學費 10,000 元。真正的成本不只是學費：如果你繼續工作，一年可以賺 60,000 元。所以讀書的機會成本是 70,000 元。`,
              `You are thinking of leaving your job to study full time for a year, with $10,000 in tuition. The true cost is more than tuition: had you kept working, you would have earned $60,000. So the opportunity cost of studying is $70,000.`],
        ['p', `生產需要四種生產要素：土地（包括天然資源）、勞動力、資本（機器、廠房等）和企業家精神。經濟學分為兩大範疇：`,
              `Production uses four factors: land (including natural resources), labour, capital (machinery, buildings and so on) and entrepreneurship. Economics has two broad branches:`],
        ['tbl', {
          head: [[``, ``], [`微觀經濟學`, `Microeconomics`], [`宏觀經濟學`, `Macroeconomics`]],
          rows: [
            [[`研究對象`, `What it studies`], [`個別家庭、企業和市場`, `Individual households, firms and markets`], [`整體經濟`, `The economy as a whole`]],
            [[`典型問題`, `Typical questions`], [`咖啡價格為甚麼上升？企業應該生產多少？`, `Why did coffee prices rise? How much should a firm produce?`], [`經濟增長多快？通脹和失業率多高？`, `How fast is the economy growing? How high are inflation and unemployment?`]],
            [[`對投資的用途`, `Use in investing`], [`分析公司和行業：定價能力、成本、競爭`, `Analysing companies and industries: pricing power, costs, competition`], [`由上而下的資產配置：利率、增長、匯率`, `Top-down asset allocation: rates, growth, currencies`]]
          ]
        }],
        ['p', `大部分國家（包括加拿大）都是混合經濟：價格和市場決定大部分資源的分配，政府則透過規管、稅收和公共服務參與經濟。`,
              `Most countries, Canada included, are mixed economies: prices and markets allocate most resources, while governments take part through regulation, taxes and public services.`],
        ['w', 'sort', {
          cats: [[`微觀經濟學`, `Microeconomics`], [`宏觀經濟學`, `Macroeconomics`]],
          items: [
            { t: [`巴西霜凍後咖啡豆價格上升`, `Coffee bean prices after a frost in Brazil`], c: 0, x: [`研究單一市場的價格。`, `It looks at prices in a single market.`] },
            { t: [`全國失業率`, `The national unemployment rate`], c: 1, x: [`這是整體經濟的變數。`, `It describes the whole economy.`] },
            { t: [`一間汽車廠決定明年生產多少輛車`, `A car maker deciding how many cars to build next year`], c: 0, x: [`研究個別企業的決定。`, `It studies one firm's decision.`] },
            { t: [`中央銀行調整政策利率`, `The central bank changing its policy rate`], c: 1, x: [`貨幣政策影響整體經濟。`, `Monetary policy affects the whole economy.`] },
            { t: [`多倫多市中心的租金水平`, `Rent levels in downtown Toronto`], c: 0, x: [`研究一個特定市場的供求。`, `It is about supply and demand in one market.`] },
            { t: [`全國的通脹率`, `The national inflation rate`], c: 1, x: [`通脹是整體物價水平的變動。`, `Inflation is the change in the overall price level.`] }
          ]
        }],
        ['key', `資源稀缺，所以要作出選擇，而每個選擇都有機會成本；微觀經濟學研究個別市場和企業，宏觀經濟學研究整體經濟。`,
                `Resources are scarce, so we must choose, and every choice has an opportunity cost; microeconomics studies individual markets and firms, macroeconomics the whole economy.`]
      ]
    },
    {
      id: 'l2',
      title: [`需求與供應`, `Demand and supply`],
      blocks: [
        ['p', `需求（demand）是買家在不同價格下願意並且有能力購買的數量。需求定律（law of demand）指出，在其他條件不變下，價格越高，需求量越少：價格上升時，買家會改買較便宜的替代品（替代效應），而同樣的收入能買到的也少了（收入效應）。`,
              `Demand is the quantity buyers are willing and able to buy at each price. The law of demand says that, other things equal, the higher the price, the lower the quantity demanded: buyers switch to cheaper substitutes (the substitution effect), and the same income buys less (the income effect).`],
        ['p', `供應（supply）是賣家在不同價格下願意出售的數量。供應定律（law of supply）指出，價格越高，供應量越多，因為生產變得更有利可圖。`,
              `Supply is the quantity sellers are willing to offer at each price. The law of supply says that the higher the price, the more is supplied, because producing becomes more profitable.`],
        ['h3', `沿曲線移動與整條曲線移動`, `Movements along a curve and shifts of the curve`],
        ['p', `商品本身價格的變動，會令需求量或供應量沿着曲線移動。其他因素改變，則會令整條曲線移動：在每個價格下，買家想買或賣家想賣的數量都改變了。`,
              `A change in the good's own price moves the quantity demanded or supplied along the curve. A change in any other factor shifts the whole curve: at every price, buyers want to buy, or sellers want to sell, a different amount.`],
        ['tbl', {
          head: [[`令需求曲線移動的因素`, `What shifts demand`], [`令供應曲線移動的因素`, `What shifts supply`]],
          rows: [
            [[`收入：正常商品的需求隨收入上升；劣等商品（例如即食麵）的需求則下降`, `Income: demand for normal goods rises with income; for inferior goods (instant noodles, say) it falls`], [`生產成本：原料、工資或能源成本上升，供應減少`, `Input costs: higher material, wage or energy costs reduce supply`]],
            [[`相關商品的價格：替代品漲價，需求增加；互補品漲價，需求減少`, `Prices of related goods: a dearer substitute raises demand; a dearer complement lowers it`], [`技術：生產效率提高，供應增加`, `Technology: more efficient production raises supply`]],
            [[`喜好和潮流`, `Tastes and fashions`], [`賣家的數目`, `The number of sellers`]],
            [[`對將來價格的預期`, `Expectations about future prices`], [`對將來價格的預期`, `Expectations about future prices`]],
            [[`買家的數目，例如人口增長`, `The number of buyers, such as population growth`], [`稅項和補貼；天氣（農產品）`, `Taxes and subsidies; the weather (for farm goods)`]]
          ]
        }],
        ['p', `以咖啡市場為例，判斷以下每個事件會令需求或供應增加還是減少。`, `Taking the coffee market as an example, decide whether each event raises or lowers demand or supply.`],
        ['w', 'sort', {
          cats: [[`需求增加`, `Demand rises`], [`需求減少`, `Demand falls`], [`供應增加`, `Supply rises`], [`供應減少`, `Supply falls`]],
          items: [
            { t: [`消費者收入上升（咖啡是正常商品）`, `Consumers' incomes rise (coffee is a normal good)`], c: 0, x: [`收入上升，正常商品的需求增加。`, `Higher income raises demand for a normal good.`] },
            { t: [`茶的價格大升（茶是咖啡的替代品）`, `Tea prices jump (tea substitutes for coffee)`], c: 0, x: [`替代品變貴，部分人轉飲咖啡。`, `With the substitute dearer, some people switch to coffee.`] },
            { t: [`研究指飲咖啡有損健康`, `A study says coffee harms health`], c: 1, x: [`喜好改變，需求減少。`, `Tastes change and demand falls.`] },
            { t: [`牛奶價格大升（牛奶是咖啡的互補品）`, `Milk prices jump (milk complements coffee)`], c: 1, x: [`互補品變貴，連帶咖啡的需求減少。`, `A dearer complement lowers demand for coffee.`] },
            { t: [`巴西霜凍令咖啡豆失收`, `A frost in Brazil ruins the coffee crop`], c: 3, x: [`產量下降，供應減少。`, `Lower output means less supply.`] },
            { t: [`新的種植技術提高產量`, `New farming methods raise yields`], c: 2, x: [`技術進步令供應增加。`, `Better technology raises supply.`] },
            { t: [`政府對咖啡生產商徵收新稅`, `The government taxes coffee producers`], c: 3, x: [`稅項增加成本，供應減少。`, `The tax raises costs and reduces supply.`] }
          ]
        }],
        ['key', `需求隨價格上升而減少，供應隨價格上升而增加；價格本身的變動令數量沿曲線移動，其他因素的變動令整條曲線移動。`,
                `Demand falls and supply rises as price rises; a change in the good's own price moves along the curve, while changes in other factors shift the curve.`]
      ]
    },
    {
      id: 'l3',
      title: [`市場均衡`, `Market equilibrium`],
      blocks: [
        ['p', `需求曲線與供應曲線相交的一點就是市場均衡（market equilibrium）：在均衡價格下，買家想買的數量剛好等於賣家想賣的數量。`,
              `Where the demand and supply curves cross is the market equilibrium: at the equilibrium price, the quantity buyers want equals the quantity sellers offer.`],
        ['ul', [
          `價格高於均衡價：供應量大於需求量，出現<b>過剩</b>（surplus），賣家要減價才能賣出存貨。`,
          `價格低於均衡價：需求量大於供應量，出現<b>短缺</b>（shortage），買家願意出更高的價錢。`,
          `市場力量會把價格推回均衡，直至過剩或短缺消失。`
        ], [
          `Price above equilibrium: quantity supplied exceeds quantity demanded, a <b>surplus</b>, so sellers cut prices to clear stock.`,
          `Price below equilibrium: quantity demanded exceeds quantity supplied, a <b>shortage</b>, so buyers bid prices up.`,
          `Market forces push the price back to equilibrium until the surplus or shortage disappears.`
        ]],
        ['tbl', {
          head: [[`變化`, `Change`], [`均衡價格`, `Equilibrium price`], [`均衡數量`, `Equilibrium quantity`]],
          rows: [
            [[`需求增加`, `Demand rises`], [`上升`, `Rises`], [`上升`, `Rises`]],
            [[`需求減少`, `Demand falls`], [`下跌`, `Falls`], [`下跌`, `Falls`]],
            [[`供應增加`, `Supply rises`], [`下跌`, `Falls`], [`上升`, `Rises`]],
            [[`供應減少`, `Supply falls`], [`上升`, `Rises`], [`下跌`, `Falls`]]
          ]
        }],
        ['p', `用下面的計算器移動需求或供應曲線，再試試加入價格上限或下限，看看出現多少短缺或過剩。`,
              `Shift demand or supply in the calculator below, then add a price ceiling or floor and see how large a shortage or surplus appears.`],
        ['w', 'market', { a: 100, b: 1, c: 20, d: 1, cp: 50 }],
        ['h3', `價格管制`, `Price controls`],
        ['p', `政府有時會限制價格。價格上限（price ceiling）低於均衡價時會造成短缺，例如租金管制可能令出租單位供不應求；價格下限（price floor）高於均衡價時會造成過剩，例如最低工資高於市場工資時，可能令部分工人找不到工作。這些政策的實際影響有多大，經濟學家之間仍有爭論：支持者着重保障租客和低薪工人，批評者則擔心供應減少。`,
              `Governments sometimes cap or support prices. A price ceiling below equilibrium causes a shortage — rent control may leave rental housing in short supply; a price floor above equilibrium causes a surplus — a minimum wage above the market wage may leave some workers without jobs. Economists still debate how large these effects are: supporters stress protecting tenants and low-paid workers, critics worry about reduced supply.`],
        ['ca', `安大略省的租金管制適用於大部分在 2018 年 11 月 15 日或之前已有人入住的出租單位，每年加租不得超過省政府公佈的指引（2026 年為 2.1%）；之後才首次入住的新單位則不受此限。`,
              `Ontario's rent control covers most rental units first occupied on or before 15 November 2018: yearly increases may not exceed the provincial guideline (2.1% for 2026). Units first occupied after that date are exempt.`],
        ['key', `均衡價格令需求量等於供應量；需求或供應改變會令均衡價格和數量移動；低於均衡的價格上限造成短缺，高於均衡的價格下限造成過剩。`,
                `The equilibrium price makes quantity demanded equal quantity supplied; changes in demand or supply move it; a ceiling below equilibrium causes a shortage and a floor above it a surplus.`]
      ]
    },
    {
      id: 'l4',
      title: [`需求彈性`, `Elasticities of demand`],
      blocks: [
        ['p', `需求的價格彈性（price elasticity of demand）量度需求量對價格變動有多敏感：`, `The price elasticity of demand measures how sensitive quantity demanded is to price:`],
        ['f', [`價格彈性 = 需求量的百分比變動 ÷ 價格的百分比變動`, `Price elasticity = % change in quantity demanded ÷ % change in price`], `通常是負數，一般以絕對值比較`, `It is usually negative, so absolute values are compared`],
        ['tbl', {
          head: [[`彈性（絕對值）`, `Elasticity (absolute)`], [`類別`, `Type`], [`加價對總收入的影響`, `Effect of a price rise on revenue`]],
          rows: [
            [[`大於 1`, `Above 1`], [`有彈性`, `Elastic`], [`總收入減少`, `Revenue falls`]],
            [[`等於 1`, `Equal to 1`], [`單位彈性`, `Unit elastic`], [`總收入不變`, `Revenue unchanged`]],
            [[`小於 1`, `Below 1`], [`缺乏彈性`, `Inelastic`], [`總收入增加`, `Revenue rises`]]
          ]
        }],
        ['p', `影響彈性的因素包括：有沒有相近的替代品、商品是必需品還是奢侈品、開支佔收入的比例，以及時間長短——時間越長，買家越有機會調整習慣，需求的彈性越大。`,
              `Elasticity depends on whether close substitutes exist, whether the good is a necessity or a luxury, its share of the budget, and time — the longer buyers have to adjust their habits, the more elastic demand becomes.`],
        ['p', `計算百分比變動時，常用中點法（midpoint method），即以新舊數值的平均作分母，令加價和減價計出相同的彈性。在下面的計算器試試不同的價格和銷量。`,
              `Percentage changes are often calculated with the midpoint method, dividing by the average of the old and new values so that a price rise and a price cut give the same elasticity. Try different prices and quantities below.`],
        ['w', 'elast', { p1: 10, p2: 12, q1: 1000, q2: 900 }],
        ['h3', `其他彈性`, `Other elasticities`],
        ['ul', [
          `<b>收入彈性</b>：需求量對收入變動的反應。正數是正常商品，大於 1 的是奢侈品，負數是劣等商品。`,
          `<b>交叉價格彈性</b>：一種商品的需求量對另一種商品價格的反應。正數代表替代品，負數代表互補品。`
        ], [
          `<b>Income elasticity</b>: how quantity demanded responds to income. Positive for normal goods, above 1 for luxuries, negative for inferior goods.`,
          `<b>Cross-price elasticity</b>: how demand for one good responds to another good's price. Positive for substitutes, negative for complements.`
        ]],
        ['p', `對投資者來說，需求缺乏彈性的產品代表定價能力（pricing power）：公司可以在成本上升時加價而不會大幅流失客戶，例如公用事業、部分日用品，以及短期內的汽油。`,
              `For investors, inelastic demand means pricing power: a company can raise prices when costs rise without losing many customers — think utilities, many household staples, and gasoline in the short run.`],
        ['key', `價格彈性等於需求量的百分比變動除以價格的百分比變動；缺乏彈性時加價會增加總收入；收入彈性和交叉價格彈性分辨商品的類別和關係。`,
                `Price elasticity is the % change in quantity over the % change in price; with inelastic demand a price rise increases revenue; income and cross-price elasticities classify goods and their relationships.`]
      ]
    },
    {
      id: 'l5',
      title: [`利潤與生產成本`, `Profit and costs of production`],
      blocks: [
        ['p', `企業的總收入（total revenue）等於價格乘以銷量。成本分為兩類：`, `A firm's total revenue is price times quantity sold. Its costs fall into two groups:`],
        ['tbl', {
          head: [[`成本`, `Cost`], [`說明`, `What it means`], [`例子`, `Examples`]],
          rows: [
            [[`固定成本`, `Fixed costs`], [`短期內不隨產量改變`, `Do not change with output in the short run`], [`租金、管理層薪酬、保險`, `Rent, management salaries, insurance`]],
            [[`變動成本`, `Variable costs`], [`隨產量增加而增加`, `Rise with output`], [`原料、計件工資、運費`, `Materials, piece-rate wages, shipping`]],
            [[`平均成本`, `Average cost`], [`總成本 ÷ 產量`, `Total cost ÷ output`], [`每件產品的成本`, `Cost per unit`]],
            [[`邊際成本`, `Marginal cost`], [`多生產一件產品增加的成本`, `The extra cost of one more unit`], [`決定是否擴產的關鍵`, `Key to whether to expand`]]
          ]
        }],
        ['h3', `會計利潤與經濟利潤`, `Accounting profit and economic profit`],
        ['p', `會計利潤是收入減去明確的開支；經濟利潤還要減去機會成本，包括資本本來可以賺取的正常回報。`,
              `Accounting profit is revenue minus explicit costs; economic profit also subtracts opportunity costs, including the normal return the capital could have earned elsewhere.`],
        ['ex', `例子：生意真的賺錢嗎？`, `Example: is the business really profitable?`,
              `一間小店一年的會計利潤是 80,000 元。東主如果打工，一年可以賺 70,000 元；投入的 200,000 元資本，放在其他地方每年可以賺 5%，即 10,000 元。扣除這兩項機會成本後，經濟利潤是零——生意只是剛好值得做。`,
              `A small shop makes an accounting profit of $80,000 a year. Its owner could earn $70,000 in a job, and the $200,000 of capital could earn 5%, or $10,000, elsewhere. After those opportunity costs, economic profit is zero: the business is only just worth running.`],
        ['p', `企業要令利潤最大化，應該把產量增加到邊際收入（多賣一件的收入）等於邊際成本的一點。`, `To maximise profit, a firm should expand output up to the point where marginal revenue (the revenue from one more sale) equals marginal cost.`],
        ['h3', `收支平衡與經營槓桿`, `Break-even and operating leverage`],
        ['f', [`收支平衡銷量 = 固定成本 ÷（每件售價 − 每件變動成本）`, `Break-even units = fixed costs ÷ (price − variable cost per unit)`], `分母是每件的邊際貢獻`, `The denominator is the contribution margin per unit`],
        ['p', `固定成本比例越高，經營槓桿（operating leverage）越大：銷量越過收支平衡點後，利潤會急速上升；銷量下跌時，利潤亦會急跌。用下面的計算器試試把固定成本調高、變動成本調低。`,
              `The larger the share of fixed costs, the higher the operating leverage: once sales pass break-even, profit climbs quickly — and it falls just as fast when sales drop. Try raising fixed costs and lowering variable costs below.`],
        ['w', 'breakeven', { price: 50, vc: 30, fc: 200000, q: 15000 }],
        ['p', `經營槓桿是 3 倍，代表銷量每變動 1%，經營利潤大約變動 3%。航空公司、半導體廠和軟件公司都有高固定成本，經營槓桿很高。`,
              `An operating leverage of 3 means each 1% change in sales moves operating profit by about 3%. Airlines, chip makers and software companies all have high fixed costs and high operating leverage.`],
        ['p', `長期而言，擴大規模可以降低平均成本，稱為規模經濟（economies of scale），例如大量採購和分攤研發開支；但規模過大也可能因管理複雜而令平均成本上升（規模不經濟）。`,
              `In the long run, growing larger can lower average cost — economies of scale, from bulk buying or spreading research spending, for example — but becoming too large can raise average cost through complexity (diseconomies of scale).`],
        ['key', `成本分為固定和變動成本；經濟利潤要扣除機會成本；邊際收入等於邊際成本時利潤最大；固定成本越高，經營槓桿越大。`,
                `Costs are fixed or variable; economic profit deducts opportunity costs; profit peaks where marginal revenue equals marginal cost; the more fixed costs, the higher the operating leverage.`]
      ]
    },
    {
      id: 'l6',
      title: [`市場環境`, `Market environment`],
      blocks: [
        ['p', `企業有多大定價能力、能賺取多少利潤，很大程度上取決於它所處的市場結構。經濟學通常分為四種：`,
              `How much pricing power a firm has, and how much profit it can earn, depends largely on the market structure it operates in. Economists usually distinguish four:`],
        ['tbl', {
          head: [[`市場結構`, `Structure`], [`企業數目`, `Number of firms`], [`產品`, `Product`], [`入行門檻`, `Barriers to entry`], [`定價能力`, `Pricing power`], [`例子`, `Examples`]],
          rows: [
            [[`完全競爭`, `Perfect competition`], [`很多`, `Many`], [`相同`, `Identical`], [`很低`, `Very low`], [`沒有：只能接受市價`, `None: firms are price takers`], [`小麥、部分商品市場`, `Wheat, some commodity markets`]],
            [[`壟斷競爭`, `Monopolistic competition`], [`很多`, `Many`], [`有差異`, `Differentiated`], [`低`, `Low`], [`有一些，靠品牌和特色`, `Some, through brands and features`], [`餐廳、髮型屋、服裝`, `Restaurants, hair salons, clothing`]],
            [[`寡頭壟斷`, `Oligopoly`], [`少數幾間`, `A few`], [`相同或有差異`, `Identical or differentiated`], [`高`, `High`], [`相當大，但要考慮對手的反應`, `Considerable, but rivals' reactions matter`], [`電訊、航空、飛機製造`, `Telecoms, airlines, aircraft makers`]],
            [[`壟斷`, `Monopoly`], [`一間`, `One`], [`沒有相近替代品`, `No close substitutes`], [`極高`, `Very high`], [`很大，通常受規管`, `Large, usually regulated`], [`地區供水、電網`, `Local water supply, power grids`]]
          ]
        }],
        ['p', `在完全競爭的市場，經濟利潤會被新加入的競爭者蠶食至零；入行門檻越高，企業越可能長期保持高利潤。常見的門檻包括規模經濟、專利、牌照、網絡效應和品牌。`,
              `In perfect competition, new entrants compete economic profit away to zero; the higher the barriers to entry, the more likely firms keep high profits for long. Common barriers include economies of scale, patents, licences, network effects and brands.`],
        ['h3', `波特五力`, `Porter's five forces`],
        ['p', `分析員常用波特五力（Porter's five forces）評估一個行業的吸引力：現有競爭者之間的競爭、潛在新加入者的威脅、替代品的威脅、買家的議價能力，以及供應商的議價能力。五種力量越弱，行業越容易賺取高利潤。`,
              `Analysts often use Porter's five forces to judge an industry's attractiveness: rivalry among existing competitors, the threat of new entrants, the threat of substitutes, buyers' bargaining power and suppliers' bargaining power. The weaker these forces, the easier it is for the industry to earn high profits.`],
        ['ca', `加拿大有幾個行業由少數大企業主導，例如銀行業（六大銀行）、無線電訊（三間全國營運商）和雜貨零售。競爭局（Competition Bureau）負責執行《競爭法》，審查合併和反競爭行為。`,
              `Several Canadian industries are dominated by a few large firms, such as banking (the Big Six), wireless telecoms (three national carriers) and grocery retail. The Competition Bureau enforces the Competition Act, reviewing mergers and anti-competitive conduct.`],
        ['w', 'sort', {
          cats: [[`完全競爭`, `Perfect competition`], [`壟斷競爭`, `Monopolistic competition`], [`寡頭壟斷`, `Oligopoly`], [`壟斷`, `Monopoly`]],
          items: [
            { t: [`數以千計農場出產品質相同的小麥`, `Thousands of farms growing identical wheat`], c: 0, x: [`產品相同、企業眾多，只能接受市價。`, `Identical products and many firms: everyone is a price taker.`] },
            { t: [`一條街上有十多間各具特色的餐廳`, `A dozen distinctive restaurants on one street`], c: 1, x: [`企業多，但產品有差異。`, `Many firms with differentiated products.`] },
            { t: [`全球大型客機主要由兩間公司製造`, `Large passenger jets made mainly by two companies`], c: 2, x: [`少數企業、極高門檻。`, `A few firms behind very high barriers.`] },
            { t: [`一個城市只有一間供水公司`, `A city with a single water utility`], c: 3, x: [`只有一間企業，通常受政府規管。`, `One firm, usually regulated.`] },
            { t: [`三間全國流動電訊商佔大部分市場`, `Three national wireless carriers with most of the market`], c: 2, x: [`少數企業主導市場。`, `A few firms dominate.`] },
            { t: [`眾多各有品牌的服裝店`, `Many clothing shops, each with its own brand`], c: 1, x: [`品牌令產品有差異，但入行容易。`, `Brands differentiate products, but entry is easy.`] }
          ]
        }],
        ['key', `市場結構由完全競爭、壟斷競爭、寡頭壟斷到壟斷，定價能力逐步增加；入行門檻保護利潤；波特五力用來評估行業的吸引力。`,
                `Market structures run from perfect competition through monopolistic competition and oligopoly to monopoly, with rising pricing power; barriers to entry protect profits; Porter's five forces assess an industry's attractiveness.`]
      ]
    }
  ],
  quiz: [
    [`機會成本是指？`, `Opportunity cost is…`,
      [[`放棄了的最佳替代選擇的價值`, `the value of the best alternative given up for a choice`], [`購買時實際付出的金錢價格`, `the money price actually paid when buying`], [`所有被放棄選擇的價值總和`, `the total value of all the alternatives given up`]], 0,
      `機會成本只計算放棄的最佳替代選擇。`, `Only the best alternative forgone counts.`],
    [`咖啡本身的價格下跌，會怎樣影響咖啡的需求？`, `A fall in coffee's own price…`,
      [[`令整條需求曲線向右移動`, `shifts the whole demand curve to the right`], [`令需求量沿着需求曲線增加`, `increases the quantity demanded along the curve`], [`令咖啡的供應曲線向左移動`, `shifts coffee's supply curve to the left`]], 1,
      `商品本身的價格變動只會令數量沿曲線移動。`, `A change in the good's own price moves along the curve.`],
    [`以下哪一項會令需求曲線向右移？`, `Which shifts the demand curve to the right?`,
      [[`替代品的價格上升`, `A rise in the price of a substitute`], [`互補品的價格上升`, `A rise in the price of a complement`], [`生產成本上升`, `A rise in production costs`]], 0,
      `替代品變貴，部分買家轉買這種商品。`, `A dearer substitute sends some buyers to this good.`],
    [`政府把租金上限定在均衡租金以下，最可能出現甚麼情況？`, `A rent ceiling below the equilibrium rent is most likely to cause…`,
      [[`過剩`, `a surplus`], [`沒有影響`, `no effect`], [`短缺`, `a shortage`]], 2,
      `價格低於均衡時，需求量大於供應量。`, `Below equilibrium, quantity demanded exceeds quantity supplied.`],
    [`需求缺乏彈性時加價，總收入會怎樣？`, `If demand is inelastic, a price rise makes total revenue…`,
      [[`增加`, `rise`], [`減少`, `fall`], [`不變`, `stay the same`]], 0,
      `銷量下跌的幅度小於價格上升的幅度。`, `Quantity falls by less than the price rises.`],
    [`收入彈性是負數的商品稱為？`, `A good with negative income elasticity is…`,
      [[`奢侈品`, `a luxury`], [`劣等商品`, `an inferior good`], [`互補品`, `a complement`]], 1,
      `收入上升時，劣等商品的需求反而減少。`, `Demand for an inferior good falls as income rises.`],
    [`售價 40 元、每件變動成本 25 元、固定成本 300,000 元，收支平衡銷量是？`, `Price $40, variable cost $25 a unit, fixed costs $300,000. Break-even units are…`,
      [[`7,500 件`, `7,500`], [`12,000 件`, `12,000`], [`20,000 件`, `20,000`]], 2,
      `300,000 ÷ (40 − 25) = 20,000 件。`, `300,000 ÷ (40 − 25) = 20,000 units.`],
    [`以下哪一種市場結構中，企業最難長期賺取經濟利潤？`, `In which market structure is it hardest to earn economic profit for long?`,
      [[`完全競爭`, `Perfect competition`], [`寡頭壟斷`, `Oligopoly`], [`壟斷`, `Monopoly`]], 0,
      `入行沒有門檻，新競爭者會把利潤蠶食至零。`, `With no barriers, new entrants compete profits away.`]
  ],
  terms: [
    [`稀缺`, `Scarcity`, `資源有限，不能滿足所有慾望。`, `Resources are limited and cannot satisfy every want.`],
    [`機會成本`, `Opportunity cost`, `為某個選擇放棄的最佳替代選擇的價值。`, `The value of the best alternative given up.`],
    [`微觀經濟學`, `Microeconomics`, `研究個別家庭、企業和市場的經濟學。`, `Economics of individual households, firms and markets.`],
    [`需求定律`, `Law of demand`, `其他條件不變下，價格越高，需求量越少。`, `Other things equal, the higher the price, the lower the quantity demanded.`],
    [`供應定律`, `Law of supply`, `價格越高，供應量越多。`, `The higher the price, the greater the quantity supplied.`],
    [`替代品`, `Substitute`, `可以互相代替的商品，例如茶和咖啡。`, `Goods that can replace each other, such as tea and coffee.`],
    [`互補品`, `Complement`, `一同使用的商品，例如咖啡和牛奶。`, `Goods used together, such as coffee and milk.`],
    [`市場均衡`, `Market equilibrium`, `需求量等於供應量的價格和數量。`, `The price and quantity at which quantity demanded equals quantity supplied.`],
    [`價格上限`, `Price ceiling`, `法定的最高價格。`, `A legal maximum price.`],
    [`價格下限`, `Price floor`, `法定的最低價格。`, `A legal minimum price.`],
    [`需求的價格彈性`, `Price elasticity of demand`, `需求量的百分比變動除以價格的百分比變動。`, `The % change in quantity demanded divided by the % change in price.`],
    [`劣等商品`, `Inferior good`, `收入上升時需求反而減少的商品。`, `A good whose demand falls as income rises.`],
    [`邊際成本`, `Marginal cost`, `多生產一件產品增加的成本。`, `The extra cost of producing one more unit.`],
    [`經濟利潤`, `Economic profit`, `扣除所有機會成本後的利潤。`, `Profit after deducting all opportunity costs.`],
    [`經營槓桿`, `Operating leverage`, `固定成本令利潤對銷量變動更敏感的程度。`, `How fixed costs make profit more sensitive to sales.`],
    [`規模經濟`, `Economies of scale`, `規模擴大令平均成本下降。`, `Lower average cost from operating at a larger scale.`],
    [`寡頭壟斷`, `Oligopoly`, `由少數企業主導的市場。`, `A market dominated by a few firms.`],
    [`入行門檻`, `Barrier to entry`, `令新企業難以加入市場的因素。`, `Something that makes it hard for new firms to enter a market.`]
  ]
});
