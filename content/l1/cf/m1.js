/* CFA Level I · Corporate Finance · LM1 — Organizational Forms, Corporate Issuer Features, and Ownership (original content) */
IF.addModule({
  id: 'cf1',
  intro: [
    `企業可以用不同的法律形式成立，形式決定了誰擁有和經營企業、擁有者要承擔多少責任、利潤怎樣徵稅，以及企業能否向公眾集資。本單元比較主要的企業組織形式，說明企業發行人的特點，再比較上市公司和私人公司。`,
    `A business can take different legal forms, and the form decides who owns and runs it, how much liability the owners bear, how its profits are taxed and whether it can raise money from the public. This module compares the main forms of business organisation, describes the features of corporate issuers, and contrasts public and private companies.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`企業組織形式`, `Forms of business organisation`],
      blocks: [
        ['p', `比較企業組織形式，可以從五方面入手：企業是否有獨立的法律身份、擁有者是否同時經營企業、擁有者要承擔多少責任、利潤怎樣徵稅，以及取得資金的能力。`,
              `Business forms can be compared on five points: whether the business has its own legal identity, whether the owners also run it, how much liability the owners bear, how profits are taxed, and how readily it can raise capital.`],
        ['tbl', {
          head: [[``, ``], [`獨資經營`, `Sole proprietorship`], [`一般合夥`, `General partnership`], [`有限合夥`, `Limited partnership`], [`公司`, `Corporation`]],
          rows: [
            [[`法律身份`, `Legal identity`], [`與擁有者相同`, `Same as the owner`], [`與合夥人相同`, `Same as the partners`], [`與合夥人相同`, `Same as the partners`], [`獨立的法人`, `A separate legal person`]],
            [[`擁有和經營`, `Owners and operators`], [`同一人`, `The same person`], [`合夥人共同經營`, `Partners run it together`], [`一般合夥人經營，有限合夥人只出資`, `The general partner runs it; limited partners only invest`], [`股東擁有，董事會和管理層經營`, `Shareholders own it; the board and managers run it`]],
            [[`責任`, `Liability`], [`無限`, `Unlimited`], [`無限，合夥人共同承擔`, `Unlimited, shared by the partners`], [`一般合夥人無限；有限合夥人以出資為限`, `Unlimited for the general partner; limited to the investment for limited partners`], [`以投資為限`, `Limited to the investment`]],
            [[`徵稅`, `Taxation`], [`利潤直接計入擁有者的個人收入`, `Profit taxed as the owner's personal income`], [`利潤直接分配給合夥人課稅`, `Profit passes through to the partners`], [`利潤直接分配給合夥人課稅`, `Profit passes through to the partners`], [`公司繳企業稅，股東再為股息繳稅`, `The company pays corporate tax and shareholders pay tax on dividends`]],
            [[`取得資金`, `Access to capital`], [`有限：擁有者的儲蓄和貸款`, `Limited: the owner's savings and loans`], [`有限：合夥人的資金`, `Limited: the partners' money`], [`較大：可吸引被動投資者`, `Wider: can draw passive investors`], [`最大：可向公眾發行股票和債券`, `Widest: can issue shares and bonds to the public`]]
          ]
        }],
        ['p', `有限合夥常用於私募股權、創業投資和房地產基金：基金經理是一般合夥人（general partner），負責投資決定；投資者是有限合夥人（limited partners），只出資而不參與管理。很多地方亦有有限責任公司或有限責任合夥等混合形式，讓擁有者享有有限責任，同時保留合夥式的稅務安排。`,
              `Limited partnerships are common for private equity, venture capital and real estate funds: the fund manager is the general partner and makes the investment decisions, while investors are limited partners who provide capital without taking part in management. Many places also allow hybrids such as limited liability companies or limited liability partnerships, giving owners limited liability while keeping partnership-style taxation.`],
        ['w', 'sort', {
          cats: [[`獨資經營`, `Sole proprietorship`], [`一般合夥`, `General partnership`], [`有限合夥`, `Limited partnership`], [`公司`, `Corporation`]],
          items: [
            { t: [`一名水管工自己開業，沒有另外註冊公司`, `A plumber trading on her own, with no company registered`], c: 0, x: [`擁有者和經營者是同一人，承擔無限責任。`, `Owner and operator are the same person, with unlimited liability.`] },
            { t: [`三名會計師共同經營的事務所，平均分擔責任`, `An accounting practice run by three partners who share liability`], c: 1, x: [`合夥人共同經營，並共同承擔無限責任。`, `The partners run it together and share unlimited liability.`] },
            { t: [`一個私募股權基金：經理負責投資，退休基金只出資`, `A private equity fund: the manager invests, pension funds only put in money`], c: 2, x: [`經理是一般合夥人，投資者是有限合夥人。`, `The manager is the general partner; the investors are limited partners.`] },
            { t: [`一間在證券交易所上市的銀行`, `A bank listed on a stock exchange`], c: 3, x: [`獨立法人，股東只承擔有限責任，並可向公眾集資。`, `A separate legal person with limited liability that can raise money from the public.`] }
          ]
        }],
        ['key', `獨資和合夥簡單，利潤直接課稅，但擁有者承擔無限責任；公司是獨立法人，股東責任有限，最容易集資，但利潤要繳企業稅和股息稅。`,
                `Sole proprietorships and partnerships are simple and taxed once, but owners face unlimited liability; a corporation is a separate legal person with limited liability and the widest access to capital, but its profits face corporate and dividend tax.`]
      ]
    },
    {
      id: 'l2',
      title: [`企業發行人的特點`, `Features of corporate issuers`],
      blocks: [
        ['ul', [`<b>獨立的法律身份</b>：公司可以用自己的名義簽訂合約、擁有資產、借錢和興訟。`,
                `<b>擁有權與經營權分離</b>：股東選出董事會，董事會委任和監督管理層。這種分離令公司可以吸引大量投資者，但也帶來代理問題（下一個單元會討論）。`,
                `<b>有限責任</b>：股東最多損失投資在公司的金額，個人資產不會用來償還公司債務。`,
                `<b>徵稅</b>：公司就利潤繳企業稅；股東收到股息或賣出股票獲利時再繳個人稅，形成雙重徵稅（double taxation）。`,
                `<b>取得資金</b>：公司可以發行不同類別的股票和債券，在公開市場向大量投資者集資。`],
              [`<b>A separate legal identity</b>: a company can sign contracts, own assets, borrow and sue in its own name.`,
               `<b>Separation of ownership and control</b>: shareholders elect the board, which appoints and oversees management. This lets a company draw many investors but creates agency problems, covered in the next module.`,
               `<b>Limited liability</b>: shareholders can lose at most what they invested; their personal assets do not pay the company's debts.`,
               `<b>Taxation</b>: the company pays corporate tax on its profit; shareholders pay personal tax again on dividends or gains on selling, which is double taxation.`,
               `<b>Access to capital</b>: a company can issue several classes of shares and bonds and raise money from many investors in public markets.`]],
        ['p', `雙重徵稅的程度因國家而異。加拿大以股息稅收抵免（dividend tax credit）把企業已繳的稅部分抵銷，令股東收到的股息按較低稅率課稅；有些國家則對股息徵收較低的稅率。下面的計算器比較同一筆利潤經獨資或公司方式賺取的稅後收入。`,
              `How heavy double taxation is varies by country. Canada uses the dividend tax credit to offset part of the tax the company has already paid, so shareholders' dividends are taxed at lower rates; other countries tax dividends at a reduced rate. The calculator below compares the after-tax income from the same profit earned as a sole proprietor or through a company.`],
        ['w', 'dtax', { profit: 100000, tp: 40, tc: 25, td: 25 }],
        ['p', `並非所有公司都以賺錢為目標。非牟利機構（例如慈善團體和部分大學）可以用公司形式成立，有獨立法律身份和有限責任，但沒有股東，盈餘要用於機構的目的，通常獲豁免繳稅。`,
              `Not every corporation aims for profit. Nonprofits such as charities and some universities can incorporate, with a separate legal identity and limited liability, but they have no shareholders, must use any surplus for their purpose, and are usually exempt from tax.`],
        ['key', `企業發行人有獨立法律身份、擁有權與經營權分離、股東責任有限、利潤可能被雙重徵稅，並且最容易在公開市場集資。`,
                `Corporate issuers have their own legal identity, separate ownership from control, limited liability for shareholders, possibly double-taxed profits, and the easiest access to public capital markets.`]
      ]
    },
    {
      id: 'l3',
      title: [`上市公司與私人公司`, `Public and private companies`],
      blocks: [
        ['tbl', {
          head: [[``, ``], [`上市公司`, `Public company`], [`私人公司`, `Private company`]],
          rows: [
            [[`股票買賣`, `Trading of shares`], [`在交易所公開買賣，流動性高`, `Traded publicly on an exchange; highly liquid`], [`沒有公開市場，轉讓受限制，流動性低`, `No public market; transfers restricted; illiquid`]],
            [[`價格`, `Price`], [`市場每日定價`, `Set by the market every day`], [`要靠估值或交易時議價`, `Needs a valuation or negotiation at a deal`]],
            [[`披露要求`, `Disclosure`], [`須定期公佈經審計的財務報告和重大事項`, `Must publish audited reports and material events regularly`], [`披露要求少得多`, `Far less required`]],
            [[`擁有權`, `Ownership`], [`分散於大量股東，亦有可能由少數股東控制`, `Spread among many shareholders, though some are controlled by a few`], [`集中於創辦人、家族、私募基金或僱員`, `Concentrated in founders, families, private equity funds or employees`]],
            [[`集資`, `Raising money`], [`可以向公眾發行新股和債券`, `Can issue new shares and bonds to the public`], [`靠銀行、私募股權、創業投資和私人配售`, `Relies on banks, private equity, venture capital and private placements`]]
          ]
        }],
        ['p', `私人公司可以透過幾種途徑上市：首次公開招股（initial public offering，IPO），由投資銀行承銷並向投資者發售新股；直接上市（direct listing），不發新股，只讓現有股東的股票在交易所開始買賣；或被特殊目的收購公司（special purpose acquisition company，SPAC）收購，借助這間已上市的「空殼」公司取得上市地位。`,
              `A private company can go public in several ways: an initial public offering (IPO), in which investment banks underwrite new shares sold to investors; a direct listing, in which no new shares are sold and existing holders' shares simply start trading; or a merger with a special purpose acquisition company (SPAC), an already-listed shell that gives the target its listing.`],
        ['p', `上市公司也可以變回私人公司，最常見的是私募股權基金以大量借貸進行槓桿收購（leveraged buyout），或由管理層收購（management buyout）。近年私人市場規模增長很快，很多公司選擇較遲上市，甚至不上市；投資者要接觸這些公司，越來越需要透過私募股權等另類投資。`,
              `A public company can go private too, most often through a leveraged buyout by a private equity fund using heavy borrowing, or a management buyout. Private markets have grown fast in recent years and many companies list later or not at all, so investors increasingly reach them through alternative investments such as private equity.`],
        ['key', `上市公司的股票流動性高、價格公開、披露要求嚴格；私人公司擁有權集中、披露少、股票難以轉讓。公司可以經 IPO、直接上市或 SPAC 上市，亦可經槓桿收購私有化。`,
                `Public companies have liquid, publicly priced shares and strict disclosure; private companies have concentrated owners, light disclosure and hard-to-sell shares. Companies list through an IPO, a direct listing or a SPAC, and go private through buyouts.`]
      ]
    }
  ],
  quiz: [
    [`哪一種企業形式的擁有者承擔無限責任，而且與經營者是同一人？`, `In which form does the owner run the business and bear unlimited liability?`,
      [[`獨資經營`, `Sole proprietorship`], [`公司`, `Corporation`], [`有限合夥中的有限合夥人`, `A limited partner in a limited partnership`]], 0,
      `獨資經營者自己經營，個人資產要承擔企業的債務。`, `The proprietor runs it and personal assets stand behind the business's debts.`],
    [`在有限合夥中，有限合夥人的特點是甚麼？`, `What is true of limited partners in a limited partnership?`,
      [[`負責經營並承擔無限責任`, `They manage and bear unlimited liability`], [`只出資，責任以出資為限`, `They only invest, liable up to what they put in`], [`擁有獨立的法人身份`, `They have a separate legal identity`]], 1,
      `一般合夥人負責經營並承擔無限責任。`, `The general partner manages and bears unlimited liability.`],
    [`以下哪一項是公司的特點？`, `Which of these is a feature of a corporation?`,
      [[`股東承擔無限責任`, `Shareholders have unlimited liability`], [`利潤只在股東層面課稅`, `Profit is taxed only at the shareholder level`], [`它是獨立於股東的法人`, `It is a legal person separate from its shareholders`]], 2,
      `公司可以用自己的名義擁有資產、借錢和簽訂合約。`, `It can own assets, borrow and sign contracts in its own name.`],
    [`稅前利潤 100,000 元，企業稅率 25%，股息稅率 20%。全數派息後股東的稅後收入是多少？`, `Pre-tax profit is $100,000, the corporate rate 25% and the dividend rate 20%. What does the shareholder keep if it is all paid out?`,
      [[`60,000 元`, `$60,000`], [`55,000 元`, `$55,000`], [`75,000 元`, `$75,000`]], 0,
      `100,000 × 0.75 × 0.80 = 60,000 元；合計稅率 40%。`, `100,000 × 0.75 × 0.80 = $60,000, a combined rate of 40%.`],
    [`雙重徵稅是指甚麼？`, `What is double taxation?`,
      [[`公司要向兩個國家繳稅`, `A company paying tax in two countries`], [`公司繳企業稅後，股東再為股息繳稅`, `Corporate tax, then shareholder tax on dividends`], [`合夥人要繳兩次個人入息稅`, `Partners paying personal income tax twice`]], 1,
      `同一筆利潤先在公司層面、再在股東層面課稅。`, `The same profit is taxed at the company and again at the shareholder.`],
    [`以下哪一項是上市公司相對私人公司的特點？`, `Which is typical of a public company compared with a private one?`,
      [[`股票轉讓受嚴格限制`, `Share transfers are tightly restricted`], [`擁有權通常集中於少數人`, `Ownership is usually concentrated`], [`須定期公佈經審計的財務報告`, `It must regularly publish audited reports`]], 2,
      `上市公司的披露要求嚴格得多，股票也可以在交易所自由買賣。`, `Public companies face much stricter disclosure and their shares trade freely.`],
    [`不發行新股、只讓現有股東的股票開始在交易所買賣，這種上市方式稱為甚麼？`, `Listing without selling new shares, so existing holders' shares simply start trading, is…`,
      [[`首次公開招股`, `an initial public offering`], [`直接上市`, `a direct listing`], [`槓桿收購`, `a leveraged buyout`]], 1,
      `直接上市不集資，只為現有股票提供公開市場。`, `A direct listing raises no money; it only gives existing shares a public market.`],
    [`私募股權基金以大量借貸收購一間上市公司並令它私有化，稱為甚麼？`, `A private equity fund buying a listed company with heavy borrowing and taking it private is…`,
      [[`槓桿收購`, `a leveraged buyout`], [`特殊目的收購公司`, `a special purpose acquisition company`], [`直接上市`, `a direct listing`]], 0,
      `槓桿收購以債務支付大部分收購價。`, `A leveraged buyout funds most of the price with debt.`]
  ],
  terms: [
    [`獨資經營`, `Sole proprietorship`, `由一人擁有和經營、承擔無限責任的企業。`, `A business owned and run by one person with unlimited liability.`],
    [`一般合夥`, `General partnership`, `合夥人共同經營並共同承擔無限責任的企業。`, `A business run by partners who share unlimited liability.`],
    [`有限合夥`, `Limited partnership`, `由一般合夥人經營、有限合夥人只出資的合夥。`, `A partnership run by a general partner, with limited partners who only invest.`],
    [`有限責任`, `Limited liability`, `擁有者的損失以投資金額為限。`, `Owners' losses are limited to what they invested.`],
    [`雙重徵稅`, `Double taxation`, `利潤在公司層面和股東層面各課一次稅。`, `Profit taxed once at the company and again at the shareholder.`],
    [`股息稅收抵免`, `Dividend tax credit`, `加拿大用來抵銷企業已繳稅款、減輕股息稅負的抵免。`, `The Canadian credit that offsets corporate tax already paid, lowering tax on dividends.`],
    [`非牟利機構`, `Nonprofit organization`, `沒有股東、盈餘用於機構目的的組織。`, `An organisation with no shareholders that uses any surplus for its purpose.`],
    [`首次公開招股`, `Initial public offering (IPO)`, `公司首次向公眾發售股票並上市。`, `A company's first sale of shares to the public and listing.`],
    [`直接上市`, `Direct listing`, `不發新股、只讓現有股票在交易所買賣的上市方式。`, `Listing existing shares on an exchange without selling new ones.`],
    [`特殊目的收購公司`, `Special purpose acquisition company (SPAC)`, `先上市集資、再收購私人公司令其上市的空殼公司。`, `A listed shell that raises money and then merges with a private company to take it public.`],
    [`槓桿收購`, `Leveraged buyout (LBO)`, `以大量借貸收購公司，常令上市公司私有化。`, `Buying a company with heavy borrowing, often taking it private.`],
    [`私人配售`, `Private placement`, `直接向少數投資者出售證券，而不是公開發售。`, `Selling securities directly to a few investors instead of to the public.`]
  ]
});
