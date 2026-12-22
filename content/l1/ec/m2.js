/* CFA Level I · Economics · LM2 — Understanding Business Cycles (original content) */
IF.addModule({
  id: 'ec2',
  intro: [
    `經濟活動不會平穩地增長，而是圍繞長期趨勢起伏。本單元介紹經濟周期的四個階段、與它互相影響的信貸周期、資源使用、消費、投資、房屋和貿易怎樣隨周期變化，以及分析員用來判斷周期位置的領先、同步和滯後指標。`,
    `Economic activity does not grow smoothly; it rises and falls around a long-run trend. This module covers the four phases of the business cycle, the credit cycle that interacts with it, how resource use, consumer spending, investment, housing and trade move through the cycle, and the leading, coincident and lagging indicators analysts use to tell where the economy stands.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`經濟周期的階段`, `Phases of the business cycle`],
      blocks: [
        ['p', `經濟周期（business cycle）是整體經濟活動，包括產出、就業、收入和銷售，圍繞長期趨勢的波動。周期會重複出現，但並不規律：每次的長短和幅度都不同。觀察周期有三種角度：看產出水平本身的高峰和低谷（傳統周期），看產出偏離趨勢的程度（增長周期，即產出缺口），或看增長率的升跌（增長率周期）。`,
              `The business cycle is the fluctuation of overall economic activity, output, employment, income and sales, around its long-run trend. Cycles recur but are not regular: each differs in length and size. There are three ways to view them: peaks and troughs in the level of output (the classical cycle), deviations of output from trend (the growth cycle, or output gap), and rises and falls in the growth rate (the growth rate cycle).`],
        ['p', `產出缺口（output gap）是實際產出與潛在產出（potential output，即經濟在不引發通脹加速下可以持續生產的水平）之差。按產出缺口和增長方向，周期可以分為四個階段：`,
              `The output gap is the difference between actual output and potential output, the level the economy can sustain without accelerating inflation. By the gap and the direction of growth, the cycle has four phases:`],
        ['tbl', {
          head: [[`階段`, `Phase`], [`產出缺口`, `Output gap`], [`增長`, `Growth`], [`典型情況`, `Typical picture`]],
          rows: [
            [[`初步復甦`, `Initial recovery`], [`負數但收窄`, `Negative but narrowing`], [`由低谷回升`, `Turning up from the trough`], [`失業仍高、通脹低，政策寬鬆`, `High unemployment, low inflation, loose policy`]],
            [[`擴張`, `Expansion`], [`轉為正數`, `Turning positive`], [`高於趨勢`, `Above trend`], [`招聘和投資增加，通脹開始上升`, `Hiring and investment rise; inflation starts to climb`]],
            [[`放緩`, `Slowdown`], [`正數但收窄`, `Positive but narrowing`], [`由高峰放慢`, `Slowing from the peak`], [`通脹和利率高，存貨增加`, `High inflation and rates, rising inventories`]],
            [[`收縮`, `Contraction`], [`轉為負數`, `Turning negative`], [`負增長或低於趨勢`, `Negative or below trend`], [`失業上升，企業削減存貨和投資`, `Rising unemployment; firms cut inventories and investment`]]
          ]
        }],
        ['w', 'cycle', { t: 8 }],
        ['p', `「連續兩季實質 GDP 下跌」是衰退（recession）的常用簡單準則，但正式的周期日期通常由專家委員會按就業、收入和生產等多項數據判斷，例如美國的 NBER；加拿大則由 C.D. Howe Institute 的經濟周期委員會判斷。`,
              `"Two consecutive quarters of falling real GDP" is a common rule of thumb for a recession, but official cycle dates are usually set by expert committees looking at employment, income, output and more, such as the NBER in the United States; in Canada, the C.D. Howe Institute's Business Cycle Council plays that role.`],
        ['key', `經濟周期分為初步復甦、擴張、放緩和收縮四個階段，由產出缺口的正負和增長方向判斷；周期會重複，但長短和幅度並不固定。`,
                `The cycle runs through initial recovery, expansion, slowdown and contraction, judged by the sign of the output gap and the direction of growth; it recurs, but with no fixed length or size.`]
      ]
    },
    {
      id: 'l2',
      title: [`信貸周期`, `Credit cycles`],
      blocks: [
        ['p', `信貸周期（credit cycle）是信貸供應和借貸成本的擴張與收縮。經濟向好時，資產價格上升，抵押品價值增加，銀行放寬貸款條件，借貸和消費增加，再進一步推高資產價格；經濟轉差時，違約上升、抵押品價值下跌，銀行收緊信貸，借貸和支出減少，形成反方向的循環。`,
              `The credit cycle is the expansion and contraction of credit supply and the cost of borrowing. In good times asset prices and collateral values rise, banks ease lending standards, and borrowing and spending grow, pushing asset prices higher still. When the economy turns, defaults rise, collateral values fall, banks tighten credit and borrowing and spending shrink, the same loop in reverse.`],
        ['ul', [`<b>放大周期</b>：信貸令擴張更強、收縮更深。`,
                `<b>比經濟周期長</b>：信貸周期通常與房地產價格緊密相連，持續時間和幅度都比一般經濟周期大。`,
                `<b>金融危機令衰退更深</b>：伴隨信貸收縮或銀行危機的衰退，通常更深更長，復甦也較慢，因為家庭和企業要先減少負債。`,
                `<b>預警訊號</b>：信貸相對 GDP 急升，往往是金融脆弱性上升的訊號。`],
              [`<b>It amplifies the cycle</b>: credit makes expansions stronger and contractions deeper.`,
               `<b>It is longer than the business cycle</b>: credit cycles are closely tied to property prices and last longer and swing wider than typical business cycles.`,
               `<b>Financial crises deepen recessions</b>: recessions with a credit crunch or banking crisis tend to be deeper and longer, with slower recoveries, because households and firms must first pay down debt.`,
               `<b>An early warning</b>: credit rising fast relative to GDP is often a sign of growing financial fragility.`]],
        ['ex', `例子：房屋信貸的循環`, `Example: a housing credit loop`,
              `利率低、樓價上升時，業主的物業淨值增加，可以借更多錢，銀行也較願意放寬貸款，買家增加再推高樓價。一旦利率上升或收入轉差，部分借款人無法供款，樓價下跌令物業淨值減少，銀行收緊審批，買家減少再拖低樓價。`,
              `When rates are low and house prices rising, owners' equity grows, they can borrow more, banks lend more freely, and more buyers push prices up further. Once rates rise or incomes weaken, some borrowers cannot pay, falling prices shrink equity, banks tighten approvals, and fewer buyers pull prices down further.`],
        ['ca', `加拿大金融機構監管機構（OSFI）以 B-20 指引要求聯邦監管的貸款機構，按高於合約利率的最低合資格利率評估按揭申請人（俗稱按揭壓力測試）。這類宏觀審慎工具的目的，是減低信貸周期擴張時累積的風險。`,
               `OSFI's Guideline B-20 requires federally regulated lenders to qualify mortgage borrowers at a minimum qualifying rate above the contract rate, the so-called mortgage stress test. Macroprudential tools like this aim to limit the risk that builds up while the credit cycle expands.`],
        ['key', `信貸周期是信貸供應和成本的擴張與收縮；它放大經濟周期，通常比經濟周期更長，伴隨金融危機的衰退更深、復甦更慢。`,
                `The credit cycle is the expansion and contraction of credit supply and cost; it amplifies the business cycle, usually lasts longer, and recessions that come with financial crises are deeper with slower recoveries.`]
      ]
    },
    {
      id: 'l3',
      title: [`周期中經濟各部分的變化`, `How the parts of the economy move through the cycle`],
      blocks: [
        ['tbl', {
          head: [[`部分`, `Part of the economy`], [`在周期中的變化`, `How it moves through the cycle`]],
          rows: [
            [[`存貨`, `Inventories`], [`放緩時銷售不及預期，存貨意外增加，存貨對銷售比率上升；收縮時企業大幅削減存貨，令生產跌得比銷售更多；復甦初期補充存貨，帶動生產回升`, `In a slowdown sales disappoint, inventories pile up and the inventory-to-sales ratio rises; in a contraction firms cut inventories hard, so production falls more than sales; early in recovery restocking lifts production`]],
            [[`勞動力`, `Labour`], [`企業先調整工時和超時，再決定招聘或裁員；失業率是滯後指標，復甦開始後一段時間才回落；復甦初期生產力往往上升`, `Firms adjust hours and overtime first, then hiring or layoffs; unemployment lags and falls only some time into the recovery; productivity often jumps early in a recovery`]],
            [[`產能使用`, `Capacity use`], [`擴張時產能使用率上升，接近上限時產生通脹壓力並刺激投資`, `Capacity use rises in an expansion; near its limit it adds to inflation pressure and spurs investment`]],
            [[`消費`, `Consumer spending`], [`汽車、家電等耐用品最受周期影響；非必需消費次之；食品等必需品和服務最穩定；經濟轉差時家庭儲蓄率上升`, `Durables such as cars and appliances are the most cyclical, then discretionary items; staples and services are the steadiest; households save more when times turn bad`]],
            [[`企業投資`, `Business investment`], [`取決於產能使用、利潤和融資條件；設備和軟件投資波動大，在轉折點往往滯後`, `Depends on capacity use, profits and financing conditions; spending on equipment and software swings widely and often lags at turning points`]],
            [[`房屋`, `Housing`], [`對按揭利率和負擔能力非常敏感，常在利率下跌的復甦初期最先回升；過度興建會令下一次調整更深`, `Very sensitive to mortgage rates and affordability, often first to revive as rates fall early in a recovery; overbuilding deepens the next downturn`]],
            [[`對外貿易`, `External trade`], [`出口取決於外國經濟和匯率；進口隨本地需求上升，所以本地經濟繁榮時貿易差額往往轉差`, `Exports depend on foreign economies and exchange rates; imports rise with domestic demand, so the trade balance often worsens in a domestic boom`]]
          ]
        }],
        ['ex', `例子：存貨的放大作用`, `Example: how inventories amplify the cycle`,
              `一間零售商每月賣出 100 件貨，並保持一個月的存貨。銷售跌至 90 件時，它不但少買 10 件，還要把存貨減至 90 件，所以當月只向供應商訂購 80 件：銷售跌 10%，對供應商的訂單卻跌 20%。`,
              `A retailer sells 100 items a month and keeps one month's stock. When sales drop to 90, it not only buys 10 fewer but also trims stock to 90, so it orders only 80 from suppliers that month: sales fall 10% but orders to suppliers fall 20%.`],
        ['p', `投資者可以按周期位置調整行業配置：非必需消費、工業和原材料等周期性行業在復甦和擴張時表現較好；必需消費、公用事業和醫療等防守性行業在放緩和收縮時相對抗跌。`,
              `Investors can tilt sector exposure by the phase: cyclical sectors such as consumer discretionary, industrials and materials tend to do better in recovery and expansion, while defensive sectors such as consumer staples, utilities and health care hold up relatively well in slowdowns and contractions.`],
        ['key', `存貨和企業投資令周期放大；耐用品和房屋對周期最敏感；失業率滯後；本地繁榮時進口上升，貿易差額轉差。`,
                `Inventories and business investment amplify the cycle; durables and housing are the most cyclical; unemployment lags; and in a domestic boom imports rise and the trade balance worsens.`]
      ]
    },
    {
      id: 'l4',
      title: [`經濟指標`, `Economic indicators`],
      blocks: [
        ['p', `經濟指標按與周期的時間關係分為三類：領先指標（leading indicator）在經濟轉向之前已經轉向，用來預測；同步指標（coincident indicator）與經濟同時變動，用來判斷現時位置；滯後指標（lagging indicator）在經濟轉向之後才轉向，用來確認。`,
              `Economic indicators fall into three groups by timing: leading indicators turn before the economy does and help forecast; coincident indicators move with it and show where it is now; lagging indicators turn after it and confirm.`],
        ['tbl', {
          head: [[`類別`, `Type`], [`常見例子`, `Common examples`]],
          rows: [
            [[`領先指標`, `Leading`], [`製造業每週平均工時、首次申領失業救濟人數、新訂單、建築許可、股價、長短期利率差（孳息曲線）、消費者預期、信貸條件`, `Average weekly hours in manufacturing, initial jobless claims, new orders, building permits, share prices, the long–short interest rate spread (yield curve), consumer expectations, credit conditions`]],
            [[`同步指標`, `Coincident`], [`非農就業人數、工業生產、扣除轉移支付的個人收入、製造業和貿易銷售額`, `Payroll employment, industrial production, personal income less transfers, manufacturing and trade sales`]],
            [[`滯後指標`, `Lagging`], [`平均失業期、存貨對銷售比率、單位勞工成本的變動、最優惠利率、未償還的商業貸款、消費信貸對收入比率、服務業消費物價的變動`, `Average duration of unemployment, the inventory-to-sales ratio, the change in unit labour costs, the prime rate, commercial loans outstanding, consumer credit relative to income, the change in services consumer prices`]]
          ]
        }],
        ['p', `把多個指標合成綜合指數，可以減少單一指標的雜訊。擴散指數（diffusion index）則計算正在上升的成份指標所佔的比例：高於 50 代表多數成份在改善。採購經理指數（PMI）以 50 為分界：高於 50 代表製造業或服務業擴張。分析員亦會用「即時預測」（nowcasting），以最新的高頻數據估計本季 GDP。`,
              `Combining many indicators into a composite index cuts the noise of any one. A diffusion index measures the share of its components that are rising: above 50 means most are improving. Purchasing managers' indexes (PMIs) use 50 as the dividing line, with readings above 50 signalling expansion in manufacturing or services. Analysts also nowcast, estimating the current quarter's GDP from the latest high-frequency data.`],
        ['w', 'sort', {
          cats: [[`領先`, `Leading`], [`同步`, `Coincident`], [`滯後`, `Lagging`]],
          items: [
            { t: [`建築許可`, `Building permits`], c: 0, x: [`興建房屋前要先申請許可，所以它在房屋活動之前變動。`, `Permits come before construction, so they move ahead of housing activity.`] },
            { t: [`工業生產`, `Industrial production`], c: 1, x: [`直接量度現時的生產活動。`, `It measures current output directly.`] },
            { t: [`平均失業期`, `Average duration of unemployment`], c: 2, x: [`衰退結束後，失業時間仍會繼續延長一段時間。`, `It keeps lengthening for a while after a recession ends.`] },
            { t: [`長短期利率差`, `The long–short interest rate spread`], c: 0, x: [`孳息曲線倒掛常在衰退之前出現。`, `An inverted yield curve has often come before recessions.`] },
            { t: [`非農就業人數`, `Payroll employment`], c: 1, x: [`就業與經濟活動同時變動。`, `Employment moves with economic activity.`] },
            { t: [`最優惠利率`, `The prime rate`], c: 2, x: [`銀行在中央銀行改變政策利率之後才調整，而政策本身往往滯後於經濟。`, `Banks change it after the central bank moves, and policy itself tends to lag the economy.`] },
            { t: [`製造業新訂單`, `New manufacturing orders`], c: 0, x: [`訂單先於生產。`, `Orders come before production.`] },
            { t: [`存貨對銷售比率`, `The inventory-to-sales ratio`], c: 2, x: [`銷售轉差後存貨才累積，復甦時要一段時間才消化。`, `Stocks pile up after sales weaken and take time to clear in a recovery.`] }
          ]
        }],
        ['warn', `把單一指標當作可靠的預測。領先指標會發出錯誤訊號，數據亦經常修訂；應該同時參考多個指標和綜合指數，並留意指標之間是否一致。`,
                 `Treating one indicator as a reliable forecast. Leading indicators give false signals and data are often revised; look at several indicators and composite indexes together and check whether they agree.`],
        ['key', `領先指標預測、同步指標描述現狀、滯後指標確認；綜合指數和擴散指數可以減少單一指標的雜訊。`,
                `Leading indicators forecast, coincident ones describe the present and lagging ones confirm; composite and diffusion indexes cut the noise of any single series.`]
      ]
    }
  ],
  quiz: [
    [`產出缺口是負數，但產出正在回升，經濟處於哪個階段？`, `The output gap is negative but output is rising. Which phase is the economy in?`,
      [[`放緩`, `Slowdown`], [`初步復甦`, `Initial recovery`], [`擴張`, `Expansion`]], 1,
      `產出仍低於潛在水平，但已由低谷回升。`, `Output is still below potential but has turned up from the trough.`],
    [`失業率與經濟周期的關係通常是怎樣的？`, `How does unemployment usually relate to the cycle?`,
      [[`它是滯後指標，復甦後一段時間才回落`, `It lags, falling only some time into a recovery`], [`它是領先指標，比產出更早轉向`, `It leads, turning before output does`], [`它與周期完全沒有關係`, `It has no link with the cycle at all`]], 0,
      `企業先調整工時，復甦確認後才大量招聘。`, `Firms adjust hours first and hire in earnest only once the recovery is clear.`],
    [`哪一類消費最受經濟周期影響？`, `Which consumer spending is most cyclical?`,
      [[`食品等必需品`, `Food and other staples`], [`醫療服務`, `Health care services`], [`汽車等耐用品`, `Durables such as cars`]], 2,
      `耐用品可以延遲購買，所以經濟轉差時需求下跌最多。`, `Durable purchases can be postponed, so demand for them falls most in bad times.`],
    [`存貨對銷售比率意外上升，通常代表甚麼？`, `An unexpected rise in the inventory-to-sales ratio usually signals…`,
      [[`銷售放緩`, `slowing sales`], [`需求強勁`, `strong demand`], [`生產力上升`, `rising productivity`]], 0,
      `銷售不及預期，存貨就會累積。`, `When sales fall short of plans, inventories build up.`],
    [`與一般經濟周期比較，信貸周期通常怎樣？`, `Compared with business cycles, credit cycles tend to be…`,
      [[`較短而溫和`, `shorter and milder`], [`較長而波幅較大`, `longer and wider in their swings`], [`長度完全一樣`, `exactly the same length`]], 1,
      `信貸周期與房地產價格緊密相連，持續較長、幅度較大。`, `Tied closely to property prices, they last longer and swing wider.`],
    [`以下哪一項是領先指標？`, `Which of these is a leading indicator?`,
      [[`建築許可`, `Building permits`], [`工業生產`, `Industrial production`], [`平均失業期`, `Average duration of unemployment`]], 0,
      `工業生產是同步指標，平均失業期是滯後指標。`, `Industrial production is coincident; the duration of unemployment lags.`],
    [`本地經濟繁榮時，貿易差額通常會怎樣？`, `In a domestic boom, what usually happens to the trade balance?`,
      [[`隨進口下跌而改善`, `It improves as imports fall`], [`不受影響`, `It is unaffected`], [`隨進口上升而轉差`, `It worsens as imports rise`]], 2,
      `進口隨本地需求上升，出口則取決於外國經濟。`, `Imports rise with domestic demand, while exports depend on foreign economies.`],
    [`一個擴散指數的讀數是 80，代表甚麼？`, `A diffusion index reads 80. What does that mean?`,
      [[`80% 的成份指標正在上升`, `80% of its components are rising`], [`經濟增長了 80%`, `The economy grew by 80%`], [`指數上升了 80 點`, `The index rose 80 points`]], 0,
      `擴散指數量度正在改善的成份所佔的比例。`, `It measures the share of components that are improving.`]
  ],
  terms: [
    [`經濟周期`, `Business cycle`, `整體經濟活動圍繞長期趨勢的波動。`, `The fluctuation of overall economic activity around its long-run trend.`],
    [`潛在產出`, `Potential output`, `經濟在不引發通脹加速下可以持續生產的水平。`, `The output the economy can sustain without accelerating inflation.`],
    [`產出缺口`, `Output gap`, `實際產出與潛在產出之差。`, `Actual output minus potential output.`],
    [`衰退`, `Recession`, `經濟活動廣泛而持續地下跌。`, `A broad, sustained decline in economic activity.`],
    [`初步復甦`, `Initial recovery`, `產出由低谷回升、但仍低於潛在水平的階段。`, `The phase when output turns up from the trough but is still below potential.`],
    [`放緩`, `Slowdown`, `增長由高峰放慢、產出仍高於潛在水平的階段。`, `The phase when growth slows from its peak while output is still above potential.`],
    [`信貸周期`, `Credit cycle`, `信貸供應和借貸成本的擴張與收縮。`, `The expansion and contraction of credit supply and borrowing costs.`],
    [`存貨對銷售比率`, `Inventory-to-sales ratio`, `存貨相對銷售的水平；意外上升代表銷售轉弱。`, `Inventories relative to sales; an unexpected rise signals weakening sales.`],
    [`產能使用率`, `Capacity utilization`, `實際產出佔可以生產的最大產出的比例。`, `Actual output as a share of the most that could be produced.`],
    [`領先指標`, `Leading indicator`, `在經濟轉向之前已經轉向的指標。`, `An indicator that turns before the economy does.`],
    [`同步指標`, `Coincident indicator`, `與經濟同時變動的指標。`, `An indicator that moves with the economy.`],
    [`滯後指標`, `Lagging indicator`, `在經濟轉向之後才轉向的指標。`, `An indicator that turns after the economy does.`],
    [`擴散指數`, `Diffusion index`, `正在上升的成份指標所佔的比例。`, `The share of component indicators that are rising.`],
    [`採購經理指數`, `Purchasing managers' index (PMI)`, `以 50 為分界的調查指數，高於 50 代表擴張。`, `A survey index split at 50; readings above 50 signal expansion.`],
    [`即時預測`, `Nowcasting`, `用最新的高頻數據估計當期經濟活動。`, `Estimating current activity from the latest high-frequency data.`]
  ]
});
