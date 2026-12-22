/* CFA Level I · Equities · LM4 — Sources of Equity Returns (original content) */
IF.addModule({
  id: 'eq4',
  intro: [
    `股票投資者的回報來自兩部分：股價變動和公司分派的現金。本單元介紹股息的種類和政策，比較股份回購、股票分拆和合股，說明派息的時間表，最後計算價格回報和總回報。`,
    `Equity investors earn returns from two sources: price changes and cash the company distributes. This module covers types of dividends and dividend policy, compares share repurchases, stock splits and reverse splits, explains the dividend timeline, and finishes by calculating price return and total return.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`股息`, `Dividends`],
      blocks: [
        ['tbl', {
          head: [[`種類`, `Type`], [`特點`, `Features`]],
          rows: [
            [[`定期現金股息`, `Regular cash dividend`], [`按季、半年或每年派發，公司通常盡量維持或逐步提高`, `Paid quarterly, half-yearly or yearly; companies try to maintain or slowly raise it`]],
            [[`特別股息`, `Special (extra) dividend`], [`一次性派發，例如出售資產或盈利特別好之後`, `A one-off payment, such as after an asset sale or an exceptional year`]],
            [[`清盤股息`, `Liquidating dividend`], [`公司結束業務或出售部分業務時，把資本退還股東`, `Capital returned when a company winds up or sells part of its business`]],
            [[`股票股息`, `Stock dividend`], [`以新股代替現金派發；股東持股比例和總價值不變，只是股數增加、每股價格下降`, `New shares instead of cash; holdings' proportion and total value are unchanged, with more shares at a lower price each`]]
          ]
        }],
        ['p', `股息政策大致分為三種：穩定股息政策（每年股息平穩，增長跟隨長期盈利）、固定派息比率政策（股息按盈利的固定比例派發，所以隨盈利波動），以及剩餘股息政策（先滿足投資需要，剩餘的現金才派息）。由於管理層較了解公司前景，而且不想日後削減股息，提高股息常被視為對未來盈利有信心的訊號，削減股息則是壞消息。`,
              `Dividend policies come in three broad kinds: a stable policy (smooth dividends that follow long-run earnings), a constant payout ratio (a fixed share of earnings, so dividends swing with profit) and a residual policy (fund investment first, pay out what is left). Because managers know more about prospects and dislike cutting later, a dividend increase is often read as confidence in future earnings, and a cut as bad news.`],
        ['ca', `加拿大不少公司提供股息再投資計劃（dividend reinvestment plan，DRIP），讓股東把股息自動用來購買新股，有時更有輕微折讓。從加拿大公司收到的合資格股息（eligible dividends）享有股息稅收抵免，在非註冊帳戶中的稅率通常低於利息收入。`,
               `Many Canadian companies offer dividend reinvestment plans (DRIPs) that automatically use dividends to buy new shares, sometimes at a small discount. Eligible dividends from Canadian companies qualify for the dividend tax credit, so in non-registered accounts they are usually taxed less than interest income.`],
        ['key', `股息包括定期、特別、清盤和股票股息。股息政策可以是穩定、固定派息比率或剩餘政策；提高股息通常被視為好訊號，削減股息是壞訊號。股票股息不改變股東的持股價值。`,
                `Dividends can be regular, special, liquidating or in stock. Policies are stable, constant payout or residual; raising a dividend is usually a good signal and cutting it a bad one. A stock dividend does not change the value of a holding.`]
      ]
    },
    {
      id: 'l2',
      title: [`回購、分拆和合股`, `Repurchases, splits and reverse splits`],
      blocks: [
        ['p', `股份回購（share repurchase）是公司用現金買回自己的股票。常見方式包括：在公開市場分批購買（最常見、最有彈性）；以固定價格向股東提出收購要約；荷蘭式拍賣（Dutch auction），由股東在一個價格範圍內出價，公司以能買足目標數量的最低價格成交；以及與個別大股東直接議價。`,
              `A share repurchase is a company buying back its own shares with cash. Common methods are buying gradually in the open market (the most common and flexible); a fixed-price tender offer to all holders; a Dutch auction, where holders bid within a price range and the company pays the lowest price that fills its target; and direct negotiation with a large holder.`],
        ['p', `公司回購的原因包括：認為股價被低估、抵銷員工期權帶來的攤薄、把多餘的現金還給股東，以及提高槓桿。與股息相比，回購較有彈性，不會令股東期望每年都有，而且在某些稅制下對股東較有利。`,
              `Companies buy back stock because they think it is undervalued, to offset dilution from employee options, to return excess cash, or to raise leverage. Compared with dividends, buybacks are more flexible, do not set an expectation of repeat payments, and can be more tax-efficient for shareholders in some systems.`],
        ['p', `回購對每股盈利的影響取決於資金成本：如果盈利收益率（每股盈利 ÷ 股價）高於資金的稅後成本，回購會提高每股盈利；反之則會降低。如果回購價高於每股帳面值，每股帳面值會下降。`,
              `A buyback's effect on EPS depends on the cost of the funds: if the earnings yield (EPS ÷ price) exceeds the after-tax cost of the funds, EPS rises; otherwise it falls. If the price paid exceeds book value per share, book value per share falls.`],
        ['w', 'buyback', { ni: 300, sh: 100, px: 50, bv: 2000, amt: 500, r: 4 }],
        ['ca', `加拿大上市公司最常以「正常程序發行人收購」（normal course issuer bid，NCIB）在公開市場回購。多倫多證券交易所的規則一般把 12 個月內的回購上限訂為公眾流通量的 10% 或已發行股份的 5%（以較大者為準），每日回購量亦有上限。`,
               `Canadian listed companies usually buy back stock in the open market through a normal course issuer bid (NCIB). TSX rules generally cap purchases over 12 months at the greater of 10% of the public float or 5% of shares outstanding, with daily limits as well.`],
        ['h3', `股票分拆和合股`, `Stock splits and reverse splits`],
        ['p', `股票分拆（stock split）把每股分為多股，例如一拆三後股數變為三倍、股價約變為三分之一，公司價值和股東的持股價值不變。公司分拆通常是為了令股價較易負擔、提高流動性。合股（reverse split）則把多股合為一股，例如十合一，常見於股價很低的公司，以符合交易所的最低股價要求；市場有時視之為壞訊號。`,
              `A stock split turns each share into several: after a three-for-one split there are three times as many shares at about a third of the price, and neither the company's value nor a holder's stake changes. Companies split to make shares more affordable and liquid. A reverse split merges shares, such as one-for-ten, often by companies with very low prices to meet an exchange's minimum price, and markets sometimes read it as a bad sign.`],
        ['key', `回購方式包括公開市場、固定價格要約、荷蘭式拍賣和直接議價。盈利收益率高於資金的稅後成本時，回購提高每股盈利。分拆和合股只改變股數和每股價格，不改變價值。`,
                `Buybacks happen in the open market, by fixed-price tender, Dutch auction or negotiation. When the earnings yield beats the after-tax cost of funds, EPS rises. Splits and reverse splits change share counts and prices, not value.`]
      ]
    },
    {
      id: 'l3',
      title: [`派息時間表和回報計算`, `The dividend timeline and return calculations`],
      blocks: [
        ['ol', [`<b>宣派日</b>（declaration date）：董事會宣佈股息金額和各個日期。`,
                `<b>除息日</b>（ex-dividend date）：由這天起買入的股份沒有權收取這次股息。股價在除息日通常會下跌約股息的金額。`,
                `<b>記錄日</b>（holder-of-record date）：公司以這天的股東名冊決定誰收取股息。`,
                `<b>派息日</b>（payment date）：股息派發給股東。`],
               [`<b>Declaration date</b>: the board announces the amount and the dates.`,
                `<b>Ex-dividend date</b>: shares bought from this day on do not get this dividend. The price usually drops by about the dividend on this day.`,
                `<b>Holder-of-record date</b>: the register on this day decides who is paid.`,
                `<b>Payment date</b>: the dividend is paid.`]],
        ['p', `除息日與記錄日的距離取決於交收周期。美國和加拿大在 2024 年 5 月改為成交後一個工作天交收（T+1），所以除息日與記錄日現在是同一個工作天：在除息日前一天或之前買入，交收後就會在記錄日登記為股東。`,
              `The gap between the ex-dividend and record dates depends on the settlement cycle. The US and Canada moved to settlement one business day after the trade (T+1) in May 2024, so the ex-dividend date and the record date are now the same business day: buy on or before the day before the ex-date and settlement puts you on the register by the record date.`],
        ['h3', `價格回報和總回報`, `Price return and total return`],
        ['f', `價格回報 = (P₁ − P₀) ÷ P₀；總回報 = (P₁ − P₀ + D) ÷ P₀`, `價格回報和總回報`, `Price return and total return`],
        ['ex', `例子：一年的回報`, `Example: one year's return`,
              `年初以 50 元買入，年內收到股息 1.5 元，年底股價 52 元。價格回報 = (52 − 50) ÷ 50 = 4%；股息收益 = 1.5 ÷ 50 = 3%；總回報 = 4% + 3% = 7%。`,
              `Bought at $50 at the start of the year, with a $1.50 dividend during the year and a year-end price of $52. Price return = (52 − 50) ÷ 50 = 4%; dividend yield = 1.5 ÷ 50 = 3%; total return = 4% + 3% = 7%.`],
        ['p', `計算多年的總回報時，假設股息再投資，把每年的總回報連乘。長期而言，股息再投資對總回報的貢獻很大，所以比較基金表現時要用總回報指數，而不是價格指數。`,
              `For several years, assume dividends are reinvested and chain each year's total return. Over long periods, reinvested dividends contribute a great deal, so fund performance should be compared with a total return index, not a price index.`],
        ['w', 'tret', { p0: 50, rows: [[52, 1.5], [49, 1.6], [55, 1.7], [60, 1.8], [58, 1.9]] }],
        ['key', `時間表：宣派日、除息日、記錄日、派息日；T+1 交收下除息日等於記錄日。價格回報只計股價變動，總回報加上股息；多年總回報假設股息再投資並連乘。`,
                `The timeline runs declaration, ex-dividend, record and payment dates; under T+1 the ex-date equals the record date. Price return counts only price changes; total return adds dividends, and multi-year total return chains yearly returns with dividends reinvested.`]
      ]
    }
  ],
  quiz: [
    [`股票股息對股東持股的總價值有甚麼影響？`, `What does a stock dividend do to the total value of a holding?`,
      [[`沒有影響`, `Nothing`], [`增加股息的金額`, `Raises it by the dividend`], [`減少一半`, `Cuts it in half`]], 0,
      `股數增加，每股價格相應下降。`, `There are more shares at a lower price each.`],
    [`股息按盈利的固定比例派發，屬於哪一種政策？`, `Paying a fixed share of earnings as dividends is which policy?`,
      [[`穩定股息政策`, `A stable dividend policy`], [`固定派息比率政策`, `A constant payout ratio policy`], [`剩餘股息政策`, `A residual dividend policy`]], 1,
      `股息會隨盈利波動。`, `Dividends then swing with profit.`],
    [`股東在價格範圍內出價、公司以能買足數量的最低價成交的回購方式是甚麼？`, `A buyback where holders bid within a range and the company pays the lowest price that fills its target is…`,
      [[`公開市場回購`, `an open-market repurchase`], [`直接議價`, `a direct negotiation`], [`荷蘭式拍賣`, `a Dutch auction`]], 2,
      `公開市場回購最常見、最有彈性。`, `Open-market buying is the most common and flexible.`],
    [`每股盈利 4 元、股價 80 元，以稅後成本 3% 的借貸回購。每股盈利會怎樣變化？`, `EPS is $4 and the price $80; the buyback is funded by debt costing 3% after tax. What happens to EPS?`,
      [[`上升`, `It rises`], [`下降`, `It falls`], [`不變`, `It is unchanged`]], 0,
      `盈利收益率 5% 高於資金成本 3%。`, `The 5% earnings yield beats the 3% cost of funds.`],
    [`一拆二之後，股東的持股價值會怎樣？`, `After a two-for-one split, what happens to a holder's stake value?`,
      [[`增加一倍`, `It doubles`], [`不變`, `It is unchanged`], [`減少一半`, `It halves`]], 1,
      `股數加倍，股價約減半。`, `Shares double and the price roughly halves.`],
    [`在 T+1 交收下，除息日與記錄日有甚麼關係？`, `Under T+1 settlement, how do the ex-dividend and record dates relate?`,
      [[`除息日在記錄日後一天`, `The ex-date is a day after the record date`], [`除息日在記錄日前兩天`, `The ex-date is two days before it`], [`兩者是同一個工作天`, `They are the same business day`]], 2,
      `美國和加拿大在 2024 年改為 T+1。`, `The US and Canada moved to T+1 in 2024.`],
    [`股價由 40 元升至 42 元，期間收到股息 0.8 元。總回報是多少？`, `A share rises from $40 to $42 and pays $0.80 in dividends. What is the total return?`,
      [[`7%`, `7%`], [`5%`, `5%`], [`2%`, `2%`]], 0,
      `(42 − 40 + 0.8) ÷ 40 = 7%；價格回報是 5%。`, `(42 − 40 + 0.8) ÷ 40 = 7%; the price return is 5%.`],
    [`比較基金的長期表現時，應該用哪一種指數作基準？`, `Which index should be the benchmark when comparing long-run fund performance?`,
      [[`價格指數`, `A price index`], [`總回報指數`, `A total return index`], [`等權重價格指數`, `An equal-weighted price index`]], 1,
      `基金的回報包括股息，基準也應包括。`, `Fund returns include dividends, so the benchmark should too.`]
  ],
  terms: [
    [`特別股息`, `Special dividend`, `一次性派發的股息。`, `A one-off dividend.`],
    [`清盤股息`, `Liquidating dividend`, `把資本退還股東的股息。`, `A dividend that returns capital to shareholders.`],
    [`股票股息`, `Stock dividend`, `以新股代替現金派發的股息。`, `A dividend paid in new shares instead of cash.`],
    [`派息比率`, `Payout ratio`, `股息佔盈利的比例。`, `Dividends as a share of earnings.`],
    [`股息再投資計劃`, `Dividend reinvestment plan (DRIP)`, `自動把股息用來購買新股的計劃。`, `A plan that automatically reinvests dividends in new shares.`],
    [`股份回購`, `Share repurchase`, `公司用現金買回自己的股票。`, `A company buying back its own shares.`],
    [`荷蘭式拍賣`, `Dutch auction`, `以能買足數量的最低出價成交的回購方式。`, `A buyback at the lowest bid price that fills the target.`],
    [`正常程序發行人收購`, `Normal course issuer bid (NCIB)`, `加拿大上市公司在公開市場回購的常用方式。`, `The usual Canadian route for open-market buybacks.`],
    [`股票分拆`, `Stock split`, `把每股分為多股，價值不變。`, `Dividing each share into several, with no change in value.`],
    [`合股`, `Reverse stock split`, `把多股合為一股。`, `Combining several shares into one.`],
    [`除息日`, `Ex-dividend date`, `由這天起買入的股份不獲這次股息。`, `From this day, buyers do not receive the dividend.`],
    [`記錄日`, `Holder-of-record date`, `以股東名冊決定誰收取股息的日子。`, `The date the register decides who is paid.`],
    [`價格回報`, `Price return`, `只計股價變動的回報。`, `Return from price changes only.`],
    [`總回報`, `Total return`, `股價變動加股息的回報。`, `Return from price changes plus dividends.`]
  ]
});
