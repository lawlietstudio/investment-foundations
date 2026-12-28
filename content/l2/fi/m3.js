/* CFA Level II · Fixed Income · LM3 — Valuation and Analysis of Bonds with Embedded Options (original content) */
IF.addModule({
  id: 'l2fi3',
  intro: [
    `很多債券附有期權：發行人可以提早贖回，投資者可以提早回售，或把債券換成股票。本單元用利率樹為這些期權估值，並說明它們怎樣改變債券的存續期、凸性和息差。`,
    `Many bonds come with options: the issuer may call, the investor may put, or the bond may convert into shares. This module values those options with a rate tree and shows how they change duration, convexity and spread.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`可贖回和可回售債券的估值`, `Valuing callable and putable bonds`],
      blocks: [
        ['f', [`可贖回債券 = 普通債券 − 認購期權；可回售債券 = 普通債券 + 認沽期權`, `Callable = straight bond − call; putable = straight bond + put`], `贖回權屬於發行人；回售權屬於投資者`, `The call belongs to the issuer; the put to the investor`],
        ['p', `用利率樹估值時，每個節點先計算繼續持有的價值，再檢查期權：可贖回債券取「計算值」和「贖回價」的<b>較低者</b>；可回售債券取<b>較高者</b>。`, `On the tree, first compute each node's hold value, then check the option: a callable takes the <b>lower</b> of that value and the call price; a putable takes the <b>higher</b>.`],
        ['ex', `例子：三年期、票息 4.5%`, `Example: three years, 4.5% coupon`, `沿用上一單元的樹（波幅 15%），第一和第二年末可按 100 行使。普通債券 101.40。可贖回：兩年後低利率節點由 100.79 降至 100，一年後低利率節點再降至 100，今日 = 100.81，贖回權值 0.58。可回售：兩年後高利率節點由 97.93 和 99.55 升至 100，今日 = 102.15，回售權值 0.75。`, `Use the last module's tree (15% volatility), with exercise at 100 at the end of years one and two. The straight bond is worth 101.40. Callable: the low node in two years falls from 100.79 to 100 and so does the low node in one, giving 100.81 today; the call is worth 0.58. Putable: the two higher-rate nodes in two years rise from 97.93 and 99.55 to 100, giving 102.15 today; the put is worth 0.75.`],
        ['w', 'ratetree', {}],
        ['tbl', { head: [[`改變`, `Change`], [`可贖回債券`, `Callable`], [`可回售債券`, `Putable`]], rows: [
          [[`波幅上升`, `Volatility rises`], [`價值下跌`, `Value falls`], [`價值上升`, `Value rises`]],
          [[`利率下跌`, `Rates fall`], [`升幅受限`, `Upside is limited`], [`與普通債券相若`, `Rises like a straight bond`]],
          [[`利率上升`, `Rates rise`], [`與普通債券相若`, `Falls like a straight bond`], [`跌幅受限`, `Downside is limited`]],
          [[`曲線由向上變平`, `Upward curve flattens`], [`贖回權價值上升`, `The call gains value`], [`回售權價值下跌`, `The put loses value`]]] }],
        ['key', `在每個節點，發行人按自己利益行使贖回權，投資者按自己利益行使回售權。波幅上升，兩種期權都更值錢。`, `At each node the issuer exercises the call for its own benefit and the investor the put for theirs. Higher volatility makes both options worth more.`]
      ]
    },
    {
      id: 'l2',
      title: [`OAS、存續期、凸性和浮息債券`, `OAS, duration, convexity and floaters`],
      blocks: [
        ['p', `<b>期權調整息差（OAS）</b>是加在利率樹每個節點上、使模型價值等於市價的固定息差。它已剔除期權的影響，所以可以比較不同債券的信用和流動性補償。`, `The <b>option-adjusted spread (OAS)</b> is the constant added to every rate on the tree so that model value equals price. The option's effect is removed, so it compares pay for credit and liquidity risk across bonds.`],
        ['ex', `例子：OAS`, `Example: OAS`, `上述可贖回債券由一間公司發行，市價 100.20，低於無風險樹的 100.81。每個節點加 33 個基點後，模型價值正好是 100.20，所以 OAS = 33 個基點。如果同等信用和流動性的債券 OAS 是 25 個基點，這隻債券相對便宜。`, `A company issues the callable bond above and it trades at 100.20, below the 100.81 on the risk-free tree. Adding 33 basis points at every node brings the model to 100.20, so the OAS is 33. If bonds of similar credit and liquidity have an OAS of 25, this one is relatively cheap.`],
        ['p', `<b>波幅假設影響 OAS</b>：假設波幅上升，可贖回債券的模型價值下跌，更接近市價，OAS <b>下降</b>；可回售債券的 OAS 則<b>上升</b>。`, `<b>The volatility assumption matters</b>: raising it lowers a callable's model value towards the price, so OAS <b>falls</b>; for a putable, OAS <b>rises</b>.`],
        ['f', [`有效存續期 = (PV<sub>−</sub> − PV<sub>+</sub>) ÷ (2 × Δ曲線 × PV<sub>0</sub>)`, `Effective duration = (PV<sub>−</sub> − PV<sub>+</sub>) ÷ (2 × Δcurve × PV<sub>0</sub>)`], `先求 OAS，再把曲線平行移動、重建利率樹、以同一 OAS 重新估值`, `Find the OAS, shift the curve, rebuild the tree and revalue with the same OAS`],
        ['tbl', { head: [[`債券`, `Bond`], [`有效存續期`, `Effective duration`], [`有效凸性`, `Effective convexity`]], rows: [
          [[`普通`, `Straight`], [`最長`, `Longest`], [`正、較低`, `Positive, low`]],
          [[`可贖回`, `Callable`], [`利率低時縮短`, `Shortens when rates are low`], [`接近贖回價時變成負數`, `Turns negative near the call price`]],
          [[`可回售`, `Putable`], [`利率高時縮短`, `Shortens when rates are high`], [`永遠為正，接近回售價時更高`, `Always positive, higher near the put price`]]] }],
        ['p', `<b>單邊存續期</b>分別量度上移和下移，對接近行使價的含期權債券更準確：可贖回債券對利率上升較敏感，可回售債券對利率下降較敏感。<b>關鍵利率存續期</b>則顯示哪個年期影響最大：高票息可贖回債券對贖回日附近的利率較敏感。`, `<b>One-sided durations</b> measure up and down moves separately and work better near the strike: callables react more to rising rates and putables to falling ones. <b>Key rate durations</b> show which maturity matters: a high-coupon callable is most sensitive to rates near its call date.`],
        ['h3', `有上限或下限的浮息債券`, `Capped and floored floaters`],
        ['p', `有上限浮息債券 = 普通浮息債券 − 上限（屬發行人）；有下限 = 普通浮息債券 + 下限（屬投資者）。用樹估值時，票息由節點利率決定，再受上下限約束。`, `A capped floater = straight floater − cap (the issuer's); a floored floater = straight floater + floor (the investor's). On the tree, each node's rate sets the coupon, subject to the cap or floor.`],
        ['ex', `例子：上限 4.5%`, `Example: a 4.5% cap`, `三年期浮息債券，票息等於一年期基準利率。沒有上限時價值必定是 100。加入 4.5% 上限後，在利率 4.623%、4.974%、6.715% 的節點，票息只有 4.5%。逐點計算，價值 = 99.25，上限值 0.75。`, `A three-year floater pays the one-year benchmark rate; with no cap it is worth exactly 100. With a 4.5% cap, the coupon is only 4.5% at the 4.623%, 4.974% and 6.715% nodes. Working back, it is worth 99.25, so the cap is worth 0.75.`],
        ['key', `比較含期權債券用 OAS，不用 Z 息差。可贖回債券在低利率時存續期縮短、凸性變負；可回售債券凸性永遠為正。`, `Compare bonds with options on OAS, not Z-spread. A callable's duration shrinks and convexity turns negative at low rates; a putable's convexity stays positive.`]
      ]
    },
    {
      id: 'l3',
      title: [`可轉換債券`, `Convertible bonds`],
      blocks: [
        ['p', `可轉換債券讓持有人把債券換成指定數量的普通股。投資者接受較低票息，換取股價上升的機會；發行人則節省利息，並可能避免還本，但會攤薄股東。`, `A convertible lets the holder swap the bond for a set number of common shares. Investors accept a lower coupon for a share in the upside; issuers save interest and may avoid repaying principal, at the cost of dilution.`],
        ['tbl', { head: [[`概念`, `Concept`], [`計算`, `Calculation`]], rows: [
          [[`轉換比率`, `Conversion ratio`], [`每張債券可換股數 = 面值 ÷ 轉換價`, `Shares per bond = par ÷ conversion price`]],
          [[`轉換價值`, `Conversion value`], [`股價 × 轉換比率`, `Share price × conversion ratio`]],
          [[`最低價值`, `Minimum value`], [`轉換價值和普通債券價值的較高者`, `Greater of conversion value and straight value`]],
          [[`市場轉換價`, `Market conversion price`], [`可轉換債券市價 ÷ 轉換比率`, `Convertible price ÷ conversion ratio`]],
          [[`每股轉換溢價`, `Conversion premium per share`], [`市場轉換價 − 股價`, `Market conversion price − share price`]],
          [[`相對普通債券的溢價`, `Premium over straight value`], [`市價 ÷ 普通債券價值 − 1`, `Price ÷ straight value − 1`]]] }],
        ['ex', `例子：逐項計算`, `Example: step by step`, `面值 1,000，轉換價 40，所以轉換比率 25。股價 36，市價 1,050，同類普通債券值 880。轉換價值 = 900；最低價值 = 900；市場轉換價 = 42；每股溢價 = 6，即 16.7%；相對普通債券溢價 19.3%。`, `Par is 1,000 and the conversion price 40, so the ratio is 25. The share is at 36, the bond at 1,050, and a similar straight bond is worth 880. Conversion value is 900, minimum value 900, market conversion price 42, premium per share 6 or 16.7%, and the premium over straight value 19.3%.`],
        ['w', 'convert', {}],
        ['f', [`可轉換可贖回債券 = 普通債券 + 股票認購期權 − 發行人贖回權`, `Callable convertible = straight bond + call on the shares − issuer's call`], `如附有回售權，再加上投資者的認沽期權`, `Add the investor's put if the bond is also putable`],
        ['p', `<b>風險與回報</b>：股價遠高於轉換價時，它像股票；遠低於時，像普通債券，主要受利率和信用影響；中間是混合型。與直接買股票比較，下跌時有債券價值支持（但這個「地板」會隨利率和信用息差移動），上升時因已付溢價而回報略低。`, `<b>Risk and return</b>: when the share is well above the conversion price it behaves like equity; well below, like a straight bond driven by rates and credit; in between it is a hybrid. Against owning the shares, it is cushioned on the way down (though this "floor" moves with rates and credit spreads) and earns a little less on the way up because of the premium paid.`],
        ['p', `發行人通常在轉換價值高於贖回價時宣布贖回，<b>迫使轉換</b>，從而停止付息並避免還本。`, `Issuers often call when conversion value exceeds the call price, to <b>force conversion</b>, ending interest payments and avoiding repayment.`],
        ['key', `最低價值是轉換價值和普通債券價值的較高者。可轉換債券 = 普通債券 + 股票認購期權；普通債券價值不是固定的下限。`, `Minimum value is the greater of conversion and straight value. A convertible = straight bond + call on the shares; the straight value isn't a fixed floor.`]
      ]
    }
  ],
  quiz: [
    [`普通債券值 103.20，可贖回債券值 101.90。贖回權值多少？`, `A straight bond is worth 103.20 and the callable version 101.90. The call is worth:`, [[`1.30`, `1.30`], [`−1.30`, `−1.30`], [`205.10`, `205.10`]], 0, `103.20 − 101.90 = 1.30。`, `103.20 − 101.90 = 1.30.`],
    [`某節點計算出的價值是 98.60，投資者可按 100 回售。節點價值應是？`, `A node's computed value is 98.60 and the investor can put at 100. The node value is:`, [[`98.60`, `98.60`], [`100.00`, `100.00`], [`99.30`, `99.30`]], 1, `投資者會行使，取較高者。`, `The investor exercises, so take the higher.`],
    [`提高利率波幅假設，可贖回債券的 OAS 會？`, `Raising the volatility assumption makes a callable bond's OAS:`, [[`上升`, `Rise`], [`不變`, `Stay the same`], [`下降`, `Fall`]], 2, `模型價值下跌，只需較小息差便等於市價。`, `Model value falls, so a smaller spread is needed to match the price.`],
    [`PV<sub>0</sub> = 101.0，曲線下移 0.25% 時 101.6，上移 0.25% 時 100.0。有效存續期最接近？`, `PV<sub>0</sub> is 101.0; it is 101.6 with the curve down 0.25% and 100.0 with it up 0.25%. Effective duration is closest to:`, [[`3.2`, `3.2`], [`6.3`, `6.3`], [`1.6`, `1.6`]], 0, `1.6 ÷ (2 × 0.0025 × 101) = 3.17。`, `1.6 ÷ (2 × 0.0025 × 101) = 3.17.`],
    [`哪種債券在利率很低時最可能出現負凸性？`, `Which bond is most likely to show negative convexity when rates are very low?`, [[`可回售債券`, `Putable bond`], [`可贖回債券`, `Callable bond`], [`普通債券`, `Straight bond`]], 1, `價格被贖回價壓住。`, `Its price is held down by the call price.`],
    [`有上限的浮息債券，價值相對普通浮息債券：`, `Compared with a straight floater, a capped floater is worth:`, [[`較高`, `More`], [`一樣`, `The same`], [`較低`, `Less`]], 2, `投資者等於沽出了上限。`, `The investor has in effect sold the cap.`],
    [`轉換比率 20，股價 55，普通債券價值 940。最低價值是多少？`, `The conversion ratio is 20, the share price 55 and straight value 940. The minimum value is:`, [[`1,100`, `1,100`], [`940`, `940`], [`1,000`, `1,000`]], 0, `20 × 55 = 1,100，高於 940。`, `20 × 55 = 1,100, above 940.`],
    [`可轉換債券市價 1,200，轉換比率 25，股價 40。轉換溢價比率是？`, `A convertible trades at 1,200 with a ratio of 25 and a share price of 40. The conversion premium ratio is:`, [[`8%`, `8%`], [`20%`, `20%`], [`48%`, `48%`]], 1, `市場轉換價 48；48 ÷ 40 − 1 = 20%。`, `Market conversion price is 48; 48 ÷ 40 − 1 = 20%.`]
  ],
  terms: [
    [`期權調整息差`, `Option-adjusted spread (OAS)`, `剔除內含期權影響後的固定息差。`, `The constant spread after removing the effect of embedded options.`],
    [`有效存續期`, `Effective duration`, `基準曲線平行移動時的價格敏感度，適用於含期權債券。`, `Price sensitivity to a parallel shift in the benchmark curve; works for bonds with options.`],
    [`單邊存續期`, `One-sided duration`, `分別量度利率上升或下降的存續期。`, `Duration measured for a rise or a fall in rates alone.`],
    [`負凸性`, `Negative convexity`, `利率下跌時價格升幅逐漸縮小的特性。`, `Price gains that shrink as rates fall.`],
    [`轉換比率`, `Conversion ratio`, `每張可轉換債券可換得的股數。`, `The number of shares received per convertible bond.`],
    [`市場轉換價`, `Market conversion price`, `透過買入可轉換債券取得每股的實際成本。`, `The effective cost per share when buying through the convertible.`],
    [`強制轉換`, `Forced conversion`, `發行人宣布贖回，促使持有人轉股。`, `An issuer calling the bond to push holders into converting.`]
  ]
});
