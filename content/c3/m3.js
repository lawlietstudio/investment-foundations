/* Course 3 · Module 3 — Debt Securities (original content) */
IF.addModule({
  id: 'c3m3',
  intro: [
    `債券是政府和企業最主要的融資方法之一。本單元講解債券的基本特徵、償還次序、不同種類和內含條款，再學習怎樣為債券定價、債券有甚麼風險、怎樣解讀孳息曲線，最後比較股本和債務證券。`,
    `Bonds are one of the main ways governments and companies raise money. This module covers bond features, seniority, the main types and embedded provisions, then how bonds are priced, the risks they carry and how to read the yield curve, before comparing equity and debt.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`債務證券入門`, `Introduction to debt securities`],
      blocks: [
        ['p', `債券（bond）是投資者借錢給發行人的憑證：發行人承諾按期支付利息（票息），並在到期日償還本金。持有人是債權人，不是擁有人。`,
              `A bond is evidence that an investor has lent money to the issuer, who promises to pay interest (coupons) on schedule and repay the principal at maturity. The holder is a creditor, not an owner.`],
        ['tbl', {
          head: [[`特徵`, `Feature`], [`說明`, `What it means`]],
          rows: [
            [[`發行人`, `Issuer`], [`借款的一方，例如政府、省政府或企業`, `The borrower: a government, a province or a company`]],
            [[`到期日`, `Maturity date`], [`償還本金的日子；年期可以由幾個月到幾十年`, `When the principal is repaid; terms run from months to decades`]],
            [[`面值`, `Face (par) value`], [`到期時償還的金額，通常每張 1,000 元`, `The amount repaid at maturity, often $1,000 a bond`]],
            [[`票面利率`, `Coupon rate`], [`每年利息佔面值的百分比`, `Annual interest as a percentage of face value`]],
            [[`付息頻率`, `Coupon frequency`], [`每年、每半年或每季付息`, `Annual, semi-annual or quarterly payments`]],
            [[`貨幣`, `Currency`], [`支付利息和本金所用的貨幣`, `The currency of interest and principal`]],
            [[`債券契約`, `Indenture`], [`列明各方權利義務的法律文件，包括條款（covenants）`, `The legal document setting out rights and duties, including covenants`]]
          ]
        }],
        ['p', `條款分為兩類：正面條款要求發行人做某些事，例如按時提交財務報表、維持保險；負面條款限制發行人做某些事，例如過度借貸或出售主要資產。條款保障債權人，減低違約風險。`,
              `Covenants come in two kinds. Affirmative covenants require the issuer to do things, such as file financial statements on time or keep insurance; negative covenants stop it doing things, such as borrowing too much or selling key assets. They protect creditors by reducing default risk.`],
        ['ex', `例子：一隻 5 年期債券的現金流`, `Example: a five-year bond's cash flows`,
              `面值 1,000 元、票面利率 4%、每半年付息。持有人每六個月收 20 元，共 10 次，第 5 年年底再收回 1,000 元本金。整段期間共收 1,200 元。`,
              `Face value $1,000, a 4% coupon paid semi-annually. The holder receives $20 every six months, ten times, plus the $1,000 principal at the end of year 5 — $1,200 in all.`],
        ['p', `債券價格通常以面值的百分比報價：報價 98.50 代表每 1,000 元面值的價格是 985 元。`,
              `Bond prices are usually quoted as a percentage of face value: a quote of 98.50 means $985 for every $1,000 of face value.`],
        ['ca', `加拿大政府債券每半年付息一次。除了聯邦政府，各省政府也是加拿大債券市場的主要發行人。`,
              `Government of Canada bonds pay coupons twice a year. Besides the federal government, the provinces are major issuers in the Canadian bond market.`],
        ['key', `債券持有人是債權人；主要特徵包括發行人、到期日、面值、票面利率和付息頻率；條款保障債權人。`,
                `Bondholders are creditors; the key features are the issuer, maturity, face value, coupon rate and frequency; covenants protect creditors.`]
      ]
    },
    {
      id: 'l2',
      title: [`償還次序`, `Seniority ranking`],
      blocks: [
        ['p', `同一間公司發行的不同債務，在公司違約或清盤時有不同的償還次序（seniority）。次序越前，收回款項的機會越大，所以利率也越低。`,
              `A company's different debts rank differently if it defaults or is liquidated. The higher the seniority, the better the chance of being repaid — and so the lower the interest rate.`],
        ['ol', [
          `<b>有抵押債務</b>（secured debt）：以特定資產作抵押，例如廠房或設備，抵押品的價值首先用來償還這類債務。`,
          `<b>高級無抵押債務</b>（senior unsecured debt）：沒有抵押品，但排在其他無抵押債務之前。`,
          `<b>後償債務</b>（subordinated debt）：排在高級債務之後，利率較高。`,
          `<b>優先股</b>，然後是<b>普通股</b>：股東排在所有債權人之後。`
        ], [
          `<b>Secured debt</b>: backed by specific assets such as a plant or equipment, whose value goes first to repay it.`,
          `<b>Senior unsecured debt</b>: no collateral, but ahead of other unsecured debt.`,
          `<b>Subordinated debt</b>: behind senior debt, so it pays a higher rate.`,
          `<b>Preferred shares</b>, then <b>common shares</b>: shareholders rank behind every creditor.`
        ]],
        ['ex', `例子：清盤時誰收到錢？`, `Example: who gets paid in a liquidation?`,
              `公司清盤後變賣資產得到 1 億元，負債包括有抵押債務 6,000 萬元、高級無抵押債務 5,000 萬元、後償債務 3,000 萬元。有抵押債權人全數收回 6,000 萬元；高級無抵押債權人分得餘下的 4,000 萬元，即每 1 元收回 0.80 元；後償債權人和股東甚麼都收不到。`,
              `A liquidated company's assets fetch $100 million. It owes $60 million of secured debt, $50 million of senior unsecured debt and $30 million of subordinated debt. Secured creditors recover their $60 million in full; senior unsecured creditors share the remaining $40 million, 80 cents on the dollar; subordinated creditors and shareholders get nothing.`],
        ['p', `實際的破產程序往往經過談判，不一定嚴格按次序分配，但次序仍然是決定回收率的最重要因素。`,
              `Real bankruptcies often involve negotiation and do not always follow the order strictly, but ranking remains the biggest driver of what each creditor recovers.`],
        ['w', 'sort', {
          cats: [[`有抵押債務`, `Secured debt`], [`高級無抵押債務`, `Senior unsecured debt`], [`後償債務`, `Subordinated debt`], [`股本`, `Equity`]],
          items: [
            { t: [`以公司總部大樓作抵押的債券`, `A bond backed by a mortgage on the head office`], c: 0, x: [`有特定資產作抵押。`, `It has specific collateral.`] },
            { t: [`以飛機作抵押的航空公司債券`, `An airline bond secured on aircraft`], c: 0, x: [`飛機是抵押品，違約時可以變賣。`, `The aircraft are collateral that can be sold in a default.`] },
            { t: [`沒有抵押、排在其他無抵押債務之前的票據`, `Unsecured notes ranking ahead of other unsecured debt`], c: 1, x: [`這是高級無抵押債務的定義。`, `That is the definition of senior unsecured debt.`] },
            { t: [`銀行發行、排在存款和高級債務之後的債券`, `Bank bonds ranking behind deposits and senior debt`], c: 2, x: [`次序較後，屬後償債務。`, `Ranking further back makes it subordinated.`] },
            { t: [`公司的優先股`, `The company's preferred shares`], c: 3, x: [`優先股屬股本，排在所有債務之後。`, `Preferred shares are equity and rank after all debt.`] },
            { t: [`公司的普通股`, `The company's common shares`], c: 3, x: [`普通股排在最後。`, `Common shares come last.`] }
          ]
        }],
        ['key', `償還次序由有抵押債務、高級無抵押債務、後償債務，到優先股和普通股；次序越前，回收機會越大，利率越低。`,
                `The order runs from secured debt through senior unsecured and subordinated debt to preferred and common shares; the higher the rank, the better the recovery and the lower the rate.`]
      ]
    },
    {
      id: 'l3',
      title: [`債券的種類`, `Types of bonds`],
      blocks: [
        ['p', `債券可以按發行人、票息結構和抵押品分類。按下面的按鈕了解主要種類。`, `Bonds can be grouped by issuer, coupon structure and backing. Use the buttons below to explore the main types.`],
        ['w', 'tabs', {
          tabs: [
            { t: [`政府債券`, `Government bonds`], body: [
              [`由中央政府以本國貨幣發行，一般視為該國最安全的債券，其孳息是其他債券定價的基準。`, `Issued by national governments in their own currency and generally seen as the safest bonds in that country; their yields are the benchmark for pricing other bonds.`],
              [`省政府、州政府和市政府亦會發債，為基建和公共服務融資，風險稍高於中央政府。`, `Provinces, states and cities also borrow to fund infrastructure and public services, at slightly more risk than the national government.`]
            ] },
            { t: [`公司債券`, `Corporate bonds`], body: [
              [`企業發行的債券，風險取決於公司的財務實力，利率高於同年期的政府債券，兩者之差稱為信貸息差（credit spread）。`, `Issued by companies, with risk depending on their financial strength; they yield more than government bonds of the same term, and the difference is the credit spread.`]
            ] },
            { t: [`浮息債券`, `Floating-rate notes`], body: [
              [`票息隨參考利率定期重設，例如參考利率加 0.5%。利率上升時票息亦上升，所以價格對利率變動不太敏感。`, `The coupon resets periodically to a reference rate plus a spread, such as the reference rate + 0.5%. When rates rise so does the coupon, so the price is not very sensitive to rate changes.`]
            ], ex: [`加拿大的浮息工具現在多以 CORRA（加拿大隔夜回購利率平均值）為參考利率；舊有的 CDOR 已於 2024 年 6 月停止公佈。`, `Canadian floating-rate instruments now mostly reference CORRA (the Canadian Overnight Repo Rate Average); the old CDOR stopped being published in June 2024.`] },
            { t: [`零息債券`, `Zero-coupon bonds`], body: [
              [`不付票息，以低於面值的價格發行，到期時償還面值，回報全部來自兩者的差額。`, `They pay no coupons; they are sold below face value and repaid at face value, so the whole return is the difference.`]
            ], ex: [`10 年後償還 1,000 元、孳息 4% 的零息債券，今天的價格是 1,000 ÷ 1.04<sup>10</sup> ≈ 675.56 元。`, `A zero-coupon bond repaying $1,000 in 10 years at a 4% yield costs 1,000 ÷ 1.04<sup>10</sup> ≈ $675.56 today.`] },
            { t: [`通脹掛鈎債券`, `Inflation-linked bonds`], body: [
              [`本金隨消費物價指數調整，票息按調整後的本金計算，保障投資者的購買力。`, `The principal is adjusted for the consumer price index and coupons are paid on the adjusted principal, protecting purchasing power.`]
            ], ex: [`加拿大政府在 2022 年 11 月宣佈停止發行實際回報債券（Real Return Bonds），已發行的債券則繼續買賣。`, `In November 2022 the Government of Canada announced it would stop issuing Real Return Bonds; existing ones continue to trade.`] },
            { t: [`資產支持證券`, `Asset-backed securities`], body: [
              [`把按揭、汽車貸款或信用卡應收款等匯集起來，再發行證券，投資者收取這批貸款的現金流。這個過程稱為證券化（securitisation）。`, `Mortgages, car loans or credit card receivables are pooled and securities issued against them, so investors receive the pool's cash flows. This is securitisation.`],
              [`以按揭為基礎的稱為按揭抵押證券（MBS）。資產擔保債券（covered bond）則同時有發行銀行和資產池作雙重保障。`, `Those backed by mortgages are mortgage-backed securities (MBS). Covered bonds are backed by both the issuing bank and a pool of assets.`]
            ], ex: [`在加拿大，加拿大按揭及房屋公司（CMHC）擔保的 NHA 按揭抵押證券和加拿大按揭債券（Canada Mortgage Bonds）是重要的融資渠道。`, `In Canada, NHA mortgage-backed securities and Canada Mortgage Bonds, guaranteed by the Canada Mortgage and Housing Corporation (CMHC), are important funding channels.`] },
            { t: [`綠色債券`, `Green bonds`], body: [
              [`集資所得指定用於有環境效益的項目，例如再生能源或節能建築；投資者應留意資金用途的披露和外部審查。`, `Proceeds are earmarked for projects with environmental benefits, such as renewable energy or energy-efficient buildings; investors should check use-of-proceeds disclosure and external reviews.`]
            ] }
          ]
        }],
        ['key', `債券可以按發行人（政府、公司）、票息結構（定息、浮息、零息、通脹掛鈎）和抵押資產（資產支持證券）分類。`,
                `Bonds can be grouped by issuer (government, corporate), coupon structure (fixed, floating, zero, inflation-linked) and backing (asset-backed securities).`]
      ]
    },
    {
      id: 'l4',
      title: [`附有內含條款的債券`, `Bonds with embedded provisions`],
      blocks: [
        ['p', `有些債券附有內含期權（embedded option），讓發行人或投資者在某些情況下改變債券的現金流。期權屬於誰，決定了債券的孳息較高還是較低。`,
              `Some bonds carry an embedded option that lets the issuer or the investor change the bond's cash flows in certain circumstances. Who holds the option decides whether the bond yields more or less.`],
        ['tbl', {
          head: [[`種類`, `Type`], [`誰持有期權`, `Who holds the option`], [`作用`, `What it does`], [`對孳息的影響`, `Effect on yield`]],
          rows: [
            [[`可贖回債券`, `Callable bond`], [`發行人`, `Issuer`], [`發行人可以按贖回價提早償還，通常在利率下降時行使`, `The issuer can repay early at the call price, usually when rates fall`], [`較高，補償投資者`, `Higher, to compensate investors`]],
            [[`可回售債券`, `Putable bond`], [`投資者`, `Investor`], [`投資者可以按回售價把債券賣回給發行人，通常在利率上升時行使`, `The investor can sell the bond back at the put price, usually when rates rise`], [`較低，因為投資者得到保障`, `Lower, because investors gain protection`]],
            [[`可換股債券`, `Convertible bond`], [`投資者`, `Investor`], [`投資者可以把債券轉換為發行人的股份`, `The investor can convert the bond into the issuer's shares`], [`票息較低，換取升值潛力`, `Lower coupon in exchange for upside`]],
            [[`償債基金`, `Sinking fund`], [`（條款）`, `(a provision)`], [`發行人每年按計劃贖回部分債券`, `The issuer retires part of the issue each year on a schedule`], [`減低信貸風險，但投資者可能被提早還款`, `Lowers credit risk, but investors may be repaid early`]]
          ]
        }],
        ['p', `可贖回債券對投資者不利：利率下降時，債券價格本應上升，但發行人會以較低利率再融資並贖回債券，投資者只能把收回的錢以較低利率再投資。所以可贖回債券的升值空間被限制在贖回價附近。`,
              `A callable bond works against investors: when rates fall, its price should rise, but the issuer refinances at the lower rate and calls the bond, leaving investors to reinvest at lower rates. So a callable bond's upside is capped near the call price.`],
        ['ex', `例子：可換股債券`, `Example: a convertible bond`,
              `面值 1,000 元的可換股債券，可以換 25 股，即換股價每股 40 元。如果股價升至 50 元，換股價值是 25 × 50 = 1,250 元，債券價格會跟隨上升；如果股價跌至 20 元，換股價值只有 500 元，但債券仍會支付票息並償還面值（假設發行人沒有違約），價值不會跌至換股價值以下太多。`,
              `A $1,000 convertible bond can be exchanged for 25 shares, a conversion price of $40. If the share rises to $50, the conversion value is 25 × 50 = $1,250 and the bond's price follows it up. If the share falls to $20, the conversion value is only $500, but the bond still pays coupons and repays face value (assuming no default), so its value does not fall far below that floor.`],
        ['key', `發行人持有的期權（可贖回）令孳息較高；投資者持有的期權（可回售、可換股）令孳息或票息較低。`,
                `Options held by the issuer (callable) raise the yield; options held by the investor (putable, convertible) lower the yield or coupon.`]
      ]
    },
    {
      id: 'l5',
      title: [`債務證券的估值`, `Valuation of debt securities`],
      blocks: [
        ['p', `債券的價值等於所有將來現金流的現值：票息是一個年金，到期時的面值則是一筆單一現金流。`, `A bond is worth the present value of all its future cash flows: the coupons form an annuity, and the face value at maturity is a single cash flow.`],
        ['f', [`價格 = C ÷ (1 + y) + C ÷ (1 + y)<sup>2</sup> + … + (C + F) ÷ (1 + y)<sup>n</sup>`, `Price = C ÷ (1 + y) + C ÷ (1 + y)<sup>2</sup> + … + (C + F) ÷ (1 + y)<sup>n</sup>`], `C 是每期票息，F 是面值，y 是每期孳息`, `C is the coupon per period, F the face value and y the yield per period`],
        ['p', `令現金流現值等於市價的折現率，稱為到期孳息率（yield to maturity, YTM）。它假設投資者持有至到期、所有票息都以同一孳息再投資，並且發行人沒有違約。`,
              `The discount rate that makes the cash flows' present value equal the market price is the yield to maturity (YTM). It assumes the investor holds to maturity, reinvests every coupon at that same yield, and that the issuer does not default.`],
        ['h3', `價格與孳息反方向變動`, `Prices and yields move in opposite directions`],
        ['tbl', {
          head: [[`情況`, `Situation`], [`價格`, `Price`]],
          rows: [
            [[`票面利率等於到期孳息率`, `Coupon rate equals YTM`], [`平價：等於面值`, `At par: equal to face value`]],
            [[`票面利率低於到期孳息率`, `Coupon rate below YTM`], [`折讓：低於面值`, `At a discount: below face value`]],
            [[`票面利率高於到期孳息率`, `Coupon rate above YTM`], [`溢價：高於面值`, `At a premium: above face value`]]
          ]
        }],
        ['ex', `例子：同一隻債券，不同孳息`, `Example: one bond, different yields`,
              `5 年期、票面利率 4%、每年付息、面值 1,000 元。孳息 4% 時價格是 1,000 元；孳息升至 5%，價格跌至 956.71 元；孳息跌至 3%，價格升至 1,045.80 元。債券越接近到期，價格越向面值靠攏。`,
              `A 5-year bond with a 4% annual coupon and $1,000 face value. At a 4% yield it is worth $1,000; at 5% the price falls to $956.71; at 3% it rises to $1,045.80. As maturity approaches, the price is pulled towards face value.`],
        ['p', `用下面的計算器改變孳息、票面利率或年期。圖中的曲線向下彎曲，代表債券的凸性（convexity）：孳息下跌時價格的升幅，大於孳息上升同樣幅度時價格的跌幅。`,
              `Change the yield, coupon or maturity below. The curve bends, showing the bond's convexity: a fall in yield raises the price by more than the same rise in yield lowers it.`],
        ['w', 'bond', { face: 1000, coupon: 4, years: 5, ytm: 5, freq: 1 }],
        ['h3', `應計利息`, `Accrued interest`],
        ['p', `債券在兩次付息日之間買賣時，買方要向賣方支付自上次付息日起累積的利息，稱為應計利息（accrued interest）。市場報價一般不包括應計利息（淨價，clean price）；買方實際支付的是淨價加應計利息（全價，dirty price）。`,
              `When a bond trades between coupon dates, the buyer pays the seller the interest accumulated since the last coupon: accrued interest. Quoted prices usually exclude it (the clean price); the buyer actually pays the clean price plus accrued interest (the dirty price).`],
        ['ex', `例子：計算應計利息`, `Example: working out accrued interest`,
              `面值 1,000 元、票面利率 4%、每半年付息 20 元。距離上次付息已經過了兩個月（六個月中的兩個），應計利息約為 20 × 2 ÷ 6 = 6.67 元。`,
              `A $1,000 bond with a 4% coupon pays $20 every six months. Two months of the six have passed since the last coupon, so accrued interest is about 20 × 2 ÷ 6 = $6.67.`],
        ['dev', `應計利息的天數計算方法（day count convention）因市場而異：加拿大政府債券使用 Actual/365，美國國庫債券使用 Actual/Actual，不少美國公司債券使用 30/360。系統用錯了計算方法，就會算錯結算金額。`,
                `The day count convention for accrued interest varies by market: Government of Canada bonds use Actual/365, US Treasuries Actual/Actual, and many US corporate bonds 30/360. A system using the wrong convention will compute the wrong settlement amount.`],
        ['key', `債券價格是現金流的現值；孳息上升價格下跌，反之亦然；票面利率低於孳息時折讓，高於孳息時溢價；買方要支付應計利息。`,
                `A bond's price is the present value of its cash flows; prices fall when yields rise and vice versa; bonds trade at a discount when the coupon is below the yield and at a premium when above; buyers pay accrued interest.`]
      ]
    },
    {
      id: 'l6',
      title: [`投資債務證券的風險`, `Risks of investing in debt securities`],
      blocks: [
        ['p', `債券常被視為穩健的投資，但它也有多種風險：`, `Bonds are often seen as safe, but they carry several risks:`],
        ['tbl', {
          head: [[`風險`, `Risk`], [`說明`, `What it means`]],
          rows: [
            [[`利率風險`, `Interest rate risk`], [`利率上升令債券價格下跌；年期越長、票息越低，影響越大`, `Rising rates push prices down; the longer the term and the lower the coupon, the bigger the effect`]],
            [[`信貸風險`, `Credit risk`], [`發行人違約、被降級，或信貸息差擴闊令價格下跌`, `Default, a downgrade or a wider credit spread lowers the price`]],
            [[`再投資風險`, `Reinvestment risk`], [`利率下降時，票息和提早收回的本金只能以較低利率再投資`, `When rates fall, coupons and early repayments must be reinvested at lower rates`]],
            [[`通脹風險`, `Inflation risk`], [`通脹高於預期，固定現金流的購買力下降`, `Higher-than-expected inflation erodes the purchasing power of fixed cash flows`]],
            [[`流動性風險`, `Liquidity risk`], [`交投疏落的債券難以按合理價格賣出`, `Thinly traded bonds are hard to sell at a fair price`]],
            [[`提早贖回風險`, `Call and prepayment risk`], [`發行人或借款人提早還款，令投資者失去較高的利息`, `Issuers or borrowers repay early, taking away a higher coupon`]],
            [[`貨幣風險`, `Currency risk`], [`外幣債券的回報受匯率影響`, `Foreign-currency bonds' returns depend on exchange rates`]]
          ]
        }],
        ['h3', `存續期：量度利率風險`, `Duration: measuring interest rate risk`],
        ['p', `修正存續期（modified duration）估算孳息變動 1 個百分點時，債券價格大約變動多少個百分點：`, `Modified duration estimates how many percent a bond's price changes for a one-point change in yield:`],
        ['f', [`價格變動 % ≈ −修正存續期 × 孳息變動`, `% price change ≈ −modified duration × change in yield`]],
        ['p', `例如修正存續期是 7，孳息上升 1 個百分點，價格約下跌 7%。2 年期債券的存續期不到 2；票面利率 3% 的 30 年期債券，存續期接近 20。試試把下面計算器的孳息改高，看看長年期債券的價格跌得多厲害。`,
              `With a modified duration of 7, a one-point rise in yield cuts the price by about 7%. A 2-year bond's duration is under 2; a 30-year bond with a 3% coupon has a duration near 20. Raise the yield in the calculator below and see how hard a long bond falls.`],
        ['w', 'bond', { face: 1000, coupon: 3, years: 30, ytm: 3, freq: 1 }],
        ['h3', `信貸評級`, `Credit ratings`],
        ['p', `信貸評級機構評估發行人按時還款的能力，例如標普（S&amp;P）、穆迪（Moody's）、惠譽（Fitch）和源自加拿大的 Morningstar DBRS。標普的 BBB− 或以上（穆迪 Baa3 或以上）屬投資級別（investment grade）；低於此的屬高收益（high yield）債券，俗稱垃圾債券。`,
              `Credit rating agencies such as S&amp;P, Moody's, Fitch and Canadian-born Morningstar DBRS assess issuers' ability to pay on time. S&amp;P BBB− or above (Moody's Baa3 or above) is investment grade; anything lower is high yield, often called junk.`],
        ['warn', `評級並非絕對可靠，評級機構亦可能反應遲緩：2008 年金融危機前，不少按揭相關證券獲得最高評級，最後卻損失慘重。`,
                 `Ratings are not infallible and agencies can be slow: before the 2008 financial crisis, many mortgage-related securities carried top ratings and then suffered heavy losses.`],
        ['w', 'sort', {
          cats: [[`利率風險`, `Interest rate risk`], [`信貸風險`, `Credit risk`], [`再投資風險`, `Reinvestment risk`], [`通脹風險`, `Inflation risk`]],
          items: [
            { t: [`央行加息，長年期政府債券價格下跌`, `The central bank raises rates and long government bonds fall`], c: 0, x: [`價格因利率上升而下跌。`, `Prices fall because rates rose.`] },
            { t: [`發行人的評級由 A 降至 BBB`, `The issuer is downgraded from A to BBB`], c: 1, x: [`降級反映違約風險上升。`, `A downgrade reflects higher default risk.`] },
            { t: [`利率下降，收到的票息只能以較低利率再投資`, `Rates fall, so coupons can only be reinvested at lower rates`], c: 2, x: [`這是再投資風險。`, `This is reinvestment risk.`] },
            { t: [`物價升幅高於預期，固定票息買到的東西減少`, `Prices rise faster than expected, so fixed coupons buy less`], c: 3, x: [`購買力被通脹侵蝕。`, `Inflation erodes purchasing power.`] },
            { t: [`經濟轉差，公司債券的信貸息差擴闊`, `The economy weakens and corporate credit spreads widen`], c: 1, x: [`息差擴闊反映市場要求更多信貸風險補償。`, `Wider spreads mean the market wants more pay for credit risk.`] },
            { t: [`持有的 25 年期債券在利率急升後大跌`, `A 25-year bond drops sharply after rates jump`], c: 0, x: [`年期越長，對利率越敏感。`, `The longer the term, the more rate-sensitive.`] }
          ]
        }],
        ['key', `債券的主要風險是利率、信貸、再投資、通脹、流動性和提早贖回風險；修正存續期估算價格對利率的敏感度；BBB− 或以上屬投資級別。`,
                `The main bond risks are interest rate, credit, reinvestment, inflation, liquidity and call risk; modified duration estimates price sensitivity to rates; BBB− and above is investment grade.`]
      ]
    },
    {
      id: 'l7',
      title: [`孳息曲線`, `The yield curve`],
      blocks: [
        ['p', `孳息曲線（yield curve）把同一信貸質素、不同年期債券的孳息連成一條線，最常用的是政府債券孳息曲線。它的形狀反映市場對利率、經濟和風險的看法。按下面的按鈕看看四種常見形狀（數字僅作示例）。`,
              `The yield curve plots the yields of bonds with the same credit quality across maturities; the government bond curve is the most widely used. Its shape reflects the market's views on rates, growth and risk. Use the buttons below to see the four common shapes (illustrative numbers).`],
        ['w', 'lines', {
          unit: '%',
          x: ['3M', '2Y', '5Y', '10Y', '30Y'],
          cap: [`橫軸：債券年期（M = 月，Y = 年）；縱軸：孳息。示例數字。`, `Across: maturity (M = months, Y = years); up: yield. Illustrative numbers.`],
          sets: [
            { t: [`正常（向上傾斜）`, `Normal (upward sloping)`], y: [2.5, 2.9, 3.2, 3.6, 3.9], d: [`年期越長孳息越高，是最常見的形狀：投資者借出較長時間，要求較高的補償。`, `Longer maturities yield more — the most common shape, since investors want more for lending longer.`] },
            { t: [`平坦`, `Flat`], y: [3.5, 3.5, 3.45, 3.5, 3.55], d: [`各年期的孳息差不多，常見於經濟由擴張轉向放緩的過渡期。`, `Yields are similar across maturities, often during a shift from expansion to slowdown.`] },
            { t: [`倒掛`, `Inverted`], y: [5.2, 4.7, 4.3, 4.1, 4.0], d: [`短期孳息高於長期孳息，通常因為央行大幅加息，而市場預期將來會減息。倒掛常被視為經濟衰退的先兆。`, `Short yields exceed long yields, usually because the central bank has raised rates sharply and markets expect cuts later. Inversion is often seen as a warning of recession.`] },
            { t: [`駝峰`, `Humped`], y: [3.0, 3.6, 3.7, 3.4, 3.2], d: [`中期孳息最高，較少見，可能反映市場預期利率先升後降。`, `Medium-term yields are highest — less common, and may reflect expectations that rates rise and then fall.`] }
          ]
        }],
        ['h3', `解釋曲線形狀的理論`, `Theories of the curve's shape`],
        ['ul', [
          `<b>預期理論</b>：長期孳息反映市場對未來短期利率的預期。`,
          `<b>流動性偏好理論</b>：投資者要求額外補償才願意持有較長年期的債券，所以曲線一般向上傾斜。`,
          `<b>市場分割理論</b>：不同年期有不同的主要投資者，例如退休基金偏好長債，各段的供求決定該段的孳息。`
        ], [
          `<b>Expectations theory</b>: long yields reflect what the market expects short rates to be in future.`,
          `<b>Liquidity preference theory</b>: investors want extra pay to hold longer bonds, so the curve normally slopes up.`,
          `<b>Market segmentation theory</b>: different maturities have different main buyers — pension funds favour long bonds, for example — and supply and demand in each segment set its yield.`
        ]],
        ['h3', `孳息曲線的用途`, `Uses of the yield curve`],
        ['p', `其他債券通常以政府債券孳息曲線加上信貸息差來定價。信貸息差在經濟衰退時一般會擴闊，因為違約風險上升；經濟向好時則收窄。央行的政策利率主要影響曲線的短端，長端則更多反映通脹和增長預期。`,
              `Other bonds are usually priced as the government curve plus a credit spread. Spreads generally widen in recessions as default risk rises, and narrow when the economy improves. The central bank's policy rate mainly drives the short end; the long end reflects inflation and growth expectations more.`],
        ['ca', `加拿大央行的政策利率主要影響孳息曲線的短端。加拿大和美國的孳息曲線在 2022 年至 2024 年期間曾經長時間倒掛，反映當時央行急速加息以對抗通脹。`,
              `The Bank of Canada's policy rate mainly moves the short end of the curve. Canadian and US yield curves were inverted for long stretches between 2022 and 2024, reflecting rapid rate hikes to fight inflation.`],
        ['key', `孳息曲線顯示同一信貸質素債券在不同年期的孳息；正常形狀向上傾斜，倒掛常被視為衰退先兆；其他債券以政府曲線加信貸息差定價。`,
                `The yield curve shows yields across maturities for one credit quality; it normally slopes up, and inversion is often seen as a recession signal; other bonds are priced off the government curve plus a credit spread.`]
      ]
    },
    {
      id: 'l8',
      title: [`比較股本與債務證券`, `Comparing equity and debt securities`],
      blocks: [
        ['p', `股票和債券是兩種最主要的證券，對發行人和投資者都有不同的意義：`, `Shares and bonds are the two main kinds of security, and they mean different things to issuers and investors:`],
        ['tbl', {
          head: [[``, ``], [`股本證券`, `Equity`], [`債務證券`, `Debt`]],
          rows: [
            [[`持有人的身份`, `Holder's position`], [`擁有人`, `Owner`], [`債權人`, `Creditor`]],
            [[`收入`, `Income`], [`股息，不保證`, `Dividends, not guaranteed`], [`票息，按合約支付`, `Coupons, contractually due`]],
            [[`到期日`, `Maturity`], [`沒有`, `None`], [`有，到期償還本金`, `Yes; principal repaid at maturity`]],
            [[`投票權`, `Voting`], [`普通股通常有`, `Usually, for common shares`], [`沒有，但受條款保障`, `None, but covenants protect holders`]],
            [[`清盤次序`, `Order in liquidation`], [`排在所有債務之後`, `After all debt`], [`先於股本`, `Ahead of equity`]],
            [[`回報潛力`, `Return potential`], [`沒有上限`, `Unlimited`], [`以票息和面值為上限`, `Capped at coupons and face value`]],
            [[`風險`, `Risk`], [`較高`, `Higher`], [`較低，但仍有利率和信貸風險`, `Lower, but with rate and credit risk`]],
            [[`對發行人的成本`, `Cost to the issuer`], [`較高；股息不可扣稅`, `Higher; dividends are not tax-deductible`], [`較低；利息一般可以扣稅`, `Lower; interest is generally tax-deductible`]]
          ]
        }],
        ['p', `兩者之間還有混合工具（hybrid）：優先股有固定股息，表現較似債券，法律上卻是股本；可換股債券起初是債務，日後可以變成股本。`,
              `Between the two sit hybrids. Preferred shares pay fixed dividends and behave more like bonds but are legally equity; convertible bonds start as debt and can become equity later.`],
        ['ex', `例子：利息的稅盾`, `Example: the interest tax shield`,
              `一間公司未計利息及稅項前賺 100 萬元，稅率 25%。全部以股本融資，要繳稅 25 萬元；如果其中一部分以債務融資，每年利息 20 萬元，應課稅盈利降至 80 萬元，稅款減至 20 萬元，少繳 5 萬元。這就是債務融資成本較低的原因之一——但借得越多，財務風險亦越高。`,
              `A company earns $1 million before interest and tax, with a 25% tax rate. Financed entirely by equity, it pays $250,000 in tax. If part of its funding is debt costing $200,000 a year in interest, taxable profit falls to $800,000 and tax to $200,000 — $50,000 less. That is one reason debt is cheaper funding, though more debt also means more financial risk.`],
        ['key', `股東是擁有人，回報沒有上限但排在最後；債權人收取合約現金流並優先償還；利息可扣稅令債務融資成本較低，但會增加財務風險。`,
                `Shareholders are owners with unlimited upside who rank last; creditors receive contractual cash flows and are repaid first; tax-deductible interest makes debt cheaper, at the cost of more financial risk.`]
      ]
    }
  ],
  quiz: [
    [`報價 97.50 的債券，每 1,000 元面值的價格是？`, `A bond quoted at 97.50 costs how much per $1,000 of face value?`,
      [[`975 元`, `$975`], [`97.50 元`, `$97.50`], [`1,097.50 元`, `$1,097.50`]], 0,
      `債券以面值的百分比報價：97.50% × 1,000 = 975 元。`, `Bonds are quoted as a percentage of face value: 97.50% × 1,000 = $975.`],
    [`清盤時，以下哪一類債權人通常最先獲得償還？`, `In a liquidation, which creditors are usually repaid first?`,
      [[`後償債權人`, `Subordinated creditors`], [`有抵押債權人`, `Secured creditors`], [`優先股股東`, `Preferred shareholders`]], 1,
      `有抵押債權人以抵押品的價值優先受償。`, `Secured creditors are paid first from their collateral.`],
    [`零息債券的回報來自哪裏？`, `Where does a zero-coupon bond's return come from?`,
      [[`每年支付的定額票息`, `Fixed coupons the issuer pays every year`], [`發行人每季分派的股息`, `Dividends the issuer pays each quarter`], [`發行價與面值之間的差額`, `The gap between the purchase price and face value`]], 2,
      `零息債券不付票息，以折讓價發行，到期時收回面值。`, `It pays no coupons; it is bought at a discount and repaid at face value.`],
    [`可贖回債券的孳息為甚麼通常較高？`, `Why do callable bonds usually yield more?`,
      [[`因為投資者承擔被提早贖回的風險`, `Because investors bear the risk of being called early`], [`因為投資者可以把債券賣回給發行人`, `Because investors can sell the bond back`], [`因為它可以換成股份`, `Because it converts into shares`]], 0,
      `贖回權屬於發行人，對投資者不利，所以要以較高孳息補償。`, `The call option belongs to the issuer and works against investors, so they demand a higher yield.`],
    [`債券的票面利率高於到期孳息率，債券價格會怎樣？`, `If a bond's coupon rate is above its yield to maturity, it trades…`,
      [[`低於面值`, `below face value`], [`高於面值`, `above face value`], [`等於面值`, `at face value`]], 1,
      `票息高於市場要求的孳息，投資者願意付溢價。`, `Its coupon beats the market's required yield, so investors pay a premium.`],
    [`修正存續期是 6，孳息上升 0.5 個百分點，價格大約變動多少？`, `With a modified duration of 6, a 0.5-point rise in yield changes the price by about…`,
      [[`+3%`, `+3%`], [`−6%`, `−6%`], [`−3%`, `−3%`]], 2,
      `−6 × 0.5% = −3%。`, `−6 × 0.5% = −3%.`],
    [`孳息曲線倒掛是指？`, `An inverted yield curve means…`,
      [[`短期孳息高於長期孳息`, `short-term yields are above long-term yields`], [`所有孳息都是負數`, `all yields are negative`], [`公司債券孳息低於政府債券`, `corporate bonds yield less than government bonds`]], 0,
      `倒掛時曲線向下傾斜，常被視為經濟衰退的先兆。`, `The curve slopes down, often read as a recession warning.`],
    [`為甚麼債務融資對公司的成本通常低於股本？`, `Why is debt usually cheaper for a company than equity?`,
      [[`債權人不承擔任何風險，因為債券有保險`, `Creditors bear no risk because bonds are insured`], [`利息可扣稅，債權人的風險亦較低`, `Interest is tax-deductible and creditors bear less risk`], [`債券到期時不用償還本金`, `Bonds never require the principal to be repaid`]], 1,
      `債權人優先受償、風險較低，加上利息的稅盾，令債務成本較低。`, `Creditors rank first and bear less risk, and interest creates a tax shield.`]
  ],
  terms: [
    [`債券`, `Bond`, `發行人承諾支付利息和償還本金的債務證券。`, `A debt security on which the issuer promises interest and principal.`],
    [`面值`, `Face (par) value`, `債券到期時償還的金額。`, `The amount repaid when a bond matures.`],
    [`票面利率`, `Coupon rate`, `每年利息佔面值的百分比。`, `Annual interest as a percentage of face value.`],
    [`債券契約`, `Indenture`, `列明債券條款和各方權利的法律文件。`, `The legal document setting out a bond's terms and the parties' rights.`],
    [`條款`, `Covenant`, `債券契約中要求或限制發行人行為的規定。`, `A rule in the indenture requiring or restricting the issuer's actions.`],
    [`償還次序`, `Seniority`, `違約或清盤時債權人獲償還的先後次序。`, `The order in which creditors are repaid in a default or liquidation.`],
    [`有抵押債務`, `Secured debt`, `以特定資產作抵押的債務。`, `Debt backed by specific assets.`],
    [`後償債務`, `Subordinated debt`, `償還次序排在高級債務之後的債務。`, `Debt ranking behind senior debt.`],
    [`浮息債券`, `Floating-rate note`, `票息隨參考利率定期重設的債券。`, `A bond whose coupon resets periodically to a reference rate.`],
    [`零息債券`, `Zero-coupon bond`, `不付票息、以折讓價發行的債券。`, `A bond with no coupons, sold at a discount.`],
    [`證券化`, `Securitisation`, `把貸款匯集起來，發行以其現金流支持的證券。`, `Pooling loans and issuing securities backed by their cash flows.`],
    [`可贖回債券`, `Callable bond`, `發行人可以提早償還的債券。`, `A bond the issuer can repay early.`],
    [`可換股債券`, `Convertible bond`, `投資者可以轉換為發行人股份的債券。`, `A bond the investor can convert into the issuer's shares.`],
    [`到期孳息率`, `Yield to maturity (YTM)`, `令債券現金流現值等於市價的折現率。`, `The discount rate that makes a bond's cash flows worth its price.`],
    [`應計利息`, `Accrued interest`, `自上次付息日起累積、由買方付給賣方的利息。`, `Interest built up since the last coupon, paid by buyer to seller.`],
    [`修正存續期`, `Modified duration`, `估算孳息變動時債券價格變動的百分比。`, `An estimate of a bond's percentage price change for a change in yield.`],
    [`信貸息差`, `Credit spread`, `債券孳息與同年期政府債券孳息之差。`, `A bond's yield minus that of a government bond of the same term.`],
    [`投資級別`, `Investment grade`, `標普 BBB− 或以上的信貸評級。`, `Credit ratings of S&amp;P BBB− or higher.`],
    [`孳息曲線`, `Yield curve`, `同一信貸質素債券在不同年期的孳息。`, `Yields across maturities for bonds of one credit quality.`]
  ]
});
