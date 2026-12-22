/* Course 5 · Module 2 — Investment Management (original content) */
IF.addModule({
  id: 'c5m2',
  intro: [
    `投資管理是把投資者的需要轉化為實際組合的過程。本單元講解分散投資怎樣降低風險、資產配置和組合建構、被動與主動管理的取捨，以及市場甚麼時候可能出現無效率。`,
    `Investment management turns investors' needs into actual portfolios. This module explains how diversification lowers risk, how asset allocation and portfolio construction work, the trade-off between passive and active management, and when markets may be inefficient.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`風險與組合分散`, `Risk and portfolio diversification`],
      blocks: [
        ['p', `一項投資的總風險可以分為兩部分：系統性風險（市場風險）影響所有資產，不能透過分散投資消除；非系統性風險（個別公司或行業的風險）則可以透過持有多項資產大幅減低。`,
              `An investment's total risk has two parts: systematic (market) risk affects all assets and cannot be diversified away; unsystematic risk — specific to a company or industry — can be largely removed by holding many assets.`],
        ['p', `分散投資的效果來自相關性：只要資產之間不是完全正相關，一項資產的下跌就可能被另一項的上升部分抵銷。用下面的計算器看看持有更多股票時，組合風險怎樣下降並趨近一個下限。`,
              `Diversification works through correlation: as long as assets are not perfectly correlated, a fall in one can be partly offset by a rise in another. Use the calculator below to see portfolio risk fall towards a floor as you hold more shares.`],
        ['w', 'divers', { sd: 30, rho: 0.3, n: 20 }],
        ['p', `例子中，每隻股票的標準差是 30%、平均相關係數 0.3：持有 20 隻股票，組合標準差已降至約 17.4%，接近約 16.4% 的下限。再增加股票，效果越來越小，因為剩下的主要是系統性風險。`,
              `In the example, each share has a 30% standard deviation and the average correlation is 0.3: with 20 shares, portfolio risk is already down to about 17.4%, close to the floor of about 16.4%. Adding more shares helps less and less, because what remains is mostly systematic risk.`],
        ['h3', `不只是持有更多股票`, `More than holding more shares`],
        ['ul', [
          `<b>跨資產類別</b>：股票、債券、現金和另類資產的回報來源不同。`,
          `<b>跨地區</b>：不同國家的經濟周期和貨幣不同；只投資本國市場，容易過度集中於某些行業。`,
          `<b>跨行業和風格</b>：避免組合過度依賴單一行業或投資風格。`
        ], [
          `<b>Across asset classes</b>: shares, bonds, cash and alternatives have different sources of return.`,
          `<b>Across regions</b>: countries have different cycles and currencies; investing only at home can concentrate a portfolio in a few sectors.`,
          `<b>Across sectors and styles</b>: avoid depending too much on one industry or investment style.`
        ]],
        ['ca', `S&amp;P/TSX 綜合指數高度集中在金融、能源和原材料等行業，只投資加拿大股票的投資者，行業分散程度有限，所以不少加拿大投資者會配置海外股票。`,
              `The S&amp;P/TSX Composite is heavily concentrated in financials, energy and materials, so investors holding only Canadian shares have limited sector diversification; many Canadian investors therefore add foreign shares.`],
        ['warn', `分散投資不能消除所有風險：在金融危機時，資產之間的相關性往往一同上升，原本分散的組合可能同時下跌。`,
                 `Diversification cannot remove all risk: in financial crises, correlations tend to rise together, and a diversified portfolio can fall across the board.`],
        ['key', `總風險 = 系統性風險 + 非系統性風險；分散投資可以消除大部分非系統性風險，但不能消除系統性風險；資產類別、地區和行業都可以分散。`,
                `Total risk = systematic + unsystematic risk; diversification removes most unsystematic risk but not systematic risk; diversify across asset classes, regions and sectors.`]
      ]
    },
    {
      id: 'l2',
      title: [`資產配置與組合建構`, `Asset allocation and portfolio construction`],
      blocks: [
        ['p', `資產配置（asset allocation）是決定組合中各資產類別的比重，是投資過程中最重要的決定之一。研究發現，策略性資產配置解釋了大部分組合回報隨時間的波動，比挑選個別證券的影響更大。`,
              `Asset allocation sets the weight of each asset class in a portfolio and is one of the most important decisions in investing. Research has found that strategic asset allocation explains most of the variation in a portfolio's returns over time — more than security selection.`],
        ['tbl', {
          head: [[``, ``], [`策略性資產配置`, `Strategic asset allocation`], [`戰術性資產配置`, `Tactical asset allocation`]],
          rows: [
            [[`年期`, `Horizon`], [`長期`, `Long term`], [`短期至中期`, `Short to medium term`]],
            [[`依據`, `Based on`], [`投資者的目標和限制、各資產的長期預期回報和風險`, `The investor's objectives and constraints, and long-run expected returns and risks`], [`對市場短期估值或經濟走勢的看法`, `Views on short-term valuations or the economic outlook`]],
            [[`做法`, `Practice`], [`寫在 IPS 內的目標比重和範圍`, `Target weights and ranges written into the IPS`], [`在容許範圍內暫時偏離目標比重`, `Temporary deviations from target within the permitted ranges`]]
          ]
        }],
        ['p', `用下面的計算器調整股票、債券和現金的比重，看看預期回報和風險怎樣改變。留意由於相關係數低於 1，組合的標準差低於各資產標準差的加權平均。`,
              `Adjust the weights of shares, bonds and cash below and see how expected return and risk change. Because correlations are below 1, the portfolio's standard deviation is lower than the weighted average of the assets' standard deviations.`],
        ['w', 'alloc', { ws: 60, wb: 35 }],
        ['h3', `再平衡`, `Rebalancing`],
        ['p', `市場變動會令實際比重偏離目標。再平衡（rebalancing）就是把比重調回目標，可以按固定時間（例如每季）或在偏離超過某個範圍時進行。`, `Market moves push actual weights away from target. Rebalancing brings them back, either on a calendar (quarterly, say) or when a weight drifts outside a set range.`],
        ['ex', `例子：股市大升後的再平衡`, `Example: rebalancing after a rally`,
              `目標配置是 60% 股票、40% 債券，組合 100 萬元。一年後股票升 25%、債券不變，股票變成 75 萬元、債券 40 萬元，比重變成約 65% 對 35%。再平衡要賣出約 6 萬元股票、買入債券，令組合回到 60/40。這樣做其實是「高沽低買」，並把風險控制在 IPS 的範圍內。`,
              `The target is 60% shares and 40% bonds on $1 million. A year later shares are up 25% and bonds flat: shares are worth $750,000 and bonds $400,000, about 65% to 35%. Rebalancing means selling about $60,000 of shares and buying bonds to return to 60/40 — in effect selling high and buying low, and keeping risk within the IPS.`],
        ['h3', `組合建構`, `Portfolio construction`],
        ['p', `決定資產配置後，還要決定每個資產類別怎樣實施：用被動的指數基金還是主動管理人、怎樣分配地區和風格，以及成本和稅務效率。常見的做法是「核心與衛星」（core–satellite）：以低成本的指數基金作核心，再配以少量主動策略作衛星，爭取額外回報。`,
              `After setting the allocation, you decide how to implement each asset class: passive index funds or active managers, how to spread regions and styles, and how to keep costs and taxes down. A common approach is core–satellite: a low-cost index core with a smaller set of active satellite strategies seeking extra return.`],
        ['key', `策略性資產配置是長期的目標比重，戰術性配置是短期偏離；資產配置是回報波動的主要來源；再平衡把比重調回目標；核心與衛星結合被動和主動管理。`,
                `Strategic allocation sets long-term targets and tactical allocation makes short-term deviations; allocation drives most return variation; rebalancing restores the targets; core–satellite combines passive and active management.`]
      ]
    },
    {
      id: 'l3',
      title: [`被動與主動投資管理`, `Passive and active investment management`],
      blocks: [
        ['p', `被動管理（passive management）以複製基準指數為目標；主動管理（active management）則嘗試透過選股、選時或配置跑贏基準。兩者各有取捨：`,
              `Passive management aims to replicate a benchmark index; active management tries to beat it through security selection, timing or allocation. Each involves trade-offs:`],
        ['tbl', {
          head: [[``, ``], [`被動管理`, `Passive`], [`主動管理`, `Active`]],
          rows: [
            [[`目標`, `Goal`], [`追蹤基準`, `Track the benchmark`], [`跑贏基準`, `Beat the benchmark`]],
            [[`成本`, `Cost`], [`低`, `Low`], [`較高：研究、人才和較多交易`, `Higher: research, talent and more trading`]],
            [[`周轉率`, `Turnover`], [`低`, `Low`], [`較高`, `Higher`]],
            [[`表現`, `Performance`], [`大致等於基準減成本`, `About the benchmark less costs`], [`可能跑贏或跑輸，結果分散`, `May beat or lag, with widely spread results`]],
            [[`適合`, `Suits`], [`相信市場大致有效率、重視低成本的投資者`, `Investors who think markets are broadly efficient and value low cost`], [`相信有能力找到優秀管理人的投資者`, `Investors who believe they can find skilled managers`]]
          ]
        }],
        ['p', `主動管理的方法包括由上而下（先看經濟和行業）和由下而上（先分析個別公司）、基本分析和量化模型，以及增長型和價值型等風格。介乎兩者之間的「因子投資」或「智能貝他」（smart beta），以規則為本，系統地偏重價值、動量、質素或低波動等特徵。`,
              `Active approaches include top-down (economy and sectors first) and bottom-up (individual companies first), fundamental analysis and quantitative models, and styles such as growth and value. In between, factor investing or "smart beta" uses rules to tilt systematically towards traits such as value, momentum, quality or low volatility.`],
        ['p', `扣除成本前，所有投資者的總和就是市場本身，所以主動管理整體而言是零和遊戲；扣除成本後，主動投資者整體的回報會低於市場。S&amp;P Dow Jones Indices 的 SPIVA 報告長期發現，在較長時間內，大部分主動基金跑輸其基準。收費的差異看似不大，複利下卻非常可觀：`,
              `Before costs, all investors together are the market, so active management is a zero-sum game overall; after costs, active investors as a group must trail the market. S&amp;P Dow Jones Indices' SPIVA reports have long found that most active funds lag their benchmarks over longer periods. Fee gaps that look small compound into large sums:`],
        ['w', 'feedrag', { amt: 100000, gross: 6, fa: 0.2, fb: 1.5, years: 30 }],
        ['p', `這不代表主動管理沒有價值：在效率較低的市場（例如小型股、新興市場和私人資產），或者對於有特別需要（例如 ESG 要求或稅務管理）的投資者，主動管理可能更有用。重要的是了解成本，並以合適的基準評估表現。`,
              `This does not make active management worthless: in less efficient markets such as small caps, emerging markets and private assets, or for investors with special needs such as ESG requirements or tax management, active management may add more. What matters is understanding the costs and judging performance against a proper benchmark.`],
        ['key', `被動管理以低成本追蹤基準，主動管理嘗試跑贏基準但成本較高；扣除成本後，主動投資者整體會跑輸市場；收費差異長期影響很大。`,
                `Passive management tracks a benchmark cheaply; active management tries to beat it at higher cost; after costs, active investors as a group lag the market; fee differences compound to large sums over time.`]
      ]
    },
    {
      id: 'l4',
      title: [`市場的無效率`, `Market inefficiencies`],
      blocks: [
        ['p', `有效市場假說（efficient market hypothesis, EMH）認為，證券價格已經反映所有可得的資料，所以投資者難以持續獲得高於風險水平的回報。它分為三種形式：`,
              `The efficient market hypothesis (EMH) says security prices already reflect all available information, so investors cannot consistently earn more than their risk warrants. It comes in three forms:`],
        ['tbl', {
          head: [[`形式`, `Form`], [`價格反映甚麼`, `Prices reflect`], [`意思`, `Implication`]],
          rows: [
            [[`弱式`, `Weak`], [`所有過去的價格和成交資料`, `All past prices and volumes`], [`技術分析不能持續賺取超額回報`, `Technical analysis cannot consistently beat the market`]],
            [[`半強式`, `Semi-strong`], [`所有公開資料`, `All public information`], [`分析公開資料的基本分析亦不能持續賺取超額回報`, `Fundamental analysis of public data cannot either`]],
            [[`強式`, `Strong`], [`所有資料，包括未公開的內幕資料`, `All information, including private inside information`], [`連內幕人士也不能賺取超額回報；現實中一般不成立`, `Not even insiders could profit; generally not true in practice`]]
          ]
        }],
        ['p', `研究亦發現一些難以用風險解釋的「異象」（anomalies），例如動量效應（近期表現好的股票傾向繼續表現好）、價值效應（估值低的股票長期回報較高），以及業績公佈後股價繼續朝同一方向移動。不過，不少異象在公開後會減弱，或者在扣除交易成本後消失。`,
              `Research has also found anomalies that are hard to explain by risk, such as momentum (recent winners tend to keep winning), value (cheap shares earning more over time) and prices continuing to drift after earnings announcements. Many anomalies weaken once published or vanish after trading costs.`],
        ['h3', `行為偏差`, `Behavioural biases`],
        ['p', `行為金融學指出，投資者並不總是理性的，常見的偏差可能令價格偏離基本價值。經濟學家法馬（Eugene Fama）因有效市場的研究、席勒（Robert Shiller）因資產價格的實證研究，在 2013 年共同獲得諾貝爾經濟學獎；康納曼（Daniel Kahneman）則在 2002 年因結合心理學和經濟學的研究獲獎。`,
              `Behavioural finance shows that investors are not always rational, and common biases can push prices away from fundamental value. Eugene Fama, for work on efficient markets, and Robert Shiller, for empirical work on asset prices, shared the 2013 Nobel prize in economics; Daniel Kahneman won in 2002 for bringing psychology into economics.`],
        ['w', 'sort', {
          cats: [[`過度自信`, `Overconfidence`], [`損失厭惡`, `Loss aversion`], [`從眾`, `Herding`], [`錨定`, `Anchoring`]],
          items: [
            { t: [`投資者高估自己挑選股票的能力，頻繁交易`, `An investor overrates their stock-picking skill and trades too often`], c: 0, x: [`高估自己的能力和資料的準確性。`, `They overrate their ability and the accuracy of their information.`] },
            { t: [`死守虧損的股票，等「回本」才賣`, `Holding a losing share until it gets back to "break even"`], c: 1, x: [`虧損帶來的痛苦大於同等收益的快樂。`, `The pain of a loss outweighs the pleasure of an equal gain.`] },
            { t: [`看見身邊人都在買某種加密貨幣，於是跟着買`, `Buying a cryptocurrency because everyone around you is`], c: 2, x: [`跟隨群眾而非獨立判斷。`, `Following the crowd instead of judging independently.`] },
            { t: [`認定股價「應該」回到一年前的高位`, `Believing a share "should" return to last year's high`], c: 3, x: [`過度依賴某個參考數字。`, `Relying too much on a reference number.`] },
            { t: [`太快賣出賺錢的股票，卻長期持有虧錢的股票`, `Selling winners too soon while holding losers too long`], c: 1, x: [`這種處置效應與損失厭惡有關。`, `This disposition effect is linked to loss aversion.`] },
            { t: [`分析員只稍為調整去年的盈利預測，即使情況已大變`, `An analyst only nudges last year's forecast even though things have changed a lot`], c: 3, x: [`以舊數字為錨，調整不足。`, `The old number acts as an anchor and the adjustment is too small.`] }
          ]
        }],
        ['p', `即使價格出錯，套利者也未必能糾正：沽空有成本和限制、錯價可能維持很久，而且套利需要資金承受短期虧損，這稱為套利的限制（limits to arbitrage）。市場無效率為主動管理提供機會，但要在扣除成本和風險後仍然有利可圖並不容易。`,
              `Even when prices are wrong, arbitrageurs may not fix them: short selling has costs and limits, mispricing can last a long time, and arbitrage needs capital to ride out short-term losses — the limits to arbitrage. Inefficiencies create opportunities for active managers, but profiting after costs and risk is hard.`],
        ['key', `有效市場假說分為弱式、半強式和強式；異象和行為偏差顯示市場並非完全有效率；套利的限制令錯價可以持續；把無效率轉化為扣除成本後的利潤並不容易。`,
                `The EMH has weak, semi-strong and strong forms; anomalies and behavioural biases show markets are not perfectly efficient; limits to arbitrage let mispricing persist; turning inefficiencies into profits after costs is hard.`]
      ]
    }
  ],
  quiz: [
    [`以下哪一種風險不能透過分散投資消除？`, `Which risk cannot be diversified away?`,
      [[`系統性風險`, `Systematic risk`], [`公司的管理層風險`, `A company's management risk`], [`單一產品失敗的風險`, `The risk of one product failing`]], 0,
      `系統性風險影響整個市場。`, `Systematic risk affects the whole market.`],
    [`持有越來越多股票時，組合風險會怎樣？`, `As you hold more and more shares, portfolio risk…`,
      [[`持續下降，最終降至零`, `keeps falling until it reaches zero`], [`下降並趨近系統性風險的下限`, `falls towards a floor of systematic risk`], [`因為持股太多而上升`, `rises because there are too many holdings`]], 1,
      `可分散的風險逐漸消除，剩下系統性風險。`, `Diversifiable risk fades, leaving systematic risk.`],
    [`在容許範圍內暫時偏離目標比重，屬於？`, `Temporarily deviating from target weights within permitted ranges is…`,
      [[`策略性資產配置`, `strategic asset allocation`], [`被動管理`, `passive management`], [`戰術性資產配置`, `tactical asset allocation`]], 2,
      `戰術性配置根據短期看法偏離長期目標。`, `Tactical allocation departs from long-term targets on short-term views.`],
    [`目標 50/50，股票大升後變成 58/42，再平衡應該？`, `The target is 50/50; after a rally it is 58/42. Rebalancing means…`,
      [[`賣出股票，買入債券`, `selling shares and buying bonds`], [`買入更多股票，追隨升勢`, `buying more shares to ride the rally`], [`甚麼都不做，等待下次檢討`, `doing nothing until the next annual review`]], 0,
      `把比重調回目標，等於高沽低買。`, `Returning to target means selling high and buying low.`],
    [`為甚麼扣除成本後，主動投資者整體會跑輸市場？`, `Why must active investors as a group lag the market after costs?`,
      [[`因為主動經理大多不夠專業`, `Because most active managers lack real skill`], [`扣費前只得市場回報，扣費後必定跑輸`, `As a group they earn the market before costs, so less after`], [`因為法例限制主動經理的投資`, `Because regulations restrict what active managers can buy`]], 1,
      `主動管理整體上是零和遊戲，成本令總和變成負數。`, `Active management is zero-sum overall, and costs make it negative.`],
    [`股價已反映所有公開資料，屬於哪一種有效市場？`, `Prices reflecting all public information is which form of efficiency?`,
      [[`弱式`, `Weak`], [`強式`, `Strong`], [`半強式`, `Semi-strong`]], 2,
      `半強式有效市場反映所有公開資料。`, `Semi-strong efficiency covers all public information.`],
    [`死守虧損股票等回本，反映哪一種偏差？`, `Holding a losing share until it gets back to cost reflects…`,
      [[`損失厭惡`, `loss aversion`], [`過度自信`, `overconfidence`], [`從眾`, `herding`]], 0,
      `虧損的痛苦令人不願意實現損失。`, `The pain of losses makes people reluctant to realise them.`],
    [`以下哪一項是套利的限制？`, `Which is a limit to arbitrage?`,
      [[`錯價可以持續，套利者要承受短期虧損`, `Mispricing can last, so arbitrageurs must bear short-term losses`], [`所有投資者都完全理性，不會犯錯`, `All investors are fully rational and never make mistakes`], [`交易沒有成本，亦可以無限借貸`, `Trading is free and borrowing is unlimited`]], 0,
      `成本、沽空限制和資金壓力都會阻礙套利。`, `Costs, short-selling limits and funding pressure all hinder arbitrage.`]
  ],
  terms: [
    [`分散投資`, `Diversification`, `持有多項資產以減低非系統性風險。`, `Holding many assets to reduce unsystematic risk.`],
    [`資產配置`, `Asset allocation`, `決定組合中各資產類別的比重。`, `Setting the weights of asset classes in a portfolio.`],
    [`戰術性資產配置`, `Tactical asset allocation`, `根據短期看法暫時偏離目標比重。`, `Temporary departures from target weights on short-term views.`],
    [`再平衡`, `Rebalancing`, `把組合比重調回目標。`, `Bringing portfolio weights back to target.`],
    [`核心與衛星`, `Core–satellite`, `以指數基金為核心，配以少量主動策略的組合建構方法。`, `An index core combined with smaller active strategies.`],
    [`被動管理`, `Passive management`, `以複製基準為目標的投資管理。`, `Management that aims to replicate a benchmark.`],
    [`主動管理`, `Active management`, `嘗試跑贏基準的投資管理。`, `Management that tries to beat a benchmark.`],
    [`智能貝他`, `Smart beta`, `以規則系統地偏重某些因子的投資方法。`, `Rules-based investing that tilts towards chosen factors.`],
    [`有效市場假說`, `Efficient market hypothesis (EMH)`, `價格已反映所有可得資料的理論。`, `The theory that prices reflect all available information.`],
    [`異象`, `Anomaly`, `難以用風險解釋的回報規律。`, `A return pattern hard to explain by risk.`],
    [`動量效應`, `Momentum effect`, `近期表現好的資產傾向繼續表現好。`, `Recent winners tending to keep winning.`],
    [`行為金融學`, `Behavioural finance`, `研究心理因素怎樣影響投資決定和市場的學科。`, `The study of how psychology affects investment decisions and markets.`],
    [`損失厭惡`, `Loss aversion`, `虧損帶來的痛苦大於同等收益的快樂。`, `Losses hurting more than equal gains please.`],
    [`錨定`, `Anchoring`, `過度依賴某個參考數字作判斷。`, `Relying too much on a reference number.`],
    [`套利的限制`, `Limits to arbitrage`, `令套利者無法即時糾正錯價的因素。`, `Factors that stop arbitrageurs from correcting mispricing.`]
  ]
});
