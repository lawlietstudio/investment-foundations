/* CFA Level III · Portfolio Management Pathway · LM4 — Liability-Driven and Index-Based Strategies (original content) */
IF.addModule({
  id: 'l3xp4',
  intro: [
    `如果債券組合的目的是支付負債，成功與否便看能否付得起，而不是跑贏指數。本單元說明單一和多項負債的免疫策略、衍生工具疊加、風險，以及債券指數化。`,
    `When bonds exist to pay liabilities, success means paying them, not beating an index. This module covers immunising single and multiple liabilities, derivatives overlays, the risks, and bond indexing.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`單一負債的免疫`, `Immunising a single liability`],
      blocks: [
        ['p', `<b>免疫</b>令價格風險與再投資風險互相抵銷。最簡單是買入到期日相同的零息債券。使用付息債券時，要符合三個條件：`, `<b>Immunisation</b> sets price risk against reinvestment risk. The simplest way is a zero-coupon bond of matching maturity. With coupon bonds, three conditions apply:`],
        ['ol', [`資產市值 ≥ 負債現值。`, `組合<b>麥考利存續期</b> = 負債到期時間。`, `在滿足以上條件下，<b>凸性最低</b>（現金流最集中），以減少<b>結構風險</b>。`], [`Asset value ≥ present value of the liability.`, `Portfolio <b>Macaulay duration</b> = time to the liability.`, `Subject to these, <b>minimum convexity</b> (least dispersed cash flows), to cut <b>structural risk</b>.`]],
        ['f', [`凸性 =（麥考利存續期² + 麥考利存續期 + 離散度）÷（1 + 每期現金流孳息率）²`, `Convexity = (Macaulay duration² + Macaulay duration + dispersion) ÷ (1 + periodic cash flow yield)²`], `存續期相同時，離散度愈低，凸性愈低`, `At equal duration, less dispersion means less convexity`],
        ['ex', `例子：三個組合，選哪一個？`, `Example: which of three portfolios?`, `負債 1 億元，七年後支付，現值 7,600 萬。三個組合均值 7,650 萬：甲（子彈式）麥考利存續期 7.0、凸性 54；乙（槓鈴式）7.0、凸性 88；丙 6.2、凸性 44。丙的存續期不符。甲和乙均符合，甲凸性較低、結構風險較小，應選甲。`, `A liability of $100 million is due in seven years, with a present value of $76 million. Three portfolios are worth $76.5 million: A, a bullet, has Macaulay duration of 7.0 and convexity 54; B, a barbell, 7.0 and 88; C 6.2 and 44. C misses the duration. A and B fit, and A's lower convexity means less structural risk, so choose A.`],
        ['p', `<b>須定期再平衡</b>：時間過去和利率變化都會令存續期偏離目標。曲線扭曲或變陡，可令槓鈴組合不能履行負債。`, `<b>Rebalance regularly</b>: time and rate changes pull duration off target. A twist or steepening can leave a barbell short of the liability.`],
        ['key', `單一負債：存續期相等，凸性最低。`, `Single liability: match duration, minimise convexity.`]
      ]
    },
    {
      id: 'l2',
      title: [`多項負債、疊加和風險`, `Multiple liabilities, overlays and risks`],
      blocks: [
        ['tbl', { head: [[`方法`, `Approach`], [`說明`, `How it works`]], rows: [
          [[`現金流匹配`, `Cash flow matching`], [`每筆負債配對現金流；最安全、最貴、欠彈性`, `Match each payment; safest, dearest, inflexible`]],
          [[`階梯組合`, `Laddered portfolio`], [`分散到期日；凸性較高、流動性好`, `Spread maturities; more convexity, good liquidity`]],
          [[`存續期匹配`, `Duration matching`], [`資產 BPV = 負債 BPV；資產凸性須<b>高於</b>負債，但不宜過高`, `Asset BPV = liability BPV; asset convexity <b>above</b> that of liabilities, but not by much`]],
          [[`衍生工具疊加`, `Derivatives overlay`], [`以期貨或掉期收窄存續期差距，不動現有資產`, `Close the gap with futures or swaps and leave assets in place`]],
          [[`或有免疫`, `Contingent immunisation`], [`有盈餘時主動管理；盈餘跌至門檻即轉回免疫`, `Manage actively while there is a surplus; immunise if it falls to a floor`]]] }],
        ['ex', `例子：退休計劃的存續期差距`, `Example: a pension plan's gap`, `資產 4 億、存續期 6，BPV 240,000；負債 5 億、存續期 12，BPV 600,000。差距 360,000。計劃選擇對沖一半，即 180,000。20 年期收取固定掉期每百萬名義額 BPV 1,500，需要名義額 1.2 億元。`, `Assets are $400 million with duration 6 (BPV 240,000); liabilities $500 million with duration 12 (BPV 600,000): a gap of 360,000. The plan hedges half, 180,000. A 20-year receive-fixed swap has a BPV of 1,500 per $1 million, so it needs $120 million notional.`],
        ['w', 'immun', {}],
        ['p', `<b>選擇工具按利率看法</b>：預期利率下跌，用收取固定<b>掉期</b>；預期利率大幅上升，買入收取固定<b>掉期期權</b>，最多損失期權金；介乎兩者，用<b>掉期期權領口</b>（買入收取固定、沽出支付固定的掉期期權），零成本但限制得益。`, `<b>Choose by rate view</b>: if rates will fall, a receive-fixed <b>swap</b>; if they will rise a lot, buy a receiver <b>swaption</b>, risking only the premium; in between, a <b>swaption collar</b> (buy a receiver, sell a payer), at zero cost but with limits.`],
        ['p', `<b>風險</b>：模型風險（負債假設，例如壽命、離職率）；息差風險（負債按 AA 公司債折現，資產用國債或掉期對沖）；曲線風險；對手和抵押品；流動性（按市價補倉）。`, `<b>Risks</b>: model risk in liability assumptions such as longevity and turnover; spread risk (liabilities discounted on AA corporates but hedged with governments or swaps); curve risk; counterparty and collateral; and liquidity for margin calls.`],
        ['key', `多項負債：BPV 相等，資產凸性略高。利率看法決定用掉期還是掉期期權。`, `Multiple liabilities: match BPV with slightly more convexity. The rate view decides between swaps and swaptions.`]
      ]
    },
    {
      id: 'l3',
      title: [`債券指數化和選擇基準`, `Bond indexing and benchmarks`],
      blocks: [
        ['p', `追蹤債券指數較股票困難：證券數目以萬計、很多不常買賣、價格不透明、指數成分每月改變（新發行和到期），以及<b>「欠債愈多，比重愈高」</b>的問題。`, `Bond indexes are harder to track than equity ones: tens of thousands of securities, many rarely traded, opaque prices, monthly changes from issuance and maturities, and the <b>"bums" problem</b>, by which those who borrow most weigh most.`],
        ['tbl', { head: [[`方法`, `Method`], [`匹配`, `Matches`]], rows: [
          [[`完全複製`, `Full replication`], [`所有證券；成本高，很少採用`, `Every security; costly and rare`]],
          [[`增強指數`, `Enhanced indexing`], [`主要風險因子：存續期、關鍵利率存續期、行業、質素、票息、發行人；以分層抽樣`, `Primary risk factors: duration, key rate durations, sector, quality, coupon, issuer; by stratified sampling`]],
          [[`主動`, `Active`], [`容許偏離部分因子`, `Allowed to depart on some factors`]]] }],
        ['p', `增強方法：減低成本、選券、曲線定位、行業和質素偏重、贖回風險。<b>另類工具</b>：互惠基金、ETF、<b>總回報掉期</b>（資金少、對手風險、轉倉成本）、指數期貨和 CDS 指數。`, `Enhancements: lower cost, issue selection, curve positioning, sector and quality tilts, call exposure. <b>Alternatives</b>: mutual funds, ETFs, <b>total return swaps</b> (little cash, counterparty risk, renewal cost), index futures and CDS indexes.`],
        ['p', `<b>選擇基準</b>：反映投資者的存續期、信用和流動性需要；明確、可投資、事先訂明。留意指數的特徵會隨發行改變，例如低息期企業發行長債，令指數存續期上升。`, `<b>Choosing a benchmark</b>: it should reflect the investor's duration, credit and liquidity needs, and be clear, investable and known beforehand. Index features drift with issuance: when rates are low, firms issue longer bonds and index duration rises.`],
        ['w', 'essay', { s: [`Kelso 退休計劃：資產 9 億元，修正存續期 5；負債 10 億元，修正存續期 14。董事會目標對沖比率 80%。收取固定 30 年掉期每百萬名義額 BPV 是 2,000。投資總監認為利率明年或會大幅上升，但亦不排除下跌。`, `The Kelso pension plan has $900 million of assets with modified duration 5, and $1 billion of liabilities with modified duration 14. The board targets a hedging ratio of 80%. A 30-year receive-fixed swap has a BPV of 2,000 per $1 million. The CIO thinks rates may well rise sharply next year, but a fall can't be ruled out.`], qs: [
          { q: [`計算達到目標所需的掉期名義額。`, `Calculate the swap notional needed to meet the target.`], a: [[`資產 BPV 450,000；負債 BPV 1,400,000；差距 950,000。`, `Asset BPV 450,000; liability BPV 1,400,000; gap 950,000.`, 2], [`950,000 × 80% = 760,000；÷ 2,000 = 3.8 億元名義額。`, `950,000 × 80% = 760,000; ÷ 2,000 = $380 million notional.`, 2]] },
          { q: [`按投資總監的看法，建議較掉期更合適的工具並解釋。`, `Given the CIO's view, recommend a more suitable instrument than the swap and explain.`], a: [[`買入收取固定的掉期期權。`, `Buy a receiver swaption.`, 1], [`利率上升時放棄行使，只損失期權金；利率下跌時仍受保障。掉期則會在利率上升時虧損。`, `If rates rise it is left to lapse and only the premium is lost; if they fall, protection remains. A swap would lose as rates rose.`, 2]] },
          { q: [`指出對沖後仍存在的一項風險。`, `Name one risk that remains after hedging.`], a: [[`息差風險：負債以 AA 公司債孳息率折現，與掉期利率未必同步（或模型、曲線、抵押品流動性風險）。`, `Spread risk: liabilities are discounted on AA corporate yields, which may not move with swap rates (or model, curve or collateral liquidity risk).`, 1]] }] }],
        ['key', `債券指數以發債量加權，債務最多者佔比最大。`, `Bond indexes weight by debt issued, so the biggest borrowers weigh most.`]
      ]
    }
  ],
  quiz: [
    [`免疫單一負債時，存續期相同的組合應選：`, `To immunise a single liability, among portfolios of equal duration choose the one with:`, [[`凸性最高`, `The highest convexity`], [`孳息率最高`, `The highest yield`], [`凸性最低`, `The lowest convexity`]], 2, `減少結構風險。`, `This reduces structural risk.`],
    [`免疫多項負債時，資產凸性應：`, `For multiple liabilities, asset convexity should be:`, [[`略高於負債凸性`, `Slightly above that of liabilities`], [`低於負債凸性`, `Below that of liabilities`], [`等於零`, `Zero`]], 0, `非平行移動時仍能覆蓋。`, `This covers moderate shifts.`],
    [`負債 BPV 500,000，資產 BPV 300,000，對沖比率 60%。需要增加的 BPV 是？`, `Liability BPV is 500,000, asset BPV 300,000 and the hedging ratio 60%. The BPV to add is:`, [[`200,000`, `200,000`], [`120,000`, `120,000`], [`300,000`, `300,000`]], 1, `差距 200,000 × 60%。`, `The gap of 200,000 × 60%.`],
    [`計劃有存續期不足，並確信利率將下跌。最合適的工具是：`, `A plan is short duration and confident that rates will fall. The best tool is a:`, [[`收取固定掉期`, `Receive-fixed swap`], [`支付固定掉期`, `Pay-fixed swap`], [`支付固定掉期期權`, `Payer swaption`]], 0, `增加存續期，毋須付期權金。`, `It adds duration without a premium.`],
    [`或有免疫容許主動管理，條件是：`, `Contingent immunisation allows active management while:`, [[`沒有負債`, `There are no liabilities`], [`盈餘高於門檻`, `Surplus is above a floor`], [`利率不變`, `Rates don't change`]], 1, `跌至門檻便轉回免疫。`, `It reverts to immunisation at the floor.`],
    [`債券指數較難複製的原因是：`, `Bond indexes are hard to replicate because:`, [[`成分太少`, `They hold too few issues`], [`全部有公開市價`, `All have public prices`], [`很多證券不常買賣`, `Many issues rarely trade`]], 2, `並且數目眾多。`, `There are also a great many.`]
  ],
  terms: [
    [`免疫`, `Immunisation`, `令利率變動不影響履行負債的策略。`, `Structuring assets so that rate changes don't prevent paying liabilities.`],
    [`結構風險`, `Structural risk`, `曲線非平行移動令免疫失效的風險。`, `The risk that non-parallel shifts defeat immunisation.`],
    [`對沖比率`, `Hedging ratio`, `存續期差距被對沖的比例。`, `The share of the duration gap that is hedged.`],
    [`或有免疫`, `Contingent immunisation`, `有盈餘時主動管理，否則免疫的混合策略。`, `Active management while a surplus lasts, immunisation otherwise.`],
    [`增強指數`, `Enhanced indexing`, `匹配主要風險因子並小幅增值。`, `Matching primary risk factors while adding small value.`]
  ]
});
