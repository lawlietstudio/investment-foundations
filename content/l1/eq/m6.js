/* CFA Level I · Equities · LM6 — Discounted Cash Flow (DCF) and Growth Models (original content) */
IF.addModule({
  id: 'eq6',
  intro: [
    `現金流折現模型把股票的價值定為將來現金流的現值。本單元比較股息折現、股權自由現金流、公司自由現金流和剩餘收益模型的輸入，再以固定增長和多階段增長計算內在價值，最後討論增長假設的缺點，以及怎樣為優先股估值。`,
    `Discounted cash flow models set a share's value as the present value of its future cash flows. This module compares the inputs of dividend discount, free cash flow to equity, free cash flow to the firm and residual income models, computes intrinsic value with constant and multistage growth, and closes with the shortcomings of growth assumptions and how to value preferred shares.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`四種現值模型的輸入`, `Inputs to four present value models`],
      blocks: [
        ['tbl', {
          head: [[`模型`, `Model`], [`折現的現金流`, `Cash flow discounted`], [`折現率`, `Discount rate`], [`得出`, `Gives`], [`適合`, `Suits`]],
          rows: [
            [[`股息折現模型（DDM）`, `Dividend discount model (DDM)`], [`預期股息`, `Expected dividends`], [`股本成本`, `Cost of equity`], [`股權價值`, `Equity value`], [`派息穩定、股息反映盈利能力的公司；少數股東的角度`, `Steady payers whose dividends reflect earning power; a minority holder's view`]],
            [[`股權自由現金流（FCFE）`, `Free cash flow to equity (FCFE)`], [`付清債權人後可分派給股東的現金流`, `Cash available to shareholders after lenders`], [`股本成本`, `Cost of equity`], [`股權價值`, `Equity value`], [`不派息或派息與現金流無關的公司；控制權的角度`, `Non-payers or firms whose dividends ignore cash flow; a control view`]],
            [[`公司自由現金流（FCFF）`, `Free cash flow to the firm (FCFF)`], [`可分派給所有資金提供者的現金流`, `Cash available to all capital providers`], [`加權平均資本成本`, `WACC`], [`公司價值，減債務後得股權價值`, `Firm value; subtract debt for equity`], [`槓桿高或資本結構將會改變的公司`, `Highly levered firms or those whose capital structure will change`]],
            [[`剩餘收益模型（RI）`, `Residual income model (RI)`], [`剩餘收益 = 淨利潤 − 股本成本 × 期初帳面值`, `Residual income = net income − cost of equity × opening book value`], [`股本成本`, `Cost of equity`], [`帳面值 + 剩餘收益的現值`, `Book value + PV of residual income`], [`不派息、自由現金流為負，但會計可靠的公司，例如銀行`, `Non-payers with negative free cash flow but reliable accounting, such as banks`]]
          ]
        }],
        ['p', `剩餘收益是超出股東要求回報的盈利。例如期初帳面值 20 元、股本成本 10%，股東要求的盈利是 2 元；如果實際每股盈利是 3 元，剩餘收益就是 1 元。只要公司的股本回報率高於股本成本，剩餘收益為正數，股票價值就會高於帳面值。`,
              `Residual income is earnings above what shareholders require. With opening book value of $20 and a 10% cost of equity, shareholders require $2; if EPS is actually $3, residual income is $1. As long as ROE exceeds the cost of equity, residual income is positive and the share is worth more than book value.`],
        ['key', `DDM 和 FCFE 以股本成本折現，得出股權價值；FCFF 以 WACC 折現，得出公司價值，減債務得股權價值；剩餘收益模型以帳面值加剩餘收益的現值估值。模型的選擇取決於公司的派息、現金流和會計特點。`,
                `DDM and FCFE discount at the cost of equity to give equity value; FCFF discounts at WACC to give firm value, less debt for equity; residual income values book value plus the PV of residual income. The choice depends on dividends, cash flows and accounting quality.`]
      ]
    },
    {
      id: 'l2',
      title: [`固定增長模型`, `The constant growth model`],
      blocks: [
        ['f', `V₀ = D₁ ÷ (r − g) = D₀ × (1 + g) ÷ (r − g)`, `固定增長股息折現模型（Gordon 增長模型）`, `Constant growth dividend discount model (Gordon growth model)`],
        ['p', `如果股息以固定的速度永遠增長，股票的價值就是下一年的股息除以要求回報率與增長率的差。模型要求 r 大於 g；增長率越接近要求回報率，價值越高，而且對假設越敏感。同樣的公式也可以用於 FCFE：V₀ = FCFE₁ ÷ (r − g)。`,
              `If dividends grow at a constant rate forever, the share is worth next year's dividend divided by the gap between the required return and the growth rate. The model needs r above g; the closer g gets to r, the higher the value and the more sensitive it is. The same formula works for FCFE: V₀ = FCFE₁ ÷ (r − g).`],
        ['ex', `例子：固定增長`, `Example: constant growth`,
              `剛派發的股息 D₀ = 2.00 元，預期股息每年增長 4%，要求回報率 9%。D₁ = 2.00 × 1.04 = 2.08 元，V₀ = 2.08 ÷ (9% − 4%) = 41.60 元。如果市價是 36 元，股票被低估；反過來，以市價 36 元計算，隱含的要求回報率 = 2.08 ÷ 36 + 4% = 9.78%。`,
              `The dividend just paid is D₀ = $2.00, dividends are expected to grow 4% a year and the required return is 9%. D₁ = 2.00 × 1.04 = $2.08 and V₀ = 2.08 ÷ (9% − 4%) = $41.60. At a market price of $36 the share is undervalued; turned around, the implied required return at $36 = 2.08 ÷ 36 + 4% = 9.78%.`],
        ['w', 'ddm', { d1: 2.08, r: 9, g: 4 }],
        ['p', `可持續增長率可以由 g = b × ROE 估計，其中 b 是保留比率。保留更多盈利並以高回報再投資，增長就會較快；但如果 ROE 低於股本成本，保留盈利反而會毀滅價值。`,
              `The sustainable growth rate can be estimated as g = b × ROE, where b is the retention rate. Retaining more and reinvesting at high returns speeds growth, but if ROE is below the cost of equity, retaining earnings destroys value.`],
        ['key', `Gordon 增長模型：V₀ = D₁ ÷ (r − g)，要求 r 大於 g。隱含要求回報率 = 股息收益率 + 增長率；可持續增長率 = 保留比率 × ROE。`,
                `Gordon growth: V₀ = D₁ ÷ (r − g), requiring r above g. Implied required return = dividend yield + growth; sustainable growth = retention rate × ROE.`]
      ]
    },
    {
      id: 'l3',
      title: [`多階段增長模型`, `Multistage growth models`],
      blocks: [
        ['p', `很多公司不會永遠以固定速度增長：年輕的公司先高速增長，之後才逐漸放緩至與經濟相若的水平。兩階段模型（two-stage model）假設首 n 年以較高的增長率 g₁ 增長，之後以較低的永續增長率 g₂ 增長。價值等於第一階段股息的現值，加上第 n 年終值的現值：`,
              `Many companies do not grow at one rate forever: young firms grow fast at first and later slow to something like the economy's pace. A two-stage model assumes high growth g₁ for n years, then a lower perpetual rate g₂. Value is the present value of first-stage dividends plus the present value of the terminal value at year n:`],
        ['f', `V₀ = Σ Dₜ ÷ (1 + r)ᵗ（t = 1 至 n）+ [Dₙ₊₁ ÷ (r − g₂)] ÷ (1 + r)ⁿ`, `兩階段股息折現模型`, `Two-stage dividend discount model`],
        ['ex', `例子：兩階段增長`, `Example: two-stage growth`,
              `D₀ = 2 元，首四年每年增長 12%，之後每年增長 4%，要求回報率 10%。D₁ 至 D₄ 是 2.240、2.509、2.810 和 3.147 元，現值合計 8.37 元。D₅ = 3.147 × 1.04 = 3.273 元，第 4 年的終值 = 3.273 ÷ (10% − 4%) = 54.55 元，現值 = 54.55 ÷ 1.1⁴ = 37.26 元。內在價值 = 8.37 + 37.26 = 45.63 元，其中約 82% 來自終值。`,
              `D₀ = $2, growing 12% a year for four years and 4% thereafter, with a 10% required return. D₁ to D₄ are $2.240, $2.509, $2.810 and $3.147, worth $8.37 in present value. D₅ = 3.147 × 1.04 = $3.273, so the year-4 terminal value = 3.273 ÷ (10% − 4%) = $54.55, worth 54.55 ÷ 1.1⁴ = $37.26 today. Intrinsic value = 8.37 + 37.26 = $45.63, about 82% of it from the terminal value.`],
        ['w', 'twostage', { d0: 2, g1: 12, n: 4, g2: 4, r: 10 }],
        ['p', `同樣的結構也適用於 FCFE 和 FCFF：先逐年預測首幾年的現金流，再以固定增長模型計算終值。三階段模型則在高增長和穩定增長之間加入一個增長率逐步下降的過渡階段。`,
              `The same structure works for FCFE and FCFF: forecast the early cash flows year by year, then use a constant growth model for the terminal value. A three-stage model adds a transition stage in which growth falls gradually between high and stable growth.`],
        ['key', `兩階段模型 = 高增長期股息的現值 + 終值的現值，終值 = Dₙ₊₁ ÷ (r − g₂)。同樣結構適用於 FCFE 和 FCFF；終值往往佔價值的大部分。`,
                `Two-stage value = PV of high-growth dividends + PV of the terminal value, with terminal value = Dₙ₊₁ ÷ (r − g₂). The same structure applies to FCFE and FCFF, and the terminal value often dominates.`]
      ]
    },
    {
      id: 'l4',
      title: [`增長假設的缺點和優先股估值`, `Shortcomings of growth assumptions; valuing preferred shares`],
      blocks: [
        ['h3', `增長假設的缺點`, `Shortcomings of growth assumptions`],
        ['ul', [`<b>固定增長</b>：假設增長永遠不變並不現實；g 接近 r 時，價值會變得極大，而且對微小的假設改變非常敏感；r ≤ g 時模型完全失效。`,
                `<b>多階段增長</b>：各階段的長度和增長率很主觀；增長率突然由高跌至低並不現實；終值往往佔價值的大部分，所以結果主要取決於遠期的假設。`,
                `<b>永續增長率</b>：長期而言，公司的增長率不應高於整體經濟的名義增長率，否則公司最終會比整個經濟更大。`],
               [`<b>Constant growth</b>: growth that never changes is unrealistic; as g nears r, value explodes and becomes very sensitive to small changes; with r ≤ g the model breaks down.`,
                `<b>Multistage growth</b>: stage lengths and rates are subjective; an abrupt drop from high to low growth is unrealistic; the terminal value often dominates, so the answer rests on distant assumptions.`,
                `<b>Perpetual growth</b>: in the long run a company should not outgrow the economy's nominal growth, or it would eventually be bigger than the whole economy.`]],
        ['warn', `把高增長期的增長率當作永續增長率。例如以 8% 的永續增長率和 10% 的要求回報率估值，價值大約是以 4% 增長率計算的三倍；分析員應該為不同的假設做敏感度分析。`,
                 `Using a high-growth rate as the perpetual rate. Valuing with 8% perpetual growth and a 10% required return gives about three times the value of using 4%; analysts should run sensitivity analysis on the assumptions.`],
        ['h3', `優先股估值`, `Valuing preferred shares`],
        ['f', `V₀ = D ÷ r`, `不可贖回、不可轉換的永續優先股`, `Non-callable, non-convertible perpetual preferred`],
        ['p', `優先股的股息通常固定，所以不可贖回、不可轉換的永續優先股可以視作永續年金：價值 = 每年股息 ÷ 要求回報率。如果優先股有到期日，價值 = 股息的現值 + 到期時面值的現值。`,
              `Preferred dividends are usually fixed, so a non-callable, non-convertible perpetual preferred is a perpetuity: value = annual dividend ÷ required return. If it has a maturity, value = PV of the dividends + PV of the par value at maturity.`],
        ['ex', `例子：優先股的價值`, `Example: valuing a preferred share`,
              `一股面值 100 元的永續優先股，每年股息 6 元，投資者要求 5% 的回報。價值 = 6 ÷ 5% = 120 元。如果這股優先股可以被公司以 105 元贖回，公司在利率下降時很可能會贖回，所以投資者不會願意付出遠高於 105 元的價格，價值實際上受贖回價限制。`,
              `A $100 par perpetual preferred pays $6 a year and investors require 5%. Value = 6 ÷ 5% = $120. If the company can call it at $105, it will likely do so when rates fall, so investors will not pay much more than $105: the call price caps the value in practice.`],
        ['tbl', {
          head: [[`特點`, `Feature`], [`對價值的影響`, `Effect on value`]],
          rows: [
            [[`可贖回`, `Callable`], [`降低價值：發行人在對自己有利時贖回，限制上升空間`, `Lower: the issuer calls when it suits it, capping the upside`]],
            [[`可回售`, `Putable`], [`提高價值：持有人有權按指定價格賣回，提供下限`, `Higher: the holder can sell back at a set price, a floor`]],
            [[`可轉換`, `Convertible`], [`提高價值：價值不低於轉換為普通股的價值`, `Higher: worth at least its value converted into common shares`]],
            [[`累積`, `Cumulative`], [`提高價值：未派的股息不會流失`, `Higher: unpaid dividends are not lost`]]
          ]
        }],
        ['key', `固定增長和多階段模型都對假設敏感，終值往往主導結果；永續增長率不應高於經濟的長期名義增長。不可贖回的永續優先股價值 = D ÷ r；可贖回降低價值，可回售、可轉換和累積則提高價值。`,
                `Constant and multistage models are assumption-sensitive, with terminal values dominating; perpetual growth should not exceed the economy's long-run nominal growth. A non-callable perpetual preferred is worth D ÷ r; callability lowers value, while put, conversion and cumulative features raise it.`]
      ]
    }
  ],
  quiz: [
    [`以 FCFF 估值時，應該用甚麼折現率？`, `What discount rate is used when valuing with FCFF?`,
      [[`股本成本`, `The cost of equity`], [`稅前債務成本`, `The pre-tax cost of debt`], [`加權平均資本成本`, `The WACC`]], 2,
      `FCFF 屬於所有資金提供者，得出的是公司價值。`, `FCFF belongs to all providers and gives firm value.`],
    [`期初帳面值 30 元、股本成本 10%、每股盈利 4 元。剩餘收益是多少？`, `Opening book value is $30, the cost of equity 10% and EPS $4. What is residual income?`,
      [[`1 元`, `$1`], [`3 元`, `$3`], [`4 元`, `$4`]], 0,
      `4 − 10% × 30 = 1 元。`, `4 − 10% × 30 = $1.`],
    [`D₀ = 1.50 元，增長率 5%，要求回報率 8%。按 Gordon 增長模型，價值是多少？`, `D₀ = $1.50, growth 5% and the required return 8%. What is the Gordon growth value?`,
      [[`50.00 元`, `$50.00`], [`52.50 元`, `$52.50`], [`18.75 元`, `$18.75`]], 1,
      `D₁ = 1.575，1.575 ÷ 3% = 52.50 元。`, `D₁ = 1.575, and 1.575 ÷ 3% = $52.50.`],
    [`股價 40 元、預期下一年股息 2 元、增長率 4%。隱含的要求回報率是多少？`, `The price is $40, next year's dividend $2 and growth 4%. What is the implied required return?`,
      [[`9%`, `9%`], [`5%`, `5%`], [`8%`, `8%`]], 0,
      `2 ÷ 40 + 4% = 9%。`, `2 ÷ 40 + 4% = 9%.`],
    [`ROE 12%、派息比率 40%。可持續增長率是多少？`, `ROE is 12% and the payout ratio 40%. What is the sustainable growth rate?`,
      [[`4.8%`, `4.8%`], [`12%`, `12%`], [`7.2%`, `7.2%`]], 2,
      `保留比率 60% × 12% = 7.2%。`, `Retention of 60% × 12% = 7.2%.`],
    [`兩階段模型中，終值往往佔價值的大部分。這代表甚麼？`, `In a two-stage model the terminal value often dominates. What does that imply?`,
      [[`結果主要取決於遠期的假設`, `The answer rests mostly on distant assumptions`], [`首幾年的預測不重要`, `The first years' forecasts do not matter`], [`模型不需要折現率`, `The model needs no discount rate`]], 0,
      `因此要對永續增長率和折現率做敏感度分析。`, `So test sensitivity to perpetual growth and the discount rate.`],
    [`每年股息 4.5 元的不可贖回永續優先股，要求回報率 6%。價值是多少？`, `A non-callable perpetual preferred pays $4.50 a year and investors require 6%. What is it worth?`,
      [[`27.00 元`, `$27.00`], [`75.00 元`, `$75.00`], [`100.00 元`, `$100.00`]], 1,
      `4.5 ÷ 6% = 75 元。`, `4.5 ÷ 6% = $75.`],
    [`其他條件相同，以下哪一項特點會降低優先股的價值？`, `Other things equal, which feature lowers a preferred share's value?`,
      [[`可回售`, `Putable`], [`累積`, `Cumulative`], [`可贖回`, `Callable`]], 2,
      `發行人會在對自己有利時贖回。`, `The issuer calls when it suits the issuer.`]
  ],
  terms: [
    [`股息折現模型`, `Dividend discount model (DDM)`, `以預期股息的現值估值的模型。`, `Valuing a share as the PV of expected dividends.`],
    [`Gordon 增長模型`, `Gordon growth model`, `V₀ = D₁ ÷ (r − g) 的固定增長模型。`, `The constant growth model V₀ = D₁ ÷ (r − g).`],
    [`剩餘收益`, `Residual income`, `淨利潤減股本成本乘期初帳面值。`, `Net income less the cost of equity times opening book value.`],
    [`可持續增長率`, `Sustainable growth rate`, `保留比率 × ROE。`, `Retention rate × ROE.`],
    [`兩階段模型`, `Two-stage model`, `先高速增長、後永續增長的估值模型。`, `A model with high growth followed by perpetual growth.`],
    [`終值`, `Terminal value`, `預測期末所有之後現金流的價值。`, `The value at the end of the forecast of all later cash flows.`],
    [`隱含要求回報率`, `Implied required return`, `令模型價值等於市價的回報率。`, `The return that makes model value equal the price.`],
    [`永續增長率`, `Perpetual growth rate`, `終值計算中假設永遠不變的增長率。`, `The constant growth rate assumed forever in a terminal value.`],
    [`敏感度分析`, `Sensitivity analysis`, `改變假設以觀察價值變化的分析。`, `Changing assumptions to see how value moves.`],
    [`永續優先股`, `Perpetual preferred share`, `沒有到期日的優先股，價值 = D ÷ r。`, `A preferred share with no maturity, worth D ÷ r.`],
    [`三階段模型`, `Three-stage model`, `在高增長和穩定增長之間加入過渡期的模型。`, `A model with a transition between high and stable growth.`],
    [`保留比率`, `Retention rate`, `沒有派發、保留在公司的盈利比例。`, `The share of earnings kept rather than paid out.`]
  ]
});
