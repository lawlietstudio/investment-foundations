/*
  Canadian Securities Course (CSC): 8 sections, 27 chapters, in the order of the
  public curriculum of the course CSI offered until November 2026 (the "legacy" CSC).
  Volume 1 (sections 1–4, chapters 1–12) is tested by Exam 1, Volume 2 (sections 5–8,
  chapters 13–27) by Exam 2. GROUPS are the published exam weightings; a group that spans
  several chapters is shared among them by lesson count, and each section's weight is
  the sum of its chapters' shares. All titles are [Chinese, English]. Content is original.

  Chapter modules use the global chapter number as n, so #/cs3/m6 is Chapter 6.
  To publish a chapter, write content/csc/chN.js and add N to WRITTEN with its lesson count.
*/
(function () {
  // chapter: [n, title, planned lessons]
  const SECTIONS = [
    ['cs1', 1, ['加拿大投資市場', 'The Canadian Investment Marketplace'],
      ['誰在加拿大證券業工作、資本從哪裏來又流向哪裏，以及監管機構怎樣保護投資者。', 'Who works in the Canadian securities industry, where capital comes from and goes, and how regulators protect investors.'],
      [[1, ['加拿大證券業', 'The Canadian Securities Industry'], 3],
       [2, ['資本市場', 'The Capital Market'], 3],
       [3, ['加拿大的監管環境', 'The Canadian Regulatory Environment'], 4]]],
    ['cs2', 2, ['經濟', 'The Economy'],
      ['經濟增長、景氣循環、利率、通脹和匯率，以及政府和加拿大銀行怎樣影響它們。', 'Growth, the business cycle, interest rates, inflation and exchange rates, and how governments and the Bank of Canada influence them.'],
      [[4, ['經濟學概覽', 'Overview of Economics'], 4],
       [5, ['經濟政策', 'Economic Policy'], 3]]],
    ['cs3', 3, ['投資產品', 'Investment Products'],
      ['債券、股票和衍生工具：各自的特點、怎樣定價，以及怎樣在加拿大買賣。', 'Bonds, shares and derivatives: their features, how they are priced, and how they are bought and sold in Canada.'],
      [[6, ['定息證券：特點和種類', 'Fixed-Income Securities: Features and Types'], 4],
       [7, ['定息證券：定價和交易', 'Fixed-Income Securities: Pricing and Trading'], 4],
       [8, ['普通股和優先股', 'Common and Preferred Shares'], 4],
       [9, ['股票交易', 'Equity Transactions'], 4],
       [10, ['衍生工具', 'Derivatives'], 4]]],
    ['cs4', 4, ['公司', 'The Corporation'],
      ['公司怎樣組成和披露資料、怎樣閱讀財務報表，以及公司怎樣集資和上市。', 'How companies are set up and what they must disclose, how to read their financial statements, and how they raise money and list.'],
      [[11, ['公司及其財務報表', 'Corporations and Their Financial Statements'], 4],
       [12, ['融資和證券上市', 'Financing and Listing Securities'], 3]]],
    ['cs5', 5, ['投資分析', 'Investment Analysis'],
      ['由宏觀經濟、行業到個別公司的基本分析，加上技術分析和財務比率。', 'Fundamental analysis from the economy to the industry to the company, plus technical analysis and financial ratios.'],
      [[13, ['基本分析和技術分析', 'Fundamental and Technical Analysis'], 4],
       [14, ['公司分析', 'Company Analysis'], 4]]],
    ['cs6', 6, ['投資組合分析', 'Portfolio Analysis'],
      ['風險和回報、分散投資、基金經理的風格，以及投資組合管理的七個步驟。', 'Risk and return, diversification, manager styles, and the seven steps of portfolio management.'],
      [[15, ['投資組合方法入門', 'Introduction to the Portfolio Approach'], 3],
       [16, ['投資組合管理程序', 'The Portfolio Management Process'], 4]]],
    ['cs7', 7, ['受管理產品和結構性產品分析', 'Analysis of Managed and Structured Products'],
      ['互惠基金、ETF、另類投資、獨立基金、封閉式基金、收益信託和結構性產品。', 'Mutual funds, ETFs, alternative investments, segregated funds, closed-end funds, income trusts and structured products.'],
      [[17, ['互惠基金：結構和監管', 'Mutual Funds: Structure and Regulation'], 4],
       [18, ['互惠基金：種類和特點', 'Mutual Funds: Types and Features'], 3],
       [19, ['交易所買賣基金', 'Exchange-Traded Funds'], 3],
       [20, ['另類投資：好處、風險和結構', 'Alternative Investments: Benefits, Risks, and Structure'], 3],
       [21, ['另類投資：策略和表現', 'Alternative Investments: Strategies and Performance'], 3],
       [22, ['其他受管理產品', 'Other Managed Products'], 3],
       [23, ['結構性產品', 'Structured Products'], 3]]],
    ['cs8', 8, ['與客戶合作', 'Working with the Client'],
      ['加拿大稅務、收費制戶口，以及怎樣服務零售客戶和機構客戶。', 'Canadian taxation, fee-based accounts, and serving retail and institutional clients.'],
      [[24, ['加拿大稅務', 'Canadian Taxation'], 4],
       [25, ['收費制戶口', 'Fee-Based Accounts'], 2],
       [26, ['與零售客戶合作', 'Working with the Retail Client'], 3],
       [27, ['與機構客戶合作', 'Working with the Institutional Client'], 4]]]
  ];

  // Published exam weightings: [exam, chapters, weight %, topic]
  const GROUPS = [
    [1, [1, 2, 3], 15, ['加拿大投資市場', 'Canadian Investment Marketplace']],
    [1, [4, 5], 13, ['經濟', 'Economy']],
    [1, [6], 12, ['定息證券的特點和種類', 'Features and Types of Fixed Income']],
    [1, [7], 11, ['定息證券的定價和交易', 'Pricing and Trading of Fixed Income']],
    [1, [8], 13, ['普通股和優先股', 'Common and Preferred Shares']],
    [1, [9], 10, ['股票交易', 'Equity Transactions']],
    [1, [10], 10, ['衍生工具', 'Derivatives']],
    [1, [11], 8, ['公司及其財務報表', 'Corporations and Financial Statements']],
    [1, [12], 8, ['融資和證券上市', 'Financing and Listing Securities']],
    [2, [13, 14], 18, ['投資分析', 'Investment Analysis']],
    [2, [15, 16], 18, ['投資組合分析', 'Portfolio Analysis']],
    [2, [17, 18], 14, ['互惠基金', 'Mutual Funds']],
    [2, [19], 10, ['交易所買賣基金', 'Exchange-Traded Funds']],
    [2, [20, 21, 22, 23], 16, ['另類投資、其他受管理產品和結構性產品', 'Alternatives, Other Managed and Structured Products']],
    [2, [24], 6, ['加拿大稅務', 'Canadian Taxation']],
    [2, [25, 26], 8, ['收費制戶口和零售客戶', 'Fee-Based Accounts and the Retail Client']],
    [2, [27], 10, ['機構客戶', 'The Institutional Client']]
  ];

  // Written chapters: chapter number -> lesson count
  const WRITTEN = { 1: 3, 2: 3, 3: 4, 4: 4, 5: 3, 6: 4, 7: 4, 8: 4, 9: 4, 10: 4, 11: 4, 12: 3, 13: 4, 14: 4, 15: 3, 16: 4, 17: 4, 18: 3, 19: 3, 20: 3, 21: 3, 22: 3, 23: 3, 24: 4, 25: 2, 26: 3, 27: 4 };

  const planned = {};
  SECTIONS.forEach((s) => s[4].forEach(([n, , k]) => { planned[n] = WRITTEN[n] || k; }));
  const share = {};
  GROUPS.forEach(([, chs, w]) => {
    const all = chs.reduce((t, n) => t + planned[n], 0);
    chs.forEach((n) => { share[n] = (w * planned[n]) / all; });
  });

  window.IF_COURSES = window.IF_COURSES || [];
  SECTIONS.forEach(([id, n, title, blurb, chs]) => {
    const vol = n <= 4 ? 1 : 2;
    const modules = chs.map(([cn, t, k]) => ({
      id: 'ch' + cn, n: cn, w: share[cn], lessons: WRITTEN[cn] || k,
      file: WRITTEN[cn] ? `content/csc/ch${cn}.js` : null, title: t
    }));
    const groups = GROUPS.filter(([, g]) => g.some((x) => chs.some((c) => c[0] === x)))
      .map(([, g, w, t]) => ({ chs: g, w, title: t }));
    window.IF_COURSES.push({
      id, n, prog: 'csc', vol, title, blurb, modules, groups,
      weight: modules.reduce((t, m) => t + m.w, 0)
    });
  });
})();
