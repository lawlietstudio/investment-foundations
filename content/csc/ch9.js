/* CSC · Section 3 · Chapter 9 — Equity Transactions (original content) */
IF.addModule({
  id: 'ch9',
  intro: [
    `買賣股票看似只是按一個按鈕，背後卻涉及戶口的種類、借錢買股的規則、沽空的機制、各種指令，以及交收的程序。本章介紹現金戶口和保證金戶口、保證金交易和追加保證金、沽空，以及指令怎樣在交易場所成交和交收。`,
    `Buying or selling shares can look like pressing a button, but behind it lie account types, rules for buying on borrowed money, the mechanics of short selling, a range of order types, and the settlement process. This chapter covers cash and margin accounts, margin transactions and margin calls, short selling, and how orders are executed and settled.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`戶口的種類`, `Types of accounts`],
      blocks: [
        ['p', `客戶開戶時，顧問要填寫開戶申請表，收集認識你的客戶資料（第 3 章），並與客戶確定戶口的種類。戶口種類決定客戶怎樣付款、可否借錢，以及稅務處理。`,
              `When a client opens an account, the advisor completes the new account application, gathering know-your-client information (Chapter 3), and agrees with the client on the type of account. The type decides how the client pays, whether they can borrow, and how the account is taxed.`],
        ['h3', `現金戶口`, `Cash accounts`],
        ['p', `在<b>現金戶口</b>中，客戶必須在交收日之前全數支付買入證券的款項；賣出時，交易商在交收日把款項存入戶口。自 2024 年 5 月起，加拿大大部分股票和債券交易在成交後一個營業日（T+1）交收。機構投資者常用<b>交收付款戶口</b>（delivery against payment，DAP；賣方則稱 receive versus payment，RVP）：證券由託管銀行在交收時交付，同時收取款項。`,
              `In a <b>cash account</b>, the client must pay in full for purchases by settlement date; on a sale, the dealer credits the proceeds on settlement date. Since May 2024, most Canadian share and bond trades settle one business day after the trade (T+1). Institutions often use <b>delivery against payment (DAP)</b> accounts (receive versus payment, RVP, for sales): securities are delivered by the custodian bank at settlement in exchange for payment.`],
        ['h3', `保證金戶口`, `Margin accounts`],
        ['p', `在<b>保證金戶口</b>中，客戶只需支付部分款項，其餘向交易商借入，以戶口內的證券作抵押。客戶支付的部分稱為<b>保證金</b>（margin），借入的部分稱為<b>借方結餘</b>（debit balance），交易商會收取利息。開立保證金戶口要簽署保證金協議，授權交易商以客戶的證券作抵押再借錢（稱為抵押再質押，hypothecation），並在客戶未能補交保證金時，毋須通知便可賣出證券。`,
              `In a <b>margin account</b>, the client pays only part of the cost and borrows the rest from the dealer, with the account's securities as collateral. The part the client pays is the <b>margin</b>; the part borrowed is the <b>debit balance</b>, on which the dealer charges interest. Opening a margin account means signing a margin agreement that lets the dealer pledge the client's securities to borrow money itself (hypothecation) and sell them without notice if the client fails to meet a margin call.`],
        ['h3', `其他戶口`, `Other accounts`],
        ['ul', [`<b>註冊戶口</b>：例如 RRSP、TFSA、FHSA、RESP 和 RRIF，享有稅務優惠，一般不可以借錢買入或沽空（第 24 章）。`,
                `<b>全權委託戶口</b>（discretionary 或 managed account）：客戶以書面授權，讓合資格的顧問或投資組合經理毋須每次徵求同意便可交易。`,
                `<b>聯名戶口</b>：兩人或以上共同持有。<b>有生存者權利的聯名戶口</b>（joint tenancy with right of survivorship）在一人去世時歸生存者所有；<b>分權共有</b>（tenants in common）則各人的份額歸入自己的遺產。`,
                `<b>其他</b>：公司、信託、合夥和投資俱樂部戶口，要提供額外文件，例如董事會決議授權誰可以落單。`,
                `<b>收費制戶口</b>：按資產收費而不是逐筆收取佣金（第 25 章）。`],
               [`<b>Registered accounts</b>: such as RRSPs, TFSAs, FHSAs, RESPs and RRIFs, with tax advantages; buying on margin and short selling are generally not allowed (Chapter 24).`,
                `<b>Discretionary (managed) accounts</b>: the client authorises in writing a qualified advisor or portfolio manager to trade without asking each time.`,
                `<b>Joint accounts</b>: held by two or more people. With <b>joint tenancy with right of survivorship</b>, the account passes to the survivor when one owner dies; with <b>tenants in common</b>, each owner's share goes to their own estate.`,
                `<b>Others</b>: corporate, trust, partnership and investment club accounts, which need extra documents, such as a board resolution saying who may place orders.`,
                `<b>Fee-based accounts</b>: charged by assets rather than by commission per trade (Chapter 25).`]],
        ['w', 'sort', {
          title: [`哪一種戶口最合適？`, `Which account fits best?`],
          cats: [[`現金戶口`, `Cash account`], [`保證金戶口`, `Margin account`], [`全權委託戶口`, `Discretionary account`], [`有生存者權利的聯名戶口`, `Joint account with survivorship`]],
          items: [
            { t: [`一對夫婦希望其中一人去世時，戶口直接歸另一人所有。`, `A couple want the account to pass straight to one if the other dies.`], c: 3, x: [`生存者權利令資產毋須經遺產程序便轉給生存者。`, `The right of survivorship passes the assets to the survivor without going through the estate.`] },
            { t: [`客戶想借錢增加持股，並明白虧損會被放大。`, `A client wants to borrow to buy more shares and understands losses are magnified.`], c: 1, x: [`借錢買證券要用保證金戶口，並簽署保證金協議。`, `Buying securities with borrowed money requires a margin account and a margin agreement.`] },
            { t: [`客戶經常出差，希望經理毋須每次問他便可以按投資政策調整組合。`, `A client travels a lot and wants the manager to adjust the portfolio under his investment policy without asking each time.`], c: 2, x: [`要以書面授權，並由合資格的人士管理。`, `This needs written authority and a qualified manager.`] },
            { t: [`客戶每次都全數付款買入股票，不想借錢。`, `A client always pays in full for shares and does not want to borrow.`], c: 0, x: [`現金戶口在交收日前全數付款。`, `A cash account is paid in full by settlement.`] }
          ]
        }]
      ]
    },
    {
      id: 'l2',
      title: [`保證金交易`, `Margin transactions`],
      blocks: [
        ['p', `用保證金買入股票，是以借來的錢增加投資，即<b>槓桿</b>。股價上升時，回報按投入的保證金計算會被放大；股價下跌時，虧損同樣被放大，而且借款和利息仍然要還。`,
              `Buying shares on margin uses borrowed money to increase the investment: <b>leverage</b>. When the price rises, the return on the margin put up is magnified; when it falls, the loss is magnified just as much, and the loan and interest must still be repaid.`],
        ['h3', `保證金要求`, `Margin requirements`],
        ['p', `CIRO 訂立最低的保證金要求，交易商可以要求更高。上市股票的基本要求按股價分級，股價越低、風險越高，客戶要付的比例越大：`,
              `CIRO sets minimum margin requirements, which dealers may raise. For listed shares the basic requirement is tiered by price: the lower the price and the higher the risk, the bigger the share the client must pay:`],
        ['tbl', {
          head: [[`股價（每股）`, `Share price`], [`客戶要付的保證金（佔市值）`, `Margin the client pays (of market value)`], [`最多可借（佔市值）`, `Most that can be borrowed`]],
          rows: [
            [[`2.00 元或以上`, `$2.00 and over`], `50%`, `50%`],
            [[`1.75 至 1.99 元`, `$1.75 to $1.99`], `60%`, `40%`],
            [[`1.50 至 1.74 元`, `$1.50 to $1.74`], `80%`, `20%`],
            [[`1.50 元以下`, `Under $1.50`], `100%`, `0%`],
            [[`可享減低保證金的證券`, `Securities eligible for reduced margin`], `30%`, `70%`]
          ]
        }],
        ['p', `<b>可享減低保證金的證券</b>是 CIRO 每季公佈名單上、流動性高而價格波動較低的大型股票，客戶只需付 30%。`,
              `<b>Securities eligible for reduced margin</b> are large, liquid, less volatile stocks on a list CIRO publishes quarterly; for these the client pays only 30%.`],
        ['h3', `追加保證金`, `Margin calls`],
        ['p', `股價下跌時，證券的<b>貸款價值</b>（市值乘以可借的比例）亦下跌。如果借方結餘超過現時的貸款價值，戶口便出現<b>保證金不足</b>（margin deficiency），交易商會要求客戶補交差額，這就是<b>追加保證金通知</b>（margin call）。客戶可以存入現金、存入其他證券，或者賣出部分證券；如果未能及時補交，交易商可以毋須通知便賣出證券。`,
              `When the price falls, the securities' <b>loan value</b> (market value times the share that may be borrowed) falls too. If the debit balance exceeds the current loan value, the account has a <b>margin deficiency</b> and the dealer asks the client to make up the difference: a <b>margin call</b>. The client can deposit cash, deposit other securities or sell some holdings; if the call is not met in time, the dealer may sell the securities without notice.`],
        ['ex', `例子：股價下跌引發追加保證金`, `Example: a falling price triggers a margin call`,
              `客戶以每股 20 元買入 1,000 股，保證金比率 50%：總值 20,000 元，客戶付 10,000 元，借入 10,000 元。股價跌至 16 元時，市值 16,000 元，貸款價值只有 16,000 × 50% = 8,000 元，但借款仍是 10,000 元，所以要補交 2,000 元。股價升至 24 元時，市值 24,000 元，貸款價值 12,000 元，比借款多 2,000 元，客戶可以再借這筆錢。`,
              `A client buys 1,000 shares at $20 with 50% margin: cost $20,000, the client pays $10,000 and borrows $10,000. At $16 the market value is $16,000 and the loan value only $16,000 × 50% = $8,000, but the loan is still $10,000, so $2,000 must be paid in. At $24 the value is $24,000 and the loan value $12,000, $2,000 more than the loan, which the client could borrow again.`],
        ['w', 'cmargin', { title: [`保證金戶口：股價變動之後`, `A margin account after the price moves`], n: 1000, p0: 20, m: 50, p1: 16 }],
        ['warn', `保證金不只放大虧損，股價急跌時還可能被迫在最差的時候賣出，令紙上虧損變成實際虧損；虧損甚至可以超過客戶最初投入的保證金。保證金戶口只適合明白風險、有能力承受損失和隨時補倉的客戶。`,
                 `Margin does more than magnify losses: in a sharp fall the client may be forced to sell at the worst moment, turning paper losses into real ones, and losses can even exceed the margin originally put up. Margin accounts suit only clients who understand the risks and can bear losses and meet calls at short notice.`]
      ]
    },
    {
      id: 'l3',
      title: [`沽空`, `Short selling`],
      blocks: [
        ['p', `<b>沽空</b>（short selling）是賣出自己沒有的證券：投資者向交易商借入股票賣出，期望日後以較低價格買回（稱為平倉，covering the short），再把股票還給借出人，從中賺取差價。沽空者預期股價下跌，也可以用沽空來對沖手上持倉的風險。`,
              `<b>Short selling</b> is selling a security one does not own: the investor borrows shares through the dealer and sells them, hoping to buy them back later at a lower price (covering the short) and return them to the lender, keeping the difference. Short sellers expect the price to fall, or use short positions to hedge other holdings.`],
        ['ol', [`在保證金戶口落一張沽空指令，交易商安排借入股票。`,
                `股票在市場賣出，賣出所得存入戶口，但不可以提走；客戶另外要存入保證金。`,
                `持倉期間，如果公司派息，沽空者要向借出人支付相同金額。`,
                `日後在市場買回股票，還給借出人；買入價低於賣出價就有利潤，反之則虧損。`],
               [`Place a short sale order in a margin account; the dealer arranges to borrow the shares.`,
                `The shares are sold in the market; the proceeds stay in the account and cannot be withdrawn, and the client deposits extra margin.`,
                `While the position is open, the short seller must pay the lender any dividends the company pays.`,
                `Later, the shares are bought back in the market and returned to the lender; buying below the sale price gives a profit, above it a loss.`]],
        ['h3', `沽空的保證金`, `Margin on short sales`],
        ['p', `因為股價理論上可以無限上升，沽空的潛在虧損沒有上限，所以沽空要求的保證金較高。股價 2.00 元或以上的股票，客戶除了沽空所得之外，還要存入相等於市值 50% 的保證金，即戶口要有市值 150% 的資金；可享減低保證金的股票則為 30%。股價較低的股票有另外的最低要求：1.50 至 1.99 元的股票每股要有 3.00 元；0.25 至 1.49 元的股票要有市值的 200%。股價上升時，所需的保證金隨之增加，同樣可能引發追加保證金。`,
              `Because a share price can in theory rise without limit, the potential loss on a short sale is unlimited, so margin on shorts is higher. For shares priced at $2.00 or more, besides the sale proceeds the client must deposit margin of 50% of market value, so the account must hold 150% of the value; for securities eligible for reduced margin it is 30%. Lower-priced shares have other minimums: $3.00 a share for shares at $1.50 to $1.99, and 200% of market value for shares at $0.25 to $1.49. As the price rises, the margin required rises too and can trigger margin calls.`],
        ['ex', `例子：沽空的盈虧`, `Example: profit and loss on a short sale`,
              `投資者以每股 40 元沽空 500 股，收到 20,000 元，再存入 10,000 元保證金。三個月後股價跌至 32 元，他以 16,000 元買回平倉，賺 4,000 元（未計佣金、借股費用和期間要付的股息）。如果股價反而升至 50 元，他要用 25,000 元買回，虧損 5,000 元；股價升得越高，虧損越大。`,
              `An investor shorts 500 shares at $40, receiving $20,000, and deposits $10,000 of margin. Three months later the price is $32 and he buys back for $16,000, making $4,000 (before commissions, borrowing fees and any dividends paid meanwhile). If the price had instead risen to $50, buying back would cost $25,000, a $5,000 loss; the higher the price goes, the bigger the loss.`],
        ['ul', [`<b>無上限的虧損</b>：股價上升沒有上限。`,
                `<b>收回股票</b>：借出人可以要求歸還股票，沽空者可能被迫在不利的時候平倉。`,
                `<b>軋空</b>（short squeeze）：很多沽空者同時急於買回，推高股價，令虧損擴大。`,
                `<b>成本</b>：借股費用、保證金利息和要補付的股息。`],
               [`<b>Unlimited loss</b>: there is no ceiling on how high a price can go.`,
                `<b>Recall</b>: the lender can ask for the shares back, forcing the short seller to cover at a bad time.`,
                `<b>Short squeeze</b>: many short sellers rushing to buy back at once push the price up and enlarge their losses.`,
                `<b>Costs</b>: borrowing fees, interest on margin and dividends that must be paid over.`]],
        ['p', `監管方面，沽空指令必須在落單時標明為沽空，讓市場和監管機構可以監察；交易商落單前，要合理肯定可以借到股票在交收日交收，不可以進行「無券沽空」。沽空亦有正面作用：它增加流動性，並讓對公司前景負面的意見反映在股價上。`,
              `On the regulatory side, short sale orders must be marked as shorts when entered so markets and regulators can monitor them, and the dealer must be reasonably sure it can borrow the shares for settlement before entering the order: "naked" short selling is not allowed. Short selling also has benefits: it adds liquidity and lets negative views about a company show up in its price.`]
      ]
    },
    {
      id: 'l4',
      title: [`指令、交易和交收`, `Orders, trading and settlement`],
      blocks: [
        ['h3', `指令的種類`, `Kinds of orders`],
        ['tbl', {
          head: [[`指令`, `Order`], [`做法`, `What it does`]],
          rows: [
            [[`市價盤`, `Market order`], [`以當時最好的價格立即成交；保證成交，但不保證價格`, `Fills at once at the best price available; execution is assured, the price is not`]],
            [[`限價盤`, `Limit order`], [`只以指定價格或更好的價格成交；保證價格，但不保證成交`, `Fills only at the set price or better; the price is assured, execution is not`]],
            [[`止蝕盤`, `Stop-loss order`], [`股價跌至觸發價時變成市價盤賣出，用來限制虧損；急跌時成交價可能遠低於觸發價`, `Becomes a market order to sell when the price falls to the trigger, to limit losses; in a sharp drop it may fill well below the trigger`]],
            [[`止蝕限價盤`, `Stop-limit order`], [`觸發後變成限價盤，避免以過低的價格成交，但可能完全不成交`, `Becomes a limit order once triggered, avoiding a fill at too low a price but possibly not filling at all`]],
            [[`即日盤和取消前有效盤`, `Day and good-till-cancelled`], [`即日盤在當天收市時失效；取消前有效盤一直有效，直至成交、取消或到達交易商設定的期限`, `A day order expires at the close; a good-till-cancelled order stays open until filled, cancelled or the dealer's time limit`]],
            [[`全數或取消盤`, `Fill or kill`], [`必須立即全數成交，否則整張取消`, `Must fill immediately in full, or it is cancelled`]],
            [[`全部或不要盤`, `All or none`], [`要一次過全數成交，不接受部分成交，但毋須立即`, `Must fill in full in one go, with no partial fills, though not necessarily at once`]]
          ]
        }],
        ['p', `股票以<b>每手</b>（board lot）為單位買賣。在多倫多證券交易所，股價 1.00 元或以上的股票每手 100 股；0.10 至 0.99 元的每手 500 股；0.10 元以下的每手 1,000 股。不足一手的稱為<b>碎股</b>（odd lot）。`,
              `Shares trade in <b>board lots</b>. On the Toronto Stock Exchange a board lot is 100 shares for stocks at $1.00 or more, 500 shares for those at $0.10 to $0.99, and 1,000 shares for those under $0.10. Anything less than a board lot is an <b>odd lot</b>.`],
        ['w', 'book', { title: [`指令怎樣在指令簿成交`, `How orders fill against the order book`], bids: [[24.98, 600], [24.97, 1200], [24.95, 2000], [24.92, 1500], [24.90, 3000]], asks: [[25.00, 500], [25.01, 900], [25.03, 1500], [25.05, 2500], [25.10, 4000]], qty: 2000, limit: 25.01 }],
        ['p', `多倫多證券交易所的正常交易時間是東岸時間上午 9 時 30 分至下午 4 時。開市前，交易所收集指令並以<b>開市競價</b>決定開市價；收市時亦有<b>收市競價</b>，很多機構和指數基金在收市價成交。`,
              `The Toronto Stock Exchange's regular session runs from 9:30 a.m. to 4:00 p.m. Eastern time. Before the open, the exchange collects orders and sets the opening price in an <b>opening auction</b>; there is also a <b>closing auction</b>, and many institutions and index funds trade at the closing price.`],
        ['h3', `由落單到交收`, `From order to settlement`],
        ['ol', [`客戶向顧問或網上平台落單；顧問確認指令合適（只執行指令戶口則由客戶自行決定）。`,
                `交易商的系統檢查戶口是否有足夠的現金或保證金，再把指令送到交易場所。`,
                `指令成交後，交易商會盡快（通常不遲於下一個營業日）向客戶發出<b>成交確認書</b>，列明成交日、交收日、證券、數量、價格、佣金和淨額。`,
                `在交收日（T+1），買方付款、賣方交付證券，通過 CDS 以電子記帳方式完成。`],
               [`The client places the order with an advisor or online; the advisor checks it is suitable (in an order-execution-only account the decision is the client's).`,
                `The dealer's systems check that the account has enough cash or margin and route the order to a marketplace.`,
                `Once it fills, the dealer promptly sends the client a <b>trade confirmation</b>, usually by the next business day, showing the trade date, settlement date, security, quantity, price, commission and net amount.`,
                `On settlement date (T+1), the buyer pays and the seller delivers, done electronically by book entry through CDS.`]],
        ['p', `大部分客戶的證券以交易商的名義（稱為「街名」，street name）登記並存放在 CDS，客戶仍然是實益擁有人，享有股息和投票權。這樣買賣時毋須交收實體股票，亦方便以證券作保證金抵押。`,
              `Most clients' securities are registered in the dealer's name ("street name") and held at CDS, while the client remains the beneficial owner with the dividends and votes. This avoids handling paper certificates when trading and makes it easy to use securities as margin collateral.`],
        ['dev', `由客戶指令到交收，每一步都有對應的系統和訊息：指令管理系統（OMS）檢查戶口和限額，經 FIX 協議把指令送到交易場所，成交回報更新持倉和保證金，再產生確認書和交收指示送到 CDS。T+1 縮短了發現和修正錯誤的時間，所以自動化的對帳和例外處理變得更加重要。`,
                `Each step from client order to settlement has its own systems and messages: the order management system (OMS) checks the account and limits, sends the order to the marketplace over FIX, fills update positions and margin, and confirmations and settlement instructions go out to CDS. T+1 leaves less time to find and fix errors, so automated reconciliation and exception handling matter more than ever.`]
      ]
    }
  ],
  quiz: [
    [`在現金戶口買入股票，客戶最遲要在甚麼時候付清款項？`, `When must a client pay for shares bought in a cash account?`,
      [[`成交後五個營業日內`, `Within five business days of the trade`], [`在交收日，即一般的 T+1`, `By settlement date, normally T+1`], [`在下一次收到月結單時`, `When the next monthly statement arrives`], [`賣出這批股票的時候`, `When the shares are later sold`]], 1,
      `現金戶口要在交收日前全數付款；自 2024 年 5 月起，加拿大大部分股票交易在 T+1 交收。`,
      `A cash account must be paid in full by settlement date; since May 2024 most Canadian share trades settle T+1.`],
    [`一對夫婦開立聯名戶口，希望其中一人去世時，戶口直接歸生存的一方所有。他們應選擇：`, `A couple open a joint account and want it to go straight to the survivor if one dies. They should choose:`,
      [[`分權共有的聯名戶口`, `A joint account as tenants in common`], [`全權委託的管理戶口`, `A discretionary managed account`], [`有生存者權利的聯名戶口`, `Joint tenancy with survivorship rights`], [`兩個各自獨立的現金戶口`, `Two separate individual cash accounts`]], 2,
      `有生存者權利的聯名戶口在一人去世時歸生存者；分權共有則各人的份額歸入各自的遺產。`,
      `With joint tenancy with right of survivorship the account passes to the survivor; with tenants in common each share goes to the owner's estate.`],
    [`客戶在保證金戶口以每股 10 元買入 2,000 股（保證金 50%）。股價跌至 8 元時，他要補交多少保證金？`, `A client buys 2,000 shares at $10 on 50% margin. If the price falls to $8, how much margin must he add?`,
      [[`2,000 元`, `$2,000`], [`4,000 元`, `$4,000`], [`1,000 元`, `$1,000`], [`不用補交`, `None`]], 0,
      `借款 = 20,000 × 50% = 10,000 元。股價 8 元時市值 16,000 元，貸款價值 = 16,000 × 50% = 8,000 元；借款比貸款價值多 2,000 元，要補交。`,
      `Loan = $20,000 × 50% = $10,000. At $8 the value is $16,000 and the loan value $16,000 × 50% = $8,000; the loan exceeds it by $2,000, which must be added.`],
    [`股價 1.60 元的上市股票（不在減低保證金名單上），客戶以保證金買入，最多可以借多少？`, `For a listed share at $1.60 not on the reduced-margin list, how much of the cost can a client borrow?`,
      [[`50%`, `50%`], [`40%`, `40%`], [`70%`, `70%`], [`20%`, `20%`]], 3,
      `1.50 至 1.74 元的股票，客戶要付 80% 保證金，最多只可以借 20%。股價越低，保證金要求越高。`,
      `For shares at $1.50 to $1.74 the client must put up 80%, so at most 20% can be borrowed. The lower the price, the higher the margin.`],
    [`以下哪項是沽空者面對而買入股票的投資者不會面對的風險？`, `Which risk does a short seller face that a buyer of shares does not?`,
      [[`公司倒閉，股票變得一文不值`, `The company fails and the shares become worthless`], [`虧損理論上沒有上限`, `Losses are in theory unlimited`], [`股價下跌令虧損增加`, `A falling price increases the loss`], [`收不到公司派發的股息`, `Not receiving the company's dividends`]], 1,
      `股價可以無限上升，所以沽空的虧損沒有上限；買入股票最多損失投入的金額。公司倒閉對沽空者反而有利。`,
      `A share price can rise without limit, so a short seller's loss has no ceiling; a buyer can lose at most what was invested. A company failure would actually help the short seller.`],
    [`持有沽空倉位期間，公司派發每股 0.50 元股息。沽空者要：`, `While a short position is open, the company pays a $0.50 dividend. The short seller must:`,
      [[`收取這筆股息，因為他賣出了股票`, `Receive the dividend, since he sold the shares`], [`甚麼也不用做`, `Do nothing`], [`向借出人支付相同的金額`, `Pay the same amount to the share lender`], [`立即平倉`, `Cover the short at once`]], 2,
      `沽空者借入的股票屬借出人所有，借出人應得的股息由沽空者支付。這是沽空的成本之一。`,
      `The borrowed shares belong to the lender, who is owed the dividend, so the short seller pays it. It is one of the costs of shorting.`],
    [`投資者以每股 30 元持有股票，想在股價跌至 27 元時自動賣出以限制虧損，但不願意以低於 26.50 元的價格成交。他應落哪一種指令？`, `An investor holding shares at $30 wants to sell automatically if the price falls to $27 to limit losses, but not at less than $26.50. Which order fits?`,
      [[`止蝕限價盤（27／26.50 元）`, `Stop-limit: stop $27, limit $26.50`], [`以 27 元落的一張限價賣盤`, `A limit order to sell at $27.00`], [`觸發價為 27 元的普通止蝕盤`, `A plain stop-loss order at $27`], [`在 26.50 元時落一張市價盤`, `A market order placed at $26.50`]], 0,
      `止蝕限價盤在跌至 27 元時觸發，變成 26.50 元的限價盤，不會以更低價格成交，但可能不成交。普通止蝕盤觸發後變成市價盤，急跌時可能低於 26.50 元成交；以 27 元落的限價賣盤在現價 30 元時會立即成交。`,
      `The stop-limit triggers at $27 and becomes a limit order at $26.50, never filling lower, though it may not fill. A plain stop-loss becomes a market order and could fill below $26.50 in a sharp drop; a limit sell at $27 would fill at once with the price at $30.`],
    [`在多倫多證券交易所，股價 0.45 元的股票每手是多少股？`, `On the Toronto Stock Exchange, what is a board lot for a stock priced at $0.45?`,
      [[`100 股`, `100 shares`], [`500 股`, `500 shares`], [`1,000 股`, `1,000 shares`], [`50 股`, `50 shares`]], 1,
      `0.10 至 0.99 元的股票每手 500 股；1.00 元或以上的每手 100 股；0.10 元以下的每手 1,000 股。`,
      `Stocks at $0.10 to $0.99 trade in 500-share board lots; $1.00 and up in 100-share lots; under $0.10 in 1,000-share lots.`]
  ],
  terms: [
    [`現金戶口`, `Cash account`, `買入證券須在交收日前全數付款的戶口。`, `An account in which purchases must be paid in full by settlement date.`],
    [`保證金戶口`, `Margin account`, `客戶可以向交易商借入部分款項買入證券、以證券作抵押的戶口。`, `An account in which the client can borrow part of the cost from the dealer, secured by the securities.`],
    [`借方結餘`, `Debit balance`, `客戶在保證金戶口欠交易商的款項，須付利息。`, `What a client owes the dealer in a margin account, on which interest is charged.`],
    [`貸款價值`, `Loan value`, `按證券市值和保證金比率計算、交易商最多可以借出的金額。`, `The most a dealer may lend against securities, based on their value and the margin rate.`],
    [`追加保證金通知`, `Margin call`, `借方結餘超過貸款價值時，交易商要求客戶補交差額的通知。`, `A dealer's demand that a client make up the shortfall when the debit balance exceeds the loan value.`],
    [`抵押再質押`, `Hypothecation`, `交易商以客戶存放的證券作抵押再借入資金。`, `A dealer's pledging of clients' securities to borrow money itself.`],
    [`沽空`, `Short selling`, `借入並賣出自己沒有的證券，期望日後以較低價格買回歸還。`, `Borrowing and selling a security one does not own, hoping to buy it back cheaper later.`],
    [`軋空`, `Short squeeze`, `大量沽空者同時急於買回平倉，推高股價、擴大虧損的情況。`, `Many short sellers rushing to buy back at once, driving the price up and enlarging their losses.`],
    [`限價盤`, `Limit order`, `只以指定價格或更好價格成交的指令。`, `An order to trade only at a set price or better.`],
    [`止蝕盤`, `Stop-loss order`, `股價到達觸發價時變成市價盤的指令，用來限制虧損。`, `An order that becomes a market order when the price reaches a trigger, used to limit losses.`],
    [`每手`, `Board lot`, `交易所的標準買賣單位；多倫多證券交易所按股價分為 100、500 或 1,000 股。`, `The standard trading unit; on the TSX 100, 500 or 1,000 shares depending on price.`],
    [`街名`, `Street name`, `證券以交易商名義登記，客戶仍是實益擁有人的安排。`, `Registration of securities in the dealer's name while the client remains the beneficial owner.`],
    [`成交確認書`, `Trade confirmation`, `交易商在成交後發給客戶、列明交易細節和交收日的文件。`, `The document a dealer sends after a trade, setting out its details and settlement date.`]
  ]
});
