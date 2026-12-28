/* CFA Level II · Portfolio Construction · LM3 — Exchange-Traded Funds: Mechanics and Applications (original content) */
IF.addModule({
  id: 'l2pc3',
  intro: [
    `ETF 像股票一樣買賣，價格卻能緊貼資產淨值，靠的是獨特的增設和贖回機制。本單元說明這個機制、追蹤誤差和買賣差價的來源、真正的持有成本，以及 ETF 的風險和組合用途。`,
    `ETFs trade like shares yet stay close to net asset value, thanks to a special creation and redemption process. This module explains that process, the sources of tracking error and spreads, the true cost of ownership, and ETF risks and portfolio uses.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`增設贖回和二手市場`, `Creation, redemption and the secondary market`],
      blocks: [
        ['p', `<b>授權參與者（AP）</b>是大型交易商，只有它們可以與基金直接交易。<b>增設</b>：AP 交出一籃子指定證券，換取大批新 ETF 單位。<b>贖回</b>：過程相反。交換一般以<b>實物</b>進行。`, `<b>Authorised participants (APs)</b> are large dealers and the only parties that deal with the fund directly. In a <b>creation</b> the AP hands over a basket of securities for a large block of new ETF shares; a <b>redemption</b> is the reverse. Exchanges are usually <b>in kind</b>.`],
        ['ul', [`ETF 市價高於 NAV：AP 買入證券籃子、增設單位、沽出 ETF，令溢價收窄。`, `ETF 市價低於 NAV：AP 買入 ETF、贖回換取證券、沽出證券，令折讓收窄。`], [`ETF above NAV: the AP buys the basket, creates shares and sells them, shrinking the premium.`, `ETF below NAV: the AP buys ETF shares, redeems them for the basket and sells it, shrinking the discount.`]],
        ['p', `套利區間視乎交易成本：證券愈難買賣，區間愈闊。`, `The arbitrage gap depends on trading costs: the harder the securities are to trade, the wider it is.`],
        ['ex', `例子：套利`, `Example: the arbitrage`, `證券籃子每單位值 50.00 元，買入成本 0.06 元；ETF 市價 50.15 元，沽出成本 0.02 元。AP 增設 50,000 單位，獲利 =（50.15 − 50.00 − 0.08）× 50,000 = 3,500 元。如市價是 50.07 元，扣除成本後無利可圖，這個小溢價可以持續。`, `The basket is worth $50.00 a share and costs $0.06 to buy; the ETF trades at $50.15 and costs $0.02 to sell. Creating 50,000 shares earns the AP (50.15 − 50.00 − 0.08) × 50,000 = $3,500. At $50.07 there is nothing left after costs, so that small premium can persist.`],
        ['p', `<b>兩大好處</b>：交易成本由進出的投資者承擔，不影響留守的投資者；實物贖回時，基金可以交出成本最低的證券，減少資本增值分派，較傳統互惠基金<b>節省稅項</b>。`, `<b>Two benefits</b>: those who trade bear the trading costs, not those who stay; and with in-kind redemption the fund can hand over its lowest-cost lots, cutting capital gains distributions, so it is <b>more tax-efficient</b> than a traditional mutual fund.`],
        ['p', `<b>二手市場</b>：一般投資者在交易所買賣，與買賣股票一樣，不一定牽涉 AP。美國交易一般在 T+1 結算。歐洲市場較分散，同一 ETF 可在多個交易所上市，場外大手交易較多。`, `<b>Secondary market</b>: ordinary investors trade on an exchange as with shares, with no AP needed. US trades generally settle T+1. Europe is more fragmented, with one ETF on several exchanges and many large trades off exchange.`],
        ['key', `AP 套利使 ETF 價格貼近 NAV。實物增設贖回保障現有投資者，亦較有稅務效率。`, `AP arbitrage keeps the ETF close to NAV. In-kind exchange protects existing holders and saves tax.`]
      ]
    },
    {
      id: 'l2',
      title: [`追蹤誤差、差價和溢價`, `Tracking error, spreads and premiums`],
      blocks: [
        ['p', `<b>追蹤差異</b>是 ETF 回報與指數回報的差（一段時間）；<b>追蹤誤差</b>是每日差異的標準差（年化）。追蹤誤差不說明方向，追蹤差異才顯示投資者實際落後多少。`, `<b>Tracking difference</b> is the ETF's return less the index's over a period; <b>tracking error</b> is the annualised standard deviation of daily differences. Tracking error doesn't show direction; tracking difference shows how far the investor actually lagged.`],
        ['ul', [`<b>費用</b>：每年開支是落後指數的主因。`, `<b>代表性抽樣</b>：只持有部分成分股。`, `<b>使用預託證券或其他 ETF</b>，或以期貨、掉期取得回報。`, `<b>指數變動</b>：調整成分股時的成本和時間差。`, `<b>基金會計</b>：收市價和匯率時間不同。`, `<b>監管和稅務</b>：外國股息預扣稅、投資限制。`, `<b>營運</b>：證券借出收入可抵銷部分費用。`], [`<b>Fees</b>: annual expenses are the main reason for lagging.`, `<b>Representative sampling</b>: holding only part of the index.`, `<b>Depositary receipts, other ETFs</b>, futures or swaps in place of the shares.`, `<b>Index changes</b>: cost and timing of rebalancing.`, `<b>Fund accounting</b>: different closing times for prices and currencies.`, `<b>Rules and tax</b>: foreign dividend withholding, limits on holdings.`, `<b>Operations</b>: securities lending income can offset part of the fee.`]],
        ['h3', `買賣差價的來源`, `What drives the bid–ask spread`],
        ['p', `差價 ≈ 增設贖回的成本 + 相關證券的買賣差價 + 對沖或持倉風險的補償 + 交易商目標利潤 − 找到對手盤而節省的成本。因此：成交活躍的本國大型股 ETF 差價極窄；高收益債券、新興市場、小型股或時差地區的 ETF 差價較闊。`, `The spread is roughly creation and redemption costs + the spread of the underlying securities + pay for hedging or carrying risk + the dealer's target profit − savings from matching buyers and sellers. So large, active domestic equity ETFs have tiny spreads, while high-yield bond, emerging market, small-cap and other time-zone ETFs have wider ones.`],
        ['h3', `溢價和折讓`, `Premiums and discounts`],
        ['f', [`期末溢價或折讓（%）=（ETF 價格 − 每股 NAV）÷ 每股 NAV`, `End-of-day premium or discount (%) = (ETF price − NAV per share) ÷ NAV per share`], ``, ``],
        ['p', `原因：<b>時差</b>（外國市場已收市，ETF 仍在反映新消息）、<b>NAV 過時</b>（債券以買入價或舊價估值），以及套利受阻（市場停頓、買賣限制）。在這些情況下，ETF 價格可能比 NAV 更接近真實價值。`, `Causes are <b>timing differences</b> (the foreign market has closed while the ETF still reflects news), <b>stale NAV</b> (bonds valued at bid or old prices), and blocked arbitrage (halts, trading limits). In such cases the ETF price may be nearer true value than NAV.`],
        ['key', `費用是追蹤差異的主因，抽樣是追蹤誤差的主因之一。ETF 的流動性最終取決於相關證券。`, `Fees drive tracking difference; sampling is a main source of tracking error. An ETF's liquidity ultimately rests on its underlying securities.`]
      ]
    },
    {
      id: 'l3',
      title: [`成本、風險和用途`, `Costs, risks and uses`],
      blocks: [
        ['f', [`持有期總成本 ≈ 來回佣金 + 一次完整買賣差價 + 每年費用 × 年期`, `Holding-period cost ≈ round-trip commission + one full bid–ask spread + annual fee × years`], `來回交易各付半個差價`, `Half the spread is paid on each side`],
        ['ex', `例子：短線還是長線？`, `Example: short or long holding?`, `來回佣金 0.10%，差價 0.15%，每年費用 0.20%。持有三個月：0.25% + 0.05% = 0.30%，年化 1.2%，交易成本佔 83%。持有三年：0.25% + 0.60% = 0.85%，每年 0.28%。短線應選差價窄的 ETF，長線應選費用低的。`, `Round-trip commission is 0.10%, the spread 0.15% and the annual fee 0.20%. Over three months: 0.25% + 0.05% = 0.30%, or 1.2% annualised, 83% of it trading. Over three years: 0.25% + 0.60% = 0.85%, or 0.28% a year. Short-term traders should pick narrow spreads, long-term holders low fees.`],
        ['w', 'etfcost', {}],
        ['tbl', { head: [[`風險`, `Risk`], [`說明`, `Explanation`]], rows: [
          [[`交易對手`, `Counterparty`], [`ETN 是發行人的無抵押債務，沒有持有資產；掉期 ETF 和證券借出亦有對手風險`, `ETNs are unsecured debt with no assets behind them; swap-based ETFs and securities lending also carry it`]],
          [[`結算`, `Settlement`], [`使用場外衍生工具的 ETF`, `ETFs using OTC derivatives`]],
          [[`證券借出`, `Securities lending`], [`借方違約、抵押品再投資虧損`, `Borrower default, losses on reinvested collateral`]],
          [[`基金結束`, `Closure`], [`規模小、監管、合併；投資者要另找替代並可能要付稅`, `Small size, regulation, mergers; holders must find a substitute and may owe tax`]],
          [[`投資者期望落差`, `Investor expectations`], [`槓桿和反向 ETF 每日重設，長期回報不等於指數的倍數`, `Leveraged and inverse ETFs reset daily; long-run returns aren't a multiple of the index`]]] }],
        ['ex', `例子：兩倍槓桿 ETF`, `Example: a 2× leveraged ETF`, `指數第一日升 10%，第二日跌 9.09%，回到原點。兩倍 ETF：1.20 × (1 − 0.1818) = 0.982，虧損 1.8%。波幅愈大，侵蝕愈嚴重。`, `An index rises 10% on day one and falls 9.09% on day two, back to where it began. The 2× ETF is at 1.20 × (1 − 0.1818) = 0.982, a loss of 1.8%. The choppier the market, the greater the drag.`],
        ['h3', `組合用途`, `Portfolio uses`],
        ['ul', [`<b>效率管理</b>：現金股票化、再平衡、過渡管理、完成組合缺口。`, `<b>資產類別敞口</b>：核心持倉或戰術調整。`, `<b>主動和因子策略</b>：智能貝他、風險管理、主題投資、主動管理 ETF。`], [`<b>Efficient management</b>: equitising cash, rebalancing, transitions, filling gaps in a portfolio.`, `<b>Asset class exposure</b>: core holdings or tactical shifts.`, `<b>Active and factor strategies</b>: smart beta, risk management, thematic and actively managed ETFs.`]],
        ['key', `短期看差價，長期看費用。ETN 有發行人信用風險。槓桿 ETF 每日重設，不宜長期持有。`, `Short term, watch the spread; long term, the fee. ETNs carry issuer credit risk. Leveraged ETFs reset daily and don't suit long holding.`]
      ]
    }
  ],
  quiz: [
    [`ETF 市價明顯高於 NAV。授權參與者會怎樣做？`, `An ETF trades well above NAV. An authorised participant will:`, [[`買入證券籃子，增設並沽出 ETF`, `Buy the basket, create and sell ETF shares`], [`買入 ETF，贖回並沽出證券`, `Buy ETF shares, redeem and sell the basket`], [`沽空證券籃子，持有 ETF`, `Short the basket and hold the ETF`]], 0, `增加供應，令溢價收窄。`, `The added supply shrinks the premium.`],
    [`實物贖回為何可以節省稅項？`, `Why does in-kind redemption save tax?`, [[`基金在贖回時不用付管理費`, `The fund pays no management fee`], [`基金可交出低成本證券而不變現收益`, `Low-cost lots leave without a taxable sale`], [`投資者出售時永遠不用納稅`, `Investors never owe any tax`]], 1, `減少要分派的資本增值。`, `It reduces the capital gains that must be distributed.`],
    [`哪項通常是 ETF 長期落後指數的主因？`, `What is usually the main reason an ETF lags its index over time?`, [[`證券借出`, `Securities lending`], [`投資者頻密買賣`, `Frequent trading by investors`], [`每年費用`, `Annual expenses`]], 2, `費用每日從 NAV 扣除。`, `Fees are deducted from NAV daily.`],
    [`來回佣金 0.05%，差價 0.10%，每年費用 0.30%，持有兩年。總成本是？`, `Round-trip commission is 0.05%, the spread 0.10%, the annual fee 0.30% and you hold for two years. Total cost is:`, [[`0.75%`, `0.75%`], [`0.45%`, `0.45%`], [`0.90%`, `0.90%`]], 0, `0.15% + 0.60%。`, `0.15% + 0.60%.`],
    [`哪類 ETF 的買賣差價通常最闊？`, `Which ETF usually has the widest bid–ask spread?`, [[`本國大型股`, `Domestic large-cap equity`], [`高收益公司債`, `High-yield corporate bond`], [`短期國債`, `Short-term government bond`]], 1, `相關證券較難買賣和對沖。`, `The underlying is harder to trade and hedge.`],
    [`持有 ETN 的投資者面對哪項特別風險？`, `Which risk is particular to holders of an ETN?`, [[`代表性抽樣`, `Representative sampling`], [`股息預扣稅`, `Dividend withholding tax`], [`發行人違約`, `Default by the issuer`]], 2, `ETN 是無抵押債務。`, `An ETN is unsecured debt.`],
    [`亞洲股票 ETF 在美國交易時段出現 1% 折讓。最可能的原因是？`, `An Asian equity ETF shows a 1% discount during US hours. The likeliest cause is:`, [[`NAV 按亞洲收市價，未及更新`, `Asian markets are shut, so NAV misses new news`], [`授權參與者全部同時違約`, `All the authorised participants have defaulted`], [`ETF 每年費用突然上升`, `The ETF's annual fee has suddenly gone up`]], 0, `ETF 價格先反映新資訊。`, `The ETF price reflects new information first.`],
    [`反向或槓桿 ETF 為何不宜長期持有？`, `Why do inverse and leveraged ETFs not suit long holding?`, [[`它們不能在交易所買賣`, `They can't trade on an exchange`], [`每日重設令複合回報偏離倍數`, `Daily resets distort compounded returns`], [`它們沒有管理費用`, `They charge no management fee`]], 1, `波動市中會被侵蝕。`, `Choppy markets erode them.`]
  ],
  terms: [
    [`授權參與者`, `Authorised participant (AP)`, `可以直接向基金增設和贖回單位的交易商。`, `A dealer allowed to create and redeem shares with the fund.`],
    [`增設單位`, `Creation unit`, `AP 與基金交易的大批單位。`, `The large block of shares in which APs deal.`],
    [`追蹤誤差`, `Tracking error`, `基金與指數回報差異的標準差。`, `The standard deviation of the return gap between fund and index.`],
    [`追蹤差異`, `Tracking difference`, `基金與指數在一段時間內的回報差。`, `The fund's return less the index's over a period.`],
    [`交易所買賣票據`, `Exchange-traded note (ETN)`, `與指數掛鈎的無抵押上市債務。`, `Listed unsecured debt linked to an index.`],
    [`現金股票化`, `Cash equitisation`, `用 ETF 或期貨令閒置現金跟隨市場。`, `Using ETFs or futures to give idle cash market exposure.`]
  ]
});
