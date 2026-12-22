/* Mock exam bank — Course 1. Original questions written for this site; not CFA Institute material.
   Format, as in module quizzes: [question zh, question en, [[option zh, option en] × 3], answer index, explanation zh, explanation en] */
IF.addExam('c1m1', [
  [`投資行業在「資本配置」方面的角色是？`, `What is the investment industry's role in capital allocation?`,
    [[`把儲蓄引導到最有生產力的用途`, `Directing savings to their most productive uses`], [`保證每位儲戶都賺取相同回報`, `Guaranteeing every saver the same return`], [`由政府決定每間公司可得的資金`, `Letting the government decide each firm's funding`]], 0,
    `市場和中介機構評估不同用途的前景，讓資金流向回報較高、較有生產力的項目。`, `Markets and intermediaries weigh up competing uses, so money flows to the more productive, better-rewarded projects.`],
  [`以下哪一方屬於資本的使用者？`, `Which of these is a user of capital?`,
    [[`購買股票的退休基金`, `A pension fund buying shares`], [`發行債券興建廠房的公司`, `A company issuing bonds to build a factory`], [`提供交易平台的證券交易所`, `A stock exchange running a trading venue`]], 1,
    `發行債券籌集資金作投資的公司是資本的使用者；退休基金是資本提供者，交易所是市場基礎設施。`, `A company raising money through bonds to invest is a user of capital; the pension fund provides capital and the exchange is market infrastructure.`],
  [`儲戶把錢存入銀行，銀行再借給置業人士。銀行在這裏的角色是？`, `A saver deposits money with a bank, which lends it to a homebuyer. The bank is acting as…`,
    [[`資本的使用者`, `a user of capital`], [`監管機構`, `a regulator`], [`金融中介機構`, `a financial intermediary`]], 2,
    `銀行連接資金的供應方和需求方，並承擔篩選借款人和管理風險的工作。`, `The bank links the supply of money with the demand for it, screening borrowers and managing the risk.`],
  [`「價格發現」是指甚麼？`, `What does "price discovery" mean?`,
    [[`市場把眾多買家和賣家的資訊反映在價格之中`, `Markets fold many buyers' and sellers' information into prices`], [`監管機構為每種資產訂出公平的價格`, `Regulators set a fair price for every asset`], [`公司每天自行公佈自己的股價`, `Companies announce their own share prices each day`]], 0,
    `買賣雙方根據各自的資訊和看法交易，成交價因而反映市場對資產價值的綜合判斷。`, `Buyers and sellers trade on their own information and views, so prices reflect the market's combined judgment of value.`],
  [`投資者透過投資行業投資，要承擔哪一項代價？`, `Which cost do investors bear when they invest through the investment industry?`,
    [[`失去在多種資產之間分散投資的能力`, `Losing the ability to diversify across many assets`], [`收費，以及經理未必以客戶利益為先的代理問題`, `Fees, plus agency problems when managers put themselves first`], [`法例禁止他們出售手上的投資`, `Being barred by law from selling their investments`]], 1,
    `中介機構提供分散投資、專業管理和流動性，但投資者要付費，亦要提防利益不一致的代理問題。`, `Intermediaries offer diversification, expertise and liquidity, but investors pay fees and face agency problems when interests diverge.`]
]);

IF.addExam('c1m2', [
  [`退休基金的主要目的是？`, `What is the main purpose of a pension fund?`,
    [[`為股東賺取最高的短期利潤`, `Earning the highest short-term profit for shareholders`], [`為交易所的上市股票做市`, `Making markets in shares listed on the exchange`], [`投資供款，以支付成員將來的退休福利`, `Investing contributions to pay members' future pensions`]], 2,
    `退休基金收取僱主和僱員的供款，長期投資，以應付將來支付退休金的責任。`, `A pension fund collects contributions from employers and employees and invests them for the long term to meet future pension payments.`],
  [`保險公司為甚麼是長期債券的主要買家？`, `Why are insurers major buyers of long-term bonds?`,
    [[`債券現金流可配合日後的賠償和年金`, `Bond cash flows can match the claims and annuities they pay later`], [`法例禁止保險公司持有任何上市股票`, `The law bans insurers from holding any shares at all`], [`債券完全沒有風險，所以毋須預留資本`, `Bonds carry no risk at all, so they need no capital`]], 0,
    `保險公司先收保費、後付賠償，持有期限相近的債券有助配對資產和負債。`, `Insurers collect premiums now and pay claims later, so bonds of matching maturities help align assets with liabilities.`],
  [`託管銀行的主要工作是？`, `What does a custodian bank mainly do?`,
    [[`為客戶挑選和決定要買賣的股票`, `Picks the shares to buy and sell for its clients`], [`保管資產，並處理交收、收息和公司行動`, `Safekeeps assets and handles settlement, income and corporate actions`], [`為公司承銷和分銷新發行的股份`, `Underwrites and distributes new share issues for companies`]], 1,
    `託管人負責資產的保管和行政工作，投資決定則由投資經理作出。`, `A custodian handles the safekeeping and administration of assets; investment decisions stay with the manager.`],
  [`金融機構以「主事人」身份交易，意思是？`, `When a financial firm trades as principal, it…`,
    [[`只代客戶下單並收取佣金`, `only places orders for clients for a commission`], [`由監管機構承擔交易的盈虧`, `passes the gains and losses to the regulator`], [`用自己的資本買賣，自行承擔盈虧`, `trades with its own capital and keeps the gains and losses`]], 2,
    `以主事人身份交易的交易商用自己的資產負債表承擔風險；代理人則只代客戶執行交易。`, `A dealer acting as principal takes risk on its own balance sheet; an agent only executes for the client.`],
  [`以下哪一項屬於市場基礎設施？`, `Which of these is market infrastructure?`,
    [[`中央證券存管機構`, `A central securities depository`], [`對沖基金`, `A hedge fund`], [`保險經紀`, `An insurance broker`]], 0,
    `交易所、結算所和中央證券存管機構等基礎設施，讓交易得以完成和記錄。`, `Exchanges, clearing houses and central securities depositories are the infrastructure that lets trades be completed and recorded.`]
]);

IF.addExam('c1m3', [
  [`以下哪一項屬於投資資訊服務？`, `Which of these is an investment information service?`,
    [[`為投資者保管證券的託管銀行`, `A custodian bank holding securities for investors`], [`提供即時價格和公司財務數據的數據供應商`, `A data vendor supplying live prices and company financials`], [`在交易所代客戶執行買賣的經紀`, `A broker executing client orders on an exchange`]], 1,
    `研究、評級、指數和數據供應商提供投資決策所需的資訊；託管和經紀屬於交易及相關服務。`, `Research, rating, index and data providers supply the information behind investment decisions; custody and broking are trading-related services.`],
  [`指數公司的主要業務是？`, `What does an index provider mainly do?`,
    [[`設計和計算指數，並授權基金和基準使用`, `Designs and calculates indices and licenses them for use`], [`保證追蹤其指數的基金的回報`, `Guarantees the returns of funds that track its indices`], [`決定哪些公司可以在交易所上市`, `Decides which companies may list on the exchange`]], 0,
    `指數公司編製指數並收取授權費；上市審批由交易所和監管機構負責。`, `Index providers compile indices and charge licence fees; listing approval rests with exchanges and regulators.`],
  [`信貸評級機構採用「發行人付費」模式，可能產生甚麼利益衝突？`, `Under the "issuer pays" model, what conflict of interest can a credit rating agency face?`,
    [[`投資者要付太高的訂閱費才看到評級`, `Investors pay too much to subscribe to the ratings`], [`監管機構可以隨時自行修改評級結果`, `Regulators can change the ratings themselves at any time`], [`被評級的發行人付費，可能令評級偏向寬鬆`, `The issuer being rated pays, which can push ratings up`]], 2,
    `付費的一方正是被評級的發行人，評級機構可能面對壓力給予較高評級，所以需要管治和披露。`, `The payer is the issuer being rated, so the agency may feel pressure to rate generously; governance and disclosure address this.`],
  [`甚麼是「市場衝擊成本」？`, `What is market impact cost?`,
    [[`經紀為執行訂單收取的佣金`, `The commission a broker charges to execute an order`], [`大額訂單令價格向不利方向移動`, `A large order moving the price against you`], [`交易所向上市公司收取的上市費`, `The fee an exchange charges companies to list`]], 1,
    `大額買單會推高價格、大額賣單會壓低價格，所以大型機構會把訂單分拆或使用演算法執行。`, `Big buy orders push prices up and big sell orders push them down, so institutions split orders or execute by algorithm.`],
  [`對沖基金收取資產的 2% 加利潤的 20%。其中 20% 屬於甚麼收費？`, `A hedge fund charges 2% of assets plus 20% of profits. The 20% is a…`,
    [[`表現費`, `performance fee`], [`管理費`, `management fee`], [`認購費`, `front-end load`]], 0,
    `按利潤收取的是表現費；按資產收取的 2% 是管理費。`, `A fee on profits is a performance fee; the 2% on assets is the management fee.`]
]);

IF.addExam('c1m4', [
  [`一位剛畢業、有學生貸款而沒有儲蓄的年輕人，通常應該先做甚麼？`, `A new graduate with student debt and no savings should usually start with…`,
    [[`訂立詳細的遺產計劃和遺囑`, `drawing up a detailed estate plan and will`], [`把所有閒錢投入高風險股票`, `putting all spare money into high-risk shares`], [`建立緊急備用金，並償還高息債務`, `an emergency fund and paying down high-interest debt`]], 2,
    `人生初段的重點是建立財務基礎：應急資金和控制債務，之後才逐步增加長期投資。`, `Early in life the priority is a financial base — an emergency fund and debt under control — before building long-term investments.`],
  [`按揭貸款滿足的是哪一種需要？`, `Which need does a mortgage meet?`,
    [[`借貸`, `Borrowing`], [`交換資產`, `Exchanging assets`], [`管理風險`, `Managing risk`]], 0,
    `按揭讓買家借入資金購買物業，屬於借貸的需要。`, `A mortgage lets a buyer borrow to purchase property, which is a borrowing need.`],
  [`在財務策劃程序中，「執行」是指？`, `In the financial planning process, "implementation" means…`,
    [[`收集客戶的財務資料和目標`, `gathering the client's financial details and goals`], [`把建議付諸實行，例如開戶和購買投資產品`, `putting the plan into action, such as opening accounts`], [`每年比較實際結果和客戶的目標`, `comparing results with the client's goals each year`]], 1,
    `收集資料屬於了解客戶，比較結果屬於檢討；執行是落實計劃的步驟。`, `Gathering information is understanding the client and comparing results is review; implementation puts the plan into effect.`],
  [`機器學習在投資上的主要用途和風險是？`, `What do machine learning models mainly do in investing, and what is a key risk?`,
    [[`保證更高回報，而且沒有模型風險`, `They guarantee higher returns and carry no model risk`], [`只能處理數字，永遠不能處理文字或圖像`, `They handle only numbers, never text or images`], [`在大量數據中找出規律作預測，但可能過度擬合`, `They find patterns in big data to predict, but can overfit`]], 2,
    `機器學習擅長從數據中找規律，但若只記住過去的雜訊，用在未來時便會失準。`, `Machine learning is good at finding patterns, but if it memorises past noise it fails when applied to the future.`],
  [`銀行用軟件自動篩查交易，偵測洗錢活動。這是甚麼的例子？`, `A bank uses software to screen transactions automatically for money laundering. This is an example of…`,
    [[`機械理財顧問`, `robo-advice`], [`監管科技`, `RegTech`], [`代幣化`, `tokenisation`]], 1,
    `監管科技用科技協助機構遵守規則，例如交易監察和身份核實。`, `RegTech uses technology to help firms comply, such as transaction monitoring and identity checks.`]
]);

IF.addExam('c1m5', [
  [`以下哪一股力量令主動型基金的收費下降？`, `Which force is pushing down fees on actively managed funds?`,
    [[`低成本指數基金和 ETF 的增長`, `The growth of low-cost index funds and ETFs`], [`全球投資者的人數持續大幅減少`, `A steadily shrinking number of investors`], [`監管機構規定主動型基金的收費下限`, `Regulators imposing minimum fees on active funds`]], 0,
    `被動投資產品成本低，加上收費更透明，令主動型基金面對減費壓力。`, `Cheap passive products and clearer fee disclosure put pressure on active managers' fees.`],
  [`資訊不對稱為甚麼是監管的理由？`, `Why does information asymmetry justify regulation?`,
    [[`市場公佈的資訊太多，沒有人能夠看完`, `Markets publish more information than anyone can read`], [`大部分投資產品的價格由政府訂定`, `Governments set the prices of most investments`], [`客戶往往難以判斷產品或顧問的質素`, `Clients often can't judge a product's or adviser's quality`]], 2,
    `專業一方掌握更多資訊，披露和操守規則可以保護較弱勢的一方。`, `The professional side knows more, so disclosure and conduct rules protect the weaker side.`],
  [`要求上市公司公佈經審核財務報表的規則，主要服務哪一個監管目標？`, `Rules requiring listed companies to publish audited financial statements mainly serve which objective?`,
    [[`增加政府的稅收`, `Raising government tax revenue`], [`令市場公平、有效率和透明`, `Keeping markets fair, efficient and transparent`], [`壓低整體利率水平`, `Lowering the general level of interest rates`]], 1,
    `可靠和及時的披露令投資者在相同的資訊基礎上作決定。`, `Reliable, timely disclosure lets investors decide on the same information.`],
  [`以規則為本的監管，有甚麼弱點？`, `What is a weakness of rules-based regulation?`,
    [[`機構可以只守條文而避開原意`, `Firms can obey the letter but dodge the intent`], [`沒有清楚說明甚麼行為是容許的`, `It gives firms no clear guidance on what is allowed`], [`詳細的規則在實際上永遠無法執行`, `Its detailed rules can never be enforced in practice`]], 0,
    `明確的規則容易遵守和執行，但亦容易被鑽空子；原則為本的監管較靈活，但較難確定界線。`, `Clear rules are easy to follow and enforce but easy to game; principles-based rules are flexible but less certain.`],
  [`操守監管主要針對甚麼？`, `What does conduct regulation focus on?`,
    [[`銀行要持有多少資本和流動資產`, `How much capital banks must hold`], [`誰可以訂定和調整市場利率`, `Who may set market interest rates`], [`機構對待客戶和在市場上的行為`, `How firms treat clients and behave in markets`]], 2,
    `操守監管涵蓋合適性、公平對待客戶和防止失當行為；資本要求屬於審慎監管。`, `Conduct regulation covers suitability, fair treatment and misconduct; capital requirements are prudential regulation.`]
]);

IF.addExam('c1m6', [
  [`客戶送給顧問昂貴的演唱會門票，而這可能影響顧問對其他客戶的建議。顧問應該？`, `A client gives an adviser expensive concert tickets that could sway advice to other clients. The adviser should…`,
    [[`靜靜接受，因為客戶的禮物屬私人事務`, `quietly accept, since gifts from clients are private`], [`按公司政策婉拒或披露，確保獨立性不受影響`, `decline or disclose under firm policy to stay independent`], [`請客戶改為送現金`, `ask the client to give cash instead of tickets`]], 1,
    `可能影響獨立和客觀判斷的禮物，應按公司政策處理，通常要婉拒或披露。`, `Gifts that could affect independence and objectivity should be handled under firm policy, usually declined or disclosed.`],
  [`受信責任中的「審慎」是指？`, `In a fiduciary duty, prudence means…`,
    [[`以合理專業人士應有的謹慎、技能和勤勉行事`, `acting with the care, skill and diligence of a reasonable professional`], [`永遠選擇可供選擇中風險最低的投資`, `always choosing the lowest-risk investment available`], [`盡量減少交易次數以節省成本`, `trading as little as possible to keep costs down`]], 0,
    `審慎不等於避開所有風險，而是像一位稱職的專業人士般小心行事。`, `Prudence does not mean avoiding all risk; it means acting as carefully as a competent professional would.`],
  [`以下哪一項屬於失實陳述？`, `Which of these is misrepresentation?`,
    [[`準確解釋基金的各項收費`, `Explaining a fund's fees accurately`], [`展示過往表現時註明不代表將來表現`, `Showing past returns with a warning about the future`], [`對客戶說一隻基金保本，但其實並不保本`, `Telling a client a fund is guaranteed when it is not`]], 2,
    `向客戶作出虛假或誤導的陳述，違反誠實和公平對待客戶的原則。`, `False or misleading statements to clients breach honesty and fair dealing.`],
  [`為甚麼不道德行為的代價，往往由很多人承擔？`, `Why do the costs of unethical conduct often fall on many people?`,
    [[`信任受損會擴散，令各方的規則和成本增加`, `Lost trust spreads, raising rules and costs for all`], [`法院會把罰款分攤給公司全體員工`, `Courts split each fine among all of the firm's staff`], [`監管機構會用公帑賠償所有損失`, `Regulators repay all the losses out of public funds`]], 0,
    `醜聞削弱投資者對整個行業的信任，其他守規矩的機構亦要承擔更高成本。`, `Scandals weaken trust in the whole industry, and firms that play by the rules bear higher costs too.`],
  [`在道德決策框架的「考慮」階段，應該做甚麼？`, `In the "consider" stage of the ethical decision-making framework, you should…`,
    [[`在情況改變之前立即採取行動`, `act straight away before the situation changes`], [`找出持份者、規則和可行做法`, `identify stakeholders, rules and options`], [`在行動之後檢討事情的結果`, `review how things turned out after acting`]], 1,
    `考慮階段要分析各方利益和可行的做法，然後才決定和行動，事後再作反思。`, `The consider stage weighs interests and options before deciding and acting, with reflection afterwards.`]
]);
