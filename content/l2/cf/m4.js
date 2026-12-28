/* CFA Level II · Corporate Finance · LM4 — Corporate Restructuring (original content) */
IF.addModule({
  id: 'l2cf4',
  intro: [
    `收購、分拆、削減成本、重整債務，都會改變公司的形狀。本單元說明公司為何重組、怎樣作初步評估，以及怎樣計算重組對每股盈利、槓桿和資本成本的影響，從而判斷一項交易是否創造價值。`,
    `Acquisitions, spin-offs, cost cuts and debt workouts all change a company's shape. This module explains why companies restructure, how to make a first assessment, and how to work out the effect on EPS, leverage and the cost of capital, so you can judge whether a deal creates value.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`類型、動機和初步評估`, `Types, motives and a first look`],
      blocks: [
        ['tbl', { head: [[`類別`, `Group`], [`形式`, `Forms`], [`常見動機`, `Common motives`]], rows: [
          [[`投資`, `Investment`], [`股權投資、合營、收購`, `Equity stake, joint venture, acquisition`], [`協同效益、增長、能力或資源、廉價目標`, `Synergies, growth, skills or resources, undervalued target`]],
          [[`撤資`, `Divestment`], [`出售、分拆`, `Sale, spin-off`], [`專注核心、估值、流動性需要、監管要求`, `Focus, valuation, liquidity, regulation`]],
          [[`重組`, `Restructuring`], [`成本重組、資產負債表重組、破產重整`, `Cost, balance sheet, reorganisation`], [`回報低於資本成本、財務困境、機會`, `Returns below the cost of capital, distress, opportunity`]]] }],
        ['p', `三種投資的分別在於控制權和資金。<b>股權投資</b>（通常少於 50%）用錢較少，可以先建立關係；<b>合營</b>由雙方出資設立新公司，分擔風險；<b>收購</b>取得控制權，投入最多，亦要整合。`, `The three investments differ in control and capital. An <b>equity stake</b>, usually under 50%, costs less and builds a relationship; a <b>joint venture</b> is a new company funded by both sides to share risk; an <b>acquisition</b> brings control, needs the most capital and must be integrated.`],
        ['p', `<b>出售</b>換來現金，買家得到業務；<b>分拆</b>（spin-off）把附屬公司的股份按比例派給現有股東，成為獨立上市公司，母公司一般不收現金。`, `A <b>sale</b> brings cash and hands the business to a buyer. A <b>spin-off</b> gives the subsidiary's shares pro rata to existing owners as a separate listed company, usually with no cash to the parent.`],
        ['h3', `初步評估的四個問題`, `Four questions for a first look`],
        ['ol', [`發生了甚麼？交易的形式、對價和融資。`, `為甚麼？策略理據是否合理？`, `是否重大？規模（例如交易金額超過收購方企業價值約 10%）和性質（是否改變策略方向）。`, `何時完成？監管批准、股東投票和整合時間。`], [`What is happening? The form, price and funding.`, `Why? Is the strategic case sound?`, `Is it material? By size (say above about 10% of the buyer's enterprise value) and by fit (does it change strategy?).`, `When? Regulatory approval, shareholder votes and integration time.`]],
        ['key', `先問甚麼、為何、是否重大和何時，才值得建立模型。分拆不收現金，出售收現金。`, `Ask what, why, how material and when before building a model. A sale brings cash; a spin-off doesn't.`]
      ]
    },
    {
      id: 'l2',
      title: [`估值和溢價`, `Valuation and premiums`],
      blocks: [
        ['tbl', { head: [[`方法`, `Method`], [`優點`, `Strength`], [`限制`, `Limit`]], rows: [
          [[`可比公司分析`, `Comparable companies`], [`數據容易取得`, `Data are easy to find`], [`不包括控制權溢價；要另加`, `Excludes a control premium, which must be added`]],
          [[`可比交易分析`, `Comparable transactions`], [`已包括控制權溢價，反映實際成交`, `Already includes a control premium and reflects real deals`], [`交易可能很少或過時`, `Deals may be few or dated`]],
          [[`溢價分析`, `Premium paid analysis`], [`直接比較收購溢價`, `Compares takeover premiums directly`], [`要知道未受影響的股價`, `Needs an unaffected share price`]],
          [[`現金流折現`, `Discounted cash flow`], [`可以加入協同效益`, `Can include synergies`], [`對假設敏感`, `Sensitive to assumptions`]]] }],
        ['f', [`收購溢價 =（每股收購價 − 未受影響股價）÷ 未受影響股價`, `Takeover premium = (deal price per share − unaffected price) ÷ unaffected price`], `「未受影響」指消息或傳聞流出之前的股價`, `"Unaffected" means before news or rumours of the deal`],
        ['ex', `例子：收購方創造了價值嗎？`, `Example: did the buyer create value?`, `目標公司的未受影響股價 25 元，股數 6,000 萬，即市值 15 億元。收購價 32.5 元，溢價 30%，即 4.5 億元。管理層估計協同效益每年稅前 8,000 萬元，稅率 25%，永續，折現率 10%：現值 = 6,000 萬 ÷ 10% = 6 億元，減整合成本 1 億元，淨值 5 億元。5 億高於 4.5 億，收購方股東只得益 5,000 萬元；大部分好處歸目標公司股東。`, `The target's unaffected price is $25 on 60 million shares, or $1.5 billion. The offer of $32.50 is a 30% premium, or $450 million. Management expects pre-tax synergies of $80 million a year forever; with 25% tax and a 10% rate their value is $60 million ÷ 10% = $600 million, less $100 million of integration costs, or $500 million. That exceeds $450 million, but the buyer's owners gain only $50 million; most of the benefit goes to the seller's.`],
        ['p', `<b>分類加總估值</b>（sum-of-the-parts）在分拆和出售時最有用：逐個業務用合適的倍數估值，減去淨債務和總部成本，再與現時市值比較，看有沒有集團折讓。`, `<b>Sum-of-the-parts valuation</b> is most useful for spin-offs and sales: value each business on its own multiple, subtract net debt and head office costs, and compare with today's market value to see whether there is a conglomerate discount.`],
        ['ex', `例子：分類加總`, `Example: sum of the parts`, `集團有軟件業務（EBITDA 100，同業 16 倍）和分銷業務（EBITDA 150，同業 7 倍），淨債務 500，總部成本資本化 150。價值 = 1,600 + 1,050 − 500 − 150 = 2,000。現時市值 1,700，折讓 15%。`, `A group has a software arm (EBITDA 100, peers at 16 times) and a distribution arm (EBITDA 150, peers at 7), with net debt of 500 and capitalised head office costs of 150. Its value is 1,600 + 1,050 − 500 − 150 = 2,000, against a market value of 1,700: a 15% discount.`],
        ['key', `可比公司不含控制權溢價，可比交易已包含。收購是否創造價值，看協同效益現值減整合成本是否高於溢價。`, `Comparable companies exclude a control premium; comparable transactions include it. A deal creates value for the buyer only if synergies net of integration costs exceed the premium.`]
      ]
    },
    {
      id: 'l3',
      title: [`備考財務影響`, `Pro forma effects`],
      blocks: [
        ['p', `備考分析把兩間公司的數字合併，加上融資和協同效益，看 EPS、槓桿和 WACC 怎樣改變。`, `Pro forma analysis combines both companies' figures, adds financing and synergies, and shows how EPS, leverage and WACC change.`],
        ['ex', `例子：EPS 和槓桿`, `Example: EPS and leverage`, `收購方：淨利潤 400，股數 200，EPS 2.00，股價 40，EBITDA 750，淨債務 900。目標：淨利潤 100，EBITDA 200，淨債務 200。股權收購價 1,600，一半以 6% 債務、一半以新股支付，稅率 25%，稅後協同效益 30（稅前 40）。新股 = 800 ÷ 40 = 20；稅後利息 = 800 × 6% × 0.75 = 36。備考 EPS = (400 + 100 − 36 + 30) ÷ 220 = 2.25，增厚 12%。淨債務 ÷ EBITDA 由 1.2 倍升至 (900 + 200 + 800) ÷ (750 + 200 + 40) = 1.9 倍。`, `The buyer has net income of 400, 200 shares, EPS of 2.00, a price of 40, EBITDA of 750 and net debt of 900. The target has net income of 100, EBITDA of 200 and net debt of 200. The equity price of 1,600 is half 6% debt, half new shares; tax is 25% and after-tax synergies 30 (40 before tax). New shares are 800 ÷ 40 = 20 and after-tax interest 800 × 6% × 0.75 = 36. Pro forma EPS = (400 + 100 − 36 + 30) ÷ 220 = 2.25, a 12% accretion. Net debt ÷ EBITDA rises from 1.2 to (900 + 200 + 800) ÷ (750 + 200 + 40) = 1.9.`],
        ['w', 'accretion', {}],
        ['p', `<b>為何 EPS 增厚不等於創造價值？</b>全股份收購中，收購方市盈率高於目標公司，EPS 就會自動增厚，即使沒有任何協同效益（稱為 bootstrap 效應）。用便宜的債務支付，亦幾乎必定令 EPS 增厚，但股東的風險同時上升。`, `<b>Why isn't accretion the same as value creation?</b> In an all-share deal, EPS rises automatically if the buyer's P/E exceeds the target's, even with no synergies (the "bootstrap" effect). Paying with cheap debt almost always lifts EPS too, but raises owners' risk.`],
        ['h3', `對 WACC 的影響`, `Effect on WACC`],
        ['p', `三個部分會改變：資本結構權重、債務成本（槓桿上升，評級可能下調），以及股本成本（財務槓桿和業務組合改變貝他）。以債務收購穩定的業務，WACC 可能下降；但槓桿過高，債務和股本成本同時上升，WACC 反而上升。`, `Three things change: the capital structure weights, the cost of debt (more leverage may mean a downgrade), and the cost of equity (leverage and business mix alter beta). Using debt to buy a stable business may lower WACC, but with too much leverage both costs climb and WACC rises.`],
        ['h3', `成本和資產負債表重組`, `Cost and balance sheet restructurings`],
        ['ul', [`<b>成本重組</b>：外判、離岸、裁員。留意一次性成本（遣散費）何時支出、節省何時出現，以及對質素和收入的影響。`, `<b>售後租回</b>：即時得到現金，保留使用權，但增加租賃負債和將來固定支出。`, `<b>股息再融資</b>：借貸派發特別股息，提高槓桿。`, `<b>債務重整</b>：延長年期、減息或債轉股；法庭監督的重組讓公司在受保護下繼續營運。`], [`<b>Cost restructuring</b>: outsourcing, offshoring, layoffs. Watch when one-off costs such as severance fall, when savings arrive, and the effect on quality and revenue.`, `<b>Sale and leaseback</b>: cash now with continued use, but a lease liability and fixed future payments.`, `<b>Dividend recapitalisation</b>: borrow to pay a special dividend, raising leverage.`, `<b>Debt restructuring</b>: longer terms, lower interest or a swap into equity; court-supervised reorganisation lets the company keep trading under protection.`]],
        ['key', `備考 EPS =（兩者利潤 − 稅後融資成本 + 稅後協同效益）÷（舊股 + 新股）。增厚不等於創造價值；同時檢查槓桿和 WACC。`, `Pro forma EPS = (both profits − after-tax financing cost + after-tax synergies) ÷ (old + new shares). Accretion isn't value creation; check leverage and WACC too.`]
      ]
    }
  ],
  quiz: [
    [`母公司把附屬公司的股份按比例派給現有股東，沒有收取現金。這是甚麼？`, `A parent hands a subsidiary's shares pro rata to its own shareholders for no cash. This is a:`, [[`出售`, `Sale`], [`分拆`, `Spin-off`], [`售後租回`, `Sale and leaseback`]], 1, `股東直接持有兩間公司。`, `Shareholders then own both companies directly.`],
    [`未受影響股價 40 元，收購價 50 元。收購溢價是多少？`, `The unaffected price is $40 and the offer $50. The takeover premium is:`, [[`20%`, `20%`], [`10%`, `10%`], [`25%`, `25%`]], 2, `10 ÷ 40 = 25%。`, `10 ÷ 40 = 25%.`],
    [`哪種方法的結果已包含控制權溢價？`, `Which method's result already includes a control premium?`, [[`可比交易分析`, `Comparable transactions`], [`可比公司分析`, `Comparable companies`], [`股息折現模型`, `Dividend discount model`]], 0, `數據來自實際收購成交價。`, `Its data come from actual takeover prices.`],
    [`協同效益現值 300，整合成本 60，收購溢價 260。收購方股東的得失是多少？`, `Synergies are worth 300, integration costs 60 and the premium is 260. The buyer's shareholders gain or lose:`, [[`得益 40`, `A gain of 40`], [`損失 20`, `A loss of 20`], [`得益 240`, `A gain of 240`]], 1, `300 − 60 − 260 = −20。`, `300 − 60 − 260 = −20.`],
    [`收購方淨利潤 200、股數 100；目標淨利潤 50。以新股 30 支付，沒有協同效益。備考 EPS 是多少？`, `The buyer has net income of 200 and 100 shares; the target earns 50. Paying with 30 new shares and no synergies, pro forma EPS is:`, [[`1.92`, `1.92`], [`2.00`, `2.00`], [`2.50`, `2.50`]], 0, `250 ÷ 130 = 1.92，較 2.00 攤薄。`, `250 ÷ 130 = 1.92, dilutive against 2.00.`],
    [`全股份收購，沒有協同效益，收購方市盈率 25 倍，目標（按收購價計）15 倍。EPS 會怎樣？`, `In an all-share deal with no synergies, the buyer's P/E is 25 and the target's, at the deal price, 15. EPS will:`, [[`增厚，但沒有創造價值`, `Rise, without creating value`], [`增厚，並必定創造價值`, `Rise, and value must be created`], [`攤薄，並減少價值`, `Fall, and value is lost`]], 0, `只是市盈率差異造成的算術結果。`, `It is only arithmetic from the P/E gap.`],
    [`軟件業務值 900，製造業務值 700，淨債務 300，總部成本資本化 100。分類加總股權價值是多少？`, `A software arm is worth 900, manufacturing 700, net debt is 300 and capitalised head office costs 100. Sum-of-the-parts equity value is:`, [[`1,600`, `1,600`], [`1,300`, `1,300`], [`1,200`, `1,200`]], 2, `900 + 700 − 300 − 100 = 1,200。`, `900 + 700 − 300 − 100 = 1,200.`],
    [`公司出售總部大樓，再向買家租回。最直接的影響是？`, `A company sells its headquarters and rents it back. The most direct effect is:`, [[`取得現金，並承擔租賃負債`, `Cash now and a lease liability`], [`失去使用權`, `It loses use of the building`], [`所有固定支出消失`, `All fixed payments vanish`]], 0, `保留使用權，但將來要付租金。`, `It keeps using the building but must pay rent.`]
  ],
  terms: [
    [`分拆`, `Spin-off`, `把附屬公司股份按比例派給現有股東，成為獨立公司。`, `Giving a subsidiary's shares pro rata to existing owners, making it independent.`],
    [`協同效益`, `Synergies`, `合併後節省的成本或增加的收入。`, `Cost savings or extra revenue from combining companies.`],
    [`收購溢價`, `Takeover premium`, `收購價高於未受影響股價的百分比。`, `The percentage by which a deal price exceeds the unaffected price.`],
    [`備考分析`, `Pro forma analysis`, `假設交易已完成而編製的財務分析。`, `Financial analysis prepared as if the deal were already done.`],
    [`分類加總估值`, `Sum-of-the-parts valuation`, `逐個業務估值再相加的方法。`, `Valuing each business separately and adding them up.`],
    [`股息再融資`, `Dividend recapitalisation`, `借貸派發大額股息，以債務取代權益。`, `Borrowing to pay a large dividend, replacing equity with debt.`]
  ]
});
