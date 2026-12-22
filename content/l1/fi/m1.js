/* CFA Level I · Fixed Income · LM1 — Fixed-Income Instrument Features (original content) */
IF.addModule({
  id: 'fi1',
  intro: [
    `債券是發行人向投資者借錢、承諾按指定條件還款的工具。本單元介紹固定收益證券的基本特點，包括發行人、年期、面值、票面利率和貨幣，再說明債券契約的內容，比較肯定條款和否定條款。`,
    `A bond is a promise by an issuer to repay money borrowed from investors on set terms. This module covers the basic features of fixed-income securities, including the issuer, maturity, par value, coupon and currency, then explains what a bond indenture contains and contrasts affirmative and negative covenants.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`債券的基本特點`, `Basic features of a bond`],
      blocks: [
        ['tbl', {
          head: [[`特點`, `Feature`], [`說明`, `What it means`]],
          rows: [
            [[`發行人`, `Issuer`], [`超國家機構（例如世界銀行）、主權政府、地方政府、準政府機構、企業（金融和非金融）、為證券化而設立的特殊目的實體`, `Supranationals such as the World Bank, sovereigns, local governments, quasi-government entities, companies (financial and non-financial), and special purpose entities set up for securitisation`]],
            [[`年期`, `Maturity`], [`到期日之前的時間；一年或以下的屬貨幣市場工具，一年以上的屬資本市場工具；永續債券沒有到期日`, `Time until the maturity date; one year or less is money market, longer is capital market; perpetual bonds never mature`]],
            [[`面值`, `Par value`], [`到期時償還的本金；價格常以面值的百分比報價，例如 98.5 代表面值的 98.5%`, `The principal repaid at maturity; prices are often quoted as a percentage of par, so 98.5 means 98.5% of par`]],
            [[`票面利率`, `Coupon rate`], [`每年利息佔面值的比例；可以固定或浮動，每年、每半年或每季支付；零息債券沒有票息，以折讓發行`, `Annual interest as a share of par; fixed or floating, paid yearly, half-yearly or quarterly; zero-coupon bonds pay none and are issued at a discount`]],
            [[`貨幣`, `Currency`], [`可以是發行人本國或外國貨幣；雙貨幣債券以一種貨幣付息、另一種貨幣還本`, `Domestic or foreign; dual-currency bonds pay coupons in one currency and principal in another`]]
          ]
        }],
        ['p', `債券的價格與面值的關係取決於票面利率和市場要求的孳息率：票面利率高於市場孳息率時，債券以溢價（premium）交易；低於時以折讓（discount）交易；相等時以面值交易。債券的到期孳息率（yield to maturity）是令所有承諾現金流的現值等於市價的折現率，可以看作持有至到期、所有票息以相同孳息率再投資時的回報。`,
              `How a bond's price compares with par depends on its coupon and the yield the market requires: a coupon above the market yield means a premium, below it a discount, equal means par. Yield to maturity is the discount rate that makes the present value of all promised cash flows equal the price, and can be seen as the return if the bond is held to maturity with coupons reinvested at that same yield.`],
        ['ex', `例子：讀懂一隻債券的條款`, `Example: reading a bond's terms`,
              `一隻五年期企業債券，面值 1,000，票面利率 4.5%，每半年付息。每次票息是 1,000 × 4.5% ÷ 2 = 22.50，五年共付十次，第十次連同 1,000 本金一起支付。如果市場對同類債券要求 5% 的孳息率，票面利率低於要求，債券會以折讓交易，例如報價 97.81，即每 1,000 面值付 978.10。`,
              `A five-year corporate bond has par of 1,000, a 4.5% coupon and pays every six months. Each coupon is 1,000 × 4.5% ÷ 2 = 22.50, paid ten times, the last together with the 1,000 principal. If the market requires 5% on similar bonds, the coupon is below that, so the bond trades at a discount, for example at 97.81, or 978.10 per 1,000 of par.`],
        ['ca', `加拿大政府債券每半年付息，價格以面值的百分比報價，最常見的基準年期是 2、3、5、10 和 30 年。加拿大的企業債券市場以金融機構、公用事業、能源和電訊公司為主要發行人，大部分是投資級債券。`,
               `Government of Canada bonds pay coupons every six months and are quoted as a percentage of par; the usual benchmark maturities are 2, 3, 5, 10 and 30 years. Canada's corporate bond market is dominated by financial institutions, utilities, energy and telecom issuers, and most of it is investment grade.`],
        ['dev', `在交易或簿記系統裏，一隻債券的「靜態資料」通常包括 ISIN 或 CUSIP、發行人、發行日、到期日、票面利率、付息頻率、計日慣例、貨幣、面值和最低交易單位。之後的現金流、應計利息和風險計算全部由這些欄位推算，所以靜態資料一旦錯了，下游每個數字都會錯。`,
                `In a trading or booking system, a bond's static data usually includes the ISIN or CUSIP, issuer, issue date, maturity date, coupon, payment frequency, day-count convention, currency, par value and minimum denomination. Cash flows, accrued interest and risk are all derived from these fields, so one wrong field makes every number downstream wrong.`],
        ['key', `債券的特點包括發行人、年期、面值、票面利率和貨幣。票面利率高於市場孳息率時以溢價交易，低於時以折讓交易。到期孳息率令承諾現金流的現值等於市價。`,
                `Bond features include the issuer, maturity, par value, coupon and currency. A coupon above the market yield gives a premium, below it a discount. Yield to maturity equates the present value of promised cash flows with the price.`]
      ]
    },
    {
      id: 'l2',
      title: [`債券契約和條款`, `The bond indenture and covenants`],
      blocks: [
        ['p', `債券契約（indenture，或稱信託契據 trust deed）是發行人和債券持有人之間的法律合約，列明債券的所有條款。由於持有人人數眾多，通常會委任一個受託人（trustee，多數是銀行的信託部門）監察發行人是否遵守契約，並在違約時代表持有人採取行動。契約的主要內容包括：`,
              `The indenture, or trust deed, is the legal contract between the issuer and bondholders setting out every term of the bond. Because bondholders are many, a trustee, usually a bank's trust department, is appointed to monitor compliance and act for holders on default. The main contents are:`],
        ['ul', [`<b>發行人的法律身份</b>：例如由母公司還是附屬公司發行，這會影響持有人可以向誰追討。`,
                `<b>還款來源</b>：主權政府靠稅收和印鈔能力；地方政府的一般責任債券靠稅收，收益債券靠特定項目的收入；企業靠經營現金流；資產抵押證券靠資產池的現金流。`,
                `<b>資產或抵押品</b>：有抵押債券（secured bonds）以指定資產作擔保；無抵押債券（unsecured bonds，或稱 debentures）只靠發行人的一般信用。`,
                `<b>信用增強</b>：內部的例如次級安排和超額抵押，外部的例如母公司或銀行的擔保。`,
                `<b>條款</b>（covenants）：發行人承諾做或不做的事。`],
               [`<b>The issuer's legal identity</b>: for example whether the parent or a subsidiary issues, which affects whom holders can claim against.`,
                `<b>The source of repayment</b>: sovereigns rely on taxes and the power to print money; local governments' general obligation bonds on taxes and revenue bonds on a specific project's income; companies on operating cash flow; asset-backed securities on the pool's cash flows.`,
                `<b>Asset or collateral backing</b>: secured bonds are backed by named assets; unsecured bonds (debentures) rely on the issuer's general credit.`,
                `<b>Credit enhancements</b>: internal, such as subordination and overcollateralisation, or external, such as a guarantee from a parent or bank.`,
                `<b>Covenants</b>: what the issuer promises to do or not to do.`]],
        ['tbl', {
          head: [[`類別`, `Type`], [`意思`, `Meaning`], [`例子`, `Examples`]],
          rows: [
            [[`肯定條款`, `Affirmative covenants`], [`發行人承諾要做的事，通常是行政性質，不太影響經營`, `What the issuer promises to do; usually administrative, with little effect on operations`], [`按時付息還本、維持資產和保險、遵守法律、定期提供財務報告`, `Paying interest and principal on time, maintaining assets and insurance, obeying laws, providing regular reports`]],
            [[`否定條款`, `Negative covenants`], [`發行人承諾不做的事，限制可能損害債權人的行為`, `What the issuer promises not to do, limiting actions that could hurt lenders`], [`限制額外借貸、出售主要資產、以資產為其他債務作抵押（negative pledge）、派發過多股息、合併`, `Limits on extra borrowing, selling major assets, pledging assets for other debt (a negative pledge), paying out too much and mergers`]]
          ]
        }],
        ['ca', `加拿大公開發行的企業債券通常由信託公司擔任受託人。投資級發行人多數使用一份長期有效的信託契約，之後每次發行新債券只需補充一份列明該批債券條款的補充契約，而不用重新簽訂整份契約。`,
               `Publicly issued Canadian corporate bonds usually have a trust company as trustee. Investment-grade issuers often use one long-standing trust indenture and add a supplemental indenture with the terms of each new series, rather than signing a whole new indenture every time.`],
        ['p', `否定條款越嚴格，債權人越受保障，發行人要付的利率越低，但經營的彈性也越小。投資級的公司債券通常條款較少，高收益債券和銀行貸款的條款較多。`,
              `The stricter the negative covenants, the better protected lenders are and the lower the rate the issuer pays, but the less flexibility it has. Investment-grade corporate bonds usually carry few covenants; high-yield bonds and bank loans carry more.`],
        ['w', 'sort', {
          cats: [[`肯定條款`, `Affirmative covenant`], [`否定條款`, `Negative covenant`]],
          items: [
            { t: [`每季向受託人提交財務報表`, `Deliver financial statements to the trustee every quarter`], c: 0, x: [`發行人承諾要做的事。`, `Something the issuer promises to do.`] },
            { t: [`淨債務對 EBITDA 不可超過 3.5 倍`, `Net debt to EBITDA may not exceed 3.5 times`], c: 1, x: [`限制額外借貸。`, `It limits further borrowing.`] },
            { t: [`不可把主要資產抵押給其他債權人`, `Not to pledge key assets to other lenders`], c: 1, x: [`這是不作抵押承諾（negative pledge）。`, `This is a negative pledge.`] },
            { t: [`為廠房購買足夠的保險`, `Keep adequate insurance on the plant`], c: 0, x: [`維持資產的行政承諾。`, `An administrative promise to maintain assets.`] }
          ]
        }],
        ['key', `債券契約列明發行人的法律身份、還款來源、抵押品、信用增強和條款，由受託人監察。肯定條款是發行人要做的事，否定條款限制可能損害債權人的行為。`,
                `The indenture sets out the issuer's legal identity, repayment source, collateral, credit enhancements and covenants, monitored by a trustee. Affirmative covenants are things the issuer must do; negative covenants restrict actions that could hurt lenders.`]
      ]
    }
  ],
  quiz: [
    [`年期一年或以下的債務工具屬於哪一類？`, `Debt instruments with a maturity of one year or less belong to the…`,
      [[`貨幣市場`, `money market`], [`資本市場`, `capital market`], [`永續債券市場`, `perpetual bond market`]], 0,
      `一年以上的屬資本市場。`, `Longer instruments are capital market.`],
    [`債券報價 97.25，面值 1,000。價格是多少？`, `A bond is quoted at 97.25 with par of 1,000. What is the price?`,
      [[`97.25`, `97.25`], [`972.50`, `972.50`], [`1,027.50`, `1,027.50`]], 1,
      `報價是面值的百分比：1,000 × 97.25% = 972.50。`, `The quote is a percentage of par: 1,000 × 97.25% = 972.50.`],
    [`債券的票面利率低於市場要求的孳息率，會怎樣交易？`, `If a bond's coupon is below the market's required yield, how does it trade?`,
      [[`以溢價交易`, `At a premium`], [`以面值交易`, `At par`], [`以折讓交易`, `At a discount`]], 2,
      `價格要下跌，令投資者得到市場要求的回報。`, `The price falls until investors earn the required return.`],
    [`負責監察發行人是否遵守債券契約的一方是誰？`, `Who monitors whether the issuer complies with the indenture?`,
      [[`受託人`, `The trustee`], [`承銷商`, `The underwriter`], [`信用評級機構`, `The rating agency`]], 0,
      `受託人亦在違約時代表持有人採取行動。`, `It also acts for holders on default.`],
    [`地方政府以特定收費道路的收入償還的債券稱為甚麼？`, `A local government bond repaid from a toll road's income is a…`,
      [[`一般責任債券`, `general obligation bond`], [`收益債券`, `revenue bond`], [`有抵押企業債券`, `secured corporate bond`]], 1,
      `一般責任債券靠稅收償還。`, `General obligation bonds are repaid from taxes.`],
    [`以下哪一項是否定條款？`, `Which of these is a negative covenant?`,
      [[`按時支付利息`, `Paying interest on time`], [`定期提交財務報告`, `Filing regular financial reports`], [`限制派發股息`, `Limiting dividend payments`]], 2,
      `否定條款限制可能損害債權人的行為。`, `Negative covenants restrict actions that hurt lenders.`],
    [`發行人承諾不以資產為其他債務作抵押的條款稱為甚麼？`, `A promise not to pledge assets for other debt is called…`,
      [[`不作抵押承諾`, `a negative pledge`], [`擔保`, `a guarantee`], [`超額抵押`, `overcollateralisation`]], 0,
      `它保障現有無抵押債權人的地位。`, `It protects existing unsecured lenders.`],
    [`其他條件相同，否定條款較嚴格的債券，發行人要付的利率通常怎樣？`, `Other things equal, what rate does an issuer pay on a bond with stricter negative covenants?`,
      [[`較高`, `Higher`], [`較低`, `Lower`], [`沒有分別`, `No different`]], 1,
      `債權人受保障較多，要求的回報較低。`, `Lenders are better protected and ask for less.`]
  ],
  terms: [
    [`發行人`, `Issuer`, `借錢並承諾還款的一方。`, `The borrower that promises repayment.`],
    [`年期`, `Tenor`, `距離到期日的時間。`, `The time remaining until maturity.`],
    [`面值`, `Par value`, `到期時償還的本金。`, `The principal repaid at maturity.`],
    [`票面利率`, `Coupon rate`, `每年利息佔面值的比例。`, `Annual interest as a share of par.`],
    [`零息債券`, `Zero-coupon bond`, `不付票息、以折讓發行的債券。`, `A bond paying no coupon, issued at a discount.`],
    [`永續債券`, `Perpetual bond`, `沒有到期日的債券。`, `A bond with no maturity date.`],
    [`到期孳息率`, `Yield to maturity`, `令承諾現金流的現值等於市價的折現率。`, `The discount rate equating promised cash flows' PV with the price.`],
    [`債券契約`, `Bond indenture`, `列明債券所有條款的法律合約。`, `The legal contract setting out a bond's terms.`],
    [`受託人`, `Trustee`, `代表債券持有人監察發行人的機構。`, `The party monitoring the issuer for bondholders.`],
    [`有抵押債券`, `Secured bond`, `以指定資產作擔保的債券。`, `A bond backed by named assets.`],
    [`無抵押債券`, `Debenture`, `只靠發行人一般信用的債券。`, `A bond backed only by the issuer's general credit.`],
    [`肯定條款`, `Affirmative covenant`, `發行人承諾要做的事。`, `Something the issuer promises to do.`],
    [`否定條款`, `Negative covenant`, `發行人承諾不做的事。`, `Something the issuer promises not to do.`],
    [`不作抵押承諾`, `Negative pledge`, `承諾不以資產為其他債務作抵押。`, `A promise not to pledge assets for other debt.`]
  ]
});
