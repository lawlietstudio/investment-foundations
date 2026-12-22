/* CFA Level I · Fixed Income · LM8 — Yield and Yield Spread Measures for Floating-Rate Instruments (original content) */
IF.addModule({
  id: 'fi8',
  intro: [
    `浮息票據的票息隨參考利率重設，所以不能像定息債券那樣只用一個到期孳息率比較，而要看它在參考利率以上的息差。貨幣市場工具則有自己的報價慣例：有些以貼現率報價，有些以附加利率報價，一年又有 360 日和 365 日之分。本單元說明這些量度的計算和換算。`,
    `A floating-rate note's coupon resets with its reference rate, so it cannot be compared with a single yield to maturity the way a fixed-rate bond can; what matters is its spread over the reference rate. Money market instruments have their own quoting conventions: some are quoted on a discount basis, others on an add-on basis, with either a 360-day or a 365-day year. This module shows how to calculate and convert these measures.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`浮息票據的息差`, `Spreads on floating-rate notes`],
      blocks: [
        ['p', `浮息票據每期的票息等於市場參考利率（MRR）加報價息差（quoted margin）。現時主要的參考利率是由隔夜交易計算的無風險利率，例如美元的 SOFR、英鎊的 SONIA、歐元的 €STR 和加元的 CORRA；過去廣泛使用的 LIBOR 和 CDOR 已停止公佈。以隔夜利率為基礎的票據，通常把該期每日的利率複利計算，期末才知道票息（compounded in arrears）。`,
              `Each coupon on a floating-rate note equals the market reference rate (MRR) plus the quoted margin. Today's main reference rates are risk-free rates calculated from overnight trades, such as SOFR for US dollars, SONIA for sterling, €STR for euros and CORRA for Canadian dollars; LIBOR and CDOR, once widely used, are no longer published. Notes based on overnight rates usually compound each day's rate over the period, so the coupon is known only at the end (compounded in arrears).`],
        ['p', `報價息差在發行時決定，反映發行人當時的信用風險，之後固定不變。但投資者要求的息差會隨發行人的信用和市場情況改變，這個要求的息差稱為折現息差（discount margin，又稱 required margin）。在重設日：`,
              `The quoted margin is set at issuance to reflect the issuer's credit risk at the time and stays fixed. The margin investors require changes with the issuer's credit and market conditions; this required margin is called the discount margin. On a reset date:`],
        ['ul', [`報價息差 = 折現息差：浮息票據以面值交易。`,
                `報價息差高於折現息差（例如發行人信用改善）：以溢價交易。`,
                `報價息差低於折現息差（例如發行人信用轉差）：以折讓交易。`],
               [`Quoted margin = discount margin: the FRN trades at par.`,
                `Quoted margin above the discount margin (say the issuer's credit has improved): a premium.`,
                `Quoted margin below the discount margin (say the issuer's credit has weakened): a discount.`]],
        ['f', `PV = Σ [(MRR + QM) ÷ m × FV] ÷ [1 + (MRR + DM) ÷ m]<sup>t</sup> + FV ÷ [1 + (MRR + DM) ÷ m]<sup>N</sup>`, `簡化模型：假設參考利率在整段年期不變；QM 是報價息差，DM 是折現息差，m 是每年付息次數`, `Simplified model assuming a flat reference rate; QM is the quoted margin, DM the discount margin and m the payments a year`],
        ['ex', `例子：信用轉差後的浮息票據`, `Example: an FRN after a credit downgrade`,
              `一隻三年期浮息票據每季付息，參考利率 4%，報價息差 80 個基點。發行人信用轉差，投資者現在要求 100 個基點的折現息差。每季票息 = (4.0% + 0.8%) ÷ 4 × 100 = 1.20，每季折現率 = (4.0% + 1.0%) ÷ 4 = 1.25%，共 12 期。價格 = 1.20 × 年金因子 + 100 ÷ 1.0125<sup>12</sup> = 99.45。如果折現息差回落至 80 個基點，價格回到 100。`,
              `A three-year FRN pays quarterly, with the reference rate at 4% and a quoted margin of 80 bp. The issuer's credit has weakened and investors now require a discount margin of 100 bp. Quarterly coupon = (4.0% + 0.8%) ÷ 4 × 100 = 1.20; quarterly discount rate = (4.0% + 1.0%) ÷ 4 = 1.25%, over 12 periods. Price = 1.20 × annuity factor + 100 ÷ 1.0125<sup>12</sup> = 99.45. If the discount margin falls back to 80 bp, the price returns to 100.`],
        ['w', 'frn', {}],
        ['p', `因為票息會跟隨參考利率重設，浮息票據的價格在每個重設日都會回到接近面值的水平，所以利率風險很低。但信用風險仍在：折現息差上升，價格就下跌，而且餘下年期越長，跌幅越大。浮息票據的利率存續期很短，息差存續期卻接近餘下年期，這點會在曲線和實證風險量度一課再討論。`,
              `Because the coupon resets with the reference rate, the price returns close to par on every reset date, so interest rate risk is low. Credit risk remains: when the discount margin rises the price falls, and the more years left, the bigger the fall. An FRN has a very short interest rate duration but a spread duration close to its remaining maturity, a point taken up again in the lesson on curve-based and empirical risk measures.`],
        ['ca', `加元浮息票據多以 CORRA 複利計算票息，並設有幾個營業日的觀察期偏移（observation shift），令付款金額在付息日前幾天就能確定，方便交收和現金管理。`,
               `Canadian-dollar FRNs mostly compound CORRA to set the coupon, with an observation shift of a few business days so the payment amount is known a few days before the payment date, easing settlement and cash management.`],
        ['key', `浮息票據的票息 = 參考利率 + 報價息差；投資者現時要求的息差是折現息差。報價息差高於折現息差時以溢價交易，低於時以折讓交易，相等時以面值交易。浮息票據的利率風險低，但信用息差風險與定息債券相若。`,
                `An FRN's coupon = reference rate + quoted margin; the margin investors now require is the discount margin. A quoted margin above the discount margin means a premium, below it a discount, equal means par. FRNs carry little interest rate risk but credit spread risk similar to fixed-rate bonds.`]
      ]
    },
    {
      id: 'l2',
      title: [`貨幣市場工具的孳息率`, `Money market yields`],
      blocks: [
        ['p', `貨幣市場工具是年期一年或以下的債務工具，例如國庫券、商業票據、存款證和回購。它們的孳息率與債券孳息率有三點不同：以單利報年利率，不計複利；有些以貼現率（discount rate）報價，有些以附加利率（add-on rate）報價；一年可能以 360 日或 365 日計算。`,
              `Money market instruments are debt with a year or less to maturity, such as treasury bills, commercial paper, certificates of deposit and repos. Their yields differ from bond yields in three ways: they are simple annual rates without compounding; some are quoted on a discount basis and others on an add-on basis; and the year may count 360 or 365 days.`],
        ['tbl', {
          head: [[`報價基礎`, `Basis`], [`價格`, `Price`], [`利率`, `Rate`], [`例子`, `Examples`]],
          rows: [
            [[`貼現率`, `Discount rate`], 'PV = FV × (1 − Days ÷ Year × DR)', 'DR = (Year ÷ Days) × (FV − PV) ÷ FV', [`美國國庫券、部分商業票據`, `US treasury bills, some commercial paper`]],
            [[`附加利率`, `Add-on rate`], 'PV = FV ÷ (1 + Days ÷ Year × AOR)', 'AOR = (Year ÷ Days) × (FV − PV) ÷ PV', [`存款證、回購、加拿大國庫券`, `CDs, repos, Canadian treasury bills`]]
          ]
        }],
        ['p', `貼現率以到期面值而非實際投入的價格為分母，而且常以 360 日計，所以低估了投資者的實際回報。要公平比較，通常把各種報價換算為債券等值孳息率（bond equivalent yield）：以 365 日計的附加利率。`,
              `A discount rate divides by the face value repaid rather than the price actually paid, and often uses a 360-day year, so it understates the investor's actual return. For a fair comparison, quotes are usually converted to a bond equivalent yield: an add-on rate on a 365-day year.`],
        ['ex', `例子：90 日國庫券`, `Example: a 90-day treasury bill`,
              `一張 90 日國庫券，面值 100，以 360 日計的貼現率 4%。價格 = 100 × (1 − 90 ÷ 360 × 0.04) = 99.00。以 360 日計的附加利率 = (360 ÷ 90) × (100 − 99) ÷ 99 = 4.04%；債券等值孳息率 = (365 ÷ 90) × 1 ÷ 99 = 4.10%。同一張國庫券，報價由 4.00% 到 4.10% 不等，只是基礎不同。`,
              `A 90-day treasury bill has a face value of 100 and a 4% discount rate on a 360-day year. Price = 100 × (1 − 90 ÷ 360 × 0.04) = 99.00. The add-on rate on 360 days = (360 ÷ 90) × (100 − 99) ÷ 99 = 4.04%; the bond equivalent yield = (365 ÷ 90) × 1 ÷ 99 = 4.10%. The same bill can be quoted anywhere from 4.00% to 4.10%; only the basis differs.`],
        ['w', 'mmy', {}],
        ['ex', `例子：比較三種 180 日工具`, `Example: comparing three 180-day instruments`,
              `商業票據：以 360 日計的附加利率 4.25%，換算為 365 日是 4.25% × 365 ÷ 360 = 4.31%。存款證：以 365 日計的附加利率 4.30%，毋須換算。國庫券：以 360 日計的貼現率 4.10%，價格 = 100 × (1 − 180 ÷ 360 × 0.041) = 97.95，債券等值孳息率 = (365 ÷ 180) × 2.05 ÷ 97.95 = 4.24%。按相同基礎，商業票據的孳息率最高；國庫券的報價看似最低，換算後與另外兩者相差不遠。`,
              `Commercial paper: an add-on rate of 4.25% on 360 days, or 4.25% × 365 ÷ 360 = 4.31% on 365. CD: an add-on rate of 4.30% on 365 days, needing no conversion. Treasury bill: a 4.10% discount rate on 360 days, so price = 100 × (1 − 180 ÷ 360 × 0.041) = 97.95 and the bond equivalent yield = (365 ÷ 180) × 2.05 ÷ 97.95 = 4.24%. On the same basis the commercial paper yields most, and the bill, whose quote looked lowest, is not far behind.`],
        ['p', `貨幣市場的年利率亦有「周期性」：一個 90 日利率的周期性是 365 ÷ 90 ≈ 4.06，即一年約可滾存 4.06 次。要與每半年付息的債券比較，可以換算：(1 + 4.10% × 90 ÷ 365)<sup>365/90</sup> = (1 + y ÷ 2)²，得出 y ≈ 4.12%，即半年複利基礎上的孳息率。`,
              `Money market rates also have a periodicity: a 90-day rate has a periodicity of 365 ÷ 90 ≈ 4.06, as it could roll over about 4.06 times a year. To compare with a semi-annual bond, convert: (1 + 4.10% × 90 ÷ 365)<sup>365/90</sup> = (1 + y ÷ 2)², giving y ≈ 4.12% on a semi-annual bond basis.`],
        ['ca', `加拿大國庫券和大部分加元貨幣市場工具以附加基礎的孳息率報價，一年以 365 日計：價格 = 100 ÷ (1 + 孳息率 × 日數 ÷ 365)。與以 360 日貼現率報價的美國國庫券比較時，要先換算到相同基礎。`,
               `Canadian treasury bills and most Canadian-dollar money market instruments are quoted as add-on yields on a 365-day year: price = 100 ÷ (1 + yield × days ÷ 365). To compare with US bills quoted as 360-day discount rates, convert to the same basis first.`],
        ['key', `貨幣市場工具以單利報價：貼現率以面值為分母，附加利率以價格為分母，一年可以是 360 或 365 日。比較時換算為債券等值孳息率（365 日附加利率）；與債券比較時再按周期性換算複利頻率。`,
                `Money market instruments are quoted as simple rates: a discount rate divides by face value, an add-on rate by price, and the year may be 360 or 365 days. Compare them as bond equivalent yields (365-day add-on rates), and convert compounding frequency by periodicity to compare with bonds.`]
      ]
    }
  ],
  quiz: [
    [`浮息票據的報價息差高於折現息差。在重設日，它以甚麼價格交易？`, `An FRN's quoted margin is above its discount margin. How does it trade on a reset date?`,
      [[`高於面值`, `Above par`], [`等於面值`, `At par`], [`低於面值`, `Below par`]], 0,
      `票息比投資者要求的高，所以有溢價。`, `It pays more than investors require, so it trades at a premium.`],
    [`發行人信用轉差，投資者要求的折現息差上升。浮息票據的價格會怎樣？`, `The issuer's credit weakens and the required discount margin rises. What happens to the FRN's price?`,
      [[`上升`, `It rises`], [`下跌`, `It falls`], [`不變，因為票息會重設`, `It stays put as coupons reset`]], 1,
      `報價息差固定，不會隨信用轉差而上調。`, `The quoted margin is fixed and does not rise with weaker credit.`],
    [`浮息票據的利率風險為甚麼較低？`, `Why is an FRN's interest rate risk low?`,
      [[`它沒有信用風險`, `It carries no credit risk`], [`票息定期按市場利率重設`, `Its coupon resets to market rates`], [`它不會到期`, `It never matures`]], 1,
      `每個重設日價格都會回到接近面值。`, `Its price returns close to par on each reset date.`],
    [`一張 180 日國庫券，面值 100，以 360 日計的貼現率 5%。價格是多少？`, `A 180-day bill has a face value of 100 and a 5% discount rate on 360 days. What is its price?`,
      [[`95.00`, `95.00`], [`102.50`, `102.50`], [`97.50`, `97.50`]], 2,
      `100 × (1 − 180 ÷ 360 × 0.05) = 97.50。`, `100 × (1 − 180 ÷ 360 × 0.05) = 97.50.`],
    [`一張本金 100,000、90 日的存款證，以 360 日計的附加利率 4%。到期收到多少？`, `A 90-day CD has principal of 100,000 and a 4% add-on rate on 360 days. What is paid at maturity?`,
      [[`101,000`, `101,000`], [`100,000`, `100,000`], [`104,000`, `104,000`]], 0,
      `利息 = 100,000 × 4% × 90 ÷ 360 = 1,000。`, `Interest = 100,000 × 4% × 90 ÷ 360 = 1,000.`],
    [`以 360 日計的貼現率為甚麼會低估投資者的回報？`, `Why does a 360-day discount rate understate the investor's return?`,
      [[`它已經把一年內的複利計算在內`, `It already includes compounding`], [`它把一年當作 365 日計算`, `It treats the year as 365 days`], [`分母用面值，一年只計 360 日`, `It uses face value and a 360-day year`]], 2,
      `投資者實際投入的是較低的價格，而一年其實有 365 日。`, `The investor pays the lower price, and a year has 365 days.`],
    [`在貨幣市場，債券等值孳息率是指甚麼？`, `In the money market, what is the bond equivalent yield?`,
      [[`以 365 日計的附加利率`, `An add-on rate on a 365-day year`], [`以 360 日計的貼現率`, `A discount rate on a 360-day year`], [`每半年複利的到期孳息率`, `A yield to maturity compounded semi-annually`]], 0,
      `把不同報價換算到這個基礎，才能公平比較。`, `Converting quotes to this basis makes them comparable.`],
    [`加拿大國庫券通常以甚麼方式報價？`, `How are Canadian treasury bills usually quoted?`,
      [[`以 360 日計的貼現率`, `A discount rate on a 360-day basis`], [`以 365 日計的附加孳息率`, `A yield on a 365-day add-on basis`], [`以面值的百分比`, `A percentage of face value`]], 1,
      `價格 = 100 ÷ (1 + 孳息率 × 日數 ÷ 365)。`, `Price = 100 ÷ (1 + yield × days ÷ 365).`]
  ],
  terms: [
    [`市場參考利率`, `Market reference rate (MRR)`, `浮息工具票息所跟隨的參考利率，例如 SOFR 或 CORRA。`, `The rate an FRN's coupon follows, such as SOFR or CORRA.`],
    [`折現息差`, `Discount margin`, `投資者現時對浮息票據要求的參考利率以上息差。`, `The spread over the reference rate investors now require on an FRN.`],
    [`後置複利`, `Compounded in arrears`, `把該期每日隔夜利率複利計算、期末才知道票息的方法。`, `Compounding daily overnight rates so the coupon is known only at period end.`],
    [`重設日`, `Reset date`, `浮息票據按參考利率重新釐定票息的日期。`, `The date an FRN's coupon is re-fixed to the reference rate.`],
    [`貨幣市場工具`, `Money market instrument`, `年期一年或以下的債務工具。`, `A debt instrument with a year or less to maturity.`],
    [`貼現率`, `Discount rate (basis)`, `以面值為分母計算的貨幣市場利率。`, `A money market rate computed on face value.`],
    [`附加利率`, `Add-on rate`, `以價格為分母計算、利息加在本金上的貨幣市場利率。`, `A money market rate computed on price, with interest added to principal.`],
    [`債券等值孳息率`, `Bond equivalent yield`, `以 365 日計的附加利率。`, `An add-on rate on a 365-day year.`]
  ]
});
