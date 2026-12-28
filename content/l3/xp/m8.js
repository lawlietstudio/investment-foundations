/* CFA Level III · Portfolio Management Pathway · LM8 — Case Study: Institutional (Endowment) (original case) */
IF.addModule({
  id: 'l3xp8',
  intro: [
    `本單元以虛構的 Ravensworth 大學捐贈基金為例，整合全課程：流動性、非流動性溢價、衍生工具疊加、經理挑選的道德，以及 ESG。`,
    `This module draws the course together through the fictional Ravensworth University endowment: liquidity, the illiquidity premium, derivatives overlays, ethics in choosing managers, and ESG.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`流動性管理`, `Managing liquidity`],
      blocks: [
        ['p', `Ravensworth 捐贈基金 20 億元，每年支出 4.5%（9,000 萬元），支持大學預算 38%。配置：上市股票 40%、債券和現金 15%、對沖基金 15%、私募股權 20%、私人實物資產 10%。未繳承諾 2.8 億元。`, `The Ravensworth endowment has $2 billion and spends 4.5% a year ($90 million), 38% of the university's budget. It holds 40% listed equities, 15% bonds and cash, 15% hedge funds, 20% private equity and 10% private real assets, with $280 million of undrawn commitments.`],
        ['p', `<b>流動性分析步驟</b>：(1) 按<b>可變現時間</b>劃分資產；(2) 估計正常和壓力下的現金流入和流出；(3) 與政策的流動性預算比較；(4) 準備應急計劃。`, `<b>Liquidity analysis</b>: (1) sort assets by <b>time to cash</b>; (2) project cash in and out in normal and stressed times; (3) compare with a liquidity budget; (4) prepare a contingency plan.`],
        ['tbl', { head: [[`類別`, `Tier`], [`變現時間`, `Time to cash`], [`Ravensworth`, `Ravensworth`]], rows: [
          [[`高流動`, `Highly liquid`], [`一星期內`, `Within a week`], ['55%', '55%']],
          [[`半流動`, `Semi-liquid`], [`一季至一年`, `A quarter to a year`], ['15%', '15%']],
          [[`非流動`, `Illiquid`], [`一年以上`, `Over a year`], ['30%', '30%']]] }],
        ['ex', `例子：壓力測試`, `Example: stress test`, `股票跌 35%，對沖基金跌 15% 並限制贖回，私人資產入帳價跌 5%，債券不變；全年沒有分派，催繳 1.2 億，支出 9,000 萬。上市股票 5.2 億、債券和現金 3 億、對沖基金 2.55 億、私人資產 5.7 億。扣除 2.1 億流出後，流動資產 6.1 億。加上 1.2 億新繳資金，私人資產達 6.9 億，總值 15.55 億，佔 44%，遠高於 30% 目標。仍可應付現金流，但比重失衡，並要在低位沽出。`, `Equities fall 35%, hedge funds 15% with gates, private marks 5%, bonds flat. No distributions arrive; $120 million is called and $90 million spent. Listed equities are worth $520 million, bonds and cash $300 million, hedge funds $255 million, private assets $570 million. After $210 million of outflows, liquid assets are $610 million. With $120 million newly paid in, private assets reach $690 million of $1,555 million, or 44% against a 30% target. Cash holds out, but the mix is distorted and sales come at lows.`],
        ['p', `<b>工具</b>：分散承諾年份、保持信貸額度、以期貨取得敞口並保留現金、設私人資產上限範圍較闊、限制支出隨平均市值調整。`, `<b>Tools</b>: spread commitments across vintages, keep a credit line, use futures for exposure while holding cash, allow wider bands for private assets, and base spending on average values.`],
        ['key', `測試的是壓力下的現金流和比重，不是平日的平均數。`, `Test cash flow and weights under stress, not everyday averages.`]
      ]
    },
    {
      id: 'l2',
      title: [`非流動性溢價和衍生工具疊加`, `The illiquidity premium and overlays`],
      blocks: [
        ['p', `<b>非流動性溢價</b>：長年期投資者放棄隨時變現，換取額外回報。可用同類流動資產加一個<b>認沽期權</b>理解：愈長鎖定期，溢價理應愈高。但實證難以分開溢價、槓桿、小型股效應和經理能力，而且未必每次都得到補償。`, `The <b>illiquidity premium</b> pays long-term investors for giving up ready cash. It can be seen as the value of a <b>put option</b> forgone: the longer the lock-up, the larger it should be. In practice it is hard to separate from leverage, size and manager skill, and isn't always earned.`],
        ['tbl', { head: [[``, ``], [`現貨市場`, `Cash market`], [`期貨`, `Futures`], [`總回報掉期`, `Total return swap`]], rows: [
          [[`成本`, `Cost`], [`交易成本較高，持有成本低`, `Dearer to trade, cheap to hold`], [`交易便宜，有轉倉成本`, `Cheap to trade, with roll cost`], [`融資息差`, `A financing spread`]],
          [[`資金`, `Cash`], [`全額`, `Full`], [`保證金`, `Margin`], [`抵押品`, `Collateral`]],
          [[`適合`, `Suits`], [`長期、策略性改變`, `Lasting, strategic change`], [`短期、戰術`, `Short-term, tactical`], [`特定指數、沒有期貨的市場`, `Specific indexes without futures`]]] }],
        ['ex', `例子：以疊加再平衡`, `Example: rebalancing with an overlay`, `股市急升後，上市股票比重 45%，目標 40%；基金值 22 億，超出 1.1 億。沽出標普期貨（每張 25 萬元）440 張，買入同額國債期貨。毋須贖回經理，亦可在兩三日內完成。若偏離是永久的策略改變，便應以現貨落實，因為期貨每季轉倉有成本。`, `After a rally, listed equities are 45% of $2.2 billion against a 40% target: $110 million too much. Sell 440 equity futures at $250,000 each and buy the same value of Treasury futures. No manager is redeemed and it takes days. For a lasting strategic change use cash markets, since futures cost money to roll each quarter.`],
        ['p', `<b>疊加風險</b>：基差、現金不足以支付保證金、槓桿、對手，以及期貨未能反映組合的主動部分。`, `<b>Overlay risks</b>: basis, cash for margin, leverage, counterparties, and futures that don't match the portfolio's active holdings.`],
        ['key', `短期用衍生工具，長期用現貨。非流動性溢價不是保證。`, `Derivatives for the short term, cash markets for the long. The illiquidity premium isn't guaranteed.`]
      ]
    },
    {
      id: 'l3',
      title: [`經理挑選的道德、ESG 和綜合題`, `Ethics in manager selection, ESG and a full case`],
      blocks: [
        ['p', `<b>道德</b>：委員會成員和職員須披露與候選經理的關係並迴避（VI(A)）；拒絕影響獨立的款待（I(B)）；有充分盡職審查（V(A)）；保存紀錄（V(C)）；保密經理的資料（III(E)）；不可按關係或捐款選人（III(A)）。`, `<b>Ethics</b>: committee members and staff disclose ties to candidates and stand aside (VI(A)); refuse hospitality that threatens independence (I(B)); carry out full due diligence (V(A)); keep records (V(C)); keep managers' information confidential (III(E)); and never choose by friendship or donations (III(A)).`],
        ['p', `<b>ESG</b>：長年期機構是「<b>全域擁有人</b>」，持有整個市場，因此關注氣候等系統性風險。做法：把 ESG 納入盡職審查、投票和溝通、主題投資、排除。難處：定義和數據不一、與回報目標的取捨、持份者意見不同、外聘經理的監察。`, `<b>ESG</b>: long-term institutions are "<b>universal owners</b>" of the whole market and so care about systemic risks such as climate. They integrate ESG in due diligence, vote and engage, invest in themes, or exclude. Difficulties: inconsistent definitions and data, trade-offs with return, differing stakeholders, and monitoring outside managers.`],
        ['w', 'essay', { s: [`Ravensworth 投資辦公室建議：把私募股權由 20% 增至 30%，資金來自債券和現金（15% 減至 5%），理由是「我們有永久年期，非流動性溢價必然令回報提高」。同時，投資委員會主席 Dorian 提議聘用 Kestrel 私募基金；他的女兒是 Kestrel 的合夥人，他在會前只告訴了投資總監。學生要求捐贈基金於一年內撤出所有化石燃料。`, `Ravensworth's investment office proposes raising private equity from 20% to 30%, funded from bonds and cash (15% down to 5%), because "we have a perpetual horizon, and the illiquidity premium is bound to lift returns". Meanwhile committee chair Dorian proposes hiring the Kestrel buyout fund; his daughter is a partner there, which he has told only the chief investment officer. Students demand that the endowment leave all fossil fuels within a year.`], qs: [
          { q: [`評估配置建議，指出兩個問題並提出替代做法。`, `Evaluate the allocation proposal: identify two problems and suggest an alternative.`], a: [[`流動性：每年支出 9,000 萬加催繳，債券和現金只剩 1 億，壓力時須低價沽股。`, `Liquidity: with $90 million of spending plus calls, only $100 million of bonds and cash would remain, forcing equity sales at lows under stress.`, 2], [`溢價並非必然：結果分散、受費用和槓桿影響，並取決於能否選中頂級經理。`, `The premium isn't certain: outcomes vary, fees and leverage matter, and results depend on access to top managers.`, 2], [`替代：分數年逐步增加（例如至 23–25%），資金主要來自上市股票，並設流動性下限和信貸額度。`, `Alternative: raise it gradually over years, say to 23–25%, mainly from listed equities, with a liquidity floor and credit line.`, 2]] },
          { q: [`Dorian 應怎樣做？引用準則。`, `What should Dorian do? Cite the Standards.`], a: [[`VI(A)：向整個委員會全面披露女兒的利益，並迴避討論和投票。`, `VI(A): disclose his daughter's interest fully to the whole committee and stand aside from discussion and vote.`, 2], [`由其他成員按同一準則作盡職審查並記錄（V(A)、V(C)）。`, `Others should carry out and record due diligence on the same criteria as for rivals (V(A), V(C)).`, 1]] },
          { q: [`就撤資要求，建議一個平衡做法。`, `Recommend a balanced response to the divestment demand.`], a: [[`先界定範圍和對分散、回報和成本的影響；私人基金不能一年內退出；可由直接持有開始分階段減持，配合投票、溝通和轉型投資，並定期匯報。`, `Define scope and assess effects on diversification, return and cost; private funds can't be exited in a year; phase out direct holdings first, alongside voting, engagement and transition investments, and report regularly.`, 3]] }] }],
        ['key', `永久年期不等於沒有流動性需要。披露要向整個委員會作出。`, `A perpetual horizon doesn't remove liquidity needs. Disclose to the whole committee.`]
      ]
    }
  ],
  quiz: [
    [`股市大跌後，私人資產比重急升，主要因為：`, `After an equity crash, the private share jumps mainly because:`, [[`上市資產縮水而私人估值滯後`, `Listed assets shrink while private marks lag`], [`私人資產真的升值`, `Private assets have really risen`], [`支出減少`, `Spending has fallen`]], 0, `分母效應。`, `This is the denominator effect.`],
    [`短期戰術性增加股票敞口，最合適使用：`, `For a short-term tactical rise in equity exposure, best use:`, [[`聘用新股票經理`, `A new equity manager`], [`股票指數期貨`, `Equity index futures`], [`增加私募股權`, `More private equity`]], 1, `快、便宜、易撤回。`, `They are quick, cheap and easy to reverse.`],
    [`股票超出目標 5,000 萬，每張期貨值 20 萬。應沽出：`, `Equities are $50 million over target and a contract is worth $200,000. Sell:`, [[`25 張`, `25`], [`1,000 張`, `1,000`], [`250 張`, `250`]], 2, `5,000 萬 ÷ 20 萬。`, `$50 million ÷ $200,000.`],
    [`非流動性溢價理論上應隨哪項上升？`, `In theory the illiquidity premium should rise with:`, [[`鎖定期長度`, `The length of the lock-up`], [`每日成交量`, `Daily volume`], [`報價透明度`, `Price transparency`]], 0, `放棄的期權愈有價值。`, `The option given up is worth more.`],
    [`職員獲候選經理邀請全費旅行，應：`, `A candidate manager offers staff an all-paid trip. Staff should:`, [[`接受並評分較寬鬆`, `Accept and be generous`], [`拒絕`, `Decline`], [`接受但不告訴委員會`, `Accept but not tell`]], 1, `準則 I(B)。`, `Standard I(B) applies.`],
    [`「全域擁有人」關注系統性 ESG 風險，因為：`, `"Universal owners" care about systemic ESG risk because they:`, [[`只持有一隻股票`, `Own a single stock`], [`年期很短`, `Have short horizons`], [`持有整個市場，難以分散`, `Own the whole market`]], 2, `市場整體風險不能靠分散消除。`, `Market-wide risk can't be diversified away.`]
  ],
  terms: [
    [`可變現時間`, `Time to cash`, `把資產變成現金所需的時間。`, `How long it takes to turn an asset into cash.`],
    [`流動性預算`, `Liquidity budget`, `政策訂明各流動級別的最低或最高比重。`, `Policy minimums or maximums for each liquidity tier.`],
    [`非流動性溢價`, `Illiquidity premium`, `因放棄流動性而要求的額外回報。`, `Extra return for giving up liquidity.`],
    [`衍生工具疊加`, `Derivatives overlay`, `在不變動持倉下以衍生工具調整敞口。`, `Adjusting exposure with derivatives while holdings stay put.`],
    [`全域擁有人`, `Universal owner`, `持有整個市場的長期機構。`, `A long-term institution that owns the whole market.`]
  ]
});
