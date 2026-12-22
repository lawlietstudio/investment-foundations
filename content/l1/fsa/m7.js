/* CFA Level I · Financial Statement Analysis · LM7 — Analysis of Long-Term Assets (original content) */
IF.addModule({
  id: 'fsa7',
  intro: [
    `長期資產包括物業、廠房及設備、無形資產和商譽，它們在多於一個期間內為公司帶來利益。本單元說明支出何時資本化、何時列作開支，比較不同的折舊方法，介紹減值和終止確認，最後討論 IFRS 的重估模式，以及用來評估資產新舊程度的比率。`,
    `Long-term assets, such as property, plant and equipment, intangible assets and goodwill, benefit a company over more than one period. This module explains when spending is capitalised and when it is expensed, compares depreciation methods, covers impairment and derecognition, and closes with the IFRS revaluation model and ratios that gauge how old the assets are.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`資本化還是列作開支`, `Capitalising or expensing`],
      blocks: [
        ['p', `預期在多於一個期間帶來利益的支出要資本化（capitalise），即列作資產，日後再以折舊或攤銷分攤到各期；只在本期帶來利益的支出則列作開支（expense）。物業、廠房及設備的成本包括購買價、運費、安裝和測試等使資產可以投入使用的成本；日常維修列作開支，延長資產壽命或提升效能的改良則資本化。`,
              `Spending expected to benefit more than one period is capitalised, recorded as an asset and spread over later periods through depreciation or amortisation; spending that benefits only the current period is expensed. The cost of property, plant and equipment includes the purchase price, delivery, installation, testing and other costs of making it ready for use; routine repairs are expensed, while improvements that extend its life or capacity are capitalised.`],
        ['tbl', {
          head: [[`影響`, `Effect`], [`資本化`, `Capitalising`], [`列作開支`, `Expensing`]],
          rows: [
            [[`第一年的淨利潤`, `First-year net income`], [`較高（只計折舊）`, `Higher (only depreciation)`], [`較低（全數列作開支）`, `Lower (the whole amount)`]],
            [[`以後年度的淨利潤`, `Net income in later years`], [`較低（每年計折舊）`, `Lower (depreciation each year)`], [`較高`, `Higher`]],
            [[`總資產和股東權益`, `Total assets and equity`], [`較高`, `Higher`], [`較低`, `Lower`]],
            [[`利潤的波動`, `Earnings volatility`], [`較平穩`, `Smoother`], [`較大`, `Greater`]],
            [[`經營現金流`, `Operating cash flow`], [`較高（支出列入投資活動）`, `Higher (the outflow goes to investing)`], [`較低（支出列入經營活動）`, `Lower (the outflow is in operating)`]],
            [[`總現金流`, `Total cash flow`], [`相同（未計稅務影響）`, `The same (ignoring tax effects)`], [`相同`, `The same`]]
          ]
        }],
        ['warn', `只看經營現金流比較公司。一間把大量開支資本化的公司，經營現金流會看來較高，因為那些支出被列入投資活動。比較時應看自由現金流，即扣除資本開支之後的數字。`,
                 `Comparing companies on operating cash flow alone. A company that capitalises a lot will show higher operating cash flow because the spending sits in investing. Compare free cash flow, after capital spending, instead.`],
        ['h3', `資本化的利息`, `Capitalised interest`],
        ['p', `為興建需要長時間才可使用的資產（例如自用的廠房）而借錢，建造期間的利息要資本化，計入資產的成本，日後透過折舊列作開支。結果是建造期間的利息開支較低、利息覆蓋率較高。分析員計算利息覆蓋率時，常把資本化的利息加回利息開支；而在現金流量表上，資本化的利息屬於投資活動的流出，可以重新歸入經營（或融資）活動。`,
              `When a company borrows to build an asset that takes a long time to be ready, such as its own plant, interest during construction is capitalised into the asset's cost and expensed later through depreciation. Interest expense is lower and interest coverage higher during construction. Analysts often add capitalised interest back to interest expense when computing coverage, and since it appears as an investing outflow, they may reclassify it to operating (or financing) cash flow.`],
        ['h3', `無形資產`, `Intangible assets`],
        ['ul', [`<b>購入的無形資產</b>：以成本入帳。`,
                `<b>在業務合併中取得的無形資產</b>：以公允價值入帳，餘額為商譽。`,
                `<b>自行開發的無形資產</b>：IFRS 下，研究階段的支出列作開支；開發階段的支出在符合條件時（例如技術上可行、有意圖和能力完成、能產生未來經濟利益）資本化。US GAAP 下，研究和開發支出一般全數列作開支，只有軟件開發成本在達到一定階段後可以資本化。`],
               [`<b>Purchased intangibles</b>: recorded at cost.`,
                `<b>Intangibles acquired in a business combination</b>: recorded at fair value, with the remainder going to goodwill.`,
                `<b>Internally developed intangibles</b>: under IFRS, research costs are expensed and development costs are capitalised once criteria are met, such as technical feasibility, the intention and ability to complete it, and probable future benefits. Under US GAAP, research and development is generally expensed, except software development costs after a set stage.`]],
        ['key', `資本化令第一年的利潤、資產和經營現金流較高，以後年度的利潤較低；總現金流不變。建造期間的利息要資本化。IFRS 下開發支出在符合條件時資本化；US GAAP 下研發一般列作開支。`,
                `Capitalising raises first-year profit, assets and operating cash flow and lowers later profit; total cash flow is unchanged. Interest during construction is capitalised. IFRS capitalises qualifying development costs; US GAAP generally expenses R&amp;D.`]
      ]
    },
    {
      id: 'l2',
      title: [`折舊和攤銷`, `Depreciation and amortisation`],
      blocks: [
        ['tbl', {
          head: [[`方法`, `Method`], [`每年折舊`, `Annual charge`], [`特點`, `Features`]],
          rows: [
            [[`直線法`, `Straight-line`], [`(成本 − 剩餘價值) ÷ 可用年期`, `(Cost − residual value) ÷ useful life`], [`每年相同，最常用`, `The same every year; the most common`]],
            [[`雙倍餘額遞減法`, `Double-declining balance`], [`(2 ÷ 可用年期) × 年初帳面值`, `(2 ÷ useful life) × opening carrying amount`], [`早期折舊較多，屬加速折舊`, `Larger charges early on; an accelerated method`]],
            [[`工作量法`, `Units of production`], [`(成本 − 剩餘價值) × 本期產量 ÷ 總產量`, `(Cost − residual value) × output this period ÷ total expected output`], [`隨使用量改變，適合礦場和機器`, `Varies with use; suits mines and machines`]]
          ]
        }],
        ['p', `雙倍餘額遞減法在計算時不扣除剩餘價值，但帳面值不能低於剩餘價值。加速折舊令早期的利潤較低、後期較高；與直線法相比，總折舊額相同，只是時間分佈不同。`,
              `Double-declining balance ignores residual value in the calculation, but the carrying amount may not fall below it. Accelerated depreciation lowers early profit and raises later profit; total depreciation is the same as straight-line, just spread differently over time.`],
        ['w', 'dep', { cost: 10000, res: 1000, life: 5, mult: 2 }],
        ['ex', `例子：工作量法`, `Example: units of production`,
              `一部機器成本 50,000，剩餘價值 5,000，估計總產量 90,000 件。今年生產了 18,000 件，折舊 = (50,000 − 5,000) × 18,000 ÷ 90,000 = 9,000。`,
              `A machine costs 50,000, has a residual value of 5,000 and is expected to produce 90,000 units. It produced 18,000 units this year, so depreciation = (50,000 − 5,000) × 18,000 ÷ 90,000 = 9,000.`],
        ['p', `IFRS 要求組件折舊（component depreciation）：資產中成本重大、可用年期不同的部分要分開折舊，例如飛機的機身和引擎。US GAAP 容許但較少採用。可用年期和剩餘價值都是估計，改變時未來適用。延長可用年期或提高剩餘價值都會減少每年折舊、提高利潤，分析員要與同業比較這些估計。`,
              `IFRS requires component depreciation: significant parts with different lives are depreciated separately, such as an aircraft's airframe and engines. US GAAP allows it but it is rarely used. Useful lives and residual values are estimates, and changes apply prospectively. Longer lives or higher residual values cut annual depreciation and lift profit, so analysts compare these estimates with peers'.`],
        ['p', `有確定年期的無形資產要攤銷，通常用直線法；沒有確定年期的無形資產和商譽不攤銷，但要定期測試減值。`,
              `Finite-lived intangibles are amortised, usually straight-line; indefinite-lived intangibles and goodwill are not amortised but are tested for impairment regularly.`],
        ['key', `直線法每年折舊相同；雙倍餘額遞減法早期較多；工作量法隨使用量改變。IFRS 要求組件折舊。估計的改變未來適用；有確定年期的無形資產要攤銷。`,
                `Straight-line gives equal charges, double-declining balance front-loads them, and units of production follows use. IFRS requires component depreciation. Estimate changes are prospective; finite-lived intangibles are amortised.`]
      ]
    },
    {
      id: 'l3',
      title: [`減值和終止確認`, `Impairment and derecognition`],
      blocks: [
        ['p', `當資產的帳面值高於可以收回的金額，就要減值（impairment）。IFRS 和 US GAAP 的做法不同：`, `When an asset's carrying amount exceeds what can be recovered, it must be impaired. IFRS and US GAAP differ:`],
        ['tbl', {
          head: [[``, ``], [`IFRS`, `IFRS`], [`US GAAP（持作使用的資產）`, `US GAAP (assets held for use)`]],
          rows: [
            [[`何時測試`, `When to test`], [`每個報告日評估有沒有減值跡象；有跡象才測試`, `Assess indicators at each reporting date and test if there are any`], [`有事件或情況顯示帳面值可能收不回時`, `When events suggest the carrying amount may not be recoverable`]],
            [[`測試方法`, `Test`], [`帳面值是否高於可收回金額，即公允價值減出售成本與使用價值兩者中的較高者`, `Carrying amount above the recoverable amount, the higher of fair value less costs to sell and value in use`], [`先做可收回性測試：未折現的未來現金流是否低於帳面值`, `First a recoverability test: are undiscounted future cash flows below the carrying amount?`]],
            [[`減值額`, `Loss`], [`帳面值 − 可收回金額`, `Carrying amount − recoverable amount`], [`帳面值 − 公允價值`, `Carrying amount − fair value`]],
            [[`撥回`, `Reversal`], [`可以撥回（商譽除外）`, `Allowed (except for goodwill)`], [`不可撥回`, `Not allowed`]]
          ]
        }],
        ['p', `由於 US GAAP 以未折現現金流做第一步測試，同一項資產在 IFRS 下可能要減值，在 US GAAP 下卻不用。下面的計算器以相同的數字比較兩者。`,
              `Because US GAAP's first step uses undiscounted cash flows, the same asset may be impaired under IFRS but not under US GAAP. The calculator below compares both with the same numbers.`],
        ['w', 'impair', { ca: 1000, und: 1050, viu: 880, fv: 860, cts: 20 }],
        ['p', `減值是非現金開支，不影響當期的現金流，但會降低資產和權益，並令日後的折舊減少、利潤提高。減值的時間和金額有很大判斷空間，公司可能在業績已經很差的年份一次過大額減值（俗稱「洗大澡」，big bath），為日後的利潤鋪路。`,
              `An impairment is a non-cash charge: it does not affect cash flow in the period, but it lowers assets and equity and reduces future depreciation, lifting later profit. Timing and size involve a lot of judgement, and companies sometimes take a huge write-down in an already bad year (a "big bath") to flatter later earnings.`],
        ['h3', `持有待售和終止確認`, `Held for sale and derecognition`],
        ['p', `決定出售的長期資產會重新分類為持有待售（held for sale），停止折舊，並以帳面值與公允價值減出售成本兩者中的較低者計量。資產出售時，出售所得減帳面值就是收益或虧損；如果資產被放棄，帳面值全數列作虧損。`,
              `Long-term assets the company has decided to sell are reclassified as held for sale, stop being depreciated, and are measured at the lower of carrying amount and fair value less costs to sell. On sale, proceeds minus carrying amount is the gain or loss; if an asset is abandoned, its whole carrying amount is a loss.`],
        ['key', `IFRS 以可收回金額測試減值，可以撥回；US GAAP 先以未折現現金流測試可收回性，減值額 = 帳面值 − 公允價值，不可撥回。持有待售的資產停止折舊。出售的收益或虧損 = 出售所得 − 帳面值。`,
                `IFRS tests impairment against the recoverable amount and allows reversals; US GAAP first tests recoverability with undiscounted cash flows, books carrying amount − fair value, and forbids reversals. Assets held for sale are not depreciated. Gain or loss on sale = proceeds − carrying amount.`]
      ]
    },
    {
      id: 'l4',
      title: [`重估模式和長期資產的分析`, `The revaluation model and analysing long-term assets`],
      blocks: [
        ['p', `IFRS 容許以重估模式（revaluation model）計量物業、廠房及設備，即以重估日的公允價值減其後的累計折舊列示。重估增值計入其他全面收益，累積為權益中的重估盈餘；如果是撥回以前計入損益的減值，則先計入損益。重估減值計入損益，但如果有該資產的重估盈餘，就先從盈餘中扣除。US GAAP 不容許把物業、廠房及設備向上重估。`,
              `IFRS allows the revaluation model for property, plant and equipment: fair value at the revaluation date less later accumulated depreciation. An increase goes to other comprehensive income and builds a revaluation surplus in equity, except that it first goes to profit or loss to the extent it reverses an earlier loss there. A decrease goes to profit or loss, except that it first reduces any revaluation surplus on that asset. US GAAP does not allow upward revaluation of PP&amp;E.`],
        ['p', `投資物業（為賺取租金或增值而持有的物業）在 IFRS 下可以選擇成本模式或公允價值模式；採用公允價值模式時，價值變動直接計入損益，而且不計折舊。`,
              `Investment property, held to earn rent or appreciation, can be carried at cost or fair value under IFRS; under the fair value model, changes go straight to profit or loss and there is no depreciation.`],
        ['h3', `分析資產的新舊程度`, `How old are the assets?`],
        ['tbl', {
          head: [[`比率`, `Ratio`], [`公式`, `Formula`]],
          rows: [
            [[`固定資產周轉率`, `Fixed asset turnover`], [`收入 ÷ 平均物業、廠房及設備淨值`, `Revenue ÷ average net PP&amp;E`]],
            [[`平均已使用年期`, `Average age`], [`累計折舊 ÷ 每年折舊開支`, `Accumulated depreciation ÷ annual depreciation expense`]],
            [[`平均剩餘年期`, `Average remaining life`], [`物業、廠房及設備淨值 ÷ 每年折舊開支`, `Net PP&amp;E ÷ annual depreciation expense`]],
            [[`總可用年期`, `Total useful life`], [`物業、廠房及設備原值 ÷ 每年折舊開支`, `Gross PP&amp;E ÷ annual depreciation expense`]]
          ]
        }],
        ['ex', `例子：資產的平均年期`, `Example: the average age of assets`,
              `物業、廠房及設備原值 1,000，累計折舊 400，每年折舊 100（直線法，剩餘價值為零）。平均已使用年期 = 400 ÷ 100 = 4 年；平均剩餘年期 = 600 ÷ 100 = 6 年；總可用年期 = 1,000 ÷ 100 = 10 年。同業的平均已使用年期如果只有 2 年，這間公司可能很快要大量更新設備，將來的資本開支會增加。`,
              `Gross PP&amp;E is 1,000, accumulated depreciation 400 and annual depreciation 100 (straight-line, no residual value). Average age = 400 ÷ 100 = 4 years; average remaining life = 600 ÷ 100 = 6 years; total useful life = 1,000 ÷ 100 = 10 years. If peers' average age is only 2 years, this company may soon need to replace a lot of equipment, raising future capital spending.`],
        ['p', `固定資產周轉率高，可能代表資產運用有效率，也可能只是資產老舊、帳面值低。資本開支與折舊的比例長期低於 1，代表公司投資不足以維持資產。這些比率都以估計為基礎，而且會受收購和減值影響，只能作大概的參考。`,
              `High fixed asset turnover may mean efficient use, or just old assets with low carrying amounts. Capital spending persistently below depreciation suggests the company is not investing enough to maintain its asset base. These ratios rest on estimates and are distorted by acquisitions and impairments, so treat them as rough guides.`],
        ['key', `IFRS 容許以重估模式計量物業、廠房及設備，增值一般計入其他全面收益；US GAAP 不容許向上重估。平均已使用年期 = 累計折舊 ÷ 折舊開支；平均剩餘年期 = 淨值 ÷ 折舊開支。`,
                `IFRS allows the revaluation model for PP&amp;E, with increases usually going to OCI; US GAAP forbids upward revaluation. Average age = accumulated depreciation ÷ depreciation expense; average remaining life = net PP&amp;E ÷ depreciation expense.`]
      ]
    }
  ],
  quiz: [
    [`與列作開支相比，把一項支出資本化會令第一年的甚麼較高？`, `Compared with expensing, capitalising a cost makes what higher in the first year?`,
      [[`經營現金流`, `Operating cash flow`], [`利潤的波動`, `Earnings volatility`], [`總現金流`, `Total cash flow`]], 0,
      `支出被列入投資活動；總現金流則不變。`, `The outflow goes to investing; total cash flow is unchanged.`],
    [`建造期間資本化的利息，對該期的利息覆蓋率有甚麼影響？`, `What does capitalising interest during construction do to that period's interest coverage?`,
      [[`降低`, `Lowers it`], [`提高`, `Raises it`], [`沒有影響`, `Has no effect`]], 1,
      `利息開支較低，覆蓋率因而較高。`, `Interest expense is lower, so coverage is higher.`],
    [`IFRS 下，自行開發新產品的開發階段支出應怎樣處理？`, `Under IFRS, how are development-stage costs for a new product treated?`,
      [[`無論情況如何，一律列作開支`, `Always expensed, whatever happens`], [`計入商譽，每年測試減值`, `Added to goodwill and tested yearly`], [`符合條件時資本化`, `Capitalised once criteria are met`]], 2,
      `研究階段的支出則一律列作開支。`, `Research-stage costs are always expensed.`],
    [`成本 20,000，剩餘價值 2,000，可用年期 4 年。雙倍餘額遞減法的第一年折舊是多少？`, `Cost is 20,000, residual value 2,000 and life 4 years. What is first-year double-declining-balance depreciation?`,
      [[`10,000`, `10,000`], [`9,000`, `9,000`], [`4,500`, `4,500`]], 0,
      `(2 ÷ 4) × 20,000 = 10,000；計算時不扣剩餘價值。`, `(2 ÷ 4) × 20,000 = 10,000; residual value is ignored in the calculation.`],
    [`帳面值 500、未折現未來現金流 520、公允價值 430。按 US GAAP，減值額是多少？`, `Carrying amount 500, undiscounted future cash flows 520, fair value 430. What is the US GAAP impairment loss?`,
      [[`70`, `70`], [`0`, `0`], [`20`, `20`]], 1,
      `未折現現金流高於帳面值，通過可收回性測試，不用減值。`, `Undiscounted cash flows exceed the carrying amount, so the asset passes and is not impaired.`],
    [`IFRS 下，物業的重估增值（不涉及以前的減值）計入哪裏？`, `Under IFRS, where does an upward revaluation of property go if it reverses no earlier loss?`,
      [[`損益表`, `Profit or loss`], [`保留盈利`, `Retained earnings`], [`其他全面收益`, `Other comprehensive income`]], 2,
      `累積為權益中的重估盈餘。`, `It builds a revaluation surplus in equity.`],
    [`累計折舊 360，每年折舊開支 90。平均已使用年期是多少？`, `Accumulated depreciation is 360 and annual depreciation 90. What is the average age?`,
      [[`4 年`, `4 years`], [`6 年`, `6 years`], [`2.5 年`, `2.5 years`]], 0,
      `360 ÷ 90 = 4 年。`, `360 ÷ 90 = 4 years.`],
    [`一項資產帳面值 120，以 100 出售。損益表上會錄得甚麼？`, `An asset with a carrying amount of 120 is sold for 100. What appears in profit or loss?`,
      [[`收益 20`, `A gain of 20`], [`虧損 20`, `A loss of 20`], [`收益 100`, `A gain of 100`]], 1,
      `100 − 120 = −20；現金流量表的投資活動顯示收到 100。`, `100 − 120 = −20; investing cash flow shows 100 received.`]
  ],
  terms: [
    [`資本化`, `Capitalise`, `把支出列作資產，日後分攤為開支。`, `Recording spending as an asset and expensing it over time.`],
    [`資本化的利息`, `Capitalised interest`, `建造資產期間計入資產成本的利息。`, `Interest during construction added to an asset's cost.`],
    [`研究和開發`, `Research and development (R&amp;D)`, `研究新知識和開發新產品的支出。`, `Spending to gain new knowledge and develop new products.`],
    [`直線法`, `Straight-line method`, `每年折舊相同的方法。`, `A method with an equal charge each year.`],
    [`雙倍餘額遞減法`, `Double-declining balance`, `以兩倍直線法折舊率乘年初帳面值的加速折舊法。`, `An accelerated method charging twice the straight-line rate on the opening balance.`],
    [`工作量法`, `Units-of-production method`, `按使用量計算折舊的方法。`, `Depreciation based on usage.`],
    [`組件折舊`, `Component depreciation`, `把資產中重要部分分開折舊。`, `Depreciating significant parts of an asset separately.`],
    [`剩餘價值`, `Residual value`, `資產可用年期結束時的估計價值。`, `An asset's estimated value at the end of its useful life.`],
    [`減值`, `Impairment`, `把帳面值降至可收回金額。`, `Writing the carrying amount down to what can be recovered.`],
    [`可收回金額`, `Recoverable amount`, `公允價值減出售成本與使用價值兩者中的較高者（IFRS）。`, `The higher of fair value less costs to sell and value in use (IFRS).`],
    [`使用價值`, `Value in use`, `資產未來現金流的現值。`, `The present value of an asset's future cash flows.`],
    [`持有待售`, `Held for sale`, `決定出售、停止折舊的長期資產。`, `Long-term assets to be sold, no longer depreciated.`],
    [`重估盈餘`, `Revaluation surplus`, `IFRS 重估增值累積在權益中的金額。`, `Accumulated upward revaluations held in equity under IFRS.`],
    [`投資物業`, `Investment property`, `為賺取租金或增值而持有的物業。`, `Property held to earn rent or appreciation.`],
    [`平均已使用年期`, `Average age`, `累計折舊 ÷ 每年折舊開支。`, `Accumulated depreciation ÷ annual depreciation.`],
    [`固定資產周轉率`, `Fixed asset turnover`, `收入 ÷ 平均物業、廠房及設備淨值。`, `Revenue ÷ average net PP&amp;E.`]
  ]
});
