/* CFA Level III · Asset Allocation · LM2 — Capital Market Expectations, Part 2 (original content) */
IF.addModule({
  id: 'l3aa2',
  intro: [
    `有了宏觀看法，便要變成數字。本單元逐類資產說明怎樣估計預期回報：債券用積木法，股票用股息增長或均衡模型，房地產用資本化率，再加上匯率和波幅，最後按看法調整全球組合。`,
    `Macro views must become numbers. This module shows how to estimate returns asset by asset: building blocks for bonds, dividend growth or equilibrium models for equities, cap rates for property, plus currencies and volatility, and finally how to tilt a global portfolio.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`固定收益和新興市場債券`, `Fixed income and emerging market debt`],
      blocks: [
        ['p', `三種方法：<b>折現現金流</b>（到期孳息率是持有至到期回報的近似值）、<b>風險溢價法（積木法）</b>和<b>均衡模型</b>。`, `Three approaches: <b>discounted cash flow</b> (yield to maturity approximates the return if held), the <b>risk premium or building block approach</b>, and <b>equilibrium models</b>.`],
        ['f', [`債券預期回報 = 短期無風險利率 + 期限溢價 + 信用溢價 + 流動性溢價`, `Expected bond return = short-term default-free rate + term premium + credit premium + liquidity premium`], ``, ``],
        ['ul', [`<b>期限溢價</b>的推動因素：通脹不確定、衰退時的對沖作用（降低溢價）、供求（供應增加會推高）、周期。`, `<b>信用溢價</b> ≠ 信用息差：息差要先減去預期違約損失。評級較高的債券，主要風險是降級，而非違約。`, `<b>流動性溢價</b>：新發行、大額、結構簡單、知名發行人的債券較低。`], [`<b>Term premium</b> drivers: inflation uncertainty, the value of bonds as a recession hedge (which lowers it), supply and demand (more supply raises it), and the cycle.`, `<b>Credit premium</b> isn't the spread: subtract expected default loss first. For high-grade bonds the main risk is downgrade, not default.`, `<b>Liquidity premium</b>: lower for new, large, simple issues from well-known names.`]],
        ['p', `<b>利率上升與投資期限</b>：如果投資期長於組合的麥考利存續期，再投資收入的增加超過價格損失，利率上升反而<b>有利</b>。`, `<b>Rising rates and horizon</b>: if the investor's horizon exceeds the portfolio's Macaulay duration, extra reinvestment income outweighs the price loss, so higher rates <b>help</b>.`],
        ['ex', `例子：積木法`, `Example: building blocks`, `一年期國庫券 2.8%，五年期期限溢價 0.6%，BBB 公司債息差 1.5%，預期每年違約損失 0.3%，流動性溢價 0.2%（已包括在息差內）。預期回報 = 2.8 + 0.6 +（1.5 − 0.3）= 4.6%。如果把整個息差當作溢價，便會高估 0.3%。`, `Treasury bills yield 2.8%, the five-year term premium is 0.6%, the BBB spread 1.5%, expected default loss 0.3% a year and the liquidity premium 0.2% (already in the spread). Expected return is 2.8 + 0.6 + (1.5 − 0.3) = 4.6%. Treating the whole spread as premium overstates it by 0.3%.`],
        ['h3', `新興市場債券`, `Emerging market debt`],
        ['p', `分析償債<b>能力</b>和<b>意願</b>。警號（經驗法則）：財政赤字高於 GDP 4%、債務高於 GDP 70–80%、實質增長低於 4%、經常帳赤字高於 GDP 4%、外債高於 GDP 50%、外匯儲備少於短期外債。還要看政治穩定、產權和資本管制。`, `Assess <b>ability</b> and <b>willingness</b> to pay. Rules of thumb for danger: fiscal deficit above 4% of GDP, debt above 70–80%, real growth below 4%, current account deficit above 4%, foreign debt above 50%, and reserves below short-term foreign debt. Also look at political stability, property rights and capital controls.`],
        ['key', `信用溢價 = 息差 − 預期違約損失。投資期長過存續期，加息對投資者有利。`, `Credit premium = spread − expected default loss. If your horizon is longer than duration, rising rates help you.`]
      ]
    },
    {
      id: 'l2',
      title: [`股票和房地產`, `Equities and real estate`],
      blocks: [
        ['f', [`Grinold–Kroner：E(R<sub>e</sub>) ≈ D/P + %ΔE − %ΔS + %ΔP/E`, `Grinold–Kroner: E(R<sub>e</sub>) ≈ D/P + %ΔE − %ΔS + %ΔP/E`], `股息率 + 名義盈利增長 − 股數變化 + 市盈率變化；長期而言最後一項趨近零`, `Dividend yield + nominal earnings growth − change in shares + change in P/E; in the long run the last term tends to zero`],
        ['ex', `例子：Grinold–Kroner`, `Example: Grinold–Kroner`, `股息率 2.0%，名義盈利增長 4.2%，股數因回購每年減少 0.5%，市盈率每年收縮 0.4%。預期回報 = 2.0 + 4.2 + 0.5 − 0.4 = 6.3%。`, `Dividend yield 2.0%, nominal earnings growth 4.2%, shares shrinking 0.5% a year through buybacks, and P/E contracting 0.4% a year: 2.0 + 4.2 + 0.5 − 0.4 = 6.3%.`],
        ['h3', `均衡法：Singer–Terhaar`, `Equilibrium: Singer–Terhaar`],
        ['f', [`完全整合：RP<sub>i</sub> = ρ<sub>i,GM</sub> × σ<sub>i</sub> × 全球組合夏普比率；完全分割：RP<sub>i</sub> = σ<sub>i</sub> × 全球組合夏普比率`, `Integrated: RP<sub>i</sub> = ρ<sub>i,GM</sub> × σ<sub>i</sub> × global Sharpe ratio; segmented: RP<sub>i</sub> = σ<sub>i</sub> × global Sharpe ratio`], `以整合程度加權，再加流動性溢價`, `Blend by degree of integration, then add any illiquidity premium`],
        ['ex', `例子：Singer–Terhaar`, `Example: Singer–Terhaar`, `某市場波幅 15%，與全球組合相關系數 0.6，全球夏普比率 0.28，整合程度 75%，無風險利率 3%。整合溢價 2.52%，分割溢價 4.20%，加權 0.75 × 2.52 + 0.25 × 4.20 = 2.94%，預期回報 5.94%。`, `A market has volatility of 15%, correlation of 0.6 with the global portfolio, a global Sharpe ratio of 0.28, 75% integration and a 3% risk-free rate. The integrated premium is 2.52% and the segmented one 4.20%, blending to 0.75 × 2.52 + 0.25 × 4.20 = 2.94%, for an expected return of 5.94%.`],
        ['w', 'stz', {}],
        ['p', `<b>新興市場股票</b>的額外風險：治理薄弱、管理層或控股股東侵佔、披露不足、國有化、法律制度軟弱，股東有可能得不到經濟增長的好處。`, `<b>Emerging market equities</b> add risks: weak governance, expropriation by managers or controlling owners, poor disclosure, nationalisation and weak law, so shareholders may not share in growth.`],
        ['h3', `房地產`, `Real estate`],
        ['f', [`E(R<sub>re</sub>) = 資本化率 + 名義 NOI 增長 − %Δ資本化率`, `E(R<sub>re</sub>) = cap rate + nominal NOI growth − %Δcap rate`], `長期穩態下，最後一項是零`, `In a steady state the last term is zero`],
        ['p', `資本化率隨利率、信用息差和空置率上升。物業有明顯的興建周期：需求高時動工，落成時可能已供過於求。公開的 REIT 短期表現像股票，但比私人物業更早反映轉變。`, `Cap rates rise with interest rates, credit spreads and vacancies. Property has a pronounced building cycle: projects start when demand is high and finish into oversupply. Listed REITs behave like shares in the short run but signal changes earlier than private property.`],
        ['ex', `例子：物業回報`, `Example: property return`, `資本化率 5.5%，NOI 名義增長 2.5%，資本化率預期由 5.5% 逐步升至 6.0%（五年，每年約 +1.8%）。預期回報 = 5.5 + 2.5 − 1.8 = 6.2%。`, `The cap rate is 5.5%, nominal NOI growth 2.5%, and the cap rate should drift from 5.5% to 6.0% over five years, about +1.8% a year. Expected return is 5.5 + 2.5 − 1.8 = 6.2%.`],
        ['key', `回購是正貢獻，發新股是負貢獻。市場愈分割，溢價愈高。資本化率上升拖低物業回報。`, `Buybacks add to return and share issues subtract. More segmentation means a higher premium. Rising cap rates cut property returns.`]
      ]
    },
    {
      id: 'l3',
      title: [`匯率、波幅和組合調整`, `Currencies, volatility and tilting the portfolio`],
      blocks: [
        ['tbl', { head: [[`匯率方法`, `FX approach`], [`重點`, `Point`]], rows: [
          [[`商品和服務貿易`, `Trade in goods and services`], [`購買力平價長期有效，短期弱；持續經常帳赤字最終令貨幣受壓`, `Purchasing power parity works long term, not short; persistent deficits eventually weigh on the currency`]],
          [[`資金流動`, `Capital flows`], [`預期風險調整後回報較高的國家吸引資金，貨幣先超升、後回落（超調）`, `Countries offering better risk-adjusted returns draw capital; the currency overshoots, then gives back`]],
          [[`組合平衡`, `Portfolio balance`], [`大量財政和經常帳赤字令投資者增持該國資產，最終要求較高溢價`, `Large twin deficits load investors with a country's assets, and they eventually demand a higher premium`]]] }],
        ['p', `<b>無拋補利率平價</b>短期往往不成立，所以利差交易平均有利，但虧損時又急又大。`, `<b>Uncovered interest parity</b> often fails in the short run, so carry trades profit on average but lose suddenly and heavily.`],
        ['h3', `波幅和相關性`, `Volatility and correlation`],
        ['ul', [`<b>樣本變異數—共變異數矩陣</b>：簡單，但資產多於觀察值時不可用，抽樣誤差大。`, `<b>因子模型</b>：減少估計數目，但有偏差。`, `<b>收縮估計</b>：把樣本與目標矩陣加權，較準確。`, `<b>平滑數據</b>：以 R<sub>t</sub> = (1 − λ)r<sub>t</sub> + λR<sub>t−1</sub> 還原，真實波幅較高。`, `<b>ARCH/GARCH</b>：處理波幅聚集。`], [`<b>Sample covariance matrix</b>: simple, but unusable with more assets than observations and prone to sampling error.`, `<b>Factor models</b>: fewer estimates but biased.`, `<b>Shrinkage</b>: a weighted mix of sample and target matrices, more accurate.`, `<b>Smoothed data</b>: undo with R<sub>t</sub> = (1 − λ)r<sub>t</sub> + λR<sub>t−1</sub>; true volatility is higher.`, `<b>ARCH/GARCH</b>: captures volatility clustering.`]],
        ['ex', `例子：收縮估計`, `Example: shrinkage`, `樣本共變異數 180，因子模型估計 120，分析員給樣本 60% 比重。收縮估計 = 0.6 × 180 + 0.4 × 120 = 156。`, `The sample covariance is 180 and the factor model's 120; the analyst gives the sample 60%. The shrinkage estimate is 0.6 × 180 + 0.4 × 120 = 156.`],
        ['h3', `按宏觀看法調整`, `Tilting on macro views`],
        ['ul', [`趨勢增長上升：增持當地股票；長債因利率上升而減持。`, `全球市場進一步整合：由已整合市場轉向正在整合的市場。`, `衰退初期：增持長年期政府債；接近谷底：轉向股票和低評級信用債。`, `通脹預期上升：縮短存續期，增持通脹掛鈎債券、房地產。`], [`Faster trend growth: add local equities; trim long bonds as rates rise.`, `More global integration: shift from integrated markets to those still integrating.`, `Early recession: add long government bonds; near the trough: move to equities and lower-rated credit.`, `Rising inflation expectations: shorten duration, add inflation-linked bonds and property.`]],
        ['w', 'essay', { s: [`分析員 Rui 為某市場準備十年預期：股息率 2.5%，實質 GDP 增長 1.8%，通脹 2.0%，企業每年淨發行新股 0.7%；現時市盈率 20 倍，他預期十年後是 17 倍（每年約 −1.6%）。他又寫：「房地產指數的波幅只有 6%，所以應大幅增持。」該指數以估值編製。`, `Analyst Rui prepares ten-year expectations for a market: dividend yield 2.5%, real GDP growth 1.8%, inflation 2.0%, and net share issuance of 0.7% a year. The P/E is now 20 and he expects 17 in ten years (about −1.6% a year). He adds: "The property index has volatility of only 6%, so we should add heavily." The index is appraisal-based.`], qs: [
          { q: [`以 Grinold–Kroner 模型計算預期股票回報，假設盈利增長等於名義 GDP 增長。列出算式。`, `Calculate the expected equity return with the Grinold–Kroner model, assuming earnings grow with nominal GDP. Show your work.`], a: [[`名義盈利增長 = 1.8 + 2.0 = 3.8%。`, `Nominal earnings growth = 1.8 + 2.0 = 3.8%.`, 1], [`代入：2.5 + 3.8 − 0.7 − 1.6。`, `Substitute: 2.5 + 3.8 − 0.7 − 1.6.`, 2], [`預期回報 = 4.0%。`, `Expected return = 4.0%.`, 1]] },
          { q: [`指出 Rui 有關房地產的說法有甚麼錯誤，並說明應怎樣處理。`, `State what is wrong with Rui's comment on property and how to deal with it.`], a: [[`估值平滑令波幅和與其他資產的相關性被低估，最佳化會過度配置。`, `Appraisal smoothing understates volatility and correlation, so an optimiser would over-allocate.`, 2], [`應先「反平滑」數據，或以上市 REIT 或因子模型估計真實風險。`, `Unsmooth the data first, or estimate true risk from listed REITs or a factor model.`, 2]] }] }],
        ['key', `估值數據要先反平滑。收縮估計結合樣本和目標。組合調整要說得出宏觀理由。`, `Unsmooth appraisal data first. Shrinkage blends sample and target. Every tilt needs a stated macro reason.`]
      ]
    }
  ],
  quiz: [
    [`無風險利率 2%，期限溢價 0.8%，信用息差 2.0%，預期違約損失 0.7%。債券預期回報是？`, `The risk-free rate is 2%, term premium 0.8%, credit spread 2.0% and expected default loss 0.7%. The bond's expected return is:`, [[`4.1%`, `4.1%`], [`4.8%`, `4.8%`], [`5.5%`, `5.5%`]], 0, `2 + 0.8 + 1.3。`, `2 + 0.8 + 1.3.`],
    [`股息率 3%，名義盈利增長 5%，股數每年減少 1%，市盈率不變。預期回報是？`, `Dividend yield 3%, nominal earnings growth 5%, shares falling 1% a year, P/E unchanged. Expected return is:`, [[`7%`, `7%`], [`9%`, `9%`], [`8%`, `8%`]], 1, `回購令每股盈利增長加快。`, `Buybacks raise per-share growth.`],
    [`在 Singer–Terhaar 模型，市場由分割轉為整合，風險溢價通常？`, `In the Singer–Terhaar model, as a market moves from segmented to integrated its risk premium usually:`, [[`上升`, `Rises`], [`不變`, `Is unchanged`], [`下降`, `Falls`]], 2, `投資者可以分散部分風險。`, `Investors can diversify part of the risk away.`],
    [`債券組合麥考利存續期 4 年，投資期 8 年。利率上升並維持。投資者的期末財富：`, `A bond portfolio has a Macaulay duration of 4 years and an 8-year horizon. Rates rise and stay there. Final wealth is:`, [[`較高`, `Higher`], [`較低`, `Lower`], [`不變`, `The same`]], 0, `再投資收入超過價格損失。`, `Reinvestment gains outweigh the price loss.`],
    [`哪項是新興市場債券的最大警號？`, `Which is the clearest warning sign for an emerging market's debt?`, [[`實質增長 6%`, `Real growth of 6% a year with low debt`], [`外匯儲備只有短期外債的一半`, `Reserves at half of short-term debt`], [`財政赤字為 GDP 1%`, `A fiscal deficit of 1% of GDP`]], 1, `缺乏支付短期外債的能力。`, `It lacks the means to meet short-term foreign debt.`],
    [`資本化率 6%，NOI 增長 2%，資本化率不變。房地產長期預期回報是？`, `The cap rate is 6% and stays there; NOI grows 2%. Long-run expected property return is:`, [[`4%`, `4%`], [`6%`, `6%`], [`8%`, `8%`]], 2, `6 + 2。`, `6 + 2.`]
  ],
  terms: [
    [`積木法`, `Building block approach`, `由無風險利率逐項加上風險溢價估計回報。`, `Estimating return by adding premiums to a risk-free rate.`],
    [`Grinold–Kroner 模型`, `Grinold–Kroner model`, `把股票回報拆成收入、增長、股數和估值變化。`, `Splits equity return into income, growth, share count and repricing.`],
    [`Singer–Terhaar 模型`, `Singer–Terhaar approach`, `按市場整合程度加權的均衡回報模型。`, `An equilibrium return model weighted by market integration.`],
    [`收縮估計`, `Shrinkage estimation`, `把樣本估計與目標估計加權平均。`, `A weighted average of a sample estimate and a target.`],
    [`超調`, `Overshooting`, `匯率短期變動超過長期均衡水平。`, `A currency moving beyond its long-run level in the short run.`]
  ]
});
