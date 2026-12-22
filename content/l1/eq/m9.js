/* CFA Level I · Equities · LM9 — Industry and Competitive Analysis (original content) */
IF.addModule({
  id: 'eq9',
  intro: [
    `公司的前景很大程度取決於它所在的行業。本單元說明行業分析的步驟和行業分類的方法，介紹怎樣量度行業的規模、增長、盈利能力和市場佔有率的變化，最後以 Porter 的五力和 PESTLE 分析行業結構和外部影響。`,
    `A company's prospects depend heavily on its industry. This module sets out the steps of industry analysis and the ways industries are classified, shows how to measure an industry's size, growth, profitability and market share trends, and closes with Porter's five forces and PESTLE for analysing industry structure and outside influences.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`分析步驟和行業分類`, `The process and industry classification`],
      blocks: [
        ['ol', [`界定行業和市場：公司在哪個市場競爭？產品和地區的範圍有多大？`,
                `量度行業的規模和增長，並找出增長的驅動因素。`,
                `評估行業的盈利能力，以及利潤在不同參與者之間怎樣分配。`,
                `分析行業結構和競爭力量，例如五力分析。`,
                `評估外部影響，例如 PESTLE 分析，並判斷行業處於生命周期的哪個階段。`,
                `把結論轉化為公司預測的假設，例如增長率、利潤率和資本開支。`],
               [`Define the industry and market: where does the company compete, and how wide is the product and geographic scope?`,
                `Measure the industry's size and growth and find what drives it.`,
                `Assess industry profitability and how profit is shared among participants.`,
                `Analyse industry structure and competitive forces, for example with the five forces.`,
                `Assess outside influences, for example with PESTLE, and judge where the industry is in its life cycle.`,
                `Turn the conclusions into assumptions for company forecasts, such as growth, margins and capital spending.`]],
        ['h3', `行業分類`, `Industry classification`],
        ['tbl', {
          head: [[`方法`, `Approach`], [`例子`, `Examples`], [`特點`, `Features`]],
          rows: [
            [[`商業分類系統`, `Commercial classification systems`], [`全球行業分類標準（GICS，11 個行業）、行業分類基準（ICB）`, `Global Industry Classification Standard (GICS, 11 sectors), Industry Classification Benchmark (ICB)`], [`按公司的主要業務（通常以收入計）分類，指數和基金廣泛採用`, `Classify by principal business, usually by revenue; widely used by indexes and funds`]],
            [[`政府統計分類`, `Government statistical systems`], [`北美產業分類系統（NAICS）、聯合國的 ISIC、歐盟的 NACE`, `NAICS in North America, the UN's ISIC, the EU's NACE`], [`用於經濟統計，不按個別公司定期更新`, `Built for economic statistics, not updated company by company`]],
            [[`按經濟周期敏感度`, `By sensitivity to the business cycle`], [`周期性與防守性`, `Cyclical versus defensive`], [`周期性行業（例如汽車、建築材料）的盈利隨經濟大幅波動；防守性行業（例如食品、公用事業）較穩定`, `Cyclical industries such as autos and building materials swing with the economy; defensive ones such as food and utilities are steadier`]],
            [[`按統計上的相似度`, `By statistical similarity`], [`以股票回報的相關性分組`, `Grouping by correlation of returns`], [`結果可能隨時間改變，而且未必有經濟意義`, `Results can change over time and may lack economic meaning`]]
          ]
        }],
        ['p', `分類系統有局限：業務多元化的公司只按主要業務歸類；新興業務（例如平台公司）未必有合適的類別。分析員定義同業時，往往要在分類之外再按業務模式調整。`,
              `Classification systems have limits: diversified companies are filed under their main business only, and new kinds of business such as platforms may lack a good category. Analysts defining peers often adjust beyond the classification by business model.`],
        ['w', 'sort', {
          cats: [[`周期性`, `Cyclical`], [`防守性`, `Defensive`]],
          items: [
            { t: [`豪華汽車製造商`, `A luxury car maker`], c: 0, x: [`經濟轉差時，消費者會延遲購買。`, `Buyers delay purchases in downturns.`] },
            { t: [`電力公用事業`, `An electric utility`], c: 1, x: [`用電需求在經濟周期中相對穩定。`, `Power demand is fairly steady through the cycle.`] },
            { t: [`建築材料供應商`, `A building materials supplier`], c: 0, x: [`建築活動隨經濟和利率大幅波動。`, `Construction swings with the economy and rates.`] },
            { t: [`日用品和食品製造商`, `A household staples and food maker`], c: 1, x: [`無論經濟好壞都要購買。`, `People buy them in good times and bad.`] }
          ]
        }],
        ['key', `行業分析的步驟：界定市場、量度規模和增長、評估盈利能力、分析結構和競爭、評估外部影響，再轉化為公司預測。分類方法包括 GICS 和 ICB 等商業系統、NAICS 等統計系統、周期性與防守性，以及統計相似度。`,
                `Industry analysis: define the market, measure size and growth, assess profitability, analyse structure and competition, assess outside influences, then turn it into company forecasts. Classifications include commercial systems such as GICS and ICB, statistical systems such as NAICS, cyclical versus defensive, and statistical similarity.`]
      ]
    },
    {
      id: 'l2',
      title: [`規模、增長、盈利能力和市場佔有率`, `Size, growth, profitability and market share`],
      blocks: [
        ['p', `行業規模可以用收入、銷量或用戶數目量度。增長的驅動因素包括人口和收入的變化、技術、價格和監管。量度盈利能力時，除了看利潤率，更要看行業的投入資本回報率是否高於資本成本：長期賺取超額回報的行業，通常有進入門檻保護。`,
              `Industry size can be measured by revenue, units or users. Growth drivers include demographics and incomes, technology, prices and regulation. For profitability, look beyond margins to whether the industry's return on invested capital exceeds its cost of capital: industries that earn excess returns for long usually have barriers to entry.`],
        ['p', `市場集中度可以用最大幾間公司的合計市場佔有率（集中度比率，例如 CR4）或 Herfindahl–Hirschman 指數（HHI，各公司市場佔有率的平方和）量度。集中度高的行業通常競爭較溫和、價格較穩定。市場佔有率的變化同樣重要：佔有率持續上升的公司，可能有成本或產品上的優勢。`,
              `Concentration can be measured by the combined share of the largest firms (a concentration ratio such as CR4) or the Herfindahl–Hirschman index (HHI, the sum of squared market shares). Concentrated industries usually compete less fiercely with steadier prices. Changes in share matter too: a company steadily gaining share may have a cost or product advantage.`],
        ['w', 'hhi', { shares: [28, 22, 18, 12, 8, 7, 5], n: 4 }],
        ['tbl', {
          head: [[`生命周期階段`, `Life cycle stage`], [`特點`, `Features`]],
          rows: [
            [[`萌芽期`, `Embryonic`], [`增長慢、價格高、投資大、失敗風險高`, `Slow growth, high prices, heavy investment, high risk of failure`]],
            [[`增長期`, `Growth`], [`需求快速增長，價格開始下降，盈利改善，競爭仍然溫和`, `Demand grows fast, prices start falling, profits improve, competition is still mild`]],
            [[`洗牌期`, `Shakeout`], [`增長放緩，產能過剩，價格戰激烈，較弱的公司被淘汰`, `Growth slows, overcapacity builds, price wars break out and weaker firms exit`]],
            [[`成熟期`, `Mature`], [`增長緩慢，行業整合，公司以成本和品牌競爭，現金流穩定`, `Slow growth, consolidation, competition on cost and brand, steady cash flow`]],
            [[`衰退期`, `Decline`], [`需求下跌，產能過剩，價格受壓，公司退出或合併`, `Falling demand, overcapacity, price pressure, exits and mergers`]]
          ]
        }],
        ['key', `以收入、銷量或用戶量度行業規模；盈利能力要看投入資本回報率是否高於資本成本。集中度以 CR4 和 HHI 量度；市場佔有率的變化反映競爭優勢。生命周期分為萌芽、增長、洗牌、成熟和衰退。`,
                `Measure size by revenue, units or users; judge profitability by whether ROIC beats the cost of capital. Concentration is measured by CR4 and HHI, and share changes reveal competitive advantage. The life cycle runs embryonic, growth, shakeout, mature and decline.`]
      ]
    },
    {
      id: 'l3',
      title: [`五力和 PESTLE`, `The five forces and PESTLE`],
      blocks: [
        ['tbl', {
          head: [[`力量`, `Force`], [`力量較強的情況`, `Stronger when`]],
          rows: [
            [[`新進入者的威脅`, `Threat of new entrants`], [`規模經濟、資本要求、監管、品牌和網絡效應等進入門檻較低`, `Barriers such as scale economies, capital needs, regulation, brands and network effects are low`]],
            [[`替代品的威脅`, `Threat of substitutes`], [`替代品的性價比高，客戶轉用的成本低`, `Substitutes offer good value and switching is cheap`]],
            [[`買家的議價能力`, `Bargaining power of buyers`], [`買家集中、購買量大、產品標準化、轉換成本低`, `Buyers are concentrated, buy in bulk, face standard products and low switching costs`]],
            [[`供應商的議價能力`, `Bargaining power of suppliers`], [`供應商集中、投入是關鍵而難以替代`, `Suppliers are concentrated and the input is critical and hard to replace`]],
            [[`現有競爭者之間的競爭`, `Rivalry among competitors`], [`競爭者多而規模相若、增長慢、固定成本高、產品差異少、退出門檻高`, `Many similar-sized rivals, slow growth, high fixed costs, little differentiation, high exit barriers`]]
          ]
        }],
        ['p', `五力越強，行業的長期利潤越低。分析員可以用五力判斷公司的高利潤率能否持續：例如網絡效應強、轉換成本高的行業，新進入者難以分薄利潤；產品標準化而產能過剩的行業，利潤則容易被價格戰侵蝕。`,
              `The stronger the forces, the lower long-run industry profits. Analysts use the five forces to judge whether high margins can last: where network effects and switching costs are strong, newcomers struggle to take profit; where products are standard and capacity is excessive, price wars erode it.`],
        ['h3', `PESTLE：外部影響`, `PESTLE: outside influences`],
        ['tbl', {
          head: [[`因素`, `Factor`], [`例子`, `Examples`]],
          rows: [
            [[`政治`, `Political`], [`貿易政策、關稅、政府採購、補貼`, `Trade policy, tariffs, government purchasing, subsidies`]],
            [[`經濟`, `Economic`], [`經濟增長、利率、通脹、匯率`, `Growth, interest rates, inflation, exchange rates`]],
            [[`社會`, `Social`], [`人口老化、生活方式和消費習慣的改變`, `Ageing populations, changing lifestyles and habits`]],
            [[`技術`, `Technological`], [`新技術帶來新產品或取代舊產品，例如人工智能和電動車`, `New technology creating or replacing products, such as AI and electric vehicles`]],
            [[`法律`, `Legal`], [`競爭法、私隱法、產品安全和勞工法例`, `Competition, privacy, product safety and labour laws`]],
            [[`環境`, `Environmental`], [`碳排放規定、氣候變化的實體風險、資源短缺`, `Carbon rules, physical climate risk, resource scarcity`]]
          ]
        }],
        ['w', 'sort', {
          cats: [[`政治`, `Political`], [`社會`, `Social`], [`技術`, `Technological`], [`環境`, `Environmental`]],
          items: [
            { t: [`政府對進口鋼材加徵關稅`, `A government adds tariffs on imported steel`], c: 0, x: [`貿易政策屬政治因素。`, `Trade policy is political.`] },
            { t: [`人口老化令醫療保健需求上升`, `An ageing population lifts healthcare demand`], c: 1, x: [`人口結構屬社會因素。`, `Demographics are social.`] },
            { t: [`串流技術取代實體影碟`, `Streaming replaces physical discs`], c: 2, x: [`新技術取代舊產品。`, `New technology replaces an old product.`] },
            { t: [`更嚴格的碳排放規定提高水泥廠的成本`, `Stricter carbon rules raise cement makers' costs`], c: 3, x: [`碳排放屬環境因素。`, `Carbon rules are environmental.`] }
          ]
        }],
        ['key', `五力：新進入者、替代品、買家、供應商和現有競爭；五力越強，長期利潤越低。PESTLE 分析政治、經濟、社會、技術、法律和環境六類外部影響。`,
                `The five forces are new entrants, substitutes, buyers, suppliers and rivalry; stronger forces mean lower long-run profit. PESTLE covers political, economic, social, technological, legal and environmental influences.`]
      ]
    }
  ],
  quiz: [
    [`GICS 等商業分類系統主要按甚麼把公司分類？`, `How do commercial systems such as GICS mainly classify companies?`,
      [[`按主要業務，通常以收入計`, `By principal business, usually by revenue`], [`按股票回報的相關性`, `By correlation of share returns`], [`按公司的市值`, `By market capitalisation`]], 0,
      `GICS 把公司分為 11 個行業。`, `GICS sorts companies into 11 sectors.`],
    [`以下哪一個是周期性行業？`, `Which of these is a cyclical industry?`,
      [[`食品製造`, `Food manufacturing`], [`電力公用事業`, `Electric utilities`], [`汽車製造`, `Auto manufacturing`]], 2,
      `汽車需求隨經濟大幅波動。`, `Car demand swings with the economy.`],
    [`判斷行業的盈利能力是否優秀，最重要看甚麼？`, `What matters most in judging whether an industry is truly profitable?`,
      [[`行業收入的總規模有多大`, `How large total industry revenue is`], [`資本回報是否高於資本成本`, `Whether ROIC beats the cost of capital`], [`行業內有多少間公司`, `How many firms the industry contains`]], 1,
      `長期超額回報通常有進入門檻保護。`, `Lasting excess returns are usually protected by entry barriers.`],
    [`五間公司的市場佔有率各為 20%。HHI 是多少？`, `Five firms each hold a 20% share. What is the HHI?`,
      [[`100`, `100`], [`2,000`, `2,000`], [`10,000`, `10,000`]], 1,
      `5 × 20² = 2,000。`, `5 × 20² = 2,000.`],
    [`增長放緩、產能過剩、價格戰激烈，較弱的公司被淘汰，屬於生命周期的哪個階段？`, `Slowing growth, overcapacity, price wars and weak firms exiting describe which stage?`,
      [[`洗牌期`, `Shakeout`], [`萌芽期`, `Embryonic`], [`增長期`, `Growth`]], 0,
      `之後行業會進入成熟期。`, `Maturity follows.`],
    [`以下哪一項會令買家的議價能力較強？`, `Which makes buyers' bargaining power stronger?`,
      [[`產品高度差異化，難以比較`, `Highly differentiated, unique products`], [`買家分散而且數目眾多`, `Many small, widely scattered buyers`], [`買家集中、轉換成本低`, `Few big buyers who can switch cheaply`]], 2,
      `集中的買家可以壓價。`, `Concentrated buyers can push prices down.`],
    [`網絡效應和高轉換成本主要削弱哪一種力量？`, `Network effects and high switching costs mainly weaken which force?`,
      [[`新進入者的威脅`, `The threat of new entrants`], [`供應商的議價能力`, `Supplier power`], [`現有競爭者之間的競爭`, `Rivalry among rivals`]], 0,
      `新公司難以吸引已有的用戶轉用。`, `Newcomers struggle to win users away.`],
    [`人口老化令醫療需求上升，屬於 PESTLE 的哪一類？`, `An ageing population raising healthcare demand is which PESTLE factor?`,
      [[`政治`, `Political`], [`社會`, `Social`], [`法律`, `Legal`]], 1,
      `人口結構屬社會因素。`, `Demographics are social.`]
  ],
  terms: [
    [`行業分析`, `Industry analysis`, `分析行業規模、增長、結構和競爭的過程。`, `Analysing an industry's size, growth, structure and competition.`],
    [`全球行業分類標準`, `Global Industry Classification Standard (GICS)`, `把公司分為 11 個行業的商業分類系統。`, `A commercial system sorting companies into 11 sectors.`],
    [`周期性行業`, `Cyclical industry`, `盈利隨經濟周期大幅波動的行業。`, `An industry whose profits swing with the business cycle.`],
    [`防守性行業`, `Defensive industry`, `盈利在經濟周期中相對穩定的行業。`, `An industry with fairly steady profits through the cycle.`],
    [`集中度比率`, `Concentration ratio`, `最大幾間公司的合計市場佔有率。`, `The combined share of the largest firms.`],
    [`Herfindahl–Hirschman 指數`, `Herfindahl–Hirschman index (HHI)`, `各公司市場佔有率的平方和。`, `The sum of squared market shares.`],
    [`行業生命周期`, `Industry life cycle`, `萌芽、增長、洗牌、成熟和衰退五個階段。`, `The embryonic, growth, shakeout, mature and decline stages.`],
    [`洗牌期`, `Shakeout stage`, `增長放緩、價格戰激烈、弱者被淘汰的階段。`, `The stage of slowing growth, price wars and exits.`],
    [`五力分析`, `Five forces analysis`, `以五種競爭力量分析行業結構的框架。`, `A framework analysing industry structure through five forces.`],
    [`進入門檻`, `Barriers to entry`, `令新公司難以進入行業的因素。`, `Factors that make it hard for new firms to enter.`],
    [`轉換成本`, `Switching costs`, `客戶轉用其他產品要付出的代價。`, `What customers lose by switching to another product.`],
    [`PESTLE 分析`, `PESTLE analysis`, `分析政治、經濟、社會、技術、法律和環境影響的框架。`, `A framework for political, economic, social, technological, legal and environmental influences.`]
  ]
});
