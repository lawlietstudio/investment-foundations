/* Mock exam item sets — CFA Level II · Fixed Income. Original cases written for this site; not CFA Institute material. */
IF.addCase('l2fi1', {
  title: [`瑪拉的曲線交易`, `Marla's curve trade`],
  v: [
    ['p', `基金經理 Marla Quist 管理國債組合。今日的即期利率如下：`, `Marla Quist manages a government bond fund. Today's spot rates are:`],
    ['tbl', { head: [[`年期`, `Maturity`], [`即期利率`, `Spot rate`]], rows: [[[`1 年`, `1 year`], '2.0%'], [[`2 年`, `2 years`], '2.6%'], [[`3 年`, `3 years`], '3.1%']] }],
    ['p', `她打算買入三年期零息國債（價格 91.25 元）並持有一年，預期曲線不變。她的組合關鍵利率存續期是：2 年 0.8、5 年 1.7、10 年 3.5。風險部門要求她評估一個情景：2 年期利率上升 0.40%，5 年期上升 0.20%，10 年期不變。`, `She plans to buy a three-year zero-coupon government bond at $91.25 and hold it for a year, expecting the curve not to change. Her fund's key rate durations are 0.8 at 2 years, 1.7 at 5 and 3.5 at 10. The risk team asks for a scenario in which the 2-year rate rises 0.40%, the 5-year 0.20% and the 10-year stays put.`],
    ['p', `一位同事說：「你的滾動策略等於認為市場的遠期利率過高。」`, `A colleague remarks: "Your roll-down strategy amounts to saying the market's forward rates are too high."`]
  ],
  qs: [
    [`一年後的一年期遠期利率最接近：`, `The one-year rate one year forward is closest to:`, [[`3.2%`, `3.2%`], [`2.6%`, `2.6%`], [`2.3%`, `2.3%`]], 0, `1.026² ÷ 1.02 − 1 = 3.20%。`, `1.026² ÷ 1.02 − 1 = 3.20%.`],
    [`如果曲線不變，Quist 的一年回報最接近：`, `If the curve doesn't change, Quist's one-year return is closest to:`, [[`3.1%`, `3.1%`], [`2.0%`, `2.0%`], [`4.1%`, `4.1%`]], 2, `一年後價格 100 ÷ 1.026² = 95.00；95.00 ÷ 91.25 − 1 = 4.1%。`, `Its price in a year is 100 ÷ 1.026² = 95.00; 95.00 ÷ 91.25 − 1 = 4.1%.`],
    [`在該情景下，組合價值變化最接近：`, `In the scenario, the fund's value changes by about:`, [[`−1.20%`, `−1.20%`], [`−0.66%`, `−0.66%`], [`−0.32%`, `−0.32%`]], 1, `−0.8 × 0.40% − 1.7 × 0.20% = −0.66%。`, `−0.8 × 0.40% − 1.7 × 0.20% = −0.66%.`],
    [`同事的說法是：`, `The colleague's remark is:`, [[`正確`, `Correct`], [`錯誤，等於認為遠期利率過低`, `Wrong: it says forwards are too low`], [`錯誤，兩者沒有關係`, `Wrong: the two are unrelated`]], 0, `曲線不變，即將來即期利率低於遠期利率。`, `An unchanged curve means future spot rates come in below the forwards.`]
  ]
});
IF.addCase('l2fi2', {
  title: [`一棵兩年的利率樹`, `A two-year rate tree`],
  v: [
    ['p', `分析員 Theo Marsh 用已校準的二項式樹為兩年期、票息 4%、每年派息的普通國債估值。面值 100。今日一年期利率 2.5%，一年後是 4.2% 或 3.0%，機率各半。`, `Theo Marsh values a two-year, 4% annual-pay, option-free government bond with a calibrated binomial tree. Par is 100. The one-year rate is 2.5% today and in a year 4.2% or 3.0% with equal chances.`],
    ['p', `他考慮兩個改動：（一）把波幅假設提高，並重新校準樹；（二）改用 Vasicek 模型。他亦要為一批按揭抵押證券估值。`, `He considers two changes: (1) raising the volatility assumption and recalibrating, and (2) switching to the Vasicek model. He must also value a set of mortgage-backed securities.`]
  ],
  qs: [
    [`一年後高利率節點的債券價值（不計當日票息）最接近：`, `The bond's value at the higher-rate node in a year, excluding that day's coupon, is closest to:`, [[`100.97`, `100.97`], [`99.81`, `99.81`], [`95.97`, `95.97`]], 1, `104 ÷ 1.042 = 99.81。`, `104 ÷ 1.042 = 99.81.`],
    [`債券今日的價值最接近：`, `The bond's value today is closest to:`, [[`101.84`, `101.84`], [`97.94`, `97.94`], [`104.39`, `104.39`]], 0, `(0.5 × (99.81 + 100.97) + 4) ÷ 1.025 = 101.84。`, `(0.5 × (99.81 + 100.97) + 4) ÷ 1.025 = 101.84.`],
    [`改動（一）之後，這隻債券的價值會：`, `After change (1), this bond's value will:`, [[`上升`, `Rise`], [`下跌`, `Fall`], [`不變`, `Stay the same`]], 2, `普通債券的價值由現時曲線決定，樹會重新校準。`, `Today's curve sets an option-free bond's value, and the tree is recalibrated to it.`],
    [`以下哪項最準確？`, `Which statement is most accurate?`, [[`Vasicek 模型不容許負利率`, `Vasicek rules out negative rates`], [`按揭證券應以蒙地卡羅模擬估值`, `Mortgage securities call for Monte Carlo`], [`增加模擬路徑可消除模型錯誤`, `More simulated paths remove model error`]], 1, `提前還款視乎利率路徑；更多路徑只提高精確度。`, `Prepayments are path dependent; more paths only add precision.`]
  ]
});
IF.addCase('l2fi3', {
  title: [`期權值多少？`, `What is the option worth?`],
  v: [
    ['p', `Oona Blake 比較三隻由同一公司發行、票息 4%、兩年期的債券：普通、可贖回和可回售，期權都可在一年後按 100 行使。利率樹：今日 2.5%，一年後 4.2% 或 3.0%，機率各半。`, `Oona Blake compares three two-year, 4% bonds of one issuer: straight, callable and putable, with each option exercisable at 100 in one year. The rate tree is 2.5% today, then 4.2% or 3.0% with equal chances.`],
    ['p', `另外，該公司有一隻可轉換債券：面值 1,000，轉換價 50 元，股價 47 元，市價 1,034 元，相同條款的普通債券值 905 元。`, `The company also has a convertible: par 1,000, conversion price $50, share price $47, market price $1,034, and a similar straight bond worth $905.`]
  ],
  qs: [
    [`可贖回債券的價值最接近：`, `The callable bond is worth about:`, [[`101.84`, `101.84`], [`101.94`, `101.94`], [`101.37`, `101.37`]], 2, `低利率節點 100.97 降至 100；(0.5 × (99.81 + 100) + 4) ÷ 1.025 = 101.37。`, `The low-rate node falls from 100.97 to 100; (0.5 × (99.81 + 100) + 4) ÷ 1.025 = 101.37.`],
    [`可回售債券的回售權價值最接近：`, `The put in the putable bond is worth about:`, [[`0.09`, `0.09`], [`0.47`, `0.47`], [`0.19`, `0.19`]], 0, `可回售值 101.94，減普通債券 101.84。`, `The putable is worth 101.94, less 101.84 for the straight bond.`],
    [`如果波幅假設上升，可贖回債券的：`, `If assumed volatility rises, the callable bond's:`, [[`價值和 OAS 都上升`, `Value and OAS both rise`], [`價值和 OAS 都下降`, `Value and OAS both fall`], [`價值下跌而 OAS 上升`, `Value falls and OAS rises`]], 1, `贖回權更值錢，模型價值下跌，所需 OAS 較小。`, `The call gains value, so model value falls and a smaller OAS matches the price.`],
    [`可轉換債券的轉換溢價比率最接近：`, `The convertible's conversion premium ratio is closest to:`, [[`10%`, `10%`], [`14%`, `14%`], [`3%`, `3%`]], 0, `轉換比率 20，市場轉換價 51.70；÷ 47 − 1 = 10%。`, `The ratio is 20 and the market conversion price 51.70; ÷ 47 − 1 = 10%.`]
  ]
});
IF.addCase('l2fi4', {
  title: [`洛克沃德工業的信用風險`, `Credit risk at Lockwood Industries`],
  v: [
    ['p', `Dev Anand 分析 Lockwood Industries 的三年期零息公司債，面值 1,000 元。他假設每年危險率 3%，回收率 30%，無風險利率在各年期都是 4%。`, `Dev Anand analyses a three-year zero-coupon bond of Lockwood Industries with par of $1,000. He assumes a 3% annual hazard rate, 30% recovery and a risk-free rate of 4% at every maturity.`],
    ['p', `他又留意到，公司過去一年的信用息差曲線由向上變成向下。團隊正討論採用哪種模型：甲主張利用公司股價和股票波幅；乙主張以宏觀和公司數據估計違約強度。`, `He also notes that the company's credit spread curve has gone from upward to downward sloping over the year. His team is debating models: A favours using the share price and its volatility; B favours estimating default intensity from macro and company data.`]
  ],
  qs: [
    [`第二年的預期損失（未折現）最接近：`, `Expected loss in year two, before discounting, is closest to:`, [[`20.2`, `20.2`], [`19.6`, `19.6`], [`8.4`, `8.4`]], 1, `敞口 961.54 × 70% × (3% × 97%) = 19.59。`, `Exposure of 961.54 × 70% × (3% × 97%) = 19.59.`],
    [`CVA 是 54.34。債券的公允價值最接近：`, `The CVA is 54.34. The bond's fair value is closest to:`, [[`834.7`, `834.7`], [`889.0`, `889.0`], [`943.3`, `943.3`]], 0, `1,000 ÷ 1.04³ − 54.34 = 834.7。`, `1,000 ÷ 1.04³ − 54.34 = 834.7.`],
    [`信用息差最接近：`, `The credit spread is closest to:`, [[`90 個基點`, `90 basis points`], [`300 個基點`, `300 basis points`], [`220 個基點`, `220 basis points`]], 2, `(1,000 ÷ 834.7)^(1/3) − 1 = 6.21%，減 4%；亦接近 3% × 70%。`, `(1,000 ÷ 834.7)^(1/3) − 1 = 6.21%, less 4%; also close to 3% × 70%.`],
    [`有關曲線和模型，最準確的是：`, `Which is most accurate about the curve and the models?`, [[`曲線反映短期違約風險上升；甲主張結構模型`, `Near-term risk has risen; A favours a structural model`], [`曲線反映長期違約風險上升；甲主張簡化模型`, `Long-term risk has risen; A favours a reduced-form model`], [`曲線反映短期風險下降；乙主張結構模型`, `Near-term risk has fallen; B favours a structural model`]], 0, `息差倒掛顯示短期壓力；用股價和波幅推算資產屬結構模型。`, `An inverted spread curve shows near-term stress; inferring assets from equity is structural.`]
  ]
});
IF.addCase('l2fi5', {
  title: [`范多倫的 CDS 部署`, `Van Doren's CDS positions`],
  v: [
    ['p', `對沖基金經理 Lise van Doren 考慮三項交易：`, `Hedge fund manager Lise van Doren considers three trades:`],
    ['ul', [`<b>甲公司</b>（投資級）：五年期 CDS 信用息差 1.6%，固定票息 1%，存續期 4.6。她認為信用會轉差，考慮買入 2,000 萬元保障。`, `<b>乙公司</b>：五年期債券信用息差 2.9%，五年期 CDS 信用息差 2.3%。`, `<b>丙公司</b>：她預期短期流動性危機會過去，但長期競爭力下降，即信用曲線會變陡。`], [`<b>Company A</b> (investment grade): five-year CDS spread 1.6%, fixed coupon 1%, duration 4.6. She expects credit to weaken and may buy $20 million of protection.`, `<b>Company B</b>: five-year bond credit spread 2.9%, five-year CDS spread 2.3%.`, `<b>Company C</b>: she expects a short-term liquidity squeeze to pass but long-term competitiveness to decline, so the credit curve will steepen.`]]
  ],
  qs: [
    [`買入甲公司保障時，前期付款最接近：`, `The upfront payment on Company A is closest to:`, [[`她付出 55.2 萬元`, `She pays $552,000`], [`她收取 55.2 萬元`, `She receives $552,000`], [`她付出 147.2 萬元`, `She pays $1,472,000`]], 0, `(1.6% − 1%) × 4.6 × 2,000 萬 = 55.2 萬。`, `(1.6% − 1%) × 4.6 × $20 million = $552,000.`],
    [`如果甲的息差升至 2.0%，她的獲利最接近：`, `If A's spread rises to 2.0%, her gain is closest to:`, [[`8.0 萬元`, `$80,000`], [`92.0 萬元`, `$920,000`], [`36.8 萬元`, `$368,000`]], 2, `0.4% × 4.6 × 2,000 萬 = 36.8 萬。`, `0.4% × 4.6 × $20 million = $368,000.`],
    [`對乙公司，最合適的相對價值交易是：`, `The best relative value trade in Company B is to:`, [[`沽空債券，沽出保障`, `Short the bond and sell protection`], [`買入債券，買入保障`, `Buy the bond and buy protection`], [`買入債券，沽出保障`, `Buy the bond and sell protection`]], 1, `負基差：收 2.9%、付 2.3%。`, `The basis is negative: receive 2.9%, pay 2.3%.`],
    [`對丙公司，她應該：`, `In Company C she should:`, [[`買入長期保障，沽出短期保障`, `Buy long-term and sell short-term protection`], [`買入短期保障，沽出長期保障`, `Buy short-term and sell long-term protection`], [`買入長期和短期保障`, `Buy both long- and short-term protection`]], 0, `長期息差相對擴闊，長期保障升值。`, `Long spreads widen relative to short, so long protection gains.`]
  ]
});
