/* CFA Level I · Derivatives · LM5 — Pricing and Valuation of Forward Contracts and for an Underlying with Varying Maturities (original content) */
IF.addModule({
  id: 'dr5',
  intro: [
    `遠期合約的「價格」和「價值」是兩回事：價格在開始時訂定，之後不變；價值則隨標的價格每天改變。本單元說明遠期合約在開始時、期內和到期時的價格和價值，再介紹以利率為標的的遠期利率協議（FRA），以及企業怎樣用遠期利率鎖定未來的借貸成本。`,
    `A forward contract's "price" and "value" are different things: the price is set at the start and never changes, while the value moves every day with the underlying. This module explains a forward's price and value at initiation, during its life and at expiry, then introduces forward rate agreements (FRAs), forwards on interest rates, and how companies use forward rates to lock in future borrowing costs.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`遠期合約的價格和價值`, `Price and value of a forward contract`],
      blocks: [
        ['ul', [`<b>開始時</b>：遠期價格 F<sub>0</sub>(T) 以無套利原則訂定，令合約對雙方的價值都是零，所以不用付款。`,
                `<b>期內</b>：標的價格變動後，合約有了正或負的價值。好倉的價值等於標的現價減遠期價格的現值。`,
                `<b>到期時</b>：好倉的價值就是到期現貨價格減遠期價格。`],
               [`<b>At initiation</b>: the forward price F<sub>0</sub>(T) is set by no-arbitrage so that the contract is worth zero to both sides, and no money changes hands.`,
                `<b>During its life</b>: as the underlying moves, the contract takes on a positive or negative value. The long's value is the underlying's price today less the present value of the forward price.`,
                `<b>At expiry</b>: the long's value is simply the spot price at expiry less the forward price.`]],
        ['f', [`V<sub>t</sub>(T) = S<sub>t</sub> − F<sub>0</sub>(T) ÷ (1 + r)<sup>T−t</sup>；有收入或成本時：V<sub>t</sub>(T) = S<sub>t</sub> − PV<sub>t</sub>(收入) + PV<sub>t</sub>(成本) − F<sub>0</sub>(T) ÷ (1 + r)<sup>T−t</sup>`, `V<sub>t</sub>(T) = S<sub>t</sub> − F<sub>0</sub>(T) ÷ (1 + r)<sup>T−t</sup>; with income or costs: V<sub>t</sub>(T) = S<sub>t</sub> − PV<sub>t</sub>(income) + PV<sub>t</sub>(costs) − F<sub>0</sub>(T) ÷ (1 + r)<sup>T−t</sup>`], `好倉在期內的價值；淡倉的價值是它的負數`, `The long's value during the contract; the short's is the negative`],
        ['ex', `例子：期內的遠期合約價值`, `Example: valuing a forward during its life`,
              `投資者半年前買入一份一年期遠期合約，以 105 買入一隻不派息的股票。現在股價 108，無風險利率 4%，距離到期還有半年。好倉的價值 = 108 − 105 ÷ 1.04<sup>0.5</sup> = 108 − 102.96 = 5.04；淡倉的價值是 −5.04。如果到期時股價仍是 108，好倉的價值 = 108 − 105 = 3。`,
              `Six months ago an investor bought a one-year forward to buy a non-dividend share at 105. The share now trades at 108, the risk-free rate is 4% and six months remain. The long is worth 108 − 105 ÷ 1.04<sup>0.5</sup> = 108 − 102.96 = 5.04; the short is worth −5.04. If the share is still at 108 at expiry, the long is worth 108 − 105 = 3.`],
        ['w', 'fwdval', {}],
        ['p', `合約有正價值，代表對手方欠你這筆錢，你因此承擔對手方的信用風險；有負價值，則是你欠對手方。場外合約通常以抵押品管理這種風險：價值變動時，欠款的一方按信貸支持附件交付抵押品。`,
              `A positive value means the counterparty owes you that amount, so you bear its credit risk; a negative value means you owe it. OTC contracts usually manage this with collateral: as the value moves, the side that owes posts collateral under the credit support annex.`],
        ['key', `遠期價格在開始時訂定，令合約價值為零；期內好倉價值 = S<sub>t</sub> − F<sub>0</sub>(T) ÷ (1 + r)<sup>T−t</sup>（有收入或成本時要調整）；到期時 = S<sub>T</sub> − F<sub>0</sub>(T)。正價值代表承擔對手方的信用風險。`,
                `The forward price is set at the start so the contract is worth zero; during its life the long is worth S<sub>t</sub> − F<sub>0</sub>(T) ÷ (1 + r)<sup>T−t</sup>, adjusted for any income or costs; at expiry it is worth S<sub>T</sub> − F<sub>0</sub>(T). A positive value means bearing the counterparty's credit risk.`]
      ]
    },
    {
      id: 'l2',
      title: [`遠期利率協議`, `Forward rate agreements`],
      blocks: [
        ['p', `遠期利率協議（forward rate agreement，FRA）是以利率為標的的遠期合約，以「A × B」表示：A 個月後開始、B 個月後結束的一段期間。FRA 的好倉（買方）支付固定的 FRA 利率、收取期初定出的參考利率，淡倉則相反；兩者只按名義本金計算利息差額，不交換本金。由於利息差額本來在期末才支付，FRA 通常在期初以參考利率折現後結算。`,
              `A forward rate agreement (FRA) is a forward contract on an interest rate, written "A × B": a period starting in A months and ending in B months. The long (buyer) pays the fixed FRA rate and receives the reference rate set at the start of the period; the short does the reverse. Only the interest difference on the notional is paid; no principal changes hands. Because that difference would normally be due at the end of the period, an FRA usually settles at the start, discounted at the reference rate.`],
        ['f', [`FRA 利率 = [(1 + r<sub>B</sub> × B ÷ 12) ÷ (1 + r<sub>A</sub> × A ÷ 12) − 1] × 12 ÷ (B − A)；好倉在期初收到 = 名義本金 × (MRR − FRA 利率) × t ÷ (1 + MRR × t)，t = (B − A) ÷ 12`, `FRA rate = [(1 + r<sub>B</sub> × B ÷ 12) ÷ (1 + r<sub>A</sub> × A ÷ 12) − 1] × 12 ÷ (B − A); long receives at the start = notional × (MRR − FRA rate) × t ÷ (1 + MRR × t), t = (B − A) ÷ 12`], `FRA 利率（以單利、每月 30 日計）和結算金額`, `FRA rate (simple interest, 30-day months) and settlement`],
        ['ex', `例子：3 × 9 FRA`, `Example: a 3 × 9 FRA`,
              `三個月期利率 4.00%，九個月期利率 4.40%。3 × 9 FRA 利率 = [(1 + 0.044 × 9 ÷ 12) ÷ (1 + 0.04 × 3 ÷ 12) − 1] × 12 ÷ 6 = 4.554%。名義本金 1,000 萬元。三個月後參考利率定為 5.00%：好倉在期初收到 1,000 萬 × (5.00% − 4.554%) × 0.5 ÷ (1 + 5.00% × 0.5) ≈ 21,734 元。如果參考利率只有 4.00%，好倉就要支付約 27,179 元。`,
              `The three-month rate is 4.00% and the nine-month rate 4.40%. The 3 × 9 FRA rate = [(1 + 0.044 × 9 ÷ 12) ÷ (1 + 0.04 × 3 ÷ 12) − 1] × 12 ÷ 6 = 4.554%. The notional is $10 million. If the reference rate is set at 5.00% in three months, the long receives $10 million × (5.00% − 4.554%) × 0.5 ÷ (1 + 5.00% × 0.5) ≈ $21,734 at the start of the period. If it is set at only 4.00%, the long pays about $27,179.`],
        ['w', 'fra', {}],
        ['p', `FRA 利率就是由即期利率推算的隱含遠期利率。好倉在利率上升時獲利，所以預計將來要借款的企業會買入 FRA 鎖定借貸成本；預計將來有資金存放的投資者則會沽出 FRA 鎖定存款回報。`,
              `The FRA rate is simply the implied forward rate worked out from spot rates. The long gains when rates rise, so a company planning to borrow later buys an FRA to lock in its borrowing cost, while an investor expecting cash to deposit later sells an FRA to lock in its return.`],
        ['key', `A × B FRA 鎖定 A 個月後開始、為期 B − A 個月的利率。好倉支付固定 FRA 利率、收取參考利率，利率上升時獲利；結算在期初進行，並以參考利率折現。FRA 利率等於由即期利率推算的隱含遠期利率。`,
                `An A × B FRA locks in the rate for B − A months starting in A months. The long pays the fixed FRA rate and receives the reference rate, gaining when rates rise; settlement happens at the start of the period, discounted at the reference rate. The FRA rate equals the implied forward rate from spot rates.`]
      ]
    },
    {
      id: 'l3',
      title: [`以遠期利率鎖定未來的借貸成本`, `Locking in future borrowing costs with forward rates`],
      blocks: [
        ['p', `由即期曲線推算的遠期利率，除了用來為 FRA、利率期貨和掉期定價，亦是企業和投資者鎖定未來利率的工具。只要以 FRA 或其他利率衍生工具鎖定，未來實際借貸成本就與屆時的市場利率無關。`,
              `Forward rates derived from the spot curve are used not only to price FRAs, interest rate futures and swaps but also to lock in future rates. Once an FRA or another rate derivative is in place, the actual future borrowing cost no longer depends on where market rates end up.`],
        ['ex', `例子：鎖定六個月後的借貸成本`, `Example: locking in a borrowing cost six months ahead`,
              `一家公司六個月後要借入 2,000 萬元，為期六個月，利率是參考利率加 1%。它今天買入 6 × 12 FRA，FRA 利率 4.20%。下表比較兩種情況（為方便比較，FRA 收付以期末金額表示，即期初結算的金額再以參考利率滾存至期末）。兩種情況的淨成本都是 52 萬元，即年利率 5.20% = FRA 利率 4.20% + 借貸息差 1%。`,
              `A company will borrow $20 million in six months for six months at the reference rate plus 1%. Today it buys a 6 × 12 FRA at 4.20%. The table compares two outcomes, showing the FRA cash flow as an end-of-period amount (the amount settled at the start, grown at the reference rate to the end) for easy comparison. Both give a net cost of $520,000, an annual rate of 5.20% = the 4.20% FRA rate + the 1% borrowing spread.`],
        ['tbl', {
          head: [[`六個月後的參考利率`, `Reference rate in six months`], [`貸款利息（半年）`, `Loan interest (six months)`], [`FRA 收付`, `FRA cash flow`], [`淨成本`, `Net cost`]],
          rows: [
            ['5.00%', [`2,000 萬 × 6.00% × 0.5 = 600,000`, `$20m × 6.00% × 0.5 = 600,000`], [`收入 80,000`, `Receive 80,000`], '520,000'],
            ['3.50%', [`2,000 萬 × 4.50% × 0.5 = 450,000`, `$20m × 4.50% × 0.5 = 450,000`], [`支付 70,000`, `Pay 70,000`], '520,000']
          ]
        }],
        ['p', `鎖定利率的代價，是放棄利率下跌的好處：在第二種情況，如果沒有 FRA，公司只需支付 45 萬元。對沖的目的是消除不確定性，而不是保證比不對沖更划算。`,
              `The price of locking in is giving up the benefit of falling rates: in the second outcome the company would have paid only $450,000 without the FRA. Hedging aims to remove uncertainty, not to guarantee a better result than not hedging.`],
        ['ca', `CDOR 停止公佈後，以 CDOR 為參考的加元 FRA 已經消失。加元市場現在多以三個月 CORRA 期貨和 CORRA 隔夜指數掉期鎖定未來的利率，原理與 FRA 相同。`,
               `With CDOR no longer published, Canadian-dollar FRAs referencing it have disappeared. The Canadian market now mostly locks in future rates with three-month CORRA futures and CORRA overnight index swaps, which work on the same principle as FRAs.`],
        ['key', `以 FRA 等利率衍生工具鎖定遠期利率後，未來的實際借貸成本等於 FRA 利率加借貸息差，與屆時的市場利率無關。對沖消除了不確定性，但亦放棄了利率朝有利方向變動的好處。`,
                `After locking in a forward rate with an FRA or similar derivative, the future borrowing cost equals the FRA rate plus the borrowing spread, whatever market rates do. Hedging removes uncertainty but also gives up the benefit of rates moving the right way.`]
      ]
    }
  ],
  quiz: [
    [`遠期合約在開始時的價值是多少？`, `What is a forward contract worth at initiation?`,
      [[`零`, `Zero`], [`等於遠期價格`, `The forward price`], [`等於現貨價格`, `The spot price`]], 0,
      `遠期價格的訂定令合約對雙方的價值都是零。`, `The forward price is set so the contract is worth zero to both sides.`],
    [`遠期價格 60，現貨價格 63，無風險利率 5%，距離到期 0.25 年。好倉的價值約是多少？`, `The forward price is 60, the spot price 63, the risk-free rate 5% and 0.25 years remain. What is the long worth, approximately?`,
      [[`3.00`, `3.00`], [`3.73`, `3.73`], [`0.73`, `0.73`]], 1,
      `63 − 60 ÷ 1.05<sup>0.25</sup> = 3.73。`, `63 − 60 ÷ 1.05<sup>0.25</sup> = 3.73.`],
    [`遠期合約到期時，好倉的價值等於甚麼？`, `At expiry, what is the long forward worth?`,
      [[`F<sub>0</sub>(T) − S<sub>T</sub>`, `F<sub>0</sub>(T) − S<sub>T</sub>`], [`零`, `Zero`], [`S<sub>T</sub> − F<sub>0</sub>(T)`, `S<sub>T</sub> − F<sub>0</sub>(T)`]], 2,
      `到期時毋須再折現。`, `No discounting is needed at expiry.`],
    [`在 FRA 中，支付固定 FRA 利率、收取參考利率的是哪一方？`, `In an FRA, who pays the fixed FRA rate and receives the reference rate?`,
      [[`淡倉（賣方）`, `The short (seller)`], [`好倉（買方）`, `The long (buyer)`], [`結算所`, `The clearing house`]], 1,
      `好倉在利率上升時獲利。`, `The long gains when rates rise.`],
    [`六個月期利率 3.0%，十二個月期 3.5%（單利）。6 × 12 FRA 利率約是多少？`, `The six-month rate is 3.0% and the twelve-month 3.5% (simple). What is the 6 × 12 FRA rate, approximately?`,
      [[`3.25%`, `3.25%`], [`4.00%`, `4.00%`], [`3.94%`, `3.94%`]], 2,
      `(1.035 ÷ 1.015 − 1) × 2 = 3.94%。`, `(1.035 ÷ 1.015 − 1) × 2 = 3.94%.`],
    [`FRA 利率 4%，期初定出的參考利率 3%。好倉在期初會怎樣？`, `The FRA rate is 4% and the reference rate is set at 3%. What happens to the long at the start of the period?`,
      [[`支付差額給淡倉`, `It pays the difference to the short`], [`收取差額`, `It receives the difference`], [`不用結算`, `Nothing is settled`]], 0,
      `參考利率低於 FRA 利率，好倉要補差額。`, `The reference rate is below the FRA rate, so the long pays.`],
    [`一家公司打算六個月後借入浮息貸款，想鎖定利率。應怎樣做？`, `A company will take a floating-rate loan in six months and wants to lock in the rate. What should it do?`,
      [[`沽出 FRA（收取固定）`, `Sell an FRA (receive fixed)`], [`買入 FRA（支付固定）`, `Buy an FRA (pay fixed)`], [`買入一隻定息債券`, `Buy a fixed-rate bond`]], 1,
      `利率上升時 FRA 的收益抵銷較高的借貸成本。`, `If rates rise, the FRA gain offsets the higher loan cost.`],
    [`FRA 為甚麼在期初結算時要以參考利率折現？`, `Why is an FRA discounted at the reference rate when it settles at the start?`,
      [[`利息差額原本在期末才支付`, `The interest difference is due at period end`], [`為了避免繳稅`, `To avoid paying any tax`], [`因為本金要在期初交換`, `Principal is exchanged at the start`]], 0,
      `提早結算的金額要折現至期初。`, `Settling early means discounting to the start.`]
  ],
  terms: [
    [`遠期價格`, `Forward price`, `在開始時訂定、令遠期合約價值為零的交易價格。`, `The price set at the start that makes a forward worth zero.`],
    [`遠期合約的價值`, `Value of a forward contract`, `合約在期內或到期時對好倉或淡倉的價值。`, `What the contract is worth to the long or short during its life or at expiry.`],
    [`遠期利率協議`, `Forward rate agreement (FRA)`, `鎖定未來某段期間利率的遠期合約。`, `A forward contract locking in a rate for a future period.`],
    [`FRA 利率`, `FRA rate`, `FRA 中固定的利率，等於隱含遠期利率。`, `The fixed rate in an FRA, equal to the implied forward rate.`],
    [`期初結算`, `Settlement in advance`, `在期初以折現金額結算利息差額的做法。`, `Settling the discounted interest difference at the start of the period.`],
    [`對手方風險敞口`, `Counterparty exposure`, `合約有正價值時，對手方欠你的金額。`, `What a counterparty owes you when a contract has positive value.`]
  ]
});
