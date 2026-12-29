/* CFA Level III · Private Wealth Pathway · LM7 — Transferring the Wealth (original content) */
IF.addModule({
  id: 'l3xw7',
  intro: [
    `財富可在生前贈與、死後遺贈，或捐作慈善。本單元說明各種方法的稅務計算、信託等工具，以及跨代保存財富的慈善安排。`,
    `Wealth can be given in life, left at death or donated. This module covers the tax arithmetic of each, tools such as trusts, and philanthropy that helps preserve wealth and values across generations.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`生前贈與`, `Lifetime gifts`],
      blocks: [
        ['p', `先算<b>核心資本</b>：維持自己一生所需和應急儲備的現值。只有<b>超額資本</b>才適合送出。`, `First work out <b>core capital</b>: the present value of your own lifetime needs plus a reserve. Only <b>excess capital</b> should be given away.`],
        ['f', [`相對價值 = 贈與的稅後終值 ÷ 遺贈的稅後終值 = [1 + r(1 − t<sub>受贈</sub>)]<sup>n</sup>(1 − T<sub>贈與</sub>) ÷ {[1 + r(1 − t<sub>贈與人</sub>)]<sup>n</sup>(1 − T<sub>遺產</sub>)}`, `Relative value = after-tax value of gift ÷ bequest = [1 + r(1 − t<sub>recipient</sub>)]<sup>n</sup>(1 − T<sub>gift</sub>) ÷ {[1 + r(1 − t<sub>giver</sub>)]<sup>n</sup>(1 − T<sub>estate</sub>)}`], `大於 1：稅務上贈與較佳`, `Above 1: a gift is better for tax`],
        ['w', 'giftbeq', {}],
        ['ex', `例子：贈與還是等候？`, `Example: give now or wait?`, `回報 6%，20 年；受贈人稅率 20%，贈與人 35%；贈與免稅，遺產稅 40%。贈與：1.048²⁰ = 2.55。遺贈：1.039²⁰ × 0.6 = 1.29。相對價值 1.98：贈與幾乎多一倍。`, `Return is 6% for 20 years; tax is 20% for the recipient and 35% for the giver; the gift is tax free and estate tax 40%. Gift: 1.048²⁰ = 2.55. Bequest: 1.039²⁰ × 0.6 = 1.29. Relative value is 1.98: giving is worth nearly twice as much.`],
        ['ul', [`<b>好處</b>：使用每年豁免額、日後增值不計入遺產、看見成果、讓後代學習。`, `<b>壞處</b>：不可逆、失去控制、影響後代動力；受贈人一般承接原成本，而離世時資產稅基或可重訂。`, `<b>方法</b>：現金、直接付學費或醫療費、家庭貸款、公司權益（少數股權折讓）、信託。先送高增長、預期增值大的資產。`], [`<b>Pros</b>: use yearly exemptions, keep later growth out of the estate, see the benefit, let heirs learn.`, `<b>Cons</b>: irreversible, lost control, weaker incentives; recipients usually inherit the original cost basis, while assets held to death may get a new one.`, `<b>Ways</b>: cash, paying school or medical bills directly, family loans, company interests (minority discount), trusts. Give assets with high expected growth first.`]],
        ['key', `先保障自己，再送出超額資本。`, `Secure yourself first, then give excess capital.`]
      ]
    },
    {
      id: 'l2',
      title: [`遺產和信託`, `Estates and trusts`],
      blocks: [
        ['p', `<b>遺囑</b>訂明分配和執行人；沒有遺囑（無遺囑）則按法例分配。<b>遺囑認證</b>公開、費時。聯名（生存者取得）、指定受益人、保險和信託可繞過認證。`, `A <b>will</b> names heirs and an executor; dying without one (intestate) leaves it to statute. <b>Probate</b> is public and slow. Joint ownership with survivorship, named beneficiaries, insurance and trusts avoid it.`],
        ['p', `<b>法律制度</b>：普通法地區遺囑自由較大並普遍使用信託；大陸法和伊斯蘭法地區往往有<b>強制繼承份額</b>，生前贈與亦可能被追回；夫妻財產制（共有或分別）決定甚麼屬遺產。`, `<b>Legal systems</b>: common law gives wide freedom and uses trusts; civil law and sharia countries often have <b>forced heirship</b>, and lifetime gifts may be clawed back. The marital property regime (community or separate) decides what is in the estate.`],
        ['tbl', { head: [[`信託`, `Trust`], [`特點`, `Features`]], rows: [
          [[`可撤銷`, `Revocable`], [`可更改；資產仍屬設立人，須課稅並可被追討；避免認證`, `Can be changed; still the settlor's for tax and creditors; avoids probate`]],
          [[`不可撤銷`, `Irrevocable`], [`放棄控制；或可移離遺產並保護資產`, `Control is given up; may leave the estate and protect assets`]],
          [[`固定`, `Fixed`], [`訂明受益人何時收多少`, `Sets who gets what and when`]],
          [[`酌情`, `Discretionary`], [`受託人決定；保障揮霍或受債權人追討的受益人`, `Trustee decides; protects spendthrift or indebted beneficiaries`]]] }],
        ['p', `設立人、受託人、受益人三方；另可設<b>保護人</b>監察。<b>意願書</b>說明想法但無約束力。其他工具：基金會（大陸法常用）、控股公司、人壽保險（提供流動資金交稅或令兄弟姊妹所得均等）、買賣協議、隔代贈與（省去一次遺產稅，但或有隔代稅）。`, `The parties are settlor, trustee and beneficiary, perhaps with a <b>protector</b> to oversee. A <b>letter of wishes</b> guides but doesn't bind. Other tools: foundations (common in civil law), holding companies, life insurance (cash for tax or to equalise siblings), buy-sell agreements, and skipping a generation (saving one round of estate tax, though a special tax may apply).`],
        ['ex', `例子：公平不等於相等`, `Example: fair isn't equal`, `農場值 600 萬，其他資產 200 萬。長子務農，女兒是教師。平分會迫使出售農場。方案：農場歸長子，女兒取得其他資產 200 萬加信託持有的人壽保險 400 萬。保費由父母以每年贈與支付。`, `A farm is worth $6 million and other assets $2 million. The son farms; the daughter teaches. Splitting everything would force a sale. Instead, he receives the farm; she receives the other $2 million plus $4 million of life cover held in trust, with premiums funded by yearly gifts.`],
        ['key', `控制權和保護不可兼得：可撤銷保留控制，不可撤銷給予保護。`, `You can't have both: revocable keeps control, irrevocable gives protection.`]
      ]
    },
    {
      id: 'l3',
      title: [`慈善和跨代保存`, `Philanthropy and many generations`],
      blocks: [
        ['tbl', { head: [[`方式`, `Vehicle`], [`控制`, `Control`], [`成本`, `Cost`], [`特點`, `Features`]], rows: [
          [[`直接捐贈`, `Direct gift`], [`低`, `Low`], [`最低`, `Lowest`], [`簡單，即時`, `Simple and immediate`]],
          [[`捐贈者建議基金`, `Donor-advised fund`], [`可建議撥款`, `Advises on grants`], [`低`, `Low`], [`即時扣稅，日後才撥款；私隱`, `Deduct now, grant later; private`]],
          [[`私人基金會`, `Private foundation`], [`最高`, `Highest`], [`高：行政、匯報、最低撥款`, `High: admin, reporting, minimum payout`], [`可聘家人，跨代參與`, `Family can work in it for generations`]],
          [[`慈善餘額信託`, `Charitable remainder trust`], [`條款固定`, `Fixed terms`], [`中`, `Medium`], [`捐贈者先取得收入，餘額歸慈善`, `Donor takes income, charity the remainder`]],
          [[`慈善先行信託`, `Charitable lead trust`], [`條款固定`, `Fixed terms`], [`中`, `Medium`], [`慈善先取收入，餘額歸後代`, `Charity takes income, heirs the remainder`]]] }],
        ['p', `<b>捐贈增值股票</b>勝於先出售再捐現金：避免增值稅，並可能按市值扣稅。<b>影響力投資</b>和項目貸款可令捐贈資本循環使用。`, `<b>Giving appreciated stock</b> beats selling and giving cash: it avoids gains tax and may be deductible at market value. <b>Impact investing</b> and programme loans let charitable capital be reused.`],
        ['ex', `例子：捐股票`, `Example: giving stock`, `想捐 100 萬，股票成本 20 萬，增值稅 20%，入息稅率 40%。捐股票：慈善得 100 萬，節省入息稅 40 萬，並避免 16 萬增值稅。先出售再捐現金：慈善只得 84 萬，扣稅亦較少。`, `To give $1 million of stock costing $200,000, with 20% gains tax and 40% income tax: giving the stock puts $1 million in the charity's hands, saves $400,000 of income tax and avoids $160,000 of gains tax. Selling first leaves only $840,000 to give and a smaller deduction.`],
        ['p', `<b>跨代保存</b>：支出率加通脹和費用不可超過長期回報；家庭人數增長亦稀釋人均財富。慈善可把價值觀傳給下一代，並訓練投資和管治。`, `<b>Lasting for generations</b> requires spending plus inflation and costs no higher than long-run return, and a growing family dilutes wealth per head. Philanthropy passes on values and trains heirs in investing and governance.`],
        ['w', 'essay', { s: [`Osei 夫婦（均 70 歲）資產 2,400 萬元：上市股票 1,000 萬元（成本 150 萬元）、家族印刷公司 900 萬元、現金和債券 500 萬元。核心資本估計 800 萬元。遺產稅 40%，每人豁免 300 萬元；每年贈與豁免額有限，其餘贈與稅 0%，但贈與後三年內離世會計入遺產。女兒經營公司；兒子有欠債和賭博問題。兩人想捐 200 萬元資助獎學金，並希望孫兒參與。`, `The Oseis, both 70, have $24 million: $10 million of listed stock (cost $1.5 million), a $9 million family printing company and $5 million in cash and bonds. Core capital is estimated at $8 million. Estate tax is 40% above $3 million each. Lifetime gifts are untaxed, but count in the estate if the giver dies within three years. Their daughter runs the company; their son has debts and a gambling problem. They want to give $2 million for scholarships and involve their grandchildren.`], qs: [
          { q: [`計算超額資本，並估計不作規劃時的遺產稅。`, `Calculate excess capital, and estimate estate tax with no planning.`], a: [[`超額資本 2,400 萬 − 800 萬 = 1,600 萬元。`, `Excess capital is $24 million − $8 million = $16 million.`, 1], [`（2,400 萬 − 600 萬）× 40% = 720 萬元。`, `($24 million − $6 million) × 40% = $7.2 million.`, 2]] },
          { q: [`為女兒和兒子各建議一項安排。`, `Recommend an arrangement for each child.`], a: [[`女兒：及早贈與公司股份（先無投票權股份），日後增值移離遺產；保險為三年內離世提供稅款。`, `Daughter: give company shares early, non-voting first, so growth leaves the estate; insure against death within three years.`, 2], [`兒子：不可撤銷酌情信託，由獨立受託人決定分派，避免債權人和揮霍。`, `Son: an irrevocable discretionary trust with an independent trustee, shielding him from creditors and spending.`, 2]] },
          { q: [`建議慈善方式和用哪些資產捐贈。`, `Recommend a charitable vehicle and which assets to give.`], a: [[`200 萬元規模宜用捐贈者建議基金，成本低，孫兒可參與建議撥款；基金會成本偏高。`, `At $2 million, a donor-advised fund is cheap and lets grandchildren advise on grants; a foundation costs too much.`, 2], [`捐出成本低的上市股票，避免增值稅。`, `Give low-cost listed stock to avoid gains tax.`, 1]] }] }],
        ['key', `捐升值資產，不捐現金。規模小用建議基金，要控制才設基金會。`, `Give appreciated assets, not cash. Use an advised fund when small, a foundation when control matters.`]
      ]
    }
  ],
  quiz: [
    [`資產 1,000 萬，一生所需現值 600 萬，應急儲備 100 萬。超額資本是？`, `Assets are $10 million, lifetime needs $6 million and the reserve $1 million. Excess capital is:`, [[`300 萬`, `$3 million`], [`400 萬`, `$4 million`], [`900 萬`, `$9 million`]], 0, `1,000 − 700。`, `10 − 7.`],
    [`兩者回報和投資稅率相同，贈與免稅，遺產稅 25%。相對價值是？`, `Returns and investment tax are equal, gifts untaxed and estate tax 25%. Relative value is:`, [[`0.75`, `0.75`], [`1.33`, `1.33`], [`1.25`, `1.25`]], 1, `1 ÷ 0.75。`, `1 ÷ 0.75.`],
    [`想保護揮霍的受益人，最宜用：`, `To protect a spendthrift beneficiary, best use:`, [[`可撤銷信託`, `A revocable trust`], [`直接贈與`, `An outright gift`], [`酌情信託`, `A discretionary trust`]], 2, `受託人決定分派。`, `The trustee decides payouts.`],
    [`強制繼承份額限制的是：`, `Forced heirship limits:`, [[`遺囑自由`, `Freedom to choose heirs`], [`投資選擇`, `Investment choice`], [`慈善扣稅`, `Charitable deductions`]], 0, `法例保留部分給子女等。`, `The law reserves shares for children and others.`],
    [`想即時取得扣稅，但日後才決定撥款對象，而成本低：`, `To deduct now, choose charities later and keep costs low, use a:`, [[`私人基金會`, `Private foundation`], [`捐贈者建議基金`, `Donor-advised fund`], [`直接捐贈`, `Direct gift`]], 1, `由保薦機構管理。`, `A sponsor runs it.`],
    [`慈善先行信託中，誰先取得收入？`, `In a charitable lead trust, who receives income first?`, [[`後代`, `The heirs`], [`捐贈者`, `The donor`], [`慈善機構`, `The charity`]], 2, `餘額歸後代。`, `Heirs take the remainder.`]
  ],
  terms: [
    [`核心資本`, `Core capital`, `維持自己一生所需的資本。`, `Capital needed to support one's own lifetime needs.`],
    [`超額資本`, `Excess capital`, `核心資本以外可轉移的財富。`, `Wealth beyond core capital, available to transfer.`],
    [`強制繼承`, `Forced heirship`, `法律保留遺產份額給特定親屬。`, `Legal rules reserving estate shares for certain relatives.`],
    [`酌情信託`, `Discretionary trust`, `由受託人決定分派的信託。`, `A trust whose trustee decides distributions.`],
    [`捐贈者建議基金`, `Donor-advised fund`, `捐贈者可建議撥款的慈善戶口。`, `A charitable account whose donor advises on grants.`],
    [`遺囑認證`, `Probate`, `法庭確認遺囑和授權處理遺產的程序。`, `The court process that validates a will and lets the estate be handled.`]
  ]
});
