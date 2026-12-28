/* CFA Level II · Fixed Income · LM5 — Credit Default Swaps (original content) */
IF.addModule({
  id: 'l2fi5',
  intro: [
    `信用違約掉期（CDS）把信用風險從債券抽出來單獨買賣。本單元說明合約條款、信用事件和結算方式、定價原理，以及怎樣用 CDS 管理風險、表達對信用曲線的看法和捕捉市場之間的錯價。`,
    `A credit default swap (CDS) separates credit risk from the bond and trades it alone. This module covers contract terms, credit events and settlement, pricing principles, and using CDS to manage risk, express views on the credit curve and exploit mispricing between markets.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`合約、信用事件和結算`, `Contracts, credit events and settlement`],
      blocks: [
        ['p', `<b>保障買方</b>定期付票息，換取在信用事件發生時獲得賠償；<b>保障賣方</b>收票息，承擔信用風險。買方等於看淡信用（沽空信用），賣方等於看好信用。`, `The <b>protection buyer</b> pays a periodic coupon for compensation if a credit event occurs; the <b>protection seller</b> receives it and bears the credit risk. The buyer is short credit; the seller is long credit.`],
        ['tbl', { head: [[`種類`, `Type`], [`參考對象`, `Reference`], [`特點`, `Features`]], rows: [
          [[`單一名稱`, `Single-name`], [`一個借款人`, `One borrower`], [`任何同級或更高級的債務都可交付；按<b>最便宜可交付</b>結算`, `Any debt of equal or higher rank is deliverable; settles on the <b>cheapest to deliver</b>`]],
          [[`指數`, `Index`], [`一籃子借款人，等權`, `An equal-weighted basket`], [`流動性高；信用相關性愈高，指數保障愈貴`, `Liquid; the higher the credit correlation, the dearer the protection`]],
          [[`分層`, `Tranche`], [`指數損失的某一段`, `A slice of index losses`], [`較少使用`, `Less common`]]] }],
        ['p', `標準化合約的<b>固定票息</b>是投資級 1%、高收益 5%。市場的信用息差與固定票息不同時，由一方先付<b>前期溢價</b>補差額。`, `Standard contracts carry a <b>fixed coupon</b> of 1% for investment grade and 5% for high yield. When the market credit spread differs, one side pays an <b>upfront premium</b> to make up the difference.`],
        ['h3', `信用事件`, `Credit events`],
        ['ul', [`<b>破產</b>。`, `<b>未能付款</b>（寬限期後）。`, `<b>重組</b>：減息、減本、延期、改變優先次序等；美國的公司 CDS 一般不包括。`], [`<b>Bankruptcy</b>.`, `<b>Failure to pay</b> after a grace period.`, `<b>Restructuring</b>: cuts in interest or principal, deferral, lower seniority; generally excluded for US corporate CDS.`]],
        ['p', `由信用衍生工具決定委員會裁定事件是否發生。<b>實物結算</b>是交付債券收取面值；<b>現金結算</b>按拍賣定出的回收率支付差額，較常用。`, `A determinations committee decides whether an event has occurred. <b>Physical settlement</b> delivers the bond for par; <b>cash settlement</b>, more common, pays the shortfall at a recovery rate set by auction.`],
        ['ex', `例子：違約賠償`, `Example: a payout`, `投資者以 1,000 萬元本金買入保障，並持有同一公司債券。違約後，最便宜可交付債券在拍賣定價 32。現金賠償 = (100 − 32)% × 1,000 萬 = 680 萬。如果投資者自己的債券值 40，出售得 400 萬，合共 1,080 萬，比面值還多。`, `An investor has bought protection on $10 million and holds the company's bonds. After default, the cheapest deliverable is priced at 32 in the auction. The payout is (100 − 32)% × $10 million = $6.8 million. If the investor's own bonds are worth 40, selling them brings $4.0 million, or $10.8 million in all: more than par.`],
        ['key', `保障買方看淡信用。賠償按最便宜可交付債券的回收率計算，不是按投資者自己持有的債券。`, `The protection buyer is short credit. The payout follows the cheapest deliverable's recovery, not that of the bonds you hold.`]
      ]
    },
    {
      id: 'l2',
      title: [`定價原理`, `Pricing principles`],
      blocks: [
        ['p', `CDS 有兩邊：<b>保障腿</b>是違約時預期賠償的現值；<b>付款腿</b>是買方所付票息的現值（只在未違約時支付）。兩者差額就是前期付款。`, `A CDS has two sides. The <b>protection leg</b> is the present value of expected payouts on default; the <b>payment leg</b> is the present value of coupons, paid only while there is no default. The difference is the upfront payment.`],
        ['f', [`信用息差 ≈ 違約機率 × 違約損失率`, `Credit spread ≈ probability of default × loss given default`], `前期溢價（%）≈（信用息差 − 固定票息）× 有效息差存續期`, `Upfront premium (%) ≈ (credit spread − fixed coupon) × effective spread duration`],
        ['f', [`每 100 元的 CDS 價格 ≈ 100 − 前期溢價（%）`, `CDS price per 100 ≈ 100 − upfront premium (%)`], `正數溢價由保障買方支付`, `A positive premium is paid by the protection buyer`],
        ['ex', `例子：前期付款`, `Example: the upfront payment`, `投資級公司五年期 CDS，固定票息 1%，信用息差 1.8%，存續期 4.5，本金 1,000 萬。前期溢價 =（1.8% − 1%）× 4.5 = 3.6%，保障買方先付 36 萬。報價 96.4。`, `A five-year CDS on an investment-grade company has a 1% coupon, a 1.8% credit spread, duration of 4.5 and $10 million notional. The upfront premium is (1.8% − 1%) × 4.5 = 3.6%, so the buyer pays $360,000. The price is 96.4.`],
        ['f', [`保障買方的損益 ≈ 息差變化 × 存續期 × 本金`, `Protection buyer's gain ≈ change in spread × duration × notional`], `息差擴闊，買方獲利；收窄，賣方獲利`, `Widening benefits the buyer; narrowing the seller`],
        ['ex', `例子：息差擴闊`, `Example: spreads widen`, `上述息差升至 2.3%。買方獲利 ≈ 0.5% × 4.5 × 1,000 萬 = 22.5 萬。買方不用等待違約，可以沽出同等保障平倉套現，稱為<b>貨幣化</b>。`, `The spread rises to 2.3%. The buyer gains about 0.5% × 4.5 × $10 million = $225,000. There is no need to wait for a default: selling the same protection to a new party <b>monetises</b> the gain.`],
        ['w', 'cds', {}],
        ['key', `前期溢價 ≈（息差 − 票息）× 存續期。毋須違約，息差擴闊已令保障買方獲利。`, `Upfront ≈ (spread − coupon) × duration. The buyer gains when spreads widen, with no default needed.`]
      ]
    },
    {
      id: 'l3',
      title: [`應用：管理風險和相對價值`, `Uses: managing risk and relative value`],
      blocks: [
        ['tbl', { head: [[`觀點`, `View`], [`交易`, `Trade`]], rows: [
          [[`公司信用轉差`, `A company's credit will weaken`], [`買入保障（<b>裸 CDS</b>，不持有債券亦可）`, `Buy protection (a <b>naked CDS</b> if you hold no bond)`]],
          [[`甲公司會轉差得比乙公司多`, `A will weaken more than B`], [`買入甲的保障，沽出乙的保障（<b>長短倉信用交易</b>）`, `Buy protection on A, sell on B (<b>long/short credit trade</b>)`]],
          [[`信用曲線變陡`, `The credit curve will steepen`], [`買入長期保障，沽出短期保障`, `Buy long-term protection, sell short-term`]],
          [[`信用曲線變平`, `The credit curve will flatten`], [`買入短期保障，沽出長期保障`, `Buy short-term protection, sell long-term`]]] }],
        ['p', `CDS 可以在不出售債券的情況下，減少信用風險（例如債券流動性低、出售會觸發稅項，或不想影響與客戶的關係），亦可以沽出保障，以較少資金取得信用敞口。`, `CDS can cut credit exposure without selling the bond, useful when it is illiquid, when a sale would trigger tax or hurt a client relationship. Selling protection gains credit exposure with little capital.`],
        ['h3', `基差交易`, `Basis trades`],
        ['p', `同一公司的信用風險，在債券和 CDS 市場價格應相近。<b>CDS 基差 = CDS 息差 − 債券信用息差</b>。負基差時，買入債券，同時買入保障：收較高的債券息差，付較低的 CDS 息差，信用風險互相抵銷。`, `The same company's credit risk should cost about the same in the bond and CDS markets. <b>CDS basis = CDS spread − the bond's credit spread</b>. With a negative basis, buy the bond and buy protection: receive the wider bond spread, pay the narrower CDS spread, and the credit risk cancels.`],
        ['ex', `例子：負基差`, `Example: a negative basis`, `五年期債券孳息率 6.2%，投資者的融資成本是參考利率 4.0%，所以債券信用息差 2.2%。五年期 CDS 信用息差 1.7%，基差 −0.5%。買入債券加買入保障，每年鎖定約 0.5%，前提是融資成本不變、可以持有至到期。`, `A five-year bond yields 6.2% and the investor funds at the 4.0% reference rate, so its credit spread is 2.2%. The five-year CDS spread is 1.7%, a basis of −0.5%. Buying the bond and protection locks in about 0.5% a year, provided funding costs hold and the trade can be kept to maturity.`],
        ['h3', `資本結構和指數套利`, `Capital structure and index arbitrage`],
        ['ul', [`<b>槓桿收購</b>：公司將大量舉債，信用轉差而股價受惠。可以買入股票，同時買入 CDS 保障。`, `<b>同一公司不同債務</b>：優先與次級債的息差失衡時，可以買一沽一。`, `<b>指數套利</b>：指數 CDS 價格與成分的總價不同，可以買賣兩者獲利。`, `<b>合成債務抵押證券（CDO）</b>：以無違約債券組合加沽出 CDS 保障，複製實體信用組合。`], [`<b>Leveraged buyout</b>: heavy borrowing hurts credit while the share price gains, so buy the shares and CDS protection.`, `<b>Different debt of one company</b>: if senior and subordinated spreads are out of line, buy one and sell the other.`, `<b>Index arbitrage</b>: when an index CDS differs from the sum of its components, trade one against the other.`, `<b>Synthetic CDO</b>: default-free bonds plus sold CDS protection replicate a portfolio of credit.`]],
        ['key', `曲線變陡就買長期保障、沽短期保障。負基差就買債券加買保障。槓桿收購前，買股票加買保障。`, `For a steepening, buy long protection and sell short. For a negative basis, buy bond and protection. Ahead of an LBO, buy shares and protection.`]
      ]
    }
  ],
  quiz: [
    [`保障買方對參考公司的信用立場是？`, `What is the protection buyer's credit position?`, [[`看好（信用長倉）`, `Long credit`], [`看淡（信用短倉）`, `Short credit`], [`中立`, `Neutral`]], 1, `公司信用轉差時獲利。`, `It gains when credit worsens.`],
    [`名義本金 2,000 萬，拍賣回收率 45%。現金賠償是多少？`, `Notional is $20 million and the auction recovery rate 45%. The cash payout is:`, [[`1,100 萬`, `$11 million`], [`900 萬`, `$9 million`], [`2,000 萬`, `$20 million`]], 0, `55% × 2,000 萬。`, `55% × $20 million.`],
    [`高收益 CDS：票息 5%，信用息差 4.2%，存續期 4。誰付前期溢價，付多少？`, `A high-yield CDS has a 5% coupon, 4.2% credit spread and duration of 4. Who pays upfront, and how much?`, [[`買方付 3.2%`, `The buyer pays 3.2%`], [`買方付 0.8%`, `The buyer pays 0.8%`], [`賣方付 3.2%`, `The seller pays 3.2%`]], 2, `(4.2 − 5.0) × 4 = −3.2%：票息過高，賣方補償買方。`, `(4.2 − 5.0) × 4 = −3.2%: the coupon is too high, so the seller compensates the buyer.`],
    [`本金 500 萬，存續期 4，息差由 2.0% 收窄至 1.5%。保障賣方損益約？`, `Notional is $5 million, duration 4 and the spread narrows from 2.0% to 1.5%. The protection seller gains about:`, [[`10 萬`, `$100,000`], [`−10 萬`, `−$100,000`], [`2.5 萬`, `$25,000`]], 0, `0.5% × 4 × 500 萬 = 10 萬。`, `0.5% × 4 × $5 million = $100,000.`],
    [`你預期公司信用曲線變平。應該怎樣做？`, `You expect a company's credit curve to flatten. You should:`, [[`買長期、沽短期保障`, `Buy long, sell short-term protection`], [`買短期、沽長期保障`, `Buy short, sell long-term protection`], [`兩者都沽出`, `Sell both of them`]], 1, `短期息差會相對上升。`, `Short-term spreads will rise relative to long.`],
    [`債券信用息差 2.5%，CDS 息差 2.0%。怎樣獲利？`, `A bond's credit spread is 2.5% and the CDS spread 2.0%. How do you profit?`, [[`買債券，沽保障`, `Buy the bond, sell protection`], [`沽空債券，買保障`, `Short the bond, buy protection`], [`買債券，買保障`, `Buy the bond, buy protection`]], 2, `收 2.5%、付 2.0%，信用風險抵銷。`, `Receive 2.5%, pay 2.0%, with credit risk hedged.`],
    [`美國公司的標準 CDS 一般不包括哪項信用事件？`, `Which credit event do standard US corporate CDS generally exclude?`, [[`重組`, `Restructuring`], [`破產`, `Bankruptcy`], [`未能付款`, `Failure to pay`]], 0, `美國公司多以破產程序重組。`, `US companies mostly restructure through bankruptcy.`],
    [`市場傳出某公司將被槓桿收購。常見的資本結構交易是？`, `A company is rumoured to be an LBO target. The usual capital structure trade is:`, [[`沽股票，沽保障`, `Sell shares, sell protection`], [`買股票，買保障`, `Buy shares, buy protection`], [`買債券，沽保障`, `Buy bonds, sell protection`]], 1, `股價上升，而信用因舉債轉差。`, `Shares rise while credit worsens with the new debt.`]
  ],
  terms: [
    [`信用違約掉期`, `Credit default swap (CDS)`, `買方付款換取信用事件賠償的合約。`, `A contract paying the buyer if a credit event occurs, in return for payments.`],
    [`信用事件`, `Credit event`, `觸發 CDS 賠償的事件，例如破產或未能付款。`, `An event triggering a CDS payout, such as bankruptcy or failure to pay.`],
    [`最便宜可交付債券`, `Cheapest-to-deliver`, `可用作結算的債務中價格最低者。`, `The lowest-priced debt eligible for settlement.`],
    [`前期溢價`, `Upfront premium`, `補償信用息差與固定票息差額的首付款。`, `The initial payment covering the gap between credit spread and fixed coupon.`],
    [`裸 CDS`, `Naked CDS`, `沒有持有參考債務而買入的保障。`, `Protection bought without owning the reference debt.`],
    [`基差交易`, `Basis trade`, `利用債券與 CDS 息差差異獲利的交易。`, `A trade exploiting the gap between bond and CDS spreads.`]
  ]
});
