/* Course 2 · Module 2 — Order Processing and Opportunities with Decentralized Finance (original content) */
IF.addModule({
  id: 'c2m2',
  intro: [
    `一筆交易背後有很多步驟：決定持倉方向、選擇訂單類型、結算交收，以及支付各種成本。本單元逐一講解，最後介紹去中心化金融（DeFi）怎樣嘗試用區塊鏈取代部分傳統中介。`,
    `Behind every trade are several steps: choosing a position, picking an order type, clearing and settlement, and paying costs along the way. This module covers each in turn, then looks at how decentralised finance (DeFi) tries to replace some traditional intermediaries with blockchains.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`持倉`, `Positions`],
      blocks: [
        ['p', `持倉（position）是指投資者在某項資產上的經濟利益。持倉有兩個方向：`, `A position is an investor's economic exposure to an asset. Positions go in one of two directions:`],
        ['ul', [
          `<b>好倉</b>（long position）：持有資產，價格上升就獲利。買入股票是最常見的好倉。`,
          `<b>淡倉</b>（short position）：價格下跌就獲利。最常見的做法是沽空（short selling）。`
        ], [
          `<b>Long</b>: owning the asset, so you gain if the price rises. Buying shares is the classic long position.`,
          `<b>Short</b>: gaining if the price falls. The usual way is short selling.`
        ]],
        ['p', `衍生工具也可以建立好倉或淡倉，而毋須真正持有資產。例如在總回報掉期中，收取總回報的一方就持有經濟上的好倉。`,
              `Derivatives can create long or short exposure without owning the asset. In a total return swap, for instance, the side receiving the total return is economically long.`],
        ['h3', `沽空怎樣運作`, `How short selling works`],
        ['ol', [
          `透過經紀借入股票（要付借股費）。`,
          `在市場上賣出借來的股票。`,
          `日後在市場買回同樣數量的股票。`,
          `把股票歸還給借出人；期間如果有派息，沽空者要補回股息。`
        ], [
          `Borrow the shares through a broker, paying a borrowing fee.`,
          `Sell the borrowed shares in the market.`,
          `Later, buy the same number of shares back in the market.`,
          `Return the shares to the lender; the short seller also pays over any dividends paid in the meantime.`
        ]],
        ['warn', `沽空的潛在虧損理論上沒有上限，因為股價可以無限上升；好倉的最大虧損則是全部投入的資金。`,
                 `The potential loss on a short position is in theory unlimited, because a price can keep rising; the most a long position can lose is the money put in.`],
        ['h3', `槓桿與保證金`, `Leverage and margin`],
        ['p', `以保證金買入（buying on margin）是指投資者只付部分資金，其餘向經紀借入。投資者必須先存入初始保證金（initial margin）；之後帳戶權益佔持倉價值的比例不可以低於維持保證金（maintenance margin），否則經紀會要求追加保證金（margin call），投資者要補錢或被強制平倉。`,
              `Buying on margin means paying for part of a position and borrowing the rest from a broker. The investor first deposits the initial margin; afterwards, the equity in the account must stay above the maintenance margin as a share of the position, or the broker makes a margin call and the investor must add money or be closed out.`],
        ['f', [`槓桿倍數 = 1 ÷ 初始保證金比例`, `Leverage = 1 ÷ initial margin ratio`]],
        ['f', [`追收保證金價格（好倉）= P<sub>0</sub> × (1 − 初始保證金) ÷ (1 − 維持保證金)`, `Margin-call price (long) = P<sub>0</sub> × (1 − initial margin) ÷ (1 − maintenance margin)`], `P₀ 是入市價`, `P₀ is the entry price`],
        ['p', `用下面的計算器試試：槓桿把回報和虧損同時放大。把平倉價改低，看看自己資金的回報跌得多快；再轉到淡倉，看看追收保證金的價格怎樣變化。`,
              `Try the calculator below: leverage magnifies gains and losses alike. Lower the exit price to see how fast the return on your own money falls, then switch to the short side and watch where the margin call kicks in.`],
        ['w', 'lev', { price: 50, shares: 1000, im: 50, mm: 25, exit: 55 }],
        ['ca', `加拿大的保證金要求由 CIRO 的規則訂定，不同證券的要求不同；波動較大或流動性較差的股票，要求的保證金比例較高。`,
              `In Canada, margin requirements are set by CIRO rules and vary by security; more volatile or less liquid shares need a higher margin.`],
        ['key', `好倉從價格上升獲利，淡倉從價格下跌獲利；保證金交易用借來的錢放大回報，但虧損也同樣放大，並可能觸發追收保證金。`,
                `Longs profit when prices rise and shorts when they fall; margin trading uses borrowed money to magnify returns, but it magnifies losses too and can trigger margin calls.`]
      ]
    },
    {
      id: 'l2',
      title: [`訂單`, `Orders`],
      blocks: [
        ['p', `訂單（order）是投資者給經紀的指示，說明買或賣、數量、價格條件和有效期。`,
              `An order is an investor's instruction to a broker: buy or sell, how much, any price condition, and how long it stays valid.`],
        ['tbl', {
          head: [[`訂單類型`, `Order type`], [`怎樣運作`, `How it works`], [`取捨`, `Trade-off`]],
          rows: [
            [[`市價盤`, `Market order`], [`以當時最好的價格立即成交。`, `Trades immediately at the best available price.`], [`保證成交，但不保證價格。`, `Execution is certain; the price is not.`]],
            [[`限價盤`, `Limit order`], [`只在指定價格或更好的價格成交。`, `Trades only at the stated price or better.`], [`保證價格，但不保證成交。`, `The price is protected; execution is not.`]],
            [[`止蝕盤`, `Stop order`], [`價格觸及止蝕價時，變成市價盤（或限價盤，稱為止蝕限價盤）。`, `Becomes a market order (or a limit order, for a stop-limit) once the price reaches the stop price.`], [`用來限制虧損，但急跌時可能以遠差於止蝕價的價格成交。`, `Used to limit losses, but in a sharp fall it may fill well below the stop price.`]]
          ]
        }],
        ['p', `訂單還可以加上有效期條件：即日有效（day）、取消前有效（good till cancelled, GTC）、即時成交否則取消（immediate or cancel, IOC），以及全數成交否則取消（fill or kill, FOK）。大額訂單也可以用冰山盤（iceberg order），只在訂單簿上顯示一小部分數量。`,
              `Orders can also carry time conditions: day, good till cancelled (GTC), immediate or cancel (IOC) and fill or kill (FOK). Large orders can be entered as iceberg orders, showing only a small part of the quantity on the book.`],
        ['p', `限價盤停留在訂單簿上，為市場提供流動性（liquidity maker）；市價盤則消耗訂單簿上的流動性（liquidity taker）。不少交易所對兩者收取不同的費用。`,
              `A limit order resting on the book provides liquidity (a maker); a market order consumes it (a taker). Many exchanges charge the two differently.`],
        ['h3', `訂單簿實驗`, `Order book lab`],
        ['p', `下面是一隻示例股票的訂單簿。試試送出 1,000 股的市價買盤，看看它怎樣「吃掉」幾個價位的賣盤；再試一張限價買盤，看看沒成交的部分怎樣留在訂單簿上。`,
              `Below is the order book of a sample share. Send a market order to buy 1,000 shares and watch it eat through several price levels of offers; then try a limit order to buy and see how the unfilled part stays on the book.`],
        ['w', 'book', {
          bids: [[50.03, 400], [50.02, 600], [50.00, 1000], [49.98, 1500], [49.95, 2000]],
          asks: [[50.05, 300], [50.06, 500], [50.08, 800], [50.10, 1200], [50.15, 2000]],
          qty: 1000, limit: 50.06
        }],
        ['warn', `在流動性差的時候或開市時送出大額市價盤，可能以遠差於預期的價格成交，這稱為滑價（slippage）。`,
                 `A large market order sent when liquidity is thin, or at the open, can fill at prices far worse than expected; this is called slippage.`],
        ['dev', `訂單管理系統要記錄每張訂單的完整生命週期：新單、部分成交、修改、取消和拒絕。業界普遍用 FIX 協定（Financial Information eXchange）在買方、經紀和交易場所之間傳送訂單和成交訊息。`,
                `An order management system must record each order's full lifecycle: new, partially filled, amended, cancelled and rejected. The industry widely uses the FIX protocol (Financial Information eXchange) to pass orders and fills between the buy side, brokers and venues.`],
        ['key', `市價盤保證成交但不保證價格，限價盤保證價格但不保證成交；大額市價盤會沿訂單簿逐級成交，造成滑價。`,
                `Market orders guarantee execution but not price, limit orders the reverse; a large market order walks down the book level by level and suffers slippage.`]
      ]
    },
    {
      id: 'l3',
      title: [`結算與交收`, `Clearing and settlement`],
      blocks: [
        ['p', `成交之後，交易還未真正完成：雙方先要確認交易細節並計算各自的責任（結算，clearing），然後才交換證券和款項（交收，settlement）。`,
              `A trade isn't finished when it executes: the two sides must confirm the details and work out what each owes (clearing), and then exchange securities and cash (settlement).`],
        ['ol', [
          `<b>確認和配對</b>：買賣雙方核對價格、數量和交收資料是否一致。`,
          `<b>結算</b>：中央對手方透過「更替」（novation）成為買方的賣方和賣方的買方，並把同一機構的買賣互相抵銷（淨額結算，netting）。`,
          `<b>交收</b>：證券和款項同時交換，稱為貨銀對付（delivery versus payment, DvP），避免一方交了貨卻收不到錢。`,
          `<b>更新紀錄</b>：中央證券存管處更新證券的擁有權紀錄。`
        ], [
          `<b>Confirmation and matching</b>: buyer and seller check that price, quantity and settlement details agree.`,
          `<b>Clearing</b>: a central counterparty steps in through novation to become seller to the buyer and buyer to the seller, and offsets each firm's buys and sells (netting).`,
          `<b>Settlement</b>: securities and cash change hands at the same moment — delivery versus payment (DvP) — so no one delivers without being paid.`,
          `<b>Record update</b>: the central securities depository updates who owns the securities.`
        ]],
        ['ex', `例子：淨額結算省了多少？`, `Example: what netting saves`,
              `一間經紀當天替客戶買入 10,000 股某股票，又賣出 8,000 股同一隻股票。淨額結算後，它只需要收取 2,000 股，而不是分別處理合共 18,000 股的交收。款項方面也是一樣，只交收淨額。`,
              `A broker buys 10,000 shares of a stock for clients during the day and sells 8,000 of the same stock. After netting it only needs to receive 2,000 shares, instead of settling 18,000 shares separately; cash is netted the same way.`],
        ['h3', `交收週期`, `Settlement cycles`],
        ['tbl', {
          head: [[`市場`, `Market`], [`一般交收週期`, `Usual cycle`]],
          rows: [
            [[`加拿大和美國的股票`, `Canadian and US shares`], [`T+1（2024 年 5 月起）`, `T+1 (since May 2024)`]],
            [[`歐盟和英國的股票`, `EU and UK shares`], [`T+2，計劃於 2027 年 10 月轉為 T+1`, `T+2, with a planned move to T+1 in October 2027`]],
            [[`大部分外匯即期交易`, `Most spot foreign exchange`], [`T+2；美元兌加元為 T+1`, `T+2; US dollar against Canadian dollar is T+1`]]
          ]
        }],
        ['p', `交收週期越短，交易雙方在交收前要承受的對手方風險就越小，所需的保證金也較少；但後台必須在更短時間內完成確認、配對和資金安排。如果一方未能按時交收（settlement fail），可能要支付罰款，甚至被強制買入補貨。`,
              `A shorter cycle means less counterparty risk before settlement and less margin, but the back office has less time to confirm, match and arrange funding. A party that fails to settle on time may pay penalties or face a forced buy-in.`],
        ['ca', `加拿大的股票和債券交收由 TMX 旗下的 CDS 處理；在蒙特利爾交易所買賣的衍生工具則由加拿大衍生工具結算公司（CDCC）結算。`,
              `In Canada, shares and bonds settle through CDS, part of TMX; derivatives traded on the Montréal Exchange are cleared by the Canadian Derivatives Clearing Corporation (CDCC).`],
        ['dev', `轉到 T+1 之後，分配、確認和配對都要在交易當日完成，人手處理幾乎沒有空間，所以交收流程的自動化和例外處理（exception handling）變得非常重要。`,
                `Under T+1, allocations, confirmations and matching must be done on trade date, leaving little room for manual work, so automating settlement and handling exceptions well have become crucial.`],
        ['key', `結算確認和計算責任，交收交換證券和款項；中央對手方、淨額結算和貨銀對付減低風險，交收週期正在縮短。`,
                `Clearing confirms trades and works out obligations, settlement exchanges securities and cash; central counterparties, netting and DvP cut risk, and settlement cycles are getting shorter.`]
      ]
    },
    {
      id: 'l4',
      title: [`交易成本`, `Transaction costs`],
      blocks: [
        ['p', `每一筆交易都有成本，分為顯性和隱性兩類。隱性成本看不見，卻往往比顯性成本更大。`,
              `Every trade has costs, both explicit and implicit. Implicit costs are invisible but often larger than the explicit ones.`],
        ['tbl', {
          head: [[`類別`, `Type`], [`成本`, `Costs`], [`說明`, `What it means`]],
          rows: [
            [[`顯性`, `Explicit`], [`佣金和收費`, `Commissions and fees`], [`付給經紀、交易所和監管機構的費用，以及部分地區的交易稅。`, `Fees paid to brokers, exchanges and regulators, plus transaction taxes in some places.`]],
            [[`隱性`, `Implicit`], [`買賣差價`, `Bid-ask spread`], [`即時買入再賣出，會損失整個差價；每一邊大約付出差價的一半。`, `Buying and immediately selling loses the whole spread; each side costs roughly half.`]],
            [[`隱性`, `Implicit`], [`市場衝擊`, `Market impact`], [`大額訂單把價格推向對自己不利的方向。`, `A large order pushes the price against you.`]],
            [[`隱性`, `Implicit`], [`延遲和機會成本`, `Delay and opportunity cost`], [`等待期間價格走勢不利，或訂單最終沒有成交而錯過機會。`, `The price moves against you while you wait, or the order never fills and the chance is lost.`]]
          ]
        }],
        ['p', `用下面的計算器拆開一筆交易的成本。試試把股數加大，或把市場衝擊調高，看看隱性成本怎樣變成最大的一部分。`,
              `Use the calculator below to break down the cost of a trade. Increase the number of shares or the market impact and watch implicit costs become the biggest part.`],
        ['w', 'tcost', { shares: 10000, price: 50, comm: 0.01, spread: 0.04, impact: 10 }],
        ['ex', `例子：周轉率的代價`, `Example: the price of turnover`,
              `一個基金的周轉率是 100%，即一年內買入和賣出的金額大約都等於整個組合的價值。如果每一邊的交易成本是 0.3%，一年的交易成本約為 0.6%，會直接從回報中扣除，而且不會出現在管理費之內。`,
              `A fund with 100% turnover buys and sells roughly its whole portfolio each year. If each side costs 0.3%, trading costs come to about 0.6% a year — taken straight out of returns and not shown in the management fee.`],
        ['p', `減低交易成本的方法包括：用演算法把大訂單拆細、在流動性較好的時段交易、適當使用限價盤、在暗池或交叉網絡尋找大額對手，以及減少不必要的交易。`,
              `Ways to cut costs include splitting large orders with algorithms, trading when liquidity is better, using limit orders where sensible, finding block counterparties in dark pools or crossing networks, and simply trading less.`],
        ['key', `交易成本包括顯性的佣金和收費，以及隱性的差價、市場衝擊、延遲和機會成本；大額交易的隱性成本往往最大。`,
                `Trading costs include explicit commissions and fees and implicit costs from the spread, market impact, delay and missed opportunities; for large trades the implicit costs are usually the biggest.`]
      ]
    },
    {
      id: 'l5',
      title: [`甚麼是去中心化金融？`, `What is decentralised finance (DeFi)?`],
      blocks: [
        ['p', `去中心化金融（decentralised finance, DeFi）是指在公共區塊鏈上，以智能合約（smart contract）自動執行的金融服務，例如交易、借貸和支付。它嘗試在沒有銀行、經紀或交易所等傳統中介的情況下運作。`,
              `Decentralised finance (DeFi) means financial services — trading, lending, payments — run automatically by smart contracts on public blockchains. It tries to work without traditional intermediaries such as banks, brokers or exchanges.`],
        ['tbl', {
          head: [[``, ``], [`傳統金融`, `Traditional finance`], [`去中心化金融`, `DeFi`]],
          rows: [
            [[`由誰執行`, `Who runs it`], [`銀行、經紀、交易所和結算所`, `Banks, brokers, exchanges, clearing houses`], [`區塊鏈上的智能合約`, `Smart contracts on a blockchain`]],
            [[`誰保管資產`, `Who holds the assets`], [`託管人和金融機構`, `Custodians and financial firms`], [`用戶自己的錢包（私鑰）`, `Users' own wallets (private keys)`]],
            [[`開放時間`, `Opening hours`], [`營業時間和營業日`, `Business hours and days`], [`全年無休`, `Around the clock, every day`]],
            [[`透明度`, `Transparency`], [`交易紀錄由機構保存`, `Records kept by institutions`], [`交易紀錄在區塊鏈上公開`, `Transactions are public on the chain`]],
            [[`投資者保障`, `Investor protection`], [`有監管、存款保險和投訴渠道`, `Regulation, deposit insurance, complaint routes`], [`保障有限，出錯往往無法追回`, `Limited; mistakes are often irreversible`]]
          ]
        }],
        ['h3', `主要應用`, `Main applications`],
        ['ul', [
          `<b>去中心化交易所</b>（DEX）：用自動做市商（automated market maker, AMM）的流動性池代替訂單簿。`,
          `<b>借貸協議</b>：借款人存入價值高於借款的加密資產作抵押，由智能合約自動計息和平倉。`,
          `<b>穩定幣</b>：與美元等法定貨幣掛鈎的代幣，是 DeFi 內的主要交易媒介。`,
          `<b>代幣化資產</b>：把債券、基金等傳統資產記錄在區塊鏈上。`
        ], [
          `<b>Decentralised exchanges</b> (DEXs): liquidity pools run by an automated market maker (AMM) replace the order book.`,
          `<b>Lending protocols</b>: borrowers lock up crypto assets worth more than the loan as collateral, and smart contracts charge interest and liquidate automatically.`,
          `<b>Stablecoins</b>: tokens pegged to currencies such as the US dollar, the main medium of exchange in DeFi.`,
          `<b>Tokenised assets</b>: traditional assets such as bonds or fund units recorded on a blockchain.`
        ]],
        ['h3', `自動做市商怎樣定價？`, `How does an automated market maker set prices?`],
        ['p', `最常見的自動做市商用「恆定乘積」公式：池內兩種資產的數量相乘保持不變（x × y = k）。沒有交易商報價，價格完全由池內的存量決定。試試改變交易額，看看價格影響怎樣變化。`,
              `The most common automated market maker uses a constant-product rule: the quantities of the two assets in the pool multiply to a constant (x × y = k). There are no dealer quotes; the price comes entirely from what is in the pool. Change the trade size and watch the price impact.`],
        ['w', 'amm', { x: 100, y: 300000, fee: 0.3, dy: 30000 }],
        ['h3', `風險`, `Risks`],
        ['ul', [
          `<b>智能合約漏洞</b>：程式錯誤可能被駭客利用，資金被盜後很難追回。`,
          `<b>穩定幣脫鈎</b>：掛鈎機制失效時，穩定幣可以大幅貶值。`,
          `<b>私鑰遺失或被盜</b>：沒有「忘記密碼」的服務，資產可能永久無法取回。`,
          `<b>價格操控和詐騙</b>：流動性低的代幣容易被操控，亦有不少騙局。`,
          `<b>監管不確定</b>：各地的監管仍在發展，投資者保障有限。`
        ], [
          `<b>Smart contract bugs</b>: coding errors can be exploited by hackers, and stolen funds are hard to recover.`,
          `<b>Stablecoin de-pegging</b>: if the peg mechanism fails, a stablecoin can lose much of its value.`,
          `<b>Lost or stolen keys</b>: there is no "forgot password" service, so assets can be lost for good.`,
          `<b>Manipulation and fraud</b>: thinly traded tokens are easy to manipulate, and scams are common.`,
          `<b>Regulatory uncertainty</b>: rules are still developing and investor protection is limited.`
        ]],
        ['ex', `例子：TerraUSD 的崩潰`, `Example: the collapse of TerraUSD`,
              `2022 年 5 月，演算法穩定幣 TerraUSD（UST）失去與美元的掛鈎，它和配套代幣 LUNA 在幾日內崩潰，數以百億美元計的市值蒸發，並引發其他加密貨幣機構接連出事。`,
              `In May 2022 the algorithmic stablecoin TerraUSD (UST) lost its dollar peg; it and its sister token LUNA collapsed within days, wiping out tens of billions of dollars in market value and setting off a chain of failures at other crypto firms.`],
        ['ca', `加拿大證券監管機構要求向加拿大人提供加密資產交易的平台向監管機構登記，並對一般投資者設有投資限額等保障措施。`,
              `Canadian securities regulators require crypto trading platforms serving Canadians to register, with protections such as investment limits for ordinary investors.`],
        ['key', `DeFi 用智能合約提供交易、借貸和支付，帶來全天候、透明和開放的好處，但也有程式漏洞、脫鈎、私鑰和監管等風險。`,
                `DeFi uses smart contracts for trading, lending and payments, offering round-the-clock, transparent and open access — with risks from code bugs, de-pegging, lost keys and unclear regulation.`]
      ]
    }
  ],
  quiz: [
    [`沽空者在甚麼情況下獲利？`, `When does a short seller make money?`,
      [[`價格下跌`, `When the price falls`], [`價格上升`, `When the price rises`], [`價格不變`, `When the price is unchanged`]], 0,
      `沽空者以高價賣出、低價買回，價格下跌就獲利。`, `A short seller sells high and buys back low, so a falling price is a gain.`],
    [`為甚麼沽空的潛在虧損理論上沒有上限？`, `Why is the potential loss on a short position in theory unlimited?`,
      [[`因為借股費很高`, `Because borrowing fees are high`], [`因為股價可以無限上升`, `Because a price can keep rising without limit`], [`因為股息要補回`, `Because dividends must be paid over`]], 1,
      `沽空者要以未來的價格買回股票，而股價沒有上限。`, `The short seller must buy back at the future price, and prices have no ceiling.`],
    [`初始保證金是 40%，槓桿倍數是多少？`, `With 40% initial margin, what is the leverage?`,
      [[`1.4 倍`, `1.4×`], [`4 倍`, `4×`], [`2.5 倍`, `2.5×`]], 2,
      `槓桿 = 1 ÷ 0.4 = 2.5 倍。`, `Leverage = 1 ÷ 0.4 = 2.5×.`],
    [`想確保成交價不差於某個價格，應該用哪種訂單？`, `To make sure you don't trade at a worse price than a set level, use a…`,
      [[`限價盤`, `limit order`], [`市價盤`, `market order`], [`止蝕盤`, `stop order`]], 0,
      `限價盤只會在指定價格或更好價格成交。`, `A limit order only trades at the stated price or better.`],
    [`市價盤的特點是？`, `A market order…`,
      [[`保證價格，但不保證成交`, `guarantees the price but not execution`], [`保證成交，但不保證價格`, `guarantees execution but not the price`], [`兩者都保證`, `guarantees both`]], 1,
      `市價盤即時以最好的可得價格成交，所以成交價不確定。`, `It trades at once at the best available price, so the price is uncertain.`],
    [`貨銀對付（DvP）的作用是？`, `What does delivery versus payment do?`,
      [[`延遲交收至雙方同意的日子`, `Delays settlement to a date both sides agree`], [`免除交易的佣金和收費`, `Removes commissions and fees from trading`], [`確保證券和款項同時交換`, `Makes sure securities and cash change hands together`]], 2,
      `DvP 避免一方交了貨卻收不到錢。`, `DvP stops one side delivering without being paid.`],
    [`以下哪一項屬於隱性交易成本？`, `Which is an implicit trading cost?`,
      [[`市場衝擊`, `Market impact`], [`佣金`, `Commission`], [`交易所收費`, `Exchange fees`]], 0,
      `市場衝擊不會出現在帳單上，但會令成交價變差。`, `Market impact never appears on a bill, but it worsens the price you get.`],
    [`在自動做市商的流動性池中，交易額相對池的規模越大……`, `In an AMM liquidity pool, the larger a trade is relative to the pool…`,
      [[`價格影響越小`, `the smaller the price impact`], [`價格影響越大`, `the larger the price impact`], [`價格不受影響`, `the price is unaffected`]], 1,
      `恆定乘積公式令池內資產越少、價格越高，大額交易的價格影響特別大。`, `Under the constant-product rule, the scarcer an asset becomes the higher its price, so big trades move the price a lot.`]
  ],
  terms: [
    [`好倉`, `Long position`, `持有資產，價格上升獲利。`, `Owning an asset so you gain when its price rises.`],
    [`淡倉`, `Short position`, `價格下跌獲利的持倉。`, `A position that gains when the price falls.`],
    [`沽空`, `Short selling`, `借入證券賣出，日後買回歸還。`, `Selling borrowed securities and buying them back later to return.`],
    [`保證金`, `Margin`, `投資者存入、作為借款或持倉抵押的資金。`, `Money an investor deposits as collateral for a loan or position.`],
    [`追收保證金`, `Margin call`, `帳戶權益低於要求時，經紀要求投資者補錢。`, `A broker's demand for more money when account equity falls too low.`],
    [`市價盤`, `Market order`, `以當時最好的價格立即成交的訂單。`, `An order to trade immediately at the best available price.`],
    [`限價盤`, `Limit order`, `只在指定價格或更好價格成交的訂單。`, `An order to trade only at a stated price or better.`],
    [`止蝕盤`, `Stop order`, `價格觸及指定水平時才生效的訂單。`, `An order that activates when the price reaches a set level.`],
    [`訂單簿`, `Order book`, `按價格排列、等待成交的買盤和賣盤。`, `The bids and offers waiting to trade, ranked by price.`],
    [`滑價`, `Slippage`, `實際成交價比預期差的部分。`, `How much worse the actual price is than expected.`],
    [`結算`, `Clearing`, `確認交易並計算雙方責任的過程。`, `Confirming a trade and working out what each side owes.`],
    [`交收`, `Settlement`, `交換證券和款項，完成交易。`, `Exchanging securities and cash to complete a trade.`],
    [`貨銀對付`, `Delivery versus payment (DvP)`, `證券和款項同時交換的交收方式。`, `Settlement in which securities and cash change hands together.`],
    [`淨額結算`, `Netting`, `把同一方的買賣互相抵銷，只交收淨額。`, `Offsetting a party's buys and sells so only the net amount settles.`],
    [`市場衝擊`, `Market impact`, `大額訂單令價格向不利方向移動的成本。`, `The cost of a large order moving the price against you.`],
    [`去中心化金融`, `Decentralised finance (DeFi)`, `在區塊鏈上以智能合約提供的金融服務。`, `Financial services delivered by smart contracts on blockchains.`],
    [`智能合約`, `Smart contract`, `在區塊鏈上按預設條件自動執行的程式。`, `A program on a blockchain that runs automatically when conditions are met.`],
    [`自動做市商`, `Automated market maker (AMM)`, `用流動性池和公式自動定價的交易機制。`, `A trading mechanism that prices automatically from a liquidity pool and a formula.`],
    [`穩定幣`, `Stablecoin`, `與法定貨幣等資產掛鈎的代幣。`, `A token pegged to an asset such as a currency.`]
  ]
});
