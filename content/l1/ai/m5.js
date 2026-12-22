/* CFA Level I · Alternative Investments · LM5 — Natural Resources (original content) */
IF.addModule({
  id: 'ai5',
  intro: [
    `天然資源包括未開發土地、林地、農地和商品。這些資產的回報來源與股票和債券很不同：樹木會自然生長，農地每年產出農作物，商品期貨的回報則受期貨曲線的形狀影響。本單元介紹各類天然資源的特點，拆解商品期貨的回報來源，再討論天然資源在組合中的角色。`,
    `Natural resources include raw land, timberland, farmland and commodities. Their returns come from sources quite unlike shares and bonds: trees grow by themselves, farmland produces crops every year, and commodity futures returns depend on the shape of the futures curve. This module covers the features of each kind of natural resource, breaks down the sources of return on commodity futures, and discusses the role of natural resources in a portfolio.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`土地、林地、農地和商品`, `Land, timberland, farmland and commodities`],
      blocks: [
        ['tbl', {
          head: [[`資產`, `Asset`], [`回報來源`, `Sources of return`], [`主要風險和特點`, `Main risks and features`]],
          rows: [
            [[`未開發土地`, `Raw land`], [`土地增值，特別是將來開發的潛力，類似一份開發的期權`, `Appreciation, especially development potential, much like an option to develop`], [`沒有收入，但要支付稅項和持有成本；流動性很差`, `No income, but taxes and holding costs; very illiquid`]],
            [[`林地`, `Timberland`], [`樹木自然生長（生物增長）、木材價格和土地增值`, `Biological growth of the trees, timber prices and land appreciation`], [`可以在木材價格低時延遲砍伐；面對火災、蟲害和天氣風險；亦可產生碳信用`, `Harvests can be delayed when prices are low; exposed to fire, pests and weather; can generate carbon credits`]],
            [[`農地`, `Farmland`], [`農作物收入或租金，以及土地增值`, `Crop income or rent, plus land appreciation`], [`受天氣、作物價格和用水影響；分為一年生作物和果園、葡萄園等多年生作物`, `Exposed to weather, crop prices and water; divided into annual row crops and permanent crops such as orchards and vineyards`]],
            [[`商品`, `Commodities`], [`價格變動；以期貨投資時還有轉倉和抵押品回報`, `Price changes; with futures, also roll and collateral returns`], [`能源、工業金屬、貴金屬、農產品和畜牧產品；實物倉存成本高，多以期貨投資`, `Energy, industrial and precious metals, agriculture and livestock; costly to store, so mostly held through futures`]]
          ]
        }],
        ['p', `林地有一個獨特的好處：即使經濟和木材價格不好，樹木仍然生長，木材的價值隨之增加；管理人可以在價格低時延遲砍伐，等價格回升。這種彈性令林地的回報與經濟周期的關係較弱。商品則很少直接持有實物，投資者多透過期貨、商品相關公司的股份或商品基金取得風險。`,
              `Timberland has a unique advantage: even when the economy and timber prices are weak, the trees keep growing and the timber's value increases, and managers can delay harvesting until prices recover. This flexibility weakens the link between timberland returns and the economic cycle. Commodities, by contrast, are rarely held physically; investors gain exposure through futures, shares of commodity producers or commodity funds.`],
        ['ca', `加拿大擁有大量林地、農地和礦產資源，多倫多證券交易所上市的能源、礦業和林業公司比重很高。加拿大的大型退休基金亦直接投資農地和林地，作為長期實物資產的一部分。`,
               `Canada has vast timberland, farmland and mineral resources, and energy, mining and forestry companies make up a large part of the Toronto Stock Exchange. Canada's large pension funds also invest directly in farmland and timberland as part of their long-term real assets.`],
        ['key', `未開發土地的回報來自增值和開發潛力，沒有收入；林地的回報來自生物增長、木材價格和土地增值，可延遲砍伐；農地來自作物收入和土地增值；商品主要透過期貨投資，回報來自價格變動、轉倉和抵押品。`,
                `Raw land earns appreciation and development potential with no income; timberland earns biological growth, timber prices and land appreciation, with the option to delay harvests; farmland earns crop income and appreciation; commodities are mainly held through futures, earning price changes, roll and collateral returns.`]
      ]
    },
    {
      id: 'l2',
      title: [`商品期貨的回報來源`, `Sources of return on commodity futures`],
      blocks: [
        ['p', `持有全數以現金作抵押的商品期貨好倉（即把期貨的名義金額全數存放在國庫券等短期資產），回報可以拆成三部分：`,
              `A fully collateralised long commodity futures position, with the full notional amount held in treasury bills or similar, earns a return in three parts:`],
        ['ol', [`<b>現貨回報</b>（spot return）：商品現貨價格的變動。`,
                `<b>轉倉回報</b>（roll return，又稱 roll yield）：期貨快到期時要沽出到期合約、買入下一份合約，兩者的價差帶來的回報。`,
                `<b>抵押品回報</b>（collateral return）：作抵押的現金賺取的利息。`],
               [`<b>Spot return</b>: the change in the commodity's spot price.`,
                `<b>Roll return</b> (roll yield): as a contract nears expiry it is sold and the next one bought, and the price gap between them produces a return.`,
                `<b>Collateral return</b>: the interest earned on the cash held as collateral.`]],
        ['p', `期貨曲線向上傾斜稱為期貨溢價（contango）：較遠期合約較貴，轉倉時「賣平買貴」，轉倉回報為負，常見於倉存成本高的商品。期貨曲線向下傾斜稱為現貨溢價（backwardation）：較遠期合約較便宜，轉倉時「賣貴買平」，轉倉回報為正，常見於供應緊張、持有實物的便利收益高時。`,
              `An upward-sloping futures curve is contango: later contracts cost more, so rolling sells low and buys high and the roll return is negative, common for commodities that are costly to store. A downward-sloping curve is backwardation: later contracts are cheaper, so rolling sells high and buys low and the roll return is positive, common when supply is tight and the convenience yield of holding the physical commodity is high.`],
        ['w', 'lines', {
          unit: '$',
          x: ['0', '1', '2', '3', '4', '5', '6'],
          cap: [`橫軸：期貨到期的月數（0 為現貨）；縱軸：價格。示例數字。`, `Across: months to the futures' expiry (0 is spot); up: price. Illustrative numbers.`],
          sets: [
            { t: [`期貨溢價（contango）`, `Contango`], y: [80, 80.8, 81.6, 82.3, 83.0, 83.6, 84.2], d: [`較遠期合約較貴；轉倉時要以較高價格買入下一份合約，轉倉回報為負。`, `Later contracts are dearer; each roll buys the next contract at a higher price, so the roll return is negative.`] },
            { t: [`現貨溢價（backwardation）`, `Backwardation`], y: [80, 79.0, 78.1, 77.3, 76.6, 76.0, 75.5], d: [`較遠期合約較便宜；轉倉時以較低價格買入下一份合約，轉倉回報為正。`, `Later contracts are cheaper; each roll buys the next contract at a lower price, so the roll return is positive.`] }
          ]
        }],
        ['ex', `例子：拆解商品期貨的回報`, `Example: breaking down a commodity futures return`,
              `一年內商品現貨價格上升 5%。期貨曲線呈期貨溢價：每次轉倉時，到期合約 80、下一份合約 81，每次轉倉回報 = (80 − 81) ÷ 80 = −1.25%，一年轉倉四次約 −5%。抵押品孳息率 4%。總回報 ≈ 5% − 5% + 4% = 4%：即使現貨價格上升，期貨投資者的回報亦可能遠低於現貨升幅。`,
              `Over a year the commodity's spot price rises 5%. The curve is in contango: at each roll the expiring contract is 80 and the next 81, so each roll returns (80 − 81) ÷ 80 = −1.25%, about −5% over four rolls a year. The collateral earns 4%. Total return ≈ 5% − 5% + 4% = 4%: even with the spot price rising, a futures investor can earn far less than the spot gain.`],
        ['w', 'rollret', {}],
        ['p', `解釋期貨曲線形狀的理論包括：保險理論（生產商為對沖價格下跌而沽出期貨，投機者要求補償，所以期貨價格低於預期現貨價格，稱為正常現貨溢價）；對沖壓力假說（生產商和用家都會對沖，淨對沖方向決定曲線形狀）；以及倉存理論（倉存成本令曲線向上，便利收益令曲線向下）。`,
              `Theories of the curve's shape include the insurance theory (producers sell futures to hedge falling prices, and speculators demand compensation, so futures sit below expected spot prices: normal backwardation); the hedging pressure hypothesis (both producers and users hedge, and the net direction sets the curve's shape); and the theory of storage (storage costs push the curve up, convenience yield pushes it down).`],
        ['key', `全數抵押的商品期貨回報 ≈ 現貨回報 + 轉倉回報 + 抵押品回報。期貨溢價時轉倉回報為負，現貨溢價時為正。曲線形狀可以用保險理論、對沖壓力假說和倉存理論解釋。`,
                `A fully collateralised commodity futures return ≈ spot return + roll return + collateral return. The roll return is negative in contango and positive in backwardation. The curve's shape is explained by the insurance theory, the hedging pressure hypothesis and the theory of storage.`]
      ]
    },
    {
      id: 'l3',
      title: [`天然資源在組合中的角色`, `The role of natural resources in a portfolio`],
      blocks: [
        ['ul', [`<b>對沖通脹</b>：商品價格往往是通脹的來源，與未預期的通脹正相關；土地、林地和農地屬實物資產，長期能保存購買力。`,
                `<b>分散風險</b>：天然資源與股票和債券的長期相關性較低，但在金融危機時相關性可能突然上升，分散效果減弱。`,
                `<b>ESG 和能源轉型</b>：林地可產生碳信用；能源轉型增加對銅、鋰等金屬的需求，同時令部分化石能源資產面對擱淺風險。`],
               [`<b>Inflation hedge</b>: commodity prices are often a source of inflation and correlate positively with unexpected inflation; land, timberland and farmland are real assets that preserve purchasing power over time.`,
                `<b>Diversification</b>: natural resources have low long-run correlation with shares and bonds, though correlations can jump in a crisis, weakening the benefit.`,
                `<b>ESG and the energy transition</b>: timberland can generate carbon credits; the energy transition raises demand for metals such as copper and lithium while leaving some fossil fuel assets at risk of being stranded.`]],
        ['tbl', {
          head: [[`方面`, `Aspect`], [`要留意的地方`, `Points to watch`]],
          rows: [
            [[`波動和周期`, `Volatility and cycles`], [`商品價格波動大，而且有長達多年的上升和下跌周期`, `Commodity prices are volatile and move in cycles lasting years`]],
            [[`指數的組成`, `Index make-up`], [`部分商品指數以能源為主，表現很受油價影響`, `Some commodity indexes are dominated by energy and track oil prices closely`]],
            [[`期貨曲線`, `Futures curve`], [`長期處於期貨溢價的商品，轉倉回報會持續拖低期貨回報`, `Commodities stuck in contango see roll returns drag down futures returns year after year`]],
            [[`私人實物資產`, `Private real assets`], [`林地和農地流動性差、估值平滑，報告的風險偏低`, `Timberland and farmland are illiquid and appraisal-smoothed, so reported risk is too low`]]
          ]
        }],
        ['key', `天然資源可以對沖通脹（商品與未預期通脹正相關，土地和林地保存購買力）和分散風險，但在危機中相關性可能上升；亦與 ESG 和能源轉型有關。投資時要留意價格周期、指數組成、轉倉回報的拖累，以及私人實物資產的估值平滑。`,
                `Natural resources can hedge inflation (commodities track unexpected inflation, land and timber preserve purchasing power) and diversify, though correlations may rise in a crisis; they also tie into ESG and the energy transition. Investors should watch price cycles, index make-up, the drag of roll returns and appraisal smoothing in private real assets.`]
      ]
    }
  ],
  quiz: [
    [`林地回報有哪一個其他資產沒有的來源？`, `Which source of return is unique to timberland?`,
      [[`樹木的生物增長`, `Biological growth of the trees`], [`租客每月繳交的租金`, `Monthly rent paid by tenants`], [`期貨轉倉的回報`, `The roll return on futures`]], 0,
      `即使價格不好，樹木仍然生長。`, `Trees keep growing even when prices are weak.`],
    [`未開發土地的回報主要來自甚麼？`, `Where does raw land's return mainly come from?`,
      [[`穩定的租金收入`, `Steady rental income from tenants`], [`增值和開發潛力`, `Appreciation and development potential`], [`每年的農作物收入`, `Income from each year's crops`]], 1,
      `土地本身沒有收入，還有持有成本。`, `The land itself earns nothing and has holding costs.`],
    [`全數抵押的商品期貨好倉，回報由哪三部分組成？`, `What three parts make up a fully collateralised commodity futures return?`,
      [[`股息、票息和租金`, `Dividends, coupons and rent`], [`現貨、轉倉和抵押品回報`, `Spot, roll and collateral returns`], [`利息、費用和稅項`, `Interest, fees and taxes`]], 1,
      `抵押品回報來自作抵押的現金所賺的利息。`, `The collateral return is interest on the cash held.`],
    [`期貨曲線呈期貨溢價（contango）時，轉倉回報是怎樣的？`, `When the futures curve is in contango, what is the roll return?`,
      [[`正數`, `Positive`], [`零`, `Zero`], [`負數`, `Negative`]], 2,
      `較遠期合約較貴，轉倉時要以較高價格買入。`, `Later contracts cost more, so rolling buys high.`],
    [`現貨升 3%，每次轉倉回報 +1%、一年轉倉四次，抵押品孳息率 4%。總回報約是多少？`, `Spot rises 3%, each roll returns +1% with four rolls a year, and collateral yields 4%. What is the total return, approximately?`,
      [[`11%`, `11%`], [`8%`, `8%`], [`7%`, `7%`]], 0,
      `3% + 4% + 4% = 11%。`, `3% + 4% + 4% = 11%.`],
    [`哪個理論認為生產商為對沖而沽出期貨，令期貨價格低於預期現貨價格？`, `Which theory says producers selling futures to hedge push futures below expected spot prices?`,
      [[`倉存理論`, `The theory of storage`], [`保險理論`, `The insurance theory`], [`有效市場假說`, `The efficient market hypothesis`]], 1,
      `投機者要求補償，形成正常現貨溢價。`, `Speculators demand compensation: normal backwardation.`],
    [`天然資源在組合中最常被引用的好處是甚麼？`, `Which benefit of natural resources in a portfolio is most often cited?`,
      [[`對沖通脹`, `An inflation hedge`], [`保證正回報`, `A guaranteed positive return`], [`流動性很高`, `Very high liquidity`]], 0,
      `商品與未預期通脹正相關，實物資產保存購買力。`, `Commodities track unexpected inflation and real assets preserve purchasing power.`],
    [`為甚麼林地和農地報告的風險可能偏低？`, `Why might reported risk on timberland and farmland be too low?`,
      [[`價格由政府固定`, `Prices are fixed by government`], [`它們沒有任何風險`, `They carry no risk at all`], [`流動性差、估值平滑`, `Illiquidity and appraisal smoothing`]], 2,
      `估值為本的回報低估波動率。`, `Appraisal-based returns understate volatility.`]
  ],
  terms: [
    [`未開發土地`, `Raw land`, `沒有建築物或開發的土地。`, `Land with no buildings or development.`],
    [`林地`, `Timberland`, `用作種植和砍伐木材的土地。`, `Land used to grow and harvest timber.`],
    [`生物增長`, `Biological growth`, `樹木或農作物自然生長帶來的價值增加。`, `Value added as trees or crops grow.`],
    [`現貨回報`, `Spot return`, `商品現貨價格變動帶來的回報。`, `Return from changes in the commodity's spot price.`],
    [`轉倉回報`, `Roll return`, `把到期期貨轉到下一份合約時的價差回報。`, `Return from the price gap when rolling to the next futures contract.`],
    [`抵押品回報`, `Collateral return`, `期貨抵押現金賺取的利息。`, `Interest earned on cash held as futures collateral.`],
    [`正常現貨溢價`, `Normal backwardation`, `期貨價格低於預期未來現貨價格的情況。`, `Futures prices below expected future spot prices.`],
    [`對沖壓力假說`, `Hedging pressure hypothesis`, `淨對沖方向決定期貨曲線形狀的理論。`, `The theory that the net direction of hedging shapes the futures curve.`],
    [`倉存理論`, `Theory of storage`, `以倉存成本和便利收益解釋期貨曲線的理論。`, `Explains the futures curve by storage costs and convenience yield.`],
    [`擱淺資產`, `Stranded asset`, `因政策或技術改變而提早失去價值的資產。`, `An asset losing value early because of policy or technology changes.`]
  ]
});
