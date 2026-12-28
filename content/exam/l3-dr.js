/* Mock exam item sets — CFA Level III · Derivatives and Risk Management. Original cases written for this site; not CFA Institute material. */
IF.addCase('l3dr1', {
  title: [`Tamsin Ortega 的期權建議`, `Tamsin Ortega's option advice`],
  v: [
    ['p', `Tamsin Ortega 為三位客戶提供期權建議。Vireo 股票現價 60 元，三個月期權金如下：`, `Tamsin Ortega advises three clients on options. Vireo trades at $60, with these three-month premiums:`],
    ['tbl', { head: [[`行使價`, `Strike`], [`認購`, `Call`], [`認沽`, `Put`]], rows: [['55', '6.80', '1.30'], ['60', '3.60', '3.10'], ['65', '1.60', '6.00']] }],
    ['ul', [`<b>客戶甲</b>持有 Vireo，預期三個月內橫行，想增加收益，願意在 65 元沽出。`, `<b>客戶乙</b>沒有持股，溫和看好，想減低期權成本。`, `<b>客戶丙</b>沒有持股，認為公司的官司判決會令股價大幅變動，方向不明。`], [`<b>Client A</b> owns Vireo, expects it to go nowhere for three months, wants more income and would sell at 65.`, `<b>Client B</b> owns none, is mildly bullish and wants to lower option cost.`, `<b>Client C</b> owns none and expects a court ruling to move the price sharply, in an unknown direction.`]]
  ],
  qs: [
    [`客戶甲沽出 65 認購後，最大盈利是每股：`, `After selling the 65 call, client A's maximum gain per share is:`, [[`5.00 元`, `$5.00`], [`6.60 元`, `$6.60`], [`1.60 元`, `$1.60`]], 1, `65 − 60 + 1.60。`, `65 − 60 + 1.60.`],
    [`客戶乙做 60／65 牛市認購價差，打和價是：`, `Client B's 60/65 bull call spread breaks even at:`, [[`62.00 元`, `$62.00`], [`63.60 元`, `$63.60`], [`65.20 元`, `$65.20`]], 0, `淨付 2.00，60 + 2.00。`, `Net cost is 2.00: 60 + 2.00.`],
    [`客戶丙買入 60 跨式。股價到期跌至 52 元，每股盈虧是：`, `Client C buys the 60 straddle. If the price ends at 52, profit per share is:`, [[`+8.00 元`, `+$8.00`], [`−6.70 元`, `−$6.70`], [`+1.30 元`, `+$1.30`]], 2, `8 − 6.70。`, `8 − 6.70.`],
    [`如判決延後至期權到期後才公布，客戶丙最可能：`, `If the ruling is delayed until after expiry, client C will most likely:`, [[`因時間值流失而虧損`, `Lose to time decay`], [`因波幅不變而獲利`, `Gain, as volatility is unchanged`], [`不受影響`, `Be unaffected`]], 0, `股價沒有大變動，期權金流失。`, `With no big move, the premium decays.`]
  ]
});
IF.addCase('l3dr2', {
  title: [`Larkspur 基金的疊加策略`, `Larkspur's overlay`],
  v: [
    ['p', `Larkspur 基金有 4 億元：股票 2.4 億（貝他 1.0）、債券 1.6 億（存續期 5.5）。投資委員會決定暫時把 4,000 萬元由股票轉為債券，債券存續期 5.5，並以期貨落實。`, `The Larkspur fund has $400 million: $240 million in equities (beta 1.0) and $160 million in bonds (duration 5.5). The committee decides on a temporary shift of $40 million from equities to bonds with a duration of 5.5, using futures.`],
    ['p', `股票期貨每張價值 200,000 元，貝他 1.0。債券期貨 CTD 每張 BPV 100，轉換因子 0.85。基金亦持有一年期方差掉期：Vega 名義額 80,000 元，行使波幅 16%。`, `An equity futures contract is worth $200,000 with a beta of 1.0. The bond futures' CTD has a BPV of 100 and a conversion factor of 0.85. The fund also holds a one-year variance swap with a vega notional of $80,000 and a strike of 16%.`]
  ],
  qs: [
    [`應沽出多少張股票期貨？`, `How many equity futures should be sold?`, [[`1,200`, `1,200`], [`400`, `400`], [`200`, `200`]], 2, `4,000 萬 ÷ 20 萬。`, `$40 million ÷ $200,000.`],
    [`應買入的債券期貨最接近：`, `The number of bond futures to buy is closest to:`, [[`187`, `187`], [`259`, `259`], [`220`, `220`]], 0, `BPV 22,000 ÷ 100 × 0.85。`, `BPV of 22,000 ÷ 100 × 0.85.`],
    [`如實現波幅是 20%，方差掉期的買方收取：`, `If realised volatility is 20%, the variance swap buyer receives:`, [[`320,000 元`, `$320,000`], [`360,000 元`, `$360,000`], [`720,000 元`, `$720,000`]], 1, `2,500 ×（400 − 256）。`, `2,500 × (400 − 256).`],
    [`以期貨而非買賣證券落實的主要好處是：`, `The main benefit of using futures over trading securities is:`, [[`沒有保證金要求`, `No margin is needed`], [`消除基差風險`, `Basis risk disappears`], [`較快較平，不影響經理`, `It is quick and cheap to do`]], 2, `適合暫時的改變。`, `It suits a temporary change.`]
  ]
});
IF.addCase('l3dr3', {
  title: [`瑞士投資者的澳洲股票`, `A Swiss investor in Australia`],
  v: [
    ['p', `瑞士投資者持有澳洲股票組合。過去一年澳元回報 9%，澳元兌瑞郎貶值 6%。現時即期 CHF/AUD（每一澳元兌瑞郎）0.6000，六個月遠期 0.5910。`, `A Swiss investor holds Australian equities. Last year they returned 9% in Australian dollars, which fell 6% against the franc. Spot is 0.6000 francs per Australian dollar and the six-month forward 0.5910.`],
    ['p', `顧問以迴歸估計：本幣回報與匯率的相關系數 0.6，本幣回報波幅 16%，匯率波幅 12%。投資者亦有少量持倉在一個實施資本管制的新興市場。`, `The adviser estimates a correlation of 0.6 between domestic-currency return and the exchange rate, domestic-currency volatility of 16% and currency volatility of 12%. The investor also has a small holding in an emerging market with capital controls.`]
  ],
  qs: [
    [`過去一年以瑞郎計的回報最接近：`, `Last year's return in francs is closest to:`, [[`3.0%`, `3.0%`], [`2.5%`, `2.5%`], [`15.5%`, `15.5%`]], 1, `1.09 × 0.94 − 1 = 2.46%。`, `1.09 × 0.94 − 1 = 2.46%.`],
    [`以六個月遠期沽出澳元，轉倉回報是：`, `Selling Australian dollars six months forward has a roll yield of:`, [[`−1.5%`, `−1.5%`], [`+1.5%`, `+1.5%`], [`−0.9%`, `−0.9%`]], 0, `−0.009 ÷ 0.6000。`, `−0.009 ÷ 0.6000.`],
    [`最小方差對沖比率是：`, `The minimum-variance hedge ratio is:`, [[`0.45`, `0.45`], [`0.60`, `0.60`], [`0.80`, `0.80`]], 2, `0.6 × 16 ÷ 12。`, `0.6 × 16 ÷ 12.`],
    [`對沖新興市場貨幣最可能使用：`, `The emerging market currency would most likely be hedged with:`, [[`不交收遠期`, `Non-deliverable forwards`], [`交收本金的遠期`, `Deliverable forwards`], [`股票指數期貨`, `Equity index futures`]], 0, `資本管制限制交收。`, `Capital controls restrict delivery.`]
  ]
});
