/* CFA Level I · Financial Statement Analysis · LM4 — Analyzing Statements of Cash Flows I (original content) */
IF.addModule({
  id: 'fsa4',
  intro: [
    `利潤不等於現金。現金流量表把期內的現金變動分為經營、投資和融資三類，顯示公司的現金從哪裏來、用到哪裏去。本單元說明三類現金流的分類和 IFRS 與 US GAAP 的分別，比較直接法和間接法，最後利用損益表和資產負債表的聯繫，計算投資和融資活動的現金流。`,
    `Profit is not cash. The cash flow statement splits the period's change in cash into operating, investing and financing flows, showing where the cash came from and where it went. This module explains how the three are classified and how IFRS differs from US GAAP, compares the direct and indirect methods, and uses the links between the income statement and balance sheet to work out investing and financing cash flows.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`現金流的分類`, `Classifying cash flows`],
      blocks: [
        ['tbl', {
          head: [[`類別`, `Category`], [`內容`, `What it covers`], [`例子`, `Examples`]],
          rows: [
            [[`經營活動 CFO`, `Operating activities (CFO)`], [`公司主要的賺取收入活動，以及不屬於投資或融資的活動`, `The main revenue-producing activities, plus anything not investing or financing`], [`向客戶收款；支付供應商、員工和稅款`, `Cash from customers; payments to suppliers, staff and tax`]],
            [[`投資活動 CFI`, `Investing activities (CFI)`], [`購買和出售長期資產，以及不屬於現金等價物的其他投資`, `Buying and selling long-term assets and investments that are not cash equivalents`], [`購買設備；出售附屬公司；購買其他公司的債券`, `Buying equipment; selling a subsidiary; buying other firms' bonds`]],
            [[`融資活動 CFF`, `Financing activities (CFF)`], [`改變公司債務和股本規模及組成的活動`, `Activities that change the size and mix of debt and equity`], [`發行或回購股票；借貸和還款；支付股息`, `Issuing or buying back shares; borrowing and repaying; paying dividends`]]
          ]
        }],
        ['p', `利息和股息的分類在不同準則下有分別：`, `Interest and dividends are classified differently under different standards:`],
        ['tbl', {
          head: [[`項目`, `Item`], [`US GAAP`, `US GAAP`], [`IFRS（IFRS 18 之前）`, `IFRS (before IFRS 18)`], [`IFRS 18 之後（2027 年起，一般公司）`, `After IFRS 18 (from 2027, most firms)`]],
          rows: [
            [[`支付的利息`, `Interest paid`], `CFO`, [`CFO 或 CFF`, `CFO or CFF`], `CFF`],
            [[`收到的利息`, `Interest received`], `CFO`, [`CFO 或 CFI`, `CFO or CFI`], `CFI`],
            [[`收到的股息`, `Dividends received`], `CFO`, [`CFO 或 CFI`, `CFO or CFI`], `CFI`],
            [[`支付的股息`, `Dividends paid`], `CFF`, [`CFO 或 CFF`, `CFO or CFF`], `CFF`],
            [[`支付的所得稅`, `Income taxes paid`], `CFO`, [`CFO，除非能明確歸入投資或融資`, `CFO, unless clearly tied to investing or financing`], [`不變`, `Unchanged`]]
          ]
        }],
        ['p', `IFRS 18 取消了大部分選擇，令採用 IFRS 的公司更易比較；主要業務是提供融資或投資的公司（例如銀行）另有規定。比較 IFRS 和 US GAAP 公司的經營現金流時，要先把利息和股息調整到相同的類別。`,
              `IFRS 18 removes most of the choices, making IFRS reporters easier to compare; companies whose main business is financing or investing, such as banks, have separate rules. When comparing operating cash flow between IFRS and US GAAP companies, first move interest and dividends into the same categories.`],
        ['p', `不涉及現金的投資和融資活動不在現金流量表內列示，但要另外披露，例如以發行債務或股票換取資產、把債務轉換為股本，以及新簽的租賃。`,
              `Non-cash investing and financing activities are left out of the cash flow statement but disclosed separately, such as acquiring assets in exchange for debt or shares, converting debt to equity, and new leases.`],
        ['w', 'sort', {
          cats: [[`經營 CFO`, `Operating`], [`投資 CFI`, `Investing`], [`融資 CFF`, `Financing`]],
          items: [
            { t: [`向供應商支付貨款`, `Paying suppliers for goods`], c: 0, x: [`日常營運的現金流出。`, `An everyday operating outflow.`] },
            { t: [`出售一座舊廠房收到的現金`, `Cash from selling an old plant`], c: 1, x: [`出售長期資產屬投資活動。`, `Selling a long-term asset is investing.`] },
            { t: [`回購公司自己的股票`, `Buying back the company's own shares`], c: 2, x: [`改變股本規模，屬融資活動。`, `It changes the equity base, so it is financing.`] },
            { t: [`償還銀行貸款的本金`, `Repaying the principal of a bank loan`], c: 2, x: [`償還借貸本金屬融資活動。`, `Repaying borrowed principal is financing.`] }
          ]
        }],
        ['key', `CFO 是主要營運活動，CFI 是長期資產和投資的買賣，CFF 是債務和股本的變動。US GAAP 把利息和收到的股息列入 CFO；IFRS 以往容許選擇，IFRS 18 由 2027 年起把支付的利息和股息列入 CFF、收到的列入 CFI。`,
                `CFO is core operations, CFI the buying and selling of long-term assets and investments, CFF changes in debt and equity. US GAAP puts interest and dividends received in CFO; IFRS allowed choices, and from 2027 IFRS 18 puts interest and dividends paid in CFF and those received in CFI.`]
      ]
    },
    {
      id: 'l2',
      title: [`直接法和間接法`, `The direct and indirect methods`],
      blocks: [
        ['p', `經營現金流可以用兩種方法列示，結果相同，只是列示方式不同。直接法（direct method）逐項列出主要的現金收入和支出，例如向客戶收取的現金和支付給供應商的現金；間接法（indirect method）由利潤出發，調整非現金項目和營運資金的變動。IFRS 和 US GAAP 都鼓勵用直接法，但大部分公司用間接法；US GAAP 規定用直接法的公司也要提供間接法的對帳。`,
              `Operating cash flow can be shown two ways with the same result. The direct method lists the main cash receipts and payments, such as cash from customers and cash paid to suppliers; the indirect method starts from profit and adjusts for non-cash items and changes in working capital. Both IFRS and US GAAP encourage the direct method, but most companies use the indirect one, and US GAAP requires direct-method users to give an indirect reconciliation too.`],
        ['h3', `直接法`, `The direct method`],
        ['ul', [`向客戶收取的現金 = 收入 − 應收帳款增加 + 預收收入增加`,
                `支付給供應商的現金 = 銷貨成本 + 存貨增加 − 應付帳款增加`,
                `支付給員工的現金 = 薪金開支 − 應付薪金增加`,
                `支付的利息 = 利息開支 − 應付利息增加`,
                `支付的稅款 = 所得稅開支 − 應付稅項增加（如有遞延稅項，也要調整）`],
               [`Cash from customers = revenue − increase in receivables + increase in unearned revenue`,
                `Cash paid to suppliers = cost of goods sold + increase in inventory − increase in payables`,
                `Cash paid to employees = wage expense − increase in wages payable`,
                `Interest paid = interest expense − increase in interest payable`,
                `Taxes paid = tax expense − increase in taxes payable (adjusting for deferred taxes too, if any)`]],
        ['w', 'cfod', { rev: 2000, dar: 50, dun: 10, cogs: 1200, dinv: 30, dap: 20, wage: 300, dwp: 5, intx: 40, dip: 0, tax: 100, dtp: -8 }],
        ['h3', `間接法`, `The indirect method`],
        ['ol', [`由淨利潤出發（IFRS 18 下由經營利潤出發）。`,
                `加回非現金開支，例如折舊、攤銷和減值。`,
                `減去非經營的收益、加回非經營的虧損，例如出售資產的收益，因為出售所得的全部現金已列入投資活動。`,
                `調整營運資金：營運資產增加要減去，營運負債增加要加回；減少時方向相反。`],
               [`Start with net income (operating profit under IFRS 18).`,
                `Add back non-cash charges such as depreciation, amortisation and impairments.`,
                `Subtract non-operating gains and add back non-operating losses, such as gains on asset sales, since the full cash proceeds go in investing.`,
                `Adjust for working capital: subtract increases in operating assets and add increases in operating liabilities; decreases work the other way.`]],
        ['w', 'cfoi', { ni: 500, da: 120, gain: 30, dar: 60, dinv: -20, dpre: 5, dap: 40, dacc: -15 }],
        ['dev', `間接法就像對帳程式：由一個應計基礎的總數出發，逐項找出「入了帳但未收付現金」的差異。資產負債表上每一個營運帳戶的變動，都要在調整中出現一次，不多不少。`,
                `The indirect method works like a reconciliation script: start from an accrual-basis total and list, item by item, what was booked but not yet paid or received. Every operating balance sheet account's change must appear exactly once in the adjustments.`],
        ['key', `直接法逐項列出現金收付，資料較多；間接法由利潤出發，調整非現金項目、非經營損益和營運資金的變動，較能看出利潤和現金流的差異。兩者得出的經營現金流相同。`,
                `The direct method lists cash receipts and payments and is more informative; the indirect method starts from profit and adjusts for non-cash items, non-operating gains and losses and working capital, showing why profit and cash flow differ. Both give the same operating cash flow.`]
      ]
    },
    {
      id: 'l3',
      title: [`報表之間的聯繫：投資和融資現金流`, `Linking the statements: investing and financing cash flows`],
      blocks: [
        ['p', `現金流量表把損益表和兩期的資產負債表連結起來：資產負債表上每一個帳戶的期初結餘，加減期內的交易，就等於期末結餘。知道其中一些數字，就可以推算其餘的，例如出售資產收到的現金。`,
              `The cash flow statement ties the income statement to two balance sheets: every account's opening balance, plus or minus the period's transactions, equals its closing balance. Knowing some of these numbers lets you work out the rest, such as the cash from selling assets.`],
        ['ex', `例子：出售設備收到多少現金？`, `Example: how much cash came from selling equipment?`,
              `設備原值期初 1,000、期末 1,150，期內購買 300，所以出售的設備原值 = 1,000 + 300 − 1,150 = 150。累計折舊期初 400、期末 430，期內折舊開支 80，所以出售設備的累計折舊 = 400 + 80 − 430 = 50，出售時的帳面值 = 150 − 50 = 100。損益表顯示出售收益 20，所以收到的現金 = 100 + 20 = 120。投資活動現金流 = −300 + 120 = −180。`,
              `Gross equipment was 1,000 at the start and 1,150 at the end, with 300 bought in the year, so the cost of equipment sold = 1,000 + 300 − 1,150 = 150. Accumulated depreciation went from 400 to 430 with a depreciation charge of 80, so depreciation on the items sold = 400 + 80 − 430 = 50, giving a carrying amount of 150 − 50 = 100. The income statement shows a gain of 20, so cash received = 100 + 20 = 120. Investing cash flow = −300 + 120 = −180.`],
        ['ex', `例子：融資活動現金流`, `Example: financing cash flow`,
              `長期債務期初 500、期末 560，期內償還 40，所以新借入 = 560 − 500 + 40 = 100。保留盈利期初 800、期末 920，淨利潤 200，沒有其他變動，所以宣派的股息 = 800 + 200 − 920 = 80；應付股息沒有變動，所以支付的股息也是 80。另外發行股票收到 50。融資活動現金流 = 100 − 40 − 80 + 50 = 30。`,
              `Long-term debt went from 500 to 560 with 40 repaid, so new borrowing = 560 − 500 + 40 = 100. Retained earnings went from 800 to 920 with net income of 200 and nothing else, so dividends declared = 800 + 200 − 920 = 80; dividends payable did not change, so dividends paid were also 80. Shares issued brought in 50. Financing cash flow = 100 − 40 − 80 + 50 = 30.`],
        ['f', `期末現金 = 期初現金 + CFO + CFI + CFF（+ 匯率變動的影響）`, `現金的變動`, `The change in cash`],
        ['warn', `把出售資產的收益當作經營現金流。收益只是收到的現金與帳面值的差額，全部出售所得已在投資活動中列示；如果不在間接法中減去收益，就會重複計算。`,
                 `Treating a gain on an asset sale as operating cash flow. The gain is only the difference between the cash and the carrying amount, and the full proceeds are already in investing; failing to subtract the gain in the indirect method would count it twice.`],
        ['key', `資產負債表帳戶的期初結餘加減期內交易等於期末結餘，可以用來推算出售資產的現金、新借貸和支付的股息。出售資產的現金 = 帳面值 + 收益（或 − 虧損）。`,
                `Opening balance plus or minus the period's transactions equals the closing balance, which lets you derive cash from asset sales, new borrowing and dividends paid. Cash from an asset sale = carrying amount + gain (or − loss).`]
      ]
    }
  ],
  quiz: [
    [`根據 US GAAP，支付的利息屬於哪一類現金流？`, `Under US GAAP, interest paid is which kind of cash flow?`,
      [[`經營活動`, `Operating`], [`投資活動`, `Investing`], [`融資活動`, `Financing`]], 0,
      `US GAAP 把支付和收到的利息都列入經營活動。`, `US GAAP puts interest paid and received in operating.`],
    [`IFRS 18 生效後，一般公司收到的股息列入哪一類？`, `After IFRS 18 takes effect, where do most companies put dividends received?`,
      [[`經營活動`, `Operating`], [`投資活動`, `Investing`], [`融資活動`, `Financing`]], 1,
      `收到的利息和股息列入投資，支付的利息和股息列入融資。`, `Interest and dividends received go to investing; those paid go to financing.`],
    [`以發行債券換取一座大廈，在現金流量表上怎樣處理？`, `How is acquiring a building in exchange for issuing bonds treated in the cash flow statement?`,
      [[`投資活動的現金流出`, `As an investing outflow`], [`融資活動的現金流入`, `As a financing inflow`], [`不列入報表，另外披露`, `Left out, but disclosed separately`]], 2,
      `不涉及現金的投資和融資活動只作披露。`, `Non-cash investing and financing activities are only disclosed.`],
    [`淨利潤 300、折舊 50、應收帳款增加 20、應付帳款增加 10。間接法下的經營現金流是多少？`, `Net income is 300, depreciation 50, receivables rise by 20 and payables by 10. What is operating cash flow by the indirect method?`,
      [[`340`, `340`], [`360`, `360`], [`320`, `320`]], 0,
      `300 + 50 − 20 + 10 = 340。`, `300 + 50 − 20 + 10 = 340.`],
    [`收入 1,000，應收帳款由 100 增至 130。向客戶收取的現金是多少？`, `Revenue is 1,000 and receivables rise from 100 to 130. How much cash came from customers?`,
      [[`1,030`, `1,030`], [`970`, `970`], [`1,000`, `1,000`]], 1,
      `1,000 − 30 = 970。`, `1,000 − 30 = 970.`],
    [`銷貨成本 600、存貨增加 40、應付帳款增加 25。支付給供應商的現金是多少？`, `Cost of goods sold is 600, inventory rises by 40 and payables by 25. How much cash was paid to suppliers?`,
      [[`585`, `585`], [`665`, `665`], [`615`, `615`]], 2,
      `600 + 40 − 25 = 615。`, `600 + 40 − 25 = 615.`],
    [`一部設備的帳面值是 80，出售時錄得虧損 15。收到多少現金？`, `Equipment with a carrying amount of 80 is sold at a loss of 15. How much cash was received?`,
      [[`65`, `65`], [`95`, `95`], [`80`, `80`]], 0,
      `80 − 15 = 65；間接法要加回 15 的虧損。`, `80 − 15 = 65; the indirect method adds back the 15 loss.`],
    [`保留盈利期初 500、期末 560，淨利潤 120，沒有其他變動。宣派了多少股息？`, `Retained earnings went from 500 to 560 with net income of 120 and nothing else. How much was declared in dividends?`,
      [[`120`, `120`], [`60`, `60`], [`180`, `180`]], 1,
      `500 + 120 − 560 = 60。`, `500 + 120 − 560 = 60.`]
  ],
  terms: [
    [`經營活動現金流`, `Cash flow from operating activities (CFO)`, `公司主要賺取收入活動產生的現金流。`, `Cash flow from the main revenue-producing activities.`],
    [`投資活動現金流`, `Cash flow from investing activities (CFI)`, `購買和出售長期資產及投資的現金流。`, `Cash flow from buying and selling long-term assets and investments.`],
    [`融資活動現金流`, `Cash flow from financing activities (CFF)`, `改變債務和股本的現金流。`, `Cash flow that changes debt and equity.`],
    [`直接法`, `Direct method`, `逐項列出現金收入和支出的經營現金流列示方法。`, `Showing operating cash flow as gross receipts and payments.`],
    [`間接法`, `Indirect method`, `由利潤調整至經營現金流的列示方法。`, `Showing operating cash flow by adjusting profit.`],
    [`非現金開支`, `Non-cash charge`, `沒有現金流出的開支，例如折舊。`, `An expense with no cash outflow, such as depreciation.`],
    [`營運資金的變動`, `Change in working capital`, `營運資產和負債的增減對現金的影響。`, `The cash effect of changes in operating assets and liabilities.`],
    [`不涉及現金的交易`, `Non-cash transactions`, `不經現金流量表、另外披露的投資和融資活動。`, `Investing and financing activities disclosed outside the statement.`],
    [`現金等價物`, `Cash equivalents`, `三個月內到期、價值變動風險很低的短期投資。`, `Short-term investments maturing within three months with little value risk.`],
    [`出售資產的收益`, `Gain on sale of assets`, `出售所得超過帳面值的部分，在間接法中要減去。`, `Proceeds above carrying amount, subtracted in the indirect method.`],
    [`累計折舊`, `Accumulated depreciation`, `資產至今已計提的折舊總額。`, `Total depreciation charged on an asset to date.`],
    [`預收收入`, `Unearned revenue`, `已收款而未確認為收入的金額。`, `Cash received before the revenue is earned.`]
  ]
});
