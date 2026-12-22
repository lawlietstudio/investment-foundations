/* Mock exam bank — Course 5. Original questions written for this site; not CFA Institute material. */
IF.addExam('c5m1', [
  [`哪一位投資者最可能需要穩定收入和保本？`, `Which investor most likely needs steady income and capital preservation?`,
    [[`依靠積蓄生活的退休人士`, `A retiree living off savings`], [`準備儲蓄 40 年的 25 歲上班族`, `A 25-year-old saving for 40 years`], [`期限無限長的大學捐贈基金`, `A university endowment with no end date`]], 0,
    `退休人士要從組合提取生活費，承受損失的能力較低，所以重視收入和保本。`, `A retiree draws living costs from the portfolio and can absorb fewer losses, so income and preservation come first.`],
  [`捐贈基金的支出政策主要要平衡甚麼？`, `What does an endowment's spending policy mainly balance?`,
    [[`每年的支出和管理人的表現費`, `Each year's spending against the manager's performance fee`], [`今天的支出和為後代保持購買力`, `Spending today against preserving purchasing power for the future`], [`短期交易利潤和稅務負擔`, `Short-term trading profits against the tax bill`]], 1,
    `捐贈基金要長期支持開支，所以每年只動用部分資產，以免侵蝕將來的購買力。`, `An endowment supports spending indefinitely, so it pays out only part of its assets each year to protect future purchasing power.`],
  [`註冊退休儲蓄計劃（RRSP）的稅務安排是？`, `How are Registered Retirement Savings Plans (RRSPs) taxed?`,
    [[`供款不能扣稅，提款免稅`, `Contributions aren't deductible; withdrawals are tax-free`], [`供款可以扣稅，提款亦免稅`, `Contributions are deductible and withdrawals tax-free`], [`供款可以扣稅，提款時當作收入課稅`, `Contributions are deductible; withdrawals are taxed as income`]], 2,
    `RRSP 是延遲繳稅：供款時扣稅，提款時才課稅。供款不能扣稅而提款免稅的是 TFSA。`, `An RRSP defers tax: contributions are deductible and withdrawals taxed. Non-deductible contributions with tax-free withdrawals describe a TFSA.`],
  [`投資者因道德理由拒絕持有煙草公司股份。這屬於哪一類限制？`, `An investor refuses to hold tobacco companies for ethical reasons. Which kind of constraint is this?`,
    [[`獨特情況`, `Unique circumstances`], [`流動性`, `Liquidity`], [`投資期限`, `Time horizon`]], 0,
    `道德或宗教考慮、ESG 偏好和集中持有單一股份等，都屬獨特情況。`, `Ethical or religious preferences, ESG preferences and concentrated holdings all count as unique circumstances.`],
  [`投資者要求 3% 的實質回報，預期通脹 2%。所需的名義回報約為？`, `An investor needs a 3% real return and expects 2% inflation. The nominal return required is about…`,
    [[`1%`, `1%`], [`5%`, `5%`], [`6%`, `6%`]], 1,
    `(1 + 3%) × (1 + 2%) − 1 ≈ 5.06%，約 5%。`, `(1 + 3%) × (1 + 2%) − 1 ≈ 5.06%, or about 5%.`]
]);

IF.addExam('c5m2', [
  [`策略性資產配置是指？`, `What is strategic asset allocation?`,
    [[`按投資政策說明書訂立的長期目標資產比重`, `The long-term target mix of asset classes set out in the IPS`], [`根據短期市場看法暫時調整比重`, `Temporary shifts in weights based on short-term market views`], [`每日挑選最可能上升的股票`, `Picking the shares most likely to rise each day`]], 0,
    `策略性配置是長期的「錨」；短期偏離目標屬戰術性配置。`, `Strategic allocation is the long-term anchor; short-term deviations are tactical allocation.`],
  [`哪一種組合方式的分散效果最大？`, `Which combination gives the greatest diversification benefit?`,
    [[`相關係數接近 +1 的資產`, `Assets with correlation close to +1`], [`同一行業的多隻股票`, `Several shares in the same industry`], [`相關係數低或負的資產`, `Assets with low or negative correlation`]], 2,
    `相關係數越低，資產的升跌越能互相抵銷，組合風險下降得越多。`, `The lower the correlation, the more assets' moves offset each other and the more portfolio risk falls.`],
  [`10 萬元投資 20 年，扣費前年回報 6%。A 基金年費 0.25%，B 基金年費 1.75%。A 基金期末大約多出多少？`, `$100,000 is invested for 20 years at 6% a year before fees. Fund A charges 0.25% a year and fund B 1.75%. About how much more does fund A end with?`,
    [[`約 30,000 元`, `About $30,000`], [`約 76,000 元`, `About $76,000`], [`約 150,000 元`, `About $150,000`]], 1,
    `A：100,000 × 1.0575²⁰ ≈ 305,900 元；B：100,000 × 1.0425²⁰ ≈ 229,900 元；相差約 76,000 元。收費差距會複合累積，不止 1.5% × 20 年的 30,000 元。`, `A: 100,000 × 1.0575²⁰ ≈ $305,900; B: 100,000 × 1.0425²⁰ ≈ $229,900; the gap is about $76,000. Fee gaps compound — far more than 1.5% × 20 years = $30,000.`],
  [`過度自信偏差通常令投資者怎樣做？`, `Overconfidence bias usually leads investors to…`,
    [[`太少交易，並長期持有虧損股份`, `trade too little and hold losing shares for years`], [`只投資本國市場`, `invest only in their home market`], [`交易過於頻繁，並低估風險`, `trade too often and underestimate risk`]], 2,
    `過度自信的投資者高估自己的判斷，因而頻繁交易，成本上升而回報下降。`, `Overconfident investors overrate their judgment, trade too much, and pay in higher costs and lower returns.`],
  [`如果市場屬弱式有效率，代表甚麼？`, `If a market is weak-form efficient, then…`,
    [[`技術分析不能持續賺取超額回報`, `technical analysis of past prices and volume can't beat the market`], [`連內幕消息都不能賺取超額回報`, `even inside information cannot earn excess returns`], [`以公開資料作基本分析一定可以跑贏`, `fundamental analysis of public data is sure to beat it`]], 0,
    `弱式有效率只代表價格已反映過去的交易資料；公開資訊和內幕消息分屬半強式和強式。`, `Weak form means prices already reflect past trading data; public and inside information belong to the semi-strong and strong forms.`]
]);

IF.addExam('c5m3', [
  [`「風險胃納」是指？`, `What is risk appetite?`,
    [[`每個交易員每日的最大交易量`, `Each trader's maximum daily trading volume`], [`機構為達到目標願意承擔的整體風險`, `The overall risk a firm will take to meet its goals`], [`監管機構要求的最低資本`, `The minimum capital that regulators require`]], 1,
    `董事會訂立風險胃納，再轉化為各部門的具體限額。`, `The board sets risk appetite, which is then turned into specific limits for each unit.`],
  [`在三道防線模式中，第一道防線是誰？`, `In the three lines model, who is the first line?`,
    [[`擁有並管理自身風險的業務部門，例如交易部`, `Business units that own and manage their risks, like a trading desk`], [`負責獨立保證的內部審計`, `Internal audit, which provides independent assurance`], [`外部核數師和監管該機構的監管機構`, `External auditors and the regulators that supervise the firm`]], 0,
    `前線業務最接近風險，所以由它們擁有和管理風險；風險和合規部門是第二道，內部審計是第三道。`, `The front line is closest to the risk, so it owns and manages it; risk and compliance are the second line and internal audit the third.`],
  [`以下哪一項屬於外部事件引致的營運風險？`, `Which is an operational risk from an external event?`,
    [[`債券因利率上升而下跌`, `Bonds falling because interest rates rise`], [`交易對手未能履行掉期責任`, `A counterparty failing to pay on a swap`], [`水浸令數據中心停止運作`, `A flood shutting down the data centre`]], 2,
    `天災、疫情和外判商出事都屬外部事件；利率變動是市場風險，交易對手違約是信貸風險。`, `Disasters, pandemics and outsourcer failures are external events; rate moves are market risk and counterparty default is credit risk.`],
  [`「認識你的客戶」規則主要要求機構做甚麼？`, `What do know-your-client rules mainly require firms to do?`,
    [[`每季至少向每位客戶推介一次新產品`, `Pitch new products to every client at least once a quarter`], [`核實客戶身份，並了解其財務、目標和風險承受度`, `Verify identity and learn the client's finances, goals and risk tolerance`], [`向監管機構和公眾公開每位客戶的交易紀錄`, `Publish each client's trading records for regulators and the public`]], 1,
    `認識你的客戶既是反洗錢的基礎，亦是判斷建議是否合適的前提。`, `Knowing your client underpins both anti-money laundering and judging whether advice is suitable.`],
  [`一日 VaR 為 100 萬元。假設每日回報互相獨立，四日 VaR 約為？`, `One-day VaR is $1 million. Assuming independent daily returns, four-day VaR is about…`,
    [[`200 萬元`, `$2 million`], [`400 萬元`, `$4 million`], [`100 萬元`, `$1 million`]], 0,
    `VaR 按時間的平方根放大：100 萬 × √4 = 200 萬元。`, `VaR scales with the square root of time: $1 million × √4 = $2 million.`]
]);

IF.addExam('c5m4', [
  [`一隻基金兩年累積回報 21%。年化回報是？`, `A fund returned 21% in total over two years. Its annualised return is…`,
    [[`10.5%`, `10.5%`], [`21.0%`, `21.0%`], [`10.0%`, `10.0%`]], 2,
    `年化回報 = 1.21^(1/2) − 1 = 10.0%；10.5% 是簡單地除以 2，忽略了複利。`, `Annualised return = 1.21^(1/2) − 1 = 10.0%; 10.5% simply divides by 2 and ignores compounding.`],
  [`金額加權回報最貼切的描述是？`, `Which best describes the money-weighted return?`,
    [[`各期回報的簡單平均`, `The simple average of each period's return`], [`組合現金流的內部回報率`, `The IRR of the portfolio's cash flows`], [`扣除無風險利率後的回報`, `The return after subtracting the risk-free rate`]], 1,
    `金額加權回報受投資者何時投入和提取資金影響，反映投資者的實際體驗。`, `The money-weighted return depends on when the investor added or withdrew money, reflecting their actual experience.`],
  [`組合回報 11%、無風險利率 3%、貝他 1.6。特雷諾比率是？`, `Return 11%, risk-free rate 3%, beta 1.6. The Treynor ratio is…`,
    [[`6.9%`, `6.9%`], [`12.8%`, `12.8%`], [`5.0%`, `5.0%`]], 2,
    `特雷諾比率 =（11% − 3%）÷ 1.6 = 5.0%，即每單位貝他的超額回報。`, `Treynor = (11% − 3%) ÷ 1.6 = 5.0%, the excess return per unit of beta.`],
  [`基金由 100 升至 150，跌至 105，再升至 160。最大跌幅是？`, `A fund rises from 100 to 150, falls to 105, then rises to 160. Its maximum drawdown is…`,
    [[`−30%`, `−30%`], [`−34%`, `−34%`], [`−45%`, `−45%`]], 0,
    `最大跌幅由高位 150 計起：(105 − 150) ÷ 150 = −30%。`, `Maximum drawdown is measured from the 150 peak: (105 − 150) ÷ 150 = −30%.`],
  [`GIPS 為甚麼要求所有實際、收費和全權委託的組合納入組合群？`, `Why does GIPS require every actual, fee-paying, discretionary portfolio to be in a composite?`,
    [[`令公司可以就組合群收取較高費用`, `So firms can charge higher fees on their composites`], [`防止公司只挑選表現最好的帳戶展示`, `To stop firms from showing only their best accounts`], [`令組合群內每隻基金的回報變得相同`, `So that every fund in a composite earns the same return`]], 1,
    `納入所有相關組合，可以避免「挑櫻桃」，令表現展示公平和可比較。`, `Including every relevant portfolio prevents cherry-picking, making presentations fair and comparable.`]
]);
