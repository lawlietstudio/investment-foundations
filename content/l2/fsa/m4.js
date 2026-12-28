/* CFA Level II · Financial Statement Analysis · LM4 — Analysis of Financial Institutions (original content) */
IF.addModule({
  id: 'l2fsa4',
  intro: [
    `銀行和保險公司的資產大多是金融資產，槓桿高，倒閉的影響亦會擴散，所以監管嚴格，一般的比率分析亦不適用。本單元說明監管重點、分析銀行的 CAMELS 框架，以及保險公司的關鍵比率。`,
    `Banks and insurers hold mostly financial assets, run on high leverage, and can spread trouble when they fail. They are therefore tightly regulated, and ordinary ratio analysis falls short. This module covers what regulators focus on, the CAMELS framework for banks and the key ratios for insurers.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`金融機構有何不同；監管`, `What makes them different, and how they are regulated`],
      blocks: [
        ['p', `金融機構的價值創造主要來自資產負債表：吸收存款、借貸、承保。它們的資產多以公允值或攤銷成本計量，風險集中在信用、流動性和利率。更重要的是<b>系統性風險</b>：一間銀行出事，可以經同業借貸和信心傳染至整個金融體系。`, `Financial institutions create value mainly through the balance sheet: taking deposits, lending and underwriting. Their assets are carried at fair value or amortised cost, and their risks are credit, liquidity and interest rates. Above all there is <b>systemic risk</b>: trouble at one bank can spread through interbank lending and loss of confidence.`],
        ['p', `巴塞爾委員會（Basel Committee）制定國際最低標準，由各國監管機構執行。《巴塞爾協定三》有三個支柱式要求：`, `The Basel Committee sets international minimum standards that national regulators apply. Basel III has three main requirements:`],
        ['tbl', { head: [[`要求`, `Requirement`], [`內容`, `Measure`], [`最低水平`, `Minimum`]], rows: [
          [[`資本`, `Capital`], [`普通股權一級資本（CET1）÷ 風險加權資產`, `Common Equity Tier 1 (CET1) ÷ risk-weighted assets`], '4.5%'],
          ['', [`一級資本 ÷ 風險加權資產`, `Tier 1 ÷ risk-weighted assets`], '6.0%'],
          ['', [`總資本 ÷ 風險加權資產`, `Total capital ÷ risk-weighted assets`], '8.0%'],
          [[`流動性`, `Liquidity`], [`流動性覆蓋率（LCR）= 高質素流動資產 ÷ 30 日壓力下淨現金流出`, `Liquidity coverage ratio (LCR) = high-quality liquid assets ÷ 30-day stressed net outflow`], '100%'],
          [[`穩定資金`, `Stable funding`], [`淨穩定資金比率（NSFR）= 可用穩定資金 ÷ 所需穩定資金`, `Net stable funding ratio (NSFR) = available ÷ required stable funding`], '100%']] }],
        ['p', `實際要求通常更高，因為還有保留緩衝、逆周期緩衝和對大型銀行的附加要求。`, `Actual requirements are usually higher once conservation, countercyclical and large-bank buffers are added.`],
        ['ex', `例子：風險加權`, `Example: risk weighting`, `銀行有現金和國債 300（權重 0%）、住宅按揭 500（35%）、企業貸款 400（100%）。總資產 1,200，風險加權資產 = 0 + 175 + 400 = 575。CET1 是 50，CET1 比率 = 50 ÷ 575 = 8.7%；但不加權的股本只佔資產 4.2%。`, `A bank holds 300 of cash and government bonds (0% weight), 500 of home mortgages (35%) and 400 of company loans (100%). Total assets are 1,200 and risk-weighted assets 0 + 175 + 400 = 575. With CET1 of 50 the ratio is 50 ÷ 575 = 8.7%, though unweighted equity is only 4.2% of assets.`],
        ['key', `巴塞爾三看資本、流動性和穩定資金。資本比率的分母是風險加權資產，不是總資產。LCR 和 NSFR 的最低要求都是 100%。`, `Basel III covers capital, liquidity and stable funding. Capital ratios divide by risk-weighted assets, not total assets. LCR and NSFR minimums are both 100%.`]
      ]
    },
    {
      id: 'l2',
      title: [`CAMELS：分析銀行`, `CAMELS: analysing a bank`],
      blocks: [
        ['tbl', { head: [[`部分`, `Component`], [`看甚麼`, `What to look at`]], rows: [
          [[`<b>C</b> 資本充足`, `<b>C</b>apital adequacy`], [`CET1、一級和總資本比率，是否高於要求`, `CET1, Tier 1 and total capital ratios against requirements`]],
          [[`<b>A</b> 資產質素`, `<b>A</b>sset quality`], [`不良貸款比率、撥備覆蓋、貸款集中度、證券信用`, `Non-performing loans, allowance coverage, concentration, credit quality of securities`]],
          [[`<b>M</b> 管理`, `<b>M</b>anagement`], [`內部控制、風險偏好、關聯交易`, `Internal controls, risk appetite, related-party deals`]],
          [[`<b>E</b> 盈利`, `<b>E</b>arnings`], [`淨息差、費用收入佔比、撥備是否合理、盈利來源是否穩定`, `Net interest margin, fee share, fair provisioning, stable sources`]],
          [[`<b>L</b> 流動性`, `<b>L</b>iquidity`], [`LCR、NSFR、存款集中度、資金年期錯配`, `LCR, NSFR, deposit concentration, funding mismatches`]],
          [[`<b>S</b> 市場風險敏感度`, `<b>S</b>ensitivity to market risk`], [`利率、匯率變動對淨利息收入和權益的影響；交易帳風險值`, `Effect of rate and currency moves on net interest income and equity; trading VaR`]]] }],
        ['p', `監管人員每項給 1（最好）至 5（最差）分，再按重要性判斷綜合評分。綜合分並非簡單平均，各人的權重亦可以不同。`, `Examiners score each part from 1 (best) to 5 (worst) and judge a composite by importance. It isn't a simple average, and weights can differ between users.`],
        ['h3', `撥備：最需要判斷的數字`, `Provisions: the number that needs most judgement`],
        ['p', `貸款虧損撥備是費用，累積成資產負債表上的撥備準備，減去實際撇帳。管理層可以在好年景多撥、差年景少撥，令盈利看來平穩。分析員應比較三個數字的走勢：撥備準備 ÷ 不良貸款、撥備準備 ÷ 淨撇帳、撥備費用 ÷ 淨撇帳。`, `The provision for loan losses is an expense that builds an allowance on the balance sheet, reduced by actual charge-offs. Management can over-provide in good years and under-provide in bad ones to smooth profit. Compare the trends in allowance ÷ non-performing loans, allowance ÷ net charge-offs, and provision ÷ net charge-offs.`],
        ['ex', `例子：撥備追不上`, `Example: provisions falling behind`, `銀行的不良貸款由 200 升至 320，撥備準備只由 240 升至 256。覆蓋率由 120% 跌至 80%。同期盈利增長 10%，但如果維持 120% 覆蓋，要多撥 128，盈利便會倒退。`, `Non-performing loans rise from 200 to 320 while the allowance goes only from 240 to 256. Coverage falls from 120% to 80%. Reported profit grew 10%, but keeping 120% coverage would need another 128 of provisions and turn growth into decline.`],
        ['h3', `CAMELS 沒有包括的因素`, `What CAMELS leaves out`],
        ['p', `政府支持的可能性、所屬銀行集團的整體狀況、業務組合和競爭環境、表外項目、公允值估值的分類（第一至第三級）、數碼和網絡風險，以及企業文化，都要另外分析。`, `Consider separately the likelihood of government support, the wider banking group, business mix and competition, off-balance-sheet items, fair value levels (1 to 3), cyber risk and corporate culture.`],
        ['key', `CAMELS 的六項是資本、資產質素、管理、盈利、流動性和市場風險敏感度，1 分最好。撥備覆蓋率急跌，是盈利質素的警號。`, `CAMELS covers capital, asset quality, management, earnings, liquidity and sensitivity, with 1 the best score. A sharp fall in allowance coverage is an earnings quality warning.`]
      ]
    },
    {
      id: 'l3',
      title: [`保險公司`, `Insurance companies`],
      blocks: [
        ['p', `保險公司先收保費，後付賠償，期間把資金（浮存金）用來投資。財產及意外保險的保單期短，賠款波動大；人壽及健康保險期長，賠款較易預測，但受利率和壽命假設影響。`, `Insurers collect premiums first, pay claims later and invest the float in between. Property and casualty (P&amp;C) policies are short and their claims volatile; life and health (L&amp;H) policies are long and more predictable, but depend on interest rate and longevity assumptions.`],
        ['f', [`賠付率 = 賠款及理賠費用 ÷ 已賺保費；費用率 = 承保費用 ÷ 承保保費淨額；綜合成本率 = 兩者之和`, `Loss ratio = claims and claims expense ÷ net premiums earned; expense ratio = underwriting expense ÷ net premiums written; combined ratio = the sum`], `綜合成本率低於 100%，代表承保業務本身有利潤`, `A combined ratio below 100% means underwriting itself is profitable`],
        ['ex', `例子：綜合成本率`, `Example: the combined ratio`, `承保保費淨額 1,000，已賺保費 950，賠款 620，承保費用 300。賠付率 = 620 ÷ 950 = 65.3%；費用率 = 300 ÷ 1,000 = 30.0%；綜合成本率 95.3%。即使沒有投資收益，承保仍然賺錢。`, `Net premiums written are 1,000, premiums earned 950, claims 620 and underwriting expense 300. The loss ratio is 620 ÷ 950 = 65.3%, the expense ratio 300 ÷ 1,000 = 30.0% and the combined ratio 95.3%. Underwriting makes money even without investment income.`],
        ['p', `最關鍵的判斷是<b>賠款準備金</b>。準備金估得太低，今期利潤被誇大，將來要補提。查看附註的過往準備金變動：年年都要向上修訂，代表一直估得太低。`, `The key judgement is the <b>loss reserve</b>. If it is too low, today's profit is overstated and must be made up later. Check the notes on how past reserves developed: upward revisions year after year show persistent under-reserving.`],
        ['ul', [`<b>行業循環</b>：競爭激烈時保費下跌（軟市場），綜合成本率上升，業者退出後保費回升（硬市場）。`, `<b>人壽保險</b>：看保單退保率、利差、資產負債年期配對，以及投資組合的信用質素。`, `<b>償付能力</b>：沒有全球統一標準；各地以風險為本的資本要求評估。`, `<b>財產及意外保險</b>的流動性要求較高，因為賠款時間和金額不確定。`],
               [`<b>The cycle</b>: when competition is fierce premiums fall (a soft market) and combined ratios rise; after insurers leave, premiums recover (a hard market).`, `<b>Life insurers</b>: look at surrender rates, interest spreads, matching of asset and liability durations, and credit quality.`, `<b>Solvency</b>: there is no single global standard; regions use risk-based capital rules.`, `<b>P&amp;C insurers</b> need more liquidity, because the timing and size of claims are uncertain.`]],
        ['key', `綜合成本率低於 100% 即承保有利潤。賠款準備金估得太低會誇大利潤。財險看波動和流動性，壽險看利率和資產負債配對。`, `A combined ratio below 100% means underwriting profit. Under-reserving overstates profit. For P&amp;C watch volatility and liquidity; for life watch rates and asset–liability matching.`]
      ]
    }
  ],
  quiz: [
    [`銀行有 CET1 資本 90，風險加權資產 1,200，總資產 2,400。CET1 比率是多少？`, `A bank has CET1 capital of 90, risk-weighted assets of 1,200 and total assets of 2,400. Its CET1 ratio is:`, [[`3.75%`, `3.75%`], [`7.5%`, `7.5%`], [`13.3%`, `13.3%`]], 1, `90 ÷ 1,200 = 7.5%。`, `90 ÷ 1,200 = 7.5%.`],
    [`高質素流動資產 180，30 日壓力淨流出 200。這間銀行：`, `High-quality liquid assets are 180 and 30-day stressed net outflow 200. This bank:`, [[`LCR 是 90%，低於最低要求`, `Has an LCR of 90%, below the minimum`], [`LCR 是 111%，符合要求`, `Has an LCR of 111%, meeting the minimum`], [`NSFR 是 90%，符合要求`, `Has an NSFR of 90%, meeting the minimum`]], 0, `180 ÷ 200 = 90%，低於 100%。`, `180 ÷ 200 = 90%, below 100%.`],
    [`CAMELS 的評分中，哪個代表最好？`, `Which CAMELS score is the best?`, [[`5`, `5`], [`3`, `3`], [`1`, `1`]], 2, `1 最好，5 最差。`, `1 is best and 5 worst.`],
    [`不良貸款急升，但撥備準備沒有跟隨。這最可能代表甚麼？`, `Non-performing loans jump but the allowance does not follow. What does this most likely mean?`, [[`盈利被低估`, `Profit is understated`], [`盈利可能被高估`, `Profit may be overstated`], [`資本比率必定上升`, `Capital ratios must rise`]], 1, `撥備不足令費用偏低。`, `Too little provisioning understates expense.`],
    [`已賺保費 500，賠款 340，承保保費 520，承保費用 156。綜合成本率是多少？`, `Premiums earned are 500, claims 340, premiums written 520 and underwriting expense 156. The combined ratio is:`, [[`98%`, `98%`], [`95%`, `95%`], [`99%`, `99%`]], 0, `68% + 30% = 98%。`, `68% + 30% = 98%.`],
    [`哪類保險公司一般需要較高的流動性？`, `Which insurers generally need more liquidity?`, [[`人壽保險`, `Life and health insurers`], [`兩者相同`, `Both need the same`], [`財產及意外保險`, `Property and casualty insurers`]], 2, `賠款的時間和金額較難預測。`, `The timing and size of their claims are harder to predict.`],
    [`過去五年，財險公司每年都要調高往年的賠款準備金。分析員應懷疑甚麼？`, `For five years a P&amp;C insurer has revised prior-year loss reserves upward. What should an analyst suspect?`, [[`準備金一向偏低`, `Reserves are regularly too low`], [`準備金一向偏高`, `Reserves are regularly too high`], [`投資回報偏低`, `Investment returns are low`]], 0, `往年利潤因此被誇大。`, `Past profits were therefore overstated.`],
    [`以下哪項不屬於 CAMELS，需要另外分析？`, `Which is NOT part of CAMELS and needs separate analysis?`, [[`資產質素`, `Asset quality`], [`政府支持的可能性`, `Likelihood of government support`], [`對市場風險的敏感度`, `Sensitivity to market risk`]], 1, `政府支持屬於 CAMELS 以外的因素。`, `Government support lies outside CAMELS.`]
  ],
  terms: [
    [`系統性風險`, `Systemic risk`, `一間機構出事，擴散至整個金融體系的風險。`, `The risk that one institution's failure spreads through the financial system.`],
    [`風險加權資產`, `Risk-weighted assets`, `按風險權重調整後的銀行資產。`, `Bank assets adjusted by risk weights.`],
    [`流動性覆蓋率`, `Liquidity coverage ratio (LCR)`, `高質素流動資產與 30 日壓力淨流出之比。`, `High-quality liquid assets over 30-day stressed net outflow.`],
    ['CAMELS', `CAMELS`, `評估銀行的六項框架：資本、資產質素、管理、盈利、流動性、敏感度。`, `A six-part framework for banks: capital, assets, management, earnings, liquidity, sensitivity.`],
    [`綜合成本率`, `Combined ratio`, `賠付率加費用率；低於 100% 代表承保有利潤。`, `Loss ratio plus expense ratio; below 100% means an underwriting profit.`],
    [`賠款準備金`, `Loss reserve`, `保險公司對未支付賠款的估計負債。`, `An insurer's estimated liability for unpaid claims.`]
  ]
});
