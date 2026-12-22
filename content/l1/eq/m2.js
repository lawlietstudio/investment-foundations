/* CFA Level I · Equities · LM2 — Equity Jurisdictions, Classes, and the Voting Process (original content) */
IF.addModule({
  id: 'eq2',
  intro: [
    `同樣叫做「股票」，股東實際得到的經濟權利和投票權，會因公司註冊地的法律和股份類別而不同。本單元比較不同司法管轄區和不同股份類別的權利，再說明股東大會的投票程序，以及管理層、董事會、投票顧問、資產管理人和資產擁有人各自的角色。`,
    `Shares that are all called "equity" can carry quite different economic and voting rights depending on the law where the company is incorporated and on the share class. This module compares rights across jurisdictions and share classes, then explains the voting process at shareholder meetings and the roles of management, the board, proxy advisors, asset managers and asset owners.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`不同司法管轄區的股東權利`, `Shareholder rights across jurisdictions`],
      blocks: [
        ['p', `股東的權利可以分為兩類：經濟權利，例如收取股息、在公司清盤時分得剩餘資產、按比例認購新股；以及投票權，例如選舉董事和批准重大交易。這些權利由公司註冊地的公司法、證券法、上市規則和公司章程決定，各地的差異可以很大。`,
              `Shareholder rights fall into two groups: economic rights, such as receiving dividends, sharing in what is left in a liquidation and buying new shares pro rata, and voting rights, such as electing directors and approving major transactions. They are set by company law where the company is incorporated, securities law, listing rules and the company's own articles, and they can differ a lot from place to place.`],
        ['tbl', {
          head: [[`權利或規定`, `Right or rule`], [`例子`, `Examples`]],
          rows: [
            [[`優先認購權`, `Pre-emptive rights`], [`英國和歐盟一般規定新股要先按比例給現有股東認購，除非股東同意放棄；美國和加拿大多數公司沒有這項權利`, `The UK and EU generally require new shares to be offered to existing holders first unless they waive it; most US and Canadian companies have no such right`]],
            [[`強制收購要約`, `Mandatory bids`], [`英國等地規定持股超過某一水平（例如 30%）的一方要向所有股東提出收購要約`, `In the UK and elsewhere, crossing a threshold such as 30% obliges a bid for all shareholders`]],
            [[`外資持股限制`, `Foreign ownership limits`], [`航空、電訊和銀行等行業常限制外國投資者的持股比例`, `Airlines, telecoms and banks often cap foreign holdings`]],
            [[`黃金股`, `Golden shares`], [`政府在公司私有化後保留的特別股份，可以否決某些決定，例如出售公司`, `A special share a government keeps after privatisation, with vetoes over decisions such as a sale`]],
            [[`同一公司在不同市場的股份`, `One company, several markets`], [`例如中國內地公司的 A 股在上海或深圳交易，H 股在香港交易；兩者權利相同，但價格可以不同`, `Mainland Chinese companies' A shares trade in Shanghai or Shenzhen and H shares in Hong Kong; same rights, possibly different prices`]]
          ]
        }],
        ['p', `對投資者來說，股東權利越弱，被控股股東或管理層損害利益的風險越高，投資者會要求較高的回報，令股價較低。分析員在比較不同市場的公司時，要把這些權利的差異考慮在內。`,
              `For investors, weaker shareholder rights mean more risk of being exploited by controlling holders or management, so investors demand higher returns and pay lower prices. Analysts comparing companies across markets must allow for these differences.`],
        ['key', `股東權利分為經濟權利和投票權，由公司法、證券法、上市規則和章程決定。優先認購權、強制收購要約、外資持股限制和黃金股等規定因地而異；權利越弱，投資者要求的回報越高。`,
                `Shareholder rights are economic or voting, set by company law, securities law, listing rules and the articles. Pre-emptive rights, mandatory bids, foreign ownership limits and golden shares vary by jurisdiction; weaker rights mean higher required returns.`]
      ]
    },
    {
      id: 'l2',
      title: [`股份類別`, `Share classes`],
      blocks: [
        ['p', `公司可以發行多於一類普通股，各類股份的經濟權利相同或相近，但投票權不同。最常見的是雙重股權結構：創辦人或家族持有每股多票的股份，公眾持有每股一票或沒有投票權的股份，令創辦人以較少的資本維持控制權。`,
              `A company can issue more than one class of common shares with the same or similar economic rights but different votes. The most common is the dual-class structure: founders or families hold shares with several votes each, while the public holds one-vote or non-voting shares, letting the founders keep control with less capital.`],
        ['ul', [`<b>好處</b>：創辦人可以專注長期策略，不易被敵意收購或短期投資者左右。`,
                `<b>代價</b>：少數股東難以撤換管理層，控股股東的利益可能與他們不一致。`,
                `<b>日落條款</b>（sunset provision）：令多票股份在某段時間後或某些事件發生時（例如創辦人離任或出售股份）轉為一股一票。`,
                `<b>指數的處理</b>：部分指數提供者會限制或剔除少數股東投票權很低的公司，影響被動資金的需求。`],
               [`<b>Benefit</b>: founders can focus on long-term strategy, less exposed to hostile bids or short-term investors.`,
                `<b>Cost</b>: minority holders find it hard to remove management, and controllers' interests may differ from theirs.`,
                `<b>Sunset provisions</b>: convert multiple-vote shares to one vote per share after a period or on certain events, such as the founder leaving or selling.`,
                `<b>Index treatment</b>: some index providers limit or exclude companies whose public shareholders have very little voting power, affecting passive demand.`]],
        ['p', `股份類別之間也可以有經濟權利的分別，例如某類股份的股息較高或優先派發，或者追蹤股（tracking stock）的回報只跟隨公司某個業務部門的表現。投票權本身有價值，所以在其他條件相同下，有投票權的股份價格通常略高於沒有投票權的股份。`,
              `Classes can also differ economically, such as a class with a higher or priority dividend, or a tracking stock whose returns follow just one division. Votes have value, so other things equal, voting shares usually trade at a small premium to non-voting ones.`],
        ['ca', `多倫多證券交易所自 1987 年起要求新發行的受限制投票股份設有「搭尾條款」（coattail provision）：如果有人向多票股份的持有人提出收購要約，而沒有以相同條件向受限制股份的持有人提出，受限制股份可以轉換為多票股份，或享有同等的收購條件。這保障了少數股東在控制權易手時，不會被拒於溢價之外。`,
               `Since 1987 the Toronto Stock Exchange has required newly issued restricted voting shares to carry a coattail provision: if a bid is made for the multiple-vote shares without the same terms for the restricted shares, the restricted shares can convert or must receive equal terms. This stops minority holders being shut out of the premium when control changes hands.`],
        ['w', 'sort', {
          cats: [[`經濟權利`, `Economic right`], [`投票權`, `Voting right`]],
          items: [
            { t: [`在公司清盤時分得剩餘資產`, `Sharing in what is left in a liquidation`], c: 0, x: [`這是對公司資產的索償。`, `A claim on the company's assets.`] },
            { t: [`選舉董事`, `Electing directors`], c: 1, x: [`影響公司的管治和決策。`, `It shapes governance and decisions.`] },
            { t: [`按比例認購新股`, `Buying new shares pro rata`], c: 0, x: [`保護持股比例和價值不被攤薄。`, `It protects the stake from dilution.`] },
            { t: [`批准公司合併`, `Approving a merger`], c: 1, x: [`重大交易要股東投票批准。`, `Major deals need shareholder approval.`] }
          ]
        }],
        ['key', `多類股份通常經濟權利相近、投票權不同；雙重股權讓創辦人以較少資本控制公司，但削弱少數股東的影響力。日落條款和搭尾條款可以保障少數股東；有投票權的股份通常有輕微溢價。`,
                `Multiple classes usually share economics but differ in votes; dual-class structures let founders control with less capital while weakening minority influence. Sunset and coattail provisions protect minorities, and voting shares usually carry a small premium.`]
      ]
    },
    {
      id: 'l3',
      title: [`投票程序和各方的角色`, `The voting process and who does what`],
      blocks: [
        ['p', `公司每年舉行周年股東大會。在記錄日（record date）持有股份的股東有權投票；公司在會前寄出委託書通函（proxy circular），列出議程、董事候選人、高層薪酬和其他議案。大部分股東不會出席，而是透過委託投票表決。董事選舉可以採用多數票制（majority voting，得票要過半數）或相對多數制（plurality voting，得票最多者當選，即使反對票很多）。`,
              `Companies hold an annual general meeting each year. Shareholders on the record date may vote; before the meeting the company sends a proxy circular setting out the agenda, director nominees, executive pay and other proposals. Most shareholders do not attend but vote by proxy. Directors may be elected by majority voting, needing over half the votes, or plurality voting, where the top vote-getters win even with many votes against.`],
        ['tbl', {
          head: [[`參與者`, `Participant`], [`角色`, `Role`]],
          rows: [
            [[`管理層`, `Management`], [`經營公司，並與董事會一起準備大會的議案`, `Runs the company and prepares the meeting's proposals with the board`]],
            [[`董事會`, `Board of directors`], [`提名董事候選人，就每項議案向股東提出建議`, `Nominates directors and recommends how to vote on each proposal`]],
            [[`投票顧問`, `Proxy advisors`], [`研究議案並向機構投資者提供投票建議，例如 ISS 和 Glass Lewis；影響力很大，但也被批評一刀切和有利益衝突`, `Research proposals and give institutions voting recommendations, such as ISS and Glass Lewis; very influential, but criticised for one-size-fits-all advice and conflicts`]],
            [[`資產管理人`, `Asset managers`], [`代表客戶投票，並與公司溝通（盡責管理，stewardship）；部分容許客戶自行選擇投票方式（傳遞投票，pass-through voting）`, `Vote on clients' behalf and engage with companies (stewardship); some let clients choose how their shares are voted (pass-through voting)`]],
            [[`資產擁有人`, `Asset owners`], [`例如退休基金和主權基金，訂立投票政策，可以保留投票權或要求資產管理人按其政策投票`, `Such as pension and sovereign funds; set voting policies and may keep voting rights or require managers to follow them`]]
          ]
        }],
        ['p', `被動投資的增長令大型資產管理人持有很多公司的大量股份，他們的投票對結果影響很大。很多地方有盡責管理守則（stewardship codes），要求機構投資者披露投票政策和紀錄。股東亦可以透過與管理層對話、提出議案或發動委託書爭奪戰，推動公司改變。`,
              `The growth of passive investing means big asset managers hold large stakes in many companies, so their votes carry great weight. Many jurisdictions have stewardship codes asking institutions to disclose voting policies and records. Shareholders can also push for change through dialogue with management, proposals or proxy fights.`],
        ['w', 'sort', {
          cats: [[`董事會`, `Board`], [`投票顧問`, `Proxy advisor`], [`資產管理人`, `Asset manager`], [`資產擁有人`, `Asset owner`]],
          items: [
            { t: [`就高層薪酬議案向股東建議投贊成票`, `Recommending a vote for the pay proposal`], c: 0, x: [`董事會就每項議案向股東提出建議。`, `The board recommends how to vote on proposals.`] },
            { t: [`向數百間基金公司出售投票研究和建議`, `Selling voting research and recommendations to hundreds of funds`], c: 1, x: [`這是投票顧問的業務。`, `That is a proxy advisor's business.`] },
            { t: [`代表旗下指數基金的投資者投票`, `Voting on behalf of its index fund investors`], c: 2, x: [`資產管理人代表客戶行使投票權。`, `Managers vote on clients' behalf.`] },
            { t: [`退休基金要求外聘經理按其氣候政策投票`, `A pension fund requiring its managers to vote by its climate policy`], c: 3, x: [`資產擁有人訂立投票政策。`, `Asset owners set voting policies.`] }
          ]
        }],
        ['key', `記錄日的股東有權投票，大部分人透過委託投票表決。管理層和董事會提出議案和建議；投票顧問向機構提供研究和建議；資產管理人代表客戶投票和溝通；資產擁有人訂立投票政策。`,
                `Holders on the record date can vote, mostly by proxy. Management and the board propose and recommend; proxy advisors supply research and recommendations; asset managers vote and engage for clients; asset owners set voting policies.`]
      ]
    }
  ],
  quiz: [
    [`以下哪一項屬於股東的經濟權利？`, `Which of these is a shareholder's economic right?`,
      [[`選舉董事`, `Electing directors`], [`收取股息`, `Receiving dividends`], [`批准合併`, `Approving a merger`]], 1,
      `其餘兩項是投票權。`, `The other two are voting rights.`],
    [`新股要先按比例給現有股東認購的權利稱為甚麼？`, `The right to be offered new shares pro rata first is called…`,
      [[`優先認購權`, `a pre-emptive right`], [`黃金股`, `a golden share`], [`搭尾條款`, `a coattail provision`]], 0,
      `英國和歐盟一般有這項規定。`, `It is common in the UK and EU.`],
    [`政府在公司私有化後保留、可以否決出售公司的特別股份稱為甚麼？`, `A special share a government keeps after privatisation, with a veto over a sale, is…`,
      [[`追蹤股`, `a tracking stock`], [`受限制投票股`, `a restricted voting share`], [`黃金股`, `a golden share`]], 2,
      `黃金股讓政府保留特定的控制權。`, `It keeps specific powers with the government.`],
    [`雙重股權結構的主要代價是甚麼？`, `What is the main cost of a dual-class structure?`,
      [[`少數股東難以影響管理層`, `Minorities struggle to sway management`], [`公司要繳較高的企業稅`, `The company pays a higher tax rate`], [`股票不能在交易所上市`, `The shares can never be listed`]], 0,
      `控股股東以較少資本掌握投票權。`, `Controllers hold the votes with less capital.`],
    [`令多票股份在創辦人離任時轉為一股一票的條款稱為甚麼？`, `A clause converting multiple-vote shares to one vote when the founder leaves is…`,
      [[`搭尾條款`, `a coattail provision`], [`日落條款`, `a sunset provision`], [`毒丸`, `a poison pill`]], 1,
      `日落條款可以按時間或事件觸發。`, `It can be triggered by time or events.`],
    [`多倫多證券交易所的搭尾條款保障甚麼？`, `What does the TSX coattail requirement protect?`,
      [[`創辦人在收購中的控制權`, `The founders' control in a takeover bid`], [`債權人在收購後的還款`, `Creditors' repayment after a takeover`], [`受限制股份得到同等收購條件`, `Equal bid terms for restricted shares`]], 2,
      `避免少數股東被拒於收購溢價之外。`, `It stops minorities missing out on the premium.`],
    [`向機構投資者提供投票研究和建議的是誰？`, `Who sells voting research and recommendations to institutions?`,
      [[`投票顧問`, `Proxy advisors`], [`董事會`, `The board`], [`核數師`, `Auditors`]], 0,
      `例如 ISS 和 Glass Lewis。`, `Such as ISS and Glass Lewis.`],
    [`在相對多數制下，董事怎樣當選？`, `How are directors elected under plurality voting?`,
      [[`得票要超過一半才當選`, `Each needs more than half the votes`], [`得票最多者當選`, `The top vote-getters win the seats`], [`由董事會直接委任，不用投票`, `The board appoints them without a vote`]], 1,
      `多數票制則要得票過半數。`, `Majority voting needs over half.`]
  ],
  terms: [
    [`經濟權利`, `Economic rights`, `收取股息、分得剩餘資產等與價值相關的權利。`, `Rights tied to value, such as dividends and residual assets.`],
    [`投票權`, `Voting rights`, `選舉董事和批准重大交易的權利。`, `The right to elect directors and approve major deals.`],
    [`優先認購權`, `Pre-emptive rights`, `按比例優先認購新股的權利。`, `The right to buy new shares pro rata first.`],
    [`強制收購要約`, `Mandatory bid`, `持股超過某水平後須向所有股東提出的收購要約。`, `A bid for all shares required after crossing a holding threshold.`],
    [`黃金股`, `Golden share`, `政府保留、附有否決權的特別股份。`, `A special government share with veto powers.`],
    [`雙重股權結構`, `Dual-class structure`, `經濟權利相近、投票權不同的多類股份。`, `Share classes with similar economics but different votes.`],
    [`日落條款`, `Sunset provision`, `令多票股份在某時或某事件後轉為一股一票。`, `Converting multiple-vote shares to one vote after a time or event.`],
    [`搭尾條款`, `Coattail provision`, `確保受限制股份在收購中得到同等條件的條款。`, `A term giving restricted shares equal treatment in a bid.`],
    [`追蹤股`, `Tracking stock`, `回報跟隨公司某業務部門的股份。`, `A share whose returns follow one division.`],
    [`記錄日`, `Record date`, `決定哪些股東有權投票或收取股息的日子。`, `The date that fixes who may vote or receive a dividend.`],
    [`委託書通函`, `Proxy circular`, `會前寄給股東、列出議程和議案的文件。`, `The document sent before a meeting with the agenda and proposals.`],
    [`投票顧問`, `Proxy advisor`, `向機構投資者提供投票研究和建議的公司。`, `A firm selling voting research and advice to institutions.`],
    [`盡責管理`, `Stewardship`, `機構投資者負責任地投票和與公司溝通。`, `Institutions voting and engaging responsibly.`],
    [`傳遞投票`, `Pass-through voting`, `讓基金投資者自行選擇投票方式的安排。`, `Letting fund investors choose how their shares are voted.`],
    [`多數票制`, `Majority voting`, `董事得票要過半數才當選的制度。`, `Directors need over half the votes to win.`]
  ]
});
