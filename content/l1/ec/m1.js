/* CFA Level I · Economics · LM1 — The Firm and Market Structures (original content) */
IF.addModule({
  id: 'ec1',
  intro: [
    `企業怎樣決定產量和價格，取決於它身處的市場結構。本單元先用成本曲線找出收支平衡點和停產點，再比較完全競爭、壟斷性競爭、寡頭壟斷和壟斷四種市場結構，說明不同結構下的定價方法，最後用集中度比率和赫芬達爾指數判斷一個行業屬於哪種結構。`,
    `How a firm sets output and price depends on the market structure it operates in. This module uses cost curves to find the breakeven and shutdown points, compares perfect competition, monopolistic competition, oligopoly and monopoly, explains how prices are set in each, and finally uses concentration ratios and the Herfindahl–Hirschman index to judge an industry's structure.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`成本、收支平衡點和停產點`, `Costs, breakeven and shutdown`],
      blocks: [
        ['p', `經濟學上的成本包括機會成本：資本和企業家時間如果用在別處，可以賺到的正常回報（正常利潤）。所以經濟利潤（economic profit）= 總收入 − 總經濟成本；經濟利潤等於零，代表企業剛好賺到正常回報。`,
              `Costs in economics include opportunity costs: the normal return capital and the owner's time could earn elsewhere (normal profit). So economic profit = total revenue − total economic cost; zero economic profit means the firm earns exactly a normal return.`],
        ['tbl', {
          head: [[`概念`, `Concept`], [`定義`, `Definition`]],
          rows: [
            [[`總固定成本 TFC`, `Total fixed cost (TFC)`], [`不隨產量改變的成本，例如租金和保險`, `Costs that do not change with output, such as rent and insurance`]],
            [[`總變動成本 TVC`, `Total variable cost (TVC)`], [`隨產量改變的成本，例如原料和計件工資`, `Costs that change with output, such as materials and piece wages`]],
            [[`平均總成本 ATC`, `Average total cost (ATC)`], [`TC ÷ Q = AFC + AVC`, `TC ÷ Q = AFC + AVC`]],
            [[`平均變動成本 AVC`, `Average variable cost (AVC)`], [`TVC ÷ Q`, `TVC ÷ Q`]],
            [[`邊際成本 MC`, `Marginal cost (MC)`], [`多生產一單位所增加的總成本`, `The extra total cost of one more unit`]],
            [[`邊際收入 MR`, `Marginal revenue (MR)`], [`多賣一單位所增加的總收入`, `The extra total revenue from one more unit sold`]]
          ]
        }],
        ['p', `任何市場結構下，企業都在邊際收入等於邊際成本（MR = MC）、而邊際成本正在上升的產量下利潤最大。完全競爭的企業是價格接受者（price taker），每多賣一單位都收到市場價格，所以 P = MR，利潤最大的產量就是 P = MC 的一點。`,
              `In every market structure, a firm maximises profit where marginal revenue equals marginal cost (MR = MC) with marginal cost rising. A perfectly competitive firm is a price taker: every extra unit sells at the market price, so P = MR and the profit-maximising output is where P = MC.`],
        ['tbl', {
          head: [[`市場價格`, `Market price`], [`短期`, `Short run`], [`長期`, `Long run`]],
          rows: [
            [[`高於或等於平均總成本最低點`, `At or above minimum ATC`], [`生產，賺取經濟利潤（或打和）`, `Produce, earning an economic profit (or breaking even)`], [`留在市場`, `Stay in the market`]],
            [[`介乎平均變動成本和平均總成本的最低點之間`, `Between minimum AVC and minimum ATC`], [`繼續生產：收入足以支付變動成本和部分固定成本`, `Keep producing: revenue covers variable cost and part of fixed cost`], [`退出市場`, `Leave the market`]],
            [[`低於平均變動成本最低點`, `Below minimum AVC`], [`停產：生產只會令虧損大於固定成本`, `Shut down: producing would lose more than the fixed cost`], [`退出市場`, `Leave the market`]]
          ]
        }],
        ['p', `所以收支平衡價格（breakeven price）是平均總成本的最低點，停產價格（shutdown price）是平均變動成本的最低點。短期內固定成本無論如何都要支付，只要收入能夠支付變動成本，繼續生產的虧損就比停產少。`,
              `So the breakeven price is the minimum of ATC and the shutdown price is the minimum of AVC. In the short run the fixed cost must be paid either way, so as long as revenue covers variable cost, producing loses less than shutting down.`],
        ['ex', `例子：收支平衡點和停產點`, `Example: breakeven and shutdown`,
              `下面的企業固定成本 200 元。平均總成本的最低點約 25.81 元，平均變動成本的最低點是 10 元。市場價格 30 元時，企業生產約 15.5 單位，經濟利潤約 63 元；價格 18 元時，產量約 12.8 單位，虧損約 108 元，但比停產虧 200 元好；價格 8 元時，低於停產價格，應該停產。`,
              `The firm below has a fixed cost of $200. Its minimum ATC is about $25.81 and its minimum AVC $10. At a market price of $30 it produces about 15.5 units for an economic profit of about $63. At $18 it produces about 12.8 units and loses about $108, better than losing $200 by shutting down. At $8, below the shutdown price, it should shut down.`],
        ['w', 'costs', { fc: 200, a: 20, b: 2, c: 0.1, p: 30 }],
        ['p', `不完全競爭的企業面對向下傾斜的需求曲線，價格高於邊際收入。這時用總收入判斷：總收入等於總成本是收支平衡；短期內總收入低於總變動成本就應該停產。`,
              `A firm in imperfect competition faces a downward-sloping demand curve, so price is above marginal revenue. Judge it by total revenue instead: total revenue equal to total cost is breakeven, and in the short run total revenue below total variable cost means shut down.`],
        ['h3', `規模經濟`, `Economies of scale`],
        ['p', `長期內所有成本都可以調整。長期平均成本隨產量增加而下降，稱為規模經濟（economies of scale），來源包括分工、大量採購和使用更有效率的技術；產量過大後，管理和協調變得困難，平均成本上升，稱為規模不經濟（diseconomies of scale）。長期平均成本最低的最小產量，稱為最低有效規模（minimum efficient scale）。最低有效規模相對市場越大，行業能容納的企業越少；極端情況就是只能容納一間企業的自然壟斷。`,
              `In the long run every cost can change. Long-run average cost falling as output rises is economies of scale, from specialisation, bulk buying and more efficient technology; past some size, management and coordination grow harder and average cost rises, diseconomies of scale. The smallest output at which long-run average cost is lowest is the minimum efficient scale. The larger it is relative to the market, the fewer firms the industry can hold; at the extreme only one fits, a natural monopoly.`],
        ['key', `利潤最大在 MR = MC。價格低於平均總成本最低點會虧損，但只要高於平均變動成本最低點，短期內繼續生產比停產好。`,
                `Profit is maximised where MR = MC. Below minimum ATC the firm loses money, but as long as price is above minimum AVC, producing beats shutting down in the short run.`]
      ]
    },
    {
      id: 'l2',
      title: [`四種市場結構`, `The four market structures`],
      blocks: [
        ['p', `經濟學按五個特點區分市場結構：賣家數目、產品差異、入行門檻、定價能力和非價格競爭。`,
              `Economics tells market structures apart by five features: the number of sellers, product differentiation, barriers to entry, pricing power and non-price competition.`],
        ['tbl', {
          head: [[``, ``], [`完全競爭`, `Perfect competition`], [`壟斷性競爭`, `Monopolistic competition`], [`寡頭壟斷`, `Oligopoly`], [`壟斷`, `Monopoly`]],
          rows: [
            [[`賣家數目`, `Sellers`], [`很多`, `Many`], [`很多`, `Many`], [`少數`, `Few`], [`一個`, `One`]],
            [[`產品`, `Product`], [`完全相同`, `Identical`], [`有差異`, `Differentiated`], [`相同或有差異`, `Identical or differentiated`], [`沒有相近的替代品`, `No close substitutes`]],
            [[`入行門檻`, `Barriers to entry`], [`很低`, `Very low`], [`低`, `Low`], [`高`, `High`], [`很高`, `Very high`]],
            [[`定價能力`, `Pricing power`], [`沒有：價格接受者`, `None: a price taker`], [`有一些`, `Some`], [`有一些至相當大`, `Some to considerable`], [`相當大，常受規管`, `Considerable, often regulated`]],
            [[`非價格競爭`, `Non-price competition`], [`沒有`, `None`], [`廣告、品牌、產品差異`, `Advertising, brands, differentiation`], [`廣告、產品差異`, `Advertising, differentiation`], [`廣告`, `Advertising`]],
            [[`長期經濟利潤`, `Long-run economic profit`], [`零`, `Zero`], [`零`, `Zero`], [`可以是正數`, `Can be positive`], [`可以是正數`, `Can be positive`]]
          ]
        }],
        ['p', `完全競爭的企業面對水平的需求曲線：價格稍高就賣不出，價格低一點也沒有必要。其他三種結構的企業面對向下傾斜的需求曲線，要減價才能多賣，所以邊際收入低於價格。需求曲線越缺乏彈性（替代品越少），企業的定價能力越大。`,
              `A perfectly competitive firm faces a flat demand curve: charge a little more and it sells nothing, and there is no point charging less. Firms in the other three structures face downward-sloping demand: to sell more they must cut the price, so marginal revenue is below price. The less elastic the demand (the fewer the substitutes), the more pricing power the firm has.`],
        ['p', `入行門檻決定長期利潤能否維持。完全競爭和壟斷性競爭容易入行，有利潤就會吸引新企業加入，直至經濟利潤消失；寡頭壟斷和壟斷的門檻高，例如龐大的資本需要、專利、牌照、網絡效應或規模經濟，利潤可以長期維持。`,
              `Barriers to entry decide whether profits last. Entry is easy in perfect and monopolistic competition, so profits draw in new firms until economic profit disappears. In oligopoly and monopoly, barriers such as huge capital needs, patents, licences, network effects or economies of scale let profits persist.`],
        ['w', 'sort', {
          cats: [[`完全競爭`, `Perfect competition`], [`壟斷性競爭`, `Monopolistic competition`], [`寡頭壟斷`, `Oligopoly`], [`壟斷`, `Monopoly`]],
          items: [
            { t: [`大量農場出售同一品種的小麥`, `Many farms selling the same grade of wheat`], c: 0, x: [`產品相同、賣家眾多，每個農場都只能接受市場價格。`, `Identical product and many sellers: each farm takes the market price.`] },
            { t: [`一個城市裏數以百計的餐廳`, `Hundreds of restaurants in a city`], c: 1, x: [`賣家多、容易入行，但每間餐廳的菜式和地點都不同。`, `Many sellers and easy entry, but each differs in food and location.`] },
            { t: [`兩間公司主導全球大型客機製造`, `Two firms dominating large passenger jet manufacturing`], c: 2, x: [`賣家很少，門檻極高，每間公司都要考慮對手的反應。`, `Very few sellers and huge barriers; each must weigh the rival's response.`] },
            { t: [`一個地區唯一的供水公司`, `The only water utility in a region`], c: 3, x: [`沒有替代品，屬受規管的自然壟斷。`, `No substitute: a regulated natural monopoly.`] },
            { t: [`眾多洗髮水品牌`, `Many shampoo brands`], c: 1, x: [`產品有差異，靠廣告和品牌競爭。`, `Differentiated products competing through advertising and brands.`] },
            { t: [`少數幾間全國性的流動電話網絡營辦商`, `A handful of national mobile network operators`], c: 2, x: [`牌照和網絡投資形成高門檻，只有少數公司。`, `Licences and network investment create high barriers, leaving a few firms.`] }
          ]
        }],
        ['key', `市場結構由賣家數目、產品差異、入行門檻、定價能力和非價格競爭決定；門檻越低，長期經濟利潤越容易被競爭消除。`,
                `Market structure turns on the number of sellers, differentiation, entry barriers, pricing power and non-price competition; the lower the barriers, the faster competition removes long-run economic profit.`]
      ]
    },
    {
      id: 'l3',
      title: [`不完全競爭下的定價`, `Pricing under imperfect competition`],
      blocks: [
        ['h3', `壟斷性競爭`, `Monopolistic competition`],
        ['p', `短期內，壟斷性競爭的企業像一間小型壟斷企業：在 MR = MC 決定產量，再按需求曲線定價，可能賺取經濟利潤。但入行容易，利潤會吸引新對手推出相近的產品，令每間企業的需求下降，直至價格等於平均總成本、經濟利潤為零。長期均衡時，價格高於邊際成本，產量也低於平均成本最低的水平，即有過剩產能（excess capacity）；這是消費者為產品多樣性付出的代價。`,
              `In the short run a monopolistically competitive firm acts like a small monopolist: it sets output where MR = MC, prices off its demand curve and may earn an economic profit. But entry is easy, so profits attract rivals with similar products, shrinking each firm's demand until price equals average total cost and economic profit is zero. In long-run equilibrium price is above marginal cost and output is below the level of minimum average cost, excess capacity; that is the price consumers pay for variety.`],
        ['h3', `壟斷`, `Monopoly`],
        ['p', `壟斷企業同樣在 MR = MC 生產，但面對整個市場的需求，價格高於邊際成本，產量比完全競爭少，造成無謂損失（deadweight loss）。如果能夠按顧客的付款意願收取不同價格（價格歧視，price discrimination），壟斷企業可以增加產量和利潤。自然壟斷通常受規管：按邊際成本定價最有效率，但企業會虧損，需要補貼；按平均成本定價令企業打和，但產量較低。`,
              `A monopolist also produces where MR = MC, but faces the whole market's demand, so price is above marginal cost and output is below the competitive level, creating a deadweight loss. If it can charge customers different prices by willingness to pay (price discrimination), it can raise both output and profit. Natural monopolies are usually regulated: marginal-cost pricing is most efficient but leaves the firm losing money and needing a subsidy, while average-cost pricing lets it break even at lower output.`],
        ['h3', `寡頭壟斷`, `Oligopoly`],
        ['p', `寡頭壟斷的特點是互相依存：每間企業的最佳決定，取決於對手怎樣反應。不同的假設，帶來不同的模型：`,
              `The mark of oligopoly is interdependence: each firm's best choice depends on how its rivals respond. Different assumptions give different models:`],
        ['tbl', {
          head: [[`模型`, `Model`], [`假設`, `Assumption`], [`結果`, `Result`]],
          rows: [
            [[`拗折需求曲線`, `Kinked demand curve`], [`對手會跟隨減價，但不會跟隨加價`, `Rivals match price cuts but not price rises`], [`價格傾向穩定；成本在一定範圍內變動也不會改價`, `Prices are sticky; costs can move within a range without a price change`]],
            [[`古諾模型`, `Cournot`], [`企業同時決定產量，假設對手產量不變`, `Firms choose output at the same time, taking rivals' output as given`], [`總產量介乎壟斷和完全競爭之間；企業越多，越接近競爭結果`, `Total output lies between monopoly and competition; more firms bring it nearer competition`]],
            [[`斯塔克爾伯格模型`, `Stackelberg`], [`領先者先決定產量，跟隨者再回應`, `A leader sets output first and followers respond`], [`領先者產量和利潤較高`, `The leader produces and earns more`]],
            [[`主導企業模型`, `Dominant firm`], [`一間大企業定價，小企業跟隨該價格`, `One large firm sets the price and small firms follow it`], [`主導企業按剩餘需求定價`, `The dominant firm prices off the residual demand`]],
            [[`納殊均衡與勾結`, `Nash equilibrium and collusion`], [`每間企業在對手策略已知時選擇最佳策略`, `Each firm picks its best strategy given the rivals' strategies`], [`可能出現囚徒困境；勾結可以提高利潤但不穩定`, `A prisoner's dilemma can arise; collusion raises profits but is unstable`]]
          ]
        }],
        ['ex', `例子：古諾模型與其他結構的比較`, `Example: Cournot against the other structures`,
              `市場需求 P = 100 − Q，每間企業的邊際成本都是 10。壟斷：Q = 45，P = 55。兩間企業的古諾均衡：每間生產 30，總產量 60，P = 40。完全競爭：P = MC = 10，Q = 90。企業數目 n 增加時，古諾總產量 = n ÷ (n + 1) × 90，價格逐步跌向 10。`,
              `Market demand is P = 100 − Q and every firm's marginal cost is 10. Monopoly: Q = 45 and P = 55. A two-firm Cournot equilibrium: each produces 30, total output is 60 and P = 40. Perfect competition: P = MC = 10 and Q = 90. As the number of firms n rises, Cournot output = n ÷ (n + 1) × 90, and the price falls towards 10.`],
        ['p', `下面是兩間寡頭企業的定價博弈。兩間都定高價，合共利潤最高；但不論對手怎樣做，減價對自己都較好，所以結果是雙方都減價：這就是囚徒困境（prisoner's dilemma）。試改動利潤數字，看看甚麼時候勾結會變得穩定。`,
              `Below is a pricing game between two oligopolists. Both pricing high gives the highest joint profit, but whatever the rival does, cutting the price is better for each, so both cut: a prisoner's dilemma. Change the payoffs to see when collusion becomes stable.`],
        ['w', 'game', {}],
        ['p', `勾結（collusion）較容易成功的條件包括：企業數目少、成本和產品相近、需求穩定、入行門檻高、容易察覺對手欺騙，以及法律對反競爭行為的執法較弱。現實中，寡頭企業更常見的是價格領導（price leadership）、非價格競爭，或偶爾爆發的價格戰。`,
              `Collusion is more likely to hold when there are few firms with similar costs and products, demand is stable, entry barriers are high, cheating is easy to spot, and enforcement against anticompetitive conduct is weak. In practice oligopolists more often show price leadership, non-price competition or the occasional price war.`],
        ['key', `壟斷性競爭長期經濟利潤為零但有過剩產能；壟斷在 MR = MC 生產並造成無謂損失；寡頭壟斷互相依存，結果視乎對手的反應，勾結有利可圖但不穩定。`,
                `Monopolistic competition ends with zero economic profit and excess capacity; a monopolist produces where MR = MC with a deadweight loss; oligopolists are interdependent, so outcomes depend on rivals' responses, and collusion pays but is unstable.`]
      ]
    },
    {
      id: 'l4',
      title: [`判斷市場結構：集中度指標`, `Identifying market structure: concentration measures`],
      blocks: [
        ['p', `分析員可以從需求彈性、企業數目和定價行為判斷市場結構，也常用集中度指標量度市場有多集中：`,
              `Analysts can judge market structure from demand elasticity, the number of firms and pricing behaviour, and they often measure how concentrated a market is:`],
        ['f', `CR_N = 最大 N 間企業的市場佔有率總和；HHI = Σ（各企業以百分比計的市場佔有率）²`, `N 企業集中度比率和赫芬達爾指數`, `The N-firm concentration ratio and the Herfindahl–Hirschman index`],
        ['ex', `例子：集中度比率和 HHI`, `Example: a concentration ratio and the HHI`,
              `七間企業的佔有率是 30%、25%、20%、10%、5%、5%、5%。CR4 = 85%。HHI = 30² + 25² + 20² + 10² + 3 × 5² = 2,100，相當於約 4.8 間同等規模的企業（10,000 ÷ 2,100）。如果最大的兩間合併，HHI 升至 55² + 20² + 10² + 3 × 5² = 3,600，增加 1,500（= 2 × 30 × 25）。`,
              `Seven firms have shares of 30%, 25%, 20%, 10%, 5%, 5% and 5%. CR4 = 85%. HHI = 30² + 25² + 20² + 10² + 3 × 5² = 2,100, the equivalent of about 4.8 equal-size firms (10,000 ÷ 2,100). If the two largest merge, the HHI rises to 55² + 20² + 10² + 3 × 5² = 3,600, up 1,500 (= 2 × 30 × 25).`],
        ['w', 'hhi', { shares: [30, 25, 20, 10, 5, 5, 5], n: 4 }],
        ['p', `HHI 把佔有率平方，所以大企業的權重更大，比集中度比率更能反映規模不均和合併的影響。競爭監管機構常以合併前後的 HHI 水平和變動，初步篩選需要深入審查的合併。`,
              `Because the HHI squares shares, it gives large firms more weight and reflects unequal sizes and mergers better than a concentration ratio. Competition authorities often screen mergers for closer review using the HHI's level and change.`],
        ['ul', [`<b>集中度比率對大企業之間的合併不敏感</b>：如果合併的兩間都在最大 N 間之內，而沒有其他企業補上，CR_N 不會改變，但市場力量其實增加了。`,
                `<b>兩者都不計入門檻和潛在競爭</b>：一個集中的市場，如果入行容易（可競爭市場，contestable market），企業仍然難以抬高價格。`,
                `<b>兩者都不反映需求彈性和替代品</b>，也取決於怎樣界定市場：國際競爭、網上銷售和跨行業替代品，都可能令本地的集中度數字誇大了市場力量。`],
              [`<b>Concentration ratios miss mergers among the largest firms</b>: if both merging firms are already in the top N and no other firm moves up, CR_N does not change, though market power has grown.`,
               `<b>Neither counts barriers or potential competition</b>: a concentrated market where entry is easy (a contestable market) still leaves firms little room to raise prices.`,
               `<b>Neither reflects demand elasticity or substitutes</b>, and both depend on how the market is defined: international competition, online sales and substitutes from other industries can make local concentration figures overstate market power.`]],
        ['key', `CR_N 加總最大 N 間企業的佔有率，HHI 加總佔有率的平方；兩者都方便，但都忽略入行門檻、潛在競爭和市場界定的問題。`,
                `CR_N adds up the top N firms' shares and the HHI adds up squared shares; both are handy, but both ignore entry barriers, potential competition and market definition.`]
      ]
    }
  ],
  quiz: [
    [`完全競爭的企業在短期內應該停產的情況是甚麼？`, `When should a perfectly competitive firm shut down in the short run?`,
      [[`價格低於平均總成本的最低點`, `When price is below minimum average total cost`], [`價格低於平均變動成本的最低點`, `When price is below minimum average variable cost`], [`價格低於邊際成本的最低點`, `When price is below the minimum of marginal cost`]], 1,
      `只要收入能支付變動成本，繼續生產的虧損就小於固定成本。`, `As long as revenue covers variable cost, producing loses less than the fixed cost.`],
    [`市場價格介乎平均變動成本和平均總成本的最低點之間，企業應該怎樣做？`, `The market price is between minimum AVC and minimum ATC. What should the firm do?`,
      [[`短期內繼續生產，長期退出`, `Produce for now, exit in the long run`], [`立即停產並退出市場`, `Shut down and leave the market at once`], [`擴大產量直至賺取利潤`, `Expand output until it earns a profit`]], 0,
      `短期內收入可以支付部分固定成本；長期如果價格仍低於平均總成本，就應退出。`, `In the short run revenue covers part of fixed cost; in the long run, exit if price stays below ATC.`],
    [`壟斷性競爭市場的長期均衡有甚麼特點？`, `What marks long-run equilibrium in monopolistic competition?`,
      [[`經濟利潤是正數，而且沒有過剩產能`, `Positive economic profit and no excess capacity`], [`價格等於邊際成本，而且產量最大`, `Price equals marginal cost and output is largest`], [`經濟利潤為零，而且有過剩產能`, `Zero economic profit with excess capacity`]], 2,
      `容易入行令利潤消失，但價格仍高於邊際成本，產量低於平均成本最低點。`, `Easy entry removes profit, but price stays above marginal cost with output below minimum average cost.`],
    [`在拗折需求曲線模型中，為甚麼價格傾向穩定？`, `In the kinked demand curve model, why are prices sticky?`,
      [[`對手跟隨減價，但不跟隨加價`, `Rivals match price cuts but not price rises`], [`政府規定了價格上限`, `The government caps the price`], [`所有企業的成本完全相同`, `Every firm has exactly the same costs`]], 0,
      `加價會失去顧客，減價又會引發對手跟隨，所以企業不願改價。`, `A rise loses customers and a cut is matched, so firms avoid changing price.`],
    [`市場需求 P = 100 − Q，邊際成本 10，兩間企業按古諾模型競爭。市場價格是多少？`, `Market demand is P = 100 − Q, marginal cost is 10 and two firms compete à la Cournot. What is the market price?`,
      [[`55`, `55`], [`40`, `40`], [`10`, `10`]], 1,
      `總產量 = 2/3 × 90 = 60，P = 100 − 60 = 40；55 是壟斷價格，10 是競爭價格。`, `Total output = 2/3 × 90 = 60, so P = 40; 55 is the monopoly price and 10 the competitive one.`],
    [`囚徒困境說明了甚麼？`, `What does the prisoner's dilemma show?`,
      [[`勾結一定會成功並長期維持`, `Collusion always succeeds and lasts`], [`各自追求最佳結果，可能令雙方都較差`, `Each doing its best can leave both worse off`], [`寡頭企業之間沒有互相影響`, `Oligopolists do not affect one another`]], 1,
      `雙方都有減價的優勢策略，結果比合作定高價差。`, `Each has a dominant strategy to cut price, ending worse than cooperating on a high price.`],
    [`五間企業的佔有率是 40%、30%、15%、10%、5%。HHI 是多少？`, `Five firms hold 40%, 30%, 15%, 10% and 5%. What is the HHI?`,
      [[`2,850`, `2,850`], [`10,000`, `10,000`], [`2,500`, `2,500`]], 0,
      `40² + 30² + 15² + 10² + 5² = 1,600 + 900 + 225 + 100 + 25 = 2,850。`, `40² + 30² + 15² + 10² + 5² = 1,600 + 900 + 225 + 100 + 25 = 2,850.`],
    [`與集中度比率比較，HHI 的優點是甚麼？`, `What is an advantage of the HHI over a concentration ratio?`,
      [[`它反映入行門檻和潛在競爭`, `It reflects entry barriers and potential competition`], [`它不受市場界定影響`, `It does not depend on how the market is defined`], [`它更能反映大企業之間的合併`, `It better reflects mergers between large firms`]], 2,
      `HHI 把佔有率平方，大企業合併會令它明顯上升。`, `Squaring shares makes the HHI rise sharply when large firms merge.`]
  ],
  terms: [
    [`經濟利潤`, `Economic profit`, `總收入減去包括機會成本在內的總成本。`, `Total revenue minus total cost including opportunity costs.`],
    [`正常利潤`, `Normal profit`, `資本和企業家時間在別處可賺取的回報；經濟利潤為零時剛好賺到。`, `The return capital and the owner's time could earn elsewhere; earned exactly at zero economic profit.`],
    [`邊際成本`, `Marginal cost`, `多生產一單位所增加的總成本。`, `The extra total cost of one more unit.`],
    [`邊際收入`, `Marginal revenue`, `多賣一單位所增加的總收入。`, `The extra total revenue from one more unit sold.`],
    [`收支平衡點`, `Breakeven point`, `總收入等於總成本的一點；完全競爭時價格等於平均總成本最低點。`, `Where total revenue equals total cost; in perfect competition, price at minimum ATC.`],
    [`停產點`, `Shutdown point`, `價格等於平均變動成本最低點；低於此應停產。`, `Price at minimum AVC; below it the firm should shut down.`],
    [`規模經濟`, `Economies of scale`, `產量增加時長期平均成本下降。`, `Long-run average cost falling as output rises.`],
    [`最低有效規模`, `Minimum efficient scale`, `長期平均成本最低的最小產量。`, `The smallest output at which long-run average cost is lowest.`],
    [`價格接受者`, `Price taker`, `不能影響市場價格、只能接受它的企業。`, `A firm that cannot influence the market price and simply accepts it.`],
    [`壟斷性競爭`, `Monopolistic competition`, `賣家眾多、產品有差異、容易入行的市場結構。`, `A structure with many sellers, differentiated products and easy entry.`],
    [`寡頭壟斷`, `Oligopoly`, `少數賣家、入行門檻高、互相依存的市場結構。`, `A structure with few interdependent sellers and high entry barriers.`],
    [`過剩產能`, `Excess capacity`, `產量低於平均成本最低的水平。`, `Output below the level of minimum average cost.`],
    [`價格歧視`, `Price discrimination`, `對不同顧客收取不同價格。`, `Charging different customers different prices.`],
    [`古諾模型`, `Cournot model`, `寡頭企業同時決定產量的模型。`, `An oligopoly model in which firms choose output at the same time.`],
    [`納殊均衡`, `Nash equilibrium`, `給定對手的選擇，各方都不想改變自己選擇的狀態。`, `A state where, given the others' choices, no one wants to change their own.`],
    [`集中度比率`, `Concentration ratio`, `最大 N 間企業的市場佔有率總和。`, `The combined market share of the largest N firms.`],
    [`赫芬達爾指數`, `Herfindahl–Hirschman index (HHI)`, `各企業市場佔有率平方的總和。`, `The sum of the squared market shares of all firms.`],
    [`可競爭市場`, `Contestable market`, `入行和退出容易，即使集中也難以抬價的市場。`, `A market with easy entry and exit, where even a concentrated industry cannot raise prices much.`]
  ]
});
