/* CFA Level II · Quantitative Methods · LM6 — Machine Learning (original content) */
IF.addModule({
  id: 'l2qm6',
  intro: [
    `機器學習讓電腦由數據中找出規律，不必預先寫明關係的形式。本單元說明三大類學習方式、怎樣避免過度配適，以及各種常用演算法適合解決甚麼問題。重點是選對工具，而不是推導公式。`,
    `Machine learning lets a computer find patterns in data without the form of the relationship being written down first. This module covers the main types of learning, how to avoid overfitting, and which common algorithms suit which problems. The point is choosing the right tool, not deriving formulas.`
  ],
  lessons: [
    {
      id: 'l1',
      title: [`學習的類型和過度配適`, `Types of learning and overfitting`],
      blocks: [
        ['ul', [`<b>監督學習</b>：數據有標籤（已知答案）。目標是連續數值，稱為迴歸；目標是類別，稱為分類。`, `<b>非監督學習</b>：數據沒有標籤，由演算法自行找出結構，主要有降維和聚類。`, `<b>深度學習</b>：以多層神經網絡處理影像、語言等複雜問題，可以是監督或非監督。`, `<b>強化學習</b>：電腦與環境互動，由獎賞和懲罰中學習，例如交易執行。`],
               [`<b>Supervised learning</b>: the data are labelled with known answers. A continuous target makes it regression; a category makes it classification.`, `<b>Unsupervised learning</b>: no labels; the algorithm finds structure itself, mainly through dimension reduction and clustering.`, `<b>Deep learning</b>: neural networks with many layers for complex problems such as images and language, supervised or not.`, `<b>Reinforcement learning</b>: the computer interacts with an environment and learns from rewards and penalties, as in trade execution.`]],
        ['p', `數據通常分成三份：<b>訓練樣本</b>用來建立模型，<b>驗證樣本</b>用來調校，<b>測試樣本</b>用來評估模型對新數據的表現。`, `Data are usually split in three: a <b>training sample</b> to build the model, a <b>validation sample</b> to tune it, and a <b>test sample</b> to judge how it does on new data.`],
        ['p', `<b>過度配適</b>（overfitting）指模型把訓練數據的雜訊也當成規律，樣本內表現極好，樣本外卻很差。樣本外誤差來自三方面：`, `<b>Overfitting</b> means the model treats noise in the training data as signal: it fits superbly in sample and poorly out of sample. Out-of-sample error has three sources:`],
        ['tbl', { head: [[`誤差`, `Error`], [`原因`, `Cause`], [`徵兆`, `Sign`]], rows: [
          [[`偏差誤差`, `Bias error`], [`模型太簡單，配適不足`, `The model is too simple: underfitting`], [`樣本內誤差已經很高`, `High error even in sample`]],
          [[`方差誤差`, `Variance error`], [`模型太複雜，過度配適`, `The model is too complex: overfitting`], [`樣本內低、樣本外高`, `Low in sample, high out of sample`]],
          [[`基礎誤差`, `Base error`], [`數據本身的隨機性`, `Randomness in the data itself`], [`無法消除`, `Can't be removed`]]] }],
        ['p', `兩種主要對策：一是<b>降低複雜度</b>，例如限制特徵數目或懲罰多餘的參數；二是<b>交叉驗證</b>。k 折交叉驗證把數據隨機分成 k 份，每次以 k − 1 份訓練、1 份驗證，重複 k 次再取平均誤差。`, `There are two main remedies. One is <b>reducing complexity</b>, by limiting features or penalising extra parameters. The other is <b>cross-validation</b>: k-fold cross-validation splits the data randomly into k parts, trains on k − 1 and validates on the last, repeats this k times and averages the errors.`],
        ['key', `有標籤是監督學習，沒有標籤是非監督學習。過度配適的徵兆是樣本內好、樣本外差；以限制複雜度和交叉驗證應對，在偏差和方差之間取平衡。`, `Labels mean supervised learning; no labels means unsupervised. Overfitting shows as good in-sample and poor out-of-sample results. Limit complexity and cross-validate, balancing bias against variance.`]
      ]
    },
    {
      id: 'l2',
      title: [`監督學習演算法`, `Supervised learning algorithms`],
      blocks: [
        ['tbl', { head: [[`演算法`, `Algorithm`], [`怎樣運作`, `How it works`], [`適合`, `Suits`]], rows: [
          [[`懲罰迴歸（LASSO）`, `Penalised regression (LASSO)`], [`在最小平方法上加入懲罰項，把不重要變數的係數縮至零`, `Adds a penalty to least squares, shrinking unimportant coefficients to zero`], [`特徵很多、想要簡潔的預測模型`, `Many features, when a parsimonious predictive model is wanted`]],
          [[`支持向量機（SVM）`, `Support vector machine (SVM)`], [`找出令兩類之間邊界最闊的分界`, `Finds the boundary with the widest margin between two classes`], [`中小型但高維度的二元分類`, `Two-way classification of small to medium, high-dimensional data`]],
          [[`K 近鄰（KNN）`, `K-nearest neighbour (KNN)`], [`以最相似的 k 個鄰居的多數決定類別`, `Assigns the majority class of the k most similar neighbours`], [`簡單直觀的多類分類，例如評級`, `Simple, intuitive multi-class problems such as ratings`]],
          [[`分類與迴歸樹（CART）`, `Classification and regression tree (CART)`], [`以一連串是非題把數據分組`, `Splits the data with a series of yes/no questions`], [`需要解釋的非線性關係`, `Non-linear relationships that must be explained`]],
          [[`集成學習、隨機森林`, `Ensemble learning, random forest`], [`結合大量模型；隨機森林以不同樣本和特徵子集建立多棵樹再投票`, `Combines many models; a random forest builds many trees on different samples and feature subsets, then votes`], [`追求準確度，不太要求解釋`, `Accuracy matters more than explanation`]]] }],
        ['ul', [`<b>LASSO</b> 的懲罰項是 λ × 係數絕對值之和。λ 是超參數，由研究員設定；λ 愈大，留下的特徵愈少。`, `<b>KNN</b> 的 k 太小容易受雜訊影響，太大則會平均掉有用的差異；k 用偶數可能出現平手。`, `<b>CART</b> 容易過度配適，所以要限制深度、節點最少數目，或在事後<b>修剪</b>不重要的分支。`, `<b>隨機森林</b>的好處是減少過度配適和雜訊；缺點是難以解釋，像「黑盒」。`],
               [`<b>LASSO</b>'s penalty is λ × the sum of absolute coefficients. λ is a hyperparameter set by the researcher; the larger it is, the fewer features survive.`, `With <b>KNN</b>, too small a k is sensitive to noise and too large a k averages away useful differences; an even k can give ties.`, `<b>CART</b> overfits easily, so limit its depth or the minimum number in a node, or <b>prune</b> weak branches afterwards.`, `A <b>random forest</b> reduces overfitting and noise, at the cost of being a hard-to-explain "black box".`]],
        ['ex', `例子：選擇演算法`, `Example: choosing an algorithm`, `信貸主管想把貸款分為「違約」和「不違約」，並要向監管機構逐步解釋每個決定。隨機森林可能更準確，但 CART 可以畫成一張決策圖，較符合需要。如果改為從 200 個候選比率中挑出少數來預測回報，則應用 LASSO。`, `A credit manager wants to sort loans into default and no default and must explain each decision step by step to a regulator. A random forest may be more accurate, but a CART can be drawn as a decision chart, which fits the need better. If the task were instead to pick a few of 200 candidate ratios to predict returns, LASSO would be the choice.`],
        ['key', `特徵太多用 LASSO；二元高維分類用 SVM；相似性分類用 KNN；要解釋用 CART；要準確用隨機森林。`, `LASSO for too many features, SVM for two-way high-dimensional classes, KNN for classifying by similarity, CART for explainability, random forests for accuracy.`]
      ]
    },
    {
      id: 'l3',
      title: [`非監督學習和神經網絡`, `Unsupervised learning and neural networks`],
      blocks: [
        ['p', `<b>主成分分析（PCA）</b>把大量高度相關的特徵，濃縮成少數互不相關的主成分。第一個主成分解釋最多方差，其餘依次遞減。<b>特徵值</b>顯示每個主成分解釋的方差比例；看<b>碎石圖</b>，通常保留足以解釋 85% 至 95% 總方差的主成分。缺點是主成分是多個特徵的組合，難以命名和解釋。`, `<b>Principal components analysis (PCA)</b> condenses many highly correlated features into a few uncorrelated components. The first explains the most variance and the rest less and less. The <b>eigenvalue</b> gives the share of variance each explains; from a <b>scree plot</b>, analysts usually keep enough components to explain 85% to 95% of the total. The drawback is that components combine many features, so they are hard to name and interpret.`],
        ['ex', `例子：孳息曲線`, `Example: the yield curve`, `分析 10 個年期的孳息變動，首三個主成分分別解釋 82%、11% 和 4% 的方差，合共 97%。它們大致對應曲線的水平、斜率和曲率，所以三個因子已經可以代替 10 個年期。`, `In an analysis of yield changes at 10 maturities the first three components explain 82%, 11% and 4% of the variance, 97% in all. They roughly match the curve's level, slope and curvature, so three factors can stand in for ten maturities.`],
        ['p', `<b>聚類</b>把相似的觀察值分到同一組，組內要相近，組間要分開。`, `<b>Clustering</b> puts similar observations together: close within a cluster, far apart between clusters.`],
        ['ul', [`<b>K 均值</b>：先定出組數 k，再反覆把每點分到最近的中心並重新計算中心，直至不再改變。速度快，適合大型數據；但要預先決定 k，結果亦受起始中心影響。`, `<b>層次聚類</b>：毋須預先決定組數，以<b>樹狀圖</b>（dendrogram）顯示。由下而上合併的稱為凝聚式，由上而下拆分的稱為分裂式。`],
               [`<b>K-means</b>: fix the number of clusters k, then repeatedly assign each point to the nearest centre and recompute the centres until nothing changes. It is fast and suits large data sets, but k must be chosen in advance and results depend on the starting centres.`, `<b>Hierarchical clustering</b>: no preset number of clusters; results are shown in a <b>dendrogram</b>. Building up from single points is agglomerative; splitting down from one cluster is divisive.`]],
        ['p', `<b>神經網絡</b>由輸入層、隱藏層和輸出層的節點組成。每個節點把輸入加權求和，再以非線性的激活函數轉換。層數很多（至少兩層隱藏層，常超過 20 層）就稱為深度學習網絡，擅長高度非線性、特徵之間互相影響的問題，但需要大量數據和運算，而且難以解釋。`, `<b>Neural networks</b> have nodes in an input layer, hidden layers and an output layer. Each node takes a weighted sum of its inputs and passes it through a non-linear activation function. With many layers, at least two hidden and often more than 20, they are deep learning nets. They excel at highly non-linear problems with interacting features, but need a lot of data and computing power and are hard to interpret.`],
        ['w', 'sort', { title: [`應該用哪一種方法？`, `Which method fits?`], cats: [[`PCA`, `PCA`], [`聚類`, `Clustering`], [`監督學習`, `Supervised learning`]], items: [
          [[`把 40 個互相相關的宏觀指標減至數個因子`, `Reducing 40 correlated macro indicators to a few factors`], 0, [`這是降維。`, `This is dimension reduction.`]],
          [[`不理會官方行業分類，按回報走勢把股票分組`, `Grouping stocks by how their returns move, ignoring official sectors`], 1, [`沒有標籤，要找出相似的組別。`, `There are no labels, only similarity to find.`]],
          [[`以過去已知的詐騙個案識別可疑交易`, `Flagging suspicious trades from past known fraud cases`], 2, [`有「詐騙／正常」的標籤，屬於分類。`, `Cases are labelled fraud or normal: classification.`]],
          [[`由基本數據預測下季盈利`, `Predicting next quarter's earnings from fundamentals`], 2, [`目標是已知的連續數值，屬於迴歸。`, `The target is a known continuous value: regression.`]]] }],
        ['key', `PCA 降維；K 均值要先定組數，層次聚類不用；神經網絡處理複雜的非線性問題，但難以解釋。`, `PCA reduces dimensions; k-means needs the number of clusters first, hierarchical clustering doesn't; neural networks handle complex non-linear problems but are hard to explain.`]
      ]
    }
  ],
  quiz: [
    [`數據沒有標籤，分析員想找出相似的對沖基金組別。這是哪類學習？`, `Data have no labels and an analyst wants to find groups of similar hedge funds. What type of learning is this?`, [[`監督學習`, `Supervised`], [`非監督學習`, `Unsupervised`], [`強化學習`, `Reinforcement`]], 1, `沒有標籤而要找出結構，屬於聚類。`, `Finding structure without labels is clustering.`],
    [`模型在訓練樣本的準確率是 98%，在測試樣本只有 61%。主要是甚麼誤差？`, `A model is 98% accurate on training data but 61% on the test sample. Which error dominates?`, [[`方差誤差`, `Variance error`], [`偏差誤差`, `Bias error`], [`基礎誤差`, `Base error`]], 0, `樣本內好、樣本外差是過度配適。`, `Good in sample and poor out of sample is overfitting.`],
    [`提高 LASSO 的 λ 會怎樣？`, `What does raising λ in LASSO do?`, [[`令模型更複雜`, `Makes the model more complex`], [`增加特徵數目`, `Adds more features`], [`令更多係數縮至零`, `Shrinks more coefficients to zero`]], 2, `懲罰愈重，留下的特徵愈少。`, `A heavier penalty leaves fewer features.`],
    [`五折交叉驗證中，每個觀察值用作驗證多少次？`, `In five-fold cross-validation, how many times is each observation used for validation?`, [[`一次`, `Once`], [`四次`, `Four times`], [`五次`, `Five times`]], 0, `每份輪流作驗證一次，其餘四次用作訓練。`, `Each fold is validated once and used for training four times.`],
    [`隨機森林比單一棵決策樹好在哪裏？`, `What is a random forest's main advantage over a single tree?`, [[`較容易解釋`, `It is easier to explain`], [`減少過度配適`, `It reduces overfitting`], [`不需要標籤`, `It needs no labels`]], 1, `結合大量不同的樹可以抵銷雜訊；但較難解釋。`, `Combining many different trees averages out noise, though it is harder to explain.`],
    [`首三個主成分解釋 70%、15% 和 7% 的方差。要解釋至少 90%，最少要保留多少個？`, `The first three principal components explain 70%, 15% and 7% of variance. How many must be kept to explain at least 90%?`, [[`1`, `1`], [`2`, `2`], [`3`, `3`]], 2, `70 + 15 = 85%，再加 7 = 92%。`, `70 + 15 = 85%; adding 7 gives 92%.`],
    [`哪種方法必須預先決定組數？`, `Which method requires the number of clusters in advance?`, [[`K 均值聚類`, `K-means clustering`], [`凝聚式層次聚類`, `Agglomerative clustering`], [`分裂式層次聚類`, `Divisive clustering`]], 0, `k 是超參數，由研究員設定。`, `k is a hyperparameter set by the researcher.`],
    [`要把債券分為不同評級，並要求方法簡單、以相似發行人作依據。最合適的是？`, `Bonds must be sorted into ratings by a simple method based on similar issuers. Which fits best?`, [[`主成分分析`, `Principal components`], [`K 近鄰`, `K-nearest neighbour`], [`LASSO 迴歸`, `LASSO regression`]], 1, `KNN 以最相似鄰居的多數決定類別。`, `KNN assigns the majority class of the most similar neighbours.`]
  ],
  terms: [
    [`監督學習`, `Supervised learning`, `以有標籤的數據訓練模型。`, `Training a model on labelled data.`],
    [`過度配適`, `Overfitting`, `模型把雜訊當成規律，樣本外表現差。`, `Treating noise as signal, so the model does poorly out of sample.`],
    [`k 折交叉驗證`, `k-fold cross-validation`, `把數據分成 k 份，輪流以其中一份作驗證。`, `Splitting data into k parts and validating on each in turn.`],
    [`超參數`, `Hyperparameter`, `由研究員在訓練前設定的參數。`, `A parameter set by the researcher before training.`],
    [`主成分分析`, `Principal components analysis (PCA)`, `把相關特徵濃縮成少數互不相關主成分的降維方法。`, `A dimension-reduction method turning correlated features into a few uncorrelated components.`],
    [`隨機森林`, `Random forest`, `結合大量決策樹結果的集成方法。`, `An ensemble that combines the results of many decision trees.`],
    [`樹狀圖`, `Dendrogram`, `顯示層次聚類過程和距離的圖。`, `A diagram showing how hierarchical clusters join and how far apart they are.`]
  ]
});
