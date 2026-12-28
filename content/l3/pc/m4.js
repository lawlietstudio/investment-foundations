/* CFA Level III · Portfolio Construction · LM4 — An Overview of Private Wealth Management (original content) */
IF.addModule({
  id: 'l3pc4',
  intro: [
    `私人客戶會衰老、要繳稅、有情緒。本單元說明財富的種類和來源、人生各階段的人力資本與金融資本、稅和通脹的影響，以及怎樣為個人撰寫投資政策聲明。`,
    `Private clients age, pay tax and have feelings. This module covers kinds and sources of wealth, human and financial capital over life, the effects of tax and inflation, and how to write an investment policy statement for an individual.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`財富和人生階段`, `Wealth and the stages of life`],
      blocks: [
        ['p', `財富分為<b>有形</b>（物業、企業、金融資產）和<b>無形</b>（人力資本、退休金權益、知識產權）；亦可按<b>流動性</b>劃分。財富來自創業、專業收入、投資和繼承。全球財富分佈極不平均，新興市場的新財富增長較快，企業家佔比高。`, `Wealth may be <b>tangible</b> (property, businesses, financial assets) or <b>intangible</b> (human capital, pension rights, intellectual property), and more or less <b>liquid</b>. It comes from enterprise, professional income, investing and inheritance. It is very unevenly spread; new wealth grows faster in emerging markets, much of it entrepreneurial.`],
        ['f', [`經濟淨值 = 金融資本 + 其他資產 + 人力資本 + 退休金現值 − 負債 − 預期支出現值`, `Economic net worth = financial capital + other assets + human capital + present value of pensions − debts − present value of planned spending`], ``, ``],
        ['f', [`人力資本 = Σ [生存機率 × 上年工資 ×（1 + 工資增長）] ÷（1 + 無風險利率 + 收入風險溢價）<sup>t</sup>`, `Human capital = Σ [survival probability × last wage × (1 + growth)] ÷ (1 + risk-free rate + income risk premium)<sup>t</sup>`], ``, ``],
        ['tbl', { head: [[`階段`, `Stage`], [`人力／金融資本`, `Human / financial capital`], [`重點`, `Focus`]], rows: [
          [[`教育`, `Education`], [`人力資本最高，金融資本幾乎沒有`, `Human capital highest, almost no financial capital`], [`投資學歷`, `Invest in skills`]],
          [[`早期事業`, `Early career`], [`人力資本主導`, `Mostly human capital`], [`人壽和傷殘保險、應急儲備`, `Life and disability cover, emergency savings`]],
          [[`事業發展`, `Career development`], [`金融資本累積`, `Financial capital builds`], [`子女教育、退休供款`, `Children's education, retirement saving`]],
          [[`收入高峰`, `Peak accumulation`], [`金融資本快速增加`, `Rapid growth of financial capital`], [`稅務、減低風險`, `Tax, trimming risk`]],
          [[`退休前期`, `Pre-retirement`], [`收入見頂，金融資本主導`, `Income peaks, financial capital dominates`], [`流動性、較低風險`, `Liquidity, lower risk`]],
          [[`早期退休`, `Early retirement`], [`人力資本接近零`, `Human capital near zero`], [`活動支出高、仍需增長`, `Active spending, still needs growth`]],
          [[`晚期退休`, `Late retirement`], [`金融資本被動用`, `Drawing down`], [`長壽風險、醫療、認知能力`, `Longevity, health, capacity`]]] }],
        ['key', `年輕時保障人力資本，年長時保障金融資本。經濟淨值把工作和退休金一併計算。`, `Protect human capital when young and financial capital when old. Economic net worth counts work and pensions too.`]
      ]
    },
    {
      id: 'l2',
      title: [`稅和通脹`, `Tax and inflation`],
      blocks: [
        ['p', `主要稅項：<b>收入稅</b>（工資、利息、租金、股息）、<b>資本增值稅</b>（變現時）、<b>財富相關稅</b>（物業稅、財富稅、遺產稅、贈與稅）和<b>消費稅</b>。策略：<b>避稅</b>（合法免稅戶口）、<b>減稅</b>（選擇稅務效率高的資產、長期持有）、<b>延稅</b>（退休戶口、延遲變現）。逃稅屬違法，絕不可取。`, `The main taxes are on <b>income</b> (wages, interest, rent, dividends), <b>capital gains</b> (on sale), <b>wealth</b> (property, net worth, estate and gift taxes) and <b>consumption</b>. Strategies: legal <b>avoidance</b> (exempt accounts), <b>reduction</b> (tax-efficient assets, long holding) and <b>deferral</b> (pension accounts, late realisation). Evasion is illegal.`],
        ['ex', `例子：稅後實質回報`, `Example: real after-tax return`, `債券孳息 6%，稅率 30%，通脹 2.5%。稅後 4.2%，實質 =（1.042 ÷ 1.025）− 1 = 1.66%。稅是按名義回報徵收，包括只用來抵銷通脹的部分，所以通脹愈高，實質稅率愈重：通脹 5% 時，即使名義孳息升至 8.5%，稅後實質回報只有 0.9%。`, `A bond yields 6%, tax is 30% and inflation 2.5%. After tax it earns 4.2%, or (1.042 ÷ 1.025) − 1 = 1.66% in real terms. Tax falls on the nominal return, including the part that only offsets inflation, so higher inflation means a heavier real tax: at 5% inflation, even with an 8.5% yield, the real after-tax return is only 0.9%.`],
        ['ex', `例子：延稅的價值`, `Example: the value of deferral`, `投資 10 萬元 20 年，每年回報 7%。每年收益按 25% 課稅：10 ×（1 + 5.25%）<sup>20</sup> = 27.8 萬。到期一次課稅 25%：10 ×（1.07<sup>20</sup> × 0.75 + 0.25）= 31.5 萬。單是延遲交稅，已多 3.7 萬。`, `Invest $100,000 for 20 years at 7%. Taxed at 25% every year: 100,000 × (1 + 5.25%)<sup>20</sup> = $278,000. Taxed once at the end at 25%: 100,000 × (1.07<sup>20</sup> × 0.75 + 0.25) = $315,000. Deferral alone is worth $37,000.`],
        ['p', `通脹對退休人士影響最大：他們沒有工資調整，固定退休金購買力下降，而醫療支出升幅往往高於整體通脹。`, `Inflation hurts retirees most: they have no wages to adjust, fixed pensions lose purchasing power, and medical costs often rise faster than prices generally.`],
        ['key', `看稅後、實質回報。延遲交稅等於取得免息貸款。`, `Look at real after-tax return. Deferring tax is like an interest-free loan.`]
      ]
    },
    {
      id: 'l3',
      title: [`私人與機構客戶，以及 IPS`, `Private versus institutional clients, and the IPS`],
      blocks: [
        ['tbl', { head: [[``, ``], [`私人客戶`, `Private client`], [`機構客戶`, `Institution`]], rows: [
          [[`目標`, `Objectives`], [`多樣、會改變、有情感因素`, `Varied, changing, emotional`], [`明確、按負債或使命訂立`, `Clear, set by liabilities or mission`]],
          [[`年期`, `Horizon`], [`有限，分多個階段`, `Finite, multi-stage`], [`往往很長或永久`, `Often very long or perpetual`]],
          [[`規模`, `Scale`], [`較小，投資選擇較少`, `Smaller, fewer options`], [`較大`, `Larger`]],
          [[`稅`, `Tax`], [`重要`, `Important`], [`多數免稅`, `Often exempt`]],
          [[`管治`, `Governance`], [`非正式，個人決定`, `Informal, personal decisions`], [`委員會、書面政策`, `Committees, written policies`]]] }],
        ['p', `<b>IPS 的內容</b>：背景和目的；目標（回報和風險）；限制（流動性、年期、稅、法律、特殊情況）；投資參數（風險承受度、資產類別、再平衡、限制）；組合管理和檢討；職責；附錄（資產配置、資本市場預期）。`, `<b>What the IPS holds</b>: background and purpose; objectives (return and risk); constraints (liquidity, horizon, tax, legal, unique circumstances); parameters (risk tolerance, asset classes, rebalancing, limits); management and review; duties; and appendices (allocation, market expectations).`],
        ['p', `<b>風險</b>要分三方面：<b>承受能力</b>（客觀：財富、年期、支出）、<b>承受意願</b>（主觀：性格、經驗）和<b>風險需要</b>（達到目標所需）。能力與意願不同時，一般採用較低者，並教育客戶。`, `<b>Risk</b> has three sides: <b>capacity</b> (objective: wealth, horizon, spending), <b>willingness</b> (subjective: temperament, experience) and <b>need</b> (what the goals require). When capacity and willingness differ, generally use the lower and educate the client.`],
        ['w', 'essay', { s: [`Farah 58 歲，剛以稅後 400 萬元出售生意，沒有其他收入，不打算再工作。她每年生活需要 12 萬元（稅後，隨通脹上升），另想兩年內以 60 萬元買度假屋。通脹 2.5%，平均稅率 20%。她說：「我一生都在冒險，全部買股票也不怕。」她過往沒有投資經驗。`, `Farah, 58, has just sold her business for $4 million after tax. She has no other income and won't work again. She needs $120,000 a year after tax, rising with inflation, and wants to spend $600,000 on a holiday home within two years. Inflation is 2.5% and her average tax rate 20%. She says: "I've taken risks all my life. Put it all in shares." She has never invested before.`], qs: [
          { q: [`計算維持實質資本所需的稅前名義回報。列出算式。`, `Calculate the pre-tax nominal return needed to keep real capital intact. Show your work.`], a: [[`可投資資產 = 400 − 60 = 340 萬（度假屋資金另放短期工具）。`, `Investable assets = 4.0 − 0.6 = $3.4 million (home money held in short-term instruments).`, 1], [`稅後實質回報 = 12 ÷ 340 = 3.53%；加通脹 = 6.03% 稅後名義。`, `Real after-tax return = 120,000 ÷ 3.4 million = 3.53%; plus inflation = 6.03% after tax.`, 2], [`稅前 = 6.03 ÷ 0.8 = 7.5%。`, `Pre-tax = 6.03 ÷ 0.8 = 7.5%.`, 1]] },
          { q: [`評估她的風險承受能力和意願，並說明 IPS 應採用哪一水平。`, `Assess her capacity and willingness to bear risk, and say what level the IPS should use.`], a: [[`能力中等偏低：沒有其他收入，支出全靠組合，並有短期大額需要；年期長（約 30 年）是正面因素。`, `Capacity is below average to moderate: no other income, spending depends wholly on the portfolio, and a large near-term need; the long horizon of some 30 years helps.`, 3], [`口頭表達的意願高，但經營生意的風險與投資風險不同，而且她沒有投資經驗。`, `Stated willingness is high, but business risk isn't investment risk and she has no investing experience.`, 1], [`採用較低者，即中等水平，並以教育和討論確認。`, `Use the lower, a moderate level, confirmed through education and discussion.`, 2]] }] }],
        ['key', `先撥出短期需要，再計算所需回報：實質需要加通脹，再除以（1 − 稅率）。`, `Set aside near-term needs, then compute required return: real need plus inflation, divided by (1 − tax rate).`]
      ]
    }
  ],
  quiz: [
    [`人生哪個階段，人力資本佔總財富比例最高？`, `At which stage is human capital the largest share of wealth?`, [[`早期事業`, `Early career`], [`收入高峰`, `Peak accumulation`], [`早期退休`, `Early retirement`]], 0, `金融資本剛開始累積。`, `Financial capital has only begun to build.`],
    [`名義回報 5%，稅率 40%，通脹 2%。稅後實質回報約？`, `Nominal return is 5%, tax 40% and inflation 2%. The real after-tax return is about:`, [[`3.0%`, `3.0%`], [`1.0%`, `1.0%`], [`1.8%`, `1.8%`]], 1, `3% 減 2%。`, `3% less 2%.`],
    [`可投資資產 200 萬，每年稅後需要 8 萬（實質），通脹 2%，稅率 25%。稅前名義所需回報約？`, `Investable assets $2 million, real after-tax need $80,000 a year, inflation 2%, tax 25%. Required pre-tax nominal return is about:`, [[`6.0%`, `6.0%`], [`7.3%`, `7.3%`], [`8.0%`, `8.0%`]], 2, `（4% + 2%）÷ 0.75。`, `(4% + 2%) ÷ 0.75.`],
    [`私人客戶與機構客戶相比，通常：`, `Compared with institutions, private clients usually:`, [[`更受稅務影響`, `Are more affected by tax`], [`年期更長`, `Have longer horizons`], [`管治更正式`, `Have more formal governance`]], 0, `很多機構免稅。`, `Many institutions are exempt.`],
    [`客戶承受風險的能力低、意願高。顧問一般應：`, `A client has low capacity but high willingness for risk. The adviser should generally:`, [[`採用較高的意願水平`, `Use the higher willingness`], [`採用較低的能力水平`, `Use the lower capacity`], [`取兩者平均便可`, `Simply average the two`]], 1, `並向客戶解釋原因。`, `And explain why to the client.`],
    [`哪項屬於無形資產？`, `Which is an intangible asset?`, [[`自住物業`, `A home owned outright`], [`上市股票`, `Shares in a listed firm`], [`未來工資的現值`, `The value of future wages`]], 2, `即人力資本。`, `That is human capital.`]
  ],
  terms: [
    [`經濟淨值`, `Economic net worth`, `包括人力資本、退休金和預期支出的淨值。`, `Net worth including human capital, pensions and planned spending.`],
    [`風險承受能力`, `Risk capacity`, `客觀上能承擔虧損的程度。`, `The objective ability to absorb losses.`],
    [`風險承受意願`, `Risk tolerance (willingness)`, `主觀上願意承擔風險的程度。`, `The subjective willingness to take risk.`],
    [`延稅`, `Tax deferral`, `把納稅時間延後以增加複利。`, `Postponing tax so that more compounds.`],
    [`長壽風險`, `Longevity risk`, `壽命長於財富所能支持的風險。`, `The risk of outliving one's wealth.`]
  ]
});
