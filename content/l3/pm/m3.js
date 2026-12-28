/* CFA Level III · Performance Measurement · LM3 — Overview of GIPS (original content; the standards are paraphrased) */
IF.addModule({
  id: 'l3pm3',
  intro: [
    `如果每間公司都自己決定怎樣計算和展示業績，便無法比較。全球投資表現標準（GIPS）提供一套自願遵守的共同規則。本單元說明公司怎樣合規、回報和組合群怎樣計算、怎樣展示，以及核實的作用。`,
    `If each firm chose how to calculate and show results, nobody could compare them. The Global Investment Performance Standards (GIPS) are voluntary common rules. This module covers how a firm complies, how returns and composites are calculated and presented, and what verification does.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`合規基礎和回報計算`, `Compliance basics and return calculation`],
      blocks: [
        ['p', `<b>目標</b>：保障投資者利益；確保數據準確、一致；取得全球接受；促進公平競爭和自律。只有<b>實際管理資產的公司</b>可以聲稱合規，並必須是<b>全公司</b>合規，不能只限某產品或某部分。不可聲稱「部分合規」或「除……外合規」。資產擁有人亦可按相關條文聲稱合規。`, `<b>Aims</b>: serve investors, ensure accurate and consistent data, gain worldwide acceptance, and promote fair competition and self-regulation. Only <b>firms that actually manage assets</b> may claim compliance, and the claim must be <b>firm-wide</b>, not for a product. "Compliant except for…" isn't allowed. Asset owners can also claim under their own provisions.`],
        ['p', `<b>公司的定義</b>：以獨立業務實體向公眾展示的範圍。<b>全權委託</b>指經理能否落實其策略；如果客戶限制嚴重妨礙策略，便屬非全權委託，不可納入組合群。`, `<b>Firm definition</b>: the distinct business entity held out to the public. <b>Discretion</b> means the ability to carry out the strategy. If client restrictions seriously hinder it, the portfolio is non-discretionary and can't be in a composite.`],
        ['ex', `例子：是否全權委託？`, `Example: discretionary or not?`, `大型股策略持有約 60 隻股票。客戶甲禁止煙草股（通常只涉及一隻）：仍屬全權委託。客戶乙要求每宗交易事前批准，並須保留四成家族公司股票：非全權委託。`, `A large-cap strategy holds about 60 stocks. Client A bans tobacco, which usually means one stock: still discretionary. Client B must approve every trade and requires 40% in the family company: non-discretionary.`],
        ['h3', `回報計算`, `Calculating returns`],
        ['ul', [`使用<b>時間加權回報</b>，消除外部現金流影響；在<b>大額現金流</b>當日重估組合，並最少每月估值。`, `符合條件時（經理控制現金流，並屬封閉式、定期、定額承諾或非流動資產為主等），可用<b>貨幣加權回報</b>，例如私募股權。`, `<b>現金</b>必須計入總回報，因為現金水平是經理的決定。`, `必須扣除交易成本；不可使用估計數字，除非實際成本不詳並符合規定。`, `<b>扣費前（gross-of-fees）</b>回報已扣交易成本；<b>扣費後（net-of-fees）</b>再扣管理費和業績費。`], [`Use <b>time-weighted returns</b> to remove the effect of external flows; value on the date of <b>large flows</b> and at least monthly.`, `<b>Money-weighted returns</b> are allowed where conditions are met (the firm controls the flows and the vehicle is closed-end, fixed-life, fixed-commitment or mainly illiquid), as in private equity.`, `<b>Cash</b> must be included in total return, since holding it is the manager's choice.`, `Trading costs must be deducted; estimates are allowed only if actual costs are unknown and rules are met.`, `<b>Gross-of-fees</b> returns are after trading costs; <b>net-of-fees</b> also deduct management and performance fees.`]],
        ['ex', `例子：時間加權`, `Example: time weighting`, `月初 1,000 萬；10 日升至 1,050 萬，客戶存入 500 萬；月底 1,519 萬。第一段 5.0%，第二段 1,519 ÷ 1,550 − 1 = −2.0%。時間加權 = 1.05 × 0.98 − 1 = 2.9%。`, `A portfolio starts the month at $10 million, reaches $10.5 million on the 10th, receives $5 million and ends at $15.19 million. The first leg is 5.0%, the second 15.19 ÷ 15.5 − 1 = −2.0%. Time-weighted return is 1.05 × 0.98 − 1 = 2.9%.`],
        ['p', `<b>估值層級</b>：(1) 活躍市場上相同資產的報價；(2) 不活躍市場或相似資產的報價；(3) 可觀察的其他輸入；(4) 主觀的不可觀察輸入。`, `<b>Valuation hierarchy</b>: (1) quoted prices in active markets for identical assets; (2) quoted prices in inactive markets or for similar assets; (3) other observable inputs; (4) subjective unobservable inputs.`],
        ['key', `合規是全公司的事，沒有「部分合規」。回報要計入現金和交易成本。`, `Compliance is firm-wide; there is no partial claim. Returns include cash and trading costs.`]
      ]
    },
    {
      id: 'l2',
      title: [`組合群的建構`, `Building composites`],
      blocks: [
        ['p', `<b>組合群（composite）</b>是由相同策略、目標或授權的組合合併而成。所有<b>實際、收費、全權委託</b>的獨立組合，必須納入最少一個組合群；非收費的全權委託組合可以納入，但要披露。<b>模型或模擬組合</b>不可納入。`, `A <b>composite</b> groups portfolios with the same mandate, objective or strategy. Every <b>actual, fee-paying, discretionary</b> segregated portfolio must be in at least one. Non-fee-paying discretionary ones may be included if disclosed. <b>Model or simulated portfolios</b> may not.`],
        ['f', [`組合群回報 = Σ 期初市值比重 × 組合回報`, `Composite return = Σ beginning-value weight × portfolio return`], `亦可用期初市值加加權現金流，或以合併方式計算；組合群回報最少每月計算`, `Or weight by beginning value plus weighted flows, or aggregate; composite returns at least monthly`],
        ['ex', `例子：資產加權`, `Example: asset weighting`, `三個組合期初市值 200、100、50 百萬，回報 3%、5%、−1%。組合群回報 =（6 + 5 − 0.5）÷ 350 = 3.0%。簡單平均是 2.33%，不符合要求。`, `Three portfolios start at $200, $100 and $50 million and return 3%, 5% and −1%. The composite return is (6 + 5 − 0.5) ÷ 350 = 3.0%. A simple average of 2.33% wouldn't comply.`],
        ['tbl', { head: [[`情況`, `Event`], [`處理`, `Treatment`]], rows: [
          [[`新組合`, `New portfolio`], [`由公司政策訂明的寬限期後，及時並一致地加入`, `Added in a timely, consistent way after a grace period set by policy`]],
          [[`終止的組合`, `Terminated portfolio`], [`保留歷史紀錄，直至最後一個完整計算期；不可刪除（避免倖存者偏差）`, `Keep its history up to the last full period under management; never delete it, to avoid survivorship bias`]],
          [[`轉換組合群`, `Switching composites`], [`只限客戶書面改變授權，或組合群重新定義；不可因戰術或市況變化而轉`, `Only on a documented client mandate change or redefinition of the composite, not for tactical or market reasons`]],
          [[`最低資產要求`, `Minimum asset level`], [`低於最低額的組合不納入；不可追溯更改`, `Portfolios below it stay out; it can't be changed retroactively`]],
          [[`重大現金流`, `Significant cash flow`], [`可按事先訂明的政策暫時移出，或以臨時新戶口處理`, `May be temporarily removed under a preset policy, or put in a temporary new account`]]] }],
        ['key', `納入全部收費全權委託組合，保留已終止的紀錄，並以資產加權。`, `Include every fee-paying discretionary portfolio, keep the terminated ones, and weight by assets.`]
      ]
    },
    {
      id: 'l3',
      title: [`展示、可攜性和核實`, `Presentation, portability and verification`],
      blocks: [
        ['ul', [`初次合規須展示<b>最少五年</b>符合 GIPS 的紀錄（或自成立起），其後每年增加，直至<b>十年</b>。`, `每年展示：組合群和基準回報、組合數目（多於五個時）、組合群和公司資產、<b>內部離散度</b>，以及組合群和基準的<b>三年年化標準差</b>（有 36 個月回報時）。`, `不足一年的回報<b>不可年化</b>。`, `必須披露：公司定義、組合群描述、基準描述、收費表、是否扣費、貨幣、槓桿和衍生工具的使用、重大事件。`, `不合規的舊紀錄可以在 GIPS 報告展示，但只限最低生效日期（一般 2000 年 1 月 1 日）前的期間，並須披露。`], [`On first claiming compliance, show <b>at least five years</b> of compliant history (or since inception), then add a year at a time up to <b>ten</b>.`, `Each year show composite and benchmark returns, number of portfolios if more than five, composite and firm assets, <b>internal dispersion</b>, and the <b>three-year annualised standard deviation</b> of composite and benchmark once 36 months exist.`, `Returns for under a year must <b>not be annualised</b>.`, `Disclose the firm definition, composite and benchmark descriptions, fee schedule, gross or net, currency, leverage and derivatives, and significant events.`, `Non-compliant history may appear in a GIPS report only for periods before the minimum effective date (generally 1 January 2000), with disclosure.`]],
        ['p', `<b>可攜性</b>：以往公司的業績可以連繫到新公司，條件是在組合群層面：(1) 大部分投資決策人員轉往新公司；(2) 決策過程大致完整並獨立；(3) 新公司保存支持業績的紀錄；(4) 兩公司之間紀錄<b>沒有中斷</b>（如有中斷，可分開展示但不可連結）。被收購的非合規公司有一年時間使其資產合規。`, `<b>Portability</b>: a past firm's record may be linked to a new one if, composite by composite, (1) substantially all decision-makers move; (2) the process stays largely intact and independent; (3) the new firm holds supporting records; and (4) there is <b>no break</b> (with a break it may be shown but not linked). A firm acquiring a non-compliant one has a year to bring its assets into compliance.`],
        ['p', `<b>核實</b>由獨立第三方，對<b>全公司</b>進行，屬<b>自願</b>但獲建議。它檢查有關組合群維護、計算、展示和分發的<b>政策和程序</b>是否按標準設計並全公司實行，不保證任何個別業績準確。個別組合群可另作<b>表現審查</b>。`, `<b>Verification</b> is done by an independent third party for the <b>whole firm</b>. It is <b>voluntary</b> but recommended. It tests whether <b>policies and procedures</b> on composites, calculation, presentation and distribution follow the standards and are applied firm-wide; it doesn't vouch for any particular result. A single composite may have a separate <b>performance examination</b>.`],
        ['w', 'essay', { s: [`Quayside 資產管理的宣傳冊寫：「本公司的增長股組合群符合 GIPS 標準。組合群包括所有現有增長股帳戶，並採用簡單平均。今年首四個月回報 6%，年化 19.1%。本公司已獲核實，業績準確性有保證。」兩個去年離開的客戶的帳戶已從歷史紀錄刪除。`, `Quayside Asset Management's brochure says: "Our growth equity composite complies with the GIPS standards. It holds all current growth accounts, equally weighted. The return for the first four months is 6%, or 19.1% annualised. We have been verified, so our performance is guaranteed accurate." The accounts of two clients who left last year have been deleted from history.`], qs: [
          { q: [`指出四項不符合 GIPS 的地方，並逐一更正。`, `Identify four departures from GIPS and correct each.`], a: [[`只就一個組合群聲稱合規：必須全公司合規。`, `Compliance claimed for one composite: it must be firm-wide.`, 2], [`簡單平均：必須資產加權。`, `Equal weighting: returns must be asset-weighted.`, 2], [`四個月回報年化：不足一年不可年化，應展示 6%。`, `Annualising four months: periods under a year can't be annualised; show 6%.`, 2], [`刪除已終止帳戶：須保留至最後一個完整計算期。`, `Deleting terminated accounts: keep them to the last full period.`, 2]] },
          { q: [`評論有關核實的句子。`, `Comment on the sentence about verification.`], a: [[`錯誤：核實只檢查全公司的政策和程序，並不保證個別業績準確。`, `Wrong: verification tests firm-wide policies and procedures and guarantees no particular result.`, 2]] }] }],
        ['key', `先五年、後十年；不足一年不年化。核實檢查制度，不保證數字。`, `Five years rising to ten; never annualise under a year. Verification checks the system, not the numbers.`]
      ]
    }
  ],
  quiz: [
    [`哪項聲稱符合 GIPS 要求？`, `Which claim is acceptable under GIPS?`, [[`整間公司合規`, `The whole firm complies`], [`股票部門合規`, `The equity unit complies`], [`除私募外合規`, `Compliant except private equity`]], 0, `必須全公司。`, `It must be firm-wide.`],
    [`兩個組合期初市值 300 和 100，回報 4% 和 8%。組合群回報是？`, `Two portfolios start at 300 and 100 and return 4% and 8%. The composite return is:`, [[`6.0%`, `6.0%`], [`5.0%`, `5.0%`], [`4.0%`, `4.0%`]], 1, `資產加權。`, `It is asset-weighted.`],
    [`已終止的組合應怎樣處理？`, `How should a terminated portfolio be treated?`, [[`由歷史中刪除`, `Delete it from history`], [`移到非全權委託組合群`, `Move it to a non-discretionary composite`], [`保留至最後一個完整計算期`, `Keep it to its last full period`]], 2, `防止倖存者偏差。`, `This prevents survivorship bias.`],
    [`哪個組合必須納入組合群？`, `Which portfolio must be in a composite?`, [[`實際、收費、全權委託`, `Actual, fee-paying, discretionary`], [`回溯測試的模型組合`, `A backtested model portfolio`], [`客戶逐筆批准交易`, `One where the client approves each trade`]], 0, `最少納入一個組合群。`, `It must be in at least one.`],
    [`初次聲稱合規的公司，最少展示多少年紀錄？`, `A firm first claiming compliance must show at least:`, [[`一年`, `One full calendar year`], [`五年或自成立起`, `Five years, or since inception`], [`十年`, `Ten years in every case`]], 1, `其後累積至十年。`, `It then builds up to ten.`],
    [`有關核實，哪項正確？`, `Which is true of verification?`, [[`是強制的`, `It is mandatory`], [`可只就一個組合群進行`, `It may cover a single composite`], [`由獨立第三方就全公司進行`, `A third party does it firm-wide`]], 2, `自願，並涵蓋整間公司。`, `It is voluntary and covers the firm.`]
  ],
  terms: [
    [`全球投資表現標準`, `Global Investment Performance Standards (GIPS)`, `計算和展示投資業績的自願道德標準。`, `Voluntary ethical standards for calculating and presenting performance.`],
    [`組合群`, `Composite`, `策略相同的組合合併而成的群組。`, `A group of portfolios managed to the same strategy.`],
    [`全權委託`, `Discretion`, `經理能按策略投資而不受重大限制。`, `The manager's freedom to carry out the strategy.`],
    [`內部離散度`, `Internal dispersion`, `組合群內各組合年度回報的差異。`, `Spread of annual returns of portfolios within a composite.`],
    [`業績可攜性`, `Portability`, `把以往公司的業績連繫到新公司。`, `Linking a past firm's record to a new one.`],
    [`核實`, `Verification`, `獨立第三方對全公司政策程序的檢查。`, `Independent, firm-wide testing of policies and procedures.`]
  ]
});
