/* CFA Level I · Economics · LM5 — Introduction to Geopolitics (original content) */
IF.addModule({
  id: 'ec5',
  intro: [
    `地緣政治研究地理、政治和實力怎樣塑造國家之間的關係，以及這些關係怎樣影響經濟和市場。本單元由合作與競爭的角度出發，討論全球化和世界銀行、國際貨幣基金組織、世界貿易組織的角色，介紹各國使用的地緣政治工具，最後說明地緣政治風險的種類和對投資的影響。`,
    `Geopolitics studies how geography, politics and power shape relations between countries, and how those relations affect economies and markets. This module looks at cooperation and competition, discusses globalisation and the roles of the World Bank, the IMF and the WTO, introduces the tools countries use, and explains the kinds of geopolitical risk and how they affect investments.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`合作與競爭`, `Cooperation and competition`],
      blocks: [
        ['p', `地緣政治的參與者分為國家行為者（state actors），例如各國政府和由國家組成的國際組織；以及非國家行為者（non-state actors），例如跨國企業、非政府組織和有影響力的個人。各國按國家利益行事：安全、經濟繁榮，以及推廣自己的價值觀。`,
              `Geopolitical actors are either state actors, such as national governments and international bodies made up of states, or non-state actors, such as multinational companies, non-governmental organisations and influential individuals. Countries act on their national interests: security, prosperity and the spread of their values.`],
        ['p', `國家之間的關係可以看作一條光譜，一端是合作（cooperation），另一端是競爭甚至衝突。合作的動機包括取得資源和市場、制定共同標準（例如航運、電訊和金融監管的規則），以及處理跨境問題如氣候變化和疫症；競爭的動機則包括爭奪稀缺資源、安全上的猜疑、意識形態分歧和國內政治。`,
              `Relations between countries can be seen as a spectrum running from cooperation to competition and even conflict. Motives to cooperate include access to resources and markets, shared standards (rules for shipping, telecoms and financial regulation, for example) and cross-border problems such as climate change and pandemics. Motives to compete include scarce resources, mutual security fears, ideological differences and domestic politics.`],
        ['tbl', {
          head: [[`影響因素`, `Factor`], [`怎樣影響合作意願`, `How it shapes the willingness to cooperate`]],
          rows: [
            [[`地理和天然資源`, `Geography and natural resources`], [`資源不足或依賴航道的國家較需要合作；資源豐富的國家議價能力較強`, `Countries short of resources or reliant on sea lanes need cooperation more; resource-rich ones bargain from strength`]],
            [[`政治制度`, `Political system`], [`政策是否穩定、能否兌現承諾，影響其他國家是否信任它`, `Whether policy is stable and commitments are kept affects whether others trust it`]],
            [[`國內政治`, `Domestic politics`], [`選舉和民意可能令政府轉向保護主義或強硬立場`, `Elections and public opinion can push a government towards protectionism or a harder line`]],
            [[`文化和歷史聯繫`, `Cultural and historical ties`], [`語言、移民和歷史關係令合作較容易`, `Shared language, migration and history make cooperation easier`]],
            [[`實力`, `Power`], [`硬實力（軍事和經濟）和軟實力（文化和價值觀的吸引力）決定一國能否按自己的意願影響他國`, `Hard power (military and economic) and soft power (the appeal of culture and values) decide how far a country can sway others`]]
          ]
        }],
        ['key', `國家和非國家行為者按利益在合作與競爭之間取捨；地理、資源、政治制度、國內政治、歷史聯繫和實力都影響這個取捨。`,
                `State and non-state actors weigh cooperation against competition according to their interests; geography, resources, political systems, domestic politics, historical ties and power all shape the choice.`]
      ]
    },
    {
      id: 'l2',
      title: [`全球化與國際機構`, `Globalisation and international institutions`],
      blocks: [
        ['p', `全球化（globalization）是貨物、服務、資本、人和資訊跨境流動不斷增加的過程，背後是運輸和通訊成本下降、貿易自由化和科技進步。它令各國可以按比較優勢分工、擴大市場、取得資金和技術；但好處分配不均，部分行業的工人失業，供應鏈過度依賴外國，亦令國家較難獨立制定政策。近年不少國家轉向把生產遷回本國或移到友好國家。`,
              `Globalisation is the growing cross-border flow of goods, services, capital, people and information, driven by cheaper transport and communication, trade liberalisation and technology. It lets countries specialise by comparative advantage, reach larger markets and gain capital and technology, but the gains are unevenly shared, some workers lose jobs, supply chains become dependent on foreign sources and policy independence shrinks. In recent years many countries have moved production home or to friendly countries.`],
        ['p', `把「是否合作」和「傾向全球化還是國家主義」兩個問題放在一起，可以把各國的取向大致分為四類：`,
              `Putting two questions together, whether a country cooperates and whether it leans towards globalisation or nationalism, sorts countries' stances roughly into four kinds:`],
        ['tbl', {
          head: [[``, ``], [`傾向全球化`, `Leaning to globalisation`], [`傾向國家主義`, `Leaning to nationalism`]],
          rows: [
            [[`合作`, `Cooperative`], [`<b>多邊主義</b>：多國透過共同規則和國際機構協調`, `<b>Multilateralism</b>: many countries coordinating through shared rules and institutions`], [`<b>雙邊或區域主義</b>：只與選定的夥伴或鄰國合作`, `<b>Bilateralism or regionalism</b>: cooperating only with chosen partners or neighbours`]],
            [[`不合作`, `Non-cooperative`], [`<b>霸權</b>：強國按自己的條件主導全球流動`, `<b>Hegemony</b>: a dominant power shaping global flows on its own terms`], [`<b>自給自足</b>：限制貿易，追求自給`, `<b>Autarky</b>: limiting trade and aiming for self-sufficiency`]]
          ]
        }],
        ['tbl', {
          head: [[`機構`, `Institution`], [`主要角色`, `Main role`]],
          rows: [
            [[`世界銀行`, `World Bank`], [`向發展中國家提供長期發展融資和技術支援，例如基建、教育和醫療，目標是減少貧窮`, `Provides developing countries with long-term development finance and technical help, such as for infrastructure, education and health, to reduce poverty`]],
            [[`國際貨幣基金組織`, `International Monetary Fund (IMF)`], [`監察成員國的經濟和匯率政策；向出現國際收支困難的國家提供附帶條件的貸款；促進金融穩定`, `Monitors members' economies and exchange rate policies, lends with conditions to countries with balance of payments problems, and promotes financial stability`]],
            [[`世界貿易組織`, `World Trade Organization (WTO)`], [`制定國際貿易規則、主持減少貿易壁壘的談判，並處理成員之間的貿易爭端`, `Sets the rules of international trade, hosts negotiations to cut barriers and settles trade disputes between members`]]
          ]
        }],
        ['p', `這些機構令貿易和資金流動有可預期的規則，降低交易成本和風險。但它們的效力取決於成員是否願意遵守：例如自 2019 年底起，WTO 的上訴機構因成員未能就委任法官達成共識而停止運作，削弱了爭端解決機制。`,
              `These institutions give trade and capital flows predictable rules, cutting transaction costs and risk. But they work only as well as members are willing to comply: since late 2019, for example, the WTO's Appellate Body has been unable to function because members could not agree on appointing its judges, weakening dispute settlement.`],
        ['key', `全球化帶來分工和市場的好處，也帶來分配和依賴的問題；世界銀行支援發展、IMF 維持宏觀穩定、WTO 制定貿易規則。`,
                `Globalisation brings the gains of specialisation and larger markets along with problems of distribution and dependence; the World Bank supports development, the IMF macroeconomic stability and the WTO the rules of trade.`]
      ]
    },
    {
      id: 'l3',
      title: [`地緣政治工具`, `Geopolitical tools`],
      blocks: [
        ['tbl', {
          head: [[`類別`, `Type`], [`例子`, `Examples`]],
          rows: [
            [[`國家安全工具`, `National security tools`], [`軍事衝突、結盟和軍事合作、情報活動、網絡行動`, `Armed conflict, alliances and military cooperation, intelligence work, cyber operations`]],
            [[`經濟工具`, `Economic tools`], [`貿易協定（合作）；關稅、配額和出口管制；國有化或徵收外資；審查和限制外來投資`, `Trade agreements (cooperative); tariffs, quotas and export controls; nationalisation or expropriation; screening and limiting foreign investment`]],
            [[`金融工具`, `Financial tools`], [`貨幣和匯率政策、資本管制、凍結資產、把銀行排除於國際支付系統之外、限制投資外國證券`, `Currency and exchange rate policy, capital controls, asset freezes, cutting banks off from international payment systems, limits on investing in foreign securities`]]
          ]
        }],
        ['p', `這些工具的影響會擴散到地區和整個經濟：供應鏈中斷、商品價格急升、資金外流、貨幣貶值和風險溢價上升。制裁和關稅亦會令實施的一方付出代價，例如本國企業失去市場、消費者要付更高價格；第三國則可能因貿易轉移而得益或受損。`,
              `The effects of these tools spread to whole regions and economies: broken supply chains, commodity price spikes, capital flight, currency falls and higher risk premiums. Sanctions and tariffs also cost the side imposing them, as its firms lose markets and its consumers pay more, while third countries may gain or lose as trade is diverted.`],
        ['ex', `例子：金融制裁`, `Example: financial sanctions`,
              `2022 年俄羅斯入侵烏克蘭後，多個西方國家凍結了俄羅斯中央銀行在海外的部分儲備，並把多間俄羅斯銀行排除於 SWIFT 國際支付訊息系統之外。這些措施令盧布一度急跌、俄羅斯的對外貿易結算更加困難；歐洲則因能源供應減少而面對能源價格急升。`,
              `After Russia invaded Ukraine in 2022, several Western countries froze part of the Russian central bank's reserves held abroad and cut a number of Russian banks off from the SWIFT international payment messaging system. The rouble fell sharply for a time and Russia's foreign trade became harder to settle, while Europe faced soaring energy prices as supplies shrank.`],
        ['ex', `例子：出口管制`, `Example: export controls`,
              `美國由 2022 年起收緊先進半導體和製造設備的出口管制。受影響的晶片和設備企業失去部分市場，被管制的一方則加快發展自己的供應鏈。投資者要重新評估相關企業的增長前景和供應鏈風險。`,
              `From 2022 the United States tightened export controls on advanced semiconductors and chipmaking equipment. Affected chip and equipment firms lost part of their market, while the targeted side sped up building its own supply chain. Investors had to reassess those companies' growth prospects and supply chain risks.`],
        ['key', `地緣政治工具分為國家安全、經濟和金融三類；它們的影響透過供應鏈、商品價格、資金流和匯率擴散，實施的一方亦要付出代價。`,
                `Geopolitical tools are national security, economic and financial; their effects spread through supply chains, commodity prices, capital flows and exchange rates, and the side using them pays a price too.`]
      ]
    },
    {
      id: 'l4',
      title: [`地緣政治風險與投資`, `Geopolitical risk and investments`],
      blocks: [
        ['p', `地緣政治風險（geopolitical risk）是行為者之間的緊張或行動，打亂國際關係正常運作的風險。它可以分為三類：`,
              `Geopolitical risk is the risk that tensions or actions between actors disrupt the normal course of international relations. It comes in three kinds:`],
        ['tbl', {
          head: [[`類別`, `Type`], [`特點`, `Features`], [`例子`, `Examples`]],
          rows: [
            [[`事件風險`, `Event risk`], [`在已知日期發生，可以預先準備`, `Happens on known dates, so it can be prepared for`], [`選舉、公投、條約或協議到期`, `Elections, referendums, treaty or agreement deadlines`]],
            [[`外生風險`, `Exogenous risk`], [`突然出現、難以預料`, `Arises suddenly and is hard to foresee`], [`突發戰爭、政變、大型恐怖襲擊`, `A sudden war, a coup, a major terrorist attack`]],
            [[`主題風險`, `Thematic risk`], [`已知而且持續一段長時間，會逐步演變`, `Known and lasting, evolving over time`], [`氣候變化、網絡攻擊、移民、大國競爭`, `Climate change, cyber attacks, migration, great-power rivalry`]]
          ]
        }],
        ['p', `評估地緣政治風險要問三個問題：發生的可能性有多大？影響來得有多快（速度，velocity）？影響有多大、維持多久？速度高的風險（例如突發衝突）會即時衝擊市場，需要預先想好對沖或調整的方法；速度低但影響深遠的風險（例如氣候變化）則較適合在長期的策略和資產配置中處理。情景分析（scenario analysis）和預先定下的觀察指標（signposts），可以幫助判斷風險是否正在升高。`,
              `Assessing geopolitical risk takes three questions: how likely is it, how fast would the effects arrive (its velocity), and how large and lasting would they be? High-velocity risks such as a sudden conflict hit markets at once, so plans to hedge or adjust should be ready in advance; slow-moving but far-reaching risks such as climate change are better handled in long-term strategy and asset allocation. Scenario analysis and signposts chosen in advance help show whether a risk is rising.`],
        ['ul', [`<b>波動</b>：地緣政治事件通常令市場波動上升，避險資金流向美元、黃金和優質政府債券。`,
                `<b>現金流</b>：影響個別行業和企業的收入和成本，例如能源、國防、科技和依賴單一供應地的製造商。`,
                `<b>貼現率</b>：不確定性上升令風險溢價和要求回報上升，壓低資產估值。`,
                `<b>營運</b>：企業要處理供應鏈中斷、制裁合規和資產被凍結的風險。`],
              [`<b>Volatility</b>: geopolitical events usually raise market volatility, with safe-haven money moving to the US dollar, gold and high-quality government bonds.`,
               `<b>Cash flows</b>: revenues and costs of particular sectors and firms change, such as energy, defence, technology and manufacturers relying on one supply location.`,
               `<b>Discount rates</b>: rising uncertainty lifts risk premiums and required returns, lowering valuations.`,
               `<b>Operations</b>: firms must deal with broken supply chains, sanctions compliance and the risk of assets being frozen.`]],
        ['w', 'sort', {
          cats: [[`事件風險`, `Event risk`], [`外生風險`, `Exogenous risk`], [`主題風險`, `Thematic risk`]],
          items: [
            { t: [`一個大國的總統選舉`, `A major country's presidential election`], c: 0, x: [`日期已知，可以預先分析不同結果。`, `The date is known, so outcomes can be analysed ahead.`] },
            { t: [`鄰國之間突然爆發武裝衝突`, `A sudden armed conflict between neighbours`], c: 1, x: [`難以預料，影響來得很快。`, `Hard to foresee, with fast-arriving effects.`] },
            { t: [`持續升級的網絡攻擊威脅`, `A steadily growing threat of cyber attacks`], c: 2, x: [`已知而持續的風險，會逐步演變。`, `A known, lasting risk that evolves over time.`] },
            { t: [`一份貿易協定的到期和續約日期`, `The expiry and renewal date of a trade agreement`], c: 0, x: [`在已知的日期發生。`, `It falls on a known date.`] },
            { t: [`氣候變化帶來的長期轉變`, `Long-term shifts from climate change`], c: 2, x: [`速度低但影響深遠的主題風險。`, `A slow-moving but far-reaching thematic risk.`] },
            { t: [`一場出乎意料的軍事政變`, `An unexpected military coup`], c: 1, x: [`突發而且難以預測。`, `Sudden and hard to predict.`] }
          ]
        }],
        ['key', `地緣政治風險分為事件、外生和主題三類；按可能性、速度和影響評估，並透過情景分析、分散投資和預先定下的觀察指標管理。`,
                `Geopolitical risk is event, exogenous or thematic; assess it by likelihood, velocity and impact, and manage it with scenario analysis, diversification and signposts chosen in advance.`]
      ]
    }
  ],
  quiz: [
    [`以下哪一項是非國家行為者？`, `Which of these is a non-state actor?`,
      [[`一間跨國企業`, `A multinational company`], [`一國的中央政府`, `A national government`], [`一國的中央銀行`, `A national central bank`]], 0,
      `跨國企業不屬於國家機構；政府和中央銀行都是國家行為者。`, `Companies are not state bodies; governments and central banks are state actors.`],
    [`在甚麼情況下國家較傾向合作？`, `When are countries more likely to cooperate?`,
      [[`國家追求自給自足時`, `When they aim for self-sufficiency`], [`每次選舉後政策大幅轉變時`, `When policy swings after every election`], [`需要共用資源或共同標準時`, `When they rely on shared resources or standards`]], 2,
      `共同的資源、標準和跨境問題是合作的主要動機。`, `Shared resources, standards and cross-border problems are the main motives to cooperate.`],
    [`一個國家限制貿易、追求自給，屬於哪一種取向？`, `A country that limits trade and aims to supply itself is following…`,
      [[`多邊主義`, `multilateralism`], [`自給自足`, `autarky`], [`霸權`, `hegemony`]], 1,
      `自給自足是不合作而又傾向國家主義的取向。`, `Autarky is non-cooperative and nationalist.`],
    [`哪一個機構向出現國際收支困難的國家提供貸款？`, `Which institution lends to countries with balance of payments problems?`,
      [[`國際貨幣基金組織`, `The International Monetary Fund`], [`世界銀行`, `The World Bank`], [`世界貿易組織`, `The World Trade Organization`]], 0,
      `IMF 的貸款通常附帶政策條件。`, `IMF loans usually carry policy conditions.`],
    [`世界貿易組織的主要角色是甚麼？`, `What is the WTO's main role?`,
      [[`為長期發展項目提供融資`, `Financing long-term development projects`], [`為各國訂定匯率水平`, `Setting countries' exchange rates`], [`制定貿易規則並處理貿易爭端`, `Setting trade rules and settling disputes`]], 2,
      `長期發展融資是世界銀行的工作。`, `Long-term development finance is the World Bank's work.`],
    [`凍結另一國中央銀行的海外儲備，屬於哪一類工具？`, `Freezing another country's central bank reserves held abroad is…`,
      [[`國家安全工具`, `a national security tool`], [`金融工具`, `a financial tool`], [`貿易協定`, `a trade agreement`]], 1,
      `它直接針對資金和支付系統。`, `It targets money and payment systems directly.`],
    [`已排定日期的全國選舉屬於哪一類地緣政治風險？`, `A national election on a scheduled date is…`,
      [[`事件風險`, `event risk`], [`外生風險`, `exogenous risk`], [`主題風險`, `thematic risk`]], 0,
      `事件風險在已知日期發生，可以預先準備。`, `Event risk falls on a known date and can be prepared for.`],
    [`一項地緣政治風險的「速度很高」是甚麼意思？`, `What does it mean for a geopolitical risk to have high velocity?`,
      [[`它很可能會發生`, `It is very likely to happen`], [`它的影響很快傳到市場`, `Its effects reach markets quickly`], [`它會持續很多年`, `It will last for many years`]], 1,
      `速度描述影響來得多快，與可能性和持續時間是不同的問題。`, `Velocity is about how fast effects arrive, separate from likelihood and duration.`]
  ],
  terms: [
    [`地緣政治`, `Geopolitics`, `研究地理、政治和實力怎樣塑造國際關係。`, `The study of how geography, politics and power shape international relations.`],
    [`國家行為者`, `State actor`, `政府或由國家組成的機構。`, `A government or a body made up of states.`],
    [`非國家行為者`, `Non-state actor`, `跨國企業、非政府組織或有影響力的個人等。`, `Multinational companies, NGOs, influential individuals and the like.`],
    [`硬實力`, `Hard power`, `以軍事和經濟力量影響他國的能力。`, `The ability to sway others through military and economic strength.`],
    [`軟實力`, `Soft power`, `以文化和價值觀的吸引力影響他國的能力。`, `The ability to sway others through the appeal of culture and values.`],
    [`全球化`, `Globalization`, `貨物、服務、資本、人和資訊跨境流動不斷增加的過程。`, `The growing cross-border flow of goods, services, capital, people and information.`],
    [`多邊主義`, `Multilateralism`, `多國透過共同規則和國際機構合作。`, `Many countries cooperating through shared rules and institutions.`],
    [`霸權`, `Hegemony`, `強國按自己的條件主導國際事務。`, `A dominant power shaping international affairs on its own terms.`],
    [`自給自足`, `Autarky`, `限制貿易、追求自給的取向。`, `A stance of limiting trade and aiming for self-sufficiency.`],
    [`世界銀行`, `World Bank`, `為發展中國家提供長期發展融資的國際機構。`, `The international institution providing long-term development finance to developing countries.`],
    [`國際貨幣基金組織`, `International Monetary Fund (IMF)`, `監察經濟和匯率政策、向國際收支困難國家貸款的機構。`, `The body that monitors economic and exchange rate policies and lends to countries with payment problems.`],
    [`世界貿易組織`, `World Trade Organization (WTO)`, `制定國際貿易規則和處理貿易爭端的機構。`, `The body that sets international trade rules and settles trade disputes.`],
    [`制裁`, `Sanctions`, `限制與某國或某些實體的貿易或金融往來的措施。`, `Measures restricting trade or financial dealings with a country or certain entities.`],
    [`出口管制`, `Export controls`, `限制某些貨物或技術出口的措施。`, `Measures restricting exports of certain goods or technologies.`],
    [`事件風險`, `Event risk`, `在已知日期發生的地緣政治風險。`, `Geopolitical risk that falls on a known date.`],
    [`外生風險`, `Exogenous risk`, `突然出現、難以預料的地緣政治風險。`, `Geopolitical risk that arises suddenly and is hard to foresee.`],
    [`主題風險`, `Thematic risk`, `已知而且持續演變的地緣政治風險。`, `Known geopolitical risk that persists and evolves.`],
    [`觀察指標`, `Signposts`, `預先定下、用來判斷風險是否升高的指標。`, `Indicators chosen in advance to show whether a risk is rising.`]
  ]
});
