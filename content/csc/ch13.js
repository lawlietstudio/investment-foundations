/* CSC · Section 5 · Chapter 13 — Fundamental and technical analysis (original content) */
IF.addModule({
  id: 'ch13',
  intro: [
    `怎樣決定買哪一隻股票、甚麼時候買？<b>基本分析</b>研究經濟、行業和公司本身，估計證券的內在價值；<b>技術分析</b>研究價格和成交量的走勢，嘗試判斷入市和離場的時機。本章由宏觀經濟和行業分析開始，介紹常用的估值方法和有效市場假說，最後介紹技術分析的圖表和指標。`,
    `How do you decide which stock to buy, and when? <b>Fundamental analysis</b> studies the economy, the industry and the company to estimate a security's intrinsic value; <b>technical analysis</b> studies price and volume patterns to judge when to buy and sell. This chapter starts with economic and industry analysis, covers common valuation methods and the efficient market hypothesis, and ends with technical charts and indicators.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`宏觀經濟分析`, `Macroeconomic analysis`],
      blocks: [
        ['p', `基本分析可以「由上而下」（top-down）或「由下而上」（bottom-up）進行。由上而下的分析先看整體經濟和市場，再選擇前景較好的行業，最後在行業內挑選公司；由下而上的分析則直接研究個別公司，較少理會經濟和行業的大方向。很多分析員兩者並用。`,
              `Fundamental analysis can run <b>top-down</b> or <b>bottom-up</b>. Top-down starts with the economy and the market, picks industries with better prospects, then chooses companies within them; bottom-up goes straight to individual companies with less regard for the economic and industry backdrop. Many analysts combine the two.`],
        ['h3', `經濟怎樣影響股價`, `How the economy moves share prices`],
        ['ul', [`<b>利率</b>：利率上升會提高公司的借貸成本、令未來現金流的現值下降，並令債券相對股票更吸引，所以一般對股價不利；利率下降則相反。`,
                `<b>經濟增長</b>：經濟擴張時企業盈利上升；衰退時盈利下跌，週期性行業受影響最大。股市通常會<b>領先</b>經濟，在衰退結束前已開始回升。`,
                `<b>通脹</b>：溫和而穩定的通脹問題不大；高通脹會侵蝕盈利的實際價值，並往往令央行加息。`,
                `<b>財政政策和匯率</b>：減稅和政府開支增加可以刺激需求；加元走強對進口商有利，對出口商和以美元賺取收入的資源公司不利。`],
               [`<b>Interest rates</b>: higher rates raise companies' borrowing costs, lower the present value of future cash flows and make bonds more attractive next to stocks, so they usually weigh on share prices; falling rates do the opposite.`,
                `<b>Growth</b>: earnings rise in expansions and fall in recessions, hitting cyclical industries hardest. The stock market usually <b>leads</b> the economy, starting to recover before a recession ends.`,
                `<b>Inflation</b>: moderate, stable inflation is manageable; high inflation erodes the real value of earnings and tends to bring rate hikes.`,
                `<b>Fiscal policy and the dollar</b>: tax cuts and government spending can boost demand; a stronger loonie helps importers and hurts exporters and resource companies that earn US dollars.`]],
        ['w', 'cycle', { title: [`經濟週期和股市`, `The business cycle and the stock market`], t: 8 }],
        ['p', `<b>行業輪動</b>（sector rotation）策略會按經濟週期調整行業比重：例如在經濟復甦初期偏重金融和非必需消費品，在擴張後期偏重能源和原材料，在放緩時轉向公用事業、必需消費品和醫療保健等防守性行業。實際上週期的轉折點很難準確預測。`,
              `A <b>sector rotation</b> strategy shifts industry weights with the cycle: for example, favouring financials and consumer discretionary early in a recovery, energy and materials late in an expansion, and defensive sectors such as utilities, consumer staples and health care as growth slows. In practice the turning points are hard to time.`],
        ['ca', `加拿大股市的行業比重與美國很不同：在 S&amp;P/TSX 綜合指數中，金融、能源和原材料佔了很大比例，資訊科技和醫療保健的比重則較小。所以加拿大股市的表現與商品價格、利率和銀行業的關係特別密切。`,
               `Canada's market is weighted very differently from the US: financials, energy and materials make up a large share of the S&amp;P/TSX Composite Index, while technology and health care are much smaller. Canadian stocks are therefore closely tied to commodity prices, interest rates and the banks.`]
      ]
    },
    {
      id: 'l2',
      title: [`行業分析`, `Industry analysis`],
      blocks: [
        ['p', `同一個經濟環境對不同行業的影響可以很不同。分析員常按行業對經濟週期的敏感度和增長前景把它們分類：`,
              `The same economy can affect industries very differently. Analysts often group them by sensitivity to the cycle and growth prospects:`],
        ['ul', [`<b>週期性行業</b>：盈利隨經濟大起大落，例如汽車、建築、原材料和航空。`,
                `<b>防守性行業</b>：需求較穩定，經濟轉差時盈利跌幅較小，例如公用事業、食品和必需品零售、電訊。`,
                `<b>增長性行業</b>：收入和盈利的增長速度長期高於整體經濟，例如新興科技。`,
                `<b>投機性行業</b>：前景很不確定、風險很高，可能大賺亦可能全部損失，例如初期的礦產勘探公司。`],
               [`<b>Cyclical industries</b>: earnings swing with the economy, such as autos, construction, materials and airlines.`,
                `<b>Defensive industries</b>: steadier demand, with smaller earnings drops in downturns, such as utilities, food and staples retail, and telecoms.`,
                `<b>Growth industries</b>: revenue and earnings growing faster than the economy for long periods, such as emerging technologies.`,
                `<b>Speculative industries</b>: very uncertain prospects and high risk, with large gains or total loss possible, such as early-stage mineral exploration.`]],
        ['w', 'sort', {
          title: [`把公司分類`, `Classify the companies`],
          cats: [[`週期性`, `Cyclical`], [`防守性`, `Defensive`], [`增長性`, `Growth`], [`投機性`, `Speculative`]],
          items: [
            { t: [`一家受監管的電力公用事業公司`, `A regulated electric utility`], c: 1, x: [`電力需求穩定，收費受監管，盈利較少受經濟影響。`, `Power demand is steady and rates are regulated, so earnings depend little on the economy.`] },
            { t: [`一家建築材料和鋼鐵生產商`, `A building materials and steel producer`], c: 0, x: [`建築和製造業需求隨經濟大幅變動。`, `Demand from construction and manufacturing swings with the economy.`] },
            { t: [`一家還未有收入、只有勘探權的初級礦業公司`, `A junior miner with exploration claims and no revenue`], c: 3, x: [`能否找到可開採的礦藏很不確定，結果可能是大升或歸零。`, `Whether it finds a mineable deposit is highly uncertain; the result could be a big gain or zero.`] },
            { t: [`一家收入每年增長三成的雲端軟件公司`, `A cloud software firm growing revenue 30% a year`], c: 2, x: [`增長速度遠高於整體經濟，屬增長性。`, `Growth far above the economy makes it a growth company.`] },
            { t: [`一家連鎖超級市場`, `A grocery store chain`], c: 1, x: [`食物是必需品，經濟轉差時需求變化不大。`, `Food is a necessity, so demand changes little in downturns.`] }
          ]
        }],
        ['h3', `行業的生命週期`, `The industry life cycle`],
        ['tbl', {
          head: [[`階段`, `Stage`], [`特點`, `Features`]],
          rows: [
            [[`初創`, `Introduction`], [`產品剛推出，增長快但很多公司虧損，倒閉風險高`, `New products, fast growth but many losses and a high failure rate`]],
            [[`擴張`, `Expansion`], [`銷售和盈利迅速增長，競爭者加入，存活下來的公司開始穩定`, `Sales and profits grow quickly, competitors arrive, survivors become established`]],
            [[`成熟`, `Maturity`], [`增長放緩至接近經濟增長，價格競爭加劇，公司多派發股息`, `Growth slows to about the economy's pace, price competition intensifies, companies pay more dividends`]],
            [[`衰退`, `Decline`], [`需求因新科技或口味改變而下跌，公司縮減或轉型`, `Demand falls as technology or tastes change; companies shrink or reinvent themselves`]]
          ]
        }],
        ['p', `分析一個行業時，亦要看它的競爭結構：新競爭者加入的難度、替代品的威脅、供應商和客戶的議價能力，以及行業內的競爭程度。進入門檻高、競爭者少的行業（例如加拿大的銀行和電訊業）往往能維持較高和穩定的利潤率；監管、商品價格和外國競爭亦是重要因素。`,
              `Industry analysis also looks at competitive structure: how hard it is for new rivals to enter, the threat of substitutes, the bargaining power of suppliers and customers, and the intensity of rivalry. Industries with high barriers and few competitors, such as Canada's banks and telecoms, often sustain higher and steadier margins; regulation, commodity prices and foreign competition also matter.`]
      ]
    },
    {
      id: 'l3',
      title: [`估值和有效市場假說`, `Valuation and the efficient market hypothesis`],
      blocks: [
        ['p', `基本分析的目標是估計證券的<b>內在價值</b>，再與市價比較：市價低於內在價值的股票可能被低估，值得買入。最常用的兩種方法是股息折現模型和市盈率法。`,
              `Fundamental analysis aims to estimate a security's <b>intrinsic value</b> and compare it with the market price: a stock trading below intrinsic value may be undervalued and worth buying. The two most common methods are the dividend discount model and the price-earnings approach.`],
        ['h3', `股息折現模型`, `The dividend discount model`],
        ['p', `股票的價值等於所有未來股息的現值。如果股息預計以固定的速度 g 永遠增長，就可以用<b>固定增長股息折現模型</b>（又稱戈登增長模型）：`,
              `A share is worth the present value of all its future dividends. If dividends are expected to grow at a constant rate g for ever, the <b>constant-growth dividend discount model</b> (the Gordon growth model) gives:`],
        ['f', [`股價 = 下一年的股息 ÷ (要求回報率 − 股息增長率)`, `Price = Next year's dividend ÷ (Required return − Dividend growth rate)`], `固定增長股息折現模型`, `Constant-growth dividend discount model`],
        ['w', 'ddm', { title: [`股息折現模型：要求回報率和增長率的影響`, `Dividend discount model: the effect of required return and growth`], d1: 1.5, r: 9, g: 4 }],
        ['key', `這個模型只適用於要求回報率高於增長率、而且股息增長穩定的公司，例如成熟的銀行和公用事業公司；對不派息或高速增長的公司並不適合。由於分母是兩個百分比之差，假設稍有改變，估值就會大幅變動。`,
                `The model works only when the required return exceeds the growth rate and dividends grow steadily, as for mature banks and utilities; it does not suit companies that pay no dividend or grow very fast. Because the denominator is the gap between two percentages, small changes in the assumptions move the value a lot.`],
        ['h3', `市盈率法`, `The price-earnings approach`],
        ['p', `<b>市盈率</b>（P/E）等於股價除以每股盈利，代表投資者願意為每 1 元盈利付出多少。分析員可以估計公司明年的每股盈利，再乘以一個合理的市盈率（例如參考公司過往的平均市盈率或同業水平）得出目標價。增長前景較好、風險較低、利率較低時，合理的市盈率一般較高。`,
              `The <b>price-earnings ratio (P/E)</b> is the share price divided by earnings per share: what investors pay for each $1 of earnings. An analyst can estimate next year's EPS and multiply it by a reasonable P/E, such as the company's historical average or its peers', to get a target price. Better growth prospects, lower risk and lower interest rates generally justify a higher P/E.`],
        ['ex', `例子：用市盈率估值`, `Example: valuing with a P/E`,
              `分析員預計一家公司明年每股盈利 3.20 元。同業的市盈率約為 14 倍，但這家公司增長較快，分析員認為 15 倍合理，目標價 = 3.20 × 15 = 48 元。如果現價是 42 元，按這個估計股票被低估約 12.5%。`,
              `An analyst expects a company to earn $3.20 a share next year. Peers trade at about 14 times earnings, but this company is growing faster, so the analyst judges 15 times fair: target = 3.20 × 15 = $48. At today's $42, the stock looks about 12.5% undervalued on that estimate.`],
        ['h3', `有效市場假說`, `The efficient market hypothesis`],
        ['ul', [`<b>弱式有效</b>：股價已反映所有過往的價格和成交量資料，所以單靠技術分析不能持續跑贏大市。`,
                `<b>半強式有效</b>：股價已反映所有公開資料，所以基本分析亦不能持續帶來超額回報。`,
                `<b>強式有效</b>：股價連未公開的內幕資料都已反映，所以任何人都不能持續跑贏大市。`],
               [`<b>Weak form</b>: prices already reflect all past price and volume data, so technical analysis alone cannot consistently beat the market.`,
                `<b>Semi-strong form</b>: prices reflect all public information, so fundamental analysis cannot consistently earn excess returns either.`,
                `<b>Strong form</b>: prices reflect even private inside information, so no one can consistently beat the market.`]],
        ['p', `大部分研究認為主要市場接近弱式至半強式有效，但並非完全有效：<b>行為金融學</b>指出投資者會過度自信、追隨群眾、對虧損反應過大，令價格有時偏離價值。市場越有效，低成本的被動式投資（例如指數基金）就越有吸引力。`,
              `Most research finds major markets roughly weak- to semi-strong-form efficient, but not perfectly so: <b>behavioural finance</b> shows that investors can be overconfident, follow the crowd and overreact to losses, pushing prices away from value at times. The more efficient a market, the stronger the case for low-cost passive investing such as index funds.`]
      ]
    },
    {
      id: 'l4',
      title: [`技術分析`, `Technical analysis`],
      blocks: [
        ['p', `技術分析員相信，市場上所有影響供求的因素都已反映在價格和成交量上，而價格會以<b>趨勢</b>的方式移動，歷史走勢亦會以相似的形態重複。所以他們研究圖表和指標，而不是財務報表，主要用來判斷買賣的時機。`,
              `Technical analysts believe everything affecting supply and demand is already reflected in price and volume, that prices move in <b>trends</b>, and that patterns tend to repeat. So they study charts and indicators rather than financial statements, mainly to judge when to buy and sell.`],
        ['h3', `圖表和形態`, `Charts and patterns`],
        ['ul', [`<b>圖表種類</b>：線圖只連接收市價；棒形圖和<b>陰陽燭圖</b>（candlestick）顯示每日的開市、最高、最低和收市價；點數圖（point and figure）只記錄較大的價格變動，不理會時間。`,
                `<b>趨勢線</b>：上升趨勢由一連串較高的低位組成，下降趨勢由一連串較低的高位組成。`,
                `<b>支持位和阻力位</b>：價格多次跌至某水平都有買盤承接，該水平就是支持位；多次升至某水平都遇到沽壓，就是阻力位。價格突破阻力位後，舊阻力位往往變成新的支持位。`,
                `<b>反轉形態</b>：例如「頭肩頂」顯示升勢可能結束，「雙底」顯示跌勢可能結束；<b>持續形態</b>（例如三角形和旗形）顯示原有趨勢可能在整固後延續。成交量通常用來確認形態。`],
               [`<b>Chart types</b>: line charts join closing prices; bar and <b>candlestick</b> charts show each day's open, high, low and close; point-and-figure charts record only larger price moves and ignore time.`,
                `<b>Trendlines</b>: an uptrend is a series of higher lows; a downtrend a series of lower highs.`,
                `<b>Support and resistance</b>: a level where buyers repeatedly step in is support; one where sellers repeatedly appear is resistance. Once price breaks through resistance, the old resistance often becomes new support.`,
                `<b>Reversal patterns</b> such as a head-and-shoulders top suggest an uptrend may be ending, and a double bottom that a downtrend may be ending; <b>continuation patterns</b> such as triangles and flags suggest the trend may resume after a pause. Volume is often used to confirm a pattern.`]],
        ['h3', `指標`, `Indicators`],
        ['ul', [`<b>移動平均線</b>：把最近若干日的價格平均，令走勢較平滑。價格或短期平均線穿越長期平均線常被視為趨勢改變的訊號。`,
                `<b>動量和震盪指標</b>：例如相對強弱指數（RSI），在 0 至 100 之間變動，一般高於 70 被視為超買、低於 30 被視為超賣。`,
                `<b>市場寬度</b>：例如升跌比率（advance-decline line），看上升的股票是否比下跌的多；指數上升但大部分股票下跌，升勢可能不穩固。`,
                `<b>市場情緒</b>：例如認沽認購比率、淡倉數量和投資者調查。部分分析員採用<b>反向</b>思維：當市場普遍極度樂觀時保持警惕。`],
               [`<b>Moving averages</b> average the last several days' prices to smooth the trend. Price or a short average crossing a long average is often read as a change in trend.`,
                `<b>Momentum and oscillators</b>, such as the relative strength index (RSI), range from 0 to 100; above 70 is usually read as overbought and below 30 as oversold.`,
                `<b>Breadth</b>, such as the advance-decline line, asks whether more stocks are rising than falling; an index rising while most stocks fall suggests a weak rally.`,
                `<b>Sentiment</b>, such as the put/call ratio, short interest and investor surveys. Some analysts take a <b>contrarian</b> view, growing cautious when the crowd is extremely optimistic.`]],
        ['w', 'ma', { title: [`移動平均線交叉`, `Moving average crossovers`], short: 10, long: 40 }],
        ['warn', `技術訊號並不保證結果，不同的分析員看同一張圖亦可能有不同的解讀。很多投資者把技術分析與基本分析一併使用：先用基本分析選擇買甚麼，再用技術分析決定何時買入。`,
                 `Technical signals guarantee nothing, and different analysts can read the same chart differently. Many investors combine the two: fundamental analysis to choose what to buy, technical analysis to decide when.`]
      ]
    }
  ],
  quiz: [
    [`一位分析員先研究經濟前景，再選擇行業，最後挑選公司。這是哪一種方法？`, `An analyst studies the economic outlook first, then picks industries, then companies. Which approach is this?`,
      [[`由上而下分析`, `Top-down analysis`], [`由下而上分析`, `Bottom-up analysis`], [`技術分析`, `Technical analysis`], [`被動式投資`, `Passive investing`]], 0,
      `由經濟到行業再到公司，是由上而下的基本分析。由下而上則直接由個別公司入手。`,
      `Going from the economy to the industry to the company is top-down fundamental analysis; bottom-up starts with individual companies.`],
    [`一般而言，利率上升對股價的影響是：`, `In general, rising interest rates tend to:`,
      [[`推高股價，因為存款利息收入增加`, `Lift share prices as savers earn more interest`], [`壓低股價，因為借貸成本和折現率上升`, `Weigh on prices as borrowing costs and discount rates rise`], [`對股價完全沒有任何影響`, `Have no effect of any kind on share prices`], [`只會影響債券，不會影響股票`, `Move bond prices but never stock prices`]], 1,
      `利率上升令公司的借貸成本增加、未來現金流的現值下降，債券亦相對更吸引，所以一般對股價不利。`,
      `Higher rates raise borrowing costs, cut the present value of future cash flows and make bonds relatively more attractive, so they usually weigh on stocks.`],
    [`經濟開始放緩時，採用行業輪動策略的經理最可能增加哪些行業的比重？`, `As growth starts to slow, a sector rotation manager would most likely add to:`,
      [[`汽車和建築`, `Autos and construction`], [`航空和酒店`, `Airlines and hotels`], [`公用事業和必需消費品`, `Utilities and consumer staples`], [`初級礦業勘探`, `Junior mining exploration`]], 2,
      `經濟放緩時，防守性行業（公用事業、必需消費品、醫療保健）的盈利較穩定，所以較受青睞。其餘都屬週期性或投機性行業。`,
      `When growth slows, defensive sectors such as utilities, staples and health care have steadier earnings; the others are cyclical or speculative.`],
    [`在行業生命週期的哪一個階段，增長放緩至接近經濟增長、公司多派發股息？`, `In which stage of the industry life cycle does growth slow to about the economy's pace, with companies paying more dividends?`,
      [[`初創階段`, `Introduction`], [`擴張階段`, `Expansion`], [`成熟階段`, `Maturity`], [`衰退階段`, `Decline`]], 2,
      `成熟階段的增長放緩、競爭加劇，公司較少需要再投資，所以多派發股息。`,
      `In maturity, growth slows and competition intensifies, and companies need less reinvestment, so they pay out more.`],
    [`一隻股票預計明年派息 2.00 元，股息每年增長 3%，投資者要求 8% 回報。按固定增長股息折現模型，它的價值是：`, `A stock is expected to pay $2.00 next year, with dividends growing 3% a year and a required return of 8%. Using the constant-growth DDM, it is worth:`,
      [[`25.00 元`, `$25.00`], [`40.00 元`, `$40.00`], [`41.20 元`, `$41.20`], [`66.67 元`, `$66.67`]], 1,
      `價值 = 2.00 ÷ (0.08 − 0.03) = 40.00 元。41.20 元是錯誤地把明年股息再乘以 1.03；25 元是只除以 8%。`,
      `Value = 2.00 ÷ (0.08 − 0.03) = $40.00. $41.20 wrongly grows next year's dividend again by 3%; $25 divides by 8% alone.`],
    [`如果市場屬半強式有效，以下哪項正確？`, `If a market is semi-strong-form efficient, which is true?`,
      [[`技術分析可以持續帶來超額回報`, `Technical analysis can consistently earn excess returns`], [`分析公開資料不能持續帶來超額回報`, `Analysing public information cannot consistently earn excess returns`], [`內幕資料亦已完全反映在股價上`, `Inside information is also fully reflected in prices`], [`股價永遠等於公司的賬面價值`, `Prices always equal companies' book values`]], 1,
      `半強式有效表示股價已反映所有公開資料，包括過往價格，所以技術分析和基本分析都不能持續跑贏大市；它不包括未公開的內幕資料。`,
      `Semi-strong efficiency means prices reflect all public information, including past prices, so neither technical nor fundamental analysis can consistently win; it does not cover private inside information.`],
    [`一隻股票三次跌至 25 元附近都回升。技術分析員會把 25 元稱為：`, `A stock has bounced three times from around $25. A technical analyst would call $25:`,
      [[`阻力位`, `A resistance level`], [`支持位`, `A support level`], [`移動平均線`, `A moving average`], [`頭肩頂`, `A head-and-shoulders top`]], 1,
      `價格多次跌至某水平都有買盤承接，該水平就是支持位。`,
      `A level where buyers repeatedly step in on the way down is support.`],
    [`相對強弱指數（RSI）升至 82，一般會被解讀為：`, `A relative strength index (RSI) reading of 82 is usually read as:`,
      [[`超賣，可能反彈`, `Oversold, likely to bounce`], [`超買，升勢可能過度`, `Overbought, the rise may be overdone`], [`趨勢中性，沒有訊號`, `Neutral, with no signal`], [`公司盈利將會上升`, `A sign earnings will rise`]], 1,
      `RSI 一般高於 70 被視為超買、低於 30 被視為超賣。它是價格動量指標，與公司盈利無直接關係。`,
      `An RSI above 70 is usually read as overbought and below 30 as oversold; it measures price momentum, not earnings.`]
  ],
  terms: [
    [`基本分析`, `Fundamental analysis`, `研究經濟、行業和公司以估計證券內在價值的方法。`, `Studying the economy, industry and company to estimate a security's intrinsic value.`],
    [`技術分析`, `Technical analysis`, `研究價格和成交量走勢以判斷買賣時機的方法。`, `Studying price and volume patterns to time purchases and sales.`],
    [`由上而下分析`, `Top-down analysis`, `由經濟到行業再到公司的分析次序。`, `Analysis running from the economy to the industry to the company.`],
    [`行業輪動`, `Sector rotation`, `按經濟週期調整行業比重的策略。`, `Shifting industry weights with the business cycle.`],
    [`防守性行業`, `Defensive industry`, `需求穩定、經濟轉差時盈利跌幅較小的行業。`, `An industry with steady demand whose earnings fall little in downturns.`],
    [`週期性行業`, `Cyclical industry`, `盈利隨經濟週期大幅波動的行業。`, `An industry whose earnings swing widely with the business cycle.`],
    [`內在價值`, `Intrinsic value`, `根據基本因素估計的證券價值，與市價比較以判斷是否被高估或低估。`, `A security's value estimated from fundamentals, compared with price to judge over- or undervaluation.`],
    [`固定增長股息折現模型`, `Constant-growth dividend discount model`, `以下年股息除以要求回報率與增長率之差計算股票價值的模型。`, `Valuing a share as next year's dividend divided by required return minus growth.`],
    [`市盈率`, `Price-earnings ratio`, `股價除以每股盈利。`, `Share price divided by earnings per share.`],
    [`有效市場假說`, `Efficient market hypothesis`, `認為股價已反映所有相關資料、難以持續跑贏大市的理論。`, `The theory that prices reflect available information, so beating the market consistently is hard.`],
    [`支持位`, `Support level`, `價格多次跌至都有買盤承接的水平。`, `A price level where buying repeatedly halts declines.`],
    [`阻力位`, `Resistance level`, `價格多次升至都遇到沽壓的水平。`, `A price level where selling repeatedly halts advances.`],
    [`移動平均線`, `Moving average`, `最近若干日價格的平均，用來平滑走勢和顯示趨勢。`, `The average price over the last several days, used to smooth and show the trend.`],
    [`反向投資`, `Contrarian investing`, `在市場情緒極端時採取與大眾相反立場的做法。`, `Taking the opposite side from the crowd when sentiment is extreme.`]
  ]
});
