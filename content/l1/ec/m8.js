/* CFA Level I · Economics · LM8 — Exchange Rate Calculations (original content) */
IF.addModule({
  id: 'ec8',
  intro: [
    `本單元集中處理匯率的計算：怎樣由兩個報價推算交叉匯率、發現報價不一致時怎樣進行三角套利；以及即期匯率、遠期匯率和兩地利率之間的無套利關係，包括遠期點數、遠期溢價和折讓的計算和解讀。`,
    `This module is about exchange rate arithmetic: deriving cross rates from two quotes and running a triangular arbitrage when quotes disagree, and the no-arbitrage link between spot rates, forward rates and the two interest rates, including how to compute and read forward points and forward premiums and discounts.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`交叉匯率與三角套利`, `Cross rates and triangular arbitrage`],
      blocks: [
        ['p', `交叉匯率（cross rate）是由兩種貨幣各自兌第三種貨幣（通常是美元）的匯率推算出來的匯率。計算時要令共同貨幣互相抵銷：把報價寫成分數，「美元」一個在分子、一個在分母，就可以直接相乘。`,
              `A cross rate is an exchange rate derived from each currency's rate against a third currency, usually the US dollar. Arrange the quotes so the common currency cancels: write each quote as a fraction with the US dollar once on top and once below, and multiply.`],
        ['f', `EUR/CAD = EUR/USD × USD/CAD；CAD/JPY = USD/JPY ÷ USD/CAD；CAD/USD = 1 ÷ USD/CAD`, `交叉匯率和反向報價`, `Cross rates and inverse quotes`],
        ['ex', `例子：計算交叉匯率`, `Example: computing cross rates`,
              `EUR/USD = 1.08，USD/CAD = 1.37。EUR/CAD = 1.08 × 1.37 = 1.4796：1 歐元可以換 1.08 美元，再換成 1.4796 加元。若 USD/JPY = 150，CAD/JPY = 150 ÷ 1.37 = 109.49：兩個報價的基準貨幣都是美元，所以要相除。`,
              `EUR/USD = 1.08 and USD/CAD = 1.37. EUR/CAD = 1.08 × 1.37 = 1.4796: one euro buys US$1.08, which buys C$1.4796. With USD/JPY = 150, CAD/JPY = 150 ÷ 1.37 = 109.49: both quotes have the US dollar as base, so divide.`],
        ['w', 'cross', { usdcad: 1.37, eurusd: 1.08, later: 1.4 }],
        ['p', `如果交易商報出的交叉匯率與推算出來的不同，就有三角套利（triangular arbitrage）的機會：在報價偏高的一方賣出，經另外兩個報價買回，無風險地賺取差額。實際上，交易商的買賣差價通常足以消除微小的偏差。`,
              `If a dealer quotes a cross rate different from the derived one, there is a triangular arbitrage: sell where the quote is too high and buy back through the other two quotes, pocketing the difference without risk. In practice dealers' bid–offer spreads usually wipe out tiny gaps.`],
        ['ex', `例子：三角套利`, `Example: triangular arbitrage`,
              `推算的 EUR/CAD 是 1.4796，但一間交易商報 1.4900，即在這間交易商處歐元偏貴。以 100 萬歐元開始：按 1.4900 賣給交易商，得 149 萬加元；按 1.37 換成 1,087,591 美元；再按 1.08 換回 1,007,029 歐元。不計交易成本，賺取約 7,029 歐元。`,
              `The derived EUR/CAD is 1.4796, but one dealer quotes 1.4900, so the euro is dear at that dealer. Start with €1 million: sell it to the dealer at 1.4900 for C$1.49 million, convert to US$1,087,591 at 1.37, and back to €1,007,029 at 1.08. Before costs, the profit is about €7,029.`],
        ['key', `交叉匯率令共同貨幣抵銷：EUR/CAD = EUR/USD × USD/CAD；報價與推算的交叉匯率不一致時，可以進行三角套利。`,
                `Cross rates cancel the common currency: EUR/CAD = EUR/USD × USD/CAD; when a quote disagrees with the derived cross, triangular arbitrage is possible.`]
      ]
    },
    {
      id: 'l2',
      title: [`遠期匯率、遠期點數與利率平價`, `Forward rates, forward points and interest rate parity`],
      blocks: [
        ['p', `遠期匯率由無套利關係決定：把資金存在報價貨幣，與把資金換成基準貨幣存款、再鎖定遠期匯率換回，結果必須相同。這就是拋補利率平價（covered interest rate parity）。貨幣市場利率通常按一年 360 日計算（英鎊等少數貨幣按 365 日）。`,
              `Forward rates are fixed by no-arbitrage: depositing in the price currency must end up the same as converting to the base currency, depositing it and locking in the forward rate to convert back. This is covered interest rate parity. Money market rates usually use a 360-day year (365 for a few currencies such as sterling).`],
        ['f', `F = S × (1 + i_報價 × 日數/360) ÷ (1 + i_基準 × 日數/360)`, `F 和 S 以每單位基準貨幣兌多少報價貨幣表示`, `F and S are in units of the price currency per unit of the base currency`],
        ['p', `遠期匯率通常以遠期點數（forward points）報價：點數 = (F − S) × 10,000（以四個小數位報價的貨幣對）。直接遠期匯率（outright forward）= 即期匯率 + 點數 ÷ 10,000。基準貨幣的利率高於報價貨幣時，點數是負數，基準貨幣以遠期折讓（forward discount）報價；利率較低時，點數是正數，以遠期溢價（forward premium）報價。`,
              `Forwards are usually quoted in forward points: points = (F − S) × 10,000 for pairs quoted to four decimals. The outright forward = spot + points ÷ 10,000. When the base currency's interest rate is above the price currency's, points are negative and the base trades at a forward discount; when it is lower, points are positive and the base trades at a forward premium.`],
        ['ex', `例子：90 日的美元兌加元遠期`, `Example: a 90-day USD/CAD forward`,
              `即期 USD/CAD = 1.3700，加元利率 3%，美元利率 4%。F = 1.3700 × (1 + 0.03 × 90/360) ÷ (1 + 0.04 × 90/360) = 1.3666，遠期點數 = −33.9。美元利率較高，所以以遠期折讓報價：折讓 0.248%，年化約 0.99%，大致等於兩地利率之差。`,
              `Spot USD/CAD = 1.3700, the Canadian dollar rate is 3% and the US dollar rate 4%. F = 1.3700 × (1 + 0.03 × 90/360) ÷ (1 + 0.04 × 90/360) = 1.3666, so the forward points are −33.9. The US dollar earns more interest, so it trades at a forward discount of 0.248%, about 0.99% annualised, roughly the interest rate gap.`],
        ['w', 'fxpts', { s: 1.37, ip: 3, ib: 4, days: 90, q: 1.364, amt: 1000000, pair: ['USD', 'CAD'] }],
        ['p', `如果市場報價偏離無套利遠期匯率，就出現拋補利率套利（covered interest arbitrage）。計算器顯示了套利的方向和到期時的利潤：報價偏低時，借入基準貨幣、換成報價貨幣存款，並按報價買入基準貨幣遠期；報價偏高時，做法相反。`,
              `If a quoted forward strays from the no-arbitrage rate, covered interest arbitrage opens up. The calculator shows the direction and the profit at maturity: when the quote is too low, borrow the base currency, convert and deposit the price currency, and buy the base forward at the quote; when it is too high, do the reverse.`],
        ['warn', `把遠期匯率當作對將來即期匯率的預測。遠期匯率是由利率差距按無套利原則決定的；它與市場對將來匯率的預期是兩回事。高息貨幣以遠期折讓報價，並不代表市場預期它會貶值。`,
                 `Treating the forward rate as a forecast of the future spot rate. It is set by the interest rate gap through no-arbitrage, which is a different matter from what the market expects; a high-yield currency trading at a forward discount does not mean the market expects it to fall.`],
        ['key', `F = S × (1 + i_報價 τ) ÷ (1 + i_基準 τ)；遠期點數 = (F − S) × 10,000；利率較高的貨幣以遠期折讓報價。`,
                `F = S × (1 + i_price τ) ÷ (1 + i_base τ); forward points = (F − S) × 10,000; the higher-rate currency trades at a forward discount.`]
      ]
    }
  ],
  quiz: [
    [`EUR/USD = 1.10，USD/CAD = 1.35。EUR/CAD 是多少？`, `EUR/USD = 1.10 and USD/CAD = 1.35. What is EUR/CAD?`,
      [[`0.8148`, `0.8148`], [`1.4850`, `1.4850`], [`1.2273`, `1.2273`]], 1,
      `1.10 × 1.35 = 1.4850，美元互相抵銷。`, `1.10 × 1.35 = 1.4850; the US dollars cancel.`],
    [`USD/JPY = 150，USD/CAD = 1.40。CAD/JPY 是多少？`, `USD/JPY = 150 and USD/CAD = 1.40. What is CAD/JPY?`,
      [[`107.14`, `107.14`], [`210.00`, `210.00`], [`0.0093`, `0.0093`]], 0,
      `兩個報價的基準都是美元，所以相除：150 ÷ 1.40 = 107.14。`, `Both quotes have the US dollar as base, so divide: 150 ÷ 1.40 = 107.14.`],
    [`推算的 EUR/CAD 是 1.4796，一間交易商報 1.4900。應該怎樣套利？`, `The derived EUR/CAD is 1.4796 and a dealer quotes 1.4900. How do you arbitrage?`,
      [[`按 1.4900 向交易商買入歐元，再經美元賣出`, `Buy euros from the dealer and sell them via dollars`], [`按 1.4900 賣出歐元，再經美元買回`, `Sell euros to the dealer and rebuy them via dollars`], [`兩個報價只差一點，沒有套利機會`, `The gap is small, so there is no arbitrage`]], 1,
      `交易商處的歐元偏貴，所以在那裏賣出。`, `The euro is dear at that dealer, so sell it there.`],
    [`即期 1.3700，遠期點數 −34。直接遠期匯率是多少？`, `Spot is 1.3700 and the forward points are −34. What is the outright forward?`,
      [[`1.3734`, `1.3734`], [`1.0300`, `1.0300`], [`1.3666`, `1.3666`]], 2,
      `1.3700 + (−34) ÷ 10,000 = 1.3666。`, `1.3700 + (−34) ÷ 10,000 = 1.3666.`],
    [`基準貨幣的利率高於報價貨幣的利率，基準貨幣的遠期會怎樣報價？`, `If the base currency's interest rate is above the price currency's, how does the base currency trade forward?`,
      [[`以遠期折讓報價`, `At a forward discount`], [`以遠期溢價報價`, `At a forward premium`], [`與即期匯率相同`, `At the spot rate`]], 0,
      `折讓抵銷基準貨幣較高的利息。`, `The discount offsets the base currency's higher interest.`],
    [`即期 USD/CAD = 1.40，美元一年利率 5%，加元一年利率 3%。一年期遠期是多少？`, `Spot USD/CAD = 1.40, the one-year US rate is 5% and the Canadian rate 3%. What is the one-year forward?`,
      [[`1.4272`, `1.4272`], [`1.3733`, `1.3733`], [`1.4000`, `1.4000`]], 1,
      `1.40 × 1.03 ÷ 1.05 = 1.3733。`, `1.40 × 1.03 ÷ 1.05 = 1.3733.`],
    [`市場報出的遠期匯率高於無套利遠期，應該怎樣套利？`, `A quoted forward is above the no-arbitrage forward. How do you arbitrage?`,
      [[`借入基準貨幣、即期賣出，並買入基準貨幣遠期`, `Borrow the base, sell it spot and buy the base forward`], [`借入報價貨幣、買入基準貨幣，並沽出其遠期`, `Borrow the price currency, buy the base, sell it forward`], [`不用做任何事，因為沒有套利機會`, `Do nothing, because there is no arbitrage to capture`]], 1,
      `基準貨幣的遠期太貴，所以按報價沽出。`, `The base currency is too dear forward, so sell it forward at the quote.`],
    [`以下哪一項最能描述遠期匯率？`, `Which best describes a forward exchange rate?`,
      [[`市場對將來即期匯率的最佳預測`, `The market's best forecast of the future spot rate`], [`由中央銀行定下的匯率`, `A rate set by central banks`], [`按利率差距令套利消失的匯率`, `The rate that removes arbitrage given the rate gap`]], 2,
      `遠期匯率由拋補利率平價決定，不是預測。`, `It is set by covered interest rate parity, not by forecasts.`]
  ],
  terms: [
    [`交叉匯率`, `Cross rate`, `由兩種貨幣各自兌第三種貨幣的匯率推算出的匯率。`, `An exchange rate derived from each currency's rate against a third.`],
    [`反向報價`, `Inverse quote`, `把基準貨幣和報價貨幣對調的報價，等於原報價的倒數。`, `A quote with base and price swapped, equal to the reciprocal.`],
    [`三角套利`, `Triangular arbitrage`, `利用三個匯率報價不一致而無風險獲利。`, `Riskless profit from three inconsistent exchange rate quotes.`],
    [`遠期點數`, `Forward points`, `遠期匯率與即期匯率之差乘以 10,000。`, `The forward minus the spot rate, times 10,000.`],
    [`直接遠期匯率`, `Outright forward`, `即期匯率加遠期點數得出的遠期匯率。`, `The forward rate found by adding forward points to spot.`],
    [`遠期溢價`, `Forward premium`, `遠期匯率高於即期匯率，基準貨幣的遠期較貴。`, `A forward above spot: the base currency is dearer forward.`],
    [`遠期折讓`, `Forward discount`, `遠期匯率低於即期匯率，基準貨幣的遠期較便宜。`, `A forward below spot: the base currency is cheaper forward.`],
    [`拋補利率套利`, `Covered interest arbitrage`, `遠期報價偏離利率平價時，借貸、兌換和遠期合約組合的無風險套利。`, `Riskless arbitrage combining borrowing, conversion and a forward when a quote breaks interest parity.`],
    [`無拋補利率平價`, `Uncovered interest rate parity`, `預期的匯率變動抵銷兩地利率差距的假設，沒有以遠期合約鎖定。`, `The hypothesis that expected currency moves offset the interest gap, without a forward hedge.`]
  ]
});
