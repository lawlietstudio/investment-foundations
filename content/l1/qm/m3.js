/* CFA Level I · Quantitative Methods · LM3 — Benchmarking Returns (original content) */
IF.addModule({
  id: 'qm3',
  intro: [
    `要判斷投資表現好不好，需要合適的量度方法和比較對象。本單元比較資金加權回報和時間加權回報：前者反映投資者自己的現金流時機，後者排除這個影響，適合評估基金經理。然後看市場指數怎樣建構：不同的權重方法會令同一組股票得出不同的指數回報。`,
    `Judging performance needs the right measure and the right yardstick. This module compares the money-weighted return, which reflects the timing of the investor's own cash flows, with the time-weighted return, which strips that out and suits judging a manager. It then looks at how market indexes are built: different weighting methods give the same stocks different index returns.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`資金加權回報`, `The money-weighted return`],
      blocks: [
        ['p', `資金加權回報（money-weighted return，MWR）就是投資者所有現金流的內部回報率（internal rate of return，IRR）：令投入的資金、提取的資金和期末價值的淨現值等於零的貼現率。投入記作負數，收回（包括期末價值）記作正數。`,
              `The money-weighted return (MWR) is the internal rate of return (IRR) on all the investor's cash flows: the discount rate that makes the net present value of money put in, money taken out and the ending value equal zero. Money put in counts as negative; money received, including the ending value, as positive.`],
        ['f', `CF₀ + CF₁ ÷ (1 + MWR) + CF₂ ÷ (1 + MWR)² + … + CF_T ÷ (1 + MWR)^T = 0`, `資金加權回報：令淨現值等於零的貼現率`, `Money-weighted return: the rate that sets the NPV to zero`],
        ['ex', `例子：兩年內加倉一次`, `Example: adding to a position once in two years`,
              `第 0 年以每股 50 元買入 100 股（−5,000 元）。第 1 年股價 55 元，收到每股 1 元股息（+100 元），再以 55 元加買 100 股（−5,500 元），淨現金流 −5,400 元。第 2 年收到 200 股的股息 200 元，並以每股 52 元全部賣出（10,400 元），現金流 +10,600 元。解 −5,000 − 5,400 ÷ (1 + r) + 10,600 ÷ (1 + r)² = 0，得 MWR ≈ 1.29% 一年。`,
              `In year 0 you buy 100 shares at $50 (−$5,000). In year 1 the price is $55, you receive a $1 dividend a share (+$100) and buy 100 more at $55 (−$5,500): a net flow of −$5,400. In year 2 you receive $200 of dividends on 200 shares and sell them all at $52 ($10,400): a flow of +$10,600. Solving −5,000 − 5,400 ÷ (1 + r) + 10,600 ÷ (1 + r)² = 0 gives an MWR of about 1.29% a year.`],
        ['w', 'npv', { rate: 5, cfs: [-5000, -5400, 10600] }],
        ['p', `計算器中的內部回報率就是資金加權回報。資金加權回報反映投資者自己決定的投入時機和金額：在表現好的期間之前加碼，資金加權回報就會較高；在表現差的期間之前加碼，就會較低。所以它適合衡量投資者本身的實際經驗，或者衡量控制現金流時機的經理，例如私募股權基金決定何時向投資者催繳資本。`,
              `The calculator's IRR is the money-weighted return. It reflects the timing and size of flows the investor chose: adding money before a strong period raises it, and adding before a weak period lowers it. That makes it the right measure of the investor's own experience, or of a manager who controls the timing of flows, such as a private equity fund deciding when to call capital from investors.`],
        ['key', `資金加權回報 = 投資者現金流的內部回報率；投入的時機和金額都會影響它。`,
                `Money-weighted return = the IRR of the investor's cash flows; both the timing and the size of flows affect it.`]
      ]
    },
    {
      id: 'l2',
      title: [`時間加權回報`, `The time-weighted return`],
      blocks: [
        ['p', `時間加權回報（time-weighted return，TWR）把整段期間在每一筆外部現金流發生時切開，分別計算每個子期間的持有期回報，再以幾何方式連起來。這樣，投資者何時投入或提取多少資金，都不會影響結果。`,
              `The time-weighted return (TWR) splits the whole span at every external cash flow, computes the holding period return for each sub-period, and links them geometrically. That way, when and how much the investor adds or withdraws has no effect on the result.`],
        ['ol', [`在每筆投入或提取發生時，為組合估值，把期間分成子期間。`,
                 `計算每個子期間的持有期回報。`,
                 `把每個子期間的 (1 + 回報) 相乘再減 1，得到整段期間的回報。`,
                 `如果期間多於一年，取幾何平均數年化。`],
               [`Value the portfolio whenever money is added or withdrawn, splitting the span into sub-periods.`,
                `Compute each sub-period's holding period return.`,
                `Multiply each sub-period's (1 + return) and subtract 1 for the whole span.`,
                `If the span is longer than a year, annualise with the geometric mean.`]],
        ['f', `1 + TWR = (1 + R₁)(1 + R₂)…(1 + R_N)；年化 = (1 + TWR)^(1/年數) − 1`, `時間加權回報`, `Time-weighted return`],
        ['ex', `例子：同一個投資者的時間加權回報`, `Example: the same investor's time-weighted return`,
              `第 1 年：(55 − 50 + 1) ÷ 50 = 12%。第 2 年：(52 − 55 + 1) ÷ 55 = −3.64%。兩年的時間加權回報 = (1.12 × 0.9636)^(1/2) − 1 = 3.89% 一年。資金加權回報只有 1.29%，因為投資者在較差的第 2 年之前把投資加倍。`,
              `Year 1: (55 − 50 + 1) ÷ 50 = 12%. Year 2: (52 − 55 + 1) ÷ 55 = −3.64%. The two-year time-weighted return = (1.12 × 0.9636)^(1/2) − 1 = 3.89% a year. The money-weighted return is only 1.29% because the investor doubled the position just before the weaker second year.`],
        ['w', 'twr', { v0: 100000, r1: 12, cf: 100000, r2: -4 }],
        ['tbl', {
          head: [[``, ``], [`資金加權回報`, `Money-weighted return`], [`時間加權回報`, `Time-weighted return`]],
          rows: [
            [[`計算方法`, `How it is computed`], [`所有現金流的內部回報率`, `IRR of all the cash flows`], [`子期間回報的幾何連結`, `Geometric link of sub-period returns`]],
            [[`受現金流時機影響`, `Affected by the timing of flows`], [`會`, `Yes`], [`不會`, `No`]],
            [[`需要的數據`, `Data needed`], [`現金流和期末價值`, `Cash flows and the ending value`], [`每筆現金流發生時的估值`, `A valuation at every cash flow`]],
            [[`適合用來`, `Best used for`], [`投資者的實際經驗；控制現金流的經理`, `The investor's own experience; managers who control flows`], [`評估不控制現金流的基金經理`, `Judging managers who do not control flows`]]
          ]
        }],
        ['dev', `組合系統計算時間加權回報時，需要每筆現金流發生當日的估值。如果只有月底估值，常用 Modified Dietz 方法近似：把期內現金流按留在組合內的時間加權，當作期初資金的一部分。逐日估值再連結的做法最準確，也是業界標準越來越常用的方法。`,
               `A portfolio system computing a time-weighted return needs a valuation on the date of every cash flow. With only month-end values, the Modified Dietz method is a common approximation: it weights each flow by how long it stayed in the portfolio and treats it as part of the starting capital. Daily valuation with linking is the most accurate and is increasingly the industry norm.`],
        ['warn', `用資金加權回報比較不同的基金經理。如果現金流由客戶決定，資金加權回報反映的是客戶的時機，而不是經理的能力。`,
                 `Comparing managers on money-weighted returns. When clients decide the flows, the money-weighted return reflects the clients' timing, not the manager's skill.`],
        ['key', `時間加權回報不受投入和提取時機影響，是評估基金經理的標準量度。`,
                `The time-weighted return ignores the timing of additions and withdrawals, so it is the standard measure for judging fund managers.`]
      ]
    },
    {
      id: 'l3',
      title: [`指數的權重方法`, `How indexes are weighted`],
      blocks: [
        ['p', `證券市場指數（security market index）用一組證券代表一個市場或市場的一部分。建構指數要決定五件事：要代表哪個目標市場、選哪些成份證券、怎樣決定權重、多久重新平衡一次，以及多久檢討和更換成份證券。`,
              `A security market index uses a group of securities to represent a market or part of one. Building one takes five decisions: which target market to represent, which securities to include, how to weight them, how often to rebalance, and how often to review and change the members.`],
        ['tbl', {
          head: [[`權重方法`, `Weighting`], [`權重按甚麼決定`, `Weight set by`], [`特點`, `Features`]],
          rows: [
            [[`價格加權`, `Price weighting`], [`每股價格`, `Share price`], [`股價高的股票影響最大；股份分拆會改變權重；例子：道瓊斯工業平均指數、日經 225`, `High-priced stocks matter most; a split changes the weights; e.g. the Dow Jones Industrial Average, the Nikkei 225`]],
            [[`等權重`, `Equal weighting`], [`每隻股票權重相同`, `The same weight for each stock`], [`偏向小型公司；價格變動後權重偏離，需要經常重新平衡`, `Tilts towards small companies; weights drift as prices move, so frequent rebalancing is needed`]],
            [[`市值加權`, `Market-capitalisation weighting`], [`股價 × 股數（通常只計自由流通股份）`, `Price × shares (usually only the free float)`], [`最常用；權重隨股價自動調整，但會集中在最大的公司，上升的股票權重增加`, `The most common; weights adjust with prices automatically, but concentrate in the largest firms and grow for stocks that have risen`]],
            [[`基本面加權`, `Fundamental weighting`], [`銷售額、盈利、賬面值或股息等`, `Sales, earnings, book value, dividends and the like`], [`權重不受股價影響，傾向價值股`, `Weights do not depend on price, giving a value tilt`]]
          ]
        }],
        ['p', `自由流通量調整（float adjustment）只計算公開市場可以買賣的股份，不計創辦人、政府或策略股東長期持有的股份，令指數更能反映投資者實際可以投資的部分。`,
              `Float adjustment counts only the shares available to trade in the public market, leaving out those held long term by founders, governments or strategic owners, so the index reflects what investors can actually buy.`],
        ['ex', `例子：同一組股票，三種指數回報`, `Example: one set of stocks, three index returns`,
              `股票甲：1,000 萬股，價格由 20 元升至 22 元（+10%）。股票乙：500 萬股，由 80 元跌至 76 元（−5%）。股票丙：200 萬股，由 50 元升至 55 元（+10%）。價格加權：(22 + 76 + 55) ÷ (20 + 80 + 50) − 1 = 2.0%。市值加權：7.1 億 ÷ 7 億 − 1 = 1.43%（乙的市值最大）。等權重：(10% − 5% + 10%) ÷ 3 = 5.0%。`,
              `Stock A: 10 million shares, price up from $20 to $22 (+10%). Stock B: 5 million shares, down from $80 to $76 (−5%). Stock C: 2 million shares, up from $50 to $55 (+10%). Price-weighted: (22 + 76 + 55) ÷ (20 + 80 + 50) − 1 = 2.0%. Cap-weighted: $710m ÷ $700m − 1 = 1.43% (B is the largest). Equal-weighted: (10% − 5% + 10%) ÷ 3 = 5.0%.`],
        ['w', 'index', { stocks: [{ n: [`股票甲`, `Stock A`], s: 10, p0: 20, p1: 22 }, { n: [`股票乙`, `Stock B`], s: 5, p0: 80, p1: 76 }, { n: [`股票丙`, `Stock C`], s: 2, p0: 50, p1: 55 }] }],
        ['p', `重新平衡（rebalancing）是把權重調回目標水平，例如等權重指數每季把升得多的股票賣出一部分、買入跌了的股票。成份股調整（reconstitution）則是按指數規則加入新股票、剔除不再符合條件的股票。兩者都會產生交易，追蹤指數的基金要付出交易成本。`,
              `Rebalancing brings weights back to target, for example an equal-weighted index each quarter selling part of the winners and buying the losers. Reconstitution adds stocks that now meet the index rules and removes those that no longer do. Both create trades, and funds that track the index bear the trading costs.`],
        ['ca', `S&amp;P/TSX 綜合指數和 S&amp;P/TSX 60 指數都是按自由流通量調整的市值加權指數。由於金融和能源公司的市值佔比很高，追蹤這些指數的投資者，對這兩個行業的風險比想像中集中。`,
               `The S&amp;P/TSX Composite and the S&amp;P/TSX 60 are both float-adjusted, market-cap-weighted indexes. Because financial and energy companies make up a large share of market value, investors tracking them are more concentrated in those two sectors than they may realise.`],
        ['key', `權重方法決定指數的行為：價格加權看股價，市值加權看公司大小，等權重和基本面加權則各有傾向。`,
                `The weighting method shapes how an index behaves: price weighting follows share prices, cap weighting follows company size, and equal and fundamental weighting each carry their own tilt.`]
      ]
    },
    {
      id: 'l4',
      title: [`指數的數值與回報`, `Index values and returns`],
      blocks: [
        ['p', `同一組成份股可以編製兩種指數：價格回報指數（price return index）只反映成份股價格的變動；總回報指數（total return index）假設成份股派發的股息或利息再投資在指數內，所以同時反映價格和收入。`,
              `The same members can produce two indexes. A price return index reflects only the members' price changes; a total return index assumes the dividends or interest paid are reinvested in the index, so it reflects both price and income.`],
        ['f', `價格回報 = (V₁ − V₀) ÷ V₀；總回報 = (V₁ − V₀ + 收入₁) ÷ V₀；V_t = V_t₋₁ × (1 + R_t)`, `指數回報與指數數值`, `Index returns and index values`],
        ['ex', `例子：兩年後的價格指數和總回報指數`, `Example: price and total return indexes after two years`,
              `兩個指數都由 1,000 點開始。第 1 年價格回報 +5%，股息率 2%；第 2 年價格回報 −3%，股息率 2%。價格回報指數：1,000 × 1.05 × 0.97 = 1,018.5 點（+1.85%）。總回報指數：1,000 × 1.07 × 0.99 = 1,059.3 點（+5.93%）。年期越長，兩者的差距越大。`,
              `Both indexes start at 1,000. Year 1 has a +5% price return and a 2% dividend yield; year 2 a −3% price return and a 2% yield. Price return index: 1,000 × 1.05 × 0.97 = 1,018.5 (+1.85%). Total return index: 1,000 × 1.07 × 0.99 = 1,059.3 (+5.93%). The longer the span, the wider the gap.`],
        ['h3', `價格加權指數的除數`, `The divisor of a price-weighted index`],
        ['p', `價格加權指數 = 成份股價格的總和 ÷ 除數（divisor）。開始時除數通常等於股票數目；之後每逢股份分拆或成份股更換，都要調整除數，令指數數值不會因為這些非市場事件而跳動。`,
              `A price-weighted index = the sum of its members' prices ÷ a divisor. The divisor usually starts as the number of stocks, then is adjusted at every stock split or change of members so the index level does not jump for reasons that are not market moves.`],
        ['ex', `例子：股份分拆後調整除數`, `Example: adjusting the divisor after a split`,
              `三隻股票價格是 30、60 和 90 元，除數是 3，指數 = 180 ÷ 3 = 60。價格 90 元的股票一股拆三股，價格變成 30 元。新除數 d 要令 (30 + 60 + 30) ÷ d = 60，所以 d = 2。分拆之後，這隻股票在指數中的影響力只剩下原來的三分之一。`,
              `Three stocks are priced at $30, $60 and $90, the divisor is 3 and the index is 180 ÷ 3 = 60. The $90 stock splits three for one and now trades at $30. The new divisor d must make (30 + 60 + 30) ÷ d = 60, so d = 2. After the split, that stock carries a third of its old influence on the index.`],
        ['p', `指數的用途很廣：作為基金表現的比較基準（benchmark）、衡量整體市場的回報和風險（例如計算 β）、作為指數基金和交易所買賣基金（ETF）的追蹤對象，以及在資產配置模型中代表各類資產。比較基準應該與基金的投資範圍和風格相符，否則比較沒有意義。`,
              `Indexes have many uses: as benchmarks for fund performance, to measure the return and risk of the whole market (for example to estimate beta), as the target that index funds and ETFs track, and to stand for asset classes in asset allocation models. A benchmark should match the fund's investment universe and style, or the comparison means little.`],
        ['warn', `用價格回報指數比較一隻計入股息的基金。基金的回報包括股息，價格回報指數卻沒有，基金看起來會比實際更好。應該用總回報指數比較。`,
                 `Comparing a fund that includes dividends with a price return index. The fund's return includes dividends and the index's does not, so the fund looks better than it is. Compare with the total return index.`],
        ['key', `總回報指數 = 價格變動 + 收入再投資；價格加權指數用除數處理分拆和成份股更換。`,
                `Total return index = price changes plus reinvested income; a price-weighted index uses its divisor to absorb splits and changes of members.`]
      ]
    }
  ],
  quiz: [
    [`資金加權回報等於甚麼？`, `The money-weighted return equals…`,
      [[`投資者現金流的內部回報率`, `the IRR of the investor's cash flows`], [`子期間回報的幾何平均數`, `the geometric mean of sub-period returns`], [`每年回報的算術平均數`, `the arithmetic mean of yearly returns`]], 0,
      `它是令所有投入、提取和期末價值的淨現值等於零的貼現率。`, `It is the discount rate that makes the NPV of all flows and the ending value zero.`],
    [`哪一種回報不受客戶投入和提取資金的時機影響？`, `Which return is unaffected by when clients add or withdraw money?`,
      [[`資金加權回報`, `The money-weighted return`], [`時間加權回報`, `The time-weighted return`], [`內部回報率`, `The internal rate of return`]], 1,
      `時間加權回報在每筆現金流發生時切開期間，排除了時機的影響。`, `It splits the span at each flow, removing the effect of timing.`],
    [`兩年的子期間回報是 +10% 和 −5%。年化的時間加權回報是多少？`, `Sub-period returns over two years are +10% and −5%. What is the annualised time-weighted return?`,
      [[`2.23%`, `2.23%`], [`2.50%`, `2.50%`], [`4.50%`, `4.50%`]], 0,
      `(1.10 × 0.95)^(1/2) − 1 = 2.23%。`, `(1.10 × 0.95)^(1/2) − 1 = 2.23%.`],
    [`投資者在表現很好的一年之前大幅加碼。資金加權回報和時間加權回報比較會怎樣？`, `An investor adds a large sum just before a very strong year. How does the MWR compare with the TWR?`,
      [[`兩者一定相等`, `They must be equal`], [`資金加權回報較低`, `The MWR is lower`], [`資金加權回報較高`, `The MWR is higher`]], 2,
      `較多資金賺取了較高的回報，所以資金加權回報較高。`, `More money earned the higher return, so the MWR is higher.`],
    [`在價格加權指數中，哪一隻股票的權重最大？`, `In a price-weighted index, which stock has the largest weight?`,
      [[`每股價格最高的股票`, `The one with the highest share price`], [`市值最大的股票`, `The one with the largest market value`], [`發行股數最多的股票`, `The one with the most shares in issue`]], 0,
      `價格加權只看每股價格，與公司大小無關。`, `Price weighting looks only at the share price, not company size.`],
    [`哪一種權重方法會自動令上升了的股票權重增加？`, `Which weighting automatically gives more weight to stocks that have risen?`,
      [[`等權重`, `Equal weighting`], [`市值加權`, `Market-cap weighting`], [`基本面加權`, `Fundamental weighting`]], 1,
      `市值 = 股價 × 股數，股價上升，權重就隨之增加。`, `Market value = price × shares, so a rising price raises the weight.`],
    [`等權重指數有甚麼特點？`, `What is typical of an equal-weighted index?`,
      [[`偏向小型公司，並需要經常重新平衡`, `It tilts to small firms and needs frequent rebalancing`], [`表現主要由最大的幾間公司決定`, `Its returns are driven by the largest few firms`], [`權重永遠不會偏離，不用重新平衡`, `Its weights never drift, so it never rebalances`]], 0,
      `每隻股票權重相同，小公司的影響比在市值加權指數中大；價格變動令權重偏離，所以要經常重新平衡。`, `Equal weights give small firms more influence than cap weighting does, and price moves make the weights drift.`],
    [`總回報指數年初是 500 點，年內價格回報 4%，股息率 1.5%。年底的總回報指數是多少？`, `A total return index starts the year at 500. The price return is 4% and the dividend yield 1.5%. Where does it end the year?`,
      [[`520.0 點`, `520.0`], [`527.5 點`, `527.5`], [`507.5 點`, `507.5`]], 1,
      `500 × (1 + 4% + 1.5%) = 527.5；520 只計了價格回報。`, `500 × (1 + 4% + 1.5%) = 527.5; 520 counts only the price return.`]
  ],
  terms: [
    [`資金加權回報`, `Money-weighted return (MWR)`, `投資者所有現金流的內部回報率。`, `The internal rate of return on all the investor's cash flows.`],
    [`內部回報率`, `Internal rate of return (IRR)`, `令一連串現金流的淨現值等於零的貼現率。`, `The discount rate that makes the NPV of a series of cash flows zero.`],
    [`時間加權回報`, `Time-weighted return (TWR)`, `把子期間回報幾何連結的回報，不受現金流時機影響。`, `A return that links sub-period returns geometrically, unaffected by the timing of flows.`],
    [`證券市場指數`, `Security market index`, `用一組證券代表一個市場或市場一部分的指標。`, `A measure that uses a group of securities to represent a market or part of one.`],
    [`價格加權指數`, `Price-weighted index`, `權重按每股價格決定的指數。`, `An index weighted by share price.`],
    [`等權重指數`, `Equal-weighted index`, `每隻成份股權重相同的指數。`, `An index giving each member the same weight.`],
    [`市值加權指數`, `Market-capitalization-weighted index`, `權重按成份股市值決定的指數。`, `An index weighted by the members' market values.`],
    [`自由流通量調整`, `Float adjustment`, `只計算公開市場可以買賣的股份。`, `Counting only the shares available to trade in the public market.`],
    [`基本面加權`, `Fundamental weighting`, `按銷售額、盈利等基本面數據決定權重。`, `Weighting by fundamentals such as sales or earnings.`],
    [`重新平衡`, `Rebalancing`, `把權重調回目標水平。`, `Bringing weights back to their targets.`],
    [`成份股調整`, `Reconstitution`, `按指數規則加入或剔除成份證券。`, `Adding or removing members under the index rules.`],
    [`價格回報指數`, `Price return index`, `只反映成份股價格變動的指數。`, `An index that reflects only the members' price changes.`],
    [`總回報指數`, `Total return index`, `假設收入再投資，同時反映價格和收入的指數。`, `An index that assumes income is reinvested, reflecting both price and income.`],
    [`除數`, `Divisor`, `價格加權指數用來換算指數數值的數字，會因應分拆等事件調整。`, `The number a price-weighted index divides by, adjusted for splits and similar events.`],
    [`比較基準`, `Benchmark`, `用來比較投資表現的指數或組合。`, `An index or portfolio used to compare investment performance.`]
  ]
});
