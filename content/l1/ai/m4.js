/* CFA Level I · Alternative Investments · LM4 — Real Estate and Infrastructure (original content) */
IF.addModule({
  id: 'ai4',
  intro: [
    `房地產和基建都是長年期的實物資產，提供租金或使用費等穩定收入，亦可能部分對沖通脹。本單元介紹房地產的類型和投資方式、估值方法和回報特點，再說明基建資產的特點、收入模式和風險。`,
    `Real estate and infrastructure are long-lived real assets that provide steady income from rents or user charges and may partly hedge inflation. This module covers the types of real estate and ways to invest, valuation methods and return characteristics, then explains the features, revenue models and risks of infrastructure assets.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`房地產的類型和投資方式`, `Real estate types and ways to invest`],
      blocks: [
        ['p', `房地產可以分為住宅和商業兩大類。商業房地產包括辦公樓、零售物業、工業和物流倉庫、多戶住宅（出租公寓）和酒店，亦有數據中心、醫療設施等專門類別。不同類別的租約長短、租戶集中度和對經濟周期的敏感度差異很大：酒店的收入每天都可以改變，長期租約的物流倉庫則較穩定。`,
              `Real estate divides into residential and commercial. Commercial property includes offices, retail, industrial and logistics warehouses, multifamily rental buildings and hotels, plus specialised types such as data centres and healthcare facilities. Lease lengths, tenant concentration and sensitivity to the economic cycle differ widely: a hotel's income can change every night, while a logistics warehouse on long leases is steadier.`],
        ['tbl', {
          head: [[``, ``], [`股權`, `Equity`], [`債務`, `Debt`]],
          rows: [
            [[`私人市場`, `Private`], [`直接持有物業、私人房地產基金`, `Owning property directly, private real estate funds`], [`按揭貸款、建築貸款`, `Mortgage loans, construction loans`]],
            [[`公開市場`, `Public`], [`房地產投資信託（REIT）和房地產營運公司的股份`, `Shares of REITs and real estate operating companies`], [`按揭抵押證券（MBS、CMBS）`, `Mortgage-backed securities (MBS, CMBS)`]]
          ]
        }],
        ['p', `房地產投資的特點包括：每項物業都獨一無二、單位價值高、流動性差、交易成本高，市場以本地為主；投資者常用槓桿；回報來自租金收入和資本增值。直接持有可以完全控制物業，但需要大量資金和管理；REIT 則在交易所買賣，流動性高、門檻低，但短期價格與股市一同波動。`,
              `Real estate is heterogeneous (every property is unique), has a high unit value, is illiquid and costly to trade, and its markets are mainly local; investors often use leverage, and returns come from rental income and capital appreciation. Direct ownership gives full control but needs large sums and active management; REITs trade on exchanges, are liquid and accessible, but their prices move with the stock market in the short run.`],
        ['ca', `加拿大的 REIT 多數以互惠基金信託的形式在多倫多證券交易所上市。符合條件的 REIT 不用繳交專門向上市信託徵收的 SIFT 稅，大部分收入直接分派給單位持有人，由持有人按自己的稅率繳稅。`,
               `Most Canadian REITs are listed on the Toronto Stock Exchange as mutual fund trusts. Qualifying REITs are exempt from the SIFT tax on listed trusts and pass most of their income straight to unitholders, who pay tax at their own rates.`],
        ['key', `房地產分為住宅和商業（辦公樓、零售、工業、多戶住宅、酒店等）。投資方式可按私人或公開、股權或債務分為四類：直接持有和私人基金、REIT、按揭貸款，以及 MBS 和 CMBS。房地產獨一無二、單位價值高、流動性差，回報來自租金和增值。`,
                `Real estate is residential or commercial (offices, retail, industrial, multifamily, hotels and more). Ways to invest fall into four groups by private or public and equity or debt: direct ownership and private funds, REITs, mortgage loans, and MBS and CMBS. Property is unique, high in value and illiquid, with returns from rent and appreciation.`]
      ]
    },
    {
      id: 'l2',
      title: [`房地產的估值和回報特點`, `Real estate valuation and returns`],
      blocks: [
        ['ul', [`<b>收益法</b>：以物業產生的收入估值。直接資本化法以淨營運收入除以資本化率；亦可以用貼現現金流法。`,
                `<b>銷售比較法</b>：參考近期相似物業的成交價，按位置、面積和狀況作調整。`,
                `<b>成本法</b>：以重建成本減折舊，再加土地價值，常用於很少成交的特殊物業。`],
               [`<b>Income approach</b>: values a property from the income it produces. Direct capitalisation divides net operating income by the cap rate; a discounted cash flow can also be used.`,
                `<b>Sales comparison approach</b>: uses recent prices of similar properties, adjusted for location, size and condition.`,
                `<b>Cost approach</b>: replacement cost less depreciation, plus land value; common for specialised properties that rarely trade.`]],
        ['f', [`淨營運收入（NOI）= 租金收入 − 空置損失 − 營運開支；價值 = NOI ÷ 資本化率`, `Net operating income (NOI) = rental income − vacancy loss − operating expenses; value = NOI ÷ cap rate`], `直接資本化法（NOI 不計融資成本和折舊）`, `Direct capitalisation (NOI excludes financing costs and depreciation)`],
        ['ex', `例子：資本化率的影響`, `Example: the effect of the cap rate`,
              `一幢辦公樓每年淨營運收入 240 萬元，市場資本化率 5%，價值 = 240 萬 ÷ 5% = 4,800 萬元。如果利率上升令資本化率升至 6%，即使租金不變，價值亦跌至 4,000 萬元，下跌 16.7%。資本化率反映利率、風險和預期租金增長，與債券孳息率的角色相似。`,
              `An office building earns NOI of $2.4 million a year and the market cap rate is 5%, so it is worth $2.4m ÷ 5% = $48 million. If rising rates push the cap rate to 6%, its value falls to $40 million, a 16.7% drop, even with rents unchanged. The cap rate reflects interest rates, risk and expected rent growth, much like a bond's yield.`],
        ['w', 'prop', { rent: 45000, vac: 5, opex: 140000, cap: 5.5, price: 8000000 }],
        ['p', `房地產指數主要有兩類。以估值為本的指數（appraisal-based）按定期估值計算回報，平滑效應令波動率和與股市的相關性偏低；以成交為本的指數按實際交易計算，但受成交量和物業差異影響。REIT 指數按市價計算，短期波動和與股市的相關性較高，長期回報則與私人房地產較接近。房地產的通脹對沖效果只是部分的：租約若有按通脹調整的條款，效果較好。`,
              `Real estate indexes come in two main kinds. Appraisal-based indexes compute returns from periodic valuations, and smoothing makes their volatility and correlation with equities look low; transaction-based indexes use actual deals but are affected by thin volume and differences between properties. REIT indexes use market prices and are more volatile and equity-like in the short run, while their long-run returns track private real estate more closely. Real estate hedges inflation only partly: better when leases have inflation-linked escalation.`],
        ['key', `房地產可以用收益法（NOI ÷ 資本化率或貼現現金流）、銷售比較法和成本法估值；資本化率上升會令價值下跌。以估值為本的指數低估波動率和相關性，REIT 短期與股市相關性較高。房地產只能部分對沖通脹。`,
                `Real estate is valued by the income approach (NOI ÷ cap rate, or DCF), sales comparison and the cost approach; a higher cap rate lowers value. Appraisal-based indexes understate volatility and correlation, while REITs are more equity-like in the short run. Real estate hedges inflation only partly.`]
      ]
    },
    {
      id: 'l3',
      title: [`基建`, `Infrastructure`],
      blocks: [
        ['p', `基建資產是提供基本服務、壽命很長、資本密集的設施。由於進入門檻高，很多基建屬於自然壟斷或受監管，而且需求缺乏彈性，所以現金流相對穩定，不少收入與通脹掛鈎。基建可以分為經濟基建和社會基建：`,
              `Infrastructure assets are long-lived, capital-intensive facilities providing essential services. High barriers to entry make many of them natural monopolies or regulated businesses, and demand is inelastic, so cash flows are relatively steady and often linked to inflation. Infrastructure divides into economic and social assets:`],
        ['ul', [`<b>經濟基建</b>：交通（收費道路、機場、港口、鐵路）、公用事業（供水、輸電、天然氣網絡）和通訊（電訊塔、光纖、數據中心）。`,
                `<b>社會基建</b>：醫院、學校、監獄等，常以公私營合作（PPP）方式興建和營運。`],
               [`<b>Economic infrastructure</b>: transport (toll roads, airports, ports, railways), utilities (water, power transmission, gas networks) and communications (telecom towers, fibre, data centres).`,
                `<b>Social infrastructure</b>: hospitals, schools, prisons and similar, often built and run through public–private partnerships (PPPs).`]],
        ['tbl', {
          head: [[`方面`, `Aspect`], [`綠地項目（greenfield）`, `Greenfield`], [`棕地項目（brownfield）`, `Brownfield`]],
          rows: [
            [[`階段`, `Stage`], [`新建，仍要設計和興建`, `New, still to be designed and built`], [`已經建成並在營運`, `Already built and operating`]],
            [[`主要風險`, `Main risks`], [`建築延誤、超支和需求不確定`, `Construction delays, cost overruns and uncertain demand`], [`營運、監管和再融資風險`, `Operating, regulatory and refinancing risk`]],
            [[`回報`, `Return`], [`較高，但較不穩定`, `Higher but less certain`], [`較低，現金流較穩定`, `Lower, with steadier cash flow`]]
          ]
        }],
        ['p', `基建的收入模式主要有三種：可用性付款（availability payment）由政府按設施是否可用付款，與使用量無關，風險最低；按使用量收費（例如路費和機場費），收入隨交通量變動；以及受監管的收費，由監管機構按資產價值和成本訂定可賺取的回報。投資方式包括直接投資、非上市基建基金、上市的基建公司股份和基建債券。主要風險包括監管和政治風險、建築風險、需求風險和槓桿。`,
              `Infrastructure earns revenue in three main ways: availability payments, paid by government for keeping the facility available regardless of use, the least risky; usage-based charges such as tolls and airport fees, which rise and fall with traffic; and regulated tariffs, where a regulator sets the return allowed on the asset base and costs. Ways to invest include direct investment, unlisted infrastructure funds, listed infrastructure shares and infrastructure bonds. The main risks are regulatory and political risk, construction risk, demand risk and leverage.`],
        ['ca', `加拿大的退休基金是全球最活躍的基建投資者之一，持有機場、港口、收費道路和公用事業等資產；例如安大略省的 407 收費高速公路，部分由加拿大退休金計劃投資委員會持有。`,
               `Canada's pension funds are among the world's most active infrastructure investors, owning stakes in airports, ports, toll roads and utilities; Ontario's Highway 407 toll road, for example, is partly owned by CPP Investments.`],
        ['w', 'sort', {
          title: [`這項基建的收入主要屬於哪種模式？`, `Which revenue model does this asset mainly use?`],
          cats: [[`可用性付款`, `Availability payment`], [`按使用量收費`, `Usage-based`], [`受監管的收費`, `Regulated tariff`]],
          items: [
            { t: [`以公私營合作興建的醫院，政府按設施可用程度每年付款`, `A PPP hospital paid yearly by government for being available`], c: 0, x: [`收入與使用人數無關。`, `Revenue does not depend on patient numbers.`] },
            { t: [`按車流收取路費的收費道路`, `A toll road charging per vehicle`], c: 1, x: [`交通量直接影響收入。`, `Traffic directly drives revenue.`] },
            { t: [`由監管機構批准收費的輸電網`, `A power grid with regulator-approved charges`], c: 2, x: [`監管機構按資產和成本訂定回報。`, `The regulator sets the return on assets and costs.`] },
            { t: [`按旅客人數收費的機場`, `An airport charging per passenger`], c: 1, x: [`旅客量直接影響收入。`, `Passenger numbers drive revenue.`] }
          ]
        }],
        ['key', `基建是長壽、資本密集、提供基本服務的資產，現金流穩定並常與通脹掛鈎，分為經濟基建和社會基建。綠地項目風險和回報較高，棕地項目較穩定。收入模式包括可用性付款、按使用量收費和受監管的收費；主要風險有監管、建築、需求和槓桿風險。`,
                `Infrastructure assets are long-lived, capital-intensive and essential, with steady, often inflation-linked cash flows, and are either economic or social. Greenfield projects carry more risk and return, brownfield ones are steadier. Revenue comes from availability payments, usage charges or regulated tariffs; the main risks are regulatory, construction, demand and leverage.`]
      ]
    }
  ],
  quiz: [
    [`持有 REIT 股份屬於哪一類房地產投資？`, `Owning REIT shares is which kind of real estate investment?`,
      [[`公開市場股權`, `Public equity`], [`私人市場股權`, `Private equity`], [`公開市場債務`, `Public debt`]], 0,
      `REIT 在交易所買賣。`, `REITs trade on exchanges.`],
    [`CMBS 屬於哪一類房地產投資？`, `CMBS are which kind of real estate investment?`,
      [[`私人市場債務`, `Private debt`], [`公開市場債務`, `Public debt`], [`公開市場股權`, `Public equity`]], 1,
      `它們是以商業按揭作支持的公開證券。`, `They are public securities backed by commercial mortgages.`],
    [`一幢物業每年淨營運收入 300 萬元，資本化率 6%。以直接資本化法估值是多少？`, `A property earns NOI of $3 million a year and the cap rate is 6%. What is its value by direct capitalisation?`,
      [[`1,800 萬元`, `$18 million`], [`3,600 萬元`, `$36 million`], [`5,000 萬元`, `$50 million`]], 2,
      `300 萬 ÷ 6% = 5,000 萬。`, `$3m ÷ 6% = $50 million.`],
    [`淨營運收入不包括以下哪一項？`, `Which of these is excluded from net operating income?`,
      [[`空置損失`, `Vacancy loss`], [`按揭利息`, `Mortgage interest`], [`物業管理開支`, `Property management costs`]], 1,
      `NOI 不計融資成本和折舊。`, `NOI excludes financing costs and depreciation.`],
    [`以估值為本的房地產指數有甚麼問題？`, `What is the problem with appraisal-based real estate indexes?`,
      [[`低估波動率和相關性`, `They understate volatility and correlation`], [`高估物業的波動率`, `They overstate how volatile property is`], [`只包括上市的 REIT`, `They cover only REITs listed on exchanges`]], 0,
      `定期估值令回報平滑。`, `Periodic appraisals smooth returns.`],
    [`與棕地基建項目比較，綠地項目的特點是甚麼？`, `Compared with brownfield infrastructure, what is typical of greenfield projects?`,
      [[`現金流較穩定`, `Steadier cash flow`], [`沒有任何建築風險`, `No construction risk at all`], [`風險和預期回報較高`, `Higher risk and expected return`]], 2,
      `綠地項目仍要興建，面對延誤和超支風險。`, `Greenfield projects still have to be built, facing delays and overruns.`],
    [`政府按醫院是否可用而付款、與使用人數無關，這是哪種收入模式？`, `Government paying a hospital for availability, whatever its use, is which revenue model?`,
      [[`按使用量收費`, `Usage-based`], [`可用性付款`, `Availability payment`], [`受監管的收費`, `Regulated tariff`]], 1,
      `這種模式的需求風險最低。`, `This model carries the least demand risk.`],
    [`以下哪一項屬於社會基建？`, `Which of these is social infrastructure?`,
      [[`學校`, `A school`], [`輸電網`, `A power grid`], [`電訊塔`, `A telecom tower`]], 0,
      `輸電網和電訊塔屬經濟基建。`, `Power grids and telecom towers are economic infrastructure.`]
  ],
  terms: [
    [`商業房地產`, `Commercial real estate`, `辦公樓、零售、工業、多戶住宅和酒店等收租物業。`, `Income property such as offices, retail, industrial, multifamily and hotels.`],
    [`房地產投資信託`, `Real estate investment trust (REIT)`, `持有收租物業並在交易所上市、大部分收入分派的實體。`, `A listed entity owning income property and paying out most income.`],
    [`淨營運收入`, `Net operating income (NOI)`, `租金收入減空置損失和營運開支。`, `Rental income less vacancy loss and operating expenses.`],
    [`資本化率`, `Capitalisation rate`, `淨營運收入除以物業價值。`, `NOI divided by property value.`],
    [`收益法`, `Income approach`, `以物業產生的收入估值的方法。`, `Valuing a property from the income it produces.`],
    [`銷售比較法`, `Sales comparison approach`, `參考相似物業成交價估值的方法。`, `Valuing from prices of similar properties.`],
    [`成本法`, `Cost approach`, `以重建成本減折舊加土地價值估值的方法。`, `Valuing at replacement cost less depreciation plus land.`],
    [`基建`, `Infrastructure`, `提供基本服務、長壽和資本密集的設施。`, `Long-lived, capital-intensive facilities providing essential services.`],
    [`綠地項目`, `Greenfield project`, `仍要設計和興建的新基建項目。`, `A new infrastructure project still to be built.`],
    [`棕地項目`, `Brownfield project`, `已經建成並在營運的基建資產。`, `An infrastructure asset already built and operating.`],
    [`可用性付款`, `Availability payment`, `按設施可用程度、而非使用量支付的款項。`, `Payment for a facility's availability rather than its use.`],
    [`公私營合作`, `Public–private partnership (PPP)`, `由私營機構興建和營運公共設施的合作安排。`, `An arrangement for private firms to build and run public facilities.`]
  ]
});
