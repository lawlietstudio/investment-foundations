/* CFA Level I · Financial Statement Analysis · LM9 — Analysis of Income Taxes (original content) */
IF.addModule({
  id: 'fsa9',
  intro: [
    `財務報表按會計準則編製，報稅則按稅法計算，兩者的規則不同，所以損益表上的所得稅開支往往不等於當期要繳的稅款。本單元說明稅基、暫時性差異和永久性差異，解釋遞延稅項資產和負債怎樣產生和計量，最後分析實際稅率和遞延稅項的披露。`,
    `Financial statements follow accounting standards while tax returns follow tax law, and the rules differ, so the tax expense on the income statement often differs from the tax actually due for the period. This module covers tax bases and temporary and permanent differences, explains how deferred tax assets and liabilities arise and are measured, and finishes with effective tax rates and deferred tax disclosures.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`稅基和暫時性差異`, `Tax bases and temporary differences`],
      blocks: [
        ['p', `會計利潤（accounting profit）是損益表上的稅前利潤；應課稅收入（taxable income）是按稅法計算、用來計算應繳稅款的收入。本期稅項 = 應課稅收入 × 稅率，即本期要繳的稅款。損益表上的所得稅開支 = 本期稅項 + 遞延稅項開支，其中遞延稅項開支 = 遞延稅項負債的增加 − 遞延稅項資產的增加。`,
              `Accounting profit is pre-tax profit on the income statement; taxable income is income computed under tax law, on which tax is due. Current tax = taxable income × tax rate, the tax due for the period. Income tax expense on the income statement = current tax + deferred tax expense, where deferred tax expense = increase in deferred tax liabilities − increase in deferred tax assets.`],
        ['p', `資產的稅基（tax base）是日後報稅時可以扣除的金額；負債的稅基是帳面值減去日後可以扣稅的金額。帳面值與稅基的差額是暫時性差異（temporary difference），它會在日後「回轉」，所以要確認遞延稅項：`,
              `An asset's tax base is the amount that will be deductible for tax in future; a liability's tax base is its carrying amount less any amount deductible in future. The gap between carrying amount and tax base is a temporary difference, which will reverse later, so deferred tax is recognised:`],
        ['tbl', {
          head: [[`情況`, `Situation`], [`結果`, `Result`], [`例子`, `Example`]],
          rows: [
            [[`資產的帳面值高於稅基`, `Asset: carrying amount above tax base`], [`遞延稅項負債`, `Deferred tax liability`], [`稅務上加速折舊，令設備的稅基較低`, `Faster tax depreciation leaves equipment with a lower tax base`]],
            [[`資產的帳面值低於稅基`, `Asset: carrying amount below tax base`], [`遞延稅項資產`, `Deferred tax asset`], [`存貨已減值，但稅務上要到出售時才可扣除`, `Inventory written down, but deductible only when sold`]],
            [[`負債的帳面值高於稅基`, `Liability: carrying amount above tax base`], [`遞延稅項資產`, `Deferred tax asset`], [`已計提保養撥備，但稅務上要到實際支付時才可扣除`, `A warranty provision deductible only when paid`]],
            [[`負債的帳面值低於稅基`, `Liability: carrying amount below tax base`], [`遞延稅項負債`, `Deferred tax liability`], [`較少見，例如某些按收付基礎課稅的項目`, `Less common, such as some items taxed on a cash basis`]]
          ]
        }],
        ['p', `未使用的稅務虧損和稅收抵免可以抵銷將來的應課稅收入，所以也會產生遞延稅項資產。`,
              `Unused tax losses and tax credits can offset future taxable income, so they also create deferred tax assets.`],
        ['h3', `永久性差異`, `Permanent differences`],
        ['p', `有些收入或開支在會計上確認，在稅務上永遠不計（或相反），例如不可扣稅的罰款和部分娛樂開支，以及免稅的利息收入。這些永久性差異（permanent differences）不會回轉，不產生遞延稅項，但會令實際稅率與法定稅率不同。`,
              `Some income or expenses count for accounting but never for tax, or the reverse, such as non-deductible fines and some entertainment costs, or tax-exempt interest income. These permanent differences never reverse and create no deferred tax, but they make the effective tax rate differ from the statutory rate.`],
        ['w', 'sort', {
          cats: [[`遞延稅項負債`, `Deferred tax liability`], [`遞延稅項資產`, `Deferred tax asset`], [`永久性差異`, `Permanent difference`]],
          items: [
            { t: [`稅務折舊比會計折舊快`, `Tax depreciation faster than book depreciation`], c: 0, x: [`資產的帳面值高於稅基。`, `The asset's carrying amount exceeds its tax base.`] },
            { t: [`已計提但未支付的保養撥備`, `A warranty provision accrued but not yet paid`], c: 1, x: [`日後支付時才可扣稅。`, `It becomes deductible when paid.`] },
            { t: [`不可扣稅的監管罰款`, `A non-deductible regulatory fine`], c: 2, x: [`永遠不可扣稅，不會回轉。`, `Never deductible, so it never reverses.`] },
            { t: [`可以結轉的稅務虧損`, `A tax loss that can be carried forward`], c: 1, x: [`可以抵銷將來的應課稅收入。`, `It can offset future taxable income.`] }
          ]
        }],
        ['key', `所得稅開支 = 本期稅項 + 遞延稅項開支。帳面值與稅基的暫時性差異產生遞延稅項：資產帳面值高於稅基產生遞延稅項負債，低於稅基產生遞延稅項資產。永久性差異不產生遞延稅項，但影響實際稅率。`,
                `Income tax expense = current tax + deferred tax expense. Temporary differences between carrying amount and tax base create deferred tax: an asset above its tax base gives a liability, below it an asset. Permanent differences create no deferred tax but change the effective rate.`]
      ]
    },
    {
      id: 'l2',
      title: [`遞延稅項的確認和計量`, `Recognising and measuring deferred tax`],
      blocks: [
        ['p', `最常見的遞延稅項負債來自折舊：稅法容許較快扣除折舊，令頭幾年的應課稅收入較低、本期稅項較少；但會計上以較長的年期直線折舊。差額在資產的後期回轉。下面的計算器顯示一部設備在整段年期內的變化。`,
              `The most common deferred tax liability comes from depreciation: tax law allows faster write-offs, so taxable income and current tax are lower in the early years, while the books depreciate straight-line over a longer life. The difference reverses in the asset's later years. The calculator below follows one machine over its life.`],
        ['w', 'deftax', { cost: 12000, life: 4, tlife: 2, t: 25, pbt: 10000 }],
        ['p', `可以看到，遞延稅項負債先增加後減少，到資產完全折舊時歸零；而所得稅開支每年都等於稅前會計利潤 × 稅率。遞延稅項負債其實是一筆延遲繳交的稅款。`,
              `The deferred tax liability builds up and then runs off, reaching zero when the asset is fully depreciated, while tax expense every year equals accounting profit × the tax rate. The deferred tax liability is really tax whose payment has been postponed.`],
        ['h3', `遞延稅項資產的確認`, `Recognising deferred tax assets`],
        ['ul', [`<b>IFRS</b>：只有在很可能有足夠的將來應課稅利潤可以使用時，才確認遞延稅項資產。`,
                `<b>US GAAP</b>：先確認全部遞延稅項資產，再以估值準備（valuation allowance）扣減「很可能」（多於 50% 機會）無法使用的部分。`],
               [`<b>IFRS</b>: a deferred tax asset is recognised only if it is probable that enough future taxable profit will be available to use it.`,
                `<b>US GAAP</b>: all deferred tax assets are recognised, then reduced by a valuation allowance for the part that is more likely than not (over 50% chance) to go unused.`]],
        ['warn', `忽略估值準備的變動。減少估值準備會直接降低所得稅開支、提高利潤；如果公司在前景未見改善時減少準備，可能是在粉飾盈利。反過來，大幅增加準備代表管理層對將來的盈利沒有信心。`,
                 `Ignoring changes in the valuation allowance. Releasing part of the allowance cuts tax expense and lifts profit directly; doing so while prospects have not improved may be earnings management. A big increase, on the other hand, shows management doubts future profits.`],
        ['h3', `稅率改變`, `Changes in tax rates`],
        ['p', `遞延稅項按預期回轉時適用的稅率計量（以已立法或實質上已立法的稅率為準）。稅率改變時，所有遞延稅項資產和負債都要按新稅率重新計量，差額計入當期的所得稅開支。例如稅率下降，遞延稅項負債減少，所得稅開支隨之下降；遞延稅項資產則減少，開支上升。與其他全面收益或權益項目有關的遞延稅項，亦在其他全面收益或權益中確認。`,
              `Deferred taxes are measured at the rates expected to apply when they reverse, based on enacted or substantively enacted rates. When the rate changes, all deferred tax assets and liabilities are remeasured at the new rate and the difference goes into tax expense for the period. A rate cut shrinks deferred tax liabilities, lowering tax expense, and shrinks deferred tax assets, raising it. Deferred tax on items in OCI or equity is recognised in OCI or equity too.`],
        ['ex', `例子：稅率下降`, `Example: a tax rate cut`,
              `一間公司有暫時性差異 4,000 產生的遞延稅項負債，稅率 25%，負債為 1,000。新法例把稅率降至 20%，負債要重新計量為 800，減少的 200 令當期所得稅開支下降 200。`,
              `A company has a deferred tax liability from a temporary difference of 4,000 at a 25% rate, so the liability is 1,000. New law cuts the rate to 20%; the liability is remeasured to 800, and the 200 reduction lowers tax expense for the period by 200.`],
        ['key', `稅務加速折舊產生遞延稅項負債，先增後減。IFRS 只在很可能使用時確認遞延稅項資產；US GAAP 以估值準備扣減。稅率改變時，遞延稅項按新稅率重新計量，差額計入所得稅開支。`,
                `Faster tax depreciation creates a deferred tax liability that builds then reverses. IFRS recognises deferred tax assets only if probable; US GAAP uses a valuation allowance. When rates change, deferred taxes are remeasured and the difference hits tax expense.`]
      ]
    },
    {
      id: 'l3',
      title: [`實際稅率和分析`, `Effective tax rates and analysis`],
      blocks: [
        ['ul', [`<b>法定稅率</b>（statutory rate）：法例訂明的稅率。`,
                `<b>實際稅率</b>（effective tax rate）= 所得稅開支 ÷ 稅前利潤。`,
                `<b>現金稅率</b>（cash tax rate）= 已付稅款 ÷ 稅前利潤。`],
               [`<b>Statutory rate</b>: the rate set by law.`,
                `<b>Effective tax rate</b> = income tax expense ÷ pre-tax profit.`,
                `<b>Cash tax rate</b> = taxes paid ÷ pre-tax profit.`]],
        ['p', `附註會把法定稅率下的稅款與實際的所得稅開支對帳，列出兩者差異的原因，例如永久性差異、海外業務的較低稅率、稅收抵免，以及稅率改變的影響。分析員要判斷這些因素能否持續：一次性的稅收優惠不能用來預測將來的稅率。`,
              `The notes reconcile tax at the statutory rate with actual tax expense, listing the reasons for the gap, such as permanent differences, lower rates abroad, tax credits and the effect of rate changes. Analysts must judge whether these will persist: a one-off tax benefit should not be used to forecast future rates.`],
        ['ex', `例子：稅率對帳`, `Example: a tax rate reconciliation`,
              `稅前利潤 1,000，法定稅率 25%，法定稅款 250。不可扣稅的開支 20 令稅款增加 5；免稅收入 40 令稅款減少 10；海外業務的較低稅率令稅款減少 15。所得稅開支 = 250 + 5 − 10 − 15 = 230，實際稅率 23%。`,
              `Pre-tax profit is 1,000 and the statutory rate 25%, giving 250. Non-deductible expenses of 20 add 5; tax-exempt income of 40 removes 10; lower rates abroad remove 15. Tax expense = 250 + 5 − 10 − 15 = 230, an effective rate of 23%.`],
        ['h3', `遞延稅項負債：是負債還是權益？`, `Deferred tax liabilities: liability or equity?`],
        ['p', `如果公司持續擴充，新購資產的加速折舊不斷抵銷舊資產的回轉，遞延稅項負債可能長期不會減少。分析員計算槓桿比率時，可以把預期不會回轉的遞延稅項負債當作權益；預期會回轉的則當作負債（嚴格來說應以現值計算）。遞延稅項資產則要評估公司是否真的能在將來使用。`,
              `If a company keeps expanding, accelerated depreciation on new assets keeps offsetting reversals on old ones, and the deferred tax liability may never shrink. For leverage ratios, analysts may treat a liability not expected to reverse as equity, and one expected to reverse as debt (strictly at present value). For deferred tax assets, they assess whether the company will really be able to use them.`],
        ['p', `附註亦披露遞延稅項資產和負債的組成、未使用的稅務虧損和到期時間，以及沒有確認的遞延稅項資產。這些資料有助判斷將來的現金稅款。`,
              `The notes also show the components of deferred tax assets and liabilities, unused tax losses and when they expire, and unrecognised deferred tax assets. These help forecast future cash taxes.`],
        ['key', `實際稅率 = 所得稅開支 ÷ 稅前利潤；稅率對帳說明它與法定稅率的差異。預期不會回轉的遞延稅項負債可以視作權益，會回轉的視作負債；要留意一次性稅收優惠和未確認的遞延稅項資產。`,
                `Effective tax rate = tax expense ÷ pre-tax profit, reconciled to the statutory rate in the notes. Deferred tax liabilities not expected to reverse can be treated as equity, those that will reverse as debt; watch one-off tax benefits and unrecognised deferred tax assets.`]
      ]
    }
  ],
  quiz: [
    [`所得稅開支由甚麼組成？`, `What makes up income tax expense?`,
      [[`本期稅項加遞延稅項開支`, `Current tax plus deferred tax expense`], [`只有本期要繳的稅款`, `Only the tax due this period`], [`已付稅款加應付稅項`, `Taxes paid plus taxes payable`]], 0,
      `遞延稅項開支 = 遞延稅項負債的增加 − 遞延稅項資產的增加。`, `Deferred tax expense = increase in DTL − increase in DTA.`],
    [`稅務上的折舊比會計上的快，會產生甚麼？`, `Tax depreciation faster than book depreciation creates…`,
      [[`遞延稅項資產`, `a deferred tax asset`], [`遞延稅項負債`, `a deferred tax liability`], [`永久性差異`, `a permanent difference`]], 1,
      `資產的帳面值高於稅基。`, `The asset's carrying amount exceeds its tax base.`],
    [`以下哪一項是永久性差異？`, `Which of these is a permanent difference?`,
      [[`保養撥備`, `A warranty provision`], [`稅務虧損結轉`, `A tax loss carryforward`], [`不可扣稅的罰款`, `A non-deductible fine`]], 2,
      `永遠不可扣稅，不會回轉，所以不產生遞延稅項。`, `It never reverses, so there is no deferred tax.`],
    [`設備帳面值 6,000、稅基 4,000，稅率 30%。遞延稅項負債是多少？`, `Equipment has a carrying amount of 6,000 and a tax base of 4,000, with a 30% rate. What is the deferred tax liability?`,
      [[`600`, `600`], [`1,200`, `1,200`], [`1,800`, `1,800`]], 0,
      `(6,000 − 4,000) × 30% = 600。`, `(6,000 − 4,000) × 30% = 600.`],
    [`US GAAP 下，很可能無法使用的遞延稅項資產怎樣處理？`, `Under US GAAP, how are deferred tax assets likely to go unused handled?`,
      [[`直接從權益中扣除`, `Charged straight to equity`], [`以估值準備扣減`, `Reduced by a valuation allowance`], [`按面值保留不變`, `Kept at full value regardless`]], 1,
      `IFRS 則只在很可能使用時才確認。`, `IFRS recognises them only if use is probable.`],
    [`遞延稅項負債 1,200 按 30% 計算。稅率降至 25% 後，所得稅開支有甚麼變化？`, `A deferred tax liability of 1,200 was measured at 30%. If the rate falls to 25%, what happens to tax expense?`,
      [[`增加 200`, `It rises by 200`], [`沒有變化`, `It is unchanged`], [`減少 200`, `It falls by 200`]], 2,
      `差異 4,000；新負債 1,000，減少 200 計入所得稅開支。`, `The difference is 4,000; the new liability is 1,000, and the 200 cut lowers tax expense.`],
    [`稅前利潤 800、所得稅開支 176、已付稅款 144。實際稅率是多少？`, `Pre-tax profit is 800, tax expense 176 and taxes paid 144. What is the effective tax rate?`,
      [[`22%`, `22%`], [`18%`, `18%`], [`25%`, `25%`]], 0,
      `176 ÷ 800 = 22%；現金稅率是 144 ÷ 800 = 18%。`, `176 ÷ 800 = 22%; the cash tax rate is 144 ÷ 800 = 18%.`],
    [`一間持續擴充的公司，遞延稅項負債多年來不斷增加。分析員可以怎樣處理？`, `A steadily expanding firm's deferred tax liability keeps rising year after year. How might an analyst treat it?`,
      [[`當作流動負債`, `As a current liability`], [`當作權益`, `As equity`], [`當作資產`, `As an asset`]], 1,
      `預期不會回轉的遞延稅項負債可以視作權益。`, `A liability not expected to reverse can be treated as equity.`]
  ],
  terms: [
    [`會計利潤`, `Accounting profit`, `損益表上的稅前利潤。`, `Pre-tax profit on the income statement.`],
    [`應課稅收入`, `Taxable income`, `按稅法計算、用來計稅的收入。`, `Income computed under tax law, on which tax is due.`],
    [`本期稅項`, `Current tax`, `本期要繳的稅款。`, `Tax due for the current period.`],
    [`所得稅開支`, `Income tax expense`, `本期稅項加遞延稅項開支。`, `Current tax plus deferred tax expense.`],
    [`稅基`, `Tax base`, `資產或負債在稅務上的價值。`, `The value of an asset or liability for tax purposes.`],
    [`暫時性差異`, `Temporary difference`, `帳面值與稅基的差額，日後會回轉。`, `A gap between carrying amount and tax base that will reverse.`],
    [`永久性差異`, `Permanent difference`, `會計與稅務之間不會回轉的差異。`, `An accounting–tax difference that never reverses.`],
    [`遞延稅項負債`, `Deferred tax liability`, `暫時性差異令將來要多繳的稅款。`, `Tax payable in future because of temporary differences.`],
    [`遞延稅項資產`, `Deferred tax asset`, `暫時性差異或稅務虧損令將來可少繳的稅款。`, `Tax saved in future from temporary differences or tax losses.`],
    [`估值準備`, `Valuation allowance`, `US GAAP 下扣減很可能無法使用的遞延稅項資產。`, `A US GAAP reduction for deferred tax assets likely to go unused.`],
    [`法定稅率`, `Statutory tax rate`, `法例訂明的稅率。`, `The tax rate set by law.`],
    [`實際稅率`, `Effective tax rate`, `所得稅開支 ÷ 稅前利潤。`, `Income tax expense ÷ pre-tax profit.`],
    [`現金稅率`, `Cash tax rate`, `已付稅款 ÷ 稅前利潤。`, `Taxes paid ÷ pre-tax profit.`],
    [`稅務虧損結轉`, `Tax loss carryforward`, `可以抵銷將來應課稅收入的未使用稅務虧損。`, `Unused tax losses that can offset future taxable income.`]
  ]
});
