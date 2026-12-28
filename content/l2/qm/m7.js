/* CFA Level II · Quantitative Methods · LM7 — Big Data Projects (original content) */
IF.addModule({
  id: 'l2qm7',
  intro: [
    `機器學習項目大部分時間花在數據上，而不是模型上。本單元跟隨一個項目由頭到尾：定義問題、清理和轉換數據、探索和建立特徵，再到訓練和評估模型，並比較結構化數據和文本數據的做法。`,
    `Most of the time in a machine learning project goes on data, not models. This module follows a project from start to finish: defining the problem, cleaning and transforming data, exploring it and building features, then training and evaluating the model, for both structured and text data.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`項目步驟和準備數據`, `Project steps and preparing data`],
      blocks: [
        ['p', `大數據常以四個 V 描述：數量（volume）、種類（variety）、速度（velocity）和真確性（veracity）。最後一項在投資上尤其重要，因為來源可能不可靠。`, `Big data is often described by four Vs: volume, variety, velocity and veracity. The last matters especially in investing, because sources may be unreliable.`],
        ['tbl', { head: [[`步驟`, `Step`], [`結構化數據（表格）`, `Structured data (tables)`], [`文本數據`, `Text data`]], rows: [
          ['1', [`定義建模任務`, `Define the modelling task`], [`定義文本問題`, `Formulate the text problem`]],
          ['2', [`收集數據`, `Collect data`], [`收集和整理文本`, `Collect and curate text`]],
          ['3', [`準備和整理數據`, `Prepare and wrangle`], [`準備和整理文本`, `Prepare and wrangle text`]],
          ['4', [`探索數據`, `Explore`], [`探索文本`, `Explore text`]],
          ['5', [`訓練模型`, `Train the model`], [`訓練模型，產生情緒等指標`, `Train the model to give outputs such as sentiment`]]] }],
        ['h3', `準備（清理）`, `Preparation (cleansing)`],
        ['p', `先找出並處理六類錯誤：缺漏、無效（例如出生年份是 2150）、不準確、不一致（例如國家與貨幣不符）、格式不統一，以及重複。`, `First find and fix six kinds of error: incomplete, invalid (a birth year of 2150), inaccurate, inconsistent (country and currency that don't match), non-uniform formats, and duplicates.`],
        ['h3', `整理（預處理）`, `Wrangling (preprocessing)`],
        ['ul', [`<b>轉換</b>：抽取（由出生日期得出年齡）、合併、篩選列、選擇欄，以及轉換類型。`, `<b>離群值</b>：<b>修剪</b>（trimming）是刪除極端值；<b>縮尾</b>（winsorization）是以指定界線的數值取代極端值。`, `<b>縮放</b>：令不同單位的特徵可以比較。`], [`<b>Transformation</b>: extraction (age from date of birth), aggregation, filtering rows, selecting columns and converting types.`, `<b>Outliers</b>: <b>trimming</b> deletes extreme values; <b>winsorization</b> replaces them with the value at a chosen limit.`, `<b>Scaling</b>: puts features in different units on a comparable footing.`]],
        ['f', [`正規化 = (X − 最小值) ÷ (最大值 − 最小值)；標準化 = (X − 平均值) ÷ 標準差`, `Normalisation = (X − min) ÷ (max − min); standardisation = (X − mean) ÷ standard deviation`], `正規化的結果介乎 0 與 1，但受離群值影響；標準化較不受離群值影響，但假設數據接近常態`, `Normalised values lie between 0 and 1 but are sensitive to outliers; standardisation is less so but assumes roughly normal data`],
        ['ex', `例子：兩種縮放`, `Example: two ways to scale`, `某特徵的最小值是 10、最大值是 60、平均值是 30、標準差是 10。數值 45 經正規化後 = 35 ÷ 50 = 0.70；經標準化後 = 15 ÷ 10 = 1.5。`, `A feature has a minimum of 10, a maximum of 60, a mean of 30 and a standard deviation of 10. The value 45 normalises to 35 ÷ 50 = 0.70 and standardises to 15 ÷ 10 = 1.5.`],
        ['key', `五個步驟：定義、收集、準備和整理、探索、訓練。先清理錯誤，再轉換、處理離群值和縮放。有離群值時用標準化較穩妥。`, `Five steps: define, collect, prepare and wrangle, explore, train. Clean errors first, then transform, treat outliers and scale. Standardisation is safer when there are outliers.`]
      ]
    },
    {
      id: 'l2',
      title: [`文本數據和特徵工程`, `Text data and feature engineering`],
      blocks: [
        ['p', `文本要變成電腦可以計算的形式。<b>清理</b>階段移除 HTML 標籤、多餘標點、數字和空白；有意義的符號（例如百分號、貨幣）會改為註記，例如 <b>/percentSign/</b>。之後把文字分拆成詞（tokenization），再作<b>規範化</b>：`, `Text must be turned into something a computer can calculate with. <b>Cleansing</b> removes HTML tags, stray punctuation, numbers and white space; meaningful symbols, such as percent and currency signs, become annotations like <b>/percentSign/</b>. The text is then split into tokens and <b>normalised</b>:`],
        ['ul', [`<b>小寫化</b>：令 Market 和 market 視為同一個詞。`, `<b>移除停用詞</b>：例如 the、is，對意思沒有幫助。`, `<b>詞幹提取</b>（stemming）：按規則切走字尾，analyzing 變成 analyz；快，但可能不是真正的詞。`, `<b>詞形還原</b>（lemmatization）：還原成字典形式，analyzing 變成 analyze；較準確，但較慢。`],
               [`<b>Lowercasing</b>: so Market and market count as one word.`, `<b>Removing stop words</b>: words such as the and is add no meaning.`, `<b>Stemming</b>: cuts endings by rule, turning analyzing into analyz; fast, but the result may not be a word.`, `<b>Lemmatization</b>: returns the dictionary form, turning analyzing into analyze; more accurate but slower.`]],
        ['p', `結果是<b>詞袋</b>（bag of words）：一組詞，不理會次序。再把每份文件列成一行、每個詞列成一欄，就得到<b>文件詞矩陣</b>（document term matrix）。想保留部分次序，可以用 <b>n-gram</b>，例如把 stock_market 當作一個詞組（bigram）。`, `The result is a <b>bag of words</b>: the set of tokens, ignoring order. Put each document in a row and each token in a column and you have a <b>document term matrix</b>. To keep some word order use <b>n-grams</b>, treating a phrase such as stock_market as one bigram.`],
        ['h3', `探索、選擇和建立特徵`, `Exploring, selecting and engineering features`],
        ['p', `<b>探索性分析</b>以直方圖、箱形圖、散點圖和相關係數了解數據；文本則看詞頻和文字雲。<b>特徵選擇</b>只留下有用的特徵，減少雜訊和過度配適。<b>特徵工程</b>由現有特徵建立更好的特徵，例如把債務和 EBITDA 合成槓桿比率，或以<b>獨熱編碼</b>（one-hot encoding）把類別變成虛擬變數。`, `<b>Exploratory analysis</b> uses histograms, box plots, scatterplots and correlations to understand the data; for text, word counts and word clouds. <b>Feature selection</b> keeps only useful features, cutting noise and overfitting. <b>Feature engineering</b> builds better ones from what exists, such as a leverage ratio from debt and EBITDA, or dummies from a category by <b>one-hot encoding</b>.`],
        ['p', `在文本中，太常見和太罕見的詞通常都沒有幫助。常用的篩選方法有：`, `In text, words that are too common or too rare rarely help. Common ways to filter include:`],
        ['ul', [`<b>詞頻和文件頻率</b>：刪去幾乎每份文件都有，或極少出現的詞。`, `<b>卡方檢驗</b>：找出與某一類別（例如正面消息）特別相關的詞。`, `<b>互信息</b>（mutual information）：接近 0 代表該詞在各類別出現得差不多，沒有分辨能力；接近 1 代表集中在一個類別。`],
               [`<b>Term and document frequency</b>: drop words in nearly every document or hardly any.`, `<b>Chi-square test</b>: finds words especially associated with one class, such as positive news.`, `<b>Mutual information</b>: near 0 means a word is spread evenly over classes and doesn't discriminate; near 1 means it is concentrated in one.`]],
        ['key', `文本流程：清理 → 分詞 → 規範化 → 詞袋 → 文件詞矩陣。特徵選擇是減少，特徵工程是創造；兩者都是為了提高模型在新數據上的表現。`, `Text flows from cleansing to tokens, normalisation, bag of words and document term matrix. Feature selection removes, feature engineering creates; both aim to improve performance on new data.`]
      ]
    },
    {
      id: 'l3',
      title: [`訓練和評估模型`, `Training and evaluating the model`],
      blocks: [
        ['p', `訓練有三個步驟：<b>選擇方法</b>（看有沒有標籤、數據類型和規模）、<b>評估表現</b>和<b>調校</b>。如果類別嚴重不平衡，例如 98% 的債券沒有違約，模型只要全部估「不違約」就有 98% 準確率，卻毫無用處。可以對少數類別過度抽樣，或對多數類別抽樣不足。`, `Training has three steps: <b>choosing a method</b> (by labels, data type and size), <b>evaluating performance</b> and <b>tuning</b>. With badly unbalanced classes, say 98% of bonds not defaulting, a model that always says "no default" is 98% accurate and useless. Oversample the minority class or undersample the majority.`],
        ['p', `分類模型以<b>混淆矩陣</b>評估：`, `Classification models are judged with a <b>confusion matrix</b>:`],
        ['tbl', { head: [[`預測`, `Predicted`], [`實際違約`, `Actual default`], [`實際沒有違約`, `Actual no default`]], rows: [[[`違約`, `Default`], [`真陽性 TP = 84`, `True positive TP = 84`], [`假陽性 FP = 16（第一類錯誤）`, `False positive FP = 16 (Type I)`]], [[`沒有違約`, `No default`], [`假陰性 FN = 36（第二類錯誤）`, `False negative FN = 36 (Type II)`], [`真陰性 TN = 164`, `True negative TN = 164`]]] }],
        ['f', [`精確率 P = TP ÷ (TP + FP)；召回率 R = TP ÷ (TP + FN)；準確率 = (TP + TN) ÷ 總數；F1 = 2PR ÷ (P + R)`, `Precision P = TP ÷ (TP + FP); recall R = TP ÷ (TP + FN); accuracy = (TP + TN) ÷ total; F1 = 2PR ÷ (P + R)`]],
        ['ex', `例子：讀出混淆矩陣`, `Example: reading the matrix`, `精確率 = 84 ÷ 100 = 84%；召回率 = 84 ÷ 120 = 70%；準確率 = 248 ÷ 300 = 82.7%；F1 = 2 × 0.84 × 0.70 ÷ 1.54 = 76.4%。對貸款人而言，漏掉違約者的代價很高，所以 70% 的召回率可能比 84% 的精確率更值得關注。`, `Precision = 84 ÷ 100 = 84%; recall = 84 ÷ 120 = 70%; accuracy = 248 ÷ 300 = 82.7%; F1 = 2 × 0.84 × 0.70 ÷ 1.54 = 76.4%. Missing a defaulter is costly to a lender, so the 70% recall may matter more than the 84% precision.`],
        ['w', 'confm', {}],
        ['p', `<b>ROC 曲線</b>顯示不同門檻下，真陽性率與假陽性率的取捨。曲線下面積（<b>AUC</b>）愈接近 1 愈好；0.5 等於隨機猜測。預測連續數值時，則用 RMSE。`, `The <b>ROC curve</b> shows the trade-off between the true and false positive rates at different cutoffs. The area under it (<b>AUC</b>) is better the closer to 1; 0.5 is random guessing. For continuous targets, use RMSE.`],
        ['p', `<b>調校</b>是在偏差與方差之間找平衡。以<b>網格搜尋</b>（grid search）試遍不同的超參數組合，再看驗證樣本的誤差。訓練誤差高，是配適不足；訓練誤差低但驗證誤差高，是過度配適。`, `<b>Tuning</b> balances bias and variance. A <b>grid search</b> tries combinations of hyperparameters and compares errors on the validation sample. High training error means underfitting; low training but high validation error means overfitting.`],
        ['key', `類別不平衡時，不要只看準確率。假陽性代價高看精確率，假陰性代價高看召回率，兩者兼顧看 F1。AUC 接近 1 最好，0.5 等於亂猜。`, `Don't rely on accuracy with unbalanced classes. Use precision when false positives are costly, recall when false negatives are, and F1 for both. An AUC near 1 is best; 0.5 is guessing.`]
      ]
    }
  ],
  quiz: [
    [`數據表中，某人的國家是日本，貨幣卻是巴西雷亞爾。這屬於哪類錯誤？`, `A record shows the country as Japan and the currency as the Brazilian real. What type of error is it?`, [[`不一致`, `Inconsistency`], [`重複`, `Duplication`], [`缺漏`, `Incompleteness`]], 0, `兩個欄位互相矛盾。`, `Two fields contradict each other.`],
    [`把高於第 95 百分位的數值全部改為第 95 百分位的數值，稱為甚麼？`, `Replacing every value above the 95th percentile with the 95th percentile value is called what?`, [[`修剪`, `Trimming`], [`標準化`, `Standardisation`], [`縮尾`, `Winsorization`]], 2, `修剪是刪除，縮尾是取代。`, `Trimming deletes; winsorization replaces.`],
    [`特徵的最小值 20、最大值 100。數值 40 正規化後是多少？`, `A feature has a minimum of 20 and a maximum of 100. What does 40 normalise to?`, [[`0.40`, `0.40`], [`0.25`, `0.25`], [`0.50`, `0.50`]], 1, `(40 − 20) ÷ 80 = 0.25。`, `(40 − 20) ÷ 80 = 0.25.`],
    [`把 “analyzing” 變成字典形式 “analyze”，稱為甚麼？`, `Turning "analyzing" into its dictionary form "analyze" is called what?`, [[`詞形還原`, `Lemmatization`], [`詞幹提取`, `Stemming`], [`分詞`, `Tokenization`]], 0, `詞幹提取會按規則切成 “analyz”。`, `Stemming would cut it by rule to "analyz".`],
    [`TP = 45、FP = 5、FN = 30、TN = 120。精確率和召回率分別是多少？`, `TP = 45, FP = 5, FN = 30 and TN = 120. What are precision and recall?`, [[`60% 和 90%`, `60% and 90%`], [`90% 和 60%`, `90% and 60%`], [`82.5% 和 60%`, `82.5% and 60%`]], 1, `45 ÷ 50 = 90%；45 ÷ 75 = 60%。`, `45 ÷ 50 = 90%; 45 ÷ 75 = 60%.`],
    [`某詞在正面和負面新聞出現得同樣頻密。它的互信息應是多少？`, `A word appears equally often in positive and negative news. What should its mutual information be?`, [[`接近 1`, `Close to 1`], [`接近 100`, `Close to 100`], [`接近 0`, `Close to 0`]], 2, `它不能幫助分辨類別。`, `It doesn't help tell the classes apart.`],
    [`模型的 AUC 是 0.50。這代表甚麼？`, `A model has an AUC of 0.50. What does this mean?`, [[`與隨機猜測一樣`, `It is no better than guessing`], [`完美分類`, `It classifies perfectly`], [`一半預測是真陽性`, `Half its calls are true positives`]], 0, `AUC 愈接近 1 愈好。`, `An AUC closer to 1 is better.`],
    [`1,000 隻債券中只有 15 隻違約。評估違約模型時，為何不應只看準確率？`, `Only 15 of 1,000 bonds default. Why shouldn't a default model be judged on accuracy alone?`, [[`準確率不能計算`, `Accuracy can't be calculated`], [`全部估不違約也有 98.5%`, `Always saying "no default" scores 98.5%`], [`準確率只適用於迴歸`, `Accuracy applies only to regression`]], 1, `類別不平衡時，準確率會誤導。`, `Accuracy misleads when classes are unbalanced.`]
  ],
  terms: [
    [`數據整理`, `Data wrangling`, `轉換、處理離群值和縮放數據，令它可用於建模。`, `Transforming, treating outliers and scaling data so it is ready for modelling.`],
    [`縮尾`, `Winsorization`, `以指定界線的數值取代極端值。`, `Replacing extreme values with the value at a chosen limit.`],
    [`文件詞矩陣`, `Document term matrix`, `每行是一份文件、每欄是一個詞的矩陣。`, `A matrix with a document in each row and a token in each column.`],
    [`特徵工程`, `Feature engineering`, `由現有特徵建立更有用的新特徵。`, `Creating more useful features from existing ones.`],
    [`召回率`, `Recall`, `實際陽性之中，被正確找出的比例。`, `The share of actual positives correctly identified.`],
    [`精確率`, `Precision`, `預測為陽性之中，真正陽性的比例。`, `The share of predicted positives that are truly positive.`],
    [`F1 分數`, `F1 score`, `精確率和召回率的調和平均數。`, `The harmonic mean of precision and recall.`]
  ]
});
