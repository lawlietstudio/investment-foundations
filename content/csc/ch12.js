/* CSC · Section 4 · Chapter 12 — Financing and listing securities (original content) */
IF.addModule({
  id: 'ch12',
  intro: [
    `公司發行新證券籌集資金時，投資交易商負責提供意見、定價和推銷，證券法例則要求公司向投資者提供充分的資料。本章介紹投資銀行的角色和包銷方式、招股章程的程序和主要的豁免，以及上市後的持續披露、內幕人士規則和收購規則。`,
    `When a company raises money by issuing new securities, investment dealers advise it, price the issue and sell it, while securities law requires the company to give investors full information. This chapter covers the role of investment banking and the ways issues are underwritten, the prospectus process and the main exemptions, and what follows listing: continuous disclosure, insider rules and take-over bid rules.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`投資銀行和包銷`, `Investment banking and underwriting`],
      blocks: [
        ['p', `公司可以向銀行借款、發行債券或發行股份來籌集資金。在<b>一級市場</b>上，證券由發行人直接售予投資者，發行人收到資金；之後投資者在<b>二級市場</b>（例如多倫多證券交易所）之間互相買賣，發行人不會再收到資金。公司第一次向公眾發行股份稱為<b>首次公開招股</b>（IPO），之後再發行稱為<b>增發</b>（follow-on offering）。`,
              `A company can raise money by borrowing from banks, issuing bonds or issuing shares. In the <b>primary market</b>, securities are sold by the issuer to investors and the issuer receives the money; afterwards investors trade among themselves in the <b>secondary market</b>, such as the Toronto Stock Exchange, and the issuer receives nothing. A company's first sale of shares to the public is an <b>initial public offering (IPO)</b>; later issues are <b>follow-on offerings</b>.`],
        ['p', `投資交易商的<b>企業融資</b>部門協助發行人決定發行甚麼證券、發行多少、何時發行和以甚麼價格發行；準備招股章程和進行盡職審查；然後組成<b>承銷團</b>把證券推銷給投資者。承銷團由<b>主辦承銷商</b>（lead manager）帶領，其他交易商組成包銷組或銷售組，按承擔的份額分配證券和費用。`,
              `An investment dealer's <b>corporate finance</b> department helps the issuer decide what to issue, how much, when and at what price; prepares the prospectus and carries out due diligence; then forms a <b>syndicate</b> to sell the securities to investors. The syndicate is led by the <b>lead manager</b>, with other dealers in the banking or selling group sharing the securities and fees according to their commitments.`],
        ['h3', `包銷方式`, `Ways to underwrite`],
        ['tbl', {
          head: [[`方式`, `Method`], [`做法`, `How it works`], [`誰承擔賣不出的風險`, `Who bears the risk of unsold securities`]],
          rows: [
            [[`包銷（bought deal）`, `Bought deal`], [`交易商以議定價格一次過買入整批證券，再轉售給投資者；在加拿大很常見，往往在一兩天內決定`, `The dealers buy the whole issue at an agreed price and resell it; common in Canada, often agreed within a day or two`], [`交易商`, `The dealers`]],
            [[`代理（best efforts）`, `Best efforts`], [`交易商以代理人身份盡力推銷，按售出的金額收取佣金；常見於較小或風險較高的發行`, `The dealers act as agents, try their best to sell and earn commission on what they sell; common for smaller or riskier issues`], [`發行人：賣不出的證券不會發行`, `The issuer: unsold securities are not issued`]],
            [[`備用包銷（standby）`, `Standby underwriting`], [`多用於供股：交易商承諾買入股東沒有認購的股份`, `Mostly for rights offerings: the dealers agree to buy any shares shareholders do not take up`], [`交易商，收取備用費`, `The dealers, for a standby fee`]]
          ]
        }],
        ['p', `包銷協議通常有一些<b>終止條款</b>，容許交易商在特定情況下退出，例如發生重大不利事件（disaster out）或發行人出現重大變化。包銷式交易一般不設「市況終止條款」（market out），所以如果市價在轉售期間下跌，損失由交易商承擔。`,
              `Underwriting agreements usually include <b>termination clauses</b> that let the dealers walk away in certain events, such as a major disaster (a disaster out) or a material change at the issuer. Bought deals generally have no market-out clause, so if the price falls while the dealers are reselling, they bear the loss.`],
        ['w', 'uw', { title: [`包銷和代理：誰拿到甚麼？`, `Bought deal or best efforts: who gets what?`], n: 10, p: 15, fee: 4, sold: 70, p1: 13.5 }],
        ['dev', `新發行的「簿記」（bookbuilding）系統會在推銷期間收集機構投資者的認購意向（數量和價格限制），讓主辦承銷商決定最終價格和分配。系統要記錄每一項分配的理由，配合監管機構對公平分配和利益衝突的要求，並把最終分配直接傳送到交收和客戶戶口系統。`,
                `A bookbuilding system collects institutional investors' indications of interest (size and price limits) during marketing, so the lead manager can set the final price and allocations. It must record the reasons for each allocation to meet regulators' expectations on fair allocation and conflicts of interest, and pass the final allocations straight to settlement and client account systems.`]
      ]
    },
    {
      id: 'l2',
      title: [`招股章程和豁免`, `The prospectus and its exemptions`],
      blocks: [
        ['p', `加拿大的證券法例規定，向公眾發行證券必須先提交<b>招股章程</b>（prospectus），並取得監管機構發出的收據。招股章程要<b>全面、真實和清楚地披露</b>所有與證券有關的重要事實，包括業務、管理層、財務報表、所得款項用途、風險因素和證券的條款。`,
              `Canadian securities law requires a <b>prospectus</b>, receipted by the regulators, before securities are sold to the public. It must give <b>full, true and plain disclosure</b> of all material facts about the securities, including the business, management, financial statements, use of proceeds, risk factors and the terms of the securities.`],
        ['h3', `招股章程的程序`, `The prospectus process`],
        ['ol', [`<b>初步招股章程</b>：發行人向省或地區監管機構提交，取得收據。它沒有最終價格，封面有紅色字句說明資料尚未完成，所以又稱「紅鯡魚」（red herring）。`,
                `<b>等候期</b>：監管機構審閱文件期間，交易商可以派發初步招股章程、徵求投資者的<b>認購意向</b>，並進行路演，但<b>不可以接受訂單或收取款項</b>。`,
                `<b>最終招股章程</b>：回應監管機構的意見後提交，載有價格等全部資料。取得收據後，交易商可以確認銷售。`,
                `<b>投資者的權利</b>：買家在收到最終招股章程後兩個營業日內可以撤回購買；如果招股章程有失實陳述，買家可以要求撤銷交易或索償。`],
               [`<b>Preliminary prospectus</b>: filed with the provincial or territorial regulators, which issue a receipt. It has no final price and its cover carries a red-ink legend saying the information is incomplete, hence the name "red herring".`,
                `<b>Waiting period</b>: while regulators review it, dealers can hand out the preliminary prospectus, seek <b>expressions of interest</b> and hold roadshows, but <b>may not accept orders or take money</b>.`,
                `<b>Final prospectus</b>: filed after answering the regulators' comments, with the price and all other details. Once it is receipted, dealers can confirm sales.`,
                `<b>Investor rights</b>: a buyer can withdraw within two business days of receiving the final prospectus, and can seek rescission or damages if it contains a misrepresentation.`]],
        ['w', 'steps', {
          scenario: [`一家公司已提交初步招股章程，準備在多倫多證券交易所增發股份。你是一位投資顧問，有幾位客戶對這次發行很感興趣。`,
                     `A company has filed a preliminary prospectus for a follow-on share issue on the TSX. You are an advisor, and several clients are keen on the deal.`],
          steps: [
            { title: [`等候期`, `The waiting period`], q: [`一位客戶要求你「先幫他落一張 5,000 股的訂單」，並想即時轉賬付款。你應該怎樣做？`, `A client asks you to "put in an order for 5,000 shares now" and wants to transfer the money right away. What should you do?`], opts: [
              { t: [`向客戶提供初步招股章程，記錄他的認購意向，說明要等最終招股章程取得收據後才可確認`, `Give him the preliminary prospectus, record his expression of interest and explain nothing is confirmed until the final prospectus is receipted`], ok: true, fb: [`對。等候期內可以收集認購意向，但不可以接受訂單或收取款項。`, `Right. Expressions of interest are allowed in the waiting period, but orders and money are not.`] },
              { t: [`接受訂單和款項，等價格公布後再通知客戶`, `Take the order and the money, and tell him the price once it is set`], ok: false, fb: [`等候期內不可以接受訂單或收取款項。`, `Orders and payment may not be accepted during the waiting period.`] },
              { t: [`拒絕討論這次發行，因為招股章程還未完成`, `Refuse to discuss the issue because the prospectus is not final`], ok: false, fb: [`等候期正是可以派發初步招股章程和介紹發行的時候，只是不能接受訂單。`, `The waiting period is exactly when the preliminary prospectus can be handed out and the issue discussed; only orders are off limits.`] }
            ] },
            { title: [`最終招股章程`, `The final prospectus`], q: [`最終招股章程取得收據，客戶的購買已確認。翌日，客戶說改變主意，想取消。`, `The final prospectus is receipted and the client's purchase confirmed. The next day he says he has changed his mind.`], opts: [
              { t: [`告訴他已經確認，不能取消`, `Tell him the purchase is confirmed and cannot be undone`], ok: false, fb: [`收到最終招股章程後，買家有兩個營業日的撤回權。`, `Buyers have two business days after receiving the final prospectus to withdraw.`] },
              { t: [`說明他可以在收到最終招股章程後兩個營業日內撤回，並按公司程序處理`, `Explain that he can withdraw within two business days of receiving the final prospectus, and process it under firm procedures`], ok: true, fb: [`對。撤回權是法例給予買家的權利，顧問要如實說明。`, `Right. The withdrawal right is given by law, and the advisor must explain it accurately.`] },
              { t: [`建議他在二級市場賣出，因為撤回要付罰款`, `Suggest selling in the secondary market, since withdrawing carries a penalty`], ok: false, fb: [`法定撤回權並無罰款；誤導客戶亦違反操守要求。`, `The statutory withdrawal right carries no penalty, and misleading the client breaches conduct rules.`] }
            ] }
          ],
          end: [`招股章程制度的重點是：投資者在承諾購買前要得到全面的資料，並有一段短時間反悔。`, `The point of the prospectus system: investors get full information before committing, and a short window to change their minds.`]
        }],
        ['h3', `較快的招股章程`, `Faster prospectuses`],
        ['ul', [`<b>簡式招股章程</b>（short form prospectus）：已有完整持續披露紀錄的申報發行人可以採用，以「引用方式」納入已存檔的年報、財務報表等文件，所以篇幅短、審閱快，是包銷交易的基礎。`,
                `<b>擱置招股章程</b>（shelf prospectus）：合資格發行人先提交一份<b>基本擱置招股章程</b>，有效期一般為 25 個月，期間有需要時只需提交簡短的補充文件就可以迅速發行。`,
                `<b>公認成熟發行人</b>（WKSI）：自 2025 年 11 月 28 日起，符合規模和披露紀錄要求的大型發行人可以直接提交最終基本擱置招股章程，即時視作取得收據，有效期 37 個月。`],
               [`<b>Short form prospectus</b>: reporting issuers with a full continuous disclosure record can use it, incorporating their filed annual reports, statements and other documents by reference, so it is short and reviewed quickly; it underpins bought deals.`,
                `<b>Shelf prospectus</b>: an eligible issuer files a <b>base shelf prospectus</b>, usually effective for 25 months, and can then issue quickly whenever needed by filing a short supplement.`,
                `<b>Well-known seasoned issuers (WKSIs)</b>: since November 28, 2025, large issuers meeting size and disclosure tests can file a final base shelf prospectus directly and are deemed to receive a receipt at once, effective for 37 months.`]],
        ['p', `自 2024 年 4 月 16 日起，非投資基金的發行人可以採用「<b>提供途徑即視為交付</b>」（access equals delivery）模式：把招股章程存檔在 SEDAR+ 並發出新聞稿，即視為已向投資者交付，投資者仍可要求索取文本。`,
              `Since April 16, 2024, issuers other than investment funds can use an <b>access equals delivery</b> model: filing the prospectus on SEDAR+ and issuing a news release counts as delivering it to investors, who can still ask for a copy.`],
        ['h3', `招股章程豁免`, `Prospectus exemptions`],
        ['p', `有些發行毋須招股章程，通常因為買家有能力自行評估風險，或者發行金額小、關係密切。以這些豁免發行的市場稱為<b>豁免市場</b>（exempt market），常見的方式稱為<b>私人配售</b>。主要的豁免包括：`,
              `Some distributions need no prospectus, usually because the buyers can assess the risks themselves, or the amounts are small or the relationships close. This is the <b>exempt market</b>, and such deals are often called <b>private placements</b>. The main exemptions include:`],
        ['ul', [`<b>合格投資者</b>（accredited investor）：例如機構投資者，以及個人單獨或與配偶擁有扣除相關負債後超過 100 萬元的金融資產、最近兩年每年稅前淨收入超過 20 萬元（與配偶合計超過 30 萬元），或與配偶擁有至少 500 萬元淨資產。`,
                `<b>最低投資額</b>：每次以現金購買至少 15 萬元，但不適用於個人。`,
                `<b>家人、朋友和業務夥伴</b>：向發行人董事和高級人員的近親、密友和業務夥伴發行。`,
                `<b>發售備忘錄</b>（offering memorandum）：向任何投資者發行，但要提供指定格式的披露文件，部分省份設有投資上限。`,
                `<b>上市發行人融資豁免</b>（LIFE）：2022 年 11 月推出，讓有完整披露紀錄的上市公司向公眾籌資，所得證券可以自由買賣。`],
               [`<b>Accredited investors</b>: such as institutions, and individuals who alone or with a spouse own financial assets over $1 million net of related liabilities, earned net income before tax over $200,000 in each of the last two years ($300,000 with a spouse), or have net assets of at least $5 million with a spouse.`,
                `<b>Minimum amount</b>: a cash purchase of at least $150,000 each time, but not available to individuals.`,
                `<b>Family, friends and business associates</b>: of the issuer's directors and senior officers.`,
                `<b>Offering memorandum</b>: sales to any investor with a prescribed disclosure document, subject to investment limits in some provinces.`,
                `<b>Listed issuer financing exemption (LIFE)</b>: introduced in November 2022, letting listed companies with complete disclosure records raise money from the public, with freely tradeable securities.`]],
        ['now', `自 2025 年 5 月 15 日起，CSA 以全國協調的豁免命令提高 LIFE 的上限：12 個月內最多可以籌集 2,500 萬元或上市證券市值的 20%（以較高者為準），上限 5,000 萬元，並且不可令已發行的上市股份增加超過 50%（之前上限是 1,000 萬元）。CSA 在 2026 年 7 月 23 日建議把新上限正式寫入 NI 45-106。另外，部分省份的監管機構在 2026 年 12 月公布了「自我認證投資者」豁免（MI 45-111）的最終規則，讓未達合格投資者門檻、但具備指定教育或經驗的人每年最多投資 5 萬元；生效日期以各省公告為準。`,
                `Since May 15, 2025, coordinated CSA blanket orders have raised the LIFE limit: in a 12-month period an issuer can raise the greater of $25 million and 20% of the market value of its listed securities, to a maximum of $50 million, without increasing its outstanding listed shares by more than 50% (the limit had been $10 million). On July 23, 2026, the CSA proposed writing the new limits into NI 45-106. Separately, in December 2026 several provinces' regulators published the final self-certified investor exemption (MI 45-111), letting people who fall short of the accredited thresholds but meet education or experience tests invest up to $50,000 a year; effective dates follow each province's notice.`],
        ['warn', `以豁免方式取得的證券通常有<b>轉售限制</b>：如果發行人是申報發行人，一般要持有四個月才可以在公開市場轉售。豁免市場的產品資料較少、流動性較低，顧問推薦前要做好「認識你的產品」和適合性評估，並核實客戶確實符合豁免的條件。`,
                 `Securities bought under an exemption usually have <b>resale restrictions</b>: for a reporting issuer, generally a four-month hold before they can be resold in the public market. Exempt-market products come with less disclosure and less liquidity, so advisors must do product due diligence and suitability work, and verify that the client really qualifies for the exemption.`]
      ]
    },
    {
      id: 'l3',
      title: [`上市和持續披露`, `Listing and continuous disclosure`],
      blocks: [
        ['p', `公司可以申請在<b>多倫多證券交易所</b>（TSX，較成熟的公司）、<b>多倫多創業板</b>（TSXV，較早期的公司，很多是礦業和科技公司）或<b>加拿大證券交易所</b>（CSE）上市。交易所會訂定上市要求，例如公眾持股量的股數和市值、公眾股東人數、財務狀況和管理層的經驗。在創業板成長起來的公司可以<b>轉往</b> TSX 上市。`,
              `A company can apply to list on the <b>Toronto Stock Exchange</b> (TSX, for more established companies), the <b>TSX Venture Exchange</b> (TSXV, for earlier-stage companies, many in mining and technology) or the <b>Canadian Securities Exchange</b> (CSE). Exchanges set listing requirements, such as the number and value of publicly held shares, the number of public holders, financial condition and management experience. Companies that grow on the TSXV can <b>graduate</b> to the TSX.`],
        ['ul', [`<b>上市的好處</b>：較容易再籌集資金、股份有流動性和公開價格、可以用股份作收購的代價或員工報酬、提升知名度。`,
                `<b>上市的代價</b>：上市和持續披露的成本、要公開業務和薪酬資料、管理層要應付季度業績的壓力，以及可能成為收購目標。`],
               [`<b>Benefits of listing</b>: easier follow-on financing, liquidity and a public price for the shares, shares usable as acquisition currency or employee pay, and a higher profile.`,
                `<b>Costs of listing</b>: listing and disclosure costs, public disclosure of the business and pay, pressure to deliver quarterly results, and the chance of becoming a takeover target.`]],
        ['h3', `持續披露`, `Continuous disclosure`],
        ['p', `上市後，申報發行人除了第 11 章的定期文件（財務報表、MD&amp;A、年度資料表和資料通函）外，還要遵守<b>及時披露</b>的規定：發生<b>重大變化</b>（material change），即可以合理預期會對證券價格或價值有重大影響的業務、營運或資本變化時，要<b>立即</b>發出新聞稿，並在 10 天內提交重大變化報告。交易所亦要求上市公司及時公布重大資料。`,
              `Once listed, a reporting issuer must file the periodic documents in Chapter 11 (statements, MD&amp;A, the AIF and information circulars) and also meet <b>timely disclosure</b> rules: when a <b>material change</b> occurs, meaning a change in the business, operations or capital that would reasonably be expected to significantly affect the price or value of its securities, it must issue a news release <b>immediately</b> and file a material change report within 10 days. Exchanges also require listed companies to announce material information promptly.`],
        ['h3', `內幕人士`, `Insiders`],
        ['p', `<b>內幕人士</b>包括申報發行人的董事和高級人員、主要附屬公司的董事和高級人員，以及直接或間接持有超過 10% 投票權的股東。內幕人士成為內幕人士後要在 10 天內提交首次報告，之後每次買賣或持股變動都要在 <b>5 個曆日內</b>在 SEDI（內幕人士電子披露系統）上申報。`,
              `<b>Insiders</b> include a reporting issuer's directors and senior officers, the directors and senior officers of its major subsidiaries, and anyone holding more than 10% of the voting rights directly or indirectly. A new insider files an initial report within 10 days, then reports every trade or change in holdings within <b>5 calendar days</b> on SEDI, the System for Electronic Disclosure by Insiders.`],
        ['warn', `任何與發行人有「特殊關係」的人（包括內幕人士、員工、顧問和從他們那裏得到消息的人），如果知道未公開的重大資料，就不可以買賣該發行人的證券（<b>內幕交易</b>），亦不可以把資料告訴他人（<b>通風報訊</b>），除非是正常業務所需。這是刑事和證券法下的嚴重罪行。`,
                 `Anyone in a "special relationship" with an issuer, including insiders, employees, advisers and people tipped by them, who knows undisclosed material information may not trade the issuer's securities (<b>insider trading</b>) or pass the information on (<b>tipping</b>), except in the necessary course of business. Both are serious offences under securities and criminal law.`],
        ['h3', `預警申報和收購`, `Early warning and take-over bids`],
        ['ul', [`<b>預警申報</b>（early warning）：持有一家申報發行人某類投票或股本證券達 10% 或以上時，要立即發出新聞稿並在兩個營業日內提交報告；之後每增減 2% 或跌穿 10% 都要再申報。收購期間，門檻降至 5%。`,
                `<b>收購要約</b>（take-over bid）：收購令收購人持有某類投票或股本證券達 20% 或以上，就要向所有股東提出相同條件的正式要約。要約要維持至少 105 天（目標公司董事會可以縮短至最少 35 天），並要有超過 50% 的非收購人股份接納才可以收購；條件達成後要再延長至少 10 天，讓其餘股東接納。`,
                `<b>發行人回購</b>（issuer bid）：公司回購自己的股份也受規管，例如在交易所進行的正常程序回購（normal course issuer bid）有每年和每日的數量上限。`],
               [`<b>Early warning</b>: anyone reaching 10% or more of a class of a reporting issuer's voting or equity securities must issue a news release promptly and file a report within two business days, then report again for each 2% change or on falling below 10%. During a take-over bid the threshold drops to 5%.`,
                `<b>Take-over bids</b>: an acquisition that takes the buyer to 20% or more of a class of voting or equity securities requires a formal bid to all holders on the same terms. The bid must stay open at least 105 days (the target's board can shorten it to no less than 35), more than 50% of the shares not held by the bidder must be tendered before any are taken up, and after that it must be extended at least 10 more days for the remaining holders.`,
                `<b>Issuer bids</b>: a company buying back its own shares is also regulated; for example, a normal course issuer bid on an exchange has annual and daily limits.`]],
        ['now', `CSA 在 2026 年 5 月 14 日就收購要約、發行人回購和預警申報制度提出多項修訂建議，包括取消收購期間可以在市場買入最多 5% 股份的豁免、要求披露股權等值衍生工具的持倉，以及新增容許公司以私人協議選擇性回購股份的豁免。諮詢期已於 2026 年 8 月 12 日結束，截至 2026 年底仍未生效；本章所述的是現行規則。`,
                `On May 14, 2026, the CSA proposed changes to the take-over bid, issuer bid and early warning regimes, including removing the exemption for buying up to 5% in the market during a bid, requiring disclosure of equity equivalent derivatives, and a new exemption for selective repurchases by private agreement. Comments closed on August 12, 2026, and the changes were not in force as of late 2026; this chapter describes the current rules.`]
      ]
    }
  ],
  quiz: [
    [`在包銷（bought deal）中，如果市價在轉售期間下跌，損失由誰承擔？`, `In a bought deal, who bears the loss if the price falls while the issue is being resold?`,
      [[`發行人，要退回部分款項`, `The issuer, which refunds part of the proceeds`], [`包銷的投資交易商`, `The investment dealers who bought the issue`], [`已認購的投資者，按比例分擔`, `Investors who subscribed, pro rata`], [`監管機構設立的賠償基金`, `A regulator's compensation fund`]], 1,
      `包銷時交易商已經以議定價格買入整批證券，發行人的所得款項已鎖定；轉售期間價格下跌，損失由交易商承擔。`,
      `In a bought deal the dealers have already bought the whole issue at the agreed price, locking in the issuer's proceeds, so any fall in price during resale is their loss.`],
    [`在代理（best efforts）方式下，交易商未能售出的證券會怎樣？`, `Under a best-efforts offering, what happens to securities the dealers cannot sell?`,
      [[`由交易商以發行價買入`, `The dealers buy them at the issue price`], [`由監管機構安排其他買家`, `The regulators find other buyers`], [`它們不會發行，發行人收到較少資金`, `They are not issued and the issuer raises less`], [`由發行人的董事按比例認購`, `The issuer's directors take them up pro rata`]], 2,
      `代理方式下交易商只盡力推銷，不承諾買入；賣不出的證券不會發行，風險由發行人承擔。`,
      `In a best-efforts deal the dealers only try to sell and make no commitment to buy, so unsold securities are not issued and the issuer bears that risk.`],
    [`在等候期內，交易商可以做以下哪一項？`, `Which of these may a dealer do during the waiting period?`,
      [[`接受客戶的訂單和款項`, `Accept client orders and take their payment`], [`派發初步招股章程並徵求認購意向`, `Hand out the preliminary prospectus and gauge interest`], [`向客戶確認最終的成交價`, `Confirm the final offering price to clients`], [`在交易所開始買賣新股份`, `Start trading the new shares on the exchange`]], 1,
      `等候期內可以派發初步招股章程、徵求認購意向和進行路演，但不可以接受訂單或收取款項，價格亦未確定。`,
      `During the waiting period dealers can hand out the preliminary prospectus, seek expressions of interest and hold roadshows, but cannot accept orders or money, and no price is set yet.`],
    [`買家收到最終招股章程後，有多長時間可以撤回購買？`, `How long does a buyer have to withdraw after receiving the final prospectus?`,
      [[`兩個營業日`, `Two business days`], [`十個曆日`, `Ten calendar days`], [`三十天`, `Thirty days`], [`沒有撤回權`, `There is no right to withdraw`]], 0,
      `買家在收到最終招股章程（或其修訂）後兩個營業日內可以撤回購買。`,
      `A buyer can withdraw within two business days of receiving the final prospectus or an amendment.`],
    [`以下哪一位個人<b>不</b>符合合格投資者的財務條件？`, `Which individual does <b>not</b> meet an accredited investor financial test?`,
      [[`單獨擁有扣除負債後 120 萬元金融資產`, `Owns $1.2 million of financial assets net of debts`], [`最近兩年每年稅前淨收入 25 萬元`, `Earned $250,000 before tax in each of the last two years`], [`與配偶擁有 600 萬元淨資產`, `Has $6 million of net assets with a spouse`], [`擁有一間 200 萬元的自住物業，沒有其他資產`, `Owns a $2 million home and no other assets`]], 3,
      `金融資產測試只計算現金和證券等金融資產，不包括自住物業；200 萬元的物業亦未達 500 萬元的淨資產門檻。其餘三位分別符合金融資產、收入和淨資產測試。`,
      `The financial assets test counts cash and securities, not a home, and a $2 million home falls short of the $5 million net asset test. The other three meet the financial assets, income and net asset tests.`],
    [`一家上市公司發生重大變化，應該怎樣做？`, `What must a listed company do when a material change occurs?`,
      [[`在下一份季度財務報告中才披露`, `Wait and disclose it in the next quarterly report`], [`等到下一次股東周年大會才公布`, `Hold the news until the next annual meeting`], [`立即發新聞稿，10 天內交報告`, `Issue a news release now and report within 10 days`], [`只私下通知主要股東和內幕人士`, `Quietly tell only major shareholders and insiders`]], 2,
      `重大變化要立即以新聞稿公布，並在 10 天內提交重大變化報告；只告訴部分人士會構成選擇性披露，甚至通風報訊。`,
      `A material change must be announced immediately by news release, with a material change report filed within 10 days; telling only some people would be selective disclosure, even tipping.`],
    [`一位董事在星期一買入公司股份，內幕人士報告最遲要在何時提交？`, `A director buys company shares on a Monday. By when must the insider report be filed?`,
      [[`同日收市前`, `Before the close that day`], [`5 個曆日內`, `Within 5 calendar days`], [`下一季財務報告存檔時`, `With the next quarterly filing`], [`30 天內`, `Within 30 days`]], 1,
      `內幕人士每次買賣都要在 5 個曆日內在 SEDI 申報。`,
      `Insiders must report each trade on SEDI within 5 calendar days.`],
    [`一位投資者在市場上買入某公司 10% 的股份。根據預警申報規則，他要：`, `An investor buys 10% of a company's shares in the market. Under the early warning rules, he must:`,
      [[`向所有股東提出正式收購要約`, `Make a formal take-over bid to all shareholders`], [`取得董事會批准才可再買入`, `Get the board's approval before buying more`], [`立即出新聞稿，兩個營業日內提交報告`, `Issue a news release and report within two business days`], [`在 30 天內把持股減至 10% 以下`, `Cut the holding below 10% within 30 days`]], 2,
      `達到 10% 會觸發預警申報。要到 20% 或以上才觸發正式收購要約的規定。`,
      `Reaching 10% triggers early warning reporting; the formal bid rules apply only at 20% or more.`],
    [`根據加拿大現行的收購要約規則，以下哪項正確？`, `Under Canada's current take-over bid rules, which is true?`,
      [[`要約一般要維持至少 105 天`, `A bid generally must stay open at least 105 days`], [`收購人可以只向大股東提出較高價格`, `The bidder may offer large holders a higher price`], [`持股達 5% 就要提出正式要約`, `A formal bid is required at 5% ownership`], [`不需要任何最低接納比例`, `There is no minimum tender requirement`]], 0,
      `正式要約一般要維持 105 天（目標公司董事會可縮短至最少 35 天），要向所有股東提出相同條件，並要有超過 50% 的非收購人股份接納。門檻是 20%。`,
      `A formal bid generally stays open 105 days (the target's board can shorten it to 35), must offer all holders the same terms and needs more than 50% of shares not held by the bidder tendered. The threshold is 20%.`]
  ],
  terms: [
    [`一級市場`, `Primary market`, `發行人直接向投資者出售新證券、收取資金的市場。`, `The market in which issuers sell new securities to investors and receive the money.`],
    [`首次公開招股`, `Initial public offering (IPO)`, `公司第一次向公眾發行股份。`, `A company's first sale of shares to the public.`],
    [`承銷團`, `Syndicate`, `由主辦承銷商帶領、共同推銷一次發行的一組交易商。`, `A group of dealers, led by the lead manager, that sells an issue together.`],
    [`包銷`, `Bought deal`, `交易商以議定價格買入整批證券再轉售，承擔賣不出的風險。`, `An underwriting in which the dealers buy the whole issue and bear the risk of reselling it.`],
    [`代理發行`, `Best-efforts offering`, `交易商只盡力推銷、收取佣金，不承諾買入賣不出的證券。`, `An offering in which dealers sell as agents for commission, without buying what goes unsold.`],
    [`招股章程`, `Prospectus`, `向公眾發行證券前必須提交、全面真實清楚地披露重要事實的文件。`, `The document giving full, true and plain disclosure, required before selling securities to the public.`],
    [`等候期`, `Waiting period`, `初步與最終招股章程之間，可徵求認購意向但不可接受訂單的期間。`, `The time between the preliminary and final prospectus, when interest may be sought but no orders taken.`],
    [`簡式招股章程`, `Short form prospectus`, `以引用方式納入已存檔文件、供有完整披露紀錄的發行人使用的簡短招股章程。`, `A short prospectus that incorporates filed documents by reference, for issuers with full disclosure records.`],
    [`擱置招股章程`, `Shelf prospectus`, `先提交基本文件、之後只需補充文件就可迅速多次發行的招股章程。`, `A base prospectus that lets an issuer sell quickly and repeatedly by filing short supplements.`],
    [`合格投資者`, `Accredited investor`, `符合機構身份或收入、資產門檻，可以在豁免市場投資的投資者。`, `An investor who meets institutional status or income and asset tests and can buy in the exempt market.`],
    [`重大變化`, `Material change`, `可合理預期會對證券價格或價值有重大影響的業務、營運或資本變化。`, `A change in business, operations or capital reasonably expected to significantly affect a security's price or value.`],
    [`內幕人士`, `Insider`, `發行人的董事、高級人員，以及持有超過 10% 投票權的股東等。`, `Directors and senior officers of an issuer, holders of over 10% of the votes, and certain others.`],
    [`預警申報`, `Early warning reporting`, `持有某類證券達 10% 或以上時要公布和申報的規定。`, `The duty to announce and report on reaching 10% or more of a class of securities.`],
    [`收購要約`, `Take-over bid`, `令收購人持有某類投票或股本證券達 20% 或以上的要約，須向所有股東提出。`, `An offer that would take the buyer to 20% or more of a class, which must be made to all holders.`]
  ]
});
