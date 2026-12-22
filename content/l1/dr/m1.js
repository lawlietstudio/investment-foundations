/* CFA Level I · Derivatives · LM1 — Derivative Instrument and Derivative Market Features (original content) */
IF.addModule({
  id: 'dr1',
  intro: [
    `衍生工具的價值來自另一樣東西的表現：一隻股票、一個指數、一個利率、一種貨幣或商品，甚至一家公司會否違約。本單元說明衍生工具的定義和基本特點，再比較場外市場和交易所市場在標準化、對手方風險、透明度和監管上的分別。`,
    `A derivative's value comes from the performance of something else: a share, an index, an interest rate, a currency or commodity, or even whether a company defaults. This module explains what a derivative is and its basic features, then compares over-the-counter and exchange-traded markets on standardisation, counterparty risk, transparency and regulation.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`甚麼是衍生工具`, `What a derivative is`],
      blocks: [
        ['p', `衍生工具（derivative）是兩個對手方之間的合約，其價值取決於標的（underlying）的表現。標的可以是資產（股票、債券、商品、貨幣），也可以是利率、指數，或者違約、天氣等事件。衍生工具讓一方把某種風險轉移給另一方，而毋須買賣標的資產本身。`,
              `A derivative is a contract between two counterparties whose value depends on the performance of an underlying. The underlying may be an asset (shares, bonds, commodities, currencies) or a rate, an index, or an event such as a default or the weather. Derivatives let one party pass a risk to another without either buying or selling the underlying itself.`],
        ['tbl', {
          head: [[`基本條款`, `Basic term`], [`說明`, `What it covers`]],
          rows: [
            [[`標的`, `Underlying`], [`衍生工具價值所依據的資產、利率、指數或事件`, `The asset, rate, index or event the derivative's value depends on`]],
            [[`合約規模`, `Size`], [`名義本金或合約單位，例如每張期貨代表多少單位標的`, `Notional amount or contract unit, such as how much underlying one futures contract covers`]],
            [[`價格`, `Price`], [`遠期價格、期貨價格或期權的行使價`, `The forward or futures price, or an option's exercise price`]],
            [[`到期日`, `Expiration`], [`合約結束、最後結算的日期`, `When the contract ends and is finally settled`]],
            [[`結算方式`, `Settlement`], [`實物交收（交付標的）或現金結算（只支付差額）`, `Physical delivery of the underlying, or cash settlement of the difference`]]
          ]
        }],
        ['ul', [`<b>股票</b>：個別股票和股票指數，例如股票期權和指數期貨。`,
                `<b>固定收益和利率</b>：債券和參考利率，例如政府債券期貨、利率掉期。`,
                `<b>貨幣</b>：外匯遠期、貨幣期貨和貨幣掉期。`,
                `<b>商品</b>：農產品、能源和金屬。`,
                `<b>信用</b>：參考實體會否違約，例如信用違約掉期。`,
                `<b>其他</b>：通脹、天氣、波動率指數和加密資產等。`],
               [`<b>Equities</b>: single shares and indexes, as in equity options and index futures.`,
                `<b>Fixed income and interest rates</b>: bonds and reference rates, as in government bond futures and interest rate swaps.`,
                `<b>Currencies</b>: FX forwards, currency futures and currency swaps.`,
                `<b>Commodities</b>: agricultural products, energy and metals.`,
                `<b>Credit</b>: whether a reference entity defaults, as in credit default swaps.`,
                `<b>Others</b>: inflation, weather, volatility indexes, crypto assets and more.`]],
        ['p', `衍生工具有兩個重要特點。第一是槓桿：只需支付少量期權金或保證金，就可以承擔很大名義金額的風險，盈虧相對投入的資金會被放大。第二是零和：不計交易成本，一方的收益就是另一方的損失。衍生工具本身不創造財富，而是重新分配風險。`,
              `Derivatives have two important features. One is leverage: a small premium or margin buys exposure to a large notional amount, so gains and losses are magnified relative to the money put in. The other is that they are zero-sum: before costs, one side's gain is the other's loss. Derivatives create no wealth themselves; they reallocate risk.`],
        ['ex', `例子：以期貨取得股票指數的風險`, `Example: equity index exposure through futures`,
              `一個基金經理預計一星期後收到一筆現金，想立即取得股票市場的風險。他不用先借錢買入一籃子股票，而是買入股票指數期貨，只需存入合約價值的一小部分作保證金。指數上升，期貨的盈利大致等於持有同等金額股票的升幅；指數下跌，損失亦同樣放大。`,
              `A fund manager expects cash in a week and wants equity market exposure now. Rather than borrowing to buy a basket of shares, the manager buys equity index futures, posting only a small fraction of the contract value as margin. If the index rises, the futures gain about what an equal amount of shares would; if it falls, the loss is magnified just the same.`],
        ['key', `衍生工具是價值取決於標的表現的合約，標的可以是資產、利率、指數或事件。基本條款包括標的、合約規模、價格、到期日和結算方式。衍生工具有槓桿，而且在對手方之間是零和的。`,
                `A derivative is a contract whose value depends on an underlying asset, rate, index or event. Its basic terms are the underlying, size, price, expiration and settlement method. Derivatives carry leverage and are zero-sum between counterparties.`]
      ]
    },
    {
      id: 'l2',
      title: [`場外市場和交易所市場`, `Over-the-counter and exchange-traded markets`],
      blocks: [
        ['tbl', {
          head: [[`方面`, `Aspect`], [`交易所買賣`, `Exchange-traded`], [`場外交易（OTC）`, `Over the counter (OTC)`]],
          rows: [
            [[`合約條款`, `Contract terms`], [`標準化：規模、到期日和行使價由交易所訂定`, `Standardised: size, expiry and strikes set by the exchange`], [`度身訂造：雙方自行議定`, `Customised: agreed between the parties`]],
            [[`對手方風險`, `Counterparty risk`], [`結算所成為每宗交易的對手方，以保證金控制風險`, `A clearing house becomes the counterparty to every trade and manages risk with margin`], [`雙方直接承擔對方的信用風險，以抵押品減低`, `Each side bears the other's credit risk, reduced by collateral`]],
            [[`透明度`, `Transparency`], [`價格和成交量公開`, `Prices and volumes are public`], [`較低，但交易現在要向交易資料儲存庫報告`, `Lower, though trades must now be reported to trade repositories`]],
            [[`流動性`, `Liquidity`], [`標準合約的流動性高`, `High for standard contracts`], [`視乎合約，度身訂造的可能很難平倉`, `Varies; bespoke contracts can be hard to unwind`]],
            [[`主要參與者`, `Main participants`], [`各類投資者，包括散戶`, `All kinds of investors, retail included`], [`交易商（大型銀行）與企業、基金等終端用戶`, `Dealers (large banks) and end users such as companies and funds`]]
          ]
        }],
        ['p', `交易所市場的核心是中央對手方結算所（central counterparty，CCP）。交易成交後，結算所以「更替」（novation）的方式成為每個買方的賣方和每個賣方的買方，交易雙方不再直接承擔對方的信用風險。結算所要求參與者存入初始保證金，並每日按市價結算盈虧，再以會員供款的違約基金作後盾。`,
              `The heart of an exchange market is the central counterparty (CCP) clearing house. Once a trade is done, the clearing house steps in by novation to become the seller to every buyer and the buyer to every seller, so the two sides no longer bear each other's credit risk. It requires initial margin, settles gains and losses daily at market prices, and is backed by a default fund contributed by its members.`],
        ['p', `場外市場規模龐大，利率掉期是其中最大的一類。2008 年金融危機暴露了場外衍生工具的對手方風險和透明度問題，二十國集團其後推動改革：標準化的場外衍生工具要經中央對手方結算，所有交易要向交易資料儲存庫報告，未經中央結算的交易要交付初始和變動保證金，銀行亦要為這些風險持有更多資本。`,
              `The OTC market is huge, with interest rate swaps its largest part. The 2008 financial crisis exposed OTC counterparty risk and opacity, and the G20 pushed reforms: standardised OTC derivatives must be cleared through central counterparties, all trades must be reported to trade repositories, uncleared trades require initial and variation margin, and banks must hold more capital against these risks.`],
        ['ca', `蒙特利爾交易所（屬 TMX 集團）是加拿大的衍生工具交易所，主要產品包括加拿大政府債券期貨、CORRA 期貨、股票指數期貨和股票期權，由加拿大衍生工具結算公司（CDCC）擔任結算所。場外衍生工具方面，加拿大各省的證券監管機構要求交易向交易資料儲存庫報告，標準化的利率掉期亦要經中央對手方結算。`,
               `The Montréal Exchange, part of TMX Group, is Canada's derivatives exchange; its main products include Government of Canada bond futures, CORRA futures, equity index futures and equity options, cleared by the Canadian Derivatives Clearing Corporation (CDCC). For OTC derivatives, Canada's provincial securities regulators require trades to be reported to trade repositories, and standardised interest rate swaps must be centrally cleared.`],
        ['dev', `總回報掉期屬於場外衍生工具。雙方通常先簽訂 ISDA 主協議，列明違約、終止和淨額結算等條款，再以信貸支持附件（CSA）規定抵押品的種類、門檻和每日追收保證金的方法。每宗交易要有唯一交易識別碼（UTI）並向交易資料儲存庫報告，簿記系統的交易資料因此要完整、一致。`,
                `A total return swap is an OTC derivative. The parties usually sign an ISDA master agreement setting out default, termination and netting terms, then a credit support annex (CSA) setting the eligible collateral, thresholds and how margin is called each day. Each trade needs a unique transaction identifier (UTI) and must be reported to a trade repository, so the booking system's trade data must be complete and consistent.`],
        ['w', 'sort', {
          title: [`這個特點較符合哪一類市場？`, `Which market does this feature fit better?`],
          cats: [[`交易所買賣`, `Exchange-traded`], [`場外交易`, `Over the counter`]],
          items: [
            { t: [`合約的到期日和規模由雙方議定`, `Expiry and size agreed between the two parties`], c: 1, x: [`場外合約可以度身訂造。`, `OTC contracts can be tailored.`] },
            { t: [`結算所成為每個買方的賣方`, `A clearing house becomes the seller to every buyer`], c: 0, x: [`這是中央對手方的更替。`, `This is novation by a central counterparty.`] },
            { t: [`以 ISDA 主協議和 CSA 管理信用風險`, `Credit risk managed under an ISDA agreement and CSA`], c: 1, x: [`雙邊場外交易的標準文件。`, `The standard documents for bilateral OTC trades.`] },
            { t: [`價格和成交量即時公開`, `Prices and volumes published in real time`], c: 0, x: [`交易所市場透明度較高。`, `Exchange markets are more transparent.`] }
          ]
        }],
        ['key', `交易所衍生工具標準化、由中央對手方結算、透明度和流動性高；場外衍生工具可以度身訂造，但雙方承擔對方的信用風險，透明度較低。金融危機後的改革要求標準化場外衍生工具經中央結算、交易要報告、未經結算的交易要交付保證金。`,
                `Exchange-traded derivatives are standardised, centrally cleared, transparent and liquid; OTC derivatives can be tailored but leave each side exposed to the other's credit and are less transparent. Post-crisis reforms require central clearing of standardised OTC derivatives, trade reporting, and margin on uncleared trades.`]
      ]
    }
  ],
  quiz: [
    [`以下哪一項最能描述衍生工具？`, `Which best describes a derivative?`,
      [[`價值取決於標的表現的合約`, `A contract whose value depends on an underlying`], [`代表公司擁有權的證券`, `A security representing ownership in a company`], [`由政府發行的短期票據`, `A short-term note issued by a government`]], 0,
      `標的可以是資產、利率、指數或事件。`, `The underlying may be an asset, rate, index or event.`],
    [`現金結算的衍生工具在到期時怎樣結算？`, `How is a cash-settled derivative settled at expiry?`,
      [[`交付標的資產`, `By delivering the underlying`], [`只支付價值的差額`, `By paying the difference in value`], [`自動延長一年`, `By rolling over for a year`]], 1,
      `實物交收才需要交付標的。`, `Only physical settlement involves delivery.`],
    [`不計交易成本，衍生工具合約雙方的盈虧有甚麼關係？`, `Ignoring costs, how do the two sides' gains and losses relate?`,
      [[`雙方都可以同時獲得利潤`, `Both sides can make a profit together`], [`一方的收益就是另一方的損失`, `One side's gain is the other's loss`], [`雙方都會同時蒙受虧損`, `Both sides always lose money together`]], 1,
      `衍生工具在對手方之間是零和的。`, `Derivatives are zero-sum between counterparties.`],
    [`衍生工具的槓桿來自甚麼？`, `Where does a derivative's leverage come from?`,
      [[`少量資金可承擔大額名義風險`, `Small outlay, large notional exposure`], [`衍生工具一定會帶來盈利`, `Derivatives always guarantee a profit`], [`衍生工具永遠不會到期`, `Derivatives never reach an expiry date`]], 0,
      `期權金或保證金只是名義金額的一小部分。`, `The premium or margin is a small part of the notional.`],
    [`交易所衍生工具的對手方風險主要由誰管理？`, `Who mainly manages counterparty risk on exchange-traded derivatives?`,
      [[`中央對手方結算所`, `The central counterparty`], [`交易雙方自己`, `The two trading parties`], [`信用評級機構`, `Rating agencies`]], 0,
      `結算所以更替成為每宗交易的對手方，並收取保證金。`, `It becomes every trade's counterparty by novation and collects margin.`],
    [`以下哪一項是場外衍生工具的特點？`, `Which of these is a feature of OTC derivatives?`,
      [[`合約條款可以度身訂造`, `Contract terms can be tailored`], [`合約完全標準化`, `Contracts are fully standardised`], [`價格即時公開`, `Prices are published in real time`]], 0,
      `場外合約由雙方自行議定條款。`, `OTC terms are agreed between the parties.`],
    [`金融危機後，標準化的場外利率掉期一般要怎樣處理？`, `After the financial crisis, what is generally required of standardised OTC interest rate swaps?`,
      [[`經中央對手方結算`, `Central clearing through a CCP`], [`轉到交易所掛牌`, `Listing on an exchange`], [`禁止買賣`, `A ban on trading`]], 0,
      `改革亦要求交易報告和未結算交易的保證金。`, `Reforms also require reporting and margin on uncleared trades.`],
    [`雙邊場外衍生工具通常以哪份文件規定抵押品的安排？`, `Which document usually sets the collateral terms for bilateral OTC derivatives?`,
      [[`公開發行的招股章程`, `A prospectus`], [`債券的信託契約`, `A trust indenture`], [`信貸支持附件（CSA）`, `A credit support annex (CSA)`]], 2,
      `CSA 附屬於 ISDA 主協議。`, `The CSA sits under the ISDA master agreement.`]
  ],
  terms: [
    [`衍生工具`, `Derivative`, `價值取決於標的表現的合約。`, `A contract whose value depends on an underlying's performance.`],
    [`標的`, `Underlying`, `衍生工具價值所依據的資產、利率、指數或事件。`, `The asset, rate, index or event behind a derivative.`],
    [`名義本金`, `Notional amount`, `計算衍生工具付款所依據的金額。`, `The amount on which a derivative's payments are based.`],
    [`實物交收`, `Physical delivery`, `到期時交付標的資產的結算方式。`, `Settling by delivering the underlying.`],
    [`現金結算`, `Cash settlement`, `到期時只支付價值差額的結算方式。`, `Settling by paying the difference in value.`],
    [`場外交易`, `Over the counter (OTC)`, `由雙方直接議定、不經交易所的交易。`, `Trading agreed directly between parties, off exchange.`],
    [`中央對手方`, `Central counterparty (CCP)`, `成為每個買方的賣方和每個賣方的買方的結算所。`, `A clearing house that becomes seller to every buyer and buyer to every seller.`],
    [`更替`, `Novation`, `以結算所取代原有對手方的程序。`, `Replacing the original counterparty with the clearing house.`],
    [`交易資料儲存庫`, `Trade repository`, `收集和保存衍生工具交易資料的機構。`, `A body collecting and storing derivative trade data.`],
    [`ISDA 主協議`, `ISDA master agreement`, `場外衍生工具雙方的標準框架合約。`, `The standard framework contract for OTC derivatives.`],
    [`信貸支持附件`, `Credit support annex (CSA)`, `規定場外衍生工具抵押品安排的文件。`, `The document setting collateral terms for OTC derivatives.`]
  ]
});
