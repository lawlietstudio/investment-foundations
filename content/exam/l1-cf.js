/* Mock exam bank — CFA Level I · Corporate Issuers. Original questions written for this site; not CFA Institute material.
   Format, as in module quizzes: [question zh, question en, [[option zh, option en] × 3], answer index, explanation zh, explanation en] */
IF.addExam('cf1', [
  [`與合夥企業相比，有限公司的一個主要特點是甚麼？`, `Compared with a partnership, what is a key feature of a corporation?`,
    [[`股東的責任以投入的資本為限`, `Shareholders' liability is limited to their investment`], [`擁有人要為公司所有債務承擔個人責任`, `Owners are personally liable for all its debts`], [`利潤只在擁有人層面課稅一次`, `Profits are taxed only once, at the owner level`]], 0,
    `有限公司是獨立法人，股東責任有限；無限責任和只課稅一次是合夥企業的特點。`, `A corporation is a separate legal entity with limited liability for shareholders; unlimited liability and single taxation are partnership features.`],
  [`公司利得稅率 25%，股東收取股息的稅率 20%，公司把全部稅後利潤派息。利潤的實際總稅率是多少？`, `The corporate tax rate is 25%, shareholders pay 20% tax on dividends, and all after-tax profit is paid out. What is the effective total tax rate on profit?`,
    [[`40%`, `40%`], [`45%`, `45%`], [`25%`, `25%`]], 0,
    `25% + (1 − 25%) × 20% = 40%。45% 是兩個稅率直接相加，忽略了股息只來自稅後利潤。`, `25% + (1 − 25%) × 20% = 40%. 45% simply adds the two rates, ignoring that dividends come only from after-tax profit.`],
  [`與上市公司相比，私人公司一般有甚麼特點？`, `Compared with a public company, what is a private company typically like?`,
    [[`股份流動性較低，披露要求較少`, `Its shares are less liquid and its disclosure duties lighter`], [`必須向所有投資者公佈季度報告`, `It must publish quarterly reports to all investors`], [`可以自由向公眾發售股份`, `It can freely sell shares to the general public`]], 0,
    `私人公司的股份不在交易所買賣，向公眾披露的要求較少。`, `A private company's shares do not trade on an exchange, and it has fewer public disclosure obligations.`]
]);
IF.addExam('cf2', [
  [`與債權人相比，股東一般較傾向支持哪類項目？為甚麼？`, `Compared with creditors, which projects do shareholders tend to favour, and why?`,
    [[`風險較高的項目，因為他們享有上升的收益`, `Riskier ones, since they keep the upside`], [`風險較低的項目，因為他們的回報固定`, `Safer ones, since their returns are fixed`], [`沒有分別，因為兩者的利益完全一致`, `No difference, since their interests are identical`]], 0,
    `股東擁有剩餘索償權，享有上升潛力；債權人回報固定，較關心下行風險。`, `Shareholders hold the residual claim and keep the upside; creditors have fixed returns and care more about downside risk.`],
  [`以下哪一方最主要關心穩定的工作和合理的薪酬？`, `Which stakeholder is mainly concerned with stable employment and fair pay?`,
    [[`僱員`, `Employees`], [`債權人`, `Creditors`], [`供應商`, `Suppliers`]], 0,
    `僱員關心工作保障、薪酬和工作環境；債權人關心還款能力，供應商關心付款和持續的業務。`, `Employees care about job security, pay and working conditions; creditors care about repayment and suppliers about being paid and continued business.`],
  [`對分析員來說，一個 ESG 因素在甚麼情況下最重要？`, `For an analyst, when does an ESG factor matter most?`,
    [[`當它對公司價值有重大財務影響時`, `When it is financially material to the company's value`], [`當它在傳媒上受到廣泛討論時`, `When it is widely discussed in the media`], [`當它對所有行業的影響都相同時`, `When it affects every industry in the same way`]], 0,
    `重大性取決於行業和公司，例如礦業的用水和尾礦管理、銀行的資料私隱和管治。`, `Materiality depends on the industry and company, such as water use and tailings for miners, or data privacy and governance for banks.`]
]);
IF.addExam('cf3', [
  [`行政總裁主要為了管理一家更大的公司而進行一宗大型收購，即使這會降低股東價值。這屬於甚麼問題？`, `A CEO pursues a big acquisition mainly to run a larger company, even though it lowers shareholder value. What problem is this?`,
    [[`管理層與股東之間的代理衝突`, `A principal–agent conflict between managers and shareholders`], [`股東與債權人之間的衝突`, `A conflict between shareholders and creditors`], [`控股股東與小股東之間的衝突`, `A conflict between controlling and minority shareholders`]], 0,
    `管理層（代理人）追求自身利益而非股東（委託人）的利益，屬於代理衝突，常見的例子是「帝國建設」。`, `Managers (agents) pursuing their own interests over shareholders' (principals') is an agency conflict; empire building is a classic example.`],
  [`以下哪一項機制最能令管理層的利益與長期股東價值一致？`, `Which mechanism best aligns managers with long-term shareholder value?`,
    [[`與長期表現掛鈎、延遲發放的股權報酬`, `Deferred equity pay tied to long-term performance`], [`不論業績如何都保證發放的獎金`, `Bonuses guaranteed whatever the results`], [`主要由行政總裁下屬組成的董事會`, `A board made up mainly of the CEO's executives`]], 0,
    `與長期表現掛鈎的報酬令管理層分享長期結果；保證獎金和缺乏獨立性的董事會會削弱監督。`, `Pay tied to long-term results makes managers share in them; guaranteed bonuses and a non-independent board weaken oversight.`],
  [`雙重股權結構（創辦人持有附加投票權的股份）主要造成哪兩方之間的衝突？`, `A dual-class share structure, with super-voting shares for the founders, mainly creates conflict between whom?`,
    [[`控股股東與小股東`, `Controlling and minority shareholders`], [`債權人與供應商`, `The company's creditors and its suppliers`], [`僱員與客戶`, `The company's employees and its customers`]], 0,
    `創辦人以少量經濟權益控制公司，可能作出不利小股東的決定。`, `Founders control the company with a small economic stake and may make decisions that hurt minority shareholders.`]
]);
IF.addExam('cf4', [
  [`存貨周轉日數 60 日，應收帳款周轉日數 45 日，應付帳款周轉日數 30 日。現金轉換周期是多少？`, `Days of inventory are 60, days of receivables 45 and days of payables 30. What is the cash conversion cycle?`,
    [[`75 日`, `75 days`], [`135 日`, `135 days`], [`45 日`, `45 days`]], 0,
    `現金轉換周期 = 60 + 45 − 30 = 75 日。135 日錯誤地加上了應付帳款日數。`, `Cash conversion cycle = 60 + 45 − 30 = 75 days. 135 days wrongly adds the payables days.`],
  [`供應商的條款是「2/10，淨 30」。放棄折扣、在第 30 日才付款的實際年化成本約是多少？`, `A supplier offers terms of "2/10, net 30". What is the effective annual cost of skipping the discount and paying on day 30?`,
    [[`44.6%`, `44.6%`], [`2.0%`, `2.0%`], [`37.2%`, `37.2%`]], 0,
    `(1 + 2 ÷ 98)^(365 ÷ 20) − 1 = 44.6%。37.2% 是沒有複利的近似值，2.0% 只是折扣率。`, `(1 + 2 ÷ 98)^(365 ÷ 20) − 1 = 44.6%. 37.2% is the uncompounded approximation, and 2.0% is just the discount.`],
  [`以下哪一項屬於次要的流動性來源？`, `Which of these is a secondary source of liquidity?`,
    [[`出售長期資產`, `Selling long-term assets`], [`手頭現金`, `Cash on hand`], [`營運現金流`, `Operating cash flow`]], 0,
    `主要來源包括現金、短期資金和營運現金流；出售資產、重新商議債務等次要來源往往會影響公司的營運或財務狀況。`, `Primary sources include cash, short-term funding and operating cash flow; secondary sources such as selling assets or renegotiating debt tend to affect the company's operations or finances.`]
]);
IF.addExam('cf5', [
  [`項目初始投資 1,000 元，之後三年每年帶來 400 元現金流，資本成本 10%。淨現值是多少？應否進行？`, `A project costs $1,000 and returns $400 a year for three years; the cost of capital is 10%. What is its NPV, and should it go ahead?`,
    [[`−5.26 元，不應進行`, `−$5.26; reject it`], [`+200.00 元，應該進行`, `+$200.00; accept it`], [`+30.84 元，應該進行`, `+$30.84; accept it`]], 0,
    `400 × 年金因子 2.4869 − 1,000 = −5.26，淨現值為負應拒絕。+200 沒有貼現，+30.84 用了 8% 的貼現率。`, `400 × annuity factor 2.4869 − 1,000 = −5.26, so reject. +200 ignores discounting, and +30.84 uses an 8% rate.`],
  [`兩個互相排斥的項目，淨現值和內部回報率的排名不同。應該以哪個準則為準？`, `For two mutually exclusive projects, NPV and IRR rank them differently. Which criterion should decide?`,
    [[`淨現值`, `NPV`], [`內部回報率`, `IRR`], [`回本期`, `Payback period`]], 0,
    `淨現值直接量度創造的價值，並以資本成本作再投資假設，較為可靠。`, `NPV measures value created directly and assumes reinvestment at the cost of capital, so it is more reliable.`],
  [`公司的稅後營業利潤 120 元，投入資本 1,000 元，加權平均資本成本 9%。以下哪項正確？`, `A company has NOPAT of $120, invested capital of $1,000 and a WACC of 9%. Which is correct?`,
    [[`ROIC 為 12%，高於資本成本，創造價值`, `ROIC is 12%, above WACC, so value is created`], [`ROIC 為 12%，但低於資本成本，損害價值`, `ROIC is 12%, below WACC, so value is destroyed`], [`ROIC 為 9%，剛好等於資本成本`, `ROIC is 9%, exactly equal to WACC`]], 0,
    `ROIC = 120 ÷ 1,000 = 12%；高於 9% 的資本成本，代表投資創造價值。`, `ROIC = 120 ÷ 1,000 = 12%; being above the 9% cost of capital means the investment creates value.`]
]);
IF.addExam('cf6', [
  [`股權佔資本 60%、債務 40%；股權成本 10%，稅前債務成本 5%，稅率 25%。加權平均資本成本是多少？`, `Equity is 60% of capital and debt 40%; the cost of equity is 10%, the pre-tax cost of debt 5% and the tax rate 25%. What is the WACC?`,
    [[`7.5%`, `7.5%`], [`8.0%`, `8.0%`], [`7.0%`, `7.0%`]], 0,
    `0.6 × 10% + 0.4 × 5% × (1 − 0.25) = 6% + 1.5% = 7.5%。8.0% 沒有計算利息的稅盾。`, `0.6 × 10% + 0.4 × 5% × (1 − 0.25) = 6% + 1.5% = 7.5%. 8.0% leaves out the interest tax shield.`],
  [`根據沒有稅的 MM 第二命題，公司增加債務時會怎樣？`, `Under MM Proposition II without taxes, what happens as a company adds debt?`,
    [[`股權成本上升，加權平均資本成本不變`, `The cost of equity rises and WACC stays the same`], [`加權平均資本成本持續下降`, `WACC keeps falling`], [`股權成本下降，令公司價值上升`, `The cost of equity falls and firm value rises`]], 0,
    `沒有稅時，較便宜的債務被上升的股權成本完全抵銷，資本結構與公司價值無關。`, `Without taxes, cheaper debt is exactly offset by a rising cost of equity, so capital structure does not affect value.`],
  [`靜態權衡理論認為最佳資本結構取決於甚麼？`, `According to the static trade-off theory, what determines the optimal capital structure?`,
    [[`債務稅盾與財務困境成本之間的平衡`, `The balance of debt tax shields and financial distress costs`], [`管理層發行證券的先後偏好次序`, `Management's pecking order for issuing securities`], [`盡量使用債務直至股權成本為零`, `Using as much debt as possible until equity costs nothing`]], 0,
    `債務帶來稅盾，但過多債務增加困境成本；兩者平衡時公司價值最高。啄食次序理論則是另一種解釋。`, `Debt brings tax shields, but too much raises distress costs; value peaks where they balance. The pecking order theory is a different explanation.`]
]);
IF.addExam('cf7', [
  [`一家訂閱制公司每名客戶每月帶來 10 元利潤，客戶平均留存 30 個月，取得一名客戶的成本是 200 元。不計貼現，客戶終身價值與取得成本之比是多少？`, `A subscription business earns $10 a month per customer, customers stay 30 months on average, and acquiring one costs $200. Ignoring discounting, what is the ratio of lifetime value to acquisition cost?`,
    [[`1.5`, `1.5`], [`0.67`, `0.67`], [`3.0`, `3.0`]], 0,
    `終身價值 = 10 × 30 = 300 元；300 ÷ 200 = 1.5。0.67 是倒數。`, `Lifetime value = 10 × 30 = $300; 300 ÷ 200 = 1.5. 0.67 is the inverse.`],
  [`一個平台的用戶越多，對每名用戶的價值就越高。這描述的是甚麼？`, `The more users a platform has, the more valuable it is to each user. What does this describe?`,
    [[`網絡效應`, `Network effects`], [`規模不經濟`, `Diseconomies of scale`], [`垂直整合`, `Vertical integration`]], 0,
    `網絡效應令平台業務越大越有優勢，常形成贏家通吃的格局。`, `Network effects give larger platforms ever greater advantages, often leading to winner-takes-most markets.`],
  [`一家酒店集團把品牌授權給業主，由業主擁有物業，集團只收取授權費和管理費。這屬於哪種商業模式？`, `A hotel group licenses its brand to owners who own the properties and earns franchise and management fees. Which business model is this?`,
    [[`輕資產的特許經營模式`, `An asset-light franchise model`], [`重資產的自營模式`, `An asset-heavy owner-operator model`], [`以硬件為主的訂閱模式`, `A hardware-led subscription model`]], 0,
    `集團不持有物業，以品牌和管理能力收費，資本需求低。`, `The group owns no properties and earns fees from its brand and management skills, with low capital needs.`]
]);
