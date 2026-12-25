/* CSC · Section 7 · Chapter 23 — Structured products (original content) */
IF.addModule({
  id: 'ch23',
  intro: [
    `結構性產品把傳統的證券（例如債券或存款）與衍生工具結合，度身訂造出特定的回報形態，例如保本加上部分股市升幅。本章介紹保本票據和與市場掛鈎的 GIC、非保本的緩衝票據和自動贖回票據，以及資產支持證券和加拿大的按揭證券，並說明它們的主要風險。`,
    `Structured products combine a conventional security, such as a bond or deposit, with derivatives to create a tailored payoff, such as principal protection plus part of the stock market's gain. This chapter covers principal-protected notes and market-linked GICs, non-protected buffered and autocallable notes, and asset-backed securities including Canada's mortgage-backed securities, along with their main risks.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`保本票據和與市場掛鈎的 GIC`, `Principal-protected notes and market-linked GICs`],
      blocks: [
        ['p', `<b>保本票據</b>（principal-protected note，PPN）是一種債務證券，承諾到期時至少償還本金，另加與某個指數、一籃子股票或基金表現掛鈎的回報。它的原理可以理解為：用大部分資金買入一隻到期時價值等於本金的零息債券，餘下的資金買入與指數掛鈎的期權。`,
              `A <b>principal-protected note (PPN)</b> is a debt security promising at least the principal back at maturity, plus a return linked to an index, a basket of stocks or a fund. One way to see how it works: most of the money buys a zero-coupon bond worth the principal at maturity, and the rest buys options linked to the index.`],
        ['ul', [`<b>參與率</b>：投資者分享指數升幅的比例，例如 80%。`,
                `<b>上限</b>：回報的最高水平，例如年期內最多 30%。`,
                `<b>股息</b>：一般只計算指數的價格變動，不包括成分股的股息，在加拿大這個差距可能不少。`,
                `<b>年期和流動性</b>：一般五至七年；提早出售只可以透過發行人提供的二級市場，價格可能低於本金，甚至要付提早贖回費。`,
                `<b>保本只在到期時有效</b>，而且要看發行人能否償還，所以有<b>信貸風險</b>。`],
               [`<b>Participation rate</b>: the share of the index gain the investor receives, such as 80%.`,
                `<b>Cap</b>: the maximum return, such as 30% over the term.`,
                `<b>Dividends</b>: usually only the index's price change counts, not the dividends on its stocks, which in Canada can be a sizeable gap.`,
                `<b>Term and liquidity</b>: usually five to seven years; selling early is possible only through the issuer's secondary market, possibly below principal and with an early redemption fee.`,
                `<b>Protection applies only at maturity</b> and depends on the issuer being able to pay, so there is <b>credit risk</b>.`]],
        ['w', 'snote', { title: [`指數掛鈎票據到期時的回報`, `What an index-linked note pays at maturity`], idx: 25, part: 80, cap: 30, kind: 'ppn', buf: 15 }],
        ['tbl', {
          head: [``, [`與市場掛鈎的 GIC`, `Market-linked GIC`], [`保本票據`, `Principal-protected note`]],
          rows: [
            [[`法律性質`, `Legal form`], [`銀行存款`, `A bank deposit`], [`債務證券`, `A debt security`]],
            [[`CDIC 保障`, `CDIC coverage`], [`符合條件時保障本金（不包括與市場掛鈎的回報）`, `Principal covered if eligible, not the market-linked return`], [`一般不受 CDIC 保障`, `Generally not covered`]],
            [[`提早變現`, `Early access`], [`通常不可以提早贖回`, `Usually not redeemable early`], [`可以在發行人的二級市場出售，價格不定`, `Can be sold in the issuer's secondary market at an uncertain price`]],
            [[`披露`, `Disclosure`], [`由銀行按存款規則披露`, `Bank deposit disclosure`], [`聯邦監管的銀行發行時要符合保本票據披露規例`, `Federally regulated banks must meet PPN disclosure regulations`]]
          ]
        }],
        ['key', `保本產品的代價是放棄部分潛在回報：參與率低於 100%、設有上限、不計股息，加上多年的資金鎖定。投資者要比較這些成本與直接持有債券和指數基金組合的結果。`,
                `The price of protection is giving up some potential return: participation below 100%, caps, no dividends and years of locked-up money. Investors should compare this with simply holding a mix of bonds and an index fund.`]
      ]
    },
    {
      id: 'l2',
      title: [`非保本的結構性票據`, `Non-principal-protected notes`],
      blocks: [
        ['p', `很多結構性票據並不保本，而是以承擔部分下跌風險，換取較高的收益或參與率。它們由銀行發行，按招股章程或補充文件出售，與發行人的其他優先債務同等。`,
              `Many structured notes are not principal-protected; instead investors take on some downside risk in exchange for higher income or participation. They are issued by banks, sold under a prospectus or supplement, and rank equally with the issuer's other senior debt.`],
        ['ul', [`<b>緩衝票據</b>：指數下跌不超過緩衝（例如 15%）時取回本金；跌幅超出緩衝的部分由投資者承擔。升市時的回報可能有槓桿參與率和上限。`,
                `<b>屏障票據</b>：只要指數在到期時沒有跌穿屏障（例如 −30%），就取回本金；一旦跌穿，投資者要承擔<b>全部</b>跌幅，而不只是超出部分。`,
                `<b>自動贖回票據</b>（autocallable）：在預定的觀察日，如果指數高於某個水平，票據會提早贖回並支付約定的收益；否則繼續到下一個觀察日，最後可能附有屏障。`,
                `<b>交易所買賣票據</b>（ETN）：在交易所上市、追蹤指數回報的無抵押債務，與 ETF 不同，它沒有持有任何資產，完全依賴發行人的信用。`],
               [`<b>Buffered notes</b>: return the principal if the index falls by no more than the buffer, such as 15%; the investor bears losses beyond it. Upside may come with leveraged participation and a cap.`,
                `<b>Barrier notes</b>: return the principal as long as the index has not fallen through the barrier, such as −30%, at maturity; once breached, the investor bears the <b>whole</b> fall, not just the excess.`,
                `<b>Autocallable notes</b>: on set observation dates, if the index is above a trigger level, the note is called early and pays an agreed return; otherwise it runs to the next date, often with a barrier at the end.`,
                `<b>Exchange-traded notes (ETNs)</b>: listed, unsecured debt tracking an index; unlike ETFs, they hold no assets and depend entirely on the issuer's credit.`]],
        ['ex', `例子：緩衝和屏障的分別`, `Example: buffer versus barrier`,
              `兩隻五年期票據都與 S&amp;P/TSX 60 指數掛鈎。到期時指數下跌 35%。緩衝 15% 的票據：投資者承擔 35% − 15% = 20% 的損失，取回本金的 80%。屏障 −30% 的票據：指數已跌穿屏障，投資者承擔全部 35% 的跌幅，只取回本金的 65%。如果指數只跌 25%，兩隻票據都會全數退還本金。`,
              `Two five-year notes are linked to the S&amp;P/TSX 60. At maturity the index is down 35%. The note with a 15% buffer loses 35% − 15% = 20%, returning 80% of principal. The note with a −30% barrier has been breached, so the investor bears the full 35% fall and gets back 65%. Had the index fallen only 25%, both would have returned full principal.`],
        ['w', 'snote', { title: [`緩衝票據的回報`, `A buffered note's payoff`], idx: -25, part: 100, cap: 40, kind: 'buffer', buf: 15 }],
        ['warn', `結構性票據的風險包括：發行人信貸風險（不受 CDIC 或 CIPF 保障本金的價值）、流動性低（通常只有發行人報價）、結構複雜難以比較、收益有上限、不計股息，以及提早贖回後的再投資風險。顧問要確保客戶明白最壞情況下的損失，並評估適合性。`,
                 `Structured notes carry issuer credit risk (neither CDIC nor CIPF protects their value), low liquidity (usually only the issuer makes a market), complexity that makes comparison hard, capped returns, no dividends and reinvestment risk after an early call. Advisors must make sure clients understand the worst-case loss and assess suitability.`]
      ]
    },
    {
      id: 'l3',
      title: [`資產支持證券和按揭證券`, `Asset-backed and mortgage-backed securities`],
      blocks: [
        ['p', `<b>證券化</b>是把一批能產生現金流的資產（例如按揭、信用卡應收款或汽車貸款）出售給一個<b>特殊目的實體</b>（SPV），再由它發行以這些資產作抵押的證券。發行人可以把資產移出資產負債表並取得資金，投資者則得到由資產現金流支付的證券。`,
              `<b>Securitization</b> sells a pool of cash-producing assets, such as mortgages, credit card receivables or car loans, to a <b>special purpose vehicle (SPV)</b>, which issues securities backed by them. The originator moves the assets off its balance sheet and raises money; investors get securities paid from the assets' cash flows.`],
        ['ul', [`<b>分級</b>（tranching）：證券分為優先級、中級和次級，資產出現損失時由次級先承擔，所以優先級的信貸評級較高、收益較低。`,
                `<b>信用增強</b>：例如超額抵押（資產多於發行的證券）、儲備帳戶和次級部分，為優先級投資者提供緩衝。`,
                `<b>提前還款風險</b>：借款人提早償還按揭，令投資者提早收回本金，往往是在利率下跌、再投資回報較低的時候。`],
               [`<b>Tranching</b>: securities are split into senior, mezzanine and junior classes; losses hit the junior first, so senior tranches have higher ratings and lower yields.`,
                `<b>Credit enhancement</b>: such as over-collateralization (more assets than securities issued), reserve accounts and subordinate tranches cushion senior investors.`,
                `<b>Prepayment risk</b>: borrowers paying off mortgages early return principal to investors early, often when rates have fallen and reinvestment returns are lower.`]],
        ['w', 'tranche', { title: [`損失怎樣由次級向上承擔`, `How losses work up from the junior tranche`] }],
        ['h3', `加拿大的按揭證券`, `Canadian mortgage-backed securities`],
        ['p', `<b>國家住屋法按揭證券</b>（NHA MBS）以加拿大按揭和房屋公司（CMHC）保險的住宅按揭作抵押，CMHC 保證投資者按時收到本金和利息，所以有加拿大政府的信貸質素；投資者每月收到本金和利息，並承擔提前還款的影響。<b>加拿大按揭債券</b>（CMB）由加拿大住屋信託發行，以 NHA MBS 為基礎，但像普通債券一樣每半年付息、到期一次還本，同樣由 CMHC 擔保。`,
              `<b>NHA mortgage-backed securities</b> are backed by residential mortgages insured by Canada Mortgage and Housing Corporation (CMHC), which guarantees timely payment of principal and interest, giving them Government of Canada credit quality; investors receive monthly principal and interest and bear prepayment effects. <b>Canada Mortgage Bonds (CMBs)</b>, issued by the Canada Housing Trust and built on NHA MBS, pay semi-annual interest and principal at maturity like ordinary bonds, and are also guaranteed by CMHC.`],
        ['ca', `2007 年夏天，加拿大約 320 億元由非銀行機構發行的<b>資產支持商業票據</b>（ABCP）市場突然凍結：這些短期票據以複雜的長期資產（包括美國次按相關的衍生工具）作支持，投資者擔心資產質素而拒絕再購買。市場參與者其後達成「蒙特利爾協議」，在 2009 年把凍結的票據重組為較長期的票據。事件顯示結構複雜、流動性錯配和過度依賴評級的風險。`,
               `In the summer of 2007, Canada's roughly $32 billion market in non-bank <b>asset-backed commercial paper</b> froze: these short-term notes were backed by complex long-term assets, including derivatives tied to US subprime loans, and investors stopped buying over fears about asset quality. Market participants reached the Montreal Accord and restructured the frozen paper into longer-term notes in 2009. The episode showed the risks of complexity, liquidity mismatch and over-reliance on ratings.`]
      ]
    }
  ],
  quiz: [
    [`保本票據的運作原理，可以理解為以下哪一種組合？`, `A principal-protected note can be understood as which combination?`,
      [[`零息債券加與指數掛鈎的期權`, `A zero-coupon bond plus index-linked options`], [`普通股加沽出認購期權`, `Common shares plus written calls`], [`國庫券加期貨淡倉`, `T-bills plus short futures`], [`優先股加認股權證`, `Preferred shares plus warrants`]], 0,
      `大部分資金買入到期時等於本金的零息債券，餘下的買入期權取得指數升幅，所以到期時最少取回本金。`,
      `Most of the money buys a zero-coupon bond worth the principal at maturity and the rest buys options for the index upside, so the principal comes back at maturity.`],
    [`一隻保本票據的參與率是 70%，上限是 25%。年期內指數升 40%，票據的回報是：`, `A PPN has 70% participation and a 25% cap. The index rises 40% over the term. The note returns:`,
      [[`40%`, `40%`], [`28%`, `28%`], [`25%`, `25%`], [`0%`, `0%`]], 2,
      `參與回報 = 40% × 70% = 28%，但上限是 25%，所以回報是 25%。`,
      `Participation gives 40% × 70% = 28%, but the cap is 25%, so the note returns 25%.`],
    [`以下哪一項描述保本票據最準確？`, `Which statement about principal-protected notes is most accurate?`,
      [[`不論何時出售，保本都一樣有效`, `Protection applies whenever you choose to sell`], [`只在到期時保本，並視乎發行人`, `Protection holds at maturity, if the issuer pays`], [`本金由 CDIC 全數保障`, `CDIC insures the principal in full`], [`回報一定包括成分股的股息`, `Returns always include the index dividends`]], 1,
      `保本只在到期時、並在發行人有能力償還時有效；提早出售可能低於本金，一般亦不受 CDIC 保障，回報通常不計股息。`,
      `Protection holds only at maturity and if the issuer can pay; selling early may fetch less than principal, they are generally not CDIC-insured, and dividends are usually excluded.`],
    [`一隻緩衝 20% 的票據到期時，指數下跌 30%。投資者取回本金的：`, `A note with a 20% buffer matures with the index down 30%. The investor gets back what share of principal?`,
      [[`70%`, `70%`], [`80%`, `80%`], [`90%`, `90%`], [`100%`, `100%`]], 2,
      `緩衝吸收首 20% 的跌幅，投資者承擔超出的 10%，取回 90%。如果是屏障票據且已跌穿屏障，則要承擔全部 30%。`,
      `The buffer absorbs the first 20%, so the investor bears the extra 10% and gets back 90%; with a breached barrier he would bear all 30%.`],
    [`一隻屏障為 −30% 的票據到期時，指數下跌 35%。投資者取回本金的：`, `A note with a −30% barrier matures with the index down 35%. The investor gets back:`,
      [[`65%`, `65%`], [`95%`, `95%`], [`70%`, `70%`], [`100%`, `100%`]], 0,
      `指數跌穿屏障後，投資者要承擔全部 35% 的跌幅，取回 65%，而不只是超出屏障的 5%。`,
      `Once the barrier is breached, the investor bears the full 35% fall and gets back 65%, not just the 5% beyond the barrier.`],
    [`交易所買賣票據（ETN）與 ETF 的主要分別是：`, `The main difference between an exchange-traded note and an ETF is that an ETN:`,
      [[`ETN 由託管人持有一籃子實物證券`, `Holds a basket of securities with a custodian`], [`ETN 是發行人的無抵押債務`, `Is unsecured debt of the issuer`], [`ETN 不可以在任何交易所上市`, `Cannot be listed on any exchange`], [`ETN 的本金由 CDIC 全數保障`, `Has its principal fully insured by CDIC`]], 1,
      `ETN 是追蹤指數的無抵押債務，沒有持有資產；ETF 則持有一籃子證券，由託管人保管。`,
      `An ETN is unsecured index-linked debt holding no assets, while an ETF holds a basket of securities with a custodian.`],
    [`在證券化中，資產池出現損失時，哪一級證券先承擔？`, `In a securitization, which tranche absorbs losses on the asset pool first?`,
      [[`優先級`, `The senior tranche`], [`次級`, `The junior tranche`], [`所有級別按比例承擔`, `All tranches pro rata`], [`發行證券的投資交易商`, `The underwriting dealer`]], 1,
      `次級（最低級）先承擔損失，所以收益最高；優先級受到次級的保護，評級較高、收益較低。`,
      `The junior tranche takes losses first and yields most; the senior tranche, protected by it, has a higher rating and lower yield.`],
    [`NHA 按揭證券的投資者主要承擔哪一種風險？`, `Investors in NHA mortgage-backed securities mainly bear which risk?`,
      [[`借款人違約的信貸風險`, `Credit risk from borrower defaults`], [`提前還款風險`, `Prepayment risk`], [`外匯風險`, `Currency risk`], [`股市風險`, `Equity market risk`]], 1,
      `CMHC 保證按時支付本金和利息，所以信貸風險極低；但借款人提早還款會令投資者提早收回本金，往往在利率下跌時發生。`,
      `CMHC guarantees timely payment, so credit risk is minimal, but early repayments return principal sooner, often when rates have fallen.`]
  ],
  terms: [
    [`結構性產品`, `Structured product`, `把傳統證券與衍生工具結合、提供特定回報形態的產品。`, `A product combining a conventional security with derivatives for a tailored payoff.`],
    [`保本票據`, `Principal-protected note`, `到期時最少償還本金、另加與指數掛鈎回報的債務證券。`, `A debt security repaying at least principal at maturity plus an index-linked return.`],
    [`參與率`, `Participation rate`, `投資者分享掛鈎資產升幅的比例。`, `The share of the linked asset's gain paid to the investor.`],
    [`與市場掛鈎的 GIC`, `Market-linked GIC`, `回報與指數掛鈎的銀行定期存款，符合條件時本金受 CDIC 保障。`, `A bank term deposit with an index-linked return; principal CDIC-eligible.`],
    [`緩衝票據`, `Buffered note`, `指數跌幅在緩衝以內時保本、超出部分由投資者承擔的票據。`, `A note protecting principal for index falls within the buffer, with losses beyond it borne by the investor.`],
    [`屏障票據`, `Barrier note`, `指數跌穿屏障後投資者承擔全部跌幅的票據。`, `A note where breaching the barrier exposes the investor to the full fall.`],
    [`自動贖回票據`, `Autocallable note`, `指數在觀察日高於指定水平時提早贖回並支付收益的票據。`, `A note called early with a payout if the index is above a trigger on an observation date.`],
    [`交易所買賣票據`, `Exchange-traded note (ETN)`, `在交易所上市、追蹤指數的無抵押債務。`, `Listed, unsecured debt tracking an index.`],
    [`證券化`, `Securitization`, `把一批資產出售給特殊目的實體，再發行以資產作抵押的證券。`, `Selling a pool of assets to an SPV that issues securities backed by them.`],
    [`分級`, `Tranching`, `把資產支持證券分為不同優先次序和風險的級別。`, `Splitting asset-backed securities into classes of different priority and risk.`],
    [`國家住屋法按揭證券`, `NHA MBS`, `以 CMHC 保險按揭作抵押、由 CMHC 保證按時付款的證券。`, `Securities backed by CMHC-insured mortgages, with timely payment guaranteed by CMHC.`],
    [`加拿大按揭債券`, `Canada Mortgage Bond`, `加拿大住屋信託發行、由 CMHC 擔保、像普通債券般付息的證券。`, `A bond-like security issued by the Canada Housing Trust and guaranteed by CMHC.`],
    [`資產支持商業票據`, `Asset-backed commercial paper`, `以一批資產作抵押的短期票據。`, `Short-term paper backed by a pool of assets.`]
  ]
});
