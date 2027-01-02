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
        ['say', [
          [`小賣部阿姨用一本簿記錄每日賣了甚麼。這是「小數據」，一個人看得完。`,
           `The tuck-shop lady writes down each day's sales in a notebook. That is small data: one person can read it all.`],
          [`如果是全城一百萬人每一次拍卡、每一張照片、每一句留言呢？沒有人看得完，一張試算表也裝不下。這就是<b>大數據</b>。`,
           `What about every card tap, photo and message from a million people? No one could read it and no spreadsheet could hold it. That is <b>big data</b>.`],
          [`用三個問題就可以記住它的特點：有<b>幾多</b>？（數量）來得<b>幾快</b>？（速度）有<b>幾多種</b>？（多樣性）`,
           `Three questions sum it up: <b>how much</b> is there (volume), <b>how fast</b> does it come (velocity), and <b>how many kinds</b> (variety)?`],
          [`為甚麼投資者有興趣？想知道一間快餐店生意好不好，不用等三個月後的業績報告，數一數門外停了多少部車，今天就知道大概。這種「不是來自財務報表」的線索，就是<b>另類數據</b>。`,
           `Why do investors care? To see whether a burger chain is doing well, you need not wait three months for its results: count the cars outside and you have an idea today. Clues like this, not from financial statements, are <b>alternative data</b>.`],
          [`電腦喜歡整齊的表格（結構化）。照片和文字是亂的（非結構化），要先變成數字，例如「停車場有 85 部車」，才可以計算。`,
           `Computers like neat tables, which are structured. Photos and text are messy, or unstructured, and must be turned into numbers first, such as "85 cars in the car park".`]
        ]],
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
        ['st', `逐步計：由停車場照片估計銷售額`, `Step by step: from car-park photos to sales`,
          `數字是簡化的示例。衛星圖片顯示，一間商店今季平均每日有 460 部車，去年同季是 400 部。去年同季銷售額是 2,000 萬元。`,
          `Simplified numbers. Satellite photos show a store with an average of 460 cars a day this quarter against 400 in the same quarter last year, when sales were $20 million.`, [
          [`車輛多了百分之幾？`,
           `By what percentage did the number of cars grow?`,
           `(460 − 400) ÷ 400 = 15%`],
          [`假設每部車帶來的消費不變，銷售額也會多 15%（以萬元計）。`,
           `If each car brings the same spending, sales should be 15% higher too (in units of $10,000).`,
           `2,000 × 1.15 = 2,300`],
          [`市場預期是 2,150 萬元。你的估計高出多少？`,
           `The market expects $21.5 million. How much higher is your estimate?`,
           `2,300 ÷ 2,150 − 1 = 7.0%`]
          ],
          `你的估計比市場高約 7%，可能是機會。但要記住當中的假設：車多了不一定代表買多了，所以要用其他數據（例如信用卡紀錄）核對。`,
          `Your estimate is about 7% above the market's, which may be an opportunity. But remember the assumption: more cars need not mean more spending, so check it against other data such as card records.`],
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
        ['say', [
          [`教小朋友認貓狗有兩種方法。方法一：寫規則，「有鬚、耳朵尖的是貓」。但例外太多，寫不完。`,
           `There are two ways to teach a child cats from dogs. One: write rules, such as "whiskers and pointed ears mean cat". But there are too many exceptions to list.`],
          [`方法二：給他看幾百張照片，每張告訴他是貓還是狗，他自己會找出分別。機器學習就是用第二種方法教電腦。`,
           `Two: show hundreds of photos, each with the answer, and let the child work out the difference. Machine learning teaches computers the second way.`],
          [`<b>監督式</b>：照片有答案（標籤）。<b>非監督式</b>：沒有答案，只叫電腦「把相似的放在一起」。<b>強化</b>：好像訓練小狗，做對了給獎勵，慢慢學會。`,
           `<b>Supervised</b>: the photos come with answers, or labels. <b>Unsupervised</b>: no answers; just "put similar ones together". <b>Reinforcement</b>: like training a puppy, with a treat for getting it right.`],
          [`最大的陷阱是<b>死記硬背</b>。同學把舊試卷的答案全部背熟，做舊卷 100 分，但新卷題目一改就不會做。這叫<b>過度擬合</b>。`,
           `The biggest trap is <b>learning by heart</b>. A pupil memorises every answer in the past papers and gets 100 on those, but is lost when the questions change. That is <b>overfitting</b>.`],
          [`所以要留一份從未看過的試卷，到最後才考一次（測試集）。這份的成績，才是真本事。`,
           `So keep one paper unseen and use it only once, at the very end: the test set. That score shows real ability.`]
        ]],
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
        ['st', `逐步計：為甚麼試得多，一定會「中」？`, `Step by step: why does trying often always "work"?`,
          `你有 20 個完全沒有用的投資策略。每個用 5% 顯著性水平檢驗，即每個有 5% 機會純粹靠運氣「過關」。`,
          `You have 20 investment strategies that are all useless. Each is tested at the 5% level, so each has a 5% chance of passing by pure luck.`, [
          [`平均會有多少個「過關」？`,
           `How many pass on average?`,
           `20 × 5% = 1`],
          [`一個策略<b>不過關</b>的機會。`,
           `The chance that one strategy <b>fails</b>.`,
           `1 − 5% = 95%`],
          [`20 個全部不過關的機會：相乘 20 次。`,
           `The chance that all 20 fail: multiply 20 times.`,
           `0.95^20 = 35.8%`],
          [`最少有一個「過關」的機會。`,
           `The chance that at least one passes.`,
           `1 − 35.8% = 64.2%`]
          ],
          `有約 64% 機會，你會「發現」一個其實沒有用的策略。所以看到漂亮的回測結果，要先問：「你試了多少個？」`,
          `There is a 64% chance of "discovering" a strategy that is in fact useless. So when you see a beautiful back-test, first ask, "How many did you try?"`],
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
        ['say', [
          [`把 AI 想像成一位新來的實習生：閱讀速度極快，從不疲倦，但沒有常識，有時還會很有自信地說錯話。`,
           `Think of AI as a new intern: reads incredibly fast, never tires, but has no common sense and is sometimes confidently wrong.`],
          [`適合交給他的工作：一晚讀完 1,000 份年報，找出哪幾份的語氣變差了；24 小時監察有沒有可疑交易。`,
           `Good jobs for it: read 1,000 annual reports overnight and find the ones whose tone got worse; watch for suspicious trades around the clock.`],
          [`不適合不加檢查就照用的：他寫的報告、他的投資建議。你要核對，因為<b>簽名負責的是你</b>。`,
           `What not to use unchecked: reports it writes and advice it gives. You must verify them, because <b>you are the one who signs</b>.`],
          [`他從舊資料學習，所以也會學到舊資料的壞習慣。如果過去的銀行對某些人不公平，他會以為這樣做是對的。`,
           `It learns from old data, bad habits included. If banks treated some people unfairly in the past, it will think that is the right way.`]
        ]],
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
        ['st', `逐步計：電腦怎樣量度一篇新聞的語氣？`, `Step by step: how does a computer measure the tone of a news story?`,
          `最簡單的方法是數字詞。一篇業績新聞有 200 個詞，其中 12 個是正面詞（例如「增長」），4 個是負面詞（例如「虧損」）。`,
          `The simplest way is to count words. An earnings story has 200 words, 12 of them positive, such as "growth", and 4 negative, such as "loss".`, [
          [`正面詞比負面詞多幾個？`,
           `How many more positive words than negative?`,
           `12 − 4 = 8`],
          [`除以總字數，長短不同的文章才可以比較。`,
           `Divide by the total so that stories of different lengths can be compared.`,
           `8 ÷ 200 = 4%`],
          [`上季同一間公司的文章：180 個詞，15 個正面，3 個負面。`,
           `Last quarter's story on the same company had 180 words, 15 positive and 3 negative.`,
           `(15 − 3) ÷ 180 = 6.7%`],
          [`比較兩季。`,
           `Compare the two quarters.`,
           `4% − 6.7% = −2.7%`]
          ],
          `語氣仍然正面，但比上季差了，值得留意。現代的語言模型會理解整句意思，例如「不再虧損」其實是好消息，比數字詞聰明得多。`,
          `The tone is still positive but weaker than last quarter, which is worth a look. Modern language models read whole sentences and know that "no longer making a loss" is good news, so they do far better than counting words.`],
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
