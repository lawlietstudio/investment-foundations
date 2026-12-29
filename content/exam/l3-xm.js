/* Mock exam item sets — CFA Level III · Private Markets Pathway. Original cases written for this site; not CFA Institute material. */
IF.addCase('l3xm1', { title: [`比較兩隻私募基金`, `Comparing two private funds`], v: [
  ['p', `Osprey 退休基金檢視兩隻同年成立、現處第七年的私募基金（百萬元）：`, `The Osprey pension fund reviews two private equity funds of the same vintage, both in year seven ($ millions):`],
  ['tbl', { head: [[``, ``], [`已繳`, `Paid-in`], [`分派`, `Distributed`], [`淨值`, `NAV`], 'IRR', 'PME'], rows: [['M', '200', '90', '270', '19%', '1.05'], ['N', '200', '260', '60', '17%', '1.12']] }],
  ['p', `基金 M 使用認購信貸額度，把首兩年催繳各延遲約九個月；基金 N 沒有。Osprey 亦獲邀與 N 共同投資一間公司，須四星期內決定。`, `Fund M used a subscription line to delay calls by about nine months in each of the first two years; N didn't. Osprey is also invited to co-invest with N in one company and must decide within four weeks.`]],
  qs: [
    [`基金 M 的 TVPI 是：`, `Fund M's TVPI is:`, [[`1.80x`, `1.80x`], [`1.35x`, `1.35x`], [`0.45x`, `0.45x`]], 0, `360 ÷ 200。`, `360 ÷ 200.`],
    [`基金 N 的 DPI 是：`, `Fund N's DPI is:`, [[`0.30x`, `0.30x`], [`1.60x`, `1.60x`], [`1.30x`, `1.30x`]], 2, `260 ÷ 200。`, `260 ÷ 200.`],
    [`為何不應單憑 IRR 認為 M 較佳？`, `Why shouldn't M be judged better on IRR alone?`, [[`IRR 沒有計算時間`, `IRR ignores time`], [`信貸額度推高了 M 的 IRR`, `A credit line lifted M's IRR`], [`N 的 PME 較低`, `N has a lower PME`]], 1, `而且 N 的 PME 較高、已收回現金。`, `N also has a higher PME and has returned cash.`],
    [`共同投資的主要要求是：`, `Co-investing mainly requires:`, [[`快速完成盡職審查的能力`, `Capacity for quick due diligence`], [`支付雙重費用`, `Paying two layers of fees`], [`承擔無限責任`, `Accepting unlimited liability`]], 0, `並接受集中風險。`, `It also means accepting concentration.`]] });
IF.addCase('l3xm2', { title: [`Garnet 收購基金的價值來源`, `Where Garnet's gains came from`], v: [
  ['p', `Garnet 收購基金以 EBITDA 4,000 萬元的 9 倍買入公司，淨負債 2 億元。四年後以 EBITDA 5,000 萬元的 11 倍售出，淨負債 1.5 億元。`, `The Garnet buyout fund bought a company at 9x EBITDA of $40 million with $200 million of net debt. Four years later it sold at 11x EBITDA of $50 million with $150 million of net debt.`],
  ['p', `基金採用逐項分派，沒有回撥條款。買家是另一隻私募基金，Osprey 在兩隻基金都有投資。`, `The fund pays carry deal by deal without a clawback. The buyer is another private equity fund, and Osprey is invested in both.`]],
  qs: [
    [`退出時股本是：`, `Equity at exit is:`, [[`3.5 億元`, `$350 million`], [`4 億元`, `$400 million`], [`5.5 億元`, `$550 million`]], 1, `550 − 150。`, `550 − 150.`],
    [`股本增值中，倍數擴張佔：`, `Of the gain in equity, multiple expansion supplied:`, [[`1 億元`, `$100 million`], [`9,000 萬元`, `$90 million`], [`5,000 萬元`, `$50 million`]], 0, `2 × 50；增長 90、減債 50。`, `2 × 50; growth gave 90 and debt paydown 50.`],
    [`對 LP 而言，最應爭取的條款是：`, `The term LPs should press for most is:`, [[`較高管理費`, `A higher management fee`], [`延長投資期`, `A longer investment period`], [`回撥條款`, `A clawback`]], 2, `逐項分派需要回撥保障。`, `Deal-by-deal carry needs one.`],
    [`這項退出對 Osprey 的問題是：`, `The problem with this exit for Osprey is that it:`, [[`同一資產要兩邊付費`, `Pays fees on both sides of the same asset`], [`完全沒有收回現金`, `Receives no cash at all`], [`必須等禁售期屆滿`, `Must wait for a lock-up to end`]], 0, `二次收購的常見問題。`, `This is common in secondary buyouts.`]] });
IF.addCase('l3xm3', { title: [`Tern 創投的條款書`, `Tern Ventures' term sheet`], v: [
  ['p', `Tern 創投考慮向 Pika 投入 800 萬元。預期六年後公司值 3 億元，要求回報 40%（1.4<sup>6</sup> = 7.53）。日後集資預計攤薄 30%。Tern 要求 1 倍不參與的清算優先權。`, `Tern Ventures may invest $8 million in Pika. It expects a value of $300 million in six years and requires 40% (1.4<sup>6</sup> = 7.53). Later rounds should dilute it by 30%. Tern wants a 1x non-participating liquidation preference.`]],
  qs: [
    [`未計攤薄的投資後估值約是：`, `Post-money value before dilution is about:`, [[`5,360 萬元`, `$53.6 million`], [`2.14 億元`, `$214 million`], [`3,980 萬元`, `$39.8 million`]], 2, `300 ÷ 7.53。`, `300 ÷ 7.53.`],
    [`Tern 現時需要的股權約是：`, `The ownership Tern needs today is about:`, [[`28.7%`, `28.7%`], [`20.1%`, `20.1%`], [`14.1%`, `14.1%`]], 0, `20.1% ÷ 0.7。`, `20.1% ÷ 0.7.`],
    [`如佔 25%，公司以 2,400 萬元售出，Tern 取得：`, `If Tern owns 25% and Pika sells for $24 million, Tern gets:`, [[`600 萬元`, `$6 million`], [`800 萬元`, `$8 million`], [`1,200 萬元`, `$12 million`]], 1, `優先權高於轉換所得 600 萬。`, `The preference beats the $6 million from converting.`],
    [`創投要求回報這麼高，主要因為：`, `Venture investors require such high returns mainly because:`, [[`大部分項目會失敗`, `Most investments fail`], [`公司負債很高`, `The companies carry heavy debt`], [`每年都派息`, `They pay yearly dividends`]], 0, `亦包括非流動性。`, `Illiquidity adds to it.`]] });
IF.addCase('l3xm4', { title: [`Dunmore 直接貸款`, `Dunmore Direct Lending`], v: [
  ['p', `Dunmore 比較兩項貸款（百萬元）：`, `Dunmore compares two loans ($ millions):`],
  ['tbl', { head: [[``, ``], 'EBITDA', [`債務`, `Debt`], [`利率`, `Rate`], [`資本開支和稅`, `Capex and tax`], [`企業價值`, `Enterprise value`], [`契約`, `Covenants`]], rows: [[[`甲：一體化`, `A: unitranche`], '50', '250', '10%', '10', '450', [`每季測試，槓桿上限 6.0 倍`, `Tested quarterly, leverage up to 6.0x`]], [[`乙：夾層`, `B: mezzanine`], '50', [`優先 200 + 夾層 80`, `200 senior + 80 mezzanine`], [`優先 8%、夾層現金 10% 加 PIK 4%`, `8% senior; mezzanine 10% cash + 4% PIK`], '10', '450', [`發生性`, `Incurrence`]]] }],
  ['p', `甲的年違約概率 3%，損失率 35%。`, `A's yearly default probability is 3% and loss 35%.`]],
  qs: [
    [`甲的固定費用覆蓋率是：`, `A's fixed-charge cover is:`, [[`2.0x`, `2.0x`], [`1.6x`, `1.6x`], [`1.8x`, `1.8x`]], 1, `40 ÷ 25。`, `40 ÷ 25.`],
    [`乙的總 LTV 約是：`, `B's total LTV is about:`, [[`62%`, `62%`], [`44%`, `44%`], [`56%`, `56%`]], 0, `280 ÷ 450。`, `280 ÷ 450.`],
    [`甲扣除信用損失的預期回報約是：`, `A's expected return after credit losses is about:`, [[`7.0%`, `7.0%`], [`9.65%`, `9.65%`], [`8.95%`, `8.95%`]], 2, `10 − 1.05。`, `10 − 1.05.`],
    [`甲的貸款人可較早介入，因為：`, `A's lender can step in earlier because of:`, [[`維持性契約`, `Maintenance covenants`], [`PIK 利息`, `PIK interest`], [`認股權證`, `Warrants`]], 0, `每季測試。`, `They are tested every quarter.`]] });
IF.addCase('l3xm5', { title: [`Calloway 航空重組`, `Restructuring Calloway Air`], v: [
  ['p', `Calloway 航空的業務有盈利，但負債過重。重組後 EBITDA 8,000 萬元，估值 5.5 倍。債務：DIP 5,000 萬元；有抵押債 2.6 億元；無抵押債 2 億元（市價 40）；次級債 1 億元（市價 5）。預計兩年完成。`, `Calloway Air runs a profitable business with too much debt. After reorganisation EBITDA should be $80 million, valued at 5.5x. Claims: DIP $50 million; secured $260 million; unsecured $200 million, trading at 40; subordinated $100 million, trading at 5. It should take two years.`]],
  qs: [
    [`Calloway 的困境最適合描述為：`, `Calloway's distress is best described as:`, [[`財務困境`, `Financial`], [`經營困境`, `Operational`], [`流動性過剩`, `Excess liquidity`]], 0, `業務可行，負債過重。`, `The business is sound; the debt isn't.`],
    [`無抵押債的預期收回率是：`, `Expected recovery on the unsecured debt is:`, [[`40%`, `40%`], [`100%`, `100%`], [`65%`, `65%`]], 2, `（440 − 310）÷ 200。`, `(440 − 310) ÷ 200.`],
    [`以 40 買入無抵押債，年化回報約是：`, `Buying the unsecured at 40 gives an annualised return of about:`, [[`62.5%`, `62.5%`], [`27.5%`, `27.5%`], [`12.5%`, `12.5%`]], 1, `√(65 ÷ 40) − 1。`, `√(65 ÷ 40) − 1.`],
    [`想取得公司控制權的投資者，應收集：`, `An investor seeking control should gather the:`, [[`無抵押債`, `Unsecured debt`], [`次級債`, `Subordinated debt`], [`DIP 貸款`, `DIP loan`]], 0, `它是支點證券。`, `It is the fulcrum security.`]] });
IF.addCase('l3xm6', { title: [`Larch 地產基金`, `The Larch property fund`], v: [
  ['p', `Larch 基金研究一座舊倉庫：買價 6,000 萬元，NOI 330 萬元；投入 2,000 萬元改建為物流中心，穩定後 NOI 560 萬元。市場同類物業資本化率 5.6%。買入貸款佔買價 50%，利率 5%。`, `The Larch fund is studying an old warehouse: price $60 million, NOI $3.3 million. Spending $20 million to turn it into a logistics centre would lift stabilised NOI to $5.6 million. Similar properties trade at a 5.6% cap rate. The loan is 50% of the price at 5%.`],
  ['p', `基金亦考慮一片林地。木材價格現時處於十年低位。`, `It is also considering timberland; timber prices are at a ten-year low.`]],
  qs: [
    [`改建前的現金回報率是：`, `Cash-on-cash return before the works is:`, [[`5.5%`, `5.5%`], [`6.0%`, `6.0%`], [`11.0%`, `11.0%`]], 1, `（3.3 − 1.5）÷ 30。`, `(3.3 − 1.5) ÷ 30.`],
    [`發展利差是：`, `The development spread is:`, [[`1.4%`, `1.4%`], [`7.0%`, `7.0%`], [`0.1%`, `0.1%`]], 0, `5.6 ÷ 80 = 7.0%，減 5.6%。`, `5.6 ÷ 80 = 7.0%, less 5.6%.`],
    [`完成後的價值約是：`, `Value on completion is about:`, [[`8,000 萬元`, `$80 million`], [`9,000 萬元`, `$90 million`], [`1 億元`, `$100 million`]], 2, `5.6 ÷ 5.6%。`, `5.6 ÷ 5.6%.`],
    [`購入林地後如價格仍低，管理者最宜：`, `If prices stay low after buying the timberland, the manager should:`, [[`延遲砍伐`, `Delay the harvest`], [`立即全部砍伐`, `Harvest everything now`], [`改種一年生作物`, `Plant annual crops`]], 0, `樹木繼續生長增值。`, `The trees go on growing in value.`]] });
IF.addCase('l3xm7', { title: [`Westbay 污水處理項目`, `The Westbay wastewater project`], v: [
  ['p', `Westbay 污水處理廠是新建的公私合營項目，政府按可用性付款 20 年，其後無償交還。每年 CFADS 2,600 萬元；貸款人要求 DSCR 最少 1.30，利率 5%，年期 20 年（年金系數 12.46）。`, `The Westbay wastewater plant is a new PPP. Government pays for availability for 20 years, after which it is handed over free. CFADS is $26 million a year; lenders want a DSCR of at least 1.30 at 5% over 20 years (annuity factor 12.46).`],
  ['p', `承建商提出固定總價交鑰匙合約。股本要求回報 11%（20 年年金系數 7.963）。`, `The contractor offers a fixed-price turnkey contract. Equity requires 11% (20-year annuity factor 7.963).`]],
  qs: [
    [`債務承擔力約是：`, `Debt capacity is about:`, [[`3.24 億元`, `$324 million`], [`2.49 億元`, `$249 million`], [`4 億元`, `$400 million`]], 1, `20 × 12.46。`, `20 × 12.46.`],
    [`股本價值約是：`, `The value of equity is about:`, [[`2.07 億元`, `$207 million`], [`5,450 萬元`, `$54.5 million`], [`4,780 萬元`, `$47.8 million`]], 2, `6 × 7.963，不計終值。`, `6 × 7.963, with no terminal value.`],
    [`項目營運期的主要風險是：`, `The main risk once operating is:`, [[`設施的可用程度`, `Plant performance`], [`用水量下跌`, `Falling water use`], [`電力市場價格`, `Power market prices`]], 0, `按可用性而非需求付款。`, `Payment is for availability, not demand.`],
    [`建築期完成後，投資者最可能：`, `Once construction is done, investors will most likely:`, [[`要求更高回報`, `Demand a higher return`], [`以較低成本再融資`, `Refinance at a lower cost`], [`增加建築保險`, `Buy more construction cover`]], 1, `風險已下降。`, `Risk has fallen.`]] });
