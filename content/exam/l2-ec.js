/* Mock exam item sets — CFA Level II · Economics. Original cases written for this site; not CFA Institute material. */
IF.addCase('l2ec1', {
  title: [`赤柱環球基金：外匯部的一天`, `Stanley Global Fund: a day on the currency desk`],
  v: [
    ['p', `Stanley Global Fund 以美元計價。外匯經理莫嘉欣（Kelly Mok）正檢討以下數據：`, `Stanley Global Fund reports in US dollars. Its currency manager, Kelly Mok, is reviewing these figures:`],
    ['tbl', { head: [[`報價`, `Quote`], [`買入價`, `Bid`], [`賣出價`, `Offer`]], rows: [['USD/EUR', '1.0800', '1.0803'], ['CHF/USD', '0.9000', '0.9004'], [[`交易商甲 CHF/EUR`, `Dealer A CHF/EUR`], '0.9690', '0.9700']] }],
    ['ul', [`基金早前以 USD/EUR 1.0650 賣出 2,000 萬歐元遠期，尚餘 90 天。現時同日到期的遠期報價是 1.0830–1.0835，90 天美元利率是 4.8%。`, `一年期利率：美元 4.8%，瑞士法郎 1.2%。`, `莫嘉欣考慮借入瑞士法郎，投資於美元。她預期一年內美元兌法郎會跌 2%。`], [`The fund earlier sold EUR 20 million forward at USD/EUR 1.0650, with 90 days left. The forward quote for the same date is now 1.0830–1.0835 and the 90-day dollar rate is 4.8%.`, `One-year rates are 4.8% in dollars and 1.2% in Swiss francs.`, `Mok is considering borrowing francs to invest in dollars. She expects the dollar to fall 2% against the franc over the year.`]]
  ],
  qs: [
    [`以交易商甲的報價進行三角套利，每 1 歐元的利潤最接近：`, `The triangular arbitrage profit per euro using dealer A's quote is closest to:`, [[`沒有利潤`, `No profit`], [`CHF 0.0020`, `CHF 0.0020`], [`CHF 0.0037`, `CHF 0.0037`]], 1, `隱含 CHF/EUR 買入價 = 0.9000 × 1.0800 = 0.9720，高於甲的賣出價 0.9700，利潤 0.0020。`, `The implied CHF/EUR bid is 0.9000 × 1.0800 = 0.9720, above dealer A's offer of 0.9700, for 0.0020.`],
    [`歐元遠期合約現時的市值最接近：`, `The euro forward contract's mark-to-market value is closest to:`, [[`−365,600 美元`, `−$365,600`], [`−370,000 美元`, `−$370,000`], [`365,600 美元`, `$365,600`]], 0, `平倉要以賣出價 1.0835 買入歐元：2,000 萬 × (1.0650 − 1.0835) = −370,000；÷ 1.012 = −365,613。`, `Closing out means buying euros at the 1.0835 offer: 20 million × (1.0650 − 1.0835) = −370,000; ÷ 1.012 = −365,613.`],
    [`如果莫嘉欣的預期正確，套息交易的利潤最接近：`, `If Mok's forecast is right, the carry trade profit is closest to:`, [[`3.6%`, `3.6%`], [`2.8%`, `2.8%`], [`1.5%`, `1.5%`]], 2, `1.048 × 0.98 − 1 − 0.012 = 1.50%。`, `1.048 × 0.98 − 1 − 0.012 = 1.50%.`],
    [`如果無拋補利率平價成立，美元兌法郎在一年內應該：`, `If uncovered interest rate parity held, over the year the dollar should, against the franc:`, [[`升約 3.6%`, `Rise about 3.6%`], [`跌約 3.4%`, `Fall about 3.4%`], [`維持不變`, `Stay unchanged`]], 1, `1.012 ÷ 1.048 − 1 = −3.4%；高息貨幣預期貶值。`, `1.012 ÷ 1.048 − 1 = −3.4%: the higher-rate currency is expected to fall.`]
  ]
});
IF.addCase('l2ec2', {
  title: [`兩個國家的長期增長`, `Long-run growth in two countries`],
  v: [
    ['p', `主權債分析員 Daniel Osei 比較兩個國家的長期增長前景：`, `Daniel Osei, a sovereign debt analyst, compares two countries' long-run growth prospects:`],
    ['tbl', { head: [[``, ``], [`阿瑪國`, `Amara`], [`貝里亞國`, `Beria`]], rows: [
      [[`TFP 增長`, `TFP growth`], '0.8%', '1.8%'], [[`資本份額 α`, `Capital share α`], '0.30', '0.40'], [[`資本增長`, `Capital growth`], '2.0%', '8.0%'], [[`勞動增長`, `Labour growth`], '−0.3%', '1.5%'], [[`人均收入（美元）`, `Income per head ($)`], '52,000', '9,000'], [[`儲蓄率`, `Saving rate`], '18%', '36%']] }],
    ['p', `貝里亞國政府剛宣佈兩項政策：為企業研發提供稅務優惠，以及取消大部分進口關稅。`, `Beria's government has just announced two policies: tax breaks for business R&amp;D and the removal of most import tariffs.`]
  ],
  qs: [
    [`按增長會計，貝里亞國的潛在 GDP 增長最接近：`, `By growth accounting, Beria's potential GDP growth is closest to:`, [[`5.9%`, `5.9%`], [`4.5%`, `4.5%`], [`11.3%`, `11.3%`]], 0, `1.8 + 0.4 × 8.0 + 0.6 × 1.5 = 5.9%。`, `1.8 + 0.4 × 8.0 + 0.6 × 1.5 = 5.9%.`],
    [`按新古典模型，貝里亞國的穩態總產出增長最接近：`, `In the neoclassical model, Beria's steady-state growth in total output is closest to:`, [[`3.0%`, `3.0%`], [`3.3%`, `3.3%`], [`4.5%`, `4.5%`]], 2, `1.8 ÷ 0.6 + 1.5 = 4.5%；現時 5.9% 高於穩態，因為仍在資本深化。`, `1.8 ÷ 0.6 + 1.5 = 4.5%; today's 5.9% is above it because capital is still deepening.`],
    [`按條件趨同假說，兩國的人均收入：`, `Under conditional convergence, the two countries' incomes per head:`, [[`長遠必定會相同`, `Must become equal over time`], [`基本條件不同，未必相同`, `Need not become equal`], [`差距必定會擴大`, `Must move further apart`]], 1, `儲蓄率、勞動增長和生產函數都不同，穩態水平也不同。`, `Saving rates, labour growth and production functions differ, so steady-state levels do too.`],
    [`支持研發稅務優惠最有力的理據是：`, `The strongest rationale for the R&amp;D tax break is that:`, [[`知識外溢令企業投資不足`, `Spillovers lead firms to underinvest`], [`研發可以降低儲蓄率`, `R&amp;D lowers the saving rate`], [`研發令資本邊際產出遞減`, `R&amp;D makes returns to capital diminish`]], 0, `社會回報高於私人回報，需要誘因。`, `Social returns exceed private returns, so an incentive is needed.`]
  ]
});
