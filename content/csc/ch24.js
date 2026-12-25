/* CSC · Section 8 · Chapter 24 — Canadian taxation (original content) */
IF.addModule({
  id: 'ch24',
  intro: [
    `稅務會直接影響投資者最終留下多少回報。本章介紹加拿大稅制的基本概念、各種投資收入的課稅方法、RRSP、TFSA、FHSA 和 RESP 等登記計劃，以及常見的稅務規劃方法。所列的稅率和限額是 2026 年的數字，每年都可能調整。`,
    `Tax directly affects how much of a return investors keep. This chapter covers the basics of the Canadian tax system, how each kind of investment income is taxed, registered plans such as the RRSP, TFSA, FHSA and RESP, and common tax planning ideas. Rates and limits shown are for 2026 and may change each year.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`加拿大稅制的基本概念`, `Basics of the Canadian tax system`],
      blocks: [
        ['p', `加拿大的個人所得稅由聯邦和省（或地區）兩級政府徵收；除魁北克另設省稅表外，其他省份的稅都在同一份報稅表上計算，由加拿大稅務局（CRA）徵收。加拿大稅務居民要就<b>全球收入</b>繳稅。個人報稅的截止日期一般是翌年 4 月 30 日；自僱人士可以在 6 月 15 日前報稅，但欠稅仍要在 4 月 30 日前繳付。`,
              `Canadian personal income tax is levied by the federal and provincial (or territorial) governments; except in Quebec, which has its own return, provincial tax is calculated on the same return and collected by the Canada Revenue Agency (CRA). Canadian residents are taxed on their <b>worldwide income</b>. Individuals usually file by April 30 of the following year; self-employed people may file by June 15, but any balance owing is still due April 30.`],
        ['tbl', {
          head: [[`2026 年應課稅收入`, `2026 taxable income`], [`聯邦稅率`, `Federal rate`]],
          rows: [
            [[`首 58,523 元`, `First $58,523`], `14%`],
            [[`58,523 元至 117,045 元`, `$58,523 to $117,045`], `20.5%`],
            [[`117,045 元至 181,440 元`, `$117,045 to $181,440`], `26%`],
            [[`181,440 元至 258,482 元`, `$181,440 to $258,482`], `29%`],
            [[`超過 258,482 元`, `Over $258,482`], `33%`]
          ]
        }],
        ['p', `加拿大採用<b>累進稅制</b>：每一級稅率只適用於該級別內的收入。<b>邊際稅率</b>是下一元收入要繳的稅率（聯邦加省），用來評估投資決定；<b>平均稅率</b>是總稅款除以總收入，一定低於最高的邊際稅率。<b>扣減</b>（例如 RRSP 供款）減少應課稅收入，節省的稅等於扣減額乘以邊際稅率；<b>稅收抵免</b>（例如基本個人免稅額、股息稅收抵免）則直接減少應繳稅款。`,
              `Canada's tax is <b>progressive</b>: each rate applies only to income within its bracket. The <b>marginal rate</b> is the combined federal and provincial rate on the next dollar of income and is what matters for investment decisions; the <b>average rate</b> is total tax divided by total income and is always below the top marginal rate. <b>Deductions</b>, such as RRSP contributions, reduce taxable income, saving tax at the marginal rate; <b>tax credits</b>, such as the basic personal amount or the dividend tax credit, reduce tax payable directly.`],
        ['ex', `例子：邊際和平均稅率（只計聯邦）`, `Example: marginal and average rates (federal only)`,
              `應課稅收入 90,000 元的人，聯邦稅（未計抵免）= 58,523 × 14% + (90,000 − 58,523) × 20.5% = 8,193.22 + 6,452.79 = 14,646.01 元。他的聯邦邊際稅率是 20.5%，平均稅率約為 16.3%。如果他多賺 1,000 元利息，要多繳 205 元聯邦稅（另加省稅）。`,
              `With taxable income of $90,000, federal tax before credits = 58,523 × 14% + (90,000 − 58,523) × 20.5% = 8,193.22 + 6,452.79 = $14,646.01. The federal marginal rate is 20.5% and the average rate about 16.3%. An extra $1,000 of interest costs $205 more federal tax, plus provincial tax.`],
        ['key', `收入的種類決定課稅方法：<b>受僱收入</b>和<b>業務收入</b>全數課稅；投資產生的<b>財產收入</b>（利息、股息、租金）按種類各有規則；<b>資本增值</b>只有一部分課稅。同樣的稅前回報，稅後結果可以相差很遠。`,
                `The kind of income determines how it is taxed: <b>employment</b> and <b>business income</b> are fully taxed; <b>property income</b> from investments (interest, dividends, rent) follows its own rules by type; and only part of a <b>capital gain</b> is taxed. The same pre-tax return can leave very different after-tax results.`]
      ]
    },
    {
      id: 'l2',
      title: [`投資收入的課稅`, `How investment income is taxed`],
      blocks: [
        ['ul', [`<b>利息</b>：全數按邊際稅率課稅。複利投資（例如多年期的複利 GIC）的利息要每年按應計基礎申報，即使還未收到。`,
                `<b>加拿大公司的股息</b>：<b>合資格股息</b>（主要來自上市公司）先加計 38%（gross-up），再扣除加計後金額 15.0198% 的聯邦<b>股息稅收抵免</b>；<b>非合資格股息</b>（主要來自小型私人公司）加計 15%，抵免 9.0301%。省亦有自己的股息稅收抵免。`,
                `<b>外國股息</b>：沒有股息稅收抵免，全數課稅；外國預扣的稅一般可以申請外國稅收抵免。`,
                `<b>資本增值</b>：出售價減調整成本基礎（ACB）和出售開支，<b>一半</b>計入應課稅收入（政府在 2025 年 3 月取消了提高計入比率的建議）。`],
               [`<b>Interest</b>: fully taxed at the marginal rate. On compounding investments, such as multi-year compound GICs, interest must be reported each year as it accrues, even if not yet received.`,
                `<b>Dividends from Canadian corporations</b>: <b>eligible dividends</b>, mainly from public companies, are grossed up by 38%, then a federal <b>dividend tax credit</b> of 15.0198% of the grossed-up amount applies; <b>non-eligible dividends</b>, mainly from small private companies, are grossed up 15% with a 9.0301% credit. Provinces have their own dividend credits too.`,
                `<b>Foreign dividends</b>: no dividend tax credit, fully taxable; foreign tax withheld can usually be claimed as a foreign tax credit.`,
                `<b>Capital gains</b>: proceeds less the adjusted cost base (ACB) and selling costs; <b>half</b> is included in taxable income (the government cancelled its proposed higher inclusion rate in March 2025).`]],
        ['w', 'invtax', { title: [`1,000 元投資收入要繳多少聯邦稅？`, `Federal tax on $1,000 of investment income`], amt: 1000, rate: 29 }],
        ['h3', `資本虧損`, `Capital losses`],
        ['p', `資本虧損的一半是<b>可扣減資本虧損</b>，只可以抵銷應課稅資本增值，不可以抵銷其他收入（納稅人身故的年度除外）。當年用不完的淨資本虧損可以<b>追溯三年</b>或<b>無限期向後結轉</b>。<b>表面虧損</b>規則：如果在出售前後 30 天內，你（或配偶、你控制的公司，或你的 RRSP 或 TFSA）買回相同的證券並在第 30 天仍然持有，虧損不可以扣減，而是加入新買入證券的 ACB。`,
              `Half of a capital loss is an <b>allowable capital loss</b>, usable only against taxable capital gains, not other income (except in the year of death). Unused net capital losses can be <b>carried back three years</b> or <b>forward indefinitely</b>. Under the <b>superficial loss</b> rule, if you (or your spouse, a company you control, or your RRSP or TFSA) buy the same security within 30 days before or after the sale and still hold it on day 30, the loss is denied and added to the ACB of the new purchase.`],
        ['ul', [`<b>可扣減的開支</b>：為賺取投資收入而借款的利息（例如投資貸款），以及非登記戶口的投資顧問費（不包括交易佣金，佣金計入成本或從出售所得扣除）。`,
                `<b>收入歸屬規則</b>：把資金送給或以低於規定利率借給配偶或未成年子女，相關投資收入一般會歸屬回原本的出資人課稅。`],
               [`<b>Deductible expenses</b>: interest on money borrowed to earn investment income (such as an investment loan), and investment counsel fees in non-registered accounts (not commissions, which adjust cost or proceeds).`,
                `<b>Attribution rules</b>: giving money to a spouse or minor child, or lending it below the prescribed rate, generally attributes the investment income back to the person who provided the funds.`]]
      ]
    },
    {
      id: 'l3',
      title: [`登記計劃`, `Registered plans`],
      blocks: [
        ['tbl', {
          head: [[`計劃`, `Plan`], [`供款`, `Contributions`], [`提款`, `Withdrawals`], [`2026 年的主要限額`, `Main 2026 limits`]],
          rows: [
            [[`註冊退休儲蓄計劃（RRSP）`, `RRSP`], [`可扣稅`, `Deductible`], [`全數課稅`, `Fully taxable`], [`上年賺取收入的 18%，上限 33,810 元（2027 年 35,390 元），減退休金調整；未用額度可以結轉`, `18% of prior-year earned income to $33,810 ($35,390 for 2027), less pension adjustments; unused room carries forward`]],
            [[`免稅儲蓄戶口（TFSA）`, `TFSA`], [`不可扣稅`, `Not deductible`], [`免稅；提款額在翌年加回額度`, `Tax-free; amounts withdrawn are added back to room the next year`], [`每年 7,000 元（2027 年 7,500 元）；自 2009 年起一直符合資格的人累積額度 109,000 元`, `$7,000 a year ($7,500 for 2027); $109,000 cumulative for someone eligible since 2009`]],
            [[`首次置業免稅儲蓄戶口（FHSA）`, `FHSA`], [`可扣稅`, `Deductible`], [`用於購買首個住所時免稅`, `Tax-free when used to buy a first home`], [`每年 8,000 元，終身 40,000 元；未用額度最多結轉 8,000 元`, `$8,000 a year, $40,000 lifetime; up to $8,000 of unused room carries forward`]],
            [[`註冊教育儲蓄計劃（RESP）`, `RESP`], [`不可扣稅`, `Not deductible`], [`本金不課稅；增長和政府資助以教育資助金形式付給學生，由學生課稅`, `Contributions return untaxed; growth and grants are paid as educational assistance payments, taxed to the student`], [`每名受益人終身 50,000 元；加拿大教育儲蓄資助金（CESG）為每年首 2,500 元供款提供 20%（500 元），終身 7,200 元`, `$50,000 lifetime per beneficiary; the CESG adds 20% on the first $2,500 a year ($500), $7,200 lifetime`]]
          ]
        }],
        ['h3', `RRSP 的其他規則`, `More RRSP rules`],
        ['ul', [`2026 稅務年度的供款期限是 2027 年 3 月 1 日（年結後 60 天）。超額供款超過 2,000 元的部分，每月要繳 1% 的罰稅。`,
                `<b>配偶 RRSP</b>：由收入較高的一方供款並扣稅，退休時由收入較低的配偶提款課稅，達到分攤收入的效果；但在最後一次供款後的三個曆年內提款，會歸屬回供款人課稅。`,
                `提款時金融機構要預扣稅（魁北克以外）：5,000 元或以下 10%，5,000 至 15,000 元 20%，超過 15,000 元 30%；實際稅款在報稅時結算，而且提款的供款額度不會恢復。`,
                `<b>購屋計劃</b>（HBP）：首次置業人士可以免稅提取最多 60,000 元，分 15 年還款；首次提款在 2022 至 2025 年的，還款期延至第五年才開始，2026 年 4 月的春季經濟更新建議把這項安排延長至 2028 年底前的首次提款。<b>終身學習計劃</b>（LLP）每年最多 10,000 元，總額 20,000 元。`,
                `RRSP 要在年滿 71 歲那年年底前轉為<b>註冊退休收入基金</b>（RRIF）或購買年金，或者提取（全數課稅）。RRIF 每年要提取最低金額。`],
               [`The deadline for 2026 contributions is March 1, 2027 (60 days after year-end). Over-contributions beyond a $2,000 cushion are taxed at 1% a month.`,
                `<b>Spousal RRSP</b>: the higher earner contributes and deducts, and the lower-income spouse withdraws and pays tax in retirement, splitting income; but withdrawals within three calendar years of the last contribution are attributed back to the contributor.`,
                `Withdrawals have tax withheld (outside Quebec): 10% up to $5,000, 20% from $5,000 to $15,000, 30% above $15,000; the actual tax is settled on the return, and the contribution room is not restored.`,
                `<b>Home Buyers' Plan (HBP)</b>: first-time buyers can withdraw up to $60,000 tax-free and repay over 15 years; for first withdrawals in 2022 to 2025 repayment starts in the fifth year, and the April 2026 Spring Economic Update proposed extending this to first withdrawals up to the end of 2028. The <b>Lifelong Learning Plan (LLP)</b> allows up to $10,000 a year, $20,000 in total.`,
                `By the end of the year you turn 71, an RRSP must become a <b>registered retirement income fund (RRIF)</b> or buy an annuity, or be withdrawn (fully taxable). RRIFs require a minimum withdrawal each year.`]],
        ['w', 'rrsptfsa', { title: [`RRSP 還是 TFSA？`, `RRSP or TFSA?`], pre: 10000, t0: 40, t1: 30, r: 6, n: 25 }],
        ['warn', `TFSA 的超額供款每月要繳 1% 的罰稅；同一年內提款後再存入，如果沒有足夠額度，也會被視為超額供款。在 TFSA 或 RRSP 內虧損，不可以作資本虧損扣減。`,
                 `TFSA over-contributions are taxed at 1% a month; withdrawing and re-depositing in the same year without enough room also counts as an over-contribution. Losses inside a TFSA or RRSP cannot be claimed as capital losses.`]
      ]
    },
    {
      id: 'l4',
      title: [`稅務規劃`, `Tax planning`],
      blocks: [
        ['p', `稅務規劃的目標是合法地減少、延遲或分攤稅款，而不是讓稅務考慮凌駕投資決定。常見的方法包括：`,
              `Tax planning aims to reduce, defer or split tax legally, without letting tax override sound investment decisions. Common approaches include:`],
        ['ul', [`<b>資產擺放</b>（asset location）：把稅率最高的利息收入放在 RRSP 或 TFSA 內，把可享股息稅收抵免的加拿大股票和資本增值放在非登記戶口。預期增長最高的資產放在 TFSA，增長完全免稅。`,
                `<b>收入分攤</b>：配偶 RRSP；65 歲或以上可以把最多一半的合資格退休金收入分給配偶申報；以規定利率借錢給配偶投資，避開歸屬規則。`,
                `<b>稅務虧損賣出</b>：在年底前賣出有虧損的投資，抵銷當年已實現的資本增值，但要留意表面虧損規則。在 T+1 交收下，交易要在年內最後一個營業日之前一個營業日成交，才會在當年交收。`,
                `<b>延遲課稅</b>：RRSP 和 FHSA 的扣稅，以及持有有升幅的投資而不出售。`],
               [`<b>Asset location</b>: hold heavily taxed interest income in an RRSP or TFSA, and keep Canadian shares (with the dividend tax credit) and capital gains in non-registered accounts. Put the highest-growth assets in the TFSA so the growth is completely tax-free.`,
                `<b>Income splitting</b>: spousal RRSPs; from age 65, splitting up to half of eligible pension income with a spouse; lending to a spouse at the prescribed rate to avoid attribution.`,
                `<b>Tax-loss selling</b>: selling losing investments before year-end to offset gains realized that year, minding the superficial loss rule. With T+1 settlement, the trade must happen at least one business day before the year's last business day to settle in the year.`,
                `<b>Deferral</b>: RRSP and FHSA deductions, and holding appreciated investments rather than selling.`]],
        ['w', 'sort', {
          title: [`把投資放在最合適的戶口`, `Put each investment in the best account`],
          cats: [[`RRSP 或 TFSA`, `RRSP or TFSA`], [`非登記戶口較合適`, `Non-registered is fine`]],
          items: [
            { t: [`五年期 GIC，每年利息 4%`, `A five-year GIC paying 4% interest`], c: 0, x: [`利息全數課稅，放在登記戶口可以避免每年課稅。`, `Interest is fully taxed, so a registered account avoids the annual tax.`] },
            { t: [`長期持有的加拿大銀行股`, `Canadian bank shares held for the long term`], c: 1, x: [`合資格股息享有股息稅收抵免，資本增值只有一半課稅。`, `Eligible dividends get the dividend tax credit and only half of gains is taxed.`] },
            { t: [`高收益公司債券基金`, `A high-yield corporate bond fund`], c: 0, x: [`收入主要是利息，稅務效率低。`, `Income is mostly interest, which is tax-inefficient.`] },
            { t: [`很少分派的加拿大股票指數 ETF`, `A Canadian equity index ETF with small distributions`], c: 1, x: [`分派少、以資本增值為主，在非登記戶口的稅務效率較高。`, `Small distributions and mostly capital gains make it tax-efficient outside registered plans.`] }
          ]
        }],
        ['ca', `納稅人身故時，一般被視為以市值出售所有資本財產（<b>視作出售</b>），未實現的資本增值要在最後一份報稅表中課稅；RRSP 和 RRIF 的全部價值亦要計入收入。轉移給配偶或配偶信託可以延遲課稅；指定配偶為 RRSP 或 RRIF 的受益人，可以把計劃免稅轉入配偶的計劃。TFSA 可以指定配偶為「繼承持有人」。`,
               `At death, a taxpayer is generally deemed to sell all capital property at market value (a <b>deemed disposition</b>), taxing unrealized gains on the final return, and the full value of RRSPs and RRIFs is included in income. Transfers to a spouse or spousal trust defer the tax; naming a spouse as RRSP or RRIF beneficiary allows a tax-free rollover to the spouse's plan. A TFSA can name a spouse as "successor holder".`]
      ]
    }
  ],
  quiz: [
    [`一位投資者的聯邦加省邊際稅率是 43%，平均稅率是 28%。他多收 1,000 元利息，要多繳多少稅？`, `An investor's combined marginal rate is 43% and average rate 28%. How much more tax does an extra $1,000 of interest cost?`,
      [[`280 元`, `$280`], [`430 元`, `$430`], [`715 元`, `$715`], [`150 元`, `$150`]], 1,
      `額外收入按邊際稅率課稅：1,000 × 43% = 430 元。平均稅率只反映整體負擔，不適用於評估額外收入。`,
      `Extra income is taxed at the marginal rate: 1,000 × 43% = $430. The average rate shows the overall burden, not the cost of an extra dollar.`],
    [`一位投資者收到 1,000 元合資格加拿大股息。計入應課稅收入的金額是：`, `An investor receives $1,000 of eligible Canadian dividends. The amount included in taxable income is:`,
      [[`500 元`, `$500`], [`1,000 元`, `$1,000`], [`1,150 元`, `$1,150`], [`1,380 元`, `$1,380`]], 3,
      `合資格股息加計 38%：1,000 × 1.38 = 1,380 元，然後再扣除股息稅收抵免。1,150 元是非合資格股息的加計（15%）。`,
      `Eligible dividends are grossed up 38%: 1,000 × 1.38 = $1,380, before the dividend tax credit. $1,150 is the non-eligible gross-up of 15%.`],
    [`一位投資者以 20,000 元出售 ACB 為 12,000 元的股票，佣金 100 元。應課稅資本增值是：`, `An investor sells shares with an ACB of $12,000 for $20,000, paying a $100 commission. The taxable capital gain is:`,
      [[`8,000 元`, `$8,000`], [`7,900 元`, `$7,900`], [`3,950 元`, `$3,950`], [`4,000 元`, `$4,000`]], 2,
      `資本增值 = 20,000 − 12,000 − 100 = 7,900 元；一半計入收入，即 3,950 元。`,
      `Capital gain = 20,000 − 12,000 − 100 = $7,900; half is taxable, $3,950.`],
    [`一位投資者在 12 月 1 日虧本賣出某股票，12 月 20 日在他的 TFSA 買回同一股票並一直持有。結果是：`, `An investor sells a stock at a loss on December 1 and buys it back in his TFSA on December 20, still holding it. The result is:`,
      [[`虧損可以照常在當年扣減`, `The loss is deductible this year as usual`], [`屬表面虧損，不可以扣減`, `It is a superficial loss and is denied`], [`虧損可以用來抵銷受僱收入`, `The loss can offset his employment income`], [`虧損會自動轉入 TFSA 計算`, `The loss is moved into the TFSA for him`]], 1,
      `在出售前後 30 天內由本人或其 RRSP、TFSA 買回相同證券，構成表面虧損。由於買回發生在 TFSA，虧損亦不能加入新股份的 ACB，等於永久損失。`,
      `Buying the same security within 30 days, including in his own TFSA, makes it a superficial loss. Since the repurchase is in a TFSA, the loss cannot even be added to the new ACB, so it is lost for good.`],
    [`一位客戶上年的賺取收入是 150,000 元，沒有退休金調整。他 2026 年新增的 RRSP 額度是：`, `A client earned $150,000 last year and has no pension adjustment. His new 2026 RRSP room is:`,
      [[`27,000 元`, `$27,000`], [`33,810 元`, `$33,810`], [`35,390 元`, `$35,390`], [`18,000 元`, `$18,000`]], 0,
      `新增額度 = 150,000 × 18% = 27,000 元，低於 2026 年 33,810 元的上限，所以是 27,000 元。`,
      `New room = 18% × 150,000 = $27,000, which is below the 2026 cap of $33,810.`],
    [`一位客戶 2026 年 3 月從 TFSA 提取 10,000 元，同年 6 月想存回 10,000 元，但當年沒有其他剩餘額度。結果是：`, `A client withdraws $10,000 from her TFSA in March 2026 and wants to put it back in June, with no other room left this year. The result is:`,
      [[`可以隨時存回，沒有任何問題`, `She can redeposit any time with no problem`], [`存回的金額屬超額供款，要繳罰稅`, `The redeposit is an over-contribution, taxed monthly`], [`3 月的提款要全數課稅`, `The March withdrawal becomes fully taxable`], [`她會永久失去這 10,000 元的額度`, `She permanently loses that $10,000 of room`]], 1,
      `TFSA 的提款額要到翌年 1 月 1 日才加回額度；同年存回而沒有額度，會變成超額供款。`,
      `TFSA withdrawals are added back to room only on January 1 of the next year; redepositing in the same year without room is an over-contribution.`],
    [`一位子女每年獲存入 RESP 2,500 元。每年可以得到的基本加拿大教育儲蓄資助金（CESG）是：`, `A child's RESP receives $2,500 a year. The basic CESG each year is:`,
      [[`250 元`, `$250`], [`500 元`, `$500`], [`1,000 元`, `$1,000`], [`7,200 元`, `$7,200`]], 1,
      `基本 CESG 是首 2,500 元供款的 20%，即 500 元；每名受益人終身上限 7,200 元。`,
      `The basic CESG is 20% of the first $2,500, or $500; the lifetime limit per beneficiary is $7,200.`],
    [`從稅務角度，以下哪一項最適合放在 RRSP 或 TFSA 內？`, `From a tax point of view, which holding is best kept in an RRSP or TFSA?`,
      [[`派發合資格股息的加拿大股票`, `Canadian shares paying eligible dividends`], [`支付利息的債券`, `Interest-paying bonds`], [`很少分派的股票 ETF`, `An equity ETF with tiny distributions`], [`長期持有、不派息的增長股`, `A non-dividend growth stock held long term`]], 1,
      `利息全數按邊際稅率課稅，稅務效率最低，最適合放在登記戶口。加拿大股息和資本增值在非登記戶口已有稅務優惠。`,
      `Interest is fully taxed at the marginal rate, the least tax-efficient, so it suits registered accounts; Canadian dividends and capital gains are already taxed favourably outside them.`]
  ],
  terms: [
    [`邊際稅率`, `Marginal tax rate`, `下一元收入要繳的聯邦加省稅率。`, `The combined federal and provincial rate on the next dollar of income.`],
    [`平均稅率`, `Average tax rate`, `總稅款除以總收入。`, `Total tax divided by total income.`],
    [`稅收抵免`, `Tax credit`, `直接減少應繳稅款的金額。`, `An amount that reduces tax payable directly.`],
    [`股息加計`, `Dividend gross-up`, `計稅時把加拿大股息調高至估計的公司稅前盈利。`, `Increasing a Canadian dividend to an estimate of pre-tax corporate earnings for tax.`],
    [`股息稅收抵免`, `Dividend tax credit`, `抵銷公司已繳稅款、減輕股息雙重徵稅的抵免。`, `A credit offsetting tax the corporation paid, easing double taxation of dividends.`],
    [`應課稅資本增值`, `Taxable capital gain`, `計入應課稅收入的資本增值部分，目前是一半。`, `The part of a capital gain included in income, currently half.`],
    [`表面虧損`, `Superficial loss`, `在出售前後 30 天內買回相同證券而不可扣減的虧損。`, `A denied loss where the same security is bought back within 30 days.`],
    [`收入歸屬規則`, `Attribution rules`, `把送給或低息借給配偶或子女的資金所產生的收入，歸回出資人課稅的規則。`, `Rules taxing income on money given or lent cheaply to family back to the provider.`],
    [`配偶 RRSP`, `Spousal RRSP`, `由一方供款扣稅、由配偶提款課稅的 RRSP。`, `An RRSP one spouse funds and deducts, from which the other withdraws.`],
    [`購屋計劃`, `Home Buyers' Plan`, `容許首次置業人士從 RRSP 免稅提取最多 60,000 元、分期還款的計劃。`, `Lets first-time buyers withdraw up to $60,000 from an RRSP tax-free and repay over time.`],
    [`首次置業免稅儲蓄戶口`, `FHSA`, `供款可扣稅、用於購買首個住所時提款免稅的戶口。`, `An account with deductible contributions and tax-free withdrawals for a first home.`],
    [`加拿大教育儲蓄資助金`, `CESG`, `政府按 RESP 供款提供的資助，基本為首 2,500 元的 20%。`, `A government grant on RESP contributions, basically 20% of the first $2,500.`],
    [`資產擺放`, `Asset location`, `按稅務效率決定把資產放在哪類戶口。`, `Choosing which account holds each asset for tax efficiency.`],
    [`視作出售`, `Deemed disposition`, `在身故等情況下被視為以市值出售資產並計算資本增值。`, `Being treated as selling assets at market value, as on death.`]
  ]
});
