/* CFA Level III · Portfolio Construction · LM7 — Case Study in Portfolio Management: Institutional (SWF) (original case) */
IF.addModule({
  id: 'l3pc7',
  intro: [
    `本單元以一隻虛構的主權財富基金為例，練習分析長期直接投資的財務、環境和社會風險，提出管理方法，並評估企業風險管理制度。`,
    `This module uses a fictional sovereign wealth fund to practise analysing the financial, environmental and social risks of long-term direct investments, managing them, and evaluating an enterprise risk management system.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`個案：Solara 主權基金的風險`, `Case: risks at the Solara fund`],
      blocks: [
        ['p', `Solara 國有一隻 800 億美元的主權基金，資金來自銅礦收入，目的是為後代儲蓄。每年收入仍有四成來自銅。組合：上市股票 45%、債券 25%、私募基金 10%、<b>長期直接投資 20%</b>。基金正考慮三個直接投資項目：`, `The country of Solara has an $80 billion sovereign fund built on copper revenue, saving for future generations. Copper still supplies 40% of its annual inflow. The portfolio is 45% listed equities, 25% bonds, 10% private funds and <b>20% long-term direct investments</b>. It is considering three direct projects:`],
        ['tbl', { head: [[`項目`, `Project`], [`概要`, `Summary`]], rows: [
          [[`甲：鄰國港口`, `A: a port in a neighbouring country`], [`18 億元，持股 45%；主要處理銅礦出口；30 年特許經營`, `$1.8 billion for 45%; mostly handles copper exports; 30-year concession`]],
          [[`乙：棕櫚油加工企業`, `B: a palm oil processor`], [`6 億元；供應鏈涉及小農戶和近年清除的林地`, `$600 million; its supply chain includes smallholders and recently cleared forest`]],
          [[`丙：歐洲風力發電`, `C: a European wind farm`], [`9 億元；20 年固定電價合約；以歐元計價`, `$900 million; 20-year fixed-price contract; priced in euros`]]] }],
        ['ul', [`<b>市場和集中風險</b>：項目甲與國家收入同時受銅價影響，銅價下跌時，資金流入和港口收入一併下降。`, `<b>流動性風險</b>：直接投資難以在壓力下出售。`, `<b>貨幣風險</b>：項目丙的歐元收入；項目甲的當地貨幣。`, `<b>政治和監管風險</b>：鄰國可更改特許條款或徵收。`, `<b>信用風險</b>：電力買家能否履行 20 年合約。`, `<b>控制風險</b>：持股 45%，未必能控制決策。`], [`<b>Market and concentration risk</b>: project A and the nation's income both depend on copper, so inflows and port revenue would fall together.`, `<b>Liquidity risk</b>: direct stakes are hard to sell under stress.`, `<b>Currency risk</b>: euro income in C, local currency in A.`, `<b>Political and regulatory risk</b>: the neighbour may change the concession or expropriate.`, `<b>Credit risk</b>: will the power buyer honour a 20-year contract?`, `<b>Control risk</b>: 45% may not give control of decisions.`]],
        ['key', `先看投資與國家主要收入的相關性。主權基金最忌把同一風險加倍。`, `Look first at correlation with the nation's main income. A sovereign fund shouldn't double the same risk.`]
      ]
    },
    {
      id: 'l2',
      title: [`環境和社會風險，以及管理方法`, `Environmental and social risks, and how to manage them`],
      blocks: [
        ['tbl', { head: [[`環境風險`, `Environmental`], [`社會風險`, `Social`]], rows: [
          [[`<b>實體</b>：風暴、海平面上升影響港口；乾旱影響棕櫚收成`, `<b>Physical</b>: storms and sea level at the port; drought for palm yields`], [`勞工：安全、工時、童工`, `Labour: safety, hours, child labour`]],
          [[`<b>轉型</b>：碳價、毀林產品禁令、需求轉移`, `<b>Transition</b>: carbon prices, bans on deforestation-linked goods, shifting demand`], [`社區：土地權、搬遷、生計`, `Communities: land rights, relocation, livelihoods`]],
          [[`污染、生物多樣性、清理責任`, `Pollution, biodiversity, clean-up liability`], [`產品和供應鏈標準；聲譽`, `Product and supply chain standards; reputation`]]] }],
        ['p', `這些「非財務」風險最終會成為財務損失：停工、罰款、融資成本上升、買家流失，甚至喪失<b>社會營運許可</b>。`, `These "non-financial" risks end as financial loss: stoppages, fines, dearer funding, lost buyers, even losing the <b>social licence to operate</b>.`],
        ['h3', `在投資周期中管理`, `Managing through the investment's life`],
        ['ol', [`<b>揀選</b>：排除名單；集中度和相關性測試。`, `<b>盡職審查</b>：獨立環境和社會評估、實地視察、與社區對話。`, `<b>交易結構</b>：先決條件、董事會席位、否決權、補救計劃、保險（包括政治風險保險）、與多邊機構共同投資。`, `<b>持有期</b>：關鍵指標、審核、申訴機制、對沖貨幣風險。`, `<b>退出</b>：預先訂明退出權和認沽期權，留意接手人是否負責任。`], [`<b>Screening</b>: exclusions; tests of concentration and correlation.`, `<b>Due diligence</b>: independent environmental and social studies, site visits, dialogue with communities.`, `<b>Structuring</b>: conditions precedent, board seats, vetoes, remedy plans, insurance (political risk included), co-investing with multilateral bodies.`, `<b>Holding</b>: key indicators, audits, a grievance channel, currency hedging.`, `<b>Exit</b>: agreed exit rights and put options, and care over who takes on the asset.`]],
        ['ex', `例子：項目乙怎樣處理？`, `Example: what about project B?`, `選項不只有買或不買。基金可以把投資分為兩期：首期 3 億；第二期以「所有原料可追溯，並無新毀林」的獨立認證為先決條件；要求董事席位、小農戶培訓基金和申訴渠道。如果企業不接受，便應放棄。`, `The choice isn't just yes or no. The fund could split the investment: $300 million first, and the rest only once independent certification shows every input is traceable with no new deforestation, plus a board seat, a smallholder training fund and a grievance channel. If the company refuses, walk away.`],
        ['key', `在簽約前談判力最大。把補救要求寫成先決條件。`, `Bargaining power peaks before signing. Write remedies in as conditions.`]
      ]
    },
    {
      id: 'l3',
      title: [`評估企業風險管理制度`, `Evaluating enterprise risk management`],
      blocks: [
        ['p', `<b>企業風險管理（ERM）</b>由整體角度看所有風險，而非各部門各自為政。好的制度有：董事會批准的<b>風險胃納</b>；獨立的風險主管，直接向董事會匯報；<b>三道防線</b>（業務部門、風險和合規、內部審計）；共同的風險定義和限額；包括非財務風險；壓力測試；以及清楚的上報機制。`, `<b>Enterprise risk management (ERM)</b> looks at all risks as a whole rather than by silo. A good system has a board-approved <b>risk appetite</b>; an independent risk head reporting to the board; <b>three lines of defence</b> (business units, risk and compliance, internal audit); common definitions and limits; coverage of non-financial risks; stress tests; and clear escalation.`],
        ['tbl', { head: [[`Solara 現況`, `Solara today`], [`評價`, `Assessment`], [`改善`, `Improvement`]], rows: [
          [[`風險主管向投資總監匯報，花紅與投資回報掛鈎`, `Risk head reports to the investment chief, with a bonus tied to returns`], [`缺乏獨立性`, `Lacks independence`], [`直接向董事會風險委員會匯報，薪酬與回報脫鈎`, `Report to the board's risk committee; unlink pay from returns`]],
          [[`上市資產每日計算 VaR`, `Daily VaR on listed assets`], [`強項，但沒有涵蓋 30% 私人和直接投資`, `A strength, but misses the 30% in private and direct holdings`], [`加入全組合情景，包括銅價急跌`, `Add whole-fund scenarios, including a copper slump`]],
          [[`每個團隊自行評估環境和社會風險`, `Each team rates environmental and social risk itself`], [`準則不一`, `Inconsistent standards`], [`統一框架，由獨立小組覆核`, `One framework with independent review`]],
          [[`每年向董事會匯報一次`, `Reports to the board once a year`], [`太疏`, `Too rare`], [`每季匯報，並設觸發上報的界線`, `Quarterly, with triggers for escalation`]]] }],
        ['w', 'essay', { s: [`Solara 基金投資總監提交建議：投資項目甲 18 億元，理由是「我們最了解銅」。內部評級環境風險為「低」，但沒有獨立報告；港口擴建須搬遷約 400 戶漁民。特許協議由鄰國現政府簽訂，大選將於明年舉行。`, `Solara's investment chief proposes $1.8 billion for project A because "copper is what we know best". Staff rate environmental risk "low" without an independent report; expansion would relocate some 400 fishing households. The concession was signed by the neighbour's present government, which faces an election next year.`], qs: [
          { q: [`指出一項財務風險和一項社會風險，並說明各自怎樣影響基金。`, `Identify one financial and one social risk and explain how each could affect the fund.`], a: [[`財務：與國家收入同受銅價影響，屬集中風險；銅價下跌時資金流入和投資價值同時下降。（或政治風險：新政府可能修改特許條款。）`, `Financial: concentration, as national income and the port both depend on copper, so inflows and value would fall together. (Or political: a new government may alter the concession.)`, 3], [`社會：搬遷漁民可能引起抗議、訴訟和停工，令成本上升並損害基金及國家聲譽。`, `Social: relocating households may bring protests, lawsuits and delays, raising cost and harming the reputation of fund and country.`, 3]] },
          { q: [`建議兩項投資前應落實的條件。`, `Recommend two conditions to be met before investing.`], a: [[`獨立環境和社會影響評估，以及獲社區同意、有補償和生計恢復的搬遷計劃。`, `An independent environmental and social impact study, and a relocation plan agreed with the community with compensation and restored livelihoods.`, 2], [`政治風險保險或與多邊機構共同投資、選舉後才完成交易，並縮減投資額以限制銅相關敞口。`, `Political risk insurance or co-investment with a multilateral, closing after the election, and a smaller stake to limit copper exposure.`, 2]] },
          { q: [`指出這項建議反映的一個風險管理制度弱點。`, `Name one weakness in risk management that the proposal reveals.`], a: [[`風險由提出投資的團隊自行評級，沒有獨立覆核；應由獨立風險部門按統一準則審批。`, `The team proposing the deal rates its own risk with no independent review; an independent risk function should approve it on common standards.`, 2]] }] }],
        ['key', `風險部門要獨立於投資部門。量度範圍要包括私人資產和非財務風險。`, `Risk must be independent of investment, and its scope must include private assets and non-financial risks.`]
      ]
    }
  ],
  quiz: [
    [`以石油收入成立的主權基金，哪項投資最增加集中風險？`, `For a sovereign fund built on oil income, which investment adds most to concentration?`, [[`海外油管公司`, `A foreign oil pipeline company`], [`醫療設備公司`, `A medical device maker`], [`通脹掛鈎國債`, `Inflation-linked bonds`]], 0, `與國家收入同受油價影響。`, `It depends on oil just as national income does.`],
    [`碳價上升令燃煤電廠提前關閉，屬於：`, `A coal plant closes early because of higher carbon prices. This is:`, [[`實體風險`, `Physical risk`], [`轉型風險`, `Transition risk`], [`社會風險`, `Social risk`]], 1, `由政策和市場轉變引起。`, `It comes from changes in policy and markets.`],
    [`何時最容易要求被投資企業改善環境做法？`, `When is it easiest to require better environmental practice from an investee?`, [[`退出之後`, `After exit`], [`持有五年後`, `After holding for five years`], [`簽約之前`, `Before signing`]], 2, `可列為先決條件。`, `It can be made a condition precedent.`],
    [`三道防線中，內部審計屬於：`, `In the three lines of defence, internal audit is the:`, [[`第三道`, `Third line`], [`第一道`, `First line`], [`第二道`, `Second line`]], 0, `獨立檢查前兩道。`, `It independently checks the other two.`],
    [`風險主管的哪種匯報安排最合適？`, `Which reporting line best suits a risk head?`, [[`向投資總監匯報`, `To the investment chief`], [`直接向董事會委員會匯報`, `To a committee of the board`], [`向交易部主管匯報`, `To the head of trading`]], 1, `保持獨立。`, `It preserves independence.`],
    [`在鄰國直接投資時，哪項最能減低徵收風險？`, `Which best reduces expropriation risk in a direct foreign investment?`, [[`提高槓桿比率`, `Raising leverage`], [`每日計算 VaR`, `Daily VaR`], [`政治風險保險`, `Political risk insurance`]], 2, `亦可與多邊機構共同投資。`, `Co-investing with a multilateral helps too.`]
  ],
  terms: [
    [`企業風險管理`, `Enterprise risk management (ERM)`, `由整體角度管理所有風險的制度。`, `Managing all of an organisation's risks as a whole.`],
    [`風險胃納`, `Risk appetite`, `機構願意承受的風險種類和程度。`, `The kinds and amount of risk an organisation accepts.`],
    [`三道防線`, `Three lines of defence`, `業務、風險與合規、內部審計的分工。`, `Business units, risk and compliance, and internal audit.`],
    [`社會營運許可`, `Social licence to operate`, `社區和公眾對項目的持續接受。`, `Continuing acceptance of a project by community and public.`],
    [`先決條件`, `Condition precedent`, `交易完成前必須滿足的條款。`, `A term to be met before a deal completes.`]
  ]
});
