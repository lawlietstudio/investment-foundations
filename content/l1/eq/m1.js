/* CFA Level I · Equities · LM1 — Equity Instrument Features (original content) */
IF.addModule({
  id: 'eq1',
  intro: [
    `股票代表對公司淨資產的擁有權。本單元介紹普通股和優先股的基本特點，以及可轉換工具和預託證券等其他股票工具，再比較上市股票和私人股權，說明兩者在流動性、披露、估值和控制權上的分別。`,
    `Equity represents an ownership claim on a company's net assets. This module covers the basic features of common and preferred shares and other equity instruments such as convertibles and depositary receipts, then contrasts publicly listed and private equity in liquidity, disclosure, valuation and control.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`普通股和優先股`, `Common and preferred shares`],
      blocks: [
        ['tbl', {
          head: [[``, ``], [`普通股`, `Common shares`], [`優先股`, `Preferred shares`], [`債券（比較）`, `Bonds (for comparison)`]],
          rows: [
            [[`索償權`, `Claim`], [`剩餘索償權，排最後`, `Residual, ranked last`], [`先於普通股，後於債權人`, `Ahead of common, behind creditors`], [`先於股東`, `Ahead of shareholders`]],
            [[`收入`, `Income`], [`股息由董事會酌情決定，可以不派`, `Dividends at the board's discretion; may be skipped`], [`固定的股息，但不派不算違約`, `A fixed dividend, but skipping it is not a default`], [`合約訂明的利息，不付就是違約`, `Contractual interest; missing it is a default`]],
            [[`投票權`, `Voting`], [`通常有`, `Usually`], [`通常沒有，或只在特定情況下有`, `Usually not, or only in set circumstances`], [`沒有`, `None`]],
            [[`年期`, `Maturity`], [`沒有到期日`, `None`], [`通常沒有到期日，可能可贖回`, `Usually none; may be callable`], [`有到期日`, `Fixed`]],
            [[`上升潛力`, `Upside`], [`沒有上限`, `Unlimited`], [`有限（可轉換的除外）`, `Limited, unless convertible`], [`有限`, `Limited`]]
          ]
        }],
        ['p', `普通股股東享有剩餘索償權：公司償還所有債務和優先股後，剩下的一切屬於普通股股東。他們承擔最大的風險，也得到最大的上升潛力，而且責任以投資額為限。`,
              `Common shareholders hold the residual claim: everything left after creditors and preferred holders are paid belongs to them. They bear the most risk and get the most upside, with liability limited to their investment.`],
        ['h3', `優先股的特點`, `Features of preferred shares`],
        ['ul', [`<b>累積</b>（cumulative）：未派的股息會累積，公司要先付清累積的優先股息，才可以向普通股派息；<b>非累積</b>的則不會累積。`,
                `<b>參與</b>（participating）：除固定股息外，在盈利高於某水平時可以分享額外的利潤。`,
                `<b>可轉換</b>（convertible）：持有人可以按指定比例轉換為普通股，兼具固定收入和上升潛力。`,
                `<b>可贖回</b>（callable）：發行人有權按指定價格贖回，限制了價格的上升空間；<b>可回售</b>（putable）：持有人有權按指定價格賣回給發行人，提供價格的下限。`],
               [`<b>Cumulative</b>: unpaid dividends accumulate, and must be paid before any common dividend; <b>non-cumulative</b> ones do not accumulate.`,
                `<b>Participating</b>: besides the fixed dividend, shares in extra profit when earnings pass a set level.`,
                `<b>Convertible</b>: the holder can convert into common shares at a set ratio, combining fixed income with upside.`,
                `<b>Callable</b>: the issuer can buy them back at a set price, capping the price upside; <b>putable</b>: the holder can sell them back at a set price, putting a floor under it.`]],
        ['w', 'sort', {
          cats: [[`普通股`, `Common shares`], [`優先股`, `Preferred shares`], [`兩者皆是`, `Both`]],
          items: [
            { t: [`通常有權投票選出董事`, `Usually vote to elect directors`], c: 0, x: [`優先股通常沒有投票權。`, `Preferred shares usually do not vote.`] },
            { t: [`在公司清盤時先於普通股獲償還`, `Repaid before common shares in a liquidation`], c: 1, x: [`優先股排在債權人之後、普通股之前。`, `Preferred ranks after creditors and before common.`] },
            { t: [`股息不派不算違約`, `Skipping the dividend is not a default`], c: 2, x: [`兩者的股息都不是合約責任。`, `Neither dividend is a contractual obligation.`] },
            { t: [`以固定股息為主要回報`, `Returns come mainly from a fixed dividend`], c: 1, x: [`優先股的股息通常固定。`, `Preferred dividends are usually fixed.`] }
          ]
        }],
        ['key', `普通股有剩餘索償權、投票權和沒有上限的上升潛力；優先股先於普通股獲償還、股息固定但不派不算違約，通常沒有投票權。優先股可以是累積、參與、可轉換、可贖回或可回售的。`,
                `Common shares carry the residual claim, votes and unlimited upside; preferred shares rank ahead of common with a fixed dividend whose omission is not a default, and usually no vote. Preferred can be cumulative, participating, convertible, callable or putable.`]
      ]
    },
    {
      id: 'l2',
      title: [`其他股票工具`, `Other equity instruments`],
      blocks: [
        ['ul', [`<b>可轉換債券</b>：債券持有人可以把債券轉換為普通股，兼具債券的保障和股票的上升潛力，但票面利率通常較低。`,
                `<b>認股權證</b>（warrants）：讓持有人在指定期限內以指定價格向公司購買新股的權利，常隨債券或優先股一起發行，以降低融資成本。`,
                `<b>供股權</b>（rights）：讓現有股東按持股比例、以折讓價認購新股的短期權利，保護他們免被攤薄。`,
                `<b>預託證券</b>（depositary receipts）：由存管銀行持有外國公司的股份，再在本地市場發行代表這些股份的證書，例如在美國交易的美國預託證券（ADR）。投資者可以用本地貨幣、在本地時段買賣外國公司，但仍承受匯率風險。`],
               [`<b>Convertible bonds</b>: bondholders can convert into common shares, combining a bond's protection with equity upside, usually at a lower coupon.`,
                `<b>Warrants</b>: the right to buy new shares from the company at a set price within a set period, often issued with bonds or preferred shares to lower the cost of funding.`,
                `<b>Rights</b>: a short-lived right for existing shareholders to buy new shares in proportion to their holdings at a discount, protecting them from dilution.`,
                `<b>Depositary receipts</b>: a depositary bank holds a foreign company's shares and issues certificates representing them in the local market, such as American depositary receipts (ADRs) traded in the US. Investors trade the foreign company in local currency and hours, but still bear currency risk.`]],
        ['p', `預託證券可以由發行公司參與設立（sponsored），公司會提供資料並承擔部分責任；也可以由銀行自行設立而公司不參與（unsponsored），這類證券的資料和股東權利通常較少。`,
              `Depositary receipts can be sponsored, set up with the issuing company's involvement so it provides information and takes on some obligations, or unsponsored, created by a bank without the company, usually with less information and fewer shareholder rights.`],
        ['ca', `加拿大投資者熟悉的「跨境上市」：很多加拿大大型公司同時在多倫多證券交易所和紐約證券交易所上市，兩地交易的是同一類股份，不是預託證券。另外，加拿大的優先股市場以利率重設優先股（rate reset preferred）為主：股息每五年按當時的加拿大政府債券孳息率加一個固定息差重設。`,
               `Canadian investors know interlisting well: many large Canadian companies list on both the TSX and the NYSE, trading the same class of shares in both markets rather than depositary receipts. Canada's preferred share market is also dominated by rate reset preferreds, whose dividend resets every five years to the Government of Canada yield plus a fixed spread.`],
        ['key', `其他股票工具包括可轉換債券、認股權證、供股權和預託證券。預託證券讓投資者在本地市場買賣外國公司，但仍有匯率風險；可以由公司參與設立或由銀行自行設立。`,
                `Other equity instruments include convertible bonds, warrants, rights and depositary receipts. Depositary receipts let investors trade foreign companies locally but keep currency risk, and can be sponsored or unsponsored.`]
      ]
    },
    {
      id: 'l3',
      title: [`上市股票與私人股權`, `Public versus private equity`],
      blocks: [
        ['tbl', {
          head: [[``, ``], [`上市股票`, `Publicly listed equity`], [`私人股權`, `Private equity`]],
          rows: [
            [[`流動性`, `Liquidity`], [`可以隨時在交易所買賣`, `Can be traded any time on an exchange`], [`沒有公開市場，投資期通常多年`, `No public market; holding periods often span years`]],
            [[`價格發現`, `Price discovery`], [`市場持續定價`, `Continuously priced by the market`], [`靠估值和交易時議價`, `Relies on valuations and deal negotiation`]],
            [[`披露`, `Disclosure`], [`須定期公開披露`, `Regular public disclosure`], [`只向投資者提供，披露較少`, `Only to investors, and less of it`]],
            [[`控制權`, `Control`], [`擁有權分散，股東影響力有限`, `Dispersed ownership, limited influence`], [`投資者常取得董事席位甚至控制權`, `Investors often get board seats or control`]],
            [[`投資者`, `Investors`], [`所有投資者`, `Anyone`], [`主要是機構和合資格投資者`, `Mainly institutions and accredited investors`]]
          ]
        }],
        ['p', `私人股權包括投資初創公司的創業投資（venture capital）、投資已有收入的公司以支持擴張的增長型投資（growth equity），以及收購成熟公司控制權的收購基金（buyouts，常用大量借貸）。投資者也可以以私人配售的方式投資上市公司，稱為上市公司私人投資（private investment in public equity，PIPE），常見於急需資金的公司。`,
              `Private equity includes venture capital in start-ups, growth equity in companies with revenue that need capital to expand, and buyouts that take control of mature companies, often with heavy borrowing. Investors can also buy into listed companies through a private placement, a private investment in public equity (PIPE), common for companies that need money quickly.`],
        ['p', `私人股權的流動性差、資料少，投資者通常要求較高的回報作補償（流動性溢價）。私人公司亦可以專注長期策略，不用面對季度業績的壓力，但缺乏公開市場的監察。`,
              `Private equity is illiquid and opaque, so investors usually demand higher returns in compensation (an illiquidity premium). Private companies can also focus on long-term strategy without quarterly reporting pressure, but they lack the scrutiny of public markets.`],
        ['key', `上市股票流動性高、價格公開、披露多；私人股權流動性差、靠估值定價、披露少，但投資者影響力較大，並要求流動性溢價。私人股權包括創業投資、增長型投資和收購基金。`,
                `Listed equity is liquid, publicly priced and well disclosed; private equity is illiquid, priced by valuation and lightly disclosed, but gives investors more influence and pays an illiquidity premium. Private equity spans venture capital, growth equity and buyouts.`]
      ]
    }
  ],
  quiz: [
    [`普通股股東的索償權屬於哪一類？`, `What kind of claim do common shareholders hold?`,
      [[`剩餘索償權`, `A residual claim`], [`固定的優先索償權`, `A fixed senior claim`], [`有抵押的索償權`, `A secured claim`]], 0,
      `償還債務和優先股後剩下的一切屬於普通股股東。`, `What is left after debt and preferred belongs to common holders.`],
    [`累積優先股的特點是甚麼？`, `What is a feature of cumulative preferred shares?`,
      [[`可以按指定比例轉換為普通股`, `They can convert into common at a set ratio`], [`未派的股息會累積，要先付清`, `Unpaid dividends build up and come first`], [`盈利高時可以分享額外的利潤`, `They share in extra profit when earnings are high`]], 1,
      `可轉換和參與是另外的特點。`, `Convertible and participating are separate features.`],
    [`哪一項特點會限制優先股價格的上升空間？`, `Which feature caps a preferred share's price upside?`,
      [[`可回售`, `Putable`], [`累積`, `Cumulative`], [`可贖回`, `Callable`]], 2,
      `發行人可以按指定價格贖回。`, `The issuer can buy it back at a set price.`],
    [`讓現有股東按持股比例、以折讓價認購新股的短期權利稱為甚麼？`, `A short-lived right for existing holders to buy new shares pro rata at a discount is called…`,
      [[`供股權`, `a right`], [`認股權證`, `a warrant`], [`預託證券`, `a depositary receipt`]], 0,
      `供股權保護現有股東免被攤薄。`, `Rights protect existing holders from dilution.`],
    [`投資美國預託證券（ADR）的美國投資者仍然承受甚麼風險？`, `What risk does a US investor in an ADR still bear?`,
      [[`沒有任何額外風險`, `No extra risk at all`], [`匯率風險`, `Currency risk`], [`利率重設風險`, `Rate reset risk`]], 1,
      `ADR 以美元買賣，但相關股份的價值以外幣計算。`, `ADRs trade in dollars but the underlying shares are valued in a foreign currency.`],
    [`以下哪一項是私人股權相對上市股票的特點？`, `Which is a feature of private equity compared with listed equity?`,
      [[`價格由市場持續決定`, `Prices set continuously by the market`], [`須定期公開披露`, `Regular public disclosure`], [`投資者常取得董事席位`, `Investors often get board seats`]], 2,
      `私人股權投資者的影響力通常較大。`, `Private equity investors usually have more influence.`],
    [`收購成熟公司控制權、常用大量借貸的私人股權策略稱為甚麼？`, `The private equity strategy of taking control of mature companies, often with heavy debt, is…`,
      [[`收購`, `a buyout`], [`創業投資`, `venture capital`], [`增長型投資`, `growth equity`]], 0,
      `創業投資投資初創公司。`, `Venture capital backs start-ups.`],
    [`投資者為何對私人股權要求較高的回報？`, `Why do investors demand higher returns from private equity?`,
      [[`私人公司一定增長較快`, `Private firms always grow faster`], [`補償流動性差和資料少`, `To make up for illiquidity and opacity`], [`私人股權不用繳稅`, `Private equity is never taxed`]], 1,
      `這部分額外回報稱為流動性溢價。`, `The extra return is the illiquidity premium.`]
  ],
  terms: [
    [`普通股`, `Common shares`, `擁有剩餘索償權和通常有投票權的股份。`, `Shares with the residual claim and usually votes.`],
    [`優先股`, `Preferred shares`, `先於普通股獲償還、股息固定的股份。`, `Shares ranking ahead of common with a fixed dividend.`],
    [`累積優先股`, `Cumulative preferred`, `未派股息會累積的優先股。`, `Preferred whose unpaid dividends accumulate.`],
    [`參與優先股`, `Participating preferred`, `可以分享額外利潤的優先股。`, `Preferred that shares in extra profits.`],
    [`可轉換優先股`, `Convertible preferred`, `可以轉換為普通股的優先股。`, `Preferred that can convert into common shares.`],
    [`可贖回`, `Callable`, `發行人有權按指定價格贖回。`, `The issuer may buy it back at a set price.`],
    [`可回售`, `Putable`, `持有人有權按指定價格賣回給發行人。`, `The holder may sell it back at a set price.`],
    [`認股權證`, `Warrant`, `以指定價格向公司購買新股的權利。`, `The right to buy new shares from the company at a set price.`],
    [`供股權`, `Rights offering`, `現有股東按比例以折讓價認購新股。`, `Existing holders buying new shares pro rata at a discount.`],
    [`預託證券`, `Depositary receipt`, `代表外國公司股份、在本地市場交易的證書。`, `A certificate for foreign shares traded locally.`],
    [`創業投資`, `Venture capital`, `投資初創公司的私人股權。`, `Private equity in start-ups.`],
    [`收購`, `Buyout`, `取得成熟公司控制權的私人股權投資。`, `Private equity that takes control of a mature company.`],
    [`上市公司私人投資`, `Private investment in public equity (PIPE)`, `以私人配售方式投資上市公司。`, `Buying into a listed company through a private placement.`],
    [`流動性溢價`, `Illiquidity premium`, `投資者為流動性差而要求的額外回報。`, `The extra return demanded for illiquidity.`]
  ]
});
