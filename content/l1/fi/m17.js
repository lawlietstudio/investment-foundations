/* CFA Level I · Fixed Income · LM17 — Fixed-Income Securitization (original content) */
IF.addModule({
  id: 'fi17',
  intro: [
    `證券化是把一批貸款或應收款匯集起來，出售給一個獨立的實體，再由它發行以這批資產的現金流作支持的證券。本單元說明證券化對發行人、投資者、經濟和金融市場的好處，參與證券化的各方和他們的角色，以及信用分層、時間分層和擔保債券等主要結構。`,
    `Securitisation pools loans or receivables, sells them to a separate entity and has that entity issue securities backed by the pool's cash flows. This module explains the benefits of securitisation for issuers, investors, the economy and financial markets, the parties involved and their roles, and the main structures: credit tranching, time tranching and covered bonds.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`證券化的好處`, `Benefits of securitisation`],
      blocks: [
        ['p', `傳統上，銀行發放按揭、汽車貸款或信用卡貸款後，會一直持有至還清，貸款佔用銀行的資本和資金。證券化把這些流動性差的貸款轉為可以買賣的證券，令貸款的風險和回報可以轉移給更廣泛的投資者。以這種方式發行的證券統稱資產抵押證券（asset-backed securities，ABS），以住宅按揭作支持的稱為按揭抵押證券（MBS）。`,
              `Traditionally, a bank that made mortgages, car loans or credit card loans held them until they were repaid, tying up its capital and funding. Securitisation turns these illiquid loans into tradable securities, passing their risk and return to a wider range of investors. Securities issued this way are called asset-backed securities (ABS); those backed by residential mortgages are mortgage-backed securities (MBS).`],
        ['tbl', {
          head: [[`對象`, `For`], [`好處`, `Benefits`]],
          rows: [
            [[`發行人（發起人）`, `Issuers (originators)`], [`把貸款移出資產負債表，騰出資本再放貸；資產池的評級可能高於發起人本身，融資成本較低；資金來源更多元化；繼續收取服務費`, `Loans move off the balance sheet, freeing capital to lend again; the pool may be rated above the originator, cutting funding costs; funding sources broaden; servicing fees continue`]],
            [[`投資者`, `Investors`], [`可以投資原本難以直接持有的資產，例如按揭；可以按分層選擇風險和回報；孳息率往往高於同評級的企業債券`, `Access to assets otherwise hard to hold directly, such as mortgages; a choice of risk and return by tranche; yields often above similarly rated corporates`]],
            [[`經濟和金融市場`, `The economy and markets`], [`放貸能力增加，家庭和企業的借貸成本下降；風險分散給更多投資者；流動性差的貸款變得可以買賣，價格更透明`, `More lending capacity and lower borrowing costs for households and businesses; risk spread across more investors; illiquid loans become tradable with clearer prices`]]
          ]
        }],
        ['warn', `證券化亦有代價。產品結構複雜、透明度低，投資者可能過度依賴評級；「發放後分銷」的模式令發起人不用承擔貸款的長期風險，可能放寬審批標準。2007 至 2008 年的金融危機中，美國次級按揭的證券化產品就出現巨大損失。美國和歐盟等地其後規定發起人要保留部分風險（一般為 5%），令雙方利益更一致。`,
                 `Securitisation has costs too. Structures are complex and opaque, and investors may lean too heavily on ratings; the originate-to-distribute model frees originators from a loan's long-term risk and can loosen lending standards. In the 2007–2008 financial crisis, securitised US subprime mortgages suffered huge losses. The US, the EU and others then required originators to retain part of the risk, generally 5%, to align interests.`],
        ['key', `證券化把貸款匯集成資產抵押證券：發起人騰出資本、降低融資成本；投資者得到新的資產類別和可選擇的風險回報；經濟得到更多信貸和更好的風險分散。代價是結構複雜和可能削弱放貸標準，因此有風險保留規定。`,
                `Securitisation pools loans into asset-backed securities: originators free capital and cut funding costs; investors gain new asset classes and a choice of risk and return; the economy gets more credit and better risk sharing. The costs are complexity and possibly weaker lending standards, hence risk retention rules.`]
      ]
    },
    {
      id: 'l2',
      title: [`參與者和流程`, `Parties and process`],
      blocks: [
        ['ol', [`<b>發起人</b>（originator）發放貸款，例如一家汽車公司的融資附屬公司批出 10 億元汽車貸款。`,
                `發起人把貸款池以「真實出售」（true sale）的方式賣給一個<b>特殊目的實體</b>（special purpose entity，SPE，通常是一個信託），換取現金。`,
                `SPE 透過<b>承銷商</b>向投資者發行資產抵押證券，所得款項用來支付購買貸款的價錢；<b>評級機構</b>為各級證券評級。`,
                `<b>服務機構</b>（servicer，通常就是發起人）繼續向借款人收款、處理拖欠和收回抵押品，並把現金轉交受託人。`,
                `<b>受託人</b>（trustee）按證券化文件的分配次序（waterfall）把現金分給各級證券持有人。`],
               [`The <b>originator</b> makes the loans; for example, a carmaker's finance arm writes $1 billion of auto loans.`,
                `The originator sells the pool in a "true sale" to a <b>special purpose entity</b> (SPE), usually a trust, for cash.`,
                `The SPE issues asset-backed securities to investors through <b>underwriters</b>, using the proceeds to pay for the loans; <b>rating agencies</b> rate each class.`,
                `The <b>servicer</b>, usually the originator, keeps collecting from borrowers, handles arrears and repossessions, and passes the cash to the trustee.`,
                `The <b>trustee</b> pays the cash out to each class of holders according to the deal's waterfall.`]],
        ['p', `整個結構的關鍵是 SPE 與發起人「破產隔離」（bankruptcy remote）。由於貸款已真實出售給 SPE，即使發起人日後破產，它的債權人亦不能追索資產池。因此資產抵押證券的信用質素主要取決於資產池和結構，而不是發起人本身。`,
              `The key to the structure is that the SPE is bankruptcy remote from the originator. Because the loans were truly sold to the SPE, the originator's creditors cannot reach the pool even if the originator later fails. The credit quality of the ABS therefore depends mainly on the pool and the structure, not on the originator itself.`],
        ['ex', `例子：以證券化降低融資成本`, `Example: cutting funding costs through securitisation`,
              `一家汽車融資公司本身評級 BBB，發行五年期無抵押債券要付政府債券加 160 個基點。它把 10 億元汽車貸款證券化，其中 85% 的優先級證券獲 AAA 評級，只需付約 70 個基點的息差。即使計及較低評級分層的較高息差和交易成本，整體融資成本仍可能低於發行無抵押債券。`,
              `A car finance company rated BBB pays the government yield plus 160 bp on five-year unsecured bonds. It securitises $1 billion of car loans, and the senior class, 85% of the deal, is rated AAA and pays a spread of only about 70 bp. Even after the higher spreads on lower-rated classes and deal costs, its overall funding cost may still be below that of unsecured bonds.`],
        ['ca', `加拿大的銀行透過 CMHC 的 NHA 按揭抵押證券計劃和加拿大按揭債券計劃，把有保險的住宅按揭證券化；大型銀行亦以信用卡應收款信託發行信用卡資產抵押證券，汽車製造商的融資公司則把汽車貸款和租賃證券化。`,
               `Canadian banks securitise insured residential mortgages through CMHC's NHA MBS and Canada Mortgage Bond programs; the big banks also issue credit card ABS through credit card receivables trusts, and carmakers' finance companies securitise car loans and leases.`],
        ['key', `證券化的參與者包括發起人、SPE（發行人）、服務機構、受託人、承銷商、評級機構和投資者。真實出售令 SPE 與發起人破產隔離，所以資產抵押證券的信用主要取決於資產池和結構。`,
                `The parties to a securitisation are the originator, the SPE (issuer), the servicer, the trustee, underwriters, rating agencies and investors. The true sale makes the SPE bankruptcy remote from the originator, so ABS credit depends mainly on the pool and the structure.`]
      ]
    },
    {
      id: 'l3',
      title: [`證券化的結構和擔保債券`, `Securitisation structures and covered bonds`],
      blocks: [
        ['h3', `信用分層`, `Credit tranching`],
        ['p', `信用分層（credit tranching，又稱次級安排）把同一資產池的證券分成不同償還次序的分層（tranche）：優先級、中間級和權益級（或次級）。資產池的損失由下而上吸收：先由權益級承擔，權益級損失殆盡後才輪到中間級，最後才到優先級。所以優先級的評級最高、孳息率最低；權益級風險最高、預期回報亦最高。`,
              `Credit tranching, or subordination, splits a pool's securities into tranches with different rankings: senior, mezzanine and equity (or subordinated). Pool losses are absorbed from the bottom up: first by the equity tranche, then, once it is wiped out, by the mezzanine, and only then by the senior. So the senior tranche has the highest rating and lowest yield, while the equity tranche has the most risk and the highest expected return.`],
        ['ex', `例子：損失怎樣由下而上吸收`, `Example: losses absorbed from the bottom up`,
              `資產池 1,000：優先級 800、中間級 150、權益級 50。資產池損失 8%，即 80。權益級的 50 全部損失；餘下 30 由中間級承擔，佔其本金 20%；優先級沒有損失。損失要超過 200（20%），優先級才開始受損。`,
              `A pool of 1,000 has a senior tranche of 800, a mezzanine of 150 and an equity tranche of 50. The pool loses 8%, or 80. The equity tranche loses all 50; the remaining 30 falls on the mezzanine, 20% of its principal; the senior loses nothing. Losses must exceed 200, or 20%, before the senior is hit.`],
        ['w', 'tranche', {}],
        ['h3', `時間分層`, `Time tranching`],
        ['p', `時間分層（time tranching）處理的是提早還款風險而不是信用風險：把本金按次序分配給不同分層，例如先全數償還第一層，再開始償還第二層，令不同分層的預期年期不同，滿足短線和長線投資者的需要。下一單元的按揭抵押證券會詳細說明。`,
              `Time tranching deals with prepayment risk rather than credit risk: principal is paid to tranches in sequence, for example the first tranche in full before the second starts, giving tranches different expected lives to suit short- and long-horizon investors. The module on mortgage-backed securities covers this in detail.`],
        ['h3', `擔保債券`, `Covered bonds`],
        ['p', `擔保債券（covered bond）由銀行發行，以一個分開識別的資產池（cover pool，通常是住宅按揭或公營機構貸款）作擔保。與一般資產抵押證券不同，資產池留在銀行的資產負債表上，投資者享有雙重追索（dual recourse）：既可以向發行銀行追討，銀行違約時亦對擔保資產池有優先權。資產池是動態的：貸款拖欠或提早還清時，銀行要以合格資產替換，維持超額抵押。擔保債券通常到期一次還本，提早還款不會轉嫁給投資者。因為有雙重保障並受嚴格監管，擔保債券的孳息率通常低於同年期的資產抵押證券。`,
              `A covered bond is issued by a bank and secured by a segregated pool of assets, the cover pool, usually residential mortgages or public-sector loans. Unlike ordinary ABS, the pool stays on the bank's balance sheet, and investors have dual recourse: they can claim against the issuing bank, and if it defaults they have a priority claim on the cover pool. The pool is dynamic: loans that go bad or are prepaid must be replaced with eligible assets to keep the overcollateralisation. Covered bonds usually repay in a bullet, so prepayments are not passed to investors. With this double protection and strict regulation, covered bonds usually yield less than ABS of the same maturity.`],
        ['tbl', {
          head: [[`方面`, `Aspect`], [`擔保債券`, `Covered bond`], [`資產抵押證券`, `Asset-backed security`]],
          rows: [
            [[`資產的位置`, `Where the assets sit`], [`留在發行銀行的資產負債表上`, `On the issuing bank's balance sheet`], [`出售給破產隔離的 SPE`, `Sold to a bankruptcy-remote SPE`]],
            [[`追索權`, `Recourse`], [`雙重追索：發行銀行和擔保資產池`, `Dual: the issuing bank and the cover pool`], [`只能追索資產池`, `The pool only`]],
            [[`資產池`, `Pool`], [`動態，不合格資產要替換`, `Dynamic; ineligible assets are replaced`], [`多數是靜態的`, `Mostly static`]],
            [[`本金償還`, `Principal repayment`], [`通常到期一次還本`, `Usually a bullet`], [`隨資產池的還款和提早還款而來`, `Follows the pool's repayments and prepayments`]]
          ]
        }],
        ['ca', `加拿大自 2012 年起設有以《國家住屋法》為基礎的擔保債券法律框架，由 CMHC 負責監管登記計劃。加拿大擔保債券的資產池只可以包括沒有按揭保險的住宅按揭，有 CMHC 保險的按揭不可放入。主要發行人是幾間大型銀行，多數以歐元、美元等外幣在國際市場發行。`,
               `Since 2012 Canada has had a legislative framework for covered bonds under the National Housing Act, with CMHC overseeing the registered programs. Canadian cover pools may hold only uninsured residential mortgages; CMHC-insured mortgages are not allowed. The main issuers are the big banks, mostly selling in euros, US dollars and other currencies in international markets.`],
        ['key', `信用分層把損失由權益級向上分配，優先級最安全；時間分層把本金按次序分配，處理提早還款風險。擔保債券的資產池留在銀行的資產負債表上，投資者有雙重追索，資產池是動態的並維持超額抵押，所以孳息率通常低於資產抵押證券。`,
                `Credit tranching passes losses up from the equity tranche, leaving the senior safest; time tranching pays principal in sequence to deal with prepayment risk. A covered bond's pool stays on the bank's balance sheet, investors have dual recourse and the dynamic pool stays overcollateralised, so covered bonds usually yield less than ABS.`]
      ]
    }
  ],
  quiz: [
    [`證券化對發起銀行的主要好處是甚麼？`, `What is the main benefit of securitisation for the originating bank?`,
      [[`取消全部信貸風險`, `It removes all credit risk`], [`騰出資本再放貸`, `It frees capital to lend again`], [`免除全部監管要求`, `It ends all regulatory rules`]], 1,
      `貸款移出資產負債表，騰出資本和資金。`, `Loans leave the balance sheet, freeing capital and funding.`],
    [`特殊目的實體為甚麼要與發起人「破產隔離」？`, `Why must the SPE be bankruptcy remote from the originator?`,
      [[`令 SPE 毋須繳稅`, `So the SPE pays no tax`], [`令發起人可以收回資產`, `So the originator can take the assets back`], [`發起人破產時資產池不受影響`, `The pool is safe if the originator fails`]], 2,
      `資產抵押證券的信用因此主要取決於資產池。`, `ABS credit then depends mainly on the pool.`],
    [`負責向借款人收款、處理拖欠的是哪一方？`, `Which party collects from borrowers and handles arrears?`,
      [[`服務機構`, `The servicer`], [`受託人`, `The trustee`], [`承銷商`, `The underwriter`]], 0,
      `服務機構通常就是發起人。`, `The servicer is usually the originator.`],
    [`資產池 500：優先級 400、中間級 75、權益級 25。資產池損失 40，中間級損失多少？`, `A pool of 500 has senior 400, mezzanine 75 and equity 25. The pool loses 40. How much does the mezzanine lose?`,
      [[`40`, `40`], [`0`, `0`], [`15`, `15`]], 2,
      `權益級先吸收 25，餘下 15 由中間級承擔。`, `Equity absorbs 25 first; the remaining 15 hits the mezzanine.`],
    [`信用分層中，哪一級的孳息率最高？`, `In credit tranching, which tranche has the highest yield?`,
      [[`權益級`, `Equity`], [`中間級`, `Mezzanine`], [`優先級`, `Senior`]], 0,
      `權益級最先承擔損失。`, `The equity tranche takes losses first.`],
    [`時間分層主要重新分配哪種風險？`, `What risk does time tranching mainly redistribute?`,
      [[`違約風險`, `Default risk`], [`提早還款風險`, `Prepayment risk`], [`匯率風險`, `Currency risk`]], 1,
      `本金按次序分配，令各分層的預期年期不同。`, `Principal is paid in sequence, giving tranches different expected lives.`],
    [`擔保債券與一般資產抵押證券最主要的分別是甚麼？`, `What is the main difference between covered bonds and ordinary ABS?`,
      [[`資產移出銀行的資產負債表`, `The assets leave the bank's balance sheet`], [`可同時向銀行和資產池追索`, `Recourse to both the bank and the pool`], [`資產池固定不變`, `The asset pool is fixed and static`]], 1,
      `這種雙重追索令擔保債券的孳息率較低。`, `This dual recourse lets covered bonds yield less.`],
    [`加拿大擔保債券的資產池可以包括哪種按揭？`, `Which mortgages can a Canadian covered bond pool hold?`,
      [[`只限有 CMHC 保險的按揭`, `Only CMHC-insured mortgages`], [`只限商業按揭`, `Only commercial mortgages`], [`只限沒有保險的住宅按揭`, `Only uninsured residential mortgages`]], 2,
      `有 CMHC 保險的按揭不可放入擔保資產池。`, `CMHC-insured mortgages are not allowed in cover pools.`]
  ],
  terms: [
    [`證券化`, `Securitisation`, `把貸款或應收款匯集，出售給獨立實體並發行證券。`, `Pooling loans or receivables, selling them to a separate entity and issuing securities.`],
    [`資產抵押證券`, `Asset-backed security (ABS)`, `以一批資產的現金流作支持的證券。`, `A security backed by the cash flows of a pool of assets.`],
    [`發起人`, `Originator`, `發放貸款並把它們證券化的機構。`, `The lender that makes the loans and securitises them.`],
    [`特殊目的實體`, `Special purpose entity (SPE)`, `為持有資產池和發行證券而設立的獨立實體。`, `A separate entity set up to hold the pool and issue securities.`],
    [`真實出售`, `True sale`, `把資產在法律上完全轉讓給 SPE。`, `A full legal transfer of assets to the SPE.`],
    [`破產隔離`, `Bankruptcy remote`, `發起人破產時，其債權人不能追索 SPE 的資產。`, `The originator's creditors cannot reach the SPE's assets if it fails.`],
    [`服務機構`, `Servicer`, `向借款人收款、處理拖欠的機構。`, `The party collecting payments and handling arrears.`],
    [`分層`, `Tranche`, `同一證券化交易中償還次序或年期不同的一級證券。`, `One class of securities in a deal, differing in ranking or timing.`],
    [`信用分層`, `Credit tranching`, `按償還次序把損失由下而上分配給各分層。`, `Allocating losses bottom-up across tranches by ranking.`],
    [`時間分層`, `Time tranching`, `按次序分配本金，令各分層的預期年期不同。`, `Paying principal in sequence so tranches have different lives.`],
    [`分配次序`, `Waterfall`, `證券化文件規定的現金分配先後次序。`, `The order in which a deal pays out its cash.`],
    [`擔保債券`, `Covered bond`, `以留在銀行資產負債表上的資產池作擔保、有雙重追索的銀行債券。`, `A bank bond secured by an on-balance-sheet pool, with dual recourse.`],
    [`雙重追索`, `Dual recourse`, `可同時向發行人和擔保資產池追索。`, `A claim on both the issuer and the cover pool.`],
    [`風險保留`, `Risk retention`, `要求發起人保留部分證券化風險的規定。`, `A rule requiring originators to keep part of the securitised risk.`]
  ]
});
