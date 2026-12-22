/* CFA Level I · Quantitative Methods · LM1 — Returns of Financial Assets and Instruments (original content) */
IF.addModule({
  id: 'qm1',
  intro: [
    `回報是投資的成績表。本單元先說明回報由甚麼組成、利率可以怎樣解讀，再把要求回報拆成無風險利率、通脹和各種風險溢價，最後比較總回報與淨回報、稅前與稅後、名義與實際，以及有槓桿和沒有槓桿的回報。`,
    `A return is an investment's report card. This module explains what a return is made of and the ways an interest rate can be read, breaks a required return into the risk-free rate, inflation and risk premiums, then compares gross and net, pre-tax and after-tax, nominal and real, and leveraged and unleveraged returns.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`回報的來源與持有期回報`, `Where returns come from: the holding period return`],
      blocks: [
        ['p', `投資的回報有兩個來源：一是持有期間收到的收入（income），例如股息、債券利息或租金；二是資產價格的變動，即資本增值或資本損失（capital gain or loss）。兩者相加，再除以期初價格，就是持有期回報（holding period return，HPR）。`,
              `An investment's return has two sources: income received while holding it, such as dividends, bond interest or rent, and the change in its price, a capital gain or loss. Add the two and divide by the starting price, and you have the holding period return (HPR).`],
        ['f', `R = (P₁ − P₀ + I₁) ÷ P₀ = (P₁ − P₀) ÷ P₀ + I₁ ÷ P₀`, `持有期回報 = 價格回報 + 收入回報`, `Holding period return = price return + income return`],
        ['ex', `例子：一隻股票的持有期回報`, `Example: a share's holding period return`,
              `年初以 40 元買入一股，年內收到股息 1 元，年底股價是 43 元。價格回報 = (43 − 40) ÷ 40 = 7.5%；收入回報 = 1 ÷ 40 = 2.5%；持有期回報 = 10%。`,
              `You buy a share for $40 at the start of the year, receive a $1 dividend during the year, and the price is $43 at year-end. Price return = (43 − 40) ÷ 40 = 7.5%; income return = 1 ÷ 40 = 2.5%; holding period return = 10%.`],
        ['p', `持有期可以是一日、一個月或幾年，所以持有期回報本身沒有時間單位。比較長短不同的持有期時，要先把回報換算成同一期間，例如年化回報（下一個單元會計算）。`,
              `A holding period can be a day, a month or several years, so a holding period return carries no time unit of its own. To compare holding periods of different lengths, first restate the returns over the same period, for example as annualised returns (calculated in the next module).`],
        ['tbl', {
          head: [[`資產類別`, `Asset class`], [`收入`, `Income`], [`價格變動`, `Price change`], [`主要影響因素`, `Main drivers`]],
          rows: [
            [[`股票`, `Shares`], [`股息`, `Dividends`], [`股價升跌`, `Share price moves`], [`盈利增長、利率、市場情緒`, `Earnings growth, interest rates, sentiment`]],
            [[`債券`, `Bonds`], [`票息`, `Coupons`], [`利率和信貸息差變動令價格升跌`, `Prices move as rates and credit spreads change`], [`利率、違約風險`, `Interest rates, default risk`]],
            [[`房地產`, `Real estate`], [`租金`, `Rent`], [`物業估值變動`, `Changes in property values`], [`出租率、利率、經濟`, `Occupancy, interest rates, the economy`]],
            [[`商品`, `Commodities`], [`實物商品沒有收入；期貨持倉另有抵押品收益和展期收益`, `None for the physical good; a futures position also earns collateral and roll returns`], [`現貨價格升跌`, `Spot price moves`], [`供求、天氣、地緣政治`, `Supply and demand, weather, geopolitics`]],
            [[`現金`, `Cash`], [`利息`, `Interest`], [`幾乎沒有`, `Almost none`], [`短期利率`, `Short-term interest rates`]]
          ]
        }],
        ['p', `回報可以是事後的已實現回報（realized return），即已經發生的歷史結果；也可以是事前的預期回報（expected return），即投資者按對未來的判斷估計的平均結果。實際結果有隨機性，所以兩者經常不同。`,
              `A return can be an after-the-fact realized return, the historical result that actually happened, or a before-the-fact expected return, the average result an investor estimates from a view of the future. Actual outcomes are random, so the two often differ.`],
        ['p', `回報不只用於單一資產。市場指標（indicator）例如股票指數、債券指數或商品指數，同樣可以計算回報，用來衡量整個市場或某類資產的表現，亦可以作為基金的比較基準。`,
              `Returns are not only for single assets. Market indicators such as stock, bond or commodity indexes have returns too; they measure how a whole market or asset class performed, and they serve as benchmarks for funds.`],
        ['key', `持有期回報 = 價格回報 + 收入回報。它沒有時間單位，比較不同的投資時要先換算成同一期間。`,
                `Holding period return = price return + income return. It has no time unit, so restate returns over the same period before comparing investments.`]
      ]
    },
    {
      id: 'l2',
      title: [`利率的三種解讀`, `Three ways to read an interest rate`],
      blocks: [
        ['p', `利率（interest rate）是今天的現金和將來的現金之間的換算率。同一個利率，可以從三個角度理解：`,
              `An interest rate is the rate of exchange between cash today and cash in the future. The same rate can be read from three angles:`],
        ['ol', [`<b>要求回報</b>（required rate of return）：投資者願意作出投資所要求的最低回報。`,
                 `<b>貼現率</b>（discount rate）：把將來的現金流換算成今天價值（現值）所用的比率。`,
                 `<b>機會成本</b>（opportunity cost）：選擇現在消費而不投資時，所放棄的回報。`],
               [`<b>A required rate of return</b>: the minimum return an investor needs before making an investment.`,
                `<b>A discount rate</b>: the rate used to turn future cash flows into their value today, the present value.`,
                `<b>An opportunity cost</b>: the return given up by spending the money now instead of investing it.`]],
        ['ex', `例子：一年後的 1,050 元`, `Example: $1,050 in a year's time`,
              `假設市場利率是 5%。作為要求回報：今天投資 1,000 元，一年後最少要收回 1,050 元。作為貼現率：一年後的 1,050 元，今天值 1,050 ÷ 1.05 = 1,000 元。作為機會成本：今天把 1,000 元花掉，就放棄了一年後多出的 50 元。`,
              `Suppose the market interest rate is 5%. As a required return: invest $1,000 today and you need at least $1,050 back in a year. As a discount rate: $1,050 in a year is worth 1,050 ÷ 1.05 = $1,000 today. As an opportunity cost: spend the $1,000 today and you give up the extra $50 you would have had in a year.`],
        ['f', `PV = FV ÷ (1 + r)ᵗ，FV = PV × (1 + r)ᵗ`, `現值與終值：r 是每期利率，t 是期數`, `Present and future value: r is the rate a period, t the number of periods`],
        ['p', `利率由資金的供求決定：借款人需要資金來投資或消費，儲蓄者願意借出資金，市場利率令兩者大致相等。貼現率越高，將來現金流的現值越低；這就是利率上升時，債券和其他長期資產價格下跌的原因。`,
              `Interest rates are set by the supply of and demand for funds: borrowers want money to invest or spend, savers are willing to lend, and the market rate roughly balances the two. The higher the discount rate, the lower the present value of future cash flows, which is why bond prices and other long-dated asset prices fall when rates rise.`],
        ['warn', `把要求回報和預期回報當成同一回事。要求回報是投資者要得到的最低回報；預期回報是按現價和預測估計會得到的回報。預期回報高於要求回報的資產看來被低估，低於要求回報的則看來被高估。`,
                 `Treating the required return and the expected return as the same thing. The required return is the minimum an investor needs; the expected return is what the investor estimates will be earned from today's price and a forecast. An asset whose expected return is above its required return looks undervalued; one below looks overvalued.`],
        ['key', `同一個利率可以看作要求回報、貼現率或機會成本，視乎你從哪個角度看今天和將來的現金。`,
                `One interest rate can be read as a required return, a discount rate or an opportunity cost, depending on how you look at cash today and cash later.`]
      ]
    },
    {
      id: 'l3',
      title: [`要求回報的組成`, `What makes up a required return`],
      blocks: [
        ['p', `要求回報可以拆成幾個部分。最基本的是實際無風險利率（real risk-free rate）：假設沒有通脹、也沒有任何風險，投資者為了延遲消費而要求的回報。它反映社會對現在消費和將來消費的取捨。`,
              `A required return can be broken into parts. The base is the real risk-free rate: the return investors want for postponing consumption, assuming no inflation and no risk at all. It reflects society's trade-off between consuming now and consuming later.`],
        ['p', `再加上通脹溢價（inflation premium），即預期的通脹率，就得到名義無風險利率（nominal risk-free rate）。短期政府國庫券的孳息率，就是名義無風險利率的常用估計。兩者的準確關係是乘法（費雪關係），通脹不高時可以用相加近似：`,
              `Add the inflation premium, the expected rate of inflation, and you get the nominal risk-free rate. The yield on short-term government Treasury bills is the usual estimate of it. The exact relation is multiplicative (the Fisher relation); when inflation is low, adding the two is a good approximation:`],
        ['f', [`(1 + 名義利率) = (1 + 實際利率) × (1 + 預期通脹)；名義利率 ≈ 實際利率 + 預期通脹`, `(1 + nominal rate) = (1 + real rate) × (1 + expected inflation); nominal rate ≈ real rate + expected inflation`], `費雪關係`, `The Fisher relation`],
        ['p', `風險較高的工具，投資者會要求額外補償，即風險溢價（risk premium）。債券常見的三種風險溢價如下：`,
              `For riskier instruments investors want extra compensation, a risk premium. Bonds carry three common ones:`],
        ['tbl', {
          head: [[`溢價`, `Premium`], [`補償甚麼`, `Compensates for`], [`例子`, `Example`]],
          rows: [
            [[`違約風險溢價`, `Default risk premium`], [`借款人不能按時、足額還本付息的可能`, `The chance the borrower fails to pay in full and on time`], [`低評級企業債券的孳息率高於政府債券`, `Low-rated corporate bonds yield more than government bonds`]],
            [[`流動性溢價`, `Liquidity premium`], [`急需賣出時可能要大幅減價`, `Having to cut the price to sell in a hurry`], [`很少成交的小型發行人債券`, `Thinly traded bonds of small issuers`]],
            [[`到期溢價`, `Maturity premium`], [`年期越長，價格對利率變動越敏感`, `Longer maturities make prices more sensitive to rate changes`], [`10 年期債券的孳息率通常高於 1 年期`, `10-year yields are usually above 1-year yields`]]
          ]
        }],
        ['f', [`要求回報 = 實際無風險利率 + 通脹溢價 + 違約風險溢價 + 流動性溢價 + 到期溢價`, `Required return = real risk-free rate + inflation premium + default risk premium + liquidity premium + maturity premium`]],
        ['ex', `例子：一張企業債券的要求回報`, `Example: a corporate bond's required return`,
              `實際無風險利率 1.5%，預期通脹 2.5%，違約風險溢價 1.0%，流動性溢價 0.3%，到期溢價 1.0%。名義無風險利率約為 1.5% + 2.5% = 4.0%（用乘法計算是 1.015 × 1.025 − 1 = 4.04%），要求回報約為 4.0% + 2.3% = 6.3%。`,
              `Real risk-free rate 1.5%, expected inflation 2.5%, default risk premium 1.0%, liquidity premium 0.3%, maturity premium 1.0%. The nominal risk-free rate is about 1.5% + 2.5% = 4.0% (multiplied, 1.015 × 1.025 − 1 = 4.04%), and the required return is about 4.0% + 2.3% = 6.3%.`],
        ['w', 'rbuild', { pre: 'corp', rr: 1.5, inf: 2.5, dp: 1, lp: 0.3, mp: 1 }],
        ['p', `股票沒有到期日，也不保證派息，所以投資者要求的回報高於債券。股票預期回報高於無風險利率的部分，稱為股票風險溢價（equity risk premium）。`,
              `Shares have no maturity date and no promised dividend, so investors require more from them than from bonds. The amount by which the expected return on shares exceeds the risk-free rate is the equity risk premium.`],
        ['ca', `加拿大銀行（Bank of Canada）的通脹目標是 2%，即 1% 至 3% 控制範圍的中點。長期而言，加元名義利率會反映這個預期通脹水平。通脹掛鈎債券（例如美國的 TIPS）的孳息率，則可以看作市場對實際利率的估計。`,
               `The Bank of Canada targets 2% inflation, the midpoint of a 1% to 3% control range. Over the long run, Canadian nominal rates reflect that expected inflation. The yield on inflation-linked bonds, such as US TIPS, can be read as the market's estimate of the real rate.`],
        ['key', `要求回報 ≈ 實際無風險利率 + 通脹溢價 + 風險溢價。違約風險越高、流動性越低、年期越長，要求回報越高。`,
                `Required return ≈ real risk-free rate + inflation premium + risk premiums. More default risk, less liquidity and longer maturity all raise the required return.`]
      ]
    },
    {
      id: 'l4',
      title: [`比較不同種類的回報`, `Comparing kinds of return`],
      blocks: [
        ['p', `同一項投資的回報，可以因應不同目的用不同方式量度。考試和實務上常見的區分如下：`,
              `The return on one investment can be measured in different ways for different purposes. These are the distinctions you meet most in the exam and in practice:`],
        ['tbl', {
          head: [[`回報`, `Return`], [`意思`, `Meaning`], [`適合用來`, `Best used for`]],
          rows: [
            [[`總回報（扣費前）`, `Gross return`], [`扣除管理費和行政費用之前的回報`, `Return before management and administration fees`], [`評估和比較基金經理的投資能力`, `Judging and comparing managers' investment skill`]],
            [[`淨回報`, `Net return`], [`扣除所有費用後投資者實際得到的回報`, `What the investor keeps after all fees`], [`衡量投資者的實際所得`, `Measuring what the investor actually earned`]],
            [[`稅前回報`, `Pre-tax return`], [`未扣稅的回報`, `The return before taxes`], [`比較投資本身的表現`, `Comparing the investments themselves`]],
            [[`稅後回報`, `After-tax return`], [`扣除股息稅、利息稅和資本增值稅後的回報`, `After taxes on income and capital gains`], [`應課稅投資者作決定`, `Decisions by taxable investors`]],
            [[`名義回報`, `Nominal return`], [`以貨幣計算、未扣通脹的回報`, `In money terms, before inflation`], [`合約、報價、與名義利率比較`, `Contracts, quotes, comparing with nominal rates`]],
            [[`實際回報`, `Real return`], [`扣除通脹後的回報，反映購買力的變化`, `After inflation: the change in purchasing power`], [`長期計劃、跨時期或跨國比較`, `Long-term plans, comparisons across time or countries`]],
            [[`槓桿回報`, `Leveraged return`], [`部分持倉以借款支付時，按投資者自有資本計算的回報`, `The return on the investor's own capital when part of the position is borrowed`], [`有借貸或衍生工具的持倉`, `Positions funded with debt or derivatives`]]
          ]
        }],
        ['f', [`(1 + 實際回報) = (1 + 名義回報) ÷ (1 + 通脹)`, `(1 + real return) = (1 + nominal return) ÷ (1 + inflation)`]],
        ['ex', `例子：實際回報`, `Example: a real return`,
              `名義回報 6%，同期通脹 2.5%。實際回報 = 1.06 ÷ 1.025 − 1 = 3.41%，略低於直接相減的 3.5%。`,
              `The nominal return is 6% and inflation over the same period is 2.5%. Real return = 1.06 ÷ 1.025 − 1 = 3.41%, slightly less than the 3.5% from simple subtraction.`],
        ['p', `槓桿會放大回報。借款投資時，如果投資回報高於借款成本，自有資本的回報就高於投資本身的回報；如果投資回報低於借款成本，損失同樣被放大。`,
              `Leverage magnifies returns. When you invest with borrowed money and the investment earns more than the cost of borrowing, the return on your own capital beats the investment's return; when it earns less, losses are magnified in the same way.`],
        ['f', `R_L = R + (V_B ÷ V_E) × (R − r_D)`, `槓桿回報：V_B 是借款，V_E 是自有資本，r_D 是借款利率`, `Leveraged return: V_B is the amount borrowed, V_E the investor's equity, r_D the borrowing rate`],
        ['ex', `例子：借錢投資`, `Example: investing with borrowed money`,
              `投資 100,000 元，其中 40,000 元以年利率 5% 借入，自有資本是 60,000 元。如果一年回報是 12%，自有資本的回報 = 12% + (40 ÷ 60) × (12% − 5%) = 16.67%。如果一年回報是 −10%，自有資本的回報 = −10% + (40 ÷ 60) × (−10% − 5%) = −20%。`,
              `You invest $100,000, borrowing $40,000 at 5% a year, so your own capital is $60,000. If the investment returns 12% in the year, the return on your capital = 12% + (40 ÷ 60) × (12% − 5%) = 16.67%. If it returns −10%, the return on your capital = −10% + (40 ÷ 60) × (−10% − 5%) = −20%.`],
        ['warn', `只看總回報或名義回報。投資者真正可以花的，是扣除費用、稅項和通脹之後的回報；長期而言，每年幾個百分點的差距，會令最終財富相差很遠。`,
                 `Looking only at gross or nominal returns. What an investor can actually spend is the return after fees, taxes and inflation; over the long run, a gap of a few percentage points a year makes a large difference to final wealth.`],
        ['key', `先問清楚要回答甚麼問題，再決定用總回報還是淨回報、稅前還是稅後、名義還是實際回報。`,
                `Decide what question you are answering first, then choose gross or net, pre-tax or after-tax, nominal or real.`]
      ]
    }
  ],
  quiz: [
    [`以 25 元買入一隻股票，期內收到股息 0.5 元，一年後以 27 元賣出。持有期回報是多少？`, `You buy a share for $25, receive a $0.50 dividend and sell it a year later for $27. What is the holding period return?`,
      [[`8.0%`, `8.0%`], [`10.0%`, `10.0%`], [`2.0%`, `2.0%`]], 1,
      `(27 − 25 + 0.5) ÷ 25 = 10%：價格回報 8% 加收入回報 2%。`, `(27 − 25 + 0.5) ÷ 25 = 10%: an 8% price return plus a 2% income return.`],
    [`把一年後的 1,100 元以 10% 換算成今天的 1,000 元，這時 10% 被用作甚麼？`, `Turning $1,100 due in a year into $1,000 today at 10% uses the 10% as…`,
      [[`要求回報`, `a required return`], [`機會成本`, `an opportunity cost`], [`貼現率`, `a discount rate`]], 2,
      `把將來的現金流換算成現值，所用的比率就是貼現率。`, `The rate used to turn a future cash flow into a present value is a discount rate.`],
    [`實際無風險利率是 2%，預期通脹是 3%。按費雪關係以乘法計算，名義無風險利率是多少？`, `The real risk-free rate is 2% and expected inflation 3%. Using the multiplicative Fisher relation, the nominal risk-free rate is…`,
      [[`5.06%`, `5.06%`], [`5.00%`, `5.00%`], [`6.00%`, `6.00%`]], 0,
      `1.02 × 1.03 − 1 = 5.06%；5.00% 只是相加的近似值。`, `1.02 × 1.03 − 1 = 5.06%; 5.00% is only the additive approximation.`],
    [`哪一種溢價補償借款人可能不按時、足額還本付息？`, `Which premium compensates for the chance a borrower fails to pay in full and on time?`,
      [[`流動性溢價`, `The liquidity premium`], [`違約風險溢價`, `The default risk premium`], [`到期溢價`, `The maturity premium`]], 1,
      `違約風險溢價補償信貸風險。`, `The default risk premium compensates for credit risk.`],
    [`其他條件相同，以下哪一張債券的要求回報最高？`, `Other things equal, which bond has the highest required return?`,
      [[`很少成交、低評級的 10 年期企業債券`, `A thinly traded, low-rated 10-year corporate bond`], [`交易活躍的 10 年期政府債券`, `An actively traded 10-year government bond`], [`交易活躍的 1 年期政府債券`, `An actively traded 1-year government bond`]], 0,
      `它同時有違約風險溢價、流動性溢價和到期溢價。`, `It carries default, liquidity and maturity premiums all at once.`],
    [`名義回報是 8%，通脹是 3%。實際回報最接近多少？`, `The nominal return is 8% and inflation 3%. The real return is closest to…`,
      [[`5.24%`, `5.24%`], [`5.00%`, `5.00%`], [`4.85%`, `4.85%`]], 2,
      `1.08 ÷ 1.03 − 1 = 4.85%。`, `1.08 ÷ 1.03 − 1 = 4.85%.`],
    [`評估基金經理的投資能力時，最適合用哪一種回報？`, `Which return is best for judging a fund manager's investment skill?`,
      [[`總回報`, `The gross return`], [`稅後回報`, `The after-tax return`], [`淨回報`, `The net return`]], 0,
      `總回報未扣管理和行政費用，最能反映投資決定本身的成績。`, `The gross return is before management and administration fees, so it best reflects the investment decisions themselves.`],
    [`投資 200,000 元，其中 100,000 元以 4% 借入。投資回報是 10%，自有資本的回報是多少？`, `You invest $200,000, borrowing $100,000 at 4%. The investment returns 10%. What is the return on your own capital?`,
      [[`14%`, `14%`], [`16%`, `16%`], [`20%`, `20%`]], 1,
      `10% + (100 ÷ 100) × (10% − 4%) = 16%。`, `10% + (100 ÷ 100) × (10% − 4%) = 16%.`]
  ],
  terms: [
    [`持有期回報`, `Holding period return (HPR)`, `持有期間的價格變動加收入，除以期初價格。`, `The price change plus income over the holding period, divided by the starting price.`],
    [`價格回報`, `Price return`, `只計價格變動的回報。`, `The return from the price change alone.`],
    [`收入回報`, `Income return`, `股息、利息等收入除以期初價格。`, `Income such as dividends or interest divided by the starting price.`],
    [`已實現回報`, `Realized return`, `已經發生的歷史回報。`, `A historical return that has actually occurred.`],
    [`預期回報`, `Expected return`, `按對未來的估計計算的平均回報。`, `The average return estimated from a view of the future.`],
    [`要求回報`, `Required rate of return`, `投資者願意投資所要求的最低回報。`, `The minimum return an investor needs before investing.`],
    [`貼現率`, `Discount rate`, `把將來現金流換算成現值所用的比率。`, `The rate used to turn future cash flows into present values.`],
    [`實際無風險利率`, `Real risk-free rate`, `沒有通脹和風險時，延遲消費所要求的回報。`, `The return for postponing consumption with no inflation and no risk.`],
    [`名義無風險利率`, `Nominal risk-free rate`, `實際無風險利率加上預期通脹。`, `The real risk-free rate plus expected inflation.`],
    [`費雪關係`, `Fisher relation`, `(1 + 名義利率) = (1 + 實際利率)(1 + 預期通脹)。`, `(1 + nominal rate) = (1 + real rate)(1 + expected inflation).`],
    [`違約風險溢價`, `Default risk premium`, `補償借款人可能違約的額外回報。`, `Extra return for the chance the borrower defaults.`],
    [`流動性溢價`, `Liquidity premium`, `補償難以按公平價格迅速賣出的額外回報。`, `Extra return for being hard to sell quickly at a fair price.`],
    [`到期溢價`, `Maturity premium`, `補償長年期工具價格對利率較敏感的額外回報。`, `Extra return because longer maturities are more sensitive to interest rates.`],
    [`股票風險溢價`, `Equity risk premium`, `股票預期回報高於無風險利率的部分。`, `The amount by which the expected return on shares exceeds the risk-free rate.`],
    [`總回報（扣費前）`, `Gross return`, `扣除管理和行政費用之前的回報。`, `The return before management and administration fees.`],
    [`淨回報`, `Net return`, `扣除所有費用後的回報。`, `The return after all fees.`],
    [`實際回報`, `Real return`, `扣除通脹後的回報，反映購買力的變化。`, `The return after inflation: the change in purchasing power.`],
    [`槓桿回報`, `Leveraged return`, `部分以借款投資時，自有資本的回報。`, `The return on the investor's own capital when part of the position is borrowed.`]
  ]
});
