/*
  Course outline: 5 courses, 23 modules, 118 lessons, following the public
  syllabus of the CFA Institute Investment Foundations Certificate.
  All titles are [Chinese, English].

  To publish a module, write content/cX/mY.js (see README.md) and set its
  `file` below. A module with `file: null` shows as "coming soon".
  `lessons` is the lesson count from the syllabus, used for progress totals
  until the module file exists.
*/
window.IF_COURSES = [
  {
    id: 'c1', n: 1,
    title: ['投資行業概覽與結構', 'Industry Overview and Structure'],
    blurb: [
      '認識投資行業的全貌：誰參與、機構怎樣組織、提供甚麼服務，以及為甚麼道德和監管是整個行業的基礎。',
      'The big picture: who takes part, how firms are organised, what services they provide, and why ethics and regulation underpin the whole industry.'
    ],
    modules: [
      { id: 'c1m1', n: 1, lessons: 4, file: 'content/c1/m1.js', title: ['投資行業概覽', 'Overview of the Investment Industry'] },
      { id: 'c1m2', n: 2, lessons: 3, file: 'content/c1/m2.js', title: ['投資行業的結構', 'Structure of the Investment Industry'] },
      { id: 'c1m3', n: 3, lessons: 3, file: 'content/c1/m3.js', title: ['行業服務簡介', 'Introduction to Industry Services'] },
      { id: 'c1m4', n: 4, lessons: 4, file: 'content/c1/m4.js', title: ['理財規劃服務與金融科技入門', 'Financial Planning Services and Introduction to FinTech'] },
      { id: 'c1m5', n: 5, lessons: 6, file: 'content/c1/m5.js', title: ['投資專業精神與監管', 'Investment Professionalism and Regulations'] },
      { id: 'c1m6', n: 6, lessons: 4, file: 'content/c1/m6.js', title: ['專業精神與道德決策', 'Professionalism and Ethical Decision Making'] }
    ]
  },
  {
    id: 'c2', n: 2,
    title: ['市場的類型與運作', 'Types and Functioning of Markets'],
    blurb: [
      '證券在哪裏和怎樣買賣：一級和二級市場、交易場所、訂單、結算交收、去中心化金融，以及基金、ETF、指數和對沖基金等投資工具。',
      'Where and how securities trade: primary and secondary markets, venues, orders, clearing and settlement, decentralised finance, and vehicles such as funds, ETFs, indices and hedge funds.'
    ],
    modules: [
      { id: 'c2m1', n: 1, lessons: 5, file: 'content/c2/m1.js', title: ['證券市場與交易場所的類型', 'Types of Security Markets and Trading Venues'] },
      { id: 'c2m2', n: 2, lessons: 5, file: 'content/c2/m2.js', title: ['訂單處理與去中心化金融', 'Order Processing and Opportunities with Decentralized Finance'] },
      { id: 'c2m3', n: 3, lessons: 4, file: 'content/c2/m3.js', title: ['投資工具：集合投資、ETF 與證券市場指數', 'Investment Vehicles: Pooled Investments, Exchange-Traded Funds, and Security Market Indices'] },
      { id: 'c2m4', n: 4, lessons: 3, file: 'content/c2/m4.js', title: ['投資工具：對沖基金、基金中的基金與獨立管理帳戶', 'Investment Vehicles: Hedge Funds, Fund of Funds, and Managed Accounts'] }
    ]
  },
  {
    id: 'c3', n: 3,
    title: ['投資工具', 'Investment Instruments'],
    blurb: [
      '投資工具本身：貨幣時間值和統計概念，以及股票、債券、衍生工具和另類投資的特點、估值和風險。',
      'The instruments themselves: time value of money and statistics, then the features, valuation and risks of equities, bonds, derivatives and alternatives.'
    ],
    modules: [
      { id: 'c3m1', n: 1, lessons: 8, file: 'content/c3/m1.js', title: ['量化概念', 'Quantitative Concepts'] },
      { id: 'c3m2', n: 2, lessons: 5, file: 'content/c3/m2.js', title: ['投資工具與股本證券入門', 'Introduction to Investment Instruments and Equity Securities'] },
      { id: 'c3m3', n: 3, lessons: 8, file: 'content/c3/m3.js', title: ['債務證券', 'Debt Securities'] },
      { id: 'c3m4', n: 4, lessons: 6, file: 'content/c3/m4.js', title: ['衍生工具', 'Derivatives'] },
      { id: 'c3m5', n: 5, lessons: 4, file: 'content/c3/m5.js', title: ['另類投資', 'Alternative Investments'] }
    ]
  },
  {
    id: 'c4', n: 4,
    title: ['投資分析的輸入與工具', 'Investment Inputs and Tools'],
    blurb: [
      '分析投資時用到的經濟學和財務報表：供求、經濟週期、通脹、政策、國際貿易和匯率，以及三大財務報表。',
      'The economics and financial statements behind investment analysis: supply and demand, the business cycle, inflation, policy, trade and currencies, and the three main statements.'
    ],
    modules: [
      { id: 'c4m1', n: 1, lessons: 6, file: 'content/c4/m1.js', title: ['微觀經濟學', 'Microeconomics'] },
      { id: 'c4m2', n: 2, lessons: 7, file: 'content/c4/m2.js', title: ['宏觀經濟學', 'Macroeconomics'] },
      { id: 'c4m3', n: 3, lessons: 6, file: 'content/c4/m3.js', title: ['國際貿易經濟學', 'Economics of International Trade'] },
      { id: 'c4m4', n: 4, lessons: 6, file: 'content/c4/m4.js', title: ['財務報表', 'Financial Statements'] }
    ]
  },
  {
    id: 'c5', n: 5,
    title: ['滿足客戶需要', "Serving Clients' Needs"],
    blurb: [
      '把一切用在客戶身上：了解投資者的需要、資產配置和投資管理、風險管理，以及如何評估表現。',
      'Putting it all to work for clients: understanding investor needs, asset allocation and portfolio management, risk management and performance evaluation.'
    ],
    modules: [
      { id: 'c5m1', n: 1, lessons: 3, file: 'content/c5/m1.js', title: ['投資者及其需要', 'Investors and Their Needs'] },
      { id: 'c5m2', n: 2, lessons: 4, file: 'content/c5/m2.js', title: ['投資管理', 'Investment Management'] },
      { id: 'c5m3', n: 3, lessons: 7, file: 'content/c5/m3.js', title: ['風險管理', 'Risk Management'] },
      { id: 'c5m4', n: 4, lessons: 7, file: 'content/c5/m4.js', title: ['表現評估', 'Performance Evaluation'] }
    ]
  }
];
