/* CFA Level I · Fixed Income · LM19 — Mortgage-Backed Security (MBS) Instrument and Market Features (original content) */
IF.addModule({
  id: 'fi19',
  intro: [
    `按揭抵押證券是規模最大的證券化市場。它的獨特風險來自借款人可以提早還款：利率下跌時還款加快，利率上升時還款減慢。本單元介紹被證券化的住宅按揭有哪些特點，說明按揭轉手證券和提早還款風險，再介紹以分層重新分配提早還款風險的擔保按揭責任證券（CMO），以及商業按揭抵押證券（CMBS）的特點和風險。`,
    `Mortgage-backed securities are the largest securitisation market. Their distinctive risk comes from borrowers' right to prepay: repayments speed up when rates fall and slow down when rates rise. This module covers the features of the residential mortgages that get securitised, explains mortgage pass-throughs and prepayment risk, then introduces collateralised mortgage obligations (CMOs), which redistribute prepayment risk across tranches, and the features and risks of commercial mortgage-backed securities (CMBS).`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`住宅按揭的特點`, `Features of residential mortgages`],
      blocks: [
        ['ul', [`<b>年期</b>：美國的住宅按揭多數是 15 或 30 年；加拿大一般以 25 年攤還，但利率只鎖定一個較短的「年期」（term，最常見是五年），到期後要續期。`,
                `<b>利率</b>：定息、浮息（可調利率按揭，ARM）、混合式（首幾年定息，之後浮動），以及可轉換按揭。`,
                `<b>攤還方式</b>：完全攤還最常見；亦有部分攤還（到期有尾數）和只付利息的按揭。`,
                `<b>提早還款</b>：借款人可否提早還款、要否付罰款，直接決定提早還款風險的大小。`,
                `<b>止贖權</b>：有追索權（recourse）的按揭，貸款人在出售物業後仍可向借款人追討不足之數；無追索權（non-recourse）的按揭則只能收回物業。無追索權令借款人在樓價跌至低於貸款時更可能放棄物業。`],
               [`<b>Maturity</b>: US residential mortgages are mostly 15 or 30 years; Canadian ones usually amortise over 25 years but fix the rate only for a shorter term, most often five years, after which they are renewed.`,
                `<b>Rate</b>: fixed, adjustable (ARM), hybrid (fixed for the first years, then adjustable) and convertible.`,
                `<b>Amortisation</b>: fully amortising is most common; there are also partially amortising (balloon) and interest-only mortgages.`,
                `<b>Prepayment</b>: whether borrowers can prepay and whether they pay a penalty directly sets the size of prepayment risk.`,
                `<b>Foreclosure rights</b>: with a recourse loan, the lender can pursue the borrower for any shortfall after selling the property; with a non-recourse loan, it can only take the property. Non-recourse makes borrowers more likely to walk away when the home is worth less than the loan.`]],
        ['p', `衡量按揭信貸質素最常用的兩個指標，是貸款價值比（loan-to-value ratio，LTV）和債務收入比（debt-to-income ratio）：LTV 越低，借款人的權益緩衝越厚；債務收入比越低，還款能力越強。信用良好的借款人稱為優質（prime），信用較差的稱為次級（subprime）。由政府機構或政府支持企業擔保的稱為機構（agency）按揭抵押證券，其餘的稱為非機構或私人（non-agency）按揭抵押證券，後者需要信用增強。`,
              `The two most common measures of mortgage credit quality are the loan-to-value ratio (LTV) and the debt-to-income ratio: a lower LTV means a thicker equity cushion, a lower debt-to-income ratio a stronger ability to pay. Borrowers with good credit are prime, weaker ones subprime. MBS guaranteed by a government agency or government-sponsored enterprise are agency MBS; the rest are non-agency (private-label) MBS, which need credit enhancement.`],
        ['tbl', {
          head: [[`方面`, `Aspect`], [`美國（典型）`, `United States (typical)`], [`加拿大（典型）`, `Canada (typical)`]],
          rows: [
            [[`利率鎖定期`, `Rate locked for`], [`整個 30 年`, `The full 30 years`], [`通常五年，之後續期`, `Usually five years, then renewed`]],
            [[`提早還款`, `Prepayment`], [`多數可以隨時提早還款而沒有罰款`, `Mostly any time, penalty-free`], [`每年有限額，超過要付罰款（例如三個月利息或利率差額）`, `Limited each year; beyond that, a penalty such as three months' interest or an interest rate differential`]],
            [[`追索權`, `Recourse`], [`部分州實際上屬無追索權`, `Effectively non-recourse in some states`], [`一般有追索權`, `Generally recourse`]],
            [[`按揭保險`, `Mortgage insurance`], [`政府支持企業擔保等多種安排`, `GSE guarantees and other arrangements`], [`首期少於 20% 的按揭須購買按揭保險`, `Required when the down payment is under 20%`]]
          ]
        }],
        ['ca', `加拿大的 NHA 按揭抵押證券以有保險的住宅按揭作支持，由 CMHC 保證按時付款，信用質素接近聯邦政府。由於加拿大按揭的提早還款受限額和罰款限制，加上利率鎖定期較短，NHA 按揭抵押證券的提早還款風險比美國的機構按揭抵押證券低得多，現金流較可預測。`,
               `Canadian NHA MBS are backed by insured residential mortgages, with timely payment guaranteed by CMHC, giving near-federal credit quality. Because Canadian prepayments are limited by caps and penalties and rate terms are shorter, NHA MBS carry far less prepayment risk than US agency MBS, so their cash flows are more predictable.`],
        ['key', `住宅按揭的主要特點包括年期、利率類型、攤還方式、提早還款的權利和罰款，以及止贖時的追索權。LTV 和債務收入比是主要的信貸指標。加拿大按揭有提早還款罰款，利率鎖定期較短，提早還款風險遠低於美國。`,
                `Key features of residential mortgages are maturity, rate type, amortisation, prepayment rights and penalties, and recourse on foreclosure. LTV and debt-to-income are the main credit measures. Canadian mortgages have prepayment penalties and shorter rate terms, so far less prepayment risk than US ones.`]
      ]
    },
    {
      id: 'l2',
      title: [`按揭轉手證券和提早還款風險`, `Pass-throughs and prepayment risk`],
      blocks: [
        ['p', `按揭轉手證券（mortgage pass-through security）把一個按揭池的全部現金流按比例轉給投資者：利息、按時間表償還的本金和提早還款。轉手利率（pass-through rate）低於按揭利率，因為要扣除服務費和擔保費。資產池的特點以加權平均票面利率（weighted average coupon，WAC）和加權平均剩餘期限（weighted average maturity，WAM）概括。`,
              `A mortgage pass-through security passes all of a mortgage pool's cash flows to investors pro rata: interest, scheduled principal and prepayments. The pass-through rate is below the mortgage rate because servicing and guarantee fees are deducted. The pool is summarised by its weighted average coupon (WAC) and weighted average maturity (WAM).`],
        ['h3', `量度提早還款`, `Measuring prepayments`],
        ['ul', [`<b>單月提早還款率</b>（single monthly mortality，SMM）：某月提早還款的金額，佔該月初餘額扣除預定本金後的比例。`,
                `<b>有條件提早還款率</b>（conditional prepayment rate，CPR）：SMM 的年化版本。`,
                `<b>PSA 基準</b>：100 PSA 假設 CPR 由 0 開始每月增加 0.2%，至第 30 個月達到 6%，之後維持 6%；200 PSA 即兩倍速度，50 PSA 即一半。`],
               [`<b>Single monthly mortality (SMM)</b>: a month's prepayments as a share of the balance at the start of the month less scheduled principal.`,
                `<b>Conditional prepayment rate (CPR)</b>: the annualised version of SMM.`,
                `<b>PSA benchmark</b>: 100 PSA assumes CPR starts at 0 and rises 0.2% a month to 6% at month 30, then stays at 6%; 200 PSA is twice as fast, 50 PSA half as fast.`]],
        ['f', [`CPR = 1 − (1 − SMM)<sup>12</sup>；SMM = 1 − (1 − CPR)<sup>1/12</sup>；當月提早還款 = SMM × (月初餘額 − 預定本金)`, `CPR = 1 − (1 − SMM)<sup>12</sup>; SMM = 1 − (1 − CPR)<sup>1/12</sup>; prepayment = SMM × (opening balance − scheduled principal)`], `提早還款的量度`, `Prepayment measures`],
        ['ex', `例子：由 CPR 計算當月的提早還款`, `Example: one month's prepayment from the CPR`,
              `資產池月初餘額扣除當月預定本金後是 1 億元，CPR 6%。SMM = 1 − 0.94<sup>1/12</sup> = 0.5143%，當月提早還款約 1 億 × 0.5143% = 514,300 元。`,
              `A pool's opening balance less this month's scheduled principal is $100 million and the CPR is 6%. SMM = 1 − 0.94<sup>1/12</sup> = 0.5143%, so this month's prepayment is about $100 million × 0.5143% = $514,300.`],
        ['h3', `收縮風險和延長風險`, `Contraction and extension risk`],
        ['p', `提早還款風險有兩面。<b>收縮風險</b>（contraction risk）：利率下跌時，借款人轉按，提早還款加快，投資者在利率低的時候收回本金，只能以較低利率再投資；同時價格升幅受限，形成負凸性。<b>延長風險</b>（extension risk）：利率上升時，借款人不願轉按，提早還款減慢，證券的年期在投資者最想收回資金再投資時反而延長，價格跌幅亦較大。量度年期常用加權平均年期（weighted average life，WAL）：每筆本金按收回時間加權的平均年期。`,
              `Prepayment risk has two sides. <b>Contraction risk</b>: when rates fall, borrowers refinance and prepayments speed up, so investors get principal back when rates are low and must reinvest at lower yields; meanwhile price gains are capped, giving negative convexity. <b>Extension risk</b>: when rates rise, borrowers stop refinancing and prepayments slow, so the security's life lengthens just when investors would most like cash to reinvest, and prices fall further. Life is usually measured by the weighted average life (WAL): the average time to receive each unit of principal.`],
        ['ex', `例子：提早還款速度與平均年期`, `Example: prepayment speed and average life`,
              `一個按揭池利率 6%，以 25 年攤還。沒有提早還款時，WAL 是 15.55 年；CPR 4% 時縮短至 10.99 年，CPR 8% 時 8.12 年，CPR 15% 時只有 5.24 年。同一證券的年期可以由五年多到十五年多，視乎利率走勢和借款人的行為。`,
              `A mortgage pool at 6% amortises over 25 years. With no prepayments its WAL is 15.55 years; at a 4% CPR it shortens to 10.99 years, at 8% to 8.12 years and at 15% to just 5.24 years. The same security may last anywhere from just over five to over fifteen years, depending on rates and borrower behaviour.`],
        ['w', 'prepay', {}],
        ['key', `按揭轉手證券把按揭池的利息、本金和提早還款按比例轉給投資者，轉手利率扣除了服務費和擔保費。提早還款以 SMM、CPR 和 PSA 量度：CPR = 1 − (1 − SMM)<sup>12</sup>。利率下跌帶來收縮風險，利率上升帶來延長風險。`,
                `A pass-through passes the pool's interest, principal and prepayments to investors pro rata, net of servicing and guarantee fees. Prepayments are measured by SMM, CPR and PSA: CPR = 1 − (1 − SMM)<sup>12</sup>. Falling rates bring contraction risk, rising rates extension risk.`]
      ]
    },
    {
      id: 'l3',
      title: [`擔保按揭責任證券和商業按揭抵押證券`, `CMOs and commercial MBS`],
      blocks: [
        ['h3', `擔保按揭責任證券（CMO）`, `Collateralised mortgage obligations (CMOs)`],
        ['p', `CMO 把轉手證券的現金流重新分配給不同分層，令不同投資者可以選擇自己較能承受的提早還款風險。CMO 不能消除提早還款風險，只是重新分配。最基本的是<b>順序償還分層</b>（sequential-pay tranches）：所有本金（包括提早還款）先全數償還第一級，第一級還清後才償還第二級，如此類推；利息則按各級的未償還本金支付。`,
              `A CMO redistributes a pass-through's cash flows across tranches so that different investors can pick the prepayment risk they can best bear. A CMO cannot eliminate prepayment risk, only reallocate it. The simplest form is <b>sequential-pay tranches</b>: all principal, prepayments included, goes to the first tranche until it is repaid, then to the second, and so on, while interest is paid on each tranche's outstanding principal.`],
        ['ex', `例子：順序償還的三級 CMO`, `Example: a three-tranche sequential CMO`,
              `把上面 3 億元、6% 的按揭池分為 A 級 1.2 億、B 級 1 億和 C 級 8,000 萬元。不同提早還款速度下的加權平均年期如下表。A 級的年期一直很短，適合短線投資者，而且延長風險較低；C 級要等 A、B 兩級還清才開始收回本金，年期最長，但在提早還款加快時仍有一段受保障的時間，收縮風險較低。`,
              `Split the $300 million, 6% pool above into tranche A of $120 million, B of $100 million and C of $80 million. The table shows each tranche's weighted average life at different prepayment speeds. Tranche A's life is always short, suiting short-horizon investors and limiting extension risk; tranche C starts receiving principal only after A and B are repaid, so it has the longest life but keeps some protection when prepayments speed up, limiting its contraction risk.`],
        ['tbl', {
          head: [[`CPR`, `CPR`], [`整個按揭池`, `Whole pool`], [`A 級`, `Tranche A`], [`B 級`, `Tranche B`], [`C 級`, `Tranche C`]],
          rows: [
            ['4%', '10.99', '3.80', '11.97', '20.57'],
            ['8%', '8.12', '2.31', '7.99', '17.00'],
            ['15%', '5.24', '1.33', '4.73', '11.73']
          ]
        }],
        ['p', `更複雜的結構包括<b>計劃攤還類別</b>（planned amortisation class，PAC）分層：只要提早還款速度留在預定範圍（collar）之內，PAC 就按固定時間表收回本金；偏離時間表的部分由<b>支持分層</b>（support 或 companion tranche）吸收，所以支持分層的年期和價格波動最大。此外還有浮息和反向浮息分層，以及把利息和本金分開出售的只收利息（IO）和只收本金（PO）證券。`,
              `More complex structures include <b>planned amortisation class (PAC)</b> tranches: as long as prepayments stay within a set range (the collar), the PAC receives principal on a fixed schedule, and deviations are absorbed by <b>support (companion) tranches</b>, whose lives and prices are therefore the most volatile. There are also floating and inverse floating tranches, and interest-only (IO) and principal-only (PO) strips that sell interest and principal separately.`],
        ['h3', `商業按揭抵押證券（CMBS）`, `Commercial mortgage-backed securities (CMBS)`],
        ['p', `CMBS 以辦公樓、商場、多戶住宅、工業和酒店等商業物業的按揭作支持。商業按揭多數無追索權，只能靠物業本身的收入和價值還款，所以信貸分析着重物業：償債覆蓋率（淨營運收入 ÷ 償債支出）和貸款價值比。例如淨營運收入 250 萬元、每年償債支出 200 萬元的貸款，償債覆蓋率 1.25 倍；LTV 65% 表示物業價值要下跌超過 35%，貸款才會資不抵債。`,
              `CMBS are backed by mortgages on commercial property such as offices, malls, multifamily buildings, industrial sites and hotels. Commercial mortgages are mostly non-recourse and can be repaid only from the property's income and value, so credit analysis focuses on the property: the debt service coverage ratio (net operating income ÷ debt service) and the LTV. A loan with $2.5 million of net operating income and $2.0 million of annual debt service, for example, has a DSCR of 1.25 times; an LTV of 65% means the property must lose more than 35% of its value before the loan is underwater.`],
        ['ul', [`<b>貸款層面的贖回保障</b>：提早還款禁止期（lockout）、以政府債券替代抵押品的抵銷安排（defeasance）、提早還款罰款點數，以及補償投資者利息損失的收益維持費（yield maintenance charge）。`,
                `<b>結構層面的保障</b>：順序償還的分層，令優先級較遲才受提早還款影響。`,
                `<b>尾數風險</b>（balloon risk）：商業按揭多數到期時有一大筆尾數，要靠再融資償還；如果物業價值下跌或信貸收緊，借款人未能再融資，貸款會被延長，這是延長風險的一種。`],
               [`<b>Loan-level call protection</b>: prepayment lockouts, defeasance (replacing the collateral with government bonds), prepayment penalty points and yield maintenance charges that compensate investors for lost interest.`,
                `<b>Structural protection</b>: sequential tranches, so senior classes feel prepayments later.`,
                `<b>Balloon risk</b>: most commercial mortgages end with a large balloon payment repaid by refinancing; if property values fall or credit tightens and the borrower cannot refinance, the loan is extended, a form of extension risk.`]],
        ['key', `CMO 以分層重新分配提早還款風險：順序償還令各級年期不同，PAC 按時間表收回本金，支持分層吸收偏差。CMBS 以無追索權的商業按揭作支持，信貸分析看償債覆蓋率和 LTV；它有貸款和結構層面的贖回保障，但面對到期再融資的尾數風險。`,
                `CMOs reallocate prepayment risk across tranches: sequential pay gives tranches different lives, PACs receive principal on a schedule and support tranches absorb the deviations. CMBS are backed by non-recourse commercial mortgages and analysed on DSCR and LTV; they have loan-level and structural call protection but face balloon risk at maturity.`]
      ]
    }
  ],
  quiz: [
    [`美國和加拿大的住宅按揭，在提早還款方面主要有甚麼分別？`, `How do US and Canadian mortgages mainly differ on prepayment?`,
      [[`美國按揭完全不可提早還款`, `US mortgages cannot be prepaid at all`], [`加拿大有提早還款罰款，風險較低`, `Canadian prepayment penalties lower the risk`], [`兩國的安排完全相同`, `The two countries work exactly alike`]], 1,
      `美國按揭多數可以隨時提早還款而沒有罰款。`, `Most US mortgages can be prepaid any time without penalty.`],
    [`CPR 是 12%。SMM 約是多少？`, `The CPR is 12%. What is the SMM, approximately?`,
      [[`1.00%`, `1.00%`], [`12.00%`, `12.00%`], [`1.06%`, `1.06%`]], 2,
      `1 − 0.88<sup>1/12</sup> = 1.06%。`, `1 − 0.88<sup>1/12</sup> = 1.06%.`],
    [`按揭轉手證券的轉手利率為甚麼低於按揭利率？`, `Why is a pass-through rate below the mortgage rate?`,
      [[`要扣除服務費和擔保費`, `Servicing and guarantee fees are deducted`], [`投資者要先繳稅`, `Investors must pay tax first`], [`按揭利率已包括本金`, `Mortgage rates include principal`]], 0,
      `服務機構和擔保機構從利息中收取費用。`, `The servicer and guarantor take fees out of the interest.`],
    [`利率大幅下跌時，按揭抵押證券的投資者主要面對哪種風險？`, `When rates fall sharply, which risk do MBS investors mainly face?`,
      [[`延長風險`, `Extension risk`], [`收縮風險`, `Contraction risk`], [`匯率風險`, `Currency risk`]], 1,
      `提早還款加快，投資者要以較低利率再投資。`, `Prepayments speed up and investors must reinvest at lower rates.`],
    [`利率上升時的延長風險是指甚麼？`, `What is extension risk when rates rise?`,
      [[`提早還款加快，現金提早回流`, `Prepayments speed up and cash returns early`], [`提早還款減慢，平均年期變長`, `Prepayments slow and average life lengthens`], [`借款人大量違約，損失增加`, `Borrowers default in large numbers`]], 1,
      `年期在投資者最想收回資金時反而延長。`, `The life lengthens just when investors want cash back.`],
    [`在順序償還的 CMO 中，哪一級最先收到本金？`, `In a sequential-pay CMO, which tranche receives principal first?`,
      [[`第一級（A 級）`, `Tranche A, the first in line`], [`最後一級`, `The last tranche in line`], [`各級按比例同時收到`, `All tranches pro rata at once`]], 0,
      `A 級還清後，本金才轉到下一級。`, `Only after A is repaid does principal move to the next tranche.`],
    [`在有計劃攤還類別（PAC）的 CMO 中，偏離時間表的提早還款由哪一級吸收？`, `In a CMO with a PAC tranche, which tranche absorbs prepayments that stray from the schedule?`,
      [[`權益級`, `The equity tranche`], [`優先級`, `The senior tranche`], [`支持分層`, `The support tranche`]], 2,
      `所以支持分層的年期和價格波動最大。`, `That is why support tranches are the most volatile.`],
    [`一筆商業按揭的淨營運收入 300 萬元，每年償債支出 240 萬元。償債覆蓋率是多少？`, `A commercial mortgage has $3.0 million of net operating income and $2.4 million of annual debt service. What is the DSCR?`,
      [[`1.25 倍`, `1.25 times`], [`0.80 倍`, `0.80 times`], [`5.40 倍`, `5.40 times`]], 0,
      `300 ÷ 240 = 1.25 倍。`, `3.0 ÷ 2.4 = 1.25 times.`]
  ],
  terms: [
    [`按揭抵押證券`, `Mortgage-backed security (MBS)`, `以按揭貸款的現金流作支持的證券。`, `A security backed by the cash flows of mortgage loans.`],
    [`貸款價值比`, `Loan-to-value ratio (LTV)`, `貸款金額除以物業價值。`, `The loan amount divided by the property's value.`],
    [`無追索權貸款`, `Non-recourse loan`, `貸款人只能收回抵押物業、不能追討不足之數的貸款。`, `A loan where the lender can take only the property, not pursue any shortfall.`],
    [`機構按揭抵押證券`, `Agency MBS`, `由政府機構或政府支持企業擔保的按揭抵押證券。`, `MBS guaranteed by a government agency or government-sponsored enterprise.`],
    [`按揭轉手證券`, `Mortgage pass-through security`, `把按揭池的現金流按比例轉給投資者的證券。`, `A security passing a mortgage pool's cash flows to investors pro rata.`],
    [`單月提早還款率`, `Single monthly mortality (SMM)`, `某月提早還款佔月初餘額扣除預定本金的比例。`, `A month's prepayments as a share of the balance less scheduled principal.`],
    [`有條件提早還款率`, `Conditional prepayment rate (CPR)`, `年化的提早還款率：1 − (1 − SMM)<sup>12</sup>。`, `The annualised prepayment rate: 1 − (1 − SMM)<sup>12</sup>.`],
    [`PSA 基準`, `PSA benchmark`, `以 CPR 每月遞增至 6% 為 100 PSA 的提早還款基準。`, `A benchmark where CPR ramps up to 6%, defined as 100 PSA.`],
    [`收縮風險`, `Contraction risk`, `利率下跌、提早還款加快的風險。`, `The risk that falling rates speed up prepayments.`],
    [`延長風險`, `Extension risk`, `利率上升、提早還款減慢、年期延長的風險。`, `The risk that rising rates slow prepayments and lengthen life.`],
    [`加權平均年期`, `Weighted average life (WAL)`, `按收回時間加權的本金平均年期。`, `The average time to receive principal, weighted by amount.`],
    [`擔保按揭責任證券`, `Collateralised mortgage obligation (CMO)`, `把轉手證券的現金流重新分配給不同分層的結構。`, `A structure reallocating pass-through cash flows across tranches.`],
    [`計劃攤還類別`, `Planned amortisation class (PAC)`, `在預定提早還款範圍內按時間表收回本金的分層。`, `A tranche repaid on a schedule within a prepayment range.`],
    [`支持分層`, `Support tranche`, `吸收偏離 PAC 時間表的提早還款的分層。`, `The tranche absorbing prepayments off the PAC schedule.`],
    [`商業按揭抵押證券`, `Commercial mortgage-backed security (CMBS)`, `以商業物業按揭作支持的證券。`, `A security backed by commercial property mortgages.`],
    [`抵銷安排`, `Defeasance`, `以政府債券替代抵押品，令貸款提早解除的安排。`, `Replacing collateral with government bonds to release the loan early.`],
    [`尾數風險`, `Balloon risk`, `到期時未能再融資償還尾數而令貸款延長的風險。`, `The risk that a balloon cannot be refinanced and the loan is extended.`]
  ]
});
