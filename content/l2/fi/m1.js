/* CFA Level II · Fixed Income · LM1 — The Term Structure and Interest Rate Dynamics (original content) */
IF.addModule({
  id: 'l2fi1',
  intro: [
    `孳息曲線是債券投資的地圖。本單元說明即期、遠期、平價和掉期利率之間的關係、期限結構的各種理論、怎樣從曲線的形狀賺取回報，以及怎樣量度水平、斜率和曲度風險。`,
    `The yield curve is the map of bond investing. This module links spot, forward, par and swap rates, sets out theories of the term structure, shows how to earn returns from the curve's shape, and measures level, slope and curvature risk.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`即期、遠期和滾動回報`, `Spot, forward and rolling down`],
      blocks: [
        ['f', `(1 + S<sub>A+B</sub>)<sup>A+B</sup> = (1 + S<sub>A</sub>)<sup>A</sup> × (1 + F<sub>A,B</sub>)<sup>B</sup>`, `F<sub>A,B</sub>：A 年後開始、為期 B 年的遠期利率 ／ the B-year rate starting in A years`],
        ['p', `<b>自舉法（bootstrapping）</b>由平價曲線逐年推算即期利率：先由一年期得出第一個折現因子，再用已知的因子折現兩年期債券的首筆票息，解出第二個，如此類推。`, `<b>Bootstrapping</b> builds spot rates from the par curve year by year: take the first discount factor from the one-year rate, use it on the two-year bond's first coupon to solve for the second, and so on.`],
        ['ex', `例子：由平價利率到即期利率`, `Example: from par to spot`, `平價利率是 3.0%、3.5%、4.0%。第二年：100 = 3.5 ÷ 1.03 + 103.5 ÷ (1 + S<sub>2</sub>)<sup>2</sup>，S<sub>2</sub> = 3.509%。同樣方法得 S<sub>3</sub> = 4.027%。一年後的一年期遠期利率 = 1.03509² ÷ 1.03 − 1 = 4.02%。曲線向上時，遠期利率最高，即期次之，平價最低。`, `Par rates are 3.0%, 3.5% and 4.0%. For year two, 100 = 3.5 ÷ 1.03 + 103.5 ÷ (1 + S<sub>2</sub>)<sup>2</sup>, so S<sub>2</sub> = 3.509%; in the same way S<sub>3</sub> = 4.027%. The one-year rate one year forward is 1.03509² ÷ 1.03 − 1 = 4.02%. With an upward curve, forwards are highest, then spots, then par rates.`],
        ['w', 'bootstrap', {}],
        ['h3', `主動管理的關鍵：遠期利率會否實現？`, `The active manager's question: will forwards come true?`],
        ['p', `如果將來的即期利率完全按今日的遠期曲線演變，任何年期的無風險債券，持有一年的回報都等於一年期利率。所以，主動管理是與遠期曲線對賭：你認為將來的即期利率會<b>低於</b>遠期利率，債券就被低估，應該買入。`, `If future spot rates follow today's forward curve exactly, a default-free bond of any maturity returns the one-year rate over one year. Active management is therefore a bet against the forward curve: if you expect future spot rates <b>below</b> the forwards, the bond is undervalued and you should buy.`],
        ['p', `<b>沿曲線滾動（riding the yield curve）</b>：曲線向上而且保持不變時，買入年期長於投資期的債券，隨時間推移以較低孳息率估值，價格上升，回報高於持有短債。風險是曲線上移。`, `<b>Rolling down (riding) the yield curve</b>: with an upward curve that stays put, buy a bond longer than your horizon. As time passes it is valued at a lower yield and gains in price, beating a short bond. The risk is that the curve rises.`],
        ['ex', `例子：滾動一年`, `Example: rolling for one year`, `用上述即期曲線買入三年期零息債券，價格 88.83。一年後曲線不變，成為兩年期債券，價格 93.34，回報 5.07%，正好等於第三年的遠期利率，高於一年期的 3.0%。`, `On the spot curve above a three-year zero costs 88.83. A year later, with the curve unchanged, it is a two-year zero worth 93.34: a 5.07% return, exactly the forward rate for year three and well above the one-year 3.0%.`],
        ['p', `到期孳息率只是即期利率的加權平均。它等於預期回報，前提是持有至到期、沒有違約，而且票息可以按同一孳息率再投資；曲線愈斜，這個假設愈不真實。`, `Yield to maturity is only a weighted average of spot rates. It equals expected return if you hold to maturity, nothing defaults and coupons are reinvested at that same yield, which is less realistic the steeper the curve.`],
        ['key', `遠期曲線是損益平衡點。預期利率低於遠期就買，高於就沽。曲線向上而不變時，滾動可以賺取額外回報。`, `The forward curve is the break-even. Buy if you expect rates below forwards, sell if above. With a stable upward curve, rolling down earns extra.`]
      ]
    },
    {
      id: 'l2',
      title: [`掉期曲線、息差和期限理論`, `Swap curve, spreads and term structure theories`],
      blocks: [
        ['p', `<b>掉期利率曲線</b>是不同年期利率掉期的固定利率。許多市場參與者用它作估值基準，因為掉期市場流動性高、不受政府監管、各國之間較易比較，而且有較多年期。零售銀行多用國債曲線，批發銀行多用掉期曲線。`, `The <b>swap rate curve</b> shows fixed rates on interest rate swaps by maturity. Many use it as a valuation benchmark because swap markets are liquid, not controlled by governments, easier to compare across countries and quoted for many maturities. Retail banks tend to use the government curve and wholesale banks the swap curve.`],
        ['f', [`掉期息差 = 掉期利率 − 同年期國債孳息率`, `Swap spread = swap rate − government yield of the same maturity`], `反映信用和流動性風險`, `Reflects credit and liquidity risk`],
        ['tbl', { head: [[`短期息差`, `Short-term spread`], [`比較`, `Compares`], [`反映`, `Shows`]], rows: [
          [[`TED 息差（歷史用法）`, `TED spread (historical)`], [`銀行同業拆息與國庫券`, `Interbank rate and T-bills`], [`銀行體系的信用風險`, `Credit risk in banking`]],
          [[`LIBOR–OIS 息差（歷史用法）`, `LIBOR–OIS spread (historical)`], [`銀行同業拆息與隔夜指數掉期`, `Interbank rate and overnight index swap`], [`貨幣市場的信用和流動性壓力`, `Credit and liquidity stress`]],
          [[`SOFR 息差`, `SOFR spread`], [`有抵押隔夜融資利率與國庫券`, `Secured overnight rate and T-bills`], [`回購市場的壓力`, `Strain in the repo market`]]] }],
        ['p', `<b>I 息差</b>是債券孳息率減以掉期曲線內插的利率；<b>Z 息差</b>是加在整條即期曲線上、使現值等於市價的固定息差，對含期權債券不準確。`, `The <b>I-spread</b> is a bond's yield less the interpolated swap rate. The <b>Z-spread</b> is the constant added to the whole spot curve that makes present value equal price; it isn't accurate for bonds with options.`],
        ['h3', `期限結構理論`, `Theories of the term structure`],
        ['tbl', { head: [[`理論`, `Theory`], [`遠期利率是`, `Forward rates are`], [`曲線形狀`, `Shape`]], rows: [
          [[`純預期`, `Unbiased expectations`], [`將來即期利率的無偏預測`, `Unbiased forecasts of future spot rates`], [`任何形狀，由預期決定`, `Any shape, set by expectations`]],
          [[`局部預期`, `Local expectations`], [`短持有期內，各年期回報等於無風險利率`, `Over short periods, all maturities return the risk-free rate`], [`容許長期有風險溢價`, `Allows premiums over long horizons`]],
          [[`流動性偏好`, `Liquidity preference`], [`預測加上隨年期上升的溢價，所以向上偏差`, `Forecasts plus a premium rising with maturity, so biased up`], [`通常向上；預期大幅減息時才向下`, `Usually upward; inverted only if big cuts are expected`]],
          [[`市場分割`, `Segmented markets`], [`各年期由各自供求決定，互不相關`, `Each maturity set by its own supply and demand`], [`任何形狀`, `Any shape`]],
          [[`優先棲息`, `Preferred habitat`], [`投資者有偏好年期，溢價足夠時會離開`, `Investors prefer a maturity but leave for enough premium`], [`任何形狀`, `Any shape`]]] }],
        ['key', `流動性偏好令遠期利率高於預期的即期利率。市場分割與優先棲息的分別，在於投資者會否為溢價轉移。`, `Liquidity preference puts forwards above expected spot rates. Segmented markets and preferred habitat differ in whether investors will move for a premium.`]
      ]
    },
    {
      id: 'l3',
      title: [`曲線因子、波幅和宏觀觀點`, `Curve factors, volatility and macro views`],
      blocks: [
        ['p', `孳息曲線的變化，大部分可以用三個因子解釋：<b>水平</b>（平行移動，解釋最多）、<b>斜率</b>（長短端相對變化）和<b>曲度</b>（中段相對兩端）。`, `Most movements of the yield curve can be explained by three factors: <b>level</b> (a parallel shift, which explains the most), <b>steepness</b> (long against short) and <b>curvature</b> (the middle against both ends).`],
        ['ul', [`<b>有效存續期</b>：只量度平行移動。`, `<b>關鍵利率存續期</b>：量度某一年期利率單獨變動的影響；全部相加等於有效存續期。`, `<b>因子存續期</b>：分別量度水平、斜率和曲度。`], [`<b>Effective duration</b>: parallel shifts only.`, `<b>Key rate duration</b>: sensitivity to one maturity's rate; the sum equals effective duration.`, `<b>Factor durations</b>: level, steepness and curvature separately.`]],
        ['ex', `例子：曲線變陡`, `Example: a steepening`, `組合的關鍵利率存續期：2 年 0.6、5 年 1.4、10 年 3.0，合共 5.0。2 年期利率跌 0.20%，5 年期不變，10 年期升 0.30%。價值變化 ≈ −0.6 × (−0.20%) − 0 − 3.0 × 0.30% = −0.78%。只看有效存續期，無法看出這個損失。`, `A portfolio's key rate durations are 0.6 at two years, 1.4 at five and 3.0 at ten, totalling 5.0. The two-year rate falls 0.20%, the five-year is unchanged and the ten-year rises 0.30%. Value changes by about −0.6 × (−0.20%) − 0 − 3.0 × 0.30% = −0.78%. Effective duration alone would miss this loss.`],
        ['p', `<b>利率波幅的期限結構</b>：短期利率波幅通常較高，因為央行政策和短期消息影響大；長期利率較受實質增長和通脹預期影響。債券價格的波幅 ≈ 存續期 × 孳息率波幅，所以長債的價格波幅仍然較大。`, `<b>The term structure of volatility</b>: short rates are usually more volatile because policy and news move them, while long rates follow expected growth and inflation. Bond price volatility is about duration × yield volatility, so long bonds still swing more in price.`],
        ['ex', `例子：每月波幅換算`, `Example: converting volatility`, `10 年期利率的每月標準差是 0.24%。假設各月獨立，每年 = 0.24% × √12 = 0.83%。存續期 8 的債券，每年價格標準差約 6.7%。`, `The ten-year rate has a monthly standard deviation of 0.24%. Assuming independent months, that is 0.24% × √12 = 0.83% a year, so a bond with duration 8 has an annual price standard deviation of about 6.7%.`],
        ['h3', `由宏觀觀點到部署`, `From macro view to position`],
        ['tbl', { head: [[`觀點`, `View`], [`曲線可能變化`, `Likely move`], [`部署`, `Position`]], rows: [
          [[`衰退、減息`, `Recession, rate cuts`], [`牛市變陡`, `Bull steepening`], [`延長存續期，偏重短中段`, `Lengthen duration, favour short to middle`]],
          [[`央行加息`, `Central bank hikes`], [`熊市變平`, `Bear flattening`], [`縮短存續期；減少中段，持有槓鈴組合`, `Shorten duration; hold a barbell, fewer middle maturities`]],
          [[`財政赤字和通脹預期上升`, `Bigger deficits, higher expected inflation`], [`熊市變陡`, `Bear steepening`], [`減持長債`, `Cut long bonds`]],
          [[`避險資金湧入長債`, `Flight to long bonds`], [`牛市變平`, `Bull flattening`], [`增持長債`, `Add long bonds`]]] }],
        ['p', `<b>債券風險溢價</b>是持有長債而非短債的預期額外回報，受通脹、增長、貨幣和財政政策、到期結構，以及投資者需求影響。`, `The <b>bond risk premium</b> is the expected extra return on long over short government bonds. Inflation, growth, monetary and fiscal policy, the maturity of new issues and investor demand all move it.`],
        ['key', `水平、斜率、曲度解釋大部分變化。非平行移動要用關鍵利率存續期。變陡或變平要同時說明由哪一端帶動。`, `Level, steepness and curvature explain most moves. Use key rate durations for non-parallel shifts. When calling a steepening or flattening, say which end leads.`]
      ]
    }
  ],
  quiz: [
    [`一年期即期利率 2%，兩年期 3%。一年後的一年期遠期利率最接近？`, `The one-year spot rate is 2% and the two-year 3%. The one-year rate one year forward is closest to:`, [[`4.0%`, `4.0%`], [`3.0%`, `3.0%`], [`2.5%`, `2.5%`]], 0, `1.03² ÷ 1.02 − 1 = 4.01%。`, `1.03² ÷ 1.02 − 1 = 4.01%.`],
    [`你預期將來的即期利率會低於現時的遠期利率。應該怎樣做？`, `You expect future spot rates to be below today's forward rates. You should:`, [[`沽出債券`, `Sell the bond`], [`買入債券`, `Buy the bond`], [`不作任何行動`, `Do nothing`]], 1, `市場以過高的利率折現，債券被低估。`, `The market discounts at too high a rate, so the bond is undervalued.`],
    [`滾動策略在哪種情況最有利？`, `When does rolling down the yield curve pay best?`, [[`曲線向下並保持不變`, `The curve slopes down and is stable`], [`曲線急速上移`, `The curve shifts up sharply`], [`曲線向上並保持不變`, `The curve slopes up and is stable`]], 2, `隨時間以較低孳息率估值。`, `Over time the bond is valued at a lower yield.`],
    [`五年期掉期利率 3.85%，五年期國債孳息率 3.60%。掉期息差是？`, `The five-year swap rate is 3.85% and the government yield 3.60%. The swap spread is:`, [[`25 個基點`, `25 basis points`], [`745 個基點`, `745 basis points`], [`107 個基點`, `107 basis points`]], 0, `3.85% − 3.60% = 0.25%。`, `3.85% − 3.60% = 0.25%.`],
    [`哪個理論認為遠期利率是將來即期利率的向上偏差估計？`, `Which theory holds that forwards overstate expected future spot rates?`, [[`純預期`, `Unbiased expectations`], [`流動性偏好`, `Liquidity preference`], [`市場分割`, `Segmented markets`]], 1, `遠期利率包括流動性溢價。`, `Forwards include a liquidity premium.`],
    [`關鍵利率存續期：2 年 0.5，10 年 4.0。2 年期升 0.10%，10 年期跌 0.20%。組合變化約？`, `Key rate durations are 0.5 at 2 years and 4.0 at 10. The 2-year rises 0.10% and the 10-year falls 0.20%. The portfolio changes by about:`, [[`−0.85%`, `−0.85%`], [`+0.45%`, `+0.45%`], [`+0.75%`, `+0.75%`]], 2, `−0.05% + 0.80% = +0.75%。`, `−0.05% + 0.80% = +0.75%.`],
    [`哪個因子一般解釋最多的孳息曲線變化？`, `Which factor usually explains most yield curve movement?`, [[`水平`, `Level`], [`斜率`, `Steepness`], [`曲度`, `Curvature`]], 0, `平行移動佔大部分變異。`, `Parallel shifts account for most of the variance.`],
    [`央行大幅加息，短端升幅大於長端。這稱為？`, `A central bank raises rates sharply and the short end rises more than the long. This is a:`, [[`牛市變陡`, `Bull steepening`], [`熊市變平`, `Bear flattening`], [`熊市變陡`, `Bear steepening`]], 1, `利率上升是熊市，長短差距收窄是變平。`, `Rising rates are bearish; a narrower gap is a flattening.`]
  ],
  terms: [
    [`自舉法`, `Bootstrapping`, `由平價曲線逐個年期推算即期利率。`, `Deriving spot rates one maturity at a time from the par curve.`],
    [`沿曲線滾動`, `Riding the yield curve`, `曲線向上時，買入較長年期債券以賺取孳息率下降的升值。`, `Buying longer bonds on an upward curve to gain as their yield falls with time.`],
    [`掉期息差`, `Swap spread`, `掉期利率高於同年期國債孳息率的差額。`, `The swap rate less the government yield of the same maturity.`],
    [`流動性偏好理論`, `Liquidity preference theory`, `認為投資者會為持有長債要求溢價的理論。`, `The theory that investors demand a premium for holding longer bonds.`],
    [`關鍵利率存續期`, `Key rate duration`, `對單一年期利率變化的敏感度。`, `Sensitivity to a change in the rate at one maturity.`],
    [`債券風險溢價`, `Bond risk premium`, `長債相對短債的預期額外回報。`, `The expected extra return on long over short government bonds.`]
  ]
});
