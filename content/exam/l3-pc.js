/* Mock exam item sets — CFA Level III · Portfolio Construction. Original cases written for this site; not CFA Institute material. */
IF.addCase('l3pc1', {
  title: [`Kestrel 的股票基金`, `Kestrel's equity funds`],
  v: [
    ['p', `Kestrel 資產管理有兩隻股票基金：`, `Kestrel Asset Management runs two equity funds:`],
    ['ul', [`<b>指數基金</b>（20 億元）：平均借出 10% 資產，淨費率 0.8%；每年費用 0.07%。`, `<b>動量基金</b>（3 億元）：每年換手率 350%；基準是大型股綜合指數，但七成持股是中小型股。`], [`<b>Index fund</b> ($2 billion): lends 10% of assets on average at a net 0.8%; annual fee 0.07%.`, `<b>Momentum fund</b> ($300 million): turnover of 350% a year; its benchmark is a broad large-cap index, yet 70% of holdings are mid- and small-caps.`]],
    ['p', `一家成分公司下月表決合併建議。指數基金持有的股票有一半已借出。合規主任問應否收回。`, `A constituent votes next month on a merger. Half of the index fund's shares in it are on loan, and compliance asks whether to recall them.`]
  ],
  qs: [
    [`證券借出每年為指數基金增加回報：`, `Securities lending adds to the index fund's yearly return:`, [[`0.80%`, `0.80%`], [`0.08%`, `0.08%`], [`0.01%`, `0.01%`]], 1, `10% × 0.8%，足以抵銷費用。`, `10% × 0.8%, enough to cover the fee.`],
    [`如要就合併投票，指數基金應：`, `To vote on the merger, the index fund should:`, [[`收回借出的股票`, `Recall the shares on loan`], [`毋須行動，投票權仍屬基金`, `Do nothing; it keeps the vote`], [`要求借方披露身分`, `Ask who the borrower is`]], 0, `借出期間失去投票權。`, `The vote passes with the loan.`],
    [`動量基金最可能面對：`, `The momentum fund most likely faces:`, [[`較低隱藏成本，因為提供流動性`, `Low hidden costs, as it supplies liquidity`], [`沒有交易成本`, `No trading costs`], [`較高隱藏成本，因為需要流動性`, `High hidden costs, as it demands liquidity`]], 2, `追價加上高換手。`, `It chases prices with high turnover.`],
    [`動量基金的基準：`, `The momentum fund's benchmark is:`, [[`不合適，未能反映投資範圍`, `Unsuitable: it doesn't match its universe`], [`合適，因為是知名指數`, `Suitable, being a well-known index`], [`合適，因為較易跑贏`, `Suitable, being easier to beat`]], 0, `持股以中小型股為主。`, `Its holdings are mainly mid- and small-caps.`]
  ]
});
IF.addCase('l3pc2', {
  title: [`Brook 保險的債券組合`, `Brook Insurance's bonds`],
  v: [
    ['p', `Brook 保險的債券經理 Omar Haddad 準備一年期展望：票息收入 4.0%，滾動回報 0.3%，修正存續期 6，凸性 50；預期基準孳息率下降 0.25%，息差擴闊 0.10%，信用損失 0.15%，沒有外幣。`, `Omar Haddad, bond manager at Brook Insurance, prepares a one-year outlook: coupon income 4.0%, rolldown 0.3%, modified duration 6, convexity 50; benchmark yields should fall 0.25%, spreads widen 0.10% and credit losses be 0.15%, with no foreign currency.`],
    ['p', `他亦建議以 30% 槓桿（借入額佔自有資金 30%）投資於孳息 5% 的債券，借貸成本 4%。另外，公司須在未來六年支付金額確定的賠償，法律上必須履行，管理層最重視確保支付。`, `He also proposes leverage of 30% (borrowing equal to 30% of equity) in bonds yielding 5%, with funding at 4%. Separately, the firm owes fixed settlement payments over the next six years; they are legally binding and management's priority is certainty of payment.`]
  ],
  qs: [
    [`預期一年回報最接近：`, `The expected one-year return is closest to:`, [[`5.1%`, `5.1%`], [`4.3%`, `4.3%`], [`3.2%`, `3.2%`]], 0, `4.3 + 1.52 − 0.60 − 0.15 = 5.07%。`, `4.3 + 1.52 − 0.60 − 0.15 = 5.07%.`],
    [`槓桿組合的預期回報是：`, `The leveraged portfolio's expected return is:`, [[`5.0%`, `5.0%`], [`5.3%`, `5.3%`], [`6.5%`, `6.5%`]], 1, `5 + 0.3 × 1。`, `5 + 0.3 × 1.`],
    [`就固定賠償，最合適的策略是：`, `For the settlement payments the best strategy is:`, [[`主動總回報管理`, `Active total return management`], [`增強指數`, `Enhanced indexing`], [`現金流匹配`, `Cash flow matching`]], 2, `款項固定、法定，並重視確定性。`, `The payments are fixed, legal, and certainty is the priority.`],
    [`改用同等存續期的階梯組合代替子彈組合，最可能：`, `Replacing a bullet with a ladder of equal duration most likely:`, [[`提高凸性並分散再投資風險`, `Raises convexity and spreads reinvestment risk`], [`消除所有利率風險`, `Removes all interest rate risk`], [`降低凸性並集中再投資風險`, `Lowers convexity and concentrates reinvestment`]], 0, `現金流分散於不同到期日。`, `Cash flows are spread across maturities.`]
  ]
});
IF.addCase('l3pc3', {
  title: [`Harcourt 基金會的另類投資`, `Harcourt's alternatives`],
  v: [
    ['p', `Harcourt 基金會資產 4 億元，私募基金佔 22%，目標 30%。投資主任 Mira Sen 剛向一隻新基金承諾 4,000 萬元：第一年催繳率 25%，第二年 40%，按未繳餘額計。`, `The Harcourt Foundation has $400 million, 22% in private funds against a 30% target. Investment officer Mira Sen has just committed $40 million to a new fund that calls 25% in year 1 and 40% in year 2, each on the unpaid balance.`],
    ['p', `委員 Jon 說：「私募股權與上市股票的歷史相關系數只有 0.4，波幅亦較低，所以是最佳分散工具。」委員 Ling 說：「我們的主要風險，是二十年內達不到實質 5% 的回報目標。」`, `Member Jon says: "Private equity's historical correlation with listed equity is only 0.4 and its volatility is lower, so it is our best diversifier." Member Ling says: "Our main risk is failing to earn 5% real over twenty years."`]
  ],
  qs: [
    [`第二年的催繳額是：`, `The capital call in year 2 is:`, [[`1,600 萬元`, `$16 million`], [`1,200 萬元`, `$12 million`], [`1,000 萬元`, `$10 million`]], 1, `40% ×（4,000 − 1,000）。`, `40% × (40 − 10).`],
    [`Jon 的說法最主要的問題是：`, `The main problem with Jon's claim is that:`, [[`估值平滑低估相關性和波幅`, `Smoothed values understate correlation and risk`], [`私募股權沒有歷史數據`, `Private equity has no historical data`], [`相關系數 0.4 即完全相關`, `A correlation of 0.4 is perfect`]], 0, `反平滑後與上市股票高度相關。`, `Once unsmoothed it is closely tied to listed equity.`],
    [`按 Ling 的風險定義，下列哪項最合適？`, `Given Ling's definition of risk, which fits best?`, [[`大量增持短期國債`, `Add heavily to short-term bills`], [`全部持有現金`, `Hold only cash`], [`保留較高的長期增長資產`, `Keep more long-term growth assets`]], 2, `低孳息資產增加長期不達標的機率。`, `Low-yielding assets raise the chance of long-run shortfall.`],
    [`要達到並維持 30% 的目標，Mira 最應：`, `To reach and hold 30%, Mira should:`, [[`分多年持續作承諾`, `Commit steadily over several years`], [`今年一次過承諾 30%`, `Commit the full 30% this year`], [`等現有基金全部結束`, `Wait until existing funds end`]], 0, `年份分散，並配合分派和催繳節奏。`, `This diversifies vintages and suits the pace of calls and payouts.`]
  ]
});
IF.addCase('l3pc4', {
  title: [`Novak 夫婦`, `The Novaks`],
  v: [
    ['p', `Novak 夫婦均 60 歲，今年退休。資產：可投資金融資產 260 萬元，自住物業 90 萬元。每年稅後需要 13 萬元（按今日價值計，隨通脹上升），其中 5 萬元由已計稅並隨通脹調整的公營退休金支付。他們承諾三個月內資助女兒置業 20 萬元。通脹 2%，平均稅率 20%。`, `The Novaks, both 60, retire this year. They have $2.6 million of investable assets and a home worth $900,000. They need $130,000 a year after tax in today's money, of which $50,000 comes from an inflation-linked state pension, after tax. They have promised their daughter $200,000 for a home within three months. Inflation is 2% and their average tax rate 20%.`],
    ['p', `Novak 先生曾在股災後全數沽出股票，多年沒有重新投資。他說想「盡量增長」。`, `Mr Novak once sold all his shares after a crash and stayed out for years. He says he wants "as much growth as possible".`]
  ],
  qs: [
    [`維持實質資本所需的稅前名義回報最接近：`, `The pre-tax nominal return needed to preserve real capital is closest to:`, [[`5.3%`, `5.3%`], [`6.7%`, `6.7%`], [`7.9%`, `7.9%`]], 1, `8 ÷ 240 = 3.33%；+2% = 5.33%；÷ 0.8 = 6.7%。`, `80 ÷ 2,400 = 3.33%; plus 2% = 5.33%; ÷ 0.8 = 6.7%.`],
    [`Novak 先生承受風險的意願最可能是：`, `Mr Novak's willingness to take risk is most likely:`, [[`高，因為他想要增長`, `High, as he wants growth`], [`高，因為他曾買股票`, `High, as he has owned shares`], [`低於他口頭所說`, `Lower than he says`]], 2, `行為較言語可信。`, `Behaviour speaks louder than words.`],
    [`給女兒的 20 萬元應：`, `The $200,000 for their daughter should be:`, [[`以現金或短期工具持有`, `Held in cash or short-term instruments`], [`投資於股票基金`, `Invested in an equity fund`], [`由出售自住物業支付`, `Raised by selling the home`]], 0, `三個月內確定支付。`, `It is a certain payment within three months.`],
    [`他們的投資年期最適合描述為：`, `Their time horizon is best described as:`, [[`短期，因為已退休`, `Short, as they have retired`], [`長期，可能超過 25 年`, `Long, perhaps over 25 years`], [`永久`, `Perpetual`]], 1, `要考慮長壽風險。`, `Longevity risk must be considered.`]
  ]
});
IF.addCase('l3pc5', {
  title: [`三個機構`, `Three institutions`],
  v: [
    ['p', `顧問公司比較三個客戶：`, `A consultant compares three clients:`],
    ['ul', [`<b>Titan 汽車退休計劃（DB）</b>：供款率 82%；發起人負債高；四成成員已退休；可選擇一次過提取；組合有 12% 在汽車及相關股票。`, `<b>Elm 學院捐贈基金</b>：去年支出 2,000 萬元；混合規則：60% 按上年支出加通脹（2.5%），40% 按三年平均市值 4.5 億元的 4.5%。`, `<b>Union 銀行</b>：資產是股本的 11 倍；資產存續期 2.0；負債存續期 1.6；Δi/Δy = 1。`], [`<b>Titan Motors pension plan (DB)</b>: 82% funded; indebted sponsor; 40% of members retired; lump sums allowed; 12% of assets in car makers and related stocks.`, `<b>Elm College endowment</b>: spent $20 million last year; hybrid rule: 60% on last year's spending plus inflation (2.5%), 40% on 4.5% of the three-year average value of $450 million.`, `<b>Union Bank</b>: assets 11 times equity; asset duration 2.0; liability duration 1.6; Δi/Δy = 1.`]]
  ],
  qs: [
    [`Titan 計劃的風險承受力最適合描述為：`, `Titan's risk tolerance is best described as:`, [[`低`, `Low`], [`中等`, `Moderate`], [`高，因為須追回差額`, `High, to close the gap`]], 0, `各項因素都不利。`, `Every factor is unfavourable.`],
    [`Titan 最應先作哪項改變？`, `Which change should Titan make first?`, [[`借貸以提高預期回報`, `Borrow to raise expected return`], [`減持汽車相關股票`, `Cut car-related stocks`], [`增加私募股權`, `Add private equity`]], 1, `與發起人業務高度相關。`, `They are highly correlated with the sponsor.`],
    [`Elm 學院下年的支出最接近：`, `Elm's spending next year is closest to:`, [[`2,050 萬元`, `$20.5 million`], [`2,025 萬元`, `$20.25 million`], [`2,040 萬元`, `$20.4 million`]], 2, `0.6 × 2,050 + 0.4 × 2,025 = 2,040。`, `0.6 × 20.5 + 0.4 × 20.25 = 20.4.`],
    [`利率上升 1%，Union 銀行的股本價值約：`, `If rates rise 1%, Union Bank's equity value changes by about:`, [[`−6.0%`, `−6.0%`], [`−0.4%`, `−0.4%`], [`−22.0%`, `−22.0%`]], 0, `11 × 2 − 10 × 1.6 = 6。`, `11 × 2 − 10 × 1.6 = 6.`]
  ]
});
IF.addCase('l3pc6', {
  title: [`檢討一次交易`, `Reviewing a trade`],
  v: [
    ['p', `基金經理決定買入 20,000 股 Zeta，當時價格 25.00 元。訂單到達市場時 25.05；成交 15,000 股，平均 25.15；收市 25.60，餘數取消。費用 300 元。`, `A manager decides to buy 20,000 shares of Zeta at $25.00. The price is 25.05 on arrival; 15,000 fill at an average of 25.15; the close is 25.60 and the rest is cancelled. Fees are $300.`],
    ['p', `市場監察部同日發現：交易員 X 在賣方掛出六張大額沽單，令價格下跌，買入 5,000 股後立即撤回全部沽單。交易員 Y 的做市程式每秒更新報價數十次。`, `The same day surveillance notes that trader X posted six large sell orders, bought 5,000 shares as the price fell and at once cancelled all the sells. Trader Y's market-making program updates its quotes dozens of times a second.`]
  ],
  qs: [
    [`執行落差總額是：`, `Total implementation shortfall is:`, [[`2,550 元`, `$2,550`], [`5,550 元`, `$5,550`], [`5,250 元`, `$5,250`]], 1, `750 + 1,500 + 3,000 + 300。`, `750 + 1,500 + 3,000 + 300.`],
    [`最大的成本來源是：`, `The largest cost was:`, [[`延誤`, `Delay`], [`市場衝擊`, `Market impact`], [`機會成本`, `Opportunity cost`]], 2, `0.60 × 5,000 = 3,000。`, `0.60 × 5,000 = $3,000.`],
    [`交易員 X 的行為是：`, `Trader X's conduct is:`, [[`分層掛單，屬濫用`, `Layering, an abuse`], [`正當的做市活動`, `Legitimate market making`], [`止蝕獵殺`, `Gunning the market`]], 0, `掛出無意成交的訂單誤導他人。`, `The sells were never meant to trade and misled others.`],
    [`交易員 Y 的行為：`, `Trader Y's conduct:`, [[`是幌騙，因為頻密撤單`, `Is spoofing, given the cancellations`], [`屬正常報價管理`, `Is normal quote management`], [`違反時間優先規則`, `Breaks time priority`]], 1, `隨市況更新，願意成交。`, `Quotes track the market and are open to trade.`]
  ]
});
IF.addCase('l3pc7', {
  title: [`Norvane 國家基金`, `The Norvane National Fund`],
  v: [
    ['p', `Norvane 國以天然氣出口為主要收入，國家基金正研究兩個直接投資：(1) 收購外國液化天然氣終站三成股權；(2) 收購一間農業公司，該公司近年因徵用土地與原住民發生糾紛。`, `Norvane lives on natural gas exports. Its national fund is studying two direct investments: (1) a 30% stake in a foreign liquefied gas terminal; and (2) an agricultural company in dispute with an indigenous community over land it took.`],
    ['p', `基金的風險部每日計算上市資產的 VaR，風險主管向投資總監匯報。直接投資由提案團隊自行評估風險。`, `The risk team computes daily VaR on listed assets, and its head reports to the investment chief. Deal teams rate the risk of their own direct investments.`]
  ],
  qs: [
    [`投資 (1) 對基金最主要的問題是：`, `The main problem with investment 1 for this fund is:`, [[`流動性過高`, `Too much liquidity`], [`利率風險過低`, `Too little rate risk`], [`與國家收入高度相關`, `Its link to national income`]], 2, `兩者同受天然氣價格影響。`, `Both depend on the gas price.`],
    [`投資 (2) 的土地糾紛最直接屬於：`, `The land dispute in investment 2 is most directly:`, [[`社會風險`, `A social risk`], [`轉型風險`, `A transition risk`], [`模型風險`, `A model risk`]], 0, `可引起訴訟、停工和聲譽損失。`, `It may bring lawsuits, stoppages and reputational loss.`],
    [`如仍想進行投資 (2)，最佳做法是：`, `If the fund still wants investment 2, it is best to:`, [[`先完成收購，再與社區對話`, `Buy first, then talk to the community`], [`把解決糾紛列為先決條件`, `Make settling the dispute a condition`], [`不披露糾紛，以免影響價格`, `Keep the dispute quiet to protect the price`]], 1, `簽約前談判力最大。`, `Bargaining power is greatest before signing.`],
    [`哪項是風險管理制度的強項？`, `Which is a strength of the risk system?`, [[`上市資產每日計算 VaR`, `Daily VaR on listed assets`], [`風險主管的匯報安排`, `The risk head's reporting line`], [`提案團隊自行評級`, `Deal teams rating their own deals`]], 0, `其餘兩項都損害獨立性。`, `The other two undermine independence.`]
  ]
});
