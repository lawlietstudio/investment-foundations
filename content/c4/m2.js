/* Course 4 · Module 2 — Macroeconomics (original content) */
IF.addModule({
  id: 'c4m2',
  intro: [
    `宏觀經濟學研究整體經濟：產出、就業、物價、利率和政策。這些因素會同時影響幾乎所有資產的價格，所以是由上而下投資分析的起點。`,
    `Macroeconomics studies the economy as a whole: output, employment, prices, interest rates and policy. These forces move the prices of almost every asset at once, which makes them the starting point for top-down investment analysis.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`宏觀經濟學入門`, `Introduction to macroeconomics`],
      blocks: [
        ['p', `宏觀經濟學關心整體經濟的表現：經濟增長多快、有多少人失業、物價升得多快，以及利率和匯率怎樣變動。它也研究政府和中央銀行怎樣運用政策，令經濟穩定增長。`,
              `Macroeconomics looks at how the whole economy performs: how fast it grows, how many people are out of work, how fast prices rise, and how interest and exchange rates move. It also studies how governments and central banks use policy to keep the economy growing steadily.`],
        ['p', `整體經濟的產出由總需求（aggregate demand，即家庭、企業、政府和外國對本國產品的總支出）和總供應（aggregate supply，即經濟能夠生產的總量）共同決定。點選下圖的主要宏觀變數，看看它們怎樣影響投資。`,
              `The economy's output is set by aggregate demand — total spending on the country's goods by households, firms, government and foreigners — and aggregate supply, what the economy can produce. Select the main macro variables below to see how they affect investments.`],
        ['w', 'map', {
          views: [{
            label: [`宏觀變數與投資`, `Macro variables and investing`],
            cols: [
              { title: [`經濟活動`, `Activity`], items: [
                { id: 'gdp', label: [`經濟增長`, `Economic growth`], d: [`增長強勁時，企業盈利一般上升，有利股票；但過熱可能推高通脹和利率。`, `Strong growth usually lifts corporate earnings, which helps shares, but overheating can push up inflation and interest rates.`] },
                { id: 'job', label: [`就業`, `Employment`], d: [`就業增加支持消費開支；失業率上升則預示消費和盈利轉弱。`, `Rising employment supports consumer spending; rising unemployment signals weaker spending and profits.`] }
              ] },
              { title: [`價格與利率`, `Prices and rates`], items: [
                { id: 'inf', label: [`通脹`, `Inflation`], d: [`通脹上升侵蝕定息債券的實質回報，並可能令中央銀行加息。`, `Rising inflation erodes the real return on fixed-rate bonds and may lead the central bank to raise rates.`] },
                { id: 'rate', label: [`利率`, `Interest rates`], d: [`利率上升令債券價格下跌、借貸成本上升，並令將來現金流的現值下降，股票估值因而受壓。`, `Higher rates lower bond prices, raise borrowing costs and reduce the present value of future cash flows, putting pressure on share valuations.`] }
              ] },
              { title: [`對外與政府`, `External and government`], items: [
                { id: 'fx', label: [`匯率`, `Exchange rates`], d: [`本幣貶值有利出口商，但令進口貨和外幣債務變貴；海外投資的回報亦受匯率影響。`, `A weaker currency helps exporters but makes imports and foreign-currency debt dearer; returns on foreign investments also depend on exchange rates.`] },
                { id: 'fisc', label: [`政府財政`, `Government finances`], d: [`財政赤字擴大可能增加政府債券的供應，影響利率和信貸評級。`, `Wider deficits can increase the supply of government bonds, affecting interest rates and credit ratings.`] }
              ] }
            ]
          }]
        }],
        ['p', `投資者常用「由上而下」的方法：先判斷經濟和政策的走向，再決定資產配置、地區和行業，最後才挑選個別證券。`,
              `Investors often work top-down: first judge where the economy and policy are heading, then decide on asset allocation, regions and sectors, and only then pick individual securities.`],
        ['key', `宏觀經濟學研究整體的產出、就業、物價、利率和匯率；這些變數同時影響大部分資產，是由上而下投資分析的基礎。`,
                `Macroeconomics studies overall output, employment, prices, interest rates and exchange rates; these move most assets at once and underpin top-down investment analysis.`]
      ]
    },
    {
      id: 'l2',
      title: [`國內生產總值與經濟周期`, `Gross domestic product and the business cycle`],
      blocks: [
        ['p', `國內生產總值（gross domestic product, GDP）是一個國家在一段時間內，在境內生產的所有最終商品和服務的市場價值。它是量度經濟規模和增長最常用的指標。`,
              `Gross domestic product (GDP) is the market value of all final goods and services produced within a country over a period. It is the most widely used measure of an economy's size and growth.`],
        ['ul', [
          `只計<b>最終</b>商品和服務，以免重複計算：麵包計入 GDP，用來造麵包的麵粉則不另計。`,
          `不包括轉移支付（例如退休金和福利金）和二手貨的買賣，因為它們沒有新的生產。`,
          `地下經濟和家務勞動通常不計入，所以 GDP 不能完全反映經濟活動和生活質素。`
        ], [
          `Only <b>final</b> goods and services count, to avoid double counting: bread is in GDP, but the flour used to make it is not counted again.`,
          `Transfer payments (pensions, welfare) and second-hand sales are excluded, since nothing new is produced.`,
          `The underground economy and household work are usually left out, so GDP is an incomplete measure of activity and well-being.`
        ]],
        ['h3', `計算 GDP 的三種方法`, `Three ways to measure GDP`],
        ['tbl', {
          head: [[`方法`, `Approach`], [`計算`, `What it adds up`]],
          rows: [
            [[`支出法`, `Expenditure`], [`消費 + 投資 + 政府支出 + 淨出口（出口 − 進口）`, `Consumption + investment + government spending + net exports (exports − imports)`]],
            [[`收入法`, `Income`], [`工資、利潤、租金和利息等收入的總和`, `The sum of incomes: wages, profits, rent and interest`]],
            [[`生產法`, `Production`], [`各行業增加值（產出減去中間投入）的總和`, `The sum of each industry's value added (output minus intermediate inputs)`]]
          ]
        }],
        ['p', `三種方法在理論上應得出相同的答案，因為一個人的支出就是另一個人的收入。用下面的計算器看看支出法：`, `In theory all three give the same answer, since one person's spending is another's income. Try the expenditure approach below:`],
        ['w', 'gdpexp', { c: 1150, i: 480, g: 520, x: 690, m: 740 }],
        ['h3', `名義 GDP 與實質 GDP`, `Nominal and real GDP`],
        ['p', `名義 GDP 以當年價格計算，會因物價上升而增加；實質 GDP 以固定年份的價格計算，剔除了物價變動，才能反映產量的真正增長。兩者的比率稱為 GDP 平減指數（GDP deflator），是量度整體物價水平的一種方法。`,
              `Nominal GDP uses current prices, so it rises with inflation; real GDP uses the prices of a fixed year, stripping out price changes to show genuine growth in output. The ratio of the two is the GDP deflator, one measure of the overall price level.`],
        ['w', 'gdpreal', { n1: 2000, p1: 100, n2: 2100, p2: 103 }],
        ['p', `比較不同國家時，常用人均 GDP（GDP 除以人口）來反映平均生活水平。`, `To compare countries, GDP per person (GDP divided by population) is often used as a rough gauge of living standards.`],
        ['h3', `GDP 與經濟周期`, `GDP and the business cycle`],
        ['p', `實質 GDP 長期會沿着潛在產出（potential output，即經濟在正常運用勞動力和資本時能生產的水平）增長，但短期會在潛在產出上下波動，這種起伏就是經濟周期。實際產出與潛在產出之差稱為產出缺口（output gap）：缺口為正，經濟過熱，通脹壓力上升；缺口為負，經濟有閒置產能，失業率偏高。`,
              `Over the long run, real GDP grows along potential output — what the economy can produce with normal use of labour and capital — but in the short run it swings above and below it; those swings are the business cycle. The difference between actual and potential output is the output gap: a positive gap means an overheating economy and inflation pressure, a negative gap means idle capacity and higher unemployment.`],
        ['ca', `加拿大統計局（Statistics Canada）每季公佈實質 GDP，並以「年率」表示增長，即假設該季的增長速度持續一整年。例如一季增長 0.5%，年率約為 (1.005<sup>4</sup> − 1) ≈ 2.0%。`,
              `Statistics Canada publishes real GDP every quarter and reports growth at an annualised rate — as if that quarter's pace continued for a full year. Quarterly growth of 0.5%, for example, is about (1.005<sup>4</sup> − 1) ≈ 2.0% annualised.`],
        ['key', `GDP 是境內生產的最終商品和服務的價值；支出法 GDP = C + I + G + (X − M)；實質 GDP 剔除物價變動；實質 GDP 圍繞潛在產出起伏，形成經濟周期。`,
                `GDP is the value of final goods and services produced at home; by expenditure, GDP = C + I + G + (X − M); real GDP strips out price changes; real GDP swings around potential output, creating the business cycle.`]
      ]
    },
    {
      id: 'l3',
      title: [`經濟增長`, `Economic growth`],
      blocks: [
        ['p', `經濟增長是指實質 GDP（或人均實質 GDP）持續增加。長期增長取決於經濟的生產能力，即潛在產出能增長多快。增長的來源可以分為三類：`,
              `Economic growth means a sustained rise in real GDP, or real GDP per person. Long-run growth depends on how fast the economy's productive capacity — its potential output — expands. Its sources fall into three groups:`],
        ['ul', [
          `<b>勞動力</b>：人口增長、移民、勞動參與率和工作時數。`,
          `<b>資本</b>：企業和政府投資於機器、建築物和基建。`,
          `<b>生產力</b>（productivity）：以同樣的勞動力和資本生產更多，主要來自技術進步、教育、更好的管理和制度。`
        ], [
          `<b>Labour</b>: population growth, immigration, participation in the workforce and hours worked.`,
          `<b>Capital</b>: business and government investment in machinery, buildings and infrastructure.`,
          `<b>Productivity</b>: producing more from the same labour and capital, mainly through technology, education, better management and institutions.`
        ]],
        ['p', `增加勞動力和資本可以令總產出增長，但要持續提高人均生活水平，最終要靠生產力。`, `Adding labour and capital raises total output, but sustained gains in living standards per person ultimately depend on productivity.`],
        ['h3', `複合增長的威力`, `The power of compound growth`],
        ['p', `增長率看似相差不大，長期下來卻差天共地。下圖比較每年增長 1%、2% 和 3% 的經濟，40 年後的人均收入指數。按 70 法則，增長 2% 約 35 年翻一倍。`,
              `Growth rates that look close make a huge difference over time. The chart compares income per person after 40 years of 1%, 2% and 3% growth a year. By the rule of 70, 2% growth doubles income in about 35 years.`],
        ['w', 'lines', {
          unit: '',
          x: ['0', '10', '20', '30', '40'],
          cap: [`橫軸：年；縱軸：人均收入指數（起點 = 100）。`, `Across: years; up: index of income per person (start = 100).`],
          sets: [
            { t: [`每年增長 1%`, `1% a year`], y: [100, 110.5, 122.0, 134.8, 148.9], d: [`40 年後只增加約一半。`, `After 40 years, income is only about half as high again.`] },
            { t: [`每年增長 2%`, `2% a year`], y: [100, 121.9, 148.6, 181.1, 220.8], d: [`40 年後增加至原來的 2.2 倍。`, `After 40 years, income is 2.2 times the start.`] },
            { t: [`每年增長 3%`, `3% a year`], y: [100, 134.4, 180.6, 242.7, 326.2], d: [`40 年後是原來的 3.3 倍：每年多 1 個百分點，長期結果相差很遠。`, `After 40 years, income is 3.3 times the start: one extra point a year makes a vast long-run difference.`] }
          ]
        }],
        ['ca', `加拿大的勞動生產力增長多年來落後於美國。2024 年 3 月，加拿大央行高級副行長羅傑斯（Carolyn Rogers）以「是時候打破玻璃」為題發表演講，形容加拿大的生產力問題已到需要緊急處理的地步。`,
              `Canada's labour productivity growth has lagged that of the United States for years. In March 2024, Bank of Canada Senior Deputy Governor Carolyn Rogers gave a speech titled "Time to break the glass", describing Canada's productivity problem as an emergency.`],
        ['p', `對投資者來說，長期增長潛力影響企業盈利的長期增長，以及股票估值中的增長假設。人口結構（例如老化）亦會影響儲蓄、消費和利率的長期走勢。`,
              `For investors, long-run growth potential shapes long-term earnings growth and the growth assumptions in share valuations. Demographics, such as ageing, also shape long-run trends in saving, spending and interest rates.`],
        ['key', `長期經濟增長來自勞動力、資本和生產力；人均生活水平的持續提高主要靠生產力；增長率的小差異，長期會帶來很大的分別。`,
                `Long-run growth comes from labour, capital and productivity; lasting gains in living standards depend mainly on productivity; small differences in growth rates compound into large differences over time.`]
      ]
    },
    {
      id: 'l4',
      title: [`經濟周期`, `The business cycle`],
      blocks: [
        ['p', `經濟周期（business cycle）是經濟活動圍繞長期趨勢反覆擴張和收縮的過程，通常分為四個階段：`, `The business cycle is the repeated expansion and contraction of economic activity around its long-run trend. It usually has four phases:`],
        ['tbl', {
          head: [[`階段`, `Phase`], [`經濟情況`, `What happens`]],
          rows: [
            [[`擴張`, `Expansion`], [`產出和就業增加，企業盈利改善，消費和投資上升`, `Output and jobs grow, profits improve, spending and investment rise`]],
            [[`頂峰`, `Peak`], [`經濟接近或超過潛在產出，勞動市場緊張，通脹壓力上升，央行可能加息`, `The economy is at or above potential, the labour market is tight, inflation pressure builds and the central bank may raise rates`]],
            [[`收縮`, `Contraction`], [`產出和就業減少，盈利下跌；嚴重時稱為衰退（recession）`, `Output and jobs fall and profits drop; a severe contraction is a recession`]],
            [[`谷底`, `Trough`], [`經濟停止下滑，通脹回落，利率偏低，為復甦作準備`, `The decline ends, inflation eases and rates are low, setting up the recovery`]]
          ]
        }],
        ['p', `下圖以示例數字顯示實質 GDP 怎樣圍繞潛在產出起伏。`, `The chart below uses illustrative numbers to show real GDP swinging around potential output.`],
        ['w', 'lines', {
          unit: '',
          x: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'],
          cap: [`橫軸：年；縱軸：產出指數。示例數字。`, `Across: years; up: output index. Illustrative numbers.`],
          sets: [
            { t: [`實質 GDP`, `Real GDP`], y: [99.0, 101.5, 104.6, 107.7, 108.6, 107.1, 108.7, 112.0, 115.4, 118.9, 121.9, 125.0], d: [`第 1 至 4 年擴張，第 5 年見頂後收縮，第 6 年見底，之後復甦並重新追上潛在產出。`, `Expansion in years 1 to 4, a peak in year 5, contraction to a trough in year 6, then recovery back to potential.`] },
            { t: [`潛在產出`, `Potential output`], y: [100.0, 102.0, 104.0, 106.1, 108.2, 110.4, 112.6, 114.9, 117.2, 119.5, 121.9, 124.3], d: [`潛在產出以大約每年 2% 平穩增長，代表經濟的長期生產能力。`, `Potential output grows smoothly at about 2% a year, representing the economy's long-run capacity.`] }
          ]
        }],
        ['h3', `衰退的定義`, `Defining a recession`],
        ['p', `坊間常以「實質 GDP 連續兩季下跌」作為衰退的簡單定義，但正式的判斷會綜合考慮下跌的深度、範圍和持續時間，包括就業、收入和生產等指標。`,
              `A common rule of thumb is two consecutive quarters of falling real GDP, but official judgements weigh the depth, breadth and duration of the decline across employment, income and output.`],
        ['ca', `在加拿大，衰退的起訖日期由 C.D. Howe Institute 的經濟周期委員會（Business Cycle Council）判定；美國則由國家經濟研究局（NBER）判定。`,
              `In Canada, recession dates are set by the C.D. Howe Institute's Business Cycle Council; in the US, by the National Bureau of Economic Research (NBER).`],
        ['h3', `失業的類型`, `Types of unemployment`],
        ['ul', [
          `<b>摩擦性失業</b>：轉工期間的短暫失業，即使經濟健康也存在。`,
          `<b>結構性失業</b>：工人的技能或所在地與職位不配合，例如行業被科技取代。`,
          `<b>周期性失業</b>：經濟收縮時需求下降而造成的失業。`
        ], [
          `<b>Frictional</b>: short spells between jobs, present even in a healthy economy.`,
          `<b>Structural</b>: a mismatch between workers' skills or locations and the jobs available, as when technology replaces an industry.`,
          `<b>Cyclical</b>: job losses caused by falling demand in a contraction.`
        ]],
        ['h3', `周期與行業`, `The cycle and sectors`],
        ['p', `不同行業對經濟周期的敏感度不同。周期性行業（例如汽車、建築、原材料、非必需消費品）在擴張期表現較好；防守性行業（例如必需消費品、公用事業、醫療）的需求較穩定，在收縮期較抗跌。`,
              `Sectors respond differently to the cycle. Cyclical sectors — autos, construction, materials, consumer discretionary — do better in expansions; defensive sectors — consumer staples, utilities, health care — have steadier demand and hold up better in contractions.`],
        ['w', 'sort', {
          cats: [[`周期性`, `Cyclical`], [`防守性`, `Defensive`]],
          items: [
            { t: [`汽車製造商`, `A car maker`], c: 0, x: [`買車可以延後，需求隨經濟大幅波動。`, `Car purchases can be postponed, so demand swings with the economy.`] },
            { t: [`電力公用事業`, `An electric utility`], c: 1, x: [`無論經濟好壞都要用電。`, `People need power in good times and bad.`] },
            { t: [`房屋建築商`, `A home builder`], c: 0, x: [`建屋活動對利率和就業非常敏感。`, `Building is very sensitive to rates and jobs.`] },
            { t: [`超級市場連鎖店`, `A supermarket chain`], c: 1, x: [`食物和日用品屬必需品。`, `Food and household goods are necessities.`] },
            { t: [`豪華旅遊公司`, `A luxury travel company`], c: 0, x: [`非必需開支在經濟轉差時最先削減。`, `Discretionary spending is the first to be cut in a downturn.`] },
            { t: [`藥廠`, `A drug maker`], c: 1, x: [`藥物需求較少受經濟周期影響。`, `Demand for medicine is little affected by the cycle.`] }
          ]
        }],
        ['key', `經濟周期包括擴張、頂峰、收縮和谷底；衰退由專門機構綜合判定；周期性行業在擴張期表現較好，防守性行業在收縮期較抗跌。`,
                `The business cycle runs through expansion, peak, contraction and trough; recessions are dated by expert committees on broad evidence; cyclical sectors lead in expansions and defensive sectors hold up in contractions.`]
      ]
    },
    {
      id: 'l5',
      title: [`經濟指標`, `Economic indicators`],
      blocks: [
        ['p', `經濟指標按照它們與經濟周期的時間關係分為三類：`, `Economic indicators are grouped by their timing relative to the business cycle:`],
        ['tbl', {
          head: [[`類別`, `Type`], [`特點`, `Feature`], [`例子`, `Examples`]],
          rows: [
            [[`領先指標`, `Leading`], [`通常在經濟轉向之前變動，用來預測`, `Usually turn before the economy does, so they help forecast`], [`股市、建築許可、孳息曲線、新訂單、消費者信心`, `Stock prices, building permits, the yield curve, new orders, consumer confidence`]],
            [[`同步指標`, `Coincident`], [`與經濟同時變動，反映目前狀況`, `Move with the economy, showing where it is now`], [`就業人數、工業生產、零售銷售、個人收入`, `Employment, industrial production, retail sales, personal income`]],
            [[`滯後指標`, `Lagging`], [`在經濟轉向之後才變動，用來確認`, `Turn after the economy does, so they confirm`], [`失業的平均持續時間、服務業通脹、企業貸款餘額`, `Average duration of unemployment, services inflation, business loans outstanding`]]
          ]
        }],
        ['p', `沒有單一指標完全可靠：每個指標都可能發出錯誤訊號，而且數據常被修訂。分析員通常綜合多個指標，或者參考由多個領先指標組成的綜合指數。`,
              `No single indicator is fully reliable: any can give false signals, and data are often revised. Analysts usually combine several indicators or follow composite indices built from many leading indicators.`],
        ['ca', `加拿大統計局每月公佈勞動力調查（Labour Force Survey）和消費物價指數（CPI），亦公佈每月按行業劃分的 GDP 和每季 GDP；加拿大央行每季發表商業前景調查（Business Outlook Survey），反映企業對銷售、投資和招聘的預期。`,
              `Statistics Canada publishes the Labour Force Survey and the Consumer Price Index monthly, as well as monthly GDP by industry and quarterly GDP; the Bank of Canada's quarterly Business Outlook Survey reports firms' expectations for sales, investment and hiring.`],
        ['w', 'sort', {
          cats: [[`領先指標`, `Leading`], [`同步指標`, `Coincident`], [`滯後指標`, `Lagging`]],
          items: [
            { t: [`新屋動工和建築許可`, `Housing starts and building permits`], c: 0, x: [`建屋計劃先於實際建築活動。`, `Building plans come before construction activity.`] },
            { t: [`股票市場指數`, `A stock market index`], c: 0, x: [`股價反映市場對將來盈利的預期。`, `Share prices reflect expected future earnings.`] },
            { t: [`長短期債券的孳息差`, `The spread between long and short bond yields`], c: 0, x: [`孳息曲線倒掛常在衰退之前出現。`, `Inversion often comes before recessions.`] },
            { t: [`非農業就業人數`, `Non-farm payroll employment`], c: 1, x: [`就業與經濟活動同步。`, `Employment moves with current activity.`] },
            { t: [`工業生產`, `Industrial production`], c: 1, x: [`反映目前的產出。`, `It reflects current output.`] },
            { t: [`失業的平均持續時間`, `Average duration of unemployment`], c: 2, x: [`經濟復甦後，長期失業的人仍需時間才找到工作。`, `After a recovery begins, the long-term unemployed still take time to find work.`] },
            { t: [`服務業的價格通脹`, `Inflation in service prices`], c: 2, x: [`服務價格調整較慢，通常滯後於經濟。`, `Service prices adjust slowly and tend to lag.`] }
          ]
        }],
        ['key', `領先指標用來預測，同步指標反映現況，滯後指標用來確認；應綜合多個指標，並留意數據修訂。`,
                `Leading indicators help forecast, coincident ones show the present, and lagging ones confirm; combine several and watch for revisions.`]
      ]
    },
    {
      id: 'l6',
      title: [`通脹`, `Inflation`],
      blocks: [
        ['p', `通脹（inflation）是整體物價水平持續上升，即貨幣的購買力下降。最常用的量度是消費物價指數（consumer price index, CPI），它追蹤一籃子代表性商品和服務的價格，例如食物、住屋、交通和衣服，並按家庭開支的比重加權。`,
              `Inflation is a sustained rise in the overall price level — a fall in money's purchasing power. The most common measure is the consumer price index (CPI), which tracks the prices of a representative basket of goods and services, such as food, shelter, transport and clothing, weighted by household spending.`],
        ['tbl', {
          head: [[`名詞`, `Term`], [`意思`, `Meaning`]],
          rows: [
            [[`核心通脹`, `Core inflation`], [`剔除波動大的項目（例如食物和能源）後的通脹，反映潛在趨勢`, `Inflation excluding volatile items such as food and energy, showing the underlying trend`]],
            [[`通縮`, `Deflation`], [`整體物價水平下跌`, `A fall in the overall price level`]],
            [[`通脹放緩`, `Disinflation`], [`物價仍然上升，但升幅減慢`, `Prices still rising, but more slowly`]],
            [[`超級通脹`, `Hyperinflation`], [`物價極速上升，例如 2008 年的津巴布韋`, `Extremely rapid price increases, as in Zimbabwe in 2008`]]
          ]
        }],
        ['h3', `通脹的成因`, `What causes inflation`],
        ['ul', [
          `<b>需求拉動</b>：總需求增長快過經濟的生產能力。`,
          `<b>成本推動</b>：能源、原料或工資等成本急升，企業把成本轉嫁給消費者。`,
          `<b>預期</b>：如果人們預期物價會持續上升，就會要求加薪、提早購物，令通脹自我強化。`,
          `<b>貨幣供應</b>：貨幣和信貸增長長期快過產出增長。`
        ], [
          `<b>Demand-pull</b>: total demand grows faster than the economy's capacity.`,
          `<b>Cost-push</b>: energy, materials or wage costs jump and firms pass them on.`,
          `<b>Expectations</b>: if people expect prices to keep rising, they push for raises and buy earlier, making inflation self-reinforcing.`,
          `<b>Money supply</b>: money and credit growing faster than output over the long run.`
        ]],
        ['h3', `名義回報與實質回報`, `Nominal and real returns`],
        ['f', [`(1 + 名義回報) = (1 + 實質回報) × (1 + 通脹率)`, `(1 + nominal return) = (1 + real return) × (1 + inflation)`], `近似：實質回報 ≈ 名義回報 − 通脹率`, `Approximately: real return ≈ nominal return − inflation`],
        ['p', `投資回報要扣除通脹，才知道購買力真正增加了多少。用下面的計算器比較投資和持有現金的購買力變化。`, `Returns must be adjusted for inflation to see how much purchasing power really grew. Use the calculator below to compare investing with holding cash.`],
        ['w', 'infl', { nom: 5, inf: 3, years: 10, amt: 100 }],
        ['p', `通脹對不同人和資產的影響不同：借款人得益（以貶值的錢還債），貸款人和持有定息債券的人受損；現金和儲蓄的購買力下降。股票和房地產等實物資產長期較能抵禦通脹，但通脹急升引發加息時，短期內同樣會受壓。`,
              `Inflation affects people and assets differently. Borrowers gain by repaying with cheaper money; lenders and holders of fixed-rate bonds lose; cash and savings lose purchasing power. Shares and real assets such as property tend to hold up better over the long run, though they also suffer in the short run when surging inflation triggers rate hikes.`],
        ['ca', `加拿大央行以 CPI 通脹 2% 為目標，即 1% 至 3% 控制範圍的中點。這個框架由央行與聯邦政府每五年檢討一次；2026 年 11 月雙方再次續期，適用於 2027 至 2031 年，並保留 2% 的目標。加拿大的 CPI 通脹在 2022 年 6 月升至 8.1%，是 1983 年以來最高。`,
              `The Bank of Canada targets 2% CPI inflation, the midpoint of a 1% to 3% control range. The framework is reviewed with the federal government every five years; in November 2026 it was renewed for 2027 to 2031, keeping the 2% target. Canadian CPI inflation reached 8.1% in June 2022, the highest since 1983.`],
        ['key', `通脹是整體物價持續上升，常以 CPI 量度；成因包括需求拉動、成本推動和預期；實質回報 = (1 + 名義回報) ÷ (1 + 通脹) − 1。`,
                `Inflation is a sustained rise in the price level, usually measured by the CPI; causes include demand-pull, cost-push and expectations; real return = (1 + nominal return) ÷ (1 + inflation) − 1.`]
      ]
    },
    {
      id: 'l7',
      title: [`貨幣政策與財政政策`, `Monetary and fiscal policies`],
      blocks: [
        ['p', `政府和中央銀行用兩類政策穩定經濟：中央銀行負責貨幣政策，政府負責財政政策。`, `Two kinds of policy are used to stabilise the economy: the central bank runs monetary policy and the government runs fiscal policy.`],
        ['h3', `貨幣政策`, `Monetary policy`],
        ['ul', [
          `<b>政策利率</b>：中央銀行設定的短期利率目標，影響銀行之間的借貸利率，再傳導至按揭、貸款和存款利率。`,
          `<b>公開市場操作</b>：買賣政府債券，調節金融體系的流動性。`,
          `<b>量化寬鬆與量化緊縮</b>：大規模購買資產以壓低長期利率；量化緊縮則是讓持有的資產到期而不再投資，縮減資產負債表。`,
          `<b>前瞻指引</b>：公佈對未來政策的看法，影響市場預期。`
        ], [
          `<b>Policy rate</b>: the central bank's target for a short-term rate, which drives interbank borrowing costs and in turn mortgage, loan and deposit rates.`,
          `<b>Open market operations</b>: buying and selling government bonds to manage liquidity in the financial system.`,
          `<b>Quantitative easing and tightening</b>: large-scale asset purchases to push down long-term rates; tightening lets holdings mature without reinvestment, shrinking the balance sheet.`,
          `<b>Forward guidance</b>: signalling future policy to shape market expectations.`
        ]],
        ['p', `貨幣政策透過多個渠道影響經濟：借貸成本、資產價格、匯率和預期。政策效果有時滯，通常要一年或更長時間才完全反映在通脹上。`,
              `Monetary policy works through several channels: borrowing costs, asset prices, the exchange rate and expectations. It acts with a lag, often taking a year or more to show fully in inflation.`],
        ['ca', `加拿大央行每年在八個預定日子公佈隔夜利率目標。為了對抗通脹，它在 2022 年 3 月至 2023 年 7 月把政策利率由 0.25% 加至 5%；2024 年 6 月開始減息，至 2025 年 10 月減至 2.25%；2026 年下半年通脹壓力再現，央行在 10 月和 12 月兩度加息，把利率調高至 2.75%。`,
              `The Bank of Canada announces its target for the overnight rate on eight scheduled dates a year. To fight inflation it raised the policy rate from 0.25% to 5% between March 2022 and July 2023; it began cutting in June 2024, reaching 2.25% by October 2025; when inflation pressures returned in the second half of 2026, it raised rates in October and December, taking the rate to 2.75%.`],
        ['h3', `財政政策`, `Fiscal policy`],
        ['p', `財政政策是政府運用開支和稅收影響經濟。擴張性財政政策（增加開支、減稅）刺激需求，收縮性財政政策則相反。失業救濟和累進稅制等自動穩定器（automatic stabilisers）會在經濟轉差時自動增加支援、減少稅收，毋須新的決定。`,
              `Fiscal policy is the government's use of spending and taxes to influence the economy. Expansionary fiscal policy (more spending, lower taxes) boosts demand; contractionary policy does the opposite. Automatic stabilisers such as employment insurance and progressive taxes add support and cut tax take in downturns without any new decision.`],
        ['p', `財政赤字（開支高於收入）要靠發債融資，令政府債務增加。債務過高可能推高利率、排擠私人投資（crowding out），並影響政府的信貸評級。`,
              `Deficits (spending above revenue) are financed by borrowing, which adds to government debt. Very high debt can push up interest rates, crowd out private investment and affect the government's credit rating.`],
        ['tbl', {
          head: [[``, ``], [`擴張性`, `Expansionary`], [`收縮性`, `Contractionary`]],
          rows: [
            [[`貨幣政策`, `Monetary`], [`減息、量化寬鬆`, `Cut rates, quantitative easing`], [`加息、量化緊縮`, `Raise rates, quantitative tightening`]],
            [[`財政政策`, `Fiscal`], [`增加開支、減稅`, `Spend more, cut taxes`], [`削減開支、加稅`, `Spend less, raise taxes`]],
            [[`通常何時使用`, `Typically used when`], [`經濟疲弱、失業上升`, `The economy is weak and unemployment rising`], [`經濟過熱、通脹偏高`, `The economy is overheating and inflation is high`]]
          ]
        }],
        ['w', 'sort', {
          cats: [[`擴張性貨幣政策`, `Expansionary monetary`], [`收縮性貨幣政策`, `Contractionary monetary`], [`擴張性財政政策`, `Expansionary fiscal`], [`收縮性財政政策`, `Contractionary fiscal`]],
          items: [
            { t: [`中央銀行把政策利率下調 0.5 個百分點`, `The central bank cuts its policy rate by half a point`], c: 0, x: [`減息降低借貸成本，刺激需求。`, `Lower rates cut borrowing costs and boost demand.`] },
            { t: [`中央銀行停止再投資到期的債券`, `The central bank stops reinvesting maturing bonds`], c: 1, x: [`量化緊縮令金融狀況收緊。`, `Quantitative tightening tightens financial conditions.`] },
            { t: [`政府推出大型基建計劃`, `The government launches a big infrastructure program`], c: 2, x: [`增加政府開支刺激經濟。`, `Higher spending stimulates the economy.`] },
            { t: [`政府提高銷售稅以減少赤字`, `The government raises sales tax to cut the deficit`], c: 3, x: [`加稅減少私人開支。`, `Higher taxes reduce private spending.`] },
            { t: [`中央銀行大規模購買長期政府債券`, `The central bank buys long-term government bonds on a large scale`], c: 0, x: [`量化寬鬆壓低長期利率。`, `Quantitative easing pushes down long-term rates.`] },
            { t: [`政府削減公共部門開支`, `The government cuts public-sector spending`], c: 3, x: [`減少開支屬收縮性財政政策。`, `Spending cuts are contractionary fiscal policy.`] }
          ]
        }],
        ['key', `貨幣政策由中央銀行透過利率、資產買賣和前瞻指引執行，效果有時滯；財政政策由政府透過開支和稅收執行；兩者都可以是擴張性或收縮性。`,
                `Monetary policy is run by the central bank through rates, asset purchases and guidance, with a lag; fiscal policy is run by government through spending and taxes; either can be expansionary or contractionary.`]
      ]
    }
  ],
  quiz: [
    [`以下哪一項會計入 GDP？`, `Which of these is counted in GDP?`,
      [[`新建的住宅`, `A newly built house`], [`政府發放的退休金`, `Government pension payments`], [`買賣二手車`, `The sale of a used car`]], 0,
      `新建住宅是本期的新生產；退休金是轉移支付，二手車沒有新的生產。`, `A new house is new production; pensions are transfers and a used car is not newly produced.`],
    [`名義 GDP 增長 6%，GDP 平減指數上升 4%，實質 GDP 大約增長多少？`, `Nominal GDP grows 6% and the deflator rises 4%. Real GDP grows about…`,
      [[`10%`, `10%`], [`2%`, `2%`], [`4%`, `4%`]], 1,
      `實質增長 ≈ 名義增長 − 通脹：6% − 4% ≈ 2%（準確為 1.92%）。`, `Real ≈ nominal − inflation: 6% − 4% ≈ 2% (1.92% exactly).`],
    [`持續提高人均生活水平，最主要靠甚麼？`, `What mainly drives lasting gains in living standards per person?`,
      [[`人口增長`, `Population growth`], [`政府開支`, `Government spending`], [`生產力增長`, `Productivity growth`]], 2,
      `增加人手可以提高總產出，但人均產出要靠生產力。`, `More workers raise total output, but output per person needs productivity.`],
    [`經濟見頂時通常會出現甚麼情況？`, `What usually happens near a business-cycle peak?`,
      [[`勞動市場緊張，通脹壓力上升`, `A tight labour market and rising inflation pressure`], [`失業率升至整個周期的最高位`, `Unemployment at its highest point of the cycle`], [`利率跌至整個周期的最低位`, `Interest rates at their lowest point of the cycle`]], 0,
      `頂峰時經濟接近或超過潛在產出。`, `At the peak, the economy is at or above potential.`],
    [`以下哪一項是領先指標？`, `Which is a leading indicator?`,
      [[`失業的平均持續時間`, `Average duration of unemployment`], [`建築許可`, `Building permits`], [`工業生產`, `Industrial production`]], 1,
      `建築許可反映將來的建築活動。`, `Permits point to future construction.`],
    [`名義回報 7%，通脹 3%，實質回報（準確計算）是？`, `With a 7% nominal return and 3% inflation, the exact real return is…`,
      [[`4.00%`, `4.00%`], [`10.21%`, `10.21%`], [`3.88%`, `3.88%`]], 2,
      `1.07 ÷ 1.03 − 1 = 3.88%。`, `1.07 ÷ 1.03 − 1 = 3.88%.`],
    [`加拿大央行的通脹目標是？`, `The Bank of Canada's inflation target is…`,
      [[`1% 至 3% 範圍中點的 2%`, `2%, the midpoint of a 1% to 3% range`], [`0%，即物價完全不變`, `0%, meaning prices never change`], [`3%，即 2% 至 4% 範圍的中點`, `3%, the midpoint of a 2% to 4% range`]], 0,
      `2026 年續期的框架保留了 2% 的目標。`, `The framework renewed in 2026 kept the 2% target.`],
    [`政府增加基建開支屬於？`, `More government infrastructure spending is…`,
      [[`擴張性貨幣政策`, `expansionary monetary policy`], [`擴張性財政政策`, `expansionary fiscal policy`], [`收縮性財政政策`, `contractionary fiscal policy`]], 1,
      `財政政策關乎政府開支和稅收；增加開支屬擴張性。`, `Fiscal policy covers spending and taxes; more spending is expansionary.`]
  ],
  terms: [
    [`宏觀經濟學`, `Macroeconomics`, `研究整體經濟的經濟學。`, `The economics of the economy as a whole.`],
    [`總需求`, `Aggregate demand`, `經濟中對本國產品的總支出。`, `Total spending on a country's output.`],
    [`國內生產總值`, `Gross domestic product (GDP)`, `一段時間內境內生產的最終商品和服務的市場價值。`, `The market value of final goods and services produced at home in a period.`],
    [`實質 GDP`, `Real GDP`, `以固定價格計算、剔除物價變動的 GDP。`, `GDP at constant prices, excluding price changes.`],
    [`GDP 平減指數`, `GDP deflator`, `名義 GDP 與實質 GDP 的比率，量度整體物價。`, `The ratio of nominal to real GDP, a measure of the price level.`],
    [`潛在產出`, `Potential output`, `經濟正常運用資源時能生產的水平。`, `What the economy can produce with normal use of its resources.`],
    [`產出缺口`, `Output gap`, `實際產出與潛在產出之差。`, `The difference between actual and potential output.`],
    [`生產力`, `Productivity`, `每單位投入的產出。`, `Output per unit of input.`],
    [`經濟周期`, `Business cycle`, `經濟活動反覆擴張和收縮的過程。`, `The repeated expansion and contraction of economic activity.`],
    [`衰退`, `Recession`, `經濟活動廣泛而持續地下跌。`, `A broad, lasting decline in economic activity.`],
    [`領先指標`, `Leading indicator`, `通常在經濟轉向之前變動的指標。`, `An indicator that usually turns before the economy.`],
    [`消費物價指數`, `Consumer price index (CPI)`, `追蹤一籃子消費品價格的指數。`, `An index tracking the prices of a basket of consumer goods.`],
    [`核心通脹`, `Core inflation`, `剔除波動項目後的通脹。`, `Inflation excluding volatile items.`],
    [`通縮`, `Deflation`, `整體物價水平下跌。`, `A fall in the overall price level.`],
    [`實質回報`, `Real return`, `扣除通脹後的回報。`, `A return after inflation.`],
    [`政策利率`, `Policy interest rate`, `中央銀行設定的短期利率目標。`, `The short-term rate target set by the central bank.`],
    [`量化寬鬆`, `Quantitative easing`, `中央銀行大規模購買資產以壓低長期利率。`, `Large-scale central bank asset purchases to lower long-term rates.`],
    [`財政政策`, `Fiscal policy`, `政府運用開支和稅收影響經濟。`, `Government use of spending and taxes to influence the economy.`],
    [`自動穩定器`, `Automatic stabiliser`, `毋須新決定就會隨經濟周期自動調整的財政安排。`, `A fiscal feature that adjusts with the cycle without new decisions.`]
  ]
});
