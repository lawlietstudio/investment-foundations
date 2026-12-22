/* CFA Level I · Economics · LM4 — Monetary Policy (original content) */
IF.addModule({
  id: 'ec4',
  intro: [
    `貨幣政策由中央銀行執行，透過利率和貨幣供應影響經濟。本單元介紹中央銀行的角色和目標、貨幣政策的工具和傳導機制、有效中央銀行的特質和不同的政策框架、貨幣政策的限制，以及貨幣政策和財政政策怎樣互相影響。`,
    `Monetary policy is run by the central bank and works through interest rates and the supply of money. This module covers the central bank's roles and objectives, the tools of monetary policy and how they pass through to the economy, what makes a central bank effective and the different policy frameworks, the limits of monetary policy, and how monetary and fiscal policy interact.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`中央銀行的角色與目標`, `What central banks do and aim for`],
      blocks: [
        ['ul', [`<b>貨幣的唯一發行者</b>：發行鈔票，並為銀行體系提供結算用的儲備。`,
                `<b>政府的銀行和銀行的銀行</b>：為政府和商業銀行開立帳戶、處理結算。`,
                `<b>最後貸款人</b>（lender of last resort）：危機時向有償債能力但缺乏流動資金的銀行提供緊急資金，防止擠提蔓延。`,
                `<b>監管支付系統</b>，部分國家的中央銀行亦負責監管銀行。`,
                `<b>管理外匯和黃金儲備</b>。`,
                `<b>執行貨幣政策</b>。`],
              [`<b>Sole issuer of the currency</b>: it issues notes and supplies the reserves banks use to settle.`,
               `<b>Banker to the government and to banks</b>: it holds their accounts and handles settlement.`,
               `<b>Lender of last resort</b>: in a crisis it lends to solvent banks short of liquid funds, stopping runs from spreading.`,
               `<b>Overseer of payment systems</b>, and in some countries the supervisor of banks too.`,
               `<b>Manager of foreign currency and gold reserves</b>.`,
               `<b>Conductor of monetary policy</b>.`]],
        ['p', `大部分中央銀行的首要目標是價格穩定（price stability），通常以通脹目標表示，例如每年 2%。部分中央銀行有雙重任務，例如美國聯儲局要同時追求最高就業和穩定物價；亦有中央銀行以匯率穩定為目標，並越來越重視金融穩定。`,
              `For most central banks the first objective is price stability, usually expressed as an inflation target such as 2% a year. Some have dual mandates, such as the US Federal Reserve's maximum employment and stable prices; others aim for exchange rate stability, and financial stability carries growing weight everywhere.`],
        ['p', `為甚麼追求低而穩定的通脹？高通脹會增加改價成本，令人減少持有現金；未預期的通脹會把財富由債權人轉移給債務人；通脹波動令企業難以規劃投資。通縮同樣有害：物價預期下跌時，消費者延遲購買，債務的實質負擔加重。`,
              `Why aim for low, stable inflation? High inflation raises the cost of changing prices and makes people hold less cash; unexpected inflation shifts wealth from lenders to borrowers; and volatile inflation makes investment hard to plan. Deflation is harmful too: when prices are expected to fall, consumers delay purchases and the real burden of debt grows.`],
        ['ca', `加拿大銀行的通脹目標是 2%，即 1% 至 3% 控制範圍的中點，由央行與聯邦政府協議，每五年檢討一次。央行在運作上獨立，以隔夜利率目標（target for the overnight rate）作為政策利率，每年在八個預定日子公佈利率決定。`,
               `The Bank of Canada targets 2% inflation, the midpoint of a 1% to 3% control range, agreed with the federal government and reviewed every five years. The Bank is operationally independent, uses the target for the overnight rate as its policy rate, and announces rate decisions on eight scheduled dates a year.`],
        ['key', `中央銀行發行貨幣、充當最後貸款人和執行貨幣政策；首要目標通常是以通脹目標表示的價格穩定。`,
                `Central banks issue money, act as lender of last resort and conduct monetary policy; their first aim is usually price stability, expressed as an inflation target.`]
      ]
    },
    {
      id: 'l2',
      title: [`貨幣政策工具與傳導機制`, `Policy tools and the transmission mechanism`],
      blocks: [
        ['tbl', {
          head: [[`工具`, `Tool`], [`做法`, `How it works`]],
          rows: [
            [[`政策利率`, `Policy rate`], [`中央銀行向銀行借出短期資金的利率，或銀行同業隔夜拆借利率的目標`, `The rate at which the central bank lends short-term to banks, or its target for the overnight interbank rate`]],
            [[`公開市場操作`, `Open market operations`], [`買入政府債券（或以回購協議借出資金）增加銀行儲備、壓低利率；賣出則相反`, `Buying government bonds (or lending through repos) adds bank reserves and pushes rates down; selling does the reverse`]],
            [[`存款準備金要求`, `Reserve requirements`], [`規定銀行持有的最低儲備比例；提高比例會減少可貸資金`, `A minimum share of deposits banks must hold as reserves; raising it leaves less to lend`]],
            [[`量化寬鬆和緊縮`, `Quantitative easing and tightening`], [`利率接近零時大規模購買長期債券，壓低長期利率；縮表則相反`, `Large-scale purchases of long-term bonds when rates are near zero, pushing long rates down; shrinking the balance sheet does the reverse`]],
            [[`前瞻指引`, `Forward guidance`], [`公開說明政策的未來路向，影響市場對利率的預期`, `Saying publicly where policy is likely to go, shaping market expectations of rates`]]
          ]
        }],
        ['p', `貨幣政策的傳導機制（transmission mechanism）經幾條渠道影響經濟。下圖由左至右：政策利率改變後，經市場利率、資產價格、預期和匯率，影響本地需求和外部需求，最後影響通脹。點擊每一項看說明。`,
              `Monetary policy reaches the economy through several channels, the transmission mechanism. Read the map from left to right: a change in the policy rate works through market rates, asset prices, expectations and the exchange rate to domestic and external demand, and finally inflation. Click an item for details.`],
        ['w', 'map', {
          views: [{
            label: [`加息的傳導`, `How a rate rise passes through`],
            note: [`以加息為例；減息的方向相反。各渠道的強弱和時差在不同經濟體並不相同。`, `Shown for a rate rise; a cut works the other way. The strength and timing of each channel differ between economies.`],
            cols: [
              { title: [`政策`, `Policy`], items: [
                { id: 'pr', label: [`政策利率上升`, `Policy rate rises`], d: [`中央銀行提高隔夜利率目標，銀行同業的借貸成本隨即上升。`, `The central bank raises its overnight rate target and banks' cost of borrowing from one another rises at once.`] }
              ] },
              { title: [`渠道`, `Channels`], items: [
                { id: 'mr', label: [`市場利率`, `Market interest rates`], d: [`按揭、商業貸款和債券孳息上升，借貸成本增加，儲蓄的回報提高。`, `Mortgage, business loan and bond yields rise: borrowing costs more and saving pays more.`] },
                { id: 'ap', label: [`資產價格`, `Asset prices`], d: [`較高的貼現率壓低股票、債券和物業的價格，家庭財富減少。`, `A higher discount rate lowers share, bond and property prices, reducing household wealth.`] },
                { id: 'ex', label: [`預期和信心`, `Expectations and confidence`], d: [`可信的加息令企業和工人預期通脹回落，影響定價和工資要求。`, `A credible rise makes firms and workers expect lower inflation, shaping prices and wage demands.`] },
                { id: 'fx', label: [`匯率`, `Exchange rate`], d: [`較高的利率吸引資金流入，本幣升值，出口變貴、進口變便宜。`, `Higher rates draw capital in, the currency appreciates, exports get dearer and imports cheaper.`] }
              ] },
              { title: [`需求`, `Demand`], items: [
                { id: 'dd', label: [`本地需求下降`, `Domestic demand falls`], d: [`消費和企業投資減少，特別是房屋和耐用品。`, `Consumer spending and business investment drop, housing and durables most of all.`] },
                { id: 'nx', label: [`外部需求下降`, `External demand falls`], d: [`本幣升值令淨出口減少。`, `The stronger currency reduces net exports.`] }
              ] },
              { title: [`結果`, `Outcome`], items: [
                { id: 'in', label: [`通脹回落`, `Inflation eases`], d: [`需求相對供應減少，本地通脹壓力下降；進口價格下跌亦直接壓低通脹。效果通常要一至兩年才完全反映。`, `Demand falls relative to supply, easing domestic price pressure, and cheaper imports lower inflation directly. The full effect usually takes one to two years.`] }
              ] }
            ]
          }]
        }],
        ['p', `中性利率（neutral rate）是既不刺激、也不抑制經濟的政策利率，大致等於實質趨勢增長率（或中性實質利率）加上通脹目標。政策利率高於中性利率屬緊縮性，低於則屬擴張性。`,
              `The neutral rate is the policy rate that neither stimulates nor restrains the economy, roughly the real trend growth rate (or neutral real rate) plus the inflation target. A policy rate above neutral is contractionary; below it, expansionary.`],
        ['ex', `例子：判斷政策取向`, `Example: judging the policy stance`,
              `實質趨勢增長估計 1.5%，通脹目標 2%，中性利率約 3.5%。如果政策利率是 5%，政策屬緊縮性，目的是令需求放慢、通脹回落；如果政策利率是 2.5%，就屬擴張性。`,
              `Real trend growth is estimated at 1.5% and the inflation target is 2%, so the neutral rate is about 3.5%. A policy rate of 5% is contractionary, aiming to slow demand and bring inflation down; a rate of 2.5% is expansionary.`],
        ['key', `政策利率改變後，經市場利率、資產價格、預期和匯率影響需求和通脹；政策利率高於中性利率屬緊縮，低於屬擴張。`,
                `A policy rate change works through market rates, asset prices, expectations and the exchange rate to demand and inflation; a rate above neutral is contractionary and below it expansionary.`]
      ]
    },
    {
      id: 'l3',
      title: [`有效的中央銀行、政策框架與限制`, `Effective central banks, frameworks and limits`],
      blocks: [
        ['ul', [`<b>獨立性</b>：不受政治壓力影響決定利率。運作獨立是可以自行選擇工具達成目標；目標獨立則是可以自行定下目標。`,
                `<b>公信力</b>：市場相信中央銀行會達成目標，預期就會配合，政策更有效。`,
                `<b>透明度</b>：定期公佈決定的理由、經濟預測和會議紀要，減少意外。`],
              [`<b>Independence</b>: setting rates free of political pressure. Operational independence means choosing the tools to reach a target; target independence means also setting the target.`,
               `<b>Credibility</b>: when markets believe the bank will hit its target, expectations line up and policy works better.`,
               `<b>Transparency</b>: regularly publishing the reasons for decisions, forecasts and minutes, so there are fewer surprises.`]],
        ['tbl', {
          head: [[`框架`, `Framework`], [`做法`, `How it works`], [`優點和缺點`, `Strengths and weaknesses`]],
          rows: [
            [[`通脹目標`, `Inflation targeting`], [`公佈明確的通脹目標，按通脹預測調整政策利率`, `Publish an explicit inflation target and set the policy rate by the inflation forecast`], [`錨定通脹預期；但供應衝擊時要在通脹和增長之間取捨`, `Anchors inflation expectations, but supply shocks force a trade-off between inflation and growth`]],
            [[`利率目標`, `Interest rate targeting`], [`把一個短期市場利率維持在目標水平，以此作為操作指標`, `Keep a short-term market rate at a target, using it as the operating guide`], [`容易執行和理解；但利率本身不是最終目標，需要配合通脹或增長的判斷`, `Easy to run and understand, but a rate is not the end goal and needs a view on inflation or growth`]],
            [[`匯率目標`, `Exchange rate targeting`], [`把本幣與另一種貨幣掛鈎，借用該國的貨幣政策紀律`, `Peg the currency to another, borrowing that country's monetary discipline`], [`適合小型開放經濟；但放棄獨立的貨幣政策，並可能受投機衝擊`, `Suits small open economies, but gives up independent monetary policy and invites speculative attack`]]
          ]
        }],
        ['ex', `例子：香港的聯繫匯率制度`, `Example: Hong Kong's linked exchange rate`,
              `香港自 1983 年起實行聯繫匯率制度，以貨幣發行局方式運作，港元兌美元在 7.75 至 7.85 的範圍內波動。為維持掛鈎，香港的利率大致跟隨美國：美國加息時，即使本地經濟疲弱，港元利率也要隨之上升。`,
              `Since 1983 Hong Kong has run a linked exchange rate system through a currency board, keeping the Hong Kong dollar between 7.75 and 7.85 to the US dollar. To hold the link, local rates broadly follow US rates: when the US raises rates, Hong Kong rates must rise too, even if the local economy is weak.`],
        ['h3', `貨幣政策的限制`, `The limits of monetary policy`],
        ['ul', [`<b>傳導失靈</b>：危機中銀行不願放貸、家庭和企業不願借錢，減息的作用有限。`,
                `<b>流動性陷阱與零利率下限</b>：利率接近零時，人們寧願持有現金，難以再減息刺激；這時要靠量化寬鬆和前瞻指引。`,
                `<b>通縮陷阱</b>：物價下跌令實質利率上升，加重債務負擔，形成惡性循環。`,
                `<b>長期利率未必跟隨</b>：債券投資者擔心通脹或政府債務時，長期孳息可能不跌反升。`,
                `<b>時差長而多變，供應衝擊難以應付</b>：加息不能增加石油供應，只能以壓低需求換取通脹回落。`],
              [`<b>Broken transmission</b>: in a crisis banks will not lend and households and firms will not borrow, so cuts do little.`,
               `<b>Liquidity trap and the zero lower bound</b>: near zero rates people prefer to hold cash and further cuts are hard, leaving quantitative easing and forward guidance.`,
               `<b>Deflation trap</b>: falling prices raise real rates and the real burden of debt, a vicious circle.`,
               `<b>Long rates may not follow</b>: if bond investors worry about inflation or government debt, long yields may rise rather than fall.`,
               `<b>Long, variable lags and supply shocks</b>: a rate rise cannot add oil supply; it can only cut demand to bring inflation down.`]],
        ['key', `有效的中央銀行要獨立、可信和透明；通脹目標錨定預期，匯率目標則以放棄貨幣政策獨立性為代價；零利率下限、傳導失靈和供應衝擊都會限制貨幣政策。`,
                `An effective central bank is independent, credible and transparent; inflation targeting anchors expectations, while exchange rate targeting costs independent monetary policy; the zero lower bound, broken transmission and supply shocks all limit what monetary policy can do.`]
      ]
    },
    {
      id: 'l4',
      title: [`貨幣政策與財政政策的互動`, `How monetary and fiscal policy interact`],
      blocks: [
        ['p', `兩種政策同時影響總需求，但影響利率和經濟結構的方式不同。政策組合（policy mix）的結果大致如下：`,
              `Both policies act on aggregate demand, but they affect interest rates and the shape of the economy differently. The policy mix works out roughly like this:`],
        ['tbl', {
          head: [[`財政政策`, `Fiscal policy`], [`貨幣政策`, `Monetary policy`], [`利率`, `Interest rates`], [`總需求和經濟結構`, `Demand and the shape of the economy`]],
          rows: [
            [[`寬鬆`, `Easy`], [`緊縮`, `Tight`], [`較高`, `Higher`], [`公共部門佔 GDP 的比重上升，私人投資受壓`, `The public sector's share of GDP rises and private investment is squeezed`]],
            [[`緊縮`, `Tight`], [`寬鬆`, `Easy`], [`較低`, `Lower`], [`私人部門的比重上升，投資增加`, `The private sector's share rises and investment grows`]],
            [[`寬鬆`, `Easy`], [`寬鬆`, `Easy`], [`偏低`, `Low`], [`總需求大幅上升，公共和私人部門都擴張，通脹風險較高`, `Demand rises strongly, both sectors expand, and the inflation risk is higher`]],
            [[`緊縮`, `Tight`], [`緊縮`, `Tight`], [`偏高`, `High`], [`總需求下降，公共和私人部門都收縮`, `Demand falls and both sectors shrink`]]
          ]
        }],
        ['p', `互動還受幾個因素影響。財政主導（fiscal dominance）是指政府債務過高，迫使中央銀行維持低利率，甚至以印錢支付赤字，損害中央銀行的公信力和通脹目標。量化寬鬆時中央銀行大量購買政府債券，令兩種政策的界線變得模糊。危機時兩者往往同時放寬，但退出的時機和次序需要協調。`,
              `Several factors shape the interaction. Fiscal dominance is when government debt is so high that it pushes the central bank to keep rates low or even print money to fund deficits, eroding its credibility and inflation target. Quantitative easing, with the central bank buying large amounts of government bonds, blurs the line between the two. In a crisis both often loosen together, but the timing and order of the exit need coordination.`],
        ['ex', `例子：疫情期間的政策組合`, `Example: the policy mix in the pandemic`,
              `2020 年，很多國家同時推出大規模財政支援（例如工資補貼和直接援助）和減息加量化寬鬆。兩種寬鬆政策一起，令經濟較快復甦；但加上供應受阻，2021 至 2022 年通脹急升，中央銀行之後要大幅加息。`,
              `In 2020 many countries combined large fiscal support, such as wage subsidies and direct payments, with rate cuts and quantitative easing. Both loosening together brought a faster recovery, but together with supply disruptions inflation surged in 2021 and 2022, and central banks then had to raise rates sharply.`],
        ['key', `寬鬆財政配合緊縮貨幣會推高利率、擴大公共部門；緊縮財政配合寬鬆貨幣會壓低利率、擴大私人部門；財政主導會損害中央銀行的獨立性。`,
                `Easy fiscal with tight money lifts rates and enlarges the public sector; tight fiscal with easy money lowers rates and enlarges the private sector; fiscal dominance undermines central bank independence.`]
      ]
    }
  ],
  quiz: [
    [`中央銀行作為「最後貸款人」是甚麼意思？`, `What does it mean for a central bank to be the lender of last resort?`,
      [[`危機時借錢給缺乏資金的健全銀行`, `In a crisis it lends to solvent banks short of liquid funds`], [`政府保證所有銀行存款的安全`, `The government guarantees every bank deposit`], [`商業銀行在政府缺錢時借錢給政府`, `Commercial banks lend to a government short of money`]], 0,
      `這樣可以防止擠提在銀行體系蔓延。`, `It stops runs from spreading through the banking system.`],
    [`大部分中央銀行的首要目標是甚麼？`, `What is most central banks' first objective?`,
      [[`盡量增加出口`, `Maximising exports`], [`價格穩定`, `Price stability`], [`政府收支平衡`, `A balanced government budget`]], 1,
      `價格穩定通常以通脹目標表示。`, `Usually expressed as an inflation target.`],
    [`實質趨勢增長 1.5%，通脹目標 2%，政策利率 2.5%。政策取向是甚麼？`, `Real trend growth is 1.5%, the inflation target 2% and the policy rate 2.5%. What is the stance?`,
      [[`緊縮性`, `Contractionary`], [`中性`, `Neutral`], [`擴張性`, `Expansionary`]], 2,
      `中性利率約 3.5%，政策利率低於中性，屬擴張性。`, `Neutral is about 3.5%; a lower policy rate is expansionary.`],
    [`中央銀行加息，本國貨幣通常會怎樣？`, `When the central bank raises rates, the domestic currency usually…`,
      [[`升值`, `appreciates`], [`貶值`, `depreciates`], [`沒有變化`, `stays unchanged`]], 0,
      `較高的利率吸引資金流入。`, `Higher rates attract capital inflows.`],
    [`中央銀行在公開市場買入政府債券，會有甚麼效果？`, `What happens when the central bank buys government bonds in the open market?`,
      [[`抽走銀行儲備，推高利率`, `It drains reserves and lifts rates`], [`增加銀行儲備，壓低利率`, `It adds reserves and lowers rates`], [`對銀行儲備沒有影響`, `It leaves bank reserves unchanged`]], 1,
      `中央銀行以新的儲備支付債券，銀行體系的資金增加。`, `It pays with new reserves, adding funds to the banking system.`],
    [`以下哪一組是有效中央銀行的特質？`, `Which set of traits marks an effective central bank?`,
      [[`獨立、可信和透明`, `Independent, credible and transparent`], [`經常令市場意外`, `Often surprising the markets`], [`由財政部直接決定利率`, `Rates set directly by the finance ministry`]], 0,
      `這些特質令市場預期配合政策，提高政策的效果。`, `They line expectations up with policy, making it work better.`],
    [`以匯率為目標（掛鈎）的主要代價是甚麼？`, `What is the main cost of targeting the exchange rate (a peg)?`,
      [[`不能進行國際貿易`, `It rules out international trade`], [`放棄獨立的貨幣政策`, `It gives up independent monetary policy`], [`一定會出現通縮`, `It always causes deflation`]], 1,
      `利率要跟隨掛鈎貨幣的國家，不能按本地情況調整。`, `Rates must follow the anchor country instead of local conditions.`],
    [`寬鬆的財政政策配合緊縮的貨幣政策，通常會怎樣？`, `What usually follows from easy fiscal policy combined with tight monetary policy?`,
      [[`利率較高，公共部門比重上升`, `Higher rates and a larger public sector share`], [`利率較低，私人部門比重上升`, `Lower rates and a larger private sector share`], [`需求和利率都下降`, `Both demand and rates fall`]], 0,
      `政府借貸增加而貨幣收緊，利率上升並排擠私人投資。`, `More government borrowing with tight money lifts rates and crowds out private investment.`]
  ],
  terms: [
    [`最後貸款人`, `Lender of last resort`, `危機時向缺乏流動資金的銀行提供緊急資金的機構。`, `The institution that lends to banks short of liquid funds in a crisis.`],
    [`價格穩定`, `Price stability`, `低而穩定的通脹，通常是中央銀行的首要目標。`, `Low, stable inflation, usually a central bank's first objective.`],
    [`通脹目標制`, `Inflation targeting`, `公佈明確通脹目標並按預測調整利率的貨幣政策框架。`, `A framework that publishes an explicit inflation target and sets rates by the forecast.`],
    [`政策利率`, `Policy rate`, `中央銀行用來執行貨幣政策的短期利率。`, `The short-term rate a central bank uses to conduct monetary policy.`],
    [`隔夜利率目標`, `Target for the overnight rate`, `加拿大銀行的政策利率，即銀行同業隔夜借貸利率的目標。`, `The Bank of Canada's policy rate: its target for overnight interbank lending.`],
    [`公開市場操作`, `Open market operations`, `中央銀行在市場買賣政府債券以調節銀行儲備。`, `Central bank purchases and sales of government bonds to adjust bank reserves.`],
    [`存款準備金要求`, `Reserve requirement`, `銀行必須持有的最低儲備比例。`, `The minimum share of deposits banks must hold as reserves.`],
    [`量化寬鬆`, `Quantitative easing`, `中央銀行大規模購買長期資產以壓低長期利率。`, `Large-scale central bank purchases of long-term assets to push long rates down.`],
    [`前瞻指引`, `Forward guidance`, `中央銀行公開說明政策的未來路向。`, `A central bank saying publicly where policy is likely to go.`],
    [`傳導機制`, `Transmission mechanism`, `政策利率變動影響經濟和通脹的各條渠道。`, `The channels through which a policy rate change affects the economy and inflation.`],
    [`中性利率`, `Neutral rate`, `既不刺激也不抑制經濟的政策利率。`, `The policy rate that neither stimulates nor restrains the economy.`],
    [`央行獨立性`, `Central bank independence`, `中央銀行不受政治壓力決定政策的能力。`, `A central bank's freedom to set policy without political pressure.`],
    [`流動性陷阱`, `Liquidity trap`, `利率極低時人們寧願持有現金，減息失去作用的情況。`, `When rates are so low that people prefer cash and further cuts stop working.`],
    [`財政主導`, `Fiscal dominance`, `政府債務過高，迫使中央銀行遷就財政需要。`, `Government debt so high that the central bank is pushed to accommodate fiscal needs.`],
    [`政策組合`, `Policy mix`, `財政政策和貨幣政策的配搭。`, `The combination of fiscal and monetary policy.`]
  ]
});
