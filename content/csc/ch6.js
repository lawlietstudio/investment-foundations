/* CSC · Section 3 · Chapter 6 — Fixed-Income Securities: Features and Types (original content) */
IF.addModule({
  id: 'ch6',
  intro: [
    `定息證券在約定的日子支付約定的利息，到期歸還本金，是政府和企業最主要的融資工具，也是退休基金、保險公司和保守投資者組合的核心。本章介紹債券市場和基本術語、債券的各種條款，加拿大政府、省政府和市政府的債券，公司債券和其他定息證券，以及怎樣閱讀債券報價和信貸評級。`,
    `Fixed-income securities pay agreed interest on agreed dates and repay principal at maturity. They are the main way governments and companies borrow, and the core of the portfolios of pension funds, insurers and conservative investors. This chapter covers the bond market and its basic terms, the features bonds can carry, bonds issued by the federal, provincial and municipal governments, corporate bonds and other fixed-income securities, and how to read bond quotes and credit ratings.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`債券的基本術語和條款`, `Bond terms and features`],
      blocks: [
        ['p', `加拿大的債券市場規模龐大，而且主要由機構參與：政府和大企業發行，退休基金、保險公司、銀行和基金公司買入。債券大多在場外由交易商買賣（第 2 章），零售投資者通常通過交易商以淨價買入，或者間接通過債券基金和 ETF 持有。`,
              `Canada's bond market is large and dominated by institutions: governments and big companies issue, and pension funds, insurers, banks and fund companies buy. Most bonds trade over the counter through dealers (Chapter 2); retail investors usually buy them from dealers at net prices, or hold them indirectly through bond funds and ETFs.`],
        ['h3', `基本術語`, `Basic terms`],
        ['ul', [`<b>面值</b>（face value 或 par value）：到期時發行人歸還的金額，通常以每 1,000 元或每 100 元計算。`,
                `<b>票面利率</b>（coupon rate）：按面值計算的年利率。加拿大的債券通常每半年付息一次，票面利率 4%、面值 1,000 元的債券，每半年付 20 元。`,
                `<b>到期日</b>和<b>年期</b>：到期日是歸還本金的日子；距離到期日的時間稱為剩餘年期（term to maturity）。一般把五年以下稱為短期、五至十年為中期、十年以上為長期。`,
                `<b>價格</b>：以面值的百分比報價。報價 98.50 代表每 100 元面值付 98.50 元，即每 1,000 元面值付 985 元。價格高於 100 是<b>溢價</b>，低於 100 是<b>折讓</b>。`,
                `<b>孳息率</b>（yield）：投資者以現價買入並持有至到期所得的年回報率，綜合了票息和價格與面值的差距（第 7 章）。`,
                `<b>信託契約</b>（trust indenture）：列明債券所有條款的法律文件，由一位<b>受託人</b>（通常是信託公司）代表債券持有人監察發行人是否遵守。`],
               [`<b>Face value</b> (par value): the amount the issuer repays at maturity, usually counted per $1,000 or per $100.`,
                `<b>Coupon rate</b>: the annual interest rate on the face value. Canadian bonds usually pay interest every six months, so a 4% bond with a $1,000 face value pays $20 each half-year.`,
                `<b>Maturity date</b> and <b>term</b>: the maturity date is when principal is repaid; the time remaining is the term to maturity. Under five years is generally called short term, five to ten years mid term and over ten years long term.`,
                `<b>Price</b>: quoted as a percentage of face. A quote of 98.50 means $98.50 per $100 of face, or $985 per $1,000. A price above 100 is a <b>premium</b>, below 100 a <b>discount</b>.`,
                `<b>Yield</b>: the annual return to an investor who buys at today's price and holds to maturity, combining the coupons and the gap between price and face (Chapter 7).`,
                `<b>Trust indenture</b>: the legal document setting out all the bond's terms, with a <b>trustee</b> (usually a trust company) monitoring the issuer's compliance on behalf of bondholders.`]],
        ['ex', `例子：讀懂一隻債券`, `Example: reading a bond`,
              `「某省 3.60%，2033 年 6 月 2 日到期，報價 97.80」：省政府每年按面值付 3.60% 的利息，分兩次在 6 月 2 日和 12 月 2 日支付；2033 年 6 月 2 日歸還面值；今天買入 10,000 元面值，要付 9,780 元（另加應計利息，見第 4 課）。因為以折讓買入，持有到期的孳息率會高於 3.60%。`,
              `"Province 3.60%, due June 2, 2033, quoted at 97.80": the province pays 3.60% a year on face value, in two instalments on June 2 and December 2; it repays face value on June 2, 2033; buying $10,000 of face today costs $9,780 (plus accrued interest, lesson 4). Because it is bought at a discount, the yield to maturity is above 3.60%.`],
        ['h3', `常見的條款`, `Common features`],
        ['tbl', {
          head: [[`條款`, `Feature`], [`意思`, `What it means`], [`誰得益`, `Who benefits`]],
          rows: [
            [[`可贖回（callable）`, `Callable (redeemable)`], [`發行人有權在到期前按約定價格（贖回價，通常略高於面值）提早還款`, `The issuer may repay early at an agreed call price, usually slightly above par`], [`發行人：利率下跌時可以提早贖回，再以較低利率借錢`, `The issuer: if rates fall it can redeem and borrow again more cheaply`]],
            [[`可回售（retractable）`, `Retractable`], [`持有人有權在指定日期要求發行人提早按面值還款`, `The holder may require early repayment at par on set dates`], [`持有人：利率上升時可以取回本金再投資`, `The holder: if rates rise it can take its money back and reinvest`]],
            [[`可延期（extendible）`, `Extendible`], [`持有人有權把短期債券延長為較長年期`, `The holder may extend a short-term bond into a longer one`], [`持有人：利率下跌時可以鎖定較高票息`, `The holder: if rates fall it can lock in the higher coupon`]],
            [[`可轉換（convertible）`, `Convertible`], [`持有人可以按約定比率把債券轉換為發行人的普通股`, `The holder may convert the bond into the issuer's common shares at an agreed ratio`], [`持有人有上升潛力；發行人則可以支付較低的票息`, `The holder gets upside; the issuer pays a lower coupon in return`]],
            [[`償債基金（sinking fund）`, `Sinking fund`], [`發行人每年必須贖回一部分債券，不論價格高低`, `The issuer must retire part of the issue every year, whatever the price`], [`持有人：到期時要一次償還的金額減少，違約風險降低`, `Holders: less must be repaid at once at maturity, lowering default risk`]],
            [[`購買基金（purchase fund）`, `Purchase fund`], [`只在價格低於某水平（通常是面值）時，發行人才要在市場買回部分債券`, `The issuer must buy back part of the issue in the market only when the price is below a set level, usually par`], [`持有人：為債券價格提供一定支持`, `Holders: it lends some support to the price`]]
          ]
        }],
        ['p', `信託契約亦會包括<b>保障條款</b>（protective provisions 或 covenants），限制發行人做可能損害債權人的事，例如不得以已抵押的資產再作抵押（負面抵押條款）、維持某些財務比率、限制額外借貸或派發股息。`,
              `The trust indenture also contains <b>protective provisions</b> (covenants) restricting the issuer from actions that could hurt creditors, such as pledging assets already pledged (a negative pledge clause), letting certain financial ratios slip, or taking on more debt or paying dividends beyond set limits.`],
        ['w', 'sort', {
          title: [`這個條款對誰有利？`, `Whom does the feature favour?`],
          cats: [[`發行人`, `The issuer`], [`持有人`, `The holder`]],
          items: [
            { t: [`債券可以在第五年起按 101 贖回。`, `The bond can be called at 101 from year five.`], c: 0, x: [`贖回權屬於發行人；利率下跌時它會贖回，投資者要以較低利率再投資。`, `The call right is the issuer's; it will call if rates fall, leaving investors to reinvest at lower rates.`] },
            { t: [`持有人可以在第三年要求按面值還款。`, `The holder can demand repayment at par in year three.`], c: 1, x: [`回售權屬於持有人，利率上升時尤其有用。`, `The retraction right is the holder's, especially useful when rates rise.`] },
            { t: [`持有人可以按每 1,000 元換 25 股普通股。`, `The holder can exchange each $1,000 for 25 common shares.`], c: 1, x: [`轉換權讓持有人分享股價上升；代價是票息較低。`, `Conversion lets the holder share in a rising share price, at the cost of a lower coupon.`] },
            { t: [`持有人可以把五年期債券延長多十年。`, `The holder can extend a five-year bond by ten more years.`], c: 1, x: [`延期權屬於持有人，利率下跌時可以保留較高票息。`, `The extension right is the holder's, keeping the higher coupon if rates fall.`] }
          ]
        }],
        ['warn', `附有對持有人有利條款（例如可回售或可轉換）的債券，票息通常較低；附有對發行人有利條款（例如可贖回）的債券，票息通常較高，作為給投資者的補償。條款不是免費的。`,
                 `Bonds with features favouring the holder (such as retractable or convertible) usually carry lower coupons; those with features favouring the issuer (such as callable) usually carry higher coupons to compensate investors. No feature comes free.`]
      ]
    },
    {
      id: 'l2',
      title: [`政府債券`, `Government bonds`],
      blocks: [
        ['h3', `加拿大政府債券`, `Government of Canada bonds`],
        ['p', `加拿大政府債券由加拿大銀行代表聯邦政府，以拍賣方式發行給政府證券分銷商（主要是大型交易商），再轉售給投資者。這些債券信貸質素最高，加拿大的信貸評級為 AAA，是其他債券定價的基準。主要的基準年期是 <b>2 年、5 年、10 年和 30 年</b>，票息固定，一般不可贖回。政府亦發行<b>綠色債券</b>，所得資金用於合資格的環保項目。`,
              `Government of Canada bonds are sold by the Bank of Canada, on the federal government's behalf, at auctions to government securities distributors (mainly large dealers), who resell them to investors. They have the highest credit quality, backed by Canada's AAA rating, and serve as the benchmark for pricing other bonds. The main benchmark terms are <b>2, 5, 10 and 30 years</b>, with fixed coupons and generally no call feature. The government also issues <b>green bonds</b>, whose proceeds fund eligible environmental projects.`],
        ['ul', [`<b>國庫券</b>（treasury bills）：年期一年或以下、沒有票息的短期債務，以低於面值的價格發行，到期收回面值。聯邦政府每兩星期拍賣 3 個月、6 個月和 12 個月期的國庫券，亦會按需要發行更短期的現金管理票據（cash management bills）。`,
                `<b>實質回報債券</b>（Real Return Bonds）：本金按 CPI 調整，以保障投資者免受通脹侵蝕。聯邦政府在 2022 年停止發行新的實質回報債券，已發行的仍會繼續買賣至到期。`,
                `<b>加拿大儲蓄債券</b>：以往賣給零售投資者、不可在市場買賣的債券，2017 年停止發售。`,
                `<b>加拿大按揭債券</b>（Canada Mortgage Bonds）：由加拿大住屋信託（Canada Housing Trust）發行、由加拿大按揭及房屋公司（CMHC）擔保，用來為住宅按揭融資，實際上享有聯邦政府的信貸支持。`],
               [`<b>Treasury bills</b>: short-term debt of a year or less with no coupon, sold below face value and repaid at face at maturity. Ottawa auctions 3-, 6- and 12-month bills every two weeks and issues shorter cash management bills as needed.`,
                `<b>Real Return Bonds</b>: principal adjusted by the CPI, protecting investors against inflation. The federal government stopped issuing new Real Return Bonds in 2022; those already issued keep trading until maturity.`,
                `<b>Canada Savings Bonds</b>: bonds once sold to retail investors that could not be traded in the market; sales ended in 2017.`,
                `<b>Canada Mortgage Bonds</b>: issued by the Canada Housing Trust and guaranteed by the Canada Mortgage and Housing Corporation (CMHC) to fund residential mortgages, effectively carrying the federal government's credit.`]],
        ['w', 'tbill', { title: [`國庫券的價格和利息`, `A treasury bill's price and interest`], face: 100000, days: 91, y: 2.6 }],
        ['h3', `省政府和市政府債券`, `Provincial and municipal bonds`],
        ['p', `省政府在加拿大和海外市場大量發債，為赤字、醫院、學校和基建融資；一些省屬機構（例如電力公司）的債券亦由省政府擔保。省債的信貸評級因省而異，一般低於聯邦政府，所以孳息比同年期的加拿大政府債券高，差距稱為<b>息差</b>（spread），反映信貸和流動性的分別。`,
              `Provinces borrow heavily in Canada and abroad to finance deficits, hospitals, schools and infrastructure, and the bonds of some provincial agencies, such as power utilities, are guaranteed by the province. Provincial credit ratings vary by province and are generally below the federal rating, so provincial bonds yield more than Government of Canada bonds of the same term; the difference, the <b>spread</b>, reflects differences in credit and liquidity.`],
        ['p', `市政府主要以信用債券融資，為道路、供水和公共交通等項目籌集資金。市政債券常以<b>分期到期債券</b>（serial bonds）的形式發行：同一批債券分成多個部分，每年有一部分到期，令還款與項目帶來的收入配合。很多省份設有市政融資機構，代表區內的市鎮集體發債，以取得較低的借貸成本。`,
              `Municipalities borrow mainly through debentures to fund roads, water systems and transit. Municipal bonds are often <b>serial bonds</b>: one issue is split into parts, some maturing each year, so repayments match the income the projects bring in. Many provinces have municipal finance authorities that borrow on behalf of local municipalities together, at lower cost.`],
        ['key', `同一個年期，加拿大政府債券的孳息通常最低，省債其次，公司債券最高。投資者常以「比加拿大政府債券高多少個基點」報價和比較其他債券；一個基點（basis point）是 0.01 個百分點。`,
                `For the same term, Government of Canada bonds usually yield least, provincial bonds more and corporate bonds the most. Investors often quote and compare other bonds by how many basis points they yield above Government of Canada bonds; a basis point is 0.01 percentage point.`]
      ]
    },
    {
      id: 'l3',
      title: [`公司債券和其他定息證券`, `Corporate bonds and other fixed income`],
      blocks: [
        ['h3', `有抵押還是無抵押`, `Secured or unsecured`],
        ['ul', [`<b>按揭債券</b>（mortgage bond）：以發行人的房地產或其他實物資產作抵押。發行人違約時，持有人有權處置這些資產；第一按揭債券的權利先於第二按揭債券。`,
                `<b>抵押信託債券</b>（collateral trust bond）：以發行人持有的其他證券（例如附屬公司的股票或債券）作抵押，交由受託人保管。`,
                `<b>設備信託證書</b>（equipment trust certificate）：以設備作抵押，常見於鐵路和航空公司，例如以火車頭或飛機作抵押。`,
                `<b>信用債券</b>（debenture）：沒有特定資產抵押，以發行人的整體信用和盈利能力支持；它是加拿大企業最常見的債券。<b>次級信用債券</b>（subordinated debenture）的索償次序再排在其他信用債券之後，所以孳息較高。`],
               [`<b>Mortgage bonds</b>: secured by the issuer's real estate or other physical assets, which holders may claim on default; first mortgage bonds rank ahead of second mortgage bonds.`,
                `<b>Collateral trust bonds</b>: secured by other securities the issuer holds, such as shares or bonds of subsidiaries, kept by a trustee.`,
                `<b>Equipment trust certificates</b>: secured by equipment, common for railways and airlines, for example by locomotives or aircraft.`,
                `<b>Debentures</b>: backed by no specific assets but by the issuer's overall credit and earning power; they are the most common Canadian corporate bonds. <b>Subordinated debentures</b> rank behind other debentures, so they yield more.`]],
        ['h3', `其他特別的債券`, `Other special bonds`],
        ['ul', [`<b>浮息債券</b>（floating-rate note）：票息定期按參考利率（例如 CORRA 或國庫券孳息）加一個固定息差重設，所以利率變動時價格較穩定。`,
                `<b>本息分離債券</b>（strip bond）：交易商把政府或公司債券的每一期票息和到期本金拆開，分別出售。每一部分都是沒有票息的零息債券，以折讓買入、到期收回面值，價格對利率變動非常敏感。`,
                `<b>高孳息債券</b>（high-yield bond）：信貸評級低於投資級別的公司債券，違約風險較高，所以孳息較高。`],
               [`<b>Floating-rate notes</b>: the coupon resets periodically to a reference rate (such as CORRA or the treasury bill yield) plus a fixed spread, so the price moves less when rates change.`,
                `<b>Strip bonds</b>: a dealer separates each coupon and the final principal of a government or corporate bond and sells them separately. Each piece is a zero-coupon bond bought at a discount and repaid at face, and its price is very sensitive to interest rates.`,
                `<b>High-yield bonds</b>: corporate bonds rated below investment grade, with higher default risk and therefore higher yields.`]],
        ['h3', `其他定息證券`, `Other fixed-income securities`],
        ['ul', [`<b>保證投資證</b>（GIC）：由銀行或信託公司發行的定期存款，保證本金和利息，一般不能在到期前贖回或轉讓，合資格的受 CDIC 保障。`,
                `<b>按揭抵押證券</b>（mortgage-backed securities，MBS）：把大量住宅按揭集合起來，投資者收取按揭的本金和利息。加拿大的《國家住屋法》按揭抵押證券（NHA MBS）由 CMHC 擔保準時付款。借款人提早還款時，投資者會提早收回本金，要以當時的利率再投資，這稱為<b>提早還款風險</b>。`,
                `<b>資產抵押證券</b>（asset-backed securities，ABS）：以信用卡應收帳、汽車貸款或租賃等資產的現金流支持（第 23 章）。`,
                `<b>商業票據</b>（commercial paper）：大型企業發行的短期無抵押債務，年期通常幾日至一年。`],
               [`<b>Guaranteed investment certificates (GICs)</b>: term deposits issued by banks and trust companies with guaranteed principal and interest; generally they cannot be cashed or transferred before maturity, and eligible ones are covered by CDIC.`,
                `<b>Mortgage-backed securities (MBS)</b>: large pools of residential mortgages whose principal and interest pass to investors. Canada's National Housing Act MBS (NHA MBS) carry CMHC's guarantee of timely payment. When borrowers prepay, investors get principal back early and must reinvest at current rates: <b>prepayment risk</b>.`,
                `<b>Asset-backed securities (ABS)</b>: backed by the cash flows of assets such as credit card receivables, car loans or leases (Chapter 23).`,
                `<b>Commercial paper</b>: short-term unsecured debt of large companies, typically from a few days to a year.`]],
        ['now', `加元銀行同業拆息 CDOR 在 2024 年 6 月 28 日停止公佈，與它相連的銀行承兌匯票（bankers' acceptances，BA）亦隨之退出市場。加元浮息貸款、浮息債券和利率掉期現在主要以加拿大銀行管理的<b>加拿大隔夜回購利率平均值</b>（CORRA）為參考利率。`,
                `The Canadian Dollar Offered Rate (CDOR) ceased publication on June 28, 2024, and the bankers' acceptances (BAs) tied to it left the market with it. Canadian-dollar floating-rate loans, floating-rate notes and interest rate swaps now mainly reference the <b>Canadian Overnight Repo Rate Average (CORRA)</b>, administered by the Bank of Canada.`],
        ['w', 'sort', {
          title: [`哪一類定息證券？`, `Which kind of fixed-income security?`],
          cats: [[`有抵押債券`, `Secured bond`], [`無抵押債券`, `Unsecured bond`], [`其他定息證券`, `Other fixed income`]],
          items: [
            { t: [`一家鐵路公司以 40 部火車頭作抵押發行的證書。`, `Certificates a railway issues secured by 40 locomotives.`], c: 0, x: [`這是設備信託證書。`, `An equipment trust certificate.`] },
            { t: [`一家電訊公司只以整體信用支持的十年期債券。`, `A telecom company's ten-year bond backed only by its general credit.`], c: 1, x: [`沒有特定資產抵押的是信用債券。`, `With no specific assets pledged, it is a debenture.`] },
            { t: [`一家銀行發行、不可提早兌現的五年期定期存款。`, `A five-year term deposit from a bank that cannot be cashed early.`], c: 2, x: [`這是 GIC，屬存款而不是可轉讓的債券。`, `A GIC: a deposit, not a tradable bond.`] },
            { t: [`以一批住宅按揭的本金和利息支持、由 CMHC 擔保的證券。`, `Securities backed by a pool of home mortgages and guaranteed by CMHC.`], c: 2, x: [`這是 NHA 按揭抵押證券。`, `NHA mortgage-backed securities.`] },
            { t: [`一家地產公司以旗下商場作抵押的債券。`, `A real estate company's bond secured by its shopping malls.`], c: 0, x: [`以房地產作抵押的是按揭債券。`, `Secured by real estate: a mortgage bond.`] }
          ]
        }],
        ['dev', `債券的參考數據遠比股票複雜：票息、付息日、計息日數慣例、贖回和回售時間表、浮息的重設規則都要準確記錄。CDOR 停用時，系統要把大量以 CDOR 為參考的合約改為 CORRA，包括改變計息方式（由預先釐定改為按期後複利計算），這是近年加拿大金融科技界的一個大型項目。`,
                `Bond reference data is far more complex than for shares: coupons, payment dates, day-count conventions, call and retraction schedules and floating-rate reset rules all have to be recorded exactly. When CDOR ended, systems had to move a mass of CDOR-linked contracts to CORRA, including changing how interest is calculated (from rates set in advance to rates compounded in arrears), one of the largest Canadian fintech projects of recent years.`]
      ]
    },
    {
      id: 'l4',
      title: [`債券報價和信貸評級`, `Bond quotes and credit ratings`],
      blocks: [
        ['h3', `閱讀債券報價`, `Reading a bond quote`],
        ['p', `交易商報價時，通常列出發行人、票面利率、到期日、買入價和賣出價，以及對應的孳息率。價格以每 100 元面值報價，孳息率是持有至到期的年回報。公司債券和省債亦常報出與相近年期加拿大政府債券的息差。`,
              `Dealer quotes usually list the issuer, coupon, maturity, bid and ask prices, and the matching yields. Prices are per $100 of face, and yields are annual returns to maturity. Corporate and provincial bonds are also often quoted as a spread over the Government of Canada bond of similar term.`],
        ['tbl', {
          head: [[`發行人`, `Issuer`], [`票面利率`, `Coupon`], [`到期日`, `Maturity`], [`買入價`, `Bid`], [`賣出價`, `Ask`], [`孳息率`, `Yield`]],
          rows: [
            [[`加拿大政府`, `Canada`], `3.25%`, `2035-12-01`, `100.62`, `100.70`, `3.17%`],
            [[`某省`, `A province`], `3.90%`, `2035-06-02`, `100.15`, `100.30`, `3.86%`],
            [[`某銀行（信用債券）`, `A bank (debenture)`], `4.40%`, `2034-03-15`, `100.80`, `101.05`, `4.27%`]
          ]
        }],
        ['p', `（表中數字只作說明。）交易商以<b>買入價</b>（bid）向投資者買入，以較高的<b>賣出價</b>（ask）賣給投資者，兩者之差是交易商的利潤。孳息率以賣出價計算，三隻債券由上至下孳息遞增，反映信貸風險遞增。`,
              `(Figures are illustrative.) The dealer buys from investors at the <b>bid</b> and sells to them at the higher <b>ask</b>, the difference being its profit. Yields here are at the ask; they rise from top to bottom, reflecting rising credit risk.`],
        ['h3', `應計利息`, `Accrued interest`],
        ['p', `債券每半年付息一次，全期的利息會付給付息日當天的持有人。所以在兩個付息日之間買入債券，買家要補回賣家持有期間應得的利息，稱為<b>應計利息</b>（accrued interest）。報價（又稱淨價或「乾淨」價格）不包括應計利息，買家實際支付的是報價加應計利息。加拿大政府債券以實際日數除以 365 計算應計利息。`,
              `A bond pays interest every six months, and the whole period's interest goes to whoever holds it on the payment date. So a buyer between payment dates pays the seller the interest earned while the seller held the bond: <b>accrued interest</b>. The quoted ("clean") price excludes it, so the buyer pays the quote plus accrued interest. Government of Canada bonds calculate accrued interest as actual days over 365.`],
        ['w', 'accr', { title: [`在兩次付息之間買入債券`, `Buying a bond between coupons`], face: 10000, cpn: 4, days: 73, price: 101.25 }],
        ['h3', `信貸評級`, `Credit ratings`],
        ['p', `<b>信貸評級機構</b>評估發行人按時支付利息和本金的能力，並給予一個評級。在加拿大最常見的是 Morningstar DBRS、S&amp;P Global Ratings、Moody's 和 Fitch。它們分析發行人的現金流、負債水平、利息保障倍數、行業前景和管理質素等。評級越高，違約風險越低，發行人的借貸成本亦越低。`,
              `<b>Credit rating agencies</b> assess an issuer's ability to pay interest and principal on time and assign a rating. The most common in Canada are Morningstar DBRS, S&amp;P Global Ratings, Moody's and Fitch. They analyse cash flow, debt levels, interest coverage, industry prospects and management quality, among other things. The higher the rating, the lower the default risk and the lower the issuer's borrowing cost.`],
        ['tbl', {
          head: [[`類別`, `Category`], [`Morningstar DBRS`, `Morningstar DBRS`], [`S&amp;P、Fitch`, `S&amp;P, Fitch`], [`Moody's`, `Moody's`]],
          rows: [
            [[`最高質素`, `Highest quality`], `AAA`, `AAA`, `Aaa`],
            [[`高質素`, `High quality`], `AA`, `AA`, `Aa`],
            [[`中上質素`, `Upper medium`], `A`, `A`, `A`],
            [[`中等質素（投資級別最低一級）`, `Medium (lowest investment grade)`], `BBB`, `BBB`, `Baa`],
            [[`投機性`, `Speculative`], `BB`, `BB`, `Ba`],
            [[`高度投機性`, `Highly speculative`], `B`, `B`, `B`],
            [[`風險極高至違約`, `Very high risk to default`], `CCC–D`, `CCC–D`, `Caa–C`]
          ]
        }],
        ['p', `BBB（或 Baa）及以上稱為<b>投資級別</b>（investment grade）；以下稱為<b>非投資級別</b>，即高孳息債券。很多退休基金和保險公司的投資政策只容許持有投資級別債券，所以一隻債券被降至非投資級別（俗稱「墮落天使」）時，往往會被大量拋售。評級機構亦會用細分符號，例如 Morningstar DBRS 的「(high)」和「(low)」、S&amp;P 的「+」和「−」。`,
              `BBB (or Baa) and above is <b>investment grade</b>; below is <b>non-investment grade</b>, the high-yield market. Many pension funds' and insurers' investment policies allow only investment-grade bonds, so a bond cut below investment grade (a "fallen angel") often meets heavy selling. Agencies also use finer notches, such as Morningstar DBRS's "(high)" and "(low)" and S&amp;P's "+" and "−".`],
        ['warn', `信貸評級只是對違約風險的意見，不是買賣建議，也不涉及利率風險：AAA 的長期政府債券在利率上升時，價格同樣可以大跌。評級亦可能落後於市場，而且評級機構由發行人付費，存在潛在的利益衝突。`,
                 `A credit rating is an opinion on default risk, not a recommendation to buy or sell, and it says nothing about interest rate risk: a AAA long-term government bond can still fall sharply when rates rise. Ratings can also lag the market, and since issuers pay the agencies, there is a potential conflict of interest.`]
      ]
    }
  ],
  quiz: [
    [`一隻面值 1,000 元、票面利率 5% 的加拿大公司債券，每次付息多少？`, `A Canadian corporate bond with a $1,000 face value and a 5% coupon pays how much each time it pays interest?`,
      [[`50 元，每年一次`, `$50, once a year`], [`25 元，每半年一次`, `$25, every six months`], [`12.50 元，每季一次`, `$12.50, every quarter`], [`5 元，每月一次`, `$5, every month`]], 1,
      `加拿大的債券通常每半年付息一次：1,000 × 5% ÷ 2 = 25 元。`,
      `Canadian bonds usually pay interest twice a year: $1,000 × 5% ÷ 2 = $25.`],
    [`一隻債券報價 103.40。買入 20,000 元面值，未計應計利息要付多少？`, `A bond is quoted at 103.40. Buying $20,000 of face costs how much, before accrued interest?`,
      [[`20,000 元`, `$20,000`], [`20,340 元`, `$20,340`], [`20,680 元`, `$20,680`], [`21,034 元`, `$21,034`]], 2,
      `報價是面值的百分比：20,000 × 103.40% = 20,680 元。這隻債券以溢價買賣。`,
      `The quote is a percentage of face: $20,000 × 103.40% = $20,680. The bond trades at a premium.`],
    [`以下哪個條款主要對發行人有利？`, `Which feature mainly favours the issuer?`,
      [[`可回售條款`, `A retraction feature`], [`可延期條款`, `An extension feature`], [`可轉換條款`, `A conversion feature`], [`可贖回條款`, `A call feature`]], 3,
      `可贖回條款讓發行人在利率下跌時提早還款，再以較低利率借錢；投資者則要面對再投資風險，所以通常要求較高票息作補償。其餘三項都是持有人的權利。`,
      `A call feature lets the issuer repay early when rates fall and borrow again more cheaply, leaving investors with reinvestment risk, so they usually demand a higher coupon. The other three are holders' rights.`],
    [`償債基金與購買基金的主要分別是：`, `The main difference between a sinking fund and a purchase fund is that:`,
      [[`償債基金每年都要贖回，購買基金只在價低時買回`, `A sinking fund retires bonds yearly; a purchase fund buys only below a set price`],
       [`償債基金由持有人出資，購買基金由發行人出資`, `A sinking fund is paid for by holders, a purchase fund by the issuer`],
       [`購買基金只用於政府債券，償債基金只用於公司債券`, `Purchase funds apply only to government bonds, sinking funds only to corporates`],
       [`償債基金容許發行人延遲付息，購買基金則不容許`, `A sinking fund lets the issuer defer interest payments; a purchase fund does not`]], 0,
      `償債基金是不論價格、每年都要贖回一部分；購買基金只在價格低於某水平（通常是面值）時才在市場買回。兩者都由發行人出資，都有利於持有人。`,
      `A sinking fund must retire part of the issue each year whatever the price; a purchase fund buys back in the market only when the price is below a set level, usually par. Both are funded by the issuer and both help holders.`],
    [`加拿大政府國庫券怎樣為投資者帶來回報？`, `How does a Government of Canada treasury bill give investors a return?`,
      [[`每半年支付固定的票息`, `It pays a fixed coupon every six months`],
       [`以低於面值的價格發行，到期收回面值`, `It is sold below face value and repaid at face at maturity`],
       [`本金按 CPI 調整，到期時一次過支付`, `Its principal is adjusted by the CPI and paid at maturity`],
       [`持有人可以把它轉換為加拿大政府長期債券`, `Holders can convert it into a long-term Canada bond`]], 1,
      `國庫券沒有票息，買入價與面值之差就是利息。本金按 CPI 調整的是實質回報債券。`,
      `Treasury bills have no coupon; the gap between the purchase price and face value is the interest. Principal adjusted by the CPI describes Real Return Bonds.`],
    [`一家航空公司以旗下的飛機作抵押發行債務證券。這最可能是：`, `An airline issues debt secured by its aircraft. This is most likely:`,
      [[`次級信用債券`, `A subordinated debenture`], [`抵押信託債券`, `A collateral trust bond`], [`設備信託證書`, `An equipment trust certificate`], [`商業票據`, `Commercial paper`]], 2,
      `以設備作抵押的是設備信託證書，常見於鐵路和航空公司。抵押信託債券以其他證券作抵押；信用債券和商業票據都沒有抵押。`,
      `Debt secured by equipment is an equipment trust certificate, common for railways and airlines. Collateral trust bonds are secured by other securities; debentures and commercial paper are unsecured.`],
    [`投資者持有 NHA 按揭抵押證券。利率大幅下降時，他最可能面對甚麼風險？`, `An investor holds NHA mortgage-backed securities. If rates fall sharply, what risk is she most likely to face?`,
      [[`CMHC 不再擔保準時付款`, `CMHC stops guaranteeing timely payment`], [`證券自動轉換為普通股`, `The securities convert automatically into shares`], [`違約風險大幅上升`, `Default risk rises sharply`], [`借款人提早還款，她要以較低利率再投資`, `Borrowers prepay, forcing her to reinvest at lower rates`]], 3,
      `利率下降時，很多業主會轉按或提早還款，投資者提早收回本金，只能以較低的利率再投資，這是提早還款風險。CMHC 的擔保針對的是準時付款，不受影響。`,
      `When rates fall, many homeowners refinance or prepay, so investors get principal back early and can reinvest only at lower rates: prepayment risk. CMHC's guarantee of timely payment is unaffected.`],
    [`以下哪個評級是投資級別中最低的一級？`, `Which rating is the lowest investment-grade category?`,
      [[`BBB`, `BBB`], [`A`, `A`], [`BB`, `BB`], [`AA`, `AA`]], 0,
      `BBB（Moody's 為 Baa）是投資級別的最低一級；BB 及以下屬非投資級別，即高孳息債券。`,
      `BBB (Baa at Moody's) is the lowest investment-grade category; BB and below is non-investment grade, the high-yield market.`],
    [`投資者在上次付息後 92 日，以報價 99.00 買入 10,000 元面值、票面利率 3.65% 的加拿大政府債券。她大約要付多少？`, `Ninety-two days after the last coupon, an investor buys $10,000 face of a 3.65% Government of Canada bond quoted at 99.00. About how much does she pay?`,
      [[`9,900 元`, `$9,900`], [`9,992 元`, `$9,992`], [`10,092 元`, `$10,092`], [`9,808 元`, `$9,808`]], 1,
      `報價金額 = 10,000 × 99% = 9,900 元；應計利息 = 10,000 × 3.65% × 92 ÷ 365 = 92 元；合共約 9,992 元。報價不包括應計利息，買家要另外補給賣家。`,
      `At the quote: $10,000 × 99% = $9,900; accrued interest = $10,000 × 3.65% × 92 ÷ 365 = $92; total about $9,992. The quote excludes accrued interest, which the buyer pays the seller on top.`]
  ],
  terms: [
    [`面值`, `Face value (par)`, `債券到期時發行人歸還的金額，亦是計算票息的基礎。`, `The amount the issuer repays at maturity, and the base for calculating coupons.`],
    [`票面利率`, `Coupon rate`, `按面值計算的年利率；加拿大債券通常每半年付息一次。`, `The annual interest rate on face value; Canadian bonds usually pay it in two half-yearly instalments.`],
    [`信託契約`, `Trust indenture`, `列明債券所有條款的法律文件，由受託人代表持有人監察發行人。`, `The legal document setting out a bond's terms, with a trustee monitoring the issuer for holders.`],
    [`可贖回債券`, `Callable bond`, `發行人有權在到期前按約定價格提早還款的債券。`, `A bond the issuer may repay before maturity at an agreed price.`],
    [`可回售債券`, `Retractable bond`, `持有人有權在指定日期要求提早按面值還款的債券。`, `A bond whose holder may demand early repayment at par on set dates.`],
    [`可延期債券`, `Extendible bond`, `持有人有權把年期延長的債券。`, `A bond whose holder may extend its term.`],
    [`償債基金`, `Sinking fund`, `要求發行人每年贖回部分債券的安排，不論價格高低。`, `An arrangement requiring the issuer to retire part of an issue each year, whatever the price.`],
    [`國庫券`, `Treasury bill`, `政府發行、年期一年或以下的零票息短期債務，以折讓價發行。`, `Short-term government debt of a year or less with no coupon, sold at a discount.`],
    [`實質回報債券`, `Real Return Bond`, `本金按 CPI 調整以抵禦通脹的加拿大政府債券；2022 年起停止新發行。`, `A Government of Canada bond with CPI-adjusted principal to protect against inflation; no new issues since 2022.`],
    [`信用債券`, `Debenture`, `沒有特定資產抵押、以發行人整體信用支持的債券。`, `A bond backed by the issuer's general credit rather than specific assets.`],
    [`本息分離債券`, `Strip bond`, `由債券拆出的單一票息或本金，以零息債券形式出售。`, `A single coupon or principal payment separated from a bond and sold as a zero-coupon bond.`],
    [`提早還款風險`, `Prepayment risk`, `借款人提早還款，投資者要以較低利率再投資的風險，常見於按揭抵押證券。`, `The risk that borrowers repay early, forcing reinvestment at lower rates; typical of mortgage-backed securities.`],
    [`應計利息`, `Accrued interest`, `上次付息至交收期間已累積、由買家補給賣家的利息。`, `Interest built up since the last coupon, paid by the buyer to the seller at settlement.`],
    [`投資級別`, `Investment grade`, `BBB（或 Baa）及以上的信貸評級。`, `A credit rating of BBB (or Baa) or higher.`],
    [`CORRA`, `CORRA`, `加拿大隔夜回購利率平均值，由加拿大銀行管理，2024 年起取代 CDOR 成為主要的加元參考利率。`, `The Canadian Overnight Repo Rate Average, administered by the Bank of Canada, the main Canadian-dollar reference rate since CDOR ended in 2024.`]
  ]
});
