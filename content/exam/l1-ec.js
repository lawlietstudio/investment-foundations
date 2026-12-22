/* Mock exam bank — CFA Level I · Economics. Original questions written for this site; not CFA Institute material.
   Format, as in module quizzes: [question zh, question en, [[option zh, option en] × 3], answer index, explanation zh, explanation en] */
IF.addExam('ec1', [
  [`產品價格是 8 元，平均可變成本 7 元，平均總成本 10 元。短期內公司應該怎樣做？`, `A product sells for $8, average variable cost is $7 and average total cost is $10. What should the firm do in the short run?`,
    [[`繼續營運，因為價格足以應付可變成本`, `Keep operating, since price covers variable cost`], [`立即停產，因為價格低於平均總成本`, `Shut down at once, since price is below average total cost`], [`增加產量，直至價格等於平均總成本`, `Raise output until price equals average total cost`]], 0,
    `短期內只要價格高於平均可變成本，繼續營運可以收回部分固定成本；長期而言，價格低於平均總成本則應退出。`, `In the short run, a price above average variable cost lets the firm recover part of its fixed costs by operating; in the long run, a price below average total cost means exiting.`],
  [`以下哪項最能描述壟斷競爭市場？`, `Which best describes monopolistic competition?`,
    [[`很多公司出售有差異的產品，進入門檻低`, `Many firms selling differentiated products, with easy entry`], [`少數互相影響的公司，進入門檻高`, `A few interdependent firms, with high entry barriers`], [`只有一家公司，而且沒有相近的替代品`, `A single firm with no close substitutes`]], 0,
    `壟斷競爭有很多公司、產品有差異、進入容易；少數互相影響的公司是寡頭壟斷，只有一家是壟斷。`, `Monopolistic competition has many firms, differentiated products and easy entry; a few interdependent firms is oligopoly, and a single firm is monopoly.`],
  [`一個行業四家公司的市場佔有率分別是 40%、30%、20% 和 10%。赫芬達爾-赫希曼指數（HHI）是多少？`, `Four firms in an industry have market shares of 40%, 30%, 20% and 10%. What is the Herfindahl–Hirschman Index (HHI)?`,
    [[`3,000`, `3,000`], [`2,900`, `2,900`], [`100`, `100`]], 0,
    `HHI = 40² + 30² + 20² + 10² = 1,600 + 900 + 400 + 100 = 3,000。2,900 只計最大三家，100 是佔有率的總和。`, `HHI = 40² + 30² + 20² + 10² = 1,600 + 900 + 400 + 100 = 3,000. 2,900 counts only the top three, and 100 is the sum of the shares.`]
]);
IF.addExam('ec2', [
  [`以下哪一項通常是領先經濟指標？`, `Which of these is usually a leading economic indicator?`,
    [[`新建住宅的建築許可數目`, `Building permits for new housing`], [`平均失業持續時間`, `Average duration of unemployment`], [`工業生產指數`, `The industrial production index`]], 0,
    `建築許可先於實際建屋活動；平均失業持續時間是滯後指標，工業生產是同步指標。`, `Building permits come before actual construction; the average duration of unemployment is a lagging indicator and industrial production a coincident one.`],
  [`與商業周期相比，信貸周期一般有甚麼特點？`, `Compared with business cycles, what are credit cycles generally like?`,
    [[`較長而且波幅較大`, `Longer and deeper`], [`較短而且波幅較小`, `Shorter and milder`], [`長度和波幅完全相同`, `Exactly the same in length and depth`]], 0,
    `信貸擴張和收縮與資產價格（尤其是房地產）互相推動，所以信貸周期通常較長、較深。`, `Credit expansion and contraction feed on asset prices, especially property, so credit cycles tend to be longer and deeper.`],
  [`以下哪種情況最常見於商業周期的高峰附近？`, `Which is most typical near the peak of a business cycle?`,
    [[`通脹上升，中央銀行收緊貨幣政策`, `Rising inflation and tightening monetary policy`], [`失業率急升，通脹迅速回落`, `Sharply rising unemployment and falling inflation`], [`產能大量閒置，企業削減投資`, `Lots of idle capacity and falling investment`]], 0,
    `高峰時產能吃緊、通脹上升，央行傾向收緊；另外兩項較常見於收縮期和谷底。`, `At the peak capacity is tight and inflation rises, so central banks tend to tighten; the other two are more typical of contraction and the trough.`]
]);
IF.addExam('ec3', [
  [`邊際消費傾向是 0.8，稅率是 25%。財政乘數約是多少？`, `The marginal propensity to consume is 0.8 and the tax rate is 25%. What is the fiscal multiplier?`,
    [[`2.5`, `2.5`], [`5.0`, `5.0`], [`1.25`, `1.25`]], 0,
    `乘數 = 1 ÷ [1 − 0.8 × (1 − 0.25)] = 1 ÷ 0.4 = 2.5。5.0 忽略了稅收的漏出。`, `Multiplier = 1 ÷ [1 − 0.8 × (1 − 0.25)] = 1 ÷ 0.4 = 2.5. 5.0 ignores the leakage through taxes.`],
  [`以下哪一項屬於自動穩定器？`, `Which of these is an automatic stabiliser?`,
    [[`累進所得稅和失業救濟金`, `Progressive income tax and unemployment benefits`], [`國會通過的新基建開支計劃`, `A new infrastructure bill passed by parliament`], [`中央銀行在公開市場買入債券`, `The central bank buying bonds in the open market`]], 0,
    `自動穩定器不需新的政策決定，會隨經濟情況自動調節；新開支計劃是酌情政策，買債是貨幣政策。`, `Automatic stabilisers adjust with the economy without new decisions; a spending bill is discretionary policy and bond buying is monetary policy.`],
  [`立法機關需要時間討論和通過一項開支法案。這屬於哪一種財政政策時滯？`, `A legislature takes time to debate and pass a spending bill. Which fiscal policy lag is this?`,
    [[`行動時滯`, `Action lag`], [`認知時滯`, `Recognition lag`], [`影響時滯`, `Impact lag`]], 0,
    `認知時滯是察覺問題需要的時間，行動時滯是作出和通過決定的時間，影響時滯是政策發揮作用的時間。`, `The recognition lag is the time to notice a problem, the action lag the time to decide and pass a measure, and the impact lag the time for it to take effect.`]
]);
IF.addExam('ec4', [
  [`中央銀行在公開市場買入政府債券，一般會有甚麼影響？`, `What is the usual effect of a central bank buying government bonds in the open market?`,
    [[`銀行儲備增加，利率下降`, `Bank reserves rise and interest rates fall`], [`銀行儲備減少，利率上升`, `Bank reserves fall and interest rates rise`], [`政府的財政赤字自動減少`, `The government's deficit shrinks automatically`]], 0,
    `買債向銀行體系注入儲備，壓低利率，屬擴張性操作。`, `Buying bonds adds reserves to the banking system and pushes rates down: an expansionary operation.`],
  [`經濟的趨勢增長率是 2%，通脹目標是 2%，政策利率是 5%。貨幣政策的取態是甚麼？`, `Trend growth is 2%, the inflation target is 2% and the policy rate is 5%. What is the stance of monetary policy?`,
    [[`緊縮`, `Contractionary`], [`擴張`, `Expansionary`], [`中性`, `Neutral`]], 0,
    `中性名義利率約等於趨勢增長加通脹目標，即 4%；政策利率高於中性利率屬緊縮。`, `The neutral nominal rate is about trend growth plus the inflation target, 4%; a policy rate above it is contractionary.`],
  [`政策利率已接近零，再減息的作用很小。中央銀行可以採用甚麼工具？`, `With the policy rate near zero and further cuts doing little, what tool can a central bank use?`,
    [[`量化寬鬆，即大規模買入資產`, `Quantitative easing: large-scale asset purchases`], [`提高銀行的存款準備金率`, `Raising banks' reserve requirements`], [`在公開市場大量出售政府債券`, `Selling government bonds heavily in the market`]], 0,
    `量化寬鬆透過買入債券壓低較長期的利率；另外兩項都是收緊措施。`, `Quantitative easing pushes down longer-term rates by buying bonds; the other two tighten policy.`]
]);
IF.addExam('ec5', [
  [`一個國家以保護主義追求本國利益，並盡量避免參與國際協議。它最符合哪種描述？`, `A country pursues its own interests through protectionism and avoids international agreements where it can. Which description fits best?`,
    [[`民族主義而且不合作`, `Nationalist and non-cooperative`], [`全球化而且合作`, `Globalist and cooperative`], [`全球化但不合作`, `Globalist but non-cooperative`]], 0,
    `保護主義和避免國際協議，反映民族主義和不合作的取向。`, `Protectionism and avoiding international agreements reflect a nationalist, non-cooperative stance.`],
  [`凍結另一國存放在海外的中央銀行儲備，屬於哪類地緣政治工具？`, `Freezing another country's central bank reserves held abroad is which kind of geopolitical tool?`,
    [[`金融工具`, `A financial tool`], [`國家安全工具`, `A national security tool`], [`貿易工具`, `A trade tool`]], 0,
    `金融工具包括凍結資產、限制資金流動和貨幣措施；國家安全工具涉及軍事等手段。`, `Financial tools include asset freezes, capital flow restrictions and currency measures; national security tools involve military and similar means.`],
  [`一場突如其來、事前難以預料的戰爭，屬於哪類地緣政治風險？`, `A sudden war that was hard to foresee is which type of geopolitical risk?`,
    [[`外生風險`, `Exogenous risk`], [`事件風險`, `Event risk`], [`主題風險`, `Thematic risk`]], 0,
    `事件風險按已知時間表發生（例如選舉），外生風險是突發的，主題風險則長期持續（例如網絡攻擊、氣候）。`, `Event risk follows a known timetable (such as elections), exogenous risk is sudden, and thematic risk persists over time (such as cyberattacks or climate).`]
]);
IF.addExam('ec6', [
  [`甲國每名工人可生產 10 件工具或 5 件零件；乙國每名工人可生產 4 件工具或 4 件零件。哪個國家在零件方面有比較優勢？`, `In Country A a worker can make 10 tools or 5 parts; in Country B, 4 tools or 4 parts. Which country has the comparative advantage in parts?`,
    [[`乙國，因為每件零件的機會成本較低`, `B, as its opportunity cost per part is lower`], [`甲國，因為每名工人生產的零件較多`, `A, as each worker makes more parts`], [`兩國都沒有比較優勢`, `Neither country has one`]], 0,
    `每件零件的機會成本：甲國 2 件工具，乙國 1 件工具，所以乙國有比較優勢；甲國只是有絕對優勢。`, `The opportunity cost of a part is 2 tools in A and 1 tool in B, so B has the comparative advantage; A merely has the absolute advantage.`],
  [`一個小型進口國徵收關稅，以下哪一項是它的影響？`, `What is an effect of a tariff imposed by a small importing country?`,
    [[`本地生產商得益，消費者受損`, `Domestic producers gain and consumers lose`], [`消費者因價格下降而得益`, `Consumers gain from lower prices`], [`進口數量因而增加`, `The volume of imports increases`]], 0,
    `關稅令本地價格上升，生產商增產得益，消費者受損，進口減少，並產生無謂損失。`, `A tariff raises the domestic price, so producers gain, consumers lose, imports fall and a deadweight loss arises.`],
  [`關稅同盟比自由貿易區多了甚麼？`, `What does a customs union add to a free trade area?`,
    [[`對非成員國的共同對外關稅`, `A common external tariff on non-members`], [`勞工和資本的自由流動`, `Free movement of labour and capital`], [`共同的貨幣`, `A common currency`]], 0,
    `勞工和資本自由流動是共同市場的特點，共同貨幣則屬於貨幣聯盟。`, `Free movement of labour and capital marks a common market, and a common currency belongs to a monetary union.`]
]);
IF.addExam('ec7', [
  [`以每美元兌加元報價的名義匯率上升 5%；同期美國物價上升 2%，加拿大物價上升 3%。以加元為本國貨幣，實質匯率約變動多少？`, `The nominal rate quoted in CAD per USD rises 5%; US prices rise 2% and Canadian prices 3%. With CAD as the domestic currency, roughly how does the real rate change?`,
    [[`上升 4%`, `Up 4%`], [`上升 6%`, `Up 6%`], [`上升 5%`, `Up 5%`]], 0,
    `實質匯率 = 名義匯率 × 外國物價 ÷ 本國物價，變動約為 5% + 2% − 3% = 4%。`, `Real rate = nominal rate × foreign prices ÷ domestic prices, so it changes by about 5% + 2% − 3% = 4%.`],
  [`以下哪一方屬於外匯市場的賣方？`, `Which participant is on the sell side of the FX market?`,
    [[`大型交易銀行`, `A large dealing bank`], [`對沖基金`, `A hedge fund`], [`出口商`, `An exporter`]], 0,
    `賣方主要是提供報價的交易銀行；對沖基金、企業和其他投資者屬於買方。`, `The sell side is mainly dealing banks that make prices; hedge funds, companies and other investors are on the buy side.`],
  [`香港的聯繫匯率制度以美元儲備按固定匯率支持貨幣基礎。這屬於哪種匯率制度？`, `Hong Kong's linked exchange rate system backs the monetary base with US dollar reserves at a fixed rate. What kind of regime is this?`,
    [[`貨幣發行局制度`, `A currency board`], [`自由浮動`, `A free float`], [`爬行釘住`, `A crawling peg`]], 0,
    `貨幣發行局以外匯儲備全數支持本地貨幣，並承諾按固定匯率兌換。`, `A currency board fully backs the local currency with foreign reserves and promises to convert it at a fixed rate.`]
]);
IF.addExam('ec8', [
  [`1 美元兌 1.36 加元，1 美元兌 150 日圓。1 加元兌多少日圓？`, `One US dollar buys 1.36 Canadian dollars or 150 yen. How many yen does one Canadian dollar buy?`,
    [[`110.29`, `110.29`], [`204.00`, `204.00`], [`0.0091`, `0.0091`]], 0,
    `150 ÷ 1.36 = 110.29 日圓。204.00 錯誤地把兩者相乘，0.0091 是倒數。`, `150 ÷ 1.36 = 110.29 yen. 204.00 wrongly multiplies the two, and 0.0091 is the inverse.`],
  [`即期匯率是每美元 1.3600 加元，一年期加元利率 3%，美元利率 4%。按利率平價，一年期遠期匯率約是多少？`, `The spot rate is CAD 1.3600 per USD, the one-year CAD rate is 3% and the USD rate 4%. Under interest rate parity, what is the one-year forward rate?`,
    [[`1.3469`, `1.3469`], [`1.3732`, `1.3732`], [`1.3600`, `1.3600`]], 0,
    `F = 1.3600 × 1.03 ÷ 1.04 = 1.3469；報價貨幣（加元）的利率放在分子。1.3732 把兩個利率倒轉了。`, `F = 1.3600 × 1.03 ÷ 1.04 = 1.3469, with the price currency's (CAD) rate on top. 1.3732 has the two rates the wrong way round.`],
  [`上題中，美元的遠期匯率低於即期匯率（遠期折讓）。原因是甚麼？`, `In the previous question, the US dollar trades at a forward discount. Why?`,
    [[`美元的利率高於加元的利率`, `USD interest rates are higher than CAD rates`], [`加元的利率高於美元的利率`, `CAD interest rates are higher than USD rates`], [`市場預期美元將來必定升值`, `The market is sure the USD will rise`]], 0,
    `利率較高的貨幣在遠期市場折讓，抵銷利息的差距，令兩邊沒有套利機會。`, `The higher-interest currency trades at a forward discount, offsetting the interest gap so there is no arbitrage.`]
]);
