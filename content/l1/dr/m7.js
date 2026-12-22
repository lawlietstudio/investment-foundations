/* CFA Level I · Derivatives · LM7 — Pricing and Valuation of Interest Rate and Other Swaps (original content) */
IF.addModule({
  id: 'dr7',
  intro: [
    `利率掉期是全球規模最大的衍生工具市場。本單元說明掉期怎樣類似一系列遠期合約、兩者有甚麼不同，區分掉期的「價格」（固定掉期利率）和「價值」（開始後隨利率變動的盈虧），再介紹貨幣掉期、股票掉期和總回報掉期。`,
    `Interest rate swaps are the largest derivatives market in the world. This module explains how a swap resembles a series of forward contracts and how it differs, distinguishes a swap's "price", the fixed swap rate, from its "value", the gain or loss as rates move after initiation, and then covers currency swaps, equity swaps and total return swaps.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`掉期與一系列遠期合約`, `Swaps and a series of forward contracts`],
      blocks: [
        ['p', `在一份支付固定、收取浮動的利率掉期中，每一期的淨支付 = 名義本金 × (該期開始時定出的參考利率 − 固定掉期利率) × 期間長度。每一期看起來都像一份 FRA，所以掉期可以看作一系列遠期合約。但兩者有三點分別：`,
              `In a pay-fixed, receive-floating interest rate swap, each period's net payment = notional × (the reference rate set at the start of the period − the fixed swap rate) × the period's length. Each period looks like an FRA, so a swap can be seen as a series of forward contracts. There are three differences, though:`],
        ['ul', [`<b>同一個固定利率</b>：一系列獨立的 FRA 會各自以該期的遠期利率訂價，每份開始時價值都是零；掉期則所有期間都用同一個固定利率。`,
                `<b>個別期間的價值不是零</b>：因為遠期利率各有不同，固定利率高於某期遠期利率時，該期對支付固定方是負值，低於時是正值；只有全部加起來才等於零。`,
                `<b>結算時間</b>：掉期通常在每期期末結算（in arrears），FRA 則在期初以折現金額結算。`],
               [`<b>One fixed rate</b>: a strip of separate FRAs would each be priced at that period's forward rate and be worth zero at the start; a swap uses the same fixed rate for every period.`,
                `<b>Individual periods are not worth zero</b>: forward rates differ, so a period whose forward is below the fixed rate is worth a negative amount to the fixed payer and one whose forward is above is worth a positive amount; only the total is zero.`,
                `<b>Timing of settlement</b>: swaps usually settle at the end of each period (in arrears), while FRAs settle at the start at a discounted amount.`]],
        ['ex', `例子：把掉期拆成五份「遠期」`, `Example: splitting a swap into five "forwards"`,
              `一至五年的即期利率是 3.0%、3.4%、3.7%、3.9% 和 4.0%，五年期掉期利率 3.972%，名義本金 1,000 萬元。各年的一年期遠期利率是 3.000%、3.802%、4.303%、4.502% 和 4.401%。對支付固定方，第一年遠期低於掉期利率，該年的現值是 −94,391；第二年 −15,963；第三至五年分別是 +29,627、+45,487 和 +35,239。五項加起來剛好是零：早期的負值被後期的正值抵銷。`,
              `Spot rates for one to five years are 3.0%, 3.4%, 3.7%, 3.9% and 4.0%, the five-year swap rate is 3.972% and the notional $10 million. The one-year forward rates for each year are 3.000%, 3.802%, 4.303%, 4.502% and 4.401%. For the fixed payer, year one's forward is below the swap rate, so that year is worth −94,391 in present value; year two −15,963; years three to five +29,627, +45,487 and +35,239. The five add up to exactly zero: early negative values are offset by later positive ones.`],
        ['w', 'swap', { shift: 0 }],
        ['p', `這亦說明掉期開始後就有信用風險：上例支付固定方在早期「多付」，換取後期「多收」，如果對手方在後期違約，支付固定方就會損失。`,
              `It also shows why a swap carries credit risk from the start: in the example the fixed payer "overpays" early in exchange for "receiving more" later, so if the counterparty defaults in the later years, the fixed payer loses.`],
        ['key', `利率掉期可以看作一系列 FRA，但所有期間用同一個固定利率，所以個別期間的價值不是零，只有總和為零；掉期通常在期末結算。早期和後期價值的分佈令掉期一開始就有對手方信用風險。`,
                `An interest rate swap is like a series of FRAs but with one fixed rate for every period, so individual periods are not worth zero, only their total is; swaps usually settle in arrears. The way value is spread between early and later periods gives a swap counterparty credit risk from the start.`]
      ]
    },
    {
      id: 'l2',
      title: [`掉期的價格和價值`, `Swap price and swap value`],
      blocks: [
        ['p', `掉期的「價格」是開始時訂定的固定掉期利率，它令掉期開始時的價值為零。支付固定、收取浮動的掉期，相當於沽出一隻定息債券、買入一隻浮息票據；浮息票據在重設日的價值等於面值，所以掉期利率就是令定息債券也剛好值面值的票面利率，即平價利率：`,
              `A swap's "price" is the fixed swap rate set at the start, which makes the swap worth zero at initiation. A pay-fixed, receive-floating swap is like shorting a fixed-rate bond and buying a floating-rate note; the floater is worth par on a reset date, so the swap rate is the coupon that makes the fixed-rate bond worth par too, the par rate:`],
        ['f', [`掉期利率 = (1 − DF<sub>N</sub>) ÷ (DF<sub>1</sub> + DF<sub>2</sub> + … + DF<sub>N</sub>)`, `Swap rate = (1 − DF<sub>N</sub>) ÷ (DF<sub>1</sub> + DF<sub>2</sub> + … + DF<sub>N</sub>)`], `以折現因子計算的掉期利率`, `The swap rate from discount factors`],
        ['p', `開始之後，掉期的「價值」隨利率改變。如果餘下期限的市場掉期利率上升，支付固定方以較低的舊利率支付，掉期對他有正價值；收取固定方則有相同金額的負價值。`,
              `After initiation, the swap's "value" moves with rates. If the market swap rate for the remaining term rises, the fixed payer is paying the old, lower rate, so the swap has a positive value to the payer and an equal negative value to the receiver.`],
        ['f', [`支付固定方的價值 = (餘下期限的現時掉期利率 − 原來的固定利率) × ΣDF（餘下各期）× 名義本金`, `Value to the fixed payer = (current swap rate for the remaining term − original fixed rate) × ΣDF (remaining periods) × notional`], `開始後的掉期價值`, `Swap value after initiation`],
        ['ex', `例子：利率上升後的掉期價值`, `Example: swap value after rates rise`,
              `沿用上一課的五年期掉期，固定利率 3.972%，名義本金 1,000 萬元。剛開始後整條即期曲線上移 50 個基點，新的五年期掉期利率變成 4.469%，新的折現因子總和是 4.4206。支付固定方的價值 = (4.469% − 3.972%) × 4.4206 × 1,000 萬 ≈ +219,513 元，收取固定方的價值是 −219,513 元。`,
              `Take the five-year swap from the last lesson, with a 3.972% fixed rate on $10 million. Just after initiation the whole spot curve rises 50 bp, the new five-year swap rate is 4.469% and the new discount factors sum to 4.4206. Value to the fixed payer = (4.469% − 3.972%) × 4.4206 × $10 million ≈ +$219,513; the fixed receiver's value is −$219,513.`],
        ['w', 'swap', {}],
        ['dev', `在系統裏，掉期的估值通常分開計算兩條腿：固定腿以折現因子折現每期固定付款；浮動腿以由曲線推算的遠期利率估計每期浮動付款再折現。兩條腿現值之差就是掉期價值。曲線建構（例如以 CORRA 隔夜指數掉期報價自助推算折現曲線）一旦有誤，所有掉期的估值和風險數字都會受影響。`,
                `In systems, a swap is usually valued leg by leg: the fixed leg discounts each fixed payment with discount factors; the floating leg projects each floating payment from forward rates implied by the curve and discounts it. The difference between the two legs' present values is the swap's value. Any error in curve construction, such as bootstrapping the discount curve from CORRA overnight index swap quotes, flows into every swap valuation and risk number.`],
        ['key', `掉期的價格是令開始時價值為零的固定掉期利率，等於平價利率：(1 − DF<sub>N</sub>) ÷ ΣDF。開始後的價值隨利率改變：支付固定方的價值 = (現時掉期利率 − 原固定利率) × ΣDF × 名義本金，利率上升時對支付固定方有利。`,
                `A swap's price is the fixed swap rate that makes it worth zero at the start, equal to the par rate: (1 − DF<sub>N</sub>) ÷ ΣDF. Its value then moves with rates: value to the fixed payer = (current swap rate − original fixed rate) × ΣDF × notional, so rising rates favour the fixed payer.`]
      ]
    },
    {
      id: 'l3',
      title: [`貨幣掉期、股票掉期和總回報掉期`, `Currency, equity and total return swaps`],
      blocks: [
        ['p', `<b>貨幣掉期</b>（currency swap）：雙方在開始時交換兩種貨幣的本金，期內按各自貨幣的利率（定息或浮息）互付利息，到期時再換回本金。與利率掉期不同，貨幣掉期通常會交換本金，常用於把外幣借款轉為本國貨幣，或為海外投資對沖。`,
              `<b>Currency swaps</b>: the parties exchange principal in two currencies at the start, pay each other interest in their respective currencies (fixed or floating) during the life, and swap the principal back at maturity. Unlike interest rate swaps, currency swaps usually exchange principal; they are often used to convert foreign borrowing into the home currency or to hedge foreign investments.`],
        ['p', `<b>股票掉期</b>（equity swap）：一方支付股票、股票組合或指數的回報，另一方支付固定或浮動利率，或另一項股票的回報。<b>總回報掉期</b>（total return swap）支付的是價格變動加上股息等收入的總回報。總回報收取方在資產上升時收取升幅，下跌時則要支付跌幅，同時要支付融資利率，所以經濟上相當於以借款買入資產。<b>商品掉期</b>則交換固定和浮動的商品價格，常見於能源公司和航空公司。`,
              `<b>Equity swaps</b>: one side pays the return on a share, a basket or an index; the other pays a fixed or floating rate, or the return on another equity. A <b>total return swap</b> pays the total return, the price change plus dividends and other income. The total return receiver collects any rise in the asset and pays any fall, while also paying a funding rate, so it is economically like buying the asset with borrowed money. <b>Commodity swaps</b> exchange fixed and floating commodity prices and are common among energy companies and airlines.`],
        ['ex', `例子：總回報掉期一個季度的結算`, `Example: one quarter's settlement on a total return swap`,
              `對沖基金與銀行簽訂名義本金 1,000 萬元的指數總回報掉期，每季重設；基金收取總回報，支付 CORRA 加 50 個基點（假設 CORRA 為 2.75%，即年利率 3.25%）。一季的融資付款 = 1,000 萬 × 3.25% × 0.25 = 81,250 元。如果該季指數上升 3%、另有 0.5% 股息，基金收取 350,000 元，淨收 268,750 元；如果指數下跌 4%、股息 0.5%，總回報是 −3.5%，基金要支付 350,000 元加融資 81,250 元，共 431,250 元。`,
              `A hedge fund enters a $10 million index total return swap with a bank, reset quarterly; the fund receives the total return and pays CORRA plus 50 bp (assume CORRA is 2.75%, for 3.25% a year). One quarter's funding payment = $10 million × 3.25% × 0.25 = $81,250. If the index rises 3% in the quarter with 0.5% in dividends, the fund receives $350,000, netting $268,750; if the index falls 4% with 0.5% in dividends, the total return is −3.5%, so the fund pays $350,000 plus $81,250 of funding, $431,250 in all.`],
        ['dev', `總回報掉期的股票腿要處理公司行動：股息、拆股、供股和合併都會改變參考資產的數量或價格，系統要按合約條款調整名義股數或作出補償付款。如果參考資產是一籃子股票，每隻股票的權重和貨幣都要分開處理，重設日亦可能要按新的價格重新計算融資腿的名義金額。`,
                `A TRS equity leg must handle corporate actions: dividends, splits, rights issues and mergers change the reference asset's quantity or price, and the system must adjust the notional shares or make compensating payments under the contract terms. With a basket of shares, each stock's weight and currency must be handled separately, and on reset dates the funding leg's notional may need to be recalculated at the new prices.`],
        ['ca', `CDOR 停止公佈後，加元利率掉期主要是以 CORRA 為浮動腿的隔夜指數掉期（OIS），其報價亦是建構加元折現曲線的主要材料。`,
               `With CDOR gone, Canadian-dollar interest rate swaps are mainly overnight index swaps (OIS) with CORRA as the floating leg, and their quotes are the main input for building the Canadian-dollar discount curve.`],
        ['key', `貨幣掉期交換兩種貨幣的本金和利息；股票掉期交換股票回報與利率或另一項回報；總回報掉期的收取方得到價格變動加收入，資產下跌時要付跌幅，並支付融資利率，相當於以借款持有資產；商品掉期交換固定和浮動商品價格。`,
                `Currency swaps exchange principal and interest in two currencies; equity swaps exchange an equity return for a rate or another return; a TRS receiver gets the price change plus income, pays any fall and pays a funding rate, like holding the asset on borrowed money; commodity swaps exchange fixed and floating commodity prices.`]
      ]
    }
  ],
  quiz: [
    [`利率掉期與一系列獨立 FRA 的主要分別是甚麼？`, `What mainly distinguishes an interest rate swap from a strip of separate FRAs?`,
      [[`所有期間使用同一個固定利率`, `One fixed rate applies to every period`], [`掉期不涉及任何利率`, `A swap involves no interest rates`], [`掉期一定由交易所結算`, `Swaps are always exchange-cleared`]], 0,
      `獨立的 FRA 各自以該期的遠期利率訂價。`, `Separate FRAs are each priced at their own forward rate.`],
    [`開始時，掉期中每一期「隱含遠期」的價值是怎樣的？`, `At initiation, what are the values of the individual "forwards" inside a swap?`,
      [[`每一期都剛好等於零`, `Every one of them is exactly zero`], [`每一期都是正數`, `Every one of them is positive`], [`不一定是零，但總和為零`, `Not all zero, but they sum to zero`]], 2,
      `固定利率與各期遠期利率不同。`, `The fixed rate differs from each period's forward rate.`],
    [`兩年期折現因子 DF<sub>1</sub> = 0.97、DF<sub>2</sub> = 0.93。兩年期掉期利率約是多少？`, `Discount factors are DF<sub>1</sub> = 0.97 and DF<sub>2</sub> = 0.93. What is the two-year swap rate, approximately?`,
      [[`3.50%`, `3.50%`], [`3.68%`, `3.68%`], [`7.00%`, `7.00%`]], 1,
      `(1 − 0.93) ÷ (0.97 + 0.93) = 3.68%。`, `(1 − 0.93) ÷ (0.97 + 0.93) = 3.68%.`],
    [`利率上升後，支付固定利率一方的掉期價值會怎樣？`, `After rates rise, what happens to the swap's value for the fixed payer?`,
      [[`變為正數`, `It turns positive`], [`變為負數`, `It turns negative`], [`保持為零`, `It stays at zero`]], 0,
      `他以較低的舊利率支付，收取較高的浮動利率。`, `They pay the old, lower rate and receive higher floating rates.`],
    [`名義本金 5,000 萬，原固定利率 3.0%，餘下三年的現時掉期利率 3.4%，餘下折現因子總和 2.80。支付固定方的價值是多少？`, `Notional is 50 million, the original fixed rate 3.0%, the current three-year swap rate 3.4% and the remaining discount factors sum to 2.80. What is the swap worth to the fixed payer?`,
      [[`−560,000`, `−560,000`], [`+200,000`, `+200,000`], [`+560,000`, `+560,000`]], 2,
      `(3.4% − 3.0%) × 2.80 × 5,000 萬 = 560,000。`, `(3.4% − 3.0%) × 2.80 × 50 million = 560,000.`],
    [`支付固定、收取浮動的利率掉期，相當於甚麼組合？`, `A pay-fixed, receive-floating swap is equivalent to what?`,
      [[`買入定息債券並沽出浮息票據`, `Long a fixed-rate bond, short a floater`], [`沽出定息債券並買入浮息票據`, `Short a fixed-rate bond, long a floater`], [`同時買入兩隻定息債券`, `Long two fixed-rate bonds`]], 1,
      `支付固定像發行定息債券，收取浮動像持有浮息票據。`, `Paying fixed is like issuing a fixed-rate bond; receiving floating is like holding a floater.`],
    [`貨幣掉期與利率掉期的一個重要分別是甚麼？`, `What is a key difference between currency swaps and interest rate swaps?`,
      [[`只交換利息的差額`, `Only interest differences change hands`], [`不涉及任何貨幣`, `No currency is involved`], [`通常在開始和到期時交換本金`, `Principal is usually exchanged at start and end`]], 2,
      `利率掉期以同一貨幣計算，不交換本金。`, `Rate swaps are in one currency and exchange no principal.`],
    [`參考指數下跌時，總回報掉期的收取方要怎樣？`, `When the reference index falls, what must a TRS receiver do?`,
      [[`只收取融資利率`, `Just receive the funding rate`], [`支付跌幅並支付融資利率`, `Pay the fall and pay the funding rate`], [`不用支付任何金額`, `Pay nothing at all`]], 1,
      `經濟上相當於以借款持有資產。`, `It is economically like holding the asset on borrowed money.`]
  ],
  terms: [
    [`利率掉期`, `Interest rate swap`, `以同一名義本金交換固定和浮動利息的掉期。`, `A swap of fixed for floating interest on one notional.`],
    [`掉期利率`, `Swap rate`, `令掉期開始時價值為零的固定利率。`, `The fixed rate making a swap worth zero at the start.`],
    [`支付固定方`, `Fixed-rate payer`, `在利率掉期中支付固定利率、收取浮動利率的一方。`, `The party paying fixed and receiving floating.`],
    [`收取固定方`, `Fixed-rate receiver`, `在利率掉期中收取固定利率、支付浮動利率的一方。`, `The party receiving fixed and paying floating.`],
    [`期末結算`, `Settlement in arrears`, `在每期期末結算付款的做法。`, `Settling each period's payment at its end.`],
    [`貨幣掉期`, `Currency swap`, `交換兩種貨幣本金和利息的掉期。`, `A swap of principal and interest in two currencies.`],
    [`股票掉期`, `Equity swap`, `以股票回報交換利率或另一項回報的掉期。`, `A swap of an equity return for a rate or another return.`],
    [`商品掉期`, `Commodity swap`, `交換固定和浮動商品價格的掉期。`, `A swap of fixed for floating commodity prices.`],
    [`隔夜指數掉期`, `Overnight index swap (OIS)`, `浮動腿以隔夜利率複利計算的利率掉期。`, `A rate swap whose floating leg compounds an overnight rate.`]
  ]
});
