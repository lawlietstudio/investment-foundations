/*
  CFA® Program Level II outline, 2027 curriculum: 10 topics and 51 learning modules (LMs),
  in the order of CFA Institute's 2027 topic outline. Same shape as content/l1/topics.js:
  prog: 'l2', ids start with 'l2', files are content/l2/<topic>/m<n>.js.
*/
(function () {
  // Lesson counts of the modules written so far
  const WRITTEN = { qm1: 3, qm2: 3, qm3: 3, qm4: 3, qm5: 3, qm6: 3, qm7: 3, ec1: 3, ec2: 3, fsa1: 3, fsa2: 3, fsa3: 3, fsa4: 3, fsa5: 3, fsa6: 3, cf1: 3, cf2: 3, cf3: 3, cf4: 3, eq1: 3, eq2: 3, eq3: 3, eq4: 3, eq5: 3, eq6: 3, fi1: 3, fi2: 3, fi3: 3, fi4: 3, fi5: 3, dr1: 3, dr2: 3, ai1: 3, ai2: 3, ai3: 3, ai4: 3, pc1: 3, pc2: 3, pc3: 3, pc4: 3, pc5: 3, pc6: 3, et1: 2, et2: 2, et3: 2, et4: 2, et5: 2, et6: 2, et7: 2, et8: 2, et9: 3 };
  const topic = (n, key, code, title, weight, blurb, lms) => ({
    id: 'l2' + key, n, code, prog: 'l2', title, weight, blurb,
    modules: lms.map((t, i) => {
      const k = WRITTEN[`${key}${i + 1}`];
      return { id: `l2${key}${i + 1}`, n: i + 1, lessons: k || null, file: k ? `content/l2/${key}/m${i + 1}.js` : null, title: t };
    })
  });
  const ETHICS = [
    ['道德守則和專業行為準則', 'Code of Ethics and Standards of Professional Conduct'],
    ['準則 I 指引：專業精神', 'Guidance for Standard I: Professionalism'],
    ['準則 II 指引：資本市場的誠信', 'Guidance for Standard II: Integrity of Capital Markets'],
    ['準則 III 指引：對客戶的責任', 'Guidance for Standard III: Duties to Clients'],
    ['準則 IV 指引：對僱主的責任', 'Guidance for Standard IV: Duties to Employers'],
    ['準則 V 指引：投資分析、建議和行動', 'Guidance for Standard V: Investment Analysis, Recommendations, and Actions'],
    ['準則 VI 指引：利益衝突', 'Guidance for Standard VI: Conflicts of Interest'],
    ['準則 VII 指引：會員和考生的責任', 'Guidance for Standard VII: Responsibilities as a CFA Institute Member or CFA Candidate'],
    ['守則和準則的應用：Level II', 'Application of the Code and Standards: Level II']
  ];
  window.IF_COURSES = (window.IF_COURSES || []).concat([
    topic(1, 'qm', 'QM', ['數量方法', 'Quantitative Methods'], [5, 10],
      ['多元迴歸的建立、檢查和延伸，時間序列，以及機器學習和大數據項目。', 'Building, checking and extending multiple regressions, time series, machine learning and big data projects.'],
      [['多元迴歸基礎與假設', 'Basics of Multiple Regression and Underlying Assumptions'],
       ['評估迴歸模型的配適與解讀結果', 'Evaluating Regression Model Fit and Interpreting Model Results'],
       ['模型設定錯誤', 'Model Misspecification'],
       ['多元迴歸的延伸', 'Extensions of Multiple Regression'],
       ['時間序列分析', 'Time-Series Analysis'],
       ['機器學習', 'Machine Learning'],
       ['大數據項目', 'Big Data Projects']]),
    topic(2, 'ec', 'EC', ['經濟學', 'Economics'], [5, 10],
      ['匯率的均衡價值、平價關係和套息交易，以及長期經濟增長的來源。', 'Equilibrium exchange rates, parity conditions and the carry trade, and the sources of long-run growth.'],
      [['匯率：理解均衡價值', 'Currency Exchange Rates: Understanding Equilibrium Value'],
       ['經濟增長', 'Economic Growth']]),
    topic(3, 'fsa', 'FSA', ['財務報表分析', 'Financial Statement Analysis'], [10, 15],
      ['公司之間的投資、僱員報酬、跨國業務、金融機構，以及財務報告質素。', 'Intercorporate investments, employee compensation, multinational operations, financial institutions and reporting quality.'],
      [['公司之間的投資', 'Intercorporate Investments'],
       ['僱員報酬：離職後福利與股份報酬', 'Employee Compensation: Post-Employment and Share-Based'],
       ['跨國業務', 'Multinational Operations'],
       ['分析金融機構', 'Analysis of Financial Institutions'],
       ['評估財務報告質素', 'Evaluating Quality of Financial Reports'],
       ['綜合運用財務報表分析', 'Integration of Financial Statement Analysis Techniques']]),
    topic(4, 'cf', 'CF', ['公司金融', 'Corporate Finance'], [5, 10],
      ['派息和回購、ESG 考慮、資本成本的進階估算，以及公司重組。', 'Dividends and buybacks, ESG considerations, advanced cost of capital, and corporate restructuring.'],
      [['分析股息和股份回購', 'Analysis of Dividends and Share Repurchases'],
       ['投資分析中的環境、社會和管治（ESG）考慮', 'Environmental, Social, and Governance (ESG) Considerations in Investment Analysis'],
       ['資本成本：進階課題', 'Cost of Capital: Advanced Topics'],
       ['公司重組', 'Corporate Restructuring']]),
    topic(5, 'eq', 'EQ', ['股票投資', 'Equities'], [10, 15],
      ['股票估值的五大方法：股息、自由現金流、市場倍數、剩餘收益，以及私人公司估值。', 'The main ways to value equity: dividends, free cash flow, market multiples, residual income, and private company valuation.'],
      [['股票估值：應用與流程', 'Equity Valuation: Applications and Processes'],
       ['股息折現估值', 'Discounted Dividend Valuation'],
       ['自由現金流估值', 'Free Cash Flow Valuation'],
       ['市場為本估值：價格和企業價值倍數', 'Market-Based Valuation: Price and Enterprise Value Multiples'],
       ['剩餘收益估值', 'Residual Income Valuation'],
       ['私人公司估值', 'Private Company Valuation']]),
    topic(6, 'fi', 'FI', ['固定收益', 'Fixed Income'], [10, 15],
      ['利率期限結構、無套利估值、含期權債券、信用模型和信用違約掉期。', 'The term structure, arbitrage-free valuation, bonds with embedded options, credit models and credit default swaps.'],
      [['期限結構與利率動態', 'The Term Structure and Interest Rate Dynamics'],
       ['無套利估值框架', 'The Arbitrage-Free Valuation Framework'],
       ['含期權債券的估值和分析', 'Valuation and Analysis of Bonds with Embedded Options'],
       ['信用分析模型', 'Credit Analysis Models'],
       ['信用違約掉期', 'Credit Default Swaps']]),
    topic(7, 'dr', 'DR', ['衍生工具', 'Derivatives'], [5, 10],
      ['遠期、期貨和掉期的定價和估值，以及期權的二項式和 Black–Scholes–Merton 模型。', 'Pricing and valuing forwards, futures and swaps, and options with the binomial and Black–Scholes–Merton models.'],
      [['遠期承諾的定價和估值', 'Pricing and Valuation of Forward Commitments'],
       ['或有權益的估值', 'Valuation of Contingent Claims']]),
    topic(8, 'ai', 'AI', ['另類投資', 'Alternative Investments'], [5, 10],
      ['商品和商品衍生工具、私人和上市房地產，以及對沖基金策略。', 'Commodities and their derivatives, private and listed real estate, and hedge fund strategies.'],
      [['商品和商品衍生工具入門', 'Introduction to Commodities and Commodity Derivatives'],
       ['房地產投資類型概覽', 'Overview of Types of Real Estate Investment'],
       ['以上市證券投資房地產', 'Investments in Real Estate through Publicly Traded Securities'],
       ['對沖基金策略', 'Hedge Fund Strategies']]),
    topic(9, 'pc', 'PC', ['投資組合建構', 'Portfolio Construction'], [10, 15],
      ['經濟與市場、主動管理基本定律、ETF、多因子模型、市場風險，以及回測和模擬。', 'Economics and markets, the fundamental law of active management, ETFs, multifactor models, market risk, backtesting and simulation.'],
      [['經濟與投資市場', 'Economics and Investment Markets'],
       ['分析主動式投資組合管理', 'Analysis of Active Portfolio Management'],
       ['交易所買賣基金：機制與應用', 'Exchange-Traded Funds: Mechanics and Applications'],
       ['運用多因子模型', 'Using Multifactor Models'],
       ['量度和管理市場風險', 'Measuring and Managing Market Risk'],
       ['回測與模擬', 'Backtesting and Simulation']]),
    topic(10, 'et', 'ET', ['道德與專業準則', 'Ethical and Professional Standards'], [10, 15],
      ['以個案應用道德守則和七項準則。', 'Applying the Code of Ethics and the seven Standards to cases.'], ETHICS)
  ]);
})();
