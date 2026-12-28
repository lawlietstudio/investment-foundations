/* Mock exam item sets — CFA Level II · Derivatives. Original cases written for this site; not CFA Institute material. */
IF.addCase('l2dr1', {
  title: [`哈珀資產：三份遠期承諾`, `Harper Asset: three forward commitments`],
  v: [
    ['p', `Harper Asset Management 持有或考慮以下合約：`, `Harper Asset Management holds or is considering these contracts:`],
    ['ul', [`<b>指數遠期</b>：訂立時指數 4,000，連續複利無風險利率 3.5%，股息率 1.5%，年期六個月。三個月後，指數升至 4,200，利率不變。Harper 是長倉。`, `<b>利率掉期</b>：三年期、每年付款，本金 5,000 萬元；訂立時折現因子是 0.9804、0.9518、0.9200。Harper 收固定、付浮動。一年後，餘下兩次付款的因子是 0.9720 和 0.9400。`, `<b>債券期貨</b>：最便宜可交付債券淨價 108，應計利息 1.20，到期時應計利息 2.20；三個月內沒有票息，利率 2%，轉換因子 0.85。市場報價 125.40。`],
           [`<b>Index forward</b>: agreed when the index was 4,000, with a continuously compounded risk-free rate of 3.5%, dividend yield of 1.5% and a six-month term. Three months later the index is 4,200 and rates are unchanged. Harper is long.`, `<b>Interest rate swap</b>: three years, annual payments, $50 million notional; discount factors at the start were 0.9804, 0.9518 and 0.9200. Harper receives fixed and pays floating. A year later the factors for the two remaining payments are 0.9720 and 0.9400.`, `<b>Bond future</b>: the cheapest-to-deliver has a clean price of 108, accrued interest of 1.20, and accrued interest at expiry of 2.20; no coupon falls in the three months, the rate is 2% and the conversion factor 0.85. The market quote is 125.40.`]]
  ],
  qs: [
    [`指數遠期訂立時的價格最接近：`, `The index forward price when agreed was closest to:`, [[`4,040`, `4,040`], [`4,071`, `4,071`], [`3,960`, `3,960`]], 0, `4,000 × e^(0.02 × 0.5) = 4,040.2。`, `4,000 × e^(0.02 × 0.5) = 4,040.2.`],
    [`三個月後，每單位指數遠期對 Harper 的價值最接近：`, `Three months later, the forward's value to Harper per index unit is closest to:`, [[`160`, `160`], [`200`, `200`], [`179`, `179`]], 2, `4,200 × e^(−0.015 × 0.25) − 4,040.2 × e^(−0.035 × 0.25) = 179。`, `4,200 × e^(−0.015 × 0.25) − 4,040.2 × e^(−0.035 × 0.25) = 179.`],
    [`一年後，掉期對 Harper 的價值最接近：`, `After a year, the swap's value to Harper is closest to:`, [[`+32 萬元`, `+$320,000`], [`−32 萬元`, `−$320,000`], [`−17 萬元`, `−$170,000`]], 1, `舊利率 2.80%，新利率 3.14%；−0.333% × 1.912 × 5,000 萬 = −32 萬。`, `The old rate is 2.80%, the new 3.14%; −0.333% × 1.912 × $50 million = −$320,000.`],
    [`債券期貨的套利機會是：`, `The arbitrage in the bond future is to:`, [[`沽空債券，買入期貨`, `Short the bond and buy the future`], [`買入債券，沽出期貨`, `Buy the bond and sell the future`], [`沒有套利機會`, `Do nothing: none exists`]], 0, `理論報價 126.52，高於市場的 125.40，期貨偏低。`, `The fair quote is 126.52, above the market's 125.40, so the future is cheap.`]
  ]
});
IF.addCase('l2dr2', {
  title: [`期權交易檯`, `The options desk`],
  v: [
    ['p', `交易員 Ines Duarte 用兩種模型為期權定價。`, `Trader Ines Duarte prices options with two models.`],
    ['p', `<b>模型一（二項式，兩期）</b>：股價 80，每期上升因子 1.15、下跌因子 0.90，每期無風險利率 2%，認沽期權行使價 82。股票不派息。`, `<b>Model 1 (binomial, two periods)</b>: share price 80, up factor 1.15 and down factor 0.90 a period, risk-free rate 2% a period, and a put struck at 82. The share pays no dividend.`],
    ['p', `<b>模型二（BSM）</b>：股價 60，行使價 62，連續利率 4%，波幅 30%，三個月。N(d<sub>1</sub>) = 0.469，N(d<sub>2</sub>) = 0.410，e<sup>−rT</sup> = 0.990。市場上這份認購期權報 3.40。`, `<b>Model 2 (BSM)</b>: share price 60, strike 62, continuous rate 4%, volatility 30% and three months. N(d<sub>1</sub>) = 0.469, N(d<sub>2</sub>) = 0.410 and e<sup>−rT</sup> = 0.990. This call trades at 3.40.`]
  ],
  qs: [
    [`按模型一，歐式認沽期權的價值最接近：`, `With Model 1, the European put is worth about:`, [[`5.10`, `5.10`], [`4.47`, `4.47`], [`5.65`, `5.65`]], 1, `π = 48%；0.52² × 17.20 ÷ 1.02² = 4.47（中間節點價格 82.80，沒有回報）。`, `π = 48%; 0.52² × 17.20 ÷ 1.02² = 4.47, as the middle node of 82.80 pays nothing.`],
    [`同一條款的美式認沽期權，價值較歐式高約：`, `An American put with the same terms is worth more by about:`, [[`0.63`, `0.63`], [`1.23`, `1.23`], [`0.00`, `0.00`]], 0, `下跌節點行使得 10，高於持有的 8.77；0.52 × 10 ÷ 1.02 = 5.10。`, `At the down node exercise gives 10 against 8.77 held; 0.52 × 10 ÷ 1.02 = 5.10.`],
    [`按模型二，認購期權的價值最接近：`, `With Model 2, the call is worth about:`, [[`3.40`, `3.40`], [`4.36`, `4.36`], [`2.98`, `2.98`]], 2, `60 × 0.469 − 62 × 0.990 × 0.410 ≈ 2.98。`, `60 × 0.469 − 62 × 0.990 × 0.410 ≈ 2.98.`],
    [`根據市價，最準確的說法是：`, `Given the market price, the most accurate statement is that:`, [[`隱含波幅高於 30%`, `Implied volatility is above 30%`], [`隱含波幅低於 30%`, `Implied volatility is below 30%`], [`沽出認購後要沽空股票對沖`, `A short call is hedged by shorting shares`]], 0, `期權價值隨波幅上升；市價高於模型值。沽出認購要買入股票對沖。`, `Option value rises with volatility and the price exceeds the model. Short calls are hedged by buying shares.`]
  ]
});
