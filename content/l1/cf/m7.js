/* CFA Level I · Corporate Finance · LM7 — Business Models (original content) */
IF.addModule({
  id: 'cf7',
  intro: [
    `商業模式（business model）說明公司怎樣為客戶創造價值，以及怎樣從中賺錢。分析員要先明白一間公司的商業模式，才能合理預測它的收入、成本和風險。本單元介紹商業模式的主要元素和定價方法，再比較不同類型的商業模式，並以單位經濟效益評估增長是否值得。`,
    `A business model describes how a company creates value for customers and how it makes money from that. Analysts need to understand a company's business model before they can sensibly forecast its revenue, costs and risks. This module covers the main elements of a business model and pricing approaches, then compares types of business model and uses unit economics to judge whether growth is worth it.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`商業模式的元素`, `Elements of a business model`],
      blocks: [
        ['p', `描述一個商業模式，可以回答以下幾個問題：`, `A business model can be described by answering a few questions:`],
        ['tbl', {
          head: [[`元素`, `Element`], [`要回答的問題`, `Question it answers`]],
          rows: [
            [[`價值主張`, `Value proposition`], [`目標客戶是誰？公司解決他們甚麼問題？為何比其他選擇好，例如更便宜、更方便或質素更高？`, `Who is the target customer? What problem does the company solve, and why is it better than the alternatives: cheaper, more convenient or higher quality?`]],
            [[`價值鏈和渠道`, `Value chain and channels`], [`公司自己做哪些工序，哪些外判？產品怎樣送到客戶手上：直接銷售、經中介、網上，還是多渠道（omnichannel）？`, `Which steps does the firm do itself and which does it outsource? How do products reach customers: direct, through intermediaries, online, or omnichannel?`]],
            [[`定價和收入模式`, `Pricing and revenue model`], [`公司怎樣定價？收入是一次過，還是經常性的，例如訂閱、授權或特許經營費？`, `How does the firm set prices? Is revenue one-off or recurring, such as subscriptions, licences or franchise fees?`]],
            [[`成本結構`, `Cost structure`], [`主要成本是甚麼？固定成本和變動成本的比例如何？業務規模擴大時成本怎樣變化？`, `What are the main costs? How do fixed and variable costs compare, and how do costs change as the business grows?`]]
          ]
        }],
        ['h3', `定價方法`, `Pricing approaches`],
        ['ul', [`<b>以價值定價</b>：按產品為客戶帶來的價值定價；<b>以成本定價</b>：在成本上加一個利潤率。`,
                `<b>分級定價</b>（tiered pricing）：不同版本或數量有不同價格，例如基本版和專業版。`,
                `<b>動態定價</b>（dynamic pricing）：按需求和時段調整價格，例如機票和酒店。`,
                `<b>免費增值</b>（freemium）：基本功能免費，進階功能收費。`,
                `<b>隱藏收入</b>：用戶免費使用，收入來自廣告商或其他付款方。`,
                `<b>剃刀和刀片</b>（razors and blades）：主產品以低價出售，以經常購買的配件或耗材賺錢，例如印表機和墨盒。`,
                `<b>捆綁銷售</b>（bundling）：把幾種產品合併以一個價格出售。`],
               [`<b>Value-based pricing</b> sets prices by the value the product gives customers; <b>cost-based pricing</b> adds a margin to cost.`,
                `<b>Tiered pricing</b>: different prices for different versions or volumes, such as basic and pro editions.`,
                `<b>Dynamic pricing</b>: prices that move with demand and timing, as with flights and hotels.`,
                `<b>Freemium</b>: basic features free, advanced ones paid.`,
                `<b>Hidden revenue</b>: users pay nothing and revenue comes from advertisers or other payers.`,
                `<b>Razors and blades</b>: the main product sells cheaply and money comes from repeat purchases of refills or consumables, like printers and ink.`,
                `<b>Bundling</b>: several products sold together at one price.`]],
        ['w', 'sort', {
          cats: [[`免費增值`, `Freemium`], [`剃刀和刀片`, `Razors and blades`], [`動態定價`, `Dynamic pricing`], [`隱藏收入`, `Hidden revenue`]],
          items: [
            { t: [`咖啡機以低價出售，咖啡膠囊才是主要收入`, `Coffee machines sold cheaply, with capsules as the main income`], c: 1, x: [`以經常購買的耗材賺錢。`, `Money comes from repeat purchases of consumables.`] },
            { t: [`筆記應用程式免費使用，團隊協作功能要付月費`, `A note-taking app is free, with team features on a monthly fee`], c: 0, x: [`基本功能免費，進階功能收費。`, `Basic features free, advanced ones paid.`] },
            { t: [`網約車在下雨和繁忙時間加價`, `A ride-hailing app charges more in rain and at rush hour`], c: 2, x: [`價格隨需求改變。`, `Prices move with demand.`] },
            { t: [`免費的搜尋引擎以廣告收入維持`, `A free search engine paid for by advertising`], c: 3, x: [`用戶不付錢，收入來自廣告商。`, `Users pay nothing; advertisers do.`] }
          ]
        }],
        ['dev', `你熟悉的軟件業也有這些模式：一次過出售永久授權是傳統做法；軟件即服務（SaaS）以訂閱收取經常性收入；開源軟件可以免費使用，收入來自支援服務或雲端託管版本。分析這類公司時，經常性收入的比例和客戶續約率十分重要。`,
                `The software world you know uses these models too: selling a perpetual licence is the traditional approach; software as a service (SaaS) earns recurring subscription revenue; open-source software is free to use, with income from support or a hosted cloud version. For such firms, the share of recurring revenue and customer renewal rates matter a lot.`],
        ['key', `商業模式包括價值主張、價值鏈和渠道、定價和收入模式，以及成本結構。定價方法包括以價值或成本定價、分級、動態、免費增值、隱藏收入、剃刀和刀片，以及捆綁銷售。`,
                `A business model covers the value proposition, value chain and channels, pricing and revenue model, and cost structure. Pricing approaches include value- or cost-based, tiered, dynamic, freemium, hidden revenue, razors and blades, and bundling.`]
      ]
    },
    {
      id: 'l2',
      title: [`商業模式的類型和單位經濟效益`, `Types of business model and unit economics`],
      blocks: [
        ['tbl', {
          head: [[`類型`, `Type`], [`特點`, `Features`]],
          rows: [
            [[`平台和網絡效應`, `Platforms and network effects`], [`連接兩群或多群用戶，例如買家和賣家。用戶越多，平台對每名用戶越有價值（網絡效應），形成強大的競爭優勢，但往往要先投入大量資金爭取用戶`, `Connect two or more user groups, such as buyers and sellers. The more users, the more valuable the platform to each (network effects), which builds a strong advantage but usually needs heavy early spending to win users`]],
            [[`輕資產`, `Asset-light`], [`把資本密集的工序外判或以特許經營擴張，例如酒店品牌管理酒店而不擁有物業。投入資本少，ROIC 較高，但較依賴合作夥伴`, `Outsource capital-heavy steps or grow by franchising, such as a hotel brand managing hotels without owning them. Little capital and higher ROIC, but more dependence on partners`]],
            [[`訂閱`, `Subscription`], [`以經常性收費換取持續使用產品或服務，收入較穩定，容易預測`, `Recurring fees for ongoing access to a product or service; revenue is steadier and easier to forecast`]],
            [[`特許經營和授權`, `Franchising and licensing`], [`把品牌、技術或經營方式授權給他人使用，收取費用或分成`, `Letting others use a brand, technology or system for fees or a share of revenue`]],
            [[`垂直整合`, `Vertical integration`], [`自己控制價值鏈的多個環節，例如由生產到零售，可以控制質素和成本，但需要較多資本`, `Controlling several stages of the value chain, such as production through retail, for control of quality and cost at the price of more capital`]]
          ]
        }],
        ['p', `新創公司常以快速增長換取虧損。要判斷增長是否值得，可以看單位經濟效益（unit economics），即每名客戶或每件產品帶來的收入和成本。訂閱業務常用兩個指標：取得一名新客戶的成本（customer acquisition cost，CAC），和一名客戶在整段關係中帶來的毛利現值，即客戶終身價值（lifetime value，LTV）。LTV 明顯高於 CAC，增長才會創造價值；如果 LTV 低於 CAC，業務越大虧損越多。`,
              `Young companies often trade losses for fast growth. To judge whether the growth is worth it, look at unit economics: the revenue and cost per customer or per unit. Subscription businesses often use two measures: the cost of winning a new customer (customer acquisition cost, CAC) and the present value of the gross profit a customer brings over the whole relationship (lifetime value, LTV). Growth creates value only if LTV is well above CAC; if LTV is below CAC, the bigger the business, the bigger the losses.`],
        ['w', 'ltv', { arpu: 30, gm: 70, churn: 3, cac: 300, r: 10 }],
        ['warn', `以為收入增長快就代表業務健康。收入增長可能只是以大量推廣開支「買」回來的；如果客戶很快流失，LTV 就會很低。分析員要同時看流失率、毛利率和 CAC 的變化。`,
                 `Assuming fast revenue growth means a healthy business. Growth may simply be bought with heavy promotion; if customers leave quickly, LTV is low. Analysts should watch churn, gross margin and CAC together.`],
        ['p', `評估商業模式時，分析員也要找出主要風險：是否依賴少數客戶或供應商、競爭者能否輕易模仿、監管會否改變，以及業務擴大時成本能否攤薄（規模經濟）。這些都會影響收入預測和估值時的折現率。`,
              `When assessing a business model, analysts should also find the key risks: dependence on a few customers or suppliers, how easily competitors can copy it, whether regulation could change, and whether costs spread out as the business grows (economies of scale). All of these affect revenue forecasts and the discount rate used in valuation.`],
        ['key', `商業模式的類型包括平台、輕資產、訂閱、特許經營和垂直整合。以單位經濟效益評估增長：LTV 要明顯高於 CAC，增長才會創造價值。`,
                `Types of business model include platforms, asset-light, subscription, franchising and vertical integration. Judge growth with unit economics: it creates value only when LTV is well above CAC.`]
      ]
    }
  ],
  quiz: [
    [`商業模式中的「價值主張」回答甚麼問題？`, `What question does a business model's value proposition answer?`,
      [[`公司怎樣借錢和發行股票融資`, `How the company borrows and issues shares`], [`為誰解決甚麼問題、為何較好`, `Whose problem it solves and why it is better`], [`公司每年要繳多少稅和費用`, `How much tax and fees the firm pays a year`]], 1,
      `價值主張說明目標客戶和公司相對其他選擇的優勢。`, `It names the target customer and the edge over alternatives.`],
    [`印表機以低價出售，主要靠墨盒賺錢，這是哪一種定價方法？`, `Printers sold cheaply with profits from ink cartridges is which pricing approach?`,
      [[`捆綁銷售`, `Bundling`], [`動態定價`, `Dynamic pricing`], [`剃刀和刀片`, `Razors and blades`]], 2,
      `以經常購買的耗材賺錢。`, `Money comes from repeat purchases of consumables.`],
    [`平台的用戶越多，對每名用戶的價值越高，這稱為甚麼？`, `When a platform grows more valuable to each user as users are added, that is…`,
      [[`網絡效應`, `a network effect`], [`規模不經濟`, `a diseconomy of scale`], [`蠶食效應`, `cannibalisation`]], 0,
      `網絡效應可以形成強大的競爭優勢。`, `Network effects can build a strong competitive edge.`],
    [`酒店品牌只管理酒店而不擁有物業，屬於哪一類商業模式？`, `A hotel brand that manages hotels without owning them follows which model?`,
      [[`垂直整合`, `Vertical integration`], [`輕資產`, `Asset-light`], [`剃刀和刀片`, `Razors and blades`]], 1,
      `輕資產模式投入資本少，ROIC 通常較高。`, `It ties up little capital and usually earns a higher ROIC.`],
    [`每名客戶每月毛利 20，每月流失率 4%，不計貼現。客戶終身價值約是多少？`, `Monthly gross profit per customer is 20 and monthly churn 4%, ignoring discounting. What is lifetime value?`,
      [[`80`, `80`], [`240`, `240`], [`500`, `500`]], 2,
      `20 ÷ 0.04 = 500；平均客戶壽命 25 個月。`, `20 ÷ 0.04 = 500; the average customer stays 25 months.`],
    [`如果 LTV 低於 CAC，業務擴大會怎樣？`, `If LTV is below CAC, what happens as the business grows?`,
      [[`虧損隨規模擴大`, `Losses grow with scale`], [`利潤必然上升`, `Profit is sure to rise`], [`現金流不受影響`, `Cash flow is unaffected`]], 0,
      `每爭取一名客戶都在毀滅價值。`, `Each new customer destroys value.`],
    [`基本功能免費、進階功能收費的定價方法稱為甚麼？`, `Free basic features with paid advanced ones is called…`,
      [[`分級定價`, `tiered pricing`], [`免費增值`, `freemium`], [`以成本定價`, `cost-based pricing`]], 1,
      `免費增值以免費版吸引用戶，再把部分人轉為付費用戶。`, `Freemium draws users with a free tier and converts some to paying.`],
    [`以下哪一項最能說明訂閱模式的好處？`, `Which best describes an advantage of a subscription model?`,
      [[`公司不需要提供任何客戶服務`, `Customers never need any service or support`], [`可以令公司避開所有競爭對手`, `It shields the firm from all competition`], [`經常性收入較穩定、易預測`, `Steadier, more predictable recurring revenue`]], 2,
      `分析員會留意續約率和流失率。`, `Analysts watch renewal and churn rates.`]
  ],
  terms: [
    [`商業模式`, `Business model`, `公司怎樣為客戶創造價值並從中賺錢。`, `How a company creates value for customers and makes money from it.`],
    [`價值主張`, `Value proposition`, `公司為目標客戶解決的問題和相對優勢。`, `The problem a firm solves for target customers and its edge.`],
    [`多渠道`, `Omnichannel`, `同時以實體店、網上和其他渠道接觸客戶。`, `Reaching customers through stores, online and other channels together.`],
    [`分級定價`, `Tiered pricing`, `不同版本或數量有不同價格。`, `Different prices for different versions or volumes.`],
    [`動態定價`, `Dynamic pricing`, `按需求和時段調整價格。`, `Prices adjusted to demand and timing.`],
    [`免費增值`, `Freemium`, `基本功能免費、進階功能收費。`, `Free basic features, paid advanced ones.`],
    [`剃刀和刀片`, `Razors and blades`, `主產品低價出售，以耗材賺錢。`, `Selling the main product cheaply and profiting on consumables.`],
    [`捆綁銷售`, `Bundling`, `把幾種產品合併以一個價格出售。`, `Selling several products together at one price.`],
    [`網絡效應`, `Network effect`, `用戶越多，產品對每名用戶越有價值。`, `A product becoming more valuable to each user as users are added.`],
    [`輕資產模式`, `Asset-light model`, `外判或特許經營，盡量減少投入資本的模式。`, `A model that keeps invested capital low by outsourcing or franchising.`],
    [`垂直整合`, `Vertical integration`, `控制價值鏈中多個環節。`, `Controlling several stages of the value chain.`],
    [`單位經濟效益`, `Unit economics`, `每名客戶或每件產品的收入和成本。`, `Revenue and cost per customer or per unit.`],
    [`客戶取得成本`, `Customer acquisition cost (CAC)`, `取得一名新客戶的平均成本。`, `The average cost of winning a new customer.`],
    [`客戶終身價值`, `Customer lifetime value (LTV)`, `一名客戶在整段關係中帶來的毛利現值。`, `The present value of a customer's gross profit over the relationship.`],
    [`流失率`, `Churn rate`, `每期流失的客戶比例。`, `The share of customers lost each period.`]
  ]
});
