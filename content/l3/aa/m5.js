/* CFA Level III · Asset Allocation · LM5 — Asset Allocation with Real-World Constraints (original content) */
IF.addModule({
  id: 'l3aa5',
  intro: [
    `理論上的最佳配置，要經過規模、流動性、年期、監管和稅務的現實考驗，還要避開決策者自己的心理偏差。本單元說明每種限制怎樣改變配置，以及何時應修改配置。`,
    `The theoretical optimum has to survive size, liquidity, horizon, regulation and tax, as well as the decision-maker's own biases. This module shows how each constraint changes the allocation, and when an allocation should be revised.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`規模、流動性、年期和監管`, `Size, liquidity, horizon and regulation`],
      blocks: [
        ['tbl', { head: [[`限制`, `Constraint`], [`影響`, `Effect`]], rows: [
          [[`規模太小`, `Too small`], [`未達另類投資最低金額、難以分散、管治資源不足；可用混合工具`, `Can't meet minimums for alternatives, diversify or staff governance; use pooled vehicles`]],
          [[`規模太大`, `Too large`], [`難以投資小型股和利基策略，市場衝擊大；內部管理可減省費用`, `Struggles in small caps and niches, with market impact; internal teams can save fees`]],
          [[`流動性需要`, `Liquidity needs`], [`銀行最高；大學捐贈和主權基金一般較低，但要考慮受壓時的需要`, `Highest for banks; usually low for endowments and sovereign funds, but consider needs under stress`]],
          [[`年期`, `Time horizon`], [`人力資本和負債特性隨時間改變；目標的優先次序亦會改變`, `Human capital and liabilities change with time, as do priorities among goals`]],
          [[`監管`, `Regulation`], [`保險按風險計資本；退休基金有資產上限和供款規則；基金會有最低派付`, `Insurers face risk-based capital, pensions asset caps and funding rules, foundations minimum payouts`]]] }],
        ['ex', `例子：大學捐贈基金的流動性`, `Example: an endowment's liquidity`, `10 億元捐贈基金有 55% 非流動資產，另有未繳資本承諾 2 億，每年支出 4,500 萬。股市跌 35% 時，其餘 4.5 億流動資產（假設七成是股票）跌至約 3.4 億，非流動資產佔比升至 62%。如私募基金同時催繳 1.2 億，加上支出，便要在低位沽出近半流動資產。`, `A $1 billion endowment is 55% illiquid, with $200 million of unfunded commitments and $45 million of annual spending. If shares fall 35%, its $450 million of liquid assets (70% equities) drops to about $340 million and illiquids rise to 62% of the total. If private funds call $120 million as well, it must sell nearly half its liquid assets near the low.`],
        ['key', `小基金受最低投資額限制，大基金受容量限制。流動性要按受壓情況測試，並計入未繳承諾。`, `Small funds hit minimums, large ones capacity. Test liquidity under stress and count unfunded commitments.`]
      ]
    },
    {
      id: 'l2',
      title: [`稅務考慮`, `Taxes`],
      blocks: [
        ['f', [`稅後預期回報 = 收入回報 × (1 − t<sub>i</sub>) + 價格回報 × (1 − t<sub>cg</sub>)；稅後標準差 = 稅前 × (1 − t)`, `After-tax return = income return × (1 − t<sub>i</sub>) + price return × (1 − t<sub>cg</sub>); after-tax standard deviation = pre-tax × (1 − t)`], `相關系數不受比例稅影響`, `Correlations aren't affected by proportional tax`],
        ['p', `稅率令政府成為「合夥人」，分擔盈虧，因此稅後波幅較低。各類資產稅務效率不同：股票（長期持有）較高，應課稅債券、高換手策略較低。`, `Tax makes the government a partner in gains and losses, so after-tax volatility is lower. Tax efficiency differs: high for equities held long term, low for taxable bonds and high-turnover strategies.`],
        ['h3', `應課稅戶口的再平衡`, `Rebalancing taxable accounts`],
        ['f', [`應課稅資產的等值範圍 = 稅前範圍 ÷ (1 − t)`, `Equivalent range for a taxable asset = tax-exempt range ÷ (1 − t)`], `稅後波幅較低，加上變現要付稅，範圍可以較闊`, `Lower after-tax volatility and tax on selling both justify wider ranges`],
        ['ex', `例子：範圍調整`, `Example: adjusting the range`, `免稅投資者的股票目標是 50%，範圍 45–55%。應課稅投資者稅率 25%：5% ÷ 0.75 = 6.7%，範圍約 43.3–56.7%。`, `A tax-exempt investor holds 50% in equities with a 45–55% range. At a 25% tax rate the range is 5% ÷ 0.75 = 6.7%, or about 43.3–56.7%.`],
        ['p', `<b>減稅策略</b>：<b>資產擺位</b>（把高稅資產，如應課稅債券和高換手策略，放入遞延或免稅戶口；把股票放在應課稅戶口）和<b>策略性變現</b>（收割虧損、在低稅率年份提取）。遞延戶口的價值要先扣稅，才可與應課稅戶口比較。`, `<b>Cutting tax</b>: <b>asset location</b> (put heavily taxed assets such as taxable bonds and high-turnover strategies in deferred or exempt accounts, equities in taxable ones) and <b>strategic realisation</b> (harvest losses, withdraw in low-tax years). Tax-deferred balances must be reduced for tax before comparing with taxable ones.`],
        ['ex', `例子：真正的配置`, `Example: the true allocation`, `投資者在應課稅戶口有股票 100 萬，在遞延戶口有債券 100 萬（提取時稅率 40%）。表面是 50/50；稅後債券只值 60 萬，實際是股票 62.5%、債券 37.5%，風險高於表面。`, `An investor has $1 million of equities in a taxable account and $1 million of bonds in a tax-deferred account taxed at 40% on withdrawal. It looks 50/50, but the bonds are worth $600,000 after tax, so the true mix is 62.5% equities and 37.5% bonds, riskier than it seems.`],
        ['key', `以稅後價值計算配置。應課稅資產的再平衡範圍較闊。高稅資產放遞延戶口。`, `Measure allocation on after-tax values. Taxable assets get wider ranges. Put heavily taxed assets in deferred accounts.`]
      ]
    },
    {
      id: 'l3',
      title: [`修改配置、短期偏離和行為偏差`, `Revising, short-term shifts and biases`],
      blocks: [
        ['p', `<b>何時修改策略配置</b>：目標改變（例如捐贈基金提高支出率）、限制改變（年期、流動性、規模、監管、稅務），或信念改變（資本市場預期）。市場升跌本身並非理由。目標為本的投資者，可跟隨預定的<b>滑行路徑</b>。`, `<b>When to revise the strategic allocation</b>: goals change (an endowment raises its payout), constraints change (horizon, liquidity, size, rules, tax) or beliefs change (capital market expectations). A market move by itself isn't a reason. Goals-based investors may follow a preset <b>glide path</b>.`],
        ['p', `<b>戰術性資產配置（TAA）</b>：<b>主觀</b>（按宏觀、估值、情緒判斷）或<b>系統化</b>（價值、動量訊號）。以是否增加風險調整後回報評估，並要計算交易成本、稅和分散度下降。`, `<b>Tactical asset allocation (TAA)</b> may be <b>discretionary</b> (macro, valuation and sentiment judgement) or <b>systematic</b> (value and momentum signals). Judge it by added risk-adjusted return after trading costs, tax and lost diversification.`],
        ['tbl', { head: [[`偏差`, `Bias`], [`表現`, `Symptom`], [`對策`, `Remedy`]], rows: [
          [[`損失厭惡`, `Loss aversion`], [`下跌後過度減持股票`, `Cutting equities too far after falls`], [`目標為本：先保障重要目標`, `Goals-based: secure key goals first`]],
          [[`控制幻覺`, `Illusion of control`], [`過度交易、集中持倉`, `Overtrading, concentrated positions`], [`由全球市場組合出發，正式程序`, `Start from the global portfolio with a formal process`]],
          [[`心理帳戶`, `Mental accounting`], [`分開看待各筆錢，忽略整體`, `Treating pots of money separately`], [`目標為本，但要合併檢視`, `Goals-based, but review the total`]],
          [[`代表性（近因）`, `Representativeness (recency)`], [`追捧近期最佳資產`, `Chasing recent winners`], [`政策範圍、正式的配置規則`, `Policy ranges and a formal rule`]],
          [[`框架效應`, `Framing`], [`風險展示方式影響選擇`, `Choice depends on how risk is shown`], [`用多種方式展示風險`, `Show risk in several ways`]],
          [[`易得性（本土偏好）`, `Availability (home bias)`], [`過度持有熟悉資產`, `Too much of the familiar`], [`以全球組合為基準`, `Use the global portfolio as baseline`]]] }],
        ['w', 'essay', { s: [`Hollis 家族基金目標股票比重 60%（範圍 55–65%），應課稅，資本增值稅率 20%。股市急跌後，主席要求把股票降至 30%，「直至情況明朗」。家族的目標、支出、年期都沒有改變。同時，主席堅持股票組合九成是本國股票，「因為我們最了解本國公司」。`, `The Hollis family fund has a 60% equity target (range 55–65%), is taxable and faces a 20% capital gains tax. After a sharp fall in shares, the chair wants equities cut to 30% "until things are clearer". The family's goals, spending and horizon haven't changed. The chair also insists that 90% of equities be domestic "because we know our own companies best".`], qs: [
          { q: [`說明是否應按主席要求修改策略配置，並指出涉及的偏差。`, `State whether the strategic allocation should be changed as the chair wants, and identify the bias.`], a: [[`不應：目標、限制和信念都沒有改變，市場下跌本身不是修改的理由。`, `No: goals, constraints and beliefs are unchanged, and a market fall alone is no reason.`, 2], [`屬損失厭惡（亦有近因）；按規則應再平衡，買回股票至範圍內。`, `It is loss aversion (with recency); by rule the fund should rebalance and buy equities back into range.`, 2]] },
          { q: [`指出九成本國股票反映的偏差，並提出改善方法。`, `Identify the bias behind holding 90% domestic equities and suggest a remedy.`], a: [[`易得性偏差造成的本土偏好。`, `Home bias, arising from availability.`, 1], [`以全球市場組合作起點，偏離要有書面理由。`, `Start from the global market portfolio and require written reasons for departures.`, 2]] },
          { q: [`如果免稅基金的合適範圍是 ±5%，計算本基金的等值範圍。`, `If ±5% suits a tax-exempt fund, calculate the equivalent range for this fund.`], a: [[`5% ÷ (1 − 0.20) = 6.25%，即 53.75–66.25%。`, `5% ÷ (1 − 0.20) = 6.25%, or 53.75–66.25%.`, 2]] }] }],
        ['key', `修改配置要因目標、限制或信念改變，不因市場升跌。正式程序是對抗偏差的最佳工具。`, `Revise for changes in goals, constraints or beliefs, not market moves. A formal process is the best defence against bias.`]
      ]
    }
  ],
  quiz: [
    [`應課稅投資者稅率 30%，免稅範圍是 ±7%。等值範圍約？`, `A taxable investor pays 30%; the tax-exempt range is ±7%. The equivalent range is about:`, [[`±10%`, `±10%`], [`±4.9%`, `±4.9%`], [`±7%`, `±7%`]], 0, `7 ÷ 0.7 = 10%。`, `7 ÷ 0.7 = 10%.`],
    [`哪類資產最應放在稅務遞延戶口？`, `Which asset most belongs in a tax-deferred account?`, [[`長期持有的指數股票`, `Index equities held long term`], [`高換手的應課稅債券策略`, `A high-turnover taxable bond strategy`], [`免稅市政債券`, `Tax-exempt municipal bonds`]], 1, `稅務效率最低。`, `It is the least tax-efficient.`],
    [`哪項是修改策略性資產配置的合理原因？`, `Which is a good reason to revise the strategic allocation?`, [[`股市上月跌 8%`, `Shares fell 8% last month`], [`傳媒預測衰退`, `The press predicts a recession`], [`基金會提高永久支出率`, `A foundation raises its permanent payout`]], 2, `目標已改變。`, `The objective has changed.`],
    [`極大型退休基金在哪方面最處於劣勢？`, `A very large pension fund is at a disadvantage in:`, [[`小型股主動策略`, `Active small-cap strategies`], [`取得低費用`, `Obtaining low fees`], [`設立內部團隊`, `Building an internal team`]], 0, `市場衝擊和容量限制。`, `Market impact and capacity bind.`],
    [`投資者不斷轉入去年表現最佳的資產。這是：`, `An investor keeps switching into last year's best asset. This is:`, [[`損失厭惡`, `Loss aversion`], [`代表性偏差`, `Representativeness bias`], [`心理帳戶`, `Mental accounting`]], 1, `過分看重近期結果。`, `Recent results get too much weight.`],
    [`遞延戶口 200 萬（提取稅率 25%），應課稅戶口 100 萬（無未實現增值）。稅後總值是？`, `A deferred account holds $2 million (25% tax on withdrawal) and a taxable one $1 million (no unrealised gain). After-tax value is:`, [[`300 萬`, `$3.00 million`], [`225 萬`, `$2.25 million`], [`250 萬`, `$2.50 million`]], 2, `200 × 0.75 + 100。`, `$2 million × 0.75 + $1 million.`]
  ],
  terms: [
    [`資產擺位`, `Asset location`, `決定把哪類資產放在哪種稅務戶口。`, `Deciding which assets go in which type of tax account.`],
    [`策略性變現`, `Strategic tax realisation`, `安排變現時間和虧損以減少稅款。`, `Timing gains and losses to reduce tax.`],
    [`滑行路徑`, `Glide path`, `配置隨時間預先訂定的改變。`, `A preset change in allocation over time.`],
    [`戰術性資產配置`, `Tactical asset allocation (TAA)`, `短期偏離策略配置以增加回報。`, `Short-term departures from strategy to add return.`],
    [`本土偏好`, `Home bias`, `過度持有本國資產的傾向。`, `The tendency to hold too much of one's own market.`]
  ]
});
