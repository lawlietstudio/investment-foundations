/* CFA Level I · Derivatives · LM10 — Valuing a Derivative Using a One-Period Binomial Model (original content) */
IF.addModule({
  id: 'dr10',
  intro: [
    `二項模型假設標的價格在一個期間後只會升至某個價格或跌至另一個價格。在這個簡化的世界裏，只要以標的和無風險借貸複製衍生工具的收益，就可以得出無套利價值；也可以用風險中性概率計算預期收益再以無風險利率折現，兩種方法結果相同。本單元介紹單期二項模型，並解釋風險中性定價的意義。`,
    `The binomial model assumes that after one period the underlying either rises to one price or falls to another. In this simplified world, replicating a derivative's payoff with the underlying and risk-free borrowing or lending gives its no-arbitrage value; so does computing the expected payoff with risk-neutral probabilities and discounting at the risk-free rate, and the two methods agree. This module covers the one-period binomial model and what risk-neutral pricing means.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`單期二項模型與複製`, `The one-period binomial model and replication`],
      blocks: [
        ['p', `設標的現價 S<sub>0</sub>，一期後上升至 S<sup>+</sup> = S<sub>0</sub> × u，或下跌至 S<sup>−</sup> = S<sub>0</sub> × d；期內無風險利率 r。衍生工具在兩種情況的收益分別是 c<sup>+</sup> 和 c<sup>−</sup>。只要買入 h 單位標的，再借入或借出適當金額，就可以令組合在兩種情況下的價值都與衍生工具相同：`,
              `Let the underlying be worth S<sub>0</sub> today and, after one period, either rise to S<sup>+</sup> = S<sub>0</sub> × u or fall to S<sup>−</sup> = S<sub>0</sub> × d, with a risk-free rate r for the period. The derivative pays c<sup>+</sup> or c<sup>−</sup> in the two states. Buying h units of the underlying and borrowing or lending the right amount makes a portfolio worth exactly the same as the derivative in both states:`],
        ['f', [`h = (c<sup>+</sup> − c<sup>−</sup>) ÷ (S<sup>+</sup> − S<sup>−</sup>)；c<sub>0</sub> = h × S<sub>0</sub> − (h × S<sup>−</sup> − c<sup>−</sup>) ÷ (1 + r)`, `h = (c<sup>+</sup> − c<sup>−</sup>) ÷ (S<sup>+</sup> − S<sup>−</sup>); c<sub>0</sub> = h × S<sub>0</sub> − (h × S<sup>−</sup> − c<sup>−</sup>) ÷ (1 + r)`], `對沖比率和以複製計算的價值（認購期權的情況是借款）`, `Hedge ratio and value by replication (for a call, the second term is borrowing)`],
        ['ex', `例子：以複製為認購期權定價`, `Example: pricing a call by replication`,
              `股價 100，一期後上升 25% 至 125 或下跌 20% 至 80，期內無風險利率 5%。行使價 100 的認購期權：上升時收益 25，下跌時 0。對沖比率 h = (25 − 0) ÷ (125 − 80) = 0.5556。買入 0.5556 股（成本 55.56），並借入 0.5556 × 80 ÷ 1.05 = 42.33。檢查：股價升至 125 時，股票值 69.44，償還 44.44 後剩 25；跌至 80 時，股票值 44.44，償還後剩 0，與期權完全相同。所以期權價值 = 55.56 − 42.33 = 13.23。`,
              `A share is at 100 and after one period rises 25% to 125 or falls 20% to 80; the risk-free rate for the period is 5%. A call with an exercise price of 100 pays 25 if the share rises and 0 if it falls. Hedge ratio h = (25 − 0) ÷ (125 − 80) = 0.5556. Buy 0.5556 shares (cost 55.56) and borrow 0.5556 × 80 ÷ 1.05 = 42.33. Check: at 125 the shares are worth 69.44, leaving 25 after repaying 44.44; at 80 they are worth 44.44, leaving 0, exactly the call's payoffs. So the call is worth 55.56 − 42.33 = 13.23.`],
        ['w', 'binom', { type: 'call', s0: 100, up: 25, dn: 20, r: 5, k: 100 }],
        ['p', `下方計算器以 Δ 表示對沖比率、以 K 表示行使價。認購期權的對沖比率在 0 至 1 之間，代表買入標的並借款；認沽期權的對沖比率在 −1 至 0 之間，代表沽空標的並把資金借出。`,
              `The calculator writes the hedge ratio as Δ and the exercise price as K. A call's hedge ratio lies between 0 and 1, meaning buy the underlying and borrow; a put's lies between −1 and 0, meaning short the underlying and lend.`],
        ['key', `單期二項模型中，標的一期後升至 S<sub>0</sub>u 或跌至 S<sub>0</sub>d。買入 h = (c<sup>+</sup> − c<sup>−</sup>) ÷ (S<sup>+</sup> − S<sup>−</sup>) 單位標的並配合無風險借貸，可以完全複製衍生工具的收益，衍生工具的價值就是複製組合的成本。`,
                `In the one-period binomial model the underlying moves to S<sub>0</sub>u or S<sub>0</sub>d. Buying h = (c<sup>+</sup> − c<sup>−</sup>) ÷ (S<sup>+</sup> − S<sup>−</sup>) units of the underlying with risk-free borrowing or lending replicates the derivative exactly, so its value is the cost of that portfolio.`]
      ]
    },
    {
      id: 'l2',
      title: [`風險中性概率`, `Risk-neutral probabilities`],
      blocks: [
        ['p', `另一個方法是計算風險中性概率 π：它是令標的的預期價格按無風險利率增長的「概率」，即 π × S<sup>+</sup> + (1 − π) × S<sup>−</sup> = S<sub>0</sub> × (1 + r)。以 π 計算衍生工具的預期收益，再以無風險利率折現，就得出與複製相同的價值：`,
              `Another method uses the risk-neutral probability π: the "probability" that makes the underlying's expected price grow at the risk-free rate, so that π × S<sup>+</sup> + (1 − π) × S<sup>−</sup> = S<sub>0</sub> × (1 + r). Computing the derivative's expected payoff with π and discounting at the risk-free rate gives the same value as replication:`],
        ['f', [`π = (1 + r − d) ÷ (u − d)；c<sub>0</sub> = [π × c<sup>+</sup> + (1 − π) × c<sup>−</sup>] ÷ (1 + r)`, `π = (1 + r − d) ÷ (u − d); c<sub>0</sub> = [π × c<sup>+</sup> + (1 − π) × c<sup>−</sup>] ÷ (1 + r)`], `以風險中性概率定價（計算器以 q 表示 π）`, `Pricing with risk-neutral probabilities (the calculator writes π as q)`],
        ['ex', `例子：以風險中性概率為認沽期權定價`, `Example: pricing a put with risk-neutral probabilities`,
              `沿用上例，u = 1.25、d = 0.80、r = 5%。π = (1.05 − 0.80) ÷ (1.25 − 0.80) = 0.5556。認購期權 = 0.5556 × 25 ÷ 1.05 = 13.23，與複製結果相同。行使價 100 的認沽期權：上升時收益 0，下跌時 20，價值 = (1 − 0.5556) × 20 ÷ 1.05 = 8.47。檢查認沽認購平價：13.23 − 8.47 = 4.76，等於 100 − 100 ÷ 1.05。`,
              `Keep u = 1.25, d = 0.80 and r = 5%. π = (1.05 − 0.80) ÷ (1.25 − 0.80) = 0.5556. The call = 0.5556 × 25 ÷ 1.05 = 13.23, as by replication. A put with an exercise price of 100 pays 0 if the share rises and 20 if it falls, so it is worth (1 − 0.5556) × 20 ÷ 1.05 = 8.47. Checking put–call parity: 13.23 − 8.47 = 4.76, which equals 100 − 100 ÷ 1.05.`],
        ['w', 'binom', { type: 'put', s0: 100, up: 25, dn: 20, r: 5, k: 100 }],
        ['p', `模型要合理，必須 d 低於 1 + r，而 1 + r 低於 u。否則就有套利：如果標的最差也賺得比無風險利率多，借錢買入標的就一定賺錢；如果最好也賺得比無風險利率少，沽空標的並把資金借出就一定賺錢。`,
              `For the model to make sense, d must be below 1 + r and 1 + r below u. Otherwise there is an arbitrage: if even the worst outcome beats the risk-free rate, borrowing to buy the underlying always wins; if even the best outcome falls short, shorting it and lending always wins.`],
        ['key', `風險中性概率 π = (1 + r − d) ÷ (u − d)，令標的的預期回報等於無風險利率。衍生工具價值 = 以 π 計算的預期收益 ÷ (1 + r)，結果與複製相同。模型要求 d 低於 1 + r 低於 u，否則存在套利。`,
                `The risk-neutral probability π = (1 + r − d) ÷ (u − d) makes the underlying's expected return equal the risk-free rate. A derivative's value = its expected payoff using π ÷ (1 + r), matching replication. The model requires d below 1 + r below u; otherwise arbitrage exists.`]
      ]
    },
    {
      id: 'l3',
      title: [`風險中性定價的意義`, `What risk neutrality means`],
      blocks: [
        ['p', `風險中性定價並不是假設投資者真的不介意風險。它成立的原因，是衍生工具可以用標的和無風險借貸完全複製或對沖；標的的價格本身已經反映了投資者對風險的態度，所以衍生工具的價格不需要再另外考慮風險偏好或標的實際上升的概率。以風險中性的方式計算，只是一個得出無套利價格的便捷方法。`,
              `Risk-neutral pricing does not assume investors truly do not mind risk. It works because the derivative can be fully replicated or hedged with the underlying and risk-free borrowing; the underlying's price already reflects investors' attitude to risk, so the derivative's price needs no separate allowance for risk preferences or for the actual chance of an up move. Calculating as if investors were risk-neutral is just a convenient way to reach the no-arbitrage price.`],
        ['ex', `例子：實際概率不影響期權價格`, `Example: actual probabilities do not change the price`,
              `沿用上例。即使分析員估計股價上升的實際概率是 80%，股票的預期回報因此是 (0.8 × 125 + 0.2 × 80) ÷ 100 − 1 = 16%，認購期權的價值仍然是 13.23。如果有人以高於 13.23 的價格買入，交易商可以沽出期權並按 h = 0.5556 買入股票對沖，鎖定差價；實際概率高低並不影響這個套利。`,
              `Stay with the same example. Even if an analyst puts the actual chance of a rise at 80%, giving the share an expected return of (0.8 × 125 + 0.2 × 80) ÷ 100 − 1 = 16%, the call is still worth 13.23. If someone paid more than 13.23, a dealer could sell the call, buy h = 0.5556 shares as a hedge and lock in the difference, whatever the actual probabilities are.`],
        ['p', `真正影響期權價值的，是標的價格可能變動的幅度，即波動率。上例改為上升 40% 或下跌 30%（其他不變），風險中性概率變成 0.5，認購期權價值升至 19.05：價格可能的範圍越闊，期權越值錢。`,
              `What does drive an option's value is how far the underlying can move: its volatility. Change the example to a 40% rise or a 30% fall, all else the same, and the risk-neutral probability becomes 0.5 while the call's value rises to 19.05: the wider the range of possible prices, the more the option is worth.`],
        ['w', 'binom', { type: 'call', s0: 100, up: 40, dn: 30, r: 5, k: 100 }],
        ['p', `單期模型只是起點。把期間分得越來越細、組成多期的二項樹，就可以為更長期的期權定價，亦可以在每個節點檢查美式期權是否值得提早行使；期間無限細分時，結果會趨近 Black–Scholes–Merton 模型。這些內容會在較高程度的課程學習。`,
              `The one-period model is only a starting point. Splitting time into more and more periods to build a multi-period binomial tree prices longer-dated options and lets each node be checked for early exercise of American options; as the periods become infinitely small, the results approach the Black–Scholes–Merton model. These topics come at more advanced levels.`],
        ['key', `風險中性定價有效，是因為衍生工具可以用標的和無風險借貸複製，而不是因為投資者真的風險中性；所以標的實際上升的概率不影響衍生工具價格。影響期權價值的是價格可能的範圍（波動率）：範圍越闊，期權價值越高。`,
                `Risk-neutral pricing works because the derivative can be replicated with the underlying and risk-free borrowing, not because investors are truly risk-neutral; so the actual chance of an up move does not affect the price. What matters is the range of possible prices, the volatility: the wider the range, the more the option is worth.`]
      ]
    }
  ],
  quiz: [
    [`一期後股價為 60 或 40，認購期權的收益為 10 或 0。對沖比率是多少？`, `After one period the share is at 60 or 40 and a call pays 10 or 0. What is the hedge ratio?`,
      [[`0.25`, `0.25`], [`0.5`, `0.5`], [`2.0`, `2.0`]], 1,
      `(10 − 0) ÷ (60 − 40) = 0.5。`, `(10 − 0) ÷ (60 − 40) = 0.5.`],
    [`u = 1.2，d = 0.9，期內無風險利率 3%。風險中性上升概率約是多少？`, `With u = 1.2, d = 0.9 and a 3% risk-free rate for the period, what is the risk-neutral up probability, approximately?`,
      [[`0.43`, `0.43`], [`0.57`, `0.57`], [`0.50`, `0.50`]], 0,
      `(1.03 − 0.9) ÷ (1.2 − 0.9) = 0.43。`, `(1.03 − 0.9) ÷ (1.2 − 0.9) = 0.43.`],
    [`沿用上題，股價 50，行使價 50 的認購期權約值多少？`, `Using the last question with the share at 50, what is a call with an exercise price of 50 worth, approximately?`,
      [[`4.33`, `4.33`], [`10.00`, `10.00`], [`4.21`, `4.21`]], 2,
      `上升時收益 10，價值 = 0.4333 × 10 ÷ 1.03 = 4.21。`, `The up payoff is 10, so value = 0.4333 × 10 ÷ 1.03 = 4.21.`],
    [`風險中性概率是甚麼？`, `What is the risk-neutral probability?`,
      [[`標的價格實際上升的概率`, `The actual chance of an up move`], [`令標的預期回報等於無風險利率`, `Makes the expected return the risk-free rate`], [`投資者主觀估計的上升概率`, `Investors' own guess of an up move`]], 1,
      `它是定價工具，不是實際的概率。`, `It is a pricing device, not an actual probability.`],
    [`其他條件不變，標的實際上升的概率提高，二項模型中的期權價值會怎樣？`, `All else equal, if the actual chance of an up move rises, what happens to the option's binomial value?`,
      [[`上升`, `It rises`], [`下跌`, `It falls`], [`不變`, `It does not change`]], 2,
      `價值由複製決定，與實際概率無關。`, `Value comes from replication, not actual probabilities.`],
    [`上升和下跌的幅度都擴大，認購期權的價值會怎樣？`, `If both the up and down moves get larger, what happens to a call's value?`,
      [[`上升`, `It rises`], [`下跌`, `It falls`], [`不變`, `It does not change`]], 0,
      `價格可能的範圍越闊，期權越值錢。`, `A wider range of possible prices makes the option worth more.`],
    [`二項模型必須符合以下哪個條件，否則存在套利？`, `Which condition must the binomial model meet to rule out arbitrage?`,
      [[`1 + r 在 d 和 u 之間`, `1 + r lies between d and u`], [`1 + r 比 d 還要低`, `1 + r is below d`], [`1 + r 比 u 還要高`, `1 + r is above u`]], 0,
      `否則借錢買入或沽空標的一定賺錢。`, `Otherwise borrowing to buy or shorting the underlying always wins.`],
    [`複製一份認沽期權的組合通常包括甚麼？`, `What does a portfolio replicating a put usually involve?`,
      [[`買入標的並借入資金`, `Buying the underlying and borrowing`], [`沽空標的並借出資金`, `Shorting the underlying and lending`], [`只買入無風險債券`, `Buying only a risk-free bond`]], 1,
      `認沽期權的對沖比率是負數。`, `A put's hedge ratio is negative.`]
  ],
  terms: [
    [`二項模型`, `Binomial model`, `假設標的每期只會升至一個價格或跌至另一個價格的定價模型。`, `A model where the underlying moves to one of two prices each period.`],
    [`上升因子`, `Up factor (u)`, `標的上升時價格乘以的倍數。`, `The multiple applied to the price in an up move.`],
    [`下跌因子`, `Down factor (d)`, `標的下跌時價格乘以的倍數。`, `The multiple applied to the price in a down move.`],
    [`期權對沖比率`, `Option hedge ratio (h)`, `複製一份衍生工具所需的標的數量。`, `The units of underlying needed to replicate one derivative.`],
    [`風險中性概率`, `Risk-neutral probability (π)`, `令標的預期回報等於無風險利率的概率：(1 + r − d) ÷ (u − d)。`, `The probability making the underlying earn the risk-free rate: (1 + r − d) ÷ (u − d).`],
    [`二項樹`, `Binomial tree`, `把多個二項期間連起來的價格路徑圖。`, `A lattice of price paths linking several binomial periods.`]
  ]
});
