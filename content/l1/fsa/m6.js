/* CFA Level I · Financial Statement Analysis · LM6 — Analysis of Inventories (original content) */
IF.addModule({
  id: 'fsa6',
  intro: [
    `對製造商、批發商和零售商來說，存貨往往是最大的資產之一，銷貨成本則是最大的開支。存貨的成本方法和計量規則直接影響毛利、資產和稅款。本單元說明哪些成本計入存貨、四種成本方法的分別、LIFO 儲備和 LIFO 清算，以及存貨減值和存貨比率的分析。`,
    `For manufacturers, wholesalers and retailers, inventory is often one of the largest assets and cost of goods sold the largest expense. The cost method and measurement rules feed straight into gross profit, assets and taxes. This module covers which costs go into inventory, the four cost methods, the LIFO reserve and LIFO liquidations, and the analysis of write-downs and inventory ratios.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`存貨成本和成本方法`, `Inventory cost and cost methods`],
      blocks: [
        ['p', `存貨成本包括購買成本、加工成本（直接人工和生產間接費用），以及把存貨運到現時地點和達到現時狀態的其他成本。以下成本不計入存貨，而是在發生時列作開支：不正常的物料、人工或其他生產浪費；非生產過程所需的倉存成本；與生產無關的行政間接費用；以及銷售成本。`,
              `Inventory cost includes purchase costs, conversion costs (direct labour and production overheads) and other costs of bringing inventory to its present location and condition. These are expensed as incurred instead: abnormal waste of materials, labour or other production inputs; storage not needed for production; administrative overheads unrelated to production; and selling costs.`],
        ['tbl', {
          head: [[`方法`, `Method`], [`做法`, `How it works`], [`准許的準則`, `Allowed under`]],
          rows: [
            [[`個別認定法`, `Specific identification`], [`按每件貨品的實際成本計算，適用於不能互換的貨品，例如汽車和珠寶`, `Each item's actual cost, for items that are not interchangeable, such as cars and jewellery`], [`IFRS 和 US GAAP`, `IFRS and US GAAP`]],
            [[`先進先出（FIFO）`, `First in, first out (FIFO)`], [`假設最早購入的貨品最先賣出；期末存貨反映最近的成本`, `The oldest items are assumed sold first; ending inventory reflects recent costs`], [`IFRS 和 US GAAP`, `IFRS and US GAAP`]],
            [[`加權平均成本`, `Weighted average cost`], [`以可供銷售貨品的平均單位成本計算銷貨成本和期末存貨`, `Cost of goods sold and ending inventory use the average unit cost of goods available`], [`IFRS 和 US GAAP`, `IFRS and US GAAP`]],
            [[`後進先出（LIFO）`, `Last in, first out (LIFO)`], [`假設最近購入的貨品最先賣出；銷貨成本反映最近的成本`, `The newest items are assumed sold first; cost of goods sold reflects recent costs`], [`只限 US GAAP`, `US GAAP only`]]
          ]
        }],
        ['p', `成本方法只是一種成本流動的假設，與貨品實際上怎樣流動無關。公司可以用定期盤存制（periodic system，期末才計算銷貨成本）或永續盤存制（perpetual system，每次銷售時更新）。FIFO 和個別認定法在兩種制度下的結果相同；加權平均法和 LIFO 則可能不同。`,
              `A cost method is an assumption about cost flows, not about how goods physically move. Companies can use a periodic system, working out cost of goods sold at period end, or a perpetual system, updating it at each sale. FIFO and specific identification give the same results under both; weighted average and LIFO can differ.`],
        ['w', 'invcost', { layers: [[100, 10], [200, 12], [150, 13], [50, 15]], sold: 350, price: 20 }],
        ['key', `存貨成本包括購買、加工和使存貨達到現時地點和狀態的成本；不正常浪費、行政和銷售成本列作開支。成本方法有個別認定、FIFO、加權平均和 LIFO；LIFO 只在 US GAAP 下容許。`,
                `Inventory cost covers purchase, conversion and getting goods to their present location and condition; abnormal waste, administration and selling costs are expensed. The methods are specific identification, FIFO, weighted average and LIFO, with LIFO allowed only under US GAAP.`]
      ]
    },
    {
      id: 'l2',
      title: [`成本方法的影響和 LIFO 儲備`, `Effects of the methods and the LIFO reserve`],
      blocks: [
        ['tbl', {
          head: [[`物價上升時`, `When prices are rising`], [`FIFO`, `FIFO`], [`LIFO`, `LIFO`]],
          rows: [
            [[`銷貨成本`, `Cost of goods sold`], [`較低（用較舊、較便宜的成本）`, `Lower (older, cheaper costs)`], [`較高（用最近、較貴的成本）`, `Higher (recent, dearer costs)`]],
            [[`毛利和淨利潤`, `Gross profit and net income`], [`較高`, `Higher`], [`較低`, `Lower`]],
            [[`所得稅`, `Income taxes`], [`較高`, `Higher`], [`較低（美國容許以 LIFO 報稅，但財務報表也要用 LIFO）`, `Lower (the US allows LIFO for tax only if it is also used in the financial statements)`]],
            [[`期末存貨`, `Ending inventory`], [`較高，接近現時成本`, `Higher, close to current cost`], [`較低，可能遠低於現時成本`, `Lower, possibly far below current cost`]],
            [[`經營現金流`, `Operating cash flow`], [`較低（稅款較多）`, `Lower (more tax)`], [`較高（稅款較少）`, `Higher (less tax)`]]
          ]
        }],
        ['p', `物價下跌時，影響方向相反；加權平均法的結果則介乎兩者之間。可以看到，FIFO 的資產負債表較能反映現時成本，LIFO 的損益表較能反映現時成本。`,
              `When prices fall, the effects reverse; weighted average lands in between. FIFO's balance sheet is closer to current cost, while LIFO's income statement is.`],
        ['h3', `LIFO 儲備`, `The LIFO reserve`],
        ['p', `採用 LIFO 的公司要披露 LIFO 儲備（LIFO reserve），即 FIFO 存貨與 LIFO 存貨的差額。分析員可以用它把 LIFO 公司的數字轉換為 FIFO，與採用 FIFO 或 IFRS 的公司比較：`,
              `Companies using LIFO must disclose the LIFO reserve, the difference between FIFO and LIFO inventory. Analysts use it to convert a LIFO company's numbers to FIFO for comparison with FIFO or IFRS companies:`],
        ['f', `FIFO 存貨 = LIFO 存貨 + LIFO 儲備`, `轉換存貨`, `Converting inventory`],
        ['f', `FIFO 銷貨成本 = LIFO 銷貨成本 − (期末 LIFO 儲備 − 期初 LIFO 儲備)`, `轉換銷貨成本`, `Converting cost of goods sold`],
        ['ex', `例子：由 LIFO 轉換為 FIFO`, `Example: converting from LIFO to FIFO`,
              `一間採用 LIFO 的公司年底存貨 2,000，銷貨成本 8,000；LIFO 儲備期初 300、期末 450，稅率 25%。FIFO 存貨 = 2,000 + 450 = 2,450；FIFO 銷貨成本 = 8,000 − (450 − 300) = 7,850，所以稅前利潤高 150，淨利潤高 150 × 0.75 = 112.5。調整資產負債表時，股東權益增加 450 × 0.75 = 337.5，其餘 112.5 視作遞延稅項負債。`,
              `A LIFO company has year-end inventory of 2,000 and cost of goods sold of 8,000; its LIFO reserve rose from 300 to 450, and the tax rate is 25%. FIFO inventory = 2,000 + 450 = 2,450; FIFO cost of goods sold = 8,000 − (450 − 300) = 7,850, so pre-tax profit is 150 higher and net income 150 × 0.75 = 112.5 higher. On the balance sheet, equity rises by 450 × 0.75 = 337.5 and the remaining 112.5 is treated as a deferred tax liability.`],
        ['h3', `LIFO 清算`, `LIFO liquidation`],
        ['p', `如果 LIFO 公司賣出的數量多於購入的數量，存貨會減少，以前以低成本購入的舊存貨層就會計入銷貨成本，令利潤一次過上升，LIFO 儲備亦會下降。這稱為 LIFO 清算（LIFO liquidation）。它可能是管理層為了提高利潤而故意減少採購，也可能只是供應中斷。由此而來的利潤不能持續，分析員應該剔除。下面的例子中，期初有一批很便宜的舊存貨，而售出的數量多於本期購入的數量。`,
              `If a LIFO company sells more units than it buys, inventory shrinks and old, cheaply bought layers flow into cost of goods sold, giving profit a one-time lift while the LIFO reserve falls. This is a LIFO liquidation. It may be management cutting purchases to boost profit, or simply a supply disruption. Either way the profit is not sustainable and analysts should strip it out. In the example below, there is an old, very cheap layer at the start, and more units are sold than were bought this period.`],
        ['w', 'invcost', { layers: [[300, 6], [200, 12], [100, 13]], sold: 450, price: 20 }],
        ['ex', `例子中的 LIFO 清算`, `The LIFO liquidation in this example`,
              `本期只購入 300 件，卻賣出 450 件，所以有 150 件來自每件成本 6 的舊存貨。LIFO 銷貨成本 = 100 × 13 + 200 × 12 + 150 × 6 = 4,600。如果公司本期以每件 13 多購入 150 件，維持存貨數量，LIFO 銷貨成本會是 250 × 13 + 200 × 12 = 5,650。清算令銷貨成本少了 1,050，即 150 × (13 − 6)，毛利因而一次過增加。`,
              `Only 300 units were bought this period but 450 were sold, so 150 came from the old layer costing 6 each. LIFO cost of goods sold = 100 × 13 + 200 × 12 + 150 × 6 = 4,600. Had the company bought another 150 units at 13 to keep its stock level, LIFO cost of goods sold would have been 250 × 13 + 200 × 12 = 5,650. The liquidation cut cost of goods sold by 1,050, that is 150 × (13 − 6), giving gross profit a one-time boost.`],
        ['key', `物價上升時，LIFO 的銷貨成本較高、利潤和稅款較低、存貨較低；FIFO 相反。FIFO 存貨 = LIFO 存貨 + LIFO 儲備；FIFO 銷貨成本 = LIFO 銷貨成本 − LIFO 儲備的增加。LIFO 清算帶來不能持續的利潤。`,
                `With rising prices, LIFO gives higher cost of goods sold, lower profit, tax and inventory; FIFO the reverse. FIFO inventory = LIFO inventory + LIFO reserve; FIFO COGS = LIFO COGS − the increase in the reserve. LIFO liquidations produce unsustainable profit.`]
      ]
    },
    {
      id: 'l3',
      title: [`存貨的計量和分析`, `Measuring and analysing inventory`],
      blocks: [
        ['p', `存貨不能以高於可收回的金額列示。可變現淨值（net realizable value，NRV）= 估計售價 − 完成生產和銷售的估計成本。`,
              `Inventory cannot be carried above what it can recover. Net realisable value (NRV) = estimated selling price − estimated costs to complete and sell.`],
        ['tbl', {
          head: [[``, ``], [`IFRS`, `IFRS`], [`US GAAP`, `US GAAP`]],
          rows: [
            [[`計量`, `Measurement`], [`成本與可變現淨值兩者中的較低者`, `Lower of cost and NRV`], [`FIFO 和加權平均：成本與可變現淨值兩者中的較低者；LIFO 和零售法：成本與市價兩者中的較低者`, `FIFO and weighted average: lower of cost and NRV; LIFO and the retail method: lower of cost or market`]],
            [[`減值撥回`, `Reversal of write-downs`], [`可以撥回，但不能高於原來的成本`, `Allowed, up to the original cost`], [`不可撥回`, `Not allowed`]]
          ]
        }],
        ['p', `US GAAP 的「市價」是指重置成本，但上限是可變現淨值，下限是可變現淨值減正常利潤。某些行業的存貨（例如農產品和礦產）可以按可變現淨值或公允價值減出售成本計量，價值變動計入損益。`,
              `Under US GAAP, "market" means replacement cost, capped at NRV and floored at NRV less a normal profit margin. Inventories in some industries, such as agricultural and mineral products, may be carried at NRV or fair value less costs to sell, with changes going through profit or loss.`],
        ['ex', `例子：減值和撥回`, `Example: a write-down and a reversal`,
              `一批存貨成本 100，年底可變現淨值跌至 85，要減值 15，計入銷貨成本。下一年可變現淨值回升至 95：IFRS 下撥回 10，令帳面值回到 95（上限是原來的成本 100）；US GAAP 下不可撥回，帳面值維持 85。`,
              `A batch costs 100 and its NRV falls to 85 at year end, so it is written down by 15, charged to cost of goods sold. The next year NRV recovers to 95: under IFRS, 10 is reversed and the carrying amount goes back to 95 (capped at the original cost of 100); under US GAAP nothing is reversed and it stays at 85.`],
        ['h3', `存貨比率`, `Inventory ratios`],
        ['ul', [`存貨周轉率 = 銷貨成本 ÷ 平均存貨`, `存貨周轉日數 = 365 ÷ 存貨周轉率`, `毛利率 = 毛利 ÷ 收入`],
               [`Inventory turnover = cost of goods sold ÷ average inventory`, `Days of inventory on hand = 365 ÷ inventory turnover`, `Gross margin = gross profit ÷ revenue`]],
        ['p', `周轉率高代表存貨管理有效率，但如果同時銷售增長比同業慢，可能代表存貨太少而經常缺貨。周轉率低可能代表存貨過時或滯銷，將來或要減值。比較採用不同成本方法的公司時，要先把數字轉換到同一方法：在物價上升時，LIFO 公司的存貨較低，周轉率會被高估。`,
              `High turnover suggests efficient inventory management, but if sales also grow more slowly than peers', the company may be holding too little and running out of stock. Low turnover may mean obsolete or slow-moving stock that could be written down. When comparing companies on different cost methods, convert them to one method first: with rising prices, a LIFO company's low inventory overstates its turnover.`],
        ['p', `附註會披露存貨的成本方法、各類存貨（原材料、在製品、製成品）的帳面值、期內的減值和撥回，以及用作抵押的存貨。製成品大增而原材料減少，可能代表需求轉弱。`,
              `The notes disclose the cost method, carrying amounts by category (raw materials, work in progress, finished goods), write-downs and reversals, and inventory pledged as collateral. A jump in finished goods alongside falling raw materials may signal weakening demand.`],
        ['key', `IFRS 以成本與可變現淨值兩者中的較低者計量存貨，減值可以撥回；US GAAP 的 LIFO 用成本與市價兩者中的較低者，而且不可撥回。存貨周轉率和周轉日數要與同業比較，比較前先統一成本方法。`,
                `IFRS measures inventory at the lower of cost and NRV with reversals allowed; US GAAP LIFO uses the lower of cost or market with no reversals. Compare turnover and days with peers after putting everyone on the same cost method.`]
      ]
    }
  ],
  quiz: [
    [`以下哪一項成本應計入存貨？`, `Which cost should be included in inventory?`,
      [[`生產工人的直接人工`, `Direct labour of production staff`], [`不正常的生產浪費`, `Abnormal production waste`], [`把製成品送到客戶的運費`, `Shipping finished goods to buyers`]], 0,
      `不正常浪費和銷售成本在發生時列作開支。`, `Abnormal waste and selling costs are expensed as incurred.`],
    [`哪一種成本方法不獲 IFRS 容許？`, `Which cost method does IFRS not allow?`,
      [[`先進先出`, `FIFO`], [`後進先出`, `LIFO`], [`加權平均成本`, `Weighted average cost`]], 1,
      `LIFO 只在 US GAAP 下容許。`, `LIFO is allowed only under US GAAP.`],
    [`物價上升時，與 FIFO 比較，LIFO 會令甚麼較高？`, `With rising prices, what is higher under LIFO than under FIFO?`,
      [[`期末存貨`, `Ending inventory`], [`毛利`, `Gross profit`], [`銷貨成本`, `Cost of goods sold`]], 2,
      `LIFO 用最近、較貴的成本計算銷貨成本。`, `LIFO charges recent, dearer costs to cost of goods sold.`],
    [`LIFO 存貨 1,200，LIFO 儲備 300。FIFO 存貨是多少？`, `LIFO inventory is 1,200 and the LIFO reserve 300. What is FIFO inventory?`,
      [[`1,500`, `1,500`], [`900`, `900`], [`1,200`, `1,200`]], 0,
      `FIFO 存貨 = LIFO 存貨 + LIFO 儲備。`, `FIFO inventory = LIFO inventory + LIFO reserve.`],
    [`LIFO 銷貨成本 5,000，LIFO 儲備由 200 增至 260。FIFO 銷貨成本是多少？`, `LIFO cost of goods sold is 5,000 and the LIFO reserve rose from 200 to 260. What is FIFO cost of goods sold?`,
      [[`5,060`, `5,060`], [`4,940`, `4,940`], [`4,740`, `4,740`]], 1,
      `5,000 − (260 − 200) = 4,940。`, `5,000 − (260 − 200) = 4,940.`],
    [`LIFO 清算通常會帶來甚麼結果？`, `What does a LIFO liquidation usually cause?`,
      [[`利潤一次過下降`, `A one-time drop in profit`], [`LIFO 儲備增加`, `A rise in the LIFO reserve`], [`利潤一次過上升`, `A one-time lift in profit`]], 2,
      `舊的低成本存貨層計入銷貨成本。`, `Old, low-cost layers flow into cost of goods sold.`],
    [`IFRS 下存貨已減值，翌年可變現淨值回升，應怎樣處理？`, `Under IFRS, inventory was written down and NRV recovers the next year. What happens?`,
      [[`撥回減值，但不高於原來的成本`, `Reverse the write-down, capped at original cost`], [`不可撥回，維持減值後的帳面值`, `No reversal; it stays at the written-down amount`], [`按新的可變現淨值全數入帳，不設上限`, `Book it at the full new NRV, with no cap at all`]], 0,
      `US GAAP 則不可撥回。`, `US GAAP does not allow a reversal.`],
    [`銷貨成本 7,300，平均存貨 1,000。存貨周轉日數是多少？`, `Cost of goods sold is 7,300 and average inventory 1,000. What are days of inventory on hand?`,
      [[`7.3 日`, `7.3 days`], [`50 日`, `50 days`], [`73 日`, `73 days`]], 1,
      `周轉率 7.3，365 ÷ 7.3 = 50 日。`, `Turnover is 7.3, and 365 ÷ 7.3 = 50 days.`]
  ],
  terms: [
    [`存貨成本`, `Cost of inventories`, `購買、加工和使存貨達到現時地點和狀態的成本。`, `Costs of purchase, conversion and bringing goods to their present state.`],
    [`個別認定法`, `Specific identification`, `按每件貨品的實際成本計算的方法。`, `Using each item's actual cost.`],
    [`先進先出`, `First in, first out (FIFO)`, `假設最早購入的貨品最先賣出。`, `Assuming the oldest items are sold first.`],
    [`後進先出`, `Last in, first out (LIFO)`, `假設最近購入的貨品最先賣出，只限 US GAAP。`, `Assuming the newest items are sold first; US GAAP only.`],
    [`加權平均成本`, `Weighted average cost`, `以平均單位成本計算銷貨成本和存貨。`, `Using the average unit cost for COGS and inventory.`],
    [`定期盤存制`, `Periodic inventory system`, `期末才計算銷貨成本的制度。`, `Working out cost of goods sold at period end.`],
    [`永續盤存制`, `Perpetual inventory system`, `每次銷售時更新存貨和銷貨成本的制度。`, `Updating inventory and COGS at every sale.`],
    [`LIFO 儲備`, `LIFO reserve`, `FIFO 存貨與 LIFO 存貨的差額。`, `The difference between FIFO and LIFO inventory.`],
    [`LIFO 清算`, `LIFO liquidation`, `存貨數量減少，令舊的低成本存貨層計入銷貨成本。`, `Falling quantities sending old, cheap layers into COGS.`],
    [`可變現淨值`, `Net realisable value (NRV)`, `估計售價減完成和銷售的估計成本。`, `Estimated selling price less costs to complete and sell.`],
    [`存貨減值`, `Inventory write-down`, `把存貨帳面值降至可變現淨值。`, `Reducing inventory's carrying amount to NRV.`],
    [`存貨周轉率`, `Inventory turnover`, `銷貨成本 ÷ 平均存貨。`, `Cost of goods sold ÷ average inventory.`],
    [`存貨周轉日數`, `Days of inventory on hand (DOH)`, `365 ÷ 存貨周轉率。`, `365 ÷ inventory turnover.`]
  ]
});
