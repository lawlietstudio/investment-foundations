/* CFA Level II · Portfolio Construction · LM1 — Economics and Investment Markets (original content) */
IF.addModule({
  id: 'l2pc1',
  intro: [
    `所有資產的價值，都是預期現金流以適當利率折現。本單元把經濟連到這條公式的每一部分：實質利率、通脹、信用息差和股票風險溢價，怎樣隨增長和經濟周期改變。`,
    `Every asset's value is its expected cash flows discounted at a suitable rate. This module links the economy to each part of that formula: how real rates, inflation, credit spreads and the equity risk premium move with growth and the business cycle.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`折現率的組成和實質利率`, `Building the discount rate, and real rates`],
      blocks: [
        ['f', [`折現率 = 實質無風險利率 + 預期通脹 + 通脹不確定溢價 + 信用、股票或流動性溢價`, `Discount rate = real risk-free rate + expected inflation + premium for inflation uncertainty + credit, equity or illiquidity premiums`], `每類資產加上自己的風險溢價`, `Each asset adds its own risk premiums`],
        ['p', `經濟因素要影響市場價值，必須經過三條路之一：<b>無風險利率</b>、<b>預期現金流的大小或時間</b>，或<b>風險溢價</b>。`, `For an economic factor to move market value it must work through one of three channels: <b>default-free rates</b>, the <b>size or timing of expected cash flows</b>, or <b>risk premiums</b>.`],
        ['p', `市價已反映現有預期。因此，<b>預期的改變</b>（消息與預期的差距）才會令價格變動，而非消息本身好壞。盈利增長 10%，如果市場預期 15%，股價一樣會跌。`, `Prices already hold today's expectations, so what moves them is a <b>change in expectations</b>, the gap between news and forecast, not whether the news is good. Earnings growth of 10% can sink a share if the market expected 15%.`],
        ['h3', `增長與實質利率`, `Growth and real rates`],
        ['p', `投資者在今日消費與將來消費之間取捨，稱為<b>跨期替代率</b>。預期將來收入較高（經濟增長快），今日的消費更珍貴，要較高的實質利率才願意儲蓄。`, `Investors trade off consuming now against later, the <b>inter-temporal rate of substitution</b>. If they expect to be richer (fast growth), today's consumption is worth more to them, so a higher real rate is needed to make them save.`],
        ['f', [`一年期實質無風險債券價格 = E(跨期替代率)；實質利率 = 1 ÷ 價格 − 1`, `Price of a one-year real default-free bond = E(rate of substitution); real rate = 1 ÷ price − 1`], ``, ``],
        ['ul', [`<b>GDP 增長愈高</b>，實質利率愈高。`, `<b>增長愈波動</b>，實質利率亦愈高：不確定性大，持有稍長年期資產要求較高回報。`], [`<b>Higher GDP growth</b> goes with higher real rates.`, `<b>More volatile growth</b> also goes with higher real rates, as investors want more for bearing the uncertainty.`]],
        ['ex', `例子：由替代率到利率`, `Example: from substitution rate to interest rate`, `投資者的預期跨期替代率是 0.975，一年期實質利率 = 1 ÷ 0.975 − 1 = 2.56%。經濟前景轉好，替代率降至 0.965，實質利率升至 3.63%。`, `The expected rate of substitution is 0.975, so the one-year real rate is 1 ÷ 0.975 − 1 = 2.56%. The outlook improves, the rate of substitution falls to 0.965 and the real rate rises to 3.63%.`],
        ['key', `價格只對「意外」反應。增長愈快、愈波動，實質利率愈高。`, `Prices react only to surprises. Faster and more volatile growth mean higher real rates.`]
      ]
    },
    {
      id: 'l2',
      title: [`周期、孳息曲線和信用息差`, `The cycle, yield curve and credit spreads`],
      blocks: [
        ['f', [`政策利率 = 中性實質利率 + 通脹 + 0.5 ×（通脹 − 目標）+ 0.5 × 產出缺口`, `Policy rate = neutral real rate + inflation + 0.5 × (inflation − target) + 0.5 × output gap`], `泰勒法則`, `The Taylor rule`],
        ['ex', `例子：泰勒法則`, `Example: the Taylor rule`, `中性實質利率 1%，通脹 3%，目標 2%，產出低於潛在水平 1%。政策利率 = 1 + 3 + 0.5 × 1 + 0.5 × (−1) = 4.0%。如果實際政策利率是 2.5%，政策偏寬鬆。`, `The neutral real rate is 1%, inflation 3%, the target 2% and output 1% below potential. The policy rate is 1 + 3 + 0.5 × 1 + 0.5 × (−1) = 4.0%. If the actual rate is 2.5%, policy is loose.`],
        ['tbl', { head: [[`周期階段`, `Phase`], [`短期利率`, `Short rates`], [`曲線`, `Curve`], [`較佳債券`, `Bonds that do better`]], rows: [
          [[`衰退`, `Recession`], [`下降`, `Falling`], [`變陡`, `Steepens`], [`政府債、較長年期`, `Government, longer maturities`]],
          [[`早期復甦`, `Early recovery`], [`低位`, `Low`], [`陡峭`, `Steep`], [`信用債，尤其低評級`, `Corporate, especially lower-rated`]],
          [[`後期擴張`, `Late expansion`], [`上升`, `Rising`], [`變平或倒掛`, `Flattens or inverts`], [`短年期、高質素`, `Short, high quality`]]] }],
        ['p', `<b>損益平衡通脹率（BEI）</b> = 名義債券孳息率 − 同年期通脹掛鈎債券孳息率 = 預期通脹 + 通脹不確定溢價（通脹掛鈎債券流動性較低，亦會影響差距）。所以 BEI 並不等於純粹的通脹預測。`, `The <b>break-even inflation rate (BEI)</b> = nominal bond yield − inflation-linked yield of the same maturity = expected inflation + a premium for inflation uncertainty, also affected by the lower liquidity of linkers. So BEI isn't a pure forecast.`],
        ['ex', `例子：BEI`, `Example: BEI`, `十年期國債孳息率 4.2%，通脹掛鈎債券 1.7%，BEI = 2.5%。如果調查顯示預期通脹是 2.1%，其餘約 0.4% 是風險和流動性因素。`, `Ten-year government bonds yield 4.2% and inflation-linked bonds 1.7%, so BEI is 2.5%. If surveys put expected inflation at 2.1%, the other 0.4% or so reflects risk and liquidity.`],
        ['p', `<b>信用息差</b>在衰退時擴闊，因為違約率上升、回收率下降；復甦時收窄，低評級債券收窄最多，表現最好。周期性行業的息差比防守性行業擴闊得多。債務低、可變現資產多、產品需求穩定的公司，信用較佳；增長慢但穩定的公司，信用不一定差。`, `<b>Credit spreads</b> widen in recessions as defaults rise and recoveries fall, and narrow in recoveries, most of all for low ratings, which then do best. Cyclical sectors widen far more than defensive ones. Low debt, saleable assets and steady demand support credit; slow but stable growth isn't necessarily bad.`],
        ['key', `短端跟政策，長端跟增長和通脹預期。衰退時持政府債，復甦初期轉持低評級信用債。`, `Short rates follow policy and long rates expected growth and inflation. Hold government bonds into recession and lower-rated credit early in recovery.`]
      ]
    },
    {
      id: 'l3',
      title: [`股票、倍數和商業房地產`, `Equities, multiples and commercial property`],
      blocks: [
        ['p', `<b>消費對沖</b>：好資產在經濟差、消費下跌時表現好。股票剛好相反，在衰退時往往大跌，是<b>差的消費對沖</b>，所以投資者要求正的股票風險溢價。溢價隨周期改變：衰退時上升，繁榮時下降。`, `<b>Consumption hedging</b>: a good asset pays when times are bad and consumption falls. Equities do the reverse, dropping in recessions, so they are a <b>poor hedge</b> and investors demand a positive equity risk premium. It rises in recessions and falls in booms.`],
        ['p', `<b>盈利</b>：衰退時周期性行業（耐用品、奢侈品）盈利大跌，防守性行業（食品、公用）較穩定；營運槓桿和財務槓桿會放大周期。<b>長期盈利增長</b>則受勞動力和生產力影響，股價對長期預期的反應，遠大於一季盈利。`, `<b>Earnings</b>: in recessions cyclical sectors such as durables and luxury fall hard, while defensives such as food and utilities hold up; operating and financial leverage amplify the swings. <b>Long-run growth</b> depends on labour and productivity, and prices react far more to changes in it than to one quarter's earnings.`],
        ['p', `<b>估值倍數</b>在實質利率下降、預期通脹下降、風險溢價下降或預期增長上升時擴張。衰退後期，盈利仍低但市場已預期復甦，往績市盈率可以很高；繁榮後期，盈利處於高位，市盈率反而偏低，不代表便宜。比較時宜用周期調整後的實質盈利。`, `<b>Valuation multiples</b> expand when real rates, expected inflation or risk premiums fall, or expected growth rises. Late in a recession, with earnings low but recovery expected, trailing P/Es can be very high; late in a boom peak earnings make them low, which doesn't mean cheap. Compare on cyclically adjusted real earnings.`],
        ['ex', `例子：周期調整市盈率`, `Example: cyclically adjusted P/E`, `指數 3,000 點，去年實質盈利 200，過去十年平均實質盈利 125。往績市盈率 15 倍，似乎合理；周期調整市盈率 24 倍，如長期平均是 17 倍，市場其實偏貴。`, `An index stands at 3,000 with last year's real earnings of 200 and a ten-year average of 125. The trailing P/E of 15 looks fair, but the cyclically adjusted P/E is 24; against a long-run average of 17, the market is dear.`],
        ['p', `<b>規模和風格</b>：衰退後復甦初期，小型股和價值股常常領先；後期增長放緩，大型和增長股較穩。`, `<b>Size and style</b>: small and value stocks often lead early in a recovery; large and growth stocks hold up better as growth slows.`],
        ['h3', `商業房地產`, `Commercial real estate`],
        ['f', [`折現率 = 實質利率 + 預期通脹 + 通脹不確定溢價 + 租戶信用溢價 + 期末價值不確定（股票性）溢價 + 流動性溢價`, `Discount rate = real rate + expected inflation + inflation uncertainty premium + tenant credit premium + residual value (equity-like) premium + illiquidity premium`], `租金像債券，期末物業價值像股票`, `Rent is bond-like, residual value equity-like`],
        ['p', `商業房地產亦是差的消費對沖：衰退時租金和價值下跌，與股市相關性在受壓時上升。因流動性低，溢價一般高於上市資產。`, `Commercial property is also a poor consumption hedge: rents and values fall in recessions and its correlation with equities rises under stress. Being illiquid, it usually carries a higher premium than listed assets.`],
        ['key', `股票和商業房地產在壞時期表現差，所以有正風險溢價。用周期調整盈利判斷估值高低。`, `Equities and property do badly in bad times, so they carry positive risk premiums. Judge valuation on cyclically adjusted earnings.`]
      ]
    }
  ],
  quiz: [
    [`預期跨期替代率是 0.96。一年期實質無風險利率約？`, `The expected inter-temporal rate of substitution is 0.96. The one-year real risk-free rate is about:`, [[`4.17%`, `4.17%`], [`4.00%`, `4.00%`], [`9.60%`, `9.60%`]], 0, `1 ÷ 0.96 − 1 = 4.17%。`, `1 ÷ 0.96 − 1 = 4.17%.`],
    [`實際 GDP 增長更快亦更波動的經濟體，平均實質利率通常？`, `An economy with faster and more volatile growth usually has real rates that are:`, [[`較低`, `Lower`], [`較高`, `Higher`], [`接近零`, `Near zero`]], 1, `兩個因素都提高所需實質回報。`, `Both raise the real return required.`],
    [`中性實質利率 0.5%，通脹 4%，目標 2%，產出缺口 +2%。泰勒法則的政策利率是？`, `Neutral real rate 0.5%, inflation 4%, target 2% and output gap +2%. The Taylor rule gives:`, [[`4.5%`, `4.5%`], [`5.5%`, `5.5%`], [`6.5%`, `6.5%`]], 2, `0.5 + 4 + 1 + 1 = 6.5%。`, `0.5 + 4 + 1 + 1 = 6.5%.`],
    [`名義債券孳息率 3.8%，通脹掛鈎債券 1.5%。BEI 是？`, `A nominal bond yields 3.8% and the inflation-linked bond 1.5%. BEI is:`, [[`2.3%`, `2.3%`], [`5.3%`, `5.3%`], [`1.5%`, `1.5%`]], 0, `包括預期通脹和風險溢價。`, `It includes expected inflation and a risk premium.`],
    [`經濟剛由衰退轉為復甦。哪類債券最可能表現最好？`, `The economy has just turned from recession to recovery. Which bonds are likely to do best?`, [[`短期國庫券`, `Treasury bills`], [`低評級公司債`, `Lower-rated corporate bonds`], [`長期政府債`, `Long government bonds`]], 1, `信用息差收窄，低評級收窄最多。`, `Credit spreads narrow, most of all for low ratings.`],
    [`為何投資者要求正的股票風險溢價？`, `Why do investors demand a positive equity risk premium?`, [[`股票派息不穩定`, `Dividends are irregular`], [`股票沒有到期日`, `Shares have no maturity`], [`股票在壞時期表現差`, `Shares do badly in bad times`]], 2, `它是差的消費對沖。`, `They are a poor consumption hedge.`],
    [`公司公布盈利增長 8%，股價卻下跌 5%。最合理的解釋是？`, `A company reports 8% earnings growth and its shares fall 5%. The best explanation is:`, [[`市場原先預期更高增長`, `The market expected faster growth`], [`市場沒有留意業績`, `The market ignored the results`], [`利率必定上升`, `Interest rates must have risen`]], 0, `價格對預期的改變作出反應。`, `Prices react to changes in expectations.`],
    [`繁榮後期，往績市盈率偏低。最合適的解讀是？`, `Late in a boom the trailing P/E is low. The best reading is:`, [[`市場必定便宜`, `The market must be cheap`], [`盈利可能處於周期高位`, `Earnings may be at a cyclical peak`], [`風險溢價必定是零`, `The risk premium must be zero`]], 1, `應改用周期調整盈利。`, `Use cyclically adjusted earnings instead.`]
  ],
  terms: [
    [`跨期替代率`, `Inter-temporal rate of substitution`, `將來消費與今日消費的邊際效用比率。`, `The ratio of the marginal utility of future to present consumption.`],
    [`泰勒法則`, `Taylor rule`, `以通脹和產出缺口估計政策利率的公式。`, `A formula setting the policy rate from inflation and the output gap.`],
    [`損益平衡通脹率`, `Break-even inflation rate (BEI)`, `名義與通脹掛鈎債券孳息率之差。`, `The gap between nominal and inflation-linked bond yields.`],
    [`消費對沖`, `Consumption hedge`, `在消費下跌時提供較高回報的資產特性。`, `An asset's ability to pay well when consumption falls.`],
    [`產出缺口`, `Output gap`, `實際與潛在產出之差。`, `Actual less potential output.`],
    [`周期調整市盈率`, `Cyclically adjusted P/E (CAPE)`, `價格除以多年平均實質盈利。`, `Price divided by average real earnings over many years.`]
  ]
});
