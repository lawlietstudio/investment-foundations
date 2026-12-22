/* Mock exam bank — CFA Level I · Equity Investments. Original questions written for this site; not CFA Institute material.
   Format, as in module quizzes: [question zh, question en, [[option zh, option en] × 3], answer index, explanation zh, explanation en] */
IF.addExam('eq1', [
  [`與普通股相比，優先股一般有甚麼特點？`, `Compared with common shares, what are preferred shares typically like?`,
    [[`派息和清盤時優先，但投票權有限`, `Ahead for dividends and liquidation, with limited votes`], [`投票權較多，而且股息不固定`, `More votes, with variable dividends`], [`派息和清盤時都排在普通股之後`, `Behind common shares for dividends and liquidation`]], 0,
    `優先股通常有固定股息，派息和清盤時優先於普通股，但一般沒有或只有有限的投票權。`, `Preferred shares usually pay a fixed dividend and rank ahead of common shares, but generally carry no or limited voting rights.`],
  [`公司過去兩年沒有派發每股 5 元的累積優先股股息。今年要派普通股股息之前，每股優先股要先收到多少？`, `A company skipped two years of $5 dividends on its cumulative preferred shares. Before paying any common dividend this year, how much must each preferred share receive?`,
    [[`15 元`, `$15`], [`5 元`, `$5`], [`10 元`, `$10`]], 0,
    `累積優先股的欠付股息要補回：兩年欠款 10 元加今年 5 元，共 15 元。`, `Cumulative preferred dividends in arrears must be made up: $10 owed for two years plus $5 for this year, $15 in total.`],
  [`與上市股票相比，私募股權投資一般有甚麼特點？`, `Compared with public equity, what is private equity investment typically like?`,
    [[`流動性較低，投資期較長，資訊披露較少`, `Less liquid, longer horizon, less disclosure`], [`可以隨時在交易所以市價賣出`, `Sellable at any time on an exchange`], [`受與上市公司相同的披露規定約束`, `Bound by the same disclosure rules as listed firms`]], 0,
    `私募股權沒有公開市場，持有期長，資訊披露亦較少，但投資者往往對公司有較大的控制權。`, `Private equity has no public market, long holding periods and less disclosure, though investors often have more control over the company.`]
]);
IF.addExam('eq2', [
  [`股東持有 100 股，董事會選舉有 5 個席位，採用累積投票制。以下哪項正確？`, `A shareholder owns 100 shares and five board seats are up for election under cumulative voting. Which is correct?`,
    [[`共有 500 票，可以全部投給一位候選人`, `500 votes in all, which can go to one candidate`], [`每個席位只可投 100 票`, `At most 100 votes for each seat`], [`共有 500 票，但每位候選人最多 100 票`, `500 votes, but at most 100 per candidate`]], 0,
    `累積投票制讓股東集中投票，令小股東較有機會選出代表。`, `Cumulative voting lets shareholders concentrate their votes, helping minority shareholders win representation.`],
  [`創辦人持有全部 B 類股（每股 10 票），佔總股數 20%；其餘 80% 是 A 類股（每股 1 票）。創辦人佔總投票權多少？`, `Founders own all the Class B shares (10 votes each), which are 20% of all shares; the other 80% are Class A (1 vote each). What share of the votes do the founders hold?`,
    [[`71.4%`, `71.4%`], [`20.0%`, `20.0%`], [`50.0%`, `50.0%`]], 0,
    `B 類共 20 × 10 = 200 票，A 類 80 票；創辦人佔 200 ÷ 280 = 71.4%。`, `Class B carries 20 × 10 = 200 votes and Class A 80; the founders hold 200 ÷ 280 = 71.4%.`],
  [`機構投資者通常會使用代理投票顧問公司做甚麼？`, `What do institutional investors often use proxy advisory firms for?`,
    [[`就股東決議案提供研究和投票建議`, `Research and voting advice on shareholder resolutions`], [`代替公司董事會作出經營決定`, `Making operating decisions in place of the board`], [`為公司的新股發行提供包銷`, `Underwriting the company's new share issues`]], 0,
    `代理投票顧問分析議案並提出投票建議，幫助持有大量公司股份的機構投資者投票。`, `Proxy advisers analyse resolutions and recommend votes, helping institutions that hold many companies' shares to vote.`]
]);
IF.addExam('eq3', [
  [`在包銷（確定承諾）的首次公開招股中，股份未能以招股價售出的風險由誰承擔？`, `In a firm-commitment IPO, who bears the risk that shares cannot be sold at the offer price?`,
    [[`包銷商`, `The underwriter`], [`發行公司`, `The issuing company`], [`證券交易所`, `The stock exchange`]], 0,
    `確定承諾下，包銷商以協定價格買入整批股份再轉售，承擔賣不出的風險；盡力推銷則沒有保證。`, `Under a firm commitment the underwriter buys the whole issue at an agreed price and resells it, bearing the risk; a best-efforts deal carries no guarantee.`],
  [`一隻股票的買入價是 24.95 元，賣出價是 25.05 元。相對買賣差價是多少？`, `A stock has a bid of $24.95 and an ask of $25.05. What is the relative bid–ask spread?`,
    [[`0.40%`, `0.40%`], [`0.10%`, `0.10%`], [`4.00%`, `4.00%`]], 0,
    `差價 0.10 元 ÷ 中間價 25.00 元 = 0.40%。`, `Spread of $0.10 ÷ midpoint of $25.00 = 0.40%.`],
  [`自由流通量調整的市值加權指數與一般市值加權指數有甚麼分別？`, `How does a float-adjusted market-cap-weighted index differ from a plain market-cap-weighted one?`,
    [[`只計算可以在市場自由買賣的股份`, `It counts only shares freely available to trade`], [`每隻股票的權重都完全相同`, `Every stock gets exactly the same weight`], [`以每股價格的高低決定權重`, `Weights are set by each stock's share price`]], 0,
    `自由流通量調整剔除內部人士和政府等長期持有、不在市場流通的股份。`, `Float adjustment excludes shares held long-term by insiders, governments and others that do not trade.`]
]);
IF.addExam('eq4', [
  [`投資者要收取已宣佈的股息，最遲要在甚麼時候買入股份？`, `By when must an investor buy shares to receive a declared dividend?`,
    [[`除息日之前`, `Before the ex-dividend date`], [`派息日當天`, `On the payment date`], [`登記日之後`, `After the record date`]], 0,
    `在除息日或之後買入的人不會收到這次股息，股價通常在除息日下跌約等於股息的金額。`, `Buyers on or after the ex-dividend date do not get the dividend, and the price usually drops by about the dividend on that day.`],
  [`公司淨利潤 1,000 元，有 500 股。假設淨利潤不變，回購 50 股後每股盈利變成多少？`, `A company earns $1,000 with 500 shares outstanding. If net income is unchanged, what is EPS after it buys back 50 shares?`,
    [[`2.22 元`, `$2.22`], [`2.00 元`, `$2.00`], [`1.80 元`, `$1.80`]], 0,
    `1,000 ÷ 450 = 2.22 元。實際上，回購所用資金失去的利息或新增的借款利息會令盈利減少，影響要按情況計算。`, `1,000 ÷ 450 = $2.22. In practice, interest lost on the cash used, or paid on new borrowing, reduces earnings, so the effect depends on the case.`],
  [`以 30 元買入股票，收取 0.90 元股息，再以 31.50 元賣出。總回報是多少？`, `A share is bought for $30, pays a $0.90 dividend and is sold for $31.50. What is the total return?`,
    [[`8.0%`, `8.0%`], [`5.0%`, `5.0%`], [`3.0%`, `3.0%`]], 0,
    `(31.50 − 30 + 0.90) ÷ 30 = 8.0%。5.0% 只計價格回報，3.0% 只計股息率。`, `(31.50 − 30 + 0.90) ÷ 30 = 8.0%. 5.0% is the price return alone and 3.0% the dividend yield alone.`]
]);
IF.addExam('eq5', [
  [`公司市值 800 元，債務 300 元，現金 100 元，沒有優先股和少數股東權益。企業價值是多少？`, `A company has a market cap of $800, debt of $300 and cash of $100, with no preferred shares or minority interests. What is its enterprise value?`,
    [[`1,000 元`, `$1,000`], [`1,200 元`, `$1,200`], [`900 元`, `$900`]], 0,
    `企業價值 = 800 + 300 − 100 = 1,000 元。1,200 元錯誤地加上了現金。`, `EV = 800 + 300 − 100 = $1,000. $1,200 wrongly adds the cash.`],
  [`分析員估計股票的內在價值是 45 元，市價是 40 元。如果她對估計有信心，結論是甚麼？`, `An analyst estimates a share's intrinsic value at $45 while it trades at $40. If she is confident in her estimate, what is her conclusion?`,
    [[`股票被低估，可以考慮買入`, `It is undervalued and may be worth buying`], [`股票被高估，應該賣出`, `It is overvalued and should be sold`], [`股票定價合理，不用行動`, `It is fairly priced; no action`]], 0,
    `內在價值高於市價代表被低估；但要考慮估計的不確定性和市場可能掌握的其他資訊。`, `Intrinsic value above price means undervalued, though the uncertainty of the estimate and information the market may have should be weighed.`],
  [`把公司各項資產的公平值加起來，再減去負債來估值，屬於哪類估值模型？`, `Valuing a company by adding up the fair values of its assets and subtracting its liabilities is which kind of model?`,
    [[`以資產為基礎的模型`, `An asset-based model`], [`現值模型`, `A present value model`], [`乘數模型`, `A multiplier model`]], 0,
    `三大類估值模型是現值（貼現現金流）、乘數（相對估值）和以資產為基礎的模型。`, `The three families of valuation models are present value (discounted cash flow), multiplier (relative value) and asset-based models.`]
]);
IF.addExam('eq6', [
  [`公司剛派發 1.00 元股息，預期首兩年每年增長 10%，之後永遠增長 4%；要求回報 9%。按兩階段股息貼現模型，股價約是多少？`, `A company has just paid a $1.00 dividend, expected to grow 10% a year for two years and 4% a year forever after; the required return is 9%. What is the value under a two-stage dividend discount model?`,
    [[`23.21 元`, `$23.21`], [`20.80 元`, `$20.80`], [`25.17 元`, `$25.17`]], 0,
    `D₁ = 1.10，D₂ = 1.21，第 2 年末價值 = 1.21 × 1.04 ÷ 0.05 = 25.17；V₀ = 1.10 ÷ 1.09 + (1.21 + 25.17) ÷ 1.09² = 23.21。20.80 忽略了高增長期，25.17 是第 2 年末未貼現的價值。`, `D₁ = 1.10, D₂ = 1.21, value at the end of year 2 = 1.21 × 1.04 ÷ 0.05 = 25.17; V₀ = 1.10 ÷ 1.09 + (1.21 + 25.17) ÷ 1.09² = 23.21. 20.80 ignores the high-growth years, and 25.17 is the undiscounted year-2 value.`],
  [`一隻不可贖回的優先股每年派息 4 元，要求回報 6.5%。它的價值是多少？`, `A non-callable preferred share pays $4 a year and the required return is 6.5%. What is it worth?`,
    [[`61.54 元`, `$61.54`], [`26.00 元`, `$26.00`], [`65.00 元`, `$65.00`]], 0,
    `永續年金：4 ÷ 0.065 = 61.54 元。`, `A perpetuity: 4 ÷ 0.065 = $61.54.`],
  [`在甚麼情況下，股權自由現金流（FCFE）模型比股息貼現模型更合適？`, `When is a free cash flow to equity (FCFE) model more suitable than a dividend discount model?`,
    [[`公司不派息，或派息與可派的能力相差很大`, `The firm pays no dividend, or pays far less than it could`], [`公司多年來派息穩定，與盈利一致`, `The firm has paid steady dividends in line with earnings`], [`投資者只持有極少量股份，不涉控制權`, `The investor holds a tiny stake with no control`]], 0,
    `FCFE 反映可以分派給股東的現金，適合派息不反映真正能力或從控制權角度估值的情況。`, `FCFE reflects the cash available to shareholders, suiting cases where dividends do not reflect capacity or where value is seen from a control perspective.`]
]);
IF.addExam('eq7', [
  [`派息比率 40%，要求回報 10%，長期增長率 5%。以基本因素計算的合理預期市盈率是多少？`, `The payout ratio is 40%, the required return 10% and long-term growth 5%. What is the justified forward P/E from fundamentals?`,
    [[`8.0 倍`, `8.0 times`], [`4.0 倍`, `4.0 times`], [`12.0 倍`, `12.0 times`]], 0,
    `P₀ ÷ E₁ = 派息比率 ÷ (r − g) = 0.40 ÷ 0.05 = 8.0 倍。`, `P₀ ÷ E₁ = payout ratio ÷ (r − g) = 0.40 ÷ 0.05 = 8.0 times.`],
  [`比較資本結構差異很大的公司時，為甚麼常用企業價值 ÷ EBITDA 而不是市盈率？`, `When comparing companies with very different capital structures, why is EV/EBITDA often used instead of P/E?`,
    [[`它同時計入債務，而且不受利息開支影響`, `It includes debt and is unaffected by interest expense`], [`它只反映股東可以分得的盈利`, `It reflects only earnings available to shareholders`], [`它一定低於同一公司的市盈率`, `It is always lower than the same firm's P/E`]], 0,
    `企業價值包括債務，EBITDA 在利息之前，所以較少受槓桿高低影響。`, `Enterprise value includes debt and EBITDA comes before interest, so leverage affects the comparison less.`],
  [`同業市盈率的中位數是 15 倍，公司每股盈利 2.40 元。以可比公司法估計的股價是多少？`, `The peer median P/E is 15 times and the company's EPS is $2.40. What value does the comparables method suggest?`,
    [[`36.00 元`, `$36.00`], [`16.00 元`, `$16.00`], [`6.25 元`, `$6.25`]], 0,
    `15 × 2.40 = 36.00 元；還要考慮公司與同業在增長和風險上的差異。`, `15 × 2.40 = $36.00; differences in growth and risk between the company and its peers should still be considered.`]
]);
IF.addExam('eq8', [
  [`第 5 年的股權自由現金流是 50 元，之後永遠每年增長 3%，要求回報 9%。第 5 年末的終值是多少？`, `FCFE in year 5 is $50 and grows 3% a year forever after; the required return is 9%. What is the terminal value at the end of year 5?`,
    [[`858.33 元`, `$858.33`], [`833.33 元`, `$833.33`], [`572.22 元`, `$572.22`]], 0,
    `終值 = 50 × 1.03 ÷ (0.09 − 0.03) = 858.33 元。833.33 元沒有先增長一年，572.22 元沒有減去增長率。`, `Terminal value = 50 × 1.03 ÷ (0.09 − 0.03) = $858.33. $833.33 skips the year of growth, and $572.22 forgets to subtract the growth rate.`],
  [`一家成熟公司多年來派息穩定，而且與盈利緊密相關。最適合用哪個估值模型？`, `A mature company has paid steady dividends for years, closely linked to its earnings. Which valuation model fits best?`,
    [[`股息貼現模型`, `A dividend discount model`], [`以資產為基礎的清盤價值`, `An asset-based liquidation value`], [`只用最近一年的市銷率`, `Only last year's price-to-sales ratio`]], 0,
    `派息穩定並反映盈利能力時，股息貼現模型直接而合適。`, `When dividends are steady and reflect earning power, a dividend discount model is direct and appropriate.`],
  [`在貼現現金流估值中，通常哪些輸入的微小改變對價值影響最大？`, `In a DCF valuation, small changes in which inputs usually move the value most?`,
    [[`要求回報和長期增長率`, `The required return and long-term growth rate`], [`第一年的資本開支`, `The first year's capital spending`], [`上一年度的股息金額`, `Last year's dividend amount`]], 0,
    `終值往往佔價值的大部分，而終值對 r − g 的差距非常敏感。`, `The terminal value is often most of the total, and it is very sensitive to the gap between r and g.`]
]);
IF.addExam('eq9', [
  [`以下哪一項是波特五力之一？`, `Which is one of Porter's five forces?`,
    [[`替代品的威脅`, `The threat of substitute products`], [`利率水平`, `The level of interest rates`], [`公司的派息政策`, `The company's dividend policy`]], 0,
    `五力是新進入者威脅、供應商議價能力、買家議價能力、替代品威脅和現有競爭者之間的競爭。`, `The five forces are the threat of new entrants, supplier power, buyer power, the threat of substitutes and rivalry among existing firms.`],
  [`在行業生命周期的哪個階段，通常會出現增長放緩、行業整合和價格競爭加劇？`, `In which stage of the industry life cycle do slowing growth, consolidation and fiercer price competition usually appear?`,
    [[`洗牌期`, `Shakeout`], [`萌芽期`, `Embryonic`], [`增長期`, `Growth`]], 0,
    `洗牌期需求增長放慢、產能過剩，較弱的公司被淘汰或合併。`, `In the shakeout, demand growth slows, capacity is excessive, and weaker firms fail or merge.`],
  [`全球行業分類標準（GICS）等系統主要按甚麼把公司分類？`, `On what basis do systems such as GICS mainly classify companies?`,
    [[`主要業務活動，通常以收入來源判斷`, `Principal business activity, usually judged by revenue`], [`股價對經濟周期的敏感程度`, `How sensitive the share price is to the cycle`], [`公司總部所在的國家`, `The country of the company's headquarters`]], 0,
    `商業分類系統按主要業務活動分類；按周期敏感度分類是另一種方法。`, `Commercial classification systems group companies by principal business activity; grouping by cyclical sensitivity is a different approach.`]
]);
IF.addExam('eq10', [
  [`一家公司以低價競爭，並維持精簡的成本結構。它採用哪種競爭策略？`, `A company competes on low prices with a lean cost structure. Which competitive strategy is this?`,
    [[`成本領先`, `Cost leadership`], [`差異化`, `Differentiation`], [`垂直分拆`, `Vertical disintegration`]], 0,
    `成本領先以最低成本取得優勢；差異化則以獨特的產品或品牌收取較高價格。`, `Cost leadership wins through the lowest costs; differentiation charges higher prices for distinctive products or brands.`],
  [`以下哪一項最能顯示公司有定價能力？`, `Which best shows that a company has pricing power?`,
    [[`原材料成本上升時，毛利率仍然穩定`, `Gross margins hold steady as input costs rise`], [`為了保持銷量而經常減價`, `It often cuts prices to keep volumes up`], [`收入增長完全來自收購`, `All its revenue growth comes from acquisitions`]], 0,
    `能把成本上升轉嫁給客戶而不流失生意，就是定價能力的表現。`, `Passing higher costs on to customers without losing business is the sign of pricing power.`],
  [`一家固定成本很高的公司，收入增加 10%，營業利潤增加 30%。營運槓桿度是多少？`, `A company with high fixed costs sees revenue rise 10% and operating profit rise 30%. What is its degree of operating leverage?`,
    [[`3.0`, `3.0`], [`0.33`, `0.33`], [`20.0`, `20.0`]], 0,
    `營運槓桿度 = 營業利潤變動 ÷ 收入變動 = 30% ÷ 10% = 3.0。`, `Degree of operating leverage = % change in operating profit ÷ % change in revenue = 30% ÷ 10% = 3.0.`]
]);
IF.addExam('eq11', [
  [`一份好的股票研究報告應該包括甚麼？`, `What should a good equity research report include?`,
    [[`清晰的投資論點、估值和主要風險`, `A clear thesis, a valuation and the key risks`], [`只需要列出目標價`, `Only a price target, with nothing else`], [`分析員個人的交易紀錄`, `The analyst's own personal trading record`]], 0,
    `報告應說明論點、預測和估值的依據、主要風險和建議，讓讀者可以判斷結論。`, `A report should set out the thesis, the basis for forecasts and valuation, key risks and the recommendation, so readers can judge the conclusion.`],
  [`兩位分析員對同一隻股票的估值相差很大，最可能的原因是甚麼？`, `Two analysts reach very different values for the same stock. What is the most likely reason?`,
    [[`他們的預測、估值模型或要求回報不同`, `Different forecasts, models or required returns`], [`其中一人一定違反了操守準則`, `One of them must have broken the Standards`], [`股票的市價在當日有所變動`, `The share price moved during the day`]], 0,
    `估值取決於對增長、利潤率、風險和模型的假設，合理的分析員亦可能得出不同結論。`, `Value depends on assumptions about growth, margins, risk and the model, so reasonable analysts can disagree.`],
  [`一位分析員受僱於資產管理公司，研究只供公司內部作投資決定。她屬於哪類分析員？`, `An analyst works for an asset manager and her research is used internally for investment decisions. What kind of analyst is she?`,
    [[`買方分析員`, `A buy-side analyst`], [`賣方分析員`, `A sell-side analyst`], [`信用評級分析員`, `A credit rating analyst`]], 0,
    `買方分析員為自己機構的投資決定服務；賣方分析員受僱於券商，研究提供給客戶。`, `Buy-side analysts serve their own firm's investment decisions; sell-side analysts work for brokers and publish for clients.`]
]);
IF.addExam('eq12', [
  [`無風險利率 3%，股票風險溢價 5.5%，股票貝他 1.2。按 CAPM，要求回報是多少？`, `The risk-free rate is 3%, the equity risk premium 5.5% and a stock's beta 1.2. What is the CAPM required return?`,
    [[`9.6%`, `9.6%`], [`6.6%`, `6.6%`], [`8.5%`, `8.5%`]], 0,
    `3% + 1.2 × 5.5% = 9.6%。6.6% 漏了無風險利率，8.5% 沒有乘以貝他。`, `3% + 1.2 × 5.5% = 9.6%. 6.6% leaves out the risk-free rate, and 8.5% ignores beta.`],
  [`套利定價模型有兩個因素：因素一的溢價 4%、敏感度 1.1；因素二的溢價 1.5%、敏感度 0.6。無風險利率 3%。預期回報是多少？`, `An arbitrage pricing model has two factors: factor 1 has a 4% premium and sensitivity 1.1; factor 2 a 1.5% premium and sensitivity 0.6. The risk-free rate is 3%. What is the expected return?`,
    [[`8.3%`, `8.3%`], [`5.3%`, `5.3%`], [`8.5%`, `8.5%`]], 0,
    `3% + 1.1 × 4% + 0.6 × 1.5% = 8.3%。8.5% 是沒有乘以敏感度的溢價總和。`, `3% + 1.1 × 4% + 0.6 × 1.5% = 8.3%. 8.5% adds the premiums without the sensitivities.`],
  [`以下哪一項選擇會影響估計出來的貝他？`, `Which choice can change an estimated beta?`,
    [[`所用的市場指數和回報的時間間隔`, `The market index and return interval used`], [`公司宣佈派息的日期`, `The date the company announces dividends`], [`沒有影響，貝他不受數據選擇影響`, `None; beta does not depend on the data`]], 0,
    `估計貝他時，市場指數、回報頻率（每日、每週、每月）和樣本期間都會影響結果。`, `The market index, return frequency (daily, weekly, monthly) and sample period all affect the estimated beta.`]
]);
