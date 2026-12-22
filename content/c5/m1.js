/* Course 5 · Module 1 — Investors and Their Needs (original content) */
IF.addModule({
  id: 'c5m1',
  intro: [
    `投資行業的存在，是為了滿足投資者的需要。本單元介紹個人和機構投資者的特點、影響他們需要的因素，以及怎樣用投資政策說明書把這些需要寫成清晰的指引。`,
    `The investment industry exists to meet investors' needs. This module covers the characteristics of individual and institutional investors, the factors that shape their needs, and how an investment policy statement turns those needs into clear instructions.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`投資者的類型與特點`, `Types and characteristics of investors`],
      blocks: [
        ['p', `投資者大致分為個人投資者和機構投資者。兩者的目標、投資年期、資金規模和受到的規管都很不同。`,
              `Investors fall broadly into individuals and institutions. They differ in goals, time horizons, size and regulation.`],
        ['h3', `個人投資者`, `Individual investors`],
        ['p', `個人投資者為自己和家人的目標投資，例如退休、置業、子女教育或留給下一代。他們的需要隨人生階段改變：`, `Individuals invest for their own and their families' goals — retirement, a home, children's education, a legacy. Their needs change with life stages:`],
        ['tbl', {
          head: [[`人生階段`, `Life stage`], [`典型情況`, `Typical situation`], [`投資重點`, `Investment focus`]],
          rows: [
            [[`累積期`, `Accumulation`], [`事業起步、收入增長、可能有房貸和家庭開支`, `Early career, rising income, perhaps a mortgage and family costs`], [`年期長，可以承擔較多風險，着重增長`, `Long horizon; can take more risk; focus on growth`]],
            [[`鞏固期`, `Consolidation`], [`收入高峰、資產增加、開始規劃退休`, `Peak earnings, growing assets, planning for retirement`], [`平衡增長和保本`, `Balance growth with preserving capital`]],
            [[`支出期`, `Spending`], [`已退休，依靠儲蓄和退休金生活`, `Retired, living on savings and pensions`], [`穩定收入和保本，但仍要應付長壽和通脹`, `Steady income and capital preservation, while still covering longevity and inflation`]],
            [[`傳承期`, `Gifting`], [`資產超過自己所需`, `Assets exceed own needs`], [`遺產規劃、稅務和捐贈`, `Estate planning, taxes and giving`]]
          ]
        }],
        ['h3', `機構投資者`, `Institutional investors`],
        ['tbl', {
          head: [[`機構`, `Institution`], [`主要目標`, `Main objective`], [`年期與流動性`, `Horizon and liquidity`]],
          rows: [
            [[`界定福利退休計劃`, `Defined benefit pension plan`], [`支付承諾的退休金`, `Paying promised pensions`], [`年期很長，流動性需要視乎成員年齡`, `Very long; liquidity needs depend on members' ages`]],
            [[`捐贈基金和基金會`, `Endowments and foundations`], [`長期支持大學或慈善開支，同時保持購買力`, `Funding a university or charity forever while keeping purchasing power`], [`年期幾乎無限，每年支出一定比例`, `Near-perpetual, spending a set share each year`]],
            [[`人壽保險公司`, `Life insurers`], [`支付將來的保單賠償`, `Meeting future policy claims`], [`年期長，以債券配對負債`, `Long, with bonds matched to liabilities`]],
            [[`財產及意外保險公司`, `Property and casualty insurers`], [`應付難以預測的索償`, `Meeting hard-to-predict claims`], [`較短，流動性需要較高`, `Shorter, with higher liquidity needs`]],
            [[`銀行`, `Banks`], [`管理存款和貸款之間的利差和流動性`, `Managing the spread and liquidity between deposits and loans`], [`短，以流動性高的證券為主`, `Short, mainly liquid securities`]],
            [[`主權財富基金`, `Sovereign wealth funds`], [`為國家管理儲蓄或資源收入`, `Managing national savings or resource revenue`], [`通常很長`, `Usually very long`]]
          ]
        }],
        ['p', `退休計劃分為兩種：界定福利計劃（defined benefit, DB）承諾按薪金和年資支付退休金，投資風險由僱主承擔；界定供款計劃（defined contribution, DC）只訂明供款，退休時的金額取決於投資回報，風險由成員承擔。`,
              `Pension plans come in two forms. A defined benefit (DB) plan promises a pension based on salary and service, and the employer bears the investment risk; a defined contribution (DC) plan fixes only the contributions, so the retirement amount depends on investment returns and the member bears the risk.`],
        ['ca', `加拿大退休金計劃（CPP）的資產由加拿大退休金計劃投資局（CPP Investments）管理。加拿大的大型公共退休基金常被稱為「Maple 8」，以長年期和大量投資私人資產聞名。`,
              `Canada Pension Plan assets are managed by CPP Investments. Canada's large public pension funds, often called the "Maple 8", are known for long horizons and heavy investment in private assets.`],
        ['w', 'sort', {
          cats: [[`支付退休金`, `Paying pensions`], [`支持長期開支`, `Funding ongoing spending`], [`賠付保險索償`, `Paying insurance claims`], [`管理國家財富`, `Managing national wealth`]],
          items: [
            { t: [`為數以百萬計加拿大人管理退休金資產的投資機構`, `An investment body managing pension assets for millions of Canadians`], c: 0, x: [`這是退休金計劃的資產管理人。`, `It manages a pension plan's assets.`] },
            { t: [`為教師提供界定福利退休金的計劃`, `A plan paying defined benefit pensions to teachers`], c: 0, x: [`界定福利計劃承諾支付退休金。`, `A DB plan promises pensions.`] },
            { t: [`每年動用資產 4% 支持獎學金的大學基金`, `A university fund spending 4% a year on scholarships`], c: 1, x: [`這是捐贈基金。`, `This is an endowment.`] },
            { t: [`資助醫療研究的私人基金會`, `A private foundation funding medical research`], c: 1, x: [`基金會支持長期的慈善開支。`, `A foundation funds ongoing charitable spending.`] },
            { t: [`承保汽車和家居的保險公司`, `An insurer covering cars and homes`], c: 2, x: [`財產及意外保險公司要應付難以預測的索償。`, `A P&amp;C insurer must meet unpredictable claims.`] },
            { t: [`把石油收入儲起留給下一代的國家基金`, `A national fund saving oil revenue for future generations`], c: 3, x: [`這是主權財富基金。`, `This is a sovereign wealth fund.`] }
          ]
        }],
        ['key', `個人投資者的需要隨人生階段改變；機構投資者包括退休計劃、捐贈基金、保險公司、銀行和主權財富基金，各自的目標、年期和流動性需要不同。`,
                `Individuals' needs change with life stages; institutions include pension plans, endowments, insurers, banks and sovereign wealth funds, each with its own objectives, horizon and liquidity needs.`]
      ]
    },
    {
      id: 'l2',
      title: [`影響投資者需要的因素`, `Factors that affect investors' needs`],
      blocks: [
        ['p', `了解投資者的需要，要同時考慮目標和限制。目標包括回報和風險；限制則決定了可以怎樣達到目標。`,
              `Understanding an investor's needs means looking at objectives and constraints together. Objectives cover return and risk; constraints shape how the objectives can be met.`],
        ['h3', `回報目標與風險承受度`, `Return objectives and risk tolerance`],
        ['p', `回報目標要切合實際，並與可以承受的風險一致。風險承受度有兩個面向：承受風險的能力（ability）取決於年期、收入、資產和流動性需要等客觀因素；承受風險的意願（willingness）則是投資者的心理和態度。兩者不一致時，一般以較低者為準。`,
              `Return objectives must be realistic and consistent with the risk the investor can bear. Risk tolerance has two sides: ability to take risk depends on objective factors such as horizon, income, wealth and liquidity needs; willingness to take risk is the investor's psychology and attitude. When the two disagree, the lower usually prevails.`],
        ['w', 'riskprof', {}],
        ['h3', `限制`, `Constraints`],
        ['tbl', {
          head: [[`限制`, `Constraint`], [`例子`, `Examples`]],
          rows: [
            [[`投資年期`, `Time horizon`], [`五年後置業、二十年後退休；年期可以分為幾個階段`, `Buying a home in five years, retiring in twenty; horizons can have several stages`]],
            [[`流動性`, `Liquidity`], [`預期或突發的現金需要，例如學費、醫療開支和緊急儲備`, `Expected or sudden cash needs, such as tuition, medical bills and an emergency fund`]],
            [[`法律與規管`, `Legal and regulatory`], [`退休金和保險公司的投資限制；內幕人士的交易限制`, `Investment rules for pensions and insurers; trading limits for insiders`]],
            [[`稅務`, `Taxes`], [`不同帳戶和收入類別的稅務處理`, `Tax treatment of different accounts and types of income`]],
            [[`獨特情況`, `Unique circumstances`], [`道德或宗教考慮、ESG 偏好、持有大量單一公司股份`, `Ethical or religious preferences, ESG preferences, a concentrated holding in one company`]]
          ]
        }],
        ['ca', `加拿大的註冊帳戶對投資規劃很重要：註冊退休儲蓄計劃（RRSP）的供款可以扣稅，稅項遞延至提款時才繳交；免稅儲蓄帳戶（TFSA）的投資收益和提款都免稅；註冊教育儲蓄計劃（RESP）可以獲得政府的加拿大教育儲蓄補助金（CESG）；首次置業儲蓄帳戶（FHSA）則結合供款扣稅和用於首次置業時免稅提款的好處。`,
              `Registered accounts matter in Canadian planning: Registered Retirement Savings Plan (RRSP) contributions are tax-deductible and tax is deferred until withdrawal; a Tax-Free Savings Account (TFSA) shelters investment income and withdrawals from tax; a Registered Education Savings Plan (RESP) attracts the government's Canada Education Savings Grant (CESG); and a First Home Savings Account (FHSA) combines deductible contributions with tax-free withdrawals for a first home.`],
        ['key', `投資者的需要包括回報目標、風險承受度（能力和意願，以較低者為準），以及年期、流動性、法律規管、稅務和獨特情況等限制。`,
                `Investor needs comprise return objectives, risk tolerance (ability and willingness, with the lower prevailing) and constraints: horizon, liquidity, legal and regulatory, taxes and unique circumstances.`]
      ]
    },
    {
      id: 'l3',
      title: [`投資政策說明書`, `Investment policy statements`],
      blocks: [
        ['p', `投資政策說明書（investment policy statement, IPS）是投資者與顧問或資產管理人之間的書面文件，把投資者的目標、限制和投資方法寫清楚，作為日後決策的依據。`,
              `An investment policy statement (IPS) is a written document between an investor and an adviser or manager that sets out the investor's objectives, constraints and investment approach, as the basis for future decisions.`],
        ['tbl', {
          head: [[`IPS 的內容`, `What an IPS covers`], [`說明`, `Notes`]],
          rows: [
            [[`投資者的背景`, `Investor background`], [`財務狀況、收入、家庭和其他相關資料`, `Financial position, income, family and other relevant details`]],
            [[`目標`, `Objectives`], [`回報目標和風險承受度`, `Return objective and risk tolerance`]],
            [[`限制`, `Constraints`], [`年期、流動性、法律、稅務和獨特情況`, `Horizon, liquidity, legal, tax and unique circumstances`]],
            [[`策略性資產配置`, `Strategic asset allocation`], [`各資產類別的目標比重和容許範圍`, `Target weights and permitted ranges for each asset class`]],
            [[`再平衡政策`, `Rebalancing policy`], [`甚麼時候、怎樣把比重調回目標`, `When and how weights are brought back to target`]],
            [[`基準`, `Benchmarks`], [`評估表現所用的基準`, `Benchmarks used to judge performance`]],
            [[`責任和檢討`, `Responsibilities and review`], [`各方的角色，以及多久檢討一次`, `Each party's role and how often the IPS is reviewed`]]
          ]
        }],
        ['p', `IPS 的好處是令決策有紀律：市場大幅波動時，投資者和顧問可以回到事先同意的計劃，而不是憑情緒行事；它也有助顧問證明建議切合客戶的需要。IPS 要定期檢討，在客戶情況有重大改變（例如結婚、轉工、退休或繼承遺產）時更新。`,
              `An IPS brings discipline: when markets swing wildly, investor and adviser can return to the agreed plan instead of acting on emotion, and it helps the adviser show that recommendations suit the client. It should be reviewed regularly and updated when the client's circumstances change materially — marriage, a new job, retirement or an inheritance.`],
        ['ca', `在加拿大，註冊人須按國家文書 31-103 的規定認識你的客戶（KYC）和認識你的產品（KYP），並確保每項建議和交易都合適（suitability），把客戶的利益放在首位。這些要求在 2021 年的「以客戶為本改革」（Client Focused Reforms）後更加嚴格。`,
              `In Canada, registrants must know their client (KYC) and their products (KYP) under National Instrument 31-103 and ensure each recommendation and trade is suitable, putting the client's interest first. These requirements were strengthened by the Client Focused Reforms that took effect in 2021.`],
        ['p', `用下面的情境，試試為一位客戶整理 IPS 的重點。`, `Work through the scenario below to set out the key points of a client's IPS.`],
        ['w', 'steps', {
          scenario: [
            `陳太 58 歲，是一名護士，計劃 7 年後退休，屆時會有一份界定福利退休金，足以應付大部分基本開支。她有 40 萬元投資，明年需要 3 萬元支付女兒的婚禮開支。2020 年市場急跌時，她非常焦慮，曾經想全部賣出。`,
            `Mrs Chan, 58, is a nurse planning to retire in 7 years, when a defined benefit pension will cover most of her basic expenses. She has $400,000 invested and needs $30,000 next year for her daughter's wedding. When markets plunged in 2020 she was very anxious and nearly sold everything.`
          ],
          steps: [
            { title: [`承受風險的能力`, `Ability to take risk`], q: [`以下哪一項最準確描述她承受風險的能力？`, `Which best describes her ability to take risk?`], opts: [
              { t: [`中等：年期 7 年以上，而且退休金應付大部分基本開支`, `Moderate: a horizon of 7 years and more, with a pension covering most basic needs`], ok: true, fb: [`合適。退休金是穩定的收入來源，加上年期不算短，她有一定能力承擔波動。`, `Good. The pension is a stable income source and the horizon is not short, so she can bear some volatility.`] },
              { t: [`很低：她快將退休`, `Very low: she is close to retiring`], ok: false, fb: [`退休後的年期仍可能長達二三十年，而且有退休金支持，能力不算很低。`, `Retirement may still last 20 or 30 years, and the pension supports her, so ability is not very low.`] },
              { t: [`很高：她有 40 萬元資產`, `Very high: she has $400,000`], ok: false, fb: [`資產金額只是其中一個因素；年期和收入需要同樣重要。`, `Asset size is only one factor; horizon and income needs matter as much.`] }
            ] },
            { title: [`承受風險的意願`, `Willingness to take risk`], q: [`她在 2020 年的反應說明了甚麼？`, `What does her reaction in 2020 suggest?`], opts: [
              { t: [`意願很高`, `High willingness`], ok: false, fb: [`在下跌時想全部賣出，反映對虧損非常敏感。`, `Wanting to sell everything in a fall shows strong sensitivity to losses.`] },
              { t: [`意願較低，整體風險承受度應以較低者為準`, `Low willingness, so overall risk tolerance should follow the lower`], ok: true, fb: [`合適。顧問應以較低的意願為準，並透過溝通和教育，避免她在低位恐慌賣出。`, `Good. Go with her lower willingness, and use communication and education to keep her from panic-selling at the bottom.`] },
              { t: [`意願與投資無關`, `Willingness is irrelevant`], ok: false, fb: [`投資者能否堅持計劃，很大程度取決於意願。`, `Whether an investor sticks with a plan depends heavily on willingness.`] }
            ] },
            { title: [`流動性`, `Liquidity`], q: [`明年的 3 萬元婚禮開支應該怎樣處理？`, `How should next year's $30,000 wedding cost be handled?`], opts: [
              { t: [`全部投資在股票，到時再賣`, `Invest it all in shares and sell when needed`], ok: false, fb: [`一年內要用的錢不應承擔股市波動，否則可能被迫在低位賣出。`, `Money needed within a year shouldn't ride the stock market, or she may be forced to sell low.`] },
              { t: [`忽略不計，因為金額不大`, `Ignore it, since it is small`], ok: false, fb: [`3 萬元佔組合 7.5%，是需要預留的流動性。`, `$30,000 is 7.5% of the portfolio, a liquidity need to set aside.`] },
              { t: [`預留在現金或短期存款，列為 IPS 的流動性限制`, `Set it aside in cash or short-term deposits and record it as a liquidity constraint`], ok: true, fb: [`合適。已知的短期開支應該預先撥備。`, `Good. Known short-term needs should be provided for in advance.`] }
            ] },
            { title: [`資產配置`, `Asset allocation`], q: [`以下哪一個策略性資產配置最切合她的情況？`, `Which strategic asset allocation best fits her situation?`], opts: [
              { t: [`約 40% 股票、50% 債券、10% 現金，並設定再平衡範圍`, `About 40% shares, 50% bonds and 10% cash, with rebalancing ranges`], ok: true, fb: [`合適。既保留增長潛力，又照顧到較低的意願和短期現金需要。`, `Good. It keeps some growth while respecting her lower willingness and near-term cash need.`] },
              { t: [`90% 股票，追求最高回報`, `90% shares to maximise returns`], ok: false, fb: [`超出了她的風險意願，市況差時她很可能放棄計劃。`, `This exceeds her willingness, and she would likely abandon the plan in a downturn.`] },
              { t: [`100% 現金，完全避免波動`, `100% cash to avoid all volatility`], ok: false, fb: [`退休可能持續數十年，全部持有現金會被通脹蠶食。`, `Retirement may last decades, and all cash would be eroded by inflation.`] }
            ] }
          ],
          end: [
            `總結：陳太的 IPS 應寫明中等的回報目標、以較低的意願為準的風險承受度、明年 3 萬元的流動性需要，以及約 40/50/10 的策略性配置和再平衡範圍，並在退休前後重新檢討。（示例，並非投資建議。）`,
            `In summary, Mrs Chan's IPS should state a moderate return objective, risk tolerance set by her lower willingness, a $30,000 liquidity need next year, a strategic mix of about 40/50/10 with rebalancing ranges, and a review around retirement. (An example, not investment advice.)`
          ]
        }],
        ['key', `IPS 把投資者的目標、限制、資產配置、再平衡、基準和責任寫成文件，令決策有紀律，並要定期和在情況改變時檢討。`,
                `An IPS documents objectives, constraints, asset allocation, rebalancing, benchmarks and responsibilities, bringing discipline to decisions; it is reviewed regularly and when circumstances change.`]
      ]
    }
  ],
  quiz: [
    [`以下哪一類投資者通常年期最長？`, `Which investor usually has the longest horizon?`,
      [[`捐贈基金`, `An endowment`], [`財產及意外保險公司`, `A property and casualty insurer`], [`銀行的流動資產組合`, `A bank's liquidity portfolio`]], 0,
      `捐贈基金的目標是永續支持開支，年期幾乎無限。`, `An endowment aims to fund spending forever, so its horizon is nearly unlimited.`],
    [`在界定供款退休計劃中，投資風險由誰承擔？`, `In a defined contribution plan, who bears the investment risk?`,
      [[`僱主`, `The employer`], [`成員`, `The member`], [`政府`, `The government`]], 1,
      `退休金額取決於投資回報，所以風險由成員承擔。`, `The pension depends on returns, so the member bears the risk.`],
    [`投資者承受風險的能力高，但意願低，整體風險承受度應該？`, `An investor has high ability but low willingness to take risk. Overall tolerance should be…`,
      [[`高`, `high`], [`取兩者的平均`, `the average of the two`], [`以較低的意願為準`, `set by the lower willingness`]], 2,
      `兩者不一致時，一般以較低者為準，並加強溝通。`, `When they disagree, the lower usually prevails, with more communication.`],
    [`以下哪一項屬於流動性限制？`, `Which is a liquidity constraint?`,
      [[`一年後需要支付子女的學費`, `Paying a child's tuition in a year`], [`不投資煙草公司`, `Not investing in tobacco companies`], [`退休金計劃的投資規例`, `Pension investment regulations`]], 0,
      `預期的現金需要屬流動性限制。`, `An expected cash need is a liquidity constraint.`],
    [`在 TFSA 內賺取的投資收益，稅務上怎樣處理？`, `How is investment income earned inside a TFSA taxed?`,
      [[`每年繳稅`, `Taxed every year`], [`免稅`, `Tax-free`], [`提款時才繳稅`, `Taxed on withdrawal`]], 1,
      `TFSA 的收益和提款都免稅；提款時才繳稅的是 RRSP。`, `TFSA income and withdrawals are tax-free; tax on withdrawal applies to RRSPs.`],
    [`以下哪一項通常不會寫在 IPS 內？`, `Which usually does not belong in an IPS?`,
      [[`策略性資產配置`, `Strategic asset allocation`], [`再平衡政策`, `Rebalancing policy`], [`下星期要買入的具體股票`, `The specific shares to buy next week`]], 2,
      `IPS 是長期的政策框架，不是短期的交易指示。`, `An IPS is a long-term policy framework, not a short-term trade list.`],
    [`IPS 甚麼時候應該更新？`, `When should an IPS be updated?`,
      [[`客戶情況有重大改變時，並定期檢討`, `When circumstances change materially, and at regular reviews`], [`每次股票市場下跌超過 5% 時`, `Every time the stock market falls by more than 5%`], [`一經簽署，就永遠不用再更新`, `Never — once signed, it stays fixed for good`]], 0,
      `IPS 要反映客戶最新的情況，但不應因短期市況而改變。`, `An IPS should reflect the client's current situation but not change with short-term markets.`],
    [`加拿大註冊人確保建議合適的責任，在哪一份文書中規定？`, `Which instrument sets Canadian registrants' suitability obligations?`,
      [[`國家文書 81-102`, `National Instrument 81-102`], [`國家文書 31-103`, `National Instrument 31-103`], [`《銀行法》`, `The Bank Act`]], 1,
      `國家文書 31-103 規定了 KYC、KYP 和合適性等責任。`, `NI 31-103 sets the KYC, KYP and suitability obligations.`]
  ],
  terms: [
    [`個人投資者`, `Individual investor`, `為自己和家人投資的人。`, `A person investing for themselves and their family.`],
    [`機構投資者`, `Institutional investor`, `代表他人投資的組織，例如退休基金和保險公司。`, `An organisation investing on others' behalf, such as a pension fund or insurer.`],
    [`界定福利計劃`, `Defined benefit plan`, `承諾按薪金和年資支付退休金的計劃。`, `A pension plan promising benefits based on salary and service.`],
    [`界定供款計劃`, `Defined contribution plan`, `只訂明供款、退休金額取決於回報的計劃。`, `A plan fixing contributions, with benefits depending on returns.`],
    [`捐贈基金`, `Endowment`, `長期支持大學或慈善機構開支的基金。`, `A fund supporting a university's or charity's spending over the long term.`],
    [`主權財富基金`, `Sovereign wealth fund`, `由國家擁有和管理的投資基金。`, `An investment fund owned and run by a state.`],
    [`承受風險的能力`, `Ability to take risk`, `由客觀財務狀況決定的可承受風險。`, `How much risk an investor can bear, based on objective circumstances.`],
    [`承受風險的意願`, `Willingness to take risk`, `投資者在心理上願意承擔的風險。`, `How much risk an investor is psychologically prepared to take.`],
    [`投資限制`, `Investment constraints`, `年期、流動性、法律、稅務和獨特情況等限制。`, `Limits such as horizon, liquidity, legal, tax and unique circumstances.`],
    [`註冊退休儲蓄計劃`, `RRSP`, `供款可扣稅、提款時才繳稅的加拿大退休帳戶。`, `A Canadian retirement account with deductible contributions, taxed on withdrawal.`],
    [`免稅儲蓄帳戶`, `TFSA`, `收益和提款都免稅的加拿大帳戶。`, `A Canadian account where income and withdrawals are tax-free.`],
    [`投資政策說明書`, `Investment policy statement (IPS)`, `列明投資者目標、限制和投資方法的書面文件。`, `A written document setting out objectives, constraints and approach.`],
    [`策略性資產配置`, `Strategic asset allocation`, `長期目標的資產類別比重。`, `Long-term target weights for asset classes.`],
    [`認識你的客戶`, `Know your client (KYC)`, `收集和更新客戶資料以作合適建議的責任。`, `The duty to gather and update client information for suitable advice.`],
    [`合適性`, `Suitability`, `確保建議和交易切合客戶情況的責任。`, `The duty to ensure recommendations and trades fit the client.`]
  ]
});
