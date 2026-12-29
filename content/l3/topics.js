/*
  CFA® Program Level III outline, 2027 curriculum: a core of 5 topics (28 learning modules) and
  three specialised pathways (8 + 7 + 7 modules), of which a candidate takes one. In the order of
  CFA Institute's 2027 topic outlines. prog: 'l3', ids start with 'l3'; pathway topics have path: true.
*/
(function () {
  // Lesson counts of the modules written so far
  const WRITTEN = { aa1: 3, aa2: 3, aa3: 3, aa4: 3, aa5: 3, pc1: 3, pc2: 3, pc3: 3, pc4: 3, pc5: 3, pc6: 3, pc7: 3, pm1: 3, pm2: 3, pm3: 3, dr1: 3, dr2: 3, dr3: 3, et1: 2, et2: 2, et3: 2, et4: 2, et5: 2, et6: 2, et7: 2, et8: 2, et9: 2, et10: 2, xp1: 3, xp2: 3, xp3: 3, xp4: 3, xp5: 3, xp6: 3, xp7: 3, xp8: 3, xm1: 3, xm2: 3, xm3: 3, xm4: 3, xm5: 3, xm6: 3, xm7: 3, xw1: 3, xw2: 3, xw3: 3, xw4: 3, xw5: 3, xw6: 3, xw7: 3 };
  const topic = (n, key, code, title, weight, blurb, lms, path) => ({
    id: 'l3' + key, n, code, prog: 'l3', title, weight, blurb, path: !!path,
    modules: lms.map((t, i) => {
      const k = WRITTEN[`${key}${i + 1}`];
      return { id: `l3${key}${i + 1}`, n: i + 1, lessons: k || null, file: k ? `content/l3/${key}/m${i + 1}.js` : null, title: t };
    })
  });
  window.IF_COURSES = (window.IF_COURSES || []).concat([
    topic(1, 'aa', 'AA', ['資產配置', 'Asset Allocation'], [15, 20],
      ['由資本市場預期到資產配置：框架、三種方法，以及現實限制。', 'From capital market expectations to asset allocation: the framework, three approaches, and real-world constraints.'],
      [['資本市場預期（一）：框架與宏觀考慮', 'Capital Market Expectations, Part 1: Framework and Macro Considerations'],
       ['資本市場預期（二）：預測資產類別回報', 'Capital Market Expectations, Part 2: Forecasting Asset Class Returns'],
       ['資產配置概覽', 'Overview of Asset Allocation'],
       ['資產配置原理', 'Principles of Asset Allocation'],
       ['現實限制下的資產配置', 'Asset Allocation with Real-World Constraints']]),
    topic(2, 'pc', 'PC', ['投資組合建構', 'Portfolio Construction'], [15, 20],
      ['股票、固定收益和另類投資在組合中的角色，私人和機構客戶，以及交易成本。', 'Equities, fixed income and alternatives in a portfolio, private and institutional clients, and trading costs.'],
      [['股票組合管理概覽', 'Overview of Equity Portfolio Management'],
       ['固定收益組合管理概覽', 'Overview of Fixed-Income Portfolio Management'],
       ['另類投資的資產配置', 'Asset Allocation to Alternative Investments'],
       ['私人財富管理概覽', 'An Overview of Private Wealth Management'],
       ['機構投資者的組合管理', 'Portfolio Management for Institutional Investors'],
       ['交易成本與電子市場', 'Trading Costs and Electronic Markets'],
       ['組合管理個案：機構（主權財富基金）', 'Case Study in Portfolio Management: Institutional (SWF)']]),
    topic(3, 'pm', 'PM', ['表現量度', 'Performance Measurement'], [5, 10],
      ['表現評估和歸因、挑選投資經理，以及 GIPS 標準。', 'Performance evaluation and attribution, manager selection, and the GIPS standards.'],
      [['投資組合表現評估', 'Portfolio Performance Evaluation'],
       ['挑選投資經理', 'Investment Manager Selection'],
       ['全球投資表現標準（GIPS）概覽', 'Overview of the Global Investment Performance Standards']]),
    topic(4, 'dr', 'DR', ['衍生工具與風險管理', 'Derivatives and Risk Management'], [10, 15],
      ['以期權、掉期、遠期和期貨調整組合風險，以及貨幣管理。', 'Using options, swaps, forwards and futures to reshape portfolio risk, and currency management.'],
      [['期權策略', 'Options Strategies'],
       ['掉期、遠期和期貨策略', 'Swaps, Forwards, and Futures Strategies'],
       ['貨幣管理入門', 'Currency Management: An Introduction']]),
    topic(5, 'et', 'ET', ['道德與專業準則', 'Ethical and Professional Standards'], [10, 15],
      ['以個案應用守則和準則，以及資產管理公司守則。', 'Applying the Code and Standards to cases, and the Asset Manager Code.'],
      [['道德守則和專業行為準則', 'Code of Ethics and Standards of Professional Conduct'],
       ['準則 I 指引：專業精神', 'Guidance for Standard I: Professionalism'],
       ['準則 II 指引：資本市場的誠信', 'Guidance for Standard II: Integrity of Capital Markets'],
       ['準則 III 指引：對客戶的責任', 'Guidance for Standard III: Duties to Clients'],
       ['準則 IV 指引：對僱主的責任', 'Guidance for Standard IV: Duties to Employers'],
       ['準則 V 指引：投資分析、建議和行動', 'Guidance for Standard V: Investment Analysis, Recommendations, and Actions'],
       ['準則 VI 指引：利益衝突', 'Guidance for Standard VI: Conflicts of Interest'],
       ['準則 VII 指引：會員和考生的責任', 'Guidance for Standard VII: Responsibilities as a CFA Institute Member or CFA Candidate'],
       ['守則和準則的應用：Level III', 'Application of the Code and Standards: Level III'],
       ['資產管理公司專業行為守則', 'Asset Manager Code of Professional Conduct']]),
    topic(6, 'xp', 'PMP', ['專修路徑：投資組合管理', 'Pathway: Portfolio Management'], [30, 35],
      ['指數和主動股票策略、負債驅動和孳息曲線策略、信用策略，以及交易執行。', 'Index-based and active equity, liability-driven and yield curve strategies, credit strategies, and trade execution.'],
      [['指數為本股票策略', 'Index-Based Equity Strategies'],
       ['主動股票投資：策略', 'Active Equity Investing: Strategies'],
       ['主動股票投資：組合建構', 'Active Equity Investing: Portfolio Construction'],
       ['負債驅動和指數為本策略', 'Liability-Driven and Index-Based Strategies'],
       ['孳息曲線策略', 'Yield Curve Strategies'],
       ['固定收益主動管理：信用策略', 'Fixed-Income Active Management: Credit Strategies'],
       ['交易策略與執行', 'Trade Strategy and Execution'],
       ['組合管理個案：機構（大學捐贈基金）', 'Case Study in Portfolio Management: Institutional (Endowment)']], true),
    topic(7, 'xm', 'PRM', ['專修路徑：私人市場', 'Pathway: Private Markets'], [30, 35],
      ['私募股權、私人債務、特殊情況、房地產和基建，由普通合夥人和投資者兩個角度看。', 'Private equity, private debt, special situations, real estate and infrastructure, from both the GP’s and the investor’s side.'],
      [['私人投資與結構', 'Private Investments and Structures'],
       ['普通合夥人與投資者的角度和投資流程', 'General Partner and Investor Perspectives and the Investment Process'],
       ['私募股權', 'Private Equity'],
       ['私人債務', 'Private Debt'],
       ['私人特殊情況', 'Private Special Situations'],
       ['私人房地產投資', 'Private Real Estate Investments'],
       ['基礎建設', 'Infrastructure']], true),
    topic(8, 'xw', 'PWM', ['專修路徑：私人財富', 'Pathway: Private Wealth'], [30, 35],
      ['私人財富行業、與高資產客戶合作，以及財富的規劃、投資、保存和傳承。', 'The private wealth industry, working with wealthy clients, and planning, investing, preserving and transferring wealth.'],
      [['私人財富管理行業', 'The Private Wealth Management Industry'],
       ['與富裕人士合作', 'Working With the Wealthy'],
       ['財富規劃', 'Wealth Planning'],
       ['投資規劃', 'Investment Planning'],
       ['保存財富', 'Preserving the Wealth'],
       ['為富裕人士提供意見', 'Advising the Wealthy'],
       ['傳承財富', 'Transferring the Wealth']], true)
  ]);
})();
