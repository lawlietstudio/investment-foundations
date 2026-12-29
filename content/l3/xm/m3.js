/* CFA Level III · Private Markets Pathway · LM3 — Private Equity (original content) */
IF.addModule({
  id: 'l3xm3',
  intro: [
    `由創業投資到槓桿收購，私募股權按公司所處階段採用不同策略。本單元說明三類投資的特點、條款和估值方法。`,
    `From venture capital to leveraged buyouts, private equity adapts to a company's stage. This module covers the features, terms and valuation of the three main types.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`生命周期、創投和增長股權`, `Life cycle, venture and growth equity`],
      blocks: [
        ['tbl', { head: [[``, ``], [`創業投資`, `Venture capital`], [`增長股權`, `Growth equity`], [`收購`, `Buyout`]], rows: [
          [[`階段`, `Stage`], [`概念至早期收入`, `Idea to early revenue`], [`收入已證實，正擴張`, `Proven revenue, expanding`], [`成熟，現金流穩定`, `Mature with steady cash flow`]],
          [[`股權`, `Stake`], [`少數，分輪投入`, `Minority, in rounds`], [`少數為主`, `Mostly minority`], [`多數或全部`, `Majority or all`]],
          [[`負債`, `Debt`], [`幾乎沒有`, `Almost none`], [`少`, `Little`], [`多`, `A lot`]],
          [[`回報分佈`, `Returns`], [`多數失敗，少數極成功`, `Most fail, a few win hugely`], [`較平均`, `More even`], [`最平均`, `Most even`]],
          [[`估值`, `Valuation`], [`創投法、收入倍數、里程碑`, `VC method, revenue multiples, milestones`], [`收入或 EBITDA 倍數、DCF`, `Revenue or EBITDA multiples, DCF`], [`LBO 模型、EBITDA 倍數`, `LBO model, EBITDA multiples`]]] }],
        ['p', `<b>創投條款</b>：可轉換優先股、<b>清算優先權</b>（1 倍，參與或不參與）、<b>反攤薄</b>、董事席位、否決權、分期注資、共同出售權和拖售權。`, `<b>Venture terms</b>: convertible preferred shares, <b>liquidation preference</b> (1x, participating or not), <b>anti-dilution</b>, board seats, vetoes, staged funding, tag-along and drag-along rights.`],
        ['ex', `例子：清算優先權`, `Example: liquidation preference`, `創投投入 1,000 萬，佔 25%，1 倍優先權。公司以 3,000 萬售出。不參與：取 1,000 萬（優先權）與 750 萬（轉換）之較高者，即 1,000 萬。參與：先取 1,000 萬，再分餘下 2,000 萬的 25%，共 1,500 萬。售價超過 4,000 萬時，不參與者才會轉換。`, `A venture investor puts in $10 million for 25% with a 1x preference. The company sells for $30 million. Non-participating: the greater of 10 (preference) and 7.5 (convert), so $10 million. Participating: 10 first, plus 25% of the remaining 20, $15 million. The non-participating holder converts only above $40 million.`],
        ['key', `創投靠少數大贏家；增長股權靠擴張；收購靠現金流和改善。`, `Venture relies on a few big winners, growth equity on expansion, buyouts on cash flow and improvement.`]
      ]
    },
    {
      id: 'l2',
      title: [`估值：創投法和增長股權`, `Valuation: the VC method and growth equity`],
      blocks: [
        ['f', [`投資後估值 = 退出價值 ÷（1 + 要求回報）<sup>t</sup>；所需股權 = 投資額 ÷ 投資後估值；現時所需股權 = 所需股權 ÷ 保留率`, `Post-money = exit value ÷ (1 + required return)<sup>t</sup>; ownership = investment ÷ post-money; ownership today = ownership ÷ retention`], `保留率 = 1 − 日後攤薄`, `Retention = 1 − later dilution`],
        ['ex', `例子：創投法`, `Example: the VC method`, `預期五年後值 5 億，要求回報 45%：5 億 ÷ 6.41 = 7,800 萬。投入 1,000 萬，退出時需佔 12.8%。預計日後攤薄 25%，現時便需 12.8 ÷ 0.75 = 17.1%，即投資後估值 5,850 萬、投資前 4,850 萬。`, `Expected value in five years is $500 million and the required return 45%: 500 ÷ 6.41 = $78 million. Investing $10 million needs 12.8% at exit. With 25% dilution ahead, 12.8 ÷ 0.75 = 17.1% is needed now: post-money $58.5 million and pre-money $48.5 million.`],
        ['w', 'vcval', {}],
        ['p', `要求回報高（30–60%），是因為它包含失敗概率、缺乏流動性和投資者所投入的時間。另一做法是分情景估值，再以較低折現率計算概率加權值。`, `Required returns are high (30–60%) because they cover the chance of failure, illiquidity and the investor's time. An alternative is to value scenarios and discount their probability-weighted value at a lower rate.`],
        ['p', `<b>增長股權</b>：以可比公司收入倍數估值，再按增長、毛利率和客戶留存率調整。常見條款是可贖回優先股、少數股東保障和資金用途限制。主要風險是增長放慢時，倍數與盈利同時下跌。`, `<b>Growth equity</b> uses peers' revenue multiples adjusted for growth, margin and customer retention. Common terms are redeemable preferred stock, minority protections and limits on use of proceeds. The main risk is slowing growth, which cuts multiple and earnings together.`],
        ['key', `預計攤薄愈大，今日要拿的股權愈多。`, `The more dilution ahead, the more ownership you need today.`]
      ]
    },
    {
      id: 'l3',
      title: [`槓桿收購和資產配置`, `Leveraged buyouts and asset allocation`],
      blocks: [
        ['p', `<b>槓桿收購（LBO）</b>以大量負債收購公司，用其現金流還債。形式：管理層收購（MBO）、外來管理層買入（MBI）、上市公司私有化，以及「平台加附加收購」。`, `In a <b>leveraged buyout (LBO)</b>, a company is bought largely with debt repaid from its own cash flow. Forms include management buyouts (MBO), management buy-ins (MBI), take-privates and platform-plus-add-on strategies.`],
        ['ex', `例子：LBO 回報`, `Example: LBO return`, `EBITDA 6,000 萬，10 倍買入 = 6 億；負債 5.5 倍 = 3.3 億；股本 2.7 億。五年後 EBITDA 8,400 萬，10 倍退出 = 8.4 億；淨負債 1.8 億；股本 6.6 億。MOIC 2.44 倍，IRR 19.6%。如果退出倍數只有 8 倍，股本 4.92 億，IRR 12.7%。`, `EBITDA of $60 million at 10x is $600 million; debt of 5.5x is $330 million and equity $270 million. Five years on, EBITDA of $84 million at 10x is $840 million; net debt $180 million; equity $660 million. MOIC is 2.44x and IRR 19.6%. At an exit multiple of 8x, equity is $492 million and IRR 12.7%.`],
        ['w', 'lbo', {}],
        ['p', `<b>風險與回報</b>：創投波幅和離散度最高；收購與上市中小型價值股加槓桿相似，對利率和信貸市場敏感；增長股權居中。配置時應按年份分散，並計入非流動性、費用和經理風險。公開市場可用槓桿小型價值股作參考。`, `<b>Risk and return</b>: venture has the widest dispersion; buyouts resemble leveraged small value stocks and are sensitive to rates and credit; growth equity lies between. Spread vintages, and allow for illiquidity, fees and manager risk. Leveraged small-value stocks are a useful public reference.`],
        ['w', 'essay', { s: [`GP Ferrow 研究收購包裝公司 Lumen：EBITDA 8,000 萬元，賣方叫價 9 倍。銀行願借 5 倍 EBITDA，利率 9%。Ferrow 預期五年後 EBITDA 升至 1 億元，淨負債降至 2.6 億元，退出倍數 9 倍。基金要求 IRR 最少 20%。`, `GP Ferrow is studying a buyout of Lumen, a packaging company with EBITDA of $80 million, at an asking price of 9x. Banks will lend 5x EBITDA at 9%. Ferrow expects EBITDA of $100 million and net debt of $260 million in five years, with an exit at 9x. The fund requires an IRR of at least 20%.`], qs: [
          { q: [`計算預期 MOIC 和 IRR，並判斷叫價是否可接受。`, `Calculate the expected MOIC and IRR and judge the asking price.`], a: [[`買入 7.2 億；負債 4 億；股本 3.2 億。`, `Price $720 million; debt $400 million; equity $320 million.`, 1], [`退出 9 億 − 2.6 億 = 6.4 億；MOIC 2.0 倍；IRR = 2<sup>1/5</sup> − 1 = 14.9%。`, `Exit $900 million − $260 million = $640 million; MOIC 2.0x; IRR = 2<sup>1/5</sup> − 1 = 14.9%.`, 2], [`低於 20%，不應接受。`, `Below 20%, so not acceptable.`, 1]] },
          { q: [`計算符合 20% IRR 的最高買入倍數（假設負債不變）。`, `Calculate the highest entry multiple that meets 20% IRR, with debt unchanged.`], a: [[`最高股本 = 6.4 億 ÷ 1.2<sup>5</sup>（2.488）= 2.572 億。`, `Maximum equity = $640 million ÷ 1.2<sup>5</sup> (2.488) = $257.2 million.`, 2], [`最高價 6.572 億 ÷ 8,000 萬 = 8.2 倍。`, `Maximum price $657.2 million ÷ $80 million = 8.2x.`, 1]] },
          { q: [`計算首年利息覆蓋率，並說明一項風險。`, `Calculate first-year interest cover and name one risk.`], a: [[`8,000 萬 ÷ 3,600 萬 = 2.2 倍。`, `$80 million ÷ $36 million = 2.2x.`, 1], [`覆蓋有限：EBITDA 下跌或浮動利率上升，會威脅償債和契約。`, `Cover is thin: a fall in EBITDA or a rise in floating rates threatens debt service and covenants.`, 1]] }] }],
        ['key', `由要求回報倒推最高買價，不要由叫價合理化回報。`, `Work back from required return to the highest price; don't justify the asking price.`]
      ]
    }
  ],
  quiz: [
    [`哪種策略的回報最依賴少數極成功的投資？`, `Which strategy depends most on a few huge winners?`, [[`創業投資`, `Venture capital`], [`收購`, `Buyouts`], [`增長股權`, `Growth equity`]], 0, `多數投資失敗。`, `Most investments fail.`],
    [`退出價值 2 億，四年，要求回報 50%。投資後估值約？`, `Exit value is $200 million in four years with a 50% required return. Post-money is about:`, [[`1 億`, `$100 million`], [`3,950 萬`, `$39.5 million`], [`5,930 萬`, `$59.3 million`]], 1, `200 ÷ 5.0625。`, `200 ÷ 5.0625.`],
    [`退出時需佔 15%，預計攤薄 40%。現時需佔：`, `You need 15% at exit and expect 40% dilution. Today you need:`, [[`21%`, `21%`], [`9%`, `9%`], [`25%`, `25%`]], 2, `15 ÷ 0.6。`, `15 ÷ 0.6.`],
    [`股本投入 200，三年後取回 400。IRR 約？`, `Equity of 200 returns 400 after three years. IRR is about:`, [[`26%`, `26%`], [`33%`, `33%`], [`100%`, `100%`]], 0, `2^(1/3) − 1。`, `2^(1/3) − 1.`],
    [`不參與的 1 倍清算優先權，投入 500 萬佔 20%。售價超過多少才會轉換？`, `A 1x non-participating preference: $5 million for 20%. It converts above a sale price of:`, [[`500 萬`, `$5 million`], [`2,500 萬`, `$25 million`], [`1 億`, `$100 million`]], 1, `500 ÷ 20%。`, `5 ÷ 20%.`],
    [`LBO 最理想的目標公司具有：`, `The ideal LBO target has:`, [[`沒有收入的新技術`, `New technology without revenue`], [`龐大的資本開支需要`, `Heavy capex needs`], [`穩定可預測的現金流`, `Steady, predictable cash flow`]], 2, `用來償還負債。`, `It repays the debt.`]
  ],
  terms: [
    [`清算優先權`, `Liquidation preference`, `出售或清盤時先收回指定金額的權利。`, `The right to a set amount first on sale or liquidation.`],
    [`投資後估值`, `Post-money valuation`, `注資後的公司估值。`, `Company value after new money goes in.`],
    [`反攤薄條款`, `Anti-dilution provision`, `以較低價集資時保障早期投資者的條款。`, `Protects early investors if later rounds are priced lower.`],
    [`槓桿收購`, `Leveraged buyout (LBO)`, `主要以負債收購公司。`, `Buying a company mainly with debt.`],
    [`投入資本倍數`, `Multiple of invested capital (MOIC)`, `收回總額除以投入額。`, `Total received divided by the amount invested.`],
    [`平台收購`, `Platform acquisition`, `作為日後附加收購基礎的首項收購。`, `A first purchase used as the base for add-ons.`]
  ]
});
