/* CFA Level I · Corporate Finance · LM3 — Corporate Governance: Conflicts, Mechanisms, Risks, and Benefits (original content) */
IF.addModule({
  id: 'cf3',
  intro: [
    `公司管治（corporate governance）是公司被管理和控制的一套制度，訂明股東、董事會、管理層和其他持份者的權利和責任。本單元先說明主事人與代理人的關係和由此而生的利益衝突，再介紹各方用來減少衝突的管治機制，最後討論管治好壞帶來的風險和好處，以及分析員評估管治時要看甚麼。`,
    `Corporate governance is the system by which a company is managed and controlled, setting out the rights and responsibilities of shareholders, the board, management and other stakeholders. This module explains principal–agent relationships and the conflicts they create, introduces the mechanisms the parties use to reduce those conflicts, and closes with the risks and benefits of governance and what analysts look at when they assess it.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`主事人與代理人的衝突`, `Principal–agent conflicts`],
      blocks: [
        ['p', `當一方（主事人，principal）委託另一方（代理人，agent）代為行事時，就形成主事人與代理人的關係。股東委託董事會和管理層經營公司，但代理人有自己的利益，而且比主事人掌握更多資訊（資訊不對稱，information asymmetry）。主事人為監督代理人而付出的成本，加上代理人行為偏離主事人利益造成的損失，合稱代理成本（agency costs）。`,
              `A principal–agent relationship arises when one party, the principal, hires another, the agent, to act on its behalf. Shareholders entrust the board and managers with running the company, but agents have interests of their own and know more than the principals (information asymmetry). The cost of monitoring agents, plus the losses when agents stray from the principals' interests, are called agency costs.`],
        ['tbl', {
          head: [[`衝突雙方`, `Conflict`], [`典型問題`, `Typical problems`]],
          rows: [
            [[`股東與管理層、董事`, `Shareholders vs managers and directors`], [`工作不夠努力；投資不足；建立商業王國（盲目擴張以增加權力和薪酬）；鞏固自身地位（entrenchment）；過多的福利和關聯交易；風險取態與股東不同`, `Too little effort; underinvestment; empire building (growing to gain power and pay); entrenchment; excessive perks and self-dealing; a different appetite for risk from shareholders`]],
            [[`控股股東與少數股東`, `Controlling vs minority shareholders`], [`控股股東以雙重股權結構掌握投票權；透過關聯交易把利益轉給自己；在收購中只顧自己`, `Controllers using dual-class shares to hold the vote; shifting value to themselves through related-party transactions; looking after only themselves in takeovers`]],
            [[`股東與債權人`, `Shareholders vs creditors`], [`投資更高風險的項目；增加借貸；派發大額股息或回購股票，令債權人的保障減少`, `Riskier projects; more borrowing; large dividends or buybacks that leave lenders less protected`]],
            [[`股東與其他持份者`, `Shareholders vs other stakeholders`], [`以降低產品質素、拖欠供應商款項或逃稅來提高利潤`, `Lifting profit by cutting product quality, paying suppliers late or avoiding tax`]]
          ]
        }],
        ['p', `管理層的風險取態取決於薪酬設計。持有大量認股期權的管理層可能冒過高的風險，因為股價下跌時期權最多變得一文不值，上升時卻收益豐厚；反過來，個人財富和職位都押在公司身上的管理層，可能過於保守，連值得做的項目也不敢投資。`,
              `Managers' appetite for risk depends on how they are paid. Managers holding many stock options may take too much risk, since options can at worst expire worthless while a rising price pays them well; managers whose wealth and job are tied up in the company may be too cautious and pass on projects worth doing.`],
        ['ex', `例子：雙重股權結構的投票權`, `Example: voting power under dual-class shares`,
              `一間公司有 1 億股 A 類股（每股 1 票）和 2,000 萬股 B 類股（每股 10 票），創辦人持有全部 B 類股。創辦人的經濟擁有權 = 2,000 萬 ÷ 1.2 億 = 16.7%，投票權 = 2 億票 ÷ (1 億 + 2 億) 票 = 66.7%。創辦人只承擔約六分之一的經濟後果，卻控制了三分之二的投票。`,
              `A company has 100 million Class A shares (one vote each) and 20 million Class B shares (ten votes each), all of the Class B held by the founder. The founder's economic ownership is 20m ÷ 120m = 16.7%, and voting power is 200m votes ÷ (100m + 200m) votes = 66.7%. The founder bears about a sixth of the economic outcome but controls two-thirds of the vote.`],
        ['w', 'sort', {
          cats: [[`股東與管理層`, `Shareholders vs managers`], [`控股與少數股東`, `Controlling vs minority`], [`股東與債權人`, `Shareholders vs creditors`]],
          items: [
            { t: [`行政總裁收購一間大公司，主要是為了令自己的公司更大、薪酬更高`, `A CEO buys a big company mainly to run a larger firm and earn more`], c: 0, x: [`這是建立商業王國，未必為股東創造價值。`, `Empire building, which may not create value for shareholders.`] },
            { t: [`家族控股公司以高於市價的租金租用家族擁有的物業`, `A family-controlled firm rents property from the family at above-market rent`], c: 1, x: [`關聯交易把價值從少數股東轉給控股股東。`, `A related-party deal moves value from minority holders to the controllers.`] },
            { t: [`公司借錢派發一筆特別股息`, `A company borrows to pay a special dividend`], c: 2, x: [`債務增加、資產流走，令債權人承擔更多風險。`, `More debt and fewer assets leave lenders bearing more risk.`] },
            { t: [`董事會通過一項令管理層難以被撤換的條款`, `The board adopts a rule that makes managers hard to remove`], c: 0, x: [`這是管理層鞏固自身地位。`, `This is management entrenchment.`] }
          ]
        }],
        ['key', `主事人與代理人的關係產生代理成本。主要衝突包括股東與管理層、控股股東與少數股東、股東與債權人，以及股東與其他持份者之間的衝突。`,
                `Principal–agent relationships create agency costs. The main conflicts are between shareholders and managers, controlling and minority shareholders, shareholders and creditors, and shareholders and other stakeholders.`]
      ]
    },
    {
      id: 'l2',
      title: [`管治機制`, `Governance mechanisms`],
      blocks: [
        ['h3', `股東的機制`, `Shareholder mechanisms`],
        ['ul', [`<b>公司報告和透明度</b>：年報、季度報告和管理層討論與分析，讓股東監察公司表現。`,
                `<b>股東大會</b>：周年大會選舉董事、委任核數師和通過議案；特別大會處理合併等重大事項。普通決議（ordinary resolution）一般要簡單多數通過，特別決議（special resolution）要較高的多數，例如三分之二。`,
                `<b>投票方式</b>：股東可以委託代表投票（proxy voting）。直接投票（straight voting）下，過半數的一方可以選出全部董事；累積投票（cumulative voting）讓少數股東把票集中投給一名候選人，較易在董事會取得席位。`,
                `<b>股東積極主義</b>（shareholder activism）：例如提出議案、公開批評管理層，或發動委託書爭奪戰（proxy fight）以更換董事。`,
                `<b>派生訴訟</b>（derivative lawsuit）：股東代表公司起訴失職的董事或管理層。`,
                `<b>公司控制權市場</b>：表現差的公司可能被收購，管理層也會被撤換。收購方可以進行委託書爭奪、直接向股東提出收購要約（tender offer），或發動敵意收購（hostile takeover）。管理層可能用毒丸（poison pill）或分期改選的董事會（staggered board）等反收購措施保護自己。`],
               [`<b>Corporate reporting and transparency</b>: annual and quarterly reports and management's discussion and analysis let shareholders monitor performance.`,
                `<b>Shareholder meetings</b>: the annual general meeting elects directors, appoints the auditor and passes resolutions; extraordinary meetings deal with major events such as mergers. An ordinary resolution usually needs a simple majority, a special resolution a larger one such as two-thirds.`,
                `<b>Voting</b>: shareholders can vote by proxy. Under straight voting, a majority can elect every director; cumulative voting lets minority holders pile their votes onto one candidate, making a board seat easier to win.`,
                `<b>Shareholder activism</b>: submitting proposals, criticising management publicly, or launching a proxy fight to replace directors.`,
                `<b>Derivative lawsuits</b>: shareholders sue negligent directors or managers on the company's behalf.`,
                `<b>The market for corporate control</b>: a poorly run company may be taken over and its managers replaced. A bidder can run a proxy contest, make a tender offer directly to shareholders, or launch a hostile takeover. Managers may defend themselves with takeover defences such as a poison pill or a staggered board.`]],
        ['p', `下面的計算器假設其他股東一致投票，比較兩種投票方式下少數股東可以選出多少名董事。累積投票下，要確保選出一名董事，所需股數 = 總股數 ÷ (席位數 + 1) + 1。`,
              `The calculator below assumes the other shareholders vote as one bloc and compares how many directors a minority holder can elect under each rule. Under cumulative voting, the shares needed to be sure of one seat = total shares ÷ (seats + 1) + 1.`],
        ['w', 'cumvote', { shares: 1000, seats: 5, own: 300 }],
        ['h3', `債權人的機制`, `Creditor mechanisms`],
        ['p', `債權人靠債券契約（indenture）或貸款合約保障自己：契約條款可以要求公司做某些事（例如提供財務報表、維持某個財務比率），或禁止某些事（例如額外借貸、出售主要資產或派發過多股息）。抵押品（collateral）令債權人在違約時可以處置指定資產。公司破產時，債權人委員會代表債權人參與重組。`,
              `Creditors protect themselves through the bond indenture or loan agreement: covenants can require the company to do things, such as provide financial statements or keep a financial ratio, or forbid things, such as extra borrowing, selling major assets or paying out too much in dividends. Collateral lets lenders seize named assets on default, and in bankruptcy a creditor committee represents them in the restructuring.`],
        ['h3', `董事會的機制`, `Board mechanisms`],
        ['p', `董事會對公司和股東負有受信責任，包括謹慎責任（duty of care）和忠誠責任（duty of loyalty）。良好的董事會有足夠的獨立董事（independent directors），即與公司和管理層沒有重大關係的董事；很多市場亦建議主席和行政總裁由不同人擔任。大部分英美公司採用單層董事會（one-tier board），德國等地則採用雙層制（two-tier board），由監事會監督管理董事會。董事可以每年全體改選，也可以分批改選（分期改選的董事會）。`,
              `The board owes a fiduciary duty to the company and its shareholders, made up of a duty of care and a duty of loyalty. A good board has enough independent directors, meaning directors with no material ties to the company or its managers, and many markets recommend separate people as chair and CEO. Most Anglo-American companies use a one-tier board; Germany and some other places use a two-tier board, in which a supervisory board oversees the management board. Directors can all stand for election every year or in batches (a staggered board).`],
        ['tbl', {
          head: [[`委員會`, `Committee`], [`主要職責`, `Main role`]],
          rows: [
            [[`審計委員會`, `Audit committee`], [`監督財務報告、內部監控和內部審計，推薦和監督外聘核數師`, `Oversees financial reporting, internal controls and internal audit; recommends and oversees the external auditor`]],
            [[`管治委員會`, `Governance committee`], [`制定管治政策和道德守則，評估董事會的表現`, `Sets governance policies and the code of ethics; evaluates the board`]],
            [[`提名委員會`, `Nominations committee`], [`物色和提名董事候選人，規劃繼任`, `Finds and nominates director candidates; plans succession`]],
            [[`薪酬委員會`, `Remuneration (compensation) committee`], [`制定董事和高層的薪酬政策`, `Sets pay policy for directors and senior executives`]],
            [[`風險委員會`, `Risk committee`], [`訂定風險胃納和監督風險管理`, `Sets risk appetite and oversees risk management`]],
            [[`投資委員會`, `Investment committee`], [`審視大型投資和收購建議`, `Reviews major investment and acquisition proposals`]]
          ]
        }],
        ['h3', `管理層、僱員和其他持份者`, `Managers, employees and other stakeholders`],
        ['ul', [`<b>薪酬設計</b>：以股票和長期表現獎勵把管理層的利益和股東連結；股東對高層薪酬投票（say on pay）；追回條款（clawback）讓公司在業績重述或失當行為後收回獎金。`,
                `<b>僱員</b>：勞工法例、工會和集體談判保障僱員；員工持股計劃令僱員成為股東。`,
                `<b>客戶和供應商</b>：以合約訂明雙方的權利和責任。`,
                `<b>政府和監管機構</b>：公司法、證券法、上市規則和管治守則訂定最低標準。不少市場採用「不遵守就解釋」（comply or explain）的做法：公司可以不採用某項建議，但要披露原因。`],
               [`<b>Pay design</b>: stock and long-term incentives tie managers' interests to shareholders'; shareholders vote on executive pay (say on pay); clawback provisions let the company recover bonuses after a restatement or misconduct.`,
                `<b>Employees</b>: labour laws, unions and collective bargaining protect employees; employee share ownership plans make them shareholders.`,
                `<b>Customers and suppliers</b>: contracts set out each side's rights and duties.`,
                `<b>Governments and regulators</b>: company law, securities law, listing rules and governance codes set minimum standards. Many markets use "comply or explain": a company may skip a recommendation but must disclose why.`]],
        ['ca', `加拿大的證券監管機構以 National Instrument 58-101 要求上市公司披露管治做法，例如哪些董事是獨立董事；National Policy 58-201 提供不具強制性的管治指引；National Instrument 52-110 則規定發行人要設立審計委員會。整體做法偏重披露：公司可以不跟從指引，但要說明自己實際怎樣做。`,
               `Canadian securities regulators use National Instrument 58-101 to require listed issuers to disclose their governance practices, such as which directors are independent; National Policy 58-201 gives non-binding governance guidelines; and National Instrument 52-110 requires issuers to have an audit committee. The overall approach leans on disclosure: a company need not follow the guidelines but must say what it actually does.`],
        ['key', `股東靠報告、投票、積極主義、訴訟和控制權市場監督公司；債權人靠契約條款和抵押品；董事會以獨立董事和委員會監督管理層；薪酬設計、勞工法例、合約和監管則處理其他持份者的利益。`,
                `Shareholders rely on reporting, voting, activism, lawsuits and the market for control; creditors on covenants and collateral; the board on independent directors and committees; and pay design, labour law, contracts and regulation handle other stakeholders.`]
      ]
    },
    {
      id: 'l3',
      title: [`管治的風險、好處和分析`, `Governance risks, benefits and analysis`],
      blocks: [
        ['tbl', {
          head: [[`管治差的風險`, `Risks of weak governance`], [`管治好的好處`, `Benefits of good governance`]],
          rows: [
            [[`監控薄弱，容易出現欺詐和錯誤報告`, `Weak controls, inviting fraud and misreporting`], [`營運效率較高`, `Better operational efficiency`]],
            [[`決策失誤，例如毀滅價值的收購`, `Poor decisions, such as value-destroying acquisitions`], [`監控較好，減少欺詐和錯誤`, `Better control, with less fraud and error`]],
            [[`法律、監管和聲譽風險`, `Legal, regulatory and reputational risk`], [`營運和財務表現較好`, `Better operating and financial performance`]],
            [[`違約和破產風險較高`, `Higher risk of default and bankruptcy`], [`違約風險較低，借貸成本較低`, `Lower default risk and cost of debt`]]
          ]
        }],
        ['p', `分析員評估管治時，通常會看以下幾方面：`, `When analysts assess governance they usually look at the following:`],
        ['ol', [`<b>經濟擁有權和投票控制權</b>：是否有雙重股權結構，令少數人以較小的經濟利益控制公司。`,
                `<b>董事會的組成</b>：獨立董事的比例、董事的技能和經驗是否切合公司的策略和風險、董事任期是否過長。`,
                `<b>薪酬與表現的關係</b>：高層薪酬是否與長期表現掛鈎，指標是否容易被操縱，薪酬是否與同業相若。`,
                `<b>公司的投資者</b>：是否有交叉持股、關聯股東或積極投資者，這些都可能改變公司的決策。`,
                `<b>股東權利的強弱</b>：股東能否提名董事、召開特別大會，公司是否設有反收購措施。`,
                `<b>長期風險的管理</b>：公司如何處理繼任、ESG 和其他長期風險。`],
               [`<b>Economic ownership and voting control</b>: whether dual-class shares let a few people control the company with a small economic stake.`,
                `<b>Board composition</b>: the share of independent directors, whether directors' skills fit the company's strategy and risks, and whether tenures are too long.`,
                `<b>Pay and performance</b>: whether executive pay is tied to long-run performance, whether its measures are easy to game, and how it compares with peers.`,
                `<b>Who the investors are</b>: cross-shareholdings, affiliated holders or activist investors, any of which can change decisions.`,
                `<b>Strength of shareholder rights</b>: whether shareholders can nominate directors or call a special meeting, and whether takeover defences are in place.`,
                `<b>Managing long-term risks</b>: how the company handles succession, ESG and other long-run risks.`]],
        ['dev', `你可以把管治評估做成一張評分表：每項按事實給分（例如獨立董事比例、是否有雙重股權、薪酬中長期獎勵的比例），再按行業調整權重。這和信貸評分一樣，重點是規則一致、資料可追查，而不是一個神奇的總分。`,
                `You could turn a governance review into a scorecard: score each item on facts (the share of independent directors, whether there are dual-class shares, the long-term share of pay) and weight them by industry. As with credit scoring, the point is consistent rules and traceable data, not a magic total.`],
        ['key', `管治差會帶來監控、決策、法律和違約風險；管治好則提升效率和表現、降低借貸成本。分析員會看投票控制權、董事會、薪酬、投資者組成、股東權利和長期風險的管理。`,
                `Weak governance brings control, decision, legal and default risks; good governance improves efficiency and performance and lowers borrowing costs. Analysts look at voting control, the board, pay, the investor base, shareholder rights and how long-term risks are managed.`]
      ]
    }
  ],
  quiz: [
    [`主事人為監督代理人而付出的成本，加上代理人偏離主事人利益所造成的損失，稱為甚麼？`, `Monitoring costs plus the losses from agents straying from principals' interests are called…`,
      [[`代理成本`, `agency costs`], [`交易成本`, `transaction costs`], [`機會成本`, `opportunity costs`]], 0,
      `代理成本源於擁有權和經營權分離。`, `Agency costs arise from separating ownership and control.`],
    [`行政總裁主要為了擴大公司規模和自己的薪酬而進行收購，這屬於哪一種問題？`, `A CEO making acquisitions mainly to grow the firm and his own pay is an example of…`,
      [[`投資不足`, `underinvestment`], [`建立商業王國`, `empire building`], [`雙重徵稅`, `double taxation`]], 1,
      `這類收購未必為股東創造價值。`, `Such deals may not create value for shareholders.`],
    [`一間公司有 1 億股每股 1 票的 A 類股，和 2,500 萬股每股 10 票的 B 類股。持有全部 B 類股的一方有多少投票權？`, `A firm has 100m Class A shares with 1 vote and 25m Class B shares with 10 votes. What voting power does the holder of all Class B have?`,
      [[`20.0%`, `20.0%`], [`50.0%`, `50.0%`], [`71.4%`, `71.4%`]], 2,
      `2.5 億票 ÷ (1 億 + 2.5 億) 票 = 71.4%，但經濟擁有權只有 20%。`, `250m ÷ (100m + 250m) votes = 71.4%, against an economic stake of only 20%.`],
    [`共 1,000 股投票選出 4 名董事，採用累積投票。要確保選出一名董事最少需要多少股？`, `With 1,000 shares voting for 4 seats under cumulative voting, how many shares guarantee one seat?`,
      [[`201`, `201`], [`251`, `251`], [`501`, `501`]], 0,
      `1,000 ÷ (4 + 1) + 1 = 201 股。`, `1,000 ÷ (4 + 1) + 1 = 201 shares.`],
    [`哪一個委員會負責監督財務報告和外聘核數師？`, `Which committee oversees financial reporting and the external auditor?`,
      [[`薪酬委員會`, `The remuneration committee`], [`提名委員會`, `The nominations committee`], [`審計委員會`, `The audit committee`]], 2,
      `審計委員會亦監督內部監控和內部審計。`, `It also oversees internal controls and internal audit.`],
    [`以下哪一項是債權人保障自己的主要機制？`, `Which is a main way creditors protect themselves?`,
      [[`累積投票`, `Cumulative voting`], [`契約條款`, `Covenants`], [`派生訴訟`, `Derivative lawsuits`]], 1,
      `契約條款可以限制額外借貸和派息。`, `Covenants can restrict extra borrowing and payouts.`],
    [`「不遵守就解釋」是指甚麼？`, `What does "comply or explain" mean?`,
      [[`公司可以不採用建議，但要披露原因`, `A company may skip a recommendation but must say why`], [`公司必須遵守所有管治建議`, `A company must follow every recommendation`], [`監管機構要解釋每項規則`, `Regulators must explain each rule`]], 0,
      `這種做法重視披露，讓投資者自行判斷。`, `It relies on disclosure so investors can judge for themselves.`],
    [`以下哪一項最可能是良好管治的好處？`, `Which is most likely a benefit of good governance?`,
      [[`公司的稅率較低`, `A lower tax rate`], [`股東的投票權較少`, `Fewer votes for shareholders`], [`借貸成本較低`, `A lower cost of debt`]], 2,
      `良好管治降低違約風險，債權人要求的回報亦較低。`, `It lowers default risk, so lenders ask for less.`]
  ],
  terms: [
    [`公司管治`, `Corporate governance`, `公司被管理和控制的制度，訂明各方的權利和責任。`, `The system by which a company is managed and controlled, setting out each party's rights and duties.`],
    [`主事人與代理人關係`, `Principal–agent relationship`, `主事人委託代理人代為行事而形成的關係。`, `A relationship in which a principal hires an agent to act for it.`],
    [`代理成本`, `Agency costs`, `監督代理人的成本，加上代理人偏離主事人利益的損失。`, `Monitoring costs plus losses from agents straying from principals' interests.`],
    [`資訊不對稱`, `Information asymmetry`, `交易一方比另一方掌握更多資訊。`, `One side of a relationship knowing more than the other.`],
    [`鞏固自身地位`, `Entrenchment`, `管理層令自己難以被撤換的行為。`, `Managers making themselves hard to remove.`],
    [`雙重股權結構`, `Dual-class structure`, `不同類別股份有不同投票權的股權安排。`, `A share structure in which classes carry different voting rights.`],
    [`關聯交易`, `Related-party transaction`, `公司與董事、管理層或控股股東及其相關人士的交易。`, `A deal between the company and its directors, managers, controllers or their associates.`],
    [`委託投票`, `Proxy voting`, `股東委託他人代為投票。`, `A shareholder authorising someone else to vote on their behalf.`],
    [`累積投票`, `Cumulative voting`, `每股票數等於席位數、可集中投給一名候選人的投票方式。`, `Voting in which each share gets one vote per seat, which can all go to one candidate.`],
    [`直接投票`, `Straight voting`, `每個席位分開投票、每股每席一票的投票方式。`, `Voting on each seat separately, one vote per share per seat.`],
    [`股東積極主義`, `Shareholder activism`, `股東主動推動公司改變的行動。`, `Shareholders actively pushing a company to change.`],
    [`委託書爭奪戰`, `Proxy fight`, `爭取其他股東的委託投票以更換董事。`, `Seeking other shareholders' proxies to replace directors.`],
    [`派生訴訟`, `Derivative lawsuit`, `股東代表公司起訴董事或管理層。`, `A suit by shareholders on the company's behalf against directors or managers.`],
    [`收購要約`, `Tender offer`, `直接向股東提出收購其股份的要約。`, `An offer made directly to shareholders to buy their shares.`],
    [`毒丸`, `Poison pill`, `令敵意收購代價大增的反收購措施。`, `A takeover defence that makes a hostile bid far more costly.`],
    [`分期改選的董事會`, `Staggered board`, `董事分批改選，每年只改選部分席位。`, `A board elected in batches, with only some seats up each year.`],
    [`獨立董事`, `Independent director`, `與公司和管理層沒有重大關係的董事。`, `A director with no material ties to the company or its managers.`],
    [`追回條款`, `Clawback provision`, `容許公司在特定情況下收回已發放獎金的條款。`, `A term letting the company recover pay already awarded in set cases.`]
  ]
});
