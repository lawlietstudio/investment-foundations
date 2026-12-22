/* CFA Level I · Economics · LM6 — International Trade (original content) */
IF.addModule({
  id: 'ec6',
  intro: [
    `國際貿易令各國可以按比較優勢分工，但好處和代價分配不均。本單元說明貿易的好處和代價、關稅、配額和出口補貼的經濟效果，以及各國為甚麼組成自由貿易區、關稅同盟、共同市場和經濟同盟。`,
    `International trade lets countries specialise by comparative advantage, but its gains and costs are unevenly shared. This module covers the benefits and costs of trade, the economic effects of tariffs, quotas and export subsidies, and why countries form free trade areas, customs unions, common markets and economic unions.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`國際貿易的好處與代價`, `The gains and costs of trade`],
      blocks: [
        ['p', `一個國家生產某種產品的機會成本較低，就在該產品上有比較優勢（comparative advantage），即使它在所有產品上都有絕對優勢（absolute advantage，即用較少資源生產）。各國專門生產有比較優勢的產品再互相交換，兩國都可以消費得比自給自足時更多。`,
              `A country has a comparative advantage in a good when its opportunity cost of producing it is lower, even if it has an absolute advantage, producing with fewer resources, in everything. If each country specialises in what it has a comparative advantage in and they trade, both can consume more than they could alone.`],
        ['ex', `例子：誰應該生產機器？`, `Example: who should make the machines?`,
              `甲國每名工人可以生產 10 噸小麥或 5 部機器，乙國可以生產 6 噸小麥或 6 部機器。甲國生產 1 部機器要放棄 2 噸小麥，乙國只需放棄 1 噸，所以乙國在機器上有比較優勢，甲國在小麥上有比較優勢。`,
              `A worker in Country A can make 10 tonnes of wheat or 5 machines; in Country B, 6 tonnes or 6 machines. A gives up 2 tonnes of wheat for each machine while B gives up only 1, so B has the comparative advantage in machines and A in wheat.`],
        ['w', 'compadv', { ax: 10, ay: 5, bx: 6, by: 6 }],
        ['tbl', {
          head: [[`模型`, `Model`], [`比較優勢的來源`, `Source of comparative advantage`], [`對收入分配的含意`, `What it implies for income`]],
          rows: [
            [[`李嘉圖模型`, `Ricardian model`], [`各國的勞動生產力和技術不同`, `Differences in labour productivity and technology`], [`各國整體得益`, `Each country gains overall`]],
            [[`赫克歇爾–俄林模型`, `Heckscher–Ohlin model`], [`各國的生產要素（勞動力、資本、土地）稟賦不同：資本充裕的國家出口資本密集的產品`, `Differences in factor endowments (labour, capital, land): capital-rich countries export capital-intensive goods`], [`充裕要素的擁有者得益，稀缺要素的擁有者受損，令國內收入重新分配`, `Owners of the abundant factor gain and owners of the scarce factor lose, redistributing income at home`]]
          ]
        }],
        ['tbl', {
          head: [[`好處`, `Gains`], [`代價`, `Costs`]],
          rows: [
            [[`按比較優勢分工，提高總產出`, `Specialisation by comparative advantage raises total output`], [`與進口競爭的行業有人失業，需要時間轉業`, `Jobs are lost in industries competing with imports, and moving takes time`]],
            [[`更大的市場帶來規模經濟`, `Larger markets bring economies of scale`], [`稀缺要素的收入受壓，收入差距可能擴大`, `Income of the scarce factor is squeezed and inequality may widen`]],
            [[`產品選擇更多、價格更低`, `More variety and lower prices`], [`過度依賴外國供應，遇上危機時供應鏈脆弱`, `Heavy reliance on foreign supply makes supply chains fragile in a crisis`]],
            [[`競爭促使企業提高效率，並帶來技術和知識轉移`, `Competition spurs efficiency and brings technology and know-how`], [`對環境和勞工標準的爭議`, `Disputes over environmental and labour standards`]]
          ]
        }],
        ['key', `比較優勢取決於機會成本，不是絕對生產力；貿易令整體得益，但國內有贏家也有輸家。`,
                `Comparative advantage rests on opportunity cost, not absolute productivity; trade brings overall gains, but there are winners and losers at home.`]
      ]
    },
    {
      id: 'l2',
      title: [`關稅、配額與出口補貼`, `Tariffs, quotas and export subsidies`],
      blocks: [
        ['p', `關稅（tariff）是對進口貨徵收的稅。對一個小國而言，它的進口量不足以影響世界價格，所以關稅會令國內價格上升相同金額：國內生產增加、消費減少、進口減少，政府取得關稅收入。但消費者的損失大於生產者和政府的得益，差額就是無謂損失（deadweight loss），來自兩方面：效率較低的本地生產取代了進口，以及消費者減少了原本值得的消費。`,
              `A tariff is a tax on imports. For a small country, whose imports are too small to move the world price, a tariff raises the domestic price by the full amount: domestic production rises, consumption and imports fall, and the government collects revenue. But consumers lose more than producers and the government gain; the difference is the deadweight loss, from two sources: less efficient local production replacing imports, and consumers giving up purchases that were worth making.`],
        ['ex', `例子：每單位 10 元的關稅`, `Example: a tariff of $10 a unit`,
              `世界價格 30 元，徵收 10 元關稅後國內價格升至 40 元。進口量由 50 減至 30 單位。消費者剩餘減少 650，生產者剩餘增加 250，政府關稅收入 300，無謂損失 = 650 − 250 − 300 = 100。`,
              `The world price is $30; a $10 tariff lifts the domestic price to $40. Imports fall from 50 to 30 units. Consumer surplus falls by 650, producer surplus rises by 250, tariff revenue is 300, and the deadweight loss = 650 − 250 − 300 = 100.`],
        ['w', 'tariff', { mode: 'tariff', a: 100, b: 1, c: 10, e: 1, pw: 30, t: 10, q: 30 }],
        ['p', `大國的情況不同：它減少進口足以壓低世界價格，部分關稅實際由外國出口商承擔，令貿易條件（terms of trade）改善，大國甚至可能有淨得益，但代價由出口國承擔，亦容易引來報復。`,
              `A large country is different: cutting its imports pushes the world price down, so foreign exporters bear part of the tariff and its terms of trade improve. It may even gain overall, but at the exporters' expense, and retaliation is likely.`],
        ['p', `進口配額（import quota）直接限制進口數量。把計算器切換到「進口配額」，可以看到 30 單位的配額與 10 元關稅令國內價格升至同一水平；分別是原本屬於政府的收入，變成持有進口許可的人所得的配額租金（quota rent），除非政府把許可拍賣。自願出口限制（voluntary export restraint）由出口國限制出口量，配額租金歸外國出口商，對進口國更差。`,
              `An import quota limits the quantity directly. Switch the calculator to the quota: a 30-unit quota lifts the domestic price to the same level as the $10 tariff; the difference is that what would have been government revenue becomes quota rent for whoever holds the import licences, unless the government auctions them. A voluntary export restraint, where the exporting country limits its own exports, hands the rent to foreign exporters, which is worse still for the importer.`],
        ['p', `出口補貼（export subsidy）是政府按出口量向出口商付款。出口商寧願出口賺取補貼，除非本地價格同樣提高，所以出口國的國內價格上升：生產者得益，消費者付更高價格，納稅人支付補貼，整體出現淨損失。如果出口國是大國，增加出口還會壓低世界價格，令貿易條件轉差。`,
              `An export subsidy is a government payment to exporters per unit exported. Exporters would rather export and collect the subsidy unless the home price rises to match, so the exporting country's domestic price goes up: producers gain, consumers pay more, taxpayers fund the subsidy, and there is a net loss overall. If the exporter is a large country, the extra exports also push the world price down, worsening its terms of trade.`],
        ['tbl', {
          head: [[`措施`, `Measure`], [`國內價格`, `Domestic price`], [`誰得益`, `Who gains`], [`誰受損`, `Who loses`]],
          rows: [
            [[`關稅`, `Tariff`], [`上升`, `Rises`], [`本地生產者、政府`, `Domestic producers, government`], [`本地消費者；整體有無謂損失`, `Domestic consumers; a deadweight loss overall`]],
            [[`進口配額`, `Import quota`], [`上升`, `Rises`], [`本地生產者、許可持有人`, `Domestic producers, licence holders`], [`本地消費者；整體有無謂損失`, `Domestic consumers; a deadweight loss overall`]],
            [[`自願出口限制`, `Voluntary export restraint`], [`上升`, `Rises`], [`本地生產者、外國出口商`, `Domestic producers, foreign exporters`], [`本地消費者；進口國損失更大`, `Domestic consumers; a larger loss for the importer`]],
            [[`出口補貼`, `Export subsidy`], [`出口國價格上升`, `Rises in the exporting country`], [`出口國的生產者`, `Producers in the exporting country`], [`出口國的消費者和納稅人`, `Consumers and taxpayers in the exporting country`]]
          ]
        }],
        ['key', `關稅和配額同樣推高國內價格、造成無謂損失；分別在於收入歸政府還是許可持有人。出口補貼令出口國的消費者和納稅人受損。`,
                `Tariffs and quotas both raise domestic prices and cause deadweight losses; they differ in whether the revenue goes to the government or to licence holders. Export subsidies cost the exporting country's consumers and taxpayers.`]
      ]
    },
    {
      id: 'l3',
      title: [`貿易集團與經濟一體化`, `Trading blocs and economic integration`],
      blocks: [
        ['p', `區域貿易協定讓成員國之間減少壁壘。按一體化的程度，可以分為五個層次，每一層都包括前一層的特點：`,
              `Regional trade agreements cut barriers between members. By depth of integration there are five levels, each including the features of the one before:`],
        ['tbl', {
          head: [[`層次`, `Level`], [`新增的特點`, `What it adds`], [`例子`, `Example`]],
          rows: [
            [[`自由貿易區`, `Free trade area`], [`成員之間取消關稅和配額；各自決定對外關稅`, `No tariffs or quotas between members; each sets its own external tariffs`], [`加美墨協定（CUSMA）`, `The Canada–United States–Mexico Agreement (CUSMA)`]],
            [[`關稅同盟`, `Customs union`], [`採用共同的對外貿易政策和關稅`, `A common external trade policy and tariff`], [`南方共同市場（Mercosur）`, `Mercosur`]],
            [[`共同市場`, `Common market`], [`勞動力和資本可以在成員之間自由流動`, `Free movement of labour and capital between members`], [`歐盟單一市場`, `The EU single market`]],
            [[`經濟同盟`, `Economic union`], [`共同的經濟機構，協調經濟政策`, `Common economic institutions and coordinated policies`], [`歐洲聯盟`, `The European Union`]],
            [[`貨幣同盟`, `Monetary union`], [`採用共同貨幣和統一的貨幣政策`, `A common currency and a single monetary policy`], [`歐元區`, `The euro area`]]
          ]
        }],
        ['p', `組成貿易集團的原因包括：擴大市場和規模經濟、加強競爭、吸引外來直接投資、減少交易成本，以及透過經濟聯繫促進政治合作與和平。`,
              `Countries form trading blocs to reach larger markets and economies of scale, sharpen competition, attract foreign direct investment, cut transaction costs, and use economic ties to support political cooperation and peace.`],
        ['p', `貿易集團的效果要分開兩方面看：貿易創造（trade creation），即由成本較高的本地生產，改為由成本較低的成員國進口，提升效率；貿易轉移（trade diversion），即由成本較低的非成員國進口，改為由成本較高、但免關稅的成員國進口，降低效率。淨效果取決於兩者的大小。`,
              `A bloc's effects split two ways. Trade creation shifts purchases from higher-cost domestic production to lower-cost members, raising efficiency. Trade diversion shifts imports from a lower-cost non-member to a higher-cost but tariff-free member, lowering efficiency. The net effect depends on which is larger.`],
        ['ex', `例子：貿易轉移的代價`, `Example: the cost of trade diversion`,
              `非成員國的生產成本是 100 元，加上 20% 關稅後售價 120 元；成員國的生產成本是 110 元，加入協定後免關稅。進口商改向成員國購買，消費者每單位省下 10 元，但政府失去 20 元關稅收入，整體每單位損失 10 元，因為貨品改由成本較高的生產者供應。`,
              `A non-member produces at $100 and, with a 20% tariff, sells at $120; a member produces at $110 and, once inside the agreement, pays no tariff. Importers switch to the member: consumers save $10 a unit, but the government loses $20 of tariff revenue, a net loss of $10 a unit because the good now comes from a higher-cost producer.`],
        ['ul', [`<b>主權和政策空間</b>：一體化越深，成員越要遵守共同規則。`,
                `<b>貨幣同盟的限制</b>：所有成員共用一個政策利率，也不能以匯率調整應付本地衝擊。`,
                `<b>原產地規則</b>：自由貿易區要訂定產品「在區內生產」的標準，以免貨品經對外關稅最低的成員轉運，規則可能相當複雜。`,
                `<b>好處分配不均</b>：部分地區和行業受惠較多，其他則要面對更大的競爭。`],
              [`<b>Sovereignty and policy room</b>: the deeper the integration, the more members must follow common rules.`,
               `<b>Limits of a monetary union</b>: all members share one policy rate and cannot adjust exchange rates to absorb local shocks.`,
               `<b>Rules of origin</b>: a free trade area must define what counts as made inside it, so goods do not enter through the member with the lowest external tariff, and the rules can get complex.`,
               `<b>Uneven gains</b>: some regions and industries benefit more, while others face more competition.`]],
        ['ca', `加拿大除了加美墨協定，亦參與加歐全面經濟貿易協定（CETA）和全面與進步跨太平洋夥伴關係協定（CPTPP）。這些都是自由貿易協定：加拿大保留自己的對外關稅，所以要符合原產地規則才可以享受優惠。`,
               `Besides CUSMA, Canada is party to the Comprehensive Economic and Trade Agreement with the EU (CETA) and the Comprehensive and Progressive Agreement for Trans-Pacific Partnership (CPTPP). All are free trade agreements: Canada keeps its own external tariffs, so goods must meet rules of origin to get the preferences.`],
        ['key', `一體化由自由貿易區、關稅同盟、共同市場、經濟同盟到貨幣同盟逐步加深；貿易集團帶來貿易創造，但也可能造成貿易轉移。`,
                `Integration deepens from free trade area to customs union, common market, economic union and monetary union; trading blocs create trade but can also divert it.`]
      ]
    }
  ],
  quiz: [
    [`甲國生產 1 部機器要放棄 3 噸小麥，乙國要放棄 2 噸。誰在機器上有比較優勢？`, `Country A gives up 3 tonnes of wheat per machine; Country B gives up 2. Who has the comparative advantage in machines?`,
      [[`甲國`, `Country A`], [`乙國`, `Country B`], [`兩國都沒有`, `Neither`]], 1,
      `乙國生產機器的機會成本較低。`, `Country B has the lower opportunity cost of machines.`],
    [`按赫克歇爾–俄林模型，比較優勢來自甚麼？`, `In the Heckscher–Ohlin model, comparative advantage comes from…`,
      [[`生產要素稟賦的差異`, `differences in factor endowments`], [`只來自勞動生產力的差異`, `differences in labour productivity alone`], [`政府提供的出口補貼`, `export subsidies from government`]], 0,
      `資本充裕的國家出口資本密集的產品，勞動力充裕的國家出口勞動密集的產品。`, `Capital-rich countries export capital-intensive goods and labour-rich ones labour-intensive goods.`],
    [`一個資本充裕的國家開放貿易後，按赫克歇爾–俄林模型，誰較可能受損？`, `When a capital-rich country opens to trade, who is likely to lose in the Heckscher–Ohlin model?`,
      [[`資本（充裕要素）的擁有者`, `Owners of capital, the abundant factor`], [`勞動力（稀缺要素）的擁有者`, `Owners of labour, the scarce factor`], [`沒有人會受損，人人得益`, `Nobody, since everyone gains from trade`]], 1,
      `稀缺要素的收入相對下降。`, `The scarce factor's income falls in relative terms.`],
    [`小國徵收進口關稅，以下哪一項正確？`, `For a small country imposing an import tariff, which is correct?`,
      [[`世界價格下跌，國內價格不變`, `The world price falls and the home price is unchanged`], [`國內生產減少，進口增加`, `Domestic output falls and imports rise`], [`國內價格上升，進口減少，政府得到收入`, `The home price rises, imports fall, the government earns revenue`]], 2,
      `小國不能影響世界價格，國內價格上升相同金額。`, `A small country cannot move the world price, so the home price rises by the tariff.`],
    [`進口許可免費發出時，相當於關稅收入的部分歸誰？`, `When import licences are given away free, who gets the amount that would have been tariff revenue?`,
      [[`發出許可的政府`, `The government that issues them`], [`買入貨品的本地消費者`, `Domestic consumers who buy the goods`], [`進口許可的持有人`, `The holders of the import licences`]], 2,
      `這部分稱為配額租金。`, `It is called quota rent.`],
    [`與效果相同的進口配額比較，自願出口限制有甚麼不同？`, `How does a voluntary export restraint differ from an equivalent import quota?`,
      [[`租金歸外國出口商`, `The rent goes to foreign exporters`], [`租金歸進口國政府`, `The rent goes to the importing government`], [`國內價格不會上升`, `The home price does not rise`]], 0,
      `由出口國限制出口，額外的利潤歸外國出口商，對進口國更不利。`, `The exporter limits shipments and keeps the extra profit, which is worse for the importer.`],
    [`小國對出口提供補貼，會有甚麼效果？`, `What does an export subsidy do in a small exporting country?`,
      [[`令國內價格下跌，消費者得益`, `It lowers the home price, helping consumers`], [`令國內價格上升，整體有淨損失`, `It raises the home price, with a net loss overall`], [`納稅人不用付出任何成本`, `It costs taxpayers nothing at all in the end`]], 1,
      `生產者得益，但消費者和納稅人的損失更大。`, `Producers gain, but consumers and taxpayers lose more.`],
    [`與自由貿易區比較，關稅同盟多了甚麼？`, `What does a customs union add to a free trade area?`,
      [[`共同的對外貿易政策`, `A common external trade policy`], [`共同的貨幣`, `A common currency`], [`勞動力的自由流動`, `Free movement of labour`]], 0,
      `勞動力自由流動屬共同市場，共同貨幣屬貨幣同盟。`, `Free movement of labour belongs to a common market and a common currency to a monetary union.`]
  ],
  terms: [
    [`絕對優勢`, `Absolute advantage`, `以較少資源生產某種產品的能力。`, `Producing a good with fewer resources.`],
    [`李嘉圖模型`, `Ricardian model`, `以勞動生產力和技術差異解釋比較優勢的貿易模型。`, `A trade model explaining comparative advantage by differences in labour productivity and technology.`],
    [`赫克歇爾–俄林模型`, `Heckscher–Ohlin model`, `以生產要素稟賦差異解釋比較優勢的貿易模型。`, `A trade model explaining comparative advantage by differences in factor endowments.`],
    [`無謂損失`, `Deadweight loss`, `措施令總剩餘減少、沒有任何一方得到的損失。`, `The loss of total surplus that no one gains from.`],
    [`貿易條件`, `Terms of trade`, `出口價格相對進口價格的比率。`, `The ratio of export prices to import prices.`],
    [`配額租金`, `Quota rent`, `持有進口許可者因國內價格較高而得到的收益。`, `The gain to import licence holders from the higher domestic price.`],
    [`自願出口限制`, `Voluntary export restraint`, `出口國自行限制出口數量的協議。`, `An agreement by the exporting country to limit its own exports.`],
    [`出口補貼`, `Export subsidy`, `政府按出口量向出口商付款。`, `A government payment to exporters per unit exported.`],
    [`自由貿易區`, `Free trade area`, `成員之間取消貿易壁壘、各自決定對外關稅的安排。`, `An arrangement removing barriers between members, each keeping its own external tariffs.`],
    [`關稅同盟`, `Customs union`, `自由貿易區加上共同的對外貿易政策。`, `A free trade area plus a common external trade policy.`],
    [`共同市場`, `Common market`, `關稅同盟加上勞動力和資本自由流動。`, `A customs union plus free movement of labour and capital.`],
    [`經濟同盟`, `Economic union`, `共同市場加上共同經濟機構和政策協調。`, `A common market plus common economic institutions and policy coordination.`],
    [`貨幣同盟`, `Monetary union`, `經濟同盟加上共同貨幣。`, `An economic union plus a common currency.`],
    [`貿易創造`, `Trade creation`, `由成本較高的本地生產改為向成本較低的成員進口。`, `Replacing higher-cost domestic output with imports from lower-cost members.`],
    [`貿易轉移`, `Trade diversion`, `由成本較低的非成員改為向成本較高的成員進口。`, `Replacing imports from a lower-cost non-member with imports from a higher-cost member.`],
    [`原產地規則`, `Rules of origin`, `判斷產品是否屬區內生產、可享受優惠的標準。`, `The tests of whether a good counts as made inside the area and qualifies for preferences.`]
  ]
});
