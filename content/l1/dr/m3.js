/* CFA Level I · Derivatives · LM3 — Derivative Benefits, Risks, and Issuer and Investor Uses (original content) */
IF.addModule({
  id: 'dr3',
  intro: [
    `衍生工具令風險可以轉移、資訊可以更快反映在價格上、交易成本更低；但它的槓桿、複雜性和對手方風險，亦曾經造成巨大損失。本單元分析衍生工具的好處和風險，再比較發行人（企業）和投資者怎樣使用衍生工具，包括企業的對沖會計。`,
    `Derivatives let risk be transferred, let information reach prices faster and cut trading costs; but their leverage, complexity and counterparty risk have also caused huge losses. This module weighs the benefits and risks of derivatives, then compares how issuers (companies) and investors use them, including hedge accounting for companies.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`衍生工具的好處`, `Benefits of derivatives`],
      blocks: [
        ['ul', [`<b>風險分配、轉移和管理</b>：不想承擔某種風險的一方（對沖者），可以把它轉移給願意承擔並收取回報的一方，例如出口商鎖定匯率，農民鎖定農產品價格。`,
                `<b>資訊發現</b>：期貨和期權價格反映市場對未來價格和波動的看法。期貨價格顯示預期的商品價格或利率；期權價格隱含市場預期的波動率。`,
                `<b>操作上的優勢</b>：交易成本低、流動性高、容易沽空，而且只需少量資金就可以承擔大額風險，比在現貨市場買賣更快、更便宜。`,
                `<b>提升市場效率</b>：衍生工具與現貨市場之間的套利，令兩者的錯價很快被修正。`],
               [`<b>Risk allocation, transfer and management</b>: a party that does not want a risk, a hedger, can pass it to one willing to bear it for a reward, as when an exporter locks in an exchange rate or a farmer a crop price.`,
                `<b>Information discovery</b>: futures and option prices reveal the market's views on future prices and volatility. Futures show expected commodity prices or interest rates; option prices imply the volatility the market expects.`,
                `<b>Operational advantages</b>: low costs, high liquidity, easy shorting, and large exposure for little capital, so trading is faster and cheaper than in the cash market.`,
                `<b>Market efficiency</b>: arbitrage between derivative and cash markets quickly corrects mispricing in either.`]],
        ['ex', `例子：出口商鎖定匯率`, `Example: an exporter locks in an exchange rate`,
              `一家加拿大出口商預計三個月後收到 500 萬美元貨款，擔心美元下跌。它今天與銀行簽訂遠期合約，以每美元 1.3700 加元賣出 500 萬美元，鎖定收入 685 萬加元。三個月後無論匯率是 1.30 還是 1.45，出口商都收到 685 萬加元：它放棄了美元上升的好處，換取確定的收入。銀行或其他交易對手則承擔了匯率風險。`,
              `A Canadian exporter expects US$5 million in three months and worries the US dollar will fall. It signs a forward with its bank today to sell US$5 million at C$1.3700 per US dollar, locking in C$6.85 million. In three months, whether the rate is 1.30 or 1.45, the exporter receives C$6.85 million: it gives up any gain from a stronger US dollar in exchange for certain revenue, and the bank or another counterparty takes on the currency risk.`],
        ['ca', `蒙特利爾交易所的 CORRA 期貨價格，反映市場對未來加元隔夜利率的預期，所以常被用來推算市場預期加拿大銀行何時加息或減息，是衍生工具「資訊發現」功能的一個例子。`,
               `Prices of CORRA futures on the Montréal Exchange reflect the market's expectations for future Canadian overnight rates, so they are widely used to infer when the market expects the Bank of Canada to raise or cut rates: an example of the information-discovery role of derivatives.`],
        ['key', `衍生工具的好處包括：讓風險轉移給願意承擔的一方；透過價格發現未來價格和波動的資訊；交易成本低、流動性高、容易沽空；以及透過套利提升市場效率。`,
                `The benefits of derivatives include passing risk to those willing to bear it, revealing information about future prices and volatility, low costs, high liquidity and easy shorting, and better market efficiency through arbitrage.`]
      ]
    },
    {
      id: 'l2',
      title: [`衍生工具的風險`, `Risks of derivatives`],
      blocks: [
        ['ul', [`<b>隱含槓桿</b>：投入的資金很少，損失卻按名義金額計算，可以遠超投入的本金。`,
                `<b>複雜性和透明度不足</b>：部分衍生工具很難理解和估值，要依賴模型，模型錯誤就會造成損失。`,
                `<b>基差風險</b>（basis risk）：對沖工具的價值與被對沖的風險不會完全同步變動，對沖效果因此打折扣。`,
                `<b>流動性風險</b>：即使對沖在經濟上有效，期貨或抵押品要求亦可能令對沖者在短時間內要付出大量現金。`,
                `<b>對手方信用風險</b>：場外交易的對手方可能違約，令應收的收益落空。`,
                `<b>系統性風險</b>：大型機構透過衍生工具互相連結，一家機構出事可能拖累整個金融體系，過度投機亦可能加劇市場波動。`],
               [`<b>Implicit leverage</b>: little money is put in, but losses run on the notional and can far exceed the capital invested.`,
                `<b>Complexity and opacity</b>: some derivatives are hard to understand and value and rely on models, so model errors cause losses.`,
                `<b>Basis risk</b>: the hedge and the risk hedged do not move exactly together, so the hedge works only partly.`,
                `<b>Liquidity risk</b>: even an economically sound hedge can force the hedger to find large amounts of cash quickly through futures margin or collateral calls.`,
                `<b>Counterparty credit risk</b>: an OTC counterparty may default, wiping out gains owed.`,
                `<b>Systemic risk</b>: large institutions are linked through derivatives, so one failure can spread through the financial system, and heavy speculation can add to market swings.`]],
        ['ex', `例子：航空公司的燃油對沖`, `Example: an airline's fuel hedge`,
              `一家航空公司以原油期貨對沖未來一年的航空燃油成本，因為航空燃油本身沒有流動性足夠的期貨。第一個問題是基差風險：航空燃油與原油的差價會變動，煉油能力緊張時航空燃油可能比原油升得更多，對沖只能抵銷部分成本上升。第二個問題是流動性：如果油價急跌，期貨好倉每日都要補交保證金，雖然日後的燃油成本會因此下降，但現金要先付出去。`,
              `An airline hedges next year's jet fuel cost with crude oil futures, since jet fuel itself has no futures liquid enough. The first problem is basis risk: the gap between jet fuel and crude moves, and when refining capacity is tight jet fuel can rise more than crude, so the hedge offsets only part of the cost increase. The second is liquidity: if oil prices plunge, the long futures need variation margin every day; the airline's later fuel bills will fall, but the cash goes out first.`],
        ['p', `2008 年金融危機中，美國保險集團 AIG 沽出了大量信用違約掉期，承擔了大量按揭相關證券的信貸風險。資產價值急跌、AIG 被降級後，它要向對手方交付巨額抵押品，最終需要政府救助，避免連鎖倒閉。這個例子同時說明了槓桿、對手方集中和系統性風險。`,
              `In the 2008 financial crisis, the US insurer AIG had sold vast amounts of credit default swaps, taking on the credit risk of large amounts of mortgage-related securities. When those assets plunged and AIG was downgraded, it had to post huge amounts of collateral to counterparties and in the end needed a government rescue to prevent a chain of failures. The episode shows leverage, concentrated counterparty exposure and systemic risk all at once.`],
        ['key', `衍生工具的風險包括隱含槓桿、複雜性和模型風險、基差風險、保證金和抵押品帶來的流動性風險、對手方信用風險，以及系統性風險。即使對沖在經濟上有效，仍可能面對基差和現金流的問題。`,
                `The risks of derivatives include implicit leverage, complexity and model risk, basis risk, liquidity risk from margin and collateral, counterparty credit risk and systemic risk. Even an economically sound hedge can face basis and cash flow problems.`]
      ]
    },
    {
      id: 'l3',
      title: [`發行人和投資者怎樣使用衍生工具`, `How issuers and investors use derivatives`],
      blocks: [
        ['h3', `發行人（企業）`, `Issuers (companies)`],
        ['p', `企業使用衍生工具，主要是為了對沖經營和融資帶來的利率、匯率和商品價格風險，令現金流和盈利更穩定。例如以利率掉期把浮息貸款轉為定息，以遠期合約鎖定外幣收入，或以期貨鎖定原材料成本。符合條件的對沖可以採用對沖會計（hedge accounting），令對沖工具和被對沖項目的盈虧在同一期間反映，減少盈利的波動。`,
              `Companies use derivatives mainly to hedge the interest rate, currency and commodity risks of their operations and funding, making cash flows and earnings steadier: for example, swapping a floating-rate loan to fixed, locking in foreign revenue with forwards, or fixing raw material costs with futures. Qualifying hedges can use hedge accounting, which shows the gains and losses on the hedge and the hedged item in the same period, reducing earnings volatility.`],
        ['tbl', {
          head: [[`對沖會計類別`, `Type of hedge`], [`對沖甚麼`, `What it hedges`], [`例子`, `Example`]],
          rows: [
            [[`公允價值對沖`, `Fair value hedge`], [`資產或負債公允價值的變動`, `Changes in the fair value of an asset or liability`], [`以利率掉期把定息債券轉為浮息`, `Swapping a fixed-rate bond to floating`]],
            [[`現金流對沖`, `Cash flow hedge`], [`未來現金流的變動`, `Variability in future cash flows`], [`以利率掉期把浮息貸款轉為定息；以遠期鎖定預計採購的成本`, `Swapping a floating-rate loan to fixed; fixing the cost of a forecast purchase with a forward`]],
            [[`淨投資對沖`, `Net investment hedge`], [`海外業務淨資產的匯率風險`, `Currency risk on the net assets of a foreign operation`], [`以外幣借款或貨幣衍生工具對沖海外附屬公司的淨資產`, `Hedging a foreign subsidiary's net assets with foreign-currency debt or currency derivatives`]]
          ]
        }],
        ['ex', `例子：以交叉貨幣掉期把美元債券轉為加元`, `Example: turning a US-dollar bond into Canadian dollars`,
              `一家加拿大公司在美國發行 5 億美元十年期定息債券，因為美國市場規模大、投資者多。但公司的收入是加元，於是它同時簽訂一份交叉貨幣掉期：開始時把美元本金換成加元，期內收取美元票息以支付債券利息，同時支付加元定息，到期再換回美元本金償還債券。實際上，公司得到了一筆加元定息借款。`,
              `A Canadian company issues a US$500 million ten-year fixed-rate bond in the US, where the market is deep and investors plentiful. Its revenue is in Canadian dollars, so it also enters a cross-currency swap: at the start it exchanges the US-dollar principal for Canadian dollars; during the life it receives US-dollar coupons to pay the bond's interest while paying fixed Canadian-dollar interest; at maturity it swaps the principal back to repay the bond. In effect the company has a fixed-rate Canadian-dollar loan.`],
        ['h3', `投資者`, `Investors`],
        ['ul', [`<b>以較低成本執行投資決定</b>：例如以股票指數期貨把新收到的現金即時轉為股票市場風險。`,
                `<b>對沖組合風險</b>：以債券期貨調整組合的存續期，以貨幣遠期對沖海外資產的匯率風險。`,
                `<b>改變風險配置</b>：在不買賣現貨的情況下，以衍生工具疊加（overlay）調整資產配置。`,
                `<b>表達對價格或波動的看法，以及賺取收入</b>：例如持有股票並沽出認購期權（備兌認購，covered call）。`],
               [`<b>Carry out decisions more cheaply</b>: for example, using equity index futures to put newly received cash into the stock market at once.`,
                `<b>Hedge portfolio risks</b>: adjusting portfolio duration with bond futures, or hedging the currency risk of foreign assets with forwards.`,
                `<b>Change risk exposures</b>: using a derivative overlay to shift asset allocation without trading the underlying assets.`,
                `<b>Express views on prices or volatility, and earn income</b>: for example, owning shares and selling calls on them (a covered call).`]],
        ['dev', `從投資者的角度，總回報掉期讓對沖基金取得股票的經濟風險而毋須真正買入股票，節省資產負債表和融資成本；作為支付總回報一方的銀行，通常會買入相同股票對沖。所以 TRS 的簿記系統往往要與對沖持倉、股息事件和融資利率的資料連結，才能準確計算每日的盈虧和風險。`,
                `From the investor's side, a total return swap lets a hedge fund take on a share's economic exposure without buying it, saving balance sheet and funding; the bank paying the total return usually buys the same shares as a hedge. So a TRS booking system often has to link to the hedge positions, dividend events and funding rates to compute daily P&amp;L and risk accurately.`],
        ['w', 'sort', {
          title: [`這項對沖屬於哪一類對沖會計？`, `Which type of hedge accounting is this?`],
          cats: [[`公允價值對沖`, `Fair value hedge`], [`現金流對沖`, `Cash flow hedge`], [`淨投資對沖`, `Net investment hedge`]],
          items: [
            { t: [`以掉期把已發行的定息債券轉為浮息`, `Swapping an issued fixed-rate bond to floating`], c: 0, x: [`對沖債券公允價值的變動。`, `It hedges changes in the bond's fair value.`] },
            { t: [`以掉期把浮息銀行貸款轉為定息`, `Swapping a floating-rate bank loan to fixed`], c: 1, x: [`對沖未來利息支出的變動。`, `It hedges variability in future interest payments.`] },
            { t: [`以期貨鎖定明年預計購買的燃料成本`, `Fixing next year's forecast fuel purchases with futures`], c: 1, x: [`對沖預計交易的現金流。`, `It hedges the cash flows of a forecast transaction.`] },
            { t: [`以美元借款對沖美國附屬公司的淨資產`, `Hedging a US subsidiary's net assets with US-dollar debt`], c: 2, x: [`對沖海外業務淨資產的匯率風險。`, `It hedges currency risk on a foreign operation's net assets.`] }
          ]
        }],
        ['key', `企業主要以衍生工具對沖利率、匯率和商品價格風險，並可採用公允價值對沖、現金流對沖和淨投資對沖三類對沖會計。投資者則用衍生工具以較低成本執行投資決定、對沖組合風險、以疊加改變風險配置，以及表達看法和賺取收入。`,
                `Companies mainly hedge interest rate, currency and commodity risks with derivatives and may apply three types of hedge accounting: fair value, cash flow and net investment hedges. Investors use derivatives to carry out decisions cheaply, hedge portfolio risks, shift exposures through overlays, and express views and earn income.`]
      ]
    }
  ],
  quiz: [
    [`期貨和期權價格反映市場對未來價格和波動的看法，這是衍生工具的哪種好處？`, `Futures and option prices reveal the market's views on future prices and volatility. Which benefit is this?`,
      [[`資訊發現`, `Information discovery`], [`隱含槓桿`, `Implicit leverage`], [`減少監管`, `Lighter regulation`]], 0,
      `例如期權價格隱含市場預期的波動率。`, `For example, option prices imply expected volatility.`],
    [`以原油期貨對沖航空燃油成本，主要面對甚麼風險？`, `Hedging jet fuel costs with crude oil futures mainly exposes the airline to which risk?`,
      [[`再投資風險`, `Reinvestment risk`], [`基差風險`, `Basis risk`], [`提早還款風險`, `Prepayment risk`]], 1,
      `航空燃油和原油的價格不會完全同步。`, `Jet fuel and crude prices do not move exactly together.`],
    [`即使對沖在經濟上有效，期貨對沖仍可能帶來甚麼問題？`, `Even when a hedge is economically sound, what problem can futures still create?`,
      [[`追收保證金造成現金壓力`, `Cash strain from margin calls`], [`期貨沒有到期日`, `Futures never expire`], [`對沖一定會虧損`, `Hedges always lose money`]], 0,
      `虧損要每日以現金補交，被對沖項目的收益卻較遲才實現。`, `Losses are paid in cash daily while gains on the hedged item come later.`],
    [`以利率掉期把浮息貸款轉為定息，在對沖會計上屬於哪一類？`, `Swapping a floating-rate loan to fixed is which type of hedge?`,
      [[`公允價值對沖`, `Fair value hedge`], [`淨投資對沖`, `Net investment hedge`], [`現金流對沖`, `Cash flow hedge`]], 2,
      `它對沖未來利息支出的變動。`, `It hedges variability in future interest payments.`],
    [`以利率掉期把已發行的定息債券轉為浮息，屬於哪一類對沖？`, `Swapping an issued fixed-rate bond to floating is which type of hedge?`,
      [[`公允價值對沖`, `Fair value hedge`], [`現金流對沖`, `Cash flow hedge`], [`淨投資對沖`, `Net investment hedge`]], 0,
      `它對沖債券公允價值隨利率的變動。`, `It hedges the bond's fair value changes with rates.`],
    [`以外幣借款對沖海外附屬公司的淨資產，屬於哪一類對沖？`, `Hedging a foreign subsidiary's net assets with foreign-currency debt is which type of hedge?`,
      [[`現金流對沖`, `Cash flow hedge`], [`淨投資對沖`, `Net investment hedge`], [`公允價值對沖`, `Fair value hedge`]], 1,
      `對沖海外業務淨資產的匯率風險。`, `It hedges currency risk on the foreign operation's net assets.`],
    [`投資者以股票指數期貨把新收到的現金即時轉為股票風險，主要利用了甚麼？`, `An investor uses index futures to put new cash into equities at once. What is it mainly using?`,
      [[`操作上的優勢`, `Operational advantages`], [`對手方風險`, `Counterparty risk`], [`基差風險`, `Basis risk`]], 0,
      `交易成本低、速度快，毋須逐隻買入股票。`, `It is cheap and fast, with no need to buy each share.`],
    [`2008 年 AIG 的例子最能說明衍生工具的哪種風險？`, `Which derivative risk does the AIG episode of 2008 best illustrate?`,
      [[`再投資風險`, `Reinvestment risk`], [`提早還款風險`, `Prepayment risk`], [`系統性風險`, `Systemic risk`]], 2,
      `大量沽出 CDS 令一家機構的困境可能拖累整個體系。`, `Heavy CDS selling meant one firm's distress could drag down the system.`]
  ],
  terms: [
    [`對沖者`, `Hedger`, `以衍生工具轉移不想承擔的風險的一方。`, `A party using derivatives to shed a risk it does not want.`],
    [`資訊發現`, `Information discovery`, `衍生工具價格透露市場對未來價格和波動看法的作用。`, `Derivative prices revealing market views on future prices and volatility.`],
    [`隱含波動率`, `Implied volatility`, `由期權價格反推的市場預期波動率。`, `The volatility the market expects, backed out of option prices.`],
    [`基差風險`, `Basis risk`, `對沖工具與被對沖風險不完全同步的風險。`, `The risk that a hedge and the hedged exposure diverge.`],
    [`系統性風險`, `Systemic risk`, `一家機構出事拖累整個金融體系的風險。`, `The risk that one failure spreads through the financial system.`],
    [`對沖會計`, `Hedge accounting`, `令對沖工具和被對沖項目的盈虧在同一期間反映的會計處理。`, `Accounting that matches gains and losses on a hedge and the hedged item.`],
    [`公允價值對沖`, `Fair value hedge`, `對沖資產或負債公允價值變動的對沖。`, `A hedge of changes in an asset's or liability's fair value.`],
    [`現金流對沖`, `Cash flow hedge`, `對沖未來現金流變動的對沖。`, `A hedge of variability in future cash flows.`],
    [`淨投資對沖`, `Net investment hedge`, `對沖海外業務淨資產匯率風險的對沖。`, `A hedge of currency risk on a foreign operation's net assets.`],
    [`交叉貨幣掉期`, `Cross-currency swap`, `交換兩種貨幣本金和利息的掉期。`, `A swap of principal and interest in two currencies.`],
    [`疊加策略`, `Overlay`, `以衍生工具在現有組合之上調整風險的做法。`, `Using derivatives on top of a portfolio to adjust its risk.`],
    [`備兌認購`, `Covered call`, `持有股票並沽出該股票的認購期權。`, `Owning shares and selling calls on them.`]
  ]
});
