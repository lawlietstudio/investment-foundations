/* Course 3 · Module 2 — Introduction to Investment Instruments and Equity Securities (original content) */
IF.addModule({
  id: 'c3m2',
  intro: [
    `本單元先概覽主要的投資工具，再集中講股本證券：普通股和優先股有甚麼權利、怎樣估算股票的價值、投資股票有甚麼風險，以及股息、拆股和回購等公司行動怎樣影響股東。`,
    `This module first surveys the main investment instruments, then focuses on equity: the rights of common and preferred shareholders, how shares are valued, the risks of owning them, and how corporate actions such as dividends, splits and buybacks affect shareholders.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`投資工具入門`, `Introduction to investment instruments`],
      blocks: [
        ['p', `投資工具（investment instrument）是一份合約或權益，讓持有人取得現金流或價值。按持有人擁有的權利，可以分為以下幾類：`,
              `An investment instrument is a contract or claim that entitles its holder to cash flows or value. By the rights the holder receives, instruments fall into a few groups:`],
        ['tbl', {
          head: [[`類別`, `Group`], [`持有人的身份和權利`, `Holder's position and rights`], [`例子`, `Examples`]],
          rows: [
            [[`現金及現金等價物`, `Cash and cash equivalents`], [`借出極短期的資金，幾乎沒有價格風險`, `Lending for a very short time, with almost no price risk`], [`國庫券、貨幣市場基金`, `Treasury bills, money market funds`]],
            [[`債務證券`, `Debt securities`], [`債權人：按合約收取利息和本金`, `Creditor: entitled to contracted interest and principal`], [`政府債券、公司債券`, `Government and corporate bonds`]],
            [[`股本證券`, `Equity securities`], [`擁有人：分享盈利和剩餘價值`, `Owner: shares in profits and whatever value is left`], [`普通股、優先股`, `Common and preferred shares`]],
            [[`衍生工具`, `Derivatives`], [`合約的價值取決於另一項資產`, `A contract whose value depends on another asset`], [`期貨、期權、掉期`, `Futures, options, swaps`]],
            [[`集合投資`, `Pooled investments`], [`持有基金的權益，間接擁有底層資產`, `A stake in a fund that owns the underlying assets`], [`互惠基金、ETF`, `Mutual funds, ETFs`]],
            [[`另類投資`, `Alternative investments`], [`傳統股債以外的資產，通常流動性較低`, `Assets beyond traditional shares and bonds, usually less liquid`], [`房地產、私募股本、商品`, `Real estate, private equity, commodities`]]
          ]
        }],
        ['p', `債權和股權的分別最重要：債權人的回報有上限，但受合約保障並優先獲得償還；股東的回報沒有上限，但只能分享支付所有債務後剩下的部分。`,
              `The difference between debt and equity matters most. A creditor's return is capped but protected by contract and paid first; a shareholder's return is uncapped but limited to whatever is left after all debts are paid.`],
        ['h3', `風險與回報的取捨`, `The risk–return trade-off`],
        ['p', `一般來說，風險越高的工具，投資者要求的預期回報也越高。從長期看，現金等價物的回報和風險最低，債券居中，股票的回報和波動都較高。這只是長期的平均規律：在任何一年，高風險資產都可能表現最差。`,
              `In general, the riskier an instrument, the higher the expected return investors demand. Over long periods, cash equivalents have the lowest return and risk, bonds sit in the middle, and shares have higher returns and larger swings. This is only a long-run pattern: in any single year the riskiest assets can do worst.`],
        ['p', `試試把以下的投資工具分類。`, `Sort the following instruments into their groups.`],
        ['w', 'sort', {
          cats: [[`現金等價物`, `Cash equivalent`], [`債務證券`, `Debt security`], [`股本證券`, `Equity security`], [`衍生工具`, `Derivative`]],
          items: [
            { t: [`3 個月期國庫券`, `A 3-month treasury bill`], c: 0, x: [`極短期的政府借款，幾乎沒有價格風險。`, `Very short-term government borrowing with almost no price risk.`] },
            { t: [`貨幣市場基金`, `A money market fund`], c: 0, x: [`持有極短期債務工具，通常視為現金等價物。`, `It holds very short-term debt and is usually treated as a cash equivalent.`] },
            { t: [`10 年期公司債券`, `A 10-year corporate bond`], c: 1, x: [`持有人是債權人，收取利息和本金。`, `The holder is a creditor receiving interest and principal.`] },
            { t: [`銀行股的普通股`, `Common shares of a bank`], c: 2, x: [`代表公司的擁有權。`, `They represent ownership of the company.`] },
            { t: [`公用事業公司的優先股`, `Preferred shares of a utility`], c: 2, x: [`雖然股息固定，法律上仍然是股本。`, `Despite a fixed dividend, they are legally equity.`] },
            { t: [`以股票為標的的認購期權`, `A call option on a share`], c: 3, x: [`價值取決於標的股票。`, `Its value depends on the underlying share.`] },
            { t: [`利率掉期`, `An interest rate swap`], c: 3, x: [`交換利息現金流的合約。`, `A contract to exchange interest payments.`] }
          ]
        }],
        ['key', `投資工具可以按權利分為現金等價物、債務、股本、衍生工具、集合投資和另類投資；債權人優先但回報有限，股東排最後但回報沒有上限。`,
                `Instruments group into cash equivalents, debt, equity, derivatives, pooled investments and alternatives; creditors come first but with capped returns, shareholders come last but with unlimited upside.`]
      ]
    },
    {
      id: 'l2',
      title: [`股本證券入門`, `Introduction to equity securities`],
      blocks: [
        ['p', `股本證券（equity security）代表公司的擁有權。最常見的兩種是普通股和優先股。`,
              `An equity security represents ownership of a company. The two most common kinds are common shares and preferred shares.`],
        ['h3', `普通股股東的權利`, `Rights of common shareholders`],
        ['ul', [
          `<b>投票權</b>：選舉董事、批准重大事項，通常一股一票。`,
          `<b>股息</b>：董事會決定派發時可以收取，但沒有保證。`,
          `<b>剩餘申索權</b>：公司清盤時，在債權人和優先股股東之後分配剩下的資產。`,
          `<b>有限責任</b>：最大的損失是投入的資金，不用為公司的債務負責。`
        ], [
          `<b>Voting</b>: electing directors and approving major matters, usually one vote per share.`,
          `<b>Dividends</b>: received when the board declares them, with no guarantee.`,
          `<b>Residual claim</b>: in a liquidation, whatever is left after creditors and preferred shareholders.`,
          `<b>Limited liability</b>: the most you can lose is what you put in; you are not liable for the company's debts.`
        ]],
        ['tbl', {
          head: [[``, ``], [`普通股`, `Common shares`], [`優先股`, `Preferred shares`]],
          rows: [
            [[`股息`, `Dividend`], [`不固定，可升可跌或取消`, `Variable; can rise, fall or stop`], [`通常是固定金額，須先付優先股股息才可派普通股股息`, `Usually fixed, and paid before any common dividend`]],
            [[`投票權`, `Votes`], [`通常有`, `Usually yes`], [`通常沒有`, `Usually no`]],
            [[`清盤時的次序`, `Order in liquidation`], [`最後`, `Last`], [`先於普通股，後於所有債務`, `Ahead of common shares, behind all debt`]],
            [[`升值潛力`, `Upside`], [`沒有上限`, `Unlimited`], [`有限，表現較似債券`, `Limited; behaves more like a bond`]]
          ]
        }],
        ['p', `優先股有不同條款：累積優先股（cumulative）未派的股息會累積，要先補發才可以派普通股股息；非累積優先股則不會累積。有些優先股設有贖回權，或每隔幾年按當時的利率重設股息。`,
              `Preferred shares come with different terms. With cumulative preferreds, missed dividends accumulate and must be paid before any common dividend; non-cumulative preferreds lose them. Some preferreds can be redeemed by the issuer, and some reset their dividend every few years to current rates.`],
        ['h3', `其他股本形式`, `Other forms of equity`],
        ['ul', [
          `<b>不同類別的股份</b>：雙重股權結構讓創辦人持有每股多票的股份，以少數經濟權益保持控制權。`,
          `<b>私人股本</b>：不在交易所上市的公司股份，難以買賣，估值亦較不透明。`,
          `<b>存託憑證</b>（depositary receipt）：代表外國公司股份、在本地交易所買賣的證書，例如在美國上市的美國存託憑證（ADR）。`
        ], [
          `<b>Share classes</b>: dual-class structures let founders hold multiple-voting shares and keep control with a minority economic stake.`,
          `<b>Private equity</b>: shares of companies not listed on an exchange; hard to trade and less transparently valued.`,
          `<b>Depositary receipts</b>: certificates representing a foreign company's shares that trade on a local exchange, such as American depositary receipts (ADRs) in the US.`
        ]],
        ['ca', `加拿大有不少公司採用雙重股權結構，由創辦人或家族持有多重投票權股份。加拿大的優先股市場規模亦相當大，常見每五年按政府債券孳息重設股息的「重設利率優先股」（rate-reset preferreds）。在非註冊帳戶中，加拿大居民從加拿大公司收取的合資格股息可以享有股息稅收抵免（dividend tax credit）。`,
              `Many Canadian companies use dual-class structures, with founders or families holding multiple-voting shares. Canada also has a sizeable preferred share market, where rate-reset preferreds — whose dividend resets every five years off government bond yields — are common. In non-registered accounts, Canadian residents receiving eligible dividends from Canadian companies benefit from the dividend tax credit.`],
        ['key', `普通股有投票權、股息和剩餘申索權，風險和升值潛力最大；優先股股息固定並較優先，但升值有限，通常沒有投票權。`,
                `Common shares carry votes, dividends and the residual claim, with the most risk and upside; preferred shares have fixed, senior dividends but limited upside and usually no vote.`]
      ]
    },
    {
      id: 'l3',
      title: [`普通股的估值`, `Valuation of common shares`],
      blocks: [
        ['p', `市場價格是買賣雙方此刻願意成交的價格；內在價值（intrinsic value）是分析員根據公司的基本因素估算的價值。內在價值高於市價，股票可能被低估；低於市價，則可能被高估。估值有三大類方法：`,
              `The market price is what buyers and sellers agree on right now; intrinsic value is what an analyst estimates the share is worth from the company's fundamentals. If intrinsic value is above the price, the share may be undervalued; below it, overvalued. There are three broad approaches:`],
        ['ul', [
          `<b>現金流折現</b>：把預期股息或自由現金流折現，例如股息折現模型。`,
          `<b>相對估值</b>：用市盈率等倍數與同類公司比較。`,
          `<b>資產基礎</b>：以資產減負債估算，適合以資產為主的公司。`
        ], [
          `<b>Discounted cash flow</b>: discount expected dividends or free cash flows, as in the dividend discount model.`,
          `<b>Relative valuation</b>: compare multiples such as price-to-earnings with similar companies.`,
          `<b>Asset-based</b>: assets minus liabilities, suited to asset-heavy companies.`
        ]],
        ['h3', `股息折現模型`, `The dividend discount model`],
        ['p', `股票的價值可以看成所有將來股息的現值。如果股息每年以固定比率 g 永遠增長，就可以用戈登增長模型（Gordon growth model）計算：`,
              `A share's value can be seen as the present value of all its future dividends. If dividends grow at a constant rate g forever, the Gordon growth model gives:`],
        ['f', [`V<sub>0</sub> = D<sub>1</sub> ÷ (r − g)`, `V<sub>0</sub> = D<sub>1</sub> ÷ (r − g)`], `D₁ 是明年的股息，r 是要求回報率，r 必須大於 g`, `D₁ is next year's dividend and r the required return; r must exceed g`],
        ['ex', `例子：一隻穩定派息的股票`, `Example: a steady dividend payer`,
              `明年預計派息 2 元，股息每年增長 4%，要求回報 8%。V<sub>0</sub> = 2 ÷ (0.08 − 0.04) = 50 元。如果要求回報升至 9%，價值跌至 40 元；跌至 7%，價值升至約 66.67 元。假設的小改變，會令估值大幅變動。`,
              `Next year's dividend is expected to be $2, growing 4% a year, with an 8% required return. V<sub>0</sub> = 2 ÷ (0.08 − 0.04) = $50. If the required return rises to 9%, the value falls to $40; at 7%, it rises to about $66.67. Small changes in assumptions swing the value a lot.`],
        ['w', 'ddm', { d1: 2, r: 8, g: 4 }],
        ['h3', `估值倍數`, `Valuation multiples`],
        ['tbl', {
          head: [[`倍數`, `Multiple`], [`計算`, `Calculation`], [`常用於`, `Often used for`]],
          rows: [
            [[`市盈率`, `Price-to-earnings (P/E)`], [`股價 ÷ 每股盈利`, `Share price ÷ earnings per share`], [`盈利穩定的公司`, `Companies with steady earnings`]],
            [[`市賬率`, `Price-to-book (P/B)`], [`股價 ÷ 每股賬面值`, `Share price ÷ book value per share`], [`銀行、保險等以資產為主的公司`, `Asset-heavy firms such as banks and insurers`]],
            [[`市銷率`, `Price-to-sales (P/S)`], [`股價 ÷ 每股銷售額`, `Share price ÷ sales per share`], [`未有盈利的增長型公司`, `Growth companies without profits yet`]],
            [[`企業價值倍數`, `EV/EBITDA`], [`企業價值 ÷ 未計利息、稅項、折舊及攤銷前的盈利`, `Enterprise value ÷ earnings before interest, tax, depreciation and amortisation`], [`比較負債水平不同的公司`, `Comparing companies with different debt levels`]]
          ]
        }],
        ['ex', `例子：用市盈率比較`, `Example: comparing P/E ratios`,
              `某公司股價 60 元，每股盈利 4 元，市盈率是 15 倍；同業平均 18 倍。它可能被低估，也可能是市場預期它的增長較慢或風險較高。倍數只是起點，還要找出差異的原因。`,
              `A company's shares trade at $60 with earnings of $4 a share, a P/E of 15; the industry averages 18. It may be undervalued — or the market may expect slower growth or higher risk. A multiple is a starting point; you still need to explain the gap.`],
        ['warn', `比較倍數要找真正可比的公司：行業、增長、風險和會計方法都要相近。盈利是負數時市盈率沒有意義；一次性收益亦會扭曲倍數。`,
                 `Compare multiples only with genuinely comparable companies, similar in industry, growth, risk and accounting. A P/E means nothing when earnings are negative, and one-off gains distort multiples.`],
        ['key', `內在價值高於市價可能代表低估；股息折現模型 V₀ = D₁ ÷ (r − g) 對假設很敏感；倍數估值要與可比公司比較，並解釋差異。`,
                `Intrinsic value above the price may signal undervaluation; the dividend discount model V₀ = D₁ ÷ (r − g) is very sensitive to its inputs; multiples must be compared with true peers and the gaps explained.`]
      ]
    },
    {
      id: 'l4',
      title: [`投資股本證券的風險`, `Risks of investing in equity securities`],
      blocks: [
        ['p', `股票的回報不確定，價格可以大幅波動。主要的風險包括：`, `Share returns are uncertain and prices can swing widely. The main risks are:`],
        ['tbl', {
          head: [[`風險`, `Risk`], [`說明`, `What it means`]],
          rows: [
            [[`市場風險`, `Market risk`], [`整體經濟和市場下跌，幾乎所有股票都受影響`, `The whole economy or market falls, dragging nearly all shares`]],
            [[`公司特有風險`, `Company-specific risk`], [`管理不善、競爭、訴訟或產品失敗只影響個別公司`, `Poor management, competition, lawsuits or failed products hit one company`]],
            [[`行業風險`, `Industry risk`], [`政策、科技或商品價格改變影響整個行業`, `Policy, technology or commodity price changes hit a whole industry`]],
            [[`流動性風險`, `Liquidity risk`], [`小型股可能難以在不壓低價格的情況下賣出`, `Small shares may be hard to sell without pushing the price down`]],
            [[`貨幣風險`, `Currency risk`], [`持有外國股票時，匯率變動會影響以本國貨幣計的回報`, `Exchange rates change the home-currency return on foreign shares`]],
            [[`剩餘申索風險`, `Residual-claim risk`], [`公司倒閉時，股東排在最後，往往血本無歸`, `In a failure, shareholders are paid last and often get nothing`]]
          ]
        }],
        ['h3', `系統性與非系統性風險`, `Systematic and unsystematic risk`],
        ['p', `市場風險屬於系統性風險（systematic risk），無法透過分散投資消除；公司特有的風險屬於非系統性風險（unsystematic risk），持有足夠多不同的股票就可以大幅減低。所以市場只會為承擔系統性風險提供補償。`,
              `Market risk is systematic: diversification cannot remove it. Company-specific risk is unsystematic: holding enough different shares can largely eliminate it. That is why markets reward investors only for bearing systematic risk.`],
        ['ex', `例子：北電網絡`, `Example: Nortel Networks`,
              `2000 年科技泡沫高峰時，北電網絡（Nortel）一度佔當時多倫多股市主要指數（TSE 300）市值約三分之一。其後股價暴跌，公司在 2009 年申請破產保護。集中持有單一公司的投資者損失慘重；即使是追蹤指數的投資者，也因指數過度集中而大受影響。`,
              `At the peak of the tech bubble in 2000, Nortel Networks made up about a third of the value of Toronto's main index, then the TSE 300. Its shares then collapsed, and it filed for creditor protection in 2009. Investors concentrated in the company lost heavily — and even index investors were hit hard because the index itself was so concentrated.`],
        ['p', `試試把以下事件分為系統性或非系統性風險。`, `Sort these events into systematic or unsystematic risk.`],
        ['w', 'sort', {
          cats: [[`系統性風險`, `Systematic risk`], [`非系統性風險`, `Unsystematic risk`]],
          items: [
            { t: [`中央銀行意外大幅加息`, `The central bank raises rates sharply and unexpectedly`], c: 0, x: [`利率影響整個市場。`, `Interest rates affect the whole market.`] },
            { t: [`某公司的行政總裁因醜聞辭職`, `A company's CEO resigns over a scandal`], c: 1, x: [`只影響這間公司。`, `It affects that company only.`] },
            { t: [`經濟陷入衰退`, `The economy falls into recession`], c: 0, x: [`衰退打擊大部分公司。`, `A recession hurts most companies.`] },
            { t: [`一間藥廠的新藥臨床試驗失敗`, `A drug maker's new drug fails its clinical trial`], c: 1, x: [`這是公司特有的事件。`, `This is a company-specific event.`] },
            { t: [`全球疫情令各地市場同時下跌`, `A global pandemic sends markets everywhere down at once`], c: 0, x: [`影響全球市場，難以分散。`, `It hits markets worldwide and cannot be diversified away.`] },
            { t: [`一間工廠發生火災，停產三個月`, `A fire halts production at one factory for three months`], c: 1, x: [`只影響個別公司。`, `It affects a single company.`] }
          ]
        }],
        ['key', `股票的風險包括市場、公司、行業、流動性和貨幣風險；分散投資可以消除非系統性風險，但不能消除系統性風險。`,
                `Equity risks include market, company, industry, liquidity and currency risk; diversification removes unsystematic risk but not systematic risk.`]
      ]
    },
    {
      id: 'l5',
      title: [`公司行動`, `Corporate actions`],
      blocks: [
        ['p', `公司行動（corporate action）是由公司發起、會影響其證券的事件。有些只改變股數和每股價格，不改變股東的總價值；有些則會改變價值或擁有權。按下面的按鈕了解主要類型。`,
              `A corporate action is an event started by a company that affects its securities. Some change only the number of shares and the price per share, leaving shareholders' total value unchanged; others change value or ownership. Use the buttons below to explore the main types.`],
        ['w', 'tabs', {
          tabs: [
            { t: [`現金股息`, `Cash dividends`], body: [
              [`董事會宣佈派息後有幾個重要日子：宣佈日、除息日、記錄日和派息日。在除息日或之後買入的投資者，不會收到這次股息。`, `After the board declares a dividend there are several key dates: declaration, ex-dividend, record and payment. Investors who buy on or after the ex-dividend date do not receive that dividend.`],
              [`除息日開市時，股價通常大約下跌股息的金額，因為新買家不再享有這筆現金。`, `On the ex-dividend date the share usually opens lower by about the dividend, since new buyers no longer get that cash.`]
            ], ex: [`股價 50 元，每股派息 0.50 元：除息日的參考價約為 49.50 元，股東的總價值不變——只是一部分由股票變成現金。`, `A $50 share pays a $0.50 dividend: on the ex-date the reference price is about $49.50. Shareholders' total value is unchanged; part of it has simply turned from shares into cash.`] },
            { t: [`股票股息`, `Stock dividends`], body: [
              [`公司以新股代替現金派發，例如每持有 100 股送 5 股。股數增加，每股價格相應下降，總價值不變。`, `The company pays in new shares instead of cash, for example 5 new shares for every 100 held. The share count rises and the price falls proportionally, so total value is unchanged.`]
            ] },
            { t: [`拆股與合股`, `Splits and reverse splits`], body: [
              [`拆股（stock split）把一股分成多股，令每股價格降低，方便買賣。合股（reverse split）則把多股合併為一股，通常用於股價過低的公司。`, `A stock split divides each share into several, lowering the price per share and making it easier to trade. A reverse split combines several shares into one, usually at companies whose price has fallen very low.`]
            ], ex: [`一拆二：持有 100 股、每股 80 元，拆股後變成 200 股、每股 40 元，總值仍是 8,000 元。`, `A 2-for-1 split: 100 shares at $80 become 200 shares at $40; the holding is still worth $8,000.`] },
            { t: [`股份回購`, `Share buybacks`], body: [
              [`公司用現金在市場上買回自己的股份並註銷，流通股數減少，每股盈利因此上升。這是除派息以外，把現金退還股東的另一種方法。`, `The company uses cash to buy back and cancel its own shares; fewer shares outstanding means higher earnings per share. It is an alternative to dividends for returning cash to shareholders.`],
              [`在加拿大，上市公司常以「正常程序發行人收購」（normal course issuer bid, NCIB）在交易所逐步回購股份。`, `In Canada, listed companies often buy back shares gradually on the exchange through a normal course issuer bid (NCIB).`]
            ] },
            { t: [`合併、收購與分拆`, `Mergers, acquisitions and spin-offs`], body: [
              [`收購時，目標公司的股東可能收到現金、收購方的股份，或兩者的組合。`, `In an acquisition, the target's shareholders may receive cash, shares of the buyer, or a mix.`],
              [`分拆（spin-off）把一個業務獨立成新公司，並把新公司的股份按比例派給現有股東。`, `A spin-off separates a business into a new company and distributes its shares to existing shareholders in proportion.`]
            ] }
          ]
        }],
        ['ca', `加拿大和美國的股票自 2024 年 5 月改為 T+1 交收後，一般現金股息的除息日與記錄日變成同一日。`,
              `Since Canadian and US shares moved to T+1 settlement in May 2024, the ex-dividend date for regular cash dividends falls on the same day as the record date.`],
        ['dev', `交易和登記系統必須處理公司行動：拆股要調整持倉股數和歷史價格，股息要計入應收現金。股票掉期和總回報掉期（TRS）亦一樣——標的派息會產生需要轉付的股息現金流，拆股則要調整合約股數。詳見<a href="extras/trs.html">延伸專題「TRS 由淺入深」</a>。`,
                `Trading and booking systems must process corporate actions: a split means adjusting position quantities and historical prices, and a dividend means booking cash receivable. Equity swaps and total return swaps are no different — a dividend on the underlying creates a cash flow to pass through, and a split means adjusting the contract's share quantity. See the <a href="extras/trs.html">extra topic on total return swaps</a>.`],
        ['key', `股息、股票股息、拆股和合股主要改變現金與股數的分佈，不改變總價值；回購減少股數、提高每股盈利；收購和分拆會改變擁有權。`,
                `Dividends, stock dividends, splits and reverse splits mainly reshuffle cash and share counts without changing total value; buybacks reduce shares and lift earnings per share; mergers and spin-offs change what shareholders own.`]
      ]
    }
  ],
  quiz: [
    [`以下哪一項屬於股本證券？`, `Which of these is an equity security?`,
      [[`國庫券`, `A treasury bill`], [`優先股`, `A preferred share`], [`利率掉期`, `An interest rate swap`]], 1,
      `優先股雖然股息固定，法律上仍然代表公司的擁有權。`, `Despite its fixed dividend, a preferred share legally represents ownership.`],
    [`公司清盤時，普通股股東排在甚麼位置？`, `Where do common shareholders rank in a liquidation?`,
      [[`最後`, `Last`], [`最先`, `First`], [`與債權人相同`, `Equal with creditors`]], 0,
      `普通股股東擁有剩餘申索權，在所有債權人和優先股股東之後。`, `They hold the residual claim, after all creditors and preferred shareholders.`],
    [`累積優先股的特點是？`, `What is special about cumulative preferred shares?`,
      [[`持有人可以在股東大會上投票`, `Holders can vote at shareholder meetings`], [`股息會隨公司盈利無限上升`, `The dividend rises without limit as profits grow`], [`欠派股息須先補發，才派普通股息`, `Missed dividends must be paid before common ones`]], 2,
      `累積條款保障優先股股東不會永久失去未派的股息。`, `The cumulative feature means unpaid dividends are not lost for good.`],
    [`明年股息 3 元，增長率 5%，要求回報 10%，用戈登增長模型計算的價值是？`, `Next year's dividend is $3, growth is 5% and the required return 10%. What is the Gordon growth value?`,
      [[`60 元`, `$60`], [`30 元`, `$30`], [`20 元`, `$20`]], 0,
      `3 ÷ (0.10 − 0.05) = 60 元。`, `3 ÷ (0.10 − 0.05) = $60.`],
    [`哪一種估值倍數最適合比較銀行？`, `Which multiple is most often used to compare banks?`,
      [[`市銷率`, `Price-to-sales`], [`市賬率`, `Price-to-book`], [`EV/EBITDA`, `EV/EBITDA`]], 1,
      `銀行的資產和負債以金融工具為主，賬面值較有意義。`, `A bank's balance sheet is mostly financial instruments, so book value is meaningful.`],
    [`分散投資可以大幅減低哪一種風險？`, `Diversification can largely remove which risk?`,
      [[`市場風險`, `Market risk`], [`利率上升的影響`, `The effect of rising interest rates`], [`公司特有風險`, `Company-specific risk`]], 2,
      `公司特有的風險屬非系統性，持有多隻股票可以互相抵銷。`, `Company-specific risk is unsystematic and offsets across many holdings.`],
    [`持有 100 股、每股 80 元，一拆四之後會怎樣？`, `You hold 100 shares at $80. After a 4-for-1 split you have…`,
      [[`400 股，每股約 20 元`, `400 shares at about $20`], [`100 股，每股 20 元`, `100 shares at $20`], [`400 股，每股 80 元`, `400 shares at $80`]], 0,
      `股數乘以 4，每股價格除以 4，總值仍是 8,000 元。`, `Shares multiply by 4 and the price divides by 4; the total stays $8,000.`],
    [`股份回購通常會令每股盈利怎樣變化？`, `What does a share buyback usually do to earnings per share?`,
      [[`下降`, `It falls`], [`上升`, `It rises`], [`不變`, `No change`]], 1,
      `盈利不變而股數減少，每股盈利就會上升。`, `With the same earnings spread over fewer shares, EPS rises.`]
  ],
  terms: [
    [`投資工具`, `Investment instrument`, `讓持有人取得現金流或價值的合約或權益。`, `A contract or claim entitling its holder to cash flows or value.`],
    [`現金等價物`, `Cash equivalent`, `極短期、流動性極高、幾乎沒有價格風險的投資。`, `A very short-term, highly liquid investment with almost no price risk.`],
    [`普通股`, `Common share`, `代表公司擁有權、有投票權和剩餘申索權的股份。`, `A share representing ownership, with votes and the residual claim.`],
    [`優先股`, `Preferred share`, `股息固定並優先於普通股的股份，通常沒有投票權。`, `A share with a fixed dividend paid ahead of common dividends, usually without votes.`],
    [`剩餘申索權`, `Residual claim`, `在償還所有債務後分配剩餘資產的權利。`, `The right to whatever is left after all debts are paid.`],
    [`有限責任`, `Limited liability`, `股東最大的損失是投入的資金。`, `Shareholders can lose no more than they invested.`],
    [`雙重股權結構`, `Dual-class structure`, `不同類別股份有不同投票權的安排。`, `An arrangement where share classes carry different voting rights.`],
    [`存託憑證`, `Depositary receipt`, `代表外國公司股份、在本地交易所買賣的證書。`, `A certificate representing foreign shares, traded on a local exchange.`],
    [`內在價值`, `Intrinsic value`, `根據基本因素估算的證券價值。`, `A security's value estimated from its fundamentals.`],
    [`股息折現模型`, `Dividend discount model`, `以將來股息的現值估算股票價值。`, `Valuing a share as the present value of its future dividends.`],
    [`市盈率`, `Price-to-earnings ratio (P/E)`, `股價除以每股盈利。`, `Share price divided by earnings per share.`],
    [`系統性風險`, `Systematic risk`, `影響整個市場、不能分散的風險，又稱市場風險。中文常與金融體系的 systemic risk 同名，要按上文分辨。`, `Market-wide risk that cannot be diversified away, also called market risk. Not to be confused with systemic risk to the financial system; Chinese often uses the same term for both.`],
    [`非系統性風險`, `Unsystematic risk`, `個別公司或行業特有、可以分散的風險。`, `Risk specific to a company or industry that diversification can remove.`],
    [`公司行動`, `Corporate action`, `由公司發起、影響其證券的事件。`, `An event started by a company that affects its securities.`],
    [`除息日`, `Ex-dividend date`, `當日或之後買入的投資者不會收到該次股息。`, `Buyers on or after this date do not receive the dividend.`],
    [`拆股`, `Stock split`, `把一股分成多股，每股價格相應下降。`, `Dividing each share into several, with the price falling in proportion.`],
    [`股份回購`, `Share buyback`, `公司買回並註銷自己的股份。`, `A company buying back and cancelling its own shares.`]
  ]
});
