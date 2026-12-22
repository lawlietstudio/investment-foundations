/* Mock exam bank — CFA Level I · Fixed Income. Original questions written for this site; not CFA Institute material.
   Format, as in module quizzes: [question zh, question en, [[option zh, option en] × 3], answer index, explanation zh, explanation en] */
IF.addExam('fi1', [
  [`以下哪一項屬於消極契約條款（negative covenant）？`, `Which of these is a negative covenant?`,
    [[`限制發行人再發行有抵押的債務`, `A limit on issuing more secured debt`], [`要求發行人按時繳交稅款`, `A requirement to pay taxes on time`], [`要求發行人為資產購買保險`, `A requirement to insure the assets`]], 0,
    `消極條款限制發行人做某些事；積極條款要求發行人做某些事，例如繳稅和保險。`, `Negative covenants restrict what the issuer may do; affirmative covenants require it to do things such as paying taxes and keeping insurance.`],
  [`沒有指定到期日的債券稱為甚麼？`, `What is a bond with no stated maturity date called?`,
    [[`永續債券`, `A perpetual bond`], [`零息債券`, `A zero-coupon bond`], [`浮息票據`, `A floating-rate note`]], 0,
    `永續債券只付息、不還本；零息債券和浮息票據都有到期日。`, `A perpetual bond pays interest but never repays principal; zero-coupon bonds and FRNs both mature.`],
  [`只以發行人整體信用支持、沒有特定抵押品的債券，在美國市場通常稱為甚麼？`, `In US usage, what are bonds backed only by the issuer's general credit, with no specific collateral, usually called?`,
    [[`信用債券（debentures）`, `Debentures`], [`擔保債券（covered bonds）`, `Covered bonds`], [`資產抵押證券`, `Asset-backed securities`]], 0,
    `無抵押債券依賴發行人的整體信用；擔保債券和資產抵押證券都有指定資產支持。`, `Unsecured debentures rely on the issuer's general credit; covered bonds and ABS are backed by specific assets.`]
]);
IF.addExam('fi2', [
  [`哪一種安排會在到期前分期贖回部分債券，從而降低信用風險？`, `Which arrangement retires part of a bond issue before maturity, reducing credit risk?`,
    [[`償債基金條款`, `A sinking fund provision`], [`一次過還本（子彈式）`, `A bullet repayment`], [`可延長到期日的條款`, `An extension option`]], 0,
    `償債基金要求發行人定期贖回部分債券，減少到期時一次過還款的壓力。`, `A sinking fund makes the issuer retire part of the bonds periodically, easing the pressure of a single repayment at maturity.`],
  [`可回售債券的回售權屬於誰？`, `Who holds the put option in a putable bond?`,
    [[`債券持有人`, `The bondholder`], [`發行人`, `The issuer`], [`受託人`, `The trustee`]], 0,
    `回售權讓投資者在利率上升或信用轉差時以預定價格把債券賣回給發行人；贖回權則屬於發行人。`, `The put lets investors sell the bond back at a set price if rates rise or credit worsens; a call option belongs to the issuer.`],
  [`利率大幅下降時，可贖回債券的價格與其他條件相同的不可贖回債券相比如何？`, `If interest rates fall sharply, how does a callable bond's price compare with an otherwise identical non-callable bond?`,
    [[`升幅較小，因為受贖回價限制`, `It rises less, being limited by the call price`], [`升幅較大，因為發行人可能贖回`, `It rises more, as the issuer may call it`], [`兩者的升幅完全相同`, `Both rise by exactly the same amount`]], 0,
    `利率下降時發行人較可能按贖回價贖回，令可贖回債券的價格上升受限，呈負凸性。`, `When rates fall the issuer is likelier to call at the call price, capping the callable bond's price and giving negative convexity.`]
]);
IF.addExam('fi3', [
  [`大部分債券在哪裡進行二手交易？`, `Where do most bonds trade in the secondary market?`,
    [[`場外的交易商市場`, `In over-the-counter dealer markets`], [`設有指令簿的集中交易所`, `On central exchanges with order books`], [`只在一級市場的拍賣中`, `Only in primary market auctions`]], 0,
    `債券種類繁多、成交較少，主要由交易商在場外報價買賣。`, `Bonds are numerous and trade infrequently, so they mainly trade over the counter through dealers.`],
  [`為甚麼廣泛的債券指數比股票指數難以複製？`, `Why is a broad bond index harder to replicate than an equity index?`,
    [[`債券數目多，不少流動性低，成分經常改變`, `There are many issues, many illiquid, and they change often`], [`債券沒有到期日，價格永遠不變`, `Bonds never mature and their prices never change`], [`債券價格全部在交易所即時公佈`, `All bond prices are published live on exchanges`]], 0,
    `新發行和到期令指數成分經常變動，加上很多債券流動性低，完全複製成本很高。`, `New issues and maturities change index membership often, and many bonds are illiquid, so full replication is costly.`],
  [`把新發行的債券直接售予少數合資格的機構投資者，稱為甚麼？`, `Selling a new bond issue directly to a small group of qualified institutional investors is called what?`,
    [[`私人配售`, `A private placement`], [`公開發售`, `A public offering`], [`暗盤交易`, `Grey market trading`]], 0,
    `私人配售不向公眾發售，披露要求較少，但債券流動性較低。`, `A private placement is not offered to the public, with lighter disclosure but less liquid bonds.`]
]);
IF.addExam('fi4', [
  [`交易商以 99 元賣出債券，並約定 7 日後以 99.05 元買回。以一年 360 日計算，回購利率約是多少？`, `A dealer sells a bond for 99 and agrees to buy it back for 99.05 in seven days. On a 360-day basis, what is the repo rate?`,
    [[`2.60%`, `2.60%`], [`0.05%`, `0.05%`], [`2.63%`, `2.63%`]], 0,
    `(0.05 ÷ 99) × 360 ÷ 7 = 2.60%。2.63% 用了一年 365 日，0.05% 是七日的回報。`, `(0.05 ÷ 99) × 360 ÷ 7 = 2.60%. 2.63% uses a 365-day year, and 0.05% is the seven-day return.`],
  [`作為回購抵押品的債券市值 100 元，折讓率 3%。借款人可以借到多少？`, `A bond posted as repo collateral is worth 100 and the haircut is 3%. How much can the borrower raise?`,
    [[`97 元`, `97`], [`103 元`, `103`], [`100 元`, `100`]], 0,
    `貸款 = 抵押品市值 × (1 − 折讓率) = 97 元；折讓率保障借出資金的一方。`, `Loan = collateral value × (1 − haircut) = 97; the haircut protects the cash lender.`],
  [`與投資級發行人相比，高收益發行人的債券一般有甚麼特點？`, `Compared with investment-grade issuers, what are high-yield issuers' bonds typically like?`,
    [[`契約條款較嚴格，較常有抵押`, `Tighter covenants, and more often secured`], [`契約條款較寬鬆，很少有抵押`, `Looser covenants, and rarely secured`], [`年期通常較長，而且沒有贖回條款`, `Usually longer, with no call features`]], 0,
    `高收益發行人違約風險較高，投資者要求更多保障，例如較嚴格的條款和抵押品。`, `High-yield issuers are riskier, so investors demand more protection, such as tighter covenants and collateral.`]
]);
IF.addExam('fi5', [
  [`為甚麼以本國貨幣發行的主權債券，違約風險一般較低？`, `Why do sovereign bonds issued in the local currency generally carry lower default risk?`,
    [[`政府可以加稅或發行貨幣償還`, `The government can raise taxes or create money to repay`], [`本國貨幣債券完全沒有任何風險`, `Local-currency debt carries no risk of any kind`], [`外國投資者不可以購買這類債券`, `Foreign investors are not allowed to buy them`]], 0,
    `政府可以徵稅或印鈔償還本幣債務，但後者可能帶來通脹風險。`, `A government can tax or print money to repay local-currency debt, though printing may bring inflation risk.`],
  [`由政府擁有、獲政府支持發行債券的機構，屬於哪類發行人？`, `A government-owned agency that issues bonds with government support is which kind of issuer?`,
    [[`準政府機構`, `A quasi-government entity`], [`超國家機構`, `A supranational`], [`地方政府`, `A local government`]], 0,
    `準政府機構由政府擁有或支持，例如官方的房屋或出口融資機構。`, `Quasi-government entities are owned or backed by governments, such as official housing or export finance agencies.`],
  [`世界銀行發行債券，屬於哪類發行人？`, `The World Bank issuing bonds is an example of which kind of issuer?`,
    [[`超國家機構`, `A supranational`], [`主權政府`, `A sovereign`], [`準政府機構`, `A quasi-government entity`]], 0,
    `超國家機構由多個國家擁有，例如世界銀行和其他多邊開發銀行。`, `Supranationals are owned by several countries, such as the World Bank and other multilateral development banks.`]
]);
IF.addExam('fi6', [
  [`債券每半年付息一次，年票面利率 6%（每期 3 元）。這個付息期共 182 日，距上次付息已過 60 日。每 100 元面值的應計利息約是多少？`, `A bond pays a 6% coupon semi-annually (3 per period). The coupon period has 182 days and 60 have passed. What is the accrued interest per 100 of face value?`,
    [[`0.99`, `0.99`], [`1.00`, `1.00`], [`3.00`, `3.00`]], 0,
    `3 × 60 ÷ 182 = 0.99（實際日數計算）。1.00 用了 30/360 的日數慣例。`, `3 × 60 ÷ 182 = 0.99 (actual/actual). 1.00 uses a 30/360 day count.`],
  [`債券的全價是 101.50，應計利息是 0.99。淨價（報價）是多少？`, `A bond's full price is 101.50 and accrued interest is 0.99. What is the flat (quoted) price?`,
    [[`100.51`, `100.51`], [`102.49`, `102.49`], [`101.50`, `101.50`]], 0,
    `淨價 = 全價 − 應計利息 = 100.51；買方支付的是全價。`, `Flat price = full price − accrued interest = 100.51; the buyer pays the full price.`],
  [`甚麼情況下最需要使用矩陣定價？`, `When is matrix pricing most needed?`,
    [[`債券很少成交，沒有近期的市場價格`, `The bond rarely trades and has no recent price`], [`債券在交易所每日大量成交`, `The bond trades heavily on an exchange every day`], [`債券是剛發行的政府基準債券`, `The bond is a newly issued government benchmark`]], 0,
    `矩陣定價以年期和信用質素相近的債券孳息率推算，用於缺乏成交的債券。`, `Matrix pricing estimates a yield from bonds of similar maturity and credit quality, for bonds that seldom trade.`]
]);
IF.addExam('fi7', [
  [`半年複利的孳息率是 6%。換算成每年複利一次的孳息率是多少？`, `A yield is 6% with semi-annual compounding. What is the equivalent annually compounded yield?`,
    [[`6.09%`, `6.09%`], [`6.00%`, `6.00%`], [`5.91%`, `5.91%`]], 0,
    `(1 + 0.06 ÷ 2)² − 1 = 6.09%。5.91% 是把每年 6% 換算成半年複利的結果，方向相反。`, `(1 + 0.06 ÷ 2)² − 1 = 6.09%. 5.91% converts the other way, from 6% annual to semi-annual.`],
  [`債券每年票息 5 元，價格 95 元。當期孳息率是多少？`, `A bond pays a $5 annual coupon and trades at $95. What is its current yield?`,
    [[`5.26%`, `5.26%`], [`5.00%`, `5.00%`], [`4.75%`, `4.75%`]], 0,
    `當期孳息率 = 年票息 ÷ 價格 = 5 ÷ 95 = 5.26%。5.00% 是票面利率。`, `Current yield = annual coupon ÷ price = 5 ÷ 95 = 5.26%. 5.00% is the coupon rate.`],
  [`以掉期利率曲線為基準計算的息差稱為甚麼？`, `What is a spread measured over the swap curve called?`,
    [[`I 息差`, `The I-spread`], [`G 息差`, `The G-spread`], [`Z 息差`, `The Z-spread`]], 0,
    `G 息差以政府債券孳息率為基準；Z 息差是加在政府即期利率曲線上的固定息差。`, `The G-spread is over government bond yields; the Z-spread is a constant spread over the government spot curve.`]
]);
IF.addExam('fi8', [
  [`浮息票據的價格低於面值，最可能代表甚麼？`, `A floating-rate note trades below par. What does this most likely mean?`,
    [[`要求的折現息差高於報價息差`, `The required discount margin exceeds the quoted margin`], [`要求的折現息差低於報價息差`, `The required discount margin is below the quoted margin`], [`參考利率剛剛重設為零`, `The reference rate has just reset to zero`]], 0,
    `市場要求的息差高於票據支付的息差，票據便要以折讓價交易，補償較低的息差。`, `When the market requires more spread than the note pays, it trades at a discount to make up the shortfall.`],
  [`面值 100 元、90 日到期的國庫券，以 4% 的銀行貼現率報價（一年 360 日）。價格是多少？`, `A 90-day Treasury bill with face value 100 is quoted at a 4% discount rate (360-day year). What is its price?`,
    [[`99.00`, `99.00`], [`99.01`, `99.01`], [`96.00`, `96.00`]], 0,
    `價格 = 100 × (1 − 0.04 × 90 ÷ 360) = 99.00。99.01 是以 4% 附加利率計算的價格，96.00 忘了按日數調整。`, `Price = 100 × (1 − 0.04 × 90 ÷ 360) = 99.00. 99.01 is the price at a 4% add-on rate, and 96.00 forgets the day-count adjustment.`],
  [`同一隻以折讓價發行的貨幣市場工具，附加孳息率與貼現率相比如何？`, `For the same money market instrument issued at a discount, how does the add-on yield compare with the discount rate?`,
    [[`較高，因為以實際付出的價格為基礎`, `Higher, as it is based on the price paid`], [`較低，因為以面值為基礎`, `Lower, as it is based on face value`], [`兩者必然完全相同`, `They are always exactly the same`]], 0,
    `貼現率以面值計算，低估了以投資金額計的回報；附加孳息率以付出的價格計算。`, `The discount rate is based on face value, understating the return on money invested; the add-on yield uses the price paid.`]
]);
IF.addExam('fi9', [
  [`一年期即期利率 3%，兩年期即期利率 4%。一年後開始的一年期遠期利率約是多少？`, `The one-year spot rate is 3% and the two-year spot rate is 4%. What is the one-year rate one year forward?`,
    [[`5.01%`, `5.01%`], [`4.00%`, `4.00%`], [`3.50%`, `3.50%`]], 0,
    `1.04² ÷ 1.03 − 1 = 5.01%。3.50% 只是兩個利率的平均。`, `1.04² ÷ 1.03 − 1 = 5.01%. 3.50% is merely the average of the two rates.`],
  [`兩年期債券每年付息 5%，一年期和兩年期即期利率分別是 3% 和 4%。債券價格是多少？`, `A two-year bond pays a 5% annual coupon; the one- and two-year spot rates are 3% and 4%. What is its price?`,
    [[`101.93`, `101.93`], [`101.89`, `101.89`], [`100.00`, `100.00`]], 0,
    `5 ÷ 1.03 + 105 ÷ 1.04² = 101.93。101.89 錯誤地以 4% 貼現兩期的現金流。`, `5 ÷ 1.03 + 105 ÷ 1.04² = 101.93. 101.89 wrongly discounts both cash flows at 4%.`],
  [`即期利率曲線向上傾斜時，遠期利率曲線的位置如何？`, `When the spot curve slopes upward, where does the forward curve lie?`,
    [[`在即期利率曲線之上`, `Above the spot curve`], [`在即期利率曲線之下`, `Below the spot curve`], [`與即期利率曲線重疊`, `On top of the spot curve`]], 0,
    `即期利率是由現在到各年期的遠期利率的平均；利率上升時，邊際的遠期利率高於平均。`, `Spot rates average the forward rates up to each maturity; when rates rise, the marginal forward rate is above the average.`]
]);
IF.addExam('fi10', [
  [`兩年期債券每年付息 5%，孳息率 5%，以面值交易。麥考利存續期約是多少？`, `A two-year bond pays a 5% annual coupon, yields 5% and trades at par. What is its Macaulay duration?`,
    [[`1.95 年`, `1.95 years`], [`2.00 年`, `2.00 years`], [`1.86 年`, `1.86 years`]], 0,
    `(1 × 4.762 + 2 × 95.238) ÷ 100 = 1.95 年。1.86 是修正存續期（1.95 ÷ 1.05），2.00 是到期年期。`, `(1 × 4.762 + 2 × 95.238) ÷ 100 = 1.95 years. 1.86 is modified duration (1.95 ÷ 1.05), and 2.00 the maturity.`],
  [`投資者的投資期短於債券的麥考利存續期。如果利率上升，會怎樣？`, `An investor's horizon is shorter than the bond's Macaulay duration. What happens if rates rise?`,
    [[`價格風險佔主導，投資者會有損失`, `Price risk dominates, so the investor loses`], [`再投資風險佔主導，投資者會得益`, `Reinvestment risk dominates, so the investor gains`], [`兩種風險剛好抵銷，沒有影響`, `The two risks exactly offset, with no effect`]], 0,
    `投資期短於存續期時，出售時的價格損失大於較高的再投資收益。`, `With a horizon shorter than duration, the price loss on sale outweighs the higher reinvestment income.`],
  [`以溢價買入的債券持有至到期，期間利率不變。債券價格會怎樣變化？`, `A bond bought at a premium is held to maturity with rates unchanged. How does its price behave?`,
    [[`隨時間逐漸下降至面值`, `It falls gradually towards par`], [`隨時間逐漸上升`, `It rises gradually over time`], [`一直維持在買入價`, `It stays at the purchase price`]], 0,
    `債券價格會隨時間趨向面值（拉向面值效應），溢價債券的價格逐漸下降。`, `Bond prices converge on par over time (pull to par), so a premium bond's price drifts down.`]
]);
IF.addExam('fi11', [
  [`債券的修正存續期是 6.5。孳息率上升 50 個基點，價格約變動多少？`, `A bond's modified duration is 6.5. If its yield rises 50 basis points, what is the approximate price change?`,
    [[`−3.25%`, `−3.25%`], [`−6.50%`, `−6.50%`], [`−0.33%`, `−0.33%`]], 0,
    `−6.5 × 0.005 = −3.25%。−6.50% 對應 100 個基點的變動。`, `−6.5 × 0.005 = −3.25%. −6.50% would be for a 100 basis point move.`],
  [`債券價格是 100。孳息率下降 10 個基點時價格是 100.52，上升 10 個基點時是 99.48。近似修正存續期是多少？`, `A bond is priced at 100. If its yield falls 10 bp the price is 100.52; if it rises 10 bp, 99.48. What is the approximate modified duration?`,
    [[`5.2`, `5.2`], [`10.4`, `10.4`], [`0.52`, `0.52`]], 0,
    `(100.52 − 99.48) ÷ (2 × 0.001 × 100) = 5.2。10.4 漏了分母中的 2。`, `(100.52 − 99.48) ÷ (2 × 0.001 × 100) = 5.2. 10.4 leaves the 2 out of the denominator.`],
  [`債券持倉市值 1,000 萬元，修正存續期 7。基點價值（PVBP）約是多少？`, `A bond position is worth $10 million with a modified duration of 7. What is its price value of a basis point (PVBP)?`,
    [[`7,000 元`, `$7,000`], [`70,000 元`, `$70,000`], [`700 元`, `$700`]], 0,
    `1,000 萬 × 7 × 0.0001 = 7,000 元，即孳息率每變動 1 個基點的價值變化。`, `$10m × 7 × 0.0001 = $7,000, the value change for a one basis point move in yield.`]
]);
IF.addExam('fi12', [
  [`修正存續期 8，凸性 90。孳息率上升 100 個基點，價格約變動多少？`, `Modified duration is 8 and convexity 90. If the yield rises 100 basis points, what is the approximate price change?`,
    [[`−7.55%`, `−7.55%`], [`−8.45%`, `−8.45%`], [`−8.00%`, `−8.00%`]], 0,
    `−8 × 0.01 + ½ × 90 × 0.01² = −8% + 0.45% = −7.55%。凸性的調整永遠是正數；−8.00% 忽略了凸性。`, `−8 × 0.01 + ½ × 90 × 0.01² = −8% + 0.45% = −7.55%. The convexity adjustment is always positive; −8.00% ignores convexity.`],
  [`其他條件相同，以下哪隻債券的凸性最高？`, `All else equal, which bond has the highest convexity?`,
    [[`30 年期零息債券`, `A 30-year zero-coupon bond`], [`5 年期高票息債券`, `A 5-year high-coupon bond`], [`2 年期浮息票據`, `A 2-year floating-rate note`]], 0,
    `年期越長、票息越低（零息）、孳息率越低，存續期和凸性越高。`, `Longer maturity, lower coupons (zero) and lower yields all mean higher duration and convexity.`],
  [`組合 60% 投資於存續期 4 的債券、40% 投資於存續期 9 的債券。組合的存續期是多少？`, `A portfolio holds 60% in bonds with duration 4 and 40% in bonds with duration 9. What is its duration?`,
    [[`6.0`, `6.0`], [`6.5`, `6.5`], [`5.0`, `5.0`]], 0,
    `按市值加權：0.6 × 4 + 0.4 × 9 = 6.0。6.5 是沒有加權的簡單平均。`, `Market-value weighted: 0.6 × 4 + 0.4 × 9 = 6.0. 6.5 is the unweighted average.`]
]);
IF.addExam('fi13', [
  [`為甚麼可贖回債券應該用有效存續期，而不是修正存續期？`, `Why should a callable bond's risk be measured with effective rather than modified duration?`,
    [[`它的現金流會隨利率改變`, `Its cash flows change as rates change`], [`它沒有固定的票面利率`, `It has no fixed coupon rate`], [`它的價格不受利率影響`, `Its price is not affected by rates`]], 0,
    `嵌入期權令現金流取決於利率；有效存續期以基準曲線的變動重新估值，反映這個影響。`, `The embedded option makes cash flows depend on rates; effective duration revalues the bond for benchmark curve shifts to capture this.`],
  [`債券價格是 101.00。基準曲線下移 25 個基點時價格是 102.20，上移 25 個基點時是 99.60。有效存續期約是多少？`, `A bond is priced at 101.00. If the benchmark curve shifts down 25 bp the price is 102.20; if up 25 bp, 99.60. What is its effective duration?`,
    [[`5.15`, `5.15`], [`10.30`, `10.30`], [`2.57`, `2.57`]], 0,
    `(102.20 − 99.60) ÷ (2 × 0.0025 × 101.00) = 5.15。`, `(102.20 − 99.60) ÷ (2 × 0.0025 × 101.00) = 5.15.`],
  [`關鍵利率存續期量度甚麼？`, `What does key rate duration measure?`,
    [[`對收益率曲線某一年期變動的敏感度`, `Sensitivity to a change at one maturity on the curve`], [`對整條曲線平行移動的敏感度`, `Sensitivity to a parallel shift of the whole curve`], [`對發行人信用評級變動的敏感度`, `Sensitivity to the issuer's credit rating`]], 0,
    `關鍵利率存續期反映曲線形狀改變的風險；各個關鍵利率存續期之和約等於有效存續期。`, `Key rate durations capture curve-shape risk; together they add up to roughly the effective duration.`]
]);
IF.addExam('fi14', [
  [`債券的違約機率是 2%，違約時的回收率是 40%。預期損失是多少？`, `A bond has a 2% probability of default and a 40% recovery rate. What is the expected loss?`,
    [[`1.2%`, `1.2%`], [`0.8%`, `0.8%`], [`2.0%`, `2.0%`]], 0,
    `預期損失 = 違約機率 × 違約損失率 = 2% × (1 − 40%) = 1.2%。0.8% 錯誤地用了回收率。`, `Expected loss = probability of default × loss given default = 2% × (1 − 40%) = 1.2%. 0.8% wrongly uses the recovery rate.`],
  [`以下哪一項是信用評級的局限？`, `Which is a limitation of credit ratings?`,
    [[`評級的變動可能比市場價格慢`, `They can change more slowly than market prices`], [`評級能準確預測每一次違約`, `They predict every default precisely`], [`評級完全不考慮發行人的財務狀況`, `They ignore the issuer's finances entirely`]], 0,
    `評級機構較少調整評級，市場息差往往先反映信用質素的改變；評級亦可能出錯。`, `Agencies change ratings infrequently, so market spreads often move first; ratings can also be wrong.`],
  [`以下哪種情況通常令信用息差擴闊？`, `Which situation usually widens credit spreads?`,
    [[`經濟衰退和市場流動性下降`, `Recession and falling market liquidity`], [`經濟擴張和違約率下降`, `Expansion and falling default rates`], [`交易商的庫存和報價增加`, `Dealers holding more inventory and quoting more`]], 0,
    `經濟轉差令預期違約和風險厭惡上升，流動性下降亦增加流動性溢價。`, `A weaker economy raises expected defaults and risk aversion, and lower liquidity adds to the liquidity premium.`]
]);
IF.addExam('fi15', [
  [`以下哪一項屬於主權信用分析中的外部因素？`, `Which is an external factor in sovereign credit analysis?`,
    [[`外匯儲備相對外債的水平`, `Foreign reserves relative to external debt`], [`政府的財政赤字`, `The government's budget deficit`], [`中央銀行的獨立性`, `The central bank's independence`]], 0,
    `外部因素包括外匯儲備、經常帳和外債；財政赤字屬財政因素，央行獨立性屬貨幣因素。`, `External factors include reserves, the current account and foreign debt; the deficit is a fiscal factor and central bank independence a monetary one.`],
  [`為甚麼主權的外幣債務評級往往低於本幣債務評級？`, `Why is a sovereign's foreign-currency rating often lower than its local-currency rating?`,
    [[`政府不能自行印製外幣還債`, `It cannot print foreign currency to repay`], [`外幣債務的年期通常較短`, `Foreign-currency debt is usually shorter`], [`評級機構只評核外幣債務`, `Agencies rate only foreign-currency debt`]], 0,
    `償還外幣債務要依賴出口收入、儲備或外部融資，風險較高。`, `Repaying foreign-currency debt depends on export earnings, reserves or external funding, so it is riskier.`],
  [`一隻只以收費橋樑的路費收入償還的債券，屬於哪類地方政府債券？`, `A bond repaid only from a toll bridge's tolls is which kind of municipal bond?`,
    [[`收入債券`, `A revenue bond`], [`一般責任債券`, `A general obligation bond`], [`主權債券`, `A sovereign bond`]], 0,
    `收入債券以特定項目的收入償還；一般責任債券以政府的徵稅能力支持。`, `Revenue bonds are repaid from a specific project's income; general obligation bonds are backed by the government's taxing power.`]
]);
IF.addExam('fi16', [
  [`信用分析的四個 C 之中，哪一個是指管理層的誠信和往績？`, `Among the four Cs of credit analysis, which refers to management's integrity and track record?`,
    [[`品格（character）`, `Character`], [`償債能力（capacity）`, `Capacity`], [`抵押品（collateral）`, `Collateral`]], 0,
    `四個 C 是償債能力、抵押品、契約條款和品格；品格關乎管理層的質素和誠信。`, `The four Cs are capacity, collateral, covenants and character; character concerns management's quality and integrity.`],
  [`公司債務 600 元，EBITDA 150 元。債務 ÷ EBITDA 是多少？`, `A company has debt of $600 and EBITDA of $150. What is debt to EBITDA?`,
    [[`4.0 倍`, `4.0 times`], [`0.25 倍`, `0.25 times`], [`3.0 倍`, `3.0 times`]], 0,
    `600 ÷ 150 = 4.0 倍；比率越高，槓桿越高，信用風險越大。`, `600 ÷ 150 = 4.0 times; the higher the ratio, the higher the leverage and credit risk.`],
  [`一家高收益發行人的次級債券，評級一般怎樣釐定？`, `How is a high-yield issuer's subordinated bond usually rated?`,
    [[`低於發行人評級，下調的級數比投資級發行人多`, `Below the issuer rating, notched more than for safer issuers`], [`與發行人評級相同，不作任何調整`, `The same as the issuer rating, with no adjustment`], [`高於發行人評級，因為有較高的票息`, `Above the issuer rating, thanks to its higher coupon`]], 0,
    `次級債券的回收率較低，評級要向下調整；違約風險較高的發行人，調整幅度較大。`, `Subordinated debt recovers less, so it is notched down, and more so for riskier issuers.`]
]);
IF.addExam('fi17', [
  [`在資產證券化中，特殊目的實體為甚麼重要？`, `Why is the special purpose entity important in securitisation?`,
    [[`令資產與發起人的破產風險隔離`, `It isolates the assets from the originator's bankruptcy`], [`令發起人可以保留所有資產的風險`, `It lets the originator keep all the assets' risk`], [`令證券不需要任何信用評級`, `It removes the need for any credit rating`]], 0,
    `特殊目的實體買入資產並發行證券，即使發起人破產，資產仍用於償還投資者。`, `The SPE buys the assets and issues securities, so even if the originator fails, the assets still serve the investors.`],
  [`與一般資產抵押證券相比，擔保債券（covered bonds）有甚麼特點？`, `How do covered bonds differ from ordinary asset-backed securities?`,
    [[`資產留在發行人的資產負債表，投資者可向發行人和資產池雙重追索`, `Assets stay with the issuer, with recourse to issuer and pool`], [`資產轉移到特殊目的實體，投資者不能向發行人追索`, `Assets move to an SPE, with no recourse to the issuer`], [`沒有任何資產支持，只依賴發行人的信用`, `They have no assets behind them, only the issuer's credit`]], 0,
    `擔保債券提供雙重追索權，所以信用風險通常低於同一發行人的無抵押債券。`, `Covered bonds give dual recourse, so their credit risk is usually below the issuer's unsecured debt.`],
  [`對發放貸款的銀行來說，資產證券化有甚麼好處？`, `What is a benefit of securitisation for a bank that originates loans?`,
    [[`騰出資本，可以發放更多貸款`, `It frees up capital to make more loans`], [`令銀行承擔更多信用風險`, `It increases the bank's credit risk`], [`令銀行不用再遵守任何監管規定`, `It exempts the bank from all regulation`]], 0,
    `把貸款出售予特殊目的實體可以回收資金、騰出資本，並把風險分散給投資者。`, `Selling loans to an SPE recovers funds, frees capital and spreads the risk among investors.`]
]);
IF.addExam('fi18', [
  [`以下哪一項屬於內部信用增強？`, `Which of these is an internal credit enhancement?`,
    [[`超額抵押`, `Overcollateralisation`], [`銀行信用狀`, `A bank letter of credit`], [`第三方擔保`, `A third-party guarantee`]], 0,
    `內部增強包括分級、超額抵押、超額利差和儲備帳戶；信用狀和擔保來自外部第三方。`, `Internal enhancements include subordination, overcollateralisation, excess spread and reserve accounts; letters of credit and guarantees come from outside parties.`],
  [`信用卡資產抵押證券在鎖定期（循環期）內，收回的本金會怎樣處理？`, `During the lockout (revolving) period of a credit card ABS, what happens to principal repayments?`,
    [[`用來購買新的應收帳款，不付給投資者`, `They buy new receivables rather than going to investors`], [`立即全數付給高級分級的投資者`, `They go at once to senior investors`], [`按比例分配給所有分級的投資者`, `They are shared pro rata among all tranches`]], 0,
    `循環期內投資者只收利息，本金用於補充資產池；之後才進入攤還期。`, `During the revolving period investors receive only interest and principal replenishes the pool; amortisation comes later.`],
  [`資產池 100 元分為高級 80 元、中級 15 元和股權級 5 元。如果損失 8 元，哪些分級受損？`, `A pool of 100 is split into senior 80, mezzanine 15 and equity 5 tranches. If losses are 8, which tranches lose?`,
    [[`股權級損失 5 元，中級損失 3 元`, `Equity loses 5 and mezzanine 3`], [`每個分級都按比例各損失 8%`, `Each tranche loses 8%`], [`高級分級最先承擔全部 8 元損失`, `The senior tranche loses 8 first`]], 0,
    `損失由最低級別開始承擔：股權級先全數損失 5 元，其餘 3 元由中級承擔，高級不受影響。`, `Losses hit the lowest tranche first: the equity tranche absorbs 5, the mezzanine the remaining 3, and the senior is untouched.`]
]);
IF.addExam('fi19', [
  [`利率下降時，按揭轉手證券的投資者面對甚麼風險？`, `When interest rates fall, what risk do mortgage pass-through investors face?`,
    [[`收縮風險：提早還款增加，以較低利率再投資`, `Contraction risk: more prepayments, reinvested at lower rates`], [`延長風險：提早還款減少，年期因而延長`, `Extension risk: fewer prepayments and a longer life`], [`沒有任何風險，因為價格必定會上升`, `No risk, since the price must rise`]], 0,
    `利率下降令借款人轉按或提早還款，投資者提早收回本金並以較低利率再投資，價格升幅亦受限。`, `Falling rates prompt refinancing, so investors get principal back early to reinvest at lower rates and price gains are capped.`],
  [`在設有計劃攤還分級（PAC）和支持分級的抵押擔保債務憑證（CMO）中，提早還款風險主要由誰吸收？`, `In a CMO with a planned amortisation class (PAC) tranche and a support tranche, which absorbs most of the prepayment risk?`,
    [[`支持分級`, `The support tranche`], [`PAC 分級`, `The PAC tranche`], [`發起按揭的銀行`, `The originating bank`]], 0,
    `支持分級吸收提早還款速度的變化，令 PAC 分級的現金流較穩定。`, `The support tranche absorbs changes in prepayment speed, keeping the PAC tranche's cash flows steadier.`],
  [`與住宅按揭抵押證券相比，商業按揭抵押證券（CMBS）的提早還款風險為甚麼較低？`, `Why do commercial MBS (CMBS) carry less prepayment risk than residential MBS?`,
    [[`貸款層面設有鎖定期、提早還款罰款等保障`, `Loans carry lockouts and prepayment penalties`], [`商業貸款的借款人永遠不會提早還款`, `Commercial borrowers can never repay early`], [`商業按揭的利率永遠是浮動的`, `Commercial mortgages always have floating rates`]], 0,
    `商業貸款常有提早還款鎖定期、償債替代（defeasance）、提早還款罰款或孳息維持條款。`, `Commercial loans often carry prepayment lockouts, defeasance, prepayment penalties or yield maintenance charges.`]
]);
