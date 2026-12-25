/* CSC · Section 1 · Chapter 2 — The Capital Market (original content) */
IF.addModule({
  id: 'ch2',
  intro: [
    `資本市場是資金由儲蓄者流向使用者的地方。本章先看投資資本從哪裏來、流向哪裏、甚麼因素會吸引或趕走它；再介紹四大類金融工具：債務、股本、投資基金和衍生工具；最後介紹金融市場的不同形式，以及加拿大有哪些交易場所。`,
    `The capital market is where money flows from savers to those who use it. This chapter first looks at where investment capital comes from, where it goes and what attracts or repels it; then at the four broad families of financial instruments, debt, equity, investment funds and derivatives; and finally at the forms financial markets take and the marketplaces Canada has.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`投資資本`, `Investment capital`],
      blocks: [
        ['p', `<b>資本</b>可以泛指一切能夠產生更多財富的資源，例如機器、廠房和人才。在證券業的語境裏，我們通常指<b>投資資本</b>：投資者願意冒一定風險、交給政府或企業使用，以換取回報的資金。資本的供應來自儲蓄，即收入中沒有用於消費的部分。`,
              `<b>Capital</b> broadly means any resource that can create more wealth, such as machinery, plants and skilled people. In the securities industry we usually mean <b>investment capital</b>: money that investors are willing to put at some risk, handing it to governments or businesses to use in return for a reward. The supply of capital comes from saving, the part of income not spent on consumption.`],
        ['h3', `資本從哪裏來`, `Where capital comes from`],
        ['ul', [`<b>家庭</b>：存款、在註冊退休儲蓄計劃（RRSP）和免稅儲蓄戶口（TFSA）裏的投資，以及經退休金計劃間接作出的儲蓄。`,
                `<b>企業</b>：沒有派發給股東的利潤（保留盈利），可以再投資到業務中。`,
                `<b>政府</b>：有盈餘時可以償還債務或投資，但大多數時候政府是資本的使用者而不是供應者。`,
                `<b>外國投資者</b>：外國的退休基金、互惠基金和企業買入加拿大的債券和股票，或者直接在加拿大投資設廠。`],
               [`<b>Households</b>: deposits, investments in Registered Retirement Savings Plans (RRSPs) and Tax-Free Savings Accounts (TFSAs), and saving done indirectly through pension plans.`,
                `<b>Businesses</b>: profits not paid out to shareholders (retained earnings), which can be reinvested in the business.`,
                `<b>Governments</b>: when in surplus they can repay debt or invest, though most of the time governments use capital rather than supply it.`,
                `<b>Foreign investors</b>: foreign pension funds, mutual funds and companies buying Canadian bonds and shares, or investing directly by building operations in Canada.`]],
        ['p', `加拿大的國內儲蓄長期不足以應付所有投資需要，所以一直依賴外國資本，資源開採、能源和基建項目尤其如此。這意味着加拿大的發行人要在國際上與其他國家的發行人競爭資金。`,
              `Domestic saving in Canada has long fallen short of all the country's investment needs, so it has relied on foreign capital, especially for resource, energy and infrastructure projects. That means Canadian issuers compete with issuers from other countries for money.`],
        ['h3', `誰使用資本`, `Who uses capital`],
        ['ul', [`<b>政府</b>：聯邦、省和市政府發行債券，為財政赤字、醫院、學校、道路和公共交通融資。`,
                `<b>企業</b>：發行股票和債券，用來擴充產能、研發、收購，或者應付日常營運所需的營運資金。`,
                `<b>個人</b>：通過按揭和消費貸款使用資本；這些貸款由銀行發放，部分再包裝成證券賣給投資者。`],
               [`<b>Governments</b>: federal, provincial and municipal governments issue bonds to finance deficits, hospitals, schools, roads and transit.`,
                `<b>Businesses</b>: issue shares and bonds to expand capacity, do research, make acquisitions or meet the working capital needs of day-to-day operations.`,
                `<b>Individuals</b>: use capital through mortgages and consumer loans, which banks make and sometimes package into securities sold to investors.`]],
        ['h3', `資本的特點`, `What capital responds to`],
        ['p', `資本流動性很高，可以在一瞬間跨越國界，總是流向風險與回報的配合最吸引的地方。投資者評估一個國家或發行人時，會考慮：政治是否穩定；稅制和規例是否可預測；通脹和利率是否受控；貨幣是否穩定；經濟增長前景；法律制度是否可靠、合約能否執行；以及投資者是否受到保障。任何一項轉差，投資者都會要求更高的回報，或者把資金轉往別處。`,
              `Capital is highly mobile, crossing borders in an instant, and always moves to where the combination of risk and reward looks best. When assessing a country or an issuer, investors consider: political stability; whether taxes and regulations are predictable; whether inflation and interest rates are under control; currency stability; growth prospects; whether the legal system is reliable and contracts enforceable; and how well investors are protected. If any of these worsens, investors demand a higher return or move their money elsewhere.`],
        ['key', `<b>風險與回報的取捨</b>：投資者承擔的風險越高，要求的預期回報就越高。所以風險較高的發行人必須付出較高的利率或給予較高的預期回報，才能吸引到資金；這就是資本市場分配資金的基本機制。`,
                `<b>The risk–return trade-off</b>: the more risk investors take, the higher the expected return they demand. Riskier issuers must therefore pay higher interest rates or offer higher expected returns to attract money; this is the basic mechanism by which the capital market allocates funds.`],
        ['ex', `例子：同樣借十年，利率不同`, `Example: same ten years, different rates`,
              `假設加拿大聯邦政府、一個省政府和一家信貸評級較低的能源公司，同時發行十年期債券。投資者認為聯邦政府違約的機會最低，可能只要求 3.3% 的孳息；省政府稍高，例如 3.9%；能源公司要負擔約 6.0% 才能吸引投資者。三者之間的差距，反映投資者對各自風險的評價。（數字只作說明。）`,
              `Suppose the Government of Canada, a province and an energy company with a lower credit rating all issue ten-year bonds at the same time. Investors see the federal government as least likely to default and may accept a yield of 3.3%; the province pays a little more, say 3.9%; the energy company must pay about 6.0% to attract buyers. The gaps reflect how investors rate each issuer's risk. (Figures are illustrative.)`],
        ['w', 'sort', {
          title: [`吸引資本，還是趕走資本？`, `Attracts capital or drives it away?`],
          cats: [[`吸引`, `Attracts`], [`趕走`, `Drives away`]],
          items: [
            { t: [`法院可靠，合約和投資者的權利得到執行。`, `Courts are reliable, and contracts and investors' rights are enforced.`], c: 0, x: [`法律制度可靠，投資者才有信心把資金交出。`, `A reliable legal system gives investors the confidence to hand over money.`] },
            { t: [`政府突然向外國投資者徵收新稅，而且事前沒有諮詢。`, `The government suddenly imposes a new tax on foreign investors without consultation.`], c: 1, x: [`稅制不可預測，會令投資者要求更高回報或撤資。`, `Unpredictable tax rules make investors demand higher returns or leave.`] },
            { t: [`通脹率高而且起伏不定。`, `Inflation is high and swings unpredictably.`], c: 1, x: [`高而不穩的通脹會侵蝕實質回報，增加不確定性。`, `High, unstable inflation erodes real returns and adds uncertainty.`] },
            { t: [`證券市場流動性高、資訊透明、交易成本低。`, `Securities markets are liquid and transparent with low trading costs.`], c: 0, x: [`投資者知道隨時可以以合理價格賣出，便更願意投資。`, `Investors who know they can sell at a fair price when they wish are more willing to invest.`] }
          ]
        }]
      ]
    },
    {
      id: 'l2',
      title: [`金融工具`, `Financial instruments`],
      blocks: [
        ['p', `發行人用各種金融工具向投資者籌集資金。種類雖然繁多，但大致可以分為四大類：<b>債務</b>、<b>股本</b>、<b>投資基金</b>和<b>衍生工具</b>。第 6 至 10 章和第 17 至 23 章會逐一詳細介紹，這一課先看整體。`,
              `Issuers raise money from investors through many kinds of financial instruments, which fall broadly into four families: <b>debt</b>, <b>equity</b>, <b>investment funds</b> and <b>derivatives</b>. Chapters 6 to 10 and 17 to 23 cover each in detail; this lesson gives the overall picture.`],
        ['h3', `債務：借錢給發行人`, `Debt: lending to the issuer`],
        ['p', `買入債務證券的投資者是發行人的<b>債權人</b>。發行人承諾按時支付利息，並在到期日歸還本金。常見的有政府和公司發行的<b>債券</b>（bond）、在加拿大通常指無抵押債券的<b>信用債券</b>（debenture），以及年期一年以下的國庫券（treasury bill）和商業票據（commercial paper）。債權人的收入固定，不會因為公司賺大錢而增加，但在公司清盤時，債權人的索償排在股東之前。`,
              `An investor who buys a debt security becomes the issuer's <b>creditor</b>. The issuer promises to pay interest on time and repay the principal at maturity. Common examples are <b>bonds</b> issued by governments and companies, <b>debentures</b> (in Canada usually meaning unsecured bonds), and treasury bills and commercial paper with terms of under a year. A creditor's income is fixed and does not rise when the company does well, but in a liquidation creditors' claims rank ahead of shareholders'.`],
        ['h3', `股本：成為擁有人`, `Equity: becoming an owner`],
        ['p', `買入<b>普通股</b>的投資者是公司的擁有人之一，通常可以投票選出董事，並分享公司的利潤和增長：股息由董事會決定，可多可少，也可以不派；股價則可以無上限地上升。代價是股東的索償排在最後，公司倒閉時可能血本無歸。<b>優先股</b>介乎兩者之間：股息通常固定，派息和清盤時都優先於普通股，但一般沒有投票權。`,
              `An investor who buys <b>common shares</b> becomes one of the company's owners, usually able to vote for directors and to share in profits and growth: dividends are set by the board and can rise, fall or stop, and the share price has no upper limit. The price is that shareholders' claims come last, and in a failure they may lose everything. <b>Preferred shares</b> sit in between: their dividends are usually fixed and rank ahead of common shares for dividends and in a liquidation, but they normally carry no vote.`],
        ['tbl', {
          head: [``, [`債務（債券）`, `Debt (bonds)`], [`股本（普通股）`, `Equity (common shares)`]],
          rows: [
            [[`投資者的身份`, `The investor is`], [`債權人`, `A creditor`], [`擁有人`, `An owner`]],
            [[`收入`, `Income`], [`合約訂明的利息`, `Interest set by contract`], [`董事會決定的股息`, `Dividends set by the board`]],
            [[`清盤時的次序`, `Rank in a liquidation`], [`優先於股東`, `Ahead of shareholders`], [`最後`, `Last`]],
            [[`投票權`, `Vote`], [`一般沒有`, `Usually none`], [`通常有`, `Usually yes`]],
            [[`上升空間`, `Upside`], [`有限：最多收回利息和本金`, `Limited to interest and principal`], [`沒有上限`, `Unlimited`]],
            [[`對發行人的稅務`, `Tax for the issuer`], [`利息可以扣稅`, `Interest is tax-deductible`], [`股息由稅後利潤支付`, `Dividends come from after-tax profit`]]
          ]
        }],
        ['warn', `優先股雖然派發固定股息，但它是股本，不是債務。公司不派優先股息不算違約；在清盤時，優先股股東排在所有債權人之後。`,
                 `Preferred shares pay fixed dividends, but they are equity, not debt. A company that skips a preferred dividend is not in default, and in a liquidation preferred shareholders rank behind every creditor.`],
        ['h3', `投資基金和衍生工具`, `Investment funds and derivatives`],
        ['p', `<b>投資基金</b>把很多投資者的資金集合起來，由專業經理投資於股票、債券或其他資產，例如互惠基金、交易所買賣基金（ETF）和封閉式基金。投資者以較少的金額就可以得到分散投資和專業管理。`,
              `<b>Investment funds</b> pool money from many investors for a professional manager to invest in stocks, bonds or other assets; examples are mutual funds, exchange-traded funds (ETFs) and closed-end funds. Investors get diversification and professional management for a modest sum.`],
        ['p', `<b>衍生工具</b>的價值來自另一項資產（稱為標的資產），例如股票、債券、利率、貨幣或商品。期權、遠期合約、期貨和掉期都是衍生工具。它們可以用來對沖風險、投機，或者以較低成本改變投資組合的風險（第 10 章）。`,
              `<b>Derivatives</b> take their value from another asset, the underlying, such as a stock, bond, interest rate, currency or commodity. Options, forwards, futures and swaps are all derivatives. They can be used to hedge risk, to speculate, or to change a portfolio's risk at low cost (Chapter 10).`],
        ['h3', `貨幣市場和資本市場`, `The money market and the capital market`],
        ['p', `年期一年或以下的債務工具，例如國庫券和商業票據，在<b>貨幣市場</b>買賣，主要用來管理短期現金；年期超過一年的債券和沒有到期日的股票，則屬<b>資本市場</b>的工具，用來為長期投資融資。`,
              `Debt instruments with terms of a year or less, such as treasury bills and commercial paper, trade in the <b>money market</b> and are used mainly to manage short-term cash; bonds with longer terms, and shares, which have no maturity, are <b>capital market</b> instruments used to finance long-term investment.`],
        ['w', 'sort', {
          title: [`屬於哪一類工具？`, `Which family does it belong to?`],
          cats: [[`債務`, `Debt`], [`股本`, `Equity`], [`投資基金`, `Investment fund`], [`衍生工具`, `Derivative`]],
          items: [
            { t: [`加拿大政府 91 天期國庫券`, `A Government of Canada 91-day treasury bill`], c: 0, x: [`政府承諾到期還款的短期債務，屬貨幣市場工具。`, `Short-term government debt repaid at maturity: a money market instrument.`] },
            { t: [`一家銀行發行、股息固定的優先股`, `A bank's preferred shares with a fixed dividend`], c: 1, x: [`優先股雖然股息固定，仍然是股本。`, `Despite the fixed dividend, preferred shares are equity.`] },
            { t: [`追蹤 S&amp;P/TSX 60 指數的 ETF`, `An ETF tracking the S&amp;P/TSX 60 Index`], c: 2, x: [`集合眾多投資者的資金，持有一籃子股票。`, `It pools many investors' money to hold a basket of stocks.`] },
            { t: [`在三個月後以固定價格買入某股票的權利`, `The right to buy a stock at a fixed price within three months`], c: 3, x: [`這是認購期權，價值來自標的股票。`, `That is a call option, whose value comes from the underlying stock.`] },
            { t: [`一家公司發行的五年期無抵押信用債券`, `A company's five-year unsecured debenture`], c: 0, x: [`信用債券是無抵押的債務。`, `A debenture is unsecured debt.`] },
            { t: [`一家科技公司的普通股`, `A technology company's common shares`], c: 1, x: [`普通股代表公司的擁有權。`, `Common shares represent ownership of the company.`] }
          ]
        }]
      ]
    },
    {
      id: 'l3',
      title: [`金融市場`, `Financial markets`],
      blocks: [
        ['p', `金融市場是買家和賣家交易金融工具的地方，可以是一個實體地點，但今天幾乎全部是電子網絡。市場按不同角度可以分為：一級和二級市場（第 1 章）；貨幣和資本市場（上一課）；以及按交易方式分為<b>拍賣市場</b>和<b>交易商市場</b>。`,
              `A financial market is where buyers and sellers trade financial instruments. It can be a physical place, but today it is almost entirely electronic networks. Markets can be divided in several ways: primary and secondary (Chapter 1); money and capital markets (the last lesson); and, by how trading happens, into <b>auction markets</b> and <b>dealer markets</b>.`],
        ['h3', `拍賣市場和交易商市場`, `Auction and dealer markets`],
        ['p', `在<b>拍賣市場</b>，買賣雙方把指令送到一個中央的指令簿，系統按價格和時間優先次序配對，最高的買入價和最低的賣出價決定成交，就像一場不停進行的拍賣。加拿大的股票交易所都是這樣運作。`,
              `In an <b>auction market</b>, buyers and sellers send orders to a central order book, and the system matches them by price and then time priority; the highest bid and lowest offer set the trade, like an auction that never stops. Canada's stock exchanges all work this way.`],
        ['p', `在<b>交易商市場</b>，又稱<b>場外市場</b>（over-the-counter，OTC），沒有中央的指令簿，而是由交易商通過電話或電子平台互相報價和交易，交易商以主事人身份買賣。債券、貨幣市場工具、外匯和大部分掉期都在場外市場交易。`,
              `In a <b>dealer market</b>, also called the <b>over-the-counter (OTC) market</b>, there is no central order book: dealers quote prices and trade with each other by phone or on electronic platforms, acting as principals. Bonds, money market instruments, foreign exchange and most swaps trade over the counter.`],
        ['w', 'sort', {
          title: [`拍賣市場還是交易商市場？`, `Auction market or dealer market?`],
          cats: [[`拍賣市場`, `Auction market`], [`交易商市場`, `Dealer market`]],
          items: [
            { t: [`投資者在多倫多證券交易所以限價盤買入一家礦業公司的股票。`, `An investor buys a mining company's shares on the Toronto Stock Exchange with a limit order.`], c: 0, x: [`指令進入交易所的指令簿，按價格和時間優先配對。`, `The order enters the exchange's book and is matched by price and time priority.`] },
            { t: [`退休基金向幾家銀行交易商查詢報價後，買入一批安大略省債券。`, `A pension fund asks several bank dealers for quotes, then buys a block of Ontario bonds.`], c: 1, x: [`債券在場外由交易商報價和成交。`, `Bonds are quoted and traded over the counter by dealers.`] },
            { t: [`兩家銀行之間進行一宗五年期利率掉期。`, `Two banks enter a five-year interest rate swap.`], c: 1, x: [`大部分掉期都是場外合約。`, `Most swaps are over-the-counter contracts.`] },
            { t: [`投資者在滿地可交易所買入一張股票期權合約。`, `An investor buys a listed equity option contract on the Montréal Exchange.`], c: 0, x: [`上市期權在交易所的指令簿配對成交。`, `Listed options are matched in the exchange's order book.`] }
          ]
        }],
        ['h3', `加拿大的交易場所`, `Canada's marketplaces`],
        ['tbl', {
          head: [[`交易場所`, `Marketplace`], [`主要角色`, `Main role`]],
          rows: [
            [[`多倫多證券交易所（TSX）`, `Toronto Stock Exchange (TSX)`], [`加拿大的主要交易所，供較大型、較成熟的公司上市`, `Canada's senior exchange, for larger, established companies`]],
            [[`多倫多創業交易所（TSXV）`, `TSX Venture Exchange (TSXV)`], [`供處於早期階段的公司上市，礦業和能源公司很多，上市要求較低`, `For early-stage companies, many in mining and energy, with lower listing requirements`]],
            [[`加拿大證券交易所（CSE）`, `Canadian Securities Exchange (CSE)`], [`主要供新興和小型公司上市，上市成本較低`, `Mainly for emerging and small companies, at lower listing cost`]],
            [[`Cboe Canada`, `Cboe Canada`], [`前稱 NEO 交易所，供 ETF、加拿大預託證券（CDR）和公司上市，並買賣其他交易所的上市證券`, `Formerly the NEO Exchange; lists ETFs, Canadian Depositary Receipts (CDRs) and companies, and trades securities listed elsewhere`]],
            [[`另類交易系統（ATS）`, `Alternative trading systems (ATSs)`], [`不設上市服務，但買賣在交易所上市的證券；有些是不顯示指令的「暗池」`, `Offer no listings but trade securities listed on exchanges; some are "dark pools" that do not display orders`]],
            [[`滿地可交易所（MX）`, `Montréal Exchange (MX)`], [`加拿大的衍生工具交易所：股票和指數期權、股票指數期貨、政府債券期貨和利率期貨等`, `Canada's derivatives exchange: equity and index options, stock index futures, government bond futures and interest rate futures, among others`]]
          ]
        }],
        ['p', `同一隻股票可以同時在多個交易場所買賣，這稱為市場分散化。為保障投資者，加拿大有<b>指令保障規則</b>（order protection rule）：交易場所不可以以較差的價格成交，而忽略其他場所正在顯示的較佳價格。交易商亦有責任為客戶爭取<b>最佳執行</b>（best execution）。`,
              `The same stock can trade on several marketplaces at once; this is called market fragmentation. To protect investors, Canada has an <b>order protection rule</b>: a marketplace may not execute a trade at a worse price while a better price is displayed on another. Dealers also have a duty to seek <b>best execution</b> for clients.`],
        ['p', `債券市場則以交易商為中心：大型銀行交易商報價，交易商之間通過交易商間經紀（inter-dealer broker）匿名交易。CIRO 收集債券成交資料，並公佈成交後的價格，增加市場透明度。股票和債券成交後，大多通過 <b>CDS</b> 結算和交收：CDS 以電子記帳方式持有證券，交收時只需在戶口之間轉移，毋須交收實體股票。`,
              `The bond market centres on dealers: large bank dealers quote prices, and dealers trade with each other anonymously through inter-dealer brokers. CIRO collects bond trade data and publishes post-trade prices to make the market more transparent. After trading, most stocks and bonds clear and settle through <b>CDS</b>, which holds securities in electronic book-entry form, so settlement just moves them between accounts with no paper certificates changing hands.`],
        ['now', `2026 年 4 月，TMX 集團（多倫多證券交易所的擁有者）宣佈收購 Cboe Canada 及 Cboe Australia。澳洲部分已在 2026 年 7 月完成；截至 2026 年底，加拿大部分仍有待監管機構批准，市場亦關注交易所之間的競爭會否減少。`,
                `In April 2026 TMX Group, owner of the Toronto Stock Exchange, agreed to buy Cboe Canada and Cboe Australia. The Australian part closed in July 2026; as of late 2026 the Canadian part was still awaiting regulatory approval, amid questions about whether competition between exchanges would shrink.`],
        ['h3', `好市場的特質`, `What makes a good market`],
        ['ul', [`<b>流動性</b>：可以迅速以接近現價的價格買賣大量證券。`,
                `<b>價格延續性</b>：沒有新消息時，成交價不會大起大落。`,
                `<b>透明度</b>：投資者可以看到報價、成交價和成交量。`,
                `<b>交易成本低</b>：佣金、買賣差價和對價格的影響都很小。`,
                `<b>效率</b>：新資訊很快反映在價格上。`,
                `<b>公平和保障</b>：所有參與者遵守同一套規則，有監管機構執法。`],
               [`<b>Liquidity</b>: large amounts can be bought or sold quickly at prices close to the last trade.`,
                `<b>Price continuity</b>: without new information, prices do not jump around.`,
                `<b>Transparency</b>: investors can see quotes, trade prices and volumes.`,
                `<b>Low trading costs</b>: commissions, bid–ask spreads and price impact are small.`,
                `<b>Efficiency</b>: new information is quickly reflected in prices.`,
                `<b>Fairness and protection</b>: everyone follows the same rules, enforced by regulators.`]],
        ['dev', `因為同一隻股票在多個場所買賣，交易商要用<b>智能指令路由</b>（smart order router）：系統實時匯集各場所的報價，把客戶的指令拆分並送到價格最好的地方，同時遵守指令保障規則。路由的決定和各場所的回報都要記錄，以便日後證明已爭取最佳執行。`,
                `Because one stock trades on several marketplaces, dealers use a <b>smart order router</b>: it combines quotes from every marketplace in real time, splits a client's order and sends the pieces to the best prices while respecting the order protection rule. Routing decisions and each marketplace's fills must be recorded so the firm can later show it sought best execution.`]
      ]
    }
  ],
  quiz: [
    [`以下哪項最可能令外國投資者不願把資金投入一個國家？`, `Which of these would most likely discourage foreign investors from putting money into a country?`,
      [[`稅制經常無故改變，投資者權利缺乏保障`, `Tax rules change without warning and investors' rights are poorly protected`],
       [`通脹低而且穩定，貨幣價值平穩`, `Inflation is low and stable and the currency holds its value`],
       [`證券市場流動性高，資訊透明`, `Securities markets are liquid and transparent`],
       [`法院可靠，合約一般都能得到執行`, `Courts are reliable and contracts are generally enforced`]], 0,
      `資本流向風險與回報配合最好的地方。不可預測的稅制和薄弱的投資者保障都會增加風險，令投資者要求更高回報或撤資；其餘三項都會吸引資本。`,
      `Capital moves to where risk and reward combine best. Unpredictable taxes and weak investor protection add risk, so investors demand more or leave; the other three attract capital.`],
    [`與公司的普通股股東相比，公司的債券持有人：`, `Compared with a company's common shareholders, its bondholders:`,
      [[`有權投票選出董事會`, `Have the right to vote for the board of directors`],
       [`在清盤時優先受償，但不會分享利潤增長`, `Rank ahead in a liquidation but do not share in profit growth`],
       [`收取由董事會每季決定的股息`, `Receive dividends that the board decides each quarter`],
       [`承擔最大的風險，也有最大的上升空間`, `Bear the most risk and have the most upside`]], 1,
      `債權人收取合約訂明的利息，清盤時排在股東之前，但收入固定，公司賺得再多也不會增加。投票權、股息和無上限的上升空間屬普通股股東。`,
      `Creditors receive contractual interest and rank ahead of shareholders in a liquidation, but their income is fixed however well the company does. Votes, dividends and unlimited upside belong to common shareholders.`],
    [`一家公司停止支付優先股股息。以下哪項描述正確？`, `A company stops paying its preferred dividend. Which statement is correct?`,
      [[`公司已經違約，債權人可以要求清盤`, `The company is in default and creditors can force a liquidation`],
       [`優先股股東自動取得公司的控制權`, `Preferred shareholders automatically take control of the company`],
       [`這不算違約，因為優先股是股本而不是債務`, `It is not a default, because preferred shares are equity, not debt`],
       [`公司必須立即贖回所有優先股`, `The company must redeem all the preferred shares at once`]], 2,
      `優先股股息雖然通常固定，但不是合約上的債務，不派息不構成違約。優先股的權利會在第 8 章詳細討論。`,
      `Preferred dividends are usually fixed but are not a contractual debt, so skipping them is not a default. Chapter 8 covers preferred shareholders' rights in detail.`],
    [`以下哪項是貨幣市場工具？`, `Which of these is a money market instrument?`,
      [[`一家公司的普通股`, `A company's common shares`], [`三十年期省政府債券`, `A thirty-year provincial bond`], [`追蹤債券指數的 ETF`, `An ETF tracking a bond index`], [`聯邦政府 91 天期國庫券`, `A 91-day federal treasury bill`]], 3,
      `貨幣市場買賣年期一年或以下的債務工具，例如國庫券和商業票據。股票沒有到期日，三十年期債券屬資本市場，ETF 是投資基金。`,
      `The money market deals in debt with terms of a year or less, such as treasury bills and commercial paper. Shares have no maturity, a thirty-year bond is a capital market instrument and an ETF is an investment fund.`],
    [`加拿大的大部分債券在哪裏買賣？`, `Where do most Canadian bonds trade?`,
      [[`在交易商之間的場外市場，由交易商報價`, `In the over-the-counter market, with dealers quoting prices`],
       [`在多倫多證券交易所的中央指令簿`, `In the Toronto Stock Exchange's central order book`],
       [`在滿地可交易所的期權市場`, `In the Montréal Exchange's options market`],
       [`只在一級市場，發行後不能轉讓`, `Only in the primary market, with no resale after issue`]], 0,
      `債券主要在場外的交易商市場買賣，交易商以主事人身份報價；交易商之間亦會通過交易商間經紀交易。`,
      `Bonds trade mainly in the over-the-counter dealer market, where dealers quote prices as principals; dealers also trade with each other through inter-dealer brokers.`],
    [`另類交易系統（ATS）與證券交易所最主要的分別是：`, `The main way an alternative trading system (ATS) differs from a stock exchange is that it:`,
      [[`只可以買賣債券和其他各類定息證券`, `Can trade only bonds and other fixed-income securities`],
       [`不受任何證券監管機構監管`, `Is not overseen by any securities regulator`],
       [`不辦上市，只買賣交易所的上市證券`, `Lists no securities but trades those listed on exchanges`],
       [`只在交易所收市後才開始運作`, `Operates only after the exchanges have closed`]], 2,
      `ATS 不為公司辦理上市，而是為已在交易所上市的證券提供另一個交易地點；它們同樣受監管，交易受 CIRO 的市場規則約束。`,
      `An ATS does not list companies; it offers another place to trade securities already listed on exchanges. ATSs are regulated too, and their trading is subject to CIRO's market rules.`],
    [`加拿大上市的股票期權和加拿大政府債券期貨在哪裏買賣？`, `Where do Canadian-listed equity options and Government of Canada bond futures trade?`,
      [[`多倫多創業交易所`, `TSX Venture Exchange`], [`加拿大證券交易所`, `Canadian Securities Exchange`], [`CDS`, `CDS`], [`滿地可交易所`, `Montréal Exchange`]], 3,
      `滿地可交易所是加拿大的衍生工具交易所。CDS 負責結算、交收和存管，不是交易場所。`,
      `The Montréal Exchange is Canada's derivatives exchange. CDS handles clearing, settlement and custody; it is not a marketplace.`],
    [`「指令保障規則」主要防止甚麼情況？`, `What does the order protection rule mainly prevent?`,
      [[`交易商代客戶下單時收取過高的佣金`, `Dealers charging excessive commissions on client orders`],
       [`無視他處的較佳報價而以較差價格成交`, `A marketplace trading at a worse price while a better one is shown elsewhere`],
       [`投資者在一級市場認購過多的新股`, `Investors buying too many new shares in the primary market`],
       [`交易所在正常交易時段內暫停買賣`, `An exchange halting trading during market hours`]], 1,
      `同一隻股票在多個場所買賣時，指令保障規則確保成交不會「穿越」其他場所顯示的較佳價格；交易商亦要為客戶爭取最佳執行。`,
      `With one stock trading on several marketplaces, the order protection rule stops trades from "trading through" better prices displayed elsewhere; dealers must also seek best execution for clients.`]
  ],
  terms: [
    [`投資資本`, `Investment capital`, `投資者願意承擔風險、交給政府或企業使用以換取回報的資金。`, `Money investors are willing to put at risk by letting governments or businesses use it, in return for a reward.`],
    [`風險與回報的取捨`, `Risk–return trade-off`, `投資者承擔較高風險時，會要求較高的預期回報。`, `The principle that investors demand a higher expected return for taking more risk.`],
    [`債權人`, `Creditor`, `借出資金、有權收取利息和取回本金的一方，例如債券持有人。`, `A party that has lent money and is owed interest and principal, such as a bondholder.`],
    [`信用債券`, `Debenture`, `在加拿大通常指沒有特定資產作抵押、只以發行人信用支持的債券。`, `In Canada, usually a bond backed only by the issuer's credit, with no specific assets pledged.`],
    [`衍生工具`, `Derivative`, `價值來自標的資產（例如股票、利率或商品）的合約，例如期權和期貨。`, `A contract whose value comes from an underlying asset such as a stock, rate or commodity; options and futures are examples.`],
    [`貨幣市場`, `Money market`, `買賣年期一年或以下債務工具的市場，例如國庫券和商業票據。`, `The market for debt with terms of a year or less, such as treasury bills and commercial paper.`],
    [`拍賣市場`, `Auction market`, `買賣指令集中到指令簿，按價格和時間優先配對的市場，例如股票交易所。`, `A market where orders meet in a central book and are matched by price and time priority, such as a stock exchange.`],
    [`場外市場`, `Over-the-counter (OTC) market`, `沒有中央指令簿、由交易商互相報價和交易的市場，又稱交易商市場。`, `A market with no central order book, where dealers quote and trade with each other; also called a dealer market.`],
    [`另類交易系統`, `Alternative trading system (ATS)`, `不提供上市服務、但買賣在交易所上市證券的交易場所。`, `A marketplace that lists no securities but trades securities listed on exchanges.`],
    [`指令保障規則`, `Order protection rule`, `禁止交易場所在其他場所顯示較佳價格時，以較差價格成交的規則。`, `A rule barring a marketplace from trading at a worse price while a better price is displayed elsewhere.`],
    [`流動性`, `Liquidity`, `能夠迅速以接近現價的價格買賣大量證券的程度。`, `How readily large amounts can be bought or sold quickly at prices near the last trade.`]
  ]
});
