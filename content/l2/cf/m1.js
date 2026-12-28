/* CFA Level II · Corporate Finance · LM1 — Analysis of Dividends and Share Repurchases (original content) */
IF.addModule({
  id: 'l2cf1',
  intro: [
    `公司賺到錢，可以再投資、派息或回購股份。本單元說明派息政策是否影響價值、不同稅制下的實際稅負、怎樣設定股息，以及回購對每股盈利和帳面值的影響，最後判斷股息能否持續。`,
    `A company can reinvest its profit, pay dividends or buy back shares. This module asks whether payout policy affects value, measures the tax burden under different systems, shows how dividends are set and what buybacks do to EPS and book value, and finishes with whether a dividend is sustainable.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`派息理論、訊號和稅`, `Payout theories, signals and tax`],
      blocks: [
        ['p', `現金股息令公司的現金和權益同額減少，流動性下降、槓桿上升，股東財富理論上不變：股價在除息日大致下跌股息的金額。<b>送股和拆股</b>只是把同一塊餅切成更多份，不影響財富或槓桿；<b>合股</b>則相反。`, `A cash dividend cuts cash and equity by the same amount, lowering liquidity and raising leverage; shareholders' wealth is in theory unchanged because the price drops by about the dividend on the ex-date. <b>Stock dividends and splits</b> cut the same pie into more slices, with no effect on wealth or leverage; a <b>reverse split</b> does the opposite.`],
        ['tbl', { head: [[`理論`, `Theory`], [`看法`, `View`], [`對股價的含意`, `Implication for value`]], rows: [
          [[`股息無關論（MM）`, `Dividend irrelevance (MM)`], [`完美市場中，投資者可以自製股息`, `In perfect markets investors can make their own dividends`], [`政策不影響價值`, `Policy doesn't matter`]],
          [[`一鳥在手`, `Bird in the hand`], [`眼前的股息比將來的升值風險低`, `A dividend today is less risky than future gains`], [`高派息較值錢`, `High payout is worth more`]],
          [[`稅務`, `Tax argument`], [`股息稅高於資本增值稅時，投資者較喜歡升值`, `If dividends are taxed more than gains, investors prefer gains`], [`低派息較值錢`, `Low payout is worth more`]]] }],
        ['p', `<b>訊號</b>：管理層比投資者知道得多。首次派息和增加股息通常是好消息，削減或停派是壞消息；但成長公司開始派息，也可能表示好項目變少。<b>代理成本</b>：派出多餘現金，可以減少管理層浪費（自由現金流假說）；但過度派息，又會把價值由債權人轉移給股東，所以債務契約常設派息上限。`, `<b>Signalling</b>: managers know more than investors. Starting or raising a dividend usually is good news and cutting it bad, though a growth company's first dividend may mean fewer good projects. <b>Agency costs</b>: paying out spare cash leaves managers less to waste (the free cash flow hypothesis), but excessive payouts shift value from lenders to owners, so debt covenants often cap them.`],
        ['h3', `三種稅制`, `Three tax systems`],
        ['ul', [`<b>雙重徵稅</b>：公司先繳稅，股東再就股息繳稅。有效稅率 = 1 − (1 − 公司稅率)(1 − 股息稅率)。`, `<b>歸屬抵免制</b>：股東可用公司已繳的稅抵扣，最終只按個人稅率繳稅。`, `<b>雙率制</b>：公司用作派息的利潤，稅率較保留利潤低；計算方法與雙重徵稅相同，但用較低的公司稅率。`], [`<b>Double taxation</b>: the company pays tax, then the owner pays tax on the dividend. Effective rate = 1 − (1 − corporate rate)(1 − dividend rate).`, `<b>Imputation</b>: owners get credit for corporate tax paid, so profit is taxed once at their own rate.`, `<b>Split rate</b>: distributed profit is taxed at a lower corporate rate than retained profit; calculate as for double taxation with that lower rate.`]],
        ['ex', `例子：1 元利潤，實收多少？`, `Example: what is left of $1 of profit?`, `公司稅 25%，股息稅 15%，個人入息稅 35%。雙重徵稅：1 − 0.75 × 0.85 = 36.25%，股東實收 63.75 分。歸屬抵免制：有效稅率是 35%，實收 65 分，股東只需補繳 10 分。`, `Corporate tax is 25%, dividend tax 15% and the owner's income tax 35%. Double taxation takes 1 − 0.75 × 0.85 = 36.25%, leaving 63.75 cents. Under imputation the effective rate is 35%, leaving 65 cents; the owner tops up only 10 cents.`],
        ['key', `理論上派息政策不影響價值；現實中稅、訊號和代理成本令它有影響。雙重徵稅有效稅率 = 1 − (1 − 公司稅率)(1 − 股息稅率)。`, `In theory payout doesn't affect value; taxes, signals and agency costs make it matter in practice. Double taxation rate = 1 − (1 − corporate rate)(1 − dividend rate).`]
      ]
    },
    {
      id: 'l2',
      title: [`股息政策和股份回購`, `Dividend policies and buybacks`],
      blocks: [
        ['p', `<b>穩定股息政策</b>按長期盈利趨勢設定股息，短期波動不影響；最常見。<b>固定派息比率政策</b>按每年盈利的固定比例派息，所以股息跟隨盈利波動。很多公司會逐步向目標派息比率靠攏：`, `A <b>stable dividend policy</b> follows the long-run earnings trend, ignoring short-term swings; it is the most common. A <b>constant payout ratio policy</b> pays a fixed share of each year's earnings, so dividends swing with them. Many companies move gradually towards a target payout:`],
        ['f', [`預期股息 = 上期股息 +（預期 EPS × 目標派息比率 − 上期股息）× 調整系數`, `Expected dividend = last dividend + (expected EPS × target payout ratio − last dividend) × adjustment factor`], `調整系數 = 1 ÷ 調整年數`, `Adjustment factor = 1 ÷ years over which the change is made`],
        ['ex', `例子：逐步調整`, `Example: gradual adjustment`, `上期股息 1.00 元，預期 EPS 3.00 元，目標派息比率 40%，五年內完成調整。預期股息 = 1.00 + (3.00 × 40% − 1.00) × 1/5 = 1.04 元。`, `The last dividend was $1.00, expected EPS is $3.00, the target payout 40% and the adjustment takes five years. The expected dividend is 1.00 + (3.00 × 40% − 1.00) × 1/5 = $1.04.`],
        ['p', `回購方法有四種：<b>公開市場回購</b>（最靈活，最常見）、<b>固定價格要約</b>、<b>荷蘭式拍賣要約</b>（在價格範圍內由股東報價，取可以買足股數的最低價），以及<b>直接協商</b>。`, `There are four buyback methods: <b>open market purchases</b> (the most flexible and common), a <b>fixed price tender offer</b>, a <b>Dutch auction tender offer</b> (holders bid within a range and the company pays the lowest price that fills the order), and <b>direct negotiation</b>.`],
        ['ex', `例子：借錢回購`, `Example: a debt-funded buyback`, `淨利潤 2.5 億元，股數 1 億，EPS 2.50 元，股價 40 元，每股帳面值 20 元。以稅前利率 5%、稅率 25% 借 4 億元回購 1,000 萬股。新 EPS = (2.50 億 − 4 億 × 3.75%) ÷ 9,000 萬 = 2.61 元。盈利收益率 6.25% 高於稅後成本 3.75%，所以 EPS 上升。每股帳面值 = (20 億 − 4 億) ÷ 9,000 萬 = 17.78 元，因為回購價高於帳面值。`, `Net income is $250 million on 100 million shares, EPS $2.50, the price $40 and book value $20 a share. The company borrows $400 million at 5% before tax, with tax at 25%, to buy 10 million shares. New EPS = ($250 million − $400 million × 3.75%) ÷ 90 million = $2.61. The 6.25% earnings yield beats the 3.75% after-tax cost, so EPS rises. Book value per share = ($2,000 million − $400 million) ÷ 90 million = $17.78, because the buyback price is above book.`],
        ['w', 'bbeps', {}],
        ['p', `為何選回購而不派息？可能的稅務優惠、認為股價偏低的訊號、財務彈性（沒有持續承諾）、抵銷員工期權的攤薄，以及調高槓桿。撇除稅和資訊影響，兩者對股東財富的影響相同。`, `Why buy back rather than pay a dividend? Possible tax advantages, a signal that shares are cheap, flexibility (no ongoing commitment), offsetting dilution from staff options, and raising leverage. Ignoring tax and information effects, both leave shareholders equally well off.`],
        ['key', `盈利收益率高於稅後資金成本，回購才會提高 EPS；回購價高於每股帳面值，每股帳面值下降。EPS 上升不等於價值上升。`, `Buybacks lift EPS only if the earnings yield exceeds the after-tax cost of funds; buying above book lowers book value per share. Higher EPS isn't the same as higher value.`]
      ]
    },
    {
      id: 'l3',
      title: [`股息能否持續？`, `Is the dividend safe?`],
      blocks: [
        ['f', [`股息覆蓋率 = 淨利潤 ÷ 股息；FCFE 覆蓋率 = FCFE ÷（股息 + 回購）`, `Dividend coverage = net income ÷ dividends; FCFE coverage = FCFE ÷ (dividends + buybacks)`], `FCFE 覆蓋率低於 1，代表靠現金儲備或借貸支付`, `FCFE coverage below 1 means payouts rely on cash reserves or borrowing`],
        ['ex', `例子：兩個覆蓋率說不同的故事`, `Example: two ratios, two stories`, `公司淨利潤 500，股息 250，回購 150。CFO 620，資本開支 380，淨借貸 0，所以 FCFE = 240。股息覆蓋率 2.0 倍，看來安全；但 FCFE 覆蓋率 = 240 ÷ 400 = 0.6 倍，每年要動用 160 儲備或舉債。`, `Net income is 500, dividends 250 and buybacks 150. CFO is 620, capex 380 and net borrowing zero, so FCFE is 240. Dividend coverage is a comfortable 2.0, but FCFE coverage is 240 ÷ 400 = 0.6: 160 a year must come from reserves or debt.`],
        ['p', `股息可能不保的特徵：`, `Signs that a dividend may not last:`],
        ['ul', [`覆蓋率低而且持續下跌`, `股息率遠高於同業和公司過往水平：市場可能已預期削減`, `盈利周期性強，槓桿高`, `靠借貸或出售資產派息`, `行業結構轉差`], [`Low and falling coverage`, `A yield far above peers and the company's own history: the market may already expect a cut`, `Cyclical earnings with high leverage`, `Payouts funded by borrowing or asset sales`, `A structurally weakening industry`]],
        ['p', `全球趨勢：派息公司的比例在多個已發展市場長期下降，而回購的比重上升，尤其在美國。影響派息的現實因素包括投資機會、盈利波動、財務彈性、稅務、發行成本，以及契約和法律限制。`, `Global trends: the share of companies paying dividends has fallen over the long run in many developed markets, while buybacks have grown, especially in the US. In practice payouts depend on investment opportunities, earnings volatility, flexibility, taxes, flotation costs, and contractual and legal limits.`],
        ['key', `單看盈利覆蓋率不夠；要用自由現金流檢查，並計入回購。異常高的股息率往往是警號，不是優惠。`, `Earnings coverage alone isn't enough; check free cash flow and include buybacks. An unusually high yield is often a warning, not a bargain.`]
      ]
    }
  ],
  quiz: [
    [`公司稅 30%，股息稅 20%，採雙重徵稅。每 1 元公司利潤的有效稅率是多少？`, `Corporate tax is 30% and dividend tax 20% under double taxation. The effective rate on $1 of profit is:`, [[`50%`, `50%`], [`44%`, `44%`], [`30%`, `30%`]], 1, `1 − 0.70 × 0.80 = 44%。`, `1 − 0.70 × 0.80 = 44%.`],
    [`上期股息 0.80 元，預期 EPS 4.00 元，目標派息比率 30%，四年調整期。預期股息是多少？`, `The last dividend was $0.80, expected EPS is $4.00, target payout 30% and the adjustment period four years. The expected dividend is:`, [[`0.90 元`, `$0.90`], [`1.20 元`, `$1.20`], [`0.95 元`, `$0.95`]], 0, `0.80 + (1.20 − 0.80) ÷ 4 = 0.90。`, `0.80 + (1.20 − 0.80) ÷ 4 = 0.90.`],
    [`公司市盈率 25 倍，以稅後成本 4.5% 借貸回購。EPS 會怎樣？`, `A company with a P/E of 25 borrows at 4.5% after tax to buy back shares. EPS will:`, [[`上升`, `Rise`], [`不變`, `Stay the same`], [`下降`, `Fall`]], 2, `盈利收益率 = 1 ÷ 25 = 4.0%，低於 4.5%。`, `The earnings yield is 1 ÷ 25 = 4.0%, below 4.5%.`],
    [`每股帳面值 15 元，公司以每股 12 元回購。回購後每股帳面值會怎樣？`, `Book value is $15 a share and the company buys back at $12. Book value per share will:`, [[`上升`, `Rise`], [`下降`, `Fall`], [`不變`, `Stay the same`]], 0, `回購價低於每股帳面值。`, `The buyback price is below book value per share.`],
    [`「投資者認為眼前的股息比將來的升值可靠，所以高派息股票較值錢。」這是哪個理論？`, `"Investors see today's dividend as safer than future gains, so high-payout shares are worth more." Which theory is this?`, [[`股息無關論`, `Dividend irrelevance`], [`一鳥在手`, `Bird in the hand`], [`稅務論`, `The tax argument`]], 1, `MM 認為無關；稅務論支持低派息。`, `MM says policy is irrelevant; the tax argument favours low payouts.`],
    [`FCFE 300，股息 200，回購 200。FCFE 覆蓋率是多少？`, `FCFE is 300, dividends 200 and buybacks 200. FCFE coverage is:`, [[`1.50`, `1.50`], [`1.00`, `1.00`], [`0.75`, `0.75`]], 2, `300 ÷ 400 = 0.75，現時的派付不可持續。`, `300 ÷ 400 = 0.75, so payouts aren't sustainable at this level.`],
    [`股份一拆二，對公司有甚麼影響？`, `What does a two-for-one split do to a company?`, [[`槓桿和財富都不變`, `Leverage and wealth stay the same`], [`槓桿比率會上升`, `Its leverage ratio rises`], [`股東權益會減少`, `Its shareholders’ equity falls`]], 0, `沒有現金流出。`, `No cash leaves the company.`],
    [`哪種回購方法最靈活？`, `Which buyback method is the most flexible?`, [[`固定價格要約`, `Fixed price tender`], [`公開市場回購`, `Open market purchases`], [`直接協商`, `Direct negotiation`]], 1, `公司可以自行決定時間和數量，亦沒有必須完成的責任。`, `The company chooses the timing and amount and need not complete it.`]
  ],
  terms: [
    [`股息無關論`, `Dividend irrelevance`, `完美市場中派息政策不影響公司價值的理論。`, `The theory that payout policy doesn't affect value in perfect markets.`],
    [`歸屬抵免制`, `Imputation tax system`, `股東可以用公司已繳稅款抵扣股息稅的制度。`, `A system giving owners credit for corporate tax already paid.`],
    [`穩定股息政策`, `Stable dividend policy`, `按長期盈利趨勢設定股息，不受短期波動影響。`, `Setting dividends by the long-run earnings trend, not short-term swings.`],
    [`荷蘭式拍賣要約`, `Dutch auction tender offer`, `股東在價格範圍內報價，公司以買足股數的最低價回購。`, `Holders bid within a range and the company pays the lowest price that fills its order.`],
    [`FCFE 覆蓋率`, `FCFE coverage ratio`, `權益自由現金流與股息加回購之比。`, `Free cash flow to equity over dividends plus buybacks.`],
    [`除息日`, `Ex-dividend date`, `由這天起買入的股份不再享有該次股息。`, `The first date on which shares trade without the right to the dividend.`]
  ]
});
