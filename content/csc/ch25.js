/* CSC · Section 8 · Chapter 25 — Fee-based accounts (original content) */
IF.addModule({
  id: 'ch25',
  intro: [
    `越來越多加拿大投資者不再按每宗交易付佣金，而是按資產每年支付一筆費用。本章介紹收費制戶口和受管理戶口的種類，比較它們與佣金制戶口的好處和缺點，並說明監管機構對這類戶口的要求，包括適合性、利益衝突和費用報告。`,
    `More and more Canadian investors pay an annual fee on their assets instead of a commission on each trade. This chapter covers the types of fee-based and managed accounts, weighs their pros and cons against commission accounts, and explains what regulators require of them, including suitability, conflicts of interest and cost reporting.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`收費制和受管理戶口的種類`, `Types of fee-based and managed accounts`],
      blocks: [
        ['tbl', {
          head: [[`戶口種類`, `Account type`], [`誰作投資決定`, `Who decides`], [`特點`, `Features`]],
          rows: [
            [[`收費制顧問戶口（非全權委託）`, `Fee-based advisory (non-discretionary)`], [`顧問建議，客戶批准每宗交易`, `The advisor recommends; the client approves each trade`], [`按資產收取年費，通常不另收交易佣金`, `An annual fee on assets, usually with no per-trade commissions`]],
            [[`全權委託受管理戶口`, `Discretionary managed account`], [`投資組合經理按投資政策直接決定`, `A portfolio manager decides within the investment policy`], [`經理要註冊為投資組合經理，客戶要簽署全權委託協議`, `The manager must be registered as a portfolio manager, and the client signs a discretionary agreement`]],
            [[`互惠基金組合方案（基金包裝戶口）`, `Mutual fund wrap / portfolio program`], [`公司預先設計的基金組合`, `A pre-built mix of funds chosen by the firm`], [`按風險狀況配置，定期自動重新平衡`, `Allocated by risk profile and rebalanced automatically`]],
            [[`獨立管理戶口（SMA）`, `Separately managed account (SMA)`], [`外聘的機構投資經理`, `An outside institutional manager`], [`客戶直接擁有證券，可以按客戶要求作調整`, `The client owns the securities directly, with some customization`]],
            [[`統一管理戶口（UMA）`, `Unified managed account (UMA)`], [`多位經理，在同一戶口內`, `Several managers within one account`], [`把股票、基金和 ETF 集中在一個戶口和一份報告內`, `Combines stocks, funds and ETFs in one account and one report`]],
            [[`網上投資顧問（robo-advisor）`, `Online adviser (robo-advisor)`], [`以網上問卷和模型組合管理`, `Online questionnaire and model portfolios`], [`一般以 ETF 建立組合，費用較低，屬註冊的投資組合經理`, `Usually ETF-based, with lower fees, operating as registered portfolio managers`]]
          ]
        }],
        ['p', `收費制戶口的年費一般按資產規模分級，例如首 50 萬元 1.5%、其後較低；費用通常每季從戶口扣除。在非登記戶口，屬於投資顧問服務的費用一般可以扣稅，但 RRSP 或 TFSA 內的費用不可扣稅。如果戶口持有互惠基金，應使用不含持續佣金的 F 系列，以免客戶付兩次顧問費用。`,
              `Fee-based accounts usually charge tiered fees by asset size, such as 1.5% on the first $500,000 and less above that, typically deducted quarterly. In non-registered accounts, fees for investment counsel are generally tax-deductible, but fees inside an RRSP or TFSA are not. Mutual funds held in such accounts should be Series F without trailing commissions, so clients do not pay for advice twice.`],
        ['w', 'feeacct', { title: [`收費制還是佣金制？`, `Fee-based or commission?`], assets: 400000, fee: 1.25, trades: 12, comm: 250 }],
        ['ca', `在 CIRO 的規則下，全權委託戶口要由合資格的投資組合經理管理，並要有書面的投資政策和定期的檢討。顧問如果只是客戶批准後才執行交易，就不屬全權委託；顧問在未經客戶批准下替客戶交易，即使出於好意，也是嚴重的違規。`,
               `Under CIRO rules, discretionary accounts must be run by qualified portfolio managers with a written investment policy and regular reviews. An advisor who trades only after the client approves is not exercising discretion; trading without the client's approval, even with good intentions, is a serious breach.`]
      ]
    },
    {
      id: 'l2',
      title: [`好處、缺點和監管`, `Benefits, drawbacks and regulation`],
      blocks: [
        ['tbl', {
          head: [``, [`好處`, `Benefits`], [`缺點`, `Drawbacks`]],
          rows: [
            [[`客戶`, `For clients`], [`費用透明、可預計；顧問的收入與資產增長掛鈎，利益較一致；可以接觸機構投資經理；定期重新平衡和綜合報告`, `Clear, predictable fees; the advisor's pay rises with the assets, aligning interests; access to institutional managers; regular rebalancing and consolidated reporting`], [`交易少的客戶可能付出更多；費用可能與基金的 MER 疊加；一般有最低資產要求`, `Clients who trade little may pay more; fees can stack on fund MERs; minimum asset levels usually apply`]],
            [[`顧問和公司`, `For advisors and firms`], [`收入穩定、可預計，可以專注於建議和規劃，而不是推動交易`, `Steady, predictable revenue and more focus on advice and planning rather than on generating trades`], [`要持續提供足夠的服務來支持年費；適合性和利益衝突的監管較多`, `Must keep delivering enough service to justify the fee; more scrutiny of suitability and conflicts`]]
          ]
        }],
        ['h3', `監管要求`, `Regulatory requirements`],
        ['ul', [`<b>適合性</b>：把客戶轉到收費制戶口前，要評估這種收費方式是否符合客戶的最佳利益。很少交易、只是長期持有的客戶，付出遠高於佣金制的費用，稱為「<b>反向頻繁交易</b>」（reverse churning），是監管機構關注的問題。`,
                `<b>利益衝突</b>：在客戶為本改革（Client Focused Reforms）下，公司要識別重大的利益衝突，以客戶的最佳利益處理，並向客戶披露。`,
                `<b>收費和表現報告</b>：客戶每年收到收費及報酬報告和投資表現報告（CRM2 的要求），以金額列出直接付給公司的費用和個人回報率。`,
                `<b>總成本報告</b>：自 2026 年 1 月 1 日起，年度報告亦要以金額列出客戶持有的投資基金的持續成本，第一份全年報告在 2027 年初寄出。`],
               [`<b>Suitability</b>: before moving a client to a fee-based account, the firm must judge whether that pricing is in the client's best interest. Charging buy-and-hold clients who rarely trade far more than commissions would cost is called <b>reverse churning</b> and draws regulatory attention.`,
                `<b>Conflicts of interest</b>: under the Client Focused Reforms, firms must identify material conflicts, address them in the client's best interest and disclose them.`,
                `<b>Cost and performance reporting</b>: clients receive annual charges and compensation and investment performance reports (CRM2), showing in dollars the fees paid directly to the firm and their personal rate of return.`,
                `<b>Total Cost Reporting</b>: since January 1, 2026, the annual report must also show in dollars the ongoing costs of investment funds the client holds; the first full-year reports go out in early 2027.`]],
        ['w', 'steps', {
          scenario: [`一位 62 歲的客戶有 30 萬元，持有四隻低成本的指數 ETF，過去三年平均每年只交易兩次，每次佣金約 10 元。分行建議把他轉到年費 1.5% 的收費制戶口。`,
                     `A 62-year-old client has $300,000 in four low-cost index ETFs and has traded about twice a year for three years, paying about $10 a trade. The branch suggests moving him to a fee-based account charging 1.5% a year.`],
          steps: [
            { title: [`成本比較`, `Comparing costs`], q: [`轉戶後他每年要付多少費用，與現在比較如何？`, `What would he pay a year after the switch, compared with now?`], opts: [
              { t: [`約 4,500 元，而現在大約只需 20 元佣金`, `About $4,500, against roughly $20 in commissions now`], ok: true, fb: [`對。30 萬元 × 1.5% = 4,500 元，比他現時的交易成本高出很多倍。`, `Right. $300,000 × 1.5% = $4,500, many times his current trading cost.`] },
              { t: [`大約一樣，因為收費制不收佣金`, `About the same, since fee-based accounts have no commissions`], ok: false, fb: [`收費制雖然不收佣金，但年費按資產計算，對交易少的客戶反而貴得多。`, `There are no commissions, but the asset-based fee is far costlier for someone who rarely trades.`] },
              { t: [`較便宜，因為年費可以全數扣稅`, `Cheaper, because the fee is fully deductible`], ok: false, fb: [`只有非登記戶口的部分費用可以扣稅，而且扣稅只能減少部分成本。`, `Only some fees in non-registered accounts are deductible, and a deduction offsets only part of the cost.`] }
            ] },
            { title: [`適合性`, `Suitability`], q: [`顧問應該怎樣處理？`, `What should the advisor do?`], opts: [
              { t: [`照分行建議轉戶，因為收費制一定較好`, `Switch him, since fee-based is always better`], ok: false, fb: [`沒有一種收費方式一定較好，要看客戶的需要和服務。`, `No pricing model is always better; it depends on the client's needs and the service.`] },
              { t: [`評估他是否需要收費制提供的額外服務（例如全面規劃和重新平衡），如果不需要，維持現有的戶口並記錄理由`, `Assess whether he needs the extra services, such as full planning and rebalancing; if not, keep his current account and document why`], ok: true, fb: [`對。轉戶要以客戶的最佳利益為先；如果額外服務對他價值不大，收費制可能構成反向頻繁交易。`, `Right. A switch must put his interest first; if the extra services add little, a fee-based account could amount to reverse churning.`] },
              { t: [`轉戶，但不告訴客戶費用的金額`, `Switch him without telling him the dollar cost`], ok: false, fb: [`費用必須清楚披露，CRM2 和總成本報告亦會以金額列出。`, `Fees must be clearly disclosed, and CRM2 and Total Cost Reporting show them in dollars.`] }
            ] }
          ],
          end: [`收費制戶口適合需要持續建議、規劃和管理的客戶；對交易很少的客戶，佣金制或低成本的方案可能更符合他們的利益。`, `Fee-based accounts suit clients who want ongoing advice, planning and management; for clients who rarely trade, commission or low-cost options may serve them better.`]
        }]
      ]
    }
  ],
  quiz: [
    [`以下哪一種戶口由投資組合經理直接作投資決定，毋須客戶逐宗批准？`, `In which account does a portfolio manager make investment decisions without the client approving each trade?`,
      [[`非全權委託收費制戶口`, `A non-discretionary fee-based account`], [`全權委託受管理戶口`, `A discretionary managed account`], [`只提供執行服務的折扣經紀戶口`, `An order-execution-only account`], [`佣金制顧問戶口`, `A commission-based advisory account`]], 1,
      `全權委託戶口由註冊的投資組合經理按投資政策決定交易；其他戶口的交易都要客戶自己決定或批准。`,
      `In a discretionary account a registered portfolio manager trades within the investment policy; in the others the client decides or approves.`],
    [`獨立管理戶口（SMA）的特點是：`, `A separately managed account (SMA) is characterized by:`,
      [[`客戶持有基金單位，不直接擁有證券`, `The client holding fund units, not securities`], [`外聘經理管理，客戶直接擁有證券`, `An outside manager, with securities in the client's name`], [`按規定只可以持有現金和國庫券`, `Being limited to cash and Treasury bills`], [`完全不收取任何管理費用`, `Charging no management fees of any kind`]], 1,
      `SMA 由外聘的機構投資經理管理，證券直接在客戶戶口內，可以作一定程度的度身調整。`,
      `An SMA is run by an outside institutional manager with securities held directly in the client's account, allowing some customization.`],
    [`一位客戶的收費制戶口有 50 萬元資產，年費 1.2%。他每年的費用是：`, `A client has $500,000 in a fee-based account charging 1.2% a year. His annual fee is:`,
      [[`1,200 元`, `$1,200`], [`5,000 元`, `$5,000`], [`6,000 元`, `$6,000`], [`12,000 元`, `$12,000`]], 2,
      `年費 = 500,000 × 1.2% = 6,000 元。`,
      `Annual fee = 500,000 × 1.2% = $6,000.`],
    [`「反向頻繁交易」（reverse churning）是指：`, `"Reverse churning" refers to:`,
      [[`顧問為賺取佣金而替客戶過度交易`, `An advisor over-trading a client to earn commissions`], [`讓很少交易的客戶付出過高的年費`, `Charging rarely trading clients a high annual fee`], [`客戶自己在網上頻繁地買賣股票`, `A client trading shares often online on his own`], [`基金經理每年頻繁地轉換持股`, `A fund manager turning over holdings often each year`]], 1,
      `反向頻繁交易是收費制戶口的問題：客戶很少交易，卻要按資產付出遠高於佣金的費用。過度交易賺佣金則是一般的頻繁交易（churning）。`,
      `Reverse churning is the fee-based problem: clients who rarely trade pay asset-based fees far above what commissions would cost. Over-trading for commissions is ordinary churning.`],
    [`收費制戶口持有互惠基金時，一般應使用哪一個系列？`, `When a fee-based account holds mutual funds, which series should it generally use?`,
      [[`A 系列（含持續佣金）`, `Series A, with trailers`], [`F 系列（不含持續佣金）`, `Series F, without trailers`], [`DSC 系列`, `A DSC series`], [`任何系列都一樣`, `Any series, it makes no difference`]], 1,
      `收費制戶口已收取顧問費，使用不含持續佣金的 F 系列可以避免客戶重複付費；DSC 已被禁止。`,
      `The account fee already pays for advice, so Series F without trailers avoids double-charging; DSCs are banned.`],
    [`以下哪一項是收費制戶口對客戶的好處？`, `Which is a benefit of fee-based accounts for clients?`,
      [[`交易次數越少，年費就越低`, `The fewer the trades, the lower the annual fee`], [`顧問收入隨資產增長，利益較一致`, `Advisor pay grows with client assets`], [`完全不受適合性規則約束`, `Suitability rules no longer apply to it`], [`保證每年都跑贏相關的基準`, `It is guaranteed to beat its benchmark`]], 1,
      `年費按資產計算，資產增長顧問的收入才增加，利益較一致；但年費與交易次數無關，適合性規則亦照常適用。`,
      `Asset-based fees grow only as assets grow, aligning interests; but the fee does not fall with fewer trades, and suitability rules still apply.`],
    [`自 2026 年 1 月 1 日起，「總成本報告」要求年度報告額外列出甚麼？`, `Since January 1, 2026, what must annual reports add under Total Cost Reporting?`,
      [[`所持基金的持續成本（以金額表示）`, `Ongoing fund costs, shown in dollars`], [`負責顧問的個人年薪和花紅`, `The advisor's own salary and bonus`], [`公司在該年度的整體利潤`, `The firm's overall profit for the year`], [`戶口在下一年的預期回報`, `The account's expected return next year`]], 0,
      `總成本報告要求以金額列出客戶持有的投資基金的持續成本，例如 MER 和 TER，讓客戶看到全部費用。`,
      `Total Cost Reporting requires showing, in dollars, the ongoing costs such as MERs and TERs of funds the client holds, so clients see all their costs.`]
  ],
  terms: [
    [`收費制戶口`, `Fee-based account`, `按資產收取年費、一般不另收交易佣金的戶口。`, `An account charging an annual fee on assets, usually without per-trade commissions.`],
    [`全權委託戶口`, `Discretionary account`, `由投資組合經理毋須客戶逐宗批准而作投資決定的戶口。`, `An account where a portfolio manager trades without approval for each trade.`],
    [`包裝戶口`, `Wrap account`, `把投資管理、交易和報告等服務包在一筆年費內的戶口。`, `An account bundling management, trading and reporting for one annual fee.`],
    [`獨立管理戶口`, `Separately managed account (SMA)`, `由外聘經理管理、客戶直接擁有證券的受管理戶口。`, `A managed account run by an outside manager, with the client owning the securities.`],
    [`統一管理戶口`, `Unified managed account (UMA)`, `把多位經理和多種產品集中在一個戶口的方案。`, `One account combining several managers and products.`],
    [`網上投資顧問`, `Robo-advisor`, `以網上問卷和模型組合提供投資管理的註冊投資組合經理。`, `A registered portfolio manager offering management through online tools and model portfolios.`],
    [`反向頻繁交易`, `Reverse churning`, `把很少交易的客戶放在收費制戶口，令其付出過高費用。`, `Placing rarely trading clients in fee-based accounts, so they overpay.`],
    [`客戶為本改革`, `Client Focused Reforms`, `加強適合性、認識你的客戶和利益衝突要求的監管改革。`, `Reforms strengthening suitability, KYC, KYP and conflict-of-interest rules.`],
    [`收費及報酬報告`, `Charges and compensation report`, `每年以金額列出客戶付給公司的費用和公司收到的報酬的報告。`, `An annual report showing in dollars what clients paid and what the firm received.`],
    [`總成本報告`, `Total Cost Reporting`, `自 2026 年起要求列出投資基金持續成本的報告規定。`, `Rules from 2026 requiring reports to show investment funds' ongoing costs.`]
  ]
});
