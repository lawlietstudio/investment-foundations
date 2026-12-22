/* Mock exam bank — CFA Level I · Alternative Investments. Original questions written for this site; not CFA Institute material.
   Format, as in module quizzes: [question zh, question en, [[option zh, option en] × 3], answer index, explanation zh, explanation en] */
IF.addExam('ai1', [
  [`與傳統投資相比，另類投資一般有甚麼特點？`, `Compared with traditional investments, what are alternative investments generally like?`,
    [[`流動性較低、透明度較低，而且較難估值`, `Less liquid, less transparent and harder to value`], [`每日可以贖回，而且收費很低`, `Redeemable daily at very low fees`], [`風險一定比股票和債券低`, `Always less risky than stocks and bonds`]], 0,
    `另類投資常涉及專門知識、較高收費、較少監管和披露，但可能提供分散效益。`, `Alternatives often require specialist knowledge, charge higher fees and have less regulation and disclosure, but may offer diversification.`],
  [`有限合夥人與普通合夥人管理的基金一起，直接投資於同一家公司，通常收費較低。這稱為甚麼？`, `A limited partner invests directly in a company alongside the GP's fund, usually at lower fees. What is this called?`,
    [[`共同投資`, `Co-investment`], [`基金投資`, `Fund investment`], [`公開市場投資`, `Public market investment`]], 0,
    `共同投資讓投資者以較低費用增加對個別項目的投資，但需要一定的分析能力。`, `Co-investment lets investors add exposure to individual deals at lower cost, though it requires some analytical capability.`],
  [`如果普通合夥人早期收取的附帶權益，因後來的虧損而超過協議的比例，要退還多出的部分。這是哪一項條款？`, `If a GP's earlier carried interest exceeds its agreed share because of later losses, the excess must be returned. Which provision is this?`,
    [[`追回條款`, `A clawback provision`], [`門檻回報`, `A hurdle rate`], [`追補條款`, `A catch-up clause`]], 0,
    `追回條款保障有限合夥人；門檻回報是收取附帶權益前的最低回報，追補條款讓普通合夥人在超過門檻後追回應得的比例。`, `A clawback protects LPs; a hurdle is the minimum return before carry, and a catch-up lets the GP make up its share once the hurdle is passed.`]
]);
IF.addExam('ai2', [
  [`對沖基金以年初資產 1 億元收取 2% 管理費，並就扣除管理費後的收益收取 20% 表現費（沒有門檻）。年內毛回報 15%。投資者的淨回報是多少？`, `A hedge fund charges a 2% management fee on beginning assets of $100m and a 20% incentive fee on gains net of the management fee (no hurdle). The gross return is 15%. What is the investor's net return?`,
    [[`10.4%`, `10.4%`], [`13.0%`, `13.0%`], [`10.0%`, `10.0%`]], 0,
    `年底 115 − 2 = 113（百萬元）；表現費 20% × 13 = 2.6；淨值 110.4，淨回報 10.4%。10.0% 錯誤地以毛收益計算表現費。`, `Year-end 115 − 2 = 113 ($m); incentive fee 20% × 13 = 2.6; net value 110.4, a 10.4% net return. 10.0% wrongly bases the incentive fee on the gross gain.`],
  [`私募基金的已繳資本是 100，累計分派 90，剩餘資產淨值 60。總值與已繳資本比率（TVPI）是多少？`, `A private fund has paid-in capital of 100, cumulative distributions of 90 and remaining NAV of 60. What is TVPI?`,
    [[`1.5 倍`, `1.5 times`], [`0.9 倍`, `0.9 times`], [`0.6 倍`, `0.6 times`]], 0,
    `TVPI = DPI + RVPI = 0.9 + 0.6 = 1.5 倍。0.9 是 DPI，0.6 是 RVPI。`, `TVPI = DPI + RVPI = 0.9 + 0.6 = 1.5 times. 0.9 is DPI and 0.6 is RVPI.`],
  [`為甚麼私募基金早期的回報往往是負數（J 形曲線）？`, `Why are a private fund's early returns often negative (the J-curve)?`,
    [[`早期要支付費用和成本，而投資尚未成熟`, `Fees and costs come early, before investments mature`], [`基金在早期只投資於政府債券`, `Funds hold only government bonds at first`], [`有限合夥人在早期必須收取分派`, `LPs must take distributions in the early years`]], 0,
    `管理費和交易成本在早期發生，投資的增值和退出要較後時間才實現。`, `Management fees and deal costs come early, while gains and exits come later.`]
]);
IF.addExam('ai3', [
  [`以下哪類公司最適合作槓桿收購的目標？`, `Which kind of company makes the best target for a leveraged buyout?`,
    [[`現金流穩定的成熟公司`, `A mature company with steady cash flows`], [`尚未有收入的初創公司`, `A start-up with no revenue yet`], [`現金流極不穩定的公司`, `A company with very volatile cash flows`]], 0,
    `槓桿收購以大量借款收購，要以公司的現金流償還債務，所以需要穩定的現金流。`, `An LBO is funded with heavy borrowing repaid from the company's cash flow, so steady cash flow is essential.`],
  [`為開發首個產品和測試市場而提供的資金，通常在公司有收入之前，屬於哪個階段？`, `Funding to build a first product and test the market, usually before any revenue, belongs to which stage?`,
    [[`種子期`, `Seed stage`], [`後期（上市前）`, `Later stage (pre-IPO)`], [`收購期`, `Buyout stage`]], 0,
    `創業投資按發展階段分為天使、種子、早期和後期；收購則屬於槓桿收購。`, `Venture capital runs from angel and seed to early and later stages; buyouts belong to leveraged buyouts.`],
  [`常附帶認股權證等股權權益的次級私人債務稱為甚麼？`, `What is subordinated private debt that often comes with warrants or other equity kickers called?`,
    [[`夾層債務`, `Mezzanine debt`], [`直接貸款`, `Direct lending`], [`不良債務`, `Distressed debt`]], 0,
    `夾層債務位於優先債務和股權之間，以較高利息和股權權益補償較高的風險。`, `Mezzanine debt sits between senior debt and equity, compensated for higher risk with higher interest and equity kickers.`]
]);
IF.addExam('ai4', [
  [`一幢物業的淨營運收入是 240 萬元，市場資本化率是 6%。以直接資本化法估計的價值是多少？`, `A property's net operating income is $2.4 million and the market cap rate is 6%. What is its value by direct capitalisation?`,
    [[`4,000 萬元`, `$40.0 million`], [`3,429 萬元`, `$34.3 million`], [`4,800 萬元`, `$48.0 million`]], 0,
    `價值 = 240 萬 ÷ 6% = 4,000 萬元。3,429 萬和 4,800 萬分別用了 7% 和 5% 的資本化率。`, `Value = $2.4m ÷ 6% = $40.0m. $34.3m and $48.0m use cap rates of 7% and 5%.`],
  [`以估值為本的房地產指數有甚麼常見問題？`, `What is a common problem with appraisal-based real estate indexes?`,
    [[`平滑效應令波動率和相關性被低估`, `Smoothing understates volatility and correlations`], [`每日以實際成交價重新計算，波動太大`, `They are recalculated daily from trades and too volatile`], [`不包括任何租金收入`, `They exclude all rental income`]], 0,
    `估值不常進行而且參考過去的估值，令指數回報看來比實際平穩。`, `Valuations are infrequent and anchored on past appraisals, so index returns look smoother than reality.`],
  [`投資一條已經營運的收費道路，屬於哪類基建投資？`, `Investing in a toll road that is already operating is which kind of infrastructure investment?`,
    [[`褐地投資`, `A brownfield investment`], [`綠地投資`, `A greenfield investment`], [`社會基建投資`, `A social infrastructure investment`]], 0,
    `褐地是已建成並營運的資產，風險較低；綠地是尚待興建的項目，風險較高。`, `Brownfield assets are built and operating, with lower risk; greenfield projects are yet to be built, with higher risk.`]
]);
IF.addExam('ai5', [
  [`期貨市場處於正價差（contango），期貨價格高於現貨。對持有期貨長倉的投資者有甚麼影響？`, `A futures market is in contango, with futures above spot. What is the effect on an investor holding long futures?`,
    [[`轉倉回報為負數`, `A negative roll return`], [`轉倉回報為正數`, `A positive roll return`], [`抵押品回報為負數`, `A negative collateral return`]], 0,
    `轉倉時要賣出較便宜的近月合約、買入較貴的遠月合約，所以轉倉回報為負。`, `Rolling means selling the cheaper near contract and buying the dearer far one, so the roll return is negative.`],
  [`完全以抵押品支持的商品期貨，總回報由哪些部分組成？`, `What makes up the total return on fully collateralised commodity futures?`,
    [[`現貨回報、轉倉回報和抵押品回報`, `Spot, roll and collateral returns`], [`現貨回報，以及期貨的轉倉回報`, `Spot and roll returns only, with nothing else`], [`現貨回報，以及商品的股息收入`, `Spot return plus the dividends paid on the commodity`]], 0,
    `抵押品（通常是短期國庫券）賺取利息，構成回報的第三部分。`, `The collateral, usually Treasury bills, earns interest and forms the third part of the return.`],
  [`林地投資的回報來源有甚麼特點？`, `What is distinctive about the return sources of timberland?`,
    [[`樹木自然生長，砍伐時間有彈性`, `Trees grow naturally, and harvests can wait for better prices`], [`回報完全來自每年固定的租金收入`, `Returns come entirely from fixed rents`], [`林地完全不受天氣和自然災害影響`, `Timberland is unaffected by weather and disasters`]], 0,
    `林地回報來自生物生長、木材價格和土地價值，砍伐時間有彈性，但亦面對火災、蟲害等風險。`, `Timberland returns come from biological growth, timber prices and land value, with flexible harvest timing, though fire and pests are risks.`]
]);
IF.addExam('ai6', [
  [`同時持有好倉和淡倉、令組合對整體市場的貝他接近零的策略稱為甚麼？`, `What is a strategy that holds long and short positions so that the portfolio's market beta is close to zero?`,
    [[`股票市場中性`, `Equity market neutral`], [`環球宏觀`, `Global macro`], [`不良證券`, `Distressed securities`]], 0,
    `市場中性策略賺取選股的超額回報，盡量消除市場方向的影響。`, `Market-neutral strategies aim to earn stock-selection returns while removing market direction.`],
  [`以換股方式收購的交易宣佈後，合併套利基金通常怎樣部署？`, `After a stock-for-stock takeover is announced, how does a merger arbitrage fund usually position?`,
    [[`買入目標公司，沽空收購方`, `Buy the target and short the acquirer`], [`沽空目標公司，買入收購方`, `Short the target and buy the acquirer`], [`同時買入兩家公司的股份`, `Buy both companies' shares`]], 0,
    `收購完成後目標公司股價會向收購價收窄；主要風險是交易告吹。`, `The target's price converges on the offer when the deal closes; the main risk is the deal failing.`],
  [`高水位線條款有甚麼作用？`, `What does a high-water mark provision do?`,
    [[`只就超過以往最高淨值的收益收取表現費`, `Charges incentive fees only on gains above the prior peak`], [`保證投資者每年最少有某個回報`, `Guarantees investors a minimum yearly return`], [`限制投資者每年只可以贖回一次`, `Limits investors to one redemption a year`]], 0,
    `高水位線避免經理在虧損後回升至原有水平時再次收取表現費。`, `A high-water mark stops a manager charging incentive fees again for merely recovering earlier losses.`]
]);
IF.addExam('ai7', [
  [`任何人都可以加入和參與驗證交易的區塊鏈稱為甚麼？`, `What is a blockchain that anyone can join and help validate called?`,
    [[`無需許可的區塊鏈`, `A permissionless blockchain`], [`需要許可的區塊鏈`, `A permissioned blockchain`], [`中央結算系統`, `A central clearing system`]], 0,
    `無需許可的區塊鏈開放給所有人；需要許可的區塊鏈只讓獲授權的參與者加入，常見於金融機構。`, `Permissionless chains are open to all; permissioned chains admit only authorised participants and are common among financial firms.`],
  [`穩定幣的設計目的是甚麼？`, `What are stablecoins designed to do?`,
    [[`保持穩定的價值，通常與法定貨幣掛鈎`, `Hold a stable value, usually pegged to a fiat currency`], [`提供比其他加密資產更高的回報`, `Earn higher returns than other crypto assets`], [`取代所有中央銀行發行的貨幣`, `Replace all central bank money`]], 0,
    `穩定幣通常以儲備資產支持，價值能否維持取決於儲備的質素和管理。`, `Stablecoins are usually backed by reserves, and whether the value holds depends on the quality and management of those reserves.`],
  [`買入持有比特幣的交易所買賣產品，屬於哪種投資方式？`, `Buying units of an exchange-traded product that holds bitcoin is which way of investing?`,
    [[`間接投資`, `Indirect investment`], [`直接持有加密資產`, `Direct holding of the crypto asset`], [`挖礦`, `Mining`]], 0,
    `透過基金、交易所買賣產品或相關公司股份投資屬間接投資；直接投資要自行保管加密資產。`, `Investing through funds, ETPs or shares of related companies is indirect; direct investment means holding the crypto asset oneself.`]
]);
