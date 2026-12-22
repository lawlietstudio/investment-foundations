/* Course 3 · Module 1 — Quantitative Concepts (original content) */
IF.addModule({
  id: 'c3m1',
  intro: [
    `投資分析離不開幾個量化工具：貨幣的時間價值、現值和終值、淨現值，以及描述數據的統計量。本單元用例子和計算器逐一講解，毋須高深數學，只要會加減乘除和用計算機就可以。`,
    `Investment analysis rests on a few quantitative tools: the time value of money, present and future value, net present value, and the statistics that describe data. This module works through each with examples and calculators; you need no advanced maths, just arithmetic and a calculator.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`貨幣的時間價值`, `Time value of money`],
      blocks: [
        ['p', `今天的 1 元比一年後的 1 元更有價值，這就是貨幣的時間價值（time value of money）。原因有三個：`,
              `A dollar today is worth more than a dollar a year from now. This is the time value of money, and there are three reasons for it:`],
        ['ul', [
          `<b>機會成本</b>：今天的錢可以拿去投資賺取回報；遲收錢就錯過了這段回報。`,
          `<b>通脹</b>：物價上升，同一筆錢將來買到的東西較少。`,
          `<b>不確定性</b>：將來的錢未必一定收得到，等待要承擔風險。`
        ], [
          `<b>Opportunity cost</b>: money today can be invested to earn a return; receiving it later means missing that return.`,
          `<b>Inflation</b>: as prices rise, the same amount buys less in future.`,
          `<b>Uncertainty</b>: future money may not arrive, and waiting carries risk.`
        ]],
        ['p', `利率就是時間的價格。同一個利率可以從三個角度理解：它是投資者要求的回報率、把將來的錢換算成今天價值的折現率（discount rate），也是放棄其他用途的機會成本。`,
              `An interest rate is the price of time. The same rate can be seen three ways: as the return investors require, as the discount rate that converts future money into today's value, and as the opportunity cost of giving up other uses of the money.`],
        ['h3', `利率由甚麼組成？`, `What makes up an interest rate?`],
        ['tbl', {
          head: [[`組成部分`, `Component`], [`補償甚麼`, `What it compensates for`]],
          rows: [
            [[`實質無風險利率`, `Real risk-free rate`], [`在沒有通脹和風險下，延遲消費的代價`, `Putting off spending, with no inflation and no risk`]],
            [[`通脹溢價`, `Inflation premium`], [`預期通脹令購買力下降`, `Expected inflation eroding purchasing power`]],
            [[`違約風險溢價`, `Default risk premium`], [`借款人可能無法按時還款`, `The chance the borrower fails to pay on time`]],
            [[`流動性溢價`, `Liquidity premium`], [`資產難以迅速以合理價格賣出`, `Difficulty selling quickly at a fair price`]],
            [[`到期溢價`, `Maturity premium`], [`年期越長，價格對利率變動越敏感`, `Longer-term debt being more sensitive to rate changes`]]
          ]
        }],
        ['p', `例如國庫券幾乎沒有違約和流動性風險，利率主要由實質利率和通脹溢價組成；一隻年期長、評級低、交投疏落的公司債券，則要加上各種溢價，利率因此高得多。`,
              `A treasury bill, for example, has almost no default or liquidity risk, so its rate is mostly the real rate plus an inflation premium. A long-dated, low-rated, thinly traded corporate bond adds every premium on top, so its rate is much higher.`],
        ['h3', `單利與複利`, `Simple and compound interest`],
        ['p', `單利（simple interest）只按本金計息；複利（compound interest）則連已賺取的利息也一併計息，即「利息再生利息」。時間越長，兩者的差距越大。`,
              `Simple interest is paid on the principal only; compound interest is also paid on interest already earned — interest on interest. The longer the period, the wider the gap between the two.`],
        ['ex', `例子：1,000 元存 10 年`, `Example: $1,000 for 10 years`,
              `年利率 5%。單利每年賺 50 元，10 年後共 1,500 元；複利則是 1,000 × 1.05<sup>10</sup> = 1,628.89 元。多出的 128.89 元，全部是利息再生的利息。`,
              `At 5% a year, simple interest earns $50 a year, giving $1,500 after 10 years; with compounding the sum grows to 1,000 × 1.05<sup>10</sup> = $1,628.89. The extra $128.89 is all interest earned on interest.`],
        ['p', `試試判斷以下每個情況，主要反映利率中的哪一個溢價。`, `For each situation below, decide which premium it mainly reflects.`],
        ['w', 'sort', {
          cats: [[`通脹溢價`, `Inflation premium`], [`違約風險溢價`, `Default risk premium`], [`流動性溢價`, `Liquidity premium`], [`到期溢價`, `Maturity premium`]],
          items: [
            { t: [`市場預期未來物價升幅加快，各種債券的孳息一同上升`, `Markets expect prices to rise faster, and yields on all bonds go up together`], c: 0, x: [`預期通脹上升，投資者要求更多補償。`, `Higher expected inflation means investors want more compensation.`] },
            { t: [`信貸評級較低的公司發債，要付比政府更高的利率`, `A lower-rated company pays more to borrow than the government`], c: 1, x: [`借款人越可能違約，利率越高。`, `The likelier a default, the higher the rate.`] },
            { t: [`一隻很少成交的公司債券，孳息比同評級的活躍債券高`, `A rarely traded corporate bond yields more than an actively traded bond with the same rating`], c: 2, x: [`難以轉售，投資者要求額外補償。`, `It is hard to sell, so investors want extra.`] },
            { t: [`30 年期政府債券的孳息通常高於 2 年期`, `A 30-year government bond usually yields more than a 2-year one`], c: 3, x: [`年期越長，利率風險越大。`, `Longer maturity means more interest rate risk.`] },
            { t: [`財務狀況轉差的企業要以高息才借到錢`, `A company in weakening financial health can only borrow at a high rate`], c: 1, x: [`違約機會上升，溢價亦上升。`, `A rising chance of default raises the premium.`] },
            { t: [`私人配售的債券難以轉售，投資者要求額外回報`, `Privately placed bonds are hard to resell, so investors want an extra return`], c: 2, x: [`缺乏二級市場就是流動性風險。`, `No secondary market means liquidity risk.`] }
          ]
        }],
        ['key', `今天的錢比將來的錢更有價值；利率補償時間、通脹和各種風險；複利令利息再生利息，時間越長效果越大。`,
                `Money today is worth more than money later; interest rates compensate for time, inflation and risks; compounding earns interest on interest, and the effect grows with time.`]
      ]
    },
    {
      id: 'l2',
      title: [`現值與終值`, `Present value and future value`],
      blocks: [
        ['p', `終值（future value, FV）是今天一筆錢在將來的價值；現值（present value, PV）是將來一筆錢在今天的價值。由現值計終值叫複利計算（compounding），由終值計現值叫折現（discounting）。`,
              `Future value (FV) is what a sum today will be worth later; present value (PV) is what a future sum is worth today. Going from present to future is compounding; going from future to present is discounting.`],
        ['f', [`FV = PV × (1 + r)<sup>n</sup>`, `FV = PV × (1 + r)<sup>n</sup>`], `r 是每期利率，n 是期數`, `r is the rate per period and n the number of periods`],
        ['f', [`PV = FV ÷ (1 + r)<sup>n</sup>`, `PV = FV ÷ (1 + r)<sup>n</sup>`], `折現是複利計算的反方向`, `Discounting is compounding in reverse`],
        ['ex', `例子：今天要存多少？`, `Example: how much to set aside today?`,
              `你想 8 年後有 50,000 元，年回報 5%。今天需要投入 50,000 ÷ 1.05<sup>8</sup> = 33,841.97 元。換句話說，按 5% 計，8 年後的 50,000 元今天只值約 33,842 元。`,
              `You want $50,000 in 8 years and can earn 5% a year. You need to invest 50,000 ÷ 1.05<sup>8</sup> = $33,841.97 today. Put another way, at 5% the $50,000 eight years away is worth about $33,842 now.`],
        ['h3', `複利頻率與實際年利率`, `Compounding frequency and the effective annual rate`],
        ['p', `銀行報出的年利率通常是名義利率（stated rate）。如果每年複利多於一次，例如每月一次，實際賺到的年回報會較高，稱為實際年利率（effective annual rate, EAR）。`,
              `The annual rate a bank quotes is usually a stated (nominal) rate. If interest compounds more than once a year — monthly, say — the return actually earned over a year is higher; this is the effective annual rate (EAR).`],
        ['f', [`EAR = (1 + r ÷ m)<sup>m</sup> − 1`, `EAR = (1 + r ÷ m)<sup>m</sup> − 1`], `m 是每年複利的次數`, `m is the number of compounding periods a year`],
        ['p', `年利率 6% 每月複利，EAR = (1 + 0.06 ÷ 12)<sup>12</sup> − 1 ≈ 6.168%。比較不同產品時，應該比較 EAR，而不是報價利率。`,
              `At 6% compounded monthly, EAR = (1 + 0.06 ÷ 12)<sup>12</sup> − 1 ≈ 6.168%. When comparing products, compare effective rates, not quoted rates.`],
        ['h3', `72 法則`, `The rule of 72`],
        ['p', `把 72 除以年回報率（以百分比表示），就可以粗略估算資金翻一倍所需的年數。年回報 6%，約 12 年翻一倍（準確答案是 11.9 年）；年回報 9%，約 8 年。`,
              `Divide 72 by the annual return in percent to estimate how many years money takes to double. At 6%, about 12 years (11.9 exactly); at 9%, about 8.`],
        ['p', `用下面的計算器比較複利和單利，並改變複利頻率，看看終值和實際年利率怎樣變化。`, `Use the calculator below to compare compound and simple interest, and change the compounding frequency to see how the future value and effective rate move.`],
        ['w', 'tvm', { pv: 10000, rate: 6, years: 10, m: 12 }],
        ['ca', `在免稅儲蓄帳戶（TFSA）內，投資收益和提款都毋須繳稅，複利效果不會被稅項削弱；在註冊退休儲蓄計劃（RRSP）內，稅項則遞延至提款時才繳交。`,
              `Inside a Tax-Free Savings Account (TFSA), investment income and withdrawals are tax-free, so taxes do not eat into compounding; inside a Registered Retirement Savings Plan (RRSP), tax is deferred until money is withdrawn.`],
        ['key', `FV = PV × (1 + r)<sup>n</sup>，PV = FV ÷ (1 + r)<sup>n</sup>；複利越頻密，實際年利率越高；72 法則可以快速估算翻倍時間。`,
                `FV = PV × (1 + r)<sup>n</sup> and PV = FV ÷ (1 + r)<sup>n</sup>; more frequent compounding raises the effective annual rate; the rule of 72 quickly estimates doubling time.`]
      ]
    },
    {
      id: 'l3',
      title: [`淨現值`, `Net present value`],
      blocks: [
        ['p', `一項投資通常有多筆不同時間的現金流：先付出，再分期收回。淨現值（net present value, NPV）把每一筆現金流按要求回報率折現，再加起來，包括今天的投入。`,
              `An investment usually has several cash flows at different times: money out first, money back later. Net present value (NPV) discounts each cash flow at the required return and adds them up, including today's outlay.`],
        ['f', [`NPV = CF<sub>0</sub> + CF<sub>1</sub> ÷ (1 + r) + CF<sub>2</sub> ÷ (1 + r)<sup>2</sup> + … + CF<sub>n</sub> ÷ (1 + r)<sup>n</sup>`, `NPV = CF<sub>0</sub> + CF<sub>1</sub> ÷ (1 + r) + CF<sub>2</sub> ÷ (1 + r)<sup>2</sup> + … + CF<sub>n</sub> ÷ (1 + r)<sup>n</sup>`], `CF₀ 是今天的現金流，投資時通常是負數`, `CF₀ is today's cash flow, usually negative for an investment`],
        ['h3', `NPV 規則`, `The NPV rule`],
        ['ul', [
          `NPV 大於零：投資的回報高於要求回報，會增加價值，應該接受。`,
          `NPV 小於零：回報低於要求回報，會減少價值，應該拒絕。`,
          `在互相排斥的項目之間選擇時，揀 NPV 最高的一個。`
        ], [
          `NPV above zero: the investment earns more than the required return and adds value, so accept it.`,
          `NPV below zero: it earns less than the required return and destroys value, so reject it.`,
          `When choosing between mutually exclusive projects, pick the one with the highest NPV.`
        ]],
        ['h3', `內部回報率`, `Internal rate of return`],
        ['p', `內部回報率（internal rate of return, IRR）是令 NPV 剛好等於零的折現率，可以理解為投資本身的年回報率。IRR 高於要求回報，就應該接受。`,
              `The internal rate of return (IRR) is the discount rate that makes NPV exactly zero — the investment's own annual return. If the IRR exceeds the required return, accept it.`],
        ['ex', `例子：一個 5 年項目`, `Example: a five-year project`,
              `今天投資 100,000 元，之後 5 年每年收回 30,000 元，要求回報 8%。各年現金流的現值合共 119,781.30 元，減去投資後 NPV = +19,781.30 元。IRR 約為 15.24%，高於 8%，兩個方法都說應該接受。`,
              `You invest $100,000 today and receive $30,000 a year for 5 years, with an 8% required return. The future cash flows are worth $119,781.30 today, so NPV = +$19,781.30. The IRR is about 15.24%, above 8%, so both methods say accept.`],
        ['p', `在下面的計算器修改現金流或折現率。圖中的曲線是淨現值曲線：折現率越高，NPV 越低；曲線與零線相交之處就是 IRR。`,
              `Change the cash flows or the discount rate below. The curve is the NPV profile: the higher the discount rate, the lower the NPV, and where the curve crosses zero is the IRR.`],
        ['w', 'npv', { rate: 8, cfs: [-100000, 30000, 30000, 30000, 30000, 30000] }],
        ['warn', `只把現金流簡單相加會高估價值：上例未折現的總和是 +50,000 元，但考慮時間價值後只有約 +19,781 元。此外，現金流正負號多次轉換時，IRR 可能有多個答案；比較規模不同的項目時，也應以 NPV 為準。`,
                 `Simply adding up cash flows overstates value: the example totals +$50,000 undiscounted but only about +$19,781 after the time value of money. Also, when cash flows change sign more than once there can be several IRRs, and when projects differ in size, NPV should decide.`],
        ['dev', `Excel 的 NPV 函數由第 1 期開始折現：第 0 期的投資要在函數之外另外加上，例如 =NPV(8%, B2:B6) + B1。這是試算表中很常見的錯誤。`,
                `Excel's NPV function starts discounting from period 1, so the period-0 investment must be added outside the function, as in =NPV(8%, B2:B6) + B1. This is a very common spreadsheet error.`],
        ['key', `NPV 把所有現金流折現後相加，大於零就增加價值；IRR 是令 NPV 等於零的折現率；兩者有衝突時以 NPV 為準。`,
                `NPV discounts and adds every cash flow, and a positive NPV adds value; the IRR is the rate that makes NPV zero; when the two disagree, follow NPV.`]
      ]
    },
    {
      id: 'l4',
      title: [`貨幣時間值的應用`, `Applications of the time value of money`],
      blocks: [
        ['p', `很多金融產品其實是一連串定期、定額的現金流，稱為年金（annuity）。按揭供款、退休儲蓄、債券的票息和退休金都屬於這一類。`,
              `Many financial products are a series of equal payments at regular intervals, called an annuity. Mortgage payments, retirement savings, bond coupons and pensions all fit this pattern.`],
        ['ul', [
          `<b>普通年金</b>（ordinary annuity）：每期期末付款，例如按揭供款。`,
          `<b>期初年金</b>（annuity due）：每期期初付款，例如租金。`,
          `<b>永續年金</b>（perpetuity）：永遠持續的定額付款，例如沒有到期日的優先股股息。`
        ], [
          `<b>Ordinary annuity</b>: payments at the end of each period, such as mortgage payments.`,
          `<b>Annuity due</b>: payments at the start of each period, such as rent.`,
          `<b>Perpetuity</b>: equal payments forever, such as dividends on a preferred share with no maturity.`
        ]],
        ['f', [`年金現值 = PMT × [1 − (1 + r)<sup>−n</sup>] ÷ r`, `PV of an annuity = PMT × [1 − (1 + r)<sup>−n</sup>] ÷ r`], `PMT 是每期付款`, `PMT is the payment each period`],
        ['f', [`年金終值 = PMT × [(1 + r)<sup>n</sup> − 1] ÷ r`, `FV of an annuity = PMT × [(1 + r)<sup>n</sup> − 1] ÷ r`], `期初年金的數值再乘以 (1 + r)`, `For an annuity due, multiply by (1 + r)`],
        ['f', [`永續年金現值 = PMT ÷ r`, `PV of a perpetuity = PMT ÷ r`], `例如每年 5 元、折現率 5%：100 元`, `For example, $5 a year at 5%: $100`],
        ['ex', `例子：每月儲 500 元退休`, `Example: saving $500 a month for retirement`,
              `每月月底存入 500 元，年回報 6%（每月 0.5%），30 年共存入 180,000 元。到期時的終值 = 500 × (1.005<sup>360</sup> − 1) ÷ 0.005 ≈ 502,258 元，超過一半來自複利。`,
              `Put in $500 at the end of every month for 30 years at 6% a year (0.5% a month): $180,000 in total. The future value is 500 × (1.005<sup>360</sup> − 1) ÷ 0.005 ≈ $502,258, more than half of it from compounding.`],
        ['h3', `按揭與貸款`, `Mortgages and loans`],
        ['p', `按揭是年金的反方向：銀行今天借出一筆錢（現值），借款人以定額供款分期償還。每期供款先支付該期利息，餘下的才用來減少本金，所以初期的供款大部分是利息。`,
              `A mortgage is an annuity in reverse: the lender advances a sum today (the present value) and the borrower repays it in equal instalments. Each payment first covers that period's interest, and only the rest reduces the principal, so early payments are mostly interest.`],
        ['w', 'loan', { principal: 500000, rate: 5, years: 25, ca: true }],
        ['ca', `加拿大的定息按揭一般以「每半年複利、不預先計算」（compounded semi-annually, not in advance）的方式報價，源自聯邦《利息法》（Interest Act）的要求。所以同樣報價 5%，加拿大按揭的實際成本比每月複利的貸款略低。`,
              `Canadian fixed-rate mortgages are normally quoted "compounded semi-annually, not in advance", a convention that comes from the federal Interest Act. So for the same 5% quote, a Canadian mortgage costs slightly less than a loan compounded monthly.`],
        ['ex', `比較：同一個 5% 報價`, `Comparison: the same 5% quote`,
              `借 500,000 元、攤還 25 年。每半年複利，每月供款約 2,908 元；每月複利，每月供款約 2,923 元。25 年下來，總利息相差約 4,500 元。`,
              `Borrow $500,000 over 25 years. With semi-annual compounding the monthly payment is about $2,908; with monthly compounding it is about $2,923. Over 25 years, total interest differs by about $4,500.`],
        ['key', `年金是定期、定額的現金流；按揭、退休儲蓄和債券都可以用年金公式計算；永續年金的現值是 PMT ÷ r。`,
                `An annuity is a series of equal, regular cash flows; mortgages, retirement savings and bonds can all be valued with annuity formulas; a perpetuity is worth PMT ÷ r.`]
      ]
    },
    {
      id: 'l5',
      title: [`描述統計`, `Descriptive statistics`],
      blocks: [
        ['p', `描述統計（descriptive statistics）用幾個數字概括一組數據，例如一隻基金過去十年的回報。母體（population）是我們關心的全部數據；樣本（sample）是從中抽取的一部分。由母體計算的數值稱為參數，由樣本計算的稱為統計量。`,
              `Descriptive statistics summarise a set of data — a fund's returns over ten years, say — with a few numbers. A population is all the data we care about; a sample is a subset drawn from it. Values computed from a population are parameters; those computed from a sample are statistics.`],
        ['h3', `集中趨勢的量度`, `Measures of central tendency`],
        ['tbl', {
          head: [[`量度`, `Measure`], [`怎樣計算`, `How it works`], [`特點`, `Notes`]],
          rows: [
            [[`算術平均數`, `Arithmetic mean`], [`所有數值相加，再除以個數`, `Add all values and divide by how many there are`], [`最常用，但容易受極端值影響`, `Most common, but pulled by extreme values`]],
            [[`中位數`, `Median`], [`把數值排序後位於中間的數`, `The middle value once sorted`], [`不受極端值影響`, `Not affected by extreme values`]],
            [[`眾數`, `Mode`], [`出現次數最多的數值`, `The value that occurs most often`], [`適合分類數據`, `Useful for categories`]],
            [[`加權平均數`, `Weighted mean`], [`每個數值乘以權重再相加`, `Each value times its weight, summed`], [`組合回報就是各資產回報的加權平均`, `A portfolio's return is the weighted mean of its assets' returns`]],
            [[`幾何平均數`, `Geometric mean`], [`(1 + R<sub>1</sub>) × … × (1 + R<sub>n</sub>) 開 n 次方再減 1`, `The nth root of (1 + R<sub>1</sub>) × … × (1 + R<sub>n</sub>), minus 1`], [`代表多期的複合年回報`, `The compound annual return over several periods`]]
          ]
        }],
        ['ex', `例子：升 50% 再跌 50%`, `Example: up 50%, then down 50%`,
              `100 元第一年升 50% 變成 150 元，第二年跌 50% 變成 75 元。算術平均回報是 0%，但你其實虧了 25 元。幾何平均回報 = √(1.5 × 0.5) − 1 ≈ −13.4%，才準確反映每年的複合回報。`,
              `$100 rises 50% to $150, then falls 50% to $75. The arithmetic mean return is 0%, yet you lost $25. The geometric mean, √(1.5 × 0.5) − 1 ≈ −13.4%, correctly shows the compound return per year.`],
        ['ex', `例子：加權平均`, `Example: a weighted mean`,
              `組合 60% 是股票、回報 10%；40% 是債券、回報 3%。組合回報 = 0.6 × 10% + 0.4 × 3% = 7.2%。`,
              `A portfolio is 60% shares returning 10% and 40% bonds returning 3%. Its return is 0.6 × 10% + 0.4 × 3% = 7.2%.`],
        ['p', `數據也可以用分佈來描述：把數值分組畫成直方圖，或者用百分位數表示，例如第 25 百分位數（第一四分位數）代表有四分之一的數值低於它。`,
              `Data can also be described by its distribution: grouped into a histogram, or summarised with percentiles. The 25th percentile (first quartile), for instance, is the value a quarter of the data falls below.`],
        ['p', `下面是某基金六年的年回報。試試把其中一年改成 −40%，看看平均數和中位數分別有甚麼變化。`, `Below are a fund's annual returns over six years. Change one of them to −40% and see how the mean and median react.`],
        ['w', 'stats', { unit: '%', sets: [{ n: [`某基金的年回報`, `A fund's annual returns`], d: [12, -5, 18, 7, -2, 10] }] }],
        ['key', `平均數、中位數和眾數描述數據的中心；複合回報要用幾何平均數；組合回報是加權平均數。`,
                `The mean, median and mode describe the centre of data; compound returns need the geometric mean; a portfolio's return is a weighted mean.`]
      ]
    },
    {
      id: 'l6',
      title: [`離散程度的量度`, `Measures of dispersion`],
      blocks: [
        ['p', `平均數相同的兩組數據，可以分散程度很不同。在投資中，回報的分散程度代表結果的不確定性，也就是風險。`,
              `Two sets of data with the same mean can be spread out very differently. In investing, the dispersion of returns represents how uncertain the outcome is — in other words, risk.`],
        ['tbl', {
          head: [[`量度`, `Measure`], [`怎樣計算`, `How it works`]],
          rows: [
            [[`全距`, `Range`], [`最大值減最小值；簡單，但只看兩個極端值`, `Maximum minus minimum; simple, but uses only the two extremes`]],
            [[`平均絕對偏差`, `Mean absolute deviation`], [`每個數值與平均數之差的絕對值的平均`, `The average absolute distance of each value from the mean`]],
            [[`方差`, `Variance`], [`與平均數之差的平方的平均；單位是原來單位的平方`, `The average squared distance from the mean; its unit is the original unit squared`]],
            [[`標準差`, `Standard deviation`], [`方差的平方根，與原數據同一單位，最常用的風險量度`, `The square root of the variance, in the original unit; the most common risk measure`]],
            [[`變異係數`, `Coefficient of variation`], [`標準差 ÷ 平均數，即每單位回報承擔多少風險`, `Standard deviation ÷ mean: risk per unit of return`]]
          ]
        }],
        ['f', [`樣本方差 s<sup>2</sup> = Σ(X − X̄)<sup>2</sup> ÷ (n − 1)`, `Sample variance s<sup>2</sup> = Σ(X − X̄)<sup>2</sup> ÷ (n − 1)`], `用樣本估計母體時除以 n − 1；計算母體方差則除以 N`, `Divide by n − 1 when a sample estimates a population; for a whole population, divide by N`],
        ['p', `回報的標準差也稱為波動率（volatility）。標準差越大，回報偏離平均數的幅度越大。`, `The standard deviation of returns is also called volatility. The larger it is, the further returns tend to stray from the mean.`],
        ['ex', `例子：平均回報一樣，風險卻不一樣`, `Example: same average, different risk`,
              `甲基金五年的回報是 6%、7%、8%、9%、10%；乙基金是 20%、−6%、14%、−4%、16%。兩者的平均回報都是 8%，但甲的標準差約 1.6%，乙約 12.1%。波動大的乙，幾何平均回報亦較低（約 7.45%，甲約 7.99%）——波動會拖低複合回報。`,
              `Fund A returned 6%, 7%, 8%, 9% and 10% over five years; Fund B returned 20%, −6%, 14%, −4% and 16%. Both average 8%, but A's standard deviation is about 1.6% and B's about 12.1%. The more volatile B also has a lower geometric mean (about 7.45% against 7.99%): volatility drags down compound returns.`],
        ['w', 'stats', { unit: '%', sets: [{ n: [`甲基金`, `Fund A`], d: [6, 7, 8, 9, 10] }, { n: [`乙基金`, `Fund B`], d: [20, -6, 14, -4, 16] }] }],
        ['p', `投資者往往更關心虧損的一面。下行偏差（downside deviation）只計算低於某個目標回報的偏離，是另一種常見的風險量度。`,
              `Investors often care more about losses. Downside deviation counts only shortfalls below a target return, and is another common risk measure.`],
        ['key', `離散程度代表風險；標準差（波動率）最常用；平均回報相同時，波動越大，複合回報越低。`,
                `Dispersion represents risk; standard deviation (volatility) is the most common measure; for the same average return, more volatility means a lower compound return.`]
      ]
    },
    {
      id: 'l7',
      title: [`常態分佈`, `The normal distribution`],
      blocks: [
        ['p', `常態分佈（normal distribution）是形狀像鐘的對稱分佈。它只需要兩個參數來描述：平均數決定中心位置，標準差決定闊窄。平均數、中位數和眾數三者相同。`,
              `The normal distribution is a symmetrical, bell-shaped distribution described by just two parameters: the mean sets its centre and the standard deviation its width. Its mean, median and mode are equal.`],
        ['h3', `68–95–99.7 法則`, `The 68–95–99.7 rule`],
        ['ul', [
          `約 68% 的結果落在平均數 ± 1 個標準差之內。`,
          `約 95% 落在 ± 2 個標準差之內。`,
          `約 99.7% 落在 ± 3 個標準差之內。`
        ], [
          `About 68% of outcomes fall within 1 standard deviation of the mean.`,
          `About 95% fall within 2 standard deviations.`,
          `About 99.7% fall within 3 standard deviations.`
        ]],
        ['f', [`z = (X − 平均數) ÷ 標準差`, `z = (X − mean) ÷ standard deviation`], `z 值表示 X 距離平均數多少個標準差`, `The z-score says how many standard deviations X is from the mean`],
        ['ex', `例子：股票組合的回報範圍`, `Example: the range of a share portfolio's returns`,
              `假設年回報平均 7%、標準差 15%，並服從常態分佈。大約三分之二的年份回報介乎 −8% 至 22%；約 95% 的年份介乎 −23% 至 37%。回報低於 0% 的 z 值是 −0.47，機率約 32%，即大約每三年就有一年虧損。`,
              `Suppose annual returns average 7% with a 15% standard deviation and are normally distributed. About two years in three, the return lands between −8% and 22%; about 95% of years, between −23% and 37%. A return below 0% has a z-score of −0.47 and a probability of about 32% — roughly one losing year in three.`],
        ['w', 'normal', { mean: 7, sd: 15, x: 0 }],
        ['h3', `現實中的回報並不完全常態`, `Real returns are not quite normal`],
        ['p', `實際的市場回報常常出現偏態（skewness），即一邊的尾部較長；以及肥尾（fat tails，峰度較高），即極端結果比常態分佈預期的多。例如 1987 年 10 月 19 日，道瓊斯工業平均指數一日下跌約 22.6%；若回報真的是常態分佈，這種跌幅幾乎不可能發生。`,
              `Actual market returns often show skewness — one tail longer than the other — and fat tails (high kurtosis), meaning extreme outcomes happen more often than a normal distribution predicts. On 19 October 1987, for example, the Dow Jones Industrial Average fell about 22.6% in a day, something a normal distribution would treat as all but impossible.`],
        ['warn', `用常態分佈估計風險很方便，但會低估極端虧損的機會。風險管理通常會同時做壓力測試和情境分析。`,
                 `The normal distribution is convenient for estimating risk, but it understates the chance of extreme losses. Risk managers usually add stress tests and scenario analysis.`],
        ['key', `常態分佈由平均數和標準差決定；68–95–99.7 法則估算結果的範圍；現實回報有肥尾，極端事件比模型預期的多。`,
                `A normal distribution is defined by its mean and standard deviation; the 68–95–99.7 rule gives the likely range of outcomes; real returns have fat tails, so extremes are more common than the model suggests.`]
      ]
    },
    {
      id: 'l8',
      title: [`相關性`, `Correlation`],
      blocks: [
        ['p', `相關性描述兩個變數是否一同變動。協方差（covariance）量度兩者一同變動的方向和程度，但數值受單位影響、難以比較；把協方差除以兩者標準差的乘積，就得到相關係數（correlation coefficient, ρ），介乎 −1 至 +1。`,
              `Correlation describes whether two variables move together. Covariance measures the direction and degree of their joint movement, but its size depends on units and is hard to compare; dividing it by the product of the two standard deviations gives the correlation coefficient (ρ), which runs from −1 to +1.`],
        ['f', [`ρ = Cov(X, Y) ÷ (σ<sub>X</sub> × σ<sub>Y</sub>)`, `ρ = Cov(X, Y) ÷ (σ<sub>X</sub> × σ<sub>Y</sub>)`]],
        ['tbl', {
          head: [[`相關係數`, `Correlation`], [`意思`, `Meaning`]],
          rows: [
            [[`+1`, `+1`], [`完全正相關：一個升，另一個按固定比例一同升`, `Perfect positive: when one rises, the other rises in fixed proportion`]],
            [[`0`, `0`], [`沒有線性關係`, `No linear relationship`]],
            [[`−1`, `−1`], [`完全負相關：一個升，另一個按固定比例下跌`, `Perfect negative: when one rises, the other falls in fixed proportion`]]
          ]
        }],
        ['warn', `相關不等於因果：兩個變數一同變動，可能只是受第三個因素影響，或者純屬巧合。此外，資產之間的相關性並不穩定，在金融危機時往往一同上升，分散投資的效果正好在最需要時減弱。`,
                 `Correlation is not causation: two variables may move together only because a third factor drives both, or by chance. Correlations between assets are also unstable and often rise together in a crisis, weakening diversification just when it is needed most.`],
        ['h3', `相關性與分散投資`, `Correlation and diversification`],
        ['f', [`σ<sub>p</sub><sup>2</sup> = w<sub>1</sub><sup>2</sup>σ<sub>1</sub><sup>2</sup> + w<sub>2</sub><sup>2</sup>σ<sub>2</sub><sup>2</sup> + 2w<sub>1</sub>w<sub>2</sub>ρσ<sub>1</sub>σ<sub>2</sub>`, `σ<sub>p</sub><sup>2</sup> = w<sub>1</sub><sup>2</sup>σ<sub>1</sub><sup>2</sup> + w<sub>2</sub><sup>2</sup>σ<sub>2</sub><sup>2</sup> + 2w<sub>1</sub>w<sub>2</sub>ρσ<sub>1</sub>σ<sub>2</sub>`], `兩項資產組合的方差；w 是比重`, `Variance of a two-asset portfolio; w are the weights`],
        ['p', `只要相關係數小於 +1，組合的標準差就會低於兩者標準差的加權平均，這就是分散投資的好處。用下面的計算器移動相關係數，看看組合風險和散佈圖怎樣變化。`,
              `As long as the correlation is below +1, the portfolio's standard deviation is lower than the weighted average of the two — the benefit of diversification. Move the correlation below and watch the portfolio risk and the scatter plot change.`],
        ['w', 'corr', { s1: 20, s2: 8, w: 60, rho: 0.2 }],
        ['ex', `例子：60/40 組合`, `Example: a 60/40 portfolio`,
              `股票標準差 20%、債券 8%，比重 60/40。如果相關係數是 +1，組合標準差是 15.2%；相關係數 0.2 時降至約 13.0%；相關係數 −1 時更降至 8.8%。回報不變，風險卻因相關性而改變。`,
              `Shares have a 20% standard deviation and bonds 8%, held 60/40. At a correlation of +1 the portfolio's standard deviation is 15.2%; at 0.2 it falls to about 13.0%; at −1 it drops to 8.8%. The expected return is the same; correlation alone changes the risk.`],
        ['key', `相關係數介乎 −1 至 +1；相關不等於因果；相關性越低，分散投資降低風險的效果越大。`,
                `Correlation runs from −1 to +1; correlation is not causation; the lower the correlation, the more diversification reduces risk.`]
      ]
    }
  ],
  quiz: [
    [`以下哪一項不是貨幣有時間價值的原因？`, `Which is not a reason money has time value?`,
      [[`今天的錢可以拿去投資`, `Money today can be invested`], [`將來的錢可能收不到`, `Future money may not arrive`], [`將來的錢面額較大`, `Future money has larger notes`]], 2,
      `原因是機會成本、通脹和不確定性；面額與此無關。`, `The reasons are opportunity cost, inflation and uncertainty; note sizes have nothing to do with it.`],
    [`1,000 元年利率 5% 複利 2 年，終值是多少？`, `$1,000 at 5% compounded for 2 years grows to…`,
      [[`1,100 元`, `$1,100`], [`1,102.50 元`, `$1,102.50`], [`1,050 元`, `$1,050`]], 1,
      `1,000 × 1.05<sup>2</sup> = 1,102.50 元；多出的 2.50 元是利息的利息。`, `1,000 × 1.05<sup>2</sup> = $1,102.50; the extra $2.50 is interest on interest.`],
    [`報價利率相同，哪一種複利頻率的實際年利率最高？`, `With the same quoted rate, which compounding gives the highest effective annual rate?`,
      [[`每年一次`, `Annual`], [`每季一次`, `Quarterly`], [`每月一次`, `Monthly`]], 2,
      `複利越頻密，利息越早開始再生利息，實際年利率越高。`, `The more often interest compounds, the sooner it earns interest itself, so the effective rate is higher.`],
    [`一個項目的 NPV 是正數，代表甚麼？`, `What does a positive NPV mean?`,
      [[`回報高於要求回報，應該接受`, `It earns more than the required return, so accept`], [`項目在任何情況下都一定不會虧損`, `The project cannot lose money in any scenario`], [`項目的 IRR 等於零，剛好收支平衡`, `The IRR is zero, so the project just breaks even`]], 0,
      `NPV 大於零代表投資的價值高於成本，按 NPV 規則應該接受。`, `A positive NPV means the investment is worth more than it costs, so the rule says accept.`],
    [`每年 5 元、永遠持續的付款，折現率 4%，現值是多少？`, `A payment of $5 a year forever, discounted at 4%, is worth…`,
      [[`20 元`, `$20`], [`125 元`, `$125`], [`500 元`, `$500`]], 1,
      `永續年金現值 = 5 ÷ 0.04 = 125 元。`, `PV of a perpetuity = 5 ÷ 0.04 = $125.`],
    [`投資第一年升 50%、第二年跌 50%，哪一個數字最準確反映每年的複合回報？`, `An investment rises 50% then falls 50%. Which figure best shows its compound return per year?`,
      [[`算術平均數 0%`, `The arithmetic mean, 0%`], [`中位數`, `The median`], [`幾何平均數約 −13.4%`, `The geometric mean, about −13.4%`]], 2,
      `100 元最後剩 75 元；只有幾何平均數反映這個複合結果。`, `$100 ends at $75; only the geometric mean reflects that compound result.`],
    [`回報平均 7%、標準差 15%，並服從常態分佈。約 95% 的年份回報落在哪個範圍？`, `Returns average 7% with a 15% standard deviation and are normal. About 95% of years fall in…`,
      [[`−23% 至 37%`, `−23% to 37%`], [`−8% 至 22%`, `−8% to 22%`], [`0% 至 14%`, `0% to 14%`]], 0,
      `平均數 ± 2 個標準差：7% ± 30%。`, `The mean ± 2 standard deviations: 7% ± 30%.`],
    [`兩項資產的相關係數是 +1，把它們組合起來會怎樣？`, `Two assets have a correlation of +1. What happens when you combine them?`,
      [[`風險完全消失，組合變得無風險`, `Risk disappears, so the portfolio is risk-free`], [`沒有分散效果，風險是加權平均`, `No diversification: risk is the weighted average`], [`組合風險高於兩者中較高的一個`, `Portfolio risk exceeds the higher of the two`]], 1,
      `相關係數為 +1 時，兩者完全同步，分散投資不能降低風險。`, `At +1 the two move in lockstep, so diversifying cannot reduce risk.`]
  ],
  terms: [
    [`貨幣的時間價值`, `Time value of money`, `今天的錢比將來同等金額的錢更有價值。`, `The idea that money today is worth more than the same sum later.`],
    [`折現率`, `Discount rate`, `把將來現金流換算成現值所用的利率。`, `The rate used to convert future cash flows into present value.`],
    [`複利`, `Compound interest`, `連同已賺取的利息一併計息。`, `Interest earned on both principal and past interest.`],
    [`終值`, `Future value (FV)`, `一筆錢在將來某個時間的價值。`, `What a sum will be worth at a future date.`],
    [`現值`, `Present value (PV)`, `將來一筆錢在今天的價值。`, `What a future sum is worth today.`],
    [`實際年利率`, `Effective annual rate (EAR)`, `考慮複利頻率後，一年實際賺得的回報率。`, `The return actually earned in a year after compounding.`],
    [`淨現值`, `Net present value (NPV)`, `所有現金流折現後的總和，包括初始投資。`, `The sum of all discounted cash flows, including the initial outlay.`],
    [`內部回報率`, `Internal rate of return (IRR)`, `令淨現值等於零的折現率。`, `The discount rate that makes NPV zero.`],
    [`年金`, `Annuity`, `一連串定期、定額的現金流。`, `A series of equal cash flows at regular intervals.`],
    [`永續年金`, `Perpetuity`, `永遠持續的定額現金流。`, `Equal cash flows that continue forever.`],
    [`算術平均數`, `Arithmetic mean`, `所有數值之和除以個數。`, `The sum of the values divided by how many there are.`],
    [`中位數`, `Median`, `數值排序後位於中間的數。`, `The middle value of sorted data.`],
    [`幾何平均數`, `Geometric mean`, `多期回報的複合平均。`, `The compound average of returns over several periods.`],
    [`方差`, `Variance`, `數值與平均數之差的平方的平均。`, `The average squared distance of values from the mean.`],
    [`標準差`, `Standard deviation`, `方差的平方根；回報的標準差即波動率。`, `The square root of variance; for returns, the volatility.`],
    [`常態分佈`, `Normal distribution`, `由平均數和標準差決定的對稱鐘形分佈。`, `A symmetrical bell-shaped distribution set by its mean and standard deviation.`],
    [`z 值`, `z-score`, `一個數值距離平均數多少個標準差。`, `How many standard deviations a value is from the mean.`],
    [`肥尾`, `Fat tails`, `極端結果比常態分佈預期的更常出現。`, `Extreme outcomes occurring more often than a normal distribution predicts.`],
    [`相關係數`, `Correlation coefficient`, `介乎 −1 至 +1，量度兩個變數一同變動的程度。`, `A measure from −1 to +1 of how closely two variables move together.`]
  ]
});
