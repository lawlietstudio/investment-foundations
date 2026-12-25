/* CSC · Section 7 · Chapter 17 — Mutual funds: structure and regulation (original content) */
IF.addModule({
  id: 'ch17',
  intro: [
    `互惠基金是加拿大人最常用的投資工具之一。本章介紹互惠基金怎樣運作、怎樣計算每單位資產淨值、基金的結構和參與者、規管基金的主要法規，以及投資者要付的各種收費。下一章再介紹基金的種類。`,
    `Mutual funds are among the investments Canadians use most. This chapter explains how mutual funds work and how net asset value per unit is calculated, the structure of a fund and the parties involved, the main rules that govern funds, and the charges investors pay. The next chapter covers the types of funds.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`互惠基金怎樣運作`, `How mutual funds work`],
      blocks: [
        ['p', `<b>互惠基金</b>把很多投資者的資金匯集起來，由專業經理按基金的投資目標管理。投資者買入的是基金的<b>單位</b>（或股份），每單位代表基金資產的一部分。開放式互惠基金可以持續發行新單位，亦要按投資者的要求<b>贖回</b>單位，所以單位數目每天都會變動。`,
              `A <b>mutual fund</b> pools money from many investors and has a professional manager invest it according to the fund's objective. Investors buy <b>units</b> (or shares), each representing a slice of the fund's assets. An open-end mutual fund continually issues new units and must <b>redeem</b> units on request, so the number of units changes every day.`],
        ['f', [`每單位資產淨值（NAVPS）= (基金資產的市值 − 負債) ÷ 已發行單位數目`, `NAVPS = (Market value of fund assets − Liabilities) ÷ Units outstanding`], `每單位資產淨值`, `Net asset value per unit`],
        ['p', `基金通常在每個營業日收市後計算 NAVPS。投資者的買入和贖回指示，都以<b>下一次計算</b>的 NAVPS 成交（稱為「預約定價」forward pricing），所以下單時並不知道確實的價格。自 2024 年 5 月起，大部分在 Fundserv 結算的基金已自願把交收期縮短至 T+1，部分基金仍然是 T+2。`,
              `Funds usually calculate NAVPS after the close each business day. Purchase and redemption orders are filled at the <b>next</b> NAVPS calculated ("forward pricing"), so investors do not know the exact price when they place the order. Since May 2024, most funds settling through Fundserv have voluntarily moved to T+1, while some remain on T+2.`],
        ['w', 'navps', { title: [`計算每單位資產淨值和購入單位`, `NAVPS and the units a purchase buys`], assets: 505, liab: 5, units: 40, buy: 10000, fe: 2 }],
        ['tbl', {
          head: [[`優點`, `Advantages`], [`缺點`, `Disadvantages`]],
          rows: [
            [[`專業管理，投資者毋須自己選股`, `Professional management: no need to pick securities yourself`], [`管理費和其他費用持續扣除，長期會侵蝕回報`, `Ongoing fees that erode returns over time`]],
            [[`以小額資金就可以分散投資`, `Diversification with small amounts`], [`投資者不能控制基金何時變現盈利，可能收到應課稅的分派`, `No control over when gains are realized, so taxable distributions can arrive`]],
            [[`可以按 NAVPS 隨時贖回，流動性高`, `Redeemable at NAVPS at any time: high liquidity`], [`不能按個人需要度身訂造組合`, `The portfolio cannot be tailored to one investor`]],
            [[`可以定期供款（PAC）或定期提款（SWP），並有完整紀錄`, `Pre-authorized contributions and systematic withdrawals, with full record keeping`], [`基金要保留現金應付贖回，或會拖低回報`, `Cash held for redemptions can drag on returns`]]
          ]
        }],
        ['ex', `例子：定期定額投資`, `Example: dollar-cost averaging`,
              `一位投資者每月透過預授權供款計劃（PAC）投資 500 元。三個月的 NAVPS 分別是 10 元、8 元和 12.50 元，他分別買入 50、62.5 和 40 個單位，共 152.5 個單位，平均每單位成本 = 1,500 ÷ 152.5 ≈ 9.84 元，低於三個價格的簡單平均（10.17 元）。定額投資令價格低時自動買入較多單位，這稱為<b>平均成本法</b>，但不保證獲利。`,
              `An investor puts $500 a month into a fund through a pre-authorized contribution plan. Over three months NAVPS is $10, $8 and $12.50, buying 50, 62.5 and 40 units: 152.5 units for an average cost of 1,500 ÷ 152.5 ≈ $9.84, below the simple average price of $10.17. Investing a fixed amount automatically buys more units when prices are low; this is <b>dollar-cost averaging</b>, though it does not guarantee a profit.`]
      ]
    },
    {
      id: 'l2',
      title: [`基金的結構和參與者`, `Fund structure and the parties involved`],
      blocks: [
        ['p', `加拿大的互惠基金大多以<b>互惠基金信託</b>形式成立：投資者是信託的單位持有人，基金把收入和已實現的資本增值分派給單位持有人，由他們繳稅。也有基金以<b>互惠基金公司</b>形式成立，旗下有多個「類別」（corporate class）。自 2017 年起，在同一公司的不同類別之間轉換，已被視為出售，要計算資本增值或虧損。`,
              `Most Canadian mutual funds are set up as <b>mutual fund trusts</b>: investors are unitholders, and the fund distributes its income and realized capital gains to them to be taxed in their hands. Some are <b>mutual fund corporations</b> with several "classes" (corporate class). Since 2017, switching between classes of the same corporation counts as a sale, triggering a capital gain or loss.`],
        ['tbl', {
          head: [[`參與者`, `Party`], [`角色`, `Role`]],
          rows: [
            [[`基金經理`, `Fund manager`], [`設立和營運基金，負責日常管理和推廣，收取管理費`, `Creates and runs the fund, handles day-to-day administration and marketing, and earns the management fee`]],
            [[`投資組合顧問`, `Portfolio adviser`], [`決定買賣哪些證券；可以是基金經理本身或外聘的公司`, `Decides which securities to buy and sell; can be the manager itself or an outside firm`]],
            [[`受託人`, `Trustee`], [`代表單位持有人持有基金資產的法定業權（信託結構）`, `Holds legal title to the fund's assets for unitholders (trust structure)`]],
            [[`託管人`, `Custodian`], [`實際保管基金的現金和證券，一般是加拿大銀行或信託公司，與經理分開`, `Physically holds the fund's cash and securities, usually a Canadian bank or trust company separate from the manager`]],
            [[`分銷商（交易商）`, `Distributor (dealer)`], [`向投資者銷售基金單位，例如銀行的分行、互惠基金交易商和投資交易商`, `Sells units to investors, such as bank branches, mutual fund dealers and investment dealers`]],
            [[`過戶代理`, `Transfer agent`], [`記錄單位持有人和每宗交易，發出結單和稅單`, `Keeps the register of unitholders and each transaction, and issues statements and tax slips`]],
            [[`核數師和獨立審查委員會`, `Auditor and independent review committee`], [`核數師審核財務報表；獨立審查委員會（IRC）審視經理的利益衝突事項`, `The auditor audits the statements; the IRC reviews the manager's conflict-of-interest matters`]]
          ]
        }],
        ['key', `把基金資產交由獨立的託管人保管，即使基金經理倒閉，基金的資產也不會成為經理的資產，而是繼續屬於單位持有人。這是互惠基金一項重要的保障。`,
                `Because a separate custodian holds the fund's assets, they do not become the manager's property even if the manager fails; they still belong to unitholders. This is an important safeguard of the mutual fund structure.`],
        ['ca', `自 2023 年 1 月 1 日起，互惠基金交易商和投資交易商都由加拿大投資監管組織（CIRO）規管，前互惠基金交易商協會（MFDA）的投資者保障基金亦併入加拿大投資者保障基金（CIPF）。在魁北克，互惠基金代表另受魁北克金融市場管理局（AMF）規管。`,
               `Since January 1, 2023, mutual fund dealers and investment dealers have both been regulated by CIRO, and the former MFDA's investor protection fund has been merged into the Canadian Investor Protection Fund (CIPF). In Quebec, mutual fund representatives are also overseen by the Autorité des marchés financiers (AMF).`]
      ]
    },
    {
      id: 'l3',
      title: [`互惠基金的監管`, `Regulating mutual funds`],
      blocks: [
        ['p', `向公眾發售的互惠基金主要受以下幾項全國文書規管：`,
              `Mutual funds sold to the public are governed mainly by these national instruments:`],
        ['ul', [`<b>NI 81-101</b>：規定基金要有<b>簡化招股章程</b>和<b>基金概覽</b>（Fund Facts）。基金概覽只有幾頁，以淺白語言列出基金的投資內容、風險評級、過往表現和費用，並要在投資者購買前提供。`,
                `<b>NI 81-102</b>：訂明基金的投資限制、銷售傳訊、收費和重大變更（例如更改基本投資目標或合併基金要經單位持有人批准）等規則。`,
                `<b>NI 81-106</b>：規定基金的持續披露，包括年度和中期財務報表，以及<b>基金表現管理層報告</b>（MRFP）。`,
                `<b>NI 81-107</b>：規定每隻公開發售的基金要設立<b>獨立審查委員會</b>，處理經理的利益衝突。`],
               [`<b>NI 81-101</b>: requires a <b>simplified prospectus</b> and a <b>Fund Facts</b> document. Fund Facts is a few pages in plain language covering what the fund invests in, its risk rating, past performance and costs, and must be provided before an investor buys.`,
                `<b>NI 81-102</b>: sets investment restrictions and rules on sales communications, fees and fundamental changes (such as changing the investment objective or merging funds, which need unitholder approval).`,
                `<b>NI 81-106</b>: requires continuous disclosure, including annual and interim financial statements and the <b>management report of fund performance (MRFP)</b>.`,
                `<b>NI 81-107</b>: requires every publicly offered fund to have an <b>independent review committee</b> to deal with the manager's conflicts of interest.`]],
        ['h3', `主要的投資限制`, `Key investment restrictions`],
        ['tbl', {
          head: [[`限制`, `Restriction`], [`一般互惠基金`, `Conventional mutual fund`]],
          rows: [
            [[`單一發行人`, `Single issuer`], [`投資於任何一個發行人（政府證券除外）不可超過資產淨值的 10%`, `No more than 10% of NAV in any one issuer, other than government securities`]],
            [[`控制權`, `Control`], [`不可持有任何一個發行人超過 10% 的投票權或股本，也不可以控制或管理該發行人為目的投資`, `No more than 10% of an issuer's votes or equity, and no investing to control or manage it`]],
            [[`非流動資產`, `Illiquid assets`], [`購入時不可超過資產淨值的 10%，任何時候都不可超過 15%`, `No more than 10% of NAV when bought, and never more than 15%`]],
            [[`借款`, `Borrowing`], [`只可以作短期用途（例如應付贖回），不超過資產淨值的 5%`, `Only temporarily (for example to meet redemptions), up to 5% of NAV`]],
            [[`沽空`, `Short selling`], [`總額不超過資產淨值的 20%，並有其他條件`, `Up to 20% of NAV in total, subject to conditions`]]
          ]
        }],
        ['p', `基金概覽亦說明投資者的權利：在收到簡化招股章程或基金概覽後<b>兩個營業日內</b>，可以撤回購買協議；或在收到購買確認後 <b>48 小時內</b>取消購買。如果文件有失實陳述，投資者亦可以要求撤銷交易或索償。`,
              `Fund Facts also explains investors' rights: to withdraw from an agreement to buy within <b>two business days</b> of receiving the simplified prospectus or Fund Facts, or to cancel a purchase within <b>48 hours</b> of receiving the confirmation. If the documents contain a misrepresentation, investors can also seek rescission or damages.`],
        ['p', `基金概覽中的<b>風險評級</b>（低、低至中、中、中至高、高）按 CSA 規定的方法，主要根據基金過去十年回報的標準差訂定；歷史較短的基金要用合適的參考指數補足。評級反映的是波動程度，並不代表基金不會虧損。`,
              `The <b>risk rating</b> in Fund Facts (low, low to medium, medium, medium to high, high) follows a CSA methodology based mainly on the standard deviation of the fund's returns over the past ten years, with a suitable reference index filling in for funds with shorter histories. It measures volatility and does not mean the fund cannot lose money.`]
      ]
    },
    {
      id: 'l4',
      title: [`收費和費用`, `Charges and fees`],
      blocks: [
        ['h3', `銷售費`, `Sales charges`],
        ['ul', [`<b>前收費</b>（front-end load）：在買入時從投資金額中扣除，一般可以與交易商議價，很多時候是 0%。`,
                `<b>免佣</b>（no-load）：買賣都不收銷售費，交易商的報酬已包含在較高的管理費中，或者由客戶另外支付顧問費。`,
                `<b>延遲銷售費</b>（DSC）：在數年內贖回時才收取、逐年遞減的費用。CSA 已在 2022 年 6 月 1 日起全國禁止基金經理以 DSC 方式出售基金（包括低佣金的 low-load）。`],
               [`<b>Front-end load</b>: deducted from the amount invested at purchase, usually negotiable with the dealer and often 0%.`,
                `<b>No-load</b>: no sales charge to buy or sell; the dealer's pay is built into a higher management fee, or the client pays an advice fee separately.`,
                `<b>Deferred sales charge (DSC)</b>: a declining fee charged on redemptions within a set number of years. Since June 1, 2022, the CSA has banned fund managers from selling funds on a DSC basis, including low-load, across Canada.`]],
        ['h3', `管理費用比率`, `The management expense ratio`],
        ['p', `<b>管理費用比率</b>（MER）是基金每年的開支佔平均資產淨值的百分比，包括管理費（其中可能包括付給交易商的<b>持續佣金</b>，即 trailing commission）、營運開支和相關稅項。MER 直接從基金資產中扣除，公布的回報已經是扣除 MER 後的數字。買賣證券的佣金另以<b>交易開支比率</b>（TER）列出。`,
              `The <b>management expense ratio (MER)</b> is a fund's annual expenses as a percentage of average net assets, including the management fee (which may include the <b>trailing commission</b> paid to dealers), operating costs and applicable taxes. It is taken out of the fund's assets, so published returns are after the MER. Brokerage commissions on the fund's trades appear separately as the <b>trading expense ratio (TER)</b>.`],
        ['f', [`MER = (管理費 + 營運開支 + 稅項) ÷ 平均資產淨值`, `MER = (Management fee + Operating expenses + Taxes) ÷ Average net assets`], `管理費用比率`, `Management expense ratio`],
        ['w', 'feedrag', { title: [`費用差異的長期影響`, `What a fee difference costs over time`], amt: 50000, gross: 6, fa: 0.25, fb: 2.0, years: 25 }],
        ['p', `同一隻基金往往有不同的<b>系列</b>：例如 A 系列包含持續佣金，在一般顧問戶口出售；F 系列不含持續佣金，供收費制戶口使用；另有供機構或高資產客戶的較低收費系列。自 2022 年 6 月 1 日起，基金經理不可以向只提供執行服務、不作建議的折扣經紀支付持續佣金。其他可能的收費包括短期交易費（例如在 30 至 90 天內贖回）、轉換費和戶口管理費。`,
              `A fund often comes in several <b>series</b>: Series A includes a trailing commission and is sold through advisor accounts; Series F has no trailer and is used in fee-based accounts; lower-fee series exist for institutions or high-net-worth clients. Since June 1, 2022, managers may not pay trailing commissions to order-execution-only (discount) dealers that do not give advice. Other possible charges include short-term trading fees (say, within 30 to 90 days), switch fees and account fees.`],
        ['now', `自 2026 年 1 月 1 日起，交易商和顧問要按「總成本報告」（Total Cost Reporting）的規定，在年度費用報告中以金額列出客戶持有的投資基金所產生的持續費用（例如 MER 和 TER），而不只是交易商直接收取的費用。第一份涵蓋 2026 年全年的報告會在 2027 年初寄出。`,
                `Since January 1, 2026, under Total Cost Reporting, dealers and advisers must show in the annual charges report the dollar amount of ongoing costs, such as the MER and TER, of the investment funds clients hold, not just the fees the dealer charges directly. The first reports covering all of 2026 go out in early 2027.`]
      ]
    }
  ],
  quiz: [
    [`一隻基金的資產市值 8,200 萬元，負債 200 萬元，已發行 500 萬個單位。NAVPS 是：`, `A fund has assets of $82 million, liabilities of $2 million and 5 million units outstanding. Its NAVPS is:`,
      [[`16.00 元`, `$16.00`], [`16.40 元`, `$16.40`], [`15.60 元`, `$15.60`], [`17.00 元`, `$17.00`]], 0,
      `NAVPS = (82 − 2) ÷ 5 = 16.00 元。16.40 元是忘記扣除負債。`,
      `NAVPS = (82 − 2) ÷ 5 = $16.00. $16.40 forgets to subtract liabilities.`],
    [`投資者在下午 2 時下單買入一隻互惠基金。他的成交價是：`, `An investor orders mutual fund units at 2 p.m. The price he gets is:`,
      [[`前一日收市時的 NAVPS`, `The previous day's closing NAVPS`], [`下單時的即時 NAVPS`, `The NAVPS at the moment of the order`], [`當日收市後計算的 NAVPS`, `The NAVPS calculated after today's close`], [`由交易商自行決定的價格`, `A price the dealer chooses`]], 2,
      `互惠基金採用預約定價，買賣指示以下一次計算的 NAVPS 成交，一般是當日收市後計算的價格。`,
      `Mutual funds use forward pricing: orders are filled at the next NAVPS calculated, usually after that day's close.`],
    [`在互惠基金的結構中，誰實際保管基金的現金和證券？`, `In a mutual fund structure, who physically holds the fund's cash and securities?`,
      [[`基金經理`, `The fund manager`], [`託管人`, `The custodian`], [`分銷交易商`, `The distributing dealer`], [`過戶代理`, `The transfer agent`]], 1,
      `託管人（一般是銀行或信託公司）與基金經理分開，實際保管基金資產，即使經理倒閉資產仍屬單位持有人。`,
      `The custodian, usually a bank or trust company separate from the manager, holds the assets, which remain the unitholders' even if the manager fails.`],
    [`根據 NI 81-102，一般互惠基金投資於單一非政府發行人的上限是資產淨值的：`, `Under NI 81-102, a conventional mutual fund may invest at most what share of NAV in a single non-government issuer?`,
      [[`5%`, `5%`], [`10%`, `10%`], [`20%`, `20%`], [`25%`, `25%`]], 1,
      `一般互惠基金投資於任何一個非政府發行人不可超過資產淨值的 10%；另類互惠基金的上限是 20%。`,
      `A conventional mutual fund may hold no more than 10% of NAV in any one non-government issuer; for alternative mutual funds the limit is 20%.`],
    [`哪一份文件要在投資者購買互惠基金前提供，以淺白語言說明風險、表現和費用？`, `Which document, in plain language on risk, performance and costs, must be provided before an investor buys a mutual fund?`,
      [[`基金概覽（Fund Facts）`, `Fund Facts`], [`年度資料表（AIF）`, `The annual information form`], [`基金表現管理層報告（MRFP）`, `The management report of fund performance`], [`核數師報告和財務報表`, `The auditor's report and statements`]], 0,
      `NI 81-101 規定基金概覽要在購買前提供。MRFP 和財務報表是之後的持續披露文件。`,
      `NI 81-101 requires Fund Facts before purchase; the MRFP and financial statements are ongoing disclosure.`],
    [`投資者收到互惠基金的購買確認後，有多長時間可以取消購買？`, `How long does an investor have to cancel a mutual fund purchase after receiving the confirmation?`,
      [[`24 小時`, `24 hours`], [`48 小時`, `48 hours`], [`10 個營業日`, `10 business days`], [`30 天`, `30 days`]], 1,
      `投資者可以在收到購買確認後 48 小時內取消；在收到簡化招股章程或基金概覽後兩個營業日內，亦可以撤回購買協議。`,
      `Investors can cancel within 48 hours of receiving the confirmation, and can withdraw from an agreement within two business days of receiving the simplified prospectus or Fund Facts.`],
    [`自 2022 年 6 月 1 日起，以下哪一種銷售方式在加拿大被禁止？`, `Since June 1, 2022, which way of selling mutual funds has been banned in Canada?`,
      [[`前收費`, `Front-end load`], [`免佣`, `No-load`], [`延遲銷售費（DSC）`, `Deferred sales charge (DSC)`], [`收費制戶口中的 F 系列`, `Series F in fee-based accounts`]], 2,
      `CSA 已禁止以延遲銷售費（包括 low-load）方式出售基金；前收費、免佣和 F 系列仍然容許。`,
      `The CSA banned selling funds with a deferred sales charge, including low-load; front-end, no-load and Series F are still allowed.`],
    [`以下哪一項<b>不</b>包括在互惠基金的 MER 內？`, `Which of these is <b>not</b> included in a mutual fund's MER?`,
      [[`管理費`, `The management fee`], [`營運開支`, `Operating expenses`], [`持續佣金（包括在管理費內）`, `Trailing commissions within the management fee`], [`基金買賣證券的經紀佣金`, `Brokerage commissions on the fund's trades`]], 3,
      `基金買賣證券的經紀佣金以交易開支比率（TER）另外列出，不包括在 MER 內。持續佣金一般已包含在管理費中。`,
      `Brokerage commissions on the fund's own trades are shown separately as the TER, not in the MER; trailers are usually part of the management fee.`]
  ],
  terms: [
    [`互惠基金`, `Mutual fund`, `匯集投資者資金、由專業經理管理、可以按資產淨值贖回的投資基金。`, `A pooled, professionally managed fund whose units can be redeemed at net asset value.`],
    [`每單位資產淨值`, `NAVPS`, `基金資產減負債，再除以已發行單位數目。`, `Fund assets less liabilities, divided by units outstanding.`],
    [`預約定價`, `Forward pricing`, `買賣指示以下一次計算的每單位資產淨值成交。`, `Filling orders at the next net asset value calculated.`],
    [`平均成本法`, `Dollar-cost averaging`, `定期投資固定金額，價格低時自動買入較多單位。`, `Investing a fixed amount regularly, buying more units when prices are low.`],
    [`互惠基金信託`, `Mutual fund trust`, `以信託形式成立的互惠基金，收入和資本增值分派給單位持有人繳稅。`, `A mutual fund set up as a trust that passes income and gains to unitholders to be taxed.`],
    [`託管人`, `Custodian`, `與基金經理分開、實際保管基金資產的機構。`, `The institution, separate from the manager, that holds a fund's assets.`],
    [`基金概覽`, `Fund Facts`, `以淺白語言說明基金內容、風險、表現和費用的短文件。`, `A short, plain-language document on a fund's holdings, risk, performance and costs.`],
    [`簡化招股章程`, `Simplified prospectus`, `互惠基金的招股章程，載有基金的詳細資料。`, `A mutual fund's prospectus, with its detailed information.`],
    [`基金表現管理層報告`, `MRFP`, `經理解釋基金表現和變化的定期報告。`, `The manager's periodic report explaining a fund's performance and changes.`],
    [`獨立審查委員會`, `Independent review committee`, `審視基金經理利益衝突事項的獨立委員會。`, `An independent body reviewing a fund manager's conflicts of interest.`],
    [`前收費`, `Front-end load`, `買入基金時從投資金額扣除的銷售費。`, `A sales charge deducted from the amount invested at purchase.`],
    [`延遲銷售費`, `Deferred sales charge`, `提早贖回時收取、逐年遞減的銷售費；已在加拿大禁止。`, `A declining charge on early redemptions, now banned in Canada.`],
    [`持續佣金`, `Trailing commission`, `基金經理從管理費中每年付給交易商的佣金。`, `An annual commission paid to dealers out of the management fee.`],
    [`管理費用比率`, `Management expense ratio (MER)`, `基金每年開支佔平均資產淨值的百分比。`, `A fund's annual expenses as a percentage of average net assets.`]
  ]
});
