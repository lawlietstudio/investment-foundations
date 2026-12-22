/* CFA Level I · Corporate Finance · LM2 — Investors and Other Stakeholders (original content) */
IF.addModule({
  id: 'cf2',
  intro: [
    `一間公司要回應很多群體的利益。本單元比較債權人和股東的索償權和取向，介紹其他持份者和他們的利益，最後說明投資者會考慮的環境、社會和管治（ESG）因素，以及把這些因素納入投資的不同方法。`,
    `A company answers to many groups. This module compares the claims and motives of lenders and shareholders, introduces the other stakeholders and their interests, and explains the environmental, social and governance (ESG) factors investors consider and the different ways of building them into investing.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`債權人與股東`, `Lenders and shareholders`],
      blocks: [
        ['tbl', {
          head: [[``, ``], [`債權人`, `Lenders (debtholders)`], [`股東`, `Shareholders`]],
          rows: [
            [[`索償權`, `Claim`], [`合約訂明的利息和本金`, `Contractual interest and principal`], [`償還所有債務後的剩餘部分（剩餘索償權）`, `Whatever is left after all debts (a residual claim)`]],
            [[`優先次序`, `Priority`], [`較先`, `Higher`], [`最後`, `Last`]],
            [[`最大收益`, `Best case`], [`有上限：只收回利息和本金`, `Capped: interest and principal only`], [`沒有上限`, `Unlimited`]],
            [[`最大損失`, `Worst case`], [`違約時可能損失部分本金`, `Part of the principal if the firm defaults`], [`以投資金額為限`, `Limited to the investment`]],
            [[`控制權`, `Control`], [`一般沒有投票權，只靠契約條款保障`, `Usually no vote; protected only by covenants`], [`有投票權，選出董事會`, `Voting rights; they elect the board`]],
            [[`取向`, `Preference`], [`現金流穩定、風險低，確保按時還款`, `Stable cash flows and low risk, so they are repaid on time`], [`追求增長，可能願意承擔更高風險`, `Growth, and possibly more risk`]]
          ]
        }],
        ['p', `股東的收益像一份以公司資產為標的、行使價等於債務金額的認購期權：資產價值高於債務時，股東得到全部剩餘；低於債務時，股東最多損失投資，其餘損失由債權人承擔。所以股東可能偏好風險更高的項目、派發大額股息或增加借貸，這些都會把風險轉嫁給債權人。`,
              `Shareholders hold something like a call option on the firm's assets with an exercise price equal to the debt: if assets are worth more than the debt, shareholders keep all the surplus; if less, they lose at most their investment and lenders bear the rest. So shareholders may favour riskier projects, large dividends or extra borrowing, all of which shift risk onto lenders.`],
        ['ex', `例子：資產價值與雙方的收益`, `Example: asset value and each side's payoff`,
              `公司欠債權人 60。到期時資產價值 150：債權人收回 60，股東得到 90。資產價值 40：債權人只收回 40，損失 20；股東得到 0，但不用另外拿錢出來。移動下面的滑桿，看看雙方的收益怎樣隨資產價值改變。`,
              `The firm owes lenders 60. If its assets are worth 150 at maturity, lenders get 60 and shareholders 90. At 40, lenders recover only 40 and lose 20, while shareholders get 0 but owe nothing more. Move the slider to see how each side's payoff changes with asset value.`],
        ['w', 'claims', { d: 60, v: 100 }],
        ['key', `債權人有固定、優先但有上限的索償權，偏好低風險；股東擁有剩餘索償權，收益沒有上限、損失有限，可能偏好更高風險。`,
                `Lenders hold a fixed, senior but capped claim and prefer low risk; shareholders hold the residual claim, with unlimited upside and limited downside, and may prefer more risk.`]
      ]
    },
    {
      id: 'l2',
      title: [`公司的持份者`, `A company's stakeholders`],
      blocks: [
        ['tbl', {
          head: [[`持份者`, `Stakeholder`], [`主要利益`, `Main interests`]],
          rows: [
            [[`股東`, `Shareholders`], [`股價上升、股息、公司長期價值`, `Share price gains, dividends, long-run value`]],
            [[`債權人`, `Lenders`], [`按時收回利息和本金、公司保持穩健`, `Timely interest and principal; a sound company`]],
            [[`董事會`, `Board of directors`], [`以受信責任監督管理層、保障公司和股東的利益`, `Overseeing management with a fiduciary duty to protect the company and its shareholders`]],
            [[`管理層和僱員`, `Managers and employees`], [`薪酬、工作穩定、晉升機會和工作環境`, `Pay, job security, advancement and working conditions`]],
            [[`客戶`, `Customers`], [`產品質素、價格、安全和售後服務`, `Product quality, price, safety and service`]],
            [[`供應商`, `Suppliers`], [`按時收款、長期穩定的合作關係`, `Being paid on time and a lasting relationship`]],
            [[`政府和監管機構`, `Governments and regulators`], [`稅收、守法、就業和金融體系的穩定`, `Taxes, compliance, jobs and the stability of the financial system`]],
            [[`社區`, `Communities`], [`環境影響、本地就業和公益`, `Environmental effects, local jobs and public benefit`]]
          ]
        }],
        ['p', `持份者的利益有時一致，有時衝突。例如削減員工福利可以短期提高利潤，但可能損害士氣和生產力；擴充業務令管理層的權力和薪酬增加，卻未必為股東創造價值。股東理論（shareholder theory）認為公司應以股東價值最大化為目標；持份者理論（stakeholder theory）則認為公司要平衡所有持份者的利益，長期才能持續成功。`,
              `Stakeholders' interests sometimes align and sometimes clash. Cutting employee benefits can lift profit in the short run but may damage morale and productivity; expanding the business raises managers' power and pay but may not create value for shareholders. Shareholder theory holds that a company should maximise shareholder value; stakeholder theory holds that it must balance all stakeholders' interests to succeed over the long run.`],
        ['w', 'sort', {
          cats: [[`債權人`, `Lenders`], [`僱員`, `Employees`], [`客戶`, `Customers`], [`政府和監管機構`, `Governments and regulators`]],
          items: [
            { t: [`要求公司維持最低的利息覆蓋率`, `Requiring the firm to keep a minimum interest coverage ratio`], c: 0, x: [`這是保障還款的契約條款。`, `A covenant that protects repayment.`] },
            { t: [`關注工作安全和裁員計劃`, `Worrying about workplace safety and layoff plans`], c: 1, x: [`與工作條件和穩定性直接相關。`, `Directly about working conditions and security.`] },
            { t: [`在乎產品召回和價格`, `Caring about product recalls and prices`], c: 2, x: [`產品安全和價格是客戶的核心利益。`, `Product safety and price are customers' core interests.`] },
            { t: [`要求銀行持有足夠資本`, `Requiring banks to hold enough capital`], c: 3, x: [`監管機構關注金融體系的穩定。`, `Regulators care about financial stability.`] }
          ]
        }],
        ['key', `公司的持份者包括股東、債權人、董事會、管理層和僱員、客戶、供應商、政府和社區；他們的利益可能互相衝突，公司要在其中取捨和平衡。`,
                `A company's stakeholders include shareholders, lenders, the board, managers and employees, customers, suppliers, governments and communities; their interests can conflict, and the company must weigh and balance them.`]
      ]
    },
    {
      id: 'l3',
      title: [`環境、社會和管治因素`, `Environmental, social and governance factors`],
      blocks: [
        ['tbl', {
          head: [[`類別`, `Category`], [`例子`, `Examples`]],
          rows: [
            [[`環境`, `Environmental`], [`碳排放和氣候風險、污染和廢物、用水、生物多樣性`, `Carbon emissions and climate risk, pollution and waste, water use, biodiversity`]],
            [[`社會`, `Social`], [`勞工標準和職安健、數據私隱、產品安全、社區關係、供應鏈中的人權`, `Labour standards and safety, data privacy, product safety, community relations, human rights in the supply chain`]],
            [[`管治`, `Governance`], [`董事會的獨立性和多元化、高層薪酬、股東權利、會計質素、商業道德和反貪污`, `Board independence and diversity, executive pay, shareholder rights, accounting quality, business ethics and anti-corruption`]]
          ]
        }],
        ['p', `ESG 因素是否重要，要看重大性（materiality）：哪些因素可能實際影響公司的財務表現和風險。例如碳排放對能源和航空公司十分重要，數據私隱則對科技和金融公司更重要。`,
              `Whether an ESG factor matters depends on materiality: which factors could actually affect a company's financial performance and risk. Carbon emissions matter a great deal for energy companies and airlines, while data privacy matters more for technology and financial firms.`],
        ['tbl', {
          head: [[`方法`, `Approach`], [`做法`, `How it works`]],
          rows: [
            [[`排除篩選`, `Negative (exclusionary) screening`], [`把某些行業或公司剔除於投資範圍之外，例如煙草和武器`, `Removing certain industries or companies from the universe, such as tobacco and weapons`]],
            [[`同類最佳篩選`, `Positive (best-in-class) screening`], [`在每個行業中選擇 ESG 表現最好的公司`, `Choosing the companies with the best ESG performance in each industry`]],
            [[`ESG 整合`, `ESG integration`], [`把重大的 ESG 因素納入財務分析、估值和風險評估`, `Building material ESG factors into financial analysis, valuation and risk assessment`]],
            [[`主題投資`, `Thematic investing`], [`投資於與某個主題相關的公司，例如潔淨能源或水資源`, `Investing in companies tied to a theme, such as clean energy or water`]],
            [[`影響力投資`, `Impact investing`], [`在財務回報之外，追求可量度的社會或環境影響`, `Seeking measurable social or environmental impact alongside a financial return`]],
            [[`積極擁有權`, `Engagement and active ownership`], [`以股東身份投票和與管理層對話，推動公司改善`, `Using shareholder votes and dialogue with management to push for improvement`]]
          ]
        }],
        ['warn', `把公司的 ESG 宣傳當作事實。漂綠（greenwashing）是誇大自己或產品的環保表現；不同評級機構的 ESG 評分差異很大，數據質素也參差。分析員要查看具體數據和對財務的實際影響。`,
                 `Taking a company's ESG claims at face value. Greenwashing overstates environmental credentials; ESG ratings from different providers often disagree widely and data quality varies. Analysts should check the actual data and the real effect on financials.`],
        ['p', `國際可持續發展準則理事會（ISSB）在 2023 年發佈 IFRS S1 和 S2，為可持續發展和氣候相關資訊的披露訂立全球基準；加拿大可持續發展準則委員會亦以此為基礎制定了本地準則。統一的披露令投資者較容易比較不同公司。`,
              `The International Sustainability Standards Board (ISSB) issued IFRS S1 and S2 in 2023, setting a global baseline for sustainability and climate-related disclosures; the Canadian Sustainability Standards Board has built Canadian standards on that base. Consistent disclosure makes companies easier for investors to compare.`],
        ['key', `ESG 分為環境、社會和管治三類，重要性取決於行業的重大性；投資方法包括排除篩選、同類最佳、ESG 整合、主題投資、影響力投資和積極擁有權。`,
                `ESG splits into environmental, social and governance factors whose importance depends on materiality by industry; the approaches include exclusionary and best-in-class screening, ESG integration, thematic and impact investing, and active ownership.`]
      ]
    }
  ],
  quiz: [
    [`股東對公司的索償權屬於哪一類？`, `What kind of claim do shareholders have on a company?`,
      [[`償還債務後的剩餘索償權`, `A residual claim after debts are paid`], [`固定的利息和本金`, `A fixed claim to interest and principal`], [`優先於債權人的索償權`, `A claim ranking ahead of lenders`]], 0,
      `股東在債權人之後，得到剩餘的一切。`, `Shareholders come after lenders and get whatever remains.`],
    [`公司轉向風險更高的策略，哪一方最可能得益？`, `If a company switches to a riskier strategy, who is most likely to gain?`,
      [[`債權人，因為收益有上限`, `Lenders, as their payoff is capped`], [`雙方得益相同`, `Both gain equally`], [`股東，因為收益沒有上限`, `Shareholders, as their upside is unlimited`]], 2,
      `風險上升增加了股東的上升空間，損失卻有一部分由債權人承擔。`, `More risk widens shareholders' upside while lenders bear part of the losses.`],
    [`到期時公司資產值 50，欠債 80。債權人收回多少？`, `At maturity the firm's assets are worth 50 and it owes 80. How much do lenders recover?`,
      [[`80`, `80`], [`50`, `50`], [`0`, `0`]], 1,
      `債權人優先，但最多只能收回資產的價值；股東得到 0。`, `Lenders rank first but can recover only the assets' value; shareholders get 0.`],
    [`哪一類持份者最關注按時收款和長期合作關係？`, `Which stakeholder cares most about being paid on time and a lasting relationship?`,
      [[`客戶`, `Customers`], [`監管機構`, `Regulators`], [`供應商`, `Suppliers`]], 2,
      `供應商向公司提供貨品和服務，依賴公司按時付款。`, `Suppliers provide goods and services and rely on timely payment.`],
    [`持份者理論主張甚麼？`, `What does stakeholder theory hold?`,
      [[`公司要平衡所有持份者的利益`, `A company should balance all stakeholders' interests`], [`公司只應追求股東價值最大化`, `A company should only maximise shareholder value`], [`公司應以員工薪酬最大化為目標`, `A company should maximise employee pay`]], 0,
      `股東理論則以股東價值為唯一目標。`, `Shareholder theory makes shareholder value the only goal.`],
    [`董事會的獨立性屬於哪一類 ESG 因素？`, `Board independence is which kind of ESG factor?`,
      [[`環境`, `Environmental`], [`社會`, `Social`], [`管治`, `Governance`]], 2,
      `董事會、薪酬和股東權利都屬管治。`, `Boards, pay and shareholder rights all fall under governance.`],
    [`把煙草和武器公司剔除於投資組合之外，屬於哪一種方法？`, `Excluding tobacco and weapons companies from a portfolio is…`,
      [[`影響力投資`, `impact investing`], [`排除篩選`, `negative screening`], [`ESG 整合`, `ESG integration`]], 1,
      `排除篩選把某些行業剔除於投資範圍之外。`, `Negative screening removes certain industries from the universe.`],
    [`「漂綠」是指甚麼？`, `What is greenwashing?`,
      [[`誇大自己或產品的環保表現`, `Overstating environmental credentials`], [`只投資綠色債券`, `Investing only in green bonds`], [`嚴格量度投資的環境影響`, `Measuring environmental impact rigorously`]], 0,
      `分析員要以具體數據核實公司的說法。`, `Analysts should check such claims against real data.`]
  ],
  terms: [
    [`剩餘索償權`, `Residual claim`, `在所有債務償還後得到剩餘價值的權利。`, `The right to what is left after all debts are paid.`],
    [`債權人`, `Debtholders`, `借錢給公司、有權收取利息和本金的一方。`, `Those who lend to the company and are owed interest and principal.`],
    [`契約條款`, `Covenants`, `貸款或債券合約中保障債權人的條款。`, `Terms in a loan or bond contract that protect lenders.`],
    [`持份者`, `Stakeholders`, `受公司決定影響、與公司有利益關係的群體。`, `Groups affected by and with an interest in the company's decisions.`],
    [`股東理論`, `Shareholder theory`, `公司應以股東價值最大化為目標的觀點。`, `The view that a company should maximise shareholder value.`],
    [`持份者理論`, `Stakeholder theory`, `公司應平衡所有持份者利益的觀點。`, `The view that a company should balance all stakeholders' interests.`],
    [`受信責任`, `Fiduciary duty`, `為他人利益行事、須盡忠誠和謹慎的責任。`, `The duty to act loyally and carefully in another's interest.`],
    [`環境、社會和管治`, `Environmental, social and governance (ESG)`, `投資者評估公司時考慮的非財務因素。`, `Non-financial factors investors consider in assessing companies.`],
    [`重大性`, `Materiality`, `某因素可能實際影響公司財務表現和風險的程度。`, `How far a factor could actually affect a company's financial performance and risk.`],
    [`排除篩選`, `Negative screening`, `把某些行業或公司剔除於投資範圍之外。`, `Removing certain industries or companies from the investment universe.`],
    [`ESG 整合`, `ESG integration`, `把重大的 ESG 因素納入財務分析和估值。`, `Building material ESG factors into financial analysis and valuation.`],
    [`影響力投資`, `Impact investing`, `在財務回報之外追求可量度的社會或環境影響。`, `Seeking measurable social or environmental impact as well as a return.`],
    [`積極擁有權`, `Active ownership`, `以投票和對話推動公司改善。`, `Using votes and dialogue to push a company to improve.`],
    [`漂綠`, `Greenwashing`, `誇大環保表現的宣傳。`, `Overstating environmental credentials.`]
  ]
});
