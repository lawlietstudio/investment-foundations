/* CFA Level III · Private Markets Pathway · LM1 — Private Investments and Structures (original content) */
IF.addModule({
  id: 'l3xm1',
  intro: [
    `私人市場的資產不在交易所買賣，但佔機構組合愈來愈多。本單元比較私人與公開投資、介紹投資方法和基金結構，並說明 DPI、RVPI、TVPI 等量度。`,
    `Private assets don't trade on exchanges, yet they fill a growing part of institutional portfolios. This module contrasts private and public investing, covers methods and fund structures, and explains measures such as DPI, RVPI and TVPI.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`私人與公開市場`, `Private versus public markets`],
      blocks: [
        ['tbl', { head: [[``, ``], [`公開`, `Public`], [`私人`, `Private`]], rows: [
          [[`價格`, `Price`], [`每日交易價`, `Traded daily`], [`商議和定期估值`, `Negotiated, appraised periodically`]],
          [[`資訊`, `Information`], [`強制披露`, `Mandatory disclosure`], [`由投資者自行查證，可取得內部資料`, `Obtained by the investor, including internal data`]],
          [[`控制`, `Control`], [`多為小股東，影響有限`, `Usually a small holder with little say`], [`往往有控制權或董事席位`, `Often control or a board seat`]],
          [[`流動性`, `Liquidity`], [`高`, `High`], [`低，數年至十多年`, `Low: years to over a decade`]],
          [[`條款`, `Terms`], [`標準化`, `Standardised`], [`度身訂造`, `Tailored`]],
          [[`費用`, `Fees`], [`低`, `Low`], [`管理費加業績分成`, `Management fee plus carried interest`]]] }],
        ['p', `私人股權投資者可直接改變公司：更換管理層、改善營運、調整資本結構、合併同業。這種<b>積極擁有權</b>是價值的重要來源，也令分析由「估計價值」變成「創造價值」。`, `Private owners can change a company directly: replace managers, improve operations, reshape capital, merge rivals. This <b>active ownership</b> is a main source of value and turns analysis from estimating value into creating it.`],
        ['p', `<b>資產生命周期</b>：發展期（高風險、沒有現金流）→ 增長期 → 成熟期（現金流穩定）→ 衰退或重組期。各策略專注不同階段。`, `<b>Asset life cycle</b>: development (high risk, no cash flow), growth, maturity (steady cash flow), decline or restructuring. Each strategy works on a different stage.`],
        ['ex', `例子：同一公司，兩種投資`, `Example: one company, two routes`, `某零件商在上市時按季受分析員監察，不願關閉虧損廠房。被私有化後，新股東用兩年關廠、投資自動化，第四年重新上市。私人持有容許短期盈利下跌，換取長期改善，但投資者四年內不能套現。`, `A parts maker, watched quarterly while listed, avoided closing a loss-making plant. Taken private, its new owner spent two years closing it and automating, then relisted in year four. Private ownership let profits dip for a lasting gain, but investors couldn't cash out for four years.`],
        ['key', `私人市場以流動性換取控制、資訊和度身條款。`, `Private markets trade liquidity for control, information and tailored terms.`]
      ]
    },
    {
      id: 'l2',
      title: [`投資方法和結構`, `Methods and structures`],
      blocks: [
        ['tbl', { head: [[`方法`, `Method`], [`特點`, `Features`]], rows: [
          [[`基金（一手承諾）`, `Primary fund commitment`], [`由普通合夥人（GP）選擇和管理；分散；費用全額`, `The general partner (GP) selects and manages; diversified; full fees`]],
          [[`共同投資`, `Co-investment`], [`與基金一起投資單一項目；費用低；要有快速審查能力`, `Invest beside the fund in one deal; low fees; needs quick review`]],
          [[`直接投資`, `Direct investment`], [`沒有中介；控制最大；需要內部團隊`, `No intermediary; most control; needs an in-house team`]],
          [[`二手市場`, `Secondaries`], [`向現有投資者購入基金權益；較短 J 曲線，往往有折讓`, `Buy existing fund interests; shorter J-curve, often at a discount`]],
          [[`基金中的基金`, `Fund of funds`], [`分散和進入渠道；雙重費用`, `Diversification and access; two layers of fees`]]] }],
        ['p', `<b>有限合夥</b>：投資者是有限合夥人（LP），責任以承諾額為限；GP 管理並承擔無限責任，通常自行投入約 1–5%。基金年期約十年，另可延長。<b>有限合夥協議（LPA）</b>訂明投資範圍、費用、分派次序、關鍵人員條款和撤換 GP 的條件；個別 LP 可以<b>附函</b>取得特別條款。`, `In a <b>limited partnership</b>, investors are limited partners (LPs), liable only for their commitment; the GP manages, bears unlimited liability and usually puts in 1–5%. Funds run about ten years plus extensions. The <b>limited partnership agreement (LPA)</b> sets scope, fees, payout order, key-person terms and grounds for removing the GP; a <b>side letter</b> gives an LP special terms.`],
        ['p', `<b>其他結構</b>：<b>常青基金</b>（沒有期限，定期申購和有限贖回）、獨立管理戶口、上市工具（BDC、REIT）、控股公司和項目專用公司（SPV）。`, `<b>Other structures</b>: <b>evergreen funds</b> (no end date, periodic entry and limited exit), separately managed accounts, listed vehicles (BDCs, REITs), holding companies and special purpose vehicles (SPVs).`],
        ['key', `費用愈低，投資者自己要做的愈多。`, `The lower the fee, the more the investor must do.`]
      ]
    },
    {
      id: 'l3',
      title: [`量度表現和資產配置`, `Measuring performance and asset allocation`],
      blocks: [
        ['p', `GP 決定何時催繳和分派，因此私人基金以<b>IRR</b>（計算時間）和<b>倍數</b>（不計時間）量度。`, `Because the GP decides when to call and distribute, private funds are measured by <b>IRR</b> (which counts time) and <b>multiples</b> (which don't).`],
        ['f', [`DPI = 累計分派 ÷ 已繳資本；RVPI = 剩餘淨值 ÷ 已繳資本；TVPI = DPI + RVPI`, `DPI = distributions ÷ paid-in; RVPI = remaining value ÷ paid-in; TVPI = DPI + RVPI`], ``],
        ['w', 'pemult', {}],
        ['ex', `例子：兩隻基金`, `Example: two funds`, `甲：已繳 80，分派 60，淨值 70：DPI 0.75、RVPI 0.88、TVPI 1.63。乙：已繳 80，分派 110，淨值 15：DPI 1.38、RVPI 0.19、TVPI 1.56。甲的 TVPI 較高，但超過一半靠估值；乙已收回現金。基金愈舊，愈應看重 DPI。`, `Fund A: paid in 80, distributed 60, NAV 70, so DPI 0.75, RVPI 0.88, TVPI 1.63. Fund B: paid in 80, distributed 110, NAV 15, so DPI 1.38, RVPI 0.19, TVPI 1.56. A's TVPI is higher, but over half rests on appraisal; B has returned cash. The older the fund, the more DPI matters.`],
        ['p', `<b>IRR 的弱點</b>：假設分派能以同一回報再投資；早期分派會大幅推高；以<b>認購信貸額度</b>延遲催繳亦會提高 IRR，卻稍為降低倍數。`, `<b>IRR's flaws</b>: it assumes reinvestment at the same rate; early payouts inflate it; and delaying calls with a <b>subscription line</b> raises IRR while slightly lowering the multiple.`],
        ['f', [`公開市場等值（PME）= 分派按指數滾存至今的終值 ÷ 催繳按指數滾存的終值`, `Public market equivalent (PME) = future value of distributions ÷ future value of contributions, both grown at index returns`], `大於 1：跑贏公開市場`, `Above 1: beat the public market`],
        ['p', `<b>資產配置</b>：私人股權與上市股票的經濟因素相同，但估值平滑令表面波幅和相關性偏低；反平滑後，風險較高。<b>經理之間的差異</b>遠大於公開市場，所以能否進入優質基金十分重要。`, `<b>In allocation</b>, private and listed equity share the same economic drivers, but smoothed values make volatility and correlation look low; unsmoothed, risk is higher. <b>Dispersion between managers</b> is far wider than in public markets, so access to good funds matters greatly.`],
        ['w', 'essay', { s: [`Sorrento 退休基金第一次投資私募股權。GP 簡介：「基金第六年，淨 IRR 24%，TVPI 1.45 倍，DPI 0.30 倍。」基金曾以認購信貸額度延遲首次催繳 14 個月。以全球股票指數計算的 PME 是 0.97。`, `The Sorrento pension fund is making its first private equity investment. The GP's pitch: "Year six, net IRR 24%, TVPI 1.45x, DPI 0.30x." The fund delayed its first call by 14 months with a subscription line. Its PME against a global equity index is 0.97.`], qs: [
          { q: [`指出 IRR 具誤導性的原因，並評論 DPI。`, `Explain why the IRR may mislead, and comment on the DPI.`], a: [[`信貸額度縮短資金投入時間，推高 IRR，但沒有增加 LP 的實際財富。`, `The credit line shortens the time money is at work, raising IRR without adding to LPs' wealth.`, 2], [`第六年 DPI 只有 0.30，近八成價值（1.15 ÷ 1.45）仍是估值，未變現。`, `DPI is only 0.30 in year six: almost 80% of value (1.15 ÷ 1.45) is still appraisal, not cash.`, 2]] },
          { q: [`解釋 PME 0.97 的意思。`, `Interpret a PME of 0.97.`], a: [[`同樣的現金流投資於公開指數，結果會好約 3%；基金未能補償非流動性。`, `The same cash flows in the index would have ended about 3% better; the fund hasn't paid for illiquidity.`, 2]] }] }],
        ['key', `IRR、倍數、PME 三者一起看。舊基金看 DPI。`, `Read IRR, multiples and PME together. For old funds, look at DPI.`]
      ]
    }
  ],
  quiz: [
    [`已繳 50，分派 40，淨值 35。TVPI 是？`, `Paid-in is 50, distributions 40 and NAV 35. TVPI is:`, [[`0.80x`, `0.80x`], [`1.50x`, `1.50x`], [`0.70x`, `0.70x`]], 1, `75 ÷ 50。`, `75 ÷ 50.`],
    [`哪種方法的費用最低而控制最大，但需要內部團隊？`, `Which method has the lowest fees and most control but needs an in-house team?`, [[`直接投資`, `Direct investment`], [`基金中的基金`, `Fund of funds`], [`一手基金承諾`, `Primary fund commitment`]], 0, `沒有中介。`, `There is no intermediary.`],
    [`使用認購信貸額度，通常會：`, `Using a subscription line usually:`, [[`降低 IRR`, `Lowers IRR`], [`提高 DPI`, `Raises DPI`], [`提高 IRR`, `Raises IRR`]], 2, `縮短 LP 資金投入時間。`, `LP money is at work for less time.`],
    [`PME 是 1.15，表示：`, `A PME of 1.15 means the fund:`, [[`跑贏公開市場指數`, `Beat the public index`], [`落後公開市場指數`, `Lagged the public index`], [`IRR 是 15%`, `Has an IRR of 15%`]], 0, `大於 1。`, `It is above 1.`],
    [`有限合夥人的責任一般：`, `A limited partner's liability is generally:`, [[`無限`, `Unlimited`], [`限於承諾額`, `Limited to its commitment`], [`由 GP 決定`, `Set by the GP`]], 1, `GP 承擔無限責任。`, `The GP bears unlimited liability.`],
    [`二手市場購入基金權益的好處是：`, `A benefit of buying fund interests on the secondary market is:`, [[`沒有估值風險`, `No valuation risk`], [`保證回報`, `A guaranteed return`], [`較淺的 J 曲線`, `A shallower J-curve`]], 2, `已過早期投入階段。`, `The early investing phase has passed.`]
  ],
  terms: [
    [`已分派倍數`, `Distributed to paid-in (DPI)`, `累計分派除以已繳資本。`, `Distributions divided by paid-in capital.`],
    [`剩餘價值倍數`, `Residual value to paid-in (RVPI)`, `剩餘淨值除以已繳資本。`, `Remaining NAV divided by paid-in capital.`],
    [`總價值倍數`, `Total value to paid-in (TVPI)`, `DPI 與 RVPI 之和。`, `The sum of DPI and RVPI.`],
    [`公開市場等值`, `Public market equivalent (PME)`, `以指數回報比較私人基金現金流的量度。`, `Comparing a private fund's cash flows with index returns.`],
    [`共同投資`, `Co-investment`, `投資者與基金一起直接投資單一項目。`, `Investing directly beside a fund in a single deal.`],
    [`常青基金`, `Evergreen fund`, `沒有固定期限的私人市場基金。`, `A private fund with no fixed end date.`]
  ]
});
