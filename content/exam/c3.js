/* Mock exam bank — Course 3. Original questions written for this site; not CFA Institute material. */
IF.addExam('c3m1', [
  [`年利率 6%、每年複利一次，要在 3 年後得到 10,000 元，今天需要投資多少？`, `At 6% a year compounded annually, how much must you invest today to have $10,000 in 3 years?`,
    [[`約 8,396 元`, `About $8,396`], [`約 8,475 元`, `About $8,475`], [`約 8,200 元`, `About $8,200`]], 0,
    `現值 = 10,000 ÷ 1.06³ ≈ 8,396 元。8,475 元是用單利（10,000 ÷ 1.18）算出的錯誤答案。`, `PV = 10,000 ÷ 1.06³ ≈ $8,396. $8,475 wrongly uses simple interest (10,000 ÷ 1.18).`],
  [`按「72 法則」，年回報 8% 時，資金大約多少年翻一倍？`, `By the rule of 72, roughly how long does money take to double at 8% a year?`,
    [[`約 6 年`, `About 6 years`], [`約 9 年`, `About 9 years`], [`約 12.5 年`, `About 12.5 years`]], 1,
    `72 ÷ 8 = 9 年。實際是 1.08⁹ ≈ 2.0，估算相當準確。`, `72 ÷ 8 = 9 years. In fact 1.08⁹ ≈ 2.0, so the shortcut works well.`],
  [`一個項目的內部回報率是 12%，公司要求的回報率是 9%。以 9% 折現時，項目的淨現值是？`, `A project's IRR is 12% and the company's required return is 9%. At a 9% discount rate, its NPV is…`,
    [[`負數`, `negative`], [`零`, `zero`], [`正數`, `positive`]], 2,
    `內部回報率是令淨現值等於零的折現率；以低於內部回報率的 9% 折現，一般現金流的淨現值會是正數。`, `The IRR is the rate at which NPV is zero; discounting conventional cash flows at a lower 9% gives a positive NPV.`],
  [`兩隻基金的平均年回報相同，哪一隻的複合（幾何）回報較高？`, `Two funds have the same average annual return. Which has the higher compound (geometric) return?`,
    [[`波幅較低的基金`, `The one with lower volatility`], [`波幅較高的基金`, `The one with higher volatility`], [`兩者的複合回報一定相同`, `Their compound returns are always equal`]], 0,
    `平均回報相同時，波幅越大，複合回報越低，例如升 50% 再跌 50% 會蝕 25%。`, `For the same average, more volatility means a lower compound return — up 50% then down 50% loses 25%.`],
  [`組合把 60% 投資在回報 10% 的基金、40% 投資在回報 5% 的基金。組合回報是？`, `A portfolio holds 60% in a fund returning 10% and 40% in a fund returning 5%. The portfolio return is…`,
    [[`7.5%`, `7.5%`], [`6%`, `6%`], [`8%`, `8%`]], 2,
    `組合回報是加權平均：0.6 × 10% + 0.4 × 5% = 8%。7.5% 是簡單平均。`, `The portfolio return is a weighted mean: 0.6 × 10% + 0.4 × 5% = 8%. 7.5% is the simple average.`]
]);

IF.addExam('c3m2', [
  [`股價 45 元，每股盈利 3 元。市盈率是多少？`, `A share trades at $45 and earnings per share are $3. What is the P/E ratio?`,
    [[`15 倍`, `15×`], [`6.7 倍`, `6.7×`], [`48 倍`, `48×`]], 0,
    `市盈率 = 股價 ÷ 每股盈利 = 45 ÷ 3 = 15 倍。6.7% 是盈利率（3 ÷ 45）。`, `P/E = price ÷ EPS = 45 ÷ 3 = 15. 6.7% is the earnings yield (3 ÷ 45).`],
  [`公司派發 10% 股票股息。原本持有 200 股的股東，之後會怎樣？`, `A company pays a 10% stock dividend. A holder of 200 shares now has…`,
    [[`200 股，另加一筆現金股息`, `200 shares plus a cash dividend`], [`220 股，持股比例不變`, `220 shares and the same share of the company`], [`220 股，持股比例上升`, `220 shares and a larger share of the company`]], 1,
    `所有股東按比例獲得新股，股數增加但持股比例和公司總價值不變，股價會相應調低。`, `Every holder gets new shares pro rata, so the count rises but ownership and total value stay the same; the price adjusts down.`],
  [`與普通股相比，優先股通常有甚麼特點？`, `Compared with common shares, preferred shares usually…`,
    [[`有投票權，而且股息會隨盈利無限增長`, `carry votes and dividends that grow with profits`], [`在清盤時排在普通股之後才獲償還`, `rank behind common shares in a liquidation`], [`優先收固定股息，但上升空間有限`, `get a fixed dividend first, with limited upside and no vote`]], 2,
    `優先股在股息和清盤時排在普通股之前，但股息固定，一般沒有投票權。`, `Preferred shares rank ahead of common for dividends and in liquidation, but their dividend is fixed and they usually lack votes.`],
  [`按 V = D₁ ÷ (r − g)，D₁ = 2 元、g = 4%。如果要求回報率由 9% 升至 10%，股票價值會怎樣？`, `Using V = D₁ ÷ (r − g) with D₁ = $2 and g = 4%, what happens to value if the required return rises from 9% to 10%?`,
    [[`由 40 元跌至約 33 元`, `It falls from $40 to about $33`], [`由 40 元升至約 50 元`, `It rises from $40 to about $50`], [`維持 40 元不變`, `It stays at $40`]], 0,
    `2 ÷ (9% − 4%) = 40 元；2 ÷ (10% − 4%) ≈ 33.33 元。分母很小，所以估值對假設非常敏感。`, `2 ÷ (9% − 4%) = $40; 2 ÷ (10% − 4%) ≈ $33.33. The small denominator makes the model very sensitive to inputs.`],
  [`以下哪一項屬於非系統性（個別公司）風險？`, `Which is an example of unsystematic (company-specific) risk?`,
    [[`中央銀行加息`, `The central bank raises interest rates`], [`一間公司的主要產品要回收`, `One company recalls its main product`], [`整體經濟陷入衰退`, `The whole economy falls into recession`]], 1,
    `只影響個別公司的事件可以透過分散投資減低；加息和衰退影響整個市場，屬系統性風險。`, `Events hitting one company can be diversified away; rate rises and recessions hit the whole market and are systematic.`]
]);

IF.addExam('c3m3', [
  [`一年期零息債券面值 1,000 元，孳息率 4%。價格約為？`, `A one-year zero-coupon bond with a $1,000 face value yields 4%. Its price is about…`,
    [[`960.00 元`, `$960.00`], [`1,040.00 元`, `$1,040.00`], [`961.54 元`, `$961.54`]], 2,
    `價格 = 1,000 ÷ 1.04 ≈ 961.54 元。960 元是把 4% 當作折扣直接扣減，並不正確。`, `Price = 1,000 ÷ 1.04 ≈ $961.54. $960 wrongly takes 4% off the face value.`],
  [`浮息票據的票息是怎樣訂定的？`, `How is a floating-rate note's coupon set?`,
    [[`定期按參考利率加固定息差重設`, `It resets periodically to a reference rate plus a fixed spread`], [`在發行時一次過訂定，直至到期`, `It is fixed once at issue until the bond matures`], [`由持有人在每年的會議上投票決定`, `Bondholders vote on a new rate at each annual meeting`]], 0,
    `票息會跟隨市場利率調整，所以浮息票據的價格通常較貼近面值，利率風險較低。`, `Because the coupon follows market rates, a floating-rate note's price usually stays near par, with less interest rate risk.`],
  [`債券條款限制發行人再借入多少債務，主要目的是？`, `A bond covenant limiting how much more debt the issuer can take on is meant to…`,
    [[`提高債券的票息`, `raise the bond's coupon`], [`保障債券持有人`, `protect bondholders`], [`給予股東更多投票權`, `give shareholders more votes`]], 1,
    `保護性條款限制發行人增加風險的行為，令債權人較有機會收回本息。`, `Protective covenants limit actions that add risk, improving creditors' chances of being repaid.`],
  [`哪一位債券投資者面對最大的再投資風險？`, `Which bond investor faces the most reinvestment risk?`,
    [[`持有零息債券至到期的投資者`, `One holding a zero-coupon bond to maturity`], [`持有浮息票據、而利率正在上升的投資者`, `One holding a floating-rate note while rates rise`], [`持有高票息債券、而利率正在下跌的投資者`, `One holding a high-coupon bond while rates fall`]], 2,
    `票息越高、利率越低，收到的票息就要以較低的利率再投資；零息債券沒有中途現金流，沒有這個風險。`, `High coupons must be reinvested at lower rates when rates fall; a zero-coupon bond has no interim cash flows to reinvest.`],
  [`5 年期公司債券孳息率 5.2%，5 年期政府債券孳息率 3.4%。信貸息差是？`, `A 5-year corporate bond yields 5.2% and the 5-year government bond 3.4%. The credit spread is…`,
    [[`18 個基點`, `18 basis points`], [`180 個基點`, `180 basis points`], [`8.6%`, `8.6%`]], 1,
    `息差 = 5.2% − 3.4% = 1.8 個百分點，即 180 個基點，用來補償信貸和流動性風險。`, `Spread = 5.2% − 3.4% = 1.8 percentage points, or 180 basis points, compensating for credit and liquidity risk.`]
]);

IF.addExam('c3m4', [
  [`以 2 元期權金買入行使價 40 元的認購期權。到期時股價 47 元，每股利潤是？`, `You buy a call with a $40 strike for a $2 premium. At expiry the share is $47. Your profit per share is…`,
    [[`7 元`, `$7`], [`5 元`, `$5`], [`2 元`, `$2`]], 1,
    `到期價值 = 47 − 40 = 7 元，減去期權金 2 元，利潤 5 元。`, `The payoff is 47 − 40 = $7; less the $2 premium, the profit is $5.`],
  [`在普通利率掉期中，雙方怎樣交換現金流？`, `In a plain vanilla interest rate swap, the two parties…`,
    [[`按名義本金交換固定和浮動利息，只付淨額`, `swap fixed for floating interest on a notional amount, usually paying net`], [`在開始和到期時交換兩種貨幣的本金`, `exchange principal in two currencies at the start and end`], [`一方付期權金，換取買入債券的權利`, `one side pays a premium for the right to buy a bond`]], 0,
    `利率掉期的名義本金不會交換，只按它計算利息；交換本金的是貨幣掉期。`, `In an interest rate swap the notional is not exchanged, only used to compute interest; exchanging principal is a currency swap.`],
  [`「套利」是指甚麼？`, `What is arbitrage?`,
    [[`借錢買入股票，以槓桿放大回報`, `Borrowing money to buy shares and magnify returns`], [`買入認沽期權，保護現有持倉`, `Buying put options to protect an existing position`], [`利用同一資產的價差，以極低風險獲利`, `Profiting from price gaps for one asset, at little risk`]], 2,
    `套利者同時低買高賣，令價格回到一致；借錢放大回報是槓桿，保護持倉是對沖。`, `Arbitrageurs buy low and sell high at once, pulling prices back in line; borrowing to magnify returns is leverage, protecting a position is hedging.`],
  [`在信用違約掉期中，信用保障的買方會怎樣？`, `In a credit default swap, the buyer of credit protection…`,
    [[`定期支付保費，在參考實體違約時獲得賠償`, `pays regular premiums and is paid if the reference entity defaults`], [`收取定期保費，在違約時賠償對方`, `receives regular premiums and pays out on default`], [`必須持有參考實體的股票才可獲賠償`, `must own the reference entity's shares to be paid`]], 0,
    `信用違約掉期把信貸風險由保障買方轉移給保障賣方。`, `A credit default swap transfers credit risk from the protection buyer to the protection seller.`],
  [`以下哪一項可以減低場外衍生工具的交易對手風險？`, `Which of these reduces counterparty risk in OTC derivatives?`,
    [[`把合約的名義本金大幅加大`, `Increasing the contract's notional amount`], [`交付抵押品，或經中央對手方結算`, `Posting collateral under a CSA, or central clearing`], [`把合約期限延長至十年以上`, `Extending the contract beyond ten years`]], 1,
    `抵押品和中央結算令一方違約時的損失大幅減少；加大名義本金或延長期限只會增加風險。`, `Collateral and central clearing greatly cut losses if a party defaults; a bigger notional or longer term adds risk.`]
]);

IF.addExam('c3m5', [
  [`私募股本基金的「附帶權益」是指？`, `In a private equity fund, carried interest is…`,
    [[`有限合夥人每年支付的固定管理費`, `the fixed management fee limited partners pay each year`], [`普通合夥人分享的基金利潤`, `the general partner's share of the fund's profits`], [`基金向銀行借款所支付的利息`, `interest the fund pays on money borrowed from banks`]], 1,
    `附帶權益令普通合夥人與投資者的利益一致；管理費則按承諾資本或投資額收取。`, `Carried interest aligns the GP with investors; the management fee is charged on committed or invested capital.`],
  [`房地產投資信託基金（REIT）為投資者提供甚麼？`, `What does a real estate investment trust (REIT) offer investors?`,
    [[`在交易所買賣的收租物業投資`, `Exchange-traded, more liquid exposure to rental property`], [`保證永遠不會下跌的物業價值`, `Property values that are guaranteed never to fall`], [`親自管理信託旗下物業的權利`, `The right to manage the trust's buildings themselves`]], 0,
    `REIT 讓投資者以較少資金、較高流動性投資物業組合，但股價會隨股市波動。`, `REITs give access to property portfolios with little money and more liquidity, though their prices move with the stock market.`],
  [`哪一種私募股本策略以大量借貸收購成熟公司？`, `Which private equity strategy buys mature companies, often with heavy borrowing?`,
    [[`風險投資`, `Venture capital`], [`成長型投資`, `Growth equity`], [`槓桿收購`, `Leveraged buyouts`]], 2,
    `槓桿收購以債務融資收購成熟企業；風險投資則投資初創企業。`, `Leveraged buyouts use debt to acquire mature businesses; venture capital backs start-ups.`],
  [`為甚麼投資者會期望另類投資提供「流動性溢價」？`, `Why might investors expect an illiquidity premium from alternative investments?`,
    [[`因為另類投資的收費一定較低`, `Because alternatives always charge lower fees`], [`作為資金被鎖住、難以迅速出售的補償`, `Compensation for money tied up and hard to sell`], [`因為監管機構保證其回報`, `Because regulators guarantee their returns`]], 1,
    `投資者放棄隨時變現的能力，便要求較高的預期回報作補償。`, `Investors giving up the ability to cash out at any time demand a higher expected return in return.`],
  [`為甚麼商品常被視為對沖通脹的工具？`, `Why are commodities often seen as an inflation hedge?`,
    [[`政府按通脹率固定商品價格`, `Governments fix commodity prices in line with inflation`], [`通脹低時商品價格從不下跌`, `Commodity prices never fall when inflation is low`], [`商品價格本身是通脹的一部分`, `Their prices feed into inflation and tend to rise with it`]], 2,
    `原材料成本本身就是物價的一部分，所以商品價格往往與通脹同步上升，但短期波動很大。`, `Raw material costs are part of prices, so commodities tend to rise with inflation, though they swing widely in the short run.`]
]);
