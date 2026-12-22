/* CFA Level I · Alternative Investments · LM2 — Alternative Investment Performance and Returns (original content) */
IF.addModule({
  id: 'ai2',
  intro: [
    `評估另類投資的表現，比評估上市股票和債券困難得多：回報分佈不對稱、價格依賴估值、數據有偏差，而且收費結構複雜。本單元說明評估另類投資表現時要注意的問題和適用的量度，介紹私人基金常用的內部回報率、倍數和 J 曲線，再計算扣除費用前後的回報。`,
    `Judging the performance of alternative investments is much harder than for listed shares and bonds: returns are skewed, prices rely on appraisals, data are biased and fee structures are complex. This module explains the pitfalls and the measures that suit alternatives, introduces the IRR, multiples and J-curve used for private funds, and calculates returns before and after fees.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`評估表現的難處`, `Why performance is hard to judge`],
      blocks: [
        ['ul', [`<b>回報不是常態分佈</b>：不少策略的回報有負偏態和厚尾，例如平時穩定賺取小額收益，偶爾出現大額虧損，標準差會低估真正的風險。`,
                `<b>估值平滑</b>：流動性差的資產以估值而非成交價計算回報，報告的波動率和與股市的相關性都偏低，令夏普比率偏高。`,
                `<b>數據偏差</b>：倒閉的基金從指數中消失（生存偏差），基金加入指數時把過去良好的紀錄一併加入（回填偏差），令指數的回報偏高。`,
                `<b>紀錄短、槓桿和收費</b>：歷史數據短，槓桿放大風險，收費結構令毛回報和淨回報差距很大。`],
               [`<b>Returns are not normal</b>: many strategies show negative skew and fat tails, earning steady small gains with occasional large losses, so standard deviation understates the true risk.`,
                `<b>Appraisal smoothing</b>: illiquid assets report returns from valuations rather than trades, so reported volatility and correlation with equities are too low and Sharpe ratios too high.`,
                `<b>Data biases</b>: failed funds drop out of indexes (survivorship bias), and funds joining an index bring their good past records with them (backfill bias), so index returns are overstated.`,
                `<b>Short records, leverage and fees</b>: histories are short, leverage magnifies risk, and fee structures open a wide gap between gross and net returns.`]],
        ['w', 'smooth', {}],
        ['p', `因此，除了夏普比率，評估另類投資時亦常用以下量度：`,
              `So besides the Sharpe ratio, alternatives are often judged with these measures:`],
        ['tbl', {
          head: [[`量度`, `Measure`], [`計算`, `Calculation`], [`用途`, `Use`]],
          rows: [
            [[`索提諾比率`, `Sortino ratio`], [`(回報 − 目標回報) ÷ 下行偏差`, `(Return − target return) ÷ downside deviation`], [`只把低於目標的波動視為風險`, `Treats only volatility below the target as risk`]],
            [[`最大回撤`, `Maximum drawdown`], [`由高位到其後最低位的最大跌幅`, `The largest fall from a peak to a later trough`], [`反映投資者可能經歷的最壞損失`, `Shows the worst loss an investor might live through`]],
            [[`卡瑪比率`, `Calmar ratio`], [`年化回報 ÷ 最大回撤（常用三年數據）`, `Annualised return ÷ maximum drawdown (often over three years)`], [`比較回報與最壞跌幅`, `Compares return with the worst fall`]]
          ]
        }],
        ['key', `另類投資的回報常有負偏態和厚尾，估值平滑令波動率和相關性被低估，生存和回填偏差令指數回報偏高，加上紀錄短、槓桿和收費，令夏普比率容易誤導。索提諾比率、最大回撤和卡瑪比率可以補充評估。`,
                `Alternative returns often show negative skew and fat tails; appraisal smoothing understates volatility and correlation; survivorship and backfill bias overstate index returns; with short records, leverage and fees, Sharpe ratios easily mislead. Sortino ratios, maximum drawdown and Calmar ratios help fill the gap.`]
      ]
    },
    {
      id: 'l2',
      title: [`私人基金的回報：IRR、倍數和 J 曲線`, `Private fund returns: IRR, multiples and the J-curve`],
      blocks: [
        ['p', `私人基金的資金何時投入、何時取回，由普通合夥人決定，而不是由有限合夥人決定。所以評估私人基金時，標準做法是以有限合夥人的實際現金流計算內部回報率（IRR，即金額加權回報），並配合各種倍數：`,
              `In a private fund, the GP, not the LPs, decides when money goes in and comes out. So the standard way to judge a private fund is the IRR on the LPs' actual cash flows, a money-weighted return, alongside a set of multiples:`],
        ['ul', [`<b>DPI</b>（已分派 ÷ 已繳資本）：已經實際收回的現金倍數。`,
                `<b>RVPI</b>（剩餘價值 ÷ 已繳資本）：仍未出售的投資按估值計算的倍數。`,
                `<b>TVPI</b>（總價值 ÷ 已繳資本）= DPI + RVPI；類似的 MOIC 則以投入的資本為分母。`],
               [`<b>DPI</b> (distributions ÷ paid-in capital): the cash actually returned, as a multiple.`,
                `<b>RVPI</b> (residual value ÷ paid-in capital): the investments not yet sold, valued by appraisal, as a multiple.`,
                `<b>TVPI</b> (total value ÷ paid-in capital) = DPI + RVPI; the similar MOIC uses invested capital as its denominator.`]],
        ['p', `私人股權基金的回報常呈 J 曲線（J-curve）：首幾年要支付管理費和交易成本，新投資多按成本入帳，表現差的投資亦較早被撇減，所以累計回報先是負數；隨着投資增值和出售，回報才逐步轉正並上升。基金早期的 IRR 因此並不可靠。`,
              `Private equity returns often follow a J-curve: in the first years, management fees and deal costs are paid, new investments are carried at cost and weak ones are written down early, so cumulative returns start negative; as investments grow and are sold, returns turn positive and rise. Early IRRs are therefore unreliable.`],
        ['ex', `例子：一隻基金的現金流`, `Example: one fund's cash flows`,
              `有限合夥人的現金流（百萬元）：第 0 年 −40、第 1 年 −30、第 2 年 −20，第 3 年起收回 10、30、60 和 50。累計淨現金流依次是 −40、−70、−90、−80 和 −50，到第 5 年轉正為 +10，第 6 年升至 +60，呈 J 形。已繳資本 90，總分派 150，DPI = 150 ÷ 90 = 1.67 倍；IRR 約 12.9%。如果第 6 年後仍有估值 20 的投資未出售，RVPI = 0.22，TVPI = 1.89。`,
              `The LPs' cash flows ($ millions) are −40 in year 0, −30 in year 1 and −20 in year 2, then 10, 30, 60 and 50 come back from year 3 on. Cumulative net cash flow runs −40, −70, −90, −80 and −50, turns positive at +10 in year 5 and reaches +60 in year 6: a J shape. Paid-in capital is 90 and distributions 150, so DPI = 150 ÷ 90 = 1.67 times; the IRR is about 12.9%. If investments valued at 20 were still unsold after year 6, RVPI would be 0.22 and TVPI 1.89.`],
        ['w', 'npv', { rate: 10, cfs: [-40, -30, -20, 10, 30, 60, 50] }],
        ['key', `私人基金的現金流時間由普通合夥人控制，所以用金額加權的 IRR，並配合 DPI（已分派）、RVPI（剩餘價值）和 TVPI（總價值）倍數。管理費、交易成本和按成本入帳令早期回報為負，形成 J 曲線。`,
                `Because the GP controls the timing of a private fund's cash flows, the money-weighted IRR is used, together with the DPI (distributed), RVPI (residual value) and TVPI (total value) multiples. Fees, deal costs and carrying new deals at cost make early returns negative: the J-curve.`]
      ]
    },
    {
      id: 'l3',
      title: [`扣除費用前後的回報`, `Returns before and after fees`],
      blocks: [
        ['p', `另類投資的費用對回報影響很大。計算淨回報時要留意幾個細節：管理費按期初、期末還是平均資產計算；表現費按扣除管理費前還是後的收益計算；門檻回報是「硬門檻」（只對超出門檻的部分收費）還是「軟門檻」（超過門檻後對全部收益收費）；以及是否設有高水位。`,
              `Fees have a big impact on alternative returns. When computing net returns, watch the details: whether the management fee is charged on beginning, ending or average assets; whether the performance fee applies to gains before or after the management fee; whether the hurdle is hard (fees only on gains above it) or soft (fees on all gains once it is passed); and whether there is a high-water mark.`],
        ['ex', `例子：2/20 加 4% 硬門檻`, `Example: 2 and 20 with a 4% hard hurdle`,
              `基金年初資產 1 億元，扣費前回報 18%。管理費按年初資產 2% 計算，即 200 萬元；扣除後收益 1,600 萬元。表現費按扣除管理費後、超出 4% 硬門檻的部分收取 20%：(1,600 − 400) 萬 × 20% = 240 萬元。投資者淨收益 1,360 萬元，淨回報 13.6%，費用佔毛收益的 24%。`,
              `A fund starts the year with $100 million and earns 18% before fees. The management fee is 2% of starting assets, $2 million, leaving $16 million. The performance fee is 20% of gains after the management fee above a 4% hard hurdle: ($16m − $4m) × 20% = $2.4 million. Investors net $13.6 million, a 13.6% return, and fees take 24% of the gross gain.`],
        ['w', 'hfee', { aum: 100, gross: 18, mgmt: 2, perf: 20, hurdle: 4, hwm: 0 }],
        ['ex', `例子：高水位的影響`, `Example: the effect of a high-water mark`,
              `一隻 2/20 基金沒有門檻但設高水位，管理費按年初資產計算。第一年：100 升至 120，扣管理費 2 後 118，表現費 20% × 18 = 3.6，年末 114.4，高水位定為 114.4。第二年：毛回報 −10%，114.4 跌至 102.96，扣管理費 2.29 後 100.67，沒有表現費。第三年：毛回報 +15%，升至 115.77，扣管理費 2.01 後 113.76，仍低於高水位 114.4，所以仍然沒有表現費。`,
              `A 2/20 fund has no hurdle but a high-water mark, with management fees on starting assets. Year 1: 100 grows to 120, less a 2 management fee leaves 118, and the performance fee is 20% × 18 = 3.6, ending at 114.4, which becomes the high-water mark. Year 2: a −10% gross return takes 114.4 to 102.96, less a 2.29 management fee leaves 100.67, with no performance fee. Year 3: a +15% gross return lifts it to 115.77, less a 2.01 management fee leaves 113.76, still below the 114.4 high-water mark, so there is still no performance fee.`],
        ['key', `計算另類投資的淨回報，要留意管理費的計算基礎、表現費按扣除管理費前或後計算、硬門檻或軟門檻，以及高水位。2/20 結構下，費用可以佔毛收益的四分之一或以上；高水位令基金在回復之前的高位前不能再收表現費。`,
                `Computing net returns on alternatives means watching the management fee basis, whether performance fees are charged before or after management fees, hard versus soft hurdles, and high-water marks. Under 2 and 20, fees can take a quarter or more of gross gains; a high-water mark stops performance fees until the previous peak is regained.`]
      ]
    }
  ],
  quiz: [
    [`估值平滑對另類投資的報告數據有甚麼影響？`, `How does appraisal smoothing affect reported data on alternatives?`,
      [[`波動率和相關性被低估`, `Volatility and correlation are understated`], [`回報被大幅低估`, `Returns are sharply understated`], [`波動率被高估`, `Volatility is overstated`]], 0,
      `因此夏普比率往往偏高。`, `Sharpe ratios therefore tend to be overstated.`],
    [`表現差的基金從指數中消失，令指數回報偏高，這稱為甚麼？`, `Failed funds dropping out of an index and inflating its returns is called…`,
      [[`回填偏差`, `backfill bias`], [`生存偏差`, `survivorship bias`], [`估值平滑`, `appraisal smoothing`]], 1,
      `回填偏差則是基金加入指數時帶入過去的好紀錄。`, `Backfill bias is funds bringing good past records when they join.`],
    [`以下哪個量度只把低於目標回報的波動視為風險？`, `Which measure treats only volatility below a target as risk?`,
      [[`夏普比率`, `The Sharpe ratio`], [`最大回撤`, `Maximum drawdown`], [`索提諾比率`, `The Sortino ratio`]], 2,
      `它以下行偏差代替標準差。`, `It uses downside deviation instead of standard deviation.`],
    [`為甚麼評估私人基金時通常用金額加權的 IRR？`, `Why is a money-weighted IRR usually used for private funds?`,
      [[`普通合夥人控制現金流的時間`, `The GP controls the timing of cash flows`], [`私人基金沒有現金流`, `Private funds have no cash flows`], [`時間加權回報不能計算`, `Time-weighted returns cannot be computed`]], 0,
      `有限合夥人不能決定何時投入或取回資金。`, `LPs cannot choose when money goes in or out.`],
    [`已繳資本 80，已分派 100，未出售投資估值 40。TVPI 是多少？`, `Paid-in capital is 80, distributions 100 and unsold investments are valued at 40. What is the TVPI?`,
      [[`1.25 倍`, `1.25 times`], [`0.50 倍`, `0.50 times`], [`1.75 倍`, `1.75 times`]], 2,
      `(100 + 40) ÷ 80 = 1.75；其中 DPI 1.25，RVPI 0.50。`, `(100 + 40) ÷ 80 = 1.75: DPI 1.25 plus RVPI 0.50.`],
    [`私人股權基金早期回報為負、之後轉正的形態稱為甚麼？`, `The pattern of negative early returns turning positive later in a private equity fund is called…`,
      [[`J 曲線`, `the J-curve`], [`收益率曲線`, `the yield curve`], [`效率前緣`, `the efficient frontier`]], 0,
      `早期有費用和成本，新投資又按成本入帳。`, `Early on there are fees and costs, and new deals sit at cost.`],
    [`基金年初 100，扣費前回報 15%，2% 管理費按年初資產計算，20% 表現費按扣除管理費後的收益計算，沒有門檻。淨回報是多少？`, `A fund starts at 100 and earns 15% gross; the 2% management fee is on starting assets and the 20% performance fee on gains after it, with no hurdle. What is the net return?`,
      [[`12.0%`, `12.0%`], [`10.4%`, `10.4%`], [`13.0%`, `13.0%`]], 1,
      `15 − 2 = 13，表現費 2.6，淨收益 10.4。`, `15 − 2 = 13, performance fee 2.6, net gain 10.4.`],
    [`基金價值仍低於高水位時，會怎樣？`, `What happens while a fund's value is below its high-water mark?`,
      [[`照常收取表現費`, `Performance fees are charged as usual`], [`不收取表現費`, `No performance fee is charged`], [`不收取管理費`, `No management fee is charged`]], 1,
      `管理費照收，表現費要等回復高位後才再收。`, `Management fees still apply; performance fees wait for the peak to be regained.`]
  ],
  terms: [
    [`負偏態`, `Negative skewness`, `大額虧損的機會較大額盈利多的回報分佈。`, `A return distribution with more large losses than large gains.`],
    [`估值平滑`, `Appraisal smoothing`, `以估值計算回報令波動率和相關性被低估。`, `Valuation-based returns understating volatility and correlation.`],
    [`生存偏差`, `Survivorship bias`, `倒閉的基金從數據中消失，令回報偏高。`, `Failed funds vanishing from the data, inflating returns.`],
    [`回填偏差`, `Backfill bias`, `基金加入指數時帶入過去的好紀錄，令回報偏高。`, `Funds adding good past records on joining an index.`],
    [`索提諾比率`, `Sortino ratio`, `超額回報除以下行偏差。`, `Excess return divided by downside deviation.`],
    [`最大回撤`, `Maximum drawdown`, `由高位到其後最低位的最大跌幅。`, `The largest fall from a peak to a later trough.`],
    [`卡瑪比率`, `Calmar ratio`, `年化回報除以最大回撤。`, `Annualised return divided by maximum drawdown.`],
    [`DPI`, `Distributed to paid-in (DPI)`, `已分派金額除以已繳資本。`, `Distributions divided by paid-in capital.`],
    [`RVPI`, `Residual value to paid-in (RVPI)`, `未出售投資的估值除以已繳資本。`, `The value of unsold investments divided by paid-in capital.`],
    [`TVPI`, `Total value to paid-in (TVPI)`, `DPI 與 RVPI 之和。`, `The sum of DPI and RVPI.`],
    [`J 曲線`, `J-curve`, `私人基金早期回報為負、之後轉正的形態。`, `Negative early private fund returns that later turn positive.`],
    [`硬門檻`, `Hard hurdle`, `只對超出門檻的收益收取表現費。`, `Performance fees charged only on gains above the hurdle.`],
    [`軟門檻`, `Soft hurdle`, `超過門檻後對全部收益收取表現費。`, `Performance fees on all gains once the hurdle is passed.`]
  ]
});
