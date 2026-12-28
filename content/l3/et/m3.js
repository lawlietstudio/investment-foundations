/* CFA Level III · Ethics · LM3 — Standard II: Integrity of Capital Markets (original content; the Standards are paraphrased) */
IF.addModule({
  id: 'l3et3',
  intro: [
    `基金經理手上資金多，消息亦多：公司管理層、貸款人委員會、董事席位、專家網絡。本單元說明何時必須停止交易，以及哪些交易會被視為操縱。`,
    `Portfolio managers have money and access: company executives, creditor committees, board seats, expert networks. This module shows when trading must stop and which trades count as manipulation.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`經理怎樣接觸內幕消息`, `How managers meet inside information`],
      blocks: [
        ['p', `<b>II(A)</b> 禁止利用<b>重大非公開資料</b>行動，或促使他人行動。對資產管理公司，最常見的四個來源：`, `<b>II(A)</b> bars acting, or causing others to act, on <b>material nonpublic information</b>. For asset managers the four usual sources are:`],
        ['tbl', { head: [[`來源`, `Source`], [`風險`, `Risk`], [`做法`, `Practice`]], rows: [
          [[`私人貸款和債權人委員會`, `Private loans and creditor committees`], [`取得公開市場沒有的財務預測`, `Receives forecasts the public lacks`], [`貸款團隊與公開證券團隊隔離；或只收「公開」版資料`, `Wall off the loan team from public securities, or take only the "public side" pack`]],
          [[`董事席位`, `Board seats`], [`知悉未公布的交易`, `Learns of undisclosed deals`], [`列入限制名單`, `Put the stock on the restricted list`]],
          [[`「市場試探」`, `Market sounding`], [`經紀在配股前詢問意向`, `A broker asks about appetite before a placing`], [`先問是否重大非公開；一旦接收便停止交易`, `Ask first if it is material and nonpublic; once received, stop trading`]],
          [[`專家網絡`, `Expert networks`], [`專家透露僱主機密`, `An expert reveals an employer's secrets`], [`合規批核、記錄通話、即時終止`, `Compliance approval, logged calls, end the call at once`]]] }],
        ['p', `<b>拼圖理論</b>：以公開資料和不重大的非公開資料得出重大結論，可以行動。保存工作紀錄。`, `<b>Mosaic theory</b>: a material conclusion built from public and nonmaterial nonpublic information may be acted on. Keep the working papers.`],
        ['ex', `例子：一通電話之後`, `Example: after one call`, `銀行致電基金經理 Niko：「你大額持有的公司，明天會折讓 12% 配股，你有興趣嗎？」Niko 沒有事先同意接收內幕，但現在已知悉。他不可在公布前沽出、買入認沽或告訴同事；應立即通知合規部門，把股票列入限制名單。`, `A bank calls manager Niko: "A company you hold heavily will place shares tomorrow at a 12% discount. Interested?" He hadn't agreed to be told, but now he knows. Until the news is public he can't sell, buy puts or tell colleagues; he must inform compliance and have the stock restricted.`],
        ['key', `不論怎樣得知，只要重大又非公開，就停止交易並通知合規。`, `However you learned it, if it is material and nonpublic, stop trading and tell compliance.`]
      ]
    },
    {
      id: 'l2',
      title: [`操縱市場`, `Market manipulation`],
      blocks: [
        ['p', `<b>II(B)</b> 禁止以誤導他人為<b>目的</b>，扭曲價格或人為增加成交量。基金經理要特別小心期末、流動性低的證券和衍生工具結算日。`, `<b>II(B)</b> bars distorting prices or inflating volume with <b>intent</b> to mislead. Managers should be careful at period ends, in illiquid securities and on derivative settlement days.`],
        ['w', 'sort', { title: [`操縱還是正當交易？`, `Manipulation or legitimate trading?`], cats: [[`操縱`, `Manipulation`], [`正當`, `Legitimate`]], items: [
          [[`季末最後五分鐘買入已重倉的小型股，以推高淨值`, `Buying a heavily held small cap in the last five minutes of the quarter to lift NAV`], 0, [`目的在於扭曲估值。`, `The aim is to distort value.`]],
          [[`因指數調整而在收市競價大量買入`, `Buying heavily in the closing auction because the index changed`], 1, [`為追蹤指數，沒有誤導意圖。`, `It tracks the index with no intent to mislead.`]],
          [[`在網上論壇匿名吹捧剛買入的股票，再沽出`, `Praising a stock anonymously online after buying it, then selling`], 0, [`拉高出貨。`, `This is a pump and dump.`]],
          [[`為稅務原因在年底沽出虧損股票`, `Selling losers at year end for tax reasons`], 1, [`有正當經濟目的。`, `It has a genuine economic purpose.`]],
          [[`兩個受管理帳戶互相買賣以製造成交`, `Trading between two managed accounts to create volume`], 0, [`人為成交。`, `The volume is artificial.`]]] }],
        ['p', `合法的<b>交叉盤</b>（在兩個客戶帳戶之間轉讓）須按公平市價、對雙方均有利、經披露和批准。`, `A proper <b>cross trade</b> between client accounts needs a fair market price, benefit to both sides, disclosure and approval.`],
        ['h3', `公司制度`, `Firm-level safeguards`],
        ['ul', [`資訊隔離、限制名單和觀察名單。`, `監察期末大額交易和估值覆蓋。`, `難以定價的證券由獨立小組估值。`, `員工個人交易預先審批。`], [`Information barriers, restricted and watch lists.`, `Surveillance of large period-end trades and price overrides.`, `Independent pricing of hard-to-value securities.`, `Pre-clearance of staff trades.`]],
        ['key', `大額交易不等於操縱。意圖才是關鍵。`, `Large trades aren't manipulation in themselves. Intent decides.`]
      ]
    }
  ],
  quiz: [
    [`基金同時持有某公司貸款和股票。貸款團隊收到未公布的盈利預測，公司最應：`, `A firm holds a company's loans and shares. The loan team receives an unpublished forecast. The firm should:`, [[`讓股票團隊即時沽出`, `Let the equity team sell at once`], [`以資訊隔離分開兩個團隊`, `Keep the two teams walled off`], [`向所有客戶發送預測`, `Send the forecast to all clients`]], 1, `防止資料流向股票團隊。`, `The information mustn't reach the equity team.`],
    [`哪項最可能屬「重大」資料？`, `Which is most likely "material"?`, [[`未公布的收購出價`, `An unannounced takeover bid`], [`辦公室重新裝修`, `An office refit`], [`食堂更換餐單`, `A new canteen menu`]], 0, `會影響股價。`, `It would move the price.`],
    [`經理由公開年報和工廠參觀推斷盈利將跌，並沽出股票。這是：`, `From annual reports and a factory tour a manager infers falling profit and sells. This is:`, [[`內幕交易`, `Insider trading`], [`市場操縱`, `Market manipulation`], [`拼圖理論，沒有違規`, `Mosaic theory; no violation`]], 2, `只使用公開和不重大資料。`, `Only public and nonmaterial facts were used.`],
    [`在客戶帳戶之間做交叉盤，最重要的條件是：`, `The key condition for a cross trade between clients is:`, [[`公平市價和充分披露`, `A fair price and full disclosure`], [`對大客戶有利`, `That it helps the larger client`], [`在季末進行`, `That it takes place at quarter end`]], 0, `對雙方均須公平。`, `It must be fair to both sides.`],
    [`收到經紀的配股消息後，經理買入認沽期權對沖。這是：`, `After a broker's tip about a placing, a manager buys puts as a hedge. This is:`, [[`正當，因為是對沖`, `Allowed, as it is a hedge`], [`違規，因為利用內幕消息`, `A violation: it acts on inside news`], [`正當，因為沒有沽出股票`, `Allowed, as no shares were sold`]], 1, `衍生工具同樣受限。`, `Derivatives are covered too.`],
    [`操縱市場的關鍵元素是：`, `The key element of market manipulation is:`, [[`交易金額大`, `A large trade`], [`股價有變動`, `A price change`], [`誤導他人的意圖`, `Intent to mislead`]], 2, `規模本身不是問題。`, `Size alone isn't the issue.`]
  ],
  terms: [
    [`重大非公開資料`, `Material nonpublic information`, `會影響價格而未向市場公布的資料。`, `Price-relevant information not yet released to the market.`],
    [`市場試探`, `Market sounding`, `發行前向投資者私下詢問意向。`, `Privately testing investors' appetite before an issue.`],
    [`限制名單`, `Restricted list`, `公司禁止或限制買賣的證券名單。`, `Securities a firm may not trade, or only with limits.`],
    [`交叉盤`, `Cross trade`, `在公司管理的帳戶之間直接轉讓證券。`, `A direct transfer of securities between accounts a firm manages.`],
    [`拉高出貨`, `Pump and dump`, `散播利好消息推高價格後沽出。`, `Talking a price up, then selling.`]
  ]
});
