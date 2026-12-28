/* CFA Level II · Alternative Investments · LM4 — Hedge Fund Strategies (original content) */
IF.addModule({
  id: 'l2ai4',
  intro: [
    `「對沖基金」不是一種資產，而是一批差異很大的策略。本單元按六個類別說明它們怎樣賺錢、有甚麼風險、流動性和槓桿如何，再用因子模型看清背後的風險，以及加入傳統組合後的效果。`,
    `"Hedge funds" are not one asset but a set of very different strategies. This module takes six groups in turn: how each makes money, its risks, liquidity and leverage. It then uses factor models to reveal the exposures underneath, and looks at what an allocation does to a traditional portfolio.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`股票和事件驅動策略`, `Equity and event-driven strategies`],
      blocks: [
        ['p', `對沖基金的共同特點：監管較寬、可以沽空和用槓桿、投資範圍廣、流動性條款較嚴（鎖定期、贖回通知），以及管理費加業績費。常見的分類有六種：股票、事件驅動、相對價值、機會型、專門型和多經理。`, `Common features: lighter regulation, freedom to short and borrow, wide mandates, tight liquidity terms (lock-ups, notice periods), and management plus performance fees. A common scheme has six groups: equity, event-driven, relative value, opportunistic, specialist and multi-manager.`],
        ['tbl', { head: [[`股票策略`, `Equity strategy`], [`做法`, `Method`], [`風險特徵`, `Risk profile`]], rows: [
          [[`長短倉`, `Long/short`], [`買入低估、沽空高估；通常淨長倉 40%–60%`, `Buy undervalued, short overvalued; usually 40%–60% net long`], [`有部分市場風險；目標是以一半波幅取得接近股市的回報`, `Some market beta; aims for near-equity returns at about half the volatility`]],
          [[`專注沽空`, `Dedicated short`], [`只沽空或偏重沽空有問題的公司`, `Mostly or only short troubled firms`], [`與股市負相關；長期回報低、波動大`, `Negative correlation; low long-run return, volatile`]],
          [[`股票市場中性`, `Equity market neutral`], [`長短倉配對，貝他接近零`, `Matched longs and shorts, beta near zero`], [`波幅低；要靠較高槓桿`, `Low volatility; needs more leverage`]]] }],
        ['tbl', { head: [[`事件策略`, `Event strategy`], [`做法`, `Method`], [`風險特徵`, `Risk profile`]], rows: [
          [[`合併套利`, `Merger arbitrage`], [`買目標公司；換股交易再沽空收購方`, `Buy the target; in share deals also short the acquirer`], [`回報穩定，但交易失敗時大虧：如同沽出認沽期權；常用 3 至 5 倍槓桿`, `Steady gains with large losses if a deal fails, like a short put; often 3 to 5 times leverage`]],
          [[`困境證券`, `Distressed securities`], [`買入破產或受壓公司的債券，參與重組或等待清盤`, `Buy debt of bankrupt or stressed firms; join the reorganisation or await liquidation`], [`回報較高但不穩定；流動性低、槓桿低、有法律風險`, `Higher but lumpy returns; illiquid, low leverage, legal risk`]]] }],
        ['ex', `例子：合併套利`, `Example: merger arbitrage`, `收購價每股 50 元，目標公司現價 47 元，預計六個月完成。成功賺 3 元（6.4%，年化約 13%）；失敗預計跌至 35 元，虧損 12 元。損益平衡機率 = 12 ÷ (3 + 12) = 80%。你估計成功機會 90%，每股預期收益 = 0.9 × 3 − 0.1 × 12 = +1.5 元。`, `The offer is $50 a share, the target trades at $47 and completion is six months away. Success earns $3 (6.4%, about 13% annualised); failure would mean $35, a loss of $12. The break-even probability is 12 ÷ (3 + 12) = 80%. If you put success at 90%, the expected gain is 0.9 × 3 − 0.1 × 12 = +$1.5 a share.`],
        ['w', 'mergerarb', {}],
        ['key', `長短倉仍有市場風險，市場中性則幾乎沒有。合併套利賺少蝕多，回報左偏。`, `Long/short still carries market risk; market neutral carries almost none. Merger arbitrage wins small and loses big: a left-skewed return.`]
      ]
    },
    {
      id: 'l2',
      title: [`相對價值和機會型策略`, `Relative value and opportunistic strategies`],
      blocks: [
        ['tbl', { head: [[`策略`, `Strategy`], [`做法`, `Method`], [`風險特徵`, `Risk profile`]], rows: [
          [[`固定收益套利`, `Fixed-income arbitrage`], [`利用孳息曲線或同類債券的錯價；買較便宜、沽較貴`, `Exploit curve or bond mispricing: buy cheap, short dear`], [`每筆利潤小，槓桿很高；危機時流動性消失而價差擴大`, `Tiny margins, very high leverage; spreads blow out when liquidity dries up`]],
          [[`可轉換債券套利`, `Convertible arbitrage`], [`買入可轉債，沽空 delta 股股票`, `Buy convertibles, short delta shares`], [`買入低估的波幅；受信用、流動性和沽空限制影響`, `Long cheap volatility; exposed to credit, liquidity and short-sale limits`]],
          [[`全球宏觀`, `Global macro`], [`由上而下對利率、貨幣、股市和商品作方向或相對判斷`, `Top-down directional or relative views on rates, currencies, equities, commodities`], [`回報不穩定；市場受壓時往往有分散作用`, `Uneven returns; often diversifies in stress`]],
          [[`管理期貨`, `Managed futures`], [`以系統化趨勢或反趨勢訊號買賣期貨`, `Systematic trend or counter-trend signals in futures`], [`流動性高、槓桿高；回報右偏，常在危機中獲利；訊號會因擁擠而失效`, `Liquid, high leverage; right-skewed, often gains in crises; signals decay as they crowd`]]] }],
        ['ex', `例子：可轉換債券套利`, `Example: convertible arbitrage`, `可轉債市價 1,050，轉換比率 25，股價 36，delta 0.6。買入一張債券，沽空 25 × 0.6 = 15 股。股價跌至 30：假設債券跌至 970，虧損 80；沽空獲利 15 × 6 = 90，淨賺 10。股價升至 42：假設債券升至 1,152，賺 102；沽空虧損 90，淨賺 12。大升大跌都賺錢，因為持有正 gamma。`, `A convertible trades at 1,050 with a ratio of 25, the share at 36 and delta 0.6. Buy one bond and short 25 × 0.6 = 15 shares. If the share falls to 30 and the bond to 970, the loss of 80 is beaten by a gain of 15 × 6 = 90 on the short: +10. If the share rises to 42 and the bond to 1,152, the gain of 102 beats the loss of 90: +12. Large moves either way pay, because the position is long gamma.`],
        ['p', `<b>時間序列動量</b>（管理期貨常用）：每項資產與自己的過往趨勢比較，組合可以整體淨長或淨短。<b>橫截面動量</b>：同類資產互相比較，買強沽弱，整體接近中性。`, `<b>Time-series momentum</b>, common in managed futures, compares each asset with its own past, so the book can be net long or short. <b>Cross-sectional momentum</b> ranks assets against each other, buying the strong and selling the weak, and is near neutral overall.`],
        ['key', `相對價值策略用高槓桿賺取小錯價，最怕流動性消失。宏觀和管理期貨流動性高，危機中常有分散作用。`, `Relative value earns small mispricings with high leverage and fears illiquidity. Macro and managed futures are liquid and often help in a crisis.`]
      ]
    },
    {
      id: 'l3',
      title: [`專門型、多經理和組合配置`, `Specialist, multi-manager and allocation`],
      blocks: [
        ['ul', [`<b>波幅交易</b>：在不同市場或年期買入便宜的波幅、沽出昂貴的波幅。買入波幅在危機中獲利，但長期要付出代價；沽出波幅收取溢價，但有尾部風險。`, `<b>再保險和壽險</b>：買入人壽保單或承擔巨災風險，回報與市場相關性低。壽險投資者希望受保人<b>死亡早於</b>預期、付出的退保價和保費較低。`], [`<b>Volatility trading</b>: buy cheap and sell dear volatility across markets or maturities. Long volatility gains in crises but costs money over time; short volatility earns a premium with tail risk.`, `<b>Reinsurance and life settlements</b>: buy life policies or take catastrophe risk, with low correlation to markets. A life settlement investor gains if the insured dies <b>earlier</b> than expected and if the purchase price and premiums are low.`]],
        ['h3', `基金中的基金與多策略基金`, `Funds of funds against multi-strategy funds`],
        ['tbl', { head: [[``, ``], [`基金中的基金`, `Fund of funds`], [`多策略基金`, `Multi-strategy fund`]], rows: [
          [[`分散`, `Diversification`], [`多個獨立經理，營運風險分散`, `Several independent managers; operational risk is spread`], [`同一機構內多個團隊，營運風險集中`, `Teams within one firm; operational risk is concentrated`]],
          [[`資金調配`, `Reallocation`], [`慢，受贖回條款限制`, `Slow, limited by redemption terms`], [`快`, `Fast`]],
          [[`費用`, `Fees`], [`兩層；<b>沒有淨額抵銷</b>`, `Two layers; <b>no netting</b>`], [`一層；盈虧可先抵銷`, `One layer; gains and losses net first`]],
          [[`槓桿`, `Leverage`], [`較低`, `Lower`], [`較高`, `Higher`]]] }],
        ['ex', `例子：淨額抵銷的代價`, `Example: the cost of not netting`, `兩個團隊資金相同，扣除 1% 管理費後，甲賺 19%，乙虧 11%。<b>基金中的基金</b>：甲收 20% 業績費，淨得 15.2%；乙虧 11%；平均 2.1%，再減 1% 管理費和 10% 業績費，投資者得 1.0%。<b>多策略基金</b>：先合併，平均 4.0%，收 20% 業績費，投資者得 3.2%。`, `Two teams with equal capital return +19% and −11% after 1% management fees. In a <b>fund of funds</b>, the first takes a 20% performance fee, leaving 15.2%; with the −11% the average is 2.1%, and after another 1% management and 10% performance fee the investor gets 1.0%. In a <b>multi-strategy fund</b> the results net first to 4.0%, and after a 20% fee the investor gets 3.2%.`],
        ['h3', `因子模型`, `Factor models`],
        ['p', `用條件線性因子模型，把回報迴歸到股票、信用、貨幣和波幅等因子，並容許危機期間的敏感度不同。這可以顯示「市場中性」基金是否真的中性，以及它在受壓時的風險會否突然上升。`, `A conditional linear factor model regresses returns on equity, credit, currency and volatility factors, letting exposures differ in crises. It shows whether a "market-neutral" fund really is, and whether its risk jumps under stress.`],
        ['f', [`R<sub>t</sub> = α + Σ β<sub>i</sub>F<sub>i,t</sub> + D<sub>t</sub> × (α<sup>*</sup> + Σ β<sub>i</sub><sup>*</sup>F<sub>i,t</sub>) + ε`, `R<sub>t</sub> = α + Σ β<sub>i</sub>F<sub>i,t</sub> + D<sub>t</sub> × (α<sup>*</sup> + Σ β<sub>i</sub><sup>*</sup>F<sub>i,t</sub>) + ε`], `D 在危機期間是 1，平時是 0；帶 * 的係數是危機時的額外敏感度`, `D is 1 in crises and 0 otherwise; starred terms are the extra exposure in a crisis`],
        ['ex', `例子：危機時的真面目`, `Example: true colours in a crisis`, `某合併套利基金平時的股票貝他是 0.10，危機時的額外貝他是 0.35，顯著。即平時看來分散，大跌市時貝他變成 0.45。`, `A merger arbitrage fund has an equity beta of 0.10 in normal times and a significant extra 0.35 in crises. It looks diversifying, but in a crash its beta is 0.45.`],
        ['p', `把約兩成資金由傳統 60/40 組合轉到對沖基金，歷史上多能降低波幅、改善風險調整後回報。系統化期貨、股票市場中性、宏觀等對降低組合波幅較有效；困境證券和合併套利回報不錯，但尾部風險較高。注意歷史指數受倖存者和回填偏差影響，可能高估回報。`, `Moving about 20% of a traditional 60/40 portfolio into hedge funds has historically tended to lower volatility and improve risk-adjusted return. Systematic futures, equity market neutral and macro did most to cut volatility; distressed and merger arbitrage returned well but with fatter tails. Hedge fund indexes suffer survivorship and backfill bias, so past returns may be overstated.`],
        ['key', `基金中的基金兩層費用、不能抵銷盈虧；多策略基金可以，但營運風險集中。用條件因子模型檢查危機時的真正風險。`, `Funds of funds charge two layers with no netting; multi-strategy funds net but concentrate operational risk. Use conditional factor models to see risk in a crisis.`]
      ]
    }
  ],
  quiz: [
    [`哪種股票策略的市場貝他最接近零？`, `Which equity strategy has a market beta closest to zero?`, [[`長短倉`, `Long/short`], [`股票市場中性`, `Equity market neutral`], [`專注沽空`, `Dedicated short`]], 1, `長短倉配對以抵銷市場風險。`, `Longs and shorts are matched to cancel market risk.`],
    [`合併套利的回報特徵最似哪種倉位？`, `Merger arbitrage returns most resemble which position?`, [[`沽出認沽期權`, `A short put`], [`買入認沽期權`, `A long put`], [`買入跨式期權`, `A long straddle`]], 0, `穩定小額收益，偶然大虧。`, `Small steady gains with occasional large losses.`],
    [`收購價 80 元，現價 76 元，失敗預計跌至 60 元。損益平衡的成功機率是？`, `The offer is $80, the price $76 and failure would mean $60. The break-even probability of success is:`, [[`20%`, `20%`], [`95%`, `95%`], [`80%`, `80%`]], 2, `16 ÷ (4 + 16) = 80%。`, `16 ÷ (4 + 16) = 80%.`],
    [`哪項策略流動性高，而且在股市危機中往往獲利？`, `Which strategy is liquid and often gains in an equity crisis?`, [[`困境證券`, `Distressed securities`], [`管理期貨`, `Managed futures`], [`可轉換債券套利`, `Convertible arbitrage`]], 1, `趨勢策略可以做淡，回報右偏。`, `Trend strategies can go short, and returns are right-skewed.`],
    [`買入可轉債並沽空 delta 股股票，主要是：`, `Buying a convertible and shorting delta shares is mainly:`, [[`買入低估的波幅`, `Buying undervalued volatility`], [`看好股票`, `A bullish view on the share`], [`看淡利率`, `A bearish view on rates`]], 0, `delta 對沖後仍有正 gamma 和 vega。`, `After delta hedging, gamma and vega remain positive.`],
    [`基金中的基金相對多策略基金的主要缺點是？`, `What is the main drawback of a fund of funds against a multi-strategy fund?`, [[`營運風險過於集中`, `Too concentrated operational risk`], [`槓桿過高`, `Excessive leverage`], [`兩層費用，盈虧不能抵銷`, `Two fee layers with no netting`]], 2, `投資者要為賺錢的經理付業績費，即使整體虧損。`, `Investors pay winners' performance fees even if the whole loses.`],
    [`壽險保單投資者在哪種情況獲利最多？`, `A life settlement investor gains most when:`, [[`受保人較預期長壽`, `The insured lives longer than expected`], [`受保人較預期早逝`, `The insured dies earlier than expected`], [`保費大幅上升`, `Premiums rise sharply`]], 1, `較早收到賠償，並少付保費。`, `The payout comes sooner and fewer premiums are paid.`],
    [`因子模型顯示基金平時貝他 0.05，危機時額外貝他 0.60（顯著）。這代表？`, `A factor model shows a fund's beta is 0.05 normally, with a significant extra 0.60 in crises. This means:`, [[`分散作用在危機時大減`, `Diversification fades in a crisis`], [`基金永遠是市場中性`, `The fund is always market neutral`], [`基金在危機時沽空股票`, `The fund shorts shares in a crisis`]], 0, `危機時貝他約 0.65。`, `Its beta in a crisis is about 0.65.`]
  ],
  terms: [
    [`股票市場中性`, `Equity market neutral (EMN)`, `長短倉抵銷，使貝他接近零的策略。`, `Offsetting longs and shorts so that beta is near zero.`],
    [`合併套利`, `Merger arbitrage`, `買賣收購涉及的股票，賺取差價。`, `Trading the shares in a takeover to earn the spread.`],
    [`困境證券`, `Distressed securities`, `破產或接近破產公司的證券。`, `Securities of companies in or near bankruptcy.`],
    [`可轉換債券套利`, `Convertible bond arbitrage`, `買可轉債、沽空股票以取得低估的波幅。`, `Buying convertibles and shorting shares to gain cheap volatility.`],
    [`管理期貨`, `Managed futures`, `以系統化方法買賣期貨的策略。`, `Systematic trading of futures.`],
    [`淨額風險`, `Netting risk`, `即使整體虧損，仍要為賺錢團隊付業績費的風險。`, `The risk of paying performance fees to winners though the whole has lost.`],
    [`條件因子模型`, `Conditional factor model`, `容許危機時敏感度不同的因子模型。`, `A factor model letting exposures differ in crises.`]
  ]
});
