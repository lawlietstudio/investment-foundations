/* CFA Level II · Economics · LM1 — Currency Exchange Rates: Understanding Equilibrium Value (original content) */
IF.addModule({
  id: 'l2ec1',
  intro: [
    `匯率影響每一項海外投資。本單元由買賣差價和三角套利開始，再計算遠期合約的市值，然後說明五個國際平價條件之間的關係，以及為何它們短期常常失效，最後討論套息交易、資金流、政策和貨幣危機。匯率寫法是「報價貨幣／基礎貨幣」：USD/EUR 1.10 即 1 歐元兌 1.10 美元。`,
    `Exchange rates touch every foreign investment. This module starts with bid–offer spreads and triangular arbitrage, values forward contracts, then links the five international parity conditions and explains why they often fail in the short run, before covering carry trades, flows, policy and currency crises. Rates are written price/base: USD/EUR 1.10 means 1 euro costs 1.10 dollars.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`差價、三角套利和遠期合約`, `Spreads, triangular arbitrage and forwards`],
      blocks: [
        ['p', `交易商以<b>買入價</b>（bid）買入基礎貨幣，以較高的<b>賣出價</b>（offer）賣出。你的交易永遠用對你較差的一邊。差價受三類因素影響：該貨幣對在銀行同業市場的差價（視乎流動性、時段和波幅）、交易金額，以及你與交易商的關係和信用。遠期的差價一般隨年期擴大，因為流動性較低，信用和利率風險較高。`, `A dealer buys the base currency at the <b>bid</b> and sells it at the higher <b>offer</b>; you always trade on the side that is worse for you. The spread depends on the interbank spread for that pair (liquidity, time of day, volatility), the size of the trade, and your relationship and credit standing with the dealer. Forward spreads usually widen with maturity, because liquidity is lower and credit and interest rate risk are higher.`],
        ['h3', `三角套利`, `Triangular arbitrage`],
        ['p', `由兩組報價可以推算第三組。如果交易商的報價與推算的報價完全不重疊，就有套利機會。`, `Two quotes imply a third. If a dealer's quote does not overlap the implied one, there is an arbitrage.`],
        ['ex', `例子：日圓、美元、歐元`, `Example: yen, dollar and euro`, `JPY/USD 149.80–149.90，USD/EUR 1.0998–1.1002。隱含 JPY/EUR 買入價 = 149.80 × 1.0998 = 164.75；賣出價 = 149.90 × 1.1002 = 164.92。交易商報 165.20–165.35，買入價高於隱含賣出價。做法：經美元以 164.92 買入歐元，再以 165.20 賣給交易商，每 1 歐元賺 0.28 日圓；100 萬歐元約賺 28 萬日圓。`, `JPY/USD is 149.80–149.90 and USD/EUR 1.0998–1.1002. The implied JPY/EUR bid is 149.80 × 1.0998 = 164.75 and the offer 149.90 × 1.1002 = 164.92. A dealer quotes 165.20–165.35, a bid above the implied offer. Buy euros through the dollar at 164.92 and sell them to the dealer at 165.20, making JPY 0.28 per euro, or about JPY 280,000 on EUR 1 million.`],
        ['w', 'triarb', {}],
        ['h3', `遠期匯率和市值`, `Forward rates and marking to market`],
        ['f', [`F = S × (1 + i<sub>報價</sub> × 日數 ÷ 360) ÷ (1 + i<sub>基礎</sub> × 日數 ÷ 360)`, `F = S × (1 + i<sub>price</sub> × days ÷ 360) ÷ (1 + i<sub>base</sub> × days ÷ 360)`], `利率較高的貨幣，遠期呈貼水；F 高於 S，基礎貨幣呈升水`, `The higher-rate currency trades at a forward discount; F above S means the base currency is at a premium`],
        ['p', `例如 USD/EUR 現貨 1.1000，180 天美元利率 4.5%、歐元 2.5%，F = 1.1000 × 1.0225 ÷ 1.0125 = 1.1109，歐元有 109 點子的升水。`, `With spot USD/EUR at 1.1000 and 180-day rates of 4.5% for dollars and 2.5% for euros, F = 1.1000 × 1.0225 ÷ 1.0125 = 1.1109, a forward premium of 109 pips for the euro.`],
        ['ex', `例子：遠期合約值多少？`, `Example: what is the forward worth?`, `你早前以 1.1000 買入 1,000 萬歐元遠期，還有 90 天到期。現時同日到期的遠期買入價是 1.1150，90 天美元利率 4.4%。平倉後到期日盈利 = 1,000 萬 × 0.0150 = 150,000 美元；今日市值 = 150,000 ÷ (1 + 4.4% × 90 ÷ 360) = 148,368 美元。`, `You bought EUR 10 million forward at 1.1000, with 90 days left. The forward bid for the same date is now 1.1150 and the 90-day dollar rate 4.4%. Closing out locks in 10 million × 0.0150 = $150,000 at settlement, worth $150,000 ÷ (1 + 4.4% × 90 ÷ 360) = $148,368 today.`],
        ['w', 'fwdmtm', {}],
        ['key', `兩組報價不重疊才有三角套利。遠期升水或貼水由利差決定。計算遠期合約市值：以現時遠期價平倉，再用報價貨幣利率折現。`, `Triangular arbitrage needs quotes that don't overlap. Interest rate gaps set forward premiums and discounts. To value a forward, close it out at the current forward rate and discount at the price currency rate.`]
      ]
    },
    {
      id: 'l2',
      title: [`國際平價條件`, `The international parity conditions`],
      blocks: [
        ['tbl', { head: [[`條件`, `Condition`], [`內容`, `What it says`], [`現實中`, `In practice`]], rows: [
          [[`拋補利率平價`, `Covered interest rate parity`], [`對沖匯率後，兩地存款回報相同`, `Hedged deposits earn the same in both currencies`], [`靠套利維持，資金自由流動時大致成立`, `Enforced by arbitrage; holds closely when capital moves freely`]],
          [[`無拋補利率平價`, `Uncovered interest rate parity`], [`高息貨幣預期貶值，幅度等於利差`, `The higher-rate currency is expected to fall by the rate gap`], [`短期和中期大多不成立`, `Mostly fails over the short and medium term`]],
          [[`遠期匯率平價`, `Forward rate parity`], [`遠期匯率是將來現貨匯率的無偏預測`, `The forward rate is an unbiased forecast of the future spot rate`], [`要前兩者同時成立`, `Requires both conditions above`]],
          [[`購買力平價（相對）`, `Purchasing power parity (relative)`], [`高通脹貨幣貶值，幅度等於通脹差`, `The higher-inflation currency falls by the inflation gap`], [`短期弱，長期較可靠`, `Weak in the short run, better over long horizons`]],
          [[`國際費雪效應`, `International Fisher effect`], [`名義利差等於預期通脹差`, `The nominal rate gap equals the expected inflation gap`], [`要求實質利率在各地相等`, `Requires equal real rates across countries`]]] }],
        ['p', `把它們連起來：如果相對購買力平價和國際費雪效應都成立，無拋補利率平價亦成立；如果拋補和無拋補利率平價都成立，遠期匯率就是無偏預測。全部成立時，實質匯率不變，任何貨幣的實質回報都相同，也就沒有可靠的外匯交易策略。`, `They link up: if relative PPP and the international Fisher effect both hold, so does uncovered parity; if covered and uncovered parity both hold, the forward rate is an unbiased forecast. If everything held, real exchange rates would be constant, real returns would be equal in every currency, and no currency strategy could profit reliably.`],
        ['ex', `例子：由利差到預期匯率`, `Example: from rate gap to expected rate`, `一年期利率：美元 5%、歐元 2%。現貨 USD/EUR 1.1000。拋補利率平價給出遠期匯率 1.1000 × 1.05 ÷ 1.02 = 1.1324，這是可以鎖定的價格。無拋補利率平價則預測現貨會升至約 1.1324，這只是預測，不能鎖定。`, `One-year rates are 5% in dollars and 2% in euros, with spot USD/EUR at 1.1000. Covered parity gives a forward rate of 1.1000 × 1.05 ÷ 1.02 = 1.1324, a price you can lock in. Uncovered parity predicts that spot will rise to about 1.1324, which is only a forecast.`],
        ['h3', `怎樣預測和評估長期公允值？`, `Forecasting and long-run fair value`],
        ['p', `現貨匯率、遠期匯率和無拋補利率平價，短期預測能力都很差；購買力平價在多年的期限才有參考價值。評估長期均衡實質匯率有三種方法：<b>宏觀平衡法</b>（令經常帳回到可持續水平需要多大的匯率調整）、<b>外部可持續性法</b>（令對外資產或負債佔 GDP 比率穩定）和<b>簡化計量模型法</b>（以貿易條件、生產率等變數估計）。`, `The spot rate, the forward rate and uncovered parity all forecast poorly in the short run; PPP becomes useful over many years. Three approaches assess the long-run equilibrium real rate: the <b>macroeconomic balance</b> approach (what adjustment returns the current account to a sustainable level), the <b>external sustainability</b> approach (what stabilises net foreign assets or debt relative to GDP), and a <b>reduced-form econometric model</b> (estimated from variables such as terms of trade and productivity).`],
        ['key', `只有拋補利率平價靠無風險套利維持。無拋補利率平價和購買力平價是對預期的描述，短期經常失效。`, `Only covered interest rate parity is enforced by riskless arbitrage. Uncovered parity and PPP describe expectations and often fail in the short run.`]
      ]
    },
    {
      id: 'l3',
      title: [`套息交易、資金流、政策和危機`, `Carry trades, flows, policy and crises`],
      blocks: [
        ['p', `<b>套息交易</b>（carry trade）借入低息貨幣，投資於高息貨幣，賭的是無拋補利率平價不成立。平時收益穩定，但市場恐慌時高息貨幣會急跌，回報分佈呈負偏度和厚尾；常見的風險管理做法是在波幅或估值超過門檻時減倉。`, `A <b>carry trade</b> borrows a low-rate currency and invests in a high-rate one, betting that uncovered parity will fail. Returns are steady in calm times, but the high-rate currency can crash in a panic, so returns are negatively skewed with fat tails. A common control is to cut the position when volatility or valuation passes a threshold.`],
        ['ex', `例子：借日圓、買澳元`, `Example: borrow yen, buy Australian dollars`, `借日圓成本 0.5%，澳元利率 4.5%。一年內澳元兌日圓跌 3%。利潤 = 1.045 × 0.97 − 1 − 0.005 = 0.87%。澳元不變的話可賺 4.0%；跌幅超過約 3.8% 就會虧損。`, `Yen funding costs 0.5% and Australian dollars earn 4.5%. Over the year the Australian dollar falls 3% against the yen. Profit = 1.045 × 0.97 − 1 − 0.005 = 0.87%. With no currency move it would be 4.0%; a fall of more than about 3.8% makes a loss.`],
        ['w', 'fxcarry', {}],
        ['h3', `國際收支的影響`, `Balance of payments effects`],
        ['ul', [`<b>經常帳</b>：持續逆差會經三條途徑令貨幣轉弱：貿易流量、外國投資者持倉過多而調整組合，以及外債不可持續。`, `<b>資本流動</b>：短中期影響最大。實質利率高、風險溢價低，會吸引資金流入，令貨幣升值，有時會過度。`], [`<b>Current account</b>: a persistent deficit weakens a currency through trade flows, foreign investors rebalancing away from an oversized holding, and unsustainable external debt.`, `<b>Capital flows</b>: the dominant force in the short to medium term. High real rates and low risk premiums draw money in and lift the currency, sometimes too far.`]],
        ['h3', `政策組合（Mundell–Fleming 模型）`, `Policy mix (the Mundell–Fleming model)`],
        ['tbl', { head: [[`政策`, `Policy`], [`資本流動性高`, `High capital mobility`], [`資本流動性低`, `Low capital mobility`]], rows: [
          [[`寬鬆貨幣、寬鬆財政`, `Easy monetary, easy fiscal`], [`不確定`, `Uncertain`], [`貶值`, `Depreciates`]],
          [[`寬鬆貨幣、緊縮財政`, `Easy monetary, tight fiscal`], [`貶值`, `Depreciates`], [`不確定`, `Uncertain`]],
          [[`緊縮貨幣、寬鬆財政`, `Tight monetary, easy fiscal`], [`升值`, `Appreciates`], [`不確定`, `Uncertain`]],
          [[`緊縮貨幣、緊縮財政`, `Tight monetary, tight fiscal`], [`不確定`, `Uncertain`], [`升值`, `Appreciates`]]] }],
        ['p', `資本流動性高時，利率和資金流主導；流動性低時，貿易主導。其他理論亦有參考價值：貨幣模型重視相對貨幣供應和通脹；<b>Dornbusch 超調模型</b>指出價格短期黏性，寬鬆貨幣會令匯率先跌過長期水平，再回升；資產組合平衡模型則指長期財政赤字最終令投資者要求更高回報或貨幣貶值。`, `When capital moves freely, interest rates and flows dominate; when it doesn't, trade does. Other theories help too: monetary models stress relative money supply and inflation; the <b>Dornbusch overshooting</b> model says that with sticky prices, easy money pushes a currency below its long-run level before it recovers; the portfolio balance approach says lasting deficits eventually lead investors to demand higher returns or a weaker currency.`],
        ['h3', `干預和危機`, `Intervention and crises`],
        ['p', `政府干預匯市或實施資本管制，是為了防止貨幣升值過度、減少資金大量流入的泡沫，或保留貨幣政策自主。已發展市場的干預相對成交量太小，效果有限；新興市場儲備相對較大，效果略好。資本管制在強勁資金流之下，亦多數只能延緩壓力。`, `Governments intervene or impose capital controls to stop a currency rising too far, curb bubbles from heavy inflows, or keep monetary independence. In developed markets intervention is tiny against turnover and does little; emerging markets with larger relative reserves do somewhat better. Against strong flows, controls mostly just delay the pressure.`],
        ['p', `貨幣危機前的常見徵兆：資本市場開放而資金大量流入、銀行危機、<b>固定或部分固定匯率</b>、外匯儲備急跌、貨幣實質匯率遠高於平均水平、貿易條件轉差、貨幣供應相對儲備急升，以及通脹偏高。`, `Common warning signs of a currency crisis: liberalised markets with heavy foreign inflows, banking trouble, a <b>fixed or partly fixed exchange rate</b>, falling reserves, a real exchange rate far above its average, worsening terms of trade, money supply rising fast relative to reserves, and high inflation.`],
        ['key', `套息交易賺取利差，但承受高息貨幣急跌的風險。資本流動性高時，緊縮貨幣加寬鬆財政令貨幣升值。固定匯率、儲備下跌和實質匯率過高是危機先兆。`, `Carry trades earn the rate gap but bear crash risk. With high capital mobility, tight money plus easy fiscal policy lifts a currency. A fixed rate, falling reserves and an overvalued real rate warn of a crisis.`]
      ]
    }
  ],
  quiz: [
    [`CAD/USD 報 1.3500–1.3504，USD/GBP 報 1.2700–1.2703。隱含 CAD/GBP 的賣出價最接近多少？`, `CAD/USD is 1.3500–1.3504 and USD/GBP 1.2700–1.2703. The implied CAD/GBP offer is closest to:`, [[`1.7145`, `1.7145`], [`1.7154`, `1.7154`], [`1.0630`, `1.0630`]], 1, `1.3504 × 1.2703 = 1.7154。`, `1.3504 × 1.2703 = 1.7154.`],
    [`承上題，交易商報 CAD/GBP 1.7160–1.7170。應怎樣套利？`, `Continuing, a dealer quotes CAD/GBP 1.7160–1.7170. What is the arbitrage?`, [[`經美元買入英鎊，賣給交易商`, `Buy GBP through USD, sell to the dealer`], [`向交易商買入英鎊，經美元賣出`, `Buy GBP from the dealer, sell through USD`], [`沒有套利機會`, `There is no arbitrage`]], 0, `隱含賣出價 1.7154 低於交易商買入價 1.7160。`, `The implied offer of 1.7154 is below the dealer's bid of 1.7160.`],
    [`美元利率 5%，日圓利率 1%。日圓兌美元的遠期匯率應該怎樣？`, `Dollar rates are 5% and yen rates 1%. How should the yen trade forward against the dollar?`, [[`呈貼水`, `At a discount`], [`與現貨相同`, `Equal to spot`], [`呈升水`, `At a premium`]], 2, `低息貨幣遠期呈升水，抵銷利差。`, `The low-rate currency is at a forward premium that offsets the rate gap.`],
    [`你以 USD/GBP 1.2500 買入 500 萬英鎊遠期。現時同日到期遠期買入價是 1.2400，尚餘 180 天，美元利率 5%。合約市值最接近多少？`, `You bought GBP 5 million forward at USD/GBP 1.2500. The forward bid for the same date is now 1.2400, with 180 days left and a dollar rate of 5%. The contract is worth closest to:`, [[`−50,000 美元`, `−$50,000`], [`−48,780 美元`, `−$48,780`], [`48,780 美元`, `$48,780`]], 1, `500 萬 × (−0.01) ÷ 1.025 = −48,780。`, `5 million × (−0.01) ÷ 1.025 = −48,780.`],
    [`哪個平價條件是靠無風險套利維持？`, `Which parity condition is enforced by riskless arbitrage?`, [[`拋補利率平價`, `Covered interest rate parity`], [`無拋補利率平價`, `Uncovered interest rate parity`], [`購買力平價`, `Purchasing power parity`]], 0, `所有條款都可以預先鎖定；其餘兩項涉及不確定的將來匯率或價格。`, `Every leg can be locked in; the other two rest on uncertain future rates or prices.`],
    [`借入利率 1% 的瑞士法郎，投資於利率 7% 的墨西哥披索，一年內披索跌 5%。利潤最接近多少？`, `You borrow Swiss francs at 1% and invest in Mexican pesos at 7%; the peso falls 5% over the year. Profit is closest to:`, [[`1.0%`, `1.0%`], [`6.0%`, `6.0%`], [`0.65%`, `0.65%`]], 2, `1.07 × 0.95 − 1 − 0.01 = 0.65%。`, `1.07 × 0.95 − 1 − 0.01 = 0.65%.`],
    [`資本高度流動的國家，同時收緊貨幣政策和放寬財政政策。貨幣最可能怎樣？`, `A country with highly mobile capital tightens monetary policy and loosens fiscal policy. What will its currency most likely do?`, [[`貶值`, `Depreciate`], [`升值`, `Appreciate`], [`不變`, `Stay unchanged`]], 1, `兩者都推高利率，吸引資金流入。`, `Both push interest rates up and attract capital.`],
    [`以下哪項最可能是貨幣危機的先兆？`, `Which is most likely a warning sign of a currency crisis?`, [[`固定匯率而外匯儲備急跌`, `A fixed rate with fast-falling reserves`], [`實質匯率低於長期平均`, `A real rate below its long-run average`], [`貿易條件持續改善`, `Steadily improving terms of trade`]], 0, `政府捍衛固定匯率會消耗儲備。`, `Defending the peg uses up reserves.`]
  ],
  terms: [
    [`三角套利`, `Triangular arbitrage`, `利用三種貨幣報價不一致而獲利的無風險交易。`, `A riskless trade exploiting inconsistent quotes among three currencies.`],
    [`遠期升水`, `Forward premium`, `遠期匯率高於現貨匯率的差距。`, `The amount by which the forward rate exceeds spot.`],
    [`拋補利率平價`, `Covered interest rate parity`, `對沖匯率風險後，不同貨幣的存款回報相同。`, `Deposits in different currencies earn the same once currency risk is hedged.`],
    [`無拋補利率平價`, `Uncovered interest rate parity`, `預期匯率變動等於兩地利差。`, `The expected exchange rate change equals the interest rate gap.`],
    [`套息交易`, `Carry trade`, `借入低息貨幣，投資於高息貨幣。`, `Borrowing a low-rate currency to invest in a high-rate one.`],
    [`匯率超調`, `Exchange rate overshooting`, `因價格黏性，匯率短期變動超過長期所需幅度。`, `A short-run move beyond the long-run level because prices are sticky.`]
  ]
});
