/* Mock exam bank — Course 2. Original questions written for this site; not CFA Institute material. */
IF.addExam('c2m1', [
  [`以「盡力推銷」方式發行時，承銷商會怎樣做？`, `In a best-efforts offering, the underwriter…`,
    [[`盡量出售，但不保證售出數量`, `sells what it can without guaranteeing the amount`], [`以協定價格買下全部證券，再轉售給投資者`, `buys the whole issue at an agreed price and resells it`], [`在股份開始交易之後才決定發行價`, `sets the issue price only after the shares start trading`]], 0,
    `包銷（firm commitment）由承銷商承擔賣不出的風險；盡力推銷則由發行人承擔。`, `In a firm commitment the underwriter bears the risk of unsold securities; in best efforts the issuer does.`],
  [`私人配售與公開發售有甚麼主要分別？`, `How does a private placement mainly differ from a public offering?`,
    [[`必須先在交易所上市，投資者才可以買入`, `It must be listed on an exchange before anyone can buy`], [`只向少數合資格投資者出售，披露要求較寬鬆`, `It is sold to a few qualified investors, with lighter disclosure`], [`所有散戶都可以透過招股書認購`, `It is open to all retail investors through a prospectus`]], 1,
    `私人配售省時和成本較低，但證券流動性通常較差，買家亦限於合資格投資者。`, `Private placements are quicker and cheaper, but the securities are usually less liquid and buyers are limited to qualified investors.`],
  [`儲架註冊讓發行人可以怎樣做？`, `What does shelf registration let an issuer do?`,
    [[`出售證券而毋須公佈任何披露文件`, `Sell securities without publishing any disclosure documents`], [`未經股東批准而回購已發行股份`, `Buy back issued shares without shareholder approval`], [`一次註冊，之後按需要分批發行`, `Register once, then issue in tranches as needed`]], 2,
    `儲架註冊令發行人可以在市況合適時迅速發行，毋須每次重新走完整個註冊程序。`, `Shelf registration lets issuers move quickly when conditions suit, without repeating the full registration each time.`],
  [`集合競價通常用來做甚麼？`, `What is a call auction typically used for?`,
    [[`集合訂單，以單一價格成交，例如開市時`, `Matching pooled orders at one price, such as at the open`], [`在整個交易日內逐筆不停地配對訂單`, `Matching each order continuously, one by one, through the day`], [`每天開市前把證券借給沽空的投資者`, `Lending securities to short sellers before each day's open`]], 0,
    `集合競價把訂單集中起來，在一個價格成交，有助在開市和收市時形成較可靠的價格。`, `A call auction pools orders and trades them at one price, helping form reliable prices at the open and close.`],
  [`在報價驅動市場中，價格由誰提供？`, `In a quote-driven market, who provides the prices?`,
    [[`在交易大堂上高聲喊價的拍賣官`, `An auctioneer calling out prices on the floor`], [`發行該證券並決定價格的公司`, `The company that issued the security`], [`報出買賣價的交易商（莊家）`, `Dealers (market makers) quoting bid and ask prices`]], 2,
    `報價驅動市場由交易商以自己的資本報價成交；訂單驅動市場則由投資者的訂單互相配對。`, `In quote-driven markets dealers trade from their own capital at their quotes; in order-driven markets investors' orders match each other.`]
]);

IF.addExam('c2m2', [
  [`以 50% 按金買入價值 10,000 元的股票，股價上升 10%。不計利息，投資者本金的回報是？`, `You buy $10,000 of shares with 50% margin and the price rises 10%. Ignoring interest, the return on your equity is…`,
    [[`10%`, `10%`], [`20%`, `20%`], [`5%`, `5%`]], 1,
    `本金 5,000 元，賺 1,000 元，回報 = 1,000 ÷ 5,000 = 20%。槓桿令回報放大一倍，虧損亦一樣。`, `Equity is $5,000 and the gain $1,000, so the return is 1,000 ÷ 5,000 = 20%. Leverage doubles the return, and losses too.`],
  [`止蝕賣盤會怎樣運作？`, `How does a stop (stop-loss) sell order work?`,
    [[`價格跌至止蝕價時，變成市價賣盤`, `It becomes a market sell order once the price hits the stop`], [`無論價格跌得多快，都保證以止蝕價成交`, `It guarantees the stop price, however fast prices fall`], [`價格升穿止蝕價時自動買入`, `It buys automatically when the price rises above the stop`]], 0,
    `觸發後變成市價盤，急跌時可能以明顯低於止蝕價的價格成交。`, `Once triggered it becomes a market order, so in a sharp fall it can fill well below the stop price.`],
  [`結算中的「淨額結算」是指？`, `In clearing, netting means…`,
    [[`每天收市後把每一筆交易獨立交收`, `settling every trade separately at the end of each day`], [`取消未能準時交收的交易`, `cancelling trades that cannot settle on time`], [`把每位成員的買賣互相抵銷，只交收淨額`, `offsetting each member's buys and sells to settle net amounts`]], 2,
    `淨額結算大幅減少需要轉移的證券和資金，從而降低成本和風險。`, `Netting greatly cuts the securities and cash that must move, lowering cost and risk.`],
  [`加拿大和美國股票的交收周期是 T+1，意思是？`, `Canadian and US shares settle on T+1. This means…`,
    [[`交易後一小時內交收`, `trades settle within an hour`], [`在交易日後的一個營業日交收`, `trades settle one business day after the trade date`], [`每月第一個營業日統一交收`, `trades settle on the first business day of each month`]], 1,
    `T 代表交易日；兩地自 2024 年 5 月起由 T+2 縮短至 T+1。`, `T is the trade date; both markets moved from T+2 to T+1 in May 2024.`],
  [`買賣差價為 10.00 元至 10.04 元。買入 1,000 股後立即賣出，差價成本約為？`, `The bid–ask is $10.00–$10.04. Buying 1,000 shares and selling them straight away costs about how much in spread?`,
    [[`4 元`, `$4`], [`400 元`, `$400`], [`40 元`, `$40`]], 2,
    `以賣出價 10.04 元買入、以買入價 10.00 元賣出，每股損失 0.04 元，1,000 股約 40 元。`, `You buy at the $10.04 ask and sell at the $10.00 bid, losing $0.04 a share, or about $40 on 1,000 shares.`]
]);

IF.addExam('c2m3', [
  [`一隻基金有資產 5,200 萬元、負債 200 萬元，已發行 500 萬個單位。每單位資產淨值是？`, `A fund has $52 million of assets, $2 million of liabilities and 5 million units. Its NAV per unit is…`,
    [[`10.00 元`, `$10.00`], [`10.40 元`, `$10.40`], [`9.60 元`, `$9.60`]], 0,
    `資產淨值 =（5,200 萬 − 200 萬）÷ 500 萬 = 10.00 元。`, `NAV = ($52m − $2m) ÷ 5m units = $10.00.`],
  [`與市值加權相比，等權重指數有甚麼特點？`, `Compared with cap weighting, an equal-weighted index…`,
    [[`給予最大型公司最高比重，交易需要較少`, `gives the biggest companies most weight and needs little trading`], [`提高小型公司的比重，並需要較頻密的再平衡`, `gives smaller companies more weight and needs more rebalancing`], [`比重固定不變，所以毋須再平衡`, `never needs rebalancing because its weights stay fixed`]], 1,
    `等權重指數每隻成分股比重相同，股價變動後比重會偏離，所以要定期調整回相同比重。`, `Each constituent has the same weight, and as prices move the weights drift, so they must be reset regularly.`],
  [`指數的「再平衡」是指？`, `What does rebalancing an index mean?`,
    [[`按指數規則定期調整成分股和比重`, `Periodically resetting constituents and weights by its rules`], [`每年年初把指數點數重設為 100`, `Resetting the index level to 100 at the start of each year`], [`讓投資者贖回追蹤指數的基金單位`, `Letting investors redeem units of funds that track it`]], 0,
    `再平衡令指數繼續反映它要代表的市場，亦會令追蹤它的基金產生交易成本。`, `Rebalancing keeps an index true to the market it represents, and creates trading costs for funds that track it.`],
  [`指數基金在甚麼情況下較適合使用抽樣複製？`, `When is sampling most useful for an index fund?`,
    [[`指數只有 10 隻大型、流動性高的成分股`, `When the index has only 10 large, liquid constituents`], [`投資者想以槓桿放大指數回報`, `When investors want leverage on the index return`], [`成分股太多或流動性太低，難以全部買入`, `When there are too many or too illiquid constituents to buy`]], 2,
    `抽樣只買入有代表性的部分成分股，節省成本，但追蹤誤差可能較大。`, `Sampling buys a representative subset, saving cost but possibly widening tracking error.`],
  [`與直接投資相比，間接投資有甚麼缺點？`, `What is a drawback of indirect investing compared with direct investing?`,
    [[`分散程度通常比自己持有幾隻股票還要低`, `It usually diversifies less than holding a few shares yourself`], [`要付收費，對持股和交稅時間的控制較少`, `It carries fees and gives less control over holdings and tax timing`], [`不容許任何專業人士管理資金`, `It rules out any professional management of the money`]], 1,
    `間接投資提供分散和專業管理，代價是收費和較少的控制權。`, `Indirect investing provides diversification and expertise in exchange for fees and less control.`]
]);

IF.addExam('c2m4', [
  [`對沖基金收費中的「門檻回報」是指？`, `In hedge fund fees, a hurdle rate means…`,
    [[`表現費只就超過某個回報率的部分收取`, `the performance fee applies only to returns above a set rate`], [`基金承諾虧損不會超過這個比率`, `the fund promises not to lose more than this rate`], [`投資者可以投入基金的最低金額`, `the smallest amount an investor may put into the fund`]], 0,
    `設有門檻回報時，基金要先為投資者賺到門檻以上的回報，經理才可以收取表現費。`, `With a hurdle, the fund must earn more than the hurdle for investors before the manager earns a performance fee.`],
  [`基金設有一年「鎖定期」，意思是？`, `A fund has a one-year lock-up. This means…`,
    [[`基金一年內不可以買賣證券`, `the fund cannot trade for a year`], [`經理一年內不可以收取任何費用`, `the manager cannot charge fees for a year`], [`投資者投資後一年內不可以贖回`, `investors cannot redeem for a year after investing`]], 2,
    `鎖定期和贖回通知期讓基金可以持有流動性較低的資產，但投資者的資金因此被鎖住。`, `Lock-ups and notice periods let a fund hold less liquid assets, but investors' money is tied up.`],
  [`基金的資產淨值曾高見 120 元，其後跌至 100 元，今年回升至 115 元。高水位線為 120 元，今年的表現費按甚麼計算？`, `A fund's NAV peaked at $120, fell to $100, and this year recovered to $115. With a high-water mark of $120, this year's performance fee is charged on…`,
    [[`由 100 元升至 115 元的利潤`, `the gain from $100 to $115`], [`不用收取表現費`, `nothing — no fee is due`], [`115 元的全部資產淨值`, `the whole $115 NAV`]], 1,
    `資產淨值仍低於高水位線 120 元，經理要先收復之前的虧損，才可以再收表現費。`, `NAV is still below the $120 high-water mark, so the manager must recover past losses before earning a performance fee again.`],
  [`對對沖基金作盡職審查時，應該檢查甚麼？`, `What should due diligence on a hedge fund examine?`,
    [[`主要看過去一年的回報是否跑贏指數`, `Mainly whether last year's return beat the index`], [`主要看經理的推廣資料和名聲`, `Mainly the manager's marketing material and reputation`], [`策略、風險控制、營運安排和投資條款`, `Its strategy, risk controls, operations and terms`]], 2,
    `很多對沖基金出事源於營運和管治問題，所以除了回報，還要檢查獨立行政人、託管人和核數師等安排。`, `Many hedge fund failures stem from operations and governance, so checks go beyond returns to the independent administrator, custodian and auditor.`],
  [`為甚麼組合基金可能適合資金較少的投資者？`, `Why might a fund of funds suit a smaller investor?`,
    [[`以較低門檻投資多隻對沖基金`, `It offers several hedge funds at a lower minimum`], [`收費比直接投資對沖基金更低`, `Its fees are lower than investing in hedge funds directly`], [`每年保證投資者有最低回報`, `It guarantees investors a minimum return each year`]], 0,
    `組合基金提供分散和經理篩選，但要付兩層收費。`, `A fund of funds offers diversification and manager selection, but with two layers of fees.`]
]);
