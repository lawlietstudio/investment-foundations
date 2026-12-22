/* CFA Level I · Corporate Finance · LM4 — Working Capital and Liquidity (original content) */
IF.addModule({
  id: 'cf4',
  intro: [
    `營運資金（working capital）是流動資產減流動負債，代表公司日常營運所需的短期資金。本單元先以現金轉換週期量度資金被營運佔用多久，再說明流動性的來源和影響流動性的因素，最後比較管理營運資金和短期融資的不同方法。`,
    `Working capital is current assets minus current liabilities, the short-term money a company needs for day-to-day operations. This module first measures how long operations tie up cash with the cash conversion cycle, then explains the sources of liquidity and what drains it, and finally compares ways of managing working capital and short-term financing.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`現金轉換週期`, `The cash conversion cycle`],
      blocks: [
        ['p', `公司先付錢買原料或貨品，製成產品後存放一段時間才賣出，賣出後又要等一段時間才收到客戶的款項。另一方面，供應商通常給公司一段付款期。現金轉換週期（cash conversion cycle，CCC）量度公司從付錢給供應商到收回客戶款項之間，相隔多少日。`,
              `A company pays for materials or goods, holds the products for a while before selling them, and then waits again to collect from customers. Suppliers, meanwhile, usually give it time to pay. The cash conversion cycle (CCC) measures how many days pass between paying suppliers and collecting from customers.`],
        ['f', `CCC = DIO + DSO − DPO`, `現金轉換週期`, `Cash conversion cycle`],
        ['tbl', {
          head: [[`指標`, `Measure`], [`公式`, `Formula`], [`意思`, `Meaning`]],
          rows: [
            [[`存貨周轉日數 DIO`, `Days of inventory on hand (DIO)`], [`存貨 ÷ 銷貨成本 × 365`, `Inventory ÷ cost of goods sold × 365`], [`貨品平均存放多少日才賣出`, `How long inventory sits before it is sold`]],
            [[`應收帳款日數 DSO`, `Days sales outstanding (DSO)`], [`應收帳款 ÷ 收入 × 365`, `Receivables ÷ revenue × 365`], [`賣出後平均多少日收到款項`, `How long it takes to collect after a sale`]],
            [[`應付帳款日數 DPO`, `Days payables outstanding (DPO)`], [`應付帳款 ÷ 銷貨成本 × 365`, `Payables ÷ cost of goods sold × 365`], [`公司平均多少日後才付款給供應商`, `How long the company takes to pay suppliers`]]
          ]
        }],
        ['p', `DIO 加 DSO 是營業週期（operating cycle）。CCC 越短，被營運佔用的資金越少，公司需要的短期融資也越少。CCC 可以是負數：如果公司在付款給供應商之前已經收到客戶的錢（例如一些網上零售商和訂閱業務），供應商實際上在為公司的營運提供資金。比較 CCC 時要和同業及公司自己的過往數字比較，因為不同行業的正常水平相差很大。`,
              `DIO plus DSO is the operating cycle. The shorter the CCC, the less cash operations tie up and the less short-term financing the company needs. The CCC can be negative: if a company collects from customers before paying suppliers, as some online retailers and subscription businesses do, suppliers are in effect funding its operations. Compare a CCC with peers and with the company's own history, since normal levels vary a lot across industries.`],
        ['w', 'ccc', { rev: 3650, cogs: 2555, ar: 450, inv: 420, ap: 280 }],
        ['warn', `以為 CCC 越短一定越好。DSO 太短可能代表信貸條件過嚴而失去生意；DIO 太低可能經常缺貨；DPO 太長可能代表公司拖欠供應商、錯失折扣，甚至損害供應關係。`,
                 `Assuming a shorter CCC is always better. A very short DSO may mean credit terms so tight that sales are lost; a very low DIO may mean frequent stock-outs; a very long DPO may mean the company is stretching suppliers, missing discounts or harming the relationship.`],
        ['key', `CCC = DIO + DSO − DPO，量度現金被營運佔用的日數。CCC 越短，需要的營運資金越少，但每個組成部分都有取捨。`,
                `CCC = DIO + DSO − DPO measures the days cash is tied up in operations. A shorter CCC needs less working capital, but each part involves trade-offs.`]
      ]
    },
    {
      id: 'l2',
      title: [`流動性的來源和量度`, `Sources and measures of liquidity`],
      blocks: [
        ['p', `流動性（liquidity）是公司在需要時以合理成本取得現金、償還短期債務的能力。`, `Liquidity is a company's ability to get cash at a reasonable cost when it needs it and to meet its short-term obligations.`],
        ['tbl', {
          head: [[`類別`, `Type`], [`例子`, `Examples`]],
          rows: [
            [[`主要來源`, `Primary sources`], [`現金和銀行結餘、短期投資、營運產生的現金流、未動用的信貸額度、有效的現金管理（例如集中管理各分支的現金）`, `Cash and bank balances, short-term investments, operating cash flow, unused credit lines, efficient cash management such as pooling cash across units`]],
            [[`次要來源`, `Secondary sources`], [`暫停派息或減少資本開支、出售資產、與債權人重新商討債務條款、申請破產保護以重組`, `Suspending dividends or cutting capital spending, selling assets, renegotiating debt, filing for bankruptcy protection to restructure`]],
            [[`拖累（drags）`, `Drags`], [`收不回的應收帳款、過時或滯銷的存貨、信貸緊縮令借貸更難`, `Uncollected receivables, obsolete or slow-moving inventory, tighter credit that makes borrowing harder`]],
            [[`抽走（pulls）`, `Pulls`], [`供應商要求提早付款、信貸額度被削減、要追加抵押品`, `Suppliers demanding earlier payment, reduced credit lines, calls for more collateral`]]
          ]
        }],
        ['p', `使用次要來源通常代表公司的財務狀況已經轉差，而且可能改變公司的經營或財務結構，所以分析員會特別留意。拖累令現金流入延遲；抽走則令現金流出提早。`,
              `Using secondary sources usually signals a weaker financial position and may change how the company operates or is financed, so analysts watch for it. Drags delay cash coming in; pulls bring cash going out forward.`],
        ['tbl', {
          head: [[`比率`, `Ratio`], [`公式`, `Formula`]],
          rows: [
            [[`流動比率`, `Current ratio`], [`流動資產 ÷ 流動負債`, `Current assets ÷ current liabilities`]],
            [[`速動比率`, `Quick ratio`], [`(現金 + 短期投資 + 應收帳款) ÷ 流動負債`, `(Cash + short-term investments + receivables) ÷ current liabilities`]],
            [[`現金比率`, `Cash ratio`], [`(現金 + 短期投資) ÷ 流動負債`, `(Cash + short-term investments) ÷ current liabilities`]]
          ]
        }],
        ['ex', `例子：三個流動性比率`, `Example: three liquidity ratios`,
              `一間公司有現金 40、短期投資 20、應收帳款 90、存貨 150，流動負債 200。流動比率 = (40 + 20 + 90 + 150) ÷ 200 = 1.50；速動比率 = (40 + 20 + 90) ÷ 200 = 0.75；現金比率 = (40 + 20) ÷ 200 = 0.30。流動比率看來充裕，但一半流動資產是存貨；不計存貨後，公司要靠收回應收帳款才足以應付短期債務。`,
              `A company has cash of 40, short-term investments of 20, receivables of 90 and inventory of 150, with current liabilities of 200. Current ratio = (40 + 20 + 90 + 150) ÷ 200 = 1.50; quick ratio = (40 + 20 + 90) ÷ 200 = 0.75; cash ratio = (40 + 20) ÷ 200 = 0.30. The current ratio looks comfortable, but half the current assets are inventory; without it, the company needs to collect receivables to cover its short-term debts.`],
        ['p', `比率越嚴格（由流動比率到現金比率），越只計算可以快速變現的資產。比較時要配合行業特點：存貨周轉快的超級市場，流動比率低於 1 也可能沒有問題；存貨周轉慢的機器製造商則需要較高的比率。`,
              `The stricter the ratio, from current to cash, the more it counts only assets that turn into cash quickly. Read them in light of the industry: a supermarket with fast-moving stock may be fine with a current ratio below 1, while a slow-turning machinery maker needs a higher one.`],
        ['key', `流動性有主要來源和次要來源；拖累延遲現金流入，抽走提早現金流出。流動比率、速動比率和現金比率以越來越嚴格的標準量度短期償債能力。`,
                `Liquidity has primary and secondary sources; drags delay inflows and pulls speed up outflows. The current, quick and cash ratios measure short-term solvency on ever stricter terms.`]
      ]
    },
    {
      id: 'l3',
      title: [`營運資金的管理`, `Managing working capital`],
      blocks: [
        ['p', `管理營運資金的目標，是令公司有足夠的流動性應付營運和突發需要，同時不讓太多資金閒置在低回報的流動資產上。公司要決定兩件事：持有多少流動資產，以及用甚麼資金支持這些資產。`,
              `The goal of working capital management is enough liquidity for operations and surprises without leaving too much money idle in low-return current assets. The company decides two things: how much it holds in current assets, and how it funds them.`],
        ['tbl', {
          head: [[``, ``], [`保守`, `Conservative`], [`進取`, `Aggressive`]],
          rows: [
            [[`流動資產`, `Current assets`], [`持有較多現金和存貨`, `Holds more cash and inventory`], [`盡量少持有`, `Holds as little as possible`]],
            [[`融資`, `Financing`], [`較多以長期債務和股本支持，連部分短期需要也用長期資金`, `Leans on long-term debt and equity, even for some short-term needs`], [`較多以短期借貸支持，甚至用來支持長期性的流動資產`, `Leans on short-term borrowing, even for permanent current assets`]],
            [[`好處`, `Benefit`], [`再融資風險低，流動性充裕`, `Low refinancing risk and ample liquidity`], [`短期利率通常較低，資金成本較低`, `Short-term rates are usually lower, so funding costs less`]],
            [[`代價`, `Cost`], [`資金成本較高，閒置資金回報低`, `Higher funding cost and idle money earning little`], [`利率上升或信貸收緊時，再融資風險高`, `High refinancing risk if rates rise or credit tightens`]]
          ]
        }],
        ['p', `適中（moderate）的做法介乎兩者之間：以長期資金支持長期資產和長期性的流動資產，以短期資金支持季節性的需要。`,
              `A moderate approach sits between them: long-term money funds long-term assets and the permanent part of current assets, while short-term money covers seasonal needs.`],
        ['h3', `短期融資的選擇`, `Short-term financing options`],
        ['ul', [`<b>貿易信貸</b>（trade credit）：供應商容許延遲付款，是最常見的短期資金。`,
                `<b>銀行信貸額度</b>：不承諾的信貸額度（uncommitted line）可以隨時被銀行取消；承諾的信貸額度（committed line）要付承諾費，但較可靠；循環信貸（revolving credit）通常可以維持多年。`,
                `<b>商業票據</b>（commercial paper）：信貸質素高的大公司發行的短期無抵押票據，成本通常低於銀行貸款，一般需要後備信貸額度支持。`,
                `<b>以資產作抵押的融資</b>：以應收帳款或存貨作抵押借錢；或者把應收帳款賣給保理公司（factoring），提早收回現金。`],
               [`<b>Trade credit</b>: suppliers letting the company pay later, the most common short-term funding.`,
                `<b>Bank lines of credit</b>: an uncommitted line can be withdrawn by the bank at any time; a committed line costs a commitment fee but is more reliable; revolving credit often runs for several years.`,
                `<b>Commercial paper</b>: short-term unsecured notes issued by large, highly rated companies, usually cheaper than bank loans and normally backed by a standby credit line.`,
                `<b>Asset-based financing</b>: borrowing against receivables or inventory, or selling receivables to a factor to get cash early.`]],
        ['p', `貿易信貸常附有提早付款折扣，例如「2/10, net 30」表示 10 日內付款可以減 2%，否則要在 30 日內付全數。放棄折扣，等於以 2% 的代價借款 20 日。年化成本 = (1 + 折扣 ÷ (1 − 折扣))^(365 ÷ (全數付款日 − 折扣期)) − 1。如果銀行借貸的利率低於這個成本，借錢提早付款更划算。`,
              `Trade credit often comes with an early-payment discount: "2/10, net 30" means 2% off if paid within 10 days, otherwise the full amount within 30. Skipping the discount is like borrowing for 20 days at a cost of 2%. The annualised cost = (1 + discount ÷ (1 − discount))^(365 ÷ (days to full payment − discount period)) − 1. If a bank loan costs less than this, borrowing to pay early is the better deal.`],
        ['w', 'tcredit', { disc: 2, dd: 10, net: 30, bank: 8 }],
        ['ca', `加拿大大型企業常用的短期融資包括銀行的循環信貸和商業票據。中小企業則較依賴銀行信貸額度、以應收帳款作抵押的貸款，以及加拿大商業發展銀行（BDC）等機構提供的融資。`,
               `Large Canadian companies often use bank revolving credit and commercial paper for short-term funding. Small and mid-sized businesses rely more on bank credit lines, loans secured by receivables, and financing from lenders such as the Business Development Bank of Canada (BDC).`],
        ['key', `營運資金管理要平衡流動性和成本。保守做法流動性充裕但成本較高，進取做法成本較低但再融資風險較高。放棄貿易信貸的提早付款折扣，年化成本往往很高。`,
                `Working capital management balances liquidity against cost. The conservative approach is liquid but costly; the aggressive one is cheaper but carries more refinancing risk. Skipping an early-payment discount usually has a high annualised cost.`]
      ]
    }
  ],
  quiz: [
    [`DIO 50 日、DSO 40 日、DPO 35 日。現金轉換週期是多少？`, `DIO is 50 days, DSO 40 and DPO 35. What is the cash conversion cycle?`,
      [[`125 日`, `125 days`], [`55 日`, `55 days`], [`45 日`, `45 days`]], 1,
      `50 + 40 − 35 = 55 日。`, `50 + 40 − 35 = 55 days.`],
    [`現金轉換週期為負數代表甚麼？`, `What does a negative cash conversion cycle mean?`,
      [[`先收客戶款項，後付供應商`, `It collects from customers before paying suppliers`], [`存貨的價值已跌至低於零`, `Its inventory has fallen below zero in value`], [`短期債務多於全部流動資產`, `Its short-term debts exceed all its current assets`]], 0,
      `供應商實際上在為公司的營運提供資金。`, `Suppliers are in effect funding its operations.`],
    [`收入 7,300、應收帳款 600。應收帳款日數大約是多少？`, `Revenue is 7,300 and receivables are 600. About how many days sales outstanding is that?`,
      [[`12 日`, `12 days`], [`20 日`, `20 days`], [`30 日`, `30 days`]], 2,
      `600 ÷ 7,300 × 365 = 30 日。`, `600 ÷ 7,300 × 365 = 30 days.`],
    [`以下哪一項是流動性的次要來源？`, `Which is a secondary source of liquidity?`,
      [[`銀行給予但未動用的信貸額度`, `An unused line of credit from its bank`], [`持有的短期投資和銀行存款`, `Short-term investments and bank deposits`], [`與債權人重新商討債務條款`, `Renegotiating debt terms with lenders`]], 2,
      `動用次要來源通常代表財務狀況轉差。`, `Using secondary sources usually signals financial strain.`],
    [`供應商突然要求公司提早付款，這屬於甚麼？`, `A supplier suddenly demanding earlier payment is…`,
      [[`流動性的拖累`, `a drag on liquidity`], [`抽走流動性`, `a pull on liquidity`], [`流動性的主要來源`, `a primary source of liquidity`]], 1,
      `抽走令現金流出提早；拖累則延遲現金流入。`, `Pulls bring outflows forward; drags delay inflows.`],
    [`流動資產 300（其中存貨 120），流動負債 200。速動比率約是多少（假設其餘流動資產可快速變現）？`, `Current assets are 300, of which inventory is 120; current liabilities are 200. What is the quick ratio, if the rest converts quickly?`,
      [[`0.90`, `0.90`], [`1.50`, `1.50`], [`0.60`, `0.60`]], 0,
      `(300 − 120) ÷ 200 = 0.90。`, `(300 − 120) ÷ 200 = 0.90.`],
    [`以短期借貸支持長期性的流動資產，屬於哪一種營運資金做法？`, `Funding permanent current assets with short-term borrowing is which approach?`,
      [[`保守`, `Conservative`], [`適中`, `Moderate`], [`進取`, `Aggressive`]], 2,
      `進取做法成本較低，但再融資風險較高。`, `It costs less but carries more refinancing risk.`],
    [`條款為「1/10, net 30」。放棄折扣的年化成本大約是多少？`, `Terms are "1/10, net 30". About what is the annualised cost of skipping the discount?`,
      [[`6.3%`, `6.3%`], [`20.1%`, `20.1%`], [`36.5%`, `36.5%`]], 1,
      `(1 + 1/99)^(365/20) − 1 ≈ 20.1%。`, `(1 + 1/99)^(365/20) − 1 ≈ 20.1%.`]
  ],
  terms: [
    [`營運資金`, `Working capital`, `流動資產減流動負債。`, `Current assets minus current liabilities.`],
    [`現金轉換週期`, `Cash conversion cycle (CCC)`, `由付款給供應商到收回客戶款項相隔的日數。`, `Days between paying suppliers and collecting from customers.`],
    [`營業週期`, `Operating cycle`, `存貨周轉日數加應收帳款日數。`, `Days of inventory plus days sales outstanding.`],
    [`存貨周轉日數`, `Days of inventory on hand (DIO)`, `存貨 ÷ 銷貨成本 × 365。`, `Inventory ÷ cost of goods sold × 365.`],
    [`應收帳款日數`, `Days sales outstanding (DSO)`, `應收帳款 ÷ 收入 × 365。`, `Receivables ÷ revenue × 365.`],
    [`應付帳款日數`, `Days payables outstanding (DPO)`, `應付帳款 ÷ 銷貨成本 × 365。`, `Payables ÷ cost of goods sold × 365.`],
    [`流動性`, `Liquidity`, `以合理成本及時取得現金、償還短期債務的能力。`, `The ability to get cash in time at a reasonable cost and meet short-term obligations.`],
    [`流動性的拖累`, `Drag on liquidity`, `延遲現金流入的因素。`, `Something that delays cash coming in.`],
    [`抽走流動性`, `Pull on liquidity`, `令現金流出提早的因素。`, `Something that brings cash going out forward.`],
    [`流動比率`, `Current ratio`, `流動資產 ÷ 流動負債。`, `Current assets ÷ current liabilities.`],
    [`速動比率`, `Quick ratio`, `(現金 + 短期投資 + 應收帳款) ÷ 流動負債。`, `(Cash + short-term investments + receivables) ÷ current liabilities.`],
    [`現金比率`, `Cash ratio`, `(現金 + 短期投資) ÷ 流動負債。`, `(Cash + short-term investments) ÷ current liabilities.`],
    [`貿易信貸`, `Trade credit`, `供應商容許延遲付款而提供的短期資金。`, `Short-term funding from suppliers letting a company pay later.`],
    [`商業票據`, `Commercial paper`, `大公司發行的短期無抵押票據。`, `Short-term unsecured notes issued by large companies.`],
    [`承諾的信貸額度`, `Committed line of credit`, `銀行承諾在期限內提供的信貸額度，須付承諾費。`, `A credit line the bank commits to for a term, for a commitment fee.`],
    [`保理`, `Factoring`, `把應收帳款賣給保理公司以提早收回現金。`, `Selling receivables to a factor to get cash early.`]
  ]
});
