/* CFA Level III · Asset Allocation · LM1 — Capital Market Expectations, Part 1 (original content) */
IF.addModule({
  id: 'l3aa1',
  intro: [
    `資產配置由「我們預期甚麼」開始。本單元說明怎樣有系統地形成資本市場預期、容易出錯的地方，以及怎樣由長期增長、經濟周期、政策和國際聯繫推論各類資產的前景。`,
    `Asset allocation starts from what we expect. This module shows how to form capital market expectations systematically, where they go wrong, and how to reason from trend growth, the cycle, policy and international links to the outlook for each asset class.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`框架和預測的難處`, `The framework, and why forecasting is hard`],
      blocks: [
        ['p', `<b>資本市場預期（CME）</b>是對各類資產風險與回報的預期。它必須<b>截面一致</b>（同一時間各資產的預測互相配合）和<b>跨期一致</b>（短期與長期預測不矛盾），否則組合會被不合理的差異帶偏。`, `<b>Capital market expectations (CME)</b> are expected risks and returns for asset classes. They must be <b>cross-sectionally consistent</b> (forecasts fit together at one date) and <b>intertemporally consistent</b> (short- and long-horizon forecasts agree), or spurious differences will steer the portfolio.`],
        ['ol', [`按目標客戶和期限，訂明所需的預期。`, `研究歷史表現和背後因素。`, `選定方法、模型和資料來源。`, `蒐集資料，留意定義和質素。`, `以經驗和判斷解讀現況。`, `作出預測，並記錄理由。`, `監察實際結果，改善過程。`], [`Specify the expectations needed for the client and horizon.`, `Study the historical record and what drove it.`, `Choose methods, models and data sources.`, `Collect the data, minding definitions and quality.`, `Interpret current conditions with experience and judgement.`, `Make forecasts and record the reasoning.`, `Monitor outcomes and improve the process.`]],
        ['tbl', { head: [[`難處`, `Problem`], [`例子`, `Example`]], rows: [
          [[`數據限制`, `Data limits`], [`時差、修訂、指數重定基準、定義改變`, `Lags, revisions, rebasing, changed definitions`]],
          [[`量度誤差和偏差`, `Measurement error and bias`], [`抄寫錯誤、倖存者偏差、估值平滑令波幅和相關性偏低`, `Transcription error, survivorship, and appraisal smoothing that understates volatility and correlation`]],
          [[`歷史估計的限制`, `Limits of history`], [`制度改變令數據不平穩；短樣本估計不準`, `Regime changes make data nonstationary; short samples are imprecise`]],
          [[`事後與事前風險`, `Ex post versus ex ante risk`], [`過去擔心而沒有發生的危機，令歷史回報高估預期回報`, `A feared crisis that never came makes past returns overstate expected returns`]],
          [[`分析方法偏差`, `Analytical bias`], [`數據挖掘、選取特定時段`, `Data mining and picking the time period`]],
          [[`忽略現況`, `Ignoring conditions`], [`在衰退時使用全周期平均值`, `Using full-cycle averages in a recession`]],
          [[`相關當作因果`, `Correlation as causation`], [`忽略非線性關係和第三個變數`, `Missing non-linear links or a third variable`]],
          [[`心理偏差`, `Psychological traps`], [`錨定、維持現狀、確認、過度自信、過分審慎、易記性`, `Anchoring, status quo, confirmation, overconfidence, prudence, availability`]],
          [[`模型不確定性`, `Model uncertainty`], [`模型、參數或輸入選錯`, `Wrong model, parameters or inputs`]]] }],
        ['key', `好的預期要一致、不偏、有紀錄。看歷史時先問：制度有沒有改變？有沒有擔心過而沒有發生的災難？`, `Good expectations are consistent, unbiased and documented. Ask of any history: has the regime changed, and was there a feared disaster that never came?`]
      ]
    },
    {
      id: 'l2',
      title: [`趨勢增長和預測方法`, `Trend growth and forecasting methods`],
      blocks: [
        ['f', [`GDP 趨勢增長 = 勞動投入增長（人口 + 參與率 + 工時）+ 勞動生產力增長（資本深化 + 全要素生產力）`, `Trend GDP growth = growth in labour input (population + participation + hours) + labour productivity growth (capital deepening + total factor productivity)`], ``, ``],
        ['ex', `例子：由增長到股票和利率`, `Example: from growth to equities and rates`, `勞動力增長 0.4%，參與率變化 0.1%，資本深化 0.7%，全要素生產力 0.8%，趨勢實質增長 2.0%。加通脹 2.2%，名義增長 4.2%。長期而言，企業盈利不可能永遠快過名義 GDP；而政府債券孳息率亦會向名義增長靠近。`, `Labour force growth of 0.4%, participation 0.1%, capital deepening 0.7% and total factor productivity 0.8% give trend real growth of 2.0%. With 2.2% inflation, nominal growth is 4.2%. In the long run profits can't outgrow nominal GDP forever, and government bond yields gravitate towards nominal growth.`],
        ['p', `<b>外生衝擊</b>（政策改變、新產品和技術、地緣政治、天災、天然資源、金融危機）可以改變趨勢。金融危機往往令產出<b>水平</b>永久下降，有時連<b>增長率</b>亦下降，因為信貸和投資長期疲弱。`, `<b>Exogenous shocks</b> (policy changes, new products and technology, geopolitics, natural disasters, natural resources, financial crises) can shift the trend. Financial crises often lower the <b>level</b> of output for good and sometimes the <b>growth rate</b>, as credit and investment stay weak.`],
        ['tbl', { head: [[`方法`, `Method`], [`優點`, `Pros`], [`缺點`, `Cons`]], rows: [
          [[`計量模型`, `Econometric models`], [`考慮多個因素；可一致地分析情景`, `Many factors; consistent scenario analysis`], [`複雜；難以預測轉捩點；數據和關係會變`, `Complex; poor at turning points; data and relationships change`]],
          [[`領先指標`, `Leading indicators`], [`簡單；專為捕捉轉捩點`, `Simple; aimed at turning points`], [`會發出假訊號；歷史指數會被修訂`, `False signals; the past index gets revised`]],
          [[`清單法`, `Checklist`], [`靈活，可加入新資訊`, `Flexible; takes in new information`], [`主觀、費時，難以處理互動關係`, `Subjective, slow, handles interactions poorly`]]] }],
        ['key', `長期看供應面：勞動和生產力。估計周期轉捩點，領先指標較計量模型合適。`, `For the long run look at supply: labour and productivity. For turning points leading indicators suit better than econometric models.`]
      ]
    },
    {
      id: 'l3',
      title: [`周期、政策、孳息曲線和國際聯繫`, `The cycle, policy, yield curve and world links`],
      blocks: [
        ['tbl', { head: [[`階段`, `Phase`], [`利率和曲線`, `Rates and curve`], [`資產表現`, `Assets`]], rows: [
          [[`初期復甦`, `Initial recovery`], [`短期利率低，長期見底`, `Short rates low, long rates bottoming`], [`股票急升，小型股和高收益債券尤佳`, `Equities rally, small caps and high yield most of all`]],
          [[`早期擴張`, `Early expansion`], [`短期利率上升，曲線由陡轉平`, `Short rates rise, curve flattens from steep`], [`股票上升`, `Equities rise`]],
          [[`後期擴張`, `Late expansion`], [`政策收緊，曲線平`, `Tightening, flat curve`], [`股票波動；通脹對沖資產較佳`, `Equities volatile; inflation hedges do better`]],
          [[`放緩`, `Slowdown`], [`短期利率見頂，曲線或倒掛`, `Short rates peak, curve may invert`], [`政府債券上升；公用等防守股較佳`, `Government bonds rally; defensives such as utilities hold up`]],
          [[`收縮`, `Contraction`], [`利率下降，曲線變陡`, `Rates fall, curve steepens`], [`股票先跌，後期預先反彈`, `Equities fall first, then rally before the turn`]]] }],
        ['tbl', { head: [[`通脹情況`, `Inflation`], [`現金`, `Cash`], [`債券`, `Bonds`], [`股票`, `Equities`], [`房地產`, `Real estate`]], rows: [
          [[`符合預期`, `At expectations`], [`短期利率合理`, `Fair short rates`], [`孳息率平穩`, `Stable yields`], [`正常`, `Normal`], [`正常`, `Normal`]],
          [[`高於預期`, `Above expectations`], [`利率上升有利`, `Gains as rates rise`], [`孳息率升、價格跌`, `Yields up, prices down`], [`短期不利；能加價者較佳`, `Hurt, except firms that can raise prices`], [`租金和價值上升，較有利`, `Helped as rents and values rise`]],
          [[`通縮`, `Deflation`], [`利率近零；但實質價值上升`, `Rates near zero, real value rises`], [`高質素債券受惠；信用差的受損`, `High quality gains, weak credits lose`], [`盈利下跌，不利`, `Profits fall`], [`租金下跌，槓桿物業最差`, `Rents fall; leveraged property suffers most`]]] }],
        ['p', `<b>政策組合與曲線</b>：財政和貨幣皆寬鬆，曲線最陡；兩者皆緊縮，最平或倒掛；貨幣寬鬆、財政緊縮，利率整體偏低；貨幣緊縮、財政寬鬆，利率整體偏高。曲線<b>倒掛</b>預示衰退，但時間難以準確估計。`, `<b>Policy mix and the curve</b>: with both fiscal and monetary policy loose the curve is steepest; with both tight it is flattest or inverted. Loose money with tight fiscal policy means low rates overall, and tight money with loose fiscal policy high rates. An <b>inverted</b> curve warns of recession, though not when.`],
        ['p', `<b>國際聯繫</b>：經常帳赤字必由資本流入融資，並等於國內投資超出儲蓄的部分。資金可自由流動並採用固定匯率的國家，利率須跟隨錨定國（加風險溢價），失去獨立的貨幣政策；浮動匯率則可以保留。`, `<b>World links</b>: a current account deficit must be financed by capital inflow and equals investment less domestic saving. A country with free capital flows and a pegged currency must follow the anchor's interest rates, plus a risk premium, and gives up monetary independence; a floating rate keeps it.`],
        ['w', 'essay', { s: [`投資委員會成員 Ada 說：「過去 20 年新興市場 A 的股票每年回報 14%，所以我們以 14% 作為未來十年的預期。」市場 A 十二年前由固定匯率改為浮動匯率；期內投資者曾擔心主權違約，但沒有發生。目前孳息曲線倒掛。`, `Committee member Ada says: "Equities in emerging market A returned 14% a year over the past 20 years, so we use 14% for the next ten." Market A moved from a pegged to a floating currency twelve years ago. Investors had feared a sovereign default that never came. Its yield curve is now inverted.`], qs: [
          { q: [`指出 Ada 的方法有哪兩個問題，並各以個案資料說明。`, `Identify two problems with Ada's approach, supporting each with a fact from the case.`], a: [[`制度改變：匯率制度十二年前改變，20 年數據並非來自同一分佈（不平穩）。`, `Regime change: the currency regime changed twelve years ago, so the 20 years aren't from one distribution (nonstationary data).`, 3], [`事後風險偏差：擔心的違約沒有發生，歷史回報包含風險溢價的「幸運」部分，高估了事前預期回報。`, `Ex post risk bias: the feared default didn't happen, so realised returns include a lucky premium and overstate the ex ante expected return.`, 3]] },
          { q: [`說明目前曲線對未來一年經濟和政府債券的含意。`, `Explain what the curve implies for the economy and government bonds over the next year.`], a: [[`倒掛顯示市場預期短期利率下降，即經濟放緩或衰退。`, `Inversion shows that the market expects short rates to fall, implying slowdown or recession.`, 2], [`在此環境，高質素政府債券一般受惠於孳息率下降，但時間不能確定。`, `High-quality government bonds usually gain as yields fall in such conditions, though the timing is uncertain.`, 2]] }] }],
        ['key', `周期初期持風險資產，後期持防守資產。固定匯率加資金自由流動，便沒有獨立貨幣政策。`, `Hold risk assets early in the cycle and defensive ones late. A peg plus free capital flows means no independent monetary policy.`]
      ]
    }
  ],
  quiz: [
    [`以估值為本的私人物業指數，最可能造成哪種偏差？`, `An appraisal-based property index most likely causes:`, [[`低估波幅和相關性`, `Understated volatility and correlation`], [`高估波幅和相關性`, `Overstated volatility and correlation`], [`不影響風險估計`, `No effect on risk estimates`]], 0, `估值平滑價格變化。`, `Appraisals smooth price changes.`],
    [`勞動投入增長 0.6%，勞動生產力增長 1.5%，通脹 2%。長期名義 GDP 增長約？`, `Labour input grows 0.6%, labour productivity 1.5% and inflation is 2%. Long-run nominal GDP growth is about:`, [[`2.1%`, `2.1%`], [`4.1%`, `4.1%`], [`3.5%`, `3.5%`]], 1, `0.6 + 1.5 + 2.0 = 4.1%。`, `0.6 + 1.5 + 2.0 = 4.1%.`],
    [`哪種預測方法最針對周期轉捩點？`, `Which forecasting approach is aimed at turning points?`, [[`計量模型`, `Econometric models`], [`清單法`, `The checklist approach`], [`領先指標`, `Leading indicators`]], 2, `但會有假訊號。`, `They do give false signals, though.`],
    [`貨幣政策寬鬆、財政政策亦寬鬆，孳息曲線通常？`, `With loose monetary and loose fiscal policy, the yield curve is usually:`, [[`陡峭`, `Steep`], [`平坦`, `Flat`], [`倒掛`, `Inverted`]], 0, `短端低，長端因增長和通脹預期上升。`, `Short rates are low while growth and inflation lift long ones.`],
    [`通脹高於預期時，哪類資產相對最能受惠？`, `When inflation exceeds expectations, which tends to fare best?`, [[`長期定息債券`, `Long fixed-rate bonds`], [`房地產`, `Real estate`], [`低增長股票`, `Low-growth equities`]], 1, `租金和資產價值隨通脹上升。`, `Rents and values rise with inflation.`],
    [`一國實施固定匯率並容許資金自由流動。其中央銀行：`, `A country pegs its currency and allows free capital flows. Its central bank:`, [[`可以自由減息刺激經濟`, `Can cut rates freely to help growth`], [`只能控制財政政策`, `Controls only fiscal policy`], [`須跟隨錨定國的利率`, `Must follow the anchor's rates`]], 2, `三者不可兼得。`, `It can't have all three.`]
  ],
  terms: [
    [`資本市場預期`, `Capital market expectations (CME)`, `對各類資產風險和回報的預期。`, `Expectations of the risk and return of asset classes.`],
    [`跨期一致`, `Intertemporal consistency`, `不同期限的預測互相配合。`, `Agreement among forecasts for different horizons.`],
    [`不平穩數據`, `Nonstationary data`, `統計特性隨時間改變的數據。`, `Data whose statistical properties change over time.`],
    [`外生衝擊`, `Exogenous shock`, `來自經濟體系以外、難以預測的事件。`, `An unpredictable event from outside the economic system.`],
    [`經常帳`, `Current account`, `貿易、收入和轉移支付的淨額。`, `The net of trade, income and transfers with the world.`]
  ]
});
