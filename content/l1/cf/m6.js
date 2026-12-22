/* CFA Level I · Corporate Finance · LM6 — Capital Structure (original content) */
IF.addModule({
  id: 'cf6',
  intro: [
    `資本結構（capital structure）是公司以債務和股本融資的比例。本單元先介紹加權平均資本成本（WACC），再說明影響資本結構的因素和公司生命週期的分別，然後以 Modigliani 和 Miller 的理論分析借貸對公司價值和資本成本的影響，最後討論最佳和目標資本結構，以及債權人、股東和管理層在資本結構上的利益衝突。`,
    `Capital structure is the mix of debt and equity a company uses to finance itself. This module introduces the weighted average cost of capital (WACC), explains what shapes capital structure and how it changes over a company's life cycle, analyses how borrowing affects value and the cost of capital with the Modigliani–Miller propositions, and closes with optimal and target capital structures and the conflicts among lenders, shareholders and managers over financing.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`加權平均資本成本`, `The weighted average cost of capital`],
      blocks: [
        ['p', `公司的資金來自不同的投資者，每一類投資者都要求與風險相稱的回報。加權平均資本成本（weighted average cost of capital，WACC）把各類資金的成本按比重加權平均，是公司整體要求的回報率，也是評估平均風險項目的基本折現率。`,
              `A company's money comes from different investors, each requiring a return that matches its risk. The weighted average cost of capital (WACC) averages the cost of each source by its weight; it is the return the company as a whole must earn and the basic discount rate for projects of average risk.`],
        ['f', `WACC = w<sub>d</sub> × r<sub>d</sub> × (1 − t) + w<sub>p</sub> × r<sub>p</sub> + w<sub>e</sub> × r<sub>e</sub>`, `加權平均資本成本`, `Weighted average cost of capital`],
        ['ul', [`<b>債務成本 r<sub>d</sub></b>：公司新借貸要付的利率，通常以現有債券的到期孳息率估計。利息可以扣稅，所以用稅後成本 r<sub>d</sub> × (1 − t)。`,
                `<b>優先股成本 r<sub>p</sub></b>：優先股息 ÷ 優先股價格。優先股息通常不能扣稅。`,
                `<b>股本成本 r<sub>e</sub></b>：股東要求的回報，通常以資本資產定價模型（CAPM）等方法估計。股東承擔最大的風險，所以股本成本最高。`,
                `<b>權重</b>：應該使用目標資本結構的比重，並以市值而非帳面值計算；如果不知道目標比重，可以用現時的市值比重或同業的平均數代替。`],
               [`<b>Cost of debt r<sub>d</sub></b>: the rate the company would pay on new borrowing, usually estimated from the yield to maturity on its bonds. Interest is tax-deductible, so use the after-tax cost r<sub>d</sub> × (1 − t).`,
                `<b>Cost of preferred stock r<sub>p</sub></b>: preferred dividend ÷ preferred price. Preferred dividends usually are not deductible.`,
                `<b>Cost of equity r<sub>e</sub></b>: the return shareholders require, usually estimated with the capital asset pricing model (CAPM) or similar. Shareholders bear the most risk, so equity costs the most.`,
                `<b>Weights</b>: use the target capital structure, measured at market rather than book value; if the target is unknown, use current market-value weights or the peer average.`]],
        ['ex', `例子：計算 WACC`, `Example: computing WACC`,
              `一間公司的目標資本結構是債務 40%、優先股 10%、普通股 50%。債務稅前成本 6%，稅率 25%，優先股成本 7%，股本成本 11%。WACC = 0.40 × 6% × 0.75 + 0.10 × 7% + 0.50 × 11% = 1.80% + 0.70% + 5.50% = 8.00%。`,
              `A company's target capital structure is 40% debt, 10% preferred and 50% common equity. The pre-tax cost of debt is 6%, the tax rate 25%, the cost of preferred 7% and the cost of equity 11%. WACC = 0.40 × 6% × 0.75 + 0.10 × 7% + 0.50 × 11% = 1.80% + 0.70% + 5.50% = 8.00%.`],
        ['w', 'wacc', { wd: 40, wp: 10, we: 50, rd: 6, t: 25, rp: 7, re: 11 }],
        ['warn', `以公司的 WACC 評估所有項目。WACC 只適用於風險和公司現有業務相若的項目；風險較高的項目（例如進入新行業）應該用較高的折現率，否則公司會接受太多高風險項目。`,
                 `Using the company's WACC for every project. WACC suits only projects as risky as the existing business; riskier ones, such as entering a new industry, need a higher rate, or the company will take on too many risky projects.`],
        ['key', `WACC 以目標市值比重加權稅後債務成本、優先股成本和股本成本，是平均風險項目的折現率。`,
                `WACC weights the after-tax cost of debt, the cost of preferred and the cost of equity by target market-value weights, and is the discount rate for average-risk projects.`]
      ]
    },
    {
      id: 'l2',
      title: [`影響資本結構的因素`, `What shapes capital structure`],
      blocks: [
        ['tbl', {
          head: [[`因素`, `Factor`], [`影響`, `Effect`]],
          rows: [
            [[`業務模式和現金流`, `Business model and cash flows`], [`收入穩定、可預測的公司（例如公用事業）可以承擔更多債務；收入波動大的公司應該少借`, `Firms with steady, predictable revenue, such as utilities, can carry more debt; volatile ones should borrow less`]],
            [[`資產的性質`, `Nature of the assets`], [`有形資產（例如物業和設備）可以作抵押，借貸較容易；以無形資產為主的公司較難借貸`, `Tangible assets such as property and equipment can back loans; firms built on intangibles find borrowing harder`]],
            [[`現有的槓桿`, `Existing leverage`], [`負債已高的公司再借貸，成本會上升，評級可能被調低`, `Highly indebted firms pay more to borrow again and risk a downgrade`]],
            [[`企業稅率`, `Corporate tax rate`], [`稅率越高，利息扣稅的好處越大`, `The higher the tax rate, the bigger the benefit of deducting interest`]],
            [[`公司的政策和評級目標`, `Policies and rating targets`], [`很多公司訂下槓桿上限或想維持某個信用評級`, `Many firms cap leverage or aim to keep a given credit rating`]],
            [[`市場情況`, `Market conditions`], [`利率和信貸息差低時借貸較吸引；股價高時發行股票較吸引`, `Low rates and spreads favour borrowing; high share prices favour issuing stock`]],
            [[`監管和行業慣例`, `Regulation and industry norms`], [`銀行等受監管行業有資本要求；同業的槓桿水平也有參考作用`, `Regulated industries such as banking face capital rules; peers' leverage is a reference point`]]
          ]
        }],
        ['p', `資本結構亦會隨公司的生命週期改變：`, `Capital structure also changes over a company's life cycle:`],
        ['tbl', {
          head: [[`階段`, `Stage`], [`特點`, `Features`], [`典型的融資`, `Typical financing`]],
          rows: [
            [[`初創`, `Start-up`], [`收入少或沒有，現金流為負，風險很高`, `Little or no revenue, negative cash flow, very risky`], [`以股本為主，例如創辦人資金和創業投資；幾乎沒有債務`, `Mostly equity, such as founders' money and venture capital; almost no debt`]],
            [[`增長`, `Growth`], [`收入快速增長，現金流開始轉正`, `Revenue grows fast and cash flow turns positive`], [`仍以股本為主，開始使用少量債務`, `Still mostly equity, with some debt starting to appear`]],
            [[`成熟`, `Mature`], [`增長放緩，現金流穩定而充裕`, `Growth slows; cash flow is steady and ample`], [`較多債務，並以派息和回購把現金還給股東`, `More debt, with dividends and buybacks returning cash to shareholders`]]
          ]
        }],
        ['ca', `加拿大的利息開支一般可以扣稅，但大型公司受「過多利息及財務費用限制」（EIFEL）規則約束：可扣稅的淨利息和財務開支，一般以經調整應課稅收入（類似按稅務計算的 EBITDA）的 30% 為上限。規則有豁免門檻，大部分小型公司不受影響。`,
               `In Canada interest is generally deductible, but larger companies face the excessive interest and financing expenses limitation (EIFEL) rules, which generally cap deductible net interest and financing expenses at 30% of adjusted taxable income, a tax-based measure similar to EBITDA. There are exemption thresholds, so most small companies are not affected.`],
        ['key', `現金流穩定、有形資產多、稅率高的公司可以承擔更多債務。公司由初創到成熟，通常由股本為主逐漸轉為使用更多債務。`,
                `Firms with steady cash flows, tangible assets and high tax rates can carry more debt. From start-up to maturity, companies usually move from mostly equity towards more debt.`]
      ]
    },
    {
      id: 'l3',
      title: [`Modigliani–Miller 理論`, `The Modigliani–Miller propositions`],
      blocks: [
        ['p', `Franco Modigliani 和 Merton Miller 在一個理想的世界中分析資本結構：沒有稅、沒有交易成本、沒有破產成本、投資者和公司以相同利率借貸，而且所有人掌握相同資訊。這些假設雖然不切實際，卻清楚顯示資本結構在甚麼情況下才會影響公司價值。`,
              `Franco Modigliani and Merton Miller analysed capital structure in an ideal world: no taxes, no transaction costs, no bankruptcy costs, investors and firms borrowing at the same rate, and everyone sharing the same information. The assumptions are unrealistic, but they show clearly when capital structure can affect value at all.`],
        ['tbl', {
          head: [[``, ``], [`沒有稅`, `Without taxes`], [`有企業稅`, `With corporate taxes`]],
          rows: [
            [[`命題 I：公司價值`, `Proposition I: firm value`], `V<sub>L</sub> = V<sub>U</sub>`, `V<sub>L</sub> = V<sub>U</sub> + t × D`],
            [[`命題 II：股本成本`, `Proposition II: cost of equity`], `r<sub>e</sub> = r<sub>0</sub> + (r<sub>0</sub> − r<sub>d</sub>) × D/E`, `r<sub>e</sub> = r<sub>0</sub> + (r<sub>0</sub> − r<sub>d</sub>) × (1 − t) × D/E`],
            [[`WACC`, `WACC`], [`不隨槓桿改變，等於 r<sub>0</sub>`, `Unchanged by leverage, equal to r<sub>0</sub>`], [`隨槓桿上升而下降`, `Falls as leverage rises`]]
          ]
        }],
        ['p', `V<sub>L</sub> 和 V<sub>U</sub> 分別是有債務和沒有債務的公司價值，r<sub>0</sub> 是沒有債務時的資本成本。沒有稅時，債務雖然比股本便宜，但借得越多，股東承擔的財務風險越大，股本成本隨之上升，剛好抵銷便宜債務的好處，所以 WACC 和公司價值都不變：資本結構無關重要。有企業稅時，利息可以扣稅，每年省下的稅（稅盾，tax shield）屬於投資者，公司價值增加 t × D。按這個理論，公司應該全部以債務融資，但現實中沒有公司這樣做。`,
              `V<sub>L</sub> and V<sub>U</sub> are the values of the firm with and without debt, and r<sub>0</sub> is the cost of capital with no debt. Without taxes, debt is cheaper than equity, but the more a firm borrows, the more financial risk shareholders bear and the higher the cost of equity, exactly offsetting the cheaper debt, so WACC and value stay the same: capital structure is irrelevant. With corporate taxes, interest is deductible and the tax saved each year (the tax shield) goes to investors, raising value by t × D. On this view a firm should be financed entirely with debt, yet no real firm is.`],
        ['ex', `例子：有稅時借貸的影響`, `Example: the effect of borrowing with taxes`,
              `一間沒有債務的公司價值 1,000，r<sub>0</sub> = 10%，稅率 25%。公司以 5% 借入 400 回購股票。V<sub>L</sub> = 1,000 + 0.25 × 400 = 1,100，股本價值 = 1,100 − 400 = 700。r<sub>e</sub> = 10% + (10% − 5%) × 0.75 × 400/700 = 12.14%。WACC = 400/1,100 × 5% × 0.75 + 700/1,100 × 12.14% = 9.09%，低於沒有債務時的 10%。`,
              `An all-equity firm is worth 1,000 with r<sub>0</sub> = 10% and a 25% tax rate. It borrows 400 at 5% to buy back shares. V<sub>L</sub> = 1,000 + 0.25 × 400 = 1,100, so equity is worth 1,100 − 400 = 700. r<sub>e</sub> = 10% + (10% − 5%) × 0.75 × 400/700 = 12.14%. WACC = 400/1,100 × 5% × 0.75 + 700/1,100 × 12.14% = 9.09%, below the 10% with no debt.`],
        ['w', 'mm', { r0: 10, rd: 5, t: 25, de: 0.5 }],
        ['h3', `現實中的成本`, `Costs in the real world`],
        ['ul', [`<b>財務困境的成本</b>（costs of financial distress）：直接成本包括破產時的法律和行政費用；間接成本包括失去客戶和供應商的信任、員工流失、被迫放棄好的投資和減價出售資產。資產以無形資產為主、或者產品需要長期售後服務的公司，這些成本特別高。`,
                `<b>代理成本</b>：債務可以減少管理層浪費現金的機會，因為公司要定期付息；但負債太高時，股東和債權人的衝突會加劇。`,
                `<b>資訊不對稱</b>：管理層比投資者更了解公司，所以融資決定本身會向市場發出訊號。`],
               [`<b>Costs of financial distress</b>: direct costs include legal and administrative fees in bankruptcy; indirect costs include lost trust from customers and suppliers, staff leaving, good investments forgone and assets sold cheaply. They are especially high for firms built on intangibles or whose products need long-term service.`,
                `<b>Agency costs</b>: debt can curb managers' waste of cash, since interest must be paid regularly, but very high debt sharpens conflicts between shareholders and lenders.`,
                `<b>Asymmetric information</b>: managers know more than investors, so financing decisions themselves send signals to the market.`]],
        ['key', `沒有稅時資本結構無關重要；有企業稅時利息稅盾令公司價值增加 t × D，WACC 隨槓桿下降。現實中財務困境、代理和資訊不對稱的成本限制了借貸。`,
                `Without taxes capital structure is irrelevant; with corporate taxes the interest tax shield raises value by t × D and WACC falls with leverage. In reality, distress, agency and information costs limit borrowing.`]
      ]
    },
    {
      id: 'l4',
      title: [`最佳和目標資本結構`, `Optimal and target capital structure`],
      blocks: [
        ['h3', `靜態權衡理論`, `Static trade-off theory`],
        ['f', `V<sub>L</sub> = V<sub>U</sub> + t × D − 財務困境成本的現值`, `靜態權衡理論下的公司價值`, `Firm value under the static trade-off theory`],
        ['p', `靜態權衡理論（static trade-off theory）認為，借貸的稅盾好處和財務困境的預期成本互相抵銷。債務少時，多借一點的稅盾好處大於困境成本；債務越多，困境的機會和成本越高。當多借一元的邊際稅盾好處等於邊際困境成本時，公司價值最高、WACC 最低，這就是最佳資本結構（optimal capital structure）。`,
              `The static trade-off theory holds that the tax benefit of borrowing is offset by the expected costs of financial distress. With little debt, the tax benefit of borrowing a bit more outweighs the distress cost; as debt grows, distress becomes more likely and costly. Value peaks and WACC bottoms out where the marginal tax benefit of one more dollar of debt equals its marginal distress cost: the optimal capital structure.`],
        ['h3', `啄食順序理論`, `Pecking order theory`],
        ['p', `啄食順序理論（pecking order theory）從資訊不對稱出發：管理層比投資者更了解公司的前景。如果管理層認為股價被高估，發行新股就最划算，所以投資者會把發行新股視為壞訊號，令股價下跌。結果公司融資時有一個優先次序：先用內部資金（保留盈利），然後是債務，最後才發行新股。這個理論解釋了為何很多盈利能力高的公司反而負債較低：它們有足夠的內部資金。`,
              `Pecking order theory starts from asymmetric information: managers know the company's prospects better than investors. Issuing shares is most attractive when managers think the stock is overpriced, so investors read a share issue as bad news and the price falls. Companies therefore follow an order of preference: internal funds (retained earnings) first, then debt, and new equity last. This explains why many highly profitable firms carry little debt: they have enough internal money.`],
        ['h3', `目標資本結構`, `Target capital structure`],
        ['p', `目標資本結構（target capital structure）是公司在長期內希望維持的債務和股本比例。實際比例常偏離目標，原因包括：股價變動令市值比重改變；公司趁市場情況有利時融資，例如利率低時多借；發債和發股都有固定成本，公司會一次過大額融資，而不是每次少量調整。`,
              `The target capital structure is the debt-to-equity mix a company aims to keep over the long run. The actual mix often strays from it because share price moves change market-value weights, because companies raise money opportunistically, borrowing more when rates are low, and because issuing debt or equity has fixed costs, so firms raise large amounts at once rather than adjusting little by little.`],
        ['h3', `持份者在資本結構上的衝突`, `Stakeholder conflicts over capital structure`],
        ['ul', [`<b>股東與債權人</b>：股東可能希望多借錢以提高股本回報；債權人則希望公司保守，以保障還款。`,
                `<b>管理層</b>：管理層的財富和職位與公司綁在一起，可能比分散投資的股東更怕財務困境，因而借得太少；也可能為了避免被收購或為了擴張而改變資本結構。`,
                `<b>其他持份者</b>：員工、客戶和供應商都會因公司負債過高而擔心公司的長期穩定。`],
               [`<b>Shareholders vs lenders</b>: shareholders may want more debt to lift returns on equity; lenders want the company to stay conservative to protect repayment.`,
                `<b>Managers</b>: with wealth and jobs tied to the company, managers may fear distress more than diversified shareholders and borrow too little; they may also change the capital structure to fend off takeovers or to expand.`,
                `<b>Other stakeholders</b>: employees, customers and suppliers all worry about long-run stability if the company is too indebted.`]],
        ['key', `靜態權衡理論：最佳資本結構在邊際稅盾好處等於邊際困境成本之處。啄食順序理論：先用內部資金，再借債，最後才發股。實際資本結構常偏離目標，而且各持份者對借貸多少有不同取態。`,
                `Static trade-off: the optimum is where the marginal tax benefit equals the marginal distress cost. Pecking order: internal funds first, then debt, then equity. Actual structures often stray from the target, and stakeholders differ on how much to borrow.`]
      ]
    }
  ],
  quiz: [
    [`債務 30%、股本 70%；債務稅前成本 8%，稅率 25%，股本成本 12%。WACC 是多少？`, `Debt is 30% and equity 70%; the pre-tax cost of debt is 8%, the tax rate 25% and the cost of equity 12%. What is WACC?`,
      [[`10.8%`, `10.8%`], [`10.2%`, `10.2%`], [`9.0%`, `9.0%`]], 1,
      `0.30 × 8% × 0.75 + 0.70 × 12% = 1.8% + 8.4% = 10.2%。`, `0.30 × 8% × 0.75 + 0.70 × 12% = 1.8% + 8.4% = 10.2%.`],
    [`計算 WACC 時，權重最好用甚麼？`, `What weights are best when computing WACC?`,
      [[`目標資本結構的市值比重`, `Target market-value weights`], [`最近一年的帳面值比重`, `Last year's book-value weights`], [`公司成立時的融資比重`, `The weights at founding`]], 0,
      `如果不知道目標，可以用現時的市值比重或同業平均數。`, `If the target is unknown, use current market weights or the peer average.`],
    [`哪一類公司最可能承擔較多債務？`, `Which company is most likely to carry more debt?`,
      [[`現金流為負的初創科技公司`, `A start-up tech firm with negative cash flow`], [`以專利為主要資產的藥廠`, `A drug maker whose main assets are patents`], [`收入穩定的受規管公用事業`, `A regulated utility with steady revenue`]], 2,
      `穩定的現金流和有形資產支持較高的槓桿。`, `Steady cash flow and tangible assets support more leverage.`],
    [`在沒有稅的 MM 世界中，公司增加借貸會怎樣？`, `In the MM world without taxes, what happens when a firm borrows more?`,
      [[`股本成本上升，WACC 不變`, `The cost of equity rises and WACC is unchanged`], [`股本成本不變，WACC 下降`, `The cost of equity is unchanged and WACC falls`], [`股本成本和 WACC 都下降`, `Both the cost of equity and WACC fall`]], 0,
      `股本成本上升剛好抵銷便宜債務的好處。`, `The rising cost of equity exactly offsets the cheaper debt.`],
    [`沒有稅時，r<sub>0</sub> = 12%，r<sub>d</sub> = 6%，D/E = 1。根據 MM 命題 II，股本成本是多少？`, `Without taxes, r<sub>0</sub> = 12%, r<sub>d</sub> = 6% and D/E = 1. What is the cost of equity under MM Proposition II?`,
      [[`12%`, `12%`], [`18%`, `18%`], [`24%`, `24%`]], 1,
      `12% + (12% − 6%) × 1 = 18%。`, `12% + (12% − 6%) × 1 = 18%.`],
    [`沒有債務的公司價值 500，稅率 30%，公司借入 200。按有企業稅的 MM 理論，公司價值變成多少？`, `An all-equity firm is worth 500 with a 30% tax rate and borrows 200. Under MM with corporate taxes, what is it worth?`,
      [[`500`, `500`], [`640`, `640`], [`560`, `560`]], 2,
      `500 + 0.30 × 200 = 560。`, `500 + 0.30 × 200 = 560.`],
    [`按靜態權衡理論，最佳資本結構在哪裏？`, `Under static trade-off theory, where is the optimal capital structure?`,
      [[`邊際稅盾好處等於邊際困境成本`, `Marginal tax benefit = marginal distress cost`], [`公司完全不借債，只用股本`, `No debt at all, so financed only by equity`], [`公司完全以債務融資`, `Financed entirely with debt, with no equity`]], 0,
      `此時公司價值最高，WACC 最低。`, `Value is highest and WACC lowest there.`],
    [`按啄食順序理論，公司融資的優先次序是甚麼？`, `Under pecking order theory, what is the order of financing?`,
      [[`新股、債務、內部資金`, `New equity, debt, internal funds`], [`內部資金、債務、新股`, `Internal funds, debt, new equity`], [`債務、新股、內部資金`, `Debt, new equity, internal funds`]], 1,
      `發行新股會被視為股價被高估的訊號，所以放在最後。`, `A share issue signals an overpriced stock, so it comes last.`]
  ],
  terms: [
    [`資本結構`, `Capital structure`, `公司以債務和股本融資的比例。`, `The mix of debt and equity a company uses.`],
    [`加權平均資本成本`, `Weighted average cost of capital (WACC)`, `各類資金成本按比重的加權平均。`, `The cost of each source of capital averaged by its weight.`],
    [`稅後債務成本`, `After-tax cost of debt`, `r<sub>d</sub> × (1 − t)，反映利息可以扣稅。`, `r<sub>d</sub> × (1 − t), reflecting that interest is deductible.`],
    [`目標資本結構`, `Target capital structure`, `公司長期希望維持的債務和股本比例。`, `The debt-to-equity mix a firm aims to keep over time.`],
    [`稅盾`, `Tax shield`, `利息扣稅令公司少繳的稅款。`, `Tax saved because interest is deductible.`],
    [`MM 命題 I`, `MM Proposition I`, `沒有稅時資本結構不影響公司價值；有稅時 V<sub>L</sub> = V<sub>U</sub> + tD。`, `Without taxes capital structure does not affect value; with taxes V<sub>L</sub> = V<sub>U</sub> + tD.`],
    [`MM 命題 II`, `MM Proposition II`, `股本成本隨債務與股本比率直線上升。`, `The cost of equity rises linearly with the debt-to-equity ratio.`],
    [`財務困境成本`, `Costs of financial distress`, `公司陷入財務困難時的直接和間接成本。`, `The direct and indirect costs of financial trouble.`],
    [`靜態權衡理論`, `Static trade-off theory`, `以稅盾好處和困境成本的權衡決定最佳資本結構的理論。`, `The theory that the optimum balances tax benefits against distress costs.`],
    [`啄食順序理論`, `Pecking order theory`, `公司先用內部資金、再借債、最後發股的理論。`, `The theory that firms use internal funds, then debt, then equity.`],
    [`最佳資本結構`, `Optimal capital structure`, `令公司價值最高、WACC 最低的資本結構。`, `The structure that maximises value and minimises WACC.`],
    [`槓桿`, `Leverage`, `以債務融資的程度。`, `The extent of financing with debt.`],
    [`資訊不對稱`, `Asymmetric information`, `管理層比投資者更了解公司的情況。`, `Managers knowing more about the firm than investors.`]
  ]
});
