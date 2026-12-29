/* CFA Level III · Private Wealth Pathway · LM1 — The Private Wealth Management Industry (original content) */
IF.addModule({
  id: 'l3xw1',
  intro: [
    `私人財富管理為家庭提供投資、稅務、保險和傳承服務。本單元說明商業模式和客戶分層、收費和報酬、各類專業人士，以及監管要求。`,
    `Private wealth management serves families with investment, tax, insurance and succession advice. This module covers business models and client segments, fees and pay, the professionals involved, and regulation.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`商業模式和客戶分層`, `Business models and segments`],
      blocks: [
        ['tbl', { head: [[`模式`, `Model`], [`特點`, `Features`], [`要留意`, `Watch for`]], rows: [
          [[`綜合銀行／私人銀行`, `Universal / private bank`], [`投資、信貸、存款和信託一站式`, `Investments, credit, deposits and trusts under one roof`], [`推銷自家產品`, `Pushing in-house products`]],
          [[`全服務經紀行`, `Full-service broker`], [`研究、交易和產品廣泛`, `Research, trading, wide product shelf`], [`佣金鼓勵買賣`, `Commissions reward trading`]],
          [[`獨立顧問（RIA）`, `Independent adviser (RIA)`], [`按資產收費，受信責任`, `Asset-based fees, fiduciary duty`], [`規模和服務範圍有限`, `Limited scale and services`]],
          [[`家族辦公室`, `Family office`], [`專為一個或多個超高淨值家庭`, `Serves one or several ultra-wealthy families`], [`成本高，單一家族需約 1 億以上資產`, `Costly; a single family needs roughly $100 million or more`]],
          [[`數碼顧問`, `Digital adviser`], [`以演算法配置，低費用、低門檻`, `Algorithms, low fees, low minimums`], [`個人化有限`, `Little tailoring`]]] }],
        ['p', `<b>客戶分層</b>（門檻因機構而異）：大眾富裕（約 25 萬至 100 萬）、高淨值（100 萬以上）、極高淨值（500 萬以上）、超高淨值（3,000 萬以上）。財富愈多，服務愈個人化、費率愈低、需要愈複雜。也可按需要分層：企業主、專業人士、退休人士、繼承人。`, `<b>Client segments</b> (cut-offs vary): mass affluent (about $250,000 to 1 million), high net worth (above 1 million), very high (above 5 million) and ultra high (above 30 million). With more wealth, service becomes more personal, fee rates fall and needs grow complex. Segments can also follow needs: business owners, professionals, retirees, heirs.`],
        ['w', 'pwmecon', {}],
        ['ex', `例子：同一服務不適合所有客戶`, `Example: one service doesn't fit all`, `每位客戶服務成本 9,000 元，費率 0.9%，顧問分成 40%。打和資產 = 9,000 ÷（0.9% × 60%）= 167 萬。只有 50 萬資產的客戶會虧本，應轉用數碼加電話團隊的混合服務。`, `Service costs $9,000 a client, the fee is 0.9% and advisers receive 40%. Break-even assets are 9,000 ÷ (0.9% × 60%) = $1.67 million. A client with $500,000 loses money and suits a hybrid of digital tools and a phone team.`],
        ['key', `分層是為了把服務深度和收入配對。`, `Segmenting matches depth of service to revenue.`]
      ]
    },
    {
      id: 'l2',
      title: [`收費、報酬和專業團隊`, `Fees, pay and the professional team`],
      blocks: [
        ['tbl', { head: [[`收費`, `Fee`], [`好處`, `Pro`], [`利益衝突`, `Conflict`]], rows: [
          [[`按資產（AUM）`, `Asset-based (AUM)`], [`與組合增長一致`, `Aligned with growth`], [`不鼓勵客戶還債、買樓或捐贈`, `Discourages paying debt, buying property or giving`]],
          [[`佣金`, `Commission`], [`少交易的客戶便宜`, `Cheap for those who seldom trade`], [`過度買賣、賣高佣產品`, `Churning, high-commission products`]],
          [[`固定／聘用費`, `Flat or retainer`], [`清楚，與資產無關`, `Clear, unrelated to assets`], [`可能減少服務`, `May skimp on service`]],
          [[`按時`, `Hourly`], [`適合單次問題`, `Suits one-off questions`], [`拖長時間`, `Longer hours`]],
          [[`業績費`, `Performance`], [`分享成果`, `Shares success`], [`過度冒險`, `Too much risk`]],
          [[`淨息差、產品回佣`, `Net interest margin, product rebates`], [`表面免費`, `Looks free`], [`不透明，影響建議`, `Opaque and may bias advice`]]] }],
        ['p', `<b>顧問報酬</b>：薪金加花紅（銀行），或按收入分成（經紀，約 30–50%）。獎金若只看新增資產或收入，便與客戶利益不一；應加入客戶留存、合規和服務質素。`, `<b>Adviser pay</b> is salary plus bonus (banks) or a share of revenue (brokers, about 30–50%). Bonuses tied only to new assets or revenue diverge from clients' interests; add retention, compliance and service quality.`],
        ['p', `<b>專業團隊</b>：稅務會計師、遺產律師、保險顧問、信託人、估值師、企業銀行家、慈善顧問、家庭治理顧問，以及內部的投資專家和信貸專員。財富經理往往是<b>協調者</b>：確保各人的建議一致，但不超越自己的資格提供法律或稅務意見。`, `<b>The team</b>: tax accountants, estate lawyers, insurance advisers, trustees, valuers, corporate bankers, philanthropy and family-governance consultants, plus in-house investment and credit specialists. The wealth manager is often the <b>coordinator</b>, keeping advice consistent without giving legal or tax opinions beyond their qualifications.`],
        ['key', `每種收費都有衝突。披露，並選擇最配合客戶需要的一種。`, `Every fee has a conflict. Disclose it and choose the one that best fits the client.`]
      ]
    },
    {
      id: 'l3',
      title: [`監管和合規`, `Regulation and compliance`],
      blocks: [
        ['ul', [`<b>適合性與受信標準</b>：適合性只要求產品合適；受信標準要求以客戶最佳利益行事，並避免或披露衝突。`, `<b>認識客戶（KYC）和打擊洗錢（AML）</b>：核實身分、最終實益擁有人和資金來源；對<b>政治公眾人物</b>加強審查；監察和舉報可疑交易。`, `<b>跨境稅務申報</b>：FATCA 和共同匯報標準（CRS）規定金融機構匯報外國稅務居民的戶口。`, `<b>私隱和網絡安全</b>：保護資料，防範冒充客戶的轉帳指示。`, `<b>跨境業務</b>：在客戶居住地推銷產品或需牌照。`, `<b>產品資格</b>：複雜產品只限專業投資者。`], [`<b>Suitability versus fiduciary</b>: suitability asks only that a product fit; a fiduciary must act in the client's best interest and avoid or disclose conflicts.`, `<b>Know your customer (KYC) and anti-money-laundering (AML)</b>: verify identity, beneficial owners and source of funds; do extra checks on <b>politically exposed persons</b>; monitor and report suspicious activity.`, `<b>Cross-border tax reporting</b>: FATCA and the Common Reporting Standard (CRS) make institutions report accounts of foreign tax residents.`, `<b>Privacy and cybersecurity</b>: protect data and guard against fake client payment orders.`, `<b>Cross-border business</b>: marketing where the client lives may need a licence.`, `<b>Product eligibility</b>: complex products only for professional investors.`]],
        ['ex', `例子：高層客戶的新戶口`, `Example: an official opens an account`, `某國副部長擬以離岸公司名義存入 1,200 萬。客戶經理須查明實益擁有人、把他列為政治公眾人物、取得財富和資金來源證明，並由高級管理層批准。若解釋與公職薪酬不符，應拒絕並按規定舉報，不可向客戶透露已舉報。`, `A deputy minister wants to deposit $12 million through an offshore company. The relationship manager must identify the beneficial owner, classify the client as politically exposed, get proof of wealth and funds, and seek senior approval. If the explanation doesn't fit a public salary, decline and report as required, without tipping the client off.`],
        ['w', 'essay', { s: [`Meridian 是全服務經紀行，擬改為財富管理公司。現時收入九成來自佣金，顧問按收入分成 45%。客戶平均資產 60 萬元。它計劃對所有客戶提供專屬顧問，收取 1% 資產費，並優先推介自家基金。每位客戶每年服務成本 7,000 元。`, `Meridian, a full-service broker, wants to become a wealth manager. Commissions make 90% of revenue and advisers keep 45%. The average client has $600,000. It plans a dedicated adviser for every client at a 1% asset fee, with its own funds recommended first. Service costs $7,000 a client a year.`], qs: [
          { q: [`計算平均客戶能否打和，並建議服務模式。`, `Work out whether the average client breaks even and recommend a service model.`], a: [[`收入 6,000 元，扣除 45% 後 3,300 元，低於 7,000 元成本，每位虧損 3,700 元。`, `Revenue of $6,000, less 45%, leaves $3,300 against a cost of $7,000: a loss of $3,700 each.`, 2], [`打和資產 127 萬元；低於此數的客戶用混合或數碼服務，專屬顧問只予較高層級。`, `Break-even is $1.27 million; serve smaller clients with a hybrid or digital model and keep dedicated advisers for higher tiers.`, 2]] },
          { q: [`指出計劃中兩項利益衝突和相應措施。`, `Identify two conflicts in the plan and a remedy for each.`], a: [[`優先推介自家基金：採用開放平台、盡職審查名單，並披露。`, `Own funds first: use an open platform and a due-diligence list, and disclose.`, 2], [`資產費令顧問不願建議還債或提款；或收入分成鼓勵吸納資產：在報酬加入質素和合規指標，並披露。`, `An asset fee discourages debt repayment or withdrawals, and revenue shares reward asset gathering: add quality and compliance to pay, and disclose.`, 2]] }] }],
        ['key', `合適不等於最佳利益。資金來源不清楚，便不開戶。`, `Suitable isn't the same as best interest. No clear source of funds, no account.`]
      ]
    }
  ],
  quiz: [
    [`哪種收費最可能令顧問不建議客戶還清按揭？`, `Which fee is most likely to stop an adviser suggesting that a client repay a mortgage?`, [[`按資產收費`, `Asset-based fee`], [`按時收費`, `Hourly fee`], [`固定聘用費`, `Flat retainer`]], 0, `還債會減少管理資產。`, `Repayment reduces managed assets.`],
    [`每位客戶成本 6,000 元，費率 1%，顧問分成 50%。打和資產是？`, `Service costs $6,000 a client, the fee is 1% and advisers get 50%. Break-even assets are:`, [[`60 萬`, `$600,000`], [`120 萬`, `$1.2 million`], [`300 萬`, `$3 million`]], 1, `6,000 ÷ 0.5%。`, `6,000 ÷ 0.5%.`],
    [`CRS 主要規定機構：`, `The CRS mainly requires institutions to:`, [[`保證客戶回報`, `Guarantee client returns`], [`限制產品費用`, `Cap product fees`], [`匯報外國稅務居民的戶口`, `Report foreigners' accounts`]], 2, `稅務資料交換。`, `It is an exchange of tax information.`],
    [`只服務一個超高淨值家庭的機構是：`, `An organisation serving one ultra-wealthy family is a:`, [[`單一家族辦公室`, `Single-family office`], [`數碼顧問`, `Digital adviser`], [`折扣經紀`, `Discount broker`]], 0, `成本由一個家庭承擔。`, `One family bears its cost.`],
    [`受信標準與適合性標準的分別是前者：`, `A fiduciary standard differs from suitability in that it:`, [[`只適用於機構客戶`, `Covers only institutions`], [`要求客戶最佳利益`, `Requires the client's best interest`], [`容許不披露衝突`, `Lets conflicts go undisclosed`]], 1, `要求較高。`, `It sets a higher bar.`],
    [`財富經理面對複雜的跨境遺產問題，應：`, `Faced with a complex cross-border estate question, a wealth manager should:`, [[`自行草擬遺囑`, `Draft the will personally`], [`不作理會`, `Ignore it`], [`協調合資格的律師`, `Bring in a qualified lawyer`]], 2, `不應超越資格。`, `They shouldn't go beyond their qualifications.`]
  ],
  terms: [
    [`家族辦公室`, `Family office`, `為一個或多個富裕家庭提供全面服務的機構。`, `An organisation giving full service to one or several wealthy families.`],
    [`認識客戶`, `Know your customer (KYC)`, `核實客戶身分、背景和資金來源。`, `Verifying a client's identity, background and source of funds.`],
    [`政治公眾人物`, `Politically exposed person (PEP)`, `擔任重要公職、須加強審查的人士。`, `Someone in a prominent public role who needs closer checks.`],
    [`共同匯報標準`, `Common Reporting Standard (CRS)`, `各國交換金融戶口稅務資料的標準。`, `A standard for countries to exchange account information for tax.`],
    [`淨息差`, `Net interest margin`, `貸款收息與存款付息的差額。`, `Interest earned on loans less interest paid on deposits.`]
  ]
});
