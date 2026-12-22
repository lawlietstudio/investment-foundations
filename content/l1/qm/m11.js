/* CFA Level I · Quantitative Methods · LM11 — Introduction to Financial Data Science (original content) */
IF.addModule({
  id: 'qm11',
  intro: [
    `數據和運算能力的急速增長，改變了投資業收集資訊、作出決定和服務客戶的方式。本單元介紹大數據的特點和來源、機器學習的主要類別和常見陷阱，以及人工智能在投資管理和金融科技上的應用與限制。`,
    `The rapid growth of data and computing power has changed how the investment industry gathers information, makes decisions and serves clients. This module covers what big data is and where it comes from, the main kinds of machine learning and their common traps, and how artificial intelligence is used in investment management and fintech, along with its limits.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`大數據與另類數據`, `Big data and alternative data`],
      blocks: [
        ['p', `金融科技（fintech）泛指以科技推動的金融服務創新，例如網上銀行、流動支付、智能投顧和數據分析。它的核心燃料是大數據（big data）：規模和複雜程度超出傳統工具處理能力的數據。大數據通常用三個 V 描述，另加兩個常見的考慮：`,
              `Fintech broadly means technology-driven innovation in financial services, such as online banking, mobile payments, robo-advisers and data analytics. Its core fuel is big data: data too large and complex for traditional tools. Big data is usually described by three Vs, with two more often added:`],
        ['ul', [`<b>數量</b>（volume）：數據的規模，由 GB 到 TB 甚至更大。`,
                `<b>速度</b>（velocity）：數據產生和需要處理的速度，例如實時的成交數據。`,
                `<b>多樣性</b>（variety）：數據的種類，由表格到文字、圖片和聲音。`,
                `<b>真確性</b>（veracity）和<b>價值</b>（value）：數據是否可靠，以及能否帶來有用的見解。`],
              [`<b>Volume</b>: the sheer amount of data, from gigabytes to terabytes and beyond.`,
               `<b>Velocity</b>: how fast data arrive and must be processed, such as real-time trade data.`,
               `<b>Variety</b>: the kinds of data, from tables to text, images and sound.`,
               `<b>Veracity</b> and <b>value</b>: whether the data can be trusted, and whether they yield useful insight.`]],
        ['tbl', {
          head: [[`數據類別`, `Kind of data`], [`例子`, `Examples`]],
          rows: [
            [[`傳統數據`, `Traditional data`], [`財務報表、股價和成交量、經濟統計`, `Financial statements, prices and volumes, economic statistics`]],
            [[`另類數據：由個人產生`, `Alternative data from individuals`], [`社交媒體帖子、產品評價、網上搜尋紀錄`, `Social media posts, product reviews, web searches`]],
            [[`另類數據：由商業程序產生`, `Alternative data from business processes`], [`信用卡交易、供應鏈和物流數據、企業營運紀錄`, `Card transactions, supply chain and shipping data, corporate operating records`]],
            [[`另類數據：由感應器產生`, `Alternative data from sensors`], [`衛星圖片、手機定位、物聯網裝置`, `Satellite images, phone geolocation, Internet of Things devices`]]
          ]
        }],
        ['p', `按格式，數據可以分為結構化數據（structured data，例如整齊的表格）、半結構化數據（例如 JSON 或網頁）和非結構化數據（unstructured data，例如文字、圖片和錄音）。非結構化數據要先轉換成結構化的形式，才可以用於模型。`,
              `By format, data are structured (tidy tables), semi-structured (such as JSON or web pages) or unstructured (text, images, recordings). Unstructured data must be turned into a structured form before a model can use them.`],
        ['ex', `例子：在業績公佈前估計銷售額`, `Example: estimating sales before results come out`,
              `分析員用衛星圖片數算大型零售商停車場的車輛，再配合匿名的信用卡交易數據，在公司公佈季度業績前估計銷售額。如果估計明顯高於市場預期，就可能提早發現投資機會。`,
              `An analyst counts cars in a big retailer's parking lots from satellite images and combines this with anonymised card transaction data to estimate sales before the company reports its quarter. An estimate well above market expectations could flag an opportunity early.`],
        ['dev', `把數據變成可用的資料，通常要經過收集、清理（處理缺失值、錯誤和重複）、儲存、搜尋和傳送幾個步驟，真正建模所佔的時間往往最少。另類數據還要查清來源是否合法、有沒有涉及個人私隱，以及會否包含重大非公開資料。`,
               `Turning raw data into something usable means capturing, cleaning (handling missing values, errors and duplicates), storing, searching and transferring it, and the modelling itself often takes the least time. With alternative data you must also confirm that the source is lawful, that no personal privacy is breached, and that no material non-public information is involved.`],
        ['key', `大數據的特點是數量、速度和多樣性；另類數據來自個人、商業程序和感應器，非結構化數據要先處理才可以使用。`,
                `Big data is marked by volume, velocity and variety; alternative data come from individuals, business processes and sensors, and unstructured data need processing before use.`]
      ]
    },
    {
      id: 'l2',
      title: [`機器學習`, `Machine learning`],
      blocks: [
        ['p', `機器學習（machine learning，ML）是讓電腦從數據中自行找出規律，而不是由人寫下每一條規則。與傳統統計方法比較，機器學習對數據分佈的假設較少，可以處理大量變數和複雜的非線性關係，但結果往往較難解釋。`,
              `Machine learning (ML) lets a computer find patterns in data by itself instead of following rules a person writes down. Compared with traditional statistics, it makes fewer assumptions about the data's distribution and can handle many variables and complex nonlinear relations, but its results are often harder to explain.`],
        ['tbl', {
          head: [[`類別`, `Type`], [`做法`, `How it works`], [`投資上的例子`, `Investment examples`]],
          rows: [
            [[`監督式學習`, `Supervised learning`], [`用已有答案（標籤）的數據訓練，預測新數據的答案；目標是數值叫迴歸，是類別叫分類`, `Trains on data with known answers (labels) to predict answers for new data; regression for numbers, classification for categories`], [`預測借款人會否違約、預測盈利`, `Predicting loan defaults, forecasting earnings`]],
            [[`非監督式學習`, `Unsupervised learning`], [`數據沒有標籤，由演算法自行找出結構，例如分群和降維`, `No labels; the algorithm finds structure itself, such as clusters or fewer dimensions`], [`按回報表現把股票分群，不依賴行業分類`, `Grouping stocks by return behaviour rather than industry labels`]],
            [[`深度學習`, `Deep learning`], [`多層神經網絡，擅長處理圖片、文字和聲音`, `Many-layered neural networks, strong with images, text and sound`], [`分析衛星圖片、理解新聞內容`, `Reading satellite images, understanding news`]],
            [[`強化學習`, `Reinforcement learning`], [`在環境中嘗試不同行動，按得到的獎勵學習最佳策略`, `Tries actions in an environment and learns the best policy from the rewards`], [`把大額交易拆細執行，減少市場衝擊`, `Splitting large orders to reduce market impact`]]
          ]
        }],
        ['h3', `過度擬合`, `Overfitting`],
        ['p', `機器學習最常見的陷阱是過度擬合（overfitting）：模型太複雜，連訓練數據中的隨機雜訊也「學會」了，在訓練數據上表現極好，對新數據卻預測得很差。相反，模型太簡單、連真正的規律也捕捉不到，就是擬合不足（underfitting）。`,
              `Machine learning's most common trap is overfitting: a model so complex that it also learns the random noise in its training data, performing superbly there and badly on new data. The opposite, a model too simple to capture even the real pattern, is underfitting.`],
        ['p', `為了檢查模型能否應用於新數據，通常把數據分成三份：訓練集（training set）用來估計模型，驗證集（validation set）用來調校和選擇模型，測試集（test set）只在最後用一次，評估模型在未見過的數據上的表現。數據不多時，可以用交叉驗證（cross-validation）輪流把不同部分留作驗證。`,
              `To check that a model will work on new data, the data are usually split three ways: a training set to fit the model, a validation set to tune and choose it, and a test set, used only once at the end, to judge performance on unseen data. With little data, cross-validation takes turns holding out different parts for validation.`],
        ['w', 'sort', {
          cats: [[`監督式學習`, `Supervised`], [`非監督式學習`, `Unsupervised`], [`強化學習`, `Reinforcement`]],
          items: [
            { t: [`用過去有標明是否違約的貸款數據，預測新申請人會否違約`, `Predicting whether new applicants will default from past loans marked as defaulted or not`], c: 0, x: [`數據有標籤（違約與否），而且是分類問題。`, `The data have labels (default or not) and it is a classification task.`] },
            { t: [`把 500 隻股票按回報走勢自動分成幾群`, `Sorting 500 stocks into groups by their return patterns`], c: 1, x: [`沒有預先給定的答案，由演算法自行分群。`, `There are no given answers; the algorithm forms the groups itself.`] },
            { t: [`交易程式嘗試不同的落單方式，按執行成本調整策略`, `A trading program tries order tactics and adjusts to the execution costs it gets`], c: 2, x: [`由行動和回饋（獎勵）中學習。`, `It learns from actions and feedback (rewards).`] },
            { t: [`用分析員過去的預測和實際結果，預測下季盈利`, `Forecasting next quarter's earnings from past forecasts and actual results`], c: 0, x: [`有已知答案的數值預測，屬迴歸。`, `A numerical prediction trained on known answers: regression.`] },
            { t: [`把 100 個經濟指標濃縮成幾個主要因素`, `Condensing 100 economic indicators into a few main factors`], c: 1, x: [`這是降維，不需要標籤。`, `This is dimension reduction and needs no labels.`] }
          ]
        }],
        ['warn', `在同一組數據上反覆試驗，直到找到「有效」的策略（數據窺探，data snooping）。試得夠多，總會碰巧找到在歷史數據上表現出色的規律；必須用從未用過的數據測試，才知道它是否真的有效。`,
                 `Trying strategy after strategy on the same data until one "works" (data snooping). Try enough and you will stumble on a pattern that shone in the past by chance; only data never used before can show whether it really works.`],
        ['key', `監督式學習有標籤，用於迴歸和分類；非監督式學習沒有標籤，用於分群和降維；要防止過度擬合，模型必須在未見過的數據上測試。`,
                `Supervised learning uses labels, for regression and classification; unsupervised learning has none, for clustering and dimension reduction; to guard against overfitting, test on data the model has never seen.`]
      ]
    },
    {
      id: 'l3',
      title: [`人工智能在投資管理上的應用`, `Artificial intelligence in investment management`],
      blocks: [
        ['p', `人工智能（artificial intelligence，AI）是指電腦系統執行通常需要人類智能的工作，例如理解語言、辨認圖像和作出判斷。近年的生成式人工智能（generative AI），例如大型語言模型，更可以撰寫文字、總結文件和編寫程式。`,
              `Artificial intelligence (AI) is computer systems doing work that normally needs human intelligence, such as understanding language, recognising images and making judgments. Recent generative AI, such as large language models, can also write text, summarise documents and write code.`],
        ['tbl', {
          head: [[`應用`, `Application`], [`做法`, `What it does`]],
          rows: [
            [[`自然語言處理與文本分析`, `Natural language processing and text analytics`], [`分析新聞、業績電話會議和監管文件的語氣和內容，量度市場情緒，或找出年報措辭的變化`, `Reads news, earnings calls and filings for tone and content, measures sentiment, spots changes in annual report wording`]],
            [[`智能投顧`, `Robo-advisers`], [`以網上問卷了解客戶，再自動建立和重新平衡低成本的組合`, `Profiles clients online, then builds and rebalances low-cost portfolios automatically`]],
            [[`演算法交易`, `Algorithmic trading`], [`由程式按規則自動落單，例如把大額交易拆細，減少市場衝擊`, `Programs place orders by rule, such as slicing large trades to limit market impact`]],
            [[`風險管理`, `Risk management`], [`實時監察組合風險、模擬情景、偵測欺詐和洗錢活動`, `Monitors risk in real time, runs scenarios, detects fraud and money laundering`]],
            [[`信貸評估`, `Credit assessment`], [`結合另類數據評估缺乏信貸紀錄的借款人`, `Uses alternative data to assess borrowers with little credit history`]],
            [[`研究與編程輔助`, `Research and coding help`], [`總結研究報告、草擬分析、編寫和檢查程式碼`, `Summarises research, drafts analysis, writes and reviews code`]]
          ]
        }],
        ['h3', `限制與風險`, `Limits and risks`],
        ['ul', [`<b>數據質素</b>：模型只會和數據一樣好；有偏差或錯誤的數據會產生有偏差或錯誤的結果。`,
                `<b>難以解釋</b>：複雜模型像「黑盒」，難以向客戶和監管機構解釋決定的理由。`,
                `<b>偏見與公平</b>：模型可能學到歷史數據中的歧視，例如在信貸審批中不公平地對待某些群體。`,
                `<b>模型漂移</b>：市場環境改變後，過去學到的規律可能不再成立。`,
                `<b>生成內容出錯</b>：大型語言模型可能寫出看似可信、實際錯誤的內容，必須核實。`,
                `<b>集體行為</b>：很多機構使用相似的模型和數據，可能令交易方向趨同，放大市場波動。`],
              [`<b>Data quality</b>: a model is only as good as its data; biased or wrong data give biased or wrong results.`,
               `<b>Explainability</b>: complex models act like black boxes, making their decisions hard to explain to clients and regulators.`,
               `<b>Bias and fairness</b>: a model can learn discrimination present in historical data, treating some groups unfairly in credit decisions, for example.`,
               `<b>Model drift</b>: when markets change, patterns learned in the past may stop holding.`,
               `<b>Generated errors</b>: large language models can produce plausible but wrong content, which must be checked.`,
               `<b>Herding</b>: many firms using similar models and data can push trades the same way and amplify market swings.`]],
        ['ca', `加拿大金融機構監管機構（OSFI）在 2025 年 9 月發佈新版《指引 E-23：模型風險管理》，2027 年 5 月 1 日生效，適用於所有聯邦監管的金融機構，並特別說明如何應用在人工智能和機器學習模型上：機構要識別所用的模型、按風險評級管理，第三方提供的模型也包括在內。`,
               `Canada's Office of the Superintendent of Financial Institutions (OSFI) issued its revised Guideline E-23, Model Risk Management, in September 2025. It takes effect on May 1, 2027 for all federally regulated financial institutions and spells out how it applies to AI and machine learning models: institutions must identify the models they use and manage them according to their risk rating, including models supplied by third parties.`],
        ['p', `使用人工智能不會減輕投資專業人士的責任。CFA 協會的專業行為準則要求投資建議有合理和充分的依據；如果依賴模型，就要了解模型的主要假設和限制，並對結果作出獨立判斷。`,
              `Using AI does not reduce an investment professional's responsibility. The CFA Institute Standards of Professional Conduct require a reasonable and adequate basis for investment recommendations; relying on a model means understanding its main assumptions and limits and applying independent judgment to its output.`],
        ['key', `人工智能廣泛用於文本分析、智能投顧、交易、風險管理和研究；但數據質素、可解釋性、偏見和模型漂移都是真實的風險，專業人士仍要為結果負責。`,
                `AI is widely used in text analysis, robo-advice, trading, risk management and research; but data quality, explainability, bias and model drift are real risks, and professionals remain responsible for the results.`]
      ]
    }
  ],
  quiz: [
    [`大數據的三個 V 是甚麼？`, `What are the three Vs of big data?`,
      [[`數量、速度和多樣性`, `Volume, velocity and variety`], [`價值、波動和可見度`, `Value, volatility and visibility`], [`有效性、遠見和速度`, `Validity, vision and velocity`]], 0,
      `數量（volume）、速度（velocity）和多樣性（variety）。`, `Volume, velocity and variety.`],
    [`停車場的衛星圖片屬於哪一類數據？`, `Satellite images of parking lots are…`,
      [[`由感應器產生的另類數據`, `alternative data from sensors`], [`來自財務報表的傳統數據`, `traditional data from financial statements`], [`交易所提供的結構化數據`, `structured data from an exchange feed`]], 0,
      `衛星和其他感應器是另類數據的重要來源。`, `Satellites and other sensors are a major source of alternative data.`],
    [`以下哪一項是非結構化數據？`, `Which of these is unstructured data?`,
      [[`每日收市價的表格`, `A table of daily closing prices`], [`業績電話會議的文字紀錄`, `The text of an earnings call transcript`], [`數據庫中的公司資產負債表`, `A balance sheet stored in a database`]], 1,
      `文字沒有預先定義的表格結構，要先處理才可以用於模型。`, `Text has no predefined table structure and needs processing before modelling.`],
    [`用過去標明是否違約的貸款數據，預測新借款人會否違約，屬於甚麼？`, `Predicting whether new borrowers will default, using past loans labelled by outcome, is…`,
      [[`非監督式學習（分群）`, `unsupervised learning (clustering)`], [`強化學習`, `reinforcement learning`], [`監督式學習（分類）`, `supervised learning (classification)`]], 2,
      `數據有標籤，目標是類別，所以是監督式學習中的分類。`, `The data are labelled and the target is a category, so it is supervised classification.`],
    [`在沒有預設標籤的情況下，按回報走勢把股票分群，屬於甚麼？`, `Grouping stocks by return patterns with no predefined labels is…`,
      [[`非監督式學習`, `unsupervised learning`], [`監督式學習`, `supervised learning`], [`強化學習`, `reinforcement learning`]], 0,
      `沒有標籤、由演算法自行找出結構，是非監督式學習。`, `With no labels and the algorithm finding structure itself, it is unsupervised.`],
    [`一個模型在訓練數據上表現極好，在新數據上卻很差，最可能的問題是甚麼？`, `A model does superbly on its training data but badly on new data. The likeliest problem is…`,
      [[`擬合不足`, `underfitting`], [`過度擬合`, `overfitting`], [`數據太少雜訊`, `too little noise in the data`]], 1,
      `模型把訓練數據的雜訊也學了，不能推廣到新數據。`, `It learned the training data's noise and does not generalise.`],
    [`自然語言處理在投資上的典型用途是甚麼？`, `What is a typical investment use of natural language processing?`,
      [[`按現金流計算債券的存續期`, `Computing a bond's duration from its cash flows`], [`量度新聞和業績會議的情緒`, `Measuring sentiment in news and earnings calls`], [`以迴歸估計股票的 β`, `Estimating a stock's beta with a regression`]], 1,
      `自然語言處理分析文字，例如判斷語氣是正面還是負面。`, `NLP analyses text, for example judging whether its tone is positive or negative.`],
    [`在投資決定中使用複雜的機器學習模型，主要風險是甚麼？`, `What is a key risk of using complex machine learning models in investment decisions?`,
      [[`難以解釋，而且可能學到數據中的偏見`, `They are hard to explain and may learn biases in data`], [`它們需要的數據一定比迴歸少`, `They always need less data than a regression does`], [`它們不能處理任何非線性的關係`, `They cannot handle any kind of nonlinear relation`]], 0,
      `黑盒問題和數據偏見是機器學習在投資應用上的主要風險。`, `Black-box opacity and bias in the data are the main risks in investment use.`]
  ],
  terms: [
    [`金融科技`, `Fintech`, `以科技推動的金融服務創新。`, `Technology-driven innovation in financial services.`],
    [`大數據`, `Big data`, `數量大、速度快、種類多，超出傳統工具處理能力的數據。`, `Data too large, fast and varied for traditional tools.`],
    [`另類數據`, `Alternative data`, `財務報表和市場數據以外的數據，例如衛星圖片和交易紀錄。`, `Data beyond financial statements and market data, such as satellite images and transaction records.`],
    [`結構化數據`, `Structured data`, `以固定欄位整齊排列的數據，例如表格。`, `Data organised in fixed fields, such as tables.`],
    [`非結構化數據`, `Unstructured data`, `沒有固定格式的數據，例如文字、圖片和聲音。`, `Data with no set format, such as text, images and sound.`],
    [`機器學習`, `Machine learning`, `讓電腦從數據中自行找出規律的方法。`, `Methods that let computers find patterns in data by themselves.`],
    [`監督式學習`, `Supervised learning`, `用有標籤的數據訓練模型，預測新數據的答案。`, `Training on labelled data to predict answers for new data.`],
    [`非監督式學習`, `Unsupervised learning`, `在沒有標籤的數據中找出結構，例如分群。`, `Finding structure in unlabelled data, such as clusters.`],
    [`深度學習`, `Deep learning`, `使用多層神經網絡的機器學習。`, `Machine learning with many-layered neural networks.`],
    [`強化學習`, `Reinforcement learning`, `透過行動和獎勵學習最佳策略。`, `Learning the best policy through actions and rewards.`],
    [`過度擬合`, `Overfitting`, `模型連訓練數據的雜訊也學了，對新數據預測差。`, `A model learning its training data's noise, so it predicts new data badly.`],
    [`交叉驗證`, `Cross-validation`, `輪流把不同部分數據留作驗證，評估模型的方法。`, `Judging a model by taking turns holding out different parts of the data.`],
    [`數據窺探`, `Data snooping`, `在同一組數據上反覆試驗，直到碰巧找到有效的結果。`, `Testing repeatedly on the same data until something works by chance.`],
    [`自然語言處理`, `Natural language processing (NLP)`, `讓電腦理解和分析人類語言的技術。`, `Technology that lets computers understand and analyse human language.`],
    [`智能投顧`, `Robo-adviser`, `以演算法自動提供投資建議和管理組合的服務。`, `A service that gives advice and manages portfolios by algorithm.`],
    [`演算法交易`, `Algorithmic trading`, `由電腦程式按規則自動落單交易。`, `Trading by computer programs that place orders by rule.`],
    [`生成式人工智能`, `Generative AI`, `可以產生文字、圖片或程式碼等新內容的人工智能。`, `AI that produces new content such as text, images or code.`]
  ]
});
