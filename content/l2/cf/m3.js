/* CFA Level II · Corporate Finance · LM3 — Cost of Capital: Advanced Topics (original content) */
IF.addModule({
  id: 'l2cf3',
  intro: [
    `加權平均資本成本（WACC）的公式人人會背，難的是輸入。本單元說明甚麼因素推高或拉低資本成本、怎樣估計債務成本和股票風險溢價，以及為上市和私人公司估計股本回報要求的各種方法。`,
    `Anyone can recite the WACC formula; the inputs are the hard part. This module covers what pushes the cost of capital up or down, how to estimate the cost of debt and the equity risk premium, and the ways to estimate the required return on equity for public and private companies.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`影響因素和債務成本`, `Drivers, and the cost of debt`],
      blocks: [
        ['tbl', { head: [[`由上而下（外在）`, `Top-down (external)`], [`由下而上（公司）`, `Bottom-up (company)`]], rows: [
          [[`資金供應：資本市場發達、貨幣穩定，成本較低`, `Capital availability: deep markets and stable currencies lower it`], [`收入、盈利和現金流波動：愈穩定愈低`, `Volatility of revenue, earnings and cash flow: steadier is cheaper`]],
          [[`市場狀況：利率、信用息差、風險溢價`, `Market conditions: rates, spreads, risk premiums`], [`資產性質：有形、易變現的資產有利借貸`, `Asset type: tangible, saleable assets support borrowing`]],
          [[`法律和監管：投資者保障`, `Legal and regulatory: investor protection`], [`財務實力：利潤、流動性、槓桿`, `Financial strength: profit, liquidity, leverage`]],
          [[`稅務管轄區：利息可扣稅`, `Tax jurisdiction: deductible interest`], [`證券條款：可贖回提高成本，可回售、可轉換降低成本`, `Security features: calls raise the cost, puts and conversion lower it`]]] }],
        ['h3', `債務成本怎樣估計？`, `Estimating the cost of debt`],
        ['ul', [`<b>交易活躍的債券</b>：用同年期普通債券的到期孳息率。`, `<b>不活躍或沒有交易</b>：用矩陣定價，以相同評級和年期的債券推算；沒有評級，可由利息覆蓋率等比率推算「合成評級」。`, `<b>銀行貸款</b>：用新借同類貸款的利率，而不是舊合約的利率。`, `<b>租賃</b>：用租賃隱含利率；不知道的話，用增量借款利率。`, `<b>其他國家</b>：加上國家風險評級對應的溢價。`],
               [`<b>Actively traded bonds</b>: yield to maturity on straight debt of similar term.`, `<b>Thinly or not traded</b>: matrix pricing from bonds with the same rating and maturity; with no rating, infer a "synthetic rating" from ratios such as interest coverage.`, `<b>Bank loans</b>: the rate on new borrowing of the same type, not the old contract rate.`, `<b>Leases</b>: the rate implicit in the lease, or the incremental borrowing rate if unknown.`, `<b>Other countries</b>: add a premium for the country risk rating.`]],
        ['ex', `例子：沒有評級的公司`, `Example: an unrated company`, `私人公司的利息覆蓋率是 4.5 倍，與 BBB 級同業相近。10 年期國債 4.0%，BBB 級息差 1.7%。稅前債務成本約 5.7%，稅率 25%，稅後成本 = 5.7% × 0.75 = 4.3%。`, `A private company's interest coverage of 4.5 times matches BBB peers. Ten-year government bonds yield 4.0% and the BBB spread is 1.7%, so its pre-tax cost of debt is about 5.7%, or 5.7% × 0.75 = 4.3% after tax at 25%.`],
        ['key', `債務成本要用現時新借的市場利率，不用票息或舊合約利率。沒有評級就用比率推算合成評級。`, `Use today's market rate for new borrowing, not the coupon or an old contract rate. With no rating, build a synthetic one from ratios.`]
      ]
    },
    {
      id: 'l2',
      title: [`股票風險溢價`, `The equity risk premium`],
      blocks: [
        ['p', `<b>歷史法</b>以股票過往高於無風險資產的平均回報估計。要作四個選擇：哪個指數、多長時期、算術還是幾何平均，以及短期還是長期國債。算術平均高於幾何平均；較長時期統計上較可靠，但可能包括已改變的制度。另有<b>倖存者偏差</b>：只看存活下來的市場或公司，會高估溢價。`, `The <b>historical approach</b> averages past equity returns above a risk-free asset. It takes four choices: the index, the period, arithmetic or geometric mean, and bills or bonds. The arithmetic mean exceeds the geometric; long periods are statistically better but may include regimes that no longer apply. <b>Survivorship bias</b>, looking only at markets or companies that lasted, overstates the premium.`],
        ['p', `<b>前瞻法</b>有三種：<b>調查</b>（容易取得，但受近期回報影響）、<b>股息折現模型</b>（指數預期股息率 + 長期盈利增長率 − 國債孳息率），以及<b>宏觀經濟模型</b>，例如 Grinold–Kroner：`, `The <b>forward-looking approach</b> comes in three forms: <b>surveys</b> (easy, but swayed by recent returns); the <b>dividend discount model</b> (expected index dividend yield + long-run earnings growth − government bond yield); and <b>macroeconomic models</b> such as Grinold–Kroner:`],
        ['f', [`ERP = [股息率 + Δ(P/E) + 通脹 + 實質增長 − Δ股數] − 無風險利率`, `ERP = [dividend yield + Δ(P/E) + inflation + real growth − Δshares] − risk-free rate`], `回購令 Δ股數 為負，因此提高預期回報`, `Buybacks make Δshares negative and so raise expected return`],
        ['ex', `例子：Grinold–Kroner`, `Example: Grinold–Kroner`, `股息率 2.5%，市盈率每年跌 0.3%，通脹 2.2%，實質增長 1.8%，淨回購 0.5%，10 年期國債 3.5%。預期股票回報 = 2.5 − 0.3 + 2.2 + 1.8 + 0.5 = 6.7%，溢價 = 3.2%。`, `Dividend yield is 2.5%, the P/E falls 0.3% a year, inflation is 2.2%, real growth 1.8%, net buybacks 0.5% and ten-year government bonds 3.5%. Expected equity return is 2.5 − 0.3 + 2.2 + 1.8 + 0.5 = 6.7%, a premium of 3.2%.`],
        ['w', 'gkroner', {}],
        ['warn', `溢價和無風險利率要配對：以長期國債計算的溢價，就要在 CAPM 用長期國債利率，不可以混用國庫券。`, `Match the premium with the risk-free rate: a premium over long bonds goes with the long bond yield in the CAPM, not with a bill rate.`],
        ['key', `歷史法簡單但受時期和倖存者偏差影響；前瞻法反映現況但依賴假設。無風險利率的年期要一致。`, `Historical estimates are simple but depend on the period and survivorship; forward-looking ones reflect today but rest on assumptions. Keep the risk-free maturity consistent.`]
      ]
    },
    {
      id: 'l3',
      title: [`股本回報要求：上市和私人公司`, `Required return on equity: public and private`],
      blocks: [
        ['tbl', { head: [[`方法`, `Method`], [`公式`, `Formula`], [`適合`, `Suits`]], rows: [
          [[`股息折現`, `Dividend discount`], [`D<sub>1</sub> ÷ P<sub>0</sub> + g`, `D<sub>1</sub> ÷ P<sub>0</sub> + g`], [`穩定派息的上市公司`, `Public companies with steady dividends`]],
          [[`債券孳息加溢價`, `Bond yield plus premium`], [`公司長期債券孳息 + 風險溢價`, `Company's long-term bond yield + risk premium`], [`有上市債券的公司；作核對`, `Companies with traded bonds; a cross-check`]],
          ['CAPM', [`r<sub>f</sub> + β × ERP`, `r<sub>f</sub> + β × ERP`], [`有可靠貝他的公司`, `Companies with a reliable beta`]],
          [[`Fama–French 三因子或五因子`, `Fama–French three or five factors`], [`r<sub>f</sub> + β<sub>1</sub>ERP + β<sub>2</sub>SMB + β<sub>3</sub>HML（+ β<sub>4</sub>RMW + β<sub>5</sub>CMA）`, `r<sub>f</sub> + β<sub>1</sub>ERP + β<sub>2</sub>SMB + β<sub>3</sub>HML (+ β<sub>4</sub>RMW + β<sub>5</sub>CMA)`], [`規模、價值、盈利能力和投資風格重要時`, `When size, value, profitability and investment matter`]],
          [[`擴展 CAPM、疊加法`, `Expanded CAPM, build-up`], [`另加規模、行業和公司特有溢價`, `Add size, industry and company-specific premiums`], [`私人公司`, `Private companies`]]] }],
        ['ex', `例子：三個答案`, `Example: three answers`, `r<sub>f</sub> = 3%，ERP = 5%，β = 1.1。CAPM：3 + 1.1 × 5 = 8.5%。三因子：SMB 溢價 2%（β 0.4）、HML 溢價 3.5%（β −0.2），得 3 + 5.5 + 0.8 − 0.7 = 8.6%。公司長債孳息 5.2%，加 3.5% 溢價，得 8.7%。三個數字接近，取 8.5% 至 8.7% 合理。`, `With r<sub>f</sub> = 3%, ERP = 5% and β = 1.1, CAPM gives 3 + 1.1 × 5 = 8.5%. With an SMB premium of 2% (β 0.4) and HML premium of 3.5% (β −0.2), three factors give 3 + 5.5 + 0.8 − 0.7 = 8.6%. The company's 5.2% long bond yield plus 3.5% gives 8.7%. The figures agree, so 8.5% to 8.7% is reasonable.`],
        ['h3', `私人公司`, `Private companies`],
        ['p', `私人公司沒有市價貝他，通常較小、管理較集中、股份難以出售。<b>擴展 CAPM</b> 用同業貝他，再加規模和公司特有溢價；<b>疊加法</b>不用貝他，由無風險利率逐項加上去。`, `Private companies have no market beta and are often smaller, less diversified in management and hard to sell. The <b>expanded CAPM</b> uses a peer beta plus size and company-specific premiums; the <b>build-up method</b> skips beta and stacks premiums on the risk-free rate.`],
        ['ex', `例子：疊加法`, `Example: the build-up method`, `無風險利率 3% + 股票風險溢價 5% + 規模溢價 3% + 行業溢價 1% + 公司特有溢價（依賴創辦人）3% = 15%。與上市同業的 8.5% 差距很大，同一現金流的估值會低很多。`, `Risk-free rate 3% + equity premium 5% + size premium 3% + industry premium 1% + company-specific premium (reliance on the founder) 3% = 15%. That is far above the 8.5% of a listed peer, so the same cash flows are worth much less.`],
        ['p', `<b>海外公司</b>：可以在溢價加入國家風險溢價（例如該國美元債券相對美國國債的息差，再按股票與債券的波幅比調整），或使用以環球指數計算的全球 CAPM。`, `For <b>foreign companies</b>, add a country risk premium, such as the spread of the country's dollar bonds over US Treasuries scaled by relative equity volatility, or use a global CAPM based on a world index.`],
        ['h3', `與同業比較`, `Comparing with peers`],
        ['p', `如果公司的 WACC 明顯高於同業，要查是業務風險（收入較波動）、資本結構（槓桿過高或過低）還是估計方法造成。盈利穩定、有形資產多的公司，理應能夠承受較高的槓桿。`, `If a company's WACC is well above its peers', ask whether business risk (more volatile revenue), capital structure (too much or too little debt) or the estimate itself is the cause. Companies with stable earnings and tangible assets should be able to carry more debt.`],
        ['key', `上市公司可以用 CAPM、因子模型或股息折現互相核對。私人公司要加規模和公司特有溢價；同一風險不要加兩次。`, `For public companies, cross-check CAPM, factor models and the dividend approach. For private ones, add size and company-specific premiums, but never count a risk twice.`]
      ]
    }
  ],
  quiz: [
    [`以下哪項會降低公司的資本成本？`, `Which would lower a company's cost of capital?`, [[`收入波動上升`, `More volatile revenue`], [`有形資產比例提高`, `A higher share of tangible assets`], [`債券加入可贖回條款`, `Adding a call feature to its bonds`]], 1, `有形資產可作抵押，減低債權人風險。`, `Tangible assets can be pledged, lowering lenders' risk.`],
    [`公司十年前借入的貸款利率是 3%，現時同類貸款是 6%。估計 WACC 應用哪個？`, `A company's ten-year-old loan costs 3%, while a similar loan today costs 6%. Which belongs in its WACC?`, [[`6%`, `6%`], [`3%`, `3%`], [`平均 4.5%`, `The 4.5% average`]], 0, `資本成本反映現時的機會成本。`, `The cost of capital reflects today's opportunity cost.`],
    [`股息率 3%，市盈率不變，通脹 2%，實質增長 2%，股數每年增加 1%，無風險利率 3.5%。ERP 是多少？`, `Dividend yield 3%, constant P/E, inflation 2%, real growth 2%, shares rising 1% a year and a 3.5% risk-free rate give an ERP of:`, [[`4.5%`, `4.5%`], [`3.5%`, `3.5%`], [`2.5%`, `2.5%`]], 2, `3 + 0 + 2 + 2 − 1 − 3.5 = 2.5%。`, `3 + 0 + 2 + 2 − 1 − 3.5 = 2.5%.`],
    [`以歷史數據估計股票風險溢價時，倖存者偏差會怎樣？`, `What does survivorship bias do to a historical equity risk premium?`, [[`高估`, `Overstates it`], [`低估`, `Understates it`], [`沒有影響`, `Has no effect`]], 0, `失敗的公司和市場沒有計入。`, `Failed companies and markets are left out.`],
    [`r<sub>f</sub> 4%，ERP 5%（β 0.9），SMB 2%（β 0.5），HML 3%（β 0.3）。三因子模型的股本回報要求是多少？`, `r<sub>f</sub> is 4%, ERP 5% (β 0.9), SMB 2% (β 0.5) and HML 3% (β 0.3). The three-factor required return is:`, [[`8.5%`, `8.5%`], [`10.4%`, `10.4%`], [`14.0%`, `14.0%`]], 1, `4 + 4.5 + 1.0 + 0.9 = 10.4%。`, `4 + 4.5 + 1.0 + 0.9 = 10.4%.`],
    [`疊加法與擴展 CAPM 的主要分別是？`, `What is the main difference between the build-up method and the expanded CAPM?`, [[`疊加法不加規模溢價`, `Build-up has no size premium`], [`疊加法不用無風險利率`, `Build-up has no risk-free rate`], [`疊加法不用貝他`, `Build-up doesn't use a beta`]], 2, `行業溢價有時用來代替貝他的作用。`, `An industry premium sometimes stands in for beta.`],
    [`股價 50 元，下年股息 2 元，長期增長 5%。股本回報要求是多少？`, `The price is $50, next year's dividend $2 and long-run growth 5%. The required return on equity is:`, [[`4%`, `4%`], [`9%`, `9%`], [`10%`, `10%`]], 1, `2 ÷ 50 + 5% = 9%。`, `2 ÷ 50 + 5% = 9%.`],
    [`估計新興市場公司的股本回報要求，常見的調整是？`, `A common adjustment when estimating an emerging market company's required return is to:`, [[`加上國家風險溢價`, `Add a country risk premium`], [`使用較低的無風險利率`, `Use a lower risk-free rate`], [`把貝他設為零`, `Set beta to zero`]], 0, `可以由主權債息差估計。`, `It can be estimated from sovereign spreads.`]
  ],
  terms: [
    [`股票風險溢價`, `Equity risk premium (ERP)`, `投資者持有股票而非無風險資產所要求的額外回報。`, `The extra return investors require for holding equities over a risk-free asset.`],
    [`Grinold–Kroner 模型`, `Grinold–Kroner model`, `把預期股票回報拆成收益、增長和重估部分的模型。`, `A model splitting expected equity return into income, growth and repricing.`],
    [`疊加法`, `Build-up method`, `由無風險利率逐項加上溢價的股本成本估計方法。`, `Estimating the cost of equity by adding premiums to the risk-free rate.`],
    [`合成評級`, `Synthetic rating`, `由財務比率推算的信用評級。`, `A credit rating inferred from financial ratios.`],
    [`公司特有溢價`, `Company-specific risk premium`, `反映個別公司不可分散風險的額外回報，多用於私人公司。`, `Extra return for a company's undiversified risks, mostly for private companies.`],
    [`國家風險溢價`, `Country risk premium`, `為特定國家的額外風險加入的回報要求。`, `Extra required return for the risks of a particular country.`]
  ]
});
