/* CFA Level I · Equities · LM7 — Relative Value Equity Valuation Approaches (original content) */
IF.addModule({
  id: 'eq7',
  intro: [
    `相對估值以倍數比較股票的價格：一間公司的市盈率或 EV/EBITDA 比同業高還是低？本單元說明可比公司法和基本因素法兩種使用倍數的方法，比較各種價格倍數和企業價值倍數的用途，最後討論怎樣選擇同業，以及使用過去、現在和預測倍數的分別。`,
    `Relative valuation compares share prices through multiples: is a company's P/E or EV/EBITDA higher or lower than its peers'? This module explains the method of comparables and the method of forecasted fundamentals, compares price and enterprise value multiples and their uses, and closes with choosing a peer group and the use of past, current and projected multiples.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`可比公司法和基本因素法`, `Comparables and forecasted fundamentals`],
      blocks: [
        ['p', `可比公司法（method of comparables）以一價定律為基礎：相似的資產應該有相似的價格。分析員找出同業的倍數（通常用中位數），乘以目標公司的相應指標，得出估計價值；或者比較目標公司的倍數與同業：較低的可能被相對低估。這只是相對的判斷：如果整個行業都被高估，「較便宜」的公司仍然可能太貴。`,
              `The method of comparables rests on the law of one price: similar assets should sell at similar prices. Analysts take peers' multiples (usually the median), apply them to the target's matching measure to estimate value, or compare the target's multiple with peers': a lower one may mean relative undervaluation. It is only a relative judgement: if the whole sector is overvalued, the "cheap" company may still be too expensive.`],
        ['p', `基本因素法（method of forecasted fundamentals）由現金流折現模型推導出「合理」的倍數（justified multiple），再與實際倍數比較。以固定增長模型為例：`,
              `The method of forecasted fundamentals derives a "justified" multiple from a discounted cash flow model and compares it with the actual multiple. From the constant growth model:`],
        ['f', `合理預期市盈率 P₀ ÷ E₁ = 派息比率 ÷ (r − g)`, `由 Gordon 增長模型推導的市盈率`, `P/E from the Gordon growth model`],
        ['f', `合理市帳率 P₀ ÷ B₀ = (ROE − g) ÷ (r − g)`, `由剩餘收益推導的市帳率`, `P/B from residual income`],
        ['ex', `例子：合理倍數`, `Example: justified multiples`,
              `一間公司預期派息比率 40%，要求回報率 10%，增長率 5%。合理預期市盈率 = 40% ÷ (10% − 5%) = 8 倍；如果實際預期市盈率是 12 倍，股票可能被高估。另一間公司的 ROE 15%，要求回報率 10%，增長率 5%，合理市帳率 = (15% − 5%) ÷ (10% − 5%) = 2 倍：ROE 越高於要求回報率，合理的市帳率越高。`,
              `A company expects to pay out 40%, with a 10% required return and 5% growth. Justified forward P/E = 40% ÷ (10% − 5%) = 8 times; if the actual forward P/E is 12, the share may be overvalued. Another company earns ROE of 15% with r = 10% and g = 5%, so justified P/B = (15% − 5%) ÷ (10% − 5%) = 2 times: the further ROE exceeds the required return, the higher the justified P/B.`],
        ['key', `可比公司法以同業倍數估值，只能作相對判斷；基本因素法由現金流折現模型推導合理倍數，例如合理預期市盈率 = 派息比率 ÷ (r − g)，合理市帳率 = (ROE − g) ÷ (r − g)。`,
                `The comparables method values with peers' multiples and gives only relative judgements; forecasted fundamentals derive justified multiples from DCF, such as justified forward P/E = payout ÷ (r − g) and justified P/B = (ROE − g) ÷ (r − g).`]
      ]
    },
    {
      id: 'l2',
      title: [`價格倍數和企業價值倍數`, `Price and enterprise value multiples`],
      blocks: [
        ['tbl', {
          head: [[`倍數`, `Multiple`], [`適合`, `Suits`], [`局限`, `Limits`]],
          rows: [
            [[`市盈率 P/E`, `Price-to-earnings`], [`盈利穩定的公司；最常用`, `Firms with steady earnings; the most used`], [`盈利為負或波動大時沒有意義；受會計選擇影響；周期性公司要用正常化盈利`, `Meaningless with negative or volatile earnings; shaped by accounting choices; cyclicals need normalised earnings`]],
            [[`市帳率 P/B`, `Price-to-book`], [`銀行、保險等資產多以公允價值計量的公司；虧損公司`, `Banks, insurers and others with fair-valued assets; loss-makers`], [`忽略很多無形資產；受回購和減值影響`, `Ignores many intangibles; distorted by buybacks and write-downs`]],
            [[`市銷率 P/S`, `Price-to-sales`], [`初創和虧損公司`, `Start-ups and loss-makers`], [`不反映成本和利潤率；收入確認政策也有影響`, `Ignores costs and margins; revenue recognition still matters`]],
            [[`市現率 P/CF`, `Price-to-cash flow`], [`會計利潤受操縱或非現金項目多的公司`, `Firms with managed earnings or large non-cash items`], [`現金流的定義不一`, `Definitions of cash flow vary`]],
            [[`EV/EBITDA`, `EV/EBITDA`], [`資本密集、槓桿不同的公司比較`, `Comparing capital-intensive firms with different leverage`], [`忽略資本開支和營運資金投資；EBITDA 不是現金流`, `Ignores capex and working capital needs; EBITDA is not cash flow`]],
            [[`EV/EBIT、EV/收入`, `EV/EBIT, EV/sales`], [`EV/EBIT 計入折舊；EV/收入適合虧損公司`, `EV/EBIT counts depreciation; EV/sales suits loss-makers`], [`與 EV/EBITDA 和市銷率的局限相似`, `Similar limits to EV/EBITDA and P/S`]]
          ]
        }],
        ['p', `倍數的分子和分母要互相配合：企業價值屬於所有資金提供者，所以要配未扣利息的指標，例如 EBITDA、EBIT 和收入；股價屬於股東，所以要配扣除利息後的指標，例如每股盈利。用 EV/EBITDA 估計股權價值時，要先得出企業價值，再減去債務、加回現金。`,
              `A multiple's numerator and denominator must match: enterprise value belongs to all capital providers, so pair it with pre-interest measures such as EBITDA, EBIT and sales; price belongs to shareholders, so pair it with post-interest measures such as EPS. To reach equity value from EV/EBITDA, first get enterprise value, then subtract debt and add back cash.`],
        ['w', 'multiples', { eps: 3.2, bvps: 24, sps: 40, cfps: 5, ebitda: 800, debt: 1500, cash: 300, sh: 100, pe: 15, pb: 2, ps: 1.2, pcf: 9, eve: 8 }],
        ['key', `市盈率最常用但不適合虧損或周期性公司；市帳率適合金融公司；市銷率適合虧損公司；EV/EBITDA 適合比較槓桿不同的資本密集公司。分子和分母要配合：企業價值配未扣利息的指標，股價配股東的指標。`,
                `P/E is most used but fails for loss-makers and cyclicals; P/B suits financials; P/S suits loss-makers; EV/EBITDA suits capital-intensive firms with different leverage. Match numerator and denominator: EV with pre-interest measures, price with shareholder measures.`]
      ]
    },
    {
      id: 'l3',
      title: [`選擇同業和時間`, `Choosing peers and periods`],
      blocks: [
        ['p', `同業的選擇往往比計算更重要。理想的同業有相似的業務模式、收入來源、增長前景、利潤率、風險和規模，最好在相同或相近的市場經營，並採用相同的會計準則。起點通常是同一個行業分類（例如 GICS 的子行業），再按業務模式剔除不相似的公司。同業不完全相似時，分析員要按增長或利潤率的分別調整倍數。`,
              `Choosing peers often matters more than the arithmetic. Ideal peers have similar business models, revenue sources, growth prospects, margins, risk and size, ideally operate in the same or nearby markets and use the same accounting standards. The usual starting point is the same industry classification, such as a GICS sub-industry, pruned by business model. Where peers differ, analysts adjust multiples for differences in growth or margins.`],
        ['p', `同業倍數通常用中位數而不是平均數，因為少數極端的倍數（例如盈利接近零的公司）會大幅拉高平均數。`,
              `Peer multiples usually use the median rather than the mean, since a few extreme values, such as firms with earnings near zero, can pull the mean far off.`],
        ['tbl', {
          head: [[`時間`, `Period`], [`意思`, `Meaning`], [`注意`, `Watch out`]],
          rows: [
            [[`過去`, `Past`], [`公司自己的歷史平均倍數`, `The company's own historical average`], [`假設倍數會回歸平均；公司的業務和利率環境可能已經改變`, `Assumes mean reversion; the business and rate environment may have changed`]],
            [[`現在（往績）`, `Current (trailing)`], [`以過去十二個月的實際數字計算`, `Based on the last twelve months' actual figures`], [`數字確定，但不反映將來；受一次性項目影響`, `Certain but backward-looking; hit by one-off items`]],
            [[`預測（預期）`, `Projected (forward)`], [`以分析員對下一年的預測計算`, `Based on analysts' forecasts for next year`], [`較能反映將來，但預測可能出錯`, `More forward-looking, but forecasts can be wrong`]]
          ]
        }],
        ['p', `比較時要用同一種時間基礎：不能把目標公司的預期市盈率與同業的往績市盈率比較。估計周期性公司的價值時，應以整個周期的正常化盈利計算，否則在周期高峰時市盈率看來很低、在低谷時看來很高。收購交易的倍數通常高於日常交易的倍數，因為其中包含控制權溢價。`,
              `Compare on the same time basis: never set a target's forward P/E against peers' trailing P/Es. For cyclicals, use normalised earnings over the cycle, or P/E will look low at the peak and high at the trough. Multiples paid in takeovers usually exceed everyday trading multiples because they include a control premium.`],
        ['key', `同業要業務模式、增長、利潤率、風險和規模相似，倍數用中位數。過去倍數假設回歸平均，往績倍數確定但向後看，預期倍數向前看但依賴預測；比較時要用同一時間基礎，周期性公司用正常化盈利。`,
                `Peers should share business model, growth, margins, risk and size, with the median multiple used. Past multiples assume mean reversion, trailing ones are certain but backward-looking, forward ones depend on forecasts; compare like with like and use normalised earnings for cyclicals.`]
      ]
    }
  ],
  quiz: [
    [`可比公司法的理論基礎是甚麼？`, `What principle underlies the method of comparables?`,
      [[`一價定律`, `The law of one price`], [`利率平價`, `Interest rate parity`], [`中心極限定理`, `The central limit theorem`]], 0,
      `相似的資產應該有相似的價格。`, `Similar assets should sell at similar prices.`],
    [`派息比率 50%、要求回報率 11%、增長率 6%。合理預期市盈率是多少？`, `The payout ratio is 50%, the required return 11% and growth 6%. What is the justified forward P/E?`,
      [[`4.5 倍`, `4.5 times`], [`10 倍`, `10 times`], [`8.3 倍`, `8.3 times`]], 1,
      `50% ÷ (11% − 6%) = 10 倍。`, `50% ÷ (11% − 6%) = 10 times.`],
    [`ROE 18%、要求回報率 12%、增長率 6%。合理市帳率是多少？`, `ROE is 18%, the required return 12% and growth 6%. What is the justified P/B?`,
      [[`1.5 倍`, `1.5 times`], [`3 倍`, `3 times`], [`2 倍`, `2 times`]], 2,
      `(18% − 6%) ÷ (12% − 6%) = 2 倍。`, `(18% − 6%) ÷ (12% − 6%) = 2 times.`],
    [`為一間仍在虧損的初創公司估值，哪一個倍數最可行？`, `Which multiple is most workable for a loss-making start-up?`,
      [[`市銷率`, `Price-to-sales`], [`市盈率`, `Price-to-earnings`], [`股息收益率`, `Dividend yield`]], 0,
      `盈利為負時市盈率沒有意義。`, `P/E is meaningless with negative earnings.`],
    [`哪一個倍數最適合比較槓桿水平不同的資本密集公司？`, `Which multiple best compares capital-intensive firms with different leverage?`,
      [[`市盈率 P/E`, `P/E`], [`EV/EBITDA`, `EV/EBITDA`], [`市帳率 P/B`, `P/B`]], 1,
      `企業價值和 EBITDA 都不受資本結構影響。`, `Neither EV nor EBITDA depends on capital structure.`],
    [`同業 EV/EBITDA 為 7 倍，目標公司 EBITDA 500、債務 900、現金 100、股數 50。每股價值是多少？`, `Peer EV/EBITDA is 7, the target's EBITDA 500, debt 900, cash 100 and shares 50. What is value per share?`,
      [[`70 元`, `$70`], [`88 元`, `$88`], [`54 元`, `$54`]], 2,
      `企業價值 3,500 − 900 + 100 = 2,700，÷ 50 = 54 元。`, `EV 3,500 − 900 + 100 = 2,700, ÷ 50 = $54.`],
    [`計算同業的平均倍數時，為何通常用中位數？`, `Why use the median for peer multiples?`,
      [[`中位數的計算較為簡單`, `It is easier to compute`], [`極端值不會大幅影響中位數`, `A few outliers barely move it`], [`中位數一定比平均數低`, `It is always the lower one`]], 1,
      `盈利接近零的公司會令平均數大幅上升。`, `Firms with near-zero earnings inflate the mean.`],
    [`把目標公司的預期市盈率與同業的往績市盈率比較，有甚麼問題？`, `What is wrong with comparing a target's forward P/E with peers' trailing P/Es?`,
      [[`時間基礎不一致`, `The time bases do not match`], [`沒有問題`, `Nothing at all`], [`往績市盈率不能計算`, `Trailing P/E cannot be computed`]], 0,
      `比較時要用同一種時間基礎。`, `Compare on the same time basis.`]
  ],
  terms: [
    [`相對估值`, `Relative valuation`, `以倍數比較股票價格的估值方法。`, `Valuing shares by comparing multiples.`],
    [`可比公司法`, `Method of comparables`, `以同業倍數為目標公司估值。`, `Valuing a target with peers' multiples.`],
    [`一價定律`, `Law of one price`, `相似的資產應該有相似的價格。`, `Similar assets should sell at similar prices.`],
    [`基本因素法`, `Method of forecasted fundamentals`, `由現金流折現模型推導合理倍數。`, `Deriving justified multiples from DCF models.`],
    [`合理倍數`, `Justified multiple`, `按基本因素計算出的合理倍數。`, `The multiple implied by fundamentals.`],
    [`往績市盈率`, `Trailing P/E`, `以過去十二個月盈利計算的市盈率。`, `P/E on the last twelve months' earnings.`],
    [`預期市盈率`, `Forward P/E`, `以預測盈利計算的市盈率。`, `P/E on forecast earnings.`],
    [`正常化盈利`, `Normalised earnings`, `整個經濟周期的平均盈利水平。`, `Average earnings over a full cycle.`],
    [`EV/EBITDA`, `EV/EBITDA`, `企業價值除以未扣利息、稅項、折舊及攤銷的盈利。`, `Enterprise value over earnings before interest, tax, depreciation and amortisation.`],
    [`市現率`, `Price-to-cash flow`, `股價 ÷ 每股現金流。`, `Price ÷ cash flow per share.`],
    [`同業組別`, `Peer group`, `業務相似、用作比較的公司。`, `Similar companies used for comparison.`],
    [`控制權溢價`, `Control premium`, `收購方為取得控制權而多付的價格。`, `The extra a buyer pays to gain control.`]
  ]
});
