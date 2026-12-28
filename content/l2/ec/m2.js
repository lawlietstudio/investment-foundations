/* CFA Level II · Economics · LM2 — Economic Growth (original content) */
IF.addModule({
  id: 'l2ec2',
  intro: [
    `長期而言，經濟增長決定企業盈利、利率和政府償債能力。本單元說明增長的來源、怎樣以增長會計預測潛在產出，並比較三套增長理論對「窮國會否追上富國」的看法。`,
    `Over the long run, economic growth shapes corporate earnings, interest rates and governments' ability to repay. This module covers where growth comes from, how growth accounting forecasts potential output, and what three theories say about whether poor countries catch up with rich ones.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`增長為何影響投資者`, `Why growth matters to investors`],
      blocks: [
        ['p', `長期股市總值可以拆成三部分：GDP、盈利佔 GDP 的比率和市盈率。盈利佔比和市盈率不可能無止境上升，所以長期股價升幅應接近 GDP 的可持續增長率。`, `The value of the stock market can be split into GDP, the ratio of earnings to GDP, and the P/E ratio. The last two can't rise forever, so over the long run share prices should grow at about the economy's sustainable rate.`],
        ['f', [`市值 = GDP × (盈利 ÷ GDP) × (市值 ÷ 盈利)`, `Market value = GDP × (earnings ÷ GDP) × (value ÷ earnings)`], `例：GDP 名義增長 4.5%，盈利佔比每年升 0.3%，市盈率每年跌 0.5%，股價約升 4.3%`, `Example: nominal GDP growth of 4.5%, earnings share up 0.3% a year and P/E down 0.5% a year give price growth of about 4.3%`],
        ['p', `對債券投資者，潛在 GDP 是判斷通脹壓力和政策的基準。實際產出高於潛在產出，通脹和加息壓力上升；潛在增長愈快，實質利率通常愈高，因為消費者預期將來收入較高而不願儲蓄。評級機構亦以潛在增長判斷政府的償債能力。`, `For bond investors, potential GDP is the yardstick for inflation pressure and policy. Output above potential raises the pressure for inflation and rate rises; faster potential growth usually means higher real interest rates, because consumers who expect higher incomes save less. Rating agencies use it to judge a government's ability to repay.`],
        ['h3', `甚麼限制發展中經濟體？`, `What holds developing economies back?`],
        ['ul', [`儲蓄率和投資率低，形成「低收入—低投資」循環`, `金融市場未發展，儲蓄難以流向有效率的投資`, `法治和產權保障弱`, `教育和醫療不足，人力資本流失`, `稅制和監管窒礙創業`, `限制貿易和外國投資`], [`Low saving and investment, a cycle of low income and little investment`, `Undeveloped financial markets that don't channel savings to good uses`, `Weak rule of law and property rights`, `Poor education and health, and loss of human capital`, `Taxes and regulation that discourage enterprise`, `Barriers to trade and foreign investment`]],
        ['key', `長期股市升幅受制於經濟的可持續增長。潛在增長影響實質利率、通脹壓力和主權信用。`, `Long-run stock market gains are limited by the economy's sustainable growth. Potential growth drives real rates, inflation pressure and sovereign credit.`]
      ]
    },
    {
      id: 'l2',
      title: [`增長會計和增長來源`, `Growth accounting and the sources of growth`],
      blocks: [
        ['f', `ΔY ÷ Y = ΔA ÷ A + α × ΔK ÷ K + (1 − α) × ΔL ÷ L`, `A 是全要素生產率（TFP），K 是資本，L 是勞動，α 是資本佔收入的份額`, `A is total factor productivity (TFP), K capital, L labour and α capital's share of income`],
        ['ex', `例子：預測潛在增長`, `Example: forecasting potential growth`, `某國 α = 0.35，TFP 增長 1.2%，資本增長 4%，勞動增長 0.5%。潛在增長 = 1.2 + 0.35 × 4 + 0.65 × 0.5 = 2.9%。另一種做法是勞動生產率公式：潛在增長 = 勞動投入增長 + 勞動生產率增長；如果勞動投入增長 0.5%，即勞動生產率增長約 2.4%。`, `With α = 0.35, TFP growth of 1.2%, capital growth of 4% and labour growth of 0.5%, potential growth is 1.2 + 0.35 × 4 + 0.65 × 0.5 = 2.9%. The labour productivity version says potential growth = growth in labour input + growth in labour productivity, so with labour input growing 0.5%, productivity is growing about 2.4%.`],
        ['p', `<b>資本深化</b>（capital deepening）指每名工人的資本增加，是沿着同一條生產函數移動，由於邊際產出遞減，效果會逐漸消失。<b>技術進步</b>則把整條生產函數推高，可以長期持續。當資本的邊際產出等於它的成本，繼續深化便不再提高增長。`, `<b>Capital deepening</b>, more capital per worker, moves along the same production function, and its effect fades because of diminishing marginal returns. <b>Technological progress</b> shifts the whole function up and can last. Once capital's marginal product equals its cost, further deepening no longer lifts growth.`],
        ['tbl', { head: [[`來源`, `Source`], [`重點`, `Key point`]], rows: [
          [[`天然資源`, `Natural resources`], [`有幫助但並非必要。資源貨幣升值令其他出口行業失去競爭力，稱為荷蘭病。`, `Helpful but not essential. Resource exports can lift the currency and hurt other exporters: Dutch disease.`]],
          [[`勞動`, `Labour`], [`由人口、勞動參與率、移民和工時決定。人口老化拖低增長；提高參與率只能帶來一次過的提升。`, `Set by population, participation, immigration and hours. Ageing slows growth; higher participation gives only a one-off lift.`]],
          [[`人力資本`, `Human capital`], [`教育和培訓提高工人質素，並有外溢效應。`, `Education and training raise worker quality, with spillovers.`]],
          [[`實物資本`, `Physical capital`], [`資訊科技投資的外溢效應較大。`, `Investment in information technology has larger spillovers.`]],
          [[`公共基建`, `Public infrastructure`], [`道路、供水等與私人投資互補。`, `Roads, water and so on complement private investment.`]],
          [[`研發`, `R&amp;D`], [`私人回報低於社會回報，所以政府會提供稅務優惠和專利保護。`, `Private returns are below social returns, so governments offer tax breaks and patents.`]]] }],
        ['w', 'solow', {}],
        ['key', `增長 = TFP + 資本貢獻 + 勞動貢獻。資本深化受邊際產出遞減限制；長期持續增長要靠技術進步。`, `Growth = TFP + capital's contribution + labour's contribution. Capital deepening faces diminishing returns; lasting growth needs technological progress.`]
      ]
    },
    {
      id: 'l3',
      title: [`三套增長理論和趨同`, `Three growth theories and convergence`],
      blocks: [
        ['tbl', { head: [[`理論`, `Theory`], [`主要看法`, `Main claim`], [`儲蓄率上升的影響`, `Effect of a higher saving rate`]], rows: [
          [[`古典（馬爾薩斯）`, `Classical (Malthusian)`], [`收入一高於維生水平，人口便會急增，令人均收入跌回原位`, `When income rises above subsistence, population grows and drags income back`], [`沒有長期作用`, `No lasting effect`]],
          [[`新古典（Solow）`, `Neoclassical (Solow)`], [`資本邊際產出遞減，經濟走向穩態；技術進步由外在因素決定`, `Diminishing returns to capital lead to a steady state; technology is exogenous`], [`暫時加快增長，永久提高人均產出水平`, `Growth rises temporarily; the level of output per worker rises permanently`]],
          [[`內生增長`, `Endogenous`], [`知識和研發有外溢效應，整體資本的邊際產出不遞減`, `Knowledge and R&amp;D spill over, so returns to aggregate capital need not diminish`], [`可以永久提高增長率`, `Can raise the growth rate permanently`]]] }],
        ['f', [`新古典穩態：人均產出增長 = θ ÷ (1 − α)；總產出增長 = θ ÷ (1 − α) + n`, `Neoclassical steady state: growth per worker = θ ÷ (1 − α); total growth = θ ÷ (1 − α) + n`], `θ 是 TFP 增長率，n 是勞動增長率`, `θ is TFP growth and n labour growth`],
        ['ex', `例子：穩態增長`, `Example: steady-state growth`, `θ = 1.2%，α = 0.4，n = 0.5%。人均產出增長 = 1.2 ÷ 0.6 = 2.0%；總產出增長 = 2.5%。如果實際資本增長是 4%，高於穩態的 2.5%，增長會暫時較快，但邊際產出遞減會令它慢慢回到 2.5%。`, `With θ = 1.2%, α = 0.4 and n = 0.5%, output per worker grows 1.2 ÷ 0.6 = 2.0% and total output 2.5%. If capital is growing at 4%, above the steady-state 2.5%, growth is faster for a while, but diminishing returns pull it back to 2.5%.`],
        ['h3', `窮國會追上嗎？`, `Will poorer countries catch up?`],
        ['ul', [`<b>絕對趨同</b>：不論國情，窮國最終都會達到富國的人均收入。`, `<b>條件趨同</b>：只有儲蓄率、人口增長和生產函數相同的國家，才會走到同一水平。`, `<b>俱樂部趨同</b>：制度相近的國家組成「俱樂部」，成員之間趨同；俱樂部以外的國家可能跌入<b>不趨同陷阱</b>。`], [`<b>Absolute convergence</b>: poorer countries eventually reach rich countries' income per head whatever their characteristics.`, `<b>Conditional convergence</b>: only countries with the same saving rate, population growth and production function reach the same level.`, `<b>Club convergence</b>: countries with similar institutions form a "club" whose members converge; those outside may fall into a <b>non-convergence trap</b>.`]],
        ['p', `新古典理論預測趨同，因為窮國資本少、邊際產出高；內生增長理論則不保證趨同。開放貿易可以加快趨同：資金流向資本稀缺的國家，引入技術，擴大市場。資本輸入國的工資和利潤會改善；已發展國家與進口競爭的行業，則可能承受工資和就業壓力。`, `Neoclassical theory predicts convergence because capital-poor countries have high marginal returns; endogenous theory doesn't guarantee it. Open trade speeds it up by moving capital to where it is scarce, spreading technology and enlarging markets. Capital-importing countries gain wages and investment, while import-competing industries in developed countries may see pressure on wages and jobs.`],
        ['key', `新古典：儲蓄只影響水平，不影響長期增長率。內生：儲蓄和研發可以永久提高增長率。趨同要看制度和開放程度。`, `Neoclassical: saving affects the level, not the long-run growth rate. Endogenous: saving and R&amp;D can raise growth permanently. Convergence depends on institutions and openness.`]
      ]
    }
  ],
  quiz: [
    [`名義 GDP 每年增長 5%，盈利佔 GDP 的比率不變，市盈率每年跌 1%。股市總值每年約增長多少？`, `Nominal GDP grows 5% a year, earnings' share of GDP is constant and the P/E falls 1% a year. Market value grows by about:`, [[`6%`, `6%`], [`4%`, `4%`], [`5%`, `5%`]], 1, `5% + 0% − 1% ≈ 4%。`, `5% + 0% − 1% ≈ 4%.`],
    [`α = 0.3，TFP 增長 1.0%，資本增長 5%，勞動增長 1%。潛在 GDP 增長是多少？`, `α = 0.3, TFP growth 1.0%, capital growth 5% and labour growth 1%. What is potential GDP growth?`, [[`3.2%`, `3.2%`], [`7.0%`, `7.0%`], [`2.5%`, `2.5%`]], 0, `1.0 + 0.3 × 5 + 0.7 × 1 = 3.2%。`, `1.0 + 0.3 × 5 + 0.7 × 1 = 3.2%.`],
    [`按新古典模型，θ = 1.5%，α = 0.25，n = 1%。穩態總產出增長是多少？`, `In the neoclassical model θ = 1.5%, α = 0.25 and n = 1%. What is steady-state growth in total output?`, [[`2.0%`, `2.0%`], [`2.5%`, `2.5%`], [`3.0%`, `3.0%`]], 2, `1.5 ÷ 0.75 + 1 = 3.0%。`, `1.5 ÷ 0.75 + 1 = 3.0%.`],
    [`按新古典理論，儲蓄率上升的長期影響是甚麼？`, `In neoclassical theory, what is the long-run effect of a higher saving rate?`, [[`永久提高增長率`, `A permanently higher growth rate`], [`提高人均產出水平`, `A higher level of output per worker`], [`完全沒有影響`, `No effect at all`]], 1, `增長率只會暫時上升，之後回到穩態。`, `Growth rises only temporarily and then returns to its steady state.`],
    [`資本深化為何不能永久提高人均產出的增長？`, `Why can't capital deepening raise per-worker growth forever?`, [[`資本會完全消失`, `Capital disappears`], [`人口必定減少`, `Population must fall`], [`邊際產出遞減`, `Marginal returns diminish`]], 2, `每多一單位資本，帶來的額外產出愈來愈少。`, `Each extra unit of capital adds less and less output.`],
    [`政府補貼私人研發，最主要的經濟理據是甚麼？`, `What is the main economic case for subsidising private R&amp;D?`, [[`社會回報高於私人回報`, `Social returns exceed private returns`], [`研發沒有任何風險`, `R&amp;D carries no risk for firms`], [`企業不需要專利`, `Firms gain nothing from patents`]], 0, `知識外溢令其他公司受惠，私人投資因此不足。`, `Knowledge spills over to other firms, so private firms underinvest.`],
    [`「只有儲蓄率、人口增長和生產函數相同的國家才會趨同」，這是哪種假說？`, `"Only countries with the same saving rate, population growth and production function converge." Which hypothesis is this?`, [[`絕對趨同`, `Absolute convergence`], [`條件趨同`, `Conditional convergence`], [`俱樂部趨同`, `Club convergence`]], 1, `絕對趨同不設條件；俱樂部趨同看制度是否相近。`, `Absolute convergence has no conditions; club convergence turns on similar institutions.`],
    [`某國大量出口石油後貨幣急升，製造業失去競爭力。這稱為甚麼？`, `After a surge in oil exports a country's currency soars and its manufacturers lose competitiveness. What is this called?`, [[`荷蘭病`, `Dutch disease`], [`資本深化`, `Capital deepening`], [`不趨同陷阱`, `A non-convergence trap`]], 0, `資源出口推高匯率，拖累其他出口行業。`, `Resource exports lift the currency and hurt other exporters.`]
  ],
  terms: [
    [`潛在 GDP`, `Potential GDP`, `不引致通脹壓力下，經濟可以持續達到的最高產出。`, `The highest output an economy can sustain without inflation pressure.`],
    [`全要素生產率`, `Total factor productivity (TFP)`, `不能由資本和勞動增加解釋的產出增長部分，反映技術和效率。`, `Output growth not explained by more capital or labour, reflecting technology and efficiency.`],
    [`資本深化`, `Capital deepening`, `每名工人可用的資本增加。`, `An increase in capital per worker.`],
    [`穩態`, `Steady state`, `產出與資本以相同速度增長、資本產出比率不變的狀態。`, `A state where output and capital grow at the same rate and their ratio is constant.`],
    [`條件趨同`, `Conditional convergence`, `基本條件相同的國家，人均收入最終相同。`, `Countries with the same fundamentals reaching the same income per head.`],
    [`荷蘭病`, `Dutch disease`, `資源出口推高貨幣，令其他行業失去競爭力。`, `Resource exports raising the currency and making other industries uncompetitive.`]
  ]
});
