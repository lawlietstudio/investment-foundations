/* CFA Level III · Portfolio Management Pathway · LM5 — Yield Curve Strategies (original content) */
IF.addModule({
  id: 'l3xp5',
  intro: [
    `孳息曲線可以上落、變陡、變平，亦可彎曲。本單元說明在曲線不變、按遠期變動，或與市場看法不同時，怎樣調整存續期、曲線形狀和凸性。`,
    `Yield curves shift, steepen, flatten and bend. This module shows how to position duration, curve shape and convexity when the curve stays put, when it follows the forwards, and when your view differs from the market's.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`曲線變動和靜態策略`, `Curve changes and static strategies`],
      blocks: [
        ['p', `三種曲線變化：<b>水平</b>（平行移動）、<b>斜率</b>（長短息差）和<b>曲率</b>（蝴蝶息差）。`, `Curves change in <b>level</b> (parallel shift), <b>slope</b> (long minus short) and <b>curvature</b> (butterfly spread).`],
        ['f', [`蝴蝶息差 = 2 × 中期孳息率 − 短期 − 長期`, `Butterfly spread = 2 × medium yield − short − long`], `愈大，曲線愈彎`, `The larger, the more curved`],
        ['f', [`%Δ價格 ≈ −修正存續期 × Δ孳息率 + ½ × 凸性 ×（Δ孳息率）²`, `%Δprice ≈ −modified duration × Δyield + ½ × convexity × (Δyield)²`], ``],
        ['p', `<b>曲線不變時的靜態策略</b>：`, `<b>Static strategies when the curve stays put</b>:`],
        ['ul', [`<b>買入持有</b>：向上曲線下，買較長年期取得較高孳息。`, `<b>滾動曲線</b>：債券臨近到期，孳息率沿曲線下降而升價。`, `<b>套息</b>：回購融資買入較高息債券，或收取固定掉期。`, `<b>沽出凸性</b>：預期波幅低，沽出期權或買入可贖回債和 MBS，賺取額外孳息。`], [`<b>Buy and hold</b>: on an upward curve, extend for more yield.`, `<b>Ride the curve</b>: as bonds age, yields roll down and prices rise.`, `<b>Carry trade</b>: finance higher-yielding bonds with repo, or receive fixed on swaps.`, `<b>Sell convexity</b>: if volatility will be low, sell options or hold callables and MBS for extra yield.`]],
        ['ex', `例子：滾動曲線`, `Example: riding the curve`, `五年期孳息 3.6%，四年期 3.3%，曲線不變。買入五年期平價債持有一年：票息 3.6%，加上孳息下降 0.3% × 剩餘存續期約 3.7 = 1.1%，合共約 4.7%。相比買入一年期債（例如 2.5%），多賺 2.2%，但要承受曲線上移的風險。`, `Five-year yields are 3.6%, four-year 3.3%, and the curve holds. Buy the five-year at par for a year: 3.6% coupon plus a 0.3% yield drop on a remaining duration of about 3.7, or 1.1%: some 4.7% in all. That beats a one-year bond at, say, 2.5% by 2.2%, but bears the risk of the curve rising.`],
        ['key', `曲線不變而向上：延長年期、滾動、套息、沽凸性。`, `With a steady upward curve: extend, roll, carry, sell convexity.`]
      ]
    },
    {
      id: 'l2',
      title: [`動態策略`, `Dynamic strategies`],
      blocks: [
        ['tbl', { head: [[`看法`, `View`], [`部署`, `Position`]], rows: [
          [[`利率下跌（平行）`, `Rates fall in parallel`], [`增加存續期：買長債、期貨，收取固定`, `Add duration: long bonds, futures, receive fixed`]],
          [[`利率上升`, `Rates rise`], [`減少存續期：沽期貨、支付固定`, `Cut duration: sell futures, pay fixed`]],
          [[`變陡`, `Steepening`], [`長短債、短長債（子彈式較槓鈴式佳）`, `Long short-term, short long-term (bullet over barbell)`]],
          [[`變平`, `Flattening`], [`短短債、長長債（槓鈴式較子彈式佳）`, `Short short-term, long long-term (barbell over bullet)`]],
          [[`曲率減少（中段孳息相對下跌）`, `Less curvature (belly yields fall relatively)`], [`長中段、短兩端：長子彈、短槓鈴`, `Long the belly, short the wings: long bullet, short barbell`]],
          [[`曲率增加`, `More curvature`], [`短中段、長兩端：長槓鈴、短子彈`, `Short the belly, long the wings: long barbell, short bullet`]],
          [[`波幅上升`, `Volatility up`], [`增加凸性：買入期權、槓鈴式、少持可贖回債`, `Add convexity: buy options, barbell, fewer callables`]]] }],
        ['p', `斜率交易通常設計為<b>存續期中性</b>：兩邊 BPV 相等，只賺取斜率變化。變陡可由短息下跌（<b>牛市變陡</b>）或長息上升（<b>熊市變陡</b>）造成；如同時對水平有看法，便毋須中性。`, `Slope trades are usually <b>duration neutral</b>: equal BPV on each side, leaving only the slope. A curve may steepen because short yields fall (<b>bull steepening</b>) or long yields rise (<b>bear steepening</b>); with a view on level too, the trade needn't be neutral.`],
        ['ex', `例子：存續期中性的變陡交易`, `Example: a duration-neutral steepener`, `沽空 1 億元 10 年期（BPV 每百萬 850，共 85,000），買入兩年期（每百萬 190）。所需兩年期 = 85,000 ÷ 190 = 4.47 億元。如兩年期孳息跌 5 基點、10 年期升 15 基點：收益 = 85,000 × 5 + 85,000 × 15 = 170 萬元。`, `Short $100 million of ten-years (BPV of 850 per $1 million, 85,000 in all) and buy two-years (190 per $1 million): 85,000 ÷ 190 = $447 million. If two-year yields fall 5 basis points and ten-years rise 15, the gain is 85,000 × 5 + 85,000 × 15 = $1.7 million.`],
        ['key', `變陡用子彈式，變平用槓鈴式。先設 BPV 中性，再決定要不要方向。`, `Bullets for steepening, barbells for flattening. Set BPV neutral, then decide on direction.`]
      ]
    },
    {
      id: 'l3',
      title: [`關鍵利率存續期、跨貨幣和預期回報`, `Key rate durations, currencies and expected return`],
      blocks: [
        ['p', `<b>關鍵利率存續期（KRD）</b>顯示組合對曲線各點的敏感度，各 KRD 之和等於有效存續期。兩個組合存續期相同，KRD 分佈不同，在非平行移動時回報便會不同。`, `<b>Key rate durations (KRDs)</b> show sensitivity to each point on the curve and sum to effective duration. Portfolios of equal duration but different KRDs diverge when shifts aren't parallel.`],
        ['ex', `例子：存續期相同，回報不同`, `Example: same duration, different return`, `組合 KRD：2 年 0.4、5 年 1.0、10 年 2.5、30 年 1.1（合共 5.0）；基準：0.6、1.5、1.9、1.0（合共 5.0）。孳息變化：+20、+10、−15、−10 基點。相對回報 = 0.2 × 0.20 + 0.5 × 0.10 + 0.6 × 0.15 + 0.1 × 0.10 = +0.19%。`, `Portfolio KRDs are 0.4, 1.0, 2.5 and 1.1 at 2, 5, 10 and 30 years; the benchmark's 0.6, 1.5, 1.9 and 1.0. Both sum to 5.0. Yields change by +20, +10, −15 and −10 basis points. Relative return is 0.2 × 0.20 + 0.5 × 0.10 + 0.6 × 0.15 + 0.1 × 0.10 = +0.19%.`],
        ['w', 'krd', {}],
        ['p', `<b>跨貨幣</b>：比較兩國曲線水平和斜率。跨市場套息可以：各自在本幣做曲線交易；以固定兌固定的貨幣掉期；借低息貨幣、買高息債而<b>不對沖</b>匯率。如以遠期全數對沖，按拋補利率平價，利差大致消失，只剩斜率差異帶來的機會：在陡峭市場收取固定、在平坦市場支付固定。`, `<b>Across currencies</b>, compare levels and slopes. Inter-market carry can be earned by separate curve trades in each currency, by fixed-for-fixed currency swaps, or by borrowing low and buying high <b>unhedged</b>. With a full forward hedge, covered interest parity removes most of the rate gap, leaving only differences in slope: receive fixed in the steep market and pay fixed in the flat one.`],
        ['f', [`E(R) ≈ 孳息收入 + 滾動回報 + 基準孳息率變化影響 + 息差變化影響 + 匯率影響`, `E(R) ≈ yield income + rolldown + effect of benchmark yield change + effect of spread change + currency effect`], `信用債再減預期信用損失`, `Less expected credit loss for credit bonds`],
        ['w', 'essay', { s: [`經理 Akua 的組合與基準存續期同為 6.0。她認為央行將大幅減短息，而財政赤字令長息上升，10 年期大致不變。市場遠期則預期曲線不變。現組合為槓鈴式，集中於 2 年期和 30 年期，並持有 15% 可贖回債。她亦預期利率波幅會上升。`, `Akua's portfolio and benchmark both have a duration of 6.0. She expects the central bank to cut short rates sharply while deficits push long yields up, with ten-years about steady. Forwards imply no change in the curve. Her portfolio is a barbell in two- and thirty-year bonds with 15% in callables. She also expects rate volatility to rise.`], qs: [
          { q: [`指出她預期的曲線變化，並建議兩項與看法一致的調整。`, `Name the curve change she expects and recommend two adjustments consistent with it.`], a: [[`變陡（短息跌、長息升）。`, `Steepening: short yields fall and long yields rise.`, 1], [`減持 30 年期，增持 10 年或以下的中段（由槓鈴轉為子彈式），或做存續期中性的長 2 年、短 30 年交易。`, `Cut thirty-years and add intermediates (from barbell to bullet), or put on a duration-neutral long two-year, short thirty-year trade.`, 2], [`減低 30 年關鍵利率存續期，提高短端存續期，維持總存續期 6.0。`, `Lower the thirty-year key rate duration and raise the short end, keeping total duration at 6.0.`, 1]] },
          { q: [`就波幅看法，她應怎樣處理可贖回債？`, `Given her volatility view, what should she do about the callables?`], a: [[`減持或沽出：可贖回債屬沽出期權，波幅上升令其跑輸；換成無期權債券或買入期權以增加凸性。`, `Cut or sell them: they are short an option and underperform when volatility rises. Switch to option-free bonds or buy options to add convexity.`, 3]] }] }],
        ['key', `存續期相同，不代表曲線風險相同。逐點看 KRD。`, `Equal duration doesn't mean equal curve risk. Check KRDs point by point.`]
      ]
    }
  ],
  quiz: [
    [`預期曲線變平，存續期不變。應：`, `You expect flattening and want duration unchanged. You should:`, [[`由子彈式轉為槓鈴式`, `Move from bullet to barbell`], [`由槓鈴式轉為子彈式`, `Move from barbell to bullet`], [`全部持有中期債`, `Hold only intermediates`]], 0, `長債孳息相對下跌，槓鈴得益。`, `Long yields fall relatively, helping the barbell.`],
    [`2 年 3.0%、10 年 4.0%、30 年 4.4%。蝴蝶息差是？`, `Yields are 3.0% at two years, 4.0% at ten and 4.4% at thirty. The butterfly spread is:`, [[`1.4%`, `1.4%`], [`0.6%`, `0.6%`], [`−0.4%`, `−0.4%`]], 1, `8.0 − 7.4。`, `8.0 − 7.4.`],
    [`長兩年期 BPV 每百萬 200；沽空 10 年期總 BPV 90,000。存續期中性需要兩年期：`, `Two-years have a BPV of 200 per $1 million and the ten-year short totals 90,000. For duration neutrality buy two-years of:`, [[`9,000 萬`, `$90 million`], [`1.8 億`, `$180 million`], [`4.5 億`, `$450 million`]], 2, `90,000 ÷ 200。`, `90,000 ÷ 200.`],
    [`預期利率波幅下跌、曲線穩定。最合適的是：`, `Volatility should fall and the curve hold steady. The best choice is to:`, [[`買入可贖回債或 MBS`, `Buy callables or MBS`], [`買入掉期期權`, `Buy swaptions`], [`增加凸性`, `Add convexity`]], 0, `沽出凸性賺取孳息。`, `Selling convexity earns yield.`],
    [`組合和基準在 10 年點的 KRD 差是 +0.5，其他點相同；10 年孳息升 20 基點。相對回報約：`, `The portfolio's ten-year KRD exceeds the benchmark's by 0.5 with other points equal, and ten-year yields rise 20 basis points. Relative return is about:`, [[`+0.10%`, `+0.10%`], [`−0.10%`, `−0.10%`], [`−1.00%`, `−1.00%`]], 1, `−0.5 × 0.20%。`, `−0.5 × 0.20%.`],
    [`以遠期完全對沖匯率後，跨市場套息的主要剩餘來源是：`, `After a full forward hedge, the main remaining source of inter-market carry is:`, [[`利率水平差異`, `The gap in rate levels`], [`外幣升值`, `Currency gains`], [`曲線斜率差異`, `Differences in slope`]], 2, `水平差異被遠期匯率抵銷。`, `The forward removes the level gap.`]
  ],
  terms: [
    [`蝴蝶息差`, `Butterfly spread`, `量度孳息曲線曲率。`, `A measure of yield curve curvature.`],
    [`子彈式組合`, `Bullet portfolio`, `到期日集中於一點的組合。`, `Maturities concentrated at one point.`],
    [`槓鈴式組合`, `Barbell portfolio`, `集中於短期和長期的組合。`, `Holdings at the short and long ends.`],
    [`存續期中性`, `Duration neutral`, `長倉和短倉的 BPV 相等。`, `Equal BPV on long and short sides.`],
    [`關鍵利率存續期`, `Key rate duration (KRD)`, `對曲線某一年期孳息率變化的敏感度。`, `Sensitivity to the yield at one maturity.`]
  ]
});
