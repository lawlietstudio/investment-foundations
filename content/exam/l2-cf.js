/* Mock exam item sets — CFA Level II · Corporate Finance. Original cases written for this site; not CFA Institute material. */
IF.addCase('l2cf1', {
  title: [`阿爾多電訊：派付檢討`, `Aldo Telecom: a payout review`],
  v: [
    ['p', `Aldo Telecom 的董事會檢討派付政策。公司所在國家採用雙重徵稅，公司稅率 24%，股息稅率 20%。資料如下（百萬元，每股數字除外）：`, `The board of Aldo Telecom is reviewing payouts. Its country uses double taxation, with corporate tax of 24% and dividend tax of 20%. Figures are ($ million except per share):`],
    ['tbl', { head: [[`項目`, `Item`], [`數值`, `Value`]], rows: [[[`淨利潤`, `Net income`], '480'], [[`股數`, `Shares`], '240'], [[`股價（元）`, `Share price ($)`], '32'], [[`股東權益`, `Shareholders’ equity`], '3,600'], [[`股息`, `Dividends`], '300'], [[`回購`, `Buybacks`], '100'], ['FCFE', '320']] }],
    ['p', `一名董事建議以稅前成本 7% 的債務，按市價回購 2,400 萬股，「因為這必定會提高每股盈利」。`, `A director proposes borrowing at 7% before tax to buy back 24 million shares at the market price, "because this is certain to lift EPS".`]
  ],
  qs: [
    [`用作派息的公司稅前利潤，有效稅率最接近：`, `The effective tax rate on pre-tax profit paid out as dividends is closest to:`, [[`39%`, `39%`], [`44%`, `44%`], [`24%`, `24%`]], 0, `1 − 0.76 × 0.80 = 39.2%。`, `1 − 0.76 × 0.80 = 39.2%.`],
    [`FCFE 覆蓋率最接近：`, `The FCFE coverage ratio is closest to:`, [[`1.60`, `1.60`], [`1.07`, `1.07`], [`0.80`, `0.80`]], 2, `320 ÷ (300 + 100) = 0.80，不足以支付。`, `320 ÷ (300 + 100) = 0.80, not enough to cover payouts.`],
    [`按董事建議回購後，每股盈利最接近：`, `After the proposed buyback, EPS is closest to:`, [[`2.00 元`, `$2.00`], [`2.03 元`, `$2.03`], [`2.22 元`, `$2.22`]], 1, `利息稅後 = 24 × 32 × 7% × 0.76 = 40.9；(480 − 40.9) ÷ 216 = 2.03。`, `After-tax interest is 24 × 32 × 7% × 0.76 = 40.9; (480 − 40.9) ÷ 216 = 2.03.`],
    [`董事的說法：`, `The director's claim is:`, [[`正確，回購必定提高 EPS`, `Correct: buybacks always lift EPS`], [`錯誤，只有回購價低於每股帳面值才成立`, `Wrong: it needs a price below book value`], [`錯誤，要盈利收益率高於稅後債務成本`, `Wrong: earnings yield must beat debt cost after tax`]], 2, `這次盈利收益率 6.25% 高於 5.32%，EPS 才上升。`, `Here EPS rises only because the 6.25% earnings yield exceeds 5.32%.`]
  ]
});
IF.addCase('l2cf2', {
  title: [`米拉多礦業：管治和碳風險`, `Mirador Mining: governance and carbon risk`],
  v: [
    ['p', `Mirador Mining 由創辦家族持有 28% 的經濟權益，但透過雙重股權控制 61% 的投票權。董事會有 11 名成員，其中 4 名獨立；家族成員同時擔任主席和行政總裁。去年公司向家族擁有的運輸公司支付 9,000 萬元，分析員估計市場價格約為 6,500 萬元。`, `Mirador Mining's founding family has a 28% economic interest but controls 61% of the votes through dual-class shares. The board has 11 members, 4 of them independent, and a family member is both chair and CEO. Last year the company paid $90 million to a family-owned haulage firm; an analyst puts the market price at about $65 million.`],
    ['p', `公司每年排放 120 萬噸，EBIT 3 億元。分析員預期兩年後開徵碳稅每噸 50 元，公司可轉嫁 30%。公司以 8 倍 EBIT 估值。另外，一個佔儲備 15% 的動力煤礦，在新政策下可能無法開採。`, `The company emits 1.2 million tonnes a year and has EBIT of $300 million. The analyst expects a $50 carbon tax in two years, of which 30% can be passed on. The company is valued at 8 times EBIT. A thermal coal mine holding 15% of reserves may become impossible to work under the new policy.`]
  ],
  qs: [
    [`Mirador 最主要的管治衝突是：`, `Mirador's main governance conflict is between:`, [[`家族與小股東`, `The family and minority shareholders`], [`管理層與分散的股東`, `Managers and dispersed shareholders`], [`董事會與監管機構`, `The board and regulators`]], 0, `投票權集中而經濟權益較低，誘使家族輸送利益。`, `Concentrated votes with a smaller economic stake tempt the family to extract benefits.`],
    [`運輸合約令家族以外的股東間接多承擔約：`, `Through the haulage contract, shareholders outside the family indirectly bear about:`, [[`700 萬元`, `$7 million`], [`1,800 萬元`, `$18 million`], [`2,500 萬元`, `$25 million`]], 1, `多付 2,500 萬 × 72% = 1,800 萬。`, `The $25 million overpayment × 72% = $18 million.`],
    [`碳稅令企業價值減少，最接近（不計折現）：`, `Ignoring discounting, the carbon tax cuts enterprise value by about:`, [[`1.44 億元`, `$144 million`], [`4.80 億元`, `$480 million`], [`3.36 億元`, `$336 million`]], 2, `120 萬 × 50 × 70% = 4,200 萬；× 8 = 3.36 億。`, `1.2 million × $50 × 70% = $42 million; × 8 = $336 million.`],
    [`動力煤礦最準確的描述是：`, `The thermal coal mine is best described as:`, [[`擱淺資產，屬轉型風險`, `A stranded asset, a transition risk`], [`沿岸資產，屬實體風險`, `A physical risk from the climate`], [`家族資產，屬管治風險`, `A governance risk from the family`]], 0, `價值因政策改變而可能消失。`, `Its value may vanish because of policy.`]
  ]
});
IF.addCase('l2cf3', {
  title: [`兩個資本成本估計`, `Two cost of capital estimates`],
  v: [
    ['p', `Selma Haddad 要為兩間公司估計資本成本：上市的 Tarn Foods，以及私人公司 Brae Bakery。市場資料如下：`, `Selma Haddad must estimate the cost of capital for two companies: listed Tarn Foods and private Brae Bakery. Market data:`],
    ['tbl', { head: [[`項目`, `Item`], [`數值`, `Value`]], rows: [[[`長期國債孳息率`, `Long-term government bond yield`], '4.0%'], [[`指數股息率`, `Index dividend yield`], '2.2%'], [[`預期通脹`, `Expected inflation`], '2.0%'], [[`實質盈利增長`, `Real earnings growth`], '2.1%'], [[`市盈率變化`, `Change in P/E`], '+0.2%'], [[`股數變化`, `Change in shares`], '−1.5%']] }],
    ['ul', [`Tarn Foods：貝他 0.8；目標結構是 30% 債務、70% 股本；十年期債券票息 3.5%，現時孳息率 5.6%；稅率 25%。`, `Brae Bakery：規模溢價 3.0%，行業溢價 −0.5%，公司特有溢價 3.5%。`], [`Tarn Foods: beta 0.8; target structure 30% debt and 70% equity; its ten-year bond has a 3.5% coupon and now yields 5.6%; tax rate 25%.`, `Brae Bakery: size premium 3.0%, industry premium −0.5%, company-specific premium 3.5%.`]]
  ],
  qs: [
    [`按 Grinold–Kroner 模型，股票風險溢價最接近：`, `The Grinold–Kroner equity risk premium is closest to:`, [[`1.0%`, `1.0%`], [`4.0%`, `4.0%`], [`8.0%`, `8.0%`]], 1, `2.2 + 0.2 + 2.0 + 2.1 + 1.5 − 4.0 = 4.0%。`, `2.2 + 0.2 + 2.0 + 2.1 + 1.5 − 4.0 = 4.0%.`],
    [`Tarn Foods 的 WACC 最接近：`, `Tarn Foods' WACC is closest to:`, [[`6.3%`, `6.3%`], [`5.8%`, `5.8%`], [`6.7%`, `6.7%`]], 0, `股本 4 + 0.8 × 4 = 7.2%；0.7 × 7.2 + 0.3 × 5.6 × 0.75 = 6.3%。`, `Equity costs 4 + 0.8 × 4 = 7.2%; 0.7 × 7.2 + 0.3 × 5.6 × 0.75 = 6.3%.`],
    [`按疊加法，Brae Bakery 的股本回報要求最接近：`, `By the build-up method, Brae Bakery's required return on equity is closest to:`, [[`10.0%`, `10.0%`], [`14.5%`, `14.5%`], [`14.0%`, `14.0%`]], 2, `4.0 + 4.0 + 3.0 − 0.5 + 3.5 = 14.0%。`, `4.0 + 4.0 + 3.0 − 0.5 + 3.5 = 14.0%.`],
    [`估計 Tarn 的債務成本時，用 5.6% 而非 3.5%，因為：`, `Haddad uses 5.6% rather than 3.5% for Tarn's cost of debt because:`, [[`票息只適用於私人公司`, `Coupons apply only to private companies`], [`孳息率反映現時新借的成本`, `The yield reflects the cost of borrowing today`], [`孳息率已經扣稅`, `The yield is already after tax`]], 1, `票息反映發行時的市場狀況。`, `The coupon reflects conditions at issue.`]
  ]
});
IF.addCase('l2cf4', {
  title: [`科布儀器收購沃斯感測`, `Cobb Instruments buys Voss Sensors`],
  v: [
    ['p', `Cobb Instruments 宣佈以每股 42 元收購 Voss Sensors。傳聞流出前，Voss 股價是 30 元，共有 5,000 萬股。資料如下（百萬元）：`, `Cobb Instruments offers $42 a share for Voss Sensors, whose price was $30 before rumours leaked, with 50 million shares outstanding. The figures are ($ million):`],
    ['tbl', { head: [[``, ``], 'Cobb', 'Voss'], rows: [[[`淨利潤`, `Net income`], '600', '90'], [[`股數`, `Shares`], '300', '50'], [[`股價（元）`, `Share price ($)`], '50', '30'], ['EBITDA', '1,100', '180'], [[`淨債務`, `Net debt`], '1,300', '200']] }],
    ['ul', [`代價的三分之二以 5% 新債務支付，三分之一以每股 50 元的 Cobb 新股支付；稅率 25%。`, `管理層預期每年稅前協同效益 60，永續；協同效益折現率 9%，一次性稅後整合成本 80。`], [`Two-thirds of the price is paid with new 5% debt and one-third with new Cobb shares at $50; tax is 25%.`, `Management expects pre-tax synergies of 60 a year forever, discounted at 9%, and one-off after-tax integration costs of 80.`]]
  ],
  qs: [
    [`收購溢價（總額）最接近：`, `The total takeover premium is closest to:`, [[`6 億元`, `$600 million`], [`12 億元`, `$1,200 million`], [`21 億元`, `$2,100 million`]], 0, `(42 − 30) × 5,000 萬 = 6 億，即 40%。`, `(42 − 30) × 50 million = $600 million, or 40%.`],
    [`計入全部協同效益，不計一次性成本，備考 EPS 最接近：`, `With full synergies and no one-off costs, pro forma EPS is closest to:`, [[`2.00 元`, `$2.00`], [`2.17 元`, `$2.17`], [`2.30 元`, `$2.30`]], 1, `代價 2,100：債務 1,400、新股 700 ÷ 50 = 14。(600 + 90 − 52.5 + 45) ÷ 314 = 2.17。`, `The price is 2,100: 1,400 debt and 700 ÷ 50 = 14 new shares. (600 + 90 − 52.5 + 45) ÷ 314 = 2.17.`],
    [`不計經新股分給 Voss 股東的部分，交易為 Cobb 股東帶來的價值最接近：`, `The deal's value to Cobb's shareholders, ignoring any share of gains passed to Voss holders through new shares, is closest to:`, [[`+500`, `+500`], [`+420`, `+420`], [`−180`, `−180`]], 2, `協同效益 45 ÷ 9% = 500，減 80，減溢價 600 = −180。`, `Synergies of 45 ÷ 9% = 500, less 80, less the 600 premium = −180.`],
    [`最合適的整體結論是：`, `The best overall conclusion is that the deal:`, [[`增厚 EPS，但可能損害價值`, `Lifts EPS but may destroy value`], [`增厚 EPS，所以創造價值`, `Lifts EPS and so creates value`], [`攤薄 EPS，所以應該拒絕`, `Dilutes EPS and should be rejected`]], 0, `EPS 由 2.00 升至 2.17，但溢價高於協同效益淨值。`, `EPS goes from 2.00 to 2.17, yet the premium exceeds net synergies.`]
  ]
});
