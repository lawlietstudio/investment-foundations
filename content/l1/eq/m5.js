/* CFA Level I · Equities · LM5 — Introduction to Equity Valuation (original content) */
IF.addModule({
  id: 'eq5',
  intro: [
    `股票估值的目的，是估計股票的內在價值，再與市價比較。本單元先分清價格和價值，再比較帳面值、市值和企業價值這三個常用的價值指標，最後介紹三大類估值模型和它們的優點及局限。`,
    `Equity valuation estimates a share's intrinsic value to compare with its market price. This module first separates price from value, then compares three common indicators of value (book value, market capitalisation and enterprise value), and finally introduces the three main families of valuation models with their strengths and limits.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`價格與價值`, `Price and value`],
      blocks: [
        ['p', `市價（market price）是投資者在市場買賣股票的價格；內在價值（intrinsic value）是按公司基本因素（例如將來的現金流和風險）估計的價值。如果估計的內在價值高於市價，股票被低估，可以考慮買入；低於市價則被高估。內在價值只能估計，不同分析員的估計可以相差很遠。`,
              `Market price is what investors pay to trade a share; intrinsic value is an estimate of what it is worth based on fundamentals such as future cash flows and risk. If estimated intrinsic value exceeds the price, the share is undervalued and worth considering; if below, it is overvalued. Intrinsic value can only be estimated, and analysts' estimates can differ widely.`],
        ['p', `市場越有效率，價格越接近內在價值，分析員就越難找到被錯誤定價的股票。主動投資的前提是市場不完全有效率，而且價格最終會向內在價值靠攏。由於估計有誤差，很多投資者只在價格明顯低於估計價值時才買入，這個差距稱為安全邊際（margin of safety）。`,
              `The more efficient the market, the closer prices are to intrinsic value and the harder it is to find mispriced shares. Active investing assumes markets are not fully efficient and that prices eventually move towards intrinsic value. Because estimates are imprecise, many investors buy only when the price is well below their estimate, a gap called the margin of safety.`],
        ['p', `估值通常假設公司會持續經營（持續經營價值，going-concern value）。如果公司即將清盤，就要估計出售資產並償還負債後剩下的清盤價值（liquidation value），通常低得多。`,
              `Valuations usually assume the company carries on (going-concern value). If it is about to be wound up, the relevant figure is liquidation value, what is left after selling the assets and paying the liabilities, usually much lower.`],
        ['key', `市價是買賣的價格，內在價值是按基本因素估計的價值；價值高於價格代表被低估。市場越有效率，錯誤定價越少；安全邊際保護投資者免受估計誤差影響。`,
                `Price is what trades; intrinsic value is a fundamentals-based estimate, and value above price signals undervaluation. More efficient markets mean less mispricing, and a margin of safety guards against estimation error.`]
      ]
    },
    {
      id: 'l2',
      title: [`帳面值、市值和企業價值`, `Book value, market capitalisation and enterprise value`],
      blocks: [
        ['tbl', {
          head: [[`指標`, `Indicator`], [`計算`, `Calculation`], [`反映甚麼`, `What it reflects`]],
          rows: [
            [[`股東權益帳面值`, `Book value of equity`], [`總資產 − 總負債（按會計準則）`, `Total assets − total liabilities (by accounting rules)`], [`股東投入的資本和累積的保留盈利；以歷史成本為主，缺少很多自行產生的無形資產`, `Capital put in plus retained earnings; mostly historical cost, missing many internally built intangibles`]],
            [[`市值`, `Market capitalisation`], [`股價 × 已發行股數`, `Share price × shares outstanding`], [`市場對股權價值的看法，包括對將來的預期`, `The market's view of equity value, including expectations`]],
            [[`企業價值`, `Enterprise value (EV)`], [`市值 + 債務 + 優先股 + 非控股權益 − 現金和投資`, `Market cap + debt + preferred + non-controlling interest − cash and investments`], [`整個經營業務對所有資金提供者的價值，大約等於收購整間公司的成本`, `The operating business's value to all capital providers, roughly the cost of buying the whole firm`]]
          ]
        }],
        ['ex', `例子：由市值到企業價值`, `Example: from market cap to enterprise value`,
              `一間公司有 1 億股，股價 50 元，市值 50 億。它有債務 15 億、優先股 2 億、非控股權益 1 億，現金 3 億。企業價值 = 50 + 15 + 2 + 1 − 3 = 65 億。如果 EBITDA 是 10 億，EV/EBITDA 就是 6.5 倍。股東權益帳面值如果是 25 億，市帳率就是 50 ÷ 25 = 2 倍，代表市場認為公司的價值遠高於會計上的淨資產。`,
              `A company has 100 million shares at $50, a market cap of $5 billion. It has $1.5 billion of debt, $200 million of preferred, $100 million of non-controlling interest and $300 million of cash. Enterprise value = 5.0 + 1.5 + 0.2 + 0.1 − 0.3 = $6.5 billion. With EBITDA of $1 billion, EV/EBITDA is 6.5 times. If book equity is $2.5 billion, price-to-book is 5.0 ÷ 2.5 = 2, showing the market values the company well above its accounting net assets.`],
        ['p', `帳面值最適合資產主要是金融資產、而且以公允價值計量的公司，例如銀行和保險公司；對擁有大量品牌、技術等無形資產的公司則意義不大。企業價值不受資本結構影響，所以比較負債水平不同的公司時特別有用，也適合配合 EBITDA 等未扣利息的指標使用。`,
              `Book value works best for companies whose assets are mostly financial and at fair value, such as banks and insurers; it says little for firms built on brands and technology. Enterprise value is unaffected by capital structure, so it is especially useful for comparing companies with different debt levels, and it pairs with pre-interest measures such as EBITDA.`],
        ['key', `帳面值是會計上的淨資產；市值是市場對股權的估值；企業價值 = 市值 + 債務 + 優先股 + 非控股權益 − 現金，反映整個業務的價值，適合比較槓桿不同的公司。`,
                `Book value is accounting net assets; market cap is the market's value of equity; enterprise value = market cap + debt + preferred + non-controlling interest − cash, the value of the whole business and useful across different leverage.`]
      ]
    },
    {
      id: 'l3',
      title: [`估值模型的類別`, `Families of valuation models`],
      blocks: [
        ['tbl', {
          head: [[`類別`, `Family`], [`例子`, `Examples`], [`優點`, `Strengths`], [`局限`, `Limits`]],
          rows: [
            [[`現值模型`, `Present value models`], [`股息折現、FCFE、FCFF、剩餘收益`, `Dividend discount, FCFE, FCFF, residual income`], [`以理論為基礎，直接連結價值和現金流`, `Grounded in theory, linking value directly to cash flows`], [`對增長率和折現率的假設非常敏感`, `Very sensitive to growth and discount rate assumptions`]],
            [[`倍數模型`, `Multiplier models`], [`市盈率、市帳率、市銷率、EV/EBITDA`, `P/E, P/B, P/S, EV/EBITDA`], [`簡單、常用，反映市場對同類公司的定價`, `Simple, widely used, reflecting how the market prices similar firms`], [`如果整個行業都被高估，比較結果也會偏高；難以找到真正可比的公司`, `If the whole sector is overpriced, so is the result; true peers are hard to find`]],
            [[`資產基礎模型`, `Asset-based models`], [`資產公允價值減負債`, `Fair value of assets less liabilities`], [`適合資產容易估值的公司，例如資源公司、投資控股公司或即將清盤的公司`, `Suits firms with easily valued assets, such as resource companies, holding companies or those being wound up`], [`難以為無形資產和經營協同效應估值`, `Hard to value intangibles and operating synergies`]]
          ]
        }],
        ['p', `選擇模型時要考慮公司的特點：派息穩定的成熟公司適合股息折現模型；不派息或派息與盈利能力無關的公司，可以用自由現金流模型；自由現金流為負、但有盈利和帳面值的公司（例如銀行），可以用剩餘收益模型或市帳率；資產容易獨立估值的公司，可以用資產基礎模型。實務上，分析員通常會用多於一個模型互相印證。`,
              `Choosing a model depends on the company: mature, steady dividend payers suit dividend discount models; firms that pay no dividends, or whose dividends do not reflect earning power, suit free cash flow models; firms with negative free cash flow but earnings and book value, such as banks, suit residual income or price-to-book; firms with separately valued assets suit asset-based models. In practice analysts use more than one model to cross-check.`],
        ['w', 'sort', {
          cats: [[`股息折現模型`, `Dividend discount`], [`自由現金流模型`, `Free cash flow`], [`剩餘收益或市帳率`, `Residual income or P/B`], [`資產基礎模型`, `Asset-based`]],
          items: [
            { t: [`派息穩定、增長緩慢的公用事業公司`, `A utility with steady dividends and slow growth`], c: 0, x: [`股息反映盈利能力，而且容易預測。`, `Dividends reflect earning power and are predictable.`] },
            { t: [`不派息、現金流穩定的軟件公司`, `A software firm with steady cash flow and no dividend`], c: 1, x: [`以自由現金流反映可分派的價值。`, `Free cash flow captures the distributable value.`] },
            { t: [`資產負債表主要是金融資產的銀行`, `A bank whose balance sheet is mostly financial assets`], c: 2, x: [`帳面值有意義，自由現金流難以界定。`, `Book value is meaningful; free cash flow is hard to define.`] },
            { t: [`持有多幅土地和上市公司股份的投資控股公司`, `A holding company owning land and listed stakes`], c: 3, x: [`各項資產可以獨立估值。`, `Each asset can be valued separately.`] }
          ]
        }],
        ['key', `估值模型分為現值模型、倍數模型和資產基礎模型。現值模型以現金流為基礎但對假設敏感；倍數模型簡單但受整體市場定價影響；資產基礎模型適合資產容易估值的公司。模型的選擇取決於公司的特點，通常會用多個模型互相印證。`,
                `Valuation models are present value, multiplier and asset-based. Present value models rest on cash flows but are assumption-sensitive; multiples are simple but inherit market-wide pricing; asset-based models suit firms with easily valued assets. The choice depends on the company, and several models are often used together.`]
      ]
    }
  ],
  quiz: [
    [`估計的內在價值高於市價，代表甚麼？`, `If estimated intrinsic value is above the market price, the share is…`,
      [[`被低估`, `undervalued`], [`被高估`, `overvalued`], [`定價正確`, `fairly priced`]], 0,
      `可以考慮買入，但要考慮估計的誤差。`, `It may be worth buying, allowing for estimation error.`],
    [`只在價格明顯低於估計價值時才買入，這個差距稱為甚麼？`, `Buying only when the price is well below estimated value; the gap is called…`,
      [[`流動性溢價`, `an illiquidity premium`], [`安全邊際`, `a margin of safety`], [`控制權溢價`, `a control premium`]], 1,
      `安全邊際保護投資者免受估計誤差影響。`, `It protects against estimation error.`],
    [`市值 40 億、債務 10 億、優先股 1 億、現金 3 億。企業價值是多少？`, `Market cap is $4bn, debt $1bn, preferred $0.1bn and cash $0.3bn. What is enterprise value?`,
      [[`54 億`, `$5.4bn`], [`43 億`, `$4.3bn`], [`48 億`, `$4.8bn`]], 2,
      `40 + 10 + 1 − 3 = 48 億。`, `4.0 + 1.0 + 0.1 − 0.3 = $4.8bn.`],
    [`比較負債水平很不同的公司時，哪一個指標最合適？`, `Which indicator is best for comparing companies with very different debt levels?`,
      [[`企業價值`, `Enterprise value`], [`市值`, `Market capitalisation`], [`每股盈利`, `Earnings per share`]], 0,
      `企業價值不受資本結構影響。`, `Enterprise value is unaffected by capital structure.`],
    [`帳面值對哪一類公司最有意義？`, `For which kind of company is book value most meaningful?`,
      [[`以品牌為主要資產的消費品公司`, `A consumer firm built on its brands`], [`資產主要是金融資產的銀行`, `A bank holding mainly financial assets`], [`仍未有收入的初創科技公司`, `A tech start-up with no revenue yet`]], 1,
      `金融資產多以公允價值或接近市值的方式計量。`, `Financial assets are carried at or near market value.`],
    [`倍數模型的主要局限是甚麼？`, `What is a main limitation of multiplier models?`,
      [[`計算非常複雜，需要大量假設`, `They are complex and need many inputs`], [`不能用來為任何上市公司估值`, `They can never be used for listed firms`], [`行業被高估時，結果也偏高`, `An overpriced sector skews the result`]], 2,
      `倍數反映市場對同類公司的定價。`, `Multiples reflect how the market prices peers.`],
    [`一間不派息、但自由現金流穩定的公司，最適合用哪一類模型？`, `Which model best suits a company with steady free cash flow but no dividends?`,
      [[`股息折現模型`, `A dividend discount model`], [`自由現金流模型`, `A free cash flow model`], [`清盤價值`, `Liquidation value`]], 1,
      `股息不能反映這間公司的價值。`, `Dividends do not capture its value.`],
    [`持有多幅土地和其他公司股份的投資控股公司，適合用哪一類模型？`, `Which model suits a holding company owning land and stakes in other companies?`,
      [[`資產基礎模型`, `An asset-based model`], [`股息折現模型`, `A dividend discount model`], [`剩餘收益模型`, `A residual income model`]], 0,
      `各項資產可以獨立估值。`, `Each asset can be valued separately.`]
  ],
  terms: [
    [`內在價值`, `Intrinsic value`, `按基本因素估計的價值。`, `Value estimated from fundamentals.`],
    [`安全邊際`, `Margin of safety`, `估計價值與買入價之間的差距。`, `The gap between estimated value and the purchase price.`],
    [`持續經營價值`, `Going-concern value`, `假設公司繼續經營的價值。`, `Value assuming the company carries on.`],
    [`清盤價值`, `Liquidation value`, `出售資產並償還負債後剩下的價值。`, `What is left after selling assets and paying liabilities.`],
    [`帳面值`, `Book value of equity`, `會計上的總資產減總負債。`, `Accounting total assets less total liabilities.`],
    [`市值`, `Market capitalisation`, `股價乘已發行股數。`, `Share price times shares outstanding.`],
    [`企業價值`, `Enterprise value (EV)`, `市值加債務、優先股和非控股權益，減現金。`, `Market cap plus debt, preferred and NCI, less cash.`],
    [`現值模型`, `Present value model`, `以將來現金流的現值估值的模型。`, `A model valuing future cash flows at present value.`],
    [`倍數模型`, `Multiplier model`, `以價格或企業價值倍數估值的模型。`, `A model using price or EV multiples.`],
    [`資產基礎模型`, `Asset-based model`, `以資產公允價值減負債估值的模型。`, `A model valuing assets at fair value less liabilities.`],
    [`剩餘收益模型`, `Residual income model`, `以帳面值加將來剩餘收益的現值估值的模型。`, `Valuing book value plus the present value of future residual income.`],
    [`市帳率`, `Price-to-book ratio (P/B)`, `股價 ÷ 每股帳面值。`, `Price ÷ book value per share.`]
  ]
});
