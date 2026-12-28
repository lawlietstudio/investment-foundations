/* CFA Level III · Performance Measurement · LM2 — Investment Manager Selection (original content) */
IF.addModule({
  id: 'l3pm2',
  intro: [
    `選擇經理容易被近期表現牽着走。本單元建立一套由範圍、量化、質性到營運盡職審查的流程，說明兩類錯誤的代價，並比較投資工具、合約和業績費。`,
    `Manager selection is easily led by recent performance. This module sets out a process from universe through quantitative and qualitative work to operational due diligence, explains the cost of two kinds of error, and compares vehicles, contracts and performance fees.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`流程和兩類錯誤`, `The process and two kinds of error`],
      blocks: [
        ['ol', [`<b>訂定範圍</b>：按投資政策找出合適和可行的經理。`, `<b>量化分析</b>：風格分析、升跌市捕獲率、回撤。`, `<b>投資盡職審查</b>：理念、過程、人員、組合建構。`, `<b>營運盡職審查</b>：公司、工具、條款、監察。`], [`<b>Define the universe</b> of feasible managers from the policy.`, `<b>Quantitative analysis</b>: style, capture, drawdown.`, `<b>Investment due diligence</b>: philosophy, process, people, portfolio.`, `<b>Operational due diligence</b>: firm, vehicle, terms, monitoring.`]],
        ['tbl', { head: [[``, ``], [`經理沒有能力`, `Manager has no skill`], [`經理有能力`, `Manager has skill`]], rows: [
          [[`聘用或保留`, `Hire or keep`], [`<b>第一類錯誤</b>`, `<b>Type I error</b>`], [`正確`, `Correct`]],
          [[`不聘用或解僱`, `Reject or fire`], [`正確`, `Correct`], [`<b>第二類錯誤</b>`, `<b>Type II error</b>`]]] }],
        ['p', `決策者較重視第一類錯誤，因為它是<b>作為</b>的錯誤、容易量度、要向人解釋；第二類是<b>不作為</b>的錯誤，往往沒有人追究。但如果市場較有效率、好壞經理差距小，兩類錯誤的代價都較低。`, `Decision-makers fear Type I more, as it is an error of <b>commission</b>, easy to measure and must be explained; Type II is an error of <b>omission</b> that often goes unnoticed. In efficient markets where good and bad managers differ little, both cost less.`],
        ['ex', `例子：過早解僱`, `Example: firing too soon`, `基金會解僱三年落後 2% 的價值型經理，改聘三年領先 3% 的增長型經理。其後三年風格逆轉，舊經理領先 2.5%，新經理落後 1.5%，首年連轉換成本 0.6%，代價約 4.6%。應先問：落後是風格問題還是能力問題？理念有否改變？`, `A foundation fires a value manager who lagged by 2% a year for three years and hires a growth manager who led by 3%. Styles reverse: the old manager then leads by 2.5% a year and the new one lags by 1.5%, plus 0.6% in switching costs: about 4.6% in the first year. Ask first whether the lag was style or skill, and whether the philosophy had changed.`],
        ['p', `<b>回報為本風格分析（RBSA）</b>：以迴歸找出風格；容易、毋須持倉，但不準確、不反映現況。<b>持倉為本（HBSA）</b>：準確、反映某一刻；需要透明度，並可能受粉飾櫥窗影響。`, `<b>Returns-based style analysis (RBSA)</b> infers style by regression: easy and needs no holdings, but imprecise and backward-looking. <b>Holdings-based (HBSA)</b> is accurate at a point in time but needs transparency and can be fooled by window dressing.`],
        ['key', `第一類：請了差的。第二類：錯過或解僱好的。不要單憑近期回報作決定。`, `Type I: hired a bad one. Type II: missed or fired a good one. Don't decide on recent returns alone.`]
      ]
    },
    {
      id: 'l2',
      title: [`理念、過程、人員和營運`, `Philosophy, process, people and operations`],
      blocks: [
        ['p', `<b>投資理念</b>：市場哪裏無效率？<b>被動策略</b>賺取風險溢價，<b>主動策略</b>利用行為或結構性無效率。要問：無效率為何存在、會否持續、容量多大、怎樣重複利用？`, `<b>Philosophy</b>: where is the market inefficient? <b>Passive</b> strategies earn risk premiums; <b>active</b> ones exploit behavioural or structural inefficiency. Ask why the inefficiency exists, whether it will last, its capacity, and how it can be exploited repeatedly.`],
        ['ul', [`<b>過程</b>四步：形成訊號（獨特、及時、解讀不同）→ 落實 → 建構組合 → 監察。`, `<b>人員</b>：經驗、關鍵人員依賴、流失率、薪酬與客戶一致。`, `<b>組合建構</b>：倉位大小與信心相符、流動性、沽出紀律。`, `<b>營運</b>：交易和結算、獨立託管和估值、合規、業務可持續性、客戶集中度、經理自己有沒有投資。`], [`<b>Process</b> in four steps: signal (unique, timely, interpreted differently), capture, portfolio construction, monitoring.`, `<b>People</b>: experience, dependence on key persons, turnover, pay aligned with clients.`, `<b>Portfolio</b>: sizes in line with conviction, liquidity, sell discipline.`, `<b>Operations</b>: trading and settlement, independent custody and valuation, compliance, viability, client concentration, and the manager's own money in the fund.`]],
        ['h3', `團隊的行為偏差`, `Biases in teams`],
        ['p', `<b>群體思維</b>、<b>過度自信</b>、<b>確認偏差</b>、<b>沉沒成本</b>。對策：成員背景多元、會前先獨立寫下意見、指定反方角色、記錄決策理由並檢討、事先訂明沽出條件、按過程而非單憑結果評核。`, `Watch for <b>groupthink</b>, <b>overconfidence</b>, <b>confirmation bias</b> and <b>sunk cost</b>. Remedies: diverse members, writing views independently before meetings, a devil's advocate, recording and reviewing reasons, preset sell rules, and judging process, not just results.`],
        ['ex', `例子：營運紅旗`, `Example: operational red flags`, `一隻對沖基金八年每月回報幾乎不變。審查發現：核數師只有三名員工；基金自行保管資產和計算淨值；創辦人是唯一決策者；拒絕交代策略細節。任何一項都值得追問，加起來就不應投資，無論回報多好。`, `A hedge fund's monthly return has hardly varied in eight years. Review finds an auditor with three staff, the fund holding its own assets and striking its own NAV, a founder who alone decides, and refusal to explain the strategy. Any one deserves questions; together they rule it out, however good the returns.`],
        ['key', `好的理念要說得出「為何有利可圖、為何會持續」。獨立託管和估值不可妥協。`, `A sound philosophy explains why the opportunity exists and will last. Independent custody and valuation are non-negotiable.`]
      ]
    },
    {
      id: 'l3',
      title: [`工具、合約和業績費`, `Vehicles, contracts and performance fees`],
      blocks: [
        ['tbl', { head: [[``, ``], [`集合工具`, `Pooled vehicle`], [`獨立戶口`, `Separate account`]], rows: [
          [[`優點`, `Pros`], [`門檻低、費用低、易於營運`, `Low minimum, cheap, simple to run`], [`擁有證券、可客製化、稅務效率、透明度高`, `Own the securities; customised, tax-efficient, transparent`]],
          [[`缺點`, `Cons`], [`受其他投資者買賣影響、不能客製、稅務被動`, `Others' flows affect you, no tailoring, passive on tax`], [`成本較高、追蹤差異、營運和監察工作多`, `Dearer, tracking differences, more oversight`]]] }],
        ['p', `<b>流動性條款</b>：開放式基金和 ETF 最佳，對沖基金有鎖定期和贖回限制，私募基金最差。鎖定期可讓經理投資非流動資產，但限制投資者離開。<b>有限合夥</b>、有限責任公司等形式決定責任和權利。`, `<b>Liquidity terms</b> are best in open-ended funds and ETFs, tighter in hedge funds with lock-ups and gates, and worst in private equity. Lock-ups let managers hold illiquid assets but stop investors leaving. The legal form (<b>limited partnership</b>, limited liability company) sets rights and duties.`],
        ['h3', `費用`, `Fees`],
        ['p', `<b>按資產收費</b>獎勵增加規模。<b>業績費</b>有三種基本形式：(1) <b>對稱式</b>，完全承受升跌；(2) <b>花紅式</b>，有基本費用，只分享升幅；(3) <b>花紅式並設上限</b>。花紅式讓經理有隱含認購期權，可能鼓勵冒險；對稱式最能使利益一致；上限可減少濫用但亦減弱誘因。高水位和門檻率保護投資者。`, `<b>Asset-based fees</b> reward growth in size. <b>Performance fees</b> come in three basic forms: (1) <b>symmetric</b>, fully exposed to up and down; (2) <b>bonus</b>, a base fee plus a share of upside only; (3) <b>bonus with a cap</b>. A bonus gives the manager an implicit call option that may encourage risk; symmetric fees align best; a cap limits abuse but dulls incentive. High-water marks and hurdles protect investors.`],
        ['ex', `例子：計算業績費`, `Example: working out the fee`, `基本費用 0.25%，分享扣除基本費用後主動回報的 20%，上限 0.75%。主動回報 2%：0.25 + 0.2 × 1.75 = 0.60%。主動回報 4%：0.25 + 0.2 × 3.75 = 1.00%，按上限收 0.75%。主動回報 −1%：仍收基本費 0.25%。`, `The base fee is 0.25%, sharing is 20% of active return above the base, and the cap 0.75%. Active return of 2%: 0.25 + 0.2 × 1.75 = 0.60%. At 4%: 0.25 + 0.2 × 3.75 = 1.00%, capped at 0.75%. At −1%: still 0.25%.`],
        ['w', 'perffee', {}],
        ['w', 'essay', { s: [`退休計劃委員會考慮以經理 N 取代經理 M。M：深度價值策略，過去三年每年落後基準 1.8%，十年領先 0.9%，團隊和過程沒有改變。N：過去三年每年領先 4.1%，成立四年，創辦人獨自決策，資產一年間由 2 億增至 25 億元，投資小型股。N 收取基本費用 0.5%，另加主動回報超出基本費用部分的 20%，沒有上限和高水位。`, `A pension committee considers replacing manager M with manager N. M runs deep value, has lagged its benchmark by 1.8% a year for three years but led by 0.9% over ten, with team and process unchanged. N has led by 4.1% a year for three years, is four years old, its founder decides alone, assets have grown from $200 million to $2.5 billion in a year, and it buys small caps. N charges 0.5% plus 20% of active return above the base, with no cap or high-water mark.`], qs: [
          { q: [`如果 M 確有能力而被解僱，屬哪類錯誤？委員會可能受哪種偏差影響？`, `If M is skilled and is fired, which error is this, and which bias may be at work?`], a: [[`第二類錯誤：解僱有能力的經理。`, `A Type II error: firing a skilled manager.`, 2], [`近因／代表性偏差：過分看重最近三年。`, `Recency, or representativeness: too much weight on three years.`, 1]] },
          { q: [`指出聘用 N 的兩項主要關注。`, `Identify two main concerns about hiring N.`], a: [[`容量：資產急增，小型股策略流動性有限，過往回報可能無法重現。`, `Capacity: assets have surged and small caps have limited liquidity, so past returns may not be repeatable.`, 2], [`關鍵人員風險和短紀錄：創辦人獨自決策，只有四年紀錄。`, `Key-person risk and a short record: one decision-maker and only four years.`, 2]] },
          { q: [`計算主動回報 4.1% 時 N 的費用，並提出一項改善收費的建議。`, `Calculate N's fee at an active return of 4.1% and suggest one improvement to the schedule.`], a: [[`0.5 + 0.2 × 3.6 = 1.22%。`, `0.5 + 0.2 × 3.6 = 1.22%.`, 2], [`加入高水位（或較低的基本費用、對稱式分成、上限），以免重複收費並減低冒險誘因。`, `Add a high-water mark (or a lower base, symmetric sharing or a cap) to avoid paying twice and curb risk taking.`, 1]] }] }],
        ['key', `花紅式像認購期權，鼓勵加大波幅。先看容量、關鍵人員和費用，再看回報。`, `A bonus fee is like a call and rewards volatility. Look at capacity, key people and fees before returns.`]
      ]
    }
  ],
  quiz: [
    [`聘用沒有能力的經理，屬於：`, `Hiring a manager without skill is:`, [[`第一類錯誤`, `A Type I error`], [`第二類錯誤`, `A Type II error`], [`正確決定`, `A correct decision`]], 0, `錯誤地否定「沒有能力」的假設。`, `It wrongly rejects the null of no skill.`],
    [`哪種風格分析可被期末粉飾櫥窗誤導？`, `Which style analysis can be misled by window dressing?`, [[`回報為本`, `Returns-based`], [`持倉為本`, `Holdings-based`], [`兩者皆不會`, `Neither of them`]], 1, `只看某一刻的持倉。`, `It sees holdings at one moment.`],
    [`基本費 0.3%，分成 15%（扣除基本費後），沒有上限。主動回報 2.3%，費用是？`, `Base 0.3%, sharing 15% above the base, no cap. Active return 2.3%. The fee is:`, [[`0.35%`, `0.35%`], [`0.65%`, `0.65%`], [`0.60%`, `0.60%`]], 2, `0.3 + 0.15 × 2.0。`, `0.3 + 0.15 × 2.0.`],
    [`哪種業績費最能令經理與客戶利益一致？`, `Which performance fee best aligns manager and client?`, [[`對稱式`, `Symmetric`], [`花紅式`, `Bonus`], [`花紅式並設上限`, `Capped bonus`]], 0, `經理同時承受升跌。`, `The manager shares up and down.`],
    [`減少委員會群體思維的最佳方法是？`, `Which best reduces groupthink in a committee?`, [[`由主席先表達意見`, `Have the chair speak first`], [`會前各自獨立寫下意見`, `Write views down independently first`], [`只邀請背景相同的成員`, `Invite members with one background`]], 1, `避免跟從權威。`, `It avoids following authority.`],
    [`需要排除某些股票並管理稅務的大型客戶，較適合：`, `A large client who must exclude some stocks and manage tax is better served by:`, [[`開放式基金`, `An open-ended fund`], [`ETF`, `An ETF`], [`獨立管理戶口`, `A separate account`]], 2, `可以客製化。`, `It can be customised.`]
  ],
  terms: [
    [`第一類錯誤`, `Type I error`, `聘用或保留沒有能力的經理。`, `Hiring or keeping an unskilled manager.`],
    [`第二類錯誤`, `Type II error`, `沒有聘用或解僱有能力的經理。`, `Rejecting or firing a skilled manager.`],
    [`回報為本風格分析`, `Returns-based style analysis (RBSA)`, `以回報迴歸推斷投資風格。`, `Inferring style by regressing returns on indexes.`],
    [`營運盡職審查`, `Operational due diligence`, `審查公司的運作、控制和業務。`, `Review of a firm's operations, controls and business.`],
    [`業績費`, `Performance-based fee`, `按表現計算的管理費。`, `A fee that depends on results.`]
  ]
});
