/* Mock exam bank — CFA Level I · Portfolio Construction. Original questions written for this site; not CFA Institute material.
   Format, as in module quizzes: [question zh, question en, [[option zh, option en] × 3], answer index, explanation zh, explanation en] */
IF.addExam('pc1', [
  [`組合的預期回報是 8%，標準差 12%，投資者的風險厭惡係數 A = 5。組合的效用是多少？`, `A portfolio has an expected return of 8% and standard deviation of 12%, and the investor's risk aversion coefficient is A = 5. What is its utility?`,
    [[`4.4%`, `4.4%`], [`0.8%`, `0.8%`], [`8.0%`, `8.0%`]], 0,
    `U = 0.08 − ½ × 5 × 0.12² = 0.08 − 0.036 = 4.4%。0.8% 漏了 ½，8.0% 忽略了風險。`, `U = 0.08 − ½ × 5 × 0.12² = 0.08 − 0.036 = 4.4%. 0.8% leaves out the ½, and 8.0% ignores risk.`],
  [`兩項風險資產的相關係數是 −1。以下哪項正確？`, `Two risky assets have a correlation of −1. Which statement is correct?`,
    [[`可以組成標準差為零的組合`, `A zero-risk portfolio can be built from them`], [`任何組合的風險都等於加權平均`, `Every mix has the weighted-average risk`], [`分散投資完全沒有好處`, `Diversification brings no benefit at all`]], 0,
    `相關係數 −1 時，按適當比重組合可以完全抵銷波動；相關係數 +1 時組合風險才等於加權平均。`, `With a correlation of −1, the right weights cancel the volatility completely; only at +1 does portfolio risk equal the weighted average.`],
  [`沿資本配置線，風險厭惡程度較高的投資者會選擇怎樣的組合？`, `Along the capital allocation line, what portfolio does a more risk-averse investor choose?`,
    [[`較接近無風險資產的組合`, `One closer to the risk-free asset`], [`借款投資超過 100% 的組合`, `One borrowing to invest over 100%`], [`與其他投資者完全相同的組合`, `Exactly the same as other investors'`]], 0,
    `y* = (E(R) − R_f) ÷ (Aσ²)，A 越大，投資於風險組合的比例越低。`, `y* = (E(R) − R_f) ÷ (Aσ²): the larger A is, the smaller the share in the risky portfolio.`]
]);
IF.addExam('pc2', [
  [`無風險利率 2.5%，市場預期回報 8.5%，股票的貝他 0.8。按 CAPM，要求回報是多少？`, `The risk-free rate is 2.5%, the market's expected return 8.5% and a stock's beta 0.8. What is its CAPM required return?`,
    [[`7.3%`, `7.3%`], [`6.8%`, `6.8%`], [`9.3%`, `9.3%`]], 0,
    `2.5% + 0.8 × (8.5% − 2.5%) = 7.3%。6.8% 是 0.8 × 8.5%，9.3% 把整個市場回報當作溢價。`, `2.5% + 0.8 × (8.5% − 2.5%) = 7.3%. 6.8% is 0.8 × 8.5%, and 9.3% treats the whole market return as the premium.`],
  [`組合回報 11%，貝他 1.6，無風險利率 3%。特雷諾比率是多少？`, `A portfolio returned 11% with a beta of 1.6, and the risk-free rate is 3%. What is its Treynor ratio?`,
    [[`5.0%`, `5.0%`], [`6.9%`, `6.9%`], [`12.8%`, `12.8%`]], 0,
    `(11% − 3%) ÷ 1.6 = 5.0%。6.9% 沒有減去無風險利率。`, `(11% − 3%) ÷ 1.6 = 5.0%. 6.9% does not subtract the risk-free rate.`],
  [`組合的夏普比率是 0.50，市場標準差 16%，無風險利率 3%，市場回報 10%。組合的 M² 比市場高或低多少？`, `A portfolio's Sharpe ratio is 0.50; the market's standard deviation is 16%, the risk-free rate 3% and the market return 10%. How does the portfolio's M² compare with the market?`,
    [[`高 1.0 個百分點`, `1.0 percentage point higher`], [`高 8.0 個百分點`, `8.0 percentage points higher`], [`低 1.0 個百分點`, `1.0 percentage point lower`]], 0,
    `M² = 3% + 0.50 × 16% = 11%，比市場的 10% 高 1.0 個百分點。`, `M² = 3% + 0.50 × 16% = 11%, which is 1.0 percentage point above the market's 10%.`]
]);
IF.addExam('pc3', [
  [`大學捐贈基金一般有甚麼特點？`, `What is a university endowment typically like?`,
    [[`投資期長，可以承受較高風險`, `A long horizon and a high tolerance for risk`], [`投資期短，流動性需要很高`, `A short horizon and very high liquidity needs`], [`不可以投資任何另類資產`, `It may not hold any alternative assets`]], 0,
    `捐贈基金以永續運作為目標，可以承受較高風險和持有流動性較低的資產，但要支持每年的開支。`, `Endowments aim to last forever, so they can take more risk and hold less liquid assets, though they must fund annual spending.`],
  [`組合比重偏離目標時進行再平衡，屬於組合管理程序的哪一步？`, `Rebalancing when weights drift from target belongs to which step of the portfolio management process?`,
    [[`回饋`, `Feedback`], [`規劃`, `Planning`], [`執行`, `Execution`]], 0,
    `回饋步驟包括監察、再平衡，以及量度和匯報表現。`, `The feedback step covers monitoring, rebalancing and measuring and reporting performance.`],
  [`與互惠基金相比，獨立管理帳戶的一個主要優點是甚麼？`, `What is a key advantage of a separately managed account over a mutual fund?`,
    [[`直接擁有證券，可按稅務需要調整`, `Direct ownership of securities, tailored for tax`], [`最低投資額通常比互惠基金低`, `A minimum investment usually lower than a fund's`], [`每個交易日都可以在交易所買賣`, `Trading on an exchange throughout every day`]], 0,
    `獨立管理帳戶可以按客戶需要調整，但最低投資額通常較高。`, `An SMA can be adapted to the client's needs, though minimums are usually higher.`]
]);
IF.addExam('pc4', [
  [`一位退休客戶儲蓄不多，需要依靠投資收入，卻表示想追求高增長。顧問應該怎樣訂立風險水平？`, `A retired client with modest savings who relies on investment income says she wants high growth. How should the adviser set the risk level?`,
    [[`以較低的承受能力為準`, `By her lower ability to take risk`], [`以較高的承受意願為準`, `By her higher willingness to take risk`], [`取兩者的平均水平`, `At the average of the two`]], 0,
    `意願高於能力時，以能力為上限；她承受虧損的能力有限。`, `When willingness exceeds ability, ability sets the limit; her capacity to absorb losses is limited.`],
  [`退休金計劃受法例限制，投資於單一發行人的比例不可超過 10%。這屬於哪類投資限制？`, `A pension plan is barred by law from putting more than 10% in a single issuer. Which constraint is this?`,
    [[`法律和監管`, `Legal and regulatory`], [`流動性`, `Liquidity`], [`特殊情況`, `Unique circumstances`]], 0,
    `由法例或監管機構訂立的投資限制屬於法律和監管限制。`, `Investment limits set by law or regulators are legal and regulatory constraints.`],
  [`經理根據短期看法，暫時把股票比重由目標的 60% 提高至 65%。這屬於甚麼？`, `Based on a short-term view, a manager temporarily raises equities from a 60% target to 65%. What is this?`,
    [[`戰術性資產配置`, `Tactical asset allocation`], [`策略性資產配置`, `Strategic asset allocation`], [`被動的指數投資`, `Passive index investing`]], 0,
    `策略性資產配置是長期目標比重；為把握短期機會而偏離目標，屬戰術性資產配置。`, `Strategic allocation sets long-term targets; departing from them to seize short-term opportunities is tactical allocation.`]
]);
IF.addExam('pc5', [
  [`投資者因為準確預測了去年的升市，就認定自己善於選股，並且頻繁買賣。這最可能反映哪種偏差？`, `Having correctly called last year's rally, an investor concludes he is good at picking stocks and trades heavily. Which bias is this most likely?`,
    [[`過度自信`, `Overconfidence`], [`現狀偏差`, `Status quo bias`], [`稟賦效應`, `Endowment bias`]], 0,
    `高估自己的能力並因而過度交易，是過度自信的典型表現。`, `Overrating one's ability and trading too much as a result is classic overconfidence.`],
  [`同一個結果以「九成機會成功」和「一成機會失敗」兩種方式描述，投資者的選擇卻不同。這是甚麼偏差？`, `Investors choose differently when the same outcome is described as a "90% chance of success" or a "10% chance of failure". Which bias is this?`,
    [[`框架效應`, `Framing bias`], [`錨定效應`, `Anchoring`], [`保守偏差`, `Conservatism`]], 0,
    `框架效應指決定受資訊的表達方式影響，而不是只看實質內容。`, `Framing bias means decisions depend on how information is presented rather than its substance.`],
  [`投資者大比例持有本國股票，因為熟悉而感到安心。這稱為甚麼？`, `Investors hold a large share in domestic stocks because familiarity feels safe. What is this called?`,
    [[`本土偏好`, `Home bias`], [`動量效應`, `The momentum effect`], [`價值效應`, `The value effect`]], 0,
    `本土偏好源於對熟悉事物的偏愛，令組合分散不足。`, `Home bias comes from a preference for the familiar and leaves portfolios underdiversified.`]
]);
IF.addExam('pc6', [
  [`組合的 99% 一日風險值是 200 萬元。以下哪項解讀正確？`, `A portfolio's 99% one-day VaR is $2 million. Which interpretation is correct?`,
    [[`約 1% 的交易日損失會達到或超過 200 萬元`, `On about 1% of days the loss will be $2m or more`], [`組合可能出現的最大損失是 200 萬元`, `The largest possible loss is $2m`], [`99% 的交易日損失剛好是 200 萬元`, `On 99% of days the loss will be exactly $2m`]], 0,
    `VaR 是在指定機率下的最少損失，沒有說明超過 VaR 的損失可以有多大。`, `VaR is the minimum loss at the given probability; it says nothing about how big losses beyond it can be.`],
  [`買入認沽期權以限制下跌風險，屬於哪種調整風險的方法？`, `Buying put options to limit downside risk is which way of modifying risk?`,
    [[`以衍生工具改變風險分佈`, `Risk shifting with derivatives`], [`以保險轉移風險`, `Risk transfer through insurance`], [`避免從事相關活動`, `Avoiding the activity altogether`]], 0,
    `衍生工具改變結果的分佈；轉移是支付保費由保險公司承擔損失。`, `Derivatives reshape the distribution of outcomes; transfer means paying a premium so an insurer bears the loss.`],
  [`誰最終負責訂立機構的風險承受程度？`, `Who is ultimately responsible for setting an organisation's risk tolerance?`,
    [[`董事會`, `The board`], [`每個交易員`, `Each trader`], [`外聘核數師`, `The external auditor`]], 0,
    `風險治理由上而下，董事會訂立風險承受程度並監督管理層。`, `Risk governance runs top-down: the board sets risk tolerance and oversees management.`]
]);
