/* CFA Level I · Fixed Income · LM2 — Fixed-Income Cash Flows and Types (original content) */
IF.addModule({
  id: 'fi2',
  intro: [
    `債券的現金流可以有很多不同的安排：本金可以到期一次過償還，也可以分期償還；票息可以固定、浮動，或與信用評級、通脹等指標掛鈎；部分債券更附有讓發行人或投資者改變現金流的選擇權。本單元逐一介紹這些結構，再說明法律、監管和稅務因素怎樣影響債券的發行和買賣。`,
    `Bond cash flows can be arranged in many ways: principal may be repaid all at once or in instalments; coupons may be fixed, floating or tied to ratings, inflation and other measures; and some bonds carry options that let the issuer or the investor change the cash flows. This module walks through these structures, then explains how legal, regulatory and tax factors shape how bonds are issued and traded.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`本金的償還方式`, `How principal is repaid`],
      blocks: [
        ['p', `本金的償還方式決定債券在年期內還剩多少本金未還，從而影響投資者承受的信用風險和再投資風險。主要有四種安排：`,
              `How principal is repaid decides how much remains outstanding over the bond's life, which shapes the credit and reinvestment risk investors carry. There are four main arrangements:`],
        ['ul', [`<b>到期一次還本</b>（bullet）：年期內只付票息，全部本金在到期日償還。大部分政府債券和企業債券屬於這一類。`,
                `<b>完全攤還</b>（fully amortizing）：每期付款同時包括利息和部分本金，到期時本金剛好還清，與一般按揭相同。`,
                `<b>部分攤還</b>（partially amortizing）：每期償還部分本金，到期時仍有一筆尾數（balloon payment）要一次過償還。`,
                `<b>償債基金</b>（sinking fund）：發行人按時間表每年贖回一部分已發行的債券，令到期時要償還的本金減少。`],
               [`<b>Bullet</b>: only coupons are paid during the bond's life and all principal is repaid at maturity. Most government and corporate bonds work this way.`,
                `<b>Fully amortizing</b>: each payment covers interest and part of the principal, so the principal is fully repaid by maturity, just like a typical mortgage.`,
                `<b>Partially amortizing</b>: part of the principal is repaid each period, leaving a balloon payment due at maturity.`,
                `<b>Sinking fund</b>: the issuer retires part of the bonds outstanding each year on a schedule, so less principal is left to repay at maturity.`]],
        ['ex', `例子：四種結構的現金流`, `Example: cash flows under the four structures`,
              `以下四隻債券的面值都是 1,000，年期五年，年利率 6%，每年付款一次。部分攤還的債券到期時有 400 尾數；償債基金每年按面值贖回 200 本金。數字經四捨五入。`,
              `Each of the four bonds below has par of 1,000, five years to maturity and a 6% annual rate, paid once a year. The partially amortizing bond leaves a 400 balloon at maturity; the sinking fund retires 200 of principal at par each year. Figures are rounded.`],
        ['tbl', {
          head: [[`年`, `Year`], [`到期一次還本`, `Bullet`], [`完全攤還`, `Fully amortizing`], [`部分攤還（尾數 400）`, `Partially amortizing (400 balloon)`], [`償債基金（每年 200）`, `Sinking fund (200 a year)`]],
          rows: [
            ['1', '60.00', '237.40', '166.44', '260.00'],
            ['2', '60.00', '237.40', '166.44', '248.00'],
            ['3', '60.00', '237.40', '166.44', '236.00'],
            ['4', '60.00', '237.40', '166.44', '224.00'],
            ['5', '1,060.00', '237.40', '566.44', '212.00']
          ]
        }],
        ['p', `完全攤還的每期付款用年金公式計算：付款 = 本金 × r ÷ [1 − (1 + r)<sup>−n</sup>] = 1,000 × 0.06 ÷ (1 − 1.06<sup>−5</sup>) = 237.40。第一年的利息是 1,000 × 6% = 60.00，其餘 177.40 用來還本，所以第二年的利息只按 822.60 計算。隨着本金減少，每期付款中利息的比例越來越低，還本的比例越來越高。`,
              `A fully amortizing payment comes from the annuity formula: payment = principal × r ÷ [1 − (1 + r)<sup>−n</sup>] = 1,000 × 0.06 ÷ (1 − 1.06<sup>−5</sup>) = 237.40. Year 1 interest is 1,000 × 6% = 60.00, and the remaining 177.40 repays principal, so year 2 interest is charged on only 822.60. As principal falls, interest takes a smaller share of each payment and principal a larger one.`],
        ['h3', `償債基金的運作`, `How a sinking fund works`],
        ['p', `償債基金通常容許發行人用兩種方法贖回每年指定的數額：按償債基金價格（多數是面值）以抽籤方式向持有人贖回，或在市場買入債券交付給受託人。債券市價低於面值時，發行人會選擇在市場買回；市價高於面值（通常因為利率下跌）時，發行人會按面值贖回。`,
              `A sinking fund usually lets the issuer retire each year's amount in one of two ways: calling bonds from holders, chosen by lottery, at the sinking fund price (usually par), or buying bonds in the market and delivering them to the trustee. When the price is below par the issuer buys in the market; when it is above par, usually because rates have fallen, the issuer calls bonds at par.`],
        ['p', `對投資者來說，償債基金令到期時要償還的本金較少，信用風險較低；但利率下跌時，被按面值贖回的持有人要把資金以較低的利率再投資，承受再投資風險，亦失去本可得到的價格升幅。`,
              `For investors, a sinking fund means less principal to repay at maturity, so lower credit risk. But when rates fall, holders whose bonds are called at par must reinvest at lower rates, bearing reinvestment risk and missing out on price gains they would otherwise have had.`],
        ['key', `本金可以到期一次過償還、完全攤還、部分攤還（到期有尾數），或透過償債基金逐年贖回。本金越早償還，信用風險越低，但投資者的再投資風險越高。`,
                `Principal may be repaid as a bullet, fully amortized, partially amortized with a balloon, or retired yearly through a sinking fund. The earlier principal comes back, the lower the credit risk but the higher the investor's reinvestment risk.`]
      ]
    },
    {
      id: 'l2',
      title: [`票息的結構`, `Coupon structures`],
      blocks: [
        ['p', `定息債券在整個年期內支付相同的票面利率。浮息票據（floating-rate note，FRN）的票息則定期重設，等於市場參考利率（market reference rate，MRR）加一個固定的報價息差（quoted margin）。報價息差反映發行人在發行時的信用風險，之後不會改變。`,
              `A fixed-rate bond pays the same coupon for its whole life. A floating-rate note (FRN) resets its coupon periodically to a market reference rate (MRR) plus a fixed quoted margin. The quoted margin reflects the issuer's credit risk at issuance and does not change afterwards.`],
        ['f', [`FRN 票息 = MRR + 報價息差；反向浮息票息 = K − L × MRR`, `FRN coupon = MRR + quoted margin; inverse floater coupon = K − L × MRR`], `浮息與反向浮息票據的票息`, `Coupons on floaters and inverse floaters`],
        ['ul', [`<b>利率上限和下限</b>：上限（cap）限制票息最高可以去到多少，保護發行人；下限（floor）保證最低票息，保護投資者。`,
                `<b>反向浮息債券</b>（inverse floater）：票息與參考利率反方向變動。參考利率上升時票息下降，所以利率風險比一般浮息票據高得多。`,
                `<b>累進票息</b>（step-up coupon）：票息按預定時間表逐步上升，通常配合贖回條款，令發行人有誘因提早贖回。`,
                `<b>信用掛鈎票息</b>（credit-linked coupon）：發行人的信用評級下降時票息上升，評級上升時票息下降。`,
                `<b>可持續發展掛鈎債券</b>（sustainability-linked bond）：發行人未能達到預定的可持續發展目標（例如減排）時，票息上調。`,
                `<b>實物支付</b>（payment-in-kind，PIK）：發行人可以用發行更多債券代替現金支付利息，多見於財務壓力較大的高收益發行人，因此票息較高。`,
                `<b>遞延票息</b>（deferred coupon）：首幾年不付票息，之後才開始付較高的票息，適合需要時間才產生現金流的項目。`],
               [`<b>Caps and floors</b>: a cap limits how high the coupon can go, protecting the issuer; a floor guarantees a minimum coupon, protecting investors.`,
                `<b>Inverse floater</b>: the coupon moves opposite to the reference rate, falling when the rate rises, so its interest rate risk is far higher than an ordinary FRN's.`,
                `<b>Step-up coupon</b>: the coupon rises on a preset schedule, usually alongside a call feature that gives the issuer a reason to redeem early.`,
                `<b>Credit-linked coupon</b>: the coupon rises if the issuer's credit rating falls and falls if the rating improves.`,
                `<b>Sustainability-linked bond</b>: the coupon steps up if the issuer misses preset sustainability targets, such as emission cuts.`,
                `<b>Payment-in-kind (PIK)</b>: the issuer may pay interest with more bonds instead of cash; common among stressed high-yield issuers, so the coupon is higher.`,
                `<b>Deferred coupon</b>: no coupons for the first few years, then higher coupons, suiting projects that take time to generate cash.`]],
        ['ca', `加拿大元的浮息工具現在多以 CORRA（加拿大隔夜回購利率平均值）作參考利率，按每期的每日 CORRA 複利計算，期末才知道該期的票息。過去廣泛使用的 CDOR 已在 2024 年 6 月底停止公佈。`,
               `Canadian-dollar floating-rate instruments now mostly reference CORRA (the Canadian Overnight Repo Rate Average), compounded daily over each period, so each coupon is known only at the end of the period. CDOR, once widely used, stopped being published at the end of June 2024.`],
        ['h3', `通脹掛鈎債券`, `Inflation-linked bonds`],
        ['p', `通脹掛鈎債券把現金流與物價指數（通常是消費物價指數）掛鈎，保障投資者的實際購買力。按調整的部分，可分為四種：`,
              `Inflation-linked bonds tie cash flows to a price index, usually the consumer price index, protecting investors' purchasing power. By what gets adjusted, there are four kinds:`],
        ['tbl', {
          head: [[`種類`, `Kind`], [`調整方法`, `How it adjusts`]],
          rows: [
            [[`零息指數化`, `Zero-coupon-indexed`], [`沒有票息，只有到期償還的本金按通脹調整`, `No coupons; only the principal repaid at maturity is adjusted for inflation`]],
            [[`利息指數化`, `Interest-indexed`], [`本金不變，票面利率按通脹調整`, `Principal stays fixed; the coupon rate is adjusted for inflation`]],
            [[`資本指數化`, `Capital-indexed`], [`票面利率不變，本金按通脹調整，票息按調整後的本金計算；最常見`, `The coupon rate stays fixed; principal is adjusted and coupons are paid on it; the most common kind`]],
            [[`指數化年金`, `Indexed-annuity`], [`完全攤還，每期付款按通脹調整`, `Fully amortizing, with each payment adjusted for inflation`]]
          ]
        }],
        ['ex', `例子：資本指數化債券`, `Example: a capital-indexed bond`,
              `一隻資本指數化債券面值 1,000，實際票面利率 2%，每年付息。第一年通脹 3%，本金調整為 1,000 × 1.03 = 1,030，票息是 1,030 × 2% = 20.60。第二年通脹 2%，本金再調整為 1,030 × 1.02 = 1,050.60，票息是 21.01。到期時償還的是累積調整後的本金。`,
              `A capital-indexed bond has par of 1,000 and a 2% real coupon, paid yearly. Inflation is 3% in year 1, so principal becomes 1,000 × 1.03 = 1,030 and the coupon is 1,030 × 2% = 20.60. Inflation is 2% in year 2, so principal becomes 1,030 × 1.02 = 1,050.60 and the coupon is 21.01. At maturity the fully adjusted principal is repaid.`],
        ['ca', `加拿大政府自 1991 年起發行資本指數化的實質回報債券（Real Return Bonds），本金按加拿大消費物價指數調整。政府在 2022 年宣布停止發行新的實質回報債券，但已發行的仍在市場買賣。`,
               `The Government of Canada issued capital-indexed Real Return Bonds from 1991, with principal adjusted to the Canadian CPI. It announced in 2022 that it would stop issuing new ones, though those already issued still trade.`],
        ['key', `浮息票據的票息等於參考利率加報價息差。其他票息結構包括上限和下限、反向浮息、累進、信用掛鈎、可持續發展掛鈎、實物支付和遞延票息。通脹掛鈎債券最常見的是資本指數化：票面利率不變，本金按通脹調整。`,
                `An FRN pays the reference rate plus a quoted margin. Other coupon structures include caps and floors, inverse floaters, step-ups, credit-linked and sustainability-linked coupons, PIK and deferred coupons. The most common inflation-linked bond is capital-indexed: the coupon rate is fixed and principal is adjusted for inflation.`]
      ]
    },
    {
      id: 'l3',
      title: [`或有條款：發行人和投資者的選擇權`, `Contingency provisions: options for issuers and investors`],
      blocks: [
        ['p', `或有條款（contingency provision）是在特定情況下改變債券現金流的條款，通常以內含期權（embedded option）的形式出現。持有期權的一方得到好處，另一方要得到補償：期權屬於發行人，投資者會要求較高的孳息率；期權屬於投資者，投資者會接受較低的孳息率。`,
              `A contingency provision changes a bond's cash flows if certain events happen, usually in the form of an embedded option. The party holding the option benefits and the other side must be compensated: if the issuer holds it, investors demand a higher yield; if investors hold it, they accept a lower one.`],
        ['tbl', {
          head: [[`條款`, `Provision`], [`誰持有選擇權`, `Who holds the option`], [`與相同的普通債券比較`, `Compared with an otherwise identical plain bond`]],
          rows: [
            [[`可贖回`, `Callable`], [`發行人`, `Issuer`], [`孳息率較高`, `Higher yield`]],
            [[`可回售`, `Putable`], [`投資者`, `Investor`], [`孳息率較低`, `Lower yield`]],
            [[`可轉換`, `Convertible`], [`投資者`, `Investor`], [`孳息率較低`, `Lower yield`]],
            [[`或有可轉換`, `Contingent convertible`], [`自動觸發，保護發行人的資本`, `Triggered automatically, protecting the issuer's capital`], [`孳息率較高`, `Higher yield`]]
          ]
        }],
        ['h3', `可贖回債券`, `Callable bonds`],
        ['p', `可贖回債券讓發行人在到期前按贖回價（call price）償還債券。利率下跌時，發行人可以贖回舊債、以較低利率再融資，所以投資者面對再投資風險，債券的價格升幅亦受限制：價格很難遠高於贖回價。主要條款包括：`,
              `A callable bond lets the issuer repay it before maturity at the call price. When rates fall, the issuer can redeem the old bonds and refinance more cheaply, so investors face reinvestment risk and limited price gains: the price rarely rises much above the call price. Key terms include:`],
        ['ul', [`<b>贖回保障期</b>（call protection）：發行後的一段時間內不可贖回，例如「五年不可贖回」。`,
                `<b>贖回時間表</b>：贖回價通常高於面值，並隨時間逐步降至面值，例如第三年 102、第四年 101、之後 100。`,
                `<b>行使方式</b>：美式（保障期後任何時間）、歐式（只限一個日期）和百慕達式（保障期後的指定日期，例如每個付息日）。`,
                `<b>補償性贖回</b>（make-whole call）：贖回價等於餘下現金流按政府債券孳息率加一個小息差折現的現值，令投資者得到充分補償，發行人因而很少為了減低利息成本而行使。`],
               [`<b>Call protection</b>: a period after issuance when the bond cannot be called, such as five years non-call.`,
                `<b>Call schedule</b>: the call price usually starts above par and steps down to par over time, for example 102 in year 3, 101 in year 4 and 100 after that.`,
                `<b>Exercise style</b>: American (any time after the protection period), European (one date only) and Bermudan (set dates after protection, such as each coupon date).`,
                `<b>Make-whole call</b>: the call price is the present value of the remaining cash flows discounted at a government yield plus a small spread, fully compensating investors, so issuers rarely use it to cut interest costs.`]],
        ['ca', `加拿大企業債券常見的補償性贖回稱為「Canada call」：贖回價是面值，與按加拿大政府債券孳息率加指定息差計算的價格（Canada yield price）兩者中較高的一個。`,
               `The usual make-whole call on Canadian corporate bonds is called a Canada call: the call price is the higher of par and the Canada yield price, the price computed at the Government of Canada bond yield plus a set spread.`],
        ['h3', `可回售債券和可延長債券`, `Putable and extendible bonds`],
        ['p', `可回售債券讓投資者在指定日期按回售價（通常是面值）把債券賣回給發行人。利率上升或發行人信用轉差時，投資者可以收回本金再投資，所以這個權利有價值，孳息率因而較低。可延長債券讓投資者選擇把到期日延後，經濟效果與可回售債券相似：一隻可延長至十年的五年期債券，相當於一隻在第五年可回售的十年期債券。`,
              `A putable bond lets investors sell it back to the issuer at the put price, usually par, on set dates. If rates rise or the issuer's credit weakens, investors can take back their principal and reinvest, so the right has value and the yield is lower. An extendible bond lets investors push the maturity out, which works much like a put: a five-year bond extendible to ten years equals a ten-year bond putable in year five.`],
        ['h3', `可轉換債券`, `Convertible bonds`],
        ['p', `可轉換債券讓投資者把債券轉換為發行人的普通股。投資者在股價上升時分享升幅，股價下跌時仍有債券的票息和本金作保障，所以接受較低的票面利率；發行人則以較低的利息成本融資，但轉換後現有股東的權益會被攤薄。`,
              `A convertible bond lets investors swap it for the issuer's common shares. Investors share in any rise in the share price while keeping the bond's coupons and principal as a floor, so they accept a lower coupon; the issuer borrows more cheaply, though conversion dilutes existing shareholders.`],
        ['f', [`轉換價格 = 面值 ÷ 轉換比率；轉換價值 = 股價 × 轉換比率；轉換溢價 = 可轉換債券價格 − 轉換價值`, `Conversion price = par ÷ conversion ratio; conversion value = share price × conversion ratio; conversion premium = convertible price − conversion value`], `可轉換債券的主要量度`, `Key measures for a convertible bond`],
        ['ex', `例子：可轉換債券`, `Example: a convertible bond`,
              `一隻可轉換債券面值 1,000，可轉換為 25 股，所以轉換價格是 1,000 ÷ 25 = 40。現時股價 32，轉換價值是 32 × 25 = 800；債券市價 950，轉換溢價是 950 − 800 = 150，即轉換價值的 18.75%。股價要升至 40 以上，立即轉換才會比按面值收回本金更有利。`,
              `A convertible bond with par of 1,000 converts into 25 shares, so the conversion price is 1,000 ÷ 25 = 40. With the share at 32, the conversion value is 32 × 25 = 800; the bond trades at 950, so the conversion premium is 950 − 800 = 150, or 18.75% of conversion value. The share must rise above 40 before converting beats getting par back.`],
        ['p', `<b>認股權證</b>（warrant）是另一種把債券與股票連結的方法：債券附送可以按指定價格買入股票的權利，權證可以與債券分開買賣。<b>或有可轉換債券</b>（contingent convertible bond，CoCo）則在發行人的資本比率跌穿觸發水平時，自動轉換為股票或被減記，用來在危機時補充銀行的資本。投資者承受較大的損失風險，所以孳息率較高。`,
              `A <b>warrant</b> is another way to link a bond with shares: the bond comes with a right to buy shares at a set price, and the warrant can trade separately. A <b>contingent convertible bond (CoCo)</b> converts into shares or is written down automatically when the issuer's capital ratio falls below a trigger, rebuilding a bank's capital in a crisis. Investors bear a bigger risk of loss, so the yield is higher.`],
        ['ca', `加拿大的銀行發行的優先股和次級債務，按監管要求必須附有「無法持續經營時轉換」（NVCC）條款：監管機構一旦認定銀行無法持續經營，這些工具會轉換為普通股。2020 年起，加拿大的銀行亦開始發行有限追索權資本票據（LRCN），同樣計入監管資本。`,
               `Preferred shares and subordinated debt issued by Canadian banks must carry non-viability contingent capital (NVCC) terms: if the regulator finds a bank no longer viable, these instruments convert into common shares. Since 2020, Canadian banks have also issued limited recourse capital notes (LRCNs), which count as regulatory capital too.`],
        ['w', 'sort', {
          title: [`這個條款主要保障哪一方？`, `Whom does this provision mainly benefit?`],
          cats: [[`發行人`, `Issuer`], [`投資者`, `Investor`]],
          items: [
            { t: [`利率下跌後按 101 贖回債券`, `Redeeming the bonds at 101 after rates fall`], c: 0, x: [`發行人可以用較低的利率再融資。`, `The issuer can refinance at a lower rate.`] },
            { t: [`發行人信用轉差時按面值賣回債券`, `Selling the bonds back at par when the issuer's credit weakens`], c: 1, x: [`這是投資者持有的回售權。`, `This is a put held by investors.`] },
            { t: [`股價大升時把債券轉為股票`, `Converting the bonds into shares after a big share-price rise`], c: 1, x: [`投資者分享股價升幅。`, `Investors share in the rise.`] },
            { t: [`資本比率跌穿觸發水平時把債券減記`, `Writing the bonds down when the capital ratio falls below a trigger`], c: 0, x: [`損失由債券持有人承擔，保護發行人的資本。`, `Bondholders absorb the loss, protecting the issuer's capital.`] },
            { t: [`票面利率設有下限`, `A floor on the coupon rate`], c: 1, x: [`保證投資者的最低票息。`, `It guarantees investors a minimum coupon.`] }
          ]
        }],
        ['key', `或有條款以內含期權的形式改變現金流。發行人持有的期權（贖回、或有轉換）令孳息率較高；投資者持有的期權（回售、延長、轉換）令孳息率較低。轉換價值 = 股價 × 轉換比率。`,
                `Contingency provisions change cash flows through embedded options. Options held by the issuer, such as calls and contingent conversion, raise the yield; options held by investors, such as puts, extensions and conversion, lower it. Conversion value = share price × conversion ratio.`]
      ]
    },
    {
      id: 'l4',
      title: [`法律、監管和稅務因素`, `Legal, regulatory and tax considerations`],
      blocks: [
        ['p', `債券在哪裏發行、以甚麼貨幣計價、向誰出售，決定了它受哪些法律和監管約束，以及投資者要怎樣交稅。`,
              `Where a bond is issued, in what currency and to whom decide which laws and regulations apply and how investors are taxed.`],
        ['tbl', {
          head: [[`類別`, `Type`], [`說明`, `What it is`], [`例子`, `Examples`]],
          rows: [
            [[`本地債券`, `Domestic bond`], [`本地發行人在本國市場以本國貨幣發行`, `Issued by a local issuer in its home market and currency`], [`加拿大公司在加拿大發行的加元債券`, `A Canadian company's Canadian-dollar bond sold in Canada`]],
            [[`外國債券`, `Foreign bond`], [`外國發行人在另一個國家的市場，以該國貨幣發行，受該國法規監管`, `Issued by a foreign issuer in another country's market and currency, under that country's rules`], [`楓葉債券（加拿大）、揚基債券（美國）、武士債券（日本）、熊貓債券（中國）`, `Maple (Canada), Yankee (US), Samurai (Japan) and Panda (China) bonds`]],
            [[`歐洲債券`, `Eurobond`], [`在任何單一國家的監管範圍以外發行，通常由國際銀團承銷`, `Issued outside the jurisdiction of any single country, usually by an international syndicate`], [`在倫敦發行的美元或歐元債券`, `A US-dollar or euro bond issued in London`]],
            [[`全球債券`, `Global bond`], [`同時在歐洲債券市場和至少一個本地市場發行`, `Issued at the same time in the Eurobond market and at least one domestic market`], [`大型主權或超國家機構的發行`, `Large sovereign or supranational issues`]]
          ]
        }],
        ['p', `歐洲債券的名稱與歐元無關，只表示在發行貨幣所屬國家以外發行。歐洲債券的監管和披露要求較寬鬆，傳統上以不記名（bearer）形式發行：持有債券證書的人就是擁有人。現在大部分債券都是記名（registered）或以電子簿記方式持有，擁有人的資料記錄在登記冊上。`,
              `The name Eurobond has nothing to do with the euro; it only means the bond is issued outside the country of its currency. Eurobonds face lighter regulation and disclosure and were traditionally bearer bonds, owned by whoever holds the certificate. Today most bonds are registered or held in book-entry form, with owners recorded in a register.`],
        ['h3', `公開發行和私人配售`, `Public offerings and private placements`],
        ['p', `公開發行要向監管機構提交招股章程，詳細披露發行人的業務、財務和風險，之後任何投資者都可以買賣。私人配售只賣給符合資格的機構或富裕投資者，披露要求較少，發行快、成本低，條款亦可以按買方的要求度身訂造，但債券的流動性較低，投資者會要求較高的孳息率。美國的 Rule 144A 容許合資格機構買家之間轉售私人配售債券，提高了這個市場的流動性。`,
              `A public offering requires a prospectus filed with regulators, fully disclosing the issuer's business, finances and risks, after which anyone can trade the bonds. A private placement is sold only to qualified institutions or wealthy investors, with less disclosure; it is quicker and cheaper and its terms can be tailored to the buyers, but the bonds are less liquid, so investors demand a higher yield. US Rule 144A lets qualified institutional buyers resell privately placed bonds to one another, adding liquidity to that market.`],
        ['ca', `加拿大的證券由各省的證券監管機構監管。公開發行要提交招股章程；經常發債的發行人可以先提交基本儲架招股章程（NI 44-102），之後每次發行只需補充一份簡短的定價文件，幾小時內就可以完成發行。私人配售則依賴豁免，例如 NI 45-106 的認可投資者豁免。`,
               `Canadian securities are regulated by the provincial securities regulators. A public offering needs a prospectus; frequent issuers can file a base shelf prospectus under NI 44-102 and then add only a short pricing supplement for each issue, completing a deal within hours. Private placements rely on exemptions, such as the accredited investor exemption in NI 45-106.`],
        ['h3', `稅務因素`, `Tax considerations`],
        ['ul', [`票息通常作為利息收入，按投資者的一般稅率課稅。`,
                `出售或到期時的資本收益，很多地方的稅率較低，所以同樣的稅前回報，來自資本收益的部分稅後較高。`,
                `以折讓發行的債券（例如零息債券）的折讓稱為原始發行折讓（original issue discount）。部分稅制要求投資者每年按應計方式就這部分利息交稅，即使當年沒有收到現金。`,
                `美國州和地方政府發行的市政債券，利息一般免繳聯邦所得稅，所以孳息率低於同等信用的應課稅債券。`,
                `跨境支付的利息可能要繳預扣稅，會影響外國投資者的需求和發行人選擇在哪裏發行。`],
               [`Coupons are usually taxed as interest income at the investor's ordinary rate.`,
                `Capital gains on sale or at maturity are taxed at lower rates in many places, so for the same pre-tax return, the part that comes as a capital gain is worth more after tax.`,
                `The discount on bonds issued below par, such as zero-coupon bonds, is called original issue discount. Some tax systems make investors pay tax on it each year as it accrues, even though no cash is received.`,
                `Municipal bonds issued by US state and local governments generally pay interest free of federal income tax, so they yield less than taxable bonds of the same credit quality.`,
                `Interest paid across borders may face withholding tax, which affects demand from foreign investors and where issuers choose to borrow.`]],
        ['ca', `在加拿大的非登記戶口，利息收入要全數按邊際稅率課稅，資本收益目前只有一半計入應課稅收入。所以票面利率低、以折讓買入的債券，部分回報以資本收益形式得到，稅後回報較高。零息的本金分拆債券（strip bonds）要每年就應計利息報稅，雖然沒有現金收入，因此較適合放在 RRSP 或 TFSA 這些登記戶口內。`,
               `In a non-registered Canadian account, interest is fully taxed at the marginal rate, while only half of a capital gain is currently taxable. So a low-coupon bond bought at a discount, which earns part of its return as a capital gain, gives a higher after-tax return. Zero-coupon strip bonds require tax on accrued interest every year even though no cash is received, so they suit registered accounts such as an RRSP or TFSA.`],
        ['key', `債券按發行地點可分為本地、外國、歐洲和全球債券。公開發行要提交招股章程；私人配售披露較少、流動性較低。票息通常按一般稅率課稅，資本收益稅率較低，原始發行折讓可能要每年按應計方式交稅。`,
                `By where they are issued, bonds are domestic, foreign, Eurobonds or global bonds. Public offerings need a prospectus; private placements disclose less and are less liquid. Coupons are usually taxed at ordinary rates, capital gains at lower rates, and original issue discount may be taxed yearly as it accrues.`]
      ]
    }
  ],
  quiz: [
    [`以下哪種本金結構在年期內令信用風險下降得最快？`, `Which principal structure reduces credit risk fastest over the bond's life?`,
      [[`到期一次還本`, `Bullet`], [`完全攤還`, `Fully amortizing`], [`部分攤還（有尾數）`, `Partially amortizing with a balloon`]], 1,
      `每期都償還本金，到期時本金已全部還清。`, `Principal is repaid every period and is fully gone by maturity.`],
    [`附償債基金的債券市價低於面值時，發行人通常怎樣履行當年的贖回責任？`, `When a sinking fund bond trades below par, how does the issuer usually meet that year's requirement?`,
      [[`按面值向持有人贖回`, `Call bonds from holders at par value`], [`在市場買回債券交付`, `Buy bonds in the market and deliver them`], [`把現金存入信託戶口`, `Pay the cash into a trust account`]], 1,
      `在市場以低於面值的價格買回較便宜。`, `Buying below par in the market is cheaper.`],
    [`浮息票據的參考利率是 4.2%，報價息差 120 個基點。下一期的年化票息是多少？`, `An FRN's reference rate is 4.2% and its quoted margin is 120 bp. What is the next annualised coupon?`,
      [[`4.2%`, `4.2%`], [`5.4%`, `5.4%`], [`3.0%`, `3.0%`]], 1,
      `票息 = 4.2% + 1.2% = 5.4%。`, `Coupon = 4.2% + 1.2% = 5.4%.`],
    [`參考利率上升時，反向浮息債券的票息會怎樣？`, `When the reference rate rises, what happens to an inverse floater's coupon?`,
      [[`上升`, `It rises`], [`不變`, `It stays the same`], [`下降`, `It falls`]], 2,
      `反向浮息債券的票息與參考利率反方向變動。`, `Its coupon moves opposite to the reference rate.`],
    [`一隻資本指數化債券面值 1,000，實際票面利率 1.5%，每年付息。一年通脹 4% 後，本金和票息分別是多少？`, `A capital-indexed bond has par of 1,000 and a 1.5% real coupon paid yearly. After a year of 4% inflation, what are the principal and the coupon?`,
      [[`1,040 和 15.60`, `1,040 and 15.60`], [`1,000 和 15.00`, `1,000 and 15.00`], [`1,040 和 15.00`, `1,040 and 15.00`]], 0,
      `本金 = 1,000 × 1.04 = 1,040；票息 = 1,040 × 1.5% = 15.60。`, `Principal = 1,000 × 1.04 = 1,040; coupon = 1,040 × 1.5% = 15.60.`],
    [`其他條件相同，可贖回債券的孳息率與不可贖回債券相比怎樣？`, `Other things equal, how does a callable bond's yield compare with a non-callable bond's?`,
      [[`較低`, `Lower`], [`相同`, `The same`], [`較高`, `Higher`]], 2,
      `贖回權屬於發行人，投資者要求補償。`, `The call belongs to the issuer, so investors demand compensation.`],
    [`可轉換債券的轉換比率是 20，股價 45。轉換價值是多少？`, `A convertible bond's conversion ratio is 20 and the share price is 45. What is the conversion value?`,
      [[`900`, `900`], [`1,000`, `1,000`], [`450`, `450`]], 0,
      `轉換價值 = 45 × 20 = 900。`, `Conversion value = 45 × 20 = 900.`],
    [`一家美國公司在加拿大以加元發行、受加拿大法規監管的債券稱為甚麼？`, `A US company's Canadian-dollar bond, issued in Canada under Canadian rules, is a…`,
      [[`楓葉債券`, `Maple bond`], [`歐洲債券`, `Eurobond`], [`全球債券`, `global bond`]], 0,
      `外國發行人在加拿大發行的加元債券稱為楓葉債券。`, `A foreign issuer's Canadian-dollar bond issued in Canada is a Maple bond.`]
  ],
  terms: [
    [`到期一次還本債券`, `Bullet bond`, `年期內只付票息、到期償還全部本金的債券。`, `A bond paying only coupons, with all principal at maturity.`],
    [`攤還債券`, `Amortizing bond`, `每期償還部分本金的債券。`, `A bond that repays part of its principal each period.`],
    [`尾數付款`, `Balloon payment`, `部分攤還債券到期時一次過償還的餘下本金。`, `The principal left to repay at maturity on a partially amortizing bond.`],
    [`償債基金`, `Sinking fund`, `每年按時間表贖回部分債券的安排。`, `An arrangement retiring part of an issue each year on a schedule.`],
    [`浮息票據`, `Floating-rate note (FRN)`, `票息等於參考利率加報價息差的債券。`, `A bond paying a reference rate plus a quoted margin.`],
    [`報價息差`, `Quoted margin`, `浮息票據在參考利率以上的固定息差。`, `The fixed spread an FRN pays over its reference rate.`],
    [`反向浮息債券`, `Inverse floater`, `票息與參考利率反方向變動的債券。`, `A bond whose coupon moves opposite to the reference rate.`],
    [`實物支付債券`, `Payment-in-kind (PIK) bond`, `可以用更多債券代替現金支付利息的債券。`, `A bond that may pay interest with more bonds instead of cash.`],
    [`資本指數化債券`, `Capital-indexed bond`, `本金按通脹調整、票面利率不變的債券。`, `A bond whose principal is adjusted for inflation at a fixed coupon rate.`],
    [`可贖回債券`, `Callable bond`, `發行人可以在到期前按贖回價償還的債券。`, `A bond the issuer may repay early at the call price.`],
    [`補償性贖回`, `Make-whole call`, `贖回價等於餘下現金流按政府孳息率加小息差折現的現值。`, `A call priced at the PV of remaining cash flows at a government yield plus a small spread.`],
    [`可回售債券`, `Putable bond`, `投資者可以按回售價賣回給發行人的債券。`, `A bond investors may sell back to the issuer at the put price.`],
    [`可轉換債券`, `Convertible bond`, `投資者可以轉換為發行人普通股的債券。`, `A bond investors may swap for the issuer's common shares.`],
    [`轉換比率`, `Conversion ratio`, `每隻可轉換債券可換取的股數。`, `The number of shares each convertible bond converts into.`],
    [`或有可轉換債券`, `Contingent convertible bond`, `資本比率跌穿觸發水平時自動轉換或減記的債券。`, `A bond converted or written down automatically when capital falls below a trigger.`],
    [`外國債券`, `Foreign bond`, `外國發行人在另一國以該國貨幣發行的債券。`, `A bond issued by a foreign issuer in another country's market and currency.`],
    [`歐洲債券`, `Eurobond`, `在任何單一國家的監管範圍以外發行的債券。`, `A bond issued outside the jurisdiction of any single country.`],
    [`私人配售`, `Private placement`, `只向合資格投資者出售、毋須公開招股章程的發行。`, `An issue sold only to qualified investors without a public prospectus.`],
    [`原始發行折讓`, `Original issue discount`, `債券以低於面值發行的折讓，部分稅制按應計方式課稅。`, `The discount on a bond issued below par, taxed as it accrues in some systems.`]
  ]
});
