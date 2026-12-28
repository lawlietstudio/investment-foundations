/* CFA Level III · Asset Allocation · LM3 — Overview of Asset Allocation (original content) */
IF.addModule({
  id: 'l3aa3',
  intro: [
    `資產配置是投資政策中影響最大的決定。本單元由管治開始，把資產負債表擴展到人力資本等「經濟」項目，再比較三種配置方法，並說明落實和再平衡時的策略選擇。`,
    `Asset allocation is the policy decision with the greatest effect. This module starts with governance, widens the balance sheet to "economic" items such as human capital, compares three approaches to allocation, and covers strategic choices in implementation and rebalancing.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`管治和經濟資產負債表`, `Governance and the economic balance sheet`],
      blocks: [
        ['p', `有效的<b>投資管治</b>有六個要素：清楚的長短期目標、把決策權分給有能力和時間的人、訂立<b>投資政策聲明</b>、決定並檢討策略性資產配置、監察表現的報告架構，以及定期的<b>管治審核</b>。`, `Good <b>investment governance</b> has six elements: clear long- and short-term objectives; decision rights given to those with the skill and time; an <b>investment policy statement</b>; approval and review of the strategic asset allocation; a reporting framework; and periodic <b>governance audits</b>.`],
        ['p', `<b>經濟資產負債表</b>在財務資產和負債以外，加入<b>延伸資產</b>（人力資本、退休金權益、捐贈基金的預期捐款、主權基金未開採的資源）和<b>延伸負債</b>（預期消費、將來支出）。`, `The <b>economic balance sheet</b> adds to financial assets and liabilities the <b>extended assets</b> (human capital, pension rights, expected gifts to an endowment, a sovereign's resources in the ground) and <b>extended liabilities</b> (planned consumption, future payouts).`],
        ['ex', `例子：兩位同齡投資者`, `Example: two investors of one age`, `兩人各有金融資產 100 萬。公務員的人力資本現值 200 萬，收入穩定，像債券；股票經紀亦是 200 萬，收入與股市同步，像股票。如果兩人都想總財富（300 萬）中有 30% 即 90 萬在股票：公務員可以把 90 萬金融資產放股票；股票經紀的人力資本中如已有 80 萬等同股票，只需 10 萬。`, `Both have financial assets of $1 million. The civil servant's human capital is worth $2 million with bond-like income; the stockbroker's is also $2 million but moves with the market. If each wants 30% of total wealth of $3 million, or $900,000, in equities, the civil servant can put $900,000 of financial assets in shares. If $800,000 of the broker's human capital is equity-like, only $100,000 more is needed.`],
        ['p', `人力資本隨年齡下降，金融資產上升，因此金融組合的股票比重通常隨年齡下降（假設人力資本似債券）。`, `Human capital shrinks with age while financial assets grow, so the equity share of the financial portfolio usually falls with age, assuming human capital is bond-like.`],
        ['key', `配置要看整個經濟資產負債表。工作收入像股票的人，金融組合應少持股票。`, `Allocate on the whole economic balance sheet. If your job behaves like equity, hold less equity in the portfolio.`]
      ]
    },
    {
      id: 'l2',
      title: [`三種方法和資產類別`, `Three approaches, and asset classes`],
      blocks: [
        ['tbl', { head: [[``, ``], [`只看資產`, `Asset-only`], [`相對負債`, `Liability-relative`], [`目標為本`, `Goals-based`]], rows: [
          [[`目標`, `Aim`], [`在既定風險下最大回報（夏普比率）`, `Most return for risk (Sharpe ratio)`], [`支付法定或準負債，並投資盈餘`, `Fund legal or quasi-liabilities and invest the surplus`], [`以指定機率達成多個目標`, `Meet several goals at stated probabilities`]],
          [[`風險`, `Risk`], [`波幅、追蹤風險、下跌風險`, `Volatility, tracking risk, downside`], [`資產不足以支付負債；盈餘波動`, `Shortfall against liabilities; surplus volatility`], [`達不到目標的機率`, `Probability of missing goals`]],
          [[`適合`, `Suits`], [`捐贈基金、基金會、主權基金`, `Endowments, foundations, sovereign funds`], [`退休計劃、銀行、保險`, `Pension plans, banks, insurers`], [`個人和家族`, `Individuals and families`]]] }],
        ['p', `<b>資產類別</b>應符合五項準則：類別內部同質；互相排斥；有分散作用（與其他類別相關性不高，經驗上低於 0.95）；合起來涵蓋大部分可投資財富；能吸納投資者組合的重大部分而不影響流動性。`, `<b>Asset classes</b> should meet five criteria: homogeneous within; mutually exclusive; diversifying (correlations not extremely high, say under 0.95); together covering most investable wealth; and able to absorb a meaningful share of the portfolio without hurting liquidity.`],
        ['p', `<b>風險因子法</b>：很多資產類別都受同一因子（增長、通脹、利率、信用、流動性）影響，表面分散而實質不是。按因子配置，可以直接控制承受的風險；但因子不能直接購買，要用資產類別的長短倉組合建立。`, `<b>Risk factors</b>: many classes share drivers such as growth, inflation, rates, credit and liquidity, so diversification may be illusory. Allocating by factor controls risk directly, though factors can't be bought outright and must be built from long and short positions.`],
        ['ex', `例子：表面分散`, `Example: illusory diversification`, `組合持有本國股票、外國股票、高收益債券和私募股權各 25%，似乎分散，但四者都主要受增長因子影響。增長因子大跌時，全部同時虧損。`, `A portfolio holds 25% each in domestic equity, foreign equity, high-yield bonds and private equity. It looks diversified, but all four load mainly on growth. When growth disappoints, all lose together.`],
        ['key', `有法定負債用相對負債法；多個個人目標用目標為本法。看因子才知道是否真正分散。`, `Use liability-relative with legal liabilities, goals-based with several personal goals. Factors reveal whether you are truly diversified.`]
      ]
    },
    {
      id: 'l3',
      title: [`基準組合、落實和再平衡`, `Baseline, implementation and rebalancing`],
      blocks: [
        ['p', `<b>全球市場組合</b>包含所有可投資資產，是分散最充分、不帶看法的起點，亦有助減少<b>本土偏好</b>。實際上難以完整複製（特別是私人資產），通常以上市指數近似，再按客戶情況調整。`, `The <b>global market portfolio</b> holds every investable asset. It is the most diversified, view-free starting point and helps curb <b>home bias</b>. Private assets make it hard to replicate, so listed indexes approximate it, then it is adjusted for the client.`],
        ['p', `<b>落實的選擇有兩層</b>：資產配置可以被動（緊守策略配置）或主動（<b>戰術性資產配置</b>）；每個類別內部亦可以被動或主動。主動程度視乎：可用的投資工具、能否擴大規模、需要多少客製化、主動管理淨回報的信心，以及稅務。`, `<b>Implementation has two layers</b>: the allocation itself can be passive (hold the strategic mix) or active (<b>tactical asset allocation</b>), and so can each class. How active to be depends on available vehicles, scalability, customisation needed, belief in net alpha, and tax.`],
        ['p', `<b>風險預算</b>回答「在哪裏承受風險、承受多少」，可以是絕對（總風險）或相對（主動風險）。應把主動風險用於預期資訊比率最高的地方。`, `<b>Risk budgeting</b> says where to take risk and how much, in absolute (total) or relative (active) terms. Spend active risk where the expected information ratio is highest.`],
        ['p', `<b>再平衡</b>是維持紀律的做法，並帶來逆向投資的效果。可按<b>日曆</b>（簡單，但與市況無關）或按<b>百分比範圍</b>（監察較頻，控制較好）進行。`, `<b>Rebalancing</b> keeps discipline and is contrarian in effect. It may follow the <b>calendar</b> (simple but blind to markets) or <b>percentage ranges</b> (more monitoring, better control).`],
        ['w', 'essay', { s: [`Lim 太太 45 歲，是上市科技公司的行政人員，年薪連花紅與公司股價和科技業景氣密切相關。她有金融資產 300 萬元，其中 180 萬是僱主股票，其餘是本地股票。她有三個目標：五年後支付子女大學學費（必須）、62 歲退休（重要）、購買度假屋（希望）。`, `Mrs Lim, 45, is an executive at a listed technology company; her pay and bonus track its share price and the sector. She has $3 million of financial assets, $1.8 million in her employer's shares and the rest in local equities. Her goals are university fees in five years (must have), retirement at 62 (important) and a holiday home (nice to have).`], qs: [
          { q: [`用經濟資產負債表說明她現時配置的主要問題，並提出兩項建議。`, `Using the economic balance sheet, explain the main problem with her allocation and make two recommendations.`], a: [[`她的人力資本本身已像科技股；加上六成金融資產在僱主股票，總財富高度集中於同一風險。`, `Her human capital is already like technology equity, and with 60% of financial assets in her employer, total wealth is concentrated in one risk.`, 3], [`減持僱主股票，轉向其他行業和全球股票（以全球市場組合為起點）。`, `Cut the employer's shares and move into other sectors and global equities, starting from the global market portfolio.`, 2], [`加入優質債券等與科技業相關性低的資產，抵銷人力資本風險。`, `Add high-quality bonds and other assets with low correlation to technology to offset her human capital.`, 2]] },
          { q: [`哪種資產配置方法最適合她？說明理由。`, `Which allocation approach suits her best? Justify.`], a: [[`目標為本法。`, `Goals-based.`, 1], [`她有多個優先次序、期限和所需成功機率都不同的目標，可以分別配以不同子組合。`, `She has several goals differing in priority, horizon and required probability, each of which can have its own sub-portfolio.`, 2]] }] }],
        ['key', `由全球市場組合出發，按客戶調整。主動風險放在最有把握的地方。再平衡要有規則。`, `Start from the global market portfolio and adjust for the client. Spend active risk where you have most confidence. Rebalance by rule.`]
      ]
    }
  ],
  quiz: [
    [`哪位投資者的金融組合最應減少股票？`, `Whose financial portfolio should hold the least equity?`, [[`終身聘用的公立學校教師`, `A tenured state-school teacher`], [`收入隨股市波動的投資銀行家`, `A banker whose income tracks markets`], [`領取政府長俸的退休人士`, `A retiree on a government pension`]], 1, `人力資本已像股票。`, `Human capital is already equity-like.`],
    [`界定福利退休計劃最適合哪種方法？`, `Which approach best suits a defined benefit pension plan?`, [[`相對負債`, `Liability-relative`], [`只看資產`, `Asset-only`], [`目標為本`, `Goals-based`]], 0, `有法定負債。`, `It has legal liabilities.`],
    [`哪項不是資產類別的合理準則？`, `Which isn't a sound criterion for an asset class?`, [[`類別內部同質`, `Homogeneity within the class`], [`與其他類別互相排斥`, `Mutual exclusivity`], [`與其他類別完全正相關`, `Perfect correlation with others`]], 2, `應有分散作用。`, `It should diversify.`],
    [`全球市場組合作為起點，主要好處是？`, `The main benefit of starting from the global market portfolio is that it:`, [[`充分分散並減少本土偏好`, `Diversifies fully and curbs home bias`], [`保證最高回報`, `Guarantees the highest return`], [`毋須考慮客戶限制`, `Removes the need for client constraints`]], 0, `其後仍要按客戶調整。`, `It must still be adjusted for the client.`],
    [`容許資產比重短期偏離策略配置，以捕捉市場機會，稱為：`, `Letting weights depart from strategy for a time to exploit opportunities is:`, [[`日曆再平衡`, `Calendar rebalancing`], [`戰術性資產配置`, `Tactical asset allocation`], [`負債對沖`, `Liability hedging`]], 1, `屬配置層面的主動決定。`, `It is an active choice at the allocation level.`],
    [`按百分比範圍再平衡，相對日曆方式的優點是？`, `Percentage-range rebalancing beats calendar rebalancing because it:`, [[`毋須監察市場`, `Needs no monitoring`], [`必定交易較少`, `Always trades less`], [`更緊密控制偏離`, `Controls drift more tightly`]], 2, `但需要較頻密監察。`, `It does need closer monitoring.`]
  ],
  terms: [
    [`經濟資產負債表`, `Economic (holistic) balance sheet`, `包括延伸資產和延伸負債的資產負債表。`, `A balance sheet including extended assets and liabilities.`],
    [`人力資本`, `Human capital`, `將來勞動收入的現值。`, `The present value of future labour income.`],
    [`策略性資產配置`, `Strategic asset allocation`, `配合長期目標和限制的資產比重。`, `Weights set for long-run objectives and constraints.`],
    [`全球市場組合`, `Global market portfolio`, `按市值持有所有可投資資產的組合。`, `All investable assets held at market weights.`],
    [`管治審核`, `Governance audit`, `由獨立第三方檢討管治安排是否有效。`, `An independent check that governance works.`]
  ]
});
