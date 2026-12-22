/* CFA Level I · Corporate Finance · LM5 — Capital Investments and Capital Allocation (original content) */
IF.addModule({
  id: 'cf5',
  intro: [
    `資本投資（capital investments）是預期在多於一年內帶來回報的長期投資，例如興建廠房、購置設備或開發新產品。資本配置（capital allocation）是公司決定把資金投到哪些項目的過程。本單元介紹資本投資的種類和分配過程，以淨現值和內部回報率評估項目，以投入資本回報率量度公司整體的資本運用，最後討論資本配置的原則、常見錯誤和實物期權。`,
    `Capital investments are long-term investments expected to pay off over more than a year, such as building a plant, buying equipment or developing a product. Capital allocation is the process by which a company decides which projects get its money. This module covers the types of capital investment and the allocation process, evaluates projects with net present value and internal rate of return, measures the company's overall use of capital with return on invested capital, and closes with the principles, common mistakes and real options in capital allocation.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`資本投資的種類和分配過程`, `Types of capital investment and the allocation process`],
      blocks: [
        ['tbl', {
          head: [[`種類`, `Type`], [`例子`, `Examples`], [`分析的重點`, `Focus of analysis`]],
          rows: [
            [[`維持業務的項目`, `Going-concern projects`], [`更換老化的機器、維修以保持現有業務運作`, `Replacing worn-out machines; maintenance to keep the current business running`], [`通常必須進行，決定較簡單`, `Usually necessary and simple to decide`]],
            [[`監管或合規項目`, `Regulatory or compliance projects`], [`安裝減排設備、符合新的安全標準`, `Installing emission controls; meeting new safety standards`], [`往往沒有收入，但不做可能要停業或被罰款`, `Often earn nothing, but skipping them can mean fines or closure`]],
            [[`擴充項目`, `Expansion projects`], [`增加產能、開設新店、進入新市場`, `Adding capacity, opening stores, entering new markets`], [`現金流較不確定，需要詳細預測和分析`, `Cash flows are less certain and need detailed forecasts`]],
            [[`其他項目`, `Other projects`], [`開發新技術、高風險的研究、管理層的個人喜好項目`, `New technology, high-risk research, managers' pet projects`], [`風險高、難以預測，要小心分析`, `Risky and hard to forecast; analyse with care`]]
          ]
        }],
        ['p', `資本配置通常分為四個步驟：`, `Capital allocation usually runs in four steps:`],
        ['ol', [`<b>構思</b>：從管理層、各部門、員工甚至客戶收集投資建議。好的構思是創造價值最重要的來源。`,
                `<b>分析</b>：預測每個項目的現金流，以淨現值等方法評估。`,
                `<b>規劃和排序</b>：按公司的策略、資金和人手限制，決定先做哪些項目，以及項目之間的互相影響。`,
                `<b>監察和事後審查</b>（post-audit）：比較實際結果和預測，找出偏差的原因，改善將來的預測和決策，也令提出建議的人更負責任。`],
               [`<b>Idea generation</b>: gathering proposals from management, divisions, staff and even customers. Good ideas are the most important source of value.`,
                `<b>Investment analysis</b>: forecasting each project's cash flows and evaluating them with methods such as net present value.`,
                `<b>Planning and prioritising</b>: deciding which projects come first given the company's strategy, money and people, and how projects affect each other.`,
                `<b>Monitoring and post-audit</b>: comparing results with forecasts and finding the reasons for any gaps, which improves later forecasts and decisions and makes proposers more accountable.`]],
        ['p', `項目之間的關係會影響決定。獨立項目（independent projects）可以各自決定；互斥項目（mutually exclusive projects）只能選一個，例如同一塊地只能建一種設施。公司如果資金有限而不能做所有值得做的項目，就面對資本配給（capital rationing）。`,
              `How projects relate affects the decision. Independent projects can be judged on their own; with mutually exclusive projects only one can go ahead, such as two uses for the same site. If limited funds stop a company from doing every worthwhile project, it faces capital rationing.`],
        ['key', `資本投資分為維持業務、監管合規、擴充和其他項目。資本配置包括構思、分析、規劃排序和事後審查四步；要分清獨立項目和互斥項目。`,
                `Capital investments are going-concern, regulatory, expansion and other projects. Allocation runs through idea generation, analysis, planning and post-audit, and must tell independent projects from mutually exclusive ones.`]
      ]
    },
    {
      id: 'l2',
      title: [`淨現值和內部回報率`, `Net present value and internal rate of return`],
      blocks: [
        ['f', `NPV = Σ CF<sub>t</sub> ÷ (1 + r)<sup>t</sup> − 初始投資`, `淨現值`, `Net present value`],
        ['p', `淨現值（net present value，NPV）以項目要求的回報率（通常是公司的資本成本，按項目的風險調整）把所有預期現金流折現，再減去初始投資。NPV 大於零，代表項目的回報高於要求，會增加公司價值，應該接受；NPV 小於零則應該拒絕。`,
              `Net present value (NPV) discounts every expected cash flow at the project's required return, usually the company's cost of capital adjusted for the project's risk, and subtracts the initial investment. A positive NPV means the project earns more than required and adds value, so accept it; a negative NPV means reject it.`],
        ['p', `內部回報率（internal rate of return，IRR）是令 NPV 等於零的折現率。IRR 高於要求的回報率就接受，低於就拒絕。對一個獨立、現金流先負後正的項目，NPV 和 IRR 會得出相同的結論。`,
              `The internal rate of return (IRR) is the discount rate that makes NPV zero. Accept if the IRR is above the required return, reject if below. For an independent project whose cash flows turn from negative to positive, NPV and IRR give the same answer.`],
        ['ex', `例子：一個四年項目`, `Example: a four-year project`,
              `項目今天投資 1,000，之後四年的現金流是 300、400、500 和 200，要求的回報率 10%。NPV = 300 ÷ 1.1 + 400 ÷ 1.1² + 500 ÷ 1.1³ + 200 ÷ 1.1⁴ − 1,000 = 115.57，IRR 約 15.32%。兩個方法都顯示應該接受。你可以在下面的計算器修改現金流和回報率。`,
              `A project costs 1,000 today and returns 300, 400, 500 and 200 over four years, with a required return of 10%. NPV = 300 ÷ 1.1 + 400 ÷ 1.1² + 500 ÷ 1.1³ + 200 ÷ 1.1⁴ − 1,000 = 115.57, and the IRR is about 15.32%. Both say accept. Change the cash flows and the rate in the calculator below.`],
        ['w', 'npv', { rate: 10, cfs: [-1000, 300, 400, 500, 200] }],
        ['h3', `NPV 和 IRR 的衝突`, `When NPV and IRR disagree`],
        ['p', `比較互斥項目時，兩個方法可能給出不同的排序，原因通常是項目的規模不同，或者現金流的時間分佈不同。IRR 隱含假設中期現金流可以按 IRR 再投資，NPV 則假設按要求的回報率再投資，後者較合理。所以兩者衝突時，應該以 NPV 為準，因為 NPV 直接量度項目為股東增加多少價值。`,
              `With mutually exclusive projects, the two methods can rank them differently, usually because the projects differ in size or in the timing of their cash flows. IRR implicitly assumes interim cash flows are reinvested at the IRR, while NPV assumes reinvestment at the required return, which is more realistic. So when they conflict, go with NPV, since it measures directly how much value a project adds for shareholders.`],
        ['ex', `例子：時間分佈不同的兩個項目`, `Example: two projects with different timing`,
              `項目 A 今天投資 1,000，一年後收回 1,250；項目 B 同樣投資 1,000，三年後收回 1,600。要求的回報率 10%。A 的 IRR = 25%，NPV = 136.36；B 的 IRR = 16.96%，NPV = 202.10。IRR 偏好 A，NPV 偏好 B。兩個項目的 NPV 在折現率約 13.14% 時相等（交叉點）：要求的回報率低於這個水平時 B 較好，高於時 A 較好。在 10% 下應選 B。`,
              `Project A costs 1,000 today and returns 1,250 in a year; project B also costs 1,000 and returns 1,600 in three years. The required return is 10%. A's IRR is 25% with an NPV of 136.36; B's IRR is 16.96% with an NPV of 202.10. IRR favours A and NPV favours B. The two NPVs are equal at a discount rate of about 13.14% (the crossover rate): below it B is better, above it A is. At 10%, choose B.`],
        ['warn', `只看 IRR。IRR 是一個百分比，不反映項目的規模：一個投資 10 元、IRR 100% 的項目，創造的價值遠少於一個投資 100 萬、IRR 15% 的項目。現金流多次轉換正負號的項目，還可能有多個 IRR 或者沒有 IRR。`,
                 `Looking only at IRR. IRR is a percentage and ignores size: a $10 project with a 100% IRR creates far less value than a $1 million project with a 15% IRR. A project whose cash flows change sign more than once can also have several IRRs or none.`],
        ['key', `NPV 大於零就接受；IRR 高於要求的回報率就接受。比較互斥項目而兩者衝突時，以 NPV 為準。`,
                `Accept if NPV is positive; accept if the IRR exceeds the required return. When the two conflict on mutually exclusive projects, follow NPV.`]
      ]
    },
    {
      id: 'l3',
      title: [`投入資本回報率`, `Return on invested capital`],
      blocks: [
        ['p', `NPV 評估個別項目；要評估公司整體運用資本的成效，可以看投入資本回報率（return on invested capital，ROIC）。ROIC 以稅後營業利潤除以債權人和股東投入的資本，量度每一元投入資本產生多少稅後營業利潤。`,
              `NPV evaluates single projects; to judge how well the whole company uses its capital, look at return on invested capital (ROIC). ROIC divides after-tax operating profit by the capital provided by lenders and shareholders, showing how much after-tax operating profit each dollar of invested capital produces.`],
        ['f', `ROIC = 稅後營業利潤 ÷ 平均投入資本 = EBIT × (1 − t) ÷ 平均投入資本`, `投入資本回報率`, `Return on invested capital`],
        ['p', `投入資本通常以債務和股本的帳面值計算（也可以從資產減去不計息的負債得出）。ROIC 要和資本成本比較：ROIC 高於資本成本，代表公司在創造價值；低於資本成本，則公司即使有盈利，也在毀滅價值。兩者的差距乘以投入資本，就是經濟利潤（economic profit）。`,
              `Invested capital is usually the book value of debt and equity (or, equivalently, assets less non-interest-bearing liabilities). Compare ROIC with the cost of capital: above it, the company is creating value; below it, the company destroys value even if it reports a profit. The gap times invested capital is economic profit.`],
        ['w', 'roic', { ebit: 150, t: 25, ic0: 900, ic1: 1100, wacc: 9 }],
        ['warn', `把 ROIC 當作完美的指標。ROIC 以帳面值計算，會受會計方法影響，例如研發開支通常即時列作費用，令投入資本被低估、ROIC 被高估；收購產生的商譽則會推高投入資本。比較不同公司時要留意這些差異。`,
                 `Treating ROIC as perfect. ROIC uses book values and is affected by accounting choices: research spending is usually expensed at once, understating invested capital and overstating ROIC, while goodwill from acquisitions inflates invested capital. Watch for these differences when comparing companies.`],
        ['key', `ROIC = 稅後營業利潤 ÷ 平均投入資本。ROIC 高於資本成本才是在創造價值；兩者的差距乘以投入資本就是經濟利潤。`,
                `ROIC = after-tax operating profit ÷ average invested capital. Only an ROIC above the cost of capital creates value; the gap times invested capital is economic profit.`]
      ]
    },
    {
      id: 'l4',
      title: [`原則、常見錯誤和實物期權`, `Principles, common mistakes and real options`],
      blocks: [
        ['h3', `資本配置的原則`, `Principles of capital allocation`],
        ['ul', [`<b>以現金流為基礎</b>，而不是會計利潤；折舊本身不是現金流，但會影響稅款。`,
                `<b>考慮現金流的時間</b>：越早收到的現金越有價值。`,
                `<b>只計算增量現金流</b>（incremental cash flows）：即因為做這個項目而改變的現金流。`,
                `<b>計入機會成本</b>：例如項目要用公司已擁有的土地，土地本可以出售或出租的價值就是成本。`,
                `<b>不計沉沒成本</b>（sunk costs）：已經花掉、無論做不做項目都收不回的錢，例如已完成的市場研究。`,
                `<b>以稅後計算</b>，並考慮外部效應（externalities），例如新產品搶走公司現有產品的銷售（蠶食效應，cannibalization）。`,
                `<b>融資成本反映在折現率</b>，而不是從現金流中扣除利息，否則會重複計算。`],
               [`<b>Base decisions on cash flows</b>, not accounting profit; depreciation itself is not a cash flow but it affects taxes.`,
                `<b>Account for timing</b>: cash received sooner is worth more.`,
                `<b>Use only incremental cash flows</b>: the cash flows that change because the project goes ahead.`,
                `<b>Include opportunity costs</b>: if a project uses land the company already owns, what the land could fetch if sold or rented is a cost.`,
                `<b>Ignore sunk costs</b>: money already spent that is gone whether or not the project proceeds, such as market research already done.`,
                `<b>Work after tax</b> and include externalities, such as a new product taking sales from existing ones (cannibalisation).`,
                `<b>Reflect financing costs in the discount rate</b>, not by subtracting interest from cash flows, which would count them twice.`]],
        ['h3', `常見錯誤`, `Common mistakes`],
        ['ul', [`<b>投資文化不良</b>：按管理層的個人喜好批出項目，或者事後不審查結果。`,
                `<b>以每股盈利、淨利潤或股本回報率作準則</b>：這些短期會計指標可能令管理層拒絕長期而言創造價值的項目。`,
                `<b>只看 IRR</b>，忽略規模和再投資假設。`,
                `<b>預算慣性</b>：每年只按上一年的預算加減，而不是重新評估。`,
                `<b>未有考慮其他方案</b>：只比較「做」和「不做」，沒有考慮其他做法或實物期權。`,
                `<b>處理風險不當</b>：所有項目都用同一個折現率，令高風險項目看來太吸引。`],
               [`<b>A poor investment culture</b>: approving managers' pet projects, or never reviewing results afterwards.`,
                `<b>Using EPS, net income or return on equity as the test</b>: these short-run accounting measures can make managers reject projects that create value over time.`,
                `<b>Relying on IRR alone</b>, ignoring size and the reinvestment assumption.`,
                `<b>Budget inertia</b>: nudging last year's budget up or down instead of reassessing.`,
                `<b>Not considering alternatives</b>: comparing only "do it" with "don't", without other designs or real options.`,
                `<b>Mishandling risk</b>: using one discount rate for every project, which makes risky ones look too attractive.`]],
        ['h3', `實物期權`, `Real options`],
        ['p', `實物期權（real options）是管理層在項目開始後，按情況改變決定的權利，而沒有責任一定要行使。常見的種類有：`, `Real options are management's right, but not the obligation, to change course after a project starts. Common kinds:`],
        ['tbl', {
          head: [[`種類`, `Kind`], [`例子`, `Example`]],
          rows: [
            [[`時機期權`, `Timing option`], [`延遲投資，等待市場情況更清楚`, `Delaying an investment until conditions are clearer`]],
            [[`放棄期權`, `Abandonment option`], [`如果項目表現差，可以停止並出售資產`, `Stopping a failing project and selling its assets`]],
            [[`擴充期權`, `Expansion option`], [`如果需求強勁，可以加建產能`, `Adding capacity if demand is strong`]],
            [[`彈性期權`, `Flexibility option`], [`調整價格，或者轉用其他原料或產品`, `Adjusting prices, or switching inputs or outputs`]],
            [[`基本期權`, `Fundamental option`], [`項目本身的回報取決於某個價格，例如是否開採一個金礦取決於金價`, `The project's payoff depends on a price, such as whether to work a gold mine given the gold price`]]
          ]
        }],
        ['p', `項目的總價值 = 不計期權的 NPV + 期權的價值。一個傳統 NPV 為負數的項目，加上實物期權後可能變得值得做。下面的計算器以兩種情境計算放棄期權的價值：如果第一年後情況差，公司可以放棄項目並收回殘值。`,
              `A project's total value = NPV without options + the value of the options. A project with a negative standard NPV may become worthwhile once real options are counted. The calculator below values an abandonment option with two scenarios: if things go badly after year one, the company can drop the project and recover its salvage value.`],
        ['w', 'ropt', { i0: 100, p: 50, good: 160, bad: 60, sal: 80, r: 10 }],
        ['key', `資本配置要以稅後增量現金流為基礎，計入機會成本和外部效應，不計沉沒成本，融資成本放在折現率。常見錯誤包括只看會計指標或 IRR、預算慣性和不當處理風險。實物期權增加項目的價值。`,
                `Capital allocation uses after-tax incremental cash flows, includes opportunity costs and externalities, ignores sunk costs and puts financing costs in the discount rate. Common mistakes include relying on accounting measures or IRR, budget inertia and mishandling risk. Real options add value to a project.`]
      ]
    }
  ],
  quiz: [
    [`安裝新的減排設備以符合法例，屬於哪一類資本投資？`, `Installing new emission controls to meet the law is which type of capital investment?`,
      [[`擴充項目`, `An expansion project`], [`監管或合規項目`, `A regulatory or compliance project`], [`維持業務的項目`, `A going-concern project`]], 1,
      `這類項目往往沒有收入，但不做可能被罰款或停業。`, `It may earn nothing, but skipping it risks fines or closure.`],
    [`項目今天投資 500，之後三年每年收回 200，要求的回報率 8%。NPV 約是多少？`, `A project costs 500 today and returns 200 a year for three years at a required return of 8%. What is the NPV?`,
      [[`15.42`, `15.42`], [`100.00`, `100.00`], [`−15.42`, `−15.42`]], 0,
      `200 × [1 − 1.08⁻³] ÷ 0.08 − 500 = 515.42 − 500 = 15.42。`, `200 × [1 − 1.08⁻³] ÷ 0.08 − 500 = 515.42 − 500 = 15.42.`],
    [`兩個互斥項目的 NPV 和 IRR 排序不同，應該怎樣決定？`, `Two mutually exclusive projects rank differently on NPV and IRR. What should decide?`,
      [[`選擇 IRR 較高的項目`, `Choose the higher IRR`], [`選擇回本期較短的項目`, `Choose the faster payback`], [`選擇 NPV 較高的項目`, `Choose the higher NPV`]], 2,
      `NPV 直接量度項目為股東增加的價值。`, `NPV measures directly the value added for shareholders.`],
    [`IRR 的定義是甚麼？`, `How is IRR defined?`,
      [[`令 NPV 等於零的折現率`, `The discount rate that makes NPV zero`], [`公司的加權平均資本成本`, `The firm's weighted average cost of capital`], [`項目每年的會計利潤率`, `The project's annual accounting return`]], 0,
      `IRR 高於要求的回報率就接受。`, `Accept if it exceeds the required return.`],
    [`EBIT 200、稅率 25%、平均投入資本 1,250。ROIC 是多少？`, `EBIT is 200, the tax rate 25% and average invested capital 1,250. What is ROIC?`,
      [[`16.0%`, `16.0%`], [`12.0%`, `12.0%`], [`9.0%`, `9.0%`]], 1,
      `200 × 0.75 ÷ 1,250 = 12%。`, `200 × 0.75 ÷ 1,250 = 12%.`],
    [`公司去年花了 50 萬做市場研究。評估新產品時應怎樣處理這筆錢？`, `A firm spent $500,000 on market research last year. How should it be treated when evaluating the new product?`,
      [[`計入初始投資`, `Add it to the initial outlay`], [`分攤到每年的現金流`, `Spread it over the yearly cash flows`], [`不計算，因為是沉沒成本`, `Ignore it, as it is a sunk cost`]], 2,
      `無論是否推出產品，這筆錢都收不回。`, `It is gone whether or not the product launches.`],
    [`評估項目時，為何不應從現金流中扣除利息開支？`, `Why should interest not be subtracted from a project's cash flows?`,
      [[`融資成本已反映在折現率中`, `Financing costs are already in the discount rate`], [`利息開支不能在計稅時扣除`, `Interest expense is not tax-deductible at all`], [`利息開支屬於項目的沉沒成本`, `Interest paid is a sunk cost of the project`]], 0,
      `兩邊都計會重複計算融資成本。`, `Counting it in both places would double-count it.`],
    [`一個項目不計期權的 NPV 是 −5，放棄期權的價值是 12。應怎樣決定？`, `A project's NPV without options is −5 and its abandonment option is worth 12. What should the firm do?`,
      [[`拒絕，因為傳統 NPV 為負`, `Reject, as the standard NPV is negative`], [`接受，因為總價值為 7`, `Accept, as the total value is 7`], [`接受，因為總價值為 17`, `Accept, as the total value is 17`]], 1,
      `總價值 = −5 + 12 = 7，大於零。`, `Total value = −5 + 12 = 7, above zero.`]
  ],
  terms: [
    [`資本投資`, `Capital investment`, `預期在多於一年內帶來回報的長期投資。`, `A long-term investment expected to pay off over more than a year.`],
    [`資本配置`, `Capital allocation`, `公司決定把資金投到哪些項目的過程。`, `The process of deciding which projects get a company's money.`],
    [`事後審查`, `Post-audit`, `比較項目的實際結果和預測。`, `Comparing a project's actual results with its forecasts.`],
    [`互斥項目`, `Mutually exclusive projects`, `只能選擇其中一個的項目。`, `Projects of which only one can be chosen.`],
    [`資本配給`, `Capital rationing`, `資金有限，不能做所有值得做的項目。`, `Limited funds preventing every worthwhile project.`],
    [`淨現值`, `Net present value (NPV)`, `未來現金流的現值減去初始投資。`, `The present value of future cash flows minus the initial investment.`],
    [`內部回報率`, `Internal rate of return (IRR)`, `令 NPV 等於零的折現率。`, `The discount rate that makes NPV zero.`],
    [`交叉點`, `Crossover rate`, `兩個項目的 NPV 相等時的折現率。`, `The discount rate at which two projects' NPVs are equal.`],
    [`投入資本回報率`, `Return on invested capital (ROIC)`, `稅後營業利潤除以平均投入資本。`, `After-tax operating profit divided by average invested capital.`],
    [`經濟利潤`, `Economic profit`, `(ROIC − 資本成本) × 投入資本。`, `(ROIC − cost of capital) × invested capital.`],
    [`增量現金流`, `Incremental cash flows`, `因為進行項目而改變的現金流。`, `Cash flows that change because a project goes ahead.`],
    [`機會成本`, `Opportunity cost`, `資源用於其他最佳用途可得到的價值。`, `The value a resource would earn in its best other use.`],
    [`沉沒成本`, `Sunk cost`, `已經花掉、無論怎樣決定都收不回的成本。`, `A cost already incurred that no decision can recover.`],
    [`蠶食效應`, `Cannibalization`, `新產品搶走公司現有產品的銷售。`, `A new product taking sales from a company's existing ones.`],
    [`外部效應`, `Externalities`, `項目對公司其他部分或社會的影響。`, `A project's effects on other parts of the firm or on society.`],
    [`實物期權`, `Real options`, `管理層按情況改變項目決定的權利。`, `Management's right to change a project's course as things unfold.`],
    [`放棄期權`, `Abandonment option`, `項目表現差時可以停止並收回殘值的權利。`, `The right to stop a failing project and recover salvage value.`]
  ]
});
