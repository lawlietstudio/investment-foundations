/* CFA Level II · Corporate Finance · LM2 — ESG Considerations in Investment Analysis (original content) */
IF.addModule({
  id: 'l2cf2',
  intro: [
    `環境、社會和管治（ESG）因素會影響現金流、風險和估值。本單元先看各地的股權結構怎樣塑造管治問題，再評估董事會和薪酬政策，最後說明怎樣找出重大的 ESG 因素，並放入財務模型。`,
    `Environmental, social and governance (ESG) factors affect cash flows, risk and value. This module starts with how ownership structures around the world shape governance problems, evaluates boards and pay, then shows how to find material ESG factors and build them into a model.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`股權結構和管治問題`, `Ownership structures and governance problems`],
      blocks: [
        ['tbl', { head: [[`結構`, `Structure`], [`主要衝突`, `Main conflict`], [`常見地區`, `Common in`]], rows: [
          [[`股權分散、投票權分散`, `Dispersed ownership and votes`], [`管理層與股東`, `Managers v owners`], [`美國、英國`, `US, UK`]],
          [[`股權集中、投票權集中`, `Concentrated ownership and votes`], [`大股東與小股東`, `Controlling v minority owners`], [`歐洲大陸、亞洲、拉丁美洲`, `Continental Europe, Asia, Latin America`]],
          [[`股權分散、投票權集中`, `Dispersed ownership, concentrated votes`], [`握有多數票的少數股東與其他股東`, `Holders with most votes v the rest`], [`雙重股權公司、金字塔結構`, `Dual-class and pyramid groups`]]] }],
        ['ul', [`<b>橫向持股</b>：公司互相持股，保護管理層免受收購。`, `<b>縱向（金字塔）結構</b>：母公司經多層控制，以少量資金控制大量資產，亦方便利益輸送。`, `<b>雙重股權</b>：創辦人持有每股多票的股份，控制權高於經濟權益。`],
               [`<b>Horizontal ownership</b>: companies hold each other's shares, shielding managers from takeovers.`, `<b>Vertical (pyramid) ownership</b>: control through layers, commanding large assets with little capital and easing self-dealing.`, `<b>Dual-class shares</b>: founders hold shares with many votes, so control exceeds their economic stake.`]],
        ['p', `主要股東的類型亦影響行為：銀行可能同時是債權人和股東，偏好低風險；家族重視長期，但可能任人唯親；國家可能追求政策目標多於回報；機構投資者可以監察管理層；集團公司之間的關聯交易要特別留意。`, `The type of main owner also shapes behaviour. Banks may be lenders and owners at once and prefer low risk; families think long term but may favour relatives; states may put policy ahead of returns; institutions can monitor managers; and group companies call for a close look at related-party deals.`],
        ['ex', `例子：金字塔的控制力`, `Example: control through a pyramid`, `家族持有甲公司 51%，甲持有乙 51%，乙持有丙 51%。家族在丙的經濟權益 = 0.51³ = 13.3%，卻可以控制丙。如果丙以高價向家族私人公司買入服務 100，家族只承擔 13.3，其餘由小股東分擔。`, `A family owns 51% of A, A owns 51% of B, and B owns 51% of C. The family's economic stake in C is 0.51³ = 13.3%, yet it controls C. If C overpays the family's private firm by 100, the family bears only 13.3 and minority owners the rest.`],
        ['key', `先看誰擁有、誰投票。股權分散的問題是管理層；股權集中的問題是大股東剝削小股東；投票權與經濟權益差距愈大，風險愈高。`, `First ask who owns and who votes. Dispersed ownership raises manager problems; concentrated ownership raises minority exploitation; the wider the gap between votes and economic stake, the greater the risk.`]
      ]
    },
    {
      id: 'l2',
      title: [`評估管治`, `Evaluating governance`],
      blocks: [
        ['tbl', { head: [[`項目`, `Item`], [`較佳做法`, `Better practice`], [`警號`, `Warning sign`]], rows: [
          [[`董事會獨立性`, `Board independence`], [`多數獨立；審計、薪酬、提名委員會獨立`, `Majority independent, with independent audit, pay and nomination committees`], [`內部人士或關聯人士佔多數`, `Insiders or related people dominate`]],
          [[`主席與行政總裁`, `Chair and CEO`], [`由兩人擔任，或有首席獨立董事`, `Separate roles, or a lead independent director`], [`同一人兼任而沒有制衡`, `One person with no counterweight`]],
          [[`任期和技能`, `Tenure and skills`], [`經驗互補，定期更新`, `Complementary experience, refreshed regularly`], [`多數董事任期過長（例如超過 10 年）`, `Most directors have served very long, say over 10 years`]],
          [[`薪酬`, `Pay`], [`與多年期、合理的指標掛鉤，設追回條款`, `Tied to sensible multi-year targets, with clawbacks`], [`業績轉差仍增加；只看 EPS；目標不披露`, `Rises as results fall; EPS only; undisclosed targets`]],
          [[`股東權利`, `Shareholder rights`], [`一股一票`, `One share, one vote`], [`雙重股權、毒丸`, `Dual classes, poison pills`]]] }],
        ['ex', `例子：只看 EPS 的薪酬`, `Example: pay tied to EPS`, `行政總裁的花紅完全按 EPS 增長發放。三年間淨利潤持平，公司借錢回購 12% 股份，EPS 增加約 10%，花紅大增，負債亦上升。較好的設計是同時使用投入資本回報率和相對總股東回報，並剔除回購的影響。`, `A CEO's bonus depends only on EPS growth. Over three years net income is flat, but the company borrows to buy back 12% of its shares, lifting EPS by about 10%, the bonus and its debt. A better design adds return on invested capital and relative total shareholder return and removes the effect of buybacks.`],
        ['p', `分析員可以從年報、股東通函、公司章程和關聯方交易附註取得資料，並留意機構股東的反對票和審計師更換。管治欠佳，可以在貼現率、估值倍數或情景概率中反映。`, `Sources include the annual report, proxy statement, articles and related-party notes; watch for protest votes by institutions and changes of auditor. Weak governance can be reflected in the discount rate, the multiple or scenario probabilities.`],
        ['key', `看董事會是否真正獨立、權力有沒有制衡、薪酬是否與長期價值掛鉤，以及股東有沒有平等投票權。`, `Check whether the board is truly independent, power is balanced, pay follows long-term value, and shareholders vote equally.`]
      ]
    },
    {
      id: 'l3',
      title: [`找出重大 ESG 因素並放入模型`, `Finding material ESG factors and modelling them`],
      blocks: [
        ['p', `<b>重要性</b>（materiality）是關鍵：只有預期會影響公司經營、財務或估值的 ESG 因素，才值得放入分析。同一因素在不同行業的重要性可以完全不同：用水對飲品商重要，對軟件公司則否；數據私隱剛好相反。`, `<b>Materiality</b> is the key: include only ESG factors expected to affect operations, finances or value. The same factor can matter in one industry and not another: water matters to a drinks maker but not a software company, and data privacy the reverse.`],
        ['ul', [`<b>自建方法</b>：由公司報告、行業研究和專業判斷找出因素。`, `<b>評級機構方法</b>：使用供應商分數；方便，但不同機構的分數可以差很遠。`, `<b>行業準則方法</b>：參考非牟利機構或行業組織的準則，例如 SASB 的行業重要性框架，現由 ISSB 管理。`], [`<b>Proprietary</b>: judge from company reports, industry research and expertise.`, `<b>Ratings and data vendors</b>: convenient, but scores can differ widely between vendors.`, `<b>Industry standards</b>: use not-for-profit or industry frameworks such as the SASB industry materiality standards, now under the ISSB.`]],
        ['p', `環境風險分為<b>實體風險</b>（洪水、熱浪）和<b>轉型風險</b>（碳稅、需求轉移、擱淺資產）。社會因素包括人力資本、產品安全、供應鏈和社區關係。`, `Environmental risk is either <b>physical</b> (floods, heatwaves) or <b>transition</b> (carbon taxes, shifting demand, stranded assets). Social factors include human capital, product safety, supply chains and community relations.`],
        ['h3', `放入財務模型`, `Into the model`],
        ['tbl', { head: [[`位置`, `Where`], [`例子`, `Example`]], rows: [
          [[`收入`, `Revenue`], [`環保產品線增長；高排放產品需求下降`, `Growth of a green product line; falling demand for high-emission goods`]],
          [[`成本`, `Costs`], [`碳稅、廢水處理、員工流失`, `Carbon tax, wastewater treatment, staff turnover`]],
          [[`資本開支`, `Capex`], [`減排設備、搬遷受水浸威脅的廠房`, `Emission controls, moving plants at risk of flooding`]],
          [[`資產負債表`, `Balance sheet`], [`儲量減值、環境修復責任`, `Reserve write-downs, clean-up provisions`]],
          [[`貼現率或信用息差`, `Discount rate or spread`], [`把難以量化的風險反映為溢價`, `A premium for risks that are hard to quantify`]]] }],
        ['ex', `例子：碳稅的影響`, `Example: the effect of a carbon tax`, `水泥公司每年排放 200 萬噸，EBIT 1.8 億元，稅率 25%。分析員預期碳稅每噸 30 元，可以轉嫁 60%。EBIT 減少 = 200 萬 × 30 × 40% = 2,400 萬元（13%），稅後利潤減少 1,800 萬元。以 10 倍 EBIT 計，企業價值減少 2.4 億元。`, `A cement maker emits 2 million tonnes a year and has EBIT of $180 million, taxed at 25%. An analyst expects a $30 carbon tax with 60% passed on. EBIT falls by 2 million × $30 × 40% = $24 million (13%) and after-tax profit by $18 million. At 10 times EBIT, enterprise value falls $240 million.`],
        ['p', `股票分析同時看風險和機會；信用分析較重視下行風險，而且要配合債券年期：20 年期債券受轉型風險的影響，比 2 年期大得多。`, `Equity analysis weighs both risk and opportunity. Credit analysis focuses on the downside and must match the bond's maturity: a 20-year bond is far more exposed to transition risk than a 2-year one.`],
        ['warn', `不要重複計算：已經在現金流扣除碳稅，就不應再為同一風險提高貼現率。`, `Don't count twice: if the carbon tax is already in the cash flows, don't raise the discount rate for the same risk.`],
        ['key', `先問是否重大，再決定放在收入、成本、資本開支、資產負債表還是貼現率，而且只放一次。`, `First ask whether it is material, then place it in revenue, costs, capex, the balance sheet or the discount rate, but only once.`]
      ]
    }
  ],
  quiz: [
    [`一間公司由家族持有 55% 股權和投票權。最主要的管治衝突是？`, `A family holds 55% of a company's shares and votes. What is the main governance conflict?`, [[`管理層與分散股東`, `Managers and scattered owners`], [`控股股東與小股東`, `Controlling and minority owners`], [`公司與監管機構`, `The company and regulators`]], 1, `股權和投票權都集中。`, `Both ownership and votes are concentrated.`],
    [`母公司持有甲 60%，甲持有乙 60%。母公司在乙的經濟權益是多少？`, `A parent owns 60% of A, which owns 60% of B. The parent's economic interest in B is:`, [[`36%`, `36%`], [`60%`, `60%`], [`120%`, `120%`]], 0, `0.6 × 0.6 = 36%，但它可以控制乙。`, `0.6 × 0.6 = 36%, yet it controls B.`],
    [`以下哪項是良好管治的特徵？`, `Which is a feature of good governance?`, [[`行政總裁兼任審計委員會主席`, `The CEO chairs the audit committee`], [`花紅只按本年 EPS 計算`, `Bonuses depend only on this year's EPS`], [`薪酬設多年期指標和追回條款`, `Multi-year pay targets with clawbacks`]], 2, `令管理層重視長期價值。`, `It ties managers to long-term value.`],
    [`甚麼決定應否把某項 ESG 因素放入估值？`, `What decides whether an ESG factor belongs in a valuation?`, [[`它是否得到傳媒報道`, `Whether the media covers it`], [`它是否對公司重大`, `Whether it is material to the company`], [`評級機構是否列出它`, `Whether a rating agency lists it`]], 1, `只有會影響財務或估值的因素才需要。`, `Only factors that affect finances or value matter.`],
    [`碳稅令石油儲備永遠不會開採。這稱為甚麼？`, `A carbon tax means some oil reserves will never be produced. What are they called?`, [[`擱淺資產`, `Stranded assets`], [`或有資產`, `Contingent assets`], [`無形資產`, `Intangible assets`]], 0, `屬於轉型風險。`, `This is a transition risk.`],
    [`工廠位於常受水浸的沿岸。這是哪類風險？`, `A factory sits on a flood-prone coast. What type of risk is this?`, [[`轉型風險`, `Transition risk`], [`管治風險`, `Governance risk`], [`實體風險`, `Physical risk`]], 2, `由氣候造成的直接破壞。`, `It is direct damage from the climate.`],
    [`公司每年排放 50 萬噸，碳稅 40 元，可轉嫁 25%。EBIT 每年減少多少？`, `A company emits 0.5 million tonnes a year. With a $40 carbon tax and 25% passed on, annual EBIT falls by:`, [[`500 萬元`, `$5 million`], [`1,500 萬元`, `$15 million`], [`2,000 萬元`, `$20 million`]], 1, `50 萬 × 40 × 75% = 1,500 萬。`, `0.5 million × $40 × 75% = $15 million.`],
    [`分析員已在現金流扣除環保罰款，又為同一風險加入貼現率溢價。問題是？`, `An analyst deducts expected fines from cash flow and adds a discount rate premium for the same risk. The problem is:`, [[`重複計算`, `Double counting`], [`重要性不足`, `Lack of materiality`], [`沒有任何問題`, `There is none`]], 0, `同一風險只應反映一次。`, `A risk should be reflected only once.`]
  ],
  terms: [
    [`雙重股權`, `Dual-class shares`, `不同類別股份有不同投票權的安排。`, `Share classes that carry different voting rights.`],
    [`金字塔結構`, `Pyramid (vertical) ownership`, `經多層控股，以少量資金控制多間公司。`, `Control of many companies through layers of holdings with little capital.`],
    [`重要性`, `Materiality`, `某因素是否足以影響公司經營、財務或估值。`, `Whether a factor is significant enough to affect operations, finances or value.`],
    [`轉型風險`, `Transition risk`, `邁向低碳經濟過程中的政策、技術和需求風險。`, `Policy, technology and demand risk in moving to a low-carbon economy.`],
    [`擱淺資產`, `Stranded assets`, `因政策或市場改變而失去經濟價值的資產。`, `Assets that lose their economic value because of policy or market change.`],
    [`追回條款`, `Clawback`, `公司可以收回已發放花紅的條款。`, `A term letting a company recover bonuses already paid.`]
  ]
});
