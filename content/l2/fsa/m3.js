/* CFA Level II · Financial Statement Analysis · LM3 — Multinational Operations (original content) */
IF.addModule({
  id: 'l2fsa3',
  intro: [
    `海外附屬公司以當地貨幣記帳，母公司要把帳目折算成自己的貨幣。用哪個匯率、差額放在哪裏，會改變利潤和比率。本單元說明外幣交易、兩種折算方法、惡性通脹和有機增長分析。`,
    `Foreign subsidiaries keep books in local currency, and the parent must translate them. Which exchange rate is used, and where the difference goes, changes profit and ratios. This module covers foreign currency transactions, the two translation methods, hyperinflation and organic growth.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`三種貨幣和外幣交易`, `Three currencies and foreign currency transactions`],
      blocks: [
        ['ul', [`<b>當地貨幣</b>：附屬公司所在國家的貨幣。`, `<b>功能貨幣</b>：附屬公司主要經營環境所用的貨幣，由管理層判斷：貨品以甚麼貨幣定價、成本以甚麼貨幣支付、資金從何而來。`, `<b>呈報貨幣</b>：母公司報表所用的貨幣。`], [`<b>Local currency</b>: the currency of the country where the subsidiary operates.`, `<b>Functional currency</b>: the currency of its main economic environment, judged by management from how goods are priced, costs paid and funding raised.`, `<b>Presentation currency</b>: the currency of the parent's reports.`]],
        ['p', `以外幣買賣時，由交易日至結算日之間的匯率變動，令公司產生匯兌損益，計入<b>損益</b>，即使在結算前的年結日仍未實現。`, `When a company buys or sells in a foreign currency, exchange rate moves between the transaction and settlement dates create gains or losses, taken to <b>profit or loss</b>, even if unrealised at a year end in between.`],
        ['tbl', { head: [[`敞口`, `Exposure`], [`外幣升值`, `Foreign currency rises`], [`外幣貶值`, `Foreign currency falls`]], rows: [[[`外幣應收款（出口）`, `Receivable (exporter)`], [`收益`, `Gain`], [`虧損`, `Loss`]], [[`外幣應付款（進口）`, `Payable (importer)`], [`虧損`, `Loss`], [`收益`, `Gain`]]] }],
        ['ex', `例子：跨年結的應收款`, `Example: a receivable across a year end`, `加拿大公司 11 月以 100 萬歐元出口貨品，當時 CAD/EUR 1.45。12 月 31 日是 1.48，翌年 1 月收款時是 1.46。第一年確認收益 30,000 加元，第二年確認虧損 20,000 加元，合共收益 10,000 加元。`, `A Canadian company exports goods for EUR 1 million in November at CAD/EUR 1.45. The rate is 1.48 on December 31 and 1.46 when it collects in January. It books a gain of CAD 30,000 in year one and a loss of CAD 20,000 in year two, a net gain of CAD 10,000.`],
        ['warn', `公司可以把匯兌損益放在營運利潤或營運以外的項目，準則沒有規定。比較同業的營運利潤率前，先查看附註。`, `Standards don't say whether these gains belong in operating profit or below it. Check the notes before comparing operating margins.`],
        ['key', `外幣應收款怕外幣貶值，外幣應付款怕外幣升值；交易損益計入利潤，包括未實現部分。`, `Foreign receivables lose when the foreign currency falls and payables when it rises; transaction gains and losses go to profit, even when unrealised.`]
      ]
    },
    {
      id: 'l2',
      title: [`現行匯率法和時態法`, `The current rate and temporal methods`],
      blocks: [
        ['p', `方法由功能貨幣決定。功能貨幣是<b>當地貨幣</b>（附屬公司較獨立）時，用<b>現行匯率法</b>；功能貨幣是<b>母公司的呈報貨幣</b>（附屬公司像母公司的延伸）時，用<b>時態法</b>。`, `The functional currency decides. If it is the <b>local currency</b> (a fairly independent subsidiary), use the <b>current rate method</b>; if it is the <b>parent's presentation currency</b> (an extension of the parent), use the <b>temporal method</b>.`],
        ['tbl', { head: [[`項目`, `Item`], [`現行匯率法`, `Current rate`], [`時態法`, `Temporal`]], rows: [
          [[`現金、應收、應付、負債`, `Cash, receivables, payables, debt`], [`年末`, `Closing`], [`年末`, `Closing`]],
          [[`以成本計的存貨、物業設備`, `Inventory and PP&amp;E at cost`], [`年末`, `Closing`], [`歷史`, `Historical`]],
          [[`股本`, `Share capital`], [`歷史`, `Historical`], [`歷史`, `Historical`]],
          [[`收入、一般費用`, `Revenue, most expenses`], [`平均`, `Average`], [`平均`, `Average`]],
          [[`銷貨成本、折舊`, `COGS, depreciation`], [`平均`, `Average`], [`歷史`, `Historical`]],
          [[`折算差額`, `Translation difference`], [`權益（累計折算調整 CTA）`, `Equity (cumulative translation adjustment)`], [`損益（重新計量損益）`, `Profit or loss (remeasurement)`]],
          [[`風險敞口`, `Exposure`], [`淨資產`, `Net assets`], [`淨貨幣性資產或負債`, `Net monetary assets or liabilities`]]] }],
        ['ex', `例子：現行匯率法的折算調整`, `Example: the current rate adjustment`, `附屬公司年初淨資產 400（當地貨幣），全年利潤 50，沒有派息。匯率由 1.20 跌至 1.10，平均 1.15。年末淨資產 = 450 × 1.10 = 495。期初 400 × 1.20 = 480，加利潤 50 × 1.15 = 57.5，合共 537.5。折算調整 = 495 − 537.5 = −42.5，計入權益。`, `A subsidiary starts with net assets of 400 in local currency, earns 50 and pays no dividend. The rate falls from 1.20 to 1.10, averaging 1.15. Closing net assets are 450 × 1.10 = 495. Opening 400 × 1.20 = 480 plus profit of 50 × 1.15 = 57.5 gives 537.5. The adjustment is 495 − 537.5 = −42.5, taken to equity.`],
        ['w', 'cta', {}],
        ['p', `大部分公司的貨幣性負債多於貨幣性資產，所以在時態法下有<b>淨負債敞口</b>：當地貨幣貶值時產生收益，升值時產生虧損，方向與現行匯率法相反。`, `Most companies have more monetary liabilities than monetary assets, so the temporal method leaves a <b>net liability exposure</b>: a gain when the local currency falls and a loss when it rises, the reverse of the current rate method.`],
        ['h3', `對比率的影響`, `Effects on ratios`],
        ['ul', [`<b>純資產負債表比率</b>（流動比率、負債資產比率）和<b>純損益表比率</b>（毛利率、淨利潤率）在現行匯率法下不變，因為分子分母用同一匯率。`, `<b>混合比率</b>（資產周轉率、ROA）會改變，因為損益表用平均匯率，資產負債表用年末匯率。`, `時態法令大部分比率改變。當地貨幣貶值時，銷貨成本用較舊、較高的匯率，毛利率會低於當地帳目。`], [`<b>Pure balance sheet ratios</b> (current ratio, debt-to-assets) and <b>pure income statement ratios</b> (gross and net margin) are unchanged under the current rate method, because top and bottom use the same rate.`, `<b>Mixed ratios</b> (asset turnover, ROA) change, because the income statement uses the average rate and the balance sheet the closing rate.`, `The temporal method changes most ratios. When the local currency falls, COGS uses an older, higher rate, so gross margin is below the local books.`]],
        ['key', `現行匯率法：全部資產負債用年末匯率，差額入權益。時態法：非貨幣性項目用歷史匯率，差額入損益。淨資產敞口怕當地貨幣貶值。`, `Current rate: all assets and liabilities at the closing rate, difference to equity. Temporal: non-monetary items at historical rates, difference to profit. A net asset exposure loses when the local currency falls.`]
      ]
    },
    {
      id: 'l3',
      title: [`惡性通脹、稅率和增長質素`, `Hyperinflation, tax rates and growth quality`],
      blocks: [
        ['p', `三年累計通脹約達 100%（每年約 26%），就屬惡性通脹。如果仍用年末匯率折算歷史成本，物業設備會幾乎消失，稱為「消失的廠房」問題。兩套準則的解決方法不同：`, `Cumulative inflation of about 100% over three years, or roughly 26% a year, counts as hyperinflation. Translating historical cost at the closing rate would then make PP&amp;E almost vanish, the "disappearing plant" problem. The two standards solve it differently:`],
        ['ul', [`<b>US GAAP</b>：以母公司貨幣作功能貨幣，用時態法。`, `<b>IFRS</b>：先以物價指數把非貨幣性項目重列至年末購買力，再全部以年末匯率折算。持有淨貨幣性負債會得到購買力收益，持有淨貨幣性資產則有虧損，計入損益。`], [`<b>US GAAP</b>: use the parent's currency as functional currency and the temporal method.`, `<b>IFRS</b>: first restate non-monetary items to year-end purchasing power with a price index, then translate everything at the closing rate. Net monetary liabilities bring a purchasing power gain and net monetary assets a loss, in profit or loss.`]],
        ['ex', `例子：每年 26% 的門檻`, `Example: the 26% threshold`, `1.26³ = 2.00，即三年物價加倍。某國過去三年通脹是 30%、28% 和 22%：1.30 × 1.28 × 1.22 = 2.03，累計 103%，已達惡性通脹。`, `1.26³ = 2.00, so prices double in three years. A country with inflation of 30%, 28% and 22% has 1.30 × 1.28 × 1.22 = 2.03, or 103% cumulative, which is hyperinflation.`],
        ['h3', `有效稅率`, `Effective tax rate`],
        ['p', `跨國公司的有效稅率常與本國法定稅率不同，因為各地稅率不同，利潤的地區分佈亦會改變。附註的稅率對帳表會列出「海外業務影響」。如果低稅率地區的利潤佔比下降，或者最低稅制收緊，有效稅率便會上升。`, `A multinational's effective tax rate often differs from its home statutory rate, because rates vary and the mix of profits by country changes. The tax reconciliation in the notes shows the effect of foreign operations. If less profit comes from low-tax places, or minimum tax rules tighten, the effective rate rises.`],
        ['h3', `有機增長`, `Organic growth`],
        ['p', `收入增長可以拆成銷量、價格、收購／出售，以及匯率。只有銷量和價格帶來的<b>有機增長</b>較可持續；匯率帶來的增長不可依賴。`, `Sales growth can be split into volume, price, acquisitions and disposals, and currency. Only <b>organic growth</b> from volume and price is likely to last; growth from currency can't be relied on.`],
        ['ex', `例子：拆開收入增長`, `Example: splitting sales growth`, `公司報告收入增長 9%：銷量 1%、價格 2%、收購 4%、匯率 2%。有機增長只有 3%。如果下年沒有收購，匯率又倒轉 2%，報告增長可能只有 1%。`, `A company reports 9% sales growth: 1% volume, 2% price, 4% acquisitions and 2% currency. Organic growth is only 3%. With no acquisitions next year and a 2% currency reversal, reported growth could be just 1%.`],
        ['key', `惡性通脹：US GAAP 用時態法，IFRS 先按物價重列再以年末匯率折算。分析增長時，剔除收購和匯率，只看有機增長。`, `In hyperinflation US GAAP uses the temporal method, while IFRS restates for prices and then uses the closing rate. Strip out acquisitions and currency to see organic growth.`]
      ]
    }
  ],
  quiz: [
    [`美國公司以日圓進口零件，三個月後付款。期間日圓兌美元升值。結果是？`, `A US company imports parts priced in yen, payable in three months. The yen rises against the dollar meanwhile. The result is:`, [[`計入損益的匯兌虧損`, `A currency loss in profit or loss`], [`計入損益的匯兌收益`, `A currency gain in profit or loss`], [`計入權益的折算調整`, `A translation adjustment in equity`]], 0, `外幣應付款的美元成本上升。`, `The dollar cost of the foreign payable rises.`],
    [`附屬公司的貨品以母公司貨幣定價，資金亦由母公司提供。應用哪種折算方法？`, `A subsidiary prices goods in the parent's currency and is funded by the parent. Which translation method applies?`, [[`現行匯率法`, `Current rate method`], [`時態法`, `Temporal method`], [`按物價指數重列`, `Restatement by price index`]], 1, `功能貨幣是母公司的呈報貨幣。`, `The functional currency is the parent's presentation currency.`],
    [`現行匯率法之下，物業設備以哪個匯率折算？`, `Under the current rate method, at which rate is PP&amp;E translated?`, [[`歷史匯率`, `Historical rate`], [`平均匯率`, `Average rate`], [`年末匯率`, `Closing rate`]], 2, `全部資產和負債都用年末匯率。`, `All assets and liabilities use the closing rate.`],
    [`年初淨資產 200、利潤 40（當地貨幣），沒有股息。匯率：年初 0.50、平均 0.52、年末 0.55。折算調整是多少？`, `Opening net assets are 200 and profit 40 in local currency, with no dividend. Rates are 0.50 opening, 0.52 average and 0.55 closing. What is the translation adjustment?`, [[`+12.0`, `+12.0`], [`+11.2`, `+11.2`], [`−11.2`, `−11.2`]], 1, `240 × 0.55 − 200 × 0.50 − 40 × 0.52 = 132 − 100 − 20.8 = 11.2。`, `240 × 0.55 − 200 × 0.50 − 40 × 0.52 = 132 − 100 − 20.8 = 11.2.`],
    [`附屬公司有淨貨幣性負債，用時態法，當地貨幣貶值。結果是？`, `A subsidiary with net monetary liabilities uses the temporal method and its local currency falls. The result is:`, [[`計入損益的收益`, `A gain in profit or loss`], [`計入損益的虧損`, `A loss in profit or loss`], [`計入權益的虧損`, `A loss in equity`]], 0, `折算後的負債減少。`, `The translated liabilities shrink.`],
    [`現行匯率法之下，哪個比率與當地帳目相同？`, `Which ratio is the same as in the local books under the current rate method?`, [[`資產周轉率`, `Asset turnover`], [`毛利率`, `Gross margin`], [`ROA`, `ROA`]], 1, `分子分母都用平均匯率；其餘兩項混合了兩種匯率。`, `Both parts use the average rate; the other two mix rates.`],
    [`IFRS 之下，惡性通脹地區的附屬公司如何折算？`, `Under IFRS, how is a subsidiary in a hyperinflationary economy translated?`, [[`以時態法重新計量`, `Remeasure with the temporal method`], [`全部項目用歷史匯率`, `Translate all at historical rates`], [`按物價重列，再用年末匯率`, `Restate for prices, then closing rate`]], 2, `時態法是 US GAAP 的做法。`, `The temporal method is the US GAAP approach.`],
    [`報告收入增長 12%，其中收購貢獻 5%，匯率 −2%。有機增長是多少？`, `Reported sales growth is 12%, with 5% from acquisitions and −2% from currency. Organic growth is:`, [[`9%`, `9%`], [`5%`, `5%`], [`15%`, `15%`]], 0, `12 − 5 + 2 = 9%。`, `12 − 5 + 2 = 9%.`]
  ],
  terms: [
    [`功能貨幣`, `Functional currency`, `實體主要經營環境所用的貨幣。`, `The currency of the main economic environment an entity operates in.`],
    [`呈報貨幣`, `Presentation currency`, `財務報表所用的貨幣。`, `The currency in which financial statements are presented.`],
    [`現行匯率法`, `Current rate method`, `全部資產負債以年末匯率折算，差額計入權益。`, `Translating all assets and liabilities at the closing rate, with the difference in equity.`],
    [`時態法`, `Temporal method`, `非貨幣性項目以歷史匯率折算，差額計入損益。`, `Translating non-monetary items at historical rates, with the difference in profit or loss.`],
    [`累計折算調整`, `Cumulative translation adjustment (CTA)`, `現行匯率法累積在權益的折算差額。`, `Translation differences accumulated in equity under the current rate method.`],
    [`有機增長`, `Organic growth`, `不計收購、出售和匯率影響的收入增長。`, `Sales growth excluding acquisitions, disposals and currency.`]
  ]
});
