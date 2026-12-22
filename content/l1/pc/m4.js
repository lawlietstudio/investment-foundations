/* CFA Level I · Portfolio Construction · LM4 — Basics of Portfolio Planning and Construction (original content) */
IF.addModule({
  id: 'pc4',
  intro: [
    `投資政策書是組合規劃的核心。本單元說明為甚麼需要書面的投資政策書和它的組成部分，怎樣訂立回報和風險目標，區分承受風險的能力和意願，並分析流動性、投資期、法律和監管、稅務及特殊情況等限制；然後介紹資產類別的劃分、策略性資產配置和組合建構的原則，以及怎樣把環境、社會和管治（ESG）因素納入組合。`,
    `The investment policy statement is the core of portfolio planning. This module explains why a written IPS is needed and what it contains, how return and risk objectives are set, the difference between the ability and the willingness to take risk, and the constraints of liquidity, time horizon, legal and regulatory factors, taxes and unique circumstances. It then covers how asset classes are specified, strategic asset allocation and the principles of portfolio construction, and how environmental, social and governance (ESG) factors can be built into a portfolio.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`投資政策書與回報和風險目標`, `The IPS and return and risk objectives`],
      blocks: [
        ['p', `書面的投資政策書（IPS）令客戶和顧問對目標和限制有一致的理解，是日後每一個投資決定的依據，也是評估表現的標準。即使負責的顧問或投資經理更換，投資政策書亦能保持管理的連貫性。客戶的情況會改變，所以投資政策書要定期檢討，在客戶情況有重大變化時亦要更新。`,
              `A written investment policy statement (IPS) gives client and adviser a shared understanding of objectives and constraints, guides every later investment decision and sets the standard for judging performance. It keeps management consistent even if the adviser or manager changes. Clients' circumstances change, so the IPS is reviewed regularly and updated whenever the client's situation changes materially.`],
        ['ul', [`<b>簡介</b>：描述客戶的背景和情況。`,
                `<b>目的</b>：說明訂立投資政策書的目的。`,
                `<b>職責</b>：列明客戶、託管人和投資經理各自的責任。`,
                `<b>程序</b>：更新投資政策書和處理特別情況的步驟。`,
                `<b>投資目標</b>：回報和風險目標。`,
                `<b>投資限制</b>：流動性、投資期、法律和監管、稅務和特殊情況。`,
                `<b>投資指引</b>：例如可否使用槓桿和衍生工具、不得投資的資產。`,
                `<b>評估和檢討</b>：表現基準、匯報和檢討的安排。`,
                `<b>附錄</b>：常包括策略性資產配置和再平衡政策。`],
               [`<b>Introduction</b>: describes the client and their situation.`,
                `<b>Statement of purpose</b>: why the IPS is written.`,
                `<b>Duties and responsibilities</b>: of the client, the custodian and the investment managers.`,
                `<b>Procedures</b>: steps for updating the IPS and handling unusual situations.`,
                `<b>Investment objectives</b>: return and risk objectives.`,
                `<b>Investment constraints</b>: liquidity, time horizon, legal and regulatory factors, taxes and unique circumstances.`,
                `<b>Investment guidelines</b>: for example, whether leverage and derivatives may be used, and which assets are excluded.`,
                `<b>Evaluation and review</b>: benchmarks and arrangements for reporting and review.`,
                `<b>Appendices</b>: often the strategic asset allocation and the rebalancing policy.`]],
        ['h3', `回報目標和風險目標`, `Return and risk objectives`],
        ['p', `回報目標可以是絕對的（例如每年 6%），也可以是相對的（例如跑贏基準 1 個百分點）；要說明是名義還是實質回報、稅前還是稅後。風險目標同樣可以是絕對的（例如標準差不高於 12%，或一年內虧損超過 10% 的機會低於 5%），也可以是相對的（例如相對基準的追蹤誤差不高於 2%）。兩者必須互相配合：要求高回報卻只願承擔很低風險，目標就不切實際。`,
              `A return objective can be absolute (say 6% a year) or relative (say 1 percentage point above a benchmark), and should state whether it is nominal or real, before or after tax. A risk objective can likewise be absolute (a standard deviation no higher than 12%, or less than a 5% chance of losing more than 10% in a year) or relative (tracking error against a benchmark no higher than 2%). The two must fit together: demanding a high return while accepting only very low risk is unrealistic.`],
        ['p', `客戶的風險承受程度包括兩方面。<b>承受風險的能力</b>是客觀的：投資期越長、財富相對需要越充裕、收入越穩定、短期動用資金的需要越少，能力越高。<b>承受風險的意願</b>是主觀的心理因素，反映在客戶的態度和過往行為上。兩者不一致時：如果意願高於能力，應以能力為上限；如果能力高於意願，顧問應該解釋和討論，但一般仍以較低的意願為準。`,
              `A client's risk tolerance has two sides. The <b>ability to take risk</b> is objective: the longer the horizon, the more wealth relative to needs, the more stable the income and the less need for cash soon, the greater the ability. The <b>willingness to take risk</b> is subjective and psychological, shown in the client's attitudes and past behaviour. When the two disagree: if willingness exceeds ability, ability sets the limit; if ability exceeds willingness, the adviser should explain and discuss, but generally the lower willingness still governs.`],
        ['ex', `例子：能力高、意願低`, `Example: high ability, low willingness`,
              `一位 35 歲的軟件工程師收入穩定、儲蓄遠多於未來幾年的需要，距離退休還有約 30 年，承受風險的能力很高。但他在 2020 年初市場急跌時把所有股票賣掉，而且表示看到虧損會失眠，承受風險的意願偏低。顧問應該向他解釋長期投資的取捨，但投資政策書的風險水平不宜高於他真正能接受的程度，否則他可能在下一次下跌時再次賣在低位。`,
              `A 35-year-old software engineer has a stable income, savings well above the next few years' needs and about 30 years until retirement, so his ability to take risk is high. But he sold all his shares in the sharp market fall of early 2020 and says losses keep him awake at night, so his willingness is low. The adviser should explain the trade-offs of long-term investing, but the IPS risk level should not exceed what he can really live with, or he may sell at the bottom again in the next fall.`],
        ['w', 'riskprof', {}],
        ['ca', `加拿大的「以客戶為本改革」（Client Focused Reforms）自 2021 年底起要求註冊公司收集客戶的「認識你的客戶」（KYC）資料，包括風險取向，並同時考慮客戶的風險承受意願和風險承受能力；作出適合性判斷時，必須把客戶的利益放在首位。`,
               `Canada's Client Focused Reforms, in force since late 2021, require registered firms to collect know-your-client (KYC) information including the client's risk profile, which must consider both the client's willingness to accept risk and their capacity to absorb losses; suitability decisions must put the client's interest first.`],
        ['key', `投資政策書令客戶和顧問對目標和限制有共識，指引投資決定並作為評估標準，要定期檢討。回報和風險目標可以是絕對或相對的，而且要互相配合。風險承受程度包括客觀的能力和主觀的意願；兩者不一致時，一般以較低者為準。`,
                `The IPS gives client and adviser a shared view of objectives and constraints, guides decisions and sets the standard for evaluation, and is reviewed regularly. Return and risk objectives can be absolute or relative and must be consistent. Risk tolerance combines objective ability and subjective willingness; when they differ, the lower generally governs.`]
      ]
    },
    {
      id: 'l2',
      title: [`投資限制`, `Investment constraints`],
      blocks: [
        ['ul', [`<b>流動性</b>：預期和未預期的現金需要，例如置業首期、學費或緊急開支。流動性需要越高，越不適合持有房地產、私募股權等難以出售的資產。`,
                `<b>投資期</b>：投資期越長，越能承受短期波動和持有流動性較低的資產。投資期可以分為多個階段，例如退休前的累積期和退休後的提取期。`,
                `<b>法律和監管</b>：退休金計劃和保險公司的投資受法規限制；公司內部人士買賣自己公司的股票亦受規管。`,
                `<b>稅務</b>：不同帳戶和收入類別的稅率不同，影響資產應放在哪類帳戶；退休基金、捐贈基金等免稅機構則較少受稅務影響。`,
                `<b>特殊情況</b>：例如出於道德或宗教理由不投資某些行業、持有大量僱主股票、需要照顧家人，或有 ESG 方面的偏好。`],
               [`<b>Liquidity</b>: expected and unexpected cash needs, such as a home down payment, tuition or emergencies. The greater the need, the less suitable hard-to-sell assets such as real estate and private equity are.`,
                `<b>Time horizon</b>: the longer the horizon, the more the investor can ride out short-term swings and hold less liquid assets. A horizon can have several stages, such as saving before retirement and drawing down after it.`,
                `<b>Legal and regulatory factors</b>: pension plans and insurers face rules on what they may invest in; trading by company insiders in their own company's shares is also regulated.`,
                `<b>Taxes</b>: tax rates differ across accounts and types of income, which affects which assets go in which account; tax-exempt institutions such as pension funds and endowments are less affected.`,
                `<b>Unique circumstances</b>: for example, avoiding certain industries for ethical or religious reasons, holding a large block of an employer's shares, supporting a family member, or ESG preferences.`]],
        ['tbl', {
          head: [[`項目`, `Item`], [`客戶甲的投資政策書（摘要）`, `Client A's IPS (summary)`]],
          rows: [
            [[`回報目標`, `Return objective`], [`每年 6%（名義、稅前），以支持 20 年後退休`, `6% a year (nominal, before tax) to support retirement in 20 years`]],
            [[`風險目標`, `Risk objective`], [`一年內虧損超過 15% 的機會低於 5%`, `Less than a 5% chance of losing more than 15% in a year`]],
            [[`流動性`, `Liquidity`], [`保留六個月開支作緊急備用；五年後需要 10 萬元支付子女的大學學費`, `Keep six months of spending for emergencies; $100,000 needed in five years for a child's university fees`]],
            [[`投資期`, `Time horizon`], [`20 年至退休，退休後再約 25 年`, `20 years to retirement, then about 25 years after`]],
            [[`稅務`, `Taxes`], [`先用盡免稅和延稅帳戶的供款額`, `Use up tax-free and tax-deferred account room first`]],
            [[`法律和監管`, `Legal and regulatory`], [`任職的會計師事務所禁止持有審計客戶的股票`, `The client's employer, an accounting firm, bars holding shares of its audit clients`]],
            [[`特殊情況`, `Unique circumstances`], [`不投資煙草公司`, `No tobacco companies`]]
          ]
        }],
        ['ca', `加拿大個人投資者的主要稅務優惠帳戶包括：RRSP（供款可扣稅，提款時才課稅）、TFSA（供款不可扣稅，但增長和提款都免稅）和 FHSA（為首次置業而設，供款可扣稅、合資格提款免稅）。資產放在哪類帳戶亦有講究：在非登記帳戶收取加拿大公司的股息可享股息稅收抵免；美國股息存放在 RRSP 內，根據加美稅務協定一般可免 15% 的美國預扣稅，但在 TFSA 內則不能豁免。`,
               `Canadian individuals' main tax-advantaged accounts are the RRSP (contributions are deductible and withdrawals are taxed), the TFSA (contributions are not deductible but growth and withdrawals are tax-free) and the FHSA (for a first home: contributions are deductible and qualifying withdrawals are tax-free). Where each asset sits matters too: Canadian dividends in a non-registered account get the dividend tax credit, and US dividends held in an RRSP are generally exempt from the 15% US withholding tax under the Canada–US tax treaty, while those in a TFSA are not.`],
        ['key', `五類投資限制：流動性（現金需要）、投資期（可分多個階段）、法律和監管、稅務（帳戶和收入類別），以及特殊情況（道德偏好、集中持股等）。限制會影響可以投資甚麼資產和資產應放在哪類帳戶。`,
                `The five constraints are liquidity (cash needs), time horizon (possibly in stages), legal and regulatory factors, taxes (account and income types) and unique circumstances (ethical preferences, concentrated holdings and so on). They shape which assets can be held and which account each belongs in.`]
      ]
    },
    {
      id: 'l3',
      title: [`資產配置、組合建構與 ESG`, `Asset allocation, portfolio construction and ESG`],
      blocks: [
        ['p', `劃分資產類別時，同一類別內的資產應該性質相近，不同類別之間的相關係數應該較低；類別之間不應重疊，合起來應能覆蓋可投資的範圍。常見的類別包括本地股票、國際股票（已發展和新興市場）、債券（政府、公司、通脹掛鈎）、房地產、現金，以及其他另類投資。`,
              `When specifying asset classes, the assets within a class should be alike, and correlations between classes should be relatively low; the classes should not overlap and together should cover the investable universe. Common classes include domestic equities, international equities (developed and emerging), bonds (government, corporate, inflation-linked), real estate, cash and other alternatives.`],
        ['p', `<b>策略性資產配置</b>是各資產類別的長期目標比重，按投資政策書的目標和限制以及對各市場的長期預期而訂立，通常連同容許的比重範圍和再平衡政策一起寫入投資政策書。它是決定組合長期風險和回報的最重要因素。在此之上，經理可以作<b>戰術性資產配置</b>（為把握短期機會而刻意偏離目標比重），或在類別內<b>挑選證券</b>（偏離基準的比重），兩者都會帶來主動風險。`,
              `<b>Strategic asset allocation</b> sets the long-term target weights of the asset classes, based on the IPS objectives and constraints and long-run expectations for each market, and is usually written into the IPS together with permitted ranges and a rebalancing policy. It is the most important driver of a portfolio's long-run risk and return. On top of it, managers may use <b>tactical asset allocation</b> (deliberate short-term departures from the targets to seize opportunities) or <b>security selection</b> within a class (departures from benchmark weights); both add active risk.`],
        ['ul', [`<b>風險預算</b>：先定下可以承受的總風險（例如追蹤誤差），再分配給各項主動決定，把風險用在最有可能帶來回報的地方。`,
                `<b>核心衛星</b>：以被動的指數投資作核心，再加上若干主動管理的衛星組合，在控制成本和主動風險的同時爭取超額回報。`,
                `<b>再平衡</b>：比重偏離目標超過容許範圍時，買入跌了的資產、賣出升了的資產，令組合回到目標。`],
               [`<b>Risk budgeting</b>: set the total risk that can be taken (say, tracking error) and allocate it among active decisions, spending risk where it is most likely to be rewarded.`,
                `<b>Core-satellite</b>: a passive index core plus a few actively managed satellite portfolios, seeking extra return while containing costs and active risk.`,
                `<b>Rebalancing</b>: when weights drift beyond their ranges, buy what has fallen and sell what has risen to bring the portfolio back to target.`]],
        ['w', 'alloc', { ws: 50, wb: 40 }],
        ['h3', `把 ESG 納入組合`, `Building ESG into a portfolio`],
        ['tbl', {
          head: [[`方法`, `Approach`], [`做法`, `How it works`]],
          rows: [
            [[`負面篩選`, `Negative screening`], [`剔除某些行業或公司，例如煙草、動力煤和爭議性武器，或違反國際準則的公司`, `Excludes certain industries or companies, such as tobacco, thermal coal and controversial weapons, or firms that breach international norms`]],
            [[`正面篩選（同類最佳）`, `Positive screening (best-in-class)`], [`在每個行業中選擇 ESG 表現較同業好的公司`, `Picks companies with better ESG performance than their peers in each industry`]],
            [[`ESG 整合`, `ESG integration`], [`在財務分析中有系統地考慮重大的 ESG 因素`, `Systematically includes material ESG factors in financial analysis`]],
            [[`主題投資`, `Thematic investing`], [`投資於與某個主題相關的公司，例如潔淨能源或水資源`, `Invests in companies tied to a theme, such as clean energy or water`]],
            [[`參與和積極擁有權`, `Engagement and active ownership`], [`以投票和對話等股東權利影響公司的行為`, `Uses shareholder rights such as voting and dialogue to influence companies`]],
            [[`影響力投資`, `Impact investing`], [`在財務回報之外，追求可量度的正面社會或環境影響`, `Seeks measurable positive social or environmental impact alongside financial return`]]
          ]
        }],
        ['p', `客戶的 ESG 偏好可以寫入投資政策書的特殊情況或投資指引。負面篩選會縮小可投資範圍，令組合與廣泛基準的差異增加，即追蹤誤差上升；顧問應該向客戶說明這種取捨。`,
              `A client's ESG preferences can be written into the IPS as unique circumstances or investment guidelines. Negative screening shrinks the investable universe and makes the portfolio differ more from a broad benchmark, raising tracking error; the adviser should explain that trade-off to the client.`],
        ['key', `資產類別內部應相近、類別之間相關係數應較低。策略性資產配置訂立長期目標比重，是長期風險和回報的主要決定因素；戰術性配置和證券挑選帶來主動風險，可以用風險預算和核心衛星方法管理。ESG 方法包括負面篩選、正面篩選、ESG 整合、主題投資、參與和影響力投資。`,
                `Assets within a class should be alike and classes should have low correlations with each other. Strategic asset allocation sets the long-term target weights and mainly drives long-run risk and return; tactical allocation and security selection add active risk, which risk budgeting and core-satellite structures help manage. ESG approaches include negative and positive screening, ESG integration, thematic investing, engagement and impact investing.`]
      ]
    }
  ],
  quiz: [
    [`以下哪項是需要書面投資政策書的主要原因？`, `What is a main reason for having a written investment policy statement?`,
      [[`令客戶和顧問對目標和限制有共識，並作為決策和評估的依據`, `It gives client and adviser a shared view of objectives and constraints and guides decisions and evaluation`], [`它可以保證組合每年達到最低的回報水平，不會出現虧損`, `It guarantees the portfolio a minimum return each year, so it never makes a loss`], [`訂立之後就不用再檢討，可以減少顧問的工作量和成本`, `Once written it never needs reviewing, which cuts the adviser's work and costs`]], 0,
      `投資政策書不保證回報，而且要定期檢討，在客戶情況改變時更新。`, `An IPS guarantees no return and must be reviewed regularly and updated when the client's situation changes.`],
    [`以下哪項屬於相對的風險目標？`, `Which of these is a relative risk objective?`,
      [[`相對基準的追蹤誤差不高於 2%`, `Tracking error against a benchmark of no more than 2%`], [`一年內虧損超過 10% 的機會低於 5%`, `Less than a 5% chance of losing more than 10% in a year`], [`組合回報的標準差不高於 12%`, `A standard deviation of returns no higher than 12%`]], 0,
      `相對的風險目標以基準為參照，例如追蹤誤差；另外兩項是絕對的風險目標。`, `A relative risk objective is measured against a benchmark, such as tracking error; the other two are absolute risk objectives.`],
    [`客戶承受風險的能力高，但意願低。顧問一般應該怎樣處理？`, `A client has a high ability but a low willingness to take risk. What should the adviser generally do?`,
      [[`解釋和討論，但一般仍以較低的意願為準`, `Explain and discuss, but generally let the lower willingness govern`], [`不理會意願，按較高的能力設定風險水平`, `Ignore willingness and set risk by the higher ability`], [`把兩者平均，以中間的水平設定風險`, `Average the two and set risk in between`]], 0,
      `能力高於意願時，顧問可以教育客戶，但最終一般以較低的意願為準；意願高於能力時，則以能力為上限。`, `When ability exceeds willingness, the adviser may educate the client but the lower willingness generally governs; when willingness exceeds ability, ability is the limit.`],
    [`以下哪項反映的是承受風險的「能力」，而不是「意願」？`, `Which of these reflects the ability, rather than the willingness, to take risk?`,
      [[`投資期長，而且財富相對需要十分充裕`, `A long horizon and ample wealth relative to needs`], [`客戶表示看到組合虧損會感到很焦慮`, `The client says losses make them very anxious`], [`客戶在上次市場下跌時賣掉所有股票`, `The client sold all shares in the last market fall`]], 0,
      `投資期和財富屬於客觀的能力；焦慮和過往的恐慌性賣出反映主觀的意願。`, `Horizon and wealth are objective ability; anxiety and past panic selling reflect subjective willingness.`],
    [`客戶兩年後需要 10 萬元作置業首期。這屬於哪類投資限制？`, `A client will need $100,000 for a home down payment in two years. Which constraint is this?`,
      [[`流動性`, `Liquidity`], [`法律和監管`, `Legal and regulatory`], [`稅務`, `Taxes`]], 0,
      `可預期的現金需要屬於流動性限制，需要的資金不應投資於波動大或難以出售的資產。`, `An expected cash need is a liquidity constraint; that money should not sit in volatile or hard-to-sell assets.`],
    [`劃分資產類別時，以下哪項原則正確？`, `Which principle for specifying asset classes is correct?`,
      [[`類別內的資產性質相近，類別之間的相關係數較低`, `Assets within a class are alike; correlations between classes are low`], [`類別內的資產性質各異，類別之間的相關係數較高`, `Assets within a class differ; correlations between classes are high`], [`類別之間應該互相重疊，以便增加分散投資的效果`, `Classes should overlap, so as to add to diversification`]], 0,
      `資產類別應內部相近、彼此不重疊，類別之間的相關係數較低，才有分散作用。`, `Classes should be internally alike and not overlap, with low correlations between them, so that they diversify one another.`],
    [`策略性資產配置指的是甚麼？`, `What is strategic asset allocation?`,
      [[`按投資政策書訂立的各資產類別長期目標比重`, `The long-term target weights of asset classes set from the IPS`], [`為把握短期機會而刻意偏離目標比重的決定`, `Deliberate short-term departures from target weights`], [`在同一資產類別內挑選個別證券的決定`, `Choosing individual securities within an asset class`]], 0,
      `短期偏離目標是戰術性資產配置，在類別內挑選證券是證券挑選；兩者都會帶來主動風險。`, `Short-term departures are tactical asset allocation and choosing securities within a class is security selection; both add active risk.`],
    [`客戶要求組合不持有任何煙草公司。這屬於哪種 ESG 方法？`, `A client asks for a portfolio with no tobacco companies. Which ESG approach is this?`,
      [[`負面篩選`, `Negative screening`], [`影響力投資`, `Impact investing`], [`主題投資`, `Thematic investing`]], 0,
      `剔除某些行業或公司就是負面篩選；影響力投資追求可量度的正面影響，主題投資則投資於某個主題相關的公司。`, `Excluding industries or companies is negative screening; impact investing seeks measurable positive impact, and thematic investing buys companies tied to a theme.`]
  ],
  terms: [
    [`回報目標`, `Return objective`, `投資政策書中要求的回報，可以是絕對或相對的，要說明是名義或實質、稅前或稅後。`, `The return the IPS requires, absolute or relative, stated as nominal or real and before or after tax.`],
    [`風險目標`, `Risk objective`, `投資政策書中可以承受的風險水平，可以是絕對的（例如標準差上限）或相對的（例如追蹤誤差上限）。`, `The level of risk the IPS allows, absolute (such as a cap on standard deviation) or relative (such as a cap on tracking error).`],
    [`承受風險的能力`, `Ability to take risk`, `客觀因素決定的風險承受程度，包括投資期、財富相對需要、收入穩定性和流動性需要。`, `Risk tolerance set by objective factors: horizon, wealth relative to needs, income stability and liquidity needs.`],
    [`承受風險的意願`, `Willingness to take risk`, `投資者心理上願意承擔的風險，反映在態度和過往行為上。`, `The risk an investor is psychologically prepared to bear, shown in attitudes and past behaviour.`],
    [`投資限制`, `Investment constraints`, `限制組合選擇的因素：流動性、投資期、法律和監管、稅務和特殊情況。`, `Factors that limit portfolio choices: liquidity, time horizon, legal and regulatory factors, taxes and unique circumstances.`],
    [`資產類別`, `Asset class`, `性質相近的一組資產；不同類別之間的相關係數應該較低。`, `A group of similar assets; correlations between different classes should be low.`],
    [`策略性資產配置`, `Strategic asset allocation`, `按投資政策書訂立的各資產類別長期目標比重。`, `The long-term target weights of asset classes set from the IPS.`],
    [`戰術性資產配置`, `Tactical asset allocation`, `為把握短期機會而刻意短暫偏離策略性比重。`, `Deliberate short-term departures from the strategic weights to seize opportunities.`],
    [`風險預算`, `Risk budgeting`, `訂下可承受的總風險，再分配給各項投資決定。`, `Setting the total risk that can be taken and allocating it among investment decisions.`],
    [`核心衛星`, `Core-satellite`, `以被動指數投資作核心、加上主動管理衛星組合的組合結構。`, `A portfolio structure with a passive index core plus actively managed satellite portfolios.`],
    [`負面篩選`, `Negative screening`, `剔除某些行業、公司或違反準則者的 ESG 方法。`, `An ESG approach that excludes certain industries, companies or norm breakers.`],
    [`ESG 整合`, `ESG integration`, `在財務分析中有系統地考慮重大 ESG 因素。`, `Systematically including material ESG factors in financial analysis.`],
    [`影響力投資`, `Impact investing`, `在財務回報之外追求可量度的正面社會或環境影響。`, `Investing for measurable positive social or environmental impact alongside financial return.`]
  ]
});
