/* CFA Level I · Economics · LM3 — Fiscal Policy (original content) */
IF.addModule({
  id: 'ec3',
  intro: [
    `財政政策是政府透過開支和稅收影響經濟的方法。本單元比較財政政策和貨幣政策，說明財政政策的目標和國債是否值得擔心的爭論，介紹各種財政工具和乘數效應，最後討論實行財政政策的時差和困難，以及怎樣判斷政策是擴張性還是緊縮性。`,
    `Fiscal policy is how government uses spending and taxes to influence the economy. This module compares fiscal and monetary policy, explains fiscal policy's aims and the debate over whether national debt matters, introduces fiscal tools and the multiplier, and closes with the lags and difficulties of carrying out fiscal policy and how to judge whether it is expansionary or contractionary.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`財政政策的目標與國債`, `The aims of fiscal policy and national debt`],
      blocks: [
        ['tbl', {
          head: [[``, ``], [`財政政策`, `Fiscal policy`], [`貨幣政策`, `Monetary policy`]],
          rows: [
            [[`由誰決定`, `Decided by`], [`政府和議會`, `Government and the legislature`], [`中央銀行，通常有運作上的獨立性`, `The central bank, usually operationally independent`]],
            [[`主要工具`, `Main tools`], [`政府開支、稅收和轉移支付`, `Government spending, taxes and transfers`], [`政策利率、公開市場操作、量化寬鬆`, `The policy rate, open market operations, quantitative easing`]],
            [[`決策速度`, `Speed of decision`], [`慢：要經過預算和立法程序`, `Slow: budgets and legislation take time`], [`快：議息會議可以即時決定`, `Fast: a policy meeting can act at once`]],
            [[`可否針對特定群體`, `Can it target groups?`], [`可以，例如針對低收入家庭或某些地區`, `Yes, such as low-income households or regions`], [`難以針對，影響整個經濟`, `Hardly; it affects the whole economy`]]
          ]
        }],
        ['p', `財政政策有三個主要目標：一、穩定總需求，在經濟疲弱時刺激、過熱時降溫；二、重新分配收入和財富，例如累進稅和社會福利；三、分配資源，例如提供公共物品、補貼教育和研究，以及向有害物品徵稅。`,
              `Fiscal policy has three main aims: first, to stabilise aggregate demand, stimulating a weak economy and cooling an overheating one; second, to redistribute income and wealth, through progressive taxes and social benefits; third, to allocate resources, by providing public goods, subsidising education and research, and taxing harmful goods.`],
        ['p', `財政結餘（budget balance）= 政府收入 − 政府開支，負數就是財政赤字。國債（national debt）是過去所有赤字的累積。比較各國時通常看國債相對 GDP 的比率，因為經濟規模越大，承擔債務的能力越強。`,
              `The budget balance = government revenue − government spending; a negative balance is a fiscal deficit. National debt is the accumulation of past deficits. Countries are usually compared by debt relative to GDP, since a larger economy can carry more debt.`],
        ['f', `國債比率的年變動 ≈ (r − g) × 國債比率 − 基本結餘比率`, `r 是國債的名義利率，g 是名義 GDP 增長率；基本結餘是未計利息支出的結餘`, `r is the nominal interest rate on the debt and g nominal GDP growth; the primary balance excludes interest payments`],
        ['ex', `例子：國債比率的走向`, `Example: where the debt ratio is heading`,
              `國債相當於 GDP 的 100%，利率 4%，名義 GDP 增長 3%，基本收支平衡。每年國債比率約上升 (4% − 3%) × 100% = 1 個百分點。要令比率穩定，政府需要相當於 GDP 1% 的基本盈餘。如果增長率高於利率，即使有少量基本赤字，比率也可以下降。`,
              `Debt equals 100% of GDP, the interest rate is 4%, nominal GDP grows 3% and the primary budget balances. The debt ratio rises by about (4% − 3%) × 100% = 1 percentage point a year. To hold it steady the government needs a primary surplus of 1% of GDP. If growth exceeds the interest rate, the ratio can fall even with a small primary deficit.`],
        ['tbl', {
          head: [[`擔心國債過高的理由`, `Reasons to worry about high debt`], [`不必過分擔心的理由`, `Reasons not to worry too much`]],
          rows: [
            [[`將來要加稅，削弱工作和投資的誘因`, `Future tax rises weaken incentives to work and invest`], [`如果國債主要由本國居民持有，利息是國內的轉移`, `If residents hold most of it, interest is a transfer within the country`]],
            [[`政府借貸推高利率，排擠私人投資`, `Government borrowing lifts rates and crowds out private investment`], [`如果用於基建等有生產力的投資，可以提高將來的產出`, `Spent on productive investment such as infrastructure, it raises future output`]],
            [[`投資者可能失去信心，令借貸成本急升甚至違約`, `Investors may lose confidence, sending borrowing costs up or causing default`], [`李嘉圖等價：家庭可能預期將來加稅而增加儲蓄，抵銷影響`, `Ricardian equivalence: households may save more in expectation of future taxes, offsetting the effect`]],
            [[`如果由中央銀行印錢支付，可能引發通脹`, `If the central bank prints money to pay for it, inflation may follow`], [`經濟衰退時，借貸支持需求可以避免更大的損失`, `In a recession, borrowing to support demand can prevent larger losses`]]
          ]
        }],
        ['ca', `加拿大的財政政策由聯邦和省政府共同負責；醫療和教育等大額開支主要由省政府承擔。就業保險（Employment Insurance）在失業上升時自動增加支出，是重要的自動穩定器。`,
               `In Canada fiscal policy is shared between the federal and provincial governments, with large items such as health care and education mainly provincial. Employment Insurance pays out more automatically when unemployment rises, an important automatic stabiliser.`],
        ['key', `財政政策用開支和稅收穩定需求、重新分配收入和分配資源；國債比率的走向取決於利率與增長的差距和基本結餘。`,
                `Fiscal policy uses spending and taxes to stabilise demand, redistribute income and allocate resources; the path of the debt ratio depends on the gap between interest rates and growth and on the primary balance.`]
      ]
    },
    {
      id: 'l2',
      title: [`財政工具與乘數`, `Fiscal tools and the multiplier`],
      blocks: [
        ['tbl', {
          head: [[`工具`, `Tool`], [`例子`, `Examples`], [`特點`, `Features`]],
          rows: [
            [[`轉移支付`, `Transfer payments`], [`退休金、失業救濟、兒童福利`, `Pensions, unemployment benefits, child benefits`], [`重新分配收入；不計入 GDP 中的政府購買`, `Redistribute income; not counted as government purchases in GDP`]],
            [[`經常開支`, `Current spending`], [`公務員薪酬、日常的物品和服務`, `Public sector pay, day-to-day goods and services`], [`提供公共服務`, `Provide public services`]],
            [[`資本開支`, `Capital spending`], [`道路、鐵路、學校和醫院`, `Roads, railways, schools and hospitals`], [`提高長期生產力，但規劃和興建需時`, `Raise long-run productivity, but take time to plan and build`]],
            [[`直接稅`, `Direct taxes`], [`個人入息稅、企業稅、資本增值稅、財產稅`, `Personal income, corporate, capital gains and property taxes`], [`可以按收入累進，有再分配作用；改動需要立法`, `Can be progressive and redistribute; changes need legislation`]],
            [[`間接稅`, `Indirect taxes`], [`銷售稅（例如 GST、HST）、煙酒和燃油稅`, `Sales taxes (such as GST and HST), excise on tobacco, alcohol and fuel`], [`可以較快調整，亦可改變行為，例如減少吸煙`, `Can be adjusted quickly and can change behaviour, such as discouraging smoking`]]
          ]
        }],
        ['p', `好的稅制有四個特點：簡單（容易遵從和執行）、有效率（盡量少扭曲經濟決定）、公平（同等收入交同等稅的橫向公平，以及收入較高者交較多稅的縱向公平），以及足夠（收入足以支付開支）。`,
              `A good tax system has four features: simplicity (easy to comply with and enforce), efficiency (distorting economic choices as little as possible), fairness (horizontal: equal incomes pay equal tax; vertical: higher incomes pay more) and sufficiency (raising enough to cover spending).`],
        ['h3', `乘數效應`, `The multiplier`],
        ['p', `政府多花一元，收到這一元的人會把部分用於消費，成為另一些人的收入，如此循環，令 GDP 的增幅大於最初的開支。每一輪新增收入中用於消費的比例是邊際消費傾向 c，但稅率 t 會令可支配收入減少：`,
              `When the government spends an extra dollar, those who receive it spend part of it, which becomes others' income, and so on, so GDP rises by more than the initial spending. The share of each round of new income that is spent is the marginal propensity to consume c, but a tax rate t trims disposable income:`],
        ['f', `財政乘數 = 1 ÷ [1 − c(1 − t)]`, `c 是邊際消費傾向，t 是稅率`, `c is the marginal propensity to consume and t the tax rate`],
        ['ex', `例子：100 億元的基建開支`, `Example: $10 billion of infrastructure spending`,
              `邊際消費傾向 0.8，稅率 25%。乘數 = 1 ÷ (1 − 0.8 × 0.75) = 2.5，GDP 增加約 250 億元。稅收隨 GDP 自動增加 0.25 × 250 = 62.5 億元，所以財政赤字只增加約 37.5 億元。若改為減少 100 億元定額稅，第一輪只有 80 億元被消費，GDP 增加 0.8 × 2.5 × 100 = 200 億元，效果比直接開支小。`,
              `With a marginal propensity to consume of 0.8 and a 25% tax rate, the multiplier = 1 ÷ (1 − 0.8 × 0.75) = 2.5, so GDP rises by about $25 billion. Tax revenue rises automatically by 0.25 × 25 = $6.25 billion, so the deficit widens by only about $3.75 billion. A $10 billion lump-sum tax cut instead has only $8 billion spent in the first round, raising GDP by 0.8 × 2.5 × 10 = $20 billion, less than the spending would.`],
        ['w', 'fiscal', { mpc: 0.8, t: 25, dg: 10, dt: 0 }],
        ['p', `如果開支和稅收同時增加相同金額（平衡預算），在沒有比例稅的簡單模型中，GDP 會增加與開支相同的金額，即平衡預算乘數等於 1：開支的第一輪全數成為需求，但加稅只減少 c 比例的消費。在計算器中把稅率設為 0，並令兩個變動相等，就可以驗證。`,
              `If spending and taxes rise by the same amount (a balanced budget), then in the simple model without a proportional tax GDP rises by the amount of the spending: the balanced budget multiplier is 1. The spending all becomes demand in the first round, while the tax rise cuts consumption by only the fraction c. Set the tax rate to 0 and make the two changes equal in the calculator to check.`],
        ['p', `自動穩定器（automatic stabilizers）例如累進稅和失業救濟，不需要新的決定，就會在經濟轉差時減少稅收、增加支出，在經濟過熱時相反；酌情政策（discretionary policy）則是政府主動改變開支或稅率。`,
              `Automatic stabilisers, such as progressive taxes and unemployment benefits, need no new decisions: tax receipts fall and spending rises when the economy weakens, and the reverse when it overheats. Discretionary policy is the government actively changing spending or tax rates.`],
        ['key', `財政工具包括轉移支付、經常和資本開支、直接和間接稅；乘數 = 1 ÷ [1 − c(1 − t)]，邊際消費傾向越高、稅率越低，乘數越大。`,
                `Fiscal tools include transfers, current and capital spending, and direct and indirect taxes; the multiplier = 1 ÷ [1 − c(1 − t)], larger with a higher propensity to consume and a lower tax rate.`]
      ]
    },
    {
      id: 'l3',
      title: [`實行財政政策：取向、時差和困難`, `Carrying out fiscal policy: stance, lags and difficulties`],
      blocks: [
        ['p', `實際的財政結餘會隨經濟周期自動變化：衰退時稅收減少、福利開支增加，赤字擴大；繁榮時相反。所以不能單看赤字判斷政府的政策取向。結構性預算結餘（structural budget balance，又稱周期調整結餘）估計經濟處於潛在產出時的結餘，剔除了周期的影響。`,
              `The actual budget balance moves with the cycle by itself: in a recession taxes fall and benefit spending rises, widening the deficit, and the reverse in a boom. So the deficit alone does not show the government's stance. The structural (cyclically adjusted) budget balance estimates the balance with the economy at potential output, removing the cycle's effect.`],
        ['ul', [`結構性結餘下降（結構性赤字擴大）：擴張性的酌情政策。`,
                `結構性結餘上升（結構性赤字收窄）：緊縮性的酌情政策。`,
                `只有實際赤字擴大、結構性結餘不變：只是自動穩定器在發揮作用，酌情政策取向中性。`],
               [`A falling structural balance (a wider structural deficit): expansionary discretionary policy.`,
                `A rising structural balance (a narrower structural deficit): contractionary discretionary policy.`,
                `Only the actual deficit widening with the structural balance unchanged: just the automatic stabilisers at work, with a neutral discretionary stance.`]],
        ['tbl', {
          head: [[`時差`, `Lag`], [`意思`, `Meaning`]],
          rows: [
            [[`認知時差`, `Recognition lag`], [`察覺經濟需要政策介入所需的時間；數據有延遲，而且經常修訂`, `The time to realise policy is needed; data arrive late and are often revised`]],
            [[`行動時差`, `Action lag`], [`制定預算、通過立法和推行措施的時間`, `The time to draw up a budget, pass legislation and put measures in place`]],
            [[`影響時差`, `Impact lag`], [`措施推行後，對經濟產生作用所需的時間`, `The time for measures, once in place, to affect the economy`]]
          ]
        }],
        ['ul', [`<b>難以判斷經濟狀況</b>：潛在產出本身是估計，可能誤判經濟其實已經接近全民就業。`,
                `<b>排擠效應</b>（crowding out）：政府借貸增加會推高利率，減少私人投資，抵銷部分刺激作用；經濟接近全民就業時最明顯。`,
                `<b>李嘉圖等價</b>（Ricardian equivalence）：如果家庭預期今天的減稅將來要以加稅償還，可能把減稅儲起，令效果大減。`,
                `<b>供應限制</b>：經濟已經全民就業時，刺激只會推高通脹，而不是增加產出。`,
                `<b>債務和政治限制</b>：債務高企限制了政策空間；政治上加開支和減稅容易，削減開支和加稅困難，令赤字傾向持續。`],
              [`<b>Reading the economy is hard</b>: potential output is itself an estimate, so the economy may be closer to full employment than thought.`,
               `<b>Crowding out</b>: more government borrowing lifts interest rates and cuts private investment, offsetting part of the stimulus; most marked near full employment.`,
               `<b>Ricardian equivalence</b>: if households expect today's tax cut to be repaid by future tax rises, they may save it, sharply reducing its effect.`,
               `<b>Supply limits</b>: with the economy at full employment, stimulus raises inflation rather than output.`,
               `<b>Debt and politics</b>: high debt leaves less room to act, and since raising spending and cutting taxes is politically easier than the reverse, deficits tend to persist.`]],
        ['w', 'sort', {
          cats: [[`擴張性`, `Expansionary`], [`緊縮性`, `Contractionary`]],
          items: [
            { t: [`調低個人入息稅率`, `Cutting personal income tax rates`], c: 0, x: [`可支配收入增加，消費上升。`, `Disposable income and consumption rise.`] },
            { t: [`提高銷售稅`, `Raising the sales tax`], c: 1, x: [`物價上升，實質消費減少。`, `Prices rise and real spending falls.`] },
            { t: [`增加基建開支`, `More infrastructure spending`], c: 0, x: [`政府購買直接增加總需求。`, `Government purchases add directly to demand.`] },
            { t: [`削減轉移支付`, `Cutting transfer payments`], c: 1, x: [`受助家庭的收入和消費減少。`, `Recipients' income and spending fall.`] },
            { t: [`延長失業救濟的領取期`, `Extending unemployment benefits`], c: 0, x: [`轉移支付增加，支持消費。`, `More transfers support spending.`] },
            { t: [`結構性預算盈餘擴大`, `A larger structural budget surplus`], c: 1, x: [`剔除周期影響後，政府抽走更多需求。`, `After removing the cycle, government is taking more demand out.`] }
          ]
        }],
        ['key', `用結構性預算結餘的變動判斷酌情政策取向；財政政策受認知、行動和影響時差，以及排擠效應、李嘉圖等價和供應限制等困難影響。`,
                `Judge the discretionary stance by changes in the structural balance; fiscal policy faces recognition, action and impact lags and difficulties such as crowding out, Ricardian equivalence and supply limits.`]
      ]
    }
  ],
  quiz: [
    [`以下哪一項是財政政策工具？`, `Which of these is a fiscal policy tool?`,
      [[`調整入息稅率`, `Changing income tax rates`], [`調整政策利率`, `Changing the policy interest rate`], [`公開市場操作`, `Open market operations`]], 0,
      `稅收和政府開支是財政工具；利率和公開市場操作屬貨幣政策。`, `Taxes and spending are fiscal tools; rates and open market operations are monetary.`],
    [`轉移支付有甚麼特點？`, `What is true of transfer payments?`,
      [[`它們是政府購買的物品和服務`, `They are government purchases of goods and services`], [`重新分配收入，不屬於政府購買`, `They move income and are not government purchases`], [`它們是政府徵收的一種間接稅`, `They are a kind of indirect tax the state collects`]], 1,
      `例如退休金和失業救濟，只是把收入由一些人轉給另一些人。`, `Pensions and unemployment benefits move income from some people to others.`],
    [`哪一類稅最能較快調整並改變行為？`, `Which taxes can be changed fastest and can alter behaviour?`,
      [[`銷售稅、煙酒稅等間接稅`, `Indirect taxes such as sales and excise taxes`], [`個人入息稅等直接稅`, `Direct taxes such as personal income tax`], [`企業利得稅和資本增值稅`, `Corporate income and capital gains taxes`]], 0,
      `間接稅較易調整，並可以直接改變對煙酒等物品的需求。`, `They are easier to change and directly affect demand for goods like tobacco.`],
    [`邊際消費傾向 0.9，沒有稅收。財政乘數是多少？`, `The marginal propensity to consume is 0.9 and there are no taxes. What is the fiscal multiplier?`,
      [[`0.9`, `0.9`], [`1.9`, `1.9`], [`10.0`, `10.0`]], 2,
      `1 ÷ (1 − 0.9) = 10。`, `1 ÷ (1 − 0.9) = 10.`],
    [`結構性預算結餘下降，代表甚麼？`, `A falling structural budget balance indicates…`,
      [[`擴張性的酌情政策`, `expansionary discretionary policy`], [`緊縮性的酌情政策`, `contractionary discretionary policy`], [`只有自動穩定器在運作`, `only automatic stabilisers at work`]], 0,
      `剔除周期影響後赤字擴大，代表政府主動放寬。`, `A wider deficit after removing the cycle means the government chose to loosen.`],
    [`排擠效應是指甚麼？`, `What is crowding out?`,
      [[`中央銀行在市場購買政府債券`, `The central bank buying up government bonds in the market`], [`減稅令家庭消費上升`, `A tax cut lifting household consumption spending`], [`政府借貸推高利率，減少私人投資`, `Government borrowing lifting rates and cutting private investment`]], 2,
      `政府與私人部門爭奪資金，令利率上升。`, `The government competes with the private sector for funds, pushing rates up.`],
    [`按李嘉圖等價，以借貸支付的減稅會有甚麼效果？`, `Under Ricardian equivalence, what does a debt-financed tax cut do?`,
      [[`效果比同額增加開支更大`, `It works better than more spending`], [`效果很小：家庭會儲起減稅`, `Little, as households save the tax cut`], [`會令市場利率明顯下跌`, `It pushes interest rates down`]], 1,
      `家庭預期將來要加稅償還，所以增加儲蓄。`, `Households expect future taxes to repay it and save more.`],
    [`國債是 GDP 的 80%，利率 5%，名義增長 3%，基本收支平衡。國債比率每年大約怎樣變動？`, `Debt is 80% of GDP, the interest rate 5% and nominal growth 3%, with a balanced primary budget. How does the debt ratio change each year?`,
      [[`上升約 1.6 個百分點`, `It rises about 1.6 percentage points`], [`下降約 1.6 個百分點`, `It falls about 1.6 percentage points`], [`維持不變`, `It stays unchanged`]], 0,
      `(5% − 3%) × 80% = 1.6 個百分點。`, `(5% − 3%) × 80% = 1.6 percentage points.`]
  ],
  terms: [
    [`財政政策`, `Fiscal policy`, `政府以開支和稅收影響經濟。`, `Government use of spending and taxes to influence the economy.`],
    [`財政結餘`, `Budget balance`, `政府收入減政府開支；負數是赤字。`, `Government revenue minus spending; negative means a deficit.`],
    [`國債`, `National debt`, `過去財政赤字的累積。`, `The accumulation of past budget deficits.`],
    [`基本結餘`, `Primary balance`, `未計利息支出的財政結餘。`, `The budget balance before interest payments.`],
    [`轉移支付`, `Transfer payments`, `政府向個人支付、沒有換取物品或服務的款項。`, `Government payments to individuals in exchange for no goods or services.`],
    [`資本開支`, `Capital spending`, `政府在基建等長期資產上的開支。`, `Government spending on long-lived assets such as infrastructure.`],
    [`直接稅`, `Direct taxes`, `向收入、利潤和財富徵收的稅。`, `Taxes on income, profits and wealth.`],
    [`間接稅`, `Indirect taxes`, `向物品和服務的消費徵收的稅。`, `Taxes on spending on goods and services.`],
    [`財政乘數`, `Fiscal multiplier`, `GDP 變動相對財政變動的倍數。`, `The change in GDP per unit of fiscal change.`],
    [`平衡預算乘數`, `Balanced budget multiplier`, `開支和稅收同額增加時對 GDP 的影響；簡單模型中等於 1。`, `The GDP effect of equal rises in spending and taxes; 1 in the simple model.`],
    [`自動穩定器`, `Automatic stabilizers`, `不需新決定就會隨周期反向調節需求的稅收和開支。`, `Taxes and spending that lean against the cycle with no new decisions.`],
    [`酌情財政政策`, `Discretionary fiscal policy`, `政府主動改變開支或稅率。`, `The government actively changing spending or tax rates.`],
    [`結構性預算結餘`, `Structural budget balance`, `經濟處於潛在產出時的財政結餘。`, `The budget balance with the economy at potential output.`],
    [`排擠效應`, `Crowding out`, `政府借貸推高利率、減少私人投資。`, `Government borrowing raising rates and reducing private investment.`],
    [`李嘉圖等價`, `Ricardian equivalence`, `家庭預期將來加稅而儲起減稅，令財政刺激失效的觀點。`, `The view that households save tax cuts in expectation of future taxes, blunting fiscal stimulus.`]
  ]
});
